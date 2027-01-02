// "The whole family". The root goes back into the ground, and there everything grows from it that ever came out of it, with all the words in between. It's the last layer: only who asks for it gets to see it.
// Deeper is older: at the foot of every branch stand the oldest forms, and at its top the words of today. From each of those one thread of light runs down to the root, so a branch is as thick as the number of words on it.
// trees.js has the words. On a computer the branches stand at both sides of the root. On a phone the root lies at the bottom, they all grow from one edge, and the picture can be pulled up and down.
const Tree = (() => {
  const host = $('tree'); const grove = $('grove');
  let open = false; let g = null; let trees = [[], []]; let list = []; let threads = []; let packets = []; let chosen = null;
  let beet = null; // where the root lies here: its top middle, how large it is, and what's written on it
  let hung = null; // and where it was in the picture before
  let view = { top: 0, low: 0, high: 0, desk: 0 }; let scroll = 0; let most = 0; let ride = null; let drag = null; let fling = 0; let pulls = null;
  let blooms = []; /* the flowers of the round: they close while one is down here */ let long = 1; let heard = 0; let seen = -1; let was = '';

  // ---- The words ----
  const today = () => (lang === 'he' ? 'עברית' : 'English'); const own_ = () => pairOf(lang, word.name); const pair = () => [own_().a, own_().b].map((x) => x.parts.join(''));
  /** Lines of text turn into words that stand on each other. */
  function parse(text) {
    const top = { kids: [] }; const path = [top]; const all = []; const node = (form, own, tongue, means, more, late) => ({ form, own, tongue, means, text: more, late, kids: [] });
    for (const line of text.split('\n')) {
      const rest = line.trim(); if (!rest || '?!-'.includes(rest[0])) continue;
      if (rest[0] === '+') { const [from, tongue, more] = rest.slice(1).split(' | ').map((x) => x.trim()); const n = all.find((x) => x.form === from || x.own === from); n?.kids.push(...more.split(', ').map((form) => node(form, '', tongue, '', '', false))); continue; }
      const depth = line.match(/^ */)[0].length / 2; const [forms, tongue, means = '', more = ''] = rest.replace(/^[~>]\s*/, '').split(' | '); const [form, says] = forms.split(' = '); const other = says && !/[a-zà-ž\u05d0-\u05ea]/i.test(form); // it's written in a script of its own
      const n = node(other ? says.split(', ')[0] : form, other ? form : '', tongue, means, more, rest[0] === '>'); all.push(n); path[depth].kids.push(n); path[depth + 1] = n; path.length = depth + 2;
    }
    return top.kids;
  }
  /** What words.js tells about a word already. */
  function told__(form) {
    const own = own_(); const [a, b] = pair(); if (form === a) return own.steps[0].found; if (form === b) return own.steps[2].found; if (form === own.gift.word) return own.gift.text;
    return form === own.deep?.b.parts.join('') ? own.deep.steps[0].found : own.kin.find((k) => k.word === form)?.text ?? '';
  }
  /** All the words that may be seen now. The word that comes only when the pair returns isn't among them, and neither is what grew from the older root, as long as that hasn't been dug out. */
  function gather() {
    const own = own_(); const { root, before = '' } = TREES[lang][word.name]; const dug = log_().deep !== undefined; const kin = own.kin.map((k) => k.word); const two = pair(); list = [];
    const keep_ = (kids, older, from) => kids.filter((n) => (n.form !== own.gift.word || returned) && (!n.late || dug)).map((n) => {
      const here = n.tongue === today(); Object.assign(n, { older, from, star: n.form[0] === '*', leaf: here || !n.kids.length, far: !here, side: here ? two.indexOf(n.form) : -1 }); n.met = n.leaf && (n.side >= 0 || kin.includes(n.form)); if (n.leaf) n.text = told__(n.form) || n.text; list.push(n); n.kids = keep_(n.kids, older, n); return n;
    });
    trees = [keep_(parse(root), false, null), dug ? keep_(parse(before), true, null) : []];
  }
  const found = () => (log_().tree ??= []); const hides = (n) => mode === 'advanced' && n.leaf && !n.far && !n.met && !known.includes(n.form) && !found().includes(n.form);
  const keys_ = (n) => (n.older ? own_().deep : word);
  function button(n, i) {
    const c = tint(); const { key, keyShade } = keys_(n); const e = (n.e = document.createElement('button')); e.type = 'button'; n.blank = hides(n); const pale_ = n.far && !n.met;
    if (n.side >= 0) { e.innerHTML = spell(own_()[n.side ? 'b' : 'a'].parts); n.fill = n.side ? c.b : c.a; }
    else if (n.blank) e.innerHTML = `<s>${n.form}</s><em>?</em>`; // as wide as what will stand there
    else if (n.leaf) { e.innerHTML = pale_ ? `<b dir="auto">${n.form}</b><small>${n.tongue}</small>` : n.form; n.fill = n.met || known.includes(n.form) || found().includes(n.form) ? key : pale_ ? '#fff3d9' : mix(key, keyShade, n.text ? 0.25 : 0.8); }
    else { e.innerHTML = `<b dir="auto">${n.star ? '' : spelled(n.form)}</b><small>${n.tongue}${n.own ? ` <bdi>${n.own}</bdi>` : ''}</small><small>${n.means}</small>`; n.fill = mix(c.stone, '#000000', 0.08); }
    if (n.blank) n.fill = mix(keyShade, c.stone, 0.5); e.className = `node${n.leaf ? '' : ' old'}${n.side >= 0 ? ' pair' : ''}${n.blank ? ' blank' : ''}`; e.style.background = n.fill; if (n.blank) e.setAttribute('aria-label', '?'); grove.append(e); cut(e, 91 + i * 7, n.leaf ? 4 : 3); e.onclick = () => { if (!drag?.far) press_(n); };
  }
  /** Forms that were never written down are made of dots, here too. */
  function stars(font) { for (const n of list) if (n.star) { const c = Dots(n.form, font * 0.94, '#fbe6d2'); for (const k of ['width', 'height']) c.style[k] = `${parseFloat(c.style[k]) / font}em`; c.style.setProperty('--air', `${parseFloat(c.style.getPropertyValue('--air')) / font}em`); n.e.querySelector('b').replaceChildren(c); n.dots = c; n.gathered = 1; } }

  // ---- Where everything goes ----
  const GAP = {}; // in pixels: between threads (q), between a word and what grew from it (up), between words side by side (by), between branches (off), and how wide the turns are
  const gaps = (q, [thread, up, by, off, row_, hook, turn_]) => Object.assign(GAP, { q: thread * q, up: up * q, by: by * q, off: off * q, row: row_ * q, hook: hook * q, turn: turn_ * q });
  const shift = (way, dx, dy) => way.map(([x, y, a, b, n]) => [x + dx, y + dy, a, b, n]);
  /** A word with all that grew from it. x runs from the left edge of the whole, and y upwards from its foot. `ways`: for each word of today the points that its thread goes through, each with a direction, and with the word that stands there. */
  function lay(n) {
    const { w, h } = n; if (!n.kids.length) return { w, h, x: w / 2, boxes: [[0, 0, w, h]], list: [{ n, x: w / 2, y: 0 }], ways: [{ n, way: [[w / 2, 0, 0, 1, n], [w / 2, h * 0.5, 0, 1]] }] };
    const leaves = n.kids.filter((k) => !k.kids.length); const pieces = leaves.length > 2 ? [...n.kids.filter((k) => k.kids.length).map(lay), stalk(leaves)] : n.kids.map(lay);
    const { w: wide, boxes } = pack(pieces, GAP.by); const feet = pieces.map((p) => p.dx + p.x); const mid_ = (feet[0] + feet.at(-1)) / 2; const left = Math.max(0, w / 2 - mid_); const mid = mid_ + left; const high = h + GAP.up;
    const many = pieces.reduce((sum, p) => sum + p.ways.length, n.leaf ? 1 : 0); const ways = []; const next = () => mid + (ways.length - (many - 1) / 2) * GAP.q; const mine = n.leaf ? many >> 1 : -1; const self = () => { const at_ = next(); ways.push({ n, way: [[at_, 0, 0, 1, n], [at_, h * 0.5, 0, 1]] }); };
    for (const p of pieces) for (const { n: end, way } of p.ways) { if (ways.length === mine) self(); const at_ = next(); ways.push({ n: end, way: [[at_, 0, 0, 1, n], [at_, h, 0, 1], ...shift(way, p.dx + left, high)] }); } if (ways.length === mine) self();
    return { w: Math.max(wide + left, mid + w / 2), h: high + Math.max(...pieces.map((p) => p.h)), x: mid, boxes: [[mid - w / 2, 0, mid + w / 2, h], [feet[0] + left, h, feet.at(-1) + left, high], ...boxes.map(([a, b, c, d]) => [a + left, b + high, c + left, d + high])], list: [{ n, x: mid, y: 0 }, ...pieces.flatMap((p) => p.list.map((o) => ({ ...o, x: o.x + p.dx + left, y: o.y + high })))], ways };
  }
  /** Puts pieces beside each other, each as near to the ones before it as their outlines allow: a word may stand under the branches of another. */
  function pack(pieces, gap) {
    const all = []; for (const p of pieces) { let x = all.length ? -Infinity : 0; for (const a of all) for (const b of p.boxes) if (a[1] < b[3] + GAP.by && b[1] < a[3] + GAP.by) x = Math.max(x, a[2] + gap - b[0]); p.dx = x; all.push(...p.boxes.map(([a, b, c, d]) => [a + x, b, c + x, d])); }
    const left = Math.min(...all.map((b) => b[0])); for (const p of pieces) p.dx -= left; return { w: Math.max(...all.map((b) => b[2])) - left, boxes: all.map(([a, b, c, d]) => [a - left, b, c - left, d]) };
  }
  /** Three words or more that grew from the same one stand like leaves at both sides of a stalk, the widest ones at its foot. */
  function stalk(leaves) {
    const sorted = [...leaves].sort((a, b) => b.w - a.w); const top = sorted.length % 2 ? sorted.pop() : null; const rows = []; for (let i = 0; i < sorted.length; i += 2) rows.push(wayOf() < 0 ? [sorted[i + 1], sorted[i]] : [sorted[i], sorted[i + 1]]);
    const half = ((leaves.length - 1) * GAP.q) / 2 + GAP.hook; const [l, r] = [0, 1].map((k) => Math.max(0, ...rows.map((q) => q[k].w))); const x = Math.max(l + half, top ? top.w / 2 : 0); const out = []; const [left, right] = [[], []]; let y = 0;
    rows.forEach((two, k) => { const h = Math.max(two[0].h, two[1].h); const c = y + h / 2; for (const s of [-1, 1]) { const n = two[s < 0 ? 0 : 1]; const o = x + s * (half - GAP.hook - k * GAP.q); out.push({ n, x: x + s * (half + n.w / 2), y: c - n.h / 2 }); (s < 0 ? left : right).push({ n, way: [[o, 0, 0, 1], [o, Math.max(1, c - GAP.hook), 0, 1], [x + s * (half + 7), c, s, 0, n]] }); } y += h + GAP.row; });
    if (top) { y += GAP.row * 0.5; out.push({ n: top, x, y }); left.push({ n: top, way: [[x, 0, 0, 1], [x, y, 0, 1, top], [x, y + top.h * 0.5, 0, 1]] }); y += top.h + GAP.row; }
    return { w: Math.max(x + half + r, top ? x + top.w / 2 : 0), h: y - GAP.row, x, boxes: [[x - half, 0, x + half, y - GAP.row], ...out.map((o) => [o.x - o.n.w / 2, o.y, o.x + o.n.w / 2, o.y + o.n.h])], list: out, ways: [...left, ...right.reverse()] };
  }
  const old_ = (block) => (block.list[0].n.older ? 1 : 0); const ancient = (shelf) => (shelf.blocks.every(old_) ? 1 : 0);
  const both_ = (block) => (block.list.some((o) => o.n.side >= 0) ? 1 : 0);
  /** Branches beside each other on shelves. The two words of the round come first, one at each side, then the tallest ones, and each goes where there's the most room. */
  function shelve(kids, room, sides) {
    const blocks = kids.map(lay).sort((a, b) => both_(b) - both_(a) || b.h - a.h); const shelves = []; const sums = sides.map(() => 0); const wide = (list_) => Math.max(pack(list_, GAP.off).w, pack([...list_].reverse(), GAP.off).w); const with_ = (s, b) => [...s.blocks, b].sort((p, q) => old_(p) - old_(q)); // at the left side they stand the other way around
    for (const b of blocks) { let best = null; if (shelves.length >= sides.length) for (const s of shelves) if ((!best || s.w < best.w) && wide(with_(s, b)) <= room) best = s; if (!best) { const k = sums.indexOf(Math.min(...sums)); best = { side: sides[k], blocks: [], h: 0, many: 0 }; shelves.push(best); } sums[sides.indexOf(best.side)] += Math.max(0, b.h - best.h); best.h = Math.max(best.h, b.h); best.blocks = with_(best, b); best.w = wide(best.blocks); best.many += b.ways.length; }
    for (const s of shelves) s.deep = GAP.turn + (s.many - 1) * GAP.q; return shelves;
  }
  const has = (shelf, side) => shelf.blocks.some((b) => b.list.some((o) => o.n.side === side));
  /** Puts a shelf down: the feet of its branches stand at `y`, and below that lie the threads that lead to them. x0 is its near end. The threads come back from the top one to the lowest. */
  function put_(shelf, x0, y) {
    const s = shelf.side; const lines = []; shelf.y = y; const blocks = s > 0 ? shelf.blocks : [...shelf.blocks].reverse(); const { w } = pack(blocks, GAP.off);
    for (const b of shelf.blocks) {
      const x = (s > 0 ? x0 : x0 - w) + b.dx; for (const o of b.list) Object.assign(o.n, { x: x + o.x, y: y - o.y - o.n.h / 2 });
      for (const { n, way } of s > 0 ? b.ways : [...b.ways].reverse()) { const r = GAP.turn + lines.length * GAP.q; const foot = x + way[0][0]; lines.push({ n, shelf, line: y + r, way: [[x0, y + r, s, 0, 'shelf'], [foot - s * r, y + r, s, 0], ...way.map(([a, b_, c, d, e]) => [x + a, y - b_, c, -d, e])] }); }
    }
    return lines;
  }
  const sized = (font) => grove.style.setProperty('--grove', `${font.toFixed(2)}px`); const fine = (font) => Math.max(13, Math.min(21, font * 0.5)); // the small print, as in style.css
  /** The largest letters with which everything finds room. Measuring is what takes long on a phone, so the words are only looked at twice: once to work out how large they'd be in any size of the letters, and once in the one that fits. */
  function fitting(sizes, fits) {
    const F = 30; sized(F); for (const n of list) { const [w, h] = [n.e.offsetWidth, n.e.offsetHeight]; const rows = n.e.querySelector('small') ? [...n.e.children].map((x) => [x.offsetWidth, x.offsetHeight, x.tagName === 'SMALL']) : [[w, h]]; n.look = { rows, px: w - Math.max(...rows.map((r) => r[0])), py: h - rows.reduce((sum, r) => sum + r[1], 0) }; }
    let font; for (font of sizes) { const k = font / F; const s = fine(font) / fine(F); for (const n of list) { const { rows, px, py } = n.look; n.w = px * k; n.h = py * k; let most_ = 0; for (const [w, h, small] of rows) { most_ = Math.max(most_, w * (small ? s : k)); n.h += h * (small ? s : k); } n.w += most_; } if (fits(font)) break; }
    sized(font); for (const n of list) { n.w = n.e.offsetWidth; n.h = n.e.offsetHeight; } fits(font); return font;
  }
  /** How high the strip of sky at the top is, and where the sheet with what's said begins. */
  const strip_ = () => (size.side ? Math.max(40, size.H * 0.055) : 50); const panel = () => size.H - now.tall - (size.side ? 46 : 34);
  function arrange() {
    const { W, H, side, wide, tap } = size; const [root, before] = trees; const s0 = wayOf(); const [, k, , ky] = hung; const lines = []; let font; view.top = strip_(); view.low = side ? H - Math.max(158, H * 0.19) : panel(); const room_ = view.low - view.top;
    if (side) {
      const bh = Math.min(room_ * 0.74, tap.h * 1.06); const f = bh / (tap.h * 1.05 * ky); const half = tap.w * k * f * 0.5; const out = Math.max(64, Math.min(110, W * 0.055)) + half * (rooted().reach * 2 - 1) * 0.6; const room = W / 2 - half - out - 40; let shelves; let high; const inner = (s) => shelves.filter((x) => x.side === s);
      font = fitting([46, 43, 40, 37.5, 35, 32.5, 30, 28, 26, 24, 22.4], (size_) => {
        gaps(size_ / 30, [3.5, 21, 16, 30, 14, 13, 19]); shelves = shelve([...root, ...before], room, [-s0, s0]).sort((p, q) => ancient(p) - ancient(q));
        high = Math.max(...[-1, 1].map((s) => inner(s).reduce((sum, x) => sum + x.h + x.deep, 0) + Math.max(0, inner(s).length - 1) * GAP.up)); return high <= room_ - 26 && Math.max(...shelves.map((x) => x.w)) <= room;
      });
      const at_ = (i) => shelves.find((x) => has(x, i))?.side; if ((at_(0) === s0 && at_(1) !== s0) || (at_(1) === -s0 && at_(0) !== -s0)) for (const x of shelves) x.side = -x.side; // the two words stay on the side where they've always stood
      view.high = Math.max(room_, high + 26); beet = { ...beet, x: W / 2, y: (room_ - bh) / 2, kx: k * f, ky: ky * f, h: bh };
      for (const s of [-1, 1]) {
        const mine = inner(s); const sum = mine.reduce((a, x) => a + x.h + x.deep, 0); const free = mine.length > 1 ? Math.min(90 * (font / 30), (view.high - 26 - sum) / mine.length) : 0; let y = (view.high - sum - free * (mine.length - 1)) / 2;
        for (const shelf of mine) {
          y += shelf.h; const own = put_(shelf, W / 2 + s * (half + out), y);
          own.forEach((l, i) => { const from = Math.min(beet.y + bh * 0.78, Math.max(beet.y + bh * 0.14, l.n.older ? beet.y + bh * 0.7 : Math.min(l.line, beet.y + bh * 0.52))) + (i - (own.length - 1) / 2) * GAP.q * 0.9; const u = (from - beet.y) / bh; l.way.unshift([W / 2 + s * Math.max(4, 2 * half * Math.abs(girth(u)[s > 0 ? 1 : 0]) - 24), from, s, 0]); /* out of its edge: plate.js */ }); lines.push(...own); y += shelf.deep + free;
        }
      }
    } else {
      const f = wide ? 0.84 : 1; const [bw, bh, edge] = [tap.w * k * f * Math.max(1, rooted().reach * 2), tap.h * ky * f * 1.05, wide ? 22 : 9]; const beside = W - bw - edge - (wide ? 90 : 34); const many = list.filter((n) => n.leaf && !n.older).length; let shelves; let low; const usual = wide ? 34 : W < 350 ? 23 : 26; const free = wide ? 40 : 22;
      const fits = (whole) => (size_) => {
        gaps(size_ / 26, [2.3, 18, 9, 15, 8, 10, 12]); const room = W - edge * 2 - many * GAP.q - GAP.turn - 4; const near_ = before.filter((k_) => lay(k_).w <= beside); shelves = shelve([...root, ...before.filter((k_) => !near_.includes(k_))], room, [s0]); low = near_.length ? shelve(near_, beside, [s0]) : [];
        const tall = [...shelves, ...low].reduce((sum, x) => sum + x.h + x.deep + free, low.length ? 60 : bh + 40); return Math.max(...shelves.map((x) => x.w)) <= room && ((!whole && size_ <= usual) || tall < room_ - 10);
      };
      const sizes = [1.35, 1.2, 1.1, 1, 0.94, 0.88, 0.82, 0.76].map((x) => x * usual); if (wide) { const whole = fits(true); font = fitting(sizes, whole); if (!whole(font)) font = 0; } font ||= fitting(sizes, fits(false)); // on a tablet rather a little smaller than cut off at the bottom
      // From the bottom up: what grew from the older root, beside the root. Then the two words, and then all the others.
      const wall = s0 > 0 ? edge : W - edge; const mid = wall + s0 * (bw / 2 + 4); let y = -12; beet = { ...beet, x: mid, y: -bh - 12, kx: k * f, ky: ky * f, h: bh }; const first = (x) => ancient(x) * 4 + has(x, 1) * 2 + has(x, 0); shelves.sort((p, q) => first(q) - first(p));
      for (const shelf of low) { y -= shelf.deep; const own = put_(shelf, mid + s0 * (bw / 2 + 14), y); own.forEach((l, i) => l.way.unshift([mid + s0 * bw * 0.05, Math.min(-bh * 0.14, Math.max(-bh * 0.4, l.line)) + (i - own.length / 2) * GAP.q * 0.8, s0, 0])); lines.push(...own); y -= shelf.h + free; }
      const total = shelves.reduce((sum, x) => sum + x.many, 0); const x0 = wall + s0 * ((total - 1) * GAP.q + GAP.turn + 4); const lead = beet.y - (wide ? 60 : 26); y = Math.min(y, lead - Math.abs(x0 - wall) * 0.6); let gone = 0;
      for (const shelf of shelves) {
        y -= shelf.deep; const own = put_(shelf, x0, y); // the lowest thread leaves the trunk first, from its outer side
        for (const l of [...own].reverse()) { const x = wall + s0 * (total - 1 - gone) * GAP.q; const r = Math.abs(x0 - x); const turn_ = l.line + r; l.way.unshift([mid + s0 * ((total - 1) / 2 - gone) * GAP.q * 0.6, beet.y + 14, 0, -1], ...(turn_ < lead - 30 ? [[x, lead - 20, 0, -1]] : []), [x, Math.min(turn_, lead), 0, -1]); gone++; }
        lines.push(...own); y -= shelf.h + free;
      }
      const top = y + free - Math.max(22, (room_ + y + free) / 2); view.high = Math.max(room_, -top); for (const n of list) n.y -= top; for (const l of lines) { l.way = shift(l.way, 0, -top); l.line -= top; } for (const s of [...shelves, ...low]) s.y -= top; beet.y -= top;
    }
    stars(font); g.threads.replaceChildren(); const c = tint(); if (side) stage.style.setProperty('--desk', `${H - view.low - 8}px`); threads = lines.map((l, i) => { const e = make('path', g.threads, { d: '' }); const color = l.n.side >= 0 ? (l.n.side ? c.bRoot : c.aRoot) : mix(keys_(l.n).key, [keys_(l.n).keyShade, '#fff0b8', l.n.older ? '#ffffff' : '#ffb35c'][i % 3], l.n.older && i % 3 === 2 ? 0.25 : 0.45); put(e, 'fill', color); return { ...l, ...trace(l.way), e, color, glow: 0.4, goal: 0.4, grown: -1 }; }); reach_(); times_(); rocks(); was = '';
  }
  /** How far the picture can be pulled. On a phone that changes with what's said below it. */
  function reach_() { const low = most > 0 && scroll >= most - 1; if (!size.side) view.low = panel(); most = Math.max(0, view.high - (view.low - view.top)); if (most < 8) most = 0; if (low || scroll > most) scroll = most; g.air.paper = sheet(most ? 68 : 30, 0.02); g.grass.paper = sheet(most ? 69 : 31, 0.1); }
  /** From points with directions to a line of many points: x, y, what lies across, and how far it is to there. */
  function trace(way) {
    const p = []; const marks = new Map(); let s = 0; const add = (x, y, dx, dy) => { const l = Math.hypot(dx, dy) || 1; const b = p.at(-1); if (b) { const d = Math.hypot(x - b[0], y - b[1]); if (d < 0.05) return; s += d; } p.push([x, y, -dy / l, dx / l, s]); };
    way.forEach(([x1, y1, bx, by, mark_], i) => {
      if (!i) add(x1, y1, bx, by); else {
        const [x0, y0, ax, ay] = way[i - 1]; const [X, Y] = [x1 - x0, y1 - y0]; const d = Math.hypot(X, Y);
        if (Math.abs(X * ay - Y * ax) < 0.6 && Math.abs(X * by - Y * bx) < 0.6) add(x1, y1, bx, by); else {
          const [la, lb] = [[ax, ay], [bx, by]].map(([a, b]) => Math.max(0.3 * d, 0.55 * Math.abs(X * a + Y * b))); const c = [[x0, y0], [x0 + ax * la, y0 + ay * la], [x1 - bx * lb, y1 - by * lb], [x1, y1]]; const n = Math.max(5, Math.min(22, Math.ceil(d / (size.side ? 12 : 9))));
          for (let j = 1; j <= n; j++) { const t = j / n; const u = 1 - t; const [x, y] = curve(c, t); add(x, y, ...[0, 1].map((q) => 3 * u * u * (c[1][q] - c[0][q]) + 6 * u * t * (c[2][q] - c[1][q]) + 3 * t * t * (c[3][q] - c[2][q]))); }
        }
      }
      if (mark_) marks.set(mark_, s);
    });
    return { p, marks, long: s };
  }
  /** Where a thread is after `s` pixels. */
  function at(p, s) { let a = 0; let b = p.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (p[m][4] <= s) a = m; else b = m; } const [q, r] = [p[a], p[b]]; const t = clamp((s - q[4]) / (r[4] - q[4] || 1)); return [lerp(q[0], r[0], t), lerp(q[1], r[1], t), lerp(q[2], r[2], t), lerp(q[3], r[3], t), s]; }
  const band = (q, wide) => { const m = q.length; const f = new Float32Array(m * 4); const end = f.length - 2; for (let j = 0; j < m; j++) { const [x, y, nx, ny, s] = q[j]; const w = wide(s) / 2; f[j * 2] = x + nx * w; f[j * 2 + 1] = y + ny * w; f[end - j * 2] = x - nx * w; f[end - j * 2 + 1] = y - ny * w; } return new Outline([f]); };
  /** A thread as a narrow shape, as far as it has grown. */
  function ribbon({ p, long: all }, reach) { if (reach <= 1) return NONE; const thick = GAP.q * 0.76; const stop = Math.min(all, reach); const q = p.filter((x) => x[4] < stop); q.push(at(p, stop)); return q.length < 2 ? NONE : band(q, reach >= all ? () => thick : (s) => thick * clamp((stop - s) / 12 + 0.25)); }
  /** A packet of light on a thread. */
  function bead({ p }, from, end) { if (end - from < 2) return NONE; const thick = size.side ? 9 : 6.5; return band(Array.from({ length: 11 }, (_, i) => at(p, lerp(from, end, i / 10))), (s) => thick * Math.sin(Math.PI * clamp((s - from) / (end - from))) ** 0.6); }

  /** When everything grows: first the way to a shelf, and then up through the words on it. On a phone the picture rides along, from the root to the top. */
  function times_() {
    const { side } = size; const fast = side ? 820 : 430; const tall = view.low - view.top; const shelves = [...new Set(threads.map((t) => t.shelf))]; ride ??= { on: !side && most > 0, from: 1.1, for: most / 250 + 1.4 }; const y = (t) => most * (1 - ease.both(clamp((t - ride.from) / ride.for)));
    shelves.forEach((s, i) => { s.at = 0.15 + i * (side ? 0.22 : 0.1); if (!side && most) while (s.at < ride.from + ride.for * 0.86 && s.y - y(s.at) < tall * 0.24) s.at += 0.05; });
    for (const t of threads) { t.near = t.marks.get('shelf') ?? 0; t.arrives = t.shelf.at + 0.12; t.starts = Math.max(0, t.arrives - Math.max(0.12, Math.min(0.6, t.near / 900))); t.ends = t.arrives + (t.long - t.near) / fast; }
    for (const n of list) n.at = Infinity; for (const t of threads) for (const [n, s] of t.marks) if (n !== 'shelf') n.at = Math.min(n.at, t.arrives + Math.max(0, s - t.near) / fast); long = Math.max(1, ...list.map((n) => n.at)) + 0.7;
  }
  const reach = (t, k) => (k <= t.starts ? 0 : k < t.arrives ? t.near * ease.both((k - t.starts) / (t.arrives - t.starts)) : t.near + ((k - t.arrives) / Math.max(0.01, t.ends - t.arrives)) * (t.long - t.near));
  const far_ = 0.82; // how much of a pull the stones follow: they lie a little further back
  /** Stones lie only where nothing else is. */
  function rocks() {
    const r = chance(63); const { W, side, tap } = size; const taken = [...list.map((n) => [n.x - n.w / 2, n.y - n.h / 2, n.x + n.w / 2, n.y + n.h / 2]), [beet.x - tap.w * beet.kx * (rooted().reach + 0.03), beet.y - 20, beet.x + tap.w * beet.kx * (rooted().reach + 0.03), beet.y + beet.h + 20]]; for (const t of threads) for (let s = 0; s < t.long; s += 46) { const [x, y] = at(t.p, s); taken.push([x, y, x, y]); } const stones = [];
    if (!most) for (let i = 0; i < 120 && stones.length < (side ? 24 : 12); i++) { const s = (side ? 8 : 6) + r() ** 2 * (side ? 22 : 14); const [x, y] = [r() * W, r() * (view.high + 40)]; const gap = s + (side ? 18 : 11); if (!taken.some(([a, b, c, d]) => x > a - gap && x < c + gap && y > b - gap && y < d + gap) && !stones.some((q) => Math.hypot(q[0] - x, q[1] - y) < 90)) stones.push([x, y, s, r() * 6]); }
    else for (let i = 0; i < 26; i++) stones.push([r() * W, r() * (view.high * far_ + 120), 5 + r() ** 2 * 12, r() * 6]); // they move against the words here, so they may come to lie behind them
    g.stones.replaceChildren(); stones.forEach(([x, y, s, turn_], i) => make('path', g.stones, { fill: mix(Light.on ? soilPaper() : tint().earth, i % 3 ? '#ffffff' : '#000000', i % 3 ? 0.08 : 0.16), d: `M${Array.from({ length: 7 }, (_, j) => { const a = turn_ + (j * Math.PI * 2) / 7; const k = s * (0.74 + ((i * 7 + j * 5) % 4) * 0.1); return `${(x + Math.cos(a) * k * 1.2).toFixed(1)} ${(y + Math.sin(a) * k * 0.8).toFixed(1)}`; }).join('L')}Z` }));
  }
  /** The shapes, from the back to the front. */
  function build_() {
    g = make('g', art); g.inserts = () => {}; const layer = (name, kind, paper, host_ = g) => { g[name] = make(kind, host_); if (paper) g[name].paper = paper; }; // it's painted after everything else: paint()
    layer('earth', 'path', sheet(24, 0.012)); layer('strata', 'g'); for (let i = 0; i < 4; i++) make('path', g.strata).paper = sheet(22 - i * 4, 0.01); layer('stones', 'g', sheet(28, 0.7)); layer('moves', 'g'); layer('threads', 'g', null, g.moves); layer('packets', 'g', sheet(50, 0.2, 1), g.moves); tap_();
    layer('air', 'path', sheet(68, 0.02)); layer('grass', 'path', sheet(69, 0.1)); layer('desk', 'path', sheet(72, 0.5));
  }
  /** The root itself, and what's written on it. */
  function tap_() { g.tap?.remove(); g.tap = parts.tap.cloneNode(true); g.tap.removeAttribute('transform'); g.tap.style.opacity = ''; g.moves.append(g.tap); [...g.tap.children].forEach((e, i) => { const { paper, state, $fade, $transform } = parts.tap.children[i]; Object.assign(e, { paper, state, $fade, $transform }); }); }
  function plate() {
    beet.e?.remove(); const e = (beet.e = $('root').cloneNode(true)); for (const x of ['id', 'role', 'tabindex']) e.removeAttribute(x); e.classList.remove('away', 'tiny'); const from = $('root').querySelectorAll('canvas'); e.querySelectorAll('canvas').forEach((c, i) => c.getContext('2d').drawImage(from[i], 0, 0)); grove.append(e);
    e.onclick = (x) => { if (drag?.far || now.tree < 1) return; Sound.wake(); if (x.target.closest('.covered')) { Sound.press(); close().then(deeper); } else pressRoot(); };
  }

  // ---- The drawing ----
  /** The words that are known already come from their places in the picture. */
  function homes() {
    const px = (e) => parseFloat(getComputedStyle(e).fontSize); for (const n of list) {
      n.home = null; if (n.side >= 0) { const { spot } = $(n.side ? 'b' : 'a'); if (!spot) continue; const [x, y, lean, sx, sy, w] = spot; const a = (lean * Math.PI) / 180; n.home = [x + (Math.cos(a) * w * sx) / 2, y + (Math.sin(a) * w * sx) / 2, (size.fit * sy) / px(n.e), lean]; continue; }
      const b = n.met && kinButtons().find((x) => x.textContent === n.form); if (b?.spot) { const [x, y, k, dx, w, h] = b.spot; n.home = [x + dx + (w * k) / 2, y + (h * k) / 2, (k * px(b)) / px(n.e), 0]; }
    }
  }
  const rise = () => ease.both(clamp(now.tree / 0.58)); const takes = (t, late = 0) => ease.both(clamp((t - 0.4 - late) / 0.52)); // first the ground comes up, and then everything takes its place
  const swell = (n, time) => (n.pop && time - n.pop < 420 ? 1 + Math.sin(((time - n.pop) / 420) * Math.PI) * 0.1 : 1);
  function draw() {
    if (!g) return; const { W, H, side, tap } = size; const { tree: t, limb: k } = now; const c = tint(); const time = performance.now(); reach_(); const { top } = view; const high = lerp(now.low, top, rise());
    if (pulls) { scroll = lerp(pulls[0], pulls[1], now.pull); if (now.pull === 1) pulls = null; } else if (ride.on && k > ride.from) { scroll = most * (1 - ease.both(clamp((k - ride.from) / ride.for))); if (k >= ride.from + ride.for) ride.on = false; } else if (ride.on) scroll = most;
    const [lx, ly] = Light.on ? hand.lean : [0, 0]; const key = `${t} ${k} ${scroll.toFixed(1)} ${now.pick} ${now.tall} ${lx} ${ly} ${dark} ${Light.on} ${list.some((n) => n.pop && time - n.pop < 480) ? time : ''}`; if (was === key) return; was = key;
    const paper = Light.on ? soilPaper() : c.earth; const line = surface(high).map(([x, y], i) => [i ? (i === 12 ? W + 5 : x) : -5, y]); put(g.earth, 'd', below(line, H + 60)); put(g.earth, 'fill', paper);
    // Layers of soil, the darker the deeper. They lie far back, so they move less than the words do.
    [...g.strata.children].forEach((e, i) => { const y0 = high + (H - top) * (0.2 + i * 0.21) + (most * 0.5 - scroll) * (0.5 - i * 0.06); const n = 14; put(e, 'd', below(Array.from({ length: n + 1 }, (_, j) => [(W * j) / n + (j ? (j === n ? 30 : 0) : -30) - lx * (5 - i), y0 + Math.sin(j * (0.9 + i * 0.23) + i * 2) * (side ? 17 : 10) - ly * 3]), H + 60)); put(e, 'fill', Light.on ? mix(paper, mix(c.earth, '#000000', 0.25), 0.16 + i * 0.13) : mix(c.earth, c.stone, 0.5 - i * 0.14)); });
    put(g.stones, 'transform', `translate(${(-lx * 3).toFixed(2)} ${(high - scroll * (most ? far_ : 1)).toFixed(2)})`); put(g.moves, 'transform', `translate(0 ${(top - scroll).toFixed(2)})`); grove.style.transform = `translate(0, ${(top - scroll).toFixed(2)}px)`;
    { const u = takes(t); const [y0, k0, x0, ky0] = hung; const [x, y, kx, ky] = (beet.at = [lerp(x0, beet.x, u), lerp(y0 - top + scroll, beet.y, u), lerp(k0, beet.kx, u), lerp(ky0, beet.ky, u)]); put(g.tap, 'transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${kx.toFixed(4)} ${ky.toFixed(4)})`); for (const e of g.tap.children) if (e.state) fade(e, e.state === 'quiet' || e.state === (u > 0.8 ? 'asleep' : 'awake') ? 1 : 0); /* back in the ground it sleeps again */ beet.e.style.transform = `translate(${x - tap.w * (0.5 + 0.03 * kx)}px, ${y}px) scale(${kx})`; if (t > 0.58) parts.tap.at = [y + top - scroll, kx, x, ky]; }
    const there = clamp((t - 0.72) / 0.28); // on the way back, all that's new goes first
    for (const x of threads) { const r = reach(x, k); if (x.grown !== r) { if (r < x.long || x.grown < x.long) put(x.e, 'd', ribbon(x, r)); x.grown = r; } x.shine = lerp(x.glow, x.goal, now.pick); if (x.e.paper?.glow !== x.shine) { x.e.paper = sheet(48, 0.06, x.shine); put(x.e, 'fill', x.shine < 0.4 ? mix(paper, x.color, 0.2 + x.shine * 2) : x.color); } fade(x.e, there * (Light.on ? 1 : 0.35 + x.shine * 0.65)); }
    for (const n of list) {
      let [x, y, z, lean, show_] = [n.x, n.y, 1, 0, 1]; if (n.home) { const u = takes(t, n.side >= 0 ? 0 : 0.06); [x, y, z, lean] = [lerp(n.home[0], x, u), lerp(n.home[1] - top + scroll, y, u) - Math.sin(u * Math.PI) * 24, lerp(n.home[2], 1, u), n.home[3] * (1 - u)]; }
      else { const u = clamp((k - n.at) / (n.leaf ? 0.42 : 0.3)); z = n.leaf ? ease.spring(u) * there : 0.86 + 0.14 * ease.out(u); show_ = clamp(u * (n.leaf ? 4 : 1.6)) * there; if (n.star && n.gathered !== u) { n.gathered = u; n.dots.gather(u); } }
      n.back = 1 - lerp(n.dim ?? 1, n.goal ?? 1, now.pick); n.alpha = show_; n.k = Math.max(0, z * swell(n, time)); n.there = n.alpha > 0.02 && n.k > 0.02; n.spot = [x, y, lean]; const e = n.e; e.style.visibility = n.there ? 'visible' : 'hidden'; if (!n.there) continue; e.style.transform = `translate(${(x - n.w / 2).toFixed(2)}px, ${(y - n.h / 2).toFixed(2)}px) rotate(${lean.toFixed(2)}deg) scale(${n.k.toFixed(4)})`; e.style.opacity = (n.alpha * (1 - n.back)).toFixed(3);
    }
    // At the top a strip of sky is left, with its grass. At the bottom lies the sheet with what's said.
    const on = clamp((t - 0.3) / 0.28); for (const e of [g.air, g.grass]) fade(e, on); put(g.air, 'd', on ? below(line, -30) : NONE); put(g.air, 'fill', season('sky')); put(g.grass, 'fill', season('cover')); put(g.grass, 'd', on ? new Outline(parts.tufts.map(({ x, h, lean }, i) => { const j = Math.floor(x * 12); const y = lerp(line[j][1], line[Math.min(12, j + 1)][1], x * 12 - j); return Float32Array.of(x * W - 4, y + 5, x * W + lean, y - h * (i % 3 ? 0.75 : 1.1), x * W + 5, y + 5); })) : NONE);
    view.desk = lerp(H + 20, view.low + (side ? 8 : 0), ease.both(clamp((t - 0.25) / 0.5))); put(g.desk, 'd', below(Array.from({ length: 23 }, (_, i) => [(W * i) / 22 + (i ? (i === 22 ? 5 : 0) : -5), view.desk + Math.sin(i * 2.1) * 3 + (i % 3) * 1.6]), H + 60)); put(g.desk, 'fill', mix(c.earth, '#000000', 0.16));
    host.style.clipPath = `inset(${(top * clamp((t - 0.7) / 0.2)).toFixed(1)}px 0 ${Math.max(0, H - view.desk).toFixed(1)}px)`;
    if (open && k > seen) { const fresh = list.find((n) => n.leaf && !n.home && n.at > seen && n.at <= k); if (fresh && time - heard > 95) { heard = time; Sound.sprout(list.indexOf(fresh) % 5); } } seen = k;
  }
  /** What goes on by itself: a picture that was pulled and let go of, and packets of light. */
  function step() {
    if (!g) return; const time = performance.now(); if (Math.abs(fling) > 4 && !drag) { scroll = Math.min(most, Math.max(0, scroll + fling * 0.016)); fling *= 0.945; if (scroll <= 0 || scroll >= most) fling = 0; }
    packets = packets.filter((x) => time - x.from < x.ms); const many = packets.length; const e = g.packets; while (e.children.length < many) make('path', e, { fill: '#fff7dc' }); while (e.children.length > many) e.lastChild.remove(); const size_ = size.side ? 92 : 54;
    packets.forEach((x, i) => { const head = ease.both(clamp((time - x.from) / x.ms) * 0.84 + 0.08) * (x.stop + size_); x.head = clamp((head - size_ * 0.35) / x.stop) * x.stop; put(e.children[i], 'd', bead(x.t, Math.max(0, head - size_), Math.min(x.stop, head))); }); draw();
  }
  function send(t, stop = t.long) { if (still || !Light.on) return 0; const ms = 300 + stop * (size.side ? 0.75 : 1); packets.push({ t, stop, ms: ms / speed, from: performance.now(), head: 0 }); awake(ms / speed + 80); return ms; }
  /** For a moment packets run to words here and there. */
  const wave = (many) => threads.map((t, i) => [t, (i * 7) % 11]).sort((a, b) => a[1] - b[1]).slice(0, many).forEach(([t], i) => later(i * 150, () => open && send(t)));

  // ---- The light ----
  function paint() {
    const m = Light.matrix(g.moves.$transform); const { top, desk } = view; const p = parts; for (const e of [g.earth, g.strata, g.stones]) Light.read(e); for (const e of [g.threads, g.packets]) Light.read(e, m);
    const strip_ = () => { for (const e of [g.air, g.grass]) Light.read(e); }; if (!most) strip_(); // where nothing can be pulled under it, the strip of sky lies behind the words
    for (const n of list) {
      if (!n.there) continue; const [x, y, lean] = n.spot; const sy = y + top - scroll; const k = n.k; if (now.tree === 1 && (sy < top - n.h || sy > desk + n.h)) continue; const at_ = Light.times([1, 0, 0, 1, x, sy], Light.times(Light.turned(lean), [k, 0, 0, k, (-n.w / 2) * k, (-n.h / 2) * k])); Light.add(outline(n.e, n.w, n.h), at_, n.back ? mix(n.fill, soilPaper(), n.back * 1.3) : n.fill, n.alpha, n.leaf ? p.kin : p.label);
      const i = n.side >= 0 && n.e.querySelector('i'); if (i) { const b = box(i); Light.add(Light.SQUARE, Light.times(at_, [b.w, 0, 0, b.h, b.x, b.y]), n.back ? mix(word.key, soilPaper(), n.back * 1.3) : word.key, n.alpha, p.kin); }
    }
    Light.read(g.tap, m); if (most) strip_(); Light.read(g.desk);
  }
  function spots() {
    const dy = view.top - scroll; const r = size.side ? 44 : 28; const [x, y, kx, ky] = beet.at; const { w, h } = size.tap; const deep = y + dy + h * ky * 0.36; const out = deep < view.desk + 60 ? [{ x: x - w * kx * 0.02, y: deep, r: w * kx * 0.34, power: 0.5 * clamp((view.desk + 60 - deep) / 120), color: word.flame ?? '#ffdf8a' }] : []; const add = (t, s, power, color) => { const [px, py] = at(t.p, s); if (out.length < 12 && py + dy > view.top && py + dy < view.desk) out.push({ x: px, y: py + dy, r, power, color }); };
    for (const q of packets) add(q.t, q.head, 1.1, '#ffdf9a'); const tips = []; for (const t of threads) if (t.grown > 1 && t.grown < t.long) { const q = at(t.p, t.grown); const o = tips.find(([a, b]) => Math.hypot(a - q[0], b - q[1]) < r); if (o) o[2]++; else tips.push([q[0], q[1], 1, t]); } for (const [, , many, t] of tips) add(t, t.grown, 0.5 + Math.min(4, many) * 0.1, word.key); return out;
  }
  /** How light it is down here. */
  const dusk_ = () => ({ below: dark ? [0.3, 0.29, 0.4] : [0.44, 0.42, 0.54], raised: dark ? [0.5, 0.47, 0.6] : [0.62, 0.58, 0.72], gain: [0.3, 0.42, 0.006, 0.03], lamp: 0.95, tame: 0.3 });
  /** The further down, the more the picture falls apart into dots: nobody wrote down what was there. On a phone the deep only comes into view at the lower end. */
  const dots = () => { const h = view.low - view.top; const end = most ? clamp(1 - (most - scroll) / h) : 1; return [view.top + h * lerp(1, 0.52, end), h * 0.62, 0.72 * clamp((now.tree - 0.6) * 3)]; };

  // ---- What there is to press ----
  /** What lies on the way to a word, and for a word in between also what grew from it. */
  const family_ = (n) => { const set = new Set(); for (let x = n; x; x = x.from) set.add(x); const on = (x) => x.kids.forEach((k) => { set.add(k); on(k); }); if (!n.leaf || n.kids.length) on(n); return set; };
  /** Lights up the way to a word, and everything else steps back. */
  function relight() {
    for (const t of threads) t.glow = t.shine ?? 0.4; for (const n of list) n.dim = lerp(n.dim ?? 1, n.goal ?? 1, now.pick); const set = chosen && family_(chosen);
    for (const t of threads) t.goal = !set ? 0.4 : t.n === chosen ? 1 : set.has(t.n) ? 0.8 : 0.1; for (const n of list) n.goal = !set || set.has(n) ? 1 : 0.45; now.pick = 0; to({ pick: 1 }, 420, ease.both);
  }
  /** Only the words change. The buttons below them stay. */
  function words_(html) {
    const e = talk.querySelector('.words'); if (!e || talk.classList.contains('away')) return; const mine = (words_.last = {}); const go = () => { if (words_.last !== mine || !open) return; e.innerHTML = html; e.querySelectorAll('.read').forEach((b) => { b.onclick = () => { Sound.wake(); Sound.page(); read(b.dataset.word); }; }); form_(); e.style.opacity = ''; settle(); if (chosen) reveal(chosen); }; if (still) return go(); e.style.opacity = 0; later(130, go);
  }
  const from_ = (x) => `<small class="from">${x.tongue}${x.own ? ` <bdi>${x.own}</bdi>` : ''}</small> ${x.means}`; const letters_ = (form) => `<bdi>${spelled(form)}</bdi>`;
  function press_(n) {
    if (now.tree < 1 || !open) return; Sound.wake(); Sound.press(); ride.on = false; fling = 0; chosen = n; relight(); n.pop = performance.now(); let ms = 0; for (const t of threads) if (t.n === n || (!n.leaf && t.marks.has(n))) ms = Math.max(ms, send(t, t.n === n ? t.long : t.marks.get(n) + 20)); if (ms) later(ms * 0.86, () => { n.pop = performance.now(); awake(460); });
    if (n.blank) return words_(ask_(n)); if (n.leaf) learn(n.form); words_(`<p class="head">${letters_(n.form)}</p><p>${n.text ? bold(n.text) + link(n.form) : from_(n)}</p>`);
  }
  function pressRoot() { Sound.creak(); chosen = null; relight(); const [one, two] = word.line; words_(`<p class="head">${letters_(one.form)}</p><p>${from_(one)}${two && !covered() ? `. <small class="from">${two.from}</small> ${letters_(two.form)} ${two.means}` : ''}</p>`); wave(6); }

  // ---- In Advanced: words that nobody has seen yet ----
  const ask_ = (n) => `<p class="head">?</p><p>${from_(n)}</p><form class="write name"><input aria-label="${word.say.type}" placeholder="${word.say.type}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go"><button>${word.say.guess}</button><button type="button" class="aid show">${word.say.answer}</button></form>`;
  function form_() {
    const f = talk.querySelector('form.name'); if (!f) return; const n = chosen; f.querySelectorAll('input, button:not(.show)').forEach((e, i) => cut(e, 31 + i * 7)); const input = f.querySelector('input'); if (matchMedia('(pointer: fine)').matches) input.focus({ preventScroll: true });
    f.onsubmit = (e) => { e.preventDefault(); if (!plain(input.value)) return; Sound.wake(); if (same(input.value, n.form)) return name_(n, true); Sound.near(); f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake'); input.select(); }; f.querySelector('.show').onclick = () => { Sound.wake(); name_(n, false); };
  }
  /** It has its word now. When that was the last one, the whole family lights up. */
  function name_(n, good) {
    n.blank = false; const all = found(); if (!all.includes(n.form)) all.push(n.form); save(); learn(n.form); n.e.textContent = n.form; n.e.classList.remove('blank'); n.e.removeAttribute('aria-label'); n.fill = n.e.style.background = keys_(n).key;
    if (good) { Sound.right(1); const { x, y, w } = place(n.e); Air.burst('scrap', x, y, 14, ['#fff', word.key, word.keyShade], w * 0.7); } else Sound.turn(); press_(n); if (!list.some((x) => x.blank)) later(900, () => { Sound.home(); wave(threads.length); });
  }

  // ---- Pulling the picture up and down ----
  const move = (y) => { scroll = Math.min(most, Math.max(0, y)); ride.on = false; pulls = null; awake(60); };
  /** A word that's chosen, or that the keyboard has come to, comes into the picture. */
  function reveal(n) { if (!most) return; const pad = (size.side ? 40 : 34) + n.h / 2; const h = (size.side ? view.low : size.H - talk.offsetHeight - 34) - view.top; const goal = Math.min(Math.max(0, view.high - h), Math.max(0, n.y - scroll < pad ? n.y - pad : n.y - scroll > h - pad ? n.y - h + pad : scroll)); if (Math.abs(goal - scroll) < 2) return; ride.on = false; pulls = [scroll, goal]; now.pull = 0; to({ pull: 1 }, 420, ease.both); }
  host.addEventListener('pointerdown', (e) => { if (!open || !most) return; drag = { y: e.clientY, at: scroll, far: false, last: e.clientY, time: performance.now() }; fling = 0; pulls = null; ride.on = false; });
  addEventListener('pointermove', (e) => { if (!drag) return; const k = size.zoom || 1; const d = (e.clientY - drag.y) / k; if (!drag.far && Math.abs(d) < 7) return; drag.far = true; const time = performance.now(); fling = fling * 0.6 - ((e.clientY - drag.last) / k / Math.max(8, time - drag.time)) * 400; drag.last = e.clientY; drag.time = time; move(drag.at - d); });
  for (const x of ['pointerup', 'pointercancel']) addEventListener(x, () => { if (!drag) return; const over_ = drag; if (!drag.far || performance.now() - drag.time > 90) fling = 0; setTimeout(() => { if (drag === over_) drag = null; awake(60); }, 0); }); // a click that ends a pull doesn't count
  host.addEventListener('wheel', (e) => { if (!open || !most) return; e.preventDefault(); move(scroll + e.deltaY * (e.deltaMode ? 30 : 1)); }, { passive: false }); grove.addEventListener('focusin', (e) => { const n = list.find((x) => x.e === e.target); if (n && n.e.matches(':focus-visible')) reveal(n); host.scrollTop = 0; });

  // ---- In and out ----
  async function show() {
    if (open || g || !TREES[lang][word.name]) return; open = true; const mine = run; shut(true); hush(); Sound.dig(); hung = [...parts.tap.at]; chosen = null; packets = []; threads = []; scroll = most = fling = 0; ride = pulls = drag = null; seen = -1; was = ''; beet = {};
    if (!size.side) to({ tall: size.W < 380 ? 138 : 112 }, 500, ease.both); blooms = ['fa', 'fb', 'fc'].map((k) => [k, now[k]]).filter(([, v]) => v); for (const [k] of blooms) to({ [k]: 0 }, 240, ease.both); build_(); grove.replaceChildren(); gather(); list.forEach(button); stars(30); arrange(); scroll = ride.on ? most : scroll; plate(); homes(); stage.classList.add('rooted'); Object.assign(now, { tree: 0, limb: -0.7, pick: 1, pull: 1 }); draw(); to({ tree: 1 }, 1350, ease.even); to({ limb: long }, (long + 0.7) * 1000, ease.even).then(() => { if (open && mine === run) wave(size.side ? 7 : 4); }); later(620, () => Sound.creak()); later(820, () => Air.clear()); // the weather stays above the ground
    await wait(260); if (mine !== run || !open) return; stage.classList.add('desk'); await wait(340); if (mine !== run || !open) return; if (!await say(`<p class="hint">${word.say.tap}</p>`, row(['on', onward()], ['up', word.say.up]))) return;
    press('#on', () => close().then(() => (nextOf() ? walk(nextOf()) : evening()))); press('#up', () => close().then(() => hub(said)));
  }
  /** Back to the picture from before: what was there takes its place again, and the ground sinks. */
  async function close(atOnce) {
    if (!g) return; if (atOnce === true) return over(); if (!open) return; open = false; const mine = run; hush(); Sound.tug(false); drag = null; fling = 0; for (const m of moves) { delete m.goal.limb; delete m.goal.tree; } now.limb = long;
    now.tree = 0.5; globalThis.draw(); hung = [...parts.tap.at]; homes(); now.tree = 1; was = ''; later(260, () => stage.classList.remove('desk')); await to({ tree: 0 }, 1000, ease.even); if (mine !== run) return; over(); blooms.forEach(([k, v], i) => later(i * 110, () => to({ [k]: v }, 600, ease.spring)));
  }
  function over() { open = false; Object.assign(now, { tree: 0, limb: 0 }); packets = []; list = []; threads = []; drag = null; grove.replaceChildren(); g?.remove(); g = null; stage.classList.remove('rooted', 'desk'); parts.whole = false; if (parts.tap) fade(parts.tap, 1); }
  /** The window has changed. */
  function fit() { if (!g) return; const t = now.tree; now.tree = Math.min(t, 0.5); parts.whole = false; globalThis.draw(); hung = [...parts.tap.at]; now.tree = t; /* the plate and the root have another size now */ tap_(); arrange(); plate(); for (const n of list) n.home = null; draw(); }
  return {
    get on() { return !!g; }, get open() { return open; }, /** Is there nothing else to be seen? */ get covers() { return !!g && now.tree >= 0.58; }, get moves() { return !!g && (packets.length > 0 || Math.abs(fling) > 4); }, show, close, fit, draw, step, press: press_, get list() { return list; }, get threads() { return threads; }, get view() { return { ...view, scroll, most }; }, get beet() { return beet; },
    world() { draw(); paint(); return { ground: view.top, above: [0.82, 0.8, 0.8], ...dusk_(), mist: [0.0012, 0.0016], spots: spots(), spoken: 0, dots: dots() }; },
    /** While the ground comes up, the light goes over from one picture to the other. */
    over(w) { if (!g) return w; draw(); paint(); const m = rise(); const d = dusk_(); const go = (a, b) => (Array.isArray(a) ? a.map((v, i) => lerp(v, b[i], m)) : lerp(a, b, m)); return { ...w, ground: lerp(now.low, view.top, m), ...Object.fromEntries(Object.keys(d).map((k) => [k, go(w[k], d[k])])), spots: spots(), spoken: 0 }; },
  };
})();
