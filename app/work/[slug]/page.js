import '@phosphor-icons/web/regular';
import { notFound } from 'next/navigation';
import { getDoc, getProject, getProjectBody, publicProject } from '@/lib/content';
import { isAdmin, isUnlocked } from '@/lib/auth';
import Nav from '@/components/site/Nav';
import Footer from '@/components/site/Footer';
import { LazyVideos, PageView } from '@/components/site/Interactive';
import { cssForHtml } from '@/lib/tw';
import { optimizeBodyHtml } from '@/lib/html';
import { LockedCaseStudy } from '@/components/site/PasswordModal';
import BackButton from '@/components/site/BackButton';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return {};
  return { title: project.pageTitle || project.title, description: project.metaDescription || undefined };
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project || project.slug !== slug) notFound();

  const admin = await isAdmin();
  // Drafts and "coming soon" projects are only viewable by you (as a preview).
  if (project.status !== 'published' && !admin) notFound();

  const settings = await getDoc('settings');
  const lock = { title: settings.lockTitle, message: settings.lockMessage };
  const unlocked = admin || (await isUnlocked(project));
  // The body is only fetched (and sent to the browser) once unlocked.
  const body = unlocked ? optimizeBodyHtml(await getProjectBody(project.id)) : null;
  const css = unlocked ? await cssForHtml(body) : '';

  return (
    <div className="relative case-scrollbar bg-white text-gray-900 font-sans antialiased selection:bg-blue-200 selection:text-blue-900">
      <Nav settings={settings} variant="case" />
      <BackButton />

      {unlocked ? (
        <>
          {css && <style dangerouslySetInnerHTML={{ __html: css }} />}
          <main className="case-body" dangerouslySetInnerHTML={{ __html: body }} />
          <LazyVideos />
        </>
      ) : (
        <main>
          <LockedCaseStudy project={publicProject(project)} lock={lock} />
        </main>
      )}

      <Footer settings={settings} className="" />
      {unlocked && <PageView id={`case/${project.slug}`} />}
    </div>
  );
}
