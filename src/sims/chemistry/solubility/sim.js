import { dissolve } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, ink, faint } from '../../../lib/experiment.js';

const SOLUTE = { KNO3: L('Potassium nitrate (KNO₃)', 'Kalium nitrat (KNO₃)'), NaCl: L('Table salt (NaCl)', 'Garam dapur (NaCl)'), Sugar: L('Sugar', 'Gula'), x: L('Unknown crystals X', 'Kristal X yang belum dikenal') };

/** Crystals that have settled on the line y, layer by layer. */
function heap(box, x, y, grams, wide) {
  const n = Math.min(260, Math.ceil(grams * 0.6)), a = 7, perRow = Math.floor(wide / a);
  for (let i = 0; i < n; i++) { const row = Math.floor(i / perRow), count = Math.min(perRow, n - row * perRow); box(x + (i % perRow - count / 2) * a + ((i * 7) % 3 - 1) * 0.6, y - (row + 1) * a * 0.8, a - 1, a - 1, i % 3 ? '#f4f8ff' : '#cfdcec', 1.5); }
}
function draw({ w, h, line, dot, box, label }, s, r) {
  const l = w * 0.08, e = w * 0.46, b = h * 0.86, top = b - h * (0.24 + 0.36 * s.water / 200), hot = s.temp / 100;
  box(l, top, e - l, b - top, `rgba(56,160,240,${(0.28 + 0.2 * r.dissolved / (r.limit || 1)).toFixed(2)})`, 0);
  if (s.test === 'look' && r.solid > 0.05) heap(box, (l + e) / 2, b - 3, r.solid, (e - l) * 0.88);
  line([[l, h * 0.12], [l, b], [e, b], [e, h * 0.12]], '#c9d6e4', 3); label(s.water + ' g ' + T('water', 'air'), (l + e) / 2, h * 0.93, faint, 'center', 14);
  const u = l + (e - l) * 0.8; box(u - 5, h * 0.06, 10, b - h * 0.16, '#1c2c40', 5); const base = b - h * 0.1, high = base - h * 0.09; box(u - 3, base - high * hot, 6, high * hot + 3, '#ff93a5', 3); dot(u, base, 8, '#ff93a5'); label(s.temp + ' °C', u - 14, h * 0.07, ink, 'right', 16);
  const x = w * 0.75;
  if (s.test === 'look') {
    box(x - w * 0.12, h * 0.5, w * 0.24, h * 0.2, '#24364d', 6); label(T('added', 'dimasukkan'), x, h * 0.42, faint, 'center', 14); label(s.added + ' g', x, h * 0.6, ink, 'center', 20); return;
  }
  // The crystals have been filtered off and dried.
  const pan = h * 0.52; line([[x - w * 0.17, pan], [x + w * 0.17, pan]], '#aab8c8', 6); box(x - w * 0.14, pan + 6, w * 0.28, h * 0.19, '#24364d', 6); box(x - w * 0.11, pan + 14, w * 0.22, h * 0.12, '#062617', 4);
  label(fmt(r.solid, 1) + ' g', x, pan + 14 + h * 0.06, mint, 'center', 18); label(T('filtered and dried', 'disaring, dikeringkan'), x, h * 0.78, faint, 'center', 13); if (r.solid > 0.05) heap(box, x, pan - 4, r.solid, w * 0.3);
}

export function mount(root) {
  const name = (s) => T(SOLUTE[s.solute].en, SOLUTE[s.solute].id);
  return experiment(root, {
    id: 'solubility', model: dissolve, draw,
    fields: [
      choice('solute', L('Crystals', 'Kristal'), SOLUTE),
      range('temp', L('Temperature (°C)', 'Suhu (°C)'), 0, 90, 5, 20, '°C'),
      range('added', L('Crystals added (g)', 'Kristal yang dimasukkan (g)'), 0, 400, 5, 20, 'g'),
      range('water', L('Water (g)', 'Air (g)'), 50, 200, 50, 100, 'g'),
      choice('test', L('Test', 'Uji'), { look: L('Stir and look', 'Aduk dan amati'), weigh: L('Filter, dry and weigh what is left', 'Saring, keringkan, dan timbang sisanya') }),
    ],
    describe: (s, r) => [[name(s), ink], [r.solid > 0.05 ? s.test === 'weigh' ? T('Left over: ', 'Sisa: ') + fmt(r.solid, 1) + ' g' : T('Crystals are left at the bottom', 'Ada kristal tersisa di dasar') : s.added ? T('Everything has dissolved', 'Semuanya larut') : T('Only water so far', 'Baru air saja'), r.solid > 0.05 ? gold : blue]],
    note: (s) => s.solute === 'x' ? L('X is one of these. Grams that dissolve in 100 g of water at 20 °C and at 80 °C: table salt 36 and 38, potassium chloride 34 and 51, ammonium chloride 37 and 66.', 'X adalah salah satu dari ini. Gram yang larut dalam 100 g air pada 20 °C dan 80 °C: garam dapur 36 dan 38, kalium klorida 34 dan 51, amonium klorida 37 dan 66.')
      : L('The sim waits until nothing changes any more; real crystals need stirring and time. When a solution cools, the extra crystals appear at once here. Published values are used.', 'Sim menunggu sampai tidak ada lagi yang berubah; kristal sungguhan perlu diaduk dan perlu waktu. Saat larutan mendingin, kristal kelebihannya langsung muncul di sini. Nilainya diambil dari data terbitan.'),
    lab: {
      title: L('How much can water dissolve?', 'Berapa banyak yang bisa dilarutkan air?'),
      predict: L('100 g of water at 20 °C. Which dissolves more: table salt or potassium nitrate? And at 60 °C?', '100 g air pada 20 °C. Mana yang larut lebih banyak: garam dapur atau kalium nitrat? Dan pada 60 °C?'),
      procedure: [
        L('Potassium nitrate, 20 °C, 100 g of water: add crystals until some stay at the bottom. Then filter, dry and weigh. Dissolved = added − left over.', 'Kalium nitrat, 20 °C, 100 g air: masukkan kristal sampai ada yang tersisa di dasar. Lalu saring, keringkan, dan timbang. Yang larut = yang dimasukkan − sisanya.'),
        L('Repeat at 0, 40 and 60 °C and draw a curve in your notebook. Add enough each time, so that some crystals are left.', 'Ulangi pada 0, 40, dan 60 °C dan gambar kurvanya di buku. Masukkan cukup banyak setiap kali supaya ada kristal tersisa.'),
        L('Do the same with table salt. How do the two curves differ?', 'Lakukan hal yang sama dengan garam dapur. Apa beda kedua kurvanya?'),
        L('Dissolve 100 g of potassium nitrate at 60 °C, then cool to 20 °C. Predict from your curve how many crystals appear, then weigh them.', 'Larutkan 100 g kalium nitrat pada 60 °C, lalu dinginkan ke 20 °C. Ramalkan dari kurvamu berapa banyak kristal yang muncul, lalu timbang.'),
        L('Double the water. What happens to the amount that dissolves? Then find out what X is.', 'Gandakan airnya. Apa yang terjadi pada jumlah yang larut? Lalu cari tahu apa X itu.'),
      ],
      columns: [{ ...column('what', L('Crystals', 'Kristal')), format: String }, column('temp', L('Temperature (°C)', 'Suhu (°C)'), 0), column('water', L('Water (g)', 'Air (g)'), 0), column('added', L('Added (g)', 'Dimasukkan (g)'), 0), column('left', L('Left over (g)', 'Sisa (g)'), 1)],
      graph: { x: 'temp', y: 'left' },
      measure: (s, r) => ({ what: name(s), temp: s.temp, water: s.water, added: s.added, left: s.test === 'weigh' ? r.solid : r.solid > 0.05 ? T('some', 'ada') : T('none', 'tidak ada') }),
      conclude: L('How do temperature and the amount of water change what can dissolve? Which substance would you choose to grow crystals by cooling, and why?', 'Bagaimana suhu dan jumlah air mengubah yang bisa larut? Zat mana yang kamu pilih untuk menumbuhkan kristal dengan pendinginan, dan mengapa?'),
    },
  });
}
