import type { Location } from '../../engine/types';

/** The restaurant first: three rooms, and a wall worth a closer look. Everywhere else has to be found. */
export const locations: Location[] = [
  { id: 'hq', name: 'Halden Central', short: 'The office', addr: 'Police headquarters, Mint Street', pos: [30, 46], kind: 'police', blurb: 'Your desk, and the lab two floors down.', views: [] },
  {
    id: 'orsino', name: 'Orsino’s', addr: 'Shore Street', pos: [15, 60], kind: 'shop', sound: 'bar', blurb: 'Nine tables and a kitchen. It’s shut today, and nobody has known what to do with the bread.',
    views: [
      { id: 'dining', name: 'Dining room', img: 'orsino_dining', spots: [
        { id: 'table', label: 'Table six', look: 'Two places, nothing cleared. His plate is finished. Hers has hardly been touched.', acts: [{ id: 'exam', label: 'Examine the table', min: 15, text: 'Two glasses, one of them full. Her napkin is on the floor. There’s no sign of a quarrel, only of somebody who stopped eating halfway through.', eff: { ev: ['table_six'], pe: ['paul'] } }] },
        { id: 'wall', label: 'Photographs', look: 'Four years of the Orsi family, in gilt frames. (Move in for a closer look.)' },
        { id: 'chair', label: 'Her chair', look: 'Pushed back against the panelling. She could see the whole wall of photographs from here.' },
        { id: 'book', label: 'Front desk', look: 'The reservations book, and a small black box with a green light on it.', acts: [
          { id: 'read', label: 'Read last night’s page', min: 10, text: 'Seven tables, and who was working.', eff: { ev: ['book'], pe: ['paul', 'sadie'] } },
          { id: 'rec', label: 'Take the camera recorder', min: 10, text: 'It’s for the camera in the corner of the ceiling. Nobody objects. Last night is still on it.', eff: { cctv: ['insidecam'] } }] },
      ] },
      { id: 'wall', name: 'The photographs', img: 'orsino_wall', spots: [
        { id: 'gap', label: 'A gap', look: 'A pale patch, a hook, and a little brass label with nothing above it: OPENING NIGHT, 2 NOV 2019.', acts: [{ id: 'exam', label: 'Examine the gap', min: 10, text: 'The patch has clean edges, and there’s no dust on the hook. Something hung here until very recently.', eff: { ev: ['wall_gap'] } }] },
        { id: 'family', label: 'Father and son', look: 'Vittorio and Matteo Orsi, side by side, not quite touching.' },
        { id: 'town', label: 'The town', look: 'The street outside, before and after the green paint.' },
        { id: 'fleet', label: 'A wedding', look: 'Vittorio’s, in 1981. His wife died the year before the restaurant opened.' },
      ] },
      { id: 'kitchen', name: 'Kitchen', img: 'orsino_kitchen', spots: [
        { id: 'tickets', label: 'The ticket rail', look: 'Last night’s orders, still clipped up.', acts: [{ id: 'take', label: 'Take the tickets down', min: 10, text: 'Each one has the time it left the kitchen and the initials of whoever sent it out.', eff: { ev: ['tickets'] } }] },
        { id: 'staff', label: 'Staff door', look: 'It opens on the car park. There’s a bolt, and a lamp above it outside. You can’t see it from the dining room.' },
        { id: 'store', label: 'Store room', look: 'Steel shelves, tins, and a very clean floor.', acts: [{ id: 'exam', label: 'Examine the floor and shelves', min: 20, text: 'The rest of the kitchen was swept last night. This room was scrubbed. On an upright of the shelving, at knee height, there’s a brown smear the size of a fingernail.', eff: { ev: ['store_swab'] } }] },
        { id: 'keys', label: 'Key board', look: 'Five hooks, four keys.', acts: [{ id: 'read', label: 'Read the labels', min: 5, text: 'CELLAR, OFFICE, CAR, FRONT. Under the empty hook, in old ink: CREEK.', eff: { ev: ['key_board'] } }] },
        { id: 'aprons', label: 'Coats and aprons', look: 'Kitchen whites. An apron with MATTEO sewn into the band.' },
        { id: 'laundry', label: 'Laundry bag', look: 'Tied, tagged and waiting for the van: Halden Linen, Friday, 18:00.', looks: [{ cond: 't>=D1 18:00', text: 'It’s gone. The laundry came at six.' }], acts: [{ id: 'open', label: 'Empty it out', min: 15, cond: 't<D1 18:00', text: 'Tablecloths and aprons. Then, rolled up tight in the middle: a man’s white dress shirt, and a red tartan scarf.', eff: { ev: ['shirt', 'scarf'] } }] },
        { id: 'hob', label: 'Cooker', look: 'Six rings, and one pan that nobody had the heart to wash.' },
      ] },
      { id: 'yard', name: 'The car park', img: 'orsino_yard', spots: [
        { id: 'ecar', label: 'Elena’s car', look: 'Her red hatchback, EMR 219. Locked. She’d have had the keys in her hand.', acts: [{ id: 'exam', label: 'Examine the car', min: 15, text: 'Locked, undamaged, and cold. The seat is set for her. There are no scuffs in the grit beside it, and nobody was dragged anywhere.', eff: { ev: ['her_car'] } }] },
        { id: 'phone', label: 'Marker 1', look: 'Her phone, face down by the back wheel, where the cleaner found it.', acts: [{ id: 'collect', label: 'Collect the phone', min: 10, text: 'The screen’s cracked from one corner. The ground under it is wet, and its back is dry.', eff: { ev: ['phone'] } }] },
        { id: 'staff', label: 'Staff door', look: 'The other side of the kitchen door. From here to her car is about ten steps.' },
        { id: 'estate', label: 'Dark blue estate', look: 'The restaurant’s own car, ORS 114. The back seats are folded flat.', acts: [
          { id: 'mud', label: 'Look at the wheels', min: 10, text: 'Pale grey mud in the arches, still damp, full of crushed shell. There’s nothing like that in Shore Street. You scrape some into a bag.', eff: { ev: ['estate_mud'] } },
          { id: 'boot', label: 'Search the boot', cond: 'fl:warrant_matteo', min: 20, text: 'It’s been wiped. The carpet under the lip hasn’t. There’s a long brown hair caught in the hinge, and blood on the catch.', eff: { ev: ['estate_boot'] } }] },
        { id: 'drums', label: 'Blue drums', look: 'Used cooking oil.', acts: [{ id: 'exam', label: 'Look more closely', min: 10, text: 'Two full drums, and two rings on the ground where two more stood until last night. Oil like this sells for good money.', eff: { ev: ['oil_drums'], pe: ['denis'] } }] },
        { id: 'bins', label: 'Bins', look: 'Scraps, corks, and broken picture glass wrapped in a newspaper.', acts: [{ id: 'glass', label: 'Take the picture glass', min: 5, text: 'It’s thin, and it’s from a frame. There’s no photograph with it.', eff: { ev: ['frame_glass'] } }] },
      ] },
    ],
  },
  {
    id: 'stop', name: 'The bus stop', addr: 'Shore Street, opposite', pos: [18, 66], kind: 'road', blurb: 'A glass shelter facing Orsino’s. You can see the front, the side, and most of the car park.',
    views: [{ id: 'shelter', name: 'The shelter', img: 'orsino_stop', spots: [
      { id: 'butts', label: 'Cigarette ends', look: 'Nine, all the same brand, in a neat heap at the kerb. Somebody sat here in a car with the window down for a long time.', acts: [{ id: 'collect', label: 'Collect them', min: 10, text: 'Bagged. They’re dry on top and wet underneath, so they’re from last night.', eff: { ev: ['butts'] } }] },
      { id: 'scam', label: 'Camera', look: 'County Buses. It watches the shelter, and it can’t help seeing what’s behind it.', acts: [{ id: 'note', label: 'Note the camera number', min: 5, text: 'Camera 0942. You wonder whether that’s a sign, and decide that it’s a number.', eff: { fl: ['stopcam_seen'] } }] },
      { id: 'times', label: 'Timetable', look: 'The last bus is at 21:50.' },
      { id: 'side', label: 'The side of the restaurant', look: 'From here you can see the staff door. The car park’s own camera can’t.' },
      { id: 'view', label: 'The front door', look: 'Green, under a green awning. Everyone saw her come out of it.' },
    ] }],
  },
  {
    id: 'flat', name: 'Elena’s flat', addr: '5 Chandler’s Row, flat 2', pos: [34, 62], kind: 'home', blurb: 'One room, one good chair, and a wall she didn’t show to visitors.',
    views: [{ id: 'room', name: 'The living room', img: 'elena_flat', spots: [
      { id: 'pinboard', label: 'Pinboard', look: 'Number plates, maps, and red string. You have one of these yourself.', acts: [{ id: 'read', label: 'Read it properly', min: 20, text: 'Forty-one cars, most of them crossed out. She’s been looking for one in particular, for four years.', eff: { ev: ['pinboard'], pe: ['parata'] } }] },
      { id: 'laptop', label: 'Laptop', look: 'Open. It wants a password.', acts: [{ id: 'seize', label: 'Seize it', min: 5, text: 'The digital unit will have it open by this afternoon.', eff: { ev: ['laptop'] } }] },
      { id: 'box', label: 'Box on the desk', look: 'DAD, it says, in marker pen.', acts: [{ id: 'open', label: 'Look inside', min: 10, text: 'A watch, a library card, and a cutting from the Courier.', eff: { ev: ['cutting'], pe: ['parata'] } }] },
      { id: 'photo', label: 'Framed photograph', look: 'Two sisters in big coats. The scarf is round the younger one’s neck.' },
      { id: 'card', label: 'Papers by the coffee', look: 'A solicitor’s letter, with a ring on it from the cup.', acts: [{ id: 'read', label: 'Read it', min: 5, text: 'It’s about her divorce. One side has signed.', eff: { ev: ['divorce'], pe: ['adam'], loc: ['adam'] } }] },
    ] }],
  },
  {
    id: 'adam', name: 'Adam Marsh’s flat', addr: '40 Station Road, flat 7', pos: [44, 55], kind: 'home', blurb: 'Two rooms full of cables, rented by the month.',
    views: [{ id: 'room', name: 'The room', img: 'tom_room', spots: [
      { id: 'desk', label: 'Mixing desk', look: 'He records wedding bands, and teaches piano to children over the internet.' },
      { id: 'coat', label: 'Coat', look: 'It smells of cigarettes.', acts: [{ id: 'pocket', label: 'Ask him to turn out the pockets', min: 10, text: 'Lighter, keys, and a parking ticket. He watches you read the address on it.', eff: { ev: ['parking_ticket'] } }] },
      { id: 'mail', label: 'Post', look: 'The same solicitor’s letter as hers, unopened.' },
      { id: 'pic', label: 'Photograph', look: 'Adam and his brother, on a beach. There’s a pale square beside it where another one used to hang.' },
    ] }],
  },
  {
    id: 'house', name: 'The Orsi house', addr: 'Bay Road', pos: [10, 40], kind: 'home', blurb: 'A tall house above the harbour, with two men in it who don’t talk.',
    views: [
      { id: 'room', name: 'Dining room', img: 'mercer_dining', spots: [
        { id: 'dtable', label: 'Table', look: 'Laid for one.' },
        { id: 'sideboard', label: 'Cabinet', look: 'His wife’s plates. Nobody has moved them since.', acts: [{ id: 'papers', label: 'Ask to see the household papers', min: 15, text: 'He shrugs, and points at a drawer. Insurance, rates, a doctor’s letter. And an old tax disc in the name of V. Orsi & Son, for “boathouse and net store”.', eff: { ev: ['boat_rates'], loc: ['creek'] } }] },
        { id: 'window', label: 'Window', look: 'On a clear night you’d see the headlamps on the shore road from here.' },
        { id: 'card', label: 'Card on the table', look: 'An appointment at the eye hospital, in large print.' },
      ] },
      { id: 'garage', name: 'The garage', img: 'orsi_garage', spots: [
        { id: 'floor', label: 'The floor', look: 'A clean rectangle, the size of a car, and one old pool of oil. Something stood here for a long time, and hasn’t for a while.' },
        { id: 'spares', label: 'Shelves', look: 'Oil filters, bulbs, and a cardboard box with a foreign label.', acts: [{ id: 'look', label: 'Look in the box', min: 10, text: 'It’s empty. The packing slip is still taped to the lid.', eff: { ev: ['lamp_order'] } }] },
        { id: 'poster', label: 'Framed photograph', look: 'The restaurant, on a fine day.' },
        { id: 'cover', label: 'Folded dust sheets', look: 'Two car covers. There’s space beside them for a third.' },
        { id: 'chest', label: 'Tool chest', look: 'Good tools, all put away clean. M.O. is scratched into every handle.' },
      ] },
    ],
  },
  {
    id: 'creek', name: 'Saltern Creek', addr: 'Off the shore road, east', pos: [72, 78], kind: 'site', blurb: 'Mud, reeds, a boathouse and one lit window across the water.',
    views: [
      { id: 'front', name: 'The boathouse', img: 'creek_front', spots: [
        { id: 'tracks', label: 'Tyre tracks', look: 'One set, in and out, over pale grey mud and broken shell.', acts: [{ id: 'cast', label: 'Photograph and cast them', min: 15, text: 'Fresh, and deeper at the back wheels going in than coming out.', eff: { ev: ['tracks'] } }] },
        { id: 'doors', label: 'Doors', look: 'Old boards, and a shiny new padlock.', acts: [
          { id: 'lock', label: 'Examine the padlock', min: 5, text: 'Brand new. Everything else on this building is thirty years old.', eff: { ev: ['padlock'] } },
          { id: 'force', label: 'Break it open: somebody may be in danger', cond: [{ not: 'fl:warrant_matteo' }, 'st:tull_knock', { any: ['ev:tracks', 'ev:store_dna', 'ev:estate_mud', 'mk:estate_leaves', 'mk:two_figures'] }], min: 10, text: 'You don’t need a warrant to save a life. The hasp gives on the second blow.', eff: { fl: ['break_in'] } }] },
        { id: 'window', label: 'Window', look: 'Boarded from the inside. The boards are old, and the nails are new.' },
        { id: 'cottage', label: 'The cottage', look: 'Smoke, and a lamp in the window.', acts: [{ id: 'knock', label: 'Knock', min: 5, text: 'She’s been hoping that somebody would.', eff: { pe: ['tull'] } }] },
      ] },
      { id: 'shed', name: 'Inside', img: 'creek_shed', cond: { any: ['fl:warrant_matteo', 'fl:break_in'] }, spots: [
        { id: 'car', label: 'Something under a cover', look: 'Long and low, and not a boat.', acts: [{ id: 'lift', label: 'Lift the cover', min: 15, text: 'Cream paint, chrome, and two headlamps. One of them is a good deal newer than the other.', eff: { ev: ['coupe'] } }] },
        { id: 'netdoor', label: 'The net store', look: 'A door with a second new padlock on it. You call out, and then you hold your breath and listen.', acts: [{ id: 'open', label: 'Open it', min: 10, text: 'Blankets, water bottles, a bucket. And Elena Marsh, with a tea towel tied round her head and her eyes screwed up against the light. “Is it Friday?” she says.', eff: { ev: ['found'], fl: ['found'] } }] },
        { id: 'bag', label: 'Bottles and a lunchbox', look: 'Water, and the restaurant’s good bread. Somebody has been looking after something.' },
      ] },
    ],
  },
];

export const roads: [string, string, number][] = [
  ['hq', 'orsino', 10], ['orsino', 'stop', 2], ['hq', 'flat', 8], ['orsino', 'flat', 11], ['hq', 'adam', 9], ['orsino', 'adam', 14], ['flat', 'adam', 7], ['hq', 'house', 13], ['orsino', 'house', 9], ['orsino', 'creek', 19], ['hq', 'creek', 25],
];
