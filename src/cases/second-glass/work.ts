import type { Call, Footage, GameEvent, Hint, Insight, Lead, Request, Warrant } from '../../engine/types';

export const requests: Request[] = [
  { id: 'autopsy1', dept: 'lab', name: 'Preliminary post-mortem', hours: 10, blurb: 'Cause, and a rough time.', eff: { ev: ['autopsy1'] }, done: 'Dr. Cho’s first findings are in. The time is still a wide window.' },
  { id: 'autopsy2', dept: 'lab', name: 'Full post-mortem', hours: 22, cond: 'ev:autopsy1', blurb: 'A narrower time of death, and a proper look at the wounds.', eff: { ev: ['autopsy2'] }, done: 'Dr. Cho has finished. The window has closed to forty-five minutes.' },
  { id: 'tox', dept: 'lab', name: 'Toxicology: victim, bottle and glasses', hours: 30, cond: { any: ['ev:bottle', 'ev:glassA', 'ev:glassB'] }, blurb: 'Was anything in the wine but wine?', eff: { ev: ['tox'] }, done: 'Wine, and only wine.' },
  { id: 'bottle_prints', dept: 'lab', name: 'Fingerprints: wine bottle', hours: 6, cond: 'ev:bottle', about: ['ev:bottle'], blurb: 'Who poured?', eff: { ev: ['bottle_prints'] }, done: 'Two people handled the bottle. One of them was Daniel.' },
  { id: 'glassA_prints', dept: 'lab', name: 'Fingerprints and DNA: plain glass', hours: 8, cond: 'ev:glassA', about: ['ev:glassA'], blurb: 'The glass by the sofa.', eff: { ev: ['glassA_prints'] }, done: 'The glass by the sofa was Daniel’s, and only Daniel’s.' },
  { id: 'glassB_prints', dept: 'lab', name: 'Fingerprints: crystal glass', hours: 6, cond: 'ev:glassB', about: ['ev:glassB'], blurb: 'The glass on the far side.', eff: { ev: ['glassB_prints'] }, done: 'The technician rang up to check we’d sent the right glass.' },
  { id: 'glassB_dna', dept: 'lab', name: 'Biological traces: crystal glass', hours: 20, cond: 'ev:glassB', about: ['ev:glassB'], blurb: 'Saliva, skin, lipstick.', eff: { ev: ['glassB_dna'] }, done: 'A negative result. It may be worth more than a positive one.' },
  { id: 'rack_prints', dept: 'lab', name: 'Fingerprints: rinsed glass', hours: 6, cond: 'ev:rack_glass', about: ['ev:rack_glass'], blurb: 'Rinsing isn’t washing.', eff: { ev: ['rack_prints'] }, done: 'A partial thumb, near the base. It isn’t Daniel’s.' },
  { id: 'prints_hale', dept: 'lab', name: 'Compare prints with Marcus Hale', hours: 4, cond: [{ any: ['ev:bottle_prints', 'ev:rack_prints'] }, 'iv:marcus'], blurb: 'He left plenty on his own water glass.', eff: { ev: ['prints_hale'] }, done: 'Unknown A has a name.' },
  { id: 'laptop_exam', dept: 'lab', name: 'Digital examination: laptop', hours: 18, cond: 'ev:laptop', about: ['ev:laptop'], blurb: 'His last evening’s work.', eff: { ev: ['laptop_exam'] }, done: 'They’re in. He was working on a spreadsheet until 22:24.' },
  { id: 'phone_exam', dept: 'lab', name: 'Digital examination: recovered phone', hours: 14, cond: 'ev:phone', about: ['ev:phone'], blurb: 'If it’s his, it was the last thing he held.', eff: { ev: ['phone_exam', 'tray_photo'] }, done: 'It’s Daniel’s. There’s an unsent message on it.' },
  { id: 'gloves_dna', dept: 'lab', name: 'DNA: gloves', hours: 24, cond: 'ev:gloves', about: ['ev:gloves', 'ev:towels'], blurb: 'Outside and inside.', eff: { ev: ['gloves_dna'] }, done: 'Two women have worn these gloves. The biologist would like you to sit down before you read the next line.' },
  { id: 'jo_dna', dept: 'lab', name: 'DNA comparison: Joanna Pryce', hours: 12, cond: ['ev:gloves_dna', { any: ['fl:warrant_jo', 'iv:jo'] }], blurb: 'Elimination samples from the family. She can hardly refuse.', eff: { ev: ['jo_dna'] }, done: 'There’s a match.' },
  { id: 'coat_exam', dept: 'lab', name: 'Examination: pale coat', hours: 20, cond: 'ev:coat', about: ['ev:coat'], blurb: 'The right cuff, and the hood.', eff: { ev: ['coat_exam'] }, done: 'There’s blood on the cuff. Somebody tried to sponge it out.' },
  { id: 'volvo_exam', dept: 'lab', name: 'Examination: Claire’s car', hours: 16, blurb: 'Traces, and the car’s own computer. We have the car until Wednesday evening; after that it goes back to the family.', eff: { ev: ['volvo_exam'] }, alt: [{ cond: 'fl:valeted', eff: { ev: ['volvo_late'] }, done: 'It’s been cleaned. The computer hasn’t.' }], done: 'The car went out on Monday night. And there’s blood on a pedal.' },
  { id: 'signature_report', dept: 'lab', name: 'Handwriting: supplier form', hours: 8, cond: ['ev:supplier_form', { any: ['ev:brandt_letter', 'iv:marcus'] }], about: ['ev:supplier_form'], blurb: 'Is that Marcus Hale’s signature?', eff: { ev: ['signature_report'] }, done: 'The examiner says it was traced.' },
  { id: 'boot_match', dept: 'lab', name: 'Compare boot prints', hours: 4, cond: ['ev:bootprint', 'ev:boots'], about: ['ev:bootprint', 'ev:boots'], blurb: 'The back step against Ray Dunmore’s soles.', eff: { ev: ['boot_match'] }, done: 'It’s his boot. It isn’t Monday’s mud.' },
  { id: 'award_trace', dept: 'lab', name: 'Examination: bronze whale', hours: 14, cond: 'ev:award', about: ['ev:award'], blurb: 'After days in a river, don’t hope for much.', eff: { ev: ['award_trace'] }, done: 'There was one dry place left: inside the join of the base.' },
  { id: 'shoes_dna', dept: 'lab', name: 'Examination: navy loafers', hours: 12, cond: 'ev:shoes', about: ['ev:shoes'], blurb: 'The stitching.', eff: { ev: ['shoes_dna'] }, done: 'Nobody ever remembers the stitching.' },

  { id: 'phone_records', dept: 'records', name: 'Daniel’s telephone records', hours: 10, blurb: 'Every call and text on Monday.', eff: { ev: ['phone_records'] }, done: 'Nine lines. It’s worth reading every one of them twice.' },
  { id: 'vehicle_reg', dept: 'records', name: 'Vehicle registration KRT 4471', hours: 1, cond: { any: ['fl:volvo_seen', 'mk:plate', 'st:agnes_car'] }, blurb: 'Who owns the silver estate?', eff: { ev: ['vehicle_reg'] }, done: 'It’s registered to Claire Mercer.' },
  { id: 'calder_register', dept: 'records', name: 'Company register: Calder Survey Services', hours: 6, cond: { any: ['ev:survey_invoices', 'ev:supplier_form', 'ev:bank_letter', 'st:nina_survey'] }, blurb: 'Who’s behind it?', eff: { ev: ['calder_register'] }, done: 'One proprietor, and no employees. Do you know an Aldridge?' },
  { id: 'margaret_death', dept: 'records', name: 'Trace: Margaret J. Aldridge', hours: 4, cond: 'ev:calder_register', blurb: 'Find the proprietor.', eff: { ev: ['margaret_death'] }, done: 'She’s been dead for four years.' },
  { id: 'po_box', dept: 'records', name: 'Who rents P.O. Box 118?', hours: 5, cond: { any: ['ev:survey_invoices', 'ev:supplier_form', 'ev:calder_register', 'ev:po_key'] }, about: ['ev:po_key'], blurb: 'Wick Hollow post office.', eff: { ev: ['po_box'] }, done: 'The postmistress was happy to help. She says that box gets one letter a month.' },
  { id: 'bank_calder', dept: 'records', name: 'Court order: Calder’s bank account', hours: 14, cond: { any: ['ev:calder_register', ['ev:bank_letter', 'ev:survey_invoices']] }, blurb: 'Where did $86,420 go?', eff: { ev: ['bank_calder'] }, done: 'It all went to the same place, on the first of every month.' },
  { id: 'cam_bridge', dept: 'records', name: 'Traffic camera W-09, Wick Bridge', hours: 4, cond: { any: ['fl:bridge_cam', 'ins:route', 'mk:volvo_leave', 'mk:volvo_fuel', 'ev:volvo_exam', 'ev:volvo_late'] }, blurb: 'Monday evening, both directions.', eff: { cctv: ['bridgecam'] }, done: 'County Highways have sent the whole evening over. It’s on your computer.' },
  { id: 'dive', dept: 'records', name: 'Dive team: River Wick', hours: 20, cond: [{ any: ['mk:bridge_stop', 'ev:parapet'] }, { any: ['ev:shelf_mark', 'ev:award_photo', 'mk:bridge_stop'] }], blurb: 'Below the downstream parapet. They’ll want to know what they’re looking for.', eff: { ev: ['award'] }, done: 'They found it on the third dive. It’s heavier than it looks.' },

  { id: 'bg_claire', dept: 'assistant', name: 'Background: Claire Mercer', hours: 5, blurb: 'Iris makes some calls.', eff: { ev: ['bg_claire'] }, done: 'Nothing on Claire Mercer. She asked for a reference in October, mind you.' },
  { id: 'bg_marcus', dept: 'assistant', name: 'Background: Marcus Hale', hours: 5, blurb: 'Money, mostly.', eff: { ev: ['bg_marcus'] }, done: 'If he’s been stealing, he’s hidden it somewhere I can’t find it.' },
  { id: 'bg_jo', dept: 'assistant', name: 'Background: Joanna Pryce', hours: 5, cond: 'pe:jo', blurb: 'The sister. For completeness.', eff: { ev: ['bg_jo'] }, done: 'I only did it for completeness. Have a look at the last line.' },
  { id: 'bg_tom', dept: 'assistant', name: 'Background: Tom Mercer', hours: 5, cond: 'pe:tom', blurb: 'The brother.', eff: { ev: ['bg_tom'], fl: ['casino_known'] }, done: 'Poor lad. He’s a member of the Grand Meridian.' },
  { id: 'bg_ray', dept: 'assistant', name: 'Background: Ray Dunmore', hours: 5, cond: 'pe:ray', blurb: 'The builder.', eff: { ev: ['bg_ray'] }, done: 'He’s all noise, by the look of it. But he’s hiding something from the tax office.' },
  { id: 'canvass', dept: 'assistant', name: 'Door-to-door, Ashgrove Lane', hours: 6, blurb: 'Six houses, and a lot of tea.', eff: { cctv: ['doorbell'] }, done: 'Five people saw nothing. Mrs Whitlow’s son has sent us a week of her doorbell.' },
  { id: 'canvass2', dept: 'assistant', name: 'Door-to-door, Mill Lane', hours: 6, cond: { any: ['loc:pryce'] }, blurb: 'There are only four houses in the lane.', eff: { pe: ['colin'], ev: ['colin_log'] }, done: 'A Mr. Bassett gave me his log book. He’s written down my arrival in it.', alt: [{ cond: [{ not: 't<D3 10:00' }, 't<D5 10:00'], eff: { pe: ['colin'] }, done: 'A Mr. Bassett next door is away until Saturday. The others saw nothing.' }] },
  { id: 'tablet_log', dept: 'lab', name: 'Claire’s tablet, with her consent', hours: 6, cond: 'st:claire_job', blurb: 'Was she where she says she was?', eff: { ev: ['tablet_log'] }, done: 'There was one video call. It ran for fifty minutes.' },
];

export const calls: Call[] = [
  { id: 'vine', name: 'Vine & Barrel, Quay Street', min: 15, cond: 'ev:bottle', hours: [10, 20], lines: [['them', 'Château Bellerive? We’ve only sold the one this week.'], ['you', 'Who to?'], ['them', 'Monday, 19:41. He paid by card. M. Hale. He asked me if it was a good enough bottle to say sorry with.']], eff: { ev: ['wine_sale'] } },
  { id: 'casino', name: 'The Grand Meridian', min: 15, cond: { any: ['ev:casino_chip', 'fl:casino_known'] }, hours: [10, 23], lines: [['them', 'Membership desk.'], ['you', 'Thomas Mercer. Monday night.'], ['them', 'His card was in use from five past eight until ten to one. We’ve got him on four cameras. Is he all right? He’s always very polite.']], eff: { ev: ['casino_log'] } },
  { id: 'museum', name: 'Harbour Museum, Wellington', min: 15, cond: { any: ['fl:museum', 'ins:wellington', 'ev:unsent'] }, lines: [['them', 'Kia ora, Aroha Ngata speaking. Goodness, it’s early here.'], ['you', 'Claire Mercer. When did you interview her?'], ['them', 'Tuesday, quarter past four until five past five. That’s Monday night for you. She was on screen the whole time. Her phone went once, and she apologised for it. I’ll put it in writing.']], eff: { ev: ['museum_call'], pe: ['aroha'] } },
  { id: 'readymix', name: 'Halden Ready-Mix', min: 15, cond: 'ev:docket', hours: [7, 18], lines: [['them', 'Northfield, Monday? That was me driving.'], ['you', 'You saw Ray Dunmore sign?'], ['them', 'Twenty to eleven. I left him there with three lads and eight yards of wet concrete. You can’t walk away from wet concrete.']], eff: { ev: ['docket_call'] } },
  { id: 'brandt', name: 'Brandt & Lowe', min: 15, cond: { any: ['ev:brandt_letter', 'st:marcus_sale', 'mk:brandt'] }, hours: [9, 18], lines: [['them', 'Sylvia Brandt. I wondered if you’d ring.'], ['you', 'You met Marcus Hale on Monday night.'], ['them', 'At The Lantern, from ten until nearly twenty to twelve. He signed a napkin, and then he cried on it. I’ve still got it.']], eff: { pe: ['sylvia'], fl: ['sylvia_confirms'] } },
];

const sg = (id: string, at: string, frames: number, step: number, marks: [string, number, number][] = [], label?: string) => ({ id, at, frames, step, label, marks: marks.map(([id, from, to]) => ({ id, from, to })) });
export const footage: Footage[] = [
  { id: 'doorbell', name: 'Doorbell camera, 17 Ashgrove Lane', place: 'Faces No. 14', loc: 'whitlow', min: 30, note: 'Records only when something moves. Her son set the time himself.', cols: 4, w: 800, h: 450, segs: [
    sg('a1', 'D0 19:10:20', 8, 1), sg('a2', 'D0 20:26:08', 16, 1, [['marcus_visit', 5, 15]]), sg('a3', 'D0 21:39:31', 12, 1, [['marcus_leaves', 0, 11]]), sg('a4', 'D0 22:17:02', 8, 1),
    sg('a5', 'D0 22:48:11', 16, 1, [['volvo_arrive', 2, 15], ['coat_figure', 7, 14]]), sg('a6', 'D0 23:20:05', 16, 1, [['volvo_leave', 0, 14], ['coat_figure', 1, 7]]), sg('a7', 'D1 07:24:40', 12, 1), sg('a8', 'D1 07:41:12', 12, 1, [['patrol', 3, 11]])] },
  { id: 'lobby', name: 'Lobby camera, 8 Canal Street', place: 'Street door', loc: 'office', min: 20, note: 'Monday, from four o’clock. Checked against the speaking clock.', cols: 4, w: 800, h: 450, segs: [
    sg('e1', 'D0 16:38:10', 8, 1), sg('e2', 'D0 16:50:22', 12, 1, [['jo_leaves', 2, 11]]), sg('e3', 'D0 17:12:45', 10, 1, [['daniel_leaves', 0, 9]])] },
  { id: 'forecourt', name: 'Forecourt camera, Fenner’s Garage', place: 'Pumps one and two', loc: 'fenner', min: 20, expires: 'D4 06:00', note: 'Overwritten after three days. The clock is set by the card machine.', cols: 4, w: 800, h: 450, segs: [
    sg('b1', 'D0 22:20:14', 8, 1, [['volvo_passes', 2, 6]]), sg('b2', 'D0 23:18:30', 10, 1, [['ray_van', 1, 9]]), sg('b3', 'D0 23:24:05', 14, 1, [['volvo_fuel', 2, 13], ['ray_van', 0, 8]]), sg('b4', 'D0 23:30:12', 16, 1, [['bin_drop', 2, 10], ['volvo_fuel', 0, 15]])] },
  { id: 'shopcam', name: 'Door camera, Fenner’s Garage', place: 'Shop door and counter', loc: 'fenner', min: 20, expires: 'D4 06:00', note: 'Overwritten after three days.', cols: 4, w: 800, h: 450, segs: [
    sg('c1', 'D0 23:21:40', 10, 1, [['ray_shop', 1, 9]]), sg('c2', 'D0 23:26:02', 14, 1, [['height', 2, 8], ['counter', 9, 13]])] },
  { id: 'bridgecam', name: 'Traffic camera W-09, Wick Bridge', place: 'Looking toward Wick Hollow', loc: 'bridge', min: 20, note: 'County Highways. Network time.', cols: 4, w: 1200, h: 675, segs: [
    sg('d1', 'D0 22:11:08', 10, .5, [['volvo_bridge', 1, 8], ['plate', 4, 8]]), sg('d2', 'D0 23:02:51', 8, .5), sg('d3', 'D0 23:40:02', 20, 4, [['volvo_bridge', 1, 19], ['bridge_stop', 4, 16]])] },
  { id: 'barcam', name: 'Door camera, The Lantern', place: 'The door and the corner', loc: 'lantern', min: 20, note: 'Clock checked by the bar manager. He’s proud of it.', cols: 4, w: 800, h: 450, segs: [
    sg('f1', 'D0 21:55:03', 10, 1, [['marcus_bar', 2, 9]]), sg('f2', 'D0 22:49:20', 8, 2, [['marcus_bar', 0, 7], ['brandt', 0, 7]]), sg('f3', 'D0 23:40:10', 10, 1, [['marcus_bar', 0, 8]])] },
];

export const events: GameEvent[] = [
  { id: 'e_welcome', at: 'D1 08:25', title: 'Claire Mercer is across the road', text: 'She’s with Mrs Whitlow at No. 17, and she’ll be there until early afternoon. Her sister’s driving in to fetch her. After that you’ll find them both at Mill Lane.', eff: { loc: ['whitlow', 'pryce'] } },
  { id: 'e_jo', at: 'D1 10:30', title: 'The sister has arrived', text: 'Joanna Pryce is at No. 17 with Claire. She’s washing up.' },
  { id: 'e_lab', at: 'D1 11:30', title: 'A word about the lab', text: 'They’ll only take so many jobs at once, and nights count. If it matters, send it before you go home.' },
  { id: 'e_tomcall', at: 'D1 16:00', title: 'The brother', text: 'Tom Mercer has been told. He’s at his flat on Station Road. He asked whether he needed to bring anything.', eff: { pe: ['tom'], loc: ['tom'] } },
  { id: 'e_fenner', cond: { any: ['mk:volvo_leave', 'ev:volvo_exam', 'ev:volvo_late', 'loc:bridge'] }, title: 'There’s only one road', text: 'If a car left Ashgrove Lane for Wick Hollow, it took Route 9. That’s Fenner’s Garage, and then Wick Bridge. I spent six years on that road, and nothing else is open at that hour.', eff: { pe: ['dev'], loc: ['fenner', 'bridge'] } },
  { id: 'e_car', at: 'D2 18:00', title: 'Claire’s car released', text: 'The garage needed the space. The silver estate has gone back to the family.', cond: { not: 'req:volvo_exam' }, eff: { fl: ['released'] } },
  { id: 'e_valet', at: 'D3 09:00', title: 'A kindness', text: 'Joanna Pryce has had Claire’s car cleaned for her, inside and out. She thought it would be one less thing. I don’t know what to make of that. It’s probably just nice.', cond: 'fl:released', eff: { fl: ['valeted'] } },
  { id: 'e_binday', at: 'D2 15:00', cond: [{ any: ['loc:fenner'] }, { not: 'ev:gloves' }], title: 'Small thing', text: 'County refuse do Route 9 at six on Thursday mornings. If you want anything out of a bin along there, tomorrow’s too late.' },
  { id: 'e_news', at: 'D3 07:30', title: 'It’s in the paper', text: 'Somebody has told the Courier about the silver estate. I’ve put it on your desk. Everyone we’ve spoken to will have read it by lunch.', eff: { ev: ['article'] } },
  { id: 'e_colin', at: 'D3 10:00', cond: ['pe:colin', { not: 'iv:colin' }], title: 'Mr Bassett has left', text: 'The neighbour on Mill Lane is off to his daughter’s. He’ll be back on Saturday morning.' },
  { id: 'e_wipe', at: 'D3 16:00', cond: ['loc:fenner', { not: 'cctv:forecourt' }], title: 'Fenner’s cameras', text: 'They record over themselves after three days. Monday night goes in the early hours of Friday.' },
  { id: 'e_notebook', at: 'D4 09:10', title: 'Claire has found something', text: 'She went back to the house for clothes, with an officer. She found Daniel’s notebook down the side of the sofa bed in the study. She read one page and asked for you.', eff: { ev: ['notebook'] } },
  { id: 'e_bailiff', at: 'D4 14:00', title: 'The Chief wants to know', text: 'She asked me if we’ve got a name. I told her we’ve got several. She didn’t laugh.' },
  { id: 'e_last', at: 'D5 08:05', title: 'Saturday', text: 'We’re due to hand in our findings by seven tonight. If you need another day, ask for it. They’ll give you one, and they’ll remember it.' },
  { id: 'e_lawyer', cond: 'fl:jo_lawyer', title: 'A letter from a solicitor', text: 'Mrs Pryce is now represented. She can still be seen at home, but she won’t be coming in for a chat.' },
];

export const leads: Lead[] = [
  { id: 'l_glass', cond: 'ev:glassB', until: { any: ['ev:glassB_dna', 'ev:glassB_prints'] }, text: 'Who drank from the second glass?' },
  { id: 'l_row', cond: 'ev:hale_call', until: 'st:marcus_row', text: 'What was Marcus Hale’s “serious disagreement” about?' },
  { id: 'l_vehicle', cond: 'ev:neighbour_note', until: { any: ['cctv:doorbell'] }, text: 'What vehicle did Mrs Whitlow see?' },
  { id: 'l_phone', cond: 'ev:report', until: 'ev:phone', text: 'Where is Daniel’s phone?' },
  { id: 'l_weapon', cond: { any: ['ev:autopsy1', 'ev:shelf_mark'] }, until: 'ev:award', text: 'What was he hit with, and where is it now?' },
  { id: 'l_print', cond: 'ev:printer_log', until: { any: ['ev:stove_ash', 'ev:laptop_exam'] }, text: 'Four pages were printed at 22:18. Where are they?' },
  { id: 'l_calder', cond: { any: ['ev:survey_invoices', 'ev:bank_letter', 'st:nina_survey'] }, until: 'ev:bank_calder', text: 'Who is behind Calder Survey Services?' },
  { id: 'l_landline', cond: 'ev:phone_records', until: 'st:jo_call_msg', text: 'Daniel rang a landline in Wick Hollow at 21:41. What was said?' },
  { id: 'l_2249', cond: 'ev:phone_records', until: 'st:claire_declined', text: 'A four-second call at 22:49. What happened to it?' },
  { id: 'l_case', cond: 'ev:suitcase', until: 'st:claire_job', text: 'Where was Claire going with summer clothes in November?' },
  { id: 'l_tom', cond: 'st:tom_home', until: 'ev:casino_log', text: 'Was Tom Mercer really at home?' },
  { id: 'l_ray', cond: 'st:ray_home', until: { any: ['ev:docket', 'st:ray_northfield'] }, text: 'Was Ray Dunmore really at home?' },
  { id: 'l_marcus', cond: 'st:marcus_home', until: 'st:marcus_visit', text: 'Marcus Hale’s evening has a gap between work and The Lantern.' },
  { id: 'l_car', cond: { any: ['mk:volvo_arrive', 'ev:volvo_exam', 'ev:volvo_late', 'st:agnes_car'] }, until: { any: ['st:claire_job', 'ev:museum_call'] }, text: 'If Claire was asleep in Wick Hollow, who was in her car?' },
  { id: 'l_driver', cond: [{ any: ['mk:volvo_arrive', 'ev:volvo_exam', 'ev:volvo_late', 'mk:volvo_fuel'] }, { any: ['ev:museum_call', 'ev:tablet_log'] }], until: { any: ['mk:height', 'ev:jo_dna'] }, text: 'Claire’s car was out. Claire wasn’t. Who else could have taken it?' },
];

export const hints: Hint[] = [
  { id: 'h1', cond: 'ev:glassB', until: { any: ['ev:glassB_prints', 'ev:glassB_dna'] }, l2: 'The coffee table. Two people having a drink usually reach for the same sort of glass.', l3: 'The two glasses on the table don’t match each other. One matches what’s in the kitchen. Ask the lab about the one that doesn’t.' },
  { id: 'h2', cond: 'st:marcus_home', until: 'st:marcus_visit', l2: 'Marcus Hale’s evening. Somebody brought that bottle.', l3: 'Marcus says he went straight to The Lantern. The wine shop, the bar, and the glass in the draining rack might each disagree.' },
  { id: 'h3', cond: 'ev:phone_records', until: 'st:jo_call_msg', l2: 'The phone records, and what the sisters each say about calls that night.', l3: 'Joanna says nobody rang. The 21:41 call lasted six minutes, and it was to her house.' },
  { id: 'h4', cond: 'cctv:doorbell', until: 'mk:patrol', l2: 'The doorbell camera’s clock. Is there anything on it that you can time another way?', l3: 'The first officers arrived at 07:29. Look at what the doorbell says when they pull up.' },
  { id: 'h5', cond: 'ev:diary_note', until: 'st:claire_job', l2: 'Claire’s desk. There are two clocks there for a reason.', l3: 'Claire’s note says Tuesday at 4.15 pm. Her second clock is eighteen hours ahead of ours. Work out when that was here.' },
  { id: 'h6', cond: { any: ['ev:museum_call', 'ev:tablet_log', 'st:claire_job'] }, until: 'ev:jo_dna', l2: 'Alibis work in two directions. If Claire can’t be her sister’s witness, who is?', l3: 'Joanna swears that neither of them left the house. Claire’s car did leave, and Claire was on camera.' },
  { id: 'h7', cond: { any: ['ev:calder_register', 'ev:survey_invoices'] }, until: 'ev:bank_calder', l2: 'Follow the money, and not just to the name on the form.', l3: 'Calder’s proprietor died in 2019. Somebody is using her name, her town and a post box. The bank will know who signs.' },
  { id: 'h8', cond: 'loc:fenner', until: 'mk:height', l2: 'Fenner’s Garage has a camera on the door, and the door has a height strip on it.', l3: 'Claire is five foot four. Look at where the top of the hood comes on the strip.' },
  { id: 'h9', cond: 'ev:shelf_mark', until: 'ev:award', l2: 'Something is missing from the shelf, and there’s a river on the way to Wick Hollow.', l3: 'The traffic camera on Wick Bridge saw a car stop for more than a minute. Ask for divers.' },
  { id: 'h10', cond: 'st:jo_crystal', until: 'fl:jo_slip', l2: 'Something Joanna said about the glasses. How could she know?', l3: 'Joanna talks about Daniel drinking from the crystal she gave them. Ask Claire what she told her sister about the room.' },
];

export const insights: Insight[] = [
  { id: 'wellington', link: [['ev:clock', 'ev:diary_note'], ['ev:clock', 'ev:suitcase'], ['ev:diary_note', 'ev:suitcase']], text: 'Summer clothes, a second clock, and an appointment at a strange hour. The label inside the suitcase has a museum’s name on it, in Wellington. You could ring them.', eff: { fl: ['museum'] } },
  { id: 'route', link: [['mk:volvo_leave', 'loc:pryce'], ['mk:volvo_arrive', 'loc:pryce'], ['st:agnes_car', 'loc:pryce'], ['ev:volvo_exam', 'loc:pryce'], ['ev:volvo_late', 'loc:pryce'], ['st:agnes_car', 'pe:claire'], ['mk:volvo_arrive', 'pe:claire'], ['mk:volvo_leave', 'pe:claire']], text: 'A car from Ashgrove Lane to Wick Hollow has to use Route 9. There’s a garage on it, and a bridge with a camera.', eff: { pe: ['dev'], loc: ['fenner', 'bridge'], fl: ['bridge_cam'] } },
  { id: 'aldridge', link: [['ev:calder_register', 'ev:funeral_card'], ['ev:calder_register', 'ev:margaret_death'], ['ev:calder_register', 'pe:jo'], ['ev:calder_register', 'pe:claire'], ['ev:phone_records', 'ev:funeral_card'], ['ev:survey_invoices', 'ev:po_key']], text: 'The name on the register, and the name on the order of service. This is a family matter. It’s worth asking who rents that post box.', eff: { fl: ['aldridge'] } },
  { id: 'whale', link: [['ev:shelf_mark', 'ev:award_photo'], ['ev:award_photo', 'ev:autopsy1'], ['ev:award_photo', 'ev:autopsy2'], ['ev:shelf_mark', 'ev:autopsy1']], text: 'Heavy, smooth and curved. About twenty-four centimetres by eleven. You know what’s missing from that shelf.', eff: { fl: ['weapon_known'] } },
  { id: 'rowland', link: [['ev:bootprint', 'pe:ray'], ['ev:bootprint', 'ev:calendar']], text: 'A work boot at the back door, and a builder with a grievance. His site is on Mill Road.', eff: { loc: ['kestrel'], pe: ['ray'] } },
  { id: 'lanternrow', link: [['ev:bottle', 'pe:marcus'], ['ev:bottle', 'ev:hale_call']], text: 'Quay Street sells wine. It also has The Lantern on it, and that’s where Mercer Hale drinks.', eff: { loc: ['lantern'], pe: ['leo'] } },
];

export const warrants: Warrant[] = [
  { who: 'jo', need: 5, loc: 'pryce', grounds: { 'ev:bank_calder': 3, 'ev:po_box': 2, 'ev:calder_register': 1, 'ev:box_file': 1, 'ev:bg_jo': 1, 'mk:height': 2, 'mk:counter': 1, 'st:dev_tall': 2, 'ev:gloves_dna': 2, 'ev:jo_dna': 5, 'ev:museum_call': 2, 'ev:tablet_log': 2, 'ev:volvo_exam': 2, 'ev:volvo_late': 1, 'mk:volvo_arrive': 1, 'mk:volvo_bridge': 1, 'mk:bridge_stop': 1, 'st:claire_drive': 2, 'st:colin_engine': 1, 'st:colin_parked': 2, 'ev:colin_log': 2, 'ev:phone_records': 1, 'ev:laptop_exam': 1, 'ev:phone_exam': 2, 'ev:signature_report': 1, 'st:jo_mortgage': 2, 'ev:notebook': 1, 'st:claire_noglass': 1 },
    granted: '“This is enough to look in a grate, Detective. Be civil. There’s a bereaved woman in that house.” Search warrant granted for 3 Mill Lane.', refused: '“I see a woman whose sister has lost a husband. Show me that she left that house, or show me why she’d want to.”', eff: {} },
  { who: 'marcus', need: 5, grounds: { 'ev:prints_hale': 2, 'ev:wine_sale': 2, 'ev:supplier_form': 1, 'ev:survey_invoices': 1, 'mk:marcus_visit': 2, 'ev:brandt_letter': 1, 'ev:phone_records': 1, 'st:marcus_home': 1, 'fl:marcus_gap': 1, 'st:leo_marcus': 1 },
    granted: 'Iris took two officers to Customs Wharf. They found a receipt for one bottle of wine, a signed napkin from Brandt & Lowe, and eleven years of photographs of him and Daniel. No blood on anything. No ledger.', refused: '“He rang you himself, Detective. What have you got besides a bad temper?”', eff: { fl: ['hale_searched', 'ask_sylvia'] } },
  { who: 'claire', need: 99, grounds: {}, granted: '', refused: '“She has already handed you her house. Ask her for the rest. She’ll very probably give it to you.”' },
  { who: 'tom', need: 99, grounds: {}, granted: '', refused: '“An IOU isn’t evidence of murder. If it were, I’d have to recuse myself.”' },
  { who: 'ray', need: 99, grounds: {}, granted: '', refused: '“If I signed a warrant for every builder who threatened an architect, I’d never see my family.”' },
];

export const opinions = [
  { cond: { not: 'st:marcus_row' }, text: 'I’d start with the business partner. In my experience the man who rings first is the man who’s worried.' },
  { cond: ['st:marcus_home', { not: 'st:marcus_visit' }], text: 'Hale’s lying about his evening. You can practically hear the seams. I know who my money’s on.' },
  { cond: ['st:marcus_visit', { not: { any: ['mk:volvo_arrive', 'st:agnes_car'] } }], text: 'So Hale was the last one to see him. It’s usually that simple. I’ll be disappointed if it’s that simple.' },
  { cond: [{ any: ['mk:volvo_arrive', 'st:agnes_car', 'ev:volvo_exam'] }, { not: { any: ['st:claire_job', 'ev:museum_call'] } }], text: 'It’s her car, her coat and her key. I don’t like it. I liked her. But I don’t see how else it goes.' },
  { cond: [{ any: ['ev:museum_call', 'ev:tablet_log'] }, { not: { any: ['ev:bank_calder', 'mk:height', 'ev:jo_dna'] } }], text: 'If she was on a screen to New Zealand, then I’ve been wrong about her since Tuesday. I’d better buy her some flowers. So who was driving?' },
  { cond: { any: ['ev:bank_calder', 'mk:height', 'ev:jo_dna'] }, text: 'I keep thinking about her washing up Mrs Whitlow’s cups.' },
  { cond: 'ev:report', text: 'I’ve put the kettle on. Take your time; the clock only moves when you do.' },
];
