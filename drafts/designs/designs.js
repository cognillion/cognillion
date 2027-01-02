// Other looks for the game, to try out while playtesting: each its own way of drawing the tree, with colours,
// type and page to match in designs.css. main.js loads this file only on the computer the game is developed on.
//
// view.js asks a design for any of these, and draws the tree in the game's own way where there is none:
//   up            the oldest word is at the bottom, and the tree grows upwards
//   arrange       where every word goes, given the drawing and the words
//   curve         the four points of a branch, given the two words it joins
//   line          a branch between two positions along it, as an SVG path
//   shape         something for each word to stand on, with pad, top and drop: the room it takes beside, above and below
//   turn          a last movement of each word, as an SVG transform
//   leaf          the mark that a found word gets one to four of
//   scene         what lies behind the tree: { draw, arrive, stop }

import { make, clamp, mix, curve, slice, pointOn, branchWidth } from './view.js';

const calm = matchMedia('(prefers-reduced-motion: reduce)');
const ease = (t) => t * t * (3 - 2 * t);
/** A number from 0 to 1 that is always the same for the same seeds. */
const chance = (a, b = 0) => { const v = Math.sin(a * 127.1 + b * 311.7 + 74.7) * 43758.5453; return v - Math.floor(v); };
const f = (v) => v.toFixed(1);

/** A smooth closed line through points. */
function loop(points) {
  const n = points.length;
  const at = (i) => points[(i + n) % n];
  let d = `M${f(points[0].x)} ${f(points[0].y)}`;
  for (let i = 0; i < n; i++) {
    const [p, a, b, q] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    d += `C${f(a.x + (b.x - p.x) / 6)} ${f(a.y + (b.y - p.y) / 6)} ${f(b.x - (q.x - a.x) / 6)} ${f(b.y - (q.y - a.y) / 6)} ${f(b.x)} ${f(b.y)}`;
  }
  return `${d}Z`;
}

/** How far a word has come up, from 0 to 1: it follows the branch that is on its way to it. */
function growth(view, id) {
  if (id === view.tree.start) return 1;
  const own = view.items.get(id);
  let g = own.edge ? own.to : 0;
  for (const kid of [...view.tree.nodes[id].kids, view.tree.join?.parent === id ? view.tree.join.ghost : -1]) {
    const below = view.items.get(kid);
    if (below && below.to === 1 && below.to > below.from) g = Math.max(g, 1 - below.from);
  }
  return ease(clamp((g - 0.55) / 0.45, 0, 1));
}

// ---- Island: a sea chart. The words are land, and every find raises more of it. ----

const DEPTHS = [['deep', 52], ['shoal', 34], ['shallow', 17]]; // how far each band of water reaches from the shore
const MERIDIAN = 260;

function island(view, g) {
  const band = (name) => [make('path', { class: `arms ${name}` }, g), make('path', { class: `lands ${name}` }, g)];
  const water = DEPTHS.map(([name, reach]) => ({ reach, paths: band(name) }));
  let lines = '';
  for (let i = -16; i <= 16; i++) lines += `M${i * MERIDIAN} ${-16 * MERIDIAN}V${16 * MERIDIAN}M${-16 * MERIDIAN} ${i * MERIDIAN}H${16 * MERIDIAN}`;
  make('path', { class: 'meridians', d: lines }, g);
  const coast = { reach: 1.6, paths: band('coast') };
  const land = { reach: 0, paths: band('land') };
  const shore = (item, grown) => {
    const wide = item.half + 13;
    const [top, bottom] = [-27, item.bottom + 4];
    const [cy, tall] = [(top + bottom) / 2, (bottom - top) / 2];
    const n = 8 + 2 * Math.round(wide / 34);
    return loop(Array.from({ length: n }, (_, i) => {
      const a = (i / n) * 2 * Math.PI;
      const rough = 1 + (chance(item.id, i) - 0.4) * 0.2;
      // Between an ellipse and a box, so that the corners of the word are on dry land.
      const [c, s] = [Math.cos(a), Math.sin(a)].map((v) => Math.sign(v) * Math.abs(v) ** 0.62);
      return { x: item.x + c * (wide + (chance(item.id, i + 50) - 0.3) * 12) * grown, y: item.y + cy + s * tall * rough * grown };
    }));
  };
  return {
    draw() {
      const arms = [];
      const lands = [];
      for (const id of view.shown) {
        const item = view.items.get(id);
        if (item.edge && item.to > item.from) arms.push(slice(view.curveTo(id), item.from, item.to));
        const grown = view.tree.nodes[id].ghost ? 0 : growth(view, id);
        if (grown > 0.05) lands.push(shore(item, grown));
      }
      for (const { reach, paths } of [...water, coast, land]) {
        paths[0].setAttribute('d', arms.join(''));
        paths[0].style.strokeWidth = 20 + reach * 2;
        paths[1].setAttribute('d', lands.join(''));
        paths[1].style.strokeWidth = reach * 2;
      }
    },
  };
}

/** A branch that wanders a little, like a river. */
function meander(parent, item) {
  const line = curve({ x: parent.x, y: parent.y + parent.bottom }, { x: item.x, y: item.y + item.top }, item.early);
  const by = (chance(item.id, 9) - 0.5) * 34;
  line[1].x += by;
  line[2].x -= by;
  return line;
}

// ---- Rings: a cut log. The oldest word is at its heart, and every generation is a ring further out. ----

/**
 * Set a tree out around its oldest word. Each branch gets a slice of the circle, as wide as it has tips. The puzzle
 * word is always straight below the heart, and each ring is as far out as its words need so as not to touch.
 */
function around(tree, shown, size, stretch, ring) {
  const { nodes, join, start } = tree;
  const second = join && shown.has(join.ghost);
  const forked = second && shown.has(nodes[join.child].parent);
  const kidsOf = (id) => nodes[id].kids.filter((k) => shown.has(k) && !(forked && (k === join.child || k === join.ghost)))
    .map((k) => (join && k === join.ghost ? join.child : k));
  const top = (id) => { let n = id; while (shown.has(nodes[n].parent)) n = nodes[n].parent; return n; };
  // A word made of two hangs between its two trees, which then share the heart.
  const heads = forked ? [top(nodes[join.child].parent), join.child, top(join.parent)]
    : [[...shown].reduce((a, b) => (nodes[b].depth < nodes[a].depth ? b : a))];
  const tips = new Map();
  const count = (id) => {
    const own = kidsOf(id).reduce((sum, kid) => sum + count(kid), 0) || 1;
    tips.set(id, own);
    return own;
  };
  const all = heads.reduce((sum, id) => sum + count(id), 0);
  const angle = new Map();
  const fan = (id, from) => {
    angle.set(id, ((from + tips.get(id) / 2) / all) * 2 * Math.PI);
    let at = from;
    for (const kid of kidsOf(id)) { fan(kid, at); at += tips.get(kid); }
  };
  let from = 0;
  for (const id of heads) { fan(id, from); from += tips.get(id); }
  const ids = [...angle.keys()];
  const first = Math.min(...ids.map((id) => nodes[id].depth)) - (forked ? 1 : 0);
  const turn = angle.get(start) ?? 0;

  const spots = new Map();
  const boxes = [];
  const levels = [...new Set(ids.map((id) => nodes[id].depth - first))].sort((a, b) => a - b);
  let r = 0;
  for (const level of levels) {
    const here = ids.filter((id) => nodes[id].depth - first === level);
    r = level ? r + ring : 0;
    for (let i = 0; ; i++, r += ring / 8) {
      const placed = here.map((id) => {
        const a = (angle.get(id) - turn) * (tree.rules.rtl ? 1 : -1);
        const { half, top: t, bottom: b } = size(id);
        const [x, y] = [Math.sin(a) * r * stretch, Math.cos(a) * r];
        return { id, x, y, l: x - half, r: x + half, t: y + t, b: y + b };
      });
      const clash = (p, q) => p !== q && p.l < q.r && q.l < p.r && p.t < q.b && q.t < p.b;
      if (i < 60 && placed.some((p) => [...boxes, ...placed].some((q) => clash(p, q)))) continue;
      boxes.push(...placed);
      for (const p of placed) spots.set(p.id, { x: p.x, y: p.y, level });
      break;
    }
  }
  if (second) {
    spots.set(join.ghost, spots.get(join.child));
    tips.set(join.ghost, tips.get(join.child));
  }
  return { spots, tips, levels: Math.max(...levels) };
}

const stretchOf = (view) => {
  const { width, height } = view.svg.getBoundingClientRect();
  return clamp((width / Math.max(1, height)) * 1.05, 0.85, 1.9);
};

function rings(view, shown) {
  const { start } = view.tree;
  const stretch = stretchOf(view);
  const size = (id) => { const { half, bottom } = view.items.get(id); return { half: half + 16, top: -27, bottom: bottom + 10 }; };
  const { spots, tips } = around(view.tree, shown, size, stretch, 66);
  const home = spots.get(start);
  const box = { l: Infinity, r: -Infinity, t: Infinity, b: -Infinity };
  const placed = new Map([...spots].map(([id, s]) => {
    const { half, bottom } = view.items.get(id);
    const spot = { x: s.x - home.x, y: s.y - home.y, width: branchWidth(tips.get(id), view.uses.get(id)), early: false };
    box.l = Math.min(box.l, spot.x - half - 14);
    box.r = Math.max(box.r, spot.x + half + 14);
    box.t = Math.min(box.t, spot.y - 52);
    box.b = Math.max(box.b, spot.y + bottom + 22);
    return [id, spot];
  }));
  return { spots: placed, box, anchor: { x: -home.x, y: -home.y, stretch }, staggered: false };
}

const polar = (view, p) => {
  const [dx, dy] = [(p.x - view.anchor.x) / view.anchor.stretch, p.y - view.anchor.y];
  return { r: Math.hypot(dx, dy), a: Math.atan2(dx, dy) };
};
const place = (view, r, a) => ({ x: view.anchor.x + Math.sin(a) * r * view.anchor.stretch, y: view.anchor.y + Math.cos(a) * r });

/** A branch that leaves the heart of the log outwards, starting and ending at the edges of the two words. */
function outwards(parent, item, view) {
  const middle = (i) => ({ x: i.x, y: i.y + (i.bottom - 20) / 2 });
  const [p, q] = [polar(view, middle(parent)), polar(view, middle(item))];
  const half = (p.r + q.r) / 2;
  const near = place(view, half, p.r < 8 ? q.a : p.a);
  const far = place(view, half, q.a);
  const edge = (i, to) => {
    const c = middle(i);
    const [dx, dy] = [to.x - c.x, to.y - c.y];
    const out = Math.min((i.half + 5) / Math.max(0.01, Math.abs(dx)), ((i.bottom + 20) / 2 + 3) / Math.max(0.01, Math.abs(dy)), 0.95);
    return { x: c.x + dx * out, y: c.y + dy * out };
  };
  return [edge(parent, near), near, far, edge(item, far)];
}

function log(view, g) {
  const wood = Array.from({ length: 16 }, (_, i) => make('path', { class: `ring-${i % 2 ? 'late' : 'early'}` }, g));
  wood.reverse(); // the outer ones are underneath
  const bark = make('path', { class: 'bark' }, g);
  g.prepend(bark);
  const grain = make('path', { class: 'grain' }, g);
  const seed = view.tree.start + view.tree.nodes.length;
  // The log isn't quite round, and each ring is almost the shape of the one inside it.
  const uneven = (a, r) => 1 + 0.018 * Math.sin(a * 2 + seed) + 0.014 * Math.sin(a * 3 + seed * 2 + r / 160) + 0.007 * Math.sin(a * 7 + r / 40);
  const circle = (r) => loop(Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * 2 * Math.PI;
    return place(view, r * uneven(a, r), a);
  }));
  return {
    draw() {
      const { nodes } = view.tree;
      const levels = new Map(); // depth -> how far out its words are, and how far they have come up
      let rim = 0;
      for (const id of view.shown) {
        const item = view.items.get(id);
        const grown = growth(view, id);
        const level = levels.get(nodes[id].depth) ?? { r: 0, n: 0, grown: 0 };
        if (!grown) continue;
        level.r += polar(view, item).r;
        level.n++;
        level.grown = Math.max(level.grown, grown);
        levels.set(nodes[id].depth, level);
        for (const x of [-1, 1]) for (const y of [-24, item.bottom + 4]) {
          rim = Math.max(rim, polar(view, { x: item.x + x * (item.half + 6), y: item.y + y }).r * mix(0.8, 1, grown));
        }
      }
      const list = [...levels].sort(([a], [b]) => a - b).map(([, { r, n, grown }]) => ({ r: r / n, grown }));
      const edges = [];
      for (let i = 1; i < list.length; i++) {
        const [inner, outer] = [list[i - 1].r, list[i].r];
        edges.push(mix(inner, outer, 0.5));
      }
      rim = Math.max(rim * 1.035, (edges.at(-1) ?? 0) + 34);
      edges.push(rim);
      wood.forEach((path, k) => {
        const i = wood.length - 1 - k;
        path.setAttribute('d', edges[i] ? circle(edges[i]) : '');
      });
      bark.setAttribute('d', circle(rim + 3));
      grain.setAttribute('d', edges.flatMap((r, i) => {
        const inside = edges[i - 1] ?? 0;
        return [0.3, 0.55, 0.76, 0.9].map((t) => circle(mix(inside, r, t)));
      }).join(''));
    },
  };
}

// ---- Stitched: thread on cloth. The more a branch is travelled, the more rows of stitches it has. ----

function straight(parent, item) {
  const [a, b] = [{ x: parent.x, y: parent.y + parent.bottom + 3 }, { x: item.x, y: item.y + item.top - 2 }];
  if (item.early) return curve(a, b, true);
  return [a, { x: mix(a.x, b.x, 0.12), y: mix(a.y, b.y, 0.4) }, { x: mix(a.x, b.x, 0.88), y: mix(a.y, b.y, 0.6) }, b];
}

function stitches(points, from, to, width, el) {
  let before = 0; // the stitches stay where they are while the thread is pulled through
  let last = points[0];
  for (let i = 1; i <= 12; i++) {
    const p = pointOn(points, (from * i) / 12);
    before += Math.hypot(p.x - last.x, p.y - last.y);
    last = p;
  }
  el.style.strokeDashoffset = before;
  const [a, , , d] = points;
  const long = Math.hypot(d.x - a.x, d.y - a.y) || 1;
  const [nx, ny] = [(d.y - a.y) / long, (a.x - d.x) / long]; // the rows lie side by side
  const rows = clamp(1 + Math.floor((width - 1.9) / 1.9), 1, 5);
  return Array.from({ length: rows }, (_, i) => {
    const by = (i - (rows - 1) / 2) * 5.5;
    return slice(points.map((p, k) => ({ x: p.x + by * nx * (k % 3 ? 1 : 0.8), y: p.y + by * ny * (k % 3 ? 1 : 0.8) })), from, to);
  }).join('');
}

// ---- Mobile: painted shapes on wires. They swing when a word is added, and come to rest. ----

const SWING = 3400; // milliseconds

/** Leaves, fins and drops, each a little different. Only answers are painted; words on the way just hang there. */
function painted(item) {
  if (item.g.classList.contains('foreign')) return '';
  const big = item.g.classList.contains('start') ? 6 : 0;
  const [left, right] = [0, 1].map((i) => item.half + 16 + chance(item.id, i) * 14); // how far it runs out to each side
  const tall = 25 + big + chance(item.id, 2) * 4;
  const cy = (item.bottom - 24) / 2 + 2;
  const bend = (chance(item.id, 3) - 0.5) * 26; // the ends go up or down
  const [blunt, sharp] = chance(item.id, 4) < 0.5 ? [2, 3.4] : [3.4, 2];
  const side = (u, way) => {
    const x = u < 0 ? u * left : u * right;
    return { x, y: cy + bend * u * u * 0.6 + way * tall * (1 - Math.abs(u) ** (u < 0 ? blunt : sharp)) };
  };
  const across = [-0.94, -0.72, -0.4, 0, 0.4, 0.72, 0.94];
  return loop([side(-1, 1), ...across.map((u) => side(u, -1)), side(1, 1), ...[...across].reverse().map((u) => side(u, 1))]);
}

function swinging(view) {
  let pushed = -Infinity;
  let loopId = 0;
  const swing = (now) => {
    const t = (now - pushed) / SWING;
    return t >= 1 ? 0 : Math.min(1, t * 9) * (1 - t) ** 2;
  };
  view.lean = (item) => { // how far a word is from where it hangs at rest: sideways, and turned
    const now = performance.now();
    const force = swing(now);
    if (!force) return { x: 0, turn: 0 };
    const down = view.tree.nodes[item.id].depth;
    const t = (now - pushed) / 1000;
    return { x: force * Math.min(9, down * 2.4) * Math.sin(t * 3.3 - down * 0.35), turn: force * 4.5 * Math.sin(t * 4.1 + chance(item.id) * 3) };
  };
  const push = () => {
    if (calm.matches) return;
    pushed = performance.now();
    cancelAnimationFrame(loopId);
    const frame = () => {
      if (view.dead) return;
      view.draw();
      if (swing(performance.now()) || performance.now() - pushed < 100) loopId = requestAnimationFrame(frame);
    };
    loopId = requestAnimationFrame(frame);
  };
  return { draw() {}, arrive: push, stop: () => cancelAnimationFrame(loopId) };
}

/** A wire that runs out sideways first, and then hangs straight down. */
function wire(parent, item, view) {
  const [p, q] = [view.lean?.(parent).x ?? 0, view.lean?.(item).x ?? 0];
  const a = { x: parent.x + p, y: parent.y + parent.bottom + 9 };
  const b = { x: item.x + q, y: item.y + item.top };
  const arm = item.early ? 0.1 : 0.2;
  return [a, { x: mix(a.x, b.x, 0.5), y: mix(a.y, b.y, arm) }, { x: b.x, y: mix(a.y, b.y, arm) }, b];
}

// ---- Strata: a cutting through the earth. Each generation is a layer, and the oldest words lie deepest. ----

const LAYERS = 6;
const TILE = { 1: 'M4 6h.1M16 15h.1M10 24h.1M25 4h.1M29 20h.1', 2: 'M3 8h9M19 22h9', 4: 'M6 5v6M22 19v6' }; // sand, clay, roots

function strata(view, g) {
  for (const [kind, d] of Object.entries(TILE)) {
    const pattern = make('pattern', { id: `soil-${kind}`, width: 32, height: 30, patternUnits: 'userSpaceOnUse' }, view.defs);
    make('path', { class: 'soil', d }, pattern);
  }
  const bands = Array.from({ length: 26 }, () => [make('path', {}, g), make('path', {}, g)]);
  const wave = (x, i) => 9 * Math.sin(x / 210 + i * 1.9) + 5 * Math.sin(x / 83 + i * 4.1) + 2 * Math.sin(x / 31 + i);
  return {
    draw() {
      const { row, first } = view.anchor;
      const { x, y, k } = view.camera;
      const { width } = view.svg.getBoundingClientRect();
      const reach = width / 2 / k + 40;
      const middle = Math.round((first - y) / row); // the generation in the middle of the screen
      const across = Array.from({ length: 25 }, (_, i) => x - reach + (i / 24) * 2 * reach);
      bands.forEach((paths, n) => {
        const depth = middle + (bands.length / 2) - n; // from the top down, so each layer covers the one above
        const kind = ((depth % LAYERS) + LAYERS) % LAYERS;
        const upper = first - depth * row - row / 2 + 2;
        let d = '';
        across.forEach((at, i) => { d += `${i ? 'L' : 'M'}${f(at)} ${f(upper + wave(at, depth))}`; });
        d += `V${f(upper + row * 1.6)}H${f(x - reach)}Z`;
        paths[0].setAttribute('d', d);
        paths[0].setAttribute('class', `layer layer-${kind}`);
        paths[1].setAttribute('d', TILE[kind] ? d : '');
        if (TILE[kind]) paths[1].setAttribute('fill', `url(#soil-${kind})`);
      });
    },
  };
}

// ---- All of them, in the order of the list ----

export const DESIGNS = {
  classic: { title: 'Classic' },
  island: { title: 'Island', scene: island, curve: meander, leaf: 'M0 0L4-5.5L15 0L4 5.5Z' },
  rings: {
    title: 'Rings',
    scene: log,
    arrange: rings,
    curve: outwards,
  },
  stitched: { title: 'Stitched', curve: straight, line: stitches, leaf: 'M2 0C5-6.5 13-6.5 15 0C13 6.5 5 6.5 2 0Z' },
  mobile: {
    title: 'Mobile',
    scene: swinging,
    shape: painted,
    pad: 20,
    top: -27,
    drop: 7,
    curve: wire,
    turn: (item, view) => { const { x, turn } = view.lean(item); return x || turn ? ` translate(${f(x)} 0) rotate(${turn.toFixed(2)} 0 -26)` : ''; },
    leaf: 'M3 0A5.5 5.5 0 1 1 14 0A5.5 5.5 0 1 1 3 0Z',
  },
  strata: { title: 'Strata', up: true, scene: strata, leaf: 'M0 0L4.5-4L15 0L4.5 4Z' },
};
