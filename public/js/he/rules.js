// What is particular to the Hebrew edition: its languages, how Hebrew words are put together, and how to keep
// words that run from left to right in their place inside a line that runs from right to left.
// The English edition has a file just like this one. game.js and view.js work from either.

import { DATES } from './dates.js';
import { QUESTIONS } from './questions.js';
import { readDates } from '../ages.js';

// Every language on the trees, by family. Answers are in Hebrew; the others are the way there.
// The family decides the instrument a word is played on when the tree crosses into it.
const FAMILIES = {
  semitic: 'עברית, ארמית, אכדית, ערבית, אמהרית, אוגריתית, פונית, שורש שמי',
  germanic: 'אנגלית, אנגלית עתיקה, גרמנית, יידיש, הולנדית, דנית, נורדית עתיקה, פרוטו־גרמאנית',
  italic: 'לטינית, לטינית עממית, לטינית של ימי הביניים, צרפתית, צרפתית עתיקה, איטלקית, ספרדית, פורטוגזית',
  hellenic: 'יוונית, יוונית עתיקה',
  slavic: 'רוסית, פולנית, סרבית',
  indic: 'סנסקריט, פרסית, פרסית עתיקה, אווסטית, הינדי',
  other: 'שומרית, מצרית עתיקה, הודו־אירופית, סוואהילית, טורקית, הונגרית',
};
const languages = new Map();
for (const [family, names] of Object.entries(FAMILIES)) {
  // A Semitic root is three consonants that nobody ever said by themselves.
  for (const name of names.split(', ')) languages.set(name, { family, root: name === 'שורש שמי' });
}

// The ages of the world, the oldest first, with their years.
const AGES = [
  { name: 'לפני הכתב', years: 'עד 3000 לפנה״ס בערך' },
  { name: 'ימי התנ״ך', years: 'עד 200 לפנה״ס בערך' },
  { name: 'ימי המשנה והתלמוד', years: '200 לפנה״ס עד 600' },
  { name: 'ימי הביניים', years: '600 עד 1800' },
  { name: 'העת החדשה', years: 'מ־1800 ועד היום' },
];
// Which of them each language is from, and roughly when people spoke it. One that isn't listed is still spoken.
const SPOKEN = new Map(Object.entries({
  'שורש שמי': [0, ''], 'הודו־אירופית': [0, '4500–2500 לפנה״ס'],
  שומרית: [1, '3000–2000 לפנה״ס'], 'מצרית עתיקה': [1, '2700–700 לפנה״ס'], אכדית: [1, '2500–500 לפנה״ס'], סנסקריט: [1, 'מ־1500 לפנה״ס בערך'],
  אווסטית: [1, '1500–400 לפנה״ס'], אוגריתית: [1, '1400–1200 לפנה״ס'], ארמית: [1, 'מ־900 לפנה״ס בערך'], פונית: [1, '900 לפנה״ס עד 400'],
  'פרסית עתיקה': [1, '600–300 לפנה״ס'], 'יוונית עתיקה': [1, '800 לפנה״ס עד 300'], 'פרוטו־גרמאנית': [1, '500 לפנה״ס עד 200'],
  לטינית: [2, '700 לפנה״ס עד 500'], 'לטינית עממית': [2, 'עד 700 בערך'],
  'אנגלית עתיקה': [3, '450–1100'], ערבית: [3, 'מ־500 בערך'], 'לטינית של ימי הביניים': [3, '600–1500'], 'נורדית עתיקה': [3, '700–1350'], 'צרפתית עתיקה': [3, '850–1350'],
}).map(([name, [age, years]]) => [name, { age, years }]));
const STILL = { age: AGES.length - 1, years: '' };

const dates = readDates(DATES);
// For most words nobody can name a year, only the first books that have them: on the card, under the word on the tree, and the same on a phone.
const BOOKS = {
  T: ['כבר בתנ״ך', 'תנ״ך', 'תנ״ך', 1], M: ['מימי המשנה והתלמוד', 'משנה ותלמוד', 'חז״ל', 2],
  B: ['מימי הביניים', 'ימי הביניים', 'ימה״ב', 3], N: ['מן העת החדשה', 'העת החדשה', 'מודרני', 4],
};
/** What he/dates.js says about a word, in words, and the age it puts it in. */
function dated(date) {
  if (BOOKS[date]) return (([text, brief, tiny, age]) => ({ text, brief, tiny, age }))(BOOKS[date]);
  const year = parseInt(date.replace('c', ''), 10);
  const text = date.startsWith('c') ? `בערך ${year}` : date;
  return { text, brief: text, tiny: date.startsWith('c') ? `כ־${year}` : date, age: year < 1800 ? 3 : 4 };
}

const fullName = (language) => (language === 'הודו־אירופית' ? 'פרוטו־הודו־אירופית' : language);
const SHORT = { 'פרוטו־גרמאנית': 'גרמאנית קדומה', 'יוונית עתיקה': 'יוונית', יוונית: 'יוונית חדשה', 'לטינית של ימי הביניים': 'לטינית ימי־ביניימית' };

// Plurals, feminines and the like, as [ending, what the dictionary form has instead]. Keys are bare: no final letters.
const ENDINGS = [
  ['ימ', ''], ['ימ', 'ה'], ['יימ', 'י'], ['ות', ''], ['ות', 'ה'], ['ות', 'ת'], ['יות', 'יה'], ['יות', 'ית'], ['ויות', 'ות'], ['יות', 'י'], ['אות', 'ה'], ['אות', 'א'],
  ['ה', ''], ['ית', 'י'], ['ית', ''], ['ת', ''], ['ת', 'ה'],
];

/** What this word may be an ordinary form of: with "the" in front of it, in the plural, in the feminine. */
function stems(key) {
  const out = new Set();
  for (const word of key.startsWith('ה') ? [key, key.slice(1)] : [key]) {
    out.add(word);
    for (const [ending, tail] of ENDINGS) if (word.endsWith(ending)) out.add(word.slice(0, -ending.length) + tail);
  }
  out.delete(key);
  return [...out].filter((s) => s.length >= 3);
}

/** Hebrew may be spelled with more or fewer of the letters that stand for vowels: כוחל, כחל. Words are alike without them. */
function loose(key) {
  const bones = key.replace(/[וי]/g, '');
  return bones.length >= 3 ? bones : '';
}

const patterns = new Map(); // root -> what its words look like
/**
 * Could this word be from this root? Its three letters come in order, with nothing else around them than Hebrew adds to a
 * root. Some letters come and go: ו and י in the middle, ה at the end, the second of two that are the same.
 */
function pattern(root) {
  if (!patterns.has(root)) {
    const letters = root.split('־').map((c) => ({ ך: 'כ', ם: 'מ', ן: 'נ', ף: 'פ', ץ: 'צ' })[c] ?? c);
    const parts = letters.map((c, i) => {
      if (i === 0) return c === 'י' ? '[יו]' : /[שסצז]/.test(c) ? `${c}[תטד]?` : c;
      if (/[וי]/.test(c) && i < letters.length - 1) return '';
      if (i < letters.length - 1) return c;
      return c === 'ה' ? '[היות]?' : c === letters[i - 1] ? `(?:[וי]?${c})?` : c;
    });
    patterns.set(root, new RegExp(`^[אהוימנשתלכב]{0,4}${parts.join('[ויא]?')}[היתונמכא]{0,5}$`));
  }
  return patterns.get(root);
}

const akin = (key, { roots }) => roots.some((root) => pattern(root).test(key));

/** Roughly how a word sounds. These letters are told apart on paper only: ט and ת, כ, ק and ח, ס and ש, א, ה and ע. */
function sounds(key) {
  return key.replace(/ט/g, 'ת').replace(/[קח]/g, 'כ').replace(/ש/g, 'ס').replace(/[העא]/g, 'א').replace(/(?!^)[ויא]/g, '').replace(/(.)\1+/g, '$1');
}

// Invisible marks that keep a stretch of text from getting mixed up with what stands beside it.
const [LTR, RTL, END] = ['\u2066', '\u2067', '\u2069'];
const LEFT = String.raw`\p{Script=Latin}\p{Script=Greek}\p{Script=Cyrillic}`;
// Foreign words, together with what belongs to them: the * of a reconstructed form, the hyphen of an ending.
const FOREIGN = new RegExp(String.raw`[*(-]?[${LEFT}][${LEFT}\p{M}ʾʿ'’()-]*(?: \(?[${LEFT}][${LEFT}\p{M}ʾʿ'’()-]*)*`, 'gu');
const ARABIC = /\p{Script=Arabic}[\p{Script=Arabic}\p{M} ]*/gu;

/**
 * Fence off each foreign word, so that it reads from left to right while the line around it runs from right to
 * left. Without this, two Latin words with a comma between them change places, and *kap- turns into -kap*.
 */
const isolate = (text) => text.replace(FOREIGN, (run) => LTR + run + END).replace(ARABIC, (run) => RTL + run.trimEnd() + END + run.slice(run.trimEnd().length));

export const RULES = {
  language: 'עברית', // the only one answers can be in
  languages,
  script: /\p{Script=Hebrew}/u, // the letters players can read
  rtl: true,
  far: 4, // this many steps from the puzzle word, a word earns its points in full. A Hebrew root branches all at once, so its families are broad, not tall
  tiers: [80, 120, 150], // what an uncommon word, a rare one and a hidden gem are worth at least
  plain: new Set(), knows: () => false, // from lists.js, once that's needed
  akin,
  stems,
  withoutThe: (key) => (key.startsWith('ה') ? key.slice(1) : undefined),
  loose,
  sounds,
  prefixes: new Set(), // none of Hebrew's is also a word in its own right
  ages: AGES,
  spoken: (language) => SPOKEN.get(language) ?? STILL,
  questions: QUESTIONS,
  dates,
  dated,
  oldest: 1, // the first of the ages that had any Hebrew
  /** What to call an age, by the languages on the tree that are from it. Without a word of the Bible it isn't the Bible's. */
  ageName: (age, there) => (age === 1 && !there.includes('עברית') ? { ...AGES[1], name: 'העולם העתיק' } : AGES[age]),
  apart: () => undefined, // not measured in Hebrew
  fullName,
  /** On the drawing, where room is short. The card has the name in full. */
  shortName: (language) => SHORT[language] ?? language,
  /** Quotation marks inside others become single ones: ״שד, ׳הנסתר׳״. The ״ of an acronym stays. */
  quote: (text) => `״${text.replace(/(^|[^\p{L}\p{M}])״([^״]+)״(?!\p{L})/gu, '$1׳$2׳')}״`,
  isolate,
  /** The words a reader would hear in this one: "and", "the", "in", "from" and their like are written onto the next word. */
  within(word) {
    const out = [word];
    for (let rest = word; /^[ומשהכלב]/.test(rest) && rest.length > 3 && out.length < 4;) out.push(rest = rest.slice(1));
    return out;
  },
};
