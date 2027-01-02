import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from 'react';
import type { CaseFile, State } from '../engine/types';
import { ADDR, COLOUR, FROM, HAIR, HELPHAIR, HELPLOOK, INKS, RACE, helpPic, knows, library, lookPic, newDetective, type Detective, type HelpLook, type Look, type Profile, type Shelf } from '../engine/career';
import { newGame } from '../engine/engine';
import * as S from '../engine/saves';
import { dayName, dayOf } from '../engine/time';
import { CASES, FIRST } from '../cases';
import { helperFor } from '../cases/helper';
import { art, face } from './art';
import { Btn, cx } from './bits';
import { Card, RecordBody } from './desk';

type SetP = (f: (p: Profile) => Profile) => void;
const DIFF: [State['diff'], string, string][] = [['story', 'Story Detective', 'One more day, a bigger lab, and things you can look at are outlined.'], ['detective', 'Detective', 'The lab takes two jobs at a time. This is how it was meant to be played.'], ['veteran', 'Veteran', 'Fewer hands, people with less patience, and a day less on long cases.']];
const many = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`;
const WORD: Record<Shelf['state'], (x: Shelf) => string> = {
  new: () => 'Open', ready: (x) => `Cold case. ${many(x.tries, 'attempt')} so far. You can reopen it now.`, cold: (x) => `Cold case. Opens again after ${many(x.left, 'attempt')} at other cases.`,
  locked: () => `Opens when you’ve finished ${FIRST.title}.`,
  solved: (x) => `Solved, ${x.best!.total} out of 100.`, told: () => 'You know how this one ended. Playing it again is off the record.',
};

/** Every case there is, and where you stand with each. */
export function Cases({ prof, recs, open }: { prof: Profile; recs: S.Rec[]; open: (c: CaseFile) => void }) {
  const lib = library(prof, CASES.map((c) => c.id), FIRST.id);
  return <><ul className="drawer">{CASES.map((c, i) => { const x = lib[i], on = recs.find((r) => r.meta!.kind === 'auto' && !r.meta!.closed && r.meta!.caseId === c.id); return <li key={c.id}><button className={cx((x.state === 'cold' || x.state === 'locked') && !on && 'cold')} onClick={() => open(c)}><img src={art(c.cover)} alt="" /><span><small>Case {c.no}</small><b>{c.title}</b><i>{c.pitch}</i><em className={x.state}>{on ? `In progress, ${dayName(on.meta!.now, c.firstDay ?? 0)}.` : WORD[x.state](x)}</em></span></button></li>; })}</ul><p className="soft">New cases join this drawer as they’re written.</p></>;
}

/** One case, before you take it. */
export function CasePage({ c, prof, setProfile, recs, play, resume, go }: { go: (c: CaseFile) => void; c: CaseFile; prof: Profile; setProfile: SetP; recs: S.Rec[]; play: (s: State, brief?: boolean) => void; resume: (r: S.Rec) => Promise<void> }) {
  const x = library(prof, CASES.map((z) => z.id), FIRST.id).find((z) => z.id === c.id)!, [diff, setD] = useState<State['diff']>('detective'), [rel, setR] = useState(false), busy = useRef(false), mine = recs.filter((r) => r.meta!.kind === 'auto' && r.meta!.caseId === c.id), on = mine.find((r) => !r.meta!.closed), old = mine.find((r) => r.meta!.closed), shut = x.state === 'cold' || x.state === 'locked';
  const begin = async () => {
    if (busy.current) return; busy.current = true; const nm = prof.name || 'Detective', s = newGame(c, { detective: nm, diff, relaxed: rel, helper: helperFor(prof.det?.look?.sex) });
    if (x.state === 'ready' && old) { const was = (await S.get(old.id))?.data as State | undefined; if (was?.notes.trim()) s.notes = `From my first go at this:\n${was.notes.trim()}\n\n`; }
    if (diff === 'story') setProfile((p) => ({ ...p, rev: p.rev + 1, settings: { ...p.settings, highlight: true } })); play(s, true);
  };
  return <><div className="cover"><img src={art(c.cover)} alt="" /><div><small>Case {c.no}</small><h2>{c.title}</h2><p>{c.pitch}</p><p className="soft">{c.length}, {c.days} {c.days === 1 ? 'day' : 'days'} on the clock.</p></div></div>
    {on && <div className="row"><Btn kind="main" on={() => void resume(on)}>Continue: {dayName(on.meta!.now, c.firstDay ?? 0)}, day {dayOf(on.meta!.now)}</Btn></div>}
    {x.state !== 'new' && !(x.state === 'locked' && on) && <p className="lede">{WORD[x.state](x)}</p>}{x.state === 'locked' && !on && <div className="row"><Btn kind="main" on={() => go(FIRST)}>Go to {FIRST.title}</Btn></div>}{x.state === 'solved' && <p className="soft">Playing it again is off the record.</p>}{x.state === 'ready' && <p className="soft">You start from the first morning again. Your old notebook comes with you.</p>}
    {!shut && <><div className="opts">{DIFF.map(([id, n, t]) => <button key={id} className={cx(diff === id && 'on')} aria-pressed={diff === id} onClick={() => setD(id)}><i /><span><b>{n}</b><small>{t}</small></span></button>)}</div><button type="button" role="switch" aria-checked={rel} className={cx('switch', rel && 'on')} onClick={() => setR(!rel)}><span><b>No deadline</b><small>Take as many days as you like</small></span><i /></button><div className="row nextrow"><Btn kind={on ? undefined : 'main'} on={() => void begin()}>{on ? 'Start again' : x.state === 'ready' ? 'Reopen the case' : x.state === 'new' ? 'Take the case' : 'Play it again'}</Btn></div></>}</>;
}

/** One row of choices. */
const Row = ({ t, children }: { t: string; children: ReactNode }) => <div className="prow" role="group" aria-label={t}><b>{t}</b><div className="chips">{children}</div></div>;
const Opt = ({ on, go, ink, children }: { on: boolean; go: () => void; ink?: string; children: ReactNode }) => <button type="button" className={cx(on && 'on')} aria-pressed={on} onClick={go}>{ink && <i className="ink" style={{ background: ink }} />}{children}</button>;
const STEPS = [['look', 'Your look'], ['job', 'Your details'], ['serg', 'Your sergeant']] as const;

/** Who you are. One face on the page, and it changes as you choose. */
export function You({ prof, setProfile, first, done }: { prof: Profile; setProfile: SetP; first?: boolean; done: () => void }) {
  const [edit, setE] = useState(!prof.det?.look), [step, setStep] = useState(0), [name, setN] = useState(prof.name), [d, setD] = useState<Detective>(() => ({ ...newDetective(), ...prof.det })), put = (x: Partial<Detective>) => setD((o) => ({ ...o, ...x })), l = d.look!, wear = (x: Partial<Look>) => put({ look: { ...l, ...x } }), hl = d.help ?? HELPLOOK, hs: Look['sex'] = l.sex === 'f' ? 'm' : 'f', hwear = (x: Partial<HelpLook>) => put({ help: { ...hl, ...x } }), sur = name.trim().split(/\s+/).at(-1), at = STEPS[step][0], ok = !!name.trim();
  // fetch the faces one tap away, so a choice shows at once
  useEffect(() => {
    if (!edit || at === 'job') return; const near = at === 'look'
      ? [...(['f', 'm'] as const).map((sex) => ({ ...l, sex })), ...(['1', '2'] as const).map((who) => ({ ...l, who })), ...HAIR[l.sex].map(([hair]) => ({ ...l, hair })), ...COLOUR.map(([col]) => ({ ...l, col })), { ...l, specs: !l.specs }, { ...l, hat: !l.hat }].map((x) => art(lookPic(x)))
      : [...RACE.map(([race]) => ({ ...hl, race })), ...HELPHAIR[hs].map(([hair]) => ({ ...hl, hair })), ...COLOUR.map(([col]) => ({ ...hl, col })), { ...hl, specs: !hl.specs }].map((x) => face(helpPic(hs, x)));
    for (const u of new Set(near)) new Image().src = u;
  }, [edit, at, d]);
  const save = () => { const v = { ...d, badge: /^\d{4}$/.test(d.badge) ? d.badge : newDetective().badge }; setD(v); setProfile((p) => ({ ...p, rev: p.rev + 1, name: name.trim(), det: v })); setE(false); setStep(0); if (first) done(); };
  if (!edit) return <><RecordBody p={prof} /><div className="row nextrow"><Btn on={() => setE(true)}>Change your details</Btn></div></>;
  return <div className="you"><div className="youcard" style={{ '--pen': d.ink } as CSSProperties}>{at === 'serg' ? <div className="pinned sergpic"><img className="face" src={face(helpPic(hs, hl))} alt="" /><b>{hs === 'f' ? 'Sgt. Iris Dunne' : 'Sgt. Evan Dunne'}</b></div> : <Card p={{ ...prof, name: name.trim(), det: d }} />}</div><div className="youform">
    <div className="tabs">{STEPS.map(([k, n], i) => <button type="button" key={k} className={cx(step === i && 'on')} aria-pressed={step === i} onClick={() => setStep(i)}>{n}</button>)}</div>
    {at === 'look' && <><label className="fld"><span>Name</span><input value={name} maxLength={30} placeholder="First name and surname" onChange={(e) => setN(e.target.value)} /></label>
      <Row t="You are"><Opt on={l.sex === 'f'} go={() => wear({ sex: 'f' })}>A woman</Opt><Opt on={l.sex === 'm'} go={() => wear({ sex: 'm' })}>A man</Opt></Row>
      <Row t="Face">{(['1', '2'] as const).map((f) => <Opt key={f} on={l.who === f} go={() => wear({ who: f })}>Face {f}</Opt>)}</Row>
      <Row t="Hair">{HAIR[l.sex].map(([h, n]) => <Opt key={h} on={l.hair === h} go={() => wear({ hair: h })}>{n}</Opt>)}</Row>
      <Row t="Hair colour">{COLOUR.map(([k, n, x]) => <Opt key={k} ink={x} on={l.col === k} go={() => wear({ col: k })}>{n}</Opt>)}</Row>
      <Row t="Wearing"><Opt on={l.specs} go={() => wear({ specs: !l.specs })}>Glasses</Opt><Opt on={l.hat} go={() => wear({ hat: !l.hat })}>Hat</Opt></Row></>}
    {at === 'job' && <><Row t="People call you">{ADDR.map((a) => <Opt key={a} on={d.addr === a} go={() => put({ addr: a })}>{a === '+' ? `Detective ${sur || 'and surname'}` : a}</Opt>)}</Row>
      <Row t="Before homicide">{FROM.map(([k, n]) => <Opt key={k} on={d.from === k} go={() => put({ from: k })}>{n}</Opt>)}</Row>
      <Row t="Your pen">{INKS.map(([k, n]) => <Opt key={k} ink={k} on={d.ink === k} go={() => put({ ink: k })}>{n}</Opt>)}</Row>
      <label className="prow short"><b>Badge number</b><input value={d.badge} inputMode="numeric" maxLength={4} onChange={(e) => put({ badge: e.target.value.replace(/\D/g, '') })} /></label></>}
    {at === 'serg' && <><p className="soft">Works every case with you.</p>
      <Row t="Skin">{RACE.map(([k, n]) => <Opt key={k} on={hl.race === k} go={() => hwear({ race: k })}>{n}</Opt>)}</Row>
      <Row t="Hair">{HELPHAIR[hs].map(([k, n]) => <Opt key={k} on={hl.hair === k} go={() => hwear({ hair: k })}>{n}</Opt>)}</Row>
      <Row t="Hair colour">{COLOUR.map(([k, n, x]) => <Opt key={k} ink={x} on={hl.col === k} go={() => hwear({ col: k })}>{n}</Opt>)}</Row>
      <Row t="Wearing"><Opt on={hl.specs} go={() => hwear({ specs: !hl.specs })}>Glasses</Opt></Row></>}
    {!ok && <p className="soft">{at === 'look' ? 'Type a name to carry on.' : 'You still need a name. It’s under Your look.'}</p>}
    <div className="row nextrow">{first && step < 2 ? <Btn kind="main" off={!ok} on={() => setStep(step + 1)}>Next</Btn> : <Btn kind="main" off={!ok} on={save}>{first ? 'Start your first case' : 'Save'}</Btn>}</div></div></div>;
}
export { knows };
