// Both editions of the game, ready for the tests.

import * as english from '../public/js/en/words.js';
import { LEXICON as ENGLISH_LEXICON } from '../public/js/en/lexicon.js';
import { RULES as ENGLISH_RULES } from '../public/js/en/rules.js';
import { LISTS as ENGLISH_LISTS } from '../public/js/en/lists.js';
import { TEXT as ENGLISH_TEXT } from '../public/js/en/text.js';
import * as hebrew from '../public/js/he/words.js';
import { LEXICON as HEBREW_LEXICON } from '../public/js/he/lexicon.js';
import { RULES as HEBREW_RULES } from '../public/js/he/rules.js';
import { LISTS as HEBREW_LISTS } from '../public/js/he/lists.js';
import { TEXT as HEBREW_TEXT } from '../public/js/he/text.js';
import assert from 'node:assert/strict';
import * as g from '../public/js/game.js';

Object.assign(ENGLISH_RULES, ENGLISH_LISTS);
Object.assign(HEBREW_RULES, HEBREW_LISTS);

/** `puzzles` are the trees that have a day. `trees` has those in RESERVE too: they have to stay sound, since wrong answers come from them. */
function edition(name, { WORDS, RESERVE = '', DEMO, LEARN }, lexicon, rules, text) {
  const puzzles = g.parse(WORDS, rules, lexicon);
  const trees = [...puzzles, ...g.parse(RESERVE, rules, lexicon)];
  const tree = (word) => trees.find((t) => t.word === word);
  const check = (word, guess, found = new Set()) => g.check(tree(word), found, guess);
  const worth = (word, guess) => {
    const r = check(word, guess);
    assert.equal(r.type, 'hit', `${word}: ${guess}`);
    return g.bonusFor(tree(word), r.targets);
  };
  return { name, words: WORDS, demo: g.parse(DEMO, rules), learn: g.parse(LEARN, rules)[0], lexicon, rules, text, puzzles, trees, tree, check, worth };
}

export const EN = edition('English', english, ENGLISH_LEXICON, ENGLISH_RULES, ENGLISH_TEXT);
export const HE = edition('Hebrew', hebrew, HEBREW_LEXICON, HEBREW_RULES, HEBREW_TEXT);
export const forms = (t, ids) => ids.map((id) => t.nodes[id].form);

// No puzzle has two roots, since that sets two trees on the screen at once. But the rules allow it.
export const TWO = `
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
