import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button, row, toggle } from '../../../lib/controls.js';
import { flight, tickStep } from './model.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';

const FONT = 'system-ui, -apple-system, Roboto, sans-serif';

export function mount(rootEl) {
  const T = (en, id) => (getLocale() === 'id' ? id : en);
  const fmt = (v, d = 1) => num(Number(v.toFixed(d)) || 0, d).replace('-', '−');

  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: w=>w/Math.min(535,Math.max(350,w*0.58)) });
  cv.canvas.setAttribute('role', 'img');

  let scale=1, originX=42, originY=0;
  const params={angle:45,speed:35,gravity:9.8,drag:0,showVectors:true};
  let proj=null,lastShots=[],paused=false,dirty=true,lastSize=-1;

  // Retain completed shots as grey reference arcs. A new setting must never
  // label a previous shot in the worksheet.
  function clearShot() {
    if(proj && !proj.flying)lastShots=[...lastShots.slice(-3),proj];
    proj=null;dirty=true;updateAria();
  }

  function launch() {
    clearShot();
    const path=flight(params);
    proj={path,...path.at(0),flying:true,tFlight:0,peak:0,range:0,trail:[]};
    paused=false;pauseB.label={en:'Pause',id:'Jeda'};
    step(0);updateAria();
  }

  function reset(){
    proj=null;lastShots=[];dirty=true;updateAria();
  }

  function step(dt){
    if(paused||!proj?.flying)return;
    const p=proj.path;
    proj.tFlight=Math.min(p.end,proj.tFlight+dt);
    Object.assign(proj,p.at(proj.tFlight));
    proj.peak=proj.tFlight>=p.apex?p.peak:proj.y;
    proj.trail=Array.from({length:101},(_,i)=>p.at(proj.tFlight*i/100));
    if(proj.tFlight>=p.end){
      proj.flying=false;proj.y=0;proj.range=p.range;updateAria();
    }
    dirty=true;
  }

  function recomputeScale(){
    originY=cv.height-54;
    const paths=[...lastShots.map(s=>s.path),proj?.path??flight(params)];
    scale=Math.min((cv.width-originX-51)/Math.max(10,...paths.map(p=>p.range)),
      (originY-72)/Math.max(5,...paths.map(p=>p.peak)));
  }

  const w2sX = (x) => originX + x * scale;
  const w2sY = (y) => originY - y * scale;

  function updateAria() {
    const status = proj
      ? T(
        `Range ${fmt(proj.range || proj.x, 1)} m, peak ${fmt(proj.peak, 1)} m, flight time ${fmt(proj.tFlight, 2)} s.`,
        `Jangkauan ${fmt(proj.range || proj.x, 1)} m, tinggi puncak ${fmt(proj.peak, 1)} m, waktu terbang ${fmt(proj.tFlight, 2)} s.`
      )
      : T('Ready to launch.', 'Siap diluncurkan.');
    cv.canvas.setAttribute('aria-label', T(
      `Projectile launcher set to ${fmt(params.angle, 0)} degrees and ${fmt(params.speed, 0)} m/s. ${status}`,
      `Peluncur proyektil pada sudut ${fmt(params.angle, 0)} derajat dan kelajuan ${fmt(params.speed, 0)} m/s. ${status}`
    ));
  }

  function draw() {
    recomputeScale();
    const ctx = cv.ctx;
    ctx.clearRect(0, 0, cv.width, cv.height);

    const w=cv.width,h=cv.height;
    const sky=ctx.createLinearGradient(0,0,0,originY);
    sky.addColorStop(0,'#112746');sky.addColorStop(0.62,'#286182');sky.addColorStop(1,'#95ced3');
    ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
    // Fixed distant terrain. Only the graduated foreground is a ruler.
    for(let j=0;j<3;j++){
      ctx.fillStyle=['#74a4ac','#447983','#285861'][j];
      ctx.beginPath();ctx.moveTo(0,originY);
      for(let x=0;x<=w+4;x+=4){
        const u=x/w;
        const y=originY-(h*0.055)*(3-j)*(0.83+0.29*Math.sin(11*u+j*4)+0.14*Math.cos(18*u+j)+0.06*Math.sin(x*0.13));
        ctx.lineTo(x,y);
      }
      ctx.lineTo(w,originY);ctx.fill();
    }
    ctx.fillStyle='#0c2033';ctx.fillRect(0,originY,w,52);
    ctx.fillStyle='#86c8ab';ctx.fillRect(0,originY,w,3);
    const tick=tickStep(56/scale);
    ctx.lineWidth=1;ctx.textAlign='center';
    for(let i=0;w2sX(i*tick)<=w-23;i++){
      const x=w2sX(i*tick);
      ctx.strokeStyle='#cceaff40';ctx.beginPath();ctx.moveTo(x,53);ctx.lineTo(x,originY+10);ctx.stroke();
      ctx.fillStyle='#ebf7ff';ctx.font='600 12px '+FONT;
      ctx.fillText(fmt(i*tick,tick<1?1:0),x,originY+26);
    }
    ctx.textAlign='left';ctx.fillText('m',10,originY+26);
    for(let i=1;w2sY(i*tick)>48;i++){
      const y=w2sY(i*tick);
      ctx.strokeStyle='#e5faff40';ctx.beginPath();ctx.moveTo(originX,y);ctx.lineTo(w-15,y);ctx.stroke();
      ctx.textAlign='right';ctx.fillStyle='#102842';ctx.fillRect(0,y-12,37,19);
      ctx.fillStyle='#fff';ctx.fillText(fmt(i*tick,tick<1?1:0),34,y+2);
    }
    ctx.textAlign='left';
    ctx.font='600 13px '+FONT;ctx.fillStyle='#e0f6ff';
    ctx.fillText(T('Height','Tinggi')+' (m)',12,24);
    ctx.textAlign='right';ctx.fillStyle='#ffdc84';
    ctx.fillText(params.angle+'°   ·   '+fmt(params.speed,0)+' m/s',w-14,24);
    ctx.textAlign='left';
    ctx.setLineDash([5,5]);ctx.strokeStyle='#d7e4ee99';ctx.lineWidth=2;
    for(const shot of lastShots)drawTrail(ctx,shot.trail);
    ctx.setLineDash([]);
    // Draw an adjustable launch rail and hinge at the coordinate origin.
    const a=params.angle*Math.PI/180;
    if(!proj){
      ctx.save();ctx.translate(originX,originY);
      ctx.fillStyle='#0b203784';ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,70,-Math.PI/2,0);ctx.fill();
      ctx.strokeStyle='#dcf3ff';ctx.lineWidth=1;
      for(let deg=0;deg<=90;deg+=5){
        const u=deg*Math.PI/180;
        const mark=deg%15?65:60;
        ctx.beginPath();ctx.moveTo(Math.cos(u)*mark,-Math.sin(u)*mark);
        ctx.lineTo(Math.cos(u)*70,-Math.sin(u)*70);ctx.stroke();
      }
      ctx.beginPath();ctx.arc(0,0,56,-a,0);ctx.strokeStyle='#ffde78';ctx.lineWidth=2;ctx.stroke();
      ctx.rotate(-a);ctx.setLineDash([4,5]);ctx.beginPath();ctx.moveTo(50,0);ctx.lineTo(105,0);ctx.stroke();
      ctx.restore();
    }
    ctx.save();ctx.translate(originX,originY);ctx.rotate(-a);
    const metal=ctx.createLinearGradient(0,-6,0,6);
    metal.addColorStop(0,'#c4edff');metal.addColorStop(.4,'#639ab6');metal.addColorStop(1,'#233b55');
    ctx.fillStyle=metal;ctx.fillRect(-8,-6,48,12);
    ctx.strokeStyle='#0b243b';ctx.strokeRect(-8,-6,48,12);
    for(const x of [8,27,32]){ctx.fillStyle='#203e58';ctx.fillRect(x,-7,3,14);}
    for(const [x,r,col] of [[0,10,'#142639'],[0,5,'#d1e6fa'],[40,8,'#ffcc58']]){
      ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,0,r,0,2*Math.PI);ctx.fill();ctx.stroke();
    }
    ctx.restore();
    if(proj){
      ctx.strokeStyle='#10354b';ctx.lineWidth=5;drawTrail(ctx,proj.trail);
      ctx.strokeStyle='#ffe291';ctx.lineWidth=2.6;drawTrail(ctx,proj.trail);
      const x=w2sX(proj.x),y=w2sY(proj.y);
      if(params.showVectors && proj.flying){
        // Fix one velocity scale for the whole shot so constant vx looks constant.
        const factor=Math.min(1.8,48/params.speed);
        if(proj.vx*factor>1)drawArrow(ctx,x,y,x+proj.vx*factor,y,'#fc5265');
        if(Math.abs(proj.vy)*factor>1)drawArrow(ctx,x,y,x,y-proj.vy*factor,'#31efac');
      }
      const ball=ctx.createRadialGradient(x-2,y-3,1,x,y,7);
      ball.addColorStop(0,'#fff');ball.addColorStop(.35,'#ffd476');ball.addColorStop(1,'#d85d1b');
      ctx.fillStyle=ball;ctx.beginPath();ctx.arc(x,y,7,0,Math.PI*2);ctx.fill();
      ctx.strokeStyle='#1e2c43';ctx.lineWidth=1.5;ctx.stroke();
    }

    // Readout below picture via cv.readout.
    cv.readout(8, 8, 520, 44);
    ctx.font = `700 13px ui-monospace, Menlo, Consolas, monospace`;
    ctx.fillStyle = '#e2e8f0';
    if (proj) {
      const dist = proj.range || proj.x;
      ctx.fillText(
        `${T('Range', 'Jangkauan')}: ${fmt(dist, 1)} m   ${T('Peak', 'Puncak')}: ${fmt(proj.peak, 1)} m   t = ${fmt(proj.tFlight, 2)} s`,
        14, 24
      );
      if (params.showVectors) {
        ctx.fillStyle = '#f87171';
        ctx.fillText(`vx = ${fmt(proj.vx, 1)} m/s`, 14, 42);
        ctx.fillStyle = '#34d399';
        ctx.fillText(`vy = ${fmt(proj.vy, 1)} m/s`, 180, 42);
      }
    } else {
      ctx.fillText(T('Press Launch (or aim by dragging the barrel).', 'Tekan Luncurkan (atau arahkan dengan menyeret laras).'), 14, 24);
    }
  }

  function drawTrail(ctx, trail) {
    if (trail.length < 2) return;
    ctx.beginPath();
    ctx.moveTo(w2sX(trail[0].x), w2sY(trail[0].y));
    for (let i = 1; i < trail.length; i++) ctx.lineTo(w2sX(trail[i].x), w2sY(trail[i].y));
    ctx.stroke();
  }

  function drawArrow(ctx, x1, y1, x2, y2, color) {
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const sz = 6;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - sz * Math.cos(ang - 0.4), y2 - sz * Math.sin(ang - 0.4));
    ctx.lineTo(x2 - sz * Math.cos(ang + 0.4), y2 - sz * Math.sin(ang + 0.4));
    ctx.closePath();
    ctx.fill();
  }

  const angleS = slider({
    label: { en: 'Angle (°)', id: 'Sudut (°)' }, key: 'angle', min: 0, max: 90, step: 1, value: params.angle,
    onInput: (v) => { params.angle = v; clearShot(); },
  });
  const speedS = slider({
    label: { en: 'Speed (m/s)', id: 'Kelajuan (m/s)' }, key: 'speed-m-s', min: 5, max: 60, step: 1, value: params.speed,
    onInput: (v) => { params.speed = v; clearShot(); },
  });
  const gravS = slider({
    label: { en: 'Gravity (m/s²)', id: 'Gravitasi (m/s²)' }, key: 'gravity-m-s2', min: 1, max: 25, step: 0.1, value: params.gravity, format: (v) => v.toFixed(1),
    onInput: (v) => { params.gravity = v; clearShot(); },
  });
  const dragS = slider({
    label: { en: 'Air drag (1/s)', id: 'Hambatan udara (1/s)' }, key: 'air-drag', min: 0, max: 0.5, step: 0.01, value: params.drag, format: (v) => v.toFixed(2),
    onInput: (v) => { params.drag = v; clearShot(); },
  });
  const vecT = toggle({ label: { en: 'Show velocity vectors', id: 'Tampilkan vektor kecepatan' }, key: 'show-velocity-vectors', value: params.showVectors, onChange: (v) => { params.showVectors = v; dirty=true; } });
  const launchB = button({ label: { en: 'Launch', id: 'Luncurkan' }, primary: true, onClick: launch });
  const pauseB = button({
    label: paused ? { en: 'Resume', id: 'Lanjut' } : { en: 'Pause', id: 'Jeda' },
    onClick: () => {
      paused = !paused;
      pauseB.label = paused ? { en: 'Resume', id: 'Lanjut' } : { en: 'Pause', id: 'Jeda' };
    },
  });
  const resetB = button({ label: { en: 'Reset', id: 'Atur ulang' }, onClick: reset });

  ctrlPanel.append(angleS.el, speedS.el, gravS.el, dragS.el, vecT.el, row(launchB, pauseB, resetB));

  const lab = labPanel({
    title: { en: 'Projectile lab: range vs launch angle', id: 'Lab gerak parabola: jangkauan vs sudut' },
    filename: 'projectile-lab.csv',
    predict: {
      en: 'With no air drag, v₀ = 35 m/s and g = 9.8 m/s², which launch angle between 15° and 75° do you expect to give the greatest range? Will any two different angles land at the same distance?',
      id: 'Tanpa hambatan udara, v₀ = 35 m/s, dan g = 9,8 m/s², sudut peluncuran mana antara 15° dan 75° yang kamu perkirakan memberi jangkauan terjauh? Adakah dua sudut berbeda yang mendarat di jarak yang sama?',
    },
    procedure: [
      { en: 'Set Air drag = 0, Speed = 35 m/s, Gravity = 9.8 m/s². Launch at 15°, 30°, 45°, 60° and 75°; after each lands, press Record.', id: 'Atur Hambatan udara = 0, Kelajuan = 35 m/s, Gravitasi = 9,8 m/s². Luncurkan pada 15°, 30°, 45°, 60°, dan 75°; setelah mendarat, tekan Catat.' },
      { en: 'Compare the measured range R with the formula v₀² sin(2θ) / g.', id: 'Bandingkan jangkauan terukur R dengan rumus v₀² sin(2θ) / g.' },
      { en: 'Set Air drag = 0.10 and launch at 30°, 40° and 45°, recording each landing.', id: 'Atur Hambatan udara = 0,10 lalu luncurkan pada 30°, 40°, dan 45°, catat tiap pendaratan.' },
    ],
    columns: [
      { key: 'angle', label: { en: 'Angle (°)', id: 'Sudut (°)' }, format: (v) => v.toFixed(0) },
      { key: 'speed', label: { en: 'v₀ (m/s)', id: 'v₀ (m/s)' }, format: (v) => v.toFixed(1) },
      { key: 'g', label: { en: 'g (m/s²)', id: 'g (m/s²)' }, format: (v) => v.toFixed(1) },
      { key: 'drag', label: { en: 'Drag (1/s)', id: 'Hambatan (1/s)' }, format: (v) => v.toFixed(2) },
      { key: 'range_meas', label: { en: 'R measured (m)', id: 'R terukur (m)' }, format: (v) => (v == null ? '–' : v.toFixed(1)) },
      { key: 'range_th', label: { en: 'v₀²sin(2θ)/g (m)', id: 'v₀²sin(2θ)/g (m)' }, format: (v) => v.toFixed(1) },
      { key: 'tFlight', label: { en: 't (s)', id: 't (s)' }, format: (v) => (v == null ? '–' : v.toFixed(2)) },
      { key: 'peak', label: { en: 'Peak (m)', id: 'Puncak (m)' }, format: (v) => (v == null ? '–' : v.toFixed(1)) },
    ],
    conclude: {
      en: 'Which angle gave the largest range with and without drag, and which pairs of angles gave matching ranges? Support your claim with values from your table.',
      id: 'Sudut mana yang memberi jangkauan terjauh dengan dan tanpa hambatan, serta pasangan sudut mana yang memberi jangkauan sama? Dukung jawabanmu dengan angka dari tabelmu.',
    },
    source: () => {
      const a = (params.angle * Math.PI) / 180;
      const range_th = (params.speed * params.speed * Math.sin(2 * a)) / params.gravity;
      return {
        angle: params.angle,
        speed: params.speed,
        g: params.gravity,
        drag: params.drag,
        range_meas: proj && !proj.flying ? proj.range : null,
        range_th,
        tFlight: proj && !proj.flying ? proj.tFlight : null,
        peak: proj ? proj.peak : null,
      };
    },
  });
  const note=document.createElement('p');
  note.textContent=T('Both axes use the same scale. The grid adjusts to fit the shots. Grey trails show earlier landings. Adjusting the launch settings clears the current measurement.',
    'Kedua sumbu memakai skala yang sama. Kisi menyesuaikan lintasan. Jejak abu-abu menunjukkan peluncuran sebelumnya. Saat kamu mengubah setelan, hasil pengukuran saat ini dihapus.');
  ctrlPanel.append(note,lab.el);

  function aimAt(sx, sy) {
    const dx = sx - originX;
    const dy = originY - sy;
    if (dx <= 0 && dy <= 0) return;
    const ang = (Math.atan2(Math.max(0, dy), Math.max(0.01, dx)) * 180) / Math.PI;
    angleS.apply(Math.round(Math.max(0, Math.min(90, ang))));
  }

  const drag = dragHandle(cv.canvas, {
    cursor: 'crosshair',
    hoverCursor: 'grab',
    hitTest: (sx, sy) => {
      const a = (params.angle * Math.PI) / 180;
      const tipX = originX + Math.cos(a) * 40;
      const tipY = originY - Math.sin(a) * 40;
      if (Math.hypot(sx - tipX, sy - tipY) < 28) return 'aim';
      return null;
    },
    onStart: (_id, sx, sy) => aimAt(sx, sy),
    onDrag: (_id, sx, sy) => aimAt(sx, sy),
    handles: () => {
      const a = (params.angle * Math.PI) / 180;
      return [{
        id: 'aim',
        x: originX + Math.cos(a) * 40,
        y: originY - Math.sin(a) * 40,
        label: T('Launcher aim handle (use arrow keys)', 'Tuas arah peluncur (pakai tombol panah)'),
      }];
    },
    keyStep: 6,
  });

  updateAria();
  const animator = loop((dt) => {
    step(dt);
    if(dirty||cv.resizes!==lastSize){draw();dirty=false;lastSize=cv.resizes;}
  });
  animator.start();
  draw();

  return () => {
    animator.stop();
    drag.destroy();
    cv.destroy();
  };
}
