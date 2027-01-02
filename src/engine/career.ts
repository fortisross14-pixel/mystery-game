import type { CaseFile, State } from './types';
/** What outlasts a case: the detective's record. */
export interface Closed { caseId: string; title: string; game: string; when: number; outcome: string; outcomeTitle: string; total: number; diff: string; head: string; sub: string; accused: string }
export interface Settings { highlight: boolean; bar: boolean; sound: boolean; music: number; fx: number; text: number; calm: boolean }
/** Who you are. Nothing here makes the work easier; it's how the city sees you. */
export interface Detective { face: string; addr: string; from: string; ink: string; badge: string; /** missing for detectives from before there were faces to choose */ look?: Look; /** how your sergeant looks */ help?: HelpLook }
export interface Look { sex: 'm' | 'f'; who: '1' | '2'; hair: 'a' | 'b' | 'c'; col: 'k' | 'n' | 'l'; hat: boolean; specs: boolean }
export const HAIR: Record<Look['sex'], [Look['hair'], string][]> = { m: [['a', 'Side parting'], ['b', 'Short'], ['c', 'Untidy']], f: [['a', 'Bob'], ['b', 'Long'], ['c', 'Tied back']] };
export const COLOUR: [Look['col'], string, string][] = [['k', 'Black', '#1f1915'], ['n', 'Brown', '#63402a'], ['l', 'Fair', '#b98f56']];
export interface HelpLook { race: 'a' | 'b' | 'c'; hair: 'a' | 'b'; col: Look['col']; specs: boolean }
export const RACE: [HelpLook['race'], string][] = [['a', 'Light'], ['b', 'Medium'], ['c', 'Dark']];
export const HELPHAIR: Record<Look['sex'], [HelpLook['hair'], string][]> = { f: [['a', 'Tied back'], ['b', 'Bob']], m: [['a', 'Untidy'], ['b', 'Short']] };
export const HELPLOOK: HelpLook = { race: 'a', hair: 'a', col: 'n', specs: false };
/** The picture for your sergeant: public/art/p/<this>.webp */
export const helpPic = (sex: Look['sex'], l: HelpLook) => `h_${sex}_${l.race}${l.hair}${l.col}${+l.specs}`;
/** The picture for a look: public/art/d/<this>.webp */
export const lookPic = (l: Look) => `d/${l.sex}${l.who}_${l.hair}${l.col}${+l.hat}${+l.specs}`;
export interface Profile { rev: number; name: string; det?: Detective; closed: Closed[]; /** cases whose truth you asked to be told */ told?: string[]; settings: Settings; seenHelp?: boolean }
export const FROM: [string, string, string][] = [
  ['uniform', 'Ten years in uniform', 'Uniform, was it? Good. You’ll know how to stand on a doorstep.'],
  ['missing', 'Missing persons', 'Missing persons. Then you’re used to waiting for a phone to ring.'],
  ['fraud', 'The fraud desk', 'Fraud. So you read things to the end. That’ll make one of us.'],
  ['nights', 'The night desk', 'The night desk. You’ll have heard every lie there is, most of them before breakfast.'],
];
export const ADDR = ['Detective', '+', 'Sir', 'Ma’am'];
export const INKS: [string, string][] = [['#22305c', 'Blue'], ['#1f1d1a', 'Black'], ['#23513c', 'Green'], ['#7a2a22', 'Red']];
export const newDetective = (): Detective => ({ face: '', addr: 'Detective', from: 'uniform', ink: INKS[0][0], badge: String(1000 + Math.floor(Math.random() * 9000)), look: { sex: 'f', who: '1', hair: 'a', col: 'n', hat: false, specs: false } });
/** Cases say “Detective”; people call you what you asked to be called. */
export function addressed(p: Profile, t: string): string {
  const a = p.det?.addr ?? 'Detective'; if (a === 'Detective') return t;
  const last = p.name.trim().split(/\s+/).at(-1), to = a === '+' ? (last && last !== 'Detective' ? 'Detective ' + last : 'Detective') : a;
  return t.replace(/\bDetective\b(?! Sergeant)/g, (_, i: number) => (a === '+' || !/[,;:]\s$/.test(t.slice(0, i)) ? to : to.toLowerCase()));
}
export const SETTINGS: Settings = { highlight: false, bar: true, sound: true, music: .5, fx: .7, text: 1, calm: false };
export const newProfile = (): Profile => ({ rev: 0, name: '', closed: [], settings: { ...SETTINGS } });
export const RANKS: [string, number][] = [['Junior Detective', 0], ['Detective', 60], ['Senior Detective', 200], ['Lead Investigator', 360], ['Detective Sergeant', 540], ['Major Crimes Investigator', 740], ['Special Investigations Lead', 900]];
/** Only the best result for each case counts towards rank. */
export const standing = (p: Profile) => { const best = new Map<string, number>(); for (const c of p.closed) best.set(c.caseId, Math.max(best.get(c.caseId) ?? 0, c.outcome === 'wrongful' || c.outcome === 'incorrect' ? 0 : c.total)); return [...best.values()].reduce((a, b) => a + b, 0); };
export const rank = (p: Profile) => RANKS.filter(([, n]) => standing(p) >= n).at(-1)![0];
export const reputation = (p: Profile) => { const w = p.closed[0]; if (!w) return 'Nobody at Halden Central knows your name yet.'; return { full: 'People stop talking when you come into the canteen, and it’s respect.', lesser: 'Solid. The prosecutors take your calls.', insufficient: 'They know you were right. They also know how it ended.', returned: 'Careful, they say. It isn’t always a compliment.', unresolved: 'They say you know when to hand a thing over.', incorrect: 'Somebody has pinned the front page to the canteen door.', wrongful: 'Everyone is very kind about it.' }[w.outcome] ?? ''; };
export function commendations(p: Profile): string[] {
  const o: string[] = [], f = p.closed.filter((c) => c.outcome === 'full');
  if (p.closed.some((c) => c.outcome === 'full' && c.total >= 95)) o.push('Airtight: a case nobody could argue with');
  if (f.length) o.push('Chief’s commendation: a conviction that held'); if (p.closed.some((c) => c.total >= 90)) o.push('Halden Medal: outstanding case file'); if (f.some((c) => c.diff === 'veteran')) o.push('Veteran’s bar'); return o;
}
export function close(p: Profile, c: CaseFile, s: State, game: string): Profile {
  const r = s.result!, out = c.outcomes.find((x) => x.id === r.outcome)!; if (p.closed.some((x) => x.game === game) || knows(p, c.id)) return p;
  return { ...p, rev: p.rev + 1, closed: [{ caseId: c.id, title: c.title, game, when: Date.now(), outcome: r.outcome, outcomeTitle: out.title, total: r.total, diff: s.relaxed ? 'relaxed' : s.diff, head: out.head, sub: out.sub, accused: r.accused }, ...p.closed] };
}

// ---------------------------------------------------------------- the library of cases
/** How many attempts on other cases before a missed one can be opened again. */
export const COOL = 2;
export const SOLVED = ['full', 'lesser'];
/** Once you know what happened, playing again is off the record. */
export const knows = (p: Profile, id: string) => !!p.told?.includes(id) || p.closed.some((x) => x.caseId === id && SOLVED.includes(x.outcome));
export const tell = (p: Profile, id: string): Profile => (knows(p, id) ? p : { ...p, rev: p.rev + 1, told: [...(p.told ?? []), id] });
export interface Shelf { id: string; state: 'new' | 'cold' | 'ready' | 'solved' | 'told' | 'locked'; left: number; tries: number; best?: Closed }
/** `first` is the case everybody plays before the others open. Won or lost, finishing it once is enough. */
export function library(p: Profile, ids: string[], first?: string): Shelf[] {
  const shut = !!first && ids.includes(first) && !p.told?.includes(first) && !p.closed.some((x) => x.caseId === first);
  const out = ids.map((id): Shelf => {
    const mine = p.closed.filter((x) => x.caseId === id), best = [...mine].sort((a, b) => b.total - a.total)[0], tries = mine.length;
    if (mine.some((x) => SOLVED.includes(x.outcome))) return { id, state: 'solved', left: 0, tries, best };
    if (p.told?.includes(id)) return { id, state: 'told', left: 0, tries, best };
    if (shut && id !== first) return { id, state: 'locked', left: 0, tries, best };
    if (!tries) return { id, state: 'new', left: 0, tries };
    const left = Math.max(0, COOL - p.closed.slice(0, p.closed.findIndex((x) => x.caseId === id)).length);
    return { id, state: left ? 'cold' : 'ready', left, tries, best };
  });
  // never leave somebody with nothing to play
  if (!out.some((x) => x.state === 'new' || x.state === 'ready')) for (const x of out) if (x.state === 'cold') { x.state = 'ready'; x.left = 0; }
  return out;
}
