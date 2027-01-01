import type { CaseFile } from '../../engine/types';
import spots from '../spots.json';
import { people } from './people';
import { statements } from './statements';
import { locations, roads } from './locations';
import { evidence } from './evidence';
import { calls, events, footage, hints, insights, leads, opinions, requests, warrants } from './work';
import { briefing, claims, epilogue, judge, missed, outcomes, resolution } from './ending';

export const room314: CaseFile = {
  id: 'room-314', no: '03', title: 'Room 314', concept: 'A death in a hotel', pitch: 'A locked room, sixty guests, and a film that shows where everybody was. Nearly everybody.', cover: 'alder_ext', length: '30 to 40 minutes', spots, about: { who: 'leonard', line: 'Found in room 314 on Sunday morning.' }, ref: '24-04-0117', day1: 'Sunday 14 April', firstDay: 5, days: 2,
  start: 'D1 08:40', startLoc: 'alder', hq: 'hq', briefing,
  begin: { ev: ['report', 'celia_first', 'hotel_note'], pe: ['leonard', 'celia', 'oskar', 'iris'], loc: ['hq', 'alder'] },
  people, locations, roads, inside: { box: [45, 11, 37, 30], label: 'INSIDE ALDER HOUSE' }, evidence, statements, requests, calls, footage, events, leads, hints, insights, warrants, opinions,
  claims, culprit: 'graham', judge, outcomes, resolution, epilogue, missed,
};
