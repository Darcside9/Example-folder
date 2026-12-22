// ==========================================================================
// CHRIS SHOPPER — COMPACT HOMEPAGE SHOWCASE (ALL VIEWPORTS)
// Renders the clean, uncluttered homepage product previews:
//   1. "Our Categories" (Account Logs icon grid)
//   2. "Featured Account Logs" (4 curated cards)
//   3. "Featured SMS Numbers" (4 live-priced carrier OTP cards)
// Links directly to the unified dedicated /marketplace page (?tab=logs | sms).
// ==========================================================================

import React, { useEffect, useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import BrandIcon from './BrandIcon';
import { fetchAvailableAccountLogs } from '../lib/logsService';
import { fetchLivePricing, subscribeToPricingUpdates } from '../lib/pricingService';
import { PLATFORM_CATEGORIES } from '../data/sampleLogsData';
import { pricingPlans } from '../data/pricingData';
import { siteConfig } from '../data/siteConfig';

// Priority order matching the reference mockup
const PREFERRED_CATEGORY_ORDER = [
  'facebook',
  'instagram',
  'tiktok',
  'icloud',
  'reddit',
  'twitter',
  'x',
  'youtube',
  'telegram',
  'whatsapp',
  'textplus',
];

const FEATURED_SMS_IDS = ['whatsapp', 'telegram', 'signal', 'google'];

const SHORT_LABELS = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  tiktok: 'TikTok',
  icloud: 'iCloud',
  apple: 'iCloud',
  reddit: 'Reddit',
  twitter: 'X',
  x: 'X',
  youtube: 'YouTube',
  telegram: 'Telegram',
  whatsapp: 'WhatsApp',
  textplus: 'TextPlus',
  discord: 'Discord',
  snapchat: 'Snapchat',
  google: 'Google',
  gmail: 'Gmail',
};

const RATING_PRESETS = {
  facebook: { rating: '5.0', reviews: '1.2k reviews' },
  instagram: { rating: '5.0', reviews: '856 reviews' },
  tiktok: { rating: '4.9', reviews: '740 reviews' },
  icloud: { rating: '5.0', reviews: '612 reviews' },
  reddit: { rating: '4.9', reviews: '428 reviews' },
  twitter: { rating: '4.9', reviews: '530 reviews' },
  x: { rating: '4.9', reviews: '530 reviews' },
  youtube: { rating: '5.0', reviews: '390 reviews' },
  default: { rating: '4.9', reviews: '310 reviews' },
};

function getShortLabel(cat) {
  const idKey = (cat.id || '').toLowerCase();
  const iconKey = (cat.icon || '').toLowerCase();
  if (SHORT_LABELS[idKey]) return SHORT_LABELS[idKey];
  if (SHORT_LABELS[iconKey]) return SHORT_LABELS[iconKey];
  const raw = String(cat.name || '').split(/[-–—/]/)[0].trim();
  const firstWord = raw.replace(/\s+accounts?$/i, '').trim();
  return firstWord.length > 11 ? firstWord.slice(0, 10) + '…' : firstWord;
}

export default function MobileCategoriesShowcase({ onSelectPlan }) {
  const navigate = useNavigate();
  const [categories, setCategories] = useState(() =>
    (PLATFORM_CATEGORIES || []).filter((c) => c.id !== 'all')
  );
  const [liveSmsPrices, setLiveSmsPrices] = useState({});

  useEffect(() => {
    let active = true;
    fetchAvailableAccountLogs()
      .then((res) => {
        if (!active) return;
        const list = Array.isArray(res) ? res : (res?.categories || []);
        const filtered = list.filter((c) => c && c.id !== 'all');
        if (filtered.length > 0) {
          setCategories(filtered);
        }
      })
      .catch(() => {
        // Keep fallback PLATFORM_CATEGORIES rendered immediately
      });

    fetchLivePricing()
      .then((items) => {
        if (!active) return;
        const map = {};
        (items || []).forEach((i) => {
          map[i.product_id] = i;
        });
        setLiveSmsPrices(map);
      })
      .catch(() => {});

    const unsub = subscribeToPricingUpdates((items) => {
      if (!active) return;
      const map = {};
      (items || []).forEach((i) => {
        map[i.product_id] = i;
      });
      setLiveSmsPrices(map);
    });

    return () => {
      active = false;
      if (unsub) unsub();
    };
  }, []);

  // Sort categories by preferred visual order and take top 7 + "More" tile = 8
  const topCategories = useMemo(() => {
    const score = (cat) => {
      const id = (cat.id || '').toLowerCase();
      const icon = (cat.icon || '').toLowerCase();
      const idxId = PREFERRED_CATEGORY_ORDER.findIndex((p) => id === p || id.includes(p));
      const idxIcon = PREFERRED_CATEGORY_ORDER.findIndex((p) => icon === p);
      if (idxId !== -1) return idxId;
      if (idxIcon !== -1) return idxIcon;
      return 99;
    };
    return [...categories].sort((a, b) => score(a) - score(b)).slice(0, 7);
  }, [categories]);

  // Curate 4 featured account log products
  const featuredProducts = useMemo(() => {
    const picked = [];
    const ordered = [...categories].sort((a, b) => {
      const getRank = (cat) => {
        const id = (cat.id || '').toLowerCase();
        const idx = PREFERRED_CATEGORY_ORDER.findIndex((p) => id === p || id.includes(p));
        return idx === -1 ? 99 : idx;
      };
      return getRank(a) - getRank(b);
    });

    for (const cat of ordered) {
      if (picked.length >= 4) break;
      const items = Array.isArray(cat.items) ? cat.items : [];
      const bestItem =
        items.find((it) => (it.stockCount || (it.accounts || []).filter((a) => a.isAvailable !== false).length) > 0) ||
        items[0];

      const stock = bestItem
        ? (bestItem.stockCount !== undefined
            ? bestItem.stockCount
            : (bestItem.accounts || []).filter((a) => a.isAvailable !== false).length)
        : (cat.totalStock || 0);

      const price = Number(bestItem?.price || cat.demoPrice || 1500);
      const compareAt = Math.round((price * 1.45) / 100) * 100;
      const ratingKey =
        Object.keys(RATING_PRESETS).find((k) => (cat.id || '').toLowerCase().includes(k)) || 'default';
      const meta = RATING_PRESETS[ratingKey];

      picked.push({
        key: `${cat.id}-${bestItem?.id || 'main'}`,
        platformId: cat.id,
        icon: cat.icon || cat.id,
        title: bestItem?.title || `${getShortLabel(cat)} Accounts (Verified)`,
        price,
        compareAt,
        stock,
        rating: meta.rating,
        reviews: meta.reviews,
      });
    }
    return picked;
  }, [categories]);

  // Curate 4 featured live-priced SMS verification numbers
  const featuredSms = useMemo(() => {
    return FEATURED_SMS_IDS.map((id) => {
      const base = pricingPlans.find((p) => p.id === id);
      if (!base) return null;
      const live = liveSmsPrices[id];
      const rawPrice = live && Number(live.price_usd) > 0 ? Number(live.price_usd) : Number(base.rawPrice || 1000);
      const speed = live?.carrier_speed || base.speed || '< 3s';
      return {
        ...base,
        rawPrice,
        price: siteConfig.formatNaira(rawPrice),
        speed,
        isActive: live ? live.is_active !== false : base.isActive,
      };
    }).filter(Boolean);
  }, [liveSmsPrices]);

  return (
    <section className="mobile-categories-showcase" aria-label="Our Categories, Featured Account Logs, and Featured SMS Numbers">
      {/* 1. OUR CATEGORIES (4x2 mobile/tablet, 8-col desktop) */}
      <div className="mcs-block">
        <div className="mcs-header-row">
          <div className="mcs-title-group">
            <span className="mcs-grid-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <rect x="3" y="3" width="8" height="8" rx="2.2" />
                <rect x="13" y="3" width="8" height="8" rx="2.2" />
                <rect x="3" y="13" width="8" height="8" rx="2.2" />
                <rect x="13" y="13" width="8" height="8" rx="2.2" />
              </svg>
            </span>
            <h2>Our Categories</h2>
          </div>

          <Link to="/marketplace?tab=logs" className="mcs-view-all">
            <span>View All</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>

        <div className="mcs-categories-grid">
          {topCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className="mcs-cat-tile"
              onClick={() => navigate(`/marketplace?tab=logs&platform=${encodeURIComponent(cat.id)}`)}
            >
              <span className="mcs-cat-icon-wrap">
                <BrandIcon
                  iconKey={cat.icon || cat.id}
                  name={cat.name}
                  size={52}
                  style={{ borderRadius: '16px' }}
                />
              </span>
              <span className="mcs-cat-label">{getShortLabel(cat)}</span>
            </button>
          ))}

          <button
            type="button"
            className="mcs-cat-tile mcs-more-tile"
            onClick={() => navigate('/marketplace?tab=logs')}
          >
            <span className="mcs-more-icon-box" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="5.5" cy="12" r="2.2" />
                <circle cx="12" cy="12" r="2.2" />
                <circle cx="18.5" cy="12" r="2.2" />
              </svg>
            </span>
            <span className="mcs-cat-label">More</span>
          </button>
        </div>
      </div>

      {/* 2. FEATURED ACCOUNT LOGS */}
      {featuredProducts.length > 0 && (
        <div className="mcs-block mcs-featured-block">
          <div className="mcs-header-row">
            <div className="mcs-title-group">
              <span className="mcs-flame-icon" aria-hidden="true">🔥</span>
              <h2>Featured Account Logs</h2>
            </div>

            <Link to="/marketplace?tab=logs" className="mcs-view-all">
              <span>View All</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>

          <div className="mcs-products-grid">
            {featuredProducts.map((item) => (
              <div
                key={item.key}
                className="mcs-product-card"
                onClick={() => navigate(`/marketplace?tab=logs&platform=${encodeURIComponent(item.platformId)}`)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate(`/marketplace?tab=logs&platform=${encodeURIComponent(item.platformId)}`);
                  }
                }}
              >
                <div className="mcs-product-top">
                  <span className={`mcs-stock-badge ${item.stock > 0 ? 'in-stock' : 'low-stock'}`}>
                    <span className="mcs-stock-dot" />
                    {item.stock > 0 ? 'In Stock' : 'View Stock'}
                  </span>
                </div>

                <div className="mcs-product-body">
                  <BrandIcon
                    iconKey={item.icon}
                    name={item.title}
                    size={46}
                    style={{ borderRadius: '14px' }}
                  />
                  <div className="mcs-product-info">
                    <h3 className="mcs-product-title">{item.title}</h3>
                    <div className="mcs-rating-row">
                      <span className="mcs-star" aria-hidden="true">★</span>
                      <span className="mcs-rating-val">{item.rating}</span>
                      <span className="mcs-review-count">({item.reviews})</span>
                    </div>
                  </div>
                </div>

                <div className="mcs-price-row">
                  <span className="mcs-price-current">{siteConfig.formatNaira(item.price)}</span>
                  <span className="mcs-price-compare">{siteConfig.formatNaira(item.compareAt)}</span>
                </div>

                <button
                  type="button"
                  className="mcs-add-cart-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/marketplace?tab=logs&platform=${encodeURIComponent(item.platformId)}`);
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                  </svg>
                  <span>Add to Cart</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. FEATURED SMS NUMBERS */}
      {featuredSms.length > 0 && (
        <div className="mcs-block mcs-sms-block">
          <div className="mcs-header-row">
            <div className="mcs-title-group">
              <span className="mcs-flame-icon" aria-hidden="true">📱</span>
              <h2>Featured SMS Numbers</h2>
            </div>

            <Link to="/marketplace?tab=sms" className="mcs-view-all">
              <span>View All</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>

          <div className="mcs-products-grid">
            {featuredSms.map((plan) => (
              <div
                key={plan.id}
                className="mcs-product-card"
                onClick={() => navigate('/marketplace?tab=sms')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate('/marketplace?tab=sms');
                  }
                }}
              >
                <div className="mcs-product-top">
                  <span className="mcs-stock-badge in-stock">
                    <span className="mcs-stock-dot" />
                    Instant OTP
                  </span>
                </div>

                <div className="mcs-product-body">
                  <BrandIcon
                    iconKey={plan.id}
                    name={plan.title}
                    size={46}
                    style={{ borderRadius: '14px' }}
                  />
                  <div className="mcs-product-info">
                    <h3 className="mcs-product-title">{plan.title}</h3>
                    <div className="mcs-rating-row">
                      <span className="mcs-star" aria-hidden="true">⚡</span>
                      <span className="mcs-rating-val">{plan.speed}</span>
                      <span className="mcs-review-count">• {plan.successRate || '99.9%'}</span>
                    </div>
                  </div>
                </div>

                <div className="mcs-price-row">
                  <span className="mcs-price-current">{plan.price}</span>
                  <span className="mcs-price-unit">/ line</span>
                </div>

                <button
                  type="button"
                  className="mcs-add-cart-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (onSelectPlan) onSelectPlan(plan);
                    else navigate('/marketplace?tab=sms');
                  }}
                >
                  <span>Get Number</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
