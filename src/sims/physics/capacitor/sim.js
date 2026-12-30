import { linear } from '../../../lib/apparatus.js';
import { capacitor } from './model.js';
import { experiment, L, T, fmt, range, choice, column, gold, mint, rose, ink, faint, grid } from '../../../lib/experiment.js';

const sig = v => {
  if (v===0) return '0';
  const exponent=Math.floor(Math.log10(v));
  if (exponent < -4) return fmt(v/10**exponent,2)+' × 10^'+exponent;
  return fmt(v,Math.max(0,2-exponent));
};
const voltage = v => v>0 && v<1 ? sig(v) : fmt(v,1);
function reading(key,label,places) {
  const field=column(key,label,places);
  return {...field,format:v=>typeof v==='number' && v>0 && v<10**(1-places)?sig(v):field.format(v)};
}
const unit = (seconds) => seconds < 2e-3 ? [1e6, 'μs'] : seconds < 2 ? [1e3, 'ms'] : [1, 's'];
const SHEET = { air: L('Air', 'Udara'), paper: L('Paper', 'Kertas'), glass: L('Glass', 'Kaca'), water: L('Pure water', 'Air murni'), unknown: L('Unknown sheet', 'Lembar tak dikenal') };
const TINT = { air: 'rgba(148,163,184,.07)', paper: 'rgba(250,214,120,.32)', glass: 'rgba(120,220,240,.28)', water: 'rgba(59,130,246,.4)', unknown: 'rgba(160,130,220,.4)' };

function draw(g,s,r) {
  const {w,h,ctx,line,dot,box,label,arrow}=g;
  const rc=s.rc==='1', on=rc || s.battery==='on', wire='#e3a563';
  const l=32, right=w-34, x=w*(rc ? .667 : .5), top=rc?24:62, base=rc?h*.36:h-68;
  const y=(top+base)/2;
  const metal=(a,b)=>linear(ctx,a,b,['#486178','#ecf6ff','#92a9bb','#43566b']);
  const span=rc?w*.205:w-154;
  const half=span*(.17+.33*Math.sqrt(s.area/1000));
  const gap=(Math.log10(s.gap)+1)/2;
  const open=(rc?9:23)+gap*((base-top)*.5-(rc?28:62));
  const thick=rc?10:20;
  const a=y-open,b=y+open;
  // The voltmeter is always across the plates, beyond the changeover switch.
  line([[x,top],[right,top],[right,base],[x,base]],'#99b4ce',2.2);
  line([[x,a-thick],[x,top],[rc?w*.32:l,top]],wire,3);
  line([[x,b+thick],[x,base],[l,base],[l,y+18]],wire,3);
  line([[l,y-18],[l,top],[rc?w*.18:l,top]],wire,3);
  for (const yy of [top,base]) dot(x,yy,4,wire,'#203242',1);
  if (on) {
    box(l-12,y-21,24,42,metal(l-12,24),4);
    box(l-12,y-20,24,14,'#bf4846',3);
    box(l-12,y+4,24,16,'#28394a',2);
    label('+',l,y-13,'white','center',14);
    label('−',l,y+12,ink,'center',14);
    box(l-26,y+23,52,19,'#10243b',4);
    label(s.volts+' V',l,y+33,ink,'center',12);
  } else {
    for (const sign of [-1,1]) dot(l,y+sign*18,5,'#101e30',wire);
    line([[l-6,y+4],[l+6,y-4]],faint,2);
  }
  dot(right,y,19,metal(right-19,38),'#071323',1);
  dot(right,y,15,'#0b2131');
  label('V',right,y,mint,'center',16);

  // The signs show polarity only. No field arrows for uncharged plates.
  box(x-half,a,2*half,b-a,TINT[s.sheet],0);
  for(const [yy,positive] of [[a-thick,true],[b,false]]){
    const shades=positive?['#993447','#ff948e','#e24b54','#a1344c']:['#2c589c','#8dc7ff','#448ded','#2c589c'];
    box(x-half,yy,2*half,thick,r.Q && !r.spark?linear(ctx,x-half,2*half,shades):metal(x-half,2*half),3);
    line([[x-half+2,yy+1],[x+half-2,yy+1]],'#ffffff9c',1);
    if (!r.spark && r.Q>0) {
      const n=rc?1:Math.max(1,Math.floor(half/13));
      for(let j=0;j<n;j++) {
        const u=x-half+2*half*(j+.5)/n, v=yy+thick/2, d=rc?3:5;
        line([[u-d,v],[u+d,v]],'#091b2b',2);
        if(positive) line([[u,v-d],[u,v+d]],'#091b2b',2);
      }
    }
  }
  if(r.spark) {
    const path=[[x-4,a],[x+7,y-open*.3],[x-7,y+open*.2],[x+4,b]];
    line(path,'#ffd56888',10); line(path,'white',3);
  } else if(r.Q>0) {
    const n=rc?1:Math.max(2,Math.floor(half/17));
    for(let j=0;j<n;j++) {
      const u=x-half+2*half*(j+.5)/n;
      arrow(u,a+4,u,b-4,gold,rc?1.4:2);
    }
  }
  if(!rc) {
    const u=x+half+11;
    line([[u-4,a],[u+4,a],[u,a],[u,b],[u-4,b],[u+4,b]],ink,1.5);
    label(on?T('Connected','Terhubung'):T('Battery removed','Baterai dilepas'),16,27,ink,'left',14);
    label(r.spark?T('Spark','Bunga api'):voltage(r.V)+' V',w-16,27,r.spark?rose:mint,'right',16);
    label(T(SHEET[s.sheet].en,SHEET[s.sheet].id),15,h-35,ink,'left',14);
    label(fmt(s.gap,1)+' mm',w-15,h-35,gold,'right',14);
    return;
  }

  const pivot=w*.3, lower=top+34;
  line([[pivot,lower],[pivot,base]],wire,3);
  line([[pivot,top],[w*.32,top]],wire,3);
  line([[pivot,top],r.charging?[w*.18,top]:[pivot,lower]],ink,3);
  for(const [u,v] of [[pivot,top],[w*.18,top],[pivot,lower]]) dot(u,v,4,ink);
  box(w*.36,top-7,w*.18,14,'#f2ce97',5);
  // Use a plain ceramic body so its decoration cannot imply another resistance.
  line([[w*.37,top-4],[w*.53,top-4]],'#fff8df',2);
  label(s.resistor+' MΩ',w*.45,top+22,gold,'center',12);
  label(r.charging?T('Charging','Mengisi'):T('Discharging','Mengosongkan'),x,base+19,ink,'center',14);
  label(voltage(r.V)+' V',l-14,base+19,mint,'left',14);

  const start=56,end=w-30,t=h*.52,bottom=h-34,full=2*r.half,most=Math.max(1,s.volts);
  const X=time=>start+(end-start)*time/full,Y=v=>bottom-(bottom-t)*v/most;
  const [k,name]=unit(r.half);
  for(let i=0;i<=4;i++){
    const u=X(full*i/4),v=most*i/4;
    line([[u,t],[u,bottom]],grid,1);
    label(fmt(full*k*i/4,Number.isInteger(full*k*i/4)?0:2),u,bottom+17,faint,'center',12);
    line([[start,Y(v)],[end,Y(v)]],grid,1);
    label(fmt(v,Number.isInteger(v)?0:2),start-5,Y(v),faint,'right',12);
  }
  label('V',start-5,t-16,ink,'right',12);
  label(T('time','waktu')+' ('+name+')',end,t-16,ink,'right',12);
  line([[X(r.half),t],[X(r.half),bottom]],gold,1.7,[4,4]);
  label(T('switch','sakelar'),X(r.half),t-16,gold,'center',12);
  const pts=[];
  for(let i=0;i<=200;i++){const time=r.t*i/200;pts.push([X(time),Y(r.at(time))]);}
  line(pts,mint,2.5);
  dot(X(r.t),Y(r.V),5,mint,'#092236',1.5);
}

export function mount(root) {
  const still = { visible: (s) => s.rc !== '1' };
  return experiment(root, {
    id: 'capacitor', model: capacitor, draw,
    fields: [
      choice('rc', L('Experiment', 'Percobaan'), { 0: L('Charge and voltage', 'Muatan dan tegangan'), 1: L('Charging through a resistor', 'Pengisian lewat resistor') }),
      { ...choice('battery', L('Battery', 'Baterai'), { on: L('Connected', 'Terhubung'), off: L('Taken off after charging', 'Dilepas setelah pengisian') }), ...still },
      range('volts', L('Battery voltage (V)', 'Tegangan baterai (V)'), 0, 400, 1, 100, 'V'),
      { ...range('area', L('Plate area (cm²)', 'Luas keping (cm²)'), 10, 1000, 10, 100, 'cm²'), paramKey: 'area-cm2' },
      { ...range('gap', L('Gap between the plates (mm)', 'Celah antarkeping (mm)'), 0.1, 10, 0.1, 1), paramKey: 'gap-mm', format: (v) => fmt(v, 1) + ' mm' },
      { ...choice('sheet', L('Between the plates', 'Di antara keping'), SHEET), paramKey: 'dielectric' },
      { ...range('resistor', L('Resistor (MΩ)', 'Resistor (MΩ)'), 1, 20, 1, 1, 'MΩ'), visible: (s) => s.rc === '1' },
    ],
    timeline: { seconds: 9, initial: 0, keep: ['volts', 'area', 'gap', 'sheet', 'resistor'], visible: (s) => s.rc === '1', label: L('Time', 'Waktu') },
    describe: (s, r) => {
      const now = [T('Voltmeter', 'Voltmeter') + ': ' + (r.spark ? '–' : voltage(r.V) + ' V'), mint], q = [T('Charge on each plate', 'Muatan tiap keping') + ': ' + (r.spark ? '–' : sig(r.Q * 1e9) + ' nC'), gold];
      if (r.spark) return [[T('A spark jumps: the air conducts', 'Bunga api melompat: udara menghantarkan'), rose], now, q];
      if (s.rc !== '1') return [now,q,[T('Gap','Celah')+' '+fmt(s.gap,1)+' mm · '+(s.battery==='on'?T('Connected','Terhubung'):T('Battery removed','Baterai dilepas')),ink]];
      const [k, name] = unit(r.half); return [[T('Time', 'Waktu') + ': ' + sig(r.t * k) + ' ' + name, ink], now, q, [r.charging?T('Charging','Mengisi'):T('Discharging','Mengosongkan'),mint]];
    },
    note: (s) => {
      const key=L('The enlarged gap shows field direction. Signs show polarity only.', 'Celah diperbesar agar kamu bisa melihat arah medan. Tanda + dan − menunjukkan kutub keping.');
      const info=s.rc === '1' ? L('This ideal RC circuit ignores breakdown. The switch changes over halfway through the film. The scale of the time axis follows the resistor and the plates, so read the numbers. The voltmeter takes no current.', 'Rangkaian RC ideal ini mengabaikan tembus listrik. Sakelar berpindah di tengah film. Skala sumbu waktu mengikuti resistor dan keping, jadi baca angkanya. Voltmeter tidak menarik arus.')
      : s.battery === 'off' ? L('The plates were charged with an area of 100 cm², a gap of 1.0 mm and air. Then the battery was taken off, and only then the plates were changed. The voltmeter takes no charge.', 'Keping diisi dengan luas 100 cm², celah 1,0 mm, dan udara. Lalu baterai dilepas, dan baru setelah itu keping diubah. Voltmeter tidak mengambil muatan.')
        : L('The sheet fills the whole gap. Relative permittivity: air 1.0, polythene 2.3, paper 3.7, glass 6.0, pure water 80.', 'Lembar mengisi seluruh celah. Permitivitas relatif: udara 1,0; polietilena 2,3; kertas 3,7; kaca 6,0; air murni 80.');
      return L(key.en+' '+info.en,key.id+' '+info.id);
    },
    lab: {
      title: L('How much charge do the plates hold?', 'Berapa muatan yang ditampung keping?'),
      predict: L('The battery stays connected and you halve the gap. What happens to the charge? What if you had taken the battery off first?', 'Baterai tetap terhubung dan celahnya kamu jadikan setengah. Apa yang terjadi pada muatan? Bagaimana jika baterainya dilepas dahulu?'),
      procedure: [
        L('Connected, 100 cm², 1.0 mm, air. Record at 100, 200 and 300 V. Divide each charge by its voltage.', 'Terhubung, 100 cm², 1,0 mm, udara. Catat pada 100, 200, dan 300 V. Bagi tiap muatan dengan tegangannya.'),
        L('Go back to 100 V. Record for 200 cm², then for 100 cm² with gaps of 0.5 and 2.0 mm.', 'Kembali ke 100 V. Catat untuk 200 cm², lalu untuk 100 cm² dengan celah 0,5 dan 2,0 mm.'),
        L('Set 1.0 mm. Put in the unknown sheet and record. Compare with air and name the material.', 'Atur 1,0 mm. Masukkan lembar tak dikenal dan catat. Bandingkan dengan udara dan sebutkan bahannya.'),
        L('Take the battery off. Record with air at 1.0, 2.0 and 4.0 mm. What stays the same now?', 'Lepas baterainya. Catat dengan udara pada 1,0; 2,0; dan 4,0 mm. Apa yang sekarang tetap?'),
        L('Charging through a resistor, 100 V. Find the time at which the voltmeter shows 50 V, for 1 MΩ, for 2 MΩ, and for 1 MΩ with 200 cm².', 'Pengisian lewat resistor, 100 V. Cari waktu saat voltmeter menunjukkan 50 V, untuk 1 MΩ, untuk 2 MΩ, dan untuk 1 MΩ dengan 200 cm².'),
      ],
      columns: [
        { ...column('case', L('Experiment', 'Percobaan')), format: String }, column('area', L('Area (cm²)', 'Luas (cm²)'), 0), column('gap', L('Gap (mm)', 'Celah (mm)'), 1), { ...column('sheet', L('Between', 'Di antara')), format: String },
        reading('V', L('Voltmeter (V)', 'Voltmeter (V)'), 1), reading('Q', L('Charge (nC)', 'Muatan (nC)'), 2), reading('time', L('Time (μs)', 'Waktu (μs)'), 1),
      ],
      graph: { x: 'V', y: 'Q' },
      measure: (s, r) => ({
        case: s.rc === '1' ? s.resistor + ' MΩ, ' + (r.charging ? T('charging', 'pengisian') : T('discharging', 'pengosongan')) : r.spark ? T('spark', 'bunga api') : s.battery === 'on' ? T('connected', 'terhubung') : T('battery off', 'baterai dilepas'),
        area: s.area, gap: s.gap, sheet: s.sheet === 'unknown' ? '?' : T(SHEET[s.sheet].en, SHEET[s.sheet].id).toLowerCase(), V: r.spark ? '–' : r.V, Q: r.spark ? '–' : r.Q * 1e9, time: s.rc === '1' ? r.t * 1e6 : '–',
      }),
      conclude: L('What decides how much charge the plates hold for each volt? What stays fixed with the battery connected, and what with the battery off? What decides how fast they charge?', 'Apa yang menentukan banyaknya muatan pada keping untuk setiap volt? Apa yang tetap saat baterai terhubung, dan apa saat baterai dilepas? Apa yang menentukan seberapa cepat pengisiannya?'),
    },
  });
}
