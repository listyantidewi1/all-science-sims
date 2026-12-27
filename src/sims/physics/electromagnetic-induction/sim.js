import { induction, voltage, motion, flux, FROM, CLIP } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint, grid } from '../../../lib/experiment.js';

const mv = (v) => (v > 0 ? '+' : v < 0 ? '−' : '') + fmt(Math.abs(v) * 1000, 0) + ' mV';
const scaleFor = (peak) => [0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10].find((v) => v >= peak) ?? 20;

function draw({ ctx, w, h, line, arrow, dot, box, label }, s, r) {
  const X = (m) => w / 2 + m * (w - 90) / 0.58, y = h * 0.25, tall = h * 0.105, half = 0.03, loops = 7;
  const loop = (k, front) => { ctx.beginPath(); ctx.ellipse(X(-half + 2 * half * k / (loops - 1)), y, 7, tall, 0, front ? -Math.PI / 2 : Math.PI / 2, front ? Math.PI / 2 : Math.PI * 1.5); ctx.strokeStyle = front ? '#e08a4a' : '#8a5530'; ctx.lineWidth = 3; ctx.stroke(); };
  for (let k = 0; k < loops; k++) loop(k, false);
  // Magnet: the front end is on the right.
  const long = X(0.05) - X(0), mx = X(r.x), thick = tall * 0.8, north = s.front === 'north';
  box(mx - long, y - thick / 2, long, thick, north ? '#3f7fd0' : '#d0455a', 3); box(mx, y - thick / 2, long, thick, north ? '#d0455a' : '#3f7fd0', 3);
  label(north ? 'S' : 'N', mx - long * 0.6, y, '#fff', 'center', 16); label(north ? 'N' : 'S', mx + long * 0.6, y, '#fff', 'center', 16);
  if (r.v) arrow(mx, y - tall - 12, mx + Math.sign(r.v) * 34, y - tall - 12, mint, 3);
  for (let k = 0; k < loops; k++) loop(k, true);
  label(s.turns + ' ' + T('turns', 'lilitan'), X(half) + 10, y + tall + 8, '#e08a4a', 'left', 14);
  const max = scaleFor(s.turns * flux(0, s.B) * s.speed * 14.32);
  if (s.poles === 'shown' && Math.abs(r.emf) > max * 0.02) {
    // The end that the front pole meets first repels it on the way in and pulls it back on the way out.
    const pair = r.emf < 0 ? ['N', 'S'] : ['S', 'N'];
    pair.forEach((p, i) => { const px = X((i ? 1 : -1) * (half + 0.028)); dot(px, y - tall - 12 - 22, 11, p === 'N' ? '#d0455a' : '#3f7fd0'); label(p, px, y - tall - 34, '#fff', 'center', 14); });
  }
  // Meter with zero in the middle.
  const cx = w / 2, cy = h * 0.59, R = h * 0.125;
  line([[X(-half), y + tall], [X(-half), cy - 4], [cx - R * 0.5, cy - 4]], '#8a5530', 2); line([[X(half), y + tall], [X(half), cy - 4], [cx + R * 0.5, cy - 4]], '#8a5530', 2);
  ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI, 0); ctx.closePath(); ctx.fillStyle = '#0f2136'; ctx.fill(); ctx.strokeStyle = faint; ctx.lineWidth = 2; ctx.stroke();
  const at = (v, q) => { const a = -Math.PI / 2 + v / max * 1.15; return [cx + q * R * Math.cos(a), cy + q * R * Math.sin(a)]; };
  for (const k of [-1, -0.5, 0, 0.5, 1]) line([at(k * max, 0.8), at(k * max, 0.93)], faint, 2);
  line([[cx, cy], at(r.emf, 0.82)], rose, 3); dot(cx, cy, 4, rose);
  label('−', cx - R - 12, cy - 12, faint, 'center', 18); label('+', cx + R + 12, cy - 12, faint, 'center', 18);
  // Recorder.
  const left = 48, right = w - 14, top = h * 0.7, base = h * 0.92, mid = (top + base) / 2, X2 = (t) => left + t / CLIP * (right - left);
  for (let t = 0; t <= CLIP; t += 0.5) { line([[X2(t), top], [X2(t), base]], grid, 1); label(fmt(t, 1), X2(t), base + 13, faint, 'center', 13); }
  for (const k of [-1, 0, 1]) { line([[left, mid - k * (mid - top)], [right, mid - k * (mid - top)]], k ? grid : faint, 1); label((k < 0 ? '−' : '') + (k ? fmt(max * 1000, 0) : '0'), left - 6, mid - k * (mid - top), faint, 'right', 13); }
  label('mV', 12, top - 14, faint, 'left', 13); label(T('time (s)', 'waktu (s)'), right, top - 13, faint, 'right', 13);
  const steps = Math.max(1, Math.round(r.t / CLIP * 500)), times = Array.from({ length: steps + 1 }, (_, i) => r.t * i / steps);
  if (s.fluxline === 'shown') { const sign = north ? 1 : -1; line(times.map((t) => [X2(t), mid - sign * flux(motion(t, s)[0], s.B) / flux(0, s.B) * (mid - top) * 0.9]), blue, 2, [5, 4]); label(T('flux', 'fluks'), left + 34, top - 13, blue, 'left', 13); }
  line(times.map((t) => [X2(t), mid - voltage(t, s) / max * (mid - top)]), gold, 2.5); dot(X2(r.t), mid - r.emf / max * (mid - top), 4, gold);
}

const shown = (en, id) => ({ hidden: L('Hidden', 'Tersembunyi'), shown: L(en, id) });
export function mount(root) {
  return experiment(root, {
    id: 'electromagnetic-induction', model: induction, draw,
    timeline: { seconds: 6, initial: 0, keep: ['fluxline', 'poles'], label: L('Progress of 2.5 seconds', 'Kemajuan 2,5 detik') },
    fields: [
      { ...choice('path', L('Movement', 'Gerakan'), { through: L('Straight through the coil', 'Menembus kumparan'), hold: L('In, then hold still', 'Masuk, lalu diam'), back: L('In, then pull out again', 'Masuk, lalu tarik keluar') }), paramKey: 'movement' },
      { ...range('speed', L('Speed of the magnet (m/s)', 'Kelajuan magnet (m/s)'), 0.2, 1.5, 0.05, 0.5, 'm/s'), paramKey: 'speed' },
      { ...range('turns', L('Turns of the coil', 'Jumlah lilitan'), 10, 500, 10, 100), paramKey: 'turns' },
      { ...range('B', L('Magnet strength (T)', 'Kekuatan magnet (T)'), 0.05, 0.5, 0.01, 0.2, 'T'), paramKey: 'b' },
      { ...choice('front', L('Pole in front', 'Kutub di depan'), { north: L('North pole', 'Kutub utara'), south: L('South pole', 'Kutub selatan') }), paramKey: 'pole' },
      { ...choice('fluxline', L('Flux through the coil', 'Fluks melalui kumparan'), shown('Shown as a dashed line', 'Ditampilkan sebagai garis putus-putus')), paramKey: 'flux' },
      { ...choice('poles', L('Poles of the coil', 'Kutub kumparan'), shown('Shown while current flows', 'Ditampilkan saat arus mengalir')), paramKey: 'coil-poles' },
    ],
    describe: (s, r) => [
      [T('Time', 'Waktu') + ': ' + fmt(r.t, 2) + ' s · ' + T('meter', 'alat ukur') + ': ' + mv(r.emf), gold],
      [T('Largest so far', 'Terbesar sejauh ini') + ': ' + (r.kicks.filter((k) => k !== null).map(mv).join(T(', then ', ', lalu ')) || '–'), rose],
    ],
    note: L('The film is slower than real time; the clock shows the real time. The needle and the graph change their scale with your settings, so compare the numbers.',
      'Filmnya lebih lambat daripada waktu sebenarnya; jam menunjukkan waktu sebenarnya. Skala jarum dan grafik mengikuti pengaturanmu, jadi bandingkan angkanya.'),
    lab: {
      title: L('Make a voltage with a magnet', 'Membuat tegangan dengan magnet'),
      predict: L('You push a magnet into a coil and then hold it still inside. When does the meter move: only on the way in, only while it is inside, or all the time?', 'Kamu mendorong magnet ke dalam kumparan lalu menahannya diam di dalam. Kapan jarum alat ukur bergerak: hanya saat masuk, hanya saat di dalam, atau terus-menerus?'),
      procedure: [
        L('Choose “In, then hold still”. Play to the end and record. What does the meter show while the magnet rests in the coil?', 'Pilih “Masuk, lalu diam”. Putar sampai akhir dan catat. Apa yang ditunjukkan alat ukur saat magnet diam di dalam kumparan?'),
        L('Choose “Straight through the coil”. Play to the end and record both voltages.', 'Pilih “Menembus kumparan”. Putar sampai akhir dan catat kedua tegangannya.'),
        L('Change one thing at a time and record: 200 turns, then 100 turns with 1 m/s, then 0.5 m/s with a magnet of 0.4 T.', 'Ubah satu hal setiap kali dan catat: 200 lilitan, lalu 100 lilitan dengan 1 m/s, lalu 0,5 m/s dengan magnet 0,4 T.'),
        L('Compare the time between the two peaks for 0.5 m/s and 1 m/s.', 'Bandingkan waktu antara kedua puncak untuk 0,5 m/s dan 1 m/s.'),
        L('Put the south pole in front. Then show the poles of the coil: does the coil help the magnet or work against it?', 'Letakkan kutub selatan di depan. Lalu tampilkan kutub kumparan: apakah kumparan membantu magnet atau melawannya?'),
      ],
      columns: [
        column('turns', L('Turns', 'Lilitan'), 0), column('B', L('Magnet (T)', 'Magnet (T)'), 2), column('speed', L('Speed (m/s)', 'Kelajuan (m/s)'), 2), { ...column('front', L('Front', 'Depan')), format: String },
        column('first', L('First peak (mV)', 'Puncak pertama (mV)'), 0), column('second', L('Second peak (mV)', 'Puncak kedua (mV)'), 0), column('gap', L('Time between peaks (s)', 'Waktu antarpuncak (s)'), 3),
      ],
      graph: { x: 'speed', y: 'second' },
      measure: (s, r) => r.t < CLIP - 1e-6 ? null : { turns: s.turns, B: s.B, speed: s.speed, front: T(s.front === 'north' ? 'N' : 'S', s.front === 'north' ? 'U' : 'S'), first: r.kicks[0] * 1000, second: r.kicks[1] === null ? 0 : r.kicks[1] * 1000, gap: r.gap ?? '–' },
      conclude: L('What must happen to the magnet before the coil gives a voltage? Which three changes made the voltage twice as large?', 'Apa yang harus terjadi pada magnet agar kumparan menghasilkan tegangan? Tiga perubahan mana yang membuat tegangannya dua kali lebih besar?'),
    },
  });
}
