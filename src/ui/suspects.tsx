import { useEffect, useRef, useState, type PointerEvent as PE } from 'react';
import type { Cat, Key } from '../engine/types';
import { bump, clone, helper, settle, suspects } from '../engine/engine';
import { ASK_MIN, CATN, CATS, consult, filed, locked, place, unplace } from '../engine/evaluate';
import { stamp } from '../engine/time';
import { Btn, Cost, Desk, Face, Icon, Thumb, cx } from './bits';
import { Wall } from './board';
import { BigBoard } from './bigboard';
import { useWide } from './wide';
import { look } from './keys';
import { useGame } from './store';
import { ambience, play } from './sound';
import { Hyps } from './theory';

export const ASK: Record<Cat, string> = { motive: 'Why would they?', means: 'Could they have done it that way?', opportunity: 'Could they have been there?' };
/** The board: who did it, and what proves it. The wall and the theories are for thinking. */
export function Board() {
  const { nav, go } = useGame(), wide = useWide(), tab = nav.a === 'wall' ? 'wall' : nav.a === 'hyps' ? 'hyps' : 'sus'; useEffect(() => ambience('office'), []);
  if (wide && tab !== 'hyps') return <BigBoard key={nav.b ?? nav.a ?? ''} put={nav.a === 'put' ? nav.b : undefined} first={nav.a?.startsWith('file:') ? nav.a.slice(5) : undefined} />;
  const tabs = <div className="tabs">{([['sus', wide ? 'The board' : 'Suspects', undefined], ['wall', 'Wall', 'wall'], ['hyps', 'Theories', 'hyps']] as const).filter(([k]) => !wide || k !== 'wall').map(([k, l, a]) => <button key={k} className={cx(tab === k && 'on')} onClick={() => go('board', a)}>{l}</button>)}</div>;
  return <Desk title="The board" cls={cx('boardpage', 't-' + tab)} right={tabs}>{tab === 'wall' ? <Wall /> : tab === 'hyps' ? <Hyps /> : <Suspects put={nav.a === 'put' ? nav.b : undefined} first={nav.a?.startsWith('file:') ? nav.a.slice(5) : undefined} />}</Desk>;
}
type Held = { k: Key; from?: Cat };
const KINDS = [['ev', 'Evidence'], ['st', 'Statements'], ['cap', 'Footage']] as const;
function Suspects({ put: putK, first }: { put?: string; first?: string }) {
  const { c, s, edit, put, run, open, go, say } = useGame(), sus = suspects(c, s), [who, setWho] = useState(first ?? s.view?.who ?? sus[0]?.id), p = sus.find((x) => x.id === who) ?? sus[0];
  const [held, setHeld] = useState<Held | null>(putK ? { k: putK } : null), [all, setAll] = useState(false), [kind, setKind] = useState<'ev' | 'st' | 'cap'>((putK?.split(':')[0] as 'ev') ?? 'ev'), [every, setEvery] = useState(false), [drag, setDrag] = useState<{ x: number; y: number; over?: Cat } | null>(null), st = useRef<{ k: Held; x: number; y: number; on: boolean; id: number } | null>(null), skip = useRef(false);
  if (!p) return <div className="corkb empty"><p>Nobody to suspect yet.{c.coach && ' Once something points at a person, their photograph goes up here. Until then, there’s the wall.'}</p></div>;
  const on = (k: Key) => CATS.filter((q) => filed(s, p.id, q).includes(k)), keys: Record<string, Key[]> = { ev: Object.keys(s.ev).map((x) => 'ev:' + x).reverse(), st: Object.keys(s.st).map((x) => 'st:' + x).reverse(), cap: Object.keys(s.caps).map((x) => 'cap:' + x).reverse() }, left = (k: string) => keys[k].filter((x) => !on(x).length), xs = every ? keys[kind] : left(kind);
  const drop = (h: Held, cat: Cat) => {
    if (h.from === cat) { setHeld(null); return; } const x = clone(s), whos = all && !h.from ? sus.map((q) => q.id) : [p.id];
    if (h.from) unplace(x, p.id, h.from, h.k); place(x, whos, cat, h.k); settle(c, x); put(bump(x)); play('pin'); setHeld(null); setAll(false); if (whos.length > 1) say({ title: `Under ${CATN[cat].toLowerCase()} for everybody` });
  };
  const over = (x: number, y: number) => document.elementsFromPoint(x, y).map((e) => (e as HTMLElement).closest<HTMLElement>('[data-zone]')?.dataset.zone).find(Boolean) as Cat | undefined;
  /** Drag upwards to carry a card to the board. Sideways still scrolls the tray. */
  const carry = (h: Held) => ({
    onPointerDown: (e: PE) => { if (e.button) return; st.current = { k: h, x: e.clientX, y: e.clientY, on: false, id: e.pointerId }; },
    onPointerMove: (e: PE) => { const d = st.current; if (!d || d.id !== e.pointerId) return; const dx = e.clientX - d.x, dy = e.clientY - d.y; if (!d.on) { if (Math.hypot(dx, dy) < 9) return; if (e.pointerType === 'touch' && !h.from && Math.abs(dx) > Math.abs(dy)) { st.current = null; return; } d.on = true; (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); setHeld(h); } setDrag({ x: e.clientX, y: e.clientY, over: over(e.clientX, e.clientY) }); },
    onPointerUp: (e: PE) => { const d = st.current; st.current = null; if (!d?.on) return; skip.current = true; setTimeout(() => { skip.current = false; }, 50); setDrag(null); const z = over(e.clientX, e.clientY); if (z) drop(d.k, z); else setHeld(null); },
    onPointerCancel: () => { st.current = null; setDrag(null); },
  });
  const tap = (h: Held) => { if (skip.current) return; play('tap'); setHeld(held?.k === h.k && held.from === h.from ? null : h); };
  const view = s.view?.who === p.id ? s.view : null, hn = helper(c).split(' ')[1], n = (id: string) => id.split(' ')[0];
  return <div className={cx('susb', held && 'carrying')}>
    <nav className="lineup">{sus.map((x) => <button key={x.id} className={cx(x.id === p.id && 'on')} onClick={() => { setWho(x.id); if (held?.from) setHeld(null); play('tap'); }}><Face id={x.portrait} /><span>{n(x.name)}</span></button>)}</nav>
    <div className="corkb"><header className="sushead"><div className="pinned"><Face id={p.portrait} /><b>{p.name}</b></div><div className="susay">{view ? <p className="hsay"><Face id={c.people.find((q) => q.id === 'iris')!.portrait} /><span><small>{hn}, {stamp(view.at)}</small>{view.text.join(' ')}</span></p> : <p className="soft">{p.rel}</p>}<div className="row"><Btn on={() => void run(ASK_MIN, (x) => consult(c, x, p.id)).then((x) => x && play('paper'))}>Ask {hn} how it looks <Cost min={ASK_MIN} /></Btn><Btn kind="red" on={() => go('submit', p.id)}>Charge {n(p.name)}</Btn></div></div></header>
      <svg className="bstr" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">{[17, 50, 83].map((x) => <path key={x} d={`M8 0Q${(8 + x) / 2} 16 ${x} 20`} />)}</svg>
      <div className="zones">{CATS.map((q) => { const ks = filed(s, p.id, q), has = held && ks.includes(held.k) && held.from !== q; return <section key={q} data-zone={q} className={cx('zone', q, drag?.over === q && 'hot', held && !has && 'can')} onClick={(e) => { if (held && !has && !(e.target as HTMLElement).closest('.thumb')) drop(held, q); }}>
        <header><h2>{CATN[q]}</h2>{locked(c, s, p.id, q) ? <b className="lockst">LOCKED</b> : <span>{ASK[q]}</span>}</header>
        <div className="zin2">{ks.map((k) => <div key={k} className={cx('zc', held?.k === k && held.from === q && 'up')} {...carry({ k, from: q })}><Thumb k={k} small on={() => tap({ k, from: q })} sel={held?.k === k && held.from === q} /></div>)}{held && !has && held.from !== q && <button className="putb" onClick={(e) => { e.stopPropagation(); drop(held, q); }}><Icon n="plus" />{held.from ? 'Move here' : 'Put it here'}</button>}{has && <p className="soft">It’s here already</p>}{!held && !ks.length && <p className="zmt">Nothing here yet</p>}</div></section>; })}</div></div>
    <div className="tray2">{held && !drag ? <div className="heldbar"><Thumb k={held.k} small on={() => open(held.k)} /><div><b>{look(c, s, held.k).name}</b><div className="row"><Btn icon="eye" on={() => open(held.k)}>Look at it</Btn>{held.from ? <Btn icon="bin" on={() => { edit((x) => unplace(x, p.id, held.from!, held.k)); setHeld(null); play('paper'); }}>Take it down</Btn> : sus.length > 1 && <button type="button" role="switch" aria-checked={all} className={cx('switch', all && 'on')} onClick={() => setAll(!all)}><span><b>For every suspect</b></span><i /></button>}<Btn on={() => setHeld(null)}>Put it back</Btn></div></div></div>
      : <><div className="tabs">{KINDS.map(([k, l]) => <button key={k} className={cx(kind === k && 'on')} onClick={() => setKind(k)}>{l} <i>{every ? keys[k].length : left(k).length}</i></button>)}<button className="evry" role="switch" aria-checked={every} onClick={() => setEvery(!every)}>{every ? 'Showing everything' : `Not on ${n(p.name)}’s board yet`}</button></div>
        <div className="strip">{xs.map((k) => <div key={k} className="sc" {...carry({ k })}><Thumb k={k} small on={() => tap({ k })} /></div>)}{!xs.length && <p className="none">{keys[kind].length ? 'It’s all on the board.' : kind === 'cap' ? 'Frames you capture from recordings wait here.' : kind === 'st' ? 'What people tell you waits here.' : 'What you find waits here.'}</p>}</div></>}</div>
    {held && drag && <div className="ghost" style={{ left: drag.x, top: drag.y }}><Thumb k={held.k} small on={() => undefined} /></div>}
  </div>;
}
