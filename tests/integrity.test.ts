import { describe, expect, test } from 'vitest';
import { WRITTEN as CASES } from '../src/cases';
import { TRUTH as T1 } from '../src/cases/second-glass/truth';
import { TRUTH as T2 } from '../src/cases/last-seen/truth';
import { TRUTH as T3 } from '../src/cases/room-314/truth';
import { TRUTH as T0 } from '../src/cases/tuesday-game/truth';
import { newGame, route, suspects } from '../src/engine/engine';
import { T } from '../src/engine/time';

const TRUTHS: Record<string, typeof T2> = { 'tuesday-game': T0, 'second-glass': T1 as unknown as typeof T2, 'last-seen': T2, 'room-314': T3 };

describe.each(CASES.map((c) => [c.title, c] as const))('%s', (_, c) => {
const TRUTH = TRUTHS[c.id];
const tokens = new Map<string, string>();
const flagsSet = new Set<string>(['returned', 'briefed', 'consulted', ...c.warrants.map((w) => 'warrant_' + w.who)]);
const walk = (x: unknown, path: string) => {
  if (typeof x === 'string') { const m = /^(ev|st|fl|pe|loc|mk|done|iv|did|rap|ins|cctv|cap):([\w>=\-:]+)$/.exec(x); if (m) tokens.set(x, path); return; }
  if (Array.isArray(x)) return x.forEach((y, i) => walk(y, `${path}[${(y as { id?: string })?.id ?? i}]`));
  if (x && typeof x === 'object') for (const [k, v] of Object.entries(x)) {
    if (/^(ev|st|fl|pe|loc|mk|cctv):\w+$/.test(k)) tokens.set(k, path);
    if (k === 'eff' && v) { for (const f of (v as { fl?: string[] }).fl ?? []) flagsSet.add(f); for (const [q, ids] of Object.entries(v)) if (Array.isArray(ids) && ['ev', 'st', 'pe', 'loc', 'cctv'].includes(q)) ids.forEach((i: string) => tokens.set(`${q}:${i}`, path + '.eff')); }
    walk(v, `${path}.${k}`);
  }
};
walk(c, 'case');
const ids = (xs: { id: string }[]) => new Set(xs.map((x) => x.id));
const E = ids(c.evidence), S = ids(c.statements), P = ids(c.people), L = ids(c.locations), F = ids(c.footage), R = ids(c.requests), I = ids(c.insights);
const M = new Set(c.footage.flatMap((f) => f.segs.flatMap((s) => (s.marks ?? []).map((m) => m.id))));

test('the folder has somebody on the front of it', () => { expect(c.people.some((p) => p.id === c.about.who)).toBe(true); expect(c.about.line).toBeTruthy(); });
test('no id is used that does not exist', () => {
  const bad: string[] = [];
  for (const [t, path] of tokens) {
    const [k, v] = [t.slice(0, t.indexOf(':')), t.slice(t.indexOf(':') + 1)];
    const ok = k === 'ev' ? E.has(v) : k === 'st' ? S.has(v) : k === 'pe' || k === 'iv' ? P.has(v) : k === 'loc' ? L.has(v) : k === 'mk' ? M.has(v) : k === 'done' ? R.has(v) : k === 'cctv' ? F.has(v) : k === 'fl' ? flagsSet.has(v) : k === 'ins' ? I.has(v) : k === 'rap' ? P.has(v.split('>')[0]) : true;
    if (!ok) bad.push(`${t}  at ${path}`);
  }
  expect(bad).toEqual([]);
});
test('ids are unique', () => {
  for (const xs of [c.evidence, c.statements, c.people, c.locations, c.footage, c.requests, c.insights, c.events, c.calls, c.leads, c.hints, c.ask3]) expect(new Set(xs.map((x) => x.id)).size).toBe(xs.length);
});
test('marks stay inside their segments', () => { for (const f of c.footage) for (const s of f.segs) for (const m of s.marks ?? []) expect(m.to < s.frames && m.from <= m.to, `${f.id}/${s.id}/${m.id}`).toBe(true); });
test('the truth is physically possible', () => {
  for (const who of new Set(TRUTH.moves.map((m) => m[0]))) {
    const ms = TRUTH.moves.filter((m) => m[0] === who);
    for (let i = 1; i < ms.length; i++) { const gap = T(ms[i][2]) - T(ms[i - 1][3]), need = route(c, ms[i - 1][1], ms[i][1]).min; expect(gap >= need - 2, `${who} ${ms[i - 1][1]}→${ms[i][1]}: ${gap} min for a ${need} min drive`).toBe(true); expect(gap < 0).toBe(false); }
  }
});
test('the case has the agreed shape', () => {
  if (c.coach) { expect(c.locations.length).toBe(3); expect(c.people.filter((p) => p.suspect)).toHaveLength(2); expect(c.days).toBe(1); expect(suspects(c, newGame(c, { detective: 'X', diff: 'detective', relaxed: false }))).toEqual([]); return; }
  const scene = c.locations.find((l) => l.id === c.startLoc)!, rooms = scene.views.filter((v) => !scene.views.some((w) => w.id !== v.id && w.spots.some((x) => x.id === v.id)));
  expect(c.startLoc).not.toBe(c.hq); expect(rooms.length).toBeGreaterThanOrEqual(3); expect(rooms.length).toBeLessThanOrEqual(4);
  const later = c.locations.filter((l) => l.id !== c.hq && !(c.begin.loc ?? []).includes(l.id)); expect(later.length).toBeGreaterThanOrEqual(3); expect(later.length).toBeLessThanOrEqual(5);
  const talk = c.people.filter((p) => p.topics); expect(talk.length).toBeGreaterThanOrEqual(8); expect(talk.length).toBeLessThanOrEqual(10);
  const sus = c.people.filter((p) => p.suspect); expect(sus.length).toBeGreaterThanOrEqual(3); expect(sus.length).toBeLessThanOrEqual(5);
  const s = newGame(c, { detective: 'X', diff: 'detective', relaxed: false }); expect(suspects(c, s)).toEqual([]);
});
});
test('picture, recording and case names are not shared by accident', () => { const f = CASES.flatMap((c) => c.footage.map((x) => x.id)), g = CASES.flatMap((c) => c.footage.flatMap((x) => x.segs.map((y) => x.id + y.id))); expect(new Set(f).size).toBe(f.length); expect(new Set(g).size).toBe(g.length); expect(new Set(CASES.map((c) => c.id)).size).toBe(CASES.length); });
