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
export const intro = ['Edwin Farrow, 68. He used to deal in stamps. His nephew found him at five past seven this morning, in that armchair.', 'There isn’t a mark on him. There’s a chess game on the table, a decanter of port, and two glasses. One’s empty. One’s full.', 'We need to show three things about one person. Why they’d do it. How they could. And that they had the chance. We’ve got until seven this evening.'];
export const meet: CaseFile['meet'] = { pe: 'neil', text: 'One more thing. The nephew who found him hasn’t gone home. He’s next door, in the kitchen.' };
export const ask3: CaseFile['ask3'] = [
  { id: 'doors', kind: 'same', q: 'Was the door forced?', a: ['No. Everything was locked. It’s in the first report.'] },
  { id: 'doctor', kind: 'key', q: 'Has the doctor looked at him yet?', a: ['She has. I rang her before I rang you, and she’s only just put the phone down. It’s all in here.', 'That would have been two hours’ wait.'], eff: { ev: ['farrow_pm'] } },
  { id: 'job', kind: 'same', q: 'What did he do for a living?', a: ['Stamps. He’d retired. I did say.'] },
  { id: 'bin', kind: 'quick', q: 'Have you been through the bins?', a: ['First thing I do. There was a letter in the kitchen one, torn in half. Two pieces. I’m quite good at jigsaws.'], eff: { ev: ['iou'] } },
  { id: 'chess', kind: 'key', q: 'Who did he play chess with?', a: ['A Mr Pellow. Every Tuesday, for years. There was a name inside the chess box, so I’ve been up to his flat and asked around.', 'There are a lot of stairs.'], eff: { ev: ['bg_hugh'] } },
  { id: 'mind', kind: 'quick', q: 'Was anything worrying him?', a: ['There’s a letter on his desk that he didn’t finish. You’d better read it yourself.'], eff: { ev: ['letter'] } },
  { id: 'hurt', kind: 'same', q: 'Are you sure nobody hit him?', a: ['Not a mark on him. I looked twice.'] },
  { id: 'week', kind: 'quick', q: 'What was he doing this week?', a: ['He wrote everything down. This was on the kitchen wall.'], eff: { ev: ['calendar_q'] } },
  { id: 'nephew', kind: 'key', q: 'Where was the nephew last night?', a: ['Driving a bus, he says. I didn’t take his word for it. The depot sent me this.', 'That’s one less thing to chase.'], eff: { ev: ['depot_log'] } },
  { id: 'port', kind: 'quick', q: 'Where did the port come from?', a: ['A wine merchant. The box is still on the kitchen table, with the note. Here.'], eff: { ev: ['bottle_note'] } },
];
