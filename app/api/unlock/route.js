import { getProject } from '@/lib/content';
import { setUnlockCookie, verifyPassword } from '@/lib/auth';
import { recordEvent } from '@/lib/stats';

export async function POST(request) {
  const { id, password } = await request.json().catch(() => ({}));
  const project = id ? await getProject(String(id)) : null;
  if (!project) return Response.json({ error: 'Not found' }, { status: 404 });
  if (!project.passwordHash) return Response.json({ ok: true });

  if (verifyPassword(String(password || ''), project.passwordHash)) {
    await setUnlockCookie(project);
    await recordEvent('unlock', project.slug).catch(() => {});
    return Response.json({ ok: true });
  }
  await recordEvent('unlock_fail', project.slug).catch(() => {});
  await new Promise((r) => setTimeout(r, 600)); // slow down guessing
  return Response.json({ error: 'Incorrect password' }, { status: 401 });
}
