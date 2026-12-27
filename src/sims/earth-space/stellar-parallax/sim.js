import { experiment, L, T, range, choice, column, blue, gold, mint, ink, faint, grid, fmt } from '../../../lib/experiment.js';
import { tr } from '../../../i18n/index.js';
import { observe } from './model.js';

const targets={
  custom:L('Set a distance','Atur jarak'), proxima:'Proxima Centauri',
  sirius:'Sirius', vega:'Vega', polaris:'Polaris', x:L('Star X','Bintang X'),
};

function draw(d,s,r) {
  const {w,h,box,dot,line,label}=d;
  const x=w/2, y=h*0.255, radius=Math.min(w*0.19,h*0.168);
  const u=x+radius*r.baseline, v=y-radius*r.along;
  label(T('Orbit from above','Orbit dari atas'),x,17,ink,'center',14);
  dot(x,y,radius,null,'#536e8c',1.5);
  line([[x-radius,y],[x+radius,y]],faint,1,[4,4]);
  line([[u,v],[u,y]],blue,1.5,[3,3]);
  dot(x,y,10,gold);
  dot(u,v,6,blue,ink,1.5);
  label('0',x-radius-18,y,faint,'right',14);
  label('6',x+radius+18,y,faint,'left',14);
  label(T('Month ','Bulan ')+fmt(r.month,2),x,y+radius+18,blue,'center',14);

  // A fixed coordinate system across observations. Always show its limits.
  const top=h*0.52, mid=h*0.72, half=w/2-34;
  const pos=a=>x+half*a/r.scale;
  box(7,top,w-14,h-top-7,'#06111f',12);
  for(let i=0;i<47;i++) dot(17+(i*97)%(w-34),top+42+(i*59)%(h-top-118),0.8+(i%3)*0.33,'#657b9c');
  label(T('Sky position (mas)','Posisi di langit (mas)'),x,top+19,ink,'center',15);
  for (let i=-2;i<=2;i++) {
    const a=r.scale*i/2;
    line([[pos(a),top+38],[pos(a),h-53]],i?grid:faint,1);
    label(fmt(a,Number.isInteger(a)?0:1),pos(a),h-39,faint,'center',12);
  }
  line([[pos(-r.scale),mid],[pos(r.scale),mid]],grid,1);
  if(Math.abs(r.offset)<=r.scale) {
    const star=pos(r.offset);
    dot(star,mid,11,'#65e7b126',mint,1);
    dot(star,mid,4,ink);
    line([[star,mid+13],[star,h-53]],mint,1,[3,3]);
    label(T('Offset ','Simpangan ')+fmt(r.offset,2)+' mas',x,h-16,mint,'center',14);
  } else {
    const sign=Math.sign(r.offset);
    d.arrow(x+sign*(half-26),mid,x+sign*half,mid,gold);
    label(T('Widen the scale','Perlebar skala'),x,h-16,gold,'center',14);
  }
}

export function mount(root) {
  return experiment(root,{
    id:'parallax-observations-v2',
    fields:[
      choice('target',L('Target','Sasaran'),targets),
      {...range('distance',L('Distance (pc)','Jarak (pc)'),1,200,0.01,10),paramKey:'distance-parsec',visible:s=>s.target==='custom'},
      range('drift',L('Proper motion (mas/year)','Gerak diri (mas/tahun)'),-40,40,5,0),
      choice('window',L('Scale limit (mas)','Batas skala (mas)'),{wide:'±1100',medium:'±110',fine:'±11'}),
    ],
    timeline:{seconds:12,label:L('Month','Bulan'),step:1,format:v=>fmt(v*0.12,2),keep:['window']},
    model:(s,f)=>({...observe(s,f),scale:{wide:1100,medium:110,fine:11}[s.window]}),
    draw,
    describe:(s,r)=>[
      [tr(targets[s.target])+(r.known===null?'':' · '+fmt(r.known,2)+' pc')],
      [T('Month ','Bulan ')+fmt(r.month,2)+' · '+T('Earth x ','Bumi x ')+fmt(r.baseline,2)+' AU',blue],
      [T('Sky position ','Posisi di langit ')+fmt(r.offset,2)+' mas',mint],
    ],
    note:L('The top view shows Earth orbiting the Sun. The lower strip measures one sky coordinate against fixed distant stars. The star lies in the orbital plane in this model. Named examples use approximate distances only. 1,000 milliarcseconds (mas) = 1 arcsecond (″).',
      'Gambar atas menunjukkan Bumi mengitari Matahari. Panel bawah mengukur satu koordinat langit terhadap bintang latar yang dianggap tetap. Dalam model ini bintang berada di bidang orbit. Contoh bintang bernama hanya memakai perkiraan jaraknya. 1.000 milidetik busur (mas) = 1 detik busur (″).'),
    lab:{
      title:L('Measure a star’s shift','Ukur pergeseran bintang'),
      predict:L('How will doubling distance change the separation of the two extreme readings?',
        'Jika jarak menjadi dua kali lipat, bagaimana selisih dua bacaan paling ekstrem berubah?'),
      procedure:[
        L('Keep proper motion at zero. At 10 pc record months 0, 3, 6, 9 and 12. Use the ±110 mas scale. Repeat months 0 and 6 at 20 and 40 pc.',
          'Pertahankan gerak diri nol. Pada 10 pc catat bulan 0, 3, 6, 9 dan 12. Gunakan skala ±110 mas. Ulangi bulan 0 dan 6 pada 20 dan 40 pc.'),
        L('Choose star X. Find the maximum shift between two dates. Halve it to get parallax in mas. Divide 1,000 by that parallax to find the distance in pc.',
          'Pilih bintang X. Cari pergeseran maksimum antara dua waktu. Bagi dua untuk memperoleh paralaks dalam mas. Bagi 1.000 dengan paralaks itu untuk mencari jarak dalam pc.'),
        L('For X set proper motion to +20 mas/year. Record months 0, 6 and 12. Compare month 6 with the average of months 0 and 12.',
          'Untuk X atur gerak diri +20 mas/tahun. Catat bulan 0, 6 dan 12. Bandingkan bulan 6 dengan rata-rata bulan 0 dan 12.'),
      ],
      conclude:L('Show your distance estimate using two readings. What would go wrong if you ignored the drift?',
        'Tunjukkan perkiraan jarakmu dari dua bacaan. Apa akibatnya jika kamu mengabaikan gerak diri?'),
      columns:[column('target',L('Target','Sasaran')),column('pc',L('Given (pc)','Diketahui (pc)')),
        column('drift',L('Motion (mas/yr)','Gerak (mas/tahun)'),0),column('month',L('Month','Bulan')),
        column('baseline',L('Earth x (AU)','Bumi x (AU)')),column('offset',L('Position (mas)','Posisi (mas)'))],
      graph:{x:'month',y:'offset'},
      measure:(s,r)=>({target:tr(targets[s.target]),pc:r.known??'?',drift:s.drift,
        month:r.month,baseline:r.baseline,offset:r.offset}),
    },
  });
}
