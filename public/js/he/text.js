// Everything the Hebrew edition says to the player, apart from the words themselves and their cards.
// The same names as in en/text.js, where they're explained. The player is addressed in the plural throughout.

const number = (n) => n.toLocaleString('he');
/** Hebrew counts one and two in words, and has no need of a numeral there: מילה אחת, שתי מילים, 3 מילים. */
const count = (one, two, many) => (n) => (n === 1 ? one : n === 2 ? two : `${number(n)} ${many}`);
const points = count('נקודה אחת', 'שתי נקודות', 'נקודות');
const steps = count('צעד אחד', 'שני צעדים', 'צעדים');
const words = count('מילה אחת', 'שתי מילים', 'מילים');
const players = (n) => (n ? count('שחקן אחד', 'שני שחקנים', 'שחקנים')(n) : 'אף שחקן');
const gems = count('פנינה נסתרת אחת', 'שתי פנינים נסתרות', 'פנינים נסתרות');
const TIERS = { 4: ['פנינה נסתרת', 'פנינים נסתרות'], 3: ['נדירה', 'נדירות'], 2: ['לא שכיחה', 'לא שכיחות'], 1: ['מוכרת', 'מוכרות'] };
const tier = (leaves, n = 1) => TIERS[leaves][n === 1 ? 0 : 1];

export const TEXT = {
  number,

  page: {
    name: 'קוגניליון',
    unit: 'נקודות',
    lead: 'שבע מילים ביום. כתבו כל מילה עברית שצמחה מאותם שורשים: בנות, אחיות, ובעיקר בנות דודות רחוקות שאיש לא חשד בהן.',
    fine: 'השעון מתחיל רק עם התשובה הנכונה הראשונה: 60 שניות, ותשובות טובות מחזירות זמן, עד 60.',
    relatives: 'קרובות משפחה של',
    guess: 'ניחוש',
    example: 'מילה בעברית',
    seconds: 'שניות',
    resting: 'השעון יתחיל בתשובה הנכונה הראשונה',
    hint: 'רמז',
    skip: 'סיימנו כאן',
    whole: 'חזרה לעץ כולו',
    lookUp: 'למילון',
    retry: 'לנסות שוב',
    chart: 'התוצאות של כולם היום',
    trees: 'שבעת העצים שלכם',
    choose: 'בחרו עץ כדי לראות שוב את המילים שלו.',
    other: 'עוד שבע, באנגלית',
    how: 'איך משחקים',
    all: 'כל המילים',
    allTitle: 'כל המילים עד עכשיו',
    allFine: 'כל עוד המשחק בבדיקה, כל החידות פתוחות. בחרו מילה כדי לשחק בה ובשש שאחריה. המשחקים האלה לא מושווים לשחקנים אחרים.',
    list: 'חזרה לכל המילים',
    home: 'למסך הפתיחה',
    credit: 'חינמי, בקוד פתוח. מקורות המילים נבדקו במילון האטימולוגי של <a href="https://www.sefaria.org/Klein_Dictionary">ארנסט קליין</a>, בוויקימילון <a href="https://he.wiktionary.org">העברי</a> <a href="https://en.wiktionary.org">והאנגלי</a> ובבלוג <a href="https://www.balashon.com"><bdi>Balashon</bdi></a>. שכיחות המילים לפי <a href="https://github.com/rspeer/wordfreq"><bdi>wordfreq</bdi></a>, בעיבוד וברישיון <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.he"><bdi>CC BY-SA</bdi></a>.',
    pips: 'המילים ששיחקתם',
    trail: 'הדרך שמחברת ביניהן',
    tiers: 'התשובות, מן הנדירה אל המוכרת',
    tally: 'התשובות שלכם לפי נדירות',
    you: 'אתם',
  },

  start: 'למשחק של היום',
  resume: 'להמשיך את המשחק של היום',
  review: 'לתוצאה של היום',
  sound: (on) => (on ? 'צליל פועל' : 'צליל כבוי'),

  learn: [
    {
      text: 'בכל סיבוב מקבלים מילה אחת. הפעם _מחברת_. צריך למצוא לה קרובות משפחה: מילים בעברית שצמחו מאותו שורש.',
      next: 'תראו לי אחת',
    },
    {
      text: '_חבר_, למשל. חבר הוא מי שמחובר אליכם, ומחברת היא דפים מחוברים. האור עולה אל השורש המשותף, ח־ב־ר, ויורד ממנו אל המילה שמצאתם.',
      show: 'חבר',
      next: 'עכשיו אני',
    },
    {
      text: 'תורכם. איזו מהן שייכת לאותו עץ?',
      ask: ['תחבושת', 'תחבורה', 'חביתה'],
      right: { word: 'תחבורה', text: '_תחבורה_, כי היא מחברת בין מקומות. בקטע שהאור כבר עבר בו הוא מיהר, והענף שם הולך ומתעבה.' },
      wrong: {
        תחבושת: '_תחבושת_ היא מן השורש ח־ב־ש. כמעט אותן אותיות, משפחה אחרת. נסו שוב.',
        חביתה: '_חביתה_ קרובה דווקא למחבת. נסו שוב.',
      },
      next: 'עוד אחת',
    },
    {
      text: 'ועכשיו אחת שמסתתרת על המפה. ככל שהמילה רחוקה ונדירה יותר, היא שווה יותר.',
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
      list: (touch) => [
        'השעון מתחיל רק עם התשובה הנכונה הראשונה. יש 60 שניות, ותשובות טובות מחזירות זמן, אבל אף פעם לא יותר מ־60.',
        'מילים משפות אחרות צבועות בסגול. הן לא תשובות, אבל הן מראות את הדרך. הן כתובות באותיות עבריות, כמו שהן נשמעות, אז אמרו אותן בקול, ואולי תזהו קרובה.',
        'טעות כתיב קטנה לא נורא. כשנשארות 30 שניות, מופיע רמז. ואם הטעויות נמשכות, תופיע הצעה לגלות חלק מן העץ.',
        touch ? 'קטן מדי? פתחו שתי אצבעות על העץ, והוא יגדל.' : 'קטן מדי? סובבו את גלגל העכבר מעל העץ, והוא יגדל.',
        'בסוף כל סיבוב אפשר ללחוץ על כל מילה בעץ ולקרוא עליה.',
      ],
      next: 'לשחק',
    },
  ],

  place: (n, all) => `מילה ${n} מתוך ${all}`,
  treeOf: (word) => `עץ המילים של ${word}`,
  opening: 'כתבו כל מילה עברית שקרובה אליה. בלי לחץ: טעויות לא עולות כלום.',
  hint: 'רמז',
  decoy: (word, note) => [word, '? ', note],
  affix: (form) => [form, ' היא רק סיומת או תחילית נפוצה, ולכן אין עליה נקודות. נסו מילה שלמה.'],
  sharesAffix: (word, form) => [word, ': משותפת להן רק התוספת הנפוצה ', form, ', ולכן אין עליה נקודות.'],
  empty: () => ['קודם כתבו מילה.'],
  repeat: (word) => ['את ', word, ' כבר מצאתם.'],
  shown: (word) => [word, ' כבר כתובה על העץ, ולכן אין עליה נקודות. חפשו מילה שעוד לא שם.'],
  self: () => ['זו המילה עצמה. חפשו את הקרובות שלה.'],
  foreign: (word, language) => [word, ` היא ב${language}. רק מילים בעברית נחשבות.`],
  corrected: (word, meant) => [word, ' נחשבת בתור ', meant, '.'],
  didYouMean: (meant) => ['התכוונתם ל־', meant, '?'],
  which: (word, choices) => [word, ' היא שתי מילים. למה התכוונתם? ', ...choices],
  miss: (word) => [word, ' לא נמצאת על העץ שלנו.'],
  help: (first) => (first ? 'לגלות את השורשים' : 'לגלות עוד מילה'),
  helpFine: 'בלי נקודות',
  roots: (word, two) => [two ? 'שני החצאים של ' : 'מכאן באה ', word, two ? ', עד השורשים.' : '.', ' מה עוד יכול היה לצמוח מכאן?'],
  given: (word, gloss) => [word, gloss ? `, ${gloss}. ` : '. ', 'היא מזכירה לכם עוד אחת?'],
  itself: (word) => ['היא צומחת ישר מתוך ', word, '.'],
  meet: (word, language, gloss) => ['נקודת המפגש: ', word, `, ${language}${gloss ? `, ${gloss}` : ''}`],
  arrive: ({ word, formOf, gloss, away, leaves, worth, half }) => [
    word, formOf ? `, צורה של ${formOf}` : '', gloss ? `, ${gloss}. ` : '. ',
    `${{ 1: 'במרחק צעד אחד', 2: 'במרחק שני צעדים' }[away] ?? `במרחק ${steps(away)}`}. ${tier(leaves)}: ${points(worth)}.`,
    half ? ` זה חצי אחד של ${half}. מה החצי השני?` : '',
  ],

  found: (n, score) => (n ? `מצאתם ${words(n)} והרווחתם ${points(score)}` : 'הפעם לא נמצאו מילים'),
  next: 'למילה הבאה',
  last: 'לתוצאה שלכם',
  back: 'חזרה לתוצאה',
  tier,
  from: (n) => `${n} נקודות ומעלה`,
  under: (n) => `פחות מ־${n}`,
  chip: (form, worth, mine) => `${form}, ${points(worth)}${mine ? ', אתם מצאתם' : ''}`,
  reconstructed: (language) => (language === 'שורש שמי'
    ? 'שורש: שלושה עיצורים שאיש לא אמר לבדם. העברית, הערבית, הארמית והאכדית יוצקות ביניהם תנועות, ומזה נעשות מילים.'
    : `איש לא כתב את המילה הזאת מעולם. הבלשנים שחזרו אותה מתוך השוואה של המילים שיצאו ממנה.${language === 'הודו־אירופית' ? ' דיברו אותה לפני חמשת או ששת אלפים שנה.' : ''}`),
  halves: (a, b) => `כאן נפגשים שני החצאים: ${a}, וגם ${b}.`,
  origin: (how, language, word) => `${{ borrowed: 'נשאלה', built: 'נבנתה', grown: 'צמחה' }[how]} מ${language}: ${word}.`,
  spelled: (language, form) => `${language}, בכתב ${form}`,
  notation: (language, form) => `${language}, אצל הבלשנים ${form}`,
  worth: ({ away, worth, mine }) => `${away ? `במרחק ${steps(away)}. ` : ''}${worth === null ? '' : mine ? `מצאתם אותה: ${points(worth)}.` : `שווה ${points(worth)}.`}`,
  dictionary: (word, native) => (native
    ? `https://milog.co.il/${encodeURIComponent(word.normalize('NFD').replace(/\p{M}/gu, ''))}`
    : `https://en.wiktionary.org/w/index.php?search=${encodeURIComponent(word)}`),

  issue: (day) => `קוגניליון מס׳ ${day}`,
  practice: 'אימון',
  again: 'עוד אימון',
  random: 'אימון עם מילים אקראיות',
  notCompared: 'משחקי אימון לא מושווים לשחקנים אחרים.',
  nextSeven: 'שבע המילים הבאות',

  set: (n, today) => `יום ${n}${today ? ', המילים של היום' : ''}`,
  checked: (mine, all) => `ראיתם את העצים של ${number(mine)} מתוך ${number(all)} המילים האלה.`,
  seenWord: (word) => `${word}, ראיתם`,
  tomorrow: (more) => (more ? 'שבע מילים חדשות בחצות.' : 'אלה שבע המילים הראשונות בעברית. מחר הן חוזרות, עד שיצטרפו אליהן חדשות.'),
  total: (score) => (score === 1 ? 'נקודה' : 'נקודות'),
  tree: (n, score) => `${n ? words(n) : 'אין מילים'}, ${number(score)}`,
  best: (word, start, leaves, worth) => ['התשובה הטובה ביותר שלכם: ', word, `, על ${start}. ${tier(leaves)}, ${points(worth)}.`],
  count: (leaves, n) => tier(leaves, n),
  collection: (mine, all) => `האוסף שלכם עד כה: ${number(mine)} מתוך ${number(all)} מילים שכדאי להכיר.`,
  comparing: 'משווים לשחקנים של היום…',
  offline: 'לא הצלחנו להגיע ללוח התוצאות. התוצאה שלכם שמורה במכשיר הזה.',
  first: 'אתם הראשונים שסיימו היום. חזרו מאוחר יותר כדי לראות איפה אתם עומדים.',
  oneOther: (won) => (won ? 'עקפתם את השחקן האחר היחיד שסיים היום.' : 'שחקן אחד נוסף סיים היום, ולא עקפתם אותו.'),
  beat: (share, others) => `עקפתם ${share}% מתוך ${number(others)} השחקנים האחרים היום.`,
  bar: (from, to, n, mine) => `${number(from)} עד ${number(to)} נקודות: ${players(n)}${mine ? ', ואתם ביניהם' : ''}`,
  copy: 'להעתיק את התוצאה',
  copied: 'הועתק',
  notCopied: 'לא הצלחנו להעתיק',
  share: ({ day, score, beat, gems: n, trees }) => [
    `קוגניליון מס׳ ${day}: ${points(score)}`,
    beat === null ? '' : `עקפתי ${beat}% מהשחקנים`,
    n ? gems(n) : '',
    `\u200f${trees}`, // nothing but pictures on this line, so say that it starts on the right
  ],
};
