import type { CaseFile, Claim, Outcome, Slide } from '../../engine/types';
/** SPOILERS. */
const o = (id: string, text: string, cond?: string | string[]) => ({ id, text, cond: Array.isArray(cond) ? { any: cond } : cond });

export const claims: Claim[] = [
  { id: 'who', short: 'Who', q: 'Who took Elena Marsh?', help: 'Attach what connects this person to her disappearance. Different kinds of evidence count for more than several of the same kind.', kind: 'person', right: ['matteo'], points: 0, exhibits: 5, enough: 7, against: {
    matteo: { 'ev:shirt_exam': 4, 'ev:shirt': 1, 'mk:two_figures': 2, 'mk:scarf_taken': 2, 'ev:scarf': 1, 'ev:estate_boot': 2, 'ev:store_dna': 2, 'ev:phone_exam': 1, 'ev:bank_safe': 2, 'mk:estate_leaves': 1, 'ev:tracks': 1, 'ev:mud_exam': 1, 'ev:lamp_order': 2, 'ev:coupe_reg': 1, 'ev:padlock': 1, 'st:denis_mirror': 2, 'st:bea_voice': 1, 'st:sadie_shirt': 2, 'st:sadie_gone': 2, 'st:tull_young': 2, 'st:tull_light': 1, 'st:vitt_son': 2, 'st:matteo_scarf': 1, 'st:paul_near': 1, 'ev:elena_account': 2, 'ev:found': 1, 'ev:framer': 1 },
    vittorio: { 'st:vitt_confess': 4, 'ev:coupe_reg': 2, 'ev:coupe': 2, 'ev:old_file': 2, 'st:vitt_sold': 1, 'st:parata_list': 1, 'ev:glass_match': 1, 'st:sadie_asked': 1, 'ev:store_dna': 1, 'ev:tickets': -4, 'ev:licence': -4 },
    denis: { 'mk:van_yard': 2, 'st:denis_through': 2, 'ev:oil_drums': 1, 'ev:van_log': -4 },
    adam: { 'mk:adam_leaves': 1, 'ev:parking_ticket': 2, 'st:adam_home': 2, 'ev:phone_records': 2, 'ev:divorce': 1, 'st:bea_man': 1, 'st:hannah_adam': 1, 'ev:butts': 1, 'ev:bg_adam': -5 },
    paul: { 'ev:phone_records': 1, 'ev:bg_paul': 1, 'st:paul_left': 1, 'ev:petrol': -6 } } },
  { id: 'motive', short: 'Why', q: 'Why?', kind: 'one', points: 4, right: ['car'], exhibits: 2, enough: 4, options: [
    o('car', 'She’d recognised the car that killed her father', ['ev:her_photo', 'st:sadie_asked', 'ev:coupe_reg', 'ev:pinboard', 'st:paul_photo']), o('divorce', 'She wanted a divorce'), o('affair', 'She was going to tell somebody’s wife', ['ev:bg_paul', 'st:paul_married']), o('oil', 'She’d seen somebody stealing oil', ['ev:oil_drums', 'st:denis_oil']), o('chance', 'There wasn’t a reason. She was in the wrong place.')],
    support: { 'ev:her_photo': 2, 'ev:glass_match': 3, 'ev:coupe': 2, 'ev:coupe_reg': 1, 'ev:lamp_order': 2, 'ev:old_file': 1, 'ev:pinboard': 1, 'ev:cutting': 1, 'st:sadie_asked': 2, 'st:paul_photo': 1, 'st:paul_near': 1, 'st:hannah_car': 1, 'st:hannah_dad': 1, 'ev:elena_account': 2, 'st:vitt_son': 2, 'ev:lampglass': 1 } },
  { id: 'how', short: '21:42', q: 'What happened in the car park?', kind: 'one', points: 4, right: ['back'], exhibits: 2, enough: 3, options: [
    o('van', 'She was pulled into the laundry van'), o('back', 'Somebody called her back, and she went in by the staff door'), o('husband', 'She got into her husband’s car'), o('walk', 'She walked away along the shore')],
    support: { 'mk:two_figures': 3, 'mk:staff_door': 1, 'mk:scarf_taken': 1, 'st:denis_mirror': 2, 'st:bea_voice': 2, 'ev:phone_exam': 2, 'ev:store_dna': 2, 'ev:scarf': 1, 'st:hannah_scarf': 1, 'ev:elena_account': 2, 'st:matteo_scarf': 1 } },
  { id: 'left', short: 'Leaving', q: 'How did she leave Orsino’s?', kind: 'one', points: 3, right: ['estate'], exhibits: 2, enough: 3, options: [
    o('van', 'In the laundry van, at 21:43'), o('estate', 'In the restaurant’s own car, at about half past ten'), o('foot', 'On foot, by the front door'), o('boat', 'In a boat, from the harbour wall')],
    support: { 'mk:estate_leaves': 2, 'ev:estate_boot': 3, 'ev:mud_exam': 1, 'ev:estate_mud': 1, 'ev:tracks': 2, 'st:sadie_gone': 1, 'st:tull_light': 1, 'ev:phone_exam': 1, 'ev:bank_safe': 1 } },
  { id: 'where', short: 'Where', q: 'Where was she taken?', kind: 'one', points: 5, right: ['creek'], exhibits: 2, enough: 3, options: [
    o('creek', 'To the boathouse at Saltern Creek', 'loc:creek'), o('depot', 'To the laundry depot'), o('house', 'To the Orsi house on Bay Road', 'loc:house'), o('harbour', 'To the harbour, and into it'), o('station', 'To her husband’s flat', 'loc:adam')],
    support: { 'ev:found': 4, 'ev:tracks': 2, 'ev:mud_exam': 2, 'ev:padlock': 1, 'ev:key_board': 1, 'st:tull_light': 1, 'st:tull_knock': 2, 'st:tull_young': 1, 'ev:property': 1, 'ev:boat_rates': 1 } },
  { id: 'driver', short: '2019', q: 'Who was driving when Peter Lind was killed?', kind: 'one', points: 4, right: ['matteo'], exhibits: 2, enough: 3, options: [
    o('matteo', 'Matteo Orsi'), o('vittorio', 'Vittorio Orsi'), o('buyer', 'The man who bought the car', 'st:vitt_sold'), o('unknown', 'It was a different car altogether')],
    support: { 'ev:coupe_reg': 2, 'ev:licence': 2, 'ev:lamp_order': 2, 'ev:bg_matteo': 1, 'st:vitt_son': 2, 'ev:coupe': 1, 'ev:glass_match': 1 } },
  { id: 'x_vittorio', about: 'vittorio', q: 'Why not Vittorio Orsi?', kind: 'rebut', points: 0, right: [], exhibits: 2, enough: 3, support: { 'ev:tickets': 2, 'ev:licence': 2, 'st:vitt_son': 2, 'ev:shirt_exam': 2, 'st:vitt_where': 1, 'st:tull_young': 1, 'ev:coupe_reg': 1, 'ev:found': 1 } },
  { id: 'x_denis', about: 'denis', q: 'Why not Denis Rook?', kind: 'rebut', points: 0, right: [], exhibits: 2, enough: 3, support: { 'ev:van_log': 3, 'mk:two_figures': 3, 'st:denis_oil': 1, 'ev:phone_exam': 2, 'ev:oil_drums': 1, 'st:bea_voice': 1, 'ev:store_dna': 2 } },
  { id: 'x_matteo', about: 'matteo', q: 'Why not Matteo Orsi?', kind: 'rebut', points: 0, right: [], exhibits: 2, enough: 3, support: {} },
];

export const judge: CaseFile['judge'] = ({ accused, score, support, strength, factual, has }) => {
  if (accused === 'vittorio') return support('who') >= .6 && !has({ any: ['ev:tickets', 'ev:licence'] }) ? 'wrongful' : 'incorrect';
  if (accused !== 'matteo') return 'incorrect';
  const who = support('who');
  if (who < .3) return 'returned';
  if (who < .55 || strength < .42) return 'insufficient';
  return score('motive') === 1 && score('where') === 1 && support('x_vittorio') >= .6 && strength >= .65 && factual >= .6 ? 'full' : 'lesser';
};

export const outcomes: Outcome[] = [
  { id: 'full', title: 'Convicted on both counts', head: 'RESTAURANT MANAGER GUILTY', sub: 'Jury convicts over kidnap, and over a death in 2019', text: 'They tried him for what he did to Elena Marsh and for what he did to her father, in the same room, in the same week. She sat through all of it. Matteo Orsi was sentenced to eighteen years.' },
  { id: 'lesser', title: 'Convicted of the kidnap', head: 'ORSI JAILED FOR NINE YEARS', sub: 'No verdict on the death of Peter Lind', text: 'The jury had no doubt that Matteo Orsi took her. But there were holes in the story around it, and the defence walked through one of them. Nobody has been convicted for Peter Lind.' },
  { id: 'insufficient', title: 'The right name, not enough proof', head: 'NO CHARGES OVER MARSH ABDUCTION', sub: 'Prosecutor cites “gaps”', text: 'You were right, and the prosecutor told you so in the lift. But what you could prove was a good deal less than what you knew. Orsino’s opened again on the Tuesday.' },
  { id: 'returned', title: 'Returned for further investigation', head: 'MARSH FILE SENT BACK TO POLICE', sub: 'Inquiry “continuing”', text: 'The prosecutor read it standing up, and handed it back. “You’ve given me a name,” she said. “I need a reason.”' },
  { id: 'unresolved', title: 'Unresolved', head: 'MISSING WOMAN: NEW TEAM TAKES OVER', sub: 'Family “hasn’t given up”', text: 'Hannah Lind came to the front desk to thank you for trying. That was the worst part of it.' },
  { id: 'incorrect', title: 'The wrong person', head: 'MARSH CASE COLLAPSES', sub: 'Accused freed after six days', text: 'It didn’t last a week. There was a record, and it said that your suspect had been somewhere else. It had been there all along, for anybody who asked.' },
  { id: 'wrongful', title: 'A wrongful conviction', head: '“IT WAS ME”: CHEF JAILED FOR LIFE', sub: 'Vittorio Orsi, 66, pleads guilty', text: 'He pleaded guilty, and nobody in the court could think of a reason to stop him. He asked for the kitchen job, and was told that he couldn’t see well enough. His son visits on the first Sunday of every month, and never stays long.' },
];

export const resolution: Slide[] = [
  { img: 'orsino_stop', text: 'On the 2nd of November 2019 Vittorio Orsi opened a restaurant. He’d lost his licence that summer, so it was his son who drove the coupé to the party. And it was his son who drove it home.', cap: 'Opening night' },
  { img: 'orsi_garage', text: 'Peter Lind was walking home along Shore Road with a torch. Matteo told his father that it had been a deer. By Monday he’d ordered a headlamp. Vittorio told a constable that the car was sold.', cap: '3 November 2019, 01:10' },
  { img: 'elena_flat', text: 'Elena made a list of forty-one cars. By last week there were three left, and one of them belonged to a man who owned a restaurant. So when somebody asked her to dinner, she chose the place.' },
  { img: 'orsino_wall', text: 'She’d expected to have to ask questions. Instead, it was hanging on the wall. Two whole headlamps, and a brass label with the date. She asked the waitress whose car it was, and Matteo Orsi dropped a fork.', cap: '21:05', quote: ['Paul Renner', 'I remember, because he didn’t pick it up.'] },
  { img: 'orsino_dining', text: 'Adam watched from a parked car, and drove home ashamed. Paul went to buy flowers for his wife. Elena left her scarf on the chair.', clip: ['insidecam', 'g2'], cap: '21:42' },
  { img: 'orsino_yard', text: 'She’d got as far as her car when the laundry van went by. When it had gone, so had she. For a day, everybody looked at the van.', clip: ['parkcam', 'h1'], cap: '21:42, from the bakery' },
  { img: 'night_orsino', text: 'The camera across the road was pointed at a bus shelter. Behind the glass a door opened, and a man held up something red. It was her father’s. Of course she went back.', clip: ['stopcam', 'i2'], cap: '21:42, from the bus stop', quote: ['Beatrice Lindgren', 'She laughed. It was such an ordinary thing.'] },
  { img: 'orsino_kitchen', text: 'In the store room he asked for her phone. She fell against the shelves. Ten steps away, his father was signing for two fig tarts.', cap: '21:51' },
  { img: 'creek_front', text: 'He put the phone by her car, and drove her out along the shore road. He’d thought that she was dead. When he found that she wasn’t, he bought a padlock, and water, and bread. He couldn’t decide what to do. He’d been not deciding for four years.', clip: ['stopcam', 'i3'], cap: '22:31' },
  { img: 'creek_shed', text: 'She woke in the dark and began to knock. On the other side of the wall, under a cover, was the car that she’d been looking for.', cap: 'Saltern Creek' },
];

export const epilogue = [
  { who: 'elena', text: 'Nine stitches, and a voice like gravel for a month. She took the pinboard down herself. She kept the string.' },
  { who: 'hannah', text: 'She’s never put her phone on silent since. Her class think that it’s hilarious.' },
  { who: 'vittorio', text: 'He pleaded guilty to hiding the car. The restaurant is closed. He wrote to both sisters, in very large letters, and Hannah wrote back.' },
  { who: 'matteo', text: 'He’d taken her bread every morning, and told himself that it meant something. He said so in court. Nobody wrote it down.' },
  { who: 'adam', text: 'He signed the papers the same afternoon, and sent them with a card. She’s kept the card.' },
  { who: 'sadie', text: 'She’s in Lisbon. She still looks at people’s shirts.' },
  { who: 'parata', text: 'She closed the file herself, and carried it down to the basement herself. Then she asked for the next one.' },
];

export const missed = [
  { key: 'ev:her_photo', text: 'Elena had photographed the opening-night picture: a cream coupé with both its headlamps whole.' },
  { key: 'st:sadie_asked', text: 'She asked the waitress whose car it was, and the manager heard.' },
  { key: 'mk:scarf_taken', text: 'The dining room camera saw Matteo Orsi take her scarf from the chair.' },
  { key: 'mk:two_figures', text: 'Behind the bus shelter, the staff door opened and Elena walked back to it.' },
  { key: 'ev:phone_exam', text: 'Her phone stayed inside the building for three quarters of an hour after she was supposed to have left.' },
  { key: 'ev:shirt', text: 'A bloodstained shirt was waiting for the laundry van until six on Friday.' },
  { key: 'ev:tickets', text: 'Vittorio was signing kitchen tickets when Elena was attacked. He couldn’t have done it.' },
  { key: 'ev:coupe_reg', text: 'The coupé was never sold, and only Matteo was insured to drive it.' },
  { key: 'ev:lamp_order', text: 'Matteo ordered a new headlamp the day after Peter Lind died.' },
  { key: 'mk:estate_leaves', text: 'The restaurant’s car left at 22:31, heavy at the back.' },
  { key: 'ev:tracks', text: 'The same car had been to Saltern Creek.' },
  { key: 'ev:found', text: 'Elena was in the net store.' },
];

export const briefing: Slide[] = [
  { img: 'orsino_stop', cap: 'Shore Street, Friday 2 February, 08:10', text: 'Elena Marsh, 34, had dinner here last night. At 21:42 she walked out of the front door. She hasn’t been seen since.' },
  { img: 'orsino_yard', cap: 'The car park', text: '“Morning, Detective. Her car’s still here. So’s her phone, and she rang her sister from it at twenty past nine, in a state about a photograph. Nobody’s told me she’s dead, so I’m not going to act as if she is. We’ve got until tomorrow evening.”' },
];
