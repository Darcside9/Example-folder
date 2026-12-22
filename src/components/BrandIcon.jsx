import React from 'react';
import { resolveBrandIcon, getLightBrandStyle } from '../lib/brandIcons';
import { useTheme } from '../lib/ThemeContext';

/**
 * Renders an authentic platform brand logo adapted to the active theme.
 * - Dark Mode: sleek obsidian badge (#0a0d14) with vibrant neon glyph.
 * - Light Mode: vibrant brand-colored tiles (or frosted sky-white tiles) matching the Light Mode design system.
 */
export default function BrandIcon({
  iconKey,
  name = '',
  size = 44,
  iconSize = null,
  colorMode = 'brand', // 'brand' | 'white'
  className = '',
  style = {}
}) {
  const { isLight } = useTheme();
  const brand = resolveBrandIcon(iconKey || name);
  const IconComponent = brand.component;

  const actualIconSize = iconSize || Math.round(size * 0.54);
  const lightStyle = getLightBrandStyle(brand);

  const iconColor = colorMode === 'white'
    ? '#FFFFFF'
    : (isLight ? lightStyle.color : (brand.color || '#FFFFFF'));

  const badgeBackground = isLight ? lightStyle.bg : '#0a0d14';
  const badgeBorder = isLight
    ? `1px solid ${lightStyle.border}`
    : '1px solid rgba(255, 255, 255, 0.12)';
  const badgeShadow = isLight
    ? lightStyle.shadow
    : '0 4px 12px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08)';

  return (
    <div
      className={`brand-icon-badge ${isLight ? 'is-light' : 'is-dark'} ${className}`}
      title={brand.name || name}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        minWidth: `${size}px`,
        minHeight: `${size}px`,
        background: badgeBackground,
        border: badgeBorder,
        borderRadius: `${Math.max(10, Math.round(size * 0.26))}px`,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: badgeShadow,
        position: 'relative',
        overflow: 'hidden',
        userSelect: 'none',
        flexShrink: 0,
        transition: 'background 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease',
        ...style
      }}
    >
      <IconComponent
        size={actualIconSize}
        style={{
          color: iconColor,
          filter: isLight ? 'none' : 'drop-shadow(0 2px 4px rgba(0,0,0,0.4))',
          display: 'block'
        }}
      />
    </div>
  );
}
