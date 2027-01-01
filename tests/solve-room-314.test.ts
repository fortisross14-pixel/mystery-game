import { describe, expect, test } from 'vitest';
import { room314 as c } from '../src/cases/room-314';
import { evaluate, submit } from '../src/engine/evaluate';
import { warrant } from '../src/engine/engine';
import { Bot, argue as arg, dayNo as day } from './bot';
const argue = (b: Bot, who = c.culprit) => arg(c, b, who);
const all = (b: Bot) => [...Object.keys(b.s.ev).map((e) => 'ev:' + e), ...Object.keys(b.s.st).map((e) => 'st:' + e), ...Object.keys(b.s.caps).map((e) => 'cap:' + e)];

/** The locks, the film and the laundry: things, and hardly any talking. */
function things() {
  const b = new Bot(c);
  b.req('doorlog'); b.req('switchboard'); b.act('alder/room/clock', 'collect'); b.req('clock_exam'); b.act('alder/bath/mirror', 'note'); b.act('alder/desk/pc', 'read'); b.act('alder/desk/book', 'read'); b.act('alder/desk/pigeon', 'slip'); b.act('alder/desk/poster', 'small'); b.act('alder/corridor/chute', 'exam');
  b.act('laundry/laundry/bin', 'search'); b.act('laundry/laundry/sheet', 'take'); b.req('card_exam'); b.act('hall/hall/bcam', 'take'); b.act('hall/hall/board1', 'record'); b.act('hall/hall/seats', 'exam'); b.view('hallcam'); for (const m of ['graham_seat', 'graham_leaves', 'seat_empty', 'graham_back']) b.frame(m);
  b.act('r402/room/notes', 'tablet'); b.req('bg_graham');
  const w = warrant(c, b.s, 'graham', all(b)); b.s = w.s; expect(w.ok).toBe(true); b.until(15); b.act('r207/room/jumper', 'seize'); b.act('r207/room/case', 'open'); b.act('r207/room/laptop', 'read'); b.req('jumper_exam'); b.until(18); b.night(); return b;
}
/** People only: no film, no warrant, and the linen has been washed. */
function people() {
  const b = new Bot(c);
  b.talk('oskar'); b.ask('rooms'); b.ask('calls'); b.ask('marisol'); b.bye(); b.req('doorlog'); b.req('switchboard'); b.act('alder/room/clock', 'collect'); b.req('clock_exam');
  b.go('laundry'); b.act('laundry/laundry/sheet', 'take'); b.talk('marisol'); b.ask('card', 'reassure'); b.ask('evening', 'clarify'); b.bye();
  b.go('r402'); b.talk('ines'); b.ask('room'); b.ask('game'); b.ask('theo'); b.bye(); b.go('hall'); b.talk('helene'); b.ask('complaint', 'reassure'); b.ask('night', 'clarify'); b.ask('game'); b.bye(); b.req('bg_marisol');
  b.go('alder'); b.talk('theo'); b.ask('game', 'reassure'); expect(b.show('ev:gamelog')).toBe(true); b.ask('dad', 'reassure'); expect('theo_empty' in b.s.st).toBe(true); expect('theo_let' in b.s.fl).toBe(true); b.bye();
  b.act('r207/room/jumper', 'seize'); b.act('r207/room/laptop', 'read'); b.req('jumper_exam'); b.night(); b.until(12); return b;
}
describe('ways to solve it', () => {
  test('through the locks, the film and the laundry, without a single interview', () => { const b = things(), r = argue(b); expect(day(b)).toBeLessThanOrEqual(2); expect(Object.keys(b.s.iv)).toEqual([]); expect(r.outcome, JSON.stringify(r, null, 1)).toBe('full'); expect(r.total).toBeGreaterThan(75); });
  test('through the people, with no film and no warrant', () => { const b = people(), r = argue(b); expect(day(b)).toBeLessThanOrEqual(2); expect(Object.keys(b.s.caps)).toEqual([]); expect('warrant_graham' in b.s.fl).toBe(false); expect(r.outcome, JSON.stringify(r, null, 1)).toBe('full'); });
});
describe('what happens otherwise', () => {
  test('if the film still seems to clear him, it is not murder', () => { const b = things(); argue(b); b.s.draft.film = { pick: ['clears'], ex: [] }; expect(evaluate(c, b.s).outcome).toBe('lesser'); });
  test('a bare name is sent back', () => { const b = new Bot(c); b.s.draft.who = { pick: ['graham'], ex: [] }; expect(evaluate(c, b.s).outcome).toBe('returned'); });
  test('Marisol is jailed only by a detective who never checked when she went home', () => {
    const b = new Bot(c); b.req('doorlog'); b.until(11); b.go('laundry'); b.act('laundry/laundry/bin', 'search'); b.talk('marisol'); b.ask('card'); b.bye(); expect(argue(b, 'marisol').outcome).toBe('wrongful');
    b.act('laundry/laundry/sheet', 'take'); expect(argue(b, 'marisol').outcome).toBe('incorrect');
  });
  test.each(['celia', 'dominic'])('accusing %s collapses', (w) => { const b = things(); b.s.pe[w] = 1; const r = argue(b, w); expect(r.outcome).toBe('incorrect'); expect(r.total).toBeLessThan(55); });
  test('the card can still be found after the wash, but it has nothing left to say', () => { const b = new Bot(c); b.act('alder/corridor/chute', 'exam'); b.until(18); b.act('laundry/laundry/machines', 'filter'); expect('passcard' in b.s.ev).toBe(true); expect(() => b.req('card_exam')).toThrow(); });
  test('handing it over', () => expect(submit(c, new Bot(c).s, true).result!.outcome).toBe('unresolved'));
});
