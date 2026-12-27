// Teaching curves, not patient data. A fixed 80 mL stroke volume separates
// the timing and pressure controls. Both isovolumetric intervals close both valves.
export function cycle(fraction, strength=1) {
  const t = fraction % 1;
  const open = 80 * strength;
  if (t < 0.5) return {phase:0, volume:50 + 160*t, pressure:5 + 6*t};
  if (t < 0.55) return {phase:1, volume:130, pressure:8 + (open-8)*(t-0.5)/0.05};
  if (t < 0.8) {
    const u=(t-0.55)/0.25;
    return {phase:2, volume:130-80*u, pressure:open+40*strength*Math.sin(Math.PI*u)};
  }
  return {phase:3, volume:50, pressure:open+(5-open)*(t-0.8)/0.2};
}
