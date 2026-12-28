import 'server-only';
import seed from '@/data/seed.json';
import assetMap from '@/data/asset-map.json';
import { store } from './db';

export const PAGE_KEYS = ['settings', 'home', 'work', 'showcase', 'about'];
const K = {
  doc: (key) => `doc:${key}`,
  index: 'projects:index',
  body: (id) => `project:body:${id}`,
};

// Images were compressed/renamed (scripts/optimize-assets.mjs). Content saved
// before that may still point at old paths, so rewrite them on read.
const ASSET_PAIRS = Object.entries(assetMap);
function remapAssets(value) {
  if (!ASSET_PAIRS.length || value == null) return value;
  const str = typeof value === 'string' ? value : JSON.stringify(value);
  if (!str.includes('/Assets/')) return value;
  const out = ASSET_PAIRS.reduce((acc, [from, to]) => (acc.includes(from) ? acc.split(from).join(to) : acc), str);
  return typeof value === 'string' ? out : JSON.parse(out);
}

// ── Page documents ────────────────────────────────────────────────
export async function getDoc(key) {
  if (!PAGE_KEYS.includes(key)) throw new Error(`Unknown page "${key}"`);
  const saved = await store.get(K.doc(key));
  // Merge over the seed so newly added fields always have a value.
  return remapAssets({ ...seed[key], ...(saved || {}) });
}

export async function saveDoc(key, value) {
  if (!PAGE_KEYS.includes(key)) throw new Error(`Unknown page "${key}"`);
  await store.set(K.doc(key), value);
}

// ── Projects ──────────────────────────────────────────────────────
export async function getAllProjects() {
  const saved = await store.get(K.index);
  const list = remapAssets(saved || seed.projects);
  return [...list].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

async function saveIndex(list) {
  await store.set(K.index, list);
}

export async function getProject(idOrSlug) {
  const list = await getAllProjects();
  return list.find((p) => p.id === idOrSlug) || list.find((p) => p.slug === idOrSlug) || null;
}

export async function getProjectBody(id) {
  const saved = await store.get(K.body(id));
  if (saved !== null && saved !== undefined) return remapAssets(saved);
  return seed.bodies[id] ?? '';
}

export async function upsertProject(project, body) {
  const list = await getAllProjects();
  const i = list.findIndex((p) => p.id === project.id);
  const now = new Date().toISOString();
  const next = { ...project, updatedAt: now };
  if (i === -1) {
    next.createdAt = now;
    next.order = list.length ? Math.min(...list.map((p) => p.order ?? 0)) - 1 : 0; // new projects go first
    list.unshift(next);
  } else {
    list[i] = { ...list[i], ...next };
  }
  await saveIndex(list);
  if (typeof body === 'string') await store.set(K.body(project.id), body);
  return list.find((p) => p.id === project.id);
}

export async function deleteProject(id) {
  const list = await getAllProjects();
  await saveIndex(list.filter((p) => p.id !== id));
  await store.del(K.body(id));
}

export async function reorderProjects(ids) {
  const list = await getAllProjects();
  const pos = new Map(ids.map((id, i) => [id, i]));
  list.forEach((p) => { if (pos.has(p.id)) p.order = pos.get(p.id); });
  await saveIndex(list);
}

export async function setProjectPasswordHash(id, passwordHash) {
  const list = await getAllProjects();
  const p = list.find((x) => x.id === id);
  if (!p) return null;
  p.passwordHash = passwordHash;
  p.updatedAt = new Date().toISOString();
  await saveIndex(list);
  return p;
}

// Never send password hashes to the browser.
export function publicProject(p) {
  const { passwordHash, ...rest } = p;
  return { ...rest, locked: Boolean(passwordHash) };
}

export function slugify(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || 'project';
}
