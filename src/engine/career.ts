import type { CaseFile, State } from './types';
/** What outlasts a case: the detective's record. */
export interface Closed { caseId: string; title: string; game: string; when: number; outcome: string; outcomeTitle: string; total: number; diff: string; head: string; sub: string; accused: string }
export interface Settings { highlight: boolean; bar: boolean; sound: boolean; music: number; fx: number; text: number; calm: boolean }
export interface Profile { rev: number; name: string; closed: Closed[]; settings: Settings; seenHelp?: boolean }
export const SETTINGS: Settings = { highlight: false, bar: true, sound: true, music: .5, fx: .7, text: 1, calm: false };
export const newProfile = (): Profile => ({ rev: 0, name: '', closed: [], settings: { ...SETTINGS } });
export const RANKS: [string, number][] = [['Junior Detective', 0], ['Detective', 60], ['Senior Detective', 200], ['Lead Investigator', 360], ['Detective Sergeant', 540], ['Major Crimes Investigator', 740], ['Special Investigations Lead', 900]];
/** Only the best result for each case counts towards rank. */
export const standing = (p: Profile) => { const best = new Map<string, number>(); for (const c of p.closed) best.set(c.caseId, Math.max(best.get(c.caseId) ?? 0, c.outcome === 'wrongful' || c.outcome === 'incorrect' ? 0 : c.total)); return [...best.values()].reduce((a, b) => a + b, 0); };
export const rank = (p: Profile) => RANKS.filter(([, n]) => standing(p) >= n).at(-1)![0];
export const reputation = (p: Profile) => { const w = p.closed[0]; if (!w) return 'Nobody at Halden Central knows your name yet.'; return { full: 'People stop talking when you come into the canteen, and it’s respect.', lesser: 'Solid. The prosecutors take your calls.', insufficient: 'They know you were right. They also know how it ended.', returned: 'Careful, they say. It isn’t always a compliment.', unresolved: 'They say you know when to hand a thing over.', incorrect: 'Somebody has pinned the front page to the canteen door.', wrongful: 'Everyone is very kind about it.' }[w.outcome] ?? ''; };
export function commendations(p: Profile): string[] {
  const o: string[] = [], f = p.closed.filter((c) => c.outcome === 'full');
  if (f.length) o.push('Chief’s commendation: a conviction that held'); if (p.closed.some((c) => c.total >= 90)) o.push('Halden Medal: outstanding case file'); if (f.some((c) => c.diff === 'veteran')) o.push('Veteran’s bar'); return o;
}
export function close(p: Profile, c: CaseFile, s: State, game: string): Profile {
  const r = s.result!, out = c.outcomes.find((x) => x.id === r.outcome)!; if (p.closed.some((x) => x.game === game)) return p;
  return { ...p, rev: p.rev + 1, closed: [{ caseId: c.id, title: c.title, game, when: Date.now(), outcome: r.outcome, outcomeTitle: out.title, total: r.total, diff: s.relaxed ? 'relaxed' : s.diff, head: out.head, sub: out.sub, accused: r.accused }, ...p.closed] };
}
