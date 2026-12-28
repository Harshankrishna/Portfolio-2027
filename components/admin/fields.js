'use client';

import { useRef, useState } from 'react';
import { cls } from './ui';
import { uploadFile, isVideoUrl } from './upload';

// ── Media (image / video) input with upload + preview ─────────────
export function MediaInput({ value, onChange, accept = 'image/*,video/*', placeholder = '/Assets/... or https://...' }) {
  const fileRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true); setError('');
    try { onChange(await uploadFile(file)); } catch (err) { setError(err.message); } finally { setBusy(false); }
  };

  return (
    <div>
      <div className="flex gap-3 items-start">
        <div className="w-16 h-16 shrink-0 rounded-lg border border-gray-200 bg-gray-50 overflow-hidden flex items-center justify-center">
          {value ? (
            isVideoUrl(value)
              ? <video src={value} muted className="w-full h-full object-cover" />
              : <img src={value} alt="" className="w-full h-full object-cover" />
          ) : <i className="ph ph-image text-xl text-gray-300"></i>}
        </div>
        <div className="flex-1 min-w-0 flex flex-col gap-2">
          <input className={cls.input} value={value || ''} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
          <div className="flex gap-2">
            <button type="button" className={cls.btn2 + ' !py-1 !px-3 !text-xs'} disabled={busy} onClick={() => fileRef.current?.click()}>
              <i className="ph ph-upload-simple"></i>{busy ? 'Uploading…' : 'Upload'}
            </button>
            {value && <button type="button" className={cls.btn2 + ' !py-1 !px-3 !text-xs'} onClick={() => onChange('')}>Clear</button>}
          </div>
        </div>
      </div>
      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
      <input ref={fileRef} type="file" accept={accept} className="hidden" onChange={onFile} />
    </div>
  );
}

function Toggle({ value, onChange, label }) {
  return (
    <button type="button" onClick={() => onChange(!value)} className="inline-flex items-center gap-3 text-sm text-gray-700">
      <span className={`relative w-10 h-6 rounded-full transition-colors ${value ? 'bg-black dark:bg-white' : 'bg-gray-200'}`}>
        <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all ${value ? 'left-5' : 'left-1'}`} />
      </span>
      {label}
    </button>
  );
}

const move = (arr, i, d) => {
  const next = [...arr];
  const j = i + d;
  if (j < 0 || j >= next.length) return next;
  [next[i], next[j]] = [next[j], next[i]];
  return next;
};

function ItemControls({ i, len, onMove, onRemove }) {
  return (
    <div className="flex gap-1">
      <button type="button" className={cls.icon} disabled={i === 0} onClick={() => onMove(i, -1)} title="Move up"><i className="ph ph-arrow-up"></i></button>
      <button type="button" className={cls.icon} disabled={i === len - 1} onClick={() => onMove(i, 1)} title="Move down"><i className="ph ph-arrow-down"></i></button>
      <button type="button" className={cls.icon + ' hover:!text-red-600'} onClick={() => onRemove(i)} title="Remove"><i className="ph ph-trash"></i></button>
    </div>
  );
}

// ── Schema-driven field ───────────────────────────────────────────
export function Field({ field, value, onChange }) {
  const { type = 'text', label, hint, placeholder } = field;
  let control;

  switch (type) {
    case 'textarea':
    case 'html':
      control = (
        <textarea
          className={cls.input + (type === 'html' ? ' font-mono text-xs' : '')}
          rows={field.rows || (type === 'html' ? 3 : 3)}
          value={value ?? ''}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      );
      break;
    case 'number':
      control = <input type="number" className={cls.input} value={value ?? ''} min={field.min} max={field.max} onChange={(e) => onChange(e.target.value === '' ? '' : Number(e.target.value))} />;
      break;
    case 'toggle':
      return <Toggle value={Boolean(value)} onChange={onChange} label={label} />;
    case 'select':
      control = (
        <select className={cls.input} value={value ?? ''} onChange={(e) => onChange(e.target.value)}>
          {field.options.map((o) => {
            const [v, l] = Array.isArray(o) ? o : [o, o];
            return <option key={v} value={v}>{l}</option>;
          })}
        </select>
      );
      break;
    case 'media':
      control = <MediaInput value={value} onChange={onChange} accept={field.accept} />;
      break;
    case 'mediaList': {
      const list = Array.isArray(value) ? value : [];
      control = (
        <div className="flex flex-col gap-3">
          {list.map((src, i) => (
            <div key={i} className="flex gap-3 items-start">
              <div className="flex-1"><MediaInput value={src} onChange={(v) => onChange(list.map((x, j) => (j === i ? v : x)))} /></div>
              <ItemControls i={i} len={list.length} onMove={(a, d) => onChange(move(list, a, d))} onRemove={(a) => onChange(list.filter((_, j) => j !== a))} />
            </div>
          ))}
          {(!field.max || list.length < field.max) && (
            <button type="button" className={cls.btn2 + ' self-start'} onClick={() => onChange([...list, ''])}><i className="ph ph-plus"></i>Add</button>
          )}
        </div>
      );
      break;
    }
    case 'strings': {
      const list = Array.isArray(value) ? value : [];
      control = (
        <div className="flex flex-col gap-2">
          {list.map((s, i) => (
            <div key={i} className="flex gap-2 items-center">
              <input className={cls.input} value={s} onChange={(e) => onChange(list.map((x, j) => (j === i ? e.target.value : x)))} />
              <ItemControls i={i} len={list.length} onMove={(a, d) => onChange(move(list, a, d))} onRemove={(a) => onChange(list.filter((_, j) => j !== a))} />
            </div>
          ))}
          <button type="button" className={cls.btn2 + ' self-start'} onClick={() => onChange([...list, ''])}><i className="ph ph-plus"></i>Add</button>
        </div>
      );
      break;
    }
    case 'list': {
      const list = Array.isArray(value) ? value : [];
      const blank = Object.fromEntries(field.fields.map((f) => [f.key, f.default ?? (f.type === 'list' || f.type === 'strings' ? [] : '')]));
      control = (
        <div className="flex flex-col gap-3">
          {list.map((item, i) => (
            <details key={i} className="group rounded-xl border border-gray-200 bg-gray-50/60" open={list.length <= 3}>
              <summary className="flex items-center justify-between gap-3 px-4 py-3 cursor-pointer list-none">
                <span className="flex items-center gap-2 text-sm font-medium text-gray-800 min-w-0">
                  <i className="ph ph-caret-right text-gray-400 group-open:rotate-90 transition-transform"></i>
                  <span className="truncate">{item[field.itemLabel || 'title'] || `${field.itemName || 'Item'} ${i + 1}`}</span>
                </span>
                <span onClick={(e) => e.preventDefault()}>
                  <ItemControls i={i} len={list.length} onMove={(a, d) => onChange(move(list, a, d))} onRemove={(a) => onChange(list.filter((_, j) => j !== a))} />
                </span>
              </summary>
              <div className="px-4 pb-4 pt-1 grid gap-4">
                {field.fields.map((sub) => (
                  <Field key={sub.key} field={sub} value={item[sub.key]} onChange={(v) => onChange(list.map((x, j) => (j === i ? { ...x, [sub.key]: v } : x)))} />
                ))}
              </div>
            </details>
          ))}
          <button type="button" className={cls.btn2 + ' self-start'} onClick={() => onChange([...list, { ...blank }])}>
            <i className="ph ph-plus"></i>Add {field.itemName || 'item'}
          </button>
        </div>
      );
      break;
    }
    default:
      control = <input className={cls.input} type={type === 'url' ? 'url' : 'text'} value={value ?? ''} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />;
  }

  return (
    <div className={field.half ? '' : 'md:col-span-2'}>
      {label && <label className={cls.label}>{label}</label>}
      {control}
      {hint && <p className={cls.hint}>{hint}</p>}
    </div>
  );
}

// Renders groups of fields as cards.
export function SchemaForm({ groups, value, onChange }) {
  return (
    <div className="flex flex-col gap-6">
      {groups.map((g) => (
        <section key={g.title} className={cls.card}>
          <h2 className="text-base font-semibold text-gray-900">{g.title}</h2>
          {g.description && <p className="text-sm text-gray-500 mt-1">{g.description}</p>}
          <div className="grid md:grid-cols-2 gap-5 mt-5">
            {g.fields.map((f) => (
              <Field key={f.key} field={f} value={value[f.key]} onChange={(v) => onChange({ ...value, [f.key]: v })} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
