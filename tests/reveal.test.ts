import { describe, expect, it } from 'vitest';
import { CASES } from '../src/cases';
import { idx, newGame } from '../src/engine/engine';
import { look } from '../src/ui/keys';

/** Everything that can turn up has to have a name to be shown by. */
describe.each(CASES.map((c) => [c.title, c] as const))('%s: what turns up can be shown', (_, c) => {
  it('has a name for every clue, place and recording', () => {
    const s = newGame(c, { detective: 'X', diff: 'detective', relaxed: false }), I = idx(c);
    for (const e of c.evidence) expect(look(c, s, 'ev:' + e.id).name, e.id).toBeTruthy();
    for (const l of c.locations) expect(look(c, s, 'loc:' + l.id).name, l.id).toBeTruthy();
    for (const f of c.footage) expect(I.cctv.get(f.id)!.name && I.cctv.get(f.id)!.place, f.id).toBeTruthy();
    for (const p of c.people.filter((x) => x.topics)) expect(p.name && p.role && p.portrait, p.id).toBeTruthy();
  });
});
