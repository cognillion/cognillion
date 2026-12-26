// What is particular to Hebrew: spelling with more letters or fewer, prefixes written onto the word, and foreign
// words that have to stay in their place in a line that runs from right to left.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as g from '../public/js/game.js';
import { meant } from '../public/js/spelling.js';
import { HE, forms } from './editions.js';

const { puzzles, trees, tree, check, rules, worth } = HE;

test('final letters and vowel points do not matter', () => {
  assert.equal(g.normalize('שָׁלוֹם'), 'שלומ');
  assert.equal(g.normalize('אלכוג׳ל'), g.normalize("אלכוג'ל"));
  assert.equal(check('מכחול', 'כָּחֹל').type, 'hit');
});

test('a word counts with "the" in front of it, in the plural and in the feminine', () => {
  for (const [word, guess, form] of [
    ['מכחול', 'הכחול', 'כחול'], ['משכנתא', 'השכנים', 'שכן'], ['משכנתא', 'שכונות', 'שכונה'], ['מכחול', 'כחלחלות', 'כחלחל'],
  ]) {
    const r = check(word, guess);
    assert.equal(r.type, 'hit', `${word}: ${guess}`);
    assert.ok(forms(tree(word), r.targets).includes(form), `${word}: ${guess} is ${forms(tree(word), r.targets)}`);
  }
});

test('quotation marks inside others are single', () => {
  assert.equal(rules.quote('שד, ״הנסתר״'), '״שד, ׳הנסתר׳״');
  assert.equal(rules.quote('מנכ״ל ורמטכ״ל'), '״מנכ״ל ורמטכ״ל״');
});

test('the puzzle word with "the" in front of it is still the puzzle word', () => {
  for (const [word, guess] of [['חולצה', 'החולצה'], ['גננת', 'הגננת'], ['חצאית', 'החצאיות']]) assert.equal(g.check(tree(word), new Set(), guess).type, 'self', guess);
  assert.equal(g.check(tree('צמיד'), new Set(), 'הצמיד').type, 'hit');
});

test('full and short spelling are the same word, but another word is another word', () => {
  assert.equal(check('מכחול', 'כחל').type, 'hit');
  assert.equal(check('מכחול', 'אלכהול').type, 'hit');
  for (const word of ['פרנסה', 'מזוודה', 'חיילים', 'חתולים', 'שולחן']) {
    for (const t of trees) assert.notEqual(g.check(t, new Set(), word).type, 'hit', `${t.word}: ${word}`);
  }
});

test('words that only look like a form of an answer get a plain no', () => {
  for (const t of trees) for (const key of t.others) assert.equal(g.check(t, new Set(), key).type, 'miss', `${t.word}: ${key}`);
});

test('a word in another alphabet says how it sounds, in Hebrew letters', () => {
  for (const t of [...trees, ...HE.demo]) for (const n of t.nodes) {
    if (rules.script.test(n.form)) continue;
    assert.match(n.said, /^[\p{Script=Hebrew}\p{M} ־׳״-]+$/u, `${t.word}: ${n.form}`);
  }
});

test('rarer words earn more', () => {
  assert.ok(worth('מכחול', 'כחול').base < worth('מכחול', 'כחליל').base);
  assert.ok(worth('משכנתא', 'שכן').base < worth('משכנתא', 'סגן').base);
});

test('most puzzles grow from a Semitic root', () => {
  const semitic = puzzles.filter((t) => t.nodes[t.trunk.at(-1)].family === 'semitic');
  assert.ok(semitic.length / puzzles.length > 0.8, `${semitic.length} of ${puzzles.length}`);
});

// A native speaker sees a Hebrew root in a word at a glance. What was borrowed from Aramaic or Arabic is harder.
test('every puzzle, or a relative of it, was borrowed from Aramaic or Arabic, and few questions are about plain Hebrew words', () => {
  const way = (t, id) => g.lineage(t, id).slice(1, -1).map((x) => t.nodes[x].lang);
  for (const t of puzzles) {
    assert.ok([t.start, ...g.answers(t)].some((id) => way(t, id).some((lang) => ['ארמית', 'ערבית'].includes(lang))), t.word);
    const questions = g.questionsFor(t);
    const isPlain = (id) => way(t, id).every((lang) => lang === 'עברית');
    const plain = questions.filter(({ id }) => isPlain(id));
    // Where only the word itself was borrowed, as with עובדה, there's nothing else to ask about
    const most = g.answers(t).every((id) => isPlain(id) || t.trunk.includes(id)) ? 3 : 2;
    assert.ok(!plain.length || (questions.length === 3 && plain.length <= most), `${t.word}: ${plain.map(({ form }) => form)}`);
  }
});

test('foreign words are fenced off, so that they read from left to right', () => {
  const [L, R, E] = ['\u2066', '\u2067', '\u2069'];
  assert.equal(rules.isolate('*kap-'), `${L}*kap-${E}`);
  assert.equal(rules.isolate('מן al-kuḥl, דרך alcohol.'), `מן ${L}al-kuḥl${E}, דרך ${L}alcohol${E}.`);
  assert.equal(rules.isolate('الكحل'), `${R}الكحل${E}`);
  assert.equal(rules.isolate('אין כאן כלום, 2020!'), 'אין כאן כלום, 2020!');
  // Every fence that is opened is closed, and no foreign letter stays outside one
  for (const t of [...trees, ...HE.demo]) for (const n of t.nodes) for (const text of [n.form, n.gloss, n.card]) {
    const bare = rules.isolate(text).replace(new RegExp(`[${L}${R}][^${L}${R}${E}]*${E}`, 'g'), '');
    assert.doesNotMatch(bare, new RegExp(`[${L}${R}${E}\\p{Script=Latin}\\p{Script=Greek}\\p{Script=Cyrillic}\\p{Script=Arabic}]`, 'u'), `${t.word}: ${n.form}`);
  }
});

test('letters that sound alike are forgiven', () => {
  assert.deepEqual(meant(tree('מכחול'), 'אלקוהול'), { form: 'אלכוהול', sure: true });
  assert.equal(meant(tree('פשיטה'), 'מופשת')?.form, 'מופשט');
});

test('a verse on a card may spell its own word like another one', () => {
  const tree = HE.trees.find((t) => t.word === 'מגזר');
  const { id, card } = tree.nodes.find((n) => n.form === 'גזירה');
  const { shown } = g.remember(tree, ['גזירה']);
  assert.ok(g.veiled(tree, shown, card, id).join('').includes('גְּזֵרָה'));
  assert.ok(g.veiled(tree, shown, 'גזרה').includes(null)); // that one is still to be found
});
