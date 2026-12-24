// Draws a player's result as a picture to send or keep: the score, and under it the tree of each word with the part of it that
// they lit. There are no words on it, so that it spoils nothing for whoever sees it.

import { GEM, bonusFor, tierOf, whole } from './game.js';
import { WIDTH as BROAD, HEIGHT as DEEP } from './atlas.js';
import { LAND } from './land.js';
import { generations } from './ages.js';
import { layout } from './view.js';
import { limb, line } from './bough.js';

const SIZE = 1080;
const TOP = 366; // where the trees start,
const TALL = 560; // how high they are, all three the same,
const SIDE = 46; // and the room beside and between them

/**
 * `trees` is a list of { tree, round }, with what replay() gives for each. `beat` may be empty. The colours and typefaces are the
 * page's own at that moment, light or dark.
 */
export function picture({ name, score, unit, beat, trees, address, rtl }) {
  const canvas = Object.assign(document.createElement('canvas'), { width: SIZE, height: SIZE });
  const c = canvas.getContext('2d');
  const style = getComputedStyle(document.documentElement);
  const look = (property) => style.getPropertyValue(property).trim();
  const [ink, soft, words] = ['--ink', '--soft', '--words'].map(look);

  // The colours of the page from top to bottom, and the land.
  const sky = c.createLinearGradient(0, 0, 0, SIZE);
  [0.3, 0.45, 0.6, 0.75, 0.9].forEach((at, i) => sky.addColorStop(at, look(`--age-${i}`)));
  c.fillStyle = sky;
  c.fillRect(0, 0, SIZE, SIZE);
  c.save();
  const scale = SIZE / DEEP;
  c.translate(-(BROAD * scale - SIZE) * 0.3, 0);
  c.scale(scale, scale);
  c.fillStyle = look('--land');
  c.fill(new Path2D(LAND), 'evenodd');
  c.restore();

  const wide = (SIZE - SIDE * (trees.length + 1)) / trees.length;
  (rtl ? [...trees].reverse() : trees).forEach(({ tree, round }, i) => {
    drawTree(c, { tree, round, look, box: { x: SIDE + i * (wide + SIDE), y: TOP, w: wide, h: TALL } });
  });

  c.direction = rtl ? 'rtl' : 'ltr';
  c.textAlign = 'center';
  const write = (text, y, size, fill = soft, weight = 400) => {
    c.font = `${weight} ${size}px ${words}`;
    c.fillStyle = fill;
    c.fillText(text, SIZE / 2, y, SIZE - 80);
  };
  write(name, 98, 46, ink, 700);
  write(score, 232, 132, ink, 700);
  write([unit, beat].filter(Boolean).join('  ·  '), 292, 34);
  c.direction = 'ltr';
  write(address, 1016, 32, ink);
  return canvas;
}

function drawTree(c, { tree, round, look, box }) {
  const { nodes } = tree;
  const ids = whole(tree);
  const rows = generations(tree, ids);
  const { x } = layout(tree, ids, { rows, half: () => 5, gap: 9 });
  const xs = [...x.values()];
  const [left, right] = [Math.min(...xs), Math.max(...xs)];
  const across = Math.min(box.w / Math.max(1, right - left), 5);
  const down = Math.min(box.h / Math.max(1, ...rows.values()), 96);
  const at = (id) => [box.x + box.w / 2 + (x.get(id) - (left + right) / 2) * across, box.y + rows.get(id) * down];

  const thick = (id) => 1 - (0.62 * rows.get(id)) / Math.max(1, ...rows.values()); // from the root to the last words
  const branch = (id, width) => {
    const [[x1, y1], [x2, y2]] = [at(nodes[id].parent), at(nodes[id].ghost ? tree.join.child : id)];
    c.fill(new Path2D(limb(line({ x: x1, y: y1 }, { x: x2, y: y2 }, Math.min(y2, y1 + down)), { wide: width * thick(nodes[id].parent), thin: width * thick(id) })));
    if (nodes[nodes[id].parent].parent >= 0) dot(nodes[id].parent, (width * thick(nodes[id].parent)) / 2, c.fillStyle); // no gap between it and the one above
  };
  const dot = (id, r, fill) => {
    c.fillStyle = fill;
    c.beginPath();
    c.arc(...at(id), r, 0, 2 * Math.PI);
    c.fill();
  };
  const lit = new Set(round.trips.flatMap(({ rise, down: stages }) => [...rise, ...stages.flat()]));
  for (const id of [...ids].sort((a, b) => lit.has(a) - lit.has(b))) {
    if (nodes[id].parent < 0) continue;
    c.fillStyle = look(lit.has(id) ? '--bough' : '--twig');
    branch(id, lit.has(id) ? 12 : 5);
  }
  for (const id of ids) if (!nodes[id].ghost && !lit.has(id)) dot(id, 3.4, look('--bud'));
  for (const { targets, points, last } of round.accepted) {
    const { id } = bonusFor(tree, targets);
    if (last || tierOf(tree.rules, points) < GEM) {
      dot(id, 12, look('--bough'));
      continue;
    }
    c.save();
    c.translate(...at(id));
    c.rotate(Math.PI / 4);
    c.fillStyle = look('--light');
    c.fillRect(-12, -12, 24, 24);
    c.restore();
  }
  dot(tree.start, 14, look('--ink'));
}
