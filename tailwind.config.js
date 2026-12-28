const { extend, SITE_FONTS } = require('./tailwind.theme');

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}', './lib/**/*.js', './data/seed.json'],
  // Project-card grid widths are built from numbers stored in the database.
  safelist: Array.from({ length: 12 }, (_, i) => `md:col-span-${i + 1}`),
  theme: { extend: extend(SITE_FONTS) },
  plugins: [],
};
