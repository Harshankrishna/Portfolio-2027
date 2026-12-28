'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import ThemeToggle from '@/components/ThemeToggle';

const NAV = [
  { href: '/admin', label: 'Dashboard', icon: 'ph-chart-bar' },
  { href: '/admin/projects', label: 'Projects & case studies', icon: 'ph-squares-four' },
  { section: 'Pages' },
  { href: '/admin/pages/home', label: 'Home', icon: 'ph-house' },
  { href: '/admin/pages/work', label: 'Work', icon: 'ph-briefcase' },
  { href: '/admin/pages/showcase', label: 'Showcase', icon: 'ph-images' },
  { href: '/admin/pages/about', label: 'About', icon: 'ph-user' },
  { section: 'Site' },
  { href: '/admin/pages/settings', label: 'Settings', icon: 'ph-gear-six' },
];

export default function AdminShell({ storageMode, children }) {
  const path = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const isActive = (href) => (href === '/admin' ? path === '/admin' : path.startsWith(href));
  const logout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-[#f6f6f4] font-sans text-gray-900 antialiased">
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-200 flex flex-col transition-transform lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="px-6 py-5 border-b border-gray-100">
          <Link href="/admin" className="font-display font-medium text-[20px]">HARSHAN</Link>
          <p className="text-xs text-gray-400 mt-0.5">Portfolio admin</p>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-4 flex flex-col gap-0.5">
          {NAV.map((item, i) => item.section ? (
            <p key={i} className="px-3 pt-5 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-gray-400">{item.section}</p>
          ) : (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isActive(item.href) ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100 hover:text-black'}`}>
              <i className={`ph ${item.icon} text-lg`}></i>{item.label}
            </Link>
          ))}
        </nav>
        <div className="p-3 border-t border-gray-100 flex flex-col gap-1">
          <ThemeToggle withLabel className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-100 text-left" />
          <a href="/" target="_blank" className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-100"><i className="ph ph-arrow-square-out text-lg"></i>View site</a>
          <button onClick={logout} className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-100 text-left"><i className="ph ph-sign-out text-lg"></i>Log out</button>
        </div>
      </aside>

      {open && <div className="fixed inset-0 z-30 bg-black/30 lg:hidden" onClick={() => setOpen(false)} />}

      <div className="lg:pl-64">
        <header className="lg:hidden sticky top-0 z-20 bg-white/90 backdrop-blur border-b border-gray-200 px-4 py-3 flex items-center gap-3">
          <button onClick={() => setOpen(true)} className="text-2xl" aria-label="Menu"><i className="ph ph-list"></i></button>
          <span className="font-display font-medium flex-1">Admin</span>
          <ThemeToggle className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-600" />
        </header>
        {storageMode !== 'redis' && (
          <div className={`px-6 py-2.5 text-sm ${storageMode === 'readonly' ? 'bg-amber-100 text-amber-900' : 'bg-blue-50 text-blue-900'}`}>
            {storageMode === 'readonly'
              ? <>⚠️ <b>Database not connected</b> — changes can’t be saved. In Vercel open <b>Storage → Create → Upstash for Redis</b>, connect it to this project, then redeploy.</>
              : <>Local mode — changes are saved to <code>data/local-db.json</code> on this computer.</>}
          </div>
        )}
        <main className="px-4 md:px-8 py-8 w-full">{children}</main>
      </div>
    </div>
  );
}
