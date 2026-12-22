// Draws a word tree in an <svg> and animates it: journeys during play, and the look back afterwards.
// A word's colour shows how many steps it is from the puzzle word (see colours.js). Where a branch
// passes from one language to another, it has a small knot.
// The oldest ancestor is at the top. The start word stays at the world's origin and
// the camera moves, so growing the tree never makes the start word jump.

import { journey, lineage, spine, pointsFor, alike, tierOf, written } from './game.js';
import { tint } from './colours.js';

const NS = 'http://www.w3.org/2000/svg';
const TOP = -25; // where a branch meets the top of a word
const BOTTOM = 27; // where branches leave from below it,
const BARE = 12; // or from below a word with no second line
const SIBLING_GAP = 26;
// Nothing may flash: colours only ever change slowly, and only on the branch itself.
const STEP = 800; // milliseconds along one branch, and then
const HOLD = 200; // this long on each word: one word a second
// A road already travelled goes faster each time, down to this share of the time, and the branch grows thicker.
const QUICKEST = 0.2;
const haste = (uses) => Math.max(QUICKEST, 0.55 ** uses);
const THICKEST = 9; // how much travel can add to a branch, in pixels
const MOST_ZOOM = 4;
// The look back
const UNFURL = 3000; // milliseconds for the whole tree to grow
const TRACE = 1500; // and, at most, for one word's branch to light up
const legible = (width) => (width < NARROW ? 0.7 : 0.78); // the smallest scale: words 14 px high on a phone, 16 px elsewhere
const MOST_WORDS = 60;
const LEAF = 'M0 0C3.2-5.4 9.6-6.4 15 0C9.6 6.4 3.2 5.4 0 0Z';
// One leaf for a familiar word, up to four for a hidden gem: [height up the stem, angle]
const LEAVES = [[-3, 32], [-3, 148], [-13, 18], [-13, 162]];

const calm = matchMedia('(prefers-reduced-motion: reduce)');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const NARROW = 600; // pixels: a phone
const padding = (width) => (width < NARROW ? 14 : 40); // at the sides
const EDGE = 16; // above and below
const FLOOR = 50; // more below, in the look back, where a button comes up
const mix = (a, b, t) => a + (b - a) * t;
const easeInOut = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const easeMove = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

// How much the player has enlarged the tree while playing. It stays that way from one word to the next.
let kept = 1;

function make(name, attrs, parent) {
  const node = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  parent?.append(node);
  return node;
}

/**
 * Place a set of nodes as a tidy tree: subtrees pack side by side as tightly as
 * their outlines allow, and each parent is centred over its children. Where many words
 * hang side by side, every other one drops half a row so they take up less width.
 * A word made of two hangs between two such trees, with a branch up to each.
 * Returns x by node id, which nodes are dropped, and how many branch tips hang below each.
 * Where people read from right to left the whole tree is turned around, so that it starts on the right.
 */
export function layout(tree, shown, halfWidth, gap, stagger = true) {
  const { nodes, join, trunks } = tree;
  const offset = new Map();
  const tips = new Map();
  const dropped = new Set();
  const second = join && shown.has(join.ghost);
  const forked = second && shown.has(nodes[join.child].parent);
  const kidsOf = (id) => {
    const kids = nodes[id].kids.filter((k) => shown.has(k));
    if (!join) return kids;
    // The joined word is placed by itself. If only one of its halves is up, it's an ordinary child.
    const own = forked ? kids.filter((k) => k !== join.child && k !== join.ghost) : kids.map((k) => (k === join.ghost ? join.child : k));
    // Each half keeps its trunk on the side that faces the other.
    const { side } = nodes[id];
    const trunk = own.filter((k) => trunks[side].includes(k));
    const rest = own.filter((k) => !trunks[side].includes(k));
    return side ? [...trunk, ...rest] : [...rest, ...trunk];
  };
  // An outline lists how far a subtree reaches left and right, per half row.
  const visit = (id) => {
    const half = halfWidth(id);
    const kids = kidsOf(id);
    tips.set(id, kids.length ? 0 : 1);
    if (!kids.length) return dropped.has(id) ? { left: [-4, -half], right: [4, half] } : { left: [-half], right: [half] };

    if (stagger && kids.length > 3) {
      let lower = false;
      for (const kid of kids) {
        if (kidsOf(kid).length) lower = false;
        else { if (lower) dropped.add(kid); lower = !lower; }
      }
    }
    const l = [];
    const r = [];
    const xs = kids.map((kid) => {
      const sub = visit(kid);
      tips.set(id, tips.get(id) + tips.get(kid));
      let x = 0;
      if (r.length) {
        x = -Infinity;
        for (let d = 0; d < Math.min(r.length, sub.left.length); d++) x = Math.max(x, r[d] - sub.left[d] + gap);
      }
      sub.left.forEach((v, d) => {
        l[d] = Math.min(l[d] ?? Infinity, v + x);
        r[d] = Math.max(r[d] ?? -Infinity, sub.right[d] + x);
      });
      return x;
    });
    const middle = (xs[0] + xs.at(-1)) / 2;
    kids.forEach((kid, i) => offset.set(kid, xs[i] - middle));
    const fan = (xs.at(-1) - xs[0]) / 4 + 4; // room for the branches spreading out below the word
    return { left: [-half, -fan, ...l.map((v) => v - middle)], right: [half, fan, ...r.map((v) => v - middle)] };
  };
  const x = new Map();
  const place = (id, at) => {
    x.set(id, at);
    for (const kid of kidsOf(id)) place(kid, at + offset.get(kid));
  };

  if (!forked) {
    const root = [...shown].reduce((a, b) => (nodes[b].depth < nodes[a].depth ? b : a));
    visit(root);
    place(root, 0);
  } else {
    const top = (id) => { let n = id; while (shown.has(nodes[n].parent)) n = nodes[n].parent; return n; };
    const parents = [nodes[join.child].parent, join.parent];
    const [left, right, below] = [top(parents[0]), top(parents[1]), join.child].map((id) => ({ id, row: nodes[id].depth * 2, ...visit(id) }));
    place(left.id, 0);
    place(right.id, 0);
    // How far apart the two halves have to be, and where the joined word can hang between them.
    let apart = -Infinity;
    let least = x.get(parents[0]); // the joined word is at least this far right of the first half's root
    let room = -x.get(parents[1]); // and at least this far left of the second's
    const end = Math.max(...[left, right, below].map((part) => part.row + part.left.length));
    for (let row = Math.min(left.row, right.row); row < end; row++) {
      const [a, b, c, d] = [left.right[row - left.row], right.left[row - right.row], below.left[row - below.row], below.right[row - below.row]];
      if (a !== undefined && b !== undefined) apart = Math.max(apart, a - b + gap * 1.6);
      if (a !== undefined && c !== undefined) least = Math.max(least, a - c + gap);
      if (b !== undefined && d !== undefined) room = Math.max(room, d - b + gap);
    }
    apart = Math.max(apart, least + room);
    const middle = (x.get(parents[0]) + x.get(parents[1]) + apart) / 2;
    place(right.id, apart);
    place(below.id, clamp(middle, least, apart - room));
    for (const parent of parents) {
      const more = tips.get(join.child) - (kidsOf(parent).length ? 0 : 1);
      for (const id of lineage(tree, parent)) if (tips.has(id)) tips.set(id, tips.get(id) + more);
    }
  }
  if (second) {
    x.set(join.ghost, x.get(join.child));
    tips.set(join.ghost, tips.get(join.child));
    if (dropped.has(join.child)) dropped.add(join.ghost);
  }
  if (tree.rules.rtl) for (const [id, at] of x) x.set(id, -at);
  return { x, tips, dropped };
}

/** A branch is as thick as what hangs from it, and thicker the more often it has been travelled. */
const branchWidth = (tips, uses = 0) => 1.8 + 1.35 * Math.sqrt(tips - 1) + (uses > 1 ? Math.min(THICKEST, 1.7 * (uses - 1) ** 0.75) : 0);

/** The line of a branch. `early` ones turn straight down sooner, to pass between the words above. */
function curve(a, b, early = false) {
  const bend = (b.y - a.y) * 0.55;
  if (early) return [a, { x: a.x, y: a.y + bend * 0.7 }, { x: b.x, y: a.y - bend * 0.3 }, b];
  return [a, { x: a.x, y: a.y + bend }, { x: b.x, y: b.y - bend }, b];
}

function pointOn([a, b, c, d], t) {
  const u = 1 - t;
  const f = (k) => u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k];
  return { x: f('x'), y: f('y') };
}

/** SVG path for the part of a curve between two positions along it. */
function slice(points, from, to) {
  const lerp = (p, q, t) => ({ x: mix(p.x, q.x, t), y: mix(p.y, q.y, t) });
  const split = (p, t) => {
    const ab = lerp(p[0], p[1], t), bc = lerp(p[1], p[2], t), cd = lerp(p[2], p[3], t);
    const abc = lerp(ab, bc, t), bcd = lerp(bc, cd, t), mid = lerp(abc, bcd, t);
    return [[p[0], ab, abc, mid], [mid, bcd, cd, p[3]]];
  };
  let p = split(points, to)[0];
  if (from > 0) p = split(p, from / to)[1];
  const s = ({ x, y }) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  return `M${s(p[0])}C${s(p[1])} ${s(p[2])} ${s(p[3])}`;
}

export class TreeView {
  /**
   * `translate(node)` gives the few words to put under a foreign one, and `say(node)` how it sounds, unless that has to wait.
   * `labels` names the player's own language too, where a word is in it. `keep` starts as large as the player left it last time;
   * without it, the whole tree is in view to begin with.
   */
  constructor(svg, tree, { translate = () => '', say = () => '', labels = false, keep = false } = {}) {
    this.translate = translate;
    this.say = say;
    this.labels = labels;
    this.keep = keep;
    this.zoom = keep ? kept : 1;
    this.svg = svg;
    this.tree = tree;
    this.speed = 1; // raised by tests
    this.shown = new Set([tree.start]);
    this.items = new Map(); // id -> { g, half, x, y, edge, from, to, ... }
    this.uses = new Map(); // branch -> how many journeys have gone along it
    this.met = new Set(); // the words where one has turned around
    this.camera = { x: 0, y: 0, k: 1 };
    this.focus = tree.start; // what to keep in view when the tree is wider than the screen
    this.busy = false;
    this.dead = false;
    this.run = 0; // goes up when a look-back animation starts; older ones see that and stop
    this.looking = false; // in the look back, the layout is fixed and the camera is free
    this.overlay = []; // highlighted branches, drawn over the dimmed tree
    this.heldUntil = 0;

    svg.replaceChildren();
    svg.classList.remove('dim', 'slow');
    this.defs = make('defs', {}, svg);
    this.world = make('g', {}, svg);
    this.stem = make('rect', { class: 'stem', x: -1.25, y: -118, width: 2.5, height: 84, fill: 'url(#stem-fade)' }, this.world);
    const fade = make('linearGradient', { id: 'stem-fade', x1: 0, y1: 0, x2: 0, y2: 1 }, this.defs);
    make('stop', { offset: 0, class: 'stem-far' }, fade);
    make('stop', { offset: 1, class: 'stem-near' }, fade);
    this.edges = make('g', {}, this.world);
    this.spot = make('g', {}, this.world);
    this.lights = make('g', {}, this.world); // under the words, so labels stay readable
    this.words = make('g', {}, this.world);
    this.sparks = make('g', {}, this.world);

    this.add(tree.start).g.classList.add('on');
    this.settle();

    this.resizer = new ResizeObserver(() => { if (!this.busy || this.looking) this.settle(); });
    this.resizer.observe(svg);
    this.enablePanning();
  }

  /** Count a journey along each of its branches. */
  wear({ up, rise, down }) {
    for (const id of [...rise, ...down.flat()]) this.uses.set(id, (this.uses.get(id) ?? 0) + 1);
    this.met.add(up.at(-1));
  }

  destroy() {
    this.dead = true;
    this.run++;
    this.resizer.disconnect();
    this.panning.abort();
  }

  add(id) {
    const n = this.tree.nodes[id];
    const colour = tint(n.steps);
    const g = make('g', { class: 'node', 'data-id': id, style: `--tint: ${colour}` }, this.words);
    if (id === this.tree.start) g.classList.add('start');
    if (n.reconstructed) g.classList.add('reconstructed');
    if (n.lang !== this.tree.rules.language) g.classList.add('foreign'); // drawn in their own colour: they aren't answers
    const inner = make('g', { class: 'inner' }, g);
    const word = make('text', { class: 'word', y: 0 }, inner);
    const lang = make('text', { class: 'lang', y: 18 }, inner);
    const item = { id, g, inner, word, lang, x: 0, y: 0, half: 0, bottom: BOTTOM, from: 0, to: 0, tint: colour, top: id === this.tree.start ? TOP - 5 : TOP };
    if (n.parent >= 0) {
      const source = this.tree.nodes[n.parent];
      item.fade = make('linearGradient', { id: `fade-${id}`, gradientUnits: 'userSpaceOnUse' }, this.defs);
      make('stop', { offset: 0.1, style: `stop-color: ${tint(source.steps)}` }, item.fade);
      make('stop', { offset: 0.9, style: `stop-color: ${colour}` }, item.fade);
      const look = { class: 'branch', style: `--paint: url(#fade-${id}); --tint: ${colour}` };
      item.edge = make('path', look, this.edges);
      if (source.lang !== n.lang) item.knot = make('circle', { class: 'knot', r: 4, style: `--tint: ${colour}` }, this.edges);
    }
    this.items.set(id, item);
    if (!n.ghost) this.label(item);
    return item;
  }

  /**
   * The word as the player can read it aloud, and beside it how it's really written. Below, its language and what
   * it means. A phone has no room for all that, so there it's the sound and the meaning. The card has the rest.
   */
  label(item) {
    if (this.dead) return; // the next round has taken over the drawing
    const n = this.tree.nodes[item.id];
    const { language, shortName, quote, isolate } = this.tree.rules;
    const part = (name, text, parent) => { make('tspan', { class: name }, parent).textContent = text; };
    const narrow = this.svg.getBoundingClientRect().width < NARROW;
    const { face, aside } = written(this.tree, n, this.say(n));
    item.word.textContent = isolate(item.typed ?? face);
    if (aside && !narrow) part('say', ` ${isolate(aside)}`, item.word);
    const meaning = this.translate(n);
    const brief = meaning && narrow;
    item.lang.textContent = brief || (n.lang === language && !this.labels) ? '' : shortName(n.lang);
    if (meaning) part('means', `${brief ? '' : ' '}${quote(isolate(meaning))}`, item.lang);
    item.bottom = item.lang.textContent ? BOTTOM : BARE;
    this.measure(item);
  }

  measure(item) {
    item.half = Math.max(item.word.getComputedTextLength(), item.lang.getComputedTextLength()) / 2;
  }

  /** Mark a node as one of the player's finds: bold, with leaves on its stem. */
  bloom(id, spelling) {
    const item = this.items.get(id);
    const n = this.tree.nodes[id];
    // "dubious" counts as "doubt"; show players the form they actually typed.
    if (spelling && n.lang === this.tree.rules.language) {
      const typed = n.aliases.find((a) => a.toLowerCase() === spelling.trim().toLowerCase());
      if (typed) item.typed = typed;
    }
    item.g.classList.add('found');
    if (!item.leaves) {
      item.leaves = make('g', { class: 'leaves', transform: `translate(0 ${TOP})` }, item.g);
      LEAVES.slice(0, tierOf(pointsFor(this.tree, alike(this.tree, id))).leaves).forEach(([y, angle], i) => {
        const spot = make('g', { transform: `translate(0 ${y}) rotate(${angle})` }, item.leaves);
        make('path', { d: LEAF, class: 'leaf', style: `animation-delay:${i * 80}ms` }, spot);
      });
    }
    this.label(item);
  }

  /**
   * Where each of these words belongs, with the puzzle word at 0, 0, and the box around them all.
   * Dropping every other word saves width but takes height, so a tall tree may be larger without.
   */
  measureTree(shown) {
    const { width: W, height: H } = this.svg.getBoundingClientRect();
    const size = ({ box }) => Math.min(1, (W - 2 * padding(W)) / (box.r - box.l), (H - 2 * EDGE - (this.looking ? FLOOR : 0)) / (box.b - box.t));
    const narrow = this.arrange(shown, true);
    if (!narrow.staggered || size(narrow) === 1) return narrow;
    const wide = this.arrange(shown, false);
    return size(wide) > size(narrow) * 1.05 ? wide : narrow;
  }

  arrange(shown, stagger) {
    const { height: H } = this.svg.getBoundingClientRect();
    const { nodes, start } = this.tree;
    const { x, tips, dropped } = layout(this.tree, shown, (id) => this.items.get(id).half, SIBLING_GAP, stagger);
    const depths = [...shown].map((id) => nodes[id].depth);
    const rows = Math.max(...depths) - Math.min(...depths);
    const rowHeight = rows ? clamp((H - 2 * EDGE - (this.looking ? FLOOR : 0) - 60) / rows, dropped.size ? 98 : 76, 124) : 0;
    const fall = (id) => (dropped.has(id) ? rowHeight / 2 : 0);

    const spots = new Map();
    const box = { l: Infinity, r: -Infinity, t: Infinity, b: -Infinity };
    for (const id of shown) {
      const spot = {
        x: x.get(id) - x.get(start),
        y: (nodes[id].depth - nodes[start].depth) * rowHeight + fall(id) - fall(start),
        width: branchWidth(tips.get(id), this.uses.get(id)),
        early: dropped.has(id),
      };
      spots.set(id, spot);
      const { half, bottom } = this.items.get(id);
      box.l = Math.min(box.l, spot.x - half);
      box.r = Math.max(box.r, spot.x + half);
      box.t = Math.min(box.t, spot.y - 34);
      box.b = Math.max(box.b, spot.y + bottom - 1);
    }
    return { spots, box, staggered: dropped.size > 0 };
  }

  /** Work out where everything belongs, and the camera that frames it. */
  plan() {
    const { width: W, height: H } = this.svg.getBoundingClientRect();
    const pad = padding(W);
    const { spots, box } = this.measureTree(this.shown);
    this.box = box;
    if (this.looking) return { spots, camera: this.aim(spots) };

    const alone = this.shown.size === 1;
    if (alone) box.t = -118;
    const fit = Math.min((W - 2 * pad) / (box.r - box.l), (H - 2 * EDGE) / (box.b - box.t));
    const k = clamp(fit, W < NARROW ? 0.8 : 0.74, alone ? 1.9 : 1.15) * this.zoom;
    this.reach(k);
    // If it all fits, centre it. If not, stay near the word in focus.
    const focus = spots.get(this.focus);
    const camera = this.bound({
      x: this.roam.x ? focus.x : (box.l + box.r) / 2,
      y: this.roam.y ? focus.y : (box.t + box.b) / 2,
      k,
    });
    return { spots, camera };
  }

  /** At this scale, how far can the camera go from the middle of the tree before it shows nothing new? */
  reach(k) {
    const { width: W, height: H } = this.svg.getBoundingClientRect();
    const { l, r, t, b } = this.box;
    this.roam = { x: Math.max(0, (r - l) / 2 + padding(W) - W / 2 / k), y: Math.max(0, (b - t) / 2 + EDGE - H / 2 / k) };
  }

  /** Keep the camera from wandering off the tree. */
  bound(c) {
    const mx = (this.box.l + this.box.r) / 2;
    const my = (this.box.t + this.box.b) / 2;
    return { k: c.k, x: clamp(c.x, mx - this.roam.x, mx + this.roam.x), y: clamp(c.y, my - this.roam.y, my + this.roam.y) };
  }

  settle() {
    for (const item of this.items.values()) if (!this.tree.nodes[item.id].ghost) this.label(item);
    const { spots, camera } = this.plan();
    for (const [id, s] of spots) Object.assign(this.items.get(id), s);
    this.camera = camera;
    this.draw();
  }

  async glide(ms, stale) {
    const { spots, camera } = this.plan();
    const before = new Map([...spots].map(([id]) => {
      const { x, y, width } = this.items.get(id);
      return [id, { x, y, width }];
    }));
    const follow = this.follower(camera);
    await this.tween(calm.matches ? 0 : ms, easeInOut, (t) => {
      for (const [id, s] of spots) {
        const b = before.get(id);
        const item = this.items.get(id);
        // New words wait, invisible, at their final place.
        if (b.width === undefined) Object.assign(item, s);
        else Object.assign(item, { early: s.early, x: mix(b.x, s.x, t), y: mix(b.y, s.y, t), width: mix(b.width, s.width, t) });
      }
      follow(t);
      this.draw();
    }, stale);
  }

  curveTo(id) {
    const item = this.items.get(id);
    const parent = this.items.get(this.tree.nodes[id].parent);
    return curve({ x: parent.x, y: parent.y + parent.bottom }, { x: item.x, y: item.y + item.top }, item.early);
  }

  draw() {
    const { width, height } = this.svg.getBoundingClientRect();
    const { x, y, k } = this.camera;
    this.world.setAttribute('transform', `translate(${width / 2 - x * k} ${height / 2 - y * k}) scale(${k})`);
    for (const id of this.shown) {
      const item = this.items.get(id);
      item.g.setAttribute('transform', `translate(${item.x.toFixed(1)} ${item.y.toFixed(1)})`);
      if (item.edge) {
        const visible = item.to > item.from;
        item.edge.style.display = visible ? '' : 'none';
        if (visible) {
          item.edge.setAttribute('d', slice(this.curveTo(id), item.from, item.to));
          item.edge.style.strokeWidth = item.width;
        }
        if (item.knot) item.knot.style.display = item.from < 0.5 && item.to > 0.5 ? '' : 'none';
        if (visible) {
          const c = this.curveTo(id);
          for (const [k, v] of [['x1', c[0].x], ['y1', c[0].y], ['x2', c[3].x], ['y2', c[3].y]]) item.fade.setAttribute(k, v.toFixed(1));
          if (item.knot) {
            const middle = pointOn(c, 0.5);
            item.knot.setAttribute('cx', middle.x.toFixed(1));
            item.knot.setAttribute('cy', middle.y.toFixed(1));
          }
        }
      }
    }
    for (const part of this.overlay) {
      part.el.setAttribute('d', part.to > part.from ? slice(this.curveTo(part.id), part.from, part.to) : '');
      part.el.style.strokeWidth = this.items.get(part.id).width + 1.5;
    }
  }

  /** Call `step` every frame with 0 to 1. Ends early, without a last step, once `stale()` is true. */
  tween(ms, ease, step, stale = () => false) {
    return new Promise((resolve) => {
      if (this.dead || stale()) { resolve(); return; }
      if (!ms) { step(1); resolve(); return; }
      const t0 = performance.now();
      const frame = (now) => {
        if (this.dead || stale()) { resolve(); return; }
        const t = clamp(((now - t0) * this.speed) / ms, 0, 1);
        step(ease(t));
        if (t < 1) requestAnimationFrame(frame);
        else resolve();
      };
      requestAnimationFrame(frame);
    });
  }

  /** Show finds without any animation, when a game is picked up again after a reload. */
  restore(journeys) {
    for (const trip of journeys) {
      const { all, targets, spelling } = trip;
      this.wear(trip);
      for (const id of all) {
        this.shown.add(id);
        const item = this.items.get(id) ?? this.add(id);
        item.g.classList.add('on');
      }
      targets.forEach((id) => this.bloom(id, spelling));
    }
    if (!journeys.length) return;
    this.stem.classList.add('gone');
    for (const id of this.shown) {
      const { parent } = this.tree.nodes[id];
      if (this.shown.has(parent)) this.items.get(id).to = 1;
    }
    this.settle();
  }

  /**
   * Play one journey: up to the common ancestor, a pause, then down to the target(s).
   * Branches that earlier journeys have been along go by faster. `pace` below 1 is faster too. `on` gets a callback per event: branch(ids), cross(nodes), word(ids), ancestor(id), arrive(ids).
   */
  async travel(trip, on = {}, pace = 1) {
    const { up, rise, down, all, targets, spelling } = trip;
    const speed = (...edges) => pace * Math.max(...edges.map((id) => haste(this.uses.get(id) ?? 0)));
    const pause = (up.length === 1 ? 600 : 1000) * (this.met.has(up.at(-1)) ? 0.4 : 1);
    this.busy = true;
    this.focus = up[0];
    // Once another round takes over, let this journey run out in silence.
    const tell = (event, ...details) => { if (!this.dead) on[event]?.(...details); };
    const cross = (nodes) => tell('cross', nodes);
    const fresh = all.filter((id) => !this.shown.has(id));
    for (const id of fresh) {
      this.shown.add(id);
      this.add(id);
    }
    // What a word means may have been held back until now.
    for (const id of this.shown) if (!this.tree.nodes[id].ghost) this.label(this.items.get(id));
    this.stem.classList.add('gone');
    await this.glide(fresh.length ? 480 : 0);

    const at = this.items.get(up[0]);
    const light = this.light({ x: at.x, y: at.y + at.top }, at.tint);
    this.pulse(up[0]);
    await wait(HOLD * (rise.length ? speed(rise[0]) : pace));

    for (let i = 1; i < up.length; i++) {
      tell('branch', [rise[i - 1]]);
      const quick = speed(rise[i - 1]);
      await this.ride([{ light, edge: rise[i - 1], rising: true }], STEP * quick, { cross });
      const last = i === up.length - 1;
      this.arriveAt(up[i]);
      if (targets.includes(up[i])) this.bloom(up[i], spelling);
      if (last && down.length) tell('ancestor', up[i]);
      tell('word', [up[i]], last && down.length > 0);
      if (!last) await wait(HOLD * quick);
    }

    let lights = new Map(); // node id -> the light sitting on it
    if (down.length) {
      // The pause at the closest common ancestor.
      const top = this.items.get(up.at(-1));
      if (up.length === 1) tell('ancestor', up[0]);
      top.g.classList.add('meeting');
      this.ring(top);
      await wait(pause);
      top.g.classList.remove('meeting');
      light.remove();
    } else {
      lights.set(up.at(-1), light); // the guess was an ancestor, so the journey ends here
    }

    for (const stage of down) {
      const riders = stage.map((id) => {
        const home = this.items.get(this.tree.nodes[id].parent);
        return { id, edge: id, rising: false, light: this.light({ x: home.x, y: home.y + home.bottom }, home.tint) };
      });
      lights.forEach((l) => l.remove());
      tell('branch', stage);
      const quick = speed(...stage);
      await this.ride(riders, STEP * quick, { cross });
      lights = new Map(riders.map((r) => [r.id, r.light]));
      for (const id of stage) this.arriveAt(id);
      stage.filter((id) => targets.includes(id)).forEach((id) => this.bloom(id, spelling));
      tell('word', stage, false);
      await wait(HOLD * quick);
    }
    this.wear(trip);
    tell('arrive', targets);
    lights.forEach((l) => l.classList.add('fade'));
    await wait(500);
    lights.forEach((l) => l.remove());
    this.busy = false;
    this.focus = targets.at(-1) ?? down.at(-1)?.[0] ?? this.tree.start;
    if (!this.dead) await this.glide(350); // bold words are a little wider, and the branches have grown
  }

  light(p, tint) {
    const g = make('g', { class: 'light', transform: `translate(${p.x} ${p.y})`, style: `--tint: ${tint}` }, this.lights);
    make('circle', { r: 17, class: 'halo' }, g);
    make('circle', { r: 7.5 }, g);
    make('circle', { r: 3, class: 'core' }, g);
    return g;
  }

  /**
   * Move one or more lights along their branches together, drawing the branches as they go.
   * Halfway along, a light takes on the colour of the word ahead.
   */
  async ride(riders, ms, { cross, stale, camera } = {}) {
    const { nodes } = this.tree;
    for (const r of riders) {
      r.part ??= this.items.get(r.edge); // what is drawn: the branch itself, or a highlight over it
      r.grow = r.part.to <= r.part.from;
      const ends = [nodes[nodes[r.edge].parent], nodes[r.edge]];
      [r.from, r.into] = r.rising ? ends.reverse() : ends;
    }
    const glowing = riders.map((r) => r.part.el ?? r.part.edge);
    glowing.forEach((el) => el.classList.add('lit'));
    const follow = camera && this.follower(camera);
    let crossed = false;
    await this.tween(ms, easeMove, (t) => {
      let lead = null;
      for (const r of riders) {
        const place = r.rising ? 1 - t : t;
        if (r.grow) Object.assign(r.part, r.rising ? { from: place, to: 1 } : { from: 0, to: place });
        const p = pointOn(this.curveTo(r.edge), place);
        r.light.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
        lead ??= p;
      }
      if (t >= 0.5 && !crossed) {
        crossed = true;
        const over = riders.filter((r) => r.from.lang !== r.into.lang);
        riders.forEach((r) => r.light.style.setProperty('--tint', tint(r.into.steps))); // fades, in style.css
        if (over.length) cross?.(over.map((r) => r.into), over[0].rising);
      }
      if (camera) {
        follow(t);
      } else if (!this.looking && !this.pinching && (this.roam.x || this.roam.y)) {
        this.camera = this.bound({ k: this.camera.k, x: mix(this.camera.x, lead.x, 0.12), y: mix(this.camera.y, lead.y, 0.12) });
      }
      this.draw();
    }, stale);
    setTimeout(() => glowing.forEach((el) => el.classList.remove('lit')), 400);
  }

  // ---- The look back after a round ----

  /**
   * Set out the tree of answers, still unseen: the puzzle word's own line, and as many of `words` as can
   * be read all at once. The player's finds come first, then the two best of the rest. After those, whichever
   * needs the fewest new branches, so that more of them fit. Call unfurl() to make it grow.
   */
  prepare(words, found) {
    this.looking = true;
    this.found = found;
    this.heldUntil = 0; // after the player drags the tree, leave the camera alone for a while
    this.near = this.tree.start; // what to keep in view if even this tree is too big for the screen
    this.stem.classList.add('gone');
    this.svg.classList.add('slow');
    for (const id of spine(this.tree)) this.plant(id);
    const { wide, tall } = this.scaleOf([]); // on a small screen, its own line may be a tight fit already
    const kept = [];
    const left = [...words];
    const sure = words.filter((id) => found.has(id)).length + 2;
    const cost = (id) => lineage(this.tree, id).filter((n) => !this.shown.has(n)).length;
    for (let i = 0; left.length; i++) {
      const id = i < sure ? left[0] : left.reduce((a, b) => (cost(b) < cost(a) ? b : a));
      left.splice(left.indexOf(id), 1);
      this.plant(id);
      if (!kept.length || !this.crowded([...kept, id], { wide: wide * 0.97, tall: tall * 0.97 })) kept.push(id);
      const keep = this.holding(kept);
      for (const n of [...this.shown]) if (!keep.has(n)) this.drop(n);
    }
    this.whole = kept;
    this.grown = [...kept].reverse(); // the words that are up now, the first to go first
    this.aimWhole();
    this.settle();
  }

  aimWhole() { this.aim = (spots) => this.frame([...this.shown], 1.15, this.near, 0.5, spots); }

  /**
   * Grow the whole tree at once, outwards from the puzzle word: up its own line, and down every branch as
   * soon as the word it hangs from is reached. `on.level(n)` is called for each step away from the puzzle word.
   */
  async unfurl(on = {}) {
    const run = ++this.run;
    const stale = () => this.dead || this.run !== run;
    const { nodes, trunks, join, start } = this.tree;
    const branches = [...this.shown].filter((id) => this.items.get(id).edge).map((id) => {
      const rising = trunks.flat().includes(id) || id === join?.ghost;
      return { item: this.items.get(id), rising, begin: rising ? nodes[id].steps : nodes[nodes[id].parent].steps, to: rising ? nodes[id].parent : id };
    });
    const levels = Math.max(...branches.map((b) => b.begin)) + 1;
    this.items.get(start).g.classList.add('on');
    let level = 0;
    await this.tween(calm.matches ? 0 : UNFURL, (t) => t, (t) => {
      for (const { item, rising, begin, to } of branches) {
        const p = easeMove(clamp(t * levels - begin, 0, 1));
        Object.assign(item, rising ? { from: 1 - p, to: 1 } : { from: 0, to: p });
        if (p > 0.7) this.items.get(to).g.classList.add('on');
      }
      if (t * levels >= level + 0.8 && level < levels) on.level?.(level++);
      this.draw();
    }, stale);
  }

  /** Put a word and its ancestors on the tree, still invisible. Returns the new ones, oldest first. */
  plant(id) {
    const fresh = lineage(this.tree, id).filter((n) => !this.items.has(n)).reverse();
    for (const n of fresh) {
      this.shown.add(n);
      this.add(n);
      if (this.found?.has(n)) this.bloom(n);
    }
    return fresh;
  }

  /** Take a word off the tree for good. */
  drop(id) {
    const item = this.items.get(id);
    for (const part of [item.g, item.edge, item.knot, item.fade]) part?.remove();
    this.items.delete(id);
    this.shown.delete(id);
  }

  /** Everything that has to be up for these words to be. The puzzle word's own line, or both, always stay. */
  holding(words) {
    return new Set([...spine(this.tree), ...words.flatMap((id) => lineage(this.tree, id))]);
  }

  /** How large a tree of just these words could be drawn, by its width and by its height. */
  scaleOf(words) {
    const { width: W, height: H } = this.svg.getBoundingClientRect();
    const { box } = this.measureTree(this.holding(words));
    return { wide: (W - 2 * padding(W)) / (box.r - box.l), tall: (H - 2 * EDGE - FLOOR) / (box.b - box.t) };
  }

  /** Are these too many words to read at once? `least` is for a single branch that is too big by itself. */
  crowded(words, least = { wide: 1, tall: 1 }) {
    const { wide, tall } = this.scaleOf(words);
    const enough = legible(this.svg.getBoundingClientRect().width);
    return this.holding(words).size > MOST_WORDS || wide < Math.min(enough, least.wide) || tall < Math.min(enough, least.tall);
  }

  /** Which words to keep so that everything stays readable with `id` added. The least wanted go first. */
  survivors(id) {
    const kept = this.grown.filter((w) => w !== id);
    const { wide, tall } = this.scaleOf([id]);
    while (kept.length && this.crowded([...kept, id], { wide: wide * 0.97, tall: tall * 0.97 })) kept.shift();
    return kept;
  }

  /** Take everything off the tree that these words can do without. */
  async clearFor(words, ms, stale) {
    const keep = this.holding(words);
    const leaving = [...this.shown].filter((n) => !keep.has(n));
    if (!leaving.length) return;
    leaving.forEach((n) => this.items.get(n).g.classList.remove('on'));
    await this.tween(calm.matches ? 0 : ms, easeInOut, (t) => {
      for (const n of leaving) if (this.items.get(n).edge) Object.assign(this.items.get(n), { from: 0, to: 1 - t });
      this.draw();
    }, stale);
    if (!stale()) leaving.forEach((n) => this.drop(n));
  }

  /** The camera that fits these words. If they can't all fit at a readable size, it keeps `near` in view. */
  frame(ids, most, near, least, spots = this.items) {
    const { width: W, height: H } = this.svg.getBoundingClientRect();
    const pad = padding(W);
    const at = (id) => ({ ...spots.get(id), half: this.items.get(id).half, bottom: this.items.get(id).bottom });
    const all = ids.map(at);
    const l = Math.min(...all.map((i) => i.x - i.half));
    const r = Math.max(...all.map((i) => i.x + i.half));
    const t = Math.min(...all.map((i) => i.y - 34));
    const b = Math.max(...all.map((i) => i.y + i.bottom - 1));
    const tall = H - 2 * EDGE - FLOOR;
    const fit = Math.min((W - 2 * pad) / (r - l), tall / (b - t));
    const k = clamp(fit, least, most) * this.zoom;
    const focus = at(this.items.has(near) ? near : this.tree.start); // it may have been pruned since
    const room = (lo, hi, v, half) => (hi - lo <= 2 * half ? (lo + hi) / 2 : clamp(v, lo + half, hi - half));
    return { x: room(l, r, focus.x, (W / 2 - pad) / k), y: room(t, b, focus.y, tall / 2 / k) + FLOOR / 2 / k, k, whole: fit >= least && this.zoom === 1 };
  }

  async moveCamera(ms, stale) {
    const follow = this.follower(this.aim());
    await this.tween(calm.matches ? 0 : ms, easeInOut, (t) => { follow(t); this.draw(); }, stale);
  }

  /** Returns a function that takes the camera from here to `to`, unless the player is dragging it. */
  follower(to) {
    const from = { ...this.camera };
    let held = false;
    return (t) => {
      held ||= performance.now() < this.heldUntil;
      if (!held) this.camera = { x: mix(from.x, to.x, t), y: mix(from.y, to.y, t), k: mix(from.k, to.k, t) };
    };
  }

  pause(ms, stale) {
    const t0 = performance.now();
    return new Promise((resolve) => {
      const check = () => (stale() || performance.now() - t0 >= ms / this.speed ? resolve() : setTimeout(check, Math.min(60, ms / this.speed)));
      check();
    });
  }

  /** Stop whatever is moving, leaving the tree full-grown, and put all highlights away. */
  halt() {
    this.run++;
    this.lights.replaceChildren();
    this.overlay = [];
    this.spot.replaceChildren();
    this.svg.classList.remove('dim');
    for (const [id, item] of [...this.items]) {
      item.g.classList.remove('lit-word');
      if (item.width === undefined) this.drop(id); // it was still waiting for a place
      else this.reveal(id);
    }
  }

  reveal(id) {
    const item = this.items.get(id);
    item.from = 0;
    if (item.edge) item.to = 1;
    item.g.classList.add('on');
  }

  /**
   * Darken the tree and light one word's branch, from where it leaves the puzzle word's own line.
   * An ancestor has no branch of its own, so the light climbs to it instead. The tree itself only
   * moves if the word has to be added to it.
   */
  async trace(id, on = {}) {
    this.halt();
    const run = this.run;
    const stale = () => this.dead || this.run !== run;
    this.heldUntil = 0;
    const { up, rise, down, all } = journey(this.tree, [id]);
    const steps = down.length
      ? down.flat().map((n) => ({ edge: n, to: n, rising: false }))
      : up.slice(1).map((n, i) => ({ edge: rise[i], to: n, rising: true }));
    const still = down.length ? up : [up[0]];
    const first = still.at(-1);
    this.near = first;
    this.svg.classList.add('dim');
    still.forEach((n) => this.items.get(n).g.classList.add('lit-word'));

    if (this.plant(id).length) {
      this.grown = this.survivors(id);
      await this.clearFor([...this.grown, id], 250, stale);
      if (stale()) return;
      this.aimWhole();
      await this.glide(450, stale);
      if (stale()) return;
      this.grown.push(id);
    }
    // If the tree is too big for the screen, go along with the light.
    this.aimWhole();
    const roomy = this.aim().whole;
    if (!roomy) this.aim = (spots) => this.frame(all, 1.15, this.near, 0.64, spots);
    await this.moveCamera(roomy && this.atRest() ? 0 : 400, stale);
    if (stale()) return;

    const highlight = (edge, from, to) => {
      const item = this.items.get(edge);
      const look = { class: `${item.edge.getAttribute('class').replace('lit', '')} spot`, style: item.edge.getAttribute('style') };
      const part = { id: edge, from, to, el: make('path', look, this.spot) };
      part.el.style.display = ''; // a branch that hasn't grown yet is hidden
      this.overlay.push(part);
      return part;
    };
    if (down.length) rise.forEach((edge) => highlight(edge, 0, 1));
    this.draw();

    const ms = calm.matches ? 0 : clamp(TRACE / steps.length, 130, 400);
    for (const step of steps) {
      const part = highlight(step.edge, step.rising ? 1 : 0, step.rising ? 1 : 0);
      const end = this.curveTo(step.edge)[step.rising ? 3 : 0];
      const home = step.rising ? this.items.get(step.edge) : this.items.get(this.tree.nodes[step.edge].parent);
      const light = this.light(end, home.tint);
      this.near = step.to;
      await this.ride([{ light, edge: step.edge, rising: step.rising, part }], ms, { cross: on.cross, stale, camera: roomy ? null : this.aim() });
      light.remove();
      if (stale()) return;
      this.reveal(step.to);
      this.items.get(step.to).g.classList.add('lit-word');
      this.draw();
      on.step?.(step.to);
    }
    this.pulse(id);
  }

  /** Is the camera where the drawing puts it by itself? */
  atRest() {
    const { x, y, k } = this.aim();
    return Math.hypot(x - this.camera.x, y - this.camera.y) < 1 && Math.abs(k - this.camera.k) < 0.01;
  }

  /** Back from one word to the whole tree, as it was before any word was added to it. */
  async untrace() {
    this.halt();
    const run = this.run;
    const stale = () => this.dead || this.run !== run;
    this.heldUntil = 0;
    this.near = this.tree.start;
    this.aimWhole();
    await this.clearFor(this.whole, 250, stale);
    if (stale()) return;
    this.grown = [...this.whole].reverse();
    const missing = this.whole.flatMap((id) => this.plant(id));
    await this.glide(450, stale);
    if (stale()) return;
    missing.forEach((id) => this.reveal(id));
    this.draw();
  }

  arriveAt(id) {
    this.items.get(id).g.classList.add('on');
    this.pulse(id);
  }

  /** Show where a word that has just been typed already is. */
  point(ids) {
    if (this.busy) return;
    for (const id of ids) {
      this.pulse(id);
      this.ring(this.items.get(id));
    }
  }

  pulse(id) {
    if (calm.matches) return;
    this.items.get(id).inner.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.06)', offset: 0.3 }, { transform: 'scale(1)' }],
      { duration: 700, easing: 'ease-out' },
    );
  }

  ring(item) {
    const c = make('circle', { class: 'ring', cx: item.x, cy: item.y - 4, r: 24 }, this.sparks);
    c.animate([{ r: '20px', opacity: 0.35 }, { r: `${Math.max(70, item.half + 34)}px`, opacity: 0 }], { duration: 1000, easing: 'ease-out' })
      .finished.then(() => c.remove(), () => c.remove());
  }

  /** A small "+10" that drifts up from where a word ends, or from beside the middle of a branch. */
  float(id, text, where = 'word') {
    const item = this.items.get(id);
    const after = this.tree.rules.rtl ? -1 : 1;
    const p = where === 'branch' ? pointOn(this.curveTo(id), 0.5) : { x: item.x + after * (item.half - 6), y: item.y - 8 };
    const label = make('text', { class: `points ${where}`, x: p.x + after * 12, y: p.y, 'text-anchor': after < 0 ? 'end' : 'start' }, this.sparks);
    label.textContent = text;
    label.animate(
      [{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none', offset: 0.2 }, { opacity: 1, offset: 0.6 }, { opacity: 0, transform: 'translateY(-16px)' }],
      { duration: where === 'bonus' ? 1500 : 950, easing: 'ease-out' },
    ).finished.then(() => label.remove(), () => label.remove());
  }

  /** One finger drags the drawing, two enlarge it, and so does a mouse wheel. */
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
        this.pinching = true;
      } else if (fingers.size === 1 && !this.busy && (this.looking || this.roam.x || this.roam.y)) {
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
      if (!grab || this.busy) return;
      const { camera: c } = grab;
      const [dx, dy] = [e.clientX - grab.x, e.clientY - grab.y];
      if (Math.hypot(dx, dy) > 6) grab.moved = true;
      if (!grab.moved) return;
      this.camera = this.within({ k: c.k, x: c.x - dx / c.k, y: c.y - dy / c.k });
      hold();
      this.draw();
    }, { signal });
    const lift = (e) => {
      fingers.delete(e.pointerId);
      if (fingers.size < 2) { pinch = null; this.pinching = false; }
      grab = null;
    };
    this.svg.addEventListener('pointerup', (e) => {
      if (grab && !grab.moved && this.looking) {
        const word = document.elementFromPoint(e.clientX, e.clientY)?.closest('.node.on');
        this.onTap?.(word ? Number(word.dataset.id) : null);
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

  within(c) {
    return this.looking ? { ...c, x: clamp(c.x, this.box.l, this.box.r), y: clamp(c.y, this.box.t, this.box.b) } : this.bound(c);
  }

  /** Enlarge the drawing, so that what was at `from` on the screen is now at `to`. */
  enlarge(value, from, to) {
    const before = this.zoom;
    this.zoom = clamp(value, 1, MOST_ZOOM);
    if (this.keep) kept = this.zoom;
    const { left, top, width, height } = this.svg.getBoundingClientRect();
    const [c, k] = [this.camera, (this.camera.k * this.zoom) / before];
    const at = { x: c.x + (from.x - left - width / 2) / c.k, y: c.y + (from.y - top - height / 2) / c.k };
    if (!this.looking) this.reach(k);
    this.camera = this.within({ k, x: at.x - (to.x - left - width / 2) / k, y: at.y - (to.y - top - height / 2) / k });
    this.draw();
  }
}

/** A small stem with as many leaves as words of a tier have on the tree. */
export function sprig(leaves) {
  const svg = make('svg', { viewBox: `-16 ${leaves > 2 ? -30 : -22} 32 34`, class: 'sprig', 'aria-hidden': 'true' });
  make('path', { d: `M0 3V${leaves > 2 ? -15 : -3}`, class: 'twig' }, svg);
  for (const [y, angle] of [[-2, -28], [-2, -152], [-14, -40], [-14, -140]].slice(0, leaves)) {
    make('path', { d: LEAF, transform: `translate(0 ${y}) rotate(${angle})` }, svg);
  }
  return svg;
}

/** A wordless thumbnail of a finished tree, for the results page. */
export function thumbnail(tree, shown, found) {
  const ROW = 15;
  const { x, tips } = layout(tree, shown, () => 3, 5, false);
  const ids = [...shown];
  const depths = ids.map((id) => tree.nodes[id].depth);
  const top = Math.min(...depths);
  const at = (id) => ({ x: x.get(id), y: (tree.nodes[id].depth - top) * ROW });
  const xs = [...x.values()];
  const l = Math.min(...xs) - 6;
  const w = Math.max(...xs) + 6 - l;
  const h = (Math.max(...depths) - top) * ROW + 12;
  const svg = make('svg', { viewBox: `${l} -6 ${w} ${h}`, width: w, height: h, class: 'thumb', 'aria-hidden': 'true' });
  for (const id of ids) {
    const { parent } = tree.nodes[id];
    if (shown.has(parent)) make('path', { d: slice(curve(at(parent), at(id)), 0, 1), class: 'branch', style: `--paint: ${tint(tree.nodes[id].steps)}`, 'stroke-width': branchWidth(tips.get(id)) * 0.6 }, svg);
  }
  for (const id of ids) {
    if (found.has(id)) make('circle', { cx: at(id).x, cy: at(id).y, r: 3.6, class: 'dot', style: `--tint: ${tint(tree.nodes[id].steps)}` }, svg);
    else if (id === tree.start) make('circle', { cx: at(id).x, cy: at(id).y, r: 3.6, class: 'dot start' }, svg);
  }
  return svg;
}
