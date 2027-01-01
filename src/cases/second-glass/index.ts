import type { CaseFile } from '../../engine/types';
import spots from '../spots.json';
import { people } from './people';
import { statements } from './statements';
import { locations, roads } from './locations';
import { evidence } from './evidence';
import { calls, events, footage, hints, insights, leads, opinions, requests, warrants } from './work';
import { briefing, epilogue, missed, outcomes, resolution } from './ending';
import { ask3, proof, wrongful } from './proof';

export const secondGlass: CaseFile = {
  id: 'second-glass', no: '02', title: 'The Second Glass', concept: 'A death in a quiet lane', pitch: 'An architect is found dead at home. There’s wine on the table, and two glasses.', cover: 'mercer_ext', length: '30 to 40 minutes', spots, about: { who: 'daniel', line: 'Found at home on Tuesday morning.' }, ref: '23-11-0418', day1: 'Tuesday 14 November', days: 2,
  start: 'D1 08:10', startLoc: 'mercer', hq: 'hq', briefing,
  begin: { ev: ['report', 'wife_prelim', 'neighbour_note', 'hale_call'], pe: ['daniel', 'claire', 'marcus', 'agnes', 'iris', 'cho'], loc: ['hq', 'mercer'] },
  people, locations, roads, evidence, statements, requests, calls, footage, events, leads, hints, insights, warrants, opinions,
  proof, culprit: 'jo', wrongful, ask3, outcomes, resolution, epilogue, missed,
};
