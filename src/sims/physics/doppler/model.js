// A source moves at constant speed v along a straight road and sends out f crests per second. Each crest spreads at the
// speed of sound c from the place where it was sent. The listener stands still, `d` metres beside the road at x = 0.
// Everything heard follows from the arrival times of the crests; no Doppler formula is used.
export function passing({ v, c, f, d }, part) {
  const far = Math.max(600, (4 * v) / f); // m: at least four crests are sent before the source passes
  const start = v ? -far : -far / 2;
  const pass = v ? far / v : Infinity;
  const end = v ? pass + Math.max(pass, (2.2 * (1 + v / c)) / f + (2 * d) / c) : far / 2 / c + d / c + 6 / f;
  const time = part * end, crests = [];
  for (let n = 0; n / f <= time + 1e-9; n++) {
    const sent = n / f, x = start + v * sent;
    crests.push({ sent, x, heard: sent + Math.hypot(x, d) / c });
  }
  // Pitch heard between two crests that were sent one after the other, both before or both after the pass.
  let before = null, after = null, now = null;
  for (let n = 1; n < crests.length; n++) {
    const a = crests[n - 1], b = crests[n];
    if (Math.max(a.heard, b.heard) > time + 1e-9) continue;
    const gap = b.heard - a.heard, going = a.sent >= pass - 1e-9;
    if (going) after = 1 / gap;
    else if (b.sent <= pass + 1e-9 && v < c) before ??= 1 / gap;
    if (v < c || going) now = 1 / gap;
  }
  return { far, end, time, crests, x: start + v * time, before, after, now, arrived: crests.filter((k) => k.heard <= time + 1e-9).length };
}
