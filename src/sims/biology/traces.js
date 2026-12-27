import { faint, grid, ink } from '../../lib/experiment.js';
import { num } from '../../i18n/index.js';

// Separate scales keep units visible. Trace only observed samples and leave
// future space blank, with fixed axes so two runs can be compared fairly.
export function trace({line,dot,label,w,box}, result, {top,bottom,title,lo,hi,ticks,series,band}) {
  const x = t => 36 + (w-60)*t/(result.points.length-1);
  const y = v => bottom-(bottom-top)*(v-lo)/(hi-lo);
  label(title,12,top-21,ink,'left',14);
  if (band) box(x(band[0]),top,x(band[1])-x(band[0]),bottom-top,'#ffd47922',0);
  for(const v of [lo,(lo+hi)/2,hi]) {
    line([[x(0),y(v)],[w-24,y(v)]],grid,1);
    label(num(v,Number.isInteger(v)?0:1),29,y(v),faint,'right',12);
  }
  for(const t of ticks) {
    line([[x(t),top],[x(t),bottom]],grid,1);
    label(String(t),x(t),bottom+15,faint,'center',12);
  }
  line([[x(result.index),top],[x(result.index),bottom]],ink,1,[3,4]);
  for(const [k,color,dash] of series) {
    const path=result.points.slice(0,result.index+1).map((p,i)=>[x(i),y(p[k])]);
    line(path,color,2.5,dash);
    dot(...path.at(-1),4,color,ink,1);
  }
}
