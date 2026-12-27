import { nuclear, ATOMS, perNucleon } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint, grid } from '../../../lib/experiment.js';

const ELEMENT = { H: L('Hydrogen', 'Hidrogen'), He: L('Helium', 'Helium'), Li: L('Lithium', 'Litium'), C: L('Carbon', 'Karbon'), O: L('Oxygen', 'Oksigen'), Al: L('Aluminium', 'Aluminium'), Fe: L('Iron', 'Besi'), Ni: L('Nickel', 'Nikel'), Kr: L('Krypton', 'Kripton'), Sr: L('Strontium', 'Stronsium'), Sn: L('Tin', 'Timah'), Xe: L('Xenon', 'Xenon'), Ba: L('Barium', 'Barium'), Au: L('Gold', 'Emas'), U: L('Uranium', 'Uranium') };
const full = (name) => { const [e, a] = name.split('-'); return L(ELEMENT[e].en + '-' + a, ELEMENT[e].id + '-' + a); };
const EQUATION = { fusion1: 'H-2 + H-3 → He-4 + n', fusion2: 'H-2 + H-2 → He-3 + n', fission1: 'U-235 + n → Ba-141 + Kr-92 + 3 n', fission2: 'U-235 + n → Xe-140 + Sr-94 + 2 n' };

/** A nucleus as a ball of red protons and grey neutrons; `spread` moves them apart. */
function nucleus({ dot }, name, x, y, size, spread = 1) {
  const [Z, A] = name === 'n' ? [0, 1] : ATOMS[name]; let used = 0;
  for (let i = 0; i < A; i++) {
    const a = i * 2.39996, d = A === 1 ? 0 : size * 0.9 * Math.sqrt((i + 0.5)) * spread, proton = Math.floor((i + 1) * Z / A) > used; if (proton) used++;
    dot(x + d * Math.cos(a), y + d * Math.sin(a), size * 0.78, proton ? '#d8485c' : '#9fb0c3');
  }
}
function scale({ box, label, line }, x, y, wide, text, color) { line([[x - wide / 2, y], [x + wide / 2, y]], '#8d9bad', 6); box(x - wide / 2 + 8, y + 7, wide - 16, 34, '#07101c', 5); label(text, x, y + 25, color, 'center', 17); }

function draw(g, s, r) {
  const { ctx, w, h, line, dot, box, label } = g;
  if (s.panel === 'weigh') {
    const [Z, A] = ATOMS[s.atom], wide = Math.min(w * 0.44, 230), y = h * 0.6, size = Math.min(12, h * 0.17 / Math.sqrt(A) / 0.9), a = w * 0.27, b = w * 0.75;
    nucleus(g, s.atom, a, h * 0.33, size * 0.8, 1.6); nucleus(g, s.atom, b, h * 0.36, size);
    label(T('parts, one by one', 'bagian-bagiannya'), a, h * 0.055, ink, 'center', 15); label(T('whole atom', 'atom utuh'), b, h * 0.055, ink, 'center', 15);
    scale(g, a, y, wide, fmt(r.apart, 5) + ' u', gold); scale(g, b, y, wide, fmt(r.whole, 5) + ' u', mint);
    dot(w / 2 - 92, h * 0.86, 6, '#d8485c'); label(Z + ' ' + T('protons', 'proton'), w / 2 - 80, h * 0.86, ink, 'left', 15); dot(w / 2 + 16, h * 0.86, 6, '#9fb0c3'); label(A - Z + ' ' + T('neutrons', 'neutron'), w / 2 + 28, h * 0.86, ink, 'left', 15);
    return;
  }
  if (s.panel === 'reaction') {
    const y = h * 0.4, x = w / 2, f = r.part, fission = s.reaction.startsWith('fission'), size = fission ? Math.min(5.2, w / 95) : Math.min(17, w / 24);
    label(EQUATION[s.reaction], x, h * 0.07, ink, 'center', 17);
    if (f < 0.45) { const near = f / 0.45, [p, q] = r.before, far = w * 0.36 * (1 - near); if (fission) { nucleus(g, p, x, y, size); nucleus(g, q, x - far - size * 13, y, size * 1.6); } else { nucleus(g, p, x - far - size * 0.9, y, size); nucleus(g, q, x + far + size * 0.9, y, size); } }
    else if (f <= 0.6) { const swell = 1 + 0.12 * Math.sin((f - 0.45) / 0.15 * Math.PI * 4); dot(x, y, (fission ? size * 14 : size * 2.7) * swell, 'rgba(255,212,121,.35)'); nucleus(g, fission ? 'U-235' : 'He-4', x, y, size, swell); }
    else {
      const go = (f - 0.6) / 0.4, heavy = r.after.filter((n) => n !== 'n'), light = r.after.length - heavy.length; dot(x, y, 10 + go * w * 0.4, 'rgba(255,212,121,' + 0.22 * (1 - go) + ')');
      if (fission) { nucleus(g, heavy[0], x - size * 6 - go * w * 0.17, y, size); nucleus(g, heavy[1], x + size * 6 + go * w * 0.19, y, size); for (let i = 0; i < light; i++) nucleus(g, 'n', x + (i - (light - 1) / 2) * (20 + go * 70), y - go * h * 0.24 * (i % 2 ? -1 : 1), size * 1.6); }
      // Momentum is conserved: the light neutron leaves faster than the nucleus.
      else { nucleus(g, heavy[0], x - go * w * 0.085, y, size); nucleus(g, 'n', x + size * 2 + go * w * 0.3, y, size); }
    }
    const wide = Math.min(w * 0.45, 230), low = h * 0.74; label(T('before', 'sebelum'), w * 0.26, low - 18, ink, 'center', 15); label(T('after', 'sesudah'), w * 0.75, low - 18, ink, 'center', 15);
    scale(g, w * 0.26, low, wide, fmt(r.m1, 5) + ' u', gold); scale(g, w * 0.75, low, wide, r.done ? fmt(r.m2, 5) + ' u' : '–', mint); return;
  }
  const l = 48, right = w - 16;
  if (s.panel === 'chain') {
    const cx = right - 74, cw = w - 78 - 30, top = h * 0.06, low = h * 0.42;
    box(26, top, cw, low - top, '#16314a', 6);
    for (let i = 0; i < 5; i++) { const u = 26 + cw * (i + 0.5) / 5; box(u - 9, top + 6, 18, low - top - 12, '#3b7d57', 3); if (i < 4) { const v = u + cw / 10; box(v - 5, top - 10, 10, 10 + (low - top - 6) * s.rods / 100, '#8d9bad', 2); } }
    label(T('fuel', 'bahan bakar'), 26 + cw / 2, low + 14, '#7cc79b', 'center', 14); label(T('rods', 'batang'), cx + 72, top + 6, '#b3bfcc', 'right', 14); label(s.rods + '%', cx + 72, top + 26, '#b3bfcc', 'right', 15);
    const t0 = h * 0.55, b = h * 0.91, most = Math.max(120, ...r.fissions), step = [200, 500, 1000, 2000, 5000].find((n) => n >= most) ?? 5000, slot = (right - l) / 11;
    for (let i = 0; i <= 4; i++) { const y = b - (b - t0) * i / 4; line([[l, y], [right, y]], grid, 1); label(fmt(step * i / 4, 0), l - 6, y, faint, 'right', 13); }
    r.fissions.forEach((n, i) => box(l + slot * (i + 0.15), b - (b - t0) * n / step, slot * 0.7, (b - t0) * n / step, i === r.generation ? gold : blue, 2));
    for (let i = 0; i <= 10; i++) label(String(i), l + slot * (i + 0.5), b + 13, faint, 'center', 13);
    label(T('fissions in each generation', 'fisi di setiap generasi'), l, t0 - 16, ink, 'left', 14); return;
  }
  const t0 = h * 0.1, b = h * 0.86, X = (A) => l + (right - l) * A / 245, Y = (e) => b - (b - t0) * e / 9.5, all = Object.keys(ATOMS);
  for (let e = 0; e <= 9; e++) { line([[l, Y(e)], [right, Y(e)]], grid, 1); if (e % 2 === 0) label(String(e), l - 8, Y(e), faint, 'right', 13); }
  for (let A = 0; A <= 240; A += 40) label(String(A), X(A), b + 14, faint, 'center', 13);
  label(T('MeV per nucleon', 'MeV per nukleon'), l, t0 - 16, faint, 'left', 13); label(T('protons + neutrons', 'proton + neutron'), right, b + 32, faint, 'right', 13);
  const main = all.filter((n) => !['He-3', 'H-3'].includes(n)); ctx.globalAlpha = 0.5; line(main.map((n) => [X(ATOMS[n][1]), Y(perNucleon(n))]), blue, 2); ctx.globalAlpha = 1;
  for (const n of all) dot(X(ATOMS[n][1]), Y(perNucleon(n)), n === s.atom ? 7 : 4, n === s.atom ? gold : blue);
}

export function mount(root) {
  const only = (...names) => ({ visible: (s) => names.includes(s.panel) });
  return experiment(root, {
    id: 'nuclear-binding-energy', model: nuclear, draw,
    fields: [
      choice('panel', L('Experiment', 'Percobaan'), { weigh: L('Weigh an atom', 'Timbang sebuah atom'), reaction: L('Weigh a reaction', 'Timbang sebuah reaksi'), chain: L('Chain reaction', 'Reaksi berantai'), curve: L('Curve of all atoms', 'Kurva semua atom') }),
      { ...choice('atom', L('Atom', 'Atom'), Object.fromEntries(Object.keys(ATOMS).map((n) => [n, full(n)]))), value: 'He-4', ...only('weigh', 'curve') },
      { ...choice('reaction', L('Reaction', 'Reaksi'), { fusion1: L('Fusion: H-2 + H-3', 'Fusi: H-2 + H-3'), fusion2: L('Fusion: H-2 + H-2', 'Fusi: H-2 + H-2'), fission1: L('Fission: U-235 into Ba and Kr', 'Fisi: U-235 menjadi Ba dan Kr'), fission2: L('Fission: U-235 into Xe and Sr', 'Fisi: U-235 menjadi Xe dan Sr') }), ...only('reaction') },
      { ...range('rods', L('Control rods pushed in (%)', 'Batang kendali dimasukkan (%)'), 0, 100, 1, 0), format: (v) => v + '%', ...only('chain') },
    ],
    timeline: { seconds: 6, initial: 0, keep: ['rods'], visible: (s) => s.panel === 'reaction' || s.panel === 'chain' },
    describe: (s, r) => s.panel === 'weigh' ? [[T('Parts', 'Bagian') + ': ' + fmt(r.apart, 5) + ' u', gold], [T('Whole atom', 'Atom utuh') + ': ' + fmt(r.whole, 5) + ' u', mint]]
      : s.panel === 'reaction' ? [[T('Before', 'Sebelum') + ': ' + fmt(r.m1, 5) + ' u', gold], [T('After', 'Sesudah') + ': ' + (r.done ? fmt(r.m2, 5) + ' u' : T('not yet', 'belum')), mint]]
        : s.panel === 'chain' ? [[T('Generation', 'Generasi') + ' ' + r.generation + ': ' + fmt(r.fissions[r.generation], 0) + ' ' + T('fissions', 'fisi'), gold], [T('Of 100 neutrons, the rods catch', 'Dari 100 neutron, batang menangkap') + ' ' + fmt(r.where.rods, 0), r.where.rods > 0.5 ? rose : ink]]
          : [[T(full(s.atom).en, full(s.atom).id) + ': ' + fmt(perNucleon(s.atom), 2) + ' ' + T('MeV per nucleon', 'MeV per nukleon'), gold]],
    note: (s) => s.panel === 'weigh' ? L('The parts are weighed as hydrogen atoms and neutrons, so that the electrons are counted on both sides. A missing mass of 1 u stands for 931.5 MeV.', 'Bagian-bagiannya ditimbang sebagai atom hidrogen dan neutron, sehingga elektron terhitung di kedua sisi. Massa yang hilang sebesar 1 u setara 931,5 MeV.')
      : s.panel === 'reaction' ? L('Red: protons. Grey: neutrons. Masses are those of neutral atoms at rest. 1 u stands for 931.5 MeV. Fusion needs more than 100 million degrees.', 'Merah: proton. Abu-abu: neutron. Massa adalah massa atom netral yang diam. 1 u setara 931,5 MeV. Fusi memerlukan lebih dari 100 juta derajat.')
        : s.panel === 'chain' ? L('A simple model of a small reactor that starts with 100 fissions. Each fission of U-235 frees 2.43 neutrons on average. Some neutrons escape or are caught by other materials. The scale of the bars changes, so read the numbers.', 'Model sederhana reaktor kecil yang mulai dengan 100 fisi. Setiap fisi U-235 membebaskan rata-rata 2,43 neutron. Sebagian neutron lolos atau ditangkap bahan lain. Skala batang berubah, jadi baca angkanya.')
          : L('Each dot is calculated from measured masses. A higher dot means that each proton or neutron is bound more strongly.', 'Setiap titik dihitung dari massa hasil pengukuran. Titik yang lebih tinggi berarti setiap proton atau neutron terikat lebih kuat.'),
    lab: {
      title: L('Find the missing mass', 'Temukan massa yang hilang'),
      predict: L('Do two protons and two neutrons weigh the same as one helium-4 nucleus? If not, which is heavier?', 'Apakah dua proton dan dua neutron sama beratnya dengan satu inti helium-4? Jika tidak, mana yang lebih berat?'),
      procedure: [
        L('Weigh helium-4, iron-56 and uranium-235. Subtract the whole atom from its parts, multiply by 931.5 MeV and divide by the number of protons and neutrons.', 'Timbang helium-4, besi-56, dan uranium-235. Kurangkan atom utuh dari bagian-bagiannya, kalikan dengan 931,5 MeV, dan bagi dengan jumlah proton dan neutron.'),
        L('Look at the curve of all atoms. Which side must an atom move to if it is to release energy?', 'Lihat kurva semua atom. Ke arah mana atom harus bergerak agar melepaskan energi?'),
        L('Weigh the reaction H-2 + H-3 and the fission into barium and krypton, before and after. Calculate the energy of each.', 'Timbang reaksi H-2 + H-3 dan fisi menjadi barium dan kripton, sebelum dan sesudah. Hitung energi masing-masing.'),
        L('Divide each energy by the number of protons and neutrons that take part (5 and 236). Which fuel gives more for each kilogram?', 'Bagi tiap energi dengan jumlah proton dan neutron yang ikut serta (5 dan 236). Bahan bakar mana yang memberi lebih banyak untuk setiap kilogram?'),
        L('Chain reaction: record generations 0, 1 and 10 with the rods at 0%, 50% and 100%. Then find the setting that keeps the reaction steady.', 'Reaksi berantai: catat generasi 0, 1, dan 10 dengan batang pada 0%, 50%, dan 100%. Lalu cari pengaturan yang membuat reaksinya tetap.'),
      ],
      columns: [
        { ...column('what', L('What', 'Apa')), format: String }, column('m1', L('Parts or before (u)', 'Bagian atau sebelum (u)'), 5), column('m2', L('Whole or after (u)', 'Utuh atau sesudah (u)'), 5),
        column('rods', L('Rods (%)', 'Batang (%)'), 0), column('generation', L('Generation', 'Generasi'), 0), column('fissions', L('Fissions', 'Fisi'), 0),
      ],
      graph: false,
      measure: (s, r) => {
        const none = { m1: '–', m2: '–', rods: '–', generation: '–', fissions: '–' };
        if (s.panel === 'weigh') return { ...none, what: s.atom, m1: r.apart, m2: r.whole };
        if (s.panel === 'reaction') return r.done ? { ...none, what: EQUATION[s.reaction], m1: r.m1, m2: r.m2 } : null;
        return s.panel === 'chain' ? { ...none, what: T('chain', 'rantai'), rods: s.rods, generation: r.generation, fissions: r.fissions[r.generation] } : null;
      },
      conclude: L('Why can both joining small nuclei and splitting large ones release energy? What must happen to the neutrons for a steady reactor?', 'Mengapa penggabungan inti kecil maupun pembelahan inti besar dapat melepaskan energi? Apa yang harus terjadi pada neutron agar reaktor berjalan tetap?'),
    },
  });
}
