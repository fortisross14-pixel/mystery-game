import { Component, useEffect, useRef, useState, type ReactNode } from 'react';
import { art } from './art';
import { Btn, Cost, Face, Layer, Thumb, cx } from './bits';
import { look } from './keys';
import { useMeet } from './people';
import { useGame, useOverlays } from './store';
import { play } from './sound';

/** If a reveal ever fails, it's skipped: what was found is already in the file. */
class Safe extends Component<{ skip: () => void; children: ReactNode }, { bad: boolean }> {
  state = { bad: false };
  static getDerivedStateFromError() { return { bad: true }; }
  componentDidCatch() { this.props.skip(); }
  render() { return this.state.bad ? null : this.props.children; }
}
export function Reveal() { const { s, edit } = useGame(); return <Safe key={(s.news ?? []).join()} skip={() => edit((x) => { x.news = []; })}><Reveals /></Safe>; }
/** Something new has turned up: it gets its moment, whatever it is. People come last, one big photograph at a time. */
function Reveals() {
  const { c, s, I, nav, edit } = useGame(), { item, asking, picking, newer } = useOverlays(), [out, setOut] = useState(false);
  const hold = !!s.result || !!s.talking || !!item || !!asking || !!picking || !!newer || ['night', 'morning', 'end', 'talk', 'submit'].includes(nav.to);
  const all = [...new Set(s.news ?? [])], things = all.filter((k) => !k.startsWith('pe:')), who = all.filter((k) => k.startsWith('pe:')), now = things.length ? things : who.slice(0, who.length > 3 ? 99 : 1), key = now.join();
  useEffect(() => { setOut(false); }, [key]);
  if (hold || !now.length) return null;
  const done = (then?: () => void) => { if (out) return; setOut(true); play('pin'); window.setTimeout(() => { edit((x) => { x.news = (x.news ?? []).filter((k) => !now.includes(k)); }); then?.(); }, 230); };
  void c; void I;
  return things.length ? <Things key={key} ks={now} out={out} done={done} /> : now.length > 1 ? <Crowd key={key} ids={now.map((k) => k.slice(3))} out={out} done={done} /> : <Who key={key} id={now[0].slice(3)} out={out} done={done} />;
}
type P = { out: boolean; done: (then?: () => void) => void };
function Things({ ks, out, done }: P & { ks: string[] }) {
  const { c, s, I, go, open } = useGame(), one = ks.length === 1 ? ks[0] : null, show = ks.slice(0, 5), main = useRef<HTMLDivElement>(null);
  useEffect(() => { play('found'); main.current?.querySelector<HTMLElement>('.btn.main')?.focus({ preventScroll: true }); }, []);
  const kind = (k: string) => (k.startsWith('loc:') ? 'New place' : k.startsWith('cctv:') ? 'New recording' : 'New evidence'), same = new Set(ks.map(kind));
  const act = (k: string) => done(() => (k.startsWith('ev:') ? open(k) : k.startsWith('loc:') ? go('map', k.slice(4)) : go('tapes', k.slice(5))));
  const from = one?.startsWith('ev:') ? s.ev[one.slice(3)]?.from : undefined, text = !one ? '' : one.startsWith('ev:') ? I.ev.get(one.slice(3))!.desc : one.startsWith('loc:') ? I.loc.get(one.slice(4))!.blurb : I.cctv.get(one.slice(5))!.place;
  return <Layer cls={cx('reveal', out && 'out')} label={same.size === 1 && one ? kind(one) : 'New evidence'} close={() => done()}><div className={cx('rv', one ? 'one' : 'many')} ref={main}>
    <div className="rvh"><b className="rvs">{one ? kind(one) : same.size === 1 ? `${ks.length} new ${kind(ks[0]).slice(4).replace('evidence', 'pieces of evidence').replace(/(place|recording)$/, '$1s')}` : `${ks.length} new things`}</b></div>
    <div className="rvc">{show.map((k, i) => <div key={k} className="rvi" style={{ ['--i' as string]: i, ['--r' as string]: `${((i * 53) % 7) - 3}deg` }}><RevealCard k={k} on={() => act(k)} /></div>)}</div>
    {one ? <div className="rvt"><h2>{one.startsWith('cctv:') ? I.cctv.get(one.slice(5))!.name : look(c, s, one).name}</h2><p>{text}</p>{from && from !== 'Case file' && <small>{from}</small>}</div> : <div className="rvt">{ks.length > show.length && <p>And {ks.length - show.length} more, in your evidence box.</p>}</div>}
    <div className="row"><Btn kind="main" on={() => done()}>Carry on</Btn>{one && <Btn on={() => act(one)}>{one.startsWith('ev:') ? 'Look at it' : one.startsWith('loc:') ? 'See the map' : 'Watch it'}</Btn>}{one?.startsWith('ev:') && <Btn icon="board" on={() => done(() => go('board', 'put', one))}>Put it on the board</Btn>}</div>
  </div></Layer>;
}
function RevealCard({ k, on }: { k: string; on: () => void }) {
  const { c, s, I } = useGame(); if (k.startsWith('ev:')) return <Thumb k={k} on={on} />;
  const f = k.startsWith('cctv:') ? I.cctv.get(k.slice(5))! : null, l = f ? null : look(c, s, k);
  return <button type="button" className="thumb" onClick={on}><span className={cx('pic', f && 'tapepic')}>{f ? <span className="still"><i>REC</i>{f.place}</span> : <img src={l!.img ?? art('hq_office')} alt="" />}</span><span className="cap">{f ? f.name : l!.name}</span></button>;
}
function Who({ id, out, done }: P & { id: string }) {
  const { I, go } = useGame(), p = I.pe.get(id)!, m = useMeet(p), box = useRef<HTMLDivElement>(null); useEffect(() => { play('person'); box.current?.querySelector<HTMLElement>('.btn.main')?.focus({ preventScroll: true }); }, []);
  const here = m.here && !m.barred, there = !m.here && m.known && !m.barred;
  return <Layer cls={cx('reveal', 'who1', out && 'out')} label="Key person" close={() => done()}><div className="kp" ref={box}>
    <svg className="kps" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 8Q30 30 34 12T100 30" /><path d="M0 92Q50 70 100 96" /></svg>
    <div className="kpf"><Face id={p.portrait} /></div>
    <div className="kpt"><b className="rvs">Key person</b><h2>{p.name}</h2><p className="role">{p.role}</p><p>{p.age}. {p.job}.</p><p className="kpw">{here ? 'They’re here now.' : m.where}</p>
      <div className="row">{here ? <Btn kind="main" on={() => done(() => m.begin(false))}>Speak to them here <Cost min={45} /></Btn> : there ? <Btn kind="main" on={() => done(() => m.goThere())}>Go to them <Cost min={m.min} /></Btn> : <Btn kind="main" on={() => done()}>Carry on</Btn>}{(here || there) && <Btn on={() => done()}>Not now</Btn>}<Btn on={() => done(() => go('people', id))}>Their file</Btn></div></div>
  </div></Layer>;
}
function Crowd({ ids, out, done }: P & { ids: string[] }) {
  const { I, go } = useGame(), box = useRef<HTMLDivElement>(null); useEffect(() => { play('person'); box.current?.querySelector<HTMLElement>('.btn.main')?.focus({ preventScroll: true }); }, []);
  return <Layer cls={cx('reveal', out && 'out')} label="Key people" close={() => done()}><div className="rv many" ref={box}><div className="rvh"><b className="rvs">{ids.length} key people</b></div><div className="rvc">{ids.map((id, i) => { const p = I.pe.get(id)!; return <div key={id} className="rvi" style={{ ['--i' as string]: i, ['--r' as string]: `${((i * 53) % 7) - 3}deg` }}><button type="button" className="mug" onClick={() => done(() => go('people', id))}><Face id={p.portrait} /><b>{p.name}</b><small>{p.role}</small></button></div>; })}</div><div className="row"><Btn kind="main" on={() => done()}>Carry on</Btn><Btn on={() => done(() => go('people'))}>See everybody</Btn></div></div></Layer>;
}
