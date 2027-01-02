// node pic-crop.mjs <out.png> <zoom> file:x:y:w:h … : cut-outs, enlarged, side by side
import { puppeteer } from './lib.mjs'; import fs from 'node:fs';
const [out, zoom, ...list] = process.argv.slice(2); const z = Number(zoom);
const b = await puppeteer.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage(); await p.setViewport({ width: 1800, height: 400 });
await p.setContent(`<body style="margin:0;background:#888;display:flex;flex-wrap:wrap;gap:6px">${list.map((c) => { const [, f, x, y, w, h] = c.match(/^(.+):(\d+):(\d+):(\d+):(\d+)$/); return `<div style="width:${w * z}px;height:${h * z}px;overflow:hidden;position:relative"><img style="position:absolute;left:${-x * z}px;top:${-y * z}px;transform-origin:0 0;transform:scale(${z});image-rendering:pixelated" src="data:image/png;base64,${fs.readFileSync(f).toString('base64')}"></div>`; }).join('')}`);
await p.screenshot({ path: out, fullPage: true }); await b.close();
