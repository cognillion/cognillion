// The new game (drafts/strangers-modes, on the site at /new/): every pair of words is complete, and the page that goes online has all it asks for.

import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import vm from 'node:vm';
import { pages } from '../tools/build_new.mjs';
import { readableScript, readableStyle } from './older.js';

const GAME = new URL('../drafts/strangers-modes/', import.meta.url);
const read = (name) => readFileSync(new URL(name, GAME), 'utf8');
const { TEXTS, DAYS, PAIRS, BOOK, TREES } = vm.runInNewContext(`${['words.js', 'book.js', 'trees.js'].map(read).join('\n;')}\n;({ TEXTS, DAYS, PAIRS, BOOK, TREES })`);
const each = (does) => { for (const [lang, pairs] of Object.entries(PAIRS)) for (const [name, pair] of Object.entries(pairs)) does(pair, `${lang} ${name}`, lang, name); };
/** A text that depends on whether the second word is hidden, as a list of its versions. */
const versions = (x) => (x && typeof x === 'object' && !Array.isArray(x) && 'hidden' in x ? [x.hidden, x.shown] : [x]);
const bare = (text) => text.replace(/[*\[\]]/g, '').normalize('NFC');
const marks = (text) => (text.match(/\*/g) ?? []).length;

test('the page for the web is complete and can be read', () => {
  const made = pages();
  assert.doesNotThrow(() => new vm.Script(made['game.js']));
  assert.equal((made['index.html'].match(/<script/g) ?? []).length, 1);
  const fonts = [...made['style.css'].matchAll(/url\(([^)]+)\)/g)].map((m) => m[1]);
  assert.ok(fonts.length === 2 && fonts.every((file) => existsSync(new URL(file, GAME))), 'its typefaces are there');
  assert.ok(!/\.\.\//.test(made['index.html'] + made['style.css']), 'it needs nothing from outside its folder');
});

test('an older iPhone can read the new game', () => {
  for (const name of readdirSync(GAME).filter((file) => file.endsWith('.js') && file !== 'samples.js')) readableScript(name, read(name));
  readableStyle('style.css', read('style.css'));
});

test('the game says the same things in both languages', () => {
  const shape = (x) => (Array.isArray(x) ? x.length : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).filter(([key]) => key !== 'letters').map(([key, value]) => [key, shape(value)])) : typeof x);
  assert.deepEqual(JSON.parse(JSON.stringify(shape(TEXTS.he))), JSON.parse(JSON.stringify(shape(TEXTS.en))));
});

test('every day has its pairs', () => {
  for (const [lang, names] of Object.entries(DAYS)) for (const name of names) assert.ok(PAIRS[lang][name], `${lang} ${name}`);
});

test('every question has one right answer, two wrong ones, and something to say about each', () => {
  each((pair, label) => {
    for (const [i, step] of [...pair.steps, ...(pair.deep?.steps ?? [])].entries()) {
      const at = `${label}, question ${i + 1}`;
      const [rights, lists] = [versions(step.right), versions(step.choices)];
      lists.forEach((list, k) => {
        const right = rights[k] ?? rights[0];
        assert.equal(new Set(list).size, 3, at);
        assert.ok(list.includes(right), `${at}: ${right}`);
        for (const wrong of list) if (wrong !== right) assert.ok(step.no[wrong], `${at}: nothing about ${wrong}`);
      });
      const offered = new Set(lists.flat());
      for (const wrong of Object.keys(step.no)) assert.ok(offered.has(wrong), `${at}: ${wrong} isn't offered`);
      const typed = [rights[0], ...(step.also ?? [])].map(bare);
      for (const [words] of step.soft ?? []) for (const word of words) assert.ok(!typed.includes(word), `${at}: ${word} is right and nearly right`);
      for (const text of [step.head, step.found, ...versions(step.ask), ...Object.values(step.no), ...(step.soft ?? []).map(([, hint]) => hint)]) assert.ok(text && marks(text) % 2 === 0, `${at}: ${text}`);
    }
    assert.equal(pair.steps.length, 3, label);
  });
});

test('the two words are written the same way everywhere', () => {
  each((pair, label, lang, name) => {
    assert.equal(pair.a.parts.join(''), name, label);
    assert.equal(pair.b.parts.join(''), versions(pair.steps[2].right)[0], label);
    for (const [trip, sign, at] of [[pair.trip, pair.b, label], ...(pair.deep ? [[pair.deep.trip, pair.deep.b, `${label}, deeper`]] : [])]) {
      assert.equal(new Set(trip.map(({ list }) => list.length)).size, 1, `${at}: its old forms are cut into equally many pieces`);
      assert.equal(bare(trip.at(-1).list.join('')), sign.parts.join(''), at);
      for (const { list } of trip) assert.ok(/^[^\[\]]*\[[^\[\]]+\][^\[\]]*$/.test(list.join('')), `${at}: ${list.join('')}`);
      assert.equal(trip.at(-1).list.join('').match(/\[(.+)\]/)[1], sign.parts[1], `${at}: what lights up`);
    }
  });
});

test('an older form that is a guess has a star, and no text holds an answer back', () => {
  each((pair, label) => {
    for (const { form, star } of [...pair.line, ...(pair.deep?.line ?? [])]) assert.equal(form.startsWith('*'), Boolean(star), `${label}: ${form}`);
    for (const { word, clue } of pair.kin) assert.ok(!bare(clue).toLowerCase().includes(word.toLowerCase()), `${label}: the clue for ${word} gives it away`);
    assert.ok(!bare(pair.quiz.ask).toLowerCase().includes(pair.b.parts.join('').toLowerCase()), `${label}: the question for a friend gives it away`);
    assert.ok(pair.kin.every(({ word }) => word !== pair.gift.word), `${label}: the gift is there already`);
  });
});
