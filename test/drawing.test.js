// The drawing of a tree: how old its words are, the places on the map, and where every word stands.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as g from '../public/js/game.js';
import { limb, line, pointAt } from '../public/js/bough.js';
import { Flight } from '../public/js/flight.js';
import { agesOf, dateOf, generations, strips } from '../public/js/ages.js';
import { project, WIDTH, HEIGHT } from '../public/js/atlas.js';
import { PLACES as ENGLISH_PLACES } from '../public/js/en/places.js';
import { PLACES as HEBREW_PLACES } from '../public/js/he/places.js';
import { EN, HE, TWO } from './editions.js';

globalThis.matchMedia = () => ({ matches: false }); // the drawing asks the browser whether things may move
const { layout } = await import('../public/js/view.js');

const AGES = [0, 1, 2, 3, 4];

/** Do any two words of this drawing touch? Each is as wide as its letters, more or less. */
function touching(tree, ids, crowdEverything = false, rows = generations(tree, ids)) {
  const half = (id) => 6 + tree.nodes[id].form.length * 5;
  const crowded = new Set(crowdEverything ? rows.values() : []);
  const { x, lower } = layout(tree, ids, { rows, half, gap: 10, crowded });
  assert.equal(x.size, ids.size, `${tree.word}: a word has no place`);
  const last = new Map();
  for (const [id, at] of [...x].sort((a, b) => a[1] - b[1])) {
    if (tree.nodes[id].ghost) continue;
    const line = `${rows.get(id)}${lower.has(id)}`;
    if (at - half(id) < (last.get(line)?.end ?? -Infinity)) return `${tree.word}: ${tree.nodes[id].form} and ${last.get(line).form}`;
    last.set(line, { end: at + half(id), form: tree.nodes[id].form });
  }
  return null;
}

for (const [{ name, trees, demo, learn, rules }, places] of [[EN, ENGLISH_PLACES], [HE, HEBREW_PLACES]]) {
  const each = (what, run) => test(`${name}: ${what}`, run);
  const all = [...trees, ...demo, learn];

  each('every language has an age, and one that nobody speaks any more its years', () => {
    for (const [language, { root }] of rules.languages) {
      const { age, years } = rules.spoken(language);
      assert.ok(AGES.includes(age), language);
      if (root) assert.equal(age, 0, language);
      if (age < AGES.at(-1) && !root) assert.match(years, /\d{3}/, `${language}: when was it spoken?`);
    }
  });

  each('every date can be written on the tree, and shorter on a phone', () => {
    for (const t of all) {
      for (const n of t.nodes) {
        const date = dateOf(t, n.id);
        if (date) assert.ok(date.text && date.brief && date.tiny && date.tiny.length <= date.brief.length, `${t.word}: ${n.form}`);
      }
    }
  });

  each('no word is older than the one it came from', () => {
    for (const t of all) {
      const ages = agesOf(t);
      for (const n of t.nodes) {
        assert.ok(AGES.includes(ages[n.id]), `${t.word}: ${n.form}`);
        if (n.parent >= 0) assert.ok(ages[n.parent] <= ages[n.id], `${t.word}: ${n.form} is older than ${t.nodes[n.parent].form}`);
      }
    }
  });

  each('a word is of the age that its date belongs to', () => {
    const astray = all.flatMap((t) => t.nodes.filter((n) => !n.extra && dateOf(t, n.id) && dateOf(t, n.id).age !== agesOf(t)[n.id]).map((n) => `${t.word}: ${n.form} ${dateOf(t, n.id).text}`));
    assert.deepEqual(astray, []);
  });

  each('each word is one row below the one it came from', () => {
    for (const t of all) {
      const ids = g.whole(t);
      const rows = generations(t, ids);
      for (const id of ids) {
        const { parent, form } = t.nodes[id];
        const above = t.join && (id === t.join.child || id === t.join.ghost) ? Math.max(rows.get(t.nodes[t.join.child].parent), rows.get(t.join.parent)) : rows.get(parent) ?? -1;
        assert.equal(rows.get(id), above + 1, `${t.word}: ${form}`);
      }
    }
  });

  each('the ages follow one another, and each word stands in its own, below the one it came from', () => {
    for (const { name: age, years } of rules.ages) assert.ok(age && /\d{3}/.test(years), age);
    for (const t of all) {
      const ids = g.whole(t);
      const { rows, ages } = strips(t, ids);
      ages.forEach((one, i) => {
        assert.ok(one.name && one.years, t.word);
        assert.equal(one.from, i ? ages[i - 1].to + 1 : 0, t.word);
        assert.ok(one.to >= one.from && (!i || one.age > ages[i - 1].age), t.word);
      });
      for (const id of ids) {
        const { parent, form } = t.nodes[id];
        const { from, to } = ages.find((one) => one.age === agesOf(t)[id]);
        assert.ok(rows.get(id) >= from && rows.get(id) <= to, `${t.word}: ${form}`);
        if (parent >= 0) assert.ok(rows.get(id) > rows.get(parent), `${t.word}: ${form}`);
      }
    }
  });

  each('no two words are in the same place', () => {
    for (const t of all) for (const crowded of [false, true]) for (const rows of [generations, (...one) => strips(...one).rows]) assert.equal(touching(t, g.whole(t), crowded, rows(t, g.whole(t))), null);
  });

  each('every color has a place on the map', () => {
    for (const { at, language } of places) {
      assert.ok(rules.languages.has(language), language);
      const [x, y] = project(at);
      assert.ok(x > -40 && x < WIDTH + 40 && y > -40 && y < HEIGHT + 200, `${language} is off the map`);
    }
    // Only a rarity may do without: one of a language that's from nowhere near.
    const placed = new Set(places.map((p) => p.language));
    const count = new Map();
    for (const t of trees) for (const id of g.whole(t)) if (!t.nodes[id].ghost && !placed.has(t.nodes[id].lang)) count.set(t.nodes[id].lang, (count.get(t.nodes[id].lang) ?? 0) + 1);
    for (const [language, n] of count) assert.ok(n < 2, `${language} has no place on the map, and ${n} words`);
  });
}

test('a branch goes from one word to the other, always downwards, and gets thinner', () => {
  for (const [x, y, turn] of [[0, 300, 300], [400, 90, 80], [-250, 500, 120], [3, 40, 20]]) {
    const points = line({ x: 0, y: 0 }, { x, y }, turn);
    const [first, last] = [points[0], points.at(-1)];
    assert.ok(Math.hypot(first.x, first.y) < 0.01 && Math.hypot(last.x - x, last.y - y) < 0.01, `${x} ${y}`);
    points.slice(1).forEach((p, i) => assert.ok(p.y > points[i].y - 0.01, `${x} ${y}: it goes up again`));
    assert.ok(Math.abs(pointAt(points, 0.5).at - last.at / 2) < 0.01);
    for (const [from, to] of [[0, 1], [0, 0.4], [0.7, 1]]) assert.match(limb(points, { wide: 9, thin: 4, from, to }), /^M[-\d. QL]+Z$/);
    assert.equal(limb(points, { wide: 9, thin: 4, from: 0, to: 0 }), '');
  }
});

test('a leaf takes its time, swings from side to side, and stays on the screen', () => {
  let seed = 1;
  const chance = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
  const times = [];
  for (let i = 0; i < 60; i++) {
    const leaf = new Flight({ vx: -90, vy: -80, tilt: chance() - 0.5, chance });
    let [time, turns, side, far] = [0, 0, 0, 0];
    while (leaf.y < 640 && time < 60) {
      leaf.pass(1 / 60);
      time += 1 / 60;
      far = Math.max(far, Math.abs(leaf.x));
      if (Math.abs(leaf.vx) > 20 && Math.sign(leaf.vx) !== side) [side, turns] = [Math.sign(leaf.vx), turns + 1];
    }
    times.push(time);
    assert.ok(time > 9 && time < 30, `${time.toFixed(1)} seconds`);
    assert.ok(turns >= 4, `it turned around only ${turns} times`);
    assert.ok(far < 480, `it got ${far.toFixed(0)} pixels away`);
  }
  const usual = times.sort((a, b) => a - b)[30];
  assert.ok(usual > 13 && usual < 21, `usually ${usual.toFixed(1)} seconds`);
});

test('a word made of two hangs between its two halves', () => {
  const [t] = g.parse(TWO, EN.rules);
  const ids = g.whole(t);
  assert.ok(ids.has(t.join.ghost));
  assert.equal(touching(t, ids), null);
  const rows = generations(t, ids);
  const { x } = layout(t, ids, { rows, half: () => 20, gap: 10 });
  const [first, second] = [t.nodes[t.join.child].parent, t.join.parent];
  assert.equal(x.get(t.join.child), x.get(t.join.ghost));
  assert.ok(x.get(first) < x.get(t.join.child) && x.get(t.join.child) < x.get(second));
  assert.ok(rows.get(t.join.child) > Math.max(rows.get(first), rows.get(second)));
});
