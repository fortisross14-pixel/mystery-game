import { useEffect, useRef, useState } from 'react';
/** Laptops, desktops and tablets held sideways: a rail down the side, whole rooms, and one big board. */
export const WIDE = '(min-width:1000px) and (min-height:500px)';
export function useMedia(q: string) { const [on, set] = useState(() => matchMedia(q).matches); useEffect(() => { const m = matchMedia(q), f = () => set(m.matches); f(); m.addEventListener('change', f); return () => m.removeEventListener('change', f); }, [q]); return on; }
export const useWide = () => useMedia(WIDE);
type H = { f: (key: string, e: KeyboardEvent) => boolean | void; level: number };
const hs: H[] = [];
if (typeof addEventListener === 'function') addEventListener('keydown', (e) => {
  if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.repeat || document.querySelector('.over')) return; const t = e.target as HTMLElement;
  if (t.closest?.('input,textarea,select')) { if (e.key === 'Escape') t.blur(); return; } if ((e.key === 'Enter' || e.key === ' ') && t.closest?.('button')) return;
  for (const h of [...hs].sort((a, b) => b.level - a.level)) if (h.f(e.key, e)) { e.preventDefault(); return; }
});
/** Keys for the page on screen (level 1) or for the whole game (level 0). Nothing happens while something is being typed, or while a window is open on top. */
export function useKeys(f: H['f'], level = 1) {
  const r = useRef(f); r.current = f; useEffect(() => { const h: H = { f: (k, e) => r.current(k, e), level }; hs.push(h); return () => { hs.splice(hs.indexOf(h), 1); }; }, [level]);
}
/** Press the nth of these, as if it had been clicked. */
export const press = (sel: string, n: number) => { const b = [...document.querySelectorAll<HTMLButtonElement>(sel)][n]; if (!b || b.disabled) return false; b.click(); return true; };
