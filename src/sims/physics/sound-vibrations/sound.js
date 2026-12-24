// The sounds of the sim. Nothing plays until play() is called, and the sim calls it only when somebody presses a button.

/** Vibrations in one second for the three sizes, biggest first. String: 150 × 64 cm / length. */
export const THINGS = {
  string: { hz: [150, 200, 300], fade: 1.3 },
  drum: { hz: [100, 150, 250], fade: 0.9 },
  fork: { hz: [250, 400, 500], fade: 2.0 },
  gong: { hz: [100, 150, 200], fade: 2.0 },
};
/** Part tones: [times the main vibration, share, how long it lasts compared with the main one]. */
const TONES = {
  string: [[1, 1, 1], [2, 0.7, 0.8], [3, 0.45, 0.65], [4, 0.3, 0.5], [5, 0.16, 0.4], [6, 0.1, 0.35], [7, 0.07, 0.3]],
  drum: [[1, 1, 1], [1.59, 0.55, 0.55], [2.14, 0.45, 0.45], [2.65, 0.25, 0.35], [2.92, 0.2, 0.3]],
  fork: [[1, 1, 1]],
  gong: [[1, 1, 1], [1.012, 0.6, 1], [2, 0.55, 0.8], [2.76, 0.4, 0.6], [4.07, 0.2, 0.4], [5.4, 0.1, 0.3]],
};
// The ear and small loudspeakers are weak for low tones. These levels make all sizes and all things sound about equally
// loud at the same force (measured with the A curve), so that only the force decides how loud it is.
const LEVEL = { string: [0.41, 0.32, 0.245], drum: [1, 0.62, 0.37], fork: [0.19, 0.12, 0.1], gong: [0.74, 0.52, 0.38] };
/** The highest peak that can ever leave the sim, as a share of what the device can play (1 = everything). */
export const PEAK = 0.3;

/** Starts one sound on an audio context. `height` 0..5 is the height of the wave on the screen. Returns { stop }. */
export function play(ctx, thing, size, height) {
  const t0 = ctx.currentTime + 0.01, out = ctx.createGain(), tones = TONES[thing], sum = tones.reduce((a, t) => a + t[1], 0), fade = THINGS[thing].fade;
  out.gain.setValueAtTime(0.0001, t0);
  out.gain.exponentialRampToValueAtTime(Math.max(0.0002, PEAK * LEVEL[thing][size] * Math.min(1, height / 5)), t0 + 0.012);
  out.connect(ctx.destination);
  const end = t0 + fade * 5.5, all = [];
  for (const [times, share, last] of tones) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.value = THINGS[thing].hz[size] * times;
    g.gain.setValueAtTime(share / sum, t0);
    g.gain.setTargetAtTime(0, t0 + 0.012, fade * last);
    o.connect(g); g.connect(out);
    o.start(t0); o.stop(end);
    all.push(o);
  }
  all[0].onended = () => out.disconnect();
  return {
    stop() {
      const now = ctx.currentTime;
      try { out.gain.cancelScheduledValues(now); out.gain.setTargetAtTime(0, now, 0.03); for (const o of all) o.stop(now + 0.25); } catch { /* it has ended already */ }
    },
  };
}
