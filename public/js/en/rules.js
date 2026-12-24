// What is particular to the English edition: its languages, and how English words are put together.
// The Hebrew edition has a file just like this one. game.js and view.js work from either.

import { PLAIN } from './plain.js';
import { APART } from './apart.js';
import { KNOWN } from './known.js';
import { DATES } from './dates.js';
import { filter } from '../known.js';
import { readDates } from '../ages.js';
import { say } from './say.js';

// Every language on the trees, by family. Answers are in English; the others are the way there.
// The family decides the instrument a word is played on when the tree crosses into it.
const FAMILIES = {
  germanic: 'English, Old English, Scots, German, Old High German, Dutch, Middle Dutch, Frankish, Yiddish, Afrikaans, West Frisian, Luxembourgish, Old Norse, Swedish, Danish, Norwegian, Icelandic, Faroese, Proto-Germanic',
  italic: 'Latin, Vulgar Latin, Late Latin, Medieval Latin, French, Old French, Italian, Spanish, Portuguese, Galician, Catalan, Occitan, Romanian',
  hellenic: 'Greek, Ancient Greek',
  slavic: 'Russian, Ukrainian, Belarusian, Polish, Czech, Slovak, Slovene, Serbo-Croatian, Bulgarian, Macedonian, Proto-Slavic',
  baltic: 'Lithuanian, Latvian',
  celtic: 'Irish, Old Irish, Scottish Gaelic, Welsh, Breton, Gaulish, Proto-Celtic',
  indic: 'Hindi, Sanskrit, Persian, Old Persian, Avestan, Proto-Indo-Iranian',
  semitic: 'Arabic',
  other: 'Albanian, Armenian, Hittite, PIE',
};
const languages = new Map();
for (const [family, names] of Object.entries(FAMILIES)) for (const name of names.split(', ')) languages.set(name, { family });

// The ages behind the tree, the oldest first, with their years.
const AGES = [
  { name: 'Before writing', years: 'until about 3000 BC' },
  { name: 'The ancient world', years: '3000 BC – AD 500' },
  { name: 'The Middle Ages', years: '500 – 1500' },
  { name: 'The age of sail', years: '1500 – 1800' },
  { name: 'Modern times', years: 'since 1800' },
];
// Which of them each language is from, and roughly when people spoke it. One that isn't listed is still spoken.
const SPOKEN = new Map(Object.entries({
  PIE: [0, '4500–2500 BC'], 'Proto-Indo-Iranian': [0, '2500–2000 BC'],
  Hittite: [1, '1700–1200 BC'], Avestan: [1, '1500–400 BC'], Sanskrit: [1, 'since about 1500 BC'], 'Proto-Celtic': [1, '1300–800 BC'],
  'Ancient Greek': [1, '800 BC – AD 300'], Latin: [1, '700 BC – AD 500'], 'Old Persian': [1, '600–300 BC'], Gaulish: [1, '600 BC – AD 500'],
  'Proto-Germanic': [1, '500 BC – AD 200'], 'Vulgar Latin': [1, 'AD 1–700'], 'Late Latin': [1, '200–600'], 'Proto-Slavic': [1, 'until about 600'],
  Frankish: [2, '400–900'], 'Old English': [2, '450–1100'], Arabic: [2, 'since about 500'], 'Medieval Latin': [2, '600–1500'], 'Old Irish': [2, '600–900'],
  'Old Norse': [2, '700–1350'], 'Old High German': [2, '700–1050'], 'Old French': [2, '850–1350'], 'Middle Dutch': [2, '1150–1500'],
}).map(([name, [age, years]]) => [name, { age, years }]));
const STILL = { age: AGES.length - 1, years: '' };

const dates = readDates(DATES);
/** What en/dates.js says about a word, in words, and the age it puts it in. */
function dated(date) {
  if (date === 'OE') return { text: 'before 1100', brief: 'before 1100', tiny: 'pre-1100', age: 2 };
  const year = parseInt(date, 10);
  const text = date.endsWith('s') || year % 10 ? date : `about ${year}`;
  return { text, brief: text, tiny: text.replace('about', 'c.'), age: year < 1500 ? 2 : year < 1800 ? 3 : 4 };
}

// How far apart in meaning a puzzle word and its relatives are.
const apart = new Map(APART.trim().split('\n').flatMap((line) => {
  const [start, list] = line.split(': ');
  return list.split(', ').map((entry) => [`${start}|${entry.slice(0, entry.lastIndexOf(' '))}`, Number(entry.slice(entry.lastIndexOf(' ') + 1)) / 99]);
}));

const fullName = (language) => (language === 'PIE' ? 'Proto-Indo-European' : language);

// Plurals and other common forms, as [ending, what the dictionary form has instead].
const ENDINGS = [['s', ''], ['es', ''], ['ies', 'y'], ['ied', 'y'], ['ed', ''], ['ed', 'e'], ['ing', ''], ['ing', 'e']];

/** What this word may be an ordinary form of: "shirts" of shirt, "carried" of carry, "shipped" of ship. */
function stems(key) {
  const out = [];
  for (const [ending, tail] of ENDINGS) {
    if (!key.endsWith(ending)) continue;
    const stem = key.slice(0, -ending.length);
    if (ending === 'es' && !/(s|x|z|ch|sh|o)$/.test(stem)) continue; // "cares" isn't from car
    const found = [stem + tail];
    if (!tail && /^(ed|ing)$/.test(ending)) {
      // A short word doubles its last letter: "robbed" is from rob, and "robed" is not.
      if (/([b-df-hj-np-tvz])\1$/.test(stem)) found.push(stem.slice(0, -1));
      else if (/^[^aeiou]*[aeiouy][b-df-hj-np-tvz]$/.test(stem)) continue;
    }
    out.push(...found.filter((s) => s.length >= 3));
  }
  return out;
}

// What new words are made with, at the end and at the front.
const TAILS = new Set('s es er ers or ors y ly ness less ful fully ish like able ible ably al ally ial ic ical ics ism ist ists ize ized ise ized ity ive ment ments ate ated ation ations ion ions ship hood dom ette let ling man men woman way ward wards wise'.split(' '));
const HEADS = new Set('un re pre dis mis over under out up down off by fore after self non anti counter super sub inter co de en em in im ex trans semi multi mini micro mega'.split(' '));

/** Is it made from an answer by adding to it, as "hydrate" is from hydra, or by joining it to another word? */
function akin(key, { answer }) {
  const joins = (part, small) => small.has(part) || (part.length > 2 && knows(part));
  for (let i = 4; i < key.length; i++) {
    const tail = key.slice(i);
    if (joins(tail, TAILS) && (answer(key.slice(0, i)) || (/^[aeiouy]/.test(tail) && answer(`${key.slice(0, i)}e`)))) return true;
  }
  for (let i = 1; i <= key.length - 4; i++) if (answer(key.slice(i)) && joins(key.slice(0, i), HEADS)) return true;
  return false;
}

/** Roughly how a word sounds, so that "fonetic" finds phonetic, and "kaos" chaos. All vowels are alike. */
function sounds(key) {
  return key
    .replace(/^(?:ps|pt|kn|gn|pn|mn|wr|rh|x)/, (c) => ({ ps: 's', pt: 't', wr: 'r', rh: 'r', x: 's' })[c] ?? 'n')
    .replace(/ph/g, 'f').replace(/sch|sc(?=[aou])/g, 'sk').replace(/sc(?=[eiy])/g, 's').replace(/gh(?=t|$)/g, '').replace(/mb$/, 'm')
    .replace(/[ts]ion/g, 'xn').replace(/d?g(?=[eiy])/g, 'j').replace(/c(?=[eiy])/g, 's').replace(/ch|ck|qu?|c/g, 'k').replace(/z/g, 's')
    .replace(/(?<=[^aeiouyhw])h/g, '').replace(/[aeiouyhw]+/g, 'a').replace(/(.)\1+/g, '$1').replace(/(?<=.)a$/, '');
}

const knows = filter(KNOWN);

export const RULES = {
  language: 'English', // the only one answers can be in
  languages,
  script: /\p{Script=Latin}/u, // the letters players can read
  rtl: false,
  far: 6, // this many steps from the puzzle word, a word earns its points in full
  tiers: [105, 150, 185], // what an uncommon word, a rare one and a hidden gem are worth at least
  plain: PLAIN,
  knows,
  akin,
  stems,
  sounds,
  say,

  // Typed by themselves these are never an answer, even where an English word is spelled the same.
  // (Unless that word is in words.js.)
  prefixes: new Set('a ab ad an ante anti be bi co com con contra de dis em en endo equi ex extra for fore il im in inter intra intro ir mal meta mid mini mono multi non ob para per peri poly post pre pro re retro semi sub super sur syn trans tri ultra un uni'.split(' ')),

  ages: AGES,
  spoken: (language) => SPOKEN.get(language) ?? STILL,
  dates,
  dated,
  oldest: 2, // the first of the ages that had any English
  /** What to call an age, by the languages on the tree that are from it: the ancient world may be only Greeks or Romans. */
  ageName(age, there) {
    const [greek, roman] = [/Greek/, /Latin/].map((who) => there.filter((l) => who.test(l)).length);
    if (age !== 1 || greek + roman < there.length) return AGES[age];
    if (greek && roman) return { name: 'Greece and Rome', years: '800 BC – AD 500' };
    return greek ? { name: 'Ancient Greece', years: '800 BC – AD 300' } : { name: 'Ancient Rome', years: '700 BC – AD 500' };
  },
  /** From 0 to 1, or undefined for a word that hasn't been measured. */
  apart: (start, form) => apart.get(`${start}|${form}`),

  fullName,
  /** On the drawing, where room is short. The card has the name in full. */
  shortName: (language) => (language === 'Greek' ? 'Modern Greek' : fullName(language).replace(/^(Proto|Ancient)[- ]/, '')),
  quote: (text) => `“${text}”`,
  /** Keeps words of the other writing direction in their place. English pages have none that need it. */
  isolate: (text) => text,
  /** The words a reader would hear in this one. Hebrew hides small words in front of others; English doesn't. */
  within: (word) => [word],
};
