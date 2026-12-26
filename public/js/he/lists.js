// The long lists of words that exist. Only a word that somebody has typed is looked up in them, so the page fetches this file in the
// background, and puts what's in it into RULES (see rules.js). `plain` are common words that look like an answer and aren't.

import { PLAIN } from './plain.js';
import { KNOWN } from './known.js';
import { filter } from '../known.js';

const exists = filter(KNOWN);
/** A word is known with "and", "the" and their like in front of it too. */
const knows = (key) => exists(key) || (/^[ומשהכלב]/.test(key) && key.length > 3 && knows(key.slice(1)));

export const LISTS = { plain: PLAIN, knows };
