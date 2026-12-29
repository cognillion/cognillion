// Everything the Hebrew edition says to the player, apart from the words themselves and their cards.
// The same names as in en/text.js, where they're explained. The player is addressed in the plural throughout.

/** 12,345. The browser's own way takes a phone longer than drawing the page. */
const number = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ',');
/** Hebrew counts one and two in words, and has no need of a numeral there: מילה אחת, שתי מילים, 3 מילים. */
const count = (one, two, many) => (n) => (n === 1 ? one : n === 2 ? two : `${number(n)} ${many}`);
const points = count('נקודה אחת', 'שתי נקודות', 'נקודות');
const steps = count('צעד אחד', 'שני צעדים', 'צעדים');
const words = count('מילה אחת', 'שתי מילים', 'מילים');
const players = (n) => (n ? count('שחקן אחד', 'שני שחקנים', 'שחקנים')(n) : 'אף שחקן');
const leaves = count('עלה אחד', 'שני עלים', 'עלים');
/** Feminine, as the relatives are: אחת, שתיים, 3. */
const some = (n) => ({ 1: 'אחת', 2: 'שתיים' }[n] ?? number(n));
const TIERS = { 4: ['פנינה נסתרת', 'פנינים נסתרות'], 3: ['נדירה', 'נדירות'], 2: ['לא שכיחה', 'לא שכיחות'], 1: ['מוכרת', 'מוכרות'] };
const tier = (rank, n = 1) => TIERS[rank][n === 1 ? 0 : 1];
/** Out of only a few players, the numbers would say nothing. */
const crowdOf = (n, among) => (among < 5 ? '' : n === 1 ? `רק שחקן אחד מתוך ${number(among)} מצא אותה.` : `${players(n)} מתוך ${number(among)} מצאו אותה.`);

const inHard = (hard) => (hard ? ' במצב קשה' : '');

export const TEXT = {
  number,

  page: {
    name: 'קוגניליון',
    motto: 'מיליון מילים, כולן קרובות משפחה', // what the name means: cognate and million
    unit: 'נקודות',
    lead: 'שלוש מילים בכל יום. גלו אילו מילים צמחו בסוד מאותו שורש, ואיך התרחקו כל כך זו מזו.',
    guess: 'ניחוש',
    example: 'מילה בעברית',
    clues: 'רמזים למילה שאנחנו מחפשים',
    whole: 'חזרה לעץ',
    more: 'עוד',
    trade: 'רמז',
    tradeFor: 'רמז תמורת אחד העלים שלכם',
    endTurn: 'לוותר',
    lookUp: 'למילון',
    retry: 'לנסות שוב',
    other: 'עוד שלוש, באנגלית',
    how: 'איך משחקים',
    days: 'ימים קודמים',
    daysFine: 'פספסתם יום? המילים שלו מחכות לכם: שחקו בהן מתי שתרצו, ותראו איפה הייתם עומדים. לדירוג נכנסים רק משחקים מאותו היום. לחיצה על מילה מראה שוב את כל המשפחה שלה.',
    missed: 'לשחק ביום שפספסתם',
    toTree: 'לעץ',
    home: 'למסך הפתיחה',
    dark: 'מצב כהה',
    sound: 'צליל',
    settings: 'הגדרות',
    volume: 'עוצמת הצליל',
    hardMode: 'מצב קשה',
    hardText: 'בלי מילים לבחירה: חושבים לבד על מילים וכותבים אותן, עד חמש מכל שורש. אין שעון.',
    credit: 'חינמי, בקוד פתוח. מקורות המילים נבדקו במילון האטימולוגי של <a href="https://www.sefaria.org/Klein_Dictionary">ארנסט קליין</a>, בוויקימילון <a href="https://he.wiktionary.org">העברי</a> <a href="https://en.wiktionary.org">והאנגלי</a> ובבלוג <a href="https://www.balashon.com"><bdi>Balashon</bdi></a>. שכיחות המילים לפי <a href="https://github.com/rspeer/wordfreq"><bdi>wordfreq</bdi></a>, בעיבוד וברישיון <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.he"><bdi>CC BY-SA</bdi></a>.',
    pips: 'המילים ששיחקתם',
    trail: 'הדרך שמחברת ביניהן',
    tiers: 'התשובות, מן הנדירה אל המוכרת',
    you: 'אתם',
    average: 'ממוצע',
  },

  start: 'למשחק של היום',
  resume: 'להמשיך את המשחק של היום',
  review: 'לתוצאה של היום',
  sound: (on) => (on ? 'צליל פועל' : 'צליל כבוי'),

  learn: [
    {
      text: 'בכל סיבוב מקבלים מילה אחת. הפעם _מחברת_. למעלה השורש העתיק שממנו היא צמחה. מאותו שורש צמחו עוד מילים בעברית, וצריך לגלות אותן.',
      next: 'תראו לי אחת',
    },
    {
      text: '_חבר_, למשל. חבר הוא מי שמחובר אליכם, ומחברת היא דפים מחוברים. האור יוצא מן השורש המשותף, ח־ב־ר, ויורד ממנו אל המילה שמצאתם.',
      show: 'חבר',
      next: 'עכשיו אני',
    },
    {
      text: 'תורכם. איזו מהן שייכת לאותו עץ?',
      ask: ['תחבושת', 'תחבורה', 'חביתה'],
      right: { word: 'תחבורה', text: '_תחבורה_, כי היא מחברת בין מקומות.' },
      wrong: {
        תחבושת: '_תחבושת_ היא מן השורש ח־ב־ש. כמעט אותן אותיות, משפחה אחרת. נסו שוב.',
        חביתה: '_חביתה_ קרובה דווקא למחבת. נסו שוב.',
      },
      next: 'עוד אחת',
    },
    {
      text: 'ועכשיו אחת שמסתתרת על המפה.',
      ask: ['חרמון', 'חברון', 'חולון'],
      right: { word: 'חברון', text: '_חברון_! כנראה עיר של ברית, של מי שהתחברו יחד.' },
      wrong: {
        חרמון: '_חרמון_ הוא מן השורש ח־ר־ם, כמו חרם. נסו שוב.',
        חולון: 'ל_חולון_ יש חול, אבל אין בה חיבור. נסו שוב.',
      },
      next: 'הבנתי',
    },
    {
      text: 'זה כל המשחק. ועוד כמה דברים שטוב לדעת:',
      list: (touch, hard) => [
        ...(hard ? [
          'אתם משחקים במצב קשה: אין ממה לבחור. כתבו עד חמש מילים מאותו שורש. ככל שמילה נדירה יותר, תקבלו יותר.',
          'יש לכם חמישה עלים. ניחוש שגוי עולה עלה, והעלה הופך לרמז. מצאתם את כל החמש? כל עלה שנשאר שווה 20 נקודות.',
        ] : [
          'על כל מילה יש כמה שאלות, ובכל שאלה בוחרים אחת משלוש מילים. תשובה נכונה שווה 50 נקודות, ואחרי טעות פחות.',
          'ואז מגיע הבונוס: חשבו על עוד מילה אחת מאותו שורש וכתבו אותה. היא שווה פי שלושה, וככל שהיא נדירה יותר, תקבלו יותר.',
          'יש לכם חמישה עלים. טעות עולה עלה אחד, וגם בחירה שנמשכת יותר מ־30 שניות. בבונוס העלה הופך לרמז. כל עלה שנשאר שווה 20 נקודות.',
          '״רמז״ על כרטיס מגלה מילה לבונוס, תמורת 20 נקודות.',
        ]),
        'העץ הוא הרמז הכי טוב. מילים משפות אחרות כתובות עליו כמו שהן נשמעות: אמרו אותן בקול, ואולי תשמעו הד.',
        touch ? 'לחיצה על כל מילה או נקודה בעץ, בכל רגע, תספר עליה. שתי אצבעות מגדילות את העץ.' : 'לחיצה על כל מילה או נקודה בעץ, בכל רגע, תספר עליה. גלגל העכבר מגדיל את העץ.',
      ],
      next: 'לשחק',
    },
  ],

  place: (n, all) => `מילה ${n} מתוך ${all}`,
  treeOf: (word) => `עץ המילים של ${word}`,
  ask: 'איזו מהן צמחה מאותו שורש כמו',
  askBonus: 'בונוס: כתבו עוד מילה מאותו שורש כמו',
  askHard: 'כתבו מילה מאותו שורש כמו',
  openingHard: (n) => [`חפשו עד ${{ 3: 'שלוש', 4: 'ארבע', 5: 'חמש' }[n] ?? number(n)} מילים. האותיות של השורש שעל העץ הן הרמז שלכם.`],
  hardRule: ['ניחוש שגוי עולה עלה, ומביא רמז.'],
  hardLater: 'כבר התחלתם את המילה הזאת, ולכן השינוי יתחיל במילה הבאה.',
  opening: ['הקשיבו לאותיות של השורש שעל העץ: הן הרמז שלכם.'],
  pressAny: 'לחצו על כל מילה בעץ כדי לקרוא עליה.',
  restLater: 'יש עוד מה לומר עליה, אבל זה יגלה תשובה. לחצו עליה שוב בסוף הסיבוב.',
  bonus: ['היא שווה פי שלוש נקודות. ניחוש שגוי עולה עלה, ומביא עוד רמז.'],
  onward: 'לשאלה הבאה',
  toBonus: 'לבונוס',
  before: (score) => [`כבר פגשתם את המילה הזאת והרווחתם ${points(score)}. אפשר יותר?`],
  leaves: (n) => (n === 1 ? 'נשאר עלה אחד' : `נשארו ${n ? leaves(n) : '0 עלים'}`),
  soon: 'בהמשך',
  uncover: (cost) => `רמז: לגלות את המילה תמורת ${points(cost)}`,
  uncovered: (word) => [word, ' היא מאותו שורש. אפשר לכתוב אותה בבונוס, אבל בלי הכפלה.'],
  given: (word) => ['מתוך כרטיס: ', word],
  paid: (earned) => `העלים שלכם הוסיפו ${points(earned)}.`,
  clues: 'רמזים',
  ofRoot: (clue) => clue.replace(/^ממנו /, '').replace(/^הוא /, 'השורש '),
  look: (gloss) => `חפשו מילה שפירושה: ${gloss}.`,
  letters: ({ first, long }) => `המילה מהרמז הראשון מתחילה באות ${first}׳, ויש בה ${long} אותיות.`,

  elsewhere: ({ form, language, gloss }) => (language === 'שורש שמי' ? `היא באה משורש אחר, ${form}${gloss ? `: ${gloss}` : ''}.` : `היא באה ממקום אחר: ${language}, ${form}${gloss ? `, ${gloss}` : ''}.`),
  timeUp: 'נגמר הזמן. מילה שגויה אחת נמחקה.',
  notKin: 'שורש אחר',
  near: (word, start) => [word, ' נבנתה ישר מתוך ', start, '. חפשו גבוה יותר על העץ, מילים שהלכו לדרך משלהן.'],
  affix: (form) => [form, ' היא רק סיומת או תחילית נפוצה. נסו מילה שלמה.'],
  sharesAffix: (word, form) => [word, ': משותפת להן רק התוספת הנפוצה ', form, ', ולכן היא לא נחשבת.'],
  nothing: ['קודם כתבו מילה.'],
  repeat: (word) => ['את ', word, ' כבר מצאתם.'],
  repeatBuilt: (word, base) => [word, ' נחשבת בתור ', base, ', ואותה כבר מצאתם.'],
  shown: (word) => [word, ' כבר כתובה על העץ, ולכן היא לא נחשבת. חפשו מילה שעוד לא שם.'],
  self: ['זו המילה עצמה. חפשו את הקרובות שלה.'],
  foreign: (word, language) => [word, ` היא ב${language}. רק מילים בעברית נחשבות.`],
  again: (word) => ['את ', word, ' כבר ניסיתם. לא איבדתם עלה.'],
  phrase: ['כל תשובה היא מילה אחת.'],
  fits: (word) => [word, ' מתאימה לרמז, אבל אנחנו מחפשים מילה אחרת. לא איבדתם עלה.'],
  maybe: (word) => [word, ' אולי מן המשפחה, אבל היא לא על העץ שלנו. לא איבדתם עלה.'],
  unknown: (word) => ['אנחנו לא מכירים את המילה ', word, '. לא איבדתם עלה.'],
  corrected: (word, meant) => [word, ' נחשבת בתור ', meant, '.'],
  didYouMean: (meant) => ['התכוונתם ל־', meant, '?'],
  since: (date) => (/^\d/.test(date) ? `משנת ${date}` : date.startsWith('בערך') ? `מ־${date.replace('בערך ', '')} בערך` : date),
  firstUse({ since, where, quote }) {
    if (!where) return since ? [since] : [];
    const [, book, place] = where.match(/^(?:(משנה|תלמוד), )?(.+)$/);
    const lead = `כבר ${{ משנה: 'במשנה', תלמוד: 'בתלמוד' }[book] ?? 'בתנ״ך'}`;
    return quote ? [`${lead}: `, quote, ` (${place})`] : [`${lead} (${place})`];
  },
  half: (word) => `זה חצי אחד של ${word}. מה החצי השני?`,

  why: (word) => `למה ${word}?`,
  sought: 'לזו התכוון הרמז.',
  next: 'למילה הבאה',
  last: 'לתוצאה שלכם',
  back: 'חזרה לתוצאה',
  backToDays: 'חזרה לימים הקודמים',
  backToGame: 'חזרה למשחק',
  close: 'סגירה', // "How to play"
  tier,
  cousins: 'גם הן מן המשפחה',
  chip: (form, mine) => `${form}${mine ? ', אתם מצאתם' : ''}`,
  reconstructed: (language) => (language === 'שורש שמי'
    ? 'שורש: שלושה עיצורים שאיש לא אמר לבדם. העברית, הערבית, הארמית והאכדית יוצקות ביניהם תנועות, ומזה נעשות מילים.'
    : `איש לא כתב את המילה הזאת מעולם. הבלשנים שחזרו אותה מתוך השוואה של המילים שיצאו ממנה.${language === 'הודו־אירופית' ? ' דיברו אותה לפני חמשת או ששת אלפים שנה.' : ''}`),
  halves: (a, b) => `כאן נפגשים שני החצאים: ${a}, וגם ${b}.`,
  origin: (how, language, word) => `${{ borrowed: 'נשאלה', built: 'נבנתה', grown: 'צמחה' }[how]} מ${language}: ${word}.`,
  spoken: (language, years) => (years ? `${language} (${years})` : language),
  spelled: (language, form) => `${language}, בכתב ${form}`,
  notation: (language, form) => `${language}, אצל הבלשנים ${form}`,
  distance: ({ away, mine }) => [away ? `${{ 1: 'במרחק צעד אחד', 2: 'במרחק שני צעדים' }[away] ?? `במרחק ${steps(away)}`}.` : '', mine ? 'מצאתם אותה.' : ''].filter(Boolean).join(' '),
  dictionary: (word, native) => (native
    ? `https://milog.co.il/${encodeURIComponent(word.normalize('NFD').replace(/\p{M}/gu, ''))}`
    : `https://en.wiktionary.org/w/index.php?search=${encodeURIComponent(word)}`),

  issue: (day, hard) => `קוגניליון מס׳ ${day}${hard ? ', מצב קשה' : ''}`,
  later: (day, hard) => `קוגניליון מס׳ ${day}, ${hard ? 'מצב קשה, ' : ''}השלמה`,
  unranked: 'התוצאה הזאת לא נכנסת לדירוג, שנסגר בסוף אותו יום.',
  tomorrow: (fresh) => (fresh ? 'שלוש מילים חדשות בחצות.' : 'המילים של מחר כבר היו כאן. אם שיחקתם בהן, תוכלו לנסות לשבור את השיא שלכם.'),
  rematch: ({ now, was }) => (now > was ? `שברתם את השיא שלכם במילים האלה, ${points(was)}, בהפרש של ${number(now - was)}.`
    : now === was ? `השוויתם את השיא שלכם במילים האלה, ${points(was)}.` : `השיא שלכם במילים האלה הוא עדיין ${points(was)}.`),
  total: (score) => (score === 1 ? 'נקודה' : 'נקודות'),
  comparing: 'משווים תוצאות…',
  noWords: 'לא הצלחנו להביא את המילים. בדקו את החיבור לרשת ונסו שוב.',
  offline: 'לא הצלחנו להגיע ללוח התוצאות. התוצאה שלכם שמורה במכשיר הזה.',
  first: (again, hard) => (again ? `אתם הראשונים היום ששיחקו במילים האלה שוב${inHard(hard)}.` : `אתם הראשונים שסיימו היום${inHard(hard)}. חזרו מאוחר יותר כדי לראות איפה אתם עומדים.`),
  nobody: (hard) => `אין תוצאות מאותו יום להשוות אליהן${inHard(hard)}.`,
  standing: ({ place, players: n, today, again, hard }) => (!today ? `באותו יום הייתם במקום ${number(place)} מתוך ${number(n)}${inHard(hard)}.`
    : again ? `אתם במקום ${number(place)} מתוך ${number(n)} שכבר הכירו את המילים${hard ? ', במצב קשה' : ''}.` : `אתם במקום ${number(place)} מתוך ${number(n)} היום${inHard(hard)}.`),
  ahead: ({ share, best, average, today }) => `${share ? `לפני ${share}% מהשחקנים. ` : ''}${today ? 'השיא עד כה' : 'השיא באותו יום'}: ${number(best)}. ממוצע: ${number(average)}.`,
  chart: (today) => (today ? 'התוצאות של כולם היום' : 'התוצאות של כולם באותו יום'),
  bar: (from, to, n, mine, later) => `${number(from)} עד ${number(to)} נקודות: ${players(n)}${!mine ? '' : later ? '. כאן הייתם אתם' : ', ואתם ביניהם'}`,

  played: (mine, open, all) => `${mine ? `שיחקתם ב־${number(mine)} מתוך ${number(open)} מילים.` : `${number(open)} מילים מחכות לכם.`}${open < all ? ' בכל יום נפתחות עוד שלוש.' : ''}`,
  dayName: (day, today) => (today ? `היום, מס׳ ${day}` : `מס׳ ${day}`),
  wordScore: (word, score) => `${word}, ${points(score)}`,
  unplayed: 'שלוש מילים שעוד לא ראיתם',
  act: { play: 'לשחק', goOn: 'להמשיך', again: 'משחק חוזר', result: 'לתוצאה' },

  rarest: ({ word, start, players: n, among, mine }) => ['התשובה הנדירה ביותר אתמול: ', word, `, על ${start}. `,
    mine ? (n > 1 ? `היא שלכם, ושל עוד ${players(n - 1)}.` : 'והיא שלכם!') : crowdOf(n, among)],
  rarestHidden: ({ start, players: n, among, place }, button) => [`התשובה הנדירה ביותר אתמול הייתה על ${start}, המילה ${['הראשונה', 'השנייה', 'השלישית'][place]}. ${crowdOf(n, among)} `, button],
  tryIt: 'לשחק במילים של אתמול',

  copy: 'להעתיק את התוצאה',
  copied: 'הועתק',
  notCopied: 'לא הצלחנו להעתיק',
  send: 'לשתף את התוצאה',
  savePicture: 'לשמור כתמונה',
  sendPicture: 'לשתף כתמונה',
  saved: 'נשמר',
  notSaved: 'לא הצלחנו ליצור את התמונה',
  share: ({ day, score, beat, rounds, hard }) => [
    `${TEXT.issue(day, hard)}: ${points(score)}`,
    beat === null ? '' : `עקפתי ${beat}% מהשחקנים`,
    ...rounds.map((line) => `\u200f${line}`), // nothing but pictures on these lines, so say that they start on the right
  ],
};
