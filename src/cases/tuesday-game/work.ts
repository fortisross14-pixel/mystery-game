import type { Call, Coach, Footage, GameEvent, Hint, Insight, Lead, Request, Warrant } from '../../engine/types';
export const requests: Request[] = [
  { id: 'farrow_pm', dept: 'lab', name: 'Post-mortem', hours: 2, blurb: 'What killed him, and when.', eff: { ev: ['farrow_pm'] }, done: 'It was poison. Dr. Cho says that it was in the port.' },
  { id: 'port_lab', dept: 'lab', name: 'Examination: the port and the glasses', hours: 2, cond: 'ev:decanter', about: ['ev:decanter', 'ev:edwin_glass', 'ev:full_glass'], blurb: 'What’s in it, and who drank it?', eff: { ev: ['port_lab'] }, done: 'It’s in the decanter and in both glasses. Nobody touch the decanter.' },
  { id: 'garcam', dept: 'records', name: 'Monday’s recording from the hardware shop', hours: 1, cond: { any: ['fl:shopcam', 'st:norah_who'] }, blurb: 'Who bought the mole bait?', eff: { cctv: ['garcam'] }, done: 'It’s with your recordings. I haven’t looked. That’s your job.' },
  { id: 'depot', dept: 'records', name: 'Neil Farrow’s shifts', hours: 1, cond: { any: ['st:neil_work', 'st:neil_row', 'ev:iou'] }, blurb: 'Was he driving on Tuesday?', eff: { ev: ['depot_log'] }, done: 'There’s film of him at the wheel, all evening. He’s a very careful driver.' },
  { id: 'bg_hugh', dept: 'assistant', name: 'Background: Hugh Pellow', hours: 2, cond: 'pe:hugh', blurb: 'The chess friend.', eff: { ev: ['bg_hugh'] }, done: 'Third-floor flat. I had to walk up. There’s no garden, and no moles.' },
];
export const calls: Call[] = [
  { id: 'society', name: 'The Halden Stamp Society', min: 15, cond: { any: ['ev:letter', 'ev:album', 'ev:bg_hugh'] }, lines: [['you', 'Do you know anything about a stamp that Edwin Farrow bought in March?'], ['them', 'The blue fivepenny? Mr Pellow sold him that one. He’s our treasurer.'], ['you', 'Has anybody complained about him?'], ['them', 'Two members. Not in writing. One more, in writing, and he’d have been out.']], eff: { ev: ['society'], pe: ['hugh'] } },
];
const sg = (id: string, at: string, frames: number, step: number, marks: [string, number, number][] = [], label?: string) => ({ id, at, frames, step, label, marks: marks.map(([id, from, to]) => ({ id, from, to })) });
export const footage: Footage[] = [
  { id: 'garcam', name: 'Garrity Hardware', place: 'The counter', loc: 'shop', min: 15, note: 'Monday. The clock on it is right.', cols: 4, w: 960, h: 540, segs: [
    sg('g2', 'D-1 11:20:00', 12, 30, [['g_buyer', 1, 11]], 'Monday morning'), sg('g1', 'D-1 16:50:00', 8, 30, [['g_young', 1, 7]], 'Monday afternoon'),
  ] },
];
export const events: GameEvent[] = [
  { id: 'ev_hugh', cond: ['pe:hugh', 'fl:briefed'], from: 'Iris', title: 'Hugh Pellow is here', text: 'He’s come in by himself. He’s in the front office, with his cap on his knee. You can talk to him at the station.' },
];
export const leads: Lead[] = [
  { id: 'l1', cond: 'ev:farrow_report', until: { any: ['ev:port_lab', 'ev:farrow_pm'] }, text: 'What killed Edwin Farrow?' },
  { id: 'l2', cond: 'ev:receipt', until: 'mk:g_buyer', text: 'Who bought the mole bait?' },
  { id: 'l3', cond: 'ev:full_glass', until: 'st:hugh_doctor', text: 'Why didn’t the visitor drink his port?' },
  { id: 'l4', cond: 'ev:letter', until: { any: ['ev:society', 'ev:album', 'st:hugh_sold'] }, text: 'Who sold Edwin Farrow a forgery?' },
  { id: 'l5', cond: { any: ['st:neil_row', 'ev:iou'] }, until: 'ev:depot_log', text: 'Where was Neil Farrow on Tuesday?' },
];
export const hints: Hint[] = [
  { id: 'h1', cond: 'ev:farrow_report', until: 'ev:receipt', l2: 'The sitting room. Somebody was careless with their pockets.', l3: 'There’s a piece of paper on the floor, under the coat stand.' },
  { id: 'h2', cond: 'ev:farrow_report', until: 'ev:port_lab', l2: 'What was on the chess table.', l3: 'Collect the decanter, and ask the lab to examine the port.' },
  { id: 'h3', cond: 'ev:receipt', until: 'mk:g_buyer', l2: 'The shop. She doesn’t remember, but something else there might.', l3: 'Ask Records for the recording from the camera in the shop. Then keep a frame that shows the person who bought the tin.' },
  { id: 'h4', cond: 'mk:g_buyer', until: 'ev:chess_photo', l2: 'You’ve seen those clothes before, or you could have.', l3: 'Look at the photograph on the mantelpiece at the Farrow house.' },
  { id: 'h5', cond: { any: ['ev:farrow_pm', 'ev:port_lab'] }, until: 'ev:bottle_note', l2: 'When was that port opened? It matters who was in the house afterwards.', l3: 'Read the delivery note on the kitchen table.' },
  { id: 'h6', cond: { any: ['ev:letter', 'ev:album'] }, until: 'ev:society', l2: 'That letter was for somebody.', l3: 'Telephone the Stamp Society, and ask who sold him the blue one.' },
];
export const insights: Insight[] = [
  { id: 'scarf', link: [['mk:g_buyer', 'ev:chess_photo']], text: 'The same cap, the same scarf, the same stick.', eff: { fl: ['scarf'], pe: ['hugh'] } },
  { id: 'after', link: [['ev:bottle_note', 'ev:port_lab'], ['ev:bottle_note', 'ev:farrow_pm']], text: 'The bottle came on Tuesday afternoon. Whoever poisoned the port was in the house after that.', eff: { fl: ['after'] } },
];
export const warrants: Warrant[] = [
  { who: 'neil', need: 99, grounds: {}, granted: '', refused: '“He had a row with his uncle. So did I, once. Bring me something better.”' },
  { who: 'hugh', need: 99, grounds: {}, granted: '', refused: '“You don’t need his flat, Detective. If you’ve got what I think you’ve got, just charge him.”' },
];
/** The last one that applies is the one she gives. */
export const opinions = [
  { cond: 'ev:farrow_report', text: 'Two glasses, and one of them is full. Who pours a drink and then leaves it?' },
  { cond: { any: ['st:neil_row', 'ev:iou'] }, text: 'The nephew’s got a key, a debt and a temper. I’m only saying.' },
  { cond: 'ev:depot_log', text: 'So the nephew was on a bus all evening. I’ll stop glaring at him.' },
  { cond: 'ev:port_lab', text: 'If I were his friend and I’d seen him drink that, I don’t think I’d have waited for my coat.' },
  { cond: 'mk:g_buyer', text: 'You don’t need to see somebody’s face, do you? Not if they always dress the same.' },
];
const pins = ['ev:decanter', 'ev:edwin_glass', 'ev:full_glass', 'ev:receipt', 'ev:port_lab', 'ev:farrow_pm', 'ev:letter', 'ev:album', 'ev:chess_photo', 'ev:scorebook', 'ev:bottle_note', 'ev:iou', 'ev:calendar_q', 'ev:tin', 'ev:depot_log', 'ev:bg_hugh', 'ev:society', 'ev:farrow_report', 'st:neil_row', 'st:neil_key', 'st:neil_work', 'st:neil_pours', 'st:hugh_doctor', 'st:hugh_friends', 'st:hugh_sold', 'st:hugh_shop', 'st:norah_who', 'st:norah_last', 'mk:g_buyer', 'mk:g_young'];
/** One lesson at a time. It says how to do things, never what they mean. */
export const coach: Coach[] = [
  { id: 'look', until: { atLeast: 1, of: ['ev:letter', 'ev:album', 'ev:chess_photo', 'ev:receipt', 'ev:decanter', 'ev:edwin_glass', 'ev:full_glass', 'ev:scorebook', 'ev:bottle_note', 'ev:iou', 'ev:calendar_q'] }, text: 'Tap anything in the room that looks worth a closer look. Looking is free. Collecting things takes a few minutes.', go: ['scene'], say: 'Look around' },
  { id: 'table', cond: { not: 'ev:decanter' }, until: 'ev:decanter', text: 'Have a close look at the chess table, and bag the decanter. You can move between rooms with the names at the top of the picture.', go: ['scene'], say: 'Look around' },
  { id: 'lab', cond: 'ev:decanter', until: { any: ['req:port_lab', 'ev:port_lab'] }, text: 'Let’s get that port to the lab. They’ll work on it while we do something else.', go: ['lab', 'ask'], say: 'Ask the lab' },
  { id: 'more', until: { atLeast: 6, of: ['ev:letter', 'ev:album', 'ev:chess_photo', 'ev:receipt', 'ev:decanter', 'ev:edwin_glass', 'ev:full_glass', 'ev:scorebook', 'ev:bottle_note', 'ev:iou', 'ev:calendar_q'] }, text: 'There’s more to find in the sitting room, and we haven’t finished with the kitchen.', go: ['scene'], say: 'Look around' },
  { id: 'talk', until: 'iv:neil', text: 'The nephew’s still in the house. Ask him about his uncle. You can also show him things you’ve found.', go: ['people', 'neil'], say: 'Go and see him' },
  { id: 'board', cond: { any: ['ev:receipt', 'ev:port_lab'] }, until: { any: pins.map((k) => 'put:' + k) }, text: 'This is how we win. Put what you’ve found under a suspect, as motive, means or opportunity. If it could point to either of them, put it up for both.', go: ['board'], say: 'Open the board' },
  { id: 'shop', cond: 'loc:shop', until: { any: ['iv:norah', 'fl:shopcam'] }, text: 'We’ve got the name of a shop. Let’s see who bought that tin.', go: ['map'], say: 'Open the map' },
  { id: 'rec', cond: { any: ['fl:shopcam', 'st:norah_who'] }, until: 'req:garcam', text: 'There’s a camera in that shop. Records can get Monday’s recording for us.', go: ['lab', 'ask'], say: 'Ask Records' },
  { id: 'wait', cond: ['req:garcam', { not: 'cctv:garcam' }], until: 'cctv:garcam', text: 'The recording will take an hour. We could go and talk to Hugh Pellow at the station, or ring somebody.', go: ['people'], say: 'See who’s where' },
  { id: 'watch', cond: 'cctv:garcam', until: { any: ['mk:g_buyer'] }, text: 'The recording’s here. When you see something useful, stop it and tap Capture. Then it’s evidence.', go: ['tapes'], say: 'Watch it' },
  { id: 'ask', cond: 'mk:g_buyer', until: 'fl:consulted', text: 'Put that on the board too. Then ask me how it looks. I’ll tell you roughly how strong I think we are.', go: ['board'], say: 'Open the board' },
  { id: 'charge', cond: 'fl:consulted', until: 'fl:returned', text: 'Over 95%, we win. Between 80 and 95, we probably do. Under 65, we lose. Keep going until you’re happy, or we run out of day.', go: ['board'], say: 'Open the board' },
];
