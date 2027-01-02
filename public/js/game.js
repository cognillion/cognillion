// The rules: reading the word list, checking guesses, rarity, scoring, and choosing the day's words.
// The page and the Cloudflare Worker both import this file, so they always agree on a score.
// It serves every edition of the game. What is particular to one language is in its folder: en/ or he/.

export const ROUNDS = 3;
// A round asks a few questions, each with three words to choose from. After them comes the bonus: one more relative that the player thinks
// of without any help, which is worth a lot.
export const PICK_POINTS = [50, 20, 10]; // for the right one of three: at once, after a wrong one, or when it's the only one left
// Being quick earns more, and being slow costs nothing: there's this much on top for the right one at once. It stays whole as long as it
// takes to read the three words, and then a point goes every second.
export const SPEED_POINTS = 25;
export const GRACE = 5; // seconds
export const BONUS = 3; // what the word of the bonus is worth is multiplied by this
export const LEAVES = 5; // how many wrong answers there are leaves for
export const LEAF_POINTS = 20; // for every leaf left at the end
export const FINDS = 5; // how many relatives there are to think of in hard mode, where nothing is asked
export const REVEAL_POINTS = 20; // what it costs to uncover a word that a card keeps back
// What a word is worth. The journey itself earns a little. The word earns most: by rarity, times how many steps away it is.
export const BRANCH_POINTS = 1;
export const WORD_POINTS = 2;
export const CARD_POINTS = 50; // for finding a word that has a card of its own
const RARITY_POINTS = [10, 200]; // for the most familiar word and for the rarest
const NEAREST = 0.25; // what's left of a word's points when it's one step from the puzzle word
// How good a find is, by what it's worth all told: familiar, uncommon, rare, or a hidden gem. Each edition's rules.js says
// from how many points, since Hebrew families are closer together.
export const GEM = 4;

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
      tree = { rules, word: line.slice(2).trim(), hint: '', lead: '', clues: [], nodes: [], decoys: [], others: new Set(), also: [], affixes: [], start: -1, join: null };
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
      for (const item of list(words ?? '')) { // "word", or "word/form/form" with other forms of it
        const [form, ...aliases] = item.split('/');
        tree.also.push({ form, aliases, lang, parent });
      }
      return;
    }

    if (line.startsWith('? ')) {
      Object.assign(tree, readHint(line.slice(2).trim()));
      return;
    }

    if (/^!!? /.test(line)) {
      const bar = line.indexOf('|');
      if (bar < 0) fail('needs a "|" and a reason');
      const [form, aliases = ''] = line.slice(line.indexOf(' '), bar).split('=');
      // A second "|" makes it a twin: a word that is spelled like one on the tree but means something else.
      // "! word = forms | what it means | what to say if that is the one meant"
      const [first, second, ...rest] = line.slice(bar + 1).split('|').map((s) => s.trim());
      const twin = second !== undefined;
      if (twin && (!first || !second || rest.length)) fail('a twin has "| meaning | note" and nothing more');
      const [told, nudge] = (twin ? second : first).split(' // ');
      tree.decoys.push({
        keys: [...list(form), ...list(aliases)].map(normalize),
        word: list(form)[0],
        mean: twin ? first : '',
        note: nudge ? `${told} ${nudge}` : told,
        told, // the note without the nudge that only helps while the round is on
        friend: twin || line.startsWith('!!'), // a false friend: many would think that it's family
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
      n.base = baseOf(t, n);
      n.affix = affixOf(t, n);
    }
    index(t);
    for (const clue of t.clues) {
      clue.ids = check(t, new Set(), clue.answer).targets;
      if (!clue.ids) throw new Error(`words.js, the hint of "${t.word}": "${clue.answer}" isn't an answer`);
    }
  }
  return trees;
}

/**
 * A text in sentences. `ends` is how one ends, with what stays of that in brackets. A pattern that looks back, (?<=…), would be shorter,
 * but iPhones before iOS 16.4 can't read those, and then nothing on the page runs: see test/files.test.js.
 */
const sentences = (text, ends) => text.replace(ends, '$1\u0003').replace(/\u0003$/, '').split('\u0003');

/**
 * A hint has its answers marked in it: "The root is about birth. Look for {a spirit in a lamp = genie} and {a garden = kindergarten}."
 * `hint` is all of it as the player reads it, `lead` the sentences without a clue, and `clues` each clue by itself,
 * in a sentence made of how its own sentence starts: "Look for a garden."
 */
export function readHint(text) {
  const clues = [];
  const lead = [];
  const marked = [];
  const hidden = text.replace(/\{(.+?) = (.+?)\}/g, (_, phrase, answer) => `\u0001${marked.push({ phrase, answer }) - 1}\u0002`);
  const show = (part) => part.replace(/\u0001(\d+)\u0002/g, (_, i) => marked[i].phrase);
  for (const sentence of sentences(hidden, /([.!?…]["”״’)]*)\s+/g)) {
    const first = sentence.indexOf('\u0001');
    if (first < 0) { lead.push(sentence); continue; }
    const [end] = sentence.match(/[.!?…]*$/);
    for (const [, i] of sentence.matchAll(/\u0001(\d+)\u0002/g)) {
      const said = sentence.slice(0, first) + marked[i].phrase + end;
      const [answer, others = ''] = marked[i].answer.split(' ~ ');
      clues.push({ text: said[0].toUpperCase() + said.slice(1), answer, others: others.split(', ').filter(Boolean) });
    }
  }
  return { hint: show(hidden), lead: lead.join(' '), clues };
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
 * The word of its own language that this extra one was made from, as windmill was from wind, or null. They're easy to
 * think of by the dozen, so they count as the word they were made from.
 */
function baseOf(tree, n) {
  for (let m = n; m?.extra; m = tree.nodes[m.parent]) {
    const from = tree.nodes[m.parent];
    if (m.built && from.lang === m.lang) return baseOf(tree, from) ?? from.id;
    // Waterfall may be listed under Old English wæter, beside water. It's a compound all the same.
    if (m.family !== 'germanic' || from.family !== 'germanic') continue;
    const whole = m.keys[0];
    const parts = from.kids.map((id) => tree.nodes[id]).filter(({ lang, keys: [part = ''] }) => (
      lang === m.lang && part.length > 2 && part.length < whole.length - 2 && (whole.startsWith(part) || whole.endsWith(part))));
    if (parts.length) return parts.reduce((x, y) => (y.keys[0].length > x.keys[0].length ? y : x)).id;
  }
  return null;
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

/** The "+" lines, for any words the lexicon hasn't already added. Their other forms are only given here. */
function addAlso(tree) {
  for (const { form, aliases, lang, parent } of tree.also) {
    const same = tree.nodes[parent].family === tree.rules.languages.get(lang).family;
    let node = tree.nodes.find((n) => n.lang === lang && normalize(n.form) === normalize(form));
    if (!node) {
      addExtra(tree, { form, lang, parent, built: same, borrowed: !same });
      node = tree.nodes.at(-1);
    }
    if (node.extra) Object.assign(node, { aliases, keys: [form, ...aliases].map(normalize) });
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
 * One spelling can be several words at once; all of them come back in `targets`. `built` is for a word that counts as the
 * one it was made from.
 * A spelling may be two words, as light is. If one of them is on the tree, that's the one that was meant, and if both are, both.
 */
export function check(tree, found, guess, shown = found, plain = tree.rules.plain) {
  const key = normalize(guess);
  if (!key) return { type: 'empty' };
  const exact = tree.byKey.get(key);
  // A twin only speaks up if the guess isn't also a form of a word on the tree, such as its plural.
  const aside = (list) => {
    const d = list.find((x) => x.keys.includes(key));
    return d && !(d.mean && formsOf(tree, key).some((id) => guessable(tree, tree.nodes[id]))) ? d : undefined;
  };
  if (key === normalize(tree.word)) return { type: 'self' };
  const trap = !exact && aside(tree.decoys);
  if (trap) return { type: 'decoy', decoy: trap, note: trap.note };
  // With "the" written onto it, as in Hebrew, it's still the puzzle word, whatever else it looks like.
  const alone = exact ? null : tree.byKey.get(tree.rules.withoutThe?.(key));
  if (alone?.every((id) => id === tree.start)) return { type: 'self' };
  if (!exact && tree.others.has(key)) return { type: 'miss' };

  const matches = exact ?? formsOf(tree, key);
  const affix = (id) => { const a = tree.nodes[id].affix; return a && carries(a, key) ? a : null; };
  const bare = tree.rules.prefixes.has(key) && matches.every((id) => tree.nodes[id].extra);
  let right = matches.filter((id) => !bare && !affix(id) && guessable(tree, tree.nodes[id]));
  // Windmill counts as wind. What is only made from the puzzle word itself is no find at all.
  const built = right.length > 0 && right.every((id) => tree.nodes[id].base !== null);
  if (built) {
    const bases = [...new Set(right.map((id) => tree.nodes[id].base))];
    right = bases.filter((id) => !affix(id) && guessable(tree, tree.nodes[id]));
    // Nor is nonuniform for onion, since uniform only shares its uni-.
    const common = right.length ? null : bases.map((id) => tree.nodes[id].affix).find(Boolean);
    if (common) return { type: 'affix', form: common.form, alone: false };
    if (!right.length) return { type: 'near' };
  }
  // Of two words spelled alike, one may have been found by another of its forms. The other can still be.
  const fresh = right.filter((id) => !found.has(id));
  if (right.length && !fresh.length) return { type: 'repeat', ids: right, built };
  // Latin, and forms nobody wrote down, can be copied too. But if the guess is also right, let it be right.
  const there = [...shown].filter((id) => fresh.includes(id) || (!right.length && id !== tree.start && tree.nodes[id].keys.includes(key)));
  if (there.length) return { type: 'shown', ids: there };
  if (right.length) {
    // A journey goes up one half of the word only. If both have this spelling, take the half with a card.
    const { side } = tree.nodes[fresh.find((id) => tree.nodes[id].card) ?? fresh[0]];
    return { type: 'hit', targets: fresh.filter((id) => tree.nodes[id].side === side), form: !exact, built };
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

const MOST_GAPS = 3;

/** A card as it can be read during the round: a list of stretches of text, with null for each word that is kept back. See gaps(). */
export const veiled = (tree, shown, text, own = null) => gaps(tree, shown, text, own).map((piece) => (typeof piece === 'string' ? piece : null));

/**
 * What a card says during the round: a list of stretches of text, and for each word that would give away an answer that isn't on the
 * drawing yet, { text, word, targets }: how it's written there, the part of that which is the answer, and which answers it is. One with too many of those stops early, at the end of a sentence.
 * What can be read off the drawing in another language is no secret: French "puis né" may stand beside puisné.
 * Nor is a word that's there already, however it's written: with "and" written onto it, or in the short spelling of a verse that
 * has vowel points. `own` is the word whose card it is: a verse there means that word, even if the short spelling is also
 * that of another one.
 */
function gaps(tree, shown, text, own) {
  const { within, loose } = tree.rules;
  const like = (key, id) => tree.nodes[id].keys.some((form) => loose(form) === loose(key) && (isPartOf(form, key) || isPartOf(key, form)));
  const there = (word) => {
    const keys = within(word).map((part) => normalize(part));
    const verse = loose && /[\u05b0-\u05bc\u05c1\u05c2]/.test(word);
    if (verse && own !== null && keys.some((key) => like(key, own))) return true;
    if (tree.byKey.has(keys[0])) return false;
    return keys.some((key) => legible.has(key)) || formsOf(tree, keys[0]).some((id) => shown.has(id)) || (verse && keys.some((key) => loose(key) && !tree.byKey.has(key) && [...shown].some((id) => like(key, id))));
  };
  const legible = new Set([...shown].flatMap((id) => [...tree.nodes[id].keys, normalize(tree.nodes[id].said)]));
  const gives = (word, before = '', after = '') => {
    if ([word, before + word, word + after].some((w) => legible.has(normalize(w)))) return null;
    const { type } = check(tree, shown, word);
    if (['repeat', 'shown', 'self'].includes(type) || there(word)) return null;
    for (const part of [word, ...tree.rules.within(word).slice(1)]) {
      const { type: kind, targets } = check(tree, shown, part);
      if (kind === 'hit') return { text: word, word: part, targets };
    }
    return null;
  };
  const out = [];
  let count = 0;
  for (const sentence of sentences(text, /([.!?…]["”״’)]*\s)/g)) {
    const pieces = sentence.split(/([\p{L}\p{M}]+)/u).map((piece, i, all) => ((i % 2 && gives(piece, all[i - 2], all[i + 2])) || piece));
    const more = pieces.filter((piece) => typeof piece !== 'string').length;
    if (out.length && count + more > MOST_GAPS) { out.push('…'); break; }
    count += more;
    out.push(...pieces);
  }
  return out.reduce((all, piece) => {
    if (typeof piece === 'string' && typeof all.at(-1) === 'string') all.push(all.pop() + piece);
    else if (piece !== '') all.push(piece);
    return all;
  }, []);
}

/**
 * The card of a find as it stands now. Of the words that are kept back, the ones the player paid for are { text, given: true }, and those
 * that a question will still ask about { text, soon: true }: they turn up by themselves. Any other can be uncovered with the move "?" + word,
 * but not in hard mode.
 */
export function cardOf(tree, round, id) {
  return gaps(tree, round.shown, tree.nodes[id].card, id).map((piece) => (typeof piece === 'string' ? piece
    : { ...piece, given: piece.targets.every((x) => round.given.has(x)), soon: !round.hard && isAhead(tree, round, piece.targets) }));
}

/** Will a question of this round still ask about one of these words? */
const isAhead = (tree, round, targets) => questionsFor(tree).slice(round.question).some(({ ids }) => ids.some((id) => targets.includes(id)));

const TRANSLATION = 20; // letters; a longer one is cut at a comma

/** What a word means, without whatever would give away an answer that isn't on the drawing yet. All of it if there's no `shown`. */
export const meaning = (tree, node, shown = null) => node.gloss.split(', ').filter((part) => !(shown && tells(tree, shown, part))).join(', ');

/**
 * A short translation to stand under a foreign word on the drawing, or '' if there's nothing to add.
 * During a round, pass `shown`: whatever would give away an answer is left out until it's found.
 */
export function translation(tree, node, shown = null) {
  if (node.lang === tree.rules.language) return '';
  const fine = meaning(tree, node, shown).split(', ').filter(Boolean);
  let short = fine.shift() ?? '';
  for (const part of fine) {
    if (short.length + part.length + 2 > TRANSLATION) break;
    short += `, ${part}`;
  }
  return short;
}

/** Whether the drawing says by now what the root means, so that nobody needs to be told in words. */
export const rootRead = (tree, shown) => tree.trunks.every((trunk) => shown.has(trunk.at(-1)) && translation(tree, tree.nodes[trunk.at(-1)], shown));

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
 * How two words are related, for the points: `up` from the start word to the common ancestor,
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

/**
 * How these words came to be, in the order it happened: from the root down through everything that they once were. That's the way
 * the light goes on the drawing. The parts are those of journey(), and here `up` is only the root. (For a word made of two, which
 * has two roots, it is the journey.)
 */
export function descent(tree, targets) {
  if (tree.join) return journey(tree, targets);
  const down = [];
  for (const target of targets) {
    lineage(tree, target).reverse().slice(1).forEach((id, i) => {
      down[i] ??= [];
      if (!down[i].includes(id)) down[i].push(id);
    });
  }
  const up = [tree.trunk.at(-1)];
  return { up, rise: [], down, all: [...new Set([...up, ...down.flat()])] };
}

/** The branch from a word up to its parent. They go by the node at their lower end, or by the ghost there. */
export const branchBetween = (tree, lower, upper) => (tree.nodes[lower].parent === upper ? lower : tree.join.ghost);

/** How the puzzle word itself came to be. Everyone sees it before they begin. */
export const origins = (tree) => (tree.join ? tree.trunks.map((trunk) => journey(tree, [trunk.at(-1)])) : [descent(tree, [tree.start])]).map((trip) => ({ ...trip, targets: [] }));

/**
 * Which of these words can be read on the drawing: all but the answers that the player still has to find. Those are
 * gaps, even where a journey goes through them.
 */
export const readable = (tree, found, ids) => ids.filter((id) => found.has(id) || !guessable(tree, tree.nodes[id]));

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

/** From 1 for a familiar word to 4 for a hidden gem. */
export const tierOf = ({ tiers }, points) => 1 + tiers.filter((from) => points >= from).length;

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
  const closeness = Math.min(1, (steps - 1) / (tree.rules.far - 1));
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

// ---- A round ----

/** A number for a text, always the same one. */
const hash = (text) => [...text].reduce((h, c) => Math.imul(h ^ c.codePointAt(0), 0x01000193) >>> 0, 0x811c9dc5);

const asked = new WeakMap(); // tree -> its questions
/**
 * The questions of a round, the easiest first: { id, ids, form, wrong, choices }. They're the same for everyone. Each edition has them
 * in its questions.js, "king: genie/know/queen, puny/…", the right one of each three first. `ids` is all that is spelled that way, and
 * `id` the one whose card is shown.
 */
export function questionsFor(tree) {
  if (!asked.has(tree)) {
    const text = tree.rules.questions ?? '';
    const start = text.indexOf(`\n${tree.word}: `);
    const line = start < 0 ? '' : text.slice(start + tree.word.length + 3, text.indexOf('\n', start + 1));
    asked.set(tree, list(line).map((one) => {
      const [form, ...wrong] = one.split('/');
      const { targets = [] } = check(tree, new Set(), form);
      if (!targets.length) throw new Error(`questions.js, "${tree.word}": "${form}" isn't an answer`);
      const id = targets.find((x) => tree.nodes[x].form === form) ?? bonusFor(tree, targets).id;
      return { id, ids: targets, form, wrong, choices: [form, ...wrong].sort((a, b) => hash(tree.word + a) - hash(tree.word + b)) };
    }));
  }
  return asked.get(tree);
}

/** What the right one of three is worth after so many wrong ones, and so many whole seconds. Without a time it's worth what a slow answer is. */
export const pickPoints = (tried, seconds = Infinity) => PICK_POINTS[tried] + (tried ? 0 : Math.min(SPEED_POINTS, Math.max(0, SPEED_POINTS + GRACE - seconds)));

/** A round before anything has happened: the word, and the way it came. */
function untouched(tree) {
  const found = new Set();
  return {
    found,
    shown: new Set(readable(tree, found, [...spine(tree)])), // what can be read on the drawing
    trips: origins(tree), // everything that was lit, in order
    accepted: [], // the words found: { guess, id, targets, points }, and `asked` with how many wrong ones came before it, if it was a question
    wrong: [],
    given: new Map(), // the words uncovered on a card, for a price: id -> how it's spelled on the tree
    clues: [], // the ones that are open: { text, gloss or letters, word, id, ids, others }, with the `others` that fit it but aren't family
    points: 0,
  };
}

/** The light goes to these words. */
function light(tree, round, { guess, targets, id = bonusFor(tree, targets).id, points, ...more }) {
  const trip = { ...descent(tree, targets), targets, spelling: guess };
  targets.forEach((x) => round.found.add(x));
  readable(tree, round.found, trip.all).forEach((x) => round.shown.add(x));
  round.points += points;
  round.trips.push(trip);
  round.accepted.push({ guess, id, targets, points, ...more });
}

/**
 * A round, move by move, from scratch. These are the moves, in the order they were made. While there are questions:
 *   =mouse@7  the right one of three, and after how many seconds. That's only there if it was the first one chosen, and a game from before
 *             the time counted has none
 *   =!moose   a wrong one, which costs a leaf, if there is one
 * And after them, in the bonus:
 *   mouse     a right answer, which ends the round
 *   !banana   a wrong guess. It costs a leaf, and gives a clue for it. With the last leaf the round ends
 *   ?         a leaf given up for a clue
 *   >         enough. The leaves that are left pay all the same
 * And at any time after the first right answer:
 *   ?mouse    a word that a card keeps back is uncovered. It costs some points, and in the bonus that word isn't tripled
 * In hard mode the first move is "#". There are no questions then. The player types from the start, and a round has room for several finds. Each is
 * worth what it's worth once. A wrong guess and "?" are what they are in the bonus, but the first clue has to be paid for too, and the leaves that
 * are left only pay if every place was filled.
 * What a wrong guess is, is for the page to say (see judge.js). The server only counts them.
 */
export function replay(tree, moves) {
  if (isHard(moves)) return replayHard(tree, moves.slice(1));
  const questions = questionsFor(tree);
  const round = {
    ...untouched(tree),
    places: questions.length,
    question: 0, // the one that is being asked, or as many as there are when all have been
    tried: [], // the wrong ones that were chosen for it
    leaves: LEAVES,
    bonus: null, // the find that ended the round
    left: false, // whether the player had enough before that
  };
  const lose = () => { round.leaves = Math.max(0, round.leaves - 1); };

  for (const move of moves) {
    const phase = phaseOf(round);
    if (phase === 'over') break;
    if (move[0] === '?' && move.length > 1) {
      const word = move.slice(1);
      const { type, targets } = check(tree, new Set([...round.found, ...round.given.keys()]), word, round.shown);
      if (!round.accepted.length || type !== 'hit' || isAhead(tree, round, targets)) continue;
      const { form } = tree.nodes[bonusFor(tree, targets).id];
      targets.forEach((id) => round.given.set(id, form));
      round.points = Math.max(0, round.points - REVEAL_POINTS);
      continue;
    }
    if (phase === 'ask') {
      if (move[0] !== '=') continue;
      const { id, ids, form, wrong } = questions[round.question];
      const [, said, seconds] = /^=(.*?)(?:@(\d{1,4}))?$/s.exec(move);
      const same = (word) => normalize(word) === normalize(said);
      if (move[1] === '!') {
        const chosen = wrong.find((word) => same(word) && !round.tried.includes(word));
        if (!chosen) continue;
        round.tried.push(chosen);
        round.wrong.push(chosen);
        lose();
      } else if (same(form)) {
        light(tree, round, { guess: form, id, targets: ids.filter((x) => !round.found.has(x)), points: pickPoints(round.tried.length, seconds && Number(seconds)), asked: round.tried.length });
        round.question++;
        round.tried = [];
        if (round.question < round.places) continue;
        round.leaves = Math.max(1, round.leaves); // everyone gets a try at the bonus,
        help(tree, round); // and a clue
      }
    } else if (move === '>') {
      round.left = true;
    } else if (move === '?' || move[0] === '!') {
      if (move !== '?') round.wrong.push(move.slice(1));
      lose();
      if (round.leaves) help(tree, round);
    } else {
      const { type, targets } = check(tree, round.found, move, round.shown);
      if (type !== 'hit') continue;
      const given = targets.some((id) => round.given.has(id)); // then they didn't think of it themselves
      light(tree, round, { guess: move, targets, points: (given ? 1 : BONUS) * pointsFor(tree, targets), ...(given && { given }) });
      round.bonus = round.accepted.at(-1);
    }
  }
  const phase = phaseOf(round);
  const spared = phase === 'over' ? round.leaves * LEAF_POINTS : 0; // what the leaves that are left pay
  return { ...round, phase, spared, more: Boolean(nextClue(tree, round)), score: round.points + spared };
}

/** Was this round played in hard mode? */
export const isHard = (moves) => moves[0] === '#';

function replayHard(tree, moves) {
  const round = { ...untouched(tree), hard: true, places: placesOf(tree), question: 0, tried: [], leaves: LEAVES, bonus: null, left: false, full: false };
  const over = () => round.full || round.left || !round.leaves;
  for (const move of moves) {
    if (over()) break;
    if (move === '>') {
      round.left = true;
    } else if (move === '?' || move[0] === '!') {
      if (move !== '?') round.wrong.push(move.slice(1));
      round.leaves--;
      if (round.leaves) help(tree, round);
    } else if (!/^[=?#]/.test(move)) {
      const { type, targets } = check(tree, round.found, move, round.shown);
      if (type !== 'hit') continue;
      light(tree, round, { guess: move, targets, points: pointsFor(tree, targets) });
      round.full = round.accepted.length === round.places;
    }
  }
  const spared = round.full ? round.leaves * LEAF_POINTS : 0;
  return { ...round, phase: over() ? 'over' : 'play', spared, more: Boolean(nextClue(tree, round)), score: round.points + spared };
}

const placesFor = new WeakMap(); // tree -> how many finds a hard round has room for
/** As many as there are, if the family has only a few that can be asked for: windmill counts as wind, and hardly anyone has met the rarest. */
function placesOf(tree) {
  if (!placesFor.has(tree)) {
    const family = new Set(tree.nodes.filter((n) => guessable(tree, n) && n.base === null && !(n.extra && n.freq !== null && n.freq < 2.5)).map((n) => n.keys[0]));
    placesFor.set(tree, Math.min(FINDS, family.size));
  }
  return placesFor.get(tree);
}

/** Where a round stands: 'ask' while there are questions, 'play' in the bonus, or 'over'. */
const phaseOf = ({ question, places, leaves, bonus, left }) => (question < places ? 'ask' : bonus || left || !leaves ? 'over' : 'play');

/**
 * A round of a game from before there were questions, when every word was typed: just the words that were found. Those games are
 * still on players' devices. (Their moves were the same but for "=", which could only come after a leaf was gone.)
 */
export function remember(tree, moves) {
  const round = untouched(tree);
  for (const move of moves) {
    const { type, targets } = check(tree, round.found, move.replace(/^=/, ''), round.shown);
    if (type === 'hit' && !/^=?[!?>]/.test(move)) light(tree, round, { guess: move.replace(/^=/, ''), targets, points: pointsFor(tree, targets) });
  }
  return { ...round, places: round.accepted.length, leaves: 0, bonus: null, phase: 'over', spared: 0, score: round.points };
}

/** Is this from before there were questions? Every round begins with one now, or with the sign of hard mode. */
export const isOld = (moves) => moves.length > 0 && !/^[=#]/.test(moves[0]);
/** What became of a word in a game that is kept on the device, whichever rules it was played by. */
export const outcome = (tree, moves) => (isOld(moves) ? remember : replay)(tree, moves);

/** The clue that would open next, if there is one. When there are no others left, it says how the word of the first one starts and how long it is. */
function nextClue(tree, { found, clues, given }) {
  const next = cluesFor(tree).find(({ id }) => !found.has(id) && !given.has(id) && !clues.some((open) => open.id === id));
  if (next || !clues.length || clues.some(({ letters }) => letters)) return next;
  const { id, ids, word, others } = clues[0];
  return found.has(id) || given.has(id) ? undefined : { letters: { first: [...word][0], long: [...word.replace(/[^\p{L}]/gu, '')].length }, id, ids, word, others };
}

function help(tree, round) {
  const next = nextClue(tree, round);
  if (next) round.clues.push(next);
}

const cluesOf = new WeakMap(); // tree -> its clues
/**
 * The clues of a tree in the order they open. The ones of its hint come first. After those, the most surprising other words
 * with a card, each by what it means or once meant, as `gloss`. Not one that would give an answer away, or that can be read
 * off the drawing in another language.
 */
export function cluesFor(tree) {
  if (!cluesOf.has(tree)) {
    const bare = (word) => word.replace(/\p{M}/gu, ''); // without the vowel points
    const written = tree.clues.map(({ text, answer, ids, others }) => ({ text, others, word: bare(answer), ids, id: ids.find((id) => tree.nodes[id].form === answer) ?? ids.find((id) => tree.nodes[id].card) ?? ids[0] }));
    const start = new Set([tree.start]);
    const legible = new Set(tree.trunk.filter((id) => !guessable(tree, tree.nodes[id])).flatMap((id) => [tree.nodes[id].form, tree.nodes[id].said]).map(normalize));
    const more = answers(tree)
      .filter((id) => !written.some(({ ids }) => ids.includes(id)) && !legible.has(tree.nodes[id].keys[0]))
      .filter((id) => tree.nodes[id].gloss && !tells(tree, start, tree.nodes[id].gloss))
      .sort((a, b) => surprise(tree, b) - surprise(tree, a))
      .map((id) => ({ gloss: tree.nodes[id].gloss, word: bare(tree.nodes[id].form), ids: alike(tree, id), id }));
    cluesOf.set(tree, [...written, ...more]);
  }
  return cluesOf.get(tree);
}

/** How much of the shorter word is in the other one, letter after letter, from 0 to 1. */
export function likeness(a, b) {
  let row = Array(b.length + 1).fill(0);
  for (const letter of a) row = b.split('').reduce((next, other, i) => [...next, letter === other ? row[i] + 1 : Math.max(row[i + 1], next[i])], [0]);
  return row.at(-1) / Math.min(a.length, b.length);
}

/**
 * How surprising it is that this word is in the family, roughly from 0 to 1. The best surprise is a word that everyone
 * knows, far out on the tree, and that neither looks like the puzzle word nor has anything to do with it. How far apart
 * two words are in meaning is measured for English only (en/apart.js).
 */
export function surprise(tree, id) {
  const n = tree.nodes[id];
  const far = Math.min(1, (n.steps - 1) / (tree.rules.far - 1));
  const known = 1 - Math.max(0, measuredRarity(n) - 45) / 55;
  const plain = 0.4 * far + 0.3 * known + 0.3 * (1 - likeness(n.keys[0], normalize(tree.word)));
  const apart = tree.rules.apart(tree.word, n.form);
  return apart === undefined ? plain : 0.55 * plain + 0.45 * apart;
}

// ---- The whole tree ----

/** Every word with a card of its own, the puzzle word first. */
export const carded = (tree) => [tree.start, ...tree.nodes.filter((n) => n.card && n.id !== tree.start).map((n) => n.id)];

/** The words with a card that can be found by guessing. */
export const answers = (tree) => carded(tree).filter((id) => guessable(tree, tree.nodes[id]) && !tree.nodes[id].affix);

/** Everything on the drawing: the words with cards, and those they came from. A find that isn't one of them joins it later. */
export const whole = (tree) => new Set([...spine(tree), ...carded(tree).flatMap((id) => lineage(tree, id))]);

// ---- The daily puzzle ----

const DAY_MS = 86_400_000;
const FIRST_DAY = Date.UTC(2026, 11, 18); // puzzle no. 1

const dayNumber = (y, m, d) => Math.floor((Date.UTC(y, m, d) - FIRST_DAY) / DAY_MS) + 1;

/** Puzzle number by the player's own calendar, so it changes at their midnight. */
export const localDay = (now = new Date()) => dayNumber(now.getFullYear(), now.getMonth(), now.getDate());
export const utcDay = (now = new Date()) => dayNumber(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());

/** The day on which this day's words came for the first time. The list starts over once every word has been used. */
export function firstDay(day, trees) {
  const sets = Math.floor(trees.length / ROUNDS);
  return ((((day - 1) % sets) + sets) % sets) + 1;
}

/** The trees for a day. */
export function treesFor(day, trees) {
  const first = firstDay(day, trees);
  return trees.slice((first - 1) * ROUNDS, first * ROUNDS);
}
