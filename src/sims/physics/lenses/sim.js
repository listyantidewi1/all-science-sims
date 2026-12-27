import { createCanvas } from '../../../lib/canvas.js';
import { slider, select, toggle } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { num, tr } from '../../../i18n/index.js';
import { image, refractedSlope } from './model.js';

const T = (en, id) => tr({en, id});
const decimal = v => num(v, 2);

export function mount(root) {
  const stage = document.createElement('div'), controls = document.createElement('div');
  controls.className = 'sim-controls';
  root.append(stage, controls);
  const cv = createCanvas(stage, {aspect: w => w < 480 ? 1.19 : 1.75});
  cv.canvas.setAttribute('role','img');
  const out = document.createElement('div');
  out.className = 'sim-readout';
  stage.append(out);
  const p = {type:'converging', f:6, x:-10, h:3, rays:true};

  function result() {
    const f = p.type === 'converging' ? p.f : -p.f;
    const d = -p.x;
    const {di,m} = image(f,d);
    const size = Math.abs(Math.abs(m)-1) < 1e-8 ? T('same size','sama besar')
      : Math.abs(m) > 1 ? T('enlarged','diperbesar') : T('reduced','diperkecil');
    const kind = di === null ? T('Outgoing rays are parallel. No finite image.', 'Sinar keluar sejajar. Tidak ada bayangan pada jarak berhingga.')
      : (di > 0 ? T('Real, inverted','Nyata, terbalik') : T('Virtual, upright','Maya, tegak')) + ', ' + size;
    return { f,d,di,m,kind };
  }

  function geometry() {
    const cx = cv.width/2, cy = cv.height/2;
    const scale = Math.min((cx-18)/15, (cy-20)/6);
    return {cx,cy,scale, x:cx+p.x*scale, y:cy-p.h*scale};
  }

  function draw() {
    const {ctx, width:W, height:H} = cv;
    const {cx,cy,scale,x,y} = geometry();
    const {f,d,di,m,kind} = result();
    const X = u => cx + u*scale, Y = v => cy - v*scale;
    const line = (x1,y1,x2,y2,color,dashed=false) => {
      ctx.strokeStyle = color; ctx.lineWidth = 1.7;
      ctx.setLineDash(dashed ? [5,4] : []);
      ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke(); ctx.setLineDash([]);
    };
    ctx.fillStyle = '#0b1220'; ctx.fillRect(0,0,W,H);
    line(0,cy,W,cy,'#64748b');
    ctx.fillStyle = '#dbeafe'; ctx.textAlign = 'center'; ctx.font = '13px system-ui';
    for (const side of [-1,1]) {
      const fx = X(side*p.f);
      line(fx,cy-4,fx,cy+4,'#cbd5e1');
      ctx.fillText('F',fx,cy+20);
    }
    const r = scale * 5.5, w = scale*0.55;
    ctx.beginPath();
    if (f > 0) ctx.ellipse(cx, cy, w, r, 0, 0, Math.PI*2);
    else {
      ctx.moveTo(cx-w,cy-r); ctx.lineTo(cx+w,cy-r);
      ctx.quadraticCurveTo(cx-w*0.4,cy,cx+w,cy+r);
      ctx.lineTo(cx-w,cy+r);
      ctx.quadraticCurveTo(cx+w*0.4,cy,cx-w,cy-r);
    }
    ctx.closePath(); ctx.fillStyle = '#38bdf84d'; ctx.fill();
    ctx.strokeStyle = '#7dd3fc'; ctx.stroke();
    if (p.rays) {
      // Two principal rays and one at an arbitrary height. At d=f all slopes coincide.
      for (const [height,color] of [[p.h,'#fbbf24'],[0,'#c4b5fd'],[-p.h/2,'#38bdf8']]) {
        const slope = refractedSlope(f,d,p.h,height);
        line(x,y,cx,Y(height),color);
        line(cx,Y(height),W,Y(height+slope*cx/scale),color);
        if (di < 0) line(cx,Y(height),X(di),Y(m*p.h),color,true);
      }
    }
    function arrow(x, tip, color, dashed) {
      line(x,cy,x,tip,color,dashed);
      const s = Math.sign(cy-tip)*Math.min(9,Math.abs(cy-tip));
      for (const dir of [-1,1]) line(x,tip,x+dir*s/2,tip+s,color);
    }
    arrow(x,y,'#34d399',false);
    ctx.fillStyle = '#34d399'; ctx.beginPath(); ctx.arc(x,y,5,0,Math.PI*2); ctx.fill();
    const outside = di !== null && (Math.abs(di)*scale > cx-5 || Math.abs(p.h*m)*scale > cy-6);
    if (di !== null) arrow(X(di),Y(p.h*m),'#fb7185',di<0);
    const lines = [
      'f = ' + num(f) + ' · ' + T('Object distance','Jarak benda') + ' = ' + num(d),
      kind,
    ];
    if (di !== null) lines.push(T('Image distance','Jarak bayangan') + ' = ' + decimal(di) + ' · M = ' + decimal(m));
    if (outside) lines.push(T('The image extends outside this view.', 'Bayangan melampaui batas gambar.'));
    out.replaceChildren(...lines.map(s => {const item=document.createElement('p'); item.textContent=s; return item;}));
    cv.canvas.setAttribute('aria-label',T('Thin lens. ', 'Lensa tipis. ') + lines.join('. '));
  }
  const type = select({
    label:{en:'Lens type',id:'Jenis lensa'}, value:p.type, options:[
      {value:'converging',label:{en:'Converging (+f)',id:'Cembung (+f)'}},
      {value:'diverging',label:{en:'Diverging (−f)',id:'Cekung (−f)'}},
    ], onChange:v=>{p.type=v;draw();},
  });
  const length = slider({label:{en:'Focal length |f|',id:'Jarak fokus |f|'},key:'focal-length-f',min:1,max:12,step:0.1,value:p.f,format:v=>num(v,1),onInput:v=>{p.f=v;draw();}});
  const pos = slider({label:{en:'Object position',id:'Posisi benda'},min:-15,max:-0.3,step:0.1,value:p.x,format:v=>num(v,1),onInput:v=>{p.x=v;draw();}});
  const height = slider({label:{en:'Object height',id:'Tinggi benda'},min:0.5,max:5,step:0.1,value:p.h,format:v=>num(v,1),onInput:v=>{p.h=v;draw();}});
  const rays = toggle({label:{en:'Show rays',id:'Tampilkan sinar'},key:'show-principal-rays',value:true,onChange:v=>{p.rays=v;draw();}});
  const drag = dragHandle(cv.canvas,{
    hitTest(x,y){const g=geometry(); return Math.hypot(g.x-x,g.y-y)<18 ? 'object' : null;},
    handles(){const {x,y}=geometry();return [{id:'object',x,y,label:T('Move object tip','Geser ujung benda')}];},
    onDrag(_,x,y){const g=geometry();pos.apply((x-g.cx)/g.scale);height.apply((g.cy-y)/g.scale);},
  });
  const note = document.createElement('p');
  note.textContent = T(
    'Drag the dot. The object is left of the lens, so position −8 gives distance 8. All lengths share one arbitrary unit. Dashed lines extend rays backwards. This ideal model is most accurate for small angles.',
    'Geser titiknya. Benda di kiri lensa, jadi posisi −8 berarti jarak 8. Semua panjang memakai satuan bebas yang sama. Garis putus-putus memperpanjang sinar ke belakang. Model ideal ini paling tepat untuk sudut kecil.'
  );
  const lab = labPanel({
    title:{en:'Where do the rays meet?',id:'Di mana sinar bertemu?'},
    filename:'lens-rays.csv',
    columns:[
      {key:'f',label:'f',format:decimal},
      {key:'d',label:{en:'Object distance',id:'Jarak benda'},format:decimal},
      {key:'h',label:{en:'Object height',id:'Tinggi benda'},format:decimal},
      {key:'di',label:{en:'Image distance',id:'Jarak bayangan'},format:decimal},
      {key:'m',label:'M',format:decimal},
      {key:'kind',label:{en:'Image',id:'Bayangan'}},
    ],
    graph:{x:'d',y:'di'},
    predict:{en:'As an object moves from position −8 to −2 with f = 4, how might its image change?',id:'Jika benda berpindah dari posisi −8 ke −2 dengan f = 4, bagaimana dugaanmu tentang perubahan bayangannya?'},
    procedure:[
      {en:'Choose the converging lens, f = 4 and object height 2. Record positions −12, −8 and −6.',id:'Pilih lensa cembung, f = 4 dan tinggi benda 2. Catat posisi −12, −8 dan −6.'},
      {en:'Try −4 and −2. Record both. At which setting can you follow two outgoing rays to a meeting point?',id:'Coba −4 dan −2. Catat keduanya. Pada posisi mana kamu bisa menelusuri dua sinar keluar sampai bertemu?'},
      {en:'Keep the object at −2. Change only the lens type and record again.',id:'Biarkan benda di −2. Ubah hanya jenis lensa dan catat lagi.'},
    ],
    conclude:{en:'Cite two rows. How do the sign of M and the ray paths tell you which image could appear on a screen?',id:'Gunakan dua baris. Bagaimana tanda M dan jalur sinar menunjukkan bayangan mana yang bisa ditangkap layar?'},
    source:()=>({...result(),h:p.h}),
  });
  controls.append(type.el,length.el,pos.el,height.el,rays.el,note,lab.el);
  const observer = new ResizeObserver(draw);
  observer.observe(cv.canvas);
  draw();
  return ()=>{observer.disconnect();drag.destroy();cv.destroy();};
}
