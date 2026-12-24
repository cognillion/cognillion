// The arithmetic of the map behind the page: where a place on earth is in the drawing.

export const WIDTH = 1000;
export const HEIGHT = 725;
// The land is drawn on a larger sheet, to fade out well beyond the last place that a word comes from.
export const SHEET = { x: -170, y: -100, width: 1390, height: 950 };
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
