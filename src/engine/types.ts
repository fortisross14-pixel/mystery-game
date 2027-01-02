/** Everything a case file can contain. The engine knows these shapes and nothing about any one case. */

/** Condition: a token, all-of (array), any-of or not.
 *  Tokens: ev:id evidence · st:id statement · fl:id flag · pe:id person · loc:id place · mk:id captured footage mark
 *          done:id finished request · req:id requested · cctv:id recording held · rap:person>=n · t>=D2 09:30 · t<D3 06:00 · iv:person interviewed · put:key on the board · briefed · ins:id deduction */
export type Cond = string | Cond[] | { any: Cond[] } | { not: Cond } | { atLeast: number; of: Cond[] };

export interface Effect {
  ev?: string[]; st?: string[]; fl?: string[]; pe?: string[]; loc?: string[]; cctv?: string[];
  rap?: number; strain?: number; end?: boolean;
  msg?: string;
}

export type Certainty = 'fact' | 'claim' | 'estimate';

export interface TimeFact { who: string; from: number; to?: number; label: string; kind: Certainty; place?: string; clock?: string }

export type DocBlock =
  | string
  | { h: string }
  | { hand: string }
  | { table: string[][]; head?: boolean }
  | { kv: [string, string][] }
  | { sig: string }
  | { stamp: string }
  | { img: string; cap?: string };
export interface Doc { style: 'report' | 'letter' | 'receipt' | 'note' | 'email' | 'invoice' | 'news' | 'card' | 'form' | 'log'; head?: string; sub?: string; body: DocBlock[] }

export type EvCat = 'Physical' | 'Biological' | 'Photograph' | 'Correspondence' | 'Financial' | 'Telephone' | 'Digital' | 'Surveillance' | 'Statement' | 'Forensic report' | 'Medical' | 'Employment' | 'Location' | 'Possession';

export interface Evidence {
  id: string; name: string; cat: EvCat; desc: string; source: string;
  img?: string; doc?: Doc; kind?: Certainty; limits?: string;
  times?: TimeFact[]; people?: string[];
}

export interface Statement { id: string; who: string; text: string; times?: TimeFact[] }

export interface Act { id: string; label: string; min: number; cond?: Cond; text: string; eff?: Effect }
export interface Spot { id: string; label: string; look: string; looks?: { cond: Cond; text: string }[]; acts?: Act[]; cond?: Cond; rect?: [number, number, number, number] }
export interface View { id: string; name: string; img: string; spots: Spot[]; cond?: Cond; note?: string }
export interface Location {
  id: string; name: string; short?: string; addr: string; pos: [number, number]; kind: 'home' | 'work' | 'police' | 'shop' | 'road' | 'site';
  blurb: string; views: View[]; acts?: Act[]; entry?: { cond: Cond; text: string }; cams?: string[]; /** the sound of the place, if it isn't the usual one for its kind */ sound?: 'bar' | 'road' | 'out';
}

export type Approach = 'press' | 'reassure' | 'clarify' | 'silence' | 'corroborate';
export interface Reply { cond?: Cond; a: string[]; eff?: Effect }
export interface Topic {
  id: string; cat: string; q: string; say?: string; cond?: Cond; a: string[]; eff?: Effect;
  alt?: Reply[];
  then?: Partial<Record<Approach, Reply | Reply[]>>;
}
export interface Present extends Reply { on: string[]; say?: string }

export interface Presence { loc: string; from?: string; to?: string; hours?: [number, number]; cond?: Cond }
export interface Person {
  id: string; name: string; age: number; job: string; addr?: string; role: string; portrait: string;
  bio: { cond?: Cond; text: string }[]; rel: string;
  height?: string;
  /** what has to be known before this person is worth a suspect file */ suspect?: Cond;
  presence?: Presence[]; patience?: number; formal?: Cond | false; refuse?: string;
  greet?: string[]; greetAgain?: string[]; bye?: string[];
  topics?: Topic[]; present?: Present[];
  fallback?: Partial<Record<Approach | 'present', string[]>>;
}

export type Dept = 'lab' | 'records' | 'assistant';
export interface Request {
  id: string; dept: Dept; name: string; hours: number; cond?: Cond; about?: string[]; blurb: string;
  eff?: Effect; done: string; alt?: { cond: Cond; eff?: Effect; done: string }[]; expires?: string; expired?: string;
}
export interface Call { id: string; name: string; min: number; cond?: Cond; lines: [string, string][]; eff?: Effect; hours?: [number, number] }

export interface Segment { id: string; at: string; label?: string; frames: number; step: number; marks?: { id: string; from: number; to: number }[] }
export interface Footage { id: string; name: string; place: string; loc: string; min: number; expires?: string; note: string; cols: number; w: number; h: number; segs: Segment[] }

export interface GameEvent { id: string; at?: string; cond?: Cond; eff?: Effect; from?: string; title: string; text: string }

export interface Lead { id: string; cond: Cond; until?: Cond; text: string }
export interface Hint { id: string; cond: Cond; until: Cond; l2: string; l3: string }
export interface Insight { id: string; link: string[][]; text: string; eff: Effect }

export interface Warrant { who: string; grounds: Record<string, number>; need: number; loc?: string; granted: string; refused: string; eff?: Effect }

// --- the board
export type Cat = 'motive' | 'means' | 'opportunity';
/** What each clue is worth against each suspect, in points out of 100 for the column. Something that clears them is negative. */
export type Proof = Record<string, Partial<Record<Cat, Record<string, number>>>>;
/** One step of the first case's lesson: shown until it's done. */
export interface Coach { id: string; cond?: Cond; until: Cond; text: string; go?: [string, string?]; say?: string }
export interface Outcome { id: string; title: string; text: string; head: string; sub: string }
export interface Slide { img: string; text: string; cap?: string; clip?: [string, string]; quote?: [string, string] }

export interface Question { id: string; q: string; a: string[]; kind: 'same' | 'key' | 'quick'; eff?: Effect }

export interface CaseFile {
  id: string; no: string; title: string; concept: string; /** a line for the case list, and its picture */ pitch: string; cover: string; length: string; /** the file number on the folder */ ref: string; /** whose photograph is in the folder, and one line about them */ about: { who: string; line: string }; day1: string; /** weekday of day 1, 0 = Tuesday */ firstDay?: number; days: number;
  /** where things are in each picture, made by the art scripts. Picture, portrait and recording names must be unique across cases. */
  spots: Record<string, Record<string, number[]>>;
  start: string; startLoc: string; hq: string;
  briefing: Slide[]; begin: Effect;
  people: Person[]; locations: Location[]; roads: [string, string, number][]; /** a building whose rooms are places of their own: outlined on the map */ inside?: { box: [number, number, number, number]; label: string };
  evidence: Evidence[]; statements: Statement[]; requests: Request[]; calls: Call[]; footage: Footage[];
  events: GameEvent[]; leads: Lead[]; hints: Hint[]; insights: Insight[]; warrants: Warrant[];
  opinions: { cond: Cond; text: string }[];
  proof: Proof; culprit: string; /** an innocent person who can be convicted by somebody who never found out otherwise */ wrongful?: { who: string; unless: Cond }[];
  /** what your helper says before you ask anything */ intro: string[];
  /** ten questions for your helper, and time for three. `kind` is for the tests, and is never shown: 'same' repeats what the papers say, 'key' is worth hours, 'quick' saves a few minutes. */
  ask3: Question[]; /** who they point you to when the hour is up */ meet: { pe: string; text: string }; coach?: Coach[];
  outcomes: Outcome[]; resolution: Slide[]; epilogue: { who: string; text: string }[];
  missed: { key: string; text: string }[];
}

// ---------------------------------------------------------------- saved state
export type NodeKind = 'evidence' | 'person' | 'place' | 'statement' | 'frame' | 'note' | 'question' | 'hypothesis' | 'event';
export interface BNode { id: string; kind: NodeKind; ref?: string; x: number; y: number; r: number; text?: string }
export interface BLink { id: string; a: string; b: string; label: string }
export type TLKind = 'confirmed' | 'claim' | 'estimate' | 'theory' | 'gap';
export interface TLEntry { id: string; who: string; from: number; to?: number; label: string; kind: TLKind; ref?: string; place?: string; src?: string }
export interface Hyp { id: string; text: string; status: 'Proposed' | 'Supported' | 'Challenged' | 'Abandoned' | 'In the case'; pro: string[]; con: string[] }
export interface Line { w: 'you' | 'them' | 'note'; t: string; st?: string; hi?: boolean }
export interface Session { at: number; where: string; formal: boolean; lines: Line[]; used: number }
export interface IV { rap: number; strain: number; asked: Record<string, number>; shown: Record<string, number>; sessions: Session[]; barredUntil?: number }
export interface Cap { id: string; src: string; seg: string; frame: number; text: string; marks: string[]; t: number }
export interface Inbox { id: string; t: number; from: string; title: string; text: string; ev?: string[]; read?: boolean }
export type Key = string;

export interface State {
  v: 1; rev: number; caseId: string; created: number; saved?: number;
  detective: string; diff: 'story' | 'detective' | 'veteran'; relaxed: boolean;
  now: number; loc: string; days: number; lateUntil?: number; fatigue: number; overtime: number;
  ev: Record<string, { t: number; note?: string; fresh?: boolean; from?: string }>;
  st: Record<string, number>; fl: Record<string, number>; pe: Record<string, number>; places: Record<string, number>; cctv: Record<string, number>;
  did: Record<string, number>; seen: Record<string, number>;
  reqs: { id: string; start: number; due: number; done?: boolean }[];
  iv: Record<string, IV>; talking?: { who: string; topic?: string };
  caps: Record<string, Cap>; offset: Record<string, number>; bookmarks: { src: string; seg: string; frame: number; text: string }[]; watched: Record<string, number>;
  board: { nodes: BNode[]; links: BLink[]; x: number; y: number; z: number; /** the suspects have been given their places on the big board */ laid?: boolean };
  tl: TLEntry[]; hyps: Hyp[]; files: Record<string, Record<string, Key[]>>; notes: string; notes2: { id: string; t: number; text: string }[];
  inbox: Inbox[]; fired: Record<string, number>; insights: Record<string, number>; hints: number; hinted: Record<string, number>;
  extended?: boolean; focus?: string; spent: Record<string, number>;
  draft: Record<string, { pick: string[]; ex: Key[] }>; result?: Result;
  tutorial: Record<string, number>;
  /** found, but not yet shown to the player: 'ev:x', 'cctv:x', 'loc:x', 'pe:x' */ news?: string[];
  /** questions asked in the first hour; missing in games from before there was one */ brief?: string[];
  /** who your helper is */ helper?: 'iris' | 'evan'; /** what they last said about the case */ view?: { who: string; at: number; text: string[] }; /** columns they've called locked */ locks?: Record<string, Cat[]>;
}
export interface Result {
  accused: string; outcome: string; total: number; strength: number;
  parts: { name: string; got: number; of: number; why: string }[];
  claims: { id: string; q: string; yours: string; right: boolean; partial: number; support: number }[];
  at: number; cats?: Record<Cat, number>;
}
