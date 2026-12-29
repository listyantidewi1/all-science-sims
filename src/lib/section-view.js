import { createCanvas, loop } from './canvas.js';
import { button, row, toggle } from './controls.js';
import { oval } from './apparatus.js';

// Common drawing and playback for animated cross-sections. Coordinates are CSS pixels.
export function sectionView(root, aspect) {
  const stage = document.createElement('div'), controls = document.createElement('div');
  controls.className = 'sim-controls';
  root.append(stage, controls);
  const cv = createCanvas(stage, { aspect });
  const { ctx, canvas } = cv;
  canvas.setAttribute('role', 'img');
  let dirty = true, size = -1;
  function refresh() { dirty = true; }
  controls.addEventListener('input', refresh);
  controls.addEventListener('change', refresh);
  controls.addEventListener('click', refresh);

  function playback({ draw, advance, step, reset, stepLabel = { en:'Step', id:'Satu langkah' } }) {
    const clock = loop(dt => {
      if (running.value) advance(dt);
      else if (!dirty && size === cv.resizes) return;
      size = cv.resizes;
      dirty = false;
      draw();
    });
    const running = toggle({ label:{ en:'Running', id:'Berjalan' }, value:!clock.reduceMotion, onChange:refresh });
    const next = button({ label:stepLabel, onClick() { running.value = false; step(); } });
    const restart = button({ label:{ en:'Reset', id:'Atur ulang' }, onClick:reset });
    controls.append(row(running, next, restart));
    clock.start();
    return () => { clock.stop(); cv.destroy(); };
  }

  function rect(x,y,w,h,color) {
    ctx.fillStyle = color;
    ctx.fillRect(x,y,w,h);
  }
  function gradient(y,h,...colors) {
    const g = ctx.createLinearGradient(0,y,0,y+h);
    colors.forEach((c,i) => g.addColorStop(i/(colors.length-1),c));
    return g;
  }
  function path(points) {
    ctx.beginPath();
    for (const [x,y] of points) ctx.lineTo(x,y);
  }
  function poly(color,...points) {
    path(points);
    ctx.fillStyle = color;
    ctx.fill();
  }
  function line(color,width,...points) {
    path(points);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }
  function arrow(x,y,endX,endY,color='#fff',width=2) {
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(Math.atan2(endY-y,endX-x));
    const length = Math.hypot(endX-x,endY-y), head = Math.min(length*.45,3.4*width);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const [ink, weight] of [['#091427bb',width+2.5],[color,width]]) {
      line(ink,weight,[0,0],[length,0]);
      line(ink,weight,[length-head,-head*.65],[length,0],[length-head,head*.65]);
    }
    ctx.restore();
  }
  function label(text,x,y,color='#f5faff',align='center',size=13) {
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.font = '600 '+size+'px system-ui';
    ctx.fillText(text,x,y);
  }
  function dot(x,y,r,fill,stroke) { oval(ctx,x,y,r,r,fill,stroke); }
  function readout(...items) {
    cv.readout(0,0,cv.width,items.length*24);
    items.forEach((text,i) => label(text,6,14+i*24,'#e4efff','left',14));
  }
  function describe(text) {
    if (canvas.getAttribute('aria-label') !== text) canvas.setAttribute('aria-label',text);
  }
  return { cv,ctx,canvas,controls,refresh,playback,rect,gradient,poly,line,arrow,label,dot,readout,describe };
}
