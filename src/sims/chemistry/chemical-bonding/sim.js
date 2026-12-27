import { probe, EN, SAMPLES } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';

const NAMES = {
  nacl: L('sodium chloride, NaCl', 'natrium klorida, NaCl'), copper: L('copper, Cu', 'tembaga, Cu'), water: L('water, H₂O', 'air, H₂O'), mgo: L('magnesium oxide, MgO', 'magnesium oksida, MgO'), lif: L('lithium fluoride, LiF', 'litium fluorida, LiF'),
  sodium: L('sodium, Na', 'natrium, Na'), aluminium: L('aluminium, Al', 'aluminium, Al'), chlorine: L('chlorine, Cl₂', 'klorin, Cl₂'), hcl: L('hydrogen chloride, HCl', 'hidrogen klorida, HCl'), hf: L('hydrogen fluoride, HF', 'hidrogen fluorida, HF'),
  alcl3: L('aluminium chloride, AlCl₃', 'aluminium klorida, AlCl₃'), quartz: L('quartz, SiO₂', 'kuarsa, SiO₂'), x: L('X, a white powder', 'X, serbuk putih'), y: L('Y, silvery lumps', 'Y, bongkahan keperakan'),
};
const STATE = { solid: L('solid', 'padat'), liquid: L('liquid', 'cair'), gas: L('gas', 'gas') };
const say = (v) => T(v.en, v.id), known = (s) => !!SAMPLES[s.sample].a;
const shake = (i, k) => ((i * 0.754878 + k * 0.56984) % 1) * 2 - 1;

function bench({ line, dot, box, label, ctx }, r, x, y, w, h) {
  const m = x + w / 2, lamp = y + h * 0.16, top = y + h * 0.42, bottom = y + h * 0.88, half = Math.min(w * 0.3, 90), left = m - half * 0.5, right = m + half * 0.5;
  line([[left, bottom - 14], [left, lamp], [m - 15, lamp]], faint, 2.5); line([[m + 15, lamp], [right, lamp], [right, bottom - 14]], faint, 2.5);
  if (r.conducts) dot(m, lamp, 26, 'rgba(255,212,121,0.25)'); dot(m, lamp, 14, r.conducts ? gold : '#1d3048', ink); line([[m - 7, lamp + 7], [m + 7, lamp - 7]], r.conducts ? '#7a5a10' : faint, 1.5); line([[m - 7, lamp - 7], [m + 7, lamp + 7]], r.conducts ? '#7a5a10' : faint, 1.5);
  if (r.state === 'gas') for (let i = 0; i < 26; i++) dot(m + shake(i, 1) * (half - 8), (top + bottom) / 2 - 4 + shake(1, i) * (bottom - top - 24) / 2, 3, r.color);
  else { ctx.globalAlpha = 0.85; if (r.state === 'solid') { box(m - half * 0.78, top + (bottom - top) * 0.35, half * 1.56, (bottom - top) * 0.65 - 5, r.color, 4); } else box(m - half + 3, top + (bottom - top) * 0.45, half * 2 - 6, (bottom - top) * 0.55 - 3, r.color, 8); ctx.globalAlpha = 1; }
  for (const e of [left, right]) line([[e, top - 6], [e, bottom - 12]], '#39485c', 7);
  line([[m - half, top], [m - half, bottom], [m + half, bottom], [m + half, top]], ink, 3); label(say(STATE[r.state]), m, bottom + h * 0.07, ink, 'center', 15);
}

function particles({ line, dot, label, ctx }, r, x, y, w, h) {
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  const m = x + w / 2, loose = r.state === 'solid' ? 0 : r.state === 'liquid' ? 0.3 : 0;
  if (r.kind === 'between') { label(T('Between ions and molecules:', 'Di antara ion dan molekul:'), m, y + h * 0.42, ink, 'center', 14); label(T('no simple picture fits', 'tidak ada gambar sederhana yang cocok'), m, y + h * 0.42 + 22, ink, 'center', 14); ctx.restore(); return; }
  const cell = r.kind === 'molecules' || r.state === 'gas' ? 62 : 38, cols = Math.floor(w / cell), rows = Math.floor(h / cell), ox = x + (w - cols * cell) / 2, oy = y + (h - rows * cell) / 2, each = [];
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) if (r.state !== 'gas' || (i + j) % 2 === 0) each.push([ox + (i + 0.5 + loose * shake(i + 7 * j, 1)) * cell, oy + (j + 0.5 + loose * shake(1, i + 5 * j)) * cell, i, j]);
  const electron = (u, v) => dot(u, v, 2.6, gold);
  if (r.kind === 'ions' && r.state !== 'gas') for (const [u, v, i, j] of each) { const plus = (i + j) % 2 === 0, charge = r.a === 'Mg' ? '2' : ''; dot(u, v, plus ? 13 : 17, plus ? rose : blue); label((plus ? r.a : r.b) + (charge === '2' ? '²' : '') + (plus ? '⁺' : '⁻'), u, v + 1, '#0b1624', 'center', 12); }
  else if (r.kind === 'ions') for (const [u, v] of each) { dot(u - 11, v, 12, rose); dot(u + 11, v, 15, blue); label('+', u - 11, v, '#0b1624', 'center', 13); label('−', u + 12, v, '#0b1624', 'center', 13); }
  else if (r.kind === 'metal') { for (const [u, v] of each) { dot(u, v, 13, r.state === 'gas' ? '#c3cad2' : rose); label(r.a + (r.state === 'gas' ? '' : r.a === 'Na' ? '⁺' : r.a === 'Al' ? '³⁺' : '⁺'), u, v + 1, '#0b1624', 'center', 11); } if (r.state !== 'gas') for (const [u, v, i, j] of each) for (let k = 0; k < (r.a === 'Al' ? 3 : 1); k++) electron(u + cell * (0.5 + 0.18 * shake(i + 3 * j, k + 2)), v + cell * (0.25 * k - 0.1 + 0.3 * shake(k + 2, i + 3 * j))); }
  else if (r.kind === 'network' && r.state !== 'gas') { for (const [u, v, i, j] of each) for (const q of each) if ((q[2] === i + 1 && q[3] === j) || (q[3] === j + 1 && q[2] === i)) if ((i % 2 === 0 || q[3] === j) && (j % 2 === 0 || q[2] === i)) line([[u, v], [q[0], q[1]]], gold, 2.5); for (const [u, v, i, j] of each) if (i % 2 === 0 || j % 2 === 0) { const si = i % 2 === 0 && j % 2 === 0; dot(u, v, si ? 12 : 9, si ? mint : rose); label(si ? 'Si' : 'O', u, v + 1, '#0b1624', 'center', 11); } }
  else for (const [u, v, i, j] of each) {
    const turn = shake(i + 4 * j, 3) * Math.PI, end = (a, d) => [u + Math.cos(a) * d, v + Math.sin(a) * d], pull = r.dEN * 3, hydrogen = r.a === 'H';
    if (r.formula === 'H₂O' || r.kind === 'network') { dot(u, v, 14, rose); for (const a of [turn - 0.91, turn + 0.91]) { dot(...end(a, 17), 8, r.kind === 'network' ? mint : '#e8edf2'); electron(...end(a - 0.2, 11.5)); electron(...end(a + 0.2, 11.5)); } label('O', u, v, '#0b1624', 'center', 11); continue; }
    const [p, q] = [end(turn, -11), end(turn, 11)], mid = end(turn, pull); dot(...p, hydrogen ? 9 : 14, hydrogen ? '#e8edf2' : mint); dot(...q, 14, r.b === 'F' ? blue : mint); label(r.a, ...p, '#0b1624', 'center', 10); label(r.b, ...q, '#0b1624', 'center', 10);
    electron(mid[0] - Math.sin(turn) * 4, mid[1] + Math.cos(turn) * 4); electron(mid[0] + Math.sin(turn) * 4, mid[1] - Math.cos(turn) * 4);
  }
  ctx.restore();
}

function draw(g, s, r) {
  const { w, h } = g, inside = s.view === 'particles' && known(s);
  if (!inside) return bench(g, r, w * 0.15, h * 0.02, w * 0.7, h * 0.92);
  if (w < 480) { bench(g, r, 0, h * 0.02, w * 0.42, h * 0.9); particles(g, r, w * 0.44, h * 0.05, w * 0.55, h * 0.9); } else { bench(g, r, 0, h * 0.02, w * 0.45, h * 0.9); particles(g, r, w * 0.47, h * 0.04, w * 0.5, h * 0.92); }
}

export function mount(root) {
  return experiment(root, {
    id: 'chemical-bonding', model: probe, draw,
    fields: [
      choice('sample', L('Substance', 'Zat'), NAMES),
      { ...range('temp', L('Temperature (°C)', 'Suhu (°C)'), -200, 3000, 10, 20), format: (v) => fmt(v, 0) },
      { ...choice('view', L('Show', 'Tampilkan'), { bench: L('the test only', 'hanya pengujian'), particles: L('also the particles', 'juga partikelnya') }), visible: known },
    ],
    describe: (s, r) => [
      [r.a ? T('Electronegativity: ', 'Keelektronegatifan: ') + (r.a === r.b ? r.a + ' ' + fmt(EN[r.a]) : r.a + ' ' + fmt(EN[r.a]) + ', ' + r.b + ' ' + fmt(EN[r.b])) : T('Elements: unknown', 'Unsurnya: belum diketahui'), ink],
      [say(STATE[r.state]) + ', ' + (r.conducts ? T('the lamp is on', 'lampu menyala') : T('the lamp is off', 'lampu mati')), r.conducts ? gold : faint],
    ],
    note: L('Two electrodes dip into the sample. The lamp lights up when a current flows. Electronegativity (Pauling) tells how strongly an atom pulls shared electrons. Yellow dots: electrons that are shared or free. Pressure 1 atm.', 'Dua elektrode dicelupkan ke dalam sampel. Lampu menyala jika arus mengalir. Keelektronegatifan (Pauling) menyatakan seberapa kuat atom menarik elektron yang dipakai bersama. Titik kuning: elektron yang dipakai bersama atau bebas. Tekanan 1 atm.'),
    lab: {
      title: L('What holds a substance together?', 'Apa yang mengikat suatu zat?'),
      predict: L('Table salt and copper are both hard solids at room temperature. Which of them conducts as a solid? And which when molten?', 'Garam dapur dan tembaga sama-sama padatan keras pada suhu kamar. Mana yang menghantar saat padat? Dan mana saat meleleh?'),
      procedure: [
        L('Test the first three substances as a solid and as a liquid. Record each one.', 'Uji tiga zat pertama saat padat dan saat cair. Catat masing-masing.'),
        L('Test all other known substances in the same way. Make groups that behave alike, and give each group a name.', 'Uji semua zat lain yang dikenal dengan cara yang sama. Buat kelompok yang berperilaku sama, dan beri nama tiap kelompok.'),
        L('Now show the particles. Which kind of particle can carry the current in each group?', 'Sekarang tampilkan partikelnya. Partikel jenis apa yang membawa arus pada tiap kelompok?'),
        L('Compare ΔEN with your groups. Often you read “above 1.7 is ionic”. Which substance breaks this rule? And does AlCl₃ behave like a salt?', 'Bandingkan ΔEN dengan kelompokmu. Sering tertulis “di atas 1,7 berarti ionik”. Zat mana yang melanggar aturan ini? Dan apakah AlCl₃ berperilaku seperti garam?'),
        L('X and Y: find the melting point of each to the nearest 10 °C, test them, and decide which bonding they have.', 'X dan Y: cari titik leleh masing-masing dengan ketelitian 10 °C, uji, dan tentukan jenis ikatannya.'),
      ],
      columns: [{ ...column('name', L('Substance', 'Zat')), format: String }, { ...column('dEN', L('ΔEN', 'ΔEN')), format: (v) => typeof v === 'number' ? fmt(v) : v }, { ...column('temp', L('T (°C)', 'T (°C)')), format: (v) => fmt(v, 0) }, { ...column('state', L('State', 'Wujud')), format: String }, { ...column('lamp', L('Lamp', 'Lampu')), format: String }],
      graph: false,
      measure: (s, r) => ({ name: r.formula, dEN: r.dEN ?? '?', temp: s.temp, state: say(STATE[r.state]), lamp: r.conducts ? T('on', 'menyala') : T('off', 'mati') }),
      conclude: L('Which two tests are enough to tell ions, metal and molecules apart? Why is ΔEN alone not enough?', 'Dua uji mana yang cukup untuk membedakan ion, logam, dan molekul? Mengapa ΔEN saja tidak cukup?'),
    },
  });
}
