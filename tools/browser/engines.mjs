// node engines.mjs install : downloads the engines (about 700 MB, into tools/browser/engines/ or the folder that ENGINES names). Nothing else on the computer changes.
// node engines.mjs <ios15|safari|firefox> <out folder> '<name>|<WxH[@scale]>|<query, or a whole address>|<step; step; …>' … : plays the new game in that engine, all cases side by side.
// Steps, as in steps.mjs: wait 500 · calm (until nothing moves) · shot <name> · right · wrong · go (the first button) · press <css> · type <text> · key Enter · js <code without a semicolon>
// The two Safari engines are WebKit 15.4, which is what an iPhone 7 has, and the newest one. Here they have no sound, and the older one draws bold text as thin.
import { execSync } from 'node:child_process';
import { createReadStream, existsSync, mkdirSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { FOLDER } from './lib.mjs';

const HOME = process.env.ENGINES ?? fileURLToPath(new URL('engines/', import.meta.url));
const SETS = { old: ['1.22.2', 'webkit'], new: ['1.66.1', 'webkit firefox'] };
const [which, out, ...cases] = process.argv.slice(2);
const browsers = (set) => path.join(HOME, `${set}-browsers`);

if (which === 'install') {
  for (const [set, [version, engines]] of Object.entries(SETS)) {
    const cwd = path.join(HOME, set);
    mkdirSync(cwd, { recursive: true });
    const run = (command) => execSync(command, { cwd, stdio: 'inherit', env: { ...process.env, PLAYWRIGHT_BROWSERS_PATH: browsers(set) } });
    run('npm init -y --silent'); run(`npm install --silent playwright-core@${version}`); run(`npx playwright-core install ${engines}`);
  }
  process.exit();
}

const set = which === 'ios15' ? 'old' : 'new';
if (!existsSync(browsers(set))) throw new Error('The engines aren’t here yet: node tools/browser/engines.mjs install');
process.env.PLAYWRIGHT_BROWSERS_PATH = browsers(set);
const playwright = createRequire(path.join(HOME, set, 'x.js'))('playwright-core');
mkdirSync(out, { recursive: true });

// Safari's engine is strict about files from the disk, so the game comes from a small server, on this computer only.
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2' };
const server = createServer((request, response) => {
  const file = path.join(FOLDER, decodeURIComponent(new URL(request.url, 'http://x').pathname));
  if (!path.resolve(file).startsWith(path.resolve(FOLDER)) || !existsSync(file) || statSync(file).isDirectory()) return response.writeHead(404).end();
  response.writeHead(200, { 'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream' });
  return createReadStream(file).pipe(response);
});
await new Promise((ready) => { server.listen(0, '127.0.0.1', ready); });
const GAME = `http://127.0.0.1:${server.address().port}/index.html?`;

const calm = () => !talk.classList.contains('away') && !talk.classList.contains('early') && !talk.dataset.busy && !!talk.querySelector('button, input') && !ticking && Air.resting && !(scene === 'title' && now.web !== 1);
const answer = (good) => {
  const rights = word.steps.map((step) => told(step.right));
  const button = [...talk.querySelectorAll('.row [data-x]:not(.no, .hole)')].find((x) => rights.includes(x.dataset.x) === good);
  if (button) { button.click(); return button.dataset.x; }
  const input = talk.querySelector('input');
  if (!input) return 'nothing to answer';
  const question = (talk.querySelector('#clue') ?? talk.querySelector('.asks')).textContent;
  const step = word.steps.find((x) => question.includes((x.write ?? told(x.ask)).replace(/\*/g, '').slice(0, 20))) ?? word.steps.at(-1);
  input.value = good ? told(step.right) : 'zzz';
  talk.querySelector('form button').click();
  return input.value;
};

const browser = await playwright[which === 'firefox' ? 'firefox' : 'webkit'].launch({ headless: true });
console.log(which, browser.version());
let bad = 0;
await Promise.all(cases.map(async (one) => {
  const [name, size, query, steps = ''] = one.split('|');
  const [, width, height, scale = 1] = size.match(/(\d+)x(\d+)(?:@([\d.]+))?/).map(Number);
  const phone = width < 700;
  const from = Date.now();
  const log = (...words) => console.log(name.padEnd(12), ((Date.now() - from) / 1000).toFixed(1).padStart(5), ...words);
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: scale || 1, ...(which !== 'firefox' && phone ? { isMobile: true, hasTouch: true } : {}) });
  const page = await context.newPage();
  page.setDefaultTimeout(20000);
  page.on('pageerror', (e) => { bad++; log('ERROR', String(e.message).slice(0, 260), String(e.stack ?? '').split('\n').slice(0, 2).join(' ').slice(0, 200)); });
  page.on('console', (m) => { if (m.type() === 'error' && !/interactive-widget/.test(m.text())) { bad++; log('console', m.text().slice(0, 240)); } });
  try {
    await page.goto(/^https?:/.test(query) ? query : GAME + query, { waitUntil: 'load' });
    for (const step of steps.split(';').map((x) => x.trim()).filter(Boolean)) {
      const [, verb, rest = ''] = step.match(/^(\S+)\s*([^]*)$/);
      if (verb === 'wait') await page.waitForTimeout(Number(rest));
      else if (verb === 'calm') { await page.waitForTimeout(300); await page.waitForFunction(calm); } else if (verb === 'shot') await page.screenshot({ path: path.join(out, `${name}-${rest}.png`) });
      else if (verb === 'right' || verb === 'wrong') log(verb, await page.evaluate(answer, verb === 'right'));
      else if (verb === 'go') await page.evaluate(() => { talk.querySelector('.row button').click(); });
      else if (verb === 'press') { const e = page.locator(rest).first(); await (which !== 'firefox' && phone ? e.tap() : e.click()); } else if (verb === 'type') await page.locator('#talk input').fill(rest);
      else if (verb === 'key') await page.keyboard.press(rest);
      else if (verb === 'js') { const value = await page.evaluate(rest); if (value !== undefined && value !== null) log(typeof value === 'string' ? value : JSON.stringify(value)); } else throw new Error(`what is ${verb}?`);
    }
    log('done');
  } catch (e) { bad++; log('STOPPED', e.message.split('\n')[0]); await page.screenshot({ path: path.join(out, `${name}-stopped.png`) }).catch(() => {}); }
  await context.close();
}));
await browser.close();
server.close();
console.log(bad ? `${bad} with something to look at` : 'no mistakes');
