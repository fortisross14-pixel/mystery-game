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
export const intro = ['Leonard Voss, 61. He ran the chess tournament. Posters, prizes, the lot. Housekeeping found him at five past eight this morning, in bed, in 314.', 'Somebody hit him with the bedside clock. Once. The door was locked. In a hotel, that only means that somebody had a card.', 'Sixty guests, and the front door was shut at eleven. They’re all still here, and they all want to go home.'];
export const meet: CaseFile['meet'] = { pe: 'celia', text: 'His wife’s in the lounge. Celia. They had separate rooms. She says that he snored.' };
export const ask3: CaseFile['ask3'] = [
  { id: 'robbed', kind: 'same', q: 'Was he robbed?', a: ['No. Wallet, watch, and a hundred and forty pounds, all on the desk. It’s in the first report.'] },
  { id: 'film', kind: 'quick', q: 'Is it true that somebody was filming?', a: ['The chess, yes. The whole evening. I’ve got you the recording, and I’ve told them not to pack up the ballroom.'], eff: { cctv: ['hallcam'], loc: ['hall'] } },
  { id: 'cards', kind: 'key', q: 'Who had a card for his room?', a: ['The lock remembers. The makers sent me the list. His card’s on it, and so is somebody else’s.', 'I was told two hours, so I told them who was asking.'], eff: { ev: ['doorlog'], pe: ['marisol'] } },
  { id: 'street', kind: 'same', q: 'Could somebody have walked in off the street?', a: ['Not after eleven. The night manager locked the front door himself. That’s in his note.'] },
  { id: 'wife', kind: 'quick', q: 'Were he and his wife happy?', a: ['Separate rooms, and not only here. I made a couple of calls.'], eff: { ev: ['bg_celia'] } },
  { id: 'doctor', kind: 'key', q: 'When did he die?', a: ['Dr. Okonjo was staying with friends round the corner. She’s seen him already. She’s written it all down.', 'It’s usually four hours before we get one of these.'], eff: { ev: ['autopsy'] } },
  { id: 'money', kind: 'quick', q: 'Did he owe anybody money?', a: ['There was a letter in his jacket. Somebody called Fane, and he isn’t pleased.'], eff: { ev: ['accounts'] } },
  { id: 'found', kind: 'same', q: 'Who found him?', a: ['Housekeeping, at five past eight. I did say.'] },
  { id: 'phones', kind: 'key', q: 'Did anybody use the phones last night?', a: ['Five calls from the bedrooms. The switchboard prints them out. I’ve only glanced at it.', 'Records would have had that by eleven.'], eff: { ev: ['switchboard'] } },
  { id: 'night', kind: 'quick', q: 'Who was on the front desk?', a: ['Oskar Lund. He writes everything down in a ledger, in fountain pen. He’s lent it to me, and he’d like it back.'], eff: { ev: ['night_book'], pe: ['oskar'] } },
];
