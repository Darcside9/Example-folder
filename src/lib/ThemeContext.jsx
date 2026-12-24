import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';
import { flushSync } from 'react-dom';

const THEME_STORAGE_KEY = 'cs_theme_preference';

const ThemeContext = createContext({
  theme: 'dark',
  isLight: false,
  isDark: true,
  setTheme: () => {},
  toggleTheme: () => {},
});

function getSystemTheme() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'dark';
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark';
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
  } catch {
    // Ignore storage access errors (private browsing, etc.)
  }
  return getSystemTheme();
}

function applyThemeToDom(theme) {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.style.colorScheme = theme;
}

function getOriginCoords(eventOrCoords) {
  if (typeof window === 'undefined') return { x: 0, y: 0 };

  if (eventOrCoords && typeof eventOrCoords.x === 'number' && typeof eventOrCoords.y === 'number') {
    return { x: eventOrCoords.x, y: eventOrCoords.y };
  }

  const target = eventOrCoords?.currentTarget;
  if (target && typeof target.getBoundingClientRect === 'function') {
    const rect = target.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
  }

  if (eventOrCoords && typeof eventOrCoords.clientX === 'number' && typeof eventOrCoords.clientY === 'number') {
    return { x: eventOrCoords.clientX, y: eventOrCoords.clientY };
  }

  return {
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
  };
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    const initial = getInitialTheme();
    applyThemeToDom(initial);
    return initial;
  });

  const themeRef = useRef(theme);
  const isTransitioningRef = useRef(false);

  useEffect(() => {
    themeRef.current = theme;
    applyThemeToDom(theme);
  }, [theme]);

  // Keep in sync with OS theme changes if user hasn't saved a manual override
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: light)');

    const handleChange = (event) => {
      try {
        const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
        if (stored === 'light' || stored === 'dark') return;
      } catch {
        // Ignore storage errors
      }
      setThemeState(event.matches ? 'light' : 'dark');
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  const commitTheme = useCallback((nextTheme) => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage errors
    }
    themeRef.current = nextTheme;
    applyThemeToDom(nextTheme);
    flushSync(() => {
      setThemeState(nextTheme);
    });
  }, []);

  const runRippleTransition = useCallback((nextTheme, originEvent) => {
    const root = document.documentElement;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const canUseViewTransition =
      typeof document !== 'undefined' &&
      typeof document.startViewTransition === 'function' &&
      !prefersReduced &&
      !isTransitioningRef.current;

    if (!canUseViewTransition) {
      root.classList.add('theme-switching');
      commitTheme(nextTheme);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          root.classList.remove('theme-switching');
        });
      });
      return;
    }

    const { x, y } = getOriginCoords(originEvent);
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    isTransitioningRef.current = true;
    root.classList.add('theme-switching');

    const transition = document.startViewTransition(() => {
      commitTheme(nextTheme);
    });

    transition.ready
      .then(() => {
        root.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 880,
            easing: 'cubic-bezier(0.32, 0.72, 0, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      })
      .catch(() => {
        // Ignore if transition was skipped/interrupted
      });

    transition.finished
      .catch(() => {})
      .finally(() => {
        root.classList.remove('theme-switching');
        isTransitioningRef.current = false;
      });
  }, [commitTheme]);

  const setTheme = useCallback((nextTheme, originEvent) => {
    if (nextTheme !== 'light' && nextTheme !== 'dark') return;
    if (nextTheme === themeRef.current) return;
    runRippleTransition(nextTheme, originEvent);
  }, [runRippleTransition]);

  const toggleTheme = useCallback((originEvent) => {
    const nextTheme = themeRef.current === 'light' ? 'dark' : 'light';
    runRippleTransition(nextTheme, originEvent);
  }, [runRippleTransition]);

  const value = {
    theme,
    isLight: theme === 'light',
    isDark: theme === 'dark',
    setTheme,
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
