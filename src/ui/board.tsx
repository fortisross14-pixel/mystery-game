import { useEffect, useRef, useState, type PointerEvent as PE } from 'react';
import type { BNode, NodeKind } from '../engine/types';
import { bump, clone, insight } from '../engine/engine';
import { clock, weekday } from '../engine/time';
import { Btn, Desk, Frame, Icon, cx, spotOn } from './bits';
import { look } from './keys';
import { useGame } from './store';
import { ambience, play } from './sound';

const LABELS = ['Knows', 'Related to', 'Employed by', 'Visited', 'Owns', 'Identified in', 'Supports', 'Contradicts', 'Confirms', 'Had access to', 'Provides an alibi for', 'Financially benefits from', 'Potentially responsible for'];
const W: Record<NodeKind, [number, number]> = { person: [118, 156], evidence: [138, 138], frame: [176, 138], statement: [186, 118], place: [158, 128], note: [140, 118], question: [140, 118], hypothesis: [186, 110], event: [170, 78] };
type Drag = { k: 'pan'; x: number; y: number; bx: number; by: number } | { k: 'node'; id: string; dx: number; dy: number; sx: number; sy: number; moved: boolean } | { k: 'string'; from: string; x: number; y: number };
export function Board() {
  const g = useGame(), { c, s, I, edit, put, pick, open, go, say } = g, box = useRef<HTMLDivElement>(null), [v, setV] = useState({ x: s.board.x, y: s.board.y, z: s.board.z }), vr = useRef(v); vr.current = v;
  const [drag, setDrag] = useState<Drag | null>(null), [sel, setSel] = useState<string | null>(null), [str, setStr] = useState(false), [from, setFrom] = useState<string | null>(null), [lk, setLk] = useState<string | null>(null), [add, setAdd] = useState(false), pts = useRef(new Map<number, [number, number]>()), [pos, setPos] = useState<Record<string, [number, number]>>({});
  useEffect(() => ambience('office'), []); useEffect(() => () => { if (vr.current.x !== s.board.x || vr.current.y !== s.board.y || vr.current.z !== s.board.z) edit((x) => { Object.assign(x.board, vr.current); }); }, []);
  const at = (e: { clientX: number; clientY: number }): [number, number] => { const b = box.current!.getBoundingClientRect(), q = vr.current; return [(e.clientX - b.left - b.width / 2) / q.z - q.x, (e.clientY - b.top - b.height / 2) / q.z - q.y]; };
  const zoom = (f: number, e?: { clientX: number; clientY: number }) => setV((o) => { const z = Math.max(.3, Math.min(2, o.z * f)), b = box.current!.getBoundingClientRect(), px = e ? e.clientX - b.left - b.width / 2 : 0, py = e ? e.clientY - b.top - b.height / 2 : 0; return { z, x: o.x + px / z - px / o.z, y: o.y + py / z - py / o.z }; });
  useEffect(() => { const el = box.current!, w = (e: WheelEvent) => { e.preventDefault(); zoom(e.deltaY < 0 ? 1.12 : 1 / 1.12, e); }; el.addEventListener('wheel', w, { passive: false }); return () => el.removeEventListener('wheel', w); }, []);
  const fit = () => { const ns = s.board.nodes; if (!ns.length) { setV({ x: 0, y: 0, z: 1 }); return; } const b = box.current!.getBoundingClientRect(), x0 = Math.min(...ns.map((n) => n.x)) - 120, x1 = Math.max(...ns.map((n) => n.x)) + 120, y0 = Math.min(...ns.map((n) => n.y)) - 110, y1 = Math.max(...ns.map((n) => n.y)) + 130, z = Math.max(.3, Math.min(1.1, b.width / (x1 - x0), b.height / (y1 - y0))); setV({ x: -(x0 + x1) / 2, y: -(y0 + y1) / 2, z }); };
  useEffect(() => { if (s.board.nodes.length) fit(); }, []);

  const nodeAt = (x: number, y: number, not?: string) => [...s.board.nodes].reverse().find((n) => { const [w, h] = W[n.kind]; return n.id !== not && Math.abs(x - n.x) < w / 2 + 6 && Math.abs(y - n.y) < h / 2 + 6; });
  const link = (a: string, b: string) => { if (a === b) return; const old = s.board.links.find((l) => (l.a === a && l.b === b) || (l.a === b && l.b === a)); if (old) { setLk(old.id); return; } const x = clone(s), id = 'l' + x.rev; x.board.links.push({ id, a, b, label: '' }); const got = insight(c, x); put(bump(x)); play('string'); setLk(id); setSel(null); for (const n of got) say({ title: 'That gives you somewhere to go', text: n.text, kind: 'idea' }); };
  const down = (e: PE, n?: BNode) => {
    if ((e.target as HTMLElement).closest('.btoolbar,.lkbox,.nbox')) return; e.stopPropagation(); pts.current.set(e.pointerId, [e.clientX, e.clientY]); box.current!.setPointerCapture(e.pointerId);
    if (pts.current.size > 1) { setDrag(null); return; } const [x, y] = at(e);
    if (n && str) { setDrag({ k: 'string', from: n.id, x, y }); return; }
    if (n) { setDrag({ k: 'node', id: n.id, dx: n.x - x, dy: n.y - y, sx: e.clientX, sy: e.clientY, moved: false }); return; }
    setSel(null); setLk(null); setAdd(false); setDrag({ k: 'pan', x: e.clientX, y: e.clientY, bx: v.x, by: v.y });
  };
  const move = (e: PE) => {
    const p = pts.current.get(e.pointerId); if (!p) return;
    if (pts.current.size > 1) { const q = [...pts.current].find(([i]) => i !== e.pointerId)![1], d0 = Math.hypot(p[0] - q[0], p[1] - q[1]), d1 = Math.hypot(e.clientX - q[0], e.clientY - q[1]); if (d0) zoom(d1 / d0, { clientX: (e.clientX + q[0]) / 2, clientY: (e.clientY + q[1]) / 2 }); }
    else if (drag?.k === 'pan') setV((o) => ({ ...o, x: drag.bx + (e.clientX - drag.x) / o.z, y: drag.by + (e.clientY - drag.y) / o.z }));
    else if (drag?.k === 'node') { if (drag.moved || Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 6) { const [x, y] = at(e); if (!drag.moved) setDrag({ ...drag, moved: true }); setPos({ [drag.id]: [x + drag.dx, y + drag.dy] }); } }
    else if (drag?.k === 'string') { const [x, y] = at(e); setDrag({ ...drag, x, y }); }
    pts.current.set(e.pointerId, [e.clientX, e.clientY]);
  };
  const up = (e: PE) => {
    pts.current.delete(e.pointerId); if (!drag) return;
    if (drag.k === 'node') { if (drag.moved && pos[drag.id]) { const [x, y] = pos[drag.id]; edit((q) => { const i = q.board.nodes.findIndex((n) => n.id === drag.id), n = q.board.nodes[i]; n.x = x; n.y = y; q.board.nodes.splice(i, 1); q.board.nodes.push(n); }); play('pin'); } else { setSel(sel === drag.id ? null : drag.id); setLk(null); } setPos({}); }
    if (drag.k === 'string') { const [x, y] = at(e), n = nodeAt(x, y, drag.from); if (n) { link(drag.from, n.id); setFrom(null); } else if (from && from !== drag.from) { link(from, drag.from); setFrom(null); } else setFrom(from === drag.from ? null : drag.from); }
    setDrag(null);
  };
  const put1 = (kind: NodeKind, ref?: string, text?: string) => { const id = 'n' + s.rev, at1 = spotOn({ ...s, board: { ...s.board, x: vr.current.x, y: vr.current.y } }); edit((x) => { x.board.nodes.push({ id, kind, ref, text, ...at1, r: ((s.rev * 37) % 7) - 3 }); }); play('pin'); setAdd(false); if (kind === 'note' || kind === 'question') setSel(id); const b = box.current!.getBoundingClientRect(); setV((o) => (Math.abs(at1.x + o.x) * o.z > b.width / 2 - 90 || Math.abs(at1.y + o.y) * o.z > b.height / 2 - 120 ? { ...o, x: -at1.x, y: -at1.y } : o)); };
  const pins = async () => { setAdd(false); const on = new Set(s.board.nodes.map((n) => n.ref)), ks = await pick({ title: 'Pin to the board', ok: 'Pin these' }); if (!ks?.length) return; edit((x) => { for (const k of ks) if (!on.has(k)) x.board.nodes.push({ id: `n${x.rev}-${x.board.nodes.length}`, kind: k.startsWith('ev') ? 'evidence' : k.startsWith('st') ? 'statement' : 'frame', ref: k, ...spotOn({ ...x, board: { ...x.board, x: vr.current.x, y: vr.current.y } }), r: ((x.board.nodes.length * 37) % 7) - 3 }); }); play('pin'); };
  const P = (id: string): [number, number] => { const n = s.board.nodes.find((x) => x.id === id)!; return pos[id] ?? [n.x, n.y]; }, head = (id: string): [number, number] => { const n = s.board.nodes.find((x) => x.id === id)!, [x, y] = P(id); return [x, y - W[n.kind][1] / 2 + 8]; };
  const sn = s.board.nodes.find((n) => n.id === sel), ll = s.board.links.find((l) => l.id === lk), miss = (kind: string, ids: string[]) => ids.filter((i) => !s.board.nodes.some((n) => n.ref === `${kind}:${i}`));
  return <section className={cx('board', str && 'stringing')}><div className="cork" ref={box} onPointerDown={(e) => down(e)} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
    <div className="bw" style={{ transform: `translate(-50%,-50%) scale(${v.z}) translate(${v.x}px,${v.y}px)` }}>
      {s.board.nodes.map((n) => { const [x, y] = P(n.id), [w, h] = W[n.kind]; return <div key={n.id} className={cx('bn', n.kind, sel === n.id && 'sel', from === n.id && 'from', pos[n.id] && 'drag')} style={{ left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `rotate(${n.r}deg)` }} onPointerDown={(e) => down(e, n)}><NodeFace n={n} /></div>; })}
      <svg className="strings" overflow="visible">{s.board.links.map((l) => { const [x1, y1] = head(l.a), [x2, y2] = head(l.b), mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + Math.min(40, Math.hypot(x2 - x1, y2 - y1) * .06), d = `M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}`; return <g key={l.id} className={cx('str', lk === l.id && 'sel')}><path d={d} className="hit" onPointerDown={(e) => { e.stopPropagation(); setLk(l.id); setSel(null); }} /><path d={d} className="sh" /><path d={d} className="th" />{l.label && <foreignObject x={mx - 80} y={(y1 + y2) / 4 + my / 2 - 11} width="160" height="24"><span className="slab">{l.label}</span></foreignObject>}<circle cx={x1} cy={y1} r="5" /><circle cx={x2} cy={y2} r="5" /></g>; })}{drag?.k === 'string' && <path className="th" d={`M${head(drag.from)}L${drag.x} ${drag.y}`} />}</svg>
    </div>
    {!s.board.nodes.length && <div className="bhelp"><p>Nothing’s up yet. Pin a face or a piece of evidence, then run string between the ones that belong together.</p></div>}</div>
    <div className="btoolbar"><Btn icon="back" title="Back" on={g.back} /><Btn icon="plus" kind={add ? 'main' : undefined} on={() => setAdd(!add)}>Add</Btn><Btn icon="string" kind={str ? 'red' : undefined} on={() => { setStr(!str); setFrom(null); setSel(null); }}>String</Btn><span className="g" /><Btn icon="minus" title="Zoom out" on={() => zoom(1 / 1.3)} /><Btn icon="plus" title="Zoom in" on={() => zoom(1.3)} /><Btn icon="fit" title="See everything" on={fit} /></div>
    {str && <p className="strhint">{from ? 'Now tap the other end' : 'Drag from one pin to another, or tap one and then the other'}</p>}
    {add && <div className="nbox addbox"><div className="row"><Btn icon="evidence" on={pins}>Evidence, statements, frames</Btn><Btn icon="notes" on={() => put1('note', undefined, '')}>A note</Btn><Btn on={() => put1('question', undefined, '')}>A question</Btn></div>
      {miss('pe', Object.keys(s.pe)).length > 0 && <><h3>People</h3><div className="chips">{miss('pe', Object.keys(s.pe)).map((p) => <button key={p} onClick={() => put1('person', 'pe:' + p)}><img src={look(c, s, 'pe:' + p).img} alt="" />{I.pe.get(p)!.name}</button>)}</div></>}
      {miss('loc', Object.keys(s.places)).length > 0 && <><h3>Places</h3><div className="chips">{miss('loc', Object.keys(s.places)).filter((l) => l !== c.hq).map((l) => <button key={l} onClick={() => put1('place', 'loc:' + l)}>{I.loc.get(l)!.name}</button>)}</div></>}
      {miss('hyp', s.hyps.map((h) => h.id)).length > 0 && <><h3>Your theories</h3><div className="chips">{s.hyps.filter((h) => miss('hyp', [h.id]).length).map((h) => <button key={h.id} onClick={() => put1('hypothesis', 'hyp:' + h.id)}>{h.text}</button>)}</div></>}
      {miss('tl', s.tl.map((h) => h.id)).length > 0 && <><h3>From the timeline</h3><div className="chips">{s.tl.filter((h) => miss('tl', [h.id]).length).slice(0, 16).map((h) => <button key={h.id} onClick={() => put1('event', 'tl:' + h.id)}>{clock(h.from)} {h.label}</button>)}</div></>}</div>}
    {sn && !drag && <div className="nbox"><div className="row">{sn.ref && /^(ev|st|cap):/.test(sn.ref) && <Btn kind="main" icon="eye" on={() => open(sn.ref!)}>Look at it</Btn>}{sn.ref?.startsWith('pe:') && <Btn kind="main" icon="people" on={() => go('people', sn.ref!.slice(3))}>Their file</Btn>}{sn.ref?.startsWith('hyp:') && <Btn kind="main" icon="theory" on={() => go('theory', 'hyps')}>Open</Btn>}{sn.ref?.startsWith('loc:') && <Btn kind="main" icon="map" on={() => go('map')}>Map</Btn>}<Btn icon="string" on={() => { setStr(true); setFrom(sn.id); setSel(null); }}>Run string from here</Btn><Btn icon="bin" on={() => { edit((x) => { x.board.nodes = x.board.nodes.filter((n) => n.id !== sn.id); x.board.links = x.board.links.filter((l) => l.a !== sn.id && l.b !== sn.id); }); setSel(null); }}>Take down</Btn></div>
      {(sn.kind === 'note' || sn.kind === 'question') && <textarea autoFocus rows={2} maxLength={140} value={sn.text} placeholder={sn.kind === 'question' ? 'What don’t you know?' : 'Write it down'} onChange={(e) => edit((x) => { x.board.nodes.find((n) => n.id === sn.id)!.text = e.target.value; })} />}</div>}
    {ll && <div className="nbox lkbox"><div className="chips">{LABELS.map((l) => <button key={l} className={cx(ll.label === l && 'on')} onClick={() => edit((x) => { const q = x.board.links.find((y) => y.id === ll.id)!; q.label = q.label === l ? '' : l; })}>{l}</button>)}</div><div className="row"><input value={ll.label} maxLength={40} placeholder="Or write your own" onChange={(e) => edit((x) => { x.board.links.find((y) => y.id === ll.id)!.label = e.target.value; })} /><Btn icon="bin" on={() => { edit((x) => { x.board.links = x.board.links.filter((y) => y.id !== ll.id); }); setLk(null); }}>Cut it</Btn><Btn on={() => setLk(null)}>Done</Btn></div></div>}
  </section>;
}
function NodeFace({ n }: { n: BNode }) {
  const { c, s } = useGame();
  if (n.ref?.startsWith('hyp:')) { const h = s.hyps.find((x) => x.id === n.ref!.slice(4)); return <p className="ptext">{h ? h.text : 'A theory you threw away'}<small>{h?.status}</small></p>; }
  if (n.ref?.startsWith('tl:')) { const t = s.tl.find((x) => x.id === n.ref!.slice(3)); return <p className="ptext">{t ? <><b>{weekday(t.from).slice(0, 3)} {clock(t.from)}</b> {t.label}</> : 'Taken off the timeline'}</p>; }
  if (!n.ref) return <p className="ptext hand">{n.text || (n.kind === 'question' ? '?' : '…')}</p>;
  const l = look(c, s, n.ref); if (n.kind === 'statement') return <p className="ptext"><b>{l.sub}</b>{l.name}</p>;
  return <><div className="bp">{l.frame ? <Frame f={l.frame} /> : l.img ? <img src={l.img} alt="" draggable={false} /> : <span className="bagtag">{l.name}</span>}</div><span className="bcap">{l.name}</span></>;
}
export { Desk, Icon };
