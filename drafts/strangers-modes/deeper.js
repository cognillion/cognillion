// "Dig deeper": below the root that two words share lies an older one, and a third word grew from it. It's an extra after the round, for the pairs that have a deep root in words.js.
// The plant that was pulled out gets smaller and moves aside, and its root grows down into the dark. There lies the older root, under loose soil (dig.js). From there one can also go back up.

// ---- The plant from before ----
/** Takes the plant as it stands there now, its paper, its words and its flowers. From then on it's one piece, which can be moved, and get smaller. */
function freeze() {
  const [y, k0, mid, ky] = parts.tap.at; const [tw, th] = [size.tap.w * k0, size.tap.h * ky]; const c = tint(); const key = word.key; const first = word.dir === 'rtl' ? 1 : -1; const low = now.low; const shape = rooted(); const tip = [mid + tw * shape.tip[0], y + th * shape.tip[1]]; const names = only ? [only] : ['a', 'b'];
  const paper = document.createElementNS(SVG, 'g'); for (const s of ['a', 'b']) for (const piece of ['Thread', 'Root', 'Stem', 'Leaf', 'Twin', 'Sap']) paper.append(parts[s + piece]); paper.append(parts.tap);
  const glows = [...new Set([...parts.tap.children, parts.aSap, parts.bSap].map((e) => e.paper))].map((p) => [p, p.glow]); const pane = { ...parts.window, glow: 1 }; const lampOf = glows.find(([p]) => p === parts.lamp) ?? glows[0]; const half = tw * shape.reach;
  const host = document.createElement('div'); host.className = 'clan'; host.lang = lang; for (const x of ['--size', '--key', '--key-ink']) host.style.setProperty(x, stage.style.getPropertyValue(x));
  const signs = names.map((s) => { const e = $(s).cloneNode(true); for (const x of ['id', 'role', 'tabindex']) e.removeAttribute(x); e.className = 'sign'; e.style.visibility = ''; e.style.setProperty('--own', c[s]); Object.assign(e, { own: c[s], corners: $(s).corners, spot: $(s).spot, onclick: () => { Sound.wake(); Sound.rustle(); pulse('sway', 1000); } }); host.append(e); return e; });
  const name = $('root').cloneNode(true); for (const x of ['id', 'role', 'tabindex']) name.removeAttribute(x); name.classList.remove('away'); name.querySelectorAll('canvas').forEach((c, i) => { c.getContext('2d').drawImage($('root').querySelectorAll('canvas')[i], 0, 0); }); host.append(name); const older = name.children[1]; if (older) { older.style.transition = 'opacity .5s'; later(40, () => { older.style.opacity = 0; }); } // what its root came from is what will be found below
  for (const id of ['fa', 'fb', 'fc']) { const e = $(id); if (!e.spot || e.spot[2] < 0.02 || (only && id === 'fa') || !e.firstElementChild) continue; const [x, at, k] = e.spot; const s = (k * size.flower) / 48; const g = make('g', paper, { transform: `translate(${x} ${at}) scale(${s})` }); g.flower = true; [...e.firstElementChild.children].forEach((p, i) => { make('path', g, { d: p.getAttribute('d'), fill: p.getAttribute('fill') }).paper = flowerPaper(i); }); }
  const spots = signs.map(({ spot: [x, at, , sx, sy, w, h] }) => [x, at - (h * sy) / 2, x + w * sx]); const [left, top, right] = [Math.min(mid - half, ...spots.map((q) => q[0])), Math.min(...spots.map((q) => q[1])), Math.max(mid + half, ...spots.map((q) => q[2]))]; const { crown } = size;
  return {
    paper, host, signs, x: mid, k: 1, m: Light.SAME, small: 1, edge: mid, wonder: null, tip, crown, box: [left, top, right, tip[1]], mid, root: [tw, th, y], shape, key, name: word.name,
    /** Puts it somewhere: the point "by" of the plant goes to x, y. */
    place(x, at, k, turn_ = 0, by = tip) { this.k = k; this.m = Light.times([1, 0, 0, 1, x, at], Light.times(Light.turned(turn_), [k, 0, 0, k, -k * by[0], -k * by[1]])); put(paper, 'transform', `translate(${x} ${at}) rotate(${turn_}) scale(${k}) translate(${-by[0]} ${-by[1]})`); host.style.transform = `matrix(${this.m.map((q) => q.toFixed(4)).join(', ')})`; host.style.visibility = k < 0.02 ? 'hidden' : ''; },
    /** How small it gets, and where it stands then. Its top stays where it is. */
    fit() {
      const { W, H, side, wide, before, b } = size; const away = Math.min(side ? 540 : wide ? 480 : 999, W * (side ? 0.325 : 0.35)) * 0.66 + 9; const sign = Math.max(b.back, b.w); const other = Math.min(W - (wide ? 108 : 12) - sign / 2, W / 2 + away) - sign / 2; // the near edge of the new sign, if it stood on the right
      const room = wide ? Math.min(2 * away - 130, W - 2 * away - 24) : other - 16 - 10; this.small = Math.min((before.ground + 13 - (side ? Math.min(38, H * 0.044) : 54)) / (tip[1] - top), room / (right - left), 0.75);
      const centre = W / 2 + first * (wide ? away : W / 2 - 10 - room / 2); this.x = centre + (tip[0] - (left + right) / 2) * this.small; this.edge = centre - first * ((right - left) / 2) * this.small; this.other = W / 2 - first * (other - W / 2); this.stem = W / 2 - first * away; this.body = [this.x - (tip[0] - mid) * this.small, half * this.small]; this.wonder?.fit();
    },
    /** How it sways when it's pressed, or in the wind. */
    sways: () => Math.sin(now.sway * 19) * (1 - now.sway) * 4 + Math.sin(now.gust * 24) * (1 - now.gust) * 2.5 * (now.gust > 0 && now.gust < 1 ? 1 : 0),
    draw(ground) {
      const e = 1 - clamp(now.up); this.place(lerp(tip[0], this.x, e), ground + lerp(tip[1] - low, 13, e), lerp(1, this.small, e), this.sways());
      const warm = clamp((now.sap - 0.5) * 2.2); this.shine(lerp(1, 0.36 + 0.4 * warm, e)); this.wonder?.draw(now.wonder, now.dance);
    },
    /** How much of its light it still gives. */
    shine(much) { for (const [p, glow] of glows) p.glow = glow * much; },
    /** A small flame inside its root. */
    flame() { const [x, at] = [mid, y + th * 0.36]; const m = this.m; return { x: m[0] * x + m[2] * at + m[4], y: m[1] * x + m[3] * at + m[5], r: tw * 0.34 * this.k, power: lampOf[0].glow * 0.45, color: '#ffdf8a' }; },
    /** Its signs, as sheets for the light. What lights up in them is the color of the root that the light comes from. */
    light() { const shared = clan === this ? mix(key, word.key, clamp((now.sap - 0.75) * 4)) : key; if (this.k < 0.02) return; for (const e of signs) { const [x, at, lean, sx, sy, w, h] = e.spot; const m = Light.times(this.m, Light.times([1, 0, 0, 1, x, at], Light.times(Light.turned(lean), [sx, 0, 0, sy, 0, (-h * sy) / 2]))); Light.add(outline(e, w, h), m, e.own, 1, parts.sign); const b = box(e.querySelector('i')); Light.add(Light.SQUARE, Light.times(m, [b.w, 0, 0, b.h, b.x, b.y]), shared, 1, pane); } for (const g of paper.children) if (g.flower) Light.read(g, this.m, 1); },
    /** In the evening a root with a face falls asleep again. */
    sleeps() { for (const e of paper.querySelectorAll('path')) if (e.state) fade(e, e.state === 'asleep' || e.state === 'quiet' ? 1 : 0); },
    /** What it covers on the screen: for the stones, which make room. */
    room() { const [m0, , , m3, m4, m5] = this.m; return [left * m0 + m4 - 20, top * m3 + m5 - 20, right * m0 + m4 + 20, tip[1] * m3 + m5 + 20]; },
    remove() { paper.remove(); host.remove(); if (this.wonder) parts.wonder.replaceChildren(); },
  };
}

// ---- Down, and up again ----
/** The pair, with what belongs to its older root in place of its own. */
const deepOf = (w) => ({ ...w, ...w.deep, deep: null, kin: [], colours: Object.fromEntries(['light', 'dark'].map((t) => [t, { ...w.colours[t], ...w.deep.signs[t], inkOut: null, year: [...w.colours[t].year, w.deep.dusk[t]] }])) });
/** "Dig deeper": everything that was pulled out gets smaller, the ground comes up again, and below it lies the older root. */
async function dive() {
  Sound.dig(); hush(); for (const id of ['ka', 'kb']) $(id).classList.remove('there'); run++; for (const m of moves) m.goal = {}; const mine = run; if (size.row && now.row) { await to({ row: 0, k0: 0, k1: 0, k2: 0, k3: 0, k4: 0 }, 380, ease.both); if (mine !== run) return; } // on a phone the plant gets narrow again
  const { low, tall, fa, fb, fc } = now; stage.classList.remove('kin'); $('kin').replaceChildren();
  Object.assign(now, { sap: 1, picture: 1, pop: 0, hang: 1, trip: 9, tug: 0, glove: 0, grip: 0, face: 1, k0: 0, k1: 0, k2: 0, k3: 0, k4: 0 }); turn(true); draw(); clan = freeze(); word = deepOf(pairOf(lang, word.name)); build(); art.insertBefore(clan.paper, parts.garden); $('b').after(clan.host); $('a').style.visibility = 'hidden'; $('probe').innerHTML = spell(word.b.parts); $('root').classList.add('away');
  Object.assign(now, START, { up: 1, near: 1, two: 2, picture: 1, season: 3, low, tall, gaze: 3 }); clan.flowers = { fa, fb, fc }; parts.way = parts.form = null; held = ''; for (const id of ['fa', 'fb', 'fc']) $(id).innerHTML = blossom(...word.flower); mark(0); paint(); measure(); now.low = low; stage.classList.remove('out'); stage.classList.add('dusk'); Dig.start();
  to({ up: 0 }, 1500, ease.both); to({ picture: 0 }, 1000, ease.both); to({ season: 4 }, 1900, ease.both); later(500, () => Sound.tug(false));
  await wait(1500); if (mine !== run) return; if (!await Dig.play()) return; // until the soil is off the older root
  Sound.creak(); Sound.right(0); pulse('pop', 700); mark(1); $('root').classList.remove('away'); to({ a: 1 }, 1000, ease.both); to({ old: 1 }, 1500, ease.even); // the tip of their root runs down through the dark, and meets it. What it was called gathers out of the dust
  await wait(1500); if (mine !== run) return; Sound.grow(); to({ grow: 1 }, 1300, ease.even); question(0);
}
/** Back up to where the two words have met: the ground sinks, and what was pulled out gets as large as it was. Then it goes on with what's asked for. */
async function climb(then) {
  if (!clan) return then(); hush(); run++; for (const m of moves) m.goal = {}; const mine = run; const { name: pair } = clan; const { flowers } = clan; Dig.stop(); Sound.tug(false); for (const id of ['ka', 'kb']) $(id).classList.remove('there'); $('root').classList.add('away'); stage.classList.add('out');
  to({ wonder: 0, a: 0, b: 0, sap: 0, grow: 0, fb: 0, face: 0 }, 420, ease.both); to({ season: 3 }, 1000, ease.both); await wait(300); if (mine !== run) return; to({ wake: 0 }, 300, ease.both); to({ up: 1 }, 1300, ease.both); later(300, () => to({ picture: 1 }, 1400));
  await wait(1420); if (mine !== run) return; clan.remove(); clan = null; word = pairOf(lang, pair); build(); $('a').style.visibility = ''; $('root').classList.remove('away'); stage.classList.remove('dusk'); Object.assign(now, stand(3, log_()), flowers, { grow: 1, row: 0, low: now.low, tall: now.tall, fc: flowers.fc, old: 0 }); dress(); mark(2); paint(); measure(); parts.scene.live?.(); to({ row: 1 }, 700, ease.even); to({ old: 1 }, 900, ease.even); label('ka', word.a.knot); label('kb', word.b.knot); /* down there it was the third word's */ then();
}
/** The third word: the light of the older root climbs into all three. */
async function bottom(step, [text, from]) {
  const mine = run; past = 3; bad++; learn(word.b.parts.join('')); ready(); if (size.side) settleDown(); else $('beds').replaceChildren(); stage.classList.remove('snowed'); to({ storm: 0, dry: 0 }, 700, ease.both); flower('fb', 2000); save({ deep: clean });
  Sound.right(2); fly(text, from, () => place($('b')), 520); to({ b: 1 }, 950, ease.both); if (parts.way) now.trip = 0; later(430, () => { Sound.turn(); to({ face: 1 }, 560, ease.both); }); later(700, () => pulse('pop', 420));
  later(950, () => { Sound.home(); to({ sap: 1 }, 1000, ease.both); }); later(1650, () => { clan.host.style.setProperty('--key', word.key); label('kb', word.b.knot); });
  later(1300, () => { clan.wonder = WONDERS[word.wonder](); clan.wonder.fit(); to({ wonder: 1 }, 3200, ease.even).then(() => { if (mine === run) pulse('dance', 1700); }); });
  later(1500, () => (Light.on ? melt(700) : parts.form && (parts.form = null, turn(true), draw()))); await wait(Light.on && parts.way ? 2300 : 1100); if (mine !== run) return;
  await hub(`<p class="head">${step.head}</p><p>${bold(step.found)}${link(word.b.parts.join(''))}</p>`);
}

// ---- What an older root shows at the end ----
const spread = (w, from, long) => clamp((w - from) / long);
const WONDERS = {
  /** Night falls, and a crab gets scratched into the sky, out of light. Half of it is given here, from -1 to 1, and the other half is its mirror image. */
  crab() {
    const HALF = [[0.2, -0.42, -0.02, -0.36, -0.34, -0.14, -0.36, 0, -0.36], [0.24, -0.42, -0.02, -0.34, 0.22, -0.14, 0.3, 0, 0.3], [0.36, -0.37, -0.16, -0.5, -0.1, -0.68, -0.16, -0.72, -0.36], [0.46, -0.72, -0.36, -0.96, -0.46, -0.94, -0.76, -0.7, -0.88], [0.5, -0.72, -0.36, -0.54, -0.44, -0.5, -0.64, -0.6, -0.78],
      [0.5, -0.41, 0.05, -0.6, -0.08, -0.76, 0, -0.88, 0.22, 1], [0.56, -0.37, 0.14, -0.56, 0.06, -0.7, 0.16, -0.78, 0.38, 2], [0.62, -0.29, 0.22, -0.46, 0.2, -0.56, 0.3, -0.6, 0.5, 3], [0.68, -0.18, 0.28, -0.3, 0.3, -0.37, 0.4, -0.38, 0.58, 4], [0.74, -0.13, -0.34, -0.15, -0.4, -0.17, -0.44, -0.17, -0.5]];
    const POINTS = [[0.84, -0.17, -0.56, 1.5], [0.6, -0.7, -0.9, 1], [0.62, -0.59, -0.8, 0.8], [0.4, -0.72, -0.36, 0.9], [0.3, -0.42, -0.02, 0.8], [0.66, -0.89, 0.25, 0.7, 1], [0.72, -0.78, 0.41, 0.7, 2], [0.78, -0.6, 0.53, 0.7, 3], [0.84, -0.38, 0.61, 0.7, 4]];
    const g = parts.wonder; g.replaceChildren(); const light = '#ffe6bd'; const star = 'M0-1L.2-.2 1 0 .2 .2 0 1-.2 .2-1 0-.2-.2Z'; const glow = sheet(62, 0.6, 1); const faint = sheet(61, 0.3, 0.9); const path = (paper, d = '') => { const e = make('path', g, { fill: light, d }); e.paper = paper; return e; };
    const far = Array.from({ length: 54 }, () => path(faint, star)); const lines = [...HALF.flatMap((q) => [[q, 1], [q, -1]]), [[0.78, -0.12, 0.05, -0.05, 0.12, 0.05, 0.12, 0.12, 0.05], 1]].map(([q, way]) => ({ q, way, e: path(glow) })); const ends = POINTS.flatMap((q) => [[q, 1], [q, -1]]).map(([q, way]) => ({ q, way, e: path(glow, star) })); let [cx, cy, s, wide] = [0, 0, 1, 5];
    return {
      fit() {
        const { W, side, before, b } = size; const r = chance(19); const first = word.dir === 'rtl' ? 1 : -1; const top = side ? 32 : 54; const low = size.wide ? before.ground - (side ? 84 : 66) : before.b - b.h / 2 - 12; const gap = size.wide ? Math.abs(clan.other - clan.edge) - 60 : W / 2 - 40; s = Math.min((low - top) / 1.56, gap / 1.9); wide = size.wide ? 5.5 : 3.6;
        cx = size.wide ? (clan.other + clan.edge) / 2 : W / 2 - first * (W * 0.27); cy = top + s * 0.92 + Math.max(0, (low - top - s * 1.56) / 2); far.forEach((e, i) => { let x; let y; do { x = r() * W; y = 8 + r() * (before.ground - (side ? 130 : 90)); } while ((y < 62 && (x < 130 || x > W - 130)) || Math.hypot((x - cx) / 1.1, y - cy) < s * 0.95); e.at = [x, y, (side ? 2.6 : 2) + r() * (i % 5 ? 2 : 5)]; }); this.was = '';
      },
      draw(w, dance) {
        const key = `${w} ${dance}`; if (this.was === key) return; this.was = key; const calm = dance >= 1 ? 0 : 1 - dance; const dx = Math.sin(dance * Math.PI * 4) * calm * s * 0.2; const step = (i, way) => Math.sin(dance * 60 + i * 2 + way) * calm * 0.06; const at = (x, y) => [cx + dx + x * s, cy + y * s];
        far.forEach((e, i) => { const [x, y, k] = e.at; const t = ease.spring(spread(w, (i / 54) * 0.4, 0.1)); put(e, 'transform', `translate(${x} ${y}) scale(${Math.max(0, k * t)})`); });
        for (const { q, way, e } of lines) { const t = ease.both(spread(w, q[0], 0.16)); const up_ = q[9] ? step(q[9], way) : 0; put(e, 'd', t > 0 ? strip([at(q[1] * way, q[2]), at(q[3] * way, q[4] + up_ * 0.4), at(q[5] * way, q[6] + up_), at(q[7] * way, q[8] + up_)], 0, t, (x) => lerp(wide, wide * 0.45, x)) : NONE); }
        for (const { q, way, e } of ends) { const t = ease.spring(spread(w, q[0], 0.1)); const [x, y] = at(q[1] * way, q[2] + (q[4] ? step(q[4], way) : 0)); put(e, 'transform', `translate(${x} ${y}) scale(${Math.max(0, t * q[3] * s * 0.07)})`); }
      },
    };
  },
  /** Flowers of light come up all over the ground, one after the other, starting from the garden. */
  garden() {
    const g = parts.wonder; g.replaceChildren(); const petals = ['#ffb3a1', '#ffd79a', '#fff0dc', '#ff8d78', '#f9abc9']; const [round, , heart] = [...blossom('', '', '').matchAll(/d="([^"]+)"/g)].map((m) => m[1]); const green = sheet(28, 0.1); const petal = sheet(32, 0.05, 0.62); const core = sheet(36, 0, 1); let list = [];
    return {
      fit() {
        const { W, side, before, b } = size; const r = chance(23); g.replaceChildren(); const n = Math.round(W / (side ? 74 : size.wide ? 62 : 33)); const under = before.ground - before.b - b.h / 2; // the free space below the new sign
        list = Array.from({ length: n }, (_, i) => { const x = ((i + 0.2 + r() * 0.6) / n) * W; const big = (side ? 17 : 10) + r() * (side ? 10 : 6); let high = (side ? 46 : 28) + r() * (side ? 92 : 46); if (Math.abs(x - clan.stem) < b.w / 2 + 44) high = Math.min(high, under - big * 1.15 - 20); return { x, big, high, lean: (r() - 0.5) * 22, turn: r() * 60, color: petals[Math.floor(r() * petals.length)] }; }).filter((f) => f.high > f.big + 4 && Math.abs(f.x + f.lean / 2 - clan.body[0]) > clan.body[1] * 1.15 + f.big + 8 && Math.abs(f.x + f.lean / 2 - clan.stem) > f.big + 20 && f.x > f.big + 20 && f.x < W - f.big - 20 && !garden.some((q) => Math.abs(f.x + f.lean / 2 - q.at) < q.w / 2 + f.big + 12)); // none that touches a root, the stem or the edge
        for (const f of list) { f.stem = make('path', g, { d: '' }); f.stem.paper = green; f.bud = make('g', g); for (const [d, fill, paper] of [[round, f.color, petal], [heart, '#fff6d8', core]]) make('path', f.bud, { d, fill }).paper = paper; f.late = (Math.abs(f.x - clan.other) / W) * 0.62; } this.was = '';
      },
      draw(w, dance) {
        const key = `${w} ${dance}`; const ground = size.before.ground; if (this.was === key) return; this.was = key; const calm = dance >= 1 ? 0 : 1 - dance;
        list.forEach((f, i) => { const t = spread(w, f.late, 0.3); const grown = ease.out(clamp(t * 1.5)); const open = Math.max(0, ease.spring(clamp(t * 2 - 1))); const sway = Math.sin(dance * 24 + i) * calm * 14; const [x, y] = [f.x + f.lean + sway, ground - f.high]; put(f.stem, 'fill', mix(tint().b, tint().year[4].cover, 0.4)); put(f.stem, 'd', grown > 0.02 ? strip([[f.x, ground + 5], [f.x, ground - f.high * 0.4], [x, ground - f.high * 0.6], [x, y]], 0, grown, (q) => lerp(6, 3.5, q)) : NONE); put(f.bud, 'transform', `translate(${x} ${y}) rotate(${f.turn + sway * 2}) scale(${(open * f.big) / 23})`); });
      },
    };
  },
};
