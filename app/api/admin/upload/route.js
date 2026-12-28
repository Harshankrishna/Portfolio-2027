import fs from 'node:fs/promises';
import path from 'node:path';
import { handleUpload } from '@vercel/blob/client';
import { adminRoute } from '@/lib/api';
import { isAdmin } from '@/lib/auth';

const blobEnabled = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);
const localEnabled = () => !process.env.VERCEL;

// Tells the admin UI how to upload.
export const GET = adminRoute(async () => {
  return Response.json({ mode: blobEnabled() ? 'blob' : localEnabled() ? 'local' : 'none' });
});

export async function POST(request) {
  const type = request.headers.get('content-type') || '';

  // Local development: save into public/uploads.
  if (type.startsWith('multipart/form-data')) {
    if (!(await isAdmin())) return Response.json({ error: 'Not signed in' }, { status: 401 });
    if (!localEnabled()) return Response.json({ error: 'Connect a Vercel Blob store to upload files.' }, { status: 503 });
    const form = await request.formData();
    const file = form.get('file');
    if (!file || typeof file === 'string') return Response.json({ error: 'No file' }, { status: 400 });
    const safe = file.name.replace(/[^a-zA-Z0-9._-]+/g, '-');
    const name = `${Date.now()}-${safe}`;
    const dir = path.join(process.cwd(), 'public', 'uploads');
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
    return Response.json({ url: `/uploads/${name}` });
  }

  // Vercel Blob client upload: the browser uploads directly (no size limit from the function).
  try {
    const body = await request.json();
    const result = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async () => {
        if (!(await isAdmin())) throw new Error('Not signed in');
        return {
          allowedContentTypes: ['image/*', 'video/*', 'application/pdf'],
          maximumSizeInBytes: 500 * 1024 * 1024,
          addRandomSuffix: true,
        };
      },
      onUploadCompleted: async () => {},
    });
    return Response.json(result);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}
