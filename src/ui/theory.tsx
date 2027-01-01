import { useEffect, useState } from 'react';
import type { Hyp } from '../engine/types';
import { bump, clone, insight, suspects } from '../engine/engine';
import { Btn, Desk, Face, Icon, Thumb, cx } from './bits';
import { look } from './keys';
import { useGame } from './store';
import { ambience, play } from './sound';

const CATS: [string, string, string][] = [['motive', 'Motive', 'Why would they?'], ['means', 'Means', 'Could they have done it that way?'], ['opportunity', 'Opportunity', 'Could they have been there?'], ['alibi', 'Alibi', 'What supports or undermines where they say they were?'], ['incriminating', 'Against them', 'What ties them to it?'], ['exculpatory', 'For them', 'What suggests that it wasn’t them?']];
export function Theory() {
  const { nav } = useGame(), [tab, setTab] = useState<'sus' | 'hyps'>(nav.a === 'hyps' ? 'hyps' : 'sus'); useEffect(() => ambience('office'), []);
  return <Desk title="Suspects and theories" cls="theory" right={<div className="tabs"><button className={cx(tab === 'sus' && 'on')} onClick={() => setTab('sus')}>Suspect files</button><button className={cx(tab === 'hyps' && 'on')} onClick={() => setTab('hyps')}>Theories</button></div>}>{tab === 'sus' ? <Files attach={nav.a === 'file' ? nav.b : undefined} first={nav.a?.startsWith('file:') ? nav.a.slice(5) : undefined} /> : <Hyps />}</Desk>;
}
function Files({ attach, first }: { attach?: string; first?: string }) {
  const { c, s, edit, pick, open } = useGame(), sus = suspects(c, s), [who, setWho] = useState(first ?? sus[0]?.id), [hold, setHold] = useState(attach), f = s.files[who] ?? {}, p = sus.find((x) => x.id === who);
  const putK = (cat: string, ks: string[]) => { edit((x) => { (x.files[who] ??= {})[cat] = ks; }); play('paper'); };
  if (!p) return <p className="none">Nobody to suspect yet. A file opens here when something points at a person.</p>;
  return <div className="sfile"><div className="suspects tabsv">{sus.map((x) => <button key={x.id} className={cx(x.id === who && 'on')} onClick={() => setWho(x.id)}><Face id={x.portrait} /><span>{x.name}</span></button>)}</div>
    <div className="manila"><header><h2>{p.name}</h2><p>{p.rel}</p></header>{hold && <div className="holding"><Thumb k={hold} small on={() => open(hold)} /><p>Choose where this goes in {p.name.split(' ')[0]}’s file.</p><Btn on={() => setHold(undefined)}>Put it away</Btn></div>}
      <div className="six">{CATS.map(([id, name, q]) => { const ks = f[id] ?? []; return <section key={id}><h3>{name}</h3><p>{q}</p><div className="grid mini">{ks.map((k) => <Thumb key={k} k={k} small on={() => open(k)} />)}</div>{hold ? <Btn kind="main" off={ks.includes(hold)} on={() => { putK(id, [...ks, hold]); setHold(undefined); }}>{ks.includes(hold) ? 'Already here' : 'Put it here'}</Btn> : <Btn icon="plus" on={() => void pick({ title: `${p.name}: ${name.toLowerCase()}`, note: q, chosen: ks, ok: 'File these' }).then((x) => x && putK(id, x))}>{ks.length ? 'Change' : 'Add'}</Btn>}</section>; })}</div></div></div>;
}
const ST: Hyp['status'][] = ['Proposed', 'Supported', 'Challenged', 'Abandoned', 'In the case'], DID = ['lied about', 'was at', 'was driving', 'knew about', 'met', 'owed money to', 'was hiding', 'could not have been at', 'staged', 'wasn’t'];
function Hyps() {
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
export { look };
