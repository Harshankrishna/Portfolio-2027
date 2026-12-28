import { adminPassword, checkAdminPassword, setAdminCookie } from '@/lib/auth';

export async function POST(request) {
  if (!adminPassword()) {
    return Response.json({ error: 'ADMIN_PASSWORD is not set. Add it in Vercel → Settings → Environment Variables, then redeploy.' }, { status: 503 });
  }
  const { password } = await request.json().catch(() => ({}));
  if (!checkAdminPassword(password || '')) {
    await new Promise((r) => setTimeout(r, 800));
    return Response.json({ error: 'Wrong password' }, { status: 401 });
  }
  await setAdminCookie();
  return Response.json({ ok: true });
}
