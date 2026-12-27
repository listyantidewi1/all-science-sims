import { passing } from './model.js';
import { experiment, L, T, fmt, range, column, blue, gold, mint, ink, faint, rose } from '../../../lib/experiment.js';

const place = (w, h, far) => ({ cx: w / 2, road: h * 0.42, scale: (w - 40) / (2 * far) });

function draw({ ctx, w, h, line, arrow, dot, label }, s, r) {
  const { cx, road, scale } = place(w, h, r.far), X = (x) => cx + x * scale;
  line([[0, road], [w, road]], '#29415e', 10);
  ctx.save();
  ctx.beginPath(); ctx.rect(0, 0, w, h - 34); ctx.clip();
  for (const { sent, x } of r.crests) {
    const radius = (r.time - sent) * s.c * scale;
    if (radius < 1.5 * w) dot(X(x), road, radius, null, blue, 1.4);
  }
  ctx.restore();
  const sx = X(r.x), ly = road + s.d * scale;
  if (sx < w + 12) {
    dot(sx, road, 9, rose, ink, 2);
    if (s.v) arrow(sx + 12, road, sx + 24 + s.v / 12, road, rose, 3);
    label(T('source', 'sumber'), sx, road - 24, rose, sx < 40 ? 'left' : 'center', 15);
  }
  dot(cx, ly, 10, mint, ink, 2);
  label(T('listener', 'pendengar'), cx, ly + 25, mint, 'center', 15);
  const bar = [100, 200, 500, 1000, 2000].findLast((m) => m * scale < w / 3) ?? 100;
  line([[16, h - 16], [16 + bar * scale, h - 16]], faint, 3);
  label(fmt(bar, 0) + ' m', 24 + bar * scale, h - 16, faint, 'left', 14);
}

export function mount(root) {
  return experiment(root, {
    id: 'doppler', model: passing, draw,
    timeline: { seconds: (s) => Math.min(20, Math.max(6, passing(s, 0).end)) },
    fields: [
      { ...range('v', L('Source speed (m/s)', 'Kelajuan sumber (m/s)'), 0, 500, 5, 100, 'm/s'), paramKey: 'source-speed' },
      { ...range('c', L('Speed of sound (m/s)', 'Kelajuan bunyi (m/s)'), 100, 400, 10, 340, 'm/s'), paramKey: 'sound-speed-c' },
      { ...range('f', L('Crests sent per second (Hz)', 'Puncak yang dikirim per detik (Hz)'), 0.5, 5, 0.1, 2, 'Hz'), paramKey: 'source-frequency-hz' },
      range('d', L('Listener beside the road (m)', 'Jarak pendengar dari jalan (m)'), 0, 400, 10, 0, 'm'),
    ],
    drag: {
      handle: (s, r, w, h) => { const p = place(w, h, r.far); return { x: p.cx, y: p.road + s.d * p.scale, label: T('Listener', 'Pendengar') }; },
      move: (x, y, s, w, h) => { const p = place(w, h, passing(s, 0).far); return { d: (y - p.road) / p.scale }; },
    },
    describe: (s, r) => [
      ['t = ' + fmt(r.time) + ' s · ' + T('sent by the source', 'dikirim sumber') + ': ' + fmt(s.f, 1) + ' Hz'],
      [T('Heard by the listener now', 'Didengar pendengar sekarang') + ': ' + (r.now ? fmt(r.now) + ' Hz'
        : r.arrived ? T('crests arrive close together', 'puncak tiba berdekatan') : T('nothing yet', 'belum ada')), mint],
    ],
    note: L('A real tone has hundreds of crests per second. Here only a few are sent, so that you can count them. The pitch heard is found from the time between two crests that arrive. The whole run is shown in 6 to 20 seconds, whatever the clock says.',
      'Nada sungguhan memiliki ratusan puncak per detik. Di sini hanya beberapa yang dikirim supaya bisa kamu hitung. Frekuensi yang didengar diperoleh dari selang waktu antara dua puncak yang tiba. Seluruh percobaan ditampilkan dalam 6 sampai 20 detik, berapa pun waktu pada jam.'),
    lab: {
      title: L('What does the listener hear?', 'Apa yang didengar pendengar?'),
      predict: L('The source sends 2 crests per second and drives straight past the listener. Does the listener hear more or fewer than 2 per second on the way in? And on the way out? Is the change equally large both times?',
        'Sumber mengirim 2 puncak per detik dan melaju lurus melewati pendengar. Apakah pendengar mendengar lebih atau kurang dari 2 per detik saat sumber mendekat? Bagaimana saat menjauh? Apakah perubahannya sama besar?'),
      procedure: [
        L('Use 340 m/s for sound, 2 Hz, and a listener at 0 m. Set the source speed to 0. Play to the end and record.', 'Gunakan kelajuan bunyi 340 m/s, 2 Hz, dan pendengar pada 0 m. Atur kelajuan sumber 0. Putar sampai selesai lalu catat.'),
        L('Repeat at 50, 100, 170 and 255 m/s. Record each time.', 'Ulangi pada 50, 100, 170, dan 255 m/s. Catat setiap kali.'),
        L('Pause while the source is on its way in. Compare the spacing of the circles in front of it and behind it.', 'Jeda saat sumber sedang mendekat. Bandingkan jarak antarlingkaran di depan dan di belakangnya.'),
        L('Set 400 m/s, faster than the sound. Play and record. What does the listener hear before the source passes?', 'Atur 400 m/s, lebih cepat dari bunyi. Putar lalu catat. Apa yang didengar pendengar sebelum sumber lewat?'),
      ],
      columns: [
        column('v', L('Source speed (m/s)', 'Kelajuan sumber (m/s)'), 0), column('c', L('Speed of sound (m/s)', 'Kelajuan bunyi (m/s)'), 0),
        column('f', L('Sent (Hz)', 'Dikirim (Hz)'), 1), column('d', L('Beside the road (m)', 'Dari jalan (m)'), 0),
        column('before', L('Heard on the way in (Hz)', 'Didengar saat mendekat (Hz)')), column('after', L('Heard on the way out (Hz)', 'Didengar saat menjauh (Hz)')),
      ],
      graph: { x: 'v', y: 'before' },
      measure(s, r) {
        if (r.time < r.end) throw new Error(T('Play to the end first', 'Putar sampai selesai dahulu'));
        return { v: s.v, c: s.c, f: s.f, d: s.d, before: r.before, after: r.after };
      },
      conclude: L('How do the circles explain the two frequencies? Use the row at 170 m/s: how far apart are the crests in front of the source and behind it?',
        'Bagaimana lingkaran-lingkaran itu menjelaskan kedua frekuensi? Gunakan baris 170 m/s: berapa jarak antarpuncak di depan dan di belakang sumber?'),
    },
  });
}
