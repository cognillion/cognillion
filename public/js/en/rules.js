// What is particular to the English edition: its languages, and how English words are put together.
// The Hebrew edition has a file just like this one. game.js and view.js work from either.

import { PLAIN } from './plain.js';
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

/** Roughly how a word sounds, so that "fonetic" finds phonetic, and "kaos" chaos. All vowels are alike. */
function sounds(key) {
  return key
    .replace(/^(?:ps|pt|kn|gn|pn|mn|wr|rh|x)/, (c) => ({ ps: 's', pt: 't', wr: 'r', rh: 'r', x: 's' })[c] ?? 'n')
    .replace(/ph/g, 'f').replace(/sch|sc(?=[aou])/g, 'sk').replace(/sc(?=[eiy])/g, 's').replace(/gh(?=t|$)/g, '').replace(/mb$/, 'm')
    .replace(/[ts]ion/g, 'xn').replace(/d?g(?=[eiy])/g, 'j').replace(/c(?=[eiy])/g, 's').replace(/ch|ck|qu?|c/g, 'k').replace(/z/g, 's')
    .replace(/(?<=[^aeiouyhw])h/g, '').replace(/[aeiouyhw]+/g, 'a').replace(/(.)\1+/g, '$1').replace(/(?<=.)a$/, '');
}

export const RULES = {
  language: 'English', // the only one answers can be in
  languages,
  script: /\p{Script=Latin}/u, // the letters players can read
  rtl: false,
  far: 6, // this many steps from the puzzle word, a word earns its points in full
  plain: PLAIN,
  stems,
  sounds,
  say,

  // Typed by themselves these are never an answer, even where an English word is spelled the same.
  // (Unless that word is in words.js.)
  prefixes: new Set('a ab ad an ante anti be bi co com con contra de dis em en endo equi ex extra for fore il im in inter intra intro ir mal meta mid mini mono multi non ob para per peri poly post pre pro re retro semi sub super sur syn trans tri ultra un uni'.split(' ')),

  fullName,
  /** On the drawing, where room is short. The card has the name in full. */
  shortName: (language) => (language === 'Greek' ? 'Modern Greek' : fullName(language).replace(/^(Proto|Ancient)[- ]/, '')),
  quote: (text) => `“${text}”`,
  /** Keeps words of the other writing direction in their place. English pages have none that need it. */
  isolate: (text) => text,
  /** The words a reader would hear in this one. Hebrew hides small words in front of others; English doesn't. */
  within: (word) => [word],
};
