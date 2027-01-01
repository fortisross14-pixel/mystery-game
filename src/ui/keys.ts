import type { CaseFile, State } from '../engine/types';
import { idx } from '../engine/engine';
import { T, clockS, stamp } from '../engine/time';
import { art, face, tape } from './art';
/** What a key ('ev:x', 'st:x', 'cap:x', 'pe:x', 'loc:x') looks like and is called. */
export interface Look { name: string; sub: string; img?: string; kind: string; frame?: { url: string; x: number; y: number; cols: number; rows: number } }
export const frameOf = (c: CaseFile, src: string, seg: string, frame: number) => { const f = idx(c).cctv.get(src)!, g = f.segs.find((x) => x.id === seg)!; return { url: tape(src, seg), x: frame % f.cols, y: Math.floor(frame / f.cols), cols: f.cols, rows: Math.ceil(g.frames / f.cols) }; };
export const frameTime = (c: CaseFile, src: string, seg: string, frame: number) => { const g = idx(c).cctv.get(src)!.segs.find((x) => x.id === seg)!; return T(g.at) + (frame * g.step) / 60; };
export function look(c: CaseFile, s: State, key: string): Look {
  const I = idx(c), i = key.indexOf(':'), k = key.slice(0, i), v = key.slice(i + 1);
  if (k === 'ev') { const e = I.ev.get(v)!; return { name: e.name, sub: e.cat, img: e.img && art(e.img), kind: 'evidence' }; }
  if (k === 'st') { const e = I.st.get(v)!, p = I.pe.get(e.who)!; return { name: e.text, sub: p.name, img: face(p.portrait), kind: 'statement' }; }
  if (k === 'pe') { const p = I.pe.get(v)!; return { name: p.name, sub: p.rel, img: face(p.portrait), kind: 'person' }; }
  if (k === 'loc') { const l = I.loc.get(v)!; return { name: l.name, sub: l.addr, img: l.views[0] && art(l.views[0].img), kind: 'place' }; }
  const x = s.caps[v]; return { name: x?.text || `${I.cctv.get(x.src)!.place}, ${clockS(frameTime(c, x.src, x.seg, x.frame))}`, sub: I.cctv.get(x.src)!.name, kind: 'frame', frame: frameOf(c, x.src, x.seg, x.frame) };
}
export const ago = (t?: number) => { if (!t) return 'not yet'; const d = (Date.now() - t) / 1000; return d < 5 ? 'just now' : d < 60 ? `${Math.round(d)} seconds ago` : d < 3600 ? `${Math.round(d / 60)} min ago` : d < 86400 ? `${Math.round(d / 3600)} h ago` : new Date(t).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }); };
export { stamp };
