import { sectionView } from '../../../lib/section-view.js';
import { slider, select } from '../../../lib/controls.js';
import { tr, num } from '../../../i18n/index.js';

const T = (en,id) => tr({en,id});

const options = [
  {value:'convergent',label:{en:'Convergent',id:'Konvergen'}},
  {value:'divergent',label:{en:'Divergent',id:'Divergen'}},
  {value:'transform',label:{en:'Transform',id:'Transform'}}
];
const rate = {convergent:5,transform:2.5,divergent:.6}; // illustrative events per model second
const cycle = a => a-Math.floor(a);

export function mount(root) {
  const view = sectionView(root,w => w/(Math.max(255,w*.53)+68));
  const { cv,ctx,controls,rect,gradient,line,poly,label,arrow,dot,readout } = view;
  let type = 'convergent', speed = 1, t = 0;
  function reset() { t = 0; }
  function advance(dt) { t += dt*speed; }

  // Landscape units span 1000 by 550. Draw text and quake rings separately in CSS pixels.
  function ocean() {
    rect(0,0,1000,550,gradient(0,155,'#488cb6','#e3f2ec'));
    rect(0,145,1000,250,gradient(145,198,'#63d5d8','#12628d','#123355'));
    for (let i = 0; i < 60; i++) {
      const x = (i*237)%1000, y = 147+(i*31)%58;
      line('#c3f8ff55',2,[x,y],[x+9+i%22,y]);
    }
    rect(0,145,1000,3,'#ccffff');
    rect(0,320,1000,230,gradient(320,230,'#75434a','#a45d40','#ce7840'));
    for (let j = 0; j < 6; j++) {
      const y = 375+j*36;
      line('#ffcb7733',4,[0,y],[235,y+17],[550,y-15],[800,y+14],[1000,y+8]);
    }
  }
  function magma(x,y,base) {
    const glow = ctx.createRadialGradient(x,base,0,x,base,85);
    glow.addColorStop(0,'#ff862eaa');
    glow.addColorStop(1,'#ff862e00');
    dot(x,base,85,glow);
    const dy = base-y;
    const vent = [[x,base],[x-14,y+dy*.64],[x+9,y+dy*.38],[x,y]];
    line('#762e27',29,...vent);
    line('#ff7534',21,...vent);
    line('#ffdb62',8,...vent);
    poly('#fc7c30',[x-43,base+7],[x-23,base-23],[x+27,base-12],[x+42,base+15],[x-9,base+23]);
    for (let i = 0; i < 4; i++) {
      const f = cycle(t*.38+i/4)*3, k = Math.floor(f);
      const p = vent[k], q = vent[k+1];
      dot(p[0]+(q[0]-p[0])*(f-k),p[1]+(q[1]-p[1])*(f-k),5,'#fff2a6');
    }
  }
  function subduction() {
    const peak = 92-Math.min(44,t*4);
    const coast = [[390,266],[460,185],[546,144],[615,119],[652,128],[723,peak],[750,peak],[817,118],[872,101],[945,128],[1000,121]];
    poly(gradient(118,214,'#dba979','#91534a','#533444'),...coast,[1000,343],[693,325],[552,350]);
    poly('#85584b',[460,205],[625,150],[853,143],[1000,162],[1000,179],[630,169]);
    poly('#714240',[486,245],[712,195],[1000,222],[1000,257],[696,229]);
    line('#eab377',5,[501,264],[704,249],[1000,289]);
    poly('#567052',...coast.slice(2),[1000,139],[815,133],[729,peak+19],[661,142]);
    poly('#79504c',[625,141],[723,peak],[750,peak],[833,139]);
    poly('#b8785c',[625,141],[723,peak],[731,peak],[698,119]);
    poly('#432f39',[740,peak],[750,peak],[833,139],[777,112]);
    magma(736,peak,373);
    line('#ffd379',7,[720,peak],[752,peak]);
    const surface = [[0,216],[269,224],[390,266],[807,550]];
    const layer = offset => surface.map(([x,y]) => [x,y+offset]);
    poly(gradient(222,300,'#405b70','#263248'),...surface,...layer(119).reverse());
    line('#1b2a40',10,...layer(115));
    line('#84a4af',17,...layer(9));
    line('#b9d5d5',5,...surface);
    for (let j = 0; j < 11; j++) {
      const x = cycle(j/11+t*.025)*810;
      const y = x < 269 ? 216+x*8/269 : x < 390 ? 224+(x-269)*42/121 : 266+(x-390)*284/417;
      line('#acc6ce66',5,[x,y+20],[x-11,y+51]);
    }
  }
  function spreading() {
    for (const side of [-1,1]) {
      ctx.save();
      ctx.translate(500,0);
      ctx.scale(side,1);
      const floor = [[0,248],[44,206],[98,231],[173,266],[309,297],[500,309]];
      poly(gradient(240,170,'#54788e','#27374d'),...floor,[500,423],[215,374],[74,310],[0,280]);
      for (let j = 0; j < 12; j++) {
        const x = cycle(j/12+t*.048)*500;
        let k = 1;
        while (floor[k][0] < x) k++;
        const [a,b] = floor[k-1], [c,d] = floor[k];
        const y = b+(x-a)/(c-a)*(d-b);
        line('#a3c3cb66',9,[x,y],[x+6,y+53]);
      }
      line('#93b7c2',17,...floor);
      line('#c7e3db',4,...floor);
      ctx.restore();
    }
    magma(500,242,396);
  }
  function fault() {
    rect(0,0,1000,550,'#384c39');
    for (const side of [-1,1]) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(side < 0 ? 0 : 500,0,500,550);
      ctx.clip();
      const shift = side*(34+t*21);
      ctx.translate(0,shift-Math.floor(shift/600)*600);
      for (let tile = -1; tile <= 0; tile++) {
        ctx.save();
        ctx.translate(0,tile*600);
        rect(0,0,1000,600,'#778856');
        for (let i = 0; i < 45; i++) {
          const x = i%9*115, y = Math.floor(i/9)*121;
          rect(x,y,109,114,['#928d56','#738753','#a7a36b','#576e45','#b59a64'][i*13%5]);
          for (let j = 0; j < 9; j++) line('#ebebb633',3,[x+5,y+6+12*j],[x+104,y+6+12*j]);
        }
        const river = [[0,374],[124,329],[213,371],[345,277],[665,277],[772,337],[900,261],[1000,273]];
        line('#354f49',48,...river);
        line('#a3d8c6',30,...river);
        line('#428aa4',20,...river);
        for (const y of [112,479]) {
          line('#473f39',19,[0,y],[1000,y]);
          line('#eee0be',4,[0,y],[1000,y]);
        }
        ctx.restore();
      }
      ctx.restore();
    }
    line('#402f2c',24,[500,0],[500,550]);
    line('#ffd399',4,[500,0],[500,550]);
  }

  function draw() {
    const w = cv.width, h = cv.height-68, X = x => x*w/1000, Y = y => 32+y*h/550;
    const map = type === 'transform', ridge = type === 'divergent';
    const title = map ? T('Map view','Tampak atas') : T('Cross-section','Penampang');
    rect(0,0,w,cv.height,'#0b1628');
    label(title+' · '+tr(options.find(o => o.value === type).label),w/2,16);
    ctx.save();
    ctx.translate(0,32);
    ctx.scale(w/1000,h/550);
    ctx.beginPath();
    ctx.rect(0,0,1000,550);
    ctx.clip();
    if (map) fault();
    else {
      ocean();
      if (ridge) spreading(); else subduction();
    }
    ctx.restore();
    function tag(text,x,y) {
      ctx.font = '600 13px system-ui';
      const width = ctx.measureText(text).width+14;
      const left = Math.max(4,Math.min(w-width-4,X(x)-width/2));
      rect(left,Y(y)-11,width,22,'#081629e6');
      label(text,left+width/2,Y(y));
    }
    if (map) {
      tag(T('Fault','Sesar'),500,56);

      arrow(X(338),Y(404),X(338),Y(184),'#fff',4);
      arrow(X(662),Y(184),X(662),Y(404),'#fff',4);
    } else if (ridge) {
      tag(T('Ocean ridge','Punggung laut'),500,76);
      line('#fff',1.5,[X(500),Y(76)+11],[X(545),Y(206)]);
      tag(T('New crust','Kerak baru'),229,357);
      tag(T('Magma','Magma'),500,479);
      for (const s of [-1,1]) arrow(X(500+100*s),Y(214),X(500+345*s),Y(214),'#fff',3);
    } else {
      tag(T('Trench','Palung'),318,106);
      line('#fff',1.5,[X(318),Y(106)+11],[X(390),Y(266)]);
      tag(T('Volcano','Gunung api'),769,27);
      tag(T('Sinking slab','Lempeng turun'),242,444);
      line('#fff',1.5,[X(242),Y(444)-11],[X(417),Y(366)]);
      arrow(X(60),Y(286),X(275),Y(286),'#fff',3);
      arrow(X(932),Y(210),X(788),Y(210),'#fff',3);
      arrow(X(425),Y(348),X(633),Y(490),'#fff',3);
    }
    // Locations follow the fault, shallow ridge or dipping slab. A ring expands then fades.
    const phase = t*rate[type];
    for (let i = Math.floor(phase); i >= Math.max(0,Math.floor(phase)-4); i--) {
      const age = (phase-i)/rate[type];
      if (age > 1) break;
      const f = cycle(i*.618+.34);
      const x = map ? 500 : ridge ? 421+158*f : 390+344*f;
      const y = map ? 102+380*f : ridge ? 248 : 277+344*f*284/417;
      ctx.globalAlpha = 1-age;
      dot(X(x),Y(y),6+age*18,'#ff373733','#ffb5a6');
      dot(X(x),Y(y),3.5,'#fd3b31','#fff');
      ctx.globalAlpha = 1;
    }
    dot(15,cv.height-17,4,'#fd3b31','#fff');
    label(T('Quake','Gempa'),26,cv.height-17,'#fff','left');
    label(T('Plate motion','Gerak lempeng'),w-10,cv.height-17,'#fff','right');
    arrow(w-147,cv.height-17,w-120,cv.height-17);
    const motion = map ? T('The two sides slide past each other.','Kedua sisi saling bergeser.') :
      ridge ? T('New crust moves away from the ridge.','Kerak baru menjauhi punggung laut.') :
      T('The oceanic plate sinks beneath the continent.','Lempeng samudra menunjam ke bawah benua.');
    view.describe(title+'. '+motion);
    readout(motion,T('Quake timing is illustrative.','Waktu gempa hanya ilustrasi.'));
  }

  const boundary = select({label:{en:'Boundary type',id:'Jenis batas'},options,value:type,onChange:v => { type = v; reset(); }});
  const pace = slider({label:{en:'Plate speed',id:'Kecepatan lempeng'},min:.1,max:3,step:.05,value:speed,format:v => num(v,2)+'×',onInput:v => { speed = v; }});
  controls.append(boundary.el,pace.el);
  return view.playback({draw,reset,advance,step:() => advance(.25)});
}
