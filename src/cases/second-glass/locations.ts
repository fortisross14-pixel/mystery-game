import type { Location } from '../../engine/types';

/** The scene first, with three more places around it. Everywhere else has to be found. */
export const locations: Location[] = [
  { id: 'hq', name: 'Halden Central', short: 'The office', addr: 'Police headquarters, Mint Street', pos: [30, 46], kind: 'police', blurb: 'Your desk, and the lab two floors down.', views: [] },
  {
    id: 'mercer', name: 'The Mercer house', addr: '14 Ashgrove Lane', pos: [57, 33], kind: 'home', blurb: 'A quiet lane of detached houses. The scene is sealed, and yours.',
    views: [
      { id: 'living', name: 'Living room', img: 'mercer_living', spots: [
        { id: 'body', label: 'The victim', look: 'Daniel Mercer. He fell toward the fireplace.', acts: [{ id: 'exam', label: 'Examine the scene around him', min: 20, text: 'Struck from behind, more than once. No cuts on his hands. His wallet is in his back pocket. His phone isn’t anywhere.', eff: { ev: ['scene_body'] } }] },
        { id: 'blood', label: 'Bloodstains', look: 'A fine line of drops, pointing at the chimney breast. It starts about six feet up. He was standing, with his back to somebody.' },
        { id: 'table', label: 'Coffee table', look: 'A bottle and two glasses. Two people, one evening. (Move in for a closer look.)' },
        { id: 'shelf', label: 'Bookshelves', look: 'Books by height, photographs by year. (Move in for a closer look.)' },
        { id: 'mantel', label: 'Mantelpiece', look: 'Their wedding, 2011. Daniel is laughing at something outside the frame.' },
        { id: 'sofa', label: 'Sofa', look: 'One cushion has been sat in. One hasn’t.' },
        { id: 'lamp', label: 'Floor lamp', look: 'Still on.' },
      ] },
      { id: 'table', name: 'The coffee table', img: 'mercer_table', spots: [
        { id: 'bottle', label: 'Wine bottle', look: 'Château Bellerive, a third left. There’s a shop sticker on the shoulder: Vine & Barrel, Quay Street.', acts: [{ id: 'collect', label: 'Collect', min: 10, text: 'Bagged. There are smudged prints all over the neck.', eff: { ev: ['bottle'] } }] },
        { id: 'glassA', label: 'Glass by the sofa', look: 'A plain wine glass on a coaster, with an inch left in it. Greasy fingerprints on the bowl, and a lip mark on the rim.', acts: [{ id: 'collect', label: 'Collect', min: 10, text: 'Bagged, with its dregs.', eff: { ev: ['glassA'] } }] },
        { id: 'glassB', label: 'Glass on the far side', look: 'Cut crystal, half full, standing straight on the wood. The bowl is very clean.', acts: [{ id: 'collect', label: 'Collect', min: 10, text: 'Bagged. It catches the light beautifully. There isn’t a mark on it.', eff: { ev: ['glassB'] } }] },
        { id: 'coasters', label: 'Coasters', look: 'A stack of four, with one in use.' },
      ] },
      { id: 'shelf', name: 'The bookshelves', img: 'mercer_shelf', spots: [
        { id: 'gap', label: 'Empty space on the shelf', look: 'A gap among the books, about as wide as a shoebox. Everything else on this wall has been arranged.', acts: [{ id: 'exam', label: 'Examine the shelf', min: 10, text: 'There’s a clean oval in the dust, twenty-four centimetres by eleven. Something heavy has stood here for years. It doesn’t now.', eff: { ev: ['shelf_mark'] } }] },
        { id: 'award', label: 'Photograph of Daniel', look: 'Daniel in this room, holding his hand over his face. Beside him, on a shelf, there’s something bronze.', acts: [{ id: 'take', label: 'Take it out of the frame', min: 5, text: 'On the back, in Claire’s hand: “D. and the whale, 2019. He hates this.”', eff: { ev: ['award_photo'] } }] },
        { id: 'family', label: 'Family photograph', look: 'Three women at a garden gate: an older one in the middle, Claire on the right, and a tall one on the left with her arm round both of them.', acts: [{ id: 'turn', label: 'Look at the back', min: 5, text: '“Jo, Mum, me. Mill Lane, 2016.” Tucked in behind it is an order of service.', eff: { ev: ['funeral_card'] } }] },
        { id: 'books', label: 'Books', look: 'Concrete, mostly. One shelf of detective novels, hidden behind the concrete.' },
      ] },
      { id: 'kitchen', name: 'Kitchen', img: 'mercer_kitchen', spots: [
        { id: 'rack', label: 'Draining rack', look: 'One plate, one fork, and one wine glass, upside down.', acts: [{ id: 'collect', label: 'Collect the glass', min: 10, text: 'The same plain pattern as the one by the sofa. Rinsed under the tap rather than washed.', eff: { ev: ['rack_glass'] } }] },
        { id: 'cupboard', label: 'Glass cupboard', look: 'Everyday glasses, in rows. Two missing from the front. There’s a box on the top shelf, pushed to the back.', acts: [{ id: 'box', label: 'Get the box down', min: 10, text: 'A presentation case with places for six. Five crystal glasses, each with a soft grey skin of dust. The sixth place is empty.', eff: { ev: ['crystal_set'] } }] },
        { id: 'calendar', label: 'Calendar', look: 'Two handwritings. His is in capitals.', acts: [{ id: 'photo', label: 'Photograph the page', min: 5, text: 'This week, in both hands.', eff: { ev: ['calendar'] } }] },
        { id: 'kettle', label: 'Kettle', look: 'Full, and cold. She put it on before she found him.' },
        { id: 'stove', label: 'Cooker', look: 'Spotless. A pan soaking: eggs, for one.' },
      ] },
      { id: 'study', name: 'Daniel’s study', img: 'mercer_study', spots: [
        { id: 'folder', label: 'Folder on the desk', look: 'A manila folder marked with a pencilled question mark.', acts: [{ id: 'read', label: 'Read the contents', min: 15, text: 'Three invoices to his firm, and Daniel’s handwriting all over the margins.', eff: { ev: ['survey_invoices'], loc: ['office'] } }] },
        { id: 'laptop', label: 'Laptop', look: 'Closed, with its light pulsing.', acts: [{ id: 'seize', label: 'Seize it', min: 10, text: 'Locked. The digital unit will want it for a few hours.', eff: { ev: ['laptop'] } }] },
        { id: 'printer', label: 'Printer', look: 'The paper tray is nearly empty. So is the output tray. Its little screen says: last job Mon 22:18, 4 pages. There are no four pages anywhere in this room.' },
        { id: 'drawer', label: 'Desk drawer', look: 'Passports, warranties, the paper side of a marriage.', acts: [{ id: 'search', label: 'Search the drawer', min: 15, text: 'A life insurance schedule, and an IOU with a little house drawn in the corner.', eff: { ev: ['insurance', 'loan_note'] } }] },
      ] },
      { id: 'ext', name: 'Front of the house', img: 'mercer_ext', spots: [
        { id: 'door', label: 'Front door', look: 'A good door with a good lock. No scratches around the keyhole, no splintering.', acts: [{ id: 'exam', label: 'Examine the locks', min: 10, text: 'Nothing forced, front or back. The latch locks itself when the door is pulled shut. Whoever came in was let in, or had a key.', eff: { ev: ['entry_note'] } }] },
        { id: 'volvo', label: 'The silver estate', look: 'Claire Mercer’s car, parked at a slant across the drive, the way people park when they’re tired. Registration KRT 4471.', acts: [{ id: 'look', label: 'Look through the windows', min: 5, text: 'Clean and ordinary. A conservator’s toolbox on the back seat. Nothing says it went anywhere last night but her sister’s. The lab could say more.', eff: { fl: ['volvo_seen'] } }] },
        { id: 'lane', label: 'The lane', look: 'Six houses and one streetlamp. Across the road, a doorbell with a little glass eye in it, and a curtain that moves.' },
        { id: 'bins', label: 'Bins', look: 'Recycling, sorted with unnecessary care. Nothing from Monday night.' },
      ] },
    ],
  },
  {
    id: 'office', name: 'Mercer Hale Architects', addr: '8 Canal Street', pos: [22, 56], kind: 'work', blurb: 'The third floor of an old rope works. Eleven people who don’t know where to look.',
    views: [
      { id: 'studio', name: 'The studio', img: 'office_studio', spots: [
        { id: 'tray', label: 'Marcus Hale’s in-tray', look: 'A foot deep. Invoices, menus, a parking fine.', acts: [{ id: 'look', label: 'Go through it', min: 15, text: 'He initials everything: MH, MH, MH. Near the bottom there’s a letter that isn’t an invoice.', eff: { ev: ['brandt_letter'] } }] },
        { id: 'model', label: 'Architect’s model', look: 'Twelve little houses at one to fifty. Somebody has put a tiny dog in one of the gardens.' },
        { id: 'board', label: 'Staff board', look: 'Who’s in and who’s out. Against “J. Pryce, accounts”, somebody has written: gone home Mon, headache.', acts: [{ id: 'note', label: 'Make a note of it', min: 5, text: 'Mondays, Wednesdays and Thursdays. Joanna Pryce keeps the firm’s books. She’s Claire’s sister.', eff: { pe: ['jo'], fl: ['jo_books'] } }] },
      ] },
      { id: 'accounts', name: 'The accounts desk', img: 'office_accounts', spots: [
        { id: 'folder', label: 'Supplier folder', look: 'Tabbed, labelled, immaculate.', acts: [{ id: 'find', label: 'Look up Calder Survey Services', cond: { any: ['ev:survey_invoices', 'st:nina_survey'] }, min: 15, text: 'One set-up form, dated the 2nd of September 2021. Signed by Marcus Hale. Entered by J.P.', eff: { ev: ['supplier_form'] } }] },
        { id: 'mug', label: 'Mug', look: '“World’s Okayest Sister.”' },
        { id: 'photo', label: 'Framed photograph', look: 'A stone house with a green door, at the end of a lane. There are no people in it.' },
        { id: 'calend', label: 'Desk calendar', look: 'Birthdays ringed: everyone’s but one. Hers, presumably.' },
      ] },
    ],
  },
  {
    id: 'lantern', name: 'The Lantern', addr: 'Quay Street', pos: [14, 62], kind: 'shop', sound: 'bar', blurb: 'A bar with low lights and a long memory.',
    views: [{ id: 'bar', name: 'The bar', img: 'lantern_bar', spots: [
      { id: 'corner', label: 'Corner table', look: 'Out of sight of the street. You’d have to want to sit there.' },
      { id: 'photo', label: 'Photograph behind the bar', look: 'Daniel, at somebody’s birthday, carrying his own empty glass back.' },
      { id: 'bcam', label: 'Camera', look: 'A dummy. There’s a cobweb on the lens. The tabs are the real record here.' },
    ] }],
  },
  {
    id: 'fenner', name: 'Fenner’s Garage', addr: 'Route 9', pos: [75, 46], kind: 'shop', blurb: 'The only light for miles. Everyone who drives between Halden and Wick Hollow goes past it.',
    views: [
      { id: 'fore', name: 'The forecourt', img: 'fenner_fore', spots: [
        { id: 'bin', label: 'Bin by pump two', look: 'Full to the lid.', looks: [{ cond: 't>=D2 06:00', text: 'Empty, with a new bag in it. The lorry came at six this morning.' }], acts: [{ id: 'search', label: 'Empty it out', min: 20, cond: 't<D2 06:00', text: 'Coffee cups, a nappy, and then a knotted carrier bag. Inside: a pair of leather gloves, and a mobile phone with the battery dead.', eff: { ev: ['gloves', 'phone'] } }] },
        { id: 'cam', label: 'Forecourt camera', look: 'Wide angle. It covers both pumps and a good stretch of road. Whoever’s on the till can give you the recording.' },
        { id: 'pump', label: 'Pump two', look: 'Diesel on the left, unleaded on the right.' },
      ] },
      { id: 'shop', name: 'The shop', img: 'fenner_shop', spots: [
        { id: 'strip', label: 'Height strip by the door', look: 'Black and yellow. Marks at five foot, five foot six and six foot. Every corner shop has one.' },
        { id: 'wash', label: 'Washroom', look: 'It’s been mopped since Monday. There’s nothing for you here now.' },
        { id: 'rack', label: 'Chewing-gum rack', look: 'It hangs over the end of the counter. You’d have to be tall to have trouble with it.' },
      ] },
    ],
  },
  {
    id: 'pryce', name: '3 Mill Lane', addr: 'Wick Hollow', pos: [93, 77], kind: 'home', blurb: 'Joanna Pryce’s house, where Claire spent Monday night.',
    views: [
      { id: 'drive', name: 'The lane and the drive', img: 'pryce_drive', spots: [
        { id: 'pdrive', label: 'The drive', look: 'One car wide, and two cars long. Whoever parks second blocks in whoever parked first.' },
        { id: 'ecar', label: 'Blue hatchback', look: 'Joanna’s. Electric; there’s a cable running to the wall.' },
        { id: 'gutters', label: 'Gutters', look: 'New. So is the green paint on the door.' },
        { id: 'next', label: 'The house next door', look: 'A railway signal in the garden, and a man at the window writing something down.', acts: [{ id: 'knock', label: 'Knock next door', min: 5, text: 'He has the gate open before you reach it.', eff: { pe: ['colin'] } }] },
      ] },
      { id: 'kitchen', name: 'Kitchen', img: 'pryce_kitchen', spots: [
        { id: 'stove', label: 'Wood stove', look: 'Swept out. Very well swept out. The house has central heating.' },
        { id: 'hookp', label: 'Coat hooks in the hall', look: 'Claire’s pale coat is on the left, Joanna’s waxed jacket on the right.', acts: [{ id: 'coat', label: 'Ask Claire to hand over the coat', cond: { any: ['st:claire_coat', 'st:agnes_coat', 'mk:coat_figure', 'mk:height', 'st:dev_woman'] }, min: 10, text: 'She takes it down herself and puts it in the bag. She doesn’t ask why.', eff: { ev: ['coat'] } }] },
        { id: 'wallphone', label: 'Telephone on the wall', look: 'An old one. The number’s on the dial, in a schoolteacher’s handwriting: 555-0417.' },
        { id: 'tv', label: 'Photographs', look: 'Her mother, her husband, Claire in a school blazer. None of herself.' },
      ] },
      { id: 'utility', name: 'Utility room', img: 'pryce_utility', cond: 'fl:warrant_jo', spots: [
        { id: 'shoes', label: 'Shoes', look: 'Navy loafers, washed, and drying on newspaper.', acts: [{ id: 'seize', label: 'Seize them', min: 10, text: 'The uppers are clean. Nobody ever remembers the stitching.', eff: { ev: ['shoes'] } }] },
        { id: 'machine', label: 'Washing machine', look: 'A blouse and a pair of trousers, washed and forgotten. It’s set to the hottest cycle. That would ruin that blouse.' },
        { id: 'box', label: 'Box file', look: 'MUM, it says. Then, underneath, smaller: C.S.S.', acts: [{ id: 'open', label: 'Open it', min: 15, text: 'Blank Calder letterhead, a rubber stamp, and a photocopy of Marcus Hale’s signature with pencil practice all round it.', eff: { ev: ['box_file'] } }] },
      ] },
    ],
  },
];

export const roads: [string, string, number][] = [
  ['hq', 'office', 8], ['hq', 'lantern', 9], ['office', 'lantern', 4], ['hq', 'mercer', 22], ['office', 'mercer', 22], ['lantern', 'mercer', 24], ['mercer', 'fenner', 16], ['fenner', 'pryce', 21], ['hq', 'fenner', 28],
];
