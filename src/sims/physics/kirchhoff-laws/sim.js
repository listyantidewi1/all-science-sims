import { circuit } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, ink, faint, grid } from '../../../lib/experiment.js';

function draw({w,h,box,label,line,arrow,dot},s,m) {
  const a=40,b=w*0.48,c=w-42,top=76,low=h-63,mid=(top+low)/2;
  label(T('Battery','Baterai'),16,24,ink,'left');
  label(T('Parallel loads','Beban paralel'),w-16,24,ink,'right');
  box(13,top-16,71,low-top+32,'#1d3853',12);
  line([[a,top],[c,top],[c,low],[a,low],[a,top]],faint,3);
  line([[b,top],[b,low]],faint,3);
  function resistor(x,y,name,v,color) {
    box(x-10,y-23,20,46,color,2);
    for (const dy of [-15,-6,10]) line([[x-9,y+dy],[x+9,y+dy]],'#0c2036',3);
    label(name,x+18,y-9,color,'left');
    label(fmt(v,1)+' Ω',x+18,y+11,ink,'left',14);
  }
  resistor(a,mid-45,'r',s.r,gold);
  box(a-20,mid+31,40,27,'#1d3853',0);
  line([[a-16,mid+36],[a+16,mid+36]],ink,4);
  line([[a-8,mid+52],[a+8,mid+52]],ink,4);
  label('+',a-16,mid+21,gold);
  label('−',a-16,mid+64,ink);
  label('ε',a+25,mid+44,gold,'left');
  for (const [x,key,color] of [[b,'R₁',blue],[c,'R₂',mint]]) {
    const first=x===b;
    dot(x,top,5,color); dot(x,low,5,color);
    const y=mid+20;
    box(x-10,y-23,20,46,color,2);
    for (const dy of [-15,-6,10]) line([[x-9,y+dy],[x+9,y+dy]],'#0c2036',3);
    label(key,x-18,y-8,color,'right');
    label((first?s.R1:s.R2)+' Ω',x-18,y+12,ink,'right',14);
    arrow(x,top+13,x,top+42,color);
    dot(x,top+65,16,'#0a1526',color);
    label(first?'A₁':'A₂',x,top+65,color);
  }
  const am=(a+b)/2;
  dot(am,top,16,'#0a1526',gold);label('A',am,top,gold);
  arrow(am+22,top,b-12,top,gold);
  arrow(b-12,low,am+10,low,faint);
  for(const [x,y] of [[(a+b)/2,mid+68],[(b+c)/2,mid+68]]) {
    dot(x,y,16,null,grid); label(x< b?'1':'2',x,y,faint);
  }
  // Ideal voltmeter across the battery terminals, a load or the internal resistance.
  const x=s.probe==='second'?c:s.probe==='first'?b:a;
  const u=x===c?c-34:x===b?b+34:a+43;
  const y0=s.probe==='loss'?mid-79:top, y1=s.probe==='loss'?mid-12:low;
  const meterY=s.probe==='loss'?mid-45:low-32;
  const vx=s.probe==='loss'?a+92:u;
  const wire=s.probe==='loss'?[[a,y0],[vx,y0],[vx,y1],[a,y1]]:[[x,y0],[vx,y0+15],[vx,y1-15],[x,y1]];
  line(wire,'#d2b8ff',1.8,[4,4]);dot(vx,meterY,14,'#251d40','#d2b8ff');label('V',vx,meterY,'#d2b8ff');
  label(T('Voltmeter','Voltmeter')+'  '+fmt(m.meter)+' V',w/2,h-23,'#d2b8ff');
}
export function mount(root) {
  return experiment(root,{
    id:'kirchhoff-laws',model:circuit,draw,
    fields:[
      choice('probe',L('Voltmeter across','Ukur tegangan pada'),{
        battery:L('Battery terminals','Terminal baterai'),first:'R₁',second:'R₂',loss:L('Internal resistance','Hambatan dalam'),
      }),
      range('E',L('Electromotive force ε','Gaya gerak listrik ε'),3,18,1,12,'V'),
      range('r',L('Internal resistance r','Hambatan dalam r'),0,4,0.5,1,'Ω'),
      range('R1',L('Load R₁','Beban R₁'),2,18,1,6,'Ω'),
      range('R2',L('Load R₂','Beban R₂'),2,18,1,6,'Ω'),
    ],
    describe:(s,m)=>[
      [T('A · total','A · total')+' = '+fmt(m.I,3)+' A',gold],
      ['A₁ = '+fmt(m.I1,3)+' A  ·  A₂ = '+fmt(m.I2,3)+' A',blue],
      [T('Terminal voltage','Tegangan jepit')+' = '+fmt(m.U)+' V · Ir = '+fmt(m.loss)+' V',mint],
      ['ε − Ir − I₁R₁ = 0 V  ·  I₁R₁ − I₂R₂ = 0 V'],
      [T('Power lost inside the battery','Daya yang hilang di baterai')+' = '+fmt(m.I*s.r*m.I)+' W'],
    ],
    note:L('Ideal meters and wires. Dotted leads show the voltmeter connections. Arrows show conventional current. The shaded battery contains a source ε and a series resistance r. Values are rounded.',
      'Alat ukur dan kabel ideal. Garis putus-putus menunjukkan sambungan voltmeter. Panah menunjukkan arus konvensional. Baterai yang diarsir memuat sumber ε dan hambatan seri r. Nilai dibulatkan.'),
    lab:{
      title:L('Inside a battery','Di dalam baterai'),
      predict:L('If only r changes, what happens to the voltage at the terminals?','Jika hanya r yang berubah, bagaimana tegangan jepitnya?'),
      procedure:[
        L('Use ε = 12 V and two 6 Ω loads. Connect the meter across the terminals.','Gunakan ε = 12 V dan dua beban 6 Ω. Pasang voltmeter pada terminal baterai.'),
        L('Record r = 0, 1, 2, 3 and 4 Ω. At each setting check both branch currents.','Catat saat r = 0, 1, 2, 3 dan 4 Ω. Periksa kedua arus cabang tiap kali.'),
      ],
      columns:[column('r','r (Ω)'),column('U',L('Terminal (V)','Jepit (V)')),column('I','I (A)',3),column('I1','I₁ (A)',3),column('I2','I₂ (A)',3)],
      graph:{x:'r',y:'U'},measure:(s,m)=>({r:s.r,...m}),
      conclude:L('Use two rows to explain the voltage change. Does the sum of the branch currents match the total within rounding?','Jelaskan perubahan tegangan dengan dua baris data. Apakah jumlah arus cabang sesuai dengan arus total setelah pembulatan?'),
    },
  });
}
