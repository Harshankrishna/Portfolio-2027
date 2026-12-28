import { AutoVideo, TrackLink } from './Interactive';
import { CaseStudyLink } from './PasswordModal';
import { imgProps } from './img';
import { ArrowUpRight } from './Icons';

const isVideo = (m) => m.type === 'video' || /\.(mp4|webm|mov|m4v)(\?|$)/i.test(m.src || '');
const mediaClass = 'w-full h-full object-cover hover:scale-105 transition-transform duration-700';

function LiveLink({ project }) {
  if (!project.liveUrl) return null;
  return (
    <TrackLink event="live" id={project.slug} href={project.liveUrl} target="_blank" rel="noreferrer"
      className="text-gray-900 hover:text-blue-600 font-medium inline-flex items-center gap-1 transition-colors">
      Visit Live <ArrowUpRight />
    </TrackLink>
  );
}

// Big "Selected Works / All Projects" card (logo, year, summary, 3-up media grid).
export function ProjectArticle({ project, lock, last = false }) {
  const media = (project.media || []).filter((m) => m.src);
  const comingSoon = project.status === 'coming-soon';
  return (
    <article className={`${last ? 'mb-20' : 'mb-24'} reveal`}>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            {project.logo && <img {...imgProps(project.logo, 64, 96)} alt={project.title} style={{ width: project.logoW || 36, height: project.logoH || 36 }} />}
            <h3 className="text-xl font-bold">{project.title}</h3>
          </div>
          <span className="text-brand-gray text-sm font-medium uppercase tracking-wider">{project.year}</span>
        </div>
        <p className="text-lg md:text-xl text-gray-700 max-w-xl md:text-right">
          {project.summary}{' '}
          {project.summaryBold && <strong className="text-black font-bold">{project.summaryBold}</strong>}
        </p>
      </div>

      {media.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-6">
          {media.map((m, i) => (
            <div
              key={i}
              className={`md:col-span-${Math.min(12, Math.max(1, Number(m.span) || 4))} rounded-xl overflow-hidden border border-gray-200 shadow-sm ${i > 0 ? 'hidden md:block' : ''}`}
              style={{ height: Number(project.mediaHeight) || 280 }}
            >
              {isVideo(m) ? <AutoVideo src={m.src} className={mediaClass} /> : <img {...imgProps(m.src, 640, 1200)} alt={m.alt || project.title} className={mediaClass} loading="lazy" decoding="async" />}
            </div>
          ))}
        </div>
      )}

      <div className="text-right flex justify-end items-center gap-6">
        <LiveLink project={project} />
        {comingSoon ? (
          <a href="#" className="text-blue-600 hover:text-blue-800 font-medium inline-flex items-center gap-1 transition-colors">
            Coming Soon <span className="text-lg">....</span>
          </a>
        ) : (
          <CaseStudyLink project={project} lock={lock} className="text-blue-600 hover:text-blue-800 font-medium inline-flex items-center gap-1 transition-colors">
            {project.linkLabel || 'View Case Study'} {project.locked && <>&#128274;</>}<span className="text-lg">&rarr;</span>
          </CaseStudyLink>
        )}
      </div>
      {!last && <hr className="mt-16 border-gray-200" />}
    </article>
  );
}

// Smaller "UI Works" card.
export function UiWorkCard({ project, lock }) {
  const comingSoon = project.status === 'coming-soon';
  return (
    <div className="reveal">
      <div className="mb-4">
        <h3 className="text-xl font-bold mb-1">{project.title}</h3>
        <span className="text-brand-gray text-sm font-medium uppercase tracking-wider">{project.year}</span>
      </div>
      <p className="text-gray-700 mb-6 font-medium">
        <span className="font-normal">{project.summary}</span>
      </p>
      <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm h-[300px] mb-4">
        {project.banner && (isVideo({ src: project.banner }) ? <AutoVideo src={project.banner} className={mediaClass} /> : <img {...imgProps(project.banner, 640, 1200)} alt={project.title} className={mediaClass} loading="lazy" decoding="async" />)}
      </div>
      <div className="flex items-center gap-6">
        {comingSoon ? (
          <span className="text-blue-600 font-medium">Coming Soon ....</span>
        ) : (
          <CaseStudyLink project={project} lock={lock} className="text-blue-600 hover:text-blue-800 font-medium inline-flex items-center gap-1 transition-colors">
            {project.linkLabel || 'View UI Design'} {project.locked && <>&#128274;</>}&rarr;
          </CaseStudyLink>
        )}
        <LiveLink project={project} />
      </div>
    </div>
  );
}
