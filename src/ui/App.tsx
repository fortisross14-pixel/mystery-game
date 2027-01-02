import { useCallback, useEffect, useRef, useState } from 'react';
import type { State } from '../engine/types';
import { clone } from '../engine/engine';
import * as S from '../engine/saves';
import { SETTINGS, newProfile, type Profile } from '../engine/career';
import type { CaseFile } from '../engine/types';
import { clock, dayOf, dayName } from '../engine/time';
import { briefing } from '../engine/evaluate';
import { FIRST, caseOf } from '../cases';
import { withHelper } from '../cases/helper';
import { CasePage, Cases, You } from './cases';
import { art } from './art';
import { Btn, Dialogs, ItemOverlay, PickOverlay, cx } from './bits';
import { GameProvider, useGame } from './store';
import { Guard } from './guard';
import { MapView, NavBar, Office, Scene, TopBar } from './places';
import { People, Talk } from './people';
import { Ask3, Calendar, CaseFilePage, Evidence, Iris, Lab, Morning, Night, Notes, Phone, Record } from './desk';
import { Board } from './suspects';
import { Coach } from './coach';
import { Reveal } from './reveal';
import { useKeys } from './wide';
import { Tapes } from './tapes';
import { Timeline } from './timeline';
import { End, Submit } from './submit';
import { Help, HELP, Options, SettingsList, Version } from './options';
import { ago } from './keys';
import * as snd from './sound';

const PK = 'profile';
export function App() {
  const [prof, setP] = useState<Profile | null>(null), pr = useRef<Profile>(newProfile()), [game, setGame] = useState<State | null>(null), [brief, setBrief] = useState(false);
  useEffect(() => { void S.get(PK).then((r) => { const p = (r?.data as unknown as Profile) ?? newProfile(); p.settings = { ...SETTINGS, ...p.settings }; pr.current = p; setP(p); }); const w = () => snd.wake(); addEventListener('pointerdown', w); const v = () => { if (document.visibilityState === 'hidden') snd.hush(); else snd.wake(); }; document.addEventListener('visibilitychange', v); return () => { removeEventListener('pointerdown', w); document.removeEventListener('visibilitychange', v); }; }, []);
  useEffect(() => { if (!prof) return; snd.settings(prof.settings); document.documentElement.style.fontSize = `${16 * prof.settings.text}px`; document.documentElement.classList.toggle('calm', prof.settings.calm); document.documentElement.style.setProperty('--pen', prof.det?.ink ?? '#22305c'); }, [prof]);
  const setProfile = useCallback((f: (p: Profile) => Profile) => { const p = f(pr.current); if (p === pr.current) return; pr.current = p; setP(p); void S.put({ id: PK, rev: p.rev, saved: Date.now(), data: p } as unknown as S.Rec).then((r) => { if (!r.ok && r.why === 'newer') { const o = r.rec!.data as unknown as Profile, seen = new Set(p.closed.map((x) => x.game)), m = { ...p, rev: r.rec!.rev + 1, told: [...new Set([...(p.told ?? []), ...(o.told ?? [])])], closed: [...p.closed, ...o.closed.filter((x) => !seen.has(x.game))].sort((a, b) => b.when - a.when) }; pr.current = m; setP(m); void S.put({ id: PK, rev: m.rev, saved: Date.now(), data: m } as unknown as S.Rec); } }); }, []);
  if (!prof) return <div className="boot"><p>Opening the files</p></div>;
  if (!game) return <Title prof={prof} setProfile={setProfile} play={(s, b) => { setBrief(!!b); setGame(s); }} />;
  return <GameProvider key={game.created + ':' + game.rev} c={withHelper(caseOf(game.caseId), game.helper, prof.det?.help)} start={game} profile={prof} setProfile={setProfile} quit={() => setGame(null)}>{brief ? <Briefing done={() => setBrief(false)} /> : <Shell />}<ItemOverlay /><PickOverlay /><Dialogs /></GameProvider>;
}
function Shell() {
  const { c, nav, set, s, go, back } = useGame(), [b3, setB3] = useState(() => briefing(c, s)), t = s.result && nav.to === 'office' ? 'end' : s.talking ? 'talk' : nav.to, full = ['night', 'morning', 'end', 'talk'].includes(t);
  const escR = useRef<() => void>(() => undefined); useKeys((k) => { if (k !== 'Escape') return; escR.current(); return true; }, 0);
  const V = { office: Office, scene: Scene, map: MapView, people: People, talk: Talk, evidence: Evidence, lab: Lab, inbox: Lab, phone: Phone, calendar: Calendar, notes: Notes, case: CaseFilePage, iris: Iris, night: Night, morning: Morning, record: Record, board: Board, tapes: Tapes, timeline: Timeline, submit: Submit, end: End, options: Options, help: Help }[t] ?? Office;
  if (b3 && !s.result) return <main className="shell full"><div className="view"><Guard out={() => setB3(false)}><Ask3 done={() => setB3(false)} /></Guard></div></main>;
  const esc = () => { if (nav.to !== 'office' && !full) back(); }; escR.current = esc;
  const key = ['people', 'tapes', 'office', 'talk', 'end'].includes(t) ? t : t === 'board' ? `${t}/${nav.a === 'put' ? nav.b : nav.a ?? ''}` : `${t}/${nav.a ?? ''}/${nav.b ?? ''}`;
  return <main className={cx('shell', set.bar && !full && 'hasbar', full && 'full')}>{!full && <TopBar />}<div className="view"><Guard key={key} out={() => go(t === 'office' ? 'map' : 'office')}><V /></Guard></div>{!full && <Coach />}{set.bar && !full && <NavBar />}<Reveal /></main>;
}
function Briefing({ done }: { done: () => void }) {
  const { c, set, you } = useGame(), [n, setN] = useState(0), b = c.briefing[n]; useEffect(() => snd.ambience('film'), []);
  const next = () => { snd.play('paper'); if (n + 1 < c.briefing.length) setN(n + 1); else done(); };
  return <section className={cx('film', set.calm && 'calm')} key={n}><img className="fbg" src={art(b.img)} alt="" /><div className="fade" /><div className="ftext">{b.cap && <small>{b.cap}</small>}<p>{you(b.text)}</p></div><div className="row fnav"><Btn on={done} kind="quiet">Skip</Btn><Btn kind="main" on={next}>{n + 1 < c.briefing.length ? 'Continue' : 'Take the case'}</Btn></div></section>;
}

// ---------------------------------------------------------------- title
function Title({ prof, setProfile, play }: { prof: Profile; setProfile: (f: (p: Profile) => Profile) => void; play: (s: State, brief?: boolean) => void }) {
  const [pg, setPg] = useState<'home' | 'cases' | 'case' | 'first' | 'load' | 'opts' | 'help' | 'you'>('home'), [cs, setCs] = useState<CaseFile | null>(null), [l, setL] = useState<{ recs: S.Rec[]; sure: boolean } | null>(null), [slow, setSlow] = useState(false), [err, setErr] = useState(''), [del, setDel] = useState<string | null>(null), file = useRef<HTMLInputElement>(null);
  const load = useCallback(() => { setSlow(false); const t = setTimeout(() => setSlow(true), 1500); void S.list().then((x) => { clearTimeout(t); setL({ ...x, recs: x.recs.filter((r) => r.meta).sort((a, b) => b.saved - a.saved) }); }); }, []); useEffect(() => { load(); snd.ambience('office'); }, [load]);
  const last = l?.recs.find((r) => r.meta!.kind === 'auto' && !r.meta!.closed);
  const open = async (r: S.Rec) => { const d = (await S.get(r.id))?.data ?? r.data; if (r.meta!.kind === 'copy') { const x = clone(d); x.created = Date.now(); play(x); } else play(d); };
  const fromFile = async (f?: File) => { if (!f) return; try { const d = S.fromFile(await f.text()); d.created = Date.now(); play(d); } catch (e) { setErr((e as Error).message.includes('Casefile') ? (e as Error).message : 'That file can’t be read as a saved game.'); } };
  return <section className={cx('title', pg !== 'home' && 'sub')}><img className="tbg" src={art('hq_office')} alt="" /><div className="tshade" />
    {pg === 'home' && <><div className="logo"><h1>Casefile</h1><p>Homicide, Halden Central</p></div><nav className="menu">{last && <button className="big" onClick={() => void open(last)}><b>Continue</b><small>{caseOf(last.meta!.caseId).title}, {dayName(last.meta!.now, caseOf(last.meta!.caseId).firstDay ?? 0)}, day {dayOf(last.meta!.now)}. Saved {ago(last.saved)}.</small></button>}{!l && slow && <p className="soft">Still looking for your saved games</p>}{l && !l.sure && !last && <p className="soft">I can’t reach this browser’s storage yet, so games may be missing. <button onClick={load}>Look again</button></p>}<button onClick={() => setPg(prof.det?.look ? 'cases' : 'first')}>Cases</button><button onClick={() => setPg('you')}>Your detective</button><button onClick={() => setPg('load')}>Saved games</button><button onClick={() => setPg('help')}>How to play</button><button onClick={() => setPg('opts')}>Options</button></nav><small className="ver">{__VERSION__}</small></>}
    {pg !== 'home' && <div className="tpanel"><header><Btn icon="back" title="Back" on={() => { setPg(pg === 'case' ? 'cases' : 'home'); setErr(''); setDel(null); }} /><h1>{{ cases: 'Cases', case: 'The case', first: 'First, who are you?', load: 'Saved games', opts: 'Options', help: 'How to play', you: 'Your detective' }[pg]}</h1></header><div className="tbody">
      {pg === 'load' && <>{!l && <p className="soft">Looking for your saved games</p>}{l && !l.sure && <p className="soft">This browser’s storage isn’t answering, so this list may be short. <button onClick={load}>Look again</button></p>}{l?.sure && !l.recs.length && <p className="none">No saved games on this device yet.</p>}<ul className="slots">{l?.recs.map((r) => <li key={r.id}><button onClick={() => void open(r)}><b>{r.meta!.kind === 'copy' ? r.meta!.label : caseOf(r.meta!.caseId).title}</b><small>{r.meta!.detective}, {r.meta!.closed ? 'closed' : `${dayName(r.meta!.now, caseOf(r.meta!.caseId).firstDay ?? 0)} ${clock(r.meta!.now)}`}{r.meta!.kind === 'copy' && ', a copy'}. Saved {ago(r.saved)}.</small></button>{del === r.id ? <Btn kind="red" on={() => void S.del(r.id).then(() => { setDel(null); load(); })}>Delete for good</Btn> : <Btn icon="bin" title="Delete" on={() => setDel(r.id)} />}</li>)}</ul><div className="row nextrow"><input ref={file} type="file" accept=".json,application/json" hidden onChange={(e) => { void fromFile(e.target.files?.[0]); e.target.value = ''; }} /><Btn on={() => file.current!.click()}>Open a saved file</Btn></div>{err && <p className="bad" role="alert">{err}</p>}</>}
      {pg === 'opts' && <><SettingsList v={prof.settings} set={(p) => setProfile((x) => ({ ...x, rev: x.rev + 1, settings: { ...x.settings, ...p } }))} /><Version /></>}{pg === 'help' && <ol className="helpl">{HELP.map(([a, b]) => <li key={a}><h2>{a}</h2><p>{b}</p></li>)}</ol>}{pg === 'you' && <You prof={prof} setProfile={setProfile} done={() => setPg('home')} />}{pg === 'first' && <You prof={prof} setProfile={setProfile} first done={() => { setCs(FIRST); setPg('case'); }} />}{pg === 'cases' && <Cases prof={prof} recs={l?.recs ?? []} open={(c) => { setCs(c); setPg('case'); }} />}{pg === 'case' && cs && <CasePage key={cs.id} go={setCs} c={cs} prof={prof} setProfile={setProfile} recs={l?.recs ?? []} play={play} resume={open} />}</div></div>}
  </section>;
}
