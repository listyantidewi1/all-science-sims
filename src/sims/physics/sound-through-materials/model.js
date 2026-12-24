// What a ring of the clock does on its way to the ear. No drawing here.

/**
 * Speeds in m/s. Air and fresh water at 20 °C; for the solids the speed along a thin rod: nylon 1800 and stainless steel
 * 5000 from the table "Solids and Metals - Speed of Sound" (engineeringtoolbox.com), where wood along the grain has 3300 to
 * 5000 and hard wood 3960: here 4000.
 * `loss`: what gets lost of the loudness on the way of d metres, in decibels. In air the ring spreads to all sides: 20 dB less at ten times the distance. In the pool the surface and the
 * floor hold it together, so beyond 2 m it spreads only sideways. String, beam and pipe lead it straight to the ear.
 * `gap`: what gets lost when the string hangs loose (all that an ear could notice) or when the ear does not touch the end.
 * Between wood and air, and even more between steel and air, nearly all of the sound turns back (acoustic impedance: about
 * 32 dB and 44 dB). The losses in string, beam and pipe are estimates.
 */
export const WAYS = {
  air: { v: 343, loss: (d) => 20 * Math.log10(d) },
  steel: { v: 5000, loss: (d) => 4.3 + 0.002 * d, gap: 44 },
  string: { v: 1800, loss: (d) => 8 + 0.1 * d, gap: 60 },
  vacuum: { v: 0 },
  water: { v: 1480, loss: (d) => 20 * Math.log10(2) + 10 * Math.log10(d / 2) },
  wood: { v: 4000, loss: (d) => 4 + 0.08 * d, gap: 32 },
};

/** Time on the way in seconds, Infinity where nothing carries the sound. */
export const travel = (way, d) => (WAYS[way].v ? d / WAYS[way].v : Infinity);

/** Loudness at the ear in whole steps from 0 (nothing) to 10. One step is 6 dB, twice the sound pressure. `loud` is the ring
 * itself, 1 to 5. The scale is set so that even through steel every step of the ring can still be seen at the ear. */
export function loudness(way, d, loud, touch) {
  const w = WAYS[way];
  if (!w.v) return 0;
  const lost = w.loss(d) + (touch || !w.gap ? 0 : w.gap);
  return Math.max(0, Math.min(10, Math.round(9.2 + (loud - 3) - lost / 6)));
}
