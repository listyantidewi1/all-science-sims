import { breathe, pull, exchange, PEOPLE, SECONDS } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint, grid } from '../../../lib/experiment.js';

const PARTS = { jar: L('the bell jar model', 'model toples'), chest: L('a person at a spirometer', 'orang dengan spirometer'), sac: L('blood passing an air sac', 'darah yang melewati alveolus') };
const NAMES = { rest: L('resting', 'istirahat'), walking: L('walking', 'berjalan'), running: L('running', 'berlari'), x: L('patient X, in bed', 'pasien X, di tempat tidur') };
const say = (v) => T(v.en, v.id), whole = (v) => fmt(v, 0), signed = (v) => { const t = fmt(v, 1); return Number(v.toFixed(1)) > 0 ? '+' + t : t.replace('-', '−'); };

/** The jar with its two balloons. The sheet hangs down as far as it is pulled. */
const jarPlace = (w, h) => { const wide = w < 480 ? w * 0.56 : w * 0.4, x = w < 480 ? w * 0.06 : w * 0.14; return { x, wide, top: h * 0.2, bottom: h * 0.74, deep: h * 0.18, middle: x + wide / 2 }; };
function jar({ ctx, w, h, line, arrow, dot, box, label }, s, r) {
  const { x, wide, top, bottom, deep, middle } = jarPlace(w, h), low = bottom + deep * s.sheet / 40;
  ctx.beginPath(); ctx.moveTo(x, bottom); ctx.quadraticCurveTo(middle, 2 * low - bottom, x + wide, bottom); ctx.fillStyle = 'rgba(109,218,255,0.12)'; ctx.fill(); ctx.fillRect(x, top, wide, bottom - top);
  line([[x, bottom], [x, top], [middle - 9, top]], '#cfe6f5', 4); line([[middle + 9, top], [x + wide, top], [x + wide, bottom]], '#cfe6f5', 4);
  const fork = top + (bottom - top) * 0.2, arm = wide * 0.22, round = Math.min(wide * 0.1 + wide * 0.075 * r.entered / 200, wide * 0.2), tie = top + (bottom - top) * 0.36;
  line([[middle, top - h * 0.1], [middle, fork], [middle - arm, tie]], faint, 9); line([[middle, fork], [middle + arm, tie]], faint, 9);
  for (const side of [-1, 1]) { ctx.beginPath(); ctx.ellipse(middle + side * arm, tie + round * 1.25, round, round * 1.3, 0, 0, 2 * Math.PI); ctx.fillStyle = '#f58a97'; ctx.fill(); }
  if (s.tube === 'closed') { line([[middle - 12, top - h * 0.1], [middle + 12, top - h * 0.1]], rose, 7); label(T('closed', 'tertutup'), middle + 18, top - h * 0.1, rose, 'left', 14); }
  else label(T('open', 'terbuka'), middle + 14, top - h * 0.1, mint, 'left', 14);
  ctx.beginPath(); ctx.moveTo(x, bottom); ctx.quadraticCurveTo(middle, 2 * low - bottom, x + wide, bottom); ctx.strokeStyle = gold; ctx.lineWidth = 5; ctx.stroke(); dot(middle, low, 10, gold, '#0b1a2b', 2);
  // The gauge hangs on the tube of the balloons; its needle is upright when the pressure equals that of the room.
  const gx = w < 480 ? w * 0.81 : w * 0.77, gy = h * 0.46, size = w < 480 ? w * 0.14 : Math.min(w * 0.12, h * 0.2), turn = Math.max(-1, Math.min(1, r.pressure / 100)) * 1.25;
  dot(gx, gy, size, '#0b1a2b', faint, 3); for (const k of [-1, -0.5, 0, 0.5, 1]) line([[gx + size * 0.75 * Math.sin(k * 1.25), gy - size * 0.75 * Math.cos(k * 1.25)], [gx + size * 0.92 * Math.sin(k * 1.25), gy - size * 0.92 * Math.cos(k * 1.25)]], faint, 2);
  arrow(gx, gy, gx + size * 0.72 * Math.sin(turn), gy - size * 0.72 * Math.cos(turn), gold, 3); dot(gx, gy, 4, gold); label(T('pressure in', 'tekanan di'), gx, gy + size + 14, ink, 'center', 13); label(T('the balloons', 'dalam balon'), gx, gy + size + 30, ink, 'center', 13);
}
function chest({ ctx, line, arrow, label }, r, tidal, x, y, w, h) {
  const m = x + w / 2, swell = r.filled * tidal / 2000, half = w * (0.36 + 0.05 * swell), flat = h * (0.8 + 0.07 * swell), dome = h * (0.17 - 0.12 * swell);
  ctx.beginPath(); ctx.moveTo(m - half, y + flat); ctx.bezierCurveTo(m - half * 1.12, y + h * 0.35, m - half * 0.7, y + h * 0.14, m, y + h * 0.13); ctx.bezierCurveTo(m + half * 0.7, y + h * 0.14, m + half * 1.12, y + h * 0.35, m + half, y + flat); ctx.fillStyle = '#1d3651'; ctx.fill();
  line([[m, y - h * 0.02], [m, y + h * 0.3], [m - half * 0.35, y + h * 0.4]], faint, 8); line([[m, y + h * 0.3], [m + half * 0.35, y + h * 0.4]], faint, 8);
  for (const side of [-1, 1]) { const inner = m + side * half * 0.1, outer = m + side * half * 0.86, low = y + flat - 6; ctx.beginPath(); ctx.moveTo(inner, y + h * 0.34); ctx.quadraticCurveTo(m + side * half * 0.35, y + h * 0.16, m + side * half * 0.66, y + h * 0.36); ctx.quadraticCurveTo(outer, y + h * 0.55, outer, low); ctx.quadraticCurveTo(m + side * half * 0.5, low - dome * 0.9, inner, low - dome); ctx.closePath(); ctx.fillStyle = 'rgba(245,138,151,0.8)'; ctx.fill(); }
  ctx.beginPath(); ctx.moveTo(m - half, y + flat); ctx.quadraticCurveTo(m, y + flat - dome * 2, m + half, y + flat); ctx.strokeStyle = gold; ctx.lineWidth = 5; ctx.stroke(); label(T('diaphragm', 'diafragma'), m, y + flat + h * 0.09, gold, 'center', 13);
  if (Math.abs(r.flow) > 0.02) { const long = h * 0.11, a = m + 16; if (r.flow > 0) arrow(a, y - h * 0.03, a, y - h * 0.03 + long, blue, 4); else arrow(a, y - h * 0.03 + long, a, y - h * 0.03, rose, 4); }
}
function trace({ line, dot, label }, id, r, x, y, w, h) {
  const X = (t) => x + w * t / SECONDS, Y = (v) => y + h * (5000 - v) / 3000;
  for (let v = 2000; v <= 5000; v += 500) { line([[x, Y(v)], [x + w, Y(v)]], v % 1000 ? 'rgba(41,65,94,0.6)' : grid, 1); if (v % 1000 === 0) label(whole(v), x - 5, Y(v), faint, 'right', 12); }
  for (let t = 0; t <= SECONDS; t += 5) { line([[X(t), y], [X(t), y + h]], grid, 1); if (t % 10 === 0) label(String(t), X(t), y + h + 11, faint, 'center', 12); }
  label(T('air in the lungs (mL)', 'udara di paru-paru (mL)'), x, y - 12, faint, 'left', 13); label('s', x + w, y + h + 11, faint, 'right', 12);
  const points = []; for (let t = 0; t < r.t; t += 0.05) points.push([X(t), Y(breathe(id, t).volume)]); points.push([X(r.t), Y(r.volume)]); line(points, gold, 2.5); dot(X(r.t), Y(r.volume), 5, gold);
}
function sac({ ctx, w, h, dot, label, line }, way, r) {
  const x = w * 0.06, wide = w * 0.88, y = h * 0.66, thick = h * 0.17, m = w / 2;
  ctx.beginPath(); ctx.ellipse(m, h * 0.33, w * 0.4, h * 0.21, 0, 0, 2 * Math.PI); ctx.fillStyle = 'rgba(255,212,121,0.14)'; ctx.fill(); ctx.strokeStyle = gold; ctx.lineWidth = 3; ctx.stroke(); label(T('air sac', 'alveolus'), m, h * 0.2, gold, 'center', 15);
  const shade = ctx.createLinearGradient(x, 0, x + wide, 0); shade.addColorStop(0, '#6b1722'); shade.addColorStop(0.35, '#d3323f'); shade.addColorStop(1, '#e0424e'); ctx.fillStyle = shade; ctx.beginPath(); ctx.roundRect(x, y - thick / 2, wide, thick, thick / 2); ctx.fill();
  for (let i = 0; i < 12; i++) { dot(m + w * 0.32 * (((i * 0.618) % 1) * 2 - 1), h * (0.28 + 0.15 * ((i * 0.755) % 1)), 4, i % 4 ? blue : '#d8dee8'); }
  const u = x + thick / 2 + (wide - thick) * way; dot(u, y, thick * 0.42, 'rgba(255,255,255,0.12)', ink, 3); line([[u, y + thick * 0.45], [u, y + thick * 0.95]], ink, 2);
  label(T('from the heart', 'dari jantung'), x, y + thick * 0.95, faint, 'left', 13); label(T('back to the heart', 'kembali ke jantung'), x + wide, y + thick * 0.95, faint, 'right', 13);
  dot(w * 0.12, h * 0.94, 5, blue); label(T('oxygen', 'oksigen'), w * 0.12 + 10, h * 0.94, ink, 'left', 13); dot(w * 0.45, h * 0.94, 5, '#d8dee8'); label(T('carbon dioxide', 'karbon dioksida'), w * 0.45 + 10, h * 0.94, ink, 'left', 13);
}

export function mount(root) {
  const is = (part) => (s) => s.part === part, none = '–';
  return experiment(root, {
    id: 'breathing-lungs',
    model: (s, f) => s.part === 'jar' ? pull(s) : s.part === 'sac' ? exchange(s.way / 100) : breathe(s.person, f * SECONDS),
    draw(g, s, r) {
      const { w, h } = g;
      if (s.part === 'jar') jar(g, s, r); else if (s.part === 'sac') sac(g, s.way / 100, r);
      else if (w < 480) { chest(g, r, PEOPLE[s.person].tidal, w * 0.22, h * 0.05, w * 0.56, h * 0.48); trace(g, s.person, r, w * 0.13, h * 0.64, w * 0.83, h * 0.28); }
      else { chest(g, r, PEOPLE[s.person].tidal, w * 0.02, h * 0.1, w * 0.36, h * 0.78); trace(g, s.person, r, w * 0.47, h * 0.14, w * 0.5, h * 0.72); }
    },
    fields: [
      choice('part', L('Look at', 'Amati'), PARTS),
      { ...choice('tube', L('Tube of the jar', 'Pipa toples'), { open: L('open', 'terbuka'), closed: L('closed with a finger', 'ditutup dengan jari') }), visible: is('jar') },
      { ...range('sheet', L('Rubber sheet pulled down (mm)', 'Lembar karet ditarik ke bawah (mm)'), 0, 40, 1, 0), format: String, visible: is('jar') },
      { ...choice('person', L('Who is breathing', 'Siapa yang bernapas'), NAMES), visible: is('chest') },
      { ...range('way', L('Way along the air sac (%)', 'Jarak menyusuri alveolus (%)'), 0, 100, 5, 0), format: String, visible: is('sac') },
    ],
    timeline: { seconds: SECONDS, initial: 0, visible: is('chest'), keep: ['tube', 'sheet', 'way'], label: L('Film of 30 seconds', 'Film 30 detik') },
    drag: { handle: (s, r, w, h) => { if (s.part !== 'jar') return {}; const at = jarPlace(w, h); return { x: at.middle, y: at.bottom + at.deep * s.sheet / 40, label: L('Rubber sheet', 'Lembar karet') }; }, move: (x, y, s, w, h) => { const at = jarPlace(w, h); return { sheet: 40 * (y - at.bottom) / at.deep }; } },
    describe: (s, r) => s.part === 'jar' ? [[T('Air that came in: ', 'Udara yang masuk: ') + whole(r.entered) + ' mL', blue], [T('Pressure against the room: ', 'Tekanan terhadap ruangan: ') + signed(r.pressure) + ' hPa', gold]]
      : s.part === 'sac' ? [[T('Oxygen in 1 L of blood: ', 'Oksigen dalam 1 L darah: ') + whole(r.oxygen) + ' mL', blue], [T('Carbon dioxide in 1 L: ', 'Karbon dioksida dalam 1 L: ') + whole(r.carbon) + ' mL', ink]]
        : [[T('Time: ', 'Waktu: ') + fmt(r.t, 1) + ' s', faint], [T('Air in the lungs: ', 'Udara di paru-paru: ') + whole(r.volume) + ' mL', gold], [T('Pressure against outside: ', 'Tekanan terhadap luar: ') + signed(r.pressure) + ' hPa', ink]],
    note: (s) => ({
      jar: L('The jar stands for the ribcage, the balloons for the lungs and the sheet for the diaphragm. Drag the sheet or use the slider. The values are read when the air has come to rest. The air outside has 1013 hPa.', 'Toples mewakili rongga dada, balon mewakili paru-paru, dan lembar karet mewakili diafragma. Seret lembar itu atau pakai penggeser. Nilainya dibaca saat udara sudah tenang. Udara luar bertekanan 1013 hPa.'),
      chest: L('A spirometer writes down how much air is in the lungs. Play the film, count the breaths and move the time slider to the highest and the lowest point. The numbers are typical round values.', 'Spirometer mencatat banyaknya udara di paru-paru. Putar film, hitung napasnya, lalu geser waktu ke titik tertinggi dan terendah. Angkanya nilai bulat yang umum.'),
      sac: L('Follow one spot of blood along the wall of an air sac. Dark red blood carries less oxygen. The wall is thinner than a thousandth of a millimetre.', 'Ikuti satu titik darah menyusuri dinding alveolus. Darah merah tua membawa lebih sedikit oksigen. Dindingnya lebih tipis dari seperseribu milimeter.'),
    })[s.part],
    lab: {
      title: L('Measuring breath', 'Mengukur napas'),
      predict: L('When you run, do you breathe faster, deeper or both? How many times more air per minute do you expect?', 'Saat berlari, apakah kamu bernapas lebih cepat, lebih dalam, atau keduanya? Menurutmu berapa kali lebih banyak udara per menit?'),
      procedure: [
        L('Bell jar: record with the tube open at 0, 20 and 40 mm. Close the tube and do it again. What happens to the pressure when no air can come in?', 'Model toples: catat dengan pipa terbuka pada 0, 20, dan 40 mm. Tutup pipanya dan ulangi. Apa yang terjadi pada tekanan ketika udara tidak bisa masuk?'),
        L('Person, resting: play the film and count the breaths in 30 s. Record one lowest and one highest point. Calculate the air in one breath and in one minute.', 'Orang, istirahat: putar film dan hitung napas dalam 30 s. Catat satu titik terendah dan satu titik tertinggi. Hitung udara dalam satu napas dan dalam satu menit.'),
        L('Do the same with running. How many times more air moves in a minute?', 'Lakukan hal yang sama untuk berlari. Berapa kali lebih banyak udara bergerak dalam satu menit?'),
        L('Patient X breathes fast. Is it enough? In every breath the last 150 mL only fill the windpipe and never reach an air sac. Compare the fresh air per minute in the sacs with resting.', 'Pasien X bernapas cepat. Apakah itu cukup? Pada setiap napas, 150 mL terakhir hanya mengisi saluran napas dan tidak sampai ke alveolus. Bandingkan udara segar per menit di alveolus dengan keadaan istirahat.'),
        L('Air sac: record the blood at 0, 10, 30 and 100% of its way. How much oxygen does a litre of blood take with it?', 'Alveolus: catat darah pada 0, 10, 30, dan 100% jaraknya. Berapa banyak oksigen yang dibawa satu liter darah?'),
      ],
      columns: [{ ...column('name', L('What', 'Apa')), format: String }, { ...column('at', L('Where or when', 'Di mana atau kapan')), format: String }, ...[['volume', L('Air (mL)', 'Udara (mL)'), whole], ['pressure', L('Pressure (hPa)', 'Tekanan (hPa)'), signed], ['oxygen', L('Oxygen (mL/L)', 'Oksigen (mL/L)'), whole], ['carbon', L('Carbon dioxide (mL/L)', 'Karbon dioksida (mL/L)'), whole]].map(([key, name, show]) => ({ ...column(key, name), format: (v) => typeof v === 'number' ? show(v) : v }))],
      graph: false,
      measure: (s, r) => ({ volume: none, pressure: none, oxygen: none, carbon: none, ...(s.part === 'jar' ? { name: s.tube === 'open' ? T('jar, open', 'toples, terbuka') : T('jar, closed', 'toples, tertutup'), at: s.sheet + ' mm', volume: r.entered, pressure: r.pressure } : s.part === 'sac' ? { name: T('blood', 'darah'), at: s.way + ' %', oxygen: r.oxygen, carbon: r.carbon } : { name: say(NAMES[s.person]), at: fmt(r.t, 1) + ' s', volume: r.volume, pressure: r.pressure }) }),
      conclude: L('What pushes air into the lungs, and what decides how much fresh air reaches the air sacs in a minute? Use your measurements.', 'Apa yang mendorong udara masuk ke paru-paru, dan apa yang menentukan banyaknya udara segar yang sampai ke alveolus dalam satu menit? Gunakan pengukuranmu.'),
    },
  });
}
