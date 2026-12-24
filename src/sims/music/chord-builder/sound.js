// The sound of the piano. Nothing plays until ring() is called, and the sim calls it only when somebody presses something.

/** The highest peak that can leave the sim, as a share of what the device can play (1 = everything). */
export const PEAK = 0.3;
/** Part tones: [times the main vibration, share, how long it lasts compared with the main one]. */
const TONES = [[1, 1, 1], [2, 0.5, 0.75], [3, 0.26, 0.6], [4, 0.15, 0.5], [5, 0.08, 0.4], [6, 0.05, 0.33], [7, 0.03, 0.28]];
const SUM = TONES.reduce((a, t) => a + t[1], 0);

/**
 * Notes on an audio context: [{ hz, at, end }], in seconds from now. However many notes sound together, their peaks can add
 * up to PEAK at most. Returns { stop }.
 */
export function ring(ctx, notes) {
  const t0 = ctx.currentTime + 0.02, out = ctx.createGain(), all = [];
  const together = Math.max(...notes.map((n) => notes.filter((m) => m.at <= n.at && m.end > n.at).length));
  out.gain.value = PEAK / Math.max(2.2, together);
  out.connect(ctx.destination);
  for (const { hz, at, end } of notes) {
    const on = t0 + at, off = t0 + end, fade = 0.8 * (262 / hz) ** 0.35, g = ctx.createGain();
    g.gain.setValueAtTime(0, on);
    g.gain.linearRampToValueAtTime(1 / SUM, on + 0.006);
    g.gain.setTargetAtTime(0, off - 0.09, 0.02); // the key goes up: the felt stops the string
    g.connect(out);
    for (const [times, share, last] of TONES) {
      const o = ctx.createOscillator(), a = ctx.createGain();
      o.frequency.value = hz * times;
      a.gain.setValueAtTime(share, on);
      a.gain.setTargetAtTime(0, on + 0.01, fade * last);
      o.connect(a); a.connect(g);
      o.start(on); o.stop(off + 0.05);
      all.push(o);
    }
  }
  all[all.length - 1].onended = () => out.disconnect();
  return {
    stop() {
      const now = ctx.currentTime;
      try { out.gain.cancelScheduledValues(now); out.gain.setTargetAtTime(0, now, 0.015); for (const o of all) o.stop(now + 0.12); } catch { /* it has ended already */ }
    },
  };
}
