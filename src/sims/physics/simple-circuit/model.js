/**
 * The circuit: one loop with batteries, bulbs, a switch and a gap with a thing in it.
 * Current = voltage ÷ resistance of the whole loop, so it is the same at every place in the loop.
 */
export const VOLT = 1.5;   // V, one battery
export const BULB = 15;    // Ω: a torch bulb marked 4.5 V / 0.3 A. In the sim it keeps this resistance at every brightness.
export const RATED = 0.3;  // A: the current it is made for, which three batteries drive through one bulb

const NEVER = Infinity;    // lets no current through that this meter could show
// Conductors and insulators are mixed, so that the order on the tray does not give the answer away. `pic`: the place in the picture.
export const THINGS = [
  { id: 'copper', pic: 0, name: { en: 'Copper wire', id: 'Kawat tembaga' }, ohm: 0, color: '#c26a3a' },
  { id: 'plastic', pic: 4, name: { en: 'Plastic straw', id: 'Sedotan plastik' }, ohm: NEVER, color: '#c8393c' },
  { id: 'wood', pic: 5, name: { en: 'Wooden stick', id: 'Stik kayu' }, ohm: NEVER, color: '#c99f6a' },
  { id: 'iron', pic: 1, name: { en: 'Iron nail', id: 'Paku besi' }, ohm: 0, color: '#7b7d80' },
  { id: 'foil', pic: 2, name: { en: 'Aluminium foil', id: 'Aluminium foil' }, ohm: 0, color: '#c5c9ce' },
  { id: 'rubber', pic: 6, name: { en: 'Rubber band', id: 'Karet gelang' }, ohm: NEVER, color: '#3a66b0' },
  { id: 'pencil', pic: 3, name: { en: 'Pencil lead', id: 'Isi pensil' }, ohm: 5, color: '#dda52a' },
  { id: 'glass', pic: 7, name: { en: 'Glass rod', id: 'Batang kaca' }, ohm: NEVER, color: '#9cc4bf' },
];

/** Current in ampere. `thing` is one of THINGS or undefined for an empty gap. */
export function current({ closed, batteries, bulbs, thing }) {
  if (!closed || !thing || thing.ohm === NEVER) return 0;
  return (VOLT * batteries) / (BULB * bulbs + thing.ohm);
}
