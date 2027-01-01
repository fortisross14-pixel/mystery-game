import type { Outcome, Slide } from '../../engine/types';
/** SPOILERS. */
export const outcomes: Outcome[] = [
  { id: 'full', title: 'Convicted of murder', head: 'CHESS PARTNER GUILTY OF POISONING', sub: 'Friend of eleven years bought mole bait the day before', text: 'The jury watched a man in a red scarf buy a tin of mole bait, and then they looked at the man in the dock. He’d left the scarf at home. Hugh Pellow was sentenced to life.' },
  { id: 'lesser', title: 'Convicted, with doubts', head: 'PELLOW GUILTY, BY TEN TO TWO', sub: 'Judge: “Not the tidiest of cases”', text: 'The jury took three days. Hugh Pellow went to prison, and his lawyer went straight to the appeal court. There were gaps, and everybody knew it.' },
  { id: 'insufficient', title: 'The right name, not enough proof', head: 'NO CONVICTION IN PORT POISONING', sub: 'Jury out for twenty minutes', text: 'You were right about Hugh Pellow. But you had to prove it, and there were too many gaps. He goes to the Society on Thursdays. They’ve made him secretary.' },
  { id: 'returned', title: 'Returned for further investigation', head: 'FARROW FILE SENT BACK', sub: 'Inquiry “continuing”', text: 'The prosecutor wants more.' },
  { id: 'unresolved', title: 'Unresolved', head: 'POISONED PORT: NO ARREST', sub: 'New team takes over', text: 'You handed it on. The port had been poured away by the time that anybody asked for it.' },
  { id: 'incorrect', title: 'The wrong person', head: 'NEPHEW CLEARED', sub: 'Bus camera shows him at the wheel', text: 'He’d been driving a bus, and forty passengers and a camera could say so. Nobody was ever charged with it again.' },
  { id: 'wrongful', title: 'A wrongful conviction', head: 'NEPHEW JAILED FOR POISONING', sub: 'Neil Farrow, 34, “needed the money”', text: 'He had a key, a debt and a row. Nobody asked the bus company where he was. The camera on the number 7 wiped itself a week later.' },
];
export const resolution: Slide[] = [
  { img: 'farrow_room', text: 'Edwin Farrow had two friends in the world. One was his nephew. The other came on Tuesdays.', cap: '9 Mulberry Lane' },
  { img: 'ev/q_album', text: 'In March, Hugh Pellow sold him a stamp for £3,200. It was a forgery, and Hugh knew. He’d done it before, to people who didn’t look so closely.' },
  { img: 'farrow_room', text: 'Edwin gave him until Wednesday. He thought that he was being kind.', cap: 'Sunday' },
  { img: 'garrity_shop', text: 'A man with a flat on the third floor bought a tin of mole bait. He paid cash, so that nobody would remember him. Nobody did, apart from the camera.', clip: ['garcam', 'g2'], cap: 'Monday, 11:20' },
  { img: 'farrow_kitchen', text: 'The port came on Tuesday afternoon, just in time. Neil had been and gone by then. He never saw that bottle.', cap: 'Tuesday, 15:40' },
  { img: 'farrow_table', text: 'Hugh poured, as he always did. He left his own glass full. Edwin noticed that he was playing badly, and wrote it down.', cap: 'Tuesday, 20:10', quote: ['Edwin Farrow’s score book', 'He’s not himself.'] },
  { img: 'farrow_room', text: 'He took his scarf from the coat stand, and a receipt fell on the floor. Edwin won the game. He was still sitting in front of it in the morning.', cap: 'Tuesday, 21:15' },
];
export const epilogue = [
  { who: 'neil', text: 'He kept the house. He’s learning to play chess, badly, against the book.' },
  { who: 'hugh', text: 'The blue fivepenny was the third. The Society has found eleven.' },
  { who: 'norah', text: 'She keeps the mole bait behind the counter now, and she looks at faces.' },
];
export const missed = [
  { key: 'ev:receipt', text: 'There was a receipt for mole bait on the floor, under the coat stand.' },
  { key: 'mk:g_buyer', text: 'The shop’s camera showed who bought it: a flat cap, a long red scarf and a stick.' },
  { key: 'ev:chess_photo', text: 'Hugh Pellow was wearing all three in the photograph on the mantelpiece.' },
  { key: 'ev:bottle_note', text: 'The port was only delivered at 15:40 on Tuesday. Nobody who left before then could have poisoned it.' },
  { key: 'ev:depot_log', text: 'Neil Farrow was driving a bus from 13:55 to 22:31.' },
  { key: 'ev:society', text: 'The Stamp Society knew who’d sold Edwin Farrow the forgery.' },
  { key: 'ev:full_glass', text: 'One glass had been poured and never touched.' },
];
export const briefing: Slide[] = [
  { img: 'farrow_room', cap: 'Mulberry Lane, Wednesday 7 February, 08:00', text: 'A retired stamp dealer, dead in his armchair. The doors were locked, and there isn’t a mark on him.' },
];
