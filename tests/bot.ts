import * as g from '../src/engine/engine';
import { CATS, askBrief, evaluate, strength } from '../src/engine/evaluate';
import type { Approach, CaseFile, Question, State } from '../src/engine/types';
/** A tireless detective who does everything on offer. Used to prove that everything in the case can actually be reached. */
export class Bot {
  s: State; c: CaseFile;
  constructor(c: CaseFile, o: Partial<{ diff: State['diff']; relaxed: boolean; asks: Question['kind'] }> = {}) { this.c = c; this.s = g.newGame(c, { detective: 'T. Ester', diff: 'detective', relaxed: o.relaxed ?? false, ...(o.diff && { diff: o.diff }) }); for (const q of c.ask3.filter((x) => x.kind === (o.asks ?? 'same')).slice(0, 3)) this.s = askBrief(c, this.s, q.id); for (const e of c.begin.ev ?? []) this.s = g.readUp(c, this.s, e); }
  room(min: number) { if (g.blocked(this.s, min)) this.s = g.endDay(this.c, this.s); return !g.blocked(this.s, min); }
  go(loc: string) { if (this.s.loc !== loc) { const m = g.route(this.c, this.s.loc, loc).min; if (!this.room(m + 30)) return false; this.s = g.travel(this.c, this.s, loc); } return true; }
  act(path: string, id: string) {
    const [l, v, sp] = path.split('/'); this.go(l); const spot = this.c.locations.find((x) => x.id === l)!.views.find((x) => x.id === v)!.spots.find((x) => x.id === sp)!;
    const a = spot.acts!.find((x) => x.id === id)!; if (!g.has(this.c, this.s, a.cond) || !g.has(this.c, this.s, spot.cond)) throw new Error('not available: ' + path + '/' + id);
    this.room(a.min); this.go(l); this.s = g.doAct(this.c, this.s, g.actKey(l, v, sp, a), a, path).s;
  }
  req(id: string) { const r = this.c.requests.find((x) => x.id === id)!; const st = g.requestState(this.c, this.s, r); if (st !== 'open') throw new Error(`request ${id} is ${st}`); const n = this.s; this.s = g.request(this.c, this.s, id); if (n === this.s) throw new Error('no capacity for ' + id); }
  call(id: string) { const k = this.c.calls.find((x) => x.id === id)!; if (!g.has(this.c, this.s, k.cond)) throw new Error('no call ' + id); this.room(k.min); this.s = g.phone(this.c, this.s, k); }
  view(id: string) { if (!(id in this.s.cctv)) throw new Error('no footage ' + id); this.s = g.watch(this.c, this.s, id); }
  frame(mark: string) { for (const f of this.c.footage) for (const seg of f.segs) for (const m of seg.marks ?? []) if (m.id === mark && f.id in this.s.cctv) { const r = g.capture(this.c, this.s, f.id, seg.id, m.from); this.s = r.s; return 'cap:' + r.id; } throw new Error('no frame for ' + mark); }
  talk(who: string, formal = false) { const p = this.c.people.find((x) => x.id === who)!; if (!formal) { const w = g.whereIs(this.c, this.s, p); if (w?.loc !== this.s.loc) throw new Error(`${who} is not at ${this.s.loc} on ${g.clock(this.s.now)}`); } this.s = g.startInterview(this.c, this.s, who, formal); }
  ask(id: string, ...ap: Approach[]) { const p = this.c.people.find((x) => x.id === this.s.talking!.who)!, t = g.topicsOf(this.c, this.s, p).find((x) => x.id === id); if (!t) throw new Error(`${p.id} has no open topic ${id}; open: ${g.topicsOf(this.c, this.s, p).map((x) => x.id)}`); this.s = g.ask(this.c, this.s, t).s; for (const a of ap) if (this.s.talking) this.s = g.approach(this.c, this.s, a).s; }
  show(key: string) { const r = g.show(this.c, this.s, key, key); this.s = r.s; return r.hit; }
  bye() { this.s = g.endInterview(this.s); }
  until(h: number) { const n = h * 60 - (this.s.now % 1440); if (n > 0) this.s = g.wait(this.c, this.s, n); }
  night() { this.s = g.endDay(this.c, this.s); }

  /** Exhaustively do whatever is possible here and now. */
  sweep(skip: (k: string) => boolean = () => false) {
    const { c } = this; let did = 0;
    for (const r of c.requests) if (g.requestState(c, this.s, r) === 'open' && !skip('req:' + r.id)) { const b = this.s; this.s = g.request(c, this.s, r.id); if (b !== this.s) did++; }
    for (const k of c.calls) if (!skip('call:' + k.id) && !(('call:' + k.id) in this.s.did) && g.has(c, this.s, k.cond) && !g.blocked(this.s, k.min)) { this.call(k.id); did++; }
    for (const f of c.footage) if (f.id in this.s.cctv && !(f.id in this.s.watched) && !g.blocked(this.s, f.min)) { this.view(f.id); did++; for (const seg of f.segs) for (const m of seg.marks ?? []) this.s = g.capture(c, this.s, f.id, seg.id, m.from).s; }
    const here = c.locations.find((l) => l.id === this.s.loc)!;
    for (const v of here.views) if (g.has(c, this.s, v.cond)) for (const sp of v.spots) if (g.has(c, this.s, sp.cond)) for (const a of sp.acts ?? []) { const k = g.actKey(here.id, v.id, sp.id, a); if (!(k in this.s.did) && !skip('act:' + k) && g.has(c, this.s, a.cond) && !g.blocked(this.s, a.min)) { this.s = g.doAct(c, this.s, k, a, sp.label).s; did++; } }
    for (const w of c.warrants) if (!(('warrant_' + w.who) in this.s.fl) && w.need < 50) { const ks = [...Object.keys(this.s.ev).map((e) => 'ev:' + e), ...Object.keys(this.s.st).map((e) => 'st:' + e), ...Object.keys(this.s.caps).map((e) => 'cap:' + e)]; const sum = ks.flatMap((k) => g.groundsOf(this.s, k)).reduce((n, k) => n + (w.grounds[k] ?? 0), 0); if (sum >= w.need && !g.blocked(this.s, 60)) { this.s = g.warrant(c, this.s, w.who, ks).s; did++; } }
    return did;
  }
  grill(who: string, order: Approach[] = ['reassure', 'clarify', 'silence', 'corroborate', 'press']) {
    const { c } = this, p = c.people.find((x) => x.id === who)!; if (g.blocked(this.s, 45)) return; if ((this.s.iv[who]?.barredUntil ?? 0) > this.s.now) return; if (g.whereIs(c, this.s, p)?.loc !== this.s.loc) return;
    this.talk(who); let guard = 0;
    while (this.s.talking && guard++ < 60) {
      const iv = this.s.iv[who]; const t = g.topicsOf(c, this.s, p).find((x) => !iv.asked[x.id] || x.alt?.some((a) => g.has(c, this.s, a.cond) && iv.asked[x.id] < 3));
      const keys = [...Object.keys(this.s.ev).map((e) => 'ev:' + e), ...Object.keys(this.s.st).map((e) => 'st:' + e), ...Object.keys(this.s.caps).map((e) => 'cap:' + e)];
      const pr = (p.present ?? []).findIndex((x, i) => !iv.shown['#' + i] && g.has(c, this.s, x.cond) && x.on.some((o) => keys.some((k) => g.groundsOf(this.s, k).includes(o))));
      if (t) { this.ask(t.id); for (const a of order) if (this.s.talking && t.then?.[a]) this.s = g.approach(c, this.s, a).s; }
      else if (pr >= 0) { const x = p.present![pr], k = keys.find((q) => g.groundsOf(this.s, q).some((o) => x.on.includes(o)))!; this.show(k); this.s.iv[who].shown['#' + pr] = 1; }
      else break;
    }
    if (this.s.talking) this.bye();
  }
}

export const held = (b: Bot) => [...Object.keys(b.s.ev).map((e) => 'ev:' + e), ...Object.keys(b.s.st).map((e) => 'st:' + e), ...Object.keys(b.s.caps).map((e) => 'cap:' + e)];
/** Put everything that counts where it counts, and charge them. */
export function argue(c: CaseFile, b: Bot, accused: string) {
  b.s.files[accused] = Object.fromEntries(CATS.map((k) => [k, held(b).filter((x) => g.groundsOf(b.s, x).reduce((n, z) => n + (c.proof[accused]?.[k]?.[z] ?? 0), 0) > 0)]));
  b.s.draft.who = { pick: [accused], ex: [] }; return evaluate(c, b.s);
}
/** The strongest case that could ever be made against somebody, if everything in the file were on the board. */
export function ceiling(c: CaseFile, who: string) { const p = c.proof[who] ?? {}; return Math.floor(CATS.reduce((n, k) => n + Math.min(100, Object.values(p[k] ?? {}).filter((x) => x > 0).reduce((a, x) => a + x, 0)), 0) / 3); }
export { strength };
export const dayNo = (b: Bot) => Math.floor(b.s.now / 1440) + 1;

