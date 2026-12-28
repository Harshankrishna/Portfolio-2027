'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import BodyEditor from './BodyEditor';
import { SchemaForm } from './fields';
import { PROJECT_SCHEMA } from './schemas';
import { api, cls, useToast } from './ui';

function PasswordPanel({ project, onChange, toast }) {
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);

  const setPw = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await api(`/api/admin/projects/${project.id}/password`, { method: 'PUT', body: { password } });
      onChange(true);
      setPassword('');
      toast(project.locked ? 'Password changed. Visitors who unlocked before must enter the new one.' : 'Password set — this case study is now protected.');
    } catch (err) { toast(err.message, 'error'); } finally { setBusy(false); }
  };

  const removePw = async () => {
    if (!confirm('Remove the password? Anyone will be able to open this case study.')) return;
    setBusy(true);
    try {
      await api(`/api/admin/projects/${project.id}/password`, { method: 'DELETE' });
      onChange(false);
      toast('Password removed — this case study is now public.');
    } catch (err) { toast(err.message, 'error'); } finally { setBusy(false); }
  };

  return (
    <div className="flex flex-col gap-6 max-w-2xl">
      <section className={cls.card}>
        <div className="flex items-start gap-4">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${project.locked ? 'bg-black text-white' : 'bg-gray-100'}`}>
            <i className={`ph ${project.locked ? 'ph-lock-simple' : 'ph-lock-simple-open'}`}></i>
          </div>
          <div>
            <h2 className="font-semibold">{project.locked ? 'Password protected' : 'Public'}</h2>
            <p className="text-sm text-gray-500 mt-1">
              {project.locked
                ? 'Visitors see the card, but must enter the password to open the case study. The content is never sent to their browser until they do.'
                : 'Anyone can open this case study.'}
            </p>
          </div>
        </div>
      </section>

      <form onSubmit={setPw} className={cls.card}>
        <h2 className="font-semibold">{project.locked ? 'Change password' : 'Set a password'}</h2>
        <p className="text-sm text-gray-500 mt-1">Passwords are stored encrypted — you can’t view an existing one, only replace it.</p>
        <div className="flex flex-col sm:flex-row gap-3 mt-4">
          <div className="relative flex-1">
            <input type={show ? 'text' : 'password'} className={cls.input + ' pr-10'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="New password (min. 4 characters)" minLength={4} required />
            <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"><i className={`ph ${show ? 'ph-eye-slash' : 'ph-eye'}`}></i></button>
          </div>
          <button className={cls.btn} disabled={busy}>{project.locked ? 'Change password' : 'Protect with password'}</button>
        </div>
      </form>

      {project.locked && (
        <section className={cls.card}>
          <h2 className="font-semibold">Remove password</h2>
          <p className="text-sm text-gray-500 mt-1">Makes the case study public immediately.</p>
          <button className={cls.btnDanger + ' mt-4'} onClick={removePw} disabled={busy}><i className="ph ph-lock-simple-open"></i>Remove password</button>
        </section>
      )}
    </div>
  );
}

export default function ProjectEditor({ initial, initialBody }) {
  const router = useRouter();
  const [project, setProject] = useState(initial);
  const [body, setBody] = useState(initialBody);
  const [saved, setSaved] = useState(() => JSON.stringify([initial, initialBody]));
  const [tab, setTab] = useState('card');
  const [busy, setBusy] = useState(false);
  const [toast, toastNode] = useToast();
  const dirty = JSON.stringify([project, body]) !== saved;

  useEffect(() => {
    const warn = (e) => { if (dirty) { e.preventDefault(); e.returnValue = ''; } };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  // Ctrl/Cmd + S to save
  useEffect(() => {
    const onKey = (e) => { if ((e.ctrlKey || e.metaKey) && e.key === 's') { e.preventDefault(); save(); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const save = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const { project: p } = await api(`/api/admin/projects/${project.id}`, { method: 'PUT', body: { project, body } });
      setProject(p);
      setSaved(JSON.stringify([p, body]));
      toast('Saved — your site is updated.');
      router.refresh();
    } catch (err) { toast(err.message, 'error'); } finally { setBusy(false); }
  };

  const del = async () => {
    if (!confirm(`Delete “${project.title}” permanently? This cannot be undone.`)) return;
    try {
      await api(`/api/admin/projects/${project.id}`, { method: 'DELETE' });
      setSaved(JSON.stringify([project, body]));
      router.push('/admin/projects');
      router.refresh();
    } catch (err) { toast(err.message, 'error'); }
  };

  const setLocked = (locked) => {
    setProject((p) => ({ ...p, locked }));
    setSaved((s) => { const [p, b] = JSON.parse(s); return JSON.stringify([{ ...p, locked }, b]); });
  };

  const TABS = [
    ['card', 'Card & settings', 'ph-cards'],
    ['page', project.type === 'ui-work' ? 'Detail page' : 'Case study page', 'ph-layout'],
    ['password', project.locked ? 'Password 🔒' : 'Password', 'ph-lock-simple'],
  ];

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <Link href="/admin/projects" className="text-sm text-gray-500 hover:text-black"><i className="ph ph-arrow-left"></i> Projects</Link>
          <h1 className="font-serif italic text-3xl text-brand-navy mt-1">{project.title || 'Untitled'}</h1>
          <p className="text-xs text-gray-400 mt-1">{dirty ? 'Unsaved changes · Ctrl+S to save' : 'All changes saved'}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href={`/work/${initial.slug}`} target="_blank" className={cls.btn2}><i className="ph ph-eye"></i>Preview</a>
          <button className={cls.btnDanger} onClick={del}><i className="ph ph-trash"></i></button>
          <button className={cls.btn} onClick={save} disabled={busy || !dirty}>{busy ? 'Saving…' : 'Save'}</button>
        </div>
      </div>

      <div className="flex gap-1 border-b border-gray-200 mb-6 overflow-x-auto no-scrollbar">
        {TABS.map(([k, l, icon]) => (
          <button key={k} onClick={() => setTab(k)} className={`flex items-center gap-2 px-4 py-2.5 text-sm whitespace-nowrap border-b-2 -mb-px ${tab === k ? 'border-black text-black font-medium' : 'border-transparent text-gray-500 hover:text-black'}`}>
            <i className={`ph ${icon}`}></i>{l}
          </button>
        ))}
      </div>

      {tab === 'card' && <SchemaForm groups={PROJECT_SCHEMA(project.type)} value={project} onChange={setProject} />}
      {tab === 'page' && (
        <>
          {project.status === 'coming-soon' && (
            <p className="mb-4 text-sm rounded-xl bg-amber-50 border border-amber-200 text-amber-900 px-4 py-3">
              This project is “Coming soon”, so visitors only see the card. Set Status to <b>Published</b> on the first tab when the page is ready.
            </p>
          )}
          <BodyEditor value={body} onChange={setBody} />
        </>
      )}
      {tab === 'password' && <PasswordPanel project={project} onChange={setLocked} toast={toast} />}

      {dirty && tab !== 'password' && (
        <div className="fixed bottom-6 right-6 z-50">
          <button className={cls.btn + ' shadow-2xl !px-6 !py-3'} onClick={save} disabled={busy}>{busy ? 'Saving…' : 'Save changes'}</button>
        </div>
      )}
      {toastNode}
    </div>
  );
}
