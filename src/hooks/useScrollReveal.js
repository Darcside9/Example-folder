// ==========================================================================
// CHRIS SHOPPER — SCROLL REVEAL & INTERSECTION OBSERVER HOOK
// ==========================================================================

import { useEffect } from 'react';

/**
 * useScrollReveal: observes elements with `.reveal-on-scroll` class
 * and attaches `.is-revealed` when within the viewport threshold.
 * Includes an immediate bounding-rect pass + scroll fallback so tall
 * sections on mobile viewports never stay stuck at opacity: 0.
 */
export function useScrollReveal(dependency = null) {
  useEffect(() => {
    const revealAllVisible = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight || 800;
      document.querySelectorAll('.reveal-on-scroll:not(.is-revealed)').forEach((el) => {
        const rect = el.getBoundingClientRect();
        // Reveal if top is near/above bottom of viewport, or if section spans viewport
        if (rect.top <= vh + 120) {
          el.classList.add('is-revealed');
        }
      });
    };

    // Respect user's reduced motion accessibility preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
        el.classList.add('is-revealed');
      });
      return;
    }

    const observerCallback = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= (window.innerHeight || 800) + 120) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: '80px 0px 80px 0px',
      threshold: 0.01,
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const elements = document.querySelectorAll('.reveal-on-scroll:not(.is-revealed)');
    elements.forEach((el) => observer.observe(el));

    // Immediate pass + passive scroll fallback for very tall mobile sections
    revealAllVisible();
    window.addEventListener('scroll', revealAllVisible, { passive: true });
    window.addEventListener('resize', revealAllVisible, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', revealAllVisible);
      window.removeEventListener('resize', revealAllVisible);
    };
  }, [dependency]);
}
