import type { CaseFile } from '../engine/types';
import { secondGlass } from './second-glass';
/** Add a case by adding its file here. Nothing else in the game needs to know. */
export const CASES: CaseFile[] = [secondGlass];
export const caseOf = (id: string) => CASES.find((c) => c.id === id) ?? CASES[0];
