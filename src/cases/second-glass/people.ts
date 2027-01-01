import type { Person } from '../../engine/types';
import { claire, marcus, jo } from './talk-main';
import { tom, ray, nina, agnes, dev, colin, leo } from './talk-others';

export const people: Person[] = [
  { id: 'daniel', name: 'Daniel Mercer', age: 42, job: 'Architect, founding partner of Mercer Hale', addr: '14 Ashgrove Lane', role: 'Victim', portrait: 'daniel', rel: 'The victim', height: '5′11″',
    bio: [
      { text: 'Won the Halden Prize in 2019 for the Maritime Centre. Married Claire in 2011. No children. Tidy to the point of comedy, according to everyone.' },
      { cond: 'ev:phone_records', text: 'Spent his last afternoon on the telephone to his bank.' },
      { cond: 'st:nina_daniel', text: 'Remembered people’s birthdays. Hated confrontation, and put it off until it was unavoidable.' },
      { cond: 'ev:notebook', text: 'His notebook shows a man trying to be fair to somebody on his last evening alive.' },
    ] },
  { id: 'claire', name: 'Claire Mercer', age: 40, job: 'Paintings conservator, Halden City Museum', addr: '14 Ashgrove Lane', role: 'Wife of the victim', portrait: 'claire', suspect: true, rel: 'Wife',
    bio: [
      { text: 'Found the body on Tuesday morning after a night at her sister’s. Born Claire Aldridge.' },
      { cond: 'ev:bg_claire', text: 'No record. 5′4″ on her driving licence. Sole beneficiary of the house and a life policy.' },
      { cond: 'st:claire_job', text: 'Was interviewing for a post in New Zealand, and had told nobody.' },
      { cond: 'st:claire_declined', text: 'Declined her husband’s last call.' },
    ], ...claire },
  { id: 'marcus', name: 'Marcus Hale', age: 45, job: 'Architect, partner at Mercer Hale', addr: 'Flat 9, Customs Wharf', role: 'Business partner', portrait: 'marcus', suspect: true, rel: 'Business partner for eleven years',
    bio: [
      { text: 'Telephoned the police himself on Tuesday to report a “serious disagreement” with Daniel the day before.' },
      { cond: 'ev:bg_marcus', text: 'No record. One civil dispute, settled. 6′0″. Lives alone since 2020.' },
      { cond: 'ev:brandt_letter', text: 'Has been negotiating to sell his half of the firm.' },
    ], ...marcus },
  { id: 'jo', name: 'Joanna Pryce', age: 46, job: 'Bookkeeper', addr: '3 Mill Lane, Wick Hollow', role: 'Claire’s elder sister', portrait: 'jo', suspect: true, rel: 'Sister-in-law',
    bio: [
      { text: 'Claire spent Monday night at her house. Widowed in 2017.' },
      { cond: { any: ['ev:staff_list', 'st:claire_jo_books', 'st:marcus_jo'] }, text: 'Keeps the books at Mercer Hale three days a week: Monday, Wednesday, Thursday.' },
      { cond: 'ev:bg_jo', text: 'No record. 5′10″ on her driving licence. Fell eleven months behind on a mortgage in 2020 and 2021; now up to date.' },
    ], ...jo },
  { id: 'tom', name: 'Tom Mercer', age: 36, job: 'Sound engineer, between contracts', addr: '22 Station Road, flat 4', role: 'Victim’s younger brother', portrait: 'tom', suspect: true, rel: 'Brother',
    bio: [
      { text: 'Owes his brother eighteen thousand dollars.' },
      { cond: 'ev:bg_tom', text: 'Two old court judgments for debt. Self-excluded from three betting shops in 2021. 5′10″.' },
      { cond: 'ev:casino_log', text: 'Was gambling again.' },
    ], ...tom },
  { id: 'ray', name: 'Ray Dunmore', age: 51, job: 'Building contractor, Dunmore & Son', addr: 'Site office, Kestrel Row', role: 'Contractor in dispute with the victim', portrait: 'ray', suspect: true, rel: 'Contractor on Kestrel Row',
    bio: [
      { text: 'Daniel was refusing to sign off a payment of $140,000 on his housing scheme.' },
      { cond: 'ev:bg_ray', text: 'Fined in 2014 for a fight outside a public house. Drives a white van. 5′8″.' },
    ], ...ray },
  { id: 'nina', name: 'Nina Okafor', age: 28, job: 'Junior architect, Mercer Hale', role: 'Colleague', portrait: 'nina', rel: 'Worked for Daniel', bio: [{ text: 'Three years at the firm. Daniel was her mentor.' }], ...nina },
  { id: 'agnes', name: 'Agnes Whitlow', age: 74, job: 'Retired music teacher', addr: '17 Ashgrove Lane', role: 'Neighbour', portrait: 'agnes', rel: 'Lives opposite', bio: [{ text: 'Her front room looks straight at the Mercers’ door. Her son fitted a doorbell camera last Christmas.' }], ...agnes },
  { id: 'dev', name: 'Dev Anand', age: 24, job: 'Night cashier, Fenner’s Garage', role: 'Witness', portrait: 'dev', rel: 'None', bio: [{ text: 'Works two till midnight, Monday to Thursday. Studying pharmacy.' }], ...dev },
  { id: 'colin', name: 'Colin Bassett', age: 68, job: 'Retired signalman', addr: '5 Mill Lane, Wick Hollow', role: 'Joanna Pryce’s neighbour', portrait: 'colin', rel: 'None', bio: [{ text: 'Lives next door to Joanna Pryce. Notices vehicles; thirty years of habit.' }], ...colin },
  { id: 'leo', name: 'Leo Marchetti', age: 33, job: 'Bar manager, The Lantern', role: 'Witness', portrait: 'leo', rel: 'Served Daniel now and then', bio: [{ text: 'Runs the bar most evenings.' }], ...leo },
  { id: 'sylvia', name: 'Sylvia Brandt', age: 52, job: 'Managing partner, Brandt & Lowe', role: 'Rival firm', portrait: 'sylvia', rel: 'Professional rival', bio: [{ text: 'Has offered to buy Marcus Hale’s share of the firm.' }] },
  { id: 'aroha', name: 'Dr. Aroha Ngata', age: 48, job: 'Head of collections, Harbour Museum, Wellington', role: 'Witness, overseas', portrait: 'aroha', rel: 'None', bio: [{ text: 'Chaired an interview panel by video.' }] },
  { id: 'margaret', name: 'Margaret Aldridge', age: 72, job: 'Retired schoolteacher', addr: '3 Mill Lane, Wick Hollow', role: 'Mother of Claire and Joanna', portrait: 'margaret', rel: 'Mother-in-law', bio: [{ text: 'Died on 9 March 2019.' }] },
  { id: 'iris', name: 'Sgt. Iris Dunne', age: 57, job: 'Detective sergeant', role: 'Your assistant', portrait: 'iris', rel: 'None', bio: [{ text: 'Nineteen years in traffic before CID. Three years off her pension. Carries a tartan flask and does not share it.' }] },
  { id: 'cho', name: 'Dr. Helen Cho', age: 49, job: 'Medical examiner', role: 'Forensics', portrait: 'cho', rel: 'None', bio: [{ text: 'Precise, unhurried, allergic to speculation.' }] },
];
