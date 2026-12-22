// ==========================================================================
// CHRIS SHOPPER — UNIFIED MARKETPLACE PAGE (/marketplace)
// Dedicated destination for both core product catalogs:
//   1. Account Logs (/marketplace?tab=logs)
//   2. SMS Verification Numbers (/marketplace?tab=sms)
// Keeps the main homepage fast, clean, and uncluttered across all devices.
// ==========================================================================

import React from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import LogsMarketplace from './LogsMarketplace';
import PricingCatalog from './PricingCatalog';
import Footer from './Footer';

export default function MarketplacePage({
  defaultTab = 'logs',
  onRequireAuth,
  onShowToast,
  onSelectPlan,
  onNotifySoon,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const tabParam = searchParams.get('tab');
  const activeTab = tabParam === 'sms' || tabParam === 'logs' ? tabParam : defaultTab;
  const activePlatform = searchParams.get('platform') || 'all';

  const switchTab = (nextTab) => {
    if (nextTab === 'sms') {
      setSearchParams({ tab: 'sms' });
    } else {
      setSearchParams({ tab: 'logs' });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="page-shell categories-page-shell">
      <main>
        <div className="categories-page-header-bar">
          <div className="categories-page-header-inner marketplace-header-inner">
            <button
              type="button"
              className="categories-back-pill"
              onClick={() => navigate('/')}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              <span>Home</span>
            </button>

            <h1 className="categories-page-title">Marketplace</h1>

            <div className="marketplace-tab-switcher" role="tablist" aria-label="Product categories">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'logs'}
                className={`marketplace-tab-pill ${activeTab === 'logs' ? 'is-active' : ''}`}
                onClick={() => switchTab('logs')}
              >
                <span aria-hidden="true">🔑</span>
                <span>Account Logs</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'sms'}
                className={`marketplace-tab-pill ${activeTab === 'sms' ? 'is-active' : ''}`}
                onClick={() => switchTab('sms')}
              >
                <span aria-hidden="true">📱</span>
                <span>SMS Numbers</span>
              </button>
            </div>
          </div>
        </div>

        <div className="marketplace-tab-body" key={activeTab}>
          {activeTab === 'logs' ? (
            <LogsMarketplace
              initialPlatform={activePlatform}
              onRequireAuth={onRequireAuth}
              onShowToast={onShowToast}
            />
          ) : (
            <PricingCatalog
              onSelectPlan={onSelectPlan}
              onNotifySoon={onNotifySoon}
            />
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
