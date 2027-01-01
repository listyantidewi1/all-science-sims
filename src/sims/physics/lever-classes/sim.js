import { oval } from '../../../lib/apparatus.js';
import { lever, LEVERS, TILT } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, ink, faint, rose } from '../../../lib/experiment.js';

const NAMES = { class1: L('Crowbar', 'Linggis'), class2: L('Wheelbarrow', 'Gerobak dorong'), class3: L('Fishing rod', 'Joran pancing'), forearm: L('Forearm', 'Lengan bawah') };

// Pixels per cm, the fulcrum and the angle of the bar (positive lifts the right side).
function layout(w, h, s, r) {
  const v = LEVERS[s.lever], left = v.side < 0 ? v.loadArm : 0, right = v.side < 0 ? v.to : Math.max(v.loadArm, v.to);
  const cm = (w * 0.74) / (left + right), x = w * 0.13 + left * cm, y = h * 0.52, turn = (r.lifts ? TILT : 0) * v.side;
  return { v, cm, x, y, left, right, at: (d) => [x + d * cm * Math.cos(turn), y - d * cm * Math.sin(turn)] };
}

function moments(s, r) {
  const value = n => fmt(n / 100, n % 100 ? 2 : 0) + ' N·m';
  return [
    [T('Load','Beban'), s.load, r.loadArm, rose],
    [T('Effort','Kuasa'), s.effort, s.arm, gold],
  ].map(([name, force, arm, color]) => ({
    text: name + ' ' + force + ' N', moment: force * arm, reading: value(force * arm), color,
  }));
}

function draw({ ctx, w, h, line, arrow, dot, box, label }, s, r) {
  const g = layout(w,h,s,r), { x, y, at, v } = g;
  const [lx,ly] = at(v.side*r.loadArm), [ex,ey] = at(s.arm);
  const down = s.lever === 'class1', arm = s.lever === 'forearm', rod = s.lever === 'class3';
  const rows = moments(s,r), max = Math.max(...rows.map(m => m.moment));
  box(10,9,w-20,77,'#081728',9);
  rows.forEach(({ text, moment, reading, color },i) => {
    const Y = 25+i*36;
    label(text,23,Y,color,'left',14);
    label(reading,w-23,Y,ink,'right',14);
    box(23,Y+11,w-46,5,'#23394e',2);
    if (moment) box(23,Y+11,(w-46)*moment/max,5,color,2);
  });

  // The dimensions below refer to the horizontal starting position.
  line([[x-g.left*g.cm,y],[x+g.right*g.cm,y]],faint,1.5,[4,5]);
  const ends = [at(-g.left), at(g.right)];
  if (down) {
    line([[x-19,y+31],[x,y+4],[x+19,y+31]],blue,6);
    box(x-25,y+31,50,7,'#5290b2',2);
    line(ends,'#648399',12);
    line(ends,'#c3d8e7',6);
    line([at(g.right*0.82),ends[1]],'#ed824b',14);
  } else if (arm) {
    line([[x,y-87],[x,y]],'#bf845a',26);
    line([[x,y-87],[x,y],ends[1]],'#f1b984',19);
    line(ends,'#ffe1bc',6);
    oval(ctx,lx,ly,17,12,'#f1b984');
    line([[x+4,y-76],[ex,ey]],'#f9bdb4',4);
    oval(ctx,(x+4+ex)/2,(y-76+ey)/2,10,30,'#ca485d','#ff9399',-Math.atan2(ex-x-4,ey-y+76));
  } else if (rod) {
    line(ends,'#cedea6',5);
    line([[x,y],at(0.18*r.loadArm)],'#be8142',11);
    dot(x+18,y+10,9,'#567089',ink);
    for (let i=1;i<=4;i++) dot(...at(r.loadArm*i/4),3,'#10273d',faint,1);
  } else {
    dot(x,y,27,'#08121e',faint,4);
    for (let i=0;i<8;i++) line([[x,y],[x+22*Math.cos(i*Math.PI/4),y+22*Math.sin(i*Math.PI/4)]],faint,2);
    line(ends,'#d59e68',9);
    line([at(110),ends[1]],'#c37c48',13);
    ctx.save();
    ctx.translate(lx,ly); ctx.rotate(r.lifts ? -TILT : 0);
    const span = Math.min(54,34*g.cm);
    line([[-span,-33],[-span*0.63,-6],[span*0.65,-6],[span,-33]],'#609eb4',8);
    for (let i=-1;i<=1;i++) dot(i*span*0.45,-20,10,'#ce8852');
    dot(0,-33,10,'#ffba72');
    line([[-span-3,-34],[span+3,-34]],'#a3d7ef',4);
    ctx.restore();
  }
  if (rod) {
    line([[lx,ly],[lx,ly+40]],ink,1.5);
    oval(ctx,lx,ly+55,10,18,'#ff9879',rose);
    dot(lx-3,ly+45,2,'#233244');
    line([[lx-8,ly+79],[lx,ly+71],[lx+8,ly+79]],rose,4);
  } else if (arm || down) {
    const top = ly-(arm?12:6);
    box(lx-19,top-31,38,31,'#b54760',4);
    box(lx-17,top-29,34,6,rose,2);
    box(lx-7,top-36,14,6,'#f8cdd5',2);
  }
  // Vertical force directions. The effort handle stays on the rotating bar.
  dot(x,y,7,blue,'#07182c',2);
  line([[x,y+(s.lever==='class2'||down?40:10)],[x,y+48]],blue,2);
  label(T('Fulcrum','Titik tumpu'),Math.max(48,x),y+61,blue,'center',13);
  if (s.effort) {
    if (down) arrow(ex,ey-62,ex,ey-13,gold,3);
    else arrow(ex,ey+43,ex,ey+13,gold,3);
  }
  dot(ex,ey,8,ink,gold,3);
  dot(lx,ly,5,rose,'#3b1220',1.5);
  for (const [d,c,Y] of [[v.side*r.loadArm,rose,h-54],[s.arm,gold,h-17]]) {
    const X = x+d*g.cm;
    line([[x,Y],[X,Y]],c,2);
    for (const end of [x,X]) line([[end,Y-5],[end,Y+5]],c,2);
    label(Math.abs(d)+' cm',(x+X)/2,Y-13,c,'center',14);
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
      [T('Starting moments','Momen gaya awal') + ' · ' + moments(s,r).map(m => m.reading).join(' / '), ink],
      [T('Load', 'Beban') + ': ' + s.load + ' N, ' + fmt(r.loadArm, 0) + ' cm ' + T('from the fulcrum', 'dari titik tumpu'), rose],
      [T('Effort', 'Kuasa') + ': ' + s.effort + ' N, ' + s.arm + ' cm ' + T('from the fulcrum', 'dari titik tumpu'), r.lifts ? mint : gold],
      r.lifts ? [T('It lifts. The load moves', 'Terangkat. Beban bergerak') + ' ' + fmt(r.rise, 1) + ' cm, ' + T('the effort', 'kuasa') + ' ' + fmt(r.move, 1) + ' cm.', ink]
        : [T('Not enough: the load does not move.', 'Belum cukup: beban tidak bergerak.'), gold],
    ],
    note: L('Drag the white point to move the effort along the bar. The strips compare starting moments on the same scale for each trial. Distances refer to the horizontal bar. The arrows show effort direction. We ignore bar weight and draw the muscle pull as vertical.',
      'Seret titik putih untuk memindahkan kuasa di sepanjang batang. Kedua pita membandingkan momen gaya awal dengan skala yang sama untuk tiap percobaan. Jarak diukur saat tuas mendatar. Panah menunjukkan arah kuasa. Berat batang diabaikan dan tarikan otot dianggap vertikal.'),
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
