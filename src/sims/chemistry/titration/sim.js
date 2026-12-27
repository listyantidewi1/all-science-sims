import { titrate, pH, FLASK } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, ink, faint, grid } from '../../../lib/experiment.js';

const ACID = { hcl: L('Hydrochloric acid, 0.100 mol/L', 'Asam klorida, 0,100 mol/L'), acetic: L('Acetic acid, 0.100 mol/L', 'Asam asetat, 0,100 mol/L'), vinegar: L('Vinegar, diluted 10 times', 'Cuka, diencerkan 10 kali'), x: L('Unknown weak acid X', 'Asam lemah X yang belum dikenal') };
const DYE = {
  phenolphthalein: { from: [205, 222, 240, 0.22], to: [236, 64, 154, 0.85], words: [L('colourless', 'tak berwarna'), L('turning pink', 'mulai merah muda'), L('deep pink', 'merah muda tua')] },
  bromothymol: { from: [240, 206, 40, 0.85], to: [44, 130, 235, 0.85], words: [L('yellow', 'kuning'), L('greenish', 'kehijauan'), L('blue', 'biru')] },
  orange: { from: [226, 60, 48, 0.85], to: [246, 190, 50, 0.85], words: [L('red', 'merah'), L('orange', 'jingga'), L('yellow', 'kuning')] },
};
const colour = (s, r) => { const d = DYE[s.tool]; return d ? `rgba(${d.from.map((v, i) => { const n = v + (d.to[i] - v) * r.shade; return i < 3 ? Math.round(n) : n.toFixed(2); }).join()})` : 'rgba(150,195,240,.3)'; };
const word = (s, r) => { const [a, b, c] = DYE[s.tool].words, q = r.shade <= 0 ? a : r.shade >= 1 ? c : b; return T(q.en, q.id); };
const frame = (w, h) => ({ g0: w * 0.44 + 8, g1: w - 14, y0: h * 0.1, y1: h * 0.84 });

function draw({ ctx, w, h, line, dot, box, label }, s, r) {
  const meter = s.tool === 'meter', x = meter ? w * 0.18 : w * 0.45, b0 = h * 0.07, b1 = h * 0.5, half = 9, Y = (v) => b0 + (b1 - b0) * v / 50;
  box(x - half, Y(s.added), 2 * half, b1 - Y(s.added), 'rgba(110,190,255,.55)', 0); line([[x - half, b0 - 6], [x - half, b1], [x - 2, b1 + 14], [x - 2, b1 + 30]], '#dbe6f2', 2); line([[x + half, b0 - 6], [x + half, b1], [x + 2, b1 + 14], [x + 2, b1 + 30]], '#dbe6f2', 2); line([[x - 13, b1 + 12], [x + 13, b1 + 12]], '#93a5ba', 5);
  for (let v = 0; v <= 50; v += 5) { line([[x + half - (v % 10 ? 5 : 9), Y(v)], [x + half, Y(v)]], ink, 1.2); if (v % 10 === 0) label(String(v), x + half + 6, Y(v), faint, 'left', 13); } label('NaOH', x - half - 6, h * 0.27, blue, 'right', 13);
  const f0 = b1 + 24, f1 = h * 0.9, W = Math.min(w * (meter ? 0.16 : 0.24), h * 0.24), neck = 14, full = f1 - (f1 - f0) * (0.28 + 0.4 * s.added / 50), at = (y) => neck + (W - neck) * Math.max(0, (y - f0 - 18) / (f1 - f0 - 18));
  ctx.fillStyle = colour(s, r); ctx.beginPath(); ctx.moveTo(x - at(full), full); ctx.lineTo(x - W, f1); ctx.lineTo(x + W, f1); ctx.lineTo(x + at(full), full); ctx.fill();
  line([[x - neck, f0], [x - neck, f0 + 18], [x - W, f1], [x + W, f1], [x + neck, f0 + 18], [x + neck, f0]], '#dbe6f2', 2.5); label(FLASK + ' mL ' + T('acid', 'asam'), x, h * 0.95, faint, 'center', 13);
  if (!meter) { box(w * 0.74, h * 0.5, w * 0.2, h * 0.16, colour(s, r), 8); ctx.strokeStyle = faint; ctx.lineWidth = 1.5; ctx.strokeRect(w * 0.74, h * 0.5, w * 0.2, h * 0.16); label(T('colour', 'warna'), w * 0.84, h * 0.45, faint, 'center', 14); return; }
  const { g0, g1, y0, y1 } = frame(w, h), X = (v) => g0 + (g1 - g0) * v / 50, P = (v) => y1 - (y1 - y0) * v / 14;
  for (let v = 0; v <= 14; v += 2) { line([[g0, P(v)], [g1, P(v)]], grid, 1); label(String(v), g0 - 6, P(v), faint, 'right', 13); }
  for (let v = 0; v <= 50; v += 10) { line([[X(v), y1], [X(v), y1 + 5]], faint, 1.5); label(String(v), X(v), y1 + 15, faint, 'center', 13); }
  label('pH', g0 - 6, y0 - 16, faint, 'right', 13); label(T('NaOH added (mL)', 'NaOH ditambahkan (mL)'), g1, y1 + 32, faint, 'right', 13);
  const n = Math.round(s.added * 10); if (n) line(Array.from({ length: n + 1 }, (_, i) => [X(i / 10), P(pH(s.acid, i / 10))]), mint, 2.5); dot(X(s.added), P(r.pH), 6, gold);
}

export function mount(root) {
  const name = (s) => T(ACID[s.acid].en, ACID[s.acid].id);
  return experiment(root, {
    id: 'titration', model: titrate, draw,
    fields: [
      choice('acid', L('Acid in the flask (25 mL)', 'Asam di labu (25 mL)'), ACID),
      { ...range('added', L('NaOH added (mL), 0.100 mol/L', 'NaOH ditambahkan (mL), 0,100 mol/L'), 0, 50, 0.1, 0), format: (v) => fmt(v, 1) + ' mL' },
      choice('tool', L('How you follow it', 'Cara mengikutinya'), { meter: L('pH meter', 'pH meter'), phenolphthalein: L('Phenolphthalein', 'Fenolftalein'), bromothymol: L('Bromothymol blue', 'Bromotimol biru'), orange: L('Methyl orange', 'Metil oranye') }),
    ],
    drag: { sideways: true, handle: (s, r, w, h) => { if (s.tool !== 'meter') return {}; const { g0, g1, y0, y1 } = frame(w, h); return { x: g0 + (g1 - g0) * s.added / 50, y: y1 - (y1 - y0) * r.pH / 14, label: T('NaOH added', 'NaOH ditambahkan') }; }, move: (x, y, s, w, h) => { const { g0, g1 } = frame(w, h); return { added: Math.max(0, Math.min(50, 50 * (x - g0) / (g1 - g0))) }; } },
    describe: (s, r) => [[name(s), ink], [T('Added: ', 'Ditambahkan: ') + fmt(s.added, 1) + ' mL', blue], s.tool === 'meter' ? ['pH ' + fmt(r.pH, 2), gold] : [T('Colour: ', 'Warna: ') + word(s, r), gold]],
    note: (s) => s.acid === 'x' ? L('Halfway to the equivalence point the pH is equal to the pKa. X is one of these: chloroacetic acid 2.87, formic acid 3.75, acetic acid 4.76, hypochlorous acid 7.5.', 'Di tengah jalan menuju titik ekuivalen, pH sama dengan pKa. X adalah salah satu dari ini: asam kloroasetat 2,87; asam format 3,75; asam asetat 4,76; asam hipoklorit 7,5.')
      : L('At the equivalence point exactly as many moles of NaOH have been added as there were moles of acid. Values are for 25 °C. Real NaOH burns skin and eyes: wear goggles.', 'Pada titik ekuivalen, mol NaOH yang ditambahkan tepat sama dengan mol asam semula. Nilainya untuk 25 °C. NaOH sungguhan melukai kulit dan mata: pakai kacamata pelindung.'),
    lab: {
      title: L('How much acid is in the flask?', 'Berapa banyak asam di dalam labu?'),
      predict: L('You add 0.100 mol/L NaOH to 25 mL of 0.100 mol/L hydrochloric acid, 1 mL at a time. Draw how the pH will change. Does it rise evenly?', 'Kamu menambahkan NaOH 0,100 mol/L ke 25 mL asam klorida 0,100 mol/L, 1 mL demi 1 mL. Gambarlah perubahan pH-nya. Apakah naiknya merata?'),
      procedure: [
        L('Hydrochloric acid with the pH meter: record at 0, 10, 20 and 24 mL, then every 0.2 mL up to 26 mL, then at 30 and 40 mL.', 'Asam klorida dengan pH meter: catat pada 0, 10, 20, dan 24 mL, lalu setiap 0,2 mL sampai 26 mL, lalu pada 30 dan 40 mL.'),
        L('Do the same with acetic acid. What is different before, at and after 25 mL?', 'Lakukan hal yang sama dengan asam asetat. Apa bedanya sebelum, pada, dan setelah 25 mL?'),
        L('Acetic acid: at which volume does each indicator begin to change, and when has it finished? Which one shows the equivalence point?', 'Asam asetat: pada volume berapa tiap indikator mulai berubah, dan kapan selesai? Mana yang menunjukkan titik ekuivalen?'),
        L('Vinegar, diluted 10 times: find the equivalence point. How many moles of acid were in 25 mL? How strong is the vinegar itself?', 'Cuka yang diencerkan 10 kali: cari titik ekuivalennya. Berapa mol asam di dalam 25 mL? Seberapa pekat cuka aslinya?'),
        L('Acid X: find the equivalence point, then read the pH at half that volume. Which acid is X?', 'Asam X: cari titik ekuivalennya, lalu baca pH pada separuh volume itu. Asam apakah X?'),
      ],
      columns: [{ ...column('what', L('Acid', 'Asam')), format: String }, column('v', L('NaOH added (mL)', 'NaOH ditambahkan (mL)'), 1), column('pH', 'pH', 2), { ...column('colour', L('Colour', 'Warna')), format: String }],
      graph: { x: 'v', y: 'pH' },
      measure: (s, r) => ({ what: name(s), v: s.added, pH: s.tool === 'meter' ? r.pH : null, colour: s.tool === 'meter' ? null : word(s, r) }),
      conclude: L('How do you recognise the equivalence point? Do a strong and a weak acid of the same concentration need the same amount of base, and why?', 'Bagaimana kamu mengenali titik ekuivalen? Apakah asam kuat dan asam lemah dengan konsentrasi sama memerlukan basa sama banyak, dan mengapa?'),
    },
  });
}
