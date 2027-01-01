import { expect, test } from 'vitest';
import { secondGlass as c } from '../src/cases/second-glass';
import { Bot } from './bot';
import * as g from '../src/engine/engine';
test('everything in the case can be reached by somebody', () => {
  const ev = new Set<string>(), st = new Set<string>(), loc = new Set<string>(), pe = new Set<string>(), fired = new Set<string>(), tv = new Set<string>(), rq = new Set<string>();
  const run = (order: string[], ap: Parameters<Bot['grill']>[1], skip: (k: string) => boolean) => {
    const b = new Bot(c, { relaxed: true, diff: 'story' });
    for (let day = 0; day < 9; day++) {
      const d0 = g.dayEnd(b.s);
      for (let pass = 0; pass < 2; pass++) for (const l of order) if (l in b.s.places && g.dayEnd(b.s) === d0 && !g.blocked(b.s, 120)) { b.s = g.travel(c, b.s, l); b.sweep(skip); for (const p of g.peopleAt(c, b.s, l)) if (!skip('talk:' + p.id)) b.grill(p.id, ap); b.sweep(skip); }
      if (g.dayEnd(b.s) === d0) b.night();
    }
    Object.keys(b.s.ev).forEach((x) => ev.add(x)); Object.keys(b.s.st).forEach((x) => st.add(x)); Object.keys(b.s.places).forEach((x) => loc.add(x)); Object.keys(b.s.pe).forEach((x) => pe.add(x)); b.s.reqs.forEach((r) => rq.add(r.id)); Object.keys(b.s.cctv).forEach((x) => tv.add(x)); Object.keys(b.s.fired).forEach((x) => fired.add(x));
  };
  const L = c.locations.map((l) => l.id);
  run(L, undefined, () => false); run([...L].reverse(), ['press', 'silence', 'clarify', 'corroborate', 'reassure'], () => false);
  run(['hq', 'pryce', 'office', 'lantern', 'mercer', 'whitlow', 'tom', 'fenner', 'bridge', 'kestrel'], ['silence', 'reassure', 'clarify', 'press', 'corroborate'], (k) => k === 'req:volvo_exam' && false);
  run(['hq', 'mercer', 'whitlow', 'fenner', 'bridge', 'pryce'], undefined, (k) => k === 'talk:claire' || k === 'req:tablet_log' || k === 'call:museum');
  const late = new Bot(c, { relaxed: true }); while (late.s.now < 3 * 1440) late.night(); late.req('volvo_exam'); late.night(); Object.keys(late.s.ev).forEach((x) => ev.add(x));
  expect({ ev: c.evidence.map((x) => x.id).filter((x) => !ev.has(x)), st: c.statements.map((x) => x.id).filter((x) => !st.has(x)), loc: L.filter((x) => !loc.has(x)), pe: c.people.map((x) => x.id).filter((x) => !pe.has(x)), tv: c.footage.map((x) => x.id).filter((x) => !tv.has(x)), rq: c.requests.map((x) => x.id).filter((x) => !rq.has(x)) }).toEqual({ ev: [], st: [], loc: [], pe: [], tv: [], rq: [] });
});
