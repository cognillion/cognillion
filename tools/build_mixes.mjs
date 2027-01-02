// Safari can mix colours only since 16.2, and there are iPhones that will never have it. For them the mixed colours from the top of
// public/style.css stand ready-made at its end. Run this after changing any colour (test/colours.test.js notices when it's due):
//
//   node tools/build_mixes.mjs

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const FILE = new URL('../public/style.css', import.meta.url);
const START = '/* ---- For browsers that can’t mix colours, written by tools/build_mixes.mjs ---- */';

/** The variables of the first rule that starts like this. */
function variables(css, start) {
  const from = css.indexOf(start);
  return Object.fromEntries([...css.slice(from, css.indexOf('\n}', from)).matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value]));
}

const linear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const curved = (c) => (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055);
const times = (rows, v) => rows.map((row) => row.reduce((sum, n, i) => sum + n * v[i], 0));
// Oklab, as in https://bottosson.github.io/posts/oklab/
const toLab = (rgb) => times([[0.2104542553, 0.793617785, -0.0040720468], [1.9779984951, -2.428592205, 0.4505937099], [0.0259040371, 0.7827717662, -0.808675766]],
  times([[0.4122214708, 0.5363325363, 0.0514459929], [0.2119034982, 0.6806995451, 0.1073969566], [0.0883024619, 0.2817188376, 0.6299787005]], rgb.map(linear)).map(Math.cbrt));
const fromLab = (lab) => times([[4.0767416621, -3.3077115913, 0.2309699292], [-1.2684380046, 2.6097574011, -0.3413193965], [-0.0041960863, -0.7034186147, 1.7076147010]],
  times([[1, 0.3963377774, 0.2158037573], [1, -0.1055613458, -0.0638541728], [1, -0.0894841775, -1.291485548]], lab).map((n) => n ** 3)).map(curved);

/** What a value comes to: red, green and blue from 0 to 1, and how much of it there is. */
function read(value, all) {
  const name = value.match(/^var\(--([\w-]+)\)$/);
  if (name) return read(all[name[1]], all);
  if (value[0] === '#') return [[1, 3, 5].map((i) => parseInt(value.slice(i, i + 2), 16) / 255), 1];
  const mix = value.match(/^color-mix\(in (srgb|oklab), (.+) ([\d.]+)%, (.+)\)$/);
  if (!mix) throw new Error(`style.css: can't read the colour ${value}`);
  const [, space, one, share, two] = mix;
  const [a] = read(one, all);
  if (two === 'transparent') return [a, share / 100];
  const [from, to] = space === 'oklab' ? [toLab, fromLab] : [(c) => c, (c) => c];
  const [p, q] = [a, read(two, all)[0]].map(from);
  return [to(p.map((c, i) => (c * share) / 100 + q[i] * (1 - share / 100))), 1];
}

const hex = ([rgb, alpha]) => `#${[...rgb, ...(alpha < 1 ? [alpha] : [])].map((c) => Math.round(Math.min(1, Math.max(0, c)) * 255).toString(16).padStart(2, '0')).join('')}`;

/** The end of the stylesheet, from the colours at its top. */
export function readyMade(css) {
  const light = variables(css, ':root {');
  const dark = { ...light, ...variables(css, ":root[data-theme='dark'] {") };
  const mixed = Object.keys(light).filter((name) => /color-mix|^var\(/.test(light[name]) && !/^(words|ui)$/.test(name));
  const lines = (all) => mixed.map((name) => `--${name}: ${hex(read(all[name], all))};`).join(' ');
  return `${START}
@supports not (color: color-mix(in srgb, red, red)) {
  :root { ${lines(light)} }
  :root[data-theme='dark'] { ${lines(dark)} }
  .era { background: linear-gradient(transparent, var(--own) 90px); }
  .falling .blade { fill: var(--leaf); }
}
`;
}

export const withoutReadyMade = (css) => css.split(START)[0];

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const css = withoutReadyMade(readFileSync(FILE, 'utf8'));
  writeFileSync(FILE, `${css.trimEnd()}\n\n${readyMade(css)}`);
}
