import type { CaseFile } from '../../engine/types';
import spots from '../spots.json';
import { people } from './people';
import { statements } from './statements';
import { locations, roads } from './locations';
import { evidence } from './evidence';
import { calls, events, footage, hints, insights, leads, opinions, requests, warrants } from './work';
import { briefing, epilogue, missed, outcomes, resolution } from './ending';
import { ask3, proof, wrongful } from './proof';

export const lastSeen: CaseFile = {
  id: 'last-seen', no: '03', title: 'Last Seen at 9:42', concept: 'A woman leaves a restaurant', pitch: 'A woman walks out of a restaurant and never reaches her car. Three cameras were watching.', cover: 'night_orsino', length: '30 to 40 minutes', spots, about: { who: 'elena', line: 'Missing since Thursday night.' }, ref: '24-02-0031', day1: 'Friday 2 February', firstDay: 3, days: 2,
  start: 'D1 08:10', startLoc: 'orsino', hq: 'hq', briefing,
  begin: { ev: ['report', 'voicemail', 'hannah_first', 'staff_note'], pe: ['elena', 'hannah', 'matteo', 'vittorio', 'iris'], loc: ['hq', 'orsino'] },
  people, locations, roads, evidence, statements, requests, calls, footage, events, leads, hints, insights, warrants, opinions,
  proof, culprit: 'matteo', wrongful, ask3, outcomes, resolution, epilogue, missed,
};
