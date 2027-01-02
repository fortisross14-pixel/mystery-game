/** All sound is made on the spot: no recordings. Quiet by design. */
import type { Settings } from '../engine/career';
let ac: AudioContext | null = null, fx: GainNode, bed: GainNode, mus: GainNode, noise: AudioBuffer, set: Settings | null = null, scene = '', stopBed: (() => void) | null = null, timer = 0;
const now = () => ac!.currentTime;
function boot() {
  if (ac) return true; const A = window.AudioContext ?? (window as any).webkitAudioContext; if (!A) return false;
  ac = new A(); const out = ac.createDynamicsCompressor(); out.connect(ac.destination);
  fx = ac.createGain(); bed = ac.createGain(); mus = ac.createGain(); for (const g of [fx, bed, mus]) g.connect(out);
  noise = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  apply(); return true;
}
function apply() { if (!ac || !set) return; const on = set.sound ? 1 : 0; fx.gain.setTargetAtTime(on * set.fx, now(), .05); bed.gain.setTargetAtTime(on * set.fx * .55, now(), .4); mus.gain.setTargetAtTime(on * set.music * .5, now(), .6); }
export function settings(s: Settings) { set = s; apply(); }
/** Browsers only allow sound after a touch. */
export function wake() { if (!set?.sound) return; if (boot() && ac!.state === 'suspended') void ac!.resume(); if (scene && !stopBed) ambience(scene); }
export function hush() { void ac?.suspend(); }
function burst(t: number, len: number, freq: number, q: number, vol: number, type: BiquadFilterType = 'bandpass', to = fx) { const s = ac!.createBufferSource(); s.buffer = noise; const f = ac!.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q; const g = ac!.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(.01, len / 4)); g.gain.exponentialRampToValueAtTime(.0001, t + len); s.connect(f).connect(g).connect(to); s.start(t, Math.random() * 2, len + .05); }
function tone(t: number, len: number, freq: number, vol: number, type: OscillatorType = 'sine', to = fx, att = .01) { const o = ac!.createOscillator(); o.type = type; o.frequency.value = freq; const g = ac!.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + att); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(to); o.start(t); o.stop(t + len + .05); return o; }
export type Fx = 'paper' | 'tap' | 'shutter' | 'bag' | 'pin' | 'string' | 'phone' | 'dial' | 'click' | 'stamp' | 'door' | 'result' | 'hit' | 'tape' | 'found' | 'person';
export function play(k: Fx) {
  if (!set?.sound || !boot() || ac!.state !== 'running') return; const t = now() + .005;
  switch (k) {
    case 'paper': burst(t, .12, 3200, .7, .16); burst(t + .07, .16, 4600, .8, .11); break;
    case 'tap': burst(t, .035, 1700, 2, .13); break;
    case 'click': burst(t, .02, 3800, 3, .2); break;
    case 'shutter': burst(t, .03, 2600, 1.4, .5); burst(t + .07, .05, 1500, 1.2, .4); break;
    case 'bag': for (let i = 0; i < 6; i++) burst(t + i * .05 + Math.random() * .03, .05, 5200 + Math.random() * 2200, 1.2, .12); break;
    case 'pin': burst(t, .05, 900, 2, .5); tone(t, .05, 180, .2); break;
    case 'string': tone(t, .18, 210, .09, 'triangle'); burst(t, .1, 2400, 2, .06); break;
    case 'phone': for (let r = 0; r < 2; r++) for (let i = 0; i < 12; i++) { tone(t + r * .75 + i * .035, .05, 1180, .05, 'square'); tone(t + r * .75 + i * .035, .05, 1470, .04, 'square'); } break;
    case 'dial': for (const [i, f] of [[0, 697], [1, 852], [2, 770]]) { tone(t + i * .13, .09, f, .07); tone(t + i * .13, .09, f * 1.7, .05); } break;
    case 'stamp': tone(t, .12, 90, .5); burst(t, .08, 500, 1, .5); break;
    case 'door': tone(t, .22, 74, .5); burst(t, .15, 260, 1, .5); burst(t + .05, .04, 2100, 3, .2); break;
    case 'result': tone(t, 1.4, 392, .07, 'sine', fx, .03); tone(t + .14, 1.6, 523.3, .06, 'sine', fx, .03); break;
    case 'hit': tone(t, 2.6, 55, .55, 'sine', fx, .02); tone(t, 1.8, 82.4, .2, 'triangle', fx, .02); burst(t, .5, 180, .7, .3, 'lowpass'); break;
    case 'found': burst(t, .03, 2600, 1.4, .4); burst(t + .06, .05, 1500, 1.2, .3); tone(t + .1, 1.1, 587.3, .07, 'sine', fx, .02); tone(t + .2, 1.5, 880, .06, 'sine', fx, .02); tone(t + .1, .5, 73.4, .25, 'sine', fx, .02); break;
    case 'person': tone(t, 2.2, 65.4, .5, 'sine', fx, .02); tone(t + .05, 1.9, 98, .2, 'triangle', fx, .02); tone(t + .32, 1.6, 311.1, .07, 'sine', fx, .05); tone(t + .5, 1.8, 392, .06, 'sine', fx, .05); burst(t, .3, 220, .8, .25, 'lowpass'); break;
    case 'tape': burst(t, .25, 1100, 5, .1); break;
  }
}
function loop(freq: number, q: number, vol: number, type: BiquadFilterType, wob = 0) { const s = ac!.createBufferSource(); s.buffer = noise; s.loop = true; const f = ac!.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q; const g = ac!.createGain(); g.gain.value = 0; g.gain.linearRampToValueAtTime(vol, now() + 2); s.connect(f).connect(g).connect(bed); s.start(); let l: OscillatorNode | undefined; if (wob) { l = ac!.createOscillator(); l.frequency.value = wob; const lg = ac!.createGain(); lg.gain.value = vol * .5; l.connect(lg).connect(g.gain); l.start(); } return () => { g.gain.cancelScheduledValues(now()); g.gain.setTargetAtTime(0, now(), .4); s.stop(now() + 2); l?.stop(now() + 2); }; }
function hum(f: number, vol: number) { const o = ac!.createOscillator(); o.type = 'triangle'; o.frequency.value = f; const g = ac!.createGain(); g.gain.value = 0; g.gain.linearRampToValueAtTime(vol, now() + 2); o.connect(g).connect(bed); o.start(); return () => { g.gain.cancelScheduledValues(now()); g.gain.setTargetAtTime(0, now(), .4); o.stop(now() + 2); }; }
/** office: rain and a lamp · room: a quiet house · out: wind · road: wind and traffic · shop: strip lights · bar: murmur · talk: almost nothing · film: music only · none: silence */
export function ambience(k: string) {
  scene = k; if (!ac || !set?.sound) return; stopBed?.(); stopBed = null; clearInterval(timer); const xs: (() => void)[] = [];
  if (k === 'office') xs.push(loop(2600, .4, .05, 'highpass'), loop(900, .5, .045, 'bandpass', .13), hum(100, .006));
  if (k === 'room') xs.push(loop(240, .6, .05, 'lowpass', .07)); if (k === 'out') xs.push(loop(420, .8, .1, 'bandpass', .09)); if (k === 'road') xs.push(loop(190, .7, .2, 'lowpass', .05), loop(520, .8, .06, 'bandpass', .11));
  if (k === 'shop') xs.push(hum(100, .016), hum(200, .008), loop(180, .6, .05, 'lowpass')); if (k === 'bar') xs.push(loop(420, 1.1, .07, 'bandpass', .31), loop(820, 1.6, .025, 'bandpass', .47)); if (k === 'talk') xs.push(hum(100, .01));
  const tunes: Record<string, [number[], number]> = { office: [[110, 130.8, 164.8, 98], 13000], film: [[73.4, 110, 87.3, 98], 6500], room: [[82.4, 98], 21000] }, tn = tunes[k];
  if (tn) { let i = 0; const go = () => { if (!ac || ac.state !== 'running') return; const f = tn[0][i++ % tn[0].length], t = now(); for (const [m, v] of [[1, .16], [1.5, .07], [2.01, .05]] as const) tone(t, 9, f * m, v, 'sine', mus, 3); if (i % 3 === 0) tone(t + 2.5, 5, f * 4, .03, 'triangle', mus, .02); }; go(); timer = window.setInterval(go, tn[1]); }
  stopBed = () => xs.forEach((f) => f());
}
