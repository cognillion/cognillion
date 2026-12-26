// What becomes of a guess in the bonus, and what can be said about a wrong answer to a question. game.js says whether it's an answer. This says what a wrong one costs, and what can be said about
// it. A leaf is only lost for a real word that isn't family: never for a slip, a word that can't be placed, or a repeat.

import { check, normalize, lineage, guessable } from './game.js';
import { meant } from './spelling.js';

/**
 * Judge what the player typed in a round, which is what replay() gives. The answer is what check() says, and one of these:
 *   offer    nearly a word on the tree: ask whether `meant` is the one
 *   again    a wrong guess they have made before
 *   phrase   more than one word
 *   fits     it fits an open clue as well as the answer does, as mercury does for quicksilver
 *   maybe    it may well be family, but it isn't on the tree
 *   unknown  no word that we know
 * `costs` is true for a guess that takes a leaf, and `from` is where such a word comes from: see source(). `text` is the word that counts, and `typed` what was typed, if that differs.
 * `trees` are the trees of the edition, or those of them that have this word.
 */
export function judge(tree, round, input, { trees = [tree] } = {}) {
  const text = input.trim();
  const look = (word) => ({ ...check(tree, round.found, word, round.shown), text: word });
  let result = look(text);
  if (result.type === 'miss') {
    const slip = meant(tree, text);
    const right = slip && { ...look(slip.form), typed: text };
    if (right?.type === 'hit' && !slip.sure) return { type: 'offer', text, meant: slip.form };
    if (right) result = right.type === 'decoy' ? { ...right, text } : right;
  }
  if (result.type !== 'miss' && result.type !== 'decoy') return result;

  const key = normalize(text);
  const forms = (word) => [word, ...tree.rules.stems(word)];
  if (round.clues.some(({ others = [] }) => others.some((word) => forms(normalize(word)).includes(key) || forms(key).includes(normalize(word))))) return { type: 'fits', text, note: result.note };
  if (round.wrong.some((w) => forms(normalize(w)).includes(key) || forms(key).includes(normalize(w)))) return { ...result, type: 'again' };
  if (result.type === 'decoy') return { ...result, costs: true };
  if (/\s/.test(text)) return { type: 'phrase', text };
  const home = elsewhere(tree, trees, forms(key));
  const listed = tree.others.has(key); // looked into, and not family
  if (!listed && (home.some((h) => h.root.form === rootOf(tree, tree.start).form) || mayBelong(tree, key))) return { type: 'maybe', text };
  if (!home.length && !listed && !forms(key).some((word) => tree.rules.knows(word)) && !tree.rules.plain.has(key)) return { type: 'unknown', text };
  const roots = new Set(home.map((h) => h.root.form));
  return { ...result, costs: true, from: roots.size === 1 ? source(home[0]) : null };
}

/** What the word list says about this word, if it's a false friend of the puzzle word, or ''. */
export const noteOn = (tree, word) => tree.decoys.find((d) => d.keys.includes(normalize(word)))?.told ?? '';

/** Where a wrong answer to a question comes from, or null if there's a note on it already or nobody knows. */
export function whence(tree, word, trees) {
  const key = normalize(word);
  const [home] = noteOn(tree, word) ? [] : elsewhere(tree, trees, [key, ...tree.rules.stems(key)]);
  if (!home) return null;
  const { form, said, lang, gloss } = source(home);
  return { form, said, lang, gloss };
}

/** The oldest word it comes from that somebody wrote down, since "Latin tangere" says more than a form that linguists worked out. In Hebrew it's the root. */
function source({ tree, node, root }) {
  if (tree.rules.languages.get(root.lang).root) return root;
  const old = lineage(tree, node.id).map((id) => tree.nodes[id]).filter((n) => n.lang !== tree.rules.language && !n.reconstructed && n.gloss);
  return old.at(-1) ?? root;
}

const rootOf = (tree, id) => tree.nodes[lineage(tree, id).at(-1)];

/** Where a word is on the other trees, going by those that were looked into by hand: a list of { tree, node, root }. */
function elsewhere(tree, trees, keys) {
  for (const key of keys) {
    const at = trees.filter((t) => t.word !== tree.word).flatMap((t) => (t.byKey.get(key) ?? []).map((id) => t.nodes[id]).filter((n) => !n.extra && !n.affix)
      .map((node) => ({ tree: t, node, root: rootOf(t, node.id) })));
    if (at.length) return at;
  }
  return [];
}

/** Does it look like a word from this family that isn't on the tree? The edition knows how its words are put together. */
function mayBelong(tree, key) {
  const roots = tree.nodes.filter((n) => tree.rules.languages.get(n.lang).root).map((n) => n.form);
  const answer = (word) => (tree.byKey.get(word) ?? []).some((id) => id === tree.start || guessable(tree, tree.nodes[id]));
  return tree.rules.akin(key, { answer, roots });
}
