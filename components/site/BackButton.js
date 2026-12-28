'use client';

import { useRouter } from 'next/navigation';

// "← Back": returns to the previous page on this site, or to Work if the
// visitor arrived directly (e.g. from a shared link).
export default function BackButton() {
  const router = useRouter();
  const goBack = (e) => {
    e.preventDefault();
    let sameSite = false;
    try { sameSite = document.referrer && new URL(document.referrer).origin === location.origin; } catch {}
    if (sameSite && window.history.length > 1) router.back();
    else router.push('/work');
  };

  return (
    <div className="absolute top-24 md:top-28 left-0 right-0 z-20 pointer-events-none">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <a
          href="/work"
          onClick={goBack}
          className="pointer-events-auto inline-flex items-center gap-2 bg-white/80 backdrop-blur-md border border-gray-200 text-gray-700 hover:text-black hover:border-gray-400 rounded-full pl-3 pr-4 py-2 text-sm font-medium shadow-sm transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
            <path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z" />
          </svg>
          Back
        </a>
      </div>
    </div>
  );
}
