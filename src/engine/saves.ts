/** Saved games. IndexedDB first, a second copy in Cache Storage, localStorage only as a fallback and for the moment the page closes. */
import type { State } from './types';

const DB = 'casefile-halden', STORE = 'records', CACHE = 'casefile-halden-saves', LS = 'casefile-halden:';
const LIMIT = 3500;
export interface Meta { id: string; rev: number; saved: number; label: string; kind: 'auto' | 'copy'; game: string; detective: string; now: number; closed: boolean; caseId: string; diff: string }
export interface Rec<X = State> { id: string; rev: number; saved: number; data: X; meta?: Meta }
export type PutResult = { ok: true; where: 'db' | 'local' } | { ok: false; why: 'newer' | 'failed'; rec?: Rec; msg?: string };

class Slow extends Error { constructor() { super('The storage on this device isn’t answering.'); } }
const limit = <X>(p: Promise<X>, ms = LIMIT) => new Promise<X>((ok, no) => { const t = setTimeout(() => no(new Slow()), ms); p.then((v) => { clearTimeout(t); ok(v); }, (e) => { clearTimeout(t); no(e); }); });

let conn: Promise<IDBDatabase> | null = null;
function open(): Promise<IDBDatabase> {
  if (conn) return conn;
  const p = new Promise<IDBDatabase>((ok, no) => {
    if (typeof indexedDB === 'undefined' || !indexedDB) { no(new Error('no-idb')); return; }
    let r: IDBOpenDBRequest; try { r = indexedDB.open(DB, 1); } catch (e) { no(e); return; }
    r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains(STORE)) r.result.createObjectStore(STORE, { keyPath: 'id' }); };
    r.onsuccess = () => { const d = r.result; d.onclose = () => { conn = null; }; d.onversionchange = () => { d.close(); conn = null; }; ok(d); };
    r.onerror = () => no(r.error); r.onblocked = () => no(new Slow());
  });
  conn = p; p.catch(() => { if (conn === p) conn = null; }); return p;
}
/** Run one transaction; if the database has gone quiet (a tablet waking up), drop the connection and try once more. */
async function tx<X>(mode: IDBTransactionMode, f: (st: IDBObjectStore, done: (v: X) => void) => void, ms = LIMIT): Promise<X> {
  const go = async () => {
    const d = await open();
    return new Promise<X>((ok, no) => {
      const t = d.transaction(STORE, mode); let v: X; f(t.objectStore(STORE), (x) => { v = x; });
      t.oncomplete = () => ok(v); t.onabort = () => no(t.error ?? new Error('aborted')); t.onerror = () => no(t.error);
    });
  };
  try { return await limit(go(), ms); } catch (e) {
    if ((e as Error).message === 'no-idb') throw e;
    conn?.then((d) => d.close(), () => {}); conn = null; return limit(go(), ms);
  }
}
const ls = { get(k: string) { try { return localStorage.getItem(LS + k); } catch { return null; } }, set(k: string, v: string) { try { localStorage.setItem(LS + k, v); return true; } catch { return false; } }, del(k: string) { try { localStorage.removeItem(LS + k); } catch { /* nothing there */ } },
  all(): Rec[] { const out: Rec[] = []; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i)!; if (k.startsWith(LS + 'rec:')) { const r = parse(localStorage.getItem(k)); if (r) out.push(r); } } } catch { /* unavailable */ } return out; } };
const parse = (t: string | null): Rec | null => { try { const r = JSON.parse(t ?? ''); return r && r.id && r.data && typeof r.rev === 'number' ? r : null; } catch { return null; } };

async function cachePut(r: Rec) { try { if (typeof caches === 'undefined') return; const c = await caches.open(CACHE); await c.put('/' + CACHE + '/' + encodeURIComponent(r.id), new Response(JSON.stringify(r))); } catch { /* second copy only */ } }
async function cacheAll(): Promise<Rec[]> { try { if (typeof caches === 'undefined') return []; const c = await caches.open(CACHE), out: Rec[] = []; for (const q of await c.keys()) { const r = parse(await (await c.match(q))!.text()); if (r) out.push(r); } return out; } catch { return []; } }
async function cacheDel(id: string) { try { if (typeof caches !== 'undefined') await (await caches.open(CACHE)).delete('/' + CACHE + '/' + encodeURIComponent(id)); } catch { /* nothing there */ } }

/** Write one record, unless a newer one is already there (an old tab must not overwrite a newer game). The check and the write share a transaction. */
export async function put(r: Rec<any>, o: { force?: boolean; copy?: boolean } = {}): Promise<PutResult> {
  try {
    const newer = await tx<Rec | null>('readwrite', (st, done) => { done(null); const g = st.get(r.id); g.onsuccess = () => { const old = g.result as Rec | undefined; if (!o.force && old && old.rev > r.rev) done(old); else st.put(r); }; });
    if (newer) return { ok: false, why: 'newer', rec: newer };
    const l = parse(ls.get('rec:' + r.id)); if (l && l.rev <= r.rev) ls.del('rec:' + r.id);
    if (o.copy !== false) void cachePut(r);
    return { ok: true, where: 'db' };
  } catch (e) {
    const old = parse(ls.get('rec:' + r.id)); if (!o.force && old && old.rev > r.rev) return { ok: false, why: 'newer', rec: old };
    if (ls.set('rec:' + r.id, JSON.stringify(r))) { void cachePut(r); return { ok: true, where: 'local' }; }
    return { ok: false, why: 'failed', msg: (e as Error).message === 'no-idb' ? 'This browser won’t let the game store anything.' : (e as Error).message };
  }
}
/** Synchronous, for the moment the page is closing. */
export function putNow(r: Rec<any>): boolean { const old = parse(ls.get('rec:' + r.id)); if (old && old.rev > r.rev) return true; return ls.set('rec:' + r.id, JSON.stringify(r)); }

export async function get(id: string): Promise<Rec | null> {
  let best: Rec | null = parse(ls.get('rec:' + id)), err: unknown;
  try { const d = await tx<Rec | undefined>('readonly', (st, done) => { const g = st.get(id); g.onsuccess = () => done(g.result); }); if (d && (!best || d.rev >= best.rev)) best = d; } catch (e) { err = e; }
  if (!best) best = (await cacheAll()).find((r) => r.id === id) ?? null;
  if (!best && err && (err as Error).message !== 'no-idb') throw err; return best;
}
/** Everything there is. `sure` is false when the database didn't answer, so the screen can say so rather than claim there are no games. */
export async function list(): Promise<{ recs: Rec[]; sure: boolean }> {
  const m = new Map<string, Rec>(); let sure = true, n = 0; const add = (r: Rec) => { const o = m.get(r.id); if (!o || r.rev > o.rev) m.set(r.id, r); };
  try { const d = await tx<Rec[]>('readonly', (st, done) => { const g = st.getAll(); g.onsuccess = () => done(g.result); }); n = d.length; d.forEach(add); } catch (e) { sure = (e as Error).message === 'no-idb'; }
  ls.all().forEach(add);
  // the second copy only matters if the database came back empty: then it was wiped, not unused
  if (!n) { const gone = new Set(JSON.parse(ls.get('deleted') ?? '[]') as string[]); (await cacheAll()).filter((r) => !gone.has(r.id)).forEach(add); }
  return { recs: [...m.values()].sort((a, b) => b.saved - a.saved), sure };
}
export async function del(id: string) {
  const gone = JSON.parse(ls.get('deleted') ?? '[]') as string[]; ls.set('deleted', JSON.stringify([...gone, id].slice(-60)));
  ls.del('rec:' + id); await cacheDel(id); try { await tx<void>('readwrite', (st) => { st.delete(id); }); } catch { /* it will be offered again next time */ }
}
/** Save, then read back what is really on the disk. */
export async function saveAndCheck(r: Rec<any>): Promise<PutResult> {
  const p = await put(r); if (!p.ok) return p;
  try { const b = await get(r.id); return b && b.rev >= r.rev && JSON.stringify(b.data) === JSON.stringify(r.data) ? p : { ok: false, why: 'failed', msg: 'What came back wasn’t what was written.' }; } catch (e) { return { ok: false, why: 'failed', msg: (e as Error).message }; }
}
export const gameId = (s: State) => `game:${s.caseId}:${s.created}`;
export function record(s: State, kind: 'auto' | 'copy' = 'auto', label = ''): Rec {
  const id = gameId(s) + (kind === 'copy' ? ':copy:' + Date.now() : ''), saved = Date.now();
  return { id, rev: s.rev, saved, data: s, meta: { id, rev: s.rev, saved, label, kind, game: gameId(s), detective: s.detective, now: s.now, closed: !!s.result, caseId: s.caseId, diff: s.relaxed ? 'relaxed' : s.diff } };
}
export const toFile = (s: State) => JSON.stringify({ app: 'casefile-halden', v: 1, saved: Date.now(), state: s });
export function fromFile(t: string): State { const j = JSON.parse(t); if (j?.app !== 'casefile-halden' || !j.state?.caseId || typeof j.state.rev !== 'number') throw new Error('That file isn’t a Casefile saved game.'); return j.state; }
export const _reset = () => { conn?.then((d) => d.close(), () => {}); conn = null; };
export const NAMES = { DB, STORE, CACHE, LS };
