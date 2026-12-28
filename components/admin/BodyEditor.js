'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BLOCKS } from './blocks';
import { MediaInput } from './fields';
import { cls } from './ui';
import { tailwindConfig, TAILWIND_CDN, PHOSPHOR_CSS, FONTS_URL } from '@/lib/tailwindConfig';

const DEVICES = { desktop: '100%', tablet: '820px', mobile: '390px' };
const clean = (html) => html.replace(/ data-pf-sel="[^"]*"/g, '').replace(/ contenteditable="[^"]*"/g, '');

function buildDoc(html, editable) {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="${FONTS_URL}">
<script src="${TAILWIND_CDN}"></script><script>${tailwindConfig}</script>
<link rel="stylesheet" href="${PHOSPHOR_CSS}">
<style>
  .text-balance{text-wrap:balance}
  body{margin:0}
  #root{outline:none}
  [data-pf-sel]{outline:3px solid #2563eb !important; outline-offset:-3px}
  ${editable ? '#root img,#root video{cursor:pointer} #root img:hover,#root video:hover{outline:2px dashed #2563eb; outline-offset:-2px} #root a{cursor:text}' : ''}
</style></head>
<body class="bg-white text-gray-900 font-sans antialiased"><main id="root"${editable ? ' contenteditable="true" spellcheck="true"' : ''}>${html}</main></body></html>`;
}

function parseSections(html) {
  if (typeof window === 'undefined') return [];
  const doc = new DOMParser().parseFromString(`<div id="r">${html}</div>`, 'text/html');
  return [...doc.getElementById('r').children].map((el) => {
    const heading = el.querySelector('h1,h2,h3,h4,p');
    const text = (heading?.textContent || '').replace(/\s+/g, ' ').trim();
    return { html: el.outerHTML, label: text ? text.slice(0, 48) : el.querySelector('video') ? 'Video' : el.querySelector('img') ? 'Image' : `<${el.tagName.toLowerCase()}>`, dark: /\bbg-(dark|black|\[#1)/.test(el.className || '') };
  });
}

export default function BodyEditor({ value, onChange }) {
  const [mode, setMode] = useState('visual');
  const [device, setDevice] = useState('desktop');
  const [version, setVersion] = useState(0); // bump to reload the preview
  const [selected, setSelected] = useState(-1);
  const [media, setMedia] = useState(null); // { el, src, alt }
  const [link, setLink] = useState(null); // { el, href }
  const [adding, setAdding] = useState(false);
  const [history, setHistory] = useState([]);
  const htmlRef = useRef(value);
  const frame = useRef(null);
  const scrollRef = useRef(0);

  htmlRef.current = value;
  const sections = useMemo(() => parseSections(value), [value]);
  const srcDoc = useMemo(() => buildDoc(htmlRef.current, mode === 'visual'), [version, mode]); // eslint-disable-line react-hooks/exhaustive-deps

  // Change coming from outside the iframe (blocks, reorder, code edit): reload preview.
  const commit = useCallback((next, { snapshot = true } = {}) => {
    if (snapshot) setHistory((h) => [...h.slice(-29), htmlRef.current]);
    try { scrollRef.current = frame.current?.contentWindow?.scrollY || 0; } catch {}
    htmlRef.current = next;
    onChange(next);
    setVersion((v) => v + 1);
  }, [onChange]);

  const undo = () => {
    if (!history.length) return;
    const prev = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    commit(prev, { snapshot: false });
  };

  const rootEl = () => frame.current?.contentDocument?.getElementById('root');
  const syncFromFrame = useCallback(() => {
    const root = rootEl();
    if (!root) return;
    const next = clean(root.innerHTML);
    htmlRef.current = next;
    onChange(next);
  }, [onChange]);

  // Wire up the iframe after each (re)load.
  const onLoad = () => {
    const win = frame.current?.contentWindow;
    const doc = frame.current?.contentDocument;
    if (!doc) return;
    setTimeout(() => win.scrollTo(0, scrollRef.current), 50);
    if (mode !== 'visual') return;
    const root = doc.getElementById('root');
    root.addEventListener('input', syncFromFrame);
    root.addEventListener('paste', (e) => {
      e.preventDefault();
      doc.execCommand('insertText', false, e.clipboardData.getData('text/plain'));
    });
    root.addEventListener('click', (e) => {
      const m = e.target.closest('img,video');
      if (m) {
        e.preventDefault();
        setLink(null);
        setMedia({ el: m, src: m.getAttribute('src') || '', alt: m.getAttribute('alt') || '' });
        return;
      }
      const a = e.target.closest('a');
      if (a) {
        e.preventDefault();
        setMedia(null);
        setLink({ el: a, href: a.getAttribute('href') || '' });
      } else {
        setLink(null);
      }
      const top = [...root.children].findIndex((c) => c.contains(e.target));
      if (top >= 0) setSelected(top);
    });
  };

  // Highlight the selected section in the preview.
  useEffect(() => {
    const root = rootEl();
    if (!root) return;
    [...root.querySelectorAll('[data-pf-sel]')].forEach((el) => el.removeAttribute('data-pf-sel'));
    const el = root.children[selected];
    if (el) el.setAttribute('data-pf-sel', '1');
  }, [selected, version]);

  const scrollTo = (i) => {
    setSelected(i);
    rootEl()?.children[i]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const rebuild = (list) => list.map((s) => s.html).join('\n\n');
  const moveSection = (i, d) => {
    const list = [...sections];
    const j = i + d;
    if (j < 0 || j >= list.length) return;
    [list[i], list[j]] = [list[j], list[i]];
    setSelected(j);
    commit(rebuild(list));
  };
  const duplicate = (i) => {
    const list = [...sections];
    list.splice(i + 1, 0, list[i]);
    setSelected(i + 1);
    commit(rebuild(list));
  };
  const remove = (i) => {
    if (!confirm(`Delete section “${sections[i].label}”?`)) return;
    setSelected(-1);
    commit(rebuild(sections.filter((_, j) => j !== i)));
  };
  const addBlock = (block) => {
    const list = [...sections];
    const at = selected >= 0 ? selected + 1 : list.length;
    list.splice(at, 0, { html: block.html().trim() });
    setAdding(false);
    setSelected(at);
    commit(rebuild(list));
    setTimeout(() => rootEl()?.children[at]?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 400);
  };

  const applyMedia = (src, alt) => {
    const el = media?.el;
    if (!el) return;
    el.setAttribute('src', src);
    if (el.tagName === 'IMG') el.setAttribute('alt', alt || '');
    if (el.tagName === 'VIDEO') el.load?.();
    setMedia((m) => ({ ...m, src, alt }));
    syncFromFrame();
  };

  const swapMediaType = () => {
    const el = media?.el;
    if (!el) return;
    const doc = el.ownerDocument;
    const next = doc.createElement(el.tagName === 'IMG' ? 'video' : 'img');
    next.className = el.className;
    next.setAttribute('src', el.getAttribute('src') || '');
    if (next.tagName === 'VIDEO') ['autoplay', 'loop', 'muted', 'playsinline'].forEach((a) => next.setAttribute(a, ''));
    el.replaceWith(next);
    setMedia({ el: next, src: next.getAttribute('src'), alt: '' });
    syncFromFrame();
  };

  const applyLink = (href) => {
    link?.el?.setAttribute('href', href);
    setLink((l) => ({ ...l, href }));
    syncFromFrame();
  };

  const exec = (cmd) => { frame.current?.contentDocument?.execCommand(cmd); syncFromFrame(); };

  return (
    <div className="grid lg:grid-cols-[260px_1fr] gap-4">
      {/* Sections sidebar */}
      <aside className={cls.card + ' !p-3 self-start lg:sticky lg:top-4 max-h-[calc(100vh-2rem)] overflow-y-auto'}>
        <div className="flex items-center justify-between px-2 pb-2">
          <h3 className="text-sm font-semibold">Sections</h3>
          <button className={cls.icon} disabled={!history.length} onClick={undo} title="Undo last section change"><i className="ph ph-arrow-counter-clockwise"></i></button>
        </div>
        <ol className="flex flex-col gap-1">
          {sections.map((s, i) => (
            <li key={i} className={`group rounded-lg border text-xs ${selected === i ? 'border-blue-500 bg-blue-50' : 'border-transparent hover:bg-gray-50'}`}>
              <button className="w-full text-left px-2 pt-2 pb-1 flex items-start gap-2" onClick={() => scrollTo(i)}>
                <span className={`mt-0.5 w-2.5 h-2.5 rounded-sm shrink-0 border ${s.dark ? 'bg-gray-900 border-gray-900' : 'bg-white border-gray-300'}`}></span>
                <span className="line-clamp-2 text-gray-700">{s.label}</span>
              </button>
              <div className={`flex gap-1 px-2 pb-2 ${selected === i ? '' : 'hidden group-hover:flex'}`}>
                <button className={cls.icon + ' !w-6 !h-6'} disabled={i === 0} onClick={() => moveSection(i, -1)} title="Move up"><i className="ph ph-arrow-up"></i></button>
                <button className={cls.icon + ' !w-6 !h-6'} disabled={i === sections.length - 1} onClick={() => moveSection(i, 1)} title="Move down"><i className="ph ph-arrow-down"></i></button>
                <button className={cls.icon + ' !w-6 !h-6'} onClick={() => duplicate(i)} title="Duplicate"><i className="ph ph-copy"></i></button>
                <button className={cls.icon + ' !w-6 !h-6 hover:!text-red-600'} onClick={() => remove(i)} title="Delete"><i className="ph ph-trash"></i></button>
              </div>
            </li>
          ))}
          {!sections.length && <li className="px-2 py-4 text-xs text-gray-400">No sections yet — add one below.</li>}
        </ol>
        <div className="mt-3 border-t border-gray-100 pt-3">
          {adding ? (
            <div className="flex flex-col gap-1">
              <p className="px-2 text-[11px] text-gray-400">Insert {selected >= 0 ? 'after the selected section' : 'at the end'}:</p>
              {BLOCKS.map((b) => (
                <button key={b.key} onClick={() => addBlock(b)} className="text-left text-xs px-2 py-1.5 rounded-md hover:bg-gray-100">{b.label}</button>
              ))}
              <button onClick={() => setAdding(false)} className="text-xs text-gray-400 px-2 py-1.5 text-left">Cancel</button>
            </div>
          ) : (
            <button className={cls.btn + ' w-full !text-xs'} onClick={() => setAdding(true)}><i className="ph ph-plus"></i>Add section</button>
          )}
        </div>
      </aside>

      {/* Canvas */}
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <div className="inline-flex rounded-full border border-gray-200 bg-white p-0.5">
            {[['visual', 'Visual edit'], ['code', 'HTML code']].map(([k, l]) => (
              <button key={k} onClick={() => { setMode(k); setMedia(null); setLink(null); setVersion((v) => v + 1); }}
                className={`px-4 py-1.5 rounded-full text-xs font-medium ${mode === k ? 'bg-black text-white' : 'text-gray-600'}`}>{l}</button>
            ))}
          </div>
          {mode === 'visual' && (
            <>
              <div className="inline-flex rounded-full border border-gray-200 bg-white p-0.5">
                {Object.keys(DEVICES).map((d) => (
                  <button key={d} onClick={() => setDevice(d)} title={d} className={`px-3 py-1.5 rounded-full text-sm ${device === d ? 'bg-gray-100 text-black' : 'text-gray-400'}`}>
                    <i className={`ph ${d === 'desktop' ? 'ph-desktop' : d === 'tablet' ? 'ph-device-tablet' : 'ph-device-mobile'}`}></i>
                  </button>
                ))}
              </div>
              <button className={cls.icon} onClick={() => exec('bold')} title="Bold"><b>B</b></button>
              <button className={cls.icon} onClick={() => exec('italic')} title="Italic"><i>I</i></button>
              <p className="text-xs text-gray-400 ml-1">Click any text to type · click an image/video to replace it · click a link to edit it</p>
            </>
          )}
        </div>

        {mode === 'visual' && media && (
          <div className="mb-3 rounded-xl border border-blue-200 bg-blue-50/60 p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-medium">Selected {media.el.tagName === 'VIDEO' ? 'video' : 'image'}</p>
              <div className="flex gap-2">
                <button className={cls.btn2 + ' !py-1 !text-xs'} onClick={swapMediaType}>Switch to {media.el.tagName === 'VIDEO' ? 'image' : 'video'}</button>
                <button className={cls.btn2 + ' !py-1 !text-xs'} onClick={() => setMedia(null)}>Done</button>
              </div>
            </div>
            <div className="grid md:grid-cols-[1fr_220px] gap-3">
              <MediaInput value={media.src} onChange={(v) => applyMedia(v, media.alt)} />
              {media.el.tagName === 'IMG' && (
                <input className={cls.input} placeholder="Alt text" value={media.alt} onChange={(e) => applyMedia(media.src, e.target.value)} />
              )}
            </div>
          </div>
        )}

        {mode === 'visual' && link && (
          <div className="mb-3 rounded-xl border border-blue-200 bg-blue-50/60 p-3 flex flex-wrap items-center gap-3">
            <span className="text-sm font-medium">Link</span>
            <input className={cls.input + ' flex-1 min-w-[200px]'} value={link.href} onChange={(e) => applyLink(e.target.value)} placeholder="https://… or /work/slug" />
            <button className={cls.btn2 + ' !py-1 !text-xs'} onClick={() => setLink(null)}>Done</button>
          </div>
        )}

        {mode === 'visual' ? (
          <div className="rounded-2xl border border-gray-200 bg-gray-100 overflow-hidden flex justify-center">
            <iframe
              key={`${version}-${mode}`}
              ref={frame}
              srcDoc={srcDoc}
              onLoad={onLoad}
              title="Case study preview"
              className="bg-white h-[calc(100vh-220px)] min-h-[520px] transition-all"
              style={{ width: DEVICES[device] }}
            />
          </div>
        ) : (
          <div>
            <textarea
              className="w-full h-[calc(100vh-220px)] min-h-[520px] rounded-2xl border border-gray-200 bg-[#0f1115] text-[#e6e6e6] font-mono text-xs leading-relaxed p-4 focus:outline-none"
              spellCheck={false}
              value={value}
              onChange={(e) => { htmlRef.current = e.target.value; onChange(e.target.value); }}
            />
            <p className={cls.hint}>Tailwind classes work exactly like on your old pages. Paths: <code>/Assets/…</code> for bundled files, or uploaded URLs.</p>
          </div>
        )}
      </div>
    </div>
  );
}
