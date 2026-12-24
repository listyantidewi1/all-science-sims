// The numbers and the shapes of the gears. All lengths are in centimetres; a gear of T teeth has the pitch radius T / 2,
// so that all teeth have the same size (module 1 cm) and any two gears fit together.

export const DRUM = 2.5;  // radius of the drum on gear 3 that winds up the rope
export const LIFT = 2;    // turns of gear 3 from the ground to the top
export const GRAVITY = 9.81;

/** The one and only ratio of this sim: teeth of the driven gear ÷ teeth of the driving gear. Gear 2 cancels out. */
export const ratioOf = (teeth) => teeth[2] / teeth[0];
/** Turns of all three gears when gear 1 has turned `n` times. Neighbours turn in opposite directions. */
export const turnsOf = (teeth, n) => [n, (-n * teeth[0]) / teeth[1], (n * teeth[0]) / teeth[2]];
/** Turning force (N·m) that a load on the drum asks from gear 3. */
export const torqueFor = (kg) => (kg * GRAVITY * DRUM) / 100;
/** Can a motor with this greatest turning force lift the load? (The numbers of the sliders never make it a tie.) */
export const lifts = (teeth, motor, kg) => torqueFor(kg) <= motor * ratioOf(teeth);

const FLANK = (20 * Math.PI) / 180, TIP = 1, ROOT = 1.25, SLACK = 0.05;
const inv = (a) => Math.tan(a) - a;

/** Half the angle of a tooth at the distance r from the centre: the shape that a rack-shaped cutter leaves (involute). */
function halfTooth(teeth, r) {
  const pitch = teeth / 2, base = pitch * Math.cos(FLANK), floor = pitch - ROOT;
  let gap = 0;
  if (r > base) gap = Math.PI / (2 * teeth) - inv(FLANK) + inv(Math.acos(base / r)); // the flank
  const corner = Math.PI / 4 - ROOT * Math.tan(FLANK); // half the width of the cutter's tip
  const u = Math.sqrt(Math.max(0, r * r - floor * floor));
  for (const s of [-u, u]) gap = Math.max(gap, Math.atan2(s, floor) - (s - corner) / pitch); // the path of its corner
  return Math.PI / teeth - gap - SLACK / 2 / pitch;
}

/** The outline of a gear as [x, y] points. One tooth points to the right (angle 0). */
export function outline(teeth) {
  const pitch = teeth / 2, top = pitch + TIP, floor = pitch - ROOT, flank = [], n = teeth > 36 ? 7 : 11;
  for (let i = 0; i <= n; i++) { const r = floor + ((top - floor) * i) / n; flank.push([r, halfTooth(teeth, r)]); }
  const points = [], put = (r, a) => points.push([r * Math.cos(a), r * Math.sin(a)]);
  for (let j = 0; j < teeth; j++) {
    const mid = (2 * Math.PI * j) / teeth;
    for (const [r, a] of flank) put(r, mid - a);
    put(top, mid);
    for (const [r, a] of [...flank].reverse()) put(r, mid + a);
    put(floor, mid + Math.PI / teeth); // the middle of the gap
  }
  return points;
}

/** Angle of a gear that is driven from its left side: a gap stands opposite every tooth that arrives. */
export const meshed = (angle, teeth, next) => Math.PI - (Math.PI + angle * teeth) / next;
