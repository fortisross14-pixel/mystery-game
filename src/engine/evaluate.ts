import type { CaseFile, Claim, Key, Result, State } from './types';
import { bump, clone, groundsOf, has, idx } from './engine';

/** The claims the player has to answer, given whom they accuse and what they know. */
export function claimsFor(c: CaseFile, s: State, accused: string): Claim[] {
  return c.claims.filter((q) => q.kind !== 'rebut' || (q.about !== accused && q.about! in s.pe));
}
export const optionsFor = (c: CaseFile, s: State, q: Claim) => (q.options ?? []).filter((o) => has(c, s, o.cond));
const family = (c: CaseFile, s: State, k: Key) => k.startsWith('ev:') ? idx(c).ev.get(k.slice(3))?.cat + '/' + idx(c).ev.get(k.slice(3))?.source : k.startsWith('st:') ? 'st/' + idx(c).st.get(k.slice(3))?.who : 'cap/' + s.caps[k.slice(4)]?.src;

/** How far the attached exhibits carry a claim, 0..1. Two exhibits from one source count for less than two from different ones. */
export function supportOf(c: CaseFile, s: State, keys: Key[], w: Record<string, number> | undefined, enough: number): number {
  if (!w) return 0;
  const seen = new Map<string, number>(), used = new Set<string>(); let n = 0;
  const best = keys.map((k) => { const g = groundsOf(s, k).filter((x) => x in w).sort((a, b) => w[b] - w[a])[0]; return { k, g, v: g ? w[g] : 0 }; }).sort((a, b) => b.v - a.v);
  for (const { k, g, v } of best) {
    if (!g || used.has(g)) continue; used.add(g);
    const f = family(c, s, k), i = seen.get(f) ?? 0; seen.set(f, i + 1); n += v < 0 ? v : i ? v / 2 : v;
  }
  return Math.max(0, Math.min(1, n / enough));
}
export function correctness(c: CaseFile, s: State, q: Claim, pick: string[]): number {
  if (q.kind === 'one' || q.kind === 'person') return q.right.includes(pick[0]) ? 1 : q.part?.[pick[0]] ?? 0;
  const open = new Set(optionsFor(c, s, q).map((o) => o.id));
  if (q.kind === 'many') {
    const right = q.right.filter((r) => open.has(r)); if (!right.length) return 0;
    const good = pick.filter((p) => right.includes(p)).length, bad = pick.length - good;
    return Math.max(0, (good - bad * .75) / right.length);
  }
  if (q.kind === 'order') {
    const right = q.right.filter((r) => open.has(r)), got = pick.filter((p) => open.has(p)); let ok = 0, all = 0;
    for (let i = 0; i < right.length; i++) for (let j = i + 1; j < right.length; j++) { all++; const a = got.indexOf(right[i]), b = got.indexOf(right[j]); if (a >= 0 && b >= 0 && a < b) ok++; }
    return all ? Math.max(0, (ok / all - .5) * 2) * Math.min(1, right.length / q.right.length + .3) : 0;
  }
  return 0;
}

export function evaluate(c: CaseFile, s: State, surrendered = false): Result {
  const who = c.claims.find((q) => q.kind === 'person')!, d = (id: string) => s.draft[id] ?? { pick: [], ex: [] };
  const accused = surrendered ? '' : d(who.id).pick[0] ?? '', right = accused === c.culprit;
  const qs = claimsFor(c, s, accused);
  const rows = qs.map((q) => {
    const { pick, ex } = d(q.id), partial = q.kind === 'rebut' ? 0 : correctness(c, s, q, pick);
    const w = q.kind === 'person' ? q.against?.[accused] : q.support;
    const sup = q.enough ? supportOf(c, s, ex, w, q.enough) * (q.kind === 'person' || q.kind === 'rebut' ? 1 : partial >= .5 ? 1 : 0) : 0;
    return { id: q.id, q: q.q, yours: pick.map((p) => q.options?.find((o) => o.id === p)?.text ?? idx(c).pe.get(p)?.name ?? p).join(q.kind === 'order' ? ' → ' : '; '), right: q.kind === 'rebut' ? sup >= .99 : partial >= .99, partial, support: sup };
  });
  const row = (id: string) => rows.find((r) => r.id === id);
  const facts = qs.filter((q) => q.kind !== 'person' && q.kind !== 'rebut'), pts = facts.reduce((n, q) => n + q.points, 0);
  const factual = facts.reduce((n, q) => n + q.points * row(q.id)!.partial, 0) / (pts || 1);
  const main = row(who.id)?.support ?? 0, avg = (xs: Claim[]) => (xs.length ? xs.reduce((n, q) => n + row(q.id)!.support, 0) / xs.length : 0);
  const reb = avg(qs.filter((q) => q.kind === 'rebut')), other = avg(facts.filter((q) => q.enough));
  const strength = main * .5 + other * .25 + reb * .25;
  const outcome = surrendered || !accused ? 'unresolved' : c.judge({ accused, score: (id) => row(id)?.partial ?? 0, support: (id) => row(id)?.support ?? 0, strength, factual, has: (q) => has(c, s, q) });
  const found = c.missed.filter((m) => has(c, s, m.key)).length, r = Math.round;
  let eff = 10; const ew: string[] = [];
  if (s.extended) { eff -= 4; ew.push('You needed an extension.'); }
  if (s.overtime > 120) { eff -= 2; ew.push('A good deal of overtime.'); }
  if (s.overtime > 420) { eff -= 2; ew.push('The overtime bill has been noticed.'); }
  if (surrendered) { eff = 0; ew.push('The case was handed over.'); }
  const parts = [
    { name: 'Identification', got: right ? 25 : 0, of: 25, why: right ? 'You named the person responsible.' : accused ? `${idx(c).pe.get(accused)?.name} did not do this.` : 'Nobody was named.' },
    { name: 'Reconstruction', got: r(20 * factual), of: 20, why: !accused ? 'You gave no account of that night.' : factual > .85 ? 'Your account matches what happened almost exactly.' : factual > .5 ? 'You had the shape of it, with some pieces wrong or missing.' : 'Your account of that night was a long way from the truth.' },
    { name: 'Strength of evidence', got: r(25 * strength * (right ? 1 : .25)), of: 25, why: !accused ? 'Nothing was put in front of a court.' : !right ? 'However strong it looked, it pointed the wrong way.' : main < .5 ? 'Too little of it put this person in that room.' : reb < .5 ? 'Strong, but you left the defence other people to point at.' : strength > .8 ? 'Independent sources, all agreeing. There was nowhere to go.' : 'Enough to stand up, with some gaps.' },
    { name: 'Completeness', got: r(15 * found / (c.missed.length || 1)), of: 15, why: `You found ${found} of the ${c.missed.length} things that mattered most.` },
    { name: 'Use of resources', got: Math.max(0, eff), of: 10, why: ew.join(' ') || 'Done within the time and the staff you were given.' },
    { name: 'Independence', got: surrendered ? 0 : Math.max(0, 5 - s.hints), of: 5, why: surrendered ? 'Somebody else will finish it.' : s.hints ? 'You asked Iris for a steer.' : 'You did this without asking for a hint.' },
  ];
  return { accused, outcome, strength, total: parts.reduce((n, p) => n + p.got, 0), parts, claims: rows, at: s.now };
}
export function submit(c: CaseFile, s0: State, surrendered = false): State { const s = clone(s0); s.result = evaluate(c, s, surrendered); s.talking = undefined; return bump(s); }
/** The prosecutor sent it back and there is still time. */
export function reopen(s0: State): State { const s = clone(s0); s.result = undefined; s.fl.returned = s.now; return bump(s); }
