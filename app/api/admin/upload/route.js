import fs from 'node:fs/promises';
import path from 'node:path';
import { issueSignedToken } from '@vercel/blob';
import { handleUpload, handleUploadPresigned } from '@vercel/blob/client';
import { adminRoute } from '@/lib/api';
import { isAdmin } from '@/lib/auth';

// Vercel Blob stores come in two flavours:
// - newer stores: BLOB_STORE_ID (+ Vercel's built-in OIDC login) -> presigned uploads
// - older stores: BLOB_READ_WRITE_TOKEN                          -> client-token uploads
const presignedEnabled = () => Boolean(process.env.BLOB_STORE_ID) && Boolean(process.env.VERCEL);
const tokenEnabled = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);
const localEnabled = () => !process.env.VERCEL;

const ALLOWED_TYPES = ['image/*', 'video/*', 'application/pdf'];
const MAX_BYTES = 500 * 1024 * 1024;

// Tells the admin UI how to upload.
export const GET = adminRoute(async () => {
  const mode = presignedEnabled() ? 'blob-presigned' : tokenEnabled() ? 'blob' : localEnabled() ? 'local' : 'none';
  return Response.json({ mode });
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

  // Vercel Blob: the browser uploads straight to Blob storage (no size limit from the function).
  try {
    const body = await request.json();

    if (body?.type === 'blob.generate-presigned-url') {
      const result = await handleUploadPresigned({
        body,
        request,
        getSignedToken: async (pathname) => {
          if (!(await isAdmin())) throw new Error('Not signed in');
          const token = await issueSignedToken({
            pathname,
            operations: ['put'],
            allowedContentTypes: ALLOWED_TYPES,
            maximumSizeInBytes: MAX_BYTES,
            validUntil: Date.now() + 15 * 60 * 1000,
          });
          return {
            token,
            urlOptions: { allowedContentTypes: ALLOWED_TYPES, maximumSizeInBytes: MAX_BYTES, addRandomSuffix: true },
          };
        },
      });
      return Response.json(result);
    }

    const result = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async () => {
        if (!(await isAdmin())) throw new Error('Not signed in');
        return { allowedContentTypes: ALLOWED_TYPES, maximumSizeInBytes: MAX_BYTES, addRandomSuffix: true };
      },
      onUploadCompleted: async () => {},
    });
    return Response.json(result);
  } catch (err) {
    console.error('Upload failed:', err);
    return Response.json({ error: err.message }, { status: 400 });
  }
}
