import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, toggle, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { num, tr } from '../../../i18n/index.js';
import { stringTrial, DURATION } from './model.js';

const T = (en, id) => tr({en,id});
const fmt = v => num(v, 2);

export function mount(root) {
  const stage = document.createElement('div'), controls = document.createElement('div');
  controls.className = 'sim-controls';
  root.append(stage, controls);
  const cv = createCanvas(stage, {aspect: w => w < 500 ? 1.35 : 1.9});
  cv.canvas.setAttribute('role','img');
  const out = document.createElement('div');
  out.className = 'sim-readout';
  stage.append(out);
  const p = {speed:80, freq:2, damping:0.001, rightEnd:'fixed', envelope:true};
  let trial, elapsed, lastResize, running = false;
  const endName = () => p.rightEnd === 'fixed' ? T('Fixed','Terikat') : T('Free','Bebas');
  function draw() {
    lastResize = cv.resizes;
    const {width:W,height:H,ctx} = cv;
    const mid = H/2, pad = 32, max = Math.max(2, Math.ceil(trial.peak));
    const X = i => pad + i*(W-2*pad)/(trial.y.length-1);
    const Y = v => mid - v*(mid-40)/max;
    ctx.fillStyle = '#0b1220'; ctx.fillRect(0,0,W,H);
    ctx.font = '13px system-ui'; ctx.fillStyle = '#dbeafe';
    ctx.textAlign = 'left'; ctx.fillText(T('Driver','Penggetar'),12,21);
    ctx.textAlign = 'right'; ctx.fillText(endName(),W-12,21);
    for (let i=0;i<=4;i++) {
      const x = pad+(W-2*pad)*i/4;
      ctx.fillStyle='#334155'; ctx.fillRect(x,32,1,H-64);
      ctx.fillStyle='#dbeafe'; ctx.textAlign='center'; ctx.fillText(num(i/4)+' m',x,H-10);
    }
    ctx.fillStyle='#64748b';ctx.fillRect(pad,mid,W-2*pad,1);
    if (p.envelope) {
      ctx.fillStyle='#38bdf83d';ctx.beginPath();
      trial.envelope.forEach((v,i)=>ctx.lineTo(X(i),Y(v)));
      for(let i=trial.envelope.length-1;i>=0;i--)ctx.lineTo(X(i),Y(-trial.envelope[i]));
      ctx.closePath();ctx.fill();
    }
    ctx.strokeStyle='#7dd3fc';ctx.lineWidth=2.5;ctx.beginPath();
    trial.y.forEach((v,i)=>ctx.lineTo(X(i),Y(v)));ctx.stroke();
    ctx.fillStyle='#facc15';ctx.beginPath();ctx.arc(pad,Y(trial.y[0]),5,0,Math.PI*2);ctx.fill();
    if (p.rightEnd==='fixed') ctx.fillRect(W-pad-3,mid-10,6,20);
    else {
      ctx.beginPath();ctx.arc(W-pad,Y(trial.y.at(-1)),6,0,Math.PI*2);
      ctx.strokeStyle='#facc15';ctx.stroke();
    }
    const lines = [
      't = '+fmt(trial.time)+' s · v = '+fmt(p.speed*0.02)+' m/s · f = '+fmt(p.freq)+' Hz',
      T('Vertical scale','Skala vertikal')+' ±'+num(max)+' mm',
      trial.rms === null ? T('Measure over seconds 4–6.', 'Ukur dari detik ke-4 hingga ke-6.')
        : 'RMS = '+num(trial.rms,3)+' mm · '+T('Ideal fundamental','Frekuensi dasar ideal')+' = '+fmt(trial.fundamental)+' Hz',
    ];
    out.replaceChildren(...lines.map(text=>{const el=document.createElement('p');el.textContent=text;return el;}));
    cv.canvas.setAttribute('aria-label', T('One-metre string. Right end ','Tali satu meter. Ujung kanan ') + endName()+'. '+lines.join('. '));
  }
  function sync() {
    play.label = running ? T('Pause','Jeda') : T('Play','Jalankan');
    draw();
  }
  function reset() {
    trial = stringTrial(p);
    elapsed = 0;
    running = false;
    sync();
  }
  function change(key,value) { p[key]=value; reset(); }
  const play = button({label:T('Play','Jalankan'),primary:true,onClick(){
    if (trial.rms !== null) reset();
    running = !running;
    sync();
  }});
  const finish = button({label:T('Run to 6 s','Jalankan hingga 6 s'),onClick(){
    trial.advanceTo(DURATION); running=false; sync();
  }});
  const frequency = slider({label:{en:'Drive frequency (Hz)',id:'Frekuensi penggetar (Hz)'},min:0.1,max:10,step:0.05,value:p.freq,format:fmt,onInput:v=>change('freq',v)});
  const speed = slider({label:{en:'Wave speed (m/s)',id:'Kelajuan gelombang (m/s)'},key:'wave-speed',min:20,max:200,step:1,value:p.speed,format:v=>fmt(v*0.02),onInput:v=>change('speed',v)});
  const damping = slider({label:{en:'Damping γ (1/s)',id:'Redaman γ (1/s)'},key:'damping',min:0,max:0.02,step:0.001,value:p.damping,format:v=>num(v*100,1),onInput:v=>change('damping',v)});
  const end = select({label:{en:'Right end',id:'Ujung kanan'},value:p.rightEnd,options:[
    {value:'fixed',label:{en:'Fixed',id:'Terikat'}},{value:'free',label:{en:'Free',id:'Bebas'}},
  ],onChange:v=>change('rightEnd',v)});
  const envelope = toggle({label:{en:'Show envelope',id:'Tampilkan selubung'},value:true,onChange:v=>{p.envelope=v;draw();}});
  const note = document.createElement('p');
  note.textContent = T(
    'The driver moves ±1 mm. Shading tracks the largest displacement so far. The vertical scale adjusts. Compare RMS, the root mean square displacement across the string over the last two seconds. Each setting starts a fresh trial.',
    'Penggetar bergerak ±1 mm. Arsiran menunjukkan simpangan terbesar sejauh ini. Skala vertikal menyesuaikan. Bandingkan RMS, akar rata-rata kuadrat simpangan sepanjang tali selama dua detik terakhir. Setiap perubahan pengaturan memulai percobaan baru.'
  );
  const lab = labPanel({
    title:{en:'Which drive gives the strongest response?',id:'Frekuensi mana yang memberi respons terbesar?'},
    filename:'string-response.csv',
    predict:{en:'Which frequency gives the largest RMS? Will the same choice win when you free the right end?',id:'Frekuensi mana yang memberi RMS terbesar? Apakah pilihanmu tetap sama jika ujung kanan dibebaskan?'},
    procedure:[
      {en:'Fix the right end. Set speed to 1.60 m/s and damping to 0.1 per second.',id:'Ikat ujung kanan. Atur kelajuan 1,60 m/s dan redaman 0,1 per detik.'},
      {en:'Try 0.40, 0.60, 0.80 and 1.00 Hz. Run to 6 s and record each trial.',id:'Coba 0,40 lalu 0,60 lalu 0,80 dan 1,00 Hz. Jalankan hingga 6 s dan catat setiap percobaan.'},
      {en:'Free the right end. Repeat the four trials without changing the speed or damping.',id:'Bebaskan ujung kanan. Ulangi keempat percobaan dengan kelajuan dan redaman yang sama.'},
    ],
    conclude:{en:'Cite the highest RMS for each end and its frequency. Why is a six-second comparison only an estimate of resonance?',id:'Sebutkan RMS tertinggi untuk tiap ujung beserta frekuensinya. Mengapa perbandingan enam detik hanya memberi perkiraan resonansi?'},
    columns:[
      {key:'end',label:{en:'End',id:'Ujung'}},{key:'speed',label:'v (m/s)',format:fmt},
      {key:'gamma',label:'γ (1/s)',format:v=>num(v,1)},{key:'freq',label:'f (Hz)',format:fmt},
      {key:'rms',label:'RMS (mm)',format:v=>num(v,3)},{key:'f1',label:'f₁ (Hz)',format:fmt},
    ],
    graph:{x:'freq',y:'rms'},
    source(){
      if (trial.rms === null) throw new Error(T('Run to 6 s first.', 'Jalankan hingga 6 s dahulu.'));
      return {end:endName(),speed:p.speed*0.02,gamma:p.damping*100,freq:p.freq,rms:trial.rms,f1:trial.fundamental};
    },
  });
  controls.append(frequency.el,speed.el,damping.el,end.el,envelope.el,row(play,finish,button({label:T('Reset','Ulangi'),onClick:reset})),note,lab.el);
  reset();
  const animation = loop(dt=>{
    if (!running) { if (cv.resizes!==lastResize) draw(); return; }
    elapsed+=dt;
    trial.advanceTo(elapsed);
    if (trial.rms !== null) { running=false; sync(); } else draw();
  });
  animation.start();
  return ()=>{animation.stop();cv.destroy();};
}
