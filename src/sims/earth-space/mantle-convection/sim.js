import { W, H, mantle } from './model.js';
import { sectionView } from '../../../lib/section-view.js';
import { slider, select } from '../../../lib/controls.js';
import { tr, num } from '../../../i18n/index.js';

const T = (en,id) => tr({en,id});

const colors = ['#132958','#216bb4','#47ceea','#a18da7','#d74839','#ff922d','#fff399'];
const rgb = colors.map(c => c.slice(1).match(/../g).map(hex => parseInt(hex,16)));

export function mount(root) {
  const view = sectionView(root,w => w/(w/2+115));
  const { cv,ctx,canvas,controls,rect,gradient,line,poly,label,arrow,readout,refresh } = view;
  const params = { Ra:5000, diffusion:.1 };
  const field = mantle(params);
  const buffer = document.createElement('canvas');
  buffer.width = W;
  buffer.height = H;
  const raster = buffer.getContext('2d'), pixels = raster.createImageData(W,H);
  const top = 57;
  let x = 40, y = 20, hot = true, pointer = null, right = false, elapsed = 0;
  function reset() {
    elapsed = 0;
    field.reset();
    const saved = {...params};
    params.Ra = 5000;
    params.diffusion = .1;
    for (let i = 0; i < 180; i++) field.step();
    Object.assign(params,saved);
    x = 40; y = 20;
  }
  reset();

  function draw() {
    const w = cv.width, h = w/2, base = top+h;
    rect(0,0,w,cv.height,'#0a1425');
    rect(0,0,w,top,gradient(0,top,'#112139','#5a849a'));
    for (let i = 0; i < w; i += 20) {
      const a = 36+6*Math.sin(i*.05), b = 36+6*Math.sin((i+20)*.05);
      poly('#374959',[i,a],[i+20,b],[i+20,top],[i,top]);
      poly('#526478',[i,a],[i+20,b],[i+13,top]);
      line('#a0bbcb',1,[i,a],[i+20,b]);
    }
    label(T('Cool upper boundary','Batas atas dingin'),w/2,15);
    for (let i = 0; i < W*H; i++) {
      const v = field.temperature[i]*(colors.length-1), j = Math.min(colors.length-2,Math.floor(v));
      for (let k = 0; k < 3; k++) pixels.data[i*4+k] = rgb[j][k]+(v-j)*(rgb[j+1][k]-rgb[j][k]);
      pixels.data[i*4+3] = 255;
    }
    raster.putImageData(pixels,0,0);
    ctx.drawImage(buffer,0,top,w,h);
    // Equal lengths show direction only. Use the stream function for every arrow.
    const dx = w/W, stride = w < 500 ? 9 : 6;
    for (let j = 3; j < H-1; j += stride) {
      for (let i = 4; i < W-1; i += stride) {
        const [u,v] = field.velocity(j*W+i), speed = Math.hypot(u,v);
        if (speed < .0001) continue;
        const cx = (i+.5)*dx, cy = top+(j+.5)*dx;
        const scale = Math.min(14,dx*2.25)/speed;
        arrow(cx-u*scale,cy-v*scale,cx+u*scale,cy+v*scale);
      }
    }
    if (canvas.matches(':focus-visible') || pointer !== null) {
      view.dot((x+.5)*dx,top+(y+.5)*dx,4*dx,'#09112244','#fff');
    }
    rect(0,base,w,26,gradient(base,26,'#be5626','#55212a'));
    label(T('Hot lower boundary','Batas bawah panas'),w/2,base+13);
    const key = ctx.createLinearGradient(73,0,w-73,0);
    colors.forEach((c,i) => key.addColorStop(i/(colors.length-1),c));
    rect(73,base+39,w-146,8,key);
    label(T('Cool','Dingin'),12,base+43,'#aeeaff','left');
    label(T('Hot','Panas'),w-12,base+43,'#ffe694','right');
    const t = num(field.temperature[y*W+x],2);
    const flow = T('Arrows show flow direction','Panah menunjukkan arah aliran');
    const value = T('Relative temperature','Suhu relatif')+' ('+x+', '+y+') = '+t;
    view.describe(T('Solid rock flows slowly. Arrow keys move the brush. Space applies it.',
      'Batuan padat mengalir perlahan. Geser kuas dengan tombol panah. Tekan spasi untuk menyapu.')+' '+value);
    readout(flow,value);
  }

  function paint() { field.paint(x,y,right ? false : hot); refresh(); }
  function move(e) {
    if (pointer !== e.pointerId) return;
    const box = canvas.getBoundingClientRect();
    x = Math.max(1,Math.min(W-2,Math.floor((e.clientX-box.left)*W/box.width)));
    y = Math.max(1,Math.min(H-2,Math.floor(((e.clientY-box.top)*cv.height/box.height-top)*W/cv.width)));
    paint();
  }
  canvas.tabIndex = 0;
  canvas.style.touchAction = 'none';
  canvas.oncontextmenu = e => e.preventDefault();
  canvas.onpointerdown = e => {
    if (pointer !== null || e.offsetY < top || e.offsetY >= top+cv.width/2) return;
    pointer = e.pointerId;
    right = e.button === 2;
    canvas.setPointerCapture(pointer);
    move(e);
  };
  canvas.onpointermove = move;
  canvas.onlostpointercapture = e => {
    if (e.pointerId === pointer) { pointer = null; right = false; refresh(); }
  };
  canvas.onfocus = canvas.onblur = refresh;
  canvas.onkeydown = e => {
    switch (e.key) {
      case 'ArrowLeft': x = Math.max(1,x-1); break;
      case 'ArrowRight': x = Math.min(W-2,x+1); break;
      case 'ArrowUp': y = Math.max(1,y-1); break;
      case 'ArrowDown': y = Math.min(H-2,y+1); break;
      case ' ': case 'Enter': paint(); break;
      default: return;
    }
    e.preventDefault();
    refresh();
  };
  const brush = select({label:{en:'Brush',id:'Kuas'},value:'heat',options:[
    {value:'heat',label:{en:'Heat',id:'Panaskan'}}, {value:'cool',label:{en:'Cool',id:'Dinginkan'}}
  ],onChange:v => { hot = v === 'heat'; }});
  const ra = slider({ label:{en:'Rayleigh-like number',id:'Bilangan mirip Rayleigh'},min:500,max:50000,step:250,value:params.Ra,onInput:v => { params.Ra = v; } });
  const diffusion = slider({ label:{en:'Thermal diffusion',id:'Difusi termal'},min:0,max:.5,step:.01,value:params.diffusion,format:v => num(v,2),onInput:v => { params.diffusion = v; } });
  const hint = document.createElement('p');
  hint.textContent = T('Drag to paint, or move with the arrow keys and press Space. The colours show relative temperature in slowly flowing solid rock.',
    'Usap untuk menyapu, atau geser dengan tombol panah lalu tekan spasi. Warna menunjukkan suhu relatif batuan padat yang mengalir perlahan.');
  controls.append(ra.el,diffusion.el,brush.el,hint);
  function advance(dt) {
    elapsed += dt*60;
    while (elapsed >= 1) {
      if (pointer !== null) paint();
      field.step();
      elapsed--;
    }
  }
  return view.playback({draw,advance,reset,step:() => advance(1/6)});
}
