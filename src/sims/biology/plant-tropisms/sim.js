import { lamp, block, turned } from './model.js';
import { experiment, L, T, fmt, range, choice, column, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';

const say = (v) => T(v.en, v.id), none = '–', one = (v) => fmt(v, 1), is = (part) => (s) => s.part === part, RAD = Math.PI / 180;
const TIPS = {
  whole: L('nothing done', 'tidak diapa-apakan'), cut: L('tip cut off', 'ujung dipotong'), cap: L('dark cap on the tip', 'tudung gelap di ujung'), sleeve: L('dark sleeve below the tip', 'selubung gelap di bawah ujung'),
  jelly: L('tip cut, jelly under it', 'ujung dipotong, diberi agar di bawahnya'), shade: L('plate in the shaded half', 'pelat di separuh sisi teduh'), lit: L('plate in the lit half', 'pelat di separuh sisi terang'),
};
const LAMPS = { side: L('lamp on the right', 'lampu di kanan'), none: L('dark', 'gelap') };
const JELLIES = { known: L('auxin that you choose', 'auksin yang kamu pilih'), dark: L('from half a tip in the dark', 'dari separuh ujung di tempat gelap'), shaded: L('from the shaded half of a tip', 'dari separuh ujung yang teduh'), lit: L('from the lit half of a tip', 'dari separuh ujung yang terang') };
const PLANTS = { whole: L('nothing done', 'tidak diapa-apakan'), shoot: L('shoot tip cut off', 'ujung batang dipotong'), root: L('root cap taken off', 'tudung akar dilepas'), spin: L('turned slowly all the time', 'diputar pelan terus-menerus') };
const GREEN = '#5fcf86', ROOT = '#e7d3b1';

/** An organ that starts at (x, y) in the direction `from` (radians) and bends by `by` degrees near its end. */
function organ(ctx, x, y, from, by, length, width, color) {
  const at = [[x, y]]; let a = from;
  for (let i = 1; i <= 30; i++) { const u = Math.min(1, Math.max(0, (i / 30 - 0.25) / 0.55)); a = from + by * RAD * u * u * (3 - 2 * u); x += Math.cos(a) * length / 30; y += Math.sin(a) * length / 30; at.push([x, y]); }
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath(); at.forEach(([u, v], i) => (i ? ctx.lineTo(u, v) : ctx.moveTo(u, v))); ctx.stroke();
  return { x, y, a, at };
}
function protractor({ line, label }, x, y, r, first, last, zero, sign) {
  for (let d = first; d <= last; d += 10) { const a = zero + sign * d * RAD, big = d % 30 === 0, q = r - (big ? 12 : 7); line([[x + q * Math.cos(a), y + q * Math.sin(a)], [x + r * Math.cos(a), y + r * Math.sin(a)]], faint, big ? 2 : 1); if (big) label(d + '°', x + (r + 16) * Math.cos(a), y + (r + 13) * Math.sin(a), faint, 'center', 12); }
}
function draw(d, s, r) {
  const { ctx, w, h, line, arrow, dot, box, label } = d, size = Math.min(w * 0.75, h);
  if (s.part === 'turn') {
    const x = w * 0.5, y = h * 0.52;
    ctx.save(); if (s.plant === 'spin') { ctx.translate(x, y); ctx.rotate(r.t * 2 * Math.PI); ctx.translate(-x, -y); }
    organ(ctx, x, y, 0, -r.shoot, size * (0.3 + 0.018 * r.grown), 15, GREEN); const end = organ(ctx, x, y, Math.PI, r.root, size * (0.28 + 0.018 * r.rootGrown), 11, ROOT);
    if (s.plant !== 'root') dot(end.x, end.y, 7, '#c9a56b');
    dot(x, y, 15, '#a87b4a', '#5d4022', 2); ctx.restore();
    arrow(w * 0.06, h * 0.08, w * 0.06, h * 0.22, faint, 3); label(T('gravity', 'gravitasi'), w * 0.06 + 10, h * 0.13, faint, 'left', 13);
    if (s.plant !== 'spin') { label(T('shoot', 'batang'), w * 0.8, h * 0.62, GREEN, 'center', 14); label(T('root', 'akar'), w * 0.2, h * 0.42, ROOT, 'center', 14); } else label(T('one turn in an hour', 'satu putaran tiap jam'), w * 0.5, h * 0.95, faint, 'center', 13);
    return;
  }
  const x = w * 0.42, ground = h * 0.93, lampOn = s.part === 'lamp' && s.light === 'side', wide = Math.max(20, w * 0.045), long = h * (s.part === 'lamp' ? 0.5 + 0.035 * r.grown : 0.55);
  if (s.part === 'lamp') { if (lampOn) for (let k = 0; k < 6; k++) { const y = h * (0.17 + k * 0.1); arrow(w * 0.9, y, w * 0.72, y, 'rgba(255,212,121,0.55)', 2); } dot(w * 0.955, h * 0.42, 15, lampOn ? gold : '#3a4a5e'); }
  protractor(d, x, ground - long * 0.55, h * 0.44, 0, 60, -Math.PI / 2, 1);
  const cut = s.part === 'block' || s.tip === 'cut', end = organ(ctx, x, ground, -Math.PI / 2, r.bend, long * (cut ? 0.92 : 1), wide, GREEN);
  ctx.save(); ctx.translate(end.x, end.y); ctx.rotate(end.a + Math.PI / 2);
  const half = wide / 2;
  if (cut) { ctx.fillStyle = '#d9f5c8'; ctx.fillRect(-half, -2, wide, 4); }
  if (s.part === 'block') { ctx.fillStyle = 'rgba(255,212,121,0.9)'; ctx.fillRect(-half - 1, -wide * 0.75, half + 1, wide * 0.72); }
  if (s.part === 'lamp') {
    if (s.tip === 'cap') { ctx.fillStyle = '#05090f'; ctx.strokeStyle = faint; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-half - 4, -half - 6, wide + 8, wide * 1.3, 6); ctx.fill(); ctx.stroke(); }
    if (s.tip === 'sleeve') { ctx.fillStyle = '#05090f'; ctx.strokeStyle = faint; ctx.lineWidth = 2; ctx.beginPath(); ctx.rect(-half - 4, wide * 0.75, wide + 8, wide * 1.6); ctx.fill(); ctx.stroke(); }
    if (s.tip === 'jelly') { ctx.fillStyle = gold; ctx.fillRect(-half, wide * 0.45, wide, 7); }
    if (s.tip === 'shade') { ctx.fillStyle = '#fff'; ctx.fillRect(-half - 6, wide * 0.45, half + 6, 5); }
    if (s.tip === 'lit') { ctx.fillStyle = '#fff'; ctx.fillRect(0, wide * 0.45, half + 6, 5); }
  }
  ctx.restore();
  ctx.fillStyle = '#5b3a1e'; ctx.fillRect(0, ground, w, h - ground); line([[0, ground], [w, ground]], '#8a6238', 2);
  if (s.part === 'block') { box(w * 0.7, h * 0.32, 14, 14, gold, 2); label(T('jelly', 'agar'), w * 0.7 + 21, h * 0.32 + 8, ink, 'left', 13); }
}

export function mount(root) {
  return experiment(root, {
    id: 'plant-tropisms',
    fields: [
      choice('part', L('Experiment', 'Percobaan'), { lamp: L('a seedling and a lamp', 'kecambah dan lampu'), block: L('blocks of jelly with auxin', 'balok agar berisi auksin'), turn: L('a seedling laid flat', 'kecambah yang direbahkan') }),
      { ...choice('tip', L('Seedling', 'Kecambah'), TIPS), visible: is('lamp') }, { ...choice('light', L('Light', 'Cahaya'), LAMPS), visible: is('lamp') },
      { ...choice('jelly', L('Jelly', 'Agar'), JELLIES), visible: is('block') }, { ...range('dose', L('Auxin in the jelly (µg/L)', 'Auksin di dalam agar (µg/L)'), 0, 200, 5, 50), format: String, visible: (s) => s.part === 'block' && s.jelly === 'known' },
      { ...choice('plant', L('Seedling laid flat', 'Kecambah yang direbahkan'), PLANTS), visible: is('turn') },
    ],
    timeline: { seconds: 10, initial: 0, keep: ['tip', 'light', 'jelly', 'dose', 'plant'], label: L('Time', 'Waktu'), visible: (s) => s.part !== 'block' },
    model: (s, f) => ({ lamp, block, turn: turned })[s.part](s, f),
    draw,
    describe: (s, r) => [[T('Time: ', 'Waktu: ') + one(r.t) + T(' h', ' jam'), ink], ...(s.part === 'turn'
      ? [[T('Shoot: ', 'Batang: ') + one(r.shoot) + T('° upwards', '° ke atas'), GREEN], [T('Root: ', 'Akar: ') + one(-r.root) + T('° downwards', '° ke bawah'), ROOT], [T('Grown: shoot ', 'Bertambah: batang ') + one(r.grown) + T(' mm, root ', ' mm, akar ') + one(r.rootGrown) + ' mm', mint]]
      : [[T('Bend: ', 'Bengkok: ') + one(r.bend) + '°', gold], [s.part === 'lamp' ? T('Grown: ', 'Bertambah: ') + one(r.grown) + ' mm' : T('Auxin in the jelly: ', 'Auksin di dalam agar: ') + (r.known ? s.dose + ' µg/L' : '?'), mint]])],
    note: (s) => ({
      lamp: L('Young grass seedlings, seen from the side. The film lasts three hours. The plate is thin mica: nothing can pass through it. Jelly lets dissolved substances through.', 'Kecambah rumput muda dilihat dari samping. Film berlangsung tiga jam. Pelatnya mika tipis: tidak ada yang dapat menembusnya. Agar dapat dilewati zat terlarut.'),
      block: L('The tip of the seedling is cut off and a block of jelly is put on the left half. The angle is read after 90 minutes in the dark. Other blocks first stood under half a tip for a while.', 'Ujung kecambah dipotong lalu balok agar diletakkan di separuh kiri. Sudutnya dibaca setelah 90 menit di tempat gelap. Balok lain sebelumnya diletakkan di bawah separuh ujung selama beberapa waktu.'),
      turn: L('A seedling with a shoot and a root is laid flat in the dark. The film lasts six hours.', 'Kecambah dengan batang dan akar direbahkan di tempat gelap. Film berlangsung enam jam.'),
    })[s.part],
    lab: {
      title: L('How a plant finds its direction', 'Cara tumbuhan menemukan arahnya'),
      predict: L('A seedling is lit from the right, but its tip wears a dark cap. The rest of it is in the light. Will it bend?', 'Kecambah disinari dari kanan, tetapi ujungnya memakai tudung gelap. Bagian lainnya terkena cahaya. Apakah kecambah itu membengkok?'),
      procedure: [
        L('Lamp on the right, time 100%: record every seedling. Which part feels the light? Which part bends?', 'Lampu di kanan, waktu 100%: catat setiap kecambah. Bagian mana yang merasakan cahaya? Bagian mana yang membengkok?'),
        L('Compare the jelly and the two plates. What travels down from the tip, and on which side?', 'Bandingkan agar dan kedua pelat. Apa yang turun dari ujung, dan di sisi mana?'),
        L('Blocks of jelly: record 0, 25, 50, 75 and 100 µg/L of auxin, then 150 and 200. How far is the graph straight?', 'Balok agar: catat auksin 0, 25, 50, 75, dan 100 µg/L, lalu 150 dan 200. Sampai mana grafiknya lurus?'),
        L('Record the three blocks that stood under half a tip. Find the auxin in each from your graph.', 'Catat ketiga balok yang diletakkan di bawah separuh ujung. Tentukan auksin di masing-masing dari grafikmu.'),
        L('Add the auxin of the shaded and the lit half and compare it with two dark halves. Was new auxin made, or did it move?', 'Jumlahkan auksin separuh teduh dan separuh terang, lalu bandingkan dengan dua paruh di tempat gelap. Apakah auksin baru dibuat, atau auksinnya berpindah?'),
        L('A seedling laid flat: record all four at 50 and 100%. Which part of the root feels gravity? What does the slow turning show?', 'Kecambah yang direbahkan: catat keempatnya pada 50 dan 100%. Bagian akar mana yang merasakan gravitasi? Apa yang ditunjukkan oleh putaran pelan?'),
      ],
      columns: [['what', L('Seedling or block', 'Kecambah atau balok')], ['light', L('Light', 'Cahaya')], ['time', L('Time (h)', 'Waktu (jam)'), one], ['dose', L('Auxin (µg/L)', 'Auksin (µg/L)')], ['bend', L('Bend of the shoot (°)', 'Bengkok batang (°)'), one], ['root', L('Root, downwards (°)', 'Akar, ke bawah (°)'), one], ['grown', L('Shoot grown (mm)', 'Batang bertambah (mm)'), one]].map(([key, name, show = String]) => ({ ...column(key, name), format: (v) => (typeof v === 'number' ? show(v) : v) })),
      graph: { x: 'dose', y: 'bend' },
      measure: (s, r) => (s.part === 'lamp' ? { what: say(TIPS[s.tip]), light: say(LAMPS[s.light]), time: r.t, dose: none, bend: r.bend, root: none, grown: r.grown }
        : s.part === 'block' ? { what: say(JELLIES[s.jelly]), light: say(LAMPS.none), time: r.t, dose: r.known ? s.dose : '?', bend: r.bend, root: none, grown: none }
          : { what: say(PLANTS[s.plant]), light: say(LAMPS.none), time: r.t, dose: none, bend: r.shoot, root: -r.root, grown: r.grown }),
      conclude: L('Explain with your numbers how light on one side makes a shoot bend, and why the same substance bends a root the other way.', 'Jelaskan dengan angkamu bagaimana cahaya dari satu sisi membengkokkan batang, dan mengapa zat yang sama membengkokkan akar ke arah sebaliknya.'),
    },
  });
}
