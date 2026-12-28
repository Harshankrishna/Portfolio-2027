import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 font-sans bg-white">
      <p className="font-serif italic text-brand-navy text-2xl mb-4">Page not found</p>
      <h1 className="text-4xl md:text-5xl font-light text-[#001122] mb-8">This page doesn’t exist (yet).</h1>
      <Link href="/" className="bg-black text-white px-6 py-3 rounded-full font-medium hover:scale-105 transition-transform">Back to home</Link>
    </div>
  );
}
