export const G = 9.8;      // m/s²
export const TRAVEL = 1.5; // m, how far the masses can move

/** Two masses on a light string over a light pulley without friction, `f` (0 to 1) of the way through the trial. */
export function atwood({ m1, m2 }, f) {
  const total = m1 + m2, a = ((m1 - m2) * G) / total; // positive: m1 goes down
  const end = m1 === m2 ? 3 : Math.sqrt((2 * TRAVEL) / Math.abs(a)); // a balanced pair is watched for 3 s
  const time = f * end;
  return { a, end, time, y: (a * time * time) / 2, v: a * time, tension: (2 * m1 * m2 * G) / total };
}
