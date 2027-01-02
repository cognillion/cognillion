// Puts the new game on the site, at /new/. It lives in drafts/strangers-modes, where it opens without a server. npm run dev and npm run deploy do
// this by themselves:
//
//   node tools/build_new.mjs
//
// public/new/ isn't kept in git. Its scripts share one scope, so for the web they become a single file, in the order in which index.html names them.

import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const FROM = new URL('../drafts/strangers-modes/', import.meta.url);
const TO = new URL('../public/new/', import.meta.url);
const read = (name) => readFileSync(new URL(name, FROM), 'utf8');

/** What a script declares for all the others. A name that two of them use would mean something else once they're one file. */
const declared = (code) => [...code.matchAll(/^(?:async )?(?:function\*?|const|let|class) (\w+)/gm)].map((m) => m[1]);

export function pages() {
  const html = read('index.html');
  const scripts = [...html.matchAll(/<script src="([\w.]+)"><\/script>\n/g)].map((m) => m[1]);
  const owner = {};
  for (const name of scripts) {
    for (const word of declared(read(name))) {
      if (owner[word]) throw new Error(`${word} is declared in ${owner[word]} and in ${name}`);
      owner[word] = name;
    }
  }
  const fonts = [...read('style.css').matchAll(/url\((fonts\/[\w.-]+)\)/g)].map((m) => m[1]);
  const head = ['<meta name="robots" content="noindex">', '<link rel="icon" href="/icon.svg">', ...fonts.map((file) => `<link rel="preload" href="${file}" as="font" type="font/woff2" crossorigin>`), '<link rel="stylesheet" href="style.css">'];
  return {
    'index.html': html.replace(/<!--[\s\S]*?-->\n/, '').replace('<link rel="stylesheet" href="style.css">', head.join('\n')).replace(/<script src="[\w.]+"><\/script>\n/g, '').replace('</html>', '<script src="game.js"></script>\n</html>'),
    'game.js': scripts.map((name) => `// ---- ${name} ----\n${read(name).trimEnd()}\n;`).join('\n'),
    'style.css': read('style.css'),
    'samples.js': read('samples.js'),
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const made = pages();
  rmSync(TO, { recursive: true, force: true });
  mkdirSync(new URL('fonts/', TO), { recursive: true });
  for (const [name, text] of Object.entries(made)) writeFileSync(new URL(name, TO), text);
  for (const file of readdirSync(new URL('fonts/', FROM))) if (/\.(woff2|txt)$/.test(file)) cpSync(new URL(`fonts/${file}`, FROM), new URL(`fonts/${file}`, TO));
  console.log(`public/new: ${Object.entries(made).map(([name, text]) => `${name} ${Math.round(Buffer.byteLength(text) / 1024)} KB`).join(', ')}`);
}
