// Real light for the cut paper. The game goes on drawing its flat shapes into the SVG. This file reads them and paints them again with WebGL, as sheets of paper that lie at different heights and are lit.
// The light is worked out for the whole picture in every frame with "holographic radiance cascades" (Freeman, Sannikov and Margel, 2025, arXiv 2505.02041): what glows sends out light, what's solid throws a soft shadow,
// and it costs the same however many lights there are. Where this can't run or is too slow, the SVG is simply shown as it is.
const Light = (() => {
  // ---- Shapes: from the text of a path to triangles ----
  /** Reads the path commands that the drawings use, and turns curves into short lines. */
  function contours(d, scale) {
    const list = []; const read_ = d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g) ?? []; let line = []; let i = 0; let c = ''; let [x, y, sx, sy, qx, qy] = [0, 0, 0, 0, 0, 0];
    const num = () => Number(read_[i++]); const bend = (at, long) => { const n = Math.max(3, Math.min(28, Math.ceil(Math.sqrt(long * scale) * 0.9))); for (let k = 1; k <= n; k++) line.push(...at(k / n)); };
    while (i < read_.length) {
      if (/[a-zA-Z]/.test(read_[i])) c = read_[i++]; const big = c.toUpperCase(); const [ox, oy] = c === big ? [0, 0] : [x, y];
      if (big === 'M') { x = sx = ox + num(); y = sy = oy + num(); line = [x, y]; list.push(line); c = c === 'M' ? 'L' : 'l'; }
      else if (big === 'L') { x = ox + num(); y = oy + num(); line.push(x, y); }
      else if (big === 'H') { x = ox + num(); line.push(x, y); }
      else if (big === 'V') { y = oy + num(); line.push(x, y); }
      else if (big === 'Q' || big === 'T') {
        const [x0, y0] = [x, y]; if (big === 'Q') { qx = ox + num(); qy = oy + num(); } else { qx = 2 * x - qx; qy = 2 * y - qy; } const [a, b] = [qx, qy]; x = ox + num(); y = oy + num(); const [x1, y1] = [x, y];
        bend((t) => { const u = 1 - t; return [u * u * x0 + 2 * u * t * a + t * t * x1, u * u * y0 + 2 * u * t * b + t * t * y1]; }, Math.hypot(a - x0, b - y0) + Math.hypot(x1 - a, y1 - b));
      } else if (big === 'C') {
        const [x0, y0, a, b, p, q] = [x, y, ox + num(), oy + num(), ox + num(), oy + num()]; x = ox + num(); y = oy + num(); const [x1, y1] = [x, y];
        bend((t) => { const u = 1 - t; return [u ** 3 * x0 + 3 * u * u * t * a + 3 * u * t * t * p + t ** 3 * x1, u ** 3 * y0 + 3 * u * u * t * b + 3 * u * t * t * q + t ** 3 * y1]; }, Math.hypot(a - x0, b - y0) + Math.hypot(p - a, q - b) + Math.hypot(x1 - p, y1 - q));
      } else if (big === 'Z') { x = sx; y = sy; } else i++;
    }
    return list;
  }
  /** Ear clipping: cuts one outline into triangles. The outlines are small, so the simple way is quick enough. `ids`: which point of the whole shape each of them is, when they aren't simply in a row. */
  function triangles(p, out, base, ids) {
    const id = (i) => (ids ? ids[i] : base + i);
    const n = p.length / 2; let area = 0; for (let i = 0, j = n - 1; i < n; j = i++) area += p[j * 2] * p[i * 2 + 1] - p[i * 2] * p[j * 2 + 1]; const way = area > 0 ? 1 : -1;
    const next = new Uint16Array(n); const prev = new Uint16Array(n); for (let i = 0; i < n; i++) { next[i] = (i + 1) % n; prev[i] = (i + n - 1) % n; }
    const side = (a, b, c) => ((p[b * 2] - p[a * 2]) * (p[c * 2 + 1] - p[a * 2 + 1]) - (p[b * 2 + 1] - p[a * 2 + 1]) * (p[c * 2] - p[a * 2])) * way;
    let i = 0; let left = n; let tries = 0;
    while (left > 3) {
      const a = prev[i]; const c = next[i]; const anyway = tries >= left; let ear = anyway || side(a, i, c) > 0; // an outline that crosses itself has no clean ears
      if (ear && !anyway) for (let k = next[c]; k !== a; k = next[k]) if (side(a, i, k) > 0 && side(i, c, k) > 0 && side(c, a, k) > 0) { ear = false; break; }
      if (ear) { out.push(id(a), id(i), id(c)); next[a] = c; prev[c] = a; left--; tries = 0; i = anyway ? c : next[c]; } else { tries++; i = c; }
    }
    out.push(id(prev[i]), id(i), id(next[i])); return way;
  }
  const turns = (p) => { let area = 0; for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) area += p[j] * p[i + 1] - p[i] * p[j + 1]; return area > 0 ? 1 : -1; };
  const holds = (p, x, y) => { let inside = false; for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) if (p[i + 1] > y !== p[j + 1] > y && x < ((p[j] - p[i]) * (y - p[i + 1])) / (p[j + 1] - p[i + 1]) + p[i]) inside = !inside; return inside; };
  /** A letter like o: an outline that lies in another one and runs the other way is a hole. The two are joined by a cut, and then it's one outline again. */
  function pierced(list, index, rings) {
    const ways = list.map(turns); const starts = []; let at = 0; for (const p of list) { starts.push(at); at += p.length / 2; }
    const home = list.map((p, i) => list.findIndex((q, j) => j !== i && ways[j] !== ways[i] && holds(q, p[0], p[1])));
    list.forEach((p, i) => {
      rings.push([starts[i], p.length / 2, home[i] < 0 ? ways[i] : -ways[i]]); if (home[i] >= 0) return; let ids = Array.from({ length: p.length / 2 }, (_, k) => k); let q = Array.from(p); ids = ids.map((k) => k + starts[i]);
      list.forEach((hole, h) => {
        if (home[h] !== i) return; let best = [Infinity, 0, 0]; for (let a = 0; a < q.length; a += 2) for (let b = 0; b < hole.length; b += 2) { const d = (q[a] - hole[b]) ** 2 + (q[a + 1] - hole[b + 1]) ** 2; if (d < best[0]) best = [d, a / 2, b / 2]; }
        const [, a, b] = best; const n = hole.length / 2; const round = Array.from({ length: n + 1 }, (_, k) => (b + k) % n); ids = [...ids.slice(0, a + 1), ...round.map((k) => k + starts[h]), ...ids.slice(a)]; q = [...q.slice(0, a * 2 + 2), ...round.flatMap((k) => [hole[k * 2], hole[k * 2 + 1]]), ...q.slice(a * 2)];
      });
      triangles(q, index, 0, ids);
    });
  }
  /** The points and triangles of a path, and where each of its outlines begins. `faces`: its triangles, when they were cut beforehand. */
  function mesh(d, scale = 1, faces = null) {
    const list = contours(d, scale).map((p) => { let n = p.length / 2; while (n > 2 && Math.abs(p[0] - p[n * 2 - 2]) + Math.abs(p[1] - p[n * 2 - 1]) < 1e-4) n--; return p.slice(0, n * 2); }).filter((p) => p.length > 5); const points = new Float32Array(list.reduce((sum, p) => sum + p.length, 0)); const index = []; const rings = []; let at = 0;
    for (const p of list) { points.set(p, at * 2); at += p.length / 2; }
    if (faces) { const way = turns(list[0]); at = 0; for (const p of list) { rings.push([at, p.length / 2, way]); at += p.length / 2; } return { points, index: faces, rings }; }
    if (list.length > 1 && list.some((p, i) => list.some((q, j) => i !== j && turns(p) !== turns(q) && holds(q, p[0], p[1])))) pierced(list, index, rings); else { at = 0; for (const p of list) { rings.push([at, p.length / 2, triangles(p, index, at)]); at += p.length / 2; } } return { points, index, rings };
  }
  /** The same for outlines that come as numbers, along one side and back along the other: like a ladder. */
  const ladders = []; const ladder = (n) => ladders[n] ??= (() => { const f = []; if (n === 3) return [0, 1, 2]; for (let i = 0; i < n / 2 - 1; i++) f.push(i, i + 1, n - 1 - i, i + 1, n - 2 - i, n - 1 - i); return f; })();
  function weave({ rings: list, faces }) {
    const rings = []; let at = 0; const one = list.length === 1; const points = one ? list[0] : new Float32Array(list.reduce((sum, p) => sum + p.length, 0)); const index = one ? faces ?? ladder(list[0].length / 2) : [];
    for (const p of list) { const n = p.length / 2; let area = 0; for (let i = 0, j = n * 2 - 2; i < n * 2; j = i, i += 2) area += p[j] * p[i + 1] - p[i] * p[j + 1]; rings.push([at, n, area > 0 ? 1 : -1]); if (!one) { points.set(p, at * 2); for (const k of ladder(n)) index.push(at + k); } at += n; } return { points, index, rings };
  }

  // ---- All the shapes of one frame, in the order in which they're painted ----
  const MOST = 32000; const floats = new Float32Array(MOST * 4); const ints = new Uint32Array(floats.buffer); const order = new Uint16Array(MOST * 4); let used = 0; let ends = 0; let hair = 0.5;
  // Big solid sheets are painted before everything else, the nearest one first: then the card knows what they cover and leaves it out. Their triangles fill `order` from its end, and every shape knows how many of them lie below it.
  let front = order.length; let layer = 0; let big_ = 1e4;
  const colors = new Map(); const rgb = (fill) => { let c = colors.get(fill); if (!c) { const n = parseInt(fill.slice(1), 16) || 0; c = fill.length === 4 ? [((n >> 8) & 15) * 17, ((n >> 4) & 15) * 17, (n & 15) * 17] : [n >> 16, (n >> 8) & 255, n & 255]; if (colors.size > 3000) colors.clear(); colors.set(fill, c); } return c; };
  const FLAT = { z: 0, glow: 0, solid: 0 }; const SAME = [1, 0, 0, 1, 0, 0]; let place_ = new Float32Array(4096);
  /** Adds a shape. m: where it is, as in SVG. z: how high the sheet lies, in pixels, up to 127. glow: how much light it gives. solid: how much light it stops. Both go from 0 to 1. */
  function add({ points, index, rings }, m, fill, alpha, { z, glow, solid }) {
    if (Math.abs(m[0] * m[3] - m[1] * m[2]) < 1e-5) return; // pressed flat: it hasn't begun to grow
    const n = points.length >> 1; const many = index.length; if (used + n * 2 > MOST || ends + many + n * 6 > front) return; const c = rgb(fill); const start = used; const [m0, m1, m2, m3, m4, m5] = m; const k = (m0 * m3 - m1 * m2 < 0 ? -2 : 2) * hair;
    if (place_.length < n * 2) place_ = new Float32Array(n * 3); const p = place_; let [x0, x1, y0, y1] = [1e9, -1e9, 1e9, -1e9]; for (let i = 0; i < n * 2; i += 2) { const a = points[i]; const b = points[i + 1]; const x = m0 * a + m2 * b + m4; const y = m1 * a + m3 * b + m5; p[i] = x; p[i + 1] = y; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 < 0 || y1 < 0 || x0 > W || y0 > H) return; const covers = alpha > 0.998 && layer < 255 && (Math.min(x1, W) - Math.max(x0, 0)) * (Math.min(y1, H) - Math.max(y0, 0)) > big_; if (covers) layer++;
    const color = c[0] | (c[1] << 8) | (c[2] << 16); const full = color | (Math.round(alpha * 255) << 24); const sheet = Math.round(z * 2) | (Math.round(glow * 255) << 8) | (Math.round(solid * 255) << 16) | (layer << 24);
    let f = used * 4;
    for (let r = 0; r < rings.length; r++) {
      const at = rings[r][0] * 2; const last = at + rings[r][1] * 2 - 2; const way = k * rings[r][2]; let x = p[last]; let y = p[last + 1]; let ux = x - p[last - 2]; let uy = y - p[last - 1]; let l = Math.sqrt(ux * ux + uy * uy) || 1; ux /= l; uy /= l; // the direction of the edge before
      let nextX = p[at]; let nextY = p[at + 1]; let vx = nextX - x; let vy = nextY - y; l = Math.sqrt(vx * vx + vy * vy) || 1; vx /= l; vy /= l;
      for (let i = at; i <= last; i += 2) { // each corner twice: a little inside, and a little outside where the sheet has faded out
        x = nextX; y = nextY; ux = vx; uy = vy; const j = i === last ? at : i + 2; nextX = p[j]; nextY = p[j + 1]; vx = nextX - x; vy = nextY - y; l = Math.sqrt(vx * vx + vy * vy) || 1; vx /= l; vy /= l;
        const nx = uy + vy; const ny = -(ux + vx); const s = way / Math.max(nx * nx + ny * ny, 0.5);
        floats[f] = x - nx * s; floats[f + 1] = y - ny * s; ints[f + 2] = full; ints[f + 3] = sheet; floats[f + 4] = x + nx * s; floats[f + 5] = y + ny * s; ints[f + 6] = color; ints[f + 7] = sheet; f += 8;
      }
      const a0 = start + at; const end = start + last; let e = ends; for (let a = a0; a <= end; a += 2) { const b = a === end ? a0 : a + 2; order[e] = a; order[e + 1] = a + 1; order[e + 2] = b; order[e + 3] = b; order[e + 4] = a + 1; order[e + 5] = b + 1; e += 6; } ends = e;
    }
    used += n * 2; if (covers) for (let i = 0; i < many; i++) order[--front] = start + index[i] * 2; else for (let i = 0; i < many; i++) order[ends++] = start + index[i] * 2;
  }
  /** Something that isn't made of shapes takes its place between them: `draw` paints it when everything before it has been painted. */
  let between = []; const insert = (draw) => between.push([ends, draw, layer]); const depth = (n) => 1 - (n + 0.5) / 128;
  const times = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  const turned = (degrees) => { const a = (degrees * Math.PI) / 180; return [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), 0, 0]; };
  function matrix(text) { let m = SAME; for (const [, what, inside] of text.matchAll(/(\w+)\(([^)]*)\)/g)) { const [a, b] = inside.split(/[\s,]+/).filter(Boolean).map(parseFloat); m = times(m, what === 'translate' ? [1, 0, 0, 1, a, b ?? 0] : what === 'scale' ? [a, 0, 0, b ?? a, 0, 0] : what === 'rotate' ? turned(a) : SAME); } return m; }
  const ROUND = mesh(`M1 0${Array.from({ length: 35 }, (_, i) => `L${Math.cos(((i + 1) * Math.PI) / 18).toFixed(4)} ${Math.sin(((i + 1) * Math.PI) / 18).toFixed(4)}`).join('')}Z`); const FINE = mesh(`M1 0${Array.from({ length: 119 }, (_, i) => `L${Math.cos(((i + 1) * Math.PI) / 60).toFixed(5)} ${Math.sin(((i + 1) * Math.PI) / 60).toFixed(5)}`).join('')}Z`); const SQUARE = mesh('M0 0L1 0L1 1L0 1Z');
  /** What app.js notes on an element when it changes it: $d, $fill, $transform and $fade. Drawings that come as text have only attributes, which are noted here once. */
  const note = (e) => { e.$kind = { g: 1, svg: 1, circle: 2, rect: 3 }[e.localName] ?? 4; for (const { name, value } of e.attributes) if (name === 'opacity') e.$fade ??= Number(value); else e['$' + name] ??= value; };
  /** Goes through a drawing the way a browser does. What a sheet is like stands in its own `paper`, or in that of the group it's in. */
  function read(e, m = SAME, alpha = 1, paper = FLAT, fill = '') {
    if (!e.$kind) note(e); if (e.$fade !== undefined) alpha *= e.$fade; if (alpha < 0.01) return; if (e.inserts) return e.inserts(alpha);
    const t = e.$transform; if (t) { if (e.$t !== t) { e.$t = t; e.$m = matrix(t); } m = times(m, e.$m); } fill = e.$fill || fill; paper = e.paper ?? paper; const kind = e.$kind;
    if (kind === 1) { for (let c = e.firstElementChild; c; c = c.nextElementSibling) read(c, m, alpha, paper, fill); return; } if (!fill || fill === 'none') return;
    if (kind === 2) { const r = Number(e.$r); return add(r * Math.abs(m[0]) > 60 ? FINE : ROUND, times(m, [r, 0, 0, r, 0, 0]), fill, alpha, paper); } if (kind === 3) return add(SQUARE, [W, 0, 0, H, 0, 0], fill, alpha, paper);
    const d = e.$d; if (!d || d.rings?.length === 0) return; const big = Math.max(0.05, Math.sqrt(m[0] * m[0] + m[1] * m[1])); if (e.$of !== d || big > e.$big * 2) { e.$of = d; e.$big = big; e.$mesh = typeof d === 'string' ? mesh(d, big) : weave(d); } add(e.$mesh, m, fill, alpha, paper); // what has grown gets finer curves
  }

  // ---- The programs that run on the graphics card ----
  const HEAD = '#version 300 es\nprecision highp float; precision highp int; precision highp sampler2D;\n'; const WHOLE = '#version 300 es\nvoid main(){ vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p*2. - 1., 0., 1.); }';
  /** What the cascades have in common. A texture holds two opposite directions, one above the other. T: what a short ray meets on its way. R: the light that comes in through a narrow cone. */
  const RAYS = `uniform ivec4 dim; uniform int flip; ivec2 at(int m, int c, int k, int M){ return ivec2(k*M + m, c + (flip == 1 ? dim.y : 0)); } int probes(int n){ return ((dim.x - 1) >> n) + 1; }
    vec4 merge(vec4 a, vec4 b){ return vec4(a.rgb + a.a*b.rgb, a.a*b.a); } ivec2 f; int m, k, c, s; void here_(){ f = ivec2(gl_FragCoord.xy); m = f.x % dim.z; k = f.x/dim.z; c = f.y - (flip == 1 ? dim.y : 0); }`;
  const SRGB = 'vec3 lin(vec3 c){ return c*(c*(c*.305306 + .682171) + .012523); } vec3 srgb(vec3 c){ return max(1.055*pow(max(c, 0.), vec3(.4166667)) - .055, 0.); } vec3 fast(vec3 c){ vec3 a = sqrt(max(c, 0.)), b = sqrt(a), d = sqrt(b); return max(.585122381*a + .783140355*b - .368262736*d, 0.); }'; // paper that isn't lit has exactly the color of the flat drawing
  /** A piece of the picture that has a program of its own. `at` is the place in the piece, and the two rows say where it lies. It writes the same three things about a sheet as the shapes do. */
  const PIECE = '#version 300 es\nprecision highp float; uniform vec2 size; uniform float before; uniform vec4 box; uniform vec3 row0, row1; out vec2 at; void main(){ at = mix(box.xy, box.zw, vec2(gl_VertexID & 1, gl_VertexID >> 1)); vec3 p = vec3(at, 1.); gl_Position = vec4(vec2(dot(row0, p), dot(row1, p))/size*2. - 1., before, 1.); }';
  const SHEET = `${SRGB} in vec2 at; uniform vec2 high; uniform float alpha; layout(location = 0) out vec4 a; layout(location = 1) out vec4 b; layout(location = 2) out vec4 c; void sheet_(vec3 ink, float z, float glow, float solid, float much){ vec3 l = lin(ink); a = vec4(l*(1. - smoothstep(0., .3, glow)), much); b = vec4(z*2./255., glow, solid, much); c = vec4(l*glow, much); }`;
  const SHAPE = `#version 300 es\nprecision highp float; ${SRGB} layout(location = 0) in vec2 at; layout(location = 1) in vec4 ink; layout(location = 2) in vec4 sheet; uniform vec2 size; out vec4 color, kind, flame; void main(){ float own = smoothstep(0., .3, sheet.y); vec3 c = lin(ink.rgb); color = vec4(c*(1. - own), ink.a); kind = vec4(sheet.xyz, ink.a); flame = vec4(c*sheet.y, ink.a); gl_Position = vec4(at/size*2. - 1., 1. - (sheet.w*255. + .5)/128., 1.); }`;
  const SHADERS = {
    // Letters that turn into others. Every piece knows how far each point is from its edge, in its old and in its new shape. In between the distances are mixed, and pieces that come close to each other run together like drops.
    letters: [PIECE, `${SHEET} uniform sampler2D field; uniform int many; uniform vec4 boxA[14], boxB[14], cellA[14], cellB[14], move[14], pane; uniform vec3 ink, lit; uniform float reach, drop, sharp;
      float far(vec2 q, vec4 cell, float there){ return there < .5 ? -.45*reach : (texture(field, mix(cell.xy, cell.zw, q)).r - .5)*2.*reach; }
      void main(){ float sum = 0.; for (int i = 0; i < many; i++) { vec4 m = move[i], r = mix(boxA[i], boxB[i], m.x); vec2 q = (at - r.xy - vec2(0., m.y))/r.zw, in_ = clamp(q, 0., 1.); float d = mix(far(in_, cellA[i], m.z), far(in_, cellB[i], m.w), m.x) - length((q - in_)*r.zw); sum += exp(drop*d); }
        float d = log(max(sum, 1e-30))/drop; vec2 e = min(at - pane.xy, pane.zw - at); float much = smoothstep(-.6, .6, d*sharp)*alpha; if (much < .004) discard; sheet_(mix(ink, lit, smoothstep(-.5, .5, min(e.x, e.y))), high.x, high.y, .3, much); }`],
    // The same with one piece for each letter, which has its own place, color and light.
    glyphs: [`#version 300 es\nprecision highp float; uniform vec2 size; uniform float before; uniform vec4 boxA[12], boxB[12], cellA[12], cellB[12], rows[24], look[12], inks[12]; out vec2 at; flat out vec4 r, a_, b_, l_; flat out vec3 i_;
      void main(){ int i = gl_InstanceID; vec4 A = boxA[i], B = boxB[i]; at = mix(min(A.xy, B.xy), max(A.xy + A.zw, B.xy + B.zw), vec2(gl_VertexID & 1, gl_VertexID >> 1)); l_ = look[i]; r = mix(A, B, l_.x); a_ = cellA[i]; b_ = cellB[i]; i_ = inks[i].rgb; vec3 p = vec3(at, 1.); gl_Position = vec4(vec2(dot(rows[i*2].xyz, p), dot(rows[i*2 + 1].xyz, p))/size*2. - 1., before, 1.); }`,
      `${SHEET} uniform sampler2D field; uniform float sharp; flat in vec4 r, a_, b_, l_; flat in vec3 i_;
      void main(){ vec2 q = (at - r.xy)/r.zw, in_ = clamp(q, 0., 1.); float d = (mix(texture(field, mix(a_.xy, a_.zw, in_)).r, texture(field, mix(b_.xy, b_.zw, in_)).r, l_.x) - .5)*2.*l_.w - length((q - in_)*r.zw); float much = smoothstep(-.6, .6, d*sharp)*l_.z; if (much < .004) discard; sheet_(i_, high.x, l_.y, .3, much); }`],
    // Loose soil: every cell of the grid that isn't empty is a crumb, with its own corners, height and tone.
    soil: [PIECE, `${SHEET} uniform sampler2D grid; uniform vec2 cells; uniform vec3 deep, pale; uniform float cell;
      void main(){ vec2 p = at/cell, f = floor(p); float best = -1., much = 0., tone = 0.; for (int i = 0; i < 9; i++) { vec2 c = f + vec2(i % 3, i/3) - 1.; if (c.x < 0. || c.y < 0. || c.x >= cells.x || c.y >= cells.y) continue; vec2 g = texelFetch(grid, ivec2(c), 0).rg; if (g.r < .5) continue; float s = g.g, u = fract(s*7.13), v = fract(s*13.7); vec2 w = p - c - .5 - (vec2(u, v) - .5)*.7; float a = atan(w.y, w.x), r = (.62 + .5*u)*(1. + .16*cos(a*(3. + floor(v*3.)) + s*40.)), k = smoothstep(0., .22, r - length(w)); if (k > .02 && s > best) { best = s; much = max(much, k); tone = s + (r - length(w))*.25; } }
        if (much < .01) discard; sheet_(mix(deep, pale, clamp(tone, 0., 1.)), high.x + best*6., 0., .5, much*alpha); }`],
    paper: [SHAPE, `in vec4 color, kind, flame; layout(location = 0) out vec4 a; layout(location = 1) out vec4 b; layout(location = 2) out vec4 c; void main(){ a = color; b = kind; c = flame; }`],
    solid: [SHAPE, `in vec4 color, kind, flame; layout(location = 0) out vec4 a; layout(location = 1) out vec4 b; layout(location = 2) out vec4 c; void main(){ a = vec4(color.rgb, 0.); b = kind; c = flame; }`], // no letter: see `marks`
    // What gives light and what stops it, on a coarse grid. Small lights that aren't shapes (a spark, the light at the pointer) are added here.
    scene: [WHOLE, `uniform sampler2D flame, sheet, words; uniform vec2 size, cells, mist; uniform float ground, cell, said; uniform vec4 spot[12], tint[12]; uniform int spots; out vec4 o;
      void main(){ vec2 p = gl_FragCoord.xy/cells*size; vec4 s = vec4(0.); for (int i = 0; i < 9; i++) { vec2 uv = (p + (vec2(i % 3, i/3) - 1.)*cell/3.)/size; vec3 k = texture(sheet, uv).xyz; float thick = (k.z + texture(words, uv).r*said)*.14*cell; s += vec4(texture(flame, uv).rgb*3.*(thick + .012*cell), thick); }
        s /= 9.; s.a += mix(mist.x, mist.y, smoothstep(-4., 8., p.y - ground))*cell;
        for (int i = 0; i < spots; i++) { float r = spot[i].z; s.rgb += tint[i].rgb*spot[i].w*pow(max(0., 1. - length(p - spot[i].xy)/r), 1.5)*1.6; } o = s; }`],
    trace: [WHOLE, `${RAYS} uniform sampler2D scene; uniform int axis; out vec4 o; vec4 seg(vec4 s, float d){ float t = exp(-s.a*d); return vec4(s.a > 1e-5 ? s.rgb/s.a*(1. - t) : s.rgb*d, t); }
      vec4 look(vec2 p){ if (p.x > float(dim.x) - .5 || p.y < -.5 || p.y > float(dim.y) - .5) return vec4(0.); if (flip == 1) p.x = float(dim.x) - 1. - p.x; if (axis == 1) p = p.yx; return textureLod(scene, (p + .5)/vec2(textureSize(scene, 0)), 0.); }
      void main(){ here_(); s = 1 << dim.w; vec2 p = vec2(m << dim.w, c), v = vec2(s, 2*k - s)/float(s); float d = length(v); vec4 r = vec4(0., 0., 0., 1.); for (int i = 0; i <= 4; i++) { if (i > s) break; r = merge(r, seg(look(p + v*float(i)), d*(i == 0 || i == s ? .5 : 1.))); } o = r; }`],
    up: [WHOLE, `${RAYS} uniform sampler2D prev; out vec4 o; int M; vec4 T(int m, int c, int k){ if (m >= M || c < 0 || c >= dim.y) return vec4(0., 0., 0., 1.); return texelFetch(prev, at(m, c, k, M), 0); }
      void main(){ here_(); M = probes(dim.w - 1); s = 1 << (dim.w - 1); int q = k >> 1, a = 2*m, b = 2*m + 1, d = c + 2*q - s; if ((k & 1) == 0) o = merge(T(a, c, q), T(b, d, q)); else o = .5*(merge(T(a, c, q), T(b, d, q + 1)) + merge(T(a, c, q + 1), T(b, d + 2, q))); }`],
    down: [WHOLE, `${RAYS} uniform sampler2D near, next, far; uniform int last; out vec4 o; int M; float arc(float x){ float q = x*x; return x*(.999866 + q*(-.3302995 + q*(.180141 + q*(-.085133 + q*.0208351)))); } bool out_(int m, int c, int M){ return m >= M || c < 0 || c >= dim.y; }
      vec4 T0(int m, int c, int k){ return out_(m, c, dim.z) ? vec4(0., 0., 0., 1.) : texelFetch(near, at(m, c, k, dim.z), 0); } vec4 T1(int m, int c, int k){ return last == 1 || out_(m, c, M) ? vec4(0., 0., 0., 1.) : texelFetch(next, at(m, c, k, M), 0); }
      vec3 R(int m, int c, int j){ return last == 1 || out_(m, c, M) ? vec3(0.) : texelFetch(far, at(m, c, j, M), 0).rgb; }
      void main(){ here_(); M = probes(dim.w + 1); s = 1 << dim.w; float w = float(2*s); vec3 sum = vec3(0.);
        for (int h = 0; h < 2; h++) { int j = 2*k + h, e = k + h; float a = 2.*float(j)/w - 1., cone = arc(2./(w*(1. + a*(a + 2./w)))); /* between two neighbors */
          if ((m & 1) == 1) { vec4 t = T0(m, c, e); sum += t.rgb*cone + t.a*R((m + 1) >> 1, c + 2*e - s, j); } else { vec4 t = T1(m >> 1, c, 2*e); sum += .5*(R(m >> 1, c, j) + t.rgb*cone + t.a*R((m >> 1) + 1, c + 2*(2*e - s), j)); } } o = vec4(sum, 1.); }`],
    // The four directions together, and where most of the light comes from. A small blur takes away the checkerboard that the cascades leave.
    gather: [WHOLE, `uniform sampler2D rx, ry, scene, sheet, words; uniform ivec2 grid; uniform float said; layout(location = 0) out vec4 o; layout(location = 1) out vec4 way; vec3 get(sampler2D t, int a, int c, int A, int C, int f){ return a >= A ? vec3(0.) : texelFetch(t, ivec2(a, c + f*C), 0).rgb; }
      void main(){ ivec2 q = ivec2(gl_FragCoord.xy); int W = grid.x, H = grid.y; vec3 e = vec3(0.), l = e, d = e, u = e; float all = 0.;
        for (int i = 0; i < 9; i++) { ivec2 n = ivec2(i % 3, i/3) - 1, p = clamp(q + n, ivec2(0), grid - 1); float w = float((2 - abs(n.x))*(2 - abs(n.y))); all += w; e += w*get(rx, p.x + 1, p.y, W, H, 0); l += w*get(rx, W - p.x, p.y, W, H, 1); d += w*get(ry, p.y + 1, p.x, H, W, 0); u += w*get(ry, H - p.y, p.x, H, W, 1); }
        const vec3 Y = vec3(.3, .6, .1); vec2 uv = gl_FragCoord.xy/vec2(grid), px = .55/vec2(grid); float z = 0.; for (int i = 0; i < 9; i++) { ivec2 n = ivec2(i % 3, i/3) - 1; z += (texture(sheet, uv + vec2(n)*px).x + texture(words, uv + vec2(n)*px).r*said*.09)*float((2 - abs(n.x))*(2 - abs(n.y))); } z *= 127.5/16.;
        o = vec4((e + l + d + u)/all, 1. - clamp(texelFetch(scene, q, 0).a*.9, 0., .96)); way = vec4(dot(e - l, Y)/all, dot(d - u, Y)/all, z, 1.); }`],
    // A wide blur: the soft shadow of a higher sheet, and for what's solid the light from beside it
    blur: [WHOLE, `uniform sampler2D light, way; uniform vec2 go; uniform int first; layout(location = 0) out vec4 a; layout(location = 1) out vec4 b;
      void main(){ vec2 px = 1./vec2(textureSize(light, 0)), uv = gl_FragCoord.xy*px; a = b = vec4(0.); float all = 0.; for (int i = -6; i <= 6; i++) { float x = float(i), w = exp(-x*x/13.); vec2 q = uv + go*px*x*1.7; vec4 l = texture(light, q); if (first == 1) l.rgb *= l.a; a += w*l; b += w*texture(way, q); all += w; } a /= all; b /= all; }`],
    // The picture: every sheet in its own color, with the light that reaches it, the shadow of what lies above it, the grain of the paper and an edge that has been cut
    show: [WHOLE, `${SRGB} uniform sampler2D ink, sheet, flame, light, way, wideLight, wideWay, tile; uniform vec2 size; uniform float ground, scale, seed; uniform vec3 above, below, raised; uniform vec4 gain; uniform vec3 hole, dots; uniform float lamp, tame; out vec4 o; float two(vec2 a){ a = floor(a); return fract(a.x*.5 + a.y*a.y*.75); } float bayer(vec2 a){ return two(a) + two(a*.5)*.25 + two(a*.25)*.0625; }
      void main(){ vec2 px = vec2(gl_FragCoord.x, size.y*scale - gl_FragCoord.y)/scale, place = floor(px/3.); float coarse = dots.z*clamp((px.y - dots.x)/dots.y, 0., 1.), dot_ = 0.; if (coarse > 0.) { vec2 mid = (place + .5)*3.; float over = texture(sheet, px/size).x; for (int i = 0; i < 4; i++) over = max(over, texture(sheet, (mid + vec2(i % 2, i/2)*9. - 4.5)/size).x); coarse *= step(over*127.5, 50.); dot_ = step(bayer(place) + .008, coarse); px = mix(px, mid, dot_); } vec2 uv = px/size, one = 1./size; // where nobody wrote anything down the picture falls apart into dots, the deeper the more of them (Bayer, 1973)
        vec4 ink_ = texture(ink, uv); vec3 color = ink_.rgb; vec4 k = texture(sheet, uv); float z = k.x*127.5, under = max(smoothstep(-3., 9., px.y - ground), smoothstep(-1., 1., hole.z - length(px - hole.xy))); // the map lies deep in the ground
        vec4 near = texture(light, uv), wide = texture(wideLight, uv), w = texture(way, uv), ww = texture(wideWay, uv); vec3 beside = wide.rgb/max(wide.a, .06); vec3 e = mix(near.rgb, beside, smoothstep(.1, .6, k.z)*.85); const vec3 Y = vec3(.3, .6, .1); e = mix(e, vec3(dot(e, Y)*1.35), tame);
        vec2 to = mix(w.xy, ww.xy, .5); to /= length(to) + .12; vec2 lean = to + vec2(-.25, -.45)*(1. - under); lean /= length(lean) + 1e-4; // where no light arrives it comes from nowhere
        float high = texture(wideWay, uv + lean*9.*one).z - z, close = texture(way, uv + lean*3.5*one).z - z; float shade = 1. - .42*(1. - exp(-max(high - .4, 0.)/10.)) - .3*(1. - exp(-max(close - .3, 0.)/6.)); float low = 1. - mix(.22, .4, under)*(1. - exp(-max(ww.z - z - .3, 0.)/7.)); // a sheet that lies lower than what's around it
        float x0 = texture(sheet, uv - vec2(one.x, 0.)).x, x1 = texture(sheet, uv + vec2(one.x, 0.)).x, y0 = texture(sheet, uv - vec2(0., one.y)).x, y1 = texture(sheet, uv + vec2(0., one.y)).x; vec2 slope = vec2(x1 - x0, y1 - y0)*127.5; float top = smoothstep(.2, 2., z - (x0 + x1 + y0 + y1)*31.875);
        float rim = clamp(dot(-slope, lean)/7., -1., 1.)*top; vec4 grain = textureLod(tile, px/512., 0.), more = textureLod(tile, px.yx/1130. + .37, 0.); vec2 n = (grain.xy + more.xy - 1.);
        float ink_black = step(.002, k.y)*step(k.y, .006), card = step(51., z)*step(z, 58.); // black paint, as dark as it can be; and buttons and signs of the family: always bright, and smoother
        float bump = dot(n, lean)*mix(mix(.16, .55, under), .1, card) + (grain.z - .5)*.10 + (more.w - .5)*.10*(1. - card*.6);
        vec3 lit = mix(mix(above, mix(below, raised, smoothstep(27., 31., z)), under), vec3(.95, .94, .93), card)*shade*low + e*mix(gain.x, gain.y, under)*mix(shade*low, 1., .4)*(1. - .68*max(step(64.6, z)*step(z, 67.), step(57.8, z)*step(z, 58.2))); vec3 c = color*lit*(1. + bump + rim*mix(.22, .6, under));
        vec3 fire = texture(flame, uv).rgb; float peak = max(fire.r, max(fire.g, fire.b)) + 1e-4, own = min(1., peak/lamp); c += mix(e, dot(e, Y)*vec3(1.35, .78, .3), .6)*mix(gain.z, gain.w*mix(.25, 1., smoothstep(12., 24., z)), under)*(1. + bump*1.6)*mix(shade, 1., .3)*(1. - own)*(1. - .82*ink_black); // dust in the air, and in the soil, that catches the light
        // What gives light is brightest where there's most of it around, and gets deeper in color towards its edge, like a paper lantern.
        if (peak > .0015) { float much = max(dot(near.rgb, Y)/max(dot(fire/peak, Y)*lamp*18.85, 1e-3), smoothstep(55., 60., z)*.9); vec3 hue = fire/peak, paper = mix(pow(hue, vec3(1.6))*.92, hue*1.04, smoothstep(.3, .85, much)); c += mix(paper, mix(hue, vec3(1., .95, .75), .3)*1.25, smoothstep(.8, 1.9, much)*own*own)*mix(peak, .84 + .24*peak, own*own)*(1. + (grain.z - .5)*.3 + (more.w - .5)*.3 + rim*.25); }
        float most = max(c.r, max(c.g, c.b)); if (most > .78) { float to_ = .78 + .22*(1. - exp(-(most - .78)/.22)); c = mix(c*to_/most, vec3(1., .93, .72)*to_, clamp((most - 1.)*.14, 0., .6)); } c = fast(c); if (ink_.a > 0.) c = mix(c, srgb(color), ink_.a); if (dot_ > 0.) { float peak_ = max(c.r, max(c.g, c.b)) + 1e-4, q = floor(peak_*7. + bayer(place + 3.))/7.; c *= mix(1., max(q, .04)/peak_, .85); } float r = fract(52.9829189*fract(dot(gl_FragCoord.xy + seed*5.588238, vec2(.06711056, .00583715)))); o = vec4(c + (r - .5)/200., 1.); }`],
  };

  /** Runs one of those programs in its place. */
  let deep = 0; function piece(name, box, m, set) { const P = programs[name]; g.useProgram(P.p); g.bindVertexArray(bare); g.uniform2f(P.u.size, W, H); g.uniform1f(P.u.before, deep); g.uniform4f(P.u.box, ...box); g.uniform3f(P.u.row0, m[0], m[2], m[4]); g.uniform3f(P.u.row1, m[1], m[3], m[5]); set(P.u, P); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); }
  const shade = (fill) => rgb(fill).map((x) => x / 255); let age = 0; // goes up when the graphics card has forgotten everything
  /** A small picture made of numbers, 1 or 2 for each point. `old` is what this function returned the last time, and is used again when it still fits. */
  function numbers(old, data, w, h, each, filter) {
    if (!old || old.age !== age || old.w !== w || old.h !== h) { if (old && old.age === age) g.deleteTexture(old.x); old = { age, w, h, x: texture(w, h, each === 2 ? g.RG8 : g.R8, filter) }; }
    g.bindTexture(g.TEXTURE_2D, old.x); g.pixelStorei(g.UNPACK_ALIGNMENT, 1); g.texSubImage2D(g.TEXTURE_2D, 0, 0, 0, w, h, each === 2 ? g.RG : g.RED, g.UNSIGNED_BYTE, data); g.pixelStorei(g.UNPACK_ALIGNMENT, 4); return old;
  }
  /** Is what's painted now a letter? Those keep their own color, and the alpha of the picture remembers where they are. Every sheet that's laid over them covers that too. */
  const marks = (yes) => g.blendFuncSeparate(g.SRC_ALPHA, g.ONE_MINUS_SRC_ALPHA, yes ? g.ONE : g.ZERO, g.ONE_MINUS_SRC_ALPHA);
  /** Letters on their way from one word to another; letters.js says where every piece is. */
  function letters({ field, box, m, many, boxA, boxB, cellA, cellB, move, pane, ink, lit, reach, drop, z, glow = 0, alpha }) {
    insert(() => { if (!field.texture || field.texture.age !== age) field.texture = numbers(field.texture, field.data, field.w, field.h, 1, g.LINEAR);
      marks(true); piece('letters', box, m, (u, P) => { bind(P, 'field', 0, field.texture.x); g.uniform1i(u.many, many); for (const [k, v] of Object.entries({ boxA, boxB, cellA, cellB, move })) g.uniform4fv(u[k], v); g.uniform4f(u.pane, ...pane); g.uniform3f(u.ink, ...shade(ink)); g.uniform3f(u.lit, ...shade(lit)); g.uniform1f(u.reach, reach); g.uniform1f(u.drop, drop); g.uniform1f(u.sharp, scale); g.uniform1f(u.alpha, alpha); g.uniform2f(u.high, z, glow); }); marks(false); });
  }
  /** Letters that stand by themselves and melt, all in one go. They're sheets of their own, which can give light. */
  function glyphs(field, list, z) {
    insert(() => { if (!field.texture || field.texture.age !== age) field.texture = numbers(field.texture, field.data, field.w, field.h, 1, g.LINEAR);
      const P = programs.glyphs; const u = P.u; g.useProgram(P.p); g.bindVertexArray(bare); bind(P, 'field', 0, field.texture.x); g.uniform2f(u.size, W, H); g.uniform1f(u.before, deep); g.uniform2f(u.high, z, 0); g.uniform1f(u.sharp, scale); for (const k of ['boxA', 'boxB', 'cellA', 'cellB', 'rows', 'look', 'inks']) { const all = []; for (const x of list) all.push(...x[k]); g.uniform4fv(u[k], all); } g.drawArraysInstanced(g.TRIANGLE_STRIP, 0, 4, list.length); });
  }
  /** Loose soil; dig.js moves it. */
  function soil(s, alpha) {
    const m = [1, 0, 0, 1, s.x, s.y]; insert(() => { if (!s.texture || s.texture.age !== age || s.fresh) { s.texture = numbers(s.texture, s.data, s.w, s.h, 2, g.NEAREST); s.fresh = false; }
      piece('soil', [0, 0, s.w * s.cell, s.h * s.cell], m, (u, P) => { bind(P, 'grid', 0, s.texture.x); g.uniform2f(u.cells, s.w, s.h); g.uniform3f(u.deep, ...shade(s.deep)); g.uniform3f(u.pale, ...shade(s.pale)); g.uniform1f(u.cell, s.cell); g.uniform1f(u.alpha, alpha); g.uniform2f(u.high, s.z, 0); }); });
  }

  let g = null; let bare = null; let canvas; let ready = false; let programs = {}; let groups = []; let t = {}; let array; let vertices; let indices; let tile; let [W, H, scale, cell, w, h, dense] = [0, 0, 1, 4, 0, 0, 1]; let made = ''; let level = 0; let failed = false; let text = null; let said = 0;
  const compile = ([vs, fs]) => { const p = g.createProgram(); for (const [type, text] of [[g.VERTEX_SHADER, vs], [g.FRAGMENT_SHADER, HEAD + fs]]) { const s = g.createShader(type); g.shaderSource(s, text); g.compileShader(s); g.attachShader(p, s); } g.linkProgram(p); return { p, u: {} }; };
  function finish() { for (const [name, P] of Object.entries(programs)) { if (!g.getProgramParameter(P.p, g.LINK_STATUS)) throw new Error(`${name}: ${g.getProgramInfoLog(P.p)} ${g.getAttachedShaders(P.p).map((s) => g.getShaderInfoLog(s)).join(' ')}`); for (let i = 0; i < g.getProgramParameter(P.p, g.ACTIVE_UNIFORMS); i++) { const n = g.getActiveUniform(P.p, i).name; P.u[n.replace('[0]', '')] = g.getUniformLocation(P.p, n); } } }
  const texture = (tw, th, format, filter) => { const x = g.createTexture(); g.bindTexture(g.TEXTURE_2D, x); g.texStorage2D(g.TEXTURE_2D, 1, format, tw, th); for (const [k, v] of [[g.TEXTURE_MIN_FILTER, filter], [g.TEXTURE_MAG_FILTER, filter], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v); return x; };
  function target(tw, th, formats, filter = g.LINEAR) { const f = g.createFramebuffer(); const list = formats.map((x) => texture(tw, th, x, filter)); g.bindFramebuffer(g.FRAMEBUFFER, f); list.forEach((x, i) => g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0 + i, g.TEXTURE_2D, x, 0)); g.drawBuffers(list.map((_, i) => g.COLOR_ATTACHMENT0 + i)); if (g.checkFramebufferStatus(g.FRAMEBUFFER) !== g.FRAMEBUFFER_COMPLETE) throw new Error('this target can’t be drawn to'); return { f, t: list, w: tw, h: th }; }
  const deepened = (x) => { x.deep = g.createRenderbuffer(); g.bindRenderbuffer(g.RENDERBUFFER, x.deep); g.renderbufferStorage(g.RENDERBUFFER, g.DEPTH_COMPONENT16, x.w, x.h); g.framebufferRenderbuffer(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.RENDERBUFFER, x.deep); return x; };
  const drop = (x) => { g.deleteFramebuffer(x.f); if (x.deep) g.deleteRenderbuffer(x.deep); x.t.forEach((y) => g.deleteTexture(y)); };
  const probes = (A, n) => ((A - 1) >> n) + 1;
  /** Everything whose size depends on the window. The grid for the light has one cell for every few pixels. */
  function make() {
    const key = `${W} ${H} ${dense} ${level}`; if (made === key) return false; made = key; for (const x of Object.values(t)) drop(x); for (const G of groups) [...G.T, ...G.R].forEach(drop);
    const wide = W >= 800; scale = Math.min([2, 1.5, 1, 0.75][level], dense) * (level === 3 && dense <= 1 ? 0.75 : 1); cell = (wide ? 4 : 3.2) * [1, 1.35, 1.8, 2.3][level]; w = Math.round(W / cell); h = Math.round(H / cell); const [pw, ph] = [Math.round(W * scale), Math.round(H * scale)]; canvas.width = pw; canvas.height = ph;
    const F = g.RGBA16F; const I = g.RGBA8; hair = 0.5 / scale; big_ = W * H * 0.01; t = { paper: deepened(target(pw, ph, [g.SRGB8_ALPHA8, I, g.SRGB8_ALPHA8])), scene: target(w, h, [F]), light: target(w, h, [F, F]), blur: target(w, h, [F, F]), wide: target(w, h, [F, F]) };
    groups = [[w, h, 0], [h, w, 1]].map(([A, C, axis]) => { const N = Math.ceil(Math.log2(A)); const most = Math.max(...Array.from({ length: N }, (_, n) => (1 << n) * probes(A, n))); return { A, C, axis, N, T: Array.from({ length: N }, (_, n) => target(((1 << n) + 1) * probes(A, n), 2 * C, [F], g.NEAREST)), R: [0, 1].map(() => target(most, 2 * C, [F], g.NEAREST)) }; }); return true;
  }
  /** The grain of the paper: fibers that lie on each other. Red and green say how the surface leans, blue how high it is, and alpha has larger, softer patches. */
  function fibers() {
    const n = 512; const c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d', { willReadFrequently: true }); let s = 9; const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; x.fillStyle = '#808080'; x.fillRect(0, 0, n, n);
    for (let i = 0; i < 2600; i++) { const [px, py, a, long, curl] = [r() * n, r() * n, r() * 6.3, 8 + r() * 34, (r() - 0.5) * 22]; x.strokeStyle = r() < 0.5 ? '#fff' : '#000'; x.globalAlpha = 0.05 + r() * 0.13; x.lineWidth = 0.7 + r() * 1.5; for (const ox of [-n, 0, n]) for (const oy of [-n, 0, n]) { if (px + ox < -50 || px + ox > n + 50 || py + oy < -50 || py + oy > n + 50) continue; const [u, v] = [px + ox, py + oy]; x.beginPath(); x.moveTo(u, v); x.quadraticCurveTo(u + Math.cos(a) * long * 0.5 - Math.sin(a) * curl, v + Math.sin(a) * long * 0.5 + Math.cos(a) * curl, u + Math.cos(a) * long, v + Math.sin(a) * long); x.stroke(); } }
    const d = x.getImageData(0, 0, n, n).data; const out = new Uint8Array(n * n * 4); const at = (i, j) => d[(((j + n) % n) * n + ((i + n) % n)) * 4]; const cells = [5, 11, 23].map((k) => ({ k, v: Array.from({ length: k * k }, r) })); const soft = (q) => q * q * (3 - 2 * q);
    const patch_ = (i, j) => cells.reduce((sum, { k, v }, q) => { const [a, b] = [(i / n) * k, (j / n) * k]; const [i0, j0] = [Math.floor(a), Math.floor(b)]; const [f, e] = [soft(a - i0), soft(b - j0)]; const p = (o, u) => v[((j0 + u) % k) * k + ((i0 + o) % k)]; return sum + ((p(0, 0) * (1 - f) + p(1, 0) * f) * (1 - e) + (p(0, 1) * (1 - f) + p(1, 1) * f) * e) * [0.5, 0.3, 0.2][q]; }, 0);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const k = (j * n + i) * 4; out[k] = Math.max(0, Math.min(255, 128 + (at(i - 1, j) - at(i + 1, j)) * 1.6)); out[k + 1] = Math.max(0, Math.min(255, 128 + (at(i, j - 1) - at(i, j + 1)) * 1.6)); out[k + 2] = d[k]; out[k + 3] = patch_(i, j) * 255; }
    const x2 = g.createTexture(); g.bindTexture(g.TEXTURE_2D, x2); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, n, n, 0, g.RGBA, g.UNSIGNED_BYTE, out); for (const k of [g.TEXTURE_MIN_FILTER, g.TEXTURE_MAG_FILTER]) g.texParameteri(g.TEXTURE_2D, k, g.LINEAR); return x2;
  }

  /** What's written, as white letters on black: they stand on the paper and throw shadows. It only has to be sent again when the text changes. */
  function words(picture) {
    if (!g || failed) return; g.bindTexture(g.TEXTURE_2D, text); if (picture) g.texImage2D(g.TEXTURE_2D, 0, g.R8, g.RED, g.UNSIGNED_BYTE, picture); else g.texImage2D(g.TEXTURE_2D, 0, g.R8, 1, 1, 0, g.RED, g.UNSIGNED_BYTE, new Uint8Array(1));
    for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v);
  }

  const bind = (P, name, unit, x) => { g.activeTexture(g.TEXTURE0 + unit); g.bindTexture(g.TEXTURE_2D, x); g.uniform1i(P.u[name], unit); };
  const pass = (P, to, set) => { g.useProgram(P.p); g.bindFramebuffer(g.FRAMEBUFFER, to ? to.f : null); g.viewport(0, 0, to ? to.w : canvas.width, to ? to.h : canvas.height); set(P.u, P); g.drawArrays(g.TRIANGLES, 0, 3); };
  const both = (G, P, to, n, set) => { g.useProgram(P.p); g.bindFramebuffer(g.FRAMEBUFFER, to.f); const wide = P === programs.down ? (1 << n) * probes(G.A, n) : to.w; g.uniform4i(P.u.dim, G.A, G.C, probes(G.A, n), n); set(P.u, P); for (const f of [0, 1]) { g.viewport(0, f * G.C, wide, G.C); g.uniform1i(P.u.flip, f); g.drawArrays(g.TRIANGLES, 0, 3); } };
  function cascades() {
    const { trace, up, down, gather } = programs;
    for (const G of groups) { if (turn >= 0 && G.axis !== turn) continue; // the other direction still has its light from the frame before
      for (let n = 0; n < G.N; n++) if (n < 3) both(G, trace, G.T[n], n, (u, P) => { bind(P, 'scene', 0, t.scene.t[0]); g.uniform1i(u.axis, G.axis); }); else both(G, up, G.T[n], n, (u, P) => bind(P, 'prev', 0, G.T[n - 1].t[0]));
      for (let n = G.N - 1; n >= 0; n--) both(G, down, G.R[n & 1], n, (u, P) => { const last = n === G.N - 1; bind(P, 'near', 0, G.T[n].t[0]); bind(P, 'next', 1, (last ? G.T[n] : G.T[n + 1]).t[0]); bind(P, 'far', 2, last ? t.scene.t[0] : G.R[(n + 1) & 1].t[0]); g.uniform1i(u.last, +last); });
    }
    pass(gather, t.light, (u, P) => { bind(P, 'rx', 0, groups[0].R[0].t[0]); bind(P, 'ry', 1, groups[1].R[0].t[0]); bind(P, 'scene', 2, t.scene.t[0]); bind(P, 'sheet', 3, t.paper.t[1]); bind(P, 'words', 4, text); g.uniform1f(u.said, said); g.uniform2i(u.grid, w, h); });
  }
  let turn = -1; let half_ = false; // on phones and slow cards light that goes across and light that goes up and down take turns. The last frame before a rest gets both
  /** Paints one frame. `world` adds the shapes and says how light it is. `last`: nothing comes after it for a while. */
  function render(world, last = false) {
    if (!ready || failed) return; try {
      const fresh = make(); half_ = !last && !fresh && (W < 800 || level > 0); turn = half_ ? (turn === 0 ? 1 : 0) : -1; used = ends = layer = 0; front = order.length; between = []; const { ground, above, below, raised, gain, mist, spots, lamp, tame, spoken, hole = [0, 0, -1e4], dots = [0, 1, 0] } = world(); said = spoken; const from = tries < 5 ? performance.now() : 0;
      g.bindVertexArray(array); g.bindBuffer(g.ARRAY_BUFFER, vertices); g.bufferSubData(g.ARRAY_BUFFER, 0, floats, 0, used * 4); g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, indices); g.bufferSubData(g.ELEMENT_ARRAY_BUFFER, 0, order, 0, ends); if (front < order.length) g.bufferSubData(g.ELEMENT_ARRAY_BUFFER, front * 2, order, front);
      g.bindFramebuffer(g.FRAMEBUFFER, t.paper.f); g.viewport(0, 0, t.paper.w, t.paper.h); g.depthMask(true); for (const i of [0, 1, 2]) g.clearBufferfv(g.COLOR, i, [0, 0, 0, 0]); g.clearBufferfv(g.DEPTH, 0, [1]); g.enable(g.DEPTH_TEST); g.depthFunc(g.LEQUAL);
      g.useProgram(programs.solid.p); g.uniform2f(programs.solid.u.size, W, H); if (front < order.length) g.drawElements(g.TRIANGLES, order.length - front, g.UNSIGNED_SHORT, front * 2); g.depthMask(false);
      g.useProgram(programs.paper.p); g.uniform2f(programs.paper.u.size, W, H); g.enable(g.BLEND); marks(false);
      { let done = 0; const shapes = (to) => { if (to > done) g.drawElements(g.TRIANGLES, to - done, g.UNSIGNED_SHORT, done * 2); done = to; }; for (const [to, draw, at] of between) { shapes(to); deep = depth(at); draw(); g.useProgram(programs.paper.p); g.bindVertexArray(array); } shapes(ends); g.disable(g.BLEND); g.disable(g.DEPTH_TEST); g.invalidateFramebuffer(g.FRAMEBUFFER, [g.DEPTH_ATTACHMENT]); }
      pass(programs.scene, t.scene, (u, P) => { bind(P, 'flame', 0, t.paper.t[2]); bind(P, 'sheet', 1, t.paper.t[1]); bind(P, 'words', 2, text); g.uniform1f(u.said, said); g.uniform2f(u.size, W, H); g.uniform2f(u.cells, w, h); g.uniform2f(u.mist, ...mist); g.uniform1f(u.ground, ground); g.uniform1f(u.cell, W / w); const n = Math.min(12, spots.length); g.uniform1i(u.spots, n); if (n) { g.uniform4fv(u.spot, spots.slice(0, n).flatMap((s) => [s.x, s.y, s.r, s.power])); g.uniform4fv(u.tint, spots.slice(0, n).flatMap((s) => { const [r, q, b] = rgb(s.color); return [(r / 255) ** 2.2, (q / 255) ** 2.2, (b / 255) ** 2.2, 0]; })); } });
      cascades();
      pass(programs.blur, t.blur, (u, P) => { bind(P, 'light', 0, t.light.t[0]); bind(P, 'way', 1, t.light.t[1]); g.uniform2f(u.go, 1, 0); g.uniform1i(u.first, 1); }); pass(programs.blur, t.wide, (u, P) => { bind(P, 'light', 0, t.blur.t[0]); bind(P, 'way', 1, t.blur.t[1]); g.uniform2f(u.go, 0, 1); g.uniform1i(u.first, 0); });
      pass(programs.show, null, (u, P) => { [['ink', t.paper.t[0]], ['sheet', t.paper.t[1]], ['flame', t.paper.t[2]], ['light', t.light.t[0]], ['way', t.light.t[1]], ['wideLight', t.wide.t[0]], ['wideWay', t.wide.t[1]], ['tile', tile]].forEach(([n, x], i) => bind(P, n, i, x)); g.uniform2f(u.size, W, H); g.uniform1f(u.ground, ground); g.uniform1f(u.scale, scale); g.uniform1f(u.seed, (performance.now() / 40) % 97 | 0); g.uniform3f(u.above, ...above); g.uniform3f(u.below, ...below); g.uniform3f(u.raised, ...raised); g.uniform4f(u.gain, ...gain); g.uniform3f(u.hole, ...hole); g.uniform3f(u.dots, ...dots); g.uniform1f(u.lamp, Math.max(0.05, lamp)); g.uniform1f(u.tame, tame); });
      if (from) { g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4)); judge(performance.now() - from); }
    } catch (e) { stop(); throw e; }
  }
  let then_ = null; let over = null; const flat = () => { const was = ready; ready = false; document.getElementById('stage').classList.remove('lit'); if (was) over?.(); };
  /** The light goes out for good, and the flat drawing takes over. */
  function stop() { if (failed) return; failed = true; flat(); canvas?.remove(); }

  // ---- Does it run smoothly? ----
  let sure = false; let tries = 0; let quickest = Infinity; let gaps = []; let costs = []; let pause = 0; let worst = 0; let good = 0; let bold_ = false; const middle = (list) => list.sort((a, b) => a - b)[list.length >> 1];
  /** The first frames are waited for, to see how long the graphics card takes. It may still be half asleep, so this only finds out who's really slow. */
  function judge(ms) { if (tries++ < 2) return; quickest = Math.min(quickest, ms); if (tries < 5 || sure) return; if (quickest > 70) stop(); else level = quickest > 34 ? 3 : quickest > 22 ? 2 : quickest > 14 ? 1 : 0; }
  /** Later it's the time between two frames that counts, and how long the page worked for one. When that's too long the light gets coarser, and if that doesn't help enough it goes out. */
  function watch(gap, cost) {
    if (!ready || sure) return; if (pause > 0) { pause--; return; } gaps.push(gap); costs.push(cost); if (gaps.length < 30) return; const [g_, c] = [middle(gaps), middle(costs)]; gaps = []; costs = []; pause = 5;
    if (c > 26) return stop(); // the page itself can't keep up: the flat drawing is half the work
    if (g_ < 21) { if (level && !worst && ++good > 2) { level--; good = 0; bold_ = true; } return; } // it was only half asleep: one step better
    good = 0; if (bold_) { bold_ = false; worst = g_; level++; return; } worst ||= g_;
    if (level < 3) level++; else if (g_ > worst * 0.88 && g_ < 40) { level = 0; sure = true; } else if (g_ > 34) stop(); // not a bit better when it's coarse: then it's the display that's slow, as when it saves power
  }
  return {
    SAME, SQUARE, ROUND, times, turned, mesh, read, add, render, stop, rgb, words, matrix, letters, glyphs, soil,
    watch, get on() { return ready && !failed; }, /** Was only half of the light worked out in the last frame? */ get half() { return half_; }, get level() { return level; }, /** Only for testing: this level, whatever happens. */ set level(x) { sure = true; level = x; }, get gl() { return g; }, get shapes() { return [used, ends, order.length - front, layer, between.length]; },
    /** `c`: how many points of the screen one pixel has. */ size(a, b, c = 1) { W = a; H = b; dense = c; },
    /** Gets everything ready beside the game, and calls `then` when it can paint. */
    start(host, then, after, slow = false) {
      canvas = host; then_ = then; over = after; g = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: !slow }); if (!g) return stop(); // without a graphics card there's none to be had
      canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); flat(); }); canvas.addEventListener('webglcontextrestored', prepare); prepare(); // a phone may take it away while the game is in the background
    },
  };
  /** Everything that lies on the graphics card. */
  function prepare() {
      if (failed) return; if (!(g.getExtension('EXT_color_buffer_float') || g.getExtension('EXT_color_buffer_half_float'))) return stop(); made = ''; t = {}; groups = []; programs = {};
      const quick = g.getExtension('KHR_parallel_shader_compile'); for (const [k, v] of Object.entries(SHADERS)) programs[k] = compile(v);
      const poll = () => {
        if (failed || g.isContextLost()) return; if (quick && Object.values(programs).some((P) => !g.getProgramParameter(P.p, quick.COMPLETION_STATUS_KHR))) return setTimeout(poll, 30);
        try {
          finish(); age++; bare = g.createVertexArray(); array = g.createVertexArray(); g.bindVertexArray(array); vertices = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, vertices); g.bufferData(g.ARRAY_BUFFER, floats.byteLength, g.DYNAMIC_DRAW); indices = g.createBuffer(); g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, indices); g.bufferData(g.ELEMENT_ARRAY_BUFFER, order.byteLength, g.DYNAMIC_DRAW);
          for (const [i, n, type, at] of [[0, 2, g.FLOAT, 0], [1, 4, g.UNSIGNED_BYTE, 8], [2, 4, g.UNSIGNED_BYTE, 12]]) { g.enableVertexAttribArray(i); g.vertexAttribPointer(i, n, type, type !== g.FLOAT, 16, at); } tile = fibers(); text = g.createTexture(); words(null); ready = true; then_();
        } catch (e) { stop(); console.warn('The light stays off:', e.message); }
      };
      setTimeout(poll, 0);
  }
})();
