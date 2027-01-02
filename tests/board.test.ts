import { describe, expect, test } from 'vitest';
import { WRITTEN } from '../src/cases';
import { withHelper } from '../src/cases/helper';
import { secondGlass as c } from '../src/cases/second-glass';
import * as g from '../src/engine/engine';
import { CATS, askBrief, briefing, chance, column, consult, evaluate, locked, luck, opinion, place, strength } from '../src/engine/evaluate';
import type { CaseFile, State } from '../src/engine/types';
import { Bot, ceiling } from './bot';
const fresh = (k: CaseFile = c) => g.newGame(k, { detective: 'X', diff: 'detective', relaxed: false });
/** A file on the culprit worth about this much. */
function worth(p: number, created = 1): State {
  const s = fresh(), cc = { ...c, proof: { jo: Object.fromEntries(CATS.map((k) => [k, { 'ev:report': p }])) } } as CaseFile; s.created = created; s.draft.who = { pick: ['jo'], ex: [] }; for (const k of CATS) place(s, ['jo'], k, 'ev:report');
  return { ...s, fl: { x: evaluate(cc, s) as unknown as number } };
}
const out = (p: number, created: number) => (worth(p, created).fl.x as unknown as ReturnType<typeof evaluate>);
describe('the verdict', () => {
  const many = Array.from({ length: 400 }, (_, i) => 1735689600000 + i * 7919), won = (p: number) => many.filter((m) => ['full', 'lesser'].includes(out(p, m).outcome)).length / many.length;
  test('95 and over always wins, with the top result', () => { expect(many.every((m) => out(95, m).outcome === 'full')).toBe(true); expect(out(97, 5).total).toBe(97); });
  test('80 to 95 usually wins, but never with the top result', () => { expect(many.some((m) => out(94, m).outcome === 'full')).toBe(false); expect(won(80)).toBeGreaterThan(.4); expect(won(80)).toBeLessThan(.6); expect(won(94)).toBeGreaterThan(.8); });
  test('65 to 80 mostly fails', () => { expect(won(65)).toBeGreaterThan(.02); expect(won(65)).toBeLessThan(.15); expect(won(79)).toBeLessThan(.42); });
  test('under 65 always fails', () => { expect(won(64)).toBe(0); expect(out(64, 9).total).toBe(0); });
  test('sending it twice gives the same answer, and a stronger file is never worse', () => { const s = fresh(); expect(luck(s)).toBe(luck(structuredClone(s))); for (let p = 1; p <= 100; p++) expect(chance(p)).toBeGreaterThanOrEqual(chance(p - 1)); });
});
describe('the board', () => {
  test('one clue can count for everybody, and in more than one column', () => { const s = fresh(); s.ev.autopsy = { t: 0 }; place(s, ['jo', 'claire', 'marcus'], 'means', 'ev:autopsy'); for (const w of ['jo', 'claire', 'marcus']) expect(column(c, s, w, 'means').got).toBeGreaterThan(0); });
  test('a clue in the wrong column does nothing, and one that proves nothing costs a little', () => {
    const s = fresh(); place(s, ['jo'], 'motive', 'ev:bank_calder'); const a = column(c, s, 'jo', 'motive').got; place(s, ['jo'], 'motive', 'ev:jo_dna'); expect(column(c, s, 'jo', 'motive')).toEqual({ got: a, odd: 0 });
    place(s, ['jo'], 'motive', 'ev:funeral_card'); expect(column(c, s, 'jo', 'motive')).toEqual({ got: a - 3, odd: 1 }); });
  test('the same thing seen in two frames counts once', () => { let s = fresh(); s.cctv.shopcam = 1; const f = c.footage.find((x) => x.id === 'shopcam')!, seg = f.segs.find((x) => x.marks?.some((m) => m.id === 'height'))!, m = seg.marks!.find((x) => x.id === 'height')!; s = g.capture(c, s, 'shopcam', seg.id, m.from).s; place(s, ['jo'], 'opportunity', 'cap:' + Object.keys(s.caps)[0]); const a = column(c, s, 'jo', 'opportunity').got; expect(a).toBeGreaterThan(0); if (m.to > m.from) { s = g.capture(c, s, 'shopcam', seg.id, m.to).s; const k = Object.keys(s.caps)[1]; if (s.caps[k].marks.join() === s.caps[Object.keys(s.caps)[0]].marks.join()) { place(s, ['jo'], 'opportunity', 'cap:' + k); expect(column(c, s, 'jo', 'opportunity').got).toBe(a); } } });
});
describe('your helper', () => {
  test('the first hour is three questions, and nothing else moves the clock twice', () => { let s = fresh(); const t = s.now; expect(briefing(c, s)).toBe(true); for (const q of c.ask3) { s = askBrief(c, s, q.id); s = askBrief(c, s, q.id); } expect(s.now - t).toBe(60); expect(s.brief).toHaveLength(3); expect(briefing(c, s)).toBe(false); expect('briefed' in s.fl).toBe(true); });
  test('a game from before the briefing is left alone', () => { const s = fresh(); delete s.brief; expect(briefing(c, s)).toBe(false); });
  test('asking costs ten minutes, gives a range and never the number', () => { let s = fresh(); place(s, ['jo'], 'means', 'ev:jo_dna'); place(s, ['jo'], 'means', 'ev:shoes_dna'); place(s, ['jo'], 'means', 'ev:gloves_dna'); place(s, ['jo'], 'means', 'ev:award'); const t = s.now; s = consult(c, s, 'jo'); expect(s.now - t).toBe(10); expect(s.view!.text[0]).toMatch(/45%/); expect(s.view!.text.join(' ')).toMatch(/Means: locked/); expect(locked(c, s, 'jo', 'means')).toBe(true); s.files.jo.means.pop(); s.files.jo.means.pop(); expect(locked(c, s, 'jo', 'means')).toBe(false); });
  test('what they say is true at every level', () => { for (let p = 0; p <= 100; p++) { const s = fresh(), cc = { ...c, proof: { jo: Object.fromEntries(CATS.map((k) => [k, { 'ev:report': p }])) } } as CaseFile; for (const k of CATS) place(s, ['jo'], k, 'ev:report'); const t = opinion(cc, s, 'jo')[0], over = /over (\d+)%/i.exec(t), under = /under (\d+)/i.exec(t); if (over) expect(p).toBeGreaterThanOrEqual(+over[1]); if (under && !/Under 65, we lose/.test(t.slice(under.index, under.index + 20))) expect(p).toBeLessThan(+under[1]); } });
  test('the other helper has no trace of the first', () => { for (const k of WRITTEN) { const t = JSON.stringify({ ...withHelper(k, 'evan'), spots: 0 }); expect(t).not.toMatch(/\bIris\b/); expect(t).toMatch(/Sgt\. Evan Dunne/); } });
});
describe.each(WRITTEN.map((x) => [x.title, x] as const))('%s', (_, k) => {
  test('only the right person can be proved', () => { const sus = k.people.filter((p) => p.suspect).map((p) => p.id); expect(Object.keys(k.proof).sort()).toEqual([...sus].sort()); expect(ceiling(k, k.culprit)).toBe(100); for (const w of sus) if (w !== k.culprit) expect(ceiling(k, w), w).toBeLessThan(65); });
  test('ten questions to begin with: some say nothing new, some are worth hours', () => { expect(k.ask3).toHaveLength(10); const of = (x: string) => k.ask3.filter((q) => q.kind === x); expect(of('same')).toHaveLength(3); expect(of('key')).toHaveLength(3); expect(of('same').every((q) => !q.eff)).toBe(true); expect([...of('key'), ...of('quick')].every((q) => q.eff)).toBe(true); });
  test('nobody is known at the start, and somebody is there to talk to after the hour', () => { let s = fresh(k); const met = () => k.people.filter((p) => p.topics && p.id in s.pe).map((p) => p.id); expect(met()).toEqual([]); expect(s.news).toEqual([]); for (const q of k.ask3.filter((x) => x.kind === 'same')) s = askBrief(k, s, q.id); expect(met()).toEqual([k.meet.pe]); expect(s.news).toEqual(['pe:' + k.meet.pe]); expect(g.peopleAt(k, s, k.startLoc).map((p) => p.id)).toEqual([k.meet.pe]); });
  test('the three best questions help, and don’t win it', () => { const b = new Bot(k, { asks: 'key' }); for (const q of CATS) for (const e of Object.keys(b.s.ev)) place(b.s, [k.culprit], q, 'ev:' + e); expect(strength(k, b.s, k.culprit).total).toBeLessThan(40); for (const q of k.ask3) for (const e of q.eff?.ev ?? []) { const r = k.requests.find((x) => x.eff?.ev?.includes(e)); if (r && e in b.s.ev) expect(g.requestState(k, b.s, r)).toBe('done'); } });
  test('nothing known at the start is already a case', () => { const s = g.newGame(k, { detective: 'X', diff: 'detective', relaxed: false }); for (const w of Object.keys(k.proof)) { for (const q of CATS) for (const e of Object.keys(s.ev)) place(s, [w], q, 'ev:' + e); expect(strength(k, s, w).total).toBeLessThan(20); } });
});
