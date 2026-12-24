// Makes public/js/land.js, the outline of the land on the map behind the page, from Natural Earth (public domain):
//
//     curl -LO https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_land.geojson
//     node tools/build_map.mjs ne_50m_land.geojson
//
// The projection and the size of the map are in public/js/atlas.js. Run this again after changing them.

import fs from 'node:fs';
import { project, SHEET } from '../public/js/atlas.js';

const FINE = 0.9; // how far, in map units, the outline may stray from the real coast
const SMALLEST = 14; // islands smaller than this, in square units, are left out

/** Cut a ring down to the part on one side of a straight line (Sutherland and Hodgman). */
const cut = (ring, axis, limit, above) => ring.flatMap((p, i) => {
  const q = ring[(i + 1) % ring.length];
  const [pin, qin] = [p, q].map((v) => (above ? v[axis] >= limit : v[axis] <= limit));
  const t = (limit - p[axis]) / (q[axis] - p[axis]);
  const cross = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  return [...(pin ? [p] : []), ...(pin !== qin ? [cross] : [])];
});
const crop = (ring, [l, r], [t, b]) => [[0, l, true], [0, r, false], [1, t, true], [1, b, false]].reduce((all, [axis, limit, above]) => (all.length ? cut(all, axis, limit, above) : all), ring);

/** Leave out every point that the line hardly needs (Douglas and Peucker). */
function simplify(points) {
  if (points.length < 3) return points;
  const [a, b] = [points[0], points.at(-1)];
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const away = ([x, y]) => (length ? Math.abs((b[0] - a[0]) * (a[1] - y) - (a[0] - x) * (b[1] - a[1])) / length : Math.hypot(x - a[0], y - a[1]));
  let far = 0;
  points.forEach((p, i) => { if (away(p) > away(points[far])) far = i; });
  if (away(points[far]) <= FINE || !far) return [a, b];
  return [...simplify(points.slice(0, far + 1)), ...simplify(points.slice(far)).slice(1)];
}

const area = (ring) => Math.abs(ring.reduce((sum, [x, y], i) => { const [u, v] = ring[(i + 1) % ring.length]; return sum + x * v - u * y; }, 0)) / 2;

const { features } = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const rings = features.flatMap(({ geometry: { type, coordinates } }) => (type === 'Polygon' ? coordinates : coordinates.flat()));
const paths = rings
  .map((ring) => crop(ring, [-75, 165], [-35, 84])) // far enough around to fill the corners, near enough to project well
  .map((ring) => crop(ring.map(project), [SHEET.x, SHEET.x + SHEET.width], [SHEET.y, SHEET.y + SHEET.height]))
  .filter((ring) => ring.length > 3 && area(ring) > SMALLEST)
  .map((ring) => {
    const half = Math.floor(ring.length / 2); // a ring has no ends to hold on to, so take it in two halves
    return [...simplify(ring.slice(0, half + 1)), ...simplify([...ring.slice(half), ring[0]]).slice(1, -1)];
  })
  .filter((ring) => ring.length > 2)
  .map((ring) => `M${ring.map(([x, y]) => `${Math.round(x)} ${Math.round(y)}`).join('L')}Z`);

fs.writeFileSync(new URL('../public/js/land.js', import.meta.url), `// The land on the map, made by tools/build_map.mjs from Natural Earth (public domain).\nexport const LAND = '${paths.join('')}';\n`);
console.log(paths.length, 'outlines,', paths.join('').length, 'bytes');
