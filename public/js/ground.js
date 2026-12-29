// The map behind the tree, always a little out of focus: the land in one quiet colour, and on it a heatmap of where the words of the
// family come from. That's a faint clue, there from the start, for whoever pays attention. It has one colour, which nothing on the tree
// has, and a place is the warmer the more of the words are from there. It keeps still: every puzzle word has a picture of its own.
//
// It's painted once for each word, on a small canvas that is stretched over the whole map: that makes it soft without a filter. The
// processor paints it out of sight, since a graphics chip would have to stop and learn how to first.

import { SHEET, project } from './atlas.js';
import { LAND } from './land.js';
import { clamp } from './view.js';

const GRAIN = 4.5; // how many units of the map there are to each pixel of the canvas
const [LEAST, MOST] = [70, 135]; // how far the colour spreads around a place, in units of the map, by how warm it is,
const FADE = [[0, 1], [0.2, 0.88], [0.4, 0.6], [0.6, 0.3], [0.8, 0.09], [1, 0]]; // and how it thins out on the way, like a wash of paint
const HOMES = 0.25; // how strong it is at most
const EDGE = 46; // the room left around the places that are looked at, in pixels
// It all thins out towards the edges of the sheet, where the drawing ends.
const EDGES = [[[0, 0], [0.07, 0.5], [0.15, 1], [0.6, 1], [0.71, 0.85], [0.82, 0.5], [0.92, 0.15], [1, 0]], [[0, 0], [0.07, 0.5], [0.14, 1], [0.8, 1], [0.91, 0.5], [1, 0]]];

/** This colour, #rrggbb, with only so much of it. */
const thin = (colour, alpha) => colour + Math.round(255 * alpha).toString(16).padStart(2, '0');

const behind = 'OffscreenCanvas' in window; // or else it's painted where it is
const [WIDE, HIGH] = [SHEET.width, SHEET.height].map((n) => Math.ceil(n / GRAIN));

/** What to paint on, in units of the map. */
function brush(canvas) {
  const c = canvas.getContext('2d', { willReadFrequently: true });
  c.setTransform(1 / GRAIN, 0, 0, 1 / GRAIN, -SHEET.x / GRAIN, -SHEET.y / GRAIN);
  return c;
}
const blank = () => (behind ? new OffscreenCanvas(WIDE, HIGH) : Object.assign(document.createElement('canvas'), { width: WIDE, height: HIGH }));
const cover = (c, paint) => { c.fillStyle = paint; c.fillRect(SHEET.x, SHEET.y, SHEET.width, SHEET.height); };

/** The land as a stencil. */
function stencil() {
  const c = brush(blank());
  c.fill(new Path2D(LAND), 'evenodd');
  c.globalCompositeOperation = 'destination-in';
  EDGES.forEach((stops, down) => {
    const fade = c.createLinearGradient(SHEET.x, SHEET.y, SHEET.x + (down ? 0 : SHEET.width), SHEET.y + (down ? SHEET.height : 0));
    for (const [at, alpha] of stops) fade.addColorStop(at, `rgb(0 0 0 / ${alpha})`);
    cover(c, fade);
  });
  return c.canvas;
}

export class Ground {
  constructor(world, rules, places) {
    this.world = world;
    this.rules = rules;
    this.canvas = Object.assign(document.createElement('canvas'), { width: WIDE, height: HIGH });
    this.c = brush(behind ? blank() : this.canvas);
    // Copied over, not handed over as a bitmap: some phones lose what's see-through in one, and the sea is black.
    this.face = behind ? this.canvas.getContext('2d', { willReadFrequently: true }) : null;
    world.replaceChildren(this.canvas);
    Object.assign(world.style, { width: `${SHEET.width}px`, height: `${SHEET.height}px` });
    this.placeOf = new Map(places.map(({ at, language }) => [language, project(at)]));
    this.warm = [];
  }

  /** Place the map so that the places of these languages lie in `area`, a part of the page, as large as they fit there, between `least` and `most` pixels to each unit. */
  look(languages, { left, top, width, height }, least, most) {
    this.paint();
    const spots = [...languages].map((language) => this.placeOf.get(language)).filter(Boolean);
    if (!spots.length || !width || !height) return;
    const [[l, r], [t, b]] = [0, 1].map((i) => [Math.min(...spots.map((p) => p[i])), Math.max(...spots.map((p) => p[i]))]);
    const scale = clamp(Math.min((width - 2 * EDGE) / (r - l || 1), (height - 2 * EDGE) / (b - t || 1)), least, most);
    const [x, y] = [left + width / 2 - (scale * (l + r)) / 2, top + height / 2 - (scale * (t + b)) / 2];
    this.world.style.transform = `translate(${(x + scale * SHEET.x).toFixed(1)}px, ${(y + scale * SHEET.y).toFixed(1)}px) scale(${scale.toFixed(3)})`;
  }

  /**
   * Warm the places where these languages were spoken, one entry for each word. The player's own language counts once, however
   * many words it has: that they end up there is no news.
   */
  heat(languages) {
    const own = this.rules.language;
    const counts = new Map();
    for (const language of [...languages.filter((l) => l !== own), ...(languages.includes(own) ? [own] : [])]) {
      const at = this.placeOf.get(language);
      if (at) counts.set(String(at), [at, (counts.get(String(at))?.[1] ?? 0) + 1]);
    }
    const most = Math.max(2, ...[...counts.values()].map(([, n]) => n));
    this.warm = [...counts.values()].map(([at, n]) => [at, Math.sqrt(n / most)]);
    this.paint();
  }

  /** The land and its warm places, if anything about them has changed. */
  paint() {
    const { c } = this;
    const style = getComputedStyle(this.canvas);
    const [land, road] = [style.color, style.getPropertyValue('--road').trim()];
    const key = JSON.stringify([land, road, this.warm]);
    if (key === this.painted) return;
    this.painted = key;
    this.stencil ??= stencil();
    Object.assign(c, { globalAlpha: 1, globalCompositeOperation: 'source-over' });
    c.clearRect(SHEET.x, SHEET.y, SHEET.width, SHEET.height);
    cover(c, land);
    for (const [at, warm] of this.warm) {
      c.globalAlpha = HOMES * warm;
      this.wash(at, LEAST + (MOST - LEAST) * warm, road);
    }
    Object.assign(c, { globalAlpha: 1, globalCompositeOperation: 'destination-in' }); // leave of it what lies on land
    c.drawImage(this.stencil, SHEET.x, SHEET.y, SHEET.width, SHEET.height);
    if (!this.face) return;
    this.face.clearRect(0, 0, WIDE, HIGH);
    this.face.drawImage(c.canvas, 0, 0);
  }

  /** A round wash of colour. */
  wash([x, y], reach, colour) {
    const { c } = this;
    const paint = c.createRadialGradient(x, y, 0, x, y, reach);
    for (const [at, alpha] of FADE) paint.addColorStop(at, thin(colour, alpha));
    c.fillStyle = paint;
    c.fillRect(x - reach, y - reach, 2 * reach, 2 * reach);
  }
}
