import { createCanvas, loop } from '../../../lib/canvas.js';
import { select, slider, toggle, button, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';

const G = 9.81;
const L_ARM = 0.34;     // elbow to hand (m)
const L_CM = 0.15;      // elbow to forearm center of mass (m)
const M_ARM = 1.6;      // forearm + hand mass (kg)
const D_BICEPS = 0.045; // biceps insertion distance from elbow (m)
const S_ORIGIN = { x: 0.02, y: 0.28 }; // biceps shoulder anchor relative to elbow (m)

const JOINT_INFO = {
  arm: {
    label: { en: 'Arm lever: Biceps & Triceps (Hinge)', id: 'Pengungkit lengan: Bisep & Trisep (Engsel)' },
  },
  hinge: {
    label: { en: 'Hinge joint (Elbow / Knee)', id: 'Sendi engsel (Siku / Lutut)' },
    axes: { en: '1 axis (flexion & extension)', id: '1 arah (menekuk & meluruskan)' },
    examples: { en: 'Elbow, knee, finger knuckles', id: 'Siku, lutut, ruas jari' },
    desc: { en: 'Cylindrical bone end fits into a trough like a door hinge.', id: 'Ujung tulang silinder masuk ke lekukan seperti engsel pintu.' },
  },
  ball: {
    label: { en: 'Ball-and-socket joint (Shoulder / Hip)', id: 'Sendi peluru (Bahu / Pinggul)' },
    axes: { en: 'All directions (3 axes + rotation)', id: 'Segala arah (3 sumbu + putaran)' },
    examples: { en: 'Shoulder (scapula–humerus), hip (pelvis–femur)', id: 'Bahu (belikat–lengan atas), pinggul (panggul–paha)' },
    desc: { en: 'Round ball head sits in a deep cup-shaped socket.', id: 'Kepala tulang berbentuk bola masuk ke mangkuk sendi.' },
  },
  pivot: {
    label: { en: 'Pivot joint (Neck / Forearm)', id: 'Sendi putar (Leher / Lengan bawah)' },
    axes: { en: 'Rotation around one central axis', id: 'Gerak memutar pada satu poros' },
    examples: { en: 'Neck (atlas–axis vertebrae), radius turning over ulna', id: 'Leher (tulang atlas–aksial), radius berputar pada ulna' },
    desc: { en: 'A ring of bone rotates around a peg-like pivot bone.', id: 'Cincin tulang berputar mengelilingi poros tulang lain.' },
  },
  saddle: {
    label: { en: 'Saddle joint (Thumb base)', id: 'Sendi pelana (Pangkal ibu jari)' },
    axes: { en: '2 directions (back-forth & side-to-side)', id: '2 arah (maju-mundur & kiri-kanan)' },
    examples: { en: 'Base of the thumb (trapezium–first metacarpal)', id: 'Pangkal ibu jari tangan' },
    desc: { en: 'Two saddle-shaped bones interlock so the thumb can oppose the fingers.', id: 'Dua permukaan tulang berbentuk pelana saling mengait agar ibu jari bisa menggenggam.' },
  },
};

export function mount(rootEl) {
  const T = (en, id) => (getLocale() === 'id' ? id : en);

  const canvasWrap = document.createElement('div');
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(canvasWrap, ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: w => w / Math.min(620,Math.max(430,w*.75)) });
  cv.canvas.setAttribute('role', 'img');

  let mode = 'arm';
  let elbowDeg = 90;      // 35 (flexed) to 170 (extended)
  let loadKg = 2.0;       // 0 to 10 kg
  let showForces = true;
  let animating = false;
  let animDir = -1;       // -1 flexing, +1 extending
  let animPhase = 0;

  // Cached screen coords of hand for dragHandle
  let handPos = { x: 350, y: 240 };
  let elbowPos = { x: 180, y: 240 };

  function biomechanics() {
    const rad = (elbowDeg * Math.PI) / 180;
    const sinT = Math.sin(rad);
    const cosT = Math.cos(rad);
    const loadWeight = loadKg * G;
    const armWeight = M_ARM * G;
    const torque = (loadWeight * L_ARM + armWeight * L_CM) * sinT;

    // Exact biceps insertion & moment arm
    const px = D_BICEPS * sinT;
    const py = D_BICEPS * cosT;
    const tx = S_ORIGIN.x - px;
    const ty = S_ORIGIN.y - py;
    const tLen = Math.hypot(tx, ty) || 1;
    const rPerp = Math.abs(px * ty - py * tx) / tLen;
    const bicepsForce = torque / rPerp;

    // Pose for illustration only (0 when straight 170°, 1 when fully flexed 35°)
    const flexFrac = Math.max(0, Math.min(1, (170 - elbowDeg) / (170 - 35)));
    const tricepsFrac = 1 - flexFrac;
    return { rad, sinT, cosT, loadWeight, torque, rPerp, bicepsForce, flexFrac, tricepsFrac };
  }

  const modeSel = select({
    label: { en: 'View mode', id: 'Mode tampilan' },
    key: 'mode',
    value: mode,
    options: Object.entries(JOINT_INFO).map(([k, v]) => ({ value: k, label: v.label })),
    onChange: (val) => {
      pauseMotion();
      mode = val;
      const arm = mode === 'arm';
      loadSlider.el.hidden = forceToggle.el.hidden = !arm;
      draw();
    },
  });

  const angleSlider = slider({
    label: { en: 'Elbow angle θ (°)', id: 'Sudut siku θ (°)' },
    key: 'angle',
    min: 35, max: 170, step: 1, value: elbowDeg,
    format: (v) => `${Math.round(v)}°`,
    onInput: (v) => { pauseMotion(); elbowDeg = v; draw(); },
  });

  const loadSlider = slider({
    label: { en: 'Hand load (kg)', id: 'Beban di tangan (kg)' },
    key: 'load',
    min: 0, max: 10, step: 0.5, value: loadKg,
    format: (v) => `${num(v, 1)} kg`,
    onInput: (v) => { loadKg = v; draw(); },
  });

  const forceToggle = toggle({
    label: { en: 'Show muscle & load force arrows', id: 'Tampilkan panah gaya otot & beban' },
    key: 'forces',
    value: showForces,
    onChange: (v) => { showForces = v; draw(); },
  });

  const animBtn = button({
    label: { en: 'Animate flex / extend', id: 'Gerakkan tekuk / lurus' },
    primary: true,
    onClick: () => {
      animating = !animating;
      animBtn.label = animating
        ? { en: 'Pause', id: 'Jeda' }
        : { en: 'Animate flex / extend', id: 'Gerakkan tekuk / lurus' };
      if (animating) runner.start(); else runner.stop();
      draw();
    },
  });

  function pauseMotion() {
    if (!animating) return;
    animating = false;
    runner.stop();
    animBtn.label = { en: 'Animate flex / extend', id: 'Gerakkan tekuk / lurus' };
  }

  const resetBtn = button({
    label: { en: 'Reset (90°)', id: 'Ulang (90°)' },
    onClick: () => {
      animating = false;
      animBtn.label = { en: 'Animate flex / extend', id: 'Gerakkan tekuk / lurus' };
      runner.stop();
      animPhase = 0; animDir = -1;
      showForces = true; forceToggle.value = true;
      mode = 'arm'; modeSel.value = 'arm';
      loadSlider.el.hidden = forceToggle.el.hidden = false;
      elbowDeg = 90; angleSlider.value = 90;
      loadKg = 2.0; loadSlider.value = 2.0;
      draw();
    },
  });

  const lab = labPanel({
    title: { en: 'Arm Lever & Muscle Force Lab', id: 'Lab Pengungkit Lengan & Gaya Otot' },
    filename: 'joints-muscles-data.csv',
    predict: {
      en: 'To hold a 2 kg dumbbell (≈ 20 N) horizontally at 90°, do you think your biceps muscle pulls with about 20 N, less than 20 N, or much MORE than 20 N? Explain your guess.',
      id: 'Untuk menahan barbel 2 kg (≈ 20 N) secara mendatar pada sudut 90°, menurutmu otot bisep menarik dengan gaya sekitar 20 N, kurang dari 20 N, atau jauh LEBIH BESAR dari 20 N? Jelaskan dugaanmu.',
    },
    procedure: [
      { en: 'Keep elbow angle at 90° (horizontal) and record biceps force at loads 0, 2, 4, 6, and 8 kg.', id: 'Pertahankan sudut siku di 90° (mendatar) lalu catat gaya bisep pada beban 0, 2, 4, 6, dan 8 kg.' },
      { en: 'For nonzero loads, compare biceps force (N) with Load weight (N) — calculate roughly how many times larger the muscle force is.', id: 'Untuk beban di atas nol, bandingkan gaya bisep (N) dengan Berat beban (N) — hitung kira-kira berapa kali lebih besar gaya ototnya.' },
      { en: 'Now keep load at 4 kg and record at elbow angles 40°, 90°, and 150° to see where torque is greatest.', id: 'Sekarang jaga beban di 4 kg lalu catat pada sudut siku 40°, 90°, dan 150° untuk melihat kapan torsi paling besar.' },
      { en: 'Switch View mode through Hinge, Ball-and-socket, Pivot, and Saddle to compare their movement directions.', id: 'Ubah Mode tampilan ke Engsel, Peluru, Putar, dan Pelana untuk membandingkan arah geraknya.' },
    ],
    columns: [
      { key: 'angle', label: { en: 'Angle (°)', id: 'Sudut (°)' }, format: (v) => String(Math.round(v)) },
      { key: 'loadKg', label: { en: 'Load (kg)', id: 'Beban (kg)' }, format: (v) => num(v, 1) },
      { key: 'loadN', label: { en: 'Load weight (N)', id: 'Berat beban (N)' }, format: (v) => num(v, 1) },
      { key: 'bicepsN', label: { en: 'Biceps force (N)', id: 'Gaya bisep (N)' }, format: (v) => num(v, 1) },
      { key: 'state', label: { en: 'Muscle state', id: 'Keadaan otot' } },
    ],
    graph: { x: 'loadN', y: 'bicepsN' },
    conclude: {
      en: 'Why must the biceps pull with roughly 7–10 times the weight of a 2–8 kg dumbbell at 90°? What advantage does attaching the tendon so close to the elbow give our hand?',
      id: 'Mengapa otot bisep harus menarik sekitar 7–10 kali berat beban 2–8 kg pada sudut 90°? Keuntungan apa yang didapat tangan kita karena tendon bisep menempel sangat dekat dengan siku?',
    },
    source: () => {
      if (mode !== 'arm') return null;
      const b = biomechanics();
      const state = T('Static hold', 'Menahan beban secara statis');
      return {
        angle: Math.round(elbowDeg),
        loadKg: Number(loadKg.toFixed(1)),
        loadN: Number(b.loadWeight.toFixed(1)),
        bicepsN: Number(b.bicepsForce.toFixed(1)),
        state,
      };
    },
  });

  ctrlPanel.append(
    modeSel.el,
    angleSlider.el,
    loadSlider.el,
    forceToggle.el,
    row(animBtn, resetBtn),
    lab.el,
  );

  // Drag the hand on the canvas to flex/extend the arm
  const drag = dragHandle(cv.canvas, {
    hitTest(x, y) {
      if (mode !== 'arm') return null;
      return Math.hypot(x - handPos.x, y - handPos.y) <= 28 ? 'hand' : null;
    },
    onDrag(_, x, y) {
      pauseMotion();
      const dx = x - elbowPos.x;
      const dy = elbowPos.y - y; // y-up
      // Angle from straight-up (0, +1) toward right (+1, 0) and down (0, -1)
      let deg = (Math.atan2(dx, dy) * 180) / Math.PI;
      if (deg < 0) deg = 35;
      elbowDeg = Math.max(35, Math.min(170, Math.round(deg)));
      angleSlider.value = elbowDeg;
      draw();
    },
    handles: () => (mode === 'arm' ? [{
      id: 'hand',
      x: handPos.x,
      y: handPos.y,
      label: T(
        `Hand position, elbow angle ${Math.round(elbowDeg)}°. Use arrow keys to flex or extend.`,
        `Posisi tangan, sudut siku ${Math.round(elbowDeg)}°. Gunakan tombol panah untuk menekuk atau meluruskan.`
      ),
    }] : []),
    keyStep: 14,
  });

  function stroke(ctx, x, y, u, v, color, width) {
    ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(u,v);
    ctx.lineCap = 'round'; ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
  }

  function drawBone(ctx, x1, y1, x2, y2, width) {
    const length = Math.hypot(x2-x1,y2-y1);
    ctx.save(); ctx.translate(x1,y1); ctx.rotate(Math.atan2(y2-y1,x2-x1));
    const ivory=ctx.createLinearGradient(0,-width*.65,0,width*.65);
    ['#e2caa4','#fffaea','#e5d9c6','#a69890'].forEach((c,i)=>ivory.addColorStop(i/3,c));
    ctx.beginPath(); ctx.moveTo(0,-width*.7);
    ctx.quadraticCurveTo(length*.5,-width*.08,length,-width*.7);
    ctx.lineTo(length,width*.7);
    ctx.quadraticCurveTo(length*.5,width*.08,0,width*.7);
    ctx.closePath(); ctx.fillStyle=ivory; ctx.fill();
    for(const x of [0,length]) {
      ctx.beginPath(); ctx.ellipse(x,0,width*.64,width*.82,0,0,Math.PI*2); ctx.fill();
    }
    ctx.restore();
  }

  function muscle(ctx, x,y,u,v,r,side) {
    ctx.save(); ctx.translate(x,y); ctx.rotate(Math.atan2(v-y,u-x));
    const d=Math.hypot(u-x,v-y);
    stroke(ctx,0,0,d,0,'#f1d9c6',4);
    const shade=ctx.createLinearGradient(0,-1.5*r,0,1.5*r);
    const colors=side===1?['#8d1539','#fc7969','#b42348']:['#823c5e','#de8296','#93375f'];
    colors.forEach((c,i)=>shade.addColorStop(i/2,c));
    const strand = offset => ctx.bezierCurveTo(d*.66,r*offset,d*.29,r*offset,d*.12,0);
    ctx.beginPath(); ctx.moveTo(d*.12,0);
    ctx.bezierCurveTo(d*.29,-r,d*.66,-r,d*.85,0);
    strand(1); ctx.closePath(); ctx.fillStyle=shade; ctx.fill();
    ctx.strokeStyle='#ffbdad77'; ctx.lineWidth=.9;
    for(let j=-2;j<=2;j++) {
      ctx.beginPath(); ctx.moveTo(d*.85,0); strand(j*.34); ctx.stroke();
    }
    ctx.restore();
  }

  function drawArmScene(ctx,W,H,b) {
    const scale=Math.min((W*.66-39)/L_ARM,(H-146)/(S_ORIGIN.y+L_ARM));
    const x=W*.34, y=64+scale*S_ORIGIN.y;
    const sx=x+scale*S_ORIGIN.x, sy=64;
    const hx=x+L_ARM*scale*b.sinT, hy=y-L_ARM*scale*b.cosT;
    const px=x+D_BICEPS*scale*b.sinT, py=y-D_BICEPS*scale*b.cosT;
    elbowPos={x,y}; handPos={x:hx,y:hy};
    const pink='#ff94a2', blue='#7fddff', gold='#ffda82', ink='#eef6ff';
    const size=Math.min(20,scale*.036);
    function label(str,u,v,color=ink,align='center') {
      ctx.font='600 13px system-ui'; ctx.textBaseline='middle'; ctx.textAlign=align;
      ctx.lineWidth=4; ctx.strokeStyle='#0b1424'; ctx.strokeText(str,u,v);
      ctx.fillStyle=color; ctx.fillText(str,u,v);
    }
    function arrow(a,c,u,v,color) {
      const angle=Math.atan2(v-c,u-a);
      stroke(ctx,a,c,u,v,'#0b1424aa',6); stroke(ctx,a,c,u,v,color,3);
      for(const i of [-.55,.55]) stroke(ctx,u,v,u-9*Math.cos(angle+i),v-9*Math.sin(angle+i),color,3);
    }
    ctx.save();
    const bg=ctx.createRadialGradient(x,y,0,x,y,H*.6);
    bg.addColorStop(0,'#1c344a'); bg.addColorStop(1,'#0b1424');
    ctx.fillStyle=bg; ctx.fillRect(0,0,W,H);
    label(T('Elbow','Siku')+'  '+Math.round(elbowDeg)+'°',16,22,gold,'left');
    label(T('Drag the hand','Seret tangan'),W-16,22,blue,'right');
    ctx.beginPath(); ctx.arc(x,y,scale*L_ARM,-Math.PI/2+35*Math.PI/180,-Math.PI/2+170*Math.PI/180);
    ctx.setLineDash([3,6]); ctx.strokeStyle='#5685aa'; ctx.lineWidth=1.5; ctx.stroke(); ctx.setLineDash([]);
    // Long bones, forearm pair and hand move together around the elbow.
    drawBone(ctx,x,sy,x,y,size);
    muscle(ctx,x-size*.78,sy+4,x-size*.95,y+5,size*(.84+.23*b.tricepsFrac),-1);
    stroke(ctx,x-size*.95,y+5,x,y+4,'#f1d9c6',4);
    ctx.save(); ctx.translate(x,y); ctx.rotate(b.rad-Math.PI/2);
    const length=L_ARM*scale;
    drawBone(ctx,-4,4,length*.83,6,size*.55);
    drawBone(ctx,5,-4,length*.83,-6,size*.51);
    stroke(ctx,length*.84,0,length,0,'#e6bea6',size*1.24);
    for(let i=-1;i<=2;i++) stroke(ctx,length-4,i*5-3,length+10,i*5-3,'#ffdbc2',4);
    ctx.restore();
    muscle(ctx,sx,sy,px,py,size*(.74+.61*b.flexFrac),1);
    ctx.beginPath(); ctx.arc(x,y,7,0,Math.PI*2); ctx.fillStyle='#183753'; ctx.fill();
    ctx.lineWidth=2; ctx.strokeStyle=blue; ctx.stroke();
    ctx.beginPath(); ctx.arc(x,y,scale*.08,-Math.PI/2,b.rad-Math.PI/2);
    ctx.strokeStyle=gold; ctx.lineWidth=2; ctx.stroke();
    const textX=x-size*2-12;
    stroke(ctx,textX+4,sy+12,x-size*.5,sy+6,'#b5c6dc',1);
    label(T('Humerus','Humerus'),textX,sy+12,ink,'right');
    stroke(ctx,textX+4,(y+sy)/2,x-size*1.5,(y+sy)/2,'#db95b0',1);
    label(T('Triceps','Trisep'),textX,(y+sy)/2,'#ffbbcf','right');
    stroke(ctx,textX+4,y,x-9,y,blue,1);
    label(T('Pivot','Tumpu'),textX,y,blue,'right');
    if (loadKg>0) {
      ctx.beginPath(); ctx.arc(hx,hy,16,0,Math.PI*2);
      ctx.fillStyle='#273f5b'; ctx.fill(); ctx.lineWidth=4; ctx.strokeStyle='#94a8ba'; ctx.stroke();
      ctx.beginPath(); ctx.arc(hx,hy,7,0,Math.PI*2); ctx.fillStyle='#adc4d4'; ctx.fill();
    }
    ctx.beginPath(); ctx.arc(hx,hy,23,0,Math.PI*2); ctx.strokeStyle=blue; ctx.lineWidth=1.5; ctx.stroke();
    if (b.cosT < -.55) label(num(loadKg,1)+' kg',hx+30,hy,ink,'left');
    else label(num(loadKg,1)+' kg',hx,hy-36,ink);
    // A short leader at the upper tendon stays clear of the wrist at full flexion.
    stroke(ctx,sx+2,sy+32,sx+9,sy-23,pink,1.2);
    label(T('Biceps','Bisep'),sx+9,sy-29,pink);
    if(showForces) {
      const k=.46;
      arrow(px,py,px+(sx-px)*k,py+(sy-py)*k,'#fff0af');
      if(loadKg>0) arrow(hx,hy,hx,hy+43,blue);
    }
    label(T('Biceps','Bisep')+'  '+num(b.bicepsForce,1)+' N',16,H-18,pink,'left');
    label(T('Load','Beban')+'  '+num(b.loadWeight,1)+' N',W-16,H-18,blue,'right');
    ctx.restore();
  }

  function drawJointShowcase(ctx, W, H) {
    const info = JOINT_INFO[mode];
    const cx = W * 0.5, cy = H * 0.46;
    const sweep = Math.sin(animPhase * 2.2) * 0.45 + ((elbowDeg - 102) / 68) * 0.6;

    // Header
    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 16px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(T(info.label.en, info.label.id), cx, 14, W - 24);

    // Joint diagram card
    ctx.fillStyle = '#111b30';
    ctx.strokeStyle = 'rgba(148,163,184,0.25)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(24, 46, W - 48, H - 72, 12);
    ctx.fill();
    ctx.stroke();

    ctx.save();
    ctx.translate(cx,cy);
    const zoom=Math.min(1.65,(W-80)/246,(H-120)/210);
    ctx.scale(zoom,zoom);
    ctx.translate(-cx,-cy);
    if (mode === 'hinge') {
      // Fixed upper bone + swinging lower bone around cylinder
      drawBone(ctx, cx, cy - 86, cx, cy, 18);
      ctx.beginPath(); ctx.arc(cx, cy, 16, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(56,189,248,0.32)'; ctx.fill();
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.5; ctx.stroke();
      const ang = Math.PI / 2 - sweep * 0.9;
      drawBone(ctx, cx, cy, cx + Math.cos(ang) * 95, cy + Math.sin(ang) * 95, 16);
      // Motion arc
      ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.arc(cx, cy, 62, 0.2, Math.PI - 0.2); ctx.stroke(); ctx.setLineDash([]);
    } else if (mode === 'ball') {
      // Cup socket + ball head moving in 3D cone
      ctx.strokeStyle = '#94a3b8'; ctx.fillStyle = '#cbd5e1'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx - 26, cy, 34, -1.1, 1.1); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx - 10, cy, 20, 0, Math.PI * 2);
      ctx.fillStyle = '#e2e8f0'; ctx.fill(); ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.4; ctx.stroke();
      const ang = sweep * 0.9;
      drawBone(ctx, cx - 10, cy, cx - 10 + Math.cos(ang) * 105, cy + Math.sin(ang) * 75, 16);
      // Multi-directional arrows
      ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 1.8; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.ellipse(cx + 80, cy, 28, 62, 0, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    } else if (mode === 'pivot') {
      // Vertical peg (axis) + rotating horizontal ring (atlas)
      drawBone(ctx, cx, cy + 78, cx, cy - 52, 18);
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.ellipse(cx, cy - 10, 48, 16, 0, 0, Math.PI * 2); ctx.stroke();
      const px = cx + Math.cos(sweep * 2.2) * 48;
      const py = cy - 10 + Math.sin(sweep * 2.2) * 16;
      ctx.beginPath(); ctx.arc(px, py, 9, 0, Math.PI * 2);
      ctx.fillStyle = '#fbbf24'; ctx.fill();
      ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.ellipse(cx, cy - 10, 68, 26, 0, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    } else if (mode === 'saddle') {
      // Interlocking concave-convex saddles
      ctx.fillStyle = '#cbd5e1'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(cx - 56, cy + 36);
      ctx.quadraticCurveTo(cx, cy - 8, cx + 56, cy + 36);
      ctx.lineTo(cx + 42, cy + 68);
      ctx.lineTo(cx - 42, cy + 68);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      ctx.save();
      ctx.translate(cx, cy + 4);
      ctx.rotate(sweep * 0.55);
      drawBone(ctx, 0, 0, 0, -78, 18);
      ctx.restore();
      ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.arc(cx, cy + 4, 58, -Math.PI * 0.82, -Math.PI * 0.18); ctx.stroke(); ctx.setLineDash([]);
    }

    ctx.restore();
  }

  function draw() {
    const { ctx, width: W, height: H } = cv;
    const b = biomechanics();

    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, W, H);

    if (mode === 'arm') {
      drawArmScene(ctx, W, H, b);
    } else {
      drawJointShowcase(ctx, W, H);
    }

    if (mode !== 'arm') {
      const info = JOINT_INFO[mode];
      const lines = [info.label,info.axes,info.examples,info.desc].map(v=>T(v.en,v.id));
      cv.readout(10,10,320,100);
      ctx.font='600 14px system-ui';
      lines.slice(1).forEach((str,i)=>ctx.fillText(str,14,24+i*24));
      cv.canvas.setAttribute('aria-label',lines.join('. '));
      return;
    }
    // Readout underneath canvas
    cv.readout(10, 10, 320, 88);
    ctx.font = '700 12px system-ui, sans-serif';
    ctx.fillStyle = '#fb7185';
    ctx.fillText(
      T(
        `Biceps force Fb = ${num(b.bicepsForce, 1)} N  ·  Load weight = ${num(b.loadWeight, 1)} N`,
        `Gaya bisep Fb = ${num(b.bicepsForce, 1)} N  ·  Berat beban = ${num(b.loadWeight, 1)} N`
      ),
      14, 24
    );
    ctx.fillStyle = '#38bdf8';
    ctx.fillText(
      T(
        `Elbow angle = ${Math.round(elbowDeg)}°  ·  Torque = ${num(b.torque, 2)} N·m  ·  Moment arm = ${num(b.rPerp * 100, 1)} cm`,
        `Sudut siku = ${Math.round(elbowDeg)}°  ·  Torsi = ${num(b.torque, 2)} N·m  ·  Lengan gaya = ${num(b.rPerp * 100, 1)} cm`
      ),
      14, 44
    );
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '500 12px system-ui, sans-serif';
    ctx.fillText(
      T('Each pose shows a static hold. The biceps balances the weight of the forearm and load. Arrows show directions only.',
        'Setiap posisi menunjukkan keadaan diam. Bisep mengimbangi berat lengan bawah dan beban. Panah hanya menunjukkan arah gaya.'),
      14, 64
    );

    cv.canvas.setAttribute('aria-label', T(
      `Human arm skeleton and muscles at elbow angle ${Math.round(elbowDeg)} degrees holding ${num(loadKg, 1)} kg. Biceps force ${num(b.bicepsForce, 1)} newtons.`,
      `Rangka dan otot lengan manusia pada sudut siku ${Math.round(elbowDeg)} derajat menahan beban ${num(loadKg, 1)} kg. Gaya bisep ${num(b.bicepsForce, 1)} newton.`
    ));
  }

  const runner = loop((dt) => {
    animPhase += dt;
    if (mode === 'arm') {
      elbowDeg += animDir * 52 * dt;
      if (elbowDeg <= 38) { elbowDeg = 38; animDir = 1; }
      if (elbowDeg >= 165) { elbowDeg = 165; animDir = -1; }
      angleSlider.value = Math.round(elbowDeg);
    }
    draw();
  });

  let pending;
  const ro = new ResizeObserver(() => { cancelAnimationFrame(pending); pending = requestAnimationFrame(draw); });
  ro.observe(canvasWrap);
  draw();

  return {
    destroy() {
      runner.stop();
      ro.disconnect();
      cancelAnimationFrame(pending);
      drag.destroy();
      cv.destroy();
    },
  };
}
