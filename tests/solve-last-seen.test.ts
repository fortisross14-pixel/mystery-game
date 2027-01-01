import { describe, expect, test } from 'vitest';
import { lastSeen as c } from '../src/cases/last-seen';
import { evaluate, submit } from '../src/engine/evaluate';
import { warrant } from '../src/engine/engine';
import { Bot, argue as arg, dayNo as day } from './bot';
const argue = (b: Bot, who = c.culprit) => arg(c, b, who);
const all = (b: Bot) => [...Object.keys(b.s.ev).map((e) => 'ev:' + e), ...Object.keys(b.s.st).map((e) => 'st:' + e), ...Object.keys(b.s.caps).map((e) => 'cap:' + e)];

/** Three cameras, the laundry bag and the boathouse. */
function cameras() {
  const b = new Bot(c);
  b.act('orsino/dining/book', 'rec'); b.act('orsino/wall/gap', 'exam'); b.act('orsino/kitchen/store', 'exam'); b.act('orsino/kitchen/tickets', 'take'); b.act('orsino/kitchen/keys', 'read'); b.act('orsino/kitchen/laundry', 'open'); b.act('orsino/yard/phone', 'collect');
  b.req('phone_exam'); b.req('store_dna'); b.req('cam_yard'); b.req('phone_records');
  b.view('insidecam'); for (const m of ['elena_leaves', 'scarf_taken']) b.frame(m);
  b.talk('sadie'); b.ask('table'); b.ask('later', 'reassure'); b.ask('picture'); b.bye();
  b.view('parkcam'); b.frame('van_yard'); b.act('orsino/yard/estate', 'mud'); b.req('coupe_reg'); b.until(13); b.req('cam_stop'); b.req('bg_vittorio');
  b.talk('matteo'); b.ask('evening'); b.ask('later'); b.ask('photo'); b.bye(); b.call('bank'); b.until(17); b.req('shirt_exam'); b.req('mud_exam'); b.req('bg_denis'); b.view('stopcam'); for (const m of ['two_figures', 'estate_leaves', 'adam_leaves']) b.frame(m);
  const w = warrant(c, b.s, 'matteo', all(b)); b.s = w.s; expect(w.ok).toBe(true); return b;
}
/** The photograph, the old death, the false confession. No footage at all. */
function paper() {
  const b = new Bot(c);
  b.act('orsino/wall/gap', 'exam'); b.act('orsino/kitchen/keys', 'read'); b.act('orsino/yard/phone', 'collect'); b.act('orsino/kitchen/tickets', 'take');
  b.req('phone_exam'); b.req('bg_vittorio');
  b.talk('hannah'); b.ask('dad', 'clarify'); b.ask('scarf'); b.bye(); b.req('old_case');
  b.talk('sadie'); b.ask('table'); b.ask('later', 'clarify', 'reassure'); b.bye(); b.req('coupe_reg'); b.req('property');
  b.talk('vittorio'); b.ask('evening'); b.ask('car'); b.show('ev:old_file'); expect('vitt_confess' in b.s.st).toBe(true); b.ask('where'); expect(b.show('ev:tickets')).toBe(true); expect('vitt_son' in b.s.st).toBe(true); b.bye();
  b.go('stop'); b.talk('bea'); b.ask('night'); b.ask('lady', 'clarify'); b.bye(); b.go('house'); b.act('house/garage/spares', 'look'); b.until(15); b.req('glass_match'); b.night();
  b.go('creek'); b.act('creek/front/tracks', 'cast'); b.act('creek/front/cottage', 'knock'); b.talk('tull'); b.ask('thursday', 'clarify'); b.ask('since'); b.bye();
  b.act('creek/front/doors', 'force'); b.act('creek/shed/netdoor', 'open'); b.act('creek/shed/car', 'lift'); b.req('elena_talk'); b.until(18); return b;
}
describe('ways to solve it', () => {
  test('through the three cameras', () => { const b = cameras(); b.night(); b.go('creek'); b.act('creek/front/tracks', 'cast'); b.act('creek/shed/netdoor', 'open'); b.act('creek/shed/car', 'lift'); b.req('elena_talk'); b.until(18); const r = argue(b); expect(day(b)).toBeLessThanOrEqual(2); expect(r.outcome, JSON.stringify(r, null, 1)).toBe('full'); expect(r.total).toBeGreaterThan(75); });
  test('through the photograph and a false confession, with no footage and no warrant', () => { const b = paper(), r = argue(b); expect(day(b)).toBeLessThanOrEqual(2); expect(Object.keys(b.s.caps)).toEqual([]); expect('shirt' in b.s.ev).toBe(false); expect(r.outcome, JSON.stringify(r, null, 1)).toBe('full'); });
});
describe('what happens otherwise', () => {
  test('without finding out where she is, it is never the full verdict', () => { const b = cameras(); argue(b); b.s.draft.where = { pick: ['harbour'], ex: [] }; expect(evaluate(c, b.s).outcome).toBe('lesser'); });
  test('a bare name is sent back', () => { const b = new Bot(c); b.s.draft.who = { pick: ['matteo'], ex: [] }; expect(evaluate(c, b.s).outcome).toBe('returned'); });
  test('Vittorio is jailed only by a detective who never checked his confession', () => {
    const b = new Bot(c); b.talk('hannah'); b.ask('dad'); b.bye(); b.talk('sadie'); b.ask('table'); b.bye(); b.req('old_case'); b.req('coupe_reg'); b.until(12);
    b.talk('vittorio'); b.ask('car'); b.show('ev:old_file'); b.bye(); expect(argue(b, 'vittorio').outcome).toBe('wrongful');
    b.act('orsino/kitchen/tickets', 'take'); expect(argue(b, 'vittorio').outcome).toBe('incorrect');
  });
  test.each(['adam', 'paul', 'denis'])('accusing %s collapses', (w) => { const b = cameras(); b.s.pe[w] = 1; const r = argue(b, w); expect(r.outcome).toBe('incorrect'); expect(r.total).toBeLessThan(55); });
  test('handing it over', () => expect(submit(c, new Bot(c).s, true).result!.outcome).toBe('unresolved'));
});
