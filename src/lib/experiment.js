import { createCanvas, loop } from './canvas.js';
import { slider, button, select, row } from './controls.js';
import { dragHandle } from './handle.js';
import { labPanel } from './lab.js';
import { num, tr } from '../i18n/index.js';

export const L = (en, id) => ({ en, id });
export const T = (en, id) => tr(L(en, id));
export const fmt = (v, digits = 2) => num(Number(v.toFixed(digits)) || 0, digits);
export const range = (key, label, min, max, step, value, unit = '') =>
  ({ key, label, min, max, step, value, format: v => (v + ' ' + unit).trim() });
export const choice = (key, label, items) => ({
  key, label, value: Object.keys(items)[0],
  options: Object.entries(items).map(([value, label]) => ({ value, label })),
});
export const column = (key, label, digits = 2) => ({
  key, label, format: v => typeof v === 'number' ? v.toFixed(digits) : v,
});
export const blue = '#6ddaff', gold = '#ffd479', mint = '#65e7b1', rose = '#ff93a5';
export const ink = '#e4efff', faint = '#8ea8c6', grid = '#29415e';

export function drawing(ctx, w, h) {
  const line = (points, color = faint, width = 2, dash = []) => {
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash);
    ctx.beginPath();
    points.forEach(([x,y], i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
    ctx.stroke(); ctx.setLineDash([]);
  };
  const arrow = (x, y, u, v, color = ink, width = 2.5) => {
    const length = Math.hypot(u-x,v-y);
    if (length < 0.01) return;
    const a = Math.atan2(v-y,u-x), size = Math.min(9,length/2);
    line([[x,y],[u,v]],color,width);
    line([a-0.48,null,a+0.48].map(t => t === null ? [u,v] :
      [u-size*Math.cos(t),v-size*Math.sin(t)]),color,width);
  };
  function dot(x,y,r,fill,stroke,width=2) {
    ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2);
    if (fill) { ctx.fillStyle=fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle=stroke; ctx.lineWidth=width; ctx.stroke(); }
  }
  function box(x,y,width,height,fill,r=6) {
    ctx.beginPath(); ctx.roundRect(x,y,width,height,r); ctx.fillStyle=fill; ctx.fill();
  }
  function label(text,x,y,color=ink,align='center',size=16) {
    ctx.textAlign=align; ctx.textBaseline='middle';
    ctx.font='600 '+size+'px system-ui, sans-serif'; ctx.fillStyle=color;
    ctx.fillText(text,x,y);
  }
  return { ctx,w,h,line,arrow,dot,box,label };
}

// The time control scrubs the same analytic solution used by playback and Record.
// Repainting depends only on controls, playback or a canvas resize.
// `limit(state, key)` keeps two controls consistent: it returns the values to change after `key` has moved.
// `timeline.visible(state)` hides the film controls in a part of the lab where nothing moves.
// `drag` makes a part of the picture movable: `handle(state, result, w, h)` gives { x, y, label } or nothing, and
// `move(x, y, state, w, h)` the new values. They go through the controls, so the range and step stay the same.
// A list of such objects gives several movable parts. `sideways: true` leaves a finger that moves up or down to the page.
// `live: true` is for a flow that never ends: `draw` gets the seconds that have passed as its fourth argument, and there is a
// Pause button. With reduced motion it starts as a still picture.
export function experiment(root, { id, fields, model, draw, describe, note, lab, timeline, live, limit, drag }) {
  const picture=document.createElement('div'), controls=document.createElement('div');
  controls.className='sim-controls'; root.append(picture,controls);
  const cv=createCanvas(picture,{aspect: width => Math.min(1.56, width/380)});
  cv.canvas.setAttribute('role','img');
  const state=Object.fromEntries(fields.map(f=>[f.key,f.value]));
  let dirty=true, lastSize=-1, playing=false, time=timeline?.initial ?? 0;
  let scrub, play, film, beat=2;
  const pause=()=>{ playing=false; if (play) play.label=L('Play','Putar'); };
  const seek=v=>{ time=v; if (scrub) scrub.value=v; dirty=true; };
  let motionRow, animate=!!live;
  function syncMotion() {
    if (typeof live!=='function') return;
    animate=live(state);
    motionRow.style.display=animate?'':'none';
  }
  const inputs=fields.map(field=>{
    const update=value=>{
      state[field.key]=value;
      if (timeline && !timeline.keep?.includes(field.key)) { pause(); seek(timeline.initial ?? 0); }
      const changes=limit?.(state,field.key) ?? {};
      fields.forEach((f,i)=>{ if (f.key in changes) { state[f.key]=changes[f.key]; inputs[i].value=changes[f.key]; } });
      syncMotion();
      dirty=true;
    };
    return field.options ? select({...field,key:field.paramKey ?? field.key,onChange:update}) : slider({...field,key:field.paramKey ?? field.key,onInput:update});
  });
  if (timeline) {
    scrub=slider({key:'progress',label:timeline.label ?? L('Progress','Kemajuan'),min:0,max:100,
      step:timeline.step ?? 0.1,value:time,format:timeline.format ?? (v=>v.toFixed(1)+'%'),onInput:v=>{pause();seek(v);}});
    play=button({label:L('Play','Putar'),primary:true,onClick:()=>{
      if (playing) return pause();
      if (time>=100) seek(0);
      playing=true; play.label=L('Pause','Jeda');
    }});
    film=[row(play,button({label:L('Rewind','Kembali ke awal'),onClick:()=>{pause();seek(0);}})),scrub.el];
    controls.append(...film);
  }
  // A particle inset can be hidden. Leave its motion control and clock idle then.
  if (live) {
    playing=!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const text=()=>playing?L('Pause','Jeda'):L('Play','Putar');
    play=button({label:text(),onClick:()=>{ playing=!playing; play.label=text(); }});
    motionRow=row(play);
    controls.append(motionRow);
    syncMotion();
  }
  for (const input of inputs) controls.append(input.el);
  const hint=document.createElement('p');
  hint.style.cssText='font-size:0.94rem;line-height:1.48;margin:0';
  controls.append(hint);
  const snapshot=()=>model(state,time/100);
  const panel=labPanel({...lab,filename:id+'.csv',source:()=>lab.measure(state,snapshot())});
  controls.append(panel.el);
  const parts=drag ? [drag].flat() : [];
  const grips=()=>parts.map((part,i)=>({id:'grip'+i,...part.handle(state,snapshot(),cv.width,cv.height)})).filter(at=>'x' in at);
  const handle=drag && dragHandle(cv.canvas,{
    hitTest(x,y) {
      const far=at=>Math.hypot(at.x-x,at.y-y);
      return grips().filter(at=>far(at)<26).sort((a,b)=>far(a)-far(b))[0]?.id ?? null;
    },
    handles:grips,
    sideways:parts.some(part=>part.sideways),
    onDrag(id,x,y) {
      const changes=parts[Number(id.slice(4))].move(x,y,state,cv.width,cv.height);
      fields.forEach((f,i)=>{ if (f.key in changes) inputs[i].apply(changes[f.key]); });
    },
    keyStep:8,
  });
  function render() {
    const result=snapshot(), {ctx,width:w,height:h}=cv;
    ctx.save();
    const bg=ctx.createLinearGradient(0,0,0,h);
    bg.addColorStop(0,'#11263e'); bg.addColorStop(1,'#091321');
    ctx.fillStyle=bg; ctx.fillRect(0,0,w,h); ctx.lineCap='round'; ctx.lineJoin='round';
    fields.forEach((field,i)=>{ if (field.visible) inputs[i].el.style.display=field.visible(state)?'':'none'; });
    if (timeline?.visible) for (const el of film) el.style.display=timeline.visible(state)?'':'none';
    draw(drawing(ctx,w,h),state,result,beat);
    ctx.restore();
    const lines=describe(state,result), name=[tr(lab.title),...lines.map(l=>l[0])].join('. ');
    const text=tr(typeof note==='function'?note(state):note);
    if (hint.textContent!==text) hint.textContent=text;
    if (cv.canvas.getAttribute('aria-label')!==name) cv.canvas.setAttribute('aria-label',name);
    cv.readout(0,0,1500,lines.length*24);
    ctx.textAlign='left'; ctx.font='600 15px system-ui';
    lines.forEach(([s,color=ink],i)=>{ctx.fillStyle=color;ctx.fillText(s,4,15+i*24);});
    dirty=false; lastSize=cv.resizes;
  }
  const clock=loop(dt=>{
    if (playing && live) {
      if (animate) { beat+=dt; dirty=true; }
    }
    else if (playing) {
      const seconds=typeof timeline.seconds==='function'?timeline.seconds(state):timeline.seconds;
      seek(Math.min(100,time+100*dt/seconds));
      if (time===100) pause();
    }
    if (dirty || cv.resizes!==lastSize) render();
  });
  render(); clock.start();
  return ()=>{clock.stop();handle?.destroy();cv.destroy();};
}
