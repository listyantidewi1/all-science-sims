import { optics } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, grid, faint } from '../../../lib/experiment.js';
import { tr } from '../../../i18n/index.js';

const modes={telescope:L('Telescope','Teropong bintang'),microscope:L('Microscope','Mikroskop'),loupe:L('Magnifier','Lup')};

function draw({ctx,w,h,line,arrow,dot,label},s,m) {
  const single=s.kind==='loupe',scope=s.kind==='telescope';
  const end=m.last+5;
  const X=x=>22+(w-44)*x/end;
  const extreme=Math.max(1.6,...m.rays.flatMap(r=>r.path.map(p=>Math.abs(p[1]))));
  const Y=y=>h/2-y*(h/2-85)/extreme;
  label(tr(modes[s.kind]),16,22,ink,'left');
  label('M = '+fmt(m.power)+'×',w-16,22,gold,'right');
  line([[12,Y(0)],[w-12,Y(0)]],faint,1.5,[6,5]);
  for(const x of single?[m.last]:[m.first,m.last]){
    ctx.beginPath();
    ctx.ellipse(X(x),h/2,8,h/2-70,0,0,Math.PI*2);
    ctx.fillStyle='#6ddaff42';ctx.fill();ctx.strokeStyle=blue;ctx.lineWidth=2;ctx.stroke();
    label(x===m.last?(single?T('Lens','Lensa'):T('Eyepiece','Okuler')):T('Objective','Objektif'),
      Math.max(52,Math.min(w-52,X(x))),51,blue,'center',14);
  }
  if(!scope) arrow(X(0),Y(0),X(0),Y(m.objectHeight),gold,4);
  const xF=X(m.last-s.eye);
  if(!single) {
    line([[xF,65],[xF,h-73]],grid,1.5,[5,4]);
    arrow(xF,Y(0),xF,Y(m.height),gold,4);
  }
  dot(xF,Y(0),4,gold);
  label('F',xF,h-60,gold);
  m.rays.forEach(({path},i)=>{
    const points=path.map(([x,y])=>[X(x),Y(y)]);
    const color=[mint,ink,rose][i];
    line(points,color,2.2);
    const [x,y]=points.at(-2), [u,v]=points.at(-1);
    arrow(x+(u-x)*0.6,y+(v-y)*0.6,u,v,color,2);
  });
  line([[X(m.first),h-34],[X(m.last),h-34]],faint,1);
  label(single?T('Object at F','Benda di F'):T('Lens spacing','Jarak lensa')+'  '+fmt(m.gap,1)+' cm',w/2,h-16,ink);
}
export function mount(root) {
  return experiment(root,{
    id:'optical-instruments',model:optics,draw,
    fields:[
      choice('kind',L('Instrument','Alat optik'),modes),
      range('eye',L('Eyepiece or loupe f','f okuler atau lup'),2,6,0.5,4,'cm'),
      { ...range('objective',L('Objective focal length','Fokus objektif'),10,25,1,20,'cm'),visible:s=>s.kind==='telescope' },
      { ...range('micro',L('Microscope objective','Objektif mikroskop'),2,5,0.2,4,'cm'),visible:s=>s.kind==='microscope' },
    ],
    describe:(s,m)=>[
      [T('Angular magnification','Perbesaran sudut')+' = '+fmt(m.power)+'× · '+(m.power<0?T('inverted','terbalik'):T('upright','tegak')),gold],
      [s.kind==='loupe'?T('One lens','Satu lensa'):T('Objective focal length','Fokus objektif')+' = '+fmt(m.f,1)+' cm',blue],
      [s.kind==='telescope'?T('Distant object','Benda jauh'):T('Object distance','Jarak benda')+' = '+fmt(m.object)+' cm'],
      [T('Final image at infinity · relaxed eye','Bayangan akhir di tak hingga · mata tidak berakomodasi'),mint],
    ],
    note:s=>L('Thin lenses and small angles. Vertical scale is enlarged. F marks the front focus of the last lens. '+({
      telescope:'Objective setting gives f in cm. Parallel incoming rays come from a distant point.',
      microscope:'The object adjusts to put the intermediate image 16 cm beyond the objective. Reference near point 25 cm.',
      loupe:'The object sits one focal length from the lens. Reference near point 25 cm.',
    })[s.kind],
    'Lensa tipis dan sudut kecil. Skala vertikal diperbesar. F menandai fokus depan lensa terakhir. '+({
      telescope:'Setelan objektif menyatakan f dalam cm. Sinar sejajar datang dari satu titik yang jauh.',
      microscope:'Posisi benda disesuaikan agar bayangan antara berjarak 16 cm dari objektif. Titik dekat acuan 25 cm.',
      loupe:'Jarak benda sama dengan jarak fokus. Titik dekat acuan 25 cm.',
    })[s.kind]),
    lab:{
      title:L('Changing the eyepiece','Mengganti okuler'),
      predict:L('If you double the eyepiece focal length, how will the angular size change?','Jika jarak fokus okuler kamu lipatgandakan, bagaimana ukuran sudutnya?'),
      procedure:[
        L('Choose Telescope. Set the objective to 20 cm.','Pilih Teropong bintang. Atur objektif ke 20 cm.'),
        L('Record with eyepiece focal lengths 2, 3, 4, 5 and 6 cm.','Catat dengan jarak fokus okuler 2, 3, 4, 5 dan 6 cm.'),
      ],
      columns:[column('eye',L('Eyepiece (cm)','Okuler (cm)')),column('gap',L('Spacing (cm)','Jarak (cm)')),column('power','M (×)')],
      graph:{x:'eye',y:'power'},measure:(s,m)=>({eye:s.eye,gap:m.gap,power:m.power}),
      conclude:L('Compare 2 cm with 4 cm and 3 cm with 6 cm. What does the sign of M tell you?','Bandingkan 2 cm dengan 4 cm lalu 3 cm dengan 6 cm. Apa arti tanda M?'),
    },
  });
}
