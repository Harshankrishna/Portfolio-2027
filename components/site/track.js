'use client';

// Fire-and-forget analytics ping. Uses sendBeacon so it survives navigation.
export function track(event, id) {
  try {
    const body = JSON.stringify({ e: event, id });
    if (navigator.sendBeacon) {
      navigator.sendBeacon('/api/track', new Blob([body], { type: 'application/json' }));
    } else {
      fetch('/api/track', { method: 'POST', body, headers: { 'Content-Type': 'application/json' }, keepalive: true });
    }
  } catch {}
}
