import type { CaseFile, Claim, Outcome, Slide } from '../../engine/types';
/** SPOILERS. */
const o = (id: string, text: string, cond?: string | string[]) => ({ id, text, cond: Array.isArray(cond) ? { any: cond } : cond });

export const claims: Claim[] = [
  { id: 'who', short: 'Who', q: 'Who killed Daniel Mercer?', help: 'Attach what connects this person to that room. Different kinds of evidence count for more than several of the same kind.', kind: 'person', right: ['jo'], points: 0, exhibits: 6, enough: 8, against: {
    jo: { 'ev:jo_dna': 4, 'ev:gloves_dna': 2, 'ev:shoes_dna': 4, 'ev:award_trace': 3, 'ev:stove_ash': 2, 'ev:box_file': 2, 'ev:bank_calder': 2, 'ev:po_box': 1, 'ev:signature_report': 1, 'mk:height': 3, 'mk:counter': 1, 'mk:coat_figure': 1, 'st:dev_tall': 2, 'st:claire_seat': 2, 'st:claire_drive': 2, 'ev:coat_exam': 1, 'ev:volvo_exam': 2, 'ev:volvo_late': 1, 'ev:tray_photo': 3, 'ev:phone_exam': 2, 'ev:phone_records': 1, 'mk:bridge_stop': 1, 'st:jo_crystal': 1, 'st:claire_noglass': 1, 'st:colin_parked': 2, 'ev:colin_log': 2, 'st:jo_mortgage': 2, 'ev:bg_jo': 1, 'ev:notebook': 2, 'ev:museum_call': 1, 'ev:tablet_log': 1, 'ev:glassB_dna': 1, 'ev:crystal_set': 1, 'mk:volvo_fuel': 1, 'mk:volvo_bridge': 1 },
    claire: { 'ev:volvo_exam': 2, 'ev:volvo_late': 2, 'ev:coat_exam': 2, 'ev:coat': 1, 'ev:gloves': 2, 'ev:gloves_dna': 2, 'ev:insurance': 2, 'ev:unsent': 2, 'ev:suitcase': 1, 'ev:vehicle_reg': 1, 'mk:volvo_arrive': 2, 'mk:coat_figure': 1, 'mk:plate': 1, 'mk:volvo_bridge': 1, 'st:agnes_car': 2, 'st:agnes_coat': 1, 'st:jo_claire_drove': 3, 'st:claire_declined': 1, 'ev:phone_records': 1, 'ev:entry_note': 1 },
    marcus: { 'ev:prints_hale': 2, 'ev:wine_sale': 1, 'ev:bottle_prints': 1, 'ev:survey_invoices': 2, 'ev:supplier_form': 2, 'mk:marcus_visit': 2, 'st:marcus_home': 1, 'st:marcus_row': 1, 'ev:hale_call': 1, 'ev:brandt_letter': 1, 'st:nina_heard': 1, 'ev:lisbon': -2, 'mk:marcus_bar': -3 },
    tom: { 'ev:loan_note': 2, 'st:tom_home': 1, 'st:tom_debt': 1, 'ev:bg_tom': 1, 'ev:pawn_ticket': 1, 'ev:casino_log': -6 }, ray: { 'ev:ray_messages': 2, 'ev:bootprint': 2, 'ev:boots': 1, 'ev:boot_match': -1, 'st:ray_home': 1, 'ev:bg_ray': 1, 'ev:docket_call': -6 } } },
  { id: 'motive', short: 'Why', q: 'Why?', kind: 'one', points: 3, right: ['theft'], exhibits: 3, enough: 4, options: [
    o('theft', 'To hide money stolen from the firm through Calder Survey Services', ['ev:survey_invoices', 'ev:calder_register', 'ev:bank_calder', 'st:nina_survey']), o('insurance', 'For the house and the life insurance'), o('affair', 'Jealousy, or an affair'), o('sale', 'To control the sale of the firm', ['ev:brandt_letter', 'st:marcus_sale']), o('debt', 'To escape a personal debt to Daniel'), o('contract', 'A dispute over a building contract', ['ev:ray_messages', 'pe:ray']), o('leaving', 'To be free to leave the country', ['ev:suitcase', 'st:claire_job'])],
    support: { 'ev:bank_calder': 4, 'ev:box_file': 3, 'ev:po_box': 2, 'ev:stove_ash': 2, 'ev:calder_register': 2, 'ev:survey_invoices': 2, 'ev:survey_own': 1, 'ev:laptop_exam': 2, 'ev:signature_report': 1, 'ev:notebook': 2, 'st:jo_mortgage': 3, 'st:nina_survey': 1, 'ev:margaret_death': 1, 'ev:bg_jo': 1, 'st:claire_mum': 1, 'ev:supplier_form': 1, 'ev:tray_photo': 1, 'ev:phone_exam': 2 } },
  { id: 'trigger', short: 'Why that night', q: 'Why that night?', kind: 'one', points: 2, right: ['warned'], exhibits: 2, enough: 2, options: [
    o('warned', 'Daniel had worked out who it was, and told them so that evening', ['ev:phone_records', 'ev:notebook', 'ev:phone_exam', 'st:jo_call_msg']), o('row', 'The argument at the office carried on at the house'), o('away', 'It was planned for a night when Claire was away'), o('chance', 'It was a burglary that went wrong')],
    support: { 'ev:phone_records': 2, 'ev:notebook': 2, 'ev:phone_exam': 2, 'ev:laptop_exam': 1, 'st:nina_text': 1, 'ev:nina_sms': 1, 'st:jo_call_msg': 1, 'ev:printer_log': 1 } },
  { id: 'when', short: 'When', q: 'When was he killed?', kind: 'one', points: 3, right: ['c'], part: { d: .5 }, exhibits: 3, enough: 3, options: [
    o('a', 'Before 21:30, while his visitor with the wine was there'), o('b', 'Between 21:30 and 22:20'), o('c', 'Between 22:36 and 23:08'), o('d', 'Between 22:55 and 23:20'), o('e', 'After 23:30')],
    support: { 'ev:phone_records': 2, 'st:claire_declined': 2, 'ev:autopsy2': 2, 'ev:autopsy1': 1, 'mk:volvo_arrive': 1, 'mk:volvo_leave': 1, 'mk:patrol': 1, 'ev:laptop_exam': 1, 'ev:nina_sms': 1, 'st:nina_text': 1, 'ev:phone_exam': 1, 'st:agnes_car': 1, 'mk:volvo_bridge': 1, 'mk:plate': 1 } },
  { id: 'how', short: 'How it happened', q: 'What was happening when he was struck?', kind: 'one', points: 2, right: ['turned'], exhibits: 2, enough: 2, options: [
    o('turned', 'He had turned his back, in his own living room, and was making a call', ['ev:scene_body', 'ev:blood_pattern', 'ev:autopsy1', 'ev:phone_records']), o('fight', 'There was a struggle, and he fell'), o('asleep', 'He was asleep on the sofa'), o('door', 'He was attacked as he opened the front door'), o('moved', 'He was killed elsewhere and brought home')],
    support: { 'ev:blood_pattern': 2, 'ev:autopsy2': 2, 'ev:autopsy1': 1, 'ev:scene_body': 1, 'ev:phone_records': 1, 'st:claire_declined': 1 } },
  { id: 'access', short: 'The way in', q: 'How did the killer get in?', kind: 'one', points: 2, right: ['key'], part: { let: .4 }, exhibits: 2, enough: 2, options: [
    o('key', 'With Claire’s key, from the pocket of her coat'), o('let', 'Daniel opened the door to a visitor'), o('back', 'Through the garden and the back door'), o('forced', 'By forcing a window')],
    support: { 'st:claire_coat': 2, 'mk:coat_figure': 1, 'ev:entry_note': 1, 'ev:coat': 1, 'ev:gloves': 1, 'ev:gloves_dna': 1, 'st:agnes_coat': 1, 'ev:coat_exam': 1 } },
  { id: 'car', short: 'The journey', q: 'How did the killer travel?', kind: 'one', points: 2, right: ['volvo'], exhibits: 2, enough: 3, options: [
    o('volvo', 'In Claire’s silver estate'), o('green', 'In a green hatchback'), o('van', 'In a white van', ['pe:ray']), o('ev', 'In a blue electric hatchback', ['loc:pryce']), o('foot', 'On foot')],
    support: { 'mk:plate': 3, 'mk:volvo_bridge': 2, 'mk:volvo_arrive': 1, 'mk:volvo_leave': 1, 'mk:volvo_fuel': 2, 'ev:volvo_exam': 3, 'ev:volvo_late': 2, 'st:agnes_car': 1, 'st:colin_parked': 2, 'ev:colin_log': 2, 'st:colin_engine': 1, 'st:claire_drive': 2, 'st:claire_fuel': 1, 'st:claire_seat': 1, 'ev:vehicle_reg': 1 } },
  { id: 'weapon', short: 'The weapon', q: 'What was he killed with, and where did it go?', kind: 'one', points: 2, right: ['whale'], part: { whale0: .5 }, exhibits: 2, enough: 3, options: [
    o('whale', 'The Halden Prize, a bronze whale. It was thrown off Wick Bridge.', ['mk:bridge_stop', 'ev:award', 'ev:parapet']), o('whale0', 'The bronze whale from his own shelf. Its whereabouts aren’t established.', ['ev:award_photo', 'ev:shelf_mark', 'fl:weapon_known']), o('bottle', 'The wine bottle'), o('poker', 'A poker from the fireplace'), o('tool', 'A tool brought by the killer')],
    support: { 'ev:award': 2, 'ev:award_trace': 3, 'ev:shelf_mark': 1, 'ev:award_photo': 1, 'mk:bridge_stop': 2, 'ev:parapet': 1, 'ev:autopsy2': 1, 'ev:autopsy1': 1 } },
  { id: 'glass', short: 'The second glass', q: 'What does the second glass mean?', kind: 'one', points: 3, right: ['staged'], exhibits: 3, enough: 3, options: [
    o('guest', 'The killer drank with Daniel before the attack'), o('staged', 'Nobody drank from it. It was put there afterwards to suggest a guest.'), o('marcus', 'It was Marcus Hale’s, left over from his visit', ['ev:prints_hale', 'st:marcus_visit', 'ev:wine_sale']), o('clairegl', 'Daniel poured it for Claire, expecting her home'), o('none', 'Nothing. It’s just a glass.')],
    support: { 'ev:glassB_dna': 2, 'ev:glassB_prints': 2, 'ev:crystal_set': 2, 'st:claire_crystal': 1, 'ev:rack_prints': 1, 'ev:prints_hale': 1, 'st:marcus_rinse': 1, 'st:jo_crystal': 1, 'st:claire_noglass': 1, 'ev:tray_photo': 2, 'ev:gift_card': 1 } },
  { id: 'lies', short: 'False statements', q: 'Which of these statements were false?', help: 'False doesn’t have to mean guilty.', kind: 'many', points: 3, right: ['jo_night', 'jo_nocall', 'jo_car', 'jo_calder', 'marcus_home', 'claire_bed', 'claire_nocall', 'tom_home', 'ray_home', 'jo_claire_drove'], options: [
    ...[['claire_bed', 'Claire: asleep from ten, slept straight through'], ['jo_night', 'Joanna: neither of us left the house'], ['marcus_home', 'Marcus: didn’t see Daniel after the office'], ['tom_home', 'Tom: at home all evening'], ['ray_home', 'Ray: at home with his wife'], ['claire_nocall', 'Claire: Daniel didn’t call'], ['jo_nocall', 'Joanna: nobody rang on Monday night'], ['jo_car', 'Joanna: Claire’s car never moved'], ['jo_calder', 'Joanna: Marcus brought Calder in'], ['jo_claire_drove', 'Joanna: it was Claire who went out'], ['marcus_visit', 'Marcus: left Daniel alive before half past nine'], ['marcus_notmine', 'Marcus: that isn’t my signature'], ['claire_drive', 'Claire: the drive was empty at ten past eleven'], ['claire_job', 'Claire: in a video interview until five past eleven'], ['claire_crystal', 'Claire: we never used the crystal'], ['tom_casino', 'Tom: at the casino until nearly one'], ['ray_northfield', 'Ray: pouring concrete in Northfield'], ['agnes_car', 'Mrs Whitlow: a long silver car like Claire’s']].map(([id, t]) => o(id, t, 'st:' + id))] },
  { id: 'order', short: 'The evening', q: 'Put the evening in order', help: 'Only the events you have found something about are listed.', kind: 'order', points: 3, right: ['o1', 'o2', 'o3', 'o4', 'o5', 'o6', 'o7', 'o8'], options: [
    o('o5', 'A four-second call to Claire', ['ev:phone_records', 'st:claire_declined']), o('o3', 'Four pages are printed in the study', ['ev:printer_log', 'ev:laptop_exam']), o('o1', 'The visitor with the wine leaves', ['mk:marcus_leaves', 'st:marcus_visit', 'st:agnes_green']), o('o7', 'A hooded customer pays cash at Fenner’s', ['ev:till_roll', 'mk:counter', 'st:dev_woman']), o('o4', 'The silver estate reaches Ashgrove Lane', ['mk:volvo_arrive', 'st:agnes_car']), o('o8', 'A car stops on Wick Bridge', ['mk:bridge_stop']), o('o2', 'Daniel rings a house in Wick Hollow', ['ev:phone_records', 'st:jo_call_msg']), o('o6', 'The phone goes off for good', ['ev:phone_exam', 'ev:phone_records'])] },
  { id: 'others', short: 'Anyone else', q: 'Was anyone else responsible?', kind: 'one', points: 2, right: ['alone'], options: [o('alone', 'No. One person, alone.'), o('claire', 'Claire Mercer helped, or knew'), o('marcus', 'Marcus Hale helped, or knew'), o('jo', 'Joanna Pryce helped, or knew', 'pe:jo'), o('unsure', 'I can’t rule it out')] },
  { id: 'x_claire', about: 'claire', q: 'Why not Claire Mercer?', kind: 'rebut', points: 0, right: [], exhibits: 2, enough: 3, support: { 'ev:museum_call': 3, 'ev:tablet_log': 2, 'mk:height': 2, 'st:dev_tall': 1, 'st:claire_seat': 1, 'ev:bg_claire': 1, 'ev:shoes_dna': 2, 'ev:jo_dna': 1, 'st:claire_job': 1 } },
  { id: 'x_marcus', about: 'marcus', q: 'Why not Marcus Hale?', kind: 'rebut', points: 0, right: [], exhibits: 2, enough: 3, support: { 'mk:marcus_bar': 3, 'mk:brandt': 3, 'st:leo_marcus': 2, 'ev:bar_tab': 1, 'fl:sylvia_confirms': 1, 'ev:signature_report': 1, 'ev:lisbon': 1, 'mk:marcus_leaves': 2, 'st:agnes_green': 1, 'ev:laptop_exam': 1, 'ev:nina_sms': 1, 'st:nina_text': 1, 'ev:phone_records': 1 } },
  { id: 'x_jo', about: 'jo', q: 'Why not Joanna Pryce?', kind: 'rebut', points: 0, right: [], exhibits: 2, enough: 3, support: {} },
  { id: 'x_tom', about: 'tom', q: 'Why not Tom Mercer?', kind: 'rebut', points: 0, right: [], exhibits: 2, enough: 2, support: { 'ev:casino_log': 3, 'ev:casino_chip': 1, 'st:tom_casino': 1 } },
  { id: 'x_ray', about: 'ray', q: 'Why not Ray Dunmore?', kind: 'rebut', points: 0, right: [], exhibits: 2, enough: 2, support: { 'ev:docket_call': 3, 'ev:docket': 2, 'ev:boot_match': 1, 'mk:ray_shop': 1, 'mk:ray_van': 1, 'st:ray_sunday': 1, 'st:ray_northfield': 1 } },
];

export const judge: CaseFile['judge'] = ({ accused, score, support, strength, factual, has }) => {
  if (accused === 'claire') return support('who') >= .6 && !has({ any: ['ev:museum_call', 'ev:tablet_log'] }) ? 'wrongful' : 'incorrect';
  if (accused !== 'jo') return 'incorrect';
  const who = support('who');
  if (who < .3) return 'returned';
  if (who < .55 || strength < .42) return 'insufficient';
  return score('motive') === 1 && score('others') === 1 && support('x_claire') >= .6 && strength >= .65 && factual >= .6 ? 'full' : 'lesser';
};

export const outcomes: Outcome[] = [
  { id: 'full', title: 'Convicted of murder', head: 'SISTER‑IN‑LAW GUILTY OF ARCHITECT’S MURDER', sub: 'Jury out for less than three hours', text: 'The defence had a theory for the car, a theory for the coat and a theory for the money. They had nothing that covered all three. Joanna Pryce was sentenced to twenty-two years.' },
  { id: 'lesser', title: 'Convicted of manslaughter', head: 'MERCER: JURY REJECTS MURDER CHARGE', sub: 'Eleven years for bookkeeper', text: 'The jury believed that Joanna Pryce was in that room. They weren’t sure enough of the rest: why she went, or what she did afterwards and meant by it. Eleven years. Claire Mercer left before the sentence was read.' },
  { id: 'insufficient', title: 'The right name, not enough proof', head: 'NO CHARGES IN MERCER CASE', sub: 'Prosecutor cites “gaps”', text: 'You were right. The prosecutor thinks so too; she said it with the door closed. But thinking isn’t a case. Joanna Pryce went back to Mill Lane, and Claire went back with her, because nobody was allowed to tell her why she shouldn’t.' },
  { id: 'returned', title: 'Returned for further investigation', head: 'MERCER FILE SENT BACK TO POLICE', sub: 'Inquiry “continuing”', text: 'The prosecutor read it twice and sent it back. “You’ve given me a name,” she wrote. “Now give me a reason to believe it.”' },
  { id: 'unresolved', title: 'Unresolved', head: 'ARCHITECT’S DEATH: NEW TEAM TAKES OVER', sub: '“Fresh eyes”, says Chief', text: 'The boxes went down the corridor on a trolley. The new team began where you had: with two glasses on a table.' },
  { id: 'incorrect', title: 'The wrong person', head: 'MERCER CASE COLLAPSES', sub: 'Accused walks free', text: 'It lasted nine days. Then somebody did what you could have done, and checked where your suspect had been. The charges were dropped on a Thursday afternoon, and nobody has been charged since.' },
  { id: 'wrongful', title: 'A wrongful conviction', head: 'WIDOW GUILTY', sub: 'Claire Mercer jailed for life', text: 'Her car, her coat, her gloves, her key. The jury took a day. Her sister wept in the gallery, and came to visit every month. Fourteen months later an email arrived from Wellington, from someone who’d only just heard. “I don’t understand,” it began. “She was talking to me.”' },
];

export const resolution: Slide[] = [
  { img: 'night_ext', cap: 'Ashgrove Lane, Monday 13 November', text: 'This is what happened.' },
  { img: 'office_accounts', text: 'For twenty-six months Joanna Pryce had been paying a company that didn’t exist. Calder Survey Services was a letterhead, a post box, and her dead mother’s name. $86,420 had gone through it.', cap: 'Mercer Hale Architects' },
  { img: 'pryce_drive', text: 'All of it went into the mortgage on 3 Mill Lane. She’d told Claire that the house was safe. It was easier to keep it that way than to tell her the truth.', cap: 'Wick Hollow' },
  { img: 'office_daniel', text: 'On Monday afternoon Daniel found the invoices, saw the initials MH, and accused the wrong man. Joanna was at the next desk. She heard all of it, and went home with a headache.', clip: ['lobby', 'e2'] },
  { img: 'mercer_living', text: 'Marcus Hale came that evening with a bottle. He had his own secret: he was selling up. But he hadn’t taken a cent. They talked it out, had a glass each, and hugged on the step. Daniel rinsed the glass, as he always did.', clip: ['doorbell', 'a3'], quote: ['Marcus Hale', 'He was alive, and he was smiling.'] },
  { img: 'mercer_study', text: 'If it wasn’t Marcus, there was only one other person it could be. At 21:41 Daniel rang Mill Lane. He didn’t shout. He gave Joanna until the morning to tell Claire herself.', cap: '21:41' },
  { img: 'pryce_hall', text: 'Upstairs, Claire had her headphones on and a museum in Wellington on the screen. She’d told nobody. Downstairs, Claire’s car was blocking Joanna’s. So Joanna took Claire’s coat off the hook, with the keys and the gloves in the pocket.', cap: '21:59', quote: ['Claire Mercer', 'I pressed decline.'] },
  { img: 'bridge_span', text: 'She drove over Wick Bridge, past Fenner’s, and into Ashgrove Lane.', clip: ['bridgecam', 'd1'] },
  { img: 'night_ext', text: 'She let herself in. She asked him for a year. He said no, not because of the money, but because of Claire. Then he turned his back to ring his wife.', clip: ['doorbell', 'a5'], cap: '22:36 (the doorbell said 22:48)' },
  { img: 'night_living', text: 'The call lasted four seconds. The nearest thing to hand was the prize he’d always been embarrassed by.', cap: '22:49' },
  { img: 'night_table', text: 'Then she thought. Everyone knew that he’d quarrelled with a man that day. A man would have had a drink. So she poured a second glass: the crystal she’d given them for their wedding. She didn’t know that they’d never once used it.', cap: 'The second glass' },
  { img: 'fenner_fore', text: 'The fuel light came on. Ten dollars of diesel, in cash, and a carrier bag in the bin by pump two. She walked past a strip of tape that’s on the door of every shop in the country, and it measured her.', clip: ['shopcam', 'c2'], cap: '23:26' },
  { img: 'bridge_span', text: 'She stopped on the bridge for just over a minute.', clip: ['bridgecam', 'd3'], cap: '23:40' },
  { img: 'pryce_drive', text: 'At ten past eleven Claire had come down for a glass of water, and looked out at an empty drive. She decided that she must have been mistaken. It was her sister.', quote: ['Claire Mercer', 'My car wasn’t there.'] },
  { img: 'night_table', text: 'Everyone in this case had lied to you by Tuesday night: about a job, a bet, a floor in Northfield, a handshake with a rival. Only one of them had lied about a glass.' },
];

export const epilogue = [
  { who: 'claire', text: 'Wellington offered her the job in December. She took it. She sold Ashgrove Lane to a family with three children, and left the crystal in the sideboard. She’d lied to you about sleeping because she hadn’t told Daniel, and then it was too late to.' },
  { who: 'jo', text: 'She had meant to put it back. She said so in her first interview, and again in her last. She wrote to Claire every week. She never had a reply.' },
  { who: 'marcus', text: 'He tore up the sale. The practice is called Mercer Hale Okafor now. He lied because he was the last friend to see Daniel, and he knew how that sounded.' },
  { who: 'tom', text: 'A year in March since his last bet. Claire wouldn’t take the eighteen thousand. He pays it into a scholarship for sound engineers instead, forty dollars at a time.' },
  { who: 'ray', text: 'He finished Kestrel Row, fire-stopping and all. He settled with the tax office. He told his wife about the cash jobs, and says that the tax office was easier.' },
  { who: 'nina', text: 'She kept the text. She qualified in the spring. She checks everything twice, and she asks out loud.' },
  { who: 'agnes', text: 'Her son came and put the doorbell right. She told him that she preferred it fast.' },
  { who: 'dev', text: 'He passed pharmacy with distinction. Fenner’s still has the height strip.' },
  { who: 'daniel', text: 'The Maritime Centre put his name on the north door. Underneath, very small, somebody has scratched a whale.' },
];

export const missed = [
  { key: 'mk:patrol', text: 'The doorbell clock was twelve minutes fast. The patrol car that arrived at 07:29 shows up on it at 07:41.' },
  { key: 'ev:glassB_dna', text: 'Nobody had ever drunk from the second glass.' },
  { key: 'ev:crystal_set', text: 'The second glass came out of a dusty wedding set that had never been used.' },
  { key: 'st:marcus_visit', text: 'Marcus Hale brought the wine, and left Daniel alive.' },
  { key: 'mk:marcus_bar', text: 'The Lantern’s camera had Marcus Hale there from 21:55.' },
  { key: 'st:claire_job', text: 'Claire was awake, in a job interview, at the minute Daniel died.' },
  { key: 'ev:calder_register', text: 'Calder Survey Services was registered to a dead woman.' },
  { key: 'ev:bank_calder', text: 'Calder’s money paid one mortgage.' },
  { key: 'ev:phone_records', text: 'Daniel’s last long call was to Joanna’s landline.' },
  { key: 'mk:height', text: 'The height strip at Fenner’s showed that the customer in Claire’s coat was far too tall to be Claire.' },
  { key: 'ev:gloves', text: 'The gloves and the phone sat in the bin by pump two until Thursday morning.' },
  { key: 'mk:bridge_stop', text: 'The camera on Wick Bridge saw the car stop, and something go over.' },
  { key: 'ev:award', text: 'The bronze whale was in ten feet of water under the bridge.' },
  { key: 'st:claire_drive', text: 'Claire looked out at ten past eleven, and her car wasn’t there.' },
  { key: 'ev:notebook', text: 'Daniel’s notebook showed what he’d decided to do about it.' },
];

export const briefing: Slide[] = [
  { img: 'night_ext', cap: 'Tuesday 14 November, 07:18', text: 'A woman rings the police from a quiet lane on the edge of Halden. She’s come home from a night at her sister’s. Her husband is on the living-room floor.' },
  { img: 'mercer_living', cap: '14 Ashgrove Lane', text: 'Daniel Mercer, 42, architect. Head injuries. The front door wasn’t forced. His wallet is in his pocket. His phone is missing.' },
  { img: 'mercer_table', cap: 'The coffee table', text: 'A bottle of wine, two glasses, both part full. Somebody sat down with him.' },
  { img: 'hq_office', cap: 'Halden Central, 08:10', text: '“Morning, Detective. Iris Dunne. I’m your sergeant; the good mug’s mine. We’ve got five days. His business partner has already rung to say they had a row, and the neighbour saw a car. I’ve put the file on your desk.”' },
];
