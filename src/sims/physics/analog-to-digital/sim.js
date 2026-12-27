import { convert } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, ink, faint, grid } from '../../../lib/experiment.js';

const SIGNAL = { sine: L('Pure tone', 'Nada murni'), voice: L('Like a voice: tones f, 2f and 3f', 'Mirip suara: nada f, 2f, dan 3f'), triangle: L('Triangle wave', 'Gelombang segitiga'), unknown: L('Unknown whistle', 'Peluit tak dikenal') };

function draw({ w, h, line, dot, box, label }, s, r) {
  const l = 46, right = w - 14, top = h * 0.09, low = h * 0.62, X = (t) => l + (right - l) * t / r.width, Y = (v) => (top + low) / 2 - (low - top) * 0.46 * v;
  if (r.levels <= 32) for (let i = 0; i < r.levels; i++) line([[l, Y(i * r.step - 1)], [right, Y(i * r.step - 1)]], grid, 1);
  for (const v of [-1, 0, 1]) { label(v > 0 ? '+1 V' : v ? '−1 V' : '0', l - 6, Y(v), faint, 'right', 13); if (r.levels > 32) line([[l, Y(v)], [right, Y(v)]], grid, 1); }
  for (let i = 0; i <= 4; i++) { const u = l + (right - l) * i / 4; line([[u, low], [u, low + 5]], faint, 1.5); label(fmt(r.width * 1000 * i / 4, r.width < 0.005 ? 1 : i % 2 ? 1 : 0), u, low + 16, faint, 'center', 13); }
  label(T('time (ms)', 'waktu (ms)'), right, low + 34, faint, 'right', 13);
  if (s.original === 'shown') line(Array.from({ length: 601 }, (_, i) => { const t = r.width * i / 600; return [X(t), Y(r.input(t))]; }), blue, 2);
  const steps = []; r.samples.forEach(({ t, y }, i) => { const end = r.samples[i + 1]?.t ?? r.width; steps.push([X(t), Y(y)], [X(end), Y(y)]); }); line(steps, gold, 2);
  if (r.samples.length <= 90) for (const { t, x } of r.samples) dot(X(t), Y(x), r.samples.length > 45 ? 2.2 : 4, '#fff');
  const wide = Math.max(42, 9 * s.bits + 14), count = Math.min(r.samples.length, Math.floor((right - 14) / (wide + 6))), y = h * 0.82;
  label(T('the numbers that are stored', 'angka yang disimpan'), 14, y - 15, ink, 'left', 14);
  for (let i = 0; i < count; i++) { const u = 14 + i * (wide + 6); box(u, y, wide, 26, '#1b3049', 4); label(r.samples[i].code.toString(2).padStart(s.bits, '0'), u + wide / 2, y + 14, mint, 'center', 14); }
}

export function mount(root) {
  return experiment(root, {
    id: 'analog-to-digital', model: convert, draw,
    fields: [
      choice('signal', L('Sound', 'Bunyi'), SIGNAL),
      { ...range('f', L('Frequency of the sound (Hz)', 'Frekuensi bunyi (Hz)'), 100, 3000, 50, 1000, 'Hz'), paramKey: 'f-hz', visible: (s) => s.signal !== 'unknown' },
      { ...range('rate', L('Samples each second', 'Cuplikan setiap sekon'), 500, 16000, 100, 8000), paramKey: 'rate', format: (v) => fmt(v, 0) },
      { ...range('bits', L('Bits for each sample', 'Bit untuk setiap cuplikan'), 1, 8, 1, 3), format: (v) => v + ' bit' },
      { ...choice('span', L('Picture shows', 'Gambar menunjukkan'), { 2: '2 ms', 10: '10 ms' }), paramKey: 'span' },
      choice('original', L('Original sound', 'Bunyi asli'), { shown: L('Shown in blue', 'Ditampilkan biru'), hidden: L('Hidden, as for the computer', 'Tersembunyi, seperti bagi komputer') }),
    ],
    describe: (s, r) => [[T('Tone after conversion', 'Nada setelah konversi') + ': ' + (r.out ? fmt(r.out, 0) + ' Hz' : T('silence', 'senyap')), gold], [T('Largest error', 'Galat terbesar') + ': ' + fmt(r.error * 1000, r.error < 0.1 ? 1 : 0) + ' mV', ink]],
    note: L('White dots: samples. Yellow steps: what is made from the stored numbers. The meter shows the main tone that a loudspeaker would play after the steps have been smoothed. The range is −1 V to +1 V.', 'Titik putih: cuplikan. Tangga kuning: hasil dari angka yang disimpan. Alat ukur menunjukkan nada utama yang akan diputar pengeras suara setelah tangganya dihaluskan. Rentangnya −1 V sampai +1 V.'),
    lab: {
      title: L('Turn sound into numbers', 'Ubah bunyi menjadi angka'),
      predict: L('A tone of 1000 Hz is measured only 1100 times each second. What will you hear when the numbers are played back?', 'Nada 1000 Hz hanya diukur 1100 kali setiap sekon. Apa yang akan kamu dengar saat angkanya diputar kembali?'),
      procedure: [
        L('Pure tone of 1000 Hz, 8000 samples. Record with 1, 2, 3, 4 and 8 bits. What does each extra bit do to the largest error?', 'Nada murni 1000 Hz, 8000 cuplikan. Catat dengan 1, 2, 3, 4, dan 8 bit. Apa pengaruh setiap bit tambahan pada galat terbesar?'),
        L('Stay at 8 bits and show 10 ms. Record with 4000, 2500, 2000, 1500 and 1100 samples each second. When does the tone change?', 'Tetap 8 bit dan tampilkan 10 ms. Catat dengan 4000, 2500, 2000, 1500, dan 1100 cuplikan setiap sekon. Kapan nadanya berubah?'),
        L('Take 4000 samples and tones of 1500, 1900, 2100 and 2500 Hz. Which tones come out correctly?', 'Gunakan 4000 cuplikan dan nada 1500, 1900, 2100, dan 2500 Hz. Nada mana yang keluar dengan benar?'),
        L('Unknown whistle: record with 4000 and with 8000 samples. The two results differ. The whistle is below 4000 Hz: find its true frequency and explain how you know.', 'Peluit tak dikenal: catat dengan 4000 dan 8000 cuplikan. Kedua hasilnya berbeda. Peluitnya di bawah 4000 Hz: temukan frekuensi sebenarnya dan jelaskan alasanmu.'),
        L('A telephone uses 8000 samples of 8 bits. How many bits is that for one minute of speech?', 'Telepon memakai 8000 cuplikan dengan 8 bit. Berapa bit untuk satu menit percakapan?'),
      ],
      columns: [
        { ...column('signal', L('Sound', 'Bunyi')), format: String }, column('f', L('Tone in (Hz)', 'Nada masuk (Hz)'), 0), column('rate', L('Samples each second', 'Cuplikan setiap sekon'), 0), column('bits', L('Bits', 'Bit'), 0),
        column('out', L('Tone out (Hz)', 'Nada keluar (Hz)'), 0), column('error', L('Largest error (mV)', 'Galat terbesar (mV)'), 1),
      ],
      graph: { x: 'rate', y: 'out' },
      measure: (s, r) => ({ signal: T(SIGNAL[s.signal].en, SIGNAL[s.signal].id).split(':')[0], f: s.signal === 'unknown' ? '?' : s.f, rate: s.rate, bits: s.bits, out: r.out, error: r.error * 1000 }),
      conclude: L('What do more bits improve, and what do more samples improve? How many samples does a tone need at least?', 'Apa yang diperbaiki oleh lebih banyak bit, dan apa oleh lebih banyak cuplikan? Paling sedikit berapa cuplikan yang diperlukan sebuah nada?'),
    },
  });
}
