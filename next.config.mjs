/** @type {import('next').NextConfig} */
const legacyCaseStudies = ['ragworks', 'mikloset', 'payslate', 'dotmite', 'exchange', 'sos', 'iwurk', 'wordpress', 'blockchain', 'hollywood', 'tourist'];

const nextConfig = {
  // Images are resized/converted on the fly and cached on Vercel's CDN (see components/site/img.js).
  images: {
    deviceSizes: [640, 828, 1080, 1200, 1920, 2048],
    imageSizes: [32, 64, 96, 128, 256, 384],
    qualities: [75],
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 31,
    remotePatterns: [{ protocol: 'https', hostname: '*.public.blob.vercel-storage.com' }],
  },
  // Compiles case-study CSS on the server (lib/tw.js).
  serverExternalPackages: ['tailwindcss', 'postcss'],
  // Long browser caching for your images and videos.
  async headers() {
    return [{ source: '/Assets/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' }] }];
  },
  // Old .html links (bookmarks, LinkedIn, Behance) keep working.
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/works.html', destination: '/work', permanent: true },
      { source: '/showcase.html', destination: '/showcase', permanent: true },
      { source: '/Showcase.html', destination: '/showcase', permanent: true },
      { source: '/about.html', destination: '/about', permanent: true },
      { source: '/RMP.html', destination: '/work/rmp', permanent: true },
      ...legacyCaseStudies.map((s) => ({ source: `/${s}.html`, destination: `/work/${s}`, permanent: true })),
    ];
  },
};

export default nextConfig;
