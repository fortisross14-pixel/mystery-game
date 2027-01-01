/** SPOILERS. The fixed truth of the case. Written first; everything else is derived from it and tested against it. */
export const TRUTH = {
  culprit: 'jo',
  /** who, where, from, to, what */
  moves: [
    ['daniel', 'office', 'D0 08:40', 'D0 17:12'], ['daniel', 'mercer', 'D0 17:34', 'D1 07:29'],
    ['claire', 'pryce', 'D0 18:00', 'D1 06:35'], ['claire', 'mercer', 'D1 07:12', 'D1 08:00'],
    ['marcus', 'office', 'D0 09:00', 'D0 19:30'], ['marcus', 'mercer', 'D0 20:14', 'D0 21:27'], ['marcus', 'lantern', 'D0 21:55', 'D0 23:40'],
    ['jo', 'office', 'D0 09:00', 'D0 16:50'], ['jo', 'pryce', 'D0 17:48', 'D0 21:59'], ['jo', 'bridge', 'D0 22:11', 'D0 22:11'], ['jo', 'fenner', 'D0 22:20', 'D0 22:20'],
    ['jo', 'mercer', 'D0 22:36', 'D0 23:08'], ['jo', 'fenner', 'D0 23:24', 'D0 23:31'], ['jo', 'bridge', 'D0 23:40', 'D0 23:41'], ['jo', 'pryce', 'D0 23:53', 'D1 08:30'],
  ] as [string, string, string, string][],
  death: 'D0 22:49',
  doorbellFast: 12,
  story: [
    'Joanna Pryce has billed Mercer Hale through a company that does not exist for twenty-six months: $86,420, all of it into the mortgage on the house she and Claire grew up in.',
    'On Monday Daniel sees the invoices, sees the initials MH, and accuses Marcus. Marcus is innocent and comes that night with a bottle to say so. They part as friends at 21:27. Daniel rinses his glass.',
    'Daniel works out who must have opened the account. At 21:41 he rings Joanna at home and gives her until morning to tell Claire herself.',
    'Claire is upstairs at Joanna’s with headphones on, waiting for a job interview in Wellington that she has told nobody about. Her Volvo is blocking Joanna’s car, so Joanna puts on Claire’s coat, with the keys in its pocket, and drives Claire’s car.',
    'She lets herself in with Claire’s key. She asks for a year. He says he is going to call Claire, and turns away to do it. The call lasts four seconds.',
    'She takes the phone and the printed ledger. Everyone knows he quarrelled with a man that day, so she sets out a second glass to give him a visitor: the crystal she gave them as a wedding present. She does not know they never used it.',
    'The fuel light comes on. She stops at Fenner’s, pays cash, and bins Claire’s gloves and the phone. She throws the bronze whale off Wick Bridge.',
    'At ten past eleven Claire goes down for water and sees an empty driveway.',
  ],
};
