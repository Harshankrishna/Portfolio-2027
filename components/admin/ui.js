'use client';

import { useCallback, useState } from 'react';

export const cls = {
  input: 'w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-gray-400',
  label: 'block text-[11px] font-semibold uppercase tracking-wider text-gray-500 mb-1.5',
  hint: 'text-xs text-gray-400 mt-1',
  card: 'bg-white rounded-2xl border border-gray-200 p-6',
  btn: 'inline-flex items-center justify-center gap-2 bg-black text-white rounded-full px-5 py-2 text-sm font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed',
  btn2: 'inline-flex items-center justify-center gap-2 border border-gray-200 bg-white text-gray-800 rounded-full px-4 py-2 text-sm font-medium hover:bg-gray-50 transition-colors disabled:opacity-50',
  btnDanger: 'inline-flex items-center justify-center gap-2 border border-red-200 bg-white text-red-600 rounded-full px-4 py-2 text-sm font-medium hover:bg-red-50 transition-colors disabled:opacity-50',
  icon: 'inline-flex items-center justify-center w-8 h-8 rounded-lg border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 hover:text-black disabled:opacity-30 disabled:cursor-not-allowed',
};

export function useToast() {
  const [toast, setToast] = useState(null);
  const show = useCallback((message, kind = 'ok') => {
    setToast({ message, kind, at: Date.now() });
    setTimeout(() => setToast((t) => (t && Date.now() - t.at >= 3900 ? null : t)), 4000);
  }, []);
  const node = toast ? (
    <div className={`fixed bottom-6 right-6 z-[200] max-w-sm rounded-xl px-4 py-3 text-sm shadow-xl ${toast.kind === 'error' ? 'bg-red-600 text-white' : 'bg-black text-white'}`}>
      {toast.message}
    </div>
  ) : null;
  return [show, node];
}

export async function api(url, { method = 'GET', body } = {}) {
  const res = await fetch(url, {
    method,
    headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

export function PageHeader({ title, subtitle, children }) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
      <div>
        <h1 className="font-serif italic text-3xl text-brand-navy">{title}</h1>
        {subtitle && <p className="text-sm text-gray-500 mt-2">{subtitle}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-3">{children}</div>}
    </div>
  );
}
