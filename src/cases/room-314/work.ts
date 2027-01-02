import type { Call, Footage, GameEvent, Hint, Insight, Lead, Request, Warrant } from '../../engine/types';

export const requests: Request[] = [
  { id: 'r314_autopsy', dept: 'lab', name: 'Post-mortem', hours: 4, blurb: 'When he died, and how.', eff: { ev: ['autopsy'] }, done: 'Dr. Okonjo has finished. She thinks that two people got a fright.' },
  { id: 'clock_exam', dept: 'lab', name: 'Examination: the bedside clock', hours: 4, cond: 'ev:bedclock', about: ['ev:bedclock'], blurb: 'Whose blood, and what else is on it.', eff: { ev: ['clock_exam'] }, done: 'There’s wool caught in the key.' },
  { id: 'card_exam', dept: 'lab', name: 'Examination: the pass card', hours: 4, cond: ['ev:passcard', { not: 'fl:washed' }], about: ['ev:passcard'], blurb: 'Who’s had it in their hand?', eff: { ev: ['card_exam'] }, done: 'It went into 314, and it came out with blood on it.' },
  { id: 'jumper_exam', dept: 'lab', name: 'Examination: the navy jumper', hours: 4, cond: 'ev:jumper', about: ['ev:jumper'], blurb: 'The cuff, and the wool.', eff: { ev: ['jumper_exam'] }, done: 'He washed the cuff. He didn’t think about the seam.' },
  { id: 'ear_exam', dept: 'lab', name: 'Examination: the button with a wire', hours: 3, cond: { any: ['ev:button', 'ev:earpiece'] }, about: ['ev:button', 'ev:earpiece'], blurb: 'What does it do, and how far away?', eff: { ev: ['ear_exam'] }, done: 'The lab boys have been clicking at each other all afternoon.' },

  { id: 'doorlog', dept: 'records', name: 'The lock on 314', hours: 2, blurb: 'The maker keeps a log of every card.', eff: { ev: ['doorlog'], pe: ['marisol'] }, done: 'Two cards opened it that night. His was one of them.' },
  { id: 'switchboard', dept: 'records', name: 'The hotel’s switchboard', hours: 2, blurb: 'Who rang whom on Saturday evening.', eff: { ev: ['switchboard'] }, done: 'Five calls. One of them is interesting, and another is rather sad.' },
  { id: 'hallfilm', dept: 'records', name: 'Saturday’s broadcast', hours: 1, cond: { any: ['loc:hall', 'pe:graham', 'pe:helene'] }, blurb: 'The film of board one.', eff: { cctv: ['hallcam'] }, done: 'The Federation has sent the whole evening. It’s with your recordings.' },
  { id: 'prize_bank', dept: 'records', name: 'The prize fund', hours: 3, cond: { any: ['ev:accounts', 'pe:dominic'] }, blurb: 'Where did forty thousand pounds go?', eff: { ev: ['prize_bank'] }, done: 'It went on dinners, mostly.' },
  { id: 'rating', dept: 'records', name: 'Theo Rusk’s results', hours: 2, cond: 'pe:theo', blurb: 'Eight years of them.', eff: { ev: ['rating'] }, done: 'I don’t know a thing about chess, and even I can see it.' },

  { id: 'bg_marisol', dept: 'assistant', name: 'Background: Marisol Vega', hours: 2, cond: 'pe:marisol', blurb: 'The housekeeper.', eff: { ev: ['bg_marisol'] }, done: 'I found the bus driver. She gave him a biscuit.' },
  { id: 'bg_celia', dept: 'assistant', name: 'Background: Celia Voss', hours: 2, blurb: 'The wife.', eff: { ev: ['bg_celia'] }, done: 'There’s a cottage. He didn’t know about it.' },
  { id: 'bg_dominic', dept: 'assistant', name: 'Dominic Fane’s movements', hours: 2, cond: 'pe:dominic', blurb: 'He says that he drove home at ten.', eff: { ev: ['copier'] }, done: 'He didn’t. He was photocopying. I’ve never been so bored by an alibi.' },
  { id: 'bg_graham', dept: 'assistant', name: 'Background: Graham Rusk', hours: 2, cond: 'pe:graham', blurb: 'The father.', eff: { ev: ['bg_graham'] }, done: 'He’s put everything that he’s got on that boy.' },
];

export const calls: Call[] = [
  { id: 'nightline', name: 'Hart & Lowe, solicitors', min: 15, cond: { any: ['ev:switchboard', 'st:celia_leaving'] }, lines: [['you', 'Somebody rang you from Alder House at 22:48 on Saturday.'], ['them', 'Our night line. Yes, she talked until six minutes past eleven. She wanted to know how to leave somebody kindly. I told her that we mostly do the other kind.']], eff: { ev: ['solicitor'] } },
  { id: 'fed', name: 'The Chess Federation', min: 15, cond: { any: ['ev:poster', 'st:helene_delay', 'ev:tablet', 'st:ines_knew', 'st:helene_told'] }, lines: [['you', 'Why is the broadcast late?'], ['them', 'Fifteen minutes. It’s our rule. Somebody at home with a computer can’t help a player if the pictures arrive too late. So they’d have to be in the hall, you see. And then somebody would notice them.']], eff: { ev: ['federation'] } },
];

const sg = (id: string, at: string, frames: number, step: number, marks: [string, number, number][] = [], label?: string) => ({ id, at, frames, step, label, marks: marks.map(([id, from, to]) => ({ id, from, to })) });
export const footage: Footage[] = [
  { id: 'hallcam', name: 'Broadcast camera, the ballroom', place: 'Board one', loc: 'hall', min: 20, note: 'As it went out to the public on Saturday, with the time of the broadcast in the corner.', cols: 4, w: 960, h: 540, segs: [
    sg('j1', 'D0 22:51:10', 6, 2, [['graham_seat', 0, 5]]), sg('j2', 'D0 22:59:06', 10, 2, [['graham_leaves', 3, 7]]), sg('j3', 'D0 23:10:20', 8, 2, [['seat_empty', 0, 7], ['theo_alone', 0, 7]]), sg('j4', 'D0 23:27:02', 10, 2, [['graham_back', 2, 9]])] },
];

export const events: GameEvent[] = [
  { id: 'e_oskar', at: 'D1 10:20', cond: { not: 'pe:oskar' }, title: 'The night manager', text: 'Oskar Lund. He should have gone home two hours ago. He’s still on the front desk, in his waistcoat, in case you need him.', eff: { pe: ['oskar'] } },
  { id: 'e_hall', at: 'D1 09:50', cond: { not: 'loc:hall' }, title: 'The ballroom', text: 'They’re packing up the chess. I’ve told them to stop. There was a game going on in there until nearly midnight, with a camera on it, if you want to see who was where.', eff: { loc: ['hall'], pe: ['helene'] } },
  { id: 'e_dom', at: 'D1 10:00', title: 'The sponsor', text: 'Dominic Fane’s just driven up in something very low. He’s in the lounge. The barman says that he and Mr Voss had words last night.', eff: { pe: ['dominic'] } },
  { id: 'e_laundry', at: 'D1 11:00', cond: { not: 'loc:laundry' }, title: 'The basement', text: 'The rest of the housekeepers have come in. Marisol Vega had the third floor last night. She’s down in the laundry, and she’s been crying.', eff: { loc: ['laundry'], pe: ['marisol'] } },
  { id: 'e_wash', at: 'D1 16:00', cond: { not: 'ev:passcard' }, title: 'Saturday’s linen', text: 'They’re asking if they can do the washing. Everything from Saturday goes in at six, unless you tell them otherwise.' },
  { id: 'e_families', cond: ['loc:hall', { not: 'pe:graham' }], title: 'The front row', text: 'Three people sat at the back all night, right behind the players. One of them’s the father of the lad who lost. Graham Rusk. He’s still there.', eff: { pe: ['graham'] } },
  { id: 'e_last', at: 'D2 08:05', title: 'Monday', text: 'The hotel says that it can keep them all until tonight, and then there’s a dental conference. Findings are due at seven.' },
  { id: 'e_theo', at: 'D2 09:00', cond: { not: 'st:theo_moves' }, title: 'The lad', text: 'Theo Rusk’s sitting on the stairs by himself. He asked me whether you can get into trouble for something that somebody else did. I said that it depends.', eff: { pe: ['theo'] } },
  { id: 'e_slip', cond: { any: ['ev:slip', 'st:oskar_rang'] }, title: 'Young Ben', text: 'I had a word with the day clerk. It was an inside call, he says. So the switchboard ought to know which room.' },
];

export const leads: Lead[] = [
  { id: 'l_room', cond: 'ev:report', until: { any: ['st:ines_swap', 'ev:night_book', 'st:oskar_swap', 'ev:thanks_note'] }, text: 'His wife says 402. He was found in 314. Why?' },
  { id: 'l_lock', cond: 'ev:report', until: 'ev:doorlog', text: 'The door wasn’t forced. Who had a card?' },
  { id: 'l_card', cond: 'ev:doorlog', until: { any: ['st:mari_lost', 'ev:card_exam'] }, text: 'Marisol Vega’s card opened 314 at 22:51. Where was it, and where was she?' },
  { id: 'l_money', cond: 'ev:accounts', until: { any: ['ev:copier', 'st:dom_office'] }, text: 'Where was Dominic Fane after the argument?' },
  { id: 'l_celia', cond: 'st:celia_slept', until: { any: ['st:celia_leaving', 'ev:solicitor'] }, text: 'Is Celia Voss telling you everything about Saturday night?' },
  { id: 'l_heard', cond: 'st:celia_heard', until: { any: ['st:ines_swap', 'ev:night_book'] }, text: 'Who did Celia hear in 402 at twenty to twelve?' },
  { id: 'l_asked', cond: { any: ['ev:slip', 'st:oskar_rang'] }, until: 'ev:switchboard', text: 'Who asked for Ines Duarte’s room number?' },
  { id: 'l_proof', cond: { any: ['st:ines_knew', 'st:helene_told'] }, until: 'ev:tablet', text: 'What’s on Ines Duarte’s tablet?' },
  { id: 'l_game', cond: 'ev:gamelog', until: 'st:theo_moves', text: 'What happened to Theo Rusk between 22:47 and 23:10?' },
  { id: 'l_chair', cond: 'st:graham_chair', until: { any: ['mk:graham_leaves', 'mk:seat_empty', 'st:theo_empty'] }, text: 'Does the broadcast really show what Graham Rusk says it does?' },
];

export const hints: Hint[] = [
  { id: 'h1', cond: 'ev:report', until: { any: ['st:ines_swap', 'ev:night_book', 'ev:thanks_note', 'st:oskar_swap'] }, l2: 'Which room was he supposed to be in? Three things around you already disagree about that.', l3: 'The computer, the night manager’s book and the bathroom mirror. Two of them are right.' },
  { id: 'h2', cond: 'ev:doorlog', until: 'st:mari_lost', l2: 'A card and the person whose name is on it aren’t the same thing.', l3: 'The staff sheet says that Marisol had gone home. Be gentle with her, and ask where the card was.' },
  { id: 'h3', cond: 'cctv:hallcam', until: { any: ['mk:graham_leaves', 'mk:seat_empty'] }, l2: 'Watch the back of the picture, not the front.', l3: 'There are three armchairs along the back wall. Count the people in them, in each part of the recording.' },
  { id: 'h4', cond: { any: ['mk:graham_leaves', 'st:graham_chair'] }, until: { any: ['ev:poster', 'st:helene_delay', 'ev:federation'] }, l2: 'There are two clocks in that recording.', l3: 'The clock in the corner and the clock on the ballroom wall are fifteen minutes apart. Find out which of them is right. The poster in the lobby is a good start.' },
  { id: 'h5', cond: { any: ['st:ines_swap', 'ev:night_book'] }, until: 'ev:switchboard', l2: 'Only three people knew that they’d changed rooms. Who else went looking for Ines?', l3: 'Somebody rang the front desk to ask for her room. Ask Records for the switchboard log.' },
  { id: 'h6', cond: 'ev:gamelog', until: 'st:theo_moves', l2: 'The game record, and the person who played those moves.', l3: 'Show Theo the game record. He’s easier to talk to without his father.' },
  { id: 'h7', cond: { any: ['ev:chute_smear', 'loc:laundry'] }, until: 'ev:passcard', l2: 'What goes down the chute lands in the basement.', l3: 'Search the bin under the chute before the wash goes in, at six on Sunday evening.' },
  { id: 'h8', cond: { any: ['st:theo_moves', 'ev:switchboard'] }, until: 'loc:r207', l2: 'You’ll want to see the inside of 207.', l3: 'You need a warrant for Graham Rusk, or permission from the other person who sleeps there. Ask Theo about his father, and be kind about it.' },
];

export const insights: Insight[] = [
  { id: 'target', link: [['ev:slip', 'ev:night_book'], ['ev:roomlist', 'ev:night_book'], ['ev:roomlist', 'ev:thanks_note'], ['ev:slip', 'ev:thanks_note'], ['st:oskar_rang', 'st:oskar_swap'], ['ev:slip', 'st:ines_swap'], ['ev:roomlist', 'st:ines_swap'], ['ev:slip', 'ev:sleeve']], text: 'Anybody who asked was told that Ines Duarte was in 314. Nobody was ever told that Leonard Voss was. You’ve been asking who wanted him dead. Perhaps nobody did.', eff: { fl: ['target'], pe: ['ines'], loc: ['r402'] } },
  { id: 'delay', link: [['ev:poster', 'mk:graham_seat'], ['ev:poster', 'mk:graham_leaves'], ['st:helene_delay', 'mk:graham_seat'], ['st:helene_delay', 'mk:graham_leaves'], ['ev:poster', 'st:graham_chair'], ['st:helene_delay', 'st:graham_chair'], ['ev:federation', 'st:graham_chair'], ['ev:federation', 'mk:graham_leaves']], text: 'The public’s clock says 22:59 when he gets up. The one on the wall says 22:44. At nine minutes to eleven, by any clock that matters, that chair was empty.', eff: { fl: ['delay'] } },
  { id: 'silence', link: [['ev:gamelog', 'mk:seat_empty'], ['ev:gamelog', 'ev:button'], ['ev:gamelog', 'mk:graham_leaves'], ['ev:gamelog', 'ev:tablet'], ['ev:gamelog', 'ev:engine']], text: 'Theo plays like a machine when his father is in the room. When he isn’t, he plays like Theo.', eff: { fl: ['silence'], pe: ['theo', 'graham'] } },
];

export const warrants: Warrant[] = [
  { who: 'graham', need: 5, loc: 'r207', grounds: { 'mk:graham_leaves': 2, 'mk:seat_empty': 2, 'mk:graham_back': 1, 'st:helene_delay': 1, 'ev:poster': 1, 'ev:federation': 1, 'ev:switchboard': 2, 'ev:slip': 1, 'st:oskar_rang': 1, 'ev:gamelog': 1, 'ev:button': 1, 'ev:ear_exam': 2, 'ev:tablet': 1, 'st:ines_knew': 1, 'st:helene_warned': 2, 'st:theo_moves': 2, 'st:theo_empty': 2, 'st:mari_towels': 1, 'st:mari_lost': 1, 'ev:card_exam': 1, 'ev:clock_exam': 1, 'ev:bg_graham': 1, 'ev:rating': 1, 'st:graham_slip': 1, 'st:ines_empty': 1, 'ev:stairs': 1 },
    granted: '“You’re telling me that a man is dead because of a window. Go on, then. Before I think about it too hard.” Search warrant granted for room 207.', refused: '“He was on a broadcast, Detective. People in Norway were watching him. Either he wasn’t where I can see him, or you’ve got the wrong man. Show me which.”', eff: { loc: ['r207'] } },
  { who: 'marisol', need: 99, grounds: {}, granted: '', refused: '“Her card did it. I can’t put a card in prison. Where was she?”' },
  { who: 'dominic', need: 99, grounds: {}, granted: '', refused: '“If I issued a warrant every time that man had an argument, I’d never go home.”' },
  { who: 'celia', need: 99, grounds: {}, granted: '', refused: '“She didn’t cry. That isn’t evidence. I didn’t cry at my wedding.”' },
];

/** The last one that applies is the one she gives. */
export const opinions = [
  { cond: 'ev:report', text: 'A locked room, in a hotel. That only means that somebody had a card.' },
  { cond: 'st:celia_slept', text: 'She didn’t cry. I’m not saying anything. I’m only saying that she didn’t cry.' },
  { cond: ['ev:accounts', { not: { any: ['ev:copier', 'st:dom_office'] } }], text: 'Forty thousand pounds, and a deadline. I’d be having a word with that Mr Fane.' },
  { cond: ['ev:doorlog', { not: { any: ['st:mari_lost', 'ev:clocksheet', 'ev:bg_marisol'] } }], text: 'It’s her card, in black and white. Cleaners go in, they find a wallet, somebody wakes up. It’s a shame. I liked her.' },
  { cond: { any: ['st:mari_lost', 'ev:bg_marisol'] }, text: 'All right, she was on a bus. So who’d want to get into Leonard Voss’s room?' },
  { cond: { any: ['fl:target', 'fl:ines_target', 'ev:switchboard'] }, text: 'The wrong room. Oh, that’s horrible. He only wanted her to have a good night’s sleep.' },
  { cond: { any: ['mk:graham_leaves', 'mk:seat_empty'] }, text: 'Everybody was watching the chess. Nobody was watching the man who was watching the chess.' },
  { cond: 'ev:jumper_exam', text: 'I’ve got the boy in the kitchen with the cook. He’s had some toast. He hasn’t asked about his dad.' },
];
