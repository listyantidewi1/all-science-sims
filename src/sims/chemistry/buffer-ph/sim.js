import { mix } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, rose, ink, faint } from '../../../lib/experiment.js';

const NAMES = { acetate: L('acetic acid and acetate', 'asam asetat dan asetat'), phosphate: L('H₂PO₄⁻ and HPO₄²⁻', 'H₂PO₄⁻ dan HPO₄²⁻'), ammonia: L('NH₄⁺ and NH₃', 'NH₄⁺ dan NH₃'), x: L('X, an acid and its salt', 'X, suatu asam dan garamnya') };
const PARTNERS = { acetate: ['CH₃COOH', 'CH₃COO⁻'], phosphate: ['H₂PO₄⁻', 'HPO₄²⁻'], ammonia: ['NH₄⁺', 'NH₃'], x: ['HX', 'X⁻'] };
const say = (v) => T(v.en, v.id), dose = (v) => v === 0 ? T('nothing', 'tidak ada') : fmt(Math.abs(v), 1) + ' mL ' + (v > 0 ? 'NaOH' : 'HCl');
const INDICATOR = [[0, 214, 40, 57], [3, 240, 110, 50], [5, 245, 200, 60], [7, 90, 190, 90], [9, 50, 150, 190], [11, 60, 80, 190], [14, 110, 50, 160]];
const tint = (pH) => { const v = Math.min(14, Math.max(0, pH)), i = Math.max(1, INDICATOR.findIndex(([at]) => at >= v)), [a, ...from] = INDICATOR[i - 1], [b, ...to] = INDICATOR[i]; return `rgb(${from.map((c, k) => Math.round(c + (to[k] - c) * (v - a) / (b - a))).join(',')})`; };

function draw({ w, h, line, box, label, ctx }, s, r) {
  const wide = Math.min(150, w * 0.32), top = h * 0.3, bottom = h * 0.82;
  const beaker = (x, pH, name) => {
    ctx.globalAlpha = 0.8; box(x + 3, top + (bottom - top) * (0.25 - Math.abs(s.added) * 0.006), wide - 6, (bottom - top) * (0.75 + Math.abs(s.added) * 0.006) - 3, tint(pH), 4); ctx.globalAlpha = 1;
    line([[x, top], [x, bottom], [x + wide, bottom], [x + wide, top]], ink, 3); line([[x + wide * 0.5, h * 0.17], [x + wide * 0.5, bottom - 20]], '#c9d6e4', 5);
    box(x + wide * 0.5 - 46, h * 0.04, 92, h * 0.13, '#0a1420'); label('pH ' + fmt(pH, 2), x + wide * 0.5, h * 0.105, gold, 'center', 17); label(name, x + wide / 2, bottom + 16, ink, 'center', 14);
  };
  const gap = w * 0.03, left = w < 480 ? 6 : w * 0.08; beaker(left, r.water, T('pure water', 'air murni')); beaker(left + wide + gap, r.pH, T('buffer', 'penyangga'));
  const x = left + 2 * (wide + gap) + gap, room = w - x - 8, bar = Math.min(34, room * 0.34), full = bottom - top, one = (k, v, color) => { const u = x + room * (k ? 0.75 : 0.25) - bar / 2; line([[u - 3, bottom], [u + bar + 3, bottom]], faint, 2); box(u, bottom - full * v / r.all, bar, full * v / r.all, color, 3); label(PARTNERS[s.pair][k], u + bar / 2, bottom + 16 + (w < 480 ? k * 16 : 0), color, 'center', w < 480 ? 12 : 14); };
  one(0, r.acid, rose); one(1, r.base, blue); label(T('left over', 'tersisa'), x + room / 2, top - 14, faint, 'center', 13);
}

export function mount(root) {
  return experiment(root, {
    id: 'buffer-ph', model: mix, draw,
    fields: [
      choice('pair', L('Acid and its partner', 'Asam dan pasangannya'), NAMES),
      { key: 'strength', label: L('Both together (mol/L)', 'Keduanya bersama (mol/L)'), value: '0.1', options: ['0.02', '0.1', '0.5'].map((v) => ({ value: v, label: L(v, v.replace('.', ',')) })) },
      { ...range('share', L('Share of the base partner (%)', 'Bagian pasangan basa (%)'), 0, 100, 5, 50), format: String },
      { ...range('added', L('Added to both beakers (1 mol/L)', 'Ditambahkan ke kedua gelas (1 mol/L)'), -20, 20, 0.5, 0), format: dose },
    ],
    describe: (s, r) => [[T('Buffer: pH ', 'Penyangga: pH ') + fmt(r.pH, 2), gold], [T('Pure water: pH ', 'Air murni: pH ') + fmt(r.water, 2), ink]],
    note: L('Each beaker starts with 100 mL. Move the last slider to the left to add hydrochloric acid, to the right to add sodium hydroxide, always the same amount to both. An indicator colours the liquids. The bars show how much of the acid (red) and of its base partner (blue) is there now.', 'Setiap gelas mulai dengan 100 mL. Geser slider terakhir ke kiri untuk menambah asam klorida, ke kanan untuk natrium hidroksida, selalu sama banyak ke keduanya. Indikator mewarnai cairannya. Batang menunjukkan berapa banyak asam (merah) dan pasangan basanya (biru) sekarang.'),
    lab: {
      title: L('A liquid that defends its pH', 'Cairan yang mempertahankan pH-nya'),
      predict: L('2 mL of acid turn pure water from pH 7 to 1.7. What will the same 2 mL do to the buffer: less, equally much or nothing?', '2 mL asam mengubah air murni dari pH 7 menjadi 1,7. Apa pengaruh 2 mL yang sama pada penyangga: lebih sedikit, sama besar, atau tidak ada?'),
      procedure: [
        L('Acetic acid and acetate, 0.1 mol/L, 50%. Record nothing added, then 1, 2, 3, 4, 5 and 6 mL HCl. When does the defence break down? Look at the bars.', 'Asam asetat dan asetat, 0,1 mol/L, 50%. Catat tanpa tambahan, lalu 1, 2, 3, 4, 5, dan 6 mL HCl. Kapan pertahanannya runtuh? Lihat batangnya.'),
        L('Do the same with NaOH. Which partner is used up now?', 'Lakukan hal yang sama dengan NaOH. Pasangan mana yang habis sekarang?'),
        L('Add 4 mL HCl at 0.02, 0.1 and 0.5 mol/L. What does a more concentrated buffer do better? Is its own pH different?', 'Tambahkan 4 mL HCl pada 0,02; 0,1; dan 0,5 mol/L. Apa kelebihan penyangga yang lebih pekat? Apakah pH awalnya berbeda?'),
        L('Nothing added: record a share of 10, 25, 50, 75 and 90% at 0.5 mol/L. By how much does the pH change from 50% to 90%?', 'Tanpa tambahan: catat bagian 10, 25, 50, 75, dan 90% pada 0,5 mol/L. Berapa perubahan pH dari 50% ke 90%?'),
        L('Find the pKa of X with a single measurement. Which share do you choose, and why?', 'Tentukan pKa X dengan satu pengukuran saja. Bagian berapa yang kamu pilih, dan mengapa?'),
      ],
      columns: [{ ...column('name', L('Pair', 'Pasangan')), format: String }, { ...column('strength', L('Together (mol/L)', 'Bersama (mol/L)')), format: (v) => fmt(v, 2) }, { ...column('share', L('Base partner (%)', 'Pasangan basa (%)')), format: String }, { ...column('added', L('Added (mL, − acid, + base)', 'Ditambahkan (mL, − asam, + basa)')), format: (v) => fmt(v, 1).replace('-', '−') }, { ...column('pH', L('pH of the buffer', 'pH penyangga')), format: (v) => fmt(v, 2) }, { ...column('water', L('pH of the water', 'pH air')), format: (v) => fmt(v, 2) }],
      graph: { x: 'added', y: 'pH' },
      measure: (s, r) => ({ name: PARTNERS[s.pair].join(' / '), strength: Number(s.strength), share: s.share, added: s.added, pH: r.pH, water: r.water }),
      conclude: L('Where does the added acid go in a buffer? Which two things must you know to make a buffer with a wanted pH, and which decides how much it can take?', 'Ke mana asam yang ditambahkan pergi dalam penyangga? Dua hal apa yang harus diketahui untuk membuat penyangga dengan pH tertentu, dan apa yang menentukan daya tahannya?'),
    },
  });
}
