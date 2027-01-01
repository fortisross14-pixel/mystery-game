/** SPOILERS. The fixed truth of the case. Edwin Farrow bought a forged stamp from his oldest friend, and was going to say so. The friend put mole bait in the port, and poured. */
export const TRUTH = {
  culprit: 'hugh',
  moves: [
    ['neil', 'farrow', 'D-1 18:00', 'D-1 18:25'], ['neil', 'shop', 'D-1 16:50', 'D-1 16:56'], ['hugh', 'shop', 'D-1 11:20', 'D-1 11:26'],
    ['edwin', 'farrow', 'D0 08:00', 'D0 23:00'], ['hugh', 'farrow', 'D0 19:30', 'D0 21:15'],
  ].sort((a, b) => a[2].localeCompare(b[2])) as [string, string, string, string][],
  when: 'D0 23:00',
};
