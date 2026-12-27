// What has to be true of every edition.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as g from '../public/js/game.js';
import { meant } from '../public/js/spelling.js';
import { toHebrew, toLatin } from '../public/js/keyboard.js';
import { EN, HE } from './editions.js';

for (const { name, words, demo, lexicon, rules, puzzles, trees } of [EN, HE]) {
  const each = (what, run) => test(`${name}: ${what}`, run);

  each('the word list parses and makes whole days', () => {
    assert.equal(puzzles.length % g.ROUNDS, 0);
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
        if (n.base !== null && !g.guessable(t, t.nodes[n.base])) { // made from the puzzle word, or from one that doesn't count
          assert.ok(['near', 'affix'].includes(r.type), `${t.word}: ${n.form}`);
          continue;
        }
        assert.equal(r.type, 'hit', `${t.word}: ${n.form}`);
        // Windmill counts as wind. A spelling found on both halves of a word counts for one of them.
        const id = n.base ?? n.id;
        assert.ok(r.targets.includes(id) || r.targets.some((x) => t.nodes[x].side !== n.side || t.nodes[x].keys.includes(n.keys[0])), `${t.word}: ${n.form}`);
        const round = g.remember(t, [n.form]);
        assert.equal(round.score, g.pointsFor(t, r.targets));
        assert.deepEqual(round.accepted.map((a) => a.guess), [n.form]);
      }
    }
  });

  each('every answer is a single word', () => {
    for (const t of trees) for (const n of t.nodes) {
      if (g.guessable(t, n)) assert.doesNotMatch(n.form, /\s/, `${t.word}: ${n.form}`);
    }
  });

  each('every word on a tree has a date, or is a name', () => {
    for (const t of [...trees, ...demo]) for (const n of t.nodes) {
      if (n.lang !== rules.language || n.extra || n.affix || n.ghost) continue;
      assert.ok(rules.dates.has(`${n.form}@${t.word}`) || rules.dates.has(n.form), `${t.word}: ${n.form}`);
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
      // A twin is spelled like a word on the tree, and that's the one that counts.
      if (d.mean) continue;
      assert.equal(g.check(t, new Set(), key).type, 'decoy', `${t.word}: ${key}`);
    }
  });

  each('a spelling that is two words is taken for the one on the tree, and for both if both are', () => {
    for (const t of trees) for (const d of t.decoys.filter((x) => x.mean)) {
      const key = d.keys[0];
      assert.ok(d.word && d.mean && d.note, `${t.word}: ${key}`);
      assert.equal(g.check(t, new Set(), key).type, 'hit', `${t.word}: ${key} should be a word on the tree`);
    }
    for (const t of trees.filter((x) => !x.join)) for (const [key, ids] of t.byKey) {
      const { type, targets, built } = g.check(t, new Set(), key);
      if (type !== 'hit' || built) continue;
      const alike = ids.filter((id) => g.guessable(t, t.nodes[id]) && !t.nodes[id].affix);
      assert.deepEqual([...targets].sort(), alike.sort(), `${t.word}: ${key}`);
    }
  });

  each('hints and notes never give an answer away', () => {
    // These little words happen to be answers too, and a note can't do without them.
    const little = new Set(['to', 'for', 'in']);
    const given = (t, text) => text.split(/[^\p{L}\p{M}]+/u).filter(Boolean).flatMap(rules.within)
      .filter((w) => g.check(t, new Set(), w).type === 'hit' && !little.has(w.toLowerCase()));
    for (const t of trees) {
      assert.deepEqual(given(t, t.hint), [], `the hint for ${t.word}`);
      // The clues that make themselves say what a word means.
      for (const { gloss, word } of g.cluesFor(t)) if (gloss) assert.deepEqual(given(t, gloss), [], `${t.word}: the clue for ${word}`);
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

  each('every clue of a hint leads to an answer, and reads by itself', () => {
    for (const t of trees) {
      assert.ok(t.clues.length, `${t.word} has no clue`);
      assert.ok(!/[{}=]/.test(t.hint + t.lead), t.word);
      for (const { text, ids } of t.clues) {
        assert.ok(ids.length && ids.every((id) => g.guessable(t, t.nodes[id])), `${t.word}: ${text}`);
        assert.match(text, /^[\p{Lu}\p{Lo}\p{N}״“].*[.?!…]$/u, t.word);
        assert.ok(text.length < 130, `${t.word}: ${text}`);
      }
    }
  });

  each('everyone sees the way from the root to the puzzle word, with a gap for any answer on it', () => {
    let gaps = 0;
    for (const t of trees) {
      const { shown, score, trips } = g.replay(t, []);
      assert.equal(score, 0);
      assert.deepEqual(new Set(trips.flatMap((trip) => trip.all)), g.spine(t), t.word);
      for (const id of g.spine(t)) {
        const answer = g.guessable(t, t.nodes[id]);
        assert.equal(shown.has(id), !answer, `${t.word}: ${t.nodes[id].form}`);
        if (!answer) continue;
        gaps++;
        assert.ok(g.remember(t, [t.nodes[id].form]).score > 0, `${t.word}: ${t.nodes[id].form} can still be found`);
      }
    }
    assert.ok(gaps);
  });

  each('the light goes from the root down through everything that a word once was', () => {
    for (const t of trees) for (const id of g.answers(t)) {
      const { up, rise, down } = g.descent(t, [id]);
      assert.deepEqual([up, rise], [[t.trunk.at(-1)], []]);
      const way = [...up, ...down.flat()];
      assert.equal(way.at(-1), id);
      way.slice(1).forEach((n, i) => assert.equal(t.nodes[n].parent, way[i], `${t.word}: ${t.nodes[id].form}`));
    }
  });

  each('a journey through an answer that isn’t found yet leaves it a gap', () => {
    let through = 0;
    for (const t of trees) for (const n of t.nodes.filter((x) => x.card && g.guessable(t, x))) {
      const { found, shown, trips } = g.remember(t, [n.form]);
      for (const id of trips.at(-1).all) {
        if (found.has(id) || !g.guessable(t, t.nodes[id])) { assert.ok(shown.has(id)); continue; }
        through++;
        assert.ok(!shown.has(id), `${t.word}: ${t.nodes[id].form}`);
      }
    }
    assert.ok(through);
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

  each('nearly every tree has an answer in the top half of the tiers', () => {
    const without = trees.filter((t) => !g.answers(t).some((id) => g.tierOf(rules, g.pointsFor(t, g.alike(t, id))) > 2)).map((t) => t.word);
    assert.ok(without.length <= trees.length / 50, without.join(', '));
  });

  each('the drawing has the way up, every word with a card, and all that they hang from', () => {
    for (const t of trees) {
      const ids = g.whole(t);
      for (const id of [...g.spine(t), ...g.carded(t)]) assert.ok(ids.has(id), t.word);
      for (const id of ids) assert.ok(t.nodes[id].parent < 0 || ids.has(t.nodes[id].parent), `${t.word}: ${t.nodes[id].form}`);
      assert.ok([...ids].every((id) => !t.nodes[id].extra), t.word);
    }
  });
}

test('the editions say the same things, each in its own language', () => {
  const names = (o) => Object.keys(o).sort();
  assert.deepEqual(names(HE.text), names(EN.text));
  assert.deepEqual(names(HE.text.page), names(EN.text.page));
  assert.deepEqual(HE.text.learn.map(names), EN.text.learn.map(names));
  for (const [key, value] of Object.entries(EN.text)) assert.equal(typeof HE.text[key], typeof value, key);
  assert.deepEqual(names(HE.text.act), names(EN.text.act));
  // Every line, with numbers in it that tend to go wrong. English words would show up in the Hebrew ones.
  const word = { textContent: 'x' };
  const affixes = [{ textContent: 'x-' }, { textContent: '-x' }];
  const lines = (text, some) => [1, 2, 11].flatMap((n) => [
    ...Object.values(text).filter((v) => typeof v === 'string'), ...Object.values(text.act), ...text.opening, ...text.bonus, ...text.nothing, ...text.self, ...text.phrase,
    ...text.learn.flatMap(({ text: line, next, list }) => [line, next, ...(list ? [...list(true), ...list(false)] : [])]),
    text.place(n, 3), text.treeOf(''), ...text.before(n), text.leaves(n), text.look(some), text.letters({ first: some, long: n }), text.paid(n),
    text.elsewhere({ form: some, language: some, gloss: some }), text.elsewhere({ form: some, language: some, gloss: '' }),
    ...['near', 'repeatBuilt', 'foreign', 'corrected'].flatMap((key) => text[key](word, some)), ...affixes.flatMap((form) => [...text.affix(form), ...text.sharesAffix(some, form)]),
    ...['repeat', 'shown', 'again', 'maybe', 'unknown', 'didYouMean', 'fits', 'uncovered', 'given'].flatMap((key) => text[key](word)),
    text.half(some), text.uncover(n),
    ...['OE', '1300s', '1864', '1300'].flatMap((date) => (text === EN.text ? text.since(EN.rules.dated(date).text) : [])),
    ...['T', 'M', 'B', 'N', '1893', 'c1900'].flatMap((date) => (text === HE.text ? text.since(HE.rules.dated(date).text) : [])),
    ...[1, 2, 3, 4].flatMap((rank) => [text.tier(rank), text.tier(rank, n)]),
    text.reconstructed(some), text.halves(some, some), ...['borrowed', 'built', 'grown'].map((how) => text.origin(how, some, some)),
    text.spoken(some, some), text.spoken(some, ''), text.spelled(some, some), text.notation(some, some), text.issue(n), text.later(n), text.total(n), text.wordScore(some, n), text.bar(0, 24, n, false),
    ...text.share({ day: n, score: n, beat: n, rounds: [] }), ...text.share({ day: n, score: n, beat: null, rounds: [] }),
    ...[true, false].flatMap((yes) => [
      text.chip(some, yes), text.distance({ away: n, mine: yes }), text.distance({ away: 0, mine: yes }),
      text.first(yes), text.standing({ place: n, players: n + 1, today: yes, again: false }), text.standing({ place: n, players: 12, today: true, again: yes }), text.chart(yes), text.tomorrow(yes),
      text.ahead({ share: yes ? n : 0, best: n, average: n, today: yes }), text.dayName(n, yes), text.played(yes ? n : 0, 12, 147), text.played(n, 147, 147), text.bar(0, 24, n, true, yes),
      text.rematch({ now: n, was: yes ? 2 : 0 }), text.sound(yes), ...text.rarest({ word, start: some, players: n, among: 12, mine: yes }), ...text.rarestHidden({ start: some, players: n, among: 12, place: 1 }, word),
    ]),
  ]).filter((part) => part !== word && !affixes.includes(part));
  for (const line of [...lines(HE.text, 'אבג'), ...Object.values(HE.text.page).map((s) => s.replace(/<[^>]+>/g, ''))]) {
    assert.equal(typeof line, 'string');
    assert.doesNotMatch(line, /undefined|null|NaN|\[object/);
    assert.doesNotMatch(line.replace(/Balashon|wordfreq|CC BY-SA/g, ''), /[a-z]/i);
  }
  for (const line of [...lines(EN.text, 'abc'), ...Object.values(EN.text.page)]) {
    assert.equal(typeof line, 'string');
    assert.doesNotMatch(line, /undefined|null|NaN|\[object|[א-ת]/);
  }
  for (const { text } of [EN, HE]) for (const line of [...lines(text, ''), ...Object.values(text.page)]) assert.doesNotMatch(line, /\bstor(y|ies)\b|סיפור|מספרים|מספרת/i);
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
