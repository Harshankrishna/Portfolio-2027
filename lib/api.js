import 'server-only';
import { revalidatePath } from 'next/cache';
import { requireAdmin } from './auth';

// Wraps an admin route handler: checks the session and turns errors into JSON.
export function adminRoute(fn) {
  return async (request, ctx) => {
    const denied = await requireAdmin();
    if (denied) return denied;
    try {
      const res = await fn(request, ctx);
      // Public pages are cached; refresh them right away after any change.
      if (request.method !== 'GET' && res.ok) revalidatePath('/', 'layout');
      return res;
    } catch (err) {
      console.error(err);
      const status = err.name === 'StorageNotConfiguredError' || /Database not connected/.test(err.message) ? 503 : 400;
      return Response.json({ error: err.message || 'Something went wrong' }, { status });
    }
  };
}
