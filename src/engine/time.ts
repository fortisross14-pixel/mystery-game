export const DAY = 1440;
const DN = ['Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Mon'];
/** 'D2 09:30' (case day) or 'D0 22:36' (the night before) → minutes since 00:00 on day 1. */
export function T(s: string): number {
  const m = /^D(-?\d+) (\d+):(\d+)(?::(\d+))?$/.exec(s);
  if (!m) throw new Error('bad time ' + s);
  return (+m[1] - 1) * DAY + +m[2] * 60 + +m[3] + (m[4] ? +m[4] / 60 : 0);
}
export const dayOf = (t: number) => Math.floor(t / DAY) + 1;
export const p2 = (n: number) => String(n).padStart(2, '0');
export const clock = (t: number) => { const m = ((Math.floor(t) % DAY) + DAY) % DAY; return `${p2(Math.floor(m / 60))}:${p2(m % 60)}`; };
export const clockS = (t: number) => { const s = Math.round((((t % DAY) + DAY) % DAY) * 60); return `${p2(Math.floor(s / 3600) % 24)}:${p2(Math.floor(s / 60) % 60)}:${p2(s % 60)}`; };
/** Which weekday day 1 of the open case is: 0 = Tuesday. Set when a case is opened. */
let first = 0;
export const setWeek = (n = 0) => { first = n; };
const wd = (t: number, f: number) => (((dayOf(t) - 1 + f) % 7) + 7) % 7;
export const weekday = (t: number) => DN[wd(t, first)];
export const stamp = (t: number) => `${weekday(t)} ${clock(t)}`;
export const dur = (m: number) => (m < 60 ? `${m} min` : m % 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m / 60} h`);
export const DAY_START = 8 * 60, DAY_END = 19 * 60, NIGHT = 23 * 60;
const FULL = ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'Monday'];
export const dayName = (t: number, f = first) => FULL[wd(t, f)];
