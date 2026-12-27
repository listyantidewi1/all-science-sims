import { charges } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, ink, faint } from '../../../lib/experiment.js';

const signed = (q) => (q > 0 ? '+' : q < 0 ? '−' : '') + fmt(Math.abs(q), 1);
const newton = (f) => fmt(f, f < 0.0005 ? 0 : Math.max(0, 2 - Math.floor(Math.log10(f)))) + ' N';
const NAME = ['q₁', 'q₂', 'q₃'];
const view = (w, h, s) => { const three = s.third === '1', px = Math.min((w - 64) / 1.3, three ? h * 0.92 : 1e4); return { px, x: 32 + 0.12 * px, y: h * (three ? 0.66 : 0.42) }; };

/** The direction in words: exactly left, right, up or down, or an angle above or below the horizontal. */
function direction({ x, y }) {
  if (Math.hypot(x, y) < 0.0005) return T('no force', 'tidak ada gaya');
  const side = x > 0 ? T('to the right', 'ke kanan') : T('to the left', 'ke kiri'), angle = Math.abs(Math.atan(y / x)) * 180 / Math.PI;
  if (angle < 0.5) return side;
  if (angle > 89.5) return y > 0 ? T('up', 'ke atas') : T('down', 'ke bawah');
  return side + ', ' + fmt(angle, 0) + '° ' + (y > 0 ? T('up', 'ke atas') : T('down', 'ke bawah'));
}

function draw({ w, h, line, arrow, dot, label }, s, r) {
  const { px, x, y } = view(w, h, s), three = s.third === '1', at = r.all.map((c) => [x + c.x * px, y - c.y * px]);
  line([[12, y], [w - 12, y]], '#33506f', 1.5);
  const low = y + 44; line([[at[0][0], low], [at[1][0], low]], blue, 1.5);
  for (const [u] of at.slice(0, 2)) line([[u, y + 26], [u, low + 6]], blue, 1, [3, 4]);
  label('r = ' + fmt(s.r, 2) + ' m', (at[0][0] + at[1][0]) / 2, low + 15, blue);
  if (three) { line([at[2], at[1]], faint, 1, [4, 5]); line([at[2], at[0]], faint, 1, [4, 5]); }
  const most = Math.max(...r.size, ...r.parts.flat().map((f) => Math.hypot(f.x, f.y)));
  // With two charges the arrow grows slowly, so that weak and strong forces both fit. With three, all arrows share one scale.
  const draws = (i, f, color, width) => {
    const size = Math.hypot(f.x, f.y); if (size < 0.0005) return;
    const long = three ? size / most * Math.min(w, h) * 0.27 : 18 + 9 * Math.log2(1 + size), ux = f.x / size, uy = -f.y / size, [u, v] = at[i];
    arrow(u + ux * 15, v + uy * 15, u + ux * (15 + long), v + uy * (15 + long), color, width);
  };
  if (three) for (const f of r.parts[1]) draws(1, f, mint, 2);
  draws(0, r.net[0], gold, 3.5); draws(1, r.net[1], gold, 3.5);
  r.all.forEach((c, i) => {
    const [u, v] = at[i], hidden = i === 1 && s.second === 'hidden';
    dot(u, v, 14, hidden ? '#7d6ab0' : c.q > 0 ? '#d8485c' : c.q < 0 ? '#3f86e0' : '#64748b', '#fff', 1.5);
    label(hidden ? '?' : c.q > 0 ? '+' : c.q < 0 ? '−' : '0', u, v + 1, '#fff', 'center', 19);
    label(NAME[i], u, i === 2 && c.y > 0.05 ? v - 26 : v + 26, ink, 'center', 15);
  });
}

export function mount(root) {
  const micro = (key, name, value) => ({ ...range(key, L(`Charge ${name} (μC)`, `Muatan ${name} (μC)`), -10, 10, 0.5, value), format: (v) => signed(v) + ' μC' });
  const three = { visible: (s) => s.third === '1' }, metre = (v) => fmt(v, 2) + ' m';
  return experiment(root, {
    id: 'coulombs-law', model: charges, draw,
    fields: [
      micro('q1', 'q₁', 5),
      choice('second', L('Second charge', 'Muatan kedua'), { set: L('Choose q₂ yourself', 'Pilih sendiri q₂'), hidden: L('Unknown charge', 'Muatan tak dikenal') }),
      { ...micro('q2', 'q₂', 5), visible: (s) => s.second === 'set' },
      { ...range('r', L('Distance r between q₁ and q₂', 'Jarak r antara q₁ dan q₂'), 0.05, 1.05, 0.01, 0.4), format: metre },
      choice('third', L('Number of charges', 'Banyaknya muatan'), { 0: L('Two', 'Dua'), 1: L('Three', 'Tiga') }),
      { ...micro('q3', 'q₃', -5), ...three },
      { ...range('x3', L('Place of q₃: to the right of q₁', 'Letak q₃: di kanan q₁'), -0.1, 1.15, 0.01, 0.4), format: metre, ...three },
      { ...range('y3', L('Place of q₃: above the line', 'Letak q₃: di atas garis'), 0, 0.5, 0.01, 0.3), format: metre, ...three },
    ],
    limit: (s) => s.third === '1' && Math.min(Math.hypot(s.x3 - s.r, s.y3), Math.hypot(s.x3, s.y3)) < 0.05 ? { y3: 0.05 } : {},
    drag: [
      { handle: (s, r, w, h) => { const o = view(w, h, s); return { x: o.x + s.r * o.px, y: o.y, label: L('Move q₂ along the line', 'Geser q₂ sepanjang garis') }; }, move: (x, y, s, w, h) => { const o = view(w, h, s); return { r: (x - o.x) / o.px }; } },
      { handle: (s, r, w, h) => { const o = view(w, h, s); return s.third === '1' ? { x: o.x + s.x3 * o.px, y: o.y - s.y3 * o.px, label: L('Move q₃', 'Geser q₃') } : {}; }, move: (x, y, s, w, h) => { const o = view(w, h, s); return { x3: (x - o.x) / o.px, y3: (o.y - y) / o.px }; } },
    ],
    describe: (s, r) => [0, 1].map((i) => [T('Force on', 'Gaya pada') + ' ' + NAME[i] + ': ' + (r.size[i] < 0.0005 ? '0 N' : newton(r.size[i]) + ' ' + direction(r.net[i])), i ? gold : ink]),
    note: (s) => s.third === '1' ? L('Green arrows: the separate forces on q₂. Yellow arrows: the total force on q₁ and on q₂. All arrows share one scale. Drag q₂ or q₃.', 'Panah hijau: gaya-gaya terpisah pada q₂. Panah kuning: gaya total pada q₁ dan q₂. Semua panah memakai satu skala. Seret q₂ atau q₃.')
      : L('The charges are points in air and are held in place. The arrows grow more slowly than the forces, so compare the numbers. Drag q₂.', 'Muatannya berupa titik di udara dan ditahan di tempat. Panah tumbuh lebih lambat daripada gayanya, jadi bandingkan angkanya. Seret q₂.'),
    lab: {
      title: L('Measure the force between charges', 'Ukur gaya antarmuatan'),
      predict: L('Charge q₁ is five times as large as q₂. Which of the two feels the larger force? And what happens to the force at twice the distance?', 'Muatan q₁ lima kali lebih besar daripada q₂. Mana yang merasakan gaya lebih besar? Dan apa yang terjadi pada gaya jika jaraknya dua kali?'),
      procedure: [
        L('Two charges, q₁ = +5 μC and q₂ = +1 μC, 0.40 m. Read the force on each and record.', 'Dua muatan, q₁ = +5 μC dan q₂ = +1 μC, 0,40 m. Baca gaya pada masing-masing dan catat.'),
        L('Take q₂ = +5 μC. Record at 0.10, 0.20, 0.30, 0.40 and 0.80 m.', 'Gunakan q₂ = +5 μC. Catat pada 0,10; 0,20; 0,30; 0,40; dan 0,80 m.'),
        L('Stay at 0.30 m. Record for q₂ = +10 μC and for q₂ = −5 μC.', 'Tetap pada 0,30 m. Catat untuk q₂ = +10 μC dan q₂ = −5 μC.'),
        L('Now take the unknown charge at 0.30 m with q₁ = +5 μC. Find its sign and its size.', 'Sekarang gunakan muatan tak dikenal pada 0,30 m dengan q₁ = +5 μC. Temukan tanda dan besarnya.'),
        L('Three charges: q₂ = +5 μC at 0.30 m, and q₃ straight above q₂ at 0.30 m. Record with q₁ = +3 and q₃ = 0, with q₁ = 0 and q₃ = −4, and then with both.', 'Tiga muatan: q₂ = +5 μC pada 0,30 m, dan q₃ tepat di atas q₂ setinggi 0,30 m. Catat dengan q₁ = +3 dan q₃ = 0, dengan q₁ = 0 dan q₃ = −4, lalu dengan keduanya.'),
      ],
      columns: [
        column('q1', L('q₁ (μC)', 'q₁ (μC)'), 1), column('q2', L('q₂ (μC)', 'q₂ (μC)'), 1), column('q3', L('q₃ (μC)', 'q₃ (μC)'), 1), column('r', L('r (m)', 'r (m)'), 2),
        column('force', L('Force on q₂ (N)', 'Gaya pada q₂ (N)'), 3), { ...column('way', L('Direction', 'Arah')), format: String },
      ],
      graph: { x: 'r', y: 'force' },
      measure: (s, r) => ({ q1: s.q1, q2: s.second === 'hidden' ? '?' : s.q2, q3: s.third === '1' ? s.q3 : '–', r: s.r, force: r.size[1], way: direction(r.net[1]) }),
      conclude: L('How does the force depend on each charge and on the distance? Why is the total of 3 N and 4 N not always 7 N?', 'Bagaimana gaya bergantung pada masing-masing muatan dan pada jarak? Mengapa jumlah 3 N dan 4 N tidak selalu 7 N?'),
    },
  });
}
