import Link from 'next/link';
import { TrackLink } from './Interactive';

export default function Footer({ settings, className = 'mt-10' }) {
  return (
    <footer className={`bg-black text-white px-6 py-16 md:py-32 reveal ${className}`}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
        <div className="lg:col-span-6 md:col-span-2">
          <h2 className="font-serif italic text-5xl md:text-6xl text-[#e2e1fc] leading-tight mb-4" dangerouslySetInnerHTML={{ __html: settings.footerHeading }} />
          <p className="text-[#e2e1fc]/70 text-sm tracking-widest mt-8 font-display">{settings.footerTagline}</p>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-8 font-display">
          <div>
            <p className="text-gray-400 text-sm uppercase tracking-wider mb-2">Reach out to me</p>
            <TrackLink event="contact" id="email" href={`mailto:${settings.email}`} className="text-xl md:text-2xl underline hover:text-blue-400 transition-colors break-all">
              {settings.email}
            </TrackLink>
          </div>
          <div>
            <p className="text-gray-400 text-sm uppercase tracking-wider mb-4">Find me on</p>
            <div className="flex gap-4">
              {settings.linkedin && (
                <TrackLink event="contact" id="linkedin" href={settings.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="bg-white/10 p-3 rounded-full hover:bg-blue-600 transition-colors">
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M 7.411 20.03 L 7.411 9.234 L 3.767 9.234 L 3.767 20.03 L 7.411 20.03 Z M 5.589 7.76 C 6.859 7.76 7.65 6.931 7.65 5.895 C 7.627 4.836 6.859 4.03 5.613 4.03 C 4.366 4.03 3.551 4.836 3.551 5.895 C 3.551 6.931 4.342 7.76 5.565 7.76 L 5.589 7.76 Z M 9.427 20.03 L 13.071 20.03 L 13.071 14.001 C 13.071 13.678 13.095 13.356 13.191 13.126 C 13.455 12.481 14.054 11.813 15.061 11.813 C 16.38 11.813 16.907 12.803 16.907 14.255 L 16.907 20.03 L 20.551 20.03 L 20.551 13.84 C 20.551 10.524 18.753 8.981 16.356 8.981 C 14.39 8.981 13.527 10.063 13.047 10.799 L 13.071 10.799 L 13.071 9.234 L 9.427 9.234 C 9.475 10.247 9.427 20.03 9.427 20.03 Z"></path></svg>
                </TrackLink>
              )}
              {settings.behance && (
                <TrackLink event="contact" id="behance" href={settings.behance} target="_blank" rel="noreferrer" aria-label="Behance" className="bg-white/10 p-3 rounded-full hover:bg-blue-600 transition-colors">
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M22 7h-7v2h7V7zm-11.5 5c-1.1 0-2.1.2-2.1 1.4 0 1 .8 1.4 2.1 1.4h1.9v-2.8h-1.9zM22 13.5c0-3-2.3-3.8-4.3-3.8-3.1 0-4.8 2.2-4.8 5.1 0 3.1 2.1 5.2 5.1 5.2 2.3 0 4.1-1.1 4.7-2.9h-2.1c-.3.6-1.1 1-2.4 1-1.7 0-2.5-1-2.6-2.2h7.1v-2.4zm-4.3-1.6c1.1 0 1.9.5 2 1.8h-4.1c.1-1.4.9-1.8 2.1-1.8zM4.1 17.5h3.4c2.2 0 4-1.1 4-3.1 0-1.5-1.1-2.4-2.3-2.7.9-.3 1.8-1.2 1.8-2.4 0-1.9-1.5-2.8-3.6-2.8H4.1v11zm3.1-8.5c1.1 0 1.7.5 1.7 1.4 0 1-.8 1.4-1.8 1.4H6.2V9h1zM6.2 15.4v-3.1h1.1c1.2 0 1.9.5 1.9 1.5 0 1.1-.8 1.6-1.9 1.6H6.2z"/></svg>
                </TrackLink>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-4 text-lg font-display">
          <Link href="/" prefetch={false} className="hover:text-blue-400 transition-colors flex items-center justify-between group">Home</Link>
          <Link href="/showcase" prefetch={false} className="hover:text-blue-400 transition-colors flex items-center justify-between group">Showcase</Link>
          <Link href="/about" prefetch={false} className="hover:text-blue-400 transition-colors flex items-center justify-between group">About</Link>
        </div>
      </div>
    </footer>
  );
}
