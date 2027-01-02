// node old-phone.mjs <out folder> : drafts/strangers-modes in a browser that pretends to be older: without requestIdleCallback and inert, without text-wrap, color-mix and dvh, and with the light calculated in half precision only, as on many phones. Plays both pairs in both languages with a wrong answer each, opens the map and the whole family, digs deeper, and lists every mistake.
import { GAME, FOLDER } from './lib.mjs'; import fs from 'node:fs'; import { launch, ready, choose, wait } from './tour.mjs'; const out = process.argv[2] ?? '.'; fs.mkdirSync(out, { recursive: true }); const b = await launch(); const game = GAME;
const older = () => {
  delete window.requestIdleCallback; delete window.cancelIdleCallback; delete HTMLElement.prototype.inert; delete Element.prototype.checkVisibility;
  const get = WebGL2RenderingContext.prototype.getExtension; window.asked = []; WebGL2RenderingContext.prototype.getExtension = function (name) { window.asked.push(name); return name === 'EXT_color_buffer_float' || name === 'KHR_parallel_shader_compile' || name === 'OES_texture_float_linear' ? null : get.call(this, name); };
};
await Promise.all([['en', 1], ['en', 2], ['he', 1], ['he', 2]].map(async ([lang, n]) => {
  const p = await (await b.createBrowserContext()).newPage(); const errors = []; p.on('pageerror', (e) => errors.push(String(e.stack).slice(0, 300))); p.on('console', (m) => { if (['warn', 'error', 'warning'].includes(m.type()) && !m.text().includes('AudioContext')) errors.push(m.text().slice(0, 300)); });
  await p.setRequestInterception(true); p.on('request', async (r) => { if (!r.url().endsWith('style.css')) return r.continue(); const css = fs.readFileSync(`${FOLDER}style.css`, 'utf8').replace(/text-wrap: \w+;/g, '').replace(/100dvh/g, '100vh').replace(/color: color-mix\([^;]*;/g, 'color: inherit;').replace(/overflow: clip;/g, ''); return r.respond({ status: 200, contentType: 'text/css', body: css }); });
  await p.evaluateOnNewDocument(older); await p.setViewport({ width: 375, height: 553, deviceScaleFactor: 2, isMobile: true, hasTouch: true }); await p.goto(`${game}index.html?lang=${lang}&word=${n}&light&speed=2`); const shot = (name) => p.screenshot({ path: `${out}/${lang}${n}-${name}.png` });
  try {
    for (let i = 0; i < 3; i++) { await ready(p); await p.evaluate((i) => { window.nth = i; }, i); await choose(p, false); await wait(900); await ready(p); if (!i) await shot('wrong'); await choose(p, true); await wait(1200); await ready(p, 20000); if (i < 2) { await p.evaluate(() => document.getElementById('go').click()); await wait(300); } }
    await wait(3500); await shot('end'); await p.evaluate(() => document.querySelector('#talk .read').click()); await wait(3500); await shot('map'); await p.evaluate(() => document.getElementById('shut').click()); await wait(900); await ready(p); await p.evaluate(() => document.getElementById('whole').click()); await wait(3500); await ready(p); await shot('family');
  } catch (e) { errors.push(`stopped: ${String(e.message).slice(0, 200)}`); await shot('stopped'); }
  console.log(lang, n, await p.evaluate(() => JSON.stringify({ light: Light.on, level: Light.level, asked: [...new Set(window.asked)] })), errors.length ? errors.slice(0, 3).join('\n   ') : 'no mistakes');
}));
await b.close();
