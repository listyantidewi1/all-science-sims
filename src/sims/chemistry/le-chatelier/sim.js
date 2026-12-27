import { shift, REACTIONS, SPAN, MOMENT } from './model.js';
import { experiment, L, T, fmt, choice, column, blue, gold, mint, rose, ink, faint, grid } from '../../../lib/experiment.js';

const EQUATION = { no2: 'N₂O₄ ⇌ 2 NO₂', haber: 'N₂ + 3 H₂ ⇌ 2 NH₃', hi: 'H₂ + I₂ ⇌ 2 HI', x: '? R ⇌ ? P' };
const COLOUR = { no2: ['#8fb7e8', '#e08a3c'], haber: [blue, '#eef4fb', mint], hi: ['#eef4fb', '#b58bff', mint], x: [blue, gold] };
const CHANGE = {
  reactant: L('Add half as much again of the first reactant', 'Tambah pereaksi pertama setengahnya lagi'), product: L('Add half as much again of the product', 'Tambah produk setengahnya lagi'),
  squeeze: L('Push the piston in: half the volume', 'Dorong piston: volume setengahnya'), expand: L('Pull the piston out: twice the volume', 'Tarik piston: volume dua kali'),
  warm: L('Warm it', 'Hangatkan'), cool: L('Cool it', 'Dinginkan'), argon: L('Add argon, same volume', 'Tambah argon, volume tetap'), catalyst: L('Add a catalyst', 'Tambah katalis'),
};
const scale = (s) => s.rxn === 'haber' ? 1 : 1000, unit = (s) => s.rxn === 'haber' ? 'mol/L' : 'mmol/L';

function draw({ w, h, line, dot, box, label }, s, r) {
  const l = 14, t = h * 0.1, b = h * 0.42, full = w - 74, e = l + full * r.volume / 2, colours = COLOUR[s.rxn];
  label(EQUATION[s.rxn], w / 2, h * 0.045, ink, 'center', 17);
  box(l, t, e - l, b - t, '#0b1a2c', 0);
  // Nitrogen dioxide is brown and iodine vapour violet; the more in each litre, the darker.
  const tint = s.rxn === 'no2' ? ['190,95,25', r.now[1] / 0.012] : s.rxn === 'hi' ? ['140,80,220', r.now[1] / 0.006] : null; if (tint) box(l, t, e - l, b - t, `rgba(${tint[0]},${(0.85 * (1 - Math.exp(-tint[1]))).toFixed(3)})`, 0);
  const whole = r.before.reduce((a, v) => a + v), each = r.now.map((v) => Math.round(54 * v * r.volume / whole)); let k = 0;
  each.forEach((n, i) => { for (let j = 0; j < n; j++, k++) dot(l + 8 + (e - l - 24) * ((k * 0.754878 + 0.2) % 1), t + 8 + (b - t - 16) * ((k * 0.56984 + 0.1) % 1), 4.5, colours[i], 'rgba(0,0,0,.5)', 1); });
  if (s.change === 'argon' && r.started) for (let j = 0; j < 18; j++, k++) dot(l + 8 + (e - l - 24) * ((k * 0.754878 + 0.2) % 1), t + 8 + (b - t - 16) * ((k * 0.56984 + 0.1) % 1), 4, null, faint, 1.8);
  line([[l + full + 4, t], [l, t], [l, b], [l + full + 4, b]], '#c9d6e4', 3); box(e - 7, t + 2, 12, b - t - 4, '#93a5ba', 3); line([[e + 5, (t + b) / 2], [Math.min(w - 4, e + 60), (t + b) / 2]], '#93a5ba', 6);
  if (r.T !== REACTIONS[s.rxn].T) label(r.T > REACTIONS[s.rxn].T ? T('warmer', 'lebih hangat') : T('cooler', 'lebih dingin'), w - 14, b + 14, r.T > REACTIONS[s.rxn].T ? rose : blue, 'right', 14);
  const g0 = 44, g1 = w - 56, y0 = h * 0.53, y1 = h * 0.88, all = [r.before, r.jump, r.after].flat().map((v) => v * scale(s)), most = Math.max(...all) * 1.08, step = [0.5, 1, 2, 5, 10, 20].find((v) => most / v <= 5) ?? 50, X = (v) => g0 + (g1 - g0) * v / SPAN, Y = (v) => y1 - (y1 - y0) * v / most;
  for (let v = 0; v <= most; v += step) { line([[g0, Y(v)], [g1, Y(v)]], grid, 1); label(fmt(v, step < 1 ? 1 : 0), g0 - 6, Y(v), faint, 'right', 13); }
  line([[X(MOMENT), y0 - 4], [X(MOMENT), y1]], faint, 1.5, [4, 4]); label(unit(s), 6, y0 - 16, faint, 'left', 13); label(T('time', 'waktu'), g1, y1 + 15, faint, 'right', 13);
  const last = [];
  r.now.map((v, i) => [Y(v * scale(s)), i]).sort((a, c) => a[0] - c[0]).forEach(([y, i]) => { const free = Math.max(y, (last.at(-1) ?? -99) + 15); last.push(free); label(r.names[i], X(r.t) + 9, free, colours[i], 'left', 14); });
  r.names.forEach((_, i) => { const path = [[X(0), Y(r.before[i] * scale(s))]]; if (!r.started) path.push([X(r.t), path[0][1]]); else { path.push([X(MOMENT), path[0][1]]); for (let q = 0; q <= 120; q++) path.push([X(MOMENT + (r.t - MOMENT) * q / 120), Y(r.at(MOMENT + (r.t - MOMENT) * q / 120)[i] * scale(s))]); } line(path, colours[i], 2.5); dot(...path.at(-1), 4, colours[i]); });
}

export function mount(root) {
  const amount = (s, v) => fmt(v * scale(s), 2), state = (r) => r.stage === 'before' ? T('Before', 'Sebelum') : T('After', 'Sesudah');
  return experiment(root, {
    id: 'le-chatelier', model: shift, draw,
    fields: [choice('rxn', L('Reaction', 'Reaksi'), { no2: L('N₂O₄ ⇌ 2 NO₂ (brown)', 'N₂O₄ ⇌ 2 NO₂ (cokelat)'), haber: EQUATION.haber, hi: L('H₂ + I₂ (violet) ⇌ 2 HI', 'H₂ + I₂ (ungu) ⇌ 2 HI'), x: L('Unknown reaction X', 'Reaksi X yang belum dikenal') }), choice('change', L('What you do', 'Yang kamu lakukan'), CHANGE)],
    timeline: { seconds: 10, initial: 0 },
    describe: (s, r) => [[r.stage ? state(r) + ':' : r.started ? T('The mixture is changing', 'Campuran sedang berubah') : T('Balanced; the change comes at the dashed line', 'Setimbang; perubahan terjadi di garis putus-putus'), ink], [r.names.map((n, i) => n + ' ' + amount(s, r.now[i])).join(' · ') + ' ' + unit(s), gold]],
    note: (s) => s.rxn === 'x' ? L('All substances are colourless gases. Find out which side has more gas particles and whether R → P gives off heat or takes it in.', 'Semua zatnya gas tak berwarna. Cari tahu sisi mana yang memiliki lebih banyak partikel gas dan apakah R → P melepas atau menyerap kalor.')
      : { en: `The film starts in equilibrium at ${REACTIONS[s.rxn].T - 273} °C; warming and cooling change this by ${REACTIONS[s.rxn].dT} °C. ${s.rxn === 'haber' ? 'N₂ + 3 H₂ → 2 NH₃ gives off heat.' : s.rxn === 'hi' ? 'H₂ + I₂ → 2 HI gives off a little heat.' : 'N₂O₄ → 2 NO₂ takes in heat.'} The time is only a rough scale: real reactions can take a blink or many hours.`, id: `Film dimulai dalam kesetimbangan pada ${REACTIONS[s.rxn].T - 273} °C; pemanasan dan pendinginan mengubahnya ${REACTIONS[s.rxn].dT} °C. ${s.rxn === 'haber' ? 'N₂ + 3 H₂ → 2 NH₃ melepas kalor.' : s.rxn === 'hi' ? 'H₂ + I₂ → 2 HI melepas sedikit kalor.' : 'N₂O₄ → 2 NO₂ menyerap kalor.'} Waktunya hanya skala kasar: reaksi sungguhan bisa sekejap atau berjam-jam.` },
    lab: {
      title: L('What does a balanced mixture do when you disturb it?', 'Apa yang dilakukan campuran setimbang saat kamu ganggu?'),
      predict: L('A syringe holds brown NO₂ and colourless N₂O₄ in balance. You push the piston in to half the volume. What will the colour do, right away and a little later?', 'Sebuah alat suntik berisi NO₂ cokelat dan N₂O₄ tak berwarna dalam kesetimbangan. Kamu mendorong piston sampai volumenya setengah. Bagaimana warnanya, seketika dan sesaat kemudian?'),
      procedure: [
        L('N₂O₄ ⇌ 2 NO₂: record before (film at 0%). Push the piston in, play to the end and record again. How dark is the gas right after the push?', 'N₂O₄ ⇌ 2 NO₂: catat keadaan sebelum (film di 0%). Dorong piston, putar sampai selesai, dan catat lagi. Segelap apa gasnya tepat setelah didorong?'),
        L('Half the volume alone would double every number. Which substance ended above double, and which below? So which way did the reaction go?', 'Volume setengah saja akan menggandakan semua angka. Zat mana yang berakhir di atas dua kali, dan mana yang di bawah? Jadi ke arah mana reaksinya?'),
        L('Warm it, then cool it. Compare with what the note says about heat.', 'Hangatkan, lalu dinginkan. Bandingkan dengan keterangan tentang kalor.'),
        L('H₂ + I₂ ⇌ 2 HI: push the piston in. Then add hydrogen, argon and a catalyst. What changes the balance and what does not?', 'H₂ + I₂ ⇌ 2 HI: dorong piston. Lalu tambah hidrogen, argon, dan katalis. Apa yang mengubah kesetimbangan dan apa yang tidak?'),
        L('Calculate K = [HI]² ÷ ([H₂] × [I₂]) before, after adding hydrogen and after warming. When does K change?', 'Hitung K = [HI]² ÷ ([H₂] × [I₂]) sebelum, setelah menambah hidrogen, dan setelah dihangatkan. Kapan K berubah?'),
        L('Reaction X: push the piston in and warm it. Which side has more gas particles? Does R → P give off heat?', 'Reaksi X: dorong piston dan hangatkan. Sisi mana yang memiliki lebih banyak partikel gas? Apakah R → P melepas kalor?'),
      ],
      columns: [{ ...column('what', L('Reaction', 'Reaksi')), format: String }, { ...column('change', L('What you did', 'Yang kamu lakukan')), format: String }, { ...column('when', L('When', 'Kapan')), format: String }, column('a', L('First substance', 'Zat pertama'), 2), column('b', L('Second', 'Kedua'), 2), column('c', L('Third', 'Ketiga'), 2), { ...column('unit', L('Unit', 'Satuan')), format: String }],
      graph: { x: 'a', y: 'b' },
      measure: (s, r) => !r.stage ? null : { what: EQUATION[s.rxn], change: r.stage === 'before' ? '–' : T(CHANGE[s.change].en, CHANGE[s.change].id), when: state(r), a: r.now[0] * scale(s), b: r.now[1] * scale(s), c: r.now[2] === undefined ? null : r.now[2] * scale(s), unit: unit(s) },
      conclude: L('Write a rule for each change: more of a substance, less volume, more heat. What do argon and a catalyst do?', 'Tulis aturan untuk setiap perubahan: zat ditambah, volume diperkecil, dipanaskan. Apa yang dilakukan argon dan katalis?'),
    },
  });
}
