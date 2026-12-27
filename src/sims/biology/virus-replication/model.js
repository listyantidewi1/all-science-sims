// One hundred infected cells, all infected at the same moment. Numbers are means per infected cell.
export const PHAGES = {
  // copy: first new DNA, first: first complete phage in a cell, burst: mean minute of the burst, spread of that minute, size: phages per cell
  t4: { copy: 6, first: 18, burst: 25, spread: 1.5, size: 150, minutes: 40 },
  lambda: { copy: 15, first: 32, burst: 53, spread: 3, size: 150, minutes: 80 },   // minutes after the UV flash
  x: { copy: 8, first: 27, burst: 34, spread: 2, size: 60, minutes: 60 },
};
export const DOUBLING = 30;                            // minutes in which healthy cells double
const DNA = 200;                                       // copies of phage DNA in a cell at the time of the burst

const erf = (x) => { const t = 1 / (1 + 0.3275911 * Math.abs(x)), y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return x < 0 ? -y : y; };
const ramp = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));

export function cell({ phage, uv, drug }, fraction) {
  const p = PHAGES[phage], t = p.minutes * fraction, stop = phage === 't4' ? drug : 'none';
  if (phage === 'lambda' && uv === 'no') return { t, dna: 1, inside: 0, free: 0, able: 100, cells: 100 * 2 ** (t / DOUBLING), burst: 0 };
  if (stop === 'a') return { t, dna: 0, inside: 0, free: 1, able: 100, cells: 100 * 2 ** (t / DOUBLING), burst: 0 };
  const burst = stop === 'none' ? 0.5 * (1 + erf((t - p.burst) / (p.spread * Math.SQRT2))) : 0, closed = 1 - burst;
  // the DNA of a phage enters within about two minutes
  const entered = phage === 'lambda' ? 1 : ramp(t, 0, 2), copies = stop === 'b' ? entered : entered + (DNA * p.size / 150 - 1) * ramp(t, p.copy, p.burst) ** 1.5;
  const grown = stop === 'b' || stop === 'c' ? 0 : p.size * (stop === 'd' ? Math.min(2, Math.max(0, (t - p.first) / (p.burst - p.first))) : ramp(t, p.first, p.burst));
  // cells that burst have released their full size; closed cells hold what they have made
  return { t, dna: closed * copies, inside: closed * grown, free: (phage === 'lambda' ? 0 : 1 - entered) + burst * p.size, able: phage === 'lambda' || t > 0 ? 0 : 100, cells: 100 * closed, burst };
}

// A culture of 100 million cells per mL. Phages find a cell within minutes; after the latent time each cell sets free its burst.
export const CELLS = 1e8, HOURS = 3;
const FIND = 2.5e-9, STEP = 0.1;                       // mL per minute; minutes
const cache = new Map();
export function culture({ phage, begin }, fraction) {
  const { burst, size } = PHAGES[phage === 'lambda' ? 't4' : phage], key = phage + begin;
  if (!cache.has(key)) {
    const delay = Math.round(burst / STEP), caught = [], film = [{ healthy: CELLS, infected: 0, free: +begin }];
    for (let i = 0; i < HOURS * 60 / STEP; i++) {
      const { healthy, infected, free } = film[i], out = i >= delay ? caught[i - delay] : 0;
      const meet = Math.min(healthy, free * -Math.expm1(-FIND * healthy * STEP)); caught.push(meet);
      film.push({ healthy: (healthy - meet) * 2 ** (STEP / DOUBLING * Math.max(0, 1 - (healthy + infected) / 2e9)), infected: Math.max(0, infected + meet - out), free: free - meet + out * size });
    }
    cache.set(key, film);
  }
  const film = cache.get(key), i = Math.round(fraction * (film.length - 1));
  return { t: i * STEP, ...film[i] };
}
