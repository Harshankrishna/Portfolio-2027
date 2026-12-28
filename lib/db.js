// Storage adapter.
// - Production (Vercel): Upstash Redis via KV_REST_API_URL/KV_REST_API_TOKEN
//   (or UPSTASH_REDIS_REST_URL/UPSTASH_REDIS_REST_TOKEN).
// - Local development: a JSON file at data/local-db.json.
// Anything never saved falls back to data/seed.json (see lib/content.js).
import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import { Redis } from '@upstash/redis';

const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

export const storageMode = url && token ? 'redis' : process.env.VERCEL ? 'readonly' : 'file';

export class StorageNotConfiguredError extends Error {
  constructor() {
    super('Database not connected. In Vercel open Storage → create "Upstash for Redis" → connect it to this project, then redeploy.');
  }
}

function createRedisStore() {
  const redis = new Redis({ url, token });
  return {
    get: (k) => redis.get(k),
    set: (k, v) => redis.set(k, v),
    del: (k) => redis.del(k),
    hincrby: (k, f, n) => redis.hincrby(k, f, n),
    hgetall: async (k) => (await redis.hgetall(k)) || {},
    expire: (k, s) => redis.expire(k, s),
  };
}

function createFileStore() {
  const file = path.join(process.cwd(), 'data', 'local-db.json');
  const load = () => {
    try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return {}; }
  };
  const save = (data) => {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify(data, null, 2));
  };
  const clone = (v) => (v === undefined ? null : JSON.parse(JSON.stringify(v)));
  return {
    async get(k) { return clone(load()[k]); },
    async set(k, v) { const d = load(); d[k] = v; save(d); return 'OK'; },
    async del(k) { const d = load(); delete d[k]; save(d); return 1; },
    async hincrby(k, f, n) {
      const d = load(); d[k] = d[k] || {}; d[k][f] = (Number(d[k][f]) || 0) + n; save(d); return d[k][f];
    },
    async hgetall(k) { return clone(load()[k]) || {}; },
    async expire() { return 1; },
  };
}

function createReadonlyStore() {
  const fail = async () => { throw new StorageNotConfiguredError(); };
  return { get: async () => null, set: fail, del: fail, hincrby: async () => 0, hgetall: async () => ({}), expire: async () => 0 };
}

const g = globalThis;
export const store = g.__portfolioStore || (g.__portfolioStore =
  storageMode === 'redis' ? createRedisStore() : storageMode === 'file' ? createFileStore() : createReadonlyStore());
