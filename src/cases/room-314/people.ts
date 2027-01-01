import type { Person } from '../../engine/types';
import { HELPER } from '../helper';
import { celia, dominic, graham, helene, ines, marisol, oskar, theo } from './talk';

export const people: Person[] = [
  { id: 'leonard', name: 'Leonard Voss', age: 61, job: 'Tournament organiser', addr: 'Linden Terrace', role: 'Victim', portrait: 'leonard', rel: 'Found dead in room 314', height: '5′10″',
    bio: [{ text: 'Had run the Alder Open for nineteen years. Everyone owed him a favour, and he owed everyone money.' }, { cond: 'ev:prize_bank', text: 'Had spent nearly all of the prize fund.' }, { cond: { any: ['st:ines_swap', 'ev:night_book'] }, text: 'Gave his room to a player whose window wouldn’t shut.' }] },
  { id: 'celia', name: 'Celia Voss', age: 54, job: 'Translator', role: 'Leonard’s wife', portrait: 'celia', rel: 'Wife, in room 404', suspect: { any: ['st:celia_slept', 'ev:switchboard', 'ev:bg_celia', 'st:celia_leaving'] }, bio: [{ text: 'Married for twenty-eight years. They took separate rooms.' }, { cond: { any: ['st:celia_leaving', 'ev:solicitor'] }, text: 'Was planning to leave him.' }], ...celia },
  { id: 'ines', name: 'Ines Duarte', age: 29, job: 'Chess player', role: 'Was leading the tournament', portrait: 'ines', rel: 'Changed rooms with Leonard', bio: [{ text: 'Came from Porto for the weekend. Writes everything down, in green ink.' }], ...ines },
  { id: 'graham', name: 'Graham Rusk', age: 50, job: 'Manages his son', addr: 'Room 207', role: 'Theo’s father', portrait: 'graham', rel: 'In the ballroom on Saturday', height: '5′9″', suspect: { any: ['mk:graham_leaves', 'mk:seat_empty', 'mk:graham_back', 'st:helene_warned', 'st:theo_moves', 'st:theo_empty', 'ev:switchboard', 'ev:jumper', 'ev:jumper_exam', 'ev:bg_graham', 'st:mari_towels', 'ev:engine', 'st:graham_slip'] },
    bio: [{ text: 'Goes to every tournament. Always sits in the same place.' }, { cond: 'ev:bg_graham', text: 'Sold his business to manage Theo. Has remortgaged twice.' }], ...graham },
  { id: 'theo', name: 'Theo Rusk', age: 19, job: 'Chess player', addr: 'Room 207', role: 'Played at board one', portrait: 'theo', rel: 'At the board all evening', bio: [{ text: 'Lost to Ines Duarte on Saturday night, at 23:38.' }, { cond: 'st:theo_moves', text: 'Has been sent his moves since October.' }], ...theo },
  { id: 'dominic', name: 'Dominic Fane', age: 47, job: 'Chairman, Fane & Co.', role: 'Paid for the tournament', portrait: 'dominic', rel: 'Argued with Leonard', suspect: { any: ['ev:accounts', 'st:dom_home', 'ev:copier', 'ev:prize_bank'] }, bio: [{ text: 'Builds car parks. Put £40,000 into the prize fund.' }], ...dominic },
  { id: 'marisol', name: 'Marisol Vega', age: 44, job: 'Housekeeper, Alder House', role: 'Looks after the second and third floors', portrait: 'marisol', rel: 'Hotel staff', suspect: { any: ['ev:doorlog', 'ev:passcard', 'st:mari_card'] }, bio: [{ text: 'Six years at the hotel. Has a daughter at college, and no savings.' }, { cond: 'ev:bg_marisol', text: 'Was on the 22:11 bus.' }], ...marisol },
  { id: 'oskar', name: 'Oskar Lund', age: 58, job: 'Night manager, Alder House', role: 'Was on duty', portrait: 'oskar', rel: 'Hotel staff', bio: [{ text: 'Nineteen years of nights. Keeps his own book, and doesn’t trust the computer.' }], ...oskar },
  { id: 'helene', name: 'Helene Aubry', age: 60, job: 'Chess arbiter', role: 'In charge of the games', portrait: 'helene', rel: 'In the ballroom on Saturday', bio: [{ text: 'Has sent home two champions and a bishop.' }], ...helene },
  HELPER,
];
