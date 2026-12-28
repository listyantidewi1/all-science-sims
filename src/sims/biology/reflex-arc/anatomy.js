import { oval, linear } from '../../../lib/apparatus.js';

const point = (x,y) => ({x,y});
const elbow = point(174,171);
const bend = level => -1.02*level;

// The same moving landmarks define the drawing and the pulse paths.
// Path lengths for timing come from the lab model, never from these pixels.
export function geometry(knee,level) {
  const brainIn = point(51,54);
  const synapse = point(60,knee?152:133);
  const motorCell = knee?synapse:point(60,162);
  const angle = bend(level);
  const forearm = (x,y) => point(elbow.x+x*Math.cos(angle)-y*Math.sin(angle),
    elbow.y+x*Math.sin(angle)+y*Math.cos(angle));
  const receptor = knee?point(174,139):forearm(120,70);
  const effector = knee?point(156,150):point(176,121);
  return {
    brainIn, synapse, motorCell, receptor, effector,
    sensory: [receptor,...(knee?[point(138,130)]:[forearm(83,56),forearm(37,32),
      point(163,176),point(147,123)]),point(96,123),point(77,131),synapse],
    inter: knee?null:[synapse,point(49,147),motorCell],
    motor: [motorCell,point(78,171),point(105,171),...(knee?[]:[point(133,153)]),effector],
    ascend: [synapse,point(42,122),point(42,71),brainIn],
    descend: [brainIn,point(59,72),point(59,114),point(68,142),motorCell],
  };
}

function shape(ctx,d,fill,edge='#582e36',width=1.4) {
  const path = new Path2D(d);
  if (fill) { ctx.fillStyle=fill; ctx.fill(path); }
  ctx.strokeStyle=edge; ctx.lineWidth=width; ctx.stroke(path);
}

function nervousSystem(ctx,showBrain) {
  const cord = linear(ctx,38,26,['#627790','#ebf0f6','#98aeca','#4a6180']);
  ctx.fillStyle=cord;
  ctx.fillRect(38,47,26,176);
  for(let y=79;y<224;y+=12) {
    shape(ctx,`M37 ${y} q14 4 28 0`,null,'#607995',2);
    shape(ctx,`M37 ${y+2} q14 4 28 0`,null,'#d6e0ed',1);
  }
  oval(ctx,51,148,38,37,'#b1c8d9','#e1e9f1');
  shape(ctx,'M51 142 C24 101 18 139 37 150 C13 178 42 183 51 155 C65 186 88 172 66 150 C91 116 65 119 51 142Z','#556684','#879eb3');
  oval(ctx,51,149,3,3,'#ecf3ff');
  const tissue = showBrain?'#ec92ae':'#899bb3';
  oval(ctx,32,59,18,14,tissue,'#773d5b');
  shape(ctx,'M18 56 C1 52 6 31 14 29 Q15 17 32 16 Q42 4 57 12 Q71 8 81 23 C101 30 93 57 80 58 Q64 69 50 55 Q27 52 18 56Z',
    linear(ctx,8,82,[showBrain?'#ba6388':'#74879b',tissue,showBrain?'#ffc4cf':'#b4c3d4']));
  shape(ctx,'M16 46 Q19 33 29 41 T44 37 M32 16 Q44 31 26 30 M57 12 Q61 23 49 26 T53 44 M83 47 Q73 40 65 49 M81 23 Q61 24 68 36',
    null,'#7d4267',2.5);
}

function leg(ctx,level,tap) {
  // Seat and thigh stay fixed as the lower leg extends about the knee.
  shape(ctx,'M121 184 H185 M131 187 V267 M176 186 V267',null,'#48647f',6);
  shape(ctx,'M114 176 Q110 183 117 188 H191 Q199 182 193 176Z','#365f83','#709bc6');
  const skin = linear(ctx,-18,42,['#a7604c','#e6a67b','#ffcf9b']);
  ctx.save();
  ctx.translate(214,156);
  ctx.rotate(-.83*level);
  shape(ctx,'M-18 -2 C-20 18 -28 26 -18 57 L-10 94 Q-17 111 -4 112 L32 112 Q40 109 34 102 L9 92 L15 46 Q24 0 16 -5Z',skin);
  shape(ctx,'M-6 9 L10 9 L3 91 L-2 91Z','#ffe6b9','#c99067');
  shape(ctx,'M15 0 L13 22',null,'#fff6de',6);
  ctx.restore();
  shape(ctx,'M115 121 C146 111 177 122 217 136 Q242 142 230 165 Q222 178 196 170 C166 164 132 187 114 168Z','#e6a77b');
  shape(ctx,'M130 159 Q173 151 206 151 L217 160 Q166 158 130 168Z','#ffe4b6','#c4825f');
  shape(ctx,`M125 140 Q174 ${105-8*level} 217 145 Q175 ${168+6*level} 125 140Z`,'#b44143','#862c3a');
  shape(ctx,'M133 139 Q175 123 209 143 M144 146 Q172 149 204 144',null,'#fc8e77',2);
  oval(ctx,225,151,6,10,'#fff1cf','#975945',-.23);
  shape(ctx,'M110 111 L139 116 L133 176 L111 172Z','#385170','#738cab');
  // The rubber face meets the tendon just below the patella, then clears the kick.
  ctx.save();
  ctx.translate(229+45*Math.min(1,2*(1-tap)),171-103*Math.max(0,1-2*tap));
  ctx.rotate(-.16*(1-tap));
  shape(ctx,'M21 2 L45 54',null,'#d69953',6);
  shape(ctx,'M1 -10 H10 L29 -5 V5 L10 10 H1Z','#9facbe','#cbe6f7');
  shape(ctx,'M0 -10 V10',null,'#d46161',6);
  ctx.restore();
}

function arm(ctx,level) {
  const skin = linear(ctx,136,64,['#a96149','#e3a478','#ffcc9f']);
  shape(ctx,'M135 91 C126 60 178 54 181 84 Q201 125 189 173 Q174 197 159 176Z',skin);
  shape(ctx,'M151 85 L160 82 L179 171 L168 173Z','#ffe5bb','#bb805c');
  shape(ctx,`M161 81 Q${205+14*level} 117 179 166 Q${151-12*level} 120 161 81Z`,'#ba4140');
  shape(ctx,'M166 94 Q181 114 178 150',null,'#ff9c7a',2);
  ctx.save();
  ctx.translate(elbow.x,elbow.y);
  ctx.rotate(bend(level));
  shape(ctx,'M-10 12 Q-22 -2 -1 -17 C32 -14 54 17 82 34 Q99 32 111 45 Q117 53 110 55 L123 64 Q128 72 118 73 L96 65 Q91 75 86 68 L76 57 Q37 44 -10 12Z',
    linear(ctx,0,107,['#df996d','#f5bc8f','#ecaa79']));
  shape(ctx,'M3 -5 L79 40 L75 47 L-1 6Z','#ffe3b2','#bf815e');
  shape(ctx,'M86 48 L110 55 M95 65 L88 59',null,'#9e5846');
  ctx.restore();
  shape(ctx,'M235 244 H335 V260 H235Z','#5f728a','#b8cce5');
  shape(ctx,'M242 244 H328',null,'#fd643d',6);
  shape(ctx,'M249 244 H320',null,'#ffbf66',2);
  oval(ctx,320,253,3,3,'#ff724c');
}

export function anatomy(ctx,knee,level,tap,showBrain) {
  ctx.lineCap='round';
  ctx.lineJoin='round';
  nervousSystem(ctx,showBrain);
  if(knee) leg(ctx,level,tap);
  else arm(ctx,level);
}
