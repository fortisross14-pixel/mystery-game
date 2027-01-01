import type { Location } from '../../engine/types';
/** Two rooms and a shop. */
export const locations: Location[] = [
  { id: 'hq', name: 'Halden Central', short: 'The office', addr: 'Police headquarters, Mint Street', pos: [30, 46], kind: 'police', blurb: 'Your desk, and the lab two floors down.', views: [] },
  { id: 'farrow', name: '9 Mulberry Lane', short: 'The Farrow house', addr: 'Abbeyside', pos: [62, 34], kind: 'home', blurb: 'A narrow house with a great many books in it.', views: [
    { id: 'sitting', name: 'Sitting room', img: 'farrow_room', spots: [
      { id: 'game', label: 'The chess table', look: 'A game, a decanter and two glasses. Look closer.' },
      { id: 'chair', label: 'Edwin Farrow’s chair', look: 'This is where he was found. The cushion still has the shape of him.' },
      { id: 'chair2', label: 'The other chair', look: 'Somebody sat here on Tuesday evening. It’s been pushed back neatly.' },
      { id: 'letter', label: 'Papers on the desk', look: 'A letter that stops in the middle of a sentence.', acts: [{ id: 'read', label: 'Read the letter', min: 10, text: 'The pen’s still lying across it. He hadn’t made up his mind how to finish.', eff: { ev: ['letter'] } }] },
      { id: 'album', label: 'Album', look: 'Stamps, in careful rows.', acts: [{ id: 'look', label: 'Look through the album', min: 10, text: 'Everything’s in its place, apart from one. There’s a pencil note under the gap.', eff: { ev: ['album'], pe: ['hugh'] } }] },
      { id: 'photo', label: 'Photograph', look: 'Two men in a park.', acts: [{ id: 'take', label: 'Take the photograph', min: 5, text: 'There’s writing on the back.', eff: { ev: ['chess_photo'], pe: ['hugh'] } }] },
      { id: 'coats', label: 'Coat stand', look: 'His good coat. There’s a scrap of paper on the floor underneath.', acts: [{ id: 'pick', label: 'Pick up the paper', min: 5, text: 'A receipt from a shop ten minutes away. You read what it’s for, and then you look at the decanter.', eff: { ev: ['receipt'], loc: ['shop'], pe: ['norah'] } }] },
      { id: 'clock', label: 'Clock', look: 'Right to the minute. He wound it every night, until last night.' },
    ] },
    { id: 'game', name: 'The chess table', img: 'farrow_table', spots: [
      { id: 'dec', label: 'Decanter', look: 'Port. It smells of port, and very slightly of something else.', acts: [{ id: 'collect', label: 'Collect the decanter', min: 10, text: 'You put the stopper in and bag it. The lab will want the glasses too.', eff: { ev: ['decanter'] } }] },
      { id: 'gA', label: 'Glass on the left', look: 'Edwin Farrow’s side. It’s empty.', acts: [{ id: 'collect', label: 'Collect the glass', min: 5, text: 'There are two or three drops left. That’s plenty.', eff: { ev: ['edwin_glass'] } }] },
      { id: 'gB', label: 'Glass on the right', look: 'The visitor’s side. It’s full.', acts: [{ id: 'collect', label: 'Collect the glass', min: 5, text: 'He sat in front of it for an hour and three-quarters, and didn’t touch it.', eff: { ev: ['full_glass'] } }] },
      { id: 'book', label: 'Score book', look: 'A small green notebook, full of chess games.', acts: [{ id: 'read', label: 'Read the last page', min: 5, text: 'He wrote down the moves, and now and then what he thought of them.', eff: { ev: ['scorebook'], pe: ['hugh'] } }] },
      { id: 'board', label: 'The game', look: 'White is winning by a mile. Black has thrown it away.' },
    ] },
    { id: 'kitchen', name: 'Kitchen', img: 'farrow_kitchen', spots: [
      { id: 'bottle', label: 'Bottle by the sink', look: 'Port. It’s empty, and it’s been poured off properly.' },
      { id: 'box', label: 'Box on the table', look: 'From a wine merchant. There’s a note with it.', acts: [{ id: 'read', label: 'Read the delivery note', min: 5, text: 'You check it against the bottle by the sink. It’s the same one. You take both.', eff: { ev: ['bottle_note'] } }] },
      { id: 'bin', label: 'Bin', look: 'Packing straw, and a letter torn in half.', acts: [{ id: 'search', label: 'Put the letter together', min: 10, text: 'It only takes two pieces.', eff: { ev: ['iou'], pe: ['neil'] } }] },
      { id: 'calendar', label: 'Calendar', look: 'He wrote everything down.', acts: [{ id: 'read', label: 'Read this week', min: 5, text: 'Monday, Tuesday and Wednesday. Two names.', eff: { ev: ['calendar_q'], pe: ['hugh', 'neil'] } }] },
      { id: 'sink', label: 'Sink', look: 'One plate, one fork, one cup. All washed up.' },
    ] },
  ] },
  { id: 'shop', name: 'Garrity Hardware', addr: 'Fuller Street, Abbeyside', pos: [70, 52], kind: 'shop', blurb: 'String, nails, paint, and everything else.', views: [
    { id: 'shop', name: 'The shop', img: 'garrity_shop', spots: [
      { id: 'shelf', label: 'Shelf marked MOLES', look: 'One tin left, and a clean ring in the dust beside it. “Used in gardens,” says the label. “Fatal if swallowed.”', acts: [{ id: 'take', label: 'Take the tin for the lab', min: 5, text: 'They’ll want something to compare.', eff: { ev: ['tin'] } }] },
      { id: 'cam', label: 'Camera', look: 'A little camera over the door, with a red light on it.', acts: [{ id: 'note', label: 'Check that it works', min: 5, text: 'It does, and it keeps a week. You can ask Records for Monday’s recording.', eff: { fl: ['shopcam'] } }] },
      { id: 'till', label: 'Till', look: 'It prints the time and the price, and nothing else.' },
      { id: 'pad', label: 'Order book', look: 'Paint, mostly. Nobody orders mole bait.' },
    ] },
  ] },
];
export const roads: [string, string, number][] = [['hq', 'farrow', 20], ['farrow', 'shop', 10], ['hq', 'shop', 20]];
