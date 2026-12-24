// The player's five leaves, on the edge of the box they guess in. A wrong guess makes one come off (see fall.js), and a hidden gem
// makes one grow back. What they grow on changes from day to day, and every right guess does it some good: on odd days it's a
// radish that's pulled out of the ground (radish.js), on even days a branch with a nest of owls (owls.js).

import { LEAVES } from './game.js';

export const calm = matchMedia('(prefers-reduced-motion: reduce)');
export const kindOn = (day) => (day % 2 ? 'radish' : 'owls');

/** What the two have in common. Each has `spots`, one for every leaf, the last to go first: { leaf, angle, size }. */
export class Leaves {
  constructor(svg, kind) {
    this.svg = svg;
    this.kind = kind;
    this.finds = 0;
    svg.replaceChildren();
    svg.setAttribute('class', kind);
    this.sizer = new ResizeObserver(() => this.lay());
  }

  /** Start to follow the size of the page. For the end of a constructor. */
  begin() {
    this.lay();
    this.sizer.observe(this.svg);
  }

  destroy() { this.sizer.disconnect(); }

  /** In Hebrew the drawing is turned around: see style.css. */
  get mirror() { return document.documentElement.dir === 'rtl'; }

  /** Where a leaf is on the page, how large next to LEAF in bough.js, and which way it points. */
  where({ leaf, angle, size }) {
    const { left, top, width, height } = leaf.getBoundingClientRect();
    return { x: left + width / 2, y: top + height / 2, size: size * this.k, tilt: ((this.mirror ? 180 - angle : angle) * Math.PI) / 180 };
  }

  /** Where the clippers cut the last of `n` leaves: near its stalk, on the page. */
  stalk(n) {
    const { x, y, size, tilt } = this.where(this.spots[n - 1]);
    return { x: x - 7 * size * Math.cos(tilt), y: y - 7 * size * Math.sin(tilt) };
  }

  /** This leaf has earned something: it springs up, and shines for a moment. */
  pay(i) {
    if (calm.matches) return;
    this.spots[i]?.leaf.animate([{ transform: 'none' }, { transform: 'scale(1.4)', color: 'var(--shine)', offset: 0.35 }, { transform: 'none' }], { duration: 750, easing: 'ease-out' });
  }

  /**
   * How the round stands: this many `leaves` are left, and `gems` has an entry for every find, which is true for a hidden gem.
   * With `places` finds the leaves have paid. With `moving`, whatever is new comes about before the player's eyes. Gives back the
   * leaves that broke off, as in where(), the outermost first.
   */
  set({ leaves, gems, places }, moving = false) {
    const lost = [];
    this.svg.classList.toggle('low', leaves === 1);
    this.spots.slice(0, LEAVES).forEach((one, i) => {
      const { leaf } = one;
      const on = i < leaves;
      const was = !leaf.classList.contains('gone');
      if (on !== was && moving && !on) lost.push(this.where(one));
      leaf.classList.toggle('gone', !on);
      if (on !== was && moving && on && !calm.matches) leaf.animate([{ transform: 'scale(0)' }, { transform: 'scale(1.15)', offset: 0.7 }, { transform: 'none' }], { duration: 800, easing: 'ease-out' });
    });
    const fresh = gems.length > this.finds;
    this.finds = gems.length;
    this.show({ leaves, gems, places, fresh: moving && fresh, hurt: moving && lost.length > 0 });
    return lost.reverse();
  }
}
