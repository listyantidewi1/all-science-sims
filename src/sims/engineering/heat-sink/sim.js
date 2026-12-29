import { equilibrium, evolve } from './model.js';
import { labPanel } from '../../../lib/lab.js';
import { linear } from '../../../lib/apparatus.js';
import { hoverProbe, drawCrosshair } from '../../../lib/chart.js';
import { sectionView } from '../../../lib/section-view.js';
import { slider, button, row } from '../../../lib/controls.js';
import { tr, num } from '../../../i18n/index.js';

const T = (en,id) => tr({en,id});

export function mount(root) {
  const view = sectionView(root,w => w < 600 ? w/463 : w/Math.max(335,w*.48));
  const { cv,ctx,controls,rect,gradient,line,poly,label,arrow,dot,readout } = view;
  const params = { P:65, Rtheta:.5, Tamb:25, C:30 };
  let t = 0, temp = params.Tamb, history = [], probe;
  const temperature = value => num(value,params.P*params.Rtheta < 1 ? 2 : 1);
  function reset() {
    t = 0;
    temp = params.Tamb;
    history = [{t,temp}];
  }
  function advance(dt) {
    const end = t+dt*4;
    // Retain at most ten samples per model second, including during single steps.
    while (t < end) {
      const next = Math.min(end,history.at(-1).t+.1);
      temp = evolve(temp,next-t,params);
      t = next;
      if (t >= history.at(-1).t+.1) history.push({t,temp});
    }
    while (history[0].t < t-60) history.shift();
  }

  function cooler(cx,y,width,height) {
    const liquid = params.Rtheta === .15, delta = temp-params.Tamb;
    const x = cx-width/2, bottom = y+height-49;
    const metal = (x,w) => linear(ctx,x,w,['#7187a0','#ecf5fa','#98acc5','#405368']);
    const count = Math.round(5+14/(1+params.Rtheta*2));
    const top = y+43, gap = width/count;
    const chip = delta > 0 ? '#f69440' : '#72d5ff';
    label('τ = '+num(params.C*params.Rtheta,2)+' s',cx,y+14);
    rect(x-16,bottom+25,width+32,11,'#17695e');
    for (let j = 0; j < 7; j++) {
      for (const s of [-1,1]) rect(cx+s*(width*.23+j*width*.045)-1,bottom+28,3,5,'#ebc671');
    }
    rect(cx-width*.24,bottom+7,width*.48,18,gradient(bottom,25,'#392b37',chip));
    rect(x,bottom-9,width,17,gradient(bottom-9,17,'#ffe0b5','#d68757','#83442e'));
    line('#ffcf87',2,[x,bottom+5],[x+width,bottom+5]);
    if (liquid) {
      rect(x,top+15,width,bottom-top-24,metal(x,width));
      const mid = (top+bottom)/2;
      for (const [stroke,weight] of [['#172636',16],['#69d8ee',9]]) {
        line(stroke,weight,[cx-width*.3,top-15],[cx-width*.3,mid],[cx+width*.3,mid],[cx+width*.3,top-15]);
      }
    } else {
      for (let i = 0; i < count; i++) {
        const a = x+gap*i, b = bottom-9;
        poly('#50627d',[a,top],[a+gap*.52,top-6],[a+gap*.52,b-6],[a,b]);
        rect(a,top,gap*.49,b-top,metal(a,gap*.49));
        rect(a,top,gap*.49,2,'#e9f7ff');
      }
    }
    if (Math.abs(delta) > .01) {
      for (const sign of [-1,1]) {
        const px = cx+sign*width*.37;
        const up = liquid ? sign > 0 : delta > 0;
        const warm = liquid ? (sign > 0) === (delta > 0) : up;
        const a = y+5+(t%2)*3, b = a+20;
        arrow(px,up ? b : a,px,up ? a : b,warm ? '#ffaf68' : '#7cdafa',2.4);
      }
    }
    label(T('Chip','Cip')+'  '+temperature(temp)+' °C',cx,bottom+51,'#ffda9c','center',16);
  }

  function chart(left,top,w,h) {
    const ss = equilibrium(params), start = Math.max(0,t-60);
    const data = [...history,{t,temp}];
    const low = Math.min(ss,params.Tamb,...data.map(p => p.temp));
    const high = Math.max(ss,params.Tamb,...data.map(p => p.temp));
    const span = Math.max(.1,high-low);
    const unit = 10**Math.floor(Math.log10(span/4));
    const tick = [1,2,5,10].find(n => n*unit >= span/4)*unit;
    const first = Math.floor((low-span*.04)/tick), last = Math.ceil((high+span*.04)/tick);
    const min = first*tick, max = last*tick;
    const decimals = tick < .1 ? 2 : Number.isInteger(tick) ? 0 : 1;
    const X = v => left+(v-start)*w/60, Y = v => top+h-(v-min)*h/(max-min);
    const bounds = {x:left,y:top,w,h};
    rect(left,top,w,h,'#0e2033');
    label('°C',left-8,top-19,'#b6cce4','right');
    label('T'+T(' chip',' cip'),left+7,top-19,'#6ff4dc','left');
    label('T_ss = '+temperature(ss)+' °C',left+w,top-19,'#ffcc78','right');
    for (let i = first; i <= last; i++) {
      const v = i*tick;
      line('#2c4357',1,[left,Y(v)],[left+w,Y(v)]);
      label(num(v,decimals),left-8,Y(v),'#b6cce4','right',12);
    }
    for (let v = Math.ceil(start/15)*15; v <= start+60; v += 15) {
      line('#23384e',1,[X(v),top],[X(v),top+h]);
      label(num(v,0),Math.min(X(v),left+w-5),top+h+15,'#b6cce4','center',12);
    }
    label(T('Time','Waktu')+' (s)  ·  4×',left+w/2,top+h+37);
    ctx.setLineDash([6,4]);
    line('#ffcc78',2,[left,Y(ss)],[left+w,Y(ss)]);
    // Continue from the live sample only in the unused portion of the first minute.
    if (t < 60) {
      ctx.setLineDash([3,5]);
      line('#8ec6e5',2,...Array.from({length:181},(_,i) => {
        const dt = (60-t)*(i/180)**2;
        return [X(t+dt),Y(evolve(temp,dt,params))];
      }));
    }
    ctx.setLineDash([]);
    line('#6ff4dc',3,...data.map(p => [X(p.t),Y(p.temp)]));
    dot(X(t),Y(temp),4,'#6ff4dc','#fff');
    probe = (x,y) => {
      if (x < left || x > X(t)+4 || y < top || y > top+h) return null;
      const p = data.reduce((a,b) => Math.abs(X(a.t)-x) < Math.abs(X(b.t)-x) ? a : b);
      return { x:X(p.t),y:Y(p.temp),label:[num(p.t,1)+' s',temperature(p.temp)+' °C'] };
    };
    drawCrosshair(ctx,hover.get(),{bounds});
  }

  const hover = hoverProbe(cv.canvas,(x,y) => probe?.(x,y));
  for (const e of ['pointermove','pointerdown','pointerleave']) cv.canvas.addEventListener(e,view.refresh);
  function draw() {
    const w = cv.width, h = cv.height, phone = w < 600;
    const left = phone ? 54 : w*.43, top = phone ? 244 : 48;
    rect(0,0,w,h,gradient(0,h,'#14263a','#081223'));
    cooler(phone ? w/2 : w*.19,14,phone ? 180 : w*.25,phone ? 179 : h-56);
    chart(left,top,w-left-21,h-top-51);
    const target = 'T_ss = '+temperature(equilibrium(params))+' °C';
    view.describe(T('Chip temperature','Suhu cip')+' '+temperature(temp)+' °C · '+num(t,1)+' s · '+target);
    readout('P = '+params.P+' W','R_θ = '+num(params.Rtheta,2)+' K/W',target);
  }

  function control(key,en,id,min,max,step,digits) {
    const input = slider({label:{en,id},min,max,step,value:params[key],format:v => num(v,digits),
      onInput:v => { params[key] = v; if (t === 0 && key === 'Tamb') reset(); }});
    controls.append(input.el);
    return input;
  }
  control('P','Power dissipated P (W)','Daya yang dilepas P (W)',1,300,1,0);
  const resistance = control('Rtheta','Thermal resistance R_θ (K/W)','Resistansi termal R_θ (K/W)',.05,5,.01,2);
  control('Tamb','Ambient T (°C)','Suhu lingkungan (°C)',-10,60,1,0);
  control('C','Thermal capacitance C (J/K)','Kapasitansi termal C (J/K)',5,200,1,0);
  function preset(en,id,value) {
    return button({label:{en,id},onClick:() => resistance.apply(value)});
  }
  controls.append(row(preset('Stock cooler','Pendingin bawaan',1.5),preset('Big heatsink','Sirip besar',.4),preset('Liquid cooling','Pendingin cair',.15)));
  const hint = document.createElement('p');
  hint.textContent = T('The dotted curve predicts the first minute at current settings. The solid line tracks the chip. The dashed line marks the final temperature. The cooler is schematic. The model omits throttling and damage.',
    'Kurva titik-titik memprediksi menit pertama dengan pengaturan saat ini. Garis utuh menunjukkan suhu cip. Garis putus-putus menandai suhu akhir. Gambar pendingin hanya skema. Model mengabaikan pembatasan daya dan kerusakan.');
  controls.append(hint);
  reset();
  const stop = view.playback({ draw, advance, reset, step:() => advance(.25), stepLabel:{en:'Step 1 s',id:'Maju 1 s'} });
  const lab = labPanel({
    title:{en:'Heat sink lab — thermal resistance and steady state',id:'Lab pendingin — resistansi termal dan keadaan tunak'},
    filename:'heat-sink-lab.csv',
    columns:[
      {key:'P',label:'P (W)'},
      {key:'R',label:'R_θ (K/W)',format:v => num(v,2)},
      {key:'Tamb',label:'T_amb (°C)'},
      {key:'Tss',label:{en:'Predicted T_ss (°C)',id:'Prediksi T_ss (°C)'},format:v => num(v,2)},
      {key:'Tlive',label:{en:'Current T (°C)',id:'Suhu saat ini (°C)'},format:v => num(v,2)}
    ],
    procedure:[
      {en:'Set 65 W, 0.5 K/W and 25 °C. Run to approach 57.5 °C, then record.',id:'Atur 65 W, 0,5 K/W dan 25 °C. Jalankan hingga mendekati 57,5 °C lalu catat.'},
      {en:'Select Stock cooler. Check the new prediction of 122.5 °C.',id:'Pilih Pendingin bawaan. Periksa prediksi baru sebesar 122,5 °C.'},
      {en:'Reduce power to 30 W. Does the chip cool toward 70 °C?',id:'Turunkan daya ke 30 W. Apakah suhu cip turun menuju 70 °C?'},
      {en:'Raise the ambient temperature to 40 °C. How far does the dashed line move?',id:'Naikkan suhu lingkungan ke 40 °C. Seberapa jauh garis putus-putus bergeser?'},
      {en:'Solve for the largest resistance at the temperature limit.',id:'Hitung resistansi terbesar pada batas suhu.'}
    ],
    predict:{en:'What resistance keeps a 100 W chip below 90 °C in a 30 °C room?',id:'Berapa resistansi agar suhu cip 100 W di ruang 30 °C tetap di bawah 90 °C?'},
    source:() => ({P:params.P,R:params.Rtheta,Tamb:params.Tamb,Tss:equilibrium(params),Tlive:temp})
  });
  controls.append(lab.el);
  return () => { stop(); hover.destroy(); };
}
