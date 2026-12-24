// The clippers that cut off one of the player's leaves, when they would rather have a clue than a leaf. The leaf then comes down
// as the clue it paid for: see fall.js.

import { make } from './view.js';
import { snip } from './sound.js';

const calm = matchMedia('(prefers-reduced-motion: reduce)');
const BLADE = 'M0-1.3C6-2.4 12-2.3 17.5-.4C12 .5 6 .9 0 1.3Z'; // from the pivot to the tip, along x
const SIZE = 1.5; // pixels for each unit of the drawing
const ease = (t) => 1 - (1 - Math.min(1, Math.max(0, t))) ** 3;

/** Clippers drawn into `parent`, pointing along x, with their pivot at 0 0. Gives back the two halves, each a blade and a handle. */
export function clippers(parent) {
  const halves = [1, -1].map((side) => {
    const half = make('g', {}, parent);
    const g = make('g', { transform: `scale(1 ${side})` }, half);
    make('path', { class: 'blade', d: BLADE }, g);
    make('path', { class: 'grip', d: 'M-.4 1.2L-5.6 4.1' }, g);
    make('circle', { class: 'grip', cx: -8.2, cy: 5.5, r: 3.1 }, g);
    return half;
  });
  make('circle', { class: 'pin', r: 1 }, parent);
  return halves;
}

/**
 * Clippers come down on the page at `x, y`, close there, and go again. Resolves as they close, which is when the leaf comes off.
 * `mirror` for leaves that are drawn the other way around.
 */
export function clip({ x, y }, mirror) {
  if (calm.matches) return Promise.resolve();
  const svg = make('svg', { class: 'clip', viewBox: '-40 -40 80 80', 'aria-hidden': 'true' }, document.body);
  Object.assign(svg.style, { left: `${x - 40}px`, top: `${y - 40}px` });
  const place = make('g', {}, svg);
  const [upper, lower] = clippers(place);
  return new Promise((cut) => {
    const start = performance.now();
    let closed = false;
    const frame = (now) => {
      const t = now - start;
      const open = t < 210 ? 28 : 28 - 26 * ease((t - 210) / 80);
      const away = t < 210 ? 10 * (1 - ease(t / 210)) : 10 * ease((t - 440) / 260);
      svg.style.opacity = Math.min(1, t / 150, 1 - (t - 440) / 260).toFixed(2);
      place.setAttribute('transform', `scale(${mirror ? -1 : 1} 1) rotate(58) translate(${(-17.5 * SIZE - away).toFixed(1)} 0) scale(${SIZE})`);
      upper.setAttribute('transform', `rotate(${(-open / 2).toFixed(1)})`);
      lower.setAttribute('transform', `rotate(${(open / 2).toFixed(1)})`);
      if (!closed && t >= 280) {
        closed = true;
        snip();
        cut();
      }
      if (t < 700) requestAnimationFrame(frame);
      else svg.remove();
    };
    requestAnimationFrame(frame);
  });
}
