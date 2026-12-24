// How far apart in meaning each English puzzle word is from its relatives, for public/js/en/apart.js. The game uses it to
// tell which of a player's finds is the unlikeliest: king and puny, say. Run it after adding words with cards:
//
//   node tools/build_apart.mjs glove-wiki-gigaword-50.gz
//
// The file is GloVe's (Pennington, Socher and Manning, Stanford), in the public domain, as text: a word and its numbers on
// each line. https://github.com/RaRe-Technologies/gensim-data/releases/tag/glove-wiki-gigaword-50 has it in 66 MB.
// There is none for Hebrew: the vectors tried there rate words by their letters as much as by their meaning.

import { createReadStream, writeFileSync } from 'node:fs';
import { createGunzip } from 'node:zlib';
import { createInterface } from 'node:readline';
import { parse, carded, guessable } from '../public/js/game.js';
import { WORDS } from '../public/js/en/words.js';
import { LEXICON } from '../public/js/en/lexicon.js';
import { RULES } from '../public/js/en/rules.js';

const plain = (word) => word.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const parts = (word) => plain(word).split(/[ -]/);
const trees = parse(WORDS, RULES, LEXICON).map((tree) => ({
  word: tree.word,
  forms: [...new Set(carded(tree).filter((id) => id !== tree.start && guessable(tree, tree.nodes[id]) && !tree.nodes[id].affix).map((id) => tree.nodes[id].form))],
}));
const needed = new Set(trees.flatMap(({ word, forms }) => [word, ...forms]).flatMap((w) => [plain(w), ...parts(w)]));

const unit = (v) => { const length = Math.hypot(...v); return v.map((x) => x / length); };
const vectors = new Map();
for await (const line of createInterface({ input: createReadStream(process.argv[2]).pipe(createGunzip()) })) {
  const at = line.indexOf(' ');
  if (needed.has(line.slice(0, at))) vectors.set(line.slice(0, at), unit(line.slice(at + 1).trim().split(' ').map(Number)));
}
/** A phrase, or a word with a hyphen, is as far away as its parts are on the whole. */
const vector = (word) => {
  const own = vectors.get(plain(word));
  const all = parts(word).map((part) => vectors.get(part));
  return own ?? (all.every(Boolean) ? unit(all[0].map((_, i) => all.reduce((sum, v) => sum + v[i], 0))) : null);
};

const likeness = [];
const rows = trees.map(({ word, forms }) => [word, forms.flatMap((form) => {
  const [a, b] = [vector(word), vector(form)];
  if (!a || !b) return [];
  const like = a.reduce((sum, x, i) => sum + x * b[i], 0);
  likeness.push(like);
  return [[form, like]];
})]);
likeness.sort((a, b) => b - a);
// 0 to 99: the share of all such pairs in the game that are closer than this one.
const apart = (like) => Math.floor((likeness.findIndex((x) => x <= like) / likeness.length) * 100);
const lines = rows.filter(([, list]) => list.length).map(([word, list]) => `${word}: ${list.map(([form, like]) => `${form} ${apart(like)}`).join(', ')}`);
writeFileSync(new URL('../public/js/en/apart.js', import.meta.url), `// Made by tools/build_apart.mjs, which says how. How far apart in meaning a puzzle word and its relatives are, from 0 to 99.
export const APART = \`
${lines.join('\n')}
\`;
`);
const all = trees.reduce((n, t) => n + t.forms.length, 0);
console.log(`${likeness.length} of ${all} words measured, for ${lines.length} of ${trees.length} puzzles`);
