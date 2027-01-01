import { useEffect, useRef, useState } from 'react';
import type { Approach, Line, Person } from '../engine/types';
import { APPROACH, approach, ask, endInterview, has, ivCost, route, show, startInterview, suspects, topicsOf, travel, whereIs } from '../engine/engine';
import { clock, stamp } from '../engine/time';
import { art } from './art';
import { Btn, Cost, Desk, Face, Icon, cx, spotOn } from './bits';
import { look } from './keys';
import { useGame } from './store';
import { ambience, play } from './sound';

export function People() {
  const { c, s, nav, go } = useGame(), known = c.people.filter((p) => p.id in s.pe).sort((a, b) => s.pe[a.id] - s.pe[b.id]), id = nav.a && nav.a in s.pe ? nav.a : undefined, sus = new Set(suspects(c, s).map((p) => p.id)); useEffect(() => ambience('office'), []);
  return <Desk title="People" sub={`${known.length} names so far`} cls="peopledesk">
    <div className={cx('faces', id && 'narrow')}>{known.map((p) => { const w = whereIs(c, s, p); return <button key={p.id} className={cx('mug', id === p.id && 'on')} onClick={() => go('people', p.id)}><Face id={p.portrait} /><b>{p.name}</b><small>{p.rel}</small>{sus.has(p.id) && <em className="sus">Suspect</em>}{p.topics && w?.loc === s.loc && <em>Here now</em>}</button>; })}</div>
    {id && <PersonFile p={known.find((x) => x.id === id)!} />}</Desk>;
}
function PersonFile({ p }: { p: Person }) {
  const g = useGame(), { c, s, I, go, run, edit, say } = g, w = whereIs(c, s, p), iv = s.iv[p.id], here = w?.loc === s.loc, barred = (iv?.barredUntil ?? 0) > s.now, formalOk = p.formal !== false && p.topics && has(c, s, p.formal), [ses, setSes] = useState<number | null>(null), pinned = s.board.nodes.some((n) => n.ref === 'pe:' + p.id);
  useEffect(() => setSes(null), [p.id]); const wl = w && I.loc.get(w.loc), known = w && w.loc in s.places;
  const begin = (formal: boolean) => void run(ivCost(formal), (x) => { const y = formal ? { ...x, loc: c.hq } : x; return startInterview(c, y, p.id, formal); }, { quiet: true }).then((x) => { if (x) { play('door'); go('talk'); } });
  const sts = Object.keys(s.st).filter((x) => I.st.get(x)!.who === p.id);
  return <article className="pfile"><div className="pf-top"><Face id={p.portrait} /><div><h2>{p.name}</h2><p className="role">{p.role}</p><dl className="facts"><div><dt>Age</dt><dd>{p.age}</dd></div><div><dt>Work</dt><dd>{p.job}</dd></div>{p.addr && <div><dt>Address</dt><dd>{p.addr}</dd></div>}</dl></div></div>
    <ul className="bio">{p.bio.filter((b) => has(c, s, b.cond)).map((b, i) => <li key={i}>{b.text}</li>)}</ul>
    {p.topics && <div className="meet">{barred ? <p>They’ve had enough of you for now. Try again after {clock(iv.barredUntil!)}.</p> : here ? <Btn kind="main" on={() => begin(false)}>{iv?.sessions.length ? 'Speak to them again' : 'Interview them here'} <Cost min={45} s={s} /></Btn> : known ? <Btn on={() => void run(route(c, s.loc, w.loc).min, (x) => travel(c, x, w.loc)).then((x) => x && (play('door'), go(w.loc === c.hq ? 'people' : 'scene', w.loc === c.hq ? p.id : undefined)))}>Go to {wl!.name} <Cost min={route(c, s.loc, w.loc).min} s={s} /></Btn> : <p>{w ? 'You don’t know where they are at the moment.' : 'Nobody can reach them at this hour.'}</p>}
      {!barred && p.formal !== false && (formalOk ? <Btn on={() => begin(true)}>Ask them to come in <Cost min={90} s={s} /></Btn> : p.refuse && <p className="ref">{p.refuse}</p>)}{p.formal === false && !here && p.refuse && <p className="ref">{p.refuse}</p>}</div>}
    <div className="row">{pinned ? <Btn icon="pin" on={() => go('board', 'wall')}>On the wall</Btn> : <Btn icon="pin" on={() => { edit((x) => { x.board.nodes.push({ id: 'n' + x.rev, kind: 'person', ref: 'pe:' + p.id, ...spotOn(x), r: (x.rev % 5) - 2 }); }); play('pin'); say({ title: 'Pinned to the wall' }); }}>Pin to the wall</Btn>}<Btn icon="timeline" on={() => go('timeline', p.id)}>Their timeline</Btn>{suspects(c, s).some((x) => x.id === p.id) && <Btn icon="board" on={() => go('board', 'file:' + p.id)}>On the board</Btn>}</div>
    {sts.length > 0 && <section className="said"><h3>What they’ve told you</h3><ul>{sts.map((x) => <li key={x}><button onClick={() => g.open('st:' + x)}>{I.st.get(x)!.text}</button></li>)}</ul></section>}
    {iv?.sessions.length > 0 && <section className="said"><h3>Transcripts</h3><div className="tabs">{iv.sessions.map((x, i) => <button key={i} className={cx(ses === i && 'on')} onClick={() => setSes(ses === i ? null : i)}>{stamp(x.at)}</button>)}</div>{ses !== null && iv.sessions[ses] && <div className="sheet transcript"><header><h3>{p.name}</h3><div className="sub">{iv.sessions[ses].where}, {stamp(iv.sessions[ses].at)}. Tap a line to highlight it.</div></header>{iv.sessions[ses].lines.map((l, i) => <p key={i} className={cx(l.w, l.hi && 'hi')} onClick={() => edit((x) => { const q = x.iv[p.id].sessions[ses].lines[i]; q.hi = !q.hi; })}>{l.w === 'you' && <b>You </b>}{l.w === 'them' && <b>{p.name.split(' ')[0]} </b>}{l.t}</p>)}</div>}</section>}
  </article>;
}

const ORDER: Approach[] = ['reassure', 'clarify', 'silence', 'corroborate', 'press'];
export function Talk() {
  const { c, s, I, run, go, pick, edit, say, set, you } = useGame(), t = s.talking, [last, setLast] = useState(t?.who), end = useRef<HTMLDivElement>(null), [cat, setCat] = useState<string | null>(null), [seen, setSeen] = useState(0);
  useEffect(() => { if (t) setLast(t.who); }, [t]); useEffect(() => { ambience('talk'); }, []);
  const p = I.pe.get(t?.who ?? last ?? c.people.find((x) => x.topics)!.id)!, iv = s.iv[p.id], ses = iv?.sessions[iv.sessions.length - 1], n = ses?.lines.length ?? 0;
  useEffect(() => { if (seen >= n) return; const l = ses!.lines[seen], id = window.setTimeout(() => setSeen((x) => x + 1), set.calm ? 0 : l.w === 'you' ? 150 : 420 + Math.min(900, (ses!.lines[seen - 1]?.t.length ?? 0) * 9)); return () => clearTimeout(id); }, [seen, n]);
  useEffect(() => { end.current?.scrollIntoView({ block: 'end', behavior: set.calm ? 'auto' : 'smooth' }); }, [seen]);
  if (!ses) return null; const ready = seen >= n, tops = topicsOf(c, s, p), cats = [...new Set(tops.map((x) => x.cat))], isNew = (x: (typeof tops)[0]) => !iv.asked[x.id], cur = cat && cats.includes(cat) ? cat : cats.find((k) => tops.some((x) => x.cat === k && isNew(x))) ?? cats[0], loc = I.loc.get(s.loc)!;
  const act = (f: Parameters<typeof run>[1]) => { if (!ready) { setSeen(n); return; } play('tap'); void run(0, f); };
  const present = async () => { const k = await pick({ title: `Show ${p.name.split(' ')[0]} something`, max: 1 }); if (k?.[0]) { play('paper'); void run(0, (x) => show(c, x, k[0], look(c, x, k[0]).name)); } };
  const pinSt = (st: string) => { edit((x) => { if (!x.board.nodes.some((q) => q.ref === 'st:' + st)) x.board.nodes.push({ id: 'n' + x.rev, kind: 'statement', ref: 'st:' + st, ...spotOn(x), r: (x.rev % 5) - 2 }); }); play('pin'); say({ title: 'Pinned to the wall' }); };
  const bg = ses.formal ? 'interview_room' : loc.views[0]?.img ?? 'interview_room';
  return <section className="talk"><img className="tbg" src={art(bg)} alt="" />
    <div className="who"><Face id={p.portrait} /><div><h1>{p.name}</h1><p>{p.role}</p></div></div>
    <div className="script" onClick={() => !ready && setSeen(n)}><div className="lines">{ses.lines.slice(0, seen).map((l: Line, i) => <div key={i} className={cx('ln', l.w)}><p>{l.w === 'them' ? you(l.t) : l.t}</p>{l.st && <span className="got"><button onClick={() => pinSt(l.st!)}><Icon n="pin" />{s.board.nodes.some((q) => q.ref === 'st:' + l.st) ? 'Pinned' : 'Pin'}</button></span>}</div>)}{!ready && <div className="ln wait"><i /><i /><i /></div>}<div ref={end} /></div></div>
    {t ? <div className="asks"><div className="tabs">{cats.map((k) => <button key={k} className={cx(cur === k && 'on')} onClick={() => setCat(k)}>{k}{tops.some((x) => x.cat === k && isNew(x)) && <i className="dot" />}</button>)}</div>
      <div className="qs">{tops.filter((x) => x.cat === cur).map((x) => <button key={x.id} className={cx('q', !isNew(x) && 'old', t.topic === x.id && 'cur')} onClick={() => act((y) => ask(c, y, x))}>{x.q}</button>)}</div>
      <div className="ways"><span>{t.topic ? 'And then' : 'Ask something first'}</span>{ORDER.map((a) => <Btn key={a} off={!t.topic} on={() => act((y) => approach(c, y, a))}>{APPROACH[a].label}</Btn>)}</div>
      <div className="row"><Btn kind="main" icon="evidence" on={present}>Show evidence</Btn><Btn on={() => { void run(0, (x) => endInterview(x)); go('people', p.id); }}>End the interview</Btn></div></div>
      : <div className="asks done"><p>{p.name.split(' ')[0]} has finished with you for now. The transcript is in their file.</p><div className="row"><Btn kind="main" on={() => go(s.loc === c.hq ? 'office' : 'scene')}>Leave the room</Btn><Btn on={() => go('people', p.id)}>Read it back</Btn></div></div>}
  </section>;
}
