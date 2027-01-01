import { useCallback, useEffect, useRef, useState } from 'react';
import type { State } from '../engine/types';
import { newGame, clone } from '../engine/engine';
import * as S from '../engine/saves';
import { SETTINGS, newProfile, rank, type Profile } from '../engine/career';
import { stamp, dayOf, dayName } from '../engine/time';
import { CASES, caseOf } from '../cases';
import { art } from './art';
import { Btn, Dialogs, ItemOverlay, PickOverlay, Icon, cx } from './bits';
import { GameProvider, useGame } from './store';
import { MapView, NavBar, Office, Scene, TopBar } from './places';
import { People, Talk } from './people';
import { Calendar, CaseFilePage, Evidence, Iris, Lab, Morning, Night, Notes, Phone, Record, RecordBody } from './desk';
import { Board } from './board';
import { Tapes } from './tapes';
import { Timeline } from './timeline';
import { Theory } from './theory';
import { End, Submit } from './submit';
import { Help, HELP, Options, SettingsList, Version } from './options';
import { ago } from './keys';
import * as snd from './sound';

const PK = 'profile';
export function App() {
  const [prof, setP] = useState<Profile | null>(null), pr = useRef<Profile>(newProfile()), [game, setGame] = useState<State | null>(null), [brief, setBrief] = useState(false);
  useEffect(() => { void S.get(PK).then((r) => { const p = (r?.data as unknown as Profile) ?? newProfile(); p.settings = { ...SETTINGS, ...p.settings }; pr.current = p; setP(p); }); const w = () => snd.wake(); addEventListener('pointerdown', w); const v = () => { if (document.visibilityState === 'hidden') snd.hush(); else snd.wake(); }; document.addEventListener('visibilitychange', v); return () => { removeEventListener('pointerdown', w); document.removeEventListener('visibilitychange', v); }; }, []);
  useEffect(() => { if (!prof) return; snd.settings(prof.settings); document.documentElement.style.fontSize = `${16 * prof.settings.text}px`; document.documentElement.classList.toggle('calm', prof.settings.calm); }, [prof]);
  const setProfile = useCallback((f: (p: Profile) => Profile) => { const p = f(pr.current); if (p === pr.current) return; pr.current = p; setP(p); void S.put({ id: PK, rev: p.rev, saved: Date.now(), data: p } as unknown as S.Rec).then((r) => { if (!r.ok && r.why === 'newer') { const o = r.rec!.data as unknown as Profile, seen = new Set(p.closed.map((x) => x.game)), m = { ...p, rev: r.rec!.rev + 1, closed: [...p.closed, ...o.closed.filter((x) => !seen.has(x.game))].sort((a, b) => b.when - a.when) }; pr.current = m; setP(m); void S.put({ id: PK, rev: m.rev, saved: Date.now(), data: m } as unknown as S.Rec); } }); }, []);
  if (!prof) return <div className="boot"><p>Opening the files</p></div>;
  if (!game) return <Title prof={prof} setProfile={setProfile} play={(s, b) => { setBrief(!!b); setGame(s); }} />;
  return <GameProvider key={game.created + ':' + game.rev} c={caseOf(game.caseId)} start={game} profile={prof} setProfile={setProfile} quit={() => setGame(null)}>{brief ? <Briefing done={() => setBrief(false)} /> : <Shell />}<ItemOverlay /><PickOverlay /><Dialogs /></GameProvider>;
}
function Shell() {
  const { nav, set, s } = useGame(), t = s.result && nav.to === 'office' ? 'end' : s.talking ? 'talk' : nav.to, full = ['night', 'morning', 'end', 'talk'].includes(t);
  const V = { office: Office, scene: Scene, map: MapView, people: People, talk: Talk, evidence: Evidence, lab: Lab, inbox: Lab, phone: Phone, calendar: Calendar, notes: Notes, case: CaseFilePage, iris: Iris, night: Night, morning: Morning, record: Record, board: Board, tapes: Tapes, timeline: Timeline, theory: Theory, submit: Submit, end: End, options: Options, help: Help }[t] ?? Office;
  const key = ['people', 'tapes', 'office', 'talk', 'end'].includes(t) ? t : `${t}/${nav.a ?? ''}/${nav.b ?? ''}`;
  return <main className={cx('shell', set.bar && !full && 'hasbar', full && 'full')}>{!full && <TopBar />}<div className="view"><V key={key} /></div>{set.bar && !full && <NavBar />}</main>;
}
function Briefing({ done }: { done: () => void }) {
  const { c, set } = useGame(), [n, setN] = useState(0), b = c.briefing[n]; useEffect(() => snd.ambience('film'), []);
  const next = () => { snd.play('paper'); if (n + 1 < c.briefing.length) setN(n + 1); else done(); };
  return <section className={cx('film', set.calm && 'calm')} key={n}><img className="fbg" src={art(b.img)} alt="" /><div className="fade" /><div className="ftext">{b.cap && <small>{b.cap}</small>}<p>{b.text}</p></div><div className="row fnav"><Btn on={done} kind="quiet">Skip</Btn><Btn kind="main" on={next}>{n + 1 < c.briefing.length ? 'Continue' : 'Take the case'}</Btn></div></section>;
}

// ---------------------------------------------------------------- title
const DIFF: [State['diff'], string, string][] = [['story', 'Story Detective', 'Seven days, a bigger lab, and things you can look at are outlined.'], ['detective', 'Detective', 'Five days. The lab takes two jobs at a time. This is how it was meant to be played.'], ['veteran', 'Veteran', 'Four days, fewer hands, and people with less patience.']];
function Title({ prof, setProfile, play }: { prof: Profile; setProfile: (f: (p: Profile) => Profile) => void; play: (s: State, brief?: boolean) => void }) {
  const [pg, setPg] = useState<'home' | 'new' | 'load' | 'opts' | 'help' | 'rec'>('home'), [l, setL] = useState<{ recs: S.Rec[]; sure: boolean } | null>(null), [slow, setSlow] = useState(false), [name, setName] = useState(prof.name), [diff, setD] = useState<State['diff']>('detective'), [rel, setR] = useState(false), [err, setErr] = useState(''), [del, setDel] = useState<string | null>(null), file = useRef<HTMLInputElement>(null);
  const load = useCallback(() => { setSlow(false); const t = setTimeout(() => setSlow(true), 1500); void S.list().then((x) => { clearTimeout(t); setL({ ...x, recs: x.recs.filter((r) => r.meta).sort((a, b) => b.saved - a.saved) }); }); }, []); useEffect(() => { load(); snd.ambience('office'); }, [load]);
  const last = l?.recs.find((r) => r.meta!.kind === 'auto' && !r.meta!.closed), c = CASES[0];
  const begin = () => { const nm = name.trim() || 'Detective'; setProfile((p) => ({ ...p, rev: p.rev + 1, name: nm, settings: diff === 'story' ? { ...p.settings, highlight: true } : p.settings })); play(newGame(c, { detective: nm, diff, relaxed: rel }), true); };
  const open = async (r: S.Rec) => { const d = (await S.get(r.id))?.data ?? r.data; if (r.meta!.kind === 'copy') { const x = clone(d); x.created = Date.now(); play(x); } else play(d); };
  const fromFile = async (f?: File) => { if (!f) return; try { const d = S.fromFile(await f.text()); d.created = Date.now(); play(d); } catch (e) { setErr((e as Error).message.includes('Casefile') ? (e as Error).message : 'That file can’t be read as a saved game.'); } };
  return <section className={cx('title', pg !== 'home' && 'sub')}><img className="tbg" src={art('hq_office')} alt="" /><div className="tshade" />
    {pg === 'home' && <><div className="logo"><h1>Casefile</h1><p>{c.title}</p></div><nav className="menu">{last && <button className="big" onClick={() => void open(last)}><b>Continue</b><small>{last.meta!.detective}, {dayName(last.meta!.now)}, day {dayOf(last.meta!.now)}. Saved {ago(last.saved)}.</small></button>}{!l && slow && <p className="soft">Still looking for your saved games</p>}{l && !l.sure && !last && <p className="soft">I can’t reach this browser’s storage yet, so games may be missing. <button onClick={load}>Look again</button></p>}<button onClick={() => setPg('new')}>New investigation</button><button onClick={() => setPg('load')}>Saved games</button><button onClick={() => setPg('rec')}>Your record</button><button onClick={() => setPg('help')}>How to play</button><button onClick={() => setPg('opts')}>Options</button></nav><small className="ver">{__VERSION__}</small></>}
    {pg !== 'home' && <div className="tpanel"><header><Btn icon="back" title="Back" on={() => { setPg('home'); setErr(''); setDel(null); }} /><h1>{{ new: 'New investigation', load: 'Saved games', opts: 'Options', help: 'How to play', rec: 'Your record' }[pg]}</h1></header><div className="tbody">
      {pg === 'new' && <><label className="fld"><span>Your name</span><input value={name} maxLength={30} placeholder="Detective" onChange={(e) => setName(e.target.value)} /></label><div className="opts">{DIFF.map(([id, n, t]) => <button key={id} className={cx(diff === id && 'on')} aria-pressed={diff === id} onClick={() => setD(id)}><i /><span><b>{n}</b><small>{t}</small></span></button>)}</div><button type="button" role="switch" aria-checked={rel} className={cx('switch', rel && 'on')} onClick={() => setR(!rel)}><span><b>No deadline</b><small>Take as many days as you like</small></span><i /></button><p className="soft">Case {c.no}: {c.title}. {c.concept}. About two hours. What happened is the same at every level.</p><div className="row nextrow"><Btn kind="main" on={begin}>Start</Btn></div></>}
      {pg === 'load' && <>{!l && <p className="soft">Looking for your saved games</p>}{l && !l.sure && <p className="soft">This browser’s storage isn’t answering, so this list may be short. <button onClick={load}>Look again</button></p>}{l?.sure && !l.recs.length && <p className="none">No saved games on this device yet.</p>}<ul className="slots">{l?.recs.map((r) => <li key={r.id}><button onClick={() => void open(r)}><b>{r.meta!.kind === 'copy' ? r.meta!.label : caseOf(r.meta!.caseId).title}</b><small>{r.meta!.detective}, {r.meta!.closed ? 'closed' : stamp(r.meta!.now)}{r.meta!.kind === 'copy' && ', a copy'}. Saved {ago(r.saved)}.</small></button>{del === r.id ? <Btn kind="red" on={() => void S.del(r.id).then(() => { setDel(null); load(); })}>Delete for good</Btn> : <Btn icon="bin" title="Delete" on={() => setDel(r.id)} />}</li>)}</ul><div className="row nextrow"><input ref={file} type="file" accept=".json,application/json" hidden onChange={(e) => { void fromFile(e.target.files?.[0]); e.target.value = ''; }} /><Btn on={() => file.current!.click()}>Open a saved file</Btn></div>{err && <p className="bad" role="alert">{err}</p>}</>}
      {pg === 'opts' && <><SettingsList v={prof.settings} set={(p) => setProfile((x) => ({ ...x, rev: x.rev + 1, settings: { ...x.settings, ...p } }))} /><Version /></>}{pg === 'help' && <ol className="helpl">{HELP.map(([a, b]) => <li key={a}><h2>{a}</h2><p>{b}</p></li>)}</ol>}{pg === 'rec' && <RecordBody p={prof} />}</div></div>}
    {void rank}{void Icon}</section>;
}
