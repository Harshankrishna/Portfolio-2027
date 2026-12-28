import { adminRoute } from '@/lib/api';
import { cssForHtml } from '@/lib/tw';
import { optimizeBodyHtml } from '@/lib/html';
import { deleteProject, getAllProjects, getProject, publicProject, slugify, upsertProject } from '@/lib/content';

const EDITABLE = ['title', 'slug', 'type', 'status', 'showOnHome', 'year', 'summary', 'summaryBold', 'logo', 'logoW', 'logoH',
  'media', 'mediaHeight', 'banner', 'liveUrl', 'linkLabel', 'pageTitle', 'metaDescription'];

export const PUT = adminRoute(async (request, { params }) => {
  const { id } = await params;
  const existing = await getProject(id);
  if (!existing || existing.id !== id) return Response.json({ error: 'Not found' }, { status: 404 });
  const { project = {}, body } = await request.json();

  const patch = {};
  for (const k of EDITABLE) if (k in project) patch[k] = project[k];
  if ('slug' in patch) {
    patch.slug = slugify(patch.slug);
    const clash = (await getAllProjects()).find((p) => p.id !== id && p.slug === patch.slug);
    if (clash) throw new Error(`The URL "/work/${patch.slug}" is already used by "${clash.title}"`);
  }
  const saved = await upsertProject({ ...existing, ...patch, id }, typeof body === 'string' ? body : undefined);
  // Pre-build this page's CSS so the first visitor doesn't wait for it.
  if (typeof body === 'string') await cssForHtml(optimizeBodyHtml(body)).catch(() => {});
  return Response.json({ project: publicProject(saved) });
});

export const DELETE = adminRoute(async (_req, { params }) => {
  const { id } = await params;
  await deleteProject(id);
  return Response.json({ ok: true });
});
