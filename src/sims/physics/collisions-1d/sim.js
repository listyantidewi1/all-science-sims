import { experiment, range, column, L, T, fmt, blue, gold, ink, mint, faint, grid } from '../../../lib/experiment.js';
import { collision } from './model.js';

function phase(m) {
  if (!m.approaching) return T('No collision', 'Tidak terjadi tumbukan');
  return m.hit ? T('After contact', 'Setelah kontak') : T('Before contact', 'Sebelum kontak');
}

function draw({ctx, w, h, label, box, line, dot, arrow}, s, m) {
  label(phase(m), 16, 24, ink, 'left', 15);
  label(fmt(m.t) + ' s', w-16, 24, mint, 'right');
  const y = h * 0.46;
  const r = Math.min(w/20, 24);
  // The same horizontal scale applies to both balls. Widen for extreme speeds.
  const scale = (w/2 - 2*r - 12) / Math.max(3, Math.abs(m.x1), Math.abs(m.x2));
  const centre = w/2;
  box(8,y+r,w-16,8,grid,4);
  for (let i = -9; i <= 9; i++) {
    const x = centre + i*scale;
    if (x >= 10 && x <= w-10) line([[x,y+r+9],[x,y+r+15]],faint,1);
  }
  label('0 m',centre,y+r+30,faint);
  const vmax = Math.max(1,Math.abs(m.a),Math.abs(m.b));
  for (const [name,color,edge,v,side] of [['A',blue,m.x1,m.a,-1],['B',gold,m.x2,m.b,1]]) {
    const x = centre + edge*scale + side*r;
    const gradient = ctx.createRadialGradient(x-r/3,y-r/3,1,x,y,r);
    gradient.addColorStop(0,'#fff');
    gradient.addColorStop(1,color);
    dot(x,y,r,gradient,color,1);
    label(name,x,y,'#102238');
    const level = y-r-(side < 0 ? 62 : 26);
    line([[x,level],[x,y-r-4]],color,1,[2,4]);
    if (Math.abs(v) > 1e-9) {
      const available = v > 0 ? w-x-8 : x-8;
      const length = Math.min(available, 12 + (w/6)*Math.abs(v)/vmax);
      arrow(x,level,x+Math.sign(v)*length,level,color);
    } else dot(x,level,3,color);
  }
  label(T('Right is positive →','Arah kanan positif →'), centre,h-69,ink);
  label(T('One tick = 1 m','Jarak antartanda = 1 m'),centre,h-40,faint, 'center',14);
}

export function mount(root) {
  const velocity = (name, key, value) => range(key,L(name+' initial (m/s)',name+' awal (m/s)'),-8,8,0.1,value,'m/s');
  return experiment(root, {
    id: 'collisions-1d', model: collision, draw, timeline: { seconds: 4 },
    fields: [
      range('m1',L('Mass A (kg)','Massa A (kg)'),0.5,10,0.1,1,'kg'),
      velocity('v₁','v1',4),
      range('m2',L('Mass B (kg)','Massa B (kg)'),0.5,10,0.1,1,'kg'),
      velocity('v₂','v2',-2),
      range('e',L('Restitution e','Restitusi e'),0,1,0.05,1),
    ].map((f,i) => ({...f, paramKey: ['m1-kg','v1-initial-m-s','m2-kg','v2-initial-m-s','restitution-e-1-elastic-0-stick'][i]})),
    describe: (s,m) => [
      [phase(m)],
      ['A · '+fmt(s.m1,1)+' kg · '+fmt(m.a)+' m/s',blue],
      ['B · '+fmt(s.m2,1)+' kg · '+fmt(m.b)+' m/s',gold],
      ['Σp = '+fmt(m.p)+' kg·m/s · Eₖ = '+fmt(m.k)+' J'],
      [m.hit ? T('Converted energy','Energi yang berubah bentuk')+' = '+fmt(m.k0-m.k)+' J'
        : m.approaching ? T('Contact at 50%','Kontak pada 50%') : T('Try v₁ > v₂','Coba v₁ > v₂'),mint],
    ],
    note: L('A starts on the left. No friction or walls. One second plays in four seconds. Balls and arrows are schematic. The scale widens to keep both balls in view.',
      'A mulai di kiri. Tanpa gesekan atau dinding. Satu detik diputar selama empat detik. Bola dan panah berupa skema. Skala menyesuaikan agar kedua bola tetap terlihat.'),
    lab: {
      title: L('Momentum and energy','Momentum dan energi'),
      predict: L('Two 1 kg balls start at +4 and −2 m/s. For e = 1, what velocities do you expect after contact?',
        'Dua bola masing-masing 1 kg mulai dengan kecepatan +4 dan −2 m/s. Untuk e = 1, berapa perkiraan kecepatan setelah kontak?'),
      procedure: [
        L('Set both masses to 1 kg, v₁ to 4 m/s and v₂ to −2 m/s. Play at e = 1 and record after contact.',
          'Atur kedua massa ke 1 kg, v₁ ke 4 m/s dan v₂ ke −2 m/s. Putar dengan e = 1 lalu catat setelah kontak.'),
        L('Change only e. Repeat at 0.75, 0.50, 0.25 and 0. Record both velocities each time.',
          'Ubah hanya e. Ulangi pada 0,75 lalu 0,50 lalu 0,25 dan 0. Catat kedua kecepatan setiap kali.'),
        L('Compare total momentum and kinetic energy before and after each collision.',
          'Bandingkan momentum total dan energi kinetik sebelum dan sesudah setiap tumbukan.'),
      ],
      columns: [
        column('m1','m₁ (kg)',1), column('m2','m₂ (kg)',1),
        column('v1','v₁ (m/s)'), column('v2','v₂ (m/s)'), column('e','e'),
        column('a','v₁′ (m/s)'), column('b','v₂′ (m/s)'),
        column('p0','Σp (kg·m/s)'), column('p','Σp′ (kg·m/s)'),
        column('k0','Eₖ (J)'), column('k','Eₖ′ (J)'),
      ],
      graph: {x:'e',y:'k'},
      measure: (s,m) => {
        if (!m.approaching) throw new Error(T('Set v₁ above v₂ first','Atur v₁ lebih besar dari v₂ dahulu'));
        if (!m.hit) throw new Error(T('Reach contact at 50% first','Capai kontak pada 50% dahulu'));
        const {a,b,p0,p,k0,k} = m;
        return {...s,a,b,p0,p,k0,k};
      },
      conclude: L('Use two rows. Which totals stayed the same? Where could any decrease in kinetic energy go?',
        'Gunakan dua baris. Besaran total mana yang tetap sama? Jika energi kinetik berkurang, ke mana energi itu berpindah?'),
    },
  });
}
