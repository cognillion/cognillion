// The title: letters that grow from one root, like lanterns on their stems. They come up as the signs that people scratched three thousand years ago, and turn into today's. Both of the game's alphabets come from those signs. So when the language changes, the letters that both words have cross over into the other one.

/** The evening of the title, and of the end of the day. */
const EVENING = {
  light: { sky: '#54448c', far: '#43367a', hill: '#352a66', cover: '#5a5096', sun: '#f6e3b4', thick: 8, grass: 0.9 },
  dark: { sky: '#251d49', far: '#2c2354', hill: '#352a61', cover: '#463c78', sun: '#e8dcc0', thick: 8, grass: 0.9 }, night: 1,
};
/** The title's soil is the same in both languages. */
const SOIL = { light: { earth: '#231440', stone: '#372358' }, dark: { earth: '#160c29', stone: '#291a42' } };
/** Where a letter stands on the ground: the middle of each of its feet, in thousandths of an em from the middle of the letter. */
function feetOf(d, wide) {
  const at = d.replace(/Q-?[\d.]+ -?[\d.]+ /g, 'L').match(/-?[\d.]+ -?[\d.]+/g).map((p) => p.split(' ').map(Number)); const low = Math.max(...at.map((p) => p[1])); const feet = []; at.forEach((p, i) => { const q = at[(i + 1) % at.length]; if (Math.min(p[1], q[1]) > low - 12 && Math.abs(p[0] - q[0]) > 20) feet.push([(p[0] + q[0]) / 2 - wide / 2, low]); });
  return (feet.length ? feet : [[0, low]]).sort((p, q) => p[0] - q[0]);
}
const Title = {
  /** The old sign of each letter: gimel, nun, ayin, yod, lamed, qoph and waw. G and C were one letter until the Romans gave one of them another stroke. */
  signs: { en: 'GOGNYLLYON', he: 'QWGNYLYWN' }, names: { en: 'COGNILLION', he: 'קוגניליונ' }, ways: {},
  list: [], gone: [], told: null, front: null,
  /** `from`: the letters of the other language, where they stand now. Those that this one has too come from there. */
  make(from) {
    const g = parts.title; g.replaceChildren(); this.sheet = null; this.front = null; const h1 = $('title'); h1.hidden = false; h1.setAttribute('aria-label', word.title); h1.replaceChildren(); this.told = null; const left = [...(from?.list ?? [])];
    this.list = GLYPHS[lang].map(([d, wide], i) => { const sign = this.signs[lang][i]; const same_ = left.filter((x) => x.sign === sign).sort((p, q) => Math.abs(p.i - i) - Math.abs(q.i - i))[0]; if (same_) left.splice(left.indexOf(same_), 1); return { i, d, wide, sign, lang, name: this.names[lang][i], from: same_ }; }); this.was = from; this.gone = left.map((x) => ({ ...x, goes: true })); const over_ = this.list.filter((x) => x.from).sort((p, q) => Math.abs(q.from.u) - Math.abs(p.from.u)); over_.forEach((x, n) => { x.turn = Math.floor(n / 2) / Math.max(1, Math.ceil(over_.length / 2) - 1); });
    for (const x of [...this.gone, ...this.list]) { x.stem = make('path', g); x.sap = make('path', g); x.stem.paper = sheet(40, 0.3); x.sap.paper = sheet(48, 0.15, 0.7); }
    for (const x of [...this.gone, ...this.list]) {
      if (!this.sheet) { this.sheet = make('path', g); this.sheet.inserts = (alpha) => this.melt(alpha); } x.old = make('path', g, { d: Letters.lines(x.sign), fill: 'none', 'stroke-width': 125, 'stroke-miterlimit': 3 }); x.near = 0; x.ink_ = Letters.ink(x.sign); x.feet = x.d ? feetOf(x.d, x.wide) : [[0, 0]]; if (!x.goes) { now[`t${x.i}`] = 1; now[`o${x.i}`] = 0; x.e = make('path', g, { d: x.d }); x.e.paper = sheet(66, 0.35); x.span = document.createElement('span'); x.span.setAttribute('aria-hidden', 'true'); x.span.onclick = () => this.ring(x); h1.append(x.span); }
    }
  },
  /** The pictures of the letters' way, for both languages: the other one is made while nothing happens. */
  way(l = lang) { return (this.ways[l] ??= Letters.prepare([{ font: 'old', rtl: l === 'he', list: [...this.signs[l]] }, { rtl: l === 'he', list: [...WORDMARK[l]] }])); },
  /** The letters between their old shape and today's. */
  melt(alpha) { for (const l of ['en', 'he']) { const list = []; for (const x of [...this.gone, ...this.list]) if (x.lang === l && x.k > 0.5 && x.t < 1) list.push({ i: x.i, t: x.t, px: x.k, m: x.m, wide: x.wide / 1000, ink: x.ink, glow: x.glow, alpha }); if (list.length) Letters.loose(this.way(l).finish(), list, 66); } },
  /** A letter that's pressed sways, sounds, lets a firefly go, and turns back into the sign it was. What it was stands below, until it's pressed again or has been read. */
  ring(x) {
    Sound.wake(); Sound.wood(x.i); pulse(`t${x.i}`, 1300); Air.burst('flies', x.at[0], x.at[1] - size.title * 0.35, 1, ['#ffe27a'], size.title * 0.3); const was = this.told; if (was) to({ [`o${was.i}`]: 0 }, 760, ease.both); this.told = was === x ? null : x;
    if (this.told) { to({ [`o${x.i}`]: 1 }, 620, ease.both); later(7000, () => { if (this.told === x && this.token === token) this.ring_(x); }); } const token = this.tell(this.told);
  },
  ring_(x) { to({ [`o${x.i}`]: 0 }, 900, ease.both); this.told = null; this.tell(null); },
  tell(x) {
    const token = (this.token = {}); const p = talk.querySelectorAll('.words p')[1]; if (!p) return token; p.style.minHeight ||= `${p.offsetHeight}px`; /* so nothing else moves: what's said about a letter is never longer */ p.classList.add('gone'); later(190, () => { if (token !== this.token) return; p.innerHTML = bold(x ? word.letters[x.name] : word.how); p.classList.remove('gone'); written++; sweep(); carve(); awake(300); }); return token;
  },
  /** Letters that the pointer's lantern comes close to begin to turn into what they were. */
  feel(goal) {
    let moves_ = false; const k = size.title; const here = goal && hand.mouse && !still && now.script === 1; for (const x of this.list) { const want = here ? clamp(1.5 - Math.hypot((goal[0] - x.at[0]) / (k * 0.32), (goal[1] - x.at[1] + k * 0.33) / (k * 0.46))) : 0; const far = want - x.near; if (Math.abs(far) < 0.004) { x.near = want; continue; } x.near += far * (far > 0 ? 0.11 : 0.045); moves_ = true; } if (moves_) this.draw(...this.last); return moves_;
  },
  remove() { this.list = []; this.gone = []; this.told = null; this.front = null; this.was = null; $('title').hidden = true; $('title').replaceChildren(); parts.title?.replaceChildren(); },
  fit() {
    if (!this.list.length) return; const { W, side, wide, before } = size; const n = this.list.length; const gap = 0.075; const total = this.list.reduce((sum, x) => sum + x.wide / 1000, 0) + gap * (n - 1); const top = side ? 74 : wide ? 72 : 78; const arch = side ? 34 : wide ? 26 : 30; const stem = side ? 84 : wide ? 62 : 74;
    const room = W - (wide ? 160 : 34); const k = (size.title = Math.min(room / total, (before.ground - top - arch - stem) / 0.72)); const low = before.ground - Math.max(stem, (before.ground - top - arch - k * 0.72) * 0.62); this.plan = { room, arch, low, gap }; for (const x of this.list) x.t = 1; this.stand();
    for (const x of this.list) { const wide_ = (x.wide / 1000) * k; const c = x.c; x.at = [c, x.y]; x.span.style.cssText = `width: ${wide_ + gap * k}px; height: ${k * 0.78}px; transform: translate(${c - (wide_ + gap * k) / 2}px, ${x.at[1] - k * 0.74}px)`; }
  },
  /** Where every letter stands now. The old signs are wider than most of today's letters, so the row makes room for whatever each of them is at the moment, and gets smaller where there isn't enough. The middle is highest, like the top of a bush. */
  stand() {
    const { room, arch, low, gap } = this.plan; const way = wayOf(); let total = -gap; for (const x of this.list) { x.e_ = Letters.soft(x.t); x.s = lerp(0.8, 1, x.e_); x.w = lerp(x.ink_.w, x.wide / 1000, x.e_) * x.s + lerp(0.14, gap, x.e_); total += x.w; }
    const k = size.title * Math.min(1, room / (total * size.title)); let at = size.W / 2 - (way * (total + gap) * k) / 2; for (const x of this.list) { const c = at + (way * x.w * k) / 2; at += way * x.w * k; const u = (c - size.W / 2) / (total * k * 0.5); x.c = c; x.u = u; x.size = k * x.s; x.y = low - arch * (1 - u * u) + Math.sin(x.i * 2.3) * k * 0.022; x.lean = u * 6 + Math.sin(x.i * 4.1) * 1.6; }
  },
  /** How far this letter's light has come: first it climbs up the stem, then the letter shines. They follow each other as they're read. */
  lit(x) { const n = this.list.length; const t = clamp((now.lamps * (n + 5) - x.i) / 6); return [clamp(t / 0.6), ease.both(clamp((t - 0.5) / 0.5))]; },
  /** When the language changes, the root turns around like a card, and on its back is the one of the other language. How wide it's seen: 0 is from the side. */
  turns() { const t = ease.both(clamp((now.cross - 0.05) / 0.62)); if (this.front && (t >= 0.5 || !this.was?.shape)) { this.front = null; drawTap(); } return this.was?.shape && t < 1 ? Math.max(0.015, Math.abs(Math.cos(Math.PI * t))) : 1; },
  /** Something about the root's shape, on the way from the other language's. */
  blend(key) { const own = shapeOf()[key]; return this.was?.shape && now.cross < 1 ? lerp(this.was.shape[key], own, ease.both(now.cross)) : own; },
  /** And how far it has turned into today's letter. */
  turned(x) { const n = this.list.length; return clamp((now.script * (n + 6) - x.i) / 7) * (1 - Math.max(now[`o${x.i}`], x.near * (now.cross < 1 ? 0 : 1))); },
  draw(ground, mid, root) {
    if (!this.list.length) return; this.last = [ground, mid, root]; for (const x of this.list) x.t = this.turned(x); this.stand(); const { side, wide, tap } = size; const green = mix(season('cover'), '#9fc48a', 0.34); const thick = side ? 9 : wide ? 7 : 4.6; const { cross } = now; const e = ease.both(cross); const key = this.was && cross < 1 ? mix(this.was.key, word.key, e) : word.key;
    if (this.was) for (const p of parts.tap.children) { if (p.state) continue; p.own ??= p.$fill; put(p, 'fill', cross < 1 ? mix(tone(p.dark, this.was), p.own, e) : p.own); }
    for (const x of this.gone.length && cross === 1 ? [...this.gone.splice(0).filter((x) => { for (const p of [x.stem, x.sap, x.old]) p.remove(); return false; }), ...this.list] : [...this.gone, ...this.list]) {
      const moves_ = cross < 1 && x.from; const goes = x.goes ? 1 - ease.both(clamp(cross * 2.4)) : 1; const comes = cross < 1 && !x.from && !x.goes ? clamp((cross - 0.45) / 0.55) : 1; const t = x.goes ? 1 : Math.min(comes, clamp(now.name * 1.7 - Math.abs(x.u) * 0.7)); const up_ = x.goes ? goes : ease.both(clamp(t / 0.68)); const open = x.goes ? goes : ease.spring(clamp((t - 0.5) / 0.5)); const [climbs, shines] = x.goes ? [1, 1] : this.lit(x);
      let { c: cx, y: cy, lean, u, size: k } = x; if (moves_) { const e = ease.both(clamp(cross * 1.9 - x.turn * 0.9)); const k0 = size.title; const far = cx - x.from.c; const bow = Math.sin(Math.PI * e); cx = lerp(x.from.c, cx, e); cy = lerp(x.from.y, cy, e) - bow * Math.min(1, Math.abs(far) / (k0 * 0.4)) * (far > 0 ? k0 * 0.4 : -Math.min(k0 * 0.26, (ground - cy) * 0.6)); lean = lerp(x.from.lean, lean, e) + Math.sign(far) * bow * 9; u = lerp(x.from.u, u, e); k = lerp(x.from.size, k, e) * (1 - 0.24 * bow); } // those that go right pass above the others, those that go left below them
      const swing = x.goes ? 1 : now[`t${x.i}`]; const sway = swing < 1 ? Math.sin(swing * 21) * (1 - swing) * 9 : 0; cx += sway * 1.4; const turn_ = lean + sway + (1 - open) * 24 * Math.sign(u || 1); x.m = Light.times([1, 0, 0, 1, cx, cy], Light.turned(turn_)); const e_ = x.e_ ?? 0; const leg = x.feet.at(u > 0 ? 0 : -1); const [fx, fy] = [lerp(x.ink_.foot, leg[0] / 1000, e_) * k, (lerp(0, leg[1] / 1000, e_) * k - 1) * open]; const foot = [x.m[0] * fx + x.m[2] * fy + cx, x.m[1] * fx + x.m[3] * fy + cy]; /* of two legs the one that's nearer to the root */ const line = [[mid + u * tap.w * 0.14, root + 8], [mid + u * tap.w * 0.5, ground - 4], [foot[0] - sway * 1.4, ground - (ground - cy) * 0.25], foot];
      put(x.stem, 'fill', green); put(x.stem, 'd', up_ > 0.01 ? strip(line, 0, up_, (q) => lerp(thick * 1.3, thick * 0.8, q)) : NONE); put(x.sap, 'fill', key); put(x.sap, 'd', climbs > 0.01 && (up_ > 0.9 || cross < 1) ? strip(line, 0, Math.min(climbs, up_), (q) => lerp(thick * 0.8, thick * 0.42, q)) : NONE);
      if (x.goes) x.t = 0; x.k = k * Math.max(0, open); x.ink = shines === 1 ? key : mix(dark ? '#8f86b4' : '#d9cfe6', key, shines); x.glow = shines * 0.92;
      // The melting letters come from small pictures. Today's letter itself has sharper corners, and takes their place at the end. Without the light a letter turns around like a card.
      const crisp = x.goes ? 0 : Light.on ? clamp((x.t - 0.93) / 0.07) : x.t < 0.5 ? 0 : 1; const flip = Light.on || x.goes ? 1 : Math.max(0.04, Math.abs(Math.cos(Math.PI * x.t))); const at = crisp || !Light.on ? `translate(${cx} ${cy}) rotate(${turn_}) scale(${(x.k / 1000) * flip} ${x.k / 1000})` : '';
      const flat_ = !Light.on && !crisp && x.k > 0.5; fade(x.old, flat_ ? 1 : 0); if (flat_) { put(x.old, 'stroke', x.ink); put(x.old, 'transform', at); } if (x.e) { fade(x.e, crisp); if (crisp) { put(x.e, 'fill', x.ink); put(x.e, 'transform', `${at} translate(${-x.wide / 2} 0)`); x.e.paper.glow = x.glow; } }
    }
  },
};
/** The title. Nothing has to be decided here: one can play, or go on where one was. `from`: the letters of the other language, when it comes from there. */
function title(from) {
  clear(); scene = 'title'; returned = false; load(); const next = DAYS[lang].find((x) => !over(x)) ?? DAYS[lang][0]; const land = word.land; word = pairOf(lang, next); dawn = { light: { ...EVENING.light, ...SOIL.light }, dark: { ...EVENING.dark, ...SOIL.dark }, night: 1 }; const begun = DAYS[lang].some((x) => log_(x).at > 0); const done = allDone(); if (from && land !== word.land) dawn.land = land;
  Object.assign(now, START, { season: -1 }, from ? { name: 1, lamps: 1, cross: 0 } : {}); dress(); mark(0); $('root').classList.add('away'); stage.classList.add('night'); paint(); Title.make(from); measure(); if (from?.shape && from.shape !== shapeOf()) { Title.front = from.shape; drawTap(); } else if (from) from.shape = null; const mine = run; const n = Title.list.length;
  if (from) { Sound.rustle(); to({ cross: 1 }, 1700, ease.even); later(1450, () => { Sound.letters(0, n); to({ script: 1 }, 2000, ease.even); }); }
  else { Sound.grow(); to({ name: 1 }, 1700, ease.even); later(800, () => { to({ lamps: 1 }, 1700, ease.even); Title.list.forEach((x) => later(330 + x.i * 105, () => Sound.wood(x.i, 0.5))); }); later(still ? 0 : 2250, () => { Sound.letters(0, n); to({ script: 1 }, 2500, ease.even); }); if (!still) later(700, () => { if (Light.on) for (const l of ['en', 'he']) Letters.slowly(Title.way(l)); }); }
  later(1900, () => Air.flow('flies', 9000, size.wide ? 1.1 : 0.7));
  const { say: s } = word; say(`<p class="lead">${word.motto}</p><p>${word.how}</p>`, row(...(done ? [['see', s.seeDay], ['over', s.again]] : begun ? [['play', s.goOn], ['over', s.over]] : [['play', s.play]]))).then((there) => {
    if (!there || mine !== run) return; later(1060, () => { weave_(); to({ web: 1 }, 5200, ease.both); }); /* the threads grow around what's written there */ press('#play', () => begin(next, log_(next).at)); press('#see', () => evening()); press('#over', () => { for (const x of DAYS[lang]) forget(x); begin(DAYS[lang][0], 0); });
  });
}
/** The title in the other language: all letters turn back into the old signs first. */
async function cross() {
  hush(); run++; for (const m of moves) m.goal = {}; const mine = run; Sound.letters(1, 5); const back = Object.fromEntries(Title.list.map((x) => [`o${x.i}`, 0])); to({ name: 1, lamps: 1, cross: 1, script: 0, web: 0, ...back }, still ? 1 : 620, ease.both); await wait(640); if (mine !== run) return;
  title({ key: word.key, keyShade: word.keyShade, shape: rooted(), list: Title.list.map(({ i, sign, lang, c, y, lean, u, wide, size }) => ({ i, sign, lang, c, y, lean, u, wide, size })) });
}
/** The light runs back down into the root, the letters follow it as the signs they were, and then comes what's next. */
async function sink() {
  hush(); run++; for (const m of moves) m.goal = {}; const mine = run; to({ lamps: 0, cross: 1 }, 560, ease.both); to({ web: 0 }, 760, ease.both); to({ script: 0 }, 640, ease.both); later(300, () => Sound.tug(false)); later(260, () => to({ name: 0 }, 620, ease.both)); later(700, () => pulse('pop', 420)); await wait(880); return mine === run;
}
