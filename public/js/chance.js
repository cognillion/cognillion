// The last chance. A player who has lost every leaf may still choose between three words, one of which is family. If they
// choose right, a leaf grows back and the round goes on. The right one is the most surprising word they haven't found, and
// the other two are false friends of the puzzle word (the "!!" lines in words.js).

import { answers, alike, surprise, nodeKey, normalize } from './game.js';

const CHOICES = 3;

const shuffled = (list, random) => list.map((v) => [random(), v]).sort((a, b) => a[0] - b[0]).map(([, v]) => v);

/** The three words, as { choices, right }. `round` is what replay() gives. Null if there's nothing left to choose from. */
export function lastChance(tree, { shown, wrong, clues }, random = Math.random) {
  const missed = answers(tree).filter((id) => !alike(tree, id).some((same) => shown.has(same)));
  // Latin genius on the drawing would give away English genius, and so might a clue. Such a word only if there's no other.
  const legible = new Set([...shown].flatMap((id) => [tree.nodes[id].form, tree.nodes[id].said ?? '']).map(normalize));
  const given = (id) => Number(legible.has(normalize(tree.nodes[id].form))) * 2 + Number(clues.some((clue) => clue.ids.includes(id)));
  const [right] = missed.sort((a, b) => given(a) - given(b) || surprise(tree, b) - surprise(tree, a));
  const tried = new Set(wrong.map(normalize));
  const friends = shuffled(tree.decoys.filter((d) => d.friend && !d.mean), random).sort((a, b) => a.keys.some((k) => tried.has(k)) - b.keys.some((k) => tried.has(k)));
  if (right === undefined || friends.length < CHOICES - 1) return null;
  const { form } = tree.nodes[right];
  return { choices: shuffled([form, ...friends.slice(0, CHOICES - 1).map((d) => d.word)], random), right: nodeKey(tree.nodes[right]) };
}
