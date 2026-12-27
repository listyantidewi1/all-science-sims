export const TRACK = 200; // m
export const SPEEDS = { runner: 4, cyclist: 8, bus: 12.5 }; // m/s, for the pupil to find

/** Two vehicles with steady speeds. `part` (0 to 1) runs until the last one has reached the end of the track. */
export function race({ a, second, b, head }, part = 1) {
  const speed = second === '0' ? null : (SPEEDS[second] ?? b);
  const endA = TRACK / a, endB = speed === null ? null : (TRACK - head) / speed, end = Math.max(endA, endB ?? 0), t = part * end;
  return {
    t, end, endA, endB, speed,
    A: Math.min(TRACK, a * t), B: speed === null ? null : Math.min(TRACK, head + speed * t),
    doneA: t >= endA - 1e-9, doneB: speed !== null && t >= endB - 1e-9,
  };
}
