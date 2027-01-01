import type { Talk } from './talk-main';

export const adam: Talk = {
  patience: 10, presence: [{ loc: 'adam', hours: [8, 22] }],
  greet: ['*He opens the door before you knock. He’s been watching the street.', 'Is it about Elena? Is she all right?'],
  greetAgain: ['Have you found her?'],
  bye: ['I’ve got a pupil in five minutes. Please ring me. Whatever it is.'],
  fallback: {
    press: ['I love her. That isn’t a crime.', '*He goes red, and doesn’t answer.'], reassure: ['Nobody’s said that to me for a while.'], clarify: ['That’s how it was.'],
    silence: ['*He picks at a strip of tape on the desk.'], corroborate: ['No. I’m on my own here.'], present: ['I’ve never seen that.', 'I don’t know what that is.'],
  },
  topics: [
    { id: 'evening', cat: 'Thursday night', q: 'Where were you on Thursday evening?', a: ['Here. At home, all evening.'], eff: { st: ['adam_home'] },
      alt: [{ cond: 'st:adam_stop', a: ['You know where I was. Outside. Like a dog.'] }],
      then: { press: { a: ['I was here! I had a lesson.'], eff: { strain: 1 } }, corroborate: { a: ['I taught a lesson at ten, online. Before that… no. Nobody.'] }, silence: { a: ['*He glances at his coat, and away again.'] } } },
    { id: 'marriage', cat: 'Elena', q: 'What went wrong between you?', a: ['Her dad died, and she stopped coming to bed. She was up all night with maps and number plates. I said it was me or the car. That was stupid. I’d never have picked me either.'], eff: { pe: ['parata'], rap: 1 },
      then: { clarify: { a: ['A cream car. She could tell you the year from the door handle.'] } } },
    { id: 'calls', cat: 'Elena', q: 'You rang her fourteen times.', cond: 'ev:phone_records', a: ['I know how it looks. I knew she had a date. I just wanted her to remember that I was there.'],
      then: { press: { a: ['I texted her that he looked boring.', '*He hears what he’s just said.'], eff: { strain: 1 } } } },
  ],
  present: [
    { on: ['ev:parking_ticket', 'mk:adam_leaves', 'st:bea_man', 'ev:butts', 'ev:phone_records'], cond: { not: 'st:adam_stop' }, say: 'You were in Shore Street on Thursday night.', a: ['*He sits down on the floor, with his back against the desk.', 'I parked by the bus stop from ten past nine. I watched her through the window. About twenty past, she came out to ring somebody, and she looked frightened. I nearly got out.', 'The man left. I thought, good. Then I thought, what are you doing? And I drove home. She was still inside.'], eff: { st: ['adam_stop'], rap: 1, loc: ['stop'] } },
    { on: ['ev:divorce'], a: ['I’ll sign it. Tell her that I’ll sign it. Just find her, and I’ll sign it.'] },
    { on: ['ev:her_photo', 'ev:pinboard'], a: ['That’s the sort of car. That’s exactly the sort. She’d have gone through the roof.'] },
  ],
};

export const paul: Talk = {
  patience: 9, presence: [{ loc: 'hq', from: 'D1 10:00', hours: [8, 17] }],
  greet: ['*His jacket is buttoned, and so is he.', 'I’ve come in of my own accord. I’d like that written down.'],
  greetAgain: ['I’ve told you what I know. Will this take long?'],
  bye: ['I have to be at work. I’m sorry.'],
  fallback: {
    press: ['I don’t care for your tone.'], reassure: ['*He loosens a little.', 'It was one dinner. That’s all it was.'], clarify: ['I think I was perfectly clear.'],
    silence: ['*He turns a pale band on his finger where there isn’t a ring.'], corroborate: ['The waitress saw me go.'], present: ['That’s nothing to do with me.'],
  },
  topics: [
    { id: 'evening', cat: 'Thursday night', q: 'How did the evening go?', a: ['Badly. She was charming for an hour, and then I might as well have been a coat. I paid my half and left at about half past nine.'], eff: { st: ['paul_left'] },
      then: { clarify: { a: ['I drove home. I stopped for petrol on Harbour Road.'], eff: { fl: ['petrol'] } }, corroborate: { a: ['I’ll have a receipt. Harbour Road. I’d rather you didn’t post it to my house.'], eff: { fl: ['petrol'] } } } },
    { id: 'change', cat: 'Thursday night', q: 'What changed at nine o’clock?', a: ['She looked over my shoulder, and the colour went out of her face. She got up and took a picture of a photograph, on the wall. Of a car.', 'Then she asked the waitress whose it was.'], eff: { st: ['paul_photo'], pe: ['sadie'], rap: 1 },
      then: { clarify: { a: ['An old one. Cream. There was a label under it.'] }, silence: { a: ['The manager was right behind the waitress. He dropped a fork. I remember, because he didn’t pick it up.'], eff: { st: ['paul_near'] } }, reassure: { a: ['The manager heard her. He was standing there, and he dropped a fork. I thought he was just clumsy.'], eff: { st: ['paul_near'], rap: 1 } } } },
    { id: 'meet', cat: 'Elena', q: 'How did you meet?', a: ['Online. I suggested somewhere in town. She wanted Orsino’s. She was very definite about it.'],
      then: { press: { a: ['I’m separated. It’s complicated. Is this relevant?'], eff: { strain: 1 } } } },
  ],
  present: [
    { on: ['ev:bg_paul', 'ev:petrol'], a: ['*He undoes the top button.', 'I’m married. That’s what I didn’t want to tell you. I bought her flowers at a petrol station. I’m not proud of any of it.'], eff: { st: ['paul_married'], rap: 1 } },
    { on: ['ev:her_photo', 'ev:wall_gap'], a: ['That’s the picture. It was over the brass label. It was there when I left.'], eff: { st: ['paul_photo'] } },
    { on: ['ev:phone_records'], a: ['I was angry. It’s only a text. I sent it from the car park, and then I drove away.'] },
  ],
};

export const sadie: Talk = {
  patience: 11, presence: [{ loc: 'orsino', to: 'D1 19:30' }, { loc: 'orsino', from: 'D2 09:00', hours: [9, 20] }],
  greet: ['*She’s polishing glasses that are already clean.', 'I served her. I keep thinking I should’ve said something. I don’t know what.'],
  greetAgain: ['*She looks over your shoulder to see who’s in the room.', 'Hi. Is it all right to talk here?'],
  bye: ['I’d better get on. He’ll wonder what I’m doing.'],
  fallback: {
    press: ['Please. I need this job.'], reassure: ['*She puts the glass down.', 'Okay. Thanks.'], clarify: ['I think that’s it. Sorry.'],
    silence: ['*She polishes.'], corroborate: ['You could ask the others. There’s only us.'], present: ['I don’t think I’ve seen that.', 'Sorry. No.'],
  },
  topics: [
    { id: 'table', cat: 'Thursday night', q: 'What do you remember about table six?', a: ['They were fine till nine. Then she got up to look at the photos, and she asked me whose car it was in the opening-night one. I said it was old Mr Orsi’s.', 'She went really still. She said, “Has he still got it?”'], eff: { st: ['sadie_asked'], pe: ['vittorio', 'paul'], rap: 1 },
      then: { clarify: { a: ['I said I thought he’d sold it. Matteo was right behind me. He said, “Years ago,” and then he asked me to do table four.'] }, reassure: { a: ['She tipped me. She came all the way back to the table to do it, and she forgot her scarf. It was still on the chair when she’d gone.'], eff: { fl: ['scarf_known'], rap: 1 } } } },
    { id: 'picture', cat: 'The restaurant', q: 'When did that photograph come down?', cond: { any: ['ev:wall_gap', 'st:sadie_asked', 'st:matteo_photo', 'st:paul_photo'] }, a: ['Last night. It was there at nine. When I did the chairs at half past eleven, it wasn’t.'], eff: { st: ['sadie_wall'] },
      then: { corroborate: { a: ['I dust them on Thursdays. I’d dusted it at five.'] } } },
    { id: 'later', cat: 'Thursday night', q: 'What happened after she left?', a: ['Nothing, really. I had two tables. Matteo went out at about half past ten, and I did the last bit on my own. He came back at twenty past eleven.'], eff: { st: ['sadie_gone'] },
      then: {
        clarify: { a: ['Before that he was out the back for ages. I needed him for the card machine, and the store room was locked. It’s never locked.'], eff: { fl: ['store_locked'] } },
        reassure: { a: ['*She says it to the glass.', 'He’d changed his shirt. It still had the creases in it, from the packet. I said, “Nice shirt,” and he didn’t laugh.'], eff: { st: ['sadie_shirt'], rap: 1 } },
        silence: [{ cond: 'rap:sadie>=1', a: ['*She says it to the glass.', 'He’d changed his shirt. It had creases in it, from the packet.'], eff: { st: ['sadie_shirt'] } }, { a: ['*She almost says something, and then the kitchen door swings, and she doesn’t.'] }],
      } },
    { id: 'boss', cat: 'The restaurant', q: 'What are they like to work for?', a: ['Mr Orsi’s lovely. He can hardly see. He knows who you are by your footsteps. Matteo’s always nice. He’s so nice that it makes you tired.'], eff: { rap: 1 },
      then: { clarify: { a: ['They’ve got a boathouse somewhere. He said once that we could have the staff party there, and then he said we couldn’t.'], eff: { fl: ['boathouse_heard'] } } } },
    { id: 'van', cat: 'Thursday night', q: 'Was there a van in the car park?', cond: { any: ['pe:denis', 'mk:van_yard', 'ev:oil_drums'] }, a: ['That’s Denis. He does the linen. He comes late sometimes for the old oil. Don’t tell anyone I said that.'], eff: { pe: ['denis'] } },
  ],
  present: [
    { on: ['ev:shirt'], a: ['That’s Matteo’s. Mr Orsi couldn’t get one arm in that.', '*Then she sees the cuff.'], eff: { st: ['sadie_shirt'], rap: 1 } },
    { on: ['ev:scarf', 'mk:scarf_chair', 'mk:scarf_taken'], a: ['That’s hers! It was on her chair. Matteo picked it up. He said, “I’ll run after her.”'], eff: { fl: ['scarf_known'], rap: 1 } },
    { on: ['ev:her_photo'], a: ['That’s the one. That’s what she was looking at.'], eff: { st: ['sadie_asked'] } },
    { on: ['ev:key_board'], a: ['The creek one’s always there. It’s got a cork on it. It was there on Thursday, when I got the cellar key.'], eff: { rap: 1 } },
  ],
};

export const denis: Talk = {
  patience: 9, presence: [{ loc: 'orsino', from: 'D1 13:00', to: 'D1 18:15' }, { loc: 'orsino', from: 'D2 09:00', hours: [9, 14] }],
  greet: ['*He’s leaning on the van with his arms folded.', 'Go on, then. I know who you’ve come about, and I know what’s on my sheet.'],
  greetAgain: ['What is it now?'],
  bye: ['I’ve got eleven more drops. We’re done.'],
  fallback: {
    press: ['I did my time for that. Twenty-six years ago.'], reassure: ['*He unfolds one arm.', 'All right. Fair enough.'], clarify: ['I said what I said.'],
    silence: ['*He lights a cigarette, and takes his time over it.'], corroborate: ['The van’s got a tracker in it. Ask the depot.'], present: ['Nothing to do with me.'],
  },
  topics: [
    { id: 'evening', cat: 'Thursday night', q: 'You were here on Thursday night.', a: ['I cut through the car park to turn round. I didn’t stop, and I didn’t see anyone.'], eff: { st: ['denis_through'] },
      alt: [{ cond: 'st:denis_oil', a: ['Two minutes. Two drums. You know that.'] }],
      then: {
        reassure: [{ cond: 'st:denis_oil', a: ['*He looks at the staff door.', 'I saw it in my mirror, pulling out. That door was open, and the young one was standing in it, holding up something red. She was walking back to him. She wasn’t frightened or anything.'], eff: { st: ['denis_mirror'], rap: 1 } }, { a: ['I’m not being funny. I just don’t want any trouble over nothing.'], eff: { rap: 1 } }],
        clarify: [{ cond: 'st:denis_oil', a: ['There was a girl by a red car. I went round her. In my mirror I saw her walking back to that door. The young one was in it, holding up something red.'], eff: { st: ['denis_mirror'] } }, { a: ['In one side, and out the same side.'] }],
        press: { a: ['You want to pin it on the bloke with the record. Go on. They always do.'], eff: { strain: 1 } },
      } },
    { id: 'record', cat: 'About him', q: 'Tell me about 1998.', cond: { any: ['ev:van_log', 'st:matteo_door'] }, a: ['A fight, in a car park. I was twenty-five, and he started it, and I finished it. I’ve got a granddaughter now.'], eff: { rap: 1 } },
  ],
  present: [
    { on: ['ev:oil_drums', 'mk:van_yard', 'ev:van_log'], cond: { not: 'st:denis_oil' }, say: 'You were here for two minutes, not for two seconds.', a: ['*He looks at the drums, and then at his boots.', 'The oil. I stopped for the oil. I sell it on. I’ve never told my boss, and I’d be glad if you didn’t.'], eff: { st: ['denis_oil'], rap: 1 } },
    { on: ['mk:two_figures', 'mk:staff_door', 'mk:elena_car'], cond: 'st:denis_oil', a: ['That’s it. That’s what I saw in the mirror. The young one, holding up something red, and her walking back to him.'], eff: { st: ['denis_mirror'] } },
  ],
};

export const bea: Talk = {
  patience: 10, presence: [{ loc: 'stop', hours: [8, 21] }],
  greet: ['*She comes down from the flat above the chemist’s in her uniform coat.', 'Bea Lindgren. I’m on nights. I was here for the last bus, same as always.'],
  greetAgain: ['You’ve caught me before my shift. Go on.'],
  bye: ['I must get some sleep. I’ve got a ward tonight.'],
  fallback: { press: ['I’m a nurse, dear. I’ve been shouted at by experts.'], reassure: ['I’m all right. It’s her I’m thinking of.'], clarify: ['No, that’s the whole of it.'], silence: ['*She waits. She’s better at it than you are.'], corroborate: ['There’s a camera in the shelter. Ask the bus people.'], present: ['I couldn’t tell you.'] },
  topics: [
    { id: 'night', cat: 'Thursday night', q: 'What did you see on Thursday?', a: ['A man in a grey car, smoking, for half an hour. I thought, you’re waiting for somebody who doesn’t know it. He drove off before the lady came out.'], eff: { st: ['bea_man'], rap: 1 },
      then: { clarify: { a: ['About twenty-five to ten. I looked at the clock, because of the bus.'] }, corroborate: { a: ['There’s a camera in the shelter. It’s always on.'], eff: { fl: ['stopcam_seen'] } } } },
    { id: 'lady', cat: 'Thursday night', q: 'Did you see her come out?', a: ['A long coat, walking fast, over to the cars. Then the laundry van came through and I lost her.'],
      then: {
        clarify: { a: ['I didn’t see any more. But I heard it. A man called out, quite friendly. “Miss! Your scarf!” And she laughed, and went back.'], eff: { st: ['bea_voice'] } },
        silence: { a: ['Somebody called her. A man. “Miss! Your scarf!” She laughed. It was such an ordinary thing. I forgot about it until just now.'], eff: { st: ['bea_voice'] } },
      } },
  ],
  present: [
    { on: ['mk:adam_leaves', 'ev:butts', 'ev:parking_ticket'], a: ['That’s the man with the cigarettes. That’s him going.'], eff: { st: ['bea_man'] } },
    { on: ['mk:two_figures', 'mk:staff_door', 'ev:scarf', 'mk:scarf_taken'], a: ['That’s right. That’s when he called out. “Miss! Your scarf!”'], eff: { st: ['bea_voice'] } },
  ],
};

export const parata: Talk = {
  patience: 11, presence: [{ loc: 'hq', hours: [9, 18] }],
  greet: ['*There’s one brown folder on her desk, squared to the corner. She’s had it out since this morning.', 'Ana Parata, collisions. I heard the name on the radio, and I felt sick.'],
  greetAgain: ['I’ve been through it again. Ask me.'],
  bye: ['I’ve got a tribunal at the top of the hour. Leave me a note.'],
  fallback: { press: ['You can’t be harder on me than I’ve been.'], reassure: ['Thank you. I don’t think I’ve earned it.'], clarify: ['It’s all in the folder.'], silence: ['*She squares the folder again.'], corroborate: ['It’s on paper. All of it.'], present: ['That isn’t from my case.'] },
  topics: [
    { id: 'case', cat: '2019', q: 'What happened to Peter Lind?', a: ['He was walking home along Shore Road, at ten past one on a Sunday morning. He had a scarf on, and a torch. Somebody hit him and carried on toward Bay Road.', 'This is the file. And this is all the driver left us.'], eff: { ev: ['old_file', 'lampglass'], rap: 1 },
      then: {
        clarify: { a: ['We made a list of cream cars. Vittorio Orsi was on it. He told a constable that he’d sold his, and somebody ticked the box. That’s on me.'], eff: { st: ['parata_list'], pe: ['vittorio'] } },
        reassure: { a: ['There were forty-one names. I had one constable, for a week. Orsi said that he’d sold it, and we ticked him off. I should have asked who to.'], eff: { st: ['parata_list'], pe: ['vittorio'], rap: 1 } },
      } },
    { id: 'elena', cat: 'Elena', q: 'You knew Elena?', a: ['She wrote to me every November. On Wednesday she wrote again. She was going to look at the last three, and she’d be sensible.'], eff: { st: ['parata_elena'] },
      then: { silence: { a: ['I wrote back, “Good luck.”', '*She doesn’t say anything for a while.'], eff: { rap: 1 } } } },
  ],
  present: [
    { on: ['ev:her_photo'], a: ['*She gets a magnifying glass out of the drawer, and her hand isn’t steady.', 'Ribbed, both sides. Whole, both sides. On the second. He died on the third. Get that to the glass section, with mine.'], eff: { ev: ['old_file', 'lampglass'], rap: 1 } },
    { on: ['ev:pinboard'], a: ['She did it better than we did.'], eff: { ev: ['old_file'] } },
    { on: ['ev:coupe', 'ev:lamp_order', 'ev:glass_match', 'ev:coupe_reg'], a: ['That’s him, then. That’s four years. Whoever was insured to drive it that night is the one I want.'], eff: { rap: 1 } },
  ],
};

export const tull: Talk = {
  patience: 10, presence: [{ loc: 'creek', hours: [8, 21] }],
  greet: ['*She has binoculars round her neck and a cat under one arm.', 'Winifred Tull. I do the bird count. I don’t miss a great deal.'],
  greetAgain: ['There you are. I’ve been keeping notes.'],
  bye: ['The tide’s turning, and I’ve got to do the waders. Come back.'],
  fallback: { press: ['I’m seventy-two. I’ve nothing to gain by making it up.'], reassure: ['Oh, I’m quite all right. The cat’s upset.'], clarify: ['That’s what I wrote down.'], silence: ['*She looks at the boathouse through her binoculars.'], corroborate: ['It’s in the bird book, with the times.'], present: ['That’s no use to me. Show me something with feathers.'] },
  topics: [
    { id: 'thursday', cat: 'The creek', q: 'Has anybody been at the boathouse?', a: ['On Thursday, near eleven at night. A dark estate car. It put up every curlew on the marsh. It stayed for ten minutes or so.'], eff: { st: ['tull_light'], rap: 1 },
      then: {
        clarify: { a: ['It was the young one. The old man hasn’t been here since he lost his sight. I know the walk.'], eff: { st: ['tull_young'] } },
        silence: { a: ['I’ve heard knocking, since. Not regular. I told myself that it was a loose boat.', '*She puts the cat down.', 'There isn’t a boat.'], eff: { st: ['tull_knock'] } },
        corroborate: { a: ['It’s in the bird book. “22.50, car. Curlew, all.”'] },
      } },
    { id: 'since', cat: 'The creek', q: 'Anything since then?', a: ['He came back this morning with a carrier bag. He took it in, and he didn’t bring it out. And there’s a knocking. I told myself that it was a loose boat.'], eff: { st: ['tull_knock'] },
      then: { clarify: { a: ['There isn’t a boat. There hasn’t been a boat for years.'] } } },
  ],
  present: [
    { on: ['mk:estate_leaves', 'ev:estate_mud'], a: ['That’s the car. With its tail down, like that, going in. Not coming out.'], eff: { st: ['tull_light'] } },
  ],
};
