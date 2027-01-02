// The mock-up: two words start as strangers and are brought together. Everything is drawn from the few numbers in `now`.
const $ = (id) => document.getElementById(id);
const SVG = 'http://www.w3.org/2000/svg';
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ask = new URLSearchParams(location.search);
const speed = Number(ask.get('speed')) || 1; // only for testing
let lang = ask.get('lang') === 'he' ? 'he' : 'en';
let dark = ask.has('dark') || (!ask.has('light') && matchMedia('(prefers-color-scheme: dark)').matches);
let word = WORDS[lang];
let run = 0; // goes up when a word starts afresh, so that what was still going on stops

const START = { near: 0, a: 0.24, b: 0.24, up: 0, glove: 0, grip: 0, tug: 0, picture: 0 };
const now = { ...START };
const lerp = (from, to, t) => from + (to - from) * t;
const wait = (ms) => new Promise((done) => setTimeout(done, still ? Math.min(ms, 60) : ms / speed));
const mix = (one, two, t) => `rgb(${[1, 3, 5].map((i) => Math.round(lerp(parseInt(one.slice(i, i + 2), 16), parseInt(two.slice(i, i + 2), 16), t)))})`;
const chance = (seed) => { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };
const bold = (text) => text.replace(/\*([^*]+)\*(?!\w)/g, '<b>$1</b>');

// ---- Moving ----
const ease = { out: (t) => 1 - (1 - t) ** 3, both: (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2), spring: (t) => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2 };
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
    const t = Math.min(1, Math.max(0, (time - m.start) / m.ms));
    for (const [k, v] of Object.entries(m.goal)) now[k] = lerp(m.from[k], v, m.how(t));
    if (t === 1) { moves.delete(m); m.done(); }
  }
  draw();
  if (moves.size) requestAnimationFrame(tick); else ticking = false;
}

// ---- The drawing: flat shapes, no outlines ----
const art = $('art');
const make = (name, parent, attributes = {}) => { const e = document.createElementNS(SVG, name); for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v); parent.append(e); return e; };
const parts = {};
function build() {
  art.replaceChildren();
  parts.sky = make('rect', art, { width: '100%', height: '100%' });
  parts.picture = make('g', art);
  parts.earth = make('path', art);
  parts.stones = make('g', art);
  parts.crumbs = make('g', art);
  parts.arm = make('g', art);
  for (const side of ['a', 'b']) { parts[side] = make('g', art); parts[`${side}Root`] = make('path', parts[side]); parts[`${side}Stem`] = make('path', parts[side]); parts[`${side}Leaf`] = make('path', parts[side]); }
  parts.fingers = make('g', art);
  // The glove, from the side: the palm goes behind the stems and the fingers in front of them.
  make('path', parts.arm, { class: 'sleeve', d: 'M-1600-27L-128-31L-124 33L-1600 30Z' });
  make('path', parts.arm, { class: 'cuff', d: 'M-134-41L-98-38L-96 42L-130 45Z' });
  make('path', parts.arm, { class: 'hand', d: 'M-102-32C-76-42-40-46-14-40L4-30L6 34C-22 44-70 44-100 36Z' });
  parts.fingerList = [0, 1, 2, 3].map((i) => make('path', parts.fingers, { class: 'hand', d: `M${-24 + i * 2}-9C-6-11 12-10 19-7C25-3 25 5 18 8C8 11-8 10${-24 + i * 2} 9Z` }));
  parts.thumb = make('path', parts.fingers, { class: 'hand', d: 'M-52-34C-40-52-14-60 4-55C14-51 12-41 3-40C-12-39-22-32-34-24Z' });
  const random = chance(77);
  parts.crumbList = Array.from({ length: 14 }, () => ({ e: make('path', parts.crumbs, { d: `M-${3 + random() * 5}-2L2-${3 + random() * 5}L${4 + random() * 5} 3L-1 ${3 + random() * 4}Z` }), x: random() * 2 - 1, y: random(), fall: 0.6 + random() * 0.8 }));
}

/** Edges as scissors leave them. */
function cut(element, seed, by = 5) {
  const r = chance(seed); const j = () => (r() * by).toFixed(1);
  element.style.clipPath = `polygon(${j()}px ${j()}px, 48% ${(r() * 2).toFixed(1)}px, calc(100% - ${j()}px) ${j()}px, calc(100% - ${j()}px) calc(100% - ${j()}px), 55% calc(100% - ${(r() * 2).toFixed(1)}px), ${j()}px calc(100% - ${j()}px))`;
}

const size = {};
function measure() {
  const { clientWidth: W, clientHeight: H } = $('stage');
  Object.assign(size, { W, H, wide: W >= 800 });
  const css = $('stage').style;
  let fit = size.wide ? Math.min(112, H * 0.15) : Math.min(84, H * (H < 700 ? 0.09 : 0.108));
  css.setProperty('--size', `${fit}px`);
  const widest = Math.max($('a').offsetWidth, $('b').offsetWidth);
  if (widest > W * 0.66) { fit *= (W * 0.66) / widest; css.setProperty('--size', `${fit}px`); }
  size.word = fit;
  for (const id of ['a', 'b', 'root']) size[id] = { w: $(id).offsetWidth, h: $(id).offsetHeight };
  // Before: the ground is high, and what's below it is seen. After: it's low, and the root is out.
  const top = H < 700 ? 44 : 50;
  const high = size.a.h + 8;
  const [a, b] = [top + high / 2, top + high * (size.wide ? 0.62 : 1.53)];
  const under = b + size.b.h / 2; // below both words there's room for the glove
  size.before = { a, b, ground: under + (size.wide ? 92 : Math.min(84, H < 700 ? 58 : H * 0.105)), root: H - (size.wide ? 180 : H < 700 ? 206 : 226) - size.root.h / 2 };
  size.after = { a, b, crown: under + (size.wide ? 74 : Math.min(66, H * 0.09)) };
  now.low = H - (now.up ? talk.offsetHeight + 36 : size.wide ? 190 : 225); // where the ground ends up when the root is out
  const r = chance(5);
  parts.stones.replaceChildren(...Array.from({ length: 16 }, () => { const s = 6 + r() * 15; const [x, y] = [r() * W, r()]; const e = make('path', parts.stones, { d: `M${-s} 0L${-s * 0.4}${-s * 0.7}L${s * 0.7}${-s * 0.5}L${s}${s * 0.2}L${s * 0.1}${s * 0.6}Z` }); e.at = [x, y]; return e; }));
  drawPicture();
  draw();
}

/** What the sky turns into at the end. Each word has its own. */
function drawPicture() {
  const { W } = size; const colours = tint(); const g = parts.picture; g.replaceChildren();
  if (word.picture === 'kaleidoscope') {
    const turn = make('g', g); parts.turn = turn;
    const step = Math.max(74, W * 0.075);
    for (let ring = 0; ring < 8; ring++) for (let i = 0; i < 12; i++) {
      const at = (ring + 0.95) * step; const wide = at * 0.268;
      make('path', turn, { d: `M0 ${-ring * step}L${wide} ${-at}L0 ${-(ring + 1.9) * step}L${-wide} ${-at}Z`, fill: colours.tones[ring % 2 ? 2 * (i % 2) : 1], transform: `rotate(${i * 30 + ring * 15})` });
    }
  } else {
    parts.turn = null; const wide = W / 5;
    for (let i = -2; i < 6; i++) make('path', g, { d: `M${i * wide} 1400L${i * wide + 420}-60L${(i + 1) * wide + 420}-60L${(i + 1) * wide} 1400Z`, fill: colours.tones[(i + 3) % 3] });
  }
}

const tint = () => word.colours[dark ? 'dark' : 'light'];
function paint() {
  const c = tint(); const css = $('stage').style;
  for (const [k, v] of Object.entries({ a: c.a, b: c.b, earth: c.earth, stone: c.stone, ink: c.ink, key: word.key, 'key-ink': word.keyInk })) { css.setProperty(`--${k}`, v); document.body.style.setProperty(`--${k}`, v); }
  parts.sky.setAttribute('fill', c.sky); parts.earth.setAttribute('fill', c.earth); parts.stones.setAttribute('fill', c.stone); parts.crumbs.setAttribute('fill', c.earth);
  art.querySelectorAll('.hand').forEach((e) => e.setAttribute('fill', '#fff3ec')); art.querySelector('.cuff').setAttribute('fill', word.key); art.querySelector('.sleeve').setAttribute('fill', c.cuff);
  $('dark').textContent = word.names.dark[+dark];
}

const curve = (p, t) => { const u = 1 - t; return [0, 1].map((i) => u ** 3 * p[0][i] + 3 * u * u * t * p[1][i] + 3 * u * t * t * p[2][i] + t ** 3 * p[3][i]); };
/** A root or a stem: a curve that gets thinner, as one flat shape. */
function taper(p, end, thick, thin) {
  const left = []; const right = []; const N = 18;
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * end; const [x, y] = curve(p, t); const [x2, y2] = curve(p, t + 0.01);
    const long = Math.hypot(x2 - x, y2 - y) || 1; const w = lerp(thick, thin, i / N) / 2 + Math.sin(i * 1.9) * 0.7;
    left.push(`${(x + ((y2 - y) / long) * w).toFixed(1)} ${(y - ((x2 - x) / long) * w).toFixed(1)}`); right.unshift(`${(x - ((y2 - y) / long) * w).toFixed(1)} ${(y + ((x2 - x) / long) * w).toFixed(1)}`);
  }
  return `M${left.join('L')}L${right.join('L')}Z`;
}

function draw() {
  const { W, H, before, wide } = size; const mid = W / 2; const after = { ...size.after, ground: now.low, root: now.low - size.root.h * 0.72 }; const c = tint(); const { up, near } = now;
  const ground = lerp(before.ground, after.ground, up);
  const lift = Math.sin(now.tug * 40) * 2.5 * (now.tug > 0 && now.tug < 1 ? 1 : 0) - now.tug * 15;
  const crown = lerp(before.ground, after.crown, up) + lift;
  const rootY = lerp(before.root, after.root, up);
  const wobble = Array.from({ length: 13 }, (_, i) => `L${(W * i) / 12} ${(ground + Math.sin(i * 2.4) * 4 - (i % 3)).toFixed(1)}`).join('');
  parts.earth.setAttribute('d', `M0 ${H + 60}${wobble}L${W} ${H + 60}Z`);
  for (const s of parts.stones.children) s.setAttribute('transform', `translate(${s.at[0]} ${ground + 24 + s.at[1] * (H - before.ground)})`);

  const apart = Math.min(wide ? 560 : 999, W * 0.35); // how far the stems are from the middle at first
  const away = near < 3 ? lerp([1, 0.66, 0.34][Math.floor(near)], [0.66, 0.34, 0][Math.floor(near)], near % 1) * apart + 9 : 9;
  const first = word.dir === 'rtl' ? 1 : -1;
  for (const [side, s] of [['a', first], ['b', -first]]) {
    const x = mid + s * away; const g = now[side]; const loop = up * (wide ? 170 : Math.min(92, W * 0.225));
    const deep = rootY - size.root.h * 0.36 - crown;
    const p = [[x, crown - 6], [x + s * loop * 1.25 + s * 8 * (1 - up), crown + deep * 0.45], [mid + s * Math.max(away * 0.55, loop * 1.25), rootY - deep * 0.3], [mid + s * 10, crown + deep + 6]];
    let d = taper(p, Math.min(g, 0.985), 17, g > 0.95 ? 12 : 4);
    // Little roots at the side
    for (const [i, at] of [0.12, 0.3, 0.46].entries()) if (g > at) { const [px, py] = curve(p, at); const turn = i % 2 ? -s : s; const long = Math.min(1, (g - at) * 5) * (30 - i * 4); d += taper([[px, py], [px + turn * long * 0.5, py + 3], [px + turn * long * 0.9, py + long * 0.3], [px + turn * long, py + long * 0.7]], 1, 6, 1.5); }
    parts[`${side}Root`].setAttribute('d', d); parts[`${side}Root`].setAttribute('fill', mix(c[`${side}Root`], c[side], Math.min(1, Math.max(0, up))));

    const y = lerp(before[side], after[side], up) + lift; const box = size[side]; const edge = 12;
    const aside = wide ? Math.max(0, box.w / 2 + 14 - away) : up * 22; // on a computer neither word crosses the middle
    const cx = Math.min(W - edge - box.w / 2, Math.max(edge + box.w / 2, x + s * aside));
    $(side).style.transform = `translate(${cx - box.w / 2}px, ${y - box.h / 2}px)`;
    const foot = Math.min(cx + box.w / 2 - 14, Math.max(cx - box.w / 2 + 14, x));
    parts[`${side}Stem`].setAttribute('d', taper([[foot, y], [foot, lerp(y, crown, 0.4)], [x, lerp(y, crown, 0.6)], [x, crown + 2]], 1, 10, 15)); parts[`${side}Stem`].setAttribute('fill', c[side]);
    const ly = lerp(y + box.h / 2, crown, 0.62); const b = up ? 0 : 1 - now.glove;
    parts[`${side}Leaf`].setAttribute('d', `M${x} ${ly + 8}C${x + s * 14} ${ly - 16} ${x + s * 34} ${ly - 18} ${x + s * 48} ${ly - 10}C${x + s * 40} ${ly + 8} ${x + s * 20} ${ly + 16} ${x} ${ly + 8}Z`); parts[`${side}Leaf`].setAttribute('fill', c[side]); parts[`${side}Leaf`].style.opacity = b;

    const [kx, ky] = curve(p, lerp(0.4, 0.5, up)); const label = $(`k${side}`); const w = label.offsetWidth; const h = label.offsetHeight;
    label.style.visibility = up > 0.5 && deep < 104 ? 'hidden' : ''; // no room beside so short a root
    label.style.textAlign = s < 0 ? 'right' : 'left';
    const lx = kx + s * 14 - (s < 0 ? w : 0);
    label.style.transform = `translate(${Math.max(8, Math.min(W - w - 8, lx))}px, ${lerp(ky + 5, ky - h / 2, up)}px)`;
  }
  $('root').style.transform = `translate(${mid - size.root.w / 2}px, ${rootY - size.root.h / 2}px)`;

  // The glove comes from where reading starts.
  const from = first; const gx = mid + from * (1 - now.glove) * (W * 0.5 + 170); const gy = crown - 34;
  for (const g of [parts.arm, parts.fingers]) { g.setAttribute('transform', `translate(${gx} ${gy}) scale(${-from * (wide ? 1.15 : 0.92)} ${wide ? 1.15 : 0.92})`); g.style.display = now.glove > 0.01 ? '' : 'none'; }
  parts.fingerList.forEach((f, i) => f.setAttribute('transform', `translate(${(1 - now.grip) * 20 - i * 1.5} ${-27 + i * 19})`));

  parts.picture.style.opacity = Math.min(1, now.picture * 1.4);
  if (parts.turn) parts.turn.setAttribute('transform', `translate(${mid} ${after.crown}) rotate(${lerp(-50, 0, now.picture)}) scale(${lerp(0.35, 1, now.picture)})`);
  else parts.picture.setAttribute('transform', `translate(${lerp(-W, 0, now.picture)} 0)`);
  for (const k of parts.crumbList) { const t = Math.max(0, (up - 0.1) / 0.9); k.e.setAttribute('transform', `translate(${mid + k.x * 110} ${lerp(before.ground + 20 + k.y * 90, after.ground + 30, Math.min(1, t * t * k.fall * 1.7))})`); k.e.style.opacity = up > 0.02 && up < 1 ? 1 : 0; }
}

// ---- The round ----
const talk = $('talk');
async function say(html) {
  const mine = run; talk.classList.add('away'); await wait(230); if (mine !== run) return;
  talk.innerHTML = html; talk.querySelectorAll('.row button').forEach((b, i) => cut(b, 31 + i * 7));
  if ($('stage').classList.contains('met')) to({ low: size.H - talk.offsetHeight - 36 }, 450, ease.both); // the ground makes room for what's said
  talk.classList.remove('away'); delete talk.dataset.busy;
}
const press = (selector, does) => { const b = talk.querySelector(selector); if (b) b.onclick = does; };

function question(n) {
  const step = word.steps[n]; let tried = 0; const mine = run;
  say(`${n ? '' : `<p class="lead">${bold(word.lead)}</p>`}<p id="line">${bold(step.ask)}</p><div class="row">${step.choices.map((x) => `<button data-x="${x}">${x}</button>`).join('')}</div>`).then(() => {
    talk.querySelectorAll('.row button').forEach((button) => {
      button.onclick = async () => {
        if (button.classList.contains('no') || talk.dataset.busy) return;
        const right = button.dataset.x === step.right; talk.dataset.busy = 1;
        if (n === 2) { button.classList.add('held'); await pull(); button.classList.remove('held'); if (mine !== run) return; }
        if (right) { return n === 2 ? meet(step) : closer(n, step); }
        if (n === 2) slip();
        tried++; Sound.miss(); button.classList.add('no', 'shake');
        $('line').innerHTML = bold(step.no[button.dataset.x]);
        const left = [...talk.querySelectorAll('.row button:not(.no)')];
        if (tried === 2) left[0].classList.add('held'); // nothing is left to choose
        delete talk.dataset.busy;
      };
    });
  });
}
async function closer(n, step) {
  Sound.step(n);
  to({ near: n + 1 }, 1100, ease.spring); to({ [n ? 'b' : 'a']: 0.66 }, 1100, ease.both);
  const mine = run; setTimeout(() => { if (mine === run) $(n ? 'kb' : 'ka').classList.add('there'); }, still ? 0 : 750 / speed);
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
function slip() { const mine = run; to({ grip: 0, tug: 0 }, 160).then(() => { if (mine !== run) return; to({ glove: 0 }, 500, ease.both); to({ near: 2 }, 700, ease.spring); }); }
async function meet(step) {
  const mine = run; talk.classList.add('away');
  await to({ a: 1, b: 1 }, 300, ease.both); if (mine !== run) return;
  Sound.home(); $('stage').classList.add('met');
  to({ picture: 1 }, 1900); to({ tug: 0 }, 900); await to({ up: 1 }, 1000, ease.spring); if (mine !== run) return;
  to({ grip: 0 }, 200).then(() => to({ glove: 0 }, 700, ease.both));
  last(step);
}
async function last(step = word.steps[2]) {
  await say(`<p>${bold(step.found)}</p><div class="row"><button id="quiz">${word.finish}</button><button id="all" class="second">${word.whole}</button></div>`);
  press('#quiz', quiz); press('#all', family);
}
async function quiz() {
  await say(`<p>${word.quizLead}</p><p class="big">${word.quiz[0]}</p><div class="row"><button id="show">${word.answer}</button></div>`);
  press('#show', async () => {
    await say(`<p class="big">${word.quiz[0]}</p><p>${word.quiz[1]}</p><div class="row"><button id="again" class="second">${word.again}</button><button id="other" class="second">${word.other}</button></div>`);
    press('#again', start); press('#other', swap);
  });
}
function family() {
  $('family').innerHTML = `<h2>${word.root[0]}</h2><dl>${word.family.map(([x, y]) => `<dt>${x}</dt><dd>${y}</dd>`).join('')}</dl><div class="row"><button id="back">${word.back}</button></div>`;
  $('family').hidden = false; cut($('back'), 9); $('back').onclick = () => { $('family').hidden = true; }; $('back').focus({ preventScroll: true });
}

function swap() { lang = lang === 'en' ? 'he' : 'en'; word = WORDS[lang]; start(); }
function start() {
  run++; for (const m of moves) m.goal = {};
  delete talk.dataset.busy; Object.assign(now, START); document.documentElement.lang = lang; document.documentElement.dir = word.dir; $('family').hidden = true;
  $('stage').classList.remove('met');
  for (const [i, side] of ['a', 'b'].entries()) {
    const [x, y, z] = word[side].parts; $(side).innerHTML = `${x}<i>${y}</i>${z}`; cut($(side), 11 + i * 5, 7);
    $(`k${side}`).classList.remove('there'); $(`k${side}`).innerHTML = `“${word[side].knot[0]}”<small>${word[side].knot[1]}</small>`.replace(/[“”]/g, (q) => (lang === 'he' ? '״' : q));
  }
  $('root').innerHTML = `${word.root[0]}<small>${word.root[1]}</small>`; cut($('root'), 23, 6);
  $('lang').textContent = word.names.lang; $('lang').lang = lang === 'en' ? 'he' : 'en'; $('sound').textContent = word.names.sound[0];
  paint(); measure(); question(0);
}

build();
$('lang').onclick = swap;
$('dark').onclick = () => { dark = !dark; paint(); drawPicture(); draw(); };
$('sound').onclick = () => { $('sound').textContent = word.names.sound[Sound.toggle() ? 0 : 1]; };
addEventListener('resize', measure);
document.fonts.load('700 40px Poster', 'aק').then(() => document.fonts.load('500 20px Plain', 'aק')).then(start);
