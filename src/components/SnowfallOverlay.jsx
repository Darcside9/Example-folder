import React, { memo } from 'react';

// Deterministic, subtle 18-flake layout (lightweight, zero JS animation loop)
const SNOWFLAKES = [
  { left: '4%', size: 11, opacity: 0.55, duration: 14, delay: -2, sway: 22, glyph: '❄' },
  { left: '10%', size: 9, opacity: 0.38, duration: 18, delay: -9, sway: -18, glyph: '❅' },
  { left: '16%', size: 13, opacity: 0.5, duration: 16, delay: -5, sway: 26, glyph: '•' },
  { left: '23%', size: 10, opacity: 0.45, duration: 20, delay: -12, sway: -24, glyph: '❄' },
  { left: '29%', size: 12, opacity: 0.4, duration: 15, delay: -7, sway: 16, glyph: '•' },
  { left: '35%', size: 14, opacity: 0.52, duration: 21, delay: -3, sway: -20, glyph: '❅' },
  { left: '41%', size: 8, opacity: 0.35, duration: 13, delay: -10, sway: 18, glyph: '•' },
  { left: '47%', size: 12, opacity: 0.58, duration: 19, delay: -6, sway: -26, glyph: '❄' },
  { left: '53%', size: 9, opacity: 0.42, duration: 17, delay: -14, sway: 20, glyph: '•' },
  { left: '59%', size: 14, opacity: 0.5, duration: 22, delay: -4, sway: -18, glyph: '❅' },
  { left: '65%', size: 10, opacity: 0.46, duration: 15, delay: -11, sway: 24, glyph: '❄' },
  { left: '71%', size: 11, opacity: 0.36, duration: 18, delay: -8, sway: -22, glyph: '•' },
  { left: '77%', size: 13, opacity: 0.54, duration: 16, delay: -1, sway: 20, glyph: '❄' },
  { left: '83%', size: 9, opacity: 0.4, duration: 20, delay: -13, sway: -16, glyph: '❅' },
  { left: '88%', size: 12, opacity: 0.48, duration: 14, delay: -6, sway: 22, glyph: '•' },
  { left: '94%', size: 10, opacity: 0.52, duration: 19, delay: -15, sway: -20, glyph: '❄' },
  { left: '20%', size: 8, opacity: 0.32, duration: 22, delay: -17, sway: 14, glyph: '•' },
  { left: '74%', size: 8, opacity: 0.34, duration: 21, delay: -16, sway: -14, glyph: '•' },
];

function SnowfallOverlay() {
  return (
    <div className="snowfall-overlay" aria-hidden="true">
      {SNOWFLAKES.map((flake, index) => (
        <span
          key={index}
          className="snowflake-particle"
          style={{
            left: flake.left,
            fontSize: `${flake.size}px`,
            '--flake-opacity': flake.opacity,
            '--flake-sway': `${flake.sway}px`,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
          }}
        >
          {flake.glyph}
        </span>
      ))}
    </div>
  );
}

export default memo(SnowfallOverlay);
