// A round: its questions and leaves, the bonus with its clues, and what becomes of every guess.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as g from '../public/js/game.js';
import { judge, noteOn, whence } from '../public/js/judge.js';
import { EN, HE } from './editions.js';

const wrong = (n) => Array.from({ length: n }, (_, i) => `!wrong${i}`);
const total = (round) => round.accepted.reduce((sum, a) => sum + a.points, 0);
/** Every question answered at once, which is how to get to the bonus. */
const picks = (t) => g.questionsFor(t).map(({ form }) => `=${form}`);
/** An answer that no question gives away, for the bonus. */
const left = (t) => { const { found } = g.replay(t, picks(t)); return g.answers(t).filter((id) => !g.alike(t, id).some((x) => found.has(x))).map((id) => t.nodes[id].form); };

for (const { name, trees, rules, text: T } of [EN, HE]) {
  const each = (what, run) => test(`${name}: ${what}`, run);
  const words = (t) => g.answers(t).map((id) => t.nodes[id].form);

  each('a round asks a few questions, and then there is the bonus, which ends it', () => {
    for (const t of trees) {
      const start = g.replay(t, []);
      assert.deepEqual([start.phase, start.score, start.leaves, start.question, start.clues.length], ['ask', 0, g.LEAVES, 0, 0]);
      assert.ok(start.places >= 3 && start.places <= 5, `${t.word}: ${start.places}`);
      const asked = g.replay(t, picks(t));
      assert.deepEqual([asked.phase, asked.score, asked.leaves], ['play', start.places * g.PICK_POINTS[0], g.LEAVES], t.word);
      assert.equal(asked.accepted.length, start.places, t.word);
      const [word] = left(t);
      assert.ok(word, `${t.word}: nothing is left for the bonus`);
      const over = g.replay(t, [...picks(t), word]);
      assert.deepEqual([over.phase, over.spared, over.score], ['over', g.LEAVES * g.LEAF_POINTS, total(over) + g.LEAVES * g.LEAF_POINTS], t.word);
      assert.equal(over.bonus, over.accepted.at(-1));
      assert.equal(over.bonus.points, g.BONUS * g.pointsFor(t, over.bonus.targets), t.word);
      assert.ok(over.bonus.points > g.PICK_POINTS[0], `${t.word}: the bonus has to be worth the trouble`);
      assert.equal(g.replay(t, [...picks(t), word, '!wrong', '?', '>']).score, over.score, 'nothing counts after it');
    }
  });

  each('a wrong answer costs a leaf and some of the points, but never the round', () => {
    for (const t of trees) {
      const [{ form, wrong: [a, b] }] = g.questionsFor(t);
      const one = g.replay(t, [`=!${a}`]);
      assert.deepEqual([one.phase, one.question, one.leaves, one.tried, one.wrong, one.clues.length], ['ask', 0, g.LEAVES - 1, [a], [a], 0], t.word);
      assert.equal(g.replay(t, [`=!${a}`, `=!${a}`]).leaves, g.LEAVES - 1, 'only once');
      assert.equal(g.replay(t, [`=!${a}`, `=${form}`]).score, g.PICK_POINTS[1]);
      const two = g.replay(t, [`=!${a}`, `=!${b}`, `=${form}`]);
      assert.deepEqual([two.score, two.leaves, two.question, two.tried], [g.PICK_POINTS[2], g.LEAVES - 2, 1, []]);
      // Whoever gets everything wrong still has a try at the bonus.
      const worst = g.replay(t, g.questionsFor(t).flatMap((q) => [...q.wrong.map((w) => `=!${w}`), `=${q.form}`]));
      assert.deepEqual([worst.phase, worst.leaves, worst.clues.length], ['play', 1, 1], t.word);
      // What isn't an answer to the question doesn't count, nor does typing.
      for (const move of ['=!nonsense', '=nonsense', form, '!wrong', '?', '>']) assert.deepEqual(g.replay(t, [move]), g.replay(t, []), move);
    }
  });

  each('a quick answer earns more, a slow one loses nothing, and after a wrong one the time is of no account', () => {
    const [full, slow] = [g.PICK_POINTS[0] + g.SPEED_POINTS, g.PICK_POINTS[0]];
    assert.deepEqual([0, g.GRACE, g.GRACE + 1, g.GRACE + g.SPEED_POINTS - 1, g.GRACE + g.SPEED_POINTS, 9999].map((s) => g.pickPoints(0, s)), [full, full, full - 1, slow + 1, slow, slow]);
    for (const t of trees) {
      const [{ form, wrong: [a, b] }] = g.questionsFor(t);
      const score = (...moves) => g.replay(t, moves).score;
      assert.deepEqual([score(`=${form}@0`), score(`=${form}@12`), score(`=${form}@9999`), score(`=${form}`)], [full, full - 12 + g.GRACE, slow, slow], t.word);
      assert.equal(score(`=!${a}`, `=${form}@0`), g.PICK_POINTS[1], t.word);
      assert.equal(score(`=!${a}`, `=!${b}`, `=${form}@0`), g.PICK_POINTS[2], t.word);
      for (const odd of ['@', '@-5', '@1.5', '@x', '@99999']) assert.ok(score(`=${form}${odd}`) <= slow, `${t.word}: ${odd}`);
      assert.deepEqual([...g.replay(t, [`=${form}@3`]).found], [...g.replay(t, [`=${form}`]).found]);
    }
  });

  each('the questions: one of three is family, each word is asked about once, and there is something to say about all of them', () => {
    const inside = (a, b) => a.length > 2 && b.includes(a);
    let same = 0;
    for (const t of trees) {
      const questions = g.questionsFor(t);
      const right = questions.map(({ form }) => g.normalize(form));
      const all = questions.flatMap(({ choices }) => choices).map(g.normalize);
      assert.equal(new Set(all).size, all.length, `${t.word}: ${all}`);
      assert.ok(!all.includes(g.normalize(t.word)), t.word);
      for (const { form, id, ids, wrong: others, choices } of questions) {
        assert.deepEqual([...choices].sort(), [form, ...others].sort());
        assert.equal(choices.length, 3, `${t.word}: ${form}`);
        assert.ok(t.nodes[id].card && ids.includes(id), `${t.word}: ${form} has nothing to say`);
        if (choices.every((word) => inside(g.normalize(t.word).slice(0, 4), g.normalize(word)))) same++;
        for (const word of others) {
          assert.ok(!['hit', 'near', 'affix'].includes(g.check(t, new Set(), word).type), `${t.word}: ${word} is family`);
          assert.ok(noteOn(t, word) || whence(t, word, trees), `${t.word}: nothing is known about ${word}`);
        }
      }
      // The first clue is about a word that is still to be found.
      const { clues, found } = g.replay(t, picks(t));
      assert.ok(clues.length === 1 && !found.has(clues[0].id), t.word);
      assert.ok(right.length >= 3);
    }
    // The right one doesn't always stand in the same place.
    const at = [0, 0, 0];
    for (const t of trees) for (const { form, choices } of g.questionsFor(t)) at[choices.indexOf(form)]++;
    assert.ok(Math.min(...at) > 0.8 * (at[0] + at[1] + at[2]) / 3, `${at}`);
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

  each('what is said about where a find comes from gives no other answer away', () => {
    for (const t of trees) for (const n of t.nodes.filter((x) => g.guessable(t, x) && !x.card && x.parent >= 0)) {
      const { shown } = g.remember(t, [n.form]);
      const said = g.meaning(t, t.nodes[n.parent], shown);
      assert.ok(!said || !said.split(', ').some((part) => g.tells(t, shown, part)), `${t.word}: ${n.form}`);
    }
  });

  each('whoever has had enough keeps their points and their leaves, and the round is over', () => {
    for (const t of trees) {
      const before = g.replay(t, [...picks(t), '!wrong']);
      const gone = g.replay(t, [...picks(t), '!wrong', '>', '!later', '?', left(t)[0]]);
      assert.deepEqual([gone.phase, gone.leaves, gone.score, gone.bonus, gone.clues.length], ['over', before.leaves, before.score + before.leaves * g.LEAF_POINTS, null, before.clues.length], t.word);
    }
  });

  each('the bonus starts with a clue, and every leaf that falls opens another, as long as there are any', () => {
    for (const t of trees) {
      let { clues: before, more } = g.replay(t, picks(t));
      assert.equal(before.length, 1, t.word);
      for (let lost = 1; lost <= g.LEAVES; lost++) {
        const now = g.replay(t, [...picks(t), ...Array(lost).fill(lost % 2 ? '?' : '!wrong')]);
        assert.equal(now.phase, lost === g.LEAVES ? 'over' : 'play');
        assert.equal(now.clues.length, before.length + (more && lost < g.LEAVES ? 1 : 0), `${t.word}: leaf ${lost}`);
        assert.deepEqual(now.clues.slice(0, before.length).map((c) => c.word), before.map((c) => c.word), 'a clue that is open stays');
        ({ clues: before, more } = now);
      }
      assert.ok(before.length >= 2, `${t.word}: ${before.length} clues`);
      const { found } = g.replay(t, picks(t));
      for (const clue of before) {
        assert.ok(clue.text || clue.gloss || clue.letters.long > 1, `${t.word}: ${clue.word}`);
        assert.ok(clue.ids.every((id) => g.guessable(t, t.nodes[id])));
        assert.ok(!found.has(clue.id), `${t.word}: the clue for ${clue.word}, which is there already`);
      }
      const words = before.filter((c) => !c.letters);
      assert.equal(new Set(words.map((c) => c.id)).size, words.length, `${t.word}: two clues for one word`);
    }
  });

  each('a game from before there were questions is just the words that were found', () => {
    for (const t of trees) {
      const [a, b] = g.answers(t).map((id) => t.nodes[id].form);
      const moves = [a, '!wrong', '?', `=${b}`, '=!wrong', '>'];
      assert.ok(g.isOld(moves) && !g.isOld(picks(t)) && !g.isOld([]));
      const old = g.outcome(t, moves);
      assert.deepEqual([old.phase, old.spared, old.leaves, old.wrong.length, old.score], ['over', 0, 0, 0, total(old)], t.word);
      assert.deepEqual(new Set(old.accepted.map(({ guess }) => guess)), new Set(old.accepted.length > 1 ? [a, b] : [a]), t.word);
      assert.deepEqual(g.outcome(t, picks(t)), g.replay(t, picks(t)));
    }
  });

  each('a word on the drawing never has a gap in a card', () => {
    for (const t of trees) for (const id of g.answers(t)) {
      const { form, keys } = t.nodes[id];
      const { shown } = g.remember(t, [form]);
      const [as, and] = [form, rules.rtl && !form.includes('־') ? `ו${form}` : form];
      for (const word of [as, and]) {
        if (word === and && t.byKey.has(g.normalize(and)) && !keys.includes(g.normalize(and))) continue; // that's another word
        assert.ok(!g.veiled(t, shown, word, id).includes(null), `${t.word}: ${word}`);
      }
    }
  });

  const bare = (key) => key.replace(/[וי]/g, '');
  each('a card read during the round has a gap for each answer that is still to be found', () => {
    let gaps = 0;
    for (const t of trees) for (const id of g.answers(t)) {
      const n = t.nodes[id];
      const { shown } = g.remember(t, [n.form]);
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

  each('a word that a card keeps back can be uncovered for some points, and typed in the bonus, where it isn’t tripled', () => {
    let [used, soon] = [0, 0];
    for (const t of trees) {
      const moves = [];
      for (const { id, form } of g.questionsFor(t)) {
        moves.push(`=${form}`);
        const before = g.replay(t, moves);
        assert.deepEqual(g.cardOf(t, before, id).map((p) => (typeof p === 'string' ? p : null)), g.veiled(t, before.shown, t.nodes[id].card, id));
        for (const piece of g.cardOf(t, before, id).filter((p) => typeof p !== 'string')) {
          const after = g.replay(t, [...moves, `?${piece.word}`]);
          if (piece.soon) { soon++; assert.deepEqual(after, before, `${t.word}: ${piece.word}`); continue; }
          assert.deepEqual([before.score - after.score, after.leaves, after.question], [g.REVEAL_POINTS, before.leaves, before.question], `${t.word}: ${piece.word}`);
          assert.ok(g.cardOf(t, after, id).some((p) => p.given && p.text === piece.text), `${t.word}: ${piece.word}`);
          assert.deepEqual(g.replay(t, [...moves, `?${piece.word}`, `?${piece.word}`]), after, 'paid for once');
          const rest = g.questionsFor(t).slice(before.question).map((q) => `=${q.form}`);
          const bonus = g.replay(t, [...moves, `?${piece.word}`, ...rest]);
          assert.ok(!bonus.clues.some((c) => c.id !== undefined && bonus.given.has(c.id)) || !rest.length, `${t.word}: a clue for a word they have`);
          for (const word of [piece.word, ...after.given.values()]) assert.equal(judge(t, bonus, word, { trees }).type, 'hit', `${t.word}: ${word}`);
          const over = g.replay(t, [...moves, `?${piece.word}`, ...rest, piece.word]);
          assert.deepEqual([over.phase, over.bonus.given, over.bonus.points], ['over', true, g.pointsFor(t, over.bonus.targets)], `${t.word}: ${piece.word}`);
          used++;
        }
      }
      assert.deepEqual(g.replay(t, ['?anything', `?${words(t)[0]}`]), g.replay(t, []), 'nothing to uncover before there is a card');
    }
    assert.ok(used > trees.length / 3 && soon);
  });

  each('hard mode: nothing is asked, and the round is over when every place is filled', () => {
    for (const t of trees) {
      const start = g.replay(t, ['#']);
      assert.deepEqual([start.phase, start.hard, start.score, start.leaves, start.clues.length], ['play', true, 0, g.LEAVES, 0], t.word);
      assert.ok(start.places >= 3 && start.places <= g.FINDS, `${t.word}: ${start.places}`);
      assert.ok(!g.isOld(['#']) && g.isHard(['#']) && !g.isHard([]) && !g.isHard(picks(t)));
      const moves = ['#'];
      let now = start;
      for (const id of [...g.answers(t), ...t.nodes.filter((n) => g.guessable(t, n)).map((n) => n.id)]) {
        const next = g.replay(t, [...moves, t.nodes[id].form]);
        if (next.accepted.length === now.accepted.length) continue;
        moves.push(t.nodes[id].form);
        now = next;
        assert.equal(now.accepted.at(-1).points, g.pointsFor(t, now.accepted.at(-1).targets), 'worth what it is worth once');
        if (now.phase === 'over') break;
        assert.deepEqual([now.spared, now.score], [0, total(now)]);
      }
      assert.deepEqual([now.phase, now.full, now.accepted.length], ['over', true, now.places], `${t.word}: there aren’t enough words to find`);
      assert.equal(now.score, total(now) + g.LEAVES * g.LEAF_POINTS, t.word);
      assert.equal(g.replay(t, [...moves, '!wrong', '?', '>']).score, now.score, 'nothing counts after it');
      assert.deepEqual(g.outcome(t, moves), now);
    }
  });

  each('hard mode: a leaf buys a clue, the last one ends the round, and giving up pays nothing for the leaves', () => {
    for (const t of trees) {
      const [word] = words(t);
      const one = g.replay(t, ['#', '!wrong']);
      assert.deepEqual([one.phase, one.leaves, one.clues.length, one.wrong], ['play', g.LEAVES - 1, 1, ['wrong']], t.word);
      assert.deepEqual(g.replay(t, ['#', '?']).clues, one.clues, t.word);
      const lost = g.replay(t, ['#', word, ...wrong(g.LEAVES), '!later']);
      assert.deepEqual([lost.phase, lost.leaves, lost.full, lost.wrong.length, lost.score], ['over', 0, false, g.LEAVES, total(lost)], t.word);
      const gone = g.replay(t, ['#', word, '>', words(t)[1]]);
      assert.deepEqual([gone.phase, gone.accepted.length, gone.score], ['over', 1, total(gone)], t.word);
      // Neither the answers to questions nor the words on a card can be had there.
      const hidden = g.questionsFor(t)[0].form;
      for (const move of [`=${hidden}`, `=!${g.questionsFor(t)[0].wrong[0]}`, `?${hidden}`, '#']) assert.deepEqual(g.replay(t, ['#', move]), g.replay(t, ['#']), move);
      assert.ok(g.cardOf(t, g.replay(t, ['#', word]), g.replay(t, ['#', word]).accepted[0].id).every((p) => typeof p === 'string' || (!p.soon && !p.given)));
    }
  });

  each('a false friend’s note makes sense when the round is over', () => {
    for (const t of trees) for (const d of t.decoys.filter((x) => x.friend)) {
      assert.ok(d.word && d.told, `${t.word}: ${d.keys[0]}`);
      assert.doesNotMatch(d.told, /\bno points?\b|\bguess|נקודות|\/\//, `${t.word}: ${d.word}`);
      assert.ok(d.note.startsWith(d.told), `${t.word}: ${d.word}`);
    }
  });

  each('only a word that isn’t family costs a leaf, and only once', () => {
    const say = (t, moves, word) => judge(t, { ...g.replay(t, []), wrong: moves.map((move) => move.slice(1)) }, word, { trees });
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
        if (result.type === 'miss' && result.from) assert.ok(result.costs && trees.some((x) => x.nodes.includes(result.from)));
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
  const moves = [...picks(t), '?', '?', '?', '?'];
  const open = moves.findIndex((_, i) => g.replay(t, moves.slice(0, i + 1)).clues.some(({ others }) => others?.includes('mercury'))) + 1;
  assert.ok(open > 0);
  const say = (n) => judge(t, g.replay(t, moves.slice(0, n)), 'mercury', { trees: EN.trees });
  assert.equal(say(open).type, 'fits');
  assert.equal(say(open - 1).costs, true);
});

test('what a guess costs, by example', () => {
  const en = (word, guess, moves = []) => judge(EN.tree(word), { ...g.replay(EN.tree(word), []), wrong: moves.map((move) => move.slice(1)) }, guess, { trees: EN.trees });
  const he = (word, guess, moves = []) => judge(HE.tree(word), { ...g.replay(HE.tree(word), []), wrong: moves.map((move) => move.slice(1)) }, guess, { trees: HE.trees });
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
