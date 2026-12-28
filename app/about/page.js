import { getDoc } from '@/lib/content';
import Nav from '@/components/site/Nav';
import Footer from '@/components/site/Footer';
import { AccordionItem, PageView } from '@/components/site/Interactive';
import { imgProps } from '@/components/site/img';

// Served from cache and refreshed when you save in the admin (or every 5 min).
export const dynamic = 'force-static';
export const revalidate = 300;

export async function generateMetadata() {
  const about = await getDoc('about');
  return { title: about.pageTitle };
}

export default async function AboutPage() {
  const [settings, about] = await Promise.all([getDoc('settings'), getDoc('about')]);

  return (
    <div className="bg-white text-[#050505] font-sans antialiased selection:bg-black selection:text-white">
      <Nav settings={settings} active="about" />

      <section className="max-w-screen-xl mx-auto px-6 md:px-12 pt-32 pb-12 md:pt-40 md:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
        <div className="lg:col-span-7 flex flex-col gap-8">
          <h3 className="font-serif italic text-2xl md:text-3xl text-primary">{about.eyebrow}</h3>
          <h1 className="text-4xl md:text-5xl lg:text-5xl font-medium leading-[1.15] tracking-tight">{about.heading}</h1>
          <p className="text-gray-600 text-lg md:text-xl leading-relaxed max-w-2xl">{about.intro}</p>
        </div>
        <div className="lg:col-span-5 w-full">
          <div className="w-full aspect-[3/4] rounded-2xl overflow-hidden">
            <img {...imgProps(about.portrait, 640, 1080)} alt="Portrait" fetchPriority="high" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-black text-white pt-24 pb-16 px-6 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl max-w-5xl mx-auto leading-tight font-medium tracking-tight">{about.quote}</h2>
      </section>

      {about.banner && (
        <div className="w-full bg-black flex justify-center pb-24">
          <img {...imgProps(about.banner, 1920, 2048)} alt="Banner" loading="lazy" decoding="async" className="w-full max-w-screen-2xl object-cover h-[300px] md:h-[500px]" />
        </div>
      )}

      <section className="bg-black text-white py-16 px-6 md:px-12">
        <div className="max-w-screen-xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          <div className="lg:col-span-5">
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight sticky top-24">{about.experienceTitle}</h2>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-6">
            {(about.experiences || []).map((exp, i) => (
              <AccordionItem key={i} title={exp.title} defaultOpen={i === 0}>{exp.description}</AccordionItem>
            ))}
          </div>
        </div>
      </section>

      {about.certifications?.length > 0 && (
        <section className="max-w-screen-xl mx-auto px-6 md:px-12 py-16">
          <h2 className="text-2xl md:text-3xl font-light text-gray-500 mb-12">{about.certificationsTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {about.certifications.map((c, i) => (
              <a key={i} href={c.link || '#'} target={c.link ? '_blank' : undefined} rel="noreferrer" className="group block cursor-pointer">
                <div className="w-full aspect-[4/3] rounded-xl overflow-hidden mb-6 border border-gray-200">
                  <img {...imgProps(c.image, 640, 1080)} alt={c.title} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-light">{c.title}</h3>
                  <span className="text-2xl transform origin-center -rotate-45 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">→</span>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      <Footer settings={settings} />
      <PageView id="about" />
    </div>
  );
}
