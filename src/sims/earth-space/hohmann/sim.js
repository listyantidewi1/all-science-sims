import { experiment, L, T, column, range, choice, blue, ink, mint, gold, fmt } from '../../../lib/experiment.js';
import { tr } from '../../../i18n/index.js';
import { transfer } from './model.js';

const routes={
  mars:L('Earth → Mars','Bumi → Mars'), venus:L('Earth → Venus','Bumi → Venus'),
  jupiter:L('Earth → Jupiter','Bumi → Jupiter'),
  geo:L('Low Earth orbit → GEO','Orbit rendah Bumi → GEO'),
  x:L('Unknown orbit X','Orbit X yang belum diketahui'),
  custom:L('Set solar radii','Atur jari-jari orbit sekitar Matahari'),
};
function stage(r) {
  if (r.same) return T('Same orbit','Orbit sama');
  if (r.f===0) return T('Burn 1','Manuver 1');
  return r.f===1 ? T('Burn 2','Manuver 2') : T('Coasting','Meluncur');
}
function draw(d,s,r) {
  const {w,h,ctx,dot,line,label,arrow}=d, cx=w/2, cy=h/2;
  const scale=(Math.min(w,h)-84)/(2*Math.max(r.start,r.end));
  const xy=E=>[cx+scale*r.a*(Math.cos(E)-r.e),cy-scale*r.b*Math.sin(E)];
  const craft=xy(r.E);
  dot(cx,cy,r.start*scale,null,blue,1.6);
  if (!r.same) {
    dot(cx,cy,r.end*scale,null,mint,1.6);
    const arc=(end)=>Array.from({length:121},(_,i)=>xy(end*i/120));
    line(arc(Math.PI),gold,1.8,[5,4]);
    if(r.f>0)line(arc(r.E),gold,3);
    for(const [i,t] of [[1,0],[2,Math.PI]]) {
      const [x,y]=xy(t);
      dot(x,y,4,ink);
      label(String(i),x+(i===1?15:-15),y+4,ink,'center',13);
    }
  }
  const size=Math.min(11,scale*Math.min(r.start,r.end)*0.4);
  dot(cx,cy,size,r.geo?blue:gold);
  if(r.geo){
    // At this scale the illustrated Earth is a symbol, not a radius scale.
    ctx.fillStyle='#318c75';ctx.beginPath();ctx.arc(cx,cy,size*0.8,1,4);ctx.fill();
  }
  if(!r.same){
    const vx=-r.a*Math.sin(r.E), vy=-r.b*Math.cos(r.E);
    const length=24/Math.hypot(vx,vy);
    arrow(...craft,craft[0]+vx*length,craft[1]+vy*length,ink,2);
  }
  dot(...craft,5,'#0b192b',ink,2);
  label(tr(routes[s.route]),cx,20,ink,'center',15);
  const base=h-19;
  line([[16,base],[34,base]],blue);
  label(T('Start','Awal'),40,base,blue,'left',13);
  if(!r.same){
    line([[w-96,base],[w-78,base]],mint);
    label(T('Target','Tujuan'),w-71,base,mint,'left',13);
    label(stage(r),cx,base,gold,'center',13);
  }
}

export function mount(root) {
  return experiment(root,{
    id:'transfer-observations-v2',
    fields:[
      choice('route',L('Route','Rute'),routes),
      {...range('r1',L('Departure radius','Jari-jari awal'),0.3,5,0.01,1,'AU'),visible:s=>s.route==='custom'},
      {...range('r2',L('Arrival radius','Jari-jari tujuan'),0.3,30,0.01,1.52,'AU'),visible:s=>s.route==='custom'},
      range('speed',L('Playback speed','Kecepatan putar'),0.1,2,0.1,1,'×'),
    ],
    timeline:{seconds:s=>10/s.speed,keep:['speed'],label:L('Time through transfer','Persentase waktu transfer'),
      visible:s=>s.route!=='custom'||s.r1!==s.r2},
    model:transfer,draw,
    describe:(s,r)=>{
      const unit=r.geo?'km':'AU', hidden=s.route==='x';
      const lines=[
        [T('Centre ','Pusat ')+(r.geo?T('Earth','Bumi'):T('Sun','Matahari'))+' · '+fmt(r.start,r.geo?0:2)+' → '+(hidden?'?':fmt(r.end,r.geo?0:2))+' '+unit],
        [stage(r)+' · '+(r.geo?fmt(r.seconds/3600,2)+T(' h',' jam'):fmt(r.seconds/86400,2)+T(' days',' hari')),gold],
      ];
      if(!hidden)lines.push([T('Radius ','Jari-jari ')+fmt(r.radius,r.geo?0:3)+' '+unit,blue]);
      if(r.same || (r.f>0 && r.f<1))lines.push([T('Speed ','Laju ')+fmt(r.speed,3)+' km/s']);
      else lines.push([T('Before → after ','Sebelum → sesudah ')+fmt(r.before,3)+' → '+fmt(r.after,3)+' km/s',mint]);
      return lines;
    },
    note:L('Circular coplanar orbits. Distances are from the centre. Solar presets use rounded radii. GEO is an equatorial Earth orbit. The diagram rescales for each route. Symbols and the direction arrow are not to scale. Burns are instantaneous. Planetary capture and launch are omitted.',
      'Orbit lingkaran sebidang. Jarak dihitung dari pusat. Jari-jari orbit planet dibulatkan. GEO mengitari Bumi di bidang khatulistiwa. Skala berubah menurut rute. Simbol dan panah arah tidak berskala. Manuver dianggap seketika. Peluncuran dan penangkapan oleh gravitasi planet diabaikan.'),
    lab:{
      title:L('Two changes of speed','Dua perubahan laju'),
      predict:L('Will both changes have the same sign on the way to a smaller orbit?',
        'Apakah kedua perubahan bertanda sama saat menuju orbit lebih kecil?'),
      procedure:[
        L('For Mars, record 0%, 25%, 50%, 75% and 100% of travel time. At each burn subtract the speed before from the speed after.',
          'Untuk Mars, catat pada 0%, 25%, 50%, 75% dan 100% waktu tempuh. Pada tiap manuver kurangi laju sesudah dengan laju sebelum.'),
        L('Repeat both burns for Venus and Jupiter. Compare signs. Add the magnitudes for each trip. Which requires the biggest total change?',
          'Ulangi kedua manuver untuk Venus dan Jupiter. Bandingkan tanda. Jumlahkan besar perubahan untuk tiap perjalanan. Mana yang terbesar?'),
        L('At 100% for orbit X record elapsed days. Try solar arrival radii of 2, 3 and 4 AU from 1 AU. Match the time and check a burn speed.',
          'Pada 100% untuk orbit X catat waktu dalam hari. Coba jari-jari tujuan 2, 3 dan 4 AU dari 1 AU. Cocokkan waktu dan periksa laju saat satu manuver.'),
      ],
      conclude:L('Use two speed pairs to defend your prediction. Why is the signed sum a poor measure of the total manoeuvre cost?',
        'Gunakan dua pasang laju untuk menilai dugaanmu. Mengapa menjumlahkan perubahan beserta tandanya kurang tepat untuk membandingkan biaya manuver?'),
      columns:[column('route',L('Route','Rute')),column('unit',L('Radius unit','Satuan jarak')),
        column('start','r₁'),column('end','r₂'),column('percent','%',1),column('time',L('Days','Hari')),column('hours',L('Hours','Jam')),
        column('phase',L('Stage','Tahap')),column('before',L('Before (km/s)','Sebelum (km/s)'),3),
        column('after',L('After (km/s)','Sesudah (km/s)'),3)],
      graph:{x:'percent',y:'before'},
      measure:(s,r)=>({route:tr(routes[s.route]),unit:r.geo?'km':'AU',start:r.start,end:s.route==='x'?'?':r.end,
        percent:r.f*100,time:r.seconds/86400,hours:r.seconds/3600,phase:stage(r),before:r.before,after:r.after}),
    },
  });
}
