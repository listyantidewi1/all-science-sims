import { shine, amount, SAMPLES } from './model.js';
import { experiment, L, T, fmt, range, choice, column, gold, ink, faint, grid } from '../../../lib/experiment.js';

const NAMES = { kmno4: L('potassium permanganate', 'kalium permanganat'), cuso4: L('copper(II) sulfate', 'tembaga(II) sulfat'), yellow: L('yellow food dye (E102)', 'pewarna kuning (E102)'), blue: L('blue food dye (E133)', 'pewarna biru (E133)'), x: L('sports drink with E133', 'minuman olahraga dengan E133') };
const UNIT = { kmno4: 'mmol/L', cuso4: 'mmol/L', yellow: 'µmol/L', blue: 'µmol/L', x: 'µmol/L' };
const say = (v) => T(v.en, v.id), percent = (v) => fmt(v * 100, 1) + ' %';
const RAINBOW = [[380, 110, 0, 190], [440, 50, 60, 255], [490, 0, 220, 240], [510, 0, 230, 90], [580, 250, 240, 0], [645, 255, 60, 30], [700, 200, 20, 20], [900, 90, 20, 30]];
const shade = (wave, alpha = 1) => { const i = Math.max(1, RAINBOW.findIndex(([at]) => at >= wave)), [a, ...from] = RAINBOW[i - 1], [b, ...to] = RAINBOW[i], f = (wave - a) / (b - a); return `rgba(${from.map((v, k) => Math.round(v + (to[k] - v) * f)).join(',')},${alpha})`; };

function draw({ w, h, line, dot, box, label, ctx }, s, r) {
  const y = h * 0.25, path = 14 + Number(s.path) * Math.min(26, w * 0.055), x = w * 0.46 - path / 2, tall = h * 0.27, strength = Math.min(1, r.ideal * 0.4 / Math.max(0.05, Number(s.path)) + 0.12), beam = 12;
  box(6, y - 20, w * 0.17, 40, '#27405c'); label(T('lamp', 'lampu'), 6 + w * 0.085, y, ink, 'center', 13);
  const steps = 24, from = 6 + w * 0.17, end = w * 0.76; ctx.fillStyle = shade(s.wave, 0.9); ctx.fillRect(from, y - beam / 2, x - from, beam);
  for (let i = 0; i < steps; i++) { ctx.fillStyle = shade(s.wave, 0.06 + 0.84 * 10 ** (-r.ideal * i / steps)); ctx.fillRect(x + path * i / steps, y - beam / 2, path / steps + 0.5, beam); }
  ctx.fillStyle = shade(s.wave, 0.03 + 0.87 * r.share); ctx.fillRect(x + path, y - beam / 2, end - x - path, beam);
  const top = amount(s) / (SAMPLES[s.sample].fixed ? 20 : { kmno4: 1, cuso4: 200, yellow: 100, blue: 20 }[s.sample]); ctx.fillStyle = `rgba(${r.color.join(',')},${0.08 + 0.6 * Math.sqrt(top) * Math.min(1, strength + 0.4)})`; ctx.fillRect(x, y - tall / 2 + 10, path, tall - 10);
  line([[x, y - tall / 2], [x, y + tall / 2], [x + path, y + tall / 2], [x + path, y - tall / 2]], ink, 2.5); label(fmt(Number(s.path), s.path === '0.5' ? 1 : 0) + ' cm', x + path / 2, y + tall / 2 + 13, faint, 'center', 13);
  box(end, y - 24, w * 0.22, 48, '#0a1420'); label(percent(r.share), end + w * 0.11, y, gold, 'center', w < 420 ? 15 : 19); label(T('light through', 'cahaya lolos'), end + w * 0.11, y + 37, faint, 'center', 12);
  // The scan has no numbers: it shows only where the solution takes away most light.
  const t = h * 0.56, b = h * 0.9, X = (wave) => 14 + (w - 28) * (wave - 380) / 520, waves = Array.from({ length: 105 }, (_, i) => 380 + 5 * i), scans = waves.map(r.scan), high = Math.max(...scans, 0.05);
  for (const wave of waves) { ctx.fillStyle = shade(wave, 0.85); ctx.fillRect(X(wave), b, (w - 28) / 104 + 0.5, 6); }
  line([[14, b], [w - 14, b]], grid, 1); line(waves.map((wave, i) => [X(wave), b - (b - t) * scans[i] / high]), ink, 2.5); line([[X(s.wave), t], [X(s.wave), b]], gold, 1.5, [4, 4]); dot(X(s.wave), b - (b - t) * r.A / high, 5, gold);
  for (const wave of [400, 500, 600, 700, 800]) label(String(wave), X(wave), b + 17, faint, 'center', 12); label(T('absorbed', 'diserap'), 14, t - 9, faint, 'left', 12); label('nm', w - 14, t - 9, faint, 'right', 12);
}

export function mount(root) {
  const strength = (id, max, step, value) => ({ ...range(id, L(`Concentration (${UNIT[id]})`, `Konsentrasi (${UNIT[id]})`), 0, max, step, value), format: (v) => fmt(v, step < 1 ? id === 'blue' ? 1 : 2 : 0), visible: (s) => s.sample === id });
  return experiment(root, {
    id: 'beer-lambert', model: shine, draw,
    fields: [
      choice('sample', L('Solution', 'Larutan'), NAMES), strength('kmno4', 1, 0.02, 0.2), strength('cuso4', 200, 5, 50), strength('yellow', 100, 2, 20), strength('blue', 20, 0.4, 4),
      { key: 'path', label: L('Path through the solution', 'Lintasan melalui larutan'), value: '1', options: ['0.5', '1', '2', '4'].map((v) => ({ value: v, label: L(v + ' cm', v.replace('.', ',') + ' cm') })) },
      { ...range('wave', L('Wavelength (nm)', 'Panjang gelombang (nm)'), 380, 900, 5, 600), format: String },
    ],
    describe: (s, r) => [[T('Light through: ', 'Cahaya lolos: ') + percent(r.share), gold], [T('Absorbance: ', 'Absorbansi: ') + fmt(r.A, 3), ink]],
    note: L('Pure water in the same cuvette gives 100 %. Absorbance is −log₁₀ of the share that gets through. The white curve shows where the solution takes away most light; above 700 nm the light is invisible.', 'Air murni dalam kuvet yang sama memberi 100 %. Absorbansi adalah −log₁₀ dari bagian cahaya yang lolos. Kurva putih menunjukkan di mana larutan paling banyak mengambil cahaya; di atas 700 nm cahayanya tak terlihat.'),
    lab: {
      title: L('Measuring concentration with light', 'Mengukur konsentrasi dengan cahaya'),
      predict: L('1 cm of a solution lets 40% of the light through. How much gets through 2 cm?', '1 cm larutan meloloskan 40% cahaya. Berapa yang lolos melalui 2 cm?'),
      procedure: [
        L('Permanganate, 0.2 mmol/L, 1 cm: move the wavelength until the least light gets through. Which colour is taken away, and which colour do you see?', 'Permanganat, 0,2 mmol/L, 1 cm: geser panjang gelombang sampai cahaya yang lolos paling sedikit. Warna apa yang diambil, dan warna apa yang kamu lihat?'),
        L('Stay at this wavelength. Record 0.1, 0.2, 0.3 and 0.4 mmol/L. Which grows evenly: the light lost or the absorbance?', 'Tetap pada panjang gelombang ini. Catat 0,1; 0,2; 0,3; dan 0,4 mmol/L. Mana yang bertambah merata: cahaya yang hilang atau absorbansinya?'),
        L('Keep 0.1 mmol/L and record 0.5, 1, 2 and 4 cm. What do concentration and path have in common?', 'Pertahankan 0,1 mmol/L dan catat 0,5; 1; 2; dan 4 cm. Apa persamaan konsentrasi dan lintasan?'),
        L('Now 1 mmol/L with 4 cm. Is the absorbance ten times that of 0.1 mmol/L with 4 cm? Think of a little light that goes past the solution.', 'Sekarang 1 mmol/L dengan 4 cm. Apakah absorbansinya sepuluh kali absorbansi 0,1 mmol/L dengan 4 cm? Pikirkan sedikit cahaya yang tidak melewati larutan.'),
        L('How much E133 is in the sports drink? Measure at the best wavelength and compare with known solutions of the blue dye. 1 µmol of E133 is 0.79 mg.', 'Berapa banyak E133 dalam minuman olahraga? Ukur pada panjang gelombang terbaik dan bandingkan dengan larutan pewarna biru yang diketahui. 1 µmol E133 adalah 0,79 mg.'),
      ],
      columns: [{ ...column('name', L('Solution', 'Larutan')), format: String }, { ...column('c', L('Concentration', 'Konsentrasi')), format: (v) => typeof v === 'number' ? fmt(v, v < 10 && v % 1 ? 2 : 0) : v }, { ...column('unit', L('Unit', 'Satuan')), format: String }, { ...column('path', L('Path (cm)', 'Lintasan (cm)')), format: (v) => fmt(v, v % 1 ? 1 : 0) }, { ...column('wave', L('Wavelength (nm)', 'Panjang gelombang (nm)')), format: String }, { ...column('light', L('Light through (%)', 'Cahaya lolos (%)')), format: (v) => fmt(v, 1) }, { ...column('A', L('Absorbance', 'Absorbansi')), format: (v) => fmt(v, 3) }],
      graph: { x: 'c', y: 'A' },
      measure: (s, r) => ({ name: say(NAMES[s.sample]), c: s.sample === 'x' ? '?' : amount(s), unit: UNIT[s.sample], path: Number(s.path), wave: s.wave, light: r.share * 100, A: r.A }),
      conclude: L('Why does a photometer show absorbance and not simply the light that is lost? Why should you not trust a very high absorbance?', 'Mengapa fotometer menampilkan absorbansi dan bukan sekadar cahaya yang hilang? Mengapa absorbansi yang sangat tinggi tidak bisa dipercaya?'),
    },
  });
}
