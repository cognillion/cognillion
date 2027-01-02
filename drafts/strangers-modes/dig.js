// The loose soil over an older root. It's scraped away with the pointer or a finger, and it behaves like real soil: every crumb falls, or slides down to the side, until something holds it. So the light breaks through bit by bit.
// "Dig" does a big scoop by itself, and three of those are enough. Only with the light on: without it the root simply lies open.
const Dig = (() => {
  let s = null; let inside = null; let all = 1; let left = 0; let on = false; let out = false; let since = 0; let done = null; let calm = 0; let hand_ = null; let strokes = []; let scoops = 0; const random = chance(91);
  const rest = () => { s = null; inside = null; on = out = false; hand_ = null; strokes = []; done?.(); done = null; if (parts.sand) parts.sand.inserts = null; };
  /** Where there's soil: everywhere in the pit, as drawPit cuts it. */
  function fit() {
    if (!s || !parts.pit) return; const { half, deep, lean, arch } = parts.pit; const cell = size.side ? 4.4 : size.wide ? 4 : 3.2; const w = Math.ceil((half * 2 + lean) / cell) + 2; const h = Math.ceil((deep - 7) / cell); if (h < 4) return;
    const old = s.w === w && s.h === h && s.cell === cell ? s.data : null; const data = old ?? new Uint8Array(w * h * 2); inside = new Uint8Array(w * h); all = left = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const u = ((y + 0.5) * cell + 7) / deep; const far = Math.abs((x + 0.5) * cell - half - cell - u * u * lean); const i = y * w + x; if (u >= 1 || far > half * (1 - u ** arch[0]) ** arch[1] - 1) { data[i * 2] = 0; continue; } inside[i] = 1; all++; if (!old) { data[i * 2] = 255; data[i * 2 + 1] = 20 + random() * 235; } if (data[i * 2]) left++; }
    Object.assign(s, { data, w, h, cell, fresh: true }); calm = 0;
  }
  const free = () => (s ? 1 - left / Math.max(1, all) : 1);
  /** One crumb after the other, from the bottom up: down if it can, and else to the side. */
  function fall() {
    const { data, w, h } = s; let moved = 0;
    for (let y = h - 2; y >= 0; y--) { const way = random() < 0.5 ? 1 : -1; for (let k = 0; k < w; k++) { const x = way > 0 ? k : w - 1 - k; const i = y * w + x; if (!data[i * 2]) continue; const d = i + w; let to_ = inside[d] && !data[d * 2] ? d : 0; if (!to_) { const a = x + way; const b = x - way; if (a >= 0 && a < w && inside[d + way] && !data[(d + way) * 2] && !data[(i + way) * 2]) to_ = d + way; else if (b >= 0 && b < w && inside[d - way] && !data[(d - way) * 2] && !data[(i - way) * 2]) to_ = d - way; } if (to_) { data[to_ * 2] = 255; data[to_ * 2 + 1] = data[i * 2 + 1]; data[i * 2] = 0; moved++; } } }
    return moved;
  }
  /** Takes away what's within reach of a line, and throws some of it up. */
  function scrape(x0, y0, x1, y1, r) {
    if (!s) return; const { data, w, h, cell } = s; const [ax, ay, bx, by] = [x0 - s.x, y0 - s.y, x1 - s.x, y1 - s.y].map((v) => v / cell); const k = r / cell; const long = (bx - ax) ** 2 + (by - ay) ** 2; let gone = 0;
    for (let y = Math.max(0, Math.floor(Math.min(ay, by) - k)); y < Math.min(h, Math.max(ay, by) + k); y++) for (let x = Math.max(0, Math.floor(Math.min(ax, bx) - k)); x < Math.min(w, Math.max(ax, bx) + k); x++) { const i = (y * w + x) * 2; if (!data[i]) continue; const t = long ? clamp(((x + 0.5 - ax) * (bx - ax) + (y + 0.5 - ay) * (by - ay)) / long) : 0; if (Math.hypot(x + 0.5 - ax - t * (bx - ax), y + 0.5 - ay - t * (by - ay)) < k * (0.82 + random() * 0.3)) { data[i] = 0; gone++; } }
    if (!gone) return; left -= gone; s.fresh = true; calm = 0; const now_ = performance.now(); const many = Math.min(5, Math.ceil(gone / 9)); Air.burst('soil', x1, y1 - 4, many, [s.pale, s.deep, word.keyShade], r); if (now_ - since > 130) { since = now_; Sound.scrape(Math.min(1, gone / 50)); }
  }
  /** A scoop of its own accord: from one side to the other, and deeper every time. */
  function scoop() {
    if (!s || out) return; const { w, h, cell } = s; const way = scoops % 2 ? -1 : 1; const r = w * cell * 0.17; const low = [0.3, 0.52, 0.66, 0.5][Math.min(3, scoops)] * h * cell; const mid = s.x + (w * cell) / 2; scoops++;
    strokes.push({ from: performance.now(), ms: 620 / speed, at: (t) => [mid + way * (t - 0.5) * w * cell * 0.92, s.y + 6 + Math.sin(t * Math.PI) * low], r }); awake(900);
  }
  /** The blade and the handle of a small trowel. Its tip is at 0, 0. */
  const [blade, edge, grip] = ['M0 0Q-15 -14 -13 -38L13 -38Q15 -14 0 0Z', 'M0 0Q15 -14 13 -38L3 -38Q4 -16 0 0Z', 'M-3 -37L3 -37L4 -50L7 -52L8 -84L5 -88L-5 -88L-8 -84L-7 -52L-4 -50Z'].map((d) => Light.mesh(d));
  const over = (x, y) => s && x > s.x - 30 && x < s.x + s.w * s.cell + 30 && y > s.y - 46 && y < s.y + s.h * s.cell + 30;
  stage.addEventListener('pointermove', (e) => {
    if (!on || out || !Light.on) return; const { left: x, top: y } = onStage({ left: e.clientX, top: e.clientY, width: 0, height: 0 }); if (!over(x, y)) { hand_ = null; stage.classList.remove('digs'); return; }
    stage.classList.toggle('digs', e.pointerType === 'mouse'); const was = hand_; const far = was ? Math.hypot(x - was.x, y - was.y) : 0; const turn_ = was && far > 2 ? was.turn + (Math.max(-50, Math.min(50, (x - was.x) * 3)) - was.turn) * 0.25 : was?.turn ?? 0; hand_ = { x, y, turn: turn_ }; if (was && (e.pointerType === 'mouse' || e.buttons)) scrape(was.x, was.y, x, y, size.side ? 21 : 17); wakeUp();
  });
  for (const x of ['pointerup', 'pointercancel']) addEventListener(x, (e) => { if (e.pointerType !== 'mouse') hand_ = null; });
  return {
    get on() { return !!s; }, get free() { return free(); }, get moves() { return !!s && (calm < 3 || strokes.length > 0 || out); },
    /** How much of its light the root gives, as long as there's soil on it. */
    light: () => (s ? lerp(0.2, 1, clamp(free() * 1.35)) : 1),
    /** The soil lies there from the start, and comes up with the ground. */
    start() { rest(); if (!Light.on) return; s = { data: null, w: 0, h: 0, cell: 1, x: 0, y: 0, z: 50, fresh: true, deep: mix(soilPaper(), tint().earth, 0.42), pale: mix(mix(soilPaper(), word.keyShade, 0.3), '#ffffff', 0.08) }; scoops = 0; fit(); parts.sand.inserts = (alpha) => { if (!s?.w) return; s.x = parts.tap.at[2] - parts.pit.half - s.cell; s.y = size.ground + 7; Light.soil(s, alpha); }; },
    /** Waits until the older root lies open. Is it still the same round then? */
    async play() {
      if (!s || !Light.on) { rest(); return true; } const mine = run; if (!await say(`<p class="lead">${bold(word.dig)}</p>`, row(['dig', word.say.dig]))) return false; await wait(420); if (mine !== run) return false; fit(); on = true;
      talk.querySelector('#dig').onclick = (e) => { Sound.wake(); Sound.press(); Sound.dig(); if (!Light.on) return rest(); snip(e.currentTarget, 'soil'); scoop(); };
      await new Promise((go) => { done = go; }); return mine === run;
    },
    step() {
      if (!s?.w) return; for (const q of strokes) { const t = clamp((performance.now() - q.from) / q.ms); const [x, y] = q.at(ease.both(t)); const was = q.was ?? [x, y]; scrape(was[0], was[1], x, y, q.r); hand_ = { x, y, turn: (x - was[0]) * 2.4 }; q.was = [x, y]; if (t === 1) { q.over = true; hand_ = null; } } strokes = strokes.filter((q) => !q.over);
      if (on && !out && free() > 0.5 && !strokes.length) { out = true; since = performance.now(); hand_ = null; stage.classList.remove('digs'); hush(); Sound.pour(); }
      if (out) { // the rest runs out at the bottom, like in an hourglass
        const t = (performance.now() - since) * speed; const { data, w, h } = s; const wide = w * lerp(0.05, 0.34, clamp(t / 700)); for (let k = 0; k < 2; k++) { for (let y = h - 1; y > h * 0.8; y--) for (let x = Math.round(w / 2 - wide); x < w / 2 + wide; x++) { const i = (y * w + x) * 2; if (data[i]) { data[i] = 0; left--; } } fall(); } if (t > 800) for (let i = 0; i < data.length; i += 2) if (data[i] && random() < (t - 800) / 1600) { data[i] = 0; left--; }
        s.fresh = true; if (left <= 0 || t > 1700) rest(); return;
      }
      if (calm > 2) return; const moved = fall() + fall(); if (moved) { s.fresh = true; calm = 0; } else calm++;
    },
    tool() { if (!hand_ || !s) return; const k = size.side ? 1.25 : 0.95; const m = Light.times([1, 0, 0, 1, hand_.x, hand_.y + 6], Light.times(Light.turned(hand_.turn * 0.5), [k, 0, 0, k, 0, 0])); Light.add(grip, m, word.key, 1, parts.trowel); Light.add(blade, m, '#dfe6ea', 1, parts.trowel); Light.add(edge, m, '#a9b7c0', 1, parts.trowel); },
    fit, stop: rest,
  };
})();
