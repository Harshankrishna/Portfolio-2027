import 'server-only';
import crypto from 'node:crypto';
import postcss from 'postcss';
import tailwindcss from 'tailwindcss';
import theme from '@/tailwind.theme';
import { store } from './db';

// Case-study HTML lives in the database, so classes typed in the editor after
// the site was built aren't in the main stylesheet. This compiles exactly the
// utilities a page uses (once per version of the page) and caches the result.
const memory = new Map();

export async function cssForHtml(html) {
  if (!html) return '';
  const hash = 'v2-' + crypto.createHash('sha1').update(html).digest('hex').slice(0, 20); // bump 'v2' when the compile settings change
  if (memory.has(hash)) return memory.get(hash);

  const key = `twcss:${hash}`;
  let css = await store.get(key).catch(() => null);
  if (typeof css !== 'string') {
    const result = await postcss([
      tailwindcss({
        content: [{ raw: html, extension: 'html' }],
        darkMode: 'class',
        theme: { extend: theme.extend(theme.SITE_FONTS) },
        corePlugins: { preflight: false },
        // Scope every rule to the case-study content, so it can never
        // override the header/footer (e.g. `.hidden` beating `md:flex`).
        important: '.case-body',
      }),
    ]).process('@tailwind utilities;', { from: undefined });
    css = result.css;
    store.set(key, css).catch(() => {});
  }
  if (memory.size > 200) memory.clear();
  memory.set(hash, css);
  return css;
}
