import { count, MOLECULES } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';

const FORMULA = { h2o: 'H₂O', nh3: 'NH₃', ch4: 'CH₄', o2: 'O₂', n2: 'N₂', hcl: 'HCl', co2: 'CO₂', bf3: 'BF₃', pcl5: 'PCl₅', so2: 'SO₂', o3: 'O₃', x: 'XF₃' };
const NAMES = {
  h2o: L('water, H₂O', 'air, H₂O'), nh3: L('ammonia, NH₃', 'amonia, NH₃'), ch4: L('methane, CH₄', 'metana, CH₄'), o2: L('oxygen, O₂', 'oksigen, O₂'), n2: L('nitrogen, N₂', 'nitrogen, N₂'), hcl: L('hydrogen chloride, HCl', 'hidrogen klorida, HCl'), co2: L('carbon dioxide, CO₂', 'karbon dioksida, CO₂'),
  bf3: L('boron trifluoride, BF₃', 'boron trifluorida, BF₃'), pcl5: L('phosphorus pentachloride, PCl₅', 'fosforus pentaklorida, PCl₅'), so2: L('sulfur dioxide, SO₂', 'belerang dioksida, SO₂'), o3: L('ozone, O₃', 'ozon, O₃'), x: L('XF₃, X is unknown', 'XF₃, X belum diketahui'),
};
const VERDICT = {
  loose: L('An atom is not bonded yet', 'Ada atom yang belum terikat'), few: L('Too few electrons for this molecule', 'Elektronnya kurang untuk molekul ini'), many: L('Too many electrons for this molecule', 'Elektronnya terlalu banyak untuk molekul ini'), shell: L('The number is right, but not for every atom', 'Jumlahnya tepat, tetapi belum untuk setiap atom'), fits: L('Everything fits', 'Semuanya cocok'),
};
const COLOR = { H: '#e8edf2', B: '#f0b4d3', C: '#a7b4c6', N: blue, O: rose, F: mint, P: '#f5a86b', S: '#f3e07c', Cl: '#a9db86', X: '#c9b8f5' };
const signed = (v) => (v > 0 ? '+' : '−') + Math.abs(v), say = (v) => T(v.en, v.id), size = (v) => typeof v === 'number' ? fmt(v, v % 1 ? 1 : 0) : v;
const DIRECTIONS = { 1: [0], 2: [180, 0], 3: [-90, 150, 30], 4: [-90, 180, 0, 90], 5: [-90, 180, 0, 130, 50] };
const charges = (r) => r.atoms[0].charge === null ? '?' : r.atoms.filter((a) => a.charge).map((a) => a.name + ' ' + signed(a.charge) + (a.n > 1 ? ' (' + a.n + '×)' : '')).join(', ') || '0';

function draw({ w, h, line, dot, label }, s, r) {
  const cx = w / 2, cy = h * 0.5, R = Math.min(w * 0.36, h * 0.34), size = Math.min(24, R * 0.3), rad = Math.PI / 180, angles = DIRECTIONS[r.partners], outer = r.atoms.slice(1).flatMap((a, i) => Array(a.n).fill({ ...a, group: i + 1 }));
  const pair = (x, y, a) => { const u = x + Math.cos(a) * size * 1.42, v = y + Math.sin(a) * size * 1.42; for (const k of [-1, 1]) dot(u - Math.sin(a) * 5 * k, v + Math.cos(a) * 5 * k, 3, gold); };
  // Free places for lone pairs: those farthest from every bond come first.
  const places = (bonds, n) => Array.from({ length: 24 }, (_, i) => i * 15).map((a) => [a, Math.min(...bonds.map((b) => Math.abs(((a - b) % 360 + 540) % 360 - 180)))]).filter(([, d]) => d > 36).sort((p, q) => q[1] - p[1]).reduce((list, [a]) => list.length < n && list.every((b) => Math.abs(((a - b) % 360 + 540) % 360 - 180) > 50) ? [...list, a] : list, []);
  const atom = (x, y, a, bonds, tag) => {
    dot(x, y, size, COLOR[a.name]); label(a.name, x, y + 1, '#0b1624', 'center', size * 0.9); places(bonds, a.pairs).forEach((p) => pair(x, y, p * rad));
    const [bx, by] = tag ? [x - tag.u * size * 1.35 - tag.v * size * 0.85, y - tag.v * size * 1.35 + tag.u * size * 0.85] : [x + size * 0.85, y - size * 0.85];
    if (a.charge && r.verdict === 'fits') { dot(bx, by, 11, '#0b1624', ink, 1.5); label(signed(a.charge), bx, by, ink, 'center', 12); }
    if (tag) label(String(tag.group), x - tag.u * size * 1.55 + tag.v * size * 0.75, y - tag.v * size * 1.55 - tag.u * size * 0.75, faint, 'center', 13);
  };
  outer.forEach((a, i) => {
    const t = angles[i] * rad, u = Math.cos(t), v = Math.sin(t), a1 = size + 5, a2 = R - size - 5;
    if (!a.bonds) line([[cx + u * a1, cy + v * a1], [cx + u * a2, cy + v * a2]], '#3b5675', 2, [4, 6]);
    for (let k = 0; k < a.bonds; k++) { const off = (k - (a.bonds - 1) / 2) * 8; line([[cx + u * a1 - v * off, cy + v * a1 + u * off], [cx + u * a2 - v * off, cy + v * a2 + u * off]], gold, 3); }
    atom(cx + u * R, cy + v * R, a, [angles[i] + 180], { u, v, group: a.group });
  });
  atom(cx, cy, r.atoms[0], angles);
}

export function mount(root) {
  const second = (s) => MOLECULES[s.molecule].groups.length > 1, slider = (key, en, id, more) => ({ ...range(key, L(en, id), 0, 3, 1, 0), format: String, ...more });
  return experiment(root, {
    id: 'lewis-structures', model: count, draw,
    fields: [
      choice('molecule', L('Molecule', 'Molekul'), NAMES),
      slider('middle', 'Lone pairs on the central atom', 'Pasangan bebas pada atom pusat'), slider('b1', 'Bonds to each atom 1', 'Ikatan ke tiap atom 1'), slider('l1', 'Lone pairs on each atom 1', 'Pasangan bebas pada tiap atom 1'),
      slider('b2', 'Bonds to each atom 2', 'Ikatan ke tiap atom 2', { visible: second }), slider('l2', 'Lone pairs on each atom 2', 'Pasangan bebas pada tiap atom 2', { visible: second }),
    ],
    limit: (s, key) => key === 'molecule' ? { middle: 0, b1: 0, l1: 0, b2: 0, l2: 0 } : {},
    describe: (s, r) => [
      [T('Electrons drawn: ', 'Elektron yang digambar: ') + r.placed + (r.total ? T(' of ', ' dari ') + r.total : ''), gold],
      [say(VERDICT[r.verdict]), r.verdict === 'fits' ? mint : ink],
      ...(r.verdict === 'fits' ? [[T('Measured: ', 'Hasil ukur: ') + (r.angle ? T('angle ', 'sudut ') + size(r.angle) + '°, ' : '') + T('bond ', 'ikatan ') + r.length + ' pm', ink]] : []),
    ],
    note: L('Each line is a bond of two electrons, each pair of dots a lone pair. A small 1 or 2 beside an atom tells which slider moves it. When everything fits, you see the formal charges and what was measured for the real molecule. The drawing is flat and does not show the true angles.', 'Setiap garis adalah ikatan dua elektron, setiap pasang titik adalah pasangan bebas. Angka kecil 1 atau 2 di samping atom menunjukkan slider yang mengubahnya. Jika semuanya cocok, muncul muatan formal dan hasil pengukuran molekul sungguhan. Gambarnya datar dan tidak menunjukkan sudut sebenarnya.'),
    lab: {
      title: L('Electrons on paper, angles in nature', 'Elektron di kertas, sudut di alam'),
      predict: L('CO₂ and H₂O both have two atoms bonded to one in the middle. Do you expect the same angle?', 'CO₂ dan H₂O sama-sama memiliki dua atom yang terikat pada satu atom pusat. Apakah kamu menduga sudutnya sama?'),
      procedure: [
        L('Water: first add up the valence electrons on paper (H 1, O 6). Then draw until everything fits. Record.', 'Air: jumlahkan dulu elektron valensinya di kertas (H 1, O 6). Lalu gambar sampai semuanya cocok. Catat.'),
        L('Do the same with NH₃, CH₄ and CO₂ (N 5, C 4). How does the angle change with the lone pairs in the middle?', 'Lakukan hal yang sama dengan NH₃, CH₄, dan CO₂ (N 5, C 4). Bagaimana sudutnya berubah dengan pasangan bebas di tengah?'),
        L('N₂, O₂ and HCl: which bond is the shortest between two equal atoms, and how many lines does it have?', 'N₂, O₂, dan HCl: ikatan mana yang terpendek di antara dua atom yang sama, dan berapa garisnya?'),
        L('CO₂ can be drawn in another way that fits. Find it. The formal charges tell which drawing is better.', 'CO₂ bisa digambar dengan cara lain yang juga cocok. Temukan. Muatan formal menunjukkan gambar mana yang lebih baik.'),
        L('XF₃ has 26 valence electrons (F 7). Which group does X belong to? Draw it. Why is its angle not 120° as in BF₃?', 'XF₃ memiliki 26 elektron valensi (F 7). X termasuk golongan berapa? Gambarkan. Mengapa sudutnya bukan 120° seperti pada BF₃?'),
      ],
      columns: [{ ...column('name', L('Molecule', 'Molekul')), format: String }, { ...column('bonds', L('Bonds', 'Ikatan')), format: String }, { ...column('middle', L('Lone pairs, centre', 'Pasangan bebas, pusat')), format: String }, { ...column('charges', L('Formal charges', 'Muatan formal')), format: String }, { ...column('angle', L('Angle (°)', 'Sudut (°)')), format: size }, { ...column('length', L('Bond (pm)', 'Ikatan (pm)')), format: String }],
      graph: false,
      measure: (s, r) => r.verdict !== 'fits' ? null : { name: FORMULA[s.molecule], bonds: r.atoms.slice(1).flatMap((a) => Array(a.n).fill(a.bonds)).join(' + '), middle: s.middle, charges: charges(r), angle: r.angle ?? '–', length: r.length },
      conclude: L('What do lone pairs on the central atom do to the shape of a molecule? What does a flat Lewis drawing not tell you?', 'Apa pengaruh pasangan bebas pada atom pusat terhadap bentuk molekul? Apa yang tidak ditunjukkan gambar Lewis yang datar?'),
    },
  });
}
