// The map behind the page: the land in one quiet colour, and on it, a little warmer, the places that the words of the family come from.
// While the light is on its way through the tree, a glow goes from place to place with it, with the name of the language there.
// The land is painted once for each word, on a small canvas that is stretched over the page: that's what makes it soft, and it costs
// a phone next to nothing. What moves is the glow and the name, and the browser can move those by itself, without painting anything.

import { SHEET, project } from './atlas.js';
import { LAND } from './land.js';
import { clamp, make, mix } from './view.js';

const SOFT = 2.6; // how many pixels of the page there are to one on the canvas
const EDGE = 52; // the room left around the places that are looked at, in pixels
const [LEAST, MOST] = [0.72, 1.4]; // pixels to each unit of the map
const REACH = 95; // how far the warmth of a place spreads, in those units

const el = (tag, name) => Object.assign(document.createElement(tag), { className: name });

export class Ground {
  constructor(world, rules, places) {
    this.rules = rules;
    this.canvas = el('canvas', 'land');
    const trail = make('svg', { class: 'trail' });
    this.way = make('path', {}, trail);
    [this.glow, this.name] = [el('div', 'glow'), el('div', 'where')];
    world.replaceChildren(this.canvas, trail, this.glow, this.name);
    this.placeOf = new Map(places.map(({ at, language }) => [language, project(at)]));
    this.at = () => [0, 0];
  }

  /** Lay the map so that the places of these languages are in `area`, a part of the page, as large as they fit there, and paint it. */
  lay(languages, { left, top, width, height }) {
    const { canvas } = this;
    const spots = [...languages].map((language) => this.placeOf.get(language)).filter(Boolean);
    if (!spots.length || !width || !height) return;
    const [[l, r], [t, b]] = [0, 1].map((i) => [Math.min(...spots.map((p) => p[i])), Math.max(...spots.map((p) => p[i]))]);
    const scale = clamp(Math.min((width - 2 * EDGE) / (r - l || 1), (height - 2 * EDGE) / (b - t || 1)), LEAST, MOST);
    const [x, y] = [left + width / 2 - (scale * (l + r)) / 2, top + height / 2 - (scale * (t + b)) / 2];
    this.at = ([u, v]) => [x + u * scale, y + v * scale];
    this.area = { left, right: left + width, bottom: top + height };

    const [wide, high] = [innerWidth, innerHeight].map((n) => Math.ceil(n / SOFT));
    const colours = getComputedStyle(canvas);
    const key = [wide, high, x.toFixed(0), y.toFixed(0), scale.toFixed(3), colours.color].join();
    if (key === this.painted) return;
    this.painted = key;
    Object.assign(canvas, { width: wide, height: high }); // and that wipes it
    const c = canvas.getContext('2d');
    c.setTransform(scale / SOFT, 0, 0, scale / SOFT, x / SOFT, y / SOFT);
    c.fillStyle = colours.color;
    c.fill(new Path2D(LAND), 'evenodd');
    // The warmth only shows on land.
    c.globalCompositeOperation = 'source-atop';
    const counts = new Map();
    for (const spot of spots) counts.set(String(spot), [spot, (counts.get(String(spot))?.[1] ?? 0) + 1]);
    const most = Math.max(2, ...[...counts.values()].map(([, n]) => n));
    for (const [[u, v], n] of counts.values()) {
      const wash = c.createRadialGradient(u, v, 0, u, v, REACH);
      wash.addColorStop(0, colours.getPropertyValue('--road').trim());
      wash.addColorStop(1, 'transparent');
      c.globalAlpha = 0.4 * Math.sqrt(n / most);
      c.fillStyle = wash;
      c.fillRect(u - REACH, v - REACH, 2 * REACH, 2 * REACH);
    }
    // It thins out towards its edges, where the drawing ends.
    c.globalAlpha = 1;
    c.globalCompositeOperation = 'destination-in';
    for (const [x2, y2] of [[SHEET.width, 0], [0, SHEET.height]]) {
      const edge = c.createLinearGradient(SHEET.x, SHEET.y, SHEET.x + x2, SHEET.y + y2);
      for (const [stop, alpha] of [[0, 0], [0.14, 1], [0.8, 1], [1, 0]]) edge.addColorStop(stop, `rgb(0 0 0 / ${alpha})`);
      c.fillStyle = edge;
      c.fillRect(SHEET.x, SHEET.y, SHEET.width, SHEET.height);
    }
  }

  /** Where the light on the tree is. Each of `legs` is one that is on its way: { from, into, t }, two languages and how far it has come, from 0 to 1. The map follows the first. */
  wave([leg]) {
    if (!leg) return;
    const { from, into, t } = leg;
    const a = this.placeOf.get(from) ?? this.placeOf.get(into);
    const b = this.placeOf.get(into) ?? a;
    if (!a) return;
    const [[ax, ay], [bx, by]] = [this.at(a), this.at(b)];
    const [x, y] = [mix(ax, bx, t), mix(ay, by, t)];
    if (!this.been) this.been = `M${ax.toFixed(0)} ${ay.toFixed(0)}`;
    if (t === 1 && a !== b) {
      this.been += `L${bx.toFixed(0)} ${by.toFixed(0)}`;
      this.way.setAttribute('d', this.been);
    }
    this.glow.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    this.glow.style.opacity = 1;
    // The name goes along under the light, or above it at the lower edge, and changes on the way.
    const name = this.rules.shortName(t < 0.5 ? from : into);
    if (name !== this.name.textContent) this.name.textContent = name;
    const { left, right, bottom } = this.area;
    this.name.style.transform = `translate(${clamp(x, left + 80, Math.max(left + 80, right - 80)).toFixed(1)}px, ${(y > bottom - 70 ? y - 48 : y + 22).toFixed(1)}px) translateX(-50%)`;
    this.name.style.opacity = 1;
  }

  /** The light has arrived: the glow goes out, and the way it took stays. */
  rest() {
    for (const one of [this.glow, this.name]) one.style.opacity = 0;
  }

  /** A new journey: nothing has been traced yet. */
  clear() {
    this.been = '';
    this.way.removeAttribute('d');
    this.rest();
  }
}
