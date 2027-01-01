import type { CaseFile, Proof } from '../../engine/types';
import { pts } from '../../engine/evaluate';
/** SPOILERS. What each clue is worth on the board, in points out of 100 for its column. */
export const proof: Proof = {
  graham: {
    motive: pts('ev:tablet 26 st:helene_warned 24 st:theo_moves 24 ev:ear_exam 18 ev:engine 20 st:ines_knew 20 st:helene_told 14 ev:bg_graham 16 ev:rating 12 ev:button 14 ev:earpiece 12 ev:gamelog 10 st:graham_slip 6'),
    means: pts('ev:jumper_exam 32 ev:card_exam 18 ev:clock_exam 16 st:mari_towels 16 ev:passcard 12 st:mari_lost 14 ev:doorlog 10 st:oskar_rang 12 ev:switchboard 12 st:graham_slip 10 ev:slip 8 ev:jumper 8 ev:bedclock 8 ev:night_book 6 ev:chute_smear 6 st:ines_swap 6 st:oskar_swap 6 ev:roomlist 6 ev:stairs 6 ev:clocksheet 6 ev:sleeve 4 ev:roomcard 4 ev:thanks_note 4 ev:dent 4 ev:autopsy 4 ev:bg_marisol 4 st:celia_notold 2'),
    opportunity: pts('st:theo_empty 26 mk:graham_leaves 20 mk:seat_empty 16 st:helene_delay 14 ev:federation 14 ev:stairs 14 ev:engine 14 ev:gamelog 14 st:ines_empty 16 st:graham_out 14 ev:poster 12 mk:graham_back 10 ev:doorlog 12 ev:jumper_exam 10 ev:bedclock 8 ev:clock_exam 6 ev:ear_exam 6 mk:graham_seat 4 st:graham_chair 4 ev:autopsy 4 ev:switchboard 4'),
  },
  marisol: {
    motive: pts('ev:bg_marisol -10'),
    means: pts('ev:doorlog 22 ev:passcard 18 ev:card_exam 8 ev:bedclock 6 ev:clock_exam 6 ev:autopsy 4 ev:chute_smear 4 st:mari_lost -15 ev:jumper_exam -40'),
    opportunity: pts('st:mari_card 16 ev:doorlog 14 ev:bedclock 6 ev:clocksheet -70 ev:bg_marisol -70 ev:night_book -40'),
  },
  celia: {
    motive: pts('ev:bg_celia 20 st:celia_leaving 14'),
    means: pts('ev:bedclock 6 ev:clock_exam 5 ev:autopsy 4 ev:pills 4 ev:doorlog -20 st:celia_notold -15'),
    opportunity: pts('ev:celia_first 8 st:celia_slept 12 st:celia_heard 6 ev:bedclock 6 ev:solicitor -80 ev:switchboard -50'),
  },
  dominic: {
    motive: pts('ev:accounts 28 ev:prize_bank 24 ev:bar_bill 6'),
    means: pts('ev:bedclock 6 ev:clock_exam 5 ev:autopsy 4 ev:doorlog -10'),
    opportunity: pts('st:dom_home 14 ev:bar_bill 6 st:oskar_fane 8 ev:bedclock 6 ev:copier -80 st:dom_office -20'),
  },
};
export const wrongful: CaseFile['wrongful'] = [{ who: 'marisol', unless: { any: ['ev:clocksheet', 'ev:bg_marisol', 'ev:night_book'] } }];
export const ask3: CaseFile['ask3'] = [
  { id: 'who', q: 'Who was he?', a: ['Leonard Voss. He ran the chess tournament. Posters, prizes, the lot.', 'His wife Celia’s staying too. Separate rooms. She says he snores.'] },
  { id: 'how', q: 'How did he die?', a: ['Somebody hit him with his own alarm clock, in the dark by the look of it. Once.', 'The door was locked when they found him. In a hotel, that only means that somebody had a card.'] },
  { id: 'start', q: 'Who was in the building?', a: ['Sixty guests, and the front door was locked at eleven. They’re all still here, and they all want to go home.', 'The last round was going on in the ballroom at the time, and every minute of it was filmed. I’d have a look at the door log for 314, too.'] },
];
