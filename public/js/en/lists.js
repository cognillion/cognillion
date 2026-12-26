// The long lists of words that exist. Only a word that somebody has typed is looked up in them, so the page fetches this file in the
// background, and puts what's in it into RULES (see rules.js). `plain` are common words that look like an answer and aren't.

import { PLAIN } from './plain.js';
import { KNOWN } from './known.js';
import { filter } from '../known.js';

export const LISTS = { plain: PLAIN, knows: filter(KNOWN) };
