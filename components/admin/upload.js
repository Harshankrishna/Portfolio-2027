'use client';

import { upload, uploadPresigned } from '@vercel/blob/client';

let modePromise;
function getMode() {
  modePromise ||= fetch('/api/admin/upload').then((r) => r.json()).then((d) => d.mode).catch(() => 'none');
  return modePromise;
}

// Uploads a file and returns its public URL.
// Vercel Blob in production (direct browser upload, large videos OK), public/uploads locally.
export async function uploadFile(file) {
  const mode = await getMode();
  const safe = file.name.replace(/[^a-zA-Z0-9._-]+/g, '-');
  const options = { access: 'public', handleUploadUrl: '/api/admin/upload' };
  if (mode === 'blob-presigned') {
    const blob = await uploadPresigned(`portfolio/${safe}`, file, options);
    return blob.url;
  }
  if (mode === 'blob') {
    const blob = await upload(`portfolio/${safe}`, file, { ...options, multipart: file.size > 20 * 1024 * 1024 });
    return blob.url;
  }
  if (mode === 'local') {
    const form = new FormData();
    form.append('file', file);
    const res = await fetch('/api/admin/upload', { method: 'POST', body: form });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Upload failed');
    return data.url;
  }
  throw new Error('Uploads need a Vercel Blob store. In Vercel open Storage → create Blob → connect it to this project, then redeploy. You can also paste an image URL.');
}

export const isVideoUrl = (src = '') => /\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(src);
