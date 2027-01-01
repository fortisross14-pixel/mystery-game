import type { Statement } from '../../engine/types';
import { T } from '../../engine/time';
const c = (who: string, from: string, to: string | undefined, label: string, place?: string) => ({ who, from: T(from), to: to ? T(to) : undefined, label, kind: 'claim' as const, place });

export const statements: Statement[] = [
  { id: 'claire_bed', who: 'claire', text: 'I went up at half past nine, I was asleep by ten, and I slept straight through at my sister’s.', times: [c('claire', 'D0 21:30', 'D1 06:00', 'Asleep at Joanna’s (claimed)', 'pryce')] },
  { id: 'claire_found', who: 'claire', text: 'I left Jo’s at twenty-five to seven and got home at about ten past. I found him and rang at 7:18.', times: [c('claire', 'D1 07:12', 'D1 07:18', 'Arrives home, finds Daniel', 'mercer')] },
  { id: 'claire_nocall', who: 'claire', text: 'Daniel didn’t call me on Monday night.' },
  { id: 'claire_crystal', who: 'claire', text: 'The crystal was Jo’s wedding present. We never used it. Daniel couldn’t stand it. I never had the heart to tell her.' },
  { id: 'claire_noglass', who: 'claire', text: 'I told Jo that Daniel was dead. I didn’t say anything about glasses. I don’t think I even noticed them.' },
  { id: 'claire_seat', who: 'claire', text: 'On Tuesday morning the driver’s seat was pushed right back. I couldn’t reach the pedals properly. I thought I was going mad.' },
  { id: 'claire_coat', who: 'claire', text: 'My coat was damp at the cuff on Tuesday morning. It had hung in Jo’s hall all night, with my keys and gloves in the pocket. The gloves are gone.' },
  { id: 'claire_job', who: 'claire', text: 'I wasn’t asleep. I was being interviewed by a museum in Wellington, by video, from quarter past ten until five past eleven.', times: [c('claire', 'D0 22:15', 'D0 23:05', 'Video interview with Wellington (claimed)', 'pryce')] },
  { id: 'claire_declined', who: 'claire', text: 'He rang me at 22:49. I saw his name and I pressed decline.', times: [c('claire', 'D0 22:49', undefined, 'Declines a call from Daniel (claimed)', 'pryce')] },
  { id: 'claire_drive', who: 'claire', text: 'I went down for water at ten past eleven. I looked out at the drive, and my car wasn’t there.', times: [c('claire', 'D0 23:10', undefined, 'Sees the driveway empty (claimed)', 'pryce')] },
  { id: 'claire_jo_books', who: 'claire', text: 'Jo keeps the firm’s books. Dan gave her the job after Peter died.' },
  { id: 'claire_mum', who: 'claire', text: 'Aldridge was our mother’s name. Mum left the house to both of us, but Jo lives there. She’d do anything to keep it.' },

  { id: 'marcus_home', who: 'marcus', text: 'After work I went straight to The Lantern. I didn’t see Daniel again after the office.', times: [c('marcus', 'D0 19:30', 'D0 23:40', 'At The Lantern (claimed)', 'lantern')] },
  { id: 'marcus_row', who: 'marcus', text: 'He accused me of taking money from the firm. I said some things I’d give a lot to take back.', times: [c('marcus', 'D0 16:10', 'D0 16:35', 'Argument with Daniel at the office', 'office')] },
  { id: 'marcus_visit', who: 'marcus', text: 'I went round at quarter past eight with a bottle. We had a glass each, out of the plain ones, and he rinsed mine before I’d got my coat on. I left just before half past nine. He was alive, and he was smiling.', times: [c('marcus', 'D0 20:15', 'D0 21:27', 'Visits Daniel, leaves him alive (claimed)', 'mercer')] },
  { id: 'marcus_suppliers', who: 'marcus', text: 'I’d never heard of Calder. He asked me who sets up new suppliers. Then he went quiet and said never mind.' },
  { id: 'marcus_notmine', who: 'marcus', text: 'That isn’t my signature. It’s a good copy, but I don’t close the H.' },
  { id: 'marcus_sale', who: 'marcus', text: 'I was selling my half of the firm to a rival. I signed on Monday night, in The Lantern. I hadn’t told him.' },
  { id: 'marcus_jo', who: 'marcus', text: 'Joanna does the accounts. Claire’s sister. Payments go through her, and the partners initial them.' },

  { id: 'jo_night', who: 'jo', text: 'Claire went up about half past nine. I watched television and went to bed at eleven. Neither of us left the house.', times: [c('jo', 'D0 21:30', 'D0 23:00', 'At home watching television (claimed)', 'pryce'), c('claire', 'D0 21:30', 'D1 06:00', 'In bed, according to Joanna', 'pryce')] },
  { id: 'jo_nocall', who: 'jo', text: 'No. Nobody rang on Monday night.' },
  { id: 'jo_call_msg', who: 'jo', text: 'He rang for Claire. She was asleep, so I said I’d tell her in the morning. With everything that happened I forgot.' },
  { id: 'jo_crystal', who: 'jo', text: 'I keep thinking of him sitting there with somebody, drinking out of the crystal I gave them.' },
  { id: 'jo_car', who: 'jo', text: 'Claire’s car was behind mine all night. It never moved.' },
  { id: 'jo_calder', who: 'jo', text: 'Calder is a survey firm. Marcus brought them in. I’ve never met them.' },
  { id: 'jo_mortgage', who: 'jo', text: 'I borrowed it. I was going to put it back. It was Mum’s house.' },
  { id: 'jo_claire_drove', who: 'jo', text: 'All right. Claire went out. I heard the car. I didn’t want to be the one to tell you.', times: [c('claire', 'D0 22:00', 'D0 23:55', 'Out in her car, according to Joanna')] },

  { id: 'tom_home', who: 'tom', text: 'I was at home all Monday night. On my own.', times: [c('tom', 'D0 19:00', 'D1 08:00', 'At home alone (claimed)', 'tom')] },
  { id: 'tom_casino', who: 'tom', text: 'I was at the Meridian from eight until nearly one. I lost four hundred dollars. I promised him I’d stopped.', times: [c('tom', 'D0 20:05', 'D1 00:50', 'At the Grand Meridian (claimed)')] },
  { id: 'tom_debt', who: 'tom', text: 'I owe him eighteen thousand. He never asked for it once. That’s what made it so hard.' },

  { id: 'nina_survey', who: 'nina', text: 'I measured the Kestrel Row site myself. Then I saw an invoice from a company called Calder for the same survey.' },
  { id: 'nina_heard', who: 'nina', text: 'Everybody heard the row. Joanna was at her desk. She went home ten minutes later; she said she had a headache.' },
  { id: 'agnes_car', who: 'agnes', text: 'It was a long silver car, like Claire’s. I thought, oh good, she’s come home early.', times: [{ who: 'car', from: T('D0 22:45'), to: T('D0 23:15'), label: 'Silver estate outside No. 14 (Agnes, by her clock)', kind: 'claim', place: 'mercer' }] },
  { id: 'agnes_coat', who: 'agnes', text: 'Somebody in Claire’s pale coat went up the path with the hood up. She didn’t wave. Claire always waves.' },
  { id: 'agnes_green', who: 'agnes', text: 'There was a green car earlier. A man with a bottle. Daniel hugged him on the step when he left.', times: [{ who: 'marcus', from: T('D0 20:15'), to: T('D0 21:30'), label: 'Green hatchback at No. 14 (Agnes)', kind: 'claim', place: 'mercer' }] },
  { id: 'dev_woman', who: 'dev', text: 'Hood up, paid cash, didn’t look at me. She asked for the washroom key and was in there ages.', times: [{ who: 'car', from: T('D0 23:24'), to: T('D0 23:31'), label: 'Woman in a pale hooded coat at Fenner’s (Dev)', kind: 'claim', place: 'fenner' }] },
  { id: 'dev_tall', who: 'dev', text: 'She was tall. Nearly as tall as me, and I’m five eleven. She had to duck the chewing-gum rack.' },
  { id: 'dev_bin', who: 'dev', text: 'She put a carrier bag in the bin by pump two. I noticed because there’s a bin right by the door.' },
  { id: 'colin_engine', who: 'colin', text: 'A car pulled in next door at seven minutes to midnight. Diesel. Joanna’s is electric.', times: [{ who: 'car', from: T('D0 23:53'), label: 'Diesel car pulls in at 3 Mill Lane (Colin)', kind: 'claim', place: 'pryce' }] },
  { id: 'colin_parked', who: 'colin', text: 'At teatime the silver one was nose-in behind Joanna’s. In the morning it was backed in. Joanna always backs in.' },
  { id: 'leo_marcus', who: 'leo', text: 'Marcus came in at five to ten and left at twenty to twelve. He was with a blonde woman in a good suit, over in the corner.', times: [c('marcus', 'D0 21:55', 'D0 23:40', 'At The Lantern (Leo)', 'lantern')] },
];
