import { drawing, ink, blue, gold, rose, faint } from '../../../lib/experiment.js';
import { linear, oval } from '../../../lib/apparatus.js';
import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button, select, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';

import { G, P_ATM, gauge, jet } from './model.js';

const LIQUIDS = [
  { id: 'water', label: { en: 'Water', id: 'Air' }, rho: 1000, color: '#2563eb' },
  { id: 'oil', label: { en: 'Kerosene (lamp oil)', id: 'Minyak tanah' }, rho: 800, color: '#ca8a04' },
  { id: 'salt', label: { en: 'Salt water (sea)', id: 'Air garam (laut)' }, rho: 1030, color: '#0e7490' },
];
const BOTTLE_H = 1.0;                 // m
const HOLE_HEIGHTS = [0.75, 0.5, 0.25]; // m above the ground
const SEA_DEPTH = 40;                 // m, diver scene

export function mount(rootEl) {
  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: w => w < 500 ? 1 : 1.7 });
  const T = (en, id) => (getLocale() === 'id' ? id : en);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  const params = { scene: 'bottle', liquid: 'water', level: 1.0 /* m */ };
  // Probe depth below the surface (m) per scene; the probe's horizontal position is a fraction of the container width.
  const state = { probeDepthBottle: 0.5, probeDepthSea: 10, probeFrac: 0.5, t: 0 };

  const liquid = () => LIQUIDS.find((l) => l.id === params.liquid);
  const probeDepth = () => (params.scene === 'bottle' ? Math.min(state.probeDepthBottle, params.level) : state.probeDepthSea);
  const pressure = (h, rho = liquid().rho) => gauge(h, rho);

  function geomBottle() {
    const W = cv.width, H = cv.height;
    const groundY = H - 55;
    const pxPerM = Math.min((groundY - 60) / BOTTLE_H, W * 0.58);
    const bx0 = Math.max(61, W * 0.11), bw = clamp(W * 0.16, 44, 190);
    const bx1 = bx0 + bw;
    const topY = groundY - BOTTLE_H * pxPerM;
    const surfY = groundY - params.level * pxPerM;
    return { W, H, groundY, pxPerM, bx0, bx1, bw, topY, surfY };
  }
  function geomSea() {
    const W = cv.width, H = cv.height;
    const surfY = 68;
    const bedY = H * 0.87;
    const pxPerM = (bedY - surfY) / SEA_DEPTH;
    return { W, H, surfY, bedY, pxPerM, x0: 0, x1: W };
  }
  function probePos() {
    if (params.scene === 'bottle') {
      const g = geomBottle();
      return { x: g.bx0 + g.bw * state.probeFrac, y: g.surfY + probeDepth() * g.pxPerM };
    }
    const g = geomSea();
    return { x: g.x0 + (g.x1 - g.x0) * state.probeFrac, y: g.surfY + probeDepth() * g.pxPerM };
  }

  const readout = document.createElement('div');
  readout.className = 'sim-readout';
  canvasWrap.append(readout);
  cv.canvas.setAttribute('role', 'img');
  function updateReadout() {
    const bottle = params.scene === 'bottle';
    const h = probeDepth();
    const P = pressure(h);
    const lines = [
      tr(liquid().label) + ' · ρ = ' + num(liquid().rho) + ' kg/m³ · h = ' + num(h, 2) + ' m',
      T('Gauge', 'Hidrostatis') + ' = ' + num(P / 1000, 2) + ' kPa',
      T('Absolute', 'Mutlak') + ' = ' + num((P + P_ATM) / 1000, 2) + ' kPa',
    ];
    if (bottle) {
      lines.push(T('Hole · speed · range', 'Lubang · laju · jangkauan'));
      HOLE_HEIGHTS.forEach((y, i) => {
        const j = jet(params.level, y);
        lines.push('ABC'[i] + ' · ' + (j
          ? num(j.speed, 2) + ' m/s · ' + num(j.range, 2) + ' m'
          : T('No jet', 'Tidak memancar')));
      });
    }
    readout.replaceChildren(...lines.map(line => {
      const p = document.createElement('p');
      p.textContent = line;
      return p;
    }));
    cv.canvas.setAttribute('aria-label', bottle
      ? T('Open bottle. Holes A, B and C are 75, 50 and 25 cm above the ground. Arrows show gauge pressure on the probe.', 'Botol terbuka. Lubang A, B dan C berada 75, 50 dan 25 cm di atas tanah. Panah menunjukkan tekanan hidrostatis pada sensor.')
      : T('A diver and a depth scale down to 40 m. Arrows show gauge pressure.', 'Penyelam dan skala kedalaman hingga 40 m. Panah menunjukkan tekanan hidrostatis.'));
  }

  function drawProbe({ dot, arrow }, p) {
    const r = clamp(cv.width * 0.014, 7, 12);
    dot(p.x,p.y,r,gold,ink,2);
    dot(p.x,p.y,r*0.46,'#3d2c16');
    if (probeDepth() === 0) return;
    const len = params.scene === 'bottle' ? 10 : 16;
    for (let k=0;k<8;k++) {
      const a = k*Math.PI/4, dx = Math.cos(a), dy = Math.sin(a);
      const x = p.x+dx*(r+3), y = p.y+dy*(r+3);
      arrow(x+dx*len,y+dy*len,x,y,rose,2);
    }
  }

  function drawBottle({ ctx, dot, box, label, line }) {
    const { W,H,groundY,pxPerM,bx0,bx1,bw,topY,surfY } = geomBottle();
    const fluid = liquid().color, oil = params.liquid === 'oil';
    const edge = oil ? '#ffda87' : '#a1e5ff';
    box(0,groundY,W,H-groundY,'#193044',0);
    box(bx0,topY,bw,groundY-topY,'#24415c55',0);
    box(bx0,surfY,bw,groundY-surfY,linear(ctx,bx0,bw,[fluid,edge,fluid,fluid,'#183349']),0);
    box(bx0,surfY,bw,groundY-surfY,'#06213c50',0);
    line([[bx0,surfY],[bx1,surfY]],edge,3);
    line([[bx0,topY-6],[bx0,groundY],[bx1,groundY],[bx1,topY-6]],ink,3);
    for (const X of [bx0,bx1]) box(X-5,topY-9,10,6,ink,2);
    // Depth increases down from the current surface. Range starts at the wall.
    for (let i=0;i<=20;i++) {
      const d = i/20, x = bx1+d*pxPerM, major = i%5===0;
      line([[x,groundY+4],[x,groundY+(major?13:8)]],ink,1.5);
      if (major) label(num(d,2),x,groundY+37,ink,'center',12);
      if (d>params.level+1e-9) continue;
      const y = surfY+d*pxPerM;
      line([[bx0-(major?10:6),y],[bx0-3,y]],ink,1);
      if (major) label(num(d,2)+' m',bx0-12,y,ink,'right',12);
    }
    label(T('Range (m)','Jarak (m)'),bx1-23,groundY+37,blue,'right',12);
    HOLE_HEIGHTS.forEach((height,i) => {
      const hy = groundY-height*pxPerM, stream = jet(params.level,height);
      dot(bx1,hy,4,'#041324',ink,1.5);
      label('ABC'[i],bx1+11,hy-12,stream?edge:faint,'center',14);
      if (!stream) return;
      const point = t => [bx1+stream.speed*t*pxPerM,hy+0.5*G*t*t*pxPerM];
      const path = Array.from({length:41},(_,k) => point(k*stream.flight/40));
      line(path,fluid,5);
      line(path,edge,2);
      for (let k=0;k<4;k++) {
        const t = (state.t + stream.flight*(k/4+i*0.17)) % stream.flight;
        dot(...point(t),2.6,'#fff');
      }
      const x = bx1+stream.range*pxPerM;
      oval(ctx,x,groundY,8,2,edge);
      line([[x,groundY],[x,groundY+14]],gold,2);
    });
  }

  function drawSea({ ctx, box, dot, line, label }, p) {
    const { W,H,surfY,bedY,pxPerM } = geomSea();
    const grad = ctx.createLinearGradient(0,surfY,0,bedY);
    grad.addColorStop(0,liquid().color); grad.addColorStop(1,'#052035');
    box(0,0,W,surfY,'#29547a',0);
    box(0,surfY,W,bedY-surfY,grad,0);
    box(0,bedY,W,H-bedY,'#574c43',0);
    for (let i=0;i<22;i++) oval(ctx,W*(i+0.3)/22,bedY+10+i%5*6,6+i%4,3+i%3,'#766756');
    line([[0,surfY],[W,surfY]],ink,2);
    for (let d=0;d<=40;d+=5) {
      const y = surfY+d*pxPerM;
      line([[39,y],[W,y]],'#daedff70',1,[5,6]);
      if (d%10===0) {
        box(3,y-10,36,20,'#0b2138',4);
        label(d+' m',21,y,ink,'center',12);
      }
    }
    // Keep the sensor at the draggable point. Turn the diver away from the edge.
    ctx.save();
    ctx.translate(p.x,p.y);
    const k = clamp(W/410,0.74,1.35);
    ctx.scale(p.x<W/2 ? -k : k,k);
    line([[-38,0],[0,0]],gold,2);
    line([[-68,4],[-45,8],[-36,-2]],'#12283a',6);
    line([[-70,0],[-98,6],[-112,1]],'#041322',9);
    line([[-110,1],[-128,6]],gold,7);
    line([[-74,2],[-98,12],[-110,13]],'#12324a',8);
    line([[-110,13],[-126,19]],gold,6);
    oval(ctx,-74,0,21,9,'#08192b');
    box(-94,-14,35,10,'#c7dfed',5);
    box(-76,-14,5,10,'#455e73',0);
    dot(-50,-5,10,'#0b172c');
    box(-51,-10,13,8,blue,3);
    for (let i=0;i<5;i++) {
      const phase = (state.t*0.45+i/5)%1, y = -14-phase*(p.y-surfY);
      if (p.y+k*y>surfY+4) dot(-43+4*Math.sin(12*phase),y,2+i%3,null,ink,1);
    }
    ctx.restore();
  }

  function draw() {
    const { ctx, width:w, height:h } = cv;
    if (w<10 || h<10) return;
    const g = drawing(ctx,w,h), p = probePos();
    g.box(0,0,w,h,'#0b1726',0);
    if (params.scene==='bottle') drawBottle(g); else drawSea(g,p);
    drawProbe(g,p);
    g.box(9,8,w-18,32,'#061322',8);
    g.label('h = '+num(probeDepth(),2)+' m',21,24,gold,'left',14);
    g.label(T('Gauge','Hidrostatis')+'  '+num(pressure(probeDepth())/1000,2)+' kPa',w-21,24,ink,'right',14);
  }

  const drag = dragHandle(cv.canvas, {
    hitTest(x, y) {
      const p = probePos();
      const r = Math.max(22, cv.width * 0.035);
      if (params.scene === 'sea') return Math.abs(x - p.x) < r * 2 && Math.abs(y - p.y) < r ? 'probe' : null;
      return Math.hypot(x - p.x, y - p.y) < r ? 'probe' : null;
    },
    onDrag(id, x, y) {
      if (params.scene === 'bottle') {
        const g = geomBottle();
        state.probeFrac = clamp((x - g.bx0) / g.bw, 0.25, 0.75);
        bottleDepth.apply((y - g.surfY) / g.pxPerM);
      } else {
        const g = geomSea();
        state.probeFrac = clamp((x - g.x0) / (g.x1 - g.x0), 0.22, 0.79);
        seaDepth.apply((y - g.surfY) / g.pxPerM);
      }
    },
    handles: () => { const p = probePos(); return [{ id: 'probe', x: p.x, y: p.y, label: params.scene === 'bottle' ? T('Pressure probe (drag up/down)', 'Sensor tekanan (geser naik/turun)') : T('Diver (drag up/down)', 'Penyelam (geser naik/turun)') }]; },
    cursor: 'default', hoverCursor: 'grab',
  });

  // Controls
  const sceneSel = select({
    label: T('Scene', 'Adegan'), key: 'scene',
    options: [{ value: 'bottle', label: T('Bottle with holes', 'Botol berlubang') }, { value: 'sea', label: T('Diver in the sea', 'Penyelam di laut') }],
    value: params.scene,
    onChange: (v) => { if (v === 'bottle' || v === 'sea') params.scene = v; refresh(); },
  });
  const liqSel = select({
    label: T('Liquid', 'Zat cair'), key: 'liquid',
    options: LIQUIDS.map((l) => ({ value: l.id, label: `${T(l.label.en, l.label.id)} (${l.rho} kg/m³)` })),
    value: params.liquid,
    onChange: (v) => { if (LIQUIDS.some((l) => l.id === v)) params.liquid = v; refresh(); },
  });
  const levelS = slider({
    label: T('Liquid level in bottle (m)', 'Tinggi zat cair dalam botol (m)'), key: 'level',
    min: 0.2, max: 1, step: 0.05, value: params.level, format: v => num(v, 2),
    onInput: v => {
      params.level = v;
      bottleDepth.el.querySelector('input').max = String(v);
      bottleDepth.apply(Math.min(v, state.probeDepthBottle));
    },
  });
  const bottleDepth = slider({
    label: T('Probe depth (m)', 'Kedalaman sensor (m)'), key: 'probe-depth',
    min: 0, max: 1, step: 0.01, value: state.probeDepthBottle, format: v => num(v, 2),
    onInput: v => { state.probeDepthBottle = v; refresh(); },
  });
  const seaDepth = slider({
    label: T('Diver depth (m)', 'Kedalaman penyelam (m)'), key: 'diver-depth',
    min: 0, max: SEA_DEPTH, step: 0.1, value: state.probeDepthSea, format: v => num(v, 1),
    onInput: v => { state.probeDepthSea = v; refresh(); },
  });
  function refresh() {
    const bottle = params.scene === 'bottle';
    levelS.el.style.display = bottle ? '' : 'none';
    bottleDepth.el.style.display = bottle ? '' : 'none';
    seaDepth.el.style.display = bottle ? 'none' : '';
    updateReadout();
    draw();
  }
  const diverB = button({
    label: T('Diver in sea water at 10 m', 'Penyelam di air laut pada 10 m'),
    onClick: () => { sceneSel.apply('sea'); liqSel.apply('salt'); seaDepth.apply(10); },
  });
  const bottleB = button({
    label: T('Full bottle of water', 'Botol penuh air'),
    onClick: () => { sceneSel.apply('bottle'); liqSel.apply('water'); levelS.apply(1); bottleDepth.apply(0.5); },
  });
  let moving = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const motionLabel = () => moving ? T('Pause motion', 'Jeda gerak') : T('Play motion', 'Jalankan gerak');
  const motion = button({ label: motionLabel(), onClick: () => {
    moving = !moving;
    motion.label = motionLabel();
    if (moving) animator.start(); else animator.stop();
  } });
  const note = document.createElement('p');
  note.textContent = T(
    'Depth starts at the surface. Absolute pressure includes 101.325 kPa of air pressure. The bottle stays filled to the chosen level. Holes A, B and C are 75, 50 and 25 cm above ground. The model ignores friction and air drag. Arrows show direction only. The diver and probe are symbols. Changing liquid in the diver view is a thought experiment.',
    'Kedalaman diukur dari permukaan. Tekanan mutlak mencakup tekanan udara 101,325 kPa. Tinggi cairan dijaga tetap. Lubang A, B dan C berada 75, 50 dan 25 cm di atas tanah. Model mengabaikan gesekan dan hambatan udara. Panah hanya menunjukkan arah. Penyelam dan sensor hanya simbol. Mengganti zat cair di tampilan penyelam hanyalah percobaan dalam imajinasi.'
  );
  ctrlPanel.append(sceneSel.el, liqSel.el, levelS.el, bottleDepth.el, seaDepth.el, row(bottleB, diverB, motion), note);

  const lab = labPanel({
    title: { en: 'Pressure below the surface', id: 'Tekanan di bawah permukaan' },
    filename: 'pressure-below-surface.csv',
    columns: [
      { key: 'scene', label: { en: 'Scene', id: 'Adegan' } },
      { key: 'liquid', label: { en: 'Liquid', id: 'Zat cair' } },
      { key: 'rho', label: 'ρ (kg/m³)' },
      { key: 'h', label: { en: 'Depth (m)', id: 'Kedalaman (m)' }, format: v => num(v, 2) },
      { key: 'P', label: { en: 'Gauge (kPa)', id: 'Hidrostatis (kPa)' }, format: v => num(v, 2) },
      { key: 'absolute', label: { en: 'Absolute (kPa)', id: 'Mutlak (kPa)' }, format: v => num(v, 2) },
    ],
    graph: { x: 'h', y: 'P' },
    predict: {
      en: 'If you double the depth, will both pressure readings double? Explain your prediction.',
      id: 'Jika kedalaman kamu lipatgandakan, apakah kedua nilai tekanan juga menjadi dua kali lipat? Jelaskan dugaanmu.',
    },
    procedure: [
      { en: 'Choose Full bottle of water. Record at depths of 0, 0.25, 0.50 and 1 m.', id: 'Pilih Botol penuh air. Catat pada kedalaman 0 m, 0,25 m, 0,50 m dan 1 m.' },
      { en: 'Compare both pressure columns at 0.50 and 1 m. Check your explanation against the surface row.', id: 'Bandingkan kedua kolom tekanan pada 0,50 dan 1 m. Periksa alasanmu menggunakan baris permukaan.' },
      { en: 'Return to 0.50 m. Change only the liquid. Record kerosene and then salt water.', id: 'Kembali ke 0,50 m. Ubah hanya jenis zat cair. Catat untuk minyak tanah lalu air garam.' },
      { en: 'Choose the sea water preset. Record at 10, 20 and 30 m. Compare the increases over each 10 m.', id: 'Pilih tombol penyelam di air laut. Catat pada 10, 20 dan 30 m. Bandingkan kenaikan tiap 10 m.' },
    ],
    conclude: {
      en: 'Use the surface reading and two depths in water to check your prediction. At one fixed depth, which liquid gave the greatest pressure? Cite the values.',
      id: 'Periksa dugaanmu dengan data permukaan dan dua kedalaman dalam air. Pada kedalaman yang sama, zat cair mana yang memberikan tekanan terbesar? Sertakan angkanya.',
    },
    source: () => {
      const h = probeDepth();
      const P = pressure(h);
      return {
        scene: params.scene === 'bottle' ? T('Bottle', 'Botol') : T('Diver', 'Penyelam'),
        liquid: tr(liquid().label), rho: liquid().rho, h,
        P: P / 1000, absolute: (P + P_ATM) / 1000,
      };
    },
  });
  ctrlPanel.appendChild(lab.el);

  const animator = loop(dt => { state.t += dt; draw(); });
  const observer = new ResizeObserver(draw);
  observer.observe(cv.canvas);
  refresh();
  if (moving) animator.start();
  return () => { observer.disconnect(); animator.stop(); drag.destroy(); cv.destroy(); };
}
