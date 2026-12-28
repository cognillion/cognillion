// A stubborn seedling, with the player's leaves on it. For every answer a gardener's glove comes down, takes it by the leaves and pulls,
// and until something gives nobody can tell what it will be. For a right one more of the root comes out of the ground, and with the last
// it's free. For a wrong one a leaf comes off in the glove.
// After Codex's drawing (drafts/guess-ideas/animation-round.html). The parts are made once, and only moved after that.

import { clamp, make, mix } from './view.js';
import { Leaves, calm } from './leaves.js';

const [WIDE, HIGH, TALL, MIDDLE, GROUND] = [270, 50, 98, 134, 44]; // the drawing, how high it gets, and where the hole is
const HEIGHT = [43, 23, 16, 10, 5, 0]; // of the seedling after each fifth of the way. In the end it stands on the tips of its roots
const PEAK = [-8, -23]; // how high it's yanked before it snaps back, and how high the last time
const HANG = [0.34, 0.5]; // seconds until it does
const LAST = HEIGHT.length - 1;
const TUG = 1.75; // seconds of pulling, before something gives
const HELD = 0.3; // how long the glove has a leaf that came off
const FRAME = 14; // ms: no more than some sixty drawings a second

const ROOTS = [ // each with its twigs, and a mark on it
  ['M0 0C-3 8 7 14 1 26S2 37 1 44', 'M1 32Q-6 32-10 38M2 31q7 3 9 9', [0, 6]],
  ['M0 8C-8 10-17 9-26 16S-43 22-54 21', 'M-27 16q-6-7-13-7M-40 21q-8 7-16 6', [-13, 11]],
  ['M2 15C12 13 29 10 36 14S50 23 59 20', 'M29 12q5-7 12-6M43 16q9-3 17 0', [13, 15]],
  ['M0 23C-11 21-20 24-27 31S-48 34-56 39', 'M-26 30q-3-7-10-9M-41 35q-8-2-13 0', [-14, 23]],
  ['M2 27C16 27 30 29 37 37S51 39 56 44', 'M34 34q6-5 12-4M42 39q1 7 6 9', [27, 31]],
];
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

export class Seedling extends Leaves {
  constructor(svg) {
    super(svg);
    this.all = make('g', {}, svg);
    const below = make('svg', { y: -60, width: WIDE, height: 108, viewBox: `0 -60 ${WIDE} 108`, overflow: 'hidden' }, this.all);
    this.root = make('g', {}, below);
    this.roots = ROOTS.map(([d, twigs, at]) => {
      const spread = make('g', {}, this.root);
      const parts = [['root-edge', d], ['root', d], ['root-twig', twigs]].map(([name, line]) => {
        const one = path(spread, name, line);
        one.setAttribute('pathLength', 1);
        return one;
      });
      const mark = make('g', {}, this.root);
      make('circle', { class: 'mark-edge', r: 4.3 }, mark);
      make('circle', { class: 'mark', r: 2.8 }, mark);
      return { spread, parts, mark, at };
    });
    this.soil = path(this.all, 'soil', '');
    this.turf = path(this.all, 'turf', '');
    this.back = make('g', {}, this.all);
    this.cracks = path(make('g', {}, this.all), 'cracks', 'M117 45l-4 2m38-2l5 2');
    this.spots = many(5, () => {
      const stem = path(this.all, 'stem', '');
      const place = make('g', {}, this.all);
      const leaf = make('g', { class: 'leaf' }, place);
      path(leaf, 'blade', 'M0 0C-9-4-9-13 0-20C9-13 9-4 0 0Z');
      path(leaf, 'shade', 'M0 0C-9-4-9-13 0-20Q-2-8 0 0');
      path(leaf, 'vein', 'M0-1V-15M0-7l-4-4M0-10l3-3');
      return { stem, place, leaf, angle: -90, size: 20 / 19 };
    });
    this.spots[0].stem.classList.add('last');
    this.crown = make('ellipse', { class: 'crown', rx: 5, ry: 3 }, this.all);
    this.front = make('g', {}, this.all);
    this.glove();
    this.ring = make('ellipse', { class: 'ripple', rx: 10, ry: 3.4 }, this.all);
    this.crumbs = many(15, (i) => path(this.all, i % 3 ? 'crumb' : 'crumb dark', 'M-2.9-1.2L1-2.5 3.2 0 1.8 2.1-2.4 1.5Z'));
    this.glints = many(8, () => path(this.all, 'glint', SPARK));
    this.whisk = path(this.all, 'whisk', 'M-15-5l-9 0m13 4l-13 5m15-1l-6 7');
    Object.assign(this, { stage: 0, count: 5, act: null });
    this.begin();
  }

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

  lay() {
    const [wide, high] = [this.svg.clientWidth, this.svg.clientHeight];
    if (!wide) return;
    this.svg.setAttribute('viewBox', `0 0 ${wide} ${high}`);
    const style = getComputedStyle(this.svg);
    const room = parseFloat(style.getPropertyValue('--clue')) || 112; // the button for a clue is there
    this.k = Math.max(0.2, Math.min((parseFloat(style.getPropertyValue('--tall')) || TALL) / TALL, (wide - room) / WIDE));
    this.all.setAttribute('transform', `translate(${f(wide - WIDE * this.k)} ${f(high - HIGH * this.k)}) scale(${this.k.toFixed(3)})`);
    this.draw();
  }

  // ---- What happens ----

  /** An answer is in: the glove takes hold and pulls, the same way whatever the answer. Resolves when something is about to give: then comes set(), slip() or spare(), at once. */
  tug() {
    if (calm.matches || getComputedStyle(this.svg).visibility === 'hidden') return Promise.resolve();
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
    return new Promise((loose) => { this.give('slip', 0.75, { left, loose, due: this.age() + HELD }); });
  }

  /** The bonus was right, with the root out already: the glove lets go, and every leaf is still there. */
  spare() {
    if (this.act?.kind === 'tug') this.give('spare', 1.3);
  }

  /** The bonus has been found: it dances. */
  cheer() {
    if (!calm.matches) this.start({ kind: 'cheer', lasts: 1.6 });
  }

  show({ leaves, gems, places, fresh, hurt }) {
    this.count = leaves;
    const stage = Math.min(LAST, Math.round((gems.length / places) * LAST)); // some rounds have fewer questions
    if (fresh && !calm.matches) {
      if (this.act?.kind === 'tug') this.give('pull', stage === LAST ? 2.2 : 1.7, { from: this.stage, to: stage });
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
        if (age >= is.lasts) this.act = null;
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

  draw() {
    const { act } = this;
    const kind = act?.kind;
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
    const high = mix(HEIGHT[from], PEAK[Number(finish)], up);
    const stretch = 1 + 0.2 * strain + (right ? 0.34 * pulse(age / 0.3) - 0.3 * pulse((age - hang - 0.09) / 0.24) + 0.12 * pulse((age - hang - 0.33) / 0.22) : 0);
    const hop = kind === 'cheer' ? 13 * abs(sin(t * 6.2)) * (1 - share(t / 1.5)) : spared ? 9 * pulse((age - 0.1) / 0.5) : 0;
    const lean = kind === 'cheer' ? 8 * sin(t * 9) * (1 - share(t / 1.5)) : 0;
    const x = MIDDLE + 3 * (second - first) + wiggle;
    const y = Math.min(HEIGHT[0], mix(high, HEIGHT[to], down)) - strain * 5 - hop;

    const wide = (stage) => (stage === LAST ? 1.18 : 0.6 + 0.11 * stage);
    const spread = mix(wide(from), wide(to), right ? burst(age / 0.25) : 0) * (right ? 1 - 0.38 * pulse(age / 0.32) + 0.24 * pulse((age - hang - 0.06) / 0.3) : 1); // drawn in as it shoots up, flung out as it lands
    put(this.root, x, y, lean);
    this.root.setAttribute('transform', `translate(${f(x)} ${f(y)}) rotate(${f(lean + (right ? 9 * sin(age * 15) * (1 - share(age / (hang + 0.4))) : 0))}) scale(1 ${stretch.toFixed(3)})`);
    this.roots.forEach(({ spread: g, parts, mark, at }, i) => {
      const out = i < from ? 1 : i < to && right ? burst(age / 0.24) : 0;
      g.style.display = out || !i ? '' : 'none';
      g.setAttribute('transform', `scale(${spread.toFixed(3)} 1)`);
      const drawn = i ? out : 1; // the first is always there
      [drawn, drawn, ease((out - 0.3) / 0.7)].forEach((part, n) => {
        parts[n].style.strokeDashoffset = f(1 - part);
        parts[n].style.visibility = part ? '' : 'hidden'; // its round end would still show
      });
      put(mark, spread * at[0], at[1], 0, 1, out);
    });

    const kick = right ? 4 * sin(age * 21) * (1 - share(age / 0.75)) ** 2 : 0; // the ground shakes after it
    const [near, top] = [f(43 - 8 * strain + kick), f(GROUND - 6 * strain + kick)];
    if (this.bulge !== top) {
      this.bulge = top;
      const surface = `M2 48Q16 43 39 44H109Q121 ${near} 134 ${top}Q147 ${near} 159 44H230Q254 43 268 48`;
      this.soil.setAttribute('d', `${surface}V50H2Z`);
      this.turf.setAttribute('d', surface);
    }
    put(this.cracks, 0, 0, 0, 1, strain);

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
      const sway = act && since > 0 ? sin(since * (lost ? 20 : 14)) * (1 - share(since / 0.61)) * (lost || kind === 'recoil' ? 25 : right ? 0 : 14) : 0;
      const flap = right ? -(1 - snap(age - hang, 15, 4.5)) * (age > hang ? 1 : 0) : 0; // blown up as it drops, and then they flap
      const [lx, ly] = [d * 16 * (1 - 0.77 * bunch) * (1 + 0.3 * flap) + lean * 0.3, -12 + 2 * abs(d) + 5 * flap - bunch * (9 + strain * 7)];
      const turn = d * 29 * (1 - 0.46 * bunch) * (1 + 0.55 * flap) + wiggle * 2 + sway + lean;
      stem.setAttribute('d', `M${f(x)} ${f(y)}q${f(lx * 0.38 + sway * 0.11)} ${f(ly * 0.76)} ${f(lx)} ${f(ly)}`);
      put(place, x + lx, y + ly, turn);
      spot.angle = turn - 90;
    });
    this.crown.setAttribute('cx', f(x));
    this.crown.setAttribute('cy', f(y));

    // Earth flies, and what came out glints.
    const rip = burst(age / 0.5);
    put(this.ring, x, GROUND, 0, 0.9 + 5 * rip, right ? 0.95 * (1 - rip) : 0);
    this.crumbs.forEach((crumb, i) => {
      const time = right ? share((age - i * 0.009) / (0.6 + 0.06 * (i % 4))) : 0;
      put(crumb, x + (i % 2 ? -1 : 1) * (7 + (20 + i * 3.4) * time), GROUND - (20 + (i % 5) * 9) * 4 * time * (1 - time), i * 89 + time * 150, 1.35 - time * 0.7, time < 1 ? pulse(time) : 0);
    });
    const [glint, ...glints] = this.glints;
    const shimmer = right ? pulse((age - 0.12) / 0.5) : 0;
    const [mx, my] = ROOTS[Math.max(0, to - 1)][2];
    put(glint, x + spread * mx, Math.min(42, y + my * stretch), 0, shimmer * 1.5, shimmer);
    const party = finish ? age - 0.3 : spared || kind === 'cheer' ? age : -1;
    glints.forEach((one, i) => { const s = pulse((party - i * 0.06) / 0.87); put(one, 45 + 29 * i, 5 + 8 * cos(i * 2), 0, s, s); });
    put(this.whisk, wrist - 15, hold + 1, -12, 1, lost ? pulse(age / 0.32) : 0);
  }
}
