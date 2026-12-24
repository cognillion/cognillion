// The leaves that the player has lost, on their way down across the page. Each takes about twenty seconds, and flutters as it goes:
// see flight.js. Nothing waits for them, and they are never in the way of a finger or the mouse. A leaf that pays for a clue has a
// shorter way: it sways down to the place of that clue, and turns into it.

import { LEAF } from './bough.js';
import { Flight } from './flight.js';
import { make, clamp, mix } from './view.js';

const LARGE = 2.5; // how large they get, compared to the ones by the guess box
const EASE = 0.87; // a little slower than they really would
export const LIES = -35; // how a leaf lies that has come down on its clue, in degrees
const LANDING = 2.7; // seconds it takes to get there
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const soft = (t) => { const v = clamp(t, 0, 1); return v * v * (3 - 2 * v); };

export class Fall {
  constructor(svg) {
    this.svg = svg;
    this.leaves = new Set();
    this.last = 0; // when they were moved last, or 0 if they're all at rest
    addEventListener('resize', () => { for (const one of [...this.leaves]) if (one.down) this.remove(one); });
  }

  /**
   * One breaks off at { x, y, size, tilt } on the page. The wind takes it to `to`, first up by `lift`, and it comes down at
   * `floor`. There it lies until the next round if it may `stay`, and otherwise it's gone by then. `wide` is how far it swings.
   */
  drop({ x, y, size, tilt }, { to, lift = 0, floor, stay = false, wide = 1, delay = 0 }) {
    if (calm.matches) return;
    const g = this.leaf();
    const one = { g, x, y, size, to, lift, floor, stay, wide, down: 0, age: -delay / 1000, flight: new Flight({ vx: Math.sign(to - x) * 90, vy: -80, tilt }) };
    this.leaves.add(one);
    this.place(one);
    if (!this.last) this.run();
  }

  /** One breaks off, and comes down on `mark`, the leaf in front of a clue, wherever that is by then. `done` once it's there. */
  land({ x, y, size, tilt }, mark, done) {
    if (calm.matches) { done(); return; }
    const one = { g: this.leaf(), x, y, size, tilt, mark, done, down: 0, age: 0 };
    this.leaves.add(one);
    this.approach(one);
    if (!this.last) this.run();
  }

  leaf() {
    const g = make('g', { class: 'falling' }, this.svg);
    const blade = make('g', {}, g);
    make('path', { class: 'blade', d: LEAF, transform: 'translate(-9.5 0)' }, blade);
    make('path', { class: 'vein', d: 'M-13 0.4C-6 0.6 2 0.4 8 0' }, blade);
    return g;
  }

  run() {
    this.last = performance.now();
    const frame = (now) => {
      const passed = clamp((now - this.last) / 1000, 0, 0.05); // after a pause they go on from where they were
      this.last = now;
      let moving = false;
      for (const one of [...this.leaves]) {
        if (one.down > 1) continue;
        moving = true;
        one.age += passed;
        if (one.mark) { this.approach(one); continue; }
        if (one.down) one.down += passed * 1.4;
        else if (one.age > 0) one.flight.pass(passed * EASE);
        this.place(one);
      }
      if (moving) requestAnimationFrame(frame);
      else this.last = 0;
    };
    requestAnimationFrame(frame);
  }

  /** On its way to a clue: from side to side, wider in the middle, and turning over once. */
  approach(one) {
    const { g, age, mark } = one;
    const t = clamp(age / LANDING, 0, 1);
    const to = mark.getBoundingClientRect();
    if (t === 1 || !to.width) { // it's there, or its clue is gone already
      this.remove(one);
      one.done();
      return;
    }
    const loose = soft(t * 6) * (1 - t) ** 0.8; // how freely it swings
    const swing = Math.PI * 2 * 2.25 * t;
    const x = mix(one.x, to.left + to.width / 2, soft(t)) + 58 * loose * Math.sin(swing);
    const y = mix(one.y, to.top + to.height / 2, mix(t * t, soft(t), 0.6)) - 18 * Math.sin(Math.PI * clamp(t * 4, 0, 1)) - 13 * loose * Math.cos(swing * 2);
    const rise = to.top < one.y ? 40 * Math.sin(Math.PI * t) : 0; // on a phone the clues are higher up: the wind lifts it over them, and it settles
    const tilt = mix((one.tilt * 180) / Math.PI, LIES, soft(t)) + 38 * loose * Math.cos(swing);
    const face = Math.cos(Math.PI * 2 * soft(t));
    const size = mix(one.size, to.width / 24, soft(t)) * (1 + 0.9 * Math.sin(Math.PI * t));
    const open = Math.sign(face) * (0.3 + 0.7 * Math.abs(face));
    g.setAttribute('transform', `translate(${x.toFixed(1)} ${(y - rise).toFixed(1)}) rotate(${tilt.toFixed(1)}) scale(${size.toFixed(3)} ${(size * open).toFixed(3)})`);
    g.classList.toggle('back', face < 0);
    g.style.setProperty('--gold-by', `${Math.round(100 * soft((t - 0.1) / 0.75))}%`);
  }

  place(one) {
    const { g, flight, age } = one;
    const x = mix(one.x, one.to, soft(age / 6)) + flight.x * one.wide;
    let y = one.y - one.lift * (1 - (1 - clamp(age / 1.7, 0, 1)) ** 3) + flight.y;
    if (y >= one.floor && !one.down) {
      if (!one.stay) { this.remove(one); return; }
      one.down = 0.01;
      one.flat = { tilt: flight.tilt, to: (Math.random() - 0.5) * 0.5 };
    }
    if (one.down) y = one.floor;
    const tilt = one.down ? mix(one.flat.tilt, one.flat.to, soft(one.down)) : flight.tilt;
    const face = Math.cos(flight.roll);
    const size = mix(one.size, one.size * LARGE, soft(age / 1.2));
    // It's never seen quite from the edge, and lying on the ground it's flatter.
    const open = Math.sign(face) * mix(0.34 + 0.66 * Math.abs(face), 0.5, soft(one.down)) * mix(1, 0.9, soft(age));
    g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${((tilt * 180) / Math.PI).toFixed(1)}) scale(${size.toFixed(3)} ${(size * (age > 0 ? open : 1)).toFixed(3)})`);
    g.classList.toggle('back', face < 0);
    g.style.setProperty('--gold-by', `${Math.round(100 * soft((age - 1) / 13))}%`);
    if (!one.stay) g.style.opacity = clamp((one.floor - y) / 130, 0, 1).toFixed(2);
  }

  remove(one) {
    one.g.remove();
    one.down = 2;
    this.leaves.delete(one);
  }

  /** Sweep them all up. */
  clear() {
    for (const one of [...this.leaves]) {
      one.g.classList.add('swept');
      setTimeout(() => this.remove(one), 700);
    }
  }
}
