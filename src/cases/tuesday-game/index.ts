import type { CaseFile } from '../../engine/types';
import spots from '../spots.json';
import { people } from './people';
import { statements } from './statements';
import { locations, roads } from './locations';
import { evidence } from './evidence';
import { calls, coach, events, footage, hints, insights, leads, opinions, requests, warrants } from './work';
import { briefing, epilogue, missed, outcomes, resolution } from './ending';
import { ask3, intro, meet, proof, wrongful } from './proof';
/** The first case. It's short, and it teaches the game. */
export const tuesdayGame: CaseFile = {
  id: 'tuesday-game', no: '01', title: 'The Tuesday Game', concept: 'A short first case', pitch: 'Two old friends, a game of chess, and a glass that nobody touched. Your sergeant will show you how things work.', cover: 'farrow_table', length: '10 to 15 minutes', spots, about: { who: 'edwin', line: 'Found in his armchair on Wednesday morning.' }, ref: '24-02-0031', day1: 'Wednesday 7 February', firstDay: 1, days: 1,
  start: 'D1 08:00', startLoc: 'farrow', hq: 'hq', briefing,
  begin: { ev: ['farrow_report'], pe: ['edwin', 'iris'], loc: ['hq', 'farrow'] },
  people, locations, roads, evidence, statements, requests, calls, footage, events, leads, hints, insights, warrants, opinions, coach,
  proof, culprit: 'hugh', wrongful, intro, ask3, meet, outcomes, resolution, epilogue, missed,
};
