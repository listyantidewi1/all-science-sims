export const LENGTH = 6, CLIP = 6, MARK = 2; // metres of rope, seconds of film, place of the red mark (m)
export const SPEED = { medium: 3, loose: 2, tight: 4 }; // m/s

/** Displacement (m) of a point at rest place x, t seconds after the source starts. Nothing moves before the wave arrives. */
export const shift = (x, t, { f, amplitude, rope }) => {
  const late = t - x / SPEED[rope];
  return late > 0 ? amplitude / 100 * Math.sin(2 * Math.PI * f * late) : 0;
};
/** Everything at `part` (0 to 1) of the film. `front` is how far the wave has come. */
export function wave(s, part = 0) {
  const t = part * CLIP;
  return { t, front: Math.min(LENGTH, SPEED[s.rope] * t), mark: shift(MARK, t, s), ruler: Math.abs(s.to - s.from) };
}
/** Places where the wave is at `phase` (in turns, 0 to 1) and has already arrived. */
export function places(phase, t, { f, rope }) {
  const v = SPEED[rope], out = [];
  for (let n = 0; ; n++) { const x = v * (t - (n + phase) / f); if (x < 0) return out; if (x <= LENGTH) out.push(x); }
}
