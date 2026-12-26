// Cuts the word lists into small files, one for each day, so that a phone only has to fetch and read the three trees it's about to
// show. npm run dev and npm run deploy do this by themselves. Run it by hand after a change to the words while the game is running:
//
//   node tools/split.mjs
//
// public/data/<language>/index.json  the puzzle words in order, and the trees of the title and of "How to play"
// public/data/<language>/<day>.json  what's needed for a day: see dayFile()

import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parse, questionsFor, ROUNDS } from '../public/js/game.js';
import { whence } from '../public/js/judge.js';

const LANGUAGES = ['en', 'he'];

export async function edition(lang) {
  const [{ WORDS, RESERVE = '', DEMO, LEARN }, { LEXICON }, { RULES }, { LISTS }, { FIRSTS }] = await Promise.all(['words', 'lexicon', 'rules', 'lists', 'firsts'].map((file) => import(`../public/js/${lang}/${file}.js`)));
  Object.assign(RULES, LISTS);
  const blocks = WORDS.split(/\n(?=# )/).map((block) => block.trim()).filter((block) => block.startsWith('# '));
  const trees = parse(WORDS, RULES, LEXICON);
  // The trees in RESERVE aren't puzzles, but wrong answers come from them too.
  return { blocks, lexicon: LEXICON, rules: RULES, demo: DEMO, learn: LEARN, trees, every: [...trees, ...parse(RESERVE, RULES, LEXICON)], firsts: readFirsts(FIRSTS) };
}

/** Where words are found in old books, for each puzzle word: { form: [where, what it says there] }. See firsts.js. */
export function readFirsts(text) {
  const trees = {};
  for (const line of text.trim().split('\n')) {
    const [, form, tree, where, quote = ''] = line.match(/^(.+?)@(.+?): (.+?)(?: = (.+))?$/);
    (trees[tree] ??= {})[form] = quote ? [where, quote] : [where];
  }
  return trees;
}

export const indexFile = ({ trees, demo, learn }) => ({ words: trees.map((t) => t.word), demo: demo.trim().split(/\n(?=# )/)[0], learn: learn.trim() });

/**
 * What the page needs for a day, the first being 1: `words`, the three trees as they stand in words.js, their part of the `lexicon`,
 * `plain`, those common words that could be taken for a form of an answer (see formsOf() in game.js) or for a foreign word, and, for each
 * tree, `whence`, where the wrong answers to its questions come from, and `firsts`, where its words are found in old books.
 */
export function dayFile({ blocks, lexicon, rules, trees, every, firsts }, day) {
  const range = [(day - 1) * ROUNDS, day * ROUNDS];
  const own = trees.slice(...range);
  const loose = new Set(own.flatMap((t) => [...t.byLoose.keys()]));
  return {
    words: blocks.slice(...range).join('\n'),
    lexicon: Object.fromEntries(own.flatMap(({ word }) => (lexicon[word] ? [[word, lexicon[word]]] : []))),
    plain: [...rules.plain].filter((key) => own.some((t) => t.foreign.has(key)) || (rules.loose && [key, ...rules.stems(key)].some((form) => loose.has(rules.loose(form))))).join(' '),
    whence: Object.fromEntries(own.map((t) => [t.word, Object.fromEntries(questionsFor(t).flatMap(({ wrong }) => wrong).map((word) => [word, whence(t, word, every)]).filter(([, from]) => from))])),
    firsts: Object.fromEntries(own.map((t) => [t.word, firsts[t.word] ?? {}])),
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const lang of LANGUAGES) {
    const all = await edition(lang);
    const folder = new URL(`../public/data/${lang}/`, import.meta.url);
    mkdirSync(folder, { recursive: true });
    const days = Math.floor(all.trees.length / ROUNDS);
    for (const old of readdirSync(folder)) if (parseInt(old, 10) > days) rmSync(new URL(old, folder));
    const write = (name, what) => writeFileSync(new URL(`${name}.json`, folder), JSON.stringify(what));
    write('index', indexFile(all));
    for (let day = 1; day <= days; day++) write(day, dayFile(all, day));
    console.log(`${lang}: ${days} days`);
  }
}
