import { refract, INDEX } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, ink, faint, rose } from '../../../lib/experiment.js';

const NAMES = {
  vacuum: L('Vacuum', 'Vakum'), air: L('Air', 'Udara'), water: L('Water', 'Air'), oil: L('Olive oil', 'Minyak zaitun'),
  glass: L('Glass', 'Kaca'), block: L('Unknown block', 'Balok misterius'), diamond: L('Diamond', 'Berlian'),
};
const name = (k) => T(NAMES[k].en, NAMES[k].id);
const RAD = Math.PI / 180;
const rayLength = (w, h) => Math.min(w / 2 - 14, h / 2 - 26);

function draw({ ctx, w, h, line, arrow, label }, s, r) {
  const cx = w / 2, cy = h / 2, len = rayLength(w, h), a = s.angle * RAD;
  const tint = (n) => `rgba(96,165,250,${0.04 + (n - 1) * 0.2})`;
  ctx.fillStyle = tint(r.n1); ctx.fillRect(0, 0, w, cy);
  ctx.fillStyle = tint(r.n2); ctx.fillRect(0, cy, w, cy);
  line([[0, cy], [w, cy]], ink, 2);
  line([[cx, cy - len - 12], [cx, cy + len + 12]], faint, 1.5, [5, 5]);
  label(T('normal', 'normal'), cx + 6, cy + len + 12, faint, 'left', 13);

  const from = [cx - len * Math.sin(a), cy - len * Math.cos(a)], back = [cx + len * Math.sin(a), cy - len * Math.cos(a)];
  if (r.out === null) arrow(cx, cy, ...back, rose, 4);
  else {
    ctx.globalAlpha = 0.45; arrow(cx, cy, ...back, gold, 2); ctx.globalAlpha = 1;
    const b = r.out * RAD;
    arrow(cx, cy, cx + len * Math.sin(b), cy + len * Math.cos(b), mint, 4);
    if (r.out > 2) arc(ctx, cx, cy, 44, Math.PI / 2 - b, Math.PI / 2, mint);
    label('θ₂', cx + 60 * Math.sin(b / 2) + 2, cy + 60 * Math.cos(b / 2), mint, 'center', 15);
  }
  line([from, [cx, cy]], gold, 4);
  arrow(...from, (from[0] + cx) / 2, (from[1] + cy) / 2, gold, 4);
  if (s.angle > 2) arc(ctx, cx, cy, 44, -Math.PI / 2 - a, -Math.PI / 2, gold);
  label('θ₁', cx - 60 * Math.sin(a / 2) - 2, cy - 60 * Math.cos(a / 2), gold, 'center', 15);
  ctx.beginPath(); ctx.arc(...from, 7, 0, Math.PI * 2); ctx.fillStyle = gold; ctx.fill();
  label(name(s.top), 14, cy - 18, ink, 'left');
  label(name(s.bottom), 14, cy + 20, ink, 'left');
}
function arc(ctx, x, y, r, from, to, color) {
  ctx.beginPath(); ctx.arc(x, y, r, from, to); ctx.strokeStyle = color; ctx.lineWidth = 1.5; ctx.stroke();
}

const index = (k) => name(k) + ': n = ' + (k === 'block' ? '?' : k === 'air' ? '1' : fmt(INDEX[k], k === 'water' ? 3 : 2));

export function mount(root) {
  return experiment(root, {
    id: 'snell', model: refract, draw,
    fields: [
      { ...choice('top', L('Medium 1 (top)', 'Medium 1 (atas)'), NAMES), value: 'air', paramKey: 'medium-1-top' },
      { ...choice('bottom', L('Medium 2 (bottom)', 'Medium 2 (bawah)'), NAMES), value: 'glass', paramKey: 'medium-2-bottom' },
      { ...range('angle', L('Angle of incidence θ₁ (°)', 'Sudut datang θ₁ (°)'), 0, 89, 0.5, 30, '°'), paramKey: 'angle-of-incidence' },
    ],
    drag: {
      handle: (s, r, w, h) => { const l = rayLength(w, h), a = s.angle * RAD; return { x: w / 2 - l * Math.sin(a), y: h / 2 - l * Math.cos(a), label: T('Incoming ray', 'Sinar datang') }; },
      move: (x, y, s, w, h) => ({ angle: Math.max(0, Math.atan2(w / 2 - x, Math.max(1, h / 2 - y)) / RAD) }),
    },
    describe: (s, r) => [
      [index(s.top) + ' · ' + index(s.bottom), blue],
      ['θ₁ = ' + fmt(s.angle, 1) + '°', gold],
      r.out === null ? [T('No refracted ray. All the light is reflected at', 'Tidak ada sinar bias. Semua cahaya dipantulkan pada') + ' ' + fmt(s.angle, 1) + '°.', rose]
        : ['θ₂ = ' + fmt(r.out, 1) + '°', mint],
    ],
    note: L('Drag the end of the yellow ray, or use the slider. All angles are measured from the dashed normal. The faint ray shows that some light is always reflected. Its brightness is not calculated.',
      'Seret ujung sinar kuning atau gunakan penggeser. Semua sudut diukur dari garis normal yang putus-putus. Sinar redup menunjukkan bahwa selalu ada cahaya yang dipantulkan. Kecerahannya tidak dihitung.'),
    lab: {
      title: L('Find the rule, then the unknown block', 'Temukan aturannya, lalu kenali balok misterius'),
      predict: L('Light goes from air into glass at 30° and bends to 19.5°. If you double the angle to 60°, will the angle in the glass double too?',
        'Cahaya masuk dari udara ke kaca pada 30° dan membelok menjadi 19,5°. Jika sudutnya kamu gandakan menjadi 60°, apakah sudut di dalam kaca juga menjadi dua kali?'),
      procedure: [
        L('From air into glass: record at 15°, 30°, 45°, 60° and 75°.', 'Dari udara ke kaca: catat pada 15°, 30°, 45°, 60°, dan 75°.'),
        L('In your table, divide sin θ₁ by sin θ₂ for each row. What do you notice?', 'Pada tabelmu, bagi sin θ₁ dengan sin θ₂ untuk setiap baris. Apa yang kamu temukan?'),
        L('Change medium 2 to the unknown block. Record at 60° and work out its n.', 'Ganti medium 2 dengan balok misterius. Catat pada 60° dan hitung nilai n-nya.'),
        L('Now from water into air. Increase the angle in steps of 0.5° until the refracted ray disappears. Record the last angle with a refracted ray and the first one without.', 'Sekarang dari air ke udara. Naikkan sudut setiap 0,5° sampai sinar bias hilang. Catat sudut terakhir yang masih punya sinar bias dan sudut pertama yang tidak.'),
      ],
      columns: [
        { key: 'top', label: L('Medium 1', 'Medium 1') }, { key: 'bottom', label: L('Medium 2', 'Medium 2') },
        column('angle', L('θ₁ (°)', 'θ₁ (°)'), 1), column('out', L('θ₂ (°)', 'θ₂ (°)'), 1),
        column('sin1', L('sin θ₁', 'sin θ₁'), 3), column('sin2', L('sin θ₂', 'sin θ₂'), 3),
      ],
      graph: { x: 'sin2', y: 'sin1' },
      measure: (s, r) => ({ top: name(s.top), bottom: name(s.bottom), angle: s.angle, out: r.out, sin1: r.sin1, sin2: r.sin2 }),
      conclude: L('Which quantity stays the same when you change θ₁ and keep the materials? Use it to explain why light can be trapped in water but never in air.',
        'Besaran apa yang tetap saat kamu mengubah θ₁ tanpa mengganti bahan? Gunakan itu untuk menjelaskan mengapa cahaya bisa terperangkap di dalam air tetapi tidak di udara.'),
    },
  });
}
