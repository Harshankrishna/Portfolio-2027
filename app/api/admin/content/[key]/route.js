import { adminRoute } from '@/lib/api';
import { PAGE_KEYS, getDoc, saveDoc } from '@/lib/content';

export const GET = adminRoute(async (_req, { params }) => {
  const { key } = await params;
  return Response.json(await getDoc(key));
});

export const PUT = adminRoute(async (request, { params }) => {
  const { key } = await params;
  if (!PAGE_KEYS.includes(key)) return Response.json({ error: 'Unknown page' }, { status: 404 });
  const value = await request.json();
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Invalid content');
  await saveDoc(key, value);
  return Response.json({ ok: true });
});
