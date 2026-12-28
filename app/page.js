import { getAllProjects, getDoc, publicProject } from '@/lib/content';
import Nav from '@/components/site/Nav';
import Footer from '@/components/site/Footer';
import { ProjectArticle } from '@/components/site/ProjectCards';
import { DeferredSpline, HeroParallax, PageView, RevealOnScroll } from '@/components/site/Interactive';
import { imgProps } from '@/components/site/img';
import { ServiceIcon } from '@/components/site/ServiceIcons';

// Served from cache and refreshed when you save in the admin (or every 5 min).
export const dynamic = 'force-static';
export const revalidate = 300;

const CARD_SPEEDS = ['0.04', '-0.03', '0.05', '-0.06'];
const SERVICE_LAYOUT = [
  { outer: 'animate-float z-10 md:-mr-4 mt-8 md:mt-0 w-full max-w-[320px]', rotate: '-rotate-3', shadow: 'shadow-[0_8px_30px_rgb(0,0,0,0.04)]' },
  { outer: 'animate-float-delayed z-20 md:mt-16 w-full max-w-[320px]', rotate: 'rotate-2', shadow: 'shadow-[0_8px_30px_rgb(0,0,0,0.06)]' },
  { outer: 'animate-float z-10 md:-ml-4 mt-8 md:mt-0 w-full max-w-[320px]', rotate: '-rotate-2', shadow: 'shadow-[0_8px_30px_rgb(0,0,0,0.04)]' },
];
const chipClass = 'inline-flex items-center gap-2.5 bg-white px-5 py-2.5 rounded-full shadow-[0_2px_12px_rgba(0,0,0,0.05)] border border-gray-100 transition-all hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)]';

function SkillChip({ skill }) {
  return (
    <div className={chipClass}>
      {skill.icon ? (
        <img {...imgProps(skill.icon, 32, 64)} className="w-5 h-5" alt={skill.name} loading="lazy" />
      ) : (
        <div className="w-5 h-5 rounded-md bg-fuchsia-100 flex items-center justify-center font-bold text-fuchsia-600 text-[10px]">{skill.name?.[0]}</div>
      )}
      <span className="text-sm font-semibold text-gray-800">{skill.name}</span>
    </div>
  );
}

export default async function HomePage() {
  const [settings, home, all] = await Promise.all([getDoc('settings'), getDoc('home'), getAllProjects()]);
  const lock = { title: settings.lockTitle, message: settings.lockMessage };
  const selected = all.filter((p) => p.type === 'case-study' && p.showOnHome && p.status !== 'draft').map(publicProject);

  return (
    <div className="bg-white text-gray-900 font-sans antialiased overflow-x-clip">
      <div className="reveal-scope">
        <Nav settings={settings} active="home" />

        {/* Hero */}
        <header className="mt-32 pt-20 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center text-center relative reveal min-h-[80vh] justify-center">
          <div className="absolute inset-0 pointer-events-none hidden md:block z-0 overflow-visible">
            {(home.heroCards || []).slice(0, 4).map((src, i) => (
              <div key={i} className="absolute inset-0 parallax-layer" data-speed={CARD_SPEEDS[i]}>
                <div className={`hero-card hero-card${i + 1}`}><img {...imgProps(src, 256, 384)} alt="" /></div>
              </div>
            ))}
          </div>

          <div className="relative w-64 h-24 mb-2 flex justify-center items-end z-10 pointer-events-none">
            <svg viewBox="0 0 200 80" className="w-full h-full overflow-visible">
              <path id="arch-curve" d="M 20 80 Q 100 10 180 80" fill="transparent" />
              <text className="text-[20px] font-sans text-gray-700" fill="currentColor">
                <textPath href="#arch-curve" startOffset="50%" textAnchor="middle">{home.archText}</textPath>
              </text>
            </svg>
          </div>

          <h1 className="font-serif italic text-4xl md:text-4xl lg:text-5xl text-brand-navy mb-8 tracking-tight leading-tight max-w-4xl relative z-10">
            {home.heroTitle}
          </h1>
          <p className="text-lg md:text-xl text-gray-900 max-w-2xl font-sans relative z-10 font-medium" dangerouslySetInnerHTML={{ __html: home.heroSubtitle }} />
          {home.splineUrl && (
            <div className="spline-glow w-full max-w-2xl mx-auto h-[350px] md:h-[500px] relative z-10 mt-4" style={{ WebkitMaskImage: 'linear-gradient(to bottom, black 60%, transparent 100%)', maskImage: 'linear-gradient(to bottom, black 60%, transparent 100%)' }}>
              <spline-viewer url={home.splineUrl}></spline-viewer>
            </div>
          )}
        </header>

        {/* Sneak peek carousel */}
        {home.marqueeImages?.length > 0 && (
          <section className="py-16 overflow-hidden bg-white reveal">
            <h2 className="font-serif italic text-2xl md:text-3xl text-brand-navy text-center mb-10">{home.sneakTitle}</h2>
            <div className="flex overflow-hidden group w-full cursor-pointer relative">
              {[0, 1].map((copy) => (
                <div key={copy} className="flex gap-4 px-2 min-w-max animate-marquee" aria-hidden={copy === 1 || undefined}>
                  {home.marqueeImages.map((src, i) => (
                    <img key={i} {...imgProps(src, 640, 1080)} alt={`Work ${i + 1}`} className="h-64 w-auto rounded-xl object-cover shadow-sm" loading="lazy" />
                  ))}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Selected works */}
        <main className="max-w-7xl mx-auto px-6 py-16">
          <h2 className="font-serif italic text-3xl md:text-4xl text-brand-navy mb-16 reveal">{home.selectedWorksTitle}</h2>
          {selected.map((p, i) => (
            <ProjectArticle key={p.id} project={p} lock={lock} last={i === selected.length - 1} />
          ))}
        </main>

        {/* What I do */}
        {home.services?.length > 0 && (
          <section className="py-24 relative overflow-hidden bg-white reveal">
            <h2 className="font-serif italic text-3xl md:text-4xl text-[#1e3a8a] text-center mb-24 relative z-10">{home.servicesTitle}</h2>
            <div className="flex flex-col md:flex-row justify-center items-center md:items-stretch gap-12 md:gap-6 max-w-5xl mx-auto px-6 relative">
              {home.services.map((s, i) => {
                const l = SERVICE_LAYOUT[i % 3];
                return (
                  <div key={i} className={l.outer}>
                    <div className={`bg-white border border-[#1e3a8a] rounded-sm p-8 ${l.shadow} ${l.rotate} hover:rotate-0 hover:scale-105 hover:z-30 transition-all duration-300 relative h-full`}>
                      <div className="absolute -top-8 -right-4 z-20">
                        <div className="absolute inset-0 bg-red-100 blur-lg rounded-full scale-150 opacity-70"></div>
                        <ServiceIcon name={s.icon} />
                      </div>
                      <h3 className="text-xl font-bold text-[#1e3a8a] mb-6 border-b border-[#1e3a8a]/20 pb-4">{s.title}</h3>
                      <ul className="flex flex-col gap-4 text-sm text-[#475569] font-medium">
                        {(s.items || []).map((item, j) => (
                          <li key={j} className="flex items-start gap-3">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.5" className="shrink-0 mt-0.5"><path d="M12 3L13.5 10.5L21 12L13.5 13.5L12 21L10.5 13.5L3 12L10.5 10.5L12 3Z" /></svg>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Skills marquee */}
        {home.skillRows?.length > 0 && (
          <section className="w-full flex justify-center px-4 sm:px-6 relative z-10">
            <div className="max-w-6xl w-full py-16 md:py-24 overflow-hidden relative">
              <div className="text-center mb-16 px-6">
                <h2 className="font-serif italic text-3xl md:text-4xl text-[#1e3a8a] text-center mb-4 relative">{home.skillsTitle}</h2>
                <p className="text-gray-500 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">{home.skillsSubtitle}</p>
              </div>
              <div className="fade-edges overflow-hidden relative w-full flex flex-col gap-6 py-4">
                {home.skillRows.map((row, r) => (
                  <div key={r} className={`flex w-max ${r % 2 ? 'animate-marquee-reverse' : 'animate-marquee'} marquee-track gap-4 pl-4 cursor-default`}>
                    {[0, 1].map((copy) => (
                      <div key={copy} className="flex items-center gap-4" aria-hidden={copy === 1 || undefined}>
                        {(row.items || []).map((skill, i) => <SkillChip key={i} skill={skill} />)}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <Footer settings={settings} />
      </div>

      <PageView id="home" />
      <RevealOnScroll />
      <HeroParallax />
      <DeferredSpline />
    </div>
  );
}
