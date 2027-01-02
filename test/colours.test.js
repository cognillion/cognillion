// Can everything be read, by day and by night? How far a colour has to stand out is what WCAG asks for: 7 to 1 for reading (AAA),
// 4.5 to 1 for small print and labels (AA), and 3 to 1 for a line that has to be seen.

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { readyMade, withoutReadyMade } from '../tools/build_mixes.mjs';

const css = readFileSync(new URL('../public/style.css', import.meta.url), 'utf8');
const block = (start) => css.slice(css.indexOf(start), css.indexOf('}', css.indexOf(start)));
const colours = (text) => Object.fromEntries([...text.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6}|rgb\([^)]+\))/g)].map(([, name, value]) => [name, value]));
const light = colours(block(':root {'));
const dark = { ...light, ...colours(block(":root[data-theme='dark'] {")) };

/** Red, green, blue, and how much of it there is. */
const read = (value) => (value[0] === '#' ? [1, 3, 5].map((i) => parseInt(value.slice(i, i + 2), 16)).concat(1)
  : value.match(/[\d.]+/g).map(Number));
const over = ([r, g, b, a], under) => [r, g, b].map((c, i) => c * a + under[i] * (1 - a)).concat(1);
const mixed = (a, b, share) => a.map((c, i) => c * share + b[i] * (1 - share));
const bright = ([r, g, b]) => [r, g, b].map((c) => c / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)).reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (a, b) => { const [x, y] = [bright(a), bright(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

// The page behind the tree from top to bottom, and the ages of the world on a computer, each as it is and with land on it
const ages = ['age', 'era'].flatMap((what) => [0, 1, 2, 3, 4].map((i) => `${what}-${i}`));

test('browsers that can’t mix colours get the same ones ready-made: run tools/build_mixes.mjs after changing any', () => {
  assert.equal(css.slice(withoutReadyMade(css).length), readyMade(css));
  assert.doesNotMatch(css.slice(css.indexOf('\n}', css.indexOf(":root[data-theme='dark'] {"))).replace(/@supports not[^]*$/, ''), /color-mix\((?![^;]*(?:currentColor|--own|--gold-by))/, 'a mixed colour needs a name at the top of style.css');
});

for (const [name, set] of [['light', light], ['dark', dark]]) {
  const c = Object.fromEntries(Object.entries(set).map(([key, value]) => [key, read(value)]));
  const grounds = {
    page: c.sky, land: over(c.map, c.sky), card: c.cloud,
    clues: mixed(c.light, c.cloud, name === 'light' ? 0.2 : 0.11),
    pick: mixed(c.light, c.cloud, 0.13),
    gems: c['shelf-4'], rare: c['shelf-3'], usual: c['shelf-1'],
  };
  for (const on of ages) grounds[`${on} land`] = over(c.map, c[on]);
  const check = (ink, on, least) => test(`${name}: ${ink} on ${on} stands out ${least} to 1`, () => {
    const is = contrast(c[ink], grounds[on] ?? c[on]);
    assert.ok(is >= least, is.toFixed(2));
  });
  for (const on of [...Object.keys(grounds), ...ages]) check('ink', on, 7);
  for (const on of ages) { check('soft', on, 5.5); check('bough', on, 4.5); check('light', on, 3); }
  for (const on of ['page', 'land', 'card']) check('soft', on, 5.5); // the languages and the ways, which are small
  for (const on of ['card', 'page']) check('fine', on, 4.5);
  for (const on of ['card', 'clues', 'gems']) check('gem', on, 4.5);
  check('on-act', 'act', 7);
  check('on-act', 'press', 4.5);
  check('on-bough', 'bough', 4.5);
  check('on-bough', 'mine', 7);
  for (const on of ['page', 'land']) check('bough', on, 4.5);
  for (const on of ['page', 'card', 'land']) check('light', on, 3);
}
