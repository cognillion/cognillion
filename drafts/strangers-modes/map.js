// The map behind "Read more": where a word has been. A hole opens in the picture, from the shared root outwards, and below it lies a map of cut paper. On it the root grows from land to land, and every form of the word stands where it was spoken.
// The roots of the words that were found before lie there too, without light, so the map fills up with the family. atlas.js has the coastlines, and book.js the places.
const Atlas = (() => {
  const { west, north, per, sheets } = ATLAS; const merc = (lat) => (Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * 180) / Math.PI; const WIDE = 2040; const HIGH = 1694; // how large the map is, in its own points
  const at = ([lat, lon]) => [(lon - west) * per, (merc(north) - merc(lat)) * per];
  const Z = [7, 12, 21, 28, 35]; const host = $('map'); const meshes = sheets.map(() => []); const number = Object.fromEntries([...ATLAS.letters].map((c, i) => [c, i]));
  /** An outline as triangles, which were cut beforehand. */
  const meshOf = (i, n) => meshes[i][n] ??= (() => { const [d, text] = sheets[i][n]; return Light.mesh(d, 1, Array.from({ length: text.length / 2 }, (_, k) => number[text[k * 2]] * 92 + number[text[k * 2 + 1]])); })();
  /** The colors: a night sea, and land that's made of this pair's soil. */
  const inks = () => { const c = tint(); const land = mix(soilPaper(), '#c25f6e', 0.22); const sea = mix(c.earth, '#171a5c', 0.5); return { sea: mix(sea, '#000000', dark ? 0.3 : 0.16), sheets: [mix(sea, '#4a4a9a', 0.1), mix(sea, '#5a5ab0', 0.24), mix(land, c.earth, 0.3), mix(land, c.earth, 0.12), mix(land, '#ffffff', 0.06)], old: mix(word.keyShade, c.earth, 0.55) }; };

  let open = false; let g = null; let seas = null; let land = []; let roots = null; let steps = []; let legs = []; let others = []; let was = new Set(); let leaving = []; let area = null; let view = { k: 1, x: 0, y: 0 }; let from = view; let goal = view; let hole = [0, 0, 0]; let heard = 0; let long = 0; let rows = [];
  const mid = (a, b, t) => ({ k: lerp(a.k, b.k, t), x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) });
  /** Where a place is in the picture. What lies beyond the map comes in from its edge. */
  const seen = (p, v = view) => (p === 'west' ? [area.x + 15, area.y + area.h * 0.4] : [p[0] * v.k + v.x, p[1] * v.k + v.y]);

  // ---- Which way a word went ----
  const placed = (row) => { const key = row[4] ?? WHERE[lang].find(([start]) => row[0].startsWith(start))?.[1]; return key ? { key: key.replace('?', ''), maybe: key.endsWith('?') } : null; };
  const pathOf = (text) => BOOK[lang][text].path.filter(([, , , when = 0]) => past >= when);
  /** A root from one place to the next: it winds a little, always in the same way between the same two places. */
  function leg(a, b) { const s = ([...(a + b)].reduce((sum, c) => sum + c.charCodeAt(0), 0) & 1) * 2 - 1; return { key: `${a}-${b}`, a: PLACES[a] === 'west' ? 'west' : at(PLACES[a]), b: PLACES[b] === 'west' ? 'west' : at(PLACES[b]), s }; }
  /** Its four points in the picture. */
  function bend({ a, b, s }) { const [p, q] = [seen(a), seen(b)]; const [x, y] = [q[0] - p[0], q[1] - p[1]]; return [p, [p[0] + x * 0.3 - y * 0.2 * s, p[1] + y * 0.3 + x * 0.2 * s], [p[0] + x * 0.66 + y * 0.15 * s, p[1] + y * 0.66 - x * 0.15 * s], q]; }
  function legsOf(text) { const list = []; let before = null; for (const row of pathOf(text)) { const p = placed(row); if (!p) continue; if (before && before !== p.key) list.push(leg(before, p.key)); before = p.key; } return list; }

  // ---- Where everything goes ----
  /** What part of the picture is free beside the page, or above it. */
  function room() { const { W, H, wide } = size; const book = $('book'); const w = book.offsetWidth; return wide ? { x: word.dir === 'rtl' ? 0 : w, y: 0, w: W - w, h: H } : { x: 0, y: 0, w: W, h: H - book.offsetHeight }; }
  /** Looks for the view that shows the whole way, with room for the signs, and for the place of each sign. */
  function aim() {
    area = room(); const spots = steps.map((s) => s.p).filter((p) => p !== 'west'); const xs = spots.map((p) => p[0]); const ys = spots.map((p) => p[1]); const [l, r, t, b] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]; const w = Math.max(...steps.map((s) => s.w)); const h = Math.max(...steps.map((s) => s.h)); const edge = steps.some((s) => s.p === 'west') ? 0.2 * area.w : 0;
    const gap = size.wide ? 34 : 20; const [px, top, low] = [Math.max(area.w * 0.12, Math.min(w / 2 + gap, area.w * 0.32)), Math.min(h + gap * 2, area.h * 0.36), Math.max(gap * 1.5, area.h * 0.17)]; const least = Math.max(area.h / HIGH, (area.w * 0.62) / WIDE); let best = null;
    for (const f of [1, 0.9, 0.8, 0.7, 0.6]) {
      const k = Math.max(least, Math.min((area.w - px * 2 - edge) / Math.max(1, r - l), (area.h - top - low) / Math.max(1, b - t), area.w / 320 + 1.2) * f); let x = area.x + edge / 2 + area.w / 2 - ((l + r) / 2) * k; let y = area.y + top + (area.h - top - low) / 2 - ((t + b) / 2) * k;
      x = Math.max(x, area.x + area.w - WIDE * k); y = Math.min(area.y, Math.max(y, area.y + area.h - HIGH * k)); const v = { k, x, y }; const [cost, seats] = seat(v); if (!best || cost + (1 - f) * 60 < best.cost) best = { cost: cost + (1 - f) * 60, v, seats }; if (cost < 90) break;
    }
    steps.forEach((s, i) => { s.off = best.seats[i]; }); return best.v;
  }
  /** Each sign stands on a short stem at its place. It goes above it if it can, and never over another sign, a place or the way. */
  function seat(v) {
    const { wide } = size; const [near, far, apart] = wide ? [26, 64, 16] : [15, 38, 8]; const dots = steps.map((s) => seen(s.p, v)); const keep = view; view = v; const way = legs.flatMap((x) => { const c = bend(x); return [0.12, 0.24, 0.36, 0.48, 0.6, 0.72, 0.84].map((t) => curve(c, t)); }); view = keep;
    const choices = steps.map((s) => { const list = []; for (const dy of [-(s.h / 2 + near), -(s.h / 2 + far), s.h / 2 + near, s.h / 2 + far, 0]) for (const dx of [0, -0.42 * s.w, 0.42 * s.w, -(s.w / 2 + near), s.w / 2 + near, -(s.w / 2 + far), s.w / 2 + far]) if (dy || Math.abs(dx) > s.w / 2) list.push([dx, dy]); return list; });
    const boxOf = (i, [dx, dy]) => { const s = steps[i]; const [x, y] = [dots[i][0] + dx, dots[i][1] + dy]; return [x - s.w / 2, y - s.h / 2, x + s.w / 2, y + s.h / 2]; }; const meets = (p, q, m) => Math.max(0, Math.min(p[2], q[2]) - Math.max(p[0], q[0]) + m) * Math.max(0, Math.min(p[3], q[3]) - Math.max(p[1], q[1]) + m);
    const price = (i, off, all) => {
      const p = boxOf(i, off); let sum = Math.hypot(...off) * 0.24 + (off[1] > 0 ? 9 : 0) + (off[1] === 0 ? 6 : 0); const m = wide ? 18 : 9; for (const out of [area.x + m - p[0], area.y + m - p[1], p[2] - area.x - area.w + m, p[3] - area.y - area.h + m]) if (out > 0) sum += 300 + out * 20;
      for (const [x, y] of dots) { const d = Math.max(p[0] - x, x - p[2], p[1] - y, y - p[3]); if (d < apart) sum += 160 + (apart - d) * 6; } for (const [x, y] of way) { const d = Math.max(p[0] - x, x - p[2], p[1] - y, y - p[3]); if (d < apart * 0.8) sum += 26 + Math.max(0, -d); }
      for (let j = 0; j < all.length; j++) if (j !== i && all[j]) { const q = boxOf(j, all[j]); const o = meets(p, q, apart); if (o) sum += 400 + o * 0.4; for (const t of [0.3, 0.55, 0.8]) { const [a, b] = [dots[j][0] + all[j][0] * t, dots[j][1] + all[j][1] * t]; if (a > p[0] - 5 && a < p[2] + 5 && b > p[1] - 5 && b < p[3] + 5) sum += 120; const [c, d] = [dots[i][0] + off[0] * t, dots[i][1] + off[1] * t]; if (c > q[0] - 5 && c < q[2] + 5 && d > q[1] - 5 && d < q[3] + 5) sum += 120; } } return sum;
    };
    const seats = steps.map(() => null); let cost = 0; for (let n = 0; n < 4; n++) { cost = 0; steps.forEach((_, i) => { let best = Infinity; for (const c of choices[i]) { const e = price(i, c, seats); if (e < best) { best = e; seats[i] = c; } } cost += best; }); } return [cost, seats];
  }

  // ---- The drawing ----
  function build_() {
    if (g?.isConnected) return; const a = inks(); g = make('g', art); g.inserts = () => {}; // it's painted after everything else: see light()
    seas = make('circle', g, { r: 0 }); seas.paper = sheet(2); land = sheets.map((list, i) => { const e = make('g', g); e.paper = sheet(Z[i], 0.004 + i * 0.004); list.forEach(([d], n) => { make('path', e, { d }).nth = [i, n]; }); return e; }); roots = make('g', g); for (const k of ['old', 'spots', 'way', 'dots', 'stems']) roots[k] = make('g', roots); roots.old.paper = roots.spots.paper = sheet(40, 0.1); roots.stems.paper = sheet(51, 0.2);
  }
  const paths = (host_, n) => { while (host_.children.length < n) make('path', host_); while (host_.children.length > n) host_.lastChild.remove(); return host_.children; };
  const rootlets = [[0.2, 1], [0.38, -1], [0.58, 1], [0.78, -1]];
  function draw() {
    if (!g) return; const m = now.map; const a = inks(); view = mid(from, goal, ease.both(clamp(now.glide))); const { wide } = size; const [x, y, far] = hole; const r = far * ease.both(clamp(m * 2)); put(seas, 'transform', `translate(${x} ${y})`); put(seas, 'r', r); put(seas, 'fill', a.sea);
    const lean = Light.on ? hand.lean : [0, 0]; land.forEach((e, i) => { fade(e, clamp((m - 0.5 - i * 0.06) / 0.2)); put(e, 'fill', a.sheets[i]); const k = (46 - Z[i]) * (wide ? 0.15 : 0.08); put(e, 'transform', `translate(${(view.x + lean[0] * k).toFixed(2)} ${(view.y + lean[1] * k).toFixed(2)}) scale(${view.k.toFixed(4)})`); });
    const there = clamp((m - 0.62) / 0.3); fade(roots, there); const t = now.trail; const thick = wide ? [15, 8] : [9, 5.5]; const count = Math.max(1, legs.length); const less = clamp(1 - now.glide * 2.4); // what was lit before goes out
    { const list = paths(roots.old, others.length); others.forEach((x, i) => { const e = list[i]; put(e, 'd', strip(bend(x), 0, 0.995, (u) => (wide ? lerp(9, 6, u) : lerp(5.5, 4, u)))); put(e, 'fill', a.old); e.paper = sheet(40, 0.1, was.has(x.key) ? less * 0.9 : 0); }); }
    { const ends = [...new Map(others.flatMap((x) => [x.a, x.b].map((p) => [String(p), p]))).values()]; while (roots.spots.children.length < ends.length) make('circle', roots.spots); while (roots.spots.children.length > ends.length) roots.spots.lastChild.remove(); ends.forEach((p, i) => { const [px, py] = seen(p); const e = roots.spots.children[i]; put(e, 'transform', `translate(${px} ${py})`); put(e, 'r', wide ? 8 : 5); put(e, 'fill', a.old); }); }
    { const list = paths(roots.way, legs.length); legs.forEach((x, i) => {
      const u = ease.both(clamp((t - x.starts) / (x.ends - x.starts))); const c = bend(x); x.tip = u > 0 && u < 1 ? curve(c, u) : null; const wide_ = (v) => lerp(thick[0], thick[1], (i + v) / count); let d = u > 0.005 ? strip(c, 0, Math.min(u, 0.995), (v) => wide_(v) * (u < 1 ? clamp((u - v) * 7 + 0.14) : 1)) : NONE;
      const size_ = Math.hypot(c[3][0] - c[0][0], c[3][1] - c[0][1]); if (size_ > (wide ? 110 : 60)) for (const [v, s] of rootlets) { const g_ = clamp((u - v) * 5); if (!g_) continue; const [px, py] = curve(c, v); const [qx, qy] = curve(c, v + 0.02); const l = Math.hypot(qx - px, qy - py) || 1; const [ux, uy] = [(qx - px) / l, (qy - py) / l]; const q = (wide ? 30 : 15) * g_ * (0.75 + 0.5 * Math.abs(Math.sin((i + v) * 9))); const [nx, ny] = [-uy * s * x.s, ux * s * x.s]; d = d.plus(strip([[px, py], [px + (ux * 0.25 + nx * 0.5) * q, py + (uy * 0.25 + ny * 0.5) * q], [px + (ux * 0.7 + nx * 0.75) * q, py + (uy * 0.7 + ny * 0.75) * q], [px + (ux + nx * 0.9) * q, py + (uy + ny * 0.9) * q]], 0, 1, (w) => lerp(wide ? 6 : 4, 1.4, w))); }
      put(list[i], 'd', d); put(list[i], 'fill', word.key); list[i].paper = parts.trail;
    }); }
    const back = clamp((m - 0.62) / 0.24); while (roots.dots.children.length < steps.length) make('circle', roots.dots); while (roots.dots.children.length > steps.length) roots.dots.lastChild.remove(); const stems = paths(roots.stems, steps.length + leaving.length);
    steps.forEach((s, i) => { const u = clamp((t - s.at) / 0.44); const [px, py] = seen(s.p); const e = roots.dots.children[i]; s.dot = [px, py]; put(e, 'transform', `translate(${px} ${py})`); put(e, 'r', s.first ? Math.max(0, (wide ? 12 : 7.5) * ease.spring(clamp(u * 1.6)) * back) : 0); put(e, 'fill', word.key); e.paper = parts.trail; sign(s, stems[i], clamp(u * 2.6), ease.spring(clamp((u - 0.22) / 0.78)) * back, s.dot); });
    leaving.forEach((s, i) => { const k = clamp(1 - now.glide * 3.4); sign(s, stems[steps.length + i], k, k * back, seen(s.p)); });
    while (heard < steps.length && t >= steps[heard].at && open) { const s = steps[heard++]; rows[s.row]?.classList.add('on'); if (!still || heard === steps.length) Sound.land(heard - 1, heard === steps.length); } // the page follows
  }
  function sign(s, stem, grown, k, [px, py]) { const [dx, dy] = s.off; const e = s.e; s.k = k; s.x = px + dx * grown; s.y = py + dy * grown; e.style.transform = `translate(${s.x - s.w / 2}px, ${s.y - s.h / 2}px) scale(${Math.max(0, k)})`; e.style.visibility = k > 0.02 ? '' : 'hidden'; put(stem, 'd', grown > 0.03 && k > 0 ? strip([[px, py], [px + dx * grown * 0.1, py + dy * grown * 0.4], [s.x - dx * 0.1 * grown, s.y - dy * 0.3 * grown], [s.x, s.y]], 0, 1, (u) => lerp(size.wide ? 5 : 3.4, size.wide ? 8 : 5.4, u)) : NONE); put(stem, 'fill', s.fill); }

  // ---- The light ----
  function light() {
    const t = now.map; if (Light.on) for (const e of land) if (e.$fade > 0.01) for (const p of e.children) if (!p.$mesh) { p.$mesh = meshOf(...p.nth); p.$of = p.$d; p.$big = 1e9; }
    for (const e of g.children) Light.read(e); if (t > 0.6) for (const s of [...leaving, ...steps]) if (s.k > 0.02) Light.add(outline(s.e, s.w, s.h), [s.k, 0, 0, s.k, s.x - (s.w / 2) * s.k, s.y - (s.h / 2) * s.k], s.fill, 1, parts.note);
  }
  /** How light it is on the map: dusk, and what the root gives. */
  const dim = () => ({ below: dark ? [0.3, 0.29, 0.4] : [0.42, 0.4, 0.52], raised: dark ? [0.36, 0.33, 0.44] : [0.5, 0.46, 0.56], gain: [0.5, 0.5, 0.02, 0.03], lamp: 0.95, tame: 0.25, mist: [0.0022, 0.0022] });
  function spots() {
    const list = []; const r = size.wide ? 95 : 50; for (const x of legs) if (x.tip) list.push({ x: x.tip[0], y: x.tip[1], r: r * 0.5, power: 1.5, color: word.key }); for (const s of steps) if (s.first && s.dot) list.push({ x: s.dot[0], y: s.dot[1], r, power: 0.3 * clamp((now.trail - s.at) * 3) * clamp((now.map - 0.62) / 0.3), color: word.flame ?? '#ffdf8a' });
    return list.slice(0, 12);
  }
  return {
    get on() { return open || now.map > 0; }, /** Is there nothing else to be seen? */ get covers() { return now.map >= 0.5; }, draw, get steps() { return steps; }, get view() { return view; }, get area() { return area; },
    /** Shows where a word has been. `list` has the rows of the page, which light up when the root arrives. */
    open(text, list) {
      const first = now.map === 0; build_(); rows = list; heard = 0; was = new Set(first ? [] : legs.map((x) => x.key)); leaving.forEach((s) => s.e.remove()); leaving = first ? [] : steps; if (first) host.replaceChildren();
      const colour = text === word.a.parts.join('') ? tint().a : text === word.b.parts.join('') ? tint().b : word.key; let before = null; steps = []; legs = []; let t = 0;
      pathOf(text).forEach((row, i, all) => {
        const p = placed(row); if (!p) return; const same_ = before === p.key; if (before && !same_) { const x = leg(before, p.key); const l = x.a === 'west' || x.b === 'west' ? 400 : Math.hypot(x.a[0] - x.b[0], x.a[1] - x.b[1]); x.starts = t + 0.16; x.ends = x.starts + 0.5 + 0.3 * Math.min(1.6, l / 300); t = x.ends; legs.push(x); } else if (before) t += 0.34;
        const last = i === all.length - 1; const e = document.createElement('span'); e.innerHTML = `<small>${row[0]}${p.maybe ? `<i>${word.say.maybe}</i>` : ''}</small><b dir="auto">${spelled(row[1])}</b>`; if (p.maybe) e.className = 'maybe'; host.append(e); cut(e, 71 + i * 6, 4); const fill = last ? colour : '#fff3d9'; e.style.setProperty('--tag', fill); e.style.color = last ? (colour === word.key ? word.keyInk : '#fff') : '#27123a';
        steps.push({ p: PLACES[p.key] === 'west' ? 'west' : at(PLACES[p.key]), e, fill, at: t, row: i, first: !steps.some((s) => s.key === p.key), key: p.key, off: [0, 0], k: 0 }); before = p.key;
      });
      const mine = new Set(legs.map((x) => x.key)); others = []; for (const x of known) if (x !== text && BOOK[lang][x]) for (const l of legsOf(x)) if (!mine.has(l.key) && !others.some((o) => o.key === l.key)) others.push(l);
      for (const s of steps) { s.w = s.e.offsetWidth; s.h = s.e.offsetHeight; s.e.style.visibility = 'hidden'; } long = steps.at(-1).at + 0.5; const start_ = first ? 0.62 : 0.34; open = true; stage.classList.add('mapped');
      const { W, H } = size; const [y, k, x] = parts.tap.at; const [cx, cy] = [Math.min(W, Math.max(0, x)), Math.min(H, Math.max(0, y + size.tap.h * k * 0.36))]; hole = [cx, cy, Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) + 6]; goal = aim(); from = first ? goal : view;
      now.trail = -start_; now.glide = first ? 1 : 0; if (!first) to({ glide: 1 }, 760, ease.even).then(() => { leaving.forEach((s) => s.e.remove()); leaving = []; }); to({ map: 1 }, (1 - now.map) * 1050, ease.even); to({ trail: long }, (long + start_) * 1000, ease.even); if (first) Sound.below();
    },
    /** Once more from the start. */
    again() { if (!open || now.trail < long) return; heard = 0; rows.forEach((e) => e.classList.remove('on')); now.trail = -0.1; to({ trail: long }, (long + 0.1) * 1000, ease.even); },
    close(atOnce) { if (!open) return; open = false; const over = () => { if (open) return; now.map = 0; stage.classList.remove('mapped'); host.replaceChildren(); steps = []; legs = []; leaving = []; draw_(); }; if (atOnce) return over(); to({ trail: now.trail }, 1); to({ map: 0 }, 560, ease.even).then(over); },
    /** The window has changed. */
    fit() { if (!this.on || !steps.length) return; for (const s of steps) { s.w = s.e.offsetWidth; s.h = s.e.offsetHeight; } leaving.forEach((s) => s.e.remove()); leaving = []; const { W, H } = size; hole = [Math.min(W, hole[0]), Math.min(H, hole[1]), Math.hypot(W, H)]; goal = from = aim(); now.glide = 1; },
    /** While the hole opens, the light goes over from the picture to the map. */
    over(w) { if (!this.on || !g) return w; draw(); light(); const m = clamp(now.map * 2); const d = dim(); const [x, y, far] = hole; const go = (a, b) => (Array.isArray(a) ? a.map((v, i) => lerp(v, b[i], m)) : lerp(a, b, m)); return { ...w, hole: [x, y, far * ease.both(m)], below: go(w.below, d.below), raised: go(w.raised, d.raised), gain: [w.gain[0], lerp(w.gain[1], d.gain[1], m), w.gain[2], lerp(w.gain[3], d.gain[3], m)], spots: w.spots.map((s) => ({ ...s, power: s.power * (1 - m) })), lamp: go(w.lamp, d.lamp), tame: go(w.tame, d.tame), spoken: w.spoken * (1 - m) }; },
    world() { draw(); light(); return { ground: -1000, above: [0, 0, 0], ...dim(), spots: spots(), spoken: 0 }; },
  };
  /** The picture itself, when the map is gone. */
  function draw_() { parts.whole = false; g?.remove(); g = null; globalThis.draw(); }
})();
$('map').onclick = (e) => { if (e.target.closest('span')) { Sound.press(); Atlas.again(); } else shut(); };
