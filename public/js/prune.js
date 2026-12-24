// Which words stand on the tree once a round is over. All of them are in the list beside it, but the tree only holds as many as
// can be read in comfort: the player's own finds, and the rarest and most surprising of the others, who are its guests.
// Whoever is chosen from the list grows on the tree, and if that makes it too large, other guests give up their place.
// What is comfortable is for the drawing to say (view.js); this only weighs one word against another.

import { alike, answers, carded, lineage, pointsFor, spine, surprise, tierOf } from './game.js';
import { agesOf } from './ages.js';

const RARE = 0.4; // what a step of rarity is worth, next to a surprise, which is worth 1 at most
const BRANCH = 0.5; // a word on a side of the family that isn't there yet makes a fuller tree,
const AGE = 0.2; // and so does one from another age
const STEP = 0.1; // but every other word that it needs above it takes up room
const CHOSEN = 2; // the word the player looked at last is worth this much more than one they never asked for
const STILL = 5; // how bad it is if everything else has to move, next to all that
const PAIRS = 60; // how many ways to make room are looked at
const AT_ONCE = 3; // no more than this many go for one that comes, or the tree would be another one

/** Everything that has to be on the tree so that these words can be. */
export const standing = (tree, words) => new Set([...spine(tree), ...[...words].flatMap((id) => lineage(tree, id))]);

/** The words with a card that can't be guessed and that no answer came from: cousins in other languages, for the most part. */
export function cousins(tree) {
  const there = standing(tree, answers(tree));
  return carded(tree).filter((id) => !there.has(id));
}

/** How much a word adds to a tree on which there are these already. */
export function worth(tree, id, there) {
  const { nodes, rules } = tree;
  const ages = agesOf(tree);
  const line = lineage(tree, id);
  const fresh = line.filter((one) => !there.has(one));
  const same = new Set([...there].map((one) => ages[one]));
  const side = line.at(-2) ?? id; // the first word under the root
  return (nodes[id].lang === rules.language ? RARE * tierOf(rules, pointsFor(tree, alike(tree, id))) + surprise(tree, id) : 0)
    + (there.has(side) ? 0 : BRANCH) + (same.has(ages[id]) ? 0 : AGE) - STEP * fresh.length;
}

/** The guests to begin with, one after the other, each the best there is for the tree as it is by then. `fits(ids)`: is there room? */
export function invite(tree, finds, fits) {
  const guests = [];
  let left = answers(tree).filter((id) => !finds.includes(id));
  while (left.length) {
    const there = standing(tree, [...finds, ...guests]);
    left = left.filter((id) => !there.has(id)).map((id) => [id, worth(tree, id, there)]).sort((a, b) => b[1] - a[1]).map(([id]) => id);
    const next = left.find((id) => fits(standing(tree, [...finds, ...guests, id])));
    if (next === undefined) break;
    guests.push(next);
    left = left.slice(left.indexOf(next) + 1); // there was no room for the ones before it, and there won't be later
  }
  return guests;
}

/**
 * Which guests go, so that there's room for `id`. `guests` has them in the order in which they came or were last looked at, and
 * `chosen` those that the player has asked for. As few as possible go, those first that nobody has looked at, then whoever has
 * been there longest, the commonest first. Among those that are much alike, it's the one without which the others can stay where
 * they are: `moved(ids)` is how far they would have to go, from 0 to 1. The word before this one only goes if nothing else helps.
 * If nothing does, two of the others go, or that one if it's alone, and the drawing shows less of the words in between.
 */
export function makeRoom(tree, { finds, guests, chosen, id, fits, moved }) {
  const without = (gone) => standing(tree, [...finds, ...guests.filter((one) => !gone.includes(one)), id]);
  if (fits(without([]))) return [];
  const upon = standing(tree, [id]);
  const all = guests.filter((one) => !upon.has(one));
  const cost = new Map(all.map((one) => [one, (chosen.has(one) ? CHOSEN * (1 + guests.indexOf(one) / guests.length) : 0) + 0.25 * worth(tree, one, new Set())]));
  const total = (gone) => gone.reduce((sum, one) => sum + cost.get(one), 0);
  const latest = all.findLast((one) => chosen.has(one));
  const others = all.filter((one) => one !== latest);
  for (const some of latest === undefined ? [all] : [others, all]) {
    let sets = some.map((one) => [one]);
    for (let size = 1; size <= Math.min(AT_ONCE, some.length); size++) {
      const good = sets.sort((a, b) => total(a) - total(b)).slice(0, PAIRS).filter((gone) => fits(without(gone)));
      if (good.length) return good.map((gone) => [gone, total(gone) + STILL * moved(without(gone))]).sort((a, b) => a[1] - b[1])[0][0];
      sets = sets.flatMap((gone) => some.slice(some.indexOf(gone.at(-1)) + 1).map((one) => [...gone, one]));
    }
  }
  return others.length ? others.sort((a, b) => cost.get(a) - cost.get(b)).slice(0, 2) : all;
}

/** Which of the finds step back if there are so many that they can't be read: the commonest, but never one that's in `stay`. */
export function stepBack(tree, finds, stay, reads) {
  const rest = [...finds].filter((id) => !stay.includes(id)).sort((a, b) => pointsFor(tree, [a]) - pointsFor(tree, [b]));
  let here = [...finds];
  for (const id of rest) {
    if (reads(standing(tree, here))) break;
    here = here.filter((one) => one !== id);
  }
  return here;
}
