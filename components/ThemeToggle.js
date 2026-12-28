'use client';

import { useEffect, useState } from 'react';

// Light/dark switch for the admin panel (the public site is always light).
export default function ThemeToggle({ className = '', withLabel = false }) {
  const [dark, setDark] = useState(false);

  // Admin only: apply the saved theme while in the admin, and always
  // return to the light design when leaving it.
  useEffect(() => {
    let saved = false;
    try { saved = localStorage.getItem('pf-theme') === 'dark'; } catch {}
    document.documentElement.classList.toggle('dark', saved);
    setDark(saved);
    return () => document.documentElement.classList.remove('dark');
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    try { localStorage.setItem('pf-theme', next ? 'dark' : 'light'); } catch {}
  };

  return (
    <button type="button" onClick={toggle} className={className} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} title={dark ? 'Light theme' : 'Dark theme'}>
      <i className={`ph ${dark ? 'ph-sun' : 'ph-moon'} text-lg`}></i>
      {withLabel && <span>{dark ? 'Light theme' : 'Dark theme'}</span>}
    </button>
  );
}
