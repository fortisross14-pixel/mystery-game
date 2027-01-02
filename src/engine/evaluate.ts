import type { CaseFile, Cat, Cond, Key, Result, State } from './types';
import { advance, apply, helper, bump, clone, groundsOf, has, idx, settle } from './engine';

/** The board decides the case. Every clue has a hidden weight towards a suspect's motive, means or opportunity. */
export const CATS: Cat[] = ['motive', 'means', 'opportunity'];
export const CATN: Record<Cat, string> = { motive: 'Motive', means: 'Means', opportunity: 'Opportunity' };
export const TOP = 95, FAIR = 80, THIN = 65;
/** What one thing that proves nothing costs the column it's in. */
const JUNK = 3;

/** 'ev:a 30 st:b 12' → { 'ev:a': 30, 'st:b': 12 } */
export function pts(t: string): Record<string, number> {
  const x = t.trim().split(/\s+/), o: Record<string, number> = {};
  for (let i = 0; i < x.length; i += 2) { if (!/^(ev|st|mk):\w+$/.test(x[i]) || !Number.isFinite(+x[i + 1]) || x[i] in o) throw new Error('bad weight ' + x[i]); o[x[i]] = +x[i + 1]; }
  return o;
}
export const filed = (s: State, who: string, cat: Cat): Key[] => s.files[who]?.[cat] ?? [];

/** One column, 0 to 100, and how many things in it prove nothing about this person. */
export function column(c: CaseFile, s: State, who: string, cat: Cat): { got: number; odd: number } {
  const p = c.proof[who] ?? {}, w = p[cat] ?? {}, used = new Set<string>(); let n = 0, odd = 0;
  for (const k of filed(s, who, cat)) {
    const gs = groundsOf(s, k), mine = gs.filter((g) => g in w);
    if (mine.length) { for (const g of mine) if (!used.has(g)) { used.add(g); n += w[g]; } }
    else if (!gs.some((g) => CATS.some((q) => p[q]?.[g] !== undefined))) odd++; // belongs in another column: no help, no harm
  }
  return { got: Math.max(0, Math.min(100, Math.round(n - odd * JUNK))), odd };
}
export function strength(c: CaseFile, s: State, who: string): { cats: Record<Cat, number>; odd: Record<Cat, number>; total: number } {
  const x = CATS.map((k) => column(c, s, who, k)), by = (f: (i: number) => number) => Object.fromEntries(CATS.map((k, i) => [k, f(i)])) as Record<Cat, number>;
  return { cats: by((i) => x[i].got), odd: by((i) => x[i].odd), total: Math.floor(x.reduce((n, y) => n + y.got, 0) / 3) };
}
/** The chance that a court convicts the right person on a case this strong. */
export const chance = (p: number) => (p >= TOP ? 1 : p >= FAIR ? .5 + (.4 * (p - FAIR)) / (TOP - FAIR) : p >= THIN ? .08 + (.27 * (p - THIN)) / (FAIR - THIN) : 0);
/** One roll per game, fixed when it starts: sending the same file twice gives the same verdict, and a stronger file never does worse. */
export function luck(s: State): number { let h = s.created % 2147483647 || 1; for (let i = 0; i < 4; i++) h = (h * 48271) % 2147483647; return h / 2147483647; }

const word = (n: number, odd: number) => (n >= 100 ? 'Locked.' : n >= 90 ? 'Very nearly all of it.' : n >= 70 ? 'Strong, with something missing.' : n >= 40 ? 'Half a case.' : n > 0 ? 'Very thin.' : 'Nothing that counts.') + (odd ? ` ${odd === 1 ? 'One thing' : odd + ' things'} in here proved nothing.` : '');
export function evaluate(c: CaseFile, s: State, surrendered = false): Result {
  const accused = surrendered ? '' : s.draft.who?.pick[0] ?? '', right = accused === c.culprit, x = accused ? strength(c, s, accused) : null, p = x?.total ?? 0;
  const outcome = !accused ? 'unresolved' : !right ? (c.wrongful?.some((w) => w.who === accused && p >= 12 && !has(c, s, [w.unless])) ? 'wrongful' : 'incorrect') : p >= TOP ? 'full' : luck(s) < chance(p) ? 'lesser' : 'insufficient';
  const parts = x ? CATS.map((k) => ({ name: CATN[k], got: x.cats[k], of: 100, why: word(x.cats[k], x.odd[k]) })) : [];
  return { accused, outcome, strength: p, total: outcome === 'full' || outcome === 'lesser' ? p : 0, cats: x?.cats, parts, claims: [], at: s.now };
}
export function submit(c: CaseFile, s0: State, surrendered = false): State { const s = clone(s0); s.result = evaluate(c, s, surrendered); s.talking = undefined; return bump(s); }
/** Older games could be sent back by the prosecutor. */
export function reopen(s0: State): State { const s = clone(s0); s.result = undefined; s.fl.returned = s.now; return bump(s); }

// ---------------------------------------------------------------- your helper
export const ASK_MIN = 10;
/** What your helper thinks: a range, never the number, and never whether it's the right person. */
export function opinion(c: CaseFile, s: State, who: string): string[] {
  const x = strength(c, s, who), p = x.total, n = idx(c).pe.get(who)!.name.split(' ')[0];
  const a = p >= TOP ? `That’s over ${TOP}%. I can’t find a hole in it.` : p >= FAIR ? `I believe we’re over ${FAIR}% on ${n}. We could win that. I wouldn’t call it safe.` : p >= THIN ? `Over ${THIN}%, but I believe we’re under ${FAIR}. Most juries would let ${n} go.` : p >= 45 ? `I’d say we’re over 45% on ${n}, and under ${THIN}. Under ${THIN}, we lose.` : p >= 20 ? `We’re under 45% on ${n}. It’s a start.` : `Under 20%. At the moment ${n} is a name on a board.`;
  const out = [a]; if (s.diff === 'veteran') return out;
  const lock = CATS.filter((k) => x.cats[k] >= 100), low = CATS.filter((k) => x.cats[k] < 100).sort((i, j) => x.cats[i] - x.cats[j])[0], odd = CATS.find((k) => x.odd[k] > 0);
  if (lock.length) out.push(lock.length === 3 ? 'Motive, means and opportunity. All three are locked.' : `${lock.map((k) => CATN[k]).join(' and ')}: locked. We don’t need more there.`);
  if (low && p < TOP) out.push(x.cats[low] === 0 ? `There’s nothing under ${CATN[low].toLowerCase()} that would stand up.` : `${CATN[low]} is what worries me most.`);
  if (odd) out.push(`Something under ${CATN[odd].toLowerCase()} isn’t helping. I’d take it down.`);
  return out;
}
export function consult(c: CaseFile, s0: State, who: string): State {
  const s = clone(s0); advance(c, s, ASK_MIN, 'desk'); const x = strength(c, s, who);
  s.view = { who, at: s.now, text: opinion(c, s, who) }; s.locks = { ...s.locks, [who]: CATS.filter((k) => x.cats[k] >= 100) }; s.fl.consulted ??= s.now; settle(c, s); return bump(s);
}
/** A stamp stays while the column still holds. */
export const locked = (c: CaseFile, s: State, who: string, cat: Cat) => !!s.locks?.[who]?.includes(cat) && column(c, s, who, cat).got >= 100;

/** The first hour: time for three questions out of ten, twenty minutes each. */
export const BRIEF_MIN = 20, BRIEF_MAX = 3;
export const briefing = (_: CaseFile, s: State) => !!s.brief && s.brief.length < BRIEF_MAX;
export function askBrief(c: CaseFile, s0: State, id: string): State {
  const q = c.ask3.find((x) => x.id === id); if (!q || !briefing(c, s0) || s0.brief!.includes(id)) return s0;
  const s = clone(s0); advance(c, s, BRIEF_MIN, 'desk'); s.brief!.push(id); apply(c, s, q.eff, helper(c));
  if (!briefing(c, s)) { s.fl.briefed = s.now; apply(c, s, { pe: [c.meet.pe] }, helper(c)); } settle(c, s); return bump(s);
}

/** Put something on the board: for one suspect or for all of them, in one column at a time. */
export function place(s: State, whos: string[], cat: Cat, k: Key) { for (const w of whos) { const f = (s.files[w] ??= {}); if (!(f[cat] ??= []).includes(k)) f[cat].push(k); } }
export function unplace(s: State, who: string, cat: Cat, k: Key) { const f = s.files[who]; if (f?.[cat]) f[cat] = f[cat].filter((x) => x !== k); }
export type { Cond };
