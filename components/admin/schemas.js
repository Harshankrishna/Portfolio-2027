import { SERVICE_ICON_OPTIONS } from '@/components/site/ServiceIcons';

export const PAGE_META = {
  home: { title: 'Home page', path: '/' },
  work: { title: 'Work page', path: '/work' },
  showcase: { title: 'Showcase page', path: '/showcase' },
  about: { title: 'About page', path: '/about' },
  settings: { title: 'Site settings', path: '/' },
};

export const PAGE_SCHEMAS = {
  settings: [
    { title: 'Brand & SEO', fields: [
      { key: 'brandName', label: 'Logo text (top left)', half: true },
      { key: 'siteTitle', label: 'Browser tab title (home)', half: true },
      { key: 'siteDescription', label: 'Search engine description', type: 'textarea', rows: 2 },
    ] },
    { title: 'Links', fields: [
      { key: 'resumeUrl', label: 'Resume link', type: 'url' },
      { key: 'email', label: 'Email', half: true },
      { key: 'linkedin', label: 'LinkedIn URL', type: 'url', half: true },
      { key: 'behance', label: 'Behance URL', type: 'url', half: true },
    ] },
    { title: 'Footer', fields: [
      { key: 'footerHeading', label: 'Big footer text', type: 'html', hint: 'Use <br> for line breaks.' },
      { key: 'footerTagline', label: 'Small label under it', half: true },
    ] },
    { title: 'Password popup', description: 'Shown when someone opens a password-protected case study.', fields: [
      { key: 'lockTitle', label: 'Title', half: true },
      { key: 'lockMessage', label: 'Message', half: true },
    ] },
  ],

  home: [
    { title: 'Hero', fields: [
      { key: 'archText', label: 'Curved text above the title', half: true },
      { key: 'heroTitle', label: 'Hero title', half: true },
      { key: 'heroSubtitle', label: 'Subtitle', type: 'html', hint: 'HTML allowed. <br class="hidden md:block"> breaks the line on desktop only.' },
      { key: 'splineUrl', label: '3D scene (Spline URL)', type: 'url', hint: 'The .splinecode link from Spline → Export → Code. Leave empty to hide the 3D scene.' },
      { key: 'heroCards', label: 'Floating cards (4 images, desktop only)', type: 'mediaList', max: 4 },
    ] },
    { title: 'Sneak peek marquee', fields: [
      { key: 'sneakTitle', label: 'Title' },
      { key: 'marqueeImages', label: 'Scrolling images', type: 'mediaList' },
    ] },
    { title: 'Selected works', description: 'Which projects appear here is set per project (Projects → "Show on home page").', fields: [
      { key: 'selectedWorksTitle', label: 'Section title' },
    ] },
    { title: 'What I do', fields: [
      { key: 'servicesTitle', label: 'Section title' },
      { key: 'services', label: 'Cards', type: 'list', itemName: 'card', fields: [
        { key: 'title', label: 'Title', half: true },
        { key: 'icon', label: 'Icon', type: 'select', options: SERVICE_ICON_OPTIONS, half: true, default: 'star' },
        { key: 'items', label: 'Bullet points', type: 'strings' },
      ] },
    ] },
    { title: 'Skills & tools', fields: [
      { key: 'skillsTitle', label: 'Title', half: true },
      { key: 'skillsSubtitle', label: 'Subtitle', half: true },
      { key: 'skillRows', label: 'Rows (each row scrolls; alternating direction)', type: 'list', itemName: 'row', itemLabel: '_', fields: [
        { key: 'items', label: 'Tools', type: 'list', itemName: 'tool', itemLabel: 'name', fields: [
          { key: 'name', label: 'Name' },
          { key: 'icon', label: 'Icon', type: 'media', accept: 'image/*', hint: 'Leave empty to show a letter badge.' },
        ] },
      ] },
    ] },
  ],

  work: [
    { title: 'Header', fields: [
      { key: 'pageTitle', label: 'Browser tab title', half: true },
      { key: 'eyebrow', label: 'Small italic label', half: true },
      { key: 'heading', label: 'Heading', type: 'textarea', rows: 2 },
    ] },
    { title: 'Sections', description: 'Projects are managed under Projects.', fields: [
      { key: 'projectsTitle', label: 'Case studies section title', half: true },
      { key: 'uiWorksTitle', label: 'UI works section title', half: true },
    ] },
  ],

  showcase: [
    { title: 'Header', fields: [
      { key: 'pageTitle', label: 'Browser tab title', half: true },
      { key: 'eyebrow', label: 'Small italic label', half: true },
      { key: 'heading', label: 'Heading', type: 'textarea', rows: 2 },
    ] },
    { title: 'Showcase items', fields: [
      { key: 'items', label: '', type: 'list', itemName: 'item', fields: [
        { key: 'title', label: 'Title', half: true },
        { key: 'category', label: 'Category label', half: true },
        { key: 'image', label: 'Cover image', type: 'media' },
        { key: 'link', label: 'Link (Behance, Drive…)', type: 'url' },
      ] },
    ] },
  ],

  about: [
    { title: 'Intro', fields: [
      { key: 'pageTitle', label: 'Browser tab title', half: true },
      { key: 'eyebrow', label: 'Small italic label', half: true },
      { key: 'heading', label: 'Heading', type: 'textarea', rows: 2 },
      { key: 'intro', label: 'Intro paragraph', type: 'textarea' },
      { key: 'portrait', label: 'Portrait photo', type: 'media', accept: 'image/*' },
    ] },
    { title: 'Quote & banner', fields: [
      { key: 'quote', label: 'Quote', type: 'textarea' },
      { key: 'banner', label: 'Banner image', type: 'media', accept: 'image/*' },
    ] },
    { title: 'Experience', fields: [
      { key: 'experienceTitle', label: 'Section title' },
      { key: 'experiences', label: 'Roles', type: 'list', itemName: 'role', fields: [
        { key: 'title', label: 'Role @ Company' },
        { key: 'description', label: 'Description', type: 'textarea' },
      ] },
    ] },
    { title: 'Certifications', fields: [
      { key: 'certificationsTitle', label: 'Section title' },
      { key: 'certifications', label: 'Certificates', type: 'list', itemName: 'certificate', fields: [
        { key: 'title', label: 'Title' },
        { key: 'image', label: 'Image', type: 'media', accept: 'image/*' },
        { key: 'link', label: 'Link (optional)', type: 'url' },
      ] },
    ] },
  ],
};

export const PROJECT_SCHEMA = (type) => [
  { title: 'Basics', fields: [
    { key: 'title', label: 'Project name' },
    { key: 'slug', label: 'Page URL', half: true, hint: 'yoursite.com/work/<this>' },
    { key: 'type', label: 'Type', type: 'select', half: true, options: [['case-study', 'Case study (big card)'], ['ui-work', 'UI work (small card)']] },
    { key: 'status', label: 'Status', type: 'select', half: true, options: [['published', 'Published'], ['coming-soon', 'Coming soon (card only)'], ['draft', 'Draft (hidden)']] },
    { key: 'year', label: 'Year / label', half: true, placeholder: '2026 or ONGOING' },
    ...(type === 'case-study' ? [{ key: 'showOnHome', label: 'Show on home page (Selected Works)', type: 'toggle' }] : []),
    { key: 'liveUrl', label: 'Live site link (optional)', type: 'url', hint: 'Adds a "Visit Live ↗" link on the card.' },
  ] },
  { title: 'Card', description: 'How this project appears on the Home and Work pages.', fields: type === 'case-study' ? [
    { key: 'logo', label: 'Logo', type: 'media', accept: 'image/*' },
    { key: 'logoW', label: 'Logo width (px)', type: 'number', half: true },
    { key: 'logoH', label: 'Logo height (px)', type: 'number', half: true },
    { key: 'summary', label: 'Description (regular text)', type: 'textarea', rows: 2 },
    { key: 'summaryBold', label: 'Description (bold ending)', half: true },
    { key: 'linkLabel', label: 'Button text', half: true },
    { key: 'mediaHeight', label: 'Image row height (px)', type: 'number', half: true },
    { key: 'media', label: 'Images / videos (the 12-column grid: widths should add up to 12)', type: 'list', itemName: 'media', itemLabel: 'src', fields: [
      { key: 'src', label: 'Image or video', type: 'media' },
      { key: 'span', label: 'Width (columns of 12)', type: 'number', min: 1, max: 12, half: true, default: 4 },
      { key: 'alt', label: 'Alt text', half: true },
    ] },
  ] : [
    { key: 'summary', label: 'Description', type: 'textarea', rows: 2 },
    { key: 'banner', label: 'Cover image', type: 'media' },
    { key: 'linkLabel', label: 'Button text', half: true },
  ] },
  { title: 'SEO', fields: [
    { key: 'pageTitle', label: 'Browser tab title', half: true },
    { key: 'metaDescription', label: 'Search description', half: true },
  ] },
];
