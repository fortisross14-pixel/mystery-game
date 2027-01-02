import type { Act, Approach, Call, CaseFile, Cond, Effect, Line, Location, Person, Present, Presence, Reply, Request, State, Topic } from './types';
import { DAY, DAY_END, DAY_START, NIGHT, T, clock, dayOf, dur } from './time';

/** All rules live here as plain functions: (case, state) → state. No DOM, no case knowledge. */

const memo = new WeakMap<CaseFile, ReturnType<typeof build>>();
function build(c: CaseFile) {
  const by = <X extends { id: string }>(xs: X[]) => new Map(xs.map((x) => [x.id, x]));
  const g = new Map<string, [string, number][]>();
  for (const [a, b, m] of c.roads) { g.set(a, [...(g.get(a) ?? []), [b, m]]); g.set(b, [...(g.get(b) ?? []), [a, m]]); }
  return { ev: by(c.evidence), st: by(c.statements), pe: by(c.people), loc: by(c.locations), req: by(c.requests), cctv: by(c.footage), roads: g };
}
export const idx = (c: CaseFile) => { let i = memo.get(c); if (!i) memo.set(c, (i = build(c))); return i; };

export const LIMITS = {
  story: { lab: 3, records: 4, patience: 6, days: 1 },
  detective: { lab: 2, records: 3, patience: 0, days: 0 },
  veteran: { lab: 2, records: 2, patience: -3, days: -1 },
};

export function newGame(c: CaseFile, o: { detective: string; diff: State['diff']; relaxed: boolean; helper?: State['helper'] }): State {
  const s: State = {
    v: 1, rev: 0, caseId: c.id, created: Date.now(), ...o, now: T(c.start), loc: c.startLoc, days: Math.max(Math.min(2, c.days), c.days + LIMITS[o.diff].days), brief: [], fatigue: 0, overtime: 0,
    ev: {}, st: {}, fl: {}, pe: {}, places: {}, cctv: {}, did: {}, seen: {}, reqs: [], iv: {}, caps: {}, offset: {}, bookmarks: [], watched: {},
    board: { nodes: [], links: [], x: 0, y: 0, z: 1 }, tl: [], hyps: [], files: {}, notes: '', notes2: [], inbox: [], news: [], fired: {}, insights: {}, hints: 0, hinted: {}, spent: {}, draft: {}, tutorial: {},
  };
  apply(c, s, c.begin, 'Case file'); s.news = [];
  /* the people in the papers are only names until you've read them */ for (const p of Object.keys(s.pe)) if (!c.begin.pe?.includes(p)) delete s.pe[p];
  return s;
}

// ---------------------------------------------------------------- conditions
export function has(c: CaseFile, s: State, q?: Cond): boolean {
  if (!q) return true;
  if (Array.isArray(q)) return q.every((x) => has(c, s, x));
  if (typeof q === 'object') {
    if ('any' in q) return q.any.some((x) => has(c, s, x));
    if ('not' in q) return !has(c, s, q.not);
    return q.of.filter((x) => has(c, s, x)).length >= q.atLeast;
  }
  const tm = /^t(>=|<)(D.+)$/.exec(q);
  if (tm) return tm[1] === '<' ? s.now < T(tm[2]) : s.now >= T(tm[2]);
  const i = q.indexOf(':'), k = q.slice(0, i), v = q.slice(i + 1);
  switch (k) {
    case 'ev': return v in s.ev;
    case 'st': return v in s.st;
    case 'fl': return v in s.fl;
    case 'pe': return v in s.pe;
    case 'loc': return v in s.places;
    case 'mk': return Object.values(s.caps).some((x) => x.marks.includes(v));
    case 'ins': return v in s.insights;
    case 'cctv': return v in s.cctv;
    case 'req': return s.reqs.some((r) => r.id === v);
    case 'done': return s.reqs.some((r) => r.id === v && r.done);
    case 'put': return Object.values(s.files).some((f) => Object.values(f).some((ks) => ks.some((k) => k === v || groundsOf(s, k).includes(v))));
    case 'iv': return !!s.iv[v]?.sessions.length;
    case 'did': return v in s.did;
    case 'rap': { const m = /^(\w+)>=(-?\d+)$/.exec(v)!; return (s.iv[m[1]]?.rap ?? 0) >= +m[2]; }
  }
  throw new Error('unknown condition ' + q);
}

/** Mutates s. Returns names of what is new, for notices. */
export function apply(c: CaseFile, s: State, e: Effect | undefined, from: string): string[] {
  const news: string[] = [], I = idx(c);
  if (!e) return news;
  const met = (p: string) => { s.pe[p] = s.now; if (I.pe.get(p)!.topics) (s.news ??= []).push('pe:' + p); }, tell = (k: string) => (s.news ??= []).push(k);
  const must = (m: Map<string, unknown>, id: string, what: string) => { if (!m.has(id)) throw new Error(`unknown ${what} ${id}`); };
  for (const id of e.ev ?? []) if (!(id in s.ev)) {
    must(I.ev, id, 'evidence'); s.ev[id] = { t: s.now, fresh: true, from }; news.push(I.ev.get(id)!.name); tell('ev:' + id);
    for (const p of I.ev.get(id)!.people ?? []) if (!(p in s.pe) && I.pe.has(p)) met(p);
  }
  for (const id of e.st ?? []) if (!(id in s.st)) { must(I.st, id, 'statement'); s.st[id] = s.now; }
  for (const id of e.fl ?? []) if (!(id in s.fl)) s.fl[id] = s.now;
  for (const id of e.pe ?? []) if (!(id in s.pe)) { must(I.pe, id, 'person'); met(id); news.push(I.pe.get(id)!.name); }
  for (const id of e.loc ?? []) if (!(id in s.places)) { must(I.loc, id, 'location'); s.places[id] = s.now; news.push(I.loc.get(id)!.name); if (id !== c.hq) tell('loc:' + id); }
  for (const id of e.cctv ?? []) if (!(id in s.cctv)) { must(I.cctv, id, 'footage'); s.cctv[id] = s.now; news.push(I.cctv.get(id)!.name); tell('cctv:' + id); }
  return news;
}
/** Everything this would give you is yours already. */
export const holds = (s: State, e?: Effect) => { const n = [...(e?.ev ?? []).map((x) => x in s.ev), ...(e?.cctv ?? []).map((x) => x in s.cctv)]; return n.length > 0 && n.every(Boolean) && (e!.fl ?? []).every((x) => x in s.fl) && (e!.loc ?? []).every((x) => x in s.places); };
/** Reading a paper tells you who is in it. */
export function readUp(c: CaseFile, s0: State, id: string): State {
  const I = idx(c), who = (I.ev.get(id)?.people ?? []).filter((p) => !(p in s0.pe) && I.pe.get(p)?.topics); if (!who.length) return s0;
  const s = clone(s0); apply(c, s, { pe: who }, 'Case file'); settle(c, s); return bump(s);
}

// ---------------------------------------------------------------- clock
function mail(s: State, from: string, title: string, text: string, ev?: string[]) {
  s.inbox.unshift({ id: `m${s.inbox.length}`, t: s.now, from, title, text, ev });
}

/** Move the clock, letting results and events land at the minute they are due. Mutates s. */
export function advance(c: CaseFile, s: State, minutes: number, kind = 'other') {
  const end = s.now + minutes; s.spent[kind] = (s.spent[kind] ?? 0) + minutes;
  for (;;) {
    const r = s.reqs.filter((q) => !q.done && q.due <= end).sort((a, b) => a.due - b.due)[0];
    const e = c.events.filter((x) => x.at && !(x.id in s.fired) && T(x.at) <= end).sort((a, b) => T(a.at!) - T(b.at!))[0];
    const rt = r ? r.due : Infinity, et = e ? T(e.at!) : Infinity;
    if (rt === Infinity && et === Infinity) break;
    if (rt <= et) { s.now = Math.max(s.now, rt); r!.done = true; finish(c, s, idx(c).req.get(r!.id)!); }
    else {
      s.now = Math.max(s.now, et); s.fired[e!.id] = s.now;
      if (has(c, s, e!.cond)) { apply(c, s, e!.eff, e!.from ?? helper(c)); mail(s, e!.from ?? helper(c), e!.title, e!.text, e!.eff?.ev); }
    }
  }
  s.now = end;
  settle(c, s);
}
/** Events without a time fire as soon as their condition holds. */
export function settle(c: CaseFile, s: State) {
  for (const e of c.events) if (!e.at && !(e.id in s.fired) && has(c, s, e.cond)) {
    s.fired[e.id] = s.now; apply(c, s, e.eff, e.from ?? helper(c)); mail(s, e.from ?? helper(c), e.title, e.text, e.eff?.ev);
  }
  for (const p of suspects(c, s)) if (!('sus:' + p.id in s.fired)) { s.fired['sus:' + p.id] = s.now; mail(s, helper(c), `On the board: ${p.name}`, 'There’s a place for them on the board now. It’s empty until you put something there.'); }
}
/** People the detective has reason to suspect, so far. */
export const suspects = (c: CaseFile, s: State) => c.people.filter((p) => p.suspect && p.id in s.pe && has(c, s, p.suspect));
function finish(c: CaseFile, s: State, r: Request) {
  const a = r.alt?.find((x) => has(c, s, [x.cond]));
  const eff = a ? a.eff : r.eff; apply(c, s, eff, deptName(c, r.dept));
  mail(s, deptName(c, r.dept), r.name, a ? a.done : r.done, [...(eff?.ev ?? [])]);
}
/** Your helper's name in this game. */
export const helper = (c: CaseFile) => idx(c).pe.get('iris')!.name;
export const deptName = (c: CaseFile, d: Request['dept']) => (d === 'lab' ? 'Forensic laboratory' : d === 'records' ? 'Records bureau' : helper(c));

export const dayEnd = (s: State) => (dayOf(s.now) - 1) * DAY + DAY_END;
export const deadline = (s: State) => (s.relaxed ? Infinity : (s.days - 1) * DAY + DAY_END);
export const isLate = (s: State) => s.now >= dayEnd(s);
/** Why an action of this length cannot start now (null = fine). */
export function blocked(s: State, min: number): string | null {
  if (s.result) return 'The case is closed.';
  if (s.now >= deadline(s)) return 'The deadline has passed. Submit the case, or ask for an extension.';
  if (s.now + min > (dayOf(s.now) - 1) * DAY + NIGHT) return 'That would run past 23:00. End the day first.';
  return null;
}
export const needsOvertime = (s: State, min: number) => s.now + min > dayEnd(s) + 15;

export function endDay(c: CaseFile, s0: State, focus?: string): State {
  const s = clone(s0); const late = Math.max(0, s.now - dayEnd(s));
  s.overtime += late; s.fatigue = late > 60 ? 1 : 0; s.focus = focus;
  const wake = dayOf(s.now) * DAY + DAY_START + (late > 150 ? 90 : late > 60 ? 45 : 0);
  advance(c, s, wake - s.now, 'night'); s.loc = c.hq; s.talking = undefined; return bump(s);
}
export function extend(s0: State): State { const s = clone(s0); s.days += 1; s.extended = true; return bump(s); }

// ---------------------------------------------------------------- travel
export function route(c: CaseFile, a: string, b: string): { min: number; path: string[] } {
  if (a === b) return { min: 0, path: [a] };
  const g = idx(c).roads, d = new Map([[a, 0]]), prev = new Map<string, string>(), q = new Set([a]);
  while (q.size) {
    const u = [...q].sort((x, y) => d.get(x)! - d.get(y)!)[0]; q.delete(u); if (u === b) break;
    for (const [v, m] of g.get(u) ?? []) if (d.get(u)! + m < (d.get(v) ?? Infinity)) { d.set(v, d.get(u)! + m); prev.set(v, u); q.add(v); }
  }
  const path = [b]; while (path[0] !== a) { const p = prev.get(path[0]); if (!p) return { min: 60, path: [a, b] }; path.unshift(p); }
  return { min: d.get(b)!, path };
}
export function travel(c: CaseFile, s0: State, to: string): State {
  const s = clone(s0), m = route(c, s.loc, to).min; advance(c, s, m, 'travel'); s.loc = to; s.did['visit:' + to] ??= s.now; settle(c, s); return bump(s);
}

// ---------------------------------------------------------------- scenes
export const actKey = (loc: string, view: string, spot: string, a: Act) => `${loc}/${view}/${spot}/${a.id}`;
export function doAct(c: CaseFile, s0: State, key: string, a: Act, from: string): { s: State; news: string[] } {
  const s = clone(s0); advance(c, s, a.min, 'scene'); s.did[key] = s.now; const news = apply(c, s, a.eff, from); settle(c, s); return { s: bump(s), news };
}

// ---------------------------------------------------------------- requests
export const running = (c: CaseFile, s: State, d: Request['dept']) => s.reqs.filter((r) => !r.done && idx(c).req.get(r.id)!.dept === d);
export const capacity = (s: State, d: Request['dept']) => (d === 'assistant' ? 1 : LIMITS[s.diff][d]);
export const requestState = (c: CaseFile, s: State, r: Request): 'hidden' | 'open' | 'running' | 'done' | 'expired' => {
  const q = s.reqs.find((x) => x.id === r.id); if (q) return q.done ? 'done' : 'running';
  if (holds(s, r.eff)) return 'done'; if (!has(c, s, r.cond)) return 'hidden';
  return r.expires && s.now >= T(r.expires) ? 'expired' : 'open';
};
export function request(c: CaseFile, s0: State, id: string): State {
  const s = clone(s0), r = idx(c).req.get(id)!;
  if (requestState(c, s, r) !== 'open' || running(c, s, r.dept).length >= capacity(s, r.dept)) return s0;
  advance(c, s, 5, 'desk'); s.reqs.push({ id, start: s.now, due: s.now + r.hours * 60 }); return bump(s);
}
export function phone(c: CaseFile, s0: State, k: Call): State {
  const s = clone(s0); advance(c, s, k.min, 'phone'); s.did['call:' + k.id] = s.now; apply(c, s, k.eff, 'Telephone: ' + k.name); settle(c, s); return bump(s);
}
export function warrant(c: CaseFile, s0: State, who: string, keys: string[]): { s: State; ok: boolean; text: string } {
  const s = clone(s0); advance(c, s, 60, 'desk'); const w = c.warrants.find((x) => x.who === who);
  const sum = keys.reduce((n, k) => n + groundsOf(s, k).reduce((m, g) => Math.max(m, w?.grounds[g] ?? 0), 0), 0), ok = !!w && sum >= w.need;
  if (ok) { s.fl['warrant_' + who] = s.now; apply(c, s, w!.eff, 'Warrant'); }
  const text = ok ? w!.granted : w?.refused ?? 'The judge is not satisfied. “This is a theory, Detective. Bring me something that ties this person to that room.”';
  mail(s, 'Judge Amara Bello, chambers', ok ? 'Warrant granted' : 'Warrant refused', text); settle(c, s); return { s: bump(s), ok, text };
}
/** Exhibit keys: 'ev:x', 'st:x' or 'cap:id' (a captured frame counts as every mark inside it). */
export function groundsOf(s: State, k: string): string[] {
  if (k.startsWith('cap:')) return (s.caps[k.slice(4)]?.marks ?? []).map((m) => 'mk:' + m);
  return [k];
}

// ---------------------------------------------------------------- people and interviews
export function whereIs(c: CaseFile, s: State, p: Person): Presence | undefined {
  const h = (s.now % DAY) / 60;
  return p.presence?.find((x) => (!x.from || s.now >= T(x.from)) && (!x.to || s.now < T(x.to)) && (!x.hours || (h >= x.hours[0] && h < x.hours[1])) && has(c, s, x.cond));
}
export const peopleAt = (c: CaseFile, s: State, loc: string) => c.people.filter((p) => p.id in s.pe && p.topics && whereIs(c, s, p)?.loc === loc);
export const ivOf = (s: State, id: string) => (s.iv[id] ??= { rap: 0, strain: 0, asked: {}, shown: {}, sessions: [] });
export const patience = (s: State, p: Person) => (p.patience ?? 12) + LIMITS[s.diff].patience + Math.max(0, s.iv[p.id]?.rap ?? 0);
export const ivCost = (formal: boolean) => (formal ? 90 : 45);

export function startInterview(c: CaseFile, s0: State, who: string, formal: boolean): State {
  const s = clone(s0), p = idx(c).pe.get(who)!, iv = ivOf(s, who); advance(c, s, ivCost(formal), 'interview');
  const g = iv.sessions.length ? p.greetAgain ?? p.greet : p.greet;
  iv.sessions.push({ at: s.now - ivCost(formal), where: formal ? 'Interview room 2, Halden Central' : idx(c).loc.get(s.loc)?.name ?? '', formal, lines: (g ?? []).map((t) => ({ w: t.startsWith('*') ? 'note' : 'them', t: t.replace(/^\*/, '') }) as Line), used: 0 });
  s.talking = { who }; return bump(s);
}
const cur = (s: State) => { const iv = ivOf(s, s.talking!.who); return { iv, ses: iv.sessions[iv.sessions.length - 1] }; };
const put = (ses: { lines: Line[] }, a: string[], st?: string[]) => a.forEach((t, i) => ses.lines.push({ w: t.startsWith('*') ? 'note' : 'them', t: t.replace(/^\*/, ''), ...(st?.length && i === a.length - 1 ? { st: st[0] } : {}) }));
const pick = (c: CaseFile, s: State, r?: Reply | Reply[]) => (Array.isArray(r) ? r : r ? [r] : []).find((x) => has(c, s, x.cond));

export const topicsOf = (c: CaseFile, s: State, p: Person) => (p.topics ?? []).filter((t) => has(c, s, t.cond));
export const spentPatience = (c: CaseFile, s: State) => { const { iv, ses } = cur(s); return ses.used >= patience(s, idx(c).pe.get(s.talking!.who)!) || iv.strain >= 4; };

function after(c: CaseFile, s: State, eff?: Effect): string[] {
  const { iv, ses } = cur(s); iv.rap += eff?.rap ?? 0; iv.strain = Math.max(0, iv.strain + (eff?.strain ?? 0)); ses.used++;
  const p = idx(c).pe.get(s.talking!.who)!, news = apply(c, s, eff, p.name);
  if (eff?.end || iv.strain >= 4) { put(ses, eff?.end ? [] : p.bye ?? ['I think I’ve said enough for today.']); iv.strain = 2; iv.barredUntil = s.now + 180; s.talking = undefined; }
  else if (ses.used >= patience(s, p)) { put(ses, p.bye ?? ['I really have to stop there.']); s.talking = undefined; }
  settle(c, s); return news;
}
export function ask(c: CaseFile, s0: State, t: Topic): { s: State; news: string[] } {
  const s = clone(s0), { iv, ses } = cur(s); ses.lines.push({ w: 'you', t: t.say ?? t.q });
  const r = pick(c, s, t.alt) ?? t; iv.asked[t.id] = (iv.asked[t.id] ?? 0) + 1; s.talking!.topic = t.id;
  put(ses, r.a, r.eff?.st); const news = after(c, s, r.eff); return { s: bump(s), news };
}
export const APPROACH: Record<Approach, { label: string; say: string }> = {
  reassure: { label: 'Reassure', say: 'Take your time. Nobody is judging you.' },
  clarify: { label: 'Ask for detail', say: 'Walk me through that again, more slowly.' },
  silence: { label: 'Say nothing', say: '(You let the silence run.)' },
  press: { label: 'Press', say: 'I don’t think that’s the whole of it.' },
  corroborate: { label: 'Who can confirm?', say: 'Is there anyone who can confirm that?' },
};
export function approach(c: CaseFile, s0: State, ap: Approach): { s: State; news: string[] } {
  const s = clone(s0), p = idx(c).pe.get(s.talking!.who)!, { iv, ses } = cur(s), t = p.topics!.find((x) => x.id === s.talking!.topic);
  ses.lines.push({ w: 'you', t: APPROACH[ap].say });
  const k = `${t?.id ?? ''}/${ap}`, r = pick(c, s, t?.then?.[ap]), first = !iv.asked[k]; iv.asked[k] = (iv.asked[k] ?? 0) + 1;
  if (r) { put(ses, r.a, r.eff?.st); return { news: after(c, s, r.eff), s: bump(s) }; }
  const f = p.fallback?.[ap] ?? ['I don’t have anything to add to that.'];
  put(ses, [f[ses.used % f.length]]); return { news: after(c, s, { strain: ap === 'press' ? 1 : 0, rap: ap === 'reassure' && first && ses.used < 6 ? 0 : 0 }), s: bump(s) };
}
/** Present an exhibit. Returns whether it drew a specific reaction. */
export function show(c: CaseFile, s0: State, key: string, name: string): { s: State; news: string[]; hit: boolean } {
  const s = clone(s0), p = idx(c).pe.get(s.talking!.who)!, { iv, ses } = cur(s), ks = groundsOf(s, key);
  const r: Present | undefined = p.present?.find((x) => x.on.some((o) => ks.includes(o)) && has(c, s, x.cond));
  ses.lines.push({ w: 'you', t: r?.say ?? `I’d like you to look at this. (${name})` }); iv.shown[key] = (iv.shown[key] ?? 0) + 1;
  if (r) { put(ses, r.a, r.eff?.st); return { hit: true, news: after(c, s, r.eff), s: bump(s) }; }
  const f = p.fallback?.present ?? ['That doesn’t mean anything to me.']; put(ses, [f[ses.used % f.length]]); return { hit: false, news: after(c, s, {}), s: bump(s) };
}
export function endInterview(s0: State): State { const s = clone(s0); s.talking = undefined; return bump(s); }

// ---------------------------------------------------------------- footage
export function watch(c: CaseFile, s0: State, id: string): State {
  const s = clone(s0), f = idx(c).cctv.get(id)!; advance(c, s, f.min, 'footage'); s.watched[id] = s.now; return bump(s);
}
export function capture(c: CaseFile, s0: State, src: string, seg: string, frame: number): { s: State; id: string } {
  const s = clone(s0), f = idx(c).cctv.get(src)!, g = f.segs.find((x) => x.id === seg)!, id = `${src}-${seg}-${frame}`;
  const marks = (g.marks ?? []).filter((m) => frame >= m.from && frame <= m.to).map((m) => m.id);
  s.caps[id] = { id, src, seg, frame, marks, t: s.now, text: s.caps[id]?.text ?? '' }; settle(c, s); return { s: bump(s), id };
}

// ---------------------------------------------------------------- board insight: do two things the player linked open a new lead?
export function insight(c: CaseFile, s: State): { id: string; text: string }[] {
  const adj = new Map<string, Set<string>>(); const keyOf = new Map(s.board.nodes.map((n) => [n.id, n.ref ?? '']));
  const join = (a: string, b: string) => { adj.set(a, (adj.get(a) ?? new Set()).add(b)); adj.set(b, (adj.get(b) ?? new Set()).add(a)); };
  for (const l of s.board.links) for (const a of norm(s, keyOf.get(l.a) ?? '')) for (const b of norm(s, keyOf.get(l.b) ?? '')) join(a, b);
  for (const h of s.hyps) { const k = [...h.pro, ...h.con].flatMap((x) => norm(s, x)); k.forEach((a, i) => k.slice(i + 1).forEach((b) => join(a, b))); }
  const out: { id: string; text: string }[] = [];
  for (const n of c.insights) if (!(n.id in s.insights)) {
    const ok = n.link.some(([a, ...rest]) => { const seen = new Set([a]), q = [a]; while (q.length) for (const v of adj.get(q.pop()!) ?? []) if (!seen.has(v)) { seen.add(v); q.push(v); } return rest.every((r) => seen.has(r)) && adj.has(a); });
    if (ok) { s.insights[n.id] = s.now; apply(c, s, n.eff, 'Your own deduction'); out.push({ id: n.id, text: n.text }); }
  }
  if (out.length) settle(c, s);
  return out;
}
const norm = (s: State, k: string) => (k ? groundsOf(s, k) : []);

// ---------------------------------------------------------------- helpers
export function clone<X>(x: X): X { return structuredClone(x); }
export function bump(s: State): State { s.rev++; return s; }
export function mutate(s0: State, f: (s: State) => void): State { const s = clone(s0); f(s); return bump(s); }
export { clock, dur };
/** Let time pass where you are. */
export function wait(c: CaseFile, s0: State, min: number): State { const s = clone(s0); advance(c, s, min, 'waiting'); return bump(s); }
