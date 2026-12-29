// Draws the family of a word in an <svg>. At first there's only the puzzle word. Its branches grow as the player finds others,
// and once the round is over, as much of the rest of the tree as can be read in comfort (see prune.js). The root is at the top, and
// every word one row below the one it came from. The page belongs to the tree: what's on it is as large as the room allows, and
// always in view, unless the player enlarges it.

import { descent, lineage, spine, whole, written } from './game.js';
import { invite, makeRoom, standing, stepBack } from './prune.js';
import { dateOf, generations, strips } from './ages.js';
import { limb, line, pointAt } from './bough.js';

const NS = 'http://www.w3.org/2000/svg';
// Nothing may flash: colours only ever change slowly, and only on the branch itself.
const STEP = 1000; // milliseconds along one branch, and then
const HOLD = 200; // this long on each word
// A road already travelled goes faster each time, down to this share of the time.
const QUICKEST = 0.2;
const haste = (uses) => Math.max(QUICKEST, 0.55 ** uses);
const UNVEIL = 3000; // for the rest of the tree to show itself after a round
const TRACE = 6000; // more or less, for the light to go to a word far away afterwards
const MOST_ZOOM = 4;
const TEND = 900; // for the tree to close up after losing a branch, and to make room for another
const DROP = 1100; // for a branch that was cut to sink out of sight
// A small tree is drawn larger, by as much as it can be with room to spare. If a tree is too tall for the screen, its rows become
// as low as what's in them allows. If that isn't enough, its words are drawn smaller, but no smaller than is easy to read, which is
// `least`, in LARGE and SMALL below. From there on there's less on it, rather than the same in small print. Words of other languages that
// are only a step on the way to one other word fold up into knots on their branch, or what's below the words goes: whatever takes the
// least from the player. The way to the word that the card is about never folds up, and pressing a knot unfolds it: see mark(). Only a
// tree that has no room even so gets smaller words, in the end without their languages.
const SIZES = [1.6, 1.45, 1.3, 1.15, 1, 0.95, 0.92, 0.84];
const LAST = [[0.97, 'named'], [0.94, 'bare'], [0.88, 'bare'], [0.8, 'bare'], [0.74, 'bare']]; // shares of `least`
const LESS = { full: 0, named: 0.6, bare: 4 }; // what goes with the lines under a word, next to stepWorth()
// After the round a tree is comfortable while its words are at least this large, all with their second line, none of them higher and
// lower by turns, and no more relatives on it than this. What the player found may stand closer, as long as it can be read.
const COMFORT = { wide: { scale: 1, most: 8 }, narrow: { scale: 0.95, most: 6 } };
const SPREAD = 1.7; // how far apart a small family may stand
const TWIG = 5; // half the room that a branch needs between two words
const NARROW = 600; // pixels: a phone
/** On a computer the ages of the world lie behind the tree, and every word stands in its own. A phone or a tablet has no room to spare for that. */
export const roomy = matchMedia('(min-width: 861px) and (hover: hover) and (pointer: fine)');
// In pixels: the margin for the names of the ages, on the far side from the panel, how far a name is from the edge, how high one is with
// its years, the room that an age has beside its words, and over how many the colour of one goes over into the next: see .era in style.css.
const AGE = { margin: 138, edge: 22, name: 38, room: 14, soft: 90 };
// How thick a branch is, in pixels: where it ends at a last word, how much more for the others that hang from it and for each step
// that they are away, and at most for having been travelled again and again, as in an old tree. In a crowd they are thinner.
const FADE_UNDER = 72; // over how many pixels the enlarged tree thins out under the top bar
const WIDTH = { tip: 4.4, more: 1.9, step: 1.2, worn: 3 };
const STUB = 0.36; // no branch is thicker than this share of its length
const SLANT = 8; // pixels more between two rows for a branch that goes to the side
const FINGER = 20; // pixels that a finger may miss a word by
const FRAME = 5; // pixels between a word and the frame around the one that the card is about
const CLEAR = 3; // pixels between a branch and the writing above or below it
const ROOM = [58, 30]; // pixels across for each last word, and between two rows: with less than that it's a crowd

// How large things are, in pixels: words, the second line under them, buds, the gap between two words, what there is to see of a
// branch between two rows, from what height of a row on there's nothing to save and how high it can be at most, how much higher
// a crowded one is, and the room above and below the tree, and beside it.
const LARGE = { word: 20, start: 27, under: 14.5, bud: 7.5, gap: 24, twig: 15, fair: 54, most: 124, double: 1.75, edge: 10, side: 26, least: 0.84 };
const SMALL = { word: 17, start: 21, under: 12.8, bud: 6.5, gap: 10, twig: 11, fair: 47, most: 92, double: 2, edge: 5, side: 9, least: 0.95 }; // 16 and 12 pixels: what a phone writes its own texts in

const SPARK = 'M0-9Q1.2-1.2 9 0Q1.2 1.2 0 9Q-1.2 1.2-9 0Q-1.2-1.2 0-9Z'; // a star with four points
/** The glint on a rare find: a slanted band of light, painted once. A gradient that the page has to make up on the spot would hold everything up. */
const glintOf = () => {
  const c = Object.assign(document.createElement('canvas'), { width: 64, height: 32 }).getContext('2d', { willReadFrequently: true });
  const band = c.createLinearGradient(5, 0, 59, 14);
  for (const [at, alpha] of [[0, 0], [0.5, 0.85], [1, 0]]) band.addColorStop(at, `rgb(255 243 207 / ${alpha})`);
  c.fillStyle = band;
  c.fillRect(0, 0, 64, 32);
  return c.canvas.toDataURL();
};
let glint = null;
/** Have it ready before it's needed. The card of a word uses it too: see style.css. */
export function prepareGlint() {
  glint ??= glintOf();
  document.documentElement.style.setProperty('--glint', `url(${glint})`);
}
const NOTHING = { half: 0, reach: 0 };
const ONE_LINE = 88; // pixels: a language and a meaning that aren't any longer together stand on one line, also on a phone

// Some phones show 120 pictures in a second. To draw the tree for each of them is twice the work, and nobody sees the difference.
const LEAST = 9.5; // milliseconds between two drawings

const calm = matchMedia('(prefers-reduced-motion: reduce)');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
export const mix = (a, b, t) => a + (b - a) * t;
const easeInOut = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const easeMove = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

// How much the player has enlarged the tree. It stays that way from one word to the next.
let kept = 1;

export function make(name, attrs, parent) {
  const node = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  parent?.append(node);
  return node;
}

/**
 * Places these words side by side as a tidy tree: families pack as tightly as their outlines allow, and each word is centred
 * over those that came from it. `rows` says which row each stands in, and `half` how far it reaches to either side.
 * In a `crowded` row, words that nothing hangs from stand higher and lower by turns, so that they take less width.
 * A word made of two hangs between two such trees, with a branch up to each.
 * Gives back x by id, the lower ones of the crowded rows, and how many branch tips hang below each word.
 * Where people read from right to left the whole tree is turned around, so that it starts on the right.
 */
export function layout(tree, ids, { rows, half, gap, crowded = new Set() }) {
  const { nodes, join, trunks } = tree;
  const forked = join && ids.has(join.ghost) && ids.has(nodes[join.child].parent);
  const kidsOf = (id) => {
    const kids = nodes[id].kids.filter((k) => ids.has(k));
    if (!join) return kids;
    // The joined word is placed by itself.
    const own = forked ? kids.filter((k) => k !== join.child && k !== join.ghost) : kids;
    // Each half keeps its trunk on the side that faces the other.
    const { side } = nodes[id];
    const trunk = own.filter((k) => trunks[side].includes(k));
    const rest = own.filter((k) => !trunks[side].includes(k));
    return side ? [...trunk, ...rest] : [...rest, ...trunk];
  };
  const offset = new Map();
  const tips = new Map();
  const lower = new Set();
  const turn = new Map(); // crowded row -> whether the next word there stands lower
  const twigs = (n) => Array.from({ length: Math.max(0, n) }, () => [-TWIG, TWIG]);

  /** An outline: how far a word, and all that hangs from it, reaches left and right of it in each half row from its own on. */
  const outline = (id) => {
    const row = rows.get(id);
    const h = half(id);
    const kids = kidsOf(id);
    const full = crowded.has(row);
    tips.set(id, kids.length ? 0 : 1);
    if (!kids.length) {
      if (!full) return [[-h, h], [-h, h]];
      const low = turn.get(row) ?? false;
      turn.set(row, !low);
      if (!low) return [[-h, h]];
      lower.add(id);
      return [[-TWIG, TWIG], [-h, h]];
    }
    turn.set(row, true);
    const under = [];
    const xs = kids.map((kid) => {
      const own = [...twigs((rows.get(kid) - row - 1) * 2), ...outline(kid)];
      tips.set(id, tips.get(id) + tips.get(kid));
      const x = under.length ? Math.max(...own.flatMap(([l], i) => (under[i] ? [under[i][1] - l + gap] : []))) : 0;
      own.forEach(([l, r], i) => { under[i] = [Math.min(under[i]?.[0] ?? Infinity, l + x), Math.max(under[i]?.[1] ?? -Infinity, r + x)]; });
      return x;
    });
    const middle = (xs[0] + xs.at(-1)) / 2;
    kids.forEach((kid, i) => offset.set(kid, xs[i] - middle));
    const fan = full ? (xs.at(-1) - xs[0]) / 4 + TWIG : h; // room for the branches spreading out below the word
    return [[-h, h], [-fan, fan], ...under.map(([l, r]) => [l - middle, r - middle])];
  };
  const x = new Map();
  const place = (id, at) => {
    x.set(id, at);
    for (const kid of kidsOf(id)) place(kid, at + offset.get(kid));
  };
  const top = (id) => { let n = id; while (ids.has(nodes[n].parent)) n = nodes[n].parent; return n; };

  if (!forked) {
    const root = top([...ids][0]);
    outline(root);
    place(root, 0);
  } else {
    const parents = [nodes[join.child].parent, join.parent];
    const [left, right, below] = [top(parents[0]), top(parents[1]), join.child].map((id) => ({ id, from: rows.get(id) * 2, lines: outline(id) }));
    // Its two branches come down to the joined word side by side.
    const first = (Math.min(...parents.map((id) => rows.get(id))) + 1) * 2;
    below.lines.unshift(...twigs(below.from - first));
    below.from = Math.min(below.from, first);
    place(left.id, 0);
    place(right.id, 0);
    // How far apart the two halves have to be, and where the joined word can hang between them.
    let apart = -Infinity;
    let least = x.get(parents[0]); // the joined word is at least this far right of the first half's root
    let room = -x.get(parents[1]); // and at least this far left of the second's
    const end = Math.max(...[left, right, below].map((part) => part.from + part.lines.length));
    for (let level = Math.min(left.from, right.from); level < end; level++) {
      const [a, b, c] = [left, right, below].map((part) => part.lines[level - part.from]);
      if (a && b) apart = Math.max(apart, a[1] - b[0] + gap * 1.6);
      if (a && c) least = Math.max(least, a[1] - c[0] + gap);
      if (b && c) room = Math.max(room, c[1] - b[0] + gap);
    }
    apart = Math.max(apart, least + room);
    const middle = (x.get(parents[0]) + x.get(parents[1]) + apart) / 2;
    place(right.id, apart);
    place(below.id, clamp(middle, least, apart - room));
    x.set(join.ghost, x.get(join.child));
    tips.set(join.ghost, tips.get(join.child));
    for (const parent of parents) {
      const more = tips.get(join.child) - (kidsOf(parent).length ? 0 : 1);
      for (const id of lineage(tree, parent)) if (tips.has(id)) tips.set(id, tips.get(id) + more);
    }
  }
  if (tree.rules.rtl) for (const [id, at] of x) x.set(id, -at);
  return { x, tips, lower };
}

/** How much to spread the words out, or to press them together, so that the tree is as wide as it can be. */
function stretch(places, width) {
  const reach = (s) => [Math.min(...places.map(({ x, half }) => x * s - half)), Math.max(...places.map(({ x, half }) => x * s + half))];
  const wide = (s) => { const [l, r] = reach(s); return r - l; };
  let [lo, hi] = [0, SPREAD];
  if (wide(hi) <= width) lo = hi;
  for (let i = 0; i < 20 && lo < hi; i++) {
    const s = (lo + hi) / 2;
    if (wide(s) <= width) lo = s; else hi = s;
  }
  const [l, r] = reach(lo);
  return (x) => x * lo + (width - l - r) / 2;
}

export class TreeView {
  /**
   * `room` is the element that marks the part of the drawing where the tree may stand. `sky` is the one behind it all that takes on the
   * colours of the ages, where there's room for them. `translate(node)` gives the few words to
   * put under a foreign one, and `say(node)` how it sounds, unless that has to wait. `veil(node)` is true for a word that has to stay a bud for now. `labels` names the player's own
   * language too, where a word is in it. The puzzle word is `loud` times as large as usual. With `keep` the tree is as large as the player left it last time.
   * `rank(id)` is how rare a word is that the player found, from 1 to 4, or 0.
   */
  constructor(svg, tree, { room = svg, sky = null, translate = () => '', say = () => '', veil = () => false, labels = false, keep = false, loud = 1, rank = () => 0 } = {}) {
    Object.assign(this, { svg, tree, room, sky, translate, say, veil, labels, keep, loud, rank });
    this.ids = new Set(); // the words that are on it by now
    this.items = new Map(); // id -> { g, half, reach, x, y, bough, line, from, to, ... }
    this.spare = new Map(); // the same for words that aren't on it, only to know how large they'd be
    this.stay = []; // after the round: words that have to be on it in any case,
    this.guests = []; // the words on it that the player didn't find, the one looked at last at the end,
    this.finds = []; // those that they did,
    this.chosen = new Set(); // and which of them they asked for
    this.marked = null; // the word that the card on the page is about,
    this.near = null; // and all those on the way to it, or to where the light is going
    this.typed = new Map(); // id -> how the player spelled it
    this.uses = new Map(); // branch -> how many journeys have gone along it
    this.met = new Set(); // the words where one has turned around
    this.zoom = keep ? kept : 1;
    this.focus = tree.start; // what to keep in view if the tree is larger than the screen
    this.speed = 1; // raised while the player is waiting for something else
    this.busy = false;
    this.dead = false;
    this.run = 0; // goes up when the light sets out for another word after the round; older ones see that and stop
    this.glides = 0; // the same for words on their way to a new place
    this.heldUntil = 0; // after the player has moved the tree, leave it alone for a while

    svg.replaceChildren();
    svg.classList.remove('dim', 'open');
    this.boughs = make('g', {}, svg); // the ones the player has been along on top
    this.falling = make('g', {}, svg); // branches that were cut
    this.names = make('g', {}, svg); // of the ages
    this.lights = make('g', {}, svg); // under the words, so that they stay readable
    this.words = make('g', {}, svg);
    this.sparks = make('g', {}, svg);
    this.nursery = make('g', { class: 'nursery', 'aria-hidden': true }, svg); // the spare ones, out of sight

    this.edges = new Map(); // age -> where it begins, from the top of the tree
    this.labelled = new Map(); // age -> its name on the drawing
    this.size = this.measure().size;
    for (const id of new Set([tree.start, ...spine(tree)])) this.add(id); // the ones above it wait for the light, but have their room
    this.settle();

    this.resizer = new ResizeObserver(() => {
      if (this.dead) return;
      const now = this.measure();
      if (['W', 'H', 'l', 't', 'w', 'h'].some((key) => Math.abs(now[key] - this.free[key]) > 0.5)) this.glide(250);
      this.tend();
    });
    for (const el of new Set([svg, room])) this.resizer.observe(el);
    this.enablePanning();
  }

  destroy() {
    this.dead = true;
    this.run++;
    this.resizer.disconnect();
    clearTimeout(this.tending);
    this.panning.abort();
  }

  // ---- The words ----

  /** A word that nobody can see yet, until the light gets there. Only the puzzle word is there from the start. */
  add(id) {
    const item = this.build(id, this.words);
    const { parent } = this.tree.nodes[id];
    if (parent >= 0) {
      item.bough = make('g', { class: 'bough' }, this.boughs);
      item.limb = make('path', { class: 'limb' }, item.bough);
    }
    this.items.set(id, item);
    this.ids.add(id);
    this.write(item);
    return item;
  }

  /** The word itself, without its branch. */
  build(id, where) {
    const { nodes, rules, start } = this.tree;
    const n = nodes[id];
    const g = make('g', { class: 'node', 'data-id': id }, where);
    g.classList.add(id === start ? 'start' : 'unborn');
    if (n.reconstructed) g.classList.add('reconstructed');
    g.classList.add(n.ghost ? 'ghost' : n.lang === rules.language ? 'own' : 'foreign');
    g.classList.toggle('marked', id === this.marked);
    const inner = make('g', { class: 'inner' }, g);
    const item = {
      id, g, inner,
      bud: make('circle', { class: 'bud' }, inner),
      label: make('g', { class: 'label' }, inner),
      ghost: Boolean(n.ghost), own: n.lang === rules.language,
      state: 'hidden', // or 'word' once it can be read, or 'found'
      sizes: {}, as: '', half: 0, reach: 0, // how far it reaches to either side, and up and down: see trim()
      from: 0, to: 0, // how much of its branch has grown
    };
    item.frame = make('rect', { class: 'frame' }, item.label);
    item.pill = make('rect', { class: 'pill' }, item.label);
    item.word = make('text', { class: 'word' }, item.label);
    item.under = make('text', { class: 'under' }, item.label);
    if (id === start) item.state = 'word';
    return item;
  }

  /**
   * Set a word as it should be now: a bud, or the word as the player can read it aloud. Below that, when it's from,
   * or which language it is and what it means there. The card has the rest.
   */
  write(item) {
    const { size, tree } = this;
    const { language, shortName, quote, isolate } = tree.rules;
    const n = tree.nodes[item.id];
    const { state, g } = item;
    if (item.ghost) {
      item.sizes = { full: NOTHING, named: NOTHING, bare: NOTHING };
      return;
    }
    const hidden = state === 'hidden';
    g.classList.toggle('hidden', hidden);
    g.classList.toggle('found', state === 'found');
    if (state === 'found') g.dataset.rank = this.rank(item.id);
    const r = item.own ? size.bud : size.bud / 2;
    item.bud.setAttribute('r', r);
    if (hidden) {
      item.as = item.written = '';
      const dot = { half: r, reach: r };
      item.sizes = { full: dot, named: dot, bare: dot };
      this.trim(item, 'full');
      return;
    }
    const part = (name, text, parent) => Object.assign(make('tspan', { class: name }, parent), { textContent: text });
    const narrow = size !== LARGE;
    const start = item.id === tree.start;
    const face = isolate(item.typed ?? written(tree, n, this.say(n)).face); // how it's really spelled is on its card
    const meaning = this.translate(n);
    // To measure a word is slow, so it's only done if anything about it has changed.
    const now = [state, face, meaning, narrow, this.open].join('|');
    if (now === item.written) {
      this.trim(item, 'full');
      return;
    }
    item.written = now;
    g.classList.remove('named'); // or else what's hidden would have no width
    item.word.textContent = face;
    let means = null;
    item.under.textContent = '';
    if (n.lang !== language) {
      part('lang', shortName(n.lang), item.under);
      if (meaning) means = part('means', ` ${quote(isolate(meaning))}`, item.under);
    } else if (this.labels) {
      if (!start) part('lang', shortName(n.lang), item.under);
    } else {
      const date = dateOf(tree, item.id);
      part('date', (narrow ? date?.tiny : date?.brief) ?? '', item.under);
    }
    const { open } = this;
    const high = start ? size.start * this.loud : open && !item.own ? size.word * 0.88 : size.word;
    const boxed = start || state === 'found' || (open && item.own); // in the end, all the answers stand on something
    item.clear = boxed ? -1 : CLEAR;
    item.word.style.fontSize = `${high}px`;
    item.under.style.fontSize = `${size.under * (open && !item.own ? 0.94 : 1)}px`;
    const long = item.word.getComputedTextLength() / 2;
    // On a phone, what a foreign word means may need a line of its own, below the language.
    const all = item.under.getComputedTextLength() / 2;
    const second = means ? means.getComputedTextLength() / 2 : 0;
    const apart = means && narrow && 2 * all > Math.max(ONE_LINE, 2 * long);
    if (apart) for (const [k, v] of Object.entries({ x: 0, dy: '1.12em' })) means.setAttribute(k, v);
    // One, two or three lines, centred on the word's place, and what they stand on.
    const lines = (more, below) => {
      const tall = high * 1.16 + more * size.under * 1.2;
      const snug = state !== 'found' && !start && narrow; // an answer that was missed, on a phone
      const [padX, padY] = boxed ? [size.word * (snug ? 0.24 : 0.5), size.word * (snug ? 0.04 : more ? 0.16 : 0.12)] : [2, 0];
      return { half: Math.max(long, below) + padX, reach: tall / 2 + padY, at: [-tall / 2 + high * 0.92, -tall / 2 + high * 1.16 + size.under * 0.93], round: boxed ? size.word * 0.42 : 0 };
    };
    const bare = lines(0, 0);
    const named = means ? lines(1, all - second) : item.under.textContent ? lines(1, all) : bare;
    item.sizes = { full: means ? (apart ? lines(2, Math.max(all - second, second)) : lines(1, all)) : named, named: item.own ? bare : named, bare, dot: { half: r, reach: 0 } }; // branches run right through a knot
    item.as = '';
    this.trim(item, 'full');
  }

  /** Show a word in `full`, `named`, with only its language below it if it's a foreign one, `bare`, with nothing, or only as a `dot`. */
  trim(item, as) {
    if (item.as === as) return;
    const { half, reach, at, round } = item.sizes[as];
    Object.assign(item, { as, half, reach });
    if (!at) return;
    const { full, named, bare } = item.sizes;
    item.g.classList.toggle('short', as === 'bare' && full !== bare);
    item.g.classList.toggle('named', as === 'named' && full !== named);
    item.word.setAttribute('y', at[0].toFixed(1));
    if (as !== 'bare') item.under.setAttribute('y', at[1].toFixed(1)); // it fades out where it is
    for (const [k, v] of Object.entries({ x: -half, y: -reach, width: 2 * half, height: 2 * reach, rx: round })) item.pill.setAttribute(k, v.toFixed(1));
    for (const [k, v] of Object.entries({ x: -half - FRAME, y: -reach - FRAME, width: 2 * (half + FRAME), height: 2 * (reach + FRAME), rx: (round || 5) + FRAME })) item.frame.setAttribute(k, v.toFixed(1));
  }

  /** What this word will be once the light is there. Until then it takes up the room, but can't be seen. */
  expect(id, state, spelling = '') {
    const item = this.items.get(id) ?? this.add(id);
    if (item.ghost || item.state === 'found') return item;
    // "dubious" counts as "doubt"; show players the form they typed.
    if (state === 'found' && item.own) {
      item.typed = this.typed.get(id) ?? this.tree.nodes[id].aliases.find((a) => a.toLowerCase() === spelling.trim().toLowerCase());
      this.typed.set(id, item.typed);
    }
    if (item.state !== state) {
      if (item.state === 'hidden') item.g.classList.add('coming');
      item.state = state;
    }
    this.write(item);
    return item;
  }

  /** The light is there. */
  reach(id) {
    this.items.get(id).g.classList.remove('coming', 'unborn');
    this.pulse(id);
  }

  // ---- Where everything is ----

  /** The part of the drawing that is free for the tree. */
  measure() {
    const frame = this.svg.getBoundingClientRect();
    const { left, top, width, height } = this.room.getBoundingClientRect();
    const size = width >= NARROW ? LARGE : SMALL;
    const margin = this.sky && roomy.matches ? AGE.margin : 0;
    const { rtl } = this.tree.rules;
    return {
      size, margin, W: frame.width, H: frame.height, top: frame.top,
      far: left - frame.left + (rtl ? AGE.edge : width - AGE.edge), // where the names of the ages stand
      l: left - frame.left + size.side + (rtl ? margin : 0),
      t: top - frame.top,
      w: Math.max(40, width - 2 * size.side - margin),
      h: Math.max(40, height),
    };
  }

  /**
   * How the tree stands with its words at this scale and in this `mode`, `full`, `named` or `bare` (see trim()):
   * how far to the right each word is, on which line, how many of the player's own language still have no room (`tight`), and
   * of the player's finds (`lost`), with the words of `folds` as knots, and how high the tree is if no row that can do with less is higher than `level`.
   * A crowded row has two lines, any other one. `ages` are the ones that the rows are in, if they are to be seen.
   */
  shape(ids, rows, ages, free, scale, mode, folds) {
    const { tree } = this;
    const items = { get: (id) => this.items.get(id) ?? this.spare.get(id) };
    const knot = (id) => folds.has(id);
    const { size } = free;
    // Where words touch, the words of their row stand higher and lower by turns. If that isn't enough, those of other languages
    // make room: first their second line, and then they have to do with the room that's left.
    const crowded = new Set();
    let placed;
    let across;
    let tight;
    let lost;
    let dense = false; // did anything have to give way?
    let mute = false; // and even the languages?
    for (const least of [3, 3, 3, 2, 1, 0]) {
      const wide = (id) => {
        const item = items.get(id);
        return scale * item.sizes[knot(id) ? 'dot' : item.own || least > 2 || mode === 'bare' ? mode : least > 1 ? 'named' : 'bare'].half;
      };
      const half = (id) => (items.get(id).own || least ? wide(id) : Math.min(wide(id), scale * size.bud));
      mute = least < 2 && mode !== 'bare';
      placed = layout(tree, ids, { rows, half, gap: size.gap * scale, crowded });
      across = stretch([...placed.x].map(([id, at]) => ({ x: at, half: wide(id) })), free.w);
      const last = new Map(); // line -> how far to the right its words reach, those of the player's own language, and the finds
      let touch = false;
      tight = lost = 0;
      for (const [id, at] of [...placed.x].sort((p, q) => p[1] - q[1])) {
        const { ghost, own, state } = items.get(id);
        if (ghost || knot(id)) continue;
        const found = state === 'found';
        const line = `${rows.get(id)}${placed.lower.has(id) ? 'b' : 'a'}`;
        const [left, right] = [across(at) - half(id), across(at) + half(id)];
        const before = last.get(line) ?? { any: -Infinity, own: -Infinity, found: -Infinity };
        if (left < before.any - 1) {
          touch = true;
          crowded.add(rows.get(id));
        }
        if (own && left < before.own - 2) tight++;
        if (found && left < before.found - 8 * scale) lost++;
        last.set(line, { any: right, own: own ? right : before.own, found: found ? right : before.found });
      }
      if (!touch) break;
      dense = true;
    }
    const { x, tips, lower } = placed;
    const at = (id) => x.get(id);

    const lines = [];
    const first = []; // row -> the number of its first line
    for (let row = 0; row <= Math.max(...rows.values()); row++) {
      first.push(lines.length);
      for (let i = crowded.has(row) ? 2 : 1; i > 0; i--) lines.push({ tall: 0, slant: 0, share: crowded.has(row) ? size.double / 2 : 1 });
    }
    const line = (id) => first[rows.get(id)] + (lower.has(id) ? 1 : 0);
    for (const id of x.keys()) {
      const item = items.get(id);
      // Branches that go far to the side need more room to come down.
      const { parent } = tree.nodes[id];
      if (x.has(parent)) {
        const under = lines[first[rows.get(parent) + 1]];
        const aside = Math.abs(across(at(id)) - across(at(parent)));
        under.share = Math.max(under.share, 1 + clamp((aside - 60 * scale) / (size.fair * 6), 0, 1.1));
        under.slant = Math.max(under.slant, SLANT * clamp(aside / 40, 0, 1)); // at the very least, or it would run into the words beside it
      }
      if (!item.ghost) lines[line(id)].tall = Math.max(lines[line(id)].tall, 2 * scale * item.sizes[knot(id) ? 'dot' : mode].reach);
    }
    for (let row = 0; row < first.length; row++) { // one with nothing but knots in it can be low
      if (folds.size && [...rows].every(([id, at]) => at !== row || items.get(id).ghost || knot(id))) lines[first[row]].share *= 0.55;
    }
    // The room above the tree and below it, and what each line takes up
    const heights = (level) => {
      const all = lines.map(({ tall, share, slant }) => Math.max(tall + (size.twig + slant) * scale, level * share));
      for (const { from, to } of ages) { // an age is high enough for its name
        const [a, b] = [first[from], first[to + 1] ?? lines.length];
        const more = Math.max(AGE.room * scale, AGE.name - all.slice(a, b).reduce((sum, h) => sum + h, 0));
        for (let i = a; i < b; i++) all[i] += more / (b - a);
      }
      return all;
    };
    const high = (level) => 2 * size.edge + heights(level).reduce((a, b) => a + b, 0);
    return { scale, mode, folds, tight, lost, dense, mute, x, tips, across, lines, first, line, heights, high };
  }

  /** What the player loses if this step folds up: its meaning, unless it only says again what the word above it means, a new language, and that somebody really wrote it. */
  stepWorth(id) {
    const { nodes } = this.tree;
    const n = nodes[id];
    const [here, above] = [this.translate(n), this.translate(nodes[n.parent])];
    const news = here && !here.split(', ').every((part) => above.includes(part));
    return 1 + (news ? 1.5 : 0) + (n.lang === nodes[n.parent].lang ? 0 : 0.7) + (n.reconstructed ? 0 : 0.5);
  }

  /** Some ways to fold up steps, from none to all: those that say the least first, or whole rows, which makes the tree lower. What is `gone` with them, and how many words are `left` with something under them. */
  folds(ids, rows) {
    const steps = [...ids].filter((id) => this.isStep(id, ids)).map((id) => ({ id, row: rows.get(id), worth: this.stepWorth(id) })).sort((a, b) => a.worth - b.worth || b.row - a.row);
    const { nodes, rules } = this.tree;
    const foreign = [...ids].filter((id) => !nodes[id].ghost && nodes[id].lang !== rules.language).length;
    const sum = (some) => some.reduce((n, { worth }) => n + worth, 0);
    const bare = [...new Set(steps.map(({ row }) => row))].filter((row) => [...rows].every(([id, at]) => at !== row || nodes[id].ghost || steps.some((step) => step.id === id)))
      .map((row) => steps.filter((step) => step.row === row)).sort((a, b) => sum(a) - sum(b));
    const all = [[], ...[0.2, 0.4, 0.6, 0.8, 1].map((share) => steps.slice(0, Math.ceil(share * steps.length))), ...bare.map((_, i) => bare.slice(0, i + 1).flat())];
    return [...new Map(all.map((some) => [some.map(({ id }) => id).sort((a, b) => a - b).join(), some])).values()]
      .map((some) => ({ folds: new Set(some.map(({ id }) => id)), gone: sum(some), left: foreign - some.length }));
  }

  /** How a tree of these words would stand, as large as it can be: which row each is in, in which ages, and its shape(). With `plain`, only as long as nothing has to go for it. */
  arrange(ids, free, plain = false) {
    const { rows, ages } = free.margin ? strips(this.tree, ids) : { rows: generations(this.tree, ids), ages: [] };
    const { least } = free.size;
    const none = new Set();
    let shape = null;
    /** Take this one if it's better than what there was. True if nothing better can come. */
    const consider = (scale, mode, folds, whole = false) => {
      const next = this.shape(ids, rows, ages, free, scale, mode, folds);
      next.fits = next.high(0) <= free.h;
      if (this.open && whole && next.dense) return false;
      if (scale > 1 && (next.dense || next.high(free.size.fair * scale * 1.08) > free.h)) return false; // only with room to spare
      if (!shape?.fits || (next.fits && (next.lost < shape.lost || ((next.tight < shape.tight || (next.tight === shape.tight && next.mute < shape.mute)) && scale >= least)))) shape = next;
      return shape.fits && !shape.lost && !shape.tight && !shape.mute;
    };
    if (SIZES.some((scale) => scale >= least && consider(scale, 'full', none, true)) || plain) return { rows, ages, shape };
    const ways = this.folds(ids, rows).flatMap(({ folds, gone, left }) => Object.entries(LESS).map(([mode, less]) => ({ mode, folds, cost: gone + less * left }))).sort((a, b) => a.cost - b.cost);
    if (ways.some(({ mode, folds, cost }) => cost && consider(least, mode, folds))) return { rows, ages, shape };
    const { folds } = ways.reduce((a, b) => (b.folds.size > a.folds.size ? b : a));
    for (const [share, mode] of LAST) if (consider(least * share, mode, folds) || (shape.fits && !shape.lost)) break;
    return { rows, ages, shape };
  }

  /** Measure the room, and the words again if they have to be of another size now. */
  survey() {
    const free = this.measure();
    if (free.size !== this.size) {
      this.size = free.size;
      for (const item of [...this.items.values(), ...this.spare.values()]) this.write(item);
    }
    return free;
  }

  /** Work out where everything belongs. The words themselves only go there in settle() or glide(). */
  plan() {
    const free = this.survey();
    const { size } = free;
    const { items, tree } = this;
    const { rows, ages, shape } = this.arrange(this.ids, free);
    // All rows are equally high, as far as what's in them allows it.
    let [level, more] = [0, size.most * shape.scale];
    if (shape.high(more) <= free.h) level = more;
    for (let i = 0; i < 16 && level < more; i++) {
      const half = (level + more) / 2;
      if (shape.high(half) <= free.h) level = half; else more = half;
    }
    const squeeze = Math.min(1, free.h / shape.high(level));
    const middles = [];
    const tops = [];
    let y = size.edge * squeeze;
    for (const tall of shape.heights(level)) {
      tops.push(y);
      middles.push(y + (tall * squeeze) / 2);
      y += tall * squeeze;
    }
    y += size.edge * squeeze;
    const { scale, x, tips, across, lines, first, line } = shape;
    // How many steps there are below each word, at most.
    const deep = new Map();
    const kidsOf = (id) => tree.nodes[id].kids.filter((kid) => x.has(kid));
    const depth = (id) => { deep.set(id, Math.max(-1, ...kidsOf(id).map(depth)) + 1); return deep.get(id); };
    for (const id of x.keys()) if (!x.has(tree.nodes[id].parent)) depth(id);
    const last = [...deep.values()].filter((n) => !n).length;
    const between = shape.heights(level).slice(1).map((tall, i) => tall * squeeze - lines[i + 1].tall);
    const girth = clamp(Math.min(free.w / last / ROOM[0], between.reduce((a, b) => a + b, 0) / Math.max(1, between.length) / ROOM[1]), 0.62, 1);
    const thick = (id) => girth * (WIDTH.tip + WIDTH.more * Math.sqrt(tips.get(id) - 1) + WIDTH.step * deep.get(id));
    for (const [id, at] of x) {
      const { parent } = tree.nodes[id];
      const next = first[rows.get(parent) + 1];
      const goesOn = x.has(parent) && x.has(tree.nodes[parent].parent) && kidsOf(parent).length === 1; // it's the same branch as above
      items.get(id).aim = {
        x: across(at),
        y: middles[line(id)],
        // Its branch has turned straight down before it passes the words of the next row.
        bend: next === undefined ? 0 : middles[next] - lines[next].tall / 2 - 4,
        thin: thick(id),
        wide: goesOn ? thick(parent) : thick(id) + 1.5 * girth,
      };
    }
    Object.assign(this, { free, rows, high: y, scale, girth, folded: shape.folds });
    this.ages = new Map(ages.map(({ age, from }) => [age, tops[first[from]]]));
    this.name(ages);
  }

  /** Is this word of another language only a step on the way to one other word? The way up from the puzzle word doesn't count. */
  isStep(id, ids = this.ids) {
    const { nodes, trunks, rules } = this.tree;
    return nodes[id].lang !== rules.language && !this.way?.has(id) && !this.near?.has(id) && nodes[id].parent >= 0 && !trunks.some((trunk) => trunk.includes(id))
      && nodes[id].kids.filter((kid) => ids.has(kid)).length === 1;
  }

  /** Let every branch come down in as wide an arc as it can without touching a word or crossing another branch. */
  drape() {
    const { items, scale: k, tree } = this;
    const LEVELS = 12;
    const all = [...items.values()].filter((item) => items.has(tree.nodes[item.id].parent) && !item.ghost).map((item) => {
      const from = items.get(tree.nodes[item.id].parent);
      const [a, b] = [this.exit(from, from.aim, k), { x: item.aim.x, y: item.aim.y - this.top(item, k) }];
      return { item, from, a, b };
    });
    // Between two words that are close to each other, a thick one would only be a blob.
    for (const { item, a, b } of all) {
      const most = Math.max(WIDTH.tip * this.girth, (STUB * (b.y - a.y)) / k);
      for (const end of ['wide', 'thin']) item.aim[end] = Math.min(item.aim[end], most);
    }
    // Where a branch is at some heights between its ends, as if it were a line that only ever goes down.
    const trace = (one, turn) => {
      const points = line(one.a, one.b, Math.min(turn, one.b.y));
      let i = 1;
      return (y) => {
        if (y < points[i - 1].y) i = 1;
        while (i < points.length - 1 && points[i].y < y) i++;
        const [p, q] = [points[i - 1], points[i]];
        return mix(p.x, q.x, clamp((y - p.y) / Math.max(0.1, q.y - p.y), 0, 1));
      };
    };
    for (const one of all) one.way = trace(one, one.item.aim.bend);
    const words = [...items.values()].filter((item) => !item.ghost);
    const clears = (one, way) => {
      const { a, b, item } = one;
      for (const word of words) {
        if (word === item || word === one.from) continue;
        const [top, bottom] = [Math.max(a.y, word.aim.y - word.reach * k - 3), Math.min(b.y, word.aim.y + word.reach * k + 3)];
        for (let y = top; y <= bottom; y += 9) if (Math.abs(way(y) - word.aim.x) < word.half * k + item.aim.thin / 2 + 7) return false;
      }
      for (const other of all) {
        if (other === one) continue;
        const [top, bottom] = [Math.max(a.y, other.a.y), Math.min(b.y, other.b.y)];
        if (top >= bottom) continue;
        const kin = other.from === one.from;
        const side = Math.sign(b.x - other.b.x);
        for (let i = 1; i <= LEVELS; i++) {
          const y = mix(top, bottom, i / LEVELS);
          const gap = (way(y) - other.way(y)) * side;
          if (gap < (kin ? -0.5 : 14 * k)) return false;
        }
      }
      return true;
    };
    for (const one of all.sort((p, q) => Math.abs(p.b.x - p.a.x) - Math.abs(q.b.x - q.a.x))) {
      const least = one.item.aim.bend;
      const most = Math.min(one.b.y, one.a.y + Math.max(1.5 * Math.abs(one.b.x - one.a.x), 60 * k));
      for (const share of [1, 0.75, 0.5, 0.25]) {
        const turn = mix(least, most, share);
        if (turn <= least + 4) break;
        const way = trace(one, turn);
        if (!clears(one, way)) continue;
        one.way = way;
        one.item.aim.bend = turn;
        break;
      }
    }
  }

  /** How far above and below the middle of a word its branches end. They don't touch the writing. Knots they run through. */
  top({ as, reach, clear }, k) { return (as === 'dot' ? 0 : reach + (clear ?? 0)) * k; }

  /** Where a branch leaves a word, which stands at `at`. */
  exit(from, at, k) { return { x: at.x, y: at.y + this.top(from, k) }; }

  /** The camera at this scale, as near to a point as it can be without showing what lies beyond the edges. */
  bound({ x, y }, z = this.zoom) {
    const { free, high } = this;
    const within = (v, all, room) => (all * z <= room + 1 ? all / 2 : clamp(v, room / 2 / z, all - room / 2 / z));
    return { z, x: within(x, free.w, free.w), y: within(y, high, free.h) };
  }

  /** Has the player enlarged the tree, so that part of it is out of sight? */
  get beyond() { return this.camera.z > 1.001; }

  /** How large the words are. They grow less than the tree does, so that there's more room between them. */
  get k() { return this.drawn * Math.sqrt(this.camera.z); }

  /** Put everything where it belongs, at once. */
  settle() {
    this.plan();
    for (const item of this.items.values()) Object.assign(item, item.aim);
    this.camera = this.bound(this.items.get(this.focus).aim);
    this.drawn = this.scale;
    this.edges = this.ages;
    this.glides++;
    this.declutter();
    this.drape();
    this.draw();
  }

  /** Let everything glide to where it belongs now. */
  async glide(ms, focus = this.focus) {
    this.focus = focus;
    const mine = ++this.glides;
    const MOVES = ['x', 'y', 'bend', 'wide', 'thin'];
    const before = new Map([...this.items].map(([id, item]) => [id, Object.fromEntries(MOVES.map((key) => [key, item[key]]))]));
    const { drawn, edges } = this;
    this.plan();
    this.declutter();
    this.drape();
    const { scale } = this;
    const camera = this.bound(this.items.get(focus).aim);
    const follow = this.follower(camera);
    // An age that is new opens up above the next one, and one that nothing is left of closes there.
    const { ages, free, high } = this;
    const beginning = (all, age) => all.get(age) ?? Math.min(...[...all].filter(([other]) => other > age).map(([, y]) => y), Math.max(high, free.H) + AGE.soft);
    const moves = [...new Set([...edges.keys(), ...ages.keys()])].sort((a, b) => a - b).map((age) => [age, beginning(edges, age), beginning(ages, age)]);
    await this.tween(calm.matches ? 0 : ms, easeInOut, (t) => {
      for (const [id, item] of this.items) {
        const from = before.get(id);
        for (const key of MOVES) item[key] = from?.[key] === undefined ? item.aim[key] : mix(from[key], item.aim[key], t);
      }
      this.drawn = mix(drawn, scale, t);
      this.edges = t < 1 ? new Map(moves.map(([age, from, to]) => [age, mix(from, to, t)])) : ages;
      follow(t);
      this.draw();
    }, () => this.dead || mine !== this.glides);
  }

  /** Returns a function that takes the camera from here to `to`, unless the player is moving the tree. */
  follower(to) {
    const from = { ...this.camera };
    let held = false;
    return (t) => {
      held ||= performance.now() < this.heldUntil;
      if (!held) this.camera = { x: mix(from.x, to.x, t), y: mix(from.y, to.y, t), z: mix(from.z, to.z, t) };
    };
  }

  /**
   * Where words would run into each other, the more important one stays, and the other is a dot until there's more room.
   * Then each has what belongs below it, if that isn't in the way of any other, nor of a branch.
   */
  declutter() {
    const { start, trunks } = this.tree;
    const trunk = new Set(trunks.flat());
    const z = this.zoom;
    const k = this.scale * Math.sqrt(z);
    const rank = ({ id, state, own }) => (this.way?.has(id) ? 8 : id === start ? 7 : state === 'found' ? 6 : trunk.has(id) ? 4 : own ? 3 : 2);
    const boxOf = ({ aim }, { half, reach }) => [aim.x * z - half * k, aim.y * z - reach * k, aim.x * z + half * k, aim.y * z + reach * k];
    const apart = (a, b, across, down) => a[0] >= b[2] - across || b[0] >= a[2] - across || a[1] >= b[3] - down || b[1] >= a[3] - down;
    const { free: { w, size }, high } = this;
    const inside = ([a, b, c, d], more = 0) => a >= -size.side && c <= w * z + size.side && b >= -more && d <= high * z + more;
    const shown = []; // { item, box } for each word that stays
    const readable = [...this.items.values()].filter((item) => !item.ghost && item.state !== 'hidden');
    for (const item of readable.sort((a, b) => rank(b) - rank(a))) {
      const box = boxOf(item, item.sizes.bare);
      const room = item.state === 'found' ? [8 * k, 6 * k] : [1, 2]; // the frames of the player's own finds may touch, but they shouldn't disappear
      const fits = !this.folded.has(item.id) && inside(box, 5) && shown.every((other) => apart(box, other.box, ...room));
      item.g.classList.toggle('tucked', !fits);
      if (fits) {
        shown.push({ item, box });
        continue;
      }
      this.trim(item, 'dot');
      this.words.prepend(item.g); // behind the words that can be read
    }
    const boxes = new Map(shown.map((one) => [one.item.id, one]));
    const clear = (upper, lower) => { // is there room for the branch between them?
      const aside = Math.abs(upper[0] + upper[2] - lower[0] - lower[2]) / 2;
      return lower[1] - upper[3] >= (aside > 40 ? 6 : 2) * k;
    };
    const has = (one, as) => {
      const box = boxOf(one.item, one.item.sizes[as]);
      const { parent, kids } = this.tree.nodes[one.item.id];
      const branches = (!boxes.has(parent) || clear(boxes.get(parent).box, box)) && kids.every((kid) => !boxes.has(kid) || clear(box, boxes.get(kid).box));
      return branches && inside(box) && shown.every((other) => other === one || apart(box, other.box, 6 * k, 2)) ? box : null;
    };
    // First the language of every foreign word, and then what else there's room for.
    for (const as of ['named', 'full']) {
      for (const one of shown) {
        if (as === 'named' && one.item.own) continue;
        const box = has(one, as);
        if (box) Object.assign(one, { box, as });
      }
    }
    for (const { item, as = 'bare' } of shown) this.trim(item, as);
  }

  // ---- The drawing ----

  draw() {
    const { free, camera, items, tree } = this;
    const { z } = camera;
    const { k } = this;
    const X = (x) => free.l + free.w / 2 + (x - camera.x) * z;
    const Y = (y) => free.t + free.h / 2 + (y - camera.y) * z;
    // Enlarged and moved up, the tree goes under the top bar. It thins out there, rather than being cut off along a line.
    const over = this.beyond ? Math.round(clamp(-Y(0), 0, FADE_UNDER)) : 0;
    if (over !== this.over) {
      this.over = over;
      this.svg.style.maskImage = this.svg.style.webkitMaskImage = over ? `linear-gradient(transparent, #000 ${over}px)` : '';
    }
    for (const item of items.values()) {
      if (item.x === undefined) continue; // it has no place yet: see glide()
      [item.X, item.Y] = [X(item.x), Y(item.y)];
      if (item.ghost) continue;
      const at = `translate(${item.X.toFixed(1)} ${item.Y.toFixed(1)})${k === 1 ? '' : ` scale(${k.toFixed(3)})`}`;
      if (at !== item.at) item.g.setAttribute('transform', item.at = at); // one that hasn't moved costs nothing
    }
    for (const item of items.values()) {
      const from = items.get(tree.nodes[item.id].parent);
      if (from?.x === undefined || item.x === undefined) continue; // it isn't there yet
      const to = item.ghost ? items.get(tree.join.child) : item;
      const a = this.exit(from, { x: from.X, y: from.Y }, k);
      const b = { x: to.X, y: Math.max(a.y + 1, to.Y - this.top(to, k)) };
      item.line = line(a, b, clamp(Y(item.bend), Math.min(a.y + 10, b.y), Math.max(a.y, b.y)));
      this.grow(item);
    }
    this.drawAges(Y);
  }

  /** The names of these ages, with their years. An age may have another name once there are words of other languages in it. */
  name(ages) {
    for (const [age, { text }] of this.labelled) {
      if (ages.some((one) => one.age === age)) continue;
      text.remove();
      this.labelled.delete(age);
    }
    for (const { age, name, years } of ages) {
      if (this.labelled.get(age)?.name === name) continue;
      this.labelled.get(age)?.text.remove();
      const text = make('text', { class: 'age' }, this.names);
      make('tspan', { class: 'age-name' }, text).textContent = name;
      make('tspan', { x: 0, dy: 18 }, text).textContent = years;
      this.labelled.set(age, { name, text });
    }
  }

  /**
   * Each age has a colour of its own behind the tree, the older the warmer. Each lies on the older ones and reaches down to the foot of the
   * page, so that nothing has to be painted when they move.
   */
  drawAges(Y) {
    const { sky, free, edges, labelled } = this;
    if (!sky) return;
    for (const strip of [...sky.children]) if (!edges.has(Number(strip.dataset.age))) strip.remove();
    const all = [...edges];
    all.forEach(([age, y], i) => {
      let strip = sky.querySelector(`[data-age='${age}']`);
      if (!strip) {
        strip = Object.assign(document.createElement('div'), { className: 'era' });
        strip.dataset.age = age;
        sky.insertBefore(strip, [...sky.children].find((other) => Number(other.dataset.age) > age) ?? null);
      }
      const top = i ? Y(y) : -free.top;
      const at = `translateY(${(free.top + top - (i ? AGE.soft / 2 : AGE.soft)).toFixed(1)}px)`;
      if (strip.style.transform !== at) strip.style.transform = at;
      const label = labelled.get(age);
      if (!label) return;
      // The name stands in the middle of what there is to see of its age, unless that's too little, or an enlarged tree is in its way.
      const [from, to] = [Math.max(i ? top : 0, free.t), Math.min(all[i + 1] ? Y(all[i + 1][1]) : free.H, free.t + free.h)];
      const middle = (from + to) / 2;
      const taken = this.beyond && [...this.items.values()].some(({ X, Y: down, half, reach }) => Math.abs(X - free.far) < AGE.margin + half * this.k && Math.abs(down - middle) < AGE.name / 2 + reach * this.k);
      label.text.setAttribute('transform', `translate(${free.far.toFixed(1)} ${(middle - 4).toFixed(1)})`);
      label.text.classList.toggle('away', taken || to - from < AGE.name - 4);
    });
  }

  /** Draw as much of a branch as has grown. */
  grow(item) {
    const { id, from, to, wide, thin } = item;
    if (!item.line) return;
    const { k } = this;
    const worn = Math.min(WIDTH.worn, 0.9 * Math.max(0, (this.uses.get(id) ?? 0) - 1));
    const there = to > from;
    item.bough.style.display = there ? '' : 'none';
    if (!there) return;
    const d = limb(item.line, { wide: (wide + worn) * k, thin: (thin + worn) * k, from, to, k });
    if (d !== item.d) item.limb.setAttribute('d', item.d = d);
  }

  /** Call `step` every frame with 0 to 1. Ends early, without a last step, once `stale()` is true. */
  tween(ms, ease, step, stale = () => this.dead) {
    return new Promise((resolve) => {
      if (this.dead || stale()) { resolve(); return; }
      if (!ms) { step(1); resolve(); return; }
      const t0 = performance.now();
      let last = 0;
      const frame = (now) => {
        if (this.dead || stale()) { resolve(); return; }
        if (now - last < LEAST) { requestAnimationFrame(frame); return; }
        last = now;
        const t = clamp(((now - t0) * this.speed) / ms, 0, 1);
        step(ease(t));
        if (t < 1) requestAnimationFrame(frame);
        else resolve();
      };
      requestAnimationFrame(frame);
    });
  }

  // ---- Journeys ----

  /** Everything that these journeys found, without any animation, when a game is picked up again. */
  restore(trips) {
    for (const trip of trips) {
      const { all, rise, down, targets, spelling } = trip;
      this.wear(trip);
      for (const id of all) if (!this.items.has(id)) this.add(id);
      for (const id of all) {
        if (targets.includes(id)) this.expect(id, 'found', spelling);
        else if (!this.veil(this.tree.nodes[id])) this.expect(id, 'word');
        this.items.get(id).g.classList.remove('coming', 'unborn');
      }
      for (const id of [...rise, ...down.flat()]) Object.assign(this.items.get(id), { from: 0, to: 1 });
    }
    this.settle();
  }

  /** Count a journey along each of its branches. */
  wear({ up, rise, down }) {
    for (const id of [...rise, ...down.flat()]) this.uses.set(id, (this.uses.get(id) ?? 0) + 1);
    this.met.add(up.at(-1));
  }

  /**
   * Play one journey: a pause at the root, then down to the target(s). (In a word made of two, first up to the common ancestor.)
   * Branches that earlier journeys have been along go by faster. `pace` below 1 is faster too. `on` gets a callback per event:
   * branch(ids), cross(nodes, toPast), word(ids, isTop), ancestor(id), arrive(ids). At the end it waits for stay() before the light goes out.
   */
  async travel(trip, on = {}, pace = 1) {
    const { up, rise, down, all, targets, spelling } = trip;
    const speed = (...edges) => pace * Math.max(...edges.map((id) => haste(this.uses.get(id) ?? 0)));
    const pause = (up.length === 1 ? 600 : 1000) * pace * (this.met.has(up.at(-1)) ? 0.4 : 1);
    this.busy = true;
    this.near = new Set(all); // nothing on the way is folded up
    const lit = [...rise, ...down.flat()];
    // Once another round takes over, let this journey run out in silence.
    const tell = (event, ...details) => { if (!this.dead) on[event]?.(...details); };
    const cross = (nodes, toPast) => tell('cross', nodes, toPast);
    // Room for every word on the way before the light sets out. What a word means may have been held back until now.
    for (const id of all) if (!this.items.has(id)) this.add(id);
    for (const id of all) {
      if (targets.includes(id)) this.expect(id, 'found', spelling);
      else if (!this.veil(this.tree.nodes[id])) this.expect(id, 'word');
    }
    for (const item of this.items.values()) if (item.state === 'word') this.write(item);
    await this.glide(620, up[0]);

    const start = this.items.get(up[0]);
    const light = this.light({ x: start.X, y: start.Y - start.reach * this.k });
    this.reach(up[0]);
    await wait((HOLD * (rise.length ? speed(rise[0]) : pace)) / this.speed);

    for (let i = 1; i < up.length; i++) {
      const quick = speed(rise[i - 1]);
      tell('branch', [rise[i - 1]]);
      this.kindle([rise[i - 1]]);
      await this.ride([{ light, edge: rise[i - 1], rising: true }], STEP * quick, { cross });
      const last = i === up.length - 1;
      this.reach(up[i]);
      if (last && down.length) tell('ancestor', up[i]);
      tell('word', [up[i]], last && down.length > 0);
      if (!last) await wait((HOLD * quick) / this.speed);
    }

    let lights = new Map(); // node id -> the light that rests on it
    if (down.length) {
      // The pause where it sets out.
      const top = up.at(-1);
      if (up.length === 1) tell('ancestor', top);
      this.ring(top);
      await wait(pause / this.speed);
      light.remove();
    } else {
      lights.set(up.at(-1), light); // the guess was an ancestor, or this is only the way up
    }

    for (const stage of down) {
      const riders = stage.map((id) => ({ edge: id, rising: false, light: this.light(null) }));
      lights.forEach((l) => l.remove());
      const quick = speed(...stage);
      tell('branch', stage);
      this.kindle(stage);
      await this.ride(riders, STEP * quick, { cross });
      lights = new Map(riders.map((r) => [r.edge, r.light]));
      for (const id of stage) this.reach(id);
      tell('word', stage, false);
      await wait((HOLD * quick) / this.speed);
    }
    this.wear(trip);
    tell('arrive', targets);
    lights.forEach((l) => l.classList.add('fade'));
    await wait(500 / this.speed);
    lights.forEach((l) => l.remove());
    if (!this.dead) await on.stay?.(); // the way stays lit for as long as this takes
    this.kindle(lit, false);
    this.busy = false;
    if (!this.dead) await this.glide(350, targets.at(-1) ?? this.tree.start);
  }

  /** The branches of this journey stand out until it's over. */
  kindle(ids, on = true) {
    for (const id of ids) {
      const { bough } = this.items.get(id);
      bough?.classList.toggle('lit', on);
      if (on && bough) this.boughs.append(bough);
    }
  }

  light(p) {
    const g = make('g', { class: 'light' }, this.lights);
    make('circle', { r: 17, class: 'halo' }, g);
    make('circle', { r: 7.5 }, g);
    make('circle', { r: 3, class: 'core' }, g);
    if (p) g.setAttribute('transform', `translate(${p.x} ${p.y})`);
    return g;
  }

  /**
   * Move one or more lights along their branches together. A branch that isn't there yet grows along with the light.
   * Halfway along, it may cross into another language.
   */
  async ride(riders, ms, { cross, stale } = {}) {
    const { nodes } = this.tree;
    for (const r of riders) {
      r.item = this.items.get(r.edge);
      r.grow = r.item.to <= r.item.from;
      const ends = [nodes[nodes[r.edge].parent], nodes[r.edge]];
      [r.from, r.into] = r.rising ? ends.reverse() : ends;
    }
    let crossed = false;
    await this.tween(ms, easeMove, (t) => {
      let lead = null;
      for (const { item, light, rising, grow } of riders) {
        const place = rising ? 1 - t : t;
        if (grow) Object.assign(item, rising ? { from: place, to: 1 } : { from: 0, to: place });
        this.grow(item);
        const p = pointAt(item.line, place);
        light.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
        lead ??= p;
      }
      if (t >= 0.5 && !crossed) {
        crossed = true;
        const over = riders.filter((r) => r.from.lang !== r.into.lang);
        if (over.length) cross?.(over.map((r) => r.into), over[0].rising);
      }
      if (this.beyond && performance.now() > this.heldUntil) { // go along with the light
        const { camera: c, free } = this;
        const to = { x: c.x + (lead.x - free.l - free.w / 2) / c.z, y: c.y + (lead.y - free.t - free.h / 2) / c.z };
        this.camera = this.bound({ x: mix(c.x, to.x, 0.1), y: mix(c.y, to.y, 0.1) }, c.z);
        this.draw();
      }
    }, stale);
  }

  // ---- After the round ----

  /**
   * Let more of the tree grow, from the root down: as much of it as can be read in comfort. `row(n)` is called as each row of words is reached,
   * with those of them that the player found. Words in `stay` are on it in any case.
   */
  async unveil({ row = () => {}, stay = [] } = {}, ms = UNVEIL) {
    const run = ++this.run;
    const stale = () => this.dead || this.run !== run;
    this.svg.classList.add('open');
    this.open = true;
    for (const item of this.items.values()) {
      if (item.state === 'hidden' && !item.ghost) this.reveal(item);
      this.write(item);
    }
    this.stay = stay;
    this.stock();
    this.finds = [...this.items.values()].filter(({ state }) => state === 'found').map(({ id }) => id);
    this.found = new Set(this.finds);
    const { fits, reads } = this.rules();
    this.finds = stepBack(this.tree, this.finds, stay, reads);
    this.guests = stay.filter((id) => id !== this.tree.start && !this.found.has(id));
    this.guests.push(...invite(this.tree, [...this.finds, ...this.guests], fits));
    this.become();
    this.tended = this.free;
    if (this.beyond) this.focus = this.tree.trunk.at(-1);
    await this.glide(ms ? 900 : 0);
    if (stale()) return;

    const { nodes } = this.tree;
    const count = Math.max(...this.rows.values()) + 1;
    const pale = [...this.items.values()].filter((item) => item.bough && item.to <= item.from);
    for (const item of pale) this.recede(item);
    let reached = -1;
    await this.tween(calm.matches ? 0 : ms, (t) => t, (t) => {
      const at = t * count;
      while (reached < count - 1 && at >= reached + 1) {
        reached++;
        const here = [...this.items.values()].filter((item) => !item.ghost && this.rows.get(item.id) === reached);
        for (const item of here) {
          item.g.classList.remove('coming', 'unborn');
          if (item.state === 'found') this.pulse(item.id);
        }
        row(reached, here.filter((item) => item.state === 'found').map((item) => nodes[item.id]));
      }
      for (const item of pale) {
        const [from, to] = [this.rows.get(nodes[item.id].parent), this.rows.get(item.id)];
        const now = clamp((at - from) / (to - from), 0, 1);
        if (now === item.to) continue;
        item.to = now;
        this.grow(item);
      }
      if (this.beyond && performance.now() > this.heldUntil) {
        this.camera = this.bound({ x: this.camera.x, y: t * this.high }, this.camera.z);
        this.draw();
      }
    }, stale);
    if (stale()) return;
    this.finish();
  }

  /** A branch that the player hasn't been along is paler, and stays behind the others. */
  recede({ bough }) {
    bough.classList.add('pale');
    this.boughs.prepend(bough);
  }

  /** The tree as it is once every word on it has shown itself, except those that are still to grow. */
  finish(fresh = new Set()) {
    for (const item of this.items.values()) {
      if (fresh.has(item.id)) continue;
      item.g.classList.remove('coming', 'unborn');
      if (!item.bough) continue;
      if (item.to < 1 && !this.uses.has(item.id)) this.recede(item);
      Object.assign(item, { from: 0, to: 1 });
    }
    this.draw();
  }

  /**
   * Light the way from the root down to this one, and let the rest of the tree step back. If it isn't on the tree, it grows there now,
   * and others may have to make room first. `move` is as in travel().
   */
  async trace(id, { step = () => {} } = {}) {
    const run = ++this.run;
    const stale = () => this.dead || this.run !== run;
    this.finish();
    this.lights.replaceChildren();
    this.kindle([...this.items.keys()], false);
    const fresh = this.admit(id);
    const { up, rise, down, all } = descent(this.tree, [id]);
    const edges = new Set([...rise, ...down.flat()]);
    this.way = new Set(all);
    if (!fresh.size) this.svg.classList.add('dim'); // or else once there's room
    for (const item of this.items.values()) {
      item.g.classList.toggle('way', this.way.has(item.id));
      item.bough?.classList.toggle('way', edges.has(item.id));
    }
    this.heldUntil = 0;
    const still = !this.beyond;
    await this.glide(fresh.size ? TEND : still ? 0 : 400, id);
    if (stale()) return;
    this.svg.classList.add('dim');
    const legs = [...rise.map((edge, i) => ({ edge, rising: true, to: up[i + 1] })), ...down.flat().map((edge) => ({ edge, rising: false, to: edge }))];
    if (calm.matches) { // nothing moves
      this.finish();
      return;
    }
    const ms = clamp(TRACE / Math.max(1, legs.length), 550, 900);
    const first = this.items.get(up[0]);
    const light = this.light({ x: first.X, y: first.Y - first.reach * this.k });
    this.pulse(up[0]);
    await wait(500);
    for (const { edge, rising, to } of legs) {
      if (stale()) break;
      this.kindle([edge]);
      await this.ride([{ light, edge, rising }], ms, { stale });
      if (stale()) break;
      if (fresh.has(to)) this.reach(to);
      step(to);
    }
    light.remove();
    if (!stale()) this.kindle(legs.map(({ edge }) => edge), false);
    if (!stale()) this.pulse(id);
  }

  /** The whole tree again. */
  untrace() {
    this.run++;
    this.finish(); // whatever was still growing
    this.kindle([...this.items.keys()], false);
    this.lights.replaceChildren();
    this.way = null;
    this.svg.classList.remove('dim');
    for (const { g, bough } of this.items.values()) for (const el of [g, bough]) el?.classList.remove('way');
    this.glide(300, this.tree.start);
  }

  /** Of these boxes on the screen, the first one with no word in it, or else the one with the fewest, and never with `id` in it if that can be. */
  vacant(boxes, id) {
    const { left, top } = this.svg.getBoundingClientRect();
    const cost = (box) => [...this.items.values()].reduce((sum, { id: one, ghost, aim, half, reach }) => {
      const [x, y] = [left + this.free.l + aim.x, top + this.free.t + aim.y];
      const [across, up] = [half * this.scale + 4, reach * this.scale + 4];
      const over = !ghost && x + across > box.left && x - across < box.right && y + up > box.top && y - up < box.bottom;
      return sum + (over ? (one === id ? 100 : this.way?.has(one) ? 10 : 1) : 0);
    }, 0);
    return boxes.map((box, i) => ({ i, cost: cost(box) })).sort((a, b) => a.cost - b.cost || a.i - b.i)[0].i;
  }

  // ---- How much there is on it after the round ----

  /** A word that the player didn't find shows itself. */
  reveal(item) {
    item.g.classList.add(item.own ? 'missed' : 'passed');
    this.expect(item.id, 'word');
  }

  /** Measure all the words that may still come. */
  stock() {
    for (const id of new Set([...whole(this.tree), ...this.typed.keys(), ...this.stay.flatMap((id) => lineage(this.tree, id))])) {
      if (this.items.has(id) || this.spare.has(id)) continue;
      const item = this.build(id, this.nursery);
      item.state = this.found?.has(id) ? 'found' : 'word';
      item.typed = this.typed.get(id);
      this.spare.set(id, item);
      this.write(item);
    }
  }

  /** Whether a tree of these words `fits` in comfort, whether everything on it `reads`, and how far the words there are now would have `moved`. */
  rules() {
    const { nodes, rules, start } = this.tree;
    const free = this.survey();
    const { scale, most } = free.size === LARGE ? COMFORT.wide : COMFORT.narrow;
    const count = (ids) => [...ids].filter((id) => id !== start && !nodes[id].ghost && nodes[id].lang === rules.language).length;
    const limit = Math.max(most, count(standing(this.tree, this.finds)) + 2); // two of the others, even if the player has found more than that
    const known = new Map();
    const at = (ids, plain = false) => {
      const key = [plain, ...[...ids].sort((a, b) => a - b)].join();
      if (!known.has(key)) known.set(key, this.arrange(ids, free, plain));
      return known.get(key).shape;
    };
    return {
      fits: (ids) => {
        if (count(ids) > limit) return false;
        const shape = at(ids, true);
        return shape?.fits && shape.mode === 'full' && !shape.folds.size && !shape.dense && shape.scale >= scale;
      },
      reads: (ids) => {
        const shape = at(ids);
        return shape.fits && !shape.lost && !shape.tight && shape.scale >= free.size.least;
      },
      moved: (ids) => {
        const { x, across } = at(ids);
        const both = [...x.keys()].filter((id) => this.items.has(id));
        return both.reduce((sum, id) => sum + Math.abs(across(x.get(id)) - this.items.get(id).aim.x), 0) / both.length / free.w;
      },
    };
  }

  /** Put a word on the tree that isn't there, and take others off it if it's too large then. Returns the ids that have yet to grow. */
  admit(id) {
    const { tree } = this;
    const lately = () => { // the ones looked at last are the last to go
      this.chosen.add(id);
      if (this.guests.includes(id)) this.guests = [...this.guests.filter((one) => one !== id), id];
    };
    if (this.ids.has(id)) {
      lately();
      return new Set();
    }
    const { fits, reads, moved } = this.rules();
    const gone = makeRoom(tree, { finds: this.finds, guests: this.guests, chosen: this.chosen, id, fits, moved });
    this.guests = this.guests.filter((one) => !gone.includes(one));
    if (this.found.has(id)) this.finds.push(id);
    else this.guests.push(id);
    lately();
    this.finds = stepBack(tree, this.finds, [id], (ids) => reads(new Set([...ids, ...standing(tree, this.guests)])));
    return this.become();
  }

  /** Let the tree have its finds and guests on it, and nothing else. Returns the ids that are new. */
  become() {
    const wanted = standing(this.tree, [...this.finds, ...this.guests]);
    this.cut(new Set([...this.ids].filter((id) => !wanted.has(id))));
    const fresh = new Set([...wanted].filter((id) => !this.ids.has(id)));
    for (const id of fresh) {
      this.spare.get(id)?.g.remove();
      this.spare.delete(id);
      const item = this.add(id);
      if (this.found.has(id)) this.expect(id, 'found');
      else if (!item.ghost) this.reveal(item);
      if (item.bough && !this.uses.has(id)) this.recede(item);
    }
    return fresh;
  }

  /** Cut these words off. Each branch comes away in one piece, sinks a little and fades. */
  cut(ids) {
    for (const top of ids) {
      if (ids.has(this.tree.nodes[top].parent)) continue;
      const piece = make('g', { class: 'piece' }, this.falling);
      const { line, X, Y } = this.items.get(top);
      const { x, y } = line?.[0] ?? { x: X, y: Y };
      for (const id of [...ids].filter((one) => lineage(this.tree, one).includes(top))) {
        const { bough, g } = this.items.get(id);
        if (bough) piece.prepend(bough);
        piece.append(g);
        this.items.delete(id);
        this.ids.delete(id);
      }
      if (calm.matches || X === undefined) {
        piece.remove();
        continue;
      }
      piece.style.transformOrigin = `${x}px ${y}px`;
      const turn = X < x ? 1 : -1; // it swings in, under where it hung
      piece.animate([
        { opacity: 1, transform: 'none', easing: 'ease-in' },
        { opacity: 0.7, transform: `translateY(9px) rotate(${1.2 * turn}deg)`, offset: 0.4, easing: 'linear' },
        { opacity: 0, transform: `translateY(38px) rotate(${2.6 * turn}deg)` },
      ], { duration: DROP, fill: 'forwards' }).finished.then(() => piece.remove(), () => piece.remove());
    }
    if (!this.items.has(this.focus)) this.focus = this.tree.start;
    if (ids.size) this.stock();
  }

  /** When the window has another size, there may be room for more words after the round, or for fewer. */
  tend() {
    const { w, h, size } = this.free;
    if (!this.open || (this.tended?.size === size && Math.abs(this.tended.w - w) < 40 && Math.abs(this.tended.h - h) < 0.2 * h)) return;
    clearTimeout(this.tending);
    this.tending = setTimeout(() => {
      if (this.dead || this.busy || this.way) return;
      this.tended = { w, h, size };
      const { fits, reads } = this.rules();
      const kept = this.guests.filter((id) => this.chosen.has(id));
      this.finds = stepBack(this.tree, [...this.found], [], reads);
      while (kept.length > 1 && !fits(standing(this.tree, [...this.finds, ...kept]))) kept.shift();
      this.guests = [...invite(this.tree, [...this.finds, ...kept], fits), ...kept];
      this.become();
      this.finish();
      this.glide(TEND / 2);
    }, 400);
  }

  // ---- Small things ----

  /** Put a frame around the word that the card on the page is about, or around none. It stays there while the tree changes. */
  mark(id = null) {
    const again = id === this.marked;
    this.marked = id;
    this.near = id === null ? null : new Set(lineage(this.tree, id));
    for (const item of this.items.values()) item.g.classList.toggle('marked', item.id === id);
    if (!again && !this.open && !this.busy) this.glide(400, this.items.has(id) ? id : this.focus); // some words fold up, and others unfold
  }

  /** Show where a word that has just been typed already is. */
  point(ids) {
    for (const id of ids) {
      if (!this.items.has(id)) continue;
      this.pulse(id);
      this.ring(id);
    }
  }

  pulse(id) {
    if (calm.matches) return;
    this.items.get(id).inner.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.07)', offset: 0.3 }, { transform: 'scale(1)' }],
      { duration: 700, easing: 'ease-out' },
    );
  }

  /** Something has hit the tree: it sways from its root, less and less. */
  shiver() {
    if (calm.matches) return;
    const { X, Y } = this.items.get(this.tree.trunk.at(-1)) ?? this.items.get(this.tree.start);
    for (const part of [this.boughs, this.words]) {
      part.style.transformOrigin = `${X}px ${Y}px`;
      part.animate([0, 1.5, -1.25, 0.85, -0.5, 0.22, 0].map((turn) => ({ transform: `rotate(${turn}deg)` })), { duration: 1300, easing: 'ease-out' });
    }
  }

  /** A rare find shines when the light gets there: a glint goes over it, and small sparks light up and go out around it. A hidden gem has more of both. */
  shine(id, rank) {
    if (calm.matches || rank < 3 || this.dead) return;
    const { g, inner, pill, half, reach } = this.items.get(id);
    const gone = (el, animation) => animation.finished.then(() => el.remove(), () => el.remove());
    const gem = rank > 3;
    const defs = make('defs', {}, inner);
    make('rect', Object.fromEntries(['x', 'y', 'width', 'height', 'rx'].map((key) => [key, pill.getAttribute(key)])), make('clipPath', { id: 'glint-in' }, defs));
    const band = make('g', { 'clip-path': 'url(#glint-in)' }, inner);
    const wide = half * 1.1;
    prepareGlint();
    const shine = make('image', { href: glint, preserveAspectRatio: 'none', x: -half - wide, y: -reach, width: wide, height: 2 * reach }, band);
    const sweep = shine.animate([{ transform: 'none' }, { transform: `translateX(${2 * half + wide}px)` }], { duration: 1300, delay: 200, iterations: gem ? 2 : 1, easing: 'cubic-bezier(.4, 0, .4, 1)' });
    gone(band, sweep);
    gone(defs, sweep);
    const count = gem ? 12 : 7;
    for (let i = 0; i < count; i++) {
      const angle = ((i + 0.3) / count) * 2 * Math.PI;
      const [x, y] = [Math.cos(angle) * (half + 13 + (i % 3) * 7), Math.sin(angle) * (reach + 12 + (i % 2) * 9)];
      const size = [1, 0.6, 0.8][i % 3] * (gem ? 1.25 : 1);
      const at = (scale, turn) => `translate(${x}px, ${y}px) rotate(${turn}deg) scale(${scale * size})`;
      const spark = make('path', { class: 'spark', d: SPARK }, g);
      gone(spark, spark.animate([{ transform: at(0, -30), opacity: 0 }, { transform: at(1, 0), opacity: 1, offset: 0.4 }, { transform: at(0, 30), opacity: 0 }], { duration: 1100, delay: 150 + ((i * 5) % count) * (gem ? 130 : 110), easing: 'ease-in-out', fill: 'both' }));
    }
  }

  ring(id) {
    const { X, Y, half } = this.items.get(id);
    const c = make('circle', { class: 'ring', cx: X, cy: Y, r: 24 }, this.sparks);
    c.animate([{ r: '20px', opacity: 0.35 }, { r: `${Math.max(70, half * this.k + 34)}px`, opacity: 0 }], { duration: 1000, easing: 'ease-out' })
      .finished.then(() => c.remove(), () => c.remove());
  }

  /** A small "+10" that drifts up from where a word ends, or from beside the middle of a branch. */
  float(id, text, where = 'word', rank = 0) {
    const item = this.items.get(id);
    const after = this.tree.rules.rtl ? -1 : 1;
    const middle = where === 'branch' && pointAt(item.line, 0.5);
    const label = make('text', { class: `points ${where}`, 'data-rank': rank }, this.sparks);
    label.textContent = text;
    const place = (side) => (middle ? middle.x : item.X + side * item.half * this.k) + side * 9;
    const wide = label.getComputedTextLength();
    const side = place(after) + after * wide > this.free.W || place(after) + after * wide < 0 ? -after : after; // never over the edge of the screen
    for (const [name, value] of Object.entries({ x: place(side), y: middle ? middle.y : item.Y, 'text-anchor': side < 0 ? 'end' : 'start' })) label.setAttribute(name, value);
    label.animate(
      [{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none', offset: 0.2 }, { opacity: 1, offset: 0.6 }, { opacity: 0, transform: 'translateY(-16px)' }],
      { duration: where === 'bonus' ? 1700 : 950, easing: 'ease-out' },
    ).finished.then(() => label.remove(), () => label.remove());
  }

  // ---- Moving and enlarging the tree ----

  /** One finger moves the tree about, two enlarge it, and so does a mouse wheel. */
  enablePanning() {
    this.panning = new AbortController();
    const { signal } = this.panning;
    const fingers = new Map(); // pointer id -> where it is
    let grab = null; // one finger: where it came down, and whether it has moved since
    let pinch = null; // two: how far apart and where they were, and the scale then
    const middle = () => {
      const [a, b] = [...fingers.values()];
      return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, apart: Math.max(20, Math.hypot(a.x - b.x, a.y - b.y)) };
    };
    const hold = () => { this.heldUntil = performance.now() + 6000; }; // let them look around before the camera moves by itself
    this.svg.addEventListener('pointerdown', (e) => {
      fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (fingers.size === 2) {
        grab = null;
        pinch = { ...middle(), zoom: this.zoom };
      } else if (fingers.size === 1) {
        grab = { x: e.clientX, y: e.clientY, camera: { ...this.camera }, moved: false };
      }
      this.svg.setPointerCapture(e.pointerId);
    }, { signal });
    this.svg.addEventListener('pointermove', (e) => {
      if (!fingers.has(e.pointerId)) return;
      fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pinch && fingers.size === 2) {
        const now = middle();
        this.enlarge((pinch.zoom * now.apart) / pinch.apart, pinch, now);
        pinch = { ...pinch, x: now.x, y: now.y };
        hold();
        return;
      }
      if (!grab) return;
      const { camera: c } = grab;
      const [dx, dy] = [e.clientX - grab.x, e.clientY - grab.y];
      if (Math.hypot(dx, dy) > 6) grab.moved = true;
      if (!grab.moved || !this.beyond) return;
      this.camera = this.bound({ x: c.x - dx / c.z, y: c.y - dy / c.z }, c.z);
      hold();
      this.draw();
    }, { signal });
    const lift = (e) => {
      fingers.delete(e.pointerId);
      if (fingers.size < 2) pinch = null;
      grab = null;
    };
    this.svg.addEventListener('pointerup', (e) => {
      if (grab && !grab.moved) {
        this.onTap?.(this.under({ x: e.clientX, y: e.clientY }));
      }
      lift(e);
    }, { signal });
    this.svg.addEventListener('pointercancel', lift, { signal });
    this.svg.addEventListener('wheel', (e) => {
      e.preventDefault();
      const at = { x: e.clientX, y: e.clientY };
      this.enlarge(this.zoom * Math.exp(-clamp(e.deltaY * (e.deltaMode ? 30 : 1), -120, 120) * (e.ctrlKey ? 0.01 : 0.002)), at, at);
      hold();
    }, { signal, passive: false });
  }

  /** The word at this point of the page, or the nearest one if it's only just missed: a knot is small, and a finger isn't. Null if there's none. */
  under({ x, y }) {
    const { left, top } = this.svg.getBoundingClientRect();
    const near = [...this.items.values()].filter((item) => !item.ghost && !item.g.classList.contains('unborn')).map(({ id, X, Y, half, reach }) => {
      const [aside, off] = [Math.max(0, Math.abs(x - left - X) - half * this.k), Math.max(0, Math.abs(y - top - Y) - reach * this.k)];
      return { id, far: Math.hypot(aside, off) };
    }).sort((a, b) => a.far - b.far)[0];
    return near && near.far < FINGER ? near.id : null;
  }

  /** Show that a word can be pressed, as if somebody did, one after the other. `stale()` once it's understood. */
  async invitePress(ids, stale) {
    for (const id of ids) {
      if (this.dead || stale()) return;
      this.pulse(id);
      this.ring(id);
      await wait(260);
      if (this.dead || stale()) return;
      this.ring(id);
      await wait(900);
    }
  }

  /** Enlarge the tree, so that what was at `from` on the screen is now at `to`. */
  enlarge(value, from, to) {
    const { free, camera: c } = this;
    this.zoom = clamp(value, 1, MOST_ZOOM);
    if (this.keep) kept = this.zoom;
    const z = this.zoom;
    const { left, top } = this.svg.getBoundingClientRect();
    const [mx, my] = [left + free.l + free.w / 2, top + free.t + free.h / 2];
    this.camera = this.bound({ x: c.x + (from.x - mx) / c.z - (to.x - mx) / z, y: c.y + (from.y - my) / c.z - (to.y - my) / z }, z);
    this.declutter();
    this.draw();
  }
}
