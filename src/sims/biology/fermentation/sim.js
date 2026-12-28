import { temperature, glass, linear, oval } from '../apparatus.js';
import { run } from './model.js';
import { experiment, L, T, fmt, range, choice, column, gold, mint, ink, faint } from '../../../lib/experiment.js';

const say = (v) => T(v.en, v.id), none = '–', whole = (v) => fmt(v, 0), gas = (s) => s.food === 'yeast' || s.food === 'juice';
const NAMES = { yeast: L('yeast and sugar water', 'ragi dan air gula'), juice: L('yeast and 25 mL of juice X', 'ragi dan 25 mL jus X'), yoghurt: L('milk with yoghurt bacteria', 'susu dengan bakteri yoghurt'), tempe: L('soybeans with tempe mould', 'kedelai dengan jamur tempe') };
const SHORT = { yeast: L('sugar water', 'air gula'), juice: L('juice X', 'jus X'), yoghurt: L('yoghurt', 'yoghurt'), tempe: L('tempe', 'tempe') };
const clock = (s, t) => (gas(s) ? fmt(t, 1) + ' min' : fmt(t / 60, 1) + T(' h', ' jam'));

function flask({ctx,line,dot,box},s,r,x,base,u) {
  const half=u*.215, neck=u*.044, lip=base-u*.43, shoulder=base-u*.3;
  const juice=s.food==='juice', level=base-u*(juice ? .109 : .232);
  const shape=new Path2D();
  for(const side of [-1,1]) {
    // Draw the left wall downwards and the right wall back up to the rolled rim.
    const edge=x+side*half, mouth=x+side*neck;
    if(side<0) {
      shape.moveTo(mouth,lip); shape.lineTo(mouth,shoulder);
      shape.lineTo(edge+3,base-19); shape.quadraticCurveTo(edge-6,base,mouth-27,base);
    } else {
      shape.lineTo(mouth+27,base); shape.quadraticCurveTo(edge+6,base,edge-3,base-19);
      shape.lineTo(mouth,shoulder); shape.lineTo(mouth,lip);
    }
  }
  ctx.save(); ctx.clip(shape);
  ctx.fillStyle=linear(ctx,x-half,half*2,juice?['#ad502a','#ffc553','#bd5b20']:['#b18351','#ffde97','#c69761']);
  ctx.fillRect(x-half,level,half*2,base-level);
  oval(ctx,x,level,half,6,juice?'#ffd16b':'#ffeac1','#fff5dc');
  for(let i=0;i<40;i++) dot(x+half*(i*.618%1-.5)*1.7,base-4-i%6,1.5,'#74421a55');
  if(r.moving) for(let k=0;k<Math.round(24*r.f);k++) {
    const rise=(k*.7549+r.t*.38)%1;
    const y=base-12-rise*(base-level-19);
    const dx=(k*.618%1-.5)*half*(1.45-rise*.7);
    dot(x+dx,y,1.5+k%3,'#fff4c04a','#fff6df',1);
  }
  ctx.restore();
  glass(ctx,shape,x,half);
  line([[x-neck+5,lip+10],[x-neck+5,shoulder+2],[x-half+14,base-23]],'#ffffff88',3);
  line([[x-half*.68,base-6],[x+half*.68,base-6]],'#fff6',2);
  box(x-neck-4,lip-4,neck*2+8,9,'#bbe8fa',4);

  // The flat latex hangs beside the neck at zero. Inflated radius follows the
  // cube root of volume. The apparatus and balloon use illustrative scales.
  const rubber='#e3538c', volume=Math.max(0,r.value);
  const radius=u*.164*Math.cbrt(volume/850);
  if(volume<.5) {
    ctx.save(); ctx.translate(x,lip);
    const slack=new Path2D('M-15 0 Q-24 -29 4 -32 C36 -38 56 -5 54 19 C51 42 30 37 32 20 Q33 -14 15 -4 L14 0Z');
    ctx.fillStyle=linear(ctx,-16,74,['#a62859','#ff9eba','#dc3874']); ctx.fill(slack);
    ctx.strokeStyle='#ff9cb0'; ctx.lineWidth=1.3; ctx.stroke(slack);
    line([[20,-22],[35,-8],[43,16]],'#ffc0c6',2);
    ctx.restore();
  } else {
    const rad=Math.max(radius,neck*1.1), cy=lip-16-rad;
    const latex=ctx.createRadialGradient(x-rad*.36,cy-rad*.45,0,x,cy,rad*1.22);
    latex.addColorStop(0,'#ffe4da'); latex.addColorStop(.46,'#ff7fa1'); latex.addColorStop(1,'#a61f56');
    ctx.beginPath(); ctx.moveTo(x-neck,lip);
    ctx.bezierCurveTo(x-neck,lip-15,x-rad,cy+rad*.72,x-rad,cy);
    ctx.bezierCurveTo(x-rad,cy-rad*1.39,x+rad,cy-rad*1.39,x+rad,cy);
    ctx.bezierCurveTo(x+rad,cy+rad*.72,x+neck,lip-15,x+neck,lip);
    ctx.closePath(); ctx.fillStyle=latex; ctx.fill(); ctx.strokeStyle='#ff96a7'; ctx.lineWidth=1.3; ctx.stroke();
    oval(ctx,x-rad*.43,cy-rad*.49,rad*.095,rad*.22,'#ffffff88',null,.67);
  }
  box(x-neck-6,lip-5,2*neck+12,10,rubber,5);
  line([[x-neck-2,lip-3],[x+neck,lip-3]],'#ffadc3',2);
}

function milk({ctx,box,line,label},r,x,base,u) {
  const radius=u*.23, top=base-u*.48, level=top+u*.092;
  const set=Math.max(0,Math.min(1,(6.2-r.value)/1.6));
  const path=new Path2D();
  path.moveTo(x-radius,top); path.lineTo(x-radius,base-13);
  path.quadraticCurveTo(x-radius,base,x-radius+14,base);
  path.lineTo(x+radius-14,base); path.quadraticCurveTo(x+radius,base,x+radius,base-13);
  path.lineTo(x+radius,top);
  oval(ctx,x,top,radius,12,'#99c8ed22','#c8edff');
  ctx.save(); ctx.clip(path);
  ctx.fillStyle=linear(ctx,x-radius,radius*2,['#d3c5ae','#fffbef','#eee2ca']);
  ctx.fillRect(x-radius,level,radius*2,base-level);
  oval(ctx,x,level,radius,13,'#fffdf4','#fff');
  // A hollow in the surface persists as the milk sets.
  oval(ctx,x+radius*.34,level,radius*.32,1+set*10,'rgba(171,147,109,'+set*.7+')');
  for(let j=0;j<6;j++) line([[x+radius-13,level+19+j*u*.043],[x+radius-4,level+19+j*u*.043]],'#36537677',1.8);
  ctx.restore();
  const rod=x-radius*.43;
  line([[rod,top-39],[rod,level+u*.17]],'#89a3b288',12);
  line([[rod,top-39],[rod,level]],'#d6e9f5',10);
  line([[rod,top-39],[rod,level]],'#698fa9',5);
  glass(ctx,path,x,radius);
  line([[x-radius+8,top+13],[x-radius+8,base-20]],'#fff9',3);
  box(rod-46,top-103,92,76,'#7a9aaf',12);
  box(rod-42,top-99,84,68,'#28425c',9);
  box(rod-37,top-89,74,32,'#092a30',4);
  label('pH '+fmt(r.value,1),rod,top-73,mint,'center',16);
  box(rod-14,top-48,28,7,'#9bc0ce',3);
}

function beans({ctx,line},r,x,base,u) {
  const wide=u*.69, height=u*.44, left=x-wide/2, top=base-height;
  ctx.save(); ctx.translate(left,top);
  const tray=new Path2D(); tray.roundRect(0,0,wide,height,15);
  ctx.fillStyle='#57442e'; ctx.fill(tray); ctx.strokeStyle='#c3a376'; ctx.lineWidth=10; ctx.stroke(tray);
  ctx.clip(tray);
  const cols=10, rows=6;
  for(let i=0;i<cols*rows;i++) {
    const px=(i%cols+.5)*wide/cols, py=(Math.floor(i/cols)+.5)*height/rows;
    const q=wide*.049, angle=Math.sin(i*8)*.95;
    const skin=ctx.createRadialGradient(px-q*.35,py-q*.3,0,px,py,q);
    skin.addColorStop(0,'#fff0ad'); skin.addColorStop(1,'#bd792e');
    oval(ctx,px,py,q,q*.84,skin,'#693919',angle);
    ctx.save(); ctx.translate(px,py); ctx.rotate(angle);
    line([[-q*.37,0],[0,q*.15],[q*.28,0]],'#8a491f',1.7);
    ctx.restore();
  }
  // Deterministic threads expand over the same beans as the timeline advances.
  for(let i=0;i<60;i++) {
    const amount=Math.min(1,Math.max(0,r.value*.6-(i*37%60)));
    if(!amount) continue;
    const px=(i%cols+.5)*wide/cols, py=(Math.floor(i/cols)+.5)*height/rows;
    const q=wide*.079*Math.sqrt(amount);
    const veil=ctx.createRadialGradient(px,py,0,px,py,q);
    veil.addColorStop(0,'#fffdf0ee'); veil.addColorStop(1,'#fffdf02b');
    oval(ctx,px,py,q,q,veil);
    for(let j=0;j<12;j++) {
      const a=i+j*2.4;
      line([[px,py],[px+q*.5*Math.cos(a+.24),py+q*.5*Math.sin(a+.24)],[px+q*Math.cos(a),py+q*Math.sin(a)]],'#fffdf2ba',1);
    }
  }
  ctx.restore();
}

function draw(g,s,r) {
  const {ctx,w,h,line,box,label}=g;
  const x=w*.61, base=h-46, u=Math.min(h*.88,w*.96);
  temperature(g,Math.max(24,w*.095),s.temp,60);
  line([[w*.28,base+6],[w*.96,base+6]],'#58728c',3);
  oval(ctx,x,base+4,u*.29,7,'#030e198a');
  const readout=gas(s)?'CO₂  '+whole(r.value)+' mL':s.food==='tempe'?whole(r.value)+'%':clock(s,r.t);
  box(x-71,14,142,33,'#081526',8);
  label(readout,x,30,gold,'center',16);
  if(gas(s)) flask(g,s,r,x,base,u);
  else if(s.food==='yoghurt') milk(g,r,x,base,u);
  else beans(g,r,x,base,u);
  label(say(SHORT[s.food]),x,h-17,ink,'center',14);
}

export function mount(root) {
  return experiment(root, {
    id: 'fermentation',
    fields: [
      choice('food', L('Experiment', 'Percobaan'), NAMES),
      { ...range('temp', L('Temperature (°C)', 'Suhu (°C)'), 5, 60, 1, 25), format: String },
      { ...range('sugar', L('Sugar in the water (g)', 'Gula dalam air (g)'), 0, 8, 0.5, 8), format: (v) => fmt(v, 1), visible: (s) => s.food === 'yeast' },
    ],
    timeline: { seconds: 12, initial: 0, keep: ['temp', 'sugar'], label: L('Time', 'Waktu') },
    model: (s, f) => { const r = run(s, f); return { ...r, moving: f > 0 && f < 1 && run(s, Math.min(1, f + 0.02)).value - r.value > 0.5 }; },
    draw,
    describe: (s, r) => [[T('Time: ', 'Waktu: ') + clock(s, r.t), ink], gas(s) ? [T('Gas in the balloon: ', 'Gas di dalam balon: ') + whole(r.value) + ' mL', gold] : s.food === 'yoghurt' ? ['pH: ' + fmt(r.value, 1), gold] : [T('Beans covered by the mould: ', 'Kedelai yang tertutup jamur: ') + whole(r.value) + '%', gold]],
    note: (s) => ({
      yeast: L('5 g of dry yeast in 100 mL of warm sugar water; a balloon catches the carbon dioxide. The film lasts 20 minutes. Change the temperature at any moment: the picture shows what a flask at this temperature would have done.', '5 g ragi kering dalam 100 mL air gula hangat; balon menampung karbon dioksida. Film berlangsung 20 menit. Ubah suhu kapan saja: gambar menunjukkan apa yang terjadi pada labu dengan suhu itu.'),
      juice: L('5 g of dry yeast and 25 mL of a fruit juice. Yeast turns the sugar of the juice into carbon dioxide until nothing is left. The film lasts 20 minutes.', '5 g ragi kering dan 25 mL jus buah. Ragi mengubah gula jus menjadi karbon dioksida sampai habis. Film berlangsung 20 menit.'),
      yoghurt: L('Milk with a spoon of yoghurt in it. The bacteria turn milk sugar into lactic acid. At pH 4.6 the milk has set and is yoghurt. The film lasts 10 hours.', 'Susu yang diberi sesendok yoghurt. Bakteri mengubah gula susu menjadi asam laktat. Pada pH 4,6 susu sudah menggumpal dan menjadi yoghurt. Film berlangsung 10 jam.'),
      tempe: L('Cooked soybeans with spores of the mould Rhizopus. Its white threads bind the beans into a cake. The film lasts 48 hours.', 'Kedelai rebus dengan spora jamur Rhizopus. Benang putihnya mengikat kedelai menjadi padat. Film berlangsung 48 jam.'),
    })[s.food],
    lab: {
      title: L('Working with microbes', 'Bekerja bersama mikroba'),
      predict: L('Two flasks with yeast and sugar stand for 10 minutes, one at 25 °C and one at 55 °C. Which balloon will be larger?', 'Dua labu berisi ragi dan gula didiamkan 10 menit, satu pada 25 °C dan satu pada 55 °C. Balon mana yang lebih besar?'),
      procedure: [
        L('Sugar water, 8 g: move the time to 50% (10 minutes). Record the gas at 5, 15, 25, 35, 45 and 55 °C. Between which temperatures lies the best one?', 'Air gula, 8 g: geser waktu ke 50% (10 menit). Catat gasnya pada 5, 15, 25, 35, 45, dan 55 °C. Di antara suhu mana letak suhu terbaik?'),
        L('At 35 °C record the gas after 20 minutes with 0, 1, 2, 4 and 8 g of sugar. When does more sugar bring more gas, and when does it not?', 'Pada 35 °C catat gas setelah 20 menit dengan 0, 1, 2, 4, dan 8 g gula. Kapan lebih banyak gula menghasilkan lebih banyak gas, dan kapan tidak?'),
        L('How many millilitres of gas come from 1 g of sugar? Use only flasks in which the sugar has run out.', 'Berapa mililiter gas yang berasal dari 1 g gula? Pakai hanya labu yang gulanya sudah habis.'),
        L('Juice X, 25 mL: the label says 5 g of sugar in 100 mL. Let the yeast eat it all and check the label.', 'Jus X, 25 mL: labelnya menyebut 5 g gula dalam 100 mL. Biarkan ragi menghabiskannya dan periksa label itu.'),
        L('Yoghurt: find the temperature at which pH 4.6 is reached first. Tempe: compare 20, 30, 37 and 45 °C after 36 hours (75%). Do all microbes like the same temperature?', 'Yoghurt: temukan suhu yang paling cepat mencapai pH 4,6. Tempe: bandingkan 20, 30, 37, dan 45 °C setelah 36 jam (75%). Apakah semua mikroba menyukai suhu yang sama?'),
      ],
      columns: [{ ...column('name', L('Experiment', 'Percobaan')), format: String }, { ...column('temp', L('Temperature (°C)', 'Suhu (°C)')), format: String }, ...[['sugar', L('Sugar (g)', 'Gula (g)'), (v) => fmt(v, 1)]].map(([key, name, show]) => ({ ...column(key, name), format: (v) => (typeof v === 'number' ? show(v) : v) })), { ...column('time', L('Time', 'Waktu')), format: String }, ...[['gas', L('Gas (mL)', 'Gas (mL)'), whole], ['pH', 'pH', (v) => fmt(v, 1)], ['cover', L('Covered (%)', 'Tertutup (%)'), whole]].map(([key, name, show]) => ({ ...column(key, name), format: (v) => (typeof v === 'number' ? show(v) : v) }))],
      graph: { x: 'temp', y: 'gas' },
      measure: (s, r) => ({ name: say(SHORT[s.food]), temp: s.temp, sugar: s.food === 'yeast' ? s.sugar : s.food === 'juice' ? '?' : none, time: clock(s, r.t), gas: gas(s) ? r.value : none, pH: s.food === 'yoghurt' ? r.value : none, cover: s.food === 'tempe' ? r.value : none }),
      conclude: L('What decides how fast microbes work, and what decides how much product there is in the end? Use your measurements.', 'Apa yang menentukan seberapa cepat mikroba bekerja, dan apa yang menentukan banyaknya hasil pada akhirnya? Gunakan pengukuranmu.'),
    },
  });
}
