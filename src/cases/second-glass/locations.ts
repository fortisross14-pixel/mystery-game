import type { Location } from '../../engine/types';

export const locations: Location[] = [
  { id: 'hq', name: 'Halden Central', short: 'The office', addr: 'Police headquarters, Mint Street', pos: [30, 46], kind: 'police', blurb: 'Your desk, your board, and the lab two floors down.', views: [] },
  {
    id: 'mercer', name: 'The Mercer house', addr: '14 Ashgrove Lane', pos: [57, 33], kind: 'home', blurb: 'A quiet lane of detached houses. The scene is sealed and yours for the week.',
    views: [
      { id: 'ext', name: 'Front of the house', img: 'mercer_ext', spots: [
        { id: 'door', label: 'Front door', look: 'A good door with a good lock. No scratches around the keyhole, no splintering.', acts: [{ id: 'exam', label: 'Examine the lock and frame', min: 10, text: 'No tool marks, and nothing forced. The latch locks itself when the door is pulled shut. Whoever came in was let in, or had a key.', eff: { ev: ['entry_note'] } }] },
        { id: 'volvo', label: 'The silver estate', look: 'Claire Mercer’s car, parked at a slant across the drive, the way people park when they’re tired. Registration KRT 4471.', looks: [{ cond: 't>=D2 18:00', text: 'The drive is empty. The car was released to the family on Wednesday evening.' }], acts: [
          { id: 'look', label: 'Look through the windows', min: 5, cond: 't<D2 18:00', text: 'Clean and ordinary. A conservator’s toolbox on the back seat. The driver’s seat is set well forward. A till receipt would be too much to hope for, and there isn’t one.', eff: { fl: ['volvo_seen'] } },
        ] },
        { id: 'lane', label: 'The lane', look: 'Six houses and one streetlamp. From here you could see into the front room opposite, and somebody there could see you. A curtain moves.' },
        { id: 'bins', label: 'Bins', look: 'Recycling, sorted with unnecessary care.', acts: [{ id: 'search', label: 'Go through them', min: 15, text: 'Newspapers, tins, a yoghurt pot that has been washed. Nothing from Monday night at all.' }] },
      ] },
      { id: 'hall', name: 'Hallway', img: 'mercer_hall', spots: [
        { id: 'hooks', label: 'Coat hooks', look: 'His jackets. One hook is empty: the lowest one.' },
        { id: 'post', label: 'Post on the console table', look: 'Bills, a catalogue, and something from Halden & County Bank that hasn’t been opened.', acts: [{ id: 'open', label: 'Open the bank’s letter', min: 5, text: 'The bank is answering a question Daniel asked on Monday afternoon.', eff: { ev: ['bank_letter'] } }] },
        { id: 'bowl', label: 'Key bowl', look: 'Daniel’s keys, a tape measure, and three pebbles.', acts: [{ id: 'check', label: 'Check the keys', min: 5, text: 'House, office, bicycle. All his, and all here.' }] },
        { id: 'mirror', label: 'Mirror', look: 'You, looking as though you’ve been up since five. You have.' },
      ] },
      { id: 'living', name: 'Living room', img: 'mercer_living', spots: [
        { id: 'body', label: 'The victim', look: 'Daniel Mercer. He fell toward the fireplace.', acts: [{ id: 'exam', label: 'Examine the scene around him', min: 20, text: 'Struck from behind, more than once. No cuts on his hands. His wallet is in his back pocket and his watch is on his wrist. His phone isn’t anywhere.', eff: { ev: ['scene_body', 'wallet'] } }] },
        { id: 'blood', label: 'Bloodstains', look: 'A small pool, and a fine line of drops pointing at the chimney breast.', acts: [{ id: 'swab', label: 'Photograph and swab', min: 15, text: 'The drops start at head height for a tall man standing up. He had his back to whoever it was.', eff: { ev: ['blood_pattern'] } }] },
        { id: 'table', label: 'Coffee table', look: 'A bottle and two glasses. Two people, one evening. (Move in for a closer look.)' },
        { id: 'shelf', label: 'Bookshelves', look: 'Books by height, photographs by year. (Move in for a closer look.)' },
        { id: 'mantel', label: 'Mantelpiece', look: 'Their wedding, 2011. Daniel is laughing at something outside the frame.' },
        { id: 'print', label: 'Framed drawing', look: 'The Halden Maritime Centre. The roof is a wave, or a whale, depending on who you ask.' },
        { id: 'sofa', label: 'Sofa', look: 'One cushion has been sat in. One hasn’t.' },
        { id: 'chair', label: 'Armchair', look: 'Nobody has sat here lately. There’s a folded newspaper on the seat with an uncreased spine.' },
        { id: 'lamp', label: 'Floor lamp', look: 'Still on.' },
      ] },
      { id: 'table', name: 'The coffee table', img: 'mercer_table', spots: [
        { id: 'bottle', label: 'Wine bottle', look: 'Château Bellerive, a third left. There’s a shop sticker on the shoulder: Vine & Barrel, Quay Street.', acts: [{ id: 'collect', label: 'Collect', min: 10, text: 'Bagged. There are smudged prints all over the neck.', eff: { ev: ['bottle'] } }] },
        { id: 'glassA', label: 'Glass by the sofa', look: 'A plain wine glass on a coaster, with an inch left in it. Greasy fingerprints on the bowl, and a lip mark on the rim.', acts: [{ id: 'collect', label: 'Collect', min: 10, text: 'Bagged, with its dregs.', eff: { ev: ['glassA'] } }] },
        { id: 'glassB', label: 'Glass on the far side', look: 'Cut crystal, half full, standing straight on the wood. The bowl is very clean.', acts: [{ id: 'collect', label: 'Collect', min: 10, text: 'Bagged. It catches the light beautifully. There isn’t a mark on it.', eff: { ev: ['glassB'] } }] },
        { id: 'coasters', label: 'Coasters', look: 'A stack of four, with one in use.' },
        { id: 'mag', label: 'Magazine', look: 'An architecture quarterly. He has corrected a caption in pencil.' },
      ] },
      { id: 'shelf', name: 'The bookshelves', img: 'mercer_shelf', spots: [
        { id: 'gap', label: 'Empty space on the shelf', look: 'A gap among the books, about as wide as a shoebox. Everything else on this wall has been arranged.', acts: [{ id: 'exam', label: 'Examine the shelf', min: 10, text: 'There’s a clean oval in the dust, twenty-four centimetres by eleven. Something heavy has stood here for years. It doesn’t now.', eff: { ev: ['shelf_mark'] } }] },
        { id: 'award', label: 'Photograph of Daniel', look: 'Daniel in this room, holding his hand over his face. Beside him, on a shelf, there’s something bronze.', acts: [{ id: 'take', label: 'Take it out of the frame', min: 5, text: 'On the back, in Claire’s hand: “D. and the whale, 2019. He hates this.”', eff: { ev: ['award_photo'] } }] },
        { id: 'family', label: 'Family photograph', look: 'Three women at a garden gate: an older one in the middle, Claire on the right, and a tall one on the left with her arm round both of them.', acts: [{ id: 'turn', label: 'Look at the back', min: 5, text: '“Jo, Mum, me. Mill Lane, 2016.” Tucked in behind it is an order of service.', eff: { ev: ['funeral_card'] } }] },
        { id: 'books', label: 'Books', look: 'Concrete, mostly. One shelf of detective novels, hidden behind the concrete.' },
      ] },
      { id: 'dining', name: 'Dining room', img: 'mercer_dining', spots: [
        { id: 'sideboard', label: 'Open sideboard', look: 'Good china, good linen, and a satin-lined presentation case for six glasses, pushed to the back.', acts: [{ id: 'exam', label: 'Examine the glass case', min: 10, text: 'Five crystal glasses, each with a soft grey skin of dust. The sixth place is empty. The dust on the case has been disturbed by something smooth: fingers in gloves, perhaps.', eff: { ev: ['crystal_set'] } }] },
        { id: 'card', label: 'Card in the case', look: 'A small white card under the lid.', acts: [{ id: 'read', label: 'Read it', min: 5, text: '“For the good days.”', eff: { ev: ['gift_card'] } }] },
        { id: 'dtable', label: 'Dining table', look: 'Set for nobody. A runner, a bowl, four chairs pushed in square.' },
        { id: 'window', label: 'Window', look: 'Locked, with paint over the catch. It hasn’t opened since the nineties.' },
      ] },
      { id: 'kitchen', name: 'Kitchen', img: 'mercer_kitchen', spots: [
        { id: 'rack', label: 'Draining rack', look: 'One plate, one fork, and one wine glass, upside down.', acts: [{ id: 'collect', label: 'Collect the glass', min: 10, text: 'The same plain pattern as the one by the sofa. Rinsed under the tap rather than washed. There may still be something near the base.', eff: { ev: ['rack_glass'] } }] },
        { id: 'cupboard', label: 'Glass cupboard', look: 'Everyday glasses, in rows. Two missing from the front.' },
        { id: 'calendar', label: 'Calendar', look: 'Two handwritings. His is in capitals.', acts: [{ id: 'photo', label: 'Photograph the page', min: 5, text: 'This week, in both hands.', eff: { ev: ['calendar'], pe: ['ray'] } }] },
        { id: 'kettle', label: 'Kettle', look: 'Full, and cold. She put it on before she found him.' },
        { id: 'stove', label: 'Cooker', look: 'Spotless. A pan soaking: eggs, for one.' },
      ] },
      { id: 'study', name: 'Daniel’s study', img: 'mercer_study', spots: [
        { id: 'laptop', label: 'Laptop', look: 'Closed, and still warm to the eye. Its light is pulsing.', acts: [{ id: 'seize', label: 'Seize it', min: 10, text: 'Locked. Digital will want it for the best part of a day.', eff: { ev: ['laptop'] } }] },
        { id: 'printer', label: 'Printer', look: 'The paper tray is open and nearly empty. Nothing in the output tray.', acts: [{ id: 'log', label: 'Print the job history', min: 10, text: 'A single sheet whirrs out. The last job was on Monday night.', eff: { ev: ['printer_log'] } }] },
        { id: 'folder', label: 'Folder on the desk', look: 'A manila folder marked with a pencilled question mark.', acts: [{ id: 'read', label: 'Read the contents', min: 15, text: 'Three invoices, and Daniel’s handwriting all over the margins.', eff: { ev: ['survey_invoices'] } }] },
        { id: 'drawer', label: 'Desk drawer', look: 'Passports, warranties, the paper side of a marriage.', acts: [{ id: 'search', label: 'Search the drawer', min: 15, text: 'A life insurance schedule, and an IOU with a little house drawn in the corner.', eff: { ev: ['insurance', 'loan_note'], pe: ['tom'] } }] },
        { id: 'plans', label: 'Drawings on the wall', look: 'Kestrel Row, twelve houses. The stairwells are ringed in red: FIRE-STOPPING??' },
      ] },
      { id: 'bedroom', name: 'Bedroom and Claire’s desk', img: 'mercer_bedroom', spots: [
        { id: 'suitcase', label: 'Suitcase', look: 'Half under the bed. New luggage label, nothing written on it.', acts: [{ id: 'open', label: 'Open it', min: 10, text: 'Linen trousers, sandals, sun cream. It’s the middle of November. Under the lining there’s an envelope.', eff: { ev: ['suitcase'], fl: ['case_open'] } }] },
        { id: 'envelope', label: 'The envelope', cond: 'fl:case_open', look: 'Sealed, and then unsealed, more than once. It says “Dan”.', acts: [{ id: 'read', label: 'Read it', min: 5, text: 'She never gave it to him.', eff: { ev: ['unsent'] } }] },
        { id: 'clock', label: 'Two clocks', look: 'Side by side on Claire’s desk. One of them is right. The other is six hours slow.', acts: [{ id: 'photo', label: 'Photograph them', min: 5, text: 'Your watch says one thing, and so does the clock on the left. The one on the right is ticking along perfectly happily, telling a different time.', eff: { ev: ['clock'] } }] },
        { id: 'diary', label: 'Note on the desk lamp', look: 'A yellow note, in Claire’s handwriting.', acts: [{ id: 'take', label: 'Take it', min: 5, text: '“Tues 4.15 pm, panel. Portfolio!! Breathe.” Tuesday is today.', eff: { ev: ['diary_note'] } }] },
        { id: 'bed', label: 'Bed', look: 'Made. He didn’t get as far as bed.' },
        { id: 'jewel', label: 'Dresser', look: 'Rings in a saucer, all present. Nobody came here to steal.' },
      ] },
      { id: 'garden', name: 'Back garden', img: 'mercer_garden', spots: [
        { id: 'print', label: 'Muddy footprint', look: 'A work boot, pointing at the back door. Dry at the edges.', acts: [{ id: 'cast', label: 'Photograph and measure', min: 15, text: 'Size eleven, deep tread. It rained on Saturday, and it hasn’t since.', eff: { ev: ['bootprint'] } }] },
        { id: 'backdoor', label: 'Back door', look: 'Bolted on the inside, top and bottom.' },
        { id: 'mugs', label: 'Two mugs on the step', look: 'Cold tea and a cigarette end, standing in one of them. Nobody in this house smoked.' },
        { id: 'gate', label: 'Side gate', look: 'On a latch. Anybody could walk round here.' },
      ] },
    ],
  },
  {
    id: 'whitlow', name: 'Mrs Whitlow’s house', addr: '17 Ashgrove Lane', pos: [60, 27], kind: 'home', blurb: 'Directly opposite. Lace curtains, and a clear view.',
    views: [{ id: 'front', name: 'Front room', img: 'whitlow_front', spots: [
      { id: 'window', label: 'Window', look: 'The Mercers’ door and drive, perfectly framed. There’s a cushion on the sill, for the elbows.' },
      { id: 'piano', label: 'Piano', look: 'Open at a page of Schumann. The pencil marks are for somebody with smaller hands.' },
      { id: 'wclock', label: 'Clock', look: 'Right to the minute. She has wound it every Sunday since 1981.' },
      { id: 'photos', label: 'Photographs', look: 'Forty years of pupils with oboes.' },
    ] }],
  },
  {
    id: 'office', name: 'Mercer Hale Architects', addr: '8 Canal Street', pos: [22, 56], kind: 'work', blurb: 'The third floor of an old rope works. Eleven people who don’t know where to look.',
    views: [
      { id: 'studio', name: 'The studio', img: 'office_studio', spots: [
        { id: 'tray', label: 'Marcus Hale’s in-tray', look: 'A foot deep. Invoices, menus, a parking fine.', acts: [{ id: 'look', label: 'Go through it', min: 15, text: 'He initials everything: MH, MH, MH. Near the bottom there’s a letter that isn’t an invoice.', eff: { ev: ['brandt_letter'], pe: ['sylvia'] } }] },
        { id: 'model', label: 'Architect’s model', look: 'Kestrel Row at one to fifty. Somebody has put a tiny dog in one of the gardens.' },
        { id: 'board', label: 'Staff board', look: 'Who’s in and who’s out.', acts: [{ id: 'read', label: 'Copy the staff list', min: 5, text: 'Eleven names, with their days.', eff: { ev: ['staff_list'] } }] },
        { id: 'plans', label: 'Plan chest', look: 'Every survey the firm has ever made, in date order.', acts: [{ id: 'find', label: 'Find the Kestrel Row survey', min: 20, text: 'Two days of measurements, dated the 16th and 17th of January, and signed N. Okafor.', eff: { ev: ['survey_own'], pe: ['nina'] } }] },
        { id: 'cam', label: 'Camera over the door', look: 'Lobby camera. The building manager keeps a week of it.', acts: [{ id: 'ask', label: 'Ask for Monday’s recording', min: 10, text: 'The building manager is delighted to be asked.', eff: { cctv: ['lobby'] } }] },
      ] },
      { id: 'daniel', name: 'Daniel’s office', img: 'office_daniel', spots: [
        { id: 'phone', label: 'Desk telephone', look: 'The message light is blinking.', acts: [{ id: 'play', label: 'Play the messages', min: 10, text: 'Two are from Ray Dunmore. One is from the bank.', eff: { ev: ['ray_messages'], pe: ['ray'], loc: ['kestrel'] } }] },
        { id: 'diary', label: 'Wall planner', look: 'Tuesday, 9 o’clock, in capitals: NINA. 11 o’clock: WHITCOMBE (ACCTS). The firm’s outside accountants.' },
        { id: 'chair', label: 'Two chairs', look: 'One of them has been shoved back hard enough to mark the plaster.' },
        { id: 'sketch', label: 'Sketchbook', look: 'Little houses, on every page.' },
      ] },
      { id: 'accounts', name: 'The accounts desk', img: 'office_accounts', spots: [
        { id: 'folder', label: 'Supplier folder', look: 'Tabbed, labelled, immaculate.', acts: [{ id: 'find', label: 'Look up Calder Survey Services', cond: { any: ['ev:survey_invoices', 'st:nina_survey', 'st:marcus_suppliers'] }, min: 15, text: 'One set-up form, dated the 2nd of September 2021. Signed by Marcus Hale. Entered by J.P.', eff: { ev: ['supplier_form'] } }, { id: 'skim', label: 'Leaf through it', min: 10, text: 'Forty-one suppliers, in alphabetical order. Without a name to look for, it’s just paper.' }] },
        { id: 'pot', label: 'Pencil pot', look: 'Pencils, a lip balm, a small flat key with a number on it.', acts: [{ id: 'take', label: 'Take the key', min: 5, text: 'Stamped 118. It’s too small for a door.', eff: { ev: ['po_key'] } }] },
        { id: 'mug', label: 'Mug', look: '“World’s Okayest Sister.”' },
        { id: 'photo', label: 'Framed photograph', look: 'A stone house with a green door, at the end of a lane. There are no people in it.' },
        { id: 'calend', label: 'Desk calendar', look: 'Mondays, Wednesdays and Thursdays ticked off. Birthdays ringed: everyone’s but one. Hers, presumably.' },
      ] },
    ],
  },
  {
    id: 'lantern', name: 'The Lantern', addr: 'Quay Street', pos: [14, 62], kind: 'shop', blurb: 'A bar with low lights and a long memory.',
    views: [{ id: 'bar', name: 'The bar', img: 'lantern_bar', spots: [
      { id: 'corner', label: 'Corner table', look: 'Out of sight of the street. You’d have to want to sit there.' },
      { id: 'photo', label: 'Photograph behind the bar', look: 'Daniel, at somebody’s birthday, carrying his own empty glass back.' },
      { id: 'bcam', label: 'Camera', look: 'It points at the door and catches half the room.' },
    ] }],
  },
  {
    id: 'tom', name: 'Tom Mercer’s flat', addr: '22 Station Road', pos: [40, 62], kind: 'home', blurb: 'Two rooms over a launderette. The trains shake the cups.',
    views: [{ id: 'room', name: 'The front room', img: 'tom_room', spots: [
      { id: 'coat', label: 'Jacket on the chair', look: 'Something in the pocket is the wrong shape for a coin.', acts: [{ id: 'ask', label: 'Ask to see it', min: 5, text: 'He turns his pocket out on the table without a word. A gaming chip, and a pawn ticket.', eff: { ev: ['casino_chip', 'pawn_ticket'] } }] },
      { id: 'desk', label: 'Mixing desk', look: 'The best-kept thing in the room.' },
      { id: 'mail', label: 'Unopened letters', look: 'Red ink shows through the envelopes.' },
      { id: 'pic', label: 'Picture on the wall', look: 'Two boys on a harbour wall. The bigger one has hold of the smaller one’s collar.' },
    ] }],
  },
  {
    id: 'kestrel', name: 'Kestrel Row', addr: 'Building site, Mill Road', pos: [48, 20], kind: 'site', blurb: 'Twelve houses, none of them finished.',
    views: [{ id: 'site', name: 'The site', img: 'kestrel_site', spots: [
      { id: 'boots', label: 'Muddy boots', look: 'Size eleven, by the site office door.', acts: [{ id: 'photo', label: 'Photograph the soles', min: 10, text: 'You’ve seen that tread before, or one very like it.', eff: { ev: ['boots'] }, cond: 'ev:bootprint' }] },
      { id: 'dockets', label: 'Clipboard of dockets', look: 'Concrete deliveries. Most of them are for here.', acts: [{ id: 'read', label: 'Read through them', min: 10, text: 'One isn’t. Eight cubic yards, delivered to a unit in Northfield on Monday night. Signed for at 22:40 by R. Dunmore.', eff: { ev: ['docket'] } }] },
      { id: 'van', label: 'White van', look: 'Dunmore & Son. There’s no son.' },
      { id: 'stair', label: 'Stairwell', look: 'Fresh orange foam, freshly cut out again and put back properly.' },
    ] }],
  },
  {
    id: 'fenner', name: 'Fenner’s Garage', addr: 'Route 9', pos: [75, 46], kind: 'shop', blurb: 'The only light for miles. Everyone who drives between Halden and Wick Hollow goes past it.',
    views: [
      { id: 'fore', name: 'The forecourt', img: 'fenner_fore', spots: [
        { id: 'bin', label: 'Bin by pump two', look: 'Full to the lid.', looks: [{ cond: 't>=D3 06:00', text: 'Empty, with a new bag in it. The lorry came at six on Thursday.' }], acts: [{ id: 'search', label: 'Empty it out', min: 30, cond: 't<D3 06:00', text: 'Coffee cups, a nappy, and then a knotted carrier bag. Inside: a pair of leather gloves, a wad of damp paper towels, and a mobile phone with the battery dead.', eff: { ev: ['gloves', 'phone', 'towels'] } }] },
        { id: 'cam', label: 'Forecourt camera', look: 'Wide angle. It covers both pumps and a good stretch of road.' },
        { id: 'pump', label: 'Pump two', look: 'Diesel on the left, unleaded on the right.' },
      ] },
      { id: 'shop', name: 'The shop', img: 'fenner_shop', spots: [
        { id: 'strip', label: 'Height strip by the door', look: 'Black and yellow. Marks at five foot, five foot six and six foot. Every corner shop has one.' },
        { id: 'till', label: 'Till', look: 'The journal roll goes back a week.', acts: [{ id: 'roll', label: 'Check Monday night’s sales', min: 10, text: 'Between eleven and midnight there are two sales. One is a pasty.', eff: { ev: ['till_roll'] } }] },
        { id: 'wash', label: 'Washroom', look: 'It’s been mopped three times since Monday. There’s nothing for you here now.' },
        { id: 'rack', label: 'Chewing-gum rack', look: 'It hangs over the end of the counter. You’d have to be tall to have trouble with it.' },
      ] },
    ],
  },
  {
    id: 'bridge', name: 'Wick Bridge', addr: 'Route 9 at the River Wick', pos: [85, 60], kind: 'road', blurb: 'One lane each way, a low parapet, and a traffic camera on a pole.',
    views: [{ id: 'span', name: 'The bridge', img: 'bridge_span', spots: [
      { id: 'tcam', label: 'Traffic camera', look: 'County Highways. It counts cars, and it keeps the pictures.', acts: [{ id: 'note', label: 'Take down the camera number', min: 5, text: 'W-09. The records bureau can ask for the recording.', eff: { fl: ['bridge_cam'] } }] },
      { id: 'parapet', label: 'Parapet', look: 'Moss, and one bright scrape where something metal has touched the stone.', acts: [{ id: 'exam', label: 'Examine the scrape', min: 10, text: 'It’s recent: there’s a smear of brownish metal in it. Right underneath, the water is slow and about ten feet deep.', eff: { ev: ['parapet'] } }] },
      { id: 'river', label: 'River', look: 'The colour of tea. You could lose a car in it.' },
    ] }],
  },
  {
    id: 'pryce', name: '3 Mill Lane', addr: 'Wick Hollow', pos: [93, 77], kind: 'home', blurb: 'Joanna Pryce’s house. Claire has been staying here since Tuesday.',
    views: [
      { id: 'drive', name: 'The lane and the drive', img: 'pryce_drive', spots: [
        { id: 'pdrive', label: 'The drive', look: 'One car wide, and two cars long. Whoever parks second blocks in whoever parked first.' },
        { id: 'ecar', label: 'Blue hatchback', look: 'Joanna’s. Electric; there’s a cable running to the wall.' },
        { id: 'gutters', label: 'Gutters', look: 'New. So is the green paint on the door.' },
        { id: 'next', label: 'The house next door', look: 'A railway signal in the garden, and a man at the window writing something down.', acts: [{ id: 'knock', label: 'Knock next door', min: 5, text: 'He has the gate open before you reach it.', eff: { pe: ['colin'] } }] },
      ] },
      { id: 'kitchen', name: 'Kitchen', img: 'pryce_kitchen', spots: [
        { id: 'stove', label: 'Wood stove', look: 'Swept out. Very well swept out.', looks: [{ cond: ['fl:warrant_jo'], text: 'The grate is clean. The ash pan underneath is not.' }], acts: [{ id: 'ash', label: 'Sift the ash pan', cond: 'fl:warrant_jo', min: 30, text: 'Flakes of printed paper. On the biggest you can read six letters and a number.', eff: { ev: ['stove_ash'] } }] },
        { id: 'hookp', label: 'Coat hooks in the hall', look: 'Claire’s pale coat is on the left, Joanna’s waxed jacket on the right.', acts: [{ id: 'coat', label: 'Ask Claire to hand over the coat', cond: { any: ['fl:coat_known', 'st:agnes_coat', 'mk:coat_figure', 'mk:height', 'st:dev_woman'] }, min: 10, text: 'She takes it down herself and puts it in the bag. She doesn’t ask why.', eff: { ev: ['coat'] } }] },
        { id: 'wallphone', label: 'Telephone on the wall', look: 'An old one. The number’s on the dial, in a schoolteacher’s handwriting.', acts: [{ id: 'number', label: 'Write the number down', min: 5, text: '555-0417.', eff: { fl: ['landline'] } }] },
        { id: 'tv', label: 'Photographs', look: 'Her mother, her husband, Claire in a school blazer. None of herself.' },
      ] },
      { id: 'utility', name: 'Utility room', img: 'pryce_utility', cond: 'fl:warrant_jo', spots: [
        { id: 'shoes', label: 'Shoes', look: 'Navy loafers, washed, and drying on newspaper.', acts: [{ id: 'seize', label: 'Seize them', min: 10, text: 'The uppers are clean. Nobody ever remembers the stitching.', eff: { ev: ['shoes'] } }] },
        { id: 'machine', label: 'Washing machine', look: 'A blouse and a pair of trousers, washed and forgotten.', acts: [{ id: 'check', label: 'Check the cycle', min: 5, text: 'The hottest one it has. That would ruin that blouse.' }] },
        { id: 'box', label: 'Box file', look: 'MUM, it says. Then, underneath, smaller: C.S.S.', acts: [{ id: 'open', label: 'Open it', min: 20, text: 'Blank Calder letterhead, a rubber stamp, and a photocopy of Marcus Hale’s signature with pencil practice all round it.', eff: { ev: ['box_file'] } }] },
      ] },
    ],
  },
];

export const roads: [string, string, number][] = [
  ['hq', 'office', 8], ['hq', 'lantern', 9], ['office', 'lantern', 4], ['hq', 'tom', 12], ['hq', 'kestrel', 15], ['hq', 'mercer', 22], ['office', 'mercer', 22], ['lantern', 'mercer', 24], ['mercer', 'whitlow', 2],
  ['kestrel', 'mercer', 18], ['tom', 'mercer', 24], ['mercer', 'fenner', 16], ['fenner', 'bridge', 9], ['bridge', 'pryce', 12], ['hq', 'fenner', 28],
];
