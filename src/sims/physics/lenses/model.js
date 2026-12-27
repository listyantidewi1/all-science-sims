// Signed image distance in the paraxial thin-lens model. A real object has d > 0.
export function image(f, d) {
  if (Math.abs(d - f) < 1e-9) return { di: null, m: null };
  const di = d * f / (d - f);
  return { di, m: -di / d };
}

// Slope after a ray from (-d, h) intersects the lens plane at height y.
export function refractedSlope(f, d, h, y) {
  return (y - h) / d - y / f;
}
