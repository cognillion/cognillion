// Everything the English edition says to the player, apart from the words themselves and their cards.
// The Hebrew edition has a file with the same names in it. Where a line has a word in bold, `word` and the like
// are ready-made page elements, so those lines are lists of parts instead of one string.

const number = (n) => n.toLocaleString('en');
const plural = (n, one, many = `${one}s`) => `${number(n)} ${n === 1 ? one : many}`;
const points = (n) => plural(n, 'point');
const steps = (n) => plural(n, 'step');
const TIERS = { 4: ['Hidden gem', 'Hidden gems'], 3: ['Rare', 'Rare'], 2: ['Uncommon', 'Uncommon'], 1: ['Familiar', 'Familiar'] };
const tier = (leaves, n = 1) => TIERS[leaves][n === 1 ? 0 : 1];

export const TEXT = {
  number,

  /** What stands on the page from the start, by the name in data-text or data-label there. */
  page: {
    name: 'Cognillion',
    unit: 'points',
    lead: 'Seven words a day. Name any English word that shares its roots: its offshoots, its cousins, the unlikelier the better.',
    fine: 'The clock only starts with your first right answer: 60 seconds, and good answers win time back, up to 60.',
    relatives: 'Relatives of',
    guess: 'Guess',
    example: 'an English word',
    seconds: 'seconds',
    resting: 'Clock waits for a find',
    hint: 'Hint',
    skip: 'Done with this word',
    whole: 'Back to the whole tree',
    lookUp: 'Look it up',
    retry: 'Try again',
    chart: 'Everyone’s scores today',
    trees: 'Your seven trees',
    choose: 'Choose one to see its words again.',
    other: 'Seven more, in Hebrew',
    how: 'How to play',
    all: 'All the words',
    allTitle: 'Every word so far',
    allFine: 'While the game is being tested, every puzzle is open. Choose a word to play it and the six after it. These games aren’t compared with other players.',
    list: 'Back to all the words',
    home: 'Home',
    credit: 'Free and open source. Word families from <a href="https://en.wiktionary.org">Wiktionary</a> via <a href="https://github.com/droher/etymology-db">etymology-db</a>, and word frequencies from <a href="https://github.com/rspeer/wordfreq">wordfreq</a>, both adapted under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA</a>.',
    pips: 'Words played',
    trail: 'How it connects',
    tiers: 'Answers, the rarest first',
    tally: 'Your answers by rarity',
    you: 'You',
  },

  start: 'Play today’s words',
  resume: 'Continue today’s words',
  review: 'See today’s result',
  sound: (on) => (on ? 'Sound on' : 'Sound off'),

  // "How to play", one step at a time. A _word_ is made bold.
  learn: [
    {
      text: 'Every round gives you one word. Here it’s _muscle_. Your job is to name its relatives: English words that grew from the same root.',
      next: 'Show me one',
    },
    {
      text: '_Mouse_ is one. To the Romans a flexing arm looked like a mouse under the skin, so they called it _musculus_, “little mouse”. Watch the light climb to the root both words share, and come down again.',
      show: 'mouse',
      next: 'Let me try',
    },
    {
      text: 'Your turn. Which of these belongs on the same tree?',
      ask: ['museum', 'mussel', 'massage'],
      right: { word: 'mussel', text: '_Mussel_ it is: small, dark and round-backed, another “little mouse”. The light went faster where it had been before, and that branch is growing thicker.' },
      wrong: {
        museum: '_Museum_ belongs to the Muses. A word can sound right and still come from somewhere else. Try another.',
        massage: '_Massage_ probably came from Arabic, through French. Try another.',
      },
      next: 'One more',
    },
    {
      text: 'Now a distant one. The farther and the rarer a word is, the more it’s worth.',
      ask: ['mosquito', 'mask', 'musk'],
      right: { word: 'musk', text: '_Musk_! It came through Persian from a Sanskrit word for a testicle, which was called a “little mouse” as well.' },
      wrong: {
        mosquito: '_Mosquito_ is Spanish for “little fly”. Try another.',
        mask: '_Mask_ seems to come from an old word for a witch. Try another.',
      },
      next: 'I get it',
    },
    {
      text: 'That’s the whole game. A few things to know:',
      list: (touch) => [
        'The clock starts with your first right answer. You have 60 seconds, and good answers win time back, but never more than 60.',
        'Words from other languages are in purple. They aren’t answers, but they show the way. They’re spelled the way they sound, so say them aloud and listen for a relative.',
        'A small spelling slip doesn’t matter. With 30 seconds left, a hint appears. Keep missing, and you’ll be offered a look at part of the tree.',
        touch ? 'Is it too small to read? Spread two fingers on the tree to enlarge it.' : 'Is it too small to read? Turn the mouse wheel over the tree to enlarge it.',
        'After each round, press any word on the tree to read about it.',
      ],
      next: 'Play',
    },
  ],

  // A round
  place: (n, all) => `Word ${n} of ${all}`,
  treeOf: (word) => `Word tree for ${word}`,
  opening: 'Type any English word related to it. Take your time: misses cost nothing.',
  hint: 'Hint',
  decoy: (word, note) => [word, '? ', note],
  affix: (form) => [form, ` is only a common ${kind(form)}, so it earns nothing. Try a whole word.`],
  sharesAffix: (word, form) => [word, ` only shares the common ${kind(form)} `, form, ', so it earns nothing.'],
  empty: () => ['Type a word first.'],
  repeat: (word) => ['You already have ', word, '.'],
  shown: (word) => [word, ' is already on the tree, so it earns nothing. Find one that isn’t.'],
  self: () => ['That’s just the word itself. Look for its relatives.'],
  foreign: (word, language) => [word, ` is ${language}. Only English words count.`],
  corrected: (word, meant) => [word, ' counts as ', meant, '.'],
  didYouMean: (meant) => ['Did you mean ', meant, '?'],
  which: (word, choices) => [word, ' is two words. Which did you mean? ', ...choices],
  miss: (word) => [word, ' isn’t on our tree.'],
  help: (first) => (first ? 'Show me its roots' : 'Show me one more word'),
  helpFine: 'no points',
  roots: (word, two) => [two ? 'Both halves of ' : 'This is where ', word, two ? ', back to their roots.' : ' comes from.', ' What else could have grown from here?'],
  given: (word, gloss) => [word, gloss ? `, ${gloss}. ` : '. ', 'Does it bring another one to mind?'],
  itself: (word) => ['It grows out of ', word, ' itself.'],
  meet: (word, language, gloss) => ['They meet at ', word, `, ${language}${gloss ? `, ${gloss}` : ''}`],
  arrive: ({ word, formOf, gloss, away, leaves, worth, half }) => [
    word, formOf ? `, a form of ${formOf}` : '', gloss ? `, ${gloss}. ` : '. ',
    `${steps(away)} away. ${tier(leaves)}: ${points(worth)}.`,
    half ? ` That’s one half of ${half}. What’s the other?` : '',
  ],

  // The look back
  found: (n, score) => (n ? `You found ${plural(n, 'word')} for ${points(score)}` : 'No words found this time'),
  next: 'Next word',
  last: 'See your result',
  back: 'Back to your result',
  tier,
  from: (n) => `${n} points and up`,
  under: (n) => `under ${n}`,
  chip: (form, worth, mine) => `${form}, ${points(worth)}${mine ? ', found by you' : ''}`,
  reconstructed: (language) => `Nobody ever wrote this word down. Linguists worked it out by comparing the words that came from it.${language === 'PIE' ? ' It would have been spoken some five or six thousand years ago.' : ''}`,
  halves: (a, b) => `The two halves meet here: ${a}, and ${b}.`,
  origin: (how, language, word) => `${{ borrowed: 'Borrowed from', built: 'Built on', grown: 'Grew out of' }[how]} ${language} ${word}.`,
  spelled: (language, form) => `${language}, spelled ${form}`,
  notation: (language, form) => `${language}, written ${form} by linguists`,
  worth: ({ away, worth, mine }) => `${away ? `${steps(away)} away. ` : ''}${worth === null ? '' : mine ? `You found it: ${points(worth)}.` : `Worth ${points(worth)}.`}`,
  dictionary: (word) => `https://en.wiktionary.org/w/index.php?search=${encodeURIComponent(word)}`,

  // The end
  issue: (day) => `Cognillion no. ${day}`,
  practice: 'Practice',
  again: 'Practice again',
  random: 'Practice with random words',
  notCompared: 'Practice games aren’t compared with other players.',
  nextSeven: 'The next seven words',

  // Every word, while the game is tested
  set: (n, today) => `Day ${n}${today ? ', today’s words' : ''}`,
  checked: (mine, all) => `You’ve seen the trees of ${number(mine)} of these ${number(all)} words.`,
  seenWord: (word) => `${word}, seen`,
  tomorrow: (more) => (more ? 'Seven new words at midnight.' : 'These are all the words there are so far. They come round again tomorrow.'),
  total: (score) => (score === 1 ? 'point' : 'points'),
  tree: (n, score) => `${number(n)} found, ${number(score)}`,
  best: (word, start, leaves, worth) => ['Your best answer: ', word, `, for ${start}. ${tier(leaves)}, ${points(worth)}.`],
  count: (leaves, n) => tier(leaves, n).toLowerCase(),
  collection: (mine, all) => `Your collection so far: ${number(mine)} of ${number(all)} words worth knowing.`,
  comparing: 'Comparing with today’s players…',
  offline: 'Couldn’t reach the scoreboard. Your result is saved on this device.',
  first: 'You’re the first to finish today. Check back later to see how you compare.',
  oneOther: (won) => (won ? 'You beat the only other player so far today.' : 'One other player has finished today, and you didn’t beat them.'),
  beat: (share, others) => `You beat ${share}% of today’s ${number(others)} other players.`,
  bar: (from, to, players, mine) => `${number(from)} to ${number(to)} points: ${plural(players, 'player')}${mine ? ', including you' : ''}`,
  copy: 'Copy result',
  copied: 'Copied',
  notCopied: 'Couldn’t copy',
  share: ({ day, score, beat, gems, trees }) => [
    `Cognillion no. ${day}: ${points(score)}`,
    beat === null ? '' : `Beat ${beat}% of players`,
    gems ? plural(gems, 'hidden gem') : '',
    trees,
  ],
};

function kind(form) {
  return form.textContent.startsWith('-') ? 'suffix' : 'prefix';
}
