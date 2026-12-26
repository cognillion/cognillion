// The root of the word, stuck in the ground, with the player's leaves on it to pull it by. Every answer pulls it farther out, and with
// the last one it's free.

import { LEAF } from './bough.js';
import { make, mix } from './view.js';
import { Leaves, calm } from './leaves.js';

const BODY = 'M0-2C12-5 23 3 22 16C21 31 9 38 5 50C4 55 5 59 9 63C3 62-1 57-3 50C-7 38-21 31-22 16C-23 3-12-5 0-2Z';
const FAN = [-90, -118, -62, -150, -30]; // which way the leaves point: the one in the middle is the last to go
// How far it is out of the ground after each fifth of the way: at first only its eyes, and at last all of it, tail and all.
const RISE = [18, 30, 39, 47, 54, 62];
const BLADE = 1.25; // the size of a leaf
const TALL = 92; // how high it stands when it's free, with its leaves
const f = (v) => v.toFixed(1);

export class Radish extends Leaves {
  constructor(svg) {
    super(svg, 'radish');
    const defs = make('defs', {}, svg);
    const skin = make('linearGradient', { id: 'skin', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    make('stop', { offset: 0, class: 'skin-top' }, skin);
    make('stop', { offset: 0.42, class: 'skin-end' }, skin);
    this.ground = make('rect', { x: -200, y: -200 }, make('clipPath', { id: 'ground-line' }, defs));
    const above = make('g', { 'clip-path': 'url(#ground-line)' }, svg);
    this.plant = make('g', { class: 'plant' }, above);
    this.body = make('g', {}, this.plant);
    this.spots = FAN.map((angle) => {
      const spot = make('g', { transform: `rotate(${angle})` }, this.body);
      make('path', { class: 'stub', d: 'M0 0L6 0' }, spot);
      const leaf = make('g', { class: 'leaf' }, spot);
      make('path', { class: 'stub', d: 'M0 0L10 0' }, leaf);
      make('path', { class: 'blade', d: LEAF, transform: `translate(7 0) scale(${BLADE})` }, leaf);
      return { leaf, angle, size: BLADE };
    });
    make('path', { class: 'skin', d: BODY }, this.body);
    this.face = make('g', {}, this.body);
    this.crumbs = make('g', {}, svg);
    this.soil = make('path', { class: 'soil' }, svg);
    this.state = { leaves: 5, gems: [], places: 5 };
    this.begin();
  }

  lay() {
    const [wide, high] = [this.svg.clientWidth, this.svg.clientHeight];
    if (!wide) return;
    this.svg.setAttribute('viewBox', `0 0 ${wide} ${high}`);
    for (const [name, value] of Object.entries({ width: wide + 400, height: high + 200 })) this.ground.setAttribute(name, value);
    const room = parseFloat(getComputedStyle(this.svg).getPropertyValue('--tall')) || TALL;
    Object.assign(this, { wide, high, k: room / TALL, x: wide - 40 });
    this.soil.setAttribute('d', `M${wide - 76} ${high - 1}H${wide - 4}`);
    this.stand(this.state, false);
  }

  /** Put everything where it belongs. */
  stand({ gems, places }, moving) {
    const { x, k, high } = this;
    if (!this.wide) return;
    const way = Math.min(1, gems.length / places) * (RISE.length - 1);
    const step0 = Math.min(RISE.length - 2, Math.floor(way));
    const out = mix(RISE[step0], RISE[step0 + 1], way - step0);
    this.plant.style.transition = moving ? '' : 'none';
    this.plant.style.transform = `translate(${f(x)}px, ${f(high - k * out)}px) scale(${k.toFixed(3)})`;
  }

  look({ leaves, gems, places }, hurt = false) {
    this.face.replaceChildren();
    if (hurt) make('path', { class: 'line', d: 'M-10 10l5 3l-5 3M10 10l-5 3l5 3' }, this.face);
    else for (const x of [-7.5, 7.5]) make('circle', { class: 'eye', cx: x, cy: 13, r: 2.3 }, this.face);
    const mouth = hurt ? 'M-4 22Q-2 19 0 22Q2 25 4 22' : gems.length >= places ? 'M-6 20Q0 28 6 20' : leaves < 2 ? 'M-3 22L3 22' : 'M-4 21Q0 24 4 21';
    make('path', { class: 'line', d: mouth }, this.face);
  }

  show(state) {
    this.state = state;
    const { gems, places, fresh, hurt } = state;
    clearTimeout(this.calmer);
    this.look(state, hurt);
    this.stand(state, fresh || hurt);
    if (hurt) {
      this.calmer = setTimeout(() => this.look(this.state), 1000);
      if (!calm.matches) this.body.animate([0, -7, 0, 2, 0].map((d) => ({ transform: `translateY(${d}px)` })), 420);
    }
    if (!fresh || calm.matches) return;
    this.dig();
    if (gems.length >= places) this.cheer(); // free!
  }

  /** It dances. */
  cheer() {
    if (calm.matches) return;
    this.body.animate([
      { transform: 'none' }, { transform: 'translateY(-15px) rotate(-7deg)', offset: 0.3 }, { transform: 'translateY(0) rotate(5deg)', offset: 0.55 },
      { transform: 'translateY(-5px) rotate(-3deg)', offset: 0.75 }, { transform: 'none' },
    ], { duration: 1000, delay: 250, easing: 'ease-out' });
  }

  /** A few crumbs of earth jump up where something came out of the ground. */
  dig() {
    for (let i = 0; i < 6; i++) {
      const side = (i - 2.5) * 7 * this.k;
      const crumb = make('circle', { class: 'crumb', cx: this.x + side, cy: this.high - 1, r: 1.3 + (i % 3) * 0.5 }, this.crumbs);
      crumb.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${side * 0.6}px, ${-9 - (i % 3) * 5}px)`, opacity: 1, offset: 0.45, easing: 'ease-in' }, { transform: `translate(${side}px, 2px)`, opacity: 0 }], { duration: 620, easing: 'ease-out' })
        .finished.then(() => crumb.remove(), () => crumb.remove());
    }
  }

  /** A right guess, and the light has set out: somebody pulls. */
  sway() {
    if (calm.matches) return;
    this.body.animate([0, -3.5, 0, -4.5, 0].map((d, i) => ({ transform: `translateY(${d}px) rotate(${[0, 2, 0, -2, 0][i]}deg)` })), { duration: 1000, easing: 'ease-in-out' });
  }
}
