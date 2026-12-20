// The rules, tried out on the English edition. both.test.js has what goes for every edition.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as g from '../public/js/game.js';
import { meant } from '../public/js/spelling.js';
import { EN, forms } from './editions.js';

const { trees, tree, check, worth, rules } = EN;

test('words in other alphabets have a pronunciation guide', () => {
  for (const t of trees) for (const n of t.nodes.slice(0, t.curated)) {
    if (/[\p{Script=Greek}\p{Script=Cyrillic}]/u.test(n.form.replace(/[ɸьθ]/g, '')) && !n.reconstructed) {
      assert.match(n.said, /^[a-z -]+$/i, `${t.word}: ${n.form}`);
    }
  }
});

// No puzzle has two roots, since that sets two trees on the screen at once. But the rules allow it.
const TWO = `
# window
? A hint
*h₃ekʷ- | PIE | to see, eye
  auga | Old Norse | eye
    vindauga | Old Norse | wind-eye
      ~window | English | wind-eye | A card
  ocular | English | of the eye
*h₂weh₁- | PIE | to blow
  vindr | Old Norse | wind
    > vindauga
    wind | English | moving air`;

test('a puzzle may have two roots, with a journey into the second half through the place where the halves meet', () => {
  const t = g.parse(TWO, rules)[0];
  const trip = g.journey(t, g.check(t, new Set(), 'wind').targets);
  assert.ok(trip.up.includes(t.join.child) && trip.up.includes(t.join.parent));
  assert.ok(trip.rise.includes(t.join.ghost) && trip.all.includes(t.join.ghost));
  assert.ok(!g.guessable(t, t.nodes[t.join.ghost]));
  assert.deepEqual(forms(t, trip.down.flat()), ['wind']);
  assert.equal(t.nodes[g.check(t, new Set(), 'ocular').targets[0]].side, 0);
});

test('a foreign word is shown as it sounds, with its own spelling beside it', () => {
  const shown = (word, form) => { const t = tree(word); return g.written(t, t.nodes.find((n) => n.form === form)); };
  assert.deepEqual(shown('eye', '*h₃ekʷ-'), { face: '*okw-', aside: '' });
  assert.deepEqual(shown('eye', 'αὐτοψία'), { face: 'autopsia', aside: 'αὐτοψία' });
  assert.deepEqual(shown('eye', 'oculus'), { face: 'oculus', aside: '' });
  assert.deepEqual(shown('king', 'cyning'), { face: 'kyning', aside: 'cyning' });
  assert.deepEqual(shown('eye', 'window'), { face: 'window', aside: '' });
  // Nothing on the trees is left in signs that only linguists can read
  for (const t of [...trees, ...EN.demo]) for (const n of t.nodes) {
    assert.match(g.written(t, n).face.normalize('NFD').replace(/\p{M}/gu, ''), /^[a-zæœøðłđıßəå*() ’'-]+$/i, `${t.word}: ${n.form}`);
  }
});

test('a word already on the tree earns nothing', () => {
  const t = g.parse(TWO, rules)[0];
  const after = g.replay(t, ['wind']);
  const copied = forms(t, [...after.shown]).filter((form, i) => form && form !== 'window' && ![...after.found].some((id) => t.nodes[id].form === form) && ![...after.found].includes([...after.shown][i]));
  assert.ok(copied.includes('vindr'));
  for (const form of copied) {
    assert.equal(g.check(t, after.found, form, after.shown).type, 'shown', form);
    assert.equal(g.replay(t, ['wind', form]).score, after.score, form);
  }
  assert.equal(g.check(t, after.found, 'wind', after.shown).type, 'repeat');
  assert.equal(g.check(t, after.found, 'ocular', after.shown).type, 'hit');
});

test('accents, capitals and special letters do not matter', () => {
  assert.equal(g.normalize('Être'), g.normalize('etre'));
  assert.equal(g.normalize('Fuß'), 'fuss');
  assert.equal(g.normalize('bœuf'), 'boeuf');
  assert.equal(g.normalize("  l'ABC "), 'labc');
  assert.equal(g.normalize('ночь'), 'ночь');
  assert.equal(check('vegan', ' VIGILANT ').type, 'hit');
});

test('a guess climbs to the closest common ancestor, then down', () => {
  const t = tree('nirvana');
  const trip = g.journey(t, check('nirvana', 'weather').targets);
  assert.equal(forms(t, trip.up)[0], 'nirvana');
  assert.equal(forms(t, trip.down.flat()).at(-1), 'weather');
  assert.ok(g.lineage(t, trip.down[0][0]).includes(trip.up.at(-1)));
  for (const id of trip.down.flat()) assert.ok(!t.trunks.flat().includes(id));
});

test('a foreign word is told apart from a wrong one', () => {
  assert.notEqual(check('vodka', 'voda').type, 'hit');
  assert.deepEqual(check('corner', 'unicornis'), { type: 'foreign', lang: 'Latin' });
});

test('an English guess is never taken for a foreign word that looks like it', () => {
  // As "muse" once was for Danish mus, a mouse
  const t = g.parse(`
# muscle
? A hint
*muh₂s | PIE | mouse
  mūs | Latin | mouse
    ~muscle | English | little mouse | A card
  mus = muse | Danish | mouse
  mouse | English | mouse`, rules)[0];
  assert.equal(g.check(t, new Set(), 'muse', new Set(), new Set(['muse'])).type, 'miss');
  assert.notEqual(g.check(t, new Set(), 'muse').type, 'hit');
  assert.equal(g.check(t, new Set(), 'mus').type, 'foreign');
  assert.equal(g.check(t, new Set(), 'mouse').type, 'hit');
});

test('during a round a translation waits until it no longer gives an answer away', () => {
  const t = tree('eye');
  const start = new Set([t.start]);
  for (const n of t.nodes) assert.ok(!g.tells(t, start, g.translation(t, n, start)), n.form);
  const after = g.replay(t, ['daisy']).shown;
  const day = t.nodes.find((n) => n.form === 'dæġes ēage');
  assert.equal(g.translation(t, day, start), 'day’s eye');
  const water = tree('vodka');
  const uisce = water.nodes.find((n) => n.form === 'wæter');
  assert.equal(g.translation(water, uisce, new Set([water.start])), '');
  assert.equal(g.translation(water, uisce, g.replay(water, ['water']).shown), 'water');
  assert.ok(after.has(day.id));
});

test('offshoots and cousins all count, near and far', () => {
  for (const [word, guesses] of Object.entries({
    ferret: ['transfer', 'translate', 'bear'],
    vodka: ['water', 'whiskey', 'hydra'],
    vegan: ['vegetable', 'wake', 'vigilante'],
    pioneer: ['pedal', 'foot', 'octopus', 'pajamas'],
    lunatic: ['light', 'lynx', 'Lucifer'],
    journal: ['Jupiter', 'diva'],
    nest: ['sit', 'cathedral', 'president'],
    restaurant: ['stand', 'ecstasy', 'stallion'],
    dress: ['right', 'rajah', 'source'],
  })) for (const guess of guesses) assert.equal(check(word, guess).type, 'hit', `${word}: ${guess}`);
});

test('the closer to the puzzle word, the less it earns', () => {
  const t = tree('escape');
  assert.equal(worth('escape', 'escapism').steps, 1);
  assert.ok(worth('escape', 'handicap').steps > 3);
  // A word made straight from the puzzle word would earn four times as much at the far end of the tree
  const node = t.nodes.find((n) => n.form === 'escapism');
  const far = { ...t, nodes: [...t.nodes, { ...node, id: t.nodes.length, steps: 6, derived: false }] };
  const [near, distant] = [g.bonusFor(t, [node.id]).base, g.bonusFor(far, [t.nodes.length]).base];
  assert.ok(Math.abs(distant / near - 4) < 0.9, `${near} and ${distant}`);
  // Plurals are the puzzle word itself
  assert.equal(check('ferret', 'ferrets').type, 'self');
});

test('rarer words earn more', () => {
  assert.ok(worth('nirvana', 'wind').base < worth('nirvana', 'winnow').base);
  assert.ok(worth('vodka', 'water').base < worth('vodka', 'clepsydra').base);
});

test('common prefixes and suffixes earn nothing, nor do words that only share one', () => {
  for (const [word, bare, sharers, relatives] of [
    ['onion', ['uni'], ['uniform', 'unilateral'], ['union', 'universe', 'unique']],
    ['zodiac', ['bio'], ['biochemistry', 'zookeeper'], ['biology', 'zoo', 'antibiotic']],
    ['vodka', ['hydro'], ['hydroponics'], ['hydrogen', 'hydrant']],
    ['history', [], ['android', 'likewise'], ['wise', 'idol']],
  ]) {
    for (const guess of bare) assert.notEqual(check(word, guess).type, 'hit', `${word}: ${guess}`);
    for (const guess of sharers) {
      assert.ok(['affix', 'decoy'].includes(check(word, guess).type), `${word}: ${guess} ${check(word, guess).type}`);
      assert.equal(g.replay(tree(word), [guess]).score, 0);
    }
    for (const guess of relatives) assert.equal(check(word, guess).type, 'hit', `${word}: ${guess}`);
  }
  assert.deepEqual(check('onion', 'uniform'), { type: 'affix', form: 'uni-', alone: false });
  assert.deepEqual(check('onion', 'uni'), { type: 'affix', form: 'uni-', alone: true });
});

test('a word built on another word is worth little, however far away it is', () => {
  for (const [word, guesses] of Object.entries({
    nirvana: ['windmill', 'windbag'], vodka: ['watermelon', 'waterfall'], organ: ['homework', 'network'],
  })) for (const guess of guesses) {
    const { score } = g.replay(tree(word), [guess]);
    assert.ok(score > 0 && score < 80, `${word}: ${guess} ${score}`);
    assert.equal(g.tierOf(score).leaves, 1);
  }
});

test('time is won by points, so many small answers make one good one', () => {
  assert.equal(g.secondsFor(0), 0);
  assert.equal(g.secondsFor(200), 10);
  // Won one at a time, the seconds add up to what the whole round's points are worth
  for (const answers of [[43, 43, 43, 43, 43], [5, 5, 5, 5], [348], [17, 190, 61]]) {
    let [score, left] = [0, 0];
    for (const points of answers) { left += g.secondsFor(score + points) - g.secondsFor(score); score += points; }
    assert.equal(left, g.secondsFor(score));
  }
});

test('tiers run from the best down', () => {
  assert.deepEqual(g.TIERS.map((t) => t.from), g.TIERS.map((t) => t.from).sort((a, b) => b - a));
  assert.equal(g.TIERS.at(-1).from, 0);
});

test('other players move rarity, the more the more of them there are', () => {
  const t = { ...tree('eye') };
  const id = t.nodes.find((n) => n.form === 'autopsy').id;
  const key = g.nodeKey(t.nodes[id]);
  const at = (plays, finds) => { t.crowd = { plays, finds: { [key]: finds } }; return g.rarity(t, id); };
  const measured = g.measuredRarity(t.nodes[id]);
  t.crowd = null;
  assert.equal(g.rarity(t, id), measured);
  assert.ok(at(300, 150) < at(10, 5) && at(10, 5) < measured, 'found by half');
  assert.ok(at(1000, 1) > measured, 'found by almost nobody');
  assert.ok(at(1000, 1000) >= 0 && at(1000, 0) <= 100);
});

test('plurals and other common forms are recognised, and nothing more', () => {
  assert.ok(forms(tree('eye'), check('eye', 'autopsies').targets).includes('autopsy'));
  assert.ok(forms(tree('vegan'), check('vegan', 'watched').targets).includes('watch'));
  assert.notEqual(check('cursor', 'cares').type, 'hit', 'the plural of car is cars');
});

test('wrong guesses are told apart', () => {
  assert.equal(check('vegan', '  ').type, 'empty');
  assert.equal(check('vegan', 'Vegan').type, 'self');
  const { keys } = tree('vegan').decoys[0];
  assert.equal(check('vegan', keys[0]).type, 'decoy');
  assert.ok(check('vegan', keys[0]).note);
  assert.equal(check('vegan', 'banana').type, 'miss');
  const found = new Set(check('vegan', 'watch').targets);
  assert.equal(check('vegan', 'WATCH', found).type, 'repeat');
});

test('clues that would give an answer away are noticed', () => {
  const t = tree('vodka');
  assert.ok(g.tells(t, new Set(), 'little water'));
  assert.ok(!g.tells(t, new Set(), 'a thing of no importance'));
  assert.ok(!g.tells(t, new Set(check('vodka', 'water').targets), 'water'), 'once found, it is no secret');
});

test('days run in order and wrap around', () => {
  assert.equal(g.localDay(new Date(2026, 11, 18, 23, 59)), 1);
  assert.equal(g.localDay(new Date(2026, 11, 19, 0, 1)), 2);
  assert.deepEqual(g.treesFor(1, trees), trees.slice(0, 7));
  assert.deepEqual(g.treesFor(1 + trees.length / 7, trees), trees.slice(0, 7));
});

test('misspellings find the word that was meant, and real words are left alone', () => {
  for (const [word, guess, form, sure] of [
    ['vegan', 'vigilent', 'vigilant', true], ['vegan', 'vegtable', 'vegetable', true], ['vegan', 'survelance', 'surveillance', false],
    ['fairy', 'telefone', 'telephone', false], ['fairy', 'fonetic', 'phonetic', false], ['fairy', 'symfony', 'symphony', false],
  ]) assert.deepEqual(meant(tree(word), guess), { form, sure }, guess);
  for (const guess of ['banana', 'relation', 'cat', 'water']) assert.equal(meant(tree('vegan'), guess), null, guess);
});
