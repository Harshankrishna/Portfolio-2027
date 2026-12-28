// Single source of truth for the design tokens (fonts, colours, animations).
// Used by tailwind.config.js (build), the case-study CSS compiler, and the
// admin editor preview.
const colors = {
  brand: { navy: '#001666', gray: '#6b6b6b', light: '#f6f6f6' },
  primary: '#001666',
  dark: '#121212',
  offwhite: '#f3f3ee',
  cardbg: '#f8f8ff',
  light: '#F8F6F3',
  lavender: '#E2E1FC',
};

const fontFamily = (names) => ({
  sans: [names.sans, 'sans-serif'],
  display: [names.display, 'sans-serif'],
  figtree: [names.display, 'sans-serif'],
  serif: [names.serif, 'serif'],
});

const extend = (names) => ({
  fontFamily: fontFamily(names),
  colors,
  animation: { 'spin-slow': 'spin 12s linear infinite', marquee: 'marquee 30s linear infinite' },
  keyframes: { marquee: { '0%': { transform: 'translateX(0%)' }, '100%': { transform: 'translateX(-100%)' } } },
});

// Self-hosted fonts (next/font) expose CSS variables; the admin preview iframe uses Google Fonts names.
const SITE_FONTS = { sans: 'var(--font-dm-sans)', display: 'var(--font-figtree)', serif: 'var(--font-baskerville)' };
const CDN_FONTS = { sans: '"DM Sans"', display: '"Figtree"', serif: '"Libre Baskerville"' };

module.exports = { extend, SITE_FONTS, CDN_FONTS };
