import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as KE, type PointerEvent as PE, type ReactNode } from 'react';
import type { Doc, DocBlock, State } from '../engine/types';
import { bump, capacity, clone, has, readUp, request, requestState, running, deptName } from '../engine/engine';
import { KIND } from '../engine/timeline';
import { clock, dur, stamp, weekday } from '../engine/time';
import { art, face } from './art';
import { look, frameTime, type Look } from './keys';
import { useGame, useOverlays } from './store';
import { play } from './sound';
import { useWide } from './wide';
import { clockS } from '../engine/time';

export const cx = (...a: (string | false | undefined | null)[]) => a.filter(Boolean).join(' ');
export const Face = ({ id, cls }: { id: string; cls?: string }) => <img className={cx('face', cls)} src={face(id)} alt="" draggable={false} />;
export function Frame({ f, cls, style }: { f: NonNullable<Look['frame']>; cls?: string; style?: CSSProperties }) {
  return <div className={cx('cfr', cls)} style={{ backgroundImage: `url(${f.url})`, backgroundSize: `${f.cols * 100}% ${f.rows * 100}%`, backgroundPosition: `${f.cols > 1 ? (f.x / (f.cols - 1)) * 100 : 0}% ${f.rows > 1 ? (f.y / (f.rows - 1)) * 100 : 0}%`, ...style }} />;
}
const ICONS: Record<string, string> = {
  office: 'M3 20h18M5 20v-7h14v7M8 13V8l4-3 4 3v5', map: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14', evidence: 'M5 8h14v12H5zM9 8V4h6v4M9 13h6', people: 'M8 11a3 3 0 100-6 3 3 0 000 6zM2.5 20c0-4 2.5-6 5.5-6s5.5 2 5.5 6M16 11.5a2.6 2.6 0 100-5M16 14c3 0 5 2 5 6', board: 'M3 4h18v14H3zM7 8h3v3H7zM14 11h3v3h-3zM10 9.5l4 3M6 21l2-3M18 21l-2-3', timeline: 'M3 7h9M6 12h12M10 17h11M3 3v18', theory: 'M5 3h10l4 4v14H5zM15 3v4h4M8 12h8M8 16h5', tapes: 'M3 6h18v12H3zM8 12a2 2 0 100-.01M16 12a2 2 0 100-.01M10 15h4', lab: 'M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3M7.5 15h9', notes: 'M6 3h12v18H6zM9 8h6M9 12h6M9 16h3', phone: 'M5 4h4l2 5-3 2c1 2.500 3 4.500 5.500 5.500l2-3 5 2v4c-9 1-16.500-6.500-15.500-15.500z', inbox: 'M3 13l3-8h12l3 8v6H3zM3 13h5l1 3h6l1-3h5', calendar: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4', back: 'M15 5l-7 7 7 7', close: 'M6 6l12 12M18 6L6 18', plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', turn: 'M19 8a8 8 0 10.500 7M19 3v5h-5', gear: 'M12 15.500a3.500 3.500 0 100-7 3.500 3.500 0 000 7zM12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100', pin: 'M9 3h6l-1 7 3 3H7l3-3zM12 13v8', string: 'M5 5a2 2 0 100-.01M19 19a2 2 0 100-.01M6.500 6.500C10 8 9 15 17.500 17.500', eye: 'M2 12c3-5 6.500-7 10-7s7 2 10 7c-3 5-6.500 7-10 7s-7-2-10-7zM12 15a3 3 0 100-6 3 3 0 000 6', play: 'M7 4l13 8-13 8z', pause: 'M7 4v16M17 4v16', prev: 'M17 5l-9 7 9 7zM6 5v14', next: 'M7 5l9 7-9 7zM18 5v14', camera: 'M3 8h4l2-3h6l2 3h4v11H3zM12 16.500a3.500 3.500 0 100-7 3.500 3.500 0 000 7', bookmark: 'M7 3h10v18l-5-4-5 4z', bin: 'M5 7h14M9 7V4h6v3M7 7l1 14h8l1-14', fit: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', split: 'M3 5h18v14H3zM12 5v14',
};
export const Icon = ({ n }: { n: string }) => <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[n] ?? ''} /></svg>;
export const Btn = ({ children, on, kind, off, icon, title, cls }: { children?: ReactNode; on: () => void; kind?: 'main' | 'quiet' | 'red'; off?: boolean; icon?: string; title?: string; cls?: string }) => <button type="button" className={cx('btn', kind, !children && 'sq', cls)} disabled={off} onClick={on} title={title} aria-label={title}>{icon && <Icon n={icon} />}{children && <span>{children}</span>}</button>;
export const Cost = ({ min, s }: { min: number; s?: State }) => <i className="cost">{dur(min)}{s && <em> → {clock(s.now + min)}</em>}</i>;
export const CERT = { fact: 'Fact', claim: 'Claim', estimate: 'Estimate' } as const;
export const Cert = ({ k }: { k: keyof typeof CERT }) => <b className={cx('cert', k)}>{CERT[k]}</b>;

// ---------------------------------------------------------------- paper
function Block({ b }: { b: DocBlock }) {
  if (typeof b === 'string') return <p>{b}</p>;
  if ('h' in b) return <h4>{b.h}</h4>; if ('hand' in b) return <p className="hand">{b.hand}</p>; if ('sig' in b) return <p className="sig">{b.sig}</p>; if ('stamp' in b) return <div className="stampmark">{b.stamp}</div>;
  if ('kv' in b) return <dl>{b.kv.map(([k, v], i) => <div key={i}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;
  if ('table' in b) return <div className="tw"><table>{b.head && <thead><tr>{b.table[0].map((x, i) => <th key={i}>{x}</th>)}</tr></thead>}<tbody>{b.table.slice(b.head ? 1 : 0).map((r, i) => <tr key={i}>{r.map((x, j) => <td key={j}>{x}</td>)}</tr>)}</tbody></table></div>;
  return <figure><img src={art(b.img)} alt="" />{b.cap && <figcaption>{b.cap}</figcaption>}</figure>;
}
export const Sheet = ({ d }: { d: Doc }) => <article className={cx('sheet', d.style)}>{(d.head || d.sub) && <header>{d.head && <h3>{d.head}</h3>}{d.sub && <div className="sub">{d.sub}</div>}</header>}{d.body.map((b, i) => <Block key={i} b={b} />)}</article>;

// ---------------------------------------------------------------- zoom, pan, turn
export function Zoomer({ children, turn, cls, max = 5, reset }: { children: ReactNode; turn?: boolean; cls?: string; max?: number; reset?: unknown }) {
  const box = useRef<HTMLDivElement>(null), pts = useRef(new Map<number, [number, number]>()), [v, setV] = useState({ x: 0, y: 0, z: 1, r: 0 });
  useEffect(() => { setV((o) => ({ ...o, x: 0, y: 0, z: 1, r: 0 })); }, [reset]);
  const clamp = (n: typeof v) => { const b = box.current!.getBoundingClientRect(), mx = (b.width * (n.z - 1)) / 2 + (n.z > 1 ? 30 : 0), my = (b.height * (n.z - 1)) / 2 + (n.z > 1 ? 30 : 0); return { ...n, x: Math.max(-mx, Math.min(mx, n.x)), y: Math.max(-my, Math.min(my, n.y)) }; };
  const zoomAt = (f: number, px?: number, py?: number) => setV((o) => { const z = Math.max(1, Math.min(max, o.z * f)), b = box.current!.getBoundingClientRect(), cx_ = (px ?? b.left + b.width / 2) - b.left - b.width / 2, cy = (py ?? b.top + b.height / 2) - b.top - b.height / 2, k = z / o.z; return clamp({ ...o, z, x: cx_ - (cx_ - o.x) * k, y: cy - (cy - o.y) * k }); });
  const down = (e: PE) => { if ((e.target as HTMLElement).closest('button,input')) return; pts.current.set(e.pointerId, [e.clientX, e.clientY]); if (v.z > 1 || pts.current.size > 1) (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); };
  const move = (e: PE) => { const p = pts.current.get(e.pointerId); if (!p) return; if (pts.current.size === 1) { const dx = e.clientX - p[0], dy = e.clientY - p[1]; if (v.z > 1) setV((o) => clamp({ ...o, x: o.x + dx, y: o.y + dy })); } else { const [a, b] = [...pts.current.entries()].filter(([i]) => i !== e.pointerId); const q = a[1], d0 = Math.hypot(p[0] - q[0], p[1] - q[1]), d1 = Math.hypot(e.clientX - q[0], e.clientY - q[1]); if (d0 > 0) zoomAt(d1 / d0, (e.clientX + q[0]) / 2, (e.clientY + q[1]) / 2); void b; } pts.current.set(e.pointerId, [e.clientX, e.clientY]); };
  const up = (e: PE) => { pts.current.delete(e.pointerId); };
  useEffect(() => { const el = box.current!, w = (e: WheelEvent) => { e.preventDefault(); zoomAt(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX, e.clientY); }; el.addEventListener('wheel', w, { passive: false }); return () => el.removeEventListener('wheel', w); }, []);
  return <div ref={box} className={cx('zoomer', cls, v.z > 1 && 'in')} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onDoubleClick={(e) => (v.z > 1 ? setV({ ...v, x: 0, y: 0, z: 1 }) : zoomAt(2.4, e.clientX, e.clientY))}>
    <div className="zin" style={{ transform: `translate(${v.x}px,${v.y}px) scale(${v.z}) rotate(${v.r}deg)` }}>{children}</div>
    <div className="zbar"><Btn icon="minus" title="Zoom out" on={() => zoomAt(1 / 1.5)} off={v.z <= 1} /><Btn icon="plus" title="Zoom in" on={() => zoomAt(1.5)} off={v.z >= max} />{turn && <Btn icon="turn" title="Turn" on={() => setV({ ...v, r: v.r + 90 })} />}</div>
  </div>;
}

/** A layer over the game: takes the keyboard while it is up, keeps Tab inside, closes on Escape, then gives focus back. */
export function Layer({ cls, label, close, children }: { cls?: string; label: string; close?: () => void; children: ReactNode }) {
  const el = useRef<HTMLDivElement>(null), cl = useRef(close); cl.current = close;
  useEffect(() => { const was = document.activeElement as HTMLElement | null; el.current!.focus({ preventScroll: true }); return () => { if (was?.isConnected) was.focus({ preventScroll: true }); }; }, []);
  const key = (e: KE) => { e.stopPropagation(); if (e.key === 'Escape') { cl.current?.(); return; } if (e.key !== 'Tab') return; const f = [...el.current!.querySelectorAll<HTMLElement>('button:not(:disabled),input,select,textarea')]; if (!f.length) return; const a = document.activeElement; if (e.shiftKey && (a === f[0] || a === el.current)) { e.preventDefault(); f.at(-1)!.focus(); } else if (!e.shiftKey && a === f.at(-1)) { e.preventDefault(); f[0].focus(); } };
  return <div ref={el} className={cx('over', cls)} role="dialog" aria-modal="true" aria-label={label} tabIndex={-1} onKeyDown={key} onClick={(e) => e.target === e.currentTarget && close?.()}>{children}</div>;
}
// ---------------------------------------------------------------- one exhibit, as it lies on the table
function Visual({ k, big }: { k: string; big?: boolean }) {
  const { c, s, I } = useGame(), id = k.slice(k.indexOf(':') + 1);
  if (k.startsWith('ev:')) { const e = I.ev.get(id)!; if (e.doc) return <div className="docwrap"><Sheet d={e.doc} /></div>; if (e.img) return <Zoomer turn reset={k}><img className="ph" src={art(e.img)} alt={e.name} draggable={false} /></Zoomer>; return <div className="docwrap"><article className="sheet tag"><header><h3>{e.name}</h3><div className="sub">{e.source}</div></header><p>{e.desc}</p></article></div>; }
  if (k.startsWith('st:')) { const t = I.st.get(id)!, p = I.pe.get(t.who)!; return <div className="stcard"><Face id={p.portrait} /><blockquote>{t.text}<cite>{p.name}, {stamp(s.st[id])}</cite></blockquote></div>; }
  if (k.startsWith('cap:')) { const x = s.caps[id], l = look(c, s, k); return <Zoomer reset={k}><Frame f={l.frame!} cls="ph" /><span className="burn">{I.cctv.get(x.src)!.place.toUpperCase()}<br />{clockS(frameTime(c, x.src, x.seg, x.frame))}</span></Zoomer>; }
  void big; return null;
}
export function ItemOverlay() {
  const g = useGame(), wide = useWide(), { c, s, I, run, edit, put, pick, go, say } = g, { item, close } = useOverlays(), [other, setOther] = useState<string | null>(null);
  useEffect(() => { setOther(null); if (!item?.startsWith('ev:')) return; const i = item.slice(3), y = readUp(c, s, i); if (y === s && !s.ev[i]?.fresh) return; const x = clone(y); if (x.ev[i]) x.ev[i].fresh = false; x.news = x.news?.filter((k) => k !== item); put(bump(x)); }, [item]);
  if (!item) return null; const k = item, id = k.slice(k.indexOf(':') + 1), l = look(c, s, k), e = k.startsWith('ev:') ? I.ev.get(id)! : null, cap = k.startsWith('cap:') ? s.caps[id] : null, st = k.startsWith('st:') ? I.st.get(id)! : null;
  const reqs = e ? c.requests.filter((r) => r.about?.includes(id) && requestState(c, s, r) !== 'hidden') : [], pinned = s.board.nodes.some((n) => n.ref === k), times = e?.times ?? st?.times ?? [];
  const pin = () => { edit((x) => { x.board.nodes.push({ id: 'n' + x.rev, kind: e ? 'evidence' : cap ? 'frame' : 'statement', ref: k, ...spotOn(x), r: ((x.rev * 37) % 7) - 3 }); }); play('pin'); say({ title: 'Pinned to the wall' }); };
  const toTl = () => { edit((x) => { for (const t of times) if (!x.tl.some((y) => y.ref === k && y.from === t.from)) x.tl.push({ id: `t${x.rev}-${t.from}`, who: t.who, from: t.from, to: t.to, label: t.label, kind: KIND[t.kind], place: t.place, ref: k, src: l.name }); }); say({ title: 'Added to the timeline', go: { to: 'timeline' } }); };
  const onTl = times.length > 0 && times.every((t) => s.tl.some((y) => y.ref === k && y.from === t.from));
  const compare = async () => { if (other) { setOther(null); return; } const p = await pick({ title: 'Lay it beside what?', max: 1, kinds: ['ev', 'cap', 'st'] }); if (p?.[0]) setOther(p[0]); };
  const file = () => { close(); go('board', 'put', k); };
  return <Layer label={l.name} close={close}><div className={cx('table', other && 'two')}>
    <div className="tside"><Visual k={k} />{other && <div className="beside"><Visual k={other} /><Btn icon="close" title="Put it away" on={() => setOther(null)} cls="away" /></div>}</div>
    <aside className="info"><button className="x" onClick={close} aria-label="Close"><Icon n="close" /></button>
      <h2>{st ? I.pe.get(st.who)!.name : l.name}</h2>
      {e && <>{(e.doc || e.img) && <p className="lede">{e.desc}</p>}{e.kind && e.kind !== 'fact' && <p className="kindline"><Cert k={e.kind} /> {e.kind === 'claim' ? 'Somebody said this. Nobody has proved it.' : 'An expert’s best estimate.'}</p>}{e.limits && <p className="limits">{e.limits}</p>}
        <dl className="facts"><div><dt>From</dt><dd>{e.source}</dd></div><div><dt>In your hands</dt><dd>{stamp(s.ev[id].t)}</dd></div><div><dt>Exhibit</dt><dd>DM/{String(Object.keys(s.ev).indexOf(id) + 1).padStart(2, '0')}, {e.cat}</dd></div></dl></>}
      {st && <p className="kindline"><Cert k="claim" /> It’s what they told you. It isn’t proof.</p>}
      {cap && <><dl className="facts"><div><dt>Camera</dt><dd>{I.cctv.get(cap.src)!.name}</dd></div><div><dt>Clock shows</dt><dd>{weekday(frameTime(c, cap.src, cap.seg, cap.frame))} {clockS(frameTime(c, cap.src, cap.seg, cap.frame))}</dd></div></dl><label className="fld"><span>Your caption</span><input value={cap.text} maxLength={80} placeholder="What do you see?" onChange={(ev) => edit((x) => { x.caps[id].text = ev.target.value; })} /></label></>}
      {times.length > 0 && <ul className="times">{times.map((t, i) => <li key={i}><Cert k={t.kind} /><b>{clock(t.from)}{t.to ? `–${clock(t.to)}` : ''}</b> {I.pe.get(t.who)?.name.split(' ')[0]}: {t.label}</li>)}</ul>}
      <div className="row"><Btn icon="board" kind="main" on={file}>Put it on the board</Btn>{!wide && !pinned && <Btn icon="pin" on={pin}>Pin to the wall</Btn>}{!wide && pinned && <Btn icon="pin" on={() => { close(); go('board', 'wall'); }}>On the wall</Btn>}<Btn icon="split" on={compare}>{other ? 'Put it away' : 'Compare'}</Btn>{times.length > 0 && <Btn icon="timeline" off={onTl} on={toTl}>{onTl ? 'On the timeline' : 'To timeline'}</Btn>}{cap && <Btn icon="tapes" on={() => { close(); go('tapes', cap.src, `${cap.seg}:${cap.frame}`); }}>Open the recording</Btn>}</div>
      {reqs.length > 0 && <section className="exams"><h3>Examinations</h3>{reqs.map((r) => { const q = requestState(c, s, r), full = running(c, s, r.dept).length >= capacity(s, r.dept), run_ = s.reqs.find((x) => x.id === r.id); return <div key={r.id} className={cx('exam', q)}><div><b>{r.name}</b><small>{q === 'open' ? full ? `${deptName(c, r.dept)}: no room until something finishes` : `${deptName(c, r.dept)}, ${r.hours} h` : q === 'running' ? `Due ${stamp(run_!.due)}` : q === 'done' ? 'Finished. It’s in your tray.' : 'Too late for this one'}</small></div>{q === 'open' && <Btn off={full} on={() => void run(5, (x) => request(c, x, r.id)).then((x) => x && play('stamp'))}>Send</Btn>}</div>; })}</section>}
      {e && <label className="fld"><span>Your note</span><textarea rows={2} value={s.ev[id].note ?? ''} placeholder="Only you will read this" onChange={(ev) => edit((x) => { x.ev[id].note = ev.target.value; })} /></label>}
    </aside></div></Layer>;
}
/** A free place near the middle of what the player last looked at. */
export function spotOn(s: State): { x: number; y: number } { const b = s.board, n = b.nodes.length, a = n * 2.4, r = 70 + 26 * Math.sqrt(n) * 2; let x = Math.cos(a) * r - b.x, y = Math.sin(a) * r * .7 - b.y; for (let i = 0; i < 40 && b.nodes.some((q) => Math.abs(q.x - x) < 150 && Math.abs(q.y - y) < 150); i++) { const t = a + i * .9, q = r + i * 34; x = Math.cos(t) * q - b.x; y = Math.sin(t) * q * .7 - b.y; } return { x, y }; }

// ---------------------------------------------------------------- choosing exhibits
export function Thumb({ k, on, sel, small }: { k: string; on: () => void; sel?: boolean; small?: boolean }) {
  const { c, s, I } = useGame(), l = look(c, s, k), e = k.startsWith('ev:') ? I.ev.get(k.slice(3)) : null;
  return <button type="button" className={cx('thumb', l.kind, sel && 'sel', small && 'small', e && s.ev[e.id]?.fresh && 'fresh')} onClick={on} aria-pressed={sel}>
    <span className={cx('pic', e?.doc && !e.img && 'paper')}>{l.frame ? <Frame f={l.frame} /> : l.img ? <img src={l.img} alt="" loading="lazy" draggable={false} /> : e?.doc ? <MiniDoc d={e.doc} /> : <span className="bagtag">{l.name}</span>}</span><span className="cap">{l.name}</span></button>;
}
const MiniDoc = ({ d }: { d: Doc }) => <span className={cx('mdoc', d.style)}><b>{d.head ?? ''}</b>{d.body.slice(0, 4).map((b, i) => <i key={i}>{typeof b === 'string' ? b.slice(0, 110) : 'hand' in b ? b.hand.slice(0, 70) : 'kv' in b ? b.kv.map((x) => x.join(' ')).join(' · ').slice(0, 90) : 'table' in b ? b.table.slice(0, 5).map((r) => r.join('  ')).join('\n') : ''}</i>)}</span>;
export function PickOverlay() {
  const { c, s, I } = useGame(), { picking: p } = useOverlays(), [sel, setSel] = useState<string[]>([]), kinds = p?.kinds ?? ['ev', 'st', 'cap'], [tab, setTab] = useState('ev'), [q, setQ] = useState('');
  useEffect(() => { setSel(p?.chosen ?? []); setTab(p?.kinds?.[0] ?? 'ev'); setQ(''); }, [p]);
  if (!p) return null; const max = p.max ?? 99, all: Record<string, string[]> = { ev: Object.keys(s.ev).map((x) => 'ev:' + x).reverse(), st: Object.keys(s.st).map((x) => 'st:' + x).reverse(), cap: Object.keys(s.caps).map((x) => 'cap:' + x).reverse() };
  const tog = (k: string) => { play('tap'); if (max === 1) { p.done([k]); return; } setSel((x) => (x.includes(k) ? x.filter((y) => y !== k) : x.length < max ? [...x, k] : x)); }; const f = (k: string) => { const l = look(c, s, k); return !q || (l.name + l.sub).toLowerCase().includes(q.toLowerCase()); };
  const xs = (all[tab] ?? []).filter(f); void I;
  return <Layer cls="pickover" label={p.title} close={() => p.done(null)}><div className="picker"><header><div><h2>{p.title}</h2>{p.note && <p>{p.note}</p>}</div><input type="search" placeholder="Find" value={q} onChange={(e) => setQ(e.target.value)} /><button className="x" onClick={() => p.done(null)} aria-label="Close"><Icon n="close" /></button></header>
    {kinds.length > 1 && <div className="tabs">{kinds.map((k) => <button key={k} className={cx(tab === k && 'on')} onClick={() => setTab(k)}>{{ ev: 'Evidence', st: 'Statements', cap: 'Camera frames' }[k]} <i>{all[k].length}</i></button>)}</div>}
    <div className={cx('grid', tab)}>{xs.map((k) => <Thumb key={k} k={k} sel={sel.includes(k)} on={() => tog(k)} />)}{!xs.length && <p className="none">{tab === 'cap' ? 'You haven’t captured any frames. Watch a recording, and press Capture when you see something.' : tab === 'st' ? 'Nobody has told you anything you could use here yet.' : 'Nothing matches.'}</p>}</div>
    {max > 1 && <footer><span>{sel.length} chosen{max < 99 && ` of ${max}`}</span><Btn kind="main" on={() => p.done(sel)} off={sel.length < (p.min ?? 0)}>{p.ok ?? 'Use these'}</Btn></footer>}</div></Layer>;
}

// ---------------------------------------------------------------- small talk from the game
export function Dialogs() {
  const { asking, toasts, drop, newer, takeNewer } = useOverlays(), { go } = useGame();
  return <><div className="toasts" aria-live="polite">{toasts.map((t) => <button key={t.id} className={cx('toast', t.kind)} onClick={() => { drop(t.id); if (t.go) go(t.go.to, t.go.a, t.go.b); }}><b>{t.title}</b>{t.text && <span>{t.text}</span>}</button>)}</div>
    {asking && <Layer label={asking.title} close={() => asking.done(false)}><div className="dialog"><h2>{asking.title}</h2>{asking.text && <p>{asking.text}</p>}<div className="row">{asking.no !== '' && <Btn on={() => asking.done(false)}>{asking.no ?? 'Cancel'}</Btn>}<Btn kind="main" on={() => asking.done(true)}>{asking.yes}</Btn></div></div></Layer>}
    {newer && <Layer label="A newer save exists"><div className="dialog"><h2>This case is further on somewhere else</h2><p>Another tab or window has saved a newer version, and I haven’t written over it. Which one do you want to keep?</p><div className="row"><Btn on={() => takeNewer(false)}>Keep what’s on this screen</Btn><Btn kind="main" on={() => takeNewer(true)}>Open the newer one</Btn></div></div></Layer>}</>;
}
/** Every full screen that isn’t the office sits on the desk like this. */
export const Desk = ({ title, sub, right, children, cls }: { title: string; sub?: ReactNode; right?: ReactNode; children: ReactNode; cls?: string }) => { const { back } = useGame(); return <section className={cx('desk', cls)}><header className="dh"><Btn icon="back" title="Back" on={back} /><div><h1>{title}</h1>{sub && <p>{sub}</p>}</div><div className="dr">{right}</div></header><div className="db">{children}</div></section>; };
export { has };
