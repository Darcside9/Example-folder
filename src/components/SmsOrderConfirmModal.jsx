import React from 'react';
import BrandIcon from './BrandIcon';
import { siteConfig } from '../data/siteConfig';

export default function SmsOrderConfirmModal({
  isOpen,
  onClose,
  service,
  country,
  userBalance,
  onConfirm,
  isAllocating
}) {
  if (!isOpen || !service) return null;

  const price = Number(service.price || service.retailPrice || service.defaultRetailNgn || 1000);
  const currentBal = Number(userBalance || 0);
  const hasSufficientBalance = currentBal >= price;
  const newBalance = hasSufficientBalance ? currentBal - price : currentBal;
  const countryFlag = country?.flag || (country?.code === 'CA' ? '🇨🇦' : '🇺🇸');
  const countryName = country?.shortName || (country?.code === 'CA' ? 'Canada' : 'United States');
  const countryDial = country?.dialCode || '+1';

  const handleOpenWhatsAppTopUp = () => {
    const needed = price - currentBal;
    const msg = `Hi Chris Shopper, I would like to top up my wallet balance with ₦${needed.toLocaleString()} to purchase a ${service.name} (${countryName}) SMS verification line.`;
    window.open(siteConfig.getWhatsAppSupportUrl(msg), '_blank');
  };

  return (
    <div className="modal-backdrop" onClick={onClose} style={{ zIndex: 1300 }}>
      <div 
        className="modal-container sms-order-confirm-modal" 
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '520px', width: '92%' }}
      >
        {/* Modal Header */}
        <div className="modal-header">
          <div className="modal-title-group">
            <span className="modal-icon" style={{ fontSize: '1.4rem' }}>{countryFlag}</span>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.15rem', color: 'var(--text-heading)' }}>
                Order Summary • SMS Line
              </h3>
              <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Review verification specifications before renting
              </p>
            </div>
          </div>
          <button 
            type="button" 
            className="modal-close-btn" 
            onClick={onClose} 
            aria-label="Close Modal"
          >
            ✕
          </button>
        </div>

        {/* Modal Body */}
        <div className="modal-body" style={{ padding: '20px' }}>
          {/* Target Service Card */}
          <div 
            className="confirm-service-card"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '14px 18px',
              borderRadius: '12px',
              background: 'var(--bg-input)',
              border: '1px solid var(--border-active)',
              marginBottom: '16px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <BrandIcon name={service.name} iconKey={service.icon || service.id} size={36} />
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <strong style={{ fontSize: '1.05rem', color: 'var(--text-heading)' }}>{service.name}</strong>
                  {service.tigerCode && (
                    <span 
                      style={{ 
                        fontSize: '0.7rem', 
                        padding: '1px 6px', 
                        borderRadius: '4px', 
                        background: 'var(--badge-info-bg)', 
                        color: 'var(--accent-primary)', 
                        fontWeight: 700 
                      }}
                    >
                      {service.tigerCode}
                    </span>
                  )}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                  {countryFlag} {countryName} ({countryDial}) • Speed {service.carrierSpeed || '< 3s'}
                </div>
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Rent Cost</div>
              <strong style={{ fontSize: '1.25rem', color: 'var(--accent-primary)', fontWeight: 800 }}>
                {siteConfig.formatNaira(price)}
              </strong>
            </div>
          </div>

          {/* Line Specs Table */}
          <div 
            className="confirm-specs-list"
            style={{
              background: 'var(--bg-input)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '10px',
              padding: '12px 16px',
              marginBottom: '16px',
              fontSize: '0.84rem'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--border-subtle)' }}>
              <span style={{ color: 'var(--text-muted)' }}>Network / Line Quality:</span>
              <span style={{ color: 'var(--accent-green)', fontWeight: 600 }}>Real Non-VoIP Physical SIM</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--border-subtle)' }}>
              <span style={{ color: 'var(--text-muted)' }}>Waiting Window Limit:</span>
              <span style={{ color: 'var(--text-heading)', fontWeight: 600 }}>15 Minutes Active Gateway</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--border-subtle)' }}>
              <span style={{ color: 'var(--text-muted)' }}>Your Current Balance:</span>
              <span style={{ color: 'var(--text-heading)', fontWeight: 600 }}>{siteConfig.formatNaira(currentBal)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0' }}>
              <span style={{ color: 'var(--text-muted)' }}>Balance After Purchase:</span>
              <span style={{ color: hasSufficientBalance ? 'var(--accent-primary)' : 'var(--badge-danger-text)', fontWeight: 700 }}>
                {hasSufficientBalance ? siteConfig.formatNaira(newBalance) : 'Insufficient Funds'}
              </span>
            </div>
          </div>

          {/* Refund Escrow Guarantee Banner */}
          <div 
            className="confirm-escrow-badge"
            style={{
              display: 'flex',
              gap: '10px',
              padding: '12px 14px',
              borderRadius: '10px',
              background: 'var(--badge-success-bg)',
              border: '1px solid rgba(16, 185, 129, 0.25)',
              marginBottom: '20px'
            }}
          >
            <span style={{ fontSize: '1.25rem', lineHeight: 1 }}>🛡️</span>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
              <strong style={{ color: 'var(--badge-success-text)', display: 'block', marginBottom: '2px' }}>
                Temporary Hold &amp; 100% Auto-Refund Guarantee
              </strong>
              Your wallet balance is only placed on a temporary hold while waiting. If no SMS OTP is received within the 15-minute window or if you cancel, <strong>{siteConfig.formatNaira(price)}</strong> is immediately and automatically refunded to your balance.
            </div>
          </div>

          {/* Insufficient Balance Notice */}
          {!hasSufficientBalance && (
            <div 
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 14px',
                borderRadius: '8px',
                background: 'var(--badge-danger-bg)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                marginBottom: '16px'
              }}
            >
              <div style={{ fontSize: '0.82rem', color: 'var(--badge-danger-text)' }}>
                ⚠️ You need <strong>{siteConfig.formatNaira(price - currentBal)}</strong> more to rent this number.
              </div>
              <button
                type="button"
                className="btn btn-sm btn-primary"
                onClick={handleOpenWhatsAppTopUp}
                style={{ padding: '6px 12px', fontSize: '0.78rem', whiteSpace: 'nowrap' }}
              >
                Top Up via WhatsApp
              </button>
            </div>
          )}

          {/* Modal Actions */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '10px' }}>
            <button 
              type="button" 
              className="btn btn-secondary" 
              onClick={onClose}
              disabled={isAllocating}
            >
              Cancel
            </button>
            <button 
              type="button" 
              className="btn btn-primary"
              disabled={!hasSufficientBalance || isAllocating}
              onClick={() => onConfirm(service, country)}
              style={{ fontWeight: 700 }}
            >
              {isAllocating ? '⚡ Allocating Carrier Line...' : `Confirm & Rent (${siteConfig.formatNaira(price)})`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
