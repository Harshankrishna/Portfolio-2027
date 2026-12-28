'use client';

import { useEffect, useRef, useState } from 'react';
import { track } from './track';

// Counts one page view when the page mounts.
export function PageView({ id }) {
  useEffect(() => { track('view', id); }, [id]);
  return null;
}

// <a> that records a click before navigating.
export function TrackLink({ event, id, children, ...props }) {
  return (
    <a {...props} onClick={(e) => { track(event, id); props.onClick?.(e); }}>
      {children}
    </a>
  );
}

// Scroll reveal (home page), same thresholds as the original script.
export function RevealOnScroll() {
  useEffect(() => {
    const els = () => document.querySelectorAll('.reveal-scope .reveal');
    const run = () => {
      const h = window.innerHeight;
      els().forEach((el) => {
        if (el.getBoundingClientRect().top < h - 100) el.classList.add('active');
      });
    };
    window.addEventListener('scroll', run, { passive: true });
    run();
    return () => window.removeEventListener('scroll', run);
  }, []);
  return null;
}

// Mouse parallax for the floating hero cards.
export function HeroParallax() {
  useEffect(() => {
    const onMove = (e) => {
      const x = window.innerWidth / 2 - e.clientX;
      const y = window.innerHeight / 2 - e.clientY;
      document.querySelectorAll('.parallax-layer').forEach((layer) => {
        const speed = parseFloat(layer.getAttribute('data-speed'));
        layer.style.transform = `translate3d(${x * speed}px, ${y * speed}px, 0px)`;
      });
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);
  return null;
}

// About page accordion item (first one opens by default).
export function AccordionItem({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-gray-800 pb-6">
      <button className="w-full flex justify-between items-center text-left py-4 group" onClick={() => setOpen((o) => !o)}>
        <h3 className="text-xl md:text-2xl font-medium text-gray-200 group-hover:text-white transition-colors">{title}</h3>
        <span className="text-2xl font-light text-gray-500 transition-transform duration-300 transform" style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}>
          {open ? '−' : '+'}
        </span>
      </button>
      <div className={`accordion-content${open ? ' open' : ''}`}>
        <p className="text-gray-400 text-lg leading-relaxed mt-2 pb-4">{children}</p>
      </div>
    </div>
  );
}

// Plays a video only while it's on screen (and downloads it only once it's near),
// so pages with many videos load fast.
function observeVideo(v) {
  v.muted = true;
  const io = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) v.play().catch(() => {});
    else if (!v.paused) v.pause();
  }, { rootMargin: '200px 0px' });
  io.observe(v);
  return () => io.disconnect();
}

export function AutoVideo({ src, className }) {
  const ref = useRef(null);
  useEffect(() => (ref.current ? observeVideo(ref.current) : undefined), [src]);
  return <video ref={ref} src={src} loop muted playsInline preload="none" className={className} />;
}

// For case-study HTML: videos marked data-autoplay (see lib/html.js).
export function LazyVideos() {
  useEffect(() => {
    const cleanups = [...document.querySelectorAll('video[data-autoplay]')].map(observeVideo);
    return () => cleanups.forEach((c) => c());
  }, []);
  return null;
}

// Loads the Spline 3D viewer after the page has finished loading, so it
// doesn't compete with the content you see first.
export function DeferredSpline() {
  useEffect(() => {
    let cancelled = false;
    const load = () => {
      if (cancelled || document.querySelector('script[data-spline]')) return;
      const s = document.createElement('script');
      s.type = 'module';
      s.src = 'https://unpkg.com/@splinetool/viewer@1.12.97/build/spline-viewer.js';
      s.dataset.spline = '1';
      document.head.appendChild(s);
    };
    const idle = () => (window.requestIdleCallback ? requestIdleCallback(load, { timeout: 2500 }) : setTimeout(load, 600));
    if (document.readyState === 'complete') idle();
    else window.addEventListener('load', idle, { once: true });
    return () => { cancelled = true; window.removeEventListener('load', idle); };
  }, []);
  return null;
}
