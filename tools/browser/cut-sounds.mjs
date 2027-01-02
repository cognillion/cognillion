// node cut-sounds.mjs <folder with recordings> <samples.js> : cuts the pieces below out of the recordings, evens their loudness, packs them and writes them as one script (mono, 24 kHz, a letter for each sample). sound.js unpacks them.
import { puppeteer } from './lib.mjs'; import fs from 'node:fs';
const [dir, out] = process.argv.slice(2);
const PIECES = { // name: [file, from, to, take away what's lower than (Hz)]
  rustleLong: ['leaves.mp3', 2.8, 4.6, 150], rustle1: ['leaves.mp3', 22.25, 22.95, 150], rustle2: ['leaves.mp3', 23.3, 24.05, 150], rustle3: ['leaves.mp3', 25.2, 26, 150], rustle4: ['leaves.mp3', 27.35, 28.35, 150],
  tear: ['364697.mp3', 0.75, 1.5, 200], burst: ['387083.mp3', 0.07, 0.25, 80], root1: ['594401.mp3', 0.5, 0.75, 70], root2: ['594401.mp3', 0.94, 1.2, 70], root3: ['594401.mp3', 1.7, 2.05, 70],
  snap1: ['697264.mp3', 5.48, 5.75, 120], snap2: ['697264.mp3', 19, 19.8, 120], snap3: ['697264.mp3', 21.95, 22.6, 80], snap4: ['697264.mp3', 24.15, 24.4, 120], celery: ['388020.mp3', 0.2, 0.42, 120],
  creak1: ['creak.ogg', 0.2, 0.95, 90], creak2: ['creak.ogg', 1.15, 2.1, 90], creak3: ['creak.ogg', 2.9, 3.6, 90], squeak: ['347353.mp3', 0.24, 0.66, 200], cork: ['347353.mp3', 2, 2.5, 50], plop: ['447910.mp3', 0, 0.2, 80],
  gust: ['711441.mp3', 0, 2.2, 150], blizzard: ['700233.mp3', 3, 5.2, 110], hail: ['334247.mp3', 9.3, 10.6, 250], birds: ['182502.mp3', 0.85, 3, 900], cicada: ['321591.mp3', 1, 2.5, 1800], rain: ['521375.mp3', 5, 7.2, 350],
  soil1: ['384361.mp3', 8.15, 8.75, 60], soil2: ['384361.mp3', 12.05, 12.75, 60], soil3: ['384361.mp3', 16.25, 16.8, 60],
};
const b = await puppeteer.launch(); const p = await b.newPage();
const files = Object.fromEntries([...new Set(Object.values(PIECES).map((x) => x[0]))].map((f) => [f, fs.readFileSync(`${dir}/${f}`).toString('base64')]));
await p.evaluate(async (files) => { window.whole = {}; for (const [f, d] of Object.entries(files)) whole[f] = await new OfflineAudioContext(1, 1, 44100).decodeAudioData(Uint8Array.from(atob(d), (c) => c.charCodeAt(0)).buffer); }, files);
const made = {};
// In front of every 32 samples stand two letters: how large their steps are, and what a step starts from (nothing, the sample before, or the line through the two before). Whatever comes closest is taken.
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'; const LONG = 32; const size = (k) => 0.5 * 1.13 ** k;
function pack(x) {
  let text = ''; let [a, b] = [0, 0];
  for (let i = 0; i < x.length; i += LONG) {
    const part = x.slice(i, i + LONG); while (part.length < LONG) part.push(0); let best = null;
    for (const way of [0, 1, 2]) for (let k = 0; k < 64; k++) { const s = size(k); let [p, q] = [a, b]; let codes = ''; let cost = 0; let fits = true; for (const v of part) { const guess = way ? (way === 1 ? p : 2 * p - q) : 0; const c = Math.round((v - guess) / s) + 32; if (c < 0 || c > 63) { fits = false; break; } const got = guess + (c - 32) * s; cost += (got - v) ** 2; codes += LETTERS[c]; [q, p] = [p, got]; } if (fits) { if (!best || cost < best.cost) best = { cost, text: LETTERS[k] + LETTERS[way] + codes, a: p, b: q }; break; } }
    text += best.text; a = best.a; b = best.b;
  }
  return text;
}
for (const [name, [file, from, to, low]] of Object.entries(PIECES)) made[name] = pack(await p.evaluate(async (file, from, to, low) => {
  const RATE = 24000; const long = to - from + 0.4; const ctx = new OfflineAudioContext(1, Math.ceil(long * RATE), RATE); const s = new AudioBufferSourceNode(ctx, { buffer: whole[file] }); const f1 = new BiquadFilterNode(ctx, { type: 'highpass', frequency: low }); const f2 = new BiquadFilterNode(ctx, { type: 'highpass', frequency: low });
  s.connect(f1).connect(f2).connect(ctx.destination); s.start(0, from, long); let x = (await ctx.startRendering()).getChannelData(0);
  // Start where it's first heard: a recording that begins quietly would come too late
  let most = 0; for (let i = 0; i < x.length - 0.4 * RATE; i++) most = Math.max(most, Math.abs(x[i])); let first = 0; while (Math.abs(x[first]) < most * 0.16) first++; first = Math.max(0, first - Math.round(0.008 * RATE)); x = x.slice(first, Math.min(x.length, first + Math.round((to - from) * RATE)));
  const [a, z] = [0.004 * RATE, Math.min(0.12, long * 0.3) * RATE]; let peak = 0; for (let i = 0; i < x.length; i++) { x[i] *= Math.min(1, i / a, (x.length - i) / z); peak = Math.max(peak, Math.abs(x[i])); }
  // Peaks of a snap are far above the rest: hold them back a little, so that the body can be heard
  const pcm = new Int16Array(x.length); for (let i = 0; i < x.length; i++) pcm[i] = Math.tanh((x[i] / peak) * 2.2) / Math.tanh(2.2) * 0.92 * 32767;
  return Array.from(pcm);
}, file, from, to, low));
fs.writeFileSync(out, `// Short pieces of recordings: one channel, 24,000 samples a second, a letter for each. sound.js unpacks them, and SOUNDS.md says where they come from.\nconst SAMPLES = {\n${Object.entries(made).map(([name, text]) => `  ${name}: '${text}',`).join('\n')}\n};\n`);
console.log(Object.keys(made).length, 'pieces,', Math.round(fs.statSync(out).size / 1024), 'KB'); await b.close();
