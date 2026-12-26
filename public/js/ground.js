// The map behind the tree, always a little out of focus: the land in one quiet colour, and on it, from the start, a heatmap of where
// the words of the family come from. That's a faint clue. It has one colour, which nothing on the tree has, and a place is the warmer
// the more of the words are from there. At night the land comes closer into focus, and while the light is on its way through the tree,
// a wave goes from place to place with it and leaves its warmth behind, so that the whole way the word came is traced out.
//
// All of it is on three small canvases, stretched over the whole map: that makes them soft without a filter, and a phone has next to
// nothing to do. `far`, the land by day, and `near`, by night, are painted once for each word, and the one fades into the other.
// They are painted out of sight, by the processor, since a graphics chip has to stop and learn how to first, just when all begins to move.
// Only `light` is painted while something moves. To glide, to fade and to glow is left to style.css, which paints nothing at all.

import { SHEET, project } from './atlas.js';
import { LAND } from './land.js';
import { clamp } from './view.js';

const GRAIN = { far: 4.5, near: 2, light: 4.5 }; // how many units of the map there are to each pixel of a canvas
const [LEAST, MOST] = [70, 135]; // how far the colour spreads around a place, in units of the map, by how warm it is,
const FADE = [[0, 1], [0.2, 0.88], [0.4, 0.6], [0.6, 0.3], [0.8, 0.09], [1, 0]]; // and how it thins out on the way, like a wash of paint
const HOMES = 0.25; // how strong it is at most
const WAVE = 120; // how far the wave reaches that goes with the light on the tree,
const SEA = 0.35; // and how much of it shows on water
const EDGE = 46; // the room left around the places that are looked at, in pixels
// The warmth left along the way: as warm as PEAK in the middle, thinning out over about SPREAD on either side. It's drawn
// as strokes of falling width, one on the other, each adding what's still missing at its distance from the middle.
const [PEAK, SPREAD, STROKES, FINE] = [0.62, 36, 14, 12]; // FINE: how much narrower each stroke is than the one under it
const TRAIL = Array.from({ length: STROKES }, (_, i) => {
  const at = (n) => (n < 0 ? 0 : PEAK * Math.exp(-((((FINE / 2) * (STROKES - n)) / SPREAD) ** 2)));
  return { width: FINE * (STROKES - i), opacity: 1 - (1 - at(i)) / (1 - at(i - 1)) };
});
// It all thins out towards the edges of the sheet, where the drawing ends.
const EDGES = [[[0, 0], [0.07, 0.5], [0.15, 1], [0.6, 1], [0.71, 0.85], [0.82, 0.5], [0.92, 0.15], [1, 0]], [[0, 0], [0.07, 0.5], [0.14, 1], [0.8, 1], [0.91, 0.5], [1, 0]]];

/** This colour, #rrggbb, with only so much of it. */
const thin = (colour, alpha) => colour + Math.round(255 * alpha).toString(16).padStart(2, '0');
const el = (tag, name) => Object.assign(document.createElement(tag), { className: name });

const behind = 'OffscreenCanvas' in window; // or else they're painted where they are

/** A canvas for the whole sheet, to be painted in units of the map. */
function sheet(grain, canvas = null) {
  const [width, height] = [SHEET.width, SHEET.height].map((n) => Math.ceil(n / grain));
  const c = (canvas ? Object.assign(canvas, { width, height }) : behind ? new OffscreenCanvas(width, height) : Object.assign(el('canvas'), { width, height })).getContext('2d', { willReadFrequently: true });
  c.setTransform(1 / grain, 0, 0, 1 / grain, -SHEET.x / grain, -SHEET.y / grain);
  return c;
}
const wipe = (c) => { c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.clearRect(SHEET.x, SHEET.y, SHEET.width, SHEET.height); };
const cover = (c, paint) => { c.fillStyle = paint; c.fillRect(SHEET.x, SHEET.y, SHEET.width, SHEET.height); };

/** The land as a stencil: `sea` is how much shows through where there's none. */
function stencil(grain, sea = 0) {
  const c = sheet(grain);
  c.fill(new Path2D(LAND), 'evenodd');
  if (sea) { c.globalCompositeOperation = 'destination-over'; cover(c, `rgb(0 0 0 / ${sea})`); }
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
    this.sheets = Object.entries(GRAIN).map(([name, grain]) => {
      const canvas = el('canvas', name);
      const c = this[name] = sheet(grain, behind ? null : canvas);
      if (!behind) return { canvas, show() {} };
      Object.assign(canvas, { width: c.canvas.width, height: c.canvas.height });
      const face = canvas.getContext('bitmaprenderer');
      return { canvas, show: () => face.transferFromImageBitmap(c.canvas.transferToImageBitmap()) };
    });
    world.replaceChildren(...this.sheets.map(({ canvas }) => canvas));
    Object.assign(world.style, { width: `${SHEET.width}px`, height: `${SHEET.height}px` });
    this.name = el('div', 'where'); // it isn't on the map, or it would grow with it
    world.parentElement.replaceChildren(world, this.name);
    this.placeOf = new Map(places.map(({ at, language }) => [language, project(at)]));
    this.been = new Map(); // the stretches the light has gone along: "from into" -> [from, into, how far]
    this.warm = [];
    this.at = () => [0, 0];
  }

  /**
   * Move the map so that the places of these languages lie in `area`, a part of the page, as large as they fit there, between `least`
   * and `most` pixels to each unit. style.css lets it glide.
   */
  look(languages, { left, top, width, height }, least, most) {
    this.paint();
    const spots = [...languages].map((language) => this.placeOf.get(language)).filter(Boolean);
    if (!spots.length || !width || !height) return;
    const [[l, r], [t, b]] = [0, 1].map((i) => [Math.min(...spots.map((p) => p[i])), Math.max(...spots.map((p) => p[i]))]);
    const scale = clamp(Math.min((width - 2 * EDGE) / (r - l || 1), (height - 2 * EDGE) / (b - t || 1)), least, most);
    const [x, y] = [left + width / 2 - (scale * (l + r)) / 2, top + height / 2 - (scale * (t + b)) / 2];
    this.world.style.transform = `translate(${(x + scale * SHEET.x).toFixed(1)}px, ${(y + scale * SHEET.y).toFixed(1)}px) scale(${scale.toFixed(3)})`;
    this.at = ([u, v]) => [x + u * scale, y + v * scale];
    this.area = { left, right: left + width, bottom: top + height };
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

  /** The land and its warm places, by day and by night, if anything about them has changed. */
  paint() {
    const looks = this.sheets.slice(0, 2).map(({ canvas }) => getComputedStyle(canvas)).map((style) => [style.color, style.getPropertyValue('--road').trim()]);
    const key = JSON.stringify([looks, this.warm]);
    if (key === this.painted) return;
    this.painted = key;
    this.stencils ??= { far: stencil(GRAIN.far), near: stencil(GRAIN.near), light: stencil(GRAIN.light, SEA) };
    [this.far, this.near].forEach((c, night) => {
      const [land, road] = looks[night];
      wipe(c);
      cover(c, land);
      for (const [at, warm] of this.warm) {
        c.globalAlpha = HOMES * warm; // faint, for the wave to stand out
        this.wash(c, at, LEAST + (MOST - LEAST) * warm, road);
      }
      this.cut(c, night ? 'near' : 'far');
      this.sheets[night].show();
    });
    this.colour = looks[1][1];
    // The glow, painted once as well: a gradient that the page has to make up on the spot would hold everything up.
    const size = 64;
    const c = Object.assign(el('canvas', 'glow'), { width: size, height: size }).getContext('2d', { willReadFrequently: true });
    c.scale(size / 2, size / 2);
    this.wash(c, [1, 1], 1, this.colour);
    this.spot = `url(${c.canvas.toDataURL()})`;
  }

  /** A round wash of colour, or one that is `wide` along the direction `turn`. */
  wash(c, [x, y], reach, colour, wide = reach, turn = 0) {
    const paint = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    for (const [at, alpha] of FADE) paint.addColorStop(at, thin(colour, alpha));
    c.save();
    c.translate(x, y);
    c.rotate(turn);
    c.scale(wide, reach);
    c.fillStyle = paint;
    c.fillRect(-1, -1, 2, 2);
    c.restore();
  }

  /** Leave of it what lies on land. */
  cut(c, name) {
    c.globalAlpha = 1;
    c.globalCompositeOperation = 'destination-in';
    c.drawImage(this.stencils[name], SHEET.x, SHEET.y, SHEET.width, SHEET.height);
    c.globalCompositeOperation = 'source-over';
  }

  /**
   * Where the light on the tree is, as a broad wave of highlight on the map. Each of `legs` is one that is on its way:
   * { from, into, t }, two languages and how far it has come, from 0 to 1. The wave is brightest over the place of a word; between two
   * of them it spreads out and dims. Where it has been stays warm, until clear().
   */
  wave(legs) {
    if (!this.stencils) return;
    const under = new Map(); // two lights may go the same way
    for (const { from, into, t } of legs) {
      const a = this.placeOf.get(from) ?? this.placeOf.get(into);
      const b = this.placeOf.get(into) ?? a;
      if (!a) continue;
      const key = `${a} ${b}`;
      if (!under.has(key)) under.set(key, { a, b, from, into, t });
      this.been.set(key, [a, b, Math.max(t, this.been.get(key)?.[2] ?? 0)]);
    }
    if (!under.size) return;
    const c = this.light;
    wipe(c);
    const way = new Path2D([...this.been.values()].map(([[x, y], [u, v], t]) => {
      const [dx, dy] = [(u - x) * t, (v - y) * t];
      return `M${x.toFixed(1)} ${y.toFixed(1)}l${(dx || 0.1).toFixed(1)} ${dy.toFixed(1)}`; // a single place is a dot
    }).join(''));
    Object.assign(c, { strokeStyle: this.colour, lineCap: 'round', lineJoin: 'round' });
    for (const { width, opacity } of TRAIL) {
      Object.assign(c, { lineWidth: width, globalAlpha: opacity });
      c.stroke(way);
    }
    for (const { a, b, t } of under.values()) {
      const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
      const out = Math.sin(Math.PI * t); // how far out it is between the two
      const tall = WAVE * (1 + 0.2 * out);
      c.globalAlpha = 0.85 * (1 - 0.45 * out);
      this.wash(c, [a[0] + dx * t, a[1] + dy * t], tall, this.colour, tall + 0.32 * out * Math.hypot(dx, dy), Math.atan2(dy, dx));
    }
    this.cut(c, 'light');
    this.sheets[2].show();
    this.call([...under.values()][0]);
  }

  /** The name of the language goes along under the light, or above it at the lower edge, and changes on the way. */
  call({ a, b, from, into, t }) {
    if (!this.area) return;
    const name = this.rules.shortName(t < 0.5 ? from : into);
    if (name !== this.name.textContent) this.name.textContent = name;
    const [x, y] = this.at([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    const { left, right, bottom } = this.area;
    this.name.style.transform = `translate(${clamp(x, left + 84, Math.max(left + 84, right - 84)).toFixed(1)}px, ${(y > bottom - 60 ? y - 50 : y + 18).toFixed(1)}px) translateX(-50%)`;
    this.name.style.opacity = (a === b ? 1 : Math.abs(1 - 2 * t)).toFixed(2);
  }

  /** The light has reached the word it was sent to: the place lights up, and the glow spreads and fades. */
  glow(language) {
    const at = this.placeOf.get(language);
    if (!at) return;
    const spot = el('div', 'glow');
    Object.assign(spot.style, { left: `${at[0] - SHEET.x}px`, top: `${at[1] - SHEET.y}px`, backgroundImage: this.spot });
    this.world.append(spot);
    spot.animate([
      { transform: 'scale(.4)', opacity: 0 }, { transform: 'scale(1.5)', opacity: 1, offset: 0.3 }, { transform: 'scale(2.7)', opacity: 0 },
    ], { duration: 1500, easing: 'ease-out', fill: 'forwards' }).finished.then(() => spot.remove(), () => spot.remove());
  }

  /** A new journey: nothing has been traced yet, and no wave is under way. */
  clear() {
    this.been.clear();
    wipe(this.light);
    this.sheets[2].show();
    this.name.style.opacity = 0;
  }
}
