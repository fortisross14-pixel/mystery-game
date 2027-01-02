import { useEffect, useRef, useState } from 'react';
import type { Settings } from '../engine/career';
import * as S from '../engine/saves';
import { stamp } from '../engine/time';
import { Btn, Desk, cx } from './bits';
import { ago } from './keys';
import { useGame } from './store';

export const Switch = ({ on, set, label, note }: { on: boolean; set: (v: boolean) => void; label: string; note?: string }) => <button type="button" role="switch" aria-checked={on} className={cx('switch', on && 'on')} onClick={() => set(!on)}><span><b>{label}</b>{note && <small>{note}</small>}</span><i /></button>;
export function SettingsList({ v, set }: { v: Settings; set: (p: Partial<Settings>) => void }) {
  return <div className="setlist"><Switch on={v.sound} set={(x) => set({ sound: x })} label="Sound" />
    {v.sound && <><label className="slide"><span>Effects and rooms</span><input type="range" min={0} max={1} step={.05} value={v.fx} onChange={(e) => set({ fx: +e.target.value })} /></label><label className="slide"><span>Music</span><input type="range" min={0} max={1} step={.05} value={v.music} onChange={(e) => set({ music: +e.target.value })} /></label></>}
    <label className="slide"><span>Text size</span><input type="range" min={.85} max={1.35} step={.05} value={v.text} onChange={(e) => set({ text: +e.target.value })} /></label>
    <Switch on={v.highlight} set={(x) => set({ highlight: x })} label="Outline things you can look at" note="It doesn’t tell you which ones matter" /><Switch on={v.bar} set={(x) => set({ bar: x })} label="Shortcut bar" /><Switch on={v.calm} set={(x) => set({ calm: x })} label="Less movement" /></div>;
}
/** Is there a newer build on the server? Nothing is assumed: offline says so. */
export function Version({ before }: { before?: () => Promise<boolean> }) {
  const [m, setM] = useState(''), [newer, setN] = useState(false), [busy, setB] = useState(false);
  const check = async () => { setB(true); setM(''); try { const r = await fetch('./version.json?t=' + Date.now(), { cache: 'no-store' }); if (!r.ok) throw 0; const j = await r.json(); if (j.version === __VERSION__) { setN(false); setM('You have the newest version.'); } else { setN(true); setM(`Version ${j.version} is ready.`); } } catch { setN(false); setM('I couldn’t check. You may be offline.'); } setB(false); };
  const load = async () => { setB(true); if (before && !(await before())) { setM('Your game couldn’t be saved, so I haven’t refreshed. Save it to a file first.'); setB(false); return; } try { const r = await navigator.serviceWorker?.getRegistration(); await Promise.race([r?.update(), new Promise((k) => setTimeout(k, 4000))]); } catch { /* the reload below still asks the server */ } location.replace(location.pathname + '?v=' + Date.now()); };
  return <div className="version"><p><b>Version {__VERSION__}</b> <span>{new Date(__BUILT__).toLocaleString(undefined, { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span></p><div className="row">{newer ? <Btn kind="main" off={busy} on={() => void load()}>Save and refresh</Btn> : <Btn off={busy} on={() => void check()}>{busy ? 'Checking' : 'Check for a newer version'}</Btn>}</div>{m && <p className="soft" role="status">{m}</p>}</div>;
}
export const download = (name: string, text: string) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' })); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
export function Options() {
  const { s, save, saveNow, profile, setProfile, say, quit, ask, go } = useGame(), [copies, setC] = useState<S.Rec[]>([]), [, tick] = useState(0), name = useRef<HTMLInputElement>(null);
  const load = () => S.list().then((l) => setC(l.recs.filter((r) => r.meta?.kind === 'copy' && r.meta.game === S.gameId(s)).sort((a, b) => b.saved - a.saved))); useEffect(() => { void load(); const t = setInterval(() => tick((x) => x + 1), 5000); return () => clearInterval(t); }, []);
  const copy = async () => { const r = await S.put(S.record(s, 'copy', name.current?.value.trim() || stamp(s.now)), { copy: true }); say(r.ok ? { title: 'Copy saved' } : { title: 'That copy wasn’t saved', text: r.msg, kind: 'bad' }); if (name.current) name.current.value = ''; void load(); };
  return <Desk title="Options" cls="options"><div className="optcols"><section><h2>Your game</h2><p className={cx('saved', save.st)}>{save.st === 'failed' ? 'The last change isn’t saved. Save to a file now, so you don’t lose it.' : save.st === 'saving' ? 'Saving' : `Saved ${ago(save.at)}`}{save.st === 'saved' && save.where === 'local' && '. This browser’s main storage isn’t working, so it’s in the small backup store. Keep a file as well.'}</p>{save.msg && save.st === 'failed' && <p className="soft">{save.msg}</p>}
    <div className="row"><Btn kind="main" on={() => void saveNow().then((ok) => say(ok ? { title: 'Saved, and read back to check' } : { title: 'It didn’t save', text: 'Save to a file instead.', kind: 'bad' }))}>Save now</Btn><Btn on={() => download(`casefile-${s.detective.replace(/\W+/g, '-').toLowerCase() || 'game'}-day${Math.floor(s.now / 1440) + 1}.json`, S.toFile(s))}>Save to a file</Btn></div>
    <div className="row"><input ref={name} maxLength={40} placeholder="Name for a copy" /><Btn on={() => void copy()}>Keep a copy</Btn></div>{copies.length > 0 && <ul className="copies">{copies.map((r) => <li key={r.id}>{r.meta!.label}<small>{stamp(r.meta!.now)}, {ago(r.saved)}</small></li>)}</ul>}<p className="soft">Copies and files open from the title screen.</p>
    <div className="row"><Btn on={() => go('help')}>How to play</Btn><Btn on={() => void saveNow().then(async (ok) => { if (ok || (await ask({ title: 'Your game isn’t saved', text: 'If you leave now, you could lose the last few changes.', yes: 'Leave anyway' }))) quit(); })}>Title screen</Btn></div></section>
    <section><h2>Settings</h2><SettingsList v={profile.settings} set={(p) => setProfile((x) => ({ ...x, rev: x.rev + 1, settings: { ...x.settings, ...p } }))} /></section><section><h2>This version</h2><Version before={saveNow} /></section></div></Desk>;
}
export const HELP: [string, string][] = [
  ['Time is what you spend', 'Searching, driving and interviews use up the clock, and every price is shown before you commit. Reading and thinking are free, and so is the board.'],
  ['Put other people to work', 'The lab, the records bureau and your sergeant all work while you’re doing something else. They can only hold so much at once, so choose.'],
  ['People lie', 'It doesn’t mean they did it. Show them things. Go back when you know more.'],
  ['Watch the recordings yourself', 'Nobody will tell you what’s on them. When you see something, capture that frame: it becomes evidence.'],
  ['The board is the case', 'For each suspect, put up what shows motive, means and opportunity. One thing can count against several people, and in more than one column. Important evidence counts for more, and something that proves nothing costs you a little.'],
  ['Ask your sergeant', 'They’ll tell you roughly how strong your case against somebody looks, from what’s on the board. They won’t know whether it’s the right person. It takes ten minutes.'],
  ['Tie things together', 'Pin up people, places and notes too, and run red thread between them. On a laptop, drag things onto the cork and pull a thread from any red pin. If two things belong together, it may give you somewhere new to go.'],
  ['Knowing isn’t proving', 'You can charge somebody whenever you like. Over 95%, you win. From 80, you have a good chance. From 65, a poor one. Under 65, the case fails.'],
  ['With a keyboard', 'Number keys open the pages on the left, and pick questions when you’re talking to somebody. The arrows move between rooms. Enter does the main thing, E shows evidence, Esc goes back. On the board, the mouse wheel zooms, F shows everything, and Delete takes something down.'],
];
export function Help() { return <Desk title="How to play" cls="help"><ol className="helpl">{HELP.map(([a, b]) => <li key={a}><h2>{a}</h2><p>{b}</p></li>)}</ol></Desk>; }
