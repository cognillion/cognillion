// node states.mjs <out folder> <part>-<lang>-<WxH[@scale]>[-dark][-easy|-advanced][:state[,state …]][:x,y,w,h] … : pictures of the states of a part (tour.mjs), all of them or only those named, whole or cut out. SPEED=1 plays as fast as a player sees it, QUERY=flat adds to the address
import { mkdirSync } from 'node:fs'; import { launch, tour, read } from './tour.mjs'; const [out, ...cases] = process.argv.slice(2); mkdirSync(out, { recursive: true });
const b = await launch(); await Promise.all(cases.map(async (one) => {
  const [name, states = '', cut = ''] = one.split(':'); const { part, ...rest } = read(name); const want = states.split(',').filter(Boolean); const [x, y, width, height] = cut.split(',').map(Number);
  const errors = await tour(b, part, { ...rest, query: process.env.QUERY ?? '', speed: Number(process.env.SPEED ?? 3) }, async (p, state) => { if (want.length && !want.includes(state)) return; await p.screenshot({ path: `${out}/${name.replace('@', '_')}-${state.replace(/[^\w.]+/g, '_')}.png`, ...(cut ? { clip: { x, y, width, height } } : {}) }); });
  for (const e of errors) console.log(one, e);
})); await b.close();
