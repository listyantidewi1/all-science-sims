import { meter, oval, glass, linear } from '../../../lib/apparatus.js';
import { mix } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, rose, ink, faint } from '../../../lib/experiment.js';

const NAMES = { acetate: L('acetic acid and acetate', 'asam asetat dan asetat'), phosphate: L('H₂PO₄⁻ and HPO₄²⁻', 'H₂PO₄⁻ dan HPO₄²⁻'), ammonia: L('NH₄⁺ and NH₃', 'NH₄⁺ dan NH₃'), x: L('X, an acid and its salt', 'X, suatu asam dan garamnya') };
const PARTNERS = { acetate: ['CH₃COOH', 'CH₃COO⁻'], phosphate: ['H₂PO₄⁻', 'HPO₄²⁻'], ammonia: ['NH₄⁺', 'NH₃'], x: ['HX', 'X⁻'] };
const say = (v) => T(v.en, v.id), dose = (v) => v === 0 ? T('nothing', 'tidak ada') : fmt(Math.abs(v), 1) + ' mL ' + (v > 0 ? 'NaOH' : 'HCl');
const INDICATOR = [[0, 214, 40, 57], [3, 240, 110, 50], [5, 245, 200, 60], [7, 90, 190, 90], [9, 50, 150, 190], [11, 60, 80, 190], [14, 110, 50, 160]];
const tint = (pH) => { const v = Math.min(14, Math.max(0, pH)), i = Math.max(1, INDICATOR.findIndex(([at]) => at >= v)), [a, ...from] = INDICATOR[i - 1], [b, ...to] = INDICATOR[i]; return `rgb(${from.map((c, k) => Math.round(c + (to[k] - c) * (v - a) / (b - a))).join(',')})`; };

const amountLabel = v => (v<.01?'<'+fmt(.01,2):fmt(v,2))+' mmol';

function draw(g,s,r) {
  const {w,h,line,box,label,ctx} = g;
  const radius = Math.min(w*.188,(h-158)*.36), top = 82, bottom = h-114;
  const volume = 100+Math.abs(s.added), Y = ml => bottom-(bottom-top)*ml/145;
  function beaker(x,pH,name) {
    const a = x-radius, b = x+radius;
    const body = new Path2D();
    body.moveTo(a-5,top-3);
    body.lineTo(a,top+7);
    body.lineTo(a,bottom);
    body.ellipse(x,bottom,radius,10,0,Math.PI,0,true);
    body.lineTo(b,top);
    oval(ctx,x,bottom+10,radius+7,8,'#040d19');
    oval(ctx,x,top,radius,8,'#aaccee14','#b7d8ee');
    const probe = x+radius*.27;
    meter(g,probe,9,bottom-14,'pH '+fmt(pH,2));
    oval(ctx,probe,bottom-16,5,7,'#d4eeff','#829cb5');
    const surface = Y(volume);
    ctx.save();
    ctx.clip(body);
    ctx.globalAlpha = .73;
    box(a,surface,radius*2,bottom+11-surface,tint(pH),0);
    ctx.globalAlpha = .85;
    oval(ctx,x,surface,radius,7,tint(pH),'#ffffffaa');
    ctx.fillStyle = linear(ctx,a,radius*2,['#05101d55','#ffffff14','#07214070']);
    ctx.fillRect(a,surface+7,radius*2,bottom-surface+4);
    ctx.restore();
    glass(ctx,body,x,radius);
    line([[b-7,top+12],[b-7,bottom-9]],'#e2faffaa',2);
    // One scale for both beakers. The centre of the meniscus meets the mark.
    for(let ml=20;ml<=120;ml+=10) {
      const y = Y(ml);
      line([[a+4,y],[a+(ml%20?11:18),y]],'#eefaff',1.6);
      if(ml%40===0) {
        box(a+20,y-9,30,18,'#0c2238db',4);
        label(String(ml),a+35,y,ink,'center',12);
      }
    }
    label('mL',a+21,top+10,ink,'center',12);
    label(name,x,bottom+31,ink,'center',14);
  }
  const d = Math.min(w*.25,radius*1.4);
  beaker(w/2-d,r.water,T('Initially water','Awalnya air'));
  beaker(w/2+d,r.pH,T('Buffer','Penyangga'));

  const half = Math.min(w/2-14,245);
  box(w/2-half,h-67,2*half,58,'#081523',10);
  const span = half-20;
  [r.acid,r.base].forEach((amount,i)=>{
    const x = w/2+(i-.5)*half, color = i?blue:rose;
    label(PARTNERS[s.pair][i],x,h-54,color,'center',14);
    box(x-span/2,h-42,span,7,'#374764',4);
    box(x-span/2,h-42,span*amount/r.all,7,color,4);
    label(amountLabel(amount),x,h-22,ink,'center',13);
  });
}

export function mount(root) {
  return experiment(root, {
    id: 'buffer-ph', model: mix, draw,
    fields: [
      choice('pair', L('Acid and its partner', 'Asam dan pasangannya'), NAMES),
      { key: 'strength', label: L('Both together (mol/L)', 'Keduanya bersama (mol/L)'), value: '0.1', options: ['0.02', '0.1', '0.5'].map((v) => ({ value: v, label: L(v, v.replace('.', ',')) })) },
      { ...range('share', L('Share of the base partner (%)', 'Bagian pasangan basa (%)'), 0, 100, 5, 50), format: String },
      { ...range('added', L('Added to both beakers (1 mol/L)', 'Ditambahkan ke kedua gelas (1 mol/L)'), -20, 20, 0.5, 0), format: dose },
    ],
    describe: (s, r) => [[T('Buffer: pH ', 'Penyangga: pH ') + fmt(r.pH, 2), gold], [T('Initially water, pH ', 'Awalnya air, pH ') + fmt(r.water, 2), ink], ...[r.acid,r.base].map((amount,i)=>[PARTNERS[s.pair][i]+' '+amountLabel(amount),i?blue:rose])],
    note: L('Each beaker starts with 100 mL. Move the last slider to the left to add hydrochloric acid, to the right to add sodium hydroxide, always the same amount to both. An indicator colours the liquids. The bars show how much of the acid (red) and of its base partner (blue) is there now.', 'Setiap gelas mulai dengan 100 mL. Geser slider terakhir ke kiri untuk menambah asam klorida, ke kanan untuk natrium hidroksida, selalu sama banyak ke keduanya. Indikator mewarnai cairannya. Batang menunjukkan berapa banyak asam (merah) dan pasangan basanya (biru) sekarang.'),
    lab: {
      title: L('A liquid that defends its pH', 'Cairan yang mempertahankan pH-nya'),
      predict: L('2 mL of acid turn pure water from pH 7 to 1.7. What will the same 2 mL do to the buffer: less, equally much or nothing?', '2 mL asam mengubah air murni dari pH 7 menjadi 1,7. Apa pengaruh 2 mL yang sama pada penyangga: lebih sedikit, sama besar, atau tidak ada?'),
      procedure: [
        L('Acetic acid and acetate, 0.1 mol/L, 50%. Record nothing added, then 1, 2, 3, 4, 5 and 6 mL HCl. When does the defence break down? Look at the bars.', 'Asam asetat dan asetat, 0,1 mol/L, 50%. Catat tanpa tambahan, lalu 1, 2, 3, 4, 5, dan 6 mL HCl. Kapan pertahanannya runtuh? Lihat batangnya.'),
        L('Do the same with NaOH. Which partner is used up now?', 'Lakukan hal yang sama dengan NaOH. Pasangan mana yang habis sekarang?'),
        L('Add 4 mL HCl at 0.02, 0.1 and 0.5 mol/L. What does a more concentrated buffer do better? Is its own pH different?', 'Tambahkan 4 mL HCl pada 0,02; 0,1; dan 0,5 mol/L. Apa kelebihan penyangga yang lebih pekat? Apakah pH awalnya berbeda?'),
        L('Nothing added: record a share of 10, 25, 50, 75 and 90% at 0.5 mol/L. By how much does the pH change from 50% to 90%?', 'Tanpa tambahan: catat bagian 10, 25, 50, 75, dan 90% pada 0,5 mol/L. Berapa perubahan pH dari 50% ke 90%?'),
        L('Find the pKa of X with a single measurement. Which share do you choose, and why?', 'Tentukan pKa X dengan satu pengukuran saja. Bagian berapa yang kamu pilih, dan mengapa?'),
      ],
      columns: [{ ...column('name', L('Pair', 'Pasangan')), format: String }, { ...column('strength', L('Together (mol/L)', 'Bersama (mol/L)')), format: (v) => fmt(v, 2) }, { ...column('share', L('Base partner (%)', 'Pasangan basa (%)')), format: String }, { ...column('added', L('Added (mL, − acid, + base)', 'Ditambahkan (mL, − asam, + basa)')), format: (v) => fmt(v, 1).replace('-', '−') }, { ...column('pH', L('pH of the buffer', 'pH penyangga')), format: (v) => fmt(v, 2) }, { ...column('water', L('pH of the water', 'pH air')), format: (v) => fmt(v, 2) }],
      graph: { x: 'added', y: 'pH' },
      measure: (s, r) => ({ name: PARTNERS[s.pair].join(' / '), strength: Number(s.strength), share: s.share, added: s.added, pH: r.pH, water: r.water }),
      conclude: L('Where does the added acid go in a buffer? Which two things must you know to make a buffer with a wanted pH, and which decides how much it can take?', 'Ke mana asam yang ditambahkan pergi dalam penyangga? Dua hal apa yang harus diketahui untuk membuat penyangga dengan pH tertentu, dan apa yang menentukan daya tahannya?'),
    },
  });
}
