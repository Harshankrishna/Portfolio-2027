'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { api, cls, PageHeader, useToast } from './ui';

const STATUS = {
  published: { label: 'Published', cls: 'bg-green-50 text-green-700 border-green-200' },
  'coming-soon': { label: 'Coming soon', cls: 'bg-amber-50 text-amber-700 border-amber-200' },
  draft: { label: 'Draft', cls: 'bg-gray-100 text-gray-600 border-gray-200' },
};

function Section({ title, description, items, onMove, onToggleHome, stats }) {
  if (!items.length) return null;
  return (
    <section className={cls.card + ' !p-0 overflow-hidden mb-8'}>
      <div className="px-6 py-4 border-b border-gray-100">
        <h2 className="font-semibold">{title}</h2>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
      <ul className="divide-y divide-gray-100">
        {items.map((p, i) => (
          <li key={p.id} className="flex flex-wrap md:flex-nowrap items-center gap-4 px-4 md:px-6 py-3">
            <div className="flex flex-col gap-1">
              <button className={cls.icon} disabled={i === 0} onClick={() => onMove(p, -1)} title="Move up"><i className="ph ph-arrow-up"></i></button>
              <button className={cls.icon} disabled={i === items.length - 1} onClick={() => onMove(p, 1)} title="Move down"><i className="ph ph-arrow-down"></i></button>
            </div>
            <div className="w-20 h-14 rounded-lg overflow-hidden bg-gray-100 border border-gray-200 shrink-0">
              {(p.media?.find((m) => m.src && m.type !== 'video')?.src || p.banner) && (
                <img src={p.media?.find((m) => m.src && m.type !== 'video')?.src || p.banner} alt="" className="w-full h-full object-cover" />
              )}
            </div>
            <div className="flex-1 min-w-[200px]">
              <div className="flex items-center gap-2 flex-wrap">
                {p.logo && <img src={p.logo} alt="" className="w-5 h-5 object-contain" />}
                <Link href={`/admin/projects/${p.id}`} className="font-medium hover:underline">{p.title}</Link>
                {p.locked && <span title="Password protected" className="text-xs px-2 py-0.5 rounded-full border border-gray-200 bg-gray-50">🔒 Protected</span>}
                <span className={`text-xs px-2 py-0.5 rounded-full border ${STATUS[p.status]?.cls}`}>{STATUS[p.status]?.label}</span>
              </div>
              <p className="text-xs text-gray-400 mt-1">/work/{p.slug} · {p.year} · {stats[p.slug]?.views || 0} views · {stats[p.slug]?.clicks || 0} card clicks</p>
            </div>
            {p.type === 'case-study' && (
              <button onClick={() => onToggleHome(p)} className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${p.showOnHome ? 'bg-black text-white border-black' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'}`}>
                {p.showOnHome ? '★ On home' : '☆ Add to home'}
              </button>
            )}
            <div className="flex gap-2">
              <Link href={`/admin/projects/${p.id}`} className={cls.btn2 + ' !py-1.5'}>Edit</Link>
              <a href={`/work/${p.slug}`} target="_blank" className={cls.icon} title="Open page"><i className="ph ph-arrow-square-out"></i></a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function ProjectsManager({ initial, stats }) {
  const router = useRouter();
  const [projects, setProjects] = useState(initial);
  const [creating, setCreating] = useState(false);
  const [title, setTitle] = useState('');
  const [type, setType] = useState('case-study');
  const [busy, setBusy] = useState(false);
  const [toast, toastNode] = useToast();

  const caseStudies = projects.filter((p) => p.type === 'case-study');
  const uiWorks = projects.filter((p) => p.type === 'ui-work');

  const move = async (p, dir) => {
    const group = projects.filter((x) => x.type === p.type);
    const i = group.findIndex((x) => x.id === p.id);
    const j = i + dir;
    if (j < 0 || j >= group.length) return;
    [group[i], group[j]] = [group[j], group[i]];
    const others = projects.filter((x) => x.type !== p.type);
    const next = p.type === 'case-study' ? [...group, ...others] : [...others, ...group];
    setProjects(next);
    try {
      await api('/api/admin/projects/reorder', { method: 'POST', body: { ids: next.map((x) => x.id) } });
    } catch (err) { toast(err.message, 'error'); }
  };

  const toggleHome = async (p) => {
    const showOnHome = !p.showOnHome;
    setProjects((list) => list.map((x) => (x.id === p.id ? { ...x, showOnHome } : x)));
    try {
      await api(`/api/admin/projects/${p.id}`, { method: 'PUT', body: { project: { showOnHome } } });
      toast(showOnHome ? `“${p.title}” is now on the home page` : `Removed “${p.title}” from the home page`);
    } catch (err) { toast(err.message, 'error'); }
  };

  const create = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const { id } = await api('/api/admin/projects', { method: 'POST', body: { title, type } });
      router.push(`/admin/projects/${id}`);
    } catch (err) { toast(err.message, 'error'); setBusy(false); }
  };

  return (
    <div>
      <PageHeader title="Projects & case studies" subtitle="Order here = order on the site. New projects start as drafts.">
        <button className={cls.btn} onClick={() => setCreating(true)}><i className="ph ph-plus"></i>New project</button>
      </PageHeader>

      {creating && (
        <form onSubmit={create} className={cls.card + ' mb-8 flex flex-col md:flex-row gap-4 md:items-end'}>
          <div className="flex-1">
            <label className={cls.label}>Project name</label>
            <input autoFocus className={cls.input} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Rigro Mobile App" required />
          </div>
          <div>
            <label className={cls.label}>Type</label>
            <select className={cls.input} value={type} onChange={(e) => setType(e.target.value)}>
              <option value="case-study">Case study (big card)</option>
              <option value="ui-work">UI work (small card)</option>
            </select>
          </div>
          <div className="flex gap-2">
            <button className={cls.btn} disabled={busy}>{busy ? 'Creating…' : 'Create'}</button>
            <button type="button" className={cls.btn2} onClick={() => setCreating(false)}>Cancel</button>
          </div>
        </form>
      )}

      <Section title="Case studies" description="Big cards on Work (and Home if starred)." items={caseStudies} onMove={move} onToggleHome={toggleHome} stats={stats} />
      <Section title="UI works" description="Smaller cards under “UI Works” on the Work page." items={uiWorks} onMove={move} onToggleHome={toggleHome} stats={stats} />
      {toastNode}
    </div>
  );
}
