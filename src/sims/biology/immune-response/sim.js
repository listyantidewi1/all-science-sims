import { experiment, L, T, choice, column, blue, gold, mint } from '../../../lib/experiment.js';
import { tr, num } from '../../../i18n/index.js';
import { trace } from '../traces.js';
import { response } from './model.js';

const histories = {
  first:L('First encounter with A','Paparan pertama A'),
  same:L('Previously encountered A','Pernah terpapar A'),
  other:L('Previously encountered B','Pernah terpapar B'),
  vaccine:L('Previously vaccinated against A','Pernah divaksin untuk A'),
};

export function mount(root) {
  return experiment(root,{
    id:'anti-a-series-v2', fields:[choice('history',L('Prior exposure','Riwayat paparan'),histories)],
    timeline:{seconds:10,label:L('Day','Hari'),step:5,format:v=>Math.round(v/5)},
    model:response,
    draw(d,s,r) {
      const {w,h,label,box,line,dot}=d;
      const top=66,bottom=h-143;
      trace(d,r,{top,bottom,title:T('Anti-A (units) · day','Anti-A (unit) · hari'),lo:0,hi:36,
        ticks:[0,4,8,12,16,20],series:[['total',blue],['added',gold,[5,4]]]});
      label(T('Total','Total'),w*0.25,18,blue);
      label(T('Rise from day 0','Kenaikan sejak hari 0'),w*0.67,18,gold,'center',14);
      const y=h-77;
      label(T('One dot per assay unit','Satu titik per unit uji'),w/2,y-20);
      box(16,y,w-32,64,'#061423');
      for (let i=0;i<36;i++) {
        const x=24+(w-48)*((i%18)+0.5)/18, cy=y+18+28*Math.floor(i/18);
        dot(x,cy,Math.min(7,(w-48)/44),i<r.baseline?blue:i<Math.round(r.total)?gold:'#263c54');
      }
    },
    describe:(s,r)=>[
      [tr(histories[s.history])+' · '+T('Day ','Hari ')+r.day],
      [T('Starting level ','Kadar awal ')+r.baseline+' · '+T('Total ','Total ')+num(r.total,1),blue],
      [T('Rise since day 0 ','Kenaikan sejak hari 0 ')+num(r.added,1),gold],
      [T('Dots show rounded units','Titik menunjukkan unit yang dibulatkan'),mint],
    ],
    note:L('Fictional daily samples after exposure to antigen A. The solid line shows total antibody against A. The dashed line shows the change from day 0 and overlaps the total if the baseline is zero. No illness outcome is predicted.',
      'Contoh rekaan untuk sampel harian setelah paparan antigen A. Garis utuh menunjukkan total antibodi terhadap A. Garis putus-putus menunjukkan perubahan sejak hari 0 dan berimpit jika kadar awal nol. Model ini tidak memprediksi sakit.'),
    lab:{
      title:L('Does memory match the antigen?','Apakah memori cocok dengan antigen?'),
      predict:L('Will a previous encounter with B speed up the response to A?','Apakah paparan B sebelumnya mempercepat respons terhadap A?'),
      procedure:[
        L('For a first encounter, record days 0, 2, 6, 12 and 20. Find the first day the rise reaches 2 units.','Untuk paparan pertama, catat hari 0, 2, 6, 12 dan 20. Cari hari pertama kenaikan mencapai 2 unit.'),
        L('Repeat with prior A, then prior B. Compare rises at the same time. Check the days on either side of each apparent peak.','Ulangi dengan riwayat A lalu B. Bandingkan kenaikan pada waktu yang sama. Periksa hari sebelum dan sesudah tiap dugaan puncak.'),
        L('Try prior vaccination against A. Which pattern does it resemble?','Coba riwayat vaksinasi untuk A. Pola mana yang mirip?'),
      ],
      conclude:L('Use the day-0 and day-2 readings to distinguish existing antibodies from the new rise. What cannot be learned about protection?','Gunakan data hari 0 dan 2 untuk membedakan antibodi awal dari kenaikan baru. Apa yang belum kamu ketahui tentang perlindungan?'),
      columns:[column('history',L('History','Riwayat')),column('day',L('Day','Hari'),0),
        column('baseline',L('Day 0','Hari 0'),1),column('total',L('Total','Total'),1),column('added',L('Rise','Kenaikan'),1)],
      graph:{x:'day',y:'added'},
      measure:(s,{day,baseline,total,added})=>({history:tr(histories[s.history]),day,baseline,total,added}),
    },
  });
}
