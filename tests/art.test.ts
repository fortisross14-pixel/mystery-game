import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { CASES } from '../src/cases';
import { COLOUR, HAIR, HELPHAIR, RACE, helpPic, lookPic } from '../src/engine/career';
const f = (n: string) => existsSync(`public/art/${n}.webp`);
it('cases do not share names for people or recordings', () => { const all = CASES.flatMap((c) => [...c.people.filter((p) => p.id !== 'iris' && p.id !== 'cho').map((p) => 'p/' + p.portrait), ...c.footage.map((x) => 'cctv/' + x.id)]); expect(new Set(all).size).toBe(all.length); expect(new Set(CASES.map((c) => c.id)).size).toBe(CASES.length); });
it('every look your detective can have has its picture, and so do both helpers', () => { const bad: string[] = []; for (const sex of ['m', 'f'] as const) for (const who of ['1', '2'] as const) for (const [hair] of HAIR[sex]) for (const [col] of COLOUR) for (const hat of [true, false]) for (const specs of [true, false]) { const p = lookPic({ sex, who, hair, col, hat, specs }); if (!f(p)) bad.push(p); } for (const sex of ['m', 'f'] as const) for (const [race] of RACE) for (const [hair] of HELPHAIR[sex]) for (const [col] of COLOUR) for (const specs of [true, false]) { const p = 'p/' + helpPic(sex, { race, hair, col, specs }); if (!f(p)) bad.push(p); } expect(bad).toEqual([]); });
describe.each(CASES)('pictures for $title', (c) => {
  const S = c.spots; it('has a cover', () => expect(f(c.cover)).toBe(true));
  it('every place has its picture, and every thing in it can be tapped', () => { const bad: string[] = []; for (const l of c.locations) for (const v of l.views) { if (!f(v.img)) bad.push('no picture ' + v.img); for (const s of v.spots) if (!S[v.img]?.[s.id]) bad.push(`no hotspot ${v.img}/${s.id}`); } expect(bad).toEqual([]); });
  it('every exhibit, face and slide has its picture', () => { const bad: string[] = []; for (const e of c.evidence) { if (e.img && !f(e.img)) bad.push(e.img); for (const b of e.doc?.body ?? []) if (typeof b === 'object' && 'img' in b && !f(b.img)) bad.push(b.img); } for (const p of c.people) if (!f('p/' + p.portrait)) bad.push(p.portrait); for (const x of [...c.briefing, ...c.resolution]) if (!f(x.img)) bad.push(x.img); expect(bad).toEqual([]); });
  it('every recording has all its film', () => { const bad: string[] = []; for (const x of c.footage) for (const g of x.segs) if (!f(`cctv/${x.id}_${g.id}`)) bad.push(x.id + g.id); expect(bad).toEqual([]); });
});
