// What's written on the shared root: the line that the word came down, from the form that both words share to what came before it.
// The root gets narrower further down, and on a phone there's little room. So every row is measured, and there's only as much of it as fits between the root's edges.

/** How much of it is known. First there's only a question mark (0), with the first answer comes what it was (1), and at the end the step before that (2). An older root that can be dug out is only a cloud until then. */
let marked = 0; const covered = () => !!word.line[1]?.deep && log_().deep === undefined;
function mark(known) { marked = known; fitRoot(); written++; if (size.after) draw(); }

const ruler = document.createElement('canvas').getContext('2d');
/** How wide a text is, as a part of the size of its letters. */
const wides = new Map(); const wideOf = (text, font = '600 100px Plain') => { const key = font + text; if (!wides.has(key)) { ruler.font = `${font}, sans-serif`; wides.set(key, font === 'dots' ? Dots.wide(text) : ruler.measureText(text).width / 100); } return wides.get(key); };
/** All of it is measured beforehand, while somebody reads the last question. */
function foresee() { const was = marked; marked = 2; for (const v of SAYS) rowsOf(v, size.tap.h); marked = was; }
/** How far the root's body reaches left and right of its middle, and how far one can write on it: from 0 at its top to 1 at its height. In parts of its width. Its shape is in roots.js. */
const across = (list, f) => { const i = clamp(f) * 19.999; const k = Math.floor(i); return list.map((x) => lerp(x[k], x[k + 1], i - k)); }; const girth = (f, shape = rooted()) => across(Shape.girth(shape), f); const space = (f) => across(Shape.space(rooted()), f);
const AXIS = -0.03; // the text stands a little left of the middle, because the right side is in shade

/** What can be written there, from everything to the least. two: where the older form is from takes two rows. bare: without the form in its own script. big: how large the shared form is at most. short: the name of the older language is left out. beside: what the older form meant stands beside where it's from, higher up, where there's more room. mute: nothing about what it meant. alone: no older form at all. */
const SAYS = [{}, { two: 1 }, { bare: 1 }, { bare: 1, two: 1 }, { bare: 1, big: 0.26 }, { bare: 1, two: 1, big: 0.26 }, { bare: 1, two: 1, big: 0.22 }, { bare: 1, short: 1 }, { bare: 1, short: 1, beside: 1 }, { bare: 1, short: 1, big: 0.26 }, { bare: 1, short: 1, beside: 1, big: 0.26 }, { bare: 1, short: 1, big: 0.22 }, { bare: 1, short: 1, big: 0.26, mute: 1 }, { bare: 1, short: 1, big: 0.22, mute: 1 }, { bare: 1, short: 1, big: 0.17, mute: 1 }, { bare: 1, big: 0.26, alone: 1 }, { bare: 1, big: 0.2, alone: 1 }];
/** The rows from top to bottom, each with its place, when the root is `high` pixels high. */
function rowsOf(v, high) {
  const { w } = size.tap; const { side } = size; const [one, two] = word.line; const px = (least, part, most) => Math.min(most, Math.max(least, w * part)); const rows = [];
  const add = (old, kind, text, size_, wide, tall, gap = 0) => rows.push({ old, kind, text, px: size_, wide, tall, gap });
  const small = (old, kind, text, size_, gap) => add(old, kind, text, size_, wideOf(text), 1.1, gap); const form = (old, x, most, gap) => add(old, x.star ? 'dots' : 'form', x.form, w * most, x.star ? wideOf(x.form, 'dots') : wideOf(x.form, '700 100px Poster'), x.star ? 1.06 : 0.92, gap);
  small(false, 'small', (!size.wide && one.short) || one.tongue, px(13, 0.062, 24)); if (one.own && !v.bare) small(false, 'script', one.own, px(14, 0.075, 30)); form(false, one, one.star ? 0.2 : v.big ?? 0.31); small(false, 'means', one.means, px(15.5, 0.09, 34));
  if (marked > 1 && two && !v.alone) {
    const shut_ = covered(); const s = px(12, 0.052, 20); const name = two.cuneiform ? two.form : (!side && two.short) || two.tongue; const where = shut_ ? [word.say.before[side ? 0 : 1]] : v.beside ? [`${two.from.replace(/:$/, '')} ${two.means}`] : v.short ? [two.from] : v.two ? [two.from, name] : [`${two.from} ${name}`]; for (const x of where) small(true, 'small', x, s);
    if (two.cuneiform) add(true, 'clay', '', w * (side ? 0.5 : 0.45), 1, 0.215, w * 0.018); else form(true, two, 0.15, shut_ ? w * (side ? 0.05 : 0.025) : 0); if (!shut_ && !v.beside && !v.mute) small(true, 'means', two.means, px(side ? 13 : 12, 0.056, 21), two.star ? w * 0.002 : w * 0.012);
  }
  let y = high * (rooted().top - (rows.filter((r) => !r.old).length > 3 ? 0.02 : 0)); let down = false; const pad = side ? 7 : size.wide ? 6 : 2; const between = (r) => { const ends = [0.12, 0.5, 0.9].map((t) => space((y + r.px * r.tall * t) / high)); return [Math.max(...ends.map((q) => q[0])) * w + pad, Math.min(...ends.map((q) => q[1])) * w - pad]; };
  { const r = rows[0]; const low = y + high * 0.09; for (let [a, b] = between(r); b - a < r.wide * r.px && y < low; [a, b] = between(r)) y += 1; } // some roots are narrow at their top
  for (const r of rows) {
    if (r.old && !down) { down = true; y = side ? Math.max(high * 0.505, y + 14) : y + high * 0.035; } y += r.gap; r.y = y;
    let [left, right] = between(r); const room = right - left - w * 0.07; if (r.wide * r.px > room && (r.kind === 'form' || r.kind === 'dots')) { r.px = Math.max(r.px * 0.62, Math.min(r.px, room / r.wide)); [left, right] = between(r); } const half = (r.wide * r.px) / 2;
    r.fits = right - left >= half * 2 - 0.5; r.x = (r.fits ? Math.min(right - half, Math.max(left + half, w * AXIS)) : (left + right) / 2) - w * AXIS; y += r.px * r.tall;
  }
  return rows;
}
function fitRoot() { const e = $('root'); if (!size.tap) return; e.style.setProperty('--w', `${size.tap.w}px`); e.$high = null; size.dots = null; if (!marked) { e.$rows = null; e.innerHTML = '<b class="what">?</b>'; } }
/** Writes it, as soon as it's known how high the root is. While that only changes a little, the same rows stay. */
function writeRoot(high) {
  const e = $('root'); if (e.$high !== null && Math.abs(e.$high - high) < 0.5) return; const fits = (v) => { const rows = rowsOf(v, high); return rows.every((r) => r.fits) && rows; }; let v = e.$high === null ? null : e.$says; let rows = v && fits(v); if (!rows) for (v of SAYS) { rows = !(v.big < 0.2 && covered()) && fits(v); if (rows) break; } rows ||= rowsOf(v, high);
  const before = e.$rows; const same_ = e.$high !== null && e.$says === v && rows.every((r, i) => Math.abs(r.px - before[i].px) < 0.4); e.$high = high; e.$says = v; e.$rows = rows; const top = (old) => { const r = rows.find((x) => x.old === old); return r.y - r.gap; };
  if (!same_) {
    const look = (r, more = '') => `style="font-size: ${r.px.toFixed(2)}px; margin-top: ${r.gap.toFixed(2)}px;${more}"`; const row_ = (r, i) => (r.kind === 'dots' ? `<b data-row="${i}"></b>` : r.kind === 'clay' ? CUNEIFORM : r.kind === 'form' ? `<b dir="auto" ${look(r)}>${r.text}</b>` : r.kind === 'script' ? `<span class="script" dir="auto" ${look(r)}>${r.text}</span>` : `<small${r.kind === 'means' ? ' class="means"' : ''} ${look(r)}>${r.text}</small>`);
    const part = (old) => rows.map((r, i) => (r.old === old ? row_(r, i) : '')).join(''); e.innerHTML = `<div class="now">${part(false)}</div>${rows.some((r) => r.old) ? `<div class="old${covered() ? ' covered' : ''}">${part(true)}</div>` : ''}`; size.dots = null;
    for (const b of e.querySelectorAll('[data-row]')) { const r = rows[b.dataset.row]; const c = Dots(r.text, r.px, word.keyInk, word.dir === 'rtl'); c.style.marginTop = `calc(var(--air) * -1 + ${r.gap.toFixed(2)}px)`; if (r.old || clan) { size.dots = c; c.most = r.old && covered() ? 0.3 : 1; } b.replaceWith(c); }
    const clay = e.querySelector('.clay'); if (clay) { const r = rows.find((x) => x.kind === 'clay'); clay.style.cssText = `width: ${r.px}px; height: ${r.px * r.tall}px; margin-top: ${r.gap}px`; }
    const [was, is] = [before, rows].map((list) => list?.find((r) => !r.old && (r.kind === 'form' || r.kind === 'dots'))); if (was && !still && was.text === is.text && Math.abs(was.px - is.px) > 1) e.firstElementChild.animate([{ transform: `translateY(${was.y - is.y * (was.px / is.px)}px) scale(${was.px / is.px})`, transformOrigin: '50% 0' }, { transform: 'none', transformOrigin: '50% 0' }], { duration: 480 / speed, easing: 'ease-in-out' }); // it makes room for what comes below it
  }
  const [one, two] = e.children; one.style.top = `${top(false)}px`; if (two) two.style.top = `${top(true)}px`; const all = [...one.children, ...(two?.children ?? [])]; rows.forEach((r, i) => { all[i].style.transform = Math.abs(r.x) > 0.3 ? `translateX(${r.x.toFixed(2)}px)` : ''; });
}
