import { describe, expect, test } from 'vitest';
import { tuesdayGame as c } from '../src/cases/tuesday-game';
import { has } from '../src/engine/engine';
import { consult, place } from '../src/engine/evaluate';
import { Bot, argue, dayNo } from './bot';
/** The camera, the photograph and the papers. */
function quick() {
  const b = new Bot(c); b.req('farrow_pm'); b.act('farrow/game/dec', 'collect'); b.req('port_lab'); b.act('farrow/game/gB', 'collect'); b.act('farrow/game/book', 'read'); b.act('farrow/sitting/letter', 'read'); b.act('farrow/sitting/album', 'look'); b.act('farrow/sitting/photo', 'take'); b.act('farrow/sitting/coats', 'pick'); b.act('farrow/kitchen/box', 'read');
  b.talk('neil'); b.ask('chess'); b.ask('tuesday'); b.bye(); b.req('depot'); b.go('shop'); b.act('shop/shop/cam', 'note'); b.req('garcam'); b.call('society'); b.until(13); b.view('garcam'); b.frame('g_buyer'); return b;
}
describe('ways to solve it', () => {
  test('with the camera, in one day, with time to spare', () => { const b = quick(), r = argue(c, b, 'hugh'); expect(dayNo(b)).toBe(1); expect(b.s.now).toBeLessThan(15 * 60); expect(r.outcome, JSON.stringify(r)).toBe('full'); });
  test('without the camera, by asking everybody everything', () => {
    const b = new Bot(c); b.req('farrow_pm'); b.act('farrow/game/dec', 'collect'); b.req('port_lab'); b.act('farrow/game/gB', 'collect'); b.act('farrow/game/gA', 'collect'); b.act('farrow/game/book', 'read'); b.act('farrow/sitting/letter', 'read'); b.act('farrow/sitting/album', 'look'); b.act('farrow/sitting/photo', 'take'); b.act('farrow/sitting/coats', 'pick'); b.act('farrow/kitchen/box', 'read'); b.talk('neil'); b.ask('chess'); b.bye(); b.req('bg_hugh');
    b.act('shop/shop/shelf', 'take'); b.talk('norah'); b.ask('bait', 'clarify'); b.bye(); b.go('hq'); b.talk('hugh'); b.ask('port'); b.ask('shop'); b.show('ev:letter'); b.bye(); b.call('society'); b.until(16); const r = argue(c, b, 'hugh'); expect(Object.keys(b.s.caps)).toEqual([]); expect(r.outcome, JSON.stringify(r)).toBe('full'); });
});
describe('what happens otherwise', () => {
  test('only looking round the house isn’t enough', () => { const b = new Bot(c); for (const [p, a] of [['sitting/letter', 'read'], ['sitting/album', 'look'], ['sitting/photo', 'take'], ['sitting/coats', 'pick'], ['game/book', 'read'], ['game/gB', 'collect'], ['game/dec', 'collect'], ['kitchen/box', 'read']]) b.act('farrow/' + p, a); const r = argue(c, b, 'hugh'); expect(r.strength).toBeLessThan(80); expect(r.outcome).not.toBe('full'); });
  test('the nephew can be jailed by somebody who never checked', () => { const b = new Bot(c); b.act('farrow/kitchen/bin', 'search'); b.act('farrow/sitting/coats', 'pick'); b.req('farrow_pm'); b.talk('neil'); b.ask('morning'); b.ask('money'); b.bye(); b.until(12); expect(argue(c, b, 'neil').outcome).toBe('wrongful'); b.req('depot'); b.until(14); expect(argue(c, b, 'neil').outcome).toBe('incorrect'); });
});
test('the lessons come one at a time and all of them finish', () => {
  const b = new Bot(c), on = () => c.coach!.find((x) => has(c, b.s, [x.cond ?? []]) && !has(c, b.s, [x.until]))?.id; expect(on()).toBe('look');
  b.act('farrow/sitting/photo', 'take'); expect(on()).toBe('table'); b.act('farrow/game/dec', 'collect'); expect(on()).toBe('lab'); b.req('port_lab'); expect(on()).toBe('more');
  for (const [p, a] of [['sitting/letter', 'read'], ['sitting/album', 'look'], ['sitting/coats', 'pick'], ['game/book', 'read']]) b.act('farrow/' + p, a); expect(on()).toBe('talk'); b.talk('neil'); b.ask('chess'); b.bye(); expect(on()).toBe('board');
  place(b.s, ['hugh', 'neil'], 'means', 'ev:receipt'); expect(on()).toBe('shop'); b.act('shop/shop/cam', 'note'); expect(on()).toBe('rec'); b.req('garcam'); expect(on()).toBe('wait'); b.until(13); expect(on()).toBe('watch'); b.view('garcam'); b.frame('g_buyer'); expect(on()).toBe('ask'); b.s = consult(c, b.s, 'hugh'); expect(on()).toBe('charge');
});
