// Time, behind the tree. Every language belongs to an age, and faint bands of colour show which: the older, the deeper.
// Words stand in rows by how many steps apart they are, not by date, so the edges of the bands wind between the words
// like layers of earth. Where a branch skips an age, that band is only a thin seam.

import { agesOf } from './ages.js';
import { make, mix, pointOn } from './view.js';

const STEP = 12; // the edges are worked out at points this far apart,
const REACH = 3000; // and this far to either side of the puzzle word
const POINTS = (2 * REACH) / STEP + 1;
const TURN = 13; // half the least room an edge gets to climb between two words
const HAZE = 34; // pixels at the top in which the bands fade out
const calm = matchMedia('(prefers-reduced-motion: reduce)');

/** What lies behind a tree, for view.js. */
export function bands(view, g) {
  const { tree, items, shown } = view;
  const { nodes, rules } = tree;
  if (tree.join) return { draw() {} }; // a word made of two has two trees side by side
  const ages = agesOf(tree);
  const layers = rules.ages.map((name, age) => ({
    age,
    path: age < rules.ages.length - 1 ? make('path', { class: 'band' }, g) : null, // everything above its lower edge
    aim: null, // the height of that edge at each point,
    now: null, // and as it's drawn: it follows, a little behind
  }));
  // Where the drawing ends, at the top and beside the list of words, the bands fade out.
  const haze = ['top', 'side'].map((where) => make('rect', { class: 'haze', fill: `url(#haze-${where})` }, g));
  for (const [where, x2, y2] of [['top', 0, 1], ['side', rules.rtl ? 1 : -1, 0]]) {
    const fade = make('linearGradient', { id: `haze-${where}`, x1: x2 < 0 ? 1 : 0, y1: 0, x2: x2 < 0 ? 0 : x2, y2 }, view.defs);
    make('stop', { offset: 0, class: 'haze-near' }, fade);
    make('stop', { offset: 1, class: 'haze-far' }, fade);
  }
  const names = make('g', {}, g);
  for (const layer of layers) layer.name = make('text', { class: 'age' }, names);
  let there = []; // the ages that some word on the drawing belongs to
  let frame = 0;

  /** Below which stretch of words each age ends: { l, r, y } for every branch that leaves it. */
  function flats() {
    const out = layers.map(() => []);
    const visit = (id) => {
      const item = items.get(id);
      const box = { l: item.x - item.half, r: item.x + item.half };
      const floor = item.y + item.bottom;
      const kids = nodes[id].kids.filter((kid) => shown.has(kid));
      for (const kid of kids) {
        const under = visit(kid);
        box.l = Math.min(box.l, under.l);
        box.r = Math.max(box.r, under.r);
        const { y, top } = items.get(kid);
        there.filter((age) => age >= ages[id] && age < ages[kid])
          .forEach((age, i, all) => out[age].push({ ...under, y: mix(floor, y + top, (i + 1) / (all.length + 1)) }));
      }
      if (!kids.length) there.filter((age) => age >= ages[id]).forEach((age, i) => out[age].push({ ...box, y: floor + 11 + 9 * i }));
      return box;
    };
    for (const id of shown) if (!shown.has(nodes[id].parent)) visit(id);
    return out;
  }

  /** A line that keeps level under each stretch, and climbs or falls in the gaps between them. */
  function edge(stretches) {
    stretches.sort((a, b) => a.l + a.r - b.l - b.r);
    stretches.forEach((b, i) => {
      const a = stretches[i - 1];
      if (!a || a.r <= b.l - 2 * TURN) return;
      const middle = (a.r + b.l) / 2;
      a.r = Math.max(a.l, middle - TURN);
      b.l = middle + TURN;
      b.r = Math.max(b.l, b.r);
    });
    const line = new Float64Array(POINTS);
    let i = 0;
    for (let p = 0; p < POINTS; p++) {
      const x = p * STEP - REACH;
      while (i < stretches.length - 1 && x >= stretches[i + 1].l) i++;
      const [a, b] = [stretches[i], stretches[i + 1]];
      const t = b && x > a.r ? (x - a.r) / (b.l - a.r) : 0;
      line[p] = t ? mix(a.y, b.y, t * t * (3 - 2 * t)) : a.y;
    }
    return line;
  }

  function aim() {
    there = [...new Set([...shown].map((id) => ages[id]))].sort((a, b) => a - b);
    const under = flats();
    const last = there.at(-1);
    let above = null;
    for (const layer of layers) {
      if (!layer.path) continue;
      const here = layer.age < last && there.includes(layer.age);
      layer.path.classList.toggle('on', here);
      if (!here) { layer.aim = layer.now = null; continue; }
      layer.aim = edge(under[layer.age]);
      if (above) layer.aim.forEach((y, p) => { layer.aim[p] = Math.max(y, above[p] + 4); });
      above = layer.aim;
      layer.now ??= layer.aim.slice(); // a new edge fades in where it belongs
    }
    const ancient = new Set([...shown].filter((id) => ages[id] === 1).map((id) => nodes[id].lang));
    layers.forEach(({ name, age }) => { name.textContent = there.length > 1 && there.includes(age) ? (age === 1 && rules.ancient([...ancient])) || rules.ages[age] : ''; });
  }

  /** Move the edges closer to where they belong. True once they're there. */
  function follow() {
    let still = true;
    for (const { aim: to, now } of layers) {
      if (!now) continue;
      for (let p = 0; p < POINTS; p++) {
        const d = to[p] - now[p];
        if (Math.abs(d) < 0.5 || calm.matches) now[p] = to[p];
        else { now[p] += d * 0.16; still = false; }
      }
    }
    return still;
  }

  function paint() {
    const { width: W, height: H } = view.svg.getBoundingClientRect();
    const { x, y, k } = view.camera;
    const [from, to] = [x - W / 2 / k - 160, x + W / 2 / k + 160].map((v) => Math.min(POINTS - 1, Math.max(0, Math.round((v + REACH) / STEP))));
    const sky = y - H / 2 / k - 400;
    for (const { path, now } of layers) {
      if (!now) continue;
      let d = `M${from * STEP - REACH} ${sky.toFixed(0)}`;
      for (let p = from; p <= to; p++) d += `L${p * STEP - REACH} ${now[p].toFixed(1)}`;
      path.setAttribute('d', `${d}V${sky.toFixed(0)}Z`);
    }
    const beside = W < innerWidth - 40;
    const cover = [[0, 0, W, HAZE], beside ? [rules.rtl ? 0 : W - 2 * HAZE, 0, 2 * HAZE, H] : [0, 0, 0, 0]];
    haze.forEach((rect, i) => {
      const [left, top, wide, tall] = cover[i];
      const box = { x: x + (left - W / 2) / k - 1, y: y + (top - H / 2) / k - 1, width: wide && wide / k + 2, height: tall && tall / k + 2 };
      for (const [name, v] of Object.entries(box)) rect.setAttribute(name, v.toFixed(1));
    });
    label(W, H);
  }

  /** Write each age's name at the side of the page, in its own band, where no word and no branch is in the way. */
  function label(W, H) {
    const { x, y, k } = view.camera;
    const world = (px, py) => ({ x: (px - W / 2) / k + x, y: (py - H / 2) / k + y });
    const words = [...shown].map((id) => items.get(id)).map((i) => ({ l: i.x - i.half, r: i.x + i.half, t: i.y - 24, b: i.y + i.bottom }));
    const twigs = [...shown].filter((id) => shown.has(nodes[id].parent)).flatMap((id) => {
      const branch = view.curveTo(id);
      return [0.1, 0.25, 0.4, 0.5, 0.6, 0.75, 0.9].map((t) => pointOn(branch, t));
    });
    const at = (line, px) => line[Math.min(POINTS - 1, Math.max(0, Math.round((px + REACH) / STEP)))];
    const edges = layers.filter((l) => l.now);
    for (const layer of layers) {
      const { name, age } = layer;
      if (!name.textContent) { name.classList.remove('on'); continue; }
      if (layer.text !== name.textContent) [layer.text, layer.long] = [name.textContent, name.getComputedTextLength()];
      const upper = edges.filter((l) => l.age < age).at(-1)?.now;
      const lower = layer.now;
      const margin = W < 600 ? 8 : 18;
      const sides = [layer.side ?? !rules.rtl, !(layer.side ?? !rules.rtl)]; // true is on the left. It stays where it was if it can
      const spot = sides.map((left) => {
        const px = left ? margin : W - margin - layer.long;
        const [a, b] = [world(px, 0).x, world(px + layer.long, 0).x];
        const samples = [a, (a + b) / 2, b];
        const top = Math.max(0, upper ? H / 2 + (Math.max(...samples.map((s) => at(upper, s))) - y) * k : 0);
        const bottom = Math.min(H, lower ? H / 2 + (Math.min(...samples.map((s) => at(lower, s))) - y) * k : H);
        const free = (py) => {
          const [t, u] = [world(0, py - 13).y, world(0, py + 5).y];
          return !words.some((w) => w.r > a - 6 / k && w.l < b + 6 / k && w.b > t && w.t < u)
            && !twigs.some((p) => p.x > a - 7 / k && p.x < b + 7 / k && p.y > t - 6 / k && p.y < u + 6 / k);
        };
        for (let py = upper ? top + 17 : bottom - 8; upper ? py <= bottom - 6 : py >= top + 15; py += upper ? 8 : -8) if (free(py)) return { left, px, py };
        return null;
      }).find(Boolean);
      name.classList.toggle('on', !!spot);
      if (!spot) continue;
      layer.side = spot.left;
      const p = world(spot.px, spot.py);
      name.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) scale(${(1 / k).toFixed(4)})`);
    }
  }

  const tick = () => {
    frame = 0;
    if (view.dead) return;
    const still = follow();
    paint();
    if (!still) frame = requestAnimationFrame(tick);
  };
  return {
    draw() {
      aim();
      if (!frame) frame = requestAnimationFrame(tick);
    },
    stop() { cancelAnimationFrame(frame); },
  };
}
