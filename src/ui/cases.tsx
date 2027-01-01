import { useRef, useState, type CSSProperties } from 'react';
import type { CaseFile, State } from '../engine/types';
import { ADDR, COLOUR, FROM, HAIR, HELPHAIR, HELPLOOK, INKS, RACE, helpPic, knows, library, lookPic, newDetective, type Detective, type HelpLook, type Look, type Profile, type Shelf } from '../engine/career';
import { newGame } from '../engine/engine';
import * as S from '../engine/saves';
import { dayName, dayOf } from '../engine/time';
import { CASES } from '../cases';
import { helperFor } from '../cases/helper';
import { art, face } from './art';
import { Btn, cx } from './bits';
import { Card, RecordBody } from './desk';

type SetP = (f: (p: Profile) => Profile) => void;
const DIFF: [State['diff'], string, string][] = [['story', 'Story Detective', 'One more day, a bigger lab, and things you can look at are outlined.'], ['detective', 'Detective', 'The lab takes two jobs at a time. This is how it was meant to be played.'], ['veteran', 'Veteran', 'Fewer hands, people with less patience, and a day less on long cases.']];
const many = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`;
const WORD: Record<Shelf['state'], (x: Shelf) => string> = {
  new: () => 'Open', ready: (x) => `Cold case. ${many(x.tries, 'attempt')} so far. You can reopen it now.`, cold: (x) => `Cold case. Opens again after ${many(x.left, 'attempt')} at other cases.`,
  solved: (x) => `Solved, ${x.best!.total} out of 100.`, told: () => 'You know how this one ended. Playing it again is off the record.',
};

/** Every case there is, and where you stand with each. */
export function Cases({ prof, recs, open }: { prof: Profile; recs: S.Rec[]; open: (c: CaseFile) => void }) {
  const lib = library(prof, CASES.map((c) => c.id));
  return <><ul className="drawer">{CASES.map((c, i) => { const x = lib[i], on = recs.find((r) => r.meta!.kind === 'auto' && !r.meta!.closed && r.meta!.caseId === c.id); return <li key={c.id}><button className={cx(x.state === 'cold' && !on && 'cold')} onClick={() => open(c)}><img src={art(c.cover)} alt="" /><span><small>Case {c.no}</small><b>{c.title}</b><i>{c.pitch}</i><em className={x.state}>{on ? `In progress, ${dayName(on.meta!.now, c.firstDay ?? 0)}.` : WORD[x.state](x)}</em></span></button></li>; })}</ul><p className="soft">New cases join this drawer as they’re written.</p></>;
}

/** One case, before you take it. */
export function CasePage({ c, prof, setProfile, recs, play, resume }: { c: CaseFile; prof: Profile; setProfile: SetP; recs: S.Rec[]; play: (s: State, brief?: boolean) => void; resume: (r: S.Rec) => Promise<void> }) {
  const x = library(prof, CASES.map((z) => z.id)).find((z) => z.id === c.id)!, [diff, setD] = useState<State['diff']>('detective'), [rel, setR] = useState(false), busy = useRef(false), mine = recs.filter((r) => r.meta!.kind === 'auto' && r.meta!.caseId === c.id), on = mine.find((r) => !r.meta!.closed), old = mine.find((r) => r.meta!.closed), shut = x.state === 'cold';
  const begin = async () => {
    if (busy.current) return; busy.current = true; const nm = prof.name || 'Detective', s = newGame(c, { detective: nm, diff, relaxed: rel, helper: helperFor(prof.det?.look?.sex) });
    if (x.state === 'ready' && old) { const was = (await S.get(old.id))?.data as State | undefined; if (was?.notes.trim()) s.notes = `From my first go at this:\n${was.notes.trim()}\n\n`; }
    if (diff === 'story') setProfile((p) => ({ ...p, rev: p.rev + 1, settings: { ...p.settings, highlight: true } })); play(s, true);
  };
  return <><div className="cover"><img src={art(c.cover)} alt="" /><div><small>Case {c.no}</small><h2>{c.title}</h2><p>{c.pitch}</p><p className="soft">{c.length}, {c.days} {c.days === 1 ? 'day' : 'days'} on the clock.</p></div></div>
    {on && <div className="row"><Btn kind="main" on={() => void resume(on)}>Continue: {dayName(on.meta!.now, c.firstDay ?? 0)}, day {dayOf(on.meta!.now)}</Btn></div>}
    {(x.state !== 'new' || shut) && <p className="lede">{WORD[x.state](x)}</p>}{x.state === 'solved' && <p className="soft">Playing it again is off the record.</p>}{x.state === 'ready' && <p className="soft">You start from the first morning again. Your old notebook comes with you.</p>}
    {!shut && <><div className="opts">{DIFF.map(([id, n, t]) => <button key={id} className={cx(diff === id && 'on')} aria-pressed={diff === id} onClick={() => setD(id)}><i /><span><b>{n}</b><small>{t}</small></span></button>)}</div><button type="button" role="switch" aria-checked={rel} className={cx('switch', rel && 'on')} onClick={() => setR(!rel)}><span><b>No deadline</b><small>Take as many days as you like</small></span><i /></button><div className="row nextrow"><Btn kind={on ? undefined : 'main'} on={() => void begin()}>{on ? 'Start again' : x.state === 'ready' ? 'Reopen the case' : x.state === 'new' ? 'Take the case' : 'Play it again'}</Btn></div></>}</>;
}

/** Who you are. */
export function You({ prof, setProfile, first, done }: { prof: Profile; setProfile: SetP; first?: boolean; done: () => void }) {
  const [edit, setE] = useState(!prof.det?.look), [name, setN] = useState(prof.name), [d, setD] = useState<Detective>(() => ({ ...newDetective(), ...prof.det })), put = (x: Partial<Detective>) => setD((o) => ({ ...o, ...x })), l = d.look!, wear = (x: Partial<Look>) => put({ look: { ...l, ...x } }), hl = d.help ?? HELPLOOK, hs: Look['sex'] = l.sex === 'f' ? 'm' : 'f', hwear = (x: Partial<HelpLook>) => put({ help: { ...hl, ...x } }), sur = name.trim().split(/\s+/).at(-1);
  const save = () => { const v = { ...d, badge: /^\d{4}$/.test(d.badge) ? d.badge : newDetective().badge }; setD(v); setProfile((p) => ({ ...p, rev: p.rev + 1, name: name.trim(), det: v })); setE(false); if (first) done(); };
  if (!edit) return <><RecordBody p={prof} /><div className="row nextrow"><Btn on={() => setE(true)}>Change your details</Btn></div></>;
  const Pick = ({ t, xs, v, on }: { t: string; xs: [string, string][]; v: string; on: (k: string) => void }) => <fieldset className="pickr"><legend>{t}</legend><div className="chips">{xs.map(([k, l]) => <button key={k} className={cx(v === k && 'on')} aria-pressed={v === k} onClick={() => on(k)}>{l}</button>)}</div></fieldset>;
  return <div className="you"><div className="youcard" style={{ '--pen': d.ink } as CSSProperties}><Card p={{ ...prof, name: name.trim(), det: d }} /></div><div className="youform">
    <label className="fld"><span>Name</span><input value={name} maxLength={30} placeholder="First name and surname" onChange={(e) => setN(e.target.value)} /></label>
    {Pick({ t: 'You are', xs: [['f', 'A woman'], ['m', 'A man']], v: l.sex, on: (x) => wear({ sex: x as Look['sex'] }) })}
    <fieldset className="pickr"><legend>Face</legend><div className="dfaces">{(['1', '2'] as const).map((f, i) => <button key={f} className={cx(l.who === f && 'on')} aria-pressed={l.who === f} aria-label={`Face ${i + 1}`} onClick={() => wear({ who: f })}><img src={art(lookPic({ ...l, who: f }))} alt="" /></button>)}</div></fieldset>
    <fieldset className="pickr"><legend>Hair</legend><div className="dfaces">{HAIR[l.sex].map(([h, n]) => <button key={h} className={cx(l.hair === h && 'on')} aria-pressed={l.hair === h} onClick={() => wear({ hair: h })}><img src={art(lookPic({ ...l, hair: h, hat: false }))} alt="" /><span>{n}</span></button>)}</div><div className="chips hairc">{COLOUR.map(([k, n, x]) => <button key={k} className={cx(l.col === k && 'on')} aria-pressed={l.col === k} onClick={() => wear({ col: k })}><i className="ink" style={{ background: x }} />{n}</button>)}</div></fieldset>
    <fieldset className="pickr"><legend>Wearing</legend><div className="chips"><button className={cx(l.specs && 'on')} aria-pressed={l.specs} onClick={() => wear({ specs: !l.specs })}>Glasses</button><button className={cx(l.hat && 'on')} aria-pressed={l.hat} onClick={() => wear({ hat: !l.hat })}>Hat</button></div></fieldset>
    {Pick({ t: 'People call you', xs: ADDR.map((a) => [a, a === '+' ? `Detective ${sur || 'and surname'}` : a]), v: d.addr, on: (addr) => put({ addr }) })}
    {Pick({ t: 'Before homicide', xs: FROM.map(([k, l]) => [k, l]), v: d.from, on: (from) => put({ from }) })}
    <fieldset className="pickr"><legend>Your pen</legend><div className="chips">{INKS.map(([k, l]) => <button key={k} className={cx(d.ink === k && 'on')} aria-pressed={d.ink === k} onClick={() => put({ ink: k })}><i className="ink" style={{ background: k }} />{l}</button>)}</div></fieldset>
    <label className="fld short"><span>Badge number</span><input value={d.badge} inputMode="numeric" maxLength={4} onChange={(e) => put({ badge: e.target.value.replace(/\D/g, '') })} /></label>
    <section className="yourserg"><div className="pinned"><img className="face" src={face(helpPic(hs, hl))} alt="" /><b>{hs === 'f' ? 'Sgt. Iris Dunne' : 'Sgt. Evan Dunne'}</b></div><div><h2>Your sergeant</h2><p className="soft">Works every case with you.</p></div></section>
    <fieldset className="pickr"><legend>Skin</legend><div className="dfaces">{RACE.map(([k, n]) => <button key={k} className={cx(hl.race === k && 'on')} aria-pressed={hl.race === k} aria-label={n} onClick={() => hwear({ race: k })}><img src={face(helpPic(hs, { ...hl, race: k }))} alt="" /></button>)}</div></fieldset>
    <fieldset className="pickr"><legend>Hair</legend><div className="dfaces">{HELPHAIR[hs].map(([k, n]) => <button key={k} className={cx(hl.hair === k && 'on')} aria-pressed={hl.hair === k} onClick={() => hwear({ hair: k })}><img src={face(helpPic(hs, { ...hl, hair: k }))} alt="" /><span>{n}</span></button>)}</div><div className="chips hairc">{COLOUR.map(([k, n, x]) => <button key={k} className={cx(hl.col === k && 'on')} aria-pressed={hl.col === k} onClick={() => hwear({ col: k })}><i className="ink" style={{ background: x }} />{n}</button>)}</div></fieldset>
    <fieldset className="pickr"><legend>Wearing</legend><div className="chips"><button className={cx(hl.specs && 'on')} aria-pressed={hl.specs} onClick={() => hwear({ specs: !hl.specs })}>Glasses</button></div></fieldset>
    <div className="row nextrow"><Btn kind="main" off={!name.trim()} on={save}>{first ? 'Carry on' : 'Save'}</Btn></div></div></div>;
}
export { knows };
