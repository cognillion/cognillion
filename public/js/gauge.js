// How the round stands, always in the same place beside the word: a twig with the leaves that are left at its foot, and a bud for every
// question. Every right answer opens one of them into a blossom, so what's done and what's to come can be counted at a glance. What
// makes it bloom happens large, before the eyes of the player, where the seedling is pulled out of the ground: see seedling.js.

import { make } from './view.js';
import { Leaves, calm } from './leaves.js';

const [WIDE, HIGH] = [132, 40];
const [CROWN, MIDDLE] = [38, 20]; // where the twig starts
const [FIRST, LAST] = [53, 122]; // the first and the last of the buds
const [ABOVE, BELOW] = [10.5, 29]; // they stand on both sides of the twig, in turn
const FAN = [0, -36, 36, -71, 71]; // which way the leaves point, away from the twig. The outermost go first
const PETALS = 5;
const ARRIVES = 620; // milliseconds for the sparks from the seedling

const wave = (x) => MIDDLE + 1.7 * Math.sin((x - CROWN) / 11); // the twig isn't straight
const f = (v) => v.toFixed(1);

export class Gauge extends Leaves {
  constructor(svg) {
    super(svg);
    svg.setAttribute('viewBox', `0 0 ${WIDE} ${HIGH}`);
    this.sky = document.getElementById('fall'); // over the whole page
    this.from = null; // where on the page the sparks for the next blossom come from
    this.done = this.places = 0;
    this.buds = [];
    this.twig = make('g', { class: 'twig' }, svg);
    this.spots = FAN.map((turn) => {
      const place = make('g', { transform: `translate(${CROWN} ${MIDDLE + turn * 0.05}) rotate(${turn - 90})` }, svg);
      const leaf = make('g', { class: 'leaf' }, place);
      make('path', { class: 'blade', d: 'M0 0C-7.5-5-7.5-15 0-21C7.5-15 7.5-5 0 0Z' }, leaf);
      make('path', { class: 'vein', d: 'M0-2V-15' }, leaf);
      return { leaf, angle: turn + 180, size: 1.05 };
    });
    this.begin();
  }

  lay() {
    if (this.svg.clientWidth) this.k = this.svg.clientWidth / WIDE;
  }

  /** A twig with as many buds as there are questions. It ends in the last of them. */
  sprout(places) {
    this.places = places;
    this.twig.replaceChildren();
    const at = Array.from({ length: places }, (_, i) => [places > 1 ? FIRST + ((LAST - FIRST) * i) / (places - 1) : LAST, i % 2 ? BELOW : ABOVE]);
    const stalk = ([x, y]) => `${f(x - 9)} ${f(wave(x - 9))}Q${f(x - 1)} ${f(wave(x - 9))} ${f(x)} ${f(y)}`;
    const end = at.at(-1)[0] - 9;
    const wood = Array.from({ length: 13 }, (_, i) => CROWN - 2 + ((end - CROWN + 2) * i) / 12).map((x) => `${f(x)} ${f(wave(x))}`);
    make('path', { class: 'wood', d: `M${wood.join('L')}` }, this.twig);
    make('path', { class: 'stalks', d: at.map((spot) => `M${stalk(spot)}`).join('') }, this.twig);
    this.buds = at.map(([x, y], i) => {
      const bud = make('g', { class: 'bloom', transform: `translate(${f(x)} ${f(y)}) rotate(${(i * 25) % 72})` }, this.twig);
      const halo = make('circle', { class: 'halo', r: 9 }, bud);
      const shut = make('circle', { class: 'shut', r: 3.7 }, bud);
      const petals = Array.from({ length: PETALS }, (_, n) => make('ellipse', { class: 'petal', cy: -5.1, rx: 3.8, ry: 4.7 }, make('g', { transform: `rotate(${(n * 360) / PETALS})` }, bud)));
      const heart = make('circle', { class: 'heart', r: 2.8 }, bud);
      return { bud, halo, shut, petals, heart };
    });
  }

  show({ gems, places, fresh }) {
    if (places !== this.places) this.sprout(places);
    const was = Math.min(this.done, gems.length);
    this.done = gems.length;
    const moving = fresh && !calm.matches;
    const late = moving && this.from ? ARRIVES + 260 : 0; // when the sparks get there
    if (late) for (const one of this.buds.slice(was, this.done)) this.sparks(one, this.from);
    this.from = null;
    if (!moving) this.mark(this.done);
    else {
      setTimeout(() => {
        const until = Math.min(this.done, gems.length); // or else another round has begun
        if (places !== this.places || until <= was) return;
        this.mark(this.done);
        this.buds.slice(was, until).forEach((one) => this.open(one));
        if (until === this.places) this.dance();
      }, late);
    }
  }

  /** This many are open, and the next one is about to. */
  mark(open) {
    this.buds.forEach(({ bud }, i) => {
      bud.classList.toggle('out', i < open);
      bud.classList.toggle('next', i === open);
    });
  }

  /** The petals unfold one after the other, and the twig gives a little under them. */
  open({ halo, petals, heart }) {
    petals.forEach((petal, i) => petal.animate([{ transform: 'rotate(-70deg) scale(0)' }, { transform: 'rotate(12deg) scale(1.4)', offset: 0.55 }, { transform: 'none' }], { duration: 620, delay: i * 55, easing: 'ease-out', fill: 'backwards' }));
    heart.animate([{ transform: 'scale(0)' }, { transform: 'scale(1.7)', offset: 0.5 }, { transform: 'none' }], { duration: 700, easing: 'ease-out' });
    halo.animate([{ transform: 'scale(.3)', opacity: 0.9 }, { transform: 'scale(2.1)', opacity: 0 }], { duration: 850, easing: 'ease-out' });
    this.twig.animate([0, 5, -3.4, 2, -1, 0].map((turn) => ({ transform: `rotate(${turn}deg)` })), { duration: 1100, easing: 'ease-out' });
  }

  /** All of them are open: they nod along the twig, from the first to the last. */
  dance() {
    this.buds.forEach(({ petals }, i) => petals.forEach((petal) => petal.animate([{ transform: 'none' }, { transform: 'scale(1.35)', offset: 0.4 }, { transform: 'none' }], { duration: 520, delay: 900 + i * 110, easing: 'ease-in-out' })));
  }

  /** From the seedling to this bud, in an arc, one behind the other. */
  sparks({ shut }, { x, y }) {
    const { left, top, width, height } = shut.getBoundingClientRect();
    const [tx, ty] = [left + width / 2, top + height / 2];
    const side = Math.sign(tx - x) || 1;
    for (let i = 0; i < 7; i++) {
      const spark = make('circle', { class: 'comet', r: 6 - i * 0.7 }, this.sky);
      const steps = Array.from({ length: 13 }, (_, n) => {
        const [t, u] = [n / 12, 1 - n / 12];
        return { transform: `translate(${(u * u * x + 2 * u * t * (x + side * 90) + t * t * tx).toFixed(1)}px, ${(u * u * y + 2 * u * t * (y - 30) + t * t * ty).toFixed(1)}px)`, opacity: n === 0 ? 0 : 1 - i * 0.11 };
      });
      spark.animate(steps, { duration: ARRIVES, delay: 220 + i * 26, easing: 'cubic-bezier(.5, 0, .6, 1)', fill: 'backwards' }).finished.then(() => spark.remove(), () => spark.remove());
    }
  }
}
