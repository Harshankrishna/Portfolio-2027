import 'server-only';
import { store } from './db';

export const EVENTS = ['view', 'click', 'live', 'resume', 'contact', 'unlock', 'unlock_fail'];
const TOTAL = 'stats:total';
const dayKey = (d) => `stats:d:${d}`;
const today = () => new Date().toISOString().slice(0, 10);

export async function recordEvent(event, id) {
  if (!EVENTS.includes(event)) return;
  const field = `${event}:${String(id || 'unknown').toLowerCase().replace(/[^a-z0-9/_-]/g, '').slice(0, 60)}`;
  const day = dayKey(today());
  await Promise.all([store.hincrby(TOTAL, field, 1), store.hincrby(day, field, 1)]);
  await store.expire(day, 400 * 86400);
}

const toNumbers = (h) => Object.fromEntries(Object.entries(h || {}).map(([k, v]) => [k, Number(v) || 0]));

export async function getStats(days = 30) {
  const totals = toNumbers(await store.hgetall(TOTAL));
  const dates = [];
  for (let i = days - 1; i >= 0; i--) {
    dates.push(new Date(Date.now() - i * 864e5).toISOString().slice(0, 10));
  }
  const perDay = await Promise.all(dates.map(async (d) => ({ date: d, counts: toNumbers(await store.hgetall(dayKey(d))) })));
  return { totals, perDay };
}

// Sum all fields for an event type, e.g. sumEvent(totals, 'view').
export function sumEvent(hash, event) {
  return Object.entries(hash).reduce((n, [k, v]) => (k.startsWith(`${event}:`) ? n + v : n), 0);
}

export function isBot(userAgent = '') {
  return /bot|crawl|spider|slurp|preview|facebookexternalhit|lighthouse|headless|vercel-screenshot/i.test(userAgent);
}
