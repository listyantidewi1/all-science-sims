import { linear } from '../../lib/apparatus.js';
export { linear, glass, oval } from '../../lib/apparatus.js';

export function temperature({ctx,h,box,dot,label,line},x,temp,limit) {
  const top=54, bottom=h-75;
  const y=t=>bottom-(bottom-top)*t/limit;
  box(x-18,top-29,77,bottom-top+72,'#071526',14);
  box(x-8,top-12,16,bottom-top+22,linear(ctx,x-8,16,['#748fab','#edfaff','#90bad3']),7);
  const red='#ea5066';
  dot(x,bottom+11,14,red,'#cfeaff',3);
  // A flat liquid end aligns with the selected tick, including both limits.
  box(x-3,y(temp),6,bottom+10-y(temp),red,0);
  line([[x-5,top-6],[x-5,bottom-2]],'#ffffffcc',1.4);
  dot(x-5,bottom+8,3,'#ffffff88');
  for(let i=0;i<=limit;i+=5) {
    const major=i%(limit===60?10:20)===0;
    line([[x+12,y(i)],[x+(major?22:16),y(i)]],major?'#d6edff':'#819bba',1.5);
    if(major) label(String(i),x+26,y(i),'#d6edff','left',12);
  }
  line([[x-12,y(temp)],[x-9,y(temp)]],'#ff98a3',4);
  label(temp+' °C',x+19,h-17,'#ffb4bd','center',15);
}
