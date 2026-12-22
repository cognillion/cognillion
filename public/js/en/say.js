// How foreign words sound, in plain English letters, so that a player can hear a relative without having learned
// Greek or how linguists write. *h₃ekʷ- becomes okw-, ċild becomes child, and Schnee becomes shnee.
// It's a rough guide for the ear, not a phonetic transcription. Words in another alphabet have theirs in words.js.

const plain = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').normalize('NFC');

/**
 * Proto-Indo-European. Nobody knows what the three "laryngeals" were (h₁, h₂, h₃), but they can be heard in what
 * came of them: the second made an e beside it an a, the third made it an o, and between consonants each became a vowel.
 */
function ancestral(form) {
  return form.normalize('NFD')
    .replace(/([rlmn])\u0301?\u0325\u0301?/g, 'u$1') // an l with a ring under it has a faint vowel of its own
    .replace(/\p{M}/gu, '')
    .replace(/ʷʰ/g, 'wh').replace(/ʷ/g, 'w').replace(/ʰ/g, 'h')
    .replace(/eh₂|h₂e/g, 'a').replace(/eh₃|h₃e/g, 'o').replace(/h₁/g, 'H')
    .replace(/h[₂₃]/g, 'H')
    .replace(/(?<=[bcdfghjklmnpqrstvxz])H(?=[bcdfghjklmnpqrstvxz])/g, 'a').replace(/H/g, '');
}

/** Rules as [pattern, sound], in order. */
const apply = (rules) => (form) => plain(rules.reduce((text, [from, to]) => text.replace(from, to), form.normalize('NFC')));

const germanic = apply([[/þ|ð/g, 'th'], [/ƀ/g, 'v'], [/j/g, 'y'], [/æ/g, 'a']]);
const slavic = apply([
  [/ch/g, 'kh'], [/cz|č|ć/g, 'ch'], [/sz|š|ś/g, 'sh'], [/rz|ż|ž|ź/g, 'zh'], [/c(?!h)/g, 'ts'], [/ь/g, 'i'], [/ъ/g, 'u'], [/w/g, 'v'], [/ł/g, 'w'], [/ě/g, 'ye'], [/j/g, 'y'],
]);
const indic = apply([[/c(?!h)/g, 'ch'], [/ś|ṣ|š/g, 'sh'], [/ṛ|r̥/g, 'ri'], [/θ/g, 'th'], [/x|ḵ/g, 'kh'], [/ç/g, 's'], [/ã/g, 'an'], [/\u0303/g, 'n'], [/ʿ|ʾ/g, '']]);

const SOUNDS = {
  PIE: ancestral,
  'Proto-Indo-Iranian': ancestral,
  'Proto-Germanic': germanic,
  Frankish: germanic,
  'Old Norse': apply([[/þ|ð/g, 'th'], [/j/g, 'y'], [/ǫ/g, 'o'], [/æ/g, 'ae']]),
  'Old English': apply([[/þ|ð/g, 'th'], [/ċċ/g, 'tch'], [/sċ|sc/g, 'sh'], [/ċġ|cg/g, 'dj'], [/ċ/g, 'ch'], [/ġ/g, 'y'], [/cw/g, 'kw'], [/cc?(?=[eiyēīȳ])/g, 'k'], [/ǣ/g, 'ae'], [/æ/g, 'a'], [/ƿ/g, 'w']]),
  German: apply([[/Sch/g, 'Sh'], [/sch/g, 'sh'], [/ch/g, 'kh'], [/V/g, 'F'], [/v/g, 'f'], [/W/g, 'V'], [/w/g, 'v'], [/Z/g, 'Ts'], [/tz|z/g, 'ts'], [/J/g, 'Y'], [/j/g, 'y'], [/ß/g, 'ss'], [/eu|äu/g, 'oy']]),
  'Old High German': apply([[/z/g, 'ts'], [/th/g, 'th']]),
  Spanish: apply([[/^h/, ''], [/j/g, 'h'], [/ñ/g, 'ny'], [/ll/g, 'y']]),
  Italian: apply([[/sch(?=[ei])/g, 'sk'], [/cch(?=[ei])/g, 'kk'], [/ch(?=[ei])/g, 'k'], [/sc(?=[ei])/g, 'sh'], [/cci(?=[aou])|ci(?=[aou])|cc(?=[ei])|c(?=[ei])/g, 'ch'], [/gn/g, 'ny'], [/zz|z/g, 'ts']]),
  'Proto-Slavic': slavic,
  Polish: slavic,
  Czech: slavic,
  'Serbo-Croatian': slavic,
  Sanskrit: indic,
  Hindi: indic,
  Persian: indic,
  'Old Persian': indic,
  Avestan: indic,
};

/** How to say this word, or '' if it's said much as it's written. Forms nobody wrote down are always put simply. */
export function say(form, language) {
  const bare = form.replace(/^\*/, '');
  const sound = (SOUNDS[language] ?? plain)(bare);
  return form.startsWith('*') || sound !== plain(bare) ? sound : '';
}
