// Spelling mistakes: which answer did the player mean?
// The page asks only once a guess is no answer. It never takes a real word for a mistake: the common ones that look
// like an answer are in plain.js. The server gets the corrected word, so it needs none of this.

import { normalize, guessable } from './game.js';

/** Letters dropped, added, changed or swapped with the next one, between two words. Stops counting beyond `most`. */
export function edits(a, b, most) {
  if (Math.abs(a.length - b.length) > most) return Infinity;
  let [older, old, row] = [[], [], Array.from({ length: b.length + 1 }, (_, j) => j)];
  for (let i = 1; i <= a.length; i++) {
    [older, old, row] = [old, row, [i]];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(old[j] + 1, row[j - 1] + 1, old[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], older[j - 2] + 1);
    }
    if (Math.min(...row) > most) return Infinity;
  }
  return row[b.length] <= most ? row[b.length] : Infinity;
}

const indexes = new WeakMap(); // tree -> what can be meant on it

function indexOf(tree) {
  if (indexes.has(tree)) return indexes.get(tree);
  const { sounds } = tree.rules;
  const index = { starts: new Map(), sounds: new Map() };
  const file = (map, key, entry) => map.set(key, [...map.get(key) ?? [], entry]);
  const add = (key, form, common) => {
    if (key.length < 4) return;
    const entry = { key, form, common };
    for (const letter of new Set(key.slice(0, 2))) file(index.starts, letter, entry);
    if (sounds(key).length >= 3) file(index.sounds, sounds(key), entry);
  };
  add(normalize(tree.word), tree.word, 9);
  for (const n of tree.nodes) {
    if (guessable(tree, n) && !n.affix) n.keys.forEach((key, i) => add(key, i ? n.aliases[i - 1] : n.form, n.freq ?? 0));
  }
  // A slip in a tempting wrong answer should get that answer's own note.
  for (const d of tree.decoys) for (const key of d.keys) add(key, key, 0);
  indexes.set(tree, index);
  return index;
}

/**
 * The word this guess is a misspelling of, as { form, sure }, or null. One slip that could only be one word is `sure`.
 * Two slips in a long word, or a word that only sounds the same, is worth asking about.
 */
export function meant(tree, guess, plain = tree.rules.plain) {
  const key = normalize(guess);
  if (key.length < 4 || plain.has(key) || tree.others.has(key) || tree.foreign.has(key)) return null;
  const { starts, sounds } = indexOf(tree);
  const most = key.length >= 8 ? 2 : key.length >= 5 ? 1 : 0;
  const found = new Map(); // entry -> how far off
  if (most) for (const letter of new Set(key.slice(0, 2))) for (const entry of starts.get(letter) ?? []) {
    const off = edits(key, entry.key, most);
    if (off <= most) found.set(entry, off);
  }
  for (const entry of sounds.get(tree.rules.sounds(key)) ?? []) {
    const off = edits(key, entry.key, 3);
    if (off <= 3) found.set(entry, Math.min(2, off - 0.5)); // sounding the same makes it likelier
  }
  if (!found.size) return null;
  const ranked = [...found].sort(([a, x], [b, y]) => x - y || b.common - a.common);
  const [{ form }, off] = ranked[0];
  return { form, sure: key.length >= 5 && off <= 1 && new Set(ranked.filter(([, x]) => x <= 1).map(([e]) => e.form)).size === 1 };
}
