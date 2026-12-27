import { atom, NEXT, SYMBOLS } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';

const EN = ['', 'hydrogen', 'helium', 'lithium', 'beryllium', 'boron', 'carbon', 'nitrogen', 'oxygen', 'fluorine', 'neon', 'sodium', 'magnesium', 'aluminium', 'silicon', 'phosphorus', 'sulfur', 'chlorine', 'argon', 'potassium', 'calcium', 'scandium', 'titanium', 'vanadium', 'chromium', 'manganese', 'iron', 'cobalt', 'nickel', 'copper', 'zinc', 'gallium', 'germanium', 'arsenic', 'selenium', 'bromine', 'krypton'];
const ID = ['', 'hidrogen', 'helium', 'litium', 'berilium', 'boron', 'karbon', 'nitrogen', 'oksigen', 'fluorin', 'neon', 'natrium', 'magnesium', 'aluminium', 'silikon', 'fosfor', 'belerang', 'klorin', 'argon', 'kalium', 'kalsium', 'skandium', 'titanium', 'vanadium', 'kromium', 'mangan', 'besi', 'kobalt', 'nikel', 'tembaga', 'seng', 'galium', 'germanium', 'arsen', 'selenium', 'bromin', 'kripton'];
const hidden = (s) => s.part === 'next' && s.element === 'x', name = (s, r) => hidden(s) ? T('Unknown atom X', 'Atom X yang belum dikenal') : `${T(EN[r.z], ID[r.z])} (${SYMBOLS[r.z]})`;

function draw({ w, h, line, arrow, dot, box, label }, s, r) {
  const cx = w / 2, cy = h * 0.42, R = h * 0.36, n = r.shells.length, first = h * 0.13, gap = n > 1 ? Math.min((R - first) / (n - 1), h * 0.09) : 0, secret = hidden(s);
  if (secret) { dot(cx, cy, R * 0.8, 'rgba(142,168,198,.14)', faint, 1.5); label('?', cx, cy, ink, 'center', 44); }
  else {
    r.shells.forEach((count, i) => { const q = first + i * gap; dot(cx, cy, q, null, 'rgba(142,168,198,.55)', 1.5); for (let k = 0; k < count; k++) { const a = -Math.PI / 4 + 2 * Math.PI * k / count; dot(cx + q * Math.cos(a), cy + q * Math.sin(a), 6.5, blue, '#0b2a45', 1.5); } });
    dot(cx, cy, h * 0.07, '#c93f4f'); label('+' + r.z, cx, cy, '#fff', 'center', 18);
  }
  // The electron that is pulled off.
  const q = secret ? R * 0.8 : first + (n - 1) * gap, d = Math.SQRT1_2; arrow(cx + (q + 10) * d, cy - (q + 10) * d, cx + (q + 42) * d, cy - (q + 42) * d, gold, 3); dot(cx + (q + 50) * d, cy - (q + 50) * d, 6.5, gold, '#0b2a45', 1.5);
  const y = h * 0.9, bw = Math.min(w - 24, 340); box(cx - bw / 2, y - 24, bw, 48, '#062617', 6); label(T('energy for this electron', 'energi untuk elektron ini'), cx - bw / 2 + 12, y, faint, 'left', 14); label(fmt(r.energy, r.energy < 100 ? 2 : 0) + ' eV', cx + bw / 2 - 12, y, mint, 'right', 20);
}

export function mount(root) {
  const PART = { first: L('Pull one electron off an atom', 'Lepaskan satu elektron dari atom'), next: L('Pull off one electron after another', 'Lepaskan elektron satu per satu') }, only = (part) => ({ visible: (s) => s.part === part });
  return experiment(root, {
    id: 'bohr-atom', model: atom, draw,
    fields: [
      choice('part', L('Experiment', 'Percobaan'), PART),
      { ...range('z', L('Protons in the nucleus (Z)', 'Proton di inti (Z)'), 1, 36, 1, 11), paramKey: 'z', format: String, ...only('first') },
      { ...choice('element', L('Element', 'Unsur'), { Na: L('Sodium (Na)', 'Natrium (Na)'), Mg: L('Magnesium (Mg)', 'Magnesium (Mg)'), C: L('Carbon (C)', 'Karbon (C)'), x: L('Unknown atom X', 'Atom X yang belum dikenal') }), ...only('next') },
      { ...range('pull', L('Which electron is pulled off now', 'Elektron ke berapa yang dilepas'), 1, 11, 1, 1), format: String, ...only('next') },
    ],
    limit: (s) => s.pull > NEXT[s.element].length ? { pull: NEXT[s.element].length } : {},
    describe: (s, r) => [[name(s, r) + (r.charge ? T(', charge ', ', muatan ') + '+' + r.charge : ''), ink], [hidden(s) ? T('Its shells are hidden', 'Kulitnya disembunyikan') : T('Electrons, from the inside: ', 'Elektron, dari dalam: ') + r.shells.join(', '), hidden(s) ? rose : blue]],
    note: (s) => s.part === 'first' ? L('The energies were measured. One electronvolt (eV) is a very small energy, just right for single electrons. The rings show how the electrons are grouped, not real paths, and nothing is to scale.', 'Energinya adalah hasil pengukuran. Satu elektronvolt (eV) adalah energi yang sangat kecil, pas untuk satu elektron. Cincinnya menunjukkan pengelompokan elektron, bukan lintasan sebenarnya, dan gambarnya tidak sesuai skala.')
      : L('After each pull the atom has one electron fewer, and its charge rises by one. X is one of the first 20 elements. Large energies are shown without decimals.', 'Setelah setiap tarikan, atom kehilangan satu elektron dan muatannya naik satu. X adalah salah satu dari 20 unsur pertama. Energi yang besar ditampilkan tanpa desimal.'),
    lab: {
      title: L('How do we know that atoms have shells?', 'Dari mana kita tahu atom memiliki kulit?'),
      predict: L('Neon has 10 protons, sodium has 11. From which atom is it harder to pull off an electron?', 'Neon memiliki 10 proton, natrium 11. Dari atom mana elektron lebih sulit dilepas?'),
      procedure: [
        L('Pull one electron off every atom from Z = 1 to Z = 20. Record each one and look at the graph.', 'Lepaskan satu elektron dari setiap atom dari Z = 1 sampai Z = 20. Catat masing-masing dan lihat grafiknya.'),
        L('Which atoms are at the peaks and which are at the bottom? Compare their outer shells.', 'Atom mana yang ada di puncak dan mana yang di dasar? Bandingkan kulit terluarnya.'),
        L('Find all atoms up to Z = 36 with one electron in the outer shell. How much energy does it take each time?', 'Cari semua atom sampai Z = 36 yang memiliki satu elektron di kulit terluar. Berapa energi yang diperlukan masing-masing?'),
        L('Sodium: pull off the electrons one after another. Between which two electrons is the first large jump? And the second?', 'Natrium: lepaskan elektronnya satu per satu. Di antara dua elektron mana lompatan besar pertama? Dan yang kedua?'),
        L('Do the same with magnesium and carbon, then with X. How many outer electrons does X have? Which element is it?', 'Lakukan hal yang sama dengan magnesium dan karbon, lalu dengan X. Berapa elektron terluar X? Unsur apakah itu?'),
      ],
      columns: [{ ...column('what', L('Atom', 'Atom')), format: String }, column('z', 'Z', 0), column('pull', L('Electron number', 'Elektron ke-'), 0), { ...column('shells', L('Shells before', 'Kulit sebelumnya')), format: String }, column('energy', L('Energy (eV)', 'Energi (eV)'), 2)],
      graph: { x: 'z', y: 'energy' },
      measure: (s, r) => ({ what: hidden(s) ? 'X' : SYMBOLS[r.z], z: hidden(s) ? '?' : r.z, pull: r.charge + 1, shells: hidden(s) ? '?' : r.shells.join(', '), energy: r.energy }),
      conclude: L('How do the measured energies show that electrons are arranged in shells? What do atoms in one column of the periodic table have in common?', 'Bagaimana energi hasil pengukuran menunjukkan bahwa elektron tersusun dalam kulit? Apa kesamaan atom-atom dalam satu kolom tabel periodik?'),
    },
  });
}
