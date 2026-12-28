// Tailwind Play CDN setup — used ONLY by the admin case-study editor preview
// (an iframe), so new classes typed into the editor preview instantly.
// The public site uses build-time CSS (tailwind.config.js) and lib/tw.js.
import theme from '@/tailwind.theme';

export const tailwindConfig = `tailwind.config = ${JSON.stringify({ darkMode: 'class', theme: { extend: theme.extend(theme.CDN_FONTS) } })};`;
export const TAILWIND_CDN = 'https://cdn.tailwindcss.com/3.4.16';
export const PHOSPHOR_CSS = 'https://unpkg.com/@phosphor-icons/web@2.1.2/src/regular/style.css';
export const FONTS_URL = 'https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Figtree:ital,wght@0,300..900;1,300..900&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&display=swap';
