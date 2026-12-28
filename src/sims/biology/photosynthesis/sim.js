import { responses, stream } from './model.js';
import { oval } from '../apparatus.js';
import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';

export function mount(rootEl) {
  const T = (en, id) => (getLocale() === 'id' ? id : en);
  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: w => w / Math.min(495, Math.max(380,w*.6)) });
  cv.canvas.setAttribute('role', 'img');

  const params = {
    light: 0.6,    // 0..1
    co2: 0.04,     // percent of air by volume (0..0.1 %); ordinary air ~0.04 % = 400 ppm
    temp: 25,      // °C
  };
  let time = .29;
  let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const factors = [T('Light','Cahaya'), 'CO₂', T('Temperature','Suhu')];
  const percent = v => v>0 && v<.005 ? '<1%' : num(v*100,0)+'%';
  const emissions = v => (v>0 && v<.0025 ? '<'+num(.01,2) : num(2*v,2))+' / s';
  const rate = () => Math.min(...responses(params));
  function limitingFactor() {
    const values = responses(params);
    return factors.filter((_,i) => Math.abs(values[i]-Math.min(...values))<1e-9).join(' + ');
  }

  function draw() {
    const {ctx:c,width:w,height:h} = cv;
    const values=responses(params), r=rate(), light=params.light;
    const grad=c.createLinearGradient(0,0,0,h);
    grad.addColorStop(0,'#102438');
    grad.addColorStop(.25,'hsl(188 64% '+(14+light*30)+'%)');
    grad.addColorStop(.93,'#082341');
    c.fillStyle=grad; c.fillRect(0,0,w,h);
    c.save();
    // Shafts of light below the waterline.
    for(let i=0;i<9;i++) {
      const x=w*(i+.4)/8;
      c.fillStyle='rgba(220,255,222,'+light*(i%3+1)*.043+')';
      c.beginPath(); c.moveTo(x,100); c.lineTo(x+w*.034,100);
      c.lineTo(x-w*.21,h); c.lineTo(x-w*.34,h); c.fill();
    }
    for(let i=0;i<75;i++) oval(c,(i*103.2)%w,105+(i*71.3)%(h-130),1+i%3*.3,1,'#bafcfa46');
    for(let j=0;j<3;j++) {
      c.strokeStyle=['#bffffe','#477b8e','#81ede0'][j]; c.lineWidth=1.3;
      c.beginPath();
      for(let x=0;x<=w;x+=2) c.lineTo(x,99+j*4+2*Math.sin(x*.052+j*4));
      c.stroke();
    }
    // Submerged stems and whorls. Each oxygen marker begins at a leaf tip.
    const anchors=[];
    function stem(cx,len,bend,front) {
      const point=u=>[cx+bend*u*u+Math.sin(u*5)*5,h-11-u*len];
      c.strokeStyle=front?'#9ecb56':'#45856a'; c.lineWidth=front?5:3;
      c.beginPath(); for(let i=0;i<=24;i++) c.lineTo(...point(i/24)); c.stroke();
      for(let i=0;i<8;i++) {
        const [x,y]=point(.12+i*.12);
        for(const side of [-1,1]) for(let k=0;k<2;k++) {
          const a=-.35-.57*k-.04*i, l=(.95-k*.4)*(1-i*.055)*Math.min(len*.34,w*.195);
          c.save(); c.translate(x,y); c.scale(side,1); c.rotate(a);
          const g=c.createLinearGradient(0,0,l,0);
          g.addColorStop(0,front?'#287742':'#15594d');
          g.addColorStop(1,front?(k?'#bce756':'#83d350'):'#419778');
          c.fillStyle=g; c.beginPath(); c.moveTo(0,0);
          c.bezierCurveTo(.3*l,-l*.21,.65*l,-l*.14,l,0);
          c.quadraticCurveTo(.52*l,l*.21,0,0); c.fill();
          c.strokeStyle=front?'#c0fc7877':'#78ce874f'; c.lineWidth=1;
          c.beginPath(); c.moveTo(0,0); c.lineTo(l*.92,0); c.stroke(); c.restore();
          if(front && k===0 && i>=4) anchors.push([x+side*l*Math.cos(a),y+l*Math.sin(a)]);
        }
      }
    }
    stem(w*.34,(h-120)*.54,-w*.104,false);
    stem(w*.68,(h-120)*.61,w*.105,false);
    stem(w*.49,(h-120)*.75,w*.032,true);
    for(let i=0;i<105;i++) oval(c,(i*91.37)%w,h-((i*31.7)%16),7+i%9,4+i%6,['#355155','#7a7060','#ac9472','#57605b'][i%4],'#172f3e',Math.sin(i)*.4);
    c.fillStyle='rgba(1,11,28,'+(1-light)*.44+')'; c.fillRect(0,96,w,h-96);
    if(r>0) {
      const count=Math.floor(time*2*r+.5);
      stream(r,time).forEach((u,i) => {
        const [ax,ay]=anchors[((count-i)%8+8)%8];
        const x=ax+6*Math.sin(u*7), y=ay+(108-ay)*u;
        oval(c,x,y,6,6,'#a1faff46','#d6ffff');
        oval(c,x-2,y-2,1.6,1.6,'#fff');
      });
    }
    c.fillStyle='#071a2e'; c.fillRect(0,0,w,94);
    c.textBaseline='middle'; c.textAlign='center';
    c.font='700 14px system-ui'; c.fillStyle='#e6fffa';
    const output=T('Relative rate','Laju relatif')+'  '+percent(r);
    c.fillText(output,w/2,17);
    const span=w/3;
    values.forEach((v,i)=>{
      const x=(i+.5)*span, width=span*.77;
      c.fillStyle=Math.abs(v-r)<1e-9?'#ffd275':'#73e7cf';
      c.font='600 13px system-ui'; c.fillText(factors[i],x,42);
      c.fillText(percent(v),x,78);
      c.fillStyle='#34485b'; c.fillRect(x-width/2,56,width,6);
      c.fillStyle=Math.abs(v-r)<1e-9?'#ffd275':'#73e7cf';
      c.fillRect(x-width/2,56,width*v,6);
    });
    c.restore();
    const limit=T('Limiting factor','Faktor pembatas')+' · '+limitingFactor();
    const gas=T('O₂ bubbles','Gelembung O₂');
    cv.readout(0,0,1500,48);
    c.font='600 14px system-ui'; c.fillStyle='#ffda85'; c.textAlign='left';
    c.fillText(limit,4,16);
    c.fillStyle='#c4f7ff'; c.fillText(gas+' · '+emissions(r),4,40);
    const alt=[output,limit,...values.map((v,i)=>factors[i]+' '+percent(v)),gas+' '+emissions(r)].join('. ');
    if(cv.canvas.getAttribute('aria-label')!==alt) cv.canvas.setAttribute('aria-label',alt);
  }

  // controls (exact English labels/keys preserve deep links)
  const lightS = slider({
    label: { en: 'Light intensity', id: 'Intensitas cahaya' },
    min: 0, max: 1, step: 0.01, value: params.light,
    format: (v) => `${num(v * 100, 0)}%`,
    onInput: (v) => { params.light = v; draw(); },
  });
  const co2S = slider({
    label: { en: 'CO₂ concentration (% of air)', id: 'Konsentrasi CO₂ (% udara)' },
    key: 'co2-concentration',
    min: 0, max: 0.1, step: 0.001, value: params.co2,
    format: (v) => `${num(v, 3)}% (${num(Math.round(v * 10000), 0)} ppm)`,
    onInput: (v) => { params.co2 = v; draw(); },
  });
  const tS = slider({
    label: { en: 'Temperature (°C)', id: 'Suhu (°C)' },
    min: 0, max: 60, step: 1, value: params.temp,
    format: (v) => `${num(v, 0)} °C`,
    onInput: (v) => { params.temp = v; draw(); },
  });

  const pauseB = button({
    label: paused ? { en: 'Play', id: 'Lanjut' } : { en: 'Pause', id: 'Jeda' },
    onClick: () => {
      paused = !paused;
      if(paused) animator.stop(); else animator.start();
      pauseB.label = paused ? { en: 'Play', id: 'Lanjut' } : { en: 'Pause', id: 'Jeda' };
    },
  });

  const presetBtns = [
    [{ en: 'Optimal', id: 'Optimal' }, { light: 0.8, co2: 0.06, temp: 25 }],
    [{ en: 'Dim', id: 'Redup' }, { light: 0.1, co2: 0.04, temp: 25 }],
    [{ en: 'Drought', id: 'Kekeringan' }, { light: 0.9, co2: 0.005, temp: 35 }],
    [{ en: 'Heatwave', id: 'Gelombang panas' }, { light: 0.8, co2: 0.04, temp: 50 }],
  ].map(([name, p]) => button({
    label: name,
    onClick: () => {
      Object.assign(params, p);
      lightS.value = p.light;
      co2S.value = p.co2;
      tS.value = p.temp;
      draw();
    },
  }));
  ctrlPanel.append(lightS.el, co2S.el, tS.el, row(...presetBtns, pauseB));

  const key = document.createElement('p');
  key.textContent = T(
    'Each bar shows the rate allowed by one factor. The lowest bar sets the rate. The bubbles illustrate oxygen release. Real bubbles vary in size.',
    'Tiap batang menunjukkan laju yang dimungkinkan oleh satu faktor. Batang terendah menentukan laju. Gelembung menggambarkan pelepasan oksigen. Ukuran gelembung asli beragam.'
  );
  ctrlPanel.append(key);

  // Lab — find limiting factors and the temperature optimum.
  const lab = labPanel({
    title: {
      en: 'Photosynthesis lab — find the limiting factor',
      id: 'Lab fotosintesis — temukan faktor pembatas',
    },
    filename: 'photosynthesis-lab.csv',
    columns: [
      { key: 'light', label: { en: 'Light', id: 'Cahaya' },        format: (v) => num(v, 2) },
      { key: 'co2',   label: { en: 'CO₂ (%)', id: 'CO₂ (%)' },     format: (v) => num(v, 3) },
      { key: 'T',     label: { en: 'T (°C)', id: 'T (°C)' },       format: (v) => num(v, 0) },
      { key: 'rate',  label: { en: 'Rel. rate', id: 'Laju rel.' }, format: (v) => num(v, 3) },
      { key: 'limit', label: { en: 'Limiting', id: 'Pembatas' } },
    ],
    procedure: [
      {
        en: 'Hold CO₂ = 0.04% (ordinary air) and T = 25 °C. Sweep Light across 0.1, 0.3, 0.5, 0.7, and 1.0, recording each point.',
        id: 'Tahan CO₂ = 0,04% (udara biasa) dan T = 25 °C. Ubah Cahaya ke 0,1; 0,3; 0,5; 0,7; dan 1,0 lalu catat tiap titik.',
      },
      {
        en: 'Compare the three bars. At what light level does CO₂ begin to limit the rate?',
        id: 'Bandingkan ketiga batang. Pada intensitas cahaya berapa CO₂ mulai membatasi laju?',
      },
      {
        en: 'Hold Light = 1.0 (100%) and T = 25 °C. Sweep CO₂ across 0.005, 0.01, 0.02, 0.05, and 0.1% and record.',
        id: 'Tahan Cahaya = 1,0 (100%) dan T = 25 °C. Ubah CO₂ ke 0,005; 0,01; 0,02; 0,05; dan 0,1% lalu catat.',
      },
      {
        en: 'Hold Light = 1.0 and CO₂ = 0.05%. Sweep T across 5, 15, 25, 35, and 45 °C to locate the enzyme optimum (~25 °C).',
        id: 'Tahan Cahaya = 1,0 dan CO₂ = 0,05%. Ubah T ke 5; 15; 25; 35; dan 45 °C untuk menemukan suhu optimum enzim (~25 °C).',
      },
    ],
    predict: {
      en: 'A greenhouse can boost plant growth by raising CO₂ AND adding light. Why isn\'t heating the greenhouse past 35 °C just as helpful?',
      id: 'Rumah kaca bisa mempercepat pertumbuhan tanaman dengan menaikkan CO₂ DAN menambah cahaya. Mengapa memanaskan rumah kaca melewati 35 °C tidak sama bermanfaatnya?',
    },
    conclude: {
      en: 'Using your table, explain why raising light from 60% to 100% in ordinary air (0.04% CO₂) leaves the rate stuck at 70%.',
      id: 'Berdasarkan tabelmu, jelaskan mengapa menaikkan cahaya dari 60% ke 100% di udara biasa (0,04% CO₂) membuat laju tertahan di 70%.',
    },
    source: () => ({
      light: params.light,
      co2: params.co2,
      T: params.temp,
      rate: rate(),
      limit: limitingFactor(),
    }),
  });
  ctrlPanel.appendChild(lab.el);

  const animator = loop(dt => { time+=dt; draw(); });
  const observer = new ResizeObserver(draw);
  observer.observe(canvasWrap); draw();
  if (!paused) animator.start();
  return () => { animator.stop(); observer.disconnect(); cv.destroy(); };
}
