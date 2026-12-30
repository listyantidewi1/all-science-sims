import { C, LIMIT, OFFSET, source, received } from './model.js';
import { toggle } from '../../../lib/controls.js';
import { sectionView } from '../../../lib/section-view.js';
import { slider, button, row } from '../../../lib/controls.js';
import { tr, num } from '../../../i18n/index.js';

const L = (en,id) => ({en,id});
const T = (en,id) => tr(L(en,id));

export function mount(root) {
  const view = sectionView(root,w => w/Math.max(375,w*.6));
  const { cv,ctx,controls,rect,gradient,poly,label,line,arrow,dot,readout } = view;
  let frequency = 440, speed = 60, moving = true;
  let distance = 130, time = 0;
  const velocity = () => moving ? speed : 0;
  function reset() { distance = 130; time = 0; }
  function advance(dt) {
    distance = (distance+velocity()*dt)%(4*LIMIT);
    time += dt;
  }

  // An opt-in oscillator follows the same received frequency as the display.
  let audio, oscillator, volume;
  function tune(r) {
    if (!oscillator) return;
    oscillator.frequency.setTargetAtTime(r.heard,audio.currentTime,.012);
    volume.gain.setTargetAtTime(.065/Math.max(1,C*r.delay/30),audio.currentTime,.025);
  }
  function silence() {
    if (oscillator) {
      volume.gain.cancelScheduledValues(audio.currentTime);
      volume.gain.setTargetAtTime(0,audio.currentTime,.008);
      oscillator.stop(audio.currentTime+.06);
      oscillator = null;
    }
    play.label = L('Play sound','Putar bunyi');
  }
  async function sound() {
    if (oscillator) return silence();
    try {
      audio ??= new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state==='suspended') await audio.resume();
      if (oscillator || audio.state==='closed') return;
      oscillator = audio.createOscillator();
      oscillator.type = 'sawtooth';
      volume = audio.createGain();
      volume.gain.value = 0;
      const r = received(distance,velocity(),frequency);
      oscillator.frequency.value = r.heard;
      oscillator.connect(volume);
      volume.connect(audio.destination);
      oscillator.start();
      tune(r);
      play.label = L('Stop sound','Matikan bunyi');
    } catch {
      if (oscillator) oscillator.disconnect();
      oscillator = null;
      play.label = L('Retry sound','Coba bunyi lagi');
    }
  }

  function ambulance(x,y,sign,size) {
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(size*sign,size);
    for (const a of [-17,10]) for (const b of [-12,8]) rect(a,b,8,4,'#0b1523');
    rect(-24,-10,39,20,'#9ab3c4');
    rect(-23,-9,35,18,gradient(-9,18,'#c0ced6','#ffffff','#e3eef4'));
    rect(12,-8,10,16,'#dfeaf0');
    poly('#234258',[8,-8],[14,-6],[14,6],[8,8]);
    for (const s of [-1,1]) {
      rect(-22,s*8-1,25,2,'#dc4341');
      rect(19,s*5-1,3,3,'#ffdf73');
    }
    rect(-17,-2,11,4,'#c33139');
    rect(-13.5,-5.5,4,11,'#c33139');
    rect(-3,-7,6,14,'#243447');
    rect(-2,-6,4,6,'#fb454b');
    rect(-2,0,4,6,'#4498ff');
    ctx.restore();
  }

  function draw() {
    const w = cv.width, h = cv.height, mapH = h-118;
    const cx = w/2, road = mapH*.49, scale = Math.max(.28,(w-68)/(2*LIMIT));
    const X = x => cx+x*scale;
    const v = velocity(), now = source(distance), r = received(distance,v,frequency);
    tune(r);
    const state = Math.abs(r.heard-frequency)<.05 ? T('No shift','Tanpa pergeseran') :
      r.radial>0 ? T('Higher pitch','Nada lebih tinggi') : T('Lower pitch','Nada lebih rendah');
    const color = Math.abs(r.heard-frequency)<.05 ? '#e8f2fb' : r.radial>0 ? '#77f6c3' : '#ffae86';
    rect(0,0,w,h,'#0b1829');
    ctx.save();
    ctx.beginPath();
    ctx.rect(0,33,w,mapH-33);
    ctx.clip();
    rect(0,33,w,mapH,gradient(33,mapH,'#214942','#122f32'));
    for (let i=0; i<w; i+=53) {
      for (const y of [49+(i%17),mapH-17-(i%19)]) {
        dot(i+5,y+4,15,'#102c29');
        dot(i,y,14,'#316047');
        dot(i-5,y-4,8,'#477955');
      }
    }
    // Keep the verge between the measured source path and the listener.
    const verge = Math.min(21,scale*4.5);
    rect(0,road-verge-28,w,verge*2+30,'#869498');
    rect(0,road-verge-26,w,verge*2+26,'#2c3947');
    for (const y of [road-verge-24,road+verge-2]) rect(0,y,w,1.5,'#e5cb85');
    for (let x=0; x<w; x+=33) rect(x,road-13,16,1.4,'#b5b9bd');
    // A sample of crests. Each centre stays at its own emission point, even across a turn.
    const every = Math.max(1,Math.round(frequency*.115)), period = every/frequency;
    const maxAge = Math.hypot(w,mapH)/(scale*C);
    ctx.lineWidth = 1.45;
    for (let age=time%period; age<=maxAge; age+=period) {
      const emitted = source(distance-v*age);
      ctx.beginPath();
      ctx.arc(X(emitted.x),road,age*C*scale,0,Math.PI*2);
      ctx.strokeStyle = 'rgba(141,229,255,'+(.68-.5*age/maxAge)+')';
      ctx.stroke();
    }
    const sx = X(now.x), ear = road+OFFSET*scale;
    ambulance(sx,road,now.sign,Math.min(1.35,w/355));
    if (v) arrow(sx-now.sign*18,road-20,sx+now.sign*18,road-20,'#fff',2);
    // The vehicle is enlarged. Only the two marker centres determine the distance.
    line('#ffc759',1.6,[cx,ear],[cx,road+51]);
    dot(sx,road,3.3,'#ff464f','#fff');
    dot(cx,ear,4.6,'#ffd479','#142232');
    const tag = T('Listener','Pendengar')+' · 8 m';
    rect(cx-70,road+49,140,24,'#09192def');
    label(tag,cx,road+61,'#ffdf8b');
    ctx.restore();
    label(T('At listener','Di pendengar'),12,16,'#d1e8ff','left');
    label(state,w-12,16,color,'right');
    const x = 15, width = w-30;
    for (const [i,name,hz,ink] of [[0,T('Source','Sumber'),frequency,'#82ceff'],[1,T('Heard','Terdengar'),r.heard,color]]) {
      const y = mapH+15+i*39;
      label(name,x,y,ink,'left');
      label(num(hz,i)+' Hz',w-x,y,ink,'right');
      rect(x,y+12,width,6,'#2b4055');
      rect(x,y+12,width*hz/(frequency*C/(C-200)),6,ink);
    }
    const sample = T('Showing 1 crest in ','Tampak 1 puncak dari ')+every;
    label(sample,cx,h-14,'#bed7e9');
    const pitch = T('Heard','Terdengar')+' '+num(r.heard,1)+' Hz';
    const radial = T('Toward listener','Ke arah pendengar')+' '+num(Math.abs(r.radial)<.05?0:r.radial,1)+' m/s';
    const delay = T('Travel time','Waktu tempuh')+' '+num(r.delay*1000,1)+' ms';
    view.describe([state,pitch,radial,delay].join('. '));
    readout(T('Source','Sumber')+' '+frequency+' Hz · '+pitch,radial,delay);
  }

  const freq = slider({label:L('Source frequency (Hz)','Frekuensi sumber (Hz)'),min:100,max:880,value:frequency,onInput:value => {frequency=value;time=0;}});
  const pace = slider({label:L('Source speed (m/s)','Kelajuan sumber (m/s)'),min:0,max:200,value:speed,onInput:value => {speed=value;time=0;}});
  const move = toggle({label:L('Source moving','Sumber bergerak'),value:true,onChange:v => {moving=v;time=0;}});
  const play = button({label:L('Play sound','Putar bunyi'),primary:true,onClick:sound});
  function place(en,id,position) {
    return button({label:L(en,id),onClick() {distance=position;time=0;}});
  }
  controls.append(freq.el,pace.el,row(move,play),row(place('Approach','Mendekat',130),place('Level','Sejajar',200),place('Recede','Menjauh',320)));
  const hint = document.createElement('p');
  hint.textContent = T('Top view. The ambulance is enlarged. The bars compare pitch relative to the source. Red marks the siren and gold marks the listener. Pause to sample the sound. Switch off source motion to compare a stationary siren.',
    'Tampak atas. Gambar ambulans diperbesar. Batang membandingkan frekuensi dengan frekuensi sumber. Titik merah menandai sirene dan titik kuning menandai pendengar. Jeda untuk mendengar nada saat itu. Matikan gerak sumber untuk membandingkan sirene diam.');
  controls.append(hint);
  const stop = view.playback({draw,advance,reset,step:() => advance(.05),stepLabel:L('Step 50 ms','Maju 50 ms')});
  return () => {silence(); if (audio) audio.close().catch(()=>{});stop();};
}
