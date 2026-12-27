import { lorentz, PLATE, HALF, REACH } from './model.js';
import { experiment, L, T, fmt, range, choice, column, gold, mint, ink, faint } from '../../../lib/experiment.js';

const NAME = { proton: L('Proton (charge +e)', 'Proton (muatan +e)'), alpha: L('Alpha particle (charge +2e)', 'Partikel alfa (muatan +2e)'), electron: L('Electron (charge −e)', 'Elektron (muatan −e)'), 'ms-ne': L('Neon ions, 20 and 22 (charge +e)', 'Ion neon, 20 dan 22 (muatan +e)'), unknown: L('Unknown ion (charge +e)', 'Ion tak dikenal (muatan +e)') };
const COLOR = [gold, mint], sig = (v) => fmt(v, v < 1e-9 ? 0 : Math.max(0, 2 - Math.floor(Math.log10(v) + 1e-9)));
// Lengths: the electron's circles are about 1800 times smaller, so its picture is magnified and read in micrometres.
const size = (s, m) => s.particle === 'electron' && s.selector !== '1' ? sig(m * 1e6) + ' μm' : fmt(m * 100, 2) + ' cm';
const height = (s, y) => size(s, Math.abs(y)) + (y > 0 ? T(' above', ' di atas') : T(' below', ' di bawah'));

function region({ line, dot }, x, y, w, h, out) {
  for (let u = x + 18; u < x + w - 6; u += 36) for (let v = y + 18; v < y + h - 6; v += 36) {
    dot(u, v, 6, null, '#33506f', 1.2);
    if (out > 0) dot(u, v, 1.7, '#5f83aa'); else for (const k of [-1, 1]) line([[u - 4, v - 4 * k], [u + 4, v + 4 * k]], '#4a6b90', 1.2);
  }
}
function draw(g, s, r) {
  const { w, h, line, arrow, dot, box, label } = g, mid = h * 0.48;
  const zoom = s.particle === 'electron' && !r.crossed ? 1000 : 1, trace = (path, X, Y, color) => {
    const end = Math.min(r.t, path.time), pts = []; for (let i = 0; i <= 240; i++) { const [x, y] = path.at(end * i / 240); pts.push([X(x), Y(y)]); }
    line(pts, color, 2.5); dot(...pts[240], 5, color);
  };
  if (r.crossed) {
    const px = Math.min((w - 110) / PLATE, h * 0.72 / (2 * HALF)), x0 = Math.max(50, (w - PLATE * px) / 2 - 10), X = (x) => x0 + x * px, Y = (y) => mid - y * px, top = Y(HALF), low = Y(-HALF), up = r.out > 0;
    region(g, x0, top, PLATE * px, low - top, r.out);
    box(x0, top - 10, PLATE * px, 10, up ? '#3f86e0' : '#d8485c', 2); box(x0, low, PLATE * px, 10, up ? '#d8485c' : '#3f86e0', 2);
    label(up ? '−' : '+', x0 + PLATE * px / 2, top - 21, ink); label(up ? '+' : '−', x0 + PLATE * px / 2, low + 21, ink);
    const n = Math.round(s.field / 12); for (let i = 0; i < n; i++) { const u = x0 + PLATE * px * (i + 0.5) / n; arrow(u, up ? low - 6 : top + 6, u, up ? top + 6 : low - 6, 'rgba(109,218,255,.4)', 1.3); }
    const sx = X(PLATE) + 5; line([[sx, top], [sx, low]], ink, 4);
    for (let cm = -4; cm <= 4; cm++) { line([[sx, Y(cm / 100)], [sx + 7, Y(cm / 100)]], faint, 1.5); if (cm % 2 === 0) label(fmt(cm, 0), sx + 11, Y(cm / 100), faint, 'left', 13); }
    label('cm', sx + 11, top - 16, faint, 'left', 13);
    line([[8, mid], [x0, mid]], ink, 1.5, [3, 5]); arrow(x0 - 26, mid, x0 - 8, mid, ink, 2);
    r.paths.forEach((p, i) => trace(p, X, Y, COLOR[i])); return;
  }
  const px = Math.min(h * 0.44 / 0.25, (w - 90) / 0.2), x0 = 62, X = (x) => x0 + x * px * zoom, Y = (y) => mid - y * px * zoom, top = Y(0.25 / zoom), low = Y(-0.25 / zoom);
  region(g, x0, top, w - x0 - 8, low - top, r.out);
  const reach = REACH * px; line([[x0 - 3, mid - reach], [x0 - 3, mid - 9]], ink, 4); line([[x0 - 3, mid + 9], [x0 - 3, mid + reach]], ink, 4);
  for (let cm = -20; cm <= 20; cm += 5) { const y = mid - cm / 100 * px; if (cm) line([[x0 - 12, y], [x0 - 5, y]], faint, 1.5); if (cm && cm % 10 === 0) label(fmt(Math.abs(cm) * (zoom > 1 ? 10 : 1), 0), x0 - 15, y, faint, 'right', 13); }
  label(zoom > 1 ? 'μm' : 'cm', x0 - 15, top + 2, faint, 'right', 13);
  arrow(12, mid, x0 - 10, mid, ink, 2.5);
  r.paths.forEach((p, i) => trace(p, X, Y, COLOR[i]));
  if (r.done) r.paths.forEach((p, i) => p.hits && dot(x0 - 3, Y(p.landing), 6, null, COLOR[i], 2.5));
}

export function mount(root) {
  const only = (on) => ({ visible: (s) => (s.selector === '1') === on });
  const result = (s, r) => r.paths.map((p, i) => [(r.paths.length > 1 ? ['neon-20', 'neon-22'][i] + ': ' : '') + (r.crossed ? p.hits ? T('reaches the screen', 'mencapai layar') + ': ' + (Math.abs(p.landing) < 5e-5 ? T('in the middle', 'di tengah') : height(s, p.landing)) : T('hits a plate or is turned back', 'mengenai keping atau berbalik')
    : p.hits ? T('lands at', 'mendarat di') + ' ' + height(s, p.landing) : T('misses the detector', 'tidak mengenai detektor')), COLOR[i]]);
  return experiment(root, {
    id: 'lorentz-force', model: lorentz, draw,
    fields: [
      choice('selector', L('Experiment', 'Percobaan'), { 0: L('Magnetic field only', 'Hanya medan magnet'), 1: L('Magnetic and electric field, unknown speed', 'Medan magnet dan listrik, kelajuan tak dikenal') }),
      choice('particle', L('Particle', 'Partikel'), NAME),
      { ...range('v', L('Speed (× 10⁵ m/s)', 'Kelajuan (× 10⁵ m/s)'), 1, 10, 0.5, 4), format: (v) => fmt(v, 1) + ' × 10⁵ m/s', ...only(false) },
      { ...range('B', L('Magnetic field (T)', 'Medan magnet (T)'), 0.05, 0.5, 0.05, 0.1), paramKey: 'b', format: (v) => fmt(v, 2) + ' T' },
      { ...range('field', L('Electric field (kV/m)', 'Medan listrik (kV/m)'), 0, 250, 1, 0), paramKey: 'e', format: (v) => v + ' kV/m', ...only(true) },
      { ...choice('side', L('Magnetic field points', 'Arah medan magnet'), { 0: L('Into the screen ×', 'Masuk ke layar ×'), 1: L('Out of the screen •', 'Keluar dari layar •') }), paramKey: 'b-out', value: '1' },
    ],
    limit: (s) => s.selector === '1' && s.particle === 'electron' ? { particle: 'proton' } : {},
    timeline: { seconds: 3.5, initial: 0, keep: ['v', 'B', 'field', 'side', 'particle'], label: L('Flight', 'Penerbangan') },
    describe: (s, r) => [[T('Time', 'Waktu') + ': ' + sig(r.t * 1e9) + ' ns', ink], ...(r.done ? result(s, r) : [[T('still in flight', 'masih melayang'), faint]])],
    note: (s) => s.selector === '1' ? L('All particles enter with the same unknown speed. The plates are 8 cm long. The blue arrows show the electric field. The film is slowed down very much.', 'Semua partikel masuk dengan kelajuan sama yang tidak diketahui. Panjang keping 8 cm. Panah biru menunjukkan medan listrik. Film diperlambat sangat banyak.')
      : s.particle === 'electron' ? L('The picture of the electron is magnified 1000 times: read the scale in micrometres (μm).', 'Gambar elektron diperbesar 1000 kali: baca skalanya dalam mikrometer (μm).')
        : L('The particles enter in the middle, in a vacuum. The white strip is the detector, with a scale in cm. The film is slowed down very much.', 'Partikel masuk di tengah, dalam ruang hampa. Garis putih adalah detektor, dengan skala dalam cm. Film diperlambat sangat banyak.'),
    lab: {
      title: L('Weigh and time particles with a magnet', 'Timbang dan ukur waktu partikel dengan magnet'),
      predict: L('You make a proton twice as fast. How does its half circle change? And the time it needs for it?', 'Proton kamu buat dua kali lebih cepat. Bagaimana setengah lingkarannya berubah? Dan waktu yang diperlukannya?'),
      procedure: [
        L('Proton, 0.10 T. Let it land and record for speeds of 2, 4 and 8 × 10⁵ m/s. Look at the distance and at the time.', 'Proton, 0,10 T. Biarkan mendarat dan catat untuk kelajuan 2, 4, dan 8 × 10⁵ m/s. Perhatikan jarak dan waktunya.'),
        L('Stay at 4 × 10⁵ m/s. Record at 0.20 and 0.40 T.', 'Tetap pada 4 × 10⁵ m/s. Catat pada 0,20 dan 0,40 T.'),
        L('Go back to 0.10 T. Predict the side and the distance for the alpha particle and for the electron. Then record both.', 'Kembali ke 0,10 T. Ramalkan sisi dan jarak untuk partikel alfa dan elektron. Lalu catat keduanya.'),
        L('Record the unknown ion at 2 × 10⁵ m/s. How many times heavier than a proton is it?', 'Catat ion tak dikenal pada 2 × 10⁵ m/s. Berapa kali lebih berat daripada proton?'),
        L('Add the electric field. At 0.10 T, find the field that keeps the protons in the middle. Record it, and then try the alpha particle.', 'Tambahkan medan listrik. Pada 0,10 T, cari medan yang membuat proton tetap di tengah. Catat, lalu coba partikel alfa.'),
      ],
      columns: [
        { ...column('particle', L('Particle', 'Partikel')), format: String }, column('v', L('Speed (10⁵ m/s)', 'Kelajuan (10⁵ m/s)'), 1), column('B', L('B (T)', 'B (T)'), 2), column('E', L('E (kV/m)', 'E (kV/m)'), 0),
        column('place', L('Lands at (cm)', 'Mendarat di (cm)'), 4), { ...column('way', L('Seen', 'Teramati')), format: String }, column('time', L('Time (ns)', 'Waktu (ns)'), 3),
      ],
      graph: { x: 'v', y: 'place' },
      measure: (s, r) => {
        if (!r.done) return null;
        const [p, other] = r.paths, side = (q) => !q.hits ? T('missed', 'meleset') : r.crossed && Math.abs(q.landing) < 5e-5 ? T('middle', 'tengah') : q.landing > 0 ? T('above', 'di atas') : T('below', 'di bawah');
        return { particle: T(NAME[s.particle].en, NAME[s.particle].id).split(/[,(]/)[0].trim(), v: r.crossed ? '?' : s.v, B: s.B, E: r.crossed ? s.field : 0, place: p.hits ? Math.abs(p.landing) * 100 : '–', way: side(p) + (other ? '; neon-22: ' + (other.hits ? fmt(Math.abs(other.landing) * 100, 2) + ' cm' : T('missed', 'meleset')) : ''), time: p.time * 1e9 };
      },
      conclude: L('What makes the half circle larger, and what makes it take longer? Why does the electric field that keeps the beam straight not depend on the particle?', 'Apa yang memperbesar setengah lingkaran, dan apa yang membuatnya lebih lama? Mengapa medan listrik yang membuat berkas lurus tidak bergantung pada partikelnya?'),
    },
  });
}
