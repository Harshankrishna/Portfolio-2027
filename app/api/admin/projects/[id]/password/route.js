import { adminRoute } from '@/lib/api';
import { setProjectPasswordHash } from '@/lib/content';
import { hashPassword } from '@/lib/auth';

// Set or change the case-study password.
export const PUT = adminRoute(async (request, { params }) => {
  const { id } = await params;
  const { password } = await request.json();
  if (!password || String(password).length < 4) throw new Error('Use at least 4 characters');
  const p = await setProjectPasswordHash(id, hashPassword(String(password)));
  if (!p) return Response.json({ error: 'Not found' }, { status: 404 });
  return Response.json({ ok: true, locked: true });
});

// Remove the password (case study becomes public).
export const DELETE = adminRoute(async (_req, { params }) => {
  const { id } = await params;
  const p = await setProjectPasswordHash(id, '');
  if (!p) return Response.json({ error: 'Not found' }, { status: 404 });
  return Response.json({ ok: true, locked: false });
});
