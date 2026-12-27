import { spring, motion, runTime } from './model.js';
import { experiment, L, T, fmt, range, column, blue, gold, mint, ink, grid, faint } from '../../../lib/experiment.js';

const MAX = 2; // m, the largest start distance

function layout(w, h) {
  const phone = w < 520;
  const spring = { x: phone ? 62 : 110, top: 30, rest: h * 0.55, scale: (h * 0.45 - 40) / MAX };
  return { spring, graph: { x: phone ? 138 : 250, y: 46, w: w - (phone ? 138 : 250) - 16, h: h - 92 } };
}

function draw({ ctx, w, h, line, box, label }, s, r) {
  const { spring: p, graph: g } = layout(w, h), y = p.rest + r.x * p.scale;
  line([[p.x - 42, p.top], [p.x + 42, p.top]], faint, 6);
  const coil = [[p.x, p.top], [p.x, p.top + 8]], turns = 14, end = y - 26;
  for (let i = 0; i <= turns; i++) coil.push([p.x + (i % 2 ? 11 : -11), p.top + 14 + ((end - 8 - p.top - 14) * i) / turns]);
  line([...coil, [p.x, end], [p.x, y - 18]], ink, 2);
  line([[p.x - 50, p.rest], [p.x + 50, p.rest]], gold, 2, [5, 4]);
  box(p.x - 27, y - 18, 54, 36, '#2563eb');
  label(fmt(s.m, 1) + ' kg', p.x, y, '#fff', 'center', 14);

  // The graph has the same scale and direction as the picture beside it: down is down.
  const at = (t, x) => [g.x + (g.w * t) / runTime(s), p.rest + x * p.scale];
  line([[g.x, p.rest], [g.x + g.w, p.rest]], gold, 1, [5, 4]);
  line([[g.x, g.y], [g.x, g.y + g.h]], faint, 1.5);
  const end2 = runTime(s), step = [0.5, 1, 2, 5, 10, 20].find((v) => end2 / v <= (g.w < 260 ? 5 : 9));
  for (let t = step; t <= end2; t += step) {
    const x = at(t, 0)[0];
    line([[x, g.y], [x, g.y + g.h]], grid, 1);
    label(fmt(t, step < 1 ? 1 : 0), x, g.y + g.h + 14, faint, 'center', 13);
  }
  label(T('time (s)', 'waktu (s)'), g.x + g.w, 18, faint, 'right', 14);
  const steps = Math.max(2, Math.ceil((g.w * r.time) / end2)), path = [];
  for (let i = 0; i <= steps; i++) { const t = (r.time * i) / steps; path.push(at(t, motion(s, t).x)); }
  if (r.time) line(path, blue, 2.5);
  const now = at(r.time, r.x);
  ctx.beginPath(); ctx.arc(now[0], now[1], 5, 0, Math.PI * 2); ctx.fillStyle = mint; ctx.fill();
}

export function mount(root) {
  return experiment(root, {
    id: 'springs-shm', model: spring, draw,
    timeline: { seconds: runTime },
    fields: [
      { ...range('m', L('Mass m (kg)', 'Massa m (kg)'), 0.1, 5, 0.1, 1, 'kg'), paramKey: 'mass-m-kg' },
      { ...range('k', L('Stiffness k (N/m)', 'Kekakuan k (N/m)'), 1, 30, 0.5, 8, 'N/m'), paramKey: 'stiffness-k-n-m' },
      { ...range('b', L('Damping (N·s/m)', 'Redaman (N·s/m)'), 0, 15, 0.05, 0, ''), paramKey: 'damping' },
      { ...range('A', L('Pulled down by (m)', 'Ditarik ke bawah (m)'), 0.1, MAX, 0.05, 1, 'm'), paramKey: 'initial-displacement' },
    ],
    drag: {
      handle: (s, r, w, h) => { const { spring: p } = layout(w, h); return { x: p.x, y: p.rest + r.x * p.scale, label: T('Mass on the spring', 'Beban pada pegas') }; },
      move: (x, y, s, w, h) => { const { spring: p } = layout(w, h); return { A: (y - p.rest) / p.scale }; },
    },
    describe: (s, r) => [
      ['t = ' + fmt(r.time) + ' s · ' + (Math.abs(r.x) < 0.005 ? T('at the resting point', 'di titik setimbang')
        : fmt(Math.abs(r.x)) + ' m ' + (r.x > 0 ? T('below the resting point', 'di bawah titik setimbang') : T('above the resting point', 'di atas titik setimbang')))],
      [T('Speed', 'Kelajuan') + ' ' + fmt(Math.abs(r.v)) + ' m/s', mint],
      [r.swings ? T('Full swings', 'Getaran penuh') + ': ' + r.swings + ' · ' + T('completed at', 'selesai pada') + ' ' + fmt(r.clock) + ' s'
        : T('No full swing yet', 'Belum ada satu getaran penuh'), gold],
    ],
    note: L('Drag the mass or use the slider, then play. One full swing is from the lowest point back to the lowest point. The dashed line is where the mass hangs at rest. Playback is in real time.',
      'Seret beban atau gunakan penggeser, lalu putar. Satu getaran penuh dimulai dari titik terendah sampai kembali ke titik terendah. Garis putus-putus menunjukkan tempat beban menggantung diam. Gerak ditampilkan dalam waktu nyata.'),
    lab: {
      title: L('What sets the time of one swing?', 'Apa yang menentukan waktu satu getaran?'),
      predict: L('You make the mass four times as large. How does the time of one swing change? And if you only pull the mass down further?',
        'Kamu membuat massanya empat kali lebih besar. Bagaimana waktu satu getaran berubah? Bagaimana jika kamu hanya menarik beban lebih jauh ke bawah?'),
      procedure: [
        L('Set 1 kg, 8 N/m, no damping, pulled down 1 m. Play to the end and record.', 'Atur 1 kg, 8 N/m, tanpa redaman, ditarik 1 m. Putar sampai selesai lalu catat.'),
        L('Repeat with 2, 3 and 4 kg. Change nothing else.', 'Ulangi dengan 2, 3, dan 4 kg. Jangan mengubah yang lain.'),
        L('Go back to 1 kg. Pull the mass down 0.5 m, then 2 m. Record both.', 'Kembali ke 1 kg. Tarik beban 0,5 m, lalu 2 m. Catat keduanya.'),
        L('Return to 1 kg and 1 m. Record with a stiffness of 2 N/m, then 18 N/m.', 'Kembali ke 1 kg dan 1 m. Catat dengan kekakuan 2 N/m, lalu 18 N/m.'),
      ],
      columns: [
        column('m', L('Mass (kg)', 'Massa (kg)'), 1), column('k', L('Stiffness (N/m)', 'Kekakuan (N/m)'), 1),
        column('b', L('Damping (N·s/m)', 'Redaman (N·s/m)')), column('A', L('Pulled down (m)', 'Ditarik (m)')),
        column('swings', L('Full swings', 'Getaran penuh'), 0), column('clock', L('Time for them (s)', 'Waktu totalnya (s)')),
        column('period', L('One swing (s)', 'Satu getaran (s)'), 3), column('reach', L('Last lowest point (m)', 'Titik terendah terakhir (m)')),
      ],
      graph: { x: 'm', y: 'period' },
      measure(s, r) {
        if (!r.period) throw new Error(T('It creeps back without swinging', 'Beban kembali tanpa berayun'));
        if (!r.swings) throw new Error(T('Wait for a full swing', 'Tunggu satu getaran penuh'));
        return { m: s.m, k: s.k, b: s.b, A: s.A, swings: r.swings, clock: r.clock, period: r.clock / r.swings, reach: r.reach };
      },
      conclude: L('Which of the three quantities changed the time of one swing, and by what factor? Test your rule on a mass and stiffness that you have not tried yet.',
        'Mana dari ketiga besaran itu yang mengubah waktu satu getaran, dan berapa kali lipat? Uji aturanmu pada massa dan kekakuan yang belum kamu coba.'),
    },
  });
}
