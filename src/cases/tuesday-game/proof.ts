import type { CaseFile, Proof } from '../../engine/types';
import { pts } from '../../engine/evaluate';
/** SPOILERS. What each clue is worth on the board, in points out of 100 for its column. */
export const proof: Proof = {
  hugh: {
    motive: pts('ev:letter 35 ev:album 35 ev:society 40 st:hugh_sold 35 st:hugh_friends 5 ev:calendar_q 10 ev:scorebook 5'),
    means: pts('mk:g_buyer 35 ev:chess_photo 15 ev:port_lab 20 ev:farrow_pm 15 ev:receipt 15 ev:tin 8 ev:decanter 6 ev:edwin_glass 6 ev:bg_hugh 10 st:hugh_shop 10 st:norah_last 10 st:norah_who 2 st:neil_pours 5'),
    opportunity: pts('ev:scorebook 30 ev:bottle_note 25 ev:full_glass 15 st:hugh_doctor 15 st:neil_pours 20 ev:farrow_pm 15 ev:port_lab 15 ev:calendar_q 10 ev:depot_log 10 ev:receipt 5'),
  },
  neil: {
    motive: pts('ev:iou 36 st:neil_row 36 ev:calendar_q 5'),
    means: pts('ev:port_lab 15 ev:farrow_pm 10 ev:receipt 15 ev:tin 5 ev:decanter 4 ev:edwin_glass 4 mk:g_young 10 st:norah_last 5 st:norah_who 2 mk:g_buyer -40'),
    opportunity: pts('st:neil_key 30 ev:farrow_report 5 ev:calendar_q 5 ev:bottle_note -20 ev:depot_log -80 st:neil_work -5'),
  },
};
export const wrongful: CaseFile['wrongful'] = [{ who: 'neil', unless: { any: ['ev:depot_log', 'mk:g_buyer'] } }];
export const ask3: CaseFile['ask3'] = [
  { id: 'who', q: 'Who was he?', a: ['Edwin Farrow, 68. He used to deal in stamps. His nephew Neil found him at five past seven this morning, in his armchair.', 'He lived on his own. He brought the nephew up.'] },
  { id: 'how', q: 'How did he die?', a: ['There isn’t a mark on him. The doctor thinks that it’s something he drank. The post-mortem will tell us, but you’ll have to ask for it.', 'There’s a decanter on the table, and two glasses. One’s empty. One’s full.'] },
  { id: 'win', q: 'What do we need to prove?', a: ['Three things, about one person. Why they’d do it. That’s motive. How they could do it. That’s means. And that they had the chance. That’s opportunity.', 'Everything we find goes on the board, under one of those. We’ve got until seven this evening.'] },
];
