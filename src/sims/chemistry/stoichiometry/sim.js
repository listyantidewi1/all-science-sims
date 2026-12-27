import { react } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';

const NAME = { Mg: L('Burning magnesium', 'Membakar magnesium'), CH4: L('Burning methane', 'Membakar metana'), Al: L('Burning aluminium', 'Membakar aluminium'), x: L('Burning an unknown metal X', 'Membakar logam X yang belum dikenal') };
const EQUATION = { Mg: '2 Mg + O₂ → 2 MgO', CH4: 'CH₄ + 2 O₂ → CO₂ + 2 H₂O', Al: '4 Al + 3 O₂ → 2 Al₂O₃', x: '2 X + O₂ → 2 XO' };
const NOTE = {
  Mg: L('Molar masses in g/mol: Mg 24.3, O₂ 32.0, MgO 40.3.', 'Massa molar dalam g/mol: Mg 24,3; O₂ 32,0; MgO 40,3.'), CH4: L('Molar masses in g/mol: CH₄ 16.0, O₂ 32.0, CO₂ 44.0, H₂O 18.0.', 'Massa molar dalam g/mol: CH₄ 16,0; O₂ 32,0; CO₂ 44,0; H₂O 18,0.'),
  Al: L('Molar masses in g/mol: Al 27.0, O₂ 32.0, Al₂O₃ 102.0.', 'Massa molar dalam g/mol: Al 27,0; O₂ 32,0; Al₂O₃ 102,0.'), x: L('Molar mass of O₂: 32.0 g/mol. X is one of these, in g/mol: magnesium 24.3, calcium 40.1, zinc 65.4, strontium 87.6.', 'Massa molar O₂: 32,0 g/mol. X adalah salah satu dari ini, dalam g/mol: magnesium 24,3; kalsium 40,1; seng 65,4; stronsium 87,6.'),
};
const COLOUR = [gold, blue, mint, '#b69bff'];
const amount = (s, z) => s.show === 'mass' ? fmt(z.grams, 1) + ' g' : s.reaction === 'x' && z.name !== 'O₂' ? '? mol' : fmt(z.moles, 2) + ' mol';

function draw({ w, h, ctx, line, box, label }, s, r) {
  label(EQUATION[s.reaction], w / 2, h * 0.06, ink, 'center', w < 420 ? 17 : 20);
  const y0 = h * 0.2, y1 = h * 0.68, left = w * 0.04, wide = (w * 0.92) / r.list.length, bar = Math.min(66, wide * 0.62), moles = s.show === 'moles';
  const top = Math.max(...r.list.map((z) => Math.max(z.start, z.end ?? 0) / (moles ? z.M : 1)));
  line([[left, y1], [w - left, y1]], '#93a5ba', 4);
  r.list.forEach((z, i) => {
    const x = left + wide * (i + 0.5), high = (v) => (y1 - y0) * v / top, hidden = moles && s.reaction === 'x' && z.name !== 'O₂', v = moles ? z.moles : z.grams, first = moles ? z.start / z.M : z.start;
    if (hidden) label('?', x, (y0 + y1) / 2, faint, 'center', 30);
    else { if (v > 1e-9) box(x - bar / 2, y1 - high(v), bar, high(v), COLOUR[i], 3); if (first) { ctx.strokeStyle = COLOUR[i]; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]); ctx.strokeRect(x - bar / 2, y1 - high(first), bar, high(first)); ctx.setLineDash([]); } }
    label(z.name, x, y1 + 20, COLOUR[i], 'center', 17); label(amount(s, z), x, y1 + 42, ink, 'center', 15);
  });
  box(w / 2 - 92, h - 44, 184, 34, '#062617', 6); label(T('Closed jar: ', 'Wadah tertutup: ') + fmt(r.total, 1) + ' g', w / 2, h - 27, rose, 'center', 15);
}

export function mount(root) {
  const name = (s) => T(NAME[s.reaction].en, NAME[s.reaction].id);
  return experiment(root, {
    id: 'stoichiometry', model: react, draw,
    fields: [
      choice('reaction', L('Reaction', 'Reaksi'), NAME),
      range('m1', L('Fuel or metal (g)', 'Bahan bakar atau logam (g)'), 1, 60, 1, 24, 'g'), range('m2', L('Oxygen (g)', 'Oksigen (g)'), 1, 60, 1, 32, 'g'),
      choice('show', L('Bars show', 'Batang menunjukkan'), { mass: L('Masses in grams', 'Massa dalam gram'), moles: L('Amounts in moles', 'Jumlah dalam mol') }),
    ],
    timeline: { seconds: 5, initial: 0, keep: ['show'] },
    describe: (s, r) => r.done ? [[T('The reaction is over', 'Reaksi selesai'), ink], ...r.list.map((z, i) => [z.name + ': ' + amount(s, z), COLOUR[i]])] : [[name(s), ink], [T('Play the film to the end', 'Putar film sampai selesai'), faint]],
    note: (s) => NOTE[s.reaction],
    lab: {
      title: L('How much reacts with how much?', 'Berapa banyak bereaksi dengan berapa?'),
      predict: L('24 g of magnesium burns in a closed jar with 32 g of oxygen. Will anything be left over? If so, what?', '24 g magnesium dibakar di wadah tertutup dengan 32 g oksigen. Apakah ada yang tersisa? Jika ya, apa?'),
      procedure: [
        L('Magnesium: 24 g with 32 g of oxygen. Play the film and record. How many grams of oxygen were used up?', 'Magnesium: 24 g dengan 32 g oksigen. Putar film dan catat. Berapa gram oksigen yang terpakai?'),
        L('Keep 24 g of magnesium and use 8, 16, 24 and 40 g of oxygen. When does the mass of the product stop growing?', 'Tetap 24 g magnesium dan pakai 8, 16, 24, dan 40 g oksigen. Kapan massa produknya berhenti bertambah?'),
        L('Turn the grams that were used up into moles: mass ÷ molar mass. Which whole numbers do you find? Check with the bars in moles.', 'Ubah gram yang terpakai menjadi mol: massa ÷ massa molar. Perbandingan bilangan bulat apa yang kamu temukan? Periksa dengan batang dalam mol.'),
        L('Calculate how much oxygen 54 g of aluminium needs. Then test your answer: nothing should be left over.', 'Hitung berapa oksigen yang diperlukan 54 g aluminium. Lalu uji jawabanmu: tidak boleh ada yang tersisa.'),
        L('Burn 30 g of X with 10 g of oxygen. From the oxygen that was used up, find the molar mass of X. What is X?', 'Bakar 30 g X dengan 10 g oksigen. Dari oksigen yang terpakai, cari massa molar X. Apa X itu?'),
      ],
      columns: [{ ...column('what', L('Reaction', 'Reaksi')), format: String }, column('m1', L('Fuel or metal (g)', 'Bahan bakar atau logam (g)'), 0), column('m2', L('Oxygen (g)', 'Oksigen (g)'), 0), column('left1', L('Fuel or metal left (g)', 'Sisa bahan bakar atau logam (g)'), 1), column('left2', L('Oxygen left (g)', 'Sisa oksigen (g)'), 1), column('made', L('All products (g)', 'Semua produk (g)'), 1)],
      graph: { x: 'm2', y: 'made' },
      measure: (s, r) => !r.done ? null : { what: EQUATION[s.reaction], m1: s.m1, m2: s.m2, left1: r.list[0].grams, left2: r.list[1].grams, made: r.total - r.list[0].grams - r.list[1].grams },
      conclude: L('What do the numbers in front of the formulas tell you, and what do they not tell you? How can you know before the reaction what will run out first?', 'Apa yang dinyatakan angka di depan rumus, dan apa yang tidak? Bagaimana kamu bisa tahu sebelum reaksi mana yang akan habis lebih dulu?'),
    },
  });
}
