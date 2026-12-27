// Angles in degrees, times in hours. The growth of each side of a shoot follows its auxin; in a root auxin slows it.
const RAD = Math.PI / 180, GROWTH = 1, SHOOT = 1.5, ROOT = 1;   // mm per hour and mm thick
export const LIGHT = 0.18, WEIGHT = 1 / 6;                       // Went: 68 and 32 parts under light from one side; 2 to 1 when lying flat
export const HOURS = { light: 3, turn: 6 };
// What the classic experiments showed. sees: the tip feels the lamp and its signal can come down. grow: growth compared with a whole seedling.
export const TIPS = {
  whole: { sees: true, grow: 1 }, cut: { sees: false, grow: 0.1 }, cap: { sees: false, grow: 1 }, sleeve: { sees: true, grow: 1 },
  jelly: { sees: true, grow: 1 }, shade: { sees: false, grow: 0.5 }, lit: { sees: true, grow: 1 },
};
const run = (hours, rate) => { const n = Math.ceil(hours / 0.01), h = n ? hours / n : 0; let bend = 0; for (let i = 0; i < n; i++) { const a = rate(bend); bend += h * rate(bend + h * a / 2); } return bend; };
const turnRate = (surplus, thick) => 2 * GROWTH * 2 * surplus / thick / RAD;   // surplus: share above one half on the faster side
// First experiment: a lamp on the right. Positive angles are towards the lamp.
export function lamp({ tip, light }, fraction) {
  const t = HOURS.light * fraction, way = TIPS[tip], on = light === 'side' && way.sees;
  const bend = on ? run(t, (b) => turnRate(LIGHT * Math.cos(b * RAD) - WEIGHT * Math.sin(b * RAD), SHOOT)) : 0;
  return { t, bend, grown: GROWTH * way.grow * t };
}
// Second experiment: blocks of jelly with auxin (µg per litre) on one half of a cut seedling, read after 90 minutes in the dark.
export const curve = (c) => (c <= 100 ? 0.16 * c : 16 + 4 * (1 - Math.exp(-(c - 100) / 25)));
export const BLOCKS = { dark: 60, shaded: 60 * 57 / 50, lit: 60 * 27 / 50 };
export function block({ jelly, dose }) { const known = jelly === 'known'; return { t: 1.5, known, bend: curve(known ? dose : BLOCKS[jelly]) }; }
// Third experiment: a seedling laid flat in the dark. Positive angles are upwards.
export const PLANTS = { whole: [1, 1], shoot: [0, 1], root: [1, 0], spin: [0, 0] };
export function turned({ plant }, fraction) {
  const t = HOURS.turn * fraction, [up, down] = PLANTS[plant];
  const bend = (thick) => run(t, (b) => turnRate(WEIGHT * Math.cos(b * RAD), thick));
  const grow = { shoot: plant === 'shoot' ? 0.1 : 1, root: 1 };
  return { t, shoot: up ? bend(SHOOT) : 0, root: down ? -bend(ROOT) : 0, grown: GROWTH * t * grow.shoot, rootGrown: GROWTH * t * grow.root };
}
