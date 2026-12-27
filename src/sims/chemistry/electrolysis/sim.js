import { electrolyse } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';

const METAL = { Cu: L('Copper sulfate, Cu²⁺', 'Tembaga sulfat, Cu²⁺'), Ag: L('Silver nitrate, Ag⁺', 'Perak nitrat, Ag⁺'), x: L('Unknown metal ion X', 'Ion logam X yang belum dikenal') };
const FACE = { Cu: '#c97742', Ag: '#dfe6ee', x: '#a7b4c4' }, BATH = { Cu: 'rgba(40,140,240,.4)', Ag: 'rgba(170,200,230,.18)', x: 'rgba(170,200,230,.18)' };

function draw({ w, h, line, dot, box, label }, s, r) {
  const l = w * 0.08, e = w * 0.92, b = h * 0.88, top = h * 0.3, xs = [w * 0.29, w * 0.71], gas = s.part === 'gas', way = r.time / 60;
  box(l, top, e - l, b - top, gas ? 'rgba(56,150,240,.22)' : BATH[s.metal], 0); line([[l, top - 16], [l, b], [e, b], [e, top - 16]], '#c9d6e4', 3);
  // Wires pass under the tubes, or down to the metal plates.
  const wire = (x, side) => gas ? line([[w / 2 + side * 26, h * 0.055], [w / 2 + side * (w * 0.46), h * 0.055], [w / 2 + side * (w * 0.46), b + 10], [x, b + 10], [x, b - h * 0.17]], '#f1b24a', 2.5) : line([[w / 2 + side * 26, h * 0.055], [x, h * 0.055], [x, top + 10]], '#f1b24a', 2.5);
  xs.forEach((x, i) => wire(x, i ? 1 : -1)); box(w / 2 - 28, h * 0.055 - 14, 56, 28, '#39506d', 5); label('−', w / 2 - 17, h * 0.055, blue, 'center', 20); label('+', w / 2 + 17, h * 0.055, rose, 'center', 20);
  if (gas) {
    const y0 = h * 0.16, y1 = b - h * 0.17, full = 250, W = Math.min(46, w * 0.12), Y = (v) => y0 + (y1 - y0) * v / full;
    xs.forEach((x, i) => {
      const v = i ? r.plus : r.minus, y = Y(v);
      box(x - W / 2, y, W, y1 - y, 'rgba(70,165,245,.4)', 0); box(x - W / 2, y0, W, y - y0, 'rgba(235,242,250,.13)', 0);
      line([[x - W / 2, y1], [x - W / 2, y0], [x + W / 2, y0], [x + W / 2, y1]], '#dbe6f2', 2.5);
      for (let m = 0; m <= full; m += 25) { const long = m % 50 === 0; line([[x + W / 2 - (long ? 14 : 8), Y(m)], [x + W / 2, Y(m)]], ink, 1.2); if (long && m) label(String(m), x + W / 2 + 6, Y(m), faint, 'left', 13); }
      line([[x, b - h * 0.17], [x, b - 8]], '#4d5c6e', 8); label(i ? '+' : '−', x - W / 2 - 14, y1 + 12, i ? rose : blue, 'center', 20);
      if (r.time && !r.done) for (let k = 0, n = Math.ceil((i ? 4 : 8) * s.current) + 1; k < n; k++) { const f = (way * 0.9 + k / n) % 1; dot(x + Math.sin(k * 2.4 + f * 5) * W * 0.3, b - h * 0.15 - (b - h * 0.15 - y) * f, 2.6, null, 'rgba(240,248,255,.9)', 1.3); }
    });
    label('mL', xs[0] + W / 2 + 6, y0 - 2, faint, 'left', 13); return;
  }
  xs.forEach((x, i) => {
    const y1 = b - h * 0.12, thick = i ? 0 : Math.min(9, 1.4 + r.mass * 1.2) * (r.time ? 1 : 0);
    if (thick) box(x - 13 - thick, top + 14, 26 + 2 * thick, y1 - top - 14 + thick, FACE[s.metal], 4); box(x - 13, top - 14, 26, y1 - top + 14, i ? '#59616d' : '#8b97a6', 3);
    if (!i && thick) box(x - 13, top + 14, 26, y1 - top - 14, FACE[s.metal], 3); label(i ? '+' : '−', x + (i ? 34 : -34), top + 26, i ? rose : blue, 'center', 22);
  });
  if (r.time && !r.done) for (let k = 0; k < 9; k++) { const f = (way * 0.35 + k / 9) % 1, x = xs[1] - 30 - (xs[1] - xs[0] - 66) * f, y = top + (b - top) * (0.22 + 0.5 * ((k * 0.618) % 1)); dot(x, y, 8, FACE[s.metal]); label('+', x, y + 1, '#16263a', 'center', 14); }
  label(T('plate that is weighed', 'pelat yang ditimbang'), xs[0], b + 14, faint, 'center', 13); label(T('graphite', 'grafit'), xs[1], b + 14, faint, 'center', 13);
}

export function mount(root) {
  const only = (part) => ({ visible: (s) => s.part === part }), metal = (s) => T(METAL[s.metal].en, METAL[s.metal].id);
  return experiment(root, {
    id: 'electrolysis', model: electrolyse, draw,
    fields: [
      choice('part', L('Experiment', 'Percobaan'), { gas: L('Split water', 'Uraikan air'), metal: L('Coat a plate with metal', 'Lapisi pelat dengan logam') }),
      { ...choice('metal', L('Solution', 'Larutan'), METAL), ...only('metal') },
      range('current', L('Current (A)', 'Arus (A)'), 0.1, 1, 0.1, 0.5, 'A'), range('minutes', L('Time (min)', 'Waktu (menit)'), 5, 30, 5, 10),
      { ...choice('test', L('Test the gases', 'Uji gasnya'), { no: L('Not yet', 'Belum'), splint: L('Hold a burning stick to each tube', 'Dekatkan lidi menyala ke tiap tabung') }), ...only('gas') },
    ].map((f) => f.key === 'current' ? { ...f, format: (v) => fmt(v, 1) + ' A' } : f),
    timeline: { seconds: 8, initial: 0, keep: ['test'] },
    describe: (s, r) => [[T('After ', 'Setelah ') + fmt(r.time / 60, 1) + T(' min at ', ' menit pada ') + fmt(s.current, 1) + ' A', ink],
      ...(s.part === 'metal' ? [[metal(s), faint], [r.done ? T('The plate has gained ', 'Massa pelat bertambah ') + fmt(r.mass, 3) + ' g' : T('Play the film to the end', 'Putar film sampai selesai'), r.done ? mint : faint]]
        : [[T('Tube at −: ', 'Tabung di −: ') + fmt(r.minus, 1) + ' mL', blue], [T('Tube at +: ', 'Tabung di +: ') + fmt(r.plus, 1) + ' mL', rose],
          ...(s.test === 'splint' ? [[r.done ? T('At −: a pop. At +: the flame grows bright.', 'Di −: bunyi letup. Di +: nyala membesar terang.') : T('Play the film to the end', 'Putar film sampai selesai'), r.done ? mint : faint]] : [])])],
    note: (s) => s.part === 'gas' ? L('A little sodium sulfate lets the water conduct; it is not used up. One mole of electrons carries 96,485 C. One mole of any gas fills 22.4 L; the volumes are given for 0 °C and 1 atm. The film runs faster than real time.', 'Sedikit natrium sulfat membuat air menghantarkan listrik; zat ini tidak habis. Satu mol elektron membawa 96.485 C. Satu mol gas apa pun mengisi 22,4 L; volumenya diberikan untuk 0 °C dan 1 atm. Film berjalan lebih cepat dari waktu sebenarnya.')
      : s.metal === 'x' ? L('One mole of electrons carries 96,485 C. X is one of these (molar mass in g/mol): nickel Ni²⁺ 58.7, tin Sn²⁺ 118.7, lead Pb²⁺ 207.2.', 'Satu mol elektron membawa 96.485 C. X adalah salah satu dari ini (massa molar dalam g/mol): nikel Ni²⁺ 58,7; timah Sn²⁺ 118,7; timbal Pb²⁺ 207,2.')
        : L('One mole of electrons carries 96,485 C. Molar masses in g/mol: copper 63.5, silver 107.9. Here every electron deposits metal; in a real cell a few are lost to other reactions. The coating is drawn far too thick.', 'Satu mol elektron membawa 96.485 C. Massa molar dalam g/mol: tembaga 63,5; perak 107,9. Di sini setiap elektron mengendapkan logam; pada sel sungguhan sebagian kecil terpakai untuk reaksi lain. Lapisannya digambar jauh terlalu tebal.'),
    lab: {
      title: L('What do electrons make?', 'Apa yang dihasilkan elektron?'),
      predict: L('Water is H₂O. The current makes a gas at each pole. Will the two tubes fill equally fast? If not, which one is faster?', 'Air adalah H₂O. Arus menghasilkan gas di tiap kutub. Apakah kedua tabung terisi sama cepat? Jika tidak, mana yang lebih cepat?'),
      procedure: [
        L('Split water with 0.5 A for 10 minutes. Play the film to the end and record. Which gas is in which tube? Use the burning stick.', 'Uraikan air dengan 0,5 A selama 10 menit. Putar film sampai selesai dan catat. Gas apa di tabung mana? Gunakan lidi menyala.'),
        L('Then 0.5 A for 20 minutes, and 1 A for 10 minutes. What do these two have in common?', 'Lalu 0,5 A selama 20 menit, dan 1 A selama 10 menit. Apa persamaan keduanya?'),
        L('Charge = current × time in seconds. How many moles of electrons made how many moles of gas at the − pole? And at the + pole?', 'Muatan = arus × waktu dalam detik. Berapa mol elektron menghasilkan berapa mol gas di kutub −? Dan di kutub +?'),
        L('Coat the plate with copper and then with silver, 1 A for 30 minutes each. How many electrons does each atom need?', 'Lapisi pelat dengan tembaga lalu perak, masing-masing 1 A selama 30 menit. Berapa elektron yang diperlukan tiap atom?'),
        L('Do the same with X and find out which metal it is.', 'Lakukan hal yang sama dengan X dan cari tahu logam apa itu.'),
      ],
      columns: [{ ...column('what', L('Cell', 'Sel')), format: String }, column('I', L('Current (A)', 'Arus (A)'), 1), column('t', L('Time (min)', 'Waktu (menit)'), 0), column('minus', L('Gas at − (mL)', 'Gas di − (mL)'), 1), column('plus', L('Gas at + (mL)', 'Gas di + (mL)'), 1), column('mass', L('Metal (g)', 'Logam (g)'), 3)],
      graph: { x: 't', y: 'minus' },
      measure: (s, r) => !r.done ? null : { what: s.part === 'gas' ? T('Water', 'Air') : s.metal === 'x' ? 'X' : s.metal, I: s.current, t: s.minutes, minus: s.part === 'gas' ? r.minus : null, plus: s.part === 'gas' ? r.plus : null, mass: s.part === 'metal' ? r.mass : null },
      conclude: L('What decides how much gas or metal you get? Why is there twice as much of one gas as of the other?', 'Apa yang menentukan banyaknya gas atau logam yang kamu dapat? Mengapa gas yang satu dua kali lebih banyak daripada yang lain?'),
    },
  });
}
