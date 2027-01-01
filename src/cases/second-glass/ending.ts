import type { Outcome, Slide } from '../../engine/types';
/** SPOILERS. */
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
  { img: 'office_accounts', text: 'For twenty-six months Joanna Pryce had been paying a company that didn’t exist. Calder Survey Services was a letterhead and her dead mother’s name. $86,420 had gone through it, all of it into the mortgage on 3 Mill Lane.', cap: 'Mercer Hale Architects' },
  { img: 'office_studio', text: 'On Monday afternoon Daniel found the invoices, saw the initials MH, and accused the wrong man. Joanna was ten feet away. She went home with a headache.' },
  { img: 'mercer_living', text: 'Marcus Hale came that evening with a bottle. He had his own secret: he was selling up. But he hadn’t taken a cent. They had a glass each, and hugged on the step. Daniel rinsed the glass, as he always did.', clip: ['doorbell', 'a3'], quote: ['Marcus Hale', 'He was alive, and he was smiling.'] },
  { img: 'mercer_study', text: 'If it wasn’t Marcus, there was only one other person it could be. Daniel rang Mill Lane. He didn’t shout. He gave Joanna until the morning to tell Claire herself.', cap: '21:41' },
  { img: 'pryce_hall', text: 'Upstairs, Claire had a museum in Wellington on the screen, and had told nobody. Her car was blocking Joanna’s. So Joanna took Claire’s coat off the hook, with the keys and the gloves in the pocket.', cap: '21:59' },
  { img: 'night_ext', text: 'She let herself in, and asked him for a year. He said no, not because of the money, but because of Claire. Then he turned his back to ring his wife.', clip: ['doorbell', 'a5'], cap: '22:36 (the doorbell said 22:48)' },
  { img: 'night_living', text: 'The call lasted four seconds. The nearest thing to hand was the prize he’d always been embarrassed by.', cap: '22:49', quote: ['Claire Mercer', 'I pressed decline.'] },
  { img: 'night_table', text: 'Everyone knew he’d quarrelled with a man that day, and a man would have had a drink. So she poured a second glass: the crystal she’d given them for their wedding. She didn’t know that they’d never once used it.', cap: 'The second glass' },
  { img: 'fenner_fore', text: 'The fuel light came on. She paid cash, left a carrier bag in the bin, and walked past a strip of tape that’s on the door of every shop in the country. It measured her.', clip: ['shopcam', 'c2'], cap: '23:26' },
  { img: 'bridge_span', text: 'She stopped on the bridge for just over a minute. By then Claire had come down for a glass of water, looked out at an empty drive, and decided she must have been mistaken. It was her sister.', clip: ['bridgecam', 'd3'], cap: '23:40' },
];

export const epilogue = [
  { who: 'claire', text: 'Wellington offered her the job in December. She took it, and left the crystal in the cupboard. She’d lied to you about sleeping because she hadn’t told Daniel, and then it was too late to.' },
  { who: 'jo', text: 'She had meant to put it back. She said so in her first interview, and again in her last. She wrote to Claire every week. She never had a reply.' },
  { who: 'marcus', text: 'He tore up the sale. The practice is called Mercer Hale Okafor now. He lied because he was the last friend to see Daniel, and he knew how that sounded.' },
  { who: 'tom', text: 'A year in March since his last bet. Claire wouldn’t take the eighteen thousand, so he pays it into a scholarship for sound engineers, forty dollars at a time.' },
  { who: 'nina', text: 'She qualified in the spring. She checks everything twice, and she asks out loud.' },
  { who: 'agnes', text: 'Her son came and put the doorbell right. She told him that she preferred it fast.' },
];

export const missed = [
  { key: 'ev:glassB_exam', text: 'Nobody had ever drunk from the second glass.' },
  { key: 'ev:crystal_set', text: 'The second glass came out of a dusty wedding set that had never been used.' },
  { key: 'mk:patrol', text: 'The doorbell clock was twelve minutes fast. The patrol car that arrived at 07:29 shows up on it at 07:41.' },
  { key: 'st:marcus_visit', text: 'Marcus Hale brought the wine, and left Daniel alive.' },
  { key: 'st:claire_job', text: 'Claire was awake, in a job interview, at the minute Daniel died.' },
  { key: 'ev:phone_records', text: 'Daniel’s last long call was to Joanna’s landline.' },
  { key: 'ev:calder_register', text: 'Calder Survey Services was registered to a dead woman.' },
  { key: 'ev:bank_calder', text: 'Calder’s money paid one mortgage.' },
  { key: 'mk:height', text: 'The height strip at Fenner’s showed that the customer in Claire’s coat was far too tall to be Claire.' },
  { key: 'ev:gloves', text: 'The gloves and the phone sat in the bin by pump two until Wednesday morning.' },
  { key: 'mk:bridge_stop', text: 'The camera on Wick Bridge saw the car stop, and something go over.' },
  { key: 'st:claire_drive', text: 'Claire looked out at ten past eleven, and her car wasn’t there.' },
];

export const briefing: Slide[] = [
  { img: 'mercer_ext', cap: 'Ashgrove Lane, Tuesday 14 November, 08:10', text: 'A quiet lane on the edge of Halden. A woman came home from a night at her sister’s and found her husband on the living-room floor.' },
];
