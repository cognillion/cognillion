// The places where the words grow, and what the sky turns into when two of them have met. Every pair names one of each in words.js.

// ---- What lies on the horizon ----
/** One dune after the other: a long side that the wind made, and a short, steep one behind the crest. */
const dunes = (list) => (x) => Math.max(0, ...list.map(({ at, high, left, right }) => { const v = x < at ? 1 - (at - x) / left : 1 - (x - at) / right; return v > 0 ? high * v ** (x < at ? 1.55 : 1.25) : 0; }));
const LANDS = {
  /** Soft hills; app.js draws them in three bows. */
  hills: {},
  /** A mountain with two tops, and a fire in the higher one. */
  volcano: {
    high: (ground) => Math.min(ground * 0.66, size.side ? 250 : size.wide ? 190 : 150), base: 0.16, sinks: 0.66, marks: [-0.27, -0.038, 0.02, 0.078],
    at: () => size.W * (size.wide ? 0.5 : word.dir === 'rtl' ? 0.3 : 0.7), wide: () => (size.wide ? Math.min(size.W * 0.36, 640) : size.W * 0.62),
    far(u) { const cone = (v, k) => Math.exp(-Math.abs(v) * k); return Math.max(Math.min(0.84, cone(u - 0.02, 3)) - 0.03 * clamp(1 - Math.abs(u - 0.02) / 0.05), 0.6 * cone(u + 0.27, 4.2)); },
    /** The side that's turned away from the morning, and what comes out at the top. */
    more(ground, high, storm) {
      const [cx, s] = [this.at(), this.wide()]; const y = (u) => ground - high * (this.base + (1 - this.base) * this.far(u)); const rim = 0.058; const list = [[cx + s * 0.02, y(0.02)]]; for (let i = 0; i <= 12; i++) { const u = 0.02 + rim + (i / 12) ** 1.6 * 0.9; list.push([cx + s * u, y(u)]); }
      const back = [[0.62, 0.1], [0.4, 0.2], [0.34, 0.16], [0.24, 0.34], [0.16, 0.38], [0.1, 0.56], [0.03, 0.6]].map(([u, v]) => [cx + s * u, ground - high * v]); put(parts.slope, 'd', `M${[...list, ...back].map((p) => p.map((q) => q.toFixed(1)).join(' ')).join('L')}Z`);
      const top = y(0.02); const r = s * rim; const x = cx + s * 0.02; const runs = clamp(storm * 1.5 - 0.4); put(parts.crater, 'd', `M${x - r * 0.86} ${top - 4}Q${x - r * 0.2} ${top + 1} ${x + r * 0.86} ${top - 4}Q${x + r * 0.5} ${top + 4 + storm * 5} ${x + r * 0.1} ${top + 5 + storm * 7}Q${x - r * 0.5} ${top + 5 + storm * 5} ${x - r * 0.86} ${top - 4}Z${runs ? strip([[x + r * 0.05, top + 3], [x + r * 0.7, top + high * 0.16], [x - r * 0.2, top + high * 0.26], [x + r * 0.8, top + high * 0.46]], 0, runs, (t) => lerp(r * 0.2, 3, t)) : ''}`);
      const way = word.dir === 'rtl' ? -1 : 1; const k = size.side ? 1 : 0.66; put(parts.plume, 'd', strip([[cx + s * 0.02, top + 6], [cx + way * 4, top - 40 * k], [cx + way * 74 * k, top - 30 * k], [cx + way * 130 * k, top - 84 * k]], 0, 1, (t) => lerp(r * 0.9, 46 * k * (1 + storm * 0.9), t)));
      parts.mouth = [cx + s * 0.02, top, r];
    },
  },
  /** Sand, as far as one can see. */
  dunes: {
    high: (ground) => Math.min(ground * 0.34, size.side ? 128 : 78), base: 0.3, marks: [0.2, 0.56, 0.95, 0.37, 0.83], at: () => (word.dir === 'rtl' ? size.W : 0), wide: () => (word.dir === 'rtl' ? -size.W : size.W),
    far: dunes([{ at: 0.2, high: 0.82, left: 0.34, right: 0.17 }, { at: 0.56, high: 1, left: 0.33, right: 0.17 }, { at: 0.95, high: 0.74, left: 0.32, right: 0.2 }]),
    near: dunes([{ at: 0.37, high: 1, left: 0.5, right: 0.22 }, { at: 0.83, high: 0.8, left: 0.34, right: 0.24 }]),
    more(ground, high) {
      const [x0, s] = [this.at(), this.wide()]; const y = (u) => ground - high * (this.base + (1 - this.base) * this.far(u)); let d = '';
      for (const [at, right] of [[0.2, 0.17], [0.56, 0.17], [0.95, 0.2]]) { const list = Array.from({ length: 9 }, (_, i) => at + (right * i) / 8); const low = ground - high * 0.18; d += `M${list.map((u) => `${(x0 + s * u).toFixed(1)} ${y(u).toFixed(1)}`).join('L')}L${(x0 + s * (at + right)).toFixed(1)} ${low.toFixed(1)}Q${(x0 + s * (at + right * 0.1)).toFixed(1)} ${(low - high * 0.1).toFixed(1)} ${(x0 + s * (at + right * 0.14)).toFixed(1)} ${lerp(y(at), low, 0.45).toFixed(1)}Q${(x0 + s * (at + right * 0.02)).toFixed(1)} ${lerp(y(at), low, 0.2).toFixed(1)} ${(x0 + s * at).toFixed(1)} ${y(at).toFixed(1)}Z`; }
      put(parts.slope, 'd', d);
    },
  },
};

// ---- What the sky turns into ----
/** Drawings like those on the walls of Pompeii, each in a box from -1 to 1. Every line is a bow: where it starts, two points that pull it, and where it ends. */
const SCRATCHES = {
  ship: [[-0.95, 0.28, -0.6, 0.85, 0.55, 0.85, 0.98, 0.12], [-0.95, 0.28, -0.3, 0.36, 0.4, 0.34, 0.98, 0.12], [0.02, 0.32, 0, -0.1, 0.02, -0.5, 0, -0.95], [0.02, -0.86, 0.5, -0.8, 0.78, -0.4, 0.6, 0.02], [0.6, 0.02, 0.4, -0.12, 0.2, -0.1, 0.04, 0], [-0.5, 0.52, -0.56, 0.7, -0.62, 0.8, -0.7, 0.92], [-0.2, 0.62, -0.24, 0.76, -0.3, 0.88, -0.38, 0.99], [0.12, 0.62, 0.1, 0.76, 0.04, 0.88, -0.04, 0.99], [0.44, 0.54, 0.42, 0.7, 0.38, 0.84, 0.3, 0.96]],
  bird: [[-0.95, 0.2, -0.4, -0.32, 0.1, -0.3, 0.36, -0.34], [0.36, -0.34, 0.4, -0.72, 0.78, -0.72, 0.78, -0.42], [0.78, -0.42, 0.76, -0.1, 0.56, 0.5, -0.02, 0.48], [-0.02, 0.48, -0.4, 0.46, -0.66, 0.3, -0.95, 0.2], [0.76, -0.5, 0.86, -0.46, 0.92, -0.42, 1, -0.4], [1, -0.4, 0.92, -0.36, 0.86, -0.32, 0.77, -0.32], [-0.5, 0.06, -0.2, 0.3, 0.1, 0.26, 0.3, 0.02], [0, 0.48, 0, 0.66, 0.02, 0.78, 0, 0.94], [0.22, 0.42, 0.24, 0.62, 0.26, 0.76, 0.24, 0.92], [0.56, -0.5, 0.6, -0.54, 0.64, -0.5, 0.6, -0.46]],
  face: [[0.14, -0.9, -0.2, -0.94, -0.36, -0.7, -0.34, -0.44], [-0.34, -0.44, -0.56, -0.16, -0.94, 0, -0.84, 0.14], [-0.84, 0.14, -0.7, 0.2, -0.52, 0.12, -0.4, 0.16], [-0.4, 0.16, -0.58, 0.22, -0.56, 0.32, -0.42, 0.34], [-0.42, 0.34, -0.56, 0.38, -0.52, 0.5, -0.36, 0.52], [-0.36, 0.52, -0.5, 0.82, -0.16, 0.9, 0.08, 0.76], [0.08, 0.76, 0.1, 0.9, 0.12, 0.94, 0.1, 1.06], [0.14, -0.9, 0.74, -0.86, 0.82, -0.2, 0.54, 0.3], [0.54, 0.3, 0.5, 0.6, 0.54, 0.84, 0.62, 1.06], [-0.2, -0.3, -0.1, -0.4, 0.02, -0.38, 0.08, -0.28], [0.3, -0.16, 0.5, -0.2, 0.5, 0.12, 0.32, 0.1], [0.04, -0.88, 0.1, -0.7, 0.24, -0.62, 0.4, -0.64], [0.4, -0.82, 0.46, -0.6, 0.58, -0.5, 0.7, -0.5]],
  letters: [[-1, 0.5, -0.9, 0.1, -0.84, -0.2, -0.78, -0.5], [-0.78, -0.5, -0.7, -0.2, -0.64, 0.1, -0.56, 0.5], [-0.8, 0, -0.78, 0.1, -0.76, 0.2, -0.74, 0.3], [-0.34, -0.5, -0.34, -0.2, -0.34, 0.2, -0.36, 0.5], [-0.34, -0.5, 0.02, -0.54, 0.02, -0.06, -0.34, -0.06], [-0.34, -0.06, 0.1, -0.08, 0.1, 0.54, -0.36, 0.5], [0.56, -0.44, 0.16, -0.66, 0.16, 0.66, 0.56, 0.42], [0.8, -0.5, 0.8, -0.2, 0.8, 0.2, 0.78, 0.5], [0.8, -0.5, 1.2, -0.5, 1.24, 0.46, 0.78, 0.5]],
};
/** What has been scratched into a wall today, for each pair. It's still there when somebody comes back. */
const SCRAWLS = {};
/** A line that somebody draws by hand, as rough as all the others, and rounder than the points it's made of. */
function scrawl(list, wide) {
  const p = []; for (let i = 0; i < list.length; i++) { const [a, b] = [list[i], list[i + 1]]; if (!i || !b) { p.push(a); continue; } const o = list[i - 1]; const [m, n] = [[(o[0] + a[0]) / 2, (o[1] + a[1]) / 2], [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]]; const many = Math.max(2, Math.min(9, Math.ceil(Math.hypot(n[0] - m[0], n[1] - m[1]) / 5))); for (let k = i > 1 ? 1 : 0; k <= many; k++) { const t = k / many; const u = 1 - t; p.push([u * u * m[0] + 2 * u * t * a[0] + t * t * n[0], u * u * m[1] + 2 * u * t * a[1] + t * t * n[1]]); } }
  if (p.length < 2) p.push([p[0][0] + 2, p[0][1] + 2]); const n = p.length; const q = new Float32Array(n * 4); const end = q.length - 2;
  for (let i = 0; i < n; i++) { const [a, b] = [p[Math.max(0, i - 1)], p[Math.min(n - 1, i + 1)]]; const [x, y] = p[i]; const [dx, dy] = [b[0] - a[0], b[1] - a[1]]; const w = ((wide / 2) * (i && i < n - 1 ? 1 : 0.5) + ROUGH[i % 19] * 0.8) / (Math.hypot(dx, dy) || 1); q[i * 2] = x + dy * w; q[i * 2 + 1] = y - dx * w; q[end - i * 2] = x - dy * w; q[end - i * 2 + 1] = y + dx * w; }
  return new Outline([q]);
}
/** How far from the middle the notes beside the root begin and end, when it's out, and how far below the flower they are. */
function notes() {
  const { tap, side, wide, after } = size; const low = size.H - (side ? 34 : wide ? 215 : 255); const room = clamp((low - 8 - after.crown - (wide ? 56 : 42)) / tap.h); const [tw, th] = [tap.w * room, tap.h * room]; const loop = side ? 60 : wide ? 76 : 34; const deep = low - 8 - th * 0.87 - after.crown; const p = [[9, -6], [9 + loop, deep * 0.62], [tw * 0.29 + loop * 0.8, deep * 0.54], [tw * 0.29, deep + 3]];
  const wides = [word.a.knot, word.b.knot].map(([x, y]) => { const e = document.createElement('div'); e.className = 'knot'; e.style.visibility = 'hidden'; e.innerHTML = `${x}<small>${y}</small>`; stage.append(e); const w = e.offsetWidth; e.remove(); return w; });
  const near = Math.max(curve(p, 0.45)[0] + tw * 0.12 + (side ? 34 : wide ? 28 : 20), curve(p, 0.55)[0] + (wide ? 38 : 29)); return [near, near + Math.max(...wides), curve(p, 0.45)[1]];
}
/** An eye blinks now and then, as long as it's there. */
function blinks() { if (still) return; const mine = parts.scene; if (mine.lives) return; mine.lives = true; const once = () => { if (parts.scene !== mine || now.picture < 1) return; now.blink = 0; to({ blink: 1 }, 300, ease.even); later(3400 + Math.random() * 4200, once); }; later(2600, once); }
const PICTURES = {
  /** Flames, one inside the other: Codex's, a little sharper. They unfold one after the other, from the root outwards. */
  embers(g, c) {
    const r = Math.max(size.W, size.H) * 1.2; const rings = []; for (let i = 12; i > 0; i--) { const s = (i * r) / 10; const e = patch(g, c.tones[i % 3], flame(s, i > 1 ? s * ((i - 1) / i) * 0.94 : 0)); e.paper = sheet(4 + i * 6); rings.push([e, i]); }
    let [lookX, lookY, at] = [0, 0, 0]; const show = () => { for (const [e, i] of rings) put(e, 'transform', `translate(${(-lookX * i * 2.1).toFixed(2)} ${(-lookY * i * 1.2).toFixed(2)}) scale(${ease.both(clamp(at * 1.7 - (i - 1) * 0.058)).toFixed(4)})`); };
    return { draw(t, mid, crown) { at = t; put(g, 'transform', `translate(${mid} ${crown}) scale(${Light.on ? 1 : lerp(0.3, 1, t)})`); if (Light.on) show(); },
      /** One looks down a tunnel of fire, and the rings move against each other. */
      look(x, y) { lookX = x; lookY = y; if (at) show(); } };
  },
  /** An eye, so near that it fills the sky. It opens while its line of kohl is drawn, it looks where the pointer is, and sometimes it blinks. */
  eye(g, c) {
    const { W, H, side, wide } = size; const cx = W / 2; const cy = size.after.crown + (side ? 12 : 6); const moves_ = hovers ? 0.11 : 0; let r = side ? Math.min(300, H * 0.36, W * 0.17) : wide ? Math.min(220, H * 0.26) : Math.min(W * 0.41, 176); const [near, out, down_] = notes(); { const down = down_; while (r < W * 0.6 && Math.sqrt(Math.max(0, (r * 0.93) ** 2 - (down - cy + size.after.crown) ** 2)) - r * moves_ < out + 12) r += 3; } /* so large that the notes beside the root lie inside its dark ring */ const far = side ? W * 0.79 : W * (wide ? 0.57 : 0.64);
    const [high, deep] = [cy - (side ? 26 : 20), side ? (H - cy) * 1.4 : lowest() - cy + 50]; const way = wayOf(); const kohl = dark ? '#0d0a24' : '#1e1a40'; const r_ = chance(41); const N = wide ? 52 : 34;
    const white = make('rect', g, { width: '100%', height: '100%', fill: c.tones[1] }); white.paper = sheet(4); const ball = make('g', g); const disc = (k, fill, z) => { make('circle', ball, { r: r * k, fill }).paper = sheet(z); };
    /** Fine rays between two distances from the middle, as in a real iris. */
    const rays = (many, from, till, wild, fill, z) => { let d = ''; for (let i = 0; i < many; i++) { const a = ((i + r_() * 0.7) * Math.PI * 2) / many; const b = (Math.PI / many) * (0.35 + r_() * 0.4); const [p, q] = [r * (from + r_() * wild * 0.5), r * (till - r_() * wild)]; d += `M${(Math.cos(a - b) * p).toFixed(1)} ${(Math.sin(a - b) * p).toFixed(1)}L${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}L${(Math.cos(a + b) * p).toFixed(1)} ${(Math.sin(a + b) * p).toFixed(1)}Z`; } patch(ball, fill, d).paper = sheet(z); };
    const [edge, main, pale_, deep_, gold] = dark ? ['#0f4a52', '#2b7f80', '#46a09a', '#1f686c', '#c9983c'] : ['#2f8079', '#78c8b6', '#a9e0d0', '#58ad9e', '#f0c565']; disc(1, edge, 7); disc(0.93, main, 9); rays(56, 0.4, 0.93, 0.3, deep_, 10); rays(44, 0.4, 0.84, 0.3, pale_, 11); rays(30, 0.34, 0.58, 0.2, gold, 12); make('circle', ball, { r: Math.min(r * 0.4, Math.hypot(near, Math.max(0, down_ - 24)) - 14), fill: kohl }).paper = black(2);
    const spark = make('g', g); { /* the sky is mirrored in it */ const at = (a, k) => [-Math.cos(a) * k * r, -Math.sin(a) * k * r]; for (const [p, q, k, w] of [[0.06, 0.4, 0.7, 0.085], [0.47, 0.53, 0.7, 0.06]]) { const list = Array.from({ length: 17 }, (_, i) => { const t = i / 16; const fat = Math.sqrt(Math.max(0, 1 - (2 * t - 1) ** 2)) * w; return [lerp(p, q, t), fat]; }); make('path', spark, { fill: '#ffffff', d: `M${[...list.map(([a, f]) => at(a, k + f / 2)), ...list.reverse().map(([a, f]) => at(a, k - f / 2))].map((x) => x.map((y) => y.toFixed(1)).join(' ')).join('L')}Z` }).paper = sheet(13, 0, 0.9); } }
    const [upper, lower] = [0, 1].map(() => { const e = make('path', g, { fill: c.tones[0] }); e.paper = sheet(26); return e; }); const shadow = make('path', g, { fill: c.tones[2] }); shadow.paper = sheet(29); const line = make('path', g, { fill: kohl }); line.paper = black(32); const lashes = make('path', g, { fill: kohl }); lashes.paper = black(36);
    const places = (side ? [0.085, 0.125, 0.165, 0.205, 0.245] : wide ? [0.07, 0.12, 0.17, 0.22] : [0.03, 0.1, 0.17]).flatMap((u) => [u * W, (1 - u) * W]); const long = side ? 50 : wide ? 36 : 22; const thick = side ? 25 : wide ? 18 : 12; const curve_ = (x) => Math.max(0, 1 - Math.abs((x - cx) / far) ** 2.1); let [was, lookX, lookY] = ['', 0, 0];
    const look = () => { put(ball, 'transform', `translate(${(cx + lookX * r * moves_).toFixed(1)} ${(cy + lookY * r * moves_ * 0.7).toFixed(1)})`); put(spark, 'transform', `translate(${(cx + lookX * r * moves_ * 0.5).toFixed(1)} ${(cy + lookY * r * moves_ * 0.35).toFixed(1)})`); };
    return {
      draw(t) {
        const shut_ = now.blink < 1 ? Math.abs(now.blink * 2 - 1) : 1; const key = `${t} ${shut_}`; if (was === key) return; was = key; look(); fade(white, clamp(t * 6)); fade(ball, t > 0.22 ? 1 : 0); fade(spark, t > 0.34 ? 1 : 0); const open = ease.both(clamp((t - 0.21) / 0.67)) * ease.both(shut_); const inked = ease.both(clamp((t - 0.06) / 0.6));
        const at = (x) => cy - high * open * curve_(x); const xs = Array.from({ length: N + 1 }, (_, i) => -30 + ((W + 60) * i) / N); const rise = clamp(t * 4.7); // the lids come down from above and up from below, and meet. Only then there's an eye behind them
        const up_ = xs.map((x) => [x, lerp(-80, at(x), rise)]); put(upper, 'd', below(up_, -120)); put(lower, 'd', below(xs.map((x) => [x, lerp(H + 80, cy + deep * open * curve_(x) + 2, rise)]), H + 120));
        const brush = (x) => clamp((inked * 1.2 - (way > 0 ? x / W : 1 - x / W)) * 7); const wide_ = (x) => thick * (0.35 + 0.65 * curve_(x)) * brush(x); put(line, 'd', inked > 0 ? below(up_.map(([x, y]) => [x, y - wide_(x) * 0.3]), up_.map(([x, y], i) => y + wide_(x) * 0.7 + Math.sin(i * 2.7) * 0.9 * brush(x))) : NONE);
        put(shadow, 'd', below(up_.map(([x, y]) => [x, y - wide_(x) * 0.3 - (long + 14) * curve_(x) ** 0.5 * open]), up_.map(([, y]) => y))); let d = NONE; for (const x of places) { const g_ = brush(x) * clamp(t * 2 - 1); if (g_ < 0.02) continue; const y = at(x); const s = x < cx ? -1 : 1; const k = long * g_; const lean = 0.3 + Math.abs((x - cx) / W) * 0.9; d = d.plus(strip([[x, y + 2], [x + s * k * lean * 0.25, y - k * 0.45], [x + s * k * lean * 0.7, y - k * 0.75], [x + s * k * lean * 1.25, y - k * 0.95]], 0, 1, (q) => lerp(thick * 0.42, 1.5, q))); } put(lashes, 'd', d);
      },
      look(x, y) { lookX = Math.max(-1, Math.min(1, x * 1.25)); lookY = Math.max(-1, Math.min(1, y * 1.15)); look(); },
      live: blinks,
    };
  },
  /** A wall in Pompeii: red plaster with a broken edge, and whatever people scratched into it. */
  wall(g, c) {
    const { W, H, side, wide } = size; const low = lowest(); const r = chance(12); const n = 26; const edge = Array.from({ length: n + 1 }, (_, i) => { const u = i / n; const away = Math.abs(u - 0.5) * 2; return [u * W, low * (0.015 + 0.13 * away ** 2.2) + (r() - 0.5) * (side ? 30 : 17) + (u > 0.7 ? low * 0.03 : 0)]; });
    const back = make('g', g); const wall = patch(back, c.tones[0], `M-20 ${H + 40}L-20 ${edge[0][1]}L${edge.map((p) => p.map((q) => q.toFixed(1)).join(' ')).join('L')}L${W + 20} ${edge[n][1]}L${W + 20} ${H + 40}Z`); wall.paper = sheet(12);
    /** Where the plaster has fallen off, the bricks show. */
    const bare = (x, y, s, seed) => {
      const q = chance(seed); const [bw, bh, gap] = side ? [44, 15, 4] : [26, 9, 3]; const ring = Array.from({ length: 13 }, (_, i) => { const a = (i * Math.PI * 2) / 13; const k = s * (0.86 + q() * 0.3); return [x + Math.cos(a) * k * 1.5, y + Math.sin(a) * k]; });
      patch(back, mix(c.tones[2], '#1c0b12', 0.34), `M${ring.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')}Z`).paper = sheet(5); let d = '';
      for (let j = -9; j < 10; j++) for (let i = -6; i < 7; i++) { const bx = x + (i + (j & 1) * 0.5) * (bw + gap); const by = y + j * (bh + gap); if (Math.hypot((Math.abs(bx - x) + bw * 0.42) / (1.5 * s), (Math.abs(by - y) + bh * 0.4) / s) > 0.9 + q() * 0.14) continue; const [a, b, e, f] = [q() * 3, q() * 2, q() * 3, q() * 2]; d += `M${(bx - bw / 2 + a).toFixed(1)} ${(by - bh / 2 + b).toFixed(1)}L${(bx + bw / 2 - e).toFixed(1)} ${(by - bh / 2 + f).toFixed(1)}L${(bx + bw / 2 - a).toFixed(1)} ${(by + bh / 2 - b).toFixed(1)}L${(bx - bw / 2 + e).toFixed(1)} ${(by + bh / 2 - f).toFixed(1)}Z`; }
      if (d) patch(back, mix(c.tones[1], '#d08a5c', 0.3), d).paper = sheet(10);
    };
    for (const [x, y, s, seed] of side ? [[0.012, 0.44, 70, 3], [0.99, 0.54, 84, 5]] : [[0, 0.3, 30, 3], [1, 0.42, 34, 5]]) bare(x * W, y * low, s, seed);
    const first = word.dir === 'rtl' ? 1 : -1; const half = [size.a.w, size.b.w].map((w) => w + 14 + 34); const end = Math.max(150, size.after.crown + 40); // the free places are beside the signs, and above what's said
    const room = [-1, 1].map((s) => { const own = s === first ? half[0] : half[1]; return [W / 2 + s * (own + (W / 2 - own - (wide ? 70 : 6)) / 2), (W / 2 - own - (wide ? 70 : 6)) / 2]; }); const list = [];
    if (wide) { const k = Math.min(88, (end - 80) * 0.27); for (const [s, one, two] of [[0, 'ship', 'bird'], [1, 'face', 'letters']]) { const [x, h] = room[s]; if (h > k * 2.3) { list.push([one, x - h * 0.47, 76 + k * 1.15, k, -4], [two, x + h * 0.5, end - k * 1.3, k * 0.72, 5]); } else if (h > 46) { const m = Math.min(h * 0.9, k); list.push([one, x, 62 + m * 1.1, m, -4], [two, x, 62 + m * 3.3, m * 0.8, 4]); } } }
    else { const y = (size.after.b + size.b.h / 2 + size.after.crown) / 2; list.push(['bird', W * 0.14, y + 2, Math.min(30, W * 0.075), -5], ['letters', W * 0.85, y, Math.min(28, W * 0.07), 5]); }
    const lines = []; list.forEach(([name, x, y, k, lean], i) => { const host = make('g', g); host.$at = `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${lean})`; put(host, 'transform', host.$at); SCRATCHES[name].forEach((q, j) => { const e = make('path', host, { fill: c.scratch }); e.paper = parts.scratch; lines.push([e, q, k, 0.5 + i * 0.07 + j * 0.028]); }); });
    const thick = side ? 4.6 : wide ? 3.8 : 2.6; let was = -1;
    // Whoever plays has a pen here too: the graphium. What's scratched with it stays on the wall.
    const own = make('g', g); const strokes = []; const line = (list) => { const e = make('path', own, { fill: c.scratch }); e.paper = parts.scratch; if (list.length) put(e, 'd', scrawl(list, thick)); const one = { e, list }; strokes.push(one); return one; }; const kept_ = (SCRAWLS[word.name] ??= []); kept_.forEach(line); let now_ = null; let tip = null; let down = false; let heard = 0; const [blade, shaft, dark_, flat] = ['M0 0L-2.6 -13L2.6 -13Z', 'M-2.6 -12L-3.8 -74L3.8 -74L2.6 -12Z', 'M0.6 -2L2.6 -13L3.8 -74L1.2 -74L0.8 -13Z', 'M-3.8 -72L-7.5 -80L-7 -101L7 -100L7.5 -80L3.8 -72Z'].map((d) => Light.mesh(d));
    return { pen(at, pressed) {
      const free = !!at && at[1] < low - 6; tip = free ? at : null; down = free && pressed; if (!down) { now_ = null; return free; }
      if (!now_ || now_.list.length > 220) { const last = now_?.list.at(-1); now_ = line(last ? [last] : []); kept_.push(now_.list); if (strokes.length > 60) { strokes.shift().e.remove(); kept_.shift(); } }
      const last = now_.list.at(-1); if (last && Math.hypot(at[0] - last[0], at[1] - last[1]) < 4) return true; now_.list.push([...at]); put(now_.e, 'd', scrawl(now_.list, thick)); const time = performance.now(); if (time - heard > 110) { heard = time; Sound.wake(); Sound.scrape(0.12); Air.burst('dust', at[0], at[1], 2, [c.tones[1], c.scratch], 5); } return true;
    },
    tool() { if (!tip || !hovers || now.picture < 1) return; const k = size.side ? 1.2 : 1; const m = Light.times([1, 0, 0, 1, tip[0], tip[1] - (down ? 0 : 5)], Light.times(Light.turned(34), [k, 0, 0, k, 0, 0])); for (const [x, color] of [[flat, '#c79a55'], [shaft, '#d8ae68'], [dark_, '#9a7038'], [blade, '#e6dccb']]) Light.add(x, m, color, 1, parts.trowel); },
    draw(t) { if (was === t) return; was = t; const up_ = ease.out(clamp(t / 0.55)); put(back, 'transform', `translate(0 ${((1 - up_) * (H + 30)).toFixed(1)})`); for (const [e, q, k, from] of lines) { const s = ease.both(clamp((t - from) / 0.12)); put(e, 'd', s > 0 ? strip([[q[0] * k, q[1] * k], [q[2] * k, q[3] * k], [q[4] * k, q[5] * k], [q[6] * k, q[7] * k]], 0, s, (x) => lerp(thick, thick * 0.5, x)) : NONE); } } };
  },
  /** Smoke comes out of the root and fills the sky, and something in it looks back. */
  smoke(g, c) {
    const { W, side, wide } = size; const night = make('rect', g, { width: '100%', height: '100%', fill: c.tones[2] }); night.paper = sheet(2); const layers = Array.from({ length: 6 }, (_, i) => { const e = make('path', g, { fill: c.tones[[2, 0, 1, 0, 1, 1][i]] }); e.paper = sheet(6 + i * 7, 0.01); return e; });
    const r = side ? 74 : wide ? 54 : 25; const away = wide ? Math.min(W / 2 - r - 40, Math.max(size.a.w, size.b.w) + r + (side ? 90 : 36)) : W / 2 - r - 14; const beside = wide && W / 2 - r - 40 >= Math.max(size.a.w, size.b.w) + r + 30; /* else a sign would cover half an eye */ const high = beside ? size.before.a + 20 : (size.after.b + size.b.h / 2 + size.after.crown) / 2; const eyes = [-1, 1].map((s) => {
      const host = make('g', g); host.at = [W / 2 + s * away, high, s]; const white = make('path', host, { fill: '#ffe7a3', d: `M${-r} ${r * 0.14}Q${-r * 0.3} ${-r * 0.78} ${r} ${-r * 0.3}Q${r * 0.42} ${r * 0.62} ${-r} ${r * 0.14}Z` }); white.paper = sheet(54, 0, 0.72); const ball = make('path', host, { fill: c.tones[2], d: `M0 ${-r * 0.42}Q${r * 0.2} 0 0 ${r * 0.34}Q${-r * 0.2} 0 0 ${-r * 0.42}Z` }); ball.paper = sheet(56, 0.9); return { host, ball };
    });
    let [lookX, lookY] = [0, 0]; const ground = () => lowest();
    return {
      draw(t, mid) {
        fade(night, clamp(t * 2.2)); const from = ground() + 4;
        layers.forEach((e, i) => { const S = ease.out(clamp(t * 1.15 - i * 0.03)) * 1.18; if (S < 0.02) return put(e, 'd', NONE); const N = 22; const left = []; const right = []; for (let k = 0; k <= N; k++) { const s = (k / N) * S; const x = mid + Math.sin(s * 4.2 + i * 1.1 + 0.4) * W * 0.045 * s * (i % 2 ? 1 : -1); const w = (wide ? 0.1 : 0.16) * W * (1 - i * 0.1) + W * 0.5 * s ** 1.25 * (1 - i * 0.15) * (1 + 0.13 * Math.sin(s * 11 + i * 2.1)); const cap = Math.sqrt(Math.max(0, 1 - (k / N) ** 7)); left.push(x - w * cap, from - s * from); right.unshift(x + w * cap, from - s * from); } put(e, 'd', new Outline([Float32Array.from([...left, ...right])])); });
        const open = ease.spring(clamp((t - 0.72) / 0.28)) * (now.blink < 1 ? Math.abs(now.blink * 2 - 1) : 1); for (const { host, ball } of eyes) { const [x, y, s] = host.at; fade(host, t > 0.725 ? 1 : 0); put(host, 'transform', `translate(${x} ${y}) scale(${s} ${Math.max(0.001, open).toFixed(3)})`); put(ball, 'transform', `translate(${(s * lookX * r * 0.34).toFixed(1)} ${(lookY * r * 0.12).toFixed(1)})`); }
      },
      /** It follows the pointer. */
      look(x, y) { lookX = Math.max(-1, Math.min(1, x * 1.4)); lookY = Math.max(-1, Math.min(1, y * 1.3 + 0.4)); for (const { host, ball } of eyes) put(ball, 'transform', `translate(${(host.at[2] * lookX * r * 0.34).toFixed(1)} ${(lookY * r * 0.12).toFixed(1)})`); },
      /** It blinks now and then, as long as it's there. */
      live: blinks,
    };
  },
};
// How much of the daylight is left in a picture (shade), and how far the light of the root loses its own color there (tame), where that isn't as usual
PICTURES.eye.light = { shade: 0.64, tame: 0.75 }; PICTURES.eye.dark = { tame: 0.6 };
