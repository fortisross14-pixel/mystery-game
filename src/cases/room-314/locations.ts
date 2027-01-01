import type { Location } from '../../engine/types';

/** One building. The room, its bathroom, the corridor and the front desk come first. The rest of the hotel has to be opened up. */
export const locations: Location[] = [
  { id: 'hq', name: 'Halden Central', short: 'The office', addr: 'Police headquarters, Mint Street', pos: [30, 46], kind: 'police', blurb: 'Your desk, and the lab two floors down.', views: [] },
  {
    id: 'alder', name: 'Alder House Hotel', short: 'Alder House', addr: 'Ashgrove Road', pos: [60, 26], kind: 'home', blurb: 'Forty-four rooms, one lift, and a chess tournament that should have finished today.',
    views: [
      { id: 'room', name: 'Room 314', img: 'alder_room', spots: [
        { id: 'bed', label: 'The bed', look: 'He was lying on his side with the covers pulled up. The pillow tells you the rest.' },
        { id: 'clock', label: 'Marker 1', look: 'An alarm clock, face down on the carpet. It isn’t ticking.', acts: [{ id: 'collect', label: 'Collect the clock', min: 10, text: 'It’s heavier than it looks. The hands have stopped at seven minutes to eleven. There’s blood on one of the bells.', eff: { ev: ['bedclock'] } }] },
        { id: 'dent', label: 'Mark on the wall', look: 'A fresh dent in the plaster, at about shoulder height.', acts: [{ id: 'exam', label: 'Examine the dent', min: 10, text: 'The same green enamel as the clock. It was swung twice, and the first swing missed. Whoever it was couldn’t see what they were doing.', eff: { ev: ['dent'] } }] },
        { id: 'case', label: 'Briefcase', look: 'Leonard Voss’s initials, and a good lock that he hadn’t locked.', acts: [{ id: 'open', label: 'Go through it', min: 15, text: 'Tournament papers, all in order, apart from one letter that’s been read until the folds have gone soft.', eff: { ev: ['accounts'], pe: ['dominic'] } }] },
        { id: 'jacket', label: 'Jacket on the chair', look: 'Tweed, size 46. There’s a bow tie in the top pocket.', acts: [{ id: 'pocket', label: 'Go through the pockets', min: 10, text: 'A bar bill, a pen, and a little paper sleeve for a key card, with one number crossed out and another written in.', eff: { ev: ['bar_bill', 'sleeve'], pe: ['dominic'] } }] },
        { id: 'stand', label: 'Bedside table', look: 'Water, and a book of other people’s best games. He’d got to page 40.' },
      ] },
      { id: 'bath', name: 'Bathroom', img: 'alder_bath', spots: [
        { id: 'mirror', label: 'Mirror', look: 'There’s a yellow note stuck inside the frame, at the height of somebody shorter than he was.', acts: [{ id: 'note', label: 'Read the note', min: 5, text: 'Green ink, and a smiling face with a rook’s hat on.', eff: { ev: ['thanks_note'], pe: ['ines'] } }] },
        { id: 'pills', label: 'Packet on the basin', look: 'Sleeping tablets, prescribed to L. Voss.', acts: [{ id: 'collect', label: 'Collect the packet', min: 5, text: 'One blister is empty. The leaflet says not to drive, or to drink.', eff: { ev: ['pills'] } }] },
        { id: 'basin', label: 'Basin', look: 'His razor and his toothbrush. It’s dry, and there’s no blood in it. Nobody washed their hands in here.' },
        { id: 'towel', label: 'Towel', look: 'Clean, and folded in thirds.' },
        { id: 'tub', label: 'Bath', look: 'Not used.' },
      ] },
      { id: 'corridor', name: 'Third-floor corridor', img: 'alder_corridor', spots: [
        { id: 'd314', label: 'Room 314', look: 'The lock isn’t damaged, and neither is the frame. It locks itself when it closes.' },
        { id: 'reader', label: 'Card reader', look: 'A small black box by the door. It lights up for the right card, and it remembers every one.', acts: [{ id: 'note', label: 'Note the lock’s number', min: 5, text: 'The maker keeps the log. Records can ask for it.', eff: { fl: ['reader'] } }] },
        { id: 'trolley', label: 'Linen trolley', look: 'Towels, sheets, and a hook for a pass card, with nothing on it.', acts: [{ id: 'exam', label: 'Look at the hook', min: 5, text: 'A label on it says MARISOL, in neat capitals, with a little sun.', eff: { fl: ['hook'], pe: ['marisol'] } }] },
        { id: 'chute', label: 'Linen chute', look: 'A steel flap. It’s a straight drop to the basement.', acts: [{ id: 'exam', label: 'Examine the flap', min: 10, text: 'There’s a brown smear under the handle, where somebody’s fingers went. You hear your own pen hit something soft, three floors down.', eff: { ev: ['chute_smear'], loc: ['laundry'] } }] },
        { id: 'stairs', label: 'Service stairs', look: 'They go down past the second floor, and come out beside the ballroom.', acts: [{ id: 'time', label: 'Walk it with a stopwatch', min: 15, text: 'Two minutes and ten seconds to the ballroom, without hurrying. Less to the second floor. You don’t pass the front desk, or anybody else.', eff: { ev: ['stairs'], loc: ['hall'] } }] },
      ] },
      { id: 'desk', name: 'Front desk', img: 'alder_desk', spots: [
        { id: 'pc', label: 'Computer', look: 'The list of who’s in which room.', acts: [{ id: 'read', label: 'Print the room list', min: 5, text: 'You read down it to 314, and then you read it again.', eff: { ev: ['roomlist'], pe: ['ines'] } }] },
        { id: 'book', label: 'Night book', look: 'The night manager’s own ledger, in fountain pen. The computer is for the day staff.', acts: [{ id: 'read', label: 'Read Saturday’s page', min: 10, text: 'He writes down everything, including the weather.', eff: { ev: ['night_book'], loc: ['r402'], pe: ['ines'] } }] },
        { id: 'pigeon', label: 'Pigeonholes', look: 'One for each room. There’s a folded slip in 314.', acts: [{ id: 'slip', label: 'Read the slip', min: 5, text: 'It’s from the day clerk, and it isn’t for Leonard Voss.', eff: { ev: ['slip'], pe: ['ines'] } }] },
        { id: 'poster', label: 'Poster', look: 'ALDER OPEN, CHESS, 12 TO 14 APRIL. BROADCAST LIVE. Each of those is true, apart from one.', acts: [{ id: 'small', label: 'Read the small print', min: 5, text: 'There’s an asterisk next to LIVE.', eff: { ev: ['poster'], loc: ['hall'] } }] },
        { id: 'cards', label: 'Blank key cards', look: 'Guest cards open one room each. Staff cards open all of them.' },
        { id: 'wclock', label: 'Clock', look: 'It agrees with your watch.' },
      ] },
    ],
  },
  {
    id: 'hall', name: 'The ballroom', addr: 'Alder House, ground floor', pos: [71, 20], kind: 'home', blurb: 'Two days of silence, and now a different kind of it.',
    views: [{ id: 'hall', name: 'The playing hall', img: 'alder_hall', spots: [
      { id: 'board1', label: 'Board one', look: 'Last night’s last position. Nobody has liked to touch it.', acts: [{ id: 'record', label: 'Take the game record', min: 10, text: 'These boards time every move. You don’t have to understand the chess. You only have to read the right-hand column.', eff: { ev: ['gamelog'], pe: ['theo', 'ines', 'helene'] } }] },
      { id: 'seats', label: 'Three armchairs', look: 'RESERVED FOR FAMILIES. They’re the only seats in the room with a clear view of board one.', acts: [{ id: 'exam', label: 'Look down the sides', min: 15, text: 'Forty pence, a boiled sweet, and, in the one nearest the door, a button about the size of a coat button, with a wire on it.', eff: { ev: ['button'], pe: ['graham'] } }] },
      { id: 'bcam', label: 'Broadcast camera', look: 'It points at board one, and it can see the back wall, the chairs and the door.', acts: [{ id: 'take', label: 'Take a copy of Saturday', min: 10, text: 'The recording is of what went out to the public, with the public’s clock in the corner.', eff: { cctv: ['hallcam'] } }] },
      { id: 'wclock', label: 'Clock on the wall', look: 'Big enough to read from the far end of the room. Players look at it, so the arbiter sets it herself, every morning.' },
      { id: 'arbiter', label: 'Arbiter’s desk', look: 'Results, in pencil, and a very sharp pencil.' },
      { id: 'banner', label: 'Banner', look: 'ALDER OPEN 2024. He’d ordered one for 2025 as well.' },
    ] }],
  },
  {
    id: 'r402', name: 'Room 402', addr: 'Alder House, fourth floor', pos: [66, 34], kind: 'home', blurb: 'The best room in the hotel. Until Saturday evening it was Leonard Voss’s.',
    views: [{ id: 'room', name: 'Room 402', img: 'alder_402', spots: [
      { id: 'notes', label: 'Board and notes', look: 'A position, a pile of paper, and a tablet underneath it.', acts: [{ id: 'tablet', label: 'Ask to see the tablet', min: 15, text: 'Ines Duarte turns it round for you. “I was going to show this to somebody this morning,” she says.', eff: { ev: ['tablet'], pe: ['theo', 'helene'] } }] },
      { id: 'cardholder', label: 'Card on the wall', look: '402. The housekeeping card under it still says MR VOSS.', acts: [{ id: 'note', label: 'Note it', min: 5, text: 'Nobody had told housekeeping, either.', eff: { ev: ['roomcard'] } }] },
      { id: 'bed', label: 'The bed', look: 'Made, by somebody who doesn’t expect other people to do it.' },
      { id: 'case', label: 'Suitcase', look: 'Packed. She’s been asked not to leave.' },
    ] }],
  },
  {
    id: 'laundry', name: 'The laundry', addr: 'Alder House, basement', pos: [52, 18], kind: 'work', blurb: 'Hot, white and loud. Everything in the hotel ends up here.',
    views: [{ id: 'laundry', name: 'The laundry', img: 'alder_laundry', spots: [
      { id: 'bin', label: 'Under the chute', look: 'Saturday’s linen, in a blue canvas bin. It’ll be washed at six tonight.', looks: [{ cond: 't>=D1 18:00', text: 'Empty. Saturday’s wash went in at six.' }], acts: [{ id: 'search', label: 'Go through the bin', min: 20, cond: 't<D1 18:00', text: 'Sheets, towels, more sheets. Right at the top of the heap, a plastic card. M. VEGA.', eff: { ev: ['passcard'], pe: ['marisol'] } }] },
      { id: 'machines', label: 'Washing machines', look: 'Three, and they’re never all off.', acts: [{ id: 'filter', label: 'Empty the filter', min: 15, cond: ['t>=D1 18:00', { not: 'ev:passcard' }], text: 'A button, a hairgrip, and a pass card that’s been through a boil wash. M. VEGA. It won’t tell the lab anything now.', eff: { ev: ['passcard'], fl: ['washed'], pe: ['marisol'] } }] },
      { id: 'sheet', label: 'Clipboard', look: 'Names and times, in and out.', acts: [{ id: 'take', label: 'Take Saturday’s sheet', min: 5, text: 'They all sign it. The porter countersigns when they leave by the back door.', eff: { ev: ['clocksheet'], pe: ['marisol'] } }] },
      { id: 'chute', label: 'The chute', look: 'It comes down from every floor. Anything dropped last ends up on top.' },
      { id: 'folding', label: 'Folding table', look: 'Six sheets, with corners you could cut yourself on.' },
    ] }],
  },
  {
    id: 'r207', name: 'Room 207', addr: 'Alder House, second floor', pos: [75, 31], kind: 'home', blurb: 'Two single beds: a father and a son.', entry: { cond: { any: ['fl:warrant_graham', 'fl:theo_let'] }, text: '“It’s not convenient,” says Graham Rusk, through four inches of door. You’ll need a warrant, or somebody else who sleeps here.' },
    views: [{ id: 'room', name: 'Room 207', img: 'alder_207', spots: [
      { id: 'jumper', label: 'Jumper on the chair', look: 'Navy, with a zip at the neck. One cuff is darker than the other.', acts: [{ id: 'seize', label: 'Seize it', min: 10, text: 'The left cuff is still damp. It’s been washed in a basin, with hotel soap, and nothing else has.', eff: { ev: ['jumper'] } }] },
      { id: 'case', label: 'Small black case', look: 'The sort that earphones come in.', acts: [{ id: 'open', label: 'Open it', min: 5, text: 'One earpiece, flesh-coloured, no bigger than a pea. There’s foam cut to hold a second thing, a flat round one, and that space is empty.', eff: { ev: ['earpiece'] } }] },
      { id: 'laptop', label: 'Laptop', look: 'It’s running a chess engine. It’s been running one all weekend.', acts: [{ id: 'read', label: 'Look at what’s open', min: 15, text: 'Board one, move by move, right up to 22:43 on Saturday. Then nothing until 23:14.', eff: { ev: ['engine'] } }] },
      { id: 'photos', label: 'Pictures over the desk', look: 'Theo at six, at nine, at twelve. In each of them he’s holding a cup, and looking at whoever’s holding the camera.' },
      { id: 'bedA', label: 'The made bed', look: 'Graham’s. You could bounce a coin off it.' },
      { id: 'bedB', label: 'The unmade bed', look: 'Theo’s. He doesn’t look as if he slept in it so much as fought it.' },
    ] }],
  },
];
export const roads: [string, string, number][] = [
  ['hq', 'alder', 15], ['alder', 'hall', 2], ['alder', 'r402', 3], ['alder', 'laundry', 3], ['alder', 'r207', 2], ['hall', 'r207', 2],
];
