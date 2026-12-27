export const ROOM = 20; // °C
/** Linear expansion coefficients in 1/°C. The unknown metal is copper. */
export const ALPHA = { steel: 12e-6, aluminium: 23e-6, brass: 19e-6, copper: 17e-6, glass: 9e-6, invar: 1.2e-6, unknown: 17e-6 };
export const BALL = 30, HOLE = 30.02; // mm at 20 °C
export const STRIP = 100, STACK = 2, SWITCH = 4; // bimetal strip: length and thickness, and how far the tip must rise to reach the switch (mm)

/** New length of something that measures `size` at 20 °C, in the same unit. */
export const grown = (size, material, temp) => size * (1 + ALPHA[material] * (temp - ROOM));

/** Two layers of equal thickness and stiffness: curvature 3(α₁ − α₂)ΔT / 2h. Positive means a bend towards the steel. */
export const curvature = (temp) => 1.5 * (ALPHA.brass - ALPHA.steel) * (temp - ROOM) / STACK; // 1/mm

export function expansion({ scene, material, temp, length, gap, ring }) {
  if (scene === 'rail') {
    const growth = (grown(length, material, temp) - length) * 1000, left = gap - growth; // mm
    return { growth, left: Math.max(0, left), event: left <= 1e-9, excess: Math.max(0, -left) };
  }
  if (scene === 'ring') {
    const ball = grown(BALL, material, temp), hole = ring === 'hot' ? grown(HOLE, 'steel', temp) : HOLE;
    return { ball, hole, event: ball > hole };
  }
  const bend = curvature(temp), tip = Math.abs(bend) < 1e-12 ? 0 : (1 - Math.cos(bend * STRIP)) / bend;
  return { bend, tip, event: tip >= SWITCH };
}
