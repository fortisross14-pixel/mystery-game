import { useEffect, useMemo, useRef, useState } from 'react';
import type { Act, Location, Spot, View } from '../engine/types';
import { actKey, deadline, doAct, has, holds, isLate, peopleAt, route, travel, wait } from '../engine/engine';
import { clock, dayName, dayOf, dur, stamp, T } from '../engine/time';
import { art, spots } from './art';
import { Btn, Cost, Desk, Face, Icon, Zoomer, cx } from './bits';
import { useGame } from './store';
import { ambience, play } from './sound';
import { WIDE, press, useKeys, useMedia, useWide } from './wide';

/** Keep a 16:9 picture covering the screen while its hotspots stay glued to it. */
export function Stage({ img, children, pan: can, cls }: { img: string; children?: React.ReactNode; pan?: boolean; cls?: string }) {
  /* with room to spare, the whole picture is in view and there's nothing to drag */ const whole = useWide(), pan = can && !whole;
  const box = useRef<HTMLDivElement>(null), [m, setM] = useState({ w: innerWidth, h: innerHeight - 103 }), [x, setX] = useState(.5), [y, setY] = useState(.55), [ok, setOk] = useState('');
  useEffect(() => { const el = box.current!, f = () => setM({ w: el.clientWidth, h: el.clientHeight }), o = new ResizeObserver(f); f(); o.observe(el); return () => o.disconnect(); }, []);
  useEffect(() => { setX(.5); setY(.55); }, [img]);
  const h = (whole ? Math.min : Math.max)(m.h, (m.w * 9) / 16), w = (h * 16) / 9, sx = w - m.w, sy = h - m.h, px = whole ? .5 : x, py = whole ? .5 : y, step = Math.min(.5, (m.w * .7) / Math.max(1, sx)); /* each step overlaps the last, so nothing is skipped */ const drag = (e: React.PointerEvent) => { if (!pan || (sx < 4 && sy < 4)) return; const x0 = e.clientX, s0 = x, y0 = e.clientY, t0 = y, el = e.currentTarget as HTMLElement; const mv = (q: PointerEvent) => { if (sx >= 4) setX(Math.max(0, Math.min(1, s0 - (q.clientX - x0) / sx))); if (sy >= 4) setY(Math.max(0, Math.min(1, t0 - (q.clientY - y0) / sy))); }; const up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); }; addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up); void el; };
  return <div ref={box} className={cx('stage', cls)} onPointerDown={drag}>{whole && <img className="blurbg" src={art(img)} alt="" draggable={false} />}<div className={cx('plate', ok === img && 'ok')} style={{ width: w, height: h, transform: `translate(${-sx * px}px,${-sy * py}px)` }}><img key={img} src={art(img)} alt="" draggable={false} ref={(e) => { if (e?.complete && e.naturalWidth && ok !== img) setOk(img); }} onLoad={() => setOk(img)} />{children}</div>{sx > 40 && pan && <><button className="edge l" aria-label="Look left" onClick={() => setX((v) => Math.max(0, v - step))} disabled={x <= .001}><Icon n="back" /></button><button className="edge r" aria-label="Look right" onClick={() => setX((v) => Math.min(1, v + step))} disabled={x >= .999}><Icon n="back" /></button></>}{sy > 60 && pan && <button className={cx('edge v', y >= .9 && 'up')} aria-label={y < .9 ? 'Look down' : 'Look up'} onClick={() => setY((v) => (v < .9 ? 1 : 0))}><span style={{ transform: `rotate(${y < .9 ? -90 : 90}deg)` }}><Icon n="back" /></span></button>}</div>;
}
const pct = (r: [number, number, number, number], min = .035) => { const w = Math.max(r[2], min), h = Math.max(r[3], min * 1.5); return { left: `${(r[0] - (w - r[2]) / 2) * 100}%`, top: `${(r[1] - (h - r[3]) / 2) * 100}%`, width: `${w * 100}%`, height: `${h * 100}%` }; };

// ---------------------------------------------------------------- the office
const DESK: [string, string, string, string][] = [['desk', 'Case file', 'case', ''], ['boxes', 'Evidence', 'evidence', ''], ['board', 'The board', 'board', ''], ['map', 'Map', 'map', ''], ['computer', 'Recordings', 'tapes', ''], ['phone', 'Telephone', 'phone', ''], ['calendar', 'Calendar', 'calendar', ''], ['lab', 'In-tray & requests', 'lab', ''], ['cabinet', 'Your record', 'record', ''], ['notebook', 'Notebook', 'notes', ''], ['iris', 'Sgt. Dunne', 'iris', '']];
export function Office() {
  const { c, s, go, run } = useGame(), away = s.loc !== c.hq, unread = s.inbox.filter((m) => !m.read).length, fresh = Object.values(s.ev).filter((e) => e.fresh).length; useEffect(() => ambience('office'), []);
  const n: Record<string, number> = { lab: unread, boxes: fresh }; const sp = spots.hq_office ?? {};
  const late = isLate(s), over = s.now >= deadline(s), m = route(c, s.loc, c.hq).min;
  return <section className="office"><Stage img="hq_office" pan>{DESK.map(([id, label, to]) => sp[id] && <button key={id} className={cx('obj', 'o-' + id, n[id] > 0 && 'has')} style={pct(sp[id])} onClick={() => go(to)}><span className="dymo">{label}{n[id] > 0 && <i>{n[id]}</i>}</span></button>)}</Stage>
    <div className="officebar">{away && <p>You’re at {c.locations.find((l) => l.id === s.loc)!.name}. The file travels with you; the office doesn’t. <button onClick={() => go('scene')}>Look around here</button></p>}
      {over ? <Btn kind="main" on={() => go('submit')}>Hand in your findings</Btn> : <>{away && <Btn on={() => void run(m, (x) => travel(c, x, c.hq))}>Drive back to the office <Cost min={m} /></Btn>}<Btn kind={late ? 'main' : undefined} on={() => go('night')}>End the day</Btn></>}</div></section>;
}

// ---------------------------------------------------------------- a place
const SOUND: Record<Location['kind'], string> = { home: 'room', work: 'room', police: 'office', shop: 'shop', road: 'road', site: 'out' };
export function Scene() {
  const g = useGame(), { c, s, I, go, run, set, say, nav } = g, loc = I.loc.get(s.loc)!, views = loc.views.filter((v) => has(c, s, v.cond)), [vi, setVi] = useState(nav.a ?? views[0]?.id), v = views.find((x) => x.id === vi) ?? views[0], [spot, setSpot] = useState<string | null>(null), [result, setRes] = useState<{ text: string; news: string[] } | null>(null);
  useEffect(() => { ambience(loc.sound && !/yard|front|creek/.test(v?.img ?? '') ? loc.sound : v?.img.match(/_ext|drive|garden|site|span|fore$|_yard|_front|_stop/) ? (loc.kind === 'road' || loc.kind === 'shop' ? 'road' : 'out') : SOUND[loc.kind]); }, [loc, v]);
  useEffect(() => { setSpot(null); setRes(null); }, [vi]);
  useEffect(() => { if (!views.some((x) => x.id === vi)) setVi(views[0]?.id); }, [s.loc]);
  const side = useMedia(WIDE + ' and (min-aspect-ratio:19/10)'), shut = () => { setSpot(null); setRes(null); };
  useKeys((k) => { if (k === 'Escape' && spot) { shut(); return true; } if (k === 'Enter' && spot && !(document.activeElement as HTMLElement | null)?.closest('.lookat,.wheel,.bar,.top,.coach')) return press('.lookat .btn.main', 0); if (k !== 'ArrowLeft' && k !== 'ArrowRight') return; const i = views.findIndex((x) => x.id === vi), n = views[(i + (k === 'ArrowLeft' ? views.length - 1 : 1)) % views.length]; if (n && n.id !== vi) { setVi(n.id); play('tap'); } return true; });
  if (!v) return <Office />; const here = peopleAt(c, s, loc.id), sp = v.spots.find((x) => x.id === spot), R = spots[v.img] ?? {};
  const lookText = (x: Spot) => x.looks?.find((l) => has(c, s, [l.cond]))?.text ?? x.look; const closer = sp && views.find((x) => x.id === sp.id && x.id !== v.id);
  const doIt = (a: Act, x: Spot) => void run(a.min, (st) => { const r = doAct(c, st, actKey(loc.id, v.id, x.id, a), a, `${loc.name}: ${x.label}`); setRes({ text: a.text, news: r.news }); return r; }).then((r) => r && play(/collect|seize|take/i.test(a.label) ? 'bag' : /photo/i.test(a.label) ? 'shutter' : 'paper'));
  const acts = (x: Spot) => (x.acts ?? []).filter((a) => has(c, s, a.cond) || actKey(loc.id, v.id, x.id, a) in s.did);
  const far = sp && R[sp.id] && R[sp.id][0] + R[sp.id][2] / 2 > .52;
  return <section className={cx('scene', set.highlight && 'hl', side && 'sidehead')}>
    <Stage img={v.img} pan>{/* big things first, so that small ones on top of them can still be tapped */ v.spots.filter((x) => has(c, s, x.cond) && R[x.id]).sort((a, b) => R[b.id][2] * R[b.id][3] - R[a.id][2] * R[a.id][3]).map((x) => <button key={x.id} className={cx('spot', spot === x.id && 'on')} style={pct(R[x.id])} aria-label={x.label} data-l={x.label} onClick={(e) => { e.stopPropagation(); setRes(null); setSpot(x.id); play('tap'); }} />)}</Stage>
    <div className="wheel"><h1>{loc.name}</h1><nav>{views.map((x) => <button key={x.id} className={cx(x.id === v.id && 'on')} onClick={() => { setVi(x.id); play('tap'); }}>{x.name}</button>)}</nav>{here.length > 0 && <div className="here">{here.map((p) => <button key={p.id} onClick={() => go('people', p.id)}><Face id={p.portrait} /><span><b>{p.name}</b>{p.id in s.iv ? 'Speak again' : 'Speak to them'}</span></button>)}</div>}</div>
    {!sp && here.length === 0 && v.note && <p className="vnote">{v.note}</p>}
    {sp && <div className={cx('lookat', far && 'left')} role="dialog" aria-label={sp.label}><button className="x" aria-label="Close" onClick={shut}><Icon n="close" /></button><h2>{sp.label}</h2><p>{lookText(sp).replace(/ \(Move in for a closer look\.\)/, '')}</p>
      {result && <div className="found"><p>{result.text}</p>{result.news.length > 0 && <ul>{result.news.map((x) => <li key={x}>{x}</li>)}</ul>}</div>}
      <div className="row">{closer && <Btn kind="main" icon="eye" on={() => setVi(closer.id)}>Move in closer</Btn>}{acts(sp).map((a) => { const k = actKey(loc.id, v.id, sp.id, a), done = k in s.did, held = !done && !!a.eff && holds(s, a.eff); return done || held ? !result && <p key={a.id} className="did">{done ? a.text : 'You already have this.'}</p> : <Btn key={a.id} kind="main" on={() => doIt(a, sp)}>{a.label} <Cost min={a.min} /></Btn>; })}<Btn kind="quiet" on={() => { g.edit((x) => { x.notes += `${x.notes ? '\n' : ''}${loc.name}, ${v.name.toLowerCase()}: ${sp.label.toLowerCase()}. `; }); say({ title: 'In your notebook', go: { to: 'notes' } }); }} icon="notes">Note it</Btn></div></div>}
  </section>;
}

// ---------------------------------------------------------------- the map on the wall
const RIVER = 'M88 -4C84 12 92 22 88 34C85 46 88 54 84 64C80 78 86 88 82 106', WATER = 'M-4 64C4 62 8 66 11 72C14 80 10 90 14 106L-4 106Z';
export function MapView() {
  const { c, s, I, go, run, nav } = useGame(), [sel, setSel] = useState(nav.a && nav.a in s.places ? nav.a : s.loc), [tab, setTab] = useState<'go' | 'journey'>('go'), [A, setA] = useState(c.hq), [B, setB] = useState(c.locations.find((l) => l.id !== c.hq)!.id), [at, setAt] = useState('21:00'), known = c.locations.filter((l) => l.id in s.places); useEffect(() => ambience('office'), []);
  const l = I.loc.get(sel)!, r = route(c, s.loc, sel), j = route(c, A, B), path = tab === 'go' ? r.path : j.path, mins = (t: string) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  const roads = c.roads.filter(([a, b]) => (a in s.places && b in s.places)); const cams = c.footage.filter((f) => f.loc === sel && (f.id in s.cctv)); const here = peopleAt(c, s, sel);
  const P = (id: string) => I.loc.get(id)!.pos, onPath = (a: string, b: string) => path.some((x, i) => i && ((path[i - 1] === a && x === b) || (path[i - 1] === b && x === a)));
  return <Desk title="Halden and the Wick valley" cls="mapdesk" right={<div className="tabs"><button className={cx(tab === 'go' && 'on')} onClick={() => setTab('go')}>Go somewhere</button><button className={cx(tab === 'journey' && 'on')} onClick={() => setTab('journey')}>Time a journey</button></div>}>
    <Zoomer cls="mapz" max={3}><svg viewBox="0 0 100 92" className="map">
      <defs><pattern id="gr" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" fill="none" stroke="#8d7c56" strokeOpacity=".22" strokeWidth=".15" /></pattern><filter id="pp"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" /><feColorMatrix values="0 0 0 0 .35 0 0 0 0 .27 0 0 0 0 .15 .22 0 0 0 -.05" /></filter></defs>
      <rect width="100" height="92" fill="#dccfab" />{[[62, 12, 20, 10], [76, 74, 16, 12], [40, 82, 22, 9], [96, 30, 12, 16]].map(([x, y, w, h], i) => <ellipse key={i} cx={x} cy={y} rx={w} ry={h} fill="#b9bd8c" opacity=".55" />)}
      <path d={WATER} fill="#8fa7ab" /><path d={RIVER} fill="none" stroke="#8fa7ab" strokeWidth="2.6" />
      <g stroke="#f2ead2" strokeWidth=".7" opacity=".9">{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${14 + i * 4} 36L${16 + i * 4.2} 72`} />)}{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M12 ${38 + i * 4.6}L52 ${36 + i * 4.6}`} />)}</g>
      <path d={`M${P('hq')} L${[57, 33]} L75 46L85 60L93 77L99 90`} fill="none" stroke="#a5813f" strokeWidth="1.1" strokeLinejoin="round" opacity=".35" />
      {c.inside && <g><rect x={c.inside.box[0]} y={c.inside.box[1]} width={c.inside.box[2]} height={c.inside.box[3]} rx="1" fill="#f4ecd4" stroke="#8a744a" strokeWidth=".35" /><text className="region s" x={c.inside.box[0] + c.inside.box[2] / 2} y={c.inside.box[1] + 3} textAnchor="middle">{c.inside.label}</text></g>}
      {roads.map(([a, b], i) => <path key={i} d={`M${P(a)}L${P(b)}`} stroke={onPath(a, b) ? '#b3342b' : '#8a744a'} strokeWidth={onPath(a, b) ? .8 : .45} strokeDasharray={onPath(a, b) ? '' : '1.2 .8'} />)}
      {roads.map(([a, b, m], i) => m > 3 && onPath(a, b) && <g key={i} transform={`translate(${(P(a)[0] + P(b)[0]) / 2} ${(P(a)[1] + P(b)[1]) / 2})`}><rect x="-2.9" y="-1.5" width="5.8" height="3" rx=".4" fill="#f4ecd4" stroke="#b3342b" strokeWidth=".15" /><text className="mm" textAnchor="middle" y=".75">{m} min</text></g>)}
      <text className="region" x="27" y="78" textAnchor="middle">HALDEN</text><text className="region s" x="93" y="87" textAnchor="middle">WICK HOLLOW</text><text className="region s" x="82" y="45" textAnchor="middle">ROUTE 9</text>{!c.inside && <text className="region s" x="57" y="14" textAnchor="middle">ASHGROVE</text>}
      <rect width="100" height="92" fill="url(#gr)" /><rect width="100" height="92" filter="url(#pp)" opacity=".5" />
      {known.map((k) => <g key={k.id} className={cx('pinn', sel === k.id && 'on', s.loc === k.id && 'me')} transform={`translate(${k.pos})`} onClick={() => { setSel(k.id); play('pin'); }} role="button" aria-label={k.name}><circle r="4.4" fill="transparent" /><circle r="1.35" cy="-1.6" className="hd" /><path d="M0 -.3V1" stroke="#333" strokeWidth=".3" /><text y={4} x={k.pos[0] > 90 ? 2 : 0} textAnchor={k.pos[0] > 90 ? 'end' : k.pos[0] < 16 ? 'start' : 'middle'}>{k.short && k.id !== 'hq' ? k.short : k.name}</text>{s.loc === k.id && <text className="you" y={6.4} x={k.pos[0] > 90 ? 2 : 0} textAnchor={k.pos[0] > 90 ? 'end' : k.pos[0] < 16 ? 'start' : 'middle'}>You are here</text>}</g>)}
    </svg></Zoomer>
    <aside className="side">{tab === 'go' ? <>
      {l.views[0] && <img className="post" src={art(l.views[0].img)} alt="" />}<h2>{l.name}</h2><p className="addr">{l.addr}</p><p>{l.blurb}</p>
      {here.length > 0 && <p className="whos">{here.map((p) => <span key={p.id}><Face id={p.portrait} />{p.name}</span>)}</p>}{cams.length > 0 && <p className="addr">Recording: {cams.map((f) => f.name).join('; ')}</p>}
      {sel === s.loc ? <><Btn kind="main" on={() => go(sel === c.hq ? 'office' : 'scene')}>{sel === c.hq ? 'Your desk' : 'Look around'}</Btn><div className="waits"><span>Wait here</span>{[15, 60].map((m) => <Btn key={m} on={() => void run(m, (x) => wait(c, x, m))}>{dur(m)}</Btn>)}</div></> : <Btn kind="main" on={() => void run(r.min, (x) => travel(c, x, sel)).then((x) => { if (x) { play('door'); go(sel === c.hq ? 'office' : 'scene'); } })}>Drive there <Cost min={r.min} s={s} /></Btn>}</> : <>
      <h2>How long would it take?</h2><p>Legal speeds, no traffic. It costs you nothing to work it out.</p>
      <label className="fld"><span>From</span><select value={A} onChange={(e) => setA(e.target.value)}>{known.map((k) => <option key={k.id} value={k.id}>{k.name}</option>)}</select></label><label className="fld"><span>To</span><select value={B} onChange={(e) => setB(e.target.value)}>{known.map((k) => <option key={k.id} value={k.id}>{k.name}</option>)}</select></label><label className="fld"><span>Leaving at</span><input type="time" value={at} onChange={(e) => setAt(e.target.value || '21:00')} /></label>
      <ol className="legs">{j.path.map((id, i) => <li key={id}><b>{clock(mins(at) + route(c, A, id).min)}</b> {I.loc.get(id)!.id in s.places ? I.loc.get(id)!.name : 'Junction'}{i > 0 && <i>{route(c, j.path[i - 1], id).min} min</i>}</li>)}</ol><p className="sum">{j.min} minutes in all</p></>}</aside>
  </Desk>;
}
export const TopBar = () => {
  const { c, s, go, nav, save, I } = useGame(), d = deadline(s), left = d === Infinity ? null : Math.max(0, s.days - dayOf(s.now)), over = s.now >= d, out = s.reqs.filter((r) => !r.done).length, late = isLate(s);
  return <header className="top"><button className="now" onClick={() => go('calendar')}><b className={cx(late && 'late')}>{clock(s.now)}</b><span>{dayName(s.now)}, day {dayOf(s.now)}{d !== Infinity && ` of ${s.days}`}</span></button><button className="where" onClick={() => go(s.loc === c.hq ? 'office' : 'scene')}>{I.loc.get(s.loc)!.short ?? I.loc.get(s.loc)!.name}</button>
    <span className="gap" />{over ? <button className="warn" onClick={() => go('submit')}>The deadline has passed</button> : left === 0 ? <button className="warn" onClick={() => go('submit')}>Due at 19:00</button> : out > 0 ? <button className="soft" onClick={() => go('lab')}>{out} {out === 1 ? 'request' : 'requests'} out</button> : null}
    {save.st === 'failed' && <button className="warn" onClick={() => go('options')}>Not saved</button>}<button className={cx('gear', nav.to === 'options' && 'on')} onClick={() => go('options')} aria-label="Options"><Icon n="gear" /></button></header>;
};
const BAR: [string, string, string][] = [['office', 'Office', 'office'], ['map', 'Map', 'map'], ['evidence', 'Evidence', 'evidence'], ['people', 'People', 'people'], ['board', 'Board', 'board'], ['timeline', 'Timeline', 'timeline'], ['tapes', 'Recordings', 'tapes'], ['lab', 'Requests', 'lab'], ['notes', 'Notebook', 'notes']];
export const NavBar = () => { const { nav, go, s, c } = useGame(), un = s.inbox.filter((m) => !m.read).length, away = s.loc !== c.hq; const xs = [...(away ? [['scene', 'Here', 'eye'] as [string, string, string]] : []), ...BAR]; useKeys((k) => (/^[0-9]$/.test(k) ? press('.bar .b', k === '0' ? 9 : +k - 1) : false), 0); return <nav className="bar">{xs.map(([id, l, i], n) => <button key={id} className={cx('b', nav.to === id && 'on')} onClick={() => go(id)}><Icon n={i} /><span>{l}</span><kbd>{(n + 1) % 10}</kbd>{id === 'lab' && un > 0 && <i>{un}</i>}</button>)}</nav>; };
export { stamp, T, useMemo };
export type { View };
