import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button } from '../../../lib/controls.js';
import { hoverProbe, drawCrosshair } from '../../../lib/chart.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';

import { drawing, ink, faint, rose, mint, gold, grid } from '../../../lib/experiment.js';
import { linear } from '../../../lib/apparatus.js';
import { g, limit, scales, stretchOf, forceOf } from './model.js';
const SPRINGS = [
  { id: 'soft', name: { en: 'Soft', id: 'Lunak' }, k: 20, color: '#0ea5e9' },
  { id: 'medium', name: { en: 'Medium', id: 'Sedang' }, k: 80, color: '#10b981' },
  { id: 'stiff', name: { en: 'Stiff', id: 'Kaku' }, k: 200, color: '#fbbf24' },
];

export function mount(rootEl) {
  const T = (en, id) => (getLocale() === 'id' ? id : en);
  const fmt = (v, d = 2) => num(Number(v.toFixed(d)), d).replace('-', '−');

  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: w=>w<600?w/572:Math.min(1.65,w/415) });
  cv.canvas.setAttribute('role', 'img');

  const params = {
    activeIdx: 1,
    mass: 1.0,
  };

  let chartRect = null;
  let massPos = null;

  function updateAria() {
    const sp = SPRINGS[params.activeIdx];
    const F = params.mass * g;
    const x = stretchOf(sp, F);
    cv.canvas.setAttribute('aria-label', T(
      `${tr(sp.name)} spring (k = ${sp.k} N/m) holding ${fmt(params.mass, 2)} kg (F = ${fmt(F, 2)} N), stretched ${fmt(x * 100, 1)} cm, beside a force-versus-stretch graph.`,
      `Pegas ${tr(sp.name).toLowerCase()} (k = ${sp.k} N/m) menahan beban ${fmt(params.mass, 2)} kg (F = ${fmt(F, 2)} N), memanjang ${fmt(x * 100, 1)} cm, di samping grafik gaya terhadap pemanjangan.`
    )+' '+(x>limit?T('Beyond the elastic limit','Melewati batas elastis'):T('Within the elastic limit','Dalam batas elastis')));
  }

function draw() {
    const {ctx,width:w,height:h}=cv;
    const {line,box,label,dot}=drawing(ctx,w,h);
    const spring=SPRINGS[params.activeIdx],F=params.mass*g,x=stretchOf(spring,F);
    const {xmax,ymax}=scales(x,F), compact=w<600;
    const pane=compact?w:w*.414, bottom=compact?268:h-22;
    const cx=pane*.31,zero=92,span=bottom-58-zero;
    const Y=m=>zero+span*m/xmax, ruler=pane*.64;
    const metal=(x,d)=>linear(ctx,x,d,['#3c5771','#b8d3e3','#eef8fa','#7e96aa','#33485f']);
    box(0,0,w,h,'#0b192a',0);
    box(8,6,pane-16,bottom,'#142b40',12);
    label('k = '+spring.k+' N/m',pane*.73,28,ink,'center',14);
    label('x = '+fmt(x*100,1)+' cm',pane*.73,51,x>limit?rose:mint,'center',14);
    box(cx-49,18,98,11,metal(cx-49,98),3);
    for(const j of [-1,1])dot(cx+j*38,23,3,'#1f3347');
    // The zero is the lower end of the unloaded spring, not the fixed clamp.
    line([[cx,29],[cx,36]],ink,3);
    const turns=10, pitch=(Y(x)-36)/turns;
    for(const front of [false,true]){
      const wire=front?linear(ctx,cx-18,36,[spring.color,'#efffff',spring.color]):'#426079';
      for(let i=0;i<turns;i++){
        const yy=36+i*pitch+(front?pitch/2:0);
        const sign=front?1:-1;
        ctx.beginPath();ctx.moveTo(cx-sign*18,yy);
        ctx.bezierCurveTo(cx-sign*18,yy+2,cx+sign*18,yy+pitch/2-2,cx+sign*18,yy+pitch/2);
        ctx.strokeStyle=wire;ctx.lineWidth=front?3:2.3;ctx.stroke();
      }
    }
    line([[cx,36],[cx+18,36]],spring.color,2.5);
    line([[cx+18,Y(x)],[cx,Y(x)],[cx,Y(x)+12]],ink,2.3);
    massPos={x:cx,y:Y(x)+30};
    box(cx-40,Y(x)+11,80,38,metal(cx-40,80),6);
    box(cx-35,Y(x)+17,70,25,'#162435',4);
    label(fmt(params.mass,2)+' kg',cx,Y(x)+30,ink,'center',13);
    line([[cx+23,zero],[ruler,zero]],faint,1.5,[4,4]);
    line([[ruler,zero],[ruler,Y(xmax)]],ink,1.6);
    label('cm',ruler+24,zero-15,faint,'center',12);
    for(let i=0;i<=20;i++){
      const yy=Y(xmax*i/20);
      line([[ruler,yy],[ruler+(i%5?5:10),yy]],faint,1.4);
      if(i%5===0)label(fmt(xmax*5*i,0),ruler+14,yy,ink,'left',12);
    }
    line([[cx+15,Y(x)],[ruler-3,Y(x)]],gold,2);
    line([[ruler-10,Y(x)-4],[ruler-3,Y(x)],[ruler-10,Y(x)+4]],gold,2);
    const x0=compact?52:pane+48, y0=compact?339:79;
    const cw=w-x0-24,ch=h-y0-54;
    chartRect={x:x0,y:y0,w:cw,h:ch,xmax,ymax};
    const X=m=>x0+cw*m/xmax, Fy=f=>y0+ch*(1-f/ymax);
    label('F (N)',x0-9,y0-19,ink,'right',12);
    label(T('Extension','Pemanjangan')+' x (m)',x0+cw/2,h-14,ink,'center',13);
    for(const [i,sp] of SPRINGS.entries()){
      const u=x0-14+i*cw/3;
      line([[u,y0-44],[u+14,y0-44]],sp.color,sp===spring?4:2);
      label(sp.k+' N/m',u+19,y0-44,sp===spring?ink:faint,'left',12);
    }
    for(let j=0;j<=4;j++){
      const m=xmax*j/4,f=ymax*j/4;
      line([[X(m),y0],[X(m),Fy(0)]],j?grid:faint,1);
      line([[x0,Fy(f)],[X(xmax),Fy(f)]],j?grid:faint,1);
      label(fmt(m,xmax<4?1:0),X(m),Fy(0)+16,ink,'center',12);
      label(String(f),x0-8,Fy(f),ink,'right',12);
    }
    line([[X(limit),y0],[X(limit),Fy(0)]],rose,1.7,[4,4]);
    label(T('Limit','Batas')+' '+fmt(limit,1)+' m',X(limit)+4,y0-18,rose,'left',12);
    // Stop each curve at the frame. Clamping the force would invent a plateau.
    for(const sp of SPRINGS){
      const end=Math.min(xmax,stretchOf(sp,ymax));
      const vertices=[0,...(end>limit?[limit]:[]),end];
      line(vertices.map(m=>[X(m),Fy(forceOf(sp,m))]),sp.color,sp===spring?3.4:1.5);
    }
    line([[x0,Fy(F)],[X(x),Fy(F)],[X(x),Fy(0)]],ink,1,[3,3]);
    dot(X(x),Fy(F),5.5,'white',spring.color,2.5);
    const probe=hover.get();
    if(probe)drawCrosshair(ctx,probe,{bounds:chartRect,color:gold,label:probe.label});
    cv.readout(0,0,1000,55);
    ctx.textAlign='left';ctx.fillStyle=ink;
    ctx.fillText('F = '+fmt(F,2)+' N · x = '+fmt(x,4)+' m',5,15);
    ctx.fillStyle=x>limit?rose:mint;
    ctx.fillText(x>limit?T('Beyond the elastic limit','Melewati batas elastis'):T('Within the elastic limit','Dalam batas elastis'),5,39);
  }

  const hover = hoverProbe(cv.canvas, (sx, sy) => {
    if (!chartRect) return null;
    const { x, y, w, h } = chartRect;
    if (sx < x || sx > x + w || sy < y || sy > y + h) return null;
    const xx = Math.min(((sx-x)/w)*chartRect.xmax,stretchOf(SPRINGS[params.activeIdx],chartRect.ymax));
    const sp = SPRINGS[params.activeIdx];
    const F = forceOf(sp, xx);
    return { x: x+w*xx/chartRect.xmax, y:y+h*(1-F/chartRect.ymax), label: [`x = ${fmt(xx * 100, 1)} cm`, `F = ${fmt(F, 1)} N`] };
  });

  let dragStartY = 0;
  let dragStartMass = 0;
  const drag = dragHandle(cv.canvas, {
    hitTest(sx, sy) {
      if (massPos && Math.hypot(sx - massPos.x, sy - massPos.y) < 42) return 'mass';
      return null;
    },
    onStart(_id, _sx, sy) { dragStartY = sy; dragStartMass = params.mass; },
    onDrag(_id, _sx, sy) {
      const next = Math.max(0.1, Math.min(20, dragStartMass + (sy - dragStartY) / 30));
      mS.apply(Number(next.toFixed(1)));
    },
    handles: () => (massPos ? [{
      id: 'mass',
      x: massPos.x,
      y: massPos.y,
      label: T('Hanging mass (Up/Down arrow keys change weight)', 'Beban gantung (tombol panah Atas/Bawah ubah massa)'),
    }] : []),
    cursor: 'grab',
    hoverCursor: 'grab',
  });

  const sprRow = document.createElement('div');
  sprRow.className = 'ctrl-row';
  const sprBtns = SPRINGS.map((sp, i) => {
    const b = button({
      label: { en: `${sp.name.en} (${sp.k} N/m)`, id: `${sp.name.id} (${sp.k} N/m)` },
      primary: i === params.activeIdx,
      onClick: () => {
        params.activeIdx = i;
        sprBtns.forEach((btn, idx) => btn.el.classList.toggle('btn--primary', idx === i));
        updateAria();
      },
    });
    sprRow.appendChild(b.el);
    return b;
  });
  const mS = slider({
    label: { en: 'Mass (kg)', id: 'Massa (kg)' }, key: 'mass-kg', min: 0.1, max: 20, step: 0.1, value: params.mass, format: (v) => v.toFixed(2),
    onInput: (v) => { params.mass = v; updateAria(); },
  });
  ctrlPanel.append(sprRow, mS.el);

  const note=document.createElement('p');
  note.textContent=T('The ruler starts at the unloaded end. Both scales adjust for large extensions. Beyond 60 cm the gentler slope is illustrative. This model does not predict permanent damage.',
    'Nol pada penggaris menandai ujung pegas tanpa beban. Skala berubah saat pegas memanjang jauh. Setelah 60 cm, garis yang lebih landai hanya ilustrasi. Model ini tidak memprediksi kerusakan permanen.');
  ctrlPanel.append(note);
  const lab = labPanel({
    title: { en: "Hooke's law lab: F = kx", id: 'Lab hukum Hooke: F = kx' },
    filename: 'hookes-law-lab.csv',
    predict: {
      en: 'If you double the hanging mass on a spring (within its elastic limit), what do you expect happens to the stretch x and to the ratio F ÷ x?',
      id: 'Jika kamu menggandakan massa beban pada pegas (di dalam batas elastisnya), apa yang kamu perkirakan terjadi pada pemanjangan x dan perbandingan F ÷ x?',
    },
    procedure: [
      { en: 'Choose the Medium spring (80 N/m). Set Mass to 0.5, 1.0, 1.5, 2.0 and 2.5 kg and press Record at each.', id: 'Pilih pegas Sedang (80 N/m). Atur Massa ke 0,5; 1,0; 1,5; 2,0; dan 2,5 kg lalu tekan Catat di tiap nilai.' },
      { en: 'Switch to the Soft spring (20 N/m) and record Mass = 0.5 kg and 1.0 kg.', id: 'Beralih ke pegas Lunak (20 N/m) lalu catat Massa = 0,5 kg dan 1,0 kg.' },
      { en: 'On the Soft spring, raise Mass to 2.0 kg (past the 60 cm elastic limit) and press Record.', id: 'Pada pegas Lunak, naikkan Massa ke 2,0 kg (melewati batas elastis 60 cm) lalu tekan Catat.' },
    ],
    columns: [
      { key: 'spring', label: { en: 'Spring', id: 'Pegas' } },
      { key: 'm', label: { en: 'Mass (kg)', id: 'Massa (kg)' }, format: (v) => v.toFixed(2) },
      { key: 'F', label: { en: 'F = mg (N)', id: 'F = mg (N)' }, format: (v) => v.toFixed(2) },
      { key: 'x', label: { en: 'Stretch x (m)', id: 'Pemanjangan x (m)' }, format: (v) => v.toFixed(4) },
      { key: 'k_calc', label: { en: 'F/x (N/m)', id: 'F/x (N/m)' }, format: (v) => v.toFixed(1) },
    ],
    conclude: {
      en: 'How does F ÷ x behave inside the elastic limit, and what changes once the spring passes 60 cm? Support your claim with numbers from your table.',
      id: 'Bagaimana perilaku F ÷ x di dalam batas elastis, dan apa yang berubah setelah pegas melewati 60 cm? Dukung jawabanmu dengan angka dari tabelmu.',
    },
    source: () => {
      const sp = SPRINGS[params.activeIdx];
      const F = params.mass * g;
      const x = stretchOf(sp, F);
      return {
        spring: tr(sp.name),
        m: params.mass,
        F,
        x,
        k_calc: x > 1e-6 ? F / x : 0,
      };
    },
  });
  ctrlPanel.appendChild(lab.el);

  updateAria();
  let previous='';
  const animator=loop(()=>{
    const probe=hover.get();
    const key=[cv.resizes,params.mass,params.activeIdx,probe?.x,probe?.y].join();
    if(key!==previous){draw();previous=key;}
  });
  animator.start();
  return () => { animator.stop(); hover.destroy(); drag.destroy(); cv.destroy(); };
}
