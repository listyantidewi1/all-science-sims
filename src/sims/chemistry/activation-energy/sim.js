import { race, barrier, CATALYST, REFERENCE } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';

const UNITS = [[31557600, 'years', 'tahun'], [86400, 'days', 'hari'], [3600, 'h', 'jam'], [60, 'min', 'menit'], [1, 's', 's'], [0.001, 'ms', 'ms']];
const digits = (v) => v >= 100 ? 0 : v >= 10 ? 1 : 2;
const time = (v) => { if (v === 0) return '0 s'; const [size, en, id] = UNITS.find(([u]) => v >= 2 * u) ?? UNITS.at(-1); return fmt(v / size, digits(v / size)) + ' ' + T(en, id); };
const seconds = (v) => fmt(v, v >= 100 ? 0 : v >= 10 ? 1 : v >= 1 ? 2 : v >= 0.1 ? 3 : 5);

function draw({ ctx, w, h, line, arrow, label }, s, r) {
  const known = s.reaction === 'own', x0 = w * 0.05, x1 = w * 0.5, base = h * 0.62, scale = h * 0.0047, X = (v) => x0 + (x1 - x0) * v, end = s.heat;
  const hill = (Ea) => Array.from({ length: 101 }, (_, i) => { const v = i / 100, up = v < 0.2 ? 0 : v < 0.5 ? (1 - Math.cos((v - 0.2) / 0.3 * Math.PI)) / 2 * Ea : v < 0.8 ? end + (Ea - end) * (1 + Math.cos((v - 0.5) / 0.3 * Math.PI)) / 2 : end; return [X(v), base - up * scale]; });
  label(T('energy', 'energi'), x0, h * 0.06, faint, 'left', 14);
  if (known) {
    const Ea = barrier(s); if (s.catalyst === 'yes') line(hill(s.barrier), faint, 1.5, [4, 4]); line(hill(Ea), mint, 3);
    arrow(X(0.12), base, X(0.12), base - Ea * scale, gold, 2); line([[X(0.12), base - Ea * scale], [X(0.5), base - Ea * scale]], gold, 1, [3, 4]); label(Ea + ' kJ/mol', X(0.12) + 7, base - Ea * scale - 12, gold, 'left', 14);
    label(T('start', 'awal'), X(0.02), base + 14, ink, 'left', 14); label(T('product', 'produk'), X(1), base - end * scale + 14, ink, 'right', 14);
  } else { line([[X(0), base], [X(0.2), base]], mint, 3); label(T('start', 'awal'), X(0.02), base + 14, ink, 'left', 14); label('?', X(0.5), h * 0.36, gold, 'center', 46); }
  const flask = (x, left, name, half) => {
    const R = Math.min(w * 0.095, h * 0.13), cy = h * 0.4, neck = R * 0.35, a = Math.asin(0.35), mouth = cy - R * 1.9;
    ctx.save(); ctx.beginPath(); ctx.arc(x, cy, R, 0, 2 * Math.PI); ctx.clip(); ctx.fillStyle = `rgba(190,70,230,${(0.05 + 0.85 * left).toFixed(3)})`; ctx.fillRect(x - R, cy - R * 0.45, 2 * R, 2 * R); ctx.restore();
    ctx.strokeStyle = '#dbe6f2'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x - neck, mouth); ctx.arc(x, cy, R, -Math.PI / 2 - a, Math.PI * 1.5 + a - 2 * Math.PI, true); ctx.lineTo(x + neck, mouth); ctx.stroke();
    label(name, x, cy + R + 18, ink, 'center', 14); label(left <= 0.5 ? time(half) : '…', x, cy + R + 40, gold, 'center', 14);
  };
  flask(w * 0.64, r.leftReference, REFERENCE + ' °C', r.reference); flask(w * 0.87, r.left, s.temp + ' °C' + (s.catalyst === 'yes' ? ' + ' + T('cat.', 'kat.') : ''), r.half);
  label('⏱ ' + time(r.clock), w * 0.755, h * 0.09, blue, 'center', 16); label(T('time until half has reacted', 'waktu sampai separuh bereaksi'), w - 8, h * 0.78, faint, 'right', 13);
}

export function mount(root) {
  const own = { visible: (s) => s.reaction === 'own' }, reaction = (s) => s.reaction === 'x' ? 'X' : fmt(s.barrier, 0) + ' kJ/mol';
  return experiment(root, {
    id: 'activation-energy', model: race, draw,
    fields: [
      choice('reaction', L('Reaction', 'Reaksi'), { own: L('I choose the barrier', 'Aku memilih penghalangnya'), x: L('Unknown reaction X', 'Reaksi X yang belum dikenal') }),
      { ...range('barrier', L('Energy barrier Eₐ (kJ/mol)', 'Penghalang energi Eₐ (kJ/mol)'), 75, 100, 5, 85), ...own }, { ...range('heat', L('Energy of the product, ΔH (kJ/mol)', 'Energi produk, ΔH (kJ/mol)'), -60, 40, 10, -30), ...own },
      { ...range('temp', L('Temperature of your flask (°C)', 'Suhu labumu (°C)'), 5, 75, 5, 35), format: (v) => v + ' °C' }, choice('catalyst', L('Catalyst in your flask', 'Katalis di labumu'), { no: L('No', 'Tidak'), yes: L('Yes', 'Ya') }),
    ],
    timeline: { seconds: 5, initial: 0 },
    describe: (s, r) => r.done ? [[T('Half has reacted after:', 'Separuhnya bereaksi setelah:'), ink], [REFERENCE + ' °C: ' + time(r.reference), faint], [T('your flask: ', 'labumu: ') + time(r.half), gold]] : [[T('Both flasks start with the same violet solution', 'Kedua labu mulai dengan larutan ungu yang sama'), ink], [T('Which one fades first?', 'Mana yang memudar lebih dulu?'), rose]],
    note: (s) => s.reaction === 'x' ? L('The slope of ln(1/t) against 1000/T is −Eₐ ÷ R, with Eₐ in kJ/mol and R = 8.314 J/(mol·K).', 'Kemiringan ln(1/t) terhadap 1000/T adalah −Eₐ ÷ R, dengan Eₐ dalam kJ/mol dan R = 8,314 J/(mol·K).')
      : { en: `The left flask always stays at ${REFERENCE} °C without a catalyst. The catalyst in this sim lowers the barrier by ${CATALYST} kJ/mol. The reactions are made up, with times such as real ones have.`, id: `Labu kiri selalu ${REFERENCE} °C tanpa katalis. Katalis di sim ini menurunkan penghalang sebesar ${CATALYST} kJ/mol. Reaksinya rekaan, dengan waktu seperti pada reaksi sungguhan.` },
    lab: {
      title: L('How high is the barrier?', 'Seberapa tinggi penghalangnya?'),
      predict: L('A solution at 25 °C needs about ten minutes until half of it has faded. How long does it take at 35 °C? And at 45 °C?', 'Suatu larutan pada 25 °C memerlukan sekitar sepuluh menit sampai separuhnya memudar. Berapa lama pada 35 °C? Dan pada 45 °C?'),
      procedure: [
        L('Barrier 85 kJ/mol: play the film at 35, 45 and 55 °C and record. By which factor does the time change for every 10 degrees?', 'Penghalang 85 kJ/mol: putar film pada 35, 45, dan 55 °C dan catat. Dengan faktor berapa waktunya berubah setiap 10 derajat?'),
        L('Stay at 35 °C and change only the energy of the product. Record twice. What happens to the time?', 'Tetap pada 35 °C dan ubah hanya energi produknya. Catat dua kali. Apa yang terjadi pada waktunya?'),
        L('Still at 35 °C: add the catalyst. How many times faster is the reaction? Would 75 °C do as well without the catalyst?', 'Masih pada 35 °C: tambahkan katalis. Berapa kali lebih cepat reaksinya? Apakah 75 °C tanpa katalis bisa menyamainya?'),
        L('Reaction X without catalyst: record at 15, 35, 55 and 75 °C. The points in the graph lie on a line. Work out its slope and from it the barrier.', 'Reaksi X tanpa katalis: catat pada 15, 35, 55, dan 75 °C. Titik-titik di grafik terletak pada satu garis. Hitung kemiringannya dan dari situ penghalangnya.'),
      ],
      columns: [{ ...column('what', L('Reaction', 'Reaksi')), format: String }, { ...column('cat', L('Catalyst', 'Katalis')), format: String }, column('heat', 'ΔH (kJ/mol)', 0), column('T', 'T (K)', 0), { ...column('t', L('Time t for half (s)', 'Waktu t separuhnya (s)')), format: seconds }, column('inverse', '1000/T (1/K)', 3), column('log', 'ln(1/t)', 2)],
      graph: { x: 'inverse', y: 'log' },
      measure: (s, r) => !r.done ? null : { what: reaction(s), cat: s.catalyst === 'yes' ? T('yes', 'ya') : T('no', 'tidak'), heat: s.reaction === 'x' ? null : s.heat, T: r.T, t: r.half, inverse: 1000 / r.T, log: -Math.log(r.half) },
      conclude: L('What makes a reaction fast: a low barrier, a high temperature, or much heat given off? Use your numbers.', 'Apa yang membuat reaksi cepat: penghalang rendah, suhu tinggi, atau banyak kalor yang dilepas? Pakai angkamu.'),
    },
  });
}
