const TONES = { sine: [[1, 1]], voice: [[1, 1], [2, 0.5], [3, 0.25]], triangle: [[1, 1], [3, -1 / 9], [5, 1 / 25]], unknown: [[1, 1]] };
export const WHISTLE = 2600; // Hz, the tone that pupils have to find
const raw = (signal, phase) => TONES[signal].reduce((sum, [n, a]) => sum + a * Math.sin(2 * Math.PI * n * phase), 0);
const PEAK = Object.fromEntries(Object.keys(TONES).map((s) => [s, Math.max(...Array.from({ length: 4000 }, (_, i) => Math.abs(raw(s, i / 4000))))]));

/** The slowest tone that fits all samples of a sine with frequency f; 0 if every sample falls on a zero. */
export function heard(f, rate) { const slow = Math.abs(f - rate * Math.round(f / rate)); return Math.abs(slow - rate / 2) < 1e-9 ? 0 : slow; }

export function convert({ signal, f, rate, bits, span }) {
  const tone = signal === 'unknown' ? WHISTLE : f, levels = 2 ** bits, step = 2 / (levels - 1), width = Number(span) / 1000; // the range is −1 V to +1 V
  const input = (t) => raw(signal, tone * t) / PEAK[signal];
  const samples = Array.from({ length: Math.floor(width * rate + 1e-9) + 1 }, (_, i) => {
    const t = i / rate, x = input(t), code = Math.min(levels - 1, Math.max(0, Math.round((x + 1) / step - 1e-9))); return { t, x, code, y: code * step - 1 };
  });
  return { tone, levels, step, width, input, samples, error: Math.max(...samples.map((s) => Math.abs(s.x - s.y))), out: heard(tone, rate), data: rate * bits };
}
