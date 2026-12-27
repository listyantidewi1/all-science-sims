import { change } from './model.js';
import { experiment, L, T, fmt, choice, column, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';

const CARD = { ice: L('Ice melts', 'Es mencair'), paper: L('Paper burns', 'Kertas terbakar'), rust: L('Iron rusts', 'Besi berkarat'), sugar: L('Sugar dissolves in water', 'Gula larut dalam air'), cake: L('A cake bakes', 'Kue dipanggang'), glass: L('Glass breaks', 'Kaca pecah'), milk: L('Milk turns sour', 'Susu menjadi asam'), boil: L('Water boils', 'Air mendidih'), wood: L('Wood is cut', 'Kayu dipotong'), fire: L('A sparkler burns', 'Kembang api menyala') };
const SIGN = { shape: L('new shape or state', 'bentuk atau wujud baru'), light: L('light and heat', 'cahaya dan panas'), gas: L('gas or bubbles', 'gas atau gelembung'), colour: L('new colour', 'warna baru'), gone: L('sugar no longer visible', 'gula tidak terlihat lagi'), smell: L('new smell', 'bau baru'), lumps: L('lumps', 'gumpalan') };
const BACK = { ice: L('In the freezer it is ice again.', 'Di freezer menjadi es lagi.'), paper: L('Ash and smoke do not become paper.', 'Abu dan asap tidak menjadi kertas.'), rust: L('Drying and rubbing give no iron back.', 'Dikeringkan dan digosok, besi tidak kembali.'), sugar: L('Let the water evaporate: sugar again.', 'Biarkan airnya menguap: gula lagi.'), cake: L('Cooling does not give dough again.', 'Didinginkan pun tidak menjadi adonan.'), glass: L('The pieces do not join again.', 'Pecahannya tidak menyatu lagi.'), milk: L('Boiling does not make it fresh again.', 'Dididihkan pun tidak segar lagi.'), boil: L('On a cold lid it is water again.', 'Di tutup yang dingin menjadi air lagi.'), wood: L('The pieces do not grow together.', 'Potongannya tidak menyatu lagi.'), fire: L('The white powder does not burn again.', 'Serbuk putihnya tidak menyala lagi.') };
const ATOM = { H: ['#f4f8ff', 0.62], O: ['#ef4b5c', 1], C: ['#59677a', 1], N: ['#a78bfa', 1.05], F: ['#d98a4a', 1.15], S: ['#e9c46a', 1.1], M: ['#8bd3a5', 1.15] };
const ATOMS = { H: L('hydrogen', 'hidrogen'), O: L('oxygen', 'oksigen'), C: L('carbon', 'karbon'), N: L('sodium', 'natrium'), F: L('iron', 'besi'), S: L('silicon', 'silikon'), M: L('magnesium', 'magnesium') };

/** One molecule as touching balls: heavy atoms in the middle, hydrogen around them. */
function molecule(dot, atoms, x, y, size, turn) {
  const list = [...atoms].sort((a, b) => ATOM[b][1] - ATOM[a][1] || (a === 'C' ? -1 : 1)), n = list.length;
  const places = atoms === 'HOH' ? [[0, 0], [-0.78, 0.62], [0.78, 0.62]] : atoms === 'OCO' ? [[0, 0], [-1.35, 0], [1.35, 0]] : n === 1 ? [[0, 0]] : n === 2 ? [[-0.65, 0], [0.65, 0]] : list.map((_, i) => { const r = 0.78 * Math.sqrt(i + 0.3), a = i * 2.39996; return [r * Math.cos(a), r * Math.sin(a)]; });
  const order = atoms === 'HOH' ? ['O', 'H', 'H'] : atoms === 'OCO' ? ['C', 'O', 'O'] : list;
  places.map((p, i) => [p, order[i]]).reverse().forEach(([[u, v], name]) => dot(x + size * (u * Math.cos(turn) - v * Math.sin(turn)), y + size * (u * Math.sin(turn) + v * Math.cos(turn)), size * 0.8 * ATOM[name][1], ATOM[name][0], 'rgba(0,0,0,.45)', 1));
}
const columns = (list) => list.length <= 2 ? list.length : list.length <= 4 ? 2 : 3, room = (list) => list.some((m) => m.length > 9) ? Math.max(10, 9 * columns(list)) : 15.5;
function crowd(dot, list, form, l, t, r, b, size) {
  const n = list.length, cols = columns(list), rows = Math.ceil(n / cols), tight = form === 'solid' ? 0.8 : form === 'gas' ? 1 : 0.84, dx = (r - l) / cols * tight, dy = Math.min((b - t) / rows, 1.3 * (r - l) / cols) * tight;
  list.forEach((m, i) => { const c = i % cols, row = Math.floor(i / cols), loose = form === 'solid' || form === 'split' ? 0 : form === 'gas' ? 0.13 : 0.1; molecule(dot, m, (l + r) / 2 + dx * (c - (cols - 1) / 2 + loose * Math.sin(i * 7)) + (form === 'split' ? (c < cols / 2 - 0.01 ? -1 : 1) * (r - l) * 0.05 : 0), (t + b) / 2 + dy * (row - (rows - 1) / 2 + loose * Math.cos(i * 5)), size, form === 'solid' || form === 'split' ? 0 : i * 1.9); });
}

function scene({ ctx, line, dot, box }, key, x, y, k, f) { // k: size of the picture; f: how far the change has come
  const puff = (n, c, up = 60) => { for (let i = 0; i < n; i++) { const u = (i / n + f * 3) % 1; ctx.globalAlpha = 0.6 * (1 - u); dot(x + k * 16 * Math.sin(i * 2.3 + f * 6), y - k * (18 + u * up), k * 5, c); ctx.globalAlpha = 1; } };
  const mix = (a, b) => 'rgb(' + a.map((v, i) => Math.round(v + (b[i] - v) * f)) + ')', on = f > 0 && f < 1, pot = (fill, top) => { box(x - k * 34, y + k * (34 - top), k * 68, k * top, fill, 3); line([[x - k * 36, y - k * 30], [x - k * 36, y + k * 35], [x + k * 36, y + k * 35], [x + k * 36, y - k * 30]], '#c9d6e4', 3); };
  if (key === 'ice') { const a = k * 50 * (1 - 0.97 * f); ctx.beginPath(); ctx.ellipse(x, y + k * 32, k * (6 + 50 * f), k * (2 + 7 * f), 0, 0, 7); ctx.fillStyle = 'rgba(80,165,245,.8)'; ctx.fill(); box(x - a / 2, y + k * 32 - a, a, a, '#d3efff', 4); }
  else if (key === 'paper') { const a = k * 62 * (1 - f); box(x - k * 25, y + k * 32 - a, k * 50, a, '#f5f1e6', 1); if (on) { for (const i of [-1, 0, 1]) { ctx.beginPath(); ctx.ellipse(x + i * k * 14, y + k * 28 - a, k * 9, k * (15 + 4 * Math.sin(f * 90 + i)), 0, 0, 7); ctx.fillStyle = i ? '#ff8a3d' : '#ffd479'; ctx.fill(); } puff(5, '#9aa7b5'); } ctx.beginPath(); ctx.ellipse(x, y + k * 34, k * 34 * f, k * 6 * f, 0, 0, 7); ctx.fillStyle = '#4c5663'; ctx.fill(); }
  else if (key === 'rust') { box(x - k * 46, y - k * 9, k * 84, k * 18, '#93a1b3', 3); box(x + k * 34, y - k * 20, k * 12, k * 40, '#93a1b3', 3); for (let i = 0; i < Math.round(f * 26); i++) dot(x - k * 42 + k * ((i * 37) % 84), y + k * (((i * 13) % 15) - 7), k * (3 + i % 3), i % 2 ? '#b0541e' : '#c96a2b'); }
  else if (key === 'sugar') { pot('rgba(80,165,245,.5)', 50); const a = k * 22 * (1 - f); if (a > 1) box(x - a / 2, y + k * 33 - a, a, a, '#fbf6ea', 3); }
  else if (key === 'cake') { box(x - k * 38, y + k * 8, k * 76, k * 28, '#6b7a8d', 4); box(x - k * 34, y + k * (8 - 28 * f), k * 68, k * (14 + 28 * f), mix([250, 236, 190], [170, 100, 45]), 10); if (on) puff(4, '#dbe9f7', 40); }
  else if (key === 'glass') { const d = k * 9 * f; for (const [q, u, v] of [[[[-24, -34], [2, -34], [-6, 4], [-22, 34]], -1, 0], [[[2, -34], [24, -34], [22, 34], [6, 10], [-6, 4]], 1, -0.4], [[[-6, 4], [6, 10], [22, 34], [-22, 34]], 0.1, 1]]) { ctx.beginPath(); q.forEach(([a, b], i) => ctx[i ? 'lineTo' : 'moveTo'](x + k * a + u * d, y + k * b + v * d)); ctx.closePath(); ctx.fillStyle = 'rgba(165,230,250,.6)'; ctx.fill(); if (f > 0) { ctx.strokeStyle = '#eafaff'; ctx.lineWidth = 1.5; ctx.stroke(); } } }
  else if (key === 'milk') { pot(mix([252, 252, 250], [247, 240, 205]), 52); for (let i = 0; i < Math.round(f * 11); i++) dot(x - k * 28 + k * ((i * 23) % 56), y - k * 8 + k * ((i * 17) % 36), k * 5, '#fffdf2', '#d9cf9f', 1.5); }
  else if (key === 'boil') { pot('rgba(80,165,245,.5)', 52 - 20 * f); if (on) { for (let i = 0; i < 9; i++) dot(x - k * 28 + k * i * 7, y + k * 32 - k * (((i * 0.37 + f * 14) % 1) * 28), k * 3.5, null, '#e4f3ff', 1.5); puff(5, '#dbe9f7'); } }
  else if (key === 'wood') { const d = k * 12 * f; for (const i of [-1, 1]) { const l = i < 0 ? x - k * 44 - d : x + d; box(l, y - k * 13, k * 44, k * 28, '#a86f2d', 2); for (const v of [-5, 4]) line([[l + 4, y + k * v], [l + k * 40, y + k * v]], '#7a4b18', 1.5); } }
  else { const top = y - k * 34; line([[x, y + k * 40], [x, top]], '#9aa7b5', 3); const at = top + k * 50 * f; line([[x, top], [x, at]], '#f0f3f6', 7); line([[x, at], [x, top + k * 50]], '#59677a', 7); if (on) for (let i = 0; i < 16; i++) { const a = i * 0.3927 + f * 50, z = k * (14 + 12 * Math.abs(Math.sin(i * 3 + f * 70))); line([[x, at], [x + z * Math.cos(a), at + z * Math.sin(a)]], i % 2 ? '#ffd479' : '#fff6d8', 2); } }
}

function draw(g, s, r) {
  const { w, h, line, arrow, dot, box, label } = g;
  if (s.test === 'atoms') {
    const t = h * 0.1, b = h * 0.8, m = w / 2, a = r.before.join(''); box(8, t, m - 24, b - t, '#0b1a2c', 8); box(m + 16, t, m - 24, b - t, '#0b1a2c', 8);
    label(T('before', 'sebelum'), 8 + (m - 24) / 2, h * 0.05, ink, 'center', 15); label(T('after', 'sesudah'), m + 16 + (m - 24) / 2, h * 0.05, ink, 'center', 15); arrow(m - 12, (t + b) / 2, m + 12, (t + b) / 2, ink, 2.5);
    const size = (m - 36) / Math.max(room(r.before), room(r.after)); // the same scale on both sides
    crowd(dot, r.before, r.form[0], 14, t + 6, m - 22, b - 6, size); if (r.done) crowd(dot, r.after, r.form[1], m + 22, t + 6, w - 14, b - 6, size); else label('?', m + 16 + (m - 24) / 2, (t + b) / 2, faint, 'center', 34);
    const names = Object.keys(ATOM).filter((n) => a.includes(n)), wide = (w - 16) / names.length; names.forEach((n, i) => { dot(20 + i * wide, h * 0.89, 7 * ATOM[n][1], ATOM[n][0], 'rgba(0,0,0,.45)', 1); label(T(ATOMS[n].en, ATOMS[n].id), 32 + i * wide, h * 0.89, ink, 'left', 14); }); return;
  }
  if (s.test === 'weigh') {
    const k = Math.min(w / 260, h / 230), x = w / 2, y = h * 0.36; scene(g, s.card, x, y, k, r.part); if (s.scale === 'closed') { ctxJar(g, x, y, k); }
    line([[x - k * 70, y + k * 44], [x + k * 70, y + k * 44]], '#aab8c8', 7); box(x - 74, h * 0.72, 148, 48, '#062617', 6); label(fmt(r.mass, 1) + ' g', x, h * 0.72 + 25, mint, 'center', 24); return;
  }
  const k = Math.min(w / 140, h / 150); scene(g, s.card, w / 2, h * 0.5, k, r.part); if (s.test === 'back' && r.done) { label(T('Can it go back?', 'Bisakah kembali?'), w / 2, h * 0.07, faint, 'center', 16); }
}
function ctxJar({ ctx }, x, y, k) { ctx.beginPath(); ctx.roundRect(x - k * 62, y - k * 74, k * 124, k * 116, k * 16); ctx.strokeStyle = '#8fc7f2'; ctx.lineWidth = 3; ctx.stroke(); ctx.fillStyle = 'rgba(120,190,245,.08)'; ctx.fill(); }

export function mount(root) {
  const TEST = { look: L('Look and smell', 'Lihat dan cium'), back: L('Try to get it back', 'Coba kembalikan'), weigh: L('Weigh it', 'Timbang'), atoms: L('Look at the particles', 'Lihat partikelnya') }, SORT = { none: L('Not decided yet', 'Belum memutuskan'), physical: L('Physical change', 'Perubahan fisika'), chemical: L('Chemical change', 'Perubahan kimia') };
  const signs = (r) => r.signs.map((k) => T(SIGN[k].en, SIGN[k].id)).join(', '), verdict = (r) => r.right ? T('Yes. ', 'Benar. ') + (r.chemical ? T('New particles have formed.', 'Terbentuk partikel baru.') : T('The particles are the same.', 'Partikelnya sama.')) : T('Compare the particles once more.', 'Bandingkan lagi partikelnya.');
  return experiment(root, {
    id: 'physical-chemical-change', model: change, draw,
    fields: [
      choice('card', L('Change', 'Perubahan'), CARD), choice('test', L('Test', 'Uji'), TEST),
      { ...choice('scale', L('On the scale', 'Di timbangan'), { open: L('Open dish', 'Wadah terbuka'), closed: L('Closed jar with air', 'Stoples tertutup berisi udara') }), visible: (s) => s.test === 'weigh' },
      choice('sort', L('My decision', 'Keputusanku'), SORT),
    ],
    limit: (s, key) => key === 'card' ? { sort: 'none' } : {},
    timeline: { seconds: 4, initial: 0, keep: ['sort', 'test', 'scale'] },
    describe: (s, r) => {
      if (!r.done) return [[T(CARD[s.card].en, CARD[s.card].id), ink], [T('Play the film to the end', 'Putar film sampai selesai'), faint]];
      const seen = s.test === 'look' ? T('You notice: ', 'Kamu mengamati: ') + signs(r) : s.test === 'back' ? T(BACK[s.card].en, BACK[s.card].id) : s.test === 'weigh' ? T('Before ', 'Sebelum ') + fmt(s.scale === 'open' ? r.open[0] : r.mass, 1) + T(' g, after ', ' g, sesudah ') + fmt(r.mass, 1) + ' g' : T('Compare the molecules on both sides', 'Bandingkan molekul di kedua sisi');
      return [[seen, gold], r.right === null ? [T('Physical or chemical? Decide below.', 'Fisika atau kimia? Putuskan di bawah.'), faint] : [verdict(r), r.right ? mint : rose]];
    },
    note: (s) => s.test === 'atoms' ? L('Only a small part of each substance is shown, in a simple way: the balls stand for atoms, and touching balls belong together. For the cake you see the baking powder, for milk and sugar one molecule of sugar.', 'Hanya sebagian kecil tiap zat yang ditampilkan, dengan cara sederhana: bola mewakili atom, dan bola yang bersentuhan menyatu. Untuk kue terlihat bubuk pengembangnya, untuk susu dan gula satu molekul gula.')
      : s.test === 'weigh' ? L('The masses are typical examples. The closed jar weighs 50 g more because it also holds air. Nothing can get in or out.', 'Massanya adalah contoh yang lazim. Stoples tertutup 50 g lebih berat karena juga berisi udara. Tidak ada yang bisa masuk atau keluar.')
        : L('Never taste or smell unknown substances at school. The film is shorter than the real change: rust needs weeks.', 'Jangan pernah mencicipi atau mencium zat tak dikenal di sekolah. Film lebih singkat daripada perubahan sebenarnya: karat memerlukan berminggu-minggu.'),
    lab: {
      title: L('Is there something new?', 'Adakah zat baru?'),
      predict: L('Water boils and paper burns. Both give off gas. Is something new made in both cases?', 'Air mendidih dan kertas terbakar. Keduanya mengeluarkan gas. Apakah zat baru terbentuk pada keduanya?'),
      procedure: [
        L('Choose a change. Look, then try to get it back. Decide: physical or chemical? Record.', 'Pilih sebuah perubahan. Amati, lalu coba kembalikan. Putuskan: fisika atau kimia? Catat.'),
        L('Do this for all ten changes. Which ones are you not sure about?', 'Lakukan untuk kesepuluh perubahan. Mana yang membuatmu ragu?'),
        L('Weigh rusting, burning paper and boiling water in an open dish. Can the scale tell you which changes are chemical?', 'Timbang besi berkarat, kertas terbakar, dan air mendidih di wadah terbuka. Bisakah timbangan menunjukkan perubahan mana yang kimia?'),
        L('Weigh the same three in a closed jar. What do you find?', 'Timbang ketiganya lagi di stoples tertutup. Apa yang kamu temukan?'),
        L('Now look at the particles of every change and correct your table.', 'Sekarang lihat partikel setiap perubahan dan perbaiki tabelmu.'),
      ],
      columns: ['card', 'test', 'seen', 'sort'].map((key, i) => ({ ...column(key, [L('Change', 'Perubahan'), L('Test', 'Uji'), L('What I found', 'Yang kutemukan'), L('My decision', 'Keputusanku')][i]), format: String })),
      graph: false,
      measure: (s, r) => !r.done ? null : { card: T(CARD[s.card].en, CARD[s.card].id), test: T(TEST[s.test].en, TEST[s.test].id) + (s.test === 'weigh' ? (s.scale === 'open' ? T(', open', ', terbuka') : T(', closed', ', tertutup')) : ''), seen: s.test === 'look' ? signs(r) : s.test === 'back' ? (r.back ? T('comes back', 'bisa kembali') : T('does not come back', 'tidak bisa kembali')) : s.test === 'weigh' ? fmt(s.scale === 'open' ? r.open[0] : r.mass, 1) + T(' g to ', ' g menjadi ') + fmt(r.mass, 1) + ' g' : T('particles compared', 'partikel dibandingkan'), sort: s.sort === 'none' ? '?' : T(SORT[s.sort].en, SORT[s.sort].id) },
      conclude: L('Gas, colour, light, going back, mass: which of these signs can mislead you? What decides in the end?', 'Gas, warna, cahaya, bisa kembali, massa: tanda mana yang bisa menyesatkan? Apa yang akhirnya menentukan?'),
    },
  });
}
