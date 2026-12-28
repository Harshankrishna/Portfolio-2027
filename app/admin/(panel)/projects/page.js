import { getAllProjects, publicProject } from '@/lib/content';
import { getStats } from '@/lib/stats';
import ProjectsManager from '@/components/admin/ProjectsManager';

export default async function ProjectsPage() {
  const [projects, { totals }] = await Promise.all([getAllProjects(), getStats(1)]);
  const stats = {};
  for (const p of projects) {
    stats[p.slug] = { views: totals[`view:case/${p.slug}`] || 0, clicks: totals[`click:${p.slug}`] || 0 };
  }
  return <ProjectsManager initial={projects.map(publicProject)} stats={stats} />;
}
