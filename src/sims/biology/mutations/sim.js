import { GENE, CODONS, codon, amino, mutate } from './model.js';
import { experiment, L, T, range, choice, column, blue, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';

const say = (v) => T(v.en, v.id), none = '–', is = (part) => (s) => s.part === part;
const KINDS = { swap: L('swap one base', 'ganti satu basa'), add: L('add one base', 'sisipkan satu basa'), cut1: L('lose 1 base', 'hilang 1 basa'), cut2: L('lose 2 bases', 'hilang 2 basa'), cut3: L('lose 3 bases', 'hilang 3 basa') };
const PEOPLE = { a: L('person A', 'orang A'), b: L('person B', 'orang B'), c: L('person C', 'orang C') };
const PLACES = { b1: L('1st', 'ke-1'), b2: L('2nd', 'ke-2'), b3: L('3rd', 'ke-3') };
const COLORS = { A: '#3f9d5f', C: '#3b78c9', G: '#c2872b', T: '#c2504f' };
const STOP = GENE.length / 3;                                                   // the number of the stop codon
const newBase = (s) => s.kind === 'swap' || s.kind === 'add';

function draw({ w, h, line, box, label }, s, r) {
  const wide = w > 560, count = wide ? 7 : 5, first = Math.max(1, Math.min(STOP + 1 - count, s.codon - (count >> 1)));
  const unit = Math.min(30, (w - 20) / (count * 3.35)), step = unit * 3.35, left = (w - count * step) / 2 + unit * 0.17, cell = unit * 0.9, tall = Math.min(26, h * 0.068);
  const strand = (dna, top, name, color, hide) => {
    label(name, left, top - 28, color, 'left', 14);
    for (let k = 0; k < count; k++) {
      const n = first + k, x = left + k * step, triple = codon(dna, n), end = dna === r.dna && !hide && n > r.length + 1;
      label(String(n), x + unit * 1.45, top - 11, n === s.codon ? gold : faint, 'center', 12);
      [...triple].forEach((b, i) => { box(x + i * unit, top, cell, tall, end ? '#22344c' : COLORS[b], 3); label(b, x + i * unit + cell / 2, top + tall / 2 + 1, end ? faint : '#fff', 'center', 14); });
      if (hide) continue;
      const a = end ? '' : amino(triple), changed = dna === r.dna && a !== amino(codon(GENE, n));
      if (a) { box(x, top + tall + 5, unit * 2.9, tall, a === 'STOP' ? '#8d2f3a' : changed ? '#a35a1f' : '#2c4a6b', 11); label(a, x + unit * 1.45, top + tall * 1.5 + 6, '#fff', 'center', 13); }
    }
  };
  strand(GENE + '   ', h * 0.16, T('healthy gene', 'gen sehat'), blue, false);
  strand(r.dna, h * 0.5, s.part === 'people' ? T('gene of ', 'gen ') + say(PEOPLE[s.person]) : T('changed gene', 'gen yang berubah'), rose, s.part === 'people');
  // The whole protein as a bar: healthy length above, the new one below.
  const X = (n) => 12 + (w - 24) * n / 175, y = h * 0.82, high = h * 0.045;
  label(T('whole protein', 'seluruh protein'), 12, y - 13, faint, 'left', 13); box(X(0), y, X(CODONS) - X(0), high, '#2c6da0', 3);
  if (s.part === 'people') { label('?', X(4), y + high * 2, rose, 'left', 18); return; }
  const low = y + high * 1.4, piece = (from, to, color) => { if (to > from) box(X(from), low, X(to) - X(from), high, color, 3); };
  piece(0, r.same, '#2c6da0'); piece(r.same, r.same + r.other, '#d5772e'); piece(r.same + r.other, r.length, '#2c6da0');
}

export function mount(root) {
  return experiment(root, {
    id: 'mutations',
    fields: [
      choice('part', L('Experiment', 'Percobaan'), { make: L('change the gene yourself', 'ubah gennya sendiri'), people: L('genes of three people', 'gen tiga orang') }),
      { ...choice('person', L('Person', 'Orang'), PEOPLE), visible: is('people') },
      { ...choice('kind', L('Change', 'Perubahan'), KINDS), visible: is('make') },
      { ...range('codon', L('Codon', 'Kodon'), 2, STOP, 1, 7), format: String },
      { ...choice('place', L('Base in the codon', 'Basa dalam kodon'), PLACES), visible: is('make') },
      { ...choice('base', L('New base', 'Basa baru'), { A: 'A', C: 'C', G: 'G', T: 'T' }), visible: (s) => s.part === 'make' && newBase(s) },
    ],
    model: mutate,
    draw,
    describe: (s, r) => (s.part === 'people' ? [[T('Healthy protein: ', 'Protein sehat: ') + CODONS + T(' amino acids', ' asam amino'), ink], [T('Protein of ', 'Protein ') + say(PEOPLE[s.person]) + ': ?', rose]]
      : [[T('Codon ', 'Kodon ') + s.codon + ': ' + codon(GENE, s.codon) + ' (' + amino(codon(GENE, s.codon)) + T(') becomes ', ') menjadi ') + codon(r.dna, s.codon) + ' (' + amino(codon(r.dna, s.codon)) + ')', gold], [T('Protein: ', 'Protein: ') + r.length + T(' amino acids', ' asam amino'), ink], [T('Different from the healthy one: ', 'Berbeda dari yang sehat: ') + r.other, rose]]),
    note: (s) => (s.part === 'people' ? L('Move the codon slider to look along the gene. Each person has exactly one change, somewhere between codon 10 and codon 40.', 'Geser kodon untuk melihat sepanjang gen. Setiap orang punya tepat satu perubahan, di antara kodon 10 dan kodon 40.')
      : L('This is the real human gene for beta-globin, a part of haemoglobin, without the pieces that are cut out of the RNA. The strand shown reads like the RNA, with T in place of U. Codons are counted from the start codon ATG.', 'Ini gen manusia yang sebenarnya untuk beta-globin, bagian dari hemoglobin, tanpa bagian yang dibuang dari RNA. Untai yang tampak terbaca seperti RNA, dengan T sebagai pengganti U. Kodon dihitung dari kodon awal ATG.')),
    lab: {
      title: L('One base more or less', 'Satu basa lebih atau kurang'),
      predict: L('Which does more harm to a protein: losing one base or losing three bases in a row?', 'Mana yang lebih merusak protein: kehilangan satu basa atau kehilangan tiga basa berurutan?'),
      procedure: [
        L('Swap one base in codon 7. Try the three places and all bases. Sort the results: same amino acid, another amino acid, stop.', 'Ganti satu basa di kodon 7. Coba ketiga tempat dan semua basa. Kelompokkan hasilnya: asam amino sama, asam amino lain, stop.'),
        L('Codon 7, 2nd base, new base T: this is the change in sickle cell disease. How many amino acids differ?', 'Kodon 7, basa ke-2, basa baru T: inilah perubahan pada penyakit sel sabit. Berapa asam amino yang berbeda?'),
        L('Codon 7, 1st base: record the loss of 1, 2 and 3 bases. Explain the lengths of the proteins.', 'Kodon 7, basa ke-1: catat kehilangan 1, 2, dan 3 basa. Jelaskan panjang proteinnya.'),
        L('Lose 1 base at codon 7, 40, 100 and 140. Where does it do the most harm?', 'Hilangkan 1 basa di kodon 7, 40, 100, dan 140. Di mana kerusakannya paling besar?'),
        L('Find the change in the gene of person A, B and C. Name it, and predict the length of the protein before you make the change yourself.', 'Temukan perubahan pada gen orang A, B, dan C. Sebutkan namanya, dan ramalkan panjang proteinnya sebelum kamu membuat perubahan itu sendiri.'),
        L('Make the three changes and record them. Who makes no working beta-globin from this gene?', 'Buat ketiga perubahan itu dan catat. Siapa yang tidak membuat beta-globin yang berfungsi dari gen ini?'),
      ],
      columns: [['who', L('Gene', 'Gen')], ['kind', L('Change', 'Perubahan')], ['codon', L('Codon', 'Kodon')], ['before', L('Before', 'Sebelum')], ['after', L('After', 'Sesudah')], ['length', L('Amino acids', 'Asam amino')], ['other', L('Different', 'Berbeda')]].map(([key, name]) => ({ ...column(key, name), format: String })),
      graph: { x: 'codon', y: 'length' },
      measure: (s, r) => { const before = codon(GENE, s.codon), after = codon(r.dna, s.codon); return s.part === 'people' ? { who: say(PEOPLE[s.person]), kind: '?', codon: s.codon, before, after, length: none, other: none }
        : { who: T('yours', 'buatanmu'), kind: say(KINDS[s.kind]) + ', ' + say(PLACES[s.place]) + (newBase(s) ? ', ' + s.base : ''), codon: s.codon, before: before + ' ' + amino(before), after: after + ' ' + amino(after), length: r.length, other: r.other }; },
      conclude: L('Give a rule: when does a change in DNA leave the protein as it was, change a small part of it, or destroy it?', 'Buat aturan: kapan perubahan DNA membiarkan protein tetap sama, mengubah sebagian kecil, atau merusaknya?'),
    },
  });
}
