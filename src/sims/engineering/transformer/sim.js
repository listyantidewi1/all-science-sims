import { transformer } from './model.js';
import { labPanel } from '../../../lib/lab.js';
import { sectionView } from '../../../lib/section-view.js';
import { linear } from '../../../lib/apparatus.js';
import { slider, button, row } from '../../../lib/controls.js';
import { tr, num } from '../../../i18n/index.js';

const L = (en,id) => ({en,id});
const T = (en,id) => tr(L(en,id));

const copper = '#ffb575', teal = '#54e3cd';
const precise = (v,d=2) => num(v,v>0 ? Math.max(d,2-Math.floor(Math.log10(v))) : d);

export function mount(root) {
  const view = sectionView(root,w => w/Math.max(394,w*.66));
  const { cv,ctx,controls,rect,gradient,label,line,dot,arrow,readout } = view;
  const s = { N1:100,N2:200,V1:120,R:100 };
  let phase = .125; // one AC cycle in four seconds of playback

  function circuit(w,h) {
    const cx = w/2, cy = h/2, a = Math.min(w*.186,h*.28), b = h*.30;
    const leg = Math.min(a*.62,60,b*.48), gap = Math.min(8,b*1.58/20);
    const turns = Math.max(10,s.N1/20,s.N2/20);
    const current = Math.sin(phase*2*Math.PI);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    // Lamination edges and the core window remain visible behind the windings.
    const core = (inset,ink,weight) => {
      const x = a+leg/2-inset, y = b+leg/2-inset;
      ctx.beginPath();
      ctx.roundRect(cx-x,cy-y,2*x,2*y,Math.max(2,leg*.34-inset/3));
      ctx.strokeStyle = ink;
      ctx.lineWidth = weight;
      ctx.stroke();
    };
    core(leg/2,gradient(cy-b,2*b,'#8ba4bb','#536982','#26384e','#758ca5'),leg);
    for (let i=0; i<=6; i++) core(leg*i/6,i===0 ? '#b2cade' : '#26364c99',1.2);
    label(T('Core','Inti'),cx,cy,'#c3d5e8');
    // Each visible rib represents a group of turns. Both coils use one scale.
    for (const side of [-1,1]) {
      const primary = side < 0, wire = primary ? copper : teal;
      const x = cx+side*a, half = leg*.73, end = x+side*half;
      const n = primary ? s.N1 : s.N2, count = Math.max(1,Math.round(n/turns));
      const depth = Math.max(8,count*gap/2), lead = Math.max(39,depth+8);
      const terminal = cx+side*w*.39;
      const finish = linear(ctx,x-half,2*half,primary ?
        ['#79352a','#ef8b47','#ffe7ad','#c35a2c','#7c3428'] :
        ['#0d4e54','#23988d','#acfff0','#21ab9d','#0a5258']);
      for (const z of [-1,1]) {
        const y = cy+z*lead;
        line(wire,2.5,[terminal,cy+z*19],[terminal,y],[end,y],[end,cy+z*(depth-2)]);
        const centre = (terminal+end)/2;
        if (Math.abs(current) > .001) {
          const length = Math.min(18,Math.abs(end-terminal)*.36)*Math.sign(current)*(-z);
          arrow(centre-length,y,centre+length,y,wire,2.4);
        }
        dot(end,y,3,wire);
      }
      rect(x-half,cy-depth,2*half,2*depth,'#172432');
      for (let j=0; j<count; j++) {
        const y = cy+(j-(count-1)/2)*gap;
        const dy = count===1 ? 3 : 1.5;
        if (count===1) {
          // Route the return behind the core so a single band has two separate terminals.
          line(wire,2.5,[end,cy-depth+2],[end,cy-5],[end-side*5,cy-3]);
          line(wire,2.5,[end,cy+depth-2],[end,cy+dy]);
          line('#542f2b',2,[end-side*5,cy-3],[x-side*half,cy-dy]);
        }
        line(finish,Math.max(3,gap*.87),[x-half,y-side*dy],[x+half,y+side*dy]);
        line('#ffffff55',1,[x-half+3,y-side*dy-1],[x+half-3,y+side*dy-1]);
      }
      if (primary) {
        dot(terminal,cy,19,'#13253a',wire);
        line(wire,2.5,...Array.from({length:31},(_,i) => [terminal-12+i*.8,cy-7*Math.sin(i*Math.PI/15)]));
      } else {
        rect(terminal-8,cy-20,16,40,linear(ctx,terminal-8,16,['#885339','#ffe1a0','#aa6f40']));
        for (const k of [-12,-6,6,13]) rect(terminal-8,cy+k,16,3,k===13?'#ecbe53':'#5e3731');
      }
      label((primary?'N₁ = ':'N₂ = ')+n,cx+side*w*.246,h-11,wire);
      label(primary ? T('Primary','Primer') : T('Secondary','Sekunder'),cx+side*w*.246,13,wire);
    }
  }

  function draw() {
    const w = cv.width, h = cv.height, r = transformer(s);
    rect(0,0,w,h,gradient(0,h,'#172d43','#091426'));
    const top = h*.68, left = 19, width = w-2*left, mid = (top+h-26)/2;
    circuit(w,top-39);
    const max = Math.max(s.V1,r.V2), amplitude = (mid-top)*.92;
    const x = left+phase*width;
    rect(left,top,width,2*(mid-top),'#0b1b2e');
    for (let i=0; i<=4; i++) line('#354f66',1,[left+width*i/4,top],[left+width*i/4,2*mid-top]);
    line('#91acc5',1,[left,mid],[left+width,mid]);
    line('#dae8f4',1,[x,top],[x,2*mid-top]);
    for (const [v,color,name] of [[s.V1,copper,'V₁'],[r.V2,teal,'V₂']]) {
      const y = f => mid-amplitude*(v/max)*Math.sin(f*2*Math.PI);
      const first = name==='V₁';
      ctx.setLineDash(first ? [] : [5,5]);
      line(color,2.6,...Array.from({length:121},(_,i) => [left+i*width/120,y(i/120)]));
      ctx.setLineDash([]);
      dot(x,y(phase),first?5:3,color,'#0b1523');
      label(name+' = '+num(v,Number.isInteger(v)?0:2)+' V',first?left:w-left,top-14,color,first?'left':'right');
    }
    label(T('Peak voltages · 60 Hz','Tegangan puncak · 60 Hz'),w/2,h-12);
    const mode = r.ratio>1 ? T('Step-up','Penaik tegangan') : r.ratio<1 ? T('Step-down','Penurun tegangan') : T('Isolation','Isolasi');
    const ratio = mode+' · N₂/N₁ = '+precise(r.ratio);
    const voltage = 'V₂ = '+precise(r.V2,1)+' V';
    const currents = 'I₁ = '+precise(r.I1*1000)+' mA · I₂ = '+precise(r.I2*1000)+' mA';
    const power = T('Mean power','Daya rata-rata')+' · P₁ = P₂ = '+precise(r.P1)+' W';
    const angle = num(360*phase,0)+'°';
    view.describe([ratio,voltage,currents,power,angle].join('. '));
    readout(ratio,voltage,currents,power,T('Phase','Fase')+' '+angle);
  }

  function control(key,en,id,min,max,step) {
    const input = slider({label:L(en,id),min,max,step,value:s[key],onInput:v => {s[key]=v;}});
    controls.append(input.el);
    return input;
  }
  const primary = control('N1','Primary turns N₁','Lilitan primer N₁',10,2000,10);
  const secondary = control('N2','Secondary turns N₂','Lilitan sekunder N₂',10,2000,10);
  control('V1','V₁ peak (V)','Puncak V₁ (V)',10,240,1);
  control('R','Load R (Ω)','Beban R (Ω)',1,1000,1);
  const preset = (label,a,b) => button({label,onClick() {primary.apply(a);secondary.apply(b);}});
  controls.append(row(preset('1:1',100,100),preset(L('Step-up 10×','Naik 10×'),100,1000),preset(L('Step-down 20×','Turun 20×'),1000,50)));
  const hint = document.createElement('p');
  hint.textContent = T('One cycle takes 4 s on screen. Arrows show current direction. The solid input and dashed output share a voltage scale. Coil bands group turns. Voltages and currents are peaks.',
    'Satu siklus di layar berlangsung 4 detik. Panah menunjukkan arah arus. Garis utuh untuk masukan dan garis putus-putus untuk keluaran memakai skala tegangan yang sama. Pita kumparan mewakili kelompok lilitan. Tegangan dan arus yang tertera adalah nilai puncak.');
  controls.append(hint);
  const stop = view.playback({draw,advance:dt => {phase=(phase+dt/4)%1;},reset:() => {phase=.125;},
    step:() => {phase=(phase+.125)%1;},stepLabel:L('Step 45°','Maju 45°')});
  const lab = labPanel({
    title:L('Transformer lab — turns and power','Lab transformator — lilitan dan daya'),
    filename:'transformer-lab.csv',
    columns:[
      {key:'N1',label:'N₁'},{key:'N2',label:'N₂'},
      ...[1,2].map((k,i) => ({key:'V'+k,label:T('Peak V','Puncak V')+['₁','₂'][i]+' (V)',format:v => num(v,2)})),
      ...[1,2].map((k,i) => ({key:'I'+k,label:T('Peak I','Puncak I')+['₁','₂'][i]+' (mA)',format:v => precise(v)})),
      ...[1,2].map((k,i) => ({key:'P'+k,label:T('Mean P','Rerata P')+['₁','₂'][i]+' (W)',format:v => precise(v,3)}))
    ],
    procedure:[
      L('Try 1:1. Compare both voltages and currents.','Coba 1:1. Bandingkan kedua tegangan dan arus.'),
      L('Raise voltage tenfold. What is I₂/I₁?','Naikkan tegangan sepuluh kali. Berapa I₂/I₁?'),
      L('Step down by a factor of 20. Record both powers.','Turunkan tegangan menjadi seperdua puluh. Catat kedua daya.'),
      L('Change R. Which readings stay fixed?','Ubah R. Bacaan mana yang tetap?'),
      L('Check that each mean power equals half the product of peak voltage and peak current in amperes.','Periksa apakah tiap daya rata-rata sama dengan setengah hasil kali tegangan puncak dan arus puncak dalam ampere.')
    ],
    predict:L('With 600 primary turns, how many secondary turns reduce 120 V to 12 V? If I₂ is 2 A, predict I₁.',
      'Dengan 600 lilitan primer, berapa lilitan sekunder untuk menurunkan 120 V menjadi 12 V? Jika I₂ sebesar 2 A, perkirakan I₁.'),
    source() {
      const {N1,N2,V1}=s, {V2,I1,I2,P1,P2}=transformer(s);
      return {N1,N2,V1,V2,I1:I1*1000,I2:I2*1000,P1,P2};
    }
  });
  controls.append(lab.el);
  return stop;
}
