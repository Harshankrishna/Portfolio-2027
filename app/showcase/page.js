import { getDoc } from '@/lib/content';
import Nav from '@/components/site/Nav';
import Footer from '@/components/site/Footer';
import { PageView, TrackLink } from '@/components/site/Interactive';
import { imgProps } from '@/components/site/img';

// Served from cache and refreshed when you save in the admin (or every 5 min).
export const dynamic = 'force-static';
export const revalidate = 300;

export async function generateMetadata() {
  const showcase = await getDoc('showcase');
  return { title: showcase.pageTitle };
}

const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40);

export default async function ShowcasePage() {
  const [settings, showcase] = await Promise.all([getDoc('settings'), getDoc('showcase')]);

  return (
    <div className="bg-[#fcfcfc] text-gray-900 font-sans antialiased selection:bg-primary selection:text-white">
      <Nav settings={settings} active="showcase" />

      <header className="pt-40 pb-20 px-6 max-w-7xl mx-auto text-center md:text-left flex flex-col items-center md:items-start">
        <p className="font-serif italic text-primary text-xl md:text-2xl mb-4">{showcase.eyebrow}</p>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight max-w-4xl text-[#001122]">{showcase.heading}</h1>
      </header>

      <main className="max-w-7xl mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {(showcase.items || []).map((item, i) => (
            <div key={i} className="reveal">
              <div className="mb-4">
                <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                <span className="text-brand-gray text-sm font-medium uppercase tracking-wider">{item.category}</span>
              </div>
              <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm h-[300px] mb-4">
                <img {...imgProps(item.image, 640, 1200)} alt={item.title} loading={i < 2 ? undefined : "lazy"} decoding="async" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              {item.link && (
                <TrackLink event="click" id={`showcase-${slug(item.title)}`} href={item.link} target="_blank" rel="noreferrer" className="text-blue-600 hover:text-blue-800 font-medium inline-flex items-center gap-1 transition-colors">
                  View &rarr;
                </TrackLink>
              )}
            </div>
          ))}
        </div>
      </main>

      <Footer settings={settings} />
      <PageView id="showcase" />
    </div>
  );
}
