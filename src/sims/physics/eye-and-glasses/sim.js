import { eye, SHARP, VERTEX, MUSCLE } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';

const distance = (mm) => mm >= 1000 ? fmt(mm / 1000, mm >= 9950 ? 0 : 1) + ' m' : fmt(mm / 10, 0) + ' cm';
const dioptres = (p) => (p > 0 ? '+' : p < 0 ? '−' : '') + fmt(Math.abs(p), 2) + ' D';

function draw({ ctx, w, h, line, dot, box, label }, s, r) {
  const scale = Math.min(w * 0.0175, h * 0.0165), xL = w * 0.46, xR = xL + s.length * scale, xG = xL - VERTEX * scale, y = h * 0.31, tall = 11.5 * scale, cx = (xL + xR) / 2;
  const oval = (x, rx, ry, from = 0, to = Math.PI * 2) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, from, to); };
  line([[8, y], [w - 8, y]], '#38506e', 1, [4, 6]);
  // Eye: the retina is the red line at the back.
  const rx = s.length * scale / 2;
  oval(xL - 1.2 * scale, 3.6 * scale, 6 * scale, Math.PI / 2, Math.PI * 1.5); ctx.fillStyle = 'rgba(125,211,252,.45)'; ctx.fill();
  oval(cx, rx, tall); ctx.fillStyle = '#d5e4f2'; ctx.fill(); ctx.strokeStyle = faint; ctx.lineWidth = 1.5; ctx.stroke();
  oval(cx, rx, tall, -Math.PI * 0.4, Math.PI * 0.4); ctx.strokeStyle = '#e2556b'; ctx.lineWidth = 4; ctx.stroke();
  for (const d of [-1, 1]) line([[xL, y + d * 3.6 * scale], [xL, y + d * 7 * scale]], '#7c5a2b', 5);
  oval(xL, (1.4 + 1.3 * r.added / 8) * scale, 4.4 * scale); ctx.fillStyle = 'rgba(70,140,230,.75)'; ctx.fill();
  label(T('lens', 'lensa'), xL, y - tall - 12, blue, 'center', 14); label('retina', Math.min(xR, w - 34), y - tall - 12, rose, 'center', 14);
  const low = y + tall + 12;
  line([[xL, low], [xR, low]], faint, 1.5); for (const x of [xL, xR]) line([[x, low - 5], [x, low + 5]], faint, 1.5);
  label(fmt(s.length, 1) + ' mm', cx, low + 14, faint, 'center', 14);

  // Object, at a shortened distance.
  const part = (s.far - 1) / 2, xO = xG - w * (0.05 + 0.14 * part);
  line([[xO, y], [xO, y - tall * 0.75]], mint, 3); line([[xO - 6, y - tall * 0.75 + 8], [xO, y - tall * 0.75], [xO + 6, y - tall * 0.75 + 8]], mint, 3);
  const text = Math.max(xO, 34); label(T('object', 'benda'), text, y + 8 * scale + 14, mint, 'center', 14); label(distance(r.u), text, y + 8 * scale + 32, mint, 'center', 14);

  // Glasses.
  const gh = 8 * scale, bend = Math.min(6, Math.abs(s.glasses)) * 0.8 * scale;
  if (s.glasses) {
    ctx.beginPath();
    if (s.glasses > 0) { ctx.moveTo(xG, y - gh); ctx.quadraticCurveTo(xG + scale + bend, y, xG, y + gh); ctx.quadraticCurveTo(xG - scale - bend, y, xG, y - gh); }
    else { const e = scale + bend / 2; ctx.moveTo(xG - e, y - gh); ctx.lineTo(xG + e, y - gh); ctx.quadraticCurveTo(xG + scale - bend / 2, y, xG + e, y + gh); ctx.lineTo(xG - e, y + gh); ctx.quadraticCurveTo(xG - scale + bend / 2, y, xG - e, y - gh); }
    ctx.closePath(); ctx.fillStyle = 'rgba(80,190,240,.4)'; ctx.fill(); ctx.strokeStyle = blue; ctx.lineWidth = 1.5; ctx.stroke();
  } else line([[xG, y - gh], [xG, y + gh]], '#3d6480', 1.5, [3, 4]);
  label(s.glasses ? dioptres(s.glasses) : T('no glasses', 'tanpa kacamata'), xG, y - gh - 12, blue, 'center', 14);

  // Two outer rays and the ray along the axis. Behind the retina they are dashed: there the light never arrives.
  for (const d of [-1, 1]) {
    line([[xO, y], [xG, y + d * r.hG * scale], [xL, y + d * r.hE * scale], [xR, y + d * (r.hE + r.s2 * s.length) * scale]], '#e58a1f', 2);
    if (r.v > s.length) line([[xR, y + d * (r.hE + r.s2 * s.length) * scale], [Math.min(w - 4, xL + r.v * scale), y + d * Math.max(0, r.hE + r.s2 * Math.min(r.v, (w - 4 - xL) / scale)) * scale]], '#e58a1f', 1.5, [3, 4]);
  }
  line([[xR, y - Math.max(1.5, r.blur * scale / 2)], [xR, y + Math.max(1.5, r.blur * scale / 2)]], '#ffef5e', 6);

  // What the person sees.
  const top = h * 0.67, high = h * 0.3; box(14, top, w - 28, high, '#e9eef4', 10);
  label(T('What this eye sees', 'Yang dilihat mata ini'), 26, top + 17, '#33475c', 'left', 14);
  ctx.save(); ctx.beginPath(); ctx.rect(14, top, w - 28, high); ctx.clip();
  const smear = Math.min(high * 0.4, r.blur * high * 0.28), copies = smear < 0.7 ? [[0, 0]] : Array.from({ length: 36 }, (_, i) => { const q = Math.sqrt((i + 0.5) / 36) * smear, a = i * 2.4; return [q * Math.cos(a), q * Math.sin(a)]; });
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = copies.length > 1 ? 'rgba(10,20,32,.065)' : '#0a1420';
  for (const [dx, dy] of copies) { ctx.font = `700 ${Math.round(high * 0.5)}px system-ui, sans-serif`; ctx.fillText('E F P', w / 2 + dx, top + high * 0.6 + dy); }
  ctx.restore();
}

export function mount(root) {
  return experiment(root, {
    id: 'eye-and-glasses', model: eye, draw,
    fields: [
      { ...range('far', L('Distance of the object', 'Jarak benda'), 1, 3, 0.01, 3), format: (v) => distance(10 * 10 ** v), paramKey: 'dist' },
      { ...range('length', L('Length of the eyeball (mm)', 'Panjang bola mata (mm)'), 21, 27.5, 0.1, 24, 'mm'), paramKey: 'eye' },
      { ...range('glasses', L('Power of the glasses (D)', 'Kekuatan kacamata (D)'), -6, 6, 0.25, 0), format: dioptres, paramKey: 'lens' },
      { ...choice('focus', L('Focus muscles of the eye', 'Otot fokus mata'), { off: L('Relaxed', 'Rileks'), young: L('Working, young eye (up to 8 D)', 'Bekerja, mata muda (sampai 8 D)'), old: L('Working, older eye (up to 1 D)', 'Bekerja, mata tua (sampai 1 D)') }), paramKey: 'focus' },
    ],
    describe: (s, r) => [
      [T('Light patch on the retina', 'Bercak cahaya di retina') + ': ' + fmt(r.blur, 2) + ' mm', gold],
      ...(MUSCLE[s.focus] ? [[T('Power added by the eye', 'Kekuatan yang ditambahkan mata') + ': ' + fmt(r.added, 1) + ' D', blue]] : []),
    ],
    note: L('Light from one point of the object should come together in one point on the retina. The distance of the object is drawn shorter than it is; the inside of the eye is to scale. The eye is simplified to one lens in air.',
      'Cahaya dari satu titik benda seharusnya bertemu di satu titik pada retina. Jarak benda digambar lebih pendek daripada sebenarnya; bagian dalam mata sesuai skala. Mata disederhanakan menjadi satu lensa di udara.'),
    lab: {
      title: L('Find the right glasses', 'Temukan kacamata yang tepat'),
      predict: L('An eyeball has grown too long. Where do the rays from a distant object meet: before the retina or behind it? Does this eye need a plus or a minus lens?', 'Sebuah bola mata tumbuh terlalu panjang. Di mana sinar dari benda jauh bertemu: di depan retina atau di belakangnya? Apakah mata ini perlu lensa plus atau minus?'),
      procedure: [
        L('Keep the eye relaxed and the object at 10 m. Record for 24 mm without glasses.', 'Biarkan mata rileks dan benda pada 10 m. Catat untuk 24 mm tanpa kacamata.'),
        L('Make the eyeball 26 mm long. Look where the rays cross. Record, then find the glasses that give the smallest patch and record again.', 'Buat bola mata sepanjang 26 mm. Lihat di mana sinar berpotongan. Catat, lalu cari kacamata yang memberi bercak terkecil dan catat lagi.'),
        L('Do the same for 27, 25, 23 and 22 mm. Look at the graph of the best glasses.', 'Lakukan hal yang sama untuk 27, 25, 23, dan 22 mm. Lihat grafik kacamata yang terbaik.'),
        L('Take 24 mm without glasses and an object at 25 cm. Record with a relaxed eye, a young eye and an older eye.', 'Gunakan 24 mm tanpa kacamata dan benda pada 25 cm. Catat dengan mata rileks, mata muda, dan mata tua.'),
        L('Take 22 mm without glasses, a young eye and 10 m. Then try 26 mm. Which of the two eyes can help itself?', 'Gunakan 22 mm tanpa kacamata, mata muda, dan 10 m. Lalu coba 26 mm. Mana dari kedua mata itu yang bisa menolong dirinya sendiri?'),
      ],
      columns: [
        column('length', L('Eyeball (mm)', 'Bola mata (mm)'), 1), { ...column('far', L('Object', 'Benda')), format: String }, column('glasses', L('Glasses (D)', 'Kacamata (D)'), 2), column('added', L('Added by the eye (D)', 'Ditambahkan mata (D)'), 1), column('blur', L('Patch (mm)', 'Bercak (mm)'), 2), { ...column('sharp', L('Sharp?', 'Tajam?')), format: String },
      ],
      graph: { x: 'length', y: 'glasses' },
      measure: (s, r) => ({ length: s.length, far: distance(r.u), glasses: s.glasses, added: r.added, blur: r.blur, sharp: r.blur < SHARP ? T('yes', 'ya') : T('no', 'tidak') }),
      conclude: L('Which sign do the glasses need for an eye that is too long, and for one that is too short? About how many dioptres for each millimetre? Why can only one of the two eyes help itself?', 'Tanda apa yang diperlukan kacamata untuk mata yang terlalu panjang, dan yang terlalu pendek? Kira-kira berapa dioptri untuk setiap milimeter? Mengapa hanya salah satu dari kedua mata itu yang bisa menolong dirinya sendiri?'),
    },
  });
}
