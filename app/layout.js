import { DM_Sans, Figtree, Libre_Baskerville } from 'next/font/google';
import './globals.css';
import { getDoc } from '@/lib/content';

// Fonts are downloaded at build time and served from your own domain
// (no render-blocking request to Google on every visit).
const dmSans = DM_Sans({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--font-dm-sans', display: 'swap' });
const figtree = Figtree({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-figtree', display: 'swap', preload: false });
const baskerville = Libre_Baskerville({ subsets: ['latin'], weight: ['400', '700'], style: ['normal', 'italic'], variable: '--font-baskerville', display: 'swap' });

// Dark theme is an admin-panel feature only; the public site always stays light.
const adminTheme = `try{if(location.pathname.indexOf('/admin')===0&&localStorage.getItem('pf-theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}`;

export async function generateMetadata() {
  const s = await getDoc('settings');
  return {
    title: s.siteTitle,
    description: s.siteDescription,
    icons: { icon: '/Assets/favicon.png', apple: '/Assets/apple-touch-icon.png' },
  };
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`scroll-smooth ${dmSans.variable} ${figtree.variable} ${baskerville.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: adminTheme }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
