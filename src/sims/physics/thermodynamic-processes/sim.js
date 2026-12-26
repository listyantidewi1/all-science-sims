import { gas } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, grid, faint } from '../../../lib/experiment.js';
import { tr } from '../../../i18n/index.js';

const paths={
  isobaric:L('Isobaric · fixed pressure','Isobarik · tekanan tetap'),
  isochoric:L('Isochoric · fixed volume','Isokhorik · volume tetap'),
  isothermal:L('Isothermal · fixed temperature','Isotermal · suhu tetap'),
  adiabatic:L('Adiabatic · insulated','Adiabatik · terisolasi termal'),
};
function draw({w,h,ctx,line,box,label,dot,arrow},s,m) {
  const X=v=>50+(w-73)*v/22, Y=p=>h-66-(h-174)*p/300;
  label(T('Gas','Gas'),16,23,ink,'left');
  const x=72,end=w-18, piston=x+(end-x-15)*m.V/20;
  box(x,12,end-x,54,'#233e59');
  box(x,12,piston-x,54,m.T>300.01?'#733945':'#124b65');
  for(let i=0;i<24;i++) dot(x+6+(piston-x-12)*((i*17)%24)/23,20+(i%5)*9,2.4,m.T>300.01?rose:blue);
  line([[piston,39],[end,39]],faint,7);
  box(piston-3,10,8,58,ink,2);
  label('P (kPa)',12,88,blue,'left',15);
  label('V (L)',w-14,h-24,blue,'right',15);
  for(let p=0;p<=300;p+=100){
    line([[X(0),Y(p)],[X(22),Y(p)]],grid,1);
    label(String(p),39,Y(p),faint,'right',14);
  }
  for(let v=0;v<=20;v+=5){
    line([[X(v),Y(0)],[X(v),Y(300)]],grid,1);
    label(String(v),X(v),Y(0)+18,faint,'center',14);
  }
  line([[X(0),Y(300)],[X(0),Y(0)],[X(22),Y(0)]],faint,1.6);
  const trace=f=>Array.from({length:81},(_,i)=>{
    const {V,P}=gas(s,i*f/80);
    return [X(V),Y(P)];
  });
  const portion=s.path==='isochoric'?m.P/100:m.V/10;
  const fraction=s.target===100?0:(portion-1)/(s.target/100-1);
  const points=trace(fraction);
  ctx.beginPath(); ctx.moveTo(X(10),Y(0));
  for(const p of points) ctx.lineTo(...p);
  ctx.lineTo(X(m.V),Y(0)); ctx.closePath();
  ctx.fillStyle=m.W<0?'#ff93a536':'#65e7b136'; ctx.fill();
  line(trace(1),faint,2,[4,6]); line(points,blue,3);
  if(Math.hypot(points[0][0]-X(m.V),points[0][1]-Y(m.P))>36) arrow(...points[39],...points[44],gold,3);
  dot(X(10),Y(100),7,'#11263e',gold,2);
  dot(X(m.V),Y(m.P),5,blue);
  label(T('Start','Awal')+' ○',14,h-19,gold,'left',14);
  label(T('Area = |W|','Luas = |W|'),w/2,h-19,m.W<0?rose:mint,'center',14);
}

export function mount(root) {
  return experiment(root,{
    id:'thermodynamic-processes',model:gas,draw,
    timeline:{seconds:5,initial:100},
    fields:[choice('path',L('Process','Proses'),paths),range('target',L('Final V (P if isochoric)','V akhir (P jika isokhorik)'),50,200,10,200,'%')],
    describe:(s,m)=>[
      [tr(paths[s.path]),blue],
      ['P = '+fmt(m.P,1)+' kPa · V = '+fmt(m.V,1)+' L · T = '+fmt(m.T,1)+' K'],
      ['Q = '+fmt(m.Q,1)+' J · ΔU = '+fmt(m.dU,1)+' J · W = '+fmt(m.W,1)+' J',mint],
    ],
    note:L('A fixed amount of ideal gas, γ = 1.4. Slow reversible changes from 10 L, 100 kPa and 300 K. The target is a percentage of the initial value. Heat in and work by the gas are positive. Q = ΔU + W. Play retraces the path.',
      'Jumlah gas ideal tetap, γ = 1,4. Perubahan lambat dan reversibel dari 10 L, 100 kPa dan 300 K. Target berupa persentase nilai awal. Kalor masuk dan usaha oleh gas bertanda positif. Q = ΔU + W. Putar untuk menelusuri lintasan.'),
    lab:{
      title:L('Work along a path','Usaha sepanjang lintasan'),
      predict:L('At the same final volume, how will isothermal and adiabatic work compare?','Untuk volume akhir yang sama, bagaimana usaha pada proses isotermal dibandingkan dengan proses adiabatik?'),
      procedure:[
        L('Choose isothermal and 100% progress. Record targets of 50%, 100%, 150% and 200%.','Pilih isotermal dan kemajuan 100%. Catat target 50%, 100%, 150% dan 200%.'),
        L('Keep the target at 200%. Switch to adiabatic and record again.','Pertahankan target 200%. Pilih adiabatik lalu catat lagi.'),
      ],
      columns:[column('path',L('Process','Proses')),column('V','V (L)'),column('W','W (J)'),column('dU','ΔU (J)'),column('Q','Q (J)')],
      graph:{x:'V',y:'W'},
      measure:(s,m)=>({path:tr(paths[s.path]).split(' · ')[0],...m}),
      conclude:L('Compare the two 20 L rows. Use the areas and energy balances to explain the difference in work.','Bandingkan dua baris 20 L. Jelaskan selisih usaha dengan luas dan neraca energi.'),
    },
  });
}
