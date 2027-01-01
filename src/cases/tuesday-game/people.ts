import type { Person } from '../../engine/types';
import { HELPER } from '../helper';
import { hugh, neil, norah } from './talk';
export const people: Person[] = [
  { id: 'edwin', name: 'Edwin Farrow', age: 68, job: 'Retired stamp dealer', addr: '9 Mulberry Lane', role: 'Victim', portrait: 'edwin', rel: 'Found dead in his armchair', bio: [{ text: 'Lived by himself. Stamps, chess on Tuesdays, and a nephew he’d brought up.' }, { cond: 'ev:letter', text: 'Had been sold a forgery, and was giving somebody until Wednesday to put it right.' }] },
  { id: 'neil', name: 'Neil Farrow', age: 34, job: 'Bus driver', addr: 'Canal Row, Abbeyside', role: 'Nephew', portrait: 'neil', rel: 'Found the body', suspect: { any: ['st:neil_row', 'st:neil_key', 'ev:iou', 'ev:calendar_q', 'mk:g_young'] }, bio: [{ text: 'Brought up by his uncle from the age of nine. Has a key.' }, { cond: { any: ['ev:iou', 'st:neil_row'] }, text: 'Owed him £2,000, and asked for more on Monday.' }, { cond: 'ev:depot_log', text: 'Was driving a bus until 22:31 on Tuesday.' }], ...neil },
  { id: 'hugh', name: 'Hugh Pellow', age: 69, job: 'Retired bank clerk', addr: 'Abbey Court, Abbeyside', role: 'Friend', portrait: 'hugh', rel: 'Played chess with the victim', height: '5′10″', suspect: { any: ['ev:scorebook', 'ev:album', 'ev:chess_photo', 'ev:calendar_q', 'st:neil_pours'] }, bio: [{ text: 'Played chess with Edwin Farrow every Tuesday for eleven years.' }, { cond: { any: ['ev:album', 'ev:society'] }, text: 'Sold him a stamp in March.' }], ...hugh },
  { id: 'norah', name: 'Norah Garrity', age: 71, job: 'Shopkeeper', role: 'Owns Garrity Hardware', portrait: 'norah', rel: 'Sold the mole bait', bio: [{ text: 'Has had the shop since 1979. Can tell you the price of anything.' }], ...norah },
  HELPER,
];
