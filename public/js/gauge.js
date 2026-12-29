// How the round stands, always in the same place beside the word: a root that lies on its side, with the leaves that are left at its end.
// Every question that's answered fills another piece of it, up to the tip, which is when the seedling is out of the ground: see
// seedling.js, where all of this happens large, and before the eyes of the player.

import { make } from './view.js';
import { Leaves, calm } from './leaves.js';

const [WIDE, HIGH] = [132, 40];
const [CROWN, TIP, MIDDLE] = [40, 128, 20];
const BODY = `M${CROWN} 12.6C56 9 88 14.5 ${TIP} 20.8C88 26 60 30 ${CROWN} 27.4Q36 20 ${CROWN} 12.6Z`;
const FAN = [0, -36, 36, -71, 71]; // which way the leaves point, away from the root. The outermost go first
const HAIRS = ['M54 27q-1 6-7 8', 'M66 11.5q2-6 8-7', 'M80 26q1 5 7 7', 'M95 15q2-4 7-5'];
const ARRIVES = 620; // milliseconds for the sparks from the seedling

export class Gauge extends Leaves {
  constructor(svg) {
    super(svg);
    svg.setAttribute('viewBox', `0 0 ${WIDE} ${HIGH}`);
    this.sky = document.getElementById('fall'); // over the whole page
    this.from = null; // where on the page the sparks for the next piece come from
    this.done = this.places = 0;
    this.rest = make('path', { class: 'rest', d: BODY }, svg);
    this.defs = make('defs', {}, svg);
    this.pieces = make('g', {}, svg);
    this.spots = FAN.map((turn) => {
      const place = make('g', { transform: `translate(${CROWN - 2} ${MIDDLE + turn * 0.05}) rotate(${turn - 90})` }, svg);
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

  /** The root in as many pieces as there are questions. */
  cut(places) {
    this.places = places;
    this.defs.replaceChildren();
    this.pieces.replaceChildren();
    const at = (i) => CROWN - 4 + ((TIP - CROWN + 4) * i) / places;
    this.parts = Array.from({ length: places }, (_, i) => {
      make('rect', { x: at(i), y: 0, width: at(i + 1) - at(i) - (i < places - 1 ? 1.6 : 0), height: HIGH }, make('clipPath', { id: `piece-${i}` }, this.defs));
      const g = make('g', { class: 'part' }, this.pieces);
      make('path', { class: 'hairs', d: HAIRS.filter((_, n) => Math.min(places - 1, Math.floor((n * places) / HAIRS.length)) === i).join('') || 'M0 0' }, g);
      make('path', { class: 'flesh', d: BODY, 'clip-path': `url(#piece-${i})` }, g);
      g.dataset.x = (at(i) + at(i + 1)) / 2;
      return g;
    });
  }

  show({ gems, places, fresh }) {
    if (places !== this.places) this.cut(places);
    const was = Math.min(this.done, gems.length);
    this.done = gems.length;
    const late = fresh && this.from && !calm.matches ? ARRIVES + 260 : 0; // when the sparks get there
    this.parts.forEach((part, i) => {
      const on = i < gems.length;
      if (!on || i < was || !fresh || calm.matches) {
        part.classList.toggle('on', on);
        return;
      }
      if (late) this.sparks(part, this.from);
      setTimeout(() => {
        if (this.done <= i || !part.isConnected) return;
        part.classList.add('on');
        part.animate([{ transform: 'scale(.4)', opacity: 0 }, { transform: 'scale(1.35)', opacity: 1, offset: 0.4 }, { transform: 'none' }], { duration: 520, easing: 'ease-out' });
        this.svg.animate([{ filter: 'none' }, { filter: 'brightness(1.35)', offset: 0.3 }, { filter: 'none' }], { duration: 700, easing: 'ease-out' });
      }, late);
    });
    this.from = null;
  }

  /** From the seedling to this piece, in an arc, one behind the other. */
  sparks(part, { x, y }) {
    const { left, top, width, height } = part.lastChild.getBoundingClientRect();
    const share = (part.dataset.x - CROWN + 4) / (TIP - CROWN + 4);
    const [tx, ty] = [left + width * (this.mirror ? 1 - share : share), top + height / 2];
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
