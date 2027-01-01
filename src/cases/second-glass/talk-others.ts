import type { Person } from '../../engine/types';
type Talk = Pick<Person, 'presence' | 'patience' | 'greet' | 'greetAgain' | 'bye' | 'topics' | 'present' | 'fallback' | 'formal' | 'refuse'>;

export const tom: Talk = {
  patience: 9, formal: [],
  presence: [{ loc: 'tom', hours: [11, 20] }],
  greet: ['*The curtains are closed at midday. He hasn’t slept.', 'Claire rang me. I’d rather do this standing up, if that’s all right.'],
  greetAgain: ['*He looks as though he’s been expecting the knock.', 'Come in. Sorry about the state of it.'],
  bye: ['I need some air. Sorry. I need to get out of here.'],
  fallback: {
    press: ['I don’t know. I don’t know!', '*He flinches.', 'I’ve said. I’ve told you.'], reassure: ['Yeah. OK.', '*He sits down at last.'],
    clarify: ['That’s all there was.', 'I can’t remember it any better than that.'], silence: ['*He picks at a thread on his sleeve.', '*He says “sorry”, to nobody.'],
    corroborate: ['No. I live alone.', 'Nobody. That’s not great, is it?'], present: ['What’s that?', 'I don’t know. Is it Dan’s?', 'No. Sorry.'],
  },
  topics: [
    { id: 'night', cat: 'Monday night', q: 'Where were you on Monday night?', a: ['Here. At home. On my own.'], eff: { st: ['tom_home'] },
      alt: [{ cond: 'st:tom_casino', a: ['At the Meridian. You’ve got it in black and white.'] }],
      then: {
        press: { a: ['I was here! Watching… I had the radio on.', '*There is no radio in the room.'], eff: { strain: 1 } },
        reassure: { a: ['*He shakes his head hard.', 'It isn’t what you think. It’s just stupid. I don’t want Claire to know.'], eff: { rap: 1 } },
        corroborate: { a: ['No. I was on my own. I know how it sounds.'] },
      } },
    { id: 'call', cat: 'Daniel', q: 'You rang Daniel on Monday, just after six.', a: ['To ask for another month. He said, “Tom, I’ve had a horrible day, keep it, keep all of it, just come to dinner on Sunday.”'], eff: { rap: 1 },
      then: { silence: { a: ['That was it. “Come to dinner on Sunday.”'], eff: { rap: 1 } }, clarify: { a: ['He said somebody he trusted had been having him on. I thought he meant me.'] } } },
    { id: 'debt', cat: 'Money', q: 'How much do you owe your brother?', a: ['Eighteen thousand. He had me sign a bit of paper so I’d feel better about it. He never once asked for it.'], eff: { st: ['tom_debt'] },
      then: { press: { a: ['And now I don’t owe it, is that it? You think I’d do that for eighteen grand?', '*His voice cracks.', 'He was my brother.'], eff: { strain: 1 } } } },
    { id: 'watch', cat: 'Money', q: 'What did you pawn?', cond: 'ev:pawn_ticket', a: ['Dad’s watch. Dan thought it got lost in the move. I let him think it.'], eff: { rap: 1 },
      then: { reassure: { a: ['I was going to get it back before Christmas. I had a system. I always have a system.'], eff: { rap: 1 } } } },
    { id: 'who', cat: 'Daniel', q: 'Who might have wanted to hurt him?', a: ['Nobody. Marcus shouts, but Marcus cries at adverts.'], then: { clarify: { a: ['Claire’s sister never thought much of me. But she thought the sun shone out of Dan.'], eff: { rap: 0 } } } },
  ],
  present: [
    { on: ['ev:casino_log', 'ev:casino_chip'], a: ['*He laughs, and then he’s crying.', 'Eight o’clock till nearly one. Four hundred dollars. I told him in August that I’d stopped. I’d told him that, and he’d hugged me.', 'I was at a table when he died. I worked it out. I was on a winning streak.'], eff: { st: ['tom_casino'], rap: 2, strain: -1 } },
    { on: ['ev:loan_note'], a: ['That’s it. He’s drawn a little house on the corner, look. He did that on everything.'], eff: { st: ['tom_debt'], rap: 1 } },
    { on: ['ev:pawn_ticket'], a: ['It was Dad’s. I’m not proud of it.'] },
    { on: ['ev:award_photo', 'ev:shelf_mark', 'ev:award'], a: ['The whale! He was so embarrassed by it. He kept it where he could see it from the sofa, though.'], eff: { rap: 1 } },
    { on: ['ev:glassA', 'ev:glassB', 'ev:bottle'], a: ['I don’t drink. That’s the one thing I don’t do.'] },
  ],
};

export const ray: Talk = {
  patience: 9, formal: [],
  presence: [{ loc: 'kestrel', hours: [8, 17] }],
  greet: ['*He doesn’t stop what he’s doing.', 'You’ve got ten minutes. I’ve concrete coming.'], greetAgain: ['Back again? I should put you on the payroll.'],
  bye: ['Right, that’s your lot. Some of us have a building to put up.'],
  fallback: {
    press: ['Don’t you come on my site and call me a liar.', 'Are you arresting me? No? Well, then.'], reassure: ['I don’t need my hand held.'], clarify: ['What more do you want, a drawing?', 'I said what I said.'],
    silence: ['*He lights a cigarette and lets you wait.'], corroborate: ['Ask the lads.'], present: ['Means nothing to me.', 'What am I looking at?'],
  },
  topics: [
    { id: 'dispute', cat: 'The dispute', q: 'What was your quarrel with Daniel Mercer?', a: ['A hundred and forty thousand, he was sitting on. Over some fire foam in a stairwell. I’ve eleven men to pay.'],
      then: { clarify: { a: ['He was right about the foam. I’ve ripped it out since. Don’t write that down.'], eff: { rap: 1 } }, press: { a: ['I shouted at him. I shout at everybody. Ask the dog.'] } } },
    { id: 'texts', cat: 'The dispute', q: '“You’ll be sorry.” What did that mean?', cond: { any: ['ev:phone_records', 'ev:ray_messages'] }, a: ['It meant lawyers. It’s always lawyers. Did he keep that? He would.'], then: { press: { a: ['I’m a builder. If I was going to do a fellow in, I wouldn’t text him first.'] } } },
    { id: 'night', cat: 'Monday night', q: 'Where were you on Monday night?', a: ['At home. With the wife.'], eff: { st: ['ray_home'] }, alt: [{ cond: 'st:ray_northfield', a: ['Northfield. I told you. Keep your voice down.'] }],
      then: { corroborate: { a: ['You’ll not need to ring her. She’s not well.'], eff: { fl: ['ray_shifty'] } }, press: { a: ['At. Home.'], eff: { strain: 1 } }, silence: { a: ['*He looks over his shoulder at the lads, and lowers his voice.', 'At home. Leave it there.'] } } },
    { id: 'sunday', cat: 'The dispute', q: 'Did you go to his house?', a: ['Sunday. Round the back, in my boots. I gave him a piece of my mind through the glass, and he put the kettle on. You can’t stay angry with a man like that. I tried.'], eff: { st: ['ray_sunday'], rap: 1 } },
  ],
  present: [
    { on: ['mk:ray_van', 'mk:ray_shop', 'ev:docket', 'ev:docket_call'], a: ['*He throws the cigarette away.', 'I was pouring a floor in Northfield till eleven. Cash. The taxman doesn’t know and neither does my wife. Filled the van at Fenner’s on the way home.', 'If that gets out I’m finished. But I wasn’t at Mercer’s.'], eff: { st: ['ray_northfield'], loc: ['fenner'], rap: 1 } },
    { on: ['ev:bootprint', 'ev:boot_match'], a: ['That’s my boot. Sunday. I told you, he made me tea.'], eff: { st: ['ray_sunday'] } },
    { on: ['mk:volvo_fuel', 'mk:counter', 'mk:height', 'mk:bin_drop'], cond: 'st:ray_northfield', a: ['Her? She pulled in as I was going. Hood up, no rain. I held the door for her, and she didn’t say thank you.', 'Tall woman. Walked like her back hurt.'], eff: { fl: ['ray_saw'], rap: 1 } },
    { on: ['ev:ray_messages'], a: ['I’d had a bad day.'] },
  ],
};

export const nina: Talk = {
  patience: 11, formal: [],
  presence: [{ loc: 'office', hours: [9, 18] }],
  greet: ['*She shuts the door of the model room behind you.', 'Can they see us in here? Sorry. I know how that sounds.'], greetAgain: ['Is there news?', '*She has been checking the corridor.'],
  bye: ['I should get back. People notice.'],
  fallback: {
    press: ['I’m not hiding anything. I’m just frightened.', '*She shakes her head.'], reassure: ['Thank you.', '*Her shoulders come down an inch.'], clarify: ['That’s everything I remember.'], silence: ['*She looks at the door.'],
    corroborate: ['I don’t think anyone else knows.'], present: ['I don’t recognise it.', 'I’m sorry, no.'],
  },
  topics: [
    { id: 'row', cat: 'Monday', q: 'What did you hear on Monday?', a: ['Everybody heard. Daniel said, “You’ve been bleeding us for two years.” Marcus said he’d lost his mind.', 'Joanna was at her desk. She went home about ten minutes later. She said she had a headache.'], eff: { st: ['nina_heard'], pe: ['jo'] },
      then: { clarify: { a: ['Joanna Pryce. She does the accounts, Mondays, Wednesdays and Thursdays. She’s Claire’s sister, actually.'], eff: { st: ['marcus_jo'] } }, reassure: { a: ['I think it’s my fault. The argument.'], eff: { rap: 1, fl: ['nina_fault'] } } } },
    { id: 'daniel', cat: 'Daniel', q: 'What was he like to work for?', a: ['He’d redline your drawing until it bled, and then bring you a coffee.'], eff: { rap: 1 }, then: { silence: { a: ['He remembered my mum’s operation. He’d put it in his diary.'], eff: { rap: 1 } } } },
    { id: 'fault', cat: 'The invoices', q: 'Why would it be your fault?', cond: 'fl:nina_fault', a: ['Because I told him. I measured Kestrel Row myself, two days in the rain. And then I saw an invoice from a company called Calder for the same survey.'], eff: { st: ['nina_survey'], rap: 1 },
      then: {
        clarify: { a: ['I told Daniel on Thursday. He thanked me, and he looked ill. He asked me not to mention it.'], eff: { st: ['nina_daniel'] } },
        corroborate: { a: ['My survey’s in the plan chest. It has my name on it, and the date.'], eff: { fl: ['nina_plan'] } },
      } },
    { id: 'worry', cat: 'The invoices', q: 'Was he worried about anything at work?', a: ['*She starts to answer, and looks at the door.', 'You’d have to ask Marcus.'], then: { reassure: { a: ['There was something wrong with some invoices. I found it. I wish I hadn’t.'], eff: { fl: ['nina_fault'], rap: 1 } }, press: { a: ['I don’t know. I’m only a junior.'], eff: { strain: 1 } }, silence: { a: ['I found something. In the invoices. I told him, and four days later he was dead.'], eff: { fl: ['nina_fault'], rap: 1 } } } },
    { id: 'text', cat: 'Monday', q: 'Did you hear from him after work?', cond: { any: ['rap:nina>=1', 'ev:phone_records'] }, a: ['*She turns her phone round so you can read it.', '“You were right about the survey. My office, 9 tomorrow. Say nothing to anyone here yet.” Twenty-one minutes past ten.'], eff: { st: ['nina_text'], ev: ['nina_sms'], rap: 1 },
      then: { silence: { a: ['I sent back a thumbs-up. That’s the last thing I said to him. A thumbs-up.'], eff: { rap: 1 } } } },
    { id: 'marcusq', cat: 'People', q: 'Do you think Marcus was stealing?', a: ['I did on Monday. I don’t know. He can’t work the franking machine. It’d be a very organised thing for him to do.'], then: { clarify: { a: ['Every one of those invoices was perfect. Coded, dated, filed. Marcus files things on the floor.'], eff: { rap: 1 } } } },
  ],
  present: [
    { on: ['ev:survey_invoices'], a: ['That’s the one. Invoice 0417. “Topographic survey, Kestrel Row, two days on site.” Those were my two days.'], eff: { st: ['nina_survey'], fl: ['nina_plan'], rap: 1 } },
    { on: ['ev:supplier_form'], a: ['*She runs a finger along the bottom line.', '“Entered by J.P.” Joanna enters all of them. But this one says it was approved on the second of September. Marcus was in Lisbon all that week. I booked his flights.'], eff: { fl: ['lisbon'], ev: ['lisbon'], rap: 1 } },
    { on: ['ev:phone_records'], a: ['That’s me, at 22:21. That was the last one he sent, wasn’t it?'], eff: { st: ['nina_text'], ev: ['nina_sms'] } },
    { on: ['ev:brandt_letter'], a: ['He’s selling? Does everybody here have a secret?'] },
  ],
};

export const agnes: Talk = {
  patience: 11, formal: false, refuse: 'Mrs Whitlow would rather you came to her. “I’ve a pupil at four, and I don’t care for lifts.”',
  presence: [{ loc: 'whitlow', hours: [8, 20] }],
  greet: ['*A metronome is ticking on the piano. She stops it with one finger.', 'I wondered when somebody would come and ask me properly.'], greetAgain: ['Back again. Sit, sit. Not that one, it’s the cat’s.'],
  bye: ['You’ll have to excuse me, dear. I tire.'],
  fallback: {
    press: ['My dear, I taught the oboe to other people’s children for forty years. I don’t frighten.', 'I’ve told you what I saw, and I’ve told you what I didn’t.'], reassure: ['Oh, I’m perfectly all right.'], clarify: ['I can only tell you what I saw.', 'I wouldn’t like to guess.'],
    silence: ['*She is quite comfortable with silence.'], corroborate: ['My son’s camera, I suppose.'], present: ['Now what’s that, dear?', 'I haven’t my good glasses on.'],
  },
  topics: [
    { id: 'car', cat: 'Monday night', q: 'You saw a vehicle outside the Mercers’.', a: ['Late. I’d gone to draw the curtain. A long silver car, like Claire’s. I thought, oh good, she’s come home early.'], eff: { st: ['agnes_car'], cctv: ['doorbell'] },
      then: {
        clarify: { a: ['Somebody in Claire’s pale coat went up the path with the hood up. I waved. She didn’t wave. Claire always waves.'], eff: { st: ['agnes_coat'] } },
        corroborate: { a: ['My son put a camera in the doorbell. I don’t know how one looks at it. He says it remembers everything for a week. I don’t think it even knows what time it is.'], eff: { cctv: ['doorbell'], fl: ['clock_hint'] } },
        press: { a: ['I’m seventy-four, not blind. It was silver, and it was long.'] },
      } },
    { id: 'earlier', cat: 'Monday night', q: 'Did you see anybody else that evening?', a: ['A green car, about a quarter past eight. A big fellow with a bottle of wine. When he left, Daniel hugged him on the step.'], eff: { st: ['agnes_green'] },
      then: { clarify: { a: ['He was gone by half past nine. My programme was just starting.'] } } },
    { id: 'couple', cat: 'The Mercers', q: 'What are they like as neighbours?', a: ['He clears my gutters. Cleared. She plays the radio with the windows open, and her taste is excellent.'], eff: { rap: 1 }, then: { clarify: { a: ['I never heard a raised voice. Well. On Sunday. A builder in the back garden. And then I saw him through the hedge, drinking tea.'] } } },
    { id: 'sister', cat: 'The Mercers', q: 'Do you know Claire’s sister?', a: ['She came to fetch Claire on Tuesday. Very capable. Tall girl. She washed up all my cups.'], then: { clarify: { a: ['They’ve the same voice, you know. If you shut your eyes you’d think it was one person.'] } } },
  ],
  present: [
    { on: ['mk:coat_figure', 'mk:height', 'mk:counter'], a: ['Yes, that’s the coat. But it’s too short on her, isn’t it? It comes right down to Claire’s ankles.'], eff: { st: ['agnes_coat'], rap: 1 } },
    { on: ['mk:marcus_visit'], a: ['That’s him! With the bottle.'], eff: { st: ['agnes_green'] } },
  ],
};

export const dev: Talk = {
  patience: 10, formal: false, refuse: 'Dev can’t leave the till. You’ll have to go to him.',
  presence: [{ loc: 'fenner', hours: [14, 23], to: 'D4 00:00' }],
  greet: ['*There’s a pharmacology textbook open by the till.', 'Is this about the drive-offs? No. OK. That’s a different sort of card.'], greetAgain: ['Hey. Did it help?'],
  bye: ['I’ve got a queue, sorry.'],
  fallback: { press: ['I’m honestly just the night guy.'], reassure: ['No, I’m good.'], clarify: ['That’s it, really.'], silence: ['*He tidies the lighters.'], corroborate: ['It’s all on the cameras.'], present: ['Nope. Sorry.', 'Couldn’t tell you.'] },
  topics: [
    { id: 'monday', cat: 'Monday night', q: 'Did you serve anyone unusual late on Monday?', a: ['There was one woman. Half eleven-ish. Hood up, paid cash, didn’t look at me. She asked for the washroom key and was in there ages.'], eff: { st: ['dev_woman'], rap: 1 },
      then: {
        clarify: { a: ['Tall. Nearly as tall as me, and I’m five eleven. She had to duck the chewing-gum rack. Silver estate on pump two.'], eff: { st: ['dev_tall'] } },
        silence: { a: ['She put a carrier bag in the bin by pump two. I noticed because there’s a bin right by the door.'], eff: { st: ['dev_bin'] } },
        corroborate: { a: ['It’ll be on the forecourt camera, and the one over the door. Just ask me for them. They wipe after three days.'], eff: { cctv: ['forecourt', 'shopcam'] } },
      } },
    { id: 'cameras', cat: 'The garage', q: 'Can I have your camera footage?', a: ['Take it. They overwrite on Friday morning. The door one’s got the height strip on the frame, for robberies.'], eff: { cctv: ['forecourt', 'shopcam'] } },
    { id: 'bins', cat: 'The garage', q: 'When are the bins emptied?', a: ['Thursdays, six in the morning. They take the lot.'], eff: { fl: ['bins_known'] } },
    { id: 'van', cat: 'Monday night', q: 'Who else was in?', a: ['A builder in a white van, covered in cement. He went just as she came in. He buys the same pasty every time.'], then: { clarify: { a: ['It says Dunmore on the side.'], eff: { pe: ['ray'] } } } },
    { id: 'away', cat: 'The garage', q: 'Will you be here if I need you again?', a: ['Till Thursday. Then I’m in Toronto for my cousin’s wedding. Nine hundred people. Pray for me.'] },
  ],
  present: [
    { on: ['mk:height', 'mk:counter', 'mk:volvo_fuel', 'mk:bin_drop'], a: ['That’s her. See, she’s right up past the five-six line. I’d say five ten.'], eff: { st: ['dev_tall'], rap: 1 } },
  ],
};

export const colin: Talk = {
  patience: 9, formal: false, refuse: 'Mr Bassett doesn’t drive any more. You’ll have to go to Mill Lane.',
  presence: [{ loc: 'pryce', hours: [8, 20], to: 'D3 10:00' }, { loc: 'pryce', hours: [10, 20], from: 'D5 10:00' }],
  greet: ['*He’s at the gate before you’ve parked.', 'You’ll be the police. Nineteen minutes past. I’ve a log, if it’s any use to you.'], greetAgain: ['I had a feeling you’d be back.'], bye: ['My tea’s going cold.'],
  fallback: { press: ['I put down what I see. I don’t put down what I think.'], reassure: ['I’m not upset. I’m retired.'], clarify: ['I’ve given you the times.'], silence: ['*He checks his watch against yours.'], corroborate: ['It’s in the log.'], present: ['Not on my line.'] },
  topics: [
    { id: 'night', cat: 'Monday night', q: 'Did you notice anything on Monday night?', a: ['A car pulled in next door at seven minutes to midnight. Diesel. Joanna’s is electric; you can’t hear it, which I don’t hold with.'], eff: { st: ['colin_engine'], rap: 1 },
      then: {
        clarify: { a: ['I didn’t hear it leave. I’d had the wireless on till ten. I only heard it come back.'] },
        corroborate: { a: ['It’s in the log. Thirty years on the railway. You write it down, or it didn’t happen.'], eff: { ev: ['colin_log'] } },
        silence: { a: ['And she had the stove going. At midnight. In a house with the heating on.'], eff: { st: ['colin_bonfire'] } },
      } },
    { id: 'cars', cat: 'Next door', q: 'How were the cars parked?', a: ['At teatime the silver one was nose-in, right up behind Joanna’s. In the morning it was backed in.', 'Joanna always backs in. She reversed a horsebox, as a girl.'], eff: { st: ['colin_parked'] }, then: { clarify: { a: ['I saw it at six, when I let the cat out. Backed in, neat as you like. The sister came out half an hour later and sat in it for a good minute before she started it.'] } } },
    { id: 'jo', cat: 'Next door', q: 'What sort of neighbour is Joanna?', a: ['First-rate. Nearly lost that house, you know. There was a man with a clipboard. Then it all came right.'], then: { clarify: { a: ['Autumn of 2021, I’d say. New gutters and everything.'], eff: { fl: ['gutters'] } } } },
    { id: 'away', cat: 'Next door', q: 'Are you around this week?', a: ['I’m off to my daughter’s on Thursday, on the 10:22. Back on Saturday.'] },
  ],
  present: [{ on: ['mk:volvo_arrive', 'mk:volvo_bridge', 'mk:volvo_fuel'], a: ['That’s the one. Silver estate. Diesel.'], eff: { st: ['colin_engine'] } }],
};

export const leo: Talk = {
  patience: 8, formal: false, refuse: 'Leo will talk to you at the bar.',
  presence: [{ loc: 'lantern', hours: [11, 23] }],
  greet: ['*He puts a glass of water in front of you without being asked.', 'It’s about Daniel. Yeah. We’ve got his photo up.'], greetAgain: ['Same again?'], bye: ['I’ve got to change a barrel.'],
  fallback: { press: ['I pour the drinks, chief.'], reassure: ['Cheers.'], clarify: ['That’s all I saw.'], silence: ['*He polishes a glass that’s already clean.'], corroborate: ['Camera over the door.'], present: ['Not one of ours.'] },
  topics: [
    { id: 'marcus', cat: 'Monday night', q: 'Was Marcus Hale here on Monday?', a: ['Came in at five to ten, left at twenty to twelve. He was with a blonde woman in a good suit, over in the corner.'], eff: { st: ['leo_marcus'] },
      then: { clarify: { a: ['He says he was here from seven thirty? No. I’d have noticed. We had the quiz on, and he always shouts out the answers.'], eff: { fl: ['marcus_gap'], rap: 1 } }, corroborate: { a: ['There’s a camera over the door, and there’s his tab. Help yourself.'], eff: { cctv: ['barcam'], ev: ['bar_tab'] } } } },
    { id: 'mood', cat: 'Monday night', q: 'How did he seem?', a: ['Happy. Then not. He kept turning his phone over.'], then: { clarify: { a: ['They signed something on a napkin. I’ve seen divorces, and I’ve seen proposals. It was sort of both.'], eff: { fl: ['ask_sylvia'] } } } },
    { id: 'daniel', cat: 'Daniel', q: 'Did Daniel drink here?', a: ['Birthdays. One glass of red. He’d bring the empty back to the bar himself.'] },
  ],
  present: [{ on: ['mk:brandt', 'mk:marcus_bar'], a: ['That’s them. Corner table.'], eff: { st: ['leo_marcus'] } }],
};
