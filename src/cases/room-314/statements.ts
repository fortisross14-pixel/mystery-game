import type { Statement } from '../../engine/types';
import { T } from '../../engine/time';
const c = (who: string, from: string, to: string | undefined, label: string, place?: string) => ({ who, from: T(from), to: to ? T(to) : undefined, label, kind: 'claim' as const, place });

export const statements: Statement[] = [
  { id: 'celia_heard', who: 'celia', text: 'I heard him come in next door, to 402, at about twenty to twelve.', times: [c('leonard', 'D0 23:40', undefined, 'Heard coming in to 402 (claimed)', 'r402')] },
  { id: 'celia_slept', who: 'celia', text: 'I went to bed at ten. I didn’t speak to anybody.', times: [c('celia', 'D0 22:00', 'D0 23:59', 'In bed (claimed)', 'alder')] },
  { id: 'celia_leaving', who: 'celia', text: 'I was leaving him. I was on the telephone to a solicitor, in the dark, whispering, in case he heard me through the wall.', times: [c('celia', 'D0 22:48', 'D0 23:06', 'Talking to a solicitor (claimed)', 'alder')] },
  { id: 'celia_notold', who: 'celia', text: 'Nobody told me that he’d changed rooms. I’d have gone to the wrong door.' },
  { id: 'ines_swap', who: 'ines', text: 'He gave me his room because my window wouldn’t shut. 314 was mine until twenty to seven.' },
  { id: 'ines_knew', who: 'ines', text: 'Theo Rusk is being fed his moves. I told the arbiter on Saturday evening. I said that I’d bring her the proof in the morning.' },
  { id: 'ines_empty', who: 'ines', text: 'He wasn’t the same player for twenty minutes. At about ten to eleven he looked up at the chairs, and he went white.' },
  { id: 'helene_told', who: 'helene', text: 'Miss Duarte came to me at ten past six. She said that it was all on her tablet, in her room.' },
  { id: 'helene_warned', who: 'helene', text: 'I told Graham Rusk that there’d been a complaint, and who had made it. I thought it was the decent thing to do.' },
  { id: 'helene_delay', who: 'helene', text: 'The broadcast is fifteen minutes behind. The clock on my wall isn’t.' },
  { id: 'graham_chair', who: 'graham', text: 'I didn’t leave my chair all evening. It’s on the broadcast. Look at nine minutes to eleven.', times: [c('graham', 'D0 20:30', 'D0 23:38', 'In his chair in the ballroom (claimed)', 'hall')] },
  { id: 'graham_slip', who: 'graham', text: 'What was he doing in that girl’s room? That’s what I’d be asking.' },
  { id: 'graham_out', who: 'graham', text: 'All right, I went out for some air. Five minutes. Ten.', times: [c('graham', 'D0 22:44', 'D0 22:54', 'Out for some air (claimed)')] },
  { id: 'theo_play', who: 'theo', text: 'I had a bad patch. Everybody has a bad patch.' },
  { id: 'theo_moves', who: 'theo', text: 'Dad sends me the moves. He presses, and I hear it. He’s done it since October.' },
  { id: 'theo_empty', who: 'theo', text: 'The clicks stopped. I looked up, and his chair was empty. He was gone for nearly half an hour.', times: [c('graham', 'D0 22:45', 'D0 23:12', 'Chair empty, says Theo')] },
  { id: 'dom_home', who: 'dominic', text: 'I had a drink with Leonard, we disagreed, and I drove home at ten.', times: [c('dominic', 'D0 22:10', undefined, 'Drives home (claimed)')] },
  { id: 'dom_office', who: 'dominic', text: 'I was in the manager’s office, copying the tournament’s accounts. I wasn’t supposed to be.', times: [c('dominic', 'D0 22:25', 'D0 23:05', 'In the manager’s office (claimed)', 'alder')] },
  { id: 'mari_card', who: 'marisol', text: 'I had my card until I went home.' },
  { id: 'mari_lost', who: 'marisol', text: 'My card was gone from the trolley at ten past nine, on the second floor. I was afraid to say so.' },
  { id: 'mari_towels', who: 'marisol', text: 'Mr Rusk stopped to help me with the towels. In the corridor, on the second floor. He’s always so polite.', times: [c('graham', 'D0 21:05', undefined, 'On the second floor, by the trolley (Marisol)', 'r207')] },
  { id: 'oskar_swap', who: 'oskar', text: 'Three people knew about the change of rooms: Mr Voss, Miss Duarte, and me.' },
  { id: 'oskar_rang', who: 'oskar', text: 'A man rang down at twelve minutes past eight to ask for Miss Duarte’s room. Young Ben looked at the computer, and told him 314.' },
  { id: 'oskar_fane', who: 'oskar', text: 'I let Mr Fane into the office at twenty-five past ten. He asked me not to mention it, and I’ve been unhappy about it ever since.' },
];
