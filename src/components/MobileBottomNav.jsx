import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';

/**
 * MobileBottomNav — System-wide bottom navigation bar for Mobile & Tablet (< 1024px).
 * Matches the Chris Shopper Light Mode mockup in Light Mode and adapts seamlessly in Dark Mode.
 * Always includes a "More" hamburger button to open the route's slide-out sidebar modal.
 */
export default function MobileBottomNav({
  mode = 'public', // 'public' | 'dashboard' | 'admin'
  activeKey = '',
  onSelectTab,
  onOpenMore,
  isMoreOpen = false,
  isAuthenticated = false,
}) {
  const navigate = useNavigate();
  const location = useLocation();

  const goToSection = (hash) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  let items = [];

  if (mode === 'dashboard') {
    items = [
      {
        key: 'home',
        label: 'Home',
        isActive: false,
        onClick: () => navigate('/'),
        icon: (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 3.172 3 10.5V20a1 1 0 0 0 1 1h5v-6h6v6h5a1 1 0 0 0 1-1v-9.5l-9-7.328Z" />
          </svg>
        ),
      },
      {
        key: 'receive-sms',
        label: 'SMS',
        isActive: activeKey === 'receive-sms' && !isMoreOpen,
        onClick: () => onSelectTab && onSelectTab('receive-sms'),
        icon: (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 0 1-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            <path d="M8 12h.01M12 12h.01M16 12h.01" />
          </svg>
        ),
      },
      {
        key: 'logs',
        label: 'Logs',
        isActive: activeKey === 'logs' && !isMoreOpen,
        onClick: () => onSelectTab && onSelectTab('logs'),
        icon: (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="7" height="7" rx="1.5" />
            <rect x="14" y="3" width="7" height="7" rx="1.5" />
            <rect x="3" y="14" width="7" height="7" rx="1.5" />
            <rect x="14" y="14" width="7" height="7" rx="1.5" />
          </svg>
        ),
      },
      {
        key: 'history',
        label: 'History',
        isActive: activeKey === 'history' && !isMoreOpen,
        onClick: () => onSelectTab && onSelectTab('history'),
        icon: (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9" />
            <polyline points="12 7 12 12 15 15" />
          </svg>
        ),
      },
      {
        key: 'more',
        label: 'More',
        isActive: isMoreOpen,
        onClick: () => onOpenMore && onOpenMore(),
        icon: (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="18" x2="20" y2="18" />
          </svg>
        ),
      },
    ];
  } else if (mode === 'admin') {
    items = [
      {
        key: 'home',
        label: 'Home',
        isActive: false,
        onClick: () => navigate('/'),
        icon: (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 3.172 3 10.5V20a1 1 0 0 0 1 1h5v-6h6v6h5a1 1 0 0 0 1-1v-9.5l-9-7.328Z" />
          </svg>
        ),
      },
      {
        key: 'numbers',
        label: 'Numbers',
        isActive: activeKey === 'numbers' && !isMoreOpen,
        onClick: () => onSelectTab && onSelectTab('numbers'),
        icon: (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="6" y="2" width="12" height="20" rx="2.5" />
            <line x1="12" y1="18" x2="12.01" y2="18" />
          </svg>
        ),
      },
      {
        key: 'database',
        label: 'Logs DB',
        isActive: activeKey === 'database' && !isMoreOpen,
        onClick: () => onSelectTab && onSelectTab('database'),
        icon: (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="12" cy="5" rx="9" ry="3" />
            <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
            <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
          </svg>
        ),
      },
      {
        key: 'dashboard',
        label: 'User View',
        isActive: false,
        onClick: () => navigate('/dashboard'),
        icon: (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        ),
      },
      {
        key: 'more',
        label: 'More',
        isActive: isMoreOpen,
        onClick: () => onOpenMore && onOpenMore(),
        icon: (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="18" x2="20" y2="18" />
          </svg>
        ),
      },
    ];
  } else {
    // Public & Auth routes
    items = [
      {
        key: 'home',
        label: 'Home',
        isActive: location.pathname === '/' && !isMoreOpen,
        onClick: () => {
          if (location.pathname !== '/') navigate('/');
          else window.scrollTo({ top: 0, behavior: 'smooth' });
        },
        icon: (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 3.172 3 10.5V20a1 1 0 0 0 1 1h5v-6h6v6h5a1 1 0 0 0 1-1v-9.5l-9-7.328Z" />
          </svg>
        ),
      },
      {
        key: 'categories',
        label: 'Categories',
        isActive: false,
        onClick: () => goToSection('#logs-marketplace'),
        icon: (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="7" height="7" rx="1.5" />
            <rect x="14" y="3" width="7" height="7" rx="1.5" />
            <rect x="3" y="14" width="7" height="7" rx="1.5" />
            <rect x="14" y="14" width="7" height="7" rx="1.5" />
          </svg>
        ),
      },
      {
        key: 'sms',
        label: 'Best Sellers',
        isActive: false,
        onClick: () => (isAuthenticated ? navigate('/dashboard') : goToSection('#pricing')),
        icon: (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
            <line x1="7" y1="7" x2="7.01" y2="7" />
          </svg>
        ),
      },
      {
        key: 'support',
        label: 'Support',
        isActive: false,
        href: siteConfig.whatsappUrl,
        icon: (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
            <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
          </svg>
        ),
      },
      {
        key: 'more',
        label: 'More',
        isActive: isMoreOpen,
        onClick: () => onOpenMore && onOpenMore(),
        icon: (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="18" x2="20" y2="18" />
          </svg>
        ),
      },
    ];
  }

  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile and tablet navigation">
      <div className="mobile-bottom-nav-inner">
        {items.map((item) =>
          item.href ? (
            <a
              key={item.key}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`bottom-nav-item ${item.isActive ? 'is-active' : ''}`}
            >
              <span className="bottom-nav-icon">{item.icon}</span>
              <span className="bottom-nav-label">{item.label}</span>
              <span className="bottom-nav-indicator" aria-hidden="true" />
            </a>
          ) : (
            <button
              key={item.key}
              type="button"
              onClick={item.onClick}
              className={`bottom-nav-item ${item.isActive ? 'is-active' : ''}`}
              aria-current={item.isActive ? 'page' : undefined}
              aria-expanded={item.key === 'more' ? isMoreOpen : undefined}
            >
              <span className="bottom-nav-icon">{item.icon}</span>
              <span className="bottom-nav-label">{item.label}</span>
              <span className="bottom-nav-indicator" aria-hidden="true" />
            </button>
          )
        )}
      </div>
    </nav>
  );
}
