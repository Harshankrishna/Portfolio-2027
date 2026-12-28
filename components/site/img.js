// Serves images through Next's image optimizer at the size they're displayed
// (AVIF/WebP, resized, cached on Vercel's CDN). Keeps plain <img> tags, so the
// markup and design stay exactly the same.
const OPTIMIZABLE = /^\/(?!\/)|^https:\/\/[^/]+\.public\.blob\.vercel-storage\.com\//;

export function optimized(src, width) {
  if (!src || /\.svg(\?|#|$)/i.test(src) || !OPTIMIZABLE.test(src) || src.startsWith('/_next/')) return src;
  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`;
}

// props for <img>: src at 1x width plus a 2x version for retina screens.
export function imgProps(src, width1x, width2x) {
  const one = optimized(src, width1x);
  if (one === src) return { src };
  return { src: one, srcSet: `${one} 1x, ${optimized(src, width2x)} 2x` };
}
