import type { Call, Footage, GameEvent, Hint, Insight, Lead, Request, Warrant } from '../../engine/types';

export const requests: Request[] = [
  { id: 'phone_exam', dept: 'lab', name: 'Get into Elena’s phone', hours: 4, cond: 'ev:phone', about: ['ev:phone'], blurb: 'What she photographed, and where the phone has been.', eff: { ev: ['phone_exam', 'her_photo'] }, done: 'They’re in. There’s one new photograph on it, and the phone went for a walk without her.' },
  { id: 'store_dna', dept: 'lab', name: 'DNA: smear from the store room', hours: 5, cond: 'ev:store_swab', about: ['ev:store_swab'], blurb: 'Hannah will give a sample to compare.', eff: { ev: ['store_dna'] }, done: 'It’s blood, and it’s Elena’s.' },
  { id: 'shirt_exam', dept: 'lab', name: 'Examination: the white shirt', hours: 5, cond: 'ev:shirt', about: ['ev:shirt'], blurb: 'The spots on the cuff, and the inside of the collar.', eff: { ev: ['shirt_exam'] }, done: 'It wasn’t wine.' },
  { id: 'mud_exam', dept: 'lab', name: 'Examination: mud from the estate', hours: 3, cond: 'ev:estate_mud', about: ['ev:estate_mud'], blurb: 'Where has that car been?', eff: { ev: ['mud_exam'], loc: ['creek'] }, done: 'There’s only one place in the county with mud like that.' },
  { id: 'laptop_exam', dept: 'lab', name: 'Get into Elena’s laptop', hours: 4, cond: 'ev:laptop', about: ['ev:laptop'], blurb: 'Her week, up to Thursday.', eff: { ev: ['laptop_exam'], pe: ['parata'] }, done: 'Her password was her father’s boat. She’d been making plans.' },
  { id: 'glass_match', dept: 'lab', name: 'Compare the headlamp glass', hours: 3, cond: ['ev:lampglass', { any: ['ev:her_photo', 'ev:coupe'] }], about: ['ev:lampglass', 'ev:her_photo'], blurb: 'The piece from Shore Road, against the car in the photograph.', eff: { ev: ['glass_match'] }, done: 'The glass section has been waiting four years for somebody to ask them that.' },

  { id: 'phone_records', dept: 'records', name: 'Elena’s telephone records', hours: 3, blurb: 'Every call and text on Thursday.', eff: { ev: ['phone_records'], pe: ['adam', 'paul'], loc: ['adam'] }, done: 'Fourteen calls from one man. She didn’t answer any of them.' },
  { id: 'cam_stop', dept: 'records', name: 'Camera at the bus stop', hours: 3, cond: { any: ['loc:stop', 'fl:stopcam_seen'] }, blurb: 'It faces the shelter, and the restaurant is behind it.', eff: { cctv: ['stopcam'] }, done: 'County Buses have sent Thursday evening. It’s with your recordings. Look past the shelter.' },
  { id: 'coupe_reg', dept: 'records', name: 'Who owns the cream coupé?', hours: 2, cond: { any: ['st:sadie_asked', 'ev:her_photo', 'ev:pinboard', 'st:vitt_sold', 'st:parata_list', 'ev:lamp_order'] }, blurb: 'The vehicle register, for the name Orsi.', eff: { ev: ['coupe_reg'] }, done: 'ORS 1. It never was sold.' },
  { id: 'property', dept: 'records', name: 'What property do the Orsis have?', hours: 3, cond: { any: ['ev:key_board', 'st:sadie_gone', 'st:vitt_sold', 'mk:estate_leaves', 'ev:estate_mud', 'fl:boathouse_heard', 'loc:house'] }, blurb: 'Land, leases and rates.', eff: { ev: ['property'], loc: ['creek', 'house'] }, done: 'Three addresses. You’ve only heard about two of them.' },
  { id: 'old_case', dept: 'records', name: 'Collision file: Peter Lind, 2019', hours: 2, cond: { any: ['st:hannah_dad', 'ev:cutting', 'ev:pinboard'] }, blurb: 'The death that Elena was looking into.', eff: { ev: ['old_file', 'lampglass'], pe: ['parata'] }, done: 'It came up from the basement with a sergeant attached. She’d like a word.' },

  { id: 'cam_yard', dept: 'assistant', name: 'The bakery’s camera', hours: 1, blurb: 'Iris will charm the baker. His camera covers the car park.', eff: { cctv: ['parkcam'] }, done: 'I’ve got it, and a bag of buns. It sees her car. It doesn’t see the staff door.' },
  { id: 'bg_matteo', dept: 'assistant', name: 'Background: Matteo Orsi', hours: 2, blurb: 'The manager.', eff: { ev: ['bg_matteo'] }, done: 'Clean as a plate. Very clean, for the last four years.' },
  { id: 'bg_vittorio', dept: 'assistant', name: 'Background: Vittorio Orsi', hours: 2, cond: 'pe:vittorio', blurb: 'The owner.', eff: { ev: ['licence'] }, done: 'Nothing but a doctor’s letter. Read it, though.' },
  { id: 'bg_denis', dept: 'assistant', name: 'Background: the van driver', hours: 2, cond: 'pe:denis', blurb: 'And where his van went.', eff: { ev: ['van_log'] }, done: 'He’s got a record. He’s also got a tracker. I’m a bit cross about the tracker.' },
  { id: 'bg_adam', dept: 'assistant', name: 'Background: Adam Marsh', hours: 2, cond: 'pe:adam', blurb: 'The husband.', eff: { ev: ['bg_adam'] }, done: 'I spoke to a nine-year-old in Canada. She’s a better witness than most.' },
  { id: 'bg_paul', dept: 'assistant', name: 'Background: Paul Renner', hours: 2, cond: 'pe:paul', blurb: 'The date.', eff: { ev: ['bg_paul'] }, done: 'His wife answered the phone. I said I was selling windows.' },
  { id: 'elena_talk', dept: 'assistant', name: 'Sit with Elena at the hospital', hours: 2, cond: 'ev:found', blurb: 'Iris will wait until she’s ready to talk.', eff: { ev: ['elena_account'] }, done: 'She’s missing a day. She’s not missing the bit that matters.' },
];

export const calls: Call[] = [
  { id: 'petrol', name: 'Harbour Road filling station', min: 15, cond: { any: ['fl:petrol', 'ev:bg_paul'] }, lines: [['you', 'Thursday night, a Mr Renner, about ten to ten.'], ['them', '21:49, by card. Forty litres, and the last bunch of flowers. He told me they were for his wife. He looked as if they needed to be.']], eff: { ev: ['petrol'] } },
  { id: 'bank', name: 'Halden & County Bank', min: 15, cond: { any: ['st:matteo_safe', 'st:sadie_gone'] }, hours: [9, 17], lines: [['you', 'The night safe on Mint Street. Did Orsino’s use it on Thursday?'], ['them', 'Orsino’s always come on a Wednesday. Let me see. No. Nobody used it at all on Thursday night.']], eff: { ev: ['bank_safe'] } },
  { id: 'framing', name: 'Halden Framing', min: 15, cond: { any: ['st:matteo_photo', 'fl:framer'] }, hours: [9, 18], lines: [['you', 'You’ve got a picture in from Orsino’s, I think.'], ['them', 'Orsino’s the restaurant? No. I wish we had. I’ve never done a thing for them.']], eff: { ev: ['framer'] } },
];

const sg = (id: string, at: string, frames: number, step: number, marks: [string, number, number][] = [], label?: string) => ({ id, at, frames, step, label, marks: marks.map(([id, from, to]) => ({ id, from, to })) });
export const footage: Footage[] = [
  { id: 'insidecam', name: 'Dining room camera, Orsino’s', place: 'Tables and front door', loc: 'orsino', min: 15, note: 'It only sees the dining room. The kitchen door is under it.', cols: 4, w: 960, h: 540, segs: [
    sg('g1', 'D0 21:31:02', 10, 2, [['paul_leaves', 2, 8]]), sg('g2', 'D0 21:42:02', 12, 2, [['elena_leaves', 2, 8], ['scarf_chair', 2, 10], ['scarf_taken', 10, 11]])] },
  { id: 'parkcam', name: 'Bakery camera', place: 'Orsino’s car park', loc: 'orsino', min: 15, note: 'It faces the cars. The staff door is out of the picture, to the left.', cols: 4, w: 960, h: 540, segs: [
    sg('h1', 'D0 21:42:30', 16, 2, [['elena_car', 4, 7], ['van_yard', 3, 10], ['empty_yard', 12, 15]])] },
  { id: 'stopcam', name: 'Bus shelter camera', place: 'Shore Street', loc: 'stop', min: 20, note: 'County Buses, camera 0942. Network time.', cols: 4, w: 1200, h: 675, segs: [
    sg('i1', 'D0 21:36:10', 12, 2, [['adam_leaves', 3, 11]]), sg('i2', 'D0 21:42:30', 16, 2, [['staff_door', 6, 13], ['two_figures', 10, 12]]), sg('i3', 'D0 22:31:04', 11, 2, [['estate_leaves', 1, 8]])] },
];

export const events: GameEvent[] = [
  { id: 'e_orsi', at: 'D1 09:40', cond: { not: ['pe:matteo', 'pe:vittorio'] }, title: 'The two of them', text: 'The manager’s Matteo Orsi. The older one in the kitchen is his father, Vittorio. It’s his name over the door. They’ve both offered me breakfast.', eff: { pe: ['matteo', 'vittorio'] } },
  { id: 'e_start', at: 'D1 08:45', title: 'The baker', text: 'There’s a camera on the bakery next door, over the car park. Say the word and I’ll go and ask. I’d have to buy something.' },
  { id: 'e_stop', at: 'D1 09:30', cond: { not: 'loc:stop' }, title: 'Over the road', text: 'There’s a bus shelter facing the restaurant. Somebody waits there every night for the 21:50, and the shelter’s got a camera of its own.', eff: { loc: ['stop'], pe: ['bea'] } },
  { id: 'e_bea', cond: [{ any: ['loc:stop'] }, { not: 'pe:bea' }], title: 'A nurse', text: 'There’s a night nurse who catches the last bus from that stop. She lives over the chemist’s, right behind it.', eff: { pe: ['bea'] } },
  { id: 'e_paul', at: 'D1 10:00', title: 'The dinner date', text: 'Paul Renner’s walked in. He’s at the station, and he’d like you to know that he came voluntarily.', eff: { pe: ['paul'] } },
  { id: 'e_flat', at: 'D1 12:00', title: 'Hannah’s at the flat', text: 'She’s gone to wait at Elena’s, in case she comes home. 5 Chandler’s Row. She says to come whenever you like.', eff: { loc: ['flat'] } },
  { id: 'e_denis', at: 'D1 13:00', title: 'The laundry driver', text: 'Denis Rook’s in the car park at Orsino’s with his van. He’s picking up the linen at six. He’s got a record, so I’d put him near the top.', eff: { pe: ['denis'] } },
  { id: 'e_laundry', at: 'D1 16:00', cond: { not: 'ev:shirt' }, title: 'Before the van goes', text: 'The linen from Thursday leaves Orsino’s at six tonight, and it’ll be boiled by seven. If there’s anything in there you want, it’s now.' },
  { id: 'e_last', at: 'D2 08:05', title: 'Saturday', text: 'It’s been two nights. Findings are due at seven. I don’t like how quiet everyone’s being about the odds.' },
  { id: 'e_house', at: 'D2 08:30', cond: { not: 'loc:house' }, title: 'The Orsis at home', text: 'The old man isn’t coming in to the restaurant today. He’s at home, on Bay Road.', eff: { loc: ['house'] } },
  { id: 'e_tull', at: 'D2 09:30', title: 'A Miss Tull', text: 'She lives out at Saltern Creek, off the shore road. She counts birds. She says that somebody keeps frightening them, late at night, at the old boathouse.', eff: { loc: ['creek'], pe: ['tull'] } },
  { id: 'e_found', cond: 'ev:found', title: 'Halden General', text: 'She’s going to be all right. I said so to her sister, and then I had to go and stand in the corridor for a minute. I’ll sit with her, if you like.' },
  { id: 'e_confess', cond: 'st:vitt_confess', title: 'Well', text: 'He’s signed it. Every page. It’s the whole thing, tied up with a ribbon, and I’ve never liked ribbon. But a confession’s a confession.' },
];

export const leads: Lead[] = [
  { id: 'l_photo', cond: 'ev:voicemail', until: { any: ['ev:her_photo', 'st:sadie_asked', 'st:paul_photo'] }, text: 'Which photograph did Elena want her sister to see?' },
  { id: 'l_phone', cond: 'ev:phone', until: 'ev:phone_exam', text: 'The ground under the phone was wet, and the phone was dry.' },
  { id: 'l_yard', cond: 'ev:report', until: { any: ['mk:two_figures', 'st:bea_voice', 'st:denis_mirror'] }, text: 'She reached her car. What happened next?' },
  { id: 'l_gap', cond: 'ev:wall_gap', until: 'st:sadie_wall', text: 'When did the opening-night picture come down, and who took it?' },
  { id: 'l_car', cond: { any: ['ev:her_photo', 'st:sadie_asked'] }, until: 'ev:coupe_reg', text: 'Whose is the cream coupé, and where is it now?' },
  { id: 'l_father', cond: { any: ['st:hannah_dad', 'ev:cutting', 'ev:pinboard'] }, until: 'ev:old_file', text: 'Who killed Peter Lind?' },
  { id: 'l_adam', cond: 'st:adam_home', until: 'st:adam_stop', text: 'Was Adam Marsh really at home?' },
  { id: 'l_van', cond: { any: ['mk:van_yard', 'st:denis_through'] }, until: { any: ['ev:van_log', 'st:denis_oil'] }, text: 'What was the laundry van doing there?' },
  { id: 'l_gone', cond: 'st:sadie_gone', until: { any: ['ev:bank_safe', 'mk:estate_leaves'] }, text: 'Where did Matteo Orsi go between half past ten and twenty past eleven?' },
  { id: 'l_creek', cond: { any: ['ev:key_board', 'ev:mud_exam', 'ev:property'] }, until: 'ev:tracks', text: 'What’s at Saltern Creek?' },
  { id: 'l_confess', cond: 'st:vitt_confess', until: 'st:vitt_son', text: 'Does Vittorio Orsi’s confession fit what you know?' },
];

export const hints: Hint[] = [
  { id: 'h1', cond: 'ev:phone', until: 'ev:phone_exam', l2: 'Her phone. It rained at ten that night.', l3: 'The phone was put by the car after the rain started. Ask the lab where it was before that.' },
  { id: 'h2', cond: 'cctv:insidecam', until: 'mk:scarf_taken', l2: 'The dining room camera, after she’s gone.', l3: 'Her scarf is still on the chair when she walks out. Keep watching the chair.' },
  { id: 'h3', cond: 'cctv:parkcam', until: 'mk:two_figures', l2: 'The bakery camera and the bus stop camera were both running at 21:42.', l3: 'The van hides her from one camera. Look at the same seconds on the other one, in the background, by the staff door.' },
  { id: 'h4', cond: 'ev:wall_gap', until: { any: ['ev:her_photo', 'st:sadie_asked'] }, l2: 'The gap on the wall, and the message that Elena left.', l3: 'Ask Sadie what Elena was looking at. Elena’s phone has a picture of it.' },
  { id: 'h5', cond: 'st:vitt_sold', until: 'ev:coupe_reg', l2: 'Vittorio says that he sold the car. That leaves paperwork.', l3: 'Ask Records about the coupé. Look at who was insured to drive it, and when.' },
  { id: 'h6', cond: 'st:vitt_confess', until: 'st:vitt_son', l2: 'A confession is a statement like any other. Check it.', l3: 'Show Vittorio the kitchen tickets. He was signing for plates while Elena was being attacked.' },
  { id: 'h7', cond: { any: ['ev:key_board', 'ev:estate_mud', 'mk:estate_leaves'] }, until: 'loc:creek', l2: 'The restaurant’s car has been somewhere muddy, and there’s a key missing.', l3: 'Send the mud to the lab, or ask Records what property the Orsis have.' },
  { id: 'h8', cond: 'loc:creek', until: 'ev:found', l2: 'The boathouse. Who lives across from it?', l3: 'Miss Tull has heard knocking. You can go in with a warrant, or without one if you’ve good reason to think that somebody’s life is in danger.' },
];

export const insights: Insight[] = [
  { id: 'samecar', link: [['ev:her_photo', 'ev:old_file'], ['ev:her_photo', 'ev:cutting'], ['ev:her_photo', 'ev:lampglass'], ['ev:wall_gap', 'ev:cutting'], ['ev:wall_gap', 'ev:old_file'], ['ev:pinboard', 'ev:wall_gap'], ['ev:pinboard', 'ev:her_photo']], text: 'The restaurant opened on the evening of the 2nd. Peter Lind died in the small hours of the 3rd. Elena didn’t find a car like the one that killed him. She found a picture of it, a few hours before.', eff: { fl: ['samecar'], pe: ['parata', 'vittorio'] } },
  { id: 'creekroad', link: [['ev:key_board', 'ev:estate_mud'], ['ev:key_board', 'mk:estate_leaves'], ['ev:estate_mud', 'mk:estate_leaves'], ['ev:key_board', 'st:sadie_gone'], ['ev:estate_mud', 'st:sadie_gone']], text: 'A key marked CREEK, a muddy car, and fifty minutes that nobody can account for. There’s only one creek that you can reach by the shore road in that time.', eff: { loc: ['creek'] } },
  { id: 'scarfcall', link: [['ev:scarf', 'mk:staff_door'], ['mk:scarf_taken', 'mk:staff_door'], ['mk:scarf_taken', 'mk:two_figures'], ['ev:scarf', 'st:hannah_scarf'], ['mk:scarf_taken', 'st:hannah_scarf'], ['mk:scarf_chair', 'st:hannah_scarf']], text: 'She wasn’t taken from the car park. She was called back to the one thing that she’d never leave behind.', eff: { fl: ['called_back'] } },
];

export const warrants: Warrant[] = [
  { who: 'matteo', need: 5, loc: 'creek', grounds: { 'mk:two_figures': 3, 'mk:staff_door': 1, 'mk:scarf_taken': 2, 'ev:scarf': 2, 'ev:shirt': 2, 'ev:shirt_exam': 5, 'ev:store_dna': 3, 'ev:store_swab': 1, 'ev:estate_mud': 1, 'ev:mud_exam': 2, 'mk:estate_leaves': 2, 'ev:bank_safe': 2, 'ev:framer': 1, 'ev:frame_glass': 1, 'ev:lamp_order': 2, 'ev:coupe_reg': 2, 'ev:phone_exam': 2, 'ev:her_photo': 1, 'ev:glass_match': 2, 'ev:key_board': 1, 'ev:property': 1, 'ev:boat_rates': 1, 'ev:tracks': 2, 'ev:padlock': 1, 'st:bea_voice': 2, 'st:denis_mirror': 3, 'st:sadie_shirt': 2, 'st:sadie_gone': 1, 'st:sadie_wall': 1, 'st:tull_light': 2, 'st:tull_young': 2, 'st:tull_knock': 2, 'st:vitt_son': 3, 'st:paul_near': 1 },
    granted: '“A woman’s been missing for the best part of two days, and you’re still standing in my office. Go.” Search warrant granted for the restaurant’s car and for the boathouse at Saltern Creek.', refused: '“You’ve got a helpful man and a bad feeling. Show me that she went back into that building, or show me where his car went.”', eff: { loc: ['creek'] } },
  { who: 'vittorio', need: 99, grounds: {}, granted: '', refused: '“He can’t see his own hand, Detective. Who’s driving, in this theory?”' },
  { who: 'denis', need: 99, grounds: {}, granted: '', refused: '“A conviction from 1998 is a reason to look at a man. It isn’t a reason to search him.”' },
  { who: 'adam', need: 99, grounds: {}, granted: '', refused: '“Sitting in a car, being miserable, is still legal in this county.”' },
  { who: 'paul', need: 99, grounds: {}, granted: '', refused: '“I can’t give you a warrant because he’s a disappointment.”' },
];

/** The last one that applies is the one she gives. */
export const opinions = [
  { cond: 'ev:report', text: 'The clock only moves when you do something. I’d do something, mind you.' },
  { cond: 'pe:adam', text: 'It’s usually the husband. I don’t enjoy saying it.' },
  { cond: [{ any: ['mk:van_yard', 'st:denis_through'] }, { not: { any: ['ev:van_log', 'st:denis_oil'] } }], text: 'She’s there, a van goes past, and she isn’t there. I know what that looks like to me. He’s got a record, too.' },
  { cond: ['ev:van_log', { not: { any: ['mk:two_figures', 'st:bea_voice', 'st:denis_mirror'] } }], text: 'All right, it wasn’t the van. So she walked out of that picture by herself. Where to?' },
  { cond: { any: ['mk:two_figures', 'st:bea_voice', 'st:denis_mirror'] }, text: 'She went back in. All that time we’ve been looking in the car park.' },
  { cond: ['st:vitt_confess', { not: 'st:vitt_son' }], text: 'He did it for the car, and he’s owned up. I’d take it. I know you won’t.' },
  { cond: { any: ['st:vitt_son', 'ev:shirt_exam'] }, text: 'He made me a coffee. He asked me if I took sugar.' },
  { cond: 'ev:found', text: 'You don’t often get to ring somebody up with that.' },
];
