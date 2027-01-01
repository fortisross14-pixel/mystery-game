import type { Person } from '../../engine/types';
type Talk = Pick<Person, 'presence' | 'patience' | 'greet' | 'greetAgain' | 'bye' | 'topics' | 'present' | 'fallback' | 'formal' | 'refuse'>;

export const tom: Talk = {
  patience: 8, formal: 't>=D1 13:30', refuse: 'He hasn’t been told yet. Somebody’s on their way to him.',
  presence: [{ loc: 'mercer', from: 'D1 13:30', hours: [9, 20] }],
  greet: ['*He is sitting on the front wall with his back to the house.', 'Claire rang me. I’d rather do this standing up, if that’s all right.'],
  greetAgain: ['*He looks as though he’s been expecting you.'],
  bye: ['I need some air. Sorry. I need to get out of here.'],
  fallback: {
    press: ['I don’t know. I don’t know!', '*He flinches.'], reassure: ['Yeah. OK.'], clarify: ['That’s all there was.'], silence: ['*He picks at a thread on his sleeve.', '*He says “sorry”, to nobody.'],
    corroborate: ['Nobody. That’s not great, is it?'], present: ['I don’t know. Is it Dan’s?', 'No. Sorry.'],
  },
  topics: [
    { id: 'night', cat: 'Monday night', q: 'Where were you on Monday night?', a: ['At home. On my own.'], eff: { st: ['tom_home'] },
      alt: [{ cond: 'st:tom_casino', a: ['At the Meridian. You’ve got it in black and white.'] }],
      then: {
        press: { a: ['I was at home! Watching… I had the radio on.'], eff: { strain: 1 } },
        reassure: { a: ['*He shakes his head hard.', 'It isn’t what you think. It’s just stupid. I don’t want Claire to know.'], eff: { rap: 1 } },
      } },
    { id: 'call', cat: 'Daniel', q: 'When did you last speak to him?', a: ['Monday, about six. I rang to ask for another month. He said, “Tom, I’ve had a horrible day, keep it, keep all of it, just come to dinner on Sunday.”'], eff: { rap: 1 },
      then: { clarify: { a: ['He said somebody he trusted had been having him on. I thought he meant me.'] } } },
    { id: 'debt', cat: 'Money', q: 'How much do you owe your brother?', a: ['Eighteen thousand. He had me sign a bit of paper so I’d feel better about it. He never once asked for it.'], eff: { st: ['tom_debt'] },
      then: { press: { a: ['And now I don’t owe it, is that it? You think I’d do that for eighteen grand?', '*His voice cracks.', 'He was my brother.'], eff: { strain: 1 } } } },
  ],
  present: [
    { on: ['ev:casino_log', 'ev:bg_tom'], a: ['*He laughs, and then he’s crying.', 'The Meridian. Eight o’clock till nearly one. I told him in August that I’d stopped, and he hugged me.', 'I was at a table when he died. I worked it out. I was on a winning streak.'], eff: { st: ['tom_casino'], rap: 2, strain: -1 } },
    { on: ['ev:loan_note'], a: ['That’s it. He’s drawn a little house on the corner, look. He did that on everything.'], eff: { st: ['tom_debt'], rap: 1 } },
    { on: ['ev:award_photo', 'ev:shelf_mark', 'ev:award'], a: ['The whale! He was so embarrassed by it. He kept it where he could see it from the sofa, though.'], eff: { rap: 1 } },
    { on: ['ev:glassA', 'ev:glassB', 'ev:bottle'], a: ['I don’t drink. That’s the one thing I don’t do.'] },
  ],
};

export const nina: Talk = {
  patience: 9, formal: [],
  presence: [{ loc: 'office', hours: [9, 19] }],
  greet: ['*She shuts the door of the model room behind you.', 'Can they see us in here? Sorry. I know how that sounds.'], greetAgain: ['Is there news?', '*She has been checking the corridor.'],
  bye: ['I should get back. People notice.'],
  fallback: {
    press: ['I’m not hiding anything. I’m just frightened.'], reassure: ['Thank you.', '*Her shoulders come down an inch.'], clarify: ['That’s everything I remember.'], silence: ['*She looks at the door.'],
    corroborate: ['I don’t think anyone else knows.'], present: ['I don’t recognise it.', 'I’m sorry, no.'],
  },
  topics: [
    { id: 'row', cat: 'Monday', q: 'What did you hear on Monday?', a: ['Everybody heard. Daniel said, “You’ve been bleeding us for two years.” Marcus said he’d lost his mind.', 'Joanna was at her desk. She went home about ten minutes later. She said she had a headache.'], eff: { st: ['nina_heard'], pe: ['jo'] },
      then: { clarify: { a: ['Joanna Pryce. She does the accounts. She’s Claire’s sister, actually.'], eff: { fl: ['jo_books'] } } } },
    { id: 'worry', cat: 'The invoices', q: 'Was he worried about anything at work?', a: ['*She starts to answer, and looks at the door.', 'You’d have to ask Marcus.'],
      then: {
        reassure: { a: ['It’s my fault. I measured Kestrel Row myself, two days in the rain. And then I saw an invoice from a company called Calder, for the same survey. So I told Daniel.'], eff: { st: ['nina_survey'], rap: 1 } },
        silence: { a: ['I found something. I did a survey, two days in the rain, and then a company called Calder billed us for the same one. I told Daniel, and four days later he was dead.'], eff: { st: ['nina_survey'], rap: 1 } },
        press: { a: ['I don’t know. I’m only a junior.'], eff: { strain: 1 } },
      } },
    { id: 'marcusq', cat: 'People', q: 'Do you think Marcus was stealing?', a: ['I did on Monday. I don’t know. Every one of those invoices was perfect. Coded, dated, filed. Marcus files things on the floor.'] },
  ],
  present: [
    { on: ['ev:survey_invoices'], a: ['That’s the one. “Kestrel Row, two days on site.” Those were my two days. I told him on Thursday. He thanked me, and he looked ill.'], eff: { st: ['nina_survey'], rap: 1 } },
    { on: ['ev:supplier_form'], a: ['*She runs a finger along the bottom line.', '“Entered by J.P.” Joanna enters all of them. But Marcus was in Lisbon that week. I booked his flights. How did he sign it?'], eff: { fl: ['jo_books', 'lisbon'], rap: 1 } },
    { on: ['ev:phone_records'], a: ['That’s me, at 22:21. That was the last one he sent, wasn’t it?', 'I sent back a thumbs-up. That’s the last thing I said to him.'], eff: { rap: 1 } },
    { on: ['ev:brandt_letter'], a: ['He’s selling? Does everybody here have a secret?'] },
  ],
};

export const agnes: Talk = {
  patience: 9, formal: false, refuse: 'Mrs Whitlow would rather you came to her. “I’ve a pupil at four, and I don’t care for lifts.”',
  presence: [{ loc: 'mercer', hours: [8, 20] }],
  greet: ['*She has crossed the lane in her slippers to meet you.', 'I wondered when somebody would come and ask me properly.'], greetAgain: ['Back again. Good.'],
  bye: ['You’ll have to excuse me, dear. I tire.'],
  fallback: {
    press: ['My dear, I taught the oboe to other people’s children for forty years. I don’t frighten.'], reassure: ['Oh, I’m perfectly all right.'], clarify: ['I can only tell you what I saw.'],
    silence: ['*She is quite comfortable with silence.'], corroborate: ['My son’s camera, I suppose.'], present: ['I haven’t my good glasses on.'],
  },
  topics: [
    { id: 'car', cat: 'Monday night', q: 'You saw a vehicle outside the Mercers’.', a: ['Late. I’d gone to draw the curtain. A long silver car, like Claire’s. I thought, oh good, she’s come home early.'], eff: { st: ['agnes_car'] },
      then: {
        clarify: { a: ['Somebody in Claire’s pale coat went up the path with the hood up. I waved. She didn’t wave. Claire always waves.'], eff: { st: ['agnes_coat'] } },
        corroborate: { a: ['My son put a camera in the doorbell. He says it remembers everything for a week. I don’t think it even knows what time it is.'], eff: { cctv: ['doorbell'] } },
      } },
    { id: 'earlier', cat: 'Monday night', q: 'Did you see anybody else that evening?', a: ['A green car, about a quarter past eight. A big fellow with a bottle of wine. When he left, Daniel hugged him on the step.'], eff: { st: ['agnes_green'] },
      then: { clarify: { a: ['He was gone by half past nine. My programme was just starting.'] } } },
    { id: 'couple', cat: 'The Mercers', q: 'What are they like as neighbours?', a: ['He clears my gutters. Cleared. She plays the radio with the windows open, and her taste is excellent. I never heard a raised voice.'], eff: { rap: 1 } },
  ],
  present: [
    { on: ['mk:coat_figure', 'mk:height', 'mk:counter'], a: ['Yes, that’s the coat. But it’s too short on her, isn’t it? It comes right down to Claire’s ankles.'], eff: { st: ['agnes_coat'], rap: 1 } },
    { on: ['mk:marcus_visit'], a: ['That’s him! With the bottle.'], eff: { st: ['agnes_green'] } },
  ],
};

export const dev: Talk = {
  patience: 8, formal: false, refuse: 'Dev can’t leave the till. You’ll have to go to him.',
  presence: [{ loc: 'fenner', hours: [8, 23] }],
  greet: ['*There’s a pharmacology textbook open by the till.', 'Is this about the drive-offs? No. OK. That’s a different sort of card.'], greetAgain: ['Hey. Did it help?'],
  bye: ['I’ve got a queue, sorry.'],
  fallback: { press: ['I’m honestly just the guy on the till.'], reassure: ['No, I’m good.'], clarify: ['That’s it, really.'], silence: ['*He tidies the lighters.'], corroborate: ['It’s all on the cameras.'], present: ['Nope. Sorry.'] },
  topics: [
    { id: 'monday', cat: 'Monday night', q: 'Did you serve anyone unusual late on Monday?', a: ['There was one woman. Half eleven-ish. Hood up, paid cash for diesel, didn’t look at me. She was in the washroom for ages.'], eff: { st: ['dev_woman'], rap: 1 },
      then: {
        clarify: { a: ['Tall. Nearly as tall as me, and I’m five eleven. She had to duck the chewing-gum rack. Silver estate on pump two.'], eff: { st: ['dev_tall'] } },
        silence: { a: ['She put a carrier bag in the bin by pump two. I noticed because there’s a bin right by the door.'], eff: { st: ['dev_bin'] } },
        corroborate: { a: ['It’ll be on the forecourt camera, and the one over the door. Here, I’ll copy them for you.'], eff: { cctv: ['forecourt', 'shopcam'] } },
      } },
    { id: 'cameras', cat: 'The garage', q: 'Can I have your camera footage?', a: ['Take it. The door one’s got the height strip in the picture, for robberies.'], eff: { cctv: ['forecourt', 'shopcam'] } },
  ],
  present: [{ on: ['mk:height', 'mk:counter', 'mk:volvo_fuel', 'mk:bin_drop'], a: ['That’s her. See, she’s right up past the five-six line. I’d say five ten.'], eff: { st: ['dev_tall'], rap: 1 } }],
};

export const colin: Talk = {
  patience: 8, formal: false, refuse: 'Mr Bassett doesn’t drive any more. You’ll have to go to Mill Lane.',
  presence: [{ loc: 'pryce', hours: [8, 22] }],
  greet: ['*He’s at the gate with a ruled exercise book.', 'You’ll be the police. I’ve a log, if it’s any use to you.'], greetAgain: ['I had a feeling you’d be back.'], bye: ['My tea’s going cold.'],
  fallback: { press: ['I put down what I see. I don’t put down what I think.'], reassure: ['I’m not upset. I’m retired.'], clarify: ['I’ve given you the times.'], silence: ['*He checks his watch against yours.'], corroborate: ['It’s in the log.'], present: ['Not on my line.'] },
  topics: [
    { id: 'night', cat: 'Monday night', q: 'Did you notice anything on Monday night?', a: ['A car pulled in next door at seven minutes to midnight. Diesel. Joanna’s is electric; you can’t hear it, which I don’t hold with.'], eff: { st: ['colin_engine'], rap: 1 },
      then: {
        clarify: { a: ['I didn’t hear it leave. I’d had the wireless on till ten. I only heard it come back.'] },
        silence: { a: ['And she had the stove going. At midnight. In a house with the heating on.'] },
      } },
    { id: 'cars', cat: 'Next door', q: 'How were the cars parked?', a: ['At teatime the silver one was nose-in, right up behind Joanna’s. In the morning it was backed in.', 'Joanna always backs in. She reversed a horsebox, as a girl.'], eff: { st: ['colin_parked'] } },
    { id: 'jo', cat: 'Next door', q: 'What sort of neighbour is Joanna?', a: ['First-rate. Nearly lost that house, you know. There was a man with a clipboard. Then, autumn of 2021, it all came right. New gutters and everything.'] },
  ],
  present: [{ on: ['mk:volvo_arrive', 'mk:volvo_bridge', 'mk:volvo_fuel'], a: ['That’s the one. Silver estate. Diesel.'], eff: { st: ['colin_engine'] } }],
};

export const leo: Talk = {
  patience: 7, formal: false, refuse: 'Leo will talk to you at the bar.',
  presence: [{ loc: 'lantern', hours: [10, 23] }],
  greet: ['*He puts a glass of water in front of you without being asked.', 'It’s about Daniel. Yeah. We’ve got his photo up.'], greetAgain: ['Same again?'], bye: ['I’ve got to change a barrel.'],
  fallback: { press: ['I pour the drinks, chief.'], reassure: ['Cheers.'], clarify: ['That’s all I saw.'], silence: ['*He polishes a glass that’s already clean.'], corroborate: ['It’s on the tab.'], present: ['Not one of ours.'] },
  topics: [
    { id: 'marcus', cat: 'Monday night', q: 'Was Marcus Hale here on Monday?', a: ['Came in at five to ten, left at twenty to twelve. He was with a blonde woman in a good suit, over in the corner.'], eff: { st: ['leo_marcus'] },
      then: { clarify: { a: ['Before that? No. We had the quiz on, and he always shouts out the answers. I’d have noticed.'] }, corroborate: { a: ['There’s his tab, with the times on it. Help yourself.'], eff: { ev: ['bar_tab'] } } } },
    { id: 'mood', cat: 'Monday night', q: 'How did he seem?', a: ['Happy. Then not. They signed something on a napkin. I’ve seen divorces, and I’ve seen proposals. It was sort of both.'] },
  ],
  present: [{ on: ['ev:bottle', 'ev:wine_sale'], a: ['That’s from the shop two doors down. Bit grand for a Monday.'] }],
};
