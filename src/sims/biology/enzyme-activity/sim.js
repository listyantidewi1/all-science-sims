import { temperature, glass, oval } from '../apparatus.js';
import { tube, minute } from './model.js';
import { experiment, L, T, fmt, range, choice, column, gold, rose, ink, faint } from '../../../lib/experiment.js';

const say = (v) => T(v.en, v.id), none = '–', whole = (v) => fmt(v, 0), tenth = (v) => fmt(v, 1), is = (part) => (s) => s.part === part;
const NAMES = { pepsin: L('pepsin (stomach juice)', 'pepsin (getah lambung)'), trypsin: L('trypsin (small intestine)', 'tripsin (usus halus)'), amylase: L('amylase (saliva)', 'amilase (air liur)'), x: L('enzyme X', 'enzim X') };
const SHORT = { pepsin: L('pepsin', 'pepsin'), trypsin: L('trypsin', 'tripsin'), amylase: L('amylase', 'amilase'), x: L('enzyme X', 'enzim X') };
const EARLIER = { fresh: L('nothing', 'tidak ada'), ice: L('10 min in ice water', '10 menit di air es'), hot: L('10 min at 60 °C', '10 menit pada 60 °C'), boiled: L('10 min in boiling water', '10 menit di air mendidih') };
const POISONS = { none: L('none', 'tidak ada'), a: L('inhibitor A', 'inhibitor A'), b: L('inhibitor B', 'inhibitor B') };
const spot = (k, seed = 0) => [(k * 0.618034 + seed) % 1, (k * 0.7548777 + seed * 1.7 + (k * k * 0.137) % 1) % 1];

// The pocket stays on the local +x axis so bound symbols rotate with the protein.
let protein, key;
function symbols() {
  protein ??= new Path2D('M.9 -.47 Q1 -.92 .36 -.86 Q.03 -1.24 -.37 -.91 Q-.93 -.9 -.88 -.34 Q-1.26 .07 -.85 .36 Q-.78 .98 -.26 .85 Q.18 1.19 .5 .8 Q.99 .87 .93 .38 L.48 .34 Q-.14 0 .48 -.34Z');
  key ??= new Path2D('M.95 -.28 L.95 .28 L.49 .26 Q.05 0 .49 -.26Z');
}
function enzyme(ctx,x,y,q,turn,folded,full,foe) {
  ctx.save(); ctx.translate(x,y); ctx.rotate(turn); ctx.scale(q,q);
  if(folded) {
    const light=ctx.createRadialGradient(-.35,-.4,0,0,0,1.2);
    light.addColorStop(0,'#b4f1ff'); light.addColorStop(.55,'#479ee6'); light.addColorStop(1,'#245393');
    ctx.fillStyle=light; ctx.fill(protein); ctx.strokeStyle='#a5e3ff'; ctx.lineWidth=.065; ctx.stroke(protein);
    ctx.strokeStyle='#133c7255'; ctx.lineWidth=.1;
    ctx.beginPath(); ctx.moveTo(-.6,.05); ctx.quadraticCurveTo(-.65,.52,-.16,.42); ctx.stroke();
    if(full) { ctx.fillStyle=foe?rose:gold; ctx.fill(key); }
  } else {
    ctx.beginPath(); ctx.moveTo(-1,.1);
    ctx.bezierCurveTo(-.8,-1.5,.1,1.6,.2,.1);
    ctx.bezierCurveTo(.35,-1.1,.76,-.56,1,.6);
    ctx.strokeStyle='#86ccff'; ctx.lineWidth=.23; ctx.stroke();
  }
  ctx.restore();
}

function draw(g,s,r) {
  symbols();
  const {ctx,w,h,line,dot,label,box}=g;
  if(s.part==='where') {
    temperature(g,Math.max(22,w*.08),s.temp,100);
    const cx=Math.max(136,w*.385), half=Math.min(48,w*.086);
    const top=54, low=h-62, surface=h*.29;
    const tubePath=new Path2D();
    tubePath.moveTo(cx-half,top); tubePath.lineTo(cx-half,low-half);
    tubePath.arc(cx,low-half,half,Math.PI,0,true); tubePath.lineTo(cx+half,top);
    const cloud=Math.max(0,1-r.share/100);
    ctx.save(); ctx.clip(tubePath);
    // Keep the letter behind the sample. Cloudiness obscures it until digestion.
    box(cx-half,surface,2*half,low-surface,'#45768e',0);
    label('E',cx,h*.59,'#e2f6ff','center',half*1.45);
    ctx.fillStyle='rgba(215,225,218,'+cloud+')';
    ctx.fillRect(cx-half,surface,2*half,low-surface);
    for(let i=0;i<cloud*85;i++) {
      const [u,v]=spot(i,.83);
      dot(cx+(u*2-1)*half,surface+v*(low-surface),1+i%3*.52,'#fffee34d');
    }
    oval(ctx,cx,surface,half,5,'#a1c2ce','#e4f2fd');
    ctx.restore();
    glass(ctx,tubePath,cx,half);
    oval(ctx,cx,top,half+4,6,'#1f394f','#cdefff');
    line([[cx-half*.78,top+14],[cx-half*.78,low-half]],'#ffffff99',2.5);
    for(let j=0;j<9;j++) {
      const y=surface+15+j*(low-half-surface-23)/8;
      line([[cx+half-4,y],[cx+half-(j%2?9:15),y]],'#285272aa',1.5);
    }
    label('pH '+tenth(s.ph),cx,h-30,ink,'center',14);
    const mx=w*.748, my=h*.47, R=Math.max(1, Math.min(w-mx-12,mx-cx-half-10,h*.345));
    line([[cx+half*.43,h*.49],[mx-R,my]],'#8bc2d4',2,[4,4]);
    dot(mx,my,R+3,'#274669','#98c1dd',2);
    dot(mx,my,R,'#081929','#456690',2);
    const spots=[[-.55,-.45],[0,-.68],[.52,-.45],[-.72,.05],[-.24,-.12],[.24,-.12],[.72,.05],[-.45,.5],[.02,.38],[.48,.52]];
    const order=[4,8,1,6,3,9,0,5,7,2], good=Math.round(10*r.folded);
    spots.forEach(([u,v],i)=>enzyme(ctx,mx+u*R,my+v*R,R*.17,i*2.1,order.indexOf(i)<good));
    label(T('Magnified','Diperbesar'),mx,my-R-21,faint,'center',13);
    label(T('Folded','Terlipat')+' ≈ '+good+'/10',mx,my+R+22,ink,'center',13);
  } else {
    const mx=w*.5, my=h*.54, R=Math.min(w*.44,h*.41);
    dot(mx,my,R,'#0c1a2c','#7f9cbb',3);
    ctx.save(); ctx.beginPath(); ctx.arc(mx,my,R-2,0,Math.PI*2); ctx.clip();
    for (let k = 0; k < s.food * 3; k++) { const [u, v] = spot(k, 0.13), a = u * Math.PI * 2, d = Math.sqrt(v) * R * 0.97; dot(mx + d * Math.cos(a), my + d * Math.sin(a), 4, gold); }
    if (s.poison !== 'none') for (let k = 0; k < 22; k++) { const [u, v] = spot(k, 0.47), a = u * Math.PI * 2, d = Math.sqrt(v) * R * 0.95; dot(mx + d * Math.cos(a), my + d * Math.sin(a), 5, rose); }
    const q = R * 0.13, places = [[-0.5, -0.5], [0.05, -0.62], [0.55, -0.42], [-0.72, 0], [-0.15, -0.08], [0.42, 0.08], [-0.48, 0.5], [0.05, 0.5], [0.52, 0.55], [0.82, -0.02]];
    const foe = s.poison === 'none' ? 0 : s.poison === 'b' ? 6 : Math.round(10 * 12 / (16 + s.food)), busy = Math.round(10 * r.busy);
    places.forEach(([u, v], i) => { const x = mx + u * R, y = my + v * R; dot(x, y, q * 1.25, '#0c1a2c'); if (s.poison === 'a') enzyme(ctx,x, y, q, i * 2.1, true, i < busy || i >= 10 - foe, i >= 10 - foe && i >= busy ? 'a' : ''); else { enzyme(ctx,x, y, q, i * 2.1, true, (i * 7) % 10 < busy, ''); if (i < foe) dot(x - q * Math.cos(i * 2.1), y - q * Math.sin(i * 2.1), q * 0.36, rose); } });
    ctx.restore();
    dot(w*.08,24,5,gold);
    label(T('food','makanan'),w*.08+11,24,gold,'left',13);
    if (s.poison !== 'none') {
      dot(w*.56,24,5,rose);
      label(say(POISONS[s.poison]),w*.56+11,24,rose,'left',13);
    }
  }
}

export function mount(root) {
  return experiment(root, {
    id: 'enzyme-activity',
    fields: [
      choice('part', L('Experiment', 'Percobaan'), { where: L('temperature and pH', 'suhu dan pH'), food: L('food and inhibitors', 'makanan dan inhibitor') }),
      { ...choice('enzyme', L('Enzyme', 'Enzim'), NAMES), value: 'trypsin', visible: is('where') },
      { ...range('temp', L('Temperature (°C)', 'Suhu (°C)'), 0, 100, 1, 20), format: String, visible: is('where') },
      { ...range('ph', 'pH', 1, 12, 0.5, 8), format: tenth, visible: is('where') },
      { ...choice('before', L('Before the test', 'Sebelum percobaan'), EARLIER), visible: is('where') },
      { ...range('food', L('Food (mmol/L)', 'Makanan (mmol/L)'), 1, 40, 1, 4), format: String, visible: is('food') },
      { ...choice('poison', L('Added', 'Ditambahkan'), POISONS), visible: is('food') },
    ],
    timeline: { seconds: 10, initial: 0, visible: is('where'), keep: ['part', 'enzyme', 'temp', 'ph', 'before', 'food', 'poison'], label: L('Time: 10 minutes', 'Waktu: 10 menit') },
    model: (s, f) => (s.part === 'where' ? tube({ ...s, pH: s.ph }, f) : minute(s)),
    draw,
    describe: (s, r) => (s.part === 'where' ? [[T('Time: ', 'Waktu: ') + tenth(r.t) + ' min', ink], [T('Food digested: ', 'Makanan yang tercerna: ') + tenth(r.share) + '%', gold], [T('Folded enzymes (approx.) ', 'Enzim terlipat (perkiraan) ') + Math.round(r.folded*10) + '/10', ink]] : [[T('Product after 1 minute: ', 'Hasil setelah 1 menit: ') + tenth(r.made) + ' µmol/L', gold]]),
    note: (s) => (s.part === 'where'
      ? L('A little enzyme is mixed with cloudy food; the tube becomes clear as the food is digested, and the letter behind it appears. After you move the time you can change temperature, pH and enzyme: the picture shows what such a tube would look like after this time.', 'Sedikit enzim dicampur dengan makanan yang keruh; tabung menjadi jernih ketika makanan tercerna, dan huruf di belakangnya terlihat. Setelah menggeser waktu, kamu bisa mengubah suhu, pH, dan enzim: gambar menunjukkan keadaan tabung seperti itu setelah waktu tersebut.')
      : L('Trypsin at 37 °C and pH 8, always the same small amount. The meter measures the product of the first minute. Look for the gold food and pink inhibitor on the enlarged enzymes.', 'Tripsin pada 37 °C dan pH 8, selalu dengan jumlah kecil yang sama. Alat mengukur hasil pada menit pertama. Perhatikan makanan kuning dan inhibitor merah muda pada gambar enzim yang diperbesar.')),
    lab: {
      title: L('What enzymes need', 'Apa yang dibutuhkan enzim'),
      predict: L('Enzymes of our body work at 37 °C. Will a tube with trypsin digest faster at 37 °C or at 50 °C?', 'Enzim tubuh kita bekerja pada 37 °C. Apakah tabung berisi tripsin mencerna lebih cepat pada 37 °C atau pada 50 °C?'),
      procedure: [
        L('Trypsin, pH 8: move the time to 10% (1 minute). Record 0, 20, 37, 50, 60 and 80 °C. Repeat at 100% (10 minutes). Which temperature is best each time? Watch the enlarged enzymes.', 'Tripsin, pH 8: geser waktu ke 10% (1 menit). Catat 0, 20, 37, 50, 60, dan 80 °C. Ulangi pada 100% (10 menit). Suhu mana yang terbaik setiap kali? Perhatikan enzim yang diperbesar.'),
        L('At 37 °C and 50% (5 minutes): keep trypsin in ice water before the test, then in boiling water. Which one still works? What is the difference between cold and heat?', 'Pada 37 °C dan 50% (5 menit): simpan tripsin di air es sebelum percobaan, lalu di air mendidih. Mana yang masih bekerja? Apa perbedaan antara dingin dan panas?'),
        L('At 37 °C and 5 minutes find the best pH of pepsin, trypsin and amylase. Compare with the place where each works. What happens to pepsin that reaches the intestine (pH 8)?', 'Pada 37 °C dan 5 menit temukan pH terbaik untuk pepsin, tripsin, dan amilase. Bandingkan dengan tempat kerjanya. Apa yang terjadi pada pepsin yang sampai di usus (pH 8)?'),
        L('Enzyme X: find its best pH, and test it after 10 minutes at 60 °C. Does it come from blood, from a stomach or from washing powder?', 'Enzim X: temukan pH terbaiknya, dan uji setelah 10 menit pada 60 °C. Apakah berasal dari darah, dari lambung, atau dari deterjen?'),
        L('Food and inhibitors: record 1, 4, 16 and 40 mmol/L without inhibitor. Then add A and B at 4 and at 40. Which inhibitor can be beaten with more food?', 'Makanan dan inhibitor: catat 1, 4, 16, dan 40 mmol/L tanpa inhibitor. Lalu tambahkan A dan B pada 4 dan 40. Inhibitor mana yang dapat dikalahkan dengan lebih banyak makanan?'),
      ],
      columns: [['name', L('Enzyme', 'Enzim')], ['before', L('Before', 'Sebelumnya')], ['temp', L('Temperature (°C)', 'Suhu (°C)')], ['ph', 'pH', tenth], ['time', L('Minutes', 'Menit'), tenth], ['share', L('Digested (%)', 'Tercerna (%)'), tenth], ['food', L('Food (mmol/L)', 'Makanan (mmol/L)')], ['poison', L('Added', 'Ditambahkan')], ['made', L('Product (µmol/L)', 'Hasil (µmol/L)'), tenth]].map(([key, name, show = String]) => ({ ...column(key, name), format: (v) => (typeof v === 'number' ? show(v) : v) })),
      graph: { x: 'temp', y: 'share' },
      measure: (s, r) => (s.part === 'where' ? { name: say(SHORT[s.enzyme]), before: s.before === 'fresh' ? none : say(EARLIER[s.before]), temp: s.temp, ph: s.ph, time: r.t, share: r.share, food: none, poison: none, made: none } : { name: say(SHORT.trypsin), before: none, temp: 37, ph: 8, time: 1, share: none, food: s.food, poison: s.poison === 'none' ? none : s.poison.toUpperCase(), made: r.made }),
      conclude: L('Why is 37 °C a good temperature for our enzymes, although a test tube can be faster when it is warmer? Use your measurements.', 'Mengapa 37 °C suhu yang baik bagi enzim kita, padahal tabung reaksi bisa lebih cepat jika lebih hangat? Gunakan pengukuranmu.'),
    },
  });
}
