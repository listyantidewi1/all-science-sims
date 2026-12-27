import { run } from './model.js';
import { experiment, L, T, fmt, range, choice, column, gold, mint, ink, faint } from '../../../lib/experiment.js';

const say = (v) => T(v.en, v.id), none = '–', whole = (v) => fmt(v, 0), gas = (s) => s.food === 'yeast' || s.food === 'juice';
const NAMES = { yeast: L('yeast and sugar water', 'ragi dan air gula'), juice: L('yeast and 25 mL of juice X', 'ragi dan 25 mL jus X'), yoghurt: L('milk with yoghurt bacteria', 'susu dengan bakteri yoghurt'), tempe: L('soybeans with tempe mould', 'kedelai dengan jamur tempe') };
const SHORT = { yeast: L('sugar water', 'air gula'), juice: L('juice X', 'jus X'), yoghurt: L('yoghurt', 'yoghurt'), tempe: L('tempe', 'tempe') };
const clock = (s, t) => (gas(s) ? fmt(t, 1) + ' min' : fmt(t / 60, 1) + T(' h', ' jam'));

function draw({ ctx, w, h, line, dot, box, label }, s, r) {
  const cx = w * 0.56, base = h * 0.93, u = Math.min(h, w * 1.05); // u: size of the picture
  line([[w * 0.03, base], [w * 0.97, base]], '#5a7492', 4);
  const tx = w * 0.14, t0 = h * 0.16, t1 = h * 0.8, Y = (t) => t1 - (t1 - t0) * t / 60; line([[tx, t0 - 6], [tx, t1]], '#dce8f5', 16); line([[tx, Y(s.temp)], [tx, t1]], '#e2566a', 7); dot(tx, t1 + 8, 14, '#e2566a', '#dce8f5', 3);
  for (let t = 0; t <= 60; t += 10) { line([[tx + 11, Y(t)], [tx + 18, Y(t)]], faint, 2); label(t + (t === 60 ? ' °C' : ''), tx + 22, Y(t), faint, 'left', 12); }
  if (gas(s)) {
    const high = u * 0.36, half = u * 0.17, neck = u * 0.035, top = base - high, shoulder = base - high * 0.62, level = base - high * 0.5;
    const cm = high / 17, R = Math.max(neck * 1.2, Math.cbrt(3 * r.value / (4 * Math.PI)) * cm * 1.15);
    const glass = () => { ctx.beginPath(); ctx.moveTo(cx - neck, top); ctx.lineTo(cx - neck, shoulder); ctx.lineTo(cx - half, base - 4); ctx.lineTo(cx + half, base - 4); ctx.lineTo(cx + neck, shoulder); ctx.lineTo(cx + neck, top); };
    ctx.save(); glass(); ctx.clip(); ctx.fillStyle = s.food === 'juice' ? '#c98a3a' : '#d9c79a'; ctx.fillRect(cx - half, level, 2 * half, base - level);
    const busy = Math.round(16 * r.f * (r.moving ? 1 : 0)); for (let k = 0; k < busy; k++) dot(cx + (((k * 0.618) % 1) - 0.5) * half * 1.3, level + 6 + ((k * 0.7549 + r.t * 1.7) % 1) * (base - level - 14), 2.4, 'rgba(255,255,255,0.8)');
    ctx.restore(); glass(); ctx.strokeStyle = ink; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#ee7fa8'; ctx.beginPath(); ctx.ellipse(cx, top - R * 0.95, R, R * 1.04, 0, 0, Math.PI * 2); ctx.fill(); box(cx - neck * 1.25, top - 6, neck * 2.5, 12, '#d95f8d', 3);
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.ellipse(cx - R * 0.35, top - R * 1.35, R * 0.16, R * 0.28, 0.5, 0, Math.PI * 2); ctx.fill();
  } else if (s.food === 'yoghurt') {
    const wide = u * 0.42, high = u * 0.46, top = base - high, set = Math.max(0, Math.min(1, (6.2 - r.value) / 1.6)); ctx.fillStyle = `rgb(250,${Math.round(250 - 6 * set)},${Math.round(244 - 26 * set)})`; ctx.fillRect(cx - wide / 2, top + high * 0.16, wide, high * 0.84 - 3); line([[cx - wide / 2, top], [cx - wide / 2, base - 3], [cx + wide / 2, base - 3], [cx + wide / 2, top]], ink, 3);
    // spoon mark: thin milk closes at once, set yoghurt keeps a hollow
    ctx.fillStyle = '#c9d3cf'; ctx.beginPath(); ctx.ellipse(cx + wide * 0.18, top + high * 0.17, wide * 0.17, 1 + high * 0.09 * set, 0, 0, Math.PI); ctx.fill();
    line([[cx - wide * 0.2, top - high * 0.12], [cx - wide * 0.2, top + high * 0.6]], '#7fa9cf', 9); box(cx - wide * 0.42, top - high * 0.42, wide * 0.5, high * 0.32, '#1c3a57', 6); label('pH ' + fmt(r.value, 1), cx - wide * 0.17, top - high * 0.26, mint, 'center', 18);
  } else {
    const wide = u * 0.66, high = u * 0.26, x0 = cx - wide / 2 + w * 0.03, top = base - high; box(x0, top, wide, high - 3, '#2f5d3a', 8);
    for (let i = 0; i < 11; i++) for (let j = 0; j < 4; j++) { ctx.fillStyle = '#d3a55c'; ctx.beginPath(); ctx.ellipse(x0 + (i + 0.6) * wide / 11.3, top + (j + 0.55) * high / 4.2, wide * 0.043, high * 0.105, (i + j) % 2 ? 0.4 : -0.3, 0, Math.PI * 2); ctx.fill(); }
    // white threads, spot by spot
    ctx.save(); ctx.beginPath(); ctx.roundRect(x0, top, wide, high - 3, 8); ctx.clip(); const spots = 260; for (let k = 0; k < spots * r.value / 100; k++) { ctx.fillStyle = 'rgba(246,248,250,0.72)'; ctx.beginPath(); ctx.arc(x0 + ((k * 0.618034 + 0.2) % 1) * wide, top + ((k * 0.754878 + 0.4) % 1) * high, wide * 0.04, 0, Math.PI * 2); ctx.fill(); } ctx.restore();
  }
}

export function mount(root) {
  return experiment(root, {
    id: 'fermentation',
    fields: [
      choice('food', L('Experiment', 'Percobaan'), NAMES),
      { ...range('temp', L('Temperature (°C)', 'Suhu (°C)'), 5, 60, 1, 25), format: String },
      { ...range('sugar', L('Sugar in the water (g)', 'Gula dalam air (g)'), 0, 8, 0.5, 8), format: (v) => fmt(v, 1), visible: (s) => s.food === 'yeast' },
    ],
    timeline: { seconds: 12, initial: 0, keep: ['temp', 'sugar'], label: L('Time', 'Waktu') },
    model: (s, f) => { const r = run(s, f); return { ...r, moving: f > 0 && f < 1 && run(s, Math.min(1, f + 0.02)).value - r.value > 0.5 }; },
    draw,
    describe: (s, r) => [[T('Time: ', 'Waktu: ') + clock(s, r.t), ink], gas(s) ? [T('Gas in the balloon: ', 'Gas di dalam balon: ') + whole(r.value) + ' mL', gold] : s.food === 'yoghurt' ? ['pH: ' + fmt(r.value, 1), gold] : [T('Beans covered by the mould: ', 'Kedelai yang tertutup jamur: ') + whole(r.value) + '%', gold]],
    note: (s) => ({
      yeast: L('5 g of dry yeast in 100 mL of warm sugar water; a balloon catches the carbon dioxide. The film lasts 20 minutes. Change the temperature at any moment: the picture shows what a flask at this temperature would have done.', '5 g ragi kering dalam 100 mL air gula hangat; balon menampung karbon dioksida. Film berlangsung 20 menit. Ubah suhu kapan saja: gambar menunjukkan apa yang terjadi pada labu dengan suhu itu.'),
      juice: L('5 g of dry yeast and 25 mL of a fruit juice. Yeast turns the sugar of the juice into carbon dioxide until nothing is left. The film lasts 20 minutes.', '5 g ragi kering dan 25 mL jus buah. Ragi mengubah gula jus menjadi karbon dioksida sampai habis. Film berlangsung 20 menit.'),
      yoghurt: L('Milk with a spoon of yoghurt in it. The bacteria turn milk sugar into lactic acid. At pH 4.6 the milk has set and is yoghurt. The film lasts 10 hours.', 'Susu yang diberi sesendok yoghurt. Bakteri mengubah gula susu menjadi asam laktat. Pada pH 4,6 susu sudah menggumpal dan menjadi yoghurt. Film berlangsung 10 jam.'),
      tempe: L('Cooked soybeans with spores of the mould Rhizopus. Its white threads bind the beans into a cake. The film lasts 48 hours.', 'Kedelai rebus dengan spora jamur Rhizopus. Benang putihnya mengikat kedelai menjadi padat. Film berlangsung 48 jam.'),
    })[s.food],
    lab: {
      title: L('Working with microbes', 'Bekerja bersama mikroba'),
      predict: L('Two flasks with yeast and sugar stand for 10 minutes, one at 25 °C and one at 55 °C. Which balloon will be larger?', 'Dua labu berisi ragi dan gula didiamkan 10 menit, satu pada 25 °C dan satu pada 55 °C. Balon mana yang lebih besar?'),
      procedure: [
        L('Sugar water, 8 g: move the time to 50% (10 minutes). Record the gas at 5, 15, 25, 35, 45 and 55 °C. Between which temperatures lies the best one?', 'Air gula, 8 g: geser waktu ke 50% (10 menit). Catat gasnya pada 5, 15, 25, 35, 45, dan 55 °C. Di antara suhu mana letak suhu terbaik?'),
        L('At 35 °C record the gas after 20 minutes with 0, 1, 2, 4 and 8 g of sugar. When does more sugar bring more gas, and when does it not?', 'Pada 35 °C catat gas setelah 20 menit dengan 0, 1, 2, 4, dan 8 g gula. Kapan lebih banyak gula menghasilkan lebih banyak gas, dan kapan tidak?'),
        L('How many millilitres of gas come from 1 g of sugar? Use only flasks in which the sugar has run out.', 'Berapa mililiter gas yang berasal dari 1 g gula? Pakai hanya labu yang gulanya sudah habis.'),
        L('Juice X, 25 mL: the label says 5 g of sugar in 100 mL. Let the yeast eat it all and check the label.', 'Jus X, 25 mL: labelnya menyebut 5 g gula dalam 100 mL. Biarkan ragi menghabiskannya dan periksa label itu.'),
        L('Yoghurt: find the temperature at which pH 4.6 is reached first. Tempe: compare 20, 30, 37 and 45 °C after 36 hours (75%). Do all microbes like the same temperature?', 'Yoghurt: temukan suhu yang paling cepat mencapai pH 4,6. Tempe: bandingkan 20, 30, 37, dan 45 °C setelah 36 jam (75%). Apakah semua mikroba menyukai suhu yang sama?'),
      ],
      columns: [{ ...column('name', L('Experiment', 'Percobaan')), format: String }, { ...column('temp', L('Temperature (°C)', 'Suhu (°C)')), format: String }, ...[['sugar', L('Sugar (g)', 'Gula (g)'), (v) => fmt(v, 1)]].map(([key, name, show]) => ({ ...column(key, name), format: (v) => (typeof v === 'number' ? show(v) : v) })), { ...column('time', L('Time', 'Waktu')), format: String }, ...[['gas', L('Gas (mL)', 'Gas (mL)'), whole], ['pH', 'pH', (v) => fmt(v, 1)], ['cover', L('Covered (%)', 'Tertutup (%)'), whole]].map(([key, name, show]) => ({ ...column(key, name), format: (v) => (typeof v === 'number' ? show(v) : v) }))],
      graph: { x: 'temp', y: 'gas' },
      measure: (s, r) => ({ name: say(SHORT[s.food]), temp: s.temp, sugar: s.food === 'yeast' ? s.sugar : s.food === 'juice' ? '?' : none, time: clock(s, r.t), gas: gas(s) ? r.value : none, pH: s.food === 'yoghurt' ? r.value : none, cover: s.food === 'tempe' ? r.value : none }),
      conclude: L('What decides how fast microbes work, and what decides how much product there is in the end? Use your measurements.', 'Apa yang menentukan seberapa cepat mikroba bekerja, dan apa yang menentukan banyaknya hasil pada akhirnya? Gunakan pengukuranmu.'),
    },
  });
}
