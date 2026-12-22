// What is particular to the Hebrew edition: its languages, how Hebrew words are put together, and how to keep
// words that run from left to right in their place inside a line that runs from right to left.
// The English edition has a file just like this one. game.js and view.js work from either.

import { PLAIN } from './plain.js';

// Every language on the trees, by family. Answers are in Hebrew; the others are the way there.
// The family decides the instrument a word is played on when the tree crosses into it.
const FAMILIES = {
  semitic: 'עברית, ארמית, אכדית, ערבית, אמהרית, אוגריתית, פונית, שורש שמי',
  germanic: 'אנגלית, אנגלית עתיקה, גרמנית, יידיש, הולנדית, דנית, נורדית עתיקה, פרוטו־גרמאנית',
  italic: 'לטינית, לטינית עממית, לטינית של ימי הביניים, צרפתית, צרפתית עתיקה, איטלקית, ספרדית, פורטוגזית',
  hellenic: 'יוונית, יוונית עתיקה',
  slavic: 'רוסית, פולנית',
  indic: 'סנסקריט, פרסית, אווסטית, הינדי',
  other: 'שומרית, מצרית עתיקה, הודו־אירופית, סוואהילית, טורקית',
};
const languages = new Map();
for (const [family, names] of Object.entries(FAMILIES)) {
  // A Semitic root is three consonants that nobody ever said by themselves.
  for (const name of names.split(', ')) languages.set(name, { family, root: name === 'שורש שמי' });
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

/** Roughly how a word sounds. These letters are told apart on paper only: ט and ת, כ, ק and ח, ס and ש, א, ה and ע. */
function sounds(key) {
  return key.replace(/ט/g, 'ת').replace(/[קח]/g, 'כ').replace(/ש/g, 'ס').replace(/[העא]/g, 'א').replace(/(?<=.)[ויא]/g, '').replace(/(.)\1+/g, '$1');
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
  plain: PLAIN,
  stems,
  loose,
  sounds,
  prefixes: new Set(), // none of Hebrew's is also a word in its own right
  fullName,
  /** On the drawing, where room is short. The card has the name in full. */
  shortName: (language) => SHORT[language] ?? language,
  quote: (text) => `״${text}״`,
  isolate,
  /** The words a reader would hear in this one: "and", "the", "in", "from" and their like are written onto the next word. */
  within(word) {
    const out = [word];
    for (let rest = word; /^[ומשהכלב]/.test(rest) && rest.length > 3 && out.length < 4;) out.push(rest = rest.slice(1));
    return out;
  },
};
