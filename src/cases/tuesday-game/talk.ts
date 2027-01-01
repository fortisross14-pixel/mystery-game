import type { Talk } from '../last-seen/talk-main';
export const neil: Talk = {
  patience: 12, presence: [{ loc: 'farrow', hours: [8, 20] }], refuse: 'He’d rather stay at the house. Somebody has to ring people.',
  greet: ['*He’s still in his driver’s jacket. He’s made tea, and hasn’t drunk it.', 'I found him. I thought that he was asleep.'], greetAgain: ['Is there any news?'], bye: ['I’ll be here.'],
  fallback: { press: ['I’m telling you the truth.'], reassure: ['Thanks.'], clarify: ['That’s all there is to it.'], silence: ['*He turns his cup round, and round again.'], corroborate: ['Ask at the depot. They know me.'], present: ['I don’t know anything about that.'] },
  topics: [
    { id: 'morning', cat: 'This morning', q: 'Tell me about this morning.', a: ['I look in every morning, before my shift. I’ve got a key. He was in his chair, with the lamp on.'], eff: { st: ['neil_key'] }, then: { reassure: { a: ['He brought me up, you know. From when I was nine.'], eff: { rap: 1 } } } },
    { id: 'tuesday', cat: 'Tuesday', q: 'Where were you on Tuesday?', a: ['At work. I was on the number 7 from two o’clock until half past ten.'], eff: { st: ['neil_work'] }, then: { corroborate: { a: ['There’s a camera on the bus. You can watch me eat a sandwich at the lights.'] } } },
    { id: 'money', cat: 'His uncle', q: 'Did you and your uncle get on?', a: ['Yes. Mostly.', '*He looks at the other chair.', 'We had a row on Monday. I owe him money, and I asked him for more. He said no, and he was right. I never said sorry.'], eff: { st: ['neil_row'] }, then: { clarify: { a: ['Two thousand. I suppose that I get the house now. I’d rather have the row back.'], eff: { fl: ['neil_heir'] } } } },
    { id: 'chess', cat: 'Tuesday', q: 'Who plays chess with him?', a: ['Hugh. Hugh Pellow. Every Tuesday for years. Uncle Edwin fills the decanter, they play, and Hugh pours. He makes a ceremony of it.'], eff: { st: ['neil_pours'], pe: ['hugh'] }, then: { clarify: { a: ['He never used to leave his. He likes his port, does Hugh.'], eff: { fl: ['likes_port'] } } } },
    { id: 'moles', cat: 'His uncle', q: 'Did your uncle have trouble with moles?', cond: { any: ['ev:receipt', 'ev:port_lab', 'ev:farrow_pm'] }, a: ['Moles? He’s got a back yard the size of a door. It’s paved.'] },
  ],
  present: [
    { on: ['ev:chess_photo'], a: ['That’s Hugh on the left. He’s never without that scarf. His sister made it for him.'], eff: { fl: ['scarf'] } },
    { on: ['ev:iou'], a: ['He tore it up in front of me. Fair enough.'], eff: { st: ['neil_row'] } },
    { on: ['mk:g_young'], a: ['That’s me. Monday, before I came round here. His landing light had gone. I got him two bulbs.'], eff: { fl: ['bulbs'] } },
    { on: ['mk:g_buyer'], a: ['*He looks at it for a long time.', 'I know that scarf.'], eff: { fl: ['scarf'] } },
    { on: ['ev:letter', 'ev:album'], a: ['He told me that somebody had cheated him. He wouldn’t say who. He said that he was giving them a chance to put it right.'] },
  ],
};
export const hugh: Talk = {
  patience: 11, presence: [{ loc: 'hq', hours: [9, 20] }], formal: { any: ['mk:g_buyer', 'ev:society', 'st:hugh_sold'] }, refuse: 'He’s already at the station. He says that he’s quite comfortable where he is.',
  greet: ['*He came in by himself this morning, as soon as he heard. His cap is on his knee.', 'Anything that I can do. Edwin was my oldest friend.'], greetAgain: ['You’ve more questions. Of course you have.'], bye: ['You know where I am.'],
  fallback: { press: ['I don’t care for your tone.'], reassure: ['You’re very kind.'], clarify: ['I’ve told you all that I remember.'], silence: ['*He straightens his cap on his knee.'], corroborate: ['There were only the two of us.'], present: ['I can’t help you with that.'] },
  topics: [
    { id: 'evening', cat: 'Tuesday', q: 'Tell me about Tuesday evening.', a: ['We played, as usual. I lost. I was home by half past nine.', 'He was quite well when I left him.'], then: { clarify: { a: ['He let me out, and said, “Wednesday, then.” It was only something that he said.'], eff: { fl: ['wednesday'] } }, corroborate: { a: ['He’ll have written it all down. He always did.'] } } },
    { id: 'port', cat: 'Tuesday', q: 'You didn’t drink your port.', cond: { any: ['ev:full_glass', 'ev:port_lab'] }, a: ['Doctor’s orders. I poured one to be polite.'], eff: { st: ['hugh_doctor'] }, then: { clarify: { a: ['Since when? Oh, quite recently.', '*He doesn’t say which doctor.'], eff: { strain: 1 } }, press: { a: ['It isn’t a crime to leave a drink.'], eff: { strain: 1 } } } },
    { id: 'friends', cat: 'Edwin Farrow', q: 'Was everything all right between you?', a: ['Perfectly. Eleven years, and never a cross word.'], eff: { st: ['hugh_friends'] }, then: { silence: { a: ['We collected the same things. One doesn’t find many people like that.'] } } },
    { id: 'shop', cat: 'Other', q: 'Do you know Garrity Hardware?', cond: 'loc:shop', a: ['By sight. I haven’t been in there for years. What would I want with a hardware shop?'], eff: { st: ['hugh_shop'] }, then: { clarify: { a: ['I live in a flat. I haven’t so much as a window box.'], eff: { fl: ['flat'] } } } },
  ],
  present: [
    { on: ['ev:letter', 'ev:album', 'ev:society'], say: 'You sold him a forgery.', a: ['*He puts his cap on the table, and then picks it up again.', 'I sold him the blue one. I didn’t know what it was. He was going to write to the Society. Forty years I’ve been a member.'], eff: { st: ['hugh_sold'], strain: 1 } },
    { on: ['mk:g_buyer'], say: 'This is Monday, at Garrity’s.', a: ['*He looks at the picture, and touches his neck, where the scarf would be.', 'A great many people have a red scarf.'], eff: { strain: 1, fl: ['cornered'] } },
    { on: ['ev:receipt', 'ev:tin'], a: ['I’ve never seen it before.', '*He says it before he’s read it.'], eff: { strain: 1 } },
    { on: ['ev:chess_photo'], a: ['Abbey Park. He won that day, too.'] },
    { on: ['ev:full_glass', 'ev:port_lab'], a: ['Doctor’s orders. I poured one to be polite.'], eff: { st: ['hugh_doctor'] } },
    { on: ['ev:scorebook'], a: ['“He’s not himself.” No. Well. I had a cold.'] },
  ],
};
export const norah: Talk = {
  patience: 14, presence: [{ loc: 'shop', hours: [8, 18] }], formal: false, refuse: 'She can’t leave the shop.',
  greet: ['*She’s counting washers. She finishes the row.', 'Yes, dear?'], greetAgain: ['Back again? I’ll have to start charging you.'], bye: ['Mind the step.'],
  fallback: { press: ['There’s no call for that.'], reassure: ['You’re all right, dear.'], clarify: ['That’s as clear as it gets.'], silence: ['*She goes back to the washers.'], corroborate: ['You’ve got the receipt, haven’t you?'], present: ['It means nothing to me, dear.'] },
  topics: [
    { id: 'bait', cat: 'Monday', q: 'Who bought mole bait on Monday?', a: ['I did sell a tin. I couldn’t tell you who to. I don’t look at faces, dear, I look at hands.'], eff: { st: ['norah_who'] }, then: { clarify: { a: ['The only one since the autumn. Cash. No, I don’t ask for a name. Perhaps I should.'], eff: { st: ['norah_last'] } }, reassure: { a: ['Was it for that poor man in Mulberry Lane? Oh dear. Oh dear.', 'It was the only tin that I’ve sold since the autumn.'], eff: { st: ['norah_last'] } }, corroborate: { a: ['There’s the camera. My son put it in. I’ve never looked at it.'], eff: { fl: ['shopcam'] } } } },
    { id: 'cam', cat: 'The shop', q: 'Does that camera work?', a: ['So my son says. It’s all in a computer somewhere. Your people can have it, if they can find it.'], eff: { fl: ['shopcam'] } },
  ],
  present: [
    { on: ['ev:receipt'], a: ['That’s one of mine. Monday, just before my elevenses.'], eff: { st: ['norah_last'] } },
    { on: ['ev:chess_photo'], a: ['They look like a nice pair. I couldn’t swear to either of them.'] },
  ],
};
