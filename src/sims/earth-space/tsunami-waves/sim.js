import { createCanvas, loop } from '../../../lib/canvas.js';
import { select, slider, button, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';

const G = 9.81;
const DOMAIN_KM = 300; // 0 km (deep trench) to 300 km (coastline)
const COAST_D = 5;     // 5 m near-shore depth

export function mount(rootEl) {
  const T = (en, id) => (getLocale() === 'id' ? id : en);

  const canvasWrap = document.createElement('div');
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(canvasWrap, ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: w=>w/Math.min(550,Math.max(465,w*0.65)) });
  cv.canvas.setAttribute('role', 'img');

  let deepDepth = 4000;   // m (2000–6000)
  let initHeight = 1.0;   // m deep-ocean height H0 (0.3–2.5)
  let periodMin = 15;     // minutes (10–30)
  let slopeKind = 'medium'; // 'gentle' | 'medium' | 'steep'
  let probeKm = 180;      // draggable depth sensor position (0..295 km)

  let elapsedMin = 0;     // simulated travel minutes since earthquake
  let paused = false;
  let quakeFlash = 0;     // brief seismic pulse highlight at trench

  // Bathymetry: smooth realistic trench -> abyssal plain -> continental slope -> shallow shelf
  function depthAt(xKm) {
    const x = Math.max(0, Math.min(DOMAIN_KM, xKm));
    const shelfKnee = slopeKind === 'gentle' ? 140 : slopeKind === 'steep' ? 235 : 195;
    const slopeW = slopeKind === 'gentle' ? 42 : slopeKind === 'steep' ? 16 : 26;
    const s = 0.5 * (1 - Math.tanh((x - shelfKnee) / slopeW));
    // Shelf tapers smoothly from ~180 m down to 5 m at the coast
    const shelfFrac = Math.max(0, (DOMAIN_KM - x) / Math.max(1, DOMAIN_KM - shelfKnee + 30));
    const shelfD = COAST_D + 165 * Math.min(1, shelfFrac) ** 1.35;
    return Math.max(COAST_D, shelfD + (deepDepth - shelfD) * s);
  }

  function localWave(xKm) {
    const d = depthAt(xKm);
    const vMs = Math.sqrt(G * d);
    const vKmh = vMs * 3.6;
    const Tsec = periodMin * 60;
    const lambdaKm = (vMs * Tsec) / 1000;
    // Green's Law shoaling: H = H0 * (d0 / d)^(1/4)
    const H = initHeight * (deepDepth / d) ** 0.25;
    return { d, vMs, vKmh, lambdaKm, H };
  }

  // Compute total travel time from x = 0 to x = xTarget (in minutes) by integrating dx / v(x)
  function travelTimeMin(xTargetKm) {
    const steps = 120;
    const dxM = (xTargetKm * 1000) / steps;
    let sec = 0;
    for (let i = 0; i < steps; i++) {
      const xm = ((i + 0.5) * xTargetKm) / steps;
      sec += dxM / Math.sqrt(G * depthAt(xm));
    }
    return sec / 60;
  }

  // Wave surface elevation eta(x) for a realistic leading-trough + shoaling crest train
  function surfaceEta(xKm,tauMin=travelTimeMin(xKm)) {
    const w = localWave(xKm);
    // Use travel-time phase tau(x) - t so wavelength naturally compresses as v(x) drops!
    const dtMin = elapsedMin - tauMin; // > 0 means wave has passed xKm
    // Wave train: leading small drawdown trough (sea recedes), then main tall crest + trailing crest
    const u = (dtMin - periodMin * 0.45) / (periodMin * 0.85);
    const env = Math.exp(-(u * u));
    const phase = (2 * Math.PI * dtMin) / periodMin;
    // -sin(phase) gives a leading trough (receding water) followed by a tall surge!
    const shape = dtMin<=0 ? 0 : -Math.sin(phase) * env;
    return shape * (w.H * 0.5);
  }

  const depthSlider = slider({
    label: { en: 'Deep ocean depth (m)', id: 'Kedalaman laut dalam (m)' },
    key: 'depth',
    min: 2000, max: 6000, step: 250, value: deepDepth,
    format: (v) => `${Math.round(v)} m`,
    onInput: (v) => { deepDepth = v; draw(); },
  });

  const heightSlider = slider({
    label: { en: 'Deep-ocean wave height H₀ (m)', id: 'Tinggi gelombang laut dalam H₀ (m)' },
    key: 'height',
    min: 0.3, max: 2.5, step: 0.1, value: initHeight,
    format: (v) => `${v.toFixed(1)} m`,
    onInput: (v) => { initHeight = v; draw(); },
  });

  const periodSlider = slider({
    label: { en: 'Wave period T (min)', id: 'Periode gelombang T (menit)' },
    key: 'period',
    min: 10, max: 30, step: 1, value: periodMin,
    format: (v) => `${Math.round(v)} ${T('min', 'mnt')}`,
    onInput: (v) => { periodMin = v; draw(); },
  });

  const slopeSel = select({
    label: { en: 'Continental shelf slope', id: 'Kemiringan lereng benua' },
    key: 'slope',
    value: slopeKind,
    options: [
      { value: 'gentle', label: { en: 'Gentle wide shelf', id: 'Landai (paparan luas)' } },
      { value: 'medium', label: { en: 'Medium (Sunda margin)', id: 'Sedang (tepi Sunda)' } },
      { value: 'steep',  label: { en: 'Steep trench wall', id: 'Curam (dinding palung)' } },
    ],
    onChange: (val) => { slopeKind = val; draw(); },
  });

  const probeSlider = slider({
    label: { en: 'Sensor buoy position (km)', id: 'Posisi pelampung sensor (km)' },
    key: 'probe',
    min: 10, max: 295, step: 5, value: probeKm,
    format: (v) => `${Math.round(v)} km`,
    onInput: (v) => { probeKm = v; draw(); },
  });

  function triggerQuake() {
    elapsedMin = 0;
    quakeFlash = 1.0;
    if (paused) {
      paused = false;
      pauseBtn.label = { en: 'Pause', id: 'Jeda' };
      runner.start();
    }
    draw();
  }

  const quakeBtn = button({
    label: { en: 'Trigger earthquake', id: 'Picu gempa laut' },
    primary: true,
    onClick: triggerQuake,
  });

  const pauseBtn = button({
    label: { en: 'Pause', id: 'Jeda' },
    onClick: () => {
      paused = !paused;
      pauseBtn.label = paused ? { en: 'Resume', id: 'Lanjutkan' } : { en: 'Pause', id: 'Jeda' };
      if (paused) runner.stop(); else runner.start();
      draw();
    },
  });

  const lab = labPanel({
    title: { en: 'Tsunami Shoaling Lab', id: 'Lab Pendangkalan Tsunami' },
    filename: 'tsunami-waves-data.csv',
    predict: {
      en: 'As a tsunami moves from 4000 m deep ocean to 10 m shallow water near shore, predict what happens to (a) its speed, (b) its wavelength, and (c) its height.',
      id: 'Saat tsunami bergerak dari laut dalam 4000 m ke perairan dangkal 10 m dekat pantai, prediksikan perubahan pada (a) lajunya, (b) panjang gelombangnya, dan (c) tingginya.',
    },
    procedure: [
      { en: 'Drag the yellow sensor buoy (or use the position slider) to 30 km (deep trench) and click Record.', id: 'Seret pelampung sensor kuning (atau geser posisi sensor) ke 30 km (palung dalam) lalu klik Catat.' },
      { en: 'Move the buoy step by step toward shore — try 150 km, 200 km, 240 km, and 290 km — recording at each position.', id: 'Geser pelampung bertahap menuju pantai — coba 150 km, 200 km, 240 km, dan 290 km — lalu catat di tiap titik.' },
      { en: 'Inspect the graph of Wave height vs Depth, then switch the y-axis to Speed (km/h) to compare both trends.', id: 'Amati grafik Tinggi gelombang terhadap Kedalaman, lalu ubah sumbu-y ke Laju (km/jam) untuk membandingkan kedua polanya.' },
      { en: 'Press Trigger earthquake and watch the wave slow down and rise near the coast — notice how the sea recedes first before the big crest hits.', id: 'Tekan Picu gempa laut dan amati gelombang melambat serta menjulang dekat pantai — perhatikan air laut yang surut dulu sebelum puncak besar tiba.' },
    ],
    columns: [
      { key: 'xKm', label: { en: 'Distance (km)', id: 'Jarak (km)' }, format: (v) => String(Math.round(v)) },
      { key: 'depthM', label: { en: 'Depth d (m)', id: 'Kedalaman d (m)' }, format: (v) => v.toFixed(0) },
      { key: 'speedKmh', label: { en: 'Speed (km/h)', id: 'Laju (km/jam)' }, format: (v) => v.toFixed(0) },
      { key: 'lambdaKm', label: { en: 'Wavelength λ (km)', id: 'Panjang λ (km)' }, format: (v) => v.toFixed(1) },
      { key: 'heightM', label: { en: 'Height H (m)', id: 'Tinggi H (m)' }, format: (v) => v.toFixed(2) },
    ],
    graph: { x: 'depthM', y: 'heightM' },
    conclude: {
      en: 'Why can ships in the open ocean barely feel a passing tsunami, while the exact same wave becomes devastating at the coastline?',
      id: 'Mengapa kapal di tengah laut dalam nyaris tidak merasakan tsunami yang melintas, padahal gelombang yang sama menjadi sangat dahsyat saat mencapai pantai?',
    },
    source: () => {
      const w = localWave(probeKm);
      return {
        xKm: Math.round(probeKm),
        depthM: Number(w.d.toFixed(1)),
        speedKmh: Number(w.vKmh.toFixed(1)),
        lambdaKm: Number(w.lambdaKm.toFixed(1)),
        heightM: Number(w.H.toFixed(2)),
      };
    },
  });

  ctrlPanel.append(
    depthSlider.el,
    heightSlider.el,
    periodSlider.el,
    slopeSel.el,
    probeSlider.el,
    row(quakeBtn, pauseBtn),
    lab.el,
  );

  // Coordinate helpers for canvas
  const padL=44, padR=53, padT=86, padB=91;
  const xToPx=(km,w)=>padL+km/DOMAIN_KM*(w-padL-padR);
  const pxToX=(x,w)=>(x-padL)*DOMAIN_KM/(w-padL-padR);
  // Separate the exaggerated surface from the compressed bottom even at 5 m.
  const depthToPy=(d,h)=>padT+46+(d===0?0:39+Math.sqrt(d/6000)*(h-padB-padT-85));
  const surfaceY=km=>padT+46-5*surfaceEta(km);

  const note=document.createElement('p');
  note.textContent=T('Drag the yellow buoy. Surface waves are enlarged. Depth markings are non-linear. Compare deep water (H₀) with the buoy (H) on the same bar scale. The bars rescale when H₀ changes. This example begins with a trough. The model stops offshore. Its travel time is not an evacuation countdown.',
    'Seret pelampung kuning. Gelombang diperbesar. Jarak antartanda kedalaman tidak linier. Bandingkan tinggi di laut dalam (H₀) dan di pelampung (H). Skala kedua batang berubah bersama saat H₀ diubah. Contoh ini diawali lembah gelombang. Model berhenti di lepas pantai. Jangan gunakan waktu tempuhnya untuk menentukan kapan kamu harus mengungsi.');
  ctrlPanel.insertBefore(note,lab.el);
  const drag = dragHandle(cv.canvas, {
    sideways: true,
    hitTest(x, y) {
      const px = xToPx(probeKm, cv.width || 560);
      return Math.abs(x - px) <= 22 && y >= padT - 10 && y <= (cv.height || 420) - padB ? 'buoy' : null;
    },
    onDrag(_, x) {
      const next = Math.max(10, Math.min(295, Math.round(pxToX(x, cv.width || 560) / 5) * 5));
      if (next !== probeKm) {
        probeKm = next;
        probeSlider.value = next;
        draw();
      }
    },
    handles: () => [{
      id: 'buoy',
      x: xToPx(probeKm, cv.width || 560),
      y: surfaceY(probeKm),
      label: T(
        `Sensor buoy at ${probeKm} km. Use Left/Right arrows to move between deep ocean and shore.`,
        `Pelampung sensor di ${probeKm} km. Gunakan panah Kiri/Kanan untuk menggeser antara laut dalam dan pantai.`
      ),
    }],
    keyStep: 12,
  });

  let profile, signature;
  function draw(){
    const {ctx:c,width:w,height:h}=cv;
    const sea=padT+46, bottom=h-padB, coast=xToPx(DOMAIN_KM,w);
    const key=[deepDepth,slopeKind,w,h].join('/');
    // Travel time depends on bathymetry alone. Retain the sampled path during playback.
    if(key!==signature){
      const n=Math.max(500,Math.ceil(coast-padL));
      profile=Array.from({length:n+1},(_,i)=>{
        const km=i/n*DOMAIN_KM;
        return {km,x:xToPx(km,w),y:depthToPy(depthAt(km),h),tau:travelTimeMin(km)};
      });
      signature=key;
    }
    function text(s,x,y,size=12,col='#eef8ff',align='center'){
      c.fillStyle=col;c.font='600 '+size+'px system-ui';c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y);
    }
    function gradient(y1,y2,colours){
      const g=c.createLinearGradient(0,y1,0,y2);
      colours.forEach((v,i)=>g.addColorStop(i/(colours.length-1),v));return g;
    }
    function line(points,stroke,width=1,fill=null){
      c.beginPath();for(const [x,y] of points)c.lineTo(x,y);
      if(fill){c.closePath();c.fillStyle=fill;c.fill();}
      if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}
    }
    function circle(x,y,r,col){
      c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();
    }
    c.fillStyle='#0b1e30';c.fillRect(0,0,w,h);
    c.fillStyle=gradient(40,sea,['#1b455e','#54869c','#ffd599']);c.fillRect(padL,40,w-padL,sea+4);
    circle(coast-50,sea-24,12,'#ffecb6');
    for(let i=0;i<2;i++){
      const ridge=[[coast-115,sea]];
      for(let u=-115;u<=padR;u+=3)ridge.push([coast+u,sea-(u+115)/170*(22+8*Math.sin(u/14+i)+6*i)]);
      ridge.push([w,sea]);line(ridge,null,1,i?'#345e63':'#728d8a');
    }
    const shore=profile.at(-1);
    line([[coast,sea],[coast+18,sea-7],[coast,shore.y]],null,1,'#249aaf');
    const surface=profile.map(p=>[p.x,sea-5*surfaceEta(p.km,p.tau)]);
    const bed=profile.map(p=>[p.x,p.y]);
    c.save();line([...surface,...bed.slice().reverse()],null,1,gradient(sea-10,bottom,['#27c7c1','#057b9c','#0e4b77','#082b4d']));
    c.clip();
    for(let j=0;j<9;j++){
      const u=padL+j*(coast-padL)/8;
      line([[u,sea-6],[u+8,sea-6],[u+60,sea+145]],null,1,'#acf8f612');
    }
    c.setLineDash([4,5]);line([[padL,sea],[coast,sea]],'#d6f5ff99');c.setLineDash([]);
    c.restore();
    // Sediment bands follow the measured depth profile.
    c.save();
    line([...bed,[coast+10,sea-4],[w,sea-23],[w,bottom],[padL,bottom]],null,1,gradient(sea,bottom,['#dba961','#8f5845','#432f39']));
    c.clip();
    for(let i=1;i<18;i++){
      const off=i*14;
      line(profile.map(p=>[p.x,p.y+off+3*Math.sin(p.x/35+i)]).concat([[w,sea+off-30]]),i%2?'#442c373d':'#ffd58d42',i%3?4:9);
    }
    c.restore();
    line(bed,'#e9d39f',2);line(surface,'#d6fffa',2.3);
    line([[coast+10,sea-4],[w,sea-23]],'#538352',5);
    // Coastal buildings are symbols. No flooding or run-up model.
    for(const dx of [18,36]){
      const u=coast+dx, v=sea-5-(dx-10)*0.44;
      c.fillStyle='#ffebc2';c.fillRect(u-6,v-10,12,10);
      line([[u-8,v-10],[u,v-16],[u+8,v-10]],null,1,'#bb543e');
      c.fillStyle='#36465c';c.fillRect(u-2,v-6,4,6);
    }
    text(T('Coast','Pantai'),w-6,sea-49,12,'#fff','right');
    const faultY=bed[0][1];
    line([[padL,faultY],[padL+12,Math.min(bottom,faultY+18)],[padL+8,Math.min(bottom,faultY+23)]],'#ff9387',3);
    circle(padL,faultY,5,'#ff756c');
    if(quakeFlash>0){
      c.beginPath();c.arc(padL,faultY,5+30*(1-quakeFlash),0,2*Math.PI);
      c.strokeStyle='rgba(255,196,152,'+quakeFlash+')';c.stroke();
    }
    text(T('Source','Sumber'),padL+10,faultY-16,12,'#fff','left');
    for(const d of [0,500,2000,4000,6000]){
      const y=depthToPy(d,h);
      text(d===0?'0 m':String(d),padL-6,y,12,'#d6e7f5','right');
      line([[padL-4,y],[padL,y]],'#e4edfa');
    }
    for(let km=0;km<=300;km+=w<520?100:50){
      const x=xToPx(km,w);
      line([[x,bottom],[x,bottom+6]],'#cedaec');text(String(km),x,bottom+17);
    }
    text(T('Distance (km)','Jarak (km)'),(padL+coast)/2,bottom+37,12,'#bce6fa');
    const x=xToPx(probeKm,w),y=surfaceY(probeKm),r=localWave(probeKm);
    c.setLineDash([4,4]);line([[x,y],[x,depthToPy(r.d,h)]],'#ffe98c',2);c.setLineDash([]);
    line([[x,y-4],[x,y-20]],'#102c40',3);
    circle(x,y-20,3,'#ffdc53');
    line([[x-10,y-4],[x+10,y-4],[x+6,y+4],[x-6,y+4]],'#233949',1.5,'#ffd24d');
    line([[x-7,y],[x+7,y]],'#fff9b8',2);
    const tx=Math.min(coast-75,Math.max(padL+85,x));
    c.fillStyle='#0a2032ee';c.beginPath();c.roundRect(tx-84,49,168,26,8);c.fill();
    text('d '+num(r.d,0)+' m   ·   H '+num(r.H,2)+' m',tx,62,13,'#ffe994');
    // Compare ideal heights on a common vertical scale, independent of the
    // transient trough at the buoy. This inset represents no extra wave.
    const length=Math.min(145,w/2-98);
    for(const [i,name,value,col] of [[0,'H₀',initHeight,'#bbecff'],[1,'H',r.H,'#ffe48c']]){
      const cy=h-21, left=w*(0.25+i*0.5)-(length+84)/2;
      text(name,left,cy,13,col,'left');
      c.fillStyle='#26455a';c.fillRect(left+23,cy-5,length,10);
      c.fillStyle=col;c.fillRect(left+23,cy-5,length*value/(6*initHeight),10);
      text(num(value,2)+' m',left+length+30,cy,12,col,'left');
    }
    const min=T('min','mnt');
    text(T('Elapsed','Berlalu')+' '+num(elapsedMin,1)+' '+min,12,20,13,'#f2f8ff','left');
    text(T('Model trip','Waktu model')+' '+num(profile.at(-1).tau,0)+' '+min,w-12,20,13,'#fff0bf','right');
    const info=T('At buoy','Di pelampung')+' ('+probeKm+' km) · '+num(r.vKmh,0)+T(' km/h',' km/jam')+' ('+num(r.vMs,1)+' m/s)';
    const wave='λ = '+num(r.lambdaKm,1)+' km   ·   H = '+num(r.H,2)+' m   ·   T = '+periodMin+' '+min;
    cv.readout(0,0,900,64);
    text(info,6,15,14,'#ffe994','left');text(wave,6,39,14,'#91e9ff','left');
    cv.canvas.setAttribute('aria-label',T('Tsunami cross-section. Depth ','Penampang tsunami. Kedalaman ')+num(r.d,0)+' m. '+info+'. '+wave);
  }

  const runner = loop((dt) => {
    const total = travelTimeMin(DOMAIN_KM) + periodMin * 1.4;
    elapsedMin += dt * 4.5; // 4.5 simulated minutes per real second
    if (elapsedMin > total) elapsedMin = 0;
    if (quakeFlash > 0) quakeFlash = Math.max(0, quakeFlash - dt * 1.4);
    draw();
  });

  if (runner.reduceMotion) {
    paused = true;
    elapsedMin = travelTimeMin(220); // informative mid-shoaling snapshot
    pauseBtn.label = { en: 'Play', id: 'Mulai' };
    draw();
  } else {
    elapsedMin = travelTimeMin(140);
    runner.start();
  }

  let redraw;
  const ro = new ResizeObserver(() => {
    cancelAnimationFrame(redraw);
    redraw=requestAnimationFrame(draw);
  });
  ro.observe(canvasWrap);

  return {
    destroy() {
      runner.stop();
      ro.disconnect();
      cancelAnimationFrame(redraw);
      drag.destroy();
      cv.destroy();
    },
  };
}
