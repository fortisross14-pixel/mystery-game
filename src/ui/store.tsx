import { setWeek } from '../engine/time';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { CaseFile, State } from '../engine/types';
import { blocked, idx, needsOvertime, bump, clone } from '../engine/engine';
import { dayOf } from '../engine/time';
import * as S from '../engine/saves';
import { addressed, type Profile, type Settings } from '../engine/career';
import { play } from './sound';

export type Nav = { to: string; a?: string; b?: string };
export interface Toast { id: number; title: string; text?: string; kind?: 'idea' | 'bad'; go?: Nav }
export interface PickOpts { title: string; note?: string; max?: number; min?: number; kinds?: ('ev' | 'st' | 'cap')[]; chosen?: string[]; ok?: string }
export interface Ask { title: string; text?: string; yes: string; no?: string; done: (v: boolean) => void }
export interface SaveState { st: 'saved' | 'saving' | 'failed'; at?: number; msg?: string; where?: string }
export interface Game {
  c: CaseFile; s: State; I: ReturnType<typeof idx>; nav: Nav; go: (to: string, a?: string, b?: string) => void; back: () => void;
  /** Spend time: checks the day and the overtime, then applies. */ run: (min: number, f: (s: State) => State | { s: State; news?: string[] }, o?: { quiet?: boolean }) => Promise<State | null>;
  /** Change something that takes no time. */ edit: (f: (s: State) => void) => void; put: (s: State) => void;
  say: (t: Omit<Toast, 'id'>) => void; ask: (q: Omit<Ask, 'done'>) => Promise<boolean>;
  pick: (o: PickOpts) => Promise<string[] | null>; open: (key: string) => void;
  profile: Profile; /** text spoken to you, with the name you go by */ you: (t: string) => string; setProfile: (f: (p: Profile) => Profile) => void; set: Settings;
  save: SaveState; saveNow: () => Promise<boolean>; quit: () => void;
}
const Ctx = createContext<Game>(null as unknown as Game);
export const useGame = () => useContext(Ctx);

export interface Overlays { toasts: Toast[]; drop: (id: number) => void; asking: Ask | null; picking: (PickOpts & { done: (v: string[] | null) => void }) | null; item: string | null; close: () => void; open: (k: string) => void; newer: S.Rec | null; takeNewer: (take: boolean) => void }
const OCtx = createContext<Overlays>(null as unknown as Overlays);
export const useOverlays = () => useContext(OCtx);

export function GameProvider({ c, start, profile, setProfile, quit, children }: { c: CaseFile; start: State; profile: Profile; setProfile: Game['setProfile']; quit: () => void; children: ReactNode }) {
  setWeek(c.firstDay);
  const [s, setS] = useState(start), ref = useRef(start), dirty = useRef(false), timer = useRef(0), busy = useRef(false);
  const [nav, setNav] = useState<Nav>({ to: start.result ? 'end' : start.talking ? 'talk' : start.loc !== c.hq ? 'scene' : 'office' }), hist = useRef<Nav[]>([]), navR = useRef(nav); navR.current = nav;
  const [toasts, setT] = useState<Toast[]>([]), [asking, setAsk] = useState<Ask | null>(null), [picking, setPick] = useState<Overlays['picking']>(null), [item, setItem] = useState<string | null>(null), [save, setSave] = useState<SaveState>({ st: 'saved', at: start.saved }), [newer, setNewer] = useState<S.Rec | null>(null);
  const I = idx(c), n = useRef(1);

  // ---- saving
  const flush = useCallback(async () => {
    if (busy.current) return; busy.current = true;
    while (dirty.current) {
      dirty.current = false; setSave((x) => ({ ...x, st: 'saving' })); const cur = ref.current, r = await S.put(S.record(cur));
      if (r.ok) setSave({ st: 'saved', at: Date.now(), where: r.where }); else if (r.why === 'newer') { setNewer(r.rec!); break; } else { setSave({ st: 'failed', msg: r.msg }); break; }
    }
    busy.current = false;
  }, []);
  const queue = useCallback(() => { dirty.current = true; clearTimeout(timer.current); timer.current = window.setTimeout(flush, 350); }, [flush]);
  const put = useCallback((x: State) => { if (x === ref.current) return; ref.current = x; setS(x); queue(); }, [queue]);
  const saveNow = useCallback(async () => { clearTimeout(timer.current); dirty.current = false; setSave((x) => ({ ...x, st: 'saving' })); const r = await S.saveAndCheck(S.record(ref.current)); if (r.ok) { setSave({ st: 'saved', at: Date.now(), where: r.where }); return true; } if (r.why === 'newer') setNewer(r.rec!); else setSave({ st: 'failed', msg: r.msg }); return false; }, []);
  useEffect(() => {
    const bye = () => { if (dirty.current || busy.current) { if (!newer) S.putNow(S.record(ref.current)); void flush(); } }; const vis = () => { if (document.visibilityState === 'hidden') bye(); };
    addEventListener('pagehide', bye); document.addEventListener('visibilitychange', vis); return () => { removeEventListener('pagehide', bye); document.removeEventListener('visibilitychange', vis); bye(); };
  }, [flush, newer]);
  useEffect(() => { queue(); }, [queue]);

  // ---- moving about (the tablet's own back gesture works too)
  const go = useCallback((to: string, a?: string, b?: string) => { const p = navR.current; if (p.to === to && p.a === a && p.b === b) return; if (to === 'office') hist.current = []; else hist.current.push(p); history.pushState({ cf: 1 }, ''); setNav({ to, a, b }); setItem(null); play('tap'); }, []);
  const back = useCallback(() => { setNav(hist.current.pop() ?? { to: 'office' }); setItem(null); play('tap'); }, []);
  const itemR = useRef(item); itemR.current = item;
  useEffect(() => { const pop = () => { if (itemR.current) { setItem(null); history.pushState({ cf: 1 }, ''); return; } if (navR.current.to === 'talk' || navR.current.to === 'end') return; setNav(hist.current.pop() ?? { to: 'office' }); }; history.pushState({ cf: 1 }, ''); addEventListener('popstate', pop); return () => removeEventListener('popstate', pop); }, []);

  const say = useCallback((t: Omit<Toast, 'id'>) => { const id = n.current++; setT((x) => [...x.slice(-2), { ...t, id }]); window.setTimeout(() => setT((x) => x.filter((y) => y.id !== id)), t.text ? 9000 : 4500); }, []);
  const ask = useCallback((q: Omit<Ask, 'done'>) => new Promise<boolean>((ok) => setAsk({ ...q, done: (v) => { setAsk(null); ok(v); } })), []);
  const pick = useCallback((o: PickOpts) => new Promise<string[] | null>((ok) => setPick({ ...o, done: (v) => { setPick(null); ok(v); } })), []);

  const prR = useRef(profile); prR.current = profile;
  const notice = useCallback((a: State, b: State) => { const k = b.inbox.length - a.inbox.length; if (k > 0) { play('result'); const shown = (b.news?.length ?? 0) > (a.news?.length ?? 0); /* what's new gets its own moment; the rest is a line in the corner */ for (const m of b.inbox.slice(0, Math.min(2, k)).filter((q) => !(shown && q.ev?.length)).reverse().map((q) => ({ ...q, text: addressed(prR.current, q.text) }))) say({ title: m.title, text: m.text.length > 120 ? m.text.slice(0, m.text.lastIndexOf(' ', 116)) + '…' : m.text, go: { to: 'inbox' } }); } }, [say]);
  const run = useCallback<Game['run']>(async (min, f, o) => {
    const cur = ref.current; if (cur.result) { say({ title: 'This case is closed', text: 'You can still look through everything.' }); return null; } const why = min ? blocked(cur, min) : null; if (why) { play('tap'); say({ title: why, kind: 'bad', go: /End the day/.test(why) ? { to: 'night' } : /deadline/.test(why) ? { to: 'submit' } : undefined }); return null; }
    let base = cur;
    if (min && needsOvertime(cur, min) && cur.lateUntil !== dayOf(cur.now)) { if (!(await ask({ title: 'This will run past seven', text: 'You can carry on until 23:00. Work too late, and tomorrow starts late.', yes: 'Authorise overtime', no: 'Not tonight' }))) return null; base = clone(ref.current); base.lateUntil = dayOf(base.now); }
    const r = f(base), x = 's' in r && 'news' in r ? (r as { s: State }).s : 'rev' in r ? (r as State) : (r as { s: State }).s; if (x === base) return null;
    put(x); if (!o?.quiet) notice(cur, x); return x;
  }, [ask, notice, put, say]);
  const edit = useCallback((f: (s: State) => void) => { const x = clone(ref.current); f(x); put(bump(x)); }, [put]);

  const g = useMemo<Game>(() => ({ c, s, I, nav, go, back, run, edit, put, say, ask, pick, open: (k) => { play('paper'); setItem(k); }, profile, you: (t) => addressed(profile, t), setProfile, set: profile.settings, save, saveNow, quit }), [c, s, I, nav, go, back, run, edit, put, say, ask, pick, profile, setProfile, save, saveNow, quit]);
  const ov = useMemo<Overlays>(() => ({ toasts, drop: (id) => setT((x) => x.filter((y) => y.id !== id)), asking, picking, item, close: () => setItem(null), open: (k) => setItem(k), newer, takeNewer: (take) => { const r = newer!; setNewer(null); if (take) { ref.current = r.data; setS(r.data); setNav({ to: 'office' }); } else { const x = clone(ref.current); x.rev = r.rev + 1; put(x); } } }), [toasts, asking, picking, item, newer, put]);
  return <Ctx.Provider value={g}><OCtx.Provider value={ov}>{children}</OCtx.Provider></Ctx.Provider>;
}
