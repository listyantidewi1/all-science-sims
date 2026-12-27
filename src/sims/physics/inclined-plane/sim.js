import { ramp, LENGTH } from './model.js';
import { experiment, L, T, fmt, range, column, blue, gold, mint, ink, grid, faint, rose } from '../../../lib/experiment.js';

const SIZE = 34;
function layout(w, h, angle) {
  const th = (angle * Math.PI) / 180;
  const len = Math.min(w - 76, 560, (h - 130) / Math.max(0.05, Math.sin(th)));
  const foot = [Math.max(30, (w - len * Math.cos(th)) / 2), h - 62];
  return { th, len, foot, top: [foot[0] + len * Math.cos(th), foot[1] - len * Math.sin(th)] };
}

function draw({ ctx, w, h, line, arrow, label }, s, r) {
  const { th, len, foot, top } = layout(w, h, s.angle), up = [Math.cos(th), -Math.sin(th)], out = [-Math.sin(th), -Math.cos(th)];
  ctx.beginPath(); ctx.moveTo(...foot); ctx.lineTo(...top); ctx.lineTo(top[0], foot[1]); ctx.closePath();
  ctx.fillStyle = '#1b3350'; ctx.fill();
  line([[10, foot[1]], [w - 10, foot[1]]], faint, 3);
  line([foot, top], ink, 3);
  ctx.beginPath(); ctx.arc(...top, 8, 0, Math.PI * 2); ctx.fillStyle = gold; ctx.fill();
  if (s.angle > 1) { ctx.beginPath(); ctx.arc(...foot, 34, -th, 0); ctx.strokeStyle = gold; ctx.lineWidth = 2; ctx.stroke(); }
  label('θ = ' + fmt(s.angle, 1) + '°', foot[0], foot[1] + 20, gold, 'left', 15);

  const down = SIZE / 2 + (len - SIZE) * (r.s / LENGTH), at = [top[0] - up[0] * down, top[1] - up[1] * down];
  ctx.save(); ctx.translate(...at); ctx.rotate(-th);
  ctx.fillStyle = '#2563eb'; ctx.fillRect(-SIZE / 2, -SIZE, SIZE, SIZE); ctx.restore();
  const c = [at[0] + (out[0] * SIZE) / 2, at[1] + (out[1] * SIZE) / 2];
  // Forces share one scale; the weight always has the same length, so the arrows compare parts of it.
  const px = 86 / r.weight, force = (value, [ux, uy], color, text) => {
    if (value * px < 3) return;
    const x = c[0] + ux * value * px, y = c[1] + uy * value * px;
    arrow(...c, x, y, color, 3); label(text, x + ux * 14, y + uy * 12, color, 'center', 15);
  };
  force(r.weight, [0, 1], rose, 'mg');
  force(r.normal, out, mint, 'N');
  force(r.friction, up, blue, 'f');
  line([[14, h - 14], [14 + len / 5, h - 14]], faint, 3);
  label('2 m', 22 + len / 5, h - 14, faint, 'left', 14);
}

export function mount(root) {
  return experiment(root, {
    id: 'inclined-plane', model: ramp, draw,
    timeline: { seconds: (s) => Math.min(12, ramp(s, 0).end) },
    fields: [
      { ...range('angle', L('Ramp angle θ (°)', 'Sudut bidang θ (°)'), 0, 85, 0.5, 25, '°'), paramKey: 'ramp-angle' },
      { ...range('mass', L('Mass (kg)', 'Massa (kg)'), 0.5, 50, 0.5, 5, 'kg'), paramKey: 'mass-kg' },
      { ...range('muS', L('Static friction μₛ', 'Gesekan statis μₛ'), 0, 1.5, 0.01, 0.3), paramKey: 's-static' },
      { ...range('muK', L('Kinetic friction μₖ', 'Gesekan kinetis μₖ'), 0, 1.5, 0.01, 0.25), paramKey: 'k-kinetic' },
    ],
    // A surface never holds a sliding block better than a resting one.
    limit: (s, key) => (s.muK > s.muS ? (key === 'muK' ? { muS: s.muK } : { muK: s.muS }) : {}),
    drag: {
      handle: (s, r, w, h) => { const { top } = layout(w, h, s.angle); return { x: top[0], y: top[1], label: T('Top of the ramp', 'Puncak bidang miring') }; },
      move: (x, y, s, w, h) => { const { foot } = layout(w, h, s.angle); return { angle: Math.max(0, (Math.atan2(foot[1] - y, Math.max(1, x - foot[0])) * 180) / Math.PI) }; },
    },
    describe: (s, r) => [
      [T('Pull along the ramp', 'Tarikan sepanjang bidang') + ' ' + fmt(r.pull, 1) + ' N · ' + T('normal force', 'gaya normal') + ' ' + fmt(r.normal, 1) + ' N'],
      [T('Friction', 'Gesekan') + ' ' + fmt(r.friction, 1) + ' N (' + (r.slides ? T('kinetic', 'kinetis') : T('static', 'statis')) + ') · ' + T('static friction can reach', 'gesekan statis bisa mencapai') + ' ' + fmt(r.hold, 1) + ' N', blue],
      ['t = ' + fmt(r.time) + ' s · ' + (r.slides ? fmt(r.s) + ' / ' + LENGTH + ' m · ' + fmt(r.v) + ' m/s' : T('The block stays where it is.', 'Balok tetap di tempatnya.')), gold],
    ],
    note: L('The block is set down at the top of a 10 m ramp. g = 9.8 m/s². The weight arrow always has the same length, so the other arrows show parts of the weight. A slide longer than 12 seconds is played faster.',
      'Balok diletakkan di puncak bidang miring sepanjang 10 m. g = 9,8 m/s². Panah berat selalu sama panjang, jadi panah lain menunjukkan bagian dari berat. Gerak yang lebih lama dari 12 detik diputar lebih cepat.'),
    lab: {
      title: L('When does it slide, and how fast?', 'Kapan balok meluncur, dan secepat apa?'),
      predict: L('A 5 kg block just begins to slide at a certain angle. Will a 50 kg block on the same surface begin to slide at a smaller angle, the same angle or a larger one?',
        'Balok 5 kg mulai meluncur pada sudut tertentu. Apakah balok 50 kg di permukaan yang sama mulai meluncur pada sudut yang lebih kecil, sama, atau lebih besar?'),
      procedure: [
        L('Use 5 kg, μₛ = 0.30 and μₖ = 0.25. Start at 15° and go up in steps of 0.5° until the block slides. Play to the end and record.', 'Gunakan 5 kg, μₛ = 0,30, dan μₖ = 0,25. Mulai dari 15° dan naikkan 0,5° setiap kali sampai balok meluncur. Putar sampai selesai lalu catat.'),
        L('Do the same with 50 kg.', 'Lakukan hal yang sama dengan 50 kg.'),
        L('Go back to 5 kg. Record at 25°, 30°, 40° and 50°.', 'Kembali ke 5 kg. Catat pada 25°, 30°, 40°, dan 50°.'),
        L('Repeat 30° with μₖ = 0. Compare the two accelerations.', 'Ulangi 30° dengan μₖ = 0. Bandingkan kedua percepatan.'),
      ],
      columns: [
        column('angle', L('Angle (°)', 'Sudut (°)'), 1), column('mass', L('Mass (kg)', 'Massa (kg)'), 1), column('muS', L('μₛ', 'μₛ')), column('muK', L('μₖ', 'μₖ')),
        { key: 'slides', label: L('Slides?', 'Meluncur?') }, column('time', L('Time for 10 m (s)', 'Waktu untuk 10 m (s)')), column('a', L('Acceleration 2s/t² (m/s²)', 'Percepatan 2s/t² (m/s²)')),
      ],
      graph: { x: 'angle', y: 'a' },
      measure(s, r) {
        if (r.time < r.end) throw new Error(T('Play to the end first', 'Putar sampai selesai dahulu'));
        return { angle: s.angle, mass: s.mass, muS: s.muS, muK: s.muK, slides: r.slides ? T('yes', 'ya') : T('no', 'tidak'), time: r.slides ? r.time : null, a: r.slides ? (2 * LENGTH) / r.time ** 2 : 0 };
      },
      conclude: L('What does the mass change, and what does it not change? Use the forces in the readout to explain why.',
        'Apa yang berubah karena massa, dan apa yang tidak? Jelaskan alasannya dengan gaya-gaya pada bacaan di bawah gambar.'),
    },
  });
}
