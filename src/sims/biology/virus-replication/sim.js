import { cell, culture } from './model.js';
import { experiment, L, T, fmt, choice, column, blue, gold, mint, ink, faint } from '../../../lib/experiment.js';

const say = (v) => T(v.en, v.id), none = '–', whole = (v) => fmt(v, 0), is = (part) => (s) => s.part === part;
const NAMES = { t4: L('phage T4', 'fag T4'), lambda: L('phage lambda, asleep in the cell', 'fag lambda, tidur di dalam sel'), x: L('phage X', 'fag X') };
const DRUGS = { none: L('nothing', 'tidak ada'), a: L('substance A', 'zat A'), b: L('substance B', 'zat B'), c: L('substance C', 'zat C'), d: L('substance D', 'zat D') };
const UP = '⁰¹²³⁴⁵⁶⁷⁸⁹', big = (v) => { if (v < 1) return '0'; if (v < 1000) return whole(v); const e = Math.floor(Math.log10(v) + 1e-9); return fmt(v / 10 ** e, 1) + ' × 10' + String(e).split('').map((c) => UP[c]).join(''); };
const spot = (k, seed) => [(k * 0.754878 + seed) % 1, (k * 0.56984 + seed * 1.7) % 1];
const phageOf = (s) => (s.part === 'culture' && s.phage === 'lambda' ? 't4' : s.phage);

function draw({ ctx, w, h, line, dot, box, label }, s, r) {
  const phage = (x, y, q, turn = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(turn); ctx.fillStyle = '#ffb14d'; ctx.beginPath(); for (let i = 0; i < 6; i++) ctx.lineTo(q * Math.sin(i * Math.PI / 3), -q * 0.6 - q * Math.cos(i * Math.PI / 3)); ctx.closePath(); ctx.fill(); const thin = Math.max(1, q * 0.28); line([[0, q * 0.3], [0, q * 1.5]], '#ffb14d', thin); line([[-q, q * 1.9], [-q * 0.6, q * 1.2], [0, q * 1.5], [q * 0.6, q * 1.2], [q, q * 1.9]], '#ffb14d', Math.max(1, q * 0.16)); ctx.restore(); };
  if (s.part === 'cell') {
    const cx = w * 0.5, cy = h * 0.56, W = w * 0.72, H = h * 0.42, sleeping = s.phage === 'lambda', gone = r.burst > 0.5;
    for (let k = 0; k < Math.round(r.free / 10); k++) { const [u, v] = spot(k, 0.21), a = u * Math.PI * 2, d = 0.55 + 0.45 * v; phage(cx + Math.cos(a) * w * 0.46 * d, cy + Math.sin(a) * h * 0.42 * d, 6, a); }
    if (!gone) {
      box(cx - W / 2, cy - H / 2, W, H, '#16344f', H / 2); ctx.strokeStyle = '#7fd6c0'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx - W / 2, cy - H / 2, W, H, H / 2); ctx.stroke();
      const whole = r.able > 0; ctx.strokeStyle = whole ? '#8fb7e6' : '#4c6785'; ctx.lineWidth = 3; ctx.setLineDash(whole ? [] : [5, 9]); ctx.beginPath(); for (let i = 0; i <= 90; i++) { const a = i / 90 * Math.PI * 2, q = 1 + 0.16 * Math.sin(7 * a); ctx.lineTo(cx + Math.cos(a) * W * 0.17 * q, cy + Math.sin(a) * H * 0.27 * q); } ctx.stroke(); ctx.setLineDash([]);
      if (sleeping && r.dna <= 1.5) { ctx.strokeStyle = gold; ctx.lineWidth = 6; ctx.beginPath(); for (let i = 0; i <= 9; i++) { const a = i / 90 * Math.PI * 2, q = 1 + 0.16 * Math.sin(7 * a); ctx.lineTo(cx + Math.cos(a) * W * 0.17 * q, cy + Math.sin(a) * H * 0.27 * q); } ctx.stroke(); }
      const threads = r.dna < 0.5 || (sleeping && r.dna <= 1.5) ? 0 : Math.max(1, Math.round(r.dna / 10) - Math.round(r.inside / 10)); const at = (k, seed) => { const [u, v] = spot(k, seed), a = u * Math.PI * 2, d = Math.sqrt(0.12 + 0.88 * v); return [cx + Math.cos(a) * W * 0.42 * d, cy + Math.sin(a) * H * 0.4 * d]; };
      for (let k = 0; k < threads; k++) { const [x, y] = at(k, 0.37); ctx.strokeStyle = gold; ctx.lineWidth = 2; ctx.beginPath(); for (let i = 0; i <= 12; i++) ctx.lineTo(x - 9 + i * 1.5, y + 3 * Math.sin(i * 1.3 + k)); ctx.stroke(); }
      for (let k = 0; k < Math.round(r.inside / 10); k++) { const [x, y] = at(k, 0.72); phage(x, y, 5.5, k); }
      if (!sleeping) { ctx.globalAlpha = r.free > 0.5 || r.t < 2 || r.dna < 0.5 ? 1 : 0.35; phage(cx, cy - H / 2 - 24, 12); ctx.globalAlpha = 1; }
      if (s.uv === 'yes' && sleeping && r.t < 4) { for (let i = -1; i <= 1; i++) line([[cx + i * 40, h * 0.02], [cx + i * 40 - 8, h * 0.12], [cx + i * 40 + 6, h * 0.16], [cx + i * 40 - 4, h * 0.27]], '#c9a6ff', 3); label('UV', cx + 72, h * 0.08, '#c9a6ff', 'center', 15); }
    } else { ctx.strokeStyle = '#7fd6c0'; ctx.lineWidth = 4; ctx.setLineDash([26, 24]); ctx.beginPath(); ctx.roundRect(cx - W * 0.52, cy - H * 0.52, W * 1.04, H * 1.04, H * 0.5); ctx.stroke(); ctx.setLineDash([]); }
    label(T('each phage drawn stands for 10', 'setiap fag dalam gambar mewakili 10'), w * 0.5, h * 0.97, faint, 'center', 12);
  } else {
    const tx = w * 0.17, half = Math.min(34, w * 0.09), top = h * 0.12, low = h * 0.88, cells = r.healthy + r.infected, cloud = Math.min(0.92, 0.75 * cells / 3e8); ctx.beginPath(); ctx.moveTo(tx - half, top); ctx.lineTo(tx - half, low - half); ctx.arc(tx, low - half, half, Math.PI, 0, true); ctx.lineTo(tx + half, top); ctx.save(); ctx.clip(); ctx.fillStyle = '#23455f'; ctx.fillRect(tx - half, h * 0.26, 2 * half, h); ctx.fillStyle = `rgba(226,218,176,${cloud})`; ctx.fillRect(tx - half, h * 0.26, 2 * half, h); ctx.restore(); ctx.strokeStyle = ink; ctx.lineWidth = 3; ctx.stroke();
    // logarithmic scale: a line for every factor of 100
    const x0 = w * 0.42, y0 = h * 0.84, y1 = h * 0.08, Y = (v) => y0 - (y0 - y1) * Math.min(11, Math.log10(Math.max(1, v))) / 11; for (let e = 0; e <= 10; e += 2) { line([[x0, Y(10 ** e)], [w * 0.98, Y(10 ** e)]], '#29415e', 1); label(e ? '10' + String(e).split('').map((c) => UP[c]).join('') : '1', x0 - 5, Y(10 ** e), faint, 'right', 12); }
    [[r.healthy, '#8fb7e6', L('healthy', 'sehat')], [r.infected, mint, L('infected', 'terinfeksi')], [r.free, '#ffb14d', L('phages', 'fag')]].forEach(([v, color, name], i) => { const bw = w * 0.13, x = x0 + w * 0.03 + i * w * 0.185; if (v >= 1) box(x, Y(v), bw, y0 - Y(v), color, 3); label(say(name), x + bw / 2, y0 + 14, color, 'center', 12); }); label(T('per mL', 'per mL'), w * 0.7, h * 0.95, faint, 'center', 12);
  }
}

export function mount(root) {
  return experiment(root, {
    id: 'virus-replication',
    fields: [
      choice('part', L('Look at', 'Amati'), { cell: L('one infected cell', 'satu sel yang terinfeksi'), culture: L('a tube full of bacteria', 'tabung penuh bakteri') }),
      choice('phage', L('Virus', 'Virus'), NAMES),
      { ...choice('drug', L('Added', 'Ditambahkan'), DRUGS), visible: (s) => s.part === 'cell' && s.phage === 't4' },
      { ...choice('uv', L('Flash of UV light at minute 0', 'Kilatan sinar UV pada menit 0'), { no: L('no', 'tidak'), yes: L('yes', 'ya') }), visible: (s) => s.part === 'cell' && s.phage === 'lambda' },
      { ...choice('begin', L('Phages at the start (per mL)', 'Fag di awal (per mL)'), { 1000: T('1,000', '1.000'), 100000: T('100,000', '100.000') }), visible: is('culture') },
    ],
    limit: (s, key) => (key === 'part' && s.part === 'culture' && s.phage === 'lambda' ? { phage: 't4' } : key === 'phage' && s.part === 'culture' && s.phage === 'lambda' ? { part: 'cell' } : {}),
    timeline: { seconds: 16, initial: 0, keep: ['drug', 'begin', 'uv'], label: L('Time', 'Waktu') },
    model: (s, f) => (s.part === 'cell' ? cell(s, f) : culture({ ...s, phage: phageOf(s) }, f)),
    draw,
    describe: (s, r) => (s.part === 'cell'
      ? [[T('Time: ', 'Waktu: ') + fmt(r.t, 1) + ' min', ink], [T('Phage DNA in a cell: ', 'DNA fag di dalam sel: ') + whole(r.dna), gold], [T('Finished phages in a cell: ', 'Fag jadi di dalam sel: ') + whole(r.inside), '#ffb14d'], [T('Phages outside, per cell: ', 'Fag di luar, per sel: ') + whole(r.free), '#ffb14d'], [T('Cells, 100 at the start: ', 'Sel, awalnya 100: ') + whole(r.cells), mint]]
      : [[T('Time: ', 'Waktu: ') + whole(r.t) + ' min', ink], [T('Bacteria per mL: ', 'Bakteri per mL: ') + big(r.healthy + r.infected), blue], [T('Free phages per mL: ', 'Fag bebas per mL: ') + big(r.free), '#ffb14d']]),
    note: (s) => (s.part === 'culture' ? L('100 million bacteria per mL and a few phages. The film lasts 3 hours. Each line of the scale means 100 times as many as the line below it.', '100 juta bakteri per mL dan sedikit fag. Film berlangsung 3 jam. Setiap garis skala berarti 100 kali lebih banyak daripada garis di bawahnya.') : ({
      t4: L('Every bacterium is infected by one phage at minute 0. The meters give means of many cells; to count inside, some cells are broken open. The film lasts 40 minutes. A to D each stop one step in the life of the virus.', 'Setiap bakteri terinfeksi satu fag pada menit 0. Alat memberi rata-rata banyak sel; untuk menghitung bagian dalam, sebagian sel dipecahkan. Film berlangsung 40 menit. A sampai D masing-masing menghentikan satu tahap dalam hidup virus.'),
      lambda: L('These bacteria carry the DNA of phage lambda inside their own DNA. The film lasts 80 minutes.', 'Bakteri ini membawa DNA fag lambda di dalam DNA-nya sendiri. Film berlangsung 80 menit.'),
      x: L('Every bacterium is infected by one phage X at minute 0. The film lasts 60 minutes.', 'Setiap bakteri terinfeksi satu fag X pada menit 0. Film berlangsung 60 menit.'),
    })[s.phage]),
    lab: {
      title: L('How a virus multiplies', 'Cara virus berkembang biak'),
      predict: L('One virus enters a bacterium. Ten minutes later the bacterium is broken open. How many finished viruses will be inside?', 'Satu virus masuk ke dalam bakteri. Sepuluh menit kemudian bakteri itu dipecahkan. Berapa virus jadi yang akan ada di dalamnya?'),
      procedure: [
        L('Phage T4: record the time at 0, 25, 50, 60, 70 and 100%. In which order do phage DNA, finished phages and phages outside appear? When have half of the cells burst?', 'Fag T4: catat pada waktu 0, 25, 50, 60, 70, dan 100%. Dalam urutan apa DNA fag, fag jadi, dan fag di luar muncul? Kapan separuh sel sudah pecah?'),
        L('How many new phages come from one cell? Bacteria divide into two every 30 minutes. How is a virus different?', 'Berapa fag baru yang berasal dari satu sel? Bakteri membelah menjadi dua setiap 30 menit. Apa bedanya dengan virus?'),
        L('Add A, B, C and D one after another and record at 100%. Which step does each of them stop: entering, copying DNA, building phages or bursting the cell? With which one do the cells live on?', 'Tambahkan A, B, C, dan D bergantian dan catat pada 100%. Tahap mana yang dihentikan masing-masing: masuk, menyalin DNA, merakit fag, atau memecahkan sel? Pada zat mana sel tetap hidup?'),
        L('Phage lambda: record at 100% without and with a flash of UV light. What happens to the sleeping phage when the cells divide?', 'Fag lambda: catat pada 100% tanpa dan dengan kilatan sinar UV. Apa yang terjadi pada fag yang tidur ketika sel membelah?'),
        L('Phage X: measure the time until half of the cells have burst, and the number of phages from one cell.', 'Fag X: ukur waktu sampai separuh sel pecah, dan banyaknya fag dari satu sel.'),
        L('Tube full of bacteria, 1,000 phages: predict first which phage clears the tube earlier, T4 or X. Then find the time at which the bacteria are gone.', 'Tabung penuh bakteri, 1.000 fag: tebak dulu fag mana yang lebih cepat menjernihkan tabung, T4 atau X. Lalu temukan waktu ketika bakteri habis.'),
      ],
      columns: [['name', L('Virus', 'Virus')], ['add', L('Added', 'Ditambahkan')], ['time', L('Minutes', 'Menit'), (v) => fmt(v, 1)], ['dna', L('DNA inside', 'DNA di dalam'), whole], ['inside', L('Phages inside', 'Fag di dalam'), whole], ['free', L('Phages outside', 'Fag di luar'), (v) => (v >= 1000 ? big(v) : whole(v))], ['cells', L('Cells', 'Sel'), (v) => (v >= 1000 ? big(v) : whole(v))]].map(([key, name, show = String]) => ({ ...column(key, name), format: (v) => (typeof v === 'number' ? show(v) : v) })),
      graph: { x: 'time', y: 'free' },
      measure: (s, r) => ({ name: { t4: 'T4', lambda: 'lambda', x: 'X' }[phageOf(s)], add: s.part === 'culture' ? T('tube, ', 'tabung, ') + T(s.begin === '1000' ? '1,000' : '100,000', s.begin === '1000' ? '1.000' : '100.000') : s.phage === 't4' && s.drug !== 'none' ? s.drug.toUpperCase() : s.phage === 'lambda' && s.uv === 'yes' ? 'UV' : none, time: r.t, dna: s.part === 'cell' ? r.dna : none, inside: s.part === 'cell' ? r.inside : none, free: r.free, cells: s.part === 'cell' ? r.cells : r.healthy + r.infected }),
      conclude: L('Why can a virus not multiply on its own, and why does it clear a tube full of bacteria so quickly? Use your measurements.', 'Mengapa virus tidak dapat berkembang biak sendiri, dan mengapa virus begitu cepat menghabiskan setabung bakteri? Gunakan pengukuranmu.'),
    },
  });
}
