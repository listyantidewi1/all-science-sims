import { experiment, L, T, choice, range, column, blue, mint, gold, fmt } from '../../../lib/experiment.js';
import { tr } from '../../../i18n/index.js';
import { trace } from '../traces.js';
import { glucose } from './model.js';

const activities={rest:L('Rest','Istirahat'),walk:L('Activity, minutes 30–60','Aktivitas, menit 30–60')};
const responses={usual:L('Reference','Acuan'),reduced:L('Reduced','Berkurang')};

export function mount(root) {
  return experiment(root,{
    id:'glucose-balance-v2',
    fields:[range('meal',L('Glucose input','Masukan glukosa'),0,60,30,30,'g'),
      choice('activity',L('Activity','Aktivitas'),activities),choice('feedback',L('Insulin response','Respons insulin'),responses)],
    timeline:{seconds:12,label:L('Time (min)','Waktu (menit)'),format:v=>Math.round(v*1.8)},
    model:glucose,
    draw(d,s,r) {
      const {h,w,label}=d, mid=h*0.5;
      const axis={ticks:[0,30,60,90,120,150,180],band:s.activity==='walk'?[30,60]:null};
      trace(d,r,{...axis,top:40,bottom:mid-30,title:T('Glucose (mmol/L) · minutes','Glukosa (mmol/L) · menit'),
        lo:4,hi:12,series:[['value',gold]]});
      trace(d,r,{...axis,top:mid+58,bottom:h-32,title:T('Signal change · minutes','Perubahan sinyal · menit'),
        lo:0,hi:4,series:[['insulin',blue],['glucagon',mint,[5,3]]]});
      label('Insulin',w*0.28,mid+12,blue,'center',14);
      label(T('Glucagon (– –)','Glukagon (– –)'),w*0.68,mid+12,mint,'center',14);
    },
    describe:(s,r)=>[
      [r.minute+' '+T('min','menit')+' · '+fmt(r.value)+' mmol/L',gold],
      ['Δ '+T('insulin','insulin')+' '+fmt(r.insulin)+' · Δ '+T('glucagon','glukagon')+' '+fmt(r.glucagon)],
      [T('Liver store ','Cadangan hati ')+fmt(r.store)+' g · '+T('Gut ','Usus ')+fmt(r.gut)+' g'],
    ],
    note:L('Fictional three-hour experiment. Signals show extra activity above baseline in model units. The shaded interval marks activity. Values are for comparing mechanisms only. Never use this model to choose meals, exercise or medication.',
      'Percobaan rekaan selama tiga jam. Sinyal menunjukkan tambahan aktivitas di atas nilai awal dalam unit model. Arsiran menandai aktivitas. Bandingkan mekanismenya saja. Jangan gunakan model ini untuk memilih makanan, olahraga atau obat.'),
    lab:{
      title:L('How does feedback change a peak?','Bagaimana umpan balik mengubah puncak?'),
      predict:L('What changes if the same input produces a smaller insulin response?','Apa yang berubah jika masukan yang sama menghasilkan respons insulin lebih kecil?'),
      procedure:[
        L('At rest with 30 g, record minutes 0, 15, 30 and 180. Move the time slider near the highest point to find the peak.','Saat istirahat dengan 30 g, catat menit 0, 15, 30 dan 180. Geser waktu dekat titik tertinggi untuk mencari puncak.'),
        L('Reduce only the insulin response. Locate the new peak and compare the store at minute 180.','Kurangi hanya respons insulin. Cari puncak baru dan bandingkan cadangan pada menit 180.'),
        L('Return to reference. Set 0 g and compare rest with activity at minutes 30, 60 and 180.','Kembali ke acuan. Atur 0 g lalu bandingkan istirahat dan aktivitas pada menit 30, 60 dan 180.'),
      ],
      conclude:L('Which signal rose when glucose fell? Use the change in liver stores as a second piece of evidence.','Sinyal mana yang naik saat glukosa turun? Gunakan perubahan cadangan hati sebagai bukti kedua.'),
      columns:[column('meal',L('Input (g)','Masukan (g)'),0),column('activity',L('Activity','Aktivitas')),
        column('feedback',L('Response','Respons')),column('minute',L('Minute','Menit'),0),column('value','mmol/L'),
        column('store',L('Store (g)','Cadangan (g)')),column('insulin','Δ insulin'),column('glucagon',L('Δ glucagon','Δ glukagon'))],
      graph:{x:'minute',y:'value'},
      measure:(s,{minute,value,store,insulin,glucagon})=>({meal:s.meal,activity:tr(activities[s.activity]),
        feedback:tr(responses[s.feedback]),minute,value,store,insulin,glucagon}),
    },
  });
}
