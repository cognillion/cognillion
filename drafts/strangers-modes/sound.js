// The sounds: recordings of roots, leaves, wood and soil, in layers, and a few wooden notes on top. Each right answer adds a note to a phrase that stays open;
// the last one closes it. `at` is in seconds, `rate` makes a recording lower and slower or higher and faster, so that it's never quite the same twice.
const Sound = (() => {
  const can = !!window.AudioContext; let ctx = null; let out = null; let volume = 80;
  const level = () => 1.1 * (volume / 100) ** 2;
  const pieces = {}; let packed = null; let coming = null; const CODE = new Uint8Array(128); [...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'].forEach((c, i) => { CODE[c.charCodeAt(0)] = i; });
  /** What stands between two samples, out of the eight on either side */
  const BETWEEN = Array.from({ length: 8 }, (_, k) => ((-1) ** k / (Math.PI * (k + 0.5))) * Math.cos((Math.PI * (k + 0.5)) / 17) ** 2); { const all = 2 * BETWEEN.reduce((a, x) => a + x, 0); BETWEEN.forEach((x, k) => { BETWEEN[k] = x / all; }); }
  /** A recording out of its letters. In front of every 32 samples stands how large their steps are, and what a step starts from: nothing, the sample before, or the line through the two before. */
  function unpack(text) {
    const n = (text.length / 34) * 32; const x = new Float32Array(n + 16); let [a, b] = [0, 0]; let at = 8;
    for (let i = 0; i < text.length; i += 34) { const step = (0.5 * 1.13 ** CODE[text.charCodeAt(i)]) / 32768; const way = CODE[text.charCodeAt(i + 1)]; for (let j = i + 2; j < i + 34; j++) { const v = (way === 0 ? 0 : way === 1 ? a : 2 * a - b) + (CODE[text.charCodeAt(j)] - 32) * step; b = a; a = v; x[at++] = v; } }
    const buffer = new AudioBuffer({ length: n * 2, sampleRate: 48000, numberOfChannels: 1 }); const d = buffer.getChannelData(0);
    for (let i = 0; i < n; i++) { d[i * 2] = x[i + 8]; let v = 0; for (let k = 0; k < 8; k++) v += BETWEEN[k] * (x[i + 8 - k] + x[i + 9 + k]); d[i * 2 + 1] = v; }
    return buffer;
  }
  const piece = (name) => pieces[name] ??= packed?.[name] && unpack(packed[name]);
  const idle = window.requestIdleCallback ?? ((f) => setTimeout(f, 60));
  /** The recordings come when the first screen stands. Then they're unpacked one by one, whenever there's nothing else to do. Whoever plays without sound never loads them. */
  const load = () => coming ??= new Promise((done) => {
    const ready = () => { packed = SAMPLES; done(); const names = Object.keys(packed); const next = () => { const name = names.shift(); if (name) { piece(name); idle(next); } }; idle(next); };
    if (typeof SAMPLES !== 'undefined') return ready(); const s = document.createElement('script'); s.src = 'samples.js'; s.onload = ready; s.onerror = () => { s.remove(); coming = null; done(); }; document.head.append(s);
  });
  const prepare = () => { if (!ctx) wire(new AudioContext()); };
  addEventListener('load', () => setTimeout(() => { if (can && volume) load().then(() => idle(prepare)); }, 900));
  /** Everything goes through a small room and a limiter. */
  function wire(context) {
    ctx = context;
    out = new GainNode(ctx, { gain: level() });
    const limiter = new DynamicsCompressorNode(ctx, { threshold: -9, ratio: 8, attack: 0.002, release: 0.14 }); out.connect(limiter).connect(ctx.destination);
    const room = new AudioBuffer({ length: ctx.sampleRate * 0.7, sampleRate: ctx.sampleRate, numberOfChannels: 2 });
    for (let c = 0; c < 2; c++) { const d = room.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 4; }
    out.connect(new ConvolverNode(ctx, { buffer: room })).connect(new GainNode(ctx, { gain: 0.16 })).connect(limiter);
  }
  /** Browsers allow sound only after a press. An iPhone interrupts it for a call, and then it has to be woken again. Where there's no sound at all, the game goes on without. */
  function wake() { if (!volume || !can) return; load(); prepare(); if (ctx.state !== 'running') ctx.resume().catch(() => {}); }
  const vary = (by) => 1 + (Math.random() * 2 - 1) * by;
  function hear(name, { at = 0, gain = 1, rate = 1, low = 0, side = 0, swell = 0 } = {}) {
    const buffer = piece(name); if (!buffer) return;
    const s = new AudioBufferSourceNode(ctx, { buffer, playbackRate: rate * vary(0.05) }); let last = s;
    if (low) last = last.connect(new BiquadFilterNode(ctx, { type: 'lowpass', frequency: low }));
    const loud = gain * vary(0.1); const g = new GainNode(ctx, { gain: loud }); const t = ctx.currentTime + at;
    if (swell) { const end = t + buffer.duration / rate; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(loud, t + swell); g.gain.setValueAtTime(loud, end - swell * 2); g.gain.linearRampToValueAtTime(0, end); } // weather comes and goes
    last.connect(g).connect(new StereoPannerNode(ctx, { pan: side })).connect(out); s.start(t);
  }
  /** A wooden bar: a note with short, high overtones. 0 is the G below middle C. */
  function note(half, at = 0, gain = 0.3, long = 0.9) {
    if (!ctx) return; const t = ctx.currentTime + at; const pitch = 196 * 2 ** (half / 12);
    for (const [times, share, last] of [[1, 1, long], [2, 0.1, long * 0.6], [3.94, 0.22, 0.16], [9.2, 0.06, 0.05]]) {
      const g = new GainNode(ctx, { gain: 0 }); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain * share, t + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, t + last);
      const o = new OscillatorNode(ctx, { frequency: pitch * times }); o.connect(g).connect(out); o.start(t); o.stop(t + last + 0.03);
    }
  }
  /** A thump that's felt more than heard. */
  function thump(at = 0, gain = 0.5, from = 120, to = 46, long = 0.28) {
    if (!ctx) return; const t = ctx.currentTime + at; const g = new GainNode(ctx, { gain: 0 }); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + long);
    const o = new OscillatorNode(ctx, { frequency: from }); o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(to, t + long * 0.7); o.connect(g).connect(out); o.start(t); o.stop(t + long + 0.02);
  }
  const events = {
    press() { hear('snap4', { gain: 0.34, rate: 1.5, low: 5000 }); thump(0, 0.34, 230, 130, 0.08); },
    /** The threads run through the soil, and two plants come up. */
    grow() { hear('soil2', { gain: 0.16, rate: 0.8, low: 1200 }); hear('rustleLong', { at: 0.1, gain: 0.12, rate: 0.9, low: 3500 }); hear('rustle1', { at: 0.72, gain: 0.32, rate: 1.15, side: -0.4 }); hear('rustle2', { at: 0.86, gain: 0.32, rate: 1.05, side: 0.4 }); },
    /** A thread turns into a real root, and the big root answers. */
    right(n) {
      hear('creak3', { gain: 0.26, rate: 0.85, low: 2600 }); hear('root3', { at: 0.18, gain: 0.4, rate: 0.9 }); hear('soil3', { at: 0.34, gain: 0.22, rate: 0.9, low: 2500 }); hear('root1', { at: 0.68, gain: 0.55, rate: 0.8 }); thump(0.72, 0.34, 105, 52);
      [[7, 12], [7, 12, 14], [7, 12, 14, 16]][n].forEach((half, i) => note(half, 0.06 + i * 0.15, 0.26));
    },
    /** Nearly: a friendly note from the root. */
    near() { hear('creak3', { gain: 0.3, rate: 1.2, low: 2600 }); note(7, 0.02, 0.2, 0.7); note(14, 0.13, 0.14, 0.7); },
    /** One letter of the title after the other, or one that's pressed. */
    wood(i, soft = 1) { note([0, 2, 4, 7, 9, 12, 14, 16, 19, 21][i % 10], 0, 0.27 * soft, 1.2); hear('rustle1', { gain: 0.12 * soft, rate: 1.5 }); },
    /** Letters turn into others: small wooden notes that run up, one for each piece. */
    letters(step, many) { const scale = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24]; for (let i = 0; i < many; i++) note(scale[Math.min(10, i + step * 2)], 0.08 + (i / Math.max(1, many - 1)) * 0.62, 0.1, 0.5); hear('rustle2', { at: 0.05, gain: 0.3, rate: 1.3 }); hear('rustle1', { at: 0.5, gain: 0.22, rate: 1.5 }); },
    /** A trowel in loose soil, and the soil that runs out of the pit. */
    scrape(much) { hear(Math.random() < 0.5 ? 'soil3' : 'soil2', { gain: 0.16 + 0.24 * much, rate: 1.25 + Math.random() * 0.3, low: 5200 }); },
    pour() { hear('soil2', { gain: 0.5, rate: 0.8 }); hear('soil3', { at: 0.16, gain: 0.45, rate: 0.9 }); hear('rain', { at: 0.05, gain: 0.34, rate: 0.8, low: 2600, swell: 0.3 }); hear('soil1', { at: 0.42, gain: 0.4, rate: 0.85 }); thump(0.5, 0.3, 90, 44, 0.4); },
    /** A few steps through the grass. */
    walk() { for (let i = 0; i < 4; i++) { hear(i % 2 ? 'soil2' : 'soil1', { at: 0.42 + i * 0.4, gain: 0.26, rate: 1.15, low: 1900, side: i % 2 ? 0.25 : -0.25 }); hear('rustle1', { at: 0.46 + i * 0.4, gain: 0.16, rate: 1.1 }); } },
    /** The day is over: the phrase once more, slowly. */
    evening() { hear('birds', { at: 0.3, gain: 0.16, rate: 0.7, side: 0.4 }); [0, 7, 12, 16, 19].forEach((half, i) => note(half, 0.5 + i * 0.24, 0.2, 2)); },
    miss() { hear('soil1', { gain: 0.42, rate: 0.75, low: 900 }); thump(0, 0.36, 100, 50, 0.2); note(-5, 0.02, 0.12, 0.3); },
    /** A wrong answer comes out of the ground too, but it's only a weed. */
    weed() { hear('root2', { at: 0.03, gain: 0.5, rate: 1.35 }); hear('snap4', { at: 0.1, gain: 0.3, rate: 1.2 }); hear('soil3', { at: 0.14, gain: 0.2, rate: 1.2 }); },
    /** What the season has against plants */
    storm(kind) {
      if (kind === 'blizzard') { hear('blizzard', { gain: 0.36, swell: 0.4 }); hear('gust', { at: 0.1, gain: 0.2, rate: 0.8, swell: 0.2 }); }
      else if (kind === 'hail') { hear('hail', { gain: 0.34, swell: 0.12 }); hear('gust', { gain: 0.18, rate: 0.75, swell: 0.2 }); thump(0.05, 0.4, 70, 34, 0.7); }
      else if (kind === 'gale') { hear('gust', { gain: 0.5, swell: 0.12 }); hear('rustleLong', { at: 0.15, gain: 0.34, rate: 1.1 }); }
      else if (kind === 'ash') { hear('gust', { gain: 0.26, rate: 0.55, swell: 0.3 }); thump(0.04, 0.6, 62, 30, 0.9); thump(0.3, 0.4, 52, 28, 1); hear('soil1', { at: 0.1, gain: 0.34, rate: 0.5, low: 700 }); }
      else if (kind === 'whirl') { hear('gust', { gain: 0.42, rate: 1.15, swell: 0.3 }); hear('rain', { at: 0.1, gain: 0.3, rate: 1.5, low: 4200, swell: 0.4 }); }
      else { hear('cicada', { gain: 0.13, swell: 0.3 }); hear('creak1', { at: 0.12, gain: 0.5, rate: 0.6, low: 1800 }); hear('snap1', { at: 0.34, gain: 0.3, rate: 0.7 }); hear('snap4', { at: 0.62, gain: 0.26, rate: 0.6 }); }
    },
    /** What comes with the next season */
    season(kind) { if (kind === 'flies') hear('cicada', { at: 0.6, gain: 0.05, rate: 0.8, swell: 0.6 }); else if (kind === 'rain') hear('rain', { at: 0.3, gain: 0.7, swell: 0.35 }); else if (kind === 'petals') hear('birds', { at: 0.75, gain: 0.42, side: 0.3 }); else if (kind === 'seeds') { hear('birds', { at: 0.8, gain: 0.24, rate: 0.85, side: -0.4 }); hear('cicada', { at: 0.5, gain: 0.045, swell: 0.5 }); } },
    /** An answer that was right at once ends in a flower. */
    bloom() { hear('rustle1', { gain: 0.24, rate: 1.5 }); note(19, 0.02, 0.16, 0.7); note(24, 0.1, 0.18, 1); note(28, 0.18, 0.14, 1.2); },
    dig() { hear('soil1', { gain: 0.6, rate: 0.95 }); hear('soil3', { at: 0.16, gain: 0.34, rate: 1.1 }); hear('root3', { at: 0.1, gain: 0.3, rate: 1.1 }); },
    /** The ground opens onto the map, and the root arrives at one place after the other. */
    below() { hear('root3', { at: 0.05, gain: 0.34, rate: 0.7 }); hear('soil2', { at: 0.1, gain: 0.26, rate: 0.75, low: 1500 }); thump(0.1, 0.26, 80, 42, 0.5); },
    land(i, last) { note([0, 4, 7, 12, 14, 16, 19][Math.min(6, i)], 0, 0.2, 1.1); if (last) { note([7, 12, 16, 19, 21, 24, 24][Math.min(6, i)], 0.13, 0.18, 1.5); } hear('rustle1', { gain: 0.14, rate: 1.4 }); },
    page() { hear('rustle2', { gain: 0.3, rate: 1.7 }); hear('rustle4', { at: 0.05, gain: 0.16, rate: 1.9 }); },
    /** Somebody small looks out of the ground. */
    peep() { hear('soil2', { gain: 0.07, rate: 1.7, low: 2600 }); },
    rustle() { hear('rustle1', { gain: 0.5, rate: 1.2 }); hear('creak3', { gain: 0.22, rate: 1.5 }); },
    creak() { hear('creak1', { gain: 0.6, rate: 0.9 }); hear('soil2', { at: 0.1, gain: 0.3 }); thump(0.02, 0.3, 90, 50); },
    /** The glove takes hold. */
    grab() { hear('rustle3', { gain: 0.42, rate: 1.1 }); hear('squeak', { at: 0.06, gain: 0.07, rate: 0.7, low: 2500 }); },
    /** It strains, and the first small roots give. */
    tug(hard) {
      hear(hard ? 'creak2' : 'creak1', { gain: hard ? 1.1 : 0.95, rate: hard ? 1.25 : 1.05 }); hear('root2', { at: 0.05, gain: hard ? 0.55 : 0.35, rate: 0.8 });
      if (hard) { hear('celery', { at: 0.17, gain: 0.2, rate: 0.85 }); hear('snap1', { at: 0.33, gain: 0.26 }); hear('snap4', { at: 0.44, gain: 0.3, rate: 0.9 }); }
    },
    /** Not this time: it sinks back. */
    slip() { hear('rustle4', { gain: 0.24, rate: 1.2, low: 4000 }); hear('soil2', { at: 0.05, gain: 0.45, rate: 0.7, low: 1100 }); thump(0.07, 0.4, 95, 44, 0.24); },
    /** Out it comes: the rip, roots that snap one after another, a deep pop, and soil that falls back. */
    free() {
      hear('tear', { gain: 0.85, rate: 1.1 }); hear('burst', { gain: 0.6, rate: 0.8 }); hear('snap3', { at: 0.02, gain: 0.7, rate: 0.95 }); hear('root1', { at: 0.03, gain: 0.8, rate: 0.7 });
      hear('celery', { at: 0.08, gain: 0.5, rate: 0.75, side: -0.5 }); hear('snap1', { at: 0.15, gain: 0.5, side: 0.5 }); hear('snap2', { at: 0.2, gain: 0.45, side: -0.3 });
      hear('cork', { at: 0.05, gain: 0.6, rate: 0.62 }); thump(0.05, 0.85, 135, 40, 0.42);
      hear('soil1', { at: 0.36, gain: 0.42, rate: 0.85, side: 0.4 }); hear('soil3', { at: 0.52, gain: 0.34, rate: 1.1, side: -0.4 }); hear('soil2', { at: 0.72, gain: 0.22, rate: 1.25, side: 0.2, low: 4000 });
    },
    /** A mandrake cries out when it's pulled, as the legend has it. This one is small: a voice that jumps up and sinks, in the key of the phrase that follows. */
    cry() {
      const t = ctx.currentTime; const voice = new OscillatorNode(ctx, { type: 'sawtooth', frequency: 587 }); const f = voice.frequency; f.setValueAtTime(587, t); f.exponentialRampToValueAtTime(1175, t + 0.1); f.setValueAtTime(1175, t + 0.17); f.exponentialRampToValueAtTime(740, t + 0.42);
      const shakes = new OscillatorNode(ctx, { frequency: 19 }); shakes.connect(new GainNode(ctx, { gain: 24 })).connect(f); const g = new GainNode(ctx, { gain: 0 }); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1.2, t + 0.03); g.gain.setValueAtTime(1.2, t + 0.18); g.gain.exponentialRampToValueAtTime(0.16, t + 0.4); g.gain.linearRampToValueAtTime(0, t + 0.46);
      for (const [frequency, Q, gain] of [[1050, 3, 0.34], [2500, 6, 0.2]]) voice.connect(new BiquadFilterNode(ctx, { type: 'bandpass', frequency, Q })).connect(new GainNode(ctx, { gain })).connect(g); g.connect(out); for (const x of [voice, shakes]) { x.start(t); x.stop(t + 0.47); } // two resonances make a vowel of it
    },
    /** The sign turns around on its post. */
    turn() { hear('creak3', { gain: 0.75, rate: 1.7 }); hear('rustle2', { at: 0.12, gain: 0.45, rate: 1.4 }); },
    /** The two words have met: the phrase comes home. */
    home() { [7, 12, 16, 19].forEach((half, i) => note(half, i * 0.13, 0.27, 1.1)); [0, 12, 19, 24, 28].forEach((half, i) => note(half, 0.6 + i * 0.018, i ? 0.2 : 0.4, 2.2)); },
    /** One more of the family: a little pop, higher each time. */
    sprout(i) { hear('plop', { gain: 0.2, rate: 0.72 + i * 0.09 }); hear('rustle1', { gain: 0.26, rate: 1.2 + i * 0.05 }); note([12, 14, 16, 19, 24][i], 0.05, 0.24); },
  };
  const safe = (does) => (...x) => { if (!volume || !ctx) return; does(...x); };
  return {
    ...Object.fromEntries(Object.entries(events).map(([k, f]) => [k, safe(f)])), wake,
    get volume() { return volume; }, set volume(v) { volume = v; if (out) out.gain.setTargetAtTime(level(), ctx.currentTime, 0.02); },
    /** For tests: one sound as numbers. */
    async render(name, long, ...x) { const c = new OfflineAudioContext(2, long * 44100, 44100); await load(); wire(c); events[name](...x); const b = await c.startRendering(); ctx = null; return b; },
  };
})();
