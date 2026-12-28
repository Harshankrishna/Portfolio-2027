import { adminRoute } from '@/lib/api';
import { getAllProjects, slugify, upsertProject } from '@/lib/content';
import { CASE_STUDY_TEMPLATE } from '@/components/admin/blocks';

export const POST = adminRoute(async (request) => {
  const { title, type } = await request.json();
  if (!title?.trim()) throw new Error('Title is required');
  const list = await getAllProjects();
  let slug = slugify(title);
  const taken = new Set(list.flatMap((p) => [p.slug, p.id]));
  for (let n = 2; taken.has(slug); n++) slug = `${slugify(title)}-${n}`;

  const kind = type === 'ui-work' ? 'ui-work' : 'case-study';
  const project = {
    id: slug, slug, type: kind, title: title.trim(), status: 'draft', showOnHome: false,
    year: String(new Date().getFullYear()), summary: '', summaryBold: '', logo: '', logoW: 36, logoH: 36,
    media: [], mediaHeight: 280, banner: '', liveUrl: '',
    linkLabel: kind === 'ui-work' ? 'View UI Design' : 'View Case Study',
    pageTitle: `${title.trim()} - Case Study`, metaDescription: '', passwordHash: '',
  };
  await upsertProject(project, CASE_STUDY_TEMPLATE(title.trim()));
  return Response.json({ id: project.id });
});
