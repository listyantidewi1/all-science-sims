import { lever, LEVERS, TILT } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, ink, faint, rose } from '../../../lib/experiment.js';

const NAMES = { class1: L('Crowbar', 'Linggis'), class2: L('Wheelbarrow', 'Gerobak dorong'), class3: L('Fishing rod', 'Joran pancing'), forearm: L('Forearm', 'Lengan bawah') };

// Pixels per cm, the fulcrum and the angle of the bar (positive lifts the right side).
function layout(w, h, s, r) {
  const v = LEVERS[s.lever], left = v.side < 0 ? v.loadArm : 0, right = v.side < 0 ? v.to : Math.max(v.loadArm, v.to);
  const cm = (w * 0.74) / (left + right), x = w * 0.13 + left * cm, y = h * 0.52, turn = (r.lifts ? TILT : 0) * v.side;
  return { v, cm, x, y, left, right, at: (d) => [x + d * cm * Math.cos(turn), y - d * cm * Math.sin(turn)] };
}

function draw({ ctx, w, h, line, arrow, dot, box, label }, s, r) {
  const g = layout(w, h, s, r), load = g.at(g.v.side * r.loadArm), effort = g.at(s.arm), color = r.lifts ? mint : gold;
  const ends = [g.at(-g.left), g.at(g.right)], bar = { class1: '#a9b8c9', class2: '#c78345', class3: '#7fae5a', forearm: '#f0c49a' }[s.lever];
  if (s.lever === 'forearm') {
    line([[g.x, g.y], [g.x, g.y - h * 0.3]], bar, 26);
    line([[g.x + 5, g.y - h * 0.27], effort], '#d9546a', 9);
  }
  line(ends, bar, s.lever === 'forearm' ? 18 : 9);
  if (s.lever === 'class2') dot(g.x, g.y, h * 0.07, '#0d1d31', faint, 5);
  if (s.lever === 'class1') { ctx.beginPath(); ctx.moveTo(g.x, g.y + 4); ctx.lineTo(g.x - 18, g.y + 32); ctx.lineTo(g.x + 18, g.y + 32); ctx.closePath(); ctx.fillStyle = blue; ctx.fill(); }
  dot(g.x, g.y, 6, blue, '#0b1626', 2);
  label(T('fulcrum', 'titik tumpu'), Math.max(44, g.x), g.y + h * 0.13, blue, 'center', 15);

  // A fish hangs below the rod; the other loads stand on the bar.
  const hangs = s.lever === 'class3', size = 14 + Math.sqrt(s.load) * 1.3, top = hangs ? load[1] + h * 0.1 : load[1] - 5 - size;
  if (hangs) { line([load, [load[0], top]], faint, 1.5); ctx.beginPath(); ctx.ellipse(load[0], top + size, size * 0.45, size, 0, 0, Math.PI * 2); ctx.fillStyle = rose; ctx.fill(); }
  else box(load[0] - size / 2, top, size, size, rose, 4);
  label(T('load', 'beban') + ' ' + s.load + ' N', Math.max(52, Math.min(w - 52, load[0])), hangs ? top + size * 2 + 14 : top - 13, rose, 'center', 15);

  const down = s.lever === 'class1', long = 30 + Math.min(60, s.effort / 8), from = effort[1] + (down ? -1 : 1) * (14 + long);
  arrow(effort[0], from, effort[0], effort[1] + (down ? -14 : 14), color, 4);
  label(T('effort', 'kuasa') + ' ' + s.effort + ' N', Math.max(60, Math.min(w - 60, effort[0])), from + (down ? -13 : 13), color, 'center', 15);
  dot(...effort, 8, ink, color, 3);

  const arms = [[g.v.side * r.loadArm, rose, h * 0.86], [s.arm, color, h * 0.95]];
  for (const [d, c, y] of arms) {
    const X = g.x + d * g.cm, text = fmt(Math.abs(d), 0) + ' cm', middle = Math.max(30, (g.x + X) / 2);
    line([[g.x, y], [X, y]], c, 2.5); for (const e of [g.x, X]) line([[e, y - 5], [e, y + 5]], c, 2.5);
    label(text, middle, y - 13, c, 'center', 14);
  }
}

export function mount(root) {
  return experiment(root, {
    id: 'lever-classes', model: lever, draw,
    fields: [
      choice('lever', L('Lever', 'Tuas'), NAMES),
      range('load', L('Load (N)', 'Beban (N)'), 5, 500, 5, 200, 'N'),
      range('effort', L('Effort (N)', 'Kuasa (N)'), 0, 1000, 5, 50, 'N'),
      range('arm', L('Effort arm: fulcrum to effort (cm)', 'Lengan kuasa: titik tumpu ke kuasa (cm)'), 2, 140, 1, 60, 'cm'),
    ],
    limit: (s, key) => { const v = LEVERS[s.lever]; return key === 'lever' ? { arm: v.arm, load: v.load } : { arm: Math.min(v.to, Math.max(v.from, s.arm)) }; },
    drag: {
      handle: (s, r, w, h) => { const [x, y] = layout(w, h, s, r).at(s.arm); return { x, y, label: T('Place of the effort', 'Tempat kuasa') }; },
      move: (x, y, s, w, h) => { const g = layout(w, h, s, lever(s)); return { arm: Math.round((x - g.x) / g.cm) }; },
    },
    describe: (s, r) => [
      [T('Load', 'Beban') + ': ' + s.load + ' N, ' + fmt(r.loadArm, 0) + ' cm ' + T('from the fulcrum', 'dari titik tumpu'), rose],
      [T('Effort', 'Kuasa') + ': ' + s.effort + ' N, ' + s.arm + ' cm ' + T('from the fulcrum', 'dari titik tumpu'), r.lifts ? mint : gold],
      r.lifts ? [T('It lifts. The load moves', 'Terangkat. Beban bergerak') + ' ' + fmt(r.rise, 1) + ' cm, ' + T('the effort', 'kuasa') + ' ' + fmt(r.move, 1) + ' cm.', ink]
        : [T('Not enough: the load does not move.', 'Belum cukup: beban tidak bergerak.'), gold],
    ],
    note: L('Drag the white point to move the effort along the bar. Each lever has its own scale. The weight of the bar itself is left out.',
      'Seret titik putih untuk memindahkan kuasa di sepanjang batang. Setiap tuas punya skala sendiri. Berat batang itu sendiri diabaikan.'),
    lab: {
      title: L('Which lever helps your muscles?', 'Tuas mana yang membantu ototmu?'),
      predict: L('Put the four levers in order: which one needs the smallest effort compared with its load, and which one the largest?',
        'Urutkan keempat tuas: mana yang memerlukan kuasa terkecil dibandingkan bebannya, dan mana yang terbesar?'),
      procedure: [
        L('Crowbar, load 200 N, effort arm 60 cm: raise the effort until it just lifts, then record.', 'Linggis, beban 200 N, lengan kuasa 60 cm: naikkan kuasa sampai beban tepat terangkat, lalu catat.'),
        L('Find the smallest effort at 30 cm and at 80 cm as well. Record both.', 'Cari juga kuasa terkecil pada 30 cm dan 80 cm. Catat keduanya.'),
        L('Do the same once for the wheelbarrow at 100 cm, the fishing rod at 40 cm and the forearm at 4 cm.', 'Lakukan hal yang sama sekali untuk gerobak dorong pada 100 cm, joran pada 40 cm, dan lengan bawah pada 4 cm.'),
        L('For each row, multiply load × load arm and effort × effort arm.', 'Untuk setiap baris, kalikan beban × lengan beban dan kuasa × lengan kuasa.'),
      ],
      columns: [
        { key: 'lever', label: L('Lever', 'Tuas') }, column('load', L('Load (N)', 'Beban (N)'), 0), column('loadArm', L('Load arm (cm)', 'Lengan beban (cm)'), 0), column('effort', L('Effort (N)', 'Kuasa (N)'), 0), column('arm', L('Effort arm (cm)', 'Lengan kuasa (cm)'), 0),
        column('rise', L('Load moves (cm)', 'Beban bergerak (cm)'), 1), column('move', L('Effort moves (cm)', 'Kuasa bergerak (cm)'), 1),
      ],
      graph: { x: 'arm', y: 'effort' },
      measure(s, r) {
        if (!r.lifts) throw new Error(T('The load does not move yet', 'Beban belum bergerak'));
        return { lever: T(NAMES[s.lever].en, NAMES[s.lever].id), load: s.load, loadArm: r.loadArm, effort: s.effort, arm: s.arm, rise: r.rise, move: r.move };
      },
      conclude: L('Which levers save effort, and what do you pay for it? What do you gain from a lever that needs more effort than the load?',
        'Tuas mana yang menghemat kuasa, dan apa harganya? Apa keuntungan tuas yang memerlukan kuasa lebih besar daripada bebannya?'),
    },
  });
}
