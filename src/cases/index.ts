import type { CaseFile } from '../engine/types';
import { secondGlass } from './second-glass';
import { lastSeen } from './last-seen';
import { room314 } from './room-314';
/** Add a case by adding its file here. Nothing else in the game needs to know. */
export const CASES: CaseFile[] = [secondGlass, lastSeen, room314];
export const caseOf = (id: string) => CASES.find((c) => c.id === id) ?? CASES[0];
