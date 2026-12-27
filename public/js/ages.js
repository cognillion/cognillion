// When the words on a tree are from: the age of the world that each belongs to, and its year, as far as anyone knows.
// The ages, the languages and the dates are in each edition's folder. And which row of the drawing each word stands in.

/** Reads a list like en/dates.js: from a word, or word@puzzle, to what stands in front of its line. */
export function readDates(text) {
  const dates = new Map();
  let date = '';
  for (const line of text.trim().split('\n')) {
    const [, start, words] = line.match(/^(?:([^\s:,]+): )?(.*)$/);
    if (start) date = start;
    for (const word of words.split(',').map((w) => w.trim()).filter(Boolean)) dates.set(word, date);
  }
  return dates;
}

/** When a word of the edition's own language is first found, as { text, brief, tiny, age }, or null if nobody knows. */
export function dateOf(tree, id) {
  const { form, lang } = tree.nodes[id];
  const { rules } = tree;
  if (lang !== rules.language) return null;
  const date = rules.dates.get(`${form}@${tree.word}`) ?? rules.dates.get(form);
  return date && date !== NAME ? rules.dated(date) : null;
}
const NAME = '-';
const isName = ({ rules, word }, { form }) => (rules.dates.get(`${form}@${word}`) ?? rules.dates.get(form)) === NAME;

const known = new WeakMap();
/**
 * The age of each word on a tree, as its number (see rules.js). A word is at least as old as those that came from it: a
 * Persian one that the Greeks borrowed is ancient, though Persian is still spoken. And it's no older than the one it came
 * from. Words that nobody has dated stand with their brothers and sisters, and a name with the one it came from.
 */
export function agesOf(tree) {
  if (known.has(tree)) return known.get(tree);
  const { nodes, rules, join } = tree;
  const own = (n) => n.lang === rules.language;
  const ages = nodes.map((n) => (own(n) ? dateOf(tree, n.id)?.age ?? null : rules.spoken(n.lang).age));
  const kidsOf = (id) => (join?.parent === id ? [...nodes[id].kids, join.child] : nodes[id].kids);
  // The oldest age of anything that came from each word. Where a word has a date of its own, those that only the lexicon has
  // aren't asked: they are only drawn once somebody finds them.
  const below = new Map();
  const lower = (id) => {
    const sure = own(nodes[id]) && ages[id] !== null;
    const kids = kidsOf(id).map((kid) => [kid, lower(kid)]).filter(([kid]) => !(sure && nodes[kid].extra));
    below.set(id, Math.min(...kids.map(([, age]) => age)));
    if (ages[id] !== null) ages[id] = Math.min(ages[id], below.get(id));
    return Math.min(ages[id] ?? Infinity, below.get(id));
  };
  const raise = (id) => {
    const kids = kidsOf(id);
    const dated = kids.filter((kid) => own(nodes[kid]) && ages[kid] !== null).map((kid) => ages[kid]);
    for (const kid of kids) {
      ages[kid] ??= Math.min(below.get(kid), isName(tree, nodes[kid]) ? 1 : Math.max(rules.oldest, ...dated));
      ages[kid] = Math.max(ages[kid], ages[id]);
      raise(kid);
    }
  };
  const roots = nodes.filter((n) => n.parent < 0).map((n) => n.id);
  roots.forEach(lower);
  roots.forEach(raise);
  if (join) raise(join.parent), ages[join.ghost] = ages[join.child];
  known.set(tree, ages);
  return ages;
}

/** Which row of the drawing each of these words stands in: one below the word it came from, or the lower of the two that it's made of. */
export function generations(tree, ids) {
  const { nodes, join } = tree;
  const rows = new Map();
  const place = (id) => {
    if (id < 0) return -1;
    if (!rows.has(id)) rows.set(id, 1 + Math.max(...(id === join?.child || id === join?.ghost ? [nodes[join.child].parent, join.parent] : [nodes[id].parent]).map(place)));
    return rows.get(id);
  };
  return new Map([...ids].map((id) => [id, place(id)]));
}

/**
 * The same where every word stands in its own age, the oldest at the top: { rows, ages }. Each age that has any of these words is as many
 * rows high as its longest line of them: { age, name, years, from, to }.
 */
export function strips(tree, ids) {
  const { nodes, rules, join } = tree;
  const ages = agesOf(tree);
  const within = new Map(); // how many words of its own age stand above it
  const place = (id) => {
    if (!within.has(id)) {
      const above = (id === join?.child || id === join?.ghost ? [nodes[join.child].parent, join.parent] : [nodes[id].parent]).filter((p) => p >= 0 && ages[p] === ages[id]);
      within.set(id, above.length ? Math.max(...above.map(place)) + 1 : 0);
    }
    return within.get(id);
  };
  const heights = new Map(); // the ages from the oldest on, and how many rows each has
  for (const id of [...ids].sort((a, b) => ages[a] - ages[b])) heights.set(ages[id], Math.max(heights.get(ages[id]) ?? 0, place(id) + 1));
  let from = 0;
  const all = [...heights].map(([age, high]) => {
    const there = [...ids].filter((id) => ages[id] === age).map((id) => nodes[id].lang);
    from += high;
    return { age, ...rules.ageName(age, there), from: from - high, to: from - 1 };
  });
  const starts = new Map(all.map((one) => [one.age, one.from]));
  return { rows: new Map([...ids].map((id) => [id, starts.get(ages[id]) + place(id)])), ages: all };
}
