import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import * as S from '../src/engine/saves';
import { newGame, mutate } from '../src/engine/engine';
import { secondGlass } from '../src/cases/second-glass';
class LS { m = new Map<string, string>(); full = false; get length() { return this.m.size; } key(i: number) { return [...this.m.keys()][i] ?? null; } getItem(k: string) { return this.m.get(k) ?? null; } setItem(k: string, v: string) { if (this.full) throw new Error('QuotaExceeded'); this.m.set(k, v); } removeItem(k: string) { this.m.delete(k); } }
class Cache_ { m = new Map<string, string>(); async put(k: string, r: Response) { this.m.set(k, await r.text()); } async keys() { return [...this.m.keys()]; } async match(k: string) { return new Response(this.m.get(k)); } async delete(k: string) { return this.m.delete(k); } }
let l: LS, cch: Cache_; const G = globalThis as any;
const game = () => newGame(secondGlass, { detective: 'X', diff: 'detective', relaxed: false });
const tick = () => new Promise((r) => setTimeout(r, 15));
beforeEach(() => { S._reset(); G.indexedDB = new IDBFactory(); l = new LS(); G.localStorage = l; cch = new Cache_(); G.caches = { open: async () => cch }; });
describe('saves', () => {
  it('saves, reads back exactly, and survives a restart', async () => { const s = mutate(game(), (x) => { x.notes = 'the lamp was on'; }); expect(await S.saveAndCheck(S.record(s))).toEqual({ ok: true, where: 'db' }); S._reset(); expect((await S.get(S.gameId(s)))!.data).toEqual(s); });
  it('an old tab cannot overwrite a newer game', async () => { const a = game(), b = mutate(mutate(a, () => {}), () => {}); await S.put(S.record(b)); const r = await S.put(S.record(a)); expect(r.ok).toBe(false); expect((r as any).why).toBe('newer'); expect((await S.get(S.gameId(a)))!.rev).toBe(b.rev); });
  it('works with localStorage full', async () => { l.full = true; const s = game(); expect((await S.saveAndCheck(S.record(s))).ok).toBe(true); expect((await S.list()).recs).toHaveLength(1); });
  it('falls back when there is no IndexedDB, and says so when nothing works', async () => { G.indexedDB = undefined; const s = game(); expect(await S.saveAndCheck(S.record(s))).toEqual({ ok: true, where: 'local' }); expect((await S.list()).recs).toHaveLength(1); l.full = true; l.m.clear(); expect((await S.put(S.record(s))).ok).toBe(false); });
  it('a page closed right after a change keeps the change', async () => { const a = game(); await S.put(S.record(a)); const b = mutate(a, (x) => { x.notes = 'last thing'; }); expect(S.putNow(S.record(b))).toBe(true); S._reset(); expect((await S.get(S.gameId(a)))!.data.notes).toBe('last thing'); expect((await S.list()).recs[0].data.notes).toBe('last thing'); });
  it('a wiped database is recovered from the second copy', async () => { const s = game(); await S.put(S.record(s)); await tick(); S._reset(); G.indexedDB = new IDBFactory(); expect((await S.list()).recs[0].data).toEqual(s); });
  it('a deleted game stays deleted', async () => { const s = game(); await S.put(S.record(s)); await tick(); await S.del(S.gameId(s)); expect((await S.list()).recs).toHaveLength(0); });
  it('a database that does not answer is reported, not shown as empty', async () => { vi.useFakeTimers(); G.indexedDB = { open: () => ({}) }; const p = S.list(); await vi.advanceTimersByTimeAsync(9000); expect((await p).sure).toBe(false); vi.useRealTimers(); });
  it('a sleeping database is reconnected', async () => { const s = game(); await S.put(S.record(s)); S._reset(); const real = G.indexedDB; let n = 0; G.indexedDB = { open: (...a: any[]) => (n++ ? real.open(...a) : {}) }; vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] }); const p = S.get(S.gameId(s)); await vi.advanceTimersByTimeAsync(3600); vi.useRealTimers(); expect((await p)!.data).toEqual(s); });
  it('file round trip', () => { const s = game(); expect(S.fromFile(S.toFile(s))).toEqual(s); expect(() => S.fromFile('{}')).toThrow(); });
});
