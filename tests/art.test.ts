import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { CASES } from '../src/cases';
import { DFACES } from '../src/ui/art';
const f = (n: string) => existsSync(`public/art/${n}.webp`);
it('cases do not share names for people or recordings', () => { const all = CASES.flatMap((c) => [...c.people.filter((p) => p.id !== 'iris' && p.id !== 'cho').map((p) => 'p/' + p.portrait), ...c.footage.map((x) => 'cctv/' + x.id)]); expect(new Set(all).size).toBe(all.length); expect(new Set(CASES.map((c) => c.id)).size).toBe(CASES.length); expect(DFACES.filter((x) => !f('d/' + x))).toEqual([]); });
describe.each(CASES)('pictures for $title', (c) => {
  const S = c.spots; it('has a cover', () => expect(f(c.cover)).toBe(true));
  it('every place has its picture, and every thing in it can be tapped', () => { const bad: string[] = []; for (const l of c.locations) for (const v of l.views) { if (!f(v.img)) bad.push('no picture ' + v.img); for (const s of v.spots) if (!S[v.img]?.[s.id]) bad.push(`no hotspot ${v.img}/${s.id}`); } expect(bad).toEqual([]); });
  it('every exhibit, face and slide has its picture', () => { const bad: string[] = []; for (const e of c.evidence) { if (e.img && !f(e.img)) bad.push(e.img); for (const b of e.doc?.body ?? []) if (typeof b === 'object' && 'img' in b && !f(b.img)) bad.push(b.img); } for (const p of c.people) if (!f('p/' + p.portrait)) bad.push(p.portrait); for (const x of [...c.briefing, ...c.resolution]) if (!f(x.img)) bad.push(x.img); expect(bad).toEqual([]); });
  it('every recording has all its film', () => { const bad: string[] = []; for (const x of c.footage) for (const g of x.segs) if (!f(`cctv/${x.id}_${g.id}`)) bad.push(x.id + g.id); expect(bad).toEqual([]); });
});
