// What falls from the sky, and what flies off a button when it's pressed: flat scraps on one canvas, which rests when nothing moves.
const Air = (() => {
  const canvas = document.getElementById('air'); const c = canvas.getContext('2d'); const still = matchMedia('(prefers-reduced-motion: reduce)').matches; let speed = Number(new URLSearchParams(location.search).get('speed')) || 1;
  let bits = []; const flows = new Set(); let last = 0; let running = false; let [W, ground, scale] = [0, 0, 1]; let storm = 9; let wind = 1; let puff = null;
  const R = (a, b) => a + Math.random() * (b - a); const one = (list) => list[Math.floor(Math.random() * list.length)];
  const burr = Array.from({ length: 22 }, (_, i) => { const far = i % 2 ? 0.62 : 0.85 + ((i * 7) % 5) * 0.06; return [Math.cos((i * Math.PI) / 11) * far, Math.sin((i * Math.PI) / 11) * far]; });
  const shapes = { dot: [[0, -1], [0.7, -0.7], [1, 0], [0.7, 0.7], [0, 1], [-0.7, 0.7], [-1, 0], [-0.7, -0.7]], scrap: [[-1, -0.6], [0.9, -0.8], [1, 0.5], [-0.7, 0.8]], flake: [[0, -1], [0.9, -0.3], [0.6, 0.8], [-0.6, 0.9], [-1, -0.2]], leaf: [[-1.3, 0], [0, -0.7], [1.3, 0], [0, 0.7]], drop: [[-0.14, -2.6], [0.14, -2.6], [0.22, 2.6], [-0.22, 2.6]], crumb: [[-1, -0.4], [0.2, -0.9], [1, 0.2], [-0.1, 0.8]], burr };
  /** Each kind of weather makes one scrap at a time. `way` is where the wind blows: 1 to the right, -1 to the left. */
  const kinds = {
    snow: () => ({ x: R(0, W), y: -10, vx: R(-12, 12), vy: R(50, 95), sway: R(8, 24), size: R(3, 6.5), spin: R(-1.5, 1.5), shape: 'flake', color: '#fff' }),
    blizzard: (way) => ({ ...(Math.random() < 0.5 ? { x: way > 0 ? -12 : W + 12, y: R(-20, ground * 0.9) } : { x: R(0, W), y: -12 }), vx: way * R(420, 800), vy: R(90, 230), size: R(3, 8), spin: R(-6, 6), shape: 'flake', color: '#fff' }),
    hail: (way) => ({ x: R(-0.05, 1.05) * W, y: -14, vx: way * R(40, 120), vy: R(520, 780), g: 500, size: R(3.5, 7), spin: R(-9, 9), shape: 'flake', color: one(['#fff', '#e3f0fa', '#c9deee']), bounce: 0.42 }),
    rain: (way) => ({ x: R(-0.1, 1) * W, y: -20, vx: way * 90, vy: R(640, 860), size: R(4, 6), shape: 'drop', turn: way * -0.12, color: one(['#5b8fb5', '#7fb0d0', '#ffffff']) }),
    gale: (way) => ({ x: way > 0 ? -14 : W + 14, y: R(0.02, 0.95) * ground, vx: way * R(420, 780), vy: R(-70, 110), sway: R(20, 60), size: R(5, 10), spin: R(-9, 9), shape: 'leaf', color: one(['#b5562a', '#d98a3a', '#8f5f3e', '#e8b84a']) }),
    drought: (way) => ({ x: way > 0 ? -10 : W + 10, y: ground - R(4, 60), vx: way * R(160, 330), vy: R(-18, 10), size: R(2, 4), spin: R(-4, 4), shape: 'crumb', color: one(['#c08a3c', '#8a5f33', '#e8c07a']) }),
    burr: (way) => ({ x: way > 0 ? -30 : W + 30, y: ground - R(60, 90), vx: way * R(250, 340), vy: 0, g: 900, size: R(17, 25), spin: way * 9, shape: 'burr', color: '#8a5f33', bounce: 0.86, rolls: true }),
    petals: (way) => ({ x: R(0, W), y: -10, vx: way * R(10, 40), vy: R(45, 80), sway: R(18, 40), size: R(4, 7), spin: R(-2.5, 2.5), shape: 'leaf', color: one(['#fff', '#ffd3df', '#ff9fb8']) }),
    leaves: (way) => ({ x: R(0, W), y: -10, vx: way * R(10, 50), vy: R(70, 130), sway: R(24, 60), size: R(5, 9), spin: R(-3, 3), shape: 'leaf', color: one(['#b5432a', '#ffd447', '#e8843a', '#8a2f22']) }),
    seeds: (way) => ({ x: R(0, W), y: ground - R(0, 30), vx: way * R(14, 40), vy: R(-46, -20), sway: R(8, 20), size: R(2.5, 4.5), spin: R(-1, 1), shape: 'flake', color: one(['#fff', '#fff3c4']), life: R(2.5, 4) }),
    /** The mountain smokes: flakes of ash, and embers that shoot out of the crater. */
    ash: (way) => ({ x: R(-0.1, 1.05) * W, y: -12, vx: way * R(14, 52), vy: R(60, 125), sway: R(14, 40), size: R(2.4, 6.2), spin: R(-2.5, 2.5), shape: 'flake', color: one(['#6d6169', '#8d8088', '#b7adb2', '#564a55']) }),
    ember: (way) => ({ vx: way * R(-40, 190), vy: R(-330, -130), g: 250, size: R(1.6, 3.8), spin: R(-6, 6), shape: 'dot', color: one(['#ff8a3a', '#ffb04a', '#ff6a2a']), life: R(1, 1.9) }),
    /** A whirlwind: sand that runs around in circles while the whole of it moves over the land. */
    whirl: (way) => ({ x: way > 0 ? -60 : W + 60, y: ground - R(2, 12), vx: 0, vy: R(-150, -60), size: R(1.8, 4.6), spin: R(-7, 7), shape: 'crumb', color: one(['#c9924c', '#e9bd7c', '#a8723a', '#f3d7a4']), life: R(1.5, 2.6), round: R(5, 9) }),
    /** Fireflies go where they like, and light up now and then. */
    flies: () => ({ x: R(0.04, 0.96) * W, y: ground - R(14, Math.min(190, ground * 0.6)), vx: R(-16, 16), vy: R(-9, 3), sway: R(12, 30), size: R(2.2, 3.2), shape: 'dot', color: '#ffe57a', life: R(5, 8), light: 0 }),
    scrap: () => ({ vx: R(-260, 260), vy: R(-380, -90), g: 1100, size: R(3, 8), spin: R(-12, 12), shape: 'scrap', life: R(0.4, 0.75) }),
    /** What a pen scratches off a wall. */
    dust: () => ({ vx: R(-34, 34), vy: R(-50, 30), g: 640, size: R(1.3, 3.2), spin: R(-6, 6), shape: 'crumb', life: R(0.4, 0.8) }),
    soil: () => ({ vx: R(-190, 190), vy: R(-430, -110), g: 1300, size: R(3, 8), spin: R(-8, 8), shape: 'crumb', life: R(0.45, 0.8) }),
  };
  const add = (kind, more, way) => { if (bits.length < 170) bits.push({ kind, g: 0, sway: 0, spin: 0, turn: R(0, 6), life: 9, age: 0, phase: R(0, 6), falls: !['scrap', 'soil', 'dust', 'seeds', 'ember', 'whirl', 'flies'].includes(kind), ...kinds[kind](way), ...more }); };
  let drive = null; // with light.js the scraps are lit paper too: then the picture's own loop moves them, and they aren't painted here
  function wake() { if (!running) { running = true; last = performance.now(); if (drive) drive(); else requestAnimationFrame(frame); } }
  function frame(time) {
    const dt = Math.min(0.04, (time - last) / 1000) * speed; last = time;
    storm = Math.min(1.2, storm + dt * 0.55); for (const f of flows) { f.left -= dt; f.due += dt * f.rate; while (f.due >= 1) { f.due--; add(f.kind, f.more, f.way); } if (f.left <= 0) flows.delete(f); }
    if (!drive) { c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, canvas.width, canvas.height); }
    bits = bits.filter((b) => {
      b.age += dt;
      if (!b.lies) {
        if (b.round) { const k = Math.min(1.25, (ground - b.y) / 190 + 0.12); b.axis = (wind > 0 ? -0.12 + storm : 1.12 - storm) * W; b.x = b.axis + Math.cos(b.age * b.round + b.phase) * 74 * k + Math.sin(storm * 9 + k * 3) * 16; b.y += b.vy * dt; b.turn += b.spin * dt; if (b.age > b.life) return false; if (drive) return true; }
        if (b.light !== undefined) { const q = Math.sin(b.age * 2.1 + b.phase); b.light = q > 0.1 ? Math.min(1, (q - 0.1) * 1.7) * Math.min(1, (b.life - b.age) * 1.5, b.age * 2) : 0; b.vx += R(-40, 40) * dt; b.vy += (R(-30, 30) - b.vy * 0.6) * dt; if (b.y > ground - 8) { b.vy = b.y > ground + 20 ? -260 : -14; if (b.y > ground) b.light = 0; } }
        if (puff && !b.g) { const [px, py, ux, uy] = puff; const d = Math.hypot(b.x - px, b.y - py); if (d < 90) { const k = (1 - d / 90) * 0.34; b.vx += ux * k; b.vy += uy * k * 0.7; b.spin += ux * k * 0.02; } }
        if (!b.round) { b.vy += b.g * dt; b.x += (b.vx + Math.cos(b.age * 2.2 + b.phase) * b.sway) * dt; b.y += b.vy * dt; b.turn += b.spin * dt; }
        if (b.falls && b.vy > 0 && b.y > ground - (b.rolls ? b.size * 0.8 : 1)) {
          b.y = ground - (b.rolls ? b.size * 0.8 : 1);
          if (b.rolls || (b.bounce && b.vy > 150)) { b.vy *= -b.bounce; if (!b.rolls) { b.vx = R(-90, 90); b.bounce *= 0.6; } if (b.rolls && b.vy > -160) b.vy = -R(150, 230); } else { b.lies = true; b.life = b.age + (b.shape === 'drop' ? 0 : 0.6); }
        }
      }
      if (b.age > b.life || b.x < -60 || b.x > W + 60) return false;
      if (drive) return true; const size = b.size * Math.min(1, (b.life - b.age) * 5); const [cos, sin] = [Math.cos(b.turn) * size * scale, Math.sin(b.turn) * size * scale];
      c.setTransform(cos, sin, -sin, cos, b.x * scale, b.y * scale); c.fillStyle = b.color; c.beginPath(); for (const [x, y] of shapes[b.shape]) c.lineTo(x, y); c.fill();
      return true;
    });
    puff = null; if (bits.length || flows.size) { if (!drive) requestAnimationFrame(frame); } else { running = false; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, canvas.width, canvas.height); }
  }
  return {
    size(w, h, dense) { W = w; scale = Math.min(1.5, dense); canvas.width = w * scale; canvas.height = h * scale; },
    set ground(y) { ground = y; }, get resting() { return !running; },
    /** Weather for a while: so many scraps a second. */
    flow(kind, ms, rate, way = 1, more = {}) { if (still) return; if (kind === 'whirl') { storm = 0; wind = way; } flows.add({ kind, left: ms / 1000, due: 0.99, rate, way, more }); wake(); },
    /** Scraps that fly up from one place. */
    burst(kind, x, y, count, colors, wide = 0) { if (still) return; for (let i = 0; i < count; i++) add(kind, { x: x + R(-0.5, 0.5) * wide, y, color: one(colors) }, 1); wake(); },
    clear() { bits = []; flows.clear(); },
    /** The pointer moves through what's falling, and takes some of it along. */
    stir(x, y) { const [ox, oy] = this.was ?? [x, y]; this.was = [x, y]; if (bits.length) puff = [x, y, (x - ox) * 9, (y - oy) * 9]; },
    /** Gives the scraps to another loop, or takes them back. */
    set drive(f) { drive = f; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, canvas.width, canvas.height); if (running) { if (f) f(); else { last = performance.now(); requestAnimationFrame(frame); } } }, step: frame, shapes, set speed(x) { speed = x; }, get bits() { return bits; },
  };
})();
