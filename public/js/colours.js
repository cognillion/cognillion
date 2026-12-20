// A word's colour shows how far it is from the puzzle word: deep teal close by, then olive and
// ochre, and rust at the far ends of the tree. One step changes it a little, and all the colours
// are about equally light, so the tree stays calm.

const NEAR = [0.41, 0.07, 215]; // lightness, colourfulness, hue: one step away
const FAR = [0.53, 0.105, 48]; // this many steps away, or more:
const FARTHEST = 9;

export function tint(steps) {
  if (steps < 1) return 'var(--ink)'; // the puzzle word itself
  const t = Math.min(1, (steps - 1) / (FARTHEST - 1));
  const [l, c, h] = NEAR.map((v, i) => v + (FAR[i] - v) * t);
  return `oklch(${l.toFixed(3)} ${(c - 0.018 * Math.sin(Math.PI * t)).toFixed(3)} ${h.toFixed(0)})`;
}
