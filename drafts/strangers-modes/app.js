// Everything that's drawn. It follows from the few numbers in `now`, while a year or a day goes by. What falls and flies is in air.js, the light is in light.js, and the places are in lands.js.
// round.js plays the round, deeper.js and dig.js go down to an older root, and day.js has what's around the rounds: the title, the way to the next words, and the plants of the day.
const $ = (id) => document.getElementById(id);
const SVG = 'http://www.w3.org/2000/svg';
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ask = new URLSearchParams(location.search);
let speed = Number(ask.get('speed')) || 1; // only for testing
const kept = (key, usual) => { try { return localStorage.getItem('stranger:' + key) ?? usual; } catch { return usual; } };
const keep = (key, value) => { try { localStorage.setItem('stranger:' + key, value); } catch { /* then it lasts until the page closes */ } };
/** ?word=grammar, or ?word=2, starts with those two words: without the title, and nothing is saved. */
const direct = (() => { const x = ask.get('word'); if (!x) return ''; const l = PAIRS.he[x] || (ask.get('lang') === 'he' && !PAIRS.en[x]) ? 'he' : 'en'; return PAIRS[l][x] ? x : DAYS[l][Number(x) - 1] ?? ''; })();
let lang = direct ? (PAIRS.he[direct] ? 'he' : 'en') : (ask.get('lang') ?? kept('lang', 'en')) === 'he' ? 'he' : 'en';
let dark = ask.has('dark') || (!ask.has('light') && matchMedia('(prefers-color-scheme: dark)').matches);
let mode = ['easy', 'normal', 'advanced'].includes(ask.get('mode')) ? ask.get('mode') : kept('mode', 'normal');
let returned = ask.has('later'); // the same words, a month later
Sound.volume = Number(kept('volume', 80));
let word = pairOf(lang, direct || DAYS[lang][0]);
let scene = 'round'; // or 'title', or 'day': the plants of the day
let clan = null; // deeper.js: the plant that was pulled out, when its root turns out to have an older one below it
let herd = []; // day.js: plants that were pulled out before, on the way to the next words and at the end of the day
let only = null; // 'b' when a plant has only one sign
let run = 0; // goes up when something starts afresh, so that what was still going on stops
const who = () => (mode === 'easy' && !returned && !clan ? 'shown' : 'hidden');
const told = (x) => (x.hidden ? x[who()] : x); // what's said can depend on whether the second word is hidden
const wayOf = () => (word.dir === 'rtl' ? -1 : 1);

// grow: what's there at the start comes up. two: the second plant follows only when it's asked for. At 1 its thread has reached the ground and there's a seedling, and at 2 its sign has opened. near: how many steps closer. a, b: how thick each side's root has become, from the plant down.
// season: 0 to 3, a year in four skies; 4 is the evening in which one digs deeper, and -1 what was there before this pair. storm: bad weather. dry: how much the plants suffer. shine: the sun after a right answer. gust, wa, wb: signs that sway. fa, fb, fc: flowers. feel: the shared root reaches for a wrong word and lets go.
// tall: how high what's said is. k0 to k4: the branches of the family. up: the root comes out. face: the hidden word turns around. trip: how far its letters are on their way from the oldest form to today's. fly: a right answer on its way to the tree. wake: a root that's just been found lights up. wonder, dance: what an older root shows at the end, and how it moves. sap: the root's colour climbs to the words. pop: the root swells for a moment.
// others: on a phone, the little plants of wrong answers stand beside the shared root, and it makes room for them. old: the older step on the root gathers out of its cloud. map: the map behind a word's page opens. trail: how many seconds its root has been on its way. glide: the map moves on to another word.
// tree: the root goes back into the ground, where the whole family grows. limb: for how many seconds it has been growing. pick: the light goes over to another word there. pull: that word comes into the picture.
// gaze: how far we've come around the plant, 0 to 3 with the questions. What lies far behind it moves the most. 1.5 is the middle.
// hang: the limbs of the shared root dangle. walk: from one pair's land to the next one's. blink: of the eyes in the smoke. name, lamps: the letters of the title come up, and light climbs into them. script: from the signs of three thousand years ago to today's letters. cross: on their way into the other alphabet. d0 to d3: the plants of the day. web: the threads between them.
const START = { grow: 0, two: 0, near: 0, a: 0, b: 0, up: 0, face: 0, trip: 9, sap: 0, pop: 0, row: 0, k0: 0, k1: 0, k2: 0, k3: 0, k4: 0, fly: 0, glove: 0, grip: 0, tug: 0, picture: 0, season: 0, storm: 0, dry: 0, shine: 0, gust: 0, wa: 0, wb: 0, feel: 0, fa: 0, fb: 0, fc: 0, wake: 1, wonder: 0, dance: 1, sway: 1, blink: 1, walk: 1, hang: 1, name: 0, lamps: 0, script: 0, cross: 1, d0: 0, d1: 0, d2: 0, d3: 0, web: 0, map: 0, trail: 0, glide: 1, old: 0, tree: 0, limb: 0, pick: 1, pull: 1, gaze: 1.5, others: 0 };
const now = { ...START };
const clamp = (x) => Math.min(1, Math.max(0, x));
const lerp = (from, to, t) => from + (to - from) * t;
const wait = (ms) => new Promise((done) => setTimeout(done, still ? Math.min(ms, 60) : ms / speed));
const mix = (one, two, t) => `#${[1, 3, 5].map((i) => Math.round(lerp(parseInt(one.slice(i, i + 2), 16), parseInt(two.slice(i, i + 2), 16), t)).toString(16).padStart(2, '0')).join('')}`;
const chance = (seed) => { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };
const bold = (text) => text.replace(/\*([^*]+)\*(?!\w)/g, '<b>$1</b>').replace(/(^|[^א-ת])([א-ת]׳?(?:־[א-ת]׳?)+)(?![א-ת])/g, (_, before, root) => before + root.replace(/־/g, '־\u2060')); // the letters of a Hebrew root stay on one line. Nowhere a pattern that looks back, (?<!…): iPhones before iOS 16.4 can't read those, and then nothing at all would run

// ---- Moving ----
const ease = { out: (t) => 1 - (1 - t) ** 3, both: (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2), spring: (t) => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2, even: (t) => t };
const moves = new Set();
let ticking = false;
function to(goal, ms, how = ease.out) {
  return new Promise((done) => {
    for (const m of moves) for (const k of Object.keys(goal)) delete m.goal[k];
    moves.add({ goal: { ...goal }, from: { ...now }, start: performance.now(), ms: still ? 1 : ms / speed, how, done });
    ticking = true; wakeUp();
  });
}
/** A number that runs once from 0 to 1, for something that swings and comes to rest. */
const pulse = (key, ms) => { now[key] = 0; to({ [key]: 1 }, ms, ease.even); };
let looping = false; let before_ = 0; let shown_ = 0;
const wakeUp = () => { if (!looping) { looping = true; requestAnimationFrame(loop); } };
/** One loop for everything that moves. It rests as soon as nothing does. */
function loop(time) {
  if (Life.moves && !moves.size && Air.resting && !hand.moves && !Dig.moves && !Tree.moves && !Pulse.many && performance.now() > lit && time - shown_ < 30) { before_ = 0; requestAnimationFrame(loop); return; } shown_ = time; // while only a creature moves, every other frame is enough
  const from = performance.now(); try { if (moves.size) tick(time); if (Light.on) { if (!Air.resting) Air.step(time); hand.step(); Dig.step(time); Pulse.step(time); Life.step(time); } Tree.step(); if (Light.on) shine(false); } // a mistake in one frame must not stop the game
  finally { ticking = moves.size > 0; looping = ticking || Tree.moves || (Tree.on && performance.now() < lit) || (Light.on && (!Air.resting || performance.now() < lit || hand.moves || Dig.moves || Life.moves)); if (looping) requestAnimationFrame(loop); else if (Light.on && Light.half) shine(); if (before_) Light.watch(time - before_, performance.now() - from); before_ = looping ? time : 0; }
}
function tick(time) {
  for (const m of moves) {
    const t = clamp((time - m.start) / m.ms);
    for (const [k, v] of Object.entries(m.goal)) now[k] = lerp(m.from[k], v, m.how(t));
    if (t === 1) { moves.delete(m); m.done(); }
  }
  draw();
}

// ---- The drawing: flat shapes, no outlines ----
const art = $('art');
const make = (name, parent, attributes = {}) => { const e = document.createElementNS(SVG, name); for (const [k, v] of Object.entries(attributes)) { e['$' + k] = v; e.setAttribute(k, v); } parent.append(e); return e; };
/** Changes a part of the drawing. While the light is on nobody sees the SVG, so then it's only noted, for light.js to read. */
const both = ask.has('both'); // for the tests, which measure the SVG
const put = (e, key, value) => { const k = '$' + key; if (e[k] === value) return; e[k] = value; if (!Light.on || both) e.setAttribute(key, value); };
const fade = (e, value) => { if (e.$fade === value) return; e.$fade = value; if (!Light.on || both) e.style.opacity = value; };
/** What was only noted gets into the SVG after all, when the light goes out. */
const restore = () => { for (const e of art.querySelectorAll('*')) { for (const k of ['d', 'fill', 'stroke', 'transform', 'r']) if (e['$' + k] !== undefined) e.setAttribute(k, e['$' + k]); if (e.$fade !== undefined) e.style.opacity = e.$fade; } };
/** The size of a piece of text, and its place in what it's in. It's measured again only when something was written since, not in every frame. */
let written = 0; const box = (e) => { if (e.$when !== written) { e.$when = written; e.$box = { x: e.offsetLeft, y: e.offsetTop, w: e.offsetWidth, h: e.offsetHeight }; } return e.$box; };
const patch = (parent, fill, d) => make('path', parent, { fill, d });
const parts = {};
function build() {
  art.replaceChildren(); stage.classList.remove('pens');
  parts.sky = make('rect', art, { width: '100%', height: '100%' });
  // Three groups that lie at different distances, and move against each other when the pointer moves
  const [high, far, near] = (parts.layers = [0, 1, 2].map(() => make('g', art)));
  parts.sun = make('g', high); parts.rays = make('path', parts.sun); parts.disc = make('path', parts.sun);
  parts.clouds = [0, 1].map(() => make('path', high, { d: 'M-70 0L-76-16Q-66-38-38-33Q-26-62 8-54Q36-60 46-36Q74-40 78-15L70 0Z' }));
  parts.was = make('path', far); parts.land = make('g', far); for (const k of ['plume', 'far', 'slope', 'crater']) parts[k] = make('path', parts.land);
  parts.hill = make('path', near);
  parts.picture = make('g', art); parts.wonder = make('g', art);
  parts.bank = make('path', art);
  parts.grass = make('path', art);
  parts.earth = make('path', art); parts.depth = [2, 1, 0].map(() => make('path', art)).reverse(); parts.cracks = make('path', art); parts.cover = make('path', art);
  parts.stones = make('g', art); parts.threads = make('g', art); // threads.js
  parts.guests = make('g', art); parts.guests.inserts = () => Life.paint(); // who lives there: life.js
  parts.arm = make('g', art);
  for (const side of ['a', 'b']) for (const piece of ['Thread', 'Root', 'Stem', 'Leaf', 'Twin', 'Sap']) parts[side + piece] = make('path', art);
  Threads.stop(); parts.garden = make('g', art);
  parts.crumbs = make('g', art);
  parts.branches = [0, 1, 2, 3, 4].map(() => make('path', art));
  parts.feeler = make('path', art); parts.packets = make('g', art); // life.js
  parts.title = make('g', art); // the letters of the title, and what they grow on
  parts.tap = make('g', art); // the root that both share
  parts.sand = make('g', art); // loose soil that lies over it: dig.js
  parts.fingers = make('g', art);
  glove(); papers();
  const random = chance(77); { const r = chance(31); parts.cuts = Array.from({ length: 116 }, () => r() * 2 - 1); }
  parts.tufts = Array.from({ length: 46 }, (_, i) => ({ x: (i + random()) / 46, h: 7 + random() * 12, lean: random() * 8 - 4 })); parts.splits = [0.09, 0.2, 0.37, 0.61, 0.78, 0.92].map((x) => ({ x: x + random() * 0.04, h: 0.5 + random() * 0.6 }));
  put(parts.disc, 'd', Array.from({ length: 13 }, (_, i) => { const a = (i * Math.PI * 2) / 13; const r = 1 - (i % 3) * 0.035; return `${i ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(3)} ${(Math.sin(a) * r).toFixed(3)}`; }).join('') + 'Z');
  put(parts.rays, 'd', Array.from({ length: 11 }, (_, i) => { const a = (i * Math.PI * 2) / 11; const p = (r, b) => `${(Math.cos(a + b) * r).toFixed(3)} ${(Math.sin(a + b) * r).toFixed(3)}`; return `M${p(1.12, -0.13)}L${p(i % 2 ? 1.75 : 2.1, 0)}L${p(1.12, 0.13)}Z`; }).join(''));
  parts.crumbList = Array.from({ length: 20 }, () => ({ e: make('path', parts.crumbs, { d: `M-${3 + random() * 6}-2L2-${3 + random() * 6}L${4 + random() * 6} 3L-1 ${3 + random() * 5}Z` }), x: random() * 2 - 1, y: random(), fall: 0.6 + random() * 0.8 }));
}

/** Codex's glove, from drafts/strangers-codex: the palm goes behind the stems, and the fingers hook around them from the far side. */
function glove() {
  const { arm, fingers } = parts; const [cloth, fold, shade] = ['#fff7e4', '#db9866', '#f2c69a'];
  parts.sleeve = patch(arm, '', 'M-1500-48L-100-35L-104 33L-1500 57Z'); parts.band = patch(arm, '', 'M-144-43L-97-37L-102 36L-141 39Z');
  fade(patch(arm, '#331535', 'M-136-34l4 1-2 61h-4ZM-129-33l2 1-1 60h-2Z'), 0.28);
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

/** Edges as scissors leave them. Every corner is a part of the width and of the height, and a few pixels. */
function cut(element, seed, by = 5) {
  const r = chance(seed); const j = () => +(r() * by).toFixed(1); const k = () => +(r() * 2).toFixed(1); const corners = [[0, j(), 0, j()], [0.48, 0, 0, k()], [1, -j(), 0, j()], [1, -j(), 1, -j()], [0.55, 0, 1, -k()], [0, j(), 1, -j()]];
  element.corners = corners; element.style.clipPath = `polygon(${corners.map(([x, dx, y, dy]) => `calc(${x * 100}% + ${dx}px) calc(${y * 100}% + ${dy}px)`).join(', ')})`;
}

const talk = $('talk'); const stage = $('stage');
const size = {};
const spell = ([x, y, z]) => `${x}<i>${y}</i>${z}`;
/** An old form as three pieces, like `parts`: what's before the part that lights up, that part, and the rest. */
const formed = ({ list }) => { const text = list.join(''); const [x, rest] = text.split('['); const [y, z] = rest.split(']'); return [x, y, z]; };
/** The hidden word's sign: its back, or its word. `old`: an older form of it, for when the light is off. */
function turn(seen, old = null) {
  if (parts.seen === seen && parts.old === old) return; parts.seen = seen; parts.old = old;
  $('b').className = seen ? 'sign' : 'sign back'; $('b').classList.toggle('arabic', old?.font === 'arabic'); $('b').innerHTML = seen ? spell(old ? formed(old) : word.b.parts) : `?`; written++; parts.formed = old && !Light.on ? $('b').offsetWidth : 0;
}
/** A low window, like that of a phone that's held sideways or of a small laptop, would cut off the answers. There the stage stays this high, and all of it is shown smaller. */
const LOW = 600;
/** Has the browser given the page a size yet? A tab that opens in the background, or comes back with the browser, may have none at first. */
const hasRoom = () => stage.parentNode.clientWidth > 0 && innerHeight > 0;
function measure() {
  if (!hasRoom()) return; // a window that's minimized
  stage.style.setProperty('--zoom', 1); stage.classList.remove('zoomed'); size.zoom = Math.min(1, Math.max(0.3, stage.clientHeight / LOW)); if (size.zoom < 1) { stage.style.setProperty('--zoom', size.zoom); stage.classList.add('zoomed'); }
  const { clientWidth: W, clientHeight: H } = stage; const small = H < 700; const low = W < 800 ? H < 800 : small; // on most phones the signs leave more room to what's below the ground
  // wide: both signs stand at the same height. side: what's said and what's pressed stand at the two sides of the root.
  Object.assign(size, { W, H, wide: W >= 800, side: W >= 1100 && H >= 600 }); const { wide, side } = size;
  stage.classList.toggle('wide', wide); stage.classList.toggle('broad', side); stage.classList.toggle('side', side && scene !== 'day'); stage.classList.toggle('day', scene === 'day');
  const css = stage.style; const tall = wide && !side ? clamp((H - 800) / 380) : 0; /* a tablet held upright has room for more of everything */
  let fit = side ? Math.min(144, H * 0.155) : wide ? Math.min(112 + 24 * tall, H * 0.124) : Math.min(84, H * (low ? 0.09 : 0.108));
  css.setProperty('--size', `${fit}px`);
  const widest = Math.max($('a').offsetWidth, $('probe').offsetWidth);
  const most = wide ? Math.min(1, (W - 262) / ($('a').offsetWidth + $('probe').offsetWidth)) : Math.min(1, (W * 0.66) / widest); if (most < 1) { fit *= most; css.setProperty('--size', `${fit}px`); }
  size.fit = fit; size.a = { w: $('a').offsetWidth, h: $('a').offsetHeight }; size.b = { w: $('probe').offsetWidth, back: fit * 1.4, h: $('probe').offsetHeight };
  // Before: the ground is high, and what's below it is seen. After: it's low, and the root is out.
  const top = side ? Math.min(38, H * 0.044) : low ? 44 : 52; const high = size.a.h + 8;
  const [a, b] = [top + high / 2, top + high * (wide ? 0.62 : 1.53)];
  const under = b + size.b.h / 2; // below both words there's room for the glove
  const ground = under + (side ? Math.min(124, H * 0.135) : wide ? Math.min(84 + 50 * tall, H * 0.096 + 24 * tall) : Math.min(84, low ? 58 : H * 0.105));
  // The shared root is a taproot. On a computer it fills the ground between the question and the answers.
  const { head, low: tips } = rooted(); const foot = H - ground - Math.min(40, H * 0.05); const deep = side ? Math.min(420, (foot - 60) / tips, (foot - 22) / (tips + head)) : 0;
  const tap = side ? { w: deep * 0.9, h: deep } : wide ? { w: Math.min(196 + 66 * tall, H * 0.24), h: Math.min(210 + 70 * tall, H * 0.255) } : small ? { w: 116, h: 118 } : { w: 136, h: 146 };
  size.tap = tap; $('root').style.width = `${tap.w}px`; $('root').style.height = `${tap.h}px`; fitRoot();
  const talkTop = H - (wide ? 208 : small ? 206 : 232);
  size.before = { a, b, ground, root: side ? ground + Math.max(60, deep * head + 22) : Math.max(ground + (wide ? 46 : Math.max(30, tap.h * head + 14)), talkTop - tap.h) };
  const neck = side ? Math.min(100, H * 0.105) : wide ? Math.min(74, H * 0.084) : Math.min(66, H * 0.09); // At the end both signs stand side by side, also on a phone: that leaves more room for the root. Only very long words stay one above the other there.
  const fits = (W - 24) / (size.a.w + size.b.w + 10); size.row = !wide && fits > 0.72 ? Math.min(1, fits) : 0; const beside = top + high * 0.62; size.stack = { b, crown: under + neck }; size.after = { a, ...(size.row ? { b: beside, crown: beside + (size.b.h / 2) * size.row + neck } : size.stack) };
  css.setProperty('--between', `${tap.w * 2 * Math.max(0.585, rooted().reach) + 88}px`); css.setProperty('--talk-top', `${Math.max(ground + 78, size.after.crown + 78 + tap.h * 0.13)}px`);
  // The clouds stay in the free sky, between and beside the signs, wherever those stand in each season.
  const first = word.dir === 'rtl' ? 1 : -1; const apart = Math.min(side ? 540 : 480, W * (side ? 0.325 : 0.35)); const bw = who() === 'shown' ? size.b.w : size.b.back;
  size.sky = [[], []]; // how big a cloud can be there
  const beside_ = (i) => { const half = size.a.w / 2; return Math.min(W - 12 - half, Math.max(12 + half, W / 2 - apart * [1, 0.66, 0.34, 0.34][i] - 9)) + half + 48; }; // on a phone: where a cloud has room beside the upper sign, seen from its side of the screen
  if (!wide) size.sky = [[1.24, 0, 1.24, 1.24], [0, 1, 2, 3].map((i) => (beside_(i) > W - 42 ? 0 : 9))]; size.clouds = !wide ? [[Math.min(W * 0.17, W / 2 - size.a.w / 2 - 62), W * 0.2, W * 0.2, W * 0.2], [0.8, 0.68, 0.78, 0.78].map((x, i) => Math.max(x * W, beside_(i)))].map((list) => list.map((x) => (first < 0 ? x : W - x))) : [0, 1, 2, 3].map((i) => {
    const away = i ? apart * [1, 0.66, 0.34, 0.34][i] + 9 : 0; const sun = W / 2 - first * W * SUN.wide[0][i]; const stands = (s, half) => [Math.min(W - 108 - half, Math.max(108 + half, W / 2 + s * (i ? Math.max(away, half + 14) : 0))), half]; const taken = [stands(first, size.a.w / 2), ...(i > 1 ? [stands(-first, bw / 2)] : []), [sun, 70]].sort((p, q) => p[0] - q[0]);
    const free = []; let from = 52; for (const [x, half] of taken) { free.push([from, x - half]); from = Math.max(from, x + half); } free.push([from, W - 52]); return free.sort((p, q) => (q[1] - q[0]) - (p[1] - p[0])).slice(0, 2).sort((p, q) => p[0] - q[0]);
  }).reduce((all, list) => { list.forEach(([p, q], n) => { all[n].push((p + q) / 2); size.sky[n].push(Math.max(0, q - p - (side ? 56 : 36)) / 156); }); return all; }, [[], []]);
  now.low = lowest(); now.tall = talk.offsetHeight || now.tall || 216; size.dense = (devicePixelRatio || 1) * size.zoom; Light.size(W, H, size.dense);
  const r = chance(5);
  parts.stones.replaceChildren(...Array.from({ length: 26 }, () => { const s = 6 + r() * 15; const [x, y] = [r() * W, r()]; const e = make('path', parts.stones, { d: `M${-s} 0L${-s * 0.4}${-s * 0.7}L${s * 0.7}${-s * 0.5}L${s}${s * 0.2}L${s * 0.1}${s * 0.6}Z` }); e.at = [x, y, s]; e.style.transition = 'opacity 0.4s'; return e; }));
  size.flower = side ? 58 : wide ? 48 : 38; css.setProperty('--flower', `${size.flower}px`); Air.size(W, H, size.dense);
  if (size.side) $('beds').replaceChildren(); $('beds').style.setProperty('--bed', `${wide ? 170 : Math.min(106, W / 2 - tap.w * Math.max(0.5, rooted().reach) - 17)}px`); stage.querySelectorAll('#talk [data-weed], #beds [data-weed]').forEach((e) => grow(e)); fitGarden(); fitKin(); written++; drawTap(); drawPicture(); clan?.fit(); Title.fit(); fitWords(); fitDay(); Atlas.fit(); if (stage.classList.contains('reading')) pressed_(); Tree.fit(); if (scene !== 'round' && now.web > 0) weave_(); Dig.fit(); parts.whole = false; draw(); if (stage.classList.contains('kin')) fitWords(); /* now it's known where the notes are */ sweep(); carve(); shine();
}
/** Where a box of the window is on the stage, whatever size the stage is shown in. */
const onStage = (q, s = stage.getBoundingClientRect()) => { const k = size.zoom || 1; return { left: (q.left - s.left) / k, top: (q.top - s.top) / k, width: q.width / k, height: q.height / k }; };
/** Everything that's there to be read or pressed, as boxes: left, top, right and bottom. */
function readable(room) {
  const s = stage.getBoundingClientRect(); const taken = []; const range = document.createRange(); const take = (r) => { if (!r.width) return; const q = onStage(r, s); taken.push([q.left - room, q.top - room, q.left + q.width + room, q.top + q.height + room]); };
  for (const e of talk.querySelectorAll('p')) { range.selectNodeContents(e); for (const q of range.getClientRects()) take(q); } for (const e of talk.querySelectorAll('.row button, input, .write button, .sprig')) take(e.getBoundingClientRect()); for (const e of $('beds').children) take(e.getBoundingClientRect()); for (const id of ['ka', 'kb']) if ($(id).classList.contains('there')) take($(id).getBoundingClientRect()); return taken;
}
/** The stones in the soil stay away from everything that's there to be read, pressed or followed. */
function sweep() {
  const { W, side, wide, tap } = size; const out = stage.classList.contains('out'); const ground = scene === 'day' ? size.day?.ground ?? size.ground : out ? lowest() : size.before.ground; const room = side ? 20 : 11; const taken = readable(room);
  for (const c of Threads.chains) for (const [x, y] of c.list) taken.push([x - 7, y - 7, x + 7, y + 7]); for (const g of garden) taken.push([g.at - 34, ground, g.at + 34, ground + (side ? 90 : 62)]);
  const [top, k] = parts.tap.at ?? [ground, 1]; if (scene === 'day') for (const x of herd) taken.push(x.room()); else if (!out) taken.push([W / 2 - tap.w * k * (rooted().reach + 0.04) - room, 0, W / 2 + tap.w * k * (rooted().reach + 0.04) + room, top + tap.h * k * (rooted().low + 0.03) + room], [W * 0.13, 0, W * 0.87, ground + (side ? 84 : wide ? 60 : 48)]); // the root, and the threads that lead to it
  let other = false; for (const e of parts.stones.children) { const [x, y] = [e.at[0], ground + 24 + e.at[1] * (size.H - size.before.ground)]; const w = e.at[2]; const want = taken.some(([l, t, r, b]) => x + w > l && x - w < r && y + w * 0.6 > t && y - w * 0.7 < b) ? 0 : 1; if (e.want !== want) other = true; e.want = want; if (!Light.on) fade(e, want); } if (other) awake(480);
}
/** Where the ground ends up when the root is out: on a computer nearly at the bottom, on a phone above what's said. */
const lowest = () => size.H - (size.side ? 34 : stage.classList.contains('out') ? talk.offsetHeight + (size.wide ? 48 + clamp((size.H - 700) / 400) * 35 : 34 + clamp((size.H - 700) / 140) * 8) : size.wide ? 210 : 225); // on a large screen the root is long, and so are its tips below the surface

/** The color of a part of the shared root: 0 is its own, and 1 is its shade. */
const tone = (dark, { key, keyShade } = word) => mix(key, keyShade, dark);
/** The shared root, drawn around its top middle out of several sheets: fine roots, the limbs that hang from it, its body, the side that's in shade, a few lines, and what lies on it. Its shapes are in roots.js. */
function drawTap() {
  const { w, h } = size.tap; const g = parts.tap; const shape = rooted(); g.replaceChildren(); const hangs = (x) => x?.hangs && [x.hangs[0] * w, x.hangs[1] * h, x.swings];
  const add = (d, dark, paper, from) => { const e = patch(g, tone(dark), d); Object.assign(e, { dark, paper, hangs: hangs(from) }); };
  for (const c of shape.hairs) add(strip([0, 2, 4, 6].map((j) => [c[j] * w, c[j + 1] * h]), 0, 1, (t) => lerp(w * 0.045, 1.2, t)), 1, parts.lampFine, shape.limbs[c[8]]);
  for (const x of shape.limbs) add(x.vine ? Shape.vine(x.vine, w, h) : Shape.round(x.points, w, h), x.dark, parts.lampLimb, x);
  add(Shape.round(shape.body, w, h), 0, parts.lamp); if (shape.shade) add(Shape.round(shape.shade, w, h), 1, parts.lampShade);
  for (const x of shape.marks) add(Shape.vine(x, w, h), 1, parts.lampRings); for (const x of shape.coat ?? []) add(Shape.round(x.points, w, h), x.dark, parts.lampCoat);
  if (shape.face) { const ink = (d, state) => { const e = patch(g, word.keyInk, d); Object.assign(e, { state, paper: parts.lampInk }); }; const [mx, my] = shape.face.mouth; const dot = (x, y, r, tall = 1) => Shape.round(Array.from({ length: 8 }, (_, i) => [x + Math.cos((i * Math.PI) / 4) * r, y + (Math.sin((i * Math.PI) / 4) * r * tall * w) / h]), w, h); const bow = (x, y, half, deep) => Shape.vine([[x - half, y, 0.005], [x, y + deep, 0.013], [x + half, y, 0.005]], w, h);
    for (const [x, y] of shape.face.eyes) { ink(bow(x, y, 0.027, 0.014), 'asleep'); ink(dot(x, y, 0.0165, 1.25), 'awake'); } ink(bow(mx, my, 0.024, 0.008), 'quiet'); ink(dot(mx, my + 0.004, 0.021, 1.4), 'cries'); }
}
/** Its limbs hang on it like those of a paper puppet. They're dragged along when it's pulled, and dangle until they come to rest. */
function dangle() {
  const t = now.hang; const swing = Math.sin(t * 22) * (1 - t) ** 2 * 1.2 * (t > 0 && t < 1 ? 1 : 0) - now.tug * 0.5;
  for (const e of parts.tap.children) if (e.hangs) { const [x, y, much] = e.hangs; put(e, 'transform', `translate(${x} ${y}) rotate(${(swing * much).toFixed(2)}) translate(${-x} ${-y})`); }
    else if (e.state) { const awake_ = now.tug > 0.3 || now.up > 0.02; const cries = now.up > 0.02 && t > 0 && t < 0.5; fade(e, { asleep: !awake_, awake: awake_, quiet: !cries, cries }[e.state] ? 1 : 0); }
}

/** A flame as large as `s`, with a hole as large as `hole`. Its last piece lies on its first, so that no seam shows. */
function flame(s, hole) {
  const N = 48; const at = (i, k) => { const t = (i % N) / (N / 2); const v = t % 1; const u = 1 - v; const way = t < 1 ? 1 : -1; return [way * 2 * u * v * k, way * (v * v - u * u) * k + 0.2 * u * v * k]; }; // two bows, down on the right and up on the left
  const [out, back] = [[], []]; for (let i = 0; i <= (hole ? N + 1 : N - 1); i++) { out.push(...at(i, s)); if (hole) back.unshift(...at(i, hole)); } return new Outline([Float32Array.from([...out, ...back])], hole ? null : fan(N));
}
const fan = (n) => { const f = []; for (let i = 1; i < n - 1; i++) f.push(0, i, i + 1); return f; };
/** What the sky turns into at the end. Each pair has its own: lands.js. */
function drawPicture() { const g = parts.picture; g.replaceChildren(); parts.scene = PICTURES[word.picture](make('g', g), tint()); if (now.picture === 1) parts.scene.live?.(); }

const tint = () => word.colours[dark ? 'dark' : 'light'];
/** What there was before a pair's first moment: the evening of the title, or the last colors of the pair before. */
let dawn = null; const early_ = () => (dawn && now.season < 0 ? clamp(-now.season) : 0);
/** The soil has each pair's own color too, and changes on the way from one to the next. */
function soil() { const c = tint(); const t = early_(); if (!t) return c; const d = dawn[dark ? 'dark' : 'light']; if (d.was) return { earth: mix(c.earth, d.was.earth, clamp(now.up)), stone: mix(c.stone, d.was.stone, clamp(now.up)) }; return d.earth ? { earth: mix(c.earth, d.earth, t), stone: mix(c.stone, d.stone, t) } : c; }
const pale = (color) => Light.rgb(color).reduce((sum, x) => sum + x, 0) > 420;
function paint() {
  const c = tint(); const css = $('stage').style; const out = c.inkOut ?? c.ink;
  for (const [k, v] of Object.entries({ a: c.a, b: c.b, 'b-back': c.bBack, 'b-root': c.bRoot, earth: c.earth, stone: c.stone, ink: c.ink, 'ink-out': out, key: word.key, 'key-ink': word.keyInk, 'key-shade': word.keyShade, halo: `${c.earth}d0`, 'halo-out': pale(out) ? `${c.earth}d8` : 'transparent', 'halo-nav': pale(c.ink) ? `${c.earth}c0` : '#ffffff94', 'halo-nav-out': pale(out) ? `${c.earth}e0` : '#ffffff8c' })) { css.setProperty(`--${k}`, v); document.body.style.setProperty(`--${k}`, v); }
  for (const [k, v] of [['paper', dark ? '#2b1b40' : '#fff7e4'], ['paper-ink', dark ? '#fdeade' : '#27123a'], ['paper-line', dark ? '#4a3766' : '#e6d5b8']]) css.setProperty(`--${k}`, v);
  put(parts.band, 'fill', word.key); put(parts.sleeve, 'fill', c.cuff); soils();
  for (const side of ['a', 'b']) { put(parts[`${side}Thread`], 'fill', mix(c[`${side}Root`], c.earth, 0.3)); put(parts[`${side}Sap`], 'fill', word.key); }
}
function soils() {
  const c = soil(); const paper = Light.on ? soilPaper() : c.earth; put(parts.earth, 'fill', paper); put(parts.stones, 'fill', Light.on ? mix(paper, '#ffffff', 0.1) : c.stone); put(parts.crumbs, 'fill', c.earth);
  parts.depth.forEach((e, i) => put(e, 'fill', Light.on ? mix(paper, mix(word.key, '#a03020', 0.55), [0.8, 0.5, 0.24][i]) : mix(c.earth, c.stone, 0.75 - i * 0.22)));
}

// ---- The year: winter, spring, summer, harvest (in Hebrew: a dry summer, the first rain, winter, spring). At the volcano and in the desert it's one day ----
const ILL = { blizzard: '#8b9fb6', hail: '#7c8ea6', gale: '#ab8262', drought: '#ef8a3a', ash: '#85767f', whirl: '#d09a58' }; const DRY = ['drought', 'whirl'];
/** How dark it is: on the title, at the end of the day, and where one digs deeper. */
const dusk = () => Math.max(clamp(now.season - 3), dawn?.night ? early_() : 0);
const blend = (p, q, t) => (typeof p === 'string' ? mix(p, q, t) : lerp(p ?? 0, q ?? 0, t));
/** The colour or number that a season has, on the way from one season to the next. */
function season(key) { const y = tint().year; if (early_()) return blend(dawn[dark ? 'dark' : 'light'][key], y[0][key], now.season + 1); const i = Math.max(0, Math.min(y.length - 2, Math.floor(now.season))); return blend(y[i][key], y[i + 1][key], clamp(now.season - i)); }
/** Hills: three bows, each of which goes on in the direction of the one before. */
function bows(ground, high, a, b) {
  const { W } = size; const y = (k) => ground - high * k; const list = [[0, y(a)]]; let [cx, cy] = [W * 0.17, y(1.5)]; let [px, py] = list[0];
  for (const [x, to_] of [[W * 0.36, y(0.8)], [W * 0.7, y(b)], [W, y(1.1)]]) { for (let i = 1; i <= 14; i++) { const t = i / 14; const u = 1 - t; list.push([u * u * px + 2 * u * t * cx + t * t * x, u * u * py + 2 * u * t * cy + t * t * to_]); } cx = 2 * x - cx; cy = 2 * to_ - cy; px = x; py = to_; }
  list[0][0] = -EDGE; list.at(-1)[0] = W + EDGE; return list;
}
/** Where the sun stands in each of the four moments: how far from the middle, as a part of the width, on the side where the second word comes up, and how far down. */
const SUN = { wide: [[0.25, 0.25, 0.36, 0.38], [0.3, 0.3, 0.3, 0.3]], phone: [[0.34, 0.2, 0.36, 0.36], [0.36, 0.42, 0.3, 0.3]] };
const EDGE = 84; // so much wider than the picture is what moves against each other
/** What lies on the horizon, or the nearer line of it. */
function horizon(name, ground, near) {
  const { W, H, side, wide, before } = size; const land = LANDS[name]; const shape = near ? land.near : land.far; const low = Math.min(H, ground + 14);
  if (!shape) return below(near ? bows(ground, side ? 58 : wide ? 44 : 32, 1.35, 0.55) : bows(ground, side ? Math.min(128, before.ground * 0.36) : wide ? 88 : 62, 0.7, 1.25), low);
  const key = `${name} ${near} ${W} ${H} ${Math.round(before.ground)} ${word.dir}`; const places = (horizon[key] ??= (() => { const [at, long] = [land.at(), land.wide()]; const N = wide ? 96 : 56; const xs = [...Array.from({ length: N + 1 }, (_, i) => -EDGE + ((W + 2 * EDGE) * i) / N), ...(land.marks ?? []).map((u) => at + u * long).filter((x) => x > -EDGE && x < W + EDGE)].sort((p, q) => p - q); const base = near ? land.base * 0.8 : land.base; const high = land.high(before.ground) * (near ? 0.56 : 1); return xs.map((x) => [x, high * (base + (1 - base) * shape((x - at) / long))]); })());
  return below(places.map(([x, h]) => [x, ground - h]), low);
}
function drawLand(ground, rim) {
  const { W, H, side, wide } = size; const { storm, shine } = now; const walk = scene !== 'title' ? now.walk : dawn?.land ? now.cross : 1; const hot = parts.ill === 'drought'; const dry = DRY.includes(parts.ill); const first = -wayOf(); if (early_() || parts.early) { parts.early = early_(); soils(); }
  const ill = dark ? mix(ILL[parts.ill ?? 'hail'], '#151033', 0.6) : ILL[parts.ill ?? 'hail']; const under = (key, by) => mix(season(key), ill, storm * by);
  put(parts.sky, 'fill', under('sky', 0.72)); put(parts.far, 'fill', under('far', 0.5)); put(parts.hill, 'fill', under('hill', 0.32));
  put(parts.far, 'd', horizon(word.land, ground)); put(parts.hill, 'd', horizon(word.land, ground, true)); const land = LANDS[word.land];
  if (land.more) { land.more(ground, land.high(size.before.ground), storm); put(parts.slope, 'fill', mix(under('far', 0.5), tint().earth, dark ? 0.3 : 0.2)); } else for (const k of ['slope', 'crater', 'plume']) put(parts[k], 'd', '');
  put(parts.plume, 'fill', mix(mix(season('sky'), season('far'), 0.34), ill, storm * 0.85)); put(parts.crater, 'fill', mix(season('sun'), '#ff6a26', 0.86)); fade(parts.crater, scene === 'day' ? 0 : 1);
  // On the way to the next words the land behind goes by, and the land in front comes closer. What's far away moves less.
  const stands = 1 - (land.sinks ?? 0) * dusk(); put(parts.land, 'transform', `translate(${walk < 1 ? (1 - walk) * W * 0.5 * wayOf() : 0} ${ground * (1 - stands)}) scale(1 ${stands})`);
  if (walk < 1 && dawn?.land) { put(parts.was, 'fill', dawn[dark ? 'dark' : 'light'].far); put(parts.was, 'd', horizon(dawn.land, ground)); put(parts.was, 'transform', `translate(${-walk * W * 0.5 * wayOf()} ${ground * walk}) scale(1 ${1 - walk})`); fade(parts.was, 1); } else if (parts.was.$fade !== 0) fade(parts.was, 0);
  // The sun climbs through the year. After a right answer it swells, and a drought makes it huge.
  const i = Math.max(0, Math.min(2, Math.floor(now.season))); const t = clamp(now.season - i); const e0 = early_(); const path = (list) => (e0 && dawn.land ? lerp(list[3], list[0], now.season + 1) : lerp(list[i], list[i + 1], t));
  const r = (side ? 50 : wide ? 40 : 30) * path([0.9, 1, 1.2, 1.1]) * (1 + Math.sin(shine * Math.PI) * 0.35 + (hot ? storm * 0.7 : 0));
  const at = SUN[wide ? 'wide' : 'phone']; const x = W / 2 - first * W * path(at[0]); const y = size.before.ground * path(at[1]) + (dry ? 0 : storm * 14);
  put(parts.sun, 'transform', `translate(${x} ${y}) scale(${r * (Light.on ? 1 - ease.both(clamp(now.picture * 1.8)) : 1) * (wide ? 1 : 1 - ease.both(clamp(now.wonder * 4))) * (dawn?.night ? 1 - clamp(e0 * 1.6) : 1)})`); put(parts.disc, 'fill', hot ? mix(season('sun'), '#ffdf9a', storm) : under('sun', 0.55));
  const glow = Math.max(Math.sin(shine * Math.PI), hot ? storm * 0.8 : 0); put(parts.rays, 'fill', season('sun')); fade(parts.rays, glow > 0.02 ? 1 : 0); put(parts.rays, 'transform', `rotate(${shine * 40 + now.gust * 26}) scale(${0.5 + glow * 0.5})`);
  for (const e of [parts.sun, ...parts.clouds]) fade(e, e !== parts.sun ? (1 - now.picture) * (1 - dusk()) * clamp(walk * 3 - 2) : Light.on ? 1 : 1 - now.picture);
  // Two light clouds move aside with the seasons; a dark one comes down over everything.
  parts.clouds.forEach((e, n) => { const most = (side ? 1.15 : wide ? 0.9 : 0.62) * (n ? 0.7 : 1); const k = (size.sky[n].length ? Math.min(most, path(size.sky[n])) : most) * (n || wide || clan ? 1 : lerp(1, ease.both(clamp(now.two - 1)), clamp(now.season - 1))); /* on a phone the first sign stands where this cloud will be, until the other sign opens */ if (k < most * 0.45) fade(e, 0); put(e, 'fill', mix(under('sky', 0.7), dark ? '#8a86b0' : '#ffffff', dark ? 0.22 : 0.5)); put(e, 'transform', `translate(${path(size.clouds[n])} ${n ? size.before.ground * 0.3 - (wide ? 0 : clamp((H - 700) / 140) * 8) : wide ? size.before.ground * 0.52 : Math.max(size.before.ground * 0.6, size.before.a + size.a.h / 2 + 50)}) scale(${k})`); });
  const low = (dry ? 0 : storm ** 1.6) * (side ? 74 : wide ? 60 : 50); // after the storm only its edge stays, above what's written in the corners
  put(parts.bank, 'fill', mix(ill, dark ? '#0c0a1e' : '#4b5670', dark ? 0.3 : 0.06));
  put(parts.bank, 'd', low > 1 ? `M0-5${Array.from({ length: 7 }, (_, n) => `${n ? '' : `L0 ${low * 0.6}`}Q${(W * (n + 0.5)) / 7} ${low * (1.25 + (n % 3) * 0.28)} ${(W * (n + 1)) / 7} ${low * (0.5 + ((n * 5) % 4) * 0.1)}`).join('')}L${W}-5Z` : '');
  // What lies on the ground, and what grows there
  const cover = season('cover'); const thick = season('thick'); const grass = season('grass') * (1 - now.dry * 0.5); const goes = walk < 1 ? (1 - walk) * wayOf() : 0; const place = (x) => (goes ? (((x + goes) % 1) + 1) % 1 : x);
  put(parts.cover, 'fill', cover); { const up_ = Array.from({ length: 25 }, (_, n) => [(W * n) / 24, n % 2 ? (rim[(n - 1) / 2][1] + rim[(n + 1) / 2][1]) / 2 : rim[n / 2][1]]); put(parts.cover, 'd', below(up_, up_.map(([, y], n) => Math.max(y, ground + Math.sin(n * 1.2) * 4 + thick * (n % 2 ? 0.55 : 1))))); }
  put(parts.grass, 'fill', cover); put(parts.grass, 'd', grass > 0.03 ? new Outline(parts.tufts.map(({ x: x_, h, lean }) => { const x = place(x_); return Float32Array.of(x * W - 4, ground + 4, x * W + lean + now.storm * first * -6, ground - h * grass * (side ? 1.4 : 1), x * W + 5, ground + 4); })) : NONE);
  const deep = hot ? storm * (side ? 64 : 40) : 0; put(parts.cracks, 'fill', under('hill', 0.3)); put(parts.cracks, 'd', deep > 1 ? parts.splits.map(({ x, h }) => { const [cx, d] = [x * W, deep * h]; return `M${cx - 9 * h} ${ground - 3}L${cx - 6} ${ground + d * 0.35}L${cx - 10} ${ground + d * 0.6}L${cx + 1} ${ground + d}L${cx - 1} ${ground + d * 0.6}L${cx + 6} ${ground + d * 0.35}L${cx + 9 * h} ${ground - 3}Z`; }).join('') : '');
  if (parts.stones.low !== ground || goes || parts.stones.goes) { parts.stones.low = ground; parts.stones.goes = goes; for (const s of parts.stones.children) put(s, 'transform', `translate(${place(s.at[0] / W) * W} ${ground + 24 + s.at[1] * (H - size.before.ground)})`); }
  size.ground = Air.ground = ground; hand.tilt();
}

/** The soil lies in layers. Around the root there's a pit, and every "Keep digging" pushes the layers further apart, so more of the light gets out. */
function drawPit(ground, rim, mid, root, tw, th, near) {
  const { W, H, side, wide } = size; const shape = rooted(); const [first, gap] = side ? [16, 17] : wide ? [12, 12] : [9, 8]; put(parts.earth, 'd', below(rim, H + 400)); const N = 13;
  const wide_ = Math.max(0.5, Title.blend('reach') - 0.02); /* there's room for its limbs */ const surface = (x) => { const i = Math.max(0, Math.min(11, Math.floor((x / W) * 12))); return lerp(rim[i][1], rim[i + 1][1], (x / W) * 12 - i); };
  parts.depth.forEach((e, i) => {
    const off = first + i * (4 + gap * Math.min(near, 2) * 0.5); const half = tw * wide_ + off * (wide_ > 0.5 ? 0.62 : 1); const deep = side ? root + th * 1.08 + off * 1.5 : Math.max(5 + i, Math.min(root + th * 1.05 + off * 0.9, H - now.tall - (wide ? 62 : 40) - ground + (i - 2) * 4)); // it ends above what's written, and closes when the ground sinks
    const lean = tw * shape.lean; if (i === 2) parts.pit = { half, deep, lean, arch: shape.arch }; const edge = (s, n) => { const u = n / N; return [mid + s * (half * (1 - u ** shape.arch[0]) ** shape.arch[1] + (n < N ? parts.cuts[((i + 1) * 29 + n + (s > 0 ? 14 : 0)) % parts.cuts.length] * (side ? 5 : 3) : 0)) + u * u * lean, ground + deep * u]; };
    const [l, r] = [edge(-1, 0), edge(1, 0)]; l[1] = surface(l[0]); r[1] = surface(r[0]); const top = rim.filter(([x]) => x > l[0] && x < r[0]); const k = top.length;
    const q = [...l, ...top.flat(), ...r]; for (let n = 1; n <= N; n++) q.push(...edge(1, n)); for (let n = N - 1; n > 0; n--) q.push(...edge(-1, n)); put(e, 'd', new Outline([Float32Array.from(q)], pitFaces(k, N)));
  });
}
const pitFaces = (k, N) => pitFaces[k] ??= (() => { const f = []; for (let i = 1; i <= k; i++) f.push(0, i, i + 1); const left = (n) => (n ? k + 1 + N + (N - n) : 0); for (let n = 0; n < N; n++) f.push(left(n), k + 1 + n, k + 2 + n, left(n), k + 2 + n, left(n + 1)); return f; })();

const curve = (p, t) => { const u = 1 - t; return [0, 1].map((i) => u ** 3 * p[0][i] + 3 * u * u * t * p[1][i] + 3 * u * t * t * p[2][i] + t ** 3 * p[3][i]); };
/** Outlines as numbers: the SVG gets them as text, and light.js as they are. A ring's points go along one side and come back along the other, so its triangles are known. */
class Outline {
  constructor(rings = [], faces = null) { this.rings = rings; this.faces = faces; }
  plus(other) { return new Outline([...this.rings, ...other.rings]); }
  toString() { return this.rings.map((p) => { let d = ''; for (let i = 0; i < p.length; i += 2) d += `${i ? 'L' : 'M'}${p[i].toFixed(1)} ${p[i + 1].toFixed(1)}`; return d + 'Z'; }).join(''); }
}
const NONE = new Outline();
const ROUGH = Array.from({ length: 19 }, (_, i) => Math.sin(i * 1.9) * 0.5);
/** A root or a stem: part of a curve as one flat shape, as thick at every point as `wide` says. */
function strip([[ax, ay], [bx, by], [cx, cy], [dx, dy]], from, end, wide) {
  const N = 18; const q = new Float32Array(N * 4 + 4); const last = q.length - 2;
  for (let i = 0; i <= N; i++) {
    const t = lerp(from, end, i / N); let u = 1 - t; const x = u * u * u * ax + 3 * u * u * t * bx + 3 * u * t * t * cx + t * t * t * dx; const y = u * u * u * ay + 3 * u * u * t * by + 3 * u * t * t * cy + t * t * t * dy;
    const v = t + 0.01; u = 1 - v; const x2 = u * u * u * ax + 3 * u * u * v * bx + 3 * u * v * v * cx + v * v * v * dx - x; const y2 = u * u * u * ay + 3 * u * u * v * by + 3 * u * v * v * cy + v * v * v * dy - y;
    const w = Math.max(0, wide(t) / 2 + ROUGH[i]) / (Math.sqrt(x2 * x2 + y2 * y2) || 1); q[i * 2] = x + y2 * w; q[i * 2 + 1] = y - x2 * w; q[last - i * 2] = x - y2 * w; q[last - i * 2 + 1] = y + x2 * w;
  }
  return new Outline([q]);
}
/** What lies below a line of points, down to `low` (a number, or the points of another line from the same places). */
function below(line, low) { const n = line.length; const q = new Float32Array(n * 4); line.forEach(([x, y], i) => { q[i * 2] = x; q[i * 2 + 1] = y; q[(2 * n - 1 - i) * 2] = x; q[(2 * n - 1 - i) * 2 + 1] = typeof low === 'number' ? low : low[i]; }); return new Outline([q]); }

const bloom = (id, x, y, by = 1) => { const k = now[id] * by; const e = $(id); e.spot = [x, y, k, (1 - k) * -120]; e.style.transform = `translate(${x}px, ${y}px) scale(${k}) rotate(${(1 - k) * -120}deg)`; };
/** Are the letters of the hidden word still on their way from its old form? Only with the light on; letters.js has them. */
const travels = () => Light.on && parts.way && parts.seen && now.trip < parts.way.stages.length - 1;
function draw() {
  if (scene === 'day' && herd.length) return drawDay(); if (Atlas.on) { if (!Light.on) Atlas.draw(); if (Atlas.covers) return; } if (Tree.on) { if (!Light.on) Tree.draw(); if (Tree.covers) return; fade(parts.tap, 0); }
  const { W, H, before, wide, tap, side: side_ } = size; const mid = W / 2 + (now.walk < 1 ? wayOf() * 1.15 * (1 - now.walk) * W : 0); const c = tint(); const { up, face } = now; const near = Math.max(0, now.near);
  const { low: tips } = rooted(); const head_ = Title.blend('head'); const under_ = before.ground + (wide ? 26 : 13); const foot = H - now.tall - (wide ? 46 : 24); const roomy = size.side ? 0 : 0.45 * (1 - ease.both(clamp(now.two))) * (1 - now.others); const squeeze = size.side ? 1 : Math.min(1 + roomy, Math.max(0.5, (foot - under_) / (tap.h * (tips + head_)))); const starts = size.side ? before.root : Math.max(under_ + head_ * tap.h * squeeze, Math.min(before.root + head_ * tap.h * Math.max(0, squeeze - 1), foot - tap.h * tips * squeeze)); // before it's pulled. As long as it's alone down there, it can be larger
  const rowX = size.row ? ease.both(clamp(now.row / 0.65)) : 0; const rowY = size.row ? ease.both(clamp((now.row - 0.3) / 0.7)) : 0; const { stack } = size; const done = { b: lerp(stack.b, size.after.b, rowY), crown: lerp(stack.crown, size.after.crown, rowY) }; size.crown = done.crown; // the signs on a phone: first they move apart, and then the lower one comes up beside the other
  const top = done.crown + (wide ? 56 : 42); const sits = now.low - 8 - (side_ ? Math.max(0, tap.h * (tips - 1) - 22) : 0); /* its tips stay clear of the edge of the screen */ const free_ = (sits - top) / tap.h; const room = side_ ? clamp(free_) : Math.min(1.25, Math.max(Math.min(1, free_), free_ / 1.3)); const long = side_ ? room : Math.min(1.6, free_); // a long text leaves less room for the root. On a phone it gets longer when there's room, for the line that's written on it, and only then wider
  const after = { ...size.after, ...done, ground: now.low, root: sits - tap.h * long }; const out = clan ? 0 : up; const k = lerp(squeeze, room, clamp(out)); const ky = lerp(squeeze, long, clamp(out)); const [tw, th] = [tap.w * k, tap.h * ky]; // an older root isn't pulled out: it stays in the ground, and comes up with it
  const first = word.dir === 'rtl' ? 1 : -1;
  const ground = lerp(before.ground, after.ground, up); const sunk = clan ? ground - before.ground : 0;
  const lift = Math.sin(now.tug * 40) * 2.5 * (now.tug > 0 && now.tug < 1 ? 1 : 0) - now.tug * 15;
  const crown = lerp(before.ground, after.crown, out) + sunk + lift;
  const rootY = lerp(starts, after.root, out) + sunk + lift * 0.7; // what's pulled above is felt below
  const rim = (size.rim = surface(ground));
  // On the title only its letters move, so there most of the picture can stay as it is.
  const rests = scene === 'title' && parts.whole ? `${rootY} ${now.tall} ${now.season} ${now.cross} ${dark}` : ''; if (!rests || parts.rests !== rests) { parts.rests = rests; drawPit(ground, rim, mid, starts - before.ground, tap.w * squeeze, tap.h * squeeze, near); drawLand(ground, rim); }
  const pop = (1 + Math.sin(now.pop * Math.PI) * 0.09) * now.wake; put(parts.tap, 'transform', `translate(${mid} ${rootY}) scale(${pop * k * (scene === 'title' ? Title.turns() : 1)} ${pop * ky})`); parts.tap.at = [rootY, k * now.wake, mid, ky * now.wake]; dangle(); if (rests) { Title.draw(ground, mid, rootY + th * 0.03); return Threads.draw(now.web); }

  if ((face >= 0.5) !== parts.seen) turn(face >= 0.5, face >= 0.5 && !Light.on ? parts.form : null);
  // The thread comes up from the root, and then the plant. The second one waits at the surface as a seedling, until its word is asked for.
  const { grow, two } = now; const room_ = only ? 0 : clan ? 1 : ease.both(clamp(two)); const bud = ease.spring(clamp(Math.min((grow - 0.6) / 0.4, (two - 0.72) / 0.28)));
  const comes = { a: [clamp(grow / 0.62), ease.spring(clamp((grow - 0.55) / 0.45)), 0], b: [clamp(Math.min(grow / 0.62, two / 0.8)), ease.spring(clamp(Math.min((grow - 0.55) / 0.45, (two - 1.1) / 0.9))), bud] };
  const apart = Math.min(size.side ? 540 : wide ? 480 : 999, W * (size.side ? 0.325 : 0.35)); // how far the stems are from the middle at first
  const away = (near < 3 ? lerp([1, 0.66, 0.34][Math.floor(near)], [0.66, 0.34, 0][Math.floor(near)], near % 1) * apart + 9 : 9) * room_; /* alone it stands right above the root, and it moves aside for the other one */ const going = travels(); $('b').classList.toggle('going', !!going); const seenWide = going ? Letters.at(parts.way, now.trip).wide * size.fit : parts.formed || size.b.w;
  { const met = now.sap > 0.78; if (met !== parts.met) { parts.met = met; stage.classList.toggle('met', met); } } // dark letters, as soon as the paper behind them is lit
  const wb = lerp(size.b.back, seenWide, face); const beside = size.row && !only ? lerp(1, Math.min(1, (W - 24) / (size.a.w + wb + 10)), rowX) : 1; const shift = -first * (Math.max(0, size.a.w * beside + 17 - W / 2) - Math.max(0, wb * beside + 17 - W / 2)) * rowX; // the longer word pushes the other one aside
  for (const [side, s] of [['a', first], ['b', -first]]) {
    if (only && side !== only) { for (const piece of ['Thread', 'Root', 'Stem', 'Leaf', 'Twin', 'Sap']) put(parts[side + piece], 'd', ''); bloom(`f${side}`, 0, 0); continue; }
    const [thin, rise, sprout] = comes[side]; const lone = clan && side === 'a'; const x = lone ? clan.x : mid + s * away; const g = now[side]; const loop = out * (size.side ? 60 : wide ? 76 : 34);
    const [sx, sy] = [mid + s * tw * lerp(0.1, 0.29, room_), rootY + th * lerp(0.05, 0.13, room_)]; const deep = sy - crown; const full = tw * 0.24;
    const p = [[x, crown - 6], [x + s * loop, crown + deep * 0.62], [sx + s * (Math.max(0, away - tw * 0.3) * 0.36 + loop * 0.8), sy - deep * 0.46], [sx, sy + 3]];
    size[`way-${side}`] = p; size[`post-${side}`] = null; const small = wide ? 1 : 0.8; const crowd = Math.max(0, ...garden.map((q) => (q.at - mid) * s > 0 ? clamp((q.w / 2 + 52 * small + 8 - Math.abs(q.at - x)) / 6) * now[`p${q.n}`] : 0)); // when a little plant stands there, what grows on this side turns to the other
    // A thread joins the plant to the root from the start. Its right answer makes a real root of it, from the plant down.
    put(parts[`${side}Thread`], 'd', thin && g < 1 ? strip(p, 1 - thin, 0.99, (t) => 5 + 8 * t ** 5) : NONE);
    let d = NONE;
    if (g > 0.01) {
      d = strip(p, 0, Math.min(g, 0.99), (t) => lerp(lone ? 3 + 12 * clamp(t * 5) : 15, full, t ** 1.7) * (g < 1 ? clamp((g - t) * 5 + 0.12) : 1));
      for (const [i, at] of [0.16, 0.34, 0.55].entries()) if (g > at) { const [px, py] = curve(p, at); const way = i % 2 ? -s : i ? s : s * (1 - 2 * crowd); const long = clamp((g - at) * 4) * (i % 2 ? 20 : 23 - i * 2); d = d.plus(strip([[px, py], [px + way * long * 0.5, py + 3], [px + way * long * 0.9, py + long * 0.3], [px + way * long, py + long * 0.7]], 0, 1, (t) => lerp(7, 1.5, t))); }
    }
    size[`tip-${side}`] = g > 0.01 && g < 0.99 ? curve(p, g) : null; put(parts[`${side}Root`], 'd', d); put(parts[`${side}Root`], 'fill', mix(c[`${side}Root`], c[side], clamp(out)));

    let stem = null; if (lone) bloom('fa', 0, 0); else {
    const w = (side === 'b' ? wb : size.a.w) * beside; const h = size[side].h; const edge = wide ? 108 : 12; // beside what stands in the corners
    const y = lerp(crown, lerp(before[side] + (wide || side === 'b' ? 0 : (before.b - before.a) * 0.5 * (1 - clamp(two - 1))), after[side], up) + lift, rise); /* on a phone the first one stands lower, as long as the sky is free */ { const e = $(side); const there = rise > 0.02; if (side === 'b' && e.$there !== there) { e.$there = there; e.style.visibility = there ? '' : 'hidden'; } }
    const aside = (wide ? Math.max(0, w / 2 + 14 - away) : lerp(out * 22, w / 2 + 5 - away, rowX)) * room_; // on a computer neither word crosses the middle
    const cx = now.walk < 1 ? x + s * aside : Math.min(W - edge - w / 2, Math.max(edge + w / 2, x + s * aside + shift));
    const thick = side === 'b' && face > 0 && face < 1 ? Math.abs(1 - 2 * face) : 1; // seen from the side while it turns
    const drawn = side === 'b' ? (parts.seen ? seenWide : size.b.back) : size.a.w; const tall = rise * beside;
    const foot = Math.min(cx + w / 2 - 14, Math.max(cx - w / 2 + 14, x));
    const swing = now[`w${side}`]; const gust = now.gust;
    const lean = rise * (Math.sin(swing * 19) * (1 - swing) * 7 * (swing > 0 && swing < 1 ? 1 : 0) + Math.sin(gust * 24 + (s > 0 ? 1 : 0)) * (1 - gust) * 5 * (gust > 0 && gust < 1 ? 1 : 0) + s * now.dry * 3.2); const rad = (lean * Math.PI) / 180; const arm = ((foot - cx) / w + 0.5) * drawn * thick * tall; // it turns and sways around its post
    $(side).style.transform = `translate(${foot - arm * Math.cos(rad)}px, ${y - h / 2 - arm * Math.sin(rad)}px) rotate(${lean}deg) scale(${thick * tall}, ${tall})`; $(side).spot = [foot - arm * Math.cos(rad), y - arm * Math.sin(rad), lean, thick * tall, tall, drawn, h]; // its left end at half its height
    const corner = s < 0 ? 12 - arm : drawn * thick * tall - arm - 12; const high = (h / 2) * beside - 9; const young = sprout ? 1 - clamp(rise) : 0; const tip_ = crown - sprout * (wide ? 30 : 21); /* a seedling has its flower at its tip */ bloom(`f${side}`, lerp(foot + corner * Math.cos(rad) + high * Math.sin(rad), x, young), lerp(y + corner * Math.sin(rad) - high * Math.cos(rad), tip_ - 4, young), 1 - young * 0.3);
    const head = Math.min(y, sprout ? tip_ : y); stem = [[foot, head], [foot, lerp(head, crown, 0.4)], [x, lerp(head, crown, 0.6)], [x, crown + 2]]; const shows = rise > 0.02 || sprout > 0.02; size[`post-${side}`] = shows ? stem : null;
    put(parts[`${side}Stem`], 'd', shows ? strip(stem, 0, 1, (t) => lerp(10, 15, t) * (1 - young * 0.45)) : NONE); put(parts[`${side}Stem`], 'fill', c[side]);
    const low = side === 'a' && !wide ? lerp(y + (h / 2) * beside, lerp(before.b, after.b, up) + (size.b.h / 2) * beside, clamp(near - 2)) : y + (h / 2) * beside; const ly = lerp(lerp(low, crown, 0.62), tip_ + 2, young); const big = Math.max(rise, sprout * 0.5) * (1 - now.glove);
    // The leaves: small in the first season, two by the third, and they hang when the weather is against them.
    const green = mix(c[side], '#8b6b45', now.dry * 0.7); const hang = now.dry * 62; const grown = 0.62 + 0.38 * clamp(now.season);
    let way = s * (1 - 2 * crowd); if (Math.abs(way) < 0.06) way = 0.06; // the two leaves of a seedling lie opposite each other
    for (const [piece, at, k, tip, turns] of [['Leaf', 0, grown, 0, 1], ['Twin', (wide ? -24 : -15) * (1 - young), lerp(clamp(now.season - 0.6) * 0.82, 0.84, young), -16 * (1 - young) - 64 * crowd * young, 1 - 2 * young]]) { const e = parts[side + piece]; put(e, 'd', 'M0 8C14-16 34-18 48-10C40 8 20 16 0 8Z'); put(e, 'fill', green); put(e, 'transform', `translate(${x} ${ly + at}) scale(${way * turns * big * k * small} ${big * k * small}) rotate(${tip + hang + Math.sin(now.gust * 30) * (1 - now.gust) * 14 * (now.gust > 0 ? 1 : 0)})`); }
    }

    // The root's own colour runs a little way up each side, further with each right answer, and at the end all the way to the word.
    const reach = clamp(now.sap * 1.8); const flows = clamp(Math.min(grow - 0.62, side === 'b' ? two - 0.8 : 1) * 5); const start = Math.min(0.97, 1 - lerp(0.2 + 0.34 * g, 1, reach) * flows); const most = lerp(9, full * 0.72, g);
    let sap = flows ? strip(p, start, 0.99, (t) => lerp(now.sap ? 6 : 0, most, ((t - start) / (1 - start)) ** 1.5)) : NONE;
    if (stem && now.sap > 0.55) sap = sap.plus(strip(stem, 1 - clamp((now.sap - 0.55) / 0.45), 1, () => 6));
    put(parts[`${side}Sap`], 'd', sap);

    const [kx, ky] = curve(p, out ? 0.45 : clan ? 0.5 : 0.4); const label = $(`k${side}`); const { w: lw, h: lh } = box(label);
    label.style.textAlign = s < 0 ? 'right' : 'left';
    let lt = Math.max(ky - lh / 2 + (1 - out) * 8, !wide && garden.length ? lerp(Math.min(ground + 58, H - now.tall - 26 - lh), 0, clamp(out * 3)) : 0); const gap = wide ? 17 : 8; const limbs_ = out > 0.5 ? rooted().rim.filter(([x_]) => x_ * s > 0).map(([x_, y_, r]) => [x_ * s * tw, rootY + y_ * th, r * tw]) : [];
    { const near_ = (kx - mid) * s + full * 0.5; for (const [o, py, r] of limbs_) if (o + r > near_ && py - r < lt + lh + gap && py > lt) lt = py - r - gap - lh; } // above its limbs
    const rim_ = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8].map((t) => { const [px, py] = curve(p, t); return [(px - mid) * s, py, lerp(8, full, t ** 1.7) * 0.5]; }); for (const [t, long] of [[0.16, 23], [0.55, 19]]) { const [px, py] = curve(p, t); rim_.push([(px - mid) * s + long * 0.55, py + long * 0.2, 3], [(px - mid) * s + long, py + long * 0.7, 2]); } // how far out the root at this side reaches, with the small ones that grow on it
    const off = Math.max((kx - mid) * s + full * 0.5 + (size.side ? 34 : wide ? 28 : 20), out ? 0 : size.side ? tw * 0.5 + 84 : clamp(near - 2) * (tw * 0.5 + 10), ...rim_.filter(([, py, r]) => py + r > lt - gap && py - r < lt + lh + gap).map(([o, , r]) => o + r + gap));
    const lx = Math.max(8, Math.min(W - lw - 8, mid + s * off - (s < 0 ? lw : 0))); const inner = ((s > 0 ? lx : lx + lw) - mid) * s; const under = clan || inner < off - 1 ? Math.max(0, ...rim_.filter(([o, , r]) => o + r > inner - gap).map(([, py, r]) => py + r + gap)) : 0; // where there's no room beside it, the note goes below it
    const ly_ = Math.max(lt, under); label.at = lx + lw / 2; label.low = ly_ + lh; // below the little roots
    label.style.transform = `translate(${lx}px, ${ly_}px)`;
  }
  clan?.draw(ground); for (const x of herd) x.draw(ground);
  { const e = $('root'); e.style.transform = `translate(${mid - tap.w * (0.5 + 0.03 * k)}px, ${rootY}px) scale(${pop * k})`; e.classList.toggle('tiny', !wide && k < 0.72); if (marked) writeRoot(th / k); const two = e.children[1]; const cloud = size.dots; if (two && two.$old !== now.old) { two.$old = now.old; two.style.opacity = clamp(now.old * 2); cloud?.gather(now.old * cloud.most); } else if (clan && cloud && cloud.$old !== now.old) { cloud.$old = now.old; cloud.gather(now.old); } } // `tiny`: too small to read
  drawKin(first, mid, rootY, tw, th); drawGarden(ground); drawBeds(); drawFeeler(mid, rootY, tw, th); soar(); Title.draw(ground, mid, rootY + th * 0.03); if (scene === 'title') Threads.draw(now.web);
  bloom('fc', mid, crown + 2);

  // The glove comes from where reading starts, and is as big as the room below the lower sign.
  const gx = mid + first * (1 - now.glove) * (W * 0.5 + 170); const gap = crown - lift - (lerp(before.b, after.b, up) + (size.b.h / 2) * beside); const unit = size.side ? 1.5 : wide ? 1.15 : 0.92; const fit = Math.min(1, (gap - 6) / (91 * unit));
  for (const g of [parts.arm, parts.fingers]) { put(g, 'transform', `translate(${gx} ${crown - gap / 2 + 3}) scale(${-first * (size.side ? 1.25 : wide ? 1 : 0.9)} ${fit * unit})`); fade(g, now.glove > 0.01 ? 1 : 0); }
  parts.digits.forEach((f, i) => { const t = clamp(now.grip * 1.24 - i * 0.08); put(f, 'transform', `translate(${37 - i * 2} ${-27 + 17 * i}) rotate(${(i - 1.5) * (2 + 9 * (1 - t))}) scale(${0.17 + t * 0.83} 1)`); });
  put(parts.thumb, 'transform', `translate(-65 -12) rotate(${-19 + 35 * now.grip + 4 * now.tug})`);

  const t = now.picture; fade(parts.picture, Math.min(1, t * (Light.on ? 12 : 1.4))); if (t > 0) parts.scene.draw(t, W / 2, after.crown);
  for (const k of parts.crumbList) { if (up <= 0.02 || up >= 1 || herd.length || clan) { fade(k.e, 0); continue; } const t = clamp((up - 0.05) / 0.95); put(k.e, 'transform', `translate(${mid + k.x * (70 + tap.w * 0.4)} ${lerp(before.ground + 20 + k.y * 120, after.ground + 30, Math.min(1, t * t * k.fall * 1.7))}) rotate(${t * k.x * 200})`); fade(k.e, 1); }
  parts.whole = true;
}
/** The top of the soil. */
const surface = (ground) => Array.from({ length: 13 }, (_, i) => [(size.W * i) / 12, ground + Math.sin(i * 2.4) * 4 - (i % 3)]);

/** The family's words: on a computer one below the other on the hidden word's side, and on a phone at both sides of the root, the long ones further down, where it's thin. */
const kinButtons = () => [...$('kin').children];
function fitKin() {
  const css = stage.style; const aside = (size.kinAt = size.side ? Math.max(130, Math.min(215, (size.W - size.tap.w) / 2 - 300)) : 0); const room = size.side ? (size.W - size.tap.w) / 2 - aside - 30 : size.W / 2 - size.tap.w * 0.36 - (size.wide ? 60 : 30); let font = size.side ? Math.min(58, size.H * 0.066) * (kinButtons().length > 4 ? 0.78 : 1) /* five below each other need some air */ : size.wide ? 40 : 31;
  css.setProperty('--kin', `${font}px`); const widest = Math.max(1, ...kinButtons().map((b) => b.offsetWidth)); if (widest > room) css.setProperty('--kin', `${(font *= room / widest)}px`);
  sizeKin();
}
const sizeKin = () => { size.kin = kinButtons().map((b) => ({ w: b.offsetWidth, h: b.offsetHeight })); const n = size.kin.length; const order = size.kin.map((_, i) => i).sort((p, q) => size.kin[p].w - size.kin[q].w); size.kin.forEach((q, i) => { const at = order.indexOf(i); q.row = at >> 1; q.way = at % 2 ? 1 : -1; }); if (n === 5) size.kin[order[4]].way = -size.kin[order[3]].way; };
function drawKin(first, mid, rootY, tw, th) {
  const all = kinButtons(); const { side, wide, W, H } = size; const many = all.length; let crowd = false; size.twigs = [];
  // Beside the upper roots stand two notes. Where there's no room for them too, they give way.
  const h0 = many ? size.kin[0].h : 0; const noted = !$('kb').classList.contains('there') || (side && size.tap.w * 0.5 + size.kinAt - Math.abs($('kb').at - mid) - box($('kb')).w / 2 > 26) ? 0 : Math.max($('ka').low ?? 0, $('kb').low ?? 0); const low = Math.min(H - 62 - h0 / 2, rootY + th * 0.95); let top = side ? rootY + th * 0.03 : rootY + th * (many > 2 ? 0.36 : 0.5); if (many && noted) { const below_ = noted + h0 / 2 + (side ? 22 : 12); if (below_ > top) { const room = side ? (low - below_) / Math.max(1, many - 1) >= h0 + 14 : below_ - top < th * 0.16; if (room) top = below_; else crowd = true; } } if (stage.classList.contains('crowd') !== crowd) stage.classList.toggle('crowd', crowd);
  const loose = Math.max(0, (low - top - (many - 1) * (h0 + 46)) / 2);
  for (let i = 0; i < 5; i++) {
    const g = now[`k${i}`]; const e = all[i]; const path = parts.branches[i]; if (!e || g < 0.01) { put(path, 'd', ''); if (e) e.style.visibility = 'hidden'; continue; }
    const { w, h, row, way } = size.kin[i]; const s = side ? -first : way; const part = side ? (many > 1 ? i / (many - 1) : 0.4) : row; const y = side ? lerp(top + loose, low - loose, part) : top + row * Math.max(th * 0.4, h + (wide ? 16 : 11));
    const near = side ? mid + s * (size.tap.w * 0.5 + size.kinAt) : mid + s * (W / 2 - (wide ? Math.max(W / 2 - tw * 0.5 - 60, w + 24) : 10) - (wide ? 0 : w)); // the edge that looks at the root
    const v = side ? 0.16 + part * 0.44 : Math.min(0.78, clamp((y - rootY) / th - 0.06)); const [x0, y0] = [mid + tw * girth(v)[s > 0 ? 1 : 0] * 0.82, rootY + th * v];
    const reach = clamp(g / 0.65); const open = ease.spring(clamp((g - 0.5) / 0.5)); const x1 = near + s * 8; const p = [[x0, y0], [lerp(x0, x1, 0.35), y0 + (y - y0) * 0.1 + (side ? 14 : 5)], [lerp(x0, x1, 0.6), y + 4], [x1, y]]; size.twigs[i] = [p, reach];
    put(path, 'd', strip(p, 0, reach * 0.99, (t) => lerp(side ? 17 : 10, side ? 9 : 6, t) * clamp((reach - t) * 6 + (reach === 1 ? 1 : 0.1)))); put(path, 'fill', word.keyShade);
    e.style.visibility = open > 0.02 ? '' : 'hidden'; e.style.transformOrigin = s > 0 ? '0 50%' : '100% 50%'; e.style.transform = `translate(${s > 0 ? near : near - w}px, ${y - h / 2}px) scale(${open})`; e.spot = [near, y - (h / 2) * open, open, s > 0 ? 0 : -w * open, w, h];
  }
}

// ---- The light: what light.js needs to know about the picture ----
/** Lit soil is made of lighter paper. Where no light reaches it, it's dimmed to exactly the color of the flat drawing. */
const soilPaper = () => mix(soil().stone, '#b8724a', 0.4); const linear = (x) => { const c = x / 255; return c * (c * (c * 0.305306 + 0.682171) + 0.012523); };
/** What every sheet is like: how high it lies in pixels, how much light it stops, and how much it gives. */
const sheet = (z, solid = 0, glow = 0) => ({ z, solid, glow });
/** Black paint: no dust in the air makes it gray. light.js knows it by the faintest light there is. */
const black = (z, solid = 0) => sheet(z, solid, 1 / 255);
function papers() {
  const p = parts; for (const [k, v] of Object.entries({ sky: sheet(0), rays: sheet(3, 0.1, 0.3), disc: sheet(4, 0.3, 1), was: sheet(8, 0.02), plume: sheet(5, 0.004), far: sheet(9, 0.03), slope: sheet(10, 0.03), crater: sheet(11, 0.1, 0.8), hill: sheet(17, 0.05), bank: sheet(40, 1), grass: sheet(30, 0.1), earth: sheet(24, 0.012), cracks: sheet(14), cover: sheet(30, 1), stones: sheet(27, 0.8), arm: sheet(78, 0.7), fingers: sheet(92, 0.7), garden: sheet(36, 0.5), crumbs: sheet(60, 0.8), branches: sheet(36, 0.2), feeler: sheet(44, 0.2, 0.5), trail: sheet(61, 0.12, 0.95), note: sheet(58, 0.9), lamp: sheet(46, 0.1), lampShade: sheet(44, 0.1), lampRings: sheet(43, 0.1), lampFine: sheet(38, 0.1), lampLimb: sheet(41, 0.1), lampCoat: sheet(51, 0.15), lampInk: black(48), card: sheet(54, 0.9), label: sheet(53, 0.3), lifted: sheet(57, 0.9), pressed: sheet(52, 0.9), sign: sheet(66, 0.4), window: sheet(64, 0.12), snow: sheet(74, 0.6), little: sheet(40, 0.6), kin: sheet(56, 0.5), plant: sheet(40, 0.4), stalk: sheet(46, 0.4), flying: sheet(80, 0.3, 1), scrap: sheet(84, 0.5), spark: sheet(86, 1, 1), clod: sheet(80, 0.7), drift: sheet(62, 0.12), ember: sheet(62, 0.5, 1), petal: sheet(90, 0.2), heart: sheet(94, 0, 0.7), scratch: sheet(20, 0, 0.16), trowel: sheet(90, 0.4), bead: sheet(33, 0, 1), packets: sheet(49, 0.2, 1) })) { if (p[k] instanceof Element) p[k].paper = v; else if (Array.isArray(p[k])) p[k].forEach((e) => { e.paper = v; }); else p[k] = v; }
  p.clouds.forEach((e, n) => { e.paper = sheet(26 - n * 8, 0.12); }); p.depth.forEach((e, n) => { e.paper = sheet(6 + n * 6, n * 0.004); }); p.thread = sheet(28, 0.25);
  for (const s of ['a', 'b']) { p[s + 'Thread'].paper = p.thread; p[s + 'Root'].paper = p[s + 'Light'] = sheet(34, 0.35); p[s + 'Stem'].paper = sheet(46, 0.7); p[s + 'Leaf'].paper = p[s + 'Twin'].paper = sheet(52, 0.4); p[s + 'Sap'].paper = p[s + 'Flame'] = sheet(48, 0.2); }
}
/** Lights that aren't shapes: the flame inside the root, the spark at the tip of a thread that turns into a root, fireflies, what glows in the soil, and deep down the lantern at the pointer. */
function lights() {
  const list = []; for (const x of clan ? [clan, ...herd] : herd) list.push(x.flame());
  for (const b of Threads.beads.length || Threads.until ? Threads.step() : []) { const r = (size.side ? 4.6 : 3.2) * b.k; Light.add(Light.ROUND, [r, 0, 0, r, b.x, b.y], '#fffaf0', 1, parts.bead); list.push({ x: b.x, y: b.y, r: size.side ? 34 : 22, power: 0.5 * b.k, color: '#ffe2a0' }); }
  if (scene !== 'day') { const [y, k, mid, ky] = parts.tap.at; const { w, h } = size.tap; if (k > 0.05) list.push({ x: mid - w * k * 0.02, y: y + h * ky * 0.36, r: w * k * 0.34, power: parts.lamp.glow * 0.5 + Math.sin(Math.PI * clamp(now.up)) * (herd.length || clan ? 0 : 1.1), color: word.flame ?? '#ffdf8a' }); } // it flares up when the root comes out
  for (const s of ['a', 'b']) { const at = size[`tip-${s}`]; if (at) list.push({ x: at[0], y: at[1], r: size.side ? 30 : 22, power: 1.5 * Math.sin(Math.PI * clamp(now[s])) ** 0.5, color: word.key }); }
  for (const twig of size.twigs ?? []) if (twig && twig[1] < 1) { /* one that hasn't come out yet leaves a gap in this list */ const [x, y] = curve(...twig); list.push({ x, y, r: size.side ? 34 : 24, power: 1.3, color: word.key }); } for (const q of [...Pulse.lights(), ...Life.lights()]) list.push(q);
  if (hand.power > 0.01) list.push({ x: hand.x, y: hand.y, r: size.side ? 96 : 60, power: hand.power, color: '#ffd27a' });
  for (const b of Air.bits) if (b.light > 0.05 && list.length < 12) list.push({ x: b.x, y: b.y, r: size.side ? 30 : 22, power: b.light * 0.42, color: '#ffe07a' });
  return list;
}
/** Who digs deeper gets a lantern: down there the pointer gives light, and a finger does while it's down. Over what's written it's dimmed. Everywhere else the pointer only makes the far sheets give way a little. Without a pointer the picture leans by itself, towards what's happening. */
const hand = {
  x: 0, y: 0, goal: null, power: 0, moves: false, over: false, mouse: false, lean: [0, 0], glance: [0, 0], until: 0, far: 0,
  /** Something happens there: the picture leans that way for a moment. */
  look(x, y, ms = 1500) { if (still || !Light.on) return; this.glance = [Math.max(-1, Math.min(1, (x / size.W) * 2 - 1)), Math.max(-1, Math.min(1, (y / size.H) * 2 - 1))]; this.until = performance.now() + ms; this.moves = true; wakeUp(); },
  step() {
    const strong = this.goal && clan ? (this.over ? 0.1 : 0.5) : 0; const looks = performance.now() < this.until; if (this.goal) { if (this.power < 0.01) [this.x, this.y] = this.goal; this.x += (this.goal[0] - this.x) * 0.22; this.y += (this.goal[1] - this.y) * 0.22; } this.power += (strong - this.power) * 0.09;
    const to_ = looks ? this.glance : this.goal && this.mouse && !still ? [(this.goal[0] / size.W) * 2 - 1, (this.goal[1] / size.H) * 2 - 1] : [0, 0]; const far = to_.map((x, i) => x - this.lean[i]); if (Math.abs(far[0]) + Math.abs(far[1]) > 0.002) { this.lean = this.lean.map((x, i) => x + far[i] * (looks ? 0.032 : 0.055)); this.tilt(); }
    const melts = scene === 'title' && Title.feel(this.goal); this.moves = melts || looks || Math.abs(strong - this.power) > 0.004 || Math.abs(far[0]) + Math.abs(far[1]) > 0.004 || (!!this.goal && Math.hypot(this.goal[0] - this.x, this.goal[1] - this.y) > 0.4); if (!this.moves && !strong) this.power = 0;
  },
  tilt() {
    const [x, y] = this.lean; const k = size.side ? 1 : 0.6; const gone = (now.gaze - 1.5) * wayOf(); const aside = (i) => (gone * [4, 44, 18][i] - x * [9, 6, 3][i]) * k; this.far = aside(1); parts.layers?.forEach((g, i) => put(g, 'transform', `translate(${aside(i).toFixed(2)} ${(-y * [4, 2.4, 0][i] * k).toFixed(2)})`)); parts.depth.forEach((g, i) => put(g, 'transform', `translate(${(x * [1.5, 3, 4.5][i] * k).toFixed(2)} 0)`)); parts.scene?.look?.(x - Math.min(0, now.gaze - 3) * 0.8 * wayOf(), y);
  },
  /** In some pictures the pointer is something to write with. */
  pen(down) { const free = !!this.goal && !this.over && now.picture === 1 && scene === 'round' && !clan && !stage.classList.contains('reading') && !!parts.scene?.pen?.(this.goal, down); if (!free) parts.scene?.pen?.(null); stage.classList.toggle('pens', free && hovers); },
  /** Where the pointer is, or nothing when it's gone. */
  to(e) { if (!Light.on) return; if (e) { const q = onStage({ left: e.clientX, top: e.clientY, width: 0, height: 0 }); this.goal = [q.left, q.top]; } else this.goal = null; if (e) { this.over = !!e.target?.closest?.('#talk p, #talk button, #talk input, .sign, nav button, #garden button, #kin button, #root, #book, .knot'); this.mouse = e.pointerType === 'mouse'; Air.stir(...this.goal); } this.pen(!!e && (e.type === 'pointerdown' || e.buttons > 0)); this.moves = true; wakeUp(); },
};
stage.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons) hand.to(e); }); stage.addEventListener('pointerdown', (e) => hand.to(e)); for (const x of ['pointerup', 'pointercancel']) addEventListener(x, (e) => { if (e.pointerType !== 'mouse') hand.to(null); else hand.pen(false); }); document.documentElement.addEventListener('pointerleave', () => hand.to(null));
/** The letters of what's said, for the shadows that they throw. */
const letters = document.createElement('canvas');
function carve() {
  if (!Light.on || !size.W) return; const k = 0.5; const { W, H } = size; const x = letters.getContext('2d', { willReadFrequently: true }); if (letters.width !== Math.ceil(W * k) || letters.height !== Math.ceil(H * k)) { letters.width = Math.ceil(W * k); letters.height = Math.ceil(H * k); }
  x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = '#000'; x.fillRect(0, 0, letters.width, letters.height); x.setTransform(k, 0, 0, k, 0, 0); x.fillStyle = '#fff'; x.textAlign = 'left'; const s = stage.getBoundingClientRect(); const range = document.createRange(); const walk = document.createTreeWalker(talk, NodeFilter.SHOW_TEXT);
  const where = talk.classList.contains('early') ? '.words' : '.words, .clue';
  for (let n = walk.nextNode(); n; n = walk.nextNode()) { if (!n.parentElement.closest(where) || n.parentElement.closest('.tab, .coming')) continue; const f = getComputedStyle(n.parentElement); x.font = `${f.fontWeight} ${f.fontSize} ${f.fontFamily}`; for (const m of n.data.matchAll(/\S+/g)) { range.setStart(n, m.index); range.setEnd(n, m.index + m[0].length); const q = onStage(range.getBoundingClientRect(), s); const t = x.measureText(m[0]); x.fillText(m[0], q.left, q.top + (q.height - t.fontBoundingBoxAscent - t.fontBoundingBoxDescent) / 2 + t.fontBoundingBoxAscent); } }
  Light.words(letters);
}
const PIECES = Object.fromEntries(Object.entries(Air.shapes).map(([k, list]) => [k, Light.mesh(`M${list.map((p) => p.join(' ')).join('L')}Z`)]));
/** What falls and flies. The weather stays behind the signs, and scraps of what was pressed fly in front of everything. Yellow scraps of the root are sparks, and embers and fireflies glow. */
function flying(front) {
  for (const b of Air.bits) { if (front !== (b.kind === 'scrap' || b.kind === 'soil' || b.kind === 'dust')) continue; const s = b.size * Math.min(1, (b.life - b.age) * 5) * (b.kind === 'flies' ? 0.6 + 0.4 * b.light : 1); if (s < 0.4) continue; const [cos, sin] = [Math.cos(b.turn) * s, Math.sin(b.turn) * s]; const p = parts; Light.add(PIECES[b.shape], [cos, sin, -sin, cos, b.x, b.y], b.color, 1, b.kind === 'scrap' ? (b.color === word.key ? p.spark : p.scrap) : b.kind === 'soil' || b.kind === 'burr' ? p.clod : b.kind === 'ember' || (b.kind === 'flies' && b.light > 0.3) ? p.ember : p.drift); }
}
const outline = (e, w, h) => { const key = `${w} ${h}`; if (e.$key !== key || e.$from !== e.corners) { e.$key = key; e.$from = e.corners; e.$sheet = Light.mesh(`M${e.corners.map(([x, dx, y, dy]) => `${(x * w + dx).toFixed(1)} ${(y * h + dy).toFixed(1)}`).join('L')}Z`); } return e.$sheet; };
/** The buttons under what's said are sheets of paper too. Where they lie is looked up once, when something was written. */
let cards = []; let dealt = -1; const TILT = -2.5; // how the clue's tab is turned, as in style.css
function deal() {
  if (dealt === written) return cards; dealt = written; const s = stage.getBoundingClientRect(); const c = tint();
  return (cards = [...talk.querySelectorAll('.row button:not(.no, .hole), .write input, .write button, .tab')].filter((e) => e.corners).map((e) => { const q = onStage(e.getBoundingClientRect(), s); const tab = e.matches('.tab'); const [w, h] = tab ? [e.offsetWidth, e.offsetHeight] : [q.width, q.height]; const at = [1, 0, 0, 1, q.left + (q.width - w) / 2, q.top + (q.height - h) / 2]; return { e, m: tab ? Light.times([1, 0, 0, 1, at[4] + w / 2, at[5] + h / 2], Light.times(Light.turned(TILT), [1, 0, 0, 1, -w / 2, -h / 2])) : at, w, h, fill: e.own ?? (e.matches('.second') ? c.stone : tab || e.matches('.write button') ? word.key : '#ffffff'), warm: 0 }; }));
}
/** Something that a packet of light has just reached shines for a moment. */
const glint = (since, ms = 800) => (since ? clamp(1 - (painted - since) / ms) : 0);
let seen = 0; let late = 1; let painted = 0; let cap = 0; let dim = 0; // how much of what's said is there, and of what can be pressed: it fades as its text does. How high the snow lies on the signs. And how far the other answers step back while one is tried
const CAP = Light.mesh('M.01 .12L.2 .02L.47 .07L.74 0L.985 .1L1 .62L.91 .88L.8 .52L.69 .74L.57 .46L.44 .9L.32 .54L.21 .76L.1 .48L0 .84Z'); const hovers = matchMedia('(hover: hover)').matches; let fading = false; const nearer = (x, goal, by) => { const y = goal > x ? Math.min(goal, x + by) : Math.max(goal, x - by); if (y !== goal) fading = true; return y; };
/** A flower, as paper: two rings of petals and a heart that glows. */
const flowerPaper = (i) => (i === 2 ? parts.heart : { ...parts.petal, z: 88 + i * 3 });
/** What can be pressed under what's said. A sheet comes a little nearer and gets warmer under the pointer, and gives way under a finger. Yellow is only for what belongs to the family. */
function cards_(step) {
  const p = parts; const c = tint(); seen = nearer(seen, talk.classList.contains('away') ? 0 : 1, step / 250); late = nearer(late, talk.classList.contains('early') ? 0 : 1, step / 300); dim = nearer(dim, talk.dataset.busy && talk.querySelector('.held') ? 1 : 0, step / 160);
  if (seen * late > 0.02) for (const card of deal()) {
    const { e, m, w, h, fill } = card; const warm = (card.warm = nearer(card.warm, e.matches(hovers ? ':hover, :focus-visible, .held' : ':focus-visible, .held') && e.matches('.row *') && (!talk.dataset.busy || e.matches('.held')) ? 1 : 0, step / 150)); const down = e.matches(':active') && !talk.dataset.busy ? 1 : 0;
    Light.add(outline(e, w, h), down ? [1, 0, 0, 1, m[4], m[5] + 3] : warm ? Light.times(m, [1 + warm * 0.016, 0, 0, 1 + warm * 0.016, -w * warm * 0.008, -h * warm * 0.008]) : m, mix(warm ? mix(fill, fill === '#ffffff' ? '#ffefc6' : '#ffffff', fill === '#ffffff' ? warm : warm * 0.14) : fill, c.stone, e.matches('[data-x]:not(.held)') ? dim * 0.45 : 0), seen * late, down ? p.pressed : warm > 0.5 ? p.lifted : p.card);
  } if (fading) { fading = false; awake(90); }
}
/** All the shapes, and how light it is. Everything follows from `now`, as in the drawing itself. */
function world() {
  const time = performance.now(); const step = Math.min(50, time - painted); painted = time;
  if (Atlas.covers) return Atlas.world(); if (Tree.covers) { const w = Tree.world(); cards_(step); flying(true); return Atlas.over(w); }
  const c = tint(); const { storm, up, picture } = now; const p = parts; const { add, times, turned } = Light; const day = scene === 'day';
  for (const e of p.stones.children) if (e.want !== undefined && e.want !== (e.$fade ??= 1)) { e.$fade = nearer(e.$fade, e.want, step / 400); if (both) e.style.opacity = e.$fade; }
  // The root's light grows with every answer. Bad weather makes it small for a while, and so does the soil that still lies on it.
  const lamp = clamp((0.32 + 0.24 * now.a + 0.24 * now.b + 0.2 * now.sap) * (1 - 0.4 * storm) + Math.sin(now.pop * Math.PI) * 0.18) * Dig.light();
  p.lamp.glow = lamp; p.lampShade.glow = lamp * 0.8; p.lampRings.glow = lamp * 0.7; p.lampFine.glow = lamp * 0.6; p.lampLimb.glow = lamp * 0.72; p.lampCoat.glow = lamp * 0.6; for (const s of ['a', 'b']) { p[s + 'Light'].glow = now[s] * lerp(0.1, 0.04, up); p[s + 'Flame'].glow = lamp * 0.8; } p.window.glow = clamp((now.sap - 0.6) * 2.5);
  p.disc.paper.glow = clamp(DRY.includes(p.ill) ? 1 : 1 - storm * 0.9); p.rays.paper.glow = 0.9; p.crater.paper.glow = clamp(0.55 + storm * 0.45);
  Light.read(art); flying(false);
  { const s = stage.classList; const goal = s.contains('swept') ? 0 : s.contains('snowed') ? 1.7 : s.contains('snowy') ? 1 : 0; cap = nearer(cap, goal, step / (s.contains('swept') ? 250 : 600)); }
  for (const s of ['a', 'b']) {
    const e = $(s); if (!e.spot || !e.corners || day || Tree.on || (clan && s === 'a') || (only && s !== only)) continue; const [x, y, lean, sx, sy, w, h] = e.spot; if (sx < 0.02 || sy < 0.02) continue; const m = times([1, 0, 0, 1, x, y], times(turned(lean), [sx, 0, 0, sy, 0, -h * sy / 2])); add(outline(e, w, h), m, s === 'b' && !parts.seen ? mix(c.bBack, c.bRoot, 0.3 * glint(parts.asked, 1100)) : c[s], 1, p.sign);
    const i = e.querySelector('i'); const open = ease.out(clamp((now.sap - 0.6) * 3)); const b = i && box(i);
    if (s === 'b' && travels()) { // its letters are on their way from the oldest form to today's
      const [l, r] = Letters.at(p.way, now.trip).lit.map((q) => q * size.fit); if (open) add(Light.SQUARE, times(m, [r - l, 0, 0, b.h * open, l, b.y + b.h * (1 - open)]), word.key, 1, p.window);
      Letters.show(p.way, now.trip, size.fit, m, { ink: '#ffffff', lit: word.keyInk, z: 66, open, alpha: 1, pane: [b.y, b.h] });
    } else if (i && open) add(Light.SQUARE, times(m, [b.w, 0, 0, b.h * open, b.x, b.y + b.h * (1 - open)]), word.key, 1, p.window); // it opens from below, like a shutter
    if (cap > 0.02) { const em = h / 1.22; add(CAP, times(m, [w - 5, 0, 0, em * 0.24 * Math.min(cap, 0.64 + cap * 0.36), 2.5, em * (-0.02 - 0.045 * cap)]), dark ? '#c9cfe8' : '#ffffff', 1, p.snow); }
  }
  clan?.light(); for (const x of herd) x.light();
  for (const b of $('garden').children) if (b.spot) { const [x, y, lean, w, h] = b.spot; add(outline(b, w, h), times([1, 0, 0, 1, x, y], times(turned(lean), [1, 0, 0, 1, -w / 2, -h / 2])), b.fill, clamp(1 - up * 3), p.little); }
  if (!Tree.on) for (const e of $('kin').children) if (e.spot && e.style.visibility !== 'hidden') { const [x, y, k, dx, w, h] = e.spot; add(outline(e, w, h), [k, 0, 0, k, x + dx, y], e.classList.contains('on') ? '#ffffff' : e.classList.contains('blank') ? word.keyShade : mix(word.key, '#ffffff', 0.75 * glint(e.since)), 1, p.kin); }
  cards_(step);
  for (const e of stage.querySelectorAll('#talk .plant, #beds .plant')) if (e.style.visibility !== 'hidden') drawPlant(e, e.closest('#talk') ? seen : 1);
  if (size.fly) { const { e, w, h, at: [x, y, turn, k] } = size.fly; add(outline(e, w, h), times([1, 0, 0, 1, x, y], times(turned(turn), [k, 0, 0, k, (-w / 2) * k, (-h / 2) * k])), word.key, 1, p.flying); }
  if (!day) for (const id of ['fa', 'fb', 'fc']) { const e = $(id); if (!e.spot || e.spot[2] < 0.02 || !e.firstElementChild) continue; const [x, y, k, lean] = e.spot; const m = times([1, 0, 0, 1, x, y], times([k, 0, 0, k, 0, 0], turned(lean))); const s = size.flower / 48; [...e.firstElementChild.children].forEach((x, i) => { x.paper ??= flowerPaper(i); Light.read(x, times(m, [s, 0, 0, s, 0, 0])); }); }
  Life.front(); flying(true); Dig.tool(); p.scene.tool?.(); if (fading) { fading = false; awake(90); }
  const k = (dark ? 0.6 : 0.94) * (1 - storm * (DRY.includes(p.ill) ? 0.05 : 0.3)) * (1 - (dawn?.night ? 0.42 : 0.34) * dusk()); const out = clamp(picture); const { shade = dark ? 0.33 : 0.48, tame = 0.3, dust = dark ? 0.13 : 0.26 } = PICTURES[word.picture][dark ? 'dark' : 'light'] ?? {}; const paper = Light.rgb(soilPaper());
  return Atlas.over(Tree.over({ ground: size.ground, above: [lerp(k, shade * 1.03, out), lerp(k * 0.99, shade * 0.95, out), lerp(k, shade, out)], below: Light.rgb(soil().earth).map((x, i) => linear(x) / linear(paper[i])), raised: [0.64, 0.6, 0.76], gain: [lerp(0.22, dust, out), day ? 0.27 : scene === 'title' ? lerp(0.5, 0.4, now.web) : lerp(0.5, size.side ? 0.5 : 0.33, out) /* there the headline stands right below the glowing root */, lerp(0.006, 0.03, out), day ? 0.02 : 0.03], mist: [0.0012, 0.0016], spots: lights(), spoken: seen * (1 - out), lamp: day ? 0.6 : lamp, tame: lerp(0.3, tame, out), dots: clan ? [size.ground + (size.side ? 70 : 46), size.H - size.ground, 0.5 * (1 - clamp(now.up)) * clamp(now.season - 3)] : undefined }));
}
/** A little plant of weeds.js. Its words are text, and its shapes are read from its own drawing while they still grow. */
function drawPlant(e, alpha) {
  const key = `${written} ${e.spot}`; const grows = performance.now() - e.born < 1500 / speed; if (e.$key !== key) { e.$key = key; e.$plant = plantNow(e); } const p = e.$plant; if (grows || p.grew) { p.grew = grows; for (const x of p.list) x.now = Light.times(x.m, moved(x.part)); }
  for (const { part, now, paper } of p.list) if (part === p.tag) Light.add(outline(part, p.w, p.h), now, p.fill, alpha, paper); else Light.read(part, now, alpha, paper);
}
/** How far an animation has moved something. */
const moved = (x) => { const s = getComputedStyle(x); if (s.transform === 'none') return Light.SAME; const m = s.transform.match(/-?[\d.e-]+/g).map(Number); const [ox, oy] = s.transformOrigin.split(' ').map(parseFloat); return Light.times([1, 0, 0, 1, ox, oy], Light.times(m, [1, 0, 0, 1, -ox, -oy])); };
function plantNow(e) {
  const { times } = Light; if (!e.at || e.closest('#talk')) { const r = onStage(e.getBoundingClientRect()); e.at = [r.left, r.top, r.width / e.offsetWidth]; } const [left, top, k] = e.at; const m = [k, 0, 0, k, left, top];
  const tag = e.querySelector('.tag'); return { grew: true, tag, w: tag.offsetWidth, h: tag.offsetHeight, fill: e.style.getPropertyValue('--paper'), list: [...[...e.querySelectorAll('svg > g')].map((part) => ({ part, m, paper: part.classList.contains('crown') ? parts.stalk : parts.plant })), { part: tag, m: times(m, [1, 0, 0, 1, tag.offsetLeft, tag.offsetTop]), paper: parts.little }] };
}
let lit = 0;
/** Paints for a while although nothing in `now` moves. */
const awake = (ms) => { lit = Math.max(lit, performance.now() + ms); wakeUp(); };
/** Paints the picture with its light. `last`: no other frame comes right after this one. */
const shine = (last = true) => { if (Light.on && size.before) Light.render(world, last); };
