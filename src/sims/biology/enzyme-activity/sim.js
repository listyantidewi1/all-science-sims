import { tube, minute } from './model.js';
import { experiment, L, T, fmt, range, choice, column, gold, rose, ink, faint } from '../../../lib/experiment.js';

const say = (v) => T(v.en, v.id), none = '–', whole = (v) => fmt(v, 0), tenth = (v) => fmt(v, 1), is = (part) => (s) => s.part === part;
const NAMES = { pepsin: L('pepsin (stomach juice)', 'pepsin (getah lambung)'), trypsin: L('trypsin (small intestine)', 'tripsin (usus halus)'), amylase: L('amylase (saliva)', 'amilase (air liur)'), x: L('enzyme X', 'enzim X') };
const SHORT = { pepsin: L('pepsin', 'pepsin'), trypsin: L('trypsin', 'tripsin'), amylase: L('amylase', 'amilase'), x: L('enzyme X', 'enzim X') };
const EARLIER = { fresh: L('nothing', 'tidak ada'), ice: L('10 min in ice water', '10 menit di air es'), hot: L('10 min at 60 °C', '10 menit pada 60 °C'), boiled: L('10 min in boiling water', '10 menit di air mendidih') };
const POISONS = { none: L('none', 'tidak ada'), a: L('inhibitor A', 'inhibitor A'), b: L('inhibitor B', 'inhibitor B') };
const spot = (k, seed = 0) => [(k * 0.618034 + seed) % 1, (k * 0.7548777 + seed * 1.7 + (k * k * 0.137) % 1) % 1];

function draw({ ctx, w, h, line, dot, label }, s, r) {
  const enzyme = (x, y, q, turn, folded, full, foe) => { // a folded enzyme has a pocket; a destroyed one is a loose thread
    ctx.save(); ctx.translate(x, y); ctx.rotate(turn);
    if (folded) {
      ctx.fillStyle = '#6fb1ff'; ctx.beginPath(); ctx.arc(0, 0, q, 0.62, Math.PI * 2 - 0.62); ctx.lineTo(-q * 0.05, 0); ctx.closePath(); ctx.fill();
      if (full) { ctx.fillStyle = foe ? rose : gold; ctx.beginPath(); ctx.moveTo(q * 0.02, 0); ctx.lineTo(q * 0.95, -q * 0.5); ctx.lineTo(q * 0.95, q * 0.5); ctx.closePath(); ctx.fill(); }
    } else { ctx.strokeStyle = '#6fb1ff'; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i <= 30; i++) { const a = i / 30 * 9, u = -q * 1.2 + 2.4 * q * i / 30, v = Math.sin(a) * q * 0.55 + Math.sin(a * 2.3) * q * 0.25; if (i) ctx.lineTo(u, v); else ctx.moveTo(u, v); } ctx.stroke(); }
    ctx.restore();
  };
  if (s.part === 'where') {
    const tx = w * 0.12, t0 = h * 0.12, t1 = h * 0.82, Y = (t) => t1 - (t1 - t0) * t / 100; line([[tx, t0 - 6], [tx, t1]], '#dce8f5', 14); line([[tx, Y(s.temp)], [tx, t1]], '#e2566a', 6); dot(tx, t1 + 6, 12, '#e2566a', '#dce8f5', 3);
    for (let t = 0; t <= 100; t += 20) { line([[tx + 10, Y(t)], [tx + 16, Y(t)]], faint, 2); label(String(t), tx + 20, Y(t), faint, 'left', 12); }
    // the tube: the food makes the water cloudy
    const cx = w * 0.42, half = Math.min(w * 0.1, 46), top = h * 0.1, low = h * 0.9, cloud = 1 - r.share / 100; ctx.beginPath(); ctx.moveTo(cx - half, top); ctx.lineTo(cx - half, low - half); ctx.arc(cx, low - half, half, Math.PI, 0, true); ctx.lineTo(cx + half, top);
    ctx.save(); ctx.clip(); label('E', cx, h * 0.58, '#2b4a6b', 'center', 54); ctx.fillStyle = `rgba(236,240,244,${0.04 + 0.94 * cloud})`; ctx.fillRect(cx - half, h * 0.24, half * 2, h); ctx.restore(); line([[cx - half, h * 0.24], [cx + half, h * 0.24]], '#9fb6cd', 2);
    ctx.beginPath(); ctx.moveTo(cx - half, top); ctx.lineTo(cx - half, low - half); ctx.arc(cx, low - half, half, Math.PI, 0, true); ctx.lineTo(cx + half, top); ctx.strokeStyle = ink; ctx.lineWidth = 3; ctx.stroke();
    // magnified: ten enzymes
    const mx = w * 0.77, my = h * 0.45, R = Math.min(w * 0.2, h * 0.36); dot(mx, my, R, '#0c1a2c', '#7f9cbb', 3); line([[cx + half * 0.5, h * 0.5], [mx - R, my]], '#4d6886', 2, [4, 4]);
    const spots = [[-0.55, -0.45], [0, -0.68], [0.52, -0.45], [-0.72, 0.05], [-0.24, -0.12], [0.24, -0.12], [0.72, 0.05], [-0.45, 0.5], [0.02, 0.38], [0.48, 0.52]], order = [4, 8, 1, 6, 3, 9, 0, 5, 7, 2], good = Math.round(10 * r.folded);
    spots.forEach(([u, v], i) => enzyme(mx + u * R, my + v * R, R * 0.15, i * 2.1, order.indexOf(i) < good)); label(T('enzyme, enlarged', 'enzim, diperbesar'), mx, my + R + 14, faint, 'center', 12);
  } else {
    const mx = w * 0.5, my = h * 0.5, R = Math.min(w * 0.44, h * 0.46); dot(mx, my, R, '#0c1a2c', '#7f9cbb', 3); ctx.save(); ctx.beginPath(); ctx.arc(mx, my, R - 2, 0, Math.PI * 2); ctx.clip();
    for (let k = 0; k < s.food * 3; k++) { const [u, v] = spot(k, 0.13), a = u * Math.PI * 2, d = Math.sqrt(v) * R * 0.97; dot(mx + d * Math.cos(a), my + d * Math.sin(a), 4, gold); }
    if (s.poison !== 'none') for (let k = 0; k < 22; k++) { const [u, v] = spot(k, 0.47), a = u * Math.PI * 2, d = Math.sqrt(v) * R * 0.95; dot(mx + d * Math.cos(a), my + d * Math.sin(a), 5, rose); }
    const q = R * 0.13, places = [[-0.5, -0.5], [0.05, -0.62], [0.55, -0.42], [-0.72, 0], [-0.15, -0.08], [0.42, 0.08], [-0.48, 0.5], [0.05, 0.5], [0.52, 0.55], [0.82, -0.02]];
    const foe = s.poison === 'none' ? 0 : s.poison === 'b' ? 6 : Math.round(10 * 12 / (16 + s.food)), busy = s.poison === 'a' ? Math.round(10 * s.food / (16 + s.food)) : Math.round(10 * r.busy);
    places.forEach(([u, v], i) => { const x = mx + u * R, y = my + v * R; dot(x, y, q * 1.25, '#0c1a2c'); if (s.poison === 'a') enzyme(x, y, q, i * 2.1, true, i < busy || i >= 10 - foe, i >= 10 - foe && i >= busy ? 'a' : ''); else { enzyme(x, y, q, i * 2.1, true, (i * 7) % 10 < busy, ''); if (i < foe) dot(x - q * Math.cos(i * 2.1), y - q * Math.sin(i * 2.1), q * 0.36, rose); } });
    ctx.restore();
    dot(w * 0.05, h * 0.04, 5, gold); label(T('food', 'makanan'), w * 0.05 + 10, h * 0.04, gold, 'left', 12); if (s.poison !== 'none') { dot(w * 0.05, h * 0.09, 5, rose); label(T('inhibitor', 'inhibitor'), w * 0.05 + 10, h * 0.09, rose, 'left', 12); }
  }
}

export function mount(root) {
  return experiment(root, {
    id: 'enzyme-activity',
    fields: [
      choice('part', L('Experiment', 'Percobaan'), { where: L('temperature and pH', 'suhu dan pH'), food: L('food and inhibitors', 'makanan dan inhibitor') }),
      { ...choice('enzyme', L('Enzyme', 'Enzim'), NAMES), value: 'trypsin', visible: is('where') },
      { ...range('temp', L('Temperature (°C)', 'Suhu (°C)'), 0, 100, 1, 20), format: String, visible: is('where') },
      { ...range('ph', 'pH', 1, 12, 0.5, 8), format: tenth, visible: is('where') },
      { ...choice('before', L('Before the test', 'Sebelum percobaan'), EARLIER), visible: is('where') },
      { ...range('food', L('Food (mmol/L)', 'Makanan (mmol/L)'), 1, 40, 1, 4), format: String, visible: is('food') },
      { ...choice('poison', L('Added', 'Ditambahkan'), POISONS), visible: is('food') },
    ],
    timeline: { seconds: 10, initial: 0, visible: is('where'), keep: ['part', 'enzyme', 'temp', 'ph', 'before', 'food', 'poison'], label: L('Time: 10 minutes', 'Waktu: 10 menit') },
    model: (s, f) => (s.part === 'where' ? tube({ ...s, pH: s.ph }, f) : minute(s)),
    draw,
    describe: (s, r) => (s.part === 'where' ? [[T('Time: ', 'Waktu: ') + tenth(r.t) + ' min', ink], [T('Food digested: ', 'Makanan yang tercerna: ') + tenth(r.share) + '%', gold]] : [[T('Product after 1 minute: ', 'Hasil setelah 1 menit: ') + tenth(r.made) + ' µmol/L', gold]]),
    note: (s) => (s.part === 'where'
      ? L('A little enzyme is mixed with cloudy food; the tube becomes clear as the food is digested, and the letter behind it appears. After you move the time you can change temperature, pH and enzyme: the picture shows what such a tube would look like after this time.', 'Sedikit enzim dicampur dengan makanan yang keruh; tabung menjadi jernih ketika makanan tercerna, dan huruf di belakangnya terlihat. Setelah menggeser waktu, kamu bisa mengubah suhu, pH, dan enzim: gambar menunjukkan keadaan tabung seperti itu setelah waktu tersebut.')
      : L('Trypsin at 37 °C and pH 8, always the same small amount. The meter measures the product of the first minute.', 'Tripsin pada 37 °C dan pH 8, selalu dengan jumlah kecil yang sama. Alat mengukur hasil pada menit pertama.')),
    lab: {
      title: L('What enzymes need', 'Apa yang dibutuhkan enzim'),
      predict: L('Enzymes of our body work at 37 °C. Will a tube with trypsin digest faster at 37 °C or at 50 °C?', 'Enzim tubuh kita bekerja pada 37 °C. Apakah tabung berisi tripsin mencerna lebih cepat pada 37 °C atau pada 50 °C?'),
      procedure: [
        L('Trypsin, pH 8: move the time to 10% (1 minute). Record 0, 20, 37, 50, 60 and 80 °C. Repeat at 100% (10 minutes). Which temperature is best each time? Watch the enlarged enzymes.', 'Tripsin, pH 8: geser waktu ke 10% (1 menit). Catat 0, 20, 37, 50, 60, dan 80 °C. Ulangi pada 100% (10 menit). Suhu mana yang terbaik setiap kali? Perhatikan enzim yang diperbesar.'),
        L('At 37 °C and 50% (5 minutes): keep trypsin in ice water before the test, then in boiling water. Which one still works? What is the difference between cold and heat?', 'Pada 37 °C dan 50% (5 menit): simpan tripsin di air es sebelum percobaan, lalu di air mendidih. Mana yang masih bekerja? Apa perbedaan antara dingin dan panas?'),
        L('At 37 °C and 5 minutes find the best pH of pepsin, trypsin and amylase. Compare with the place where each works. What happens to pepsin that reaches the intestine (pH 8)?', 'Pada 37 °C dan 5 menit temukan pH terbaik untuk pepsin, tripsin, dan amilase. Bandingkan dengan tempat kerjanya. Apa yang terjadi pada pepsin yang sampai di usus (pH 8)?'),
        L('Enzyme X: find its best pH, and test it after 10 minutes at 60 °C. Does it come from blood, from a stomach or from washing powder?', 'Enzim X: temukan pH terbaiknya, dan uji setelah 10 menit pada 60 °C. Apakah berasal dari darah, dari lambung, atau dari deterjen?'),
        L('Food and inhibitors: record 1, 4, 16 and 40 mmol/L without inhibitor. Then add A and B at 4 and at 40. Which inhibitor can be beaten with more food?', 'Makanan dan inhibitor: catat 1, 4, 16, dan 40 mmol/L tanpa inhibitor. Lalu tambahkan A dan B pada 4 dan 40. Inhibitor mana yang dapat dikalahkan dengan lebih banyak makanan?'),
      ],
      columns: [['name', L('Enzyme', 'Enzim')], ['before', L('Before', 'Sebelumnya')], ['temp', L('Temperature (°C)', 'Suhu (°C)')], ['ph', 'pH', tenth], ['time', L('Minutes', 'Menit'), tenth], ['share', L('Digested (%)', 'Tercerna (%)'), tenth], ['food', L('Food (mmol/L)', 'Makanan (mmol/L)')], ['poison', L('Added', 'Ditambahkan')], ['made', L('Product (µmol/L)', 'Hasil (µmol/L)'), tenth]].map(([key, name, show = String]) => ({ ...column(key, name), format: (v) => (typeof v === 'number' ? show(v) : v) })),
      graph: { x: 'temp', y: 'share' },
      measure: (s, r) => (s.part === 'where' ? { name: say(SHORT[s.enzyme]), before: s.before === 'fresh' ? none : say(EARLIER[s.before]), temp: s.temp, ph: s.ph, time: r.t, share: r.share, food: none, poison: none, made: none } : { name: say(SHORT.trypsin), before: none, temp: 37, ph: 8, time: 1, share: none, food: s.food, poison: s.poison === 'none' ? none : s.poison.toUpperCase(), made: r.made }),
      conclude: L('Why is 37 °C a good temperature for our enzymes, although a test tube can be faster when it is warmer? Use your measurements.', 'Mengapa 37 °C suhu yang baik bagi enzim kita, padahal tabung reaksi bisa lebih cepat jika lebih hangat? Gunakan pengukuranmu.'),
    },
  });
}
