// What stands on the tree once a round is over: see public/js/prune.js.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as g from '../public/js/game.js';
import { cousins, invite, makeRoom, standing, stepBack } from '../public/js/prune.js';
import { EN, HE } from './editions.js';

const upTo = (tree, most) => (ids) => [...ids].filter((id) => id !== tree.start && tree.nodes[id].lang === tree.rules.language).length <= most;

for (const { name, trees } of [EN, HE]) {
  test(`${name}: every word with a card is in the list or above one that is`, () => {
    for (const t of trees) {
      const listed = standing(t, [...g.answers(t), ...cousins(t)]);
      for (const id of g.whole(t)) assert.ok(listed.has(id), `${t.word}: ${t.nodes[id].form}`);
    }
  });

  test(`${name}: finds stay, guests fill the tree and no more`, () => {
    for (const t of trees) {
      const finds = g.answers(t).slice(0, 3);
      const guests = invite(t, finds, upTo(t, 6));
      const there = standing(t, [...finds, ...guests]);
      assert.ok(finds.every((id) => there.has(id)), t.word);
      assert.ok(upTo(t, 6)(there) || !guests.length, t.word);
      assert.equal(new Set([...finds, ...guests]).size, finds.length + guests.length, t.word);
    }
  });

  test(`${name}: going through the whole list, each word comes, few go, and the last one looked at is still there`, () => {
    for (const t of trees) {
      const finds = g.answers(t).slice(0, 2);
      const chosen = new Set();
      let guests = invite(t, finds, upTo(t, 6));
      let before = null;
      for (const id of g.answers(t)) {
        if (standing(t, [...finds, ...guests]).has(id)) continue;
        const gone = makeRoom(t, { finds, guests, chosen, id, fits: upTo(t, 6), moved: () => 0 });
        assert.ok(gone.length <= 3 && gone.every((one) => guests.includes(one)), t.word);
        guests = [...guests.filter((one) => !gone.includes(one)), id];
        chosen.add(id);
        const there = standing(t, [...finds, ...guests]);
        assert.ok(there.has(id) && finds.every((one) => there.has(one)), t.word);
        if (before !== null) assert.ok(there.has(before) || !upTo(t, 6)(standing(t, [...finds, before, id])), `${t.word}: ${t.nodes[before].form} went too soon`);
        before = id;
      }
    }
  });
}

test('of the finds, the commonest step back first, and only if there is need', () => {
  const t = EN.tree('king');
  const finds = g.answers(t);
  assert.deepEqual(stepBack(t, finds, [], () => true), finds);
  const best = [...finds].sort((a, b) => g.pointsFor(t, [b]) - g.pointsFor(t, [a]));
  assert.deepEqual(new Set(stepBack(t, finds, [], upTo(t, 4))).has(best[0]), true);
  assert.ok(stepBack(t, finds, [best.at(-1)], () => false).includes(best.at(-1)));
});
