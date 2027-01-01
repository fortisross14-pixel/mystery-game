import type { CaseFile, Proof } from '../../engine/types';
import { pts } from '../../engine/evaluate';
/** SPOILERS. What each clue is worth on the board, in points out of 100 for its column. */
export const proof: Proof = {
  matteo: {
    motive: pts('st:vitt_son 30 ev:glass_match 22 ev:her_photo 16 ev:lamp_order 16 st:sadie_asked 16 ev:coupe 16 ev:licence 16 ev:elena_account 16 st:paul_near 14 ev:coupe_reg 14 ev:bg_matteo 14 ev:old_file 12 st:hannah_car 10 st:paul_photo 10 ev:framer 10 st:sadie_wall 10 st:hannah_dad 8 ev:pinboard 8 ev:wall_gap 8 ev:frame_glass 8 ev:cutting 6 ev:lampglass 6 ev:laptop_exam 6 st:parata_elena 6 st:parata_list 4 st:matteo_photo 6 ev:voicemail 4'),
    means: pts('ev:shirt_exam 30 ev:store_dna 18 ev:estate_boot 20 st:sadie_shirt 14 ev:tracks 14 ev:mud_exam 12 ev:found 16 ev:padlock 10 ev:elena_account 12 mk:estate_leaves 10 ev:phone_exam 8 ev:key_board 10 ev:scarf 8 ev:shirt 8 mk:scarf_taken 8 ev:estate_mud 6 ev:store_swab 6 ev:property 8 ev:boat_rates 6 st:tull_knock 6 st:matteo_creek 6 st:matteo_scarf 4 ev:phone 4'),
    opportunity: pts('mk:two_figures 24 st:denis_mirror 22 st:tull_young 22 st:sadie_gone 18 mk:estate_leaves 14 ev:bank_safe 14 st:bea_voice 14 st:tull_light 12 ev:elena_account 12 mk:staff_door 10 mk:scarf_taken 10 ev:phone_exam 10 st:matteo_scarf 10 ev:shirt_exam 10 ev:tracks 8 ev:store_dna 8 st:sadie_shirt 8 ev:estate_boot 6 mk:elena_leaves 6 ev:tickets 6 ev:van_log 6 st:hannah_scarf 6 st:matteo_safe 4 ev:phone 4 ev:staff_note 2'),
  },
  vittorio: {
    motive: pts('ev:coupe_reg 10 ev:coupe 8 ev:old_file 8 st:vitt_confess 12 st:vitt_sold 8 st:sadie_asked 6 st:parata_list 6 ev:glass_match 8 ev:her_photo 6 ev:licence -50 st:vitt_son -25'),
    means: pts('ev:store_dna 8 ev:key_board 6 ev:property 5 ev:boat_rates 6 ev:estate_boot 8 ev:store_swab 4 st:vitt_confess 12 ev:tracks 5 ev:found 4 ev:shirt_exam -40 st:vitt_where -10 ev:licence -30'),
    opportunity: pts('st:vitt_confess 14 st:vitt_pass 6 ev:tickets -70 st:tull_young -50'),
  },
  denis: {
    motive: pts('ev:oil_drums 14 st:denis_oil 12'),
    means: pts('mk:van_yard 16 ev:store_dna 4'),
    opportunity: pts('mk:van_yard 20 st:denis_through 16 ev:staff_note 6 ev:van_log -70 mk:two_figures -30'),
  },
  adam: {
    motive: pts('ev:divorce 24 st:hannah_adam 20'),
    means: pts('ev:store_dna 4'),
    opportunity: pts('ev:parking_ticket 18 st:adam_home 12 ev:butts 12 st:bea_man 12 mk:adam_leaves 6 st:adam_stop 10 ev:phone_records 8 ev:bg_adam -80'),
  },
  paul: {
    motive: pts('ev:bg_paul 20 st:paul_married 14'),
    means: pts('ev:store_dna 4'),
    opportunity: pts('ev:table_six 10 st:paul_left 12 ev:book 8 ev:phone_records 6 ev:petrol -80'),
  },
};
export const wrongful: CaseFile['wrongful'] = [{ who: 'vittorio', unless: { any: ['ev:tickets', 'ev:licence'] } }];
export const ask3: CaseFile['ask3'] = [
  { id: 'who', q: 'Who is she?', a: ['Elena Marsh, 34. Separated from her husband. She had dinner here last night with a man called Paul.', 'Her sister Hannah’s in the dining room. She says that Elena rings if she’s going to be late for a film.'] },
  { id: 'last', q: 'When was she last seen?', a: ['18 minutes to ten. The manager saw her to the front door and said goodnight.', 'Long teal coat, red tartan scarf. Her car’s still out there, and so is her phone. She isn’t.'] },
  { id: 'start', q: 'What have we got so far?', a: ['A voicemail, from twenty past nine. She’d seen a photograph, and it had shaken her.', 'Three cameras look at this place, give or take, and one of them belongs to a baker. I can get that for you. And nobody’s told me she’s dead, so I’m not going to act as if she is.'] },
];
