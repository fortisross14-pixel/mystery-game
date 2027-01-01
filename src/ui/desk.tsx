import { useEffect, useMemo, useState } from 'react';
import type { Request } from '../engine/types';
import { DEPT, capacity, deadline, endDay, has, phone, request, requestState, running, warrant, isLate, extend } from '../engine/engine';
import { DAY, T, clock, dayOf, dayName, dur, stamp } from '../engine/time';
import { FROM, commendations, rank, reputation, standing, RANKS } from '../engine/career';
import { Btn, Cost, Desk, Face, Icon, Sheet, Thumb, cx } from './bits';
import { look } from './keys';
import { art } from './art';
import { useGame } from './store';
import { ambience, play } from './sound';

export const leadsOf = (c: ReturnType<typeof useGame>['c'], s: ReturnType<typeof useGame>['s']) => c.leads.filter((l) => has(c, s, [l.cond]) && !(l.until && has(c, s, [l.until])));

// ---------------------------------------------------------------- evidence shelf
export function Evidence() {
  const { c, s, I, open } = useGame(), [f, setF] = useState('All'), [q, setQ] = useState(''), ids = Object.keys(s.ev).reverse(), cats = ['All', ...new Set(ids.map((i) => I.ev.get(i)!.cat))].sort((a, b) => (a === 'All' ? -1 : b === 'All' ? 1 : a.localeCompare(b))); useEffect(() => ambience('office'), []);
  const [what, setWhat] = useState<'ev' | 'st' | 'cap'>('ev'), xs = what === 'ev' ? ids.filter((i) => f === 'All' || I.ev.get(i)!.cat === f).map((i) => 'ev:' + i) : what === 'st' ? Object.keys(s.st).reverse().map((i) => 'st:' + i) : Object.keys(s.caps).reverse().map((i) => 'cap:' + i);
  return <Desk title="Evidence" sub={`${ids.length} items logged`} right={<input type="search" placeholder="Find" value={q} onChange={(e) => setQ(e.target.value)} />}>
    <div className="tabs"><button className={cx(what === 'ev' && 'on')} onClick={() => setWhat('ev')}>Exhibits <i>{ids.length}</i></button><button className={cx(what === 'st' && 'on')} onClick={() => setWhat('st')}>Statements <i>{Object.keys(s.st).length}</i></button><button className={cx(what === 'cap' && 'on')} onClick={() => setWhat('cap')}>Camera frames <i>{Object.keys(s.caps).length}</i></button>{what === 'ev' && <select value={f} onChange={(e) => setF(e.target.value)} aria-label="Kind">{cats.map((x) => <option key={x}>{x}</option>)}</select>}</div>
    <div className={cx('grid', what)}>{xs.filter((k) => { const l = look(c, s, k); return !q || (l.name + l.sub + (k.startsWith('ev:') ? I.ev.get(k.slice(3))!.desc + (s.ev[k.slice(3)].note ?? '') : '')).toLowerCase().includes(q.toLowerCase()); }).map((k) => <Thumb key={k} k={k} on={() => open(k)} />)}{!xs.length && <p className="none">{what === 'st' ? 'What people tell you is kept here, word for word.' : what === 'cap' ? 'Frames you capture from recordings are kept here.' : 'Nothing yet.'}</p>}</div></Desk>;
}

// ---------------------------------------------------------------- requests, results, warrants
export function Lab() {
  const g = useGame(), { c, s, I, run, edit, open, pick, say, nav, profile, you } = g, [tab, setTab] = useState(nav.a ?? (s.inbox.some((m) => !m.read) ? 'in' : 'ask')), [who, setWho] = useState<string | null>(null), [keys, setKeys] = useState<string[]>([]); useEffect(() => ambience('office'), []);
  const un = s.inbox.filter((m) => !m.read).length, [mid, setMid] = useState<string | null>(null), m = s.inbox.find((x) => x.id === mid) ?? null;
  const openMail = (id: string) => { setMid(id); play('paper'); edit((x) => { const q = x.inbox.find((y) => y.id === id)!; q.read = true; }); };
  const list = (d: Request['dept']) => c.requests.filter((r) => r.dept === d).map((r) => ({ r, q: requestState(c, s, r) })).filter((x) => x.q !== 'hidden');
  const sus = c.people.filter((p) => p.suspect && p.id in s.pe);
  return <Desk title="In-tray and requests" cls="labdesk" right={<div className="tabs"><button className={cx(tab === 'in' && 'on')} onClick={() => setTab('in')}>In-tray{un > 0 && <i className="n">{un}</i>}</button><button className={cx(tab === 'ask' && 'on')} onClick={() => setTab('ask')}>Requests</button><button className={cx(tab === 'war' && 'on')} onClick={() => setTab('war')}>Warrants</button></div>}>
    {tab === 'in' && <div className="mail"><ul>{s.inbox.map((x) => <li key={x.id}><button className={cx(!x.read && 'un', mid === x.id && 'on')} onClick={() => openMail(x.id)}><b>{x.title}</b><span>{x.from}</span><time>{stamp(x.t)}</time></button></li>)}{!s.inbox.length && <li className="none">Nothing in yet. Results and messages land here.</li>}</ul>
      {m ? <div className="memo"><article className="sheet note"><header><h3>{m.title}</h3><div className="sub">{m.from}, {stamp(m.t)}</div></header><p>{you(m.text)}</p></article>{m.ev && m.ev.length > 0 && <div className="grid mini">{m.ev.map((e) => <Thumb key={e} k={'ev:' + e} on={() => open('ev:' + e)} />)}</div>}</div> : s.inbox.length > 0 && <p className="none">Pick something up to read it.</p>}</div>}
    {tab === 'ask' && <div className="trays">{(['lab', 'records', 'assistant'] as const).map((d) => { const xs = list(d), on = running(c, s, d).length, cap = capacity(s, d), ord = { open: 0, running: 1, expired: 2, done: 3, hidden: 4 }; return <section key={d} className="tray"><h2>{DEPT[d]}</h2><p className="slots">{Array.from({ length: cap }, (_, i) => <i key={i} className={cx(i < on && 'busy')} />)}<span>{on < cap ? `${cap - on} of ${cap} free` : 'No room until something finishes'}</span></p>
      {xs.sort((a, b) => ord[a.q] - ord[b.q]).map(({ r, q }) => { const rr = s.reqs.find((x) => x.id === r.id); return <div key={r.id} className={cx('req', q)}><div><b>{r.name}</b><p>{q === 'open' ? r.blurb : q === 'running' ? `Due ${stamp(rr!.due)}` : q === 'expired' ? r.expired ?? 'Too late.' : 'Finished'}</p></div>{q === 'open' && <Btn off={on >= cap} on={() => void run(5, (x) => request(c, x, r.id)).then((x) => { if (x) { play('stamp'); say({ title: `${r.name}: sent`, text: `Due ${stamp(x.reqs.at(-1)!.due)}.` }); } })}>Send <i className="cost">{r.hours} h</i></Btn>}</div>; })}{!xs.length && <p className="none">Nothing to ask them for yet.</p>}</section>; })}</div>}
    {tab === 'war' && <div className="warr"><article className="sheet form"><header><h3>APPLICATION FOR A WARRANT</h3><div className="sub">To Judge Amara Voss, in chambers, from {profile.name || s.detective}</div></header><p>A warrant lets you search a home and seize what you find. The judge wants reasons, not instincts.</p>
      <h4>Whose home?</h4><div className="suspects">{sus.map((p) => <button key={p.id} className={cx(who === p.id && 'on')} onClick={() => setWho(p.id)} disabled={('warrant_' + p.id) in s.fl}><Face id={p.portrait} /><span>{p.name}{('warrant_' + p.id) in s.fl && <em>Granted</em>}</span></button>)}</div>
      <h4>On what grounds?</h4><div className="grid mini">{keys.map((k) => <Thumb key={k} k={k} small on={() => open(k)} />)}</div><Btn icon="plus" on={() => void pick({ title: 'Grounds for the warrant', note: 'Attach what ties this person to the crime.', chosen: keys, max: 8, ok: 'Attach these' }).then((x) => x && setKeys(x))}>{keys.length ? 'Change the grounds' : 'Attach evidence'}</Btn>
      <div className="signrow"><Btn kind="main" off={!who || !keys.length} on={() => void run(60, (x) => { const r = warrant(c, x, who!, keys); void g.ask({ title: r.ok ? 'Granted' : 'Refused', text: r.text, yes: r.ok ? 'Good' : 'Back to work', no: '' }); return r.s; }, { quiet: true }).then((x) => x && play('stamp'))}>Put it before the judge <Cost min={60} s={s} /></Btn></div></article></div>}
    {void I}</Desk>;
}

// ---------------------------------------------------------------- telephone
export function Phone() {
  const { c, s, run, you } = useGame(), [on, setOn] = useState<string | null>(null), [n, setN] = useState(0), h = (s.now % DAY) / 60, xs = c.calls.filter((k) => has(c, s, k.cond) || ('call:' + k.id) in s.did), k = c.calls.find((x) => x.id === on); useEffect(() => ambience('office'), []);
  useEffect(() => { if (!k || n >= k.lines.length) return; const t = setTimeout(() => setN(n + 1), n ? 900 : 500); return () => clearTimeout(t); }, [on, n]);
  return <Desk title="Telephone" sub="Numbers you’ve come across" cls="phonedesk"><ul className="nums">{xs.map((x) => { const done = ('call:' + x.id) in s.did, shut = !done && x.hours && (h < x.hours[0] || h >= x.hours[1]); return <li key={x.id} className={cx(on === x.id && 'on')}><b>{x.name}</b>{done ? <Btn on={() => { setOn(x.id); setN(99); }}>Read it back</Btn> : shut ? <span className="shut">Answers from {x.hours![0]}:00 to {x.hours![1]}:00</span> : <Btn kind="main" icon="phone" on={() => { play('dial'); void run(x.min, (y) => phone(c, y, x)).then((y) => { if (y) { setN(0); setOn(x.id); } }); }}>Ring them <Cost min={x.min} /></Btn>}</li>; })}{!xs.length && <li className="none">You haven’t got anyone to ring yet. Shop stickers, letterheads and cards have a way of giving you numbers.</li>}</ul>
    {k && <div className="call">{k.lines.slice(0, n).map(([w, t], i) => <p key={i} className={cx('ln', w)}>{w === 'you' ? t : you(t)}</p>)}</div>}</Desk>;
}

// ---------------------------------------------------------------- calendar
export function Calendar() {
  const { c, s, go, ask, put } = useGame(), d = deadline(s), days = Array.from({ length: Math.max(s.relaxed ? dayOf(s.now) : s.days, dayOf(s.now)) }, (_, i) => i + 1); useEffect(() => ambience('office'), []);
  const due = s.reqs.filter((r) => !r.done), exp = [...c.footage.filter((f) => f.expires && (f.loc in s.places)).map((f) => ({ t: T(f.expires!), x: f.id in s.cctv ? null : `${f.name} is overwritten` })), ...c.requests.filter((r) => r.expires && requestState(c, s, r) === 'open').map((r) => ({ t: T(r.expires!), x: `Last chance: ${r.name.toLowerCase()}` }))].filter((e) => e.x);
  return <Desk title="The week" sub={s.relaxed ? 'Relaxed: there’s no deadline' : `Findings are due on ${dayName(d)} at 19:00`} right={!s.relaxed && !s.extended && dayOf(s.now) >= s.days - 1 ? <Btn on={() => void ask({ title: 'Ask for another day?', text: 'The Chief will give you one. It’ll be remembered when your work is reviewed.', yes: 'Ask for a day' }).then((y) => y && put(extend(s)))}>Ask for another day</Btn> : undefined}>
    <ol className="week">{days.map((n) => { const a = (n - 1) * DAY, log = s.inbox.filter((m) => m.t >= a && m.t < a + DAY).reverse(); return <li key={n} className={cx(dayOf(s.now) === n && 'today', dayOf(s.now) > n && 'past')}><header><b>{dayName(a)}</b><span>Day {n}</span></header>
      {log.slice(-7).map((m) => <p key={m.id}><time>{clock(m.t)}</time>{m.title}</p>)}{due.filter((r) => r.due >= a && r.due < a + DAY).map((r) => <p key={r.id} className="due"><time>{clock(r.due)}</time>{c.requests.find((x) => x.id === r.id)!.name} due</p>)}{exp.filter((e) => e.t >= a && e.t < a + DAY).map((e, i) => <p key={i} className="exp"><time>{clock(e.t)}</time>{e.x}</p>)}{n === s.days && !s.relaxed && <p className="exp"><time>19:00</time>Findings due</p>}</li>; })}</ol>
    <div className="row"><Btn kind="main" on={() => go('night')}>End the day</Btn></div></Desk>;
}

// ---------------------------------------------------------------- notebook, case file, sergeant
export function Notes() { const { s, edit } = useGame(); useEffect(() => ambience('office'), []); return <Desk title="Notebook" sub="Nobody else reads this"><textarea className="nbook" value={s.notes} placeholder={'What doesn’t make sense?'} onChange={(e) => edit((x) => { x.notes = e.target.value; })} spellCheck={false} /></Desk>; }
export function CaseFilePage() {
  const { c, s, I, open, go } = useGame(), v = c.people.find((p) => p.role === 'Victim')!, ls = leadsOf(c, s), first = (c.begin.ev ?? []); useEffect(() => ambience('office'), []);
  return <Desk title={`Case ${c.no}: ${c.title}`} sub="23-11-0418" cls="casedesk"><div className="folder"><div className="fl"><Face id={v.portrait} /><h2>{v.name}</h2><p>{v.job}. {v.age}. Found at home on Tuesday morning.</p><div className="grid mini">{first.map((e) => <Thumb key={e} k={'ev:' + e} on={() => open('ev:' + e)} />)}</div></div>
    <div className="fr"><h2>Open questions</h2><ul className="leads">{ls.map((l) => <li key={l.id}>{l.text}</li>)}{!ls.length && <li>None that you’ve written down.</li>}</ul><div className="row"><Btn icon="theory" on={() => go('theory')}>Suspects and theories</Btn><Btn kind="red" on={() => go('submit')}>Submit the case</Btn></div></div></div>{void I}</Desk>;
}
export function Iris() {
  const { c, s, edit, go, run, profile, you } = useGame(), from = FROM.find((x) => x[0] === profile.det?.from), op = [...c.opinions].reverse().find((o) => has(c, s, [o.cond])), ls = leadsOf(c, s), hs = c.hints.filter((h) => has(c, s, [h.cond]) && !has(c, s, [h.until])), [lvl, setLvl] = useState(0), [i, setI] = useState(0), h = hs[i % Math.max(1, hs.length)], list = running(c, s, 'assistant'); useEffect(() => ambience('office'), []); void run;
  const use = (n: number) => { const k = `${h.id}:${n}`; if (!(k in s.hinted)) edit((x) => { x.hints += n === 3 ? 2 : 1; x.hinted[k] = x.now; }); setLvl(n); play('paper'); };
  return <Desk title="Sgt. Iris Dunne" cls="irisdesk"><div className="iris"><Face id="iris" /><div className="says">
    {lvl === 0 && <>{from && dayOf(s.now) === 1 && <p className="lede">“{from[2]}”</p>}<blockquote>{you(op?.text ?? 'Kettle’s on. What do you need?')}</blockquote>{list.length > 0 && <p className="soft">She’s working on: {c.requests.find((r) => r.id === list[0].id)!.name.toLowerCase()}. Due {stamp(list[0].due)}.</p>}</>}
    {lvl === 1 && <><blockquote>“This is what we haven’t answered.”</blockquote><ul className="leads">{ls.map((l) => <li key={l.id}>{l.text}</li>)}{!ls.length && <li>Nothing outstanding. Either we’re done, or we’ve missed something.</li>}</ul></>}
    {lvl === 2 && h && <blockquote>“If it were me, I’d go back to this. {h.l2}”</blockquote>}{lvl === 3 && h && <blockquote>“All right. {h.l3}”</blockquote>}{lvl > 1 && !h && <blockquote>“I’ve nothing to add. You’re ahead of me.”</blockquote>}
    <div className="row"><Btn on={() => setLvl(1)}>What haven’t we answered?</Btn><Btn on={() => (h ? use(2) : setLvl(2))}>Where would you look again?</Btn>{lvl === 2 && h && <Btn on={() => use(3)}>Be blunt</Btn>}{lvl >= 2 && hs.length > 1 && <Btn kind="quiet" on={() => { setI(i + 1); setLvl(0); }}>Something else</Btn>}</div>
    <p className="soft">{s.hints ? 'Her steers are noted in your review.' : 'The list is free. Asking where to look counts a little against your independence.'}</p><Btn icon="lab" on={() => go('lab', 'ask')}>Give her a job</Btn></div></div></Desk>;
}

// ---------------------------------------------------------------- the end of the day
export function Night() {
  const { c, s, I, run: _r, put, go, open, edit } = useGame(), [focus, setF] = useState(s.focus ?? ''), [going, setGoing] = useState(false), d0 = (dayOf(s.now) - 1) * DAY, got = Object.keys(s.ev).filter((e) => s.ev[e].t >= d0), res = s.reqs.filter((r) => r.done && r.due >= d0), out = s.reqs.filter((r) => !r.done), ls = leadsOf(c, s), free = (['lab', 'records', 'assistant'] as const).filter((d) => running(c, s, d).length < capacity(s, d) && c.requests.some((r) => r.dept === d && requestState(c, s, r) === 'open')), left = s.relaxed ? null : s.days - dayOf(s.now), soon = [...c.footage.filter((f) => f.expires && f.loc in s.places && !(f.id in s.cctv) && T(f.expires) > s.now).map((f) => `${f.name} is wiped ${stamp(T(f.expires!))}.`)]; void _r; void edit; useEffect(() => ambience('office'), []);
  const name = (id: string) => I.req.get(id)!.name;
  const sleep = () => { setGoing(true); play('door'); setTimeout(() => { const n = endDay(c, s, focus); put(n); go('morning'); }, 1100); };
  return <section className={cx('night', going && 'going')}><img className="tbg" src={art('hq_office')} alt="" /><div className="nightin"><header><h1>{dayName(s.now)}, {clock(s.now)}</h1><p>{left === null ? 'No deadline.' : left <= 0 ? 'This is the last day.' : `${left} ${left === 1 ? 'day' : 'days'} left after today.`}</p></header>
    <div className="iris3"><Face id="iris" /><blockquote>{s.now < d0 + 17 * 60 ? '“It’s early yet. If you’re sure.”' : isLate(s) ? '“Go home. It’ll all still be here.”' : '“That’s us, then. Where do you want to start tomorrow?”'}</blockquote></div>
    <div className="cols"><section><h2>Today</h2>{got.length ? <div className="grid mini">{got.slice(-8).map((e) => <Thumb key={e} k={'ev:' + e} small on={() => open('ev:' + e)} />)}</div> : <p>Nothing new in the evidence store.</p>}{res.length > 0 && <p>Results in: {res.map((r) => name(r.id)).join(', ')}.</p>}</section>
      <section><h2>Overnight</h2>{out.length ? <ul>{out.map((r) => <li key={r.id}>{name(r.id)}, due {stamp(r.due)}</li>)}</ul> : <p>Nobody is working on anything.</p>}{free.length > 0 && <Btn icon="lab" on={() => go('lab', 'ask')}>{free.length === 1 ? `${DEPT[free[0]]} could take something` : 'They could take more work'}</Btn>}{soon.map((x) => <p key={x} className="exp">{x}</p>)}</section>
      <section><h2>Tomorrow</h2><div className="focus">{ls.slice(0, 7).map((l) => <button key={l.id} className={cx(focus === l.id && 'on')} onClick={() => setF(focus === l.id ? '' : l.id)}>{l.text}</button>)}{!ls.length && <p>No open questions on the list.</p>}</div></section></div>
    <div className="row"><Btn on={() => go('board')}>Sit with the board a while</Btn>{left !== null && left <= 0 ? <Btn kind="main" on={() => go('submit')}>Hand in your findings</Btn> : null}<Btn kind={left !== null && left <= 0 ? undefined : 'main'} on={sleep}>Go home</Btn></div></div></section>;
}
export function Morning() {
  const { c, s, go, open , you } = useGame(), since = s.now - 15 * 60, ms = s.inbox.filter((m) => m.t > since), f = c.leads.find((l) => l.id === s.focus); useEffect(() => ambience('film'), []);
  const over = s.now >= deadline(s);
  return <section className="night morning"><img className="tbg" src={art('hq_office')} alt="" /><div className="nightin"><header><h1>{dayName(s.now)}</h1><p>{clock(s.now)}, {s.relaxed ? `day ${dayOf(s.now)}` : over ? 'past the deadline' : dayOf(s.now) === s.days ? 'the last day' : `day ${dayOf(s.now)} of ${s.days}`}{s.fatigue ? '. You didn’t sleep enough.' : ''}</p></header>
    {ms.length > 0 ? <ul className="overnight">{ms.slice(0, 5).map((m) => <li key={m.id}><b>{m.title}</b><p>{you(m.text)}</p>{m.ev?.slice(0, 3).map((e) => <Btn key={e} icon="evidence" on={() => open('ev:' + e)}>{look(c, s, 'ev:' + e).name}</Btn>)}</li>)}</ul> : <p className="hushed">Nothing came in overnight.</p>}
    {f && <p className="soft">You said you’d start with this: {f.text}</p>}<div className="row"><Btn kind="main" on={() => go(over ? 'submit' : 'office')}>{over ? 'Hand in your findings' : 'Get to work'}</Btn></div></div></section>;
}

// ---------------------------------------------------------------- the filing cabinet
export function Record() {
  const { profile: p } = useGame(); return <Desk title="Your record" cls="recorddesk"><RecordBody p={p} /></Desk>;
}
/** Your warrant card. */
export function Card({ p }: { p: ReturnType<typeof useGame>['profile'] }) { const n = p.name || 'Detective', d = p.det; return <div className="idcard"><small>HALDEN POLICE DEPARTMENT</small><div className="idin">{d?.face ? <img src={art('d/' + d.face)} alt="" /> : <span className="init" aria-hidden="true">{n.split(/\s+/).slice(0, 2).map((x) => x[0]).join('').toUpperCase()}</span>}<div><h2>{n}</h2><p>{rank(p)}</p>{d && <p className="bno">No. {d.badge}</p>}</div></div>{d && <p className="sign">{n}</p>}</div>; }
export function RecordBody({ p }: { p: ReturnType<typeof useGame>['profile'] }) {
  const pts = standing(p), next = RANKS.find(([, n]) => n > pts), com = commendations(p), conv = p.closed.filter((x) => x.outcome === 'full' || x.outcome === 'lesser').length, un = p.closed.filter((x) => x.outcome === 'unresolved' || x.outcome === 'insufficient').length;
  return <div className="record"><Card p={p} /><div><p className="lede">{reputation(p)}</p><dl className="facts"><div><dt>Convictions</dt><dd>{conv}</dd></div><div><dt>Unsolved</dt><dd>{un}</dd></div>{next && <div><dt>Next rank</dt><dd>{next[0]}, after stronger results</dd></div>}</dl>{com.length > 0 && <ul className="leads">{com.map((x) => <li key={x}>{x}</li>)}</ul>}</div>
    <div className="clips">{p.closed.map((x, i) => <article key={i} className="clip"><small>THE HALDEN COURIER</small><h3>{x.head}</h3><p>{x.sub}</p><footer>{x.title}: {x.outcomeTitle}, {x.total}/100</footer></article>)}{!p.closed.length && <p className="none">The drawer is empty. Closed cases go here, with the cuttings.</p>}</div></div>;
}
export { Icon, Sheet, useMemo, dur };
