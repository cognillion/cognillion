// Everything the English edition says to the player, apart from the words themselves and their cards.
// The Hebrew edition has a file with the same names in it. Where a line has a word in bold, `word` and the like
// are ready-made page elements, so those lines are lists of parts instead of one string.

const number = (n) => n.toLocaleString('en');
const plural = (n, one, many = `${one}s`) => `${number(n)} ${n === 1 ? one : many}`;
const points = (n) => plural(n, 'point');
const steps = (n) => plural(n, 'step');
/** 1st, 2nd, 3rd, 4th, 11th, 21st. */
const nth = (n) => `${number(n)}${{ one: 'st', two: 'nd', few: 'rd', other: 'th' }[new Intl.PluralRules('en', { type: 'ordinal' }).select(n)]}`;
const leaves = (n) => plural(n, 'leaf', 'leaves');
const TIERS = { 4: ['Hidden gem', 'Hidden gems'], 3: ['Rare', 'Rare'], 2: ['Uncommon', 'Uncommon'], 1: ['Familiar', 'Familiar'] };
const tier = (rank, n = 1) => TIERS[rank][n === 1 ? 0 : 1];

export const TEXT = {
  number,

  /** What stands on the page from the start, by the name in data-text or data-label there. */
  page: {
    name: 'Cognillion',
    motto: '', // under the name, in an edition where it doesn't explain itself
    unit: 'points',
    lead: 'Words that seem like total strangers often share an ancient root, and took some odd roads to end up so far apart. You get three words a day. Find their English cousins, the more unexpected the better.',
    fine: 'You have five leaves to lose. A wrong guess costs one, and every leaf that falls opens a clue.',
    relatives: 'Relatives of',
    guess: 'Guess',
    example: 'an English word',
    places: 'Relatives you’ve found',
    clues: 'Clues to relatives you haven’t found',
    whole: 'Back to the tree',
    trade: 'Clue',
    tradeFor: 'A clue for one of your leaves',
    endTurn: 'Give up',
    lookUp: 'Look it up',
    retry: 'Try again',
    other: 'Three more, in Hebrew',
    how: 'How to play',
    days: 'Past days',
    daysFine: 'If you missed a day, its words wait for you: play them whenever you like, and see how you would have placed. Only games played on the day itself are ranked. Press a word to see its whole family again.',
    missed: 'Play a day you missed',
    toTree: 'See the tree',
    home: 'Home',
    dark: 'Dark mode',
    sound: 'Sound',
    credit: 'Free and open source. Word families from <a href="https://en.wiktionary.org">Wiktionary</a> via <a href="https://github.com/droher/etymology-db">etymology-db</a>, and word frequencies from <a href="https://github.com/rspeer/wordfreq">wordfreq</a>, both adapted under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA</a>.',
    pips: 'Words played',
    trail: 'How it came about',
    tiers: 'Answers, the rarest first',
    you: 'You',
    average: 'Average',
  },

  start: 'Play today’s words',
  resume: 'Continue today’s words',
  review: 'See today’s result',
  sound: (on) => (on ? 'Sound on' : 'Sound off'),

  // "How to play", one step at a time. A _word_ is made bold.
  learn: [
    {
      text: 'Every round gives you one word. Here it’s _muscle_. Above it are the words it grew from, up to a root that nobody ever wrote down. Other English words grew from that root too, and your job is to name them.',
      next: 'Show me one',
    },
    {
      text: '_Mouse_ is one. To the Romans a flexing arm looked like a mouse under the skin, so they called it _musculus_, “little mouse”. Watch the light set out from the root both words share, and come down through the ages to _mouse_.',
      show: 'mouse',
      next: 'Let me try',
    },
    {
      text: 'Your turn. Which of these belongs on the same tree?',
      ask: ['museum', 'mussel', 'massage'],
      right: { word: 'mussel', text: '_Mussel_ it is: small, dark and round-backed, another “little mouse”.' },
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
        'Find as many relatives of each word as you can. Take all the time you need, and give up whenever you like.',
        'You have five leaves. A wrong guess costs one, but it turns into a clue. Typos, repeats and words we can’t place cost nothing.',
        'When the last leaf is gone, you get one last chance: three words, one of them family.',
        'At your fifth find (sooner if the family is small), each leaf you have left is worth 20 points. They’re yours to keep, so go on for more. A hidden gem, the rarest kind of find, grows a leaf back.',
        'The map beside the tree follows each word through the world. Foreign words aren’t answers, but they’re spelled the way they sound. Say them aloud and listen for a relative.',
        touch ? 'Is it too small to read? Spread two fingers on the tree to enlarge it.' : 'Is it too small to read? Turn the mouse wheel over the tree to enlarge it.',
      ],
      next: 'Play',
    },
  ],

  // A round
  place: (n, all) => `Word ${n} of ${all}`,
  treeOf: (word) => `Word tree for ${word}`,
  opening: ['Which other English words grew from this root? Say its old forms aloud: a relative may sound like one of them.'],
  before: (score) => [`You’ve met this word before and earned ${points(score)}. Can you do better?`],
  leaves: (n) => `${leaves(n)} left`,
  tries: (n) => `${n} leaves = ${n} wrong guesses`,
  empty: 'still to be found',
  full: (n, earned) => `${['Three', 'Four', 'Five'][n - 3] ?? n} found, and your leaves earned you ${points(earned)}. Those are yours to keep, whether you go on for more or give up.`,
  // The clues
  ofRoot: (clue) => clue.replace(/^It’s /, 'The root is ').replace(/^It /, 'The root ').replace(/^Its /, 'The root’s '),
  look: (gloss) => `Look for a word that first meant “${gloss}”.`,

  // What becomes of a guess. A wrong one:
  elsewhere: ({ form, language, gloss }) => `It has a root of its own, ${language} ${form}${gloss ? `, ${gloss}` : ''}.`,
  notKin: 'not a relative',
  // One that costs nothing:
  near: (word, start) => [word, ' is built on ', start, ' itself. Look farther up the tree, for words that went their own way.'],
  affix: (form) => [form, ` is only a common ${kind(form)}. Try a whole word.`],
  sharesAffix: (word, form) => [word, ` only shares the common ${kind(form)} `, form, ', so it doesn’t count.'],
  nothing: ['Type a word first.'],
  repeat: (word) => ['You already have ', word, '.'],
  repeatBuilt: (word, base) => [word, ' counts as ', base, ', and you have that one.'],
  shown: (word) => [word, ' is already on the tree, so it doesn’t count. Find one that isn’t.'],
  self: ['That’s just the word itself. Look for its relatives.'],
  foreign: (word, language) => [word, ` is ${language}. Only English words count.`],
  again: (word) => ['You’ve tried ', word, ' before. No leaf lost.'],
  phrase: ['Every answer is a single word.'],
  fits: (word) => [word, ' fits the clue, but we’re after another word. No leaf lost.'],
  maybe: (word) => [word, ' may well be family, but it isn’t on our tree. No leaf lost.'],
  unknown: (word) => ['We don’t know the word ', word, '. No leaf lost.'],
  corrected: (word, meant) => [word, ' counts as ', meant, '.'],
  didYouMean: (meant) => ['Did you mean ', meant, '?'],
  // And a right one:
  away: (n) => `${steps(n)} away`,
  since: (date) => `in English since ${/s$/.test(date) ? 'the ' : ''}${date}`,
  grew: 'A hidden gem! A leaf grows back.',
  half: (word) => `That’s one half of ${word}. What’s the other?`,

  // The last chance
  lastAsk: (word) => ['No leaves left, but there’s one last chance. Which of these is related to ', word, '?'],
  lastRight: 'You caught it, and a leaf grows back.',
  lastWrong: (word) => ['It was ', word, '. '],

  // The look back
  why: (word) => `Why ${word}?`,
  lastChance: 'last chance',
  next: 'Next word',
  last: 'See your result',
  back: 'Back to your result',
  backToDays: 'Back to past days',
  tier,
  cousins: 'Also in the family',
  chip: (form, mine) => `${form}${mine ? ', found by you' : ''}`,
  reconstructed: (language) => `Nobody ever wrote this word down. Linguists worked it out by comparing the words that came from it.${language === 'PIE' ? ' It would have been spoken some five or six thousand years ago.' : ''}`,
  halves: (a, b) => `The two halves meet here: ${a}, and ${b}.`,
  origin: (how, language, word) => `${{ borrowed: 'Borrowed from', built: 'Built on', grown: 'Grew out of' }[how]} ${language} ${word}.`,
  spoken: (language, years) => (years ? `${language} (${years})` : language),
  spelled: (language, form) => `${language}, spelled ${form}`,
  notation: (language, form) => `${language}, written ${form} by linguists`,
  distance: ({ away, mine }) => [away ? `${steps(away)} away.` : '', mine ? 'You found it.' : ''].filter(Boolean).join(' '),
  dictionary: (word) => `https://en.wiktionary.org/w/index.php?search=${encodeURIComponent(word)}`,

  // The end
  issue: (day) => `Cognillion no. ${day}`,
  later: (day) => `Cognillion no. ${day}, played later`,
  unranked: 'This score isn’t in the ranking, which closed when the day was over.',
  tomorrow: (fresh) => (fresh ? 'Three new words at midnight.' : 'Tomorrow’s three words have been here before. If you played them, you can try to beat your old score.'),
  /** How this game compares with the player's best for the same words. */
  rematch: ({ now, was }) => (now > was ? `You beat your old score for these words, ${points(was)}, by ${number(now - was)}.`
    : now === was ? `You matched your old score for these words, ${points(was)}.` : `Your best for these words is still ${points(was)}.`),
  total: (score) => (score === 1 ? 'point' : 'points'),
  comparing: 'Comparing scores…',
  offline: 'Couldn’t reach the scoreboard. Your result is saved on this device.',
  // `again`: the player knew some of the words, and is compared only with others who did.
  first: (again) => (again ? 'You’re the first today to play these words again.' : 'You’re the first to finish today. Check back later to see how you compare.'),
  // On a day played later
  nobody: 'There are no scores from that day to compare with.',
  /** `again`: they are compared only with others who had met some of these words before. */
  standing: ({ place, players, today, again }) => (!today ? `You would have come ${nth(place)} of ${number(players)} that day.`
    : again ? `You’re ${nth(place)} of the ${number(players)} today who had met these words before.` : `You’re ${nth(place)} of ${number(players)} today.`),
  ahead: ({ share, best, average, today }) => `${share ? `Ahead of ${share}%. ` : ''}${today ? 'Best so far' : 'Best that day'}: ${number(best)}. Average: ${number(average)}.`,
  chart: (today) => (today ? 'Everyone’s scores today' : 'Everyone’s scores that day'),
  bar: (from, to, players, mine, later) => `${number(from)} to ${number(to)} points: ${plural(players, 'player')}${!mine ? '' : later ? '. Yours falls here' : ', including you'}`,

  // Past days
  played: (mine, open, all) => `${mine ? `You’ve played ${number(mine)} of ${number(open)} words.` : `${number(open)} words are waiting for you.`}${open < all ? ' Three more open every day.' : ''}`,
  dayName: (day, today) => (today ? `Today, no. ${day}` : `No. ${day}`),
  wordScore: (word, score) => `${word}, ${points(score)}`,
  unplayed: 'Three words you haven’t seen',
  act: { play: 'Play', goOn: 'Continue', again: 'Rematch', result: 'See the result' },

  // Yesterday's rarest find, on the title screen. `among` is how many played that day.
  rarest: ({ word, start, players, among, mine }) => ['Yesterday’s rarest find: ', word, `, for ${start}. `,
    mine ? (players > 1 ? `It was yours, and ${plural(players - 1, 'other player')} had it too.` : 'It was yours!') : crowdOf(players, among)],
  rarestHidden: ({ start, players, among, place }, button) => [`Yesterday’s rarest find was a relative of ${start}, the ${['first', 'second', 'third'][place]} word. ${crowdOf(players, among)} `, button],
  tryIt: 'Play yesterday’s words',

  copy: 'Copy result',
  copied: 'Copied',
  notCopied: 'Couldn’t copy',
  send: 'Share result',
  savePicture: 'Save as a picture',
  sendPicture: 'Share as a picture',
  saved: 'Saved',
  notSaved: 'Couldn’t make the picture',
  /** `rounds` has a line of pictures for each word: what became of every guess. */
  share: ({ day, score, beat, rounds }) => [
    `Cognillion no. ${day}: ${points(score)}`,
    beat === null ? '' : `Beat ${beat}% of players`,
    ...rounds,
  ],
};

/** Out of only a few players, the numbers would say nothing. */
const crowdOf = (players, among) => (among < 5 ? '' : `${players === 1 ? 'Only one' : number(players)} of ${number(among)} players got it.`);

function kind(form) {
  return form.textContent.startsWith('-') ? 'suffix' : 'prefix';
}
