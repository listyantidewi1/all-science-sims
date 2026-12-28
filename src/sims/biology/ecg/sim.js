import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button, row } from '../../../lib/controls.js';
import { L, T, fmt, ink, mint, faint, gold } from '../../../lib/experiment.js';
import { section } from '../heart-section.js';
import { rhythm, WINDOW, peaks, wave } from './model.js';

const events = {
  P: L('P · Atrial activation', 'P · Aktivasi serambi'),
  QRS: L('QRS · Ventricular activation', 'QRS · Aktivasi bilik'),
  T: L('T · Ventricular recovery', 'T · Pemulihan bilik'),
  flat: L('Between waves', 'Di antara gelombang'),
  gap: L('Missed beat', 'Denyut terlewat'),
};
const say = pair => T(pair.en,pair.id);

export function mount(root) {
  const stage = document.createElement('div'), controls = document.createElement('div');
  controls.className = 'sim-controls';
  root.append(stage,controls);
  const cv = createCanvas(stage, { aspect:w=>w/Math.min(540,Math.max(425,w*.64)) });
  cv.canvas.setAttribute('role','img');
  let bpm=75, chance=0, playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
  let signal=rhythm(bpm,chance), sample=signal.advance(0);

  function draw() {
    const { ctx:c, width:w, height:h } = cv;
    if (w<50) return;
    const {beats,now,period,span,phase,event} = sample;
    c.save();
    c.lineCap='round'; c.lineJoin='round';
    c.fillStyle='#0c1b30'; c.fillRect(0,0,w,h);
    function text(s,x,y,color=ink,size=13,align='center') {
      c.fillStyle=color; c.font='600 '+size+'px system-ui'; c.textAlign=align; c.textBaseline='middle'; c.fillText(s,x,y);
    }
    function line(x,y,u,v,color,width=1) {
      c.beginPath(); c.moveTo(x,y); c.lineTo(u,v); c.lineWidth=width; c.strokeStyle=color; c.stroke();
    }
    const marker = (x,y) => {
      c.fillStyle=gold; c.beginPath(); c.arc(x,y,4,0,2*Math.PI); c.fill();
    };
    const left=w*.445, right=w-20, top=h*.13, base=h*.345;
    const size=Math.min(w*.39,h*.375);
    c.save(); c.translate((left-size)/2,h*.045); c.scale(size/200,size/200);
    // The illuminated tissue corresponds to electrical activity, not chamber volume.
    for(const [x,side] of [[88,-1],[112,1]]) {
      for(const [color,width] of [['#ffab99',18],[side<0?'#952640':'#ef5664',12]]) {
        c.strokeStyle=color; c.lineWidth=width;
        c.beginPath(); c.moveTo(x,30); c.quadraticCurveTo(x,2,x+side*35,13); c.lineTo(x+side*51,25); c.stroke();
      }
    }
    section(c,{electrical:true,active:event==='P'?'a':event==='QRS'||event==='T'?'v':''});
    c.restore();

    // Enlarge one waveform so the small P and T remain legible at high rates.
    const X = a => left+(right-left)*a/.6, Y = v => base-(base-top)*v;
    text(T('One beat','Satu denyut'),left,20,faint,13,'left');
    text(bpm+' bpm',right,20,mint,14,'right');
    line(left,base,right,base,'#587393');
    c.beginPath();
    for(const [p,v] of wave) c.lineTo(X(p),Y(v));
    c.lineTo(right,base); c.strokeStyle=mint; c.lineWidth=2.5; c.stroke();
    for(const [key,p] of Object.entries(peaks)) {
      const y=Y(key==='P'?.15:key==='QRS'?1:.3);
      text(key,X(p),y-14,key===event?gold:ink,13);
    }
    if(phase>=0 && phase<=.6 && event!=='gap') {
      const x=X(phase);
      line(x,top,x,base+20,'#ffd479aa',1.6);
      marker(x,base+22);
    }
    text(say(events[event]),w/2,h*.465,gold,15);

    // The lower trace has a fixed six-second time axis, with its right edge at now.
    const a=20, b=w-20, upper=h*.56, zero=h*.823, floor=h-36;
    const timeX=t=>b+(t-now)*(b-a)/WINDOW;
    c.fillStyle='#041623'; c.fillRect(a,upper,b-a,floor-upper);
    for(let i=0;i<=30;i++) {
      const x=a+(b-a)*i/30;
      line(x,upper,x,floor,i%5?'#183144':'#3a556b');
      if(i%5===0) text((i/5-WINDOW || 0)+' s',x,h-18,ink,12);
    }
    for(let i=-1;i<=5;i++) {
      const y=zero-(zero-upper-8)*i/5;
      line(a,y,b,y,i?'#183144':'#48647c');
    }
    c.save(); c.beginPath(); c.rect(a,upper,b-a,floor-upper); c.clip();
    c.beginPath(); c.moveTo(a,zero);
    for(const beat of beats) {
      if(beat>now) break;
      for(const [p,v] of wave) c.lineTo(timeX(beat+p*span),zero-(zero-upper-8)*v);
    }
    c.lineTo(b+2,zero);
    c.strokeStyle=mint; c.lineWidth=1.9; c.stroke(); c.restore();
    const spacing=T('Regular R–R','R–R teratur')+'  '+fmt(period,2)+' s';
    text(spacing,a,upper-15,ink,13,'left');
    text(T('Now','Kini'),b,upper-15,faint,13,'right');
    c.restore();
    const description=[T('ECG','EKG'),bpm+' bpm',spacing,say(events[event])].join('. ');
    if(cv.canvas.getAttribute('aria-label')!==description) cv.canvas.setAttribute('aria-label',description);
  }

  const clock=loop(dt=>{ sample=signal.advance(dt); draw(); });
  const motionLabel=()=>playing?L('Pause','Jeda'):L('Play','Putar');
  function setPlaying(on) {
    playing=on;
    motion.label=motionLabel();
    if(on) clock.start(); else clock.stop();
  }
  const motion=button({label:motionLabel(),primary:true,onClick:()=>setPlaying(!playing)});
  const step=button({label:L('Next wave','Gelombang berikutnya'),onClick:()=>{
    setPlaying(false); sample=signal.nextWave(); draw();
  }});
  function restart() {
    signal=rhythm(bpm,chance); sample=signal.advance(0); draw();
  }
  const rate=slider({ label:L('Heart rate (bpm)','Denyut jantung (bpm)'), min:30,max:200,value:bpm,
    onInput:v=>{ bpm=v; restart(); } });
  const skips=slider({ label:L('Missed-beat probability','Peluang denyut terlewat'),min:0,max:.3,step:.01,value:chance,
    format:v=>fmt(v,2), onInput:v=>{ chance=v; restart(); } });
  const presets=[
    [L('Resting (75)','Istirahat (75)'),75,0],
    [L('Sleep (50)','Tidur (50)'),50,0],
    [L('Sprint (170)','Lari cepat (170)'),170,0],
    [L('Bradycardia','Bradikardia'),45,0],
    [L('Tachy + skips','Takikardia + jeda'),130,.1],
  ].map(([label,value,probability])=>button({label,onClick:()=>{
    bpm=value; chance=probability; rate.value=bpm; skips.value=chance; restart();
  }}));
  const note=document.createElement('p');
  note.textContent=T(
    'Use Next wave to match P, QRS and T to the highlighted chambers. The strip shows the last six seconds. Changing a setting draws a new example. Heights are relative. A missed beat doubles one R–R interval in this model.',
    'Pilih Gelombang berikutnya untuk mencocokkan P, QRS, dan T dengan ruang jantung yang menyala. Grafik menunjukkan enam detik terakhir. Saat kamu mengubah pengaturan, contoh baru muncul. Tinggi gelombang bersifat relatif. Dalam model ini, satu denyut yang terlewat membuat satu interval R–R dua kali lebih panjang.'
  );
  controls.append(row(motion,step),rate.el,skips.el,row(...presets),note);
  const observer=new ResizeObserver(draw);
  observer.observe(stage); draw();
  if(playing) clock.start();
  return ()=>{ observer.disconnect(); clock.stop(); cv.destroy(); };
}
