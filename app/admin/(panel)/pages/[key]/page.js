import { notFound } from 'next/navigation';
import { PAGE_KEYS, getDoc } from '@/lib/content';
import PageEditor from '@/components/admin/PageEditor';

export default async function EditPage({ params }) {
  const { key } = await params;
  if (!PAGE_KEYS.includes(key)) notFound();
  const doc = await getDoc(key);
  return <PageEditor key={key} pageKey={key} initial={doc} />;
}
