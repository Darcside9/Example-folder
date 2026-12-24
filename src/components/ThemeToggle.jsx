import React from 'react';
import { useTheme } from '../lib/ThemeContext';

/**
 * ThemeToggle — Standalone light/dark mode switch button.
 * Renders cleanly on desktop navbars and as a separate top button on mobile/tablet.
 */
export default function ThemeToggle({ variant = 'icon', className = '', showLabel = false }) {
  const { isLight, toggleTheme } = useTheme();
  const label = isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode';
  const shortLabel = isLight ? 'Dark' : 'Light';

  return (
    <button
      type="button"
      onClick={(e) => toggleTheme(e)}
      className={`theme-toggle-btn theme-toggle-${variant} ${isLight ? 'is-light' : 'is-dark'} ${className}`}
      aria-label={label}
      title={label}
      aria-pressed={isLight}
    >
      <span className="theme-toggle-icon" aria-hidden="true">
        {isLight ? (
          /* Moon icon (click to go dark) */
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        ) : (
          /* Sun icon (click to go light) */
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2" />
            <path d="M12 20v2" />
            <path d="m4.93 4.93 1.41 1.41" />
            <path d="m17.66 17.66 1.41 1.41" />
            <path d="M2 12h2" />
            <path d="M20 12h2" />
            <path d="m6.34 17.66-1.41 1.41" />
            <path d="m19.07 4.93-1.41 1.41" />
          </svg>
        )}
      </span>
      {(showLabel || variant === 'pill') && (
        <span className="theme-toggle-label">{shortLabel}</span>
      )}
    </button>
  );
}
