import { probe, who, locate } from './model.js';
import { experiment, L, T, fmt, choice, column, blue, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';

const PERSONS = { healthy: L('a healthy adult', 'orang dewasa sehat'), narrow: L('narrowed small arteries', 'arteri kecil menyempit'), blocked: L('a blocked heart artery', 'arteri jantung tersumbat'), x: L('patient X', 'pasien X') };
const SHORT = { rest: L('healthy, rest', 'sehat, istirahat'), run: L('healthy, running', 'sehat, berlari'), narrow: L('narrowed', 'menyempit'), blocked: L('blocked', 'tersumbat'), x: 'X' };
const NAMES = { veins: L('great veins', 'vena besar'), ra: L('right atrium', 'serambi kanan'), rv: L('right ventricle', 'bilik kanan'), pa: L('artery to the lungs', 'arteri ke paru-paru'), lungs: L('lungs', 'paru-paru'), pv: L('veins from the lungs', 'vena dari paru-paru'), la: L('left atrium', 'serambi kiri'), lv: L('left ventricle', 'bilik kiri'), aorta: L('aorta', 'aorta'), body: L('body', 'tubuh') };
const say = (v) => typeof v === 'string' ? v : T(v.en, v.id), whole = (v) => fmt(v, 0), pressure = (p) => p.map(whole).join(' / ');
// The path of each place in shares of the picture. The heart is seen from the front, so its right side is on the left.
const WAY = {
  veins: [[0.2, 0.89], [0.08, 0.89], [0.08, 0.42], [0.36, 0.42]], ra: [[0.36, 0.42], [0.36, 0.51]], rv: [[0.36, 0.51], [0.36, 0.65], [0.43, 0.58], [0.455, 0.58]], pa: [[0.455, 0.58], [0.477, 0.58], [0.477, 0.28], [0.22, 0.28], [0.22, 0.12], [0.32, 0.12]], lungs: [[0.32, 0.12], [0.68, 0.12]],
  pv: [[0.68, 0.12], [0.78, 0.12], [0.78, 0.42], [0.64, 0.42]], la: [[0.64, 0.42], [0.64, 0.51]], lv: [[0.64, 0.51], [0.64, 0.65], [0.57, 0.58], [0.545, 0.58]], aorta: [[0.545, 0.58], [0.523, 0.58], [0.523, 0.28], [0.92, 0.28], [0.92, 0.89], [0.8, 0.89]], body: [[0.8, 0.89], [0.2, 0.89]],
};
const shade = (percent) => { const k = Math.max(0, Math.min(1, (percent - 30) / 68)); return `rgb(${Math.round(92 + 138 * k)},${Math.round(20 + 44 * k)},${Math.round(40 + 32 * k)})`; };
function along(points, share, w, h) {
  const p = points.map(([x, y]) => [x * w, y * h]), long = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])); let left = share * long.reduce((a, b) => a + b, 0);
  for (let i = 0; i < long.length; i++) { if (left <= long[i] || i === long.length - 1) { const k = Math.min(1, left / long[i]); return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k]; } left -= long[i]; }
}
function body({ ctx, w, h, line, dot, box, label }, s, r, f) {
  const pipe = Math.max(9, w * 0.022), at = (place) => WAY[place].map(([x, y]) => [x * w, y * h]), colour = 'rgba(142,168,198,0.32)';
  box(w * 0.27, h * 0.04, w * 0.46, h * 0.17, 'rgba(109,218,255,0.12)', 20); label(T('LUNGS', 'PARU-PARU'), w / 2, h * 0.175, faint, 'center', 13);
  box(w * 0.16, h * 0.82, w * 0.68, h * 0.15, 'rgba(255,212,121,0.1)', 20); label(T('BODY', 'TUBUH'), w / 2, h * 0.84 + 6, faint, 'center', 13);
  for (const place of ['veins', 'pa', 'lungs', 'pv', 'aorta', 'body']) line(at(place), colour, pipe);
  // The heart: two halves with a wall between them; the left ventricle has the thicker wall.
  const top = h * 0.35, middle = h * 0.505, low = h * 0.73, wide = w * 0.15, wall = [5, 13].map((v) => v * Math.max(1, w / 500));
  for (const [x, right] of [[0.38, true], [0.62, false]]) {
    ctx.fillStyle = '#7d2f3b'; ctx.beginPath(); ctx.roundRect(x * w - wide / 2 - (right ? wall[0] : 0), top - 5, wide + (right ? wall[0] : wall[1]), low - top + (right ? wall[0] : wall[1]) + 5, 16); ctx.fill();
    ctx.fillStyle = '#152c44'; ctx.beginPath(); ctx.roundRect(x * w - wide / 2 + 3, top, wide - 6, middle - top - 3, 9); ctx.fill(); ctx.beginPath(); ctx.roundRect(x * w - wide / 2 + 3, middle + 3, wide - 6, low - middle - 3, 9); ctx.fill();
  }
  if (s.person === 'blocked') { ctx.strokeStyle = gold; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(w * 0.71, h * 0.5); ctx.quadraticCurveTo(w * 0.725, h * 0.64, w * 0.66, h * 0.752); ctx.stroke(); dot(w * 0.714, h * 0.59, 7, gold); }
  for (const place of ['ra', 'rv', 'la', 'lv']) line(at(place), colour, pipe * 0.7);
  if (s.person === 'narrow') for (const [x, y] of [[0.8, 0.89], [0.72, 0.89]]) line([[x * w, y * h - pipe], [x * w, y * h + pipe]], gold, 3, [pipe * 0.75, pipe * 0.5]);
  // Valves: the one that the drop is passing stands open.
  const d = pipe * 0.8, near = (from, to) => r.place === from && r.along > 0.55 || r.place === to && r.along < 0.35;
  const inner = (x, open) => { const k = open ? 0.95 : 0; for (const side of [-1, 1]) line([[x + side * d, middle], [x + side * d * k, middle + d * k]], ink, 3); };
  const exit = (x, way, open) => { const k = open ? 0.95 : 0; for (const side of [-1, 1]) line([[x, h * 0.58 + side * d], [x + way * d * k, h * 0.58 + side * d * k]], ink, 3); };
  inner(w * 0.36, near('ra', 'rv')); inner(w * 0.64, near('la', 'lv')); exit(w * 0.452, 1, near('rv', 'pa')); exit(w * 0.548, -1, near('lv', 'aorta'));
  // The trail behind the drop has the colour that the blood had there.
  let start = 0; const step = 1 / 160; let last = null;
  for (let k = 0; k <= f + 1e-9; k += step) { const here = locate(Math.min(k, f)), now = along(WAY[here.place], here.along, w, h); if (last) line([last, now], shade(probe(s, Math.min(k, f)).oxygen), pipe * 0.62); last = now; start = k; }
  const [x, y] = along(WAY[r.place], r.along, w, h); if (last && start < f) line([last, [x, y]], shade(r.oxygen), pipe * 0.62); dot(x, y, pipe * 0.75, shade(r.oxygen), '#ffffff', 3);
  const small = w < 480; label(T('right', 'kanan'), w * 0.38, low + (small ? 14 : 18), faint, 'center', 13); label(T('left', 'kiri'), w * 0.62, low + (small ? 22 : 30), faint, 'center', 13);
}

export function mount(root) {
  return experiment(root, {
    id: 'double-circulation',
    model: (s, f) => ({ ...probe(s, f), f }),
    draw: (g, s, r) => { body(g, s, r, r.f); },
    fields: [choice('person', L('Person', 'Orang'), PERSONS), { ...choice('doing', L('Doing', 'Kegiatan'), { rest: L('resting', 'istirahat'), run: L('running', 'berlari') }), visible: (s) => s.person === 'healthy' }],
    timeline: { seconds: 20, initial: 0, keep: ['person', 'doing'], label: L('Way of the drop', 'Perjalanan tetes darah') },
    describe: (s, r) => [[T('The drop is in: ', 'Tetes berada di: ') + say(NAMES[r.place]), mint], [T('Pressure: ', 'Tekanan: ') + pressure(r.pressure) + ' mmHg', gold], [T('Oxygen load: ', 'Muatan oksigen: ') + whole(r.oxygen) + '%', rose], [T('Blood flow here: ', 'Aliran darah di sini: ') + fmt(r.flow, 1) + ' L/' + T('min', 'menit'), blue], [T('Pulse: ', 'Denyut: ') + r.pulse + '/' + T('min', 'menit'), ink]],
    note: L('A probe travels with one drop of blood. Two pressures are the highest and the lowest during one beat. The oxygen load is the share of the haemoglobin that carries oxygen. The values are typical, not those of one person. Blood is never blue: it is dark red with little oxygen.', 'Sebuah alat ukur ikut dengan satu tetes darah. Dua angka tekanan adalah yang tertinggi dan terendah dalam satu denyut. Muatan oksigen adalah bagian hemoglobin yang membawa oksigen. Nilainya umum, bukan milik satu orang. Darah tidak pernah biru: darah miskin oksigen berwarna merah tua.'),
    lab: {
      title: L('Travelling with a drop of blood', 'Ikut dengan setetes darah'),
      predict: L('How many times does a drop pass through the heart before it is back where it started? Where will its oxygen load change?', 'Berapa kali setetes darah melewati jantung sebelum kembali ke tempat semula? Di mana muatan oksigennya berubah?'),
      procedure: [
        L('Healthy adult, resting: stop the drop in each of the four heart chambers, in the artery to the lungs and in the aorta. Record each. Where does the oxygen load change?', 'Orang sehat, istirahat: hentikan tetes di keempat ruang jantung, di arteri ke paru-paru, dan di aorta. Catat masing-masing. Di mana muatan oksigen berubah?'),
        L('Compare the two ventricles. Which one needs the thicker wall? Compare also the flow to the lungs with the flow to the body.', 'Bandingkan kedua bilik. Mana yang memerlukan dinding lebih tebal? Bandingkan juga aliran ke paru-paru dengan aliran ke tubuh.'),
        L('Blood per beat = flow ÷ pulse. Calculate it in the aorta for resting and for running. Record also the oxygen load in the great veins.', 'Darah per denyut = aliran ÷ denyut. Hitung di aorta untuk istirahat dan berlari. Catat juga muatan oksigen di vena besar.'),
        L('Record the aorta of the person with narrowed arteries and of the person with a blocked heart artery. Which number changed most in each?', 'Catat aorta orang dengan arteri menyempit dan orang dengan arteri jantung tersumbat. Angka mana yang paling berubah pada masing-masing?'),
        L('Patient X is always tired. Follow the drop slowly from the veins to the lungs and record every place. What is wrong, and where?', 'Pasien X selalu lelah. Ikuti tetes perlahan dari vena sampai paru-paru dan catat setiap tempat. Apa yang salah, dan di mana?'),
      ],
      columns: [{ ...column('name', L('Person', 'Orang')), format: String }, { ...column('place', L('Place', 'Tempat')), format: String }, { ...column('pressure', L('Pressure (mmHg)', 'Tekanan (mmHg)')), format: String }, { ...column('oxygen', L('Oxygen load (%)', 'Muatan oksigen (%)')), format: whole }, { ...column('flow', L('Flow (L/min)', 'Aliran (L/menit)')), format: (v) => fmt(v, 1) }, { ...column('pulse', L('Pulse (1/min)', 'Denyut (1/menit)')), format: String }],
      graph: false,
      measure: (s, r) => ({ name: say(SHORT[who(s)]), place: say(NAMES[r.place]), pressure: pressure(r.pressure), oxygen: r.oxygen, flow: r.flow, pulse: r.pulse }),
      conclude: L('Why is it useful that blood passes the heart twice on each round? Use the pressures and the oxygen loads you measured.', 'Mengapa berguna bahwa darah melewati jantung dua kali pada setiap putaran? Gunakan tekanan dan muatan oksigen yang kamu ukur.'),
    },
  });
}
