export const NEAR = 10, RADIUS = 4; // cm: scale of the electroscope, radius of the metal sphere
const SIGN = { balloon: -1, glass: 1 }; // rubber takes electrons from wool, glass gives electrons to silk

/** Half the opening (radians) of two leaves that carry charge q: repulsion against weight, tan a · sin² a = (q/13.6)². */
export function leaf(q) {
  const want = (q / 13.6) ** 2; let low = 0, high = Math.PI / 2 - 1e-6;
  for (let i = 0; i < 50; i++) { const a = (low + high) / 2; if (Math.tan(a) * Math.sin(a) ** 2 < want) low = a; else high = a; }
  return want ? (low + high) / 2 : 0;
}
/** Swing (radians) of the hanging ball, positive towards the object. Charged balls follow the inverse-square law; a neutral one is pulled weakly. */
export const swing = (q, ball, distance) => Math.atan(ball === 'neutral' ? 7.8 * q * q / distance ** 5 : -2 * q * (ball === '+' ? 1 : -1) / distance ** 2);

/** What has been done at each step of charging a sphere without touching it. */
export function step(stage, order) {
  const lastTwo = order === 'wire' ? [[true, false], [false, false]] : [[false, true], [false, false]];
  return [[false, false], [true, false], [true, true], ...lastTwo][stage - 1]; // [object is near, wire is connected]
}
export function statics({ scene, object, rubs, distance, ball, stage, order }) {
  const q = SIGN[object] * rubs;
  if (scene === 'scope') return { q, leaf: leaf(q / (1 + (distance / NEAR) ** 2)) };
  if (scene === 'ball') return { q, swing: swing(q, ball, distance) };
  // A grounded sphere holds −q·R/d. Once the wire is off, that charge can no longer leave.
  const [near, wire] = step(stage, order), pulled = -q * RADIUS / distance;
  const charge = stage < 3 ? 0 : wire ? (near ? pulled : 0) : order === 'wire' ? pulled : 0;
  return { q, near, wire, charge: charge || 0, moved: near ? Math.abs(pulled) : 0 };
}
