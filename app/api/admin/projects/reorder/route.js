import { adminRoute } from '@/lib/api';
import { reorderProjects } from '@/lib/content';

export const POST = adminRoute(async (request) => {
  const { ids } = await request.json();
  if (!Array.isArray(ids)) throw new Error('ids must be an array');
  await reorderProjects(ids.map(String));
  return Response.json({ ok: true });
});
