import 'server-only';
import crypto from 'node:crypto';
import { cookies } from 'next/headers';

const ADMIN_COOKIE = 'pf_admin';
const SESSION_DAYS = 14;

export function adminPassword() {
  if (process.env.ADMIN_PASSWORD) return process.env.ADMIN_PASSWORD;
  // Local development convenience only — production requires ADMIN_PASSWORD.
  return process.env.NODE_ENV === 'production' ? null : 'admin';
}

function secret() {
  const s = process.env.AUTH_SECRET || adminPassword() || 'dev-secret';
  return crypto.createHash('sha256').update(`pf::${s}`).digest();
}

function sign(value) {
  return crypto.createHmac('sha256', secret()).update(value).digest('base64url');
}

function safeEqual(a, b) {
  const ab = Buffer.from(String(a));
  const bb = Buffer.from(String(b));
  return ab.length === bb.length && crypto.timingSafeEqual(ab, bb);
}

// ── Admin session ─────────────────────────────────────────────────
export function checkAdminPassword(input) {
  const pw = adminPassword();
  return Boolean(pw) && safeEqual(crypto.createHash('sha256').update(String(input)).digest('hex'),
    crypto.createHash('sha256').update(pw).digest('hex'));
}

export function createAdminToken() {
  const exp = Date.now() + SESSION_DAYS * 864e5;
  const payload = `admin.${exp}`;
  return `${payload}.${sign(payload)}`;
}

export function verifyAdminToken(token) {
  if (!token) return false;
  const [role, exp, sig] = String(token).split('.');
  if (role !== 'admin' || !exp || !sig) return false;
  if (Number(exp) < Date.now()) return false;
  return safeEqual(sig, sign(`${role}.${exp}`));
}

export async function isAdmin() {
  const jar = await cookies();
  return verifyAdminToken(jar.get(ADMIN_COOKIE)?.value);
}

export async function setAdminCookie() {
  const jar = await cookies();
  jar.set(ADMIN_COOKIE, createAdminToken(), {
    httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: SESSION_DAYS * 86400,
  });
}

export async function clearAdminCookie() {
  const jar = await cookies();
  jar.delete(ADMIN_COOKIE);
}

// Use in route handlers: `const denied = await requireAdmin(); if (denied) return denied;`
export async function requireAdmin() {
  if (await isAdmin()) return null;
  return Response.json({ error: 'Not signed in' }, { status: 401 });
}

// ── Case study passwords ──────────────────────────────────────────
export function hashPassword(pw) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(String(pw), salt, 32).toString('hex');
  return `scrypt$${salt}$${hash}`;
}

export function verifyPassword(pw, stored) {
  const [algo, salt, hash] = String(stored || '').split('$');
  if (algo !== 'scrypt' || !salt || !hash) return false;
  const test = crypto.scryptSync(String(pw), salt, 32).toString('hex');
  return safeEqual(test, hash);
}

// The unlock token is bound to the current password hash, so changing or
// removing a password automatically invalidates earlier unlocks.
const unlockCookieName = (id) => `pf_unlock_${id.replace(/[^a-z0-9_-]/gi, '')}`;
const unlockToken = (project) => sign(`unlock.${project.id}.${project.passwordHash}`);

export async function isUnlocked(project) {
  if (!project.passwordHash) return true;
  const jar = await cookies();
  const v = jar.get(unlockCookieName(project.id))?.value;
  return Boolean(v) && safeEqual(v, unlockToken(project));
}

export async function setUnlockCookie(project) {
  const jar = await cookies();
  jar.set(unlockCookieName(project.id), unlockToken(project), {
    httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 30 * 86400,
  });
}
