import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button, row, toggle, select } from '../../../lib/controls.js';
import { tr, num } from '../../../i18n/index.js';
import { linear, oval } from '../../../lib/apparatus.js';
import { radiusCm, position } from './model.js';

const T=(en,id)=>tr({en,id});
const ink='#e4f5ff', gold='#ffd37a', ice='#68ebff';
const tau=2*Math.PI;

// Face, ticks and the painted target rotate as a single rigid surface.
function turntable(ctx,R,disk) {
  oval(ctx,0,7,R+8,R+8,'#020914');
  oval(ctx,0,0,R+7,R+7,linear(ctx,-R,2*R,['#56758e','#ecfdff','#536a83','#c8e2ef','#3c5269']));
  const surface=ctx.createRadialGradient(-R*.3,-R*.4,1,0,0,R);
  surface.addColorStop(0,'#2e6075');
  surface.addColorStop(.85,'#17394e');
  surface.addColorStop(1,'#0b2338');
  oval(ctx,0,0,R,R,surface);
  ctx.save();
  ctx.rotate(disk);
  for(const k of [.25,.5,.75,.91]) oval(ctx,0,0,k*R,k*R,'transparent','#a6d8ec42');
  for(let i=0;i<72;i++) {
    ctx.beginPath();
    ctx.moveTo(0,-R+2);
    ctx.lineTo(0,-R+(i%6 ? 6 : 13));
    ctx.lineWidth=i%6 ? 1 : 2;
    ctx.strokeStyle=i%6 ? '#9ac0d3' : ink;
    ctx.stroke();
    if(i%6===0) {
      ctx.beginPath();
      ctx.moveTo(0,0);
      ctx.lineTo(0,-R*.89);
      ctx.strokeStyle='#9cd6ed33';
      ctx.lineWidth=1;
      ctx.stroke();
    }
    ctx.rotate(tau/72);
  }
  ctx.beginPath();
  ctx.moveTo(0,0);
  ctx.lineTo(0,-R);
  ctx.setLineDash([5,5]);
  ctx.strokeStyle=gold;
  ctx.lineWidth=2;
  ctx.stroke();
  ctx.setLineDash([]);
  oval(ctx,0,-R,14,14,'#402611',gold);
  oval(ctx,0,-R,10,10,gold);
  oval(ctx,0,-R,6,6,'#69390b');
  oval(ctx,0,-R,3,3,ink);
  ctx.restore();
}

function direction(ctx,R,omega) {
  if(!omega) return;
  const sign=Math.sign(omega);
  ctx.save();
  ctx.scale(sign,1);
  ctx.beginPath();
  ctx.arc(0,0,R+19,1.17,.3,true);
  ctx.lineWidth=3;
  ctx.strokeStyle=gold;
  ctx.stroke();
  ctx.rotate(.3);
  ctx.beginPath();
  ctx.moveTo(R+19,-9);
  ctx.lineTo(R+13,4);
  ctx.lineTo(R+25,4);
  ctx.fillStyle=gold;
  ctx.fill();
  ctx.restore();
}

export function mount(root) {
  const stage=document.createElement('div'), controls=document.createElement('div');
  controls.className='sim-controls';
  root.append(stage,controls);
  const cv=createCanvas(stage,{aspect:w=>w/Math.min(582,w+91)});
  cv.canvas.setAttribute('role','img');
  let omega=.6, speed=200, view='rotating', trail=true, elapsed=0;
  let playing=false, dirty=true, lastResize=-1;
  const duration=()=>radiusCm/speed;
  function sync() {
    pause.label=playing ? T('Pause','Jeda') : T('Resume','Lanjutkan');
    pause.el.disabled=(!elapsed && !playing) || elapsed>=duration();
    step.el.disabled=playing || elapsed>=duration();
    dirty=true;
  }
  function reset() {
    elapsed=0;
    playing=false;
    sync();
  }
  function fire() {
    playing=!clock.reduceMotion;
    elapsed=playing ? 0 : duration();
    sync();
  }

  function draw() {
    const {ctx,width:w,height:h}=cv;
    const R=Math.min((w-68)/2,(h-158)/2);
    const p=position(omega,speed,elapsed,view);
    const heading=view==='rotating' ? T('On the disk','Di piringan') : T('Outside the disk','Di luar piringan');
    const spin=omega>0 ? T('Counterclockwise','Berlawanan arah jarum jam')
      : omega<0 ? T('Clockwise','Searah jarum jam') : T('Stationary','Diam');
    const time=num(p.t,2)+' s';
    const turn=T('Disk turn','Putaran')+' '+num(Math.abs(p.angle)*360/tau,1)+'°';
    const status=elapsed>=duration() ? T('At rim','Di tepi') : elapsed ? T('In flight','Melaju') : T('Ready','Siap');
    const bg=ctx.createLinearGradient(0,0,0,h);
    bg.addColorStop(0,'#132f48');
    bg.addColorStop(1,'#091422');
    ctx.fillStyle=bg;
    ctx.fillRect(0,0,w,h);
    ctx.textBaseline='middle';
    ctx.textAlign='center';
    ctx.font='700 18px system-ui';
    ctx.fillStyle=ink;
    ctx.fillText(heading,w/2,21);
    ctx.font='600 14px system-ui';
    ctx.fillStyle=gold;
    ctx.fillText(spin,w/2,44);

    ctx.save();
    ctx.translate(w/2,h/2-1);
    turntable(ctx,R,p.disk);
    direction(ctx,R,omega);
    if(trail && elapsed>0) {
      ctx.beginPath();
      ctx.moveTo(0,0);
      const n=Math.ceil(40+30*Math.abs(p.angle));
      for(let i=1;i<=n;i++) {
        const q=position(omega,speed,p.t*i/n,view);
        ctx.lineTo(q.x*R,q.y*R);
      }
      ctx.strokeStyle='#04293f';
      ctx.lineWidth=6;
      ctx.stroke();
      ctx.strokeStyle=ice;
      ctx.lineWidth=3;
      ctx.stroke();
    }
    const x=p.x*R,y=p.y*R;
    const ball=ctx.createRadialGradient(x-3,y-4,1,x,y,9);
    ball.addColorStop(0,'#fff');
    ball.addColorStop(.55,ice);
    ball.addColorStop(1,'#058cb8');
    oval(ctx,x+1,y+3,10,9,'#0005');
    oval(ctx,x,y,9,9,ball,'#d5faff');
    ctx.restore();

    ctx.font='600 14px system-ui';
    ctx.fillStyle=ice;
    ctx.fillText(T('Ball','Bola'),w*.2,h-44);
    ctx.fillStyle=gold;
    ctx.fillText(T('Target','Sasaran'),w*.8,h-44);
    ctx.fillStyle=ink;
    ctx.fillText(status,w*.5,h-44);
    ctx.fillText(time+'   ·   '+turn,w/2,h-18);

    const path=!omega || view==='inertial' ? T('Straight path','Lintasan lurus')
      : omega>0 ? T('Bends right','Membelok ke kanan') : T('Bends left','Membelok ke kiri');
    const lines=[heading+' · '+spin, status+' · '+time+' · '+turn];
    if(elapsed) lines.push(path);
    const description=lines.join('. ');
    if(cv.canvas.getAttribute('aria-label')!==description) cv.canvas.setAttribute('aria-label',description);
    cv.readout(0,0,1400,90);
    ctx.textAlign='left';
    lines.forEach((value,i)=>{ctx.fillStyle=i===2 ? ice : ink;ctx.fillText(value,6,18+24*i);});
  }

  const rate=slider({label:{en:'Disk angular speed (rad/s)',id:'Kecepatan sudut piringan (rad/s)'},
    min:-2,max:2,step:.05,value:omega,format:v=>num(v,2),onInput:v=>{omega=v;reset();}});
  const velocity=slider({key:'ball-speed',label:{en:'Ball speed (cm/s)',id:'Kelajuan bola (cm/s)'},
    min:50,max:500,step:10,value:speed,onInput:v=>{speed=v;reset();}});
  const frame=select({label:{en:'View',id:'Sudut pandang'},value:view,
    options:[{value:'rotating',label:{en:'Rotating frame (on disk)',id:'Kerangka berputar (di piringan)'}},
      {value:'inertial',label:{en:'Inertial frame (outside)',id:'Kerangka inersial (di luar)'}}],
    onChange:v=>{view=v;dirty=true;}});
  const tracks=toggle({label:{en:'Show trail',id:'Tampilkan jejak'},value:trail,onChange:v=>{trail=v;dirty=true;}});
  const launch=button({label:{en:'Throw ball',id:'Lempar bola'},primary:true,onClick:fire});
  const pause=button({label:'',onClick:()=>{playing=!playing;sync();}});
  const step=button({label:{en:'Step 0.1 s',id:'Maju 0,1 s'},onClick:()=>{
    elapsed=Math.min(duration(),Math.round((elapsed+.1)*10)/10);
    sync();
  }});
  const again=button({label:{en:'Reset',id:'Atur ulang'},onClick:reset});
  const note=document.createElement('p');
  note.textContent=T('Aim from the centre at the gold target, 2 m away. The arrow shows how the disk turns relative to the room. Switch views at the rim to compare the same throw.',
    'Bola dilempar dari pusat menuju sasaran emas sejauh 2 m. Panah menunjukkan putaran piringan terhadap ruangan. Ganti sudut pandang saat bola di tepi untuk membandingkan lemparan yang sama.');
  controls.append(rate.el,velocity.el,frame.el,tracks.el,row(launch,pause,step,again),note);
  const clock=loop(dt=>{
    if(playing) {
      elapsed=Math.min(duration(),elapsed+dt);
      if(elapsed>=duration()) {playing=false;sync();}
      dirty=true;
    }
    if(dirty || lastResize!==cv.resizes) {
      draw();
      dirty=false;
      lastResize=cv.resizes;
    }
  });
  reset();
  clock.start();
  return ()=>{clock.stop();cv.destroy();};
}
