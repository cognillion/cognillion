// Which of these words would the game take for a misspelled answer? Reads a JSON list, writes { word: answer }.
// The tools that make plain.js ask it, so that real words can be kept from being "corrected".
// The puzzles are shared out among a few threads, since each word has to be tried on each tree.

import { availableParallelism } from 'node:os';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { parse, check } from '../public/js/game.js';
import { meant } from '../public/js/spelling.js';

if (isMainThread) {
  let text = '';
  for await (const part of process.stdin) text += part;
  const words = JSON.parse(text);
  const threads = Math.max(1, Math.min(6, availableParallelism() - 2));
  const parts = await Promise.all(Array.from({ length: threads }, (_, part) => new Promise((resolve, reject) => {
    const worker = new Worker(new URL(import.meta.url), { workerData: { code: process.argv[2], words, part, threads } });
    worker.once('message', resolve).once('error', reject);
  })));
  // Where a word looks like answers on several trees, the first of them counts.
  const first = {};
  for (const found of parts) for (const [word, [tree, form]] of Object.entries(found)) if (!first[word] || tree < first[word][0]) first[word] = [tree, form];
  process.stdout.write(JSON.stringify(Object.fromEntries(Object.entries(first).map(([word, [, form]]) => [word, form]))));
} else {
  const { code, words, part, threads } = workerData;
  const [{ WORDS, RESERVE = '' }, { LEXICON }, { RULES }] = await Promise.all(['words', 'lexicon', 'rules'].map((file) => import(`../public/js/${code}/${file}.js`)));
  const none = new Set();
  const out = {};
  parse(WORDS + RESERVE, { ...RULES, plain: none }, LEXICON).forEach((tree, i) => {
    if (i % threads !== part) return;
    for (const word of words) {
      if (out[word] || word.length < 4) continue;
      const slip = meant(tree, word);
      if (slip && check(tree, none, word).type === 'miss') out[word] = [i, slip.form];
    }
  });
  parentPort.postMessage(out);
}
