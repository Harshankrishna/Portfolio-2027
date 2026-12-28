// One-time migration: builds data/seed.json from the original static HTML in _legacy/.
// Run with: node scripts/build-seed.mjs
// The app falls back to seed.json for anything not yet saved in the database.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const legacy = path.join(root, '_legacy');
const A = (p) => `/Assets/${p}`;

function hashPassword(pw) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(pw, salt, 32).toString('hex');
  return `scrypt$${salt}$${hash}`;
}

const pageLinks = { index: '/', works: '/work', showcase: '/showcase', about: '/about' };
function rewrite(html) {
  return html
    .replace(/(["'(])\.?\/?[Aa]ssets\//g, '$1/Assets/')
    .replace(/href="([A-Za-z0-9_-]+)\.html"/g, (_, name) => {
      const key = name.toLowerCase();
      return `href="${pageLinks[key] ?? `/work/${key}`}"`;
    });
}
function extractMain(file) {
  const src = fs.readFileSync(path.join(legacy, file), 'utf8');
  const start = src.indexOf('>', src.indexOf('<main')) + 1;
  const end = src.lastIndexOf('</main>');
  return rewrite(src.slice(start, end)).replace(/^\s*\n/, '').trimEnd() + '\n';
}

const img = (src, span) => ({ type: 'image', src: A(src), span });
const vid = (src, span) => ({ type: 'video', src: A(src), span });

const caseStudies = [
  { slug: 'ragworks', title: 'Ragworks AI Agentic Dashboard', logo: A('Casestudy/Ragworks/raglogo.png'), logoW: 36, logoH: 32, year: '2026',
    summary: 'Designed an AI-powered dashboard simplifying workflow management,', summaryBold: 'agent monitoring, and operational analytics.',
    mediaHeight: 300, media: [img('Casestudy/Ragworks/cover.jpg', 4), img('Casestudy/Ragworks/cv.webp', 5), vid('Casestudy/Ragworks/cv.mp4', 3)],
    showOnHome: true, password: '123456', pageTitle: 'Ragworks - Case Study', file: 'ragworks.html' },
  { slug: 'mikloset', title: 'Mikloset AI Digital Closet', logo: A('Casestudy/Mikloset/logo.png'), logoW: 32, logoH: 32, year: 'ONGOING',
    summary: 'Designed AI-powered wardrobe experiences for outfit organization,', summaryBold: 'styling, and digital fashion management.',
    mediaHeight: 280, media: [img('Casestudy/Mikloset/cover.png', 3), img('Casestudy/Mikloset/mik.webp', 6), vid('Casestudy/Mikloset/cv.mp4', 3)],
    password: '123456', pageTitle: 'Mikloset - Case Study', file: 'mikloset.html' },
  { slug: 'rigro', title: 'Rigro Mobile App', logo: A('Casestudy/Rigro/logo.png'), logoW: 32, logoH: 36, year: 'ONGOING',
    summary: 'Designed mobile experiences focused on usability, workflow accessibility,', summaryBold: 'and simplified user interactions.',
    mediaHeight: 280, media: [img('Casestudy/Rigro/JCB Vector.jfif', 3), img('Casestudy/Rigro/rigro.webp', 6), img('Casestudy/Rigro/cover.jpg', 3)],
    status: 'coming-soon', pageTitle: 'Rigro - Case Study' },
  { slug: 'payslate', title: 'Payslate Money Management App', logo: A('Casestudy/Payslate/logo.png'), logoW: 32, logoH: 48, year: '2025',
    summary: 'Designed financial dashboards simplifying expense tracking,', summaryBold: 'vendor management, and operational finance workflows.',
    mediaHeight: 280, media: [img('Casestudy/Payslate/cover.png', 3), img('Casestudy/Payslate/coverm.webp', 6), img('Casestudy/Payslate/pay.jpg', 3)],
    showOnHome: true, pageTitle: 'Payslate - Case Study', file: 'payslate.html', liveUrl: 'https://payslate.dotmite.com/' },
  { slug: 'dotmite', title: 'Dotmite Software Outsourcing Website', logo: A('Casestudy/Dotmite/logo.webp'), logoW: 32, logoH: 48, year: '2025',
    summary: 'Designed a modern outsourcing platform focused on trust,', summaryBold: 'onboarding, and streamlined hiring experiences.',
    mediaHeight: 250, media: [img('Casestudy/Dotmite/cover.png', 4), img('Casestudy/Dotmite/bg1.1.jpg', 4), img('Casestudy/Dotmite/cover1.webp', 4)],
    showOnHome: true, pageTitle: 'Dotmite - Case Study', file: 'dotmite.html' },
  { slug: 'exchange', title: 'Crypto Exchange Mobile/Web Application', logo: A('Casestudy/Exchange/logo.png'), logoW: 48, logoH: 48, year: '2025',
    summary: 'Designed crypto trading experiences with real-time analytics,', summaryBold: 'portfolio tracking, and trading dashboards.',
    mediaHeight: 320, media: [img('Casestudy/Exchange/download (3).jfif', 3), img('Casestudy/Exchange/crypto.jpg', 6), img('Casestudy/Exchange/download (4).jfif', 3)],
    showOnHome: true, pageTitle: 'Exchange - Case Study', file: 'exchange.html' },
  { slug: 'recovery-reel', title: 'Recovery Reel', logo: A('Casestudy/RR/icon.png'), logoW: 36, logoH: 36, year: '2025',
    summary: 'Designed fitness coaching experiences for workout tracking, trainer communication,', summaryBold: 'and session booking workflows.',
    mediaHeight: 280, media: [vid('Casestudy/RR/cv.mp4', 3), img('Casestudy/RR/RR.webp', 6), vid('Casestudy/RR/cv1.mp4', 3)],
    status: 'coming-soon', pageTitle: 'Recovery Reel - Case Study' },
  { slug: 'iwurk', title: 'iWurk', logo: A('Casestudy/iwork/logo.png'), logoW: 36, logoH: 36, year: '2025',
    summary: 'Designed CRM dashboards for tracking attendance, projects, productivity,', summaryBold: 'and employee workflows.',
    mediaHeight: 280, media: [img('Casestudy/iwork/cv.jpg', 3), img('Casestudy/iwork/iwork.webp', 6), vid('Casestudy/iwork/clock.mp4', 3)],
    status: 'coming-soon', pageTitle: 'iWurk - Case Study', file: 'iwurk.html' },
  { slug: 'affitu', title: 'Affitu', logo: A('Casestudy/Affitu/logo.png'), logoW: 36, logoH: 36, year: '2025',
    summary: 'Designed property management experiences for owners and tenants across', summaryBold: 'homes, PGs, and hostels.',
    mediaHeight: 280, media: [img('Casestudy/Affitu/cv.jpg', 3), img('Casestudy/Affitu/affitu.webp', 6), img('Casestudy/Affitu/cover.jpg', 3)],
    status: 'coming-soon', pageTitle: 'Affitu - Case Study' },
  { slug: 'neon', title: 'NEON AI Dashboard', logo: A('Casestudy/Neon/logo.png'), logoW: 32, logoH: 36, year: '2025',
    summary: 'Designed AI-powered dashboards for school management, learning workflows,', summaryBold: 'and multi-industry operational support.',
    mediaHeight: 280, media: [img('Casestudy/Neon/ai.jpg', 3), img('Casestudy/Neon/neoncv.webp', 6), vid('Casestudy/Neon/cv.mp4', 3)],
    status: 'coming-soon', pageTitle: 'NEON AI - Case Study' },
  { slug: 'sos', title: 'Women Safety SOS Application', logo: A('Casestudy/sos/logo.png'), logoW: 32, logoH: 36, year: '2024',
    summary: 'Designed emergency response experiences with accessible workflows,', summaryBold: 'SOS alerts, and real-time safety features.',
    mediaHeight: 280, media: [img('Casestudy/sos/image (1).jpg', 4), img('Casestudy/sos/sos.webp', 5), img('Casestudy/sos/image (2).png', 3)],
    showOnHome: true, pageTitle: 'Women Safety SOS - Case Study', file: 'sos.html' },
];

const uiWorks = [
  { slug: 'wordpress', title: 'Arthtech AI - Wordpress', year: '2026', banner: A('Casestudy/Wordpress/img.webp'),
    summary: 'Designing scalable AI agent experiences through clean workflows and modern automation systems.', pageTitle: 'Arthtech AI - Wordpress', file: 'wordpress.html' },
  { slug: 'blockchain', title: 'Blockchain Landing Page', year: '2024', banner: A('Casestudy/banner1.webp'),
    summary: 'Designed a modern blockchain platform interface focused on accessibility, scalability, and digital trust.', pageTitle: 'Blockchain Landing Page - UI Design', file: 'blockchain.html' },
  { slug: 'hollywood', title: 'Hollywood Place App', year: '2025', banner: A('Casestudy/Hollywood/banner.webp'),
    summary: 'Designed an entertainment discovery app with immersive browsing and seamless mobile user experiences.', pageTitle: 'Hollywood Place App - UI Design', file: 'hollywood.html' },
  { slug: 'rmp', title: 'Finance Freedom App', year: '2024', banner: A('Casestudy/Financal/banner.webp'),
    summary: 'Designed a personal finance application focused on budgeting, expense tracking, and financial accessibility.', pageTitle: 'Finance Freedom App - UI Design', file: 'RMP.html' },
  { slug: 'tourist', title: 'Tourist App design', year: '2025', banner: A('Casestudy/tourist/banner.webp'),
    summary: 'Designed a travel experience platform for trip planning, destination discovery, and guided exploration.', pageTitle: 'Tourist App - UI Design', file: 'tourist.html' },
];

const projects = [];
const bodies = {};
let order = 0;
for (const [type, list] of [['case-study', caseStudies], ['ui-work', uiWorks]]) {
  for (const p of list) {
    const { file, password, ...rest } = p;
    const id = p.slug;
    projects.push({
      id, type, status: 'published', showOnHome: false, liveUrl: '', logo: '', logoW: 36, logoH: 36,
      summary: '', summaryBold: '', media: [], mediaHeight: 280, banner: '', linkLabel: type === 'ui-work' ? 'View UI Design' : 'View Case Study',
      metaDescription: '', ...rest, order: order++,
      passwordHash: password ? hashPassword(password) : '',
      createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
    });
    bodies[id] = file ? extractMain(file) : '';
  }
}

const seed = {
  settings: {
    brandName: 'HARSHAN',
    siteTitle: 'Harshan - Portfolio',
    siteDescription: 'Product Designer, Change Maker, Storyteller',
    resumeUrl: 'https://drive.google.com/file/d/1on3OLQ4aMNXWcjQmrOX0iL9vAecIQjEW/view',
    email: 'harshankrishdev@gmail.com',
    linkedin: 'https://www.linkedin.com/in/harshankrishna-k-v',
    behance: 'https://www.behance.net/harshankrishdev',
    footerHeading: "Let's ✧ make <br> something ✺ <br> wonderful",
    footerTagline: 'PORTFOLIO',
    lockTitle: 'Protected Content',
    lockMessage: 'Please enter the password to view this case study.',
  },
  home: {
    archText: "Hi, I'm Harshan",
    heroTitle: 'UI/UX Designer,Product Thinker,Experience Creator',
    heroSubtitle: 'Currently shaping AI-driven products<br class="hidden md:block">@Soft Suave Technologies, Bangalore.',
    splineUrl: 'https://prod.spline.design/gOU9KFMb8vl0JqaC/scene.splinecode',
    heroCards: [A('about/ho.avif'), A('about/h.avif'), A('about/neww.jpg'), A('about/io.avif')],
    sneakTitle: 'Sneak peak of my past works',
    marqueeImages: [A('Casestudy/Dotmite/cover1.webp'), A('Casestudy/Dotmite/cover.png'), A('Casestudy/Mikloset/cover.png'), A('Casestudy/Payslate/cover.png'), A('Casestudy/logo.jpg')],
    selectedWorksTitle: 'Selected Works',
    servicesTitle: 'What I Do',
    services: [
      { title: 'Brand strategy', icon: 'bulb', items: ['Define brand voice', 'Craft brand storytelling', 'Align customer journey'] },
      { title: 'Product design', icon: 'pen', items: ['Logo & visual identity', 'Brand collateral', 'Social media assets', 'Website UI elements', 'Product UIUX'] },
      { title: 'UX writing', icon: 'doc', items: ['Brand core copy', 'Marketing copy', 'Website page copy', 'Product descriptions'] },
    ],
    skillsTitle: 'My Skills & Tools',
    skillsSubtitle: 'Blending AI, design systems, and modern tools to build scalable digital experiences.',
    skillRows: [
      { items: [
        { name: 'Claude', icon: A('claude.png') }, { name: 'ChatGPT', icon: A('chatgpt.webp') }, { name: 'Gemini AI', icon: A('gemini.png') },
        { name: 'Perplexity', icon: 'https://cdn.simpleicons.org/perplexity/black' }, { name: 'Stitch AI', icon: '' },
        { name: 'Google Flow', icon: A('flow.png') }, { name: 'Google Antigravity', icon: A('antigravity.png') },
        { name: 'Figma Maker', icon: 'https://cdn.simpleicons.org/figma' }, { name: 'Magic Patterns', icon: A('magic-patterns.svg') },
      ] },
      { items: [
        { name: 'Figma', icon: 'https://cdn.simpleicons.org/figma' }, { name: 'Photoshop', icon: A('ps.png') }, { name: 'Illustrator', icon: A('ai.png') },
        { name: 'After Effects', icon: A('ae.png') }, { name: 'Premiere Pro', icon: A('pr.png') },
      ] },
      { items: [
        { name: 'WordPress', icon: 'https://cdn.simpleicons.org/wordpress/21759b' }, { name: 'HTML', icon: 'https://cdn.simpleicons.org/html5/E34F26' }, { name: 'CSS', icon: A('css.png') },
      ] },
    ],
  },
  work: {
    pageTitle: 'Harshan - Work',
    eyebrow: 'My Work',
    heading: 'Delivering value through thoughtful UI and simplified UX design',
    projectsTitle: 'All Projects',
    uiWorksTitle: 'UI Works',
  },
  showcase: {
    pageTitle: 'Harshan - Showcase',
    eyebrow: 'Showcase',
    heading: 'Crafting strong visual identities through creative and modern design',
    items: [
      { title: 'Logo Folio design', category: 'Logo', image: A('Casestudy/logo.jpg'), link: 'https://www.behance.net/gallery/216984699/Logo-Folio-My-Client-Logos' },
      { title: 'Creative Ads Posters', category: 'Ads Posters', image: A('about/ads.jpg'), link: 'https://www.behance.net/gallery/246402975/Creative-Ads-Poster' },
      { title: 'Food Posters', category: 'Posters', image: A('about/logo-img-2.jpg'), link: 'https://www.behance.net/gallery/227671195/Food-Posters' },
      { title: 'Ecommerce Posters', category: 'Posters', image: A('about/pos-img-1.jpg'), link: 'https://www.behance.net/gallery/216373135/Socialmedia-Poster-1' },
      { title: 'GlamGlow Beauty Product Ads', category: 'Video Ads', image: A('about/video-1.jpg'), link: 'https://drive.google.com/file/d/14dkZRKyC5RHTss8Q-71cuS-95A1T35HP/view' },
      { title: '2d Animation for Ecommerce', category: 'Animation Video', image: A('about/video-2.jpg'), link: 'https://drive.google.com/file/u/1/d/1USPIfIWa2FNMErRQitn6Ds3VdgIPLLHF/view?usp=sharing' },
    ],
  },
  about: {
    pageTitle: 'Harshan - About',
    eyebrow: 'So who am I?',
    heading: 'A product designer who transforms complex ideas into simple, intuitive digital experiences',
    intro: 'With 5+ years of experience, I design scalable products across AI, SaaS, and Fintech—focusing on usability, clarity, and real-world impact.',
    portrait: A('about/hk.jpg'),
    quote: 'When I’m not designing, I’m exploring ideas, observing people, and finding inspiration in everyday moments',
    banner: A('about/about.webp'),
    experienceTitle: "What I've been doing",
    experiences: [
      { title: 'UI/UX Designer @Soft Suave Technologies, Bangalore', description: 'Designing user-centric web and mobile applications, focusing on intuitive interfaces, scalable systems, and seamless user experiences across modern digital products.' },
      { title: 'UI/UX Designer @Freelancer, Israel', description: 'Designed visual assets, branding materials, and digital creatives, building a strong foundation in visual storytelling and design fundamentals.' },
      { title: 'UI/UX & Visual Designer @Ultrapro Blockchain Tech Pvt Ltd', description: 'Led end-to-end design for web and mobile platforms, creating dashboards, user flows, and high-fidelity UI for blockchain and AI-based products, improving user engagement and usability.' },
      { title: 'UI/UX Designer @Lemuriya, Guyana, South America', description: 'Designed visual assets, branding materials, and digital creatives, building a strong foundation in visual storytelling and design fundamentals.' },
      { title: 'Graphic & UI Designer @V7lancers Technopark', description: 'Designed visual assets, branding materials, and digital creatives, building a strong foundation in visual storytelling and design fundamentals.' },
    ],
    certificationsTitle: 'Leveling Up with Certifications',
    certifications: [
      { title: 'Google UX Design Professional Certificate', image: A('about/UX Design.jpg'), link: '' },
      { title: 'Master Mobile and Web Design, UI/UX Design', image: A('about/portfoli-img-5.jpg'), link: '' },
      { title: 'MERN Stack Certification | Full Stack ReactJS, NodeJS, MongoDB', image: A('about/fullstack.jpg'), link: 'https://drive.google.com/file/d/16_VhoBVNEhYWIecKq-TxkebIdt-y0arr/view' },
    ],
  },
  projects,
  bodies,
};

// Verify every local asset path exists with exact (case-sensitive) spelling — Vercel runs on Linux.
const json = JSON.stringify(seed);
const missing = new Set();
for (const m of json.matchAll(/\/Assets\/[^"'\\)]+?\.(?:png|jpe?g|webp|avif|svg|gif|jfif|mp4|webm)/gi)) {
  const rel = m[0];
  const parts = rel.split('/').filter(Boolean);
  let dir = path.join(root, 'public');
  for (const part of parts) {
    if (!fs.existsSync(dir) || !fs.readdirSync(dir).includes(part)) { missing.add(rel); break; }
    dir = path.join(dir, part);
  }
}
fs.writeFileSync(path.join(root, 'data', 'seed.json'), JSON.stringify(seed, null, 2));
console.log(`seed.json written: ${projects.length} projects, ${Object.values(bodies).filter(Boolean).length} with content`);
if (missing.size) console.log('Missing assets (check spelling/case):\n  ' + [...missing].join('\n  '));
