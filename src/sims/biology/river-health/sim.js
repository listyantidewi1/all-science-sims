import { flow, sample, inputs, LENGTH, VILLAGE, FARM, FACTORY } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';

const ANIMALS = { stonefly: L('stonefly larvae', 'larva lalat batu'), shrimp: L('freshwater shrimps', 'udang air tawar'), bloodworm: L('bloodworms', 'cacing darah'), sludge: L('sludge worms', 'cacing lumpur') };
const say = (v) => T(v.en, v.id), clamp = (v) => Math.max(0, Math.min(1, v));

function drawFish(ctx, x, y, s, dir, alpha) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.scale(dir, 1);
  ctx.fillStyle = '#fb923c';
  ctx.beginPath(); ctx.ellipse(0, 0, s, s * 0.45, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-s * 0.8, 0); ctx.lineTo(-s * 1.5, -s * 0.5); ctx.lineTo(-s * 1.5, s * 0.5); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(s * 0.5, -s * 0.1, s * 0.1, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
function drawInsect(ctx, id, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.lineCap = 'round';
  if (id === 'stonefly') {
    ctx.fillStyle = '#65a30d'; ctx.beginPath(); ctx.ellipse(0, 0, s * 0.9, s * 0.3, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#65a30d'; ctx.lineWidth = s * 0.08;
    ctx.beginPath(); ctx.moveTo(-s * 0.9, 0); ctx.lineTo(-s * 1.6, -s * 0.4); ctx.moveTo(-s * 0.9, 0); ctx.lineTo(-s * 1.6, s * 0.4);
    ctx.moveTo(s * 0.9, 0); ctx.lineTo(s * 1.5, -s * 0.4); ctx.moveTo(s * 0.9, 0); ctx.lineTo(s * 1.5, s * 0.4);
    for (let i = -1; i <= 1; i++) { ctx.moveTo(i * s * 0.35, -s * 0.2); ctx.lineTo(i * s * 0.35 - s * 0.2, -s * 0.7); ctx.moveTo(i * s * 0.35, s * 0.2); ctx.lineTo(i * s * 0.35 - s * 0.2, s * 0.7); }
    ctx.stroke();
  } else if (id === 'shrimp') {
    ctx.strokeStyle = '#fdba74'; ctx.lineWidth = s * 0.35;
    ctx.beginPath(); ctx.arc(0, s * 0.2, s * 0.8, Math.PI * 1.1, Math.PI * 1.95); ctx.stroke();
    ctx.lineWidth = s * 0.07;
    ctx.beginPath(); for (let i = 0; i < 5; i++) { const a = Math.PI * (1.2 + i * 0.17); const px = Math.cos(a) * s * 0.75, py = s * 0.2 + Math.sin(a) * s * 0.75; ctx.moveTo(px, py); ctx.lineTo(px, py + s * 0.5); } ctx.stroke();
    ctx.beginPath(); ctx.moveTo(s * 0.75, -s * 0.1); ctx.lineTo(s * 1.4, -s * 0.5); ctx.moveTo(s * 0.75, -s * 0.1); ctx.lineTo(s * 1.4, -s * 0.2); ctx.stroke();
  } else if (id === 'bloodworm') {
    ctx.strokeStyle = '#ef4444'; ctx.lineWidth = s * 0.22;
    ctx.beginPath(); ctx.moveTo(-s * 1.2, 0); ctx.bezierCurveTo(-s * 0.6, -s * 0.8, 0, s * 0.8, s * 0.6, 0); ctx.quadraticCurveTo(s, -s * 0.5, s * 1.3, -s * 0.1); ctx.stroke();
  } else {
    ctx.strokeStyle = '#9ca3af'; ctx.lineWidth = s * 0.14;
    ctx.beginPath(); ctx.moveTo(-s * 1.2, s * 0.2); ctx.bezierCurveTo(-s * 0.6, -s * 0.9, -s * 0.1, s * 0.9, s * 0.4, -s * 0.2); ctx.bezierCurveTo(s * 0.8, -s * 0.7, s * 1.1, s * 0.3, s * 1.3, 0); ctx.stroke();
  }
  ctx.restore();
}

function landscape({ ctx, w, h, line, dot, box, label }, s, r) {
  const x0 = w * 0.04, wide = w * 0.92, X = (km) => x0 + wide * km / LENGTH, bank = h * 0.27, bottom = h * 0.47, q = inputs(s), size = Math.max(0.62, Math.min(1, w / 700)), points = flow(s), small = w < 480 ? 12 : 14;
  ctx.fillStyle = '#1d4a35'; ctx.fillRect(0, bank - h * 0.05, w, h * 0.05);
  for (const [km, tall] of [[VILLAGE - 5, 24], [VILLAGE, 32], [VILLAGE + 5, 24]]) { const u = X(km), v = bank - h * 0.04, d = 11 * size; box(u - d, v - tall * size, 2 * d, tall * size, '#e8dcc2', 2); ctx.fillStyle = '#b4493f'; ctx.beginPath(); ctx.moveTo(u - d * 1.3, v - tall * size); ctx.lineTo(u, v - tall * size - 12 * size); ctx.lineTo(u + d * 1.3, v - tall * size); ctx.fill(); }
  box(X(FARM[0]), bank - h * 0.09, X(FARM[1]) - X(FARM[0]), h * 0.055, '#6d5a2c', 3); for (let km = FARM[0] + 1.5; km < FARM[1]; km += 2.5) line([[X(km), bank - h * 0.09], [X(km), bank - h * 0.04]], '#7fd08a', 2);
  { const u = X(FACTORY + 5), v = bank - h * 0.04; box(u - 17 * size, v - 26 * size, 34 * size, 26 * size, '#61738a', 2); box(u + 6 * size, v - 50 * size, 8 * size, 30 * size, '#4b5b70', 1); }
  const names = [[T('village', 'desa'), VILLAGE], [T('farm', 'sawah'), (FARM[0] + FARM[1]) / 2], [T('factory', 'pabrik'), FACTORY + 8]]; names.forEach(([name, km]) => label(name, X(km), bank - h * 0.215, faint, 'center', small));
  // Only what a person on the bank could see colours the water: brown waste and green algae. Poison is invisible.
  points.forEach((p, i) => { if (i % 2) return; const green = clamp(p.A / 10), brown = clamp(p.B / 16), mix = (a, b, c) => a * (1 - green) * (1 - brown) + b * green * (1 - brown) + c * brown; ctx.fillStyle = `rgb(${Math.round(mix(38, 50, 104))},${Math.round(mix(112, 132, 88))},${Math.round(mix(176, 74, 62))})`; ctx.fillRect(X(p.km), bank, wide / LENGTH / 2 + 1, bottom - bank); });
  if (s.river === 'own' && s.treat === 'on') for (const km of [VILLAGE + 9, FACTORY + 14]) { box(X(km) - 8 * size, bank - h * 0.05 - 9 * size, 16 * size, 12 * size, blue, 3); }
  label('→', x0 + 12, (bank + bottom) / 2, 'rgba(255,255,255,0.75)', 'center', 22);
  for (let km = 0; km <= LENGTH; km += 20) { line([[X(km), bottom], [X(km), bottom + 5]], faint, 2); label(km + (km === LENGTH ? ' km' : ''), X(km), bottom + 15, faint, km === LENGTH ? 'right' : 'center', 12); }
  const u = X(s.km), v = bank + (bottom - bank) * 0.36; ctx.fillStyle = '#f0e3c6'; ctx.beginPath(); ctx.moveTo(u - 17, v - 7); ctx.lineTo(u + 17, v - 7); ctx.lineTo(u + 10, v + 5); ctx.lineTo(u - 10, v + 5); ctx.fill(); line([[u, v - 7], [u, v - 26]], ink, 2); line([[u, v + 5], [u, bottom - 5]], gold, 2); dot(u, bottom - 6, 6, null, gold, 3);
  return { q, r, X };
}
function tray({ ctx, w, h, box, label }, r) {
  const y = h * 0.56, high = h * 0.42, wide = w * 0.94 / 4, phone = w < 480;
  Object.entries(ANIMALS).forEach(([id, name], i) => {
    const x = w * 0.03 + i * wide; box(x + 2, y, wide - 4, high, '#10263c', 8);
    for (let k = 0; k < r[id]; k++) { const u = x + 14 + ((k * 0.618 + 0.13) % 1) * (wide - 28), v = y + 12 + ((k * 0.7549 + 0.3) % 1) * (high - (phone ? 66 : 56)); drawInsect(ctx, id, u, v, phone ? 5 : 8); }
    label(String(r[id]), x + wide / 2, y + high - (phone ? 42 : 34), gold, 'center', 17);
    const words = say(name).split(' '); if (phone) { label(words.slice(0, -1).join(' ') || words[0], x + wide / 2, y + high - 24, ink, 'center', 11.5); if (words.length > 1) label(words.at(-1), x + wide / 2, y + high - 10, ink, 'center', 11.5); } else label(say(name), x + wide / 2, y + high - 14, ink, 'center', 13);
  });
}

export function mount(root) {
  const own = (s) => s.river === 'own', load = (key, en, id) => ({ ...range(key, L(en, id), 0, 100, 10, 0, '%'), visible: own });
  return experiment(root, {
    id: 'river-health',
    model: sample,
    draw(g, s, r) { const { X } = landscape(g, s, r), { w, h } = g; for (let k = 0; k < r.fish; k++) drawFish(g.ctx, Math.max(w * 0.06, Math.min(w * 0.94, X(s.km) + (((k * 0.618) % 1) - 0.5) * w * 0.2)), h * (0.31 + 0.13 * ((k * 0.7549 + 0.2) % 1)), 6, k % 2 ? 1 : -1, 1); tray(g, r); },
    fields: [
      choice('river', L('River', 'Sungai'), { own: L('with your own settings', 'dengan pengaturanmu'), x: L('River X: fish are dying', 'Sungai X: ikan mati') }),
      { ...range('km', L('Boat at (km)', 'Perahu di (km)'), 0, LENGTH, 1, 10), format: String },
      load('sewage', 'Sewage from the village', 'Limbah rumah tangga dari desa'), load('fert', 'Fertiliser washed off the farm', 'Pupuk yang hanyut dari sawah'), load('factory', 'Poison from the factory', 'Racun dari pabrik'),
      { ...choice('treat', L('Treatment plants for village and factory', 'Instalasi pengolahan untuk desa dan pabrik'), { off: L('none', 'tidak ada'), on: L('working', 'bekerja') }), visible: own },
    ],
    describe: (s, r) => [[T('Oxygen meter: ', 'Pengukur oksigen: ') + fmt(r.DO, 1) + ' mg/L', blue], [T('Fish near the boat: ', 'Ikan di dekat perahu: ') + r.fish, gold]],
    note: L('Move the boat and take samples; the river flows from left to right, about 25 km a day. All samples are taken at dawn. The tray shows what one sweep of the net brings up. Healthy fish need about 5 mg/L of oxygen.', 'Gerakkan perahu dan ambil sampel; sungai mengalir dari kiri ke kanan, sekitar 25 km sehari. Semua sampel diambil saat fajar. Baki menunjukkan hasil satu kali menjaring. Ikan yang sehat memerlukan sekitar 5 mg/L oksigen.'),
    lab: {
      title: L('River detectives', 'Detektif sungai'),
      predict: L('A village pours sewage into the river. Will the oxygen be lowest right at the village or further downstream?', 'Sebuah desa membuang limbah ke sungai. Apakah oksigen paling rendah tepat di desa atau lebih jauh ke hilir?'),
      procedure: [
        L('Clean river: sample at 10, 50 and 90 km. These are your comparison values.', 'Sungai bersih: ambil sampel di 10, 50, dan 90 km. Inilah nilai pembandingmu.'),
        L('Set the sewage to 100%. Sample every 10 km from 20 to 100 km. Look at the graph: where is the oxygen lowest? Which animals live there?', 'Atur limbah rumah tangga ke 100%. Ambil sampel setiap 10 km dari 20 sampai 100 km. Lihat grafiknya: di mana oksigen paling rendah? Hewan apa yang hidup di sana?'),
        L('Sewage 0%, fertiliser 100%. Sample at 50, 70 and 100 km. What do you see in the water, and when does the oxygen react?', 'Limbah 0%, pupuk 100%. Ambil sampel di 50, 70, dan 100 km. Apa yang kamu lihat di air, dan kapan oksigennya berubah?'),
        L('Only the factory at 100%: sample at 59 and at 61 km. Which instrument notices the poison: the oxygen meter or the net?', 'Hanya pabrik pada 100%: ambil sampel di 59 dan 61 km. Alat mana yang mengenali racun: pengukur oksigen atau jaring?'),
        L('River X: fish are dying, but the factory says it is not to blame. Find the place to the nearest kilometre with as few samples as you can. What is flowing in there?', 'Sungai X: ikan mati, tetapi pabrik mengaku tidak bersalah. Temukan tempatnya sampai kilometer terdekat dengan sampel sesedikit mungkin. Apa yang mengalir masuk di sana?'),
      ],
      columns: [{ ...column('name', L('River', 'Sungai')), format: String }, { ...column('km', 'km'), format: String }, { ...column('DO', L('Oxygen (mg/L)', 'Oksigen (mg/L)')), format: (v) => fmt(v, 1) }, ...[['stonefly', L('Stoneflies', 'Lalat batu')], ['shrimp', L('Shrimps', 'Udang')], ['bloodworm', L('Bloodworms', 'Cacing darah')], ['sludge', L('Sludge worms', 'Cacing lumpur')], ['fish', L('Fish', 'Ikan')]].map(([key, name]) => ({ ...column(key, name), format: String }))],
      graph: { x: 'km', y: 'DO' },
      measure: (s, r) => { const { km, DO, stonefly, shrimp, bloodworm, sludge, fish } = r; return { name: s.river === 'x' ? 'X' : [s.sewage, s.fert, s.factory].join(' / ') + (s.treat === 'on' ? ' ✓' : ''), km, DO, stonefly, shrimp, bloodworm, sludge, fish }; },
      conclude: L('How can you tell sewage, fertiliser and poison apart with an oxygen meter and a net? Which of them does a treatment plant not stop?', 'Bagaimana kamu membedakan limbah rumah tangga, pupuk, dan racun dengan pengukur oksigen dan jaring? Mana yang tidak dihentikan oleh instalasi pengolahan?'),
    },
  });
}
