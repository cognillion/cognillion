// A branch with the player's leaves at one end and a nest at the other, after a design by Codex (drafts/leaves-codex). There's always
// one egg in the nest. A find hatches it, and there's another: nobody knows how many relatives are still to come. The nest gets
// rather crowded.

import { make } from './view.js';
import { Leaves, calm } from './leaves.js';

const [WIDE, HIGH, BASE, MIDDLE] = [276, 45, 29, 73]; // the drawing, how low the nest is on it, and where its middle is
const NEST = 139;
const PITCH = 27; // from one owl to the next
const LEAVES = [[151, 31, 16, 1], [177, 31, 26, 1.05], [205, 33, 18, 1.04], [231, 32, 25, 1.01], [258, 29, 17, 0.98]]; // x, y, how far each leans, and its size
const LONG = 27 / 19; // of a leaf here, next to LEAF in bough.js
const LEAN = [2, -3, 4, -2, 1];
const f = (v) => v.toFixed(2);

const path = (parent, name, d) => make('path', { class: name, d }, parent);

export class Owls extends Leaves {
  constructor(svg) {
    super(svg, 'owls');
    this.all = make('g', {}, svg);
    path(this.all, 'perch', 'M32 36C121 41 136 27 179 31S239 31 271 28');
    this.spots = LEAVES.map(([x, y, turn, size]) => {
      const spot = make('g', { transform: `translate(${x} ${y})` }, this.all);
      make('circle', { class: 'nub', r: 2.5 }, spot);
      make('circle', { class: 'nub-heart', r: 1.1 }, spot);
      const leaf = make('g', { class: 'leaf' }, make('g', { transform: `rotate(${turn}) scale(${size})` }, spot));
      path(leaf, 'stub', 'M0 0V-8');
      path(leaf, 'blade', 'M0-4C-11-12-6-22 0-27C8-22 10-11 0-4');
      path(leaf, 'lit', 'M0-5L0-26Q13-14 0-5');
      path(leaf, 'vein', 'M0-4V-21M0-11L-3-15M0-14L3-18');
      return { leaf, angle: turn - 90, size: size * LONG };
    });
    path(this.spots[0].leaf, 'rays', 'M-10-19l-3.5-2M-7-27l-1.5-3.5M11-21l3.5-2'); // seen on the last one only
    const left = MIDDLE - NEST / 2;
    path(this.all, 'nest-back', `M${left + 6} ${BASE}q${NEST / 2 - 6}-6 ${NEST - 12} 0`);
    this.birds = make('g', {}, this.all);
    this.egg = make('g', { class: 'seat' }, this.all);
    this.shell = make('g', {}, this.egg);
    path(this.shell, 'shell', 'M-9-6C-9-13-4-22 0-22C5-22 9-13 9-6Q9 2 0 2T-9-6Z');
    for (const [cx, cy, r] of [[-3, -13, 1.4], [2, -16, 1], [3, -10, 1.5]]) make('circle', { class: 'fleck', cx, cy, r }, this.shell);
    const nest = make('g', { transform: `translate(${left} ${BASE}) scale(${f(NEST / 140)} 1)` }, this.all);
    path(nest, 'nest', 'M0-3Q70 4 140-3Q133 14 72 13Q12 14 0-3Z');
    path(nest, 'reed', 'M2-2Q60 7 138-2M12 4Q38 9 91 5M54 9Q101 12 128 2');
    path(nest, 'straw', 'M10 1Q29 5 45 4M50 6Q85 6 113 1M89 9Q105 9 124 4M29 7L56 10');
    path(nest, 'willow', 'M43 2L65 8M104 3L85 9M18 2L28 6M123 1L112 6');
    this.begin();
    this.show({ gems: [], places: 5 });
  }

  lay() {
    const [wide, high] = [this.svg.clientWidth, this.svg.clientHeight];
    if (!wide) return;
    this.svg.setAttribute('viewBox', `0 0 ${wide} ${high}`);
    const room = parseFloat(getComputedStyle(this.svg).getPropertyValue('--clue')) || 112; // the button for a clue is there
    this.k = Math.min(high / HIGH, (wide - room) / WIDE);
    this.all.setAttribute('transform', `translate(${f(wide - WIDE * this.k)} ${f(high - HIGH * this.k - 1)}) scale(${this.k.toFixed(3)})`);
  }

  owl(gem) {
    const seat = make('g', { class: 'seat' }, this.birds);
    const bird = make('g', { class: 'bird' }, seat);
    path(bird, 'coat', 'M-12 2Q-14-6-11-15L-12-25Q-8-25-5-22Q0-24 5-22Q8-25 12-25L11-15Q14-6 12 2Z');
    path(bird, 'cream', 'M-9 2Q-10-4-6-9C-14-17-6-23 0-17C6-23 14-17 6-9Q10-4 9 2Z');
    path(bird, 'wing', 'M-11-10Q-6-8-8 1Q-15-1-11-10M11-10Q6-8 8 1Q15-1 11-10');
    path(bird, 'bill', 'M-2.8-11L0-12.6 2.8-11 0-7.5Z');
    path(bird, 'down', 'M-4-5l1 1 1-1M2-5l1 1 1-1');
    const awake = make('g', { class: 'awake' }, bird);
    for (const side of [-4.6, 4.6]) {
      make('circle', { class: 'eye', cx: side, cy: -13.3, r: 2.35 }, awake);
      make('circle', { class: 'cream', cx: side + 0.6, cy: -14, r: 0.75 }, awake);
    }
    path(bird, 'smile', 'M-7-12Q-5-16-2.7-12M2.7-12Q5-16 7-12');
    if (gem) path(bird, 'jewel', 'M0-27L4-22 0-17-4-22Z');
    return seat;
  }

  /** Where each of `n` in the nest sits: in one row, or else the elder ones behind the others, and all of them a little smaller. */
  seats(n) {
    const size = n <= 5 ? 1 : n <= 12 ? 0.82 : n <= 20 ? 0.68 : 0.58;
    const behind = n <= 5 ? 0 : Math.floor(n / 2);
    return Array.from({ length: n }, (_, i) => {
      const back = i < behind;
      const [at, row] = back ? [i, behind] : [i - behind, n - behind];
      const step = Math.min(PITCH * size, (NEST - 26 * size) / Math.max(1, row - (behind ? 0.5 : 1)));
      const aside = behind && behind * 2 === n ? (back ? 0.25 : -0.25) : 0; // so that nobody sits right behind another
      return { x: MIDDLE + (at - (row - 1) / 2 + aside) * step, y: BASE + (i % 2 ? -1 : 1) - (back ? 10 * size : 0), size };
    });
  }

  show({ gems, fresh, hurt, places }) {
    while (this.birds.childElementCount > gems.length) this.birds.lastChild.remove();
    const seats = this.seats(gems.length + 1);
    const sit = (el, { x, y, size }, i, slowly) => {
      el.style.transition = slowly ? '' : 'none';
      el.style.transform = `translate(${f(x)}px, ${f(y)}px) scale(${size}) rotate(${LEAN[i % LEAN.length]}deg)`;
    };
    gems.forEach((gem, i) => {
      const old = this.birds.children[i];
      sit(old ?? this.owl(gem), seats[i], i, old && (fresh || hurt));
    });
    sit(this.egg, seats.at(-1), 1, false);
    if (calm.matches) return;
    const birds = [...this.birds.children].map((seat) => seat.firstChild);
    if (hurt) for (const bird of birds) bird.animate([{ transform: 'none' }, { transform: 'translateY(3px) scaleY(.86)' }, { transform: 'none' }], { duration: 520, easing: 'ease-out' }); // they duck
    if (!fresh) return;
    this.hatch(birds.at(-1));
    birds.at(-2)?.animate([{ transform: 'none' }, { transform: 'rotate(8deg) translateY(-2px)' }, { transform: 'none' }], { duration: 700, delay: 250, easing: 'ease-in-out' }); // the one before leans over to see
    this.shell.animate([{ transform: 'scale(0)' }, { transform: 'scale(1.1)', offset: 0.7 }, { transform: 'none' }], { duration: 500, delay: 750, easing: 'ease-out', fill: 'backwards' });
    if (gems.length !== places) return;
    // The leaves have paid: the whole family is pleased for a moment.
    this.birds.classList.add('glad');
    clearTimeout(this.sober);
    this.sober = setTimeout(() => this.birds.classList.remove('glad'), 2600);
    birds.forEach((bird, i) => bird.animate([{ transform: 'none' }, { transform: 'translateY(-5px)' }, { transform: 'scale(1.04, .9)' }, { transform: 'none' }], { duration: 520, delay: 650 + i * 110, easing: 'ease-in-out' }));
  }

  /** Out of the egg, with the top of it still on. */
  hatch(bird) {
    bird.animate([{ transform: 'scale(.6, .1)' }, { transform: 'translateY(-2px) scale(.95, 1.03)', offset: 0.5 }, { transform: 'scale(1.05, .92)', offset: 0.77 }, { transform: 'none' }], { duration: 540, easing: 'cubic-bezier(.2, .8, .23, 1)' });
    const cap = path(bird.parentNode, 'shell', 'M-8-20Q0-35 8-20L4-22 1-19-3-22-5-19Z');
    cap.animate([{ transform: 'translateY(7px)' }, { transform: 'translate(2px, -1px) rotate(-10deg)', offset: 0.25 }, { transform: 'rotate(-8deg)', opacity: 1, offset: 0.7 }, { transform: 'translate(14px, 4px) rotate(40deg)', opacity: 0 }], { duration: 1150, easing: 'ease-out' })
      .finished.then(() => cap.remove(), () => cap.remove());
  }

  /** A right guess, and the light has set out: something stirs in the egg. */
  sway() {
    if (calm.matches) return;
    this.shell.animate([0, 9, -9, 6, -6, 0].map((turn) => ({ transform: `rotate(${turn}deg)` })), { duration: 900, easing: 'ease-in-out' });
  }
}
