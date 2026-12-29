import { engine, gamma, rodRatio, efficiency } from './model.js';
import { labPanel } from '../../../lib/lab.js';
import { linear } from '../../../lib/apparatus.js';
import { hoverProbe, drawCrosshair } from '../../../lib/chart.js';
import { sectionView } from '../../../lib/section-view.js';
import { slider, toggle } from '../../../lib/controls.js';
import { tr, num } from '../../../i18n/index.js';

const T = (en,id) => tr({en,id});

export function mount(root) {
  const view = sectionView(root,w => w < 600 ? w/542 : w/Math.max(378,w*.54));
  const { cv,ctx,controls,rect,gradient,line,poly,label,arrow,dot,readout } = view;
  const names = [T('Intake','Isap'),T('Compression','Kompresi'),T('Power','Kerja'),T('Exhaust','Buang')];
  const colors = ['#73daf8','#76e9cf','#ffaf61','#b8bdcd'];
  let r = 8, rpm = 1500, heat = 1.5, angle = 90, probe;
  function reset() { angle = 90; }
  function advance(dt) { angle = (angle+rpm*6*dt/60)%720; }

  function mechanism(cx,top,height,s) {
    const metal = (x,w) => linear(ctx,x,w,['#33435b','#dae5ed','#879bb1','#f4faff','#526982']);
    const radius = height/(rodRatio+3.6+2/(r-1));
    const half = 1.57*radius, left = cx-half, right = cx+half;
    const clearance = 2*radius/(r-1);
    const crown = top+clearance+2*radius*s.displacement, pin = crown+.46*radius;
    const axis = top+clearance+(.46+rodRatio+1)*radius;
    const px = cx+radius*s.x, py = axis+radius*s.y;
    const gas = colors[s.stroke];
    // An open port is shown by lifting its external gate. Arrows give the gas direction.
    for (const side of [-1,1]) {
      const open = s.stroke === (side < 0 ? 0 : 3);
      const x = cx+side*half*.67, outlet = cx+side*half*2.12;
      const pipe = [[outlet,top-23],[x,top-23],[x,top]];
      line('#8da1b8',21,...pipe);
      line(open ? gas : '#1b293a',13,...pipe);
      const gate = top-(open ? 13 : 2);
      line('#c9d2d9',4,[x,gate],[x,top-35]);
      line('#f6faff',5,[x-10,gate],[x+10,gate]);
      if (open) {
        const a = outlet-side*5, b = x+side*14;
        arrow(side < 0 ? a : b,top-23,side < 0 ? b : a,top-23,gas,2.3);
      }
    }
    rect(left-10,top-4,2*half+20,5,'#91a7ba');
    rect(left,top,half*2,crown-top,gradient(top,crown-top,gas,gas+'44'));
    for (const x of [left-10,right]) rect(x,top,10,clearance+3*radius,metal(x,10));
    rect(cx-5,top-29,10,25,'#e6ecf1');
    for (let i = 0; i < 3; i++) rect(cx-7,top-22+i*5,14,3,'#95a3ad');
    if (angle >= 360 && angle < 383) {
      poly('#fff7ac',[cx,top-7],[cx+12,top+3],[cx+3,top+3],[cx+6,top+10],[cx-12,top],[cx-3,top]);
    }
    dot(cx,axis,radius*1.35,metal(cx-radius*1.35,radius*2.7),'#9cb1cc');
    dot(cx,axis,radius*1.1,'#233549');
    line('#b08249',radius*.63,[cx-radius*s.x*.8,axis-radius*s.y*.8],[px,py]);
    dot(cx,axis,radius*.27,'#061224','#ffeab3');
    for (const [ink,width] of [['#3d4e62',.46],['#b8c6d0',.31],['#718296',.12]]) {
      line(ink,width*radius,[cx,pin],[px,py]);
    }
    dot(px,py,radius*.31,'#e5b36f','#fff0c7');
    dot(px,py,radius*.16,'#182335');
    rect(left,crown,half*2,radius*.86,metal(left,half*2));
    for (let j = 1; j <= 2; j++) rect(left,crown+j*radius*.1,half*2,2,'#34455a');
    dot(cx,pin,radius*.2,'#233247','#ecfafb');
    const mid = top+clearance+radius, dir = s.stroke%2 ? -1 : 1;
    arrow(right+23,mid-dir*15,right+23,mid+dir*15,gas,2.6);
    for (const y of [top+clearance,top+clearance+2*radius]) line('#ffc579',2,[left-22,y],[left-10,y]);
  }

  function diagram(x,y,w,h,s) {
    // Log spacing keeps the two low-pressure states distinct over the full range of r.
    const peak = heat*r**gamma;
    const log = logScale.value;
    const X = v => x+v*w, Y = p => y+h-h*(log ? Math.log(p)/Math.log(peak) : (p-1)/(peak-1));
    const bounds = {x,y,w,h};
    rect(x,y,w,h,'#0d1e31');
    label(log ? T('P/P₁ · log scale','P/P₁ · skala log') : T('P/P₁ · linear','P/P₁ · linear'),x,y-22,'#d9ebff','left');
    label('V/Vₘₐₓ',x+w,y+h+32,'#d9ebff','right');
    let last = Infinity;
    for (const p of [1,2,5,10,20,50,100,200]) {
      if (p > peak || last-Y(p) < 18) continue;
      last = Y(p);
      line('#304258',1,[x,Y(p)],[x+w,Y(p)]);
      label(String(p),x-9,Y(p),'#b9cde0','right',12);
    }
    for (const v of [0,.5,1]) {
      line('#304258',1,[X(v),y],[X(v),y+h]);
      label(num(v,v === .5 ? 1 : 0),X(v),y+h+14,'#b9cde0','center',12);
    }
    const vs = Array.from({length:121},(_,i) => 1/r+(1-1/r)*i/120);
    const curve = k => vs.map(v => [X(v),Y(k*v**(-gamma))]);
    const a = curve(1), b = curve(heat);
    line('#93a3b6',2,[x,Y(1)],[x+w,Y(1)]);
    line(colors[1],2.5,...a);
    line(colors[2],2.5,...b);
    line('#ffd996',2,a[0],b[0]);
    line('#b1cfe8',2,a.at(-1),b.at(-1));
    for (const [n,[px,py],offX,offY] of [[1,a.at(-1),12,1],[2,a[0],-10,11],[3,b[0],11,-3],[4,b.at(-1),12,-14]]) {
      dot(px,py,3,'#ffde91');
      label(String(n),px+offX,py+offY);
    }
    dot(X(s.volume),Y(s.pressure),6,'#ec4561','#fff');
    probe = (px,py) => {
      if (px < X(1/r) || px > x+w || py < y || py > y+h) return null;
      const v = (px-x)/w, p = v**(-gamma);
      const pressure = Math.abs(Y(p)-py) <= Math.abs(Y(heat*p)-py) ? p : heat*p;
      return {x:px,y:Y(pressure),label:['V/Vₘₐₓ = '+num(v,3),'P/P₁ = '+num(pressure,2)]};
    };
    drawCrosshair(ctx,hover.get(),{bounds});
  }
  const hover = hoverProbe(cv.canvas,(x,y) => probe?.(x,y));
  for (const e of ['pointermove','pointerdown','pointerleave']) cv.canvas.addEventListener(e,view.refresh);
  function draw() {
    const w = cv.width, h = cv.height, phone = w < 600;
    const s = engine(angle,r,heat), cx = phone ? w/2 : w*.217;
    rect(0,0,w,h,gradient(0,h,'#16293e','#071122'));
    const title = names[s.stroke]+' · '+Math.floor(angle)+'°';
    label(title,cx,19,colors[s.stroke],'center',16);
    mechanism(cx,71,phone ? 184 : Math.min(h-125,w*.45),s);
    label(T('Slow motion','Gerak lambat')+' · 1/60×',cx,phone ? 271 : h-25,'#c5daf3');
    const left = phone ? 40 : w*.49, top = phone ? 322 : 62;
    diagram(left,top,w-left-29,h-top-48,s);
    const state = 'V/Vₘₐₓ = '+num(s.volume,3)+' · P/P₁ = '+num(s.pressure,2);
    const eta = 'r = '+num(r,1)+' · η = '+num(efficiency(r)*100,1)+'%';
    view.describe(title+' · '+state+' · '+eta);
    readout(title,state,eta);
  }

  const ratio = slider({label:{en:'Compression ratio r',id:'Rasio kompresi r'},min:4,max:18,step:.1,value:r,format:v => num(v,1),onInput:v => { r = v; }});
  const speed = slider({label:{en:'Engine speed (rpm)',id:'Putaran mesin (rpm)'},min:100,max:5000,step:50,value:rpm,onInput:v => { rpm = v; }});
  const heating = slider({label:{en:'Heat input ratio T₃/T₂',id:'Rasio suhu T₃/T₂'},min:1.05,max:4,step:.05,value:heat,format:v => num(v,2),onInput:v => { heat = v; }});
  const logScale = toggle({label:{en:'Log pressure scale',id:'Skala tekanan logaritmik'},value:true});
  controls.append(ratio.el,speed.el,heating.el,logScale.el);
  const hint = document.createElement('p');
  hint.textContent = T('Follow the red dot. Intake and exhaust share the bottom line. Turn off the log scale to interpret the loop area as work.',
    'Ikuti titik merah. Isap dan buang melalui garis bawah yang sama. Matikan skala log untuk menafsirkan luas lintasan sebagai usaha.');
  controls.append(hint);
  const stop = view.playback({draw,advance,reset,step:() => { angle = (angle+45)%720; },
    stepLabel:{en:'Next 45°',id:'Maju 45°'}});
  const lab = labPanel({
    title:{en:'Otto cycle lab — efficiency and compression',id:'Lab siklus Otto — efisiensi dan kompresi'},
    filename:'otto-cycle-lab.csv',
    columns:[
      {key:'r',label:{en:'Compression r',id:'Kompresi r'},format:v => num(v,1)},
      {key:'eta',label:'η (%)',format:v => num(v*100,2)},
      {key:'note',label:{en:'Note',id:'Catatan'},format:v => v ? T('Check fuel and knock risk','Periksa bahan bakar dan risiko ketukan') : ''}
    ],
    procedure:[
      {en:'Try r = 4, 6, 8, 10, 12, 14 and 18. Record η at each setting.',id:'Coba r = 4, 6, 8, 10, 12, 14 dan 18. Catat η untuk setiap nilai.'},
      {en:'At r = 4, compare your result with 43%.',id:'Pada r = 4, bandingkan hasil kamu dengan 43%.'},
      {en:'At r = 8, check for about 56%.',id:'Pada r = 8, periksa apakah hasilnya sekitar 56%.'},
      {en:'At r = 14, check for about 65%.',id:'Pada r = 14, periksa apakah hasilnya sekitar 65%.'},
      {en:'Above r = 12 the table prompts a fuel check. Knock risk depends on fuel and operating conditions.',id:'Di atas r = 12, tabel mengingatkan kamu untuk memeriksa bahan bakar. Risiko ketukan bergantung pada bahan bakar dan kondisi mesin.'}
    ],
    predict:{en:'What is the ideal efficiency at r = 10? Why is a real engine less efficient?',id:'Berapa efisiensi ideal pada r = 10? Mengapa efisiensi mesin nyata lebih rendah?'},
    source:() => ({r,eta:efficiency(r),note:r > 12 ? T('Check fuel and knock risk','Periksa bahan bakar dan risiko ketukan') : ''})
  });
  controls.append(lab.el);
  return () => { stop(); hover.destroy(); };
}
