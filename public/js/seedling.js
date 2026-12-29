// A stubborn seedling, with the player's leaves on it, in the space under the three words: a cut through the ground, so that its roots
// can be seen in there. For every answer a gardener's glove comes down, takes it by the leaves and pulls, and until something gives nobody
// can tell what it will be. For a right one another side root whips out of the ground, while the main root stays in it and stretches like
// rubber, and with the last one that comes out too, and a bud shows itself. It opens for the word of the bonus. For a wrong one a leaf comes off in the glove.
// After Codex's drawing (drafts/guess-ideas/animation-round.html). The parts are made once, and only moved after that. When nothing
// happens nothing is drawn. How the round stands can always be seen on the little twig beside the word: see gauge.js.

import { clamp, make, mix } from './view.js';
import { Leaves, calm } from './leaves.js';

const [MIDDLE, GROUND] = [134, 44]; // where the hole is, in units of the drawing
const [HIGH, WIDE] = [112, 170]; // how much of the drawing is to be seen at least
const LARGEST = 2.4; // pixels for each unit
const HEIGHT = [43, 29, 22, 15, 9, 0]; // of the seedling after each fifth of the way. In the end it stands on the tip of its root
const LONG = 46; // the main root, when nothing pulls it
const YANK = 23; // how far above its new place it's pulled before it snaps back
const HANG = [0.34, 0.5]; // seconds until it does, and the last time
const POP = [0.13, 0.1]; // and until the new root is out
const LAST = HEIGHT.length - 1;
const TUG = 1.75; // seconds of pulling, before something gives
const HELD = 0.3; // how long the glove has a leaf that came off
const TALL = 41; // how high the bud stands above the ground
const UNFOLDS = 0.95; // seconds until every petal of the blossom is there
const PETALS = [[9, 7.6, 4.3, 7.4], [7, 4.3, 3, 4.8]]; // the outer ones and the inner ones: how many, how far out, and half of how wide and long
const FRAME = 14; // ms: no more than some sixty drawings a second

const ROOTS = [ // the side roots, each with a bend of its own (in shares of how far it reaches and droops), and where it forks
  { side: -1, down: 7, reach: 55, droop: 17, bend: [[0.3, -0.15], [0.56, 1.25], [1, 0.62]], fork: [6, 15, 7] },
  { side: 1, down: 11, reach: 51, droop: 21, bend: [[0.36, -0.3], [0.62, 0.2], [1, 1]], fork: [7, 14, -5] },
  { side: -1, down: 21, reach: 35, droop: 18, bend: [[0.45, -0.05], [0.72, 0.35], [1, 1.05]], fork: [5, 10, 8] },
  { side: 1, down: 25, reach: 36, droop: 13, bend: [[0.26, 0.25], [0.55, 1.3], [1, 0.8]], fork: [7, 9, -5] },
];
const GRAVITY = 420; // units for each second, for the earth that flies
const SOIL = [[-44, 20, 7, 4], [-20, 40, 4, 3], [26, 60, 8, 4.5], [70, 24, 5, 3], [92, 50, 9, 5], [168, 58, 6, 3.6], [196, 22, 8, 4.6], [214, 47, 4, 2.6], [250, 32, 9, 5], [292, 54, 6, 3.4], [118, 74, 7, 3.6], [152, 88, 9, 4.4], [60, 86, 6, 3.2], [228, 80, 7, 4]]; // the stones in the ground: where, how deep, and how large
const LETTERS = [['α', 40, 42, -14], ['ש', 232, 62, 11], ['ᚱ', 84, 76, 9], ['ω', 188, 78, -8], ['א', 6, 70, 16], ['þ', 262, 88, -12]]; // and old letters, where words come from
const SPARK = 'M0-6Q2-1 6 0Q2 1 0 6Q-2 1-6 0Q-2-1 0-6Z';

const { sin, cos, abs, PI } = Math;
const share = (x) => clamp(x, 0, 1);
const ease = (x) => share(x) ** 2 * (3 - 2 * share(x));
const pulse = (x) => sin(PI * share(x));
const burst = (x) => 1 - (1 - share(x)) ** 3; // fast, and then slower
const snap = (t, swing, calms) => (t > 0 ? 1 - cos(t * swing) * Math.exp(-t * calms) : 0); // like a rubber band that's let go: from 0 past 1, and back to it
const f = (v) => v.toFixed(2);
const path = (parent, name, d) => make('path', { class: name, d }, parent);
const many = (n, one) => Array.from({ length: n }, (_, i) => one(i));

/** Put a part in its place. One that can't be seen isn't drawn at all. */
function put(g, x, y, turn = 0, size = 1, seen = 1) {
  const hidden = seen < 0.01 || size < 0.01;
  g.style.display = hidden ? 'none' : '';
  if (hidden) return;
  g.setAttribute('transform', `translate(${f(x)} ${f(y)}) rotate(${f(turn)}) scale(${size.toFixed(3)})`);
  g.setAttribute('opacity', f(share(seen)));
}

/** A side root as it lies in the ground, before it's pulled out: its bends in units of the drawing. */
const buried = ({ side, down, reach, droop, bend }) => bend.map(([along, part]) => [MIDDLE + side * reach * along * 0.92, Math.max(GROUND + 5, HEIGHT[0] + down + part * droop * 0.7 + along * 7)]);

export class Seedling extends Leaves {
  constructor(svg) {
    super(svg);
    this.world = make('g', {}, svg);
    const { world } = this;
    this.rays = path(make('g', {}, world), 'rays', many(14, (i) => { const [a, b] = [(i / 14) * 2 * PI, ((i + 0.42) / 14) * 2 * PI]; return `M0 0L${f(230 * cos(a))} ${f(230 * sin(a))}L${f(230 * cos(b))} ${f(230 * sin(b))}Z`; }).join(''));
    this.puffs = many(7, () => make('circle', { class: 'puff', r: 10 }, world));
    this.soil = path(world, 'soil', '');
    path(world, 'deep', 'M-300 82Q-240 74-180 80T-60 78T60 83T180 77T300 82T420 78T570 81V400H-300Z');
    path(world, 'deeper', 'M-300 118Q-220 110-140 117T20 113T180 119T340 112T570 116V400H-300Z');
    for (const [x, deep, rx, ry] of SOIL) make('ellipse', { class: 'stone', cx: x, cy: GROUND + deep, rx, ry }, world);
    for (const [letter, x, deep, turn] of LETTERS) make('text', { class: 'letter', transform: `translate(${x} ${GROUND + deep}) rotate(${turn})` }, world).textContent = letter;
    path(world, 'hollow', `M134 44C137.4 58 129.4 74 136.5 89${ROOTS.map((root) => { const [b, c, d] = buried(root); return `M${MIDDLE} ${HEIGHT[0] + root.down}C${b.join(' ')} ${c.join(' ')} ${d.join(' ')}`; }).join('')}`);
    this.worm = path(world, 'worm', '');
    this.root = make('g', {}, world);
    [this.hairs, this.rim, this.flesh, this.rings, this.light] = ['hairs', 'rim', 'flesh', 'rings', 'light'].map((name) => path(this.root, name, ''));
    this.turf = path(world, 'turf', '');
    this.blades = path(world, 'grass', '');
    this.cracks = path(world, 'cracks', '');
    this.back = make('g', {}, world);
    this.stalk = path(world, 'stem', '');
    this.spots = many(5, () => {
      const stem = path(world, 'stem', '');
      const place = make('g', {}, world);
      const leaf = make('g', { class: 'leaf' }, place);
      path(leaf, 'blade', 'M0 0C-9-4-9-13 0-20C9-13 9-4 0 0Z');
      path(leaf, 'shade', 'M0 0C-9-4-9-13 0-20Q-2-8 0 0');
      path(leaf, 'vein', 'M0-1V-15M0-7l-4-4M0-10l3-3');
      return { stem, place, leaf, angle: -90, size: 20 / 19 };
    });
    this.spots[0].stem.classList.add('last');
    this.crown = make('ellipse', { class: 'crown', rx: 5.4, ry: 3 }, world);
    this.blossom();
    this.front = make('g', {}, world);
    this.glove();
    this.ripples = many(2, () => make('ellipse', { class: 'ripple', rx: 10, ry: 3 }, world));
    this.crumbs = many(26, (i) => path(world, i % 3 ? 'crumb' : 'crumb dark', 'M-2.9-1.2L1-2.5 3.2 0 1.8 2.1-2.4 1.5Z'));
    this.confetti = many(16, (i) => path(world, `confetti c${i % 3}`, i % 2 ? 'M0-3.4Q3 0 0 3.4Q-3 0 0-3.4Z' : 'M-2-2.4H2V2.4H-2Z'));
    this.glints = many(9, () => path(world, 'glint', SPARK));
    this.whisk = path(world, 'whisk', 'M-15-5l-9 0m13 4l-13 5m15-1l-6 7');
    Object.assign(this, { stage: 0, count: 5, won: false, act: null, wide: 0, high: 0 });
    this.begin();
  }

  /** It stands in the middle of its picture, and isn't turned around in Hebrew. */
  get mirror() { return false; }

  /** The palm goes behind the leaves, and the fingers fold over them. */
  glove() {
    path(this.back, 'hide', 'M-15-22L-19-8Q-23 5-10 8H13Q23 4 18-10L15-22Z');
    path(this.back, 'cloth', 'M-14-20L-17-12Q0-7 16-13L14-20Z');
    path(this.back, 'sleeve', 'M-14-38H15L14-23H-13Z');
    path(this.back, 'cuff', 'M-18-30Q0-28 18-30L16-20Q0-18-16-20Z');
    path(this.back, 'knit', many(8, (i) => `M${f(-13 + i * 3.7)}-28v6`).join(''));
    this.fingers = many(4, () => {
      const finger = make('g', {}, this.front);
      path(finger, 'hide', 'M-4-7Q0-11 4-7V7Q0 12-4 7Z');
      path(finger, 'pad', 'M-3 3Q0 1 3 3V6Q0 10-3 6Z');
      return finger;
    });
    this.thumb = make('g', {}, this.front);
    path(this.thumb, 'hide', 'M-1-6Q7-6 6 2Q4 10-8 12Q-16 12-16 6Q-17 2-9 2L-5-2Z');
    path(this.thumb, 'gleam', 'M-11 6l4-2');
  }

  /** The bud, and what's in it: two rings of petals, in front of the leaves. */
  blossom() {
    this.flower = make('g', {}, this.world);
    this.bud = make('g', {}, this.flower);
    path(this.bud, 'petal', 'M0 5C-6.5 3-6-5 0-11C6-5 6.5 3 0 5Z');
    path(this.bud, 'fold', 'M0-10Q-3.4-3-.6 4M0-10Q3-5 2.4 1');
    path(this.bud, 'sepal', 'M0 6.4C-7.5 5-7-1-4.8-4.4Q-3.4 0 0 1.4Q3.4 0 4.8-4.4C7-1 7.5 5 0 6.4Z');
    this.petals = PETALS.flatMap(([n, out, rx, ry], ring) => many(n, (i) => {
      const petal = make('g', {}, this.flower);
      make('ellipse', { class: ring ? 'petal inner' : 'petal', cy: -out, rx, ry }, petal);
      if (!ring) path(petal, 'fold', `M0-5V${f(-out - 2)}`);
      return { petal, turn: ((i + ring / 2) * 360) / n, wait: (ring ? 0.3 : 0) + (i / n) * 0.35 };
    }));
    this.heart = make('g', {}, this.flower);
    make('circle', { class: 'heart', r: 3.6 }, this.heart);
    path(this.heart, 'pollen', many(6, (i) => `M${f(2.1 * cos(i * PI / 3))} ${f(2.1 * sin(i * PI / 3))}h.01`).join(''));
  }

  lay() {
    const [wide, high] = [this.svg.clientWidth, this.svg.clientHeight];
    if (!wide || !high) return;
    Object.assign(this, { wide, high, k: Math.min(LARGEST, high / HIGH, wide / WIDE) });
    this.svg.setAttribute('viewBox', `0 0 ${wide} ${high}`);
    this.draw();
  }

  /** Where a spark sets out for the little twig, on the page: where the new root has come out. */
  spot() {
    const { left, top } = this.svg.getBoundingClientRect();
    return { x: left + this.wide / 2, y: top + (GROUND - 12 - this.top) * this.k };
  }

  // ---- What happens ----

  /** An answer is in: the glove takes hold and pulls, the same way whatever the answer. Resolves when something is about to give: then comes set(), slip() or spare(), at once. */
  tug() {
    if (calm.matches) return Promise.resolve();
    return new Promise((loose) => { this.start({ kind: 'tug', loose, due: TUG, lasts: TUG + 0.5 }); });
  }

  /** What the tug has come to. It goes on from where the glove is now. */
  give(kind, lasts, more = {}) {
    const free = this.age();
    this.act = { since: this.act.since, kind, free, lasts: free + lasts, ...more };
    return free;
  }

  /** It was wrong, and a leaf comes off. Resolves when the glove lets go of it, which leaves `left` of them. */
  slip(left) {
    if (this.act?.kind !== 'tug') return Promise.resolve();
    return new Promise((loose) => { this.give('slip', 1.3, { left, loose, due: this.age() + HELD }); });
  }

  /** The bonus was right, with the root out already: the glove lets go, every leaf is still there, and then it dances, and the bud opens. */
  spare() {
    this.won = true;
    if (this.act?.kind === 'tug') this.give('spare', 0.9);
    else this.draw();
  }

  show({ leaves, gems, places, won, fresh, hurt }) {
    this.count = leaves;
    this.won = won;
    const stage = Math.min(LAST, Math.round((gems.length / places) * LAST)); // some rounds have fewer questions
    if (fresh && !calm.matches) {
      if (this.act?.kind === 'tug') this.give('pull', stage === LAST ? 3.2 : 1.9, { from: this.stage, to: stage });
    } else if (hurt && !calm.matches) {
      if (!this.act) this.start({ kind: 'recoil', lasts: 0.65 }); // it was cut off
    } else if (stage !== this.stage || !fresh) this.start(null);
    this.stage = stage;
    this.draw();
  }

  /** Only one thing happens at a time. A leaf that the glove still has comes loose right away. */
  start(act) {
    const { act: was } = this;
    this.act = act && { ...act, since: performance.now() };
    was?.loose?.();
    if (!act || this.running) return;
    this.running = true;
    let last = 0;
    const frame = (now) => {
      if (this.act && now - last >= FRAME) {
        last = now;
        const { act: is } = this;
        const age = this.age();
        if (is.loose && age >= is.due) {
          is.loose();
          is.loose = null;
        }
        if (age >= is.lasts) this.act = is.kind === 'spare' ? { kind: 'cheer', lasts: 2.6, since: now } : null;
        this.draw();
      }
      this.running = Boolean(this.act);
      if (this.running) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  age() { return Math.max(0, (performance.now() - this.act.since) / 1000); }

  destroy() {
    this.start(null);
    super.destroy();
  }

  // ---- The drawing ----

  /**
   * The roots, from the crown down: the main one, `long` now, and the side roots that are out. Those from `from` to `to` are coming
   * out, and `free` is for how many seconds they have been: until then they stretch
   * between the plant and the ground, and so do all that come after them. The crown is at `x, y`, and the `ground` is that far below it.
   */
  grow(x, y, long, ground, from, to, free, flap) {
    const thin = (LONG / Math.max(long, 20)) ** 0.6;
    const [flesh, light, hairs] = [[], [], []];
    const ribbon = ([[ax, ay], [bx, by], [cx, cy], [dx, dy]], width, neck = 1) => { // a curve that gets thinner
      const spine = many(13, (i) => {
        const [t, u] = [i / 12, 1 - i / 12];
        const [px, py] = [3 * u * u * (bx - ax) + 6 * u * t * (cx - bx) + 3 * t * t * (dx - cx), 3 * u * u * (by - ay) + 6 * u * t * (cy - by) + 3 * t * t * (dy - cy)];
        const size = Math.hypot(px, py) || 1;
        return { x: u ** 3 * ax + 3 * u * u * t * bx + 3 * u * t * t * cx + t ** 3 * dx, y: u ** 3 * ay + 3 * u * u * t * by + 3 * u * t * t * cy + t ** 3 * dy, nx: -py / size, ny: px / size, w: width * u ** 0.75 * Math.min(1, neck + t * 2.4) + 0.35 };
      });
      const edge = (k, some = spine) => some.map((o) => `${f(o.x + o.nx * o.w * k)} ${f(o.y + o.ny * o.w * k)}`);
      flesh.push(`M${[...edge(1), ...edge(-1).reverse()].join('L')}Z`);
      return { spine, edge };
    };
    const main = ribbon([[0, -1], [3.4, long * 0.33], [-4.6, long * 0.66], [2.5, long]], 5.4 * thin, 0.5);
    light.push(`M${main.edge(0.42, main.spine.slice(1, 8)).join('L')}`);
    const rings = [2, 4, 6].map((i, k) => { const { x, y, w } = main.spine[i]; return `M${f(x + (k % 2 ? -w : w))} ${f(y)}q${f((k % 2 ? 1 : -1) * w * 0.5)} 1.2 ${f((k % 2 ? 1 : -1) * w)} .4`; });
    ROOTS.forEach((root, i) => {
      const { side, down, reach, droop, bend, fork: [knot, out, dip] } = root;
      const stuck = i >= to; // it's in there still
      const fresh = !stuck && i >= from;
      const top = (down * long) / LONG;
      const start = [side * 1.5 * thin, top];
      const loose = stuck ? 0 : fresh ? snap(free, 15, 5) : 1; // it whips past its place, and back
      const whip = fresh ? 17 * pulse(free / 0.42) : 0;
      const low = ground - 1.5 - top;
      const rest = bend.map(([along, part], n) => [side * reach * along, top + Math.min(part * Math.min(droop, low), low) + ((flap * 9 - whip) * (n + 1)) / 3]);
      const tight = buried(root).map(([bx, by], n) => [bx - x, n ? by - y : Math.max(mix(top, by - y, 0.6), Math.min(top, by - y))]);
      const at = rest.map((point, n) => point.map((v, axis) => mix(tight[n][axis], v, loose)));
      const { spine, edge } = ribbon([start, ...at], fresh ? mix(2.5, 3, share(loose)) : stuck ? 2.7 : 3);
      light.push(`M${edge(side * -0.35, spine.slice(2, 8)).join('L')}`);
      const grown = stuck ? 1 : share(loose * 2 - 1);
      if (!grown) return;
      const { x: kx, y: ky } = spine[knot];
      const [ex, ey] = [kx + side * out * grown, stuck ? Math.max(ground + 3, ky + dip) : Math.min(ground - 1, ky + dip * grown)];
      ribbon([[kx, ky], [mix(kx, ex, 0.35), ky + dip * 0.1], [mix(kx, ex, 0.7), mix(ky, ey, 0.9)], [ex, ey]], 1.5);
      const { x: hx, y: hy } = spine[10];
      hairs.push(`M${f(hx)} ${f(hy)}q${f(side * 3)} ${f(dip > 0 ? -1 : 1)} ${f(side * 5)} ${f(dip > 0 ? -4 : 3)}`);
    });
    const all = flesh.join('');
    this.rim.setAttribute('d', all);
    this.flesh.setAttribute('d', all);
    this.light.setAttribute('d', light.join(''));
    this.rings.setAttribute('d', rings.join(''));
    this.hairs.setAttribute('d', hairs.join('') || 'M0 0');
  }

  draw() {
    const { act } = this;
    const kind = act?.kind;
    if (!this.k) return;
    const t = act ? this.age() : 0;
    const age = kind === 'recoil' || kind === 'cheer' ? t : act?.free === undefined ? -1 : t - act.free; // since it gave
    const [right, lost, spared] = [kind === 'pull', kind === 'slip', kind === 'spare'];
    const held = lost ? act.left : -1; // the leaf that comes off
    const from = right ? act.from : this.stage;
    const to = right ? act.to : this.stage;
    const finish = right && to === LAST;

    // The glove: how far it's down, how tight it is, and how hard it pulls, twice
    let [reach, pinch, first, second] = [0, 0, 0, 0];
    if (kind === 'tug' || right || lost || spared) {
      reach = ease(t / 0.28);
      pinch = ease((t - 0.22) / 0.25);
      first = 0.8 * pulse((t - 0.39) / 0.37);
      second = ease((t - 0.77) / 0.22) * (0.84 + 0.16 * cos((t - 0.99) * 8)) * (1 - ease(age / 0.13));
    }
    const strain = first + second;
    const wiggle = strain * sin(t * 27);
    const pull = lost ? ease(age / 0.15) : 0;
    const hang = HANG[Number(finish)];
    const grip = pinch * (1 - ease((age - (lost ? HELD : right ? hang - 0.07 : 0.34)) / (right ? 0.1 : 0.2)));
    const bunch = grip * (1 - pull);
    const exit = ease((age - (lost ? HELD + 0.1 : right ? hang + 0.08 : 0.45)) / 0.32);

    // It shoots up in the glove, hangs there with its roots dangling, slips out, and bounces to where it stays.
    const up = right ? burst(age / 0.2) : 0;
    const down = right ? snap(age - hang, 13, 5.5) : 0;
    const high = mix(HEIGHT[from], HEIGHT[to] - YANK, up);
    const hop = kind === 'cheer' ? 13 * abs(sin(t * 6.2)) * (1 - share(t / 1.5)) : spared ? 9 * pulse((age - 0.1) / 0.5) : 0;
    const lean = kind === 'cheer' ? 8 * sin(t * 9) * (1 - share(t / 1.5)) : 0;
    const x = MIDDLE + 3 * (second - first) + wiggle;
    const stands = Math.min(HEIGHT[0], mix(high, HEIGHT[to], down)) - strain * 5;
    const y = stands - hop;

    // The tip of the main root holds on in the ground, however high the rest is, until the last pull.
    const anchored = mix(HEIGHT[from], HEIGHT[to], share(down)) + LONG - stands;
    const long = finish ? mix(HEIGHT[from] + LONG - stands, LONG, snap(age - POP[1], 17, 6)) : anchored;
    const flap = right && age > hang ? snap(age - hang, 15, 4.5) - 1 : 0; // what hangs loose is blown up as the plant drops, and then it flaps
    put(this.root, x, y, lean);
    this.grow(x, y, long, GROUND - y, from, to, right ? age - POP[Number(finish)] : -1, flap);

    const kick = right ? 4 * sin(age * 21) * (1 - share(age / 0.75)) ** 2 - (finish ? 0 : 4 * pulse(age / (hang + 0.12))) : 0; // the ground clings to it, and shakes after it
    const [near, top] = [f(43 - 9 * strain + kick), f(GROUND - 7 * strain + kick)];
    if (this.bulge !== top) {
      this.bulge = top;
      const surface = `M-300 45Q-210 41-120 44T39 44H104Q119 ${near} 134 ${top}Q149 ${near} 164 44H230Q300 42 390 45T570 44`;
      this.soil.setAttribute('d', `${surface}V400H-300Z`);
      this.turf.setAttribute('d', surface);
    }
    const apart = 0.35 + strain; // the ground gives way around it, a little more with every pull
    this.cracks.setAttribute('d', [[-1, 14, 3], [1, 15, 4], [-1, 9, 9], [1, 10, 10]].map(([side, far, deep]) => `M${134 + side * 8} ${45 + deep * 0.5}l${f(side * far * apart)} ${f(deep * 0.2)}l${f(side * far * apart * 0.7)} ${f(deep * apart)}`).join(''));
    this.cracks.setAttribute('opacity', f(share(strain)));

    const wrist = x + 42 * pull;
    const hold = (right ? high - strain * 5 : y) - 13 - 8 * strain - 20 * pull;
    const tilt = -9 * first + 8 * second + 16 * pull;
    for (const g of [this.back, this.front]) put(g, wrist, hold - 45 * (1 - reach) - 37 * exit, tilt, 1, reach * (1 - exit));
    if (reach && exit < 1) {
      const open = 1 - grip;
      this.fingers.forEach((finger, i) => {
        const d = i - 1.5;
        put(finger, d * (8.4 + open * 4), 1 + 1.3 * abs(d), -d * 18 * open);
      });
      put(this.thumb, 16 + open * 7, -2, -open * 66);
    }

    // The leaves stand in a fan, which closes in the glove, and closes up where one is gone.
    const n = lost ? act.left + 1 - pull : this.count + (kind === 'recoil' ? 1 - ease(t / 0.3) : 0);
    this.spots.forEach((spot, i) => {
      const { stem, place, leaf } = spot;
      const gone = leaf.classList.contains('gone');
      stem.style.display = gone ? 'none' : '';
      if (gone) return;
      if (lost && i === held) {
        const [sx, sy, turn, long] = [wrist + 7 * pull, hold + 4 * pull, mix(26, 118, pull), mix(8, 18, pull)];
        const [dx, dy] = [sin((turn * PI) / 180) * long, -cos((turn * PI) / 180) * long];
        stem.setAttribute('d', `M${f(sx)} ${f(sy)}l${f(dx)} ${f(dy)}`);
        put(place, sx + dx, sy + dy, turn);
        spot.angle = turn - 90;
        return;
      }
      const d = i - (n - 1) / 2;
      const since = age - i * 0.047;
      const sway = act && since > 0 ? sin(since * (lost ? 20 : 14)) * (1 - share(since / 0.61)) * (lost || kind === 'recoil' ? 30 : right ? 0 : 14) : 0;
      const [lx, ly] = [d * 16 * (1 - 0.77 * bunch) * (1 + 0.3 * flap) + lean * 0.3, -12 + 2 * abs(d) + 5 * flap - bunch * (9 + strain * 7)];
      const turn = d * 29 * (1 - 0.46 * bunch) * (1 + 0.55 * flap) + wiggle * 2 + sway + lean;
      stem.setAttribute('d', `M${f(x)} ${f(y)}q${f(lx * 0.38 + sway * 0.11)} ${f(ly * 0.76)} ${f(lx)} ${f(ly)}`);
      put(place, x + lx, y + ly, turn);
      spot.angle = turn - 90;
    });
    this.crown.setAttribute('cx', f(x));
    this.crown.setAttribute('cy', f(y));

    // Earth flies, and what came out glints.
    const rip = burst(age / 0.55);
    const { side, reach: span } = ROOTS[Math.min(to, ROOTS.length) - 1] ?? ROOTS[0];
    const hole = finish ? x : x + side * span * 0.45; // where it came out
    this.ripples.forEach((ring, i) => { const s = burst((age - i * 0.12) / 0.6); put(ring, hole, GROUND, 0, 0.9 + (finish ? 9 : 6) * s, right && s ? 0.95 * (1 - s) : 0); });
    this.crumbs.forEach((crumb, i) => {
      const time = age - POP[Number(finish)] - (i % 5) * 0.018;
      const flies = right && time > 0;
      const [across, flung] = [((i * 37) % 26) / 26 - 0.5, 95 + ((i * 53) % 17) * (finish ? 8 : 5.5)];
      const fallen = (2 * flung) / GRAVITY;
      const there = Math.min(time, fallen);
      put(crumb, (i % 2 ? hole : x) + across * 190 * there * (finish ? 1.3 : 1), GROUND - flung * there + (GRAVITY / 2) * there * there, i * 89 + there * 400, 0.75 + (i % 4) * 0.22, flies ? 1 - share((time - fallen - 0.25) / 0.4) : 0);
    });
    this.puffs.forEach((puff, i) => {
      const s = share((age - 0.05 - i * 0.02) / (0.85 + (i % 3) * 0.15));
      const d = i - 3;
      put(puff, (i % 2 ? hole : x) + d * (5 + 13 * burst(s)), GROUND - 3 - 12 * burst(s) * (1 - abs(d) / 5), 0, 0.35 + (finish ? 1.7 : 1.2) * burst(s), right && s > 0 ? 0.55 * (1 - s) : 0);
    });
    const party = finish ? age - 0.35 : kind === 'cheer' ? t : -1;
    const glory = party > 0 ? ease(party / 0.4) * (1 - ease((party - 1.5) / 1)) : right ? 0.6 * pulse(age / 0.9) : 0;
    put(this.rays.parentNode, x, y - 16, age * 24 + (party > 0 ? party * 6 : 0), 1, glory);
    const [glint, ...glints] = this.glints;
    const shimmer = right ? pulse((age - 0.12) / 0.6) : 0;
    put(glint, hole, finish ? 22 : Math.min(34, y + 14), age * 60, shimmer * 2.1, shimmer);
    glints.forEach((one, i) => { const s = pulse((party - i * 0.11) / 0.9); put(one, x + 58 * cos(i * 0.81 + 3.2), y - 18 + 34 * sin(i * 2.3), party * 40, s * 1.25, s); });
    this.confetti.forEach((petal, i) => {
      const time = party - 0.1 - (i % 4) * 0.05;
      const [vx, vy] = [(((i * 29) % 16) / 15 - 0.5) * 150, 90 + ((i * 41) % 13) * 6];
      const slow = 1 - Math.exp(-time * 1.9);
      put(petal, x + vx * slow + 5 * sin(time * 6 + i), y - 16 - vy * slow * 0.55 + 24 * time * time, i * 47 + time * 190, 1.1, time > 0 ? 1 - share((time - 1.3) / 0.7) : 0);
    });
    // The bud comes up when the root is out, and hides in the glove. It bursts open when the word of the bonus is right.
    const grown = this.stage < LAST ? 0 : Math.max(0, finish ? snap(age - 0.85, 11, 5) : 1);
    const opened = !this.won || spared || kind === 'tug' ? 0 : kind === 'cheer' ? t - 0.1 : finish ? age - 1.5 : UNFOLDS * 2; // for how many seconds
    const tall = TALL * Math.min(1.08, grown) * (1 - 0.62 * bunch) + 5 * flap;
    const nod = lean * 0.5 + (bunch ? 0 : 3 * sin(age * 7) * (1 - share(age / 1.2)) * Number(age > 0));
    const [hx, hy] = [x + nod * 0.5 + wiggle * 0.5, y - tall];
    this.stalk.setAttribute('d', grown ? `M${f(x)} ${f(y)}Q${f(x - 3)} ${f(y - tall * 0.5)} ${f(hx)} ${f(hy + 4)}` : 'M0 0');
    const bursting = pulse(opened / 0.34);
    put(this.flower, hx, hy, nod * 1.5 + wiggle * 2, grown * (1 - 0.6 * bunch) * (1 + 0.22 * bursting));
    put(this.bud, 0, 0, 0, 1, 1 - share(opened / 0.16));
    for (const { petal, turn, wait } of this.petals) {
      const size = Math.max(0, snap(opened - wait, 13, 6.5));
      put(petal, 0, 0, turn - 70 * (1 - share(size)), size);
    }
    put(this.heart, 0, 0, 0, Math.max(0, snap(opened - 0.05, 12, 6)));
    put(this.whisk, wrist - 15, hold + 1, -12, 1, lost ? pulse(age / 0.32) : 0);

    // A worm lives there. It minds the pulling, and dives when something gives.
    const dive = right || lost ? pulse(age / 1.5) : 0;
    const wave = (i) => sin(i * 1.5 + t * 16 * (0.25 + strain)) * (1.6 + 2.4 * strain);
    this.worm.setAttribute('d', `M${many(9, (i) => `${f(206 + i * 3.1 + 12 * dive)} ${f(66 + 9 * dive + wave(i))}`).join('L')}`);

    // The camera: it goes up with the plant, comes closer while the glove pulls, and is shaken when something gives.
    const tense = kind === 'tug' || act?.free !== undefined ? ease((t - 0.3) / 1.3) * (1 - ease(age / 0.22)) : 0;
    const closer = 1 + 0.13 * tense + (right ? 0.05 * pulse(age / 0.45) : 0);
    const { k, wide } = this;
    const risen = right ? mix(HEIGHT[from], HEIGHT[to], ease(age / 0.55)) : HEIGHT[this.stage];
    const spare = this.high / k - HIGH;
    this.top = mix(-20, -64, (HEIGHT[0] - risen) / HEIGHT[0]) - spare * 0.4;
    const force = right ? (finish ? 7 : 4.5) : lost ? 2.5 : 0;
    const shake = force * sin(age * 62) * (1 - share(age / 0.5)) ** 2 + tense * 0.7 * sin(t * 47);
    const focus = GROUND - 14;
    this.world.setAttribute('transform', `translate(${f(wide / 2 + shake)} ${f((focus - this.top) * k + shake * 0.6)}) scale(${(k * closer).toFixed(4)}) translate(${-MIDDLE} ${-focus})`);
    const wind = 2.4 * strain * sin(t * 20);
    const blades = many(9, (i) => [-26, 14, 48, 82, 176, 204, 238, 270, 306][i]).map((gx) => `M${gx} 45l${f(-3 + wind)}-6M${gx + 2} 45l${f(wind)}-9M${gx + 4} 45l${f(3.5 + wind)}-6`).join('');
    if (blades !== this.grown) this.blades.setAttribute('d', this.grown = blades);
  }
}
