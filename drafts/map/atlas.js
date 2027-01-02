// The map of the roads that words took. Each language has one place on it (places.js in each edition), and a word on the
// tree is where its language was spoken. Only the arithmetic is here; mapview.js draws it.

import { lineage } from './game.js';

export const WIDTH = 1000;
export const HEIGHT = 725;
const MIDDLE = [30, 42]; // the longitude and latitude the map is centred on
const SCALE = 705;
const [LEFT, TOP] = [0.555, 0.53]; // from the edges to the middle

/** Longitude and latitude to a spot on the map, keeping areas true (Lambert's azimuthal projection). */
export function project([lon, lat]) {
  const [l, p, p0] = [lon - MIDDLE[0], lat, MIDDLE[1]].map((d) => (d * Math.PI) / 180);
  const near = Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l);
  const k = Math.sqrt(2 / (1 + near));
  return [
    (LEFT + k * Math.cos(p) * Math.sin(l)) * SCALE,
    (TOP - k * (Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l))) * SCALE,
  ];
}

const byLanguage = new Map(); // places -> language -> the id of its place
function placeOf(places, lang) {
  if (!byLanguage.has(places)) byLanguage.set(places, new Map(places.flatMap((p) => p.languages.map((l) => [l, p.id]))));
  return byLanguage.get(places).get(lang);
}

/** The id of the place a word lived in. One whose language has no place is where its nearest ancestor was. */
export function homeOf(tree, id, places) {
  for (const up of lineage(tree, id)) {
    const place = placeOf(places, tree.nodes[up].lang);
    if (place) return place;
  }
  return undefined;
}

/** The roads that these words of a tree took from their parents, as { id, from, to }. Most words never left home. */
export function roads(tree, ids, places) {
  return ids.flatMap((id) => {
    const { parent, ghost } = tree.nodes[id];
    if (parent < 0 || ghost) return [];
    const [from, to] = [parent, id].map((n) => homeOf(tree, n, places));
    return from && to && from !== to ? [{ id, from, to }] : [];
  });
}

/** The places a word's family went through on its way to it, the oldest first, ending with its own. */
export function route(tree, id, places) {
  return lineage(tree, id).reverse().map((n) => homeOf(tree, n, places)).filter((place, i, all) => place && place !== all[i - 1]);
}

/** Do any of these words come from abroad? If not, there's nothing for a map to show. */
export const travelled = (tree, ids, places) => ids.some((id) => route(tree, id, places).length > 1);
