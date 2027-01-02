import type { Call, Footage, GameEvent, Hint, Insight, Lead, Request, Warrant } from '../../engine/types';

/** Two working days. Anything from the lab that needs more than half a day comes in overnight. */
export const requests: Request[] = [
  { id: 'autopsy', dept: 'lab', name: 'Post-mortem', hours: 5, blurb: 'How he died, and when.', eff: { ev: ['autopsy'] }, done: 'Dr. Cho has finished. She’s given us an hour to work with.' },
  { id: 'glassB_exam', dept: 'lab', name: 'Crystal glass: prints and saliva', hours: 4, cond: 'ev:glassB', about: ['ev:glassB'], blurb: 'Who drank from it?', eff: { ev: ['glassB_exam'] }, done: 'The technician rang up to check we’d sent the right glass.' },
  { id: 'bottle_prints', dept: 'lab', name: 'Fingerprints: bottle and rinsed glass', hours: 4, cond: { any: ['ev:bottle', 'ev:rack_glass'] }, about: ['ev:bottle', 'ev:rack_glass'], blurb: 'Who poured, and who was poured for?', eff: { ev: ['bottle_prints'] }, done: 'Daniel, and a man who isn’t on file.' },
  { id: 'laptop_exam', dept: 'lab', name: 'Get into the laptop', hours: 6, cond: 'ev:laptop', about: ['ev:laptop'], blurb: 'His last evening’s work.', eff: { ev: ['laptop_exam'] }, done: 'They’re in. He was working on a spreadsheet until 22:24.' },
  { id: 'phone_exam', dept: 'lab', name: 'Get into the recovered phone', hours: 5, cond: 'ev:phone', about: ['ev:phone'], blurb: 'If it’s his, it was the last thing he held.', eff: { ev: ['phone_exam', 'tray_photo'] }, done: 'It’s Daniel’s. There’s an unsent message on it.' },
  { id: 'gloves_dna', dept: 'lab', name: 'DNA: gloves', hours: 10, cond: 'ev:gloves', about: ['ev:gloves'], blurb: 'Outside and inside. It’ll take the night.', eff: { ev: ['gloves_dna'] }, done: 'Two women have worn these gloves. The biologist would like you to sit down before you read the next line.' },
  { id: 'jo_dna', dept: 'lab', name: 'DNA comparison: Joanna Pryce', hours: 4, cond: ['ev:gloves_dna', { any: ['fl:warrant_jo', 'iv:jo'] }], blurb: 'Elimination samples from the family. She can hardly refuse.', eff: { ev: ['jo_dna'] }, done: 'There’s a match.' },
  { id: 'coat_exam', dept: 'lab', name: 'Examination: pale coat', hours: 5, cond: 'ev:coat', about: ['ev:coat'], blurb: 'The right cuff, and the hood.', eff: { ev: ['coat_exam'] }, done: 'There’s blood on the cuff. Somebody tried to sponge it out.' },
  { id: 'volvo_exam', dept: 'lab', name: 'Examination: Claire’s car', hours: 5, cond: { any: ['fl:volvo_seen', 'st:agnes_car', 'mk:volvo_arrive', 'mk:volvo_leave'] }, blurb: 'Traces, and the car’s own computer.', eff: { ev: ['volvo_exam'] }, done: 'The car went out on Monday night. And there’s blood on a pedal.' },
  { id: 'signature_report', dept: 'lab', name: 'Handwriting: supplier form', hours: 4, cond: 'ev:supplier_form', about: ['ev:supplier_form'], blurb: 'Is that Marcus Hale’s signature?', eff: { ev: ['signature_report'] }, done: 'The examiner says it was traced.' },
  { id: 'shoes_dna', dept: 'lab', name: 'Examination: navy loafers', hours: 4, cond: 'ev:shoes', about: ['ev:shoes'], blurb: 'The stitching.', eff: { ev: ['shoes_dna'] }, done: 'Nobody ever remembers the stitching.' },

  { id: 'phone_records', dept: 'records', name: 'Daniel’s telephone records', hours: 4, blurb: 'Every call and text on Monday.', eff: { ev: ['phone_records'] }, done: 'Seven lines. It’s worth reading every one of them twice.' },
  { id: 'calder_register', dept: 'records', name: 'Who owns Calder Survey Services?', hours: 3, cond: { any: ['ev:survey_invoices', 'ev:supplier_form', 'st:nina_survey'] }, about: ['ev:survey_invoices'], blurb: 'The register of business names.', eff: { ev: ['calder_register'] }, done: 'One proprietor, and no employees. Do you know an Aldridge?' },
  { id: 'bank_calder', dept: 'records', name: 'Court order: Calder’s bank account', hours: 6, cond: 'ev:calder_register', about: ['ev:calder_register'], blurb: 'Where did $86,420 go?', eff: { ev: ['bank_calder'] }, done: 'It all went to the same place, on the first of every month.' },
  { id: 'cam_bridge', dept: 'records', name: 'Traffic camera, Wick Bridge', hours: 3, cond: 'loc:fenner', blurb: 'Monday evening. It’s between Fenner’s and Wick Hollow.', eff: { cctv: ['bridgecam'] }, done: 'County Highways have sent the whole evening over. It’s with your recordings.' },
  { id: 'dive', dept: 'records', name: 'Dive team: River Wick', hours: 5, cond: 'mk:bridge_stop', blurb: 'Below the downstream parapet.', eff: { ev: ['award'] }, done: 'They found it on the third dive. It’s heavier than it looks.' },

  { id: 'canvass', dept: 'assistant', name: 'Knock on doors in Ashgrove Lane', hours: 2, blurb: 'Six houses, and a lot of tea.', eff: { cctv: ['doorbell'] }, done: 'Five people saw nothing. Mrs Whitlow’s son has sent us a week of her doorbell.' },
  { id: 'bg_claire', dept: 'assistant', name: 'Background: Claire Mercer', hours: 2, blurb: 'Iris makes some calls.', eff: { ev: ['bg_claire'] }, done: 'Nothing on Claire Mercer. She asked for a reference in October, mind you.' },
  { id: 'bg_marcus', dept: 'assistant', name: 'Background: Marcus Hale', hours: 2, blurb: 'Money, mostly.', eff: { ev: ['bg_marcus'] }, done: 'If he’s been stealing, he’s hidden it somewhere I can’t find it.' },
  { id: 'bg_jo', dept: 'assistant', name: 'Background: Joanna Pryce', hours: 2, cond: 'pe:jo', blurb: 'The sister. For completeness.', eff: { ev: ['bg_jo'] }, done: 'I only did it for completeness. Have a look at the last line.' },
  { id: 'bg_tom', dept: 'assistant', name: 'Background: Tom Mercer', hours: 2, cond: 'pe:tom', blurb: 'The brother.', eff: { ev: ['bg_tom'] }, done: 'Poor lad. He’s a member of the Grand Meridian.' },
];

export const calls: Call[] = [
  { id: 'vine', name: 'Vine & Barrel, Quay Street', min: 15, cond: 'ev:bottle', hours: [10, 20], lines: [['them', 'Château Bellerive? We’ve only sold the one this week.'], ['you', 'Who to?'], ['them', 'Monday, 19:41. He paid by card. M. Hale. He asked me if it was a good enough bottle to say sorry with. He’s always in The Lantern, two doors down.']], eff: { ev: ['wine_sale'], loc: ['lantern'], pe: ['leo'] } },
  { id: 'casino', name: 'The Grand Meridian', min: 15, cond: 'ev:bg_tom', hours: [10, 23], lines: [['them', 'Membership desk.'], ['you', 'Thomas Mercer. Monday night.'], ['them', 'His card was in use from five past eight until ten to one. We’ve got him on four cameras. Is he all right? He’s always very polite.']], eff: { ev: ['casino_log'] } },
  { id: 'museum', name: 'Harbour Museum, Wellington', min: 15, cond: { any: ['fl:museum', 'ev:bg_claire'] }, lines: [['them', 'Kia ora, Aroha Ngata speaking. Goodness, it’s early here.'], ['you', 'Claire Mercer. When did you interview her?'], ['them', 'Tuesday, quarter past four until five past five. That’s Monday night for you. She was on screen the whole time. Her phone went once, and she apologised for it. I’ll put it in writing.']], eff: { ev: ['museum_call'] } },
];

const sg = (id: string, at: string, frames: number, step: number, marks: [string, number, number][] = [], label?: string) => ({ id, at, frames, step, label, marks: marks.map(([id, from, to]) => ({ id, from, to })) });
export const footage: Footage[] = [
  { id: 'doorbell', name: 'Doorbell camera, 17 Ashgrove Lane', place: 'Faces No. 14', loc: 'mercer', min: 20, note: 'Records only when something moves. Her son set the time himself.', cols: 4, w: 800, h: 450, segs: [
    sg('a1', 'D0 19:10:20', 8, 1), sg('a2', 'D0 20:26:08', 16, 1, [['marcus_visit', 5, 15]]), sg('a3', 'D0 21:39:31', 12, 1, [['marcus_leaves', 0, 11]]), sg('a4', 'D0 22:17:02', 8, 1),
    sg('a5', 'D0 22:48:11', 16, 1, [['volvo_arrive', 2, 15], ['coat_figure', 7, 14]]), sg('a6', 'D0 23:20:05', 16, 1, [['volvo_leave', 0, 14], ['coat_figure', 1, 7]]), sg('a7', 'D1 07:24:40', 12, 1), sg('a8', 'D1 07:41:12', 12, 1, [['patrol', 3, 11]])] },
  { id: 'forecourt', name: 'Forecourt camera, Fenner’s Garage', place: 'Pumps one and two', loc: 'fenner', min: 15, note: 'The clock is set by the card machine.', cols: 4, w: 800, h: 450, segs: [
    sg('b3', 'D0 23:24:05', 14, 1, [['volvo_fuel', 2, 13]]), sg('b4', 'D0 23:30:12', 16, 1, [['bin_drop', 2, 10], ['volvo_fuel', 0, 15]])] },
  { id: 'shopcam', name: 'Door camera, Fenner’s Garage', place: 'Shop door and counter', loc: 'fenner', min: 15, note: 'Same clock as the forecourt.', cols: 4, w: 800, h: 450, segs: [
    sg('c1', 'D0 23:21:40', 10, 1), sg('c2', 'D0 23:26:02', 14, 1, [['height', 2, 8], ['counter', 9, 13]])] },
  { id: 'bridgecam', name: 'Traffic camera, Wick Bridge', place: 'Looking toward Wick Hollow', loc: 'fenner', min: 15, note: 'County Highways. Network time.', cols: 4, w: 1200, h: 675, segs: [
    sg('d1', 'D0 22:11:08', 10, .5, [['volvo_bridge', 1, 8], ['plate', 4, 8]]), sg('d2', 'D0 23:02:51', 8, .5), sg('d3', 'D0 23:40:02', 20, 4, [['volvo_bridge', 1, 19], ['bridge_stop', 4, 16]])] },
];

export const events: GameEvent[] = [
  { id: 'e_agnes', at: 'D1 09:50', cond: { not: 'pe:agnes' }, title: 'The lady opposite', text: 'Agnes Whitlow, at number 17. She’s been at her window since seven, and she’s put the kettle on twice. She’s ready when you are.', eff: { pe: ['agnes'] } },
  { id: 'e_marcus', at: 'D1 10:45', cond: { not: 'pe:marcus' }, title: 'The business partner', text: 'Marcus Hale. He’s the one who rang us about the row. He’s rung again. He’d like somebody to talk to him, and I think that he’d rather it was soon.', eff: { pe: ['marcus'], loc: ['office'] } },
  { id: 'e_lab', at: 'D1 09:30', title: 'A word about the lab', text: 'They’ll only take so many jobs at once, and nights count. Send what matters early, and load them up again before you go home.' },
  { id: 'e_jo', at: 'D1 10:30', title: 'The sister has arrived', text: 'Joanna Pryce has driven in to fetch Claire. They’ll leave at about half past twelve. After that you’ll find them both at her house, 3 Mill Lane, out in Wick Hollow.', eff: { pe: ['jo'], loc: ['pryce'] } },
  { id: 'e_office', at: 'D1 11:30', cond: { not: 'loc:office' }, title: 'Mercer Hale', text: 'Marcus Hale has rung again. He’s at the office on Canal Street, and so is everybody who heard the row.', eff: { loc: ['office'] } },
  { id: 'e_tom', at: 'D1 13:30', title: 'The brother', text: 'Tom Mercer’s turned up at the house. He’s sitting on the front wall. He asked whether he needed to bring anything.', eff: { pe: ['tom'] } },
  { id: 'e_fenner', cond: ['loc:pryce', { any: ['mk:volvo_leave', 'mk:volvo_arrive', 'ev:volvo_exam', 'st:claire_drive', 'st:colin_parked', 'st:colin_engine', ['st:agnes_car', 't>=D1 13:00']] }], title: 'There’s only one road', text: 'If a car left Ashgrove Lane for Wick Hollow that night, it took Route 9. That’s past Fenner’s Garage and over Wick Bridge. I spent six years on that road, and nothing else is open at that hour.', eff: { pe: ['dev'], loc: ['fenner'] } },
  { id: 'e_binday', at: 'D1 16:00', cond: ['loc:fenner', { not: 'ev:gloves' }], title: 'Small thing', text: 'County refuse do Route 9 at six tomorrow morning. If you want anything out of a bin along there, it’s tonight or never.' },
  { id: 'e_last', at: 'D2 08:05', title: 'Wednesday', text: 'Findings are due at seven tonight. If you need another day, ask for it. They’ll give you one, and they’ll remember it.' },
  { id: 'e_notebook', at: 'D2 09:10', title: 'Claire has found something', text: 'Daniel’s notebook was in her overnight bag. She’d swept it up with her own things on Tuesday. She read one page and asked for you.', eff: { ev: ['notebook'] } },
  { id: 'e_lawyer', cond: 'fl:jo_lawyer', title: 'A letter from a solicitor', text: 'Mrs Pryce is now represented. She can still be seen at home, but she won’t be coming in for a chat.' },
];

export const leads: Lead[] = [
  { id: 'l_glass', cond: 'ev:glassB', until: 'ev:glassB_exam', text: 'Who drank from the second glass?' },
  { id: 'l_row', cond: 'ev:hale_call', until: 'st:marcus_row', text: 'What was Marcus Hale’s “serious disagreement” about?' },
  { id: 'l_vehicle', cond: 'ev:neighbour_note', until: 'cctv:doorbell', text: 'What vehicle did Mrs Whitlow see?' },
  { id: 'l_phone', cond: 'ev:report', until: 'ev:phone', text: 'Where is Daniel’s phone?' },
  { id: 'l_weapon', cond: { any: ['ev:autopsy', 'ev:shelf_mark'] }, until: 'ev:award', text: 'What was he hit with, and where is it now?' },
  { id: 'l_calder', cond: { any: ['ev:survey_invoices', 'st:nina_survey'] }, until: 'ev:bank_calder', text: 'Who is behind Calder Survey Services?' },
  { id: 'l_landline', cond: 'ev:phone_records', until: 'st:jo_call_msg', text: 'Daniel rang a landline in Wick Hollow at 21:41. What was said?' },
  { id: 'l_2249', cond: 'ev:phone_records', until: 'st:claire_declined', text: 'A four-second call at 22:49. What happened to it?' },
  { id: 'l_panel', cond: 'ev:calendar', until: 'st:claire_job', text: 'What’s the “panel” on the kitchen calendar?' },
  { id: 'l_tom', cond: 'st:tom_home', until: { any: ['ev:casino_log', 'st:tom_casino'] }, text: 'Was Tom Mercer really at home?' },
  { id: 'l_marcus', cond: 'st:marcus_home', until: 'st:marcus_visit', text: 'Marcus Hale’s evening has a gap between work and The Lantern.' },
  { id: 'l_car', cond: { any: ['mk:volvo_arrive', 'ev:volvo_exam', 'st:agnes_car'] }, until: { any: ['st:claire_job', 'ev:museum_call'] }, text: 'If Claire was asleep in Wick Hollow, who was in her car?' },
  { id: 'l_driver', cond: [{ any: ['mk:volvo_arrive', 'ev:volvo_exam', 'mk:volvo_fuel'] }, 'ev:museum_call'], until: { any: ['mk:height', 'ev:jo_dna'] }, text: 'Claire’s car was out. Claire wasn’t. Who else could have taken it?' },
];

export const hints: Hint[] = [
  { id: 'h1', cond: 'ev:glassB', until: 'ev:glassB_exam', l2: 'The coffee table. Two people having a drink usually reach for the same sort of glass.', l3: 'The two glasses on the table don’t match each other. Ask the lab about the one that doesn’t match the kitchen.' },
  { id: 'h2', cond: 'st:marcus_home', until: 'st:marcus_visit', l2: 'Marcus Hale’s evening. Somebody brought that bottle.', l3: 'Marcus says he went straight to The Lantern. Show him the bottle, and see if he still says it.' },
  { id: 'h3', cond: 'ev:phone_records', until: 'st:jo_call_msg', l2: 'The phone records, and what the sisters each say about calls that night.', l3: 'Joanna says nobody rang. The 21:41 call lasted six minutes, and it was to her house.' },
  { id: 'h4', cond: 'cctv:doorbell', until: 'mk:patrol', l2: 'The doorbell camera’s clock. Is there anything on it that you can time another way?', l3: 'The first officers arrived at 07:29. Look at what the doorbell says when they pull up.' },
  { id: 'h5', cond: 'ev:calendar', until: 'st:claire_job', l2: 'The kitchen calendar. Two people wrote on it, and one of them wrote very small.', l3: 'Ask Claire about the panel. “4.15 on Tuesday” doesn’t have to mean Tuesday here.' },
  { id: 'h6', cond: { any: ['ev:museum_call', 'st:claire_job'] }, until: { any: ['ev:jo_dna', 'mk:height'] }, l2: 'Alibis work in two directions. If Claire can’t be her sister’s witness, who is?', l3: 'Joanna swears that neither of them left the house. Claire’s car did leave, and Claire was on camera.' },
  { id: 'h7', cond: 'ev:survey_invoices', until: 'ev:bank_calder', l2: 'Follow the money, and not just to the name on the form.', l3: 'Find out who owns Calder, and then get a court order for its bank account.' },
  { id: 'h8', cond: 'loc:fenner', until: 'mk:height', l2: 'Fenner’s Garage has a camera on the door, and the door has a height strip on it.', l3: 'Claire is five foot four. Look at where the top of the hood comes on the strip.' },
  { id: 'h9', cond: 'ev:shelf_mark', until: 'ev:award', l2: 'Something is missing from the shelf, and there’s a river on the way to Wick Hollow.', l3: 'Ask for the traffic camera on Wick Bridge. If a car stops, ask for divers.' },
  { id: 'h10', cond: 'st:jo_crystal', until: 'fl:jo_slip', l2: 'Something Joanna said about the glasses. How could she know?', l3: 'Joanna talks about Daniel drinking from the crystal she gave them. Ask Claire what she told her sister about the room.' },
];

export const insights: Insight[] = [
  { id: 'route', link: [['mk:volvo_leave', 'loc:pryce'], ['mk:volvo_arrive', 'loc:pryce'], ['st:agnes_car', 'loc:pryce'], ['ev:volvo_exam', 'loc:pryce'], ['st:agnes_car', 'pe:claire'], ['mk:volvo_arrive', 'pe:claire'], ['mk:volvo_leave', 'pe:claire'], ['ev:neighbour_note', 'pe:claire']], text: 'A car from Ashgrove Lane to Wick Hollow has to use Route 9. There’s a garage on it, and a bridge with a camera.', eff: { pe: ['dev'], loc: ['fenner', 'pryce'] } },
  { id: 'aldridge', link: [['ev:calder_register', 'ev:funeral_card'], ['ev:calder_register', 'pe:jo'], ['ev:calder_register', 'pe:claire'], ['ev:phone_records', 'ev:funeral_card']], text: 'The same surname, twice. This is a family matter. It’s worth asking how the house on Mill Lane was paid for.', eff: { fl: ['aldridge'], pe: ['jo'] } },
  { id: 'whale', link: [['ev:shelf_mark', 'ev:award_photo'], ['ev:award_photo', 'ev:autopsy'], ['ev:shelf_mark', 'ev:autopsy']], text: 'Heavy, smooth and curved. About twenty-four centimetres by eleven. You know what’s missing from that shelf.', eff: { fl: ['weapon_known'] } },
  { id: 'lanternrow', link: [['ev:bottle', 'pe:marcus'], ['ev:bottle', 'ev:hale_call']], text: 'Quay Street sells wine. It also has The Lantern on it, and that’s where Mercer Hale drinks.', eff: { loc: ['lantern'], pe: ['leo'] } },
];

export const warrants: Warrant[] = [
  { who: 'jo', need: 5, loc: 'pryce', grounds: { 'ev:bank_calder': 3, 'ev:calder_register': 1, 'ev:bg_jo': 1, 'mk:height': 2, 'mk:counter': 1, 'st:dev_tall': 2, 'ev:gloves_dna': 2, 'ev:jo_dna': 5, 'ev:museum_call': 2, 'ev:volvo_exam': 2, 'mk:volvo_arrive': 1, 'mk:volvo_bridge': 1, 'mk:bridge_stop': 1, 'st:claire_drive': 2, 'st:colin_engine': 1, 'st:colin_parked': 2, 'ev:phone_records': 1, 'ev:laptop_exam': 2, 'ev:phone_exam': 2, 'ev:signature_report': 1, 'st:jo_mortgage': 2, 'ev:notebook': 1, 'st:claire_noglass': 1 },
    granted: '“This is enough to look in a laundry basket, Detective. Be civil. There’s a bereaved woman in that house.” Search warrant granted for 3 Mill Lane.', refused: '“I see a woman whose sister has lost a husband. Show me that she left that house, or show me why she’d want to.”', eff: {} },
  { who: 'marcus', need: 99, grounds: {}, granted: '', refused: '“He rang you himself, Detective. What have you got besides a bad temper?”' },
  { who: 'claire', need: 99, grounds: {}, granted: '', refused: '“She has already handed you her house. Ask her for the rest. She’ll very probably give it to you.”' },
  { who: 'tom', need: 99, grounds: {}, granted: '', refused: '“An IOU isn’t evidence of murder. If it were, I’d have to recuse myself.”' },
];

/** The last one that applies is the one she gives. */
export const opinions = [
  { cond: 'ev:report', text: 'Take your time in there. The clock only moves when you do.' },
  { cond: { not: 'st:marcus_row' }, text: 'I’d start with the business partner. In my experience the man who rings first is the man who’s worried.' },
  { cond: ['st:marcus_home', { not: 'st:marcus_visit' }], text: 'Hale’s lying about his evening. You can practically hear the seams. I know who my money’s on.' },
  { cond: ['st:marcus_visit', { not: { any: ['mk:volvo_arrive', 'st:agnes_car'] } }], text: 'So Hale was the last one to see him. It’s usually that simple. I’ll be disappointed if it’s that simple.' },
  { cond: [{ any: ['mk:volvo_arrive', 'st:agnes_car', 'ev:volvo_exam'] }, { not: { any: ['st:claire_job', 'ev:museum_call'] } }], text: 'It’s her car, her coat and her key. I don’t like it. I liked her. But I don’t see how else it goes.' },
  { cond: ['ev:museum_call', { not: { any: ['ev:bank_calder', 'mk:height', 'ev:jo_dna'] } }], text: 'If she was on a screen to New Zealand, then I’ve been wrong about her since Tuesday. I’d better buy her some flowers. So who was driving?' },
  { cond: { any: ['ev:bank_calder', 'mk:height', 'ev:jo_dna'] }, text: 'I keep thinking about her folding Claire’s blanket.' },
];
