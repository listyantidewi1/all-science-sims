import { cell } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, ink, faint } from '../../../lib/experiment.js';

const METALS = { sodium: L('Sodium', 'Natrium'), cesium: L('Cesium', 'Sesium'), potassium: L('Potassium', 'Kalium'), zinc: L('Zinc', 'Seng'), copper: L('Copper', 'Tembaga'), gold: L('Gold', 'Emas') };
const light = (nm) => (nm < 380 ? ['#c084fc', L('ultraviolet, invisible', 'ultraungu, tidak terlihat')] : nm > 780 ? ['#b45454', L('infrared, invisible', 'inframerah, tidak terlihat')]
  : nm < 440 ? ['#a78bfa', L('violet', 'ungu')] : nm < 490 ? ['#60a5fa', L('blue', 'biru')] : nm < 570 ? ['#4ade80', L('green', 'hijau')] : nm < 590 ? ['#fde047', L('yellow', 'kuning')] : nm < 625 ? ['#fb923c', L('orange', 'jingga')] : ['#f87171', L('red', 'merah')]);
const nm = (f) => 2998 / f;
const spread = (i) => (i * 0.618034) % 1; // spreads the values 0…1 evenly over the particles

function draw({ ctx, w, h, line, dot, label, box }, s, r, t) {
  const left = w * 0.24, right = w * 0.84, top = h * 0.2, low = h * 0.72, gap = right - left - 14, [color] = light(nm(s.f));
  ctx.beginPath(); ctx.roundRect(w * 0.14, h * 0.13, w * 0.8, h * 0.66, 30); ctx.fillStyle = 'rgba(109,218,255,0.05)'; ctx.fill(); ctx.strokeStyle = faint; ctx.lineWidth = 2; ctx.stroke();
  box(left - 12, top, 12, low - top, gold, 3); box(right, top, 10, low - top, '#94a3b8', 3);
  label(T(METALS[s.metal].en, METALS[s.metal].id), left - 4, low + 16, gold, 'center', 15);
  const lamp = [w * 0.62, 16], hit = (i) => top + 14 + spread(i) * (low - top - 28);
  box(lamp[0] - 26, 2, 52, 22, color, 6);

  // Photons per second follow the intensity. Each one that is strong enough frees an electron in this picture.
  const rate = 9 * s.intensity, travel = 0.9, fly = 2.4, now = t * rate;
  for (let i = Math.ceil(now - travel * rate); i <= now; i++) {
    const k = (t - i / rate) / travel, y = hit(i), x = lamp[0] + (left - lamp[0]) * k, yy = lamp[1] + 10 + (y - lamp[1] - 10) * k;
    if (k >= 0 && k < 1) dot(x, yy, 4, color);
  }
  if (r.most > 0) for (let i = Math.ceil(now - (travel + fly * 3) * rate); i <= now - travel * rate; i++) {
    const age = t - i / rate - travel, energy = r.most * spread(i * 7 + 3), v = 0.55 * gap * Math.sqrt(energy), a = (0.55 * gap) ** 2 * s.V / (2 * gap);
    const x = v * age - (a * age * age) / 2; // energy falls by V eV over the whole gap
    if (x < 0 || (a && age > (2 * v) / a) || x > gap) continue;
    if (a && energy > s.V && age > (v - Math.sqrt(Math.max(0, v * v - 2 * a * gap))) / a) continue; // has arrived
    dot(left + 7 + x, hit(i), 5, blue);
  }
  // Outside the tube: the supply that pushes the electrons back, and the ammeter.
  const wire = h * 0.92;
  line([[left - 6, low], [left - 6, wire], [right + 5, wire], [right + 5, low]], faint, 2);
  box(w * 0.32, wire - 14, 74, 28, '#182e45'); label(fmt(s.V, 2) + ' V', w * 0.32 + 37, wire, ink, 'center', 15);
  box(w * 0.62 - 6, wire - 14, 86, 28, '#182e45'); label(fmt(r.current, 2) + ' µA', w * 0.62 + 37, wire, mint, 'center', 15);
}

export function mount(root) {
  return experiment(root, {
    id: 'photoelectric', model: cell, draw, live: true,
    fields: [
      { ...choice('metal', L('Metal', 'Logam'), METALS), paramKey: 'metal' },
      { ...range('f', L('Frequency (×10¹⁴ Hz)', 'Frekuensi (×10¹⁴ Hz)'), 1, 20, 0.1, 7), paramKey: 'frequency-1014-hz' },
      { ...range('intensity', L('Intensity', 'Intensitas'), 0.1, 3, 0.05, 0.5), paramKey: 'intensity', format: (v) => '× ' + v.toFixed(2) },
      range('V', L('Stopping voltage (V)', 'Tegangan penghenti (V)'), 0, 6.5, 0.05, 0, 'V'),
    ],
    describe: (s, r) => { const [, name] = light(nm(s.f)); return [
      [T('Light', 'Cahaya') + ': ' + fmt(s.f, 1) + ' × 10¹⁴ Hz · ' + fmt(nm(s.f), 0) + ' nm · ' + T(name.en, name.id)],
      [T('Current', 'Arus') + ': ' + fmt(r.current, 2) + ' µA · ' + (r.current ? T('electrons reach the right plate', 'elektron mencapai pelat kanan') : r.most ? T('all electrons turn back', 'semua elektron berbalik') : T('no electrons leave the metal', 'tidak ada elektron yang keluar dari logam')), mint],
    ]; },
    note: L('The stopping voltage pushes electrons back towards the metal. An electron needs 1 electronvolt (eV) of energy to get past 1 volt. In a real metal only a few photons in a thousand free an electron. Speeds are not to scale.',
      'Tegangan penghenti mendorong elektron kembali ke logam. Elektron memerlukan energi 1 elektronvolt (eV) untuk melewati 1 volt. Pada logam sungguhan hanya beberapa dari seribu foton yang melepaskan elektron. Kecepatan tidak berskala.'),
    lab: {
      title: L('How much energy do the electrons get?', 'Berapa energi yang diperoleh elektron?'),
      predict: L('Light frees electrons from sodium. You make the light six times as bright, with the same colour. Do more electrons come out? Do they come out with more energy?',
        'Cahaya melepaskan elektron dari natrium. Kamu membuat cahayanya enam kali lebih terang dengan warna yang sama. Apakah elektron yang keluar lebih banyak? Apakah energinya lebih besar?'),
      procedure: [
        L('Use sodium, 8.0 × 10¹⁴ Hz and intensity 0.50. Raise the voltage until the current is just 0. Record.', 'Gunakan natrium, 8,0 × 10¹⁴ Hz, dan intensitas 0,50. Naikkan tegangan sampai arus tepat 0. Catat.'),
        L('Change the intensity to 3.00. Record at 0 V, then again at the voltage that just stops the current.', 'Ubah intensitas menjadi 3,00. Catat pada 0 V, lalu pada tegangan yang tepat menghentikan arus.'),
        L('Find the voltage that just stops the current at 10, 12, 14 and 16 × 10¹⁴ Hz. Record each time.', 'Cari tegangan yang tepat menghentikan arus pada 10, 12, 14, dan 16 × 10¹⁴ Hz. Catat setiap kali.'),
        L('Set the voltage to 0. Lower the frequency until no electrons leave the metal. Does more light help?', 'Atur tegangan 0. Turunkan frekuensi sampai tidak ada elektron yang keluar. Apakah menambah cahaya membantu?'),
      ],
      columns: [
        { key: 'metal', label: L('Metal', 'Logam') }, column('f', L('Frequency (10¹⁴ Hz)', 'Frekuensi (10¹⁴ Hz)'), 1), column('intensity', L('Intensity', 'Intensitas')),
        column('V', L('Voltage (V)', 'Tegangan (V)')), column('current', L('Current (µA)', 'Arus (µA)')),
      ],
      graph: { x: 'f', y: 'V' },
      measure: (s, r) => ({ metal: T(METALS[s.metal].en, METALS[s.metal].id), f: s.f, intensity: s.intensity, V: s.V, current: r.current }),
      conclude: L('What does the brightness change, and what does the frequency change? Plot voltage against frequency for the rows with current 0: how much does the voltage rise for each 10¹⁴ Hz?',
        'Apa yang diubah oleh kecerahan, dan apa yang diubah oleh frekuensi? Plot tegangan terhadap frekuensi untuk baris dengan arus 0: berapa kenaikan tegangan untuk setiap 10¹⁴ Hz?'),
    },
  });
}
