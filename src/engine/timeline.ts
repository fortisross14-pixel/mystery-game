import type { CaseFile, State, TLEntry, TLKind, TimeFact } from './types';
import { idx, route } from './engine';
import { clock } from './time';

/** Everything dated that the player has come across, ready to be put on the timeline. */
export interface Source extends TimeFact { key: string; src: string }
export function sources(c: CaseFile, s: State): Source[] {
  const I = idx(c), out: Source[] = [];
  for (const id in s.ev) for (const t of I.ev.get(id)?.times ?? []) out.push({ ...t, key: 'ev:' + id, src: I.ev.get(id)!.name });
  for (const id in s.st) for (const t of I.st.get(id)?.times ?? []) out.push({ ...t, key: 'st:' + id, src: I.pe.get(I.st.get(id)!.who)?.name ?? '' });
  return out.sort((a, b) => a.from - b.from);
}
export const KIND: Record<TimeFact['kind'], TLKind> = { fact: 'confirmed', claim: 'claim', estimate: 'estimate' };

/** Scheduling arithmetic only: says what overlaps or cannot be driven, never what it means. */
export function checkTrack(c: CaseFile, tl: TLEntry[], who: string): string[] {
  const I = idx(c), xs = tl.filter((e) => e.who === who && e.place && I.loc.has(e.place)).sort((a, b) => a.from - b.from), out: string[] = [];
  for (let i = 0; i < xs.length; i++) for (let j = i + 1; j < xs.length; j++) {
    const a = xs[i], b = xs[j]; if (a.place === b.place) continue;
    const end = a.to ?? a.from, need = route(c, a.place!, b.place!).min, gap = b.from - end, A = I.loc.get(a.place!)!.name, B = I.loc.get(b.place!)!.name;
    if (gap < 0) out.push(`“${a.label}” (${A}) and “${b.label}” (${B}) overlap between ${clock(b.from)} and ${clock(Math.min(end, b.to ?? end))}.`);
    else if (gap < need - 3) out.push(`${A} at ${clock(end)} to ${B} at ${clock(b.from)} leaves ${Math.round(gap)} minutes. The drive takes ${need}.`);
  }
  return out;
}
