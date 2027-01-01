import type { Person } from '../../engine/types';
import { claire, marcus, jo } from './talk-main';
import { tom, nina, agnes, dev, colin, leo } from './talk-others';

export const people: Person[] = [
  { id: 'daniel', name: 'Daniel Mercer', age: 42, job: 'Architect, founding partner of Mercer Hale', addr: '14 Ashgrove Lane', role: 'Victim', portrait: 'daniel', rel: 'The victim', height: '5′11″',
    bio: [
      { text: 'Won the Halden Prize in 2019 for the Maritime Centre. Married Claire in 2011. No children. Tidy to the point of comedy, according to everyone.' },
      { cond: 'ev:phone_records', text: 'Spent his last evening on the telephone.' },
      { cond: 'ev:notebook', text: 'His notebook shows a man trying to be fair to somebody on his last evening alive.' },
    ] },
  { id: 'claire', name: 'Claire Mercer', age: 40, job: 'Paintings conservator, Halden City Museum', addr: '14 Ashgrove Lane', role: 'Wife of the victim', portrait: 'claire', suspect: { any: ['ev:insurance', 'ev:volvo_exam', 'mk:volvo_arrive', 'mk:coat_figure', 'st:agnes_car', 'st:claire_declined', 'st:jo_claire_drove'] }, rel: 'Wife',
    bio: [
      { text: 'Found the body on Tuesday morning after a night at her sister’s. Born Claire Aldridge.' },
      { cond: 'ev:bg_claire', text: 'No record. 5′4″ on her driving licence. Sole beneficiary of the house and a life policy.' },
      { cond: 'st:claire_job', text: 'Was interviewing for a post in New Zealand on Monday night, and had told nobody.' },
      { cond: 'st:claire_declined', text: 'Declined her husband’s last call.' },
    ], ...claire },
  { id: 'marcus', name: 'Marcus Hale', age: 45, job: 'Architect, partner at Mercer Hale', addr: 'Flat 9, Customs Wharf', role: 'Business partner', portrait: 'marcus', suspect: { any: ['st:marcus_row', 'st:nina_heard', 'ev:survey_invoices', 'ev:supplier_form', 'ev:wine_sale', 'st:agnes_green', 'mk:marcus_visit', 'ev:phone_records'] }, rel: 'Business partner for eleven years',
    bio: [
      { text: 'Telephoned the police himself on Tuesday to report a “serious disagreement” with Daniel the day before.' },
      { cond: 'ev:bg_marcus', text: 'No record. One civil dispute, settled. 6′0″. Lives alone since 2020.' },
      { cond: 'ev:brandt_letter', text: 'Has been negotiating to sell his half of the firm.' },
    ], ...marcus },
  { id: 'jo', name: 'Joanna Pryce', age: 46, job: 'Bookkeeper', addr: '3 Mill Lane, Wick Hollow', role: 'Claire’s elder sister', portrait: 'jo', suspect: { any: ['fl:jo_books', 'st:claire_jo_books', 'st:marcus_jo', 'ev:bg_jo', 'st:colin_parked', 'st:jo_claire_drove', 'ev:bank_calder', 'ev:jo_dna', 'st:jo_mortgage', 'st:claire_drive'] }, rel: 'Sister-in-law',
    bio: [
      { text: 'Claire spent Monday night at her house. Widowed in 2017.' },
      { cond: { any: ['fl:jo_books', 'st:claire_jo_books', 'st:marcus_jo'] }, text: 'Keeps the books at Mercer Hale three days a week: Monday, Wednesday, Thursday.' },
      { cond: 'ev:bg_jo', text: 'No record. 5′10″ on her driving licence. Fell eleven months behind on a mortgage in 2020 and 2021; now up to date.' },
    ], ...jo },
  { id: 'tom', name: 'Tom Mercer', age: 36, job: 'Sound engineer, between contracts', addr: '22 Station Road, flat 4', role: 'Victim’s younger brother', portrait: 'tom', suspect: { any: ['ev:loan_note', 'ev:bg_tom', 'st:tom_debt', 'st:tom_home'] }, rel: 'Brother',
    bio: [
      { text: 'Was due at his brother’s for dinner on Sunday.' },
      { cond: { any: ['ev:loan_note', 'st:tom_debt'] }, text: 'Owes his brother eighteen thousand dollars.' },
      { cond: 'ev:bg_tom', text: 'Two old court judgments for debt. Self-excluded from three betting shops in 2021. 5′10″.' },
      { cond: 'ev:casino_log', text: 'Was gambling again.' },
    ], ...tom },
  { id: 'nina', name: 'Nina Okafor', age: 28, job: 'Junior architect, Mercer Hale', role: 'Colleague', portrait: 'nina', rel: 'Worked for Daniel', bio: [{ text: 'Three years at the firm. Daniel was her mentor.' }], ...nina },
  { id: 'agnes', name: 'Agnes Whitlow', age: 74, job: 'Retired music teacher', addr: '17 Ashgrove Lane', role: 'Neighbour', portrait: 'agnes', rel: 'Lives opposite', bio: [{ text: 'Her front room looks straight at the Mercers’ door. Her son fitted a doorbell camera last Christmas.' }], ...agnes },
  { id: 'dev', name: 'Dev Anand', age: 24, job: 'Night cashier, Fenner’s Garage', role: 'Witness', portrait: 'dev', rel: '', bio: [{ text: 'Works two till midnight, Monday to Thursday. Studying pharmacy.' }], ...dev },
  { id: 'colin', name: 'Colin Bassett', age: 68, job: 'Retired signalman', addr: '5 Mill Lane, Wick Hollow', role: 'Joanna Pryce’s neighbour', portrait: 'colin', rel: '', bio: [{ text: 'Lives next door to Joanna Pryce. Notices vehicles; thirty years of habit.' }], ...colin },
  { id: 'leo', name: 'Leo Marchetti', age: 33, job: 'Bar manager, The Lantern', role: 'Witness', portrait: 'leo', rel: 'Served Daniel now and then', bio: [{ text: 'Runs the bar most evenings.' }], ...leo },
  { id: 'iris', name: 'Sgt. Iris Dunne', age: 57, job: 'Detective sergeant', role: 'Your assistant', portrait: 'iris', rel: '', bio: [{ text: 'Nineteen years in traffic before CID. Three years off her pension. Carries a tartan flask and does not share it.' }] },
  { id: 'cho', name: 'Dr. Helen Cho', age: 49, job: 'Medical examiner', role: 'Forensics', portrait: 'cho', rel: '', bio: [{ text: 'Precise, unhurried, allergic to speculation.' }] },
];
