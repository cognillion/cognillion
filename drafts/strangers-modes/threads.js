// Threads in the soil: fine roots that feel their way into free soil and branch there. Where those of two plants meet they join, and light runs through them from one plant to the other.
// They grow as in "Modeling Trees with a Space Colonization Algorithm" (Runions, Lane and Prusinkiewicz, 2007): crumbs are scattered in the soil, each of them draws the nearest tip towards it, and a crumb that has been reached is used up.
const Threads = {
  chains: [], links: [], beads: [], long: 1, host: null, was: '', next: 0,
  /** sources: { from: [[x, y], …], body: [x, y, rx, ry], color }, one for each plant. boxes: [left, top, right, bottom] of what has to stay free. They grow between top and low, and not further than far from a plant. */
  plan(sources, boxes, { top, low, far, loose = 3.1, seed = 47 }) {
    const { W, side, wide } = size; const step = side ? 9 : wide ? 7.5 : 5.6; const gap = step * loose; const r = chance(seed); this.stop(); this.sources = sources;
    const open = (x, y, by = 0) => x > 10 && x < W - 10 && y > top && y < low && !boxes.some(([l, t, e, b]) => x > l - by && x < e + by && y > t - by && y < b + by) && !sources.some(({ body: [cx, cy, rx, ry] }) => ((x - cx) / (rx + by)) ** 2 + ((y - cy) / (ry + by)) ** 2 < 1);
    let crumbs = []; for (let y = top; y < low; y += gap) for (let x = 0; x < W; x += gap) { const [px, py] = [x + r() * gap, y + r() * gap]; const away = Math.min(...sources.map(({ body: [cx, cy] }) => Math.hypot(px - cx, (py - cy) * 1.1))) / far; if (r() > (away - 0.55) * 2.2 && open(px, py, 7)) crumbs.push({ x: px, y: py, near: Infinity, tip: null }); }
    const all = []; const add = (x, y, from, own) => { const n = { x, y, from, own, kids: [], far: from ? from.far + Math.hypot(x - from.x, y - from.y) : 0, load: 0 }; from?.kids.push(n); all.push(n); for (const c of crumbs) { const d = (c.x - x) ** 2 + (c.y - y) ** 2; if (d < c.near) { c.near = d; c.tip = n; } } return n; };
    sources.forEach((s, own) => s.from.forEach(([x, y]) => add(x, y, null, own)));
    for (let i = 0; i < 260 && crumbs.length; i++) {
      const pull = new Map(); for (const c of crumbs) if (c.near < (gap * 6) ** 2) { const d = Math.sqrt(c.near) || 1; const v = pull.get(c.tip) ?? [0, 0]; v[0] += (c.x - c.tip.x) / d; v[1] += (c.y - c.tip.y) / d; pull.set(c.tip, v); } if (!pull.size) break;
      for (const [n, [vx, vy]] of pull) { const l = Math.hypot(vx, vy); const [x, y] = [n.x + (vx / l) * step + (r() - 0.5) * step * 0.55, n.y + (vy / l) * step + (r() - 0.5) * step * 0.55]; if (l < 0.05 || n.kids.length > 2 || (n.from && !open(x, y))) n.shut = true; else add(x, y, n, n.own); }
      crumbs = crumbs.filter((c) => c.near > (step * 2) ** 2 && !c.tip.shut);
    }
    // A thread is as thick as what it carries, and it goes on in its strongest branch.
    for (let i = all.length - 1; i >= 0; i--) { const n = all[i]; n.load = Math.max(1, n.kids.reduce((sum, k) => sum + k.load, 0)); n.kids.sort((a, b) => b.load - a.load); }
    for (let k = 0; k < 3; k++) for (const n of all) if (n.from && n.kids.length) { const q = n.kids[0]; n.x = n.x * 0.5 + (n.from.x + q.x) * 0.25; n.y = n.y * 0.5 + (n.from.y + q.y) * 0.25; }
    this.chains = []; const thick = side ? 1.25 : wide ? 1.1 : 0.9; const most = side ? 6 : wide ? 5 : 3.6; const wide_ = (n) => Math.min(most, thick * n.load ** 0.46);
    for (const n of all) for (const [i, k] of n.kids.entries()) if (!n.from || i) { const list = [n]; for (let q = k; q; q = q.kids[0]) list.push(q); if (list.length > 3 || !n.from) this.chains.push({ own: n.own, list: list.map((q, j) => [q.x, q.y, j ? wide_(q) : Math.min(wide_(n), wide_(k) * 1.3), q.far]) }); }
    // Where two plants come close to each other, their threads join.
    this.links = []; const ends = all.filter((n) => n.from && n.load < 4); const near = []; for (let i = 0; i < ends.length; i++) for (let j = i + 1; j < ends.length; j++) { const [a, b] = [ends[i], ends[j]]; if (a.own === b.own) continue; const d = Math.hypot(a.x - b.x, a.y - b.y); if (d < step * 5) near.push([d, a, b]); }
    near.sort((p, q) => p[0] - q[0]); for (const [d, a, b] of near) { const same_ = this.links.filter((l) => l.a.own === a.own && l.b.own === b.own); if (same_.length < 3 && !this.links.some((l) => Math.hypot(l.a.x - a.x, l.a.y - a.y) < step * 9)) this.links.push({ a, b, d }); }
    this.long = Math.max(1, ...all.map((n) => n.far)); this.host = parts.threads; this.host.replaceChildren(); this.paths = sources.map(({ color }) => { const e = make('path', this.host, { fill: mix(color, '#fff4dc', 0.5) }); e.paper = sheet(29, 0.02, 0.5); return e; }); this.join = make('path', this.host, { fill: sources.length > 1 ? mix(mix(sources[0].color, sources[1].color, 0.5), '#fff4dc', 0.6) : '#fff4dc' }); this.join.paper = sheet(29, 0.02, 0.5); this.was = ''; this.size = [all.length, this.chains.length, this.links.length];
  },
  /** A chain of points as one flat shape, up to `reach` from the plant. */
  ring({ list }, reach) {
    let n = 0; while (n < list.length && list[n][3] <= reach) n++; if (n < 2) return null; const p = list.slice(0, n); if (n < list.length) { const [a, b] = [list[n - 1], list[n]]; const t = (reach - a[3]) / (b[3] - a[3] || 1); p.push([lerp(a[0], b[0], t), lerp(a[1], b[1], t), b[2] * 0.6, reach]); }
    const m = p.length; const q = new Float32Array(m * 4); const end = q.length - 2; for (let i = 0; i < m; i++) { const [a, b] = [p[Math.max(0, i - 1)], p[Math.min(m - 1, i + 1)]]; const [x, y, w] = p[i]; const [dx, dy] = [b[0] - a[0], b[1] - a[1]]; const k = (w / 2) * (i === m - 1 ? 0.5 : 1) * clamp((reach - p[i][3]) / 46 + 0.35) / (Math.hypot(dx, dy) || 1); q[i * 2] = x + dy * k; q[i * 2 + 1] = y - dx * k; q[end - i * 2] = x - dy * k; q[end - i * 2 + 1] = y + dx * k; }
    return q;
  },
  /** t: how far they've grown, from 0 to 1. */
  draw(t) {
    if (!this.chains.length || this.was === t) return; this.was = t; const reach = t * (this.long + 46); this.paths.forEach((e, own) => { const rings = []; if (t > 0) for (const c of this.chains) if (c.own === own) { const q = this.ring(c, reach); if (q) rings.push(q); } put(e, 'd', rings.length ? new Outline(rings) : NONE); });
    let d = NONE; for (const l of this.links) { const s = clamp((reach - Math.max(l.a.far, l.b.far)) / 60); if (s > 0) { const { a, b } = l; const sag = l.d * 0.14; const wide = size.side ? 1.7 : 1.3; const list = Array.from({ length: 9 }, (_, i) => { const u = i / 8; return [lerp(a.x, b.x, u), lerp(a.y, b.y, u) + sag * 4 * u * (1 - u), wide, u * 100]; }); const q = this.ring({ list }, s * 200); if (q) d = d.plus(new Outline([q])); } } put(this.join, 'd', d);
  },
  /** A light on its way from one plant through the threads to another. */
  send() {
    const l = this.links[Math.floor(Math.random() * this.links.length)]; if (!l) return; const up_ = (n) => { const list = []; for (; n; n = n.from) list.push([n.x, n.y]); return list; }; let list = [...up_(l.a).reverse(), ...up_(l.b)]; if (Math.random() < 0.5) list = list.reverse(); let sum = 0; const p = list.map(([x, y], i) => [x, y, i ? (sum += Math.hypot(x - list[i - 1][0], y - list[i - 1][1])) : 0]); this.beads.push({ p, long: sum, from: performance.now(), at: 1 });
  },
  /** For as long as it lasts, a new light sets out now and then. */
  play(ms) { if (still || !Light.on || !this.links.length) return; this.until = performance.now() + ms; awake(ms + 3000); },
  /** Where the lights are now. */
  step() {
    const time = performance.now(); if (time < this.until && time > this.next && this.beads.length < 4) { this.next = time + 750 + Math.random() * 900; this.send(); } const fast = size.side ? 300 : 170; this.beads = this.beads.filter((b) => (time - b.from) * 0.001 * fast < b.long);
    return this.beads.map((b) => { const s = (time - b.from) * 0.001 * fast; while (b.at < b.p.length - 1 && b.p[b.at][2] < s) b.at++; const [q, z] = [b.p[b.at - 1], b.p[b.at]]; const t = clamp((s - q[2]) / (z[2] - q[2] || 1)); return { x: lerp(q[0], z[0], t), y: lerp(q[1], z[1], t), k: Math.min(1, s / 50, (b.long - s) / 50) }; });
  },
  stop() { this.chains = []; this.links = []; this.beads = []; this.until = 0; this.was = ''; parts.threads?.replaceChildren(); },
};
