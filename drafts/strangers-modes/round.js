// The round: three questions, one after the other, the pull, and what there is to do after it. First there's one word and its root. The second word comes up only when it's asked for.
// ---- What's said, and what there is to press ----
/** The clue stands right above its answers, so that it's plain what they answer. */
const clue = (text, tab = true) => `<p class="clue" id="clue">${tab ? `<span class="tab">${word.say.clue}</span> ` : ''}${text}</p>`;
let byKey = false; addEventListener('keydown', () => { byKey = true; }, true); addEventListener('pointerdown', () => { byKey = false; }, true);
/** What's said, and below or beside it what there is to press. `early`: the riddle comes first, and a moment later the clue. */
async function say(words, does, early = false) {
  const mine = run; hush(); await wait(230); if (mine !== run) return false; talk.style.bottom = '';
  talk.innerHTML = `<div class="words">${words}</div><div class="does">${does}</div>`; talk.querySelectorAll('.row button, .write input, .write button').forEach((b, i) => cut(b, 31 + i * 7)); talk.querySelectorAll('.tab').forEach((e) => cut(e, 53, 3));
  talk.classList.toggle('early', early && !still); if (early && !still) { late = 0; later(650, () => { talk.classList.remove('early'); carve(); awake(500); }); }
  talk.querySelectorAll('.read').forEach((b) => { b.onclick = () => { Sound.wake(); Sound.page(); read(b.dataset.word); }; });
  fitWords(); sweep(); settle().then(() => { if (mine === run) sweep(); });
  talk.classList.remove('away'); talk.inert = false; delete talk.dataset.busy; stage.scrollTop = 0; awake(500);
  const input = talk.querySelector('input'); if (input && matchMedia('(pointer: fine)').matches) input.focus({ preventScroll: true }); // on a phone the keyboard would cover the picture
  else if (byKey && !stage.classList.contains('reading')) talk.querySelector('.does button')?.focus({ preventScroll: true }); // who plays with the keyboard goes on there
  return true;
}
/** What was said goes away. Nobody can press it any more. */
const hush = () => { if (!talk.classList.contains('away') && size.side) talk.style.bottom = getComputedStyle(talk).bottom; talk.classList.add('away'); talk.inert = true; awake(400); };
/** On a computer a long text gets a little smaller, until it has room between the signs and the ground, and so does a long clue above its answers. After the round the headline stays clear of the note beside the root. `anew`: the clue may get larger again too. */
function fitWords(anew = true) {
  const css = talk.style; for (const x of ['--fit', '--under', ...(anew ? ['--ask'] : [])]) css.removeProperty(x); const [words, does] = talk.children; if (!does || !size.side || scene === 'day') return;
  const shrink = (name, least, tight) => { for (let k = Number(css.getPropertyValue(name) || 1) - 0.05; k > least && tight(); k -= 0.05) css.setProperty(name, k.toFixed(2)); };
  if (Tree.on) return shrink('--fit', 0.6, () => words.offsetHeight > size.H - Tree.view.low - 34);
  if (!stage.classList.contains('kin')) { shrink('--fit', 0.66, () => words.offsetHeight > talk.clientHeight); return shrink('--ask', 0.72, () => does.offsetHeight + 8 > talk.clientHeight); }
  const tight = () => words.offsetHeight + does.offsetHeight + 56 > talk.clientHeight; shrink('--fit', 0.66, tight); const head = words.querySelector('.head'); const note = $('ka'); if (!head || !note.classList.contains('there')) return;
  const range = document.createRange(); const [h, n] = [head, note].map((e) => { range.selectNodeContents(e); return range.getBoundingClientRect(); }); if (h.left < n.right + 22 && h.right > n.left - 22) { css.setProperty('--under', `${note.low + 16}px`); shrink('--fit', 0.66, tight); }
}
/** The ground and the root make room for what's said. */
const settle = () => (fitWords(false), written++, requestAnimationFrame(carve), to({ tall: talk.offsetHeight, ...(stage.classList.contains('out') && !Tree.on ? { low: lowest() } : {}) }, 400, ease.both));
const press = (selector, does) => { const b = talk.querySelector(selector); if (b) b.onclick = () => { if (talk.dataset.busy) return; talk.dataset.busy = 1; Sound.wake(); Sound.press(); shut(); snip(b, 'soil'); does(); }; };
const label = (id, [x, y]) => { $(id).innerHTML = `${x}<small>${y}</small>`; written++; $(id).classList.add('there'); draw(); sweep(); };
const later = (ms, does) => { const mine = run; wait(ms).then(() => { if (mine === run) does(); }); };
const row = (...buttons) => `<div class="row">${buttons.map(([id, text], i) => `<button id="${id}" class="${id}${i ? ' second' : ''}">${text}</button>`).join('')}</div>`;
const write = (help, value = '') => `<form class="write"><input aria-label="${word.say.type}" placeholder="${word.say.type}" value="${value.replace(/["<&]/g, '')}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go"><button>${word.say.guess}</button></form>${help ? `<div class="row"><button data-help class="second">${help}</button></div>` : ''}`;

// ---- Typed answers ----
const plain = (text) => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[ךםןףץ]/g, (c) => ({ ך: 'כ', ם: 'מ', ן: 'נ', ף: 'פ', ץ: 'צ' })[c]).replace(/[^\p{L}\p{N}]/gu, '');
/** Letters dropped, added or changed between two words. */
function edits(a, b) { let old = Array.from({ length: b.length + 1 }, (_, j) => j); for (let i = 1; i <= a.length; i++) { const next = [i]; for (let j = 1; j <= b.length; j++) next[j] = Math.min(old[j] + 1, next[j - 1] + 1, old[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); old = next; } return old[b.length]; }
/** Is it this word? One slip is forgiven in a word of five letters or more. */
const same = (guess, word) => { const [a, b] = [plain(guess), plain(word)]; return a === b || (b.length >= 5 && edits(a, b) <= 1); };
const oneOf = (guess, list) => list.some((x) => same(guess, x));

// ---- Presses that can be felt ----
const place = (e) => { const q = onStage(e.getBoundingClientRect()); return { x: q.left + q.width / 2, y: q.top + q.height / 2, w: q.width, h: q.height }; };
/** Scraps of paper, or of earth, fly up from what was pressed. */
function snip(e, kind = 'scrap') { const { x, y, w } = place(e); Air.burst(kind, x, y, kind === 'soil' ? 20 : 13, kind === 'soil' ? [tint().stone, word.key, word.keyShade] : ['#fff', word.key, tint().aRoot, tint().bRoot], w * 0.7); }
/** A wrong answer is another plant, with a root of its own. On a computer it takes the button's place. On a phone it goes into the soil beside the shared root. */
function uproot(button, x = button.dataset.x) {
  const plant = BOOK[lang].weeds[x]; if (!plant) return; const own = place(button); if (!guessed.includes(x)) guessed.push(x);
  if (size.side) { button.classList.add('no'); button.dataset.weed = x; grow(button)({ x: own.w / 2, y: own.h / 2, ms: 260 }); }
  else {
    if (button.dataset.x) { button.classList.add('hole'); button.setAttribute('aria-disabled', 'true'); } const again = $('beds').querySelector(`[data-weed="${x}"]`); again?.remove(); const old = [...$('beds').children]; let s = own.x < size.W / 2 - 40 ? -1 : 1; const noted = [...stage.querySelectorAll('.knot.there')].some((k) => Math.sign(k.at - size.W / 2) === s); if (noted || old.some((e) => Number(e.dataset.side) === s)) s = -s; if (noted || old.length > 1) { const first = old.find((e) => Number(e.dataset.side) === s) ?? old[0]; if (first) { s = Number(first.dataset.side); first.remove(); } } // one at each side of the root, and none where there's a note
    const e = document.createElement('div'); e.dataset.weed = x; e.dataset.side = s; $('beds').append(e); to({ others: 1 }, 480, ease.both); const up_ = grow(e); drawBeds(); const at = place(e); up_({ x: own.x - at.x + at.w / 2, y: own.y - at.y + at.h / 2, ms: 420 });
  }
  const it = size.side ? button : $('beds').lastElementChild; const { x: px, y, w } = place(it); stage.querySelectorAll('[data-new]').forEach((e) => { delete e.dataset.new; }); it.dataset.new = 1; later(size.side ? 60 : 260, () => { now.feel = 0; to({ feel: 1 }, 900, ease.even); }); Air.burst('soil', own.x, own.y, 10, [tint().stone], own.w * 0.5); later(size.side ? 200 : 380, () => Air.burst('soil', px, y, 14, [tint().stone, Weeds.tone(guessed.indexOf(x)).shade], w * 0.6)); Sound.weed(); later(420, sweep); awake(1500);
}
/** In what's said, a wrong word has the colour of its own plant. Yellow is for the family of the shared root. */
const own = (x) => talk.querySelectorAll('#line b').forEach((b) => { const [p, q] = [plain(b.textContent), plain(x)]; if (p && (q.includes(p) || p.includes(q))) b.style.color = mix(Weeds.tone(guessed.indexOf(x)).root, '#ffffff', Light.on && !size.side ? 0.3 : 0); });
const grow = (e) => { const x = e.dataset.weed; const up_ = Weeds.set(e, x, BOOK[lang].weeds[x], { standing: !!e.dataset.side, goes: wayOf(), tone: guessed.indexOf(x), height: size.side ? (size.H <= 680 ? 50 : size.H <= 760 ? 58 : size.H <= 880 ? 71 : 84) : 62 }); e.born = performance.now(); written++; return up_; };
const idle = window.requestIdleCallback ?? ((f) => setTimeout(f, 350));
/** The plants of the wrong answers are drawn once where nobody sees them, while the question is read. So the first one comes up without a hitch. */
function rehearse(list) { const mine = run; for (const x of list) if (BOOK[lang].weeds[x]) idle(() => { if (mine !== run || ticking) return; const e = document.createElement('div'); e.style.cssText = `position: absolute; visibility: hidden; width: ${size.side ? 430 : 140}px`; stage.append(e); Weeds.set(e, x, BOOK[lang].weeds[x], { standing: !size.side, goes: wayOf() }); if (Light.on) e.querySelectorAll('path').forEach((y) => Light.mesh(y.getAttribute('d'))); e.remove(); }); }
/** The shared root reaches for a wrong word and stops just short of it: that one belongs to another family. */
function drawFeeler(mid, rootY, tw, th) {
  const f = now.feel; const e = f > 0 && f < 1 && ($('beds').querySelector('[data-new] .tag') ?? talk.querySelector('[data-new] .tag')); if (!e) { put(parts.feeler, 'd', NONE); return; }
  const host = e.parentElement; const key = `${written} ${host.spot}`; if (e.$goal?.key !== key) { const { x, y, w } = place(host); const k = w / host.offsetWidth; const s = x < mid ? -1 : 1; e.$goal = { key, s, end: [x + (parseFloat(e.style.left) + e.offsetWidth / 2 - host.offsetWidth / 2 - s * e.offsetWidth / 2) * k - s * (size.side ? 12 : 7), y + (parseFloat(e.style.top) + e.offsetHeight / 2 - host.offsetHeight / 2) * k] }; }
  const { s, end } = e.$goal; const from = [mid + s * tw * 0.4, rootY + th * 0.26]; const long = Math.max(24, Math.abs(end[0] - from[0]));
  const reach = f < 0.42 ? ease.out(f / 0.42) : f < 0.54 ? 1 : 1 - ease.both((f - 0.54) / 0.46); const curl = f > 0.54 ? (1 - reach) * 26 : 0;
  put(parts.feeler, 'fill', word.key); put(parts.feeler, 'd', strip([from, [from[0] + s * long * 0.4, from[1] + 20], [end[0] - s * long * 0.35, end[1] + 16 + curl], end], 0, Math.max(0.02, reach), (t) => lerp(size.side ? 15 : 10, size.side ? 5 : 3.5, t) * clamp((reach - t) * 7 + 0.35)));
}
/** On a phone: at both sides of the shared root, below the threads and below what's written beside them. */
function drawBeds() {
  if (!$('beds').childElementCount) return;
  for (const e of $('beds').children) {
    const s = Number(e.dataset.side); const { w, h } = box(e); const free = size.W / 2 - size.tap.w * 0.5; const x = size.W / 2 + s * Math.max(size.tap.w * 0.5 + (size.wide ? 60 : 0) + w / 2, size.W / 2 - Math.max(w / 2 + 9, size.wide ? free * 0.5 : 0));
    const note = [...document.querySelectorAll('.knot.there')].find((k) => Math.sign(k.at - size.W / 2) === s); const little = garden.some((g) => Math.sign(g.at - size.W / 2) === s); const way = size[(word.dir === 'rtl' ? 1 : -1) === s ? 'way-a' : 'way-b']; let low = 0; if (way && now.two > 0.5) for (let t = 0; t <= 1; t += 0.05) { const [px, py] = curve(way, t); if (Math.abs(px - x) < w / 2 + 10) low = Math.max(low, py + 9 + 13 * t); if (t > 0.12 && t < 0.6 && Math.abs(px - x) < w / 2 + 28) low = Math.max(low, py + 23); } /* below the side root there */ const top = Math.max(size.before.ground + (size.wide && garden.length ? 80 : little ? 54 : 32), note ? note.low + 5 : 0, low); const room = size.H - now.tall - (size.wide ? 42 : 29) - top; const k = Math.min(1, room / h);
    e.style.visibility = k < 0.66 ? 'hidden' : ''; // no room: it's told in words, and the plant comes up at the surface later
    const y = top + (room - h * k) * 0.35; e.at = [x - (w * k) / 2, y, k]; e.spot = e.at.join(' '); e.style.transform = `translate(${x - w / 2}px, ${y}px) scale(${k})`;
  }
}

// ---- The other families: wrong answers take root at the edges, away from the shared root ----
let guessed = []; // the wrong answers, in the order they were given
let garden = []; // the ones that stand in the ground
/** When a question is over, its little plants move up to the ground. The signs have just made room there. `atOnce`: they've stood there for a while, when somebody comes back to a round. */
function settleDown(atOnce = false) {
  for (const x of guessed) {
    if (garden.some((g) => g.x === x) || garden.length > 5 || !BOOK[lang].weeds[x]) continue; const e = stage.querySelector(`#talk [data-weed="${x}"] .tag, #beds [data-weed="${x}"] .tag`); const n = garden.length;
    const g = { x, n, from: e ? place(e) : { x: size.W / 2, y: size.H - 100 }, e: document.createElement('button'), root: make('g', parts.garden), stem: make('path', parts.garden) }; garden.push(g); now[`p${n}`] = still || atOnce ? 1 : 0;
    g.e.textContent = x.replace(/^his /, ''); g.e.style.background = g.e.fill = Weeds.tone(guessed.indexOf(x)).paper; put(g.stem, 'fill', Weeds.tone(guessed.indexOf(x)).paper); $('garden').append(g.e); cut(g.e, 71 + n * 9, 3);
    g.e.onclick = () => { if (talk.dataset.busy || talk.inert) return; /* a page opened now would hide what an answer does */ Sound.wake(); Sound.page(); read(known[0], x); }; if (!atOnce) later(n % 2 * 130, () => { to({ [`p${n}`]: 1 }, 1150, ease.even); later(620, () => Sound.rustle()); });
  }
  $('beds').replaceChildren(); if (now.others) to({ others: 0 }, 700, ease.both); fitGarden();
}
function fitGarden() {
  const { side, wide } = size; const edge = side ? 44 : wide ? 28 : 11; const gap = side ? 26 : wide ? 18 : 7; const used = [edge, edge]; const apart = Math.min(side ? 540 : wide ? 480 : 999, size.W * (side ? 0.325 : 0.35));
  const free = size.W / 2 - edge - (wide ? apart * 0.34 + (side ? 70 : 42) : apart * (past < 2 ? 0.66 : 0.34) + (past < 2 ? 36 : 25) - gap); // up to the leaves of the big plants when they've come closest; on a phone up to the stems, because there the leaves turn away
  $('garden').style.removeProperty('--g'); const need = [0, 1].map((k) => garden.filter((g) => g.n % 2 === k).reduce((sum, g) => sum + g.e.offsetWidth + gap, 0)); $('garden').style.setProperty('--g', Math.max(wide ? 0.8 : 0.7, Math.min(1, free / Math.max(1, ...need))));
  for (const g of garden) { const [w, h] = [g.e.offsetWidth, g.e.offsetHeight]; const k = g.n % 2; Object.assign(g, { w, h, at: k ? size.W - used[1] - w / 2 : used[0] + w / 2 }); used[k] += w + gap; g.root.innerHTML = Weeds.small(g.x, BOOK[lang].weeds[g.x], guessed.indexOf(g.x), side ? 36 : wide ? 28 : 20, side ? 66 : wide ? 54 : size.H < 640 ? 27 : 35); } // where it's low, the note beside the root needs the room below them
}
function drawGarden(ground) {
  const { side, wide } = size; const gone = clamp(1 - now.up * 3); $('garden').style.opacity = gone; fade(parts.garden, gone); $('garden').style.visibility = gone ? '' : 'hidden';
  for (const g of garden) {
    const p = now[`p${g.n}`]; const fly = ease.both(clamp(p / 0.58)); const deep = ease.spring(clamp((p - 0.5) / 0.5)); const stem = side ? 20 : wide ? 15 : 11; const y = ground - stem - g.h / 2; const lean = Math.sin(now.gust * 26 + g.n) * (1 - now.gust) * 8 * (now.gust > 0 ? 1 : 0) + (g.n % 2 ? 1 : -1) * 2;
    const [x0, y0] = [lerp(g.from.x, g.at, fly), lerp(g.from.y, y, fly) - Math.sin(fly * Math.PI) * 60]; g.e.style.transform = `translate(${x0 - g.w / 2}px, ${y0 - g.h / 2}px) rotate(${lean + (1 - fly) * 10}deg)`; g.e.spot = [x0, y0, lean + (1 - fly) * 10, g.w, g.h];
    put(g.root, 'transform', `translate(${g.at} ${ground - 2}) scale(${0.4 + deep * 0.6} ${deep})`); fade(g.root, deep > 0.01 ? 1 : 0);
    put(g.stem, 'd', deep > 0.01 ? `M${g.at - 3} ${y}L${g.at + 3} ${y}L${g.at + 4} ${ground + 3}L${g.at - 4} ${ground + 3}Z` : '');
  }
}
/** The right answer flies to where it belongs on the tree, in one bow. */
async function fly(text, from, goal, ms = 560) {
  if (still) return; const e = document.createElement('div'); e.className = 'fly'; e.textContent = text; stage.append(e); cut(e, 31);
  size.fly = { e, from, end: goal(), w: e.offsetWidth, h: e.offsetHeight }; now.fly = 0; soar(); await to({ fly: 1 }, ms, ease.even); e.remove(); if (size.fly?.e === e) size.fly = null;
}
/** Where it is now. The bow goes 40 pixels higher than the higher one of its two ends. */
function soar() {
  if (!size.fly) return; const { e, from, end, w, h } = size.fly; const t = now.fly; const s = t * t * (3 - 2 * t); const far = Math.abs(from.y - end.y); const bow = far + 80 + Math.sqrt(160 * far + 6400);
  const [x, y] = [lerp(from.x, end.x, s), lerp(from.y, end.y, s) - bow * s * (1 - s)]; const k = lerp(1, 0.55, t ** 3) + 0.12 * Math.sin(t * Math.PI); const turn = 4 * t ** 3 - 7 * Math.sin(t * Math.PI); size.fly.at = [x, y, turn, k]; e.style.transform = `translate(${x - w / 2}px, ${y - h / 2}px) rotate(${turn}deg) scale(${k})`;
}
const goals = {
  root: () => place($('root')), b: () => ({ x: size.W / 2 + (size.wide ? (word.dir === 'rtl' ? -1 : 1) * size.b.w * 0.5 : 0), y: size.before.b }),
  key: () => place($('kb')),
};

// ---- Weather ----
let clean = true; // nothing wrong yet in this question: then it ends in a flower
let bad = 0;
const snowy = (n = Math.max(0, Math.round(now.season))) => stage.classList.toggle('snowy', !!tint().year[n].snow);
const MUCH = { blizzard: 120, hail: 85, gale: 60, drought: 45, ash: 46, whirl: 120 };
/** A wrong answer: what this season has against plants. It blows over, but the leaves hang until the next right answer. Only the first miss of a question brings the whole storm, and after that it's a gust. */
function ill(whole = true) {
  const mine = ++bad; const year = tint().year; const kind = year[Math.max(0, Math.min(year.length - 2, Math.round(now.season)))].ill; parts.ill = kind; const area = size.wide ? 1 : 0.55; const dry = DRY.includes(kind);
  if (!whole) { Sound.rustle(); to({ dry: 1 }, 500, ease.both); pulse('gust', 1100); Air.flow(kind, 320, MUCH[kind] * area * 0.5, wayOf()); return later(1200, () => { if (mine === bad) to({ dry: 0.6 }, 700, ease.both); }); }
  Sound.storm(kind); to({ storm: 1 }, 380); to({ dry: 1 }, 900, ease.both); if (kind !== 'drought') pulse('gust', 1500);
  Air.flow(kind, kind === 'drought' ? 1300 : kind === 'ash' ? 2200 : 1150, MUCH[kind] * area, wayOf()); if (kind === 'drought') { Air.flow('burr', 80, 13, wayOf()); if (size.wide) later(500, () => Air.flow('burr', 80, 13, wayOf())); }
  if (kind === 'ash' && parts.mouth) Air.flow('ember', 1500, 15 * area, wayOf(), { x: parts.mouth[0] + hand.far, y: parts.mouth[1] });
  if (kind === 'blizzard') { stage.classList.remove('swept'); stage.classList.add('snowed'); }
  later(1700, () => { if (mine === bad) { to({ storm: 0.28 }, 900, ease.both); to({ dry: 0.6 }, 900, ease.both); } });
}
/** A right answer: the weather clears, the sun comes out and the year moves on. */
function well(n) {
  bad++; const next = tint().year[n + 1]; stage.classList.remove('snowed'); to({ storm: 0, dry: 0 }, 700, ease.both); to({ season: n + 1 }, 1500, ease.both); to({ gaze: n + 1 }, 3000, ease.both); pulse('shine', 1500); later(500, () => snowy(n + 1));
  Sound.season(next.well); later(n === 2 ? 700 : 260, () => Air.flow(next.well, next.well === 'rain' ? 1500 : n === 2 ? 1300 : 2600, { rain: 80, petals: n === 2 ? 26 : 13, seeds: 15, snow: 12, leaves: 26, flies: 7 }[next.well] * (size.wide ? 1 : 0.6), wayOf(), n === 2 ? { life: 2.4 } : {})); // at the end they're gone before there's something to read
}
/** For an answer that was right at once. */
function flower(key, ms) { if (clean) later(ms, () => { Sound.bloom(); to({ [key]: 1 }, 700, ease.spring); }); }
/** The signs and the root can be pressed too. A word that's known opens its page. */
function toys() {
  for (const side of ['a', 'b']) $(side).onclick = () => { Sound.wake(); pulse(`w${side}`, 900); Sound.rustle(); const { x, y, w, h } = place($(side)); if (stage.classList.contains('snowy') && !now.up) { Air.burst('soil', x, y - h / 2, 22, ['#fff', '#e3f0fa'], w); stage.classList.add('swept'); } const text = $(side).textContent; if (clan && known.length) pulse('dance', 1700); if (side === 'b' && now.sap === 1) rewind(); if (known.includes(text) && !talk.dataset.busy && !talk.inert) later(200, () => { if (talk.dataset.busy || talk.inert) return; Sound.page(); read(text); }); };
  $('root').onclick = (e) => { Sound.wake(); if (stage.classList.contains('kin') && !clan && !returned && !talk.dataset.busy && !talk.inert) { shut(); if (e.target.closest?.('.covered')) { talk.dataset.busy = 1; Sound.press(); return deeper(); } talk.dataset.busy = 1; return whole(); } Sound.creak(); pulse('pop', 420); pulse('hang', 1500); Air.burst('soil', size.W / 2, now.up ? now.low : size.before.ground, 16, [tint().earth, tint().stone], size.tap.w); };
  for (const id of ['a', 'b', 'root']) $(id).onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $(id).click(); } };
}

// ---- The sidebar: more about the words that have been found ----
let known = []; // in the order they were found
let past = 0; // how many questions have been answered
const learn = (text) => { if (!known.includes(text)) known.push(text); };
const link = (text) => (BOOK[lang][text] ? ` <button class="read" data-word="${text}">${word.say.read}</button>` : '');
/** How an old form is written. The poster font has no letters with a line above them, and no small raised ones, so both are made from what it has: style.css. */
const spelled = (form) => form.replace(/[āēīōū]/g, (c) => `<u>${{ ā: 'a', ē: 'e', ī: 'ı', ō: 'o', ū: 'u' }[c]}</u>`).replace(/[ʰʷ]+/g, (c) => `<sup>${[...c].map((x) => (x === 'ʰ' ? 'h' : 'w')).join('')}</sup>`);
/** A paragraph can wait for a question: then it's written as [n, text], and a step of the path has the number at its end. */
const told_ = (x) => (Array.isArray(x) ? (past > x[0] - 1 ? x[1] : '') : x);
/** The other families in the sidebar, as wide as it is now. */
function pressed_() { $('book').querySelectorAll('[data-root]').forEach((e, i) => { const x = e.dataset.root; Weeds.set(e, x, BOOK[lang].weeds[x], { goes: wayOf(), tone: guessed.includes(x) ? guessed.indexOf(x) : guessed.length + i, height: 66 }); }); }
function read(text, weed) {
  const book = $('book'); const page = BOOK[lang][text]; const [a, b] = [word.a, word.b].map((x) => x.parts.join('')); const colour = (x) => (x === a ? 'a' : x === b ? 'b' : 'key');
  const wrong = word.steps.slice(0, past).flatMap((s) => told(s.choices).filter((x) => x !== told(s.right) && BOOK[lang].weeds[x])); const roots = (list) => `<ul>${list.map((x) => `<li><div data-root="${x}"></div><p>${BOOK[lang].weeds[x][2]}</p></li>`).join('')}</ul>`; const [met, others] = [guessed.filter((x) => BOOK[lang].weeds[x]), wrong.filter((x) => !guessed.includes(x))];
  book.innerHTML = `<header><div class="tabs">${known.map((x) => `<button data-word="${x}" class="of-${colour(x)}" aria-pressed="${x === text}">${x}</button>`).join('')}</div><button id="shut" aria-label="${word.say.close}"><svg viewBox="-10 -10 20 20" width="26" height="26" aria-hidden="true"><path d="M-8-5L-5-8 0-3 5-8 8-5 3 0 8 5 5 8 0 3-5 8-8 5-3 0Z" fill="currentColor"/></svg></button></header>
    <div class="page"><h2>${text}</h2><ol class="path of-${colour(text)}">${page.path.filter(([, , , when = 0]) => past >= when).map(([where, form, means]) => `<li><small>${where}</small><b dir="auto">${spelled(form)}</b>${means ? ` <span>${means}</span>` : ''}</li>`).join('')}</ol>
    ${page.text.map(told_).filter(Boolean).map((x) => `<p>${x}</p>`).join('')}${page.quote ? `<blockquote>${lang === 'he' ? '״' : '“'}${page.quote[0]}${lang === 'he' ? '״' : '”'}<cite>${page.quote[1]}</cite></blockquote>` : ''}
    ${BOOK[lang].link(text) ? `<a href="${BOOK[lang].link(text)}" target="_blank" rel="noopener noreferrer">${word.say.dictionary}</a>` : ''}
    ${met.length ? `<h3>${word.say.weeds}</h3>${roots(met)}` : ''}${others.length ? `<h3>${met.length ? word.say.unseen : word.say.others}</h3>${roots(others)}` : ''}</div>`;
  book.querySelectorAll('[data-word]').forEach((x) => { x.onclick = () => { if (x.dataset.word !== text) { Sound.page(); read(x.dataset.word); } }; }); $('shut').onclick = () => { Sound.press(); shut(); };
  pressed_(); if (weed) book.querySelectorAll('[data-root]').forEach((e) => { if (e.dataset.root === weed) document.querySelector('.page').scrollTop = e.offsetTop - 90; });
  book.inert = false; stage.classList.add('reading'); $('shut').focus({ preventScroll: true, focusVisible: false }); Atlas.open(text, [...book.querySelectorAll('.path li')]);
}
function shut(atOnce = false) { if (!stage.classList.contains('reading')) return; const inside = $('book').contains(document.activeElement); stage.classList.remove('reading'); $('book').inert = true; Atlas.close(atOnce === true); if (inside) talk.querySelector('.read, button')?.focus({ preventScroll: true, focusVisible: false }); }

/** What was wrong comes up softly, when the root has made room for it. */
function tell(text, stop) { const e = $('line'); e.innerHTML = text; if (stop) { const b = document.createElement('button'); b.type = 'button'; b.className = 'quit'; b.textContent = word.say.stop; b.onclick = stop; e.append(' ', b); } e.getAnimations().forEach((a) => a.cancel()); if (!still) e.animate([{ opacity: 0 }, { opacity: 0, offset: 0.34 }, { opacity: 1 }], { duration: 520 / speed, easing: 'ease-out' }); e.classList.toggle('coming', !still); if (!still) later(260, () => { e.classList.remove('coming'); carve(); awake(300); }); }
/** One question, pressed or typed. After the first miss one can also stop digging: then the right answer goes to its place by itself. `ask` is the clue. `check` gets the answer and says what to tell when it's wrong, or { soft } when it's nearly right; for a right one it returns nothing. */
function answer(line, { ask, choices, right, check, onTry, onRight, onWrong, help, onHelp, early, value }) {
  const mine = run; let missed = 0;
  const wrong_ = (x) => { clean = false; ill(!missed++); onWrong?.(x); };
  const stop = async () => {
    if (talk.dataset.busy) return; Sound.wake(); Sound.press(); shut(); talk.dataset.busy = 1; clean = false; const b = [...talk.querySelectorAll('.row button')].find((x) => x.dataset.x === right); b?.classList.add('held'); const from = place(b ?? talk.querySelector('.write input')); awake(300);
    if (onTry) { await onTry(true); if (mine !== run) return; } onRight(from);
  };
  if (choices) {
    let tried = 0;
    return say(line, `${ask}<div class="row">${choices.map((x) => `<button data-x="${x}">${x}</button>`).join('')}</div>`, early).then(() => talk.querySelectorAll('.row button').forEach((button) => {
      button.onclick = async () => {
        if (button.matches('.no, .hole') || talk.dataset.busy) return;
        Sound.wake(); Sound.press(); shut(); snip(button); talk.dataset.busy = 1; const good = button.dataset.x === right; const from = place(button); button.classList.add('held'); awake(300);
        if (onTry) { await onTry(good); if (mine !== run) return; }
        if (good) return onRight(from);
        button.classList.remove('held'); tried++; if (!onTry) Sound.miss(); uproot(button); wrong_(button.dataset.x); tell(bold(check(button.dataset.x)), tried < choices.length - 1 && stop); own(button.dataset.x); settle();
        if (tried === choices.length - 1) talk.querySelector('.row button:not(.no, .hole)').classList.add('held'); // nothing is left to choose
        delete talk.dataset.busy;
      };
    }));
  }
  const aid = (text) => text.replace('</p>', ` <button type="button" data-help class="aid">${help}</button></p>`); // on a phone it stands at the end of the question
  return say(size.wide || ask ? line : aid(line), size.wide ? ask + write(help, value) : aid(ask) + write('', value), early).then((there) => {
    if (!there) return; const form = talk.querySelector('form'); const input = form.querySelector('input'); if (value) input.select();
    form.onsubmit = async (e) => {
      e.preventDefault(); if (talk.dataset.busy || !plain(input.value)) return;
      Sound.wake(); Sound.press(); shut(); snip(form.querySelector('button')); const wrong = check(input.value); const from = place(input);
      if (wrong?.soft) { Sound.near(); pulse('pop', 520); talk.querySelector('.sprig')?.remove(); tell(bold(wrong.soft), stop); settle(); input.select(); return; } // nearly: that's no mistake
      talk.dataset.busy = 1; if (onTry) { if (matchMedia('(pointer: coarse)').matches) input.blur(); await onTry(!wrong); if (mine !== run) return; }
      if (!wrong) return onRight(from);
      if (!onTry) Sound.miss(); const x = Object.keys(BOOK[lang].weeds).find((y) => same(input.value, y)); wrong_(x); { talk.querySelector('.sprig')?.remove(); if (x && !size.side) uproot(input, x); else if (x) { const e = document.createElement('div'); e.className = 'sprig'; $('line').after(e); uproot(e, x); } tell(bold(wrong), stop); if (x) own(x); } form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake'); settle(); input.select(); delete talk.dataset.busy;
    };
    talk.querySelector('[data-help]').onclick = () => { if (talk.dataset.busy) return; Sound.wake(); Sound.press(); onHelp(input, form); };
  });
}

// ---- The three questions ----
let held = ''; // a guess for the last question that came too early
/** What stands beside the second plant's root: the word that grew there, and what it means as soon as it's known. */
const noteOf = ([form, what, means], known_) => [`<b>${form}</b>`, `${what}${known_ ? ` ${means.replace(/^(an?|the) /, '$1\u00a0')}` : '\u00a0…?'}`];
/** `again`: the same question with something to choose from. `back`: somebody comes back to it. */
function question(n, { typed = mode === 'advanced', again = false, back = false } = {}) {
  const entry = log_(); if (!again) clean = !entry.wrong[n]?.length || !!clan; else clean = false;
  const step = word.steps[n]; const right = told(step.right); const asked = bold(typed && step.write ? step.write : told(step.ask)); const final = n === word.steps.length - 1; const family_ = PAIRS[lang][word.name].kin; if (!clan) save({ at: n });
  const check = (x) => {
    if (oneOf(x, [right, ...step.also])) return ''; const near = step.soft?.find(([list]) => oneOf(x, list)); if (near) return { soft: near[1] };
    const no = Object.keys(step.no).find((y) => same(x, y)); if (no) return step.no[no];
    if (!final && oneOf(x, told(word.steps.at(-1).choices))) { held = x.trim(); return { soft: word.say.early }; }
    const kin = family_.find((k) => oneOf(x, [k.word, ...(k.also ?? [])])); return kin ? { soft: word.say.related.replace('$', kin.word) } : word.say.miss;
  };
  const riddle = final && who() === 'hidden'; // which word is it? Only then there's a clue
  if (!clan && now.two < n) later(n === 1 ? 250 : 60, () => { Sound.grow(); to({ two: n }, n === 1 ? 1500 : 1150, ease.even).then(sweep); }); if (n === 1 && !clan) later(back || again ? 300 : 1250, () => label('kb', noteOf(step.key)));
  answer(`<p class="lead${riddle ? '' : ' asks'}">${riddle ? bold(step.lead) : asked}</p><p id="line"></p>`, {
    ask: riddle ? clue(asked) : '', early: riddle && !again && !back, value: final && typed ? held : '',
    choices: typed ? null : told(step.choices), right, check, help: word.say.choices, onHelp: () => question(n, { typed: false, again: true }),
    onTry: n === 2 ? async (good) => { const mine = run; await pull(); if (mine === run && !good) slip(); } : null, onWrong: (x = '') => { if (!clan) { const list = (entry.wrong[n] ??= []); if (!list.includes(x)) list.push(x); save(); } },
    onRight: (from) => (clan ? bottom(step, [right, from]) : n === 2 ? meet(() => ending(step), who() === 'hidden' && [right, from]) : closer(n, step, [right, from])),
  }).then(() => { Life.expect(word.guests?.[n], `${lang} ${word.name} ${clan ? 'deep' : n}`, !n); if (!again && !back) later(n || clan ? 1500 : 1100, () => (n || clan ? Pulse.send(upTo('b'), 900, { wide: 0.7, then: () => { parts.asked = performance.now(); awake(1100); } }) : Pulse.send(downFrom('a'), 1000, { then: () => pulse('pop', 520) }))); later(1500, () => { rehearse(told(step.choices).filter((x) => x !== right)); if (final) { soon(); idle(foresee); } }); });
}
/** A right answer flies to its place on the tree. That side's thread thickens down to the root, and the year moves on. */
async function closer(n, step, [text, from]) {
  past = n + 1; settleDown(); Sound.right(n); well(n); later(640, () => Pulse.send(upTo(n ? 'b' : 'a'), 560)); flower(n ? 'fb' : 'fa', 1150); save({ at: n + 1, flower: [n, clean] });
  to({ near: n + 1 }, 1100, ease.spring); to({ [n ? 'b' : 'a']: 1 }, 950, ease.both);
  if (!n) learn(word.a.parts.join(''));
  fly(text, from, goals[step.lands]); later(430, () => { if (!n) $('root').classList.add('away'); });
  later(570, () => { pulse('pop', 420); const { x, y } = goals[step.lands](); Air.burst('scrap', x, y, 14, ['#fff', word.key, word.keyShade], 60); if (n) label('kb', noteOf(step.key, true)); else { mark(1); $('root').classList.remove('away'); } });
  if (!await say(`<p class="head">${step.head}</p><p>${bold(step.found)}${n ? '' : link(word.a.parts.join(''))}</p>`, row(['go', told(step.go)]))) return;
  press('#go', () => { Sound.dig(); pulse('pop', 420); Air.burst('soil', size.W / 2, size.before.ground, 16, [tint().earth, tint().stone], size.tap.w); question(n + 1); });
}
/** The glove takes hold and pulls, the same way whatever the answer. */
async function pull() {
  const mine = run; to({ near: 3 }, 600, ease.both);
  for (const [goal, ms, sound] of [[{ glove: 1 }, 600], [{ grip: 1 }, 140, () => Sound.grab()], [{ tug: 0.55 }, 330, () => Sound.tug(false)], [{ tug: 0.1 }, 170], [{ tug: 0.99 }, 520, () => Sound.tug(true)]]) {
    if (mine !== run) return;
    sound?.(); await to(goal, ms);
  }
}
/** The root doesn't give. The glove lets go and leaves. */
function slip() { const mine = run; Sound.slip(); to({ grip: 0, tug: 0 }, 160).then(() => { if (mine !== run) return; to({ glove: 0 }, 620, ease.both); to({ near: 2 }, 700, ease.spring); }); }

// ---- The hidden word turns around ----
/** How the word got its shape is worked out beforehand, while the last question is read: for every letter how far each point is from its edge. */
const tripOf = () => (clan ? word : pairOf(lang, word.name)).trip; const making = (trip) => (parts.making?.trip === trip ? parts.making : (parts.making = { trip, ...Letters.prepare(trip) }));
/** It's made bit by bit while somebody reads the last question, and what's still missing when the answer comes is made then. */
const soon = () => { const trip = tripOf(); if (trip && Light.on && !parts.way) Letters.slowly(making(trip)); };
function ready() { const trip = tripOf(); if (!trip || parts.way || still) return; /* without movement it's today's word at once */ if (Light.on) parts.way = making(trip).finish(); parts.form = trip.find((x) => x.font !== 'old' && x !== trip.at(-1)) ?? null; }
/** Its oldest form turns into the next one, and that into today's word. A press anywhere skips it. */
async function melt(hold = 500) {
  const mine = run; const last = parts.way ? parts.way.stages.length - 1 : 0; if (!last || still || !Light.on || (now.trip > 0 && now.trip < last)) return;
  let hurry; const hurried = new Promise((go) => { hurry = go; }); const hear = () => hurry('now'); later(300, () => stage.addEventListener('pointerdown', hear, { once: true })); now.trip = 0; draw();
  for (let i = 0; i < last; i++) { if (await Promise.race([wait(i ? 420 : hold), hurried]) === 'now') break; if (mine !== run) return; Sound.letters(i, parts.way.stages[i + 1].pieces.length); if (await Promise.race([to({ trip: i + 1 }, 1250, ease.even), hurried]) === 'now') break; if (mine !== run) return; }
  stage.removeEventListener('pointerdown', hear); if (mine !== run) return; for (const m of moves) delete m.goal.trip; now.trip = last; written++; draw();
}
/** A word that's already there goes back to its oldest form, and from there it comes to today's again. */
async function rewind() {
  const mine = run; const last = parts.way ? parts.way.stages.length - 1 : 0; if (!last || still || !Light.on || now.trip < last) return;
  now.trip = last; Sound.letters(1, 5); await to({ trip: 0 }, 650 + 330 * last, ease.both); if (mine === run) await melt(560);
}
/** Out it comes. The hidden word turns around on the way, and the root's colour climbs up to what the two words share. */
async function meet(then, card) {
  const mine = run; hush(); ready(); $('beds').replaceChildren(); past = 3; learn(word.a.parts.join('')); learn(word.b.parts.join('')); well(2); if (card) fly(card[0], card[1], goals.b, 520); $('kb').classList.remove('there'); if (!returned) save({ at: 3, flower: [2, clean] });
  const met = clean; later(1650, () => { Sound.bloom(); to({ fc: met ? 1.18 : 0.8 }, 700, ease.spring); }); // the two have met: there's always a flower for that, and a bigger one when it was right at once
  Sound.free(); stage.classList.add('out'); now.low = lowest(); if (parts.way && now.face < 1) now.trip = 0;
  to({ picture: 1 }, 1900); to({ tug: 0 }, 900); to({ up: 1 }, 1000, ease.spring); later(120, () => pulse('hang', 2800)); if (rooted().face) later(290, () => Sound.cry()); later(250, () => to({ row: 1 }, 950, ease.even));
  Air.burst('soil', size.W / 2, size.before.ground, 46, [tint().earth, tint().stone, word.keyShade], size.tap.w); const turned = now.face < 1; if (turned) later(260, () => { Sound.turn(); to({ face: 1 }, 560, ease.both); });
  later(620, () => to({ sap: 1 }, 800, ease.both)); later(730, () => Sound.home());
  await wait(1050); if (mine !== run) return;
  to({ grip: 0 }, 200).then(() => { if (mine === run) to({ glove: 0 }, 700, ease.both); });
  label('ka', word.a.knot); label('kb', word.b.knot); parts.scene.live?.();
  await wait(300); if (mine !== run) return; const steps = parts.way?.stages.length - 1;
  if (!turned && steps && Light.on && !still) { rewind(); await wait(700 + 330 * steps); }
  else if (turned && steps && Light.on && !still) { const done = melt(620); await Promise.race([done, wait(620 + (steps - 1) * 1670 + 640)]); } // what it means comes while the last letters fall into place
  else if (turned && parts.form && !still) { await wait(700); if (mine !== run) return; await to({ face: 0.52 }, 150, ease.even); if (mine !== run) return; Sound.turn(); parts.form = null; turn(true); draw(); to({ face: 1 }, 200); }
  if (mine === run) then();
}
/** The end of a round: what was found, the line on the root goes on down to what came before, and the rest of the family comes out. `quick`: somebody comes back to it. */
async function ending(step, quick = false) {
  family(quick); if (quick) mark(2); else later(1500, () => { mark(2); Pulse.send(() => { const [y, k, mid, ky] = parts.tap.at; const { w, h } = size.tap; return [[[[mid - w * k * 0.03, y + h * ky * 0.2], [mid - w * k * 0.05, y + h * ky * 0.5], [mid - w * k * 0.02, y + h * ky * 0.7], [mid + w * k * rooted().tip[0], y + h * ky * rooted().tip[1]]], 0, 1]]; }, 900, { wide: 1.5 }); later(260, () => to({ old: 1 }, 1500, ease.even)); });
  later(quick ? 6000 : 11000, () => news());
  await hub(`<p class="head">${step.head}</p><p>${bold(step.found)}${link(word.b.parts.join(''))}</p>`);
}
/** Now and then a packet of light runs out to one of the relatives, as long as nobody does anything. */
function news(i = 0) {
  const list = kinButtons(); const way = size.twigs?.[i % Math.max(1, list.length)]?.[0]; const calm = stage.classList.contains('kin') && !stage.classList.contains('reading') && !Tree.on && !Atlas.on && !clan && !talk.dataset.busy && !document.hidden;
  if (calm && way && !list[i % list.length].classList.contains('on')) { const b = list[i % list.length]; Pulse.send(() => [[size.twigs[i % list.length]?.[0], 0, 1]], 900, { wide: 0.8, then: () => { b.since = performance.now(); awake(850); } }); if (b.spot) hand.look(b.spot[0], b.spot[1]); } if (i < 5) later(8000, () => news(calm ? i + 1 : i));
}

// ---- After the round: the family, on to the next words, and the extras ----
/** The other words that grew from the root come out by themselves, one after the other, and each of them can be pressed. A month later there's a new one among them. */
const kinOf = () => (returned ? [word.gift, ...word.kin].slice(0, size.wide ? 5 : 4) : word.kin);
const plant = (list) => { $('kin').innerHTML = list.map(() => '<button hidden></button>').join(''); kinButtons().forEach((b, i) => { b.hidden = false; b.textContent = list[i].word; b.style.visibility = 'hidden'; cut(b, 61 + i * 5, 4); }); fitKin(); };
function sprout(i) { Sound.sprout(i); to({ [`k${i}`]: 1 }, 760, ease.both); }
function family(quick = false) {
  const list = kinOf(); stage.classList.add('kin'); if (!list.length) return; plant(list); to({ k0: 0, k1: 0, k2: 0, k3: 0, k4: 0 }, 1); list.forEach((k, i) => { learn(k.word); later(quick ? 120 + i * 90 : 1000 + i * 380, () => sprout(i)); });
  kinButtons().forEach((b, i) => { b.onclick = () => { if (talk.dataset.busy || b.classList.contains('on')) return; Sound.wake(); Sound.press(); shut(); choose(i); pulse('pop', 420); Pulse.send(() => [[size.twigs[i]?.[0], 0, 1]], 460); hub(tellKin(list[i])); }; });
}
function choose(i) { kinButtons().forEach((b, j) => b.classList.toggle('on', i === j)); awake(300); }
/** The line that a word came down, from the shared root on, without the word itself: that's the heading already. */
const lineOf = (name) => BOOK[lang][name].path.filter(([, , , when = 0]) => past >= when).slice(0, -1).map(([where, form, means]) => `<span><small>${where}</small><b dir="auto">${spelled(form)}</b>${means ? ` ${means}` : ''}</span>`).join('');
const tellKin = (k) => { learn(k.word); return `<p class="head">${k.word}</p><p class="line">${lineOf(k.word)}</p><p>${bold(k.text)}${link(k.word)}</p>`; };
/** What there is to do: the way on, and one or two extras. Those that haven't been looked at come first. */
function doors() {
  const all = ['whole', word.say.tree]; if (returned) return row(['on', onward()], all); const { seen: done } = log_(); const extras = [all, ...(PAIRS[lang][word.name].deep && !clan ? [['deeper', word.say.deeper]] : []), ['friend', word.say.friend]].filter(([id]) => !done.includes(id));
  return row(['on', onward()], ...(extras.includes(all) ? extras : [...extras, all]).slice(0, 2));
}
const onward = () => (nextOf() ? word.say.next : !returned && allDone() && log.shown ? word.say.seeDay : word.say.finish);
/** Says something after the round, with what there is to do next. */
let said = '';
async function hub(words) {
  said = words; if (!await say(words, doors())) return false; const deep = PAIRS[lang][word.name].deep; const b = talk.querySelector('#deeper'); if (b) { b.style.setProperty('--own', deep.key); b.style.setProperty('--own-ink', deep.keyInk); b.own = deep.key; written++; }
  press('#on', () => (nextOf() ? walk(nextOf()) : evening())); press('#deeper', deeper); press('#whole', whole); press('#friend', () => { visit('friend'); climb(friend); }); return true;
}
const deeper = () => { visit('deeper'); dive(); }; const whole = () => { visit('whole'); climb(() => { if (!kinButtons().length) family(true); /* they stayed away while one was further down */ for (const m of moves) delete m.goal.old; now.old = 1; draw(); Tree.show(); }); };
const visit = (id) => { if (returned) return; const { seen: list } = log_(); if (!list.includes(id)) list.push(id); save(); };

// ---- Somebody else, and a month later ----
/** For somebody else: the hidden word turns its back again, and nothing gives the answer away. */
async function friend() {
  const mine = run; hush(); await wait(240); if (mine !== run) return;
  const secret = (hide) => {
    stage.classList.toggle('kin', !hide); if (hide) to({ k0: 0, k1: 0, k2: 0, k3: 0, k4: 0, old: 0 }, 300); for (const id of ['ka', 'kb']) $(id).classList.toggle('there', !hide); mark(hide ? 1 : 2); to({ face: hide ? 0 : 1 }, 560, ease.both); to({ sap: hide ? 0 : 1 }, 700, ease.both); Sound.turn(); if (!hide) { Sound.home(); family(true); to({ old: 1 }, 900, ease.even); }
  };
  secret(true); if (!await say(`<p>${word.say.quizLead}</p><p class="lead">${bold(word.quiz.ask)}</p>`, row(['show', word.say.answer]))) return;
  press('#show', async () => { hush(); await wait(240); if (mine !== run) return; secret(false); hub(`<p class="head">${word.quiz.head}</p><p>${bold(word.quiz.text)}</p>`); });
}
/** When the pair returns: who has met it answers from memory, and the family has grown by one word. */
function remember(typed = true) {
  clean = typed; const step = word.steps[2]; const right = step.right.hidden;
  const check = (x) => { if (oneOf(x, [right, ...step.also])) return ''; const near = step.soft?.find(([list]) => oneOf(x, list)); return near ? { soft: near[1] } : Object.entries(step.no).find(([y]) => same(x, y))?.[1] ?? word.say.miss; };
  answer(`<p class="lead">${word.say.old}</p><p id="line"></p>`, {
    ask: clue(bold(word.quiz.ask), false), choices: typed ? null : step.choices.hidden, right, check, help: word.say.forgot, onHelp: () => remember(false),
    onTry: async (good) => { const mine = run; await pull(); if (mine === run && !good) slip(); },
    onRight: (from) => meet(() => { family(); later(1500, () => { mark(2); to({ old: 1 }, 1500, ease.even); }); choose(0); hub(`<p class="head">${typed && clean ? word.say.back : word.say.anyway}</p><p>${bold(word.gift.text)}${link(word.gift.word)}</p>`); }, [right, from]),
  }).then(() => later(900, soon));
}

// ---- Settings ----
$('cog').setAttribute('d', (() => { let d = ''; for (let i = 0; i < 8; i++) for (const [turn, far] of [[-0.24, 10], [-0.15, 14], [0.15, 14], [0.24, 10]]) { const a = (i * Math.PI) / 4 + turn; d += `${d ? 'L' : 'M'}${(Math.sin(a) * far).toFixed(1)} ${(-Math.cos(a) * far).toFixed(1)}`; } return `${d}ZM0 -4.6A4.6 4.6 0 1 0 0.01 -4.6Z`; })());
function settings() {
  const n = word.names; const box = $('settings');
  box.innerHTML = `<h2>${n.settings}</h2><div class="modes">${Object.entries(n.modes).map(([k, [name, what]]) => `<button data-mode="${k}" aria-pressed="${k === mode}"><b>${name}</b>${what}</button>`).join('')}</div>
    <label>${n.sound}<input type="range" min="0" max="100" step="5" value="${Sound.volume}"></label><button class="plain" id="dark">${n.colours}<span>${n.dark[+dark]}</span></button>${scene === 'title' || direct ? '' : `<button class="plain" id="home">${n.home}</button>`}<button id="done">${n.done}</button>`;
  box.querySelectorAll('[data-mode]').forEach((b) => { cut(b, 41, 4); b.onclick = () => { Sound.press(); if (b.dataset.mode !== mode) { mode = b.dataset.mode; keep('mode', mode); returned = false; box.querySelectorAll('[data-mode]').forEach((x) => x.setAttribute('aria-pressed', x === b)); if (scene === 'round') start(); } }; });
  box.querySelector('input').oninput = (e) => { Sound.volume = Number(e.target.value); Sound.wake(); keep('volume', Sound.volume); }; box.querySelector('input').onchange = () => Sound.sprout(1);
  $('dark').onclick = () => { dark = !dark; $('dark').querySelector('span').textContent = n.dark[+dark]; paint(); drawPicture(); repaint(); draw(); }; if ($('home')) $('home').onclick = () => { Sound.press(); box.close(); title(); };
  cut($('done'), 23); $('done').onclick = () => box.close(); box.onclick = (e) => { if (e.target === box) box.close(); };
  if (!box.open) box.showModal();
}

/** A flower of cut paper: petals, a ring and a heart. */
const blossom = (petal, ring, heart) => { const round = (r, n, off, wide) => Array.from({ length: n }, (_, i) => { const a = (i * Math.PI * 2) / n + off; const p = (k, by) => `${(Math.cos(a + by) * r * k).toFixed(1)} ${(Math.sin(a + by) * r * k).toFixed(1)}`; return `${i ? 'L' : 'M'}${p(0.5, -Math.PI / n)}L${p(0.93, -wide)}L${p(1, wide * 0.2)}L${p(0.9, wide)}`; }).join('') + 'Z'; return `<svg viewBox="-24 -24 48 48" aria-hidden="true"><path fill="${petal}" d="${round(23, 6, 0.2, 0.36)}"/><path fill="${ring}" d="${round(11, 6, 0.6, 0.4)}"/><path fill="${heart}" d="${round(5.5, 5, 0, 0.5)}"/></svg>`; };
/** Everything from before stops, and nothing of it is left to be seen. */
function clear() {
  run++; for (const m of moves) m.goal = {}; clan?.remove(); clan = null; for (const x of herd) x.remove(); herd = []; only = null; Dig.stop(); Title.remove(); Pulse.stop(); Life.stop(); Tree.close(true);
  talk.replaceChildren(); // the old answers belong to another word
  talk.style.bottom = ''; shut(true); Air.clear(); known = []; past = 0; bad++; held = ''; clean = true; guessed = []; garden = []; $('garden').replaceChildren(); $('beds').replaceChildren(); stage.querySelectorAll('.fly').forEach((e) => e.remove()); size.fly = null; delete talk.dataset.busy;
  stage.classList.remove('out', 'kin', 'crowd', 'snowed', 'swept', 'dusk', 'night', 'snowy'); $('root').classList.remove('away'); $('kin').replaceChildren(); for (const id of ['ka', 'kb']) $(id).classList.remove('there'); for (const id of ['a', 'b', 'root']) $(id).style.visibility = '';
  build(); parts.ill = null; parts.garden.replaceChildren();
}
/** The two signs, the flowers and what's in the corners, for the pair in `word`. */
function dress() {
  document.documentElement.lang = lang; document.documentElement.dir = word.dir; document.title = word.title; parts.way = parts.form = null; parts.seen = null; parts.old = undefined; parts.formed = 0;
  $('a').innerHTML = spell(word.a.parts); $('probe').innerHTML = spell(word.b.parts); turn(now.face >= 0.5); cut($('a'), 11, 7); cut($('b'), 16, 7); for (const id of ['fa', 'fb', 'fc']) $(id).innerHTML = blossom(...word.flower);
  $('lang').textContent = word.names.lang; $('lang').lang = lang === 'en' ? 'he' : 'en'; $('gear').setAttribute('aria-label', word.names.settings);
}
/** The numbers of a round in which `at` questions have been answered. */
const stand = (at, entry) => ({ ...START, face: who() === 'shown' ? 1 : 0, near: at, a: at > 0 ? 1 : 0, b: at > 1 ? 1 : 0, season: at, gaze: at, two: Math.min(at, 2), fa: entry.flowers[0] ? 1 : 0, fb: entry.flowers[1] ? 1 : 0, ...(at > 2 ? { up: 1, row: 1, face: 1, sap: 1, picture: 1, old: 1, fc: entry.flowers[2] ? 1.18 : 0.8 } : {}) });
/** What has been said and found by then. */
function recall(at, entry) {
  past = at; guessed = entry.wrong.slice(0, at).flat().filter(Boolean); mark(at > 2 ? 2 : at > 0 ? 1 : 0); if (at) learn(word.a.parts.join('')); if (at > 2) { learn(word.b.parts.join('')); stage.classList.add('out'); } snowy(Math.min(at, 3));
}
/** Starts a round. `at`: how many questions have been answered already. 3 is when both words have met. */
function start(name = word.name, at = 0) {
  clear(); scene = 'round'; dawn = null; word = pairOf(lang, name); if (!at && !returned) forget(name); const entry = log_(); if (returned) at = 2;
  Object.assign(now, stand(at, returned ? { flowers: [], wrong: [] } : entry)); if (at > 2) now.grow = 1; dress(); if (returned) { snowy(2); mark(1); /* the root is known, and only the other word is asked for */ } else recall(at, entry); paint(); measure(); if (at && at < 3 && !returned) settleDown(true);
  const first = tint().year[Math.round(now.season)].well; Sound.grow(); Air.flow(first, 3200, (first === 'rain' ? 30 : first === 'flies' ? 3 : 12) * (size.wide ? 1 : 0.6), wayOf());
  if (at === 2 && !returned) later(900, () => label('kb', noteOf(word.steps[1].key, true)));
  if (returned) remember(); else if (at > 2) { label('ka', word.a.knot); label('kb', word.b.knot); parts.scene.live?.(); ending(word.steps[2], true); } else question(at, { back: !!at });
  if (at < 3) to({ grow: 1 }, 1300, ease.even);
}
