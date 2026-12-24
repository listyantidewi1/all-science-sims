/**
 * Blood Journey — the numbers and the map.
 *
 * The numbers are those of a child of about 10 years and 35 kg.
 *   blood          75 mL for every kg of body mass                                    → 2.6 L
 *   one beat       about 50 mL at rest; 40 % more from fairly easy exercise on        → 50 … 70 mL
 *                  (Rowland and others: boys of 10–12 years; Armstrong & Welsman 2019: 75–80 mL at 40 kg, running)
 *   one round      all the blood ÷ (beats per second × one beat)
 * The time a drop spends in a part is the share of the blood that is in that part (the flow is the same everywhere):
 * 64 % in the veins of the body, 20 % in its arteries and small vessels, 9 % in the lungs, 7 % in the heart (Guyton & Hall).
 */
export const BLOOD = 2600;                                  // mL
export const perBeat = (bpm) => 50 + 20 * Math.max(0, Math.min(1, (bpm - 80) / 60)); // mL
export const roundTime = (bpm) => (BLOOD * 60) / (bpm * perBeat(bpm));                // s
export const COUNT = 15;                                    // s: how long the pulse is counted

export const DOES = [
  { key: 'rest', bpm: 80, en: 'sits', id: 'duduk' },
  { key: 'walk', bpm: 108, en: 'walks', id: 'berjalan' },
  { key: 'run', bpm: 160, en: 'runs', id: 'berlari' },
];
export const doing = (bpm) => (bpm < 95 ? DOES[0] : bpm < 135 ? DOES[1] : DOES[2]);

// ---- The map. Units: the heart is about 12 units wide; x to the right of the picture (the child's left side), z up, 0 = middle of the heart.
export const FRAME = { x0: -13.1, x1: 13.1, z0: -16.3, z1: 12.3 };
export const HEART = { x: -7.2, z: 5.6, w: 14.1, h: 14.2 };  // where the pictures of the heart lie
export const LUNGS = { x: -13, z: 12.2, w: 26, h: 18.4 };

/** The parts of one round, in the order of the way, with their share of the blood in %. */
const SHARE = [['heartR', 3.5], ['toLungs', 2.7], ['lungs', 2], ['fromLungs', 4.3], ['heartL', 3.5], ['aorta', 15], ['body', 5], ['veins', 64]];
let sum = 0;
export const PARTS = SHARE.map(([id, s]) => { const p = { id, from: sum / 100, to: (sum + s) / 100 }; sum += s; return p; });
export const partAt = (t) => PARTS.find((p) => t < p.to) ?? PARTS.at(-1);
const at = (id, f) => { const p = PARTS.find((q) => q.id === id); return p.from + f * (p.to - p.from); };

/** Where the drop stops on its journey, and what comes next. */
export const STOPS = [
  { id: 'right', t: at('heartR', 0.60) },
  { id: 'lungs', t: at('lungs', 0.72) },
  { id: 'left', t: at('heartL', 0.62) },
  { id: 'body', t: at('body', 0.72) },
];
/** Doors of the heart on the way: when they are shut, nothing goes through. */
const DOOR = { inR: at('heartR', 0.38), outR: at('heartR', 1), inL: at('heartL', 0.42), outL: at('heartL', 1), veins: at('veins', 0.96), lungVein: at('fromLungs', 0.6) };
const ramp = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
/** How strongly the beat pushes here: [while the lower rooms squeeze, while they fill]. */
export function push(t) {
  if (t >= DOOR.veins) return [0, ramp(t, DOOR.veins, 1)];
  if (t < DOOR.outR) { const m = ramp(t, DOOR.inR, DOOR.outR); return [m, 1 - m]; }
  if (t < PARTS[2].from) return [1 - 0.7 * ramp(t, DOOR.outR, PARTS[2].from), 0];
  if (t < PARTS[3].from) return [0.3 * (1 - ramp(t, PARTS[2].from, PARTS[3].from)), 0];
  if (t < DOOR.inL) return [0, ramp(t, DOOR.lungVein, PARTS[4].from)];
  if (t < DOOR.outL) { const m = ramp(t, DOOR.inL, DOOR.outL); return [m, 1 - m]; }
  if (t < PARTS[6].from) return [1 - ramp(t, DOOR.outL, PARTS[6].from), 0];
  return [0, 0];
}

const way = (...pts) => pts;
export const LANES = 6; // small vessels in each lung and in the muscle
const lungNet = (s) => Array.from({ length: LANES }, (_, i) => { const b = 8.7 + i * 0.62, h = 0.35 + i * 0.36; return way([s * 7.4, 4.75], [s * (7.4 + (b - 7.4) * 0.55), 4.75 + h * 0.8], [s * b, 3.3 + h * 0.2], [s * b, 1.9 - h * 0.2], [s * (7.4 + (b - 7.4) * 0.6), 0.45 - h * 0.7], [s * 7.9, 0.75]); });
const muscleNet = Array.from({ length: LANES }, (_, i) => { const d = (i - 2.5) * 0.62; return way([4.5, -12.3], [3.0, -12.3 + d * 0.8], [1.2, -12.3 + d * 1.12], [-1.2, -12.3 + d * 1.12 + (i % 2 ? 0.16 : -0.16)], [-3.0, -12.3 + d * 0.8], [-4.5, -12.3]); });
/** Every vessel as a line of points. `side` +1 = to the lung on the right of the picture (the child's left lung), −1 = the other one. */
export const WAYS = {
  heartR: way([-5.62, -0.9], [-5.1, 0.9], [-4.3, 2.0], [-3.6, 0.9], [-3.2, -0.5], [-2.9, -2.0], [-2.2, -3.1], [-1.5, -2.2], [-1.15, -0.4], [-1.0, 1.3]),
  toLungs: { 1: way([-1.0, 1.3], [-0.95, 3.0], [-0.4, 4.7], [1.4, 5.75], [4.2, 5.45], [7.4, 4.75]), [-1]: way([-1.0, 1.3], [-0.95, 3.0], [-0.95, 4.6], [-2.2, 5.6], [-4.8, 5.4], [-7.4, 4.75]) },
  lungs: { 1: lungNet(1), [-1]: lungNet(-1) },
  fromLungs: { 1: way([7.9, 0.75], [7.5, 1.7], [6.6, 2.55], [5.6, 2.7]), [-1]: way([-7.9, 0.75], [-7.4, 1.6], [-5.5, 2.4], [-1.5, 2.8], [2.0, 2.9]) },
  heartL: { 1: way([5.6, 2.7], [4.6, 3.1], [3.5, 2.4], [2.9, 0.9], [2.9, -1.0], [2.8, -2.9], [2.1, -3.2], [1.6, -1.6], [1.15, -0.2], [0.75, 0.9]), [-1]: way([2.0, 2.9], [3.2, 3.2], [3.5, 2.2], [2.9, 0.9], [2.9, -1.0], [2.8, -2.9], [2.1, -3.2], [1.6, -1.6], [1.15, -0.2], [0.75, 0.9]) },
  aorta: way([0.75, 0.9], [0.1, 2.4], [-1.2, 4.0], [-1.75, 5.9], [-0.9, 7.8], [1.4, 8.8], [4.4, 8.2], [6.2, 6.2], [6.72, 3.4], [6.75, -1.5], [6.75, -6.5], [6.5, -10.2], [5.7, -11.8], [4.5, -12.3]),
  body: muscleNet,
  veins: way([-4.5, -12.3], [-5.7, -11.7], [-6.35, -10.0], [-6.4, -6.6], [-6.05, -3.6], [-5.72, -1.9], [-5.62, -0.9]),
};
/** Stumps: the ways to and from the head and the arms are cut off in the picture. */
export const STUMPS = [
  { kind: 'vein', w: 1.5, pts: way([-3.9, 5.1], [-3.95, 7.0], [-4.1, 9.0]) },
  { kind: 'artery', w: 0.62, pts: way([-0.55, 7.9], [-1.0, 8.9], [-1.5, 10.1]) },
  { kind: 'artery', w: 0.52, pts: way([1.0, 8.5], [1.0, 9.3], [0.9, 10.3]) },
  { kind: 'artery', w: 0.52, pts: way([2.7, 8.5], [3.0, 9.3], [3.2, 10.1]) },
];

/** What can be tapped, with the place of its label [x, z] and of the end of its line. `lines`: the words in the picture. */
export const PLACES = [
  { id: 'ra', stop: 'right', tag: [-10.4, -7.6], at: [-4.7, 1.2], r: [2.1, 2.3], lines: { en: ['right', 'atrium'], id: ['serambi', 'kanan'] } },
  { id: 'rv', stop: 'right', tag: [-10.4, -10.5], at: [-2.4, -2.9], r: [1.7, 2.4], lines: { en: ['right', 'ventricle'], id: ['bilik', 'kanan'] } },
  { id: 'veins', tag: [-10.4, -13.4], at: [-6.2, -10.6], lines: { en: ['big vein'], id: ['vena', 'besar'] } },
  { id: 'la', stop: 'left', tag: [10.4, -7.6], at: [4.7, 2.7], r: [2.1, 1.6], lines: { en: ['left', 'atrium'], id: ['serambi', 'kiri'] } },
  { id: 'lv', stop: 'left', tag: [10.4, -10.5], at: [2.7, -3.4], r: [1.7, 3.2], lines: { en: ['left', 'ventricle'], id: ['bilik', 'kiri'] } },
  { id: 'aorta', tag: [10.4, -13.4], at: [6.6, -9.8], lines: { en: ['aorta'], id: ['aorta'] } },
  { id: 'toLungs', tag: [10.9, 10.3], at: [7.0, 4.95], lines: { en: ['lung', 'artery'], id: ['arteri', 'paru-paru'] } },
  { id: 'fromLungs', tag: [10.5, -2.5], at: [7.35, 1.8], lines: { en: ['lung', 'vein'], id: ['vena', 'paru-paru'] } },
];
