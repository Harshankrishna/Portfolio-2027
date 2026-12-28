'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { track } from './track';

// Same look as the original "Protected Content" modal, but the password is
// checked on the server — it is never shipped to the browser.
export function PasswordModal({ project, title, message, open, onClose, standalone = false }) {
  const router = useRouter();
  const [shown, setShown] = useState(false);
  const [value, setValue] = useState('');
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);
  const input = useRef(null);

  useEffect(() => {
    if (!open) { setShown(false); return; }
    setValue(''); setError(false);
    const raf = requestAnimationFrame(() => { setShown(true); input.current?.focus(); });
    return () => cancelAnimationFrame(raf);
  }, [open]);

  if (!open) return null;

  const close = () => {
    setShown(false);
    setTimeout(() => onClose?.(), 300);
  };

  // busy: false | 'checking' (verifying password) | 'opening' (loading the case study)
  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setBusy('checking');
    try {
      const res = await fetch('/api/unlock', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: project.id, password: value }),
      });
      if (res.ok) {
        // Stay in the loading state until the case study replaces this popup.
        setBusy('opening');
        if (standalone) router.refresh();
        else router.push(`/work/${project.slug}`);
        setTimeout(() => setBusy(false), 20000); // safety net if navigation fails
        return;
      }
      setError(true);
    } catch {
      setError(true);
    }
    setBusy(false);
  };

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${shown ? '' : 'opacity-0'}`}
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}
    >
      <div className={`text-left bg-white rounded-2xl p-8 max-w-sm w-full mx-4 shadow-2xl transform transition-transform duration-300 ${shown ? '' : 'scale-95'}`}>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-brand-navy">{title}</h3>
          <button type="button" onClick={close} className="text-gray-400 hover:text-black text-2xl leading-none transition-colors" aria-label="Close">&times;</button>
        </div>
        <p className="text-sm text-gray-600 mb-6">{message}</p>
        <form className="flex flex-col gap-4" onSubmit={submit}>
          <div>
            <input
              ref={input}
              type="password"
              value={value}
              onChange={(e) => { setValue(e.target.value); setError(false); }}
              className={`w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-brand-navy focus:ring-1 focus:ring-brand-navy transition-colors ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
              placeholder="Enter password"
              required
              disabled={Boolean(busy)}
            />
            {error && <p className="text-red-500 text-xs mt-2 font-medium">Incorrect password. Please try again.</p>}
          </div>
          <button type="submit" disabled={Boolean(busy)} aria-busy={Boolean(busy)} className="inline-flex items-center justify-center gap-2 bg-black text-white rounded-full py-3 font-medium hover:bg-gray-800 transition-colors mt-2 disabled:cursor-wait disabled:hover:bg-black">
            {busy && (
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25" />
                <path d="M22 12a10 10 0 0 0-10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            )}
            {busy === 'checking' ? 'Checking…' : busy === 'opening' ? 'Opening case study…' : 'Unlock Case Study'}
          </button>
        </form>
      </div>
    </div>
  );
}

// "View Case Study →" link. Opens the password modal when the project is locked.
export function CaseStudyLink({ project, lock, className, children }) {
  const [open, setOpen] = useState(false);
  const href = `/work/${project.slug}`;
  if (!project.locked) {
    return <a href={href} className={className} onClick={() => track('click', project.slug)}>{children}</a>;
  }
  return (
    <>
      <a href={href} className={className} onClick={(e) => { e.preventDefault(); track('click', project.slug); setOpen(true); }}>
        {children}
      </a>
      <PasswordModal project={project} title={lock.title} message={lock.message} open={open} onClose={() => setOpen(false)} />
    </>
  );
}

// Shown in place of the content when a locked case study is opened directly.
export function LockedCaseStudy({ project, lock }) {
  const router = useRouter();
  return (
    <div className="min-h-[70vh] pt-40 pb-24 px-6 flex flex-col items-center justify-center text-center">
      <p className="text-5xl mb-6">&#128274;</p>
      <h1 className="font-serif italic text-3xl md:text-4xl text-brand-navy mb-4">{project.title}</h1>
      <p className="text-gray-600 mb-8">{lock.message}</p>
      <PasswordModal project={project} title={lock.title} message={lock.message} open standalone onClose={() => router.push('/work')} />
    </div>
  );
}
