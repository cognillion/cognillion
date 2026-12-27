// Past days: what has opened, what was missed, and how a game compares with an earlier one.

import test from 'node:test';
import assert from 'node:assert/strict';
import { days, nextMissed, better, rematch, standing } from '../public/js/days.js';

const trees = Array.from({ length: 12 }, (_, i) => ({ word: `w${i}` })); // four days
const game = (day, score, moves = []) => ({ day, score, moves });
const played = (...days) => Object.fromEntries(days.flatMap((d) => trees.slice((d - 1) * 3, d * 3).map((t) => [t.word, game(d, 10)])));

test('for testing, the days still to come are listed too', () => {
  assert.deepEqual(days(2, trees, {}, {}, true).map((p) => [p.day, p.today]), [[1, false], [2, true], [3, false], [4, false]]);
});

test('only days that have come are listed, and each word is there once', () => {
  assert.deepEqual(days(0, trees, {}), []);
  assert.deepEqual(days(2, trees, {}).map((p) => [p.day, p.today, p.trees.map((t) => t.word).join()]), [[1, false, 'w0,w1,w2'], [2, true, 'w3,w4,w5']]);
  const later = days(7, trees, {}); // the third day of the second time round
  assert.deepEqual(later.map((p) => p.day), [1, 2, 3, 4]);
  assert.deepEqual(later.filter((p) => p.today).map((p) => p.day), [3]);
});

test('a missed day is offered until all its words are played, one left halfway first', () => {
  assert.equal(nextMissed(days(1, trees, {})), null, 'today is not a missed day');
  assert.equal(nextMissed(days(4, trees, played(1))).day, 2);
  assert.equal(nextMissed(days(4, trees, played(1), { 3: {} })).day, 3);
  assert.equal(nextMissed(days(4, trees, played(1, 2, 3), { 2: {} })), null, 'a rematch left halfway is not a missed day');
  const { w8, ...most } = played(1, 2, 3);
  assert.equal(nextMissed(days(4, trees, most)).day, 3);
});

test('the best game of a word is the one that is kept', () => {
  const old = game(1, 50, ['=a']);
  assert.equal(better(undefined, old), old);
  assert.equal(better(old, game(5, 40, ['=b'])), old);
  assert.equal(better(old, game(5, 60, ['=b'])).score, 60);
  assert.equal(better(old, game(1, 45, ['=a'])).score, 45, 'the same game, scored anew');
  assert.equal(better(game(1, 900, ['a']), old), old, 'one from before there were questions can’t be compared');
});

test('a rematch counts only the words that were played before', () => {
  assert.equal(rematch([null, null, null], [1, 2, 3]), null);
  assert.deepEqual(rematch([10, 20, 0], [5, 50, 5]), { was: 30, now: 60 });
  assert.deepEqual(rematch([10, null, null], [5, 50, 5]), { was: 10, now: 5 });
});

test('a score is placed among the players of the day', () => {
  const scores = [[100, 2], [250, 1], [400, 1]];
  assert.deepEqual(standing(250, scores, true), { players: 4, place: 2, share: 66, best: 400, average: 213 });
  assert.deepEqual(standing(100, scores, true), { players: 4, place: 3, share: 0, best: 400, average: 213 }, 'a tie is a shared place');
  assert.deepEqual(standing(500, scores, false), { players: 5, place: 1, share: 100, best: 500, average: 270 }, 'someone who plays later is counted in');
  assert.equal(standing(90, [[90, 1]], true).players, 1);
  assert.equal(standing(90, [], false).players, 1);
});
