'use client';

import { useEffect, useState } from 'react';
import { SchemaForm } from './fields';
import { PAGE_META, PAGE_SCHEMAS } from './schemas';
import { api, cls, PageHeader, useToast } from './ui';

export default function PageEditor({ pageKey, initial }) {
  const [value, setValue] = useState(initial);
  const [saved, setSaved] = useState(JSON.stringify(initial));
  const [busy, setBusy] = useState(false);
  const [toast, toastNode] = useToast();
  const dirty = JSON.stringify(value) !== saved;
  const meta = PAGE_META[pageKey];

  useEffect(() => {
    const warn = (e) => { if (dirty) { e.preventDefault(); e.returnValue = ''; } };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  const save = async () => {
    setBusy(true);
    try {
      await api(`/api/admin/content/${pageKey}`, { method: 'PUT', body: value });
      setSaved(JSON.stringify(value));
      toast('Saved — your site is updated.');
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <PageHeader title={meta.title} subtitle={dirty ? 'You have unsaved changes' : 'All changes saved'}>
        <a href={meta.path} target="_blank" className={cls.btn2}><i className="ph ph-eye"></i>View</a>
        <button className={cls.btn} onClick={save} disabled={busy || !dirty}>{busy ? 'Saving…' : 'Save changes'}</button>
      </PageHeader>
      <SchemaForm groups={PAGE_SCHEMAS[pageKey]} value={value} onChange={setValue} />
      <div className="sticky bottom-4 mt-6 flex justify-end">
        {dirty && <button className={cls.btn + ' shadow-xl'} onClick={save} disabled={busy}>{busy ? 'Saving…' : 'Save changes'}</button>}
      </div>
      {toastNode}
    </div>
  );
}
