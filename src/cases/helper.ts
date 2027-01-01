import { HELPLOOK, helpPic, type HelpLook } from '../engine/career';
import type { CaseFile, Person } from '../engine/types';
/** Your helper. The cases are written with Iris in them; for a woman detective, the same lines are said by Evan. */
export const HELPER: Person = { id: 'iris', name: 'Sgt. Iris Dunne', age: 29, job: 'Detective sergeant', role: 'Your sergeant', portrait: helpPic('f', HELPLOOK), rel: '', bio: [{ text: 'Six years in uniform, sergeant since the spring. Remembers number plates, and how everybody takes their coffee. Carries a tartan flask and does not share it.' }] };
const memo = new Map<string, CaseFile>();
const swap = (x: unknown): unknown => (typeof x === 'string' ? x.replace(/\bIris\b/g, 'Evan') : Array.isArray(x) ? x.map(swap) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, swap(v)])) : x);
/** The case as your helper tells it: who they are, and how they look. */
export function withHelper(c: CaseFile, h: 'iris' | 'evan' = 'iris', look: HelpLook = HELPLOOK): CaseFile {
  const pic = helpPic(h === 'iris' ? 'f' : 'm', look), key = c.id + pic; let y = memo.get(key);
  if (!y) { y = (h === 'iris' ? c : { ...(swap({ ...c, spots: 0 }) as CaseFile), spots: c.spots }); y = { ...y, people: y.people.map((p) => (p.id === 'iris' ? { ...p, portrait: pic } : p)) }; memo.set(key, y); }
  return y;
}
/** Your helper is the opposite sex to your detective. */
export const helperFor = (sex?: 'm' | 'f'): 'iris' | 'evan' => (sex === 'f' ? 'evan' : 'iris');
