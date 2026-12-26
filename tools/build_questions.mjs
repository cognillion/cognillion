// Fills in the wrong answers of the questions in public/js/en/questions.js or public/js/he/questions.js:
//   node tools/build_questions.mjs en
// A question that has its two already is left alone, and so is the choice of relatives. A tree that isn't in the file yet gets a line of
// its own, with its most surprising relatives. Each question gets a false friend of the puzzle word ("!!" in words.js) as long as there
// are any, and beside it a word whose root is on another tree and that looks a little like the right one, so that nobody can tell
// from the looks of it. Read what it chose: a machine doesn't know what's a good joke.

import { readFileSync, writeFileSync } from 'node:fs';
import * as g from '../public/js/game.js';
import { judge } from '../public/js/judge.js';

const lang = process.argv[2];
if (!['en', 'he'].includes(lang)) throw new Error('Say which edition: en or he');
const load = (file) => import(`../public/js/${lang}/${file}.js`);
const [{ WORDS, RESERVE = '' }, { LEXICON }, { RULES }] = await Promise.all(['words', 'lexicon', 'rules'].map(load));
const trees = g.parse(WORDS + RESERVE, RULES, LEXICON);
const path = new URL(`../public/js/${lang}/questions.js`, import.meta.url);
const file = readFileSync(path, 'utf8');
const [head, body] = file.split('export const QUESTIONS = `\n');
const lines = new Map(body.slice(0, body.indexOf('`;')).trim().split('\n').filter(Boolean).map((line) => {
  const at = line.indexOf(': ');
  return [line.slice(0, at), line.slice(at + 2).split(', ').map((one) => one.split('/'))];
}));

const MOST = 5;
const bare = g.normalize;
/** Notes that lead a player who types on to the next guess. They'd make no sense after a choice of three. */
const NUDGE = lang === 'en' ? /\?|\b(try|look|say|think|now|next|clue|answer|closer?|warm|right (direction|track|idea|room)|keep|listen|start|guess|step|you’re|you’ve|half an inch|this one|here)\b/i
  : /\?|חפשו|נסו|כיוון|רעיון|עכשיו|אמרו|רמז|תשובה|קרוב|חשבו|הקשיבו|איזו|איזה|המשיכו|כאן|הדרך|זה בדיוק|נכון/;
/** And those that leave it open whether the word may be family after all. */
const UNSURE = lang === 'en' ? /\b(may|might|maybe|perhaps|possibly|proved|theory|nobody|no one|uncertain|unclear|scholars|some (say|think|trace|link)|disputed)\b/i : /אולי|ייתכן|לא ברור|לא הוכח|יש מי|אפשר ש|השערה|מחלוקת|חוקרים|לא בטוח/;

const picked = new Set([...lines.values()].flat().map(([right]) => bare(right)));
/** The words with a card on other trees, whose roots are known, apart from those that are asked about somewhere. */
const pool = trees.flatMap((t, i) => g.answers(t).map((id) => ({ n: t.nodes[id], at: i, root: g.lineage(t, id).at(-1) })))
  .filter(({ n }) => !picked.has(bare(n.form)) && (n.freq ?? 4) >= (lang === 'en' ? 3.1 : 2.6) && n.keys[0].length > 2 && !(lang === 'en' && /^\p{Lu}/u.test(n.form)));
const used = new Map();
/** How many clues there are left for the bonus. */
const cluesLeft = (tree, questions) => { const asked = g.remember(tree, questions.map(([right]) => right)).found; return g.cluesFor(tree).filter(({ id }) => !asked.has(id)).length; };
const isVerb = (n) => lang === 'he' && /^ל/.test(n.form) && /(^|; )ל/.test(n.gloss);

let made = 0;
trees.forEach((tree, at) => {
  if (!lines.has(tree.word)) {
    const clue = tree.clues[0]?.id;
    const ids = g.answers(tree).filter((id) => !g.alike(tree, id).includes(clue)).sort((a, b) => g.surprise(tree, b) - g.surprise(tree, a));
    lines.set(tree.word, ids.slice(0, MOST).reverse().map((id) => [tree.nodes[id].form]));
  }
  const questions = lines.get(tree.word);
  // The bonus needs clues, so a small family has fewer questions. The least surprising of those that would make a clue goes.
  while (questions.length > 3 && cluesLeft(tree, questions) < 2) {
    const id = (one) => g.check(tree, new Set(), one[0]).targets[0];
    const spare = questions.filter((one, i) => i < questions.length - 1 && cluesLeft(tree, questions.filter((x) => x !== one)) > cluesLeft(tree, questions));
    if (!spare.length) break;
    const least = spare.reduce((a, b) => (g.surprise(tree, id(b)) < g.surprise(tree, id(a)) ? b : a));
    questions.splice(questions.indexOf(least), 1);
    console.log(`${tree.word}: without ${least[0]}`);
  }
  const blank = g.remember(tree, []);
  const fits = (word) => { const r = judge(tree, blank, word, { trees }); return r.costs && (r.type === 'decoy' || r.from); };
  const taken = new Set([tree.word, ...questions.flat()].map(bare));
  const free = (word) => !taken.has(bare(word)) && fits(word);
  const friends = tree.decoys.filter((d) => d.friend && !d.mean && !UNSURE.test(d.told) && !/\s/.test(d.word) && free(d.word)).map((d) => d.word);
  const others = tree.decoys.filter((d) => !d.friend && !UNSURE.test(d.told) && !/\s/.test(d.word) && !NUDGE.test(d.told) && free(d.word)).map((d) => d.word);
  const open = questions.filter((one) => one.length < 3);
  const node = (form) => tree.nodes[g.check(tree, new Set(), form).targets[0]];
  /** The one of these that looks most like the right word, but not so much that it's hardly another word. */
  const nearest = (list, right) => list.map((word) => [Math.abs(g.likeness(bare(word), bare(right)) - 0.75), word]).sort((a, b) => a[0] - b[0])[0]?.[1];
  const borrow = (right) => {
    const n = node(right);
    const roots = new Set(g.lineage(tree, tree.start));
    const scored = pool.filter((one) => one.at !== at && Math.floor(one.at / 3) !== Math.floor(at / 3) && (used.get(one.n.form) ?? 0) < 3 && isVerb(one.n) === isVerb(n)).map((one) => {
      const [a, b] = [one.n.keys[0], n.keys[0]];
      const alike = g.likeness(a, b) * Math.min(a.length, b.length) / Math.max(a.length, b.length);
      const first = a[0] === b[0] ? 0.12 : 0;
      const start = g.likeness(a, bare(tree.word)) * 0.25;
      const same = a.slice(0, 4) === b.slice(0, 4) || a.includes(b) || b.includes(a) ? 0.3 : 0;
      return [alike + first + start - same - (used.get(one.n.form) ?? 0) * 0.15 - Math.max(0, 4 - (one.n.freq ?? 4)) * 0.1, one.n.form];
    }).sort((x, y) => y[0] - x[0]);
    return scored.find(([, form]) => roots.size && free(form))?.[1];
  };
  // First a false friend for every question, as far as they go. The hardest question, which is the last one, may choose first.
  for (const one of [...open].reverse()) {
    for (const list of [friends, others]) {
      if (one.length > 1) break;
      const word = nearest(list, one[0]);
      if (!word) continue;
      list.splice(list.indexOf(word), 1);
      taken.add(bare(word));
      one.push(word);
    }
  }
  open.forEach((one, i) => {
    while (one.length < 3) {
      const own = i % 2 && one.length === 2 ? friends.shift() ?? others.shift() : null;
      const word = own ?? borrow(one[0]);
      if (!word) throw new Error(`${tree.word}: nothing to put beside ${one[0]}`);
      if (!own) used.set(word, (used.get(word) ?? 0) + 1);
      taken.add(bare(word));
      one.push(word);
    }
    made++;
  });
});
writeFileSync(path, `${head}export const QUESTIONS = \`\n${trees.map((t) => `${t.word}: ${lines.get(t.word).map((one) => one.join('/')).join(', ')}`).join('\n')}\n\`;\n`);
console.log(`${made} questions filled in, with ${used.size} of ${pool.length} words from other trees`);
