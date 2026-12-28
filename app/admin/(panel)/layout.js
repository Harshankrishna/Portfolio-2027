import '@phosphor-icons/web/regular';
import { redirect } from 'next/navigation';
import { isAdmin } from '@/lib/auth';
import { storageMode } from '@/lib/db';
import AdminShell from '@/components/admin/AdminShell';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin · Portfolio', robots: { index: false, follow: false } };

export default async function AdminLayout({ children }) {
  if (!(await isAdmin())) redirect('/admin/login');
  return <AdminShell storageMode={storageMode}>{children}</AdminShell>;
}
