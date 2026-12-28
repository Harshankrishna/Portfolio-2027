// Section templates for the case-study builder. Each one copies the exact
// markup pattern used in the original case studies, so new pages match.
const PH = '/Assets/Casestudy/Payslate/lap.webp';

export const BLOCKS = [
  {
    key: 'hero', label: 'Hero (title + tags)',
    html: (t = 'Project Name — Short Product Description') => `
<section class="w-full bg-gradient-to-b from-[#f4fff3] to-white pt-32 md:pt-48 pb-16 lg:pb-24 text-center">
    <div class="max-w-4xl mx-auto px-6 lg:px-8">
        <h1 class="text-[17px] font-sans text-gray-800 mb-6">website.com</h1>
        <h2 class="font-serif italic text-3xl md:text-4xl lg:text-[42px] leading-[1.4] text-balance mx-auto text-black">${t}</h2>
        <div class="flex flex-wrap justify-center gap-4 mt-10">
            <span class="bg-[#212020] text-white px-6 py-2.5 rounded-[20px] text-[13px] font-medium tracking-wide">Mobile App</span>
            <span class="bg-[#212020] text-white px-6 py-2.5 rounded-[20px] text-[13px] font-medium tracking-wide">Website</span>
        </div>
    </div>
</section>`,
  },
  {
    key: 'hero-image', label: 'Full-width image',
    html: () => `
<section class="max-w-7xl mx-auto px-6 lg:px-8 pb-20">
    <div><img src="${PH}" alt="Preview" class="w-full h-auto object-cover object-bottom" style="max-height: 100vh;"></div>
</section>`,
  },
  {
    key: 'overview', label: 'Overview (project, role, outcome)',
    html: () => `
<section class="max-w-7xl mx-auto px-6 lg:px-8 py-16 border-t border-gray-100">
    <h3 class="font-serif italic text-3xl md:text-4xl text-gray-900 mb-12">Overview</h3>
    <div class="lg:col-span-3 flex flex-col gap-3">
        <h4 class="font-semibold text-sm uppercase tracking-wider text-gray-500">Project</h4>
        <p class="text-lg md:text-xl text-gray-800 leading-relaxed">Describe the product, who it is for and what problem it solves.</p>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mt-16 lg:gap-8">
        <div class="lg:col-span-2 flex flex-col gap-3">
            <h4 class="font-semibold text-sm uppercase tracking-wider text-gray-500">My Role</h4>
            <p class="text-lg md:text-xl text-gray-800 leading-relaxed">Lead Product Designer — UX Research, Wireframing, UI Design, Prototyping.</p>
        </div>
        <div class="lg:col-span-3 flex flex-col gap-3">
            <h4 class="font-semibold text-sm uppercase tracking-wider text-gray-500">Outcome</h4>
            <p class="text-lg md:text-xl text-gray-800 leading-relaxed">What was delivered and the result.</p>
        </div>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16 pt-12 border-t border-gray-100">
        <div class="flex flex-col gap-2"><h4 class="font-semibold text-sm uppercase tracking-wider text-gray-500">PRODUCT TYPE</h4><p class="text-lg text-gray-800">Product type</p></div>
        <div class="flex flex-col gap-2"><h4 class="font-semibold text-sm uppercase tracking-wider text-gray-500">DESIGN FOCUS</h4><p class="text-lg text-gray-800">Design focus</p></div>
        <div class="flex flex-col gap-2"><h4 class="font-semibold text-sm uppercase tracking-wider text-gray-500">OBJECTIVE</h4><p class="text-lg text-gray-800 italic">Objective</p></div>
    </div>
</section>`,
  },
  {
    key: 'context', label: 'Context / Problem / Solution (dark)',
    html: () => `
<section class="relative bg-dark text-white py-16 mt-16 overflow-hidden">
    <div class="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <p class="text-gray-400 text-sm font-semibold tracking-widest uppercase mb-16">Context</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
            <div><h2 class="text-4xl md:text-5xl font-medium leading-tight mb-4">72% of users</h2><p class="text-xl md:text-2xl text-gray-300 font-light">supporting statistic about the problem.</p></div>
            <div><h2 class="text-4xl md:text-5xl font-medium leading-tight mb-4">Less than 35%</h2><p class="text-xl md:text-2xl text-gray-300 font-light">second supporting statistic.</p></div>
        </div>
        <h4 class="text-blue-500 font-bold tracking-wider text-sm uppercase mb-4">The Problem</h4>
        <h3 class="text-xl md:text-2xl text-gray-300 font-light mb-10">Describe the problem users faced.</h3>
        <div class="bg-white text-gray-900 rounded-[2rem] p-10 md:p-12 lg:p-16 shadow-2xl">
            <h4 class="text-blue-500 font-bold tracking-wider text-sm uppercase mb-4">The Solution</h4>
            <h3 class="text-2xl md:text-3xl lg:text-[32px] font-normal text-gray-900 mb-10">Describe the solution.</h3>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div class="bg-[#f8f9fc] border border-gray-200 rounded-xl p-8 hover:shadow-md transition-shadow"><i class="ph ph-arrows-out-simple text-[32px] text-gray-800 mb-6 block"></i><h4 class="text-[19px] font-medium text-gray-900 mb-3">Point one</h4><p class="text-gray-500 text-[14px] leading-relaxed">Short explanation.</p></div>
                <div class="bg-[#f8f9fc] border border-gray-200 rounded-xl p-8 hover:shadow-md transition-shadow"><i class="ph ph-activity text-[32px] text-gray-800 mb-6 block"></i><h4 class="text-[19px] font-medium text-gray-900 mb-3">Point two</h4><p class="text-gray-500 text-[14px] leading-relaxed">Short explanation.</p></div>
                <div class="bg-[#f8f9fc] border border-gray-200 rounded-xl p-8 hover:shadow-md transition-shadow"><i class="ph ph-sparkle text-[32px] text-gray-800 mb-6 block"></i><h4 class="text-[19px] font-medium text-gray-900 mb-3">Point three</h4><p class="text-gray-500 text-[14px] leading-relaxed">Short explanation.</p></div>
            </div>
        </div>
    </div>
</section>`,
  },
  {
    key: 'question', label: '"So we asked ourselves…" question',
    html: () => `
<section class="max-w-5xl mx-auto px-6 lg:px-8 py-16 text-center">
    <h4 class="text-blue-600 font-display font-bold tracking-widest text-sm uppercase mb-8">So we asked ourselves...</h4>
    <h2 class="text-3xl md:text-4xl lg:text-5xl font-light text-gray-900 leading-tight text-balance">How might we …?</h2>
</section>`,
  },
  {
    key: 'feature-image', label: 'Rounded feature image',
    html: () => `
<section class="max-w-7xl mx-auto px-6 lg:px-8 pb-24">
    <div class="bg-black rounded-[2rem] overflow-hidden shadow-2xl relative aspect-video md:aspect-[21/9]">
        <img src="${PH}" alt="Feature" class="w-full h-auto">
    </div>
</section>`,
  },
  {
    key: 'impact', label: 'Impact numbers (dark)',
    html: () => `
<section class="bg-[#1c1c1c] text-white py-16">
    <div class="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <p class="text-gray-400 text-sm font-semibold tracking-widest uppercase mb-16">Potential Impact</p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="bg-[#2a2a2a] border border-gray-700/50 rounded-2xl p-10 flex flex-col justify-center items-center gap-4 hover:bg-[#333] transition-colors"><h3 class="text-5xl md:text-6xl font-medium text-blue-400">60%</h3><p class="text-gray-300 text-lg">Metric one</p></div>
            <div class="bg-[#2a2a2a] border border-gray-700/50 rounded-2xl p-10 flex flex-col justify-center items-center gap-4 hover:bg-[#333] transition-colors"><h3 class="text-5xl md:text-6xl font-medium text-purple-400">2x</h3><p class="text-gray-300 text-lg">Metric two</p></div>
            <div class="bg-[#2a2a2a] border border-gray-700/50 rounded-2xl p-10 flex flex-col justify-center items-center gap-4 hover:bg-[#333] transition-colors"><h3 class="text-5xl md:text-6xl font-medium text-green-400">70%</h3><p class="text-gray-300 text-lg">Metric three</p></div>
        </div>
    </div>
</section>`,
  },
  {
    key: 'process', label: 'Process step (title, text, image)',
    html: () => `
<section class="max-w-7xl mx-auto px-6 lg:px-8 py-16">
    <h4 class="text-blue-600 font-display font-bold tracking-widest text-sm uppercase mb-16 text-center">Process</h4>
    <div class="space-y-24">
        <div class="text-center max-w-6xl mx-auto">
            <h3 class="text-3xl font-light text-gray-900 mb-4">Step title</h3>
            <p class="text-gray-500 mb-12">Explain this step of the process.</p>
            <div><img src="${PH}" alt="Process" class="w-full h-auto"></div>
        </div>
    </div>
</section>`,
  },
  {
    key: 'two-images', label: 'Two images side by side',
    html: () => `
<section class="max-w-7xl mx-auto px-6 lg:px-8 py-16">
    <div class="text-center max-w-5xl mx-auto">
        <h3 class="text-3xl font-light text-gray-900 mb-4">Section title</h3>
        <p class="text-gray-500 mb-12">Short description.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <img src="${PH}" alt="Image 1" class="rounded-3xl w-full h-auto shadow-lg border border-gray-100">
            <img src="${PH}" alt="Image 2" class="rounded-3xl w-full h-auto shadow-lg border border-gray-100">
        </div>
    </div>
</section>`,
  },
  {
    key: 'features', label: 'Three feature cards',
    html: () => `
<section class="max-w-7xl mx-auto px-6 lg:px-8 py-16">
    <div class="text-center max-w-4xl mx-auto">
        <h3 class="text-3xl font-light text-gray-900 mb-4">Key Application Features</h3>
        <p class="text-gray-500 mb-12">Core functionality overview.</p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div class="bg-gray-50 border border-gray-200 p-8 rounded-2xl"><i class="ph ph-lightbulb text-3xl text-amber-500 mb-4"></i><h4 class="text-lg font-medium mb-2">Feature one</h4><p class="text-gray-500 text-sm leading-relaxed italic">Description.</p></div>
            <div class="bg-gray-50 border border-gray-200 p-8 rounded-2xl"><i class="ph ph-leaf text-3xl text-green-500 mb-4"></i><h4 class="text-lg font-medium mb-2">Feature two</h4><p class="text-gray-500 text-sm leading-relaxed italic">Description.</p></div>
            <div class="bg-gray-50 border border-gray-200 p-8 rounded-2xl"><i class="ph ph-cube text-3xl text-blue-500 mb-4"></i><h4 class="text-lg font-medium mb-2">Feature three</h4><p class="text-gray-500 text-sm leading-relaxed italic">Description.</p></div>
        </div>
    </div>
</section>`,
  },
  {
    key: 'showcase', label: 'Feature showcase with video (dark)',
    html: () => `
<section class="bg-dark text-white py-16">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
        <div class="text-center mb-16">
            <p class="text-gray-400 text-sm font-semibold tracking-widest uppercase mb-6">Product</p>
            <h3 class="text-2xl md:text-3xl font-light text-balance max-w-3xl mx-auto">Showcase heading</h3>
        </div>
        <div class="space-y-16">
            <div class="flex flex-col md:flex-row items-center gap-12 bg-[#1a1a1a] rounded-[2rem] p-8 lg:p-12 border border-gray-800">
                <div class="md:w-1/3"><h4 class="text-2xl font-light mb-4 text-white">Feature name</h4><p class="text-gray-400 leading-relaxed">Describe what this screen does.</p></div>
                <div class="md:w-2/3 bg-black rounded-2xl overflow-hidden border border-gray-800"><img src="${PH}" alt="Feature" class="w-full h-auto"></div>
            </div>
            <div class="flex flex-col md:flex-row-reverse items-center gap-12 bg-[#1a1a1a] rounded-[2rem] p-8 lg:p-12 border border-gray-800">
                <div class="md:w-1/3"><h4 class="text-2xl font-light mb-4 text-white">Feature name</h4><p class="text-gray-400 leading-relaxed">Describe what this screen does.</p></div>
                <div class="md:w-2/3 bg-black rounded-2xl overflow-hidden border border-gray-800"><img src="${PH}" alt="Feature" class="w-full h-auto"></div>
            </div>
        </div>
    </div>
</section>`,
  },
  {
    key: 'video', label: 'Autoplay video',
    html: () => `
<section class="max-w-7xl mx-auto px-6 lg:px-8 py-16">
    <div class="rounded-[2rem] overflow-hidden border border-gray-200 shadow-sm">
        <video src="/Assets/Casestudy/Ragworks/cv.mp4" autoplay loop muted playsinline class="w-full h-auto"></video>
    </div>
</section>`,
  },
  {
    key: 'text', label: 'Text section',
    html: () => `
<section class="max-w-4xl mx-auto px-6 lg:px-8 py-16">
    <h3 class="font-serif italic text-3xl md:text-4xl text-gray-900 mb-8">Heading</h3>
    <p class="text-lg md:text-xl text-gray-800 leading-relaxed">Write your paragraph here.</p>
</section>`,
  },
  {
    key: 'learnings', label: 'Learnings & takeaways',
    html: () => `
<section class="max-w-7xl mx-auto px-6 lg:px-8 py-16 border-b border-gray-100">
    <h3 class="text-3xl md:text-4xl font-light text-gray-900 mb-16 text-center">Learnings &amp; Takeaways</h3>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="bg-white border border-gray-200 rounded-[2rem] p-10 hover:-translate-y-1 transition-transform shadow-sm hover:shadow-xl"><div class="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-6"><i class="ph ph-clock text-2xl text-gray-700"></i></div><h4 class="text-xl font-medium mb-4 text-gray-900">Learning one</h4><p class="text-gray-500 leading-relaxed">What you learned.</p></div>
        <div class="bg-white border border-gray-200 rounded-[2rem] p-10 hover:-translate-y-1 transition-transform shadow-sm hover:shadow-xl"><div class="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-6"><i class="ph ph-arrows-clockwise text-2xl text-gray-700"></i></div><h4 class="text-xl font-medium mb-4 text-gray-900">Learning two</h4><p class="text-gray-500 leading-relaxed">What you learned.</p></div>
        <div class="bg-white border border-gray-200 rounded-[2rem] p-10 hover:-translate-y-1 transition-transform shadow-sm hover:shadow-xl"><div class="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-6"><i class="ph ph-users text-2xl text-gray-700"></i></div><h4 class="text-xl font-medium mb-4 text-gray-900">Learning three</h4><p class="text-gray-500 leading-relaxed">What you learned.</p></div>
    </div>
</section>`,
  },
  {
    key: 'more', label: 'More projects (2 links)',
    html: () => `
<section class="bg-black py-16">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
        <h3 class="text-white text-3xl font-light mb-12">More Projects</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <a href="/work/payslate" class="group block relative rounded-[2rem] overflow-hidden border border-gray-800 aspect-[4/3] md:aspect-auto">
                <img src="/Assets/Casestudy/Payslate/pay-jpg.webp" alt="Project" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105">
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8 lg:p-12"><div class="flex items-end justify-between"><h4 class="text-white text-2xl font-light">Payslate Money Management App</h4><div class="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-colors"><i class="ph ph-arrow-up-right text-xl"></i></div></div></div>
            </a>
            <a href="/work/dotmite" class="group block relative rounded-[2rem] overflow-hidden border border-gray-800 aspect-[4/3] md:aspect-auto">
                <img src="/Assets/Casestudy/Dotmite/cover1.webp" alt="Project" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105">
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8 lg:p-12"><div class="flex items-end justify-between"><h4 class="text-white text-2xl font-light">Dotmite Software Outsourcing Website</h4><div class="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-colors"><i class="ph ph-arrow-up-right text-xl"></i></div></div></div>
            </a>
        </div>
    </div>
</section>`,
  },
];

const byKey = Object.fromEntries(BLOCKS.map((b) => [b.key, b]));

export function CASE_STUDY_TEMPLATE(title) {
  return ['hero', 'hero-image', 'overview', 'context', 'question', 'feature-image', 'impact', 'process', 'learnings', 'more']
    .map((k) => (k === 'hero' ? byKey[k].html(title) : byKey[k].html()).trim())
    .join('\n\n') + '\n';
}
