// Draws the roads that words took, in step with the tree: when the light on the tree goes from one language to another,
// one on the map goes from place to place (atlas.js knows which). The words of the latest journey are written where
// they lived, and the land around takes on the hue of their family. Earlier roads stay, a little fainter.

import { WIDTH, HEIGHT, project, homeOf, roads } from './atlas.js';
import { make, clamp, mix } from './view.js';
import { region, tint } from './colours.js';

const REACH = 34; // how far from a place a press still counts, in pixels
const CLOSEST = 330; // how much of the map is in view at least, in its own units: closer up, the coast looks coarse
const EDGE = 14; // units from the bottom of the map to the places beyond it
const BEND = 0.14; // of a road, as a share of its length
const SOFT = 20; // pixels at the edges where the map fades away: no place for a name
const REGION = 78; // how far a language's hue reaches over the land, in units of the map
const STEPS = 12; // points along a road that a name should rather not cover

const calm = matchMedia('(prefers-reduced-motion: reduce)');
const easeMove = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
const between = ([a, b, c], t) => [0, 1].map((i) => (1 - t) ** 2 * a[i] + 2 * t * (1 - t) * b[i] + t * t * c[i]);

export class RoadMap {
  /**
   * `face(id)` is a word as the player can read it, or '' as long as it's a gap. `pick(id)` is called with the place that
   * the player presses.
   */
  constructor(svg, { land, places, tree, face, pick = null }) {
    Object.assign(this, { svg, places, tree, face });
    this.spots = new Map(places.map((p) => {
      const [x, y] = project(p.at);
      return [p.id, p.beyond ? [x, HEIGHT - EDGE] : [x, y]];
    }));
    this.names = new Map(places.map((p) => [p.id, p.beyond ? `${p.name} ↓` : p.name]));
    this.lanes = new Map(); // "rome>paris" -> the road between them, as drawn: { from, to, part, back, el }
    this.towns = new Map(); // place -> { el, label, offset }, for those that have been reached
    this.told = []; // the words of the latest journey that have been reached, in order,
    this.up = new Set(); // and which of them are on the puzzle word's own line
    this.here = []; // the places of the latest journey
    this.chosen = null;
    this.dead = false;

    svg.replaceChildren();
    this.defs = make('defs', {}, svg);
    make('path', { d: land, 'clip-rule': 'evenodd' }, make('clipPath', { id: 'on-land' }, this.defs));
    this.world = make('g', {}, svg);
    make('path', { class: 'ground-map', d: land, 'fill-rule': 'evenodd', 'vector-effect': 'non-scaling-stroke' }, this.world);
    this.regions = make('g', { 'clip-path': 'url(#on-land)' }, this.world);
    this.paths = make('g', {}, svg);
    this.dots = make('g', {}, svg);
    this.labels = make('g', {}, svg);
    this.lights = make('g', {}, svg);
    svg.classList.toggle('pressable', Boolean(pick));
    svg.onclick = pick && (({ clientX, clientY }) => {
      const near = this.nearest(clientX, clientY);
      if (near) pick(near);
    });
    this.watcher = new ResizeObserver(() => this.settle());
    this.watcher.observe(svg);
  }

  destroy() {
    this.dead = true;
    this.watcher.disconnect();
    this.svg.onclick = null;
    this.svg.replaceChildren();
  }

  /** Everything at once: the roads of these journeys, and the words of the last one. */
  restore(trips) {
    for (const { all } of trips) for (const leg of roads(this.tree, all, this.places)) this.lane(leg).part = 1;
    const last = trips.at(-1);
    this.begin(last);
    this.word(last.all);
  }

  /** A journey begins. The words above the puzzle word are there already, unless this is the first look at them. */
  begin({ up, all, targets }) {
    const { start } = this.tree;
    this.up = new Set(up);
    this.told = targets.length ? up.filter((id) => this.towns.has(this.home(id))) : [start];
    this.here = [...new Set(all.map((id) => this.home(id)).filter(Boolean))];
    if (this.home(start)) this.town(this.home(start));
    this.labels.classList.remove('done');
    this.name();
    this.glide(calm.matches || !this.camera ? 0 : 480);
  }

  home = (id) => homeOf(this.tree, id, this.places);

  /** The light goes along these branches of the tree. Those that lead to another place are roads. */
  branch(ids, ms, rising) {
    for (const leg of roads(this.tree, ids, this.places)) {
      const lane = this.lane(leg);
      const grow = lane.part < 1;
      const [a, b] = [this.tree.nodes[leg.id].parent, leg.id].map((id) => tint(this.tree, id));
      const light = make('g', { class: 'light', style: `--tint: ${rising ? b : a}` }, this.lights);
      make('circle', { r: 11, class: 'halo' }, light);
      make('circle', { r: 5 }, light);
      if (grow) lane.back = rising;
      this.tween(ms, (t) => {
        if (grow) lane.part = t;
        lane.light = { el: light, at: rising ? 1 - t : t };
        if (t >= 0.5) light.style.setProperty('--tint', rising ? a : b);
        this.draw();
      }).then(() => {
        lane.light = null;
        light.remove();
      });
    }
  }

  /** The light has reached these words. */
  word(ids) {
    for (const id of ids) {
      if (!this.told.includes(id)) this.told.push(id);
      const home = this.home(id);
      if (home) this.town(home);
    }
    this.name();
    this.draw();
  }

  /** Play a journey on the map alone. `step(n)` is called for each road. */
  async travel({ up, rise, down, all, targets }, ms, step = () => {}) {
    this.begin({ up, all, targets: [] });
    const legs = [...rise.map((edge, i) => [[edge], [up[i + 1]], true]), ...down.map((stage) => [stage, stage, false])];
    const far = legs.filter(([edges]) => roads(this.tree, edges, this.places).length).length;
    let n = 0;
    for (const [edges, words, rising] of legs) {
      if (this.dead) return;
      if (roads(this.tree, edges, this.places).length) {
        step(n++);
        this.branch(edges, ms / far, rising);
        await new Promise((done) => setTimeout(done, calm.matches ? 0 : ms / far));
      }
      if (this.dead) return;
      this.word(words);
    }
    if (targets.length) this.word(targets);
  }

  choose(place) {
    this.chosen = place;
    this.name();
    this.draw();
  }

  lane({ id, from, to }) {
    const key = `${from}>${to}`;
    if (!this.lanes.has(key)) this.lanes.set(key, { from, to, part: 0, back: false, el: make('path', { class: 'road', pathLength: 1 }, this.paths) });
    const lane = this.lanes.get(key);
    lane.el.style.setProperty('--tint', tint(this.tree, id));
    return lane;
  }

  town(place) {
    if (this.towns.has(place)) return;
    const { languages: [lang] } = this.places.find((p) => p.id === place);
    const [cx, cy] = this.spots.get(place);
    if (this.tree.rules.hueOf(lang) !== 'ash') make('circle', { class: 'region', cx, cy, r: REGION, fill: `url(#${this.wash(lang)})` }, this.regions);
    this.towns.set(place, { el: make('circle', { class: 'town', r: 4 }, this.dots), label: make('g', { class: 'town-label' }, this.labels), offset: null });
  }

  /** The hue of a language, fading out around the place where it was spoken. Returns the id of the paint. */
  wash(lang) {
    const id = `region-${this.tree.rules.hueOf(lang)}`;
    if (this.defs.querySelector(`#${id}`)) return id;
    const paint = make('radialGradient', { id }, this.defs);
    for (const [offset, opacity] of [[0, 1], [0.45, 0.72], [1, 0]]) make('stop', { offset, 'stop-opacity': opacity, style: `stop-color: ${region(this.tree.rules, lang)}` }, paint);
    return id;
  }

  // ---- The camera ----

  /** The part of the map that shows the latest journey, with room for the names beside it. */
  frame() {
    const { width: W, height: H } = this.svg.getBoundingClientRect();
    this.size = { W, H };
    if (!W || !H) return null;
    const at = this.here.map((id) => this.spots.get(id));
    if (!at.length) return null;
    const [xs, ys] = [0, 1].map((i) => at.map((p) => p[i]));
    const [l, r, t, b] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    const [sides, ends] = [Math.min(108, W * 0.25), Math.min(74, H * 0.24)];
    const all = Math.max(W / WIDTH, H / HEIGHT); // any smaller, and the map would end before the edge
    const k = clamp(Math.min((W - 2 * sides) / Math.max(1, r - l), (H - 2 * ends) / Math.max(1, b - t)), all, Math.max(all, Math.max(W, H) / CLOSEST));
    return {
      k,
      x: clamp((l + r) / 2, W / 2 / k, WIDTH - W / 2 / k),
      y: clamp((t + b) / 2, H / 2 / k, HEIGHT - H / 2 / k),
    };
  }

  settle() {
    const camera = this.frame();
    if (!camera) return;
    this.camera = camera;
    this.name();
    this.draw();
  }

  glide(ms) {
    const from = this.camera;
    const to = this.frame();
    if (!to) return;
    if (!from || !ms) { this.settle(); return; }
    this.name(to);
    const mine = this.moving = (this.moving ?? 0) + 1;
    this.tween(ms, (t) => {
      if (mine !== this.moving) return;
      this.camera = { x: mix(from.x, to.x, t), y: mix(from.y, to.y, t), k: mix(from.k, to.k, t) };
      this.draw();
    });
  }

  tween(ms, step) {
    return new Promise((done) => {
      const t0 = performance.now();
      const frame = (now) => {
        if (this.dead) { done(); return; }
        const t = ms ? clamp((now - t0) / ms, 0, 1) : 1;
        step(easeMove(t));
        if (t < 1) requestAnimationFrame(frame);
        else done();
      };
      if (ms && !calm.matches) requestAnimationFrame(frame);
      else { step(1); done(); }
    });
  }

  // ---- The drawing ----

  pixel([x, y], { x: cx, y: cy, k } = this.camera) {
    return [(x - cx) * k + this.size.W / 2, (y - cy) * k + this.size.H / 2];
  }

  /** The curve of a road, on the screen: its two ends, with the point it bends towards between them. */
  curve({ from, to }, camera) {
    const [a, b] = [from, to].map((id) => this.pixel(this.spots.get(id), camera));
    const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
    return [a, [(a[0] + b[0]) / 2 + dy * BEND, (a[1] + b[1]) / 2 - dx * BEND], b];
  }

  draw() {
    if (!this.camera || this.dead) return;
    const { x, y, k } = this.camera;
    const { W, H } = this.size;
    this.world.setAttribute('transform', `translate(${W / 2 - x * k} ${H / 2 - y * k}) scale(${k})`);
    for (const lane of this.lanes.values()) {
      const points = this.curve(lane);
      const [a, c, b] = points.map((p) => p.map((v) => v.toFixed(1)).join(' '));
      lane.el.setAttribute('d', lane.back ? `M${b}Q${c} ${a}` : `M${a}Q${c} ${b}`);
      lane.el.style.strokeDasharray = lane.part < 1 ? `${lane.part} 2` : 'none';
      lane.el.style.visibility = lane.part > 0 ? '' : 'hidden';
      lane.el.classList.toggle('past', !(this.here.includes(lane.from) && this.here.includes(lane.to)));
      if (lane.light) lane.light.el.setAttribute('transform', `translate(${between(points, lane.light.at)})`);
    }
    for (const [id, { el, label, offset }] of this.towns) {
      const [px, py] = this.pixel(this.spots.get(id));
      el.setAttribute('cx', px);
      el.setAttribute('cy', py);
      el.setAttribute('class', `town${id === this.chosen ? ' here' : ''}${this.here.includes(id) ? '' : ' past'}`);
      label.style.visibility = offset ? '' : 'hidden';
      if (offset) label.setAttribute('transform', `translate(${(px + offset[0]).toFixed(1)} ${(py + offset[1]).toFixed(1)})`);
    }
  }

  /** The words to write at each place: the youngest one there of the puzzle word's line, and of the found word's. */
  wordsAt() {
    const at = new Map();
    const put = (line, ids) => {
      for (const id of ids) {
        const home = this.home(id);
        if (home && this.face(id)) at.set(home, { ...at.get(home), [line]: id }); // a younger one takes its place
      }
    };
    put('own', this.told.filter((id) => this.up.has(id)).reverse()); // this line is told from the bottom up
    put('found', this.told.filter((id) => !this.up.has(id)));
    return new Map([...at].map(([home, { own, found }]) => [home, [own, found].filter((id) => id !== undefined)]));
  }

  /** Write the names, those of the latest journey first, wherever there's room for the camera to come. */
  name(camera = this.camera) {
    if (!camera || !this.size?.W) return;
    const { W, H } = this.size;
    const small = W < 600;
    const [plain, large] = small ? [13, 17] : [13.5, 18];
    const words = this.wordsAt();
    const spot = (id) => this.pixel(this.spots.get(id), camera);
    const taken = [...this.towns.keys()].map((id) => { const [x, y] = spot(id); return { l: x - 6, r: x + 6, t: y - 6, b: y + 6 }; });
    const along = [...this.lanes.values()].filter((lane) => this.here.includes(lane.from) && this.here.includes(lane.to))
      .flatMap((lane) => { const c = this.curve(lane, camera); return Array.from({ length: STEPS - 1 }, (_, i) => between(c, (i + 1) / STEPS)); });
    const { language } = this.tree.rules;
    const order = [...this.towns].sort(([a], [b]) => (b === this.chosen) - (a === this.chosen)
      || this.here.includes(b) - this.here.includes(a) || (words.get(b)?.length ?? 0) - (words.get(a)?.length ?? 0));

    for (const [id, town] of order) {
      const here = this.here.includes(id);
      const write = (withWords) => {
        town.label.replaceChildren();
        const lines = [];
        const title = make('text', { class: `town-name${here ? '' : ' past'}`, 'font-size': plain }, town.label);
        title.textContent = this.names.get(id);
        lines.push([title, plain * 1.2]);
        if (withWords) {
          const line = make('text', { class: 'town-words', 'font-size': large }, town.label);
          words.get(id).forEach((n, i) => {
            const node = this.tree.nodes[n];
            if (i) make('tspan', { class: 'dot-between' }, line).textContent = ' · ';
            make('tspan', { class: node.lang === language ? 'own' : 'foreign', style: `--tint: ${tint(this.tree, n)}` }, line).textContent = this.face(n);
          });
          lines.push([line, large * 1.2]);
        }
        const w = Math.max(...lines.map(([el]) => el.getComputedTextLength()));
        const h = lines.reduce((sum, [, tall]) => sum + tall, 0);
        const [x, y] = spot(id);
        const gap = 9;
        const places = [
          [gap, -h / 2, 0], [-gap - w, -h / 2, 1], [-w / 2, -gap - h, 0.5], [-w / 2, gap, 0.5],
          [gap - 2, -h - 1, 0], [gap - 2, 1, 0], [-gap - w + 2, -h - 1, 1], [-gap - w + 2, 1, 1],
        ].map(([dx, dy, side]) => {
          const box = { l: x + dx, r: x + dx + w, t: y + dy, b: y + dy + h };
          const over = taken.some((o) => o.l < box.r && o.r > box.l && o.t < box.b && o.b > box.t);
          const out = box.l < SOFT || box.r > W - SOFT || box.t < SOFT * 0.6 || box.b > H - SOFT;
          const crossed = along.filter(([px, py]) => px > box.l - 3 && px < box.r + 3 && py > box.t && py < box.b).length;
          return { dx, dy, side, box, cost: over || out ? Infinity : crossed };
        });
        const best = places.reduce((a, b) => (b.cost < a.cost ? b : a));
        if (best.cost === Infinity) return false;
        taken.push(best.box);
        town.offset = [best.dx, best.dy];
        let y0 = 0;
        for (const [el, tall] of lines) {
          el.setAttribute('x', (w - el.getComputedTextLength()) * best.side);
          el.setAttribute('y', y0 + tall * 0.78);
          y0 += tall;
        }
        return true;
      };
      town.offset = null;
      if (!(words.has(id) && write(true)) && !write(false)) town.label.replaceChildren();
    }
  }

  nearest(clientX, clientY) {
    const { left, top } = this.svg.getBoundingClientRect();
    const far = (id) => { const [x, y] = this.pixel(this.spots.get(id)); return Math.hypot(x - clientX + left, y - clientY + top); };
    const [best] = [...this.towns.keys()].sort((a, b) => far(a) - far(b));
    return best && far(best) <= REACH ? best : null;
  }
}
