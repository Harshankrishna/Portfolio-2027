// Makes stored case-study HTML load faster without changing how it looks:
// - images below the first one load lazily (only when scrolled near)
// - autoplay videos don't download until they're on screen (see LazyVideos)
export function optimizeBodyHtml(html) {
  if (!html) return html;
  let imgIndex = 0;
  return html
    .replace(/<img\b([^>]*?)\s*\/?>/gi, (tag, attrs) => {
      imgIndex++;
      if (/\bloading\s*=/.test(attrs)) return tag;
      return imgIndex === 1
        ? `<img${attrs} fetchpriority="high" decoding="async">`
        : `<img loading="lazy" decoding="async"${attrs}>`;
    })
    .replace(/<video\b([^>]*)>/gi, (tag, attrs) => {
      if (!/\bautoplay\b/i.test(attrs)) return tag;
      let a = attrs.replace(/\bautoplay\b(="[^"]*")?/i, 'data-autoplay');
      if (!/\bpreload\s*=/.test(a)) a += ' preload="none"';
      if (!/\bmuted\b/.test(a)) a += ' muted';
      return `<video${a}>`;
    });
}
