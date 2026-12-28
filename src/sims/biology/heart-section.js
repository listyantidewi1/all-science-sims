// Frontal section in a 200 × 200 drawing. The patient's right is on our left.
// The two outlets are separated slightly so a travelling probe stays visible.
export const chambers = {
  ra: 'M76 94 C85 65 68 36 41 46 C12 55 19 98 40 103 L66 102 Z',
  la: 'M124 94 C115 68 132 37 159 49 C183 58 181 95 158 102 H136 Z',
  rv: 'M38 101 H67 Q76 112 81 97 L94 95 V137 Q93 154 109 173 C73 162 37 143 38 101Z',
  lv: 'M106 94 H119 Q124 114 137 102 L158 101 C169 119 153 166 140 175 Q113 167 107 139Z',
};

export function section(ctx, { active = '', filling = false, ejecting = false, electrical = false } = {}) {
  function paint(d, fill, stroke, width = 1) {
    const p = new Path2D(d);
    if (fill) { ctx.fillStyle = fill; ctx.fill(p); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(p); }
  }
  const muscle = ctx.createLinearGradient(20,60,175,145);
  ['#92314a','#ff9991','#c55263','#8a2f47'].forEach((c,i)=>muscle.addColorStop(i/3,c));
  ctx.save();
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  paint('M25 91 C-6 34 63 11 84 54 Q100 77 119 54 C144 15 205 50 177 97 C198 117 170 192 145 193 C109 195 18 158 25 91Z',muscle,'#ffb0a1',2);
  for (const [id,d] of Object.entries(chambers)) {
    const lit = active === id || (electrical && active === id[1]);
    const dark = id[0] === 'r';
    const g = ctx.createLinearGradient(0, id[1]==='a'?46:96, 0, id[1]==='a'?105:175);
    g.addColorStop(0,lit?'#ffc464':dark?'#89283e':'#ec5060');
    g.addColorStop(1,lit?'#ce5230':dark?'#45142c':'#8c152f');
    paint(d,g,lit?'#ffe7a4':'#74263b',lit?2.5:1);
  }
  // Chordae, muscular septum and the thicker outer wall of the left ventricle.
  paint('M46 112 L59 136 L65 112 M137 113 L130 143 L153 113 M68 146 Q82 156 89 157 M170 114 Q170 143 154 165',null,'#ffbdac8a',2);
  for (const [x,color] of [[112,'#ef5664'],[88,'#952640']]) {
    const d='M'+x+' 108 V29';
    paint(d,null,'#f08b88',18); paint(d,null,color,12);
    paint('M'+(x-4)+' 92 V35',null,'#ffe7cd66',2);
    if (ejecting) paint('M'+(x-7)+' 94 v-10 M'+(x+7)+' 94 v-10',null,'#ffe2bf',3);
    else paint('M'+(x-7)+' 94 q7 -7 14 0',null,'#ffe2bf',3);
  }
  for (const x of [53,147]) {
    const d = filling ? 'M'+(x-14)+' 101 q6 6 5 14 M'+(x+14)+' 101 q-6 6 -5 14'
      : 'M'+(x-14)+' 101 q7 -5 14 2 q7 -7 14 -2';
    paint(d,null,'#ffedc6',3);
  }
  ctx.restore();
}
