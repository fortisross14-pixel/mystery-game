import type { CaseFile } from '../engine/types';
import { secondGlass } from './second-glass';
import { lastSeen } from './last-seen';
import { room314 } from './room-314';
/** Every case there is. Add one by adding its file here. Nothing else in the game needs to know. */
export const WRITTEN: CaseFile[] = [secondGlass, lastSeen, room314];
/** Written, but still waiting for pictures: left out of the game until their names come off this list. */
const WAITING = ['last-seen', 'room-314'];
export const CASES = WRITTEN.filter((c) => !WAITING.includes(c.id));
export const caseOf = (id: string) => CASES.find((c) => c.id === id) ?? CASES[0];
