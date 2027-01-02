import type { CaseFile, Proof } from '../../engine/types';
import { pts } from '../../engine/evaluate';
/** SPOILERS. What each clue is worth on the board, in points out of 100 for its column. */
export const proof: Proof = {
  jo: {
    motive: pts('ev:bank_calder 32 ev:box_file 28 st:jo_mortgage 34 ev:calder_register 24 ev:notebook 16 ev:laptop_exam 16 ev:phone_exam 20 ev:signature_report 14 ev:phone_records 14 ev:survey_invoices 12 st:nina_survey 14 ev:bg_jo 12 st:claire_mum 14 ev:supplier_form 10 st:claire_jo_books 10 st:marcus_jo 10 st:nina_heard 10 st:marcus_notmine 8 st:marcus_suppliers 8 st:jo_calder 6'),
    means: pts('ev:jo_dna 36 ev:shoes_dna 36 ev:gloves_dna 20 ev:award 14 ev:coat_exam 14 st:claire_coat 14 ev:volvo_exam 12 st:jo_crystal 12 st:claire_noglass 14 mk:bridge_stop 12 ev:gloves 8 mk:bin_drop 8 ev:autopsy 8 ev:crystal_set 10 ev:glassB_exam 8 ev:tray_photo 8 ev:entry_note 6 ev:shelf_mark 6 ev:award_photo 6 ev:scene_body 4 ev:phone 4 ev:shoes 6 ev:coat 6 st:claire_crystal 6 st:dev_bin 6'),
    opportunity: pts('mk:height 24 st:dev_tall 20 st:claire_drive 20 st:claire_seat 16 st:colin_parked 18 ev:volvo_exam 16 ev:museum_call 14 ev:shoes_dna 14 st:colin_engine 12 ev:phone_records 10 mk:plate 10 mk:volvo_arrive 10 mk:coat_figure 8 mk:counter 8 mk:volvo_fuel 8 mk:volvo_bridge 8 ev:jo_dna 10 st:claire_job 10 st:agnes_car 8 st:agnes_coat 8 mk:patrol 8 mk:volvo_leave 6 mk:bridge_stop 6 ev:autopsy 6 st:jo_call_msg 6 ev:calendar 8 ev:coat_exam 8 st:claire_coat 6 ev:laptop_exam 6 ev:phone_exam 4 st:dev_woman 4 st:claire_declined 4 st:dev_bin 4'),
  },
  claire: {
    motive: pts('ev:insurance 24 st:claire_declined 8 st:claire_job 8 ev:calendar 4 st:tom_debt 2'),
    means: pts('ev:gloves_dna 10 ev:coat_exam 9 ev:gloves 6 ev:coat 6 ev:volvo_exam 5 ev:autopsy 6 ev:award 6 ev:entry_note 6 ev:shelf_mark 4 ev:award_photo 4 st:claire_crystal 4 ev:crystal_set 4 ev:glassB_exam 4 ev:scene_body 4 ev:shoes_dna -30 ev:jo_dna -30'),
    opportunity: pts('mk:volvo_arrive 7 st:agnes_car 7 mk:plate 5 st:agnes_coat 6 mk:coat_figure 6 st:jo_claire_drove 8 ev:volvo_exam 5 mk:volvo_bridge 4 mk:volvo_fuel 4 mk:volvo_leave 4 ev:phone_records 4 ev:autopsy 4 ev:museum_call -70 mk:height -50 st:dev_tall -25 st:claire_seat -20 st:claire_job -25'),
  },
  marcus: {
    motive: pts('ev:hale_call 8 st:marcus_row 12 ev:survey_invoices 10 ev:supplier_form 12 ev:brandt_letter 12 st:nina_heard 6 st:marcus_sale 10 ev:signature_report -40 st:marcus_notmine -5'),
    means: pts('ev:bottle 6 ev:bottle_prints 10 ev:wine_sale 8 ev:rack_glass 6 ev:autopsy 6 ev:award 6 ev:shelf_mark 4 ev:award_photo 4 ev:scene_body 4'),
    opportunity: pts('mk:marcus_visit 16 st:marcus_home 12 st:marcus_visit 12 st:agnes_green 6 ev:wine_sale 6 ev:autopsy 4 mk:marcus_leaves -30 ev:bar_tab -60 st:leo_marcus -50'),
  },
  tom: {
    motive: pts('ev:loan_note 22 st:tom_debt 16 ev:bg_tom 12'),
    means: pts('ev:autopsy 6 ev:award 6 ev:shelf_mark 4 ev:award_photo 4 ev:scene_body 4'),
    opportunity: pts('st:tom_home 14 ev:autopsy 4 ev:casino_log -80 st:tom_casino -30'),
  },
};
export const wrongful: CaseFile['wrongful'] = [{ who: 'claire', unless: 'ev:museum_call' }];
export const intro = ['Daniel Mercer, 42. Architect. His wife came home just after seven this morning, and there he was, on the living-room floor.', 'He’s been hit on the head, from behind. There’s wine on the table, and two glasses. So somebody came round, or we’re meant to think so.', 'A neighbour saw a car late on. And his business partner rang us before we rang him, to say that they’d had a row. It’s all in the folder.'];
export const meet: CaseFile['meet'] = { pe: 'claire', text: 'His wife’s still here. Claire. She’s in the kitchen with a cup of tea that she isn’t drinking.' };
export const ask3: CaseFile['ask3'] = [
  { id: 'forced', kind: 'same', q: 'Did somebody break in?', a: ['No. Nothing’s forced, front or back. It’s in the first report.'] },
  { id: 'office', kind: 'quick', q: 'Where did he work?', a: ['Canal Street, third floor. They’re all in, and nobody’s doing any work. There’s a junior called Nina Okafor who was supposed to see him at nine.'], eff: { loc: ['office'], pe: ['nina'] } },
  { id: 'rang', kind: 'same', q: 'Who rang us?', a: ['His wife, at 7:18. It’s on the front of the report.'] },
  { id: 'street', kind: 'key', q: 'Does anybody in the lane have a camera?', a: ['I thought you’d ask that. The lady opposite has one in her doorbell. Her son’s sent us the whole night.', 'I’d have been two hours knocking on doors for that.'], eff: { cctv: ['doorbell'] } },
  { id: 'brother', kind: 'quick', q: 'Has he got any family?', a: ['A brother, Tom. This was in the desk drawer. He’s on his way over, by the sound of it.'], eff: { ev: ['loan_note'] } },
  { id: 'doctor', kind: 'key', q: 'When did he die?', a: ['Dr. Cho did him first. She says that she’d rather not be thanked. She’s put down what she’s sure of, and nothing else.', 'You’d usually wait five hours for one of these.'], eff: { ev: ['autopsy'] } },
  { id: 'gone', kind: 'same', q: 'Is anything missing?', a: ['His phone. Not his wallet. That’s all that uniform could tell me, and it’s all in the report.'] },
  { id: 'sister', kind: 'quick', q: 'Where was his wife last night?', a: ['At her sister’s. Joanna Pryce, out in Wick Hollow. She’s driving in to fetch her, so you’ll get them both here later this morning.'], eff: { pe: ['jo'], loc: ['pryce'] } },
  { id: 'calls', kind: 'key', q: 'Who was he talking to last night?', a: ['The phone’s gone, but the phone company hasn’t. I got somebody out of bed. Seven calls and texts.', 'Records would have taken until lunchtime.'], eff: { ev: ['phone_records'] } },
  { id: 'wine', kind: 'quick', q: 'What about the wine?', a: ['I’ve bagged the bottle for you. There’s a shop’s sticker on it. I can’t read French, but I can read Quay Street.'], eff: { ev: ['bottle'] } },
];
