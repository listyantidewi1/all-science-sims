import { capacitor } from './model.js';
import { experiment, L, T, fmt, range, choice, column, gold, mint, rose, ink, faint, grid } from '../../../lib/experiment.js';

const sig = (v) => fmt(v, v < 1e-9 ? 0 : Math.max(0, Math.min(6, 2 - Math.floor(Math.log10(v) + 1e-9))));
const unit = (seconds) => seconds < 2e-3 ? [1e6, 'μs'] : seconds < 2 ? [1e3, 'ms'] : [1, 's'];
const SHEET = { air: L('Air', 'Udara'), paper: L('Paper', 'Kertas'), glass: L('Glass', 'Kaca'), water: L('Pure water', 'Air murni'), unknown: L('Unknown sheet', 'Lembar tak dikenal') };
const TINT = { air: 'rgba(148,163,184,.07)', paper: 'rgba(250,214,120,.32)', glass: 'rgba(120,220,240,.28)', water: 'rgba(59,130,246,.4)', unknown: 'rgba(160,130,220,.4)' };

function plates(g, s, r, x, y, wide, high) {
  const { line, box, arrow } = g, half = wide * (0.16 + 0.34 * Math.sqrt(s.area / 1000)), open = high * (0.1 + 0.36 * (Math.log10(s.gap) + 1) / 2);
  const top = y - open, low = y + open;
  box(x - half, top, 2 * half, 2 * open, TINT[s.sheet], 0);
  if (!r.spark) {
    const lines = Math.min(16, Math.round(half / 60 * 9 * Math.sqrt((r.V / s.gap) / 400)));
    for (let i = 0; i < lines && open > 9; i++) { const u = x - half + 2 * half * (i + 0.5) / lines; arrow(u, top + 7, u, low - 7, 'rgba(255,212,121,.75)', 1.4); }
  } else line([[x - 4, top], [x + 7, y - open * 0.3], [x - 7, y + open * 0.2], [x + 4, low]], '#fff', 3.5);
  box(x - half, top - 9, 2 * half, 9, '#d8485c', 2); box(x - half, low, 2 * half, 9, '#3f86e0', 2);
  return { top: top - 5, low: low + 5 };
}
function meter({ dot, label }, x, y, letter, color) { dot(x, y, 15, '#12243a', color, 2); label(letter, x, y + 1, color, 'center', 15); }
function battery({ line, label }, x, y, volts) {
  line([[x - 13, y - 5], [x + 13, y - 5]], ink, 2.5); line([[x - 7, y + 5], [x + 7, y + 5]], ink, 4); label(volts + ' V', x + 19, y, ink, 'left', 15);
}

function draw(g, s, r) {
  const { w, h, line, dot, box, label } = g, left = 34, right = w - 34;
  if (s.rc !== '1') {
    const x = w / 2 + 14, y = h * 0.47, p = plates(g, s, r, x, y, w * 0.62, h * 0.78), on = s.battery === 'on', wire = on ? '#c98d4b' : '#47566b';
    line([[x, p.top - 5], [x, h * 0.05], [left, h * 0.05], [left, y - 5]], wire, 2.5); line([[x, p.low + 5], [x, h * 0.92], [left, h * 0.92], [left, y + 5]], wire, 2.5);
    if (on) battery(g, left, y, s.volts); else { box(left - 14, y - 24, 28, 48, '#10233a', 0); line([[left - 7, y - 24], [left + 9, y - 30]], faint, 2); line([[left - 7, y + 24], [left + 9, y + 30]], faint, 2); }
    line([[x, h * 0.05], [right, h * 0.05], [right, h * 0.92], [x, h * 0.92]], '#8ea8c6', 1.5); meter(g, right, y, 'V', mint);
    if (!on) label(T('battery taken off', 'baterai dilepas'), left - 10, h * 0.97, faint, 'left', 14);
    return;
  }
  // Charging and discharging through a resistor: the circuit above, the recorder below.
  const x = w * 0.66, y = h * 0.2, p = plates(g, s, r, x, y, w * 0.36, h * 0.2), topY = h * 0.05, lowY = h * 0.36, sw = [w * 0.24, topY];
  line([[x, p.top - 5], [x, topY], [w * 0.5, topY]], '#c98d4b', 2.5); line([[x, p.low + 5], [x, lowY], [left, lowY], [left, y + 5]], '#c98d4b', 2.5); line([[left, y - 5], [left, topY], [w * 0.16, topY]], '#c98d4b', 2.5);
  battery(g, left, y, s.volts); box(w * 0.36, topY - 7, w * 0.14, 14, gold, 3); label(s.resistor + ' MΩ', w * 0.43, topY + 20, gold, 'center', 14);
  line([[w * 0.36, topY], sw], '#c98d4b', 2.5); line([sw, r.charging ? [w * 0.16, topY] : [w * 0.24, topY + 24]], ink, 3); dot(...sw, 4, ink); line([[w * 0.24, topY + 24], [w * 0.24, lowY]], '#c98d4b', 2.5);
  label(r.charging ? T('charging', 'pengisian') : T('discharging', 'pengosongan'), w * 0.27, topY + 44, ink, 'left', 14);
  line([[x, topY], [w - 40, topY], [w - 40, lowY], [x, lowY]], '#8ea8c6', 1.5); meter(g, w - 40, y, 'V', mint);
  const l = 44, rr = w - 24, t0 = h * 0.49, b = h * 0.9, full = 2 * r.half, X = (t) => l + (rr - l) * t / full, most = Math.max(1, s.volts), Y = (v) => b - (b - t0) * v / most, [k, name] = unit(r.half);
  for (let i = 0; i <= 10; i++) { const u = X(full * i / 10); line([[u, t0], [u, b]], grid, 1); if (i % 2 === 0) label(fmt(full * k * i / 10, full * k < 10 ? 1 : 0), u, b + 14, faint, 'center', 13); }
  for (let i = 0; i <= 4; i++) { line([[l, Y(most * i / 4)], [rr, Y(most * i / 4)]], grid, 1); label(fmt(most * i / 4, most < 8 ? 1 : 0), l - 6, Y(most * i / 4), faint, 'right', 13); }
  label('V', l - 6, t0 - 15, faint, 'right', 13); label(T('time', 'waktu') + ' (' + name + ')', rr, t0 - 13, faint, 'right', 13);
  const pts = []; for (let i = 0; i <= 200; i++) { const t = r.t * i / 200; pts.push([X(t), Y(r.at(t))]); }
  line(pts, mint, 2.5); dot(X(r.t), Y(r.V), 5, mint);
}

export function mount(root) {
  const still = { visible: (s) => s.rc !== '1' };
  return experiment(root, {
    id: 'capacitor', model: capacitor, draw,
    fields: [
      choice('rc', L('Experiment', 'Percobaan'), { 0: L('Charge and voltage', 'Muatan dan tegangan'), 1: L('Charging through a resistor', 'Pengisian lewat resistor') }),
      { ...choice('battery', L('Battery', 'Baterai'), { on: L('Connected', 'Terhubung'), off: L('Taken off after charging', 'Dilepas setelah pengisian') }), ...still },
      range('volts', L('Battery voltage (V)', 'Tegangan baterai (V)'), 0, 400, 1, 100, 'V'),
      { ...range('area', L('Plate area (cm²)', 'Luas keping (cm²)'), 10, 1000, 10, 100, 'cm²'), paramKey: 'area-cm2' },
      { ...range('gap', L('Gap between the plates (mm)', 'Celah antarkeping (mm)'), 0.1, 10, 0.1, 1), paramKey: 'gap-mm', format: (v) => fmt(v, 1) + ' mm' },
      { ...choice('sheet', L('Between the plates', 'Di antara keping'), SHEET), paramKey: 'dielectric' },
      { ...range('resistor', L('Resistor (MΩ)', 'Resistor (MΩ)'), 1, 20, 1, 1, 'MΩ'), visible: (s) => s.rc === '1' },
    ],
    timeline: { seconds: 9, initial: 0, keep: ['volts', 'area', 'gap', 'sheet', 'resistor'], visible: (s) => s.rc === '1', label: L('Time', 'Waktu') },
    describe: (s, r) => {
      const now = [T('Voltmeter', 'Voltmeter') + ': ' + (r.spark ? '–' : fmt(r.V, 1) + ' V'), mint], q = [T('Charge on each plate', 'Muatan tiap keping') + ': ' + (r.spark ? '–' : sig(r.Q * 1e9) + ' nC'), gold];
      if (r.spark) return [[T('A spark jumps: the air conducts', 'Bunga api melompat: udara menghantarkan'), rose], now, q];
      if (s.rc !== '1') return [now, q];
      const [k, name] = unit(r.half); return [[T('Time', 'Waktu') + ': ' + sig(r.t * k) + ' ' + name, ink], now, q];
    },
    note: (s) => s.rc === '1' ? L('The switch changes over halfway through the film. The scale of the time axis follows the resistor and the plates, so read the numbers. The voltmeter takes no current.', 'Sakelar berpindah di tengah film. Skala sumbu waktu mengikuti resistor dan keping, jadi baca angkanya. Voltmeter tidak menarik arus.')
      : s.battery === 'off' ? L('The plates were charged with an area of 100 cm², a gap of 1.0 mm and air. Then the battery was taken off, and only then the plates were changed. The voltmeter takes no charge.', 'Keping diisi dengan luas 100 cm², celah 1,0 mm, dan udara. Lalu baterai dilepas, dan baru setelah itu keping diubah. Voltmeter tidak mengambil muatan.')
        : L('The sheet fills the whole gap. The gap is drawn much larger than it is. Relative permittivity: air 1.0, polythene 2.3, paper 3.7, glass 6.0, pure water 80.', 'Lembar mengisi seluruh celah. Celah digambar jauh lebih besar daripada aslinya. Permitivitas relatif: udara 1,0; polietilena 2,3; kertas 3,7; kaca 6,0; air murni 80.'),
    lab: {
      title: L('How much charge do the plates hold?', 'Berapa muatan yang ditampung keping?'),
      predict: L('The battery stays connected and you halve the gap. What happens to the charge? What if you had taken the battery off first?', 'Baterai tetap terhubung dan celahnya kamu jadikan setengah. Apa yang terjadi pada muatan? Bagaimana jika baterainya dilepas dahulu?'),
      procedure: [
        L('Connected, 100 cm², 1.0 mm, air. Record at 100, 200 and 300 V. Divide each charge by its voltage.', 'Terhubung, 100 cm², 1,0 mm, udara. Catat pada 100, 200, dan 300 V. Bagi tiap muatan dengan tegangannya.'),
        L('Go back to 100 V. Record for 200 cm², then for 100 cm² with gaps of 0.5 and 2.0 mm.', 'Kembali ke 100 V. Catat untuk 200 cm², lalu untuk 100 cm² dengan celah 0,5 dan 2,0 mm.'),
        L('Set 1.0 mm. Put in the unknown sheet and record. Compare with air and name the material.', 'Atur 1,0 mm. Masukkan lembar tak dikenal dan catat. Bandingkan dengan udara dan sebutkan bahannya.'),
        L('Take the battery off. Record with air at 1.0, 2.0 and 4.0 mm. What stays the same now?', 'Lepas baterainya. Catat dengan udara pada 1,0; 2,0; dan 4,0 mm. Apa yang sekarang tetap?'),
        L('Charging through a resistor, 100 V. Find the time at which the voltmeter shows 50 V, for 1 MΩ, for 2 MΩ, and for 1 MΩ with 200 cm².', 'Pengisian lewat resistor, 100 V. Cari waktu saat voltmeter menunjukkan 50 V, untuk 1 MΩ, untuk 2 MΩ, dan untuk 1 MΩ dengan 200 cm².'),
      ],
      columns: [
        { ...column('case', L('Experiment', 'Percobaan')), format: String }, column('area', L('Area (cm²)', 'Luas (cm²)'), 0), column('gap', L('Gap (mm)', 'Celah (mm)'), 1), { ...column('sheet', L('Between', 'Di antara')), format: String },
        column('V', L('Voltmeter (V)', 'Voltmeter (V)'), 1), column('Q', L('Charge (nC)', 'Muatan (nC)'), 2), column('time', L('Time (μs)', 'Waktu (μs)'), 1),
      ],
      graph: { x: 'V', y: 'Q' },
      measure: (s, r) => ({
        case: s.rc === '1' ? s.resistor + ' MΩ, ' + (r.charging ? T('charging', 'pengisian') : T('discharging', 'pengosongan')) : r.spark ? T('spark', 'bunga api') : s.battery === 'on' ? T('connected', 'terhubung') : T('battery off', 'baterai dilepas'),
        area: s.area, gap: s.gap, sheet: s.sheet === 'unknown' ? '?' : T(SHEET[s.sheet].en, SHEET[s.sheet].id).toLowerCase(), V: r.spark ? '–' : r.V, Q: r.spark ? '–' : r.Q * 1e9, time: s.rc === '1' ? r.t * 1e6 : '–',
      }),
      conclude: L('What decides how much charge the plates hold for each volt? What stays fixed with the battery connected, and what with the battery off? What decides how fast they charge?', 'Apa yang menentukan banyaknya muatan pada keping untuk setiap volt? Apa yang tetap saat baterai terhubung, dan apa saat baterai dilepas? Apa yang menentukan seberapa cepat pengisiannya?'),
    },
  });
}
