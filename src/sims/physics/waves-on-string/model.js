// A one-metre string. Displacements in mm. Fixed time step keeps Courant number
// c dt / dx <= 0.4 even at the fastest setting (4 m/s). Display fps is irrelevant.
const N = 200;
const RATE = 2000;
export const DURATION = 6;

export function stringTrial({ speed, freq, damping, rightEnd }) {
  const c = speed * 0.02;
  const fixed = rightEnd === 'fixed';
  const fundamental = c / (fixed ? 2 : 4);
  const mode = Math.max(1, Math.round(fixed ? freq/fundamental : (freq/fundamental + 1)/2));
  const nearest = (fixed ? mode : 2*mode-1) * fundamental;
  const C2 = (c * N / RATE) ** 2;
  // y_tt + 2γ y_t = c² y_xx. The legacy damping setting maps to γ = 100 × setting per s.
  const decay = damping * 100 / RATE;
  let y = new Float64Array(N+1), old = new Float64Array(N+1);
  const envelope = new Float64Array(N+1);
  let count = 0, squared = 0, peak = 0;
  function step() {
    // Overwrite the older buffer only after reading its value at the current site.
    old[0] = Math.sin(2*Math.PI*freq*(count+1)/RATE);
    for (let i=1; i<N; i++) {
      old[i] = (2*y[i] - (1-decay)*old[i] + C2*(y[i-1]-2*y[i]+y[i+1])) / (1+decay);
    }
    // Reflect across the free endpoint to impose zero transverse slope.
    old[N] = fixed ? 0 : (2*y[N] - (1-decay)*old[N] + 2*C2*(y[N-1]-y[N])) / (1+decay);
    [old,y] = [y,old];
    count++;
    let sum = 0;
    for (let i=0; i<=N; i++) {
      envelope[i] = Math.max(envelope[i],Math.abs(y[i]));
      peak = Math.max(peak,envelope[i]);
      sum += y[i]*y[i]*(i === 0 || i === N ? 0.5 : 1);
    }
    if (count > (DURATION-2)*RATE) squared += sum / N;
  }
  return {
    fundamental, nearest, mode, envelope,
    get y() { return y; },
    get peak() { return peak; },
    get time() { return count / RATE; },
    get rms() { return count === DURATION*RATE ? Math.sqrt(squared/(2*RATE)) : null; },
    advanceTo(time) {
      const end = Math.min(DURATION*RATE, Math.round(time*RATE));
      while (count < end) step();
    },
  };
}
