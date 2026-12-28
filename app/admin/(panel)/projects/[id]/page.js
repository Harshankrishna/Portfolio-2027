import { notFound } from 'next/navigation';
import { getProject, getProjectBody, publicProject } from '@/lib/content';
import ProjectEditor from '@/components/admin/ProjectEditor';

export default async function EditProjectPage({ params }) {
  const { id } = await params;
  const project = await getProject(id);
  if (!project || project.id !== id) notFound();
  const body = await getProjectBody(id);
  return <ProjectEditor key={id} initial={publicProject(project)} initialBody={body} />;
}
