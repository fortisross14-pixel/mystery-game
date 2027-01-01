import { describe, expect, test } from 'vitest';
import { secondGlass as c } from '../src/cases/second-glass';
import { claimsFor, evaluate, optionsFor, submit } from '../src/engine/evaluate';
import { has, groundsOf, warrant } from '../src/engine/engine';
import { Bot } from './bot';

/** Answer truthfully and attach the strongest exhibits actually held. */
function argue(b: Bot, accused = c.culprit) {
  const keys = [...Object.keys(b.s.ev).map((e) => 'ev:' + e), ...Object.keys(b.s.st).map((e) => 'st:' + e), ...Object.keys(b.s.caps).map((e) => 'cap:' + e)];
  b.s.draft.who = { pick: [accused], ex: [] };
  for (const q of claimsFor(c, b.s, accused)) {
    const w = (q.kind === 'person' ? q.against?.[accused] : q.support) ?? {}, v = (k: string) => Math.max(0, ...groundsOf(b.s, k).map((g) => w[g] ?? 0)), open = optionsFor(c, b.s, q).map((o) => o.id), seen = new Set<string>();
    const ex = keys.filter((k) => v(k) > 0).sort((x, y) => v(y) - v(x)).filter((k) => { const g = groundsOf(b.s, k).join(); if (seen.has(g)) return false; seen.add(g); return true; }).slice(0, q.exhibits ?? 0);
    b.s.draft[q.id] = { pick: q.kind === 'person' ? [accused] : q.right.filter((r) => open.includes(r)), ex };
  }
  return evaluate(c, b.s);
}
const day = (b: Bot) => Math.floor(b.s.now / 1440) + 1;

function cameras() {
  const b = new Bot(c);
  b.act('mercer/living/body', 'exam'); b.act('mercer/living/blood', 'swab'); b.act('mercer/table/glassB', 'collect'); b.act('mercer/table/bottle', 'collect'); b.act('mercer/shelf/gap', 'exam'); b.act('mercer/shelf/award', 'take'); b.act('mercer/bedroom/clock', 'photo'); b.act('mercer/bedroom/diary', 'take');
  b.req('glassB_dna'); b.req('autopsy1'); b.req('phone_records');
  b.go('whitlow'); b.talk('agnes'); b.ask('car', 'clarify', 'corroborate'); b.ask('earlier'); b.bye();
  b.talk('claire'); b.ask('morning', 'reassure'); b.ask('night'); b.ask('coat', 'clarify'); b.ask('car', 'clarify'); expect(b.show('ev:clock')).toBe(true); b.bye();
  b.view('doorbell'); for (const m of ['marcus_visit', 'volvo_arrive', 'volvo_leave', 'patrol', 'coat_figure']) b.frame(m);
  b.go('bridge'); b.act('bridge/span/tcam', 'note'); b.act('bridge/span/parapet', 'exam'); b.req('cam_bridge');
  b.go('fenner'); b.act('fenner/fore/bin', 'search'); b.until(14); b.talk('dev'); b.ask('monday', 'clarify', 'corroborate'); b.bye(); b.view('forecourt'); b.view('shopcam'); for (const m of ['volvo_fuel', 'bin_drop', 'height', 'counter']) b.frame(m);
  b.night();
  b.call('museum'); b.req('gloves_dna'); b.req('phone_exam'); b.view('bridgecam'); for (const m of ['plate', 'bridge_stop']) b.frame(m); b.req('dive');
  b.until(11); b.go('lantern'); b.talk('leo'); b.ask('marcus', 'corroborate', 'clarify'); b.bye(); if ('barcam' in b.s.cctv) { b.view('barcam'); b.frame('marcus_bar'); }
  b.go('office'); b.talk('nina'); b.ask('worry', 'reassure', 'silence'); b.ask('fault', 'clarify'); b.ask('row', 'clarify', 'corroborate', 'reassure'); b.bye(); b.act('office/accounts/folder', 'find');
  b.night();
  b.req('calder_register'); b.go('pryce'); b.talk('jo'); b.ask('night', 'silence'); b.ask('calls'); b.ask('car'); b.show('ev:phone_records'); b.bye(); b.until(13); b.req('jo_dna');
  b.talk('claire'); b.ask('noglass'); b.ask('after', 'reassure', 'silence'); b.show('ev:phone_records'); b.bye(); b.req('award_trace');
  b.night(); b.req('bank_calder'); b.req('po_box'); b.night();
  return b;
}
function ledger(mess = false) {
  const b = new Bot(c);
  b.act('mercer/living/body', 'exam'); b.act('mercer/living/blood', 'swab'); b.act('mercer/table/glassB', 'collect'); b.act('mercer/dining/sideboard', 'exam'); b.act('mercer/study/folder', 'read'); b.act('mercer/study/printer', 'log'); b.act('mercer/bedroom/clock', 'photo');
  b.req('glassB_dna'); b.req('calder_register'); b.req('phone_records'); b.req('po_box');
  b.go('whitlow'); b.talk('claire'); b.ask('night'); b.ask('coat', 'clarify'); b.show('ev:clock'); b.bye(); b.talk('agnes'); b.ask('car', 'clarify'); b.ask('earlier'); b.bye();
  b.go('office'); b.act('office/accounts/folder', 'find'); b.act('office/studio/plans', 'find');
  b.night();
  b.req('bank_calder'); b.req('autopsy1'); b.call('museum'); b.req('bg_jo');
  b.until(10); b.go('office'); b.talk('marcus'); b.ask('row'); b.ask('evening'); b.show('ev:phone_records'); if (b.s.talking) b.ask('made_up', 'clarify'); if (b.s.talking) b.show('ev:supplier_form'); b.bye();
  b.req('signature_report'); b.until(11); b.go('lantern'); b.talk('leo'); b.ask('marcus', 'corroborate', 'clarify'); b.bye();
  b.night();
  if (mess) b.night();
  b.req('autopsy2');
  const ks = Object.keys(b.s.ev).map((e) => 'ev:' + e), w = warrant(c, b.s, 'jo', ks); b.s = w.s; expect(w.ok).toBe(true);
  b.go('pryce'); b.act('pryce/utility/shoes', 'seize'); b.act('pryce/utility/box', 'open'); b.act('pryce/kitchen/stove', 'ash'); b.act('pryce/kitchen/hookp', 'coat'); b.req('shoes_dna');
  if (!b.s.talking) { b.talk('claire'); b.ask('after', 'reassure', 'silence'); b.bye(); }
  b.night(); b.req('coat_exam'); b.night();
  return b;
}

describe('ways to solve it', () => {
  test('through the cameras and the river', () => { const b = cameras(), r = argue(b); expect(day(b)).toBeLessThanOrEqual(5); expect(r.outcome, JSON.stringify(r, null, 1)).toBe('full'); expect(r.total).toBeGreaterThan(75); });
  test('through the money and a warrant, with no camera footage at all', () => { const b = ledger(), r = argue(b); expect(day(b)).toBeLessThanOrEqual(5); expect(Object.keys(b.s.caps)).toEqual([]); expect(r.outcome, JSON.stringify(r, null, 1)).toBe('full'); });
  test('after missing the bin, the cameras, and the car, with a day wasted', () => { const b = ledger(true); expect('gloves' in b.s.ev).toBe(false); b.s.days++; expect(argue(b).outcome).toBe('full'); });
});
describe('what happens otherwise', () => {
  test('the right name with nothing behind it is sent back', () => { const b = new Bot(c); b.s.pe.jo = 1; b.s.draft.who = { pick: ['jo'], ex: [] }; const r = evaluate(c, b.s); expect(r.outcome).toBe('returned'); expect(r.total).toBeLessThan(50); });
  test('the right name with the wrong story is not a murder conviction', () => { const b = cameras(); argue(b); b.s.draft.motive = { pick: ['insurance'], ex: [] }; expect(evaluate(c, b.s).outcome).toBe('lesser'); });
  test('the right name with one thin thread is not enough', () => { const b = cameras(); argue(b); const k = Object.keys(b.s.caps).find((x) => b.s.caps[x].marks.includes('height'))!; b.s.draft = { who: { pick: ['jo'], ex: ['cap:' + k, 'st:dev_tall'] } }; expect(['insufficient']).toContain(evaluate(c, b.s).outcome); });
  test('Claire can be wrongly convicted only by a detective who never learned where she was', () => {
    const b = new Bot(c); b.req('volvo_exam'); b.act('mercer/study/drawer', 'search'); b.act('mercer/bedroom/suitcase', 'open'); b.act('mercer/bedroom/envelope', 'read'); b.go('whitlow'); b.talk('agnes'); b.ask('car', 'clarify'); b.bye(); b.night();
    expect(argue(b, 'claire').outcome).toBe('wrongful'); b.call('museum'); expect(argue(b, 'claire').outcome).toBe('incorrect');
  });
  test.each(['marcus', 'tom', 'ray'])('accusing %s collapses', (w) => { const b = cameras(); b.s.pe[w] = 1; const r = argue(b, w); expect(r.outcome).toBe('incorrect'); expect(r.total).toBeLessThan(55); });
  test('handing over the case', () => { const b = new Bot(c); expect(submit(c, b.s, true).result!.outcome).toBe('unresolved'); });
  test('every outcome and every conclusion has its text', () => { for (const id of ['full', 'lesser', 'insufficient', 'returned', 'unresolved', 'incorrect', 'wrongful']) expect(c.outcomes.some((o) => o.id === id)).toBe(true); expect(has(c, new Bot(c).s, 'ev:report')).toBe(true); });
});
