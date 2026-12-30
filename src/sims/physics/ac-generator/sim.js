import { linear, oval } from '../../../lib/apparatus.js';
import { generator, output, flux, TURNS } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, ink, faint, grid } from '../../../lib/experiment.js';

const digits = (v) => Math.abs(v) >= 100 ? 0 : Math.abs(v) >= 10 ? 1 : Math.abs(v) >= 1 ? 2 : 3;
function volts(v) {
  if (Math.abs(v)<1e-10) return '0 V';
  return Math.abs(v)<.1 ? fmt(v*1000,3)+' mV' : fmt(v,digits(v))+' V';
}
const round = (max) => { const p = 10 ** Math.floor(Math.log10(max)); return [1, 2, 5, 10].find((k) => k * p >= max) * p; };


function draw({ ctx,w,h,line,arrow,dot,box,label }, s, r) {
  const cx=w*.255, cy=h*.28, slip=s.rings==='slip';
  const steel=(x,width) => linear(ctx,x,width,['#334964','#c7dbed','#74869e','#41556c']);
  const half=w*.212, thickness=Math.min(35,h*.07);
  for (const side of [-1,1]) {
    const y=cy+side*(cy-12-thickness/2)-thickness/2;
    const paint=linear(ctx,cx-half,2*half,side<0 ? ['#8c2539','#eb5964','#aa253d'] : ['#174882','#4b96ef','#234f97']);
    box(cx-half,y,2*half,thickness,paint,5);
    line([[cx-half+6,y+3],[cx+half-6,y+3]],'#ffffff62',2);
    label(side<0?'N':'S',cx,y+thickness/2,'#fff','center',16);
  }
  const gap=cy-21-thickness;
  for (let i=-2; i<=2; i++) {
    const x=cx+i*half*.4;
    arrow(x,cy-gap,x,cy+gap,'#79b3d57a',1.7);
  }
  const c=Math.cos(r.angle), n=Math.sin(r.angle), rx=w*.634;
  const radius=Math.min(w*.101,gap*.91)*(.53+.47*Math.sqrt(s.area/500));
  const length=w*.126, copper='#ed9351';
  const corner=(end,side) => [cx+end*length+side*radius*c*.48,cy+side*radius*(c*.38-n)];
  const back=c>0?-1:1, front=-back;
  function strand(side) {
    const a=corner(-1,side), b=corner(1,side);
    line([a,b],'#642f1f',8);
    line([a,b],side===1?'#ffc061':'#ca7441',5);
    line([[a[0],a[1]-1],[b[0],b[1]-1]],'#ffe2a9',1);
  }
  strand(back);
  box(cx-half,cy-4,rx-cx+half+24,8,steel(cx-half,w*.6),3);
  // Leave the right side open where the two leads leave the winding.
  line([corner(-1,-1),corner(-1,1)],'#733e24',6);
  line([corner(-1,-1),corner(-1,1)],copper,3);
  strand(front);
  dot(...corner(-1,1),4,gold,'#684015');
  // The two coil ends feed separate collector contacts. The split gaps cross the
  // fixed brushes where the induced voltage is zero.
  const ry=Math.min(30,h*.056), rw=ry*.38, pitch=rw+4;
  const wire='#dc8e51', bx=w*.86, by=cy;
  for (const side of [-1,1]) {
    const a=corner(1,side), x=rx+(slip?side*pitch:0);
    const y=cy+(slip ? side*7 : -side*ry*.8*n);
    const lead=[a,[cx+half,cy+(a[1]-cy)*.65],[x,y]];
    line(lead,'#0b1523',5);
    line(lead,side===1?gold:wire,2);
  }
  for (const x of slip ? [rx-pitch,rx+pitch] : [rx]) {
    oval(ctx,x,cy,rw+2,ry+2,'#23364d','#e78c45');
    oval(ctx,x,cy,rw-2,ry-3,'#102238','#ffd397');
    if (!slip) for (const side of [-1,1]) {
      line([[x+side*rw*n*.56,cy+side*ry*c*.56],[x+side*rw*n*1.35,cy+side*ry*c*1.35]],'#0f2035',5);
    }
  }
  for (const side of [-1,1]) {
    const x=rx+(slip?side*pitch:0), y=cy+side*(ry+7), lead=cy+side*(ry+28);
    box(x-5,y-6,10,12,steel(x-5,10),2);
    line([[x,y+side*5],[x,lead],[bx,lead],[bx,by+side*16]],wire,2.6);
    if (Math.abs(r.volts/r.peak)>.001) {
      const mid=(x+bx)/2, d=-side*Math.sign(r.volts)*Math.min(13,(bx-x)*.25);
      arrow(mid-d,lead,mid+d,lead,gold,2.5);
    }
  }
  label(slip?T('Slip rings','Cincin geser'):T('Split ring','Cincin belah'),rx,cy-ry-48,ink,'center',13);
  const power=(r.volts/r.peak)**2;
  const glow=ctx.createRadialGradient(bx,by,5,bx,by,36);
  glow.addColorStop(0,'rgba(255,205,70,'+power+')');
  glow.addColorStop(1,'#ffbe5200');
  dot(bx,by,36,glow);
  dot(bx,by,17,'rgba(255,218,114,'+(.08+power*.8)+')',ink,1.6);
  line([[bx,by-16],[bx,by-8],[bx-6,by-4],[bx+6,by],[bx-6,by+4],[bx,by+8],[bx,by+16]],power>.35?'#fffbea':'#e7b570',2.2);
  label(volts(r.volts),w*.79,h*.52,gold,'center',14);

  // Voltage uses the left scale. The optional flux linkage has its own normalized axis.
  const show=s.fluxline==='shown', tiny=r.peak<.1, unit=tiny?1000:1;
  const max=round(r.peak*unit), left=54, right=w-(show?33:22), top=h*.65, base=h-39;
  const mid=(top+base)/2, height=mid-top, X=q => left+q*(right-left);
  const total=TURNS/s.f*1000, now=r.angle/(TURNS*2*Math.PI);
  for (let q=0;q<=8;q++) line([[X(q/8),top],[X(q/8),base]],grid,1);
  for (let q=0;q<=4;q++) label(fmt(total*q/4,total>=100?0:1),X(q/4),base+14,faint,'center',12);
  for (const k of [-1,0,1]) {
    const y=mid-k*height;
    line([[left,y],[right,y]],k?grid:faint,1);
    label(k?fmt(k*max,max<.1?2:max<1?1:0):'0',left-6,y,ink,'right',12);
    if (show) label(k<0?'−1':String(k),right+6,y,blue,'left',12);
  }
  label(tiny?'mV':'V',left-7,top-17,gold,'right',13);
  label(T('Time (ms)','Waktu (ms)'),w/2,h-9,ink,'center',13);
  if (show) label(T('Relative flux','Fluks relatif'),right,top-17,blue,'right',13);
  const count=Math.max(1,Math.ceil(300*now));
  const at=Array.from({length:count+1},(_,i) => now*i/count);
  line([[X(now),top],[X(now),base]],'#acc8df99',1.5);
  if (show) {
    line(at.map(q => [X(q),mid-flux(q*TURNS*2*Math.PI,s)/flux(0,s)*height]),blue,2,[5,4]);
    dot(X(now),mid-r.flux/flux(0,s)*height,4,blue);
  }
  line(at.map(q => [X(q),mid-output(q*TURNS*2*Math.PI,s)*unit/max*height]),gold,2.6);
  dot(X(now),mid-r.volts*unit/max*height,4.5,gold,'#463524',1);
}

export function mount(root) {
  return experiment(root, {
    id: 'ac-generator', model: generator, draw,
    timeline: { seconds: 8, initial: 0, keep: ['fluxline', 'rings', 'turns', 'B', 'area', 'f'], label: L('Progress of two turns', 'Kemajuan dua putaran') },
    fields: [
      { ...range('turns', L('Turns of wire', 'Jumlah lilitan'), 1, 500, 1, 100), paramKey: 'turns' },
      { ...range('B', L('Magnetic field (T)', 'Medan magnet (T)'), 0.01, 1, 0.01, 0.1, 'T'), paramKey: 'b-tesla' },
      { ...range('area', L('Area of the coil (cm²)', 'Luas kumparan (cm²)'), 10, 500, 10, 100, 'cm²'), paramKey: 'area-cm2' },
      { ...range('f', L('Turns of the axle per second (Hz)', 'Putaran poros per detik (Hz)'), 0.5, 60, 0.5, 50, 'Hz'), paramKey: 'freq-hz' },
      { ...choice('rings', L('Contact with the coil', 'Kontak dengan kumparan'), { slip: L('Two slip rings', 'Dua cincin geser'), split: L('Split ring (commutator)', 'Cincin belah (komutator)') }), paramKey: 'rings' },
      { ...choice('fluxline', L('Flux through the coil', 'Fluks melalui kumparan'), { hidden: L('Hidden', 'Tersembunyi'), shown: L('Shown as a dashed line', 'Ditampilkan sebagai garis putus-putus') }), paramKey: 'flux' },
    ],
    describe: (s, r) => [
      [T('Turned', 'Sudut putar') + ': ' + fmt(r.degrees, 0) + '° · ' + fmt(r.t * 1000, 1) + ' ms', ink],
      [T('Voltage now', 'Tegangan sekarang') + ': ' + volts(r.volts), gold],
      [T('AC voltmeter', 'Voltmeter AC') + ': ' + volts(r.effective), mint],
    ],
    note: L('The gold mark follows one side of the coil. At 0° its face points north. Arrows show current direction. Lamp brightness compares instantaneous power to its peak for this setting. The clock shows real elapsed time in the slowed view. The meter reads total RMS for either contact.',
      'Titik emas mengikuti satu sisi kumparan. Pada 0° bidangnya menghadap kutub utara. Panah menunjukkan arah arus. Terang lampu membandingkan daya sesaat dengan puncaknya pada pengaturan ini. Jam menunjukkan waktu sebenarnya pada tayangan lambat. Meter membaca nilai efektif total untuk kedua jenis kontak.'),
    lab: {
      title: L('One turn of a generator', 'Satu putaran generator'),
      predict: L('Is the voltage largest when the most field lines pass through the coil, or when none do? What will happen to the voltage if you turn the axle twice as fast?', 'Apakah tegangan terbesar ketika paling banyak garis medan menembus kumparan, atau ketika tidak ada? Apa yang terjadi pada tegangan jika poros diputar dua kali lebih cepat?'),
      procedure: [
        L('Use 100 turns, 0.1 T, 100 cm² and 50 Hz. Move through the film and record at 0°, about 45°, 90°, 180° and 270°.', 'Gunakan 100 lilitan, 0,1 T, 100 cm², dan 50 Hz. Geser filmnya dan catat pada 0°, sekitar 45°, 90°, 180°, dan 270°.'),
        L('Stay at 90°, the peak. Change one thing at a time and record: 200 turns, then 0.2 T, then 200 cm², then 25 Hz.', 'Tetap pada 90°, yaitu puncaknya. Ubah satu hal setiap kali dan catat: 200 lilitan, lalu 0,2 T, lalu 200 cm², lalu 25 Hz.'),
        L('Divide the reading of the AC voltmeter by the peak voltage in every row at 90°.', 'Bagilah bacaan voltmeter AC dengan tegangan puncak pada setiap baris 90°.'),
        L('How long does one full turn take at 50 Hz, and at 25 Hz? Use the clock.', 'Berapa lama satu putaran penuh pada 50 Hz, dan pada 25 Hz? Gunakan jamnya.'),
        L('Change to the split ring and record at 90° and 270° again. Then show the flux and compare it with the voltage.', 'Ganti ke cincin belah dan catat lagi pada 90° dan 270°. Lalu tampilkan fluks dan bandingkan dengan tegangannya.'),
      ],
      columns: [
        column('turns', L('Turns', 'Lilitan'), 0), column('B', L('Field (T)', 'Medan (T)'), 2), column('area', L('Area (cm²)', 'Luas (cm²)'), 0), column('f', L('Speed (Hz)', 'Putaran (Hz)'), 1), { ...column('rings', L('Rings', 'Cincin')), format: String },
        column('degrees', L('Angle (°)', 'Sudut (°)'), 0), voltageColumn('volts', L('Voltage (V)', 'Tegangan (V)')), voltageColumn('effective', L('AC voltmeter (V)', 'Voltmeter AC (V)')),
      ],
      graph: { x: 'degrees', y: 'volts' },
      measure: (s, r) => ({ turns: s.turns, B: s.B, area: s.area, f: s.f, rings: s.rings === 'slip' ? T('slip', 'geser') : T('split', 'belah'), degrees: r.degrees, volts: Math.abs(r.volts) < 1e-9 ? 0 : r.volts, effective: r.effective }),
      conclude: L('Which four things decide the peak voltage? Why is the voltage zero when the flux is largest?', 'Empat hal apa yang menentukan tegangan puncak? Mengapa tegangannya nol ketika fluksnya terbesar?'),
    },
  });
}

function voltageColumn(key,label) {
  return { key,label,format:v => Math.abs(v)<1e-10 ? (0).toFixed(2) : v.toFixed(Math.abs(v)<.1 ? 6 : 2) };
}
