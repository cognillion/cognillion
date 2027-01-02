// The mock-up: a word and a stranger that grow from one root. Everything is drawn from the few numbers in `now`.
const $ = (id) => document.getElementById(id);
const SVG = 'http://www.w3.org/2000/svg';
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ask = new URLSearchParams(location.search);
const speed = Number(ask.get('speed')) || 1; // only for testing
let lang = ask.get('lang') === 'he' ? 'he' : 'en';
let dark = ask.has('dark') || (!ask.has('light') && matchMedia('(prefers-color-scheme: dark)').matches);
let who = ask.get('stranger') === 'shown' ? 'shown' : 'hidden';
let word = WORDS[lang];
let run = 0; // goes up when a word starts afresh, so that what was still going on stops
const told = (x) => (x.hidden ? x[who] : x); // what's said can depend on whether the stranger is hidden

// grow: the threads and the signs come up at the start. near: how many steps closer. a, b: how thick each side's root has become, from the plant down.
// up: the root comes out. face: the stranger turns around. sap: the root's colour climbs to the words. pop: the root swells for a moment.
const START = { grow: 0, near: 0, a: 0, b: 0, up: 0, face: 0, sap: 0, pop: 0, glove: 0, grip: 0, tug: 0, picture: 0 };
const now = { ...START };
const clamp = (x) => Math.min(1, Math.max(0, x));
const lerp = (from, to, t) => from + (to - from) * t;
const wait = (ms) => new Promise((done) => setTimeout(done, still ? Math.min(ms, 60) : ms / speed));
const mix = (one, two, t) => `rgb(${[1, 3, 5].map((i) => Math.round(lerp(parseInt(one.slice(i, i + 2), 16), parseInt(two.slice(i, i + 2), 16), t)))})`;
const chance = (seed) => { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };
const bold = (text) => text.replace(/\*([^*]+)\*(?!\w)/g, '<b>$1</b>');

// ---- Moving ----
const ease = { out: (t) => 1 - (1 - t) ** 3, both: (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2), spring: (t) => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2, even: (t) => t };
const moves = new Set();
let ticking = false;
function to(goal, ms, how = ease.out) {
  return new Promise((done) => {
    for (const m of moves) for (const k of Object.keys(goal)) delete m.goal[k];
    moves.add({ goal: { ...goal }, from: { ...now }, start: performance.now(), ms: still ? 1 : ms / speed, how, done });
    if (!ticking) { ticking = true; requestAnimationFrame(tick); }
  });
}
function tick(time) {
  for (const m of moves) {
    const t = clamp((time - m.start) / m.ms);
    for (const [k, v] of Object.entries(m.goal)) now[k] = lerp(m.from[k], v, m.how(t));
    if (t === 1) { moves.delete(m); m.done(); }
  }
  draw();
  if (moves.size) requestAnimationFrame(tick); else ticking = false;
}

// ---- The drawing: flat shapes, no outlines ----
const art = $('art');
const make = (name, parent, attributes = {}) => { const e = document.createElementNS(SVG, name); for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v); parent.append(e); return e; };
const patch = (parent, fill, d) => make('path', parent, { fill, d });
const parts = {};
function build() {
  art.replaceChildren();
  parts.sky = make('rect', art, { width: '100%', height: '100%' });
  parts.picture = make('g', art);
  parts.earth = make('path', art);
  parts.stones = make('g', art);
  parts.arm = make('g', art);
  for (const side of ['a', 'b']) for (const piece of ['Thread', 'Root', 'Stem', 'Leaf', 'Sap']) parts[side + piece] = make('path', art);
  parts.crumbs = make('g', art);
  parts.tap = make('g', art); // the root that both share
  parts.fingers = make('g', art);
  glove();
  const random = chance(77);
  parts.crumbList = Array.from({ length: 20 }, () => ({ e: make('path', parts.crumbs, { d: `M-${3 + random() * 6}-2L2-${3 + random() * 6}L${4 + random() * 6} 3L-1 ${3 + random() * 5}Z` }), x: random() * 2 - 1, y: random(), fall: 0.6 + random() * 0.8 }));
}

/** Codex's glove, from drafts/strangers-codex: the palm goes behind the stems, and the fingers hook around them from the far side. */
function glove() {
  const { arm, fingers } = parts; const [cloth, fold, shade] = ['#fff7e4', '#db9866', '#f2c69a'];
  parts.sleeve = patch(arm, '', 'M-1500-48L-100-35L-104 33L-1500 57Z'); parts.band = patch(arm, '', 'M-144-43L-97-37L-102 36L-141 39Z');
  patch(arm, '#331535', 'M-136-34l4 1-2 61h-4ZM-129-33l2 1-1 60h-2Z').setAttribute('opacity', 0.28);
  patch(arm, shade, 'M-104-32L-72-39 -34-37 12-40Q40-40 39-21L34 13Q31 34 10 34L-52 40 -79 34 -107 29Z');
  patch(arm, cloth, 'M-104-32L-72-39 -34-37 12-40Q40-40 39-21L33 10Q29 24 12 27L-63 28 -106 19Z');
  patch(arm, shade, 'M-97 23L-88 5 -90 22 -67 14 -83 28Z');
  const curl = make('g', fingers);
  parts.digits = [67, 71, 66, 57].map((long) => {
    const digit = make('g', curl);
    patch(digit, fold, `M0-8L-30-10 -${long - 7}-8Q-${long + 6}-4 -${long} 7L-${long - 7} 11 -8 12Q4 10 0-8Z`);
    patch(digit, cloth, `M0-8L-16-11 -${long - 5}-9Q-${long + 3}-5 -${long} 4L-${long - 7} 8 -9 9Q4 8 0-8Z`);
    patch(digit, shade, 'M-22-9L-19 1 -18-10Z');
    return digit;
  });
  parts.thumb = make('g', fingers);
  patch(parts.thumb, fold, 'M-9 4L-7-15 24-25 57-16Q72-11 64 1L57 5 32 1 13 14Z'); patch(parts.thumb, cloth, 'M-18-5L-5-18 19-29 56-21Q71-17 65-5L58 0 30-5 12 12 -8 18Z');
  patch(parts.thumb, shade, 'M30-5L19-9 6-1 20-6Z'); patch(parts.thumb, shade, 'M-10-2L1-9 -5 3Z');
}

/** Edges as scissors leave them. */
function cut(element, seed, by = 5) {
  const r = chance(seed); const j = () => (r() * by).toFixed(1);
  element.style.clipPath = `polygon(${j()}px ${j()}px, 48% ${(r() * 2).toFixed(1)}px, calc(100% - ${j()}px) ${j()}px, calc(100% - ${j()}px) calc(100% - ${j()}px), 55% calc(100% - ${(r() * 2).toFixed(1)}px), ${j()}px calc(100% - ${j()}px))`;
}

const size = {};
const spell = ([x, y, z]) => `${x}<i>${y}</i>${z}`;
/** The stranger's sign: its back, or its word. */
function turn(seen) {
  if (parts.seen === seen) return; parts.seen = seen;
  $('b').className = seen ? 'sign' : 'sign back'; $('b').innerHTML = seen ? spell(word.b.parts) : '?';
}
function measure() {
  const { clientWidth: W, clientHeight: H } = $('stage'); const small = H < 700;
  Object.assign(size, { W, H, wide: W >= 800 });
  const css = $('stage').style;
  let fit = size.wide ? Math.min(112, H * 0.15) : Math.min(84, H * (small ? 0.09 : 0.108));
  css.setProperty('--size', `${fit}px`);
  const widest = Math.max($('a').offsetWidth, $('probe').offsetWidth);
  if (widest > W * 0.66) { fit *= (W * 0.66) / widest; css.setProperty('--size', `${fit}px`); }
  size.a = { w: $('a').offsetWidth, h: $('a').offsetHeight }; size.b = { w: $('probe').offsetWidth, back: fit * 1.75, h: $('probe').offsetHeight };
  // The shared root is a taproot: two shoulders, one for each plant, and one tail.
  const tap = size.wide ? { w: Math.min(196, H * 0.24), h: Math.min(210, H * 0.255) } : small ? { w: 116, h: 118 } : { w: 136, h: 146 };
  size.tap = tap; css.setProperty('--root-size', `${tap.w * (word.root.includes('\n') ? 0.25 : 0.35)}px`); $('root').style.width = `${tap.w}px`;
  // Before: the ground is high, and what's below it is seen. After: it's low, and the root is out.
  const top = small ? 44 : 50; const high = size.a.h + 8;
  const [a, b] = [top + high / 2, top + high * (size.wide ? 0.62 : 1.53)];
  const under = b + size.b.h / 2; // below both words there's room for the glove
  const talkTop = H - (size.wide ? 188 : small ? 206 : 232);
  size.before = { a, b, ground: under + (size.wide ? 92 : Math.min(84, small ? 58 : H * 0.105)), root: talkTop - tap.h };
  size.after = { a, b, crown: under + (size.wide ? 74 : Math.min(66, H * 0.09)) };
  now.low = H - ($('stage').classList.contains('out') ? talk.offsetHeight + 34 : size.wide ? 190 : 225); // where the ground ends up when the root is out
  const r = chance(5);
  parts.stones.replaceChildren(...Array.from({ length: 16 }, () => { const s = 6 + r() * 15; const [x, y] = [r() * W, r()]; const e = make('path', parts.stones, { d: `M${-s} 0L${-s * 0.4}${-s * 0.7}L${s * 0.7}${-s * 0.5}L${s}${s * 0.2}L${s * 0.1}${s * 0.6}Z` }); e.at = [x, y]; return e; }));
  drawTap(); drawPicture(); draw();
}

/** The shared root, drawn around its top middle: a beet with a round top, where both sides come in, and one long tail. */
function drawTap() {
  const { w, h } = size.tap; const g = parts.tap; g.replaceChildren();
  const at = (d) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${(x * w).toFixed(1)} ${(y * h).toFixed(1)}`);
  // Fine roots at the sides, then the body, then the side that's in shade, then the rings
  for (const c of [[-0.4, 0.46, -0.55, 0.52, -0.55, 0.64, -0.74, 0.69], [-0.25, 0.68, -0.38, 0.72, -0.34, 0.84, -0.49, 0.9], [0.42, 0.42, 0.57, 0.44, 0.57, 0.58, 0.73, 0.58], [0.27, 0.64, 0.4, 0.69, 0.36, 0.8, 0.52, 0.86], [-0.07, 0.86, -0.1, 0.93, -0.17, 0.94, -0.2, 1.02]]) {
    patch(g, word.keyShade, strip([0, 2, 4, 6].map((i) => [c[i] * w, c[i + 1] * h]), 0, 1, (t) => lerp(w * 0.06, 1.2, t)));
  }
  patch(g, word.key, at('M-0.17 0C-0.32 -0.01 -0.45 0.06 -0.47 0.17C-0.49 0.3 -0.42 0.43 -0.34 0.55C-0.26 0.67 -0.15 0.76 -0.09 0.85C-0.03 0.94 0.05 1 0.19 1.05C0.1 0.97 0.07 0.91 0.1 0.84C0.15 0.74 0.27 0.66 0.36 0.52C0.44 0.4 0.5 0.27 0.47 0.15C0.44 0.05 0.31 0 0.17 0.01L0.02 -0.025Z'));
  patch(g, word.keyShade, at('M0.47 0.15C0.5 0.27 0.44 0.4 0.36 0.52C0.27 0.66 0.15 0.74 0.1 0.84C0.07 0.91 0.1 0.97 0.19 1.05C0.05 0.99 0 0.92 0.02 0.84C0.06 0.72 0.19 0.63 0.28 0.5C0.37 0.36 0.43 0.24 0.4 0.06C0.44 0.09 0.46 0.12 0.47 0.15Z'));
  patch(g, word.keyShade, at('M-0.47 0.24L-0.37 0.257L-0.46 0.278ZM-0.4 0.46L-0.17 0.478L-0.37 0.495ZM0.29 0.5L0.12 0.525L0.27 0.54ZM-0.29 0.63L-0.03 0.65L-0.25 0.665ZM-0.14 0.785L0.03 0.8L-0.115 0.815ZM-0.33 0.05L-0.22 0.07L-0.35 0.08Z'));
}

/** What the sky turns into at the end. Each pair has its own. */
function drawPicture() {
  const { W, H } = size; const c = tint(); const g = parts.picture; g.replaceChildren(); const turning = make('g', g); parts.turning = turning;
  if (word.picture === 'embers') { // flames, one inside the other: Codex's, a little sharper
    const r = Math.max(W, H) * 1.2;
    for (let i = 12; i > 0; i--) { const s = (i * r) / 10; patch(turning, c.tones[i % 3], `M0 ${-s}Q${s} ${s * 0.1} 0 ${s}Q${-s} ${s * 0.1} 0 ${-s}Z`); }
  } else { // an eye that opens, with its lashes
    const r = Math.max(W * 0.62, 300); const lid = r * 0.62;
    for (let i = -6; i <= 6; i++) { const x = i * r * 0.15; const y = -lid * (1 - (i / 7.5) ** 2) * 0.72; const long = r * 0.42; const lean = i * r * 0.07; patch(turning, c.tones[2], `M${x - r * 0.045} ${y + 14}L${x + lean} ${y - long}L${x + r * 0.045} ${y + 14}Z`); }
    patch(turning, c.tones[2], `M${-r * 1.05} 0Q0 ${-lid * 1.72} ${r * 1.05} 0L${r * 1.5} ${r * 0.22}Q${r * 1.1} ${r * 0.2} ${r * 0.94} ${r * 0.1}Q0 ${lid * 1.5} ${-r * 1.05} 0Z`);
    patch(turning, c.tones[1], `M${-r * 0.92} 0Q0 ${-lid * 1.42} ${r * 0.92} 0Q0 ${lid * 1.3} ${-r * 0.92} 0Z`);
    make('circle', turning, { r: lid * 0.66, fill: c.tones[0] }); make('circle', turning, { r: lid * 0.36, fill: c.tones[2] });
  }
}

const tint = () => word.colours[dark ? 'dark' : 'light'];
function paint() {
  const c = tint(); const css = $('stage').style;
  for (const [k, v] of Object.entries({ a: c.a, b: c.b, 'b-back': c.bBack, 'b-root': c.bRoot, earth: c.earth, stone: c.stone, ink: c.ink, key: word.key, 'key-ink': word.keyInk })) { css.setProperty(`--${k}`, v); document.body.style.setProperty(`--${k}`, v); }
  parts.sky.setAttribute('fill', c.sky); parts.earth.setAttribute('fill', c.earth); parts.stones.setAttribute('fill', c.stone); parts.crumbs.setAttribute('fill', c.earth);
  parts.band.setAttribute('fill', word.key); parts.sleeve.setAttribute('fill', c.cuff);
  for (const side of ['a', 'b']) { parts[`${side}Thread`].setAttribute('fill', mix(c[`${side}Root`], c.earth, 0.3)); parts[`${side}Sap`].setAttribute('fill', word.key); }
  $('dark').textContent = word.names.dark[+dark];
}

const curve = (p, t) => { const u = 1 - t; return [0, 1].map((i) => u ** 3 * p[0][i] + 3 * u * u * t * p[1][i] + 3 * u * t * t * p[2][i] + t ** 3 * p[3][i]); };
/** A root or a stem: part of a curve as one flat shape, as thick at every point as `wide` says. */
function strip(p, from, end, wide) {
  const left = []; const right = []; const N = 18;
  for (let i = 0; i <= N; i++) {
    const t = lerp(from, end, i / N); const [x, y] = curve(p, t); const [x2, y2] = curve(p, t + 0.01);
    const long = Math.hypot(x2 - x, y2 - y) || 1; const w = Math.max(0, wide(t) / 2 + Math.sin(i * 1.9) * 0.5);
    left.push(`${(x + ((y2 - y) / long) * w).toFixed(1)} ${(y - ((x2 - x) / long) * w).toFixed(1)}`); right.unshift(`${(x - ((y2 - y) / long) * w).toFixed(1)} ${(y + ((x2 - x) / long) * w).toFixed(1)}`);
  }
  return `M${left.join('L')}L${right.join('L')}Z`;
}

function draw() {
  const { W, H, before, wide, tap } = size; const mid = W / 2; const c = tint(); const { up, near, face } = now;
  const top = size.after.crown + (wide ? 62 : 50); const room = clamp((now.low - 8 - top) / tap.h); // a long text leaves less room for the root
  const after = { ...size.after, ground: now.low, root: now.low - 8 - tap.h * room }; const k = lerp(1, room, clamp(up)); const [tw, th] = [tap.w * k, tap.h * k];
  const first = word.dir === 'rtl' ? 1 : -1;
  const ground = lerp(before.ground, after.ground, up);
  const lift = Math.sin(now.tug * 40) * 2.5 * (now.tug > 0 && now.tug < 1 ? 1 : 0) - now.tug * 15;
  const crown = lerp(before.ground, after.crown, up) + lift;
  const rootY = lerp(before.root, after.root, up) + lift * 0.7; // what's pulled above is felt below
  const wobble = Array.from({ length: 13 }, (_, i) => `L${(W * i) / 12} ${(ground + Math.sin(i * 2.4) * 4 - (i % 3)).toFixed(1)}`).join('');
  parts.earth.setAttribute('d', `M0 ${H + 60}${wobble}L${W} ${H + 60}Z`);
  for (const s of parts.stones.children) s.setAttribute('transform', `translate(${s.at[0]} ${ground + 24 + s.at[1] * (H - before.ground)})`);

  if ((face >= 0.5) !== parts.seen) turn(face >= 0.5);
  const thin = clamp(now.grow / 0.62); const rise = ease.spring(clamp((now.grow - 0.55) / 0.45)); // the threads come up from the root, and then the plants
  const apart = Math.min(wide ? 480 : 999, W * 0.35); // how far the stems are from the middle at first
  const away = near < 3 ? lerp([1, 0.66, 0.34][Math.floor(near)], [0.66, 0.34, 0][Math.floor(near)], near % 1) * apart + 9 : 9;
  for (const [side, s] of [['a', first], ['b', -first]]) {
    const x = mid + s * away; const g = now[side]; const loop = up * (wide ? 76 : 34);
    const [sx, sy] = [mid + s * tw * 0.29, rootY + th * 0.13]; const deep = sy - crown; const full = tw * 0.24;
    const p = [[x, crown - 6], [x + s * loop, crown + deep * 0.62], [sx + s * (Math.max(0, away - tw * 0.3) * 0.36 + loop * 0.8), sy - deep * 0.46], [sx, sy + 3]];
    // A thread joins the plant to the root from the start. Its right answer makes a real root of it, from the plant down.
    parts[`${side}Thread`].setAttribute('d', thin && g < 1 ? strip(p, 1 - thin, 0.99, (t) => 5 + 8 * t ** 5) : '');
    let d = '';
    if (g > 0.01) {
      d = strip(p, 0, Math.min(g, 0.99), (t) => lerp(15, full, t ** 1.7) * (g < 1 ? clamp((g - t) * 5 + 0.12) : 1));
      for (const [i, at] of [0.16, 0.34, 0.55].entries()) if (g > at) { const [px, py] = curve(p, at); const way = i % 2 ? -s : s; const long = clamp((g - at) * 4) * (i % 2 ? 20 : 23 - i * 2); d += strip([[px, py], [px + way * long * 0.5, py + 3], [px + way * long * 0.9, py + long * 0.3], [px + way * long, py + long * 0.7]], 0, 1, (t) => lerp(7, 1.5, t)); }
    }
    parts[`${side}Root`].setAttribute('d', d); parts[`${side}Root`].setAttribute('fill', mix(c[`${side}Root`], c[side], clamp(up)));

    const w = side === 'b' ? lerp(size.b.back, size.b.w, face) : size.a.w; const h = size[side].h; const edge = 12;
    const y = lerp(crown, lerp(before[side], after[side], up) + lift, rise);
    const aside = wide ? Math.max(0, w / 2 + 14 - away) : up * 22; // on a computer neither word crosses the middle
    const cx = Math.min(W - edge - w / 2, Math.max(edge + w / 2, x + s * aside));
    const thick = side === 'b' && who === 'hidden' ? Math.abs(1 - 2 * face) : 1; // seen from the side while it turns
    const drawn = side === 'b' ? (parts.seen ? size.b.w : size.b.back) : w;
    const foot = Math.min(cx + w / 2 - 14, Math.max(cx - w / 2 + 14, x));
    $(side).style.transform = `translate(${foot - ((foot - cx) / w + 0.5) * drawn * thick * rise}px, ${y - h / 2}px) scale(${thick * rise}, ${rise})`; // it turns around its post
    const stem = [[foot, y], [foot, lerp(y, crown, 0.4)], [x, lerp(y, crown, 0.6)], [x, crown + 2]];
    parts[`${side}Stem`].setAttribute('d', rise > 0.02 ? strip(stem, 0, 1, (t) => lerp(10, 15, t)) : ''); parts[`${side}Stem`].setAttribute('fill', c[side]);
    const low = side === 'a' && !wide ? lerp(y + h / 2, lerp(before.b, after.b, up) + size.b.h / 2, clamp(near - 2)) : y + h / 2; const ly = lerp(low, crown, 0.62); const big = rise * (1 - now.glove);
    parts[`${side}Leaf`].setAttribute('d', 'M0 8C14-16 34-18 48-10C40 8 20 16 0 8Z'); parts[`${side}Leaf`].setAttribute('fill', c[side]);
    parts[`${side}Leaf`].setAttribute('transform', `translate(${x} ${ly}) scale(${s * big} ${big})`);

    // The root's own colour runs a little way up each side, further with each right answer, and at the end all the way to the word.
    const reach = clamp(now.sap * 1.8); const start = 1 - lerp(0.2 + 0.34 * g, 1, reach); const most = lerp(9, full * 0.72, g);
    let sap = thin === 1 ? strip(p, start, 0.99, (t) => lerp(now.sap ? 6 : 0, most, ((t - start) / (1 - start)) ** 1.5)) : '';
    if (now.sap > 0.55) sap += strip(stem, 1 - clamp((now.sap - 0.55) / 0.45), 1, () => 6);
    parts[`${side}Sap`].setAttribute('d', sap);

    const [kx, ky] = curve(p, up ? 0.45 : 0.4); const label = $(`k${side}`); const lw = label.offsetWidth;
    label.style.textAlign = s < 0 ? 'right' : 'left';
    label.style.transform = `translate(${Math.max(8, Math.min(W - lw - 8, kx + s * (full * 0.5 + 18) - (s < 0 ? lw : 0)))}px, ${ky - label.offsetHeight / 2 + (1 - up) * 8}px)`;
  }
  const pop = 1 + Math.sin(now.pop * Math.PI) * 0.09;
  parts.tap.setAttribute('transform', `translate(${mid} ${rootY}) scale(${pop * k})`);
  $('root').style.transform = `translate(${mid - tap.w / 2}px, ${rootY + th * 0.3 - $('root').offsetHeight / 2}px) scale(${pop * k})`;
  const tag = $('tag'); tag.style.textAlign = first < 0 ? 'right' : 'left'; // on the side of the word that's known
  tag.style.transform = `translate(${mid + first * (tw * 0.5 + 14) - (first < 0 ? tag.offsetWidth : 0)}px, ${rootY + th * 0.34 - tag.offsetHeight / 2}px)`;

  // The glove comes from where reading starts, and is as big as the room below the lower sign.
  const gx = mid + first * (1 - now.glove) * (W * 0.5 + 170); const gap = crown - lift - (before.b + size.b.h / 2); const unit = wide ? 1.15 : 0.92; const fit = Math.min(1, (gap - 6) / (91 * unit));
  for (const g of [parts.arm, parts.fingers]) { g.setAttribute('transform', `translate(${gx} ${crown - gap / 2 + 3}) scale(${-first * (wide ? 1 : 0.9)} ${fit * unit})`); g.style.display = now.glove > 0.01 ? '' : 'none'; }
  parts.digits.forEach((f, i) => { const t = clamp(now.grip * 1.24 - i * 0.08); f.setAttribute('transform', `translate(${37 - i * 2} ${-27 + 17 * i}) rotate(${(i - 1.5) * (2 + 9 * (1 - t))}) scale(${0.17 + t * 0.83} 1)`); });
  parts.thumb.setAttribute('transform', `translate(-65 -12) rotate(${-19 + 35 * now.grip + 4 * now.tug})`);

  const t = now.picture; parts.picture.style.opacity = Math.min(1, t * 1.4);
  parts.turning.setAttribute('transform', word.picture === 'eye' ? `translate(${mid} ${lerp(size.a.h, after.crown, 0.75)}) scale(1 ${lerp(0.04, 1, t)})` : `translate(${mid} ${after.crown}) scale(${lerp(0.3, 1, t)})`);
  for (const k of parts.crumbList) { const t = clamp((up - 0.05) / 0.95); k.e.setAttribute('transform', `translate(${mid + k.x * (70 + tap.w * 0.4)} ${lerp(before.ground + 20 + k.y * 120, after.ground + 30, Math.min(1, t * t * k.fall * 1.7))}) rotate(${t * k.x * 200})`); k.e.style.opacity = up > 0.02 && up < 1 ? 1 : 0; }
}

// ---- The round ----
const talk = $('talk'); const stage = $('stage');
async function say(html) {
  const mine = run; talk.classList.add('away'); await wait(230); if (mine !== run) return;
  talk.innerHTML = html; talk.querySelectorAll('.row button').forEach((b, i) => cut(b, 31 + i * 7));
  if (stage.classList.contains('out')) to({ low: size.H - talk.offsetHeight - 34 }, 450, ease.both); // the ground makes room for what's said
  talk.classList.remove('away'); delete talk.dataset.busy;
}
const press = (selector, does) => { const b = talk.querySelector(selector); if (b) b.onclick = does; };
const label = (id, [x, y]) => { $(id).innerHTML = `${x}<small>${y}</small>`; $(id).classList.add('there'); draw(); };
const later = (ms, does) => { const mine = run; wait(ms).then(() => { if (mine === run) does(); }); };

function question(n) {
  const step = word.steps[n]; const right = told(step.right); let tried = 0; const mine = run;
  say(`${n ? '' : `<p class="lead">${bold(told(word.lead))}</p>`}<p id="line">${bold(told(step.ask))}</p><div class="row">${told(step.choices).map((x) => `<button data-x="${x}">${x}</button>`).join('')}</div>`).then(() => {
    talk.querySelectorAll('.row button').forEach((button) => {
      button.onclick = async () => {
        if (button.classList.contains('no') || talk.dataset.busy) return;
        const good = button.dataset.x === right; talk.dataset.busy = 1;
        if (n === 2) { button.classList.add('held'); await pull(); button.classList.remove('held'); if (mine !== run) return; }
        if (good) return n === 2 ? meet(step) : closer(n, step);
        if (n === 2) slip();
        tried++; Sound.miss(); button.classList.add('no', 'shake');
        $('line').innerHTML = bold(step.no[button.dataset.x]);
        if (tried === 2) talk.querySelector('.row button:not(.no)').classList.add('held'); // nothing is left to choose
        delete talk.dataset.busy;
      };
    });
  });
}
/** A right answer: that side's thread thickens down to the root, and the root answers. */
async function closer(n, step) {
  Sound.step(n);
  to({ near: n + 1 }, 1100, ease.spring); to({ [n ? 'b' : 'a']: 1 }, 950, ease.both);
  later(720, () => { now.pop = 0; to({ pop: 1 }, 420, ease.even); if (n) label('kb', step.key); else $('root').classList.add('known'); });
  await say(`<p>${bold(step.found)}</p><div class="row"><button id="go">${word.next}</button></div>`);
  press('#go', () => question(n + 1));
}
/** The glove takes hold and pulls, the same way whatever the answer. */
async function pull() {
  const mine = run; to({ near: 3 }, 600, ease.both);
  for (const [goal, ms] of [[{ glove: 1 }, 600], [{ grip: 1 }, 140], [{ tug: 0.55 }, 330], [{ tug: 0.1 }, 170], [{ tug: 0.99 }, 520]]) {
    if (mine !== run) return;
    if (goal.tug > 0.5) Sound.tug();
    await to(goal, ms);
  }
}
/** The root doesn't give. The glove lets go and waits close by. */
function slip() { const mine = run; to({ grip: 0, tug: 0 }, 160).then(() => { if (mine !== run) return; to({ glove: size.wide ? 0.66 : 0.5 }, 500, ease.both); to({ near: 2 }, 700, ease.spring); }); }
/** Out it comes. The stranger turns around on the way, and the root's colour climbs up to what the two words share. */
async function meet(step) {
  const mine = run; talk.classList.add('away'); $('kb').classList.remove('there');
  Sound.home(); stage.classList.add('out');
  to({ picture: 1 }, 1900); to({ tug: 0 }, 900); to({ up: 1 }, 1000, ease.spring);
  later(260, () => to({ face: 1 }, 560, ease.both)); later(620, () => to({ sap: 1 }, 800, ease.both)); later(1330, () => stage.classList.add('met'));
  await wait(1050); if (mine !== run) return;
  to({ grip: 0 }, 200).then(() => { if (mine === run) to({ glove: 0 }, 700, ease.both); });
  label('ka', word.a.knot); label('kb', word.b.knot);
  await wait(300); if (mine !== run) return;
  last(step);
}
async function last(step = word.steps[2]) {
  await say(`<p>${bold(step.found)}</p><div class="row"><button id="quiz">${word.finish}</button><button id="all" class="second">${word.whole}</button></div>`);
  press('#quiz', quiz); press('#all', family);
}
/** For somebody else: the stranger turns its back again, and nothing gives the answer away. */
async function quiz() {
  const secret = (hide) => { for (const id of ['ka', 'kb']) $(id).classList.toggle('there', !hide); $('root').classList.toggle('known', !hide); stage.classList.toggle('met', !hide); to({ face: hide ? 0 : 1 }, 560, ease.both); to({ sap: hide ? 0 : 1 }, 700, ease.both); };
  secret(true);
  await say(`<p>${word.quizLead}</p><p class="big">${word.quiz[0]}</p><div class="row"><button id="show">${word.answer}</button></div>`);
  press('#show', async () => {
    if (talk.dataset.busy) return; talk.dataset.busy = 1; secret(false);
    await say(`<p class="big">${word.quiz[0]}</p><p>${word.quiz[1]}</p><div class="row"><button id="again" class="second">${word.again}</button><button id="other" class="second">${word.other}</button></div>`);
    press('#again', start); press('#other', swap);
  });
}
function family() {
  const others = word.steps.flatMap((s) => told(s.choices).filter((x) => x !== told(s.right)).map((x) => [x, s.no[x]]));
  $('family').innerHTML = `<h2>${word.root.replace('\n', ' ')}</h2><dl>${word.family.map(([x, y]) => `<dt>${x}</dt><dd>${y}</dd>`).join('')}</dl><h3>${word.notFamily}</h3><dl>${others.map(([x, y]) => `<dt>${x}</dt><dd>${y.replace(/\*/g, '')}</dd>`).join('')}</dl><div class="row"><button id="back">${word.back}</button></div>`;
  $('family').hidden = false; $('family').scrollTop = 0; cut($('back'), 9); $('back').onclick = () => { $('family').hidden = true; }; $('back').focus({ preventScroll: true });
}

function swap() { lang = lang === 'en' ? 'he' : 'en'; word = WORDS[lang]; start(); }
function start() {
  run++; for (const m of moves) m.goal = {};
  delete talk.dataset.busy; Object.assign(now, START, { face: who === 'shown' ? 1 : 0 }); document.documentElement.lang = lang; document.documentElement.dir = word.dir; $('family').hidden = true;
  stage.classList.remove('out', 'met'); $('root').classList.remove('known');
  $('a').innerHTML = spell(word.a.parts); $('probe').innerHTML = spell(word.b.parts); parts.seen = null; turn(who === 'shown'); cut($('a'), 11, 7); cut($('b'), 16, 7);
  for (const id of ['ka', 'kb']) $(id).classList.remove('there');
  $('root').textContent = word.root; $('tag').innerHTML = `${word.tag[0]}<small>${word.tag[1]}</small>`; $('tag').classList.add('there');
  $('lang').textContent = word.names.lang; $('lang').lang = lang === 'en' ? 'he' : 'en'; $('who').textContent = word.names.who[who]; $('sound').textContent = word.names.sound[Sound.off ? 1 : 0];
  paint(); measure(); question(0); to({ grow: 1 }, 1300, ease.even);
}

build();
$('lang').onclick = swap;
$('who').onclick = () => { who = who === 'hidden' ? 'shown' : 'hidden'; start(); };
$('dark').onclick = () => { dark = !dark; paint(); drawPicture(); draw(); };
$('sound').onclick = () => { Sound.off = !Sound.toggle(); $('sound').textContent = word.names.sound[Sound.off ? 1 : 0]; };
addEventListener('resize', measure);
document.fonts.load('700 40px Poster', 'aק').then(() => document.fonts.load('500 20px Plain', 'aק')).then(start);
