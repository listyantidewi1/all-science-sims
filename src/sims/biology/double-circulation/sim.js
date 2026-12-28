import { route } from './route.js';
import { section } from '../heart-section.js';
import { probe, who } from './model.js';
import { experiment, L, T, fmt, choice, column, blue, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';

const PERSONS = { healthy: L('a healthy adult', 'orang dewasa sehat'), narrow: L('narrowed small arteries', 'arteri kecil menyempit'), blocked: L('a blocked heart artery', 'arteri jantung tersumbat'), x: L('patient X', 'pasien X') };
const SHORT = { rest: L('healthy, rest', 'sehat, istirahat'), run: L('healthy, running', 'sehat, berlari'), narrow: L('narrowed', 'menyempit'), blocked: L('blocked', 'tersumbat'), x: 'X' };
const NAMES = { veins: L('great veins', 'vena besar'), ra: L('right atrium', 'serambi kanan'), rv: L('right ventricle', 'bilik kanan'), pa: L('artery to the lungs', 'arteri ke paru-paru'), lungs: L('lungs', 'paru-paru'), pv: L('veins from the lungs', 'vena dari paru-paru'), la: L('left atrium', 'serambi kiri'), lv: L('left ventricle', 'bilik kiri'), aorta: L('aorta', 'aorta'), body: L('body', 'tubuh') };
const say = (v) => typeof v === 'string' ? v : T(v.en, v.id), whole = (v) => fmt(v, 0), pressure = (p) => p.map(whole).join(' / ');
const shade = (percent) => { const k = Math.max(0, Math.min(1, (percent - 30) / 68)); return `rgb(${Math.round(92 + 138 * k)},${Math.round(20 + 44 * k)},${Math.round(40 + 32 * k)})`; };
function along(points, share) {
  const p = points, long = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])); let left = share * long.reduce((a, b) => a + b, 0);
  for (let i = 0; i < long.length; i++) { if (left <= long[i] || i === long.length - 1) { const k = Math.min(1, left / long[i]); return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k]; } left -= long[i]; }
}
function body({ctx,w,h,line,dot,label,arrow},s,r,f) {
  const scale = Math.min(w/360,h/380);
  ctx.save();
  ctx.translate(w/2-180*scale,h/2-190*scale); ctx.scale(scale,scale);
  const pale = '#ffc5c2', goldEdge = '#fff0b4';
  // A paired lung silhouette above and a capillary bed in tissue below.
  for(const side of [-1,1]) {
    ctx.save(); ctx.translate(180,0); ctx.scale(side,1);
    const lung = new Path2D('M7 47 C13 19 58 11 71 75 Q70 90 44 83 L10 77 Q4 76 7 47');
    const g = ctx.createLinearGradient(0,20,0,91);
    g.addColorStop(0,'#cb7783'); g.addColorStop(1,'#633250');
    ctx.fillStyle=g; ctx.fill(lung); ctx.strokeStyle='#e89b99'; ctx.lineWidth=1.5; ctx.stroke(lung);
    line([[0,27],[0,37],[28,47],[48,36]],pale,4);
    line([[26,47],[45,68],[56,71]],pale,2);
    ctx.restore();
  }
  for(let i=0;i<9;i++) {
    const x=102+19*i;
    for(const y of [327,348]) {
      dot(x,y,10,'#674636','#c08b67',1); dot(x+2,y,3.5,'#b57c6a');
    }
  }
  label(T('Lungs','Paru-paru'),180,13,ink,'center',14);
  label(T('Body tissues','Jaringan tubuh'),180,368,ink,'center',14);
  const filling = ['ra','la'].includes(r.place) || (['rv','lv'].includes(r.place) && r.along<.4);
  const ejecting = (['rv','lv'].includes(r.place) && r.along>.65) || (['pa','aorta'].includes(r.place) && r.along<.2);
  ctx.save(); ctx.translate(80,105);
  section(ctx,{active:r.place,filling,ejecting});
  ctx.restore();

  // White edges separate the aorta crossing the pulmonary vein. They do not join.
  for(const name of ['veins','pv','pa','aorta','lungs','body']) {
    const path=route[name], low = name==='veins' || name==='pa';
    const bed = name==='lungs'||name==='body';
    const [x0,y0]=path[0], [x1,y1]=path.at(-1);
    let fill=low?'#80223c':'#e74052';
    if(bed) {
      fill=ctx.createLinearGradient(x0,y0,x1,y1);
      fill.addColorStop(0,name==='lungs'?'#80223c':'#e74052');
      fill.addColorStop(1,name==='lungs'?'#e74052':'#80223c');
      for(const side of [-1,1]) {
        const branch = Array.from({length:31},(_,i)=>[x0+(x1-x0)*i/30,y0+side*15*Math.sin(i*Math.PI/30)]);
        line(branch,fill,4);
      }
    }
    if(name==='aorta') line([[264,110],[304,110]],'#102239',22);
    line(path,low?'#d28599':'#ff9e93',bed?9:14);
    line(path,fill,bed?7:10);
    line(path.map(([x,y])=>[x-2,y-2]),'#ffffff36',1.5);
  }
  if (s.person==='blocked') {
    line([[256,205],[255,231],[244,260],[228,279]],gold,3);
    dot(253,236,6,gold,'#461124',2);
  }
  if(s.person==='narrow') for(const x of [271,281]) {
    for(const side of [-1,1]) line([[x,337+side*8],[x,337+side*3]],gold,4);
  }
  const sides=[[T('Right','Kanan'),71],[T('Left','Kiri'),289]];
  for(const [title,x] of sides) label(title,x,219,ink,'center',13);
  // Keep the full circuit visible. A thin trail records the oxygen load already measured.
  let previous;
  for(let i=0;i<=Math.ceil(f*240);i++) {
    const part=Math.min(f,i/240), sample=probe(s,part);
    const point=along(route[sample.place],sample.along);
    if(previous) line([previous,point],shade(sample.oxygen),5);
    previous=point;
  }
  for(const [x,y,u,v] of [[31,285,31,261],[117,109,97,109],[285,132,285,151],[329,255,329,277],[199,337,179,337],[168,56,189,56]]) {
    arrow(x,y,u,v,goldEdge,2);
  }
  const [x,y]=along(route[r.place],r.along);
  dot(x,y,13,'#ffffff30',goldEdge,1);
  dot(x,y,8,shade(r.oxygen),'#ffffff',2.5);
  dot(x-2,y-3,2,'#ffdfd6');
  ctx.restore();
}

export function mount(root) {
  return experiment(root, {
    id: 'double-circulation',
    model: (s, f) => ({ ...probe(s, f), f }),
    draw: (g, s, r) => { body(g, s, r, r.f); },
    fields: [choice('person', L('Person', 'Orang'), PERSONS), { ...choice('doing', L('Doing', 'Kegiatan'), { rest: L('resting', 'istirahat'), run: L('running', 'berlari') }), visible: (s) => s.person === 'healthy' }],
    timeline: { seconds: 20, initial: 0, keep: ['person', 'doing'], label: L('Way of the drop', 'Perjalanan tetes darah') },
    describe: (s, r) => [[T('The drop is in: ', 'Tetes berada di: ') + say(NAMES[r.place]), mint], [T('Pressure: ', 'Tekanan: ') + pressure(r.pressure) + ' mmHg', gold], [T('Oxygen load: ', 'Muatan oksigen: ') + whole(r.oxygen) + '%', rose], [T('Blood flow here: ', 'Aliran darah di sini: ') + fmt(r.flow, 1) + ' L/' + T('min', 'menit'), blue], [T('Pulse: ', 'Denyut: ') + r.pulse + '/' + T('min', 'menit'), ink]],
    note: L('Follow the white ring around one drop. The heart faces you. Arrows show flow, and valves open to show the path of the drop across many beats. Two pressures are the highest and the lowest during one beat. The oxygen load is the share of the haemoglobin that carries oxygen. The values are typical, not those of one person. Blood is never blue: it is dark red with little oxygen.', 'Ikuti cincin putih pada satu tetes darah. Jantung menghadap kamu. Panah menunjukkan arah aliran dan katup terbuka untuk memperlihatkan jalur tetes selama banyak denyut. Dua angka tekanan adalah yang tertinggi dan terendah dalam satu denyut. Muatan oksigen adalah bagian hemoglobin yang membawa oksigen. Nilainya umum, bukan milik satu orang. Darah tidak pernah biru: darah miskin oksigen berwarna merah tua.'),
    lab: {
      title: L('Travelling with a drop of blood', 'Ikut dengan setetes darah'),
      predict: L('How many times does a drop pass through the heart before it is back where it started? Where will its oxygen load change?', 'Berapa kali setetes darah melewati jantung sebelum kembali ke tempat semula? Di mana muatan oksigennya berubah?'),
      procedure: [
        L('Healthy adult, resting: stop the drop in each of the four heart chambers, in the artery to the lungs and in the aorta. Record each. Where does the oxygen load change?', 'Orang sehat, istirahat: hentikan tetes di keempat ruang jantung, di arteri ke paru-paru, dan di aorta. Catat masing-masing. Di mana muatan oksigen berubah?'),
        L('Compare the two ventricles. Which one needs the thicker wall? Compare also the flow to the lungs with the flow to the body.', 'Bandingkan kedua bilik. Mana yang memerlukan dinding lebih tebal? Bandingkan juga aliran ke paru-paru dengan aliran ke tubuh.'),
        L('Blood per beat = flow ÷ pulse. Calculate it in the aorta for resting and for running. Record also the oxygen load in the great veins.', 'Darah per denyut = aliran ÷ denyut. Hitung di aorta untuk istirahat dan berlari. Catat juga muatan oksigen di vena besar.'),
        L('Record the aorta of the person with narrowed arteries and of the person with a blocked heart artery. Which number changed most in each?', 'Catat aorta orang dengan arteri menyempit dan orang dengan arteri jantung tersumbat. Angka mana yang paling berubah pada masing-masing?'),
        L('Patient X is always tired. Follow the drop slowly from the veins to the lungs and record every place. What is wrong, and where?', 'Pasien X selalu lelah. Ikuti tetes perlahan dari vena sampai paru-paru dan catat setiap tempat. Apa yang salah, dan di mana?'),
      ],
      columns: [{ ...column('name', L('Person', 'Orang')), format: String }, { ...column('place', L('Place', 'Tempat')), format: String }, { ...column('pressure', L('Pressure (mmHg)', 'Tekanan (mmHg)')), format: String }, { ...column('oxygen', L('Oxygen load (%)', 'Muatan oksigen (%)')), format: whole }, { ...column('flow', L('Flow (L/min)', 'Aliran (L/menit)')), format: (v) => fmt(v, 1) }, { ...column('pulse', L('Pulse (1/min)', 'Denyut (1/menit)')), format: String }],
      graph: false,
      measure: (s, r) => ({ name: say(SHORT[who(s)]), place: say(NAMES[r.place]), pressure: pressure(r.pressure), oxygen: r.oxygen, flow: r.flow, pulse: r.pulse }),
      conclude: L('Why is it useful that blood passes the heart twice on each round? Use the pressures and the oxygen loads you measured.', 'Mengapa berguna bahwa darah melewati jantung dua kali pada setiap putaran? Gunakan tekanan dan muatan oksigen yang kamu ukur.'),
    },
  });
}
