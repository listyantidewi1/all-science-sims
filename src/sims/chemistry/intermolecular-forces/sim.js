import { heat } from './model.js';
import { experiment, L, T, fmt, choice, column, blue, gold, mint, rose, ink, faint, grid } from '../../../lib/experiment.js';

const FORMULA = { ch4: 'CH₄', h2o: 'H₂O', c2h6: 'C₂H₆', c3h8: 'C₃H₈', h2s: 'H₂S', hcl: 'HCl', hbr: 'HBr', hi: 'HI', nh3: 'NH₃', methanol: 'CH₃OH', x: 'X', y: 'Y' };
const NAMES = {
  ch4: L('methane, CH₄', 'metana, CH₄'), h2o: L('water, H₂O', 'air, H₂O'), c2h6: L('ethane, C₂H₆', 'etana, C₂H₆'), c3h8: L('propane, C₃H₈', 'propana, C₃H₈'), h2s: L('hydrogen sulfide, H₂S', 'hidrogen sulfida, H₂S'), hcl: L('hydrogen chloride, HCl', 'hidrogen klorida, HCl'), hbr: L('hydrogen bromide, HBr', 'hidrogen bromida, HBr'), hi: L('hydrogen iodide, HI', 'hidrogen iodida, HI'),
  nh3: L('ammonia, NH₃', 'amonia, NH₃'), methanol: L('methanol, CH₃OH', 'metanol, CH₃OH'), x: L('X, formula C₂H₆O', 'X, rumus C₂H₆O'), y: L('Y, formula C₂H₆O', 'Y, rumus C₂H₆O'),
};
const N = 48, part = (v) => v - Math.floor(v);

function flask({ line, dot, label }, r, x, y, w, h) {
  const gas = Math.round(r.gas * N), cols = 16, cell = w / cols;
  for (let i = 0; i < N; i++) {
    if (i >= N - gas) dot(x + 8 + part(i * 0.754878 + r.heat * 0.13) * (w - 16), y + 8 + part(i * 0.56984 + r.heat * 0.09) * (h - 16), Math.min(5, cell * 0.3), mint);
    else { const row = Math.floor(i / cols), odd = row % 2 * 0.4; dot(x + (i % cols + 0.3 + odd) * cell, y + h - (row + 0.55) * cell * 0.9, cell * 0.42, blue); }
  }
  line([[x, y], [x, y + h], [x + w, y + h], [x + w, y]], ink, 2.5); label('1 mol', x + w - 6, y - 9, faint, 'right', 13);
  for (const k of [0.3, 0.5, 0.7]) line([[x + w * k - 6, y + h + 12], [x + w * k, y + h + 4], [x + w * k + 6, y + h + 12]], rose, 3);
}
function curve({ line, dot, label }, r, x, y, w, h) {
  const X = (q) => x + w * q / 65, Y = (t) => y + h * (160 - t) / 360;
  for (const t of [-150, -100, -50, 0, 50, 100]) { line([[x, Y(t)], [x + w, Y(t)]], grid, 1); label(fmt(t, 0).replace('-', '−'), x - 5, Y(t), faint, 'right', 12); }
  for (const q of [0, 10, 20, 30, 40, 50, 60]) { line([[X(q), y], [X(q), y + h]], grid, 1); if (q % 20 === 0) label(String(q), X(q), y + h + 11, faint, 'center', 12); }
  label(T('°C', '°C'), x + 4, y - 9, faint, 'left', 13); label(T('heat taken up (kJ)', 'kalor yang diserap (kJ)'), x + w, y - 9, faint, 'right', 13);
  line([0, r.start, r.end, r.heat].filter((q) => q <= r.heat).map((q) => [X(q), Y(r.at(q))]), gold, 3); dot(X(r.heat), Y(r.temp), 5, gold);
}

export function mount(root) {
  return experiment(root, {
    id: 'intermolecular-forces', model: heat,
    draw(g, s, r) { const { w, h } = g; if (w < 480) { curve(g, r, 40, h * 0.07, w - 52, h * 0.46); flask(g, r, w * 0.12, h * 0.68, w * 0.76, h * 0.26); } else { flask(g, r, 14, h * 0.2, w * 0.34, h * 0.7); curve(g, r, w * 0.36 + 52, h * 0.09, w * 0.64 - 70, h * 0.82); } },
    fields: [choice('liquid', L('Liquid', 'Zat cair'), NAMES)],
    timeline: { seconds: 9, initial: 0, label: L('Heating', 'Pemanasan') },
    describe: (s, r) => [
      [FORMULA[s.liquid] + ': ' + fmt(r.M, 1) + ' g/mol, ' + T('dipole', 'dipol') + ' ' + fmt(r.mu) + ' D', ink],
      [fmt(r.heat, 1) + ' kJ, ' + fmt(r.temp, 1).replace('-', '−') + ' °C' + (r.boiling ? T(', it boils', ', mendidih') : ''), gold],
    ],
    note: L('One mole of a liquid is heated, starting just above its melting point. Blue: molecules in the liquid. Green: molecules in the gas. Pressure 1 atm. The dipole moment tells how polar a molecule is.', 'Satu mol zat cair dipanaskan, mulai tepat di atas titik lelehnya. Biru: molekul dalam cairan. Hijau: molekul dalam gas. Tekanan 1 atm. Momen dipol menyatakan seberapa polar suatu molekul.'),
    lab: {
      title: L('How firmly do molecules hold on to each other?', 'Seberapa kuat molekul saling berpegangan?'),
      predict: L('Methane (16 g/mol) and water (18 g/mol) are almost equally heavy. How far apart do you think their boiling points are?', 'Metana (16 g/mol) dan air (18 g/mol) hampir sama berat. Menurutmu, seberapa jauh selisih titik didihnya?'),
      procedure: [
        L('Heat methane and then water. Record each where the boiling begins and again where it ends. How much heat does each need just for boiling?', 'Panaskan metana, lalu air. Catat masing-masing saat mulai mendidih dan sekali lagi saat selesai. Berapa kalor yang diperlukan hanya untuk mendidih?'),
        L('Methane, ethane, propane: not one of them is really polar. What happens to the boiling point as the molecules grow?', 'Metana, etana, propana: tidak satu pun benar-benar polar. Apa yang terjadi pada titik didih ketika molekulnya makin besar?'),
        L('HCl, HBr, HI: the dipole gets smaller. Does the boiling point fall too?', 'HCl, HBr, HI: dipolnya makin kecil. Apakah titik didihnya juga turun?'),
        L('Find the liquids that boil much hotter than others of similar mass. Which atoms is hydrogen bound to in them?', 'Cari zat yang mendidih jauh lebih panas daripada zat lain yang massanya mirip. Pada atom apa hidrogen terikat di dalamnya?'),
        L('X and Y have the same formula, C₂H₆O. One is CH₃–CH₂–OH, the other CH₃–O–CH₃. Which is which?', 'X dan Y memiliki rumus yang sama, C₂H₆O. Yang satu CH₃–CH₂–OH, yang lain CH₃–O–CH₃. Mana yang mana?'),
      ],
      columns: [{ ...column('name', L('Liquid', 'Zat cair')), format: String }, { ...column('M', L('Molar mass (g/mol)', 'Massa molar (g/mol)')), format: (v) => fmt(v, 1) }, { ...column('mu', L('Dipole (D)', 'Dipol (D)')), format: (v) => fmt(v) }, { ...column('temp', L('Boils at (°C)', 'Mendidih pada (°C)')), format: (v) => fmt(v, 1) }, { ...column('heat', L('Heat so far (kJ)', 'Kalor sejauh ini (kJ)')), format: (v) => fmt(v, 1) }],
      graph: { x: 'M', y: 'temp' },
      measure: (s, r) => !r.boiling ? null : { name: FORMULA[s.liquid], M: r.M, mu: r.mu, temp: r.temp, heat: r.heat },
      conclude: L('Which three things decide how firmly molecules hold on to each other? Why is the heat for boiling water so much smaller than the 926 kJ that break its O–H bonds?', 'Tiga hal apa yang menentukan seberapa kuat molekul saling berpegangan? Mengapa kalor untuk mendidihkan air jauh lebih kecil daripada 926 kJ yang memutus ikatan O–H-nya?'),
    },
  });
}
