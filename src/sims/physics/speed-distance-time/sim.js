import { race, TRACK } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, ink, faint, grid } from '../../../lib/experiment.js';

const SECOND = { 0: L('None', 'Tidak ada'), 1: L('Car B, you choose its speed', 'Mobil B, kelajuannya kamu pilih'), runner: L('Runner, speed unknown', 'Pelari, kelajuan tidak diketahui'), cyclist: L('Cyclist, speed unknown', 'Pesepeda, kelajuan tidak diketahui'), bus: L('Bus, speed unknown', 'Bus, kelajuan tidak diketahui') };
const tick = (end) => [2, 5, 10, 20, 50].find((v) => end / v <= 8);

function draw({ ctx, w, h, line, dot, box, label }, s, r) {
  const x0 = 54, x1 = w - 22, X = (m) => x0 + (m / TRACK) * (x1 - x0), lanes = r.B === null ? [[r.A, blue, 'A']] : [[r.A, blue, 'A'], [r.B, gold, 'B']];
  lanes.forEach(([m, color, name], i) => {
    const y = 22 + i * h * 0.12;
    box(x0, y + 10, x1 - x0, 5, '#33475f', 1);
    const at = X(m);
    if (i === 1 && s.head) line([[X(s.head), y - 8], [X(s.head), y + 20]], gold, 2, [3, 3]);
    if (i === 1 && s.second === 'runner') { dot(at - 4, y - 12, 5, color); line([[at - 4, y - 6], [at - 5, y + 1], [at, y + 9]], color, 3); line([[at - 5, y + 1], [at - 11, y + 8]], color, 3); }
    else if (i === 1 && s.second === 'cyclist') { dot(at - 5, y + 4, 6, null, color); dot(at - 21, y + 4, 6, null, color); line([[at - 21, y + 4], [at - 13, y - 5], [at - 5, y + 4]], color, 2); line([[at - 14, y - 5], [at - 9, y - 12]], color, 3); dot(at - 7, y - 16, 4, color); }
    else { const long = i === 1 && s.second === 'bus' ? 40 : 28; box(at - long, y - 5, long, 11, color, 3); box(at - long + 5, y - 13, long - (long > 30 ? 6 : 13), 10, color, 3); for (const k of [6, long - 7]) dot(at - long + k, y + 6, 4, '#0b1626', color, 2); }
    label(name, 2, y, color, 'left', 17);
  });
  line([[x1, 8], [x1, 22 + (lanes.length - 1) * h * 0.12 + 18]], ink, 3);

  // Distance against time, drawn up to now. The distance axis has the same numbers as the road.
  const top = h * 0.36, base = h * 0.87, G = (t) => x0 + (t / r.end) * (x1 - x0), Y = (m) => base - (m / TRACK) * (base - top), step = tick(r.end);
  for (let m = 0; m <= TRACK; m += 50) { line([[x0, Y(m)], [x1, Y(m)]], grid, 1); label(String(m), x0 - 7, Y(m), faint, 'right', 13); }
  for (let t = 0; t <= r.end + 1e-9; t += step) { line([[G(t), top], [G(t), base]], grid, 1); label(String(t), G(t), base + 14, faint, 'center', 13); }
  label(T('distance from the start (m)', 'jarak dari garis start (m)'), x0, top - 15, faint, 'left', 14);
  label(T('time (s)', 'waktu (s)'), x1, base + 33, faint, 'right', 14);
  line([[G(0), Y(0)], [G(Math.min(r.t, r.endA)), Y(r.A)], [G(r.t), Y(r.A)]], blue, 3);
  dot(G(r.t), Y(r.A), 5, blue);
  if (r.B !== null) { line([[G(0), Y(s.head)], [G(Math.min(r.t, r.endB)), Y(r.B)], [G(r.t), Y(r.B)]], gold, 3); dot(G(r.t), Y(r.B), 5, gold); }
}

const place = (name, m, done, end) => name + ': ' + fmt(m, 1) + ' m' + (done ? ' · ' + T('finished after', 'finis setelah') + ' ' + fmt(end, 1) + ' s' : '');

export function mount(root) {
  return experiment(root, {
    id: 'speed-distance-time', model: race, draw,
    timeline: { seconds: (s) => Math.min(20, race(s).end), initial: 0, label: L('Time in the run', 'Waktu perjalanan') },
    fields: [
      { ...range('a', L('Speed of car A (m/s)', 'Kelajuan mobil A (m/s)'), 1, 30, 1, 10, 'm/s'), paramKey: 'speed-a' },
      { ...choice('second', L('Second vehicle', 'Kendaraan kedua'), SECOND), paramKey: 'race' },
      { ...range('b', L('Speed of car B (m/s)', 'Kelajuan mobil B (m/s)'), 1, 30, 1, 15, 'm/s'), paramKey: 'speed-b', visible: (s) => s.second === '1' },
      { ...range('head', L('Head start of the second vehicle (m)', 'Jarak awal kendaraan kedua (m)'), 0, 100, 10, 50, 'm'), paramKey: 'head-start', visible: (s) => s.second !== '0' },
    ],
    describe: (s, r) => [
      ['Stopwatch: ' + fmt(r.t, 1) + ' s', ink],
      [place('A', r.A, r.doneA, r.endA), blue],
      ...(r.B === null ? [] : [[place('B', r.B, r.doneB, r.endB), gold]]),
    ],
    note: L('The road is 200 m long. Pause or drag the time slider to read any moment. A run that takes longer than 20 seconds is played faster, but the stopwatch stays right. Each vehicle keeps the same speed from start to finish; a real one first has to speed up.',
      'Jalannya sepanjang 200 m. Jeda atau geser waktu untuk membaca saat mana pun. Perjalanan yang lebih lama dari 20 sekon diputar lebih cepat, tetapi stopwatch tetap benar. Setiap kendaraan menjaga kelajuan yang sama dari awal sampai akhir; kendaraan sungguhan harus mempercepat dahulu.'),
    lab: {
      title: L('Find a speed you cannot see', 'Cari kelajuan yang tidak tertulis'),
      predict: L('Car A drives twice as fast as before. What happens to the time it needs for 200 m, and to its line in the graph?',
        'Mobil A melaju dua kali lebih cepat daripada sebelumnya. Apa yang terjadi pada waktu yang diperlukan untuk 200 m, dan pada garisnya di grafik?'),
      procedure: [
        L('Set A to 10 m/s. Stop somewhere before the finish and record. Then play to the end and record again.', 'Atur A menjadi 10 m/s. Berhenti di suatu tempat sebelum finis lalu catat. Lalu putar sampai selesai dan catat lagi.'),
        L('Do the same with 20 m/s. Divide the distance of A by the time in every row.', 'Lakukan hal yang sama dengan 20 m/s. Bagi jarak A dengan waktu pada setiap baris.'),
        L('Choose the runner with a head start of 0 m. Record before it finishes, and work out its speed. Do the same for the cyclist and the bus.', 'Pilih pelari dengan jarak awal 0 m. Catat sebelum pelari finis, lalu hitung kelajuannya. Lakukan juga untuk pesepeda dan bus.'),
        L('Give the runner a head start of 60 m and set A to 10 m/s. Find when and where A passes the runner, and record.', 'Beri pelari jarak awal 60 m dan atur A menjadi 10 m/s. Cari kapan dan di mana A menyusul pelari, lalu catat.'),
      ],
      columns: [
        column('t', L('Time (s)', 'Waktu (s)'), 1), column('A', L('A: distance (m)', 'A: jarak (m)'), 1), { key: 'who', label: L('Second vehicle', 'Kendaraan kedua') }, column('head', L('Head start (m)', 'Jarak awal (m)'), 0), column('B', L('B: from the start line (m)', 'B: dari garis start (m)'), 1),
      ],
      graph: { x: 't', y: 'A' },
      measure(s, r) {
        if (!r.t) throw new Error(T('Press Play first', 'Tekan Putar dahulu'));
        const name = SECOND[s.second];
        return { t: r.t, A: r.A, who: r.B === null ? null : T(name.en.split(',')[0], name.id.split(',')[0]), head: r.B === null ? null : s.head, B: r.B };
      },
      conclude: L('How can you see from the graph alone which vehicle is faster? What does the place where two lines cross tell you, and what does it not tell you?',
        'Bagaimana kamu bisa melihat dari grafik saja kendaraan mana yang lebih cepat? Apa arti titik potong dua garis, dan apa yang bukan artinya?'),
    },
  });
}
