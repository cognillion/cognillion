// The rules: reading the word list, checking guesses, rarity, scoring, and choosing the day's words.
// The page and the Cloudflare Worker both import this file, so they always agree on a score.
// It serves every edition of the game. What is particular to one language is in its folder: en/ or he/.

export const ROUNDS = 7;
export const SECONDS = 60;
const POINTS_PER_SECOND = 20; // right answers win more time: a second for every so many points
// The journey itself earns a little. A word earns most: by rarity, times how many steps away it is.
export const BRANCH_POINTS = 1;
export const WORD_POINTS = 2;
export const CARD_POINTS = 50; // for finding a word that has a card of its own
const RARITY_POINTS = [10, 200]; // for the most familiar word and for the rarest
const NEAREST = 0.25; // what's left of a word's points when it's one step from the puzzle word, or built on another word
// By what a word is worth all told. The best come first.
export const TIERS = [
  { from: 185, leaves: 4 }, // a hidden gem
  { from: 150, leaves: 3 }, // rare
  { from: 105, leaves: 2 }, // uncommon
  { from: 0, leaves: 1 }, // familiar
];

const LETTERS = {
  ß: 'ss', æ: 'ae', œ: 'oe', ø: 'o', þ: 'th', ð: 'd', ł: 'l', đ: 'd', ı: 'i', ς: 'σ',
  ך: 'כ', ם: 'מ', ן: 'נ', ף: 'פ', ץ: 'צ', װ: 'וו', ױ: 'וי', ײ: 'יי', // Hebrew: final letters, and Yiddish pairs
};

/** Reduce a word to bare letters, so "Être", "être" and "etre" all compare equal. Hebrew loses its vowel points. */
export function normalize(text) {
  return String(text)
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[ßæœøþðłđıςךםןףץװױײ]/g, (c) => LETTERS[c])
    .replace(/[^\p{Ll}\p{Lo}\p{Nd}]/gu, '');
}

const list = (text) => text.split(',').map((s) => s.trim()).filter(Boolean);

/**
 * Turn the word-list text into trees. Throws, naming the line, if the text is malformed.
 * `rules` is the edition's own rules.js, and `lexicon` (from its lexicon.js) adds word frequencies and many more
 * accepted answers. Only words of the edition's own language are answers. The others are there to show how those
 * hang together.
 */
export function parse(source, rules, lexicon = {}) {
  const { language, languages, script } = rules;
  const trees = [];
  let tree = null;
  let stack = [];
  let side = 0; // 1 while reading the second half of a word made of two

  source.split('\n').forEach((raw, i) => {
    const line = raw.trimEnd();
    if (!line.trim()) return;
    const fail = (why) => {
      throw new Error(`words.js, "${line.trim()}" (line ${i + 1} of the list): ${why}`);
    };

    if (line.startsWith('# ')) {
      tree = { rules, word: line.slice(2).trim(), hint: '', nodes: [], decoys: [], others: new Set(), also: [], affixes: [], start: -1, join: null };
      trees.push(tree);
      stack = [];
      side = 0;
      return;
    }
    if (!tree) fail('comes before the first "# word"');

    // The word that a "+" or "/" line is about: "ne", or "ne (Latin)" if several words are spelled ne.
    const named = (text, lang) => {
      const [, form, from = lang] = text.match(/^(.*?)(?: \((.+)\))?$/);
      const same = tree.nodes.findIndex((n) => n.form === form && n.lang === from);
      const id = same < 0 ? tree.nodes.findIndex((n) => n.form === form) : same;
      if (id < 0) fail(`"${text}" isn't on this tree above this line`);
      return id;
    };

    if (line.startsWith('/ ')) {
      const [affixes, under = '', fine = ''] = line.slice(2).split('|').map((x) => x.trim());
      for (const form of list(affixes)) {
        if (!/^-?\p{L}+-?$/u.test(form) || form.startsWith('-') === form.endsWith('-')) fail(`write "${form}" with a hyphen at one end`);
        tree.affixes.push({ form, key: normalize(form), under: named(under), fine: list(fine).map((w) => ({ key: normalize(w), longer: w.endsWith('*') })) });
      }
      return;
    }

    if (line.startsWith('+ ')) {
      const [under, lang, words] = line.slice(2).split('|').map((x) => x.trim());
      const parent = named(under, lang);
      if (!languages.has(lang)) fail(`unknown language "${lang}"`);
      for (const form of list(words ?? '')) tree.also.push({ form, lang, parent });
      return;
    }

    if (line.startsWith('? ')) {
      tree.hint = line.slice(2).trim();
      return;
    }

    if (line.startsWith('! ')) {
      const bar = line.indexOf('|');
      if (bar < 0) fail('needs a "|" and a reason');
      const [form, aliases = ''] = line.slice(2, bar).split('=');
      // A second "|" makes it a twin: a word that is spelled like one on the tree but means something else.
      // "! word = forms | what it means | what to say if that is the one meant"
      const [first, second, ...rest] = line.slice(bar + 1).split('|').map((s) => s.trim());
      const twin = second !== undefined;
      if (twin && (!first || !second || rest.length)) fail('a twin has "| meaning | note" and nothing more');
      tree.decoys.push({
        keys: [...list(form), ...list(aliases)].map(normalize),
        word: list(form)[0],
        mean: twin ? first : '',
        note: twin ? second : first,
      });
      return;
    }

    if (line.startsWith('- ')) {
      for (const form of list(line.slice(2))) tree.others.add(normalize(form));
      return;
    }

    const indent = line.length - line.trimStart().length;
    if (indent % 2) fail('indent with two spaces per level');
    const depth = indent / 2;
    if (depth > stack.length) fail('has no ancestor above it');
    if (depth === 0 && tree.nodes.length) {
      if (side || tree.start < 0) fail('a puzzle can have two roots at most, the puzzle word under the first');
      side = 1;
    }

    if (line.trim().startsWith('> ')) {
      const form = line.trim().slice(2).trim();
      const child = tree.nodes.find((n) => n.side === 0 && n.form === form);
      if (!side || !depth || tree.join) fail('belongs once, in the second half of a puzzle');
      if (!child || !lineage(tree, tree.start).includes(child.id)) fail(`"${form}" isn't an ancestor of ${tree.word}`);
      tree.join = { child: child.id, parent: stack[depth - 1] };
      return;
    }

    const [formPart, lang = '', meaning = '', card = ''] = line.trim().split('|').map((s) => s.trim());
    if (!languages.has(lang)) fail(`unknown language "${lang}"`);
    const [formRaw, aliasRaw = ''] = formPart.split('=').map((s) => s.trim());
    const borrowed = formRaw.startsWith('~');
    const form = borrowed ? formRaw.slice(1) : formRaw;
    // One in quotation marks isn't a spelling but a sound.
    const spoken = list(aliasRaw).find((a) => /^“.+”$/.test(a));
    const aliases = list(aliasRaw).filter((a) => a !== spoken);

    const node = {
      id: tree.nodes.length,
      parent: depth ? stack[depth - 1] : -1,
      depth,
      side,
      kids: [],
      form,
      lang,
      family: languages.get(lang).family,
      gloss: meaning,
      card, // what the card says about it
      freq: null, // how common the word is, once it has been measured
      borrowed,
      reconstructed: form.startsWith('*') || Boolean(languages.get(lang).root), // never written down as it stands
      // How it sounds, in letters the player can read. A word in another alphabet has that first among its aliases.
      said: spoken?.slice(1, -1) ?? (!script.test(form) && script.test(aliases[0] ?? '') ? aliases[0] : lang === language ? '' : rules.say?.(form, lang) ?? ''),
      aliases,
      keys: [form, ...aliases].map(normalize),
    };
    tree.nodes.push(node);
    if (depth) tree.nodes[node.parent].kids.push(node.id);
    stack = [...stack.slice(0, depth), node.id];
    if (tree.start < 0 && lang === language && form === tree.word) tree.start = node.id;
  });

  for (const t of trees) {
    if (t.start < 0) throw new Error(`words.js: "${t.word}" has no "${t.word} | ${language}" line`);
    t.trunk = lineage(t, t.start); // the start word and its ancestors, start first
    t.trunks = [t.trunk];
    if (t.nodes.some((n) => n.side) !== Boolean(t.join)) throw new Error(`words.js: "${t.word}" has a second root, but no "> word" line to join it to the first`);
    if (t.join) joinHalves(t);
    t.curated = t.nodes.length;
    if (lexicon[t.word]) addLexicon(t, lexicon[t.word]);
    addAlso(t);
    if (t.join) addGhost(t);
    for (const n of t.nodes) {
      n.steps = stepsTo(t, n);
      n.derived = isDerived(t, n);
      n.affix = affixOf(t, n);
    }
    index(t);
  }
  return trees;
}

/**
 * A word made of two, like window from wind and eye, has two roots. Its two halves meet at one
 * word, the child of both. Put the second half at such a height that it can join there, and
 * give it a trunk of its own: from the puzzle word to the join, then up the second half.
 */
function joinHalves(tree) {
  const { child, parent } = tree.join;
  const shift = tree.nodes[child].depth - 1 - tree.nodes[parent].depth;
  for (const n of tree.nodes) if (n.side) n.depth += shift;
  tree.trunks.push([...tree.trunk.slice(0, tree.trunk.indexOf(child) + 1), ...lineage(tree, parent)]);
}

/**
 * Every branch on the drawing belongs to the word at its lower end. The joined word has two
 * branches above it, so the second belongs to a ghost: an unseen, wordless node in the same place.
 */
function addGhost(tree) {
  const { child, parent } = tree.join;
  const { depth, lang, family, borrowed } = tree.nodes[child];
  const id = tree.nodes.length;
  tree.nodes.push({
    id, parent, depth, side: 1, kids: [], form: '', lang, family, gloss: '', card: '', freq: null,
    borrowed, reconstructed: true, ghost: true, said: '', aliases: [], keys: [],
  });
  tree.nodes[parent].kids.push(id);
  tree.join.ghost = id;
}

/** How many branches lie between the puzzle word and this one, by the shortest way. */
function stepsTo(tree, n) {
  if (n.ghost) return tree.trunk.indexOf(tree.join.child);
  const path = lineage(tree, n.id);
  const trunk = tree.trunks[n.side];
  const meet = path.find((id) => trunk.includes(id));
  return trunk.indexOf(meet) + path.indexOf(meet);
}

/**
 * Was this extra word made from another word of its own language, as windmill was from wind? Or borrowed
 * from one that was? They're easy to think of by the dozen, so they count as a single step.
 */
function isDerived(tree, n) {
  for (let m = n; m?.extra; m = tree.nodes[m.parent]) {
    const from = tree.nodes[m.parent];
    if (m.built && from.lang === m.lang) return true;
    // Waterfall may be listed under Old English wæter, beside water. It's a compound all the same.
    if (m.family !== 'germanic' || from.family !== 'germanic') continue;
    const whole = m.keys[0];
    const parts = from.kids.map((id) => tree.nodes[id]).filter((k) => k.lang === m.lang).map((k) => k.keys[0] ?? '');
    if (parts.some((part) => part.length > 2 && part.length < whole.length - 2 && (whole.startsWith(part) || whole.endsWith(part)))) return true;
  }
  return false;
}

const carries = ({ form, key }, word) => (form.endsWith('-') ? word.startsWith(key) : word.endsWith(key));

/** The common prefix or suffix (a "/" line) that is all this word has to do with the puzzle word, if any. */
function affixOf(tree, n) {
  if (!tree.affixes.length || n.ghost) return null;
  const path = lineage(tree, n.id);
  if (path.includes(tree.start) || (tree.join && path.includes(tree.join.child))) return null;
  return tree.affixes.find((a) => path.includes(a.under) && n.keys.some((k) => carries(a, k)
    && !a.fine.some((f) => (f.longer ? k.startsWith(f.key) : k === f.key)))) ?? null;
}

function addExtra(tree, { form, lang, parent, freq = null, borrowed = false, built = false }) {
  const id = tree.nodes.length;
  tree.nodes.push({
    id, parent, depth: tree.nodes[parent].depth + 1, side: tree.nodes[parent].side, kids: [], form, lang, family: tree.rules.languages.get(lang).family,
    gloss: '', card: '', freq, borrowed, built, extra: true, reconstructed: false, said: '',
    aliases: [], keys: [normalize(form)],
  });
  tree.nodes[parent].kids.push(id);
}

function addLexicon(tree, { freq, extra }) {
  if (freq.length !== tree.curated) {
    throw new Error(`"${tree.word}" changed in words.js. Run the tool that makes lexicon.js again.`);
  }
  tree.nodes.forEach((n, i) => { n.freq = freq[i]; });
  for (const line of extra.split('\n')) {
    if (!line) continue;
    const [raw, parent, zipf] = line.split('|');
    const borrowed = raw[0] === '~';
    const built = raw[0] === '+';
    addExtra(tree, { form: borrowed || built ? raw.slice(1) : raw, lang: tree.rules.language, parent: Number(parent), freq: Number(zipf), borrowed, built });
  }
}

/** The "+" lines, for any words the lexicon hasn't already added. */
function addAlso(tree) {
  for (const { form, lang, parent } of tree.also) {
    if (tree.nodes.some((n) => n.lang === lang && normalize(n.form) === normalize(form))) continue;
    const same = tree.nodes[parent].family === tree.rules.languages.get(lang).family;
    addExtra(tree, { form, lang, parent, built: same, borrowed: !same });
  }
}

/** Look-up tables, so a guess is found at once among hundreds of words. */
function index(tree) {
  const { language, loose } = tree.rules;
  tree.byKey = new Map(); // the possible answers: spelling -> nodes
  tree.byLoose = new Map(); // the same by a looser spelling, where the language has one
  tree.foreign = new Map(); // the other words that were really written: spelling -> language
  const file = (map, key, id) => { if (!map.get(key)?.includes(id)) map.set(key, [...map.get(key) ?? [], id]); };
  for (const n of tree.nodes) {
    if (n.reconstructed) continue;
    for (const key of n.keys) {
      if (!key) continue;
      if (n.lang !== language) { tree.foreign.set(key, n.lang); continue; }
      file(tree.byKey, key, n.id);
      if (loose?.(key)) file(tree.byLoose, loose(key), n.id);
    }
  }
}

/** A node followed by all its ancestors, ending at the root. */
export function lineage(tree, id) {
  const out = [];
  for (let n = id; n >= 0; n = tree.nodes[n].parent) out.push(n);
  return out;
}

/**
 * Can this node be a correct answer? Only a word of the edition's language can, though not the puzzle word itself,
 * nor a word that only shares a common prefix or suffix.
 */
export function guessable(tree, node) {
  if (node.lang !== tree.rules.language || node.reconstructed || node.keys.includes(normalize(tree.word))) return false;
  return !(node.affix && carries(node.affix, node.keys[0])) && !(node.extra && tree.rules.prefixes.has(node.keys[0]));
}

/**
 * Nodes the guess is an ordinary form of, such as a plural. Failing that, where a language can be spelled with
 * more letters or fewer, nodes it only has more or fewer of those than, unless it's a common word in its own right.
 */
function formsOf(tree, key) {
  const { stems, loose, plain } = tree.rules;
  const all = (map, keys) => [...new Set(keys.flatMap((k) => map.get(k) ?? []))];
  const forms = all(tree.byKey, stems(key));
  if (forms.length || !loose || plain.has(key)) return forms;
  return [key, ...stems(key)].filter(loose).flatMap((k) => (tree.byLoose.get(loose(k)) ?? [])
    .filter((id) => tree.nodes[id].keys.some((form) => loose(form) === loose(k) && (isPartOf(form, k) || isPartOf(k, form)))))
    .filter((id, i, ids) => ids.indexOf(id) === i);
}

/** Is `a` just `b` with some letters left out? */
function isPartOf(a, b) {
  let i = 0;
  for (const letter of b) if (letter === a[i]) i++;
  return i === a.length;
}

/**
 * Judge a guess. `found` is the set of node ids already found, and `shown` of all those on the drawing:
 * a word can't be copied from there.
 * One spelling can be several words at once; all of them come back in `targets`.
 * `meaning` is for a spelling that is also a twin, a word of another meaning that isn't on the tree. By default the
 * word on the tree is meant. 'ask' gives back `{ type: 'which' }` for the player to choose, and 'other' the twin.
 */
export function check(tree, found, guess, shown = found, plain = tree.rules.plain, meaning = 'tree') {
  const key = normalize(guess);
  if (!key) return { type: 'empty' };
  const exact = tree.byKey.get(key);
  // A twin only speaks up if the guess isn't also a form of a word on the tree, such as its plural.
  const aside = (list) => {
    const d = list.find((x) => x.keys.includes(key));
    return d && !(d.mean && formsOf(tree, key).some((id) => guessable(tree, tree.nodes[id]))) ? d.note : undefined;
  };
  if (key === normalize(tree.word)) return { type: 'self' };
  if (!exact && aside(tree.decoys)) return { type: 'decoy', note: aside(tree.decoys) };
  if (!exact && tree.others.has(key)) return { type: 'miss' };

  const matches = exact ?? formsOf(tree, key);
  const affix = (id) => { const a = tree.nodes[id].affix; return a && carries(a, key) ? a : null; };
  const bare = tree.rules.prefixes.has(key) && matches.every((id) => tree.nodes[id].extra);
  const right = matches.filter((id) => !bare && !affix(id) && guessable(tree, tree.nodes[id]));
  const old = right.filter((id) => found.has(id));
  if (old.length) return { type: 'repeat', ids: old };
  // Latin, and forms nobody wrote down, can be copied too. But if the guess is also right, let it be right.
  const there = [...shown].filter((id) => right.includes(id) || (!right.length && id !== tree.start && tree.nodes[id].keys.includes(key)));
  if (there.length) return { type: 'shown', ids: there };
  if (right.length) {
    const twins = tree.decoys.filter((d) => d.mean && d.keys.includes(key));
    if (twins.length && meaning === 'other') return { type: 'decoy', note: twins[0].note };
    if (twins.length && meaning === 'ask') return { type: 'which', twins, ids: right };
    // A journey goes up one half of the word only. If both have this spelling, take the half with a card.
    const { side } = tree.nodes[right.find((id) => tree.nodes[id].card) ?? right[0]];
    return { type: 'hit', targets: right.filter((id) => tree.nodes[id].side === side), form: !exact };
  }
  const shared = matches.map(affix).find(Boolean);
  if (shared || bare) return { type: 'affix', form: shared?.form ?? `${key}-`, alone: !shared || shared.key === key };
  if (matches.length) return { type: 'self' };
  // A common word is only wrong: it isn't a misspelling, nor a try at Latin.
  if (plain.has(key)) return { type: 'miss' };
  if (tree.foreign.has(key)) return { type: 'foreign', lang: tree.foreign.get(key) };
  return { type: 'miss' };
}

/** Does this text give away an answer that isn't on the drawing yet? */
export function tells(tree, shown, text) {
  return text.split(/[^\p{L}\p{M}]+/u).filter(Boolean).flatMap(tree.rules.within).some((word) => check(tree, shown, word).type === 'hit');
}

const TRANSLATION = 20; // letters; a longer one is cut at a comma

/**
 * A short translation to stand under a foreign word on the drawing, or '' if there's nothing to add.
 * During a round, pass `shown`: whatever would give away an answer is left out until it's found.
 */
export function translation(tree, node, shown = null) {
  if (node.lang === tree.rules.language) return '';
  const fine = node.gloss.split(', ').filter((part) => part && !(shown && tells(tree, shown, part)));
  let short = fine.shift() ?? '';
  for (const part of fine) {
    if (short.length + part.length + 2 > TRANSLATION) break;
    short += `, ${part}`;
  }
  return short;
}

/** How to say a foreign word, or '' if it's plain from how it's written. Like a translation, it waits if it would give an answer away. */
export const pronunciation = (tree, node, shown = null) => (shown && tells(tree, shown, node.said) ? '' : node.said);

/**
 * How to show a word: `face` is what the player can read aloud, and `aside` how it's really written, if that differs.
 * A form that nobody ever wrote has no real spelling, only the one linguists use, and that is on its card.
 */
export function written(tree, node, sound = node.said) {
  if (!sound) return { face: node.form, aside: '' };
  return node.form.startsWith('*') ? { face: `*${sound}`, aside: '' } : { face: sound, aside: node.form };
}

/**
 * The journey for a correct guess: `up` from the start word to the common ancestor,
 * then `down` in steps. Each step lists every node reached at that moment, because
 * a spelling shared by several languages travels down several branches at once.
 * `rise` names the branch climbed to leave each word in `up`, and `all` is everything to draw.
 */
export function journey(tree, targets) {
  const trunk = tree.trunks[tree.nodes[targets[0]].side];
  let top = 0;
  const down = [];
  for (const target of targets) {
    const path = lineage(tree, target);
    const meet = path.find((id) => trunk.includes(id));
    top = Math.max(top, trunk.indexOf(meet));
    path.slice(0, path.indexOf(meet)).reverse().forEach((id, i) => {
      down[i] ??= [];
      if (!down[i].includes(id)) down[i].push(id);
    });
  }
  const up = trunk.slice(0, top + 1);
  const rise = up.slice(0, -1).map((id, i) => branchBetween(tree, id, up[i + 1]));
  return { up, rise, down, all: [...new Set([...up, ...rise, ...down.flat()])] };
}

/** The branch from a word up to its parent. They go by the node at their lower end, or by the ghost there. */
export const branchBetween = (tree, lower, upper) => (tree.nodes[lower].parent === upper ? lower : tree.join.ghost);

/** The puzzle word's own line, or both its lines: everything that must be drawn for the rest to hang from. */
export const spine = (tree) => new Set([...tree.trunks.flat(), ...(tree.join ? [tree.join.ghost] : [])]);

// ---- Rarity ----

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/**
 * Rarity from word statistics alone, 0 to 100. Frequencies are on the Zipf scale: 5.3, as everyday as "horse"
 * or "break", is 0, and 0.8, a word most people never meet, is 100.
 */
export function measuredRarity(node) {
  // Not measured yet: take it for a middling word. Measured, and found nowhere: very rare.
  const zipf = node.freq || (node.freq === null ? 4.2 : 1.5);
  return clamp(((5.3 - zipf) / 4.5) * 100, 0, 100);
}

/** A name for a node that survives edits to the word list. */
export const nodeKey = (node) => `${node.lang}|${node.form}`;

const CROWD_WEIGHT = 30; // how many players it takes for their answers to count as much as the statistics

/**
 * Rarity, 0 to 100: word statistics, blended with how many past players found the word.
 * `tree.crowd` is { plays, finds: { nodeKey: players } }, set by applyCrowd.
 */
export function rarity(tree, id) {
  const node = tree.nodes[id];
  const measured = measuredRarity(node);
  const { plays = 0, finds = {} } = tree.crowd ?? {};
  if (!plays) return measured;
  const share = ((finds[nodeKey(node)] ?? 0) + 0.5) / (plays + 1);
  // Found by 4 in 10 players or more: 0. Found by 1 in 500 or fewer: 100.
  const crowd = clamp((Math.log(share / 0.4) / Math.log(0.002 / 0.4)) * 100, 0, 100);
  return (measured * CROWD_WEIGHT + crowd * plays) / (CROWD_WEIGHT + plays);
}

export function applyCrowd(trees, crowd) {
  for (const t of trees) t.crowd = crowd?.[t.word] ?? null;
}

export const tierOf = (points) => TIERS.find((t) => points >= t.from);

const rarityPoints = (value) => {
  const [low, high] = RARITY_POINTS;
  return Math.round((low + ((high - low) * value) / 100) / 5) * 5;
};

/**
 * What a guess earns on arrival: its rarity, shrunk the fewer steps it is from the puzzle word, plus a bonus for
 * a word with a card. A spelling shared by several words is as rare as the most familiar of them.
 */
export function bonusFor(tree, targets) {
  const nodes = targets.map((id) => tree.nodes[id]);
  const value = Math.min(...targets.map((id) => rarity(tree, id)));
  const steps = Math.max(...nodes.map((n) => n.steps));
  const closeness = nodes.every((n) => n.derived) ? 0 : Math.min(1, (steps - 1) / (tree.rules.far - 1));
  const points = rarityPoints(value) * (NEAREST + (1 - NEAREST) * closeness);
  const base = Math.max(5, Math.round(points / 5) * 5);
  const best = nodes.find((n) => n.card) ?? nodes.reduce((a, b) => (rarity(tree, b.id) < rarity(tree, a.id) ? b : a));
  const card = best.card ? CARD_POINTS : 0;
  return { id: best.id, steps, base, card, bonus: base + card };
}

// ---- Scoring ----

/** Points for one correct guess: what the word is worth, plus a little for every step on the way. */
export function pointsFor(tree, targets) {
  const { up, down } = journey(tree, targets);
  const steps = up.length - 1 + down.reduce((n, stage) => n + stage.length, 0);
  return steps * (BRANCH_POINTS + WORD_POINTS) + bonusFor(tree, targets).bonus;
}

/** Everything that typing this word would find: the same spelling may be several words. */
export function alike(tree, id) {
  const { targets = [] } = check(tree, new Set(), tree.nodes[id].form);
  return targets.includes(id) ? targets : [id];
}

/**
 * The time a round's points have won so far, in whole seconds. Counting it for the round, not for each word,
 * lets small answers add up: ten poor ones win as much time as one good one.
 */
export const secondsFor = (points) => Math.floor(points / POINTS_PER_SECOND);

// ---- Help ----
// A player who is stuck can have part of the tree uncovered. Whatever is uncovered earns nothing.
// It's kept among the round's guesses, as ">" for the puzzle word's own line, or ">" and the name of a word.

const HELP = '>';
export const isHelp = (guess) => guess.startsWith(HELP);

/** What to uncover next: first the line from the puzzle word up to its roots, then one answer after another. Or null. */
export function nextHelp(tree, shown) {
  if ([...spine(tree)].some((id) => !shown.has(id))) return HELP;
  const trunk = spine(tree);
  // A word on a branch that's still missing helps most, and an easy one: the gems are for the player to find.
  const offshoot = (id) => lineage(tree, id).find((n, i, path) => trunk.has(path[i + 1]));
  const left = carded(tree).filter((id) => !shown.has(id) && !tree.nodes[id].affix && guessable(tree, tree.nodes[id]))
    .map((id) => ({ id, open: shown.has(offshoot(id)), points: pointsFor(tree, [id]) }))
    .sort((a, b) => a.open - b.open || a.points - b.points);
  return left.length ? HELP + nodeKey(tree.nodes[left[0].id]) : null;
}

/** The journeys that uncover it: one up each half of the puzzle word, or one to the word. */
export function helpTrips(tree, help) {
  if (help === HELP) return tree.trunks.map((trunk) => ({ ...journey(tree, [trunk.at(-1)]), targets: [] }));
  const node = tree.nodes.find((n) => HELP + nodeKey(n) === help);
  return node ? [{ ...journey(tree, [node.id]), targets: [], word: node.id }] : [];
}

/** Replay a round's guesses from scratch. Wrong, repeated and copied guesses score nothing. */
export function replay(tree, guesses) {
  const found = new Set();
  const shown = new Set([tree.start]);
  const accepted = [];
  const trips = []; // everything that was drawn, in order
  let score = 0;
  for (const guess of guesses) {
    if (isHelp(guess)) {
      for (const trip of helpTrips(tree, guess)) {
        trip.all.forEach((id) => shown.add(id));
        trips.push(trip);
      }
      continue;
    }
    const { type, targets } = check(tree, found, guess, shown);
    if (type !== 'hit') continue;
    const points = pointsFor(tree, targets);
    score += points;
    const trip = { ...journey(tree, targets), targets, spelling: guess };
    trip.all.forEach((id) => shown.add(id));
    trips.push(trip);
    targets.forEach((id) => found.add(id));
    accepted.push({ guess, targets, points });
  }
  return { score, found, shown, accepted, trips };
}

// ---- The look back ----

/** Every word with a card of its own, the puzzle word first. */
export const carded = (tree) => [tree.start, ...tree.nodes.filter((n) => n.card && n.id !== tree.start).map((n) => n.id)];

/**
 * The words to build the tree of answers from, the most wanted first: the player's finds, then the other words with
 * cards, the best of each first. The page shows as many as can be read.
 */
export function highlights(tree, found) {
  const worth = new Map();
  const value = (id) => {
    if (!worth.has(id)) worth.set(id, guessable(tree, tree.nodes[id]) ? pointsFor(tree, alike(tree, id)) : 0);
    return worth.get(id);
  };
  const best = (ids) => ids.filter((id) => id !== tree.start).sort((a, b) => value(b) - value(a));
  return [...new Set([...best([...found]), ...best(carded(tree))])];
}

// ---- The daily puzzle ----

const DAY_MS = 86_400_000;
const FIRST_DAY = Date.UTC(2026, 11, 18); // puzzle no. 1

const dayNumber = (y, m, d) => Math.floor((Date.UTC(y, m, d) - FIRST_DAY) / DAY_MS) + 1;

/** Puzzle number by the player's own calendar, so it changes at their midnight. */
export const localDay = (now = new Date()) => dayNumber(now.getFullYear(), now.getMonth(), now.getDate());
export const utcDay = (now = new Date()) => dayNumber(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());

/** The seven trees for a day. The list starts over once every word has been used. */
export function treesFor(day, trees) {
  const sets = Math.floor(trees.length / ROUNDS);
  const set = (((day - 1) % sets) + sets) % sets;
  return trees.slice(set * ROUNDS, (set + 1) * ROUNDS);
}
