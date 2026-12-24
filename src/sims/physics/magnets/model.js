/**
 * The physics of the magnets sim. Lengths in cm on the outside, SI inside.
 *
 * A bar magnet is modelled as two poles a little inside its ends (Gilbert's model). The pole strength is chosen so
 * that two such magnets hold each other with 5 N when they touch, as painted school magnets do.
 */
const MU0 = 4e-7 * Math.PI;
export const LENGTH = 8, WIDTH = 2;        // cm; 1 cm thick
const FACE = 2e-4;                         // m²: the end face, 2 cm × 1 cm
const CONTACT = 5;                         // N
export const MASS = 0.117;                 // kg: 16 cm³ of AlNiCo at 7.3 g/cm³
const G = 9.81;
const B0 = Math.sqrt((2 * MU0 * CONTACT) / FACE);         // T at the face, from F = B²A / 2µ0
const POLE = (B0 * FACE) / MU0;                           // A·m
const K = (MU0 * POLE * POLE) / (4 * Math.PI);            // N·m²
const INSET = Math.sqrt(K / CONTACT) / 2;                 // m: how far a pole lies inside the end
const SPAN = LENGTH / 100 - 2 * INSET;                    // m between the two poles of one magnet

/** Size of the force (N) between two magnets lying in one line, `gap` cm apart: the near poles, less the far ones. */
export function force(gap) {
  const d = gap / 100 + 2 * INSET;
  return K * (1 / d ** 2 + 1 / (d + 2 * SPAN) ** 2 - 2 / (d + SPAN) ** 2);
}

// The rail is smooth plastic. A resting magnet needs a little more force than a sliding one.
export const GRIP = 0.15 * MASS * G, SLIDE = 0.1 * MASS * G; // N

/** The poles of a magnet as points across the end face: { x, y, q } in cm, q = +1 for north. */
export function polesOf(m) {
  const out = [];
  for (const side of [-1, 1]) {
    const q = (side < 0) !== m.flip ? 1 : -1; // not flipped: north on the left
    for (const y of [-0.6, 0, 0.6]) out.push({ x: m.x + side * (LENGTH / 2 - INSET * 100), y: m.y + y, q: q / 3 });
  }
  return out;
}

/** Magnetic field (T) at a point `h` cm above or below the poles. Returns [Bx, By, Bz]. */
export function field(poles, x, y, h = 0.5) {
  let bx = 0, by = 0, bz = 0;
  for (const p of poles) {
    const dx = (x - p.x) / 100, dy = (y - p.y) / 100, dz = h / 100, r2 = dx * dx + dy * dy + dz * dz;
    const k = (1e-7 * POLE * p.q) / (r2 * Math.sqrt(r2));
    bx += k * dx; by += k * dy; bz += k * dz;
  }
  return [bx, by, bz];
}

/**
 * Pull on a small thing, as an acceleration (m/s²): force per volume χ/2µ0 · grad B², divided by the density.
 * It falls very steeply, with about the fifth power of the distance.
 */
const CHI = 10, DENSITY = 7850; // iron things that are longer than they are thick
export function pull(poles, x, y) {
  const e = 0.05, b2 = (px, py) => field(poles, px, py).reduce((s, b) => s + b * b, 0);
  const k = CHI / (2 * MU0 * DENSITY) / ((2 * e) / 100);
  return [k * (b2(x + e, y) - b2(x - e, y)), k * (b2(x, y + e) - b2(x, y - e))];
}
export const TABLE_GRIP = 0.3 * G; // m/s²: a thing on the wooden table starts to move above this

// ---- The things to test. `pic`: the place in the picture. `up`, `down`: how far a long thing reaches from its middle, in cm,
// measured in the picture. `r`: how far a round thing reaches, or half the thickness of a long one.
// Things that stick and things that do not are mixed, so that the order on the tray does not give the answer away.
const yes = { magnetic: true, metal: true }, metal = { magnetic: false, metal: true }, other = { magnetic: false, metal: false };
export const TRAYS = {
  home: [
    { id: 'foil', pic: 2, name: { en: 'Foil ball', id: 'Bola foil' }, material: { en: 'aluminium', id: 'aluminium' }, r: 1.15, ...metal },
    { id: 'nail', pic: 0, name: { en: 'Iron nail', id: 'Paku besi' }, material: { en: 'iron', id: 'besi' }, up: 1.99, down: 1.75, r: 0.3, ...yes },
    { id: 'button', pic: 6, name: { en: 'Plastic button', id: 'Kancing plastik' }, material: { en: 'plastic', id: 'plastik' }, r: 1.1, ...other },
    { id: 'ring', pic: 4, name: { en: 'Gold ring', id: 'Cincin emas' }, material: { en: 'gold', id: 'emas' }, r: 0.9, ...metal },
    { id: 'clip', pic: 1, name: { en: 'Paper clip', id: 'Klip kertas' }, material: { en: 'steel', id: 'baja' }, up: 1.59, down: 1.83, r: 0.55, ...yes },
    { id: 'block', pic: 5, name: { en: 'Wooden block', id: 'Balok kayu' }, material: { en: 'wood', id: 'kayu' }, r: 1.3, ...other },
    { id: 'wire', pic: 3, name: { en: 'Copper wire', id: 'Kawat tembaga' }, material: { en: 'copper', id: 'tembaga' }, r: 1.35, ...metal },
    { id: 'band', pic: 7, name: { en: 'Rubber band', id: 'Karet gelang' }, material: { en: 'rubber', id: 'karet' }, r: 1.25, ...other },
  ],
  metal: [
    { id: 'copper', pic: 4, name: { en: 'Copper', id: 'Tembaga' }, color: '#c26a3a', ...metal },
    { id: 'iron', pic: 0, name: { en: 'Iron', id: 'Besi' }, color: '#5c5b5b', ...yes },
    { id: 'aluminium', pic: 3, name: { en: 'Aluminium', id: 'Aluminium' }, color: '#cfd2d6', ...metal },
    { id: 'silver', pic: 6, name: { en: 'Silver', id: 'Perak' }, color: '#e2e0dc', ...metal },
    { id: 'nickel', pic: 1, name: { en: 'Nickel', id: 'Nikel' }, color: '#b0a792', ...yes },
    { id: 'zinc', pic: 5, name: { en: 'Zinc', id: 'Seng' }, color: '#97a0ab', ...metal },
    { id: 'cobalt', pic: 2, name: { en: 'Cobalt', id: 'Kobalt' }, color: '#8a92a3', ...yes },
    { id: 'brass', pic: 7, name: { en: 'Brass', id: 'Kuningan' }, color: '#c49c4a', ...metal },
  ].map((o) => ({ ...o, up: 1.74, down: 1.64, r: 0.5, material: { en: o.name.en.toLowerCase(), id: o.name.id.toLowerCase() } })),
};
