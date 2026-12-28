import { getAllProjects, getDoc, publicProject } from '@/lib/content';
import Nav from '@/components/site/Nav';
import Footer from '@/components/site/Footer';
import { ProjectArticle, UiWorkCard } from '@/components/site/ProjectCards';
import { PageView } from '@/components/site/Interactive';

// Served from cache and refreshed when you save in the admin (or every 5 min).
export const dynamic = 'force-static';
export const revalidate = 300;

export async function generateMetadata() {
  const work = await getDoc('work');
  return { title: work.pageTitle };
}

export default async function WorkPage() {
  const [settings, work, all] = await Promise.all([getDoc('settings'), getDoc('work'), getAllProjects()]);
  const lock = { title: settings.lockTitle, message: settings.lockMessage };
  const visible = all.filter((p) => p.status !== 'draft').map(publicProject);
  const caseStudies = visible.filter((p) => p.type === 'case-study');
  const uiWorks = visible.filter((p) => p.type === 'ui-work');

  return (
    <div className="bg-[#fcfcfc] text-gray-900 font-sans antialiased selection:bg-primary selection:text-white">
      <Nav settings={settings} active="work" />

      <header className="pt-40 pb-20 px-6 max-w-7xl mx-auto text-center md:text-left flex flex-col items-center md:items-start">
        <p className="font-serif italic text-primary text-xl md:text-2xl mb-4">{work.eyebrow}</p>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight max-w-4xl text-[#001122]">{work.heading}</h1>
      </header>

      <main className="max-w-7xl mx-auto px-6 pb-32">
        <h2 className="font-serif italic text-primary text-3xl mb-16 border-b border-gray-200 pb-4">{work.projectsTitle}</h2>
        {caseStudies.map((p, i) => (
          <ProjectArticle key={p.id} project={p} lock={lock} last={i === caseStudies.length - 1} />
        ))}
      </main>

      {uiWorks.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 pb-32">
          <h2 className="font-serif italic text-2xl md:text-3xl text-brand-navy mb-10 reveal">{work.uiWorksTitle}</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {uiWorks.map((p) => <UiWorkCard key={p.id} project={p} lock={lock} />)}
          </div>
        </section>
      )}

      <Footer settings={settings} />
      <PageView id="work" />
    </div>
  );
}
