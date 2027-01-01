import type { Statement } from '../../engine/types';
import { T } from '../../engine/time';
const c = (who: string, from: string, to: string | undefined, label: string, place?: string) => ({ who, from: T(from), to: to ? T(to) : undefined, label, kind: 'claim' as const, place });
export const statements: Statement[] = [
  { id: 'neil_row', who: 'neil', text: 'We had a row on Monday. I asked him for money, and he said no. I said some things.', times: [c('neil', 'D-1 18:00', 'D-1 18:25', 'Argues with his uncle', 'farrow')] },
  { id: 'neil_key', who: 'neil', text: 'I’ve got a key. I look in on him every morning, before work.' },
  { id: 'neil_work', who: 'neil', text: 'I was driving the number 7 all Tuesday, from two until half past ten.', times: [c('neil', 'D0 14:00', 'D0 22:30', 'At work (claimed)')] },
  { id: 'neil_pours', who: 'neil', text: 'Hugh always pours. Uncle Edwin fills the decanter, and then Hugh takes over. He makes a ceremony of it.' },
  { id: 'hugh_doctor', who: 'hugh', text: 'I didn’t drink mine. Doctor’s orders. I poured one to be polite.' },
  { id: 'hugh_friends', who: 'hugh', text: 'There was nothing wrong between us. Eleven years, and never a cross word.' },
  { id: 'hugh_sold', who: 'hugh', text: 'I sold him the blue one. I didn’t know that it was a forgery. He was going to write to the Society.' },
  { id: 'hugh_shop', who: 'hugh', text: 'Garrity’s? I haven’t been in there for years. What would I want with a hardware shop?' },
  { id: 'norah_who', who: 'norah', text: 'Mole bait, on Monday? I did sell a tin. I couldn’t tell you who to. I don’t look at faces, dear, I look at hands.' },
  { id: 'norah_last', who: 'norah', text: 'It was the only tin that I’ve sold since the autumn.' },
];
