// What happens by itself. When something has been found, a packet of light runs through the roots to where it belongs, like a letter through a cable of glass.
// Nothing here ever decides how the game goes on. Without the light, or for somebody who doesn't like things to move, it simply isn't there.
const Pulse = (() => {
  let list = []; const long = (p) => Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1]) + Math.hypot(p[2][0] - p[1][0], p[2][1] - p[1][1]) + Math.hypot(p[3][0] - p[2][0], p[3][1] - p[2][1]);
  return {
    get many() { return list.length; },
    /** `way` gives the curves that it runs along, one after the other, each as [curve, from, to]: it's asked in every frame, because the picture may move. `then`: what happens when it arrives. */
    send(way, ms, { color = '#fff4d2', wide = 1, then } = {}) { if (then) later(ms, then); if (still || !Light.on) return; list.push({ way, ms: ms / speed, from: performance.now(), color, wide, head: null }); awake(ms / speed + 60); },
    step() {
      const host = parts.packets; if (!host || (!list.length && !host.children.length)) return; const time = performance.now(); list = list.filter((x) => time - x.from < x.ms); while (host.children.length < list.length) make('path', host); while (host.children.length > list.length) host.lastChild.remove();
      list.forEach((x, i) => {
        const e = host.children[i]; const curves = x.way()?.filter(([p]) => p) ?? []; if (!curves.length) { put(e, 'd', NONE); x.head = null; return; } const longs = curves.map(([p, a, b]) => long(p) * Math.abs(b - a)); const all = longs.reduce((a, b) => a + b, 0); const size_ = Math.min(all * 0.4, size.side ? 96 : 54); const t = ease.both(clamp((time - x.from) / x.ms) * 0.5 + 0.25) * 1.143 - 0.0714; const head = clamp(t) * (all + size_); const thick = (size.side ? 8.5 : 5.5) * x.wide; let d = NONE; let sum = 0; x.head = null;
        curves.forEach(([p, a, b], n) => { const l = longs[n]; const [q, z] = [(head - size_ - sum) / l, (head - sum) / l].map(clamp); if (z > q) d = d.plus(strip(p, lerp(a, b, q), lerp(a, b, z), (v) => { const at = sum_(n) + (Math.abs(v - a) / Math.abs(b - a)) * l; return thick * Math.sin(Math.PI * clamp((at - head + size_) / size_)) ** 0.6; })); const mid = head - size_ * 0.35 - sum; if (!x.head && mid >= 0 && mid <= l) x.head = curve(p, lerp(a, b, mid / l)); sum += l; });
        function sum_(n) { let s = 0; for (let k = 0; k < n; k++) s += longs[k]; return s; }
        put(e, 'd', d); put(e, 'fill', x.color);
      });
    },
    lights: () => list.filter((x) => x.head).map((x) => ({ x: x.head[0], y: x.head[1], r: size.side ? 46 : 30, power: 1.15 * x.wide, color: '#ffdf9a' })),
    stop() { list = []; parts.packets?.replaceChildren(); },
  };
})();
/** From the shared root up to one of the two signs, and the same way back. */
const upTo = (side) => () => [[size[`way-${side}`], 1, 0], [size[`post-${side}`], 1, 0]]; const downFrom = (side) => () => [[size[`post-${side}`], 0, 1], [size[`way-${side}`], 0, 1]];

/** Who lives there. When it has been quiet for a while, somebody passes by: one at a time, and at most once for every question. Whoever does something in the meantime makes them hurry.
 *  They're painted straight into the light, and while only they move the picture is painted 30 times a second, which a small phone can do. */
const Life = (() => {
  const wants = ask.get('guest'); const came = new Set(); let guest = null; let waits = ''; let marching = null; const host = document.createElementNS(SVG, 'g'); const line = () => { const e = make('path', host); return e; }; const [trench, body, belt] = [line(), line(), line()];
  const at = (x, y, k = 1, turn_ = 0, kx = k) => Light.times([1, 0, 0, 1, x, y], Light.times(Light.turned(turn_), [kx, 0, 0, k, 0, 0])); const oval = (m, x, y, rx, ry) => Light.times(m, [rx, 0, 0, ry, x, y]); const grown = () => (size.side ? 1.6 : size.wide ? 1.3 : 1.1);
  /** The top of the soil at one place. */
  const rim = (x) => { const r = size.rim; if (!r) return size.ground; const i = Math.max(0, Math.min(11, Math.floor((x / size.W) * 12))); return lerp(r[i][1], r[i + 1][1], clamp((x / size.W) * 12 - i)); };
  const stems = () => ['a', 'b'].map((s) => size[`post-${s}`]?.[3][0]).filter((x) => x !== undefined);
  /** The widest stretch of ground where nothing stands. */
  function gap(walls) { const { W } = size; const all = [...walls, ...stems().map((x) => [x - 24, x + 24]), ...garden.map((g) => [g.at - g.w / 2 - 12, g.at + g.w / 2 + 12]), [W, W]].sort((p, q) => p[0] - q[0]); let best = [0, 0]; let end = 0; for (const [l, r] of all) { if (l - end > best[1] - best[0]) best = [end, l]; end = Math.max(end, r); } return best; }

  // ---- A mole ----
  const [head, snout, paw] = ['M-15 9C-19 -9 -12 -26 0 -28C12 -26 19 -9 15 9Z', 'M-5.5 -19C-6 -27 -3 -32 0 -32C3 -32 6 -27 5.5 -19C4 -14 -4 -14 -5.5 -19Z', 'M-23 5C-27 -4 -23 -11 -19 -9L-17.5 -13L-15 -9.5L-12.5 -12L-11 -8C-9 -4 -10 2 -12 6Z'].map((d) => Light.mesh(d)); const fur = ['#54424f', '#f0a79c']; const heap = () => (season('thick') > 12 ? [season('cover'), season('cover'), tint().stone] : [tint().earth, tint().stone]);
  const mole = {
    ms: 9800,
    start() { const { W } = size; const [l, r] = gap(size.side || size.wide ? [[W / 2 - (parts.pit?.half ?? 0) - 20, W / 2 + (parts.pit?.half ?? 0) + 20]] : []); if (r - l < 66 * grown()) return null; const x = (l + r) / 2; const way = x < W / 2 ? 1 : -1; return { x, way, from: way > 0 ? -30 : W + 30, dug: 0 }; },
    step(g, t, dt) { const p = clamp(t / 0.5); const steps = 7; const n = Math.floor(p * steps); g.now = lerp(g.from, g.x, (n + ease.both(clamp((p * steps - n) * 1.25))) / steps); if (n > g.dug && g.now > 10 && g.now < size.W - 10) { g.dug = n; Air.burst('soil', g.now, rim(g.now) - 8, 3, heap(), 14); } if (t > 0.57 && !g.out) { g.out = true; Air.burst('soil', g.x, rim(g.x) - 12, 9, heap(), 22); Sound.peep(); } },
    paint(g, t) {
      const k = grown(); const sinks = clamp((t - 0.9) / 0.1); const high = 15 * k * (1 - sinks); const wide = 23 * k; const up = ease.spring(clamp((t - 0.57) / 0.07)) * (1 - ease.both(clamp((t - 0.84) / 0.05))); const y = rim(g.now);
      if (up > 0.02) { const nods = Math.sin(t * 90) * 5 * (t > 0.66 && t < 0.8 ? 1 : 0) + Math.sin(t * 23) * 7; const m = at(g.now, y - 6 * k + (1 - up) * 9 * k, k * up, nods, k); Light.add(head, m, fur[0], 1, sheet(33, 0.6)); Light.add(snout, Light.times(m, [1, 0, 0, 1, Math.sin(t * 190) * 0.9, 0]), fur[1], 1, sheet(37, 0.4)); for (const s of [1, -1]) Light.add(Light.ROUND, oval(m, s * 5.4, -12.5, 1.3, 1.5), '#1d1420', 1, sheet(36)); const q = at(g.now, y - 5 * k + (1 - up) * 6 * k, k * up, 0, k); for (const s of [1, -1]) Light.add(paw, Light.times(q, [s, 0, 0, 1, 0, 0]), fur[1], 1, sheet(42, 0.5)); }
      const list = []; const back = 230 * k * (1 - clamp((t - 0.5) / 0.25)); const [l, r] = g.way > 0 ? [g.now - back, g.now] : [g.now, g.now + back]; for (let x = l - wide * 2.4; x <= r + wide * 2.4; x += 7) { const d = (x - g.now) * g.way; const h = high * Math.exp(-((d / wide) ** 2)) * (1 + Math.sin(x * 0.7) * 0.05) * (up > 0.3 && Math.abs(d) < wide * 0.55 ? 0.72 : 1) + (d < 0 && back > 1 ? high * 0.36 * Math.exp(d / back * 2) * (1 - Math.exp(d / 14)) * (1 + Math.sin(x * 0.31) * 0.22) : 0); list.push([x, rim(x) - Math.max(0, h) + 1.5]); }
      const deep = season('thick') > 12; put(trench, 'd', below(list, list.map(([x, y_]) => Math.max(y_ + 0.5, rim(x) + 7)))); put(trench, 'fill', deep ? season('cover') : mix(tint().earth, tint().stone, 0.55)); trench.paper = sheet(38, 0.6); Light.read(trench);
    },
  };

  // ---- Ants, and what they carry: the letters of the root, as soon as it's known ----
  const chip = Light.mesh('M-.5 -.96L.44 -1L.5 -.03L-.46 0Z'); const leg = Light.mesh('M-.8 0L.8 0L.5 8L-.5 8Z'); const feeler_ = Light.mesh('M-.5 0L.5 0L.3 7L-.3 7Z');
  const ants = {
    ms: 11000,
    start() {
      const { W, side } = size; const list = marching?.finish(); if (!list) return null; const k = grown(); const way = -wayOf(); const px = 27 * k; const wide = list.stages[0].pieces.map((p) => Math.max(0.56, p.w + 0.24) * px); const reach = []; let sum = 0; wide.forEach((w) => { const own = Math.max(w + 7 * k, 33 * k); reach.push(sum + own / 2); sum += own; }); // the first letter goes in front, so that the word can be read
      const post = way < 0 ? Math.max(...stems(), W / 2) : Math.min(...stems(), W / 2); const room = way < 0 ? W - post : post; const hole = room > 230 && side ? (way < 0 ? post + 62 : post - 62) : null; const from = way < 0 ? W + 24 : -24; const long = (hole === null ? W + 60 : Math.abs(hole - from)) + sum; this.ms = (long / (size.side ? 62 : 46)) * 1000; return { list, way, px, wide, reach, hole, from, long, k };
    },
    step() {},
    paint(g, t, clock) {
      const { way, k, px, wide, reach, hole } = g; const letters_ = []; const ink = dark ? '#150d22' : '#3b1a28';
      if (hole !== null) { const open = clamp(t * 12) * (1 - clamp((t - 0.95) * 20)); const y = rim(hole); Light.add(Light.ROUND, oval(at(hole, y + 2), 0, 0, 24 * k * open + 0.01, 7 * k * open + 0.01), mix(tint().earth, tint().stone, 0.7), 1, sheet(35, 0.4)); Light.add(Light.ROUND, oval(at(hole, y + 2), 0, 0, 16 * k * open + 0.01, 3.9 * k * open + 0.01), mix(tint().earth, '#000000', 0.5), 1, sheet(24, 0)); }
      reach.forEach((back, i) => {
        const x = g.from + way * (t * g.long - back); if (x < -50 || x > size.W + 50) return; const sunk = hole === null ? 0 : clamp(((x - hole) * way + 12 * k) / (20 * k)); if (sunk >= 1) return; const step = clock * 0.011 + i * 1.7; const tilt = (Math.atan2(rim(x + 9) - rim(x - 9), 18) * 180) / Math.PI + way * sunk * 42; const m = Light.times(at(x, rim(x) + sunk * 15 * k, k, tilt), [way, 0, 0, 1, 0, 0]); const fades = 1 - sunk; const bob = Math.sin(step * 2) * 0.5;
        for (let j = 0; j < 6; j++) { const phase = step + (j % 2 ? Math.PI : 0) + (j > 2 ? Math.PI : 0); const swing = [34, 2, -32][j % 3] * -1 + Math.sin(phase) * 15; Light.add(leg, Light.times(m, Light.times([1, 0, 0, 1, [3.2, 0.2, -2.8][j % 3], -7], Light.turned(swing))), ink, fades, sheet(j > 2 ? 32 : 41, 0.2)); }
        for (const [cx, cy, rx, ry, z] of [[-9.4, -8.2, 7.2, 4.9, 38], [0, -7.6, 4.3, 3.1, 39], [8.2, -8.8, 4.4, 3.9, 40]]) Light.add(Light.ROUND, oval(m, cx, cy + bob, rx, ry), ink, fades, sheet(z, 0.5)); for (const a of [-128, -104]) Light.add(feeler_, Light.times(m, Light.times([1, 0, 0, 1, 10.5, -11 + bob], Light.turned(a + Math.sin(step * 3 + a) * 8))), ink, fades, sheet(41));
        const held_ = Light.times(at(x, rim(x) + sunk * 15 * k, 1, tilt + Math.sin(step) * 3.5), [1, 0, 0, 1, 0, -12 * k + bob]); Light.add(chip, Light.times(held_, [wide[i], 0, 0, px * 0.98, 0, 0]), word.key, fades, sheet(48, 0.5)); letters_.push({ i, t: 1, px, m: Light.times(held_, [1, 0, 0, 1, 0, -px * 0.24]), ink: word.keyInk, glow: 0, alpha: fades });
      });
      if (letters_.length) Letters.loose(g.list, letters_, 50);
    },
  };

  // ---- A butterfly: it looks at a flower, rests there, and flies on ----
  const [wing, hind, trunk] = ['M0 1C-3 -13 -19 -25 -27 -18C-32 -11 -17 1 -1 4Z', 'M0 3C-10 1 -22 4 -20 12C-18 20 -5 15 0 6Z', 'M-1.6 -8C-1.4 -12 1.4 -12 1.6 -8L1.1 11L-1.1 11Z'].map((d) => Light.mesh(d));
  const moth = {
    ms: 11500, front: true,
    start() { const { W } = size; const f = $('fa').spot; const s = $('a').spot; if (!s) return null; const blooms = f?.[2] > 0.3; const way = (s[0] + s[5] / 2 < W / 2 ? -1 : 1) * (blooms || size.wide ? 1 : -1); const goal = blooms ? [f[0], f[1] - 2] : [s[0] + s[5] * (way < 0 ? 0.2 : 0.8), s[1] - s[6] / 2 - 3]; const from = [way > 0 ? W + 40 : -40, size.ground * 0.62]; return { goal, way, come: [from, [from[0] - way * 150, size.ground * 0.95], [goal[0] + way * 70, goal[1] - 20], goal], go: [goal, [goal[0] - way * 30, goal[1] - 60], [W / 2 + way * 40, size.ground * 0.5], [W / 2 - way * W * 0.16, -50]], x: 0, y: 0 }; },
    step() {},
    paint(g, t, clock) {
      const [a, b] = [0.36, 0.66]; const sits = t > a && t < b; const calm = clamp(Math.min((t - a + 0.06) * 16, (b + 0.04 - t) * 16)); const p = t < a ? curve(g.come, ease.out(t / a)) : sits ? g.goal : curve(g.go, ease.both(clamp((t - b) / (1 - b)) * 0.5 + 0.5) * 2 - 1 > 0 ? clamp((t - b) / (1 - b)) ** 1.35 : 0);
      const x = p[0] + Math.sin(clock * 0.0052) * 13 * (1 - calm); const y = p[1] + Math.sin(clock * 0.0071 + 1) * 10 * (1 - calm); const turn_ = lerp(Math.max(-38, Math.min(38, (x - (g.x || x)) * 7)), -14, calm); [g.x, g.y] = [x, y]; const open = lerp(0.18 + 0.82 * Math.abs(Math.cos(clock * 0.0135)), 0.42 + 0.4 * Math.sin(clock * 0.0021) ** 2, calm);
      const k = grown() * 0.82; const m = at(x, y, k, turn_); const z = lerp(104, 97, calm); const [one, two, skin] = word.moth ?? ['#fff3dc', '#f7b7c9', '#43303f']; for (const s of [1, -1]) { Light.add(hind, Light.times(m, [s * open, 0, 0, 1, 0, 0]), two, 1, sheet(z - 2, 0.2)); Light.add(wing, Light.times(m, [s * open, 0, 0, 1, 0, 0]), one, 1, sheet(z, 0.3)); } Light.add(trunk, m, skin, 1, sheet(z + 2, 0.3));
    },
  };

  // ---- A worm. Its tunnel closes behind it. Deep down it glows, and every stone and root throws a shadow that wanders ----
  /** A curve, measured: where one is after so many pixels. */
  const measured = (p) => { const list = [[...p[0], 0]]; for (let i = 1; i <= 70; i++) { const q = curve(p, i / 70); const was = list.at(-1); list.push([...q, was[2] + Math.hypot(q[0] - was[0], q[1] - was[1])]); } const all = list.at(-1)[2]; const at_ = (s) => { const u = Math.max(0, Math.min(all, s)); let i = 1; while (i < 70 && list[i][2] < u) i++; const [a, b] = [list[i - 1], list[i]]; const t = (u - a[2]) / (b[2] - a[2] || 1); return [lerp(a[0], b[0], t), lerp(a[1], b[1], t)]; }; return { all, at: at_ }; };
  /** A band along it, from one place to another, as thick everywhere as `wide` says. `dy`: how far the ground has moved since. */
  function band(way, from, to_, wide, sways = () => 0, dy = 0) { const N = 30; const q = new Float32Array(N * 4 + 4); const last = q.length - 2; for (let i = 0; i <= N; i++) { const s = lerp(from, to_, i / N); const [x, y] = way.at(s); const [x2, y2] = way.at(s + 2); const [x1, y1] = way.at(s - 2); const l = Math.hypot(x2 - x1, y2 - y1) || 1; const [nx, ny] = [-(y2 - y1) / l, (x2 - x1) / l]; const w = wide(s, i / N) / 2; const o = sways(s); q[i * 2] = x + nx * (o - w); q[i * 2 + 1] = y + ny * (o - w) + dy; q[last - i * 2] = x + nx * (o + w); q[last - i * 2 + 1] = y + ny * (o + w) + dy; } return new Outline([q]); }
  const worm = (glows) => ({
    ms: glows ? 15000 : 12500,
    start() {
      const { W, side, wide, ground, H } = size; const way = wayOf(); const edge = way > 0 ? 0 : W; const text = side && talk.querySelector('p'); const low = text ? onStage(text.getBoundingClientRect()).top - 30 : H - now.tall - 40; const top = ground + (side ? 34 : 46); const deep = Math.min(side ? 118 : 190, low - top); // it stays above what's written
      if (deep < 50) return null; const reach = side ? Math.min(W * 0.26, W / 2 - (parts.pit?.half ?? 0) - 40) : Math.max(54, W / 2 - (parts.pit?.half ?? 0) - 6); const x = (u) => edge + way * u;
      return { way: measured([[x(-30), top], [x(reach * 1.32), top - 8], [x(reach * 1.3), top + deep * 1.1], [x(-30), top + deep]]), w: side ? 15 : 11.5, long: side ? 132 : wide ? 110 : 84, head: null, ground, lit: 1 };
    },
    step(g, t, dt, hurries) { g.lit = Math.max(0.1, Math.min(1, g.lit + (hurries ? -dt / 450 : 0))); }, // like a real one, it goes dark when it's disturbed
    paint(g, t, clock) {
      const { way, long } = g; const dy = size.ground - g.ground; const behind = long * 1.5; const head_ = t * (way.all + long + behind * 0.6) + Math.sin(t * 92) * long * 0.05; const tail = head_ - long * (1 + 0.1 * Math.sin(t * 92 + 1.8)); g.head = null; const c = tint(); const sways = (s) => Math.sin(s * 0.055 + 1) * g.w * 0.28; // it makes itself long and pulls itself after, again and again
      const [far, near_] = [Math.max(0, tail - behind), Math.min(way.all, head_)]; if (near_ > far + 2) { put(trench, 'd', band(way, far, near_, (s) => (g.w + 6) * clamp((s - tail + behind) / behind) ** 0.8 * clamp((head_ + 5 - s) / 9) ** 0.5, sways, dy)); put(trench, 'fill', mix(soilPaper(), c.earth, 0.5)); trench.paper = sheet(20, 0.01); Light.read(trench); }
      const [a, b] = [Math.max(0, tail), Math.min(way.all, head_)]; if (b - a < 4) return; const wide = (s) => { const q = clamp((s - tail) / (head_ - tail)); return g.w * Math.min(1, Math.sqrt(Math.max(0, 1 - (1 - Math.min(1, q * 9)) ** 2))) * Math.min(1, Math.sqrt(Math.max(0, 1 - (1 - Math.min(1, (1 - q) * 7)) ** 2))) * (0.9 + 0.13 * Math.sin(q * 17 + clock * 0.006)) * lerp(0.82, 1, Math.min(1, q * 3)) + 0.4; };
      put(body, 'd', band(way, a, b, wide, sways, dy)); put(body, 'fill', glows ? '#d4f58f' : '#d99a90'); body.paper = sheet(33, 0.35, glows ? 0.85 * g.lit : 0); Light.read(body); const [u, v] = [0.62, 0.74].map((q) => Math.max(a, Math.min(b, lerp(tail, head_, q)))); if (v > u + 2) { put(belt, 'd', band(way, u, v, (s) => wide(s) * 1.07, sways, dy)); put(belt, 'fill', glows ? '#f4ffc9' : '#f2c6b8'); belt.paper = sheet(34.5, 0.3, glows ? g.lit : 0); Light.read(belt); } if (glows) { g.head = way.at((a + b) / 2); g.head[1] += dy; }
    },
    lights: (g) => (g.head ? [{ x: g.head[0], y: g.head[1], r: size.side ? 56 : 40, power: 0.72 * g.lit, color: '#c9f27a' }] : []),
  });
  const kinds = { mole, ants, moth, worm: worm(false), glow: worm(true) };

  const busy = () => !Light.on || scene !== 'round' || Tree.on || Atlas.on || Dig.on || !Air.resting || moves.size > 0 || document.hidden || !!talk.dataset.busy || talk.classList.contains('away') || ['reading', 'mapped', 'out', 'asks'].some((x) => stage.classList.contains(x));
  function come(kind, tries = 0) { if (busy()) { if (tries < 8) later(1500, () => come(kind, tries + 1)); return; } const g = kinds[kind].start(); if (!g) return; guest = { kind, g, t: 0, clock: 0, last: performance.now(), fast: 1 }; wakeUp(); }
  let quiet = 0; for (const x of ['pointerdown', 'keydown']) addEventListener(x, () => { quiet = performance.now(); if (guest) guest.fast = 3.6; }, true); // whoever does something makes them hurry
  return {
    get moves() { return !!guest; }, get who() { return guest?.kind ?? ''; },
    /** A question is being read: somebody may come by later. */
    expect(kind, key, anew) {
      if (wants) kind = wants; if (anew) for (const x of came) if (x.startsWith(key.slice(0, -1))) came.delete(x); if (still || !kinds[kind] || came.has(key)) return; if (kind === 'ants' && word.march) { marching = Letters.prepare([{ rtl: word.dir === 'rtl', list: word.march.map((x, i) => (i ? '' : '[') + x + (i === word.march.length - 1 ? ']' : '')) }]); Letters.slowly(marching); }
      waits = key; const look_ = () => { if (waits !== key || came.has(key)) return; const left_ = quiet + (wants ? 0 : 7000) - performance.now(); if (left_ > 0) return later(left_ + 500, look_); came.add(key); come(kind); }; later(wants ? 900 : 8500 + Math.random() * 3500, look_);
    },
    stop() { guest = null; waits = ''; },
    step(time) { if (!guest) return; const x = guest; const dt = Math.max(0, Math.min(60, time - x.last)) * speed; x.last = time; x.clock += dt * Math.min(1.8, x.fast); x.t += (dt * x.fast) / kinds[x.kind].ms; if (x.t >= 1 || Tree.covers || Atlas.covers) { guest = null; awake(60); return; } kinds[x.kind].step(x.g, x.t, dt, x.fast > 1); },
    /** In the soil and on it. */ paint() { if (guest && !kinds[guest.kind].front) kinds[guest.kind].paint(guest.g, guest.t, guest.clock); },
    /** In front of the signs. */ front() { if (guest && kinds[guest.kind].front) kinds[guest.kind].paint(guest.g, guest.t, guest.clock); },
    lights: () => (guest && kinds[guest.kind].lights?.(guest.g)) || [],
  };
})();
