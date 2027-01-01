import type { Outcome, Slide } from '../../engine/types';
/** SPOILERS. */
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
  { img: 'night_orsino', text: 'The camera across the road was pointed at a bus shelter. Behind the glass a door opened, and a man held up something red. It was her father’s. Of course she went back.', clip: ['stopcam', 'i2'], cap: '21:42, from the bus stop', quote: ['Beatrice Sorley', 'She laughed. It was such an ordinary thing.'] },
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
];
