import type { Talk } from '../last-seen/talk-main';

export const graham: Talk = {
  patience: 11, formal: { any: ['t>=D2 08:00', 'fl:warrant_graham', 'mk:graham_leaves', 'mk:seat_empty'] }, refuse: 'He’d rather not go to the station. He has a son to look after.',
  presence: [{ loc: 'hall', hours: [8, 20] }],
  greet: ['*He stands up, shakes your hand, and sits down again in the same chair.', 'Terrible thing. Theo’s hardly slept. How can I help?'],
  greetAgain: ['*He looks past you first, for his son.', 'Detective. I thought we’d covered everything.'],
  bye: ['I ought to see how Theo is. Excuse me.'],
  fallback: {
    press: ['There’s no need for that.', 'I’ve been perfectly open with you.'], reassure: ['Thank you. It’s been hard on the boy.'], clarify: ['I can’t be any clearer than that.', 'It’s on the broadcast.'],
    silence: ['*He smooths one cuff, and then the other.', '*He waits. He’s used to watching people think.'], corroborate: ['Sixty people were in this room.', 'It’s on the broadcast. That’s rather the point of a broadcast.'], present: ['I don’t see what that has to do with me.', 'I’ve never seen that.'],
  },
  topics: [
    { id: 'evening', cat: 'Saturday night', q: 'Where were you on Saturday evening?', a: ['Here. In this chair, from half past eight until my son resigned. I didn’t leave it all evening.', 'It’s on the broadcast. Look at nine minutes to eleven, if you like. I’m sitting there like a lemon.'], eff: { st: ['graham_chair'], cctv: ['hallcam'] },
      alt: [{ cond: 'st:graham_out', a: ['I’ve told you. I went out for some air, and I came back.'] }],
      then: { clarify: { a: ['Nine minutes to eleven. You asked about the evening, so I picked a time.', '*You hadn’t told him what time it happened. Nobody has.'], eff: { fl: ['odd_time'] } }, corroborate: { a: ['The ladies in the next chairs. Ask them. They were asleep, mind you.'] }, press: { a: ['I watched my son lose a game of chess. It isn’t a crime. It only feels like one.'], eff: { strain: 1 } } } },
    { id: 'voss', cat: 'Leonard Voss', q: 'Did you know Leonard Voss?', a: ['To nod to. He ran a good tournament. What was he doing in that girl’s room, though? That’s what I’d be asking.'], eff: { st: ['graham_slip'] },
      then: { clarify: { a: ['Miss Duarte’s. 314. I thought… well, that’s what people are saying.'], eff: { strain: 1 } }, silence: { a: ['*He goes back over what he’s just said. You watch him do it.', 'One hears things. In a hotel.'], eff: { strain: 1 } } } },
    { id: 'theo', cat: 'His son', q: 'Tell me about Theo’s chess.', a: ['He’s got a gift. I gave up my business for it. There’s a university in America that will take him for nothing, if he wins here. They ring me. They don’t ring him.'], eff: { pe: ['theo'] },
      then: { reassure: { a: ['You do everything for them. You don’t count it up. You just do the next thing.'], eff: { rap: 1 } }, clarify: { a: ['Saturday was a bad night. He lost his thread in the middle of the game. It happens to all of them.'] } } },
    { id: 'complaint', cat: 'His son', q: 'Somebody had complained about Theo.', cond: { any: ['st:ines_knew', 'st:helene_told', 'st:helene_warned', 'ev:tablet'] }, a: ['Some people can’t stand to lose to a nineteen-year-old. I wasn’t worried.'],
      then: { press: { a: ['I said that I wasn’t worried.'], eff: { strain: 1 } } } },
    { id: 'marisol', cat: 'Saturday night', q: 'You helped the housekeeper with her towels.', cond: 'st:mari_towels', a: ['Did I? I expect so. I was brought up to. She’d dropped half of them.'], then: { clarify: { a: ['I didn’t touch anything else, if that’s what you’re asking.', '*It wasn’t what you’d asked.'], eff: { strain: 1 } } } },
  ],
  present: [
    { on: ['mk:graham_leaves', 'mk:seat_empty', 'mk:graham_back', 'st:theo_empty'], cond: { not: 'st:graham_out' }, say: 'That’s your chair. You aren’t in it.', a: ['*He looks at the picture, and then at the clock in the corner of it, and you can see him doing the subtraction.', 'All right. I went out for some air. Five minutes. Ten. I didn’t want Theo to think that I’d walked out on him.'], eff: { st: ['graham_out'], strain: 1 } },
    { on: ['ev:thanks_note', 'ev:night_book', 'ev:sleeve', 'st:ines_swap', 'st:oskar_swap'], say: 'It wasn’t her room any more. They’d changed.', a: ['*For a long moment he doesn’t do anything at all.', '“Changed,” he says.', '*He takes out a handkerchief, folds it in four, and puts it away again without using it.'], eff: { strain: 1, fl: ['graham_swap'] } },
    { on: ['ev:slip', 'ev:switchboard', 'st:oskar_rang'], a: ['I wanted to wish Miss Duarte luck. I thought better of it.'], eff: { strain: 1 } },
    { on: ['ev:poster', 'st:helene_delay', 'ev:federation'], a: ['Fifteen minutes? Is it really? I’m afraid I never look at the small print.'], eff: { strain: 1 } },
    { on: ['ev:button', 'ev:ear_exam', 'ev:tablet', 'ev:gamelog', 'ev:engine', 'st:theo_moves'], a: ['You leave my son out of this. Whatever you think that I’ve done, he’s done nothing. Nothing.'], eff: { strain: 1 } },
    { on: ['ev:jumper_exam', 'ev:card_exam', 'ev:jumper', 'ev:clock_exam'], a: ['*He looks down at his own left wrist.', 'I’d like to telephone a solicitor. And I’d like somebody to sit with Theo.'], eff: { end: true } },
  ],
};

export const celia: Talk = {
  patience: 11, presence: [{ loc: 'alder', hours: [8, 21] }],
  greet: ['*She’s in the lounge, very upright, with a cup of tea that somebody else has made her.', 'I keep being brought tea. Do sit down.'],
  greetAgain: ['Detective. Is there any more tea in it this time?'],
  bye: ['I think that I’d like to be by myself for a little while.'],
  fallback: { press: ['I was married to him for twenty-eight years. You’ll have to be a good deal ruder than that.'], reassure: ['*Her shoulders come down by half an inch.', 'That’s kind of you.'], clarify: ['I believe that was clear.'], silence: ['*She lets it go on. She’s had a lot of practice.'], corroborate: ['I was alone. That was the whole idea.'], present: ['It means nothing to me.'] },
  topics: [
    { id: 'evening', cat: 'Saturday night', q: 'Tell me about Saturday night.', a: ['I went to bed at ten, and I didn’t speak to anybody.', 'Leonard’s room is next to mine. I heard him come in, at about twenty to twelve. He was humming. He never hums.'], eff: { st: ['celia_heard', 'celia_slept'], loc: ['r402'] },
      then: { clarify: { a: ['402. The next door along. I heard the door, and the kettle, and then the humming.'] }, reassure: { a: ['I nearly knocked. I had something to tell him. I thought that it could wait for the morning.'], eff: { rap: 1 } } } },
    { id: 'room', cat: 'Saturday night', q: 'He was found in 314. Did that surprise you?', a: ['Of course it did. I thought… Well. You can imagine what I thought.'], eff: { st: ['celia_notold'] },
      then: { clarify: { a: ['Nobody told me that he’d changed rooms. If I’d wanted to murder him, Detective, I’d have gone to the wrong door.'], eff: { rap: 1 } } } },
    { id: 'marriage', cat: 'Leonard Voss', q: 'What was he like to be married to?', a: ['Generous. With everybody’s money. He’d give you his coat, and then you’d find that it was yours.'], eff: { rap: 1 },
      then: { silence: { a: ['I did love him. It just stopped being any use.'], eff: { rap: 1 } }, clarify: { a: ['There were credit cards. There was a prize fund. I stopped opening the post.'], eff: { pe: ['dominic'] } } } },
  ],
  present: [
    { on: ['ev:switchboard', 'ev:solicitor', 'ev:bg_celia'], cond: { not: 'st:celia_leaving' }, say: 'You were on the telephone at 22:48, for eighteen minutes.', a: ['*She puts down the cup.', 'I was leaving him. I was talking to a solicitor, in the dark, whispering, in case he heard me through the wall. And there wasn’t anybody there.'], eff: { st: ['celia_leaving'], rap: 1 } },
    { on: ['ev:thanks_note', 'ev:night_book', 'ev:sleeve', 'ev:bar_bill', 'st:ines_swap'], a: ['He gave away his room. To a girl with a draughty window.', '*She almost laughs.', 'That’s the most like him of anything you’ve told me.'], eff: { st: ['celia_notold'], rap: 1 } },
    { on: ['ev:accounts', 'ev:prize_bank'], a: ['So it’s all gone. I did wonder what he’d been so cheerful about.'], eff: { pe: ['dominic'] } },
  ],
};

export const ines: Talk = {
  patience: 11, presence: [{ loc: 'r402', hours: [8, 21] }],
  greet: ['*There’s a board set up on the desk. She moves one piece before she turns round.', 'I was told not to leave. So I’m analysing.'],
  greetAgain: ['You’ve found something. You’ve got the face.'],
  bye: ['I need to think. I do it badly with people here. Sorry.'],
  fallback: { press: ['That’s not an argument. That’s only louder.'], reassure: ['Thank you. I’m all right. I’m just slow today.'], clarify: ['I said it as exactly as I could.'], silence: ['*She looks at the board. She’s quite happy to wait.'], corroborate: ['It’s written down. I write everything down.'], present: ['I don’t know what that is.'] },
  topics: [
    { id: 'room', cat: 'Saturday night', q: 'You’re in Mr Voss’s room.', a: ['He gave it to me. My window wouldn’t shut, and there was a lorry. He said that a player needed her sleep more than he did.', '314 was mine until twenty to seven.'], eff: { st: ['ines_swap'], rap: 1 },
      then: { clarify: { a: ['Who knew? Him, me, and the man with the fountain pen.'], eff: { pe: ['oskar'] } }, reassure: { a: ['*She’s very still.', 'It was my bed. I’ve been trying not to work that one out to the end.'], eff: { rap: 1, fl: ['ines_target'] } } } },
    { id: 'game', cat: 'The tournament', q: 'How was the game?', a: ['Strange. For two hours he was perfect. Then, at about ten to eleven, he looked up at the chairs, and he went white. For twenty minutes he played like a boy. Then he was perfect again. By then it was too late.'], eff: { st: ['ines_empty'], pe: ['theo', 'graham'], loc: ['hall'] },
      then: { clarify: { a: ['The chairs at the back, for the families. I don’t look at them myself. They breathe.'] } } },
    { id: 'theo', cat: 'The tournament', q: 'What do you think of Theo Rusk?', a: ['I think he’s a nice boy, and that those aren’t his moves. I went to the arbiter on Saturday, at ten past six. I said that I’d bring her the proof in the morning.'], eff: { st: ['ines_knew'], pe: ['helene', 'theo'] },
      then: { clarify: { a: ['It’s on my tablet. I’d left it in the room while I was playing. We aren’t allowed to have them in the hall.'], eff: { fl: ['tablet_known'] } }, corroborate: { a: ['Madame Aubry. She wrote it down, and she looked sad.'] } } },
  ],
  present: [
    { on: ['ev:thanks_note'], a: ['I put it on the mirror so that he’d see it in the morning.'], eff: { st: ['ines_swap'] } },
    { on: ['ev:slip', 'ev:roomlist', 'ev:switchboard'], a: ['Somebody asked for my room, while I was walking down to play.', '*She picks up a pawn and holds on to it.', 'Then they didn’t come for him.'], eff: { fl: ['ines_target'], rap: 1 } },
    { on: ['ev:tablet', 'ev:gamelog'], a: ['Look at the times. Three minutes, three minutes, three minutes. Nobody thinks like that. And then eleven.'], eff: { st: ['ines_knew'] } },
  ],
};

export const theo: Talk = {
  patience: 9, presence: [{ loc: 'alder', hours: [8, 21] }],
  greet: ['*He’s on the stairs, in yesterday’s clothes.', 'Dad said I should only talk to you if he’s here. He isn’t, though.'],
  greetAgain: ['*He moves up, to make room for you on the step.'],
  bye: ['I can’t. Sorry. I can’t.'],
  fallback: { press: ['*He looks at his shoes.', 'I don’t know. I don’t know!'], reassure: ['*He nods, very fast, several times.'], clarify: ['I don’t know how to say it.'], silence: ['*He picks at the stair carpet.'], corroborate: ['Ask Dad. No. Don’t.'], present: ['I don’t know what that is.'] },
  topics: [
    { id: 'game', cat: 'Saturday night', q: 'What went wrong in the game?', a: ['I had a bad patch. Everybody has a bad patch.'], eff: { st: ['theo_play'] }, alt: [{ cond: 'st:theo_moves', a: ['You know what went wrong. I had to play it myself.'] }],
      then: { reassure: { a: ['I used to be all right, you know. Not brilliant. I used to like it.'], eff: { rap: 1 } }, press: { a: ['I lost, okay? I lost!'], eff: { strain: 1 } }, silence: { a: ['It went quiet. That’s all. It just went really quiet.'], eff: { rap: 1 } } } },
    { id: 'dad', cat: 'His father', q: 'Where was your father during the game?', a: ['In his chair. He’s always in his chair.'], alt: [{ cond: 'st:theo_moves', a: ['The clicks stopped. I looked up, and his chair was empty. He was gone for nearly half an hour.', 'He came back with his sleeve wet. He said that he’d washed his hands.'], eff: { st: ['theo_empty'] } }],
      then: { reassure: { cond: 'st:theo_moves', a: ['You can look in our room. It’s my room as well. I want you to look.'], eff: { fl: ['theo_let'], loc: ['r207'], rap: 1 } }, clarify: { cond: 'st:theo_moves', a: ['You can look in our room. It’s my room too. He can’t say no if I say yes, can he?'], eff: { fl: ['theo_let'], loc: ['r207'] } }, silence: { a: ['*He starts to say something, and bites it off.'] } } },
  ],
  present: [
    { on: ['ev:gamelog', 'ev:button', 'ev:earpiece', 'ev:ear_exam', 'ev:tablet', 'ev:rating', 'mk:theo_alone', 'mk:seat_empty'], cond: { not: 'st:theo_moves' }, say: 'These aren’t your moves, Theo. Apart from five of them.', a: ['*He puts his face in his hands. When he takes it out again, he looks about twelve.', 'Dad sends them. He presses, and I hear it. He’s done it since October. I asked him to stop. He said, “After this one.”'], eff: { st: ['theo_moves'], rap: 1 } },
    { on: ['ev:doorlog', 'ev:bedclock', 'mk:seat_empty', 'mk:graham_leaves'], cond: 'st:theo_moves', a: ['*He looks at the time, and then he counts something on his fingers, and then he stops counting.', 'He was gone for nearly half an hour. He came back with his sleeve wet.'], eff: { st: ['theo_empty'] } },
  ],
};

export const dominic: Talk = {
  patience: 9, presence: [{ loc: 'alder', from: 'D1 10:00', hours: [9, 19] }],
  greet: ['*He puts his telephone face down on the table, and then picks it up again.', 'I’ve got a board meeting tomorrow. Can we be quick?'],
  greetAgain: ['Again? Fine.'], bye: ['That’s all that you’re getting without my lawyers.'],
  fallback: { press: ['Do you know how much I’ve put into this town?'], reassure: ['I don’t need to be handled.'], clarify: ['I’ve said it once.'], silence: ['*He checks his telephone.'], corroborate: ['I’ll have my office send you something.'], present: ['Not mine.'] },
  topics: [
    { id: 'evening', cat: 'Saturday night', q: 'You had words with Leonard Voss.', a: ['We had a drink, we disagreed, and I drove home at ten.'], eff: { st: ['dom_home'] }, alt: [{ cond: 'st:dom_office', a: ['I’ve told you where I was. Ask the photocopier.'] }],
      then: { clarify: { a: ['About money. My money. There was forty thousand in that prize fund in January. He couldn’t tell me where it was, so he bought me a whisky.'] }, corroborate: { a: ['I drove. I was by myself. People do go home.'], eff: { strain: 1 } } } },
    { id: 'money', cat: 'Leonard Voss', q: 'What would you have done about the money?', cond: { any: ['ev:accounts', 'st:dom_home', 'ev:prize_bank'] }, a: ['Ruined him. In public, with a microphone, on Sunday afternoon. I’d been looking forward to it. He’s no good to me dead.'], eff: { rap: 1 } },
  ],
  present: [
    { on: ['ev:copier', 'ev:night_book', 'st:oskar_fane'], cond: { not: 'st:dom_office' }, say: 'You didn’t go home at ten.', a: ['*He breathes out through his nose.', 'I was in the manager’s office, copying the tournament’s accounts. I wasn’t supposed to be. Ninety-four pages. It’s all in there. He’d spent the lot.'], eff: { st: ['dom_office'] } },
    { on: ['ev:bar_bill'], a: ['That’s the drink. He signed for it. He wrote down the wrong room and had to cross it out. I thought that he was drunk.'] },
  ],
};

export const marisol: Talk = {
  patience: 11, presence: [{ loc: 'laundry', hours: [8, 20] }],
  greet: ['*She’s folding. She doesn’t stop.', 'I wasn’t here this morning. It was the relief girl who found him. She’s nineteen. Somebody should be with her.'],
  greetAgain: ['*She finishes the corner, and then she looks up.'], bye: ['I’ve got forty beds. I’m sorry.'],
  fallback: { press: ['Please don’t shout. Everybody shouts at housekeeping.'], reassure: ['*The folding slows down.', 'Thank you.'], clarify: ['That’s how it was.'], silence: ['*She folds. She’s started the same sheet twice.'], corroborate: ['The porter saw me. He writes it all down.'], present: ['That isn’t from my floor.'] },
  topics: [
    { id: 'card', cat: 'Saturday night', q: 'Where’s your pass card?', a: ['*She doesn’t look at you.', 'I had it until I went home.'], eff: { st: ['mari_card'] }, alt: [{ cond: 'st:mari_lost', a: ['I told you. It went from the trolley. I should have said so that night. I think about that.'] }],
      then: { reassure: { a: ['*She puts the sheet down.', 'It was gone. At ten past nine, on the second floor. It was on the hook, and then it wasn’t. They take it out of your wages, and then they take your job. I was afraid to say so.'], eff: { st: ['mari_lost'], rap: 1 } }, press: { a: ['I had it. I had it!'], eff: { strain: 1 } }, silence: { a: ['*She folds one more corner. It’s crooked.'] } } },
    { id: 'evening', cat: 'Saturday night', q: 'Tell me about your shift.', a: ['Towels on the third floor, and then towels on the second. Mr Rusk, from 207, stopped to help me when I dropped some. He’s always so polite. I went home at ten, on the bus.'], eff: { st: ['mari_towels'], pe: ['graham'] },
      then: { clarify: { a: ['Just after nine. He picked up the towels, and I went to get the clean ones. He was by the trolley. He said, “You go on. I’ll watch it for you.”'], eff: { rap: 1 } } } },
    { id: 'chute', cat: 'The hotel', q: 'How does the chute work?', a: ['You drop it in, and it lands there. Whatever’s last is on top. Nobody puts anything down after ten, so it’s always my towels on top in the morning.'], eff: { rap: 1 } },
  ],
  present: [
    { on: ['ev:passcard', 'ev:doorlog', 'ev:clocksheet'], cond: { not: 'st:mari_lost' }, say: 'Your card was used at 22:51, and you’d gone home.', a: ['*She sits down on the edge of the bin.', 'It was taken. At ten past nine, from the trolley, on the second floor. I told Oskar that it was in my other apron. I was afraid.'], eff: { st: ['mari_lost'], rap: 1 } },
  ],
};

export const oskar: Talk = {
  patience: 12, presence: [{ loc: 'alder', hours: [8, 21] }],
  greet: ['*He should have gone home three hours ago. His waistcoat is still buttoned.', 'Oskar Lund. Nights. I don’t sleep well when things are untidy.'],
  greetAgain: ['Detective. I’ve been reading my own book, to see what I missed.'], bye: ['The telephone’s been ringing for some time. Forgive me.'],
  fallback: { press: ['I’ve been shouted at by guests in four languages. It doesn’t help in any of them.'], reassure: ['You’re very good.'], clarify: ['I wrote it down at the time.'], silence: ['*He straightens the bell.'], corroborate: ['It’s in the night book.'], present: ['That isn’t ours, I think.'] },
  topics: [
    { id: 'rooms', cat: 'Saturday night', q: 'Who was supposed to be in 314?', a: ['Miss Duarte. They changed at twenty to seven, she and Mr Voss. I made out the new cards myself. Three people knew about it: the two of them, and me.'], eff: { st: ['oskar_swap'], pe: ['ines'], loc: ['r402'] },
      then: { clarify: { a: ['The computer? No. I don’t touch the computer. Young Ben was going to do it in the morning.'], eff: { rap: 1 } } } },
    { id: 'calls', cat: 'Saturday night', q: 'Did anybody ask about her, or about him?', a: ['A man rang down at twelve minutes past eight to ask for Miss Duarte’s room. I was seeing to the boiler. Ben looked at the computer, and told him 314. He isn’t supposed to do that.'], eff: { st: ['oskar_rang'] },
      then: { clarify: { a: ['From inside the hotel, he says. The switchboard would have the extension.'], eff: { fl: ['switchboard'] } } } },
    { id: 'night', cat: 'Saturday night', q: 'Was anything out of the ordinary?', a: ['A man died, Detective.', '*He thinks about it properly.', 'It was a quiet night. Mr Fane’s car left later than I’d expected.'], eff: { pe: ['dominic'] },
      then: { reassure: { a: ['I let Mr Fane into the manager’s office, at twenty-five past ten. He asked me not to mention it, and I’ve been unhappy about it ever since.'], eff: { st: ['oskar_fane'], rap: 1 } }, silence: { a: ['*He takes off his glasses.', 'I let Mr Fane into the office. He asked me not to say so.'], eff: { st: ['oskar_fane'] } } } },
    { id: 'marisol', cat: 'The hotel', q: 'What’s Marisol Vega like?', a: ['Six years, and never a towel out of place. She went home at five past ten. I watched her to the bus stop, as I always do. She’d mislaid her card. I lent her mine to lock up.'], eff: { pe: ['marisol'], loc: ['laundry'], rap: 1 } },
  ],
  present: [
    { on: ['ev:copier', 'ev:night_book'], a: ['Ah. Yes. I let Mr Fane into the office. I should have written that down.'], eff: { st: ['oskar_fane'] } },
    { on: ['ev:slip'], a: ['That’s Ben’s writing. He’s a nice boy. He told a stranger which room a young woman was sleeping in.'], eff: { st: ['oskar_rang'] } },
  ],
};

export const helene: Talk = {
  patience: 11, presence: [{ loc: 'hall', hours: [8, 20] }],
  greet: ['*She’s putting chess pieces into a box, each in its own place.', 'Helene Aubry. I’m the arbiter. I’m the one who’s supposed to notice things.'],
  greetAgain: ['You have another question. Good. So have I.'], bye: ['I must finish the report. The Federation is waiting for it.'],
  fallback: { press: ['I’ve sent grandmasters to bed. Please sit down.'], reassure: ['I’d rather be told off, but thank you.'], clarify: ['I was precise, I think.'], silence: ['*She looks over her glasses until you feel that you’ve run out of time.'], corroborate: ['The boards record everything.'], present: ['That isn’t a tournament matter.'] },
  topics: [
    { id: 'night', cat: 'Saturday night', q: 'Who was in the hall on Saturday night?', a: ['Two players, a dozen people who were mostly asleep, and me. I watch hands. I’m afraid that I don’t watch chairs.'], eff: { pe: ['graham', 'theo', 'ines'] },
      then: { corroborate: { a: ['It was all broadcast. You can have a copy. You’ll want to remember that the broadcast is fifteen minutes behind. The clock on my wall isn’t.'], eff: { st: ['helene_delay'], cctv: ['hallcam'] } }, clarify: { a: ['The broadcast will show you. But it runs fifteen minutes behind, so that nobody at home can help a player. The clock on my wall is right.'], eff: { st: ['helene_delay'], cctv: ['hallcam'] } } } },
    { id: 'complaint', cat: 'The tournament', q: 'Had there been any complaints?', a: ['Miss Duarte came to me at ten past six, about Theo Rusk. She said that it was all on her tablet, in her room. I said that I’d look at it in the morning.'], eff: { st: ['helene_told'], pe: ['ines', 'theo'], loc: ['r402'] },
      then: {
        reassure: { a: ['*She puts a white bishop into the box, and then takes it out again.', 'I told his father. I’ve known him for years. I thought it was the decent thing to do. I told him who it was, and I told him where she kept it.'], eff: { st: ['helene_warned'], pe: ['graham'], rap: 1 } },
        silence: { a: ['I told Graham Rusk. I thought that he ought to hear it from me. I’ve been thinking about that since eight o’clock this morning.'], eff: { st: ['helene_warned'], pe: ['graham'] } },
        clarify: { a: ['I told nobody else. Well.', '*She closes the box.', 'Nobody who wasn’t concerned in it.'] } } },
    { id: 'game', cat: 'The tournament', q: 'What did you make of the game?', a: ['Take the record. Look at the last column from a quarter to eleven. That isn’t a tired player. That’s a different player.'], eff: { ev: ['gamelog'] } },
  ],
  present: [
    { on: ['ev:tablet', 'ev:button', 'ev:ear_exam', 'st:theo_moves'], a: ['So it’s true. I’d hoped that she was only a bad loser. Forgive me. I mean, a bad winner.'], eff: { st: ['helene_told'] } },
    { on: ['ev:poster', 'mk:graham_seat', 'mk:graham_leaves'], a: ['Don’t read the clock in the corner. Read the one on my wall.'], eff: { st: ['helene_delay'] } },
  ],
};
