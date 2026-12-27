// One second on a frictionless track. For approaching balls contact is at 0.5 s.
// x1 and x2 are the positions of the facing edges, in metres.
export function collision({m1, m2, v1, v2, e}, progress) {
  const approaching = v1 > v2;
  const hit = approaching && progress >= 0.5;
  const impulse = hit ? (1 + e) * (v1 - v2) * m1 * m2 / (m1 + m2) : 0;
  const a = v1 - impulse / m1;
  const b = v2 + impulse / m2;
  return {
    approaching, hit, t: progress, a, b,
    x1: approaching ? a * (progress - 0.5) : -1 + v1 * progress,
    x2: approaching ? b * (progress - 0.5) : 1 + v2 * progress,
    p0: m1 * v1 + m2 * v2,
    p: m1 * a + m2 * b,
    k0: (m1 * v1 ** 2 + m2 * v2 ** 2) / 2,
    k: (m1 * a ** 2 + m2 * b ** 2) / 2,
  };
}
