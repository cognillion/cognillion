// Which of these words would the game take for a misspelled answer? Reads a JSON list, writes { word: answer }.
// The tools that make plain.js ask it, so that real words can be kept from being "corrected".

import { parse, check } from '../public/js/game.js';
import { meant } from '../public/js/spelling.js';

const code = process.argv[2];
const [{ WORDS }, { LEXICON }, { RULES }] = await Promise.all(['words', 'lexicon', 'rules'].map((file) => import(`../public/js/${code}/${file}.js`)));
let text = '';
for await (const part of process.stdin) text += part;
const none = new Set();
const out = {};
for (const tree of parse(WORDS, { ...RULES, plain: none }, LEXICON)) {
  for (const word of JSON.parse(text)) {
    if (out[word] || word.length < 4) continue;
    const slip = meant(tree, word);
    if (slip && check(tree, none, word).type === 'miss') out[word] = slip.form;
  }
}
process.stdout.write(JSON.stringify(out));
