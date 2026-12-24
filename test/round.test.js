// A round: its places and leaves, the clues, the last chance, and what becomes of every guess.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as g from '../public/js/game.js';
import { judge } from '../public/js/judge.js';
import { lastChance } from '../public/js/chance.js';
import { EN, HE } from './editions.js';

const node = (tree, key) => tree.nodes.find((n) => g.nodeKey(n) === key);
const wrong = (n) => Array.from({ length: n }, (_, i) => `!wrong${i}`);
const total = (round) => round.accepted.reduce((sum, a) => sum + a.points, 0);

for (const { name, trees, rules, text: T } of [EN, HE]) {
  const each = (what, run) => test(`${name}: ${what}`, run);
  const words = (t) => g.answers(t).map((id) => t.nodes[id].form);

  each('at the fifth find every leaf left pays, and the round goes on', () => {
    for (const t of trees) {
      const start = g.replay(t, []);
      assert.deepEqual([start.phase, start.score, start.leaves], ['play', 0, g.LEAVES]);
      assert.ok(start.places >= 3 && start.places <= g.PLACES, t.word);
      const moves = words(t);
      const all = g.replay(t, moves);
      assert.ok(all.full && all.accepted.length >= all.places, `${t.word} has too few answers`);
      assert.equal(all.score, total(all) + g.LEAVES * g.LEAF_POINTS);
      // It pays once, for the leaves that are there at that moment. What's lost later takes nothing back.
      const filled = moves.slice(0, moves.indexOf(all.accepted[all.places - 1].guess) + 1);
      const before = g.replay(t, filled.slice(0, -1));
      assert.ok(!before.full && before.spared === 0 && before.phase === 'play', t.word);
      const round = g.replay(t, filled);
      assert.deepEqual([round.full, round.spared, round.score], [true, g.LEAVES * g.LEAF_POINTS, total(round) + g.LEAVES * g.LEAF_POINTS], t.word);
      if (!round.done) assert.equal(round.phase, 'play', t.word);
      assert.equal(g.replay(t, [...filled, '!wrong', '?']).score, round.score);
      if (all.accepted.length > all.places) assert.ok(all.score > round.score, t.word);
      const half = g.replay(t, [moves[0], ...wrong(2)]);
      assert.deepEqual([half.score, half.leaves, half.lost, half.phase], [half.accepted[0].points, g.LEAVES - 2, 2, 'play'], t.word);
    }
  });

  each('a round is over when every word there is has been found, and not before', () => {
    for (const t of trees) {
      const found = new Set();
      const moves = [];
      for (const n of t.nodes.filter((x) => g.guessable(t, x))) {
        const { type, targets } = g.check(t, found, n.form, g.replay(t, []).shown);
        if (type !== 'hit') continue;
        targets.forEach((id) => found.add(id));
        moves.push(n.form);
      }
      if (moves.length > 40) continue; // nobody gets there, and it would take a while
      const phases = moves.map((_, i) => g.replay(t, moves.slice(0, i + 1))).map(({ phase }) => phase);
      const end = phases.indexOf('over');
      assert.ok(end >= 0 && end >= g.placesOf(t) - 1, t.word);
      const left = moves.slice(end + 1).filter((word) => judge(t, g.replay(t, moves.slice(0, end + 1)), word, { trees }).type === 'hit');
      assert.deepEqual(left, [], t.word);
    }
  });

  each('what the root means is told once: on the drawing, or in words as long as the drawing has to keep it back', () => {
    let told = 0;
    for (const t of trees) {
      const start = g.replay(t, []);
      if (!g.rootRead(t, start.shown)) told++;
      assert.ok(g.rootRead(t, new Set(t.nodes.map((n) => n.id))), t.word);
      // Without the line about the root, no clue may start with a pronoun that has lost its noun.
      for (const { text } of t.clues) assert.doesNotMatch(T.ofRoot(text), /^(It|It’s|Its|ממנו|הוא) /, t.word);
    }
    assert.ok(told > 0 && told < trees.length / 3, `${told}`);
  });

  each('without a leaf there is one last chance, and it gives back one', () => {
    for (const t of trees) {
      const [right, other] = words(t);
      const gone = g.replay(t, wrong(g.LEAVES));
      assert.deepEqual([gone.phase, gone.leaves, gone.score], ['last', 0, 0]);
      assert.equal(g.replay(t, [...wrong(g.LEAVES), right]).score, 0, 'typing is over');
      const missed = g.replay(t, [...wrong(g.LEAVES), '=!wrong']);
      assert.deepEqual([missed.phase, missed.chance, missed.score], ['over', false, 0]);
      const taken = g.replay(t, [...wrong(g.LEAVES), `=${right}`]);
      assert.deepEqual([taken.phase, taken.chance, taken.leaves, taken.score], ['play', true, 1, g.LAST_POINTS]);
      assert.equal(g.replay(t, [...wrong(g.LEAVES), `=${right}`, '!wrong']).phase, 'over', 'there is no second one');
      assert.ok(g.replay(t, [...wrong(g.LEAVES), `=${right}`, other]).accepted.length >= 1);
      assert.equal(g.replay(t, [`=${right}`]).score, 0, 'nor one before the leaves are gone');
    }
  });

  each('what is said about where a find comes from gives no other answer away', () => {
    for (const t of trees) for (const n of t.nodes.filter((x) => g.guessable(t, x) && !x.card && x.parent >= 0)) {
      const { shown } = g.replay(t, [n.form]);
      const said = g.meaning(t, t.nodes[n.parent], shown);
      assert.ok(!said || !said.split(', ').some((part) => g.tells(t, shown, part)), `${t.word}: ${n.form}`);
    }
  });

  each('whoever reveals the words keeps what they found and their leaves, and the round is over', () => {
    for (const t of trees) {
      const [right] = words(t);
      const found = g.replay(t, [right, '!wrong']);
      const gone = g.replay(t, [right, '!wrong', '>', '!later', '?']); // nothing counts after it
      assert.deepEqual([gone.phase, gone.leaves, gone.score, gone.spared, gone.clues.length], ['over', found.leaves, found.score, 0, found.clues.length], t.word);
    }
  });

  each('a hidden gem grows a leaf back, but never one more than there were', () => {
    let gems = 0;
    for (const t of trees) for (const id of g.answers(t)) {
      const { form } = t.nodes[id];
      const points = g.pointsFor(t, g.alike(t, id));
      const [fresh, hurt] = [g.replay(t, [form]), g.replay(t, [...wrong(2), form])];
      assert.equal(fresh.leaves, g.LEAVES);
      if (g.tierOf(rules, points) === g.GEM) gems++;
      assert.equal(hurt.leaves, g.LEAVES - (g.tierOf(rules, points) === g.GEM ? 1 : 2), `${t.word}: ${form}`);
    }
    assert.ok(gems > trees.length / 2);
  });

  each('there is no clue at first, and every leaf that falls opens one, as long as there are any', () => {
    for (const t of trees) {
      let { clues: before, more: left } = g.replay(t, []);
      assert.equal(before.length, 0, t.word);
      for (let lost = 1; lost <= g.LEAVES; lost++) {
        const { clues, more } = g.replay(t, Array(lost).fill(lost % 2 ? '?' : '!wrong'));
        assert.equal(clues.length, before.length + (left ? 1 : 0), `${t.word}: leaf ${lost}`);
        left = more;
        assert.deepEqual(clues.slice(0, before.length).map((c) => c.word), before.map((c) => c.word), 'a clue that is open stays');
        before = clues;
      }
      assert.ok(before.length >= 4, `${t.word}: ${before.length} clues`);
      for (const clue of before) {
        assert.ok(clue.text || clue.gloss, `${t.word}: ${clue.word}`);
        assert.ok(clue.ids.every((id) => g.guessable(t, t.nodes[id])));
      }
      assert.equal(new Set(before.map((c) => c.id)).size, before.length, `${t.word}: two clues for one word`);
    }
  });

  each('a word on the drawing never has a gap in a card', () => {
    for (const t of trees) for (const id of g.answers(t)) {
      const { form, keys } = t.nodes[id];
      const { shown } = g.replay(t, [form]);
      const [as, and] = [form, rules.rtl && !form.includes('־') ? `ו${form}` : form];
      for (const word of [as, and]) {
        if (word === and && t.byKey.has(g.normalize(and)) && !keys.includes(g.normalize(and))) continue; // that's another word
        assert.ok(!g.veiled(t, shown, word, id).includes(null), `${t.word}: ${word}`);
      }
    }
  });

  each('no clue is about a word that has been found', () => {
    for (const t of trees) for (const word of words(t).slice(0, 4)) {
      const { found, clues } = g.replay(t, [word, ...Array(g.LEAVES - 1).fill('?')]);
      assert.ok(clues.length && clues.every(({ id }) => !found.has(id)), `${t.word}: ${word}`);
    }
  });

  const bare = (key) => key.replace(/[וי]/g, '');
  each('a card read during the round has a gap for each answer that is still to be found', () => {
    let gaps = 0;
    for (const t of trees) for (const id of g.answers(t)) {
      const n = t.nodes[id];
      const { shown } = g.replay(t, [n.form]);
      const legible = new Set([...shown].flatMap((x) => [t.nodes[x].form, t.nodes[x].said ?? '', ...t.nodes[x].keys]).map(g.normalize));
      const said = g.veiled(t, shown, n.card, n.id);
      gaps += said.filter((s) => s === null).length;
      assert.ok(said.filter((s) => s === null).length <= 3, `${t.word}: ${n.form} is full of gaps`);
      assert.ok(said.some((s) => s?.trim().length > 12), `${t.word}: nothing is left of ${n.form}`);
      for (const word of said.filter(Boolean).join(' ').split(/[^\p{L}\p{M}]+/u).filter(Boolean)) {
        if (g.check(t, shown, word).type !== 'hit') continue;
        // Only if it stands on the drawing: in another language, by itself or with the word beside it, or in another spelling.
        const bones = rules.loose ? rules.within(word).flatMap((part) => [g.normalize(part), ...rules.stems(g.normalize(part))]).map(bare) : [];
        assert.ok([...legible].some((l) => l.includes(g.normalize(word)) || bones.includes(bare(l))), `${t.word}: the card of ${n.form} gives away ${word}`);
      }
      assert.deepEqual(g.veiled(t, new Set(t.nodes.map((x) => x.id)), n.card), [n.card], `${t.word}: ${n.form}`);
    }
    assert.ok(gaps > trees.length, 'nothing was hidden at all');
  });

  each('the last chance is between three words, and only one is family', () => {
    for (const t of trees) {
      const round = g.replay(t, wrong(g.LEAVES));
      const { choices, right } = lastChance(t, round);
      assert.equal(new Set(choices.map(g.normalize)).size, 3, `${t.word}: ${choices}`);
      const hits = choices.filter((c) => g.check(t, new Set(), c).type === 'hit');
      assert.deepEqual(hits, [node(t, right).form], t.word);
      assert.ok(node(t, right).card, `${t.word}: ${right} has nothing to say`);
      // It isn't about a word that has been found, nor one that a clue is about.
      const later = g.replay(t, [hits[0], ...wrong(g.LEAVES)]);
      const other = later.phase === 'last' ? lastChance(t, later) : null;
      if (other) assert.ok(!later.shown.has(node(t, other.right).id), t.word);
      const told = new Set(round.clues.flatMap((c) => c.ids));
      const legible = new Set([...round.shown].flatMap((id) => [t.nodes[id].form, t.nodes[id].said ?? '']).map(g.normalize));
      if (g.answers(t).some((id) => !told.has(id) && !legible.has(g.normalize(t.nodes[id].form)))) assert.ok(!told.has(node(t, right).id), `${t.word}: ${right}`);
    }
    const [t] = trees;
    assert.equal(lastChance(t, { shown: new Set(t.nodes.map((n) => n.id)), wrong: [], clues: [] }), null, 'nothing is left to ask');
  });

  each('a false friend’s note makes sense when the round is over', () => {
    for (const t of trees) for (const d of t.decoys.filter((x) => x.friend)) {
      assert.ok(d.word && d.told, `${t.word}: ${d.keys[0]}`);
      assert.doesNotMatch(d.told, /\bno points?\b|\bguess|נקודות|\/\//, `${t.word}: ${d.word}`);
      assert.ok(d.note.startsWith(d.told), `${t.word}: ${d.word}`);
    }
  });

  each('only a word that isn’t family costs a leaf, and only once', () => {
    const say = (t, moves, word) => judge(t, g.replay(t, moves), word, { trees });
    trees.forEach((t, i) => {
      for (const word of words(t)) assert.ok(!say(t, [], word).costs, `${t.word}: ${word}`);
      for (const d of t.decoys.filter((x) => !x.mean)) {
        const { type, costs, note } = say(t, [], d.word);
        assert.ok(type === 'decoy' && costs && note === d.note, `${t.word}: ${d.word} ${type}`);
        const again = say(t, [`!${d.word}`], d.word);
        assert.ok(['again', 'fits'].includes(again.type) && !again.costs, `${t.word}: ${d.word}`);
      }
      // A word from another tree is known, and so is its root, if that's another one.
      const far = trees[(i + 7) % trees.length];
      for (const word of words(far).slice(0, 6)) {
        const result = say(t, [], word);
        assert.notEqual(result.type, 'unknown', `${t.word}: ${word}`);
        if (result.type === 'miss' && result.root) assert.ok(result.costs && trees.some((x) => x.nodes[g.lineage(x, x.start).at(-1)] === result.root || x.nodes.includes(result.root)));
      }
      for (const word of ['', '  ', t.word]) assert.ok(!say(t, [], word).costs);
    });
  });
}

for (const { name, trees } of [EN, HE]) {
  test(`${name}: another word that fits an open clue costs nothing`, () => {
    let count = 0;
    for (const t of trees) for (const { others, answer } of t.clues) for (const word of others) {
      count++;
      const round = g.replay(t, []);
      const say = (clues) => judge(t, { ...round, clues }, word, { trees });
      assert.equal(say([{ others }]).type, 'fits', `${t.word}: ${word} for ${answer}`);
      assert.ok(!say([{ others }]).costs);
      assert.notEqual(say([]).type, 'fits');
    }
    assert.ok(count > 100);
  });
}

test('a word that fits a clue is free only while the clue is open', () => {
  const t = EN.tree('zodiac');
  const moves = ['?', '?', '?', '?', '?'];
  const open = moves.findIndex((_, i) => g.replay(t, moves.slice(0, i + 1)).clues.some(({ others }) => others?.includes('mercury'))) + 1;
  assert.ok(open > 0);
  const say = (n) => judge(t, g.replay(t, moves.slice(0, n)), 'mercury', { trees: EN.trees });
  assert.equal(say(open).type, 'fits');
  assert.equal(say(open - 1).costs, true);
});

test('what a guess costs, by example', () => {
  const en = (word, guess, moves = []) => judge(EN.tree(word), g.replay(EN.tree(word), moves), guess, { trees: EN.trees });
  const he = (word, guess, moves = []) => judge(HE.tree(word), g.replay(HE.tree(word), moves), guess, { trees: HE.trees });
  assert.equal(en('vegan', 'banana').costs, true);
  assert.equal(en('vegan', 'bananas', ['!banana']).type, 'again', 'its plural is no new guess');
  assert.equal(en('vegan', 'xyzzyq').type, 'unknown');
  assert.equal(en('vegan', 'a green salad').type, 'phrase');
  assert.equal(en('vegan', 'vegtable').text, 'vegetable');
  assert.deepEqual([en('vegan', 'survelance').type, en('vegan', 'survelance').meant], ['offer', 'surveillance']);
  assert.equal(en('nirvana', 'windmill').type, 'hit');
  assert.equal(en('onion', 'uniform').type, 'affix');
  assert.equal(he('מכחול', 'בננה').costs, true);
  assert.equal(he('מכחול', 'קשקשתא').type, 'unknown');
  for (const [judged, word, guess] of [[en, 'vegan', 'xyzzyq'], [en, 'vegan', 'a green salad'], [en, 'onion', 'uniform'], [he, 'מכחול', 'קשקשתא']]) assert.ok(!judged(word, guess).costs, guess);
});
