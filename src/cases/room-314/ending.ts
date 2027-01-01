import type { Outcome, Slide } from '../../engine/types';
/** SPOILERS. */
export const outcomes: Outcome[] = [
  { id: 'full', title: 'Convicted of murder', head: 'FATHER GUILTY OF HOTEL MURDER', sub: 'Jury out for under two hours in Alder House trial', text: 'The prosecutor played the broadcast with the ballroom clock beside it, and nobody in court said anything for some time. Graham Rusk was sentenced to life. He asked whether his son had eaten.' },
  { id: 'lesser', title: 'Convicted of manslaughter', head: 'RUSK CLEARED OF MURDER', sub: 'Eleven years for manslaughter', text: 'The jury believed that he was in that room. They were less sure why, or how he could have been in two places, and the defence made the most of it. He’ll serve about seven years.' },
  { id: 'insufficient', title: 'The right name, not enough proof', head: 'NO CHARGES IN ALDER HOUSE DEATH', sub: 'Prosecutor: “I can’t argue with a film”', text: 'You were right. But sixty people and a camera said that he was somewhere else, and what you had wasn’t enough to answer them. The Rusks went home on the Tuesday.' },
  { id: 'returned', title: 'Returned for further investigation', head: 'VOSS FILE SENT BACK TO POLICE', sub: 'Inquiry “continuing”', text: '“This is a name on a piece of paper,” said the prosecutor. “I’ve got a telephone book for that.”' },
  { id: 'unresolved', title: 'Unresolved', head: 'HOTEL DEATH: NEW TEAM TAKES OVER', sub: 'Guests allowed to leave', text: 'The dentists arrived at six. By seven there was nobody left in the building who’d been there on Saturday, apart from Oskar Lund.' },
  { id: 'incorrect', title: 'The wrong person', head: 'ALDER HOUSE CASE COLLAPSES', sub: 'Accused freed after four days', text: 'Your suspect had been somewhere else, and there was a piece of paper to say so. It had been in the hotel the whole time.' },
  { id: 'wrongful', title: 'A wrongful conviction', head: 'HOUSEKEEPER JAILED FOR HOTEL MURDER', sub: 'Marisol Vega, 44, “panicked when guest woke”', text: 'It was her card, and she’d lied about it. That was enough. Her daughter left college in the autumn to pay for the appeal. Oskar Lund still has the page that says what time she went home. Nobody asked him for it.' },
];

export const resolution: Slide[] = [
  { img: 'alder_ext', text: 'At twenty to seven on Saturday evening a lorry was idling under a window that wouldn’t shut. Leonard Voss, who owed money to everybody in the building, did somebody a kindness. He gave Ines Duarte his room.', cap: 'Saturday 13 April, 18:40' },
  { img: 'alder_desk', text: 'The night manager wrote it in his book. Nobody told the computer. So when a man rang down at twelve minutes past eight to ask where Miss Duarte was sleeping, he was told 314.', cap: '20:12', quote: ['Oskar Lund', 'Three people knew. I was one of them.'] },
  { img: 'alder_402', text: 'She’d worked out that Theo Rusk’s moves weren’t his own, and she’d told the arbiter. The arbiter told his father, out of kindness. It was a weekend for it.' },
  { img: 'alder_corridor', text: 'He helped Marisol Vega to pick up some towels. When she went to fetch clean ones, he took her card from its hook.', cap: '21:10, second floor' },
  { img: 'alder_hall', text: 'He waited until the game was well under way. Ines was at the board, in front of sixty people. Her room would be empty. It would take five minutes.', clip: ['hallcam', 'j2'], cap: '22:44 by the clock on the wall' },
  { img: 'alder_room', text: 'It was dark. He didn’t put the light on. He was feeling along the desk for a tablet when somebody sat up in the bed.', cap: '22:53', quote: ['Dr. Okonjo', 'Somebody who got as big a fright as he did.'] },
  { img: 'alder_hall', text: 'Downstairs, the clicks had stopped. Theo looked up, and saw an empty chair. He thought for eleven minutes, and then he played his own move. It was a bad one.', clip: ['hallcam', 'j3'], cap: '22:55 by the clock on the wall' },
  { img: 'alder_laundry', text: 'The card went down the chute. The cuff went under a tap. By twelve minutes past eleven he was back in his chair, and his son was a genius again.', clip: ['hallcam', 'j4'], cap: '23:12 by the clock on the wall' },
  { img: 'alder_bath', text: 'Ines won anyway. She went up to 402 at twenty to twelve, humming. Next door Celia Voss heard it, and thought that her husband was home.', cap: '23:40' },
  { img: 'alder_207', text: 'He told you himself to look at nine minutes to eleven. He’d forgotten about the small print. He’d never looked at the clock on the wall, because he’d never been the one playing.' },
];

export const epilogue = [
  { who: 'celia', text: 'She paid the kitchen staff’s wages out of her own pocket, and moved to the cottage in May. She’s translating a book about bees.' },
  { who: 'ines', text: 'She gave back the prize money, which didn’t exist, and asked for the board instead. She always checks the window first.' },
  { who: 'theo', text: 'He didn’t touch a chess piece for a year. Then he entered a small tournament in a church hall, and came ninth. He says that it was the best weekend of his life.' },
  { who: 'graham', text: 'He writes to Theo every week. He’s never once mentioned chess.' },
  { who: 'marisol', text: 'She has a new card, and a new hook, with a lock on it. Her daughter graduates in June.' },
  { who: 'dominic', text: 'He published the accounts, all 94 pages. Nobody read them. He’s sponsoring a darts league.' },
  { who: 'helene', text: 'She retired in the summer. She still sets the clock in the ballroom, when she’s passing.' },
  { who: 'oskar', text: 'He’s learning to use the computer. He’s doing it in fountain pen first.' },
];

export const missed = [
  { key: 'ev:thanks_note', text: 'A note on the bathroom mirror thanked Leonard Voss for the room.' },
  { key: 'ev:night_book', text: 'The night manager’s book was the only record of the change.' },
  { key: 'ev:switchboard', text: 'The call asking for Ines Duarte’s room came from 207.' },
  { key: 'ev:poster', text: 'The small print on the poster said that the broadcast was fifteen minutes late.' },
  { key: 'mk:graham_leaves', text: 'Graham Rusk leaves his chair at 22:44, by the clock on the wall.' },
  { key: 'mk:seat_empty', text: 'At 22:55 his chair was empty.' },
  { key: 'ev:gamelog', text: 'Theo’s game fell apart between 22:47 and 23:10.' },
  { key: 'ev:passcard', text: 'The stolen pass card was at the top of the laundry bin.' },
  { key: 'st:mari_towels', text: 'Graham Rusk had been beside the trolley just before the card disappeared.' },
  { key: 'st:helene_warned', text: 'The arbiter had warned him about the complaint.' },
  { key: 'ev:engine', text: 'He didn’t use his chess engine between 22:43 and 23:14.' },
  { key: 'ev:jumper_exam', text: 'Leonard Voss’s blood was in the seam of a washed cuff.' },
  { key: 'st:graham_slip', text: 'He called 314 “that girl’s room”. Only somebody who’d asked would have thought so.' },
];

export const briefing: Slide[] = [
  { img: 'alder_ext', cap: 'Ashgrove Road, Sunday 14 April, 08:40', text: 'Alder House Hotel. Sixty guests, a chess tournament, and a man who didn’t come down to breakfast.' },
];
