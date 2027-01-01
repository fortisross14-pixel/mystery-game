import { useState } from 'react';
import type { Hyp } from '../engine/types';
import { bump, clone, insight } from '../engine/engine';
import { Btn, Icon, Thumb, cx } from './bits';
import { useGame } from './store';
import { play } from './sound';

const ST: Hyp['status'][] = ['Proposed', 'Supported', 'Challenged', 'Abandoned', 'In the case'], DID = ['lied about', 'was at', 'was driving', 'knew about', 'met', 'owed money to', 'was hiding', 'could not have been at', 'staged', 'wasn’t'];
export function Hyps() {
  const { c, s, I, edit, put, pick, open, say } = useGame(), [a, setA] = useState(''), [v, setV] = useState(DID[0]), [b, setB] = useState(''), [free, setFree] = useState('');
  const add = (t: string) => { if (!t.trim()) return; edit((x) => { x.hyps.unshift({ id: 'h' + x.rev, text: t.trim(), status: 'Proposed', pro: [], con: [] }); }); play('paper'); setFree(''); };
  const attach = async (h: Hyp, side: 'pro' | 'con') => { const ks = await pick({ title: side === 'pro' ? 'What supports it?' : 'What argues against it?', note: h.text, chosen: h[side], ok: 'Attach these' }); if (!ks) return; const x = clone(s); x.hyps.find((y) => y.id === h.id)![side] = ks; const got = insight(c, x); put(bump(x)); play('paper'); for (const n of got) say({ title: 'That gives you somewhere to go', text: n.text, kind: 'idea' }); };
  const nouns = [...c.people.filter((p) => p.id in s.pe).map((p) => p.name), ...c.locations.filter((l) => l.id in s.places).map((l) => l.name), 'the time of death', 'the second glass', 'the money', 'the car', 'where they were'];
  void I;
  return <div className="hyps"><div className="newhyp"><div className="build"><select value={a} onChange={(e) => setA(e.target.value)} aria-label="Who"><option value="">Who or what?</option>{nouns.map((n) => <option key={n}>{n}</option>)}</select><select value={v} onChange={(e) => setV(e.target.value)} aria-label="Did what">{DID.map((n) => <option key={n}>{n}</option>)}</select><select value={b} onChange={(e) => setB(e.target.value)} aria-label="To what"><option value="">What?</option>{nouns.map((n) => <option key={n}>{n}</option>)}</select><Btn off={!a || !b} on={() => add(`${a[0].toUpperCase() + a.slice(1)} ${v} ${b}.`)}>Propose it</Btn></div>
    <form className="build" onSubmit={(e) => { e.preventDefault(); add(free); }}><input value={free} maxLength={140} placeholder="Or put it in your own words" onChange={(e) => setFree(e.target.value)} /><Btn kind="main" off={!free.trim()} on={() => add(free)}>Propose it</Btn></form></div>
    {s.hyps.map((h) => <article key={h.id} className={cx('hyp', h.status.replace(/ /g, '').toLowerCase())}><header><h2>{h.text}</h2><select value={h.status} onChange={(e) => edit((x) => { x.hyps.find((y) => y.id === h.id)!.status = e.target.value as Hyp['status']; })} aria-label="Status">{ST.map((x) => <option key={x}>{x}</option>)}</select><button className="x" aria-label="Throw it away" onClick={() => edit((x) => { x.hyps = x.hyps.filter((y) => y.id !== h.id); })}><Icon n="bin" /></button></header>
      <div className="sides">{(['pro', 'con'] as const).map((k) => <section key={k} className={k}><h3>{k === 'pro' ? 'For' : 'Against'}</h3><div className="grid mini">{h[k].map((x) => <Thumb key={x} k={x} small on={() => open(x)} />)}</div><Btn icon="plus" on={() => void attach(h, k)}>{h[k].length ? 'Change' : 'Attach'}</Btn></section>)}</div></article>)}
    {!s.hyps.length && <p className="none">Write down what you think happened, even if it’s wrong. Then look for what would prove it, and what would sink it.</p>}</div>;
}
