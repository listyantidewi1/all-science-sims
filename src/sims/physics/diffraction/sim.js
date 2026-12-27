import { meter, onScreen } from './model.js';
import { experiment, L, T, fmt, range, column, gold, mint, ink, grid, faint } from '../../../lib/experiment.js';

function colour(nm) {
  const [r, g, b] = nm < 440 ? [(440 - nm) / 60, 0, 1] : nm < 490 ? [0, (nm - 440) / 50, 1] : nm < 510 ? [0, 1, (510 - nm) / 20]
    : nm < 580 ? [(nm - 510) / 70, 1, 0] : nm < 645 ? [1, (645 - nm) / 65, 0] : [1, 0, 0];
  const c = (v) => Math.round(45 + 210 * v);
  return `rgb(${c(r)},${c(g)},${c(b)})`;
}
const layout = (w, h) => ({ x: (mm, half) => w / 2 + (mm / half) * (w / 2 - 14), mm: (x, half) => ((x - w / 2) / (w / 2 - 14)) * half, strip: h * 0.34, top: h * 0.5, base: h * 0.86 });

function draw({ ctx, w, h, line, label, box }, s) {
  const g = layout(w, h), color = colour(s.lam), X = (mm) => g.x(mm, s.half);
  // The slits, seen from the front; all wall plates use one scale: 1.1 mm of wall across the picture at most.
  const scale = (w - 40) / Math.max(500, (s.n - 1) * s.d + s.a + 200), y = h * 0.05, tall = h * 0.13;
  box(14, y, w - 28, tall, '#475569', 4);
  for (let i = 0; i < s.n; i++) { const wide = Math.max(1.5, s.a * scale); ctx.fillStyle = color; ctx.fillRect(w / 2 + (i - (s.n - 1) / 2) * s.d * scale - wide / 2, y + 5, wide, tall - 10); }
  label(T('slits', 'celah'), 14, y + tall + 13, faint, 'left', 14);
  label(T('screen', 'layar'), 14, g.strip - 13, faint, 'left', 14);

  // One value for each pixel, averaged over the pixel, so that narrow fringes fade to grey and give no false bands.
  const left = Math.ceil(X(-s.half)), right = Math.floor(X(s.half)), step = s.half / (w / 2 - 14), values = [];
  for (let x = left; x <= right; x++) { let sum = 0; for (let k = 0; k < 8; k++) sum += onScreen(s, g.mm(x + (k + 0.5) / 8, s.half)); values.push(sum / 8); }
  ctx.fillStyle = '#02060c'; ctx.fillRect(left, g.strip, right - left, h * 0.12);
  ctx.fillStyle = color;
  values.forEach((v, i) => { ctx.globalAlpha = Math.sqrt(v); ctx.fillRect(left + i, g.strip, 1.05, h * 0.12); });
  ctx.globalAlpha = 1;
  line([[left, g.base], [right, g.base]], faint, 1.5);
  line(values.map((v, i) => [left + i, g.base - v * (g.base - g.top)]), color, 2);
  const tick = [1, 2, 5, 10, 20, 50].find((v) => (2 * s.half) / v <= (w < 500 ? 7 : 13));
  for (let k = -Math.floor(s.half / tick); k * tick <= s.half; k++) { const x = X(k * tick); line([[x, g.base], [x, g.base + 6]], faint, 1.5); label(String(Math.abs(k * tick)), x, g.base + 17, faint, 'center', 13); }
  label('mm', w - 6, g.base + 34, faint, 'right', 13);
  if (Math.abs(s.at) <= s.half) { const x = X(s.at); line([[x, g.strip - 8], [x, g.base]], mint, 2, [5, 4]); ctx.beginPath(); ctx.arc(x, g.strip - 10, 8, 0, Math.PI * 2); ctx.fillStyle = mint; ctx.fill(); }
  if (s.n > 1 && 2 * s.n * step > (s.lam * s.L) / s.d) label(T('fringes too fine for this view', 'pita terlalu rapat untuk tampilan ini'), w / 2, g.top - 8, gold, 'center', 13);
}

export function mount(root) {
  return experiment(root, {
    id: 'diffraction', model: (s) => ({ light: meter(s, s.at) }), draw,
    fields: [
      { ...range('n', L('Number of slits', 'Jumlah celah'), 1, 8, 1, 1), paramKey: 'number-of-slits' },
      { ...range('a', L('Slit width a (µm)', 'Lebar celah a (µm)'), 5, 200, 1, 30, 'µm'), paramKey: 'slit-width-m' },
      { ...range('d', L('Distance between slits d (µm)', 'Jarak antarcelah d (µm)'), 50, 500, 5, 200, 'µm'), paramKey: 'slit-separation-m', visible: (s) => s.n > 1 },
      { ...range('lam', L('Wavelength λ (nm)', 'Panjang gelombang λ (nm)'), 380, 780, 1, 600, 'nm'), paramKey: 'wavelength-nm' },
      { ...range('L', L('Distance to the screen L (m)', 'Jarak ke layar L (m)'), 0.3, 3, 0.05, 1, 'm'), paramKey: 'distance-to-screen-l-m' },
      range('at', L('Light meter (mm from the middle)', 'Pengukur cahaya (mm dari tengah)'), 0, 100, 0.1, 6, 'mm'),
      range('half', L('Screen shown, each side (mm)', 'Layar yang tampak, tiap sisi (mm)'), 5, 100, 5, 50, 'mm'),
    ],
    // Slits that touch would be one slit: at least 10 µm of wall stays between them.
    limit: (s, key) => (s.n < 2 || s.a <= s.d - 10 ? {} : key === 'a' ? { d: Math.ceil((s.a + 10) / 5) * 5 } : { a: s.d - 10 }),
    drag: {
      handle: (s, r, w, h) => (s.at <= s.half ? { x: layout(w, h).x(s.at, s.half), y: layout(w, h).strip - 10, label: T('Light meter', 'Pengukur cahaya') } : null),
      move: (x, y, s, w, h) => ({ at: Math.min(s.half, layout(w, h).mm(x, s.half)) }),
    },
    describe: (s, r) => [
      [T('Light meter', 'Pengukur cahaya') + ': ' + fmt(s.at, 1) + ' mm ' + T('from the middle', 'dari tengah'), mint],
      [T('Brightness there', 'Kecerahan di sana') + ': ' + fmt(100 * r.light, 1) + '% ' + T('of the middle', 'dari bagian tengah'), gold],
    ],
    note: L('Drag the light meter over the screen and look for dark places. The curve shows the brightness below the pattern. The middle is always drawn equally bright, although more or wider slits let more light through.',
      'Seret pengukur cahaya di atas layar dan cari tempat gelap. Kurva menunjukkan kecerahan di bawah pola. Bagian tengah selalu digambar sama terang, walaupun celah yang lebih banyak atau lebih lebar meneruskan lebih banyak cahaya.'),
    lab: {
      title: L('How wide is the light behind a slit?', 'Seberapa lebar cahaya di belakang celah?'),
      predict: L('Light passes through one slit of 30 µm and falls on a screen. You make the slit narrower. Does the bright band in the middle become narrower as well?',
        'Cahaya melewati satu celah selebar 30 µm dan jatuh di layar. Kamu mempersempit celahnya. Apakah pita terang di tengah juga menyempit?'),
      procedure: [
        L('Use 1 slit, 600 nm and 1 m. For slits of 15, 30 and 60 µm, move the light meter to the first dark place beside the middle and record.', 'Gunakan 1 celah, 600 nm, dan 1 m. Untuk celah 15, 30, dan 60 µm, geser pengukur ke tempat gelap pertama di samping bagian tengah lalu catat.'),
        L('Go back to 30 µm. Find the first dark place at 400 nm and at 700 nm. Record both.', 'Kembali ke 30 µm. Cari tempat gelap pertama pada 400 nm dan 700 nm. Catat keduanya.'),
        L('Back to 600 nm. Use 2 slits, 200 µm apart. Find the first bright band beside the middle and record. Do the same at 100 µm.', 'Kembali ke 600 nm. Gunakan 2 celah berjarak 200 µm. Cari pita terang pertama di samping bagian tengah lalu catat. Lakukan juga pada 100 µm.'),
        L('Use 200 µm again and raise the number of slits to 5. Does the bright band move? What else changes?', 'Gunakan lagi 200 µm dan tambah jumlah celah menjadi 5. Apakah pita terangnya bergeser? Apa lagi yang berubah?'),
      ],
      columns: [
        column('n', L('Slits', 'Celah'), 0), column('a', L('Width a (µm)', 'Lebar a (µm)'), 0), column('d', L('Apart d (µm)', 'Jarak d (µm)'), 0), column('lam', L('λ (nm)', 'λ (nm)'), 0), column('L', L('L (m)', 'L (m)')),
        column('at', L('Place (mm)', 'Tempat (mm)'), 1), column('light', L('Brightness (%)', 'Kecerahan (%)'), 1),
      ],
      graph: { x: 'a', y: 'at' },
      measure: (s, r) => ({ n: s.n, a: s.a, d: s.n > 1 ? s.d : null, lam: s.lam, L: s.L, at: s.at, light: 100 * r.light }),
      conclude: L('What sets the width of the wide band, and what sets the distance between the fine bands? Give one pair of rows for each.',
        'Apa yang menentukan lebar pita lebar, dan apa yang menentukan jarak antarpita halus? Berikan satu pasang baris untuk masing-masing.'),
    },
  });
}
