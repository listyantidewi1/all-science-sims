import { test, SOLUTIONS, STRENGTHS, VOLTS } from './model.js';
import { experiment, L, T, fmt, choice, column, blue, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';

const NAME = {
  nacl: L('Table salt, NaCl', 'Garam dapur, NaCl'), hcl: L('Hydrochloric acid, HCl', 'Asam klorida, HCl'), naoh: L('Sodium hydroxide, NaOH', 'Natrium hidroksida, NaOH'), acetic: L('Acetic acid, CH₃COOH', 'Asam asetat, CH₃COOH'), ammonia: L('Ammonia, NH₃', 'Amonia, NH₃'),
  sugar: L('Sugar, C₁₂H₂₂O₁₁', 'Gula, C₁₂H₂₂O₁₁'), ethanol: L('Alcohol, C₂H₅OH', 'Alkohol, C₂H₅OH'), pure: L('Pure water', 'Air murni'), tap: L('Drinking water from the tap', 'Air minum dari keran'), x: L('Acid X, label lost', 'Asam X, labelnya hilang'),
};
const UNITS = 80, water = (s) => s.solution === 'pure' || s.solution === 'tap';
const reading = (v) => fmt(v, v >= 100 ? 0 : v >= 10 ? 1 : v >= 0.1 ? 2 : 5);
const lamp = (r) => r.light === 0 ? T('dark', 'gelap') : r.light < 0.55 ? T('dim', 'redup') : T('bright', 'terang');

function draw({ ctx, w, h, line, dot, box, label }, s, r) {
  const l = w * 0.05, W = w * 0.56, t = h * 0.36, b = h * 0.86, a = l + W * 0.1, c = l + W * 0.9, bx = w * 0.82, top = h * 0.1;
  line([[a, h * 0.7], [a, top], [bx, top], [bx, h * 0.42]], '#c3cfdc', 2); line([[bx, h * 0.62], [bx, h * 0.92], [w * 0.66, h * 0.92], [w * 0.66, h * 0.24], [c, h * 0.24], [c, h * 0.7]], '#c3cfdc', 2);
  box(l, t + 14, W, b - t - 14, 'rgba(120,180,240,.2)', 0); line([[l, t], [l, b], [l + W, b], [l + W, t]], '#dbe6f2', 3);
  box(a - 4, h * 0.3, 8, h * 0.48, '#a9b6c5', 2); box(c - 4, h * 0.3, 8, h * 0.48, '#a9b6c5', 2); label('−', a - 14, h * 0.31, blue, 'center', 20); label('+', c + 14, h * 0.27, rose, 'center', 20);
  box(w * 0.36, top - 14, 52, 28, '#22344a', 5); label(VOLTS + ' V', w * 0.36 + 26, top, ink, 'center', 15);
  if (r.light > 0) { const g = ctx.createRadialGradient(bx, h * 0.25, 4, bx, h * 0.25, h * (0.07 + 0.16 * r.light)); g.addColorStop(0, `rgba(255,225,90,${(0.35 + 0.6 * r.light).toFixed(2)})`); g.addColorStop(1, 'rgba(255,225,90,0)'); ctx.fillStyle = g; ctx.fillRect(bx - h * 0.24, 0, h * 0.48, h * 0.5); }
  dot(bx, h * 0.25, 12, r.light > 0 ? `rgba(255,232,120,${(0.4 + 0.6 * r.light).toFixed(2)})` : '#22344a', '#dbe6f2', 2);
  box(bx - 46, h * 0.42, 92, h * 0.2, '#062617', 8); label(reading(r.mA), bx, h * 0.49, mint, 'center', 17); label('mA', bx, h * 0.57, mint, 'center', 14);
  if (s.view !== 'inside') return;
  const X = (i) => a + 14 + (c - a - 28) * ((i * 0.754878 + 0.3) % 1), Y = (i) => t + 26 + (b - t - 40) * ((i * 0.56984 + 0.1) % 1);
  if (s.solution === 'x') { label('?', (a + c) / 2, (t + b) / 2 + 8, gold, 'center', 54); return; }
  const ion = (x, y, sign) => { dot(x, y, 6, sign === '+' ? rose : mint); label(sign, x, y, '#0b1a2c', 'center', 13); };
  if (water(s)) { for (let i = 0; i < (s.solution === 'tap' ? 5 : 0); i++) { ion(X(3 * i), Y(3 * i), '+'); ion(X(3 * i + 1), Y(3 * i + 1), '−'); } return; }
  const split = Math.round(r.split * UNITS); let place = 0;
  for (let i = 0; i < UNITS; i++) if (i < split) { ion(X(place), Y(place), '+'); place++; ion(X(place), Y(place), '−'); place++; } else { dot(X(place), Y(place), 5, gold); place++; }
}

export function mount(root) {
  const name = (s) => T(NAME[s.solution].en, NAME[s.solution].id);
  return experiment(root, {
    id: 'electrolyte-conductivity', model: test, draw,
    fields: [
      choice('solution', L('In the beaker', 'Di dalam gelas'), NAME),
      { key: 'c', label: L('Concentration', 'Konsentrasi'), value: '0.1', options: STRENGTHS.map((value) => ({ value, label: L(value + ' mol/L', value.replace('.', ',') + ' mol/L') })), visible: (s) => !water(s) },
      choice('view', L('Picture', 'Gambar'), { meter: L('Only the test', 'Alat ujinya saja'), inside: L('Show the dissolved particles', 'Tampilkan partikel terlarut') }),
    ],
    describe: (s, r) => [[name(s) + (water(s) ? '' : ', ' + fmt(Number(s.c), 3) + ' mol/L'), ink], [T('Current: ', 'Arus: ') + reading(r.mA) + ' mA', mint], [T('Lamp: ', 'Lampu: ') + lamp(r), gold]],
    note: (s) => s.view !== 'inside' ? L('Two plates of 1 cm² stand 1 cm apart. The tester uses 3 V alternating voltage, so nothing is deposited on the plates. The lamp is an LED and lights from about 0.1 mA. 25 °C.', 'Dua pelat 1 cm² berjarak 1 cm. Alat uji memakai tegangan bolak-balik 3 V, jadi tidak ada endapan di pelat. Lampunya LED dan menyala mulai sekitar 0,1 mA. 25 °C.')
      : s.solution === 'x' ? L('You cannot see inside X. Compare its currents with those of hydrochloric acid.', 'Kamu tidak bisa melihat isi X. Bandingkan arusnya dengan arus asam klorida.')
      : s.solution === 'pure' ? L('Only water molecules. About one in 550 million is split into ions at any moment.', 'Hanya molekul air. Pada suatu saat, sekitar satu dari 550 juta terurai menjadi ion.')
      : s.solution === 'tap' ? L('Tap water contains small amounts of dissolved minerals, such as Ca²⁺ and HCO₃⁻.', 'Air keran mengandung sedikit mineral terlarut, misalnya Ca²⁺ dan HCO₃⁻.')
      : { en: `The picture always shows ${UNITS} dissolved units, whatever the concentration. Yellow: whole ${SOLUTIONS[s.solution].whole} molecules.${SOLUTIONS[s.solution].ions ? ` Red: ${SOLUTIONS[s.solution].ions[0]}, green: ${SOLUTIONS[s.solution].ions[1]}.` : ''} Water is not drawn.`, id: `Gambar selalu menunjukkan ${UNITS} satuan terlarut, berapa pun konsentrasinya. Kuning: molekul ${SOLUTIONS[s.solution].whole} utuh.${SOLUTIONS[s.solution].ions ? ` Merah: ${SOLUTIONS[s.solution].ions[0]}, hijau: ${SOLUTIONS[s.solution].ions[1]}.` : ''} Air tidak digambar.` },
    lab: {
      title: L('Which solutions carry a current?', 'Larutan mana yang menghantarkan arus?'),
      predict: L('Salt, sugar, alcohol, vinegar acid and hydrochloric acid all dissolve in water. With which of them will the lamp light, and with which most brightly?', 'Garam, gula, alkohol, asam cuka, dan asam klorida semuanya larut dalam air. Dengan yang mana lampunya menyala, dan dengan yang mana paling terang?'),
      procedure: [
        L('Pure water and tap water first. Then test all the named solutions at 0.100 mol/L. Sort them into three groups.', 'Air murni dan air keran dulu. Lalu uji semua larutan yang diberi nama pada 0,100 mol/L. Kelompokkan menjadi tiga.'),
        L('Now show the dissolved particles. What do the solutions in each group have in common?', 'Sekarang tampilkan partikel terlarutnya. Apa persamaan larutan dalam setiap kelompok?'),
        L('Table salt at 0.001, 0.010, 0.100 and 1.000 mol/L. How does the current change with every step of ten?', 'Garam dapur pada 0,001; 0,010; 0,100; dan 1,000 mol/L. Bagaimana arus berubah pada setiap langkah sepuluh kali?'),
        L('The same with acetic acid. How does its current change? Look at the share of split molecules.', 'Lakukan hal yang sama dengan asam asetat. Bagaimana arusnya berubah? Lihat bagian molekul yang terurai.'),
        L('Acid X: measure at 0.010 mol/L and compare with hydrochloric acid at 0.010 mol/L. Is X strong or weak, and roughly what share of its molecules is split?', 'Asam X: ukur pada 0,010 mol/L dan bandingkan dengan asam klorida 0,010 mol/L. Apakah X kuat atau lemah, dan kira-kira berapa bagian molekulnya yang terurai?'),
      ],
      columns: [{ ...column('what', L('In the beaker', 'Di gelas')), format: String }, column('c', L('Concentration (mol/L)', 'Konsentrasi (mol/L)'), 3), { ...column('mA', L('Current (mA)', 'Arus (mA)')), format: reading }, { ...column('lamp', L('Lamp', 'Lampu')), format: String }],
      graph: { x: 'c', y: 'mA' },
      measure: (s, r) => ({ what: name(s), c: water(s) ? null : Number(s.c), mA: r.mA, lamp: lamp(r) }),
      conclude: L('What must be in a liquid for it to carry a current? What is the difference between a weak acid and a dilute acid?', 'Apa yang harus ada dalam cairan agar bisa menghantarkan arus? Apa bedanya asam lemah dan asam encer?'),
    },
  });
}
