// What the page fetches: the small file for each day has all that's needed, every letter is in the typefaces, and the browser is told
// at once about everything that main.js asks for.

import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { brotliDecompressSync } from 'node:zlib';
import * as g from '../public/js/game.js';
import { whence } from '../public/js/judge.js';
import { dayFile, edition, indexFile } from '../tools/split.mjs';

const PAGE = new URL('../public/', import.meta.url);
const read = (file) => readFileSync(new URL(file, PAGE), 'utf8');

for (const lang of ['en', 'he']) {
  const all = await edition(lang);
  const days = Array.from({ length: all.trees.length / g.ROUNDS }, (_, i) => dayFile(all, i + 1));

  test(`${lang}: the file for a day makes the same trees as the whole list`, () => {
    const common = [...all.rules.plain];
    days.forEach((file, i) => {
      const rules = { ...all.rules, plain: new Set(file.plain.split(' ')) };
      const own = g.parse(file.words, rules, file.lexicon);
      const whole = all.trees.slice(i * g.ROUNDS, (i + 1) * g.ROUNDS);
      assert.deepEqual(own.map((t) => t.word), whole.map((t) => t.word));
      own.forEach((t, j) => {
        const same = whole[j];
        assert.deepEqual(t.nodes, same.nodes, t.word);
        assert.deepEqual(g.questionsFor(t), g.questionsFor(same), t.word);
        assert.deepEqual(g.cluesFor(t), g.cluesFor(same), t.word);
        // Any form of an answer gets the same reply, whichever of the two is asked.
        const some = common.filter((_, k) => k % 61 === (3 * i + j) % 61);
        for (const word of [...[...same.byLoose.keys()].flatMap((key) => [key, `ה${key}`]), ...some]) assert.equal(g.check(t, new Set(), word).type, g.check(same, new Set(), word).type, `${t.word}: ${word}`);
        for (const { wrong } of g.questionsFor(t)) for (const word of wrong) assert.deepEqual(file.whence[t.word][word] ?? null, whence(same, word, all.every), `${t.word}: ${word}`);
      });
    });
  });

  test(`${lang}: the index has every word in its place, and a tree each for the title and for the lesson`, () => {
    const index = indexFile(all);
    assert.deepEqual(index.words, all.trees.map((t) => t.word));
    for (const text of [index.demo, index.learn]) assert.equal(g.parse(text, all.rules).length, 1);
  });

  test(`${lang}: what old books have is about a word that's on the tree, and short`, () => {
    const spaced = (text) => text.normalize('NFD').replace(/\p{M}/gu, '');
    const book = lang === 'he' ? /^(משנה, |תלמוד, )?[א-ת׳״ ]+( [א-ת]+, [א-ת]+| ע״[אב])$/ : /(\b1\d{3}s?|\b20\d\d)$/;
    let count = 0;
    for (const [word, firsts] of Object.entries(all.firsts)) {
      const tree = all.every.find((t) => t.word === word);
      for (const [form, [where, quote = '']] of Object.entries(firsts)) {
        count++;
        assert.ok(tree?.nodes.some((n) => n.form === form && n.lang === all.rules.language), `${form}@${word}`);
        assert.match(where, book, form);
        assert.ok(quote.length <= 100 && spaced(quote).length <= 80 && where.length <= 60, `${form}@${word}: ${quote} (${where})`);
        assert.ok(!quote || lang === 'he' || g.normalize(quote).includes(g.normalize(form).slice(0, 2)), `${form}@${word}: ${quote}`);
      }
    }
    assert.equal(count, read(`js/${lang}/firsts.js`).split('\n').filter((line) => /^[^/].*?: /.test(line)).length);
    for (const file of days) for (const [word, firsts] of Object.entries(file.firsts)) assert.deepEqual(firsts, all.firsts[word] ?? {});
  });

  test(`${lang}: a day is quick to fetch`, () => {
    for (const [i, file] of days.entries()) assert.ok(JSON.stringify(file).length < 60_000, `day ${i + 1}: ${JSON.stringify(file).length}`);
  });
}

/** Which characters a .woff2 has. The list of them, "cmap", is in there as it is, once it's unpacked. */
function letters(file) {
  const data = readFileSync(new URL(`fonts/${file}`, PAGE));
  let at = 48;
  const base128 = () => { let n = 0; for (;;) { const byte = data[at++]; n = n * 128 + (byte & 127); if (byte < 128) return n; } };
  const KNOWN = 10; // tables with an odd way of being packed: glyf and loca
  let [from, cmap] = [0, null];
  for (let i = data.readUInt16BE(12); i > 0; i--) {
    const flags = data[at++];
    const tag = flags & 63;
    if (tag === 63) at += 4;
    const long = base128();
    const packed = [KNOWN, KNOWN + 1].includes(tag) ? flags >> 6 !== 3 : flags >> 6 !== 0;
    const size = packed ? base128() : long;
    if (tag === 0) cmap = [from, size];
    from += size;
  }
  const table = brotliDecompressSync(data.subarray(at, at + data.readUInt32BE(20))).subarray(cmap[0], cmap[0] + cmap[1]);
  const has = new Set();
  for (let i = 0; i < table.readUInt16BE(2); i++) {
    const sub = table.subarray(table.readUInt32BE(4 + 8 * i + 4));
    if (sub.readUInt16BE(0) === 12) {
      for (let j = 0; j < sub.readUInt32BE(12); j++) for (let c = sub.readUInt32BE(16 + 12 * j); c <= sub.readUInt32BE(20 + 12 * j); c++) has.add(c);
    } else if (sub.readUInt16BE(0) === 4) {
      const count = sub.readUInt16BE(6) / 2;
      for (let j = 0; j < count; j++) for (let c = sub.readUInt16BE(16 + 2 * count + 2 * j); c <= sub.readUInt16BE(14 + 2 * j) && c < 0xffff; c++) has.add(c);
    }
  }
  return has;
}

// The few words in Sanskrit, Armenian or Phoenician letters are left to the device.
test('every letter of the game is in its typefaces: run tools/build_fonts.py if one is missing', () => {
  const sets = Object.fromEntries(['literata', 'cognillion-rest', 'cognillion-sans', 'frank-ruhl-libre-2', 'heebo', 'noto-naskh-arabic'].map((name) => [name, letters(`${name}.woff2`)]));
  assert.ok(sets.literata.has(0x61) && !sets.literata.has(0x5d0) && sets.heebo.has(0x5d0), 'they are read correctly');
  const serif = ['literata', 'cognillion-rest', 'frank-ruhl-libre-2', 'noto-naskh-arabic'].map((name) => sets[name]);
  const plain = ['cognillion-sans', 'heebo'].map((name) => sets[name]);
  const text = ['en', 'he'].flatMap((lang) => ['words', 'questions', 'firsts'].map((file) => `js/${lang}/${file}.js`)).filter((file) => existsSync(new URL(file, PAGE))).map(read).join('');
  const words = ['en', 'he'].map((lang) => read(`js/${lang}/text.js`)).join('');
  const missing = (all, fonts) => [...new Set(all)].filter((c) => c > ' ' && /[\p{Script=Latin}\p{Script=Greek}\p{Script=Cyrillic}\p{Script=Hebrew}\p{Script=Arabic}\p{P}\p{N}\p{Script=Inherited}]/u.test(c) && c !== '\ufe0f' && !fonts.some((font) => font.has(c.codePointAt(0)))).join(' ');
  assert.equal(missing(text, serif), '');
  assert.equal(missing(words, plain), '');
});

// An iPhone 7 stays at iOS 15 for good. What Safari got later can be used where the page does without it, but not what it has to read first:
// one such pattern, and none of the scripts run. Nested rules are left out one by one, and take the layout with them.
test('an older iPhone can read the scripts and the styles', () => {
  const scripts = (folder) => readdirSync(new URL(folder, PAGE), { withFileTypes: true }).flatMap((entry) => (entry.isDirectory() ? scripts(`${folder}${entry.name}/`) : entry.name.endsWith('.js') ? [`${folder}${entry.name}`] : []));
  for (const file of scripts('js/')) assert.doesNotMatch(read(file).replace(/^ *(?:\/\*)?\*.*$|(?:^|\s)\/\/ .*$/gm, ''), /\(\?<[=!]/, `${file} has a pattern that looks back: Safari reads those only since 16.4`);
  const css = read('style.css').replace(/\/\*[^]*?\*\//g, '').replace(/url\("[^"]*"\)/g, '');
  const open = [];
  for (const [, before, brace] of css.matchAll(/([^{}]*)([{}])/g)) {
    if (brace === '}') { open.pop(); continue; }
    const rule = before.slice(before.lastIndexOf(';') + 1).trim();
    assert.ok(!open.length || open.at(-1).startsWith('@'), `style.css: "${rule}" stands inside of "${open.at(-1)}". Safari reads nested rules only since 16.5`);
    open.push(rule);
  }
  assert.equal(open.length, 0);
});

test('the browser is told at once about every file that the page starts with', () => {
  const html = read('index.html');
  const told = new Set([...html.matchAll(/<link rel="modulepreload" href="js\/([^"]+)">/g)].map(([, file]) => file));
  const needed = new Set();
  const visit = (file) => {
    for (const [, name] of read(`js/${file}`).matchAll(/^(?:import|export) .*?from '\.\/([^']+)';$/gm)) if (!needed.has(name)) { needed.add(name); visit(name); }
  };
  visit('main.js');
  assert.deepEqual([...told].sort(), [...needed].sort());
  for (const [, file] of [...read('style.css').matchAll(/url\((fonts\/[^)]+)\)/g), ...html.matchAll(/(fonts\/[\w-]+\.woff2)/g)]) assert.ok(existsSync(new URL(file, PAGE)), file);
  const used = read('style.css');
  for (const file of readdirSync(new URL('fonts/', PAGE)).filter((name) => name.endsWith('.woff2'))) assert.ok(used.includes(file), `${file} isn't used`);
});
