import { describe, expect, it } from 'vitest';
import { COOL, addressed, close, knows, library, newDetective, newProfile, tell, type Closed, type Profile } from '../src/engine/career';
import { newGame } from '../src/engine/engine';
import { submit } from '../src/engine/evaluate';
import { CASES, FIRST } from '../src/cases';
import { secondGlass } from '../src/cases/second-glass';
let n = 0; const shut = (p: Profile, id: string, outcome = 'incorrect'): Profile => ({ ...p, closed: [{ caseId: id, game: 'g' + n++, outcome, total: 40, title: '', when: n, outcomeTitle: '', diff: '', head: '', sub: '', accused: '' } as Closed, ...p.closed] });
const st = (p: Profile, ids = ['a', 'b', 'c', 'd']) => library(p, ids).map((x) => x.state + (x.left || '')).join(' ');
describe('the library of cases', () => {
  it('a missed case reopens after attempts on others', () => { let p = shut(newProfile(), 'a'); expect(COOL).toBe(2); expect(st(p)).toBe('cold2 new new new'); p = shut(p, 'b', 'full'); expect(st(p)).toBe('cold1 solved new new'); p = shut(p, 'c'); expect(st(p)).toBe('ready solved cold2 new'); p = shut(p, 'a'); expect(st(p)).toBe('cold2 solved cold1 new'); });
  it('never leaves you with nothing to play', () => { expect(st(shut(newProfile(), 'a'), ['a'])).toBe('ready'); expect(st(shut(shut(newProfile(), 'a'), 'b'), ['a', 'b'])).toBe('ready ready'); expect(st(shut(shut(newProfile(), 'a'), 'b'), ['a', 'b', 'c'])).toBe('cold1 cold2 new'); });
  it('the first case has to be finished before the others open', () => {
    const f = (p: Profile) => library(p, ['a', 'b', 'c'], 'a').map((x) => x.state).join(' ');
    expect(f(newProfile())).toBe('new locked locked'); expect(f(shut(newProfile(), 'a'))).toBe('cold new new'); expect(f(shut(newProfile(), 'a', 'full'))).toBe('solved new new');
    expect(f(shut(newProfile(), 'b'))).toBe('new locked locked'); expect(f(shut(newProfile(), 'b', 'full'))).toBe('new solved locked'); expect(f(tell(newProfile(), 'a'))).toBe('told new new');
    expect(CASES[0]).toBe(FIRST);
  });
  it('once you know the truth, nothing more goes on the record', () => { const c = secondGlass, g = submit(c, newGame(c, { detective: 'X', diff: 'detective', relaxed: false }), true); let p = close(newProfile(), c, g, 'one'); expect(p.closed).toHaveLength(1); expect(knows(p, c.id)).toBe(false); expect(close(p, c, g, 'two').closed).toHaveLength(2); p = tell(p, c.id); expect(knows(p, c.id)).toBe(true); expect(close(p, c, g, 'two').closed).toHaveLength(1); expect(library(p, [c.id])[0].state).toBe('told'); });
  it('people call you what you asked', () => { const p = (addr: string) => ({ ...newProfile(), name: 'Ana Ruiz', det: { ...newDetective(), addr } }); const t = 'Detective. Mind the step, Detective. A detective novel.'; expect(addressed(p('Detective'), t)).toBe(t); expect(addressed(p('Sir'), t)).toBe('Sir. Mind the step, sir. A detective novel.'); expect(addressed(p('Ma’am'), t)).toBe('Ma’am. Mind the step, ma’am. A detective novel.'); expect(addressed(p('+'), t)).toBe('Detective Ruiz. Mind the step, Detective Ruiz. A detective novel.'); });
});
