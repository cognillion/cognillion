// The shape of a branch: a bold, smooth curve that gets a little thinner on its way. Everything is worked out from numbers
// alone, so that the tree on the page and the one in the picture are the same.

export const LEAF = 'M0 0C4-7 12-8.4 19 0C12 8.4 4 7 0 0Z'; // one of the player's leaves, 19 long, from its stalk to its tip
const EVERY = 8; // pixels from one point of a branch to the next
const TIP = 26; // how far behind the tip of a growing branch it has its full width
const f = (v) => v.toFixed(1);

/**
 * The middle of a branch from `a` to `b`, as a list of { x, y, at, angle }, where `at` is how far along it is. It leaves straight
 * down, and has come to stand right above `b` at the height `turn`.
 */
export function line(a, b, turn) {
  const down = turn - a.y;
  const bend = down * 0.55;
  const points = [];
  let at = 0;
  const put = (x, y) => {
    const last = points.at(-1);
    if (last) at += Math.hypot(x - last.x, y - last.y);
    points.push({ x, y, at });
  };
  const n = Math.max(6, Math.min(40, Math.ceil((Math.hypot(b.x - a.x, down) * 1.12) / EVERY)));
  for (let i = 0; i <= n; i++) {
    const [t, u] = [i / n, 1 - i / n];
    const [start, end] = [u ** 3 + 3 * u * u * t, 3 * u * t * t + t ** 3];
    put(start * a.x + end * b.x, u ** 3 * a.y + 3 * u * u * t * (a.y + bend) + 3 * u * t * t * (turn - bend) + t ** 3 * turn);
  }
  const m = Math.ceil((b.y - turn) / EVERY);
  for (let i = 1; i <= m; i++) put(b.x, turn + ((b.y - turn) * i) / m);
  points.forEach((p, i) => {
    const [before, after] = [points[Math.max(0, i - 1)], points[Math.min(points.length - 1, i + 1)]];
    p.angle = Math.atan2(after.y - before.y, after.x - before.x);
  });
  return points;
}

/** The point at a share of the way along, from 0 to 1. */
export function pointAt(points, share) {
  const goal = share * points.at(-1).at;
  let i = 1;
  while (i < points.length - 1 && points[i].at < goal) i++;
  const [p, q] = [points[i - 1], points[i]];
  const t = q.at > p.at ? Math.min(1, Math.max(0, (goal - p.at) / (q.at - p.at))) : 0;
  return { x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t, at: goal, angle: p.angle + (q.angle - p.angle) * t };
}

/**
 * The outline of a branch, `wide` where it begins and `thin` where it ends, as the data of a path. Its ends are round. Only the
 * part between the shares `from` and `to` is there yet, and it's pointed where it's still growing.
 */
export function limb(points, { wide, thin, from = 0, to = 1, k = 1 }) {
  if (to - from < 0.002) return '';
  const all = Math.max(1, points.at(-1).at);
  const [first, last] = [from * all, to * all];
  const ends = [0, 0.15, 0.5, 1].map((share) => (share * Math.min(thin, last - first)) / 2);
  const near = ends.at(-1);
  const here = [
    ...ends.map((d) => pointAt(points, (first + d) / all)),
    ...points.filter(({ at }) => at > first + near + 0.5 && at < last - near - 0.5),
    ...ends.reverse().map((d) => pointAt(points, (last - d) / all)),
  ];
  const round = (gone, long) => { const t = Math.min(1, Math.max(0, gone / long)); return Math.sqrt(1 - (1 - t) ** 2); };
  const [head, tail] = [from > 0 ? TIP * k : thin / 2, to < 1 ? TIP * k : thin / 2];
  const half = ({ at }) => Math.max(0.2, ((thin + (wide - thin) * (1 - at / all)) / 2) * Math.min(round(at - first, head), round(last - at, tail)));
  const [one, other] = [[], []];
  here.forEach((p) => {
    const [x, y] = [-Math.sin(p.angle) * half(p), Math.cos(p.angle) * half(p)];
    one.push([p.x + x, p.y + y]);
    other.push([p.x - x, p.y - y]);
  });
  const edge = (side) => side.slice(1).map(([x, y], i) => { const [px, py] = side[i]; return `Q${f(px)} ${f(py)} ${f((px + x) / 2)} ${f((py + y) / 2)}`; }).join('') + `L${side.at(-1).map(f).join(' ')}`;
  return `M${one[0].map(f).join(' ')}${edge(one)}L${other.at(-1).map(f).join(' ')}${edge(other.reverse())}Z`;
}
