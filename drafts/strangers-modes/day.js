// What's around the rounds: the way from the title into the day and on to the next two words, and the evening with everything that grew today. And what's remembered until tomorrow.

// ---- What has been played today ----
const today = () => { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].join('-'); };
/** One entry for each pair: how many questions are answered, which were right at once, the wrong answers, and the extras that have been looked at. */
let log = null;
function load() { if (log?.lang === lang) return log; let old = null; if (!direct) try { old = JSON.parse(kept(`day:${lang}`, 'null')); } catch { /* then it starts afresh */ } return (log = old?.date === today() && old.pairs ? { ...old, lang } : { lang, date: today(), pairs: {} }); }
const log_ = (name = word.name) => (load().pairs[name] ??= { at: 0, flowers: [], wrong: [[], [], []], seen: [] });
/** `flower`: [which question, was it right at once]. */
function save({ at, flower: [n, good] = [], deep } = {}) { const entry = log_(); if (returned) return; if (at !== undefined && at > entry.at) entry.at = at; if (n !== undefined) entry.flowers[n] = good; if (deep !== undefined) entry.deep = deep; if (!direct) keep(`day:${lang}`, JSON.stringify(log)); }
const forget = (name) => { delete load().pairs[name]; log.shown = 0; delete SCRAWLS[name]; };
const over = (name) => log_(name).at > 2;
const allDone = () => DAYS[lang].every(over);
/** The pair that comes after this one, if there's still one to play. */
const nextOf = () => { const list = DAYS[lang]; const i = list.indexOf(word.name); return list.slice(i + 1).find((x) => returned || !over(x)) ?? (returned ? '' : list.find((x) => x !== word.name && !over(x)) ?? ''); };

// ---- On from the title, which is in title.js ----
/** From the title into a round: the root is the same one, and the day begins. */
async function begin(name, at = 0) {
  if (!await sink()) return; const mine = run; Title.remove(); if (at > 2) return start(name, at); if (word.name !== name) { word = pairOf(lang, name); build(); } scene = 'round'; if (!at) forget(name); const entry = log_();
  const goal = stand(at, entry); Object.assign(now, START, { season: -1, near: at, two: goal.two }, goal.face ? { face: 1 } : {}); dress(); recall(at, entry); paint(); measure(); $('root').classList.remove('away'); stage.classList.remove('night', 'snowy'); if (at) settleDown(true);
  to({ season: at, a: goal.a, b: goal.b }, 1500, ease.both); to({ gaze: at }, 2600, ease.both); later(900, () => snowy(at)); Sound.grow(); const first = tint().year[at].well; later(500, () => Air.flow(first, 2800, (first === 'rain' ? 30 : 12) * (size.wide ? 1 : 0.6), wayOf()));
  if (at === 2) later(1300, () => label('kb', noteOf(word.steps[1].key, true))); await wait(350); if (mine !== run) return; if (at) to({ fa: goal.fa, fb: goal.fb }, 700, ease.spring); question(at, { back: !!at }); to({ grow: 1 }, 1300, ease.even);
}

// ---- On to the next two words ----
/** What was pulled out stays behind, and the land goes by: what's far away slowly, what's near fast. Ahead of us is the land where the next two words grow. */
async function walk(name) {
  Sound.wake(); hush(); shut(); run++; for (const m of moves) m.goal = {}; const mine = run; for (const id of ['ka', 'kb']) $(id).classList.remove('there'); to({ picture: 0, k0: 0, k1: 0, k2: 0, k3: 0, k4: 0, pop: 1 }, 480, ease.both); if (clan) to({ wonder: 0 }, 480, ease.both); Sound.walk();
  await wait(440); if (mine !== run) return; now.trip = 9; if (now.face < 1) now.face = 1; turn(true); draw();
  const low = now.low; const was = { ...now }; const old = word; const ends = Object.fromEntries(['light', 'dark'].map((t) => { const c = old.colours[t]; return [t, { ...c.year.at(-1), earth: c.earth, stone: c.stone }]; })); dawn = { ...ends, land: old.land, night: clan ? 1 : 0 };
  const there = gather(); word = pairOf(lang, name); build(); herd = there; for (const x of herd) { art.insertBefore(x.paper, parts.garden); $('b').after(x.host); x.place(x.from.x, x.from.y, x.from.k); } const ground0 = size.ground;
  for (const x of herd) { const { from } = x; const pulled = !x.stays; if (pulled) x.fit(); x.draw = (ground) => { const t = now.walk; const e = pulled ? 1 - clamp(now.up) : 0; x.place(lerp(from.x, pulled ? x.x : from.x, e) - wayOf() * size.W * 1.15 * t, pulled ? ground + lerp(from.y - low, 13, e) : from.y + ground - ground0, lerp(from.k, pulled ? x.small : from.k, e), x.sways()); x.shine(lerp(1, 0.4, t)); }; }
  const at = log_(name).at; const entry = log_(); const goal = stand(at > 2 ? 0 : at, entry); stage.classList.remove('out', 'kin', 'dusk', 'snowy'); $('a').style.visibility = ''; $('kin').replaceChildren(); known = []; guessed = []; garden = []; $('garden').replaceChildren(); $('beds').replaceChildren(); parts.ill = null; held = '';
  Object.assign(now, START, { up: was.up, season: -1, walk: 0, near: goal.near, two: goal.two, low, tall: was.tall, gaze: was.gaze }, goal.face ? { face: 1 } : {}); dress(); recall(goal.near, entry); paint(); measure(); now.low = low; stage.classList.remove('snowy');
  to({ up: 0 }, 1500, ease.both); to({ walk: 1 }, 1900, ease.both); to({ season: returned ? 2 : goal.near, gaze: returned ? 2 : goal.near }, 1900, ease.both); later(1500, () => snowy(returned ? 2 : goal.near)); if (goal.a) to({ a: 1, b: goal.b }, 1500, ease.both);
  await wait(1560); if (mine !== run) return; for (const x of herd) x.remove(); herd = []; Sound.grow(); if (returned) { Object.assign(now, { near: 2, two: 2 }); to({ a: 1, b: 1 }, 900, ease.both); mark(1); remember(); } else { question(goal.near, { back: !!goal.near }); } to({ grow: 1 }, 1300, ease.even);
  await wait(400); if (mine !== run) return; const first = tint().year[Math.max(0, Math.round(now.season))].well; Air.flow(first, 2800, (first === 'rain' ? 30 : 12) * (size.wide ? 1 : 0.6), wayOf());
}
/** Everything that stands there now, as pieces that can be moved, and where each of them is. */
function gather() {
  const list = []; if (clan) { const m = clan.m; list.push(Object.assign(clan, { stays: true, from: { x: m[0] * clan.tip[0] + m[2] * clan.tip[1] + m[4], y: m[1] * clan.tip[0] + m[3] * clan.tip[1] + m[5], k: clan.k } })); clan.paper.remove(); clan.host.remove(); clan = null; only = 'b'; }
  const x = freeze(); x.stays = list.length > 0; x.from = { x: x.tip[0], y: x.tip[1], k: 1 }; list.push(x); only = null; return list;
}

// ---- The evening: everything that grew today ----
/** A pair as it stood there at its end, as one piece, without anybody seeing how it's made. `third`: the word from the older root, alone. */
function grown(name, third = false) {
  const entry = log_(name); word = pairOf(lang, name); if (third) word = deepOf(word); only = third ? 'b' : null; build(); Object.assign(now, stand(3, third ? { flowers: [0, entry.deep, 0] } : entry), { grow: 1, season: 3, picture: 0, row: 0, low: size.H * 0.76 }, third ? { fc: 0 } : {}); dress(); mark(2); paint(); measure(); now.low = size.side ? now.low : size.H * 0.74; draw(); const x = freeze(); x.third = third; only = null; return x;
}
async function evening() {
  Sound.wake(); if (scene === 'title') { if (!await sink()) return; Title.remove(); } else { hush(); shut(); run++; for (const m of moves) m.goal = {}; for (const id of ['ka', 'kb']) $(id).classList.remove('there'); to({ picture: 0, wonder: 0, row: 0, k0: 0, k1: 0, k2: 0, k3: 0, k4: 0, pop: 1, ...(size.side || clan ? {} : { low: size.H * 0.74 }) }, 430, ease.both); } /* the ground makes room, so this root gets as long as the others */
  const mine = run; await wait(scene === 'title' ? 0 : 440); if (mine !== run) return; if (!returned) { load().shown = 1; save(); } const from = scene; const last = word.name; const season_ = now.season;
  let here = []; if (from === 'round') { now.trip = 9; now.face = 1; now.row = 0; turn(true); draw(); here = gather(); } const ground = size.ground; const colours = word.colours;
  const played = DAYS[lang].filter((x) => returned || over(x)); const all = []; for (const name of played) { const own = here.filter((x) => x.name === name); all.push(own[0] ?? grown(name)); if (!returned && log_(name).seen.includes('deeper') && log_(name).deep !== undefined) all.push(own[1] ?? grown(name, true)); }
  // What's in the sky now is where the evening starts from.
  word = pairOf(lang, last); const end = (t) => colours[t].year[Math.max(0, Math.min(colours[t].year.length - 1, Math.round(season_)))]; word = { ...word, colours: Object.fromEntries(['light', 'dark'].map((t) => [t, { ...word.colours[t], year: from === 'title' ? [EVENING[t], EVENING[t]] : [end(t), end(t)] }])) };
  build(); scene = 'day'; dawn = { ...EVENING, ...(from === 'title' ? { light: { ...EVENING.light, was: SOIL.light }, dark: { ...EVENING.dark, was: SOIL.dark } } : {}) }; herd = all; for (const x of herd) { x.sleeps(); x.here = here.includes(x); art.insertBefore(x.paper, parts.garden); $('b').after(x.host); x.signs.forEach((e) => { e.onclick = () => { Sound.wake(); Sound.rustle(); returned = false; start(x.name, 3); }; }); }
  stage.classList.remove('out', 'kin', 'dusk', 'snowy'); stage.classList.add('night'); $('kin').replaceChildren(); $('garden').replaceChildren(); garden = []; guessed = []; parts.ill = null; for (const id of ['a', 'b', 'root']) $(id).style.visibility = 'hidden';
  Object.assign(now, START, { up: 1, season: from === 'title' ? -1 : 0, grow: 0, gaze: now.gaze }); size.was = ground; paint(); measure();
  const { say: s } = word; const sums = played.map((x) => { const p = PAIRS[lang][x]; return `<p>${bold(p.sum)}${p.deep && log_(x).seen.includes('deeper') ? ` ${bold(p.deep.sum)}` : ''}</p>`; }).join(''); Sound.evening();
  to({ up: 0 }, 1500, ease.both); to({ season: -1 }, 1900, ease.both); herd.forEach((x, i) => { if (x.here) now[`d${i}`] = 1; else later(700 + i * 260, () => { Sound.sprout(i); to({ [`d${i}`]: 1 }, 900, ease.even); }); }); later(1900, () => Air.flow('flies', 9000, size.wide ? 1.1 : 0.7));
  await wait(900); if (mine !== run) return; if (!await say(`<p class="head">${s.day}</p>${sums}<p class="note">${s.flowers}</p>`, row(['over', s.again], ['later', s.later]))) return; fitDay(); const mid = { ...now };
  sweep(); weave_(); later(700, () => { to({ web: 1 }, 4200, ease.both); later(3300, () => Threads.play(16000)); }); press('#over', () => { for (const x of DAYS[lang]) forget(x); returned = false; home(DAYS[lang][0]); }); press('#later', () => { returned = true; home(DAYS[lang][0]); }); return mid;
}
/** In the soil between the plants of the day threads grow, around what's written there. On the title they grow from the one root that's there. */
function weave_() {
  const { H, side, wide, tap } = size; const ends = (shape) => [...shape.hairs.map((c) => c.slice(6, 8)), shape.tip]; if (scene === 'title') { const [y, k, x] = parts.tap.at; const tips = ends(rooted()); const sides = [0.12, 0.32].flatMap((v) => girth(v).map((u) => [u, v])); Threads.plan([{ from: [...tips, ...sides].map(([u, v]) => [x + u * tap.w * k, y + v * tap.h * k]), body: [x, y + tap.h * k * 0.4, tap.w * k * 0.56, tap.h * k * 0.6], color: word.key }], [...readable(side ? 30 : wide ? 20 : 13), ...[...talk.querySelectorAll('.words p')].map((e) => { const q = onStage(e.getBoundingClientRect()); const r = side ? 24 : 12; return [q.left - r, q.top - r, q.left + q.width + r, q.top + q.height + r]; })], { top: size.before.ground + (side ? 44 : 30), low: H - 8, far: side ? 900 : wide ? 560 : 330, loose: 3.6 }); return sweep(); }
  const { ground } = size.day; const at = (p, u, v) => { const [x, k] = p.goal; return [x + u * p.root[0] * k, ground + 2 + (p.root[2] + v * p.root[1] - p.crown) * k]; };
  Threads.plan(herd.map((p) => ({ from: ends(p.shape).map(([u, v]) => at(p, u, v)), body: [...at(p, 0, 0.4), p.root[0] * p.goal[1] * 0.56, p.root[1] * p.goal[1] * 0.6], color: p.key })), readable(side ? 26 : wide ? 18 : 12), { top: ground + (side ? 44 : wide ? 34 : 26), low: H - 8, far: side ? 640 : wide ? 420 : 260 }); sweep();
}
/** From the evening into the first round again. */
async function home(name) { hush(); run++; for (const m of moves) m.goal = {}; const mine = run; to({ d0: 0, d1: 0, d2: 0, d3: 0, web: 0 }, 500, ease.both); await wait(520); if (mine === run) start(name); }
/** Where everything stands at the end of the day: the plants in a row, their roots in the ground, and what's said below them. */
function fitDay() {
  if (scene !== 'day' || !herd.length) return; const { W, H, side, wide } = size; const tall = Math.max(talk.offsetHeight, side ? 250 : 220); const top = side ? 66 : wide ? 64 : 56; const low = H - tall - (wide ? 62 : 44); const wides = herd.map((x) => x.box[2] - x.box[0]); const up_ = Math.max(...herd.map((x) => x.crown - x.box[1])); const down = Math.max(...herd.map((x) => x.box[3] - x.crown)); const gap = side ? 96 : wide ? 54 : 15;
  const k = Math.min((W - (wide ? 150 : 24) - gap * (herd.length - 1)) / wides.reduce((a, b) => a + b, 0), (low - top) / (up_ + down), side ? 0.8 : 0.9); let x = W / 2 - (wayOf() * (wides.reduce((a, b) => a + b, 0) * k + gap * (herd.length - 1))) / 2; const ground = top + up_ * k + Math.max(0, (low - top - (up_ + down) * k) * 0.35); size.day = { ground, k };
  herd.forEach((p, i) => { const w = wides[i] * k; const centre = x + (wayOf() * w) / 2; x += wayOf() * (w + gap); p.goal = [centre + (p.mid - (p.box[0] + p.box[2]) / 2) * k, k]; }); parts.stones.low = null;
}
function drawDay() {
  const e = 1 - clamp(now.up); const ground = lerp(size.was ?? size.day.ground, size.day.ground, e); const rim = surface(ground); put(parts.earth, 'd', below(rim, size.H + 400)); for (const x of parts.depth) put(x, 'd', NONE); for (const x of [parts.tap, parts.arm, parts.fingers, parts.crumbs]) fade(x, 0); drawLand(ground, rim); fade(parts.picture, 0);
  herd.forEach((p, i) => { const g = now[`d${i}`]; const [x, k] = p.goal; const by = [p.mid, p.crown]; if (p.here && e < 1) { const { from } = p; const at = [from.x + (p.mid - p.tip[0]) * from.k, from.y + (p.crown - p.tip[1]) * from.k]; p.place(lerp(at[0], x, e), lerp(at[1], ground, e), lerp(from.k, k, e), 0, by); } else { const t = ease.spring(clamp(g)); p.place(x, ground + 2, k * lerp(0.3, 1, t) * (g > 0 ? 1 : 0), p.sways() * (1 - 0.6 * i), by); } p.shine(0.62); }); if (!size.wide) { const free = Math.min(...herd.map((x) => size.day.ground - (x.crown - x.box[1]) * size.day.k)); const r = Math.min(30, (free - 64) * 0.4); put(parts.sun, 'transform', `translate(${size.W / 2} ${Math.max(46, free * 0.48)}) scale(${r > 14 ? r * e : 0})`); put(parts.disc, 'fill', '#f6e3b4'); } Threads.draw(now.web);
}
/** When light and dark change places. */
function repaint() { if (scene === 'day') { const was = { ...now }; const list = herd.map((x) => [x.name, x.third]); const own = word; for (const x of herd) x.remove(); herd = []; scene = 'round'; const made = list.map(([n, t]) => grown(n, t)); word = own; build(); scene = 'day'; herd = made; for (const x of herd) { art.insertBefore(x.paper, parts.garden); $('b').after(x.host); x.signs.forEach((e) => { e.onclick = () => { Sound.wake(); start(x.name, 3); }; }); } for (const id of ['a', 'b', 'root']) $(id).style.visibility = 'hidden'; stage.classList.remove('out'); Object.assign(now, was); paint(); measure(); } }

// ---- The start ----
function swap() { const i = Math.max(0, DAYS[lang].indexOf(word.name)); lang = lang === 'en' ? 'he' : 'en'; returned = false; if (direct) return start(DAYS[lang][i]); keep('lang', lang); if (scene === 'title') cross(); else title(); }
build(); toys(); if (ask.has('level')) Light.level = Number(ask.get('level'));
if (!ask.has('flat')) Light.start($('light'), () => { Light.size(size.W, size.H, size.dense); stage.classList.add('lit'); stage.classList.toggle('both', both); Air.drive = wakeUp; if (size.before) { paint(); carve(); } wakeUp(); }, () => { Air.drive = null; for (const e of parts.stones.children) e.$fade = e.want ?? 1; restore(); if (size.before) { paint(); drawPicture(); draw(); } }, ask.has('slow'));
$('book').inert = true; addEventListener('keydown', (e) => { if (e.key === 'Escape') shut(); });
$('lang').onclick = () => { Sound.wake(); swap(); }; $('gear').onclick = () => { Sound.wake(); settings(); }; addEventListener('resize', measure);
const room = async () => { while (!hasRoom()) await new Promise((r) => setTimeout(r, 40)); };
document.fonts.load('700 40px Poster', 'aק').then(() => document.fonts.load('500 20px Plain', 'aקج')).catch(() => {}).then(room).then(() => {
  if (ask.get('at') === 'won') { Object.assign(log_(direct || word.name), { at: 3, flowers: [true, true, true] }); start(direct || word.name, 3); } else if (ask.get('at') === 'day') { for (const x of DAYS[lang]) Object.assign(log_(x), { at: 3, flowers: [true, true, true], seen: PAIRS[lang][x].deep ? ['deeper'] : [], deep: true }); start(DAYS[lang].at(-1), 3); } else if (direct || returned) start(direct || word.name, Number(ask.get('at')) || 0); else title();
});
