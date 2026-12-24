// A struck string, a bronze bar and a wooden bar. The sound starts only after a press; without sound the picture still shows every note.
let ac = null, out = null, wave = null;
function start() {
  if (!ac) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return false;
    ac = new Ctx();
    const limit = ac.createDynamicsCompressor();
    out = ac.createGain(); out.gain.value = 0.5; out.connect(limit); limit.connect(ac.destination);
    const parts = [0, 1, 0.5, 0.28, 0.16, 0.09, 0.05, 0.03];
    wave = ac.createPeriodicWave(new Float32Array(parts.length), new Float32Array(parts));
  }
  if (ac.state === 'suspended') ac.resume();
  return true;
}
// a bar that is free at both ends has its upper tones at 2.76 and 5.40 times the lowest one: [times, loudness, seconds until it has faded to a third]
const BAR = { bronze: [[1, 0.3, 0.75], [2.76, 0.07, 0.25], [5.4, 0.025, 0.09]], wood: [[1, 0.34, 0.16], [2.76, 0.1, 0.05], [5.4, 0.03, 0.02]] };
let ringing = [];
/** Plays one note. The note before it is damped, as a pianist lifts the finger and a saron player holds the bar. */
export function strike(f, kind, seconds) {
  try {
    if (!start()) return;
    const now = ac.currentTime + 0.01;
    hush(0.05);
    for (const [times, loud, fade] of BAR[kind] ?? [[1, 0.34, 0.55]]) {
      const o = ac.createOscillator(), g = ac.createGain();
      if (BAR[kind]) o.type = 'sine'; else o.setPeriodicWave(wave);
      o.frequency.value = f * times;
      g.gain.setValueAtTime(0, now); g.gain.linearRampToValueAtTime(loud, now + 0.006); g.gain.setTargetAtTime(0, now + 0.006, fade);
      o.connect(g); g.connect(out); o.start(now); o.stop(now + seconds + 2);
      ringing.push({ o, g });
      o.onended = () => { ringing = ringing.filter((r) => r.o !== o); g.disconnect(); };
    }
  } catch { /* no sound on this device: the picture goes on */ }
}
export function hush(seconds = 0.08) {
  if (!ac) return;
  for (const { o, g } of ringing) { g.gain.cancelScheduledValues(ac.currentTime); g.gain.setTargetAtTime(0, ac.currentTime, seconds / 3); try { o.stop(ac.currentTime + seconds * 3); } catch { /* it has ended */ } }
  ringing = [];
}
export function close() { hush(); ac?.close(); ac = out = wave = null; }
