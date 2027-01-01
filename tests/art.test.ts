import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { CASES } from '../src/cases';
import spots from '../src/cases/second-glass/spots.json';
const S = spots as unknown as Record<string, Record<string, number[]>>, f = (n: string) => existsSync(`public/art/${n}.webp`);
describe.each(CASES)('pictures for $title', (c) => {
  it('every place has its picture, and every thing in it can be tapped', () => { const bad: string[] = []; for (const l of c.locations) for (const v of l.views) { if (!f(v.img)) bad.push('no picture ' + v.img); for (const s of v.spots) if (!S[v.img]?.[s.id]) bad.push(`no hotspot ${v.img}/${s.id}`); } expect(bad).toEqual([]); });
  it('every exhibit, face and slide has its picture', () => { const bad: string[] = []; for (const e of c.evidence) { if (e.img && !f(e.img)) bad.push(e.img); for (const b of e.doc?.body ?? []) if (typeof b === 'object' && 'img' in b && !f(b.img)) bad.push(b.img); } for (const p of c.people) if (!f('p/' + p.portrait)) bad.push(p.portrait); for (const x of [...c.briefing, ...c.resolution]) if (!f(x.img)) bad.push(x.img); expect(bad).toEqual([]); });
  it('every recording has all its film', () => { const bad: string[] = []; for (const x of c.footage) for (const g of x.segs) if (!f(`cctv/${x.id}_${g.id}`)) bad.push(x.id + g.id); expect(bad).toEqual([]); });
});
