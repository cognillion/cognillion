// A wrong answer is a word from another family: a little plant with a root of its own, drawn like the big one, with its meaning written on it.
// The shape says something about the word. Two words that became one have two legs, a spindle looks like a spindle, and where nobody knows the origin the root is broken off.
const Weeds = (() => {
  const TONES = [
    { paper: '#47704f', root: '#a8c99d', shade: '#7fa678', leaf: '#6f9a63' }, { paper: '#9c4f35', root: '#e3ab8f', shade: '#c08065', leaf: '#8c9a55' },
    { paper: '#3f6488', root: '#a5c3dc', shade: '#7a9cbb', leaf: '#5f9488' }, { paper: '#7a4f8c', root: '#d0b3dc', shade: '#a685b6', leaf: '#7f9a6a' },
  ];
  const near = (x) => x.toFixed(1); const mild = (t) => t * t * (3 - 2 * t);
  /** A root as one flat shape along `u`. `map` turns (along, across) into a place, so the same root can lie or stand. */
  function body(map, tone, { from, full, end, half, seed, kind = 'carrot', bend = 1, middle = () => 0, dark = false, hairs = 3 }) {
    const random = chance(seed); const knobs = Array.from({ length: 16 }, () => random() - 0.5); const bump = (t, k) => { const x = t * 6 + (k > 0 ? 8 : 0); const i = Math.floor(x); return lerp(knobs[i], knobs[i + 1] ?? 0, mild(x - i)); }; const stop = kind === 'lost' ? lerp(full, end, 0.42) : end; const round = kind === 'spindle' ? Math.min(46, (full - from) * 0.42) : Math.min(half * 0.75, 20); const power = { carrot: 1.25, beet: 2.3, spindle: 1.35, lost: 0.9 }[kind];
    const wide = (u) => { const rise = clamp((u - from) / round); const q = clamp((u - full) / (end - full)); const start = kind === 'spindle' ? 0.24 : 0.3; return Math.max(0.7, half * (start + (1 - start) * Math.sqrt(1 - (1 - rise) ** 2)) * (1 - 0.1 * clamp((u - from) / (full - from))) * (1 - q) ** power); };
    const mid = (u) => { const q = clamp((u - full) / (end - full)); return middle(u) + bend * half * (0.42 * mild(q) - 0.34 * q ** 4); };
    const N = 30; const us = Array.from({ length: N + 1 }, (_, i) => lerp(from, stop, i / N)); const edge = (u, i, k) => map(u, mid(u) + k * (wide(u) + bump(i / N, k) * Math.min(4, wide(u) * 0.16))).map(near).join(' ');
    const top = us.map((u, i) => edge(u, i, -1)); const low = us.map((u, i) => edge(u, i, 1)); const broken = kind === 'lost' ? [0.5, -0.1, 0.3, -0.5].map((k, i) => map(stop + (i % 2 ? -5 : 6), mid(stop) + k * wide(stop)).map(near).join(' ')) : [];
    const inner = us.map((u, i) => map(u, mid(u) + wide(u) * lerp(1, 0.78 - 0.5 * clamp((u - full) / (end - full)), clamp(i / 5))).map(near).join(' '));
    const [main, shade] = dark ? [mix(tone.root, tone.shade, 0.5), mix(tone.shade, tone.paper, 0.2)] : [tone.root, tone.shade];
    let d = ''; // rings: short cuts from the edge inwards, where there are no words
    for (const [u, k] of [[from + 9, -1], [lerp(full, end, 0.12), 1], [lerp(full, end, 0.26), -1]]) if (u < stop - 6) { const w = wide(u); d += `M${map(u - 2, mid(u) + k * w).map(near).join(' ')}L${map(u + 1, mid(u) + k * w * 0.32).map(near).join(' ')}L${map(u + 2.6, mid(u) + k * w).map(near).join(' ')}Z`; }
    let fine = '';
    for (let i = 0; i < hairs; i++) { const u = lerp(full, stop, 0.08 + i * 0.24); const k = i % 2 ? -bend : bend; const long = Math.min(24, half * 0.75) * (1 - i * 0.16); const v = mid(u) + k * wide(u) * 0.7; fine += strip([map(u, v), map(u + long * 0.45, v + k * long * 0.3), map(u + long * 0.6, v + k * long * 0.62), map(u + long * 1.15, v + k * long * 0.7)], 0, 1, (t) => lerp(Math.max(3, half * 0.17), 0.9, t)); }
    const crumbs = kind === 'lost' ? [[14, -3], [23, 5], [33, 0]].map(([u, v], i) => { const [x, y] = map(stop + u, mid(stop) + v); const s = 4.2 - i; return `M${near(x - s)} ${near(y)}L${near(x)} ${near(y - s)}L${near(x + s)} ${near(y + 1)}L${near(x)} ${near(y + s)}Z`; }).join('') : '';
    return { fine: `<path fill="${shade}" d="${fine}"/>`, main: `<path fill="${main}" d="M${top.join('L')}L${broken.length ? broken.join('L') + 'L' : ''}${low.reverse().join('L')}Z${crumbs}"/><path fill="${shade}" d="M${us.map((u, i) => edge(u, i, 1)).join('L')}L${inner.reverse().join('L')}Z${d}"/>` };
  }
  /** The stem between the sign and the root, and two leaves where they meet. */
  function crown(map, tone, from, to, big) {
    const [x, y] = map(lerp(from, to, 0.55), 0); const [x2, y2] = map(lerp(from, to, 0.55) + 1, 0); const way = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI;
    const leaf = 'M0 5C8-10 22-12 32-6C27 6 13 11 0 5Z';
    return `<path fill="${tone.paper}" d="${strip([map(from, 0), map(lerp(from, to, 0.3), 0.8), map(lerp(from, to, 0.7), -0.8), map(to, 0)], 0, 1, (t) => lerp(big * 7, big * 10, t))}"/><g fill="${tone.leaf}" transform="translate(${near(x)} ${near(y)}) rotate(${near(way)}) scale(${big})"><path transform="rotate(-128) scale(.74)" d="${leaf}"/><path transform="rotate(118) scale(.66 -.66)" d="${leaf}"/></g>`;
  }
  /** In two lines that are about as long. */
  const halves = (text) => { const words = text.split(' '); if (words.length < 2) return text; const parts = words.slice(1).map((_, i) => [words.slice(0, i + 1).join(' '), words.slice(i + 1).join(' ')]); const long = (p) => Math.max(p[0].length, p[1].length); return parts.reduce((best, p) => (long(p) <= long(best) ? p : best)).join('\n'); };
  const kindOf = (own, shape, seed) => shape ?? (own.includes(' + ') ? 'fork' : seed % 2 ? 'beet' : 'carrot');
  const seedOf = (text) => [...text].reduce((n, c) => (n * 31 + c.codePointAt(0)) % 9973, 7);

  /** Turns `host` into the plant of `text`. Lying: the sign, and the root beside it. Standing: the root below the sign. `goes` is where a lying root points: 1 to the right, -1 to the left. It returns what lets the plant grow out of a place. */
  function set(host, text, [own, caption, , shape], { standing, goes = 1, tone = 0, height = 70 }) {
    const c = TONES[tone % TONES.length]; const seed = seedOf(text); const kind = kindOf(own, shape, seed); const two = kind === 'fork'; const means = two ? own.split(' + ') : [own];
    host.classList.add('plant'); host.classList.toggle('standing', !!standing); if (two && !standing) height += height < 70 ? 13 : 8; host.style.setProperty('--paper', c.paper); host.style.removeProperty('height'); host.style.setProperty('--u', standing ? 1 : Math.max(0.78, height / 84)); host.setAttribute('aria-label', `${text}: ${caption} ${own}`);
    host.innerHTML = `<svg aria-hidden="true"></svg><span class="tag">${text}</span><span class="own cap">${two || standing ? halves(caption) : caption}</span>${means.map((x) => `<span class="own means">${x}</span>`).join('')}`;
    const [svg, tag, cap, ...words] = host.children; const W = host.clientWidth; const box = (e) => ({ w: e.offsetWidth, h: e.offsetHeight }); let k = 1; let H; let art; let at;
    host.classList.toggle('fork', two); if (standing && box(cap).w < W - 28) { cap.textContent = caption; if (box(cap).w > W - 28) cap.textContent = halves(caption); }
    for (let i = 0; i < 9; i++, k *= 0.93) { // smaller words, if there's no room
      host.style.setProperty('--k', k); const [t, s, ...m] = [tag, cap, ...words].map(box); at = [];
      if (standing) {
        const x = W / 2; const map = (u, v) => [x + v, u]; const start = t.h + 11; at.push([x, t.h / 2]);
        if (two) {
          const trunk = start + 15 + s.h; const part = W / 4; if (i < 8 && Math.max(m[0].w, m[1].w) > part * 2 - 21) continue; at.push([x, start + 15 + s.h / 2], [x - part, trunk + 10 + m[0].h / 2], [x + part, trunk + 10 + m[1].h / 2]); const full = trunk + 10 + m[0].h; H = full + 28;
          const legs = [-1, 1].map((q) => body(map, c, { from: start, full, end: q < 0 ? H : H - 8, half: part - 1.5, seed: seed + q, bend: q * 0.5, middle: (u) => q * part * lerp(0.62, 1, mild(clamp((u - trunk + 5) / 15))), dark: q > 0, hairs: 2 }));
          art = { crown: crown(map, c, t.h - 3, start + 7, 0.8), fine: legs.map((l) => l.fine).join(''), main: legs[1].main + legs[0].main }; break;
        }
        if (i < 8 && Math.max(s.w, m[0].w) > W - 26) continue; const full = start + 18 + s.h + m[0].h; const half = Math.min(W / 2 - 1, Math.max(38, Math.max(s.w, m[0].w) * 0.56 + 12)); H = full + 34; at.push([x - half * 0.05, start + 12 + s.h / 2], [x - half * 0.05, start + 12 + s.h + m[0].h / 2]);
        art = { crown: crown(map, c, t.h - 3, start + 6, 0.8), ...body(map, c, { from: start, full: full - 4, end: H, half, seed, kind, bend: seed % 3 ? 1 : -1 }) }; break;
      } else {
        H = height; const y = H / 2; const map = (u, v) => [goes > 0 ? u : W - u, y + v]; const put = (u, w) => (goes > 0 ? u + w / 2 : W - u - w / 2); const start = t.w + 22; at.push([put(0, t.w), y]);
        if (two) {
          const trunk = start + 24 + s.w; const part = H / 4; const wide = Math.max(m[0].w, m[1].w); const full = trunk + 14 + wide; if (i < 8 && full + 26 > W) continue; const end = Math.min(W, full + 92); at.push([put(start + 22, s.w), y], [put(trunk + 14, m[0].w), y - part], [put(trunk + 14, m[1].w), y + part]);
          const legs = [-1, 1].map((q) => body(map, c, { from: start, full: trunk + 14 + m[q < 0 ? 0 : 1].w, end: q < 0 ? end : lerp(full, end, 0.7), half: part - 1.2, seed: seed + q, bend: q * 0.4, middle: (u) => q * part * lerp(0.72, 1, mild(clamp((u - trunk + 10) / 22))), dark: q > 0, hairs: 2 }));
          art = { crown: crown(map, c, t.w - 3, start + 8, 1), fine: legs.map((l) => l.fine).join(''), main: legs[1].main + legs[0].main }; break;
        }
        const pad = kind === 'spindle' ? 34 : 24; const wide = Math.max(s.w, m[0].w); const full = start + pad + wide + 8; if (i < 8 && full + 34 > W) continue; const end = Math.min(W, full + (kind === 'beet' ? 130 : 112)); const half = Math.min(H / 2 - 1, (s.h + m[0].h) / 2 + H * 0.15); const all = s.h + m[0].h;
        at.push([put(start + pad, s.w), y - all / 2 + s.h / 2 - H * 0.03], [put(start + pad, m[0].w), y + all / 2 - m[0].h / 2 - H * 0.03]);
        art = { crown: crown(map, c, t.w - 3, start + 6, 1), ...body(map, c, { from: start, full, end, half, seed, kind, bend: seed % 3 ? 1 : -1 }) }; break;
      }
    }
    host.style.height = `${H}px`; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = `<g class="fine">${art.fine}</g><g class="main">${art.main}</g><g class="crown">${art.crown}</g>`;
    [tag, cap, ...words].forEach((e, i) => { const b = box(e); e.style.left = `${at[i][0] - b.w / 2}px`; e.style.top = `${at[i][1] - b.h / 2}px`; }); cut(tag, 17 + (seed % 60), 4);
    // The word goes from the middle of the button to its sign, and then the root pushes out of it.
    return (from) => { if (still) return; const t = box(tag); const origin = standing ? `${W / 2}px ${t.h}px` : `${goes > 0 ? t.w : W - t.w}px ${H / 2}px`; const small = standing ? 'scale(.35, 0)' : 'scale(0, .35)'; const run = (e, frames, delay, ms, easing) => e.animate(frames, { delay: delay / speed, duration: ms / speed, easing, fill: 'backwards' });
    run(tag, [{ transform: `translate(${from.x - at[0][0]}px, ${from.y - at[0][1]}px) scale(1.3)`, backgroundColor: '#ffffff', color: '#27123a' }, { transform: 'none' }], 0, from.ms, 'cubic-bezier(.3,.7,.3,1)'); const late = from.ms - 260;
    for (const [name, delay, ms] of [['crown', 130, 260], ['main', 190, 520], ['fine', 430, 380]]) { const g = svg.querySelector(`.${name}`); g.style.transformOrigin = origin; run(g, [{ transform: small }, { transform: 'none' }], delay + late, ms, 'cubic-bezier(.2,1.25,.45,1)'); }
    [cap, ...words].forEach((e, i) => run(e, [{ opacity: 0 }, { opacity: 1 }], 430 + late + i * 90, 220, 'ease-out')); };
  }
  /** The same plant's root when it stands in the ground, without words. The crown is at 0, 0. */
  function small(text, [own, , , shape], tone, wide, deep) {
    const c = TONES[tone % TONES.length]; const seed = seedOf(text); const kind = kindOf(own, shape, seed); const map = (u, v) => [v, u];
    if (kind !== 'fork') { const b = body(map, c, { from: 0, full: deep * 0.34, end: deep, half: wide / 2, seed, kind, bend: seed % 3 ? 1 : -1 }); return b.fine + b.main; }
    const legs = [-1, 1].map((q) => body(map, c, { from: 0, full: deep * 0.4, end: deep * (q < 0 ? 1 : 0.84), half: wide * 0.25, seed: seed + q, bend: q, middle: (u) => q * wide * lerp(0.17, 0.42, clamp(u / deep)), dark: q > 0, hairs: 2 })); return legs.map((l) => l.fine).join('') + legs[1].main + legs[0].main;
  }
  return { set, small, tone: (i) => TONES[i % TONES.length] };
})();
