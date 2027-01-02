// All sound is made on the spot with Web Audio; there are no audio files.
// Words climb a five-note scale, each family of languages on its own instrument. Branches rustle.
// Crossing into another language adds a swoop and a chime in the new family's voice.

const SCALE = [0, 2, 4, 7, 9]; // major pentatonic: any run of these sounds right
const ROOT = 293.66; // D4
const note = (i) => ROOT * 2 ** (Math.floor(i / 5) + SCALE[i % 5] / 12);

let ctx = null;
let out = null;
let noise = null;
let muted = localStorage.getItem('cognillion:muted') === '1';
const USUAL = 80; // of 100: how loud it is until the player says otherwise
const kept = Number(localStorage.getItem('cognillion:volume') ?? USUAL);
let volume = kept >= 1 && kept <= 100 ? kept : USUAL; // never 0, which is being muted
const level = () => (muted ? 0 : 1.25 * (volume / 100) ** 2); // the ear hears equal steps that way

/** Browsers only allow sound after a click or key press, so call this from one. */
export function wake() {
  prepare();
  if (ctx && ctx.state !== 'running') ctx.resume().catch(() => {}); // an iPhone calls it "interrupted" after a call
}

/** To set it up takes a moment, so do that while nothing moves. Without sound there's nothing to set up, and a browser that has none plays on in silence. */
export function prepare() {
  if (muted || !window.AudioContext) return;
  if (!ctx) {
    ctx = new AudioContext();
    noise = ctx.createBuffer(1, ctx.sampleRate / 2, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    out = new GainNode(ctx, { gain: level() });
    const limiter = ctx.createDynamicsCompressor();
    out.connect(limiter).connect(ctx.destination);
    setTimeout(() => echo(limiter), 1500);
  }
}

/** A small room: fading noise used as a reverb. It's a lot of work, so it comes a little later, and on a phone, with its one small speaker, the room is smaller and has one channel. */
function echo(limiter) {
  const phone = matchMedia('(pointer: coarse)').matches;
  const room = ctx.createBuffer(phone ? 1 : 2, ctx.sampleRate * (phone ? 1.2 : 1.8), ctx.sampleRate);
  for (let c = 0; c < room.numberOfChannels; c++) {
    const d = room.getChannelData(c);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3;
  }
  out.connect(new ConvolverNode(ctx, { buffer: room })).connect(new GainNode(ctx, { gain: 0.22 })).connect(limiter);
}

export const isMuted = () => muted;

export function setMuted(value) {
  muted = value;
  localStorage.setItem('cognillion:muted', value ? '1' : '0');
  if (!value) wake();
  if (out) out.gain.setTargetAtTime(level(), ctx.currentTime, 0.02);
}

/** From 0 to 100. With 0 the sound is off, and turned on again it's as loud as it was before. */
export const getVolume = () => (muted ? 0 : volume);

export function setVolume(value) {
  if (value) {
    volume = value;
    localStorage.setItem('cognillion:volume', String(value));
  }
  setMuted(!value);
}

function tone(freq, { at = 0, gain = 0.2, attack = 0.004, decay = 0.7, type = 'sine' } = {}) {
  if (freq > 15000) return; // an overtone nobody could hear
  const t = ctx.currentTime + at;
  const osc = new OscillatorNode(ctx, { frequency: freq, type });
  const env = new GainNode(ctx, { gain: 0 });
  env.gain.setValueAtTime(0, t);
  env.gain.linearRampToValueAtTime(gain, t + attack);
  env.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
  osc.connect(env).connect(out);
  osc.start(t);
  osc.stop(t + attack + decay + 0.05);
}

function pluck(freq, at = 0, gain = 0.22) {
  tone(freq, { at, gain, decay: 0.9 });
  tone(freq * 2, { at, gain: gain * 0.25, decay: 0.4 });
  tone(freq * 5.4, { at, gain: gain * 0.12, decay: 0.07 }); // the click of the tine
}

/** Overtones as [ratio, loudness, seconds]. */
const ring = (type, overtones) => (freq, at, gain) =>
  overtones.forEach(([ratio, loud, decay]) => tone(freq * ratio, { at, gain: gain * loud, decay, type }));

const VOICES = {
  germanic: ring('sine', [[1, 1, 0.5], [4, 0.3, 0.12], [9.2, 0.1, 0.04]]), // wooden bars
  italic: ring('triangle', [[1, 0.9, 0.9], [2, 0.35, 0.6], [3, 0.2, 0.35]]), // a guitar string
  hellenic: ring('sine', [[1, 0.7, 1.7], [2.76, 0.35, 1.1], [5.4, 0.15, 0.5]]), // a glass bell
  slavic(freq, at, gain) { // a balalaika's quick repeated strum
    [0, 0.075, 0.15].forEach((d, i) => ring('triangle', [[1, 0.8, 0.3], [3, 0.3, 0.15]])(freq, at + d, gain * (1 - i * 0.22)));
  },
  baltic: ring('sine', [[1, 0.6, 1.4], [1.006, 0.6, 1.4], [2, 0.45, 1], [4, 0.1, 0.4]]), // a shimmering zither
  celtic(freq, at, gain) { // a harp, with a grace note
    tone(freq * 1.125, { at, gain: gain * 0.5, decay: 0.12, type: 'triangle' });
    ring('triangle', [[1, 0.9, 1.4], [2, 0.3, 0.8]])(freq, at + 0.06, gain);
  },
  indic: ring('sawtooth', [[1, 0.2, 1], [1.004, 0.2, 1], [1.5, 0.1, 1.2], [4, 0.05, 0.5]]), // a buzzing sitar
  semitic(freq, at, gain) { // an oud: a low string, and a quick slide into the note from just above
    tone(freq * 1.06, { at, gain: gain * 0.35, decay: 0.09, type: 'triangle' });
    ring('triangle', [[0.5, 0.7, 0.9], [1, 0.75, 0.7], [2, 0.3, 0.3], [3, 0.14, 0.15]])(freq, at + 0.05, gain);
  },
  other: ring('sine', [[0.5, 1, 0.8], [1, 0.5, 0.6], [1.5, 0.25, 0.5]]), // a hollow drum
};

/** Moving along a branch: a short rustle that brightens as it goes. */
export function branch(step, volume = 1) {
  if (!ctx) return;
  const t = ctx.currentTime;
  const src = new AudioBufferSourceNode(ctx, { buffer: noise, loop: true });
  const band = new BiquadFilterNode(ctx, { type: 'bandpass', Q: 2.5, frequency: 500 });
  band.frequency.setValueAtTime(500 + step * 90, t);
  band.frequency.exponentialRampToValueAtTime(1500 + step * 260, t + 0.26);
  const env = new GainNode(ctx, { gain: 0 });
  env.gain.setValueAtTime(0, t);
  env.gain.linearRampToValueAtTime(0.11 * volume, t + 0.12);
  env.gain.linearRampToValueAtTime(0, t + 0.3);
  src.connect(band).connect(env).connect(out);
  src.start(t, Math.random() * 0.15);
  src.stop(t + 0.32);
}

/** Reaching a word. Several at once make a small chord. */
export function word(step, families, volume = 1) {
  if (!ctx) return;
  const voices = families.slice(0, 4);
  voices.forEach((family, i) => VOICES[family](note(step + i * 2), i * 0.025, (0.26 * volume) / Math.sqrt(voices.length)));
}

/** Crossing into another language: falling towards the past, rising towards the present. */
export function cross(family, toPast, volume = 1) {
  if (!ctx) return;
  const t = ctx.currentTime;
  const [low, high] = [ROOT, ROOT * 3];
  const sweep = new OscillatorNode(ctx, { type: 'sine', frequency: toPast ? high : low });
  sweep.frequency.exponentialRampToValueAtTime(toPast ? low : high, t + 0.2);
  const env = new GainNode(ctx, { gain: 0 });
  env.gain.setValueAtTime(0, t);
  env.gain.linearRampToValueAtTime(0.1 * volume, t + 0.06);
  env.gain.linearRampToValueAtTime(0, t + 0.22);
  sweep.connect(env).connect(out);
  sweep.start(t);
  sweep.stop(t + 0.24);
  (toPast ? [12, 10] : [10, 12]).forEach((n, i) => VOICES[family](note(n), 0.05 + i * 0.07, 0.13 * volume));
}

/** Reaching the common ancestor: one low, open chord that hangs through the pause. */
export function ancestor() {
  if (!ctx) return;
  [0.25, 0.5, 0.75, 1, 1.25].forEach((ratio, i) =>
    tone(ROOT * ratio, { at: i * 0.03, gain: [0.22, 0.2, 0.12, 0.1, 0.07][i], attack: 0.05, decay: 1.7 }));
  pluck(ROOT * 2, 0.02, 0.12);
}

/** Arriving at the guess. The rarer the word, the longer the flourish. */
export function arrive(rank) {
  if (!ctx) return;
  [5, 7, 8, 10, 12, 13].slice(0, rank + 2).forEach((n, i) => pluck(note(n), i * 0.075, 0.2));
}

/** A leaf comes down: it rustles, and sways from note to note. If it turned into a new clue, a light comes on at the end. */
export function fall() {
  if (!ctx) return;
  const t = ctx.currentTime;
  const src = new AudioBufferSourceNode(ctx, { buffer: noise, loop: true });
  const band = new BiquadFilterNode(ctx, { type: 'bandpass', Q: 1.6, frequency: 2400 });
  band.frequency.setValueAtTime(2400, t);
  band.frequency.exponentialRampToValueAtTime(420, t + 1);
  const env = new GainNode(ctx, { gain: 0 });
  env.gain.setValueAtTime(0, t);
  for (const [at, gain] of [[0.08, 0.07], [0.3, 0.02], [0.5, 0.06], [0.75, 0.015], [0.9, 0.04], [1.1, 0]]) env.gain.linearRampToValueAtTime(gain, t + at);
  src.connect(band).connect(env).connect(out);
  src.start(t, Math.random() * 0.15);
  src.stop(t + 1.15);
  [[8, 0], [6, 0.16], [7, 0.36], [4, 0.54], [5, 0.76], [2, 0.96]].forEach(([n, at]) => tone(note(n), { at, gain: 0.075, attack: 0.012, decay: 0.7 }));
}

/** Clippers close: two quick, dry clicks. */
export function snip() {
  if (!ctx) return;
  const t = ctx.currentTime;
  [[0, 3600], [0.03, 5400]].forEach(([at, frequency]) => {
    const src = new AudioBufferSourceNode(ctx, { buffer: noise });
    const band = new BiquadFilterNode(ctx, { type: 'bandpass', Q: 3, frequency });
    const env = new GainNode(ctx, { gain: 0 });
    env.gain.setValueAtTime(0, t + at);
    env.gain.linearRampToValueAtTime(0.16, t + at + 0.004);
    env.gain.exponentialRampToValueAtTime(0.001, t + at + 0.06);
    src.connect(band).connect(env).connect(out);
    src.start(t + at, Math.random() * 0.5);
    src.stop(t + at + 0.08);
  });
}

/** It has come down, and there's a clue. */
export function clue() {
  if (!ctx) return;
  [9, 12].forEach((n, i) => VOICES.hellenic(note(n), i * 0.12, 0.08));
}

/** The root comes out of the ground: a soft, round pop, and it wobbles. */
export function pop() {
  if (!ctx) return;
  const t = ctx.currentTime;
  [[0, 150, 520, 0.2, 0.13], [0.36, 330, 210, 0.07, 0.16], [0.6, 290, 220, 0.035, 0.14]].forEach(([at, from, to, gain, long]) => {
    const osc = new OscillatorNode(ctx, { type: 'sine', frequency: from });
    osc.frequency.setValueAtTime(from, t + at);
    osc.frequency.exponentialRampToValueAtTime(to, t + at + long * 0.6);
    const env = new GainNode(ctx, { gain: 0 });
    env.gain.setValueAtTime(0, t + at);
    env.gain.linearRampToValueAtTime(gain, t + at + 0.008);
    env.gain.exponentialRampToValueAtTime(0.001, t + at + long);
    osc.connect(env).connect(out);
    osc.start(t + at);
    osc.stop(t + at + long + 0.02);
  });
}

/** Points are paid for a clue: two soft steps down, and then the light comes on. */
export function pay() {
  if (!ctx) return;
  [[7, 0], [4, 0.15]].forEach(([n, at]) => tone(note(n), { at, gain: 0.09, attack: 0.01, decay: 0.45, type: 'triangle' }));
  [9, 12].forEach((n, i) => VOICES.hellenic(note(n), 0.42 + i * 0.12, 0.08));
}

/** A leaf grows back. */
export function grow(at = 0.55) {
  if (!ctx) return;
  [5, 7, 9, 10].forEach((n, i) => tone(note(n), { at: at + i * 0.09, gain: 0.07, attack: 0.02, decay: 0.6, type: 'triangle' }));
}

/** A curious little rise, for a guess that needs a word of explanation. */
export function aside() {
  if (!ctx) return;
  pluck(note(4), 0, 0.12);
  pluck(note(6), 0.11, 0.12);
}

export function finale() {
  if (!ctx) return;
  [0, 2, 3, 5, 7, 8, 10].forEach((n, i) => pluck(note(n), i * 0.09, 0.18));
  [0.5, 0.75, 1, 1.25].forEach((r) => tone(ROOT * r, { at: 0.65, gain: 0.1, attack: 0.08, decay: 2.4 }));
}
