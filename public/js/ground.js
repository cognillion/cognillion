// The map behind the tree, always a little out of focus: the land in one quiet colour, and on it, from the start, a heatmap of where
// the words of the family come from. That's a faint clue. It has one colour, which nothing on the tree has, and a place is the warmer
// the more of the words are from there. At night the land comes closer into focus, and while the light is on its way through the tree,
// a wave goes from place to place with it and leaves its warmth behind, so that the whole way the word came is traced out.
// There are two drawings of the land, one more blurred than the other, and the one fades into the other: a blur that changes is too much
// work for a phone. What moves lies on a sheet of its own, and so do the names, which are the only thing that's sharp.

import { SHEET, project } from './atlas.js';
import { LAND } from './land.js';
import { clamp, make } from './view.js';

const SHEETS = ['far', 'near', 'light', 'names']; // the first at the back: see style.css

const [LEAST, MOST] = [70, 135]; // how far the colour spreads around a place, in units of the map, by how warm it is,
const FADE = [[0, 1], [0.2, 0.88], [0.4, 0.6], [0.6, 0.3], [0.8, 0.09], [1, 0]]; // and how it thins out on the way, like a wash of paint
const WAVE = 120; // how far the wave reaches that goes with the light on the tree,
const SEA = 0.35; // and how much of it shows on water
// The warmth left along the way: as warm as PEAK in the middle, thinning out over about SPREAD on either side. It's drawn
// as strokes of falling width, one on the other, each adding what's still missing at its distance from the middle.
const [PEAK, SPREAD, STROKES, FINE] = [0.62, 36, 24, 7]; // FINE: how much narrower each stroke is than the one under it
const TRAIL = Array.from({ length: STROKES }, (_, i) => {
  const at = (n) => (n < 0 ? 0 : PEAK * Math.exp(-((((FINE / 2) * (STROKES - n)) / SPREAD) ** 2)));
  return { width: FINE * (STROKES - i), opacity: 1 - (1 - at(i)) / (1 - at(i - 1)) };
});
const EDGE = 46; // the room left around the places that are looked at, in pixels

export class Ground {
  constructor(world, rules, places) {
    this.world = world;
    this.rules = rules;
    const [far, near, light, names] = SHEETS.map((name) => make('svg', { class: name, viewBox: Object.values(SHEET).join(' ') }));
    world.replaceChildren(far, near, light, names);
    for (const sheet of world.children) for (const [side, name] of [['x', 'left'], ['y', 'top'], ['width', 'width'], ['height', 'height']]) sheet.style[name] = `${SHEET[side]}px`;
    this.names = names;
    this.defs = make('defs', {}, light);
    make('path', { d: LAND, 'clip-rule': 'evenodd' }, make('clipPath', { id: 'land' }, this.defs));
    const homes = [far, near].map((sheet) => {
      make('path', { class: 'land', d: LAND, 'fill-rule': 'evenodd' }, sheet);
      return make('g', { class: 'homes', 'clip-path': 'url(#land)' }, sheet);
    });
    this.been = new Map(); // the stretches the light has gone along: "from into" -> [from, into, how far]
    const way = make('g', { id: 'trodden', fill: 'none', stroke: 'currentColor', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, this.defs); // drawn once, shown twice: a style rule can't reach into a copy
    this.strokes = TRAIL.map(({ width, opacity }) => make('path', { 'stroke-width': width, 'stroke-opacity': opacity.toFixed(3) }, way));
    const trail = make('g', { class: 'trail' }, light);
    make('use', { href: '#trodden', opacity: SEA }, trail);
    make('use', { href: '#trodden', 'clip-path': 'url(#land)' }, trail);
    this.waves = make('g', {}, light);
    this.crests = [];
    this.placeOf = new Map(); // language -> where it is on the map
    this.spots = new Map(); // place -> its circles, one on each drawing of the land
    this.spotOf = new Map(); // language -> the key of its spot
    const warmth = make('radialGradient', { id: 'warmth' }, this.defs); // it thins out towards the edge
    for (const [offset, opacity] of FADE) make('stop', { class: 'warmth', offset, 'stop-opacity': opacity }, warmth);
    for (const { at, language } of places) {
      const key = String(at);
      this.spotOf.set(language, key);
      const [cx, cy] = project(at);
      this.placeOf.set(language, [cx, cy]);
      if (!this.spots.has(key)) this.spots.set(key, homes.map((sheet) => make('circle', { class: 'home', cx: cx.toFixed(0), cy: cy.toFixed(0), r: LEAST, fill: 'url(#warmth)' }, sheet)));
    }
  }

  /**
   * Move the map so that the places of these languages lie in `area`, a part of the page, as large as they fit there, between `least`
   * and `most` pixels to each unit. style.css lets it glide.
   */
  look(languages, { left, top, width, height }, least, most) {
    const spots = [...languages].map((language) => this.placeOf.get(language)).filter(Boolean);
    if (!spots.length || !width || !height) return;
    const [[l, r], [t, b]] = [0, 1].map((i) => [Math.min(...spots.map((p) => p[i])), Math.max(...spots.map((p) => p[i]))]);
    const scale = clamp(Math.min((width - 2 * EDGE) / (r - l || 1), (height - 2 * EDGE) / (b - t || 1)), least, most);
    const [x, y] = [left + width / 2 - (scale * (l + r)) / 2, top + height / 2 - (scale * (t + b)) / 2];
    this.world.style.setProperty('--scale', scale.toFixed(3));
    this.world.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${scale.toFixed(3)})`;
    this.scale = scale;
    // The names keep to the area, too, as far as it's on the map.
    this.within = [(left - x) / scale, (left + width - x) / scale, (top + height - y) / scale];
  }

  /**
   * Where the light on the tree is, as a broad wave of highlight on the map. Each of `legs` is one that is on its way:
   * { from, into, t }, two languages and how far it has come, from 0 to 1. The wave is brightest over the place of a word; between two
   * of them it spreads out and dims. Where it has been stays warm, until clear().
   */
  wave(legs) {
    this.world.classList.toggle('tracing', legs.length > 0);
    this.follow(legs);
    const seen = new Set();
    let n = 0;
    for (const { from, into, t } of legs) {
      const a = this.placeOf.get(from) ?? this.placeOf.get(into);
      const b = this.placeOf.get(into) ?? a;
      if (!a || seen.has(`${a} ${b}`)) continue;
      seen.add(`${a} ${b}`);
      const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
      const out = Math.sin(Math.PI * t); // how far out it is between the two
      const tall = WAVE * (1 + 0.2 * out);
      const wide = tall + 0.32 * out * Math.hypot(dx, dy);
      const { paint, land, sea, name } = this.crest(n++);
      paint.setAttribute('gradientTransform', `translate(${(a[0] + dx * t).toFixed(1)} ${(a[1] + dy * t).toFixed(1)}) rotate(${((Math.atan2(dy, dx) * 180) / Math.PI).toFixed(1)}) scale(${wide.toFixed(1)} ${tall.toFixed(1)})`);
      const light = 1 - 0.45 * out;
      land.style.opacity = light.toFixed(3);
      sea.style.opacity = (light * SEA).toFixed(3);
      // The name goes along under the light, or above it at the lower edge, and changes on the way.
      const [least, most, floor] = this.within;
      const px = 1 / this.scale;
      const [x, y] = [a[0] + dx * t, a[1] + dy * t];
      name.textContent = this.rules.shortName(t < 0.5 ? from : into);
      name.setAttribute('x', clamp(x, least + 84 * px, Math.max(least + 84 * px, most - 84 * px)).toFixed(1));
      name.setAttribute('y', (y > floor - 60 * px ? y - 22 * px : y + 40 * px).toFixed(1));
      name.style.opacity = (a === b ? 1 : Math.abs(1 - 2 * t)).toFixed(2);
    }
    this.crests.forEach(({ g, name }, i) => { for (const el of [g, name]) el.style.display = i < n ? '' : 'none'; });
  }

  /** Draw the way the light has come so far. */
  follow(legs) {
    for (const { from, into, t } of legs) {
      const a = this.placeOf.get(from) ?? this.placeOf.get(into);
      const b = this.placeOf.get(into) ?? a;
      if (!a) continue;
      const key = `${a} ${b}`;
      this.been.set(key, [a, b, Math.max(t, this.been.get(key)?.[2] ?? 0)]);
    }
    const d = [...this.been.values()].map(([[x, y], [u, v], t]) => {
      const [dx, dy] = [(u - x) * t, (v - y) * t];
      return `M${x.toFixed(1)} ${y.toFixed(1)}l${(dx || 0.1).toFixed(1)} ${dy.toFixed(1)}`; // a single place is a dot
    }).join('');
    if (d === this.drawn) return;
    this.drawn = d;
    for (const stroke of this.strokes) stroke.setAttribute('d', d);
  }

  /** A new journey: nothing has been traced yet, and no wave is under way. */
  clear() {
    this.been.clear();
    this.wave([]);
  }

  /** The light has reached the word it was sent to: the place lights up, and the glow spreads and fades. */
  glow(language) {
    const at = this.placeOf.get(language);
    if (!at) return;
    const g = make('g', { transform: `translate(${at})` }, this.waves);
    const spot = make('circle', { class: 'glow', r: 100, fill: 'url(#warmth)' }, g);
    spot.animate([
      { transform: 'scale(.4)', opacity: 0 }, { transform: 'scale(1.5)', opacity: 1, offset: 0.3 }, { transform: 'scale(2.7)', opacity: 0 },
    ], { duration: 1500, easing: 'ease-out', fill: 'forwards' }).finished.then(() => g.remove(), () => g.remove());
  }

  /** The drawing of one wave: the land again, and the sea much fainter, both painted with a light that moves. */
  crest(i) {
    this.crests[i] ??= (() => {
      const id = `wave-${i}`;
      const paint = make('radialGradient', { id, gradientUnits: 'userSpaceOnUse', cx: 0, cy: 0, r: 1 }, this.defs);
      for (const [offset, opacity] of FADE) make('stop', { class: 'crest', offset, 'stop-opacity': (opacity * 0.85).toFixed(2) }, paint);
      const g = make('g', {}, this.waves);
      const fill = `url(#${id})`;
      return { g, paint, sea: make('rect', { fill, ...SHEET }, g), land: make('path', { fill, d: LAND, 'fill-rule': 'evenodd' }, g), name: make('text', { class: 'where' }, this.names) };
    })();
    return this.crests[i];
  }

  /**
   * Warm the places where these languages were spoken, one entry for each word. The player's own language counts once, however
   * many words it has: that they end up there is no news.
   */
  heat(languages) {
    const own = this.rules.language;
    const counts = new Map();
    for (const language of [...languages.filter((l) => l !== own), ...(languages.includes(own) ? [own] : [])]) {
      const key = this.spotOf.get(language);
      if (key) counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    const most = Math.max(2, ...counts.values());
    for (const [key, spots] of this.spots) {
      const warm = Math.sqrt((counts.get(key) ?? 0) / most);
      for (const spot of spots) {
        spot.style.opacity = warm.toFixed(2);
        spot.style.r = `${(LEAST + (MOST - LEAST) * warm).toFixed(0)}px`;
      }
    }
  }
}
