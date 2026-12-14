// Lists every sentence the narrator can say, using the game's own data.
// Runs inside the game page (see run.cjs). Keep in step with the say()/speak/after
// text in game.html: run.cjs --check reports any sentence this list misses.
window.voiceLines = function (T) {
  const out = [];
  const add = (...xs) => xs.flat(Infinity).forEach(x => out.push(String(x)));
  const range = (a, b, step) => { const r = []; for (let i = a; i <= b; i += step || 1) r.push(i); return r; };
  const name = 'Ellie';
  const A = T.ANIMALS;

  // general
  add(T.PRAISE, T.OOPS, 'Welcome, Doctor ' + name + '! Your patients are waiting.', "Let's help!",
    'Thank you, Doctor ' + name + '!', 'You earned a sticker.');
  A.forEach(a => {
    T.AILMENTS.forEach(ail => add(a.name + ' ' + ail.says + '.'));
    add(a.name + ' feels all better!');
  });
  T.AILMENTS.forEach(ail => ail.steps.forEach(st => add(st[1] + '.')));

  // counting food
  A.forEach(a => range(3, 20).forEach(n => add('Give ' + a.name + ' ' + n + ' ' + a.foods + '.')));
  add('Tap them into the bowl, then press done.', 'Yum yum!', 'That is too many!');
  range(0, 50).forEach(n => add(n + '!'));
  range(0, 24).forEach(c => add('You gave ' + c + '.'));
  A.forEach(a => add(a.name + ' needs more.'));

  // how many
  const things = ['bandages', 'vitamins', 'chew toys', 'toys'];
  things.forEach(t => { add('How many ' + t + ' are in the boxes?'); range(1, 50).forEach(n => add('Yes, ' + n + ' ' + t + '!')); });
  add('Each full box has ten.');

  // adding and taking away
  A.forEach(a => {
    range(0, 20).forEach(x => add(a.name + ' has ' + x + ' ' + a.foods + '.'));
    range(1, 19).forEach(y => add(a.name + ' eats ' + y + '.'));
  });
  range(1, 19).forEach(y => add('You give ' + y + ' more.'));
  add('How many now?', 'How many are left?');
  range(1, 19).forEach(x => range(1, 20 - x).forEach(y => add(x + ' plus ' + y + ' is ' + (x + y) + '!')));
  range(2, 20).forEach(x => range(1, x - 1).forEach(y => add(x + ' take away ' + y + ' is ' + (x - y) + '!')));

  // comparing
  add('Which jar has MORE treats?', 'Which pet is HEAVIER on the scale?', 'Which pet is LIGHTER on the scale?');
  range(1, 50).forEach(v => add(v + ' kilograms.', 'Or ' + v + ' kilograms?', v + ' kilograms is heavier!', v + ' kilograms is lighter!'));
  range(1, 10).forEach(p => range(1, 10).forEach(q => p !== q && add(p + ' is more than ' + q + '!')));

  // skip counting (same rules as the game: 5 numbers, one blank that is never first)
  [[10, 'tens'], [5, 'fives'], [2, 'twos']].forEach(([step, word]) => {
    add('Count by ' + word + '.', 'Which number is missing?');
    const len = 5, maxStart = Math.floor(50 / step) - len + 1;
    range(step === 10 ? 0 : 1, Math.max(1, maxStart)).forEach(start => {
      const seq = range(0, len - 1).map(i => (start + i) * step);
      add(seq.join(', ') + '!');
      range(1, len - 1).forEach(h => add(seq.map((v, i) => i === h ? 'hmm' : v).join(', ') + '.'));
    });
  });

  // tens and ones
  add('The vet built a block tower for the waiting room.', 'Each stick has 10 blocks.', 'How many blocks are there in all?');
  range(1, 4).forEach(t => range(0, 9).forEach(o => add(t + (t === 1 ? ' ten and ' : ' tens and ') + o + (o === 1 ? ' one make ' : ' ones make ') + (t * 10 + o) + '!')));

  // patterns
  add('Let us decorate the bandage with a pattern.', 'What comes next?');

  // coins
  Object.entries(T.COINS).forEach(([v, c]) => add('Tap the ' + c.name + '.', 'Which coin is worth ' + T.cents(+v) + '?', 'A ' + c.name + ' is worth ' + T.cents(+v) + '!', c.name));
  range(10, 50, 5).forEach(p => add('The medicine costs ' + p + ' cents.', 'Exactly ' + p + ' cents.'));
  add('Tap coins to pay, then press pay.', 'Thank you!', 'You need more.', 'Too much!', 'Tap a coin to take it back.');
  range(0, 200, 5).forEach(s => add('That is ' + s + ' cents.'));

  // coding
  A.forEach(a => add('Help Doctor ' + name + ' walk to ' + a.name + '.', 'You made it to ' + a.name + '!'));
  add('Tap the arrows to make a plan, then press go.', 'Not there yet.', 'Fix your plan and try again!', 'Bonk!', 'Something is in the way.');

  // words, letters and sounds
  const cvc = T.CVC.map(w => w[0]), blends = T.BLENDS.map(w => w[0]);
  const letters = 'abcdefghijklmnopqrstuvwxyz'.split('');
  add(letters);
  const allWords = [...cvc, ...blends, ...T.RHYMES.flat().map(w => w[0]), ...T.SIGHT.flat(),
    ...Object.values(T.DIGRAPH).flat().map(w => w[0]), ...T.SYLL.map(s => s[0].replace(/-/g, ''))];
  [...new Set(allWords)].forEach(w => add(w + '.', w + '!'));

  // beginning / middle / end sounds
  cvc.forEach(w => {
    add('What sound does ' + w + ' start with?', 'What sound does ' + w + ' have in the middle?', 'What sound does ' + w + ' end with?');
    add(w + ' starts with ' + w[0] + '!', w + ' has ' + w[1] + ' in the middle!', w + ' ends with ' + w[2] + '!');
  });

  // spelling
  [...cvc, ...blends].forEach(w => add('Can you spell ' + w + '?', w.split('').join(', ') + '.'));

  // reading words and sentences
  add('Sound out the word.', 'Then tap the picture that matches.', 'Read the vet note by yourself.');
  const ANI = ['cat', 'dog', 'pig', 'hen', 'fox', 'bug'], PLACE = ['tub', 'bed', 'box', 'van'], THING = ['hat', 'cup', 'map', 'bag', 'net'];
  ANI.forEach(an => { PLACE.forEach(pl => add('The ' + an + ' is in the ' + pl + '.')); THING.forEach(th => add('The ' + an + ' has a ' + th + '.')); });

  // rhyming
  T.RHYMES.forEach(fam => fam.forEach(t => {
    add('Which word rhymes with ' + t[0] + '?');
    fam.forEach(m => m !== t && add(t[0] + ', ' + m[0] + '.'));
  }));
  T.RHYMES.flat().forEach(w => add(w[0] + '?', 'Or ' + w[0] + '?'));
  add('They rhyme!');

  // sight words
  [...new Set(T.SIGHT.flat())].forEach(w => add('Find the word: ' + w + '.'));
  add('Listen, then find the word you hear.');

  // sh, ch, th
  const keySets = [['sh', 'ch'], ['ch', 'sh'], ['sh', 'th'], ['th', 'sh'], ['ch', 'th'], ['th', 'ch'], ['sh', 'ch', 'th']];
  Object.entries(T.DIGRAPH).forEach(([k, words]) => words.forEach(([w]) => {
    keySets.filter(ks => ks.includes(k)).forEach(ks => add('Does ' + w + ' start with ' + ks.join(', or ') + '?'));
    add(w + ' starts with ' + k.split('').join(' ') + '!');
  }));

  // syllables
  T.SYLL.forEach(([split]) => {
    const w = split.replace(/-/g, ''), parts = split.split('-'), n = parts.length;
    add('Tap the drum for each beat in ' + w + ', then press done.', 'Listen again: ' + w + '.', parts.join(', ') + '.', parts);
    add(n + (n === 1 ? ' beat!' : ' beats!'));
  });
  range(0, 6).forEach(c => add('You tapped ' + c + '.'));

  // clinic shop and decorations
  const stars = n => n + (n === 1 ? ' star' : ' stars');
  add('Welcome to the clinic shop!', 'What would you like?', 'Tap the star bags to pay.', 'Too many stars!', 'Tap a bag to take it back.',
    'Help more animals to earn stars!', 'Adopting a pet costs ' + T.PET_PRICE + ' stars.', 'Help this animal at the clinic first.',
    'Congratulations!', 'Come back tomorrow.');
  range(0, 500).forEach(n => add('You have ' + stars(n) + '.'));
  range(1, 60).forEach(n => add('You need ' + n + ' more ' + (n === 1 ? 'star' : 'stars') + '.'));
  range(51, 60).forEach(n => add(n + '!'));   // running total while paying (0-50 are recorded above)
  T.DECOR.forEach(d => add('The ' + d.name + ' costs ' + d.price + ' stars.', 'The ' + d.name + ' is in your clinic now!'));

  // week edition: Numbers to 10
  T.N10_THINGS.forEach(([, t]) => { add('How many ' + t + ' are in the box?', 'Yes, 0 ' + t + '!', 'Count the ' + t + '.'); range(1, 10).forEach(n => add('Yes, ' + n + ' ' + t + '!')); });
  add('Tap the correct word.', 'Yes!', 'No!', 'Count back.', 'Count on.', 'What comes next?', 'Fill in the missing numbers.',
    'Put the towers in order.', 'Tap the shortest tower first.', 'Tap the tallest tower first.', 'They are in order!',
    'Read the number word by yourself.', 'Then tap the box that matches.');
  range(0, 10).forEach(k => {
    add('Which number is greater than ' + k + '?', 'Which number is less than ' + k + '?');
    range(0, 10).forEach(x => { if (x > k) add(x + ' is greater than ' + k + '!'); if (x < k) add(x + ' is less than ' + k + '!'); });
  });
  range(1, 10).forEach(a => add(a + ' and ' + a + ' are the same!'));
  T.N10_PAIRS.forEach(([[, na], [, nb]]) => add('Are there more ' + na + ' than ' + nb + '?', 'Are there fewer ' + na + ' than ' + nb + '?', 'Is the number of ' + na + ' and ' + nb + ' the same?'));
  range(0, 6).forEach(start => [false, true].forEach(down => {
    const seq = range(start, start + 4); if (down) seq.reverse();
    add(seq.join(', ') + '!');
    range(0, 4).forEach(h => add(seq.map((v, i) => i === h ? 'hmm' : v).join(', ') + '.'));
  }));
  range(0, 9).forEach(x => range(x + 1, Math.min(10, x + 5)).forEach(y => {
    const d = y - x;
    add(y + ' is how many more than ' + x + '?', x + ' is how many less than ' + y + '?', y + ' is ' + d + ' more than ' + x + '!', x + ' is ' + d + ' less than ' + y + '!');
  }));
  range(1, 4).forEach(k => range(0, 10).forEach(n => {
    if (n + k <= 10) add('What is ' + k + ' more than ' + n + '?', k + ' more than ' + n + ' is ' + (n + k) + '!');
    if (n - k >= 0) add('What is ' + k + ' less than ' + n + '?', k + ' less than ' + n + ' is ' + (n - k) + '!');
  }));
  T.NUM_WORDS.forEach(w => add(w + '.', w + '!', 'Can you spell ' + w + '?', w.split('').join(', ') + '.'));

  // week reading: UFLI 37a/b short o words, heart words and word chains
  const oWords = [...new Set([...T.O_WORDS_A, ...T.O_WORDS_B, ...T.O_CHAINS.flat(), ...T.HEART_WORDS])];
  oWords.forEach(w => add(w + '.', w + '!', 'Can you spell ' + w + '?', w.split('').join(', ') + '.', 'This word is ' + w + '.', 'Find the word: ' + w + '.'));
  T.O_CHAINS.forEach(c => c.slice(1).forEach((to, i) => add(T.chainStep(c[i], to), c[i] + ', ' + to + '!')));
  add('What word is this?', 'Listen, then spell the word.', 'Read the question by yourself.', 'Then tap yes or no.', 'Read the vet note by yourself.', 'Then tap the picture that matches.');
  T.O_QUESTIONS.forEach(([q]) => add(q));
  T.O_SCENE_ANIMALS.forEach(([a]) => T.O_SCENE_PLACES.forEach(([p]) => add('The ' + a + ' is on the ' + p + '.')));
  ['we', 'she', 'for', 'the', 'my'].forEach(w => add(w + '!'));

  // UFLI weekly reading (one config per week; see ufliSkills in game.html)
  add('Tap the letter to change.', 'Now pick the new letter.', 'Roll the die.', 'Then read your word.', 'Read your word.',
    'Read the story by yourself.', 'Then answer the question.', 'It says', 'Yes!', 'No!',
    'Look at the heart word.', 'Spell it with the letters.', 'Tap peek if you need to look.');
  range(1, 6).forEach(n => add('You rolled ' + n + '.'));
  T.UFLI_WEEKS.forEach(c => {
    (c.chains || []).forEach(ch => ch.slice(1).forEach((to, i) => add(T.chainStep(ch[i], to), 'This word is ' + ch[i] + '.', ch[i] + ', ' + to + '!', 'Change ' + ch[i] + ' to ' + to + '.')));
    const spellWords = [...new Set([...c.spell, ...c.spellHard, ...(c.heartSpell ? c.heart : [])])];
    spellWords.forEach(w => add('Can you spell ' + w + '?', w + '.', w + '!', w.split('').join(', ') + '.', w.split('').join('... ') + '.'));
    [...c.heart, ...(c.heartReview || [])].forEach(w => add('Find the word: ' + w + '.', w + '.', w + '!'));
    if (c.heartSpell) c.heart.forEach(w => add('Look at the heart word: ' + w + '.', 'Spell the heart word: ' + w + '.'));
    c.roll.flat().forEach(w => { add('Is this word ' + w + '?', 'It says ' + w + '!', 'No, it says ' + w + '!'); c.alike[w].forEach(x => add('Is this word ' + x + '?')); });
    add(c.story.lines, c.story.questions.map(q => q.q), c.story.things.map(([w, , after]) => after || 'A ' + w + '!'),
      c.story.questions.filter(q => q.words).flatMap(q => q.words.map(w => w + '!')));
    c.questions.forEach(([q]) => add(q));
    (c.extraNotes || []).forEach(x => add(x.text));
    c.animals.forEach(([a]) => c.places.forEach(([p]) => add('The ' + a + ' ' + c.verb + ' the ' + p + '.')));
  });

  // Dog tag spelling test (recorded for the latest week; older weeks fall back to the device voice)
  add('Spelling test!', 'Listen to the word, then stamp it on the tag.', "Let's try the tricky ones again.", 'Nice try!', 'All done!',
    'Great spelling, Doctor ' + name + '!');
  range(1, 15).forEach(n => add('Word ' + n + '.'));
  range(0, 15).forEach(k => add('You got ' + k + ' right!'));
  T.UFLI_WEEKS.slice(-1).forEach(c => [...new Set([...c.heart, ...c.spell, ...c.spellHard])].forEach(w =>
    add(w + '.', 'Spell ' + w + '.', 'You spelled ' + w + '!', w + ' is spelled ' + w.split('').join(', ') + '.')));

  // Chapter 1 test practice
  range(6, 10).forEach(y => add(y + ' is how many more than 5?', y + ' is ' + (y - 5) + ' more than 5!'));
  range(4, 9).forEach(x => add(x + ' is how many less than 10?', x + ' is ' + (10 - x) + ' less than 10!'));
  range(1, 4).forEach(k => add('What is ' + k + ' more than 5?', k + ' more than 5 is ' + (5 + k) + '!', 'What is ' + k + ' less than 10?', k + ' less than 10 is ' + (10 - k) + '!'));
  add('Count.', 'Tap the 2 groups that show the same number.', 'Those two are not the same.', 'Count again!',
    'Tap the group that has more.', 'Tap the group that has fewer.', 'Now fill in the blanks.', 'Tap the number, then the word.', 'Now tap the word.');
  T.T1_GROUPS.forEach(([, t]) => { add('Count the ' + t + '.'); range(1, 10).forEach(n => add('Yes, ' + n + ' ' + t + '!')); });

  // Chapter 3: Addition Facts to 10 (same ranges as the activities in game.html)
  add('Count on from the greater number.', 'Which number do you count on from?', 'Tap the treats to count on.', 'Tap the boxes to count on.', 'Tap the next box.',
    'Complete the number bond.', 'Complete the addition sentence.', 'You can add in any order.', 'Fill in the blanks.',
    'Look at the picture.', 'Tell an addition story.', 'Count the flowers.', 'How many flowers are there?');
  range(2, 9).forEach(n => add('Start at ' + n + '.', 'Count on from ' + n + '.'));
  range(1, 4).forEach(k => add('Tap to count ' + k + ' more.'));
  range(3, 9).forEach(n => add('There are ' + n + ' flowers.'));
  range(1, 4).forEach(s => add(range(s, s + 5).join(', ') + '!'));
  range(0, 10).forEach(x => range(0, 10 - x).forEach(y => {
    const s = x + y;
    if (s) add('What is ' + x + ' plus ' + y + '?', x + ' plus ' + y + ' is ' + s + '!', x + ' plus ' + y + ' is equal to ' + s + '.',
      x + ' and ' + y + ' make ' + s + '!', x + ' and ' + y + ' make how many?', x + ' and what make ' + s + '?');
    if (x && y && x !== y) add(x + ' plus ' + y + ' is equal to ' + y + ' plus ' + x + '!', x + ' plus ' + y + ' is equal to ' + y + ' plus what?');
    if (x && y && y <= 4) add(y + ' added to ' + x + ' is ' + s + '.');
  }));
  range(4, 10).forEach(w => add('What other numbers make ' + w + '?'));
  const c3 = (t, n) => (Array.isArray(t) ? t[n === 1 ? 0 : 1] : t).replace('{name}', name).replace('#', n);
  T.C3_STORIES.forEach(st => {
    add(st.Q);
    range(1, 7).forEach(n => add(c3(st.A, n)));
    range(0, 4).forEach(n => add(c3(st.B, n)));
    range(2, 10).forEach(n => add(c3(st.W, n)));
  });
  T.C3_PROBLEMS.forEach(pr => {   // number ranges as in the c3word activity
    add(c3(pr.Q));
    (pr.none ? [0] : pr.big2 ? range(1, 3) : range(1, 7)).forEach(n => add(c3(pr.A, n)));
    (pr.none ? range(1, 9) : pr.big2 ? range(4, 9) : range(pr.zeroB ? 0 : 1, 5)).forEach(n => add(c3(pr.B, n)));
    range(pr.none ? 1 : 2, 10).forEach(n => add(c3(pr.W, n)));
  });

  // Chapter 4: Subtraction Facts to 10 (same ranges as the activities in game.html)
  add('Use number bonds to subtract.', 'Tell a subtraction story.', 'Biscuit hid some bones under the blanket!', 'Tap the blanket to count on.',
    'How many did Biscuit hide?', 'How many steps?', 'How many are left?', 'Use related facts to help you.', 'Each fact in a fact family has the same parts and whole.',
    'Write the missing fact in the fact family.', 'Write the missing facts in the fact family.', 'Use the picture to write a fact family.', 'Count back.', 'Count on.');
  range(1, 9).forEach(k => add('Cross out ' + k + '.', 'Biscuit hid ' + k + (k === 1 ? ' bone!' : ' bones!')));
  range(1, 10).forEach(n => add('Count on from the number that is less, ' + n + '.', 'Stop at ' + n + '.', 'Start from the greater number, ' + n + '.',
    'Count back from ' + n + '.', 'Count on from ' + n + '.', 'There were ' + n + '.', n === 1 ? 'Now there is 1.' : 'Now there are ' + n + '.'));
  range(1, 4).forEach(k => add('Count back ' + k + (k === 1 ? ' step.' : ' steps.')));
  range(0, 10).forEach(n => range(0, n).forEach(k => {
    const r = n - k;
    add('What is ' + n + ' minus ' + k + '?', n + ' minus ' + k + ' is ' + r + '!', n + ' minus ' + k + ' is equal to ' + r + '.');
    if (k) add('What is ' + k + ' less than ' + n + '?', k + ' less than ' + n + ' is ' + r + '!', r + ' is ' + k + ' less than ' + n + '!', k + ' taken away from ' + n + ' is ' + r + '.');
    if (k && r) add(n + ' minus what is equal to ' + r + '?', 'What minus ' + k + ' is equal to ' + r + '?', k + ' plus what is equal to ' + n + '?', 'What plus ' + k + ' is equal to ' + n + '?');
  }));
  range(6, 10).forEach(s => add(range(0, 5).map(i => s - i).join(', ') + '!'));
  range(1, 5).forEach(s => add(range(s, s + 5).join(', ') + '!'));
  T.C4_THINGS.forEach(([, many, one]) => range(1, 9).forEach(r => add(r === 1 ? '1 ' + one + ' is left.' : r + ' ' + many + ' are left.')));
  range(2, 10).forEach(w => range(1, w - 1).forEach(a => add('Use the numbers ' + w + ', ' + a + ' and ' + (w - a) + ' to write a fact family.')));
  T.C4_BONDS.forEach(t => { add(t.Q); range(1, 9).forEach(n => add(c3(t.W, n))); });
  T.C4_STORIES.forEach(st => {
    add(st.Q);
    range(3, 10).forEach(n => add(c3(st.A, n)));
    range(st.zero ? 0 : 1, st.all ? 10 : 9).forEach(n => add(c3(st.B, n)));
    range(st.all ? 0 : 1, st.zero ? 10 : 9).forEach(n => add(c3(st.W, n)));
  });
  T.C4_PROBLEMS.forEach(pr => {
    add(c3(pr.Q));
    if (pr.S) add(pr.S);
    range(3, 10).forEach(n => add(c3(pr.A, n)));
    range(1, 9).forEach(n => add(c3(pr.some ? pr.C : pr.B, n), c3(pr.W, n)));
  });
  T.C4_RELATED.forEach(pr => {
    add(pr.Q);
    if (pr.type === 'start') { add(pr.A); range(1, 5).forEach(n => add(c3(pr.B, n), c3(pr.C, n))); range(2, 10).forEach(n => add(c3(pr.W, n))); }
    else { add(pr.B); range(1, 5).forEach(n => add(c3(pr.A, n), c3(pr.W, n))); range(2, 10).forEach(n => add(c3(pr.C, n))); }
  });

  // adopted pets
  A.forEach(a => add('You adopted ' + a.name + '!', 'Welcome to the family, ' + a.name + '!', 'Say hi to ' + a.name + '!',
    a.name + ' missed you!', a.name + ' loves the food!', a.name + ' loves pats!', a.name + ' loves to play!', a.name + ' is so happy!'));

  return out;
};
