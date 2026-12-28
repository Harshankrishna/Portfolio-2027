'use client';

import '@phosphor-icons/web/regular';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ThemeToggle from '@/components/ThemeToggle';

export default function LoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setError('');
    const res = await fetch('/api/admin/login', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password }),
    });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (res.ok) { router.push('/admin'); router.refresh(); } else setError(data.error || 'Login failed');
  };

  return (
    <div className="min-h-screen bg-[#f6f6f4] flex items-center justify-center px-4 font-sans relative">
      <ThemeToggle className="absolute top-5 right-5 w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-600" />
      <form onSubmit={submit} className="bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl border border-gray-100">
        <p className="font-display font-medium text-[20px] mb-1">HARSHAN</p>
        <h1 className="font-serif italic text-2xl text-brand-navy mb-6">Admin sign in</h1>
        <input
          type="password" autoFocus required value={password} onChange={(e) => { setPassword(e.target.value); setError(''); }}
          placeholder="Admin password"
          className={`w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-1 transition-colors ${error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-brand-navy focus:ring-brand-navy'}`}
        />
        {error && <p className="text-red-500 text-xs mt-2 font-medium">{error}</p>}
        <button disabled={busy} className="w-full bg-black text-white rounded-full py-3 font-medium hover:bg-gray-800 transition-colors mt-5 disabled:opacity-60">
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </div>
  );
}
