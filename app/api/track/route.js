import { recordEvent, isBot } from '@/lib/stats';
import { isAdmin } from '@/lib/auth';

export async function POST(request) {
  try {
    // Your own visits while signed in to the admin panel are not counted.
    if (isBot(request.headers.get('user-agent') || '') || (await isAdmin())) {
      return new Response(null, { status: 204 });
    }
    const { e, id } = await request.json();
    await recordEvent(String(e), String(id || ''));
  } catch {
    // Analytics must never break the site.
  }
  return new Response(null, { status: 204 });
}
