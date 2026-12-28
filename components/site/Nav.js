'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { track } from './track';
import { ArrowUpRight, List, X } from './Icons';

const LINKS = [
  { href: '/work', label: 'Work', key: 'work' },
  { href: '/showcase', label: 'Showcase', key: 'showcase' },
  { href: '/about', label: 'About', key: 'about' },
];

// variant "main" = home/work/showcase/about, "case" = case-study pages (matches original markup)
export default function Nav({ settings, active = '', variant = 'main' }) {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > last.current && y > 80);
      last.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const desktopClass = (key) => {
    if (variant === 'case') {
      return key === 'work'
        ? 'font-display font-medium text-[15px] hover:text-blue-600 transition-colors'
        : 'font-display font-medium text-[15px] text-gray-500 hover:text-blue-600 transition-colors';
    }
    return key === active
      ? 'font-display font-medium text-[15px] text-black transition-colors'
      : 'font-display font-medium text-[15px] text-gray-500 hover:text-black transition-colors';
  };
  const mobileClass = (key) => (key === active ? 'font-display font-medium text-lg' : 'font-display font-medium text-lg text-gray-600');
  const mobileResumeClass = active && active !== 'home' ? 'font-medium text-blue-600 mt-2' : 'font-medium text-black mt-2';

  return (
    <nav id="navbar" className={`fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 transition-transform duration-300 ${hidden ? '-translate-y-full' : ''}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link href="/" prefetch={false} className="flex items-center gap-2 group font-display font-medium text-[20px] text-black transition-colors">
          {settings.brandName}
        </Link>

        <div className="hidden md:flex items-center gap-8 bg-gray-50/50 px-8 py-3 rounded-full border border-gray-100">
          {LINKS.map((l) => (
            <Link key={l.key} href={l.href} prefetch={false} className={desktopClass(l.key)}>{l.label}</Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
        {variant === 'case' ? (
          <div className="hidden md:flex">
            <a target="_blank" rel="noreferrer" href={settings.resumeUrl} onClick={() => track('resume', 'nav')} className="flex items-center gap-2 bg-dark text-white px-6 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors shadow-sm hover:shadow-md">
              Resume
              <ArrowUpRight />
            </a>
          </div>
        ) : (
          <div className="hidden md:flex flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full font-medium shadow-sm hover:shadow-md transition-transform duration-300 hover:scale-105">
            <a target="_blank" rel="noreferrer" href={settings.resumeUrl} onClick={() => track('resume', 'nav')}>
              Resume
              <ArrowUpRight />
            </a>
          </div>
        )}
        <button className="md:hidden text-2xl text-gray-800" id="mobile-menu-btn" aria-label="Menu" onClick={() => setOpen((o) => !o)}>
          {open ? <X /> : <List />}
        </button>
        </div>
      </div>

      <div className={`md:hidden ${open ? 'flex' : 'hidden'} bg-white border-t border-gray-100 px-6 py-4 flex-col gap-4 absolute w-full shadow-xl`} id="mobile-menu">
        {LINKS.map((l) => (
          <Link key={l.key} href={l.href} prefetch={false} className={mobileClass(l.key)} onClick={() => setOpen(false)}>{l.label}</Link>
        ))}
        <a target="_blank" rel="noreferrer" href={settings.resumeUrl} className={mobileResumeClass} onClick={() => { track('resume', 'nav-mobile'); setOpen(false); }}>
          View Resume <ArrowUpRight />
        </a>
      </div>
    </nav>
  );
}
