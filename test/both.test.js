// What has to be true of every edition.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as g from '../public/js/game.js';
import { meant } from '../public/js/spelling.js';
import { toHebrew, toLatin } from '../public/js/keyboard.js';
import { EN, HE, forms } from './editions.js';

for (const { name, words, demo, lexicon, rules, trees } of [EN, HE]) {
  const each = (what, run) => test(`${name}: ${what}`, run);

  each('the word list parses and makes whole days', () => {
    assert.equal(trees.length % g.ROUNDS, 0);
    assert.equal(new Set(trees.map((t) => t.word)).size, trees.length);
    assert.equal(Object.keys(lexicon).length, trees.length, 'run the tool that makes lexicon.js after adding a tree');
    assert.ok(demo.every((t) => !trees.some((u) => u.word === t.word)), 'the title screen must not give answers away');
    g.parse(words, rules); // works without the lexicon too, for trying out new words
  });

  each('no puzzle splits into two trees', () => {
    for (const t of trees) assert.equal(t.trunks.length, 1, t.word);
  });

  each('every puzzle has a hint, a card of its own, and plenty of others', () => {
    for (const t of trees) {
      assert.ok(t.hint, t.word);
      assert.ok(t.nodes[t.start].card, t.word);
      assert.ok(g.carded(t).length >= 8, `${t.word}: ${g.carded(t).length}`);
      for (const n of t.nodes) assert.ok(n.card.length <= 220, `${t.word}: the text for ${n.form} is too long for its card`);
    }
  });

  each('every answer in the list can be typed, and scores the same when replayed', () => {
    for (const t of trees) {
      for (const n of t.nodes.filter((n) => g.guessable(t, n))) {
        const r = g.check(t, new Set(), n.form);
        assert.equal(r.type, 'hit', `${t.word}: ${n.form}`);
        // A spelling found on both halves of a word counts for one of them.
        assert.ok(r.targets.includes(n.id) || t.nodes[r.targets[0]].side !== n.side, `${t.word}: ${n.form}`);
        const round = g.replay(t, [n.form]);
        assert.equal(round.score, g.pointsFor(t, r.targets));
        assert.deepEqual(round.accepted.map((a) => a.guess), [n.form]);
      }
    }
  });

  each('every answer is a word of its language', () => {
    for (const t of trees) {
      for (const ids of t.byKey.values()) assert.ok(ids.every((id) => t.nodes[id].lang === rules.language), t.word);
      for (const n of t.nodes) {
        if (n.lang !== rules.language) assert.ok(!g.guessable(t, n), `${t.word}: ${n.form}`);
        if (n.extra) assert.equal(n.lang, rules.language, `${t.word}: ${n.form}`);
      }
    }
  });

  each('tempting wrong answers are never also right', () => {
    for (const t of trees) for (const d of t.decoys) for (const key of d.keys) {
      // A twin is spelled like a word on the tree, and only gets asked about.
      if (d.mean) continue;
      assert.equal(g.check(t, new Set(), key).type, 'decoy', `${t.word}: ${key}`);
    }
  });

  each('a twin is asked about, and either meaning can be chosen', () => {
    for (const t of trees) for (const d of t.decoys.filter((x) => x.mean)) {
      const key = d.keys[0];
      assert.ok(d.word && d.mean && d.note, `${t.word}: ${key}`);
      assert.equal(g.check(t, new Set(), key).type, 'hit', `${t.word}: ${key} should be a word on the tree`);
      const ask = g.check(t, new Set(), key, new Set(), undefined, 'ask');
      assert.equal(ask.type, 'which', `${t.word}: ${key}`);
      assert.ok(ask.ids.length && ask.twins.includes(d));
      assert.deepEqual(g.check(t, new Set(), key, new Set(), undefined, 'other'), { type: 'decoy', note: d.note }, `${t.word}: ${key}`);
      assert.equal(g.check(t, new Set(), key, new Set(), undefined, 'tree').type, 'hit', `${t.word}: ${key}`);
    }
  });

  each('hints and notes never give an answer away', () => {
    // These little words happen to be answers too, and a note can't do without them.
    const little = new Set(['to', 'for', 'in']);
    const given = (t, text) => text.split(/[^\p{L}\p{M}]+/u).filter(Boolean).flatMap(rules.within)
      .filter((w) => g.check(t, new Set(), w).type === 'hit' && !little.has(w.toLowerCase()));
    for (const t of trees) {
      assert.deepEqual(given(t, t.hint), [], `the hint for ${t.word}`);
      // A twin's note says its own word, which is spelled like an answer.
      for (const d of t.decoys) assert.deepEqual(given(t, d.note).filter((w) => !d.keys.includes(g.normalize(w))), [], `${t.word}: the note for ${d.keys[0]}`);
      for (const d of t.decoys) assert.deepEqual(given(t, d.mean), [], `${t.word}: the meaning of ${d.keys[0]}`);
    }
  });

  each('a common word is never taken for a misspelling', () => {
    for (const t of trees) for (const word of rules.plain) assert.equal(meant(t, word), null, `${t.word}: ${word}`);
  });

  each('a misspelled answer is corrected, or asked about, and never becomes a second one', () => {
    let [known, all] = [0, 0];
    for (const t of trees) for (const n of t.nodes) {
      if (!n.card || n.form.length < 6 || n.affix || !g.guessable(t, n)) continue;
      const typo = n.form.slice(0, 3) + n.form[4] + n.form[3] + n.form.slice(5); // two letters swapped
      if (typo === n.form || g.check(t, new Set(), typo).type !== 'miss' || rules.plain.has(g.normalize(typo))) continue;
      all++;
      if (meant(t, typo)?.form === n.form) known++;
    }
    assert.ok(known / all > 0.9, `${known} of ${all}`);
  });

  each('help uncovers the roots, then answers, until none are left, and is worth nothing', () => {
    for (const t of trees) {
      const guesses = [];
      for (let next; (next = g.nextHelp(t, g.replay(t, guesses).shown));) {
        assert.ok(!guesses.includes(next), `${t.word}: ${next} twice`);
        guesses.push(next);
      }
      assert.equal(guesses[0], '>');
      const after = g.replay(t, guesses);
      assert.equal(after.score, 0);
      assert.equal(after.found.size, 0);
      assert.ok([...g.spine(t)].every((id) => after.shown.has(id)), t.word);
      // The first press shows only the puzzle word's own line
      assert.deepEqual(g.replay(t, ['>']).shown, g.spine(t));
      // What was uncovered can't be typed for points
      const given = t.nodes.find((n) => `>${g.nodeKey(n)}` === guesses[1]);
      assert.equal(g.replay(t, ['>', guesses[1], given.form]).score, 0, t.word);
      assert.ok(g.replay(t, [given.form]).score > 0);
    }
  });

  each('foreign words on the drawing have a short translation', () => {
    for (const t of trees) for (const n of t.nodes) {
      if (n.ghost || n.lang === rules.language) { assert.equal(g.translation(t, n), ''); continue; }
      const short = g.translation(t, n);
      assert.ok(short && n.gloss.startsWith(short) && short.length <= 30, `${t.word}: ${n.form} “${short}”`);
    }
  });

  each('nothing on the drawing gives an answer away before it is found', () => {
    for (const t of trees) {
      const start = new Set([t.start]);
      for (const n of t.nodes) {
        assert.ok(!g.tells(t, start, g.translation(t, n, start)), `${t.word}: ${n.form}`);
        assert.ok(!g.tells(t, start, g.pronunciation(t, n, start)), `${t.word}: ${n.form}`);
      }
    }
  });

  each('distance is counted in steps along the branches', () => {
    for (const t of trees) for (const n of t.nodes) {
      if (n.ghost) continue;
      const { up, down } = g.journey(t, [n.id]);
      assert.equal(n.steps, up.length - 1 + down.length, `${t.word}: ${n.form}`);
    }
  });

  each('every answer is worth something, within bounds', () => {
    for (const t of trees) for (const n of t.nodes.filter((n) => g.guessable(t, n))) {
      const { base, card, bonus } = g.bonusFor(t, [n.id]);
      assert.ok(base >= 5 && base <= 200 && base % 5 === 0, `${t.word}: ${n.form} ${base}`);
      assert.equal(card, n.card ? g.CARD_POINTS : 0);
      assert.equal(bonus, base + card);
    }
  });

  each('every tree has something in the top half of the tiers', () => {
    for (const t of trees) assert.ok(t.nodes.some((n) => n.card && !n.affix && g.guessable(t, n) && g.tierOf(g.pointsFor(t, g.alike(t, n.id))).leaves > 2), t.word);
  });

  each('the tree of answers is offered every find first, then every word with a card, the best of each first', () => {
    for (const t of trees) {
      const found = g.replay(t, t.nodes.filter((n) => g.guessable(t, n)).slice(-5).map((n) => n.form)).found;
      for (const some of [new Set(), found]) {
        const ids = g.highlights(t, some);
        assert.equal(new Set(ids).size, ids.length);
        assert.deepEqual(new Set(ids.slice(0, some.size)), some);
        assert.deepEqual(new Set([...ids, t.start]), new Set([...some, ...g.carded(t)]));
      }
    }
  });
}

test('the editions say the same things, each in its own language', () => {
  const names = (o) => Object.keys(o).sort();
  assert.deepEqual(names(HE.text), names(EN.text));
  assert.deepEqual(names(HE.text.page), names(EN.text.page));
  assert.deepEqual(HE.text.learn.map(names), EN.text.learn.map(names));
  for (const [key, value] of Object.entries(EN.text)) assert.equal(typeof HE.text[key], typeof value, key);
  // Every line, with numbers in it that tend to go wrong. English words would show up in the Hebrew ones.
  const word = { textContent: '-x' };
  const lines = ({ place, found, worth, total, tree, collection, bar, beat, share, chip, arrive, tier }) => [1, 2, 11].flatMap((n) => [
    place(n, 7), found(n, n), worth({ away: n, worth: n, mine: false }), worth({ away: n, worth: n, mine: true }), total(n), tree(n, n), collection(n, 99), bar(0, 24, n, true), beat(50, n),
    chip('', n, true), ...arrive({ word, formOf: '', gloss: '', away: n, leaves: 1, worth: n, half: '' }), ...share({ day: 1, score: n, beat: n, gems: n, trees: '' }), tier(4, n),
  ]).filter((part) => part !== word);
  for (const line of [...lines(HE.text), ...Object.values(HE.text.page).map((s) => s.replace(/<[^>]+>/g, ''))]) {
    assert.doesNotMatch(line, /undefined|null|NaN/);
    assert.doesNotMatch(line.replace(/Balashon|wordfreq|CC BY-SA/g, ''), /[a-z]/i);
  }
  for (const line of lines(EN.text)) assert.doesNotMatch(line, /undefined|null|NaN|[א-ת]/);
});

test('"How to play" asks about words on its own tree, and only one of each three is right', () => {
  for (const { text, learn, trees } of [EN, HE]) {
    const type = (word) => g.check(learn, new Set(), word).type;
    assert.ok(!trees.some((t) => t.word === learn.word), learn.word);
    assert.ok(text.learn[0].text.includes(`_${learn.word}_`));
    for (const { show, ask, right, wrong } of text.learn) {
      if (show) assert.equal(type(show), 'hit', show);
      if (!ask) continue;
      assert.equal(type(right.word), 'hit', right.word);
      assert.deepEqual(Object.keys(wrong).sort(), ask.filter((w) => w !== right.word).sort());
      for (const word of Object.keys(wrong)) assert.notEqual(type(word), 'hit', word);
    }
  }
});

test('letters typed with the keyboard in the wrong language are put right', () => {
  assert.equal(toHebrew('akuo'), 'שלום');
  assert.equal(toHebrew('AKUO'), 'שלום');
  assert.equal(toLatin('\'שאקר'), 'water');
  // What is right already stays as it is
  for (const word of ['שלום', 'ג׳ירפה', "ג'ירפה", 'קום זיץ', '']) assert.equal(toHebrew(word), word);
  for (const word of ['water', 'être', "l'eau", 'rage bait', '']) assert.equal(toLatin(word), word);
  // Letter by letter, the way it comes in. The last key of "ברכת" is a comma.
  const type = (keys, convert) => [...keys].reduce(([text, sure], key) => {
    const next = convert(text + key, sure);
    return [next, sure || next !== text + key];
  }, ['', false])[0];
  assert.equal(type('crf,', toHebrew), 'ברכת');
  assert.equal(type('גרש\'', toLatin), 'draw');
  assert.equal(type('ברכת', toHebrew), 'ברכת');
});
