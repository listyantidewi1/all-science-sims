import { standing } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, ink, faint } from '../../../lib/experiment.js';

const SYSTEM = { 'open-open': L('Pipe, open at both ends', 'Pipa, terbuka di kedua ujung'), 'open-closed': L('Pipe, closed at one end', 'Pipa, tertutup di satu ujung'), string: L('String, fixed at both ends', 'Dawai, terikat di kedua ujung') };

function draw({ ctx, w, h, line, dot, box, label }, s, r, beat) {
  const x0 = 58, px = (w - x0 - 22) / 2, x1 = x0 + s.length * px, y = h * 0.36, half = h * 0.15, turn = beat * 2 * Math.PI * 0.55, string = s.system === 'string';
  const now = ([a, b], shift = 0) => a * Math.cos(turn + shift) - b * Math.sin(turn + shift), curve = (fn, k) => { const pts = []; for (let i = 0; i <= 200; i++) pts.push([x0 + (x1 - x0) * i / 200, y - half * 0.85 * k * fn(s.length * i / 200)]); return pts; };
  if (string) {
    box(x1, y - 26, 9, 52, '#8d9bad', 2); box(x0 - 26, y - 20, 20, 40, '#5d7390', 4); line([[x0 - 6, y], [x0, y]], '#8d9bad', 5);
    const top = (x) => Math.hypot(...r.motion(x)); for (const k of [-1, 1]) line(curve(top, k), 'rgba(255,212,121,.35)', 1.5, [4, 5]);
    line(curve((x) => now(r.motion(x)), 1), gold, 3);
  } else {
    // Air is drawn as dots that really move to and fro; their largest swing is enlarged.
    for (const k of [-1, 1]) line([[x0, y + k * half], [x1, y + k * half]], '#8d9bad', 4);
    if (s.system === 'open-closed') line([[x1, y - half], [x1, y + half]], '#8d9bad', 7);
    const columns = Math.round((x1 - x0) / 9); ctx.fillStyle = 'rgba(109,218,255,.6)';
    for (let i = 0; i <= columns; i++) for (let j = 0; j < 7; j++) {
      const at = (i + (j % 2 ? 0.5 : 0)) / (columns + 0.5) * s.length, u = x0 + at * px + 11 * now(r.motion(at));
      if (s.system === 'open-closed' && u > x1 - 4) continue;
      ctx.beginPath(); ctx.arc(u, y + (j - 3) * half * 0.27, 2, 0, Math.PI * 2); ctx.fill();
    }
    const fn = s.view === '1' ? r.pressure : r.motion, color = s.view === '1' ? mint : gold;
    for (const k of [-1, 1]) line(curve((x) => Math.hypot(...fn(x)), k), color, 2); line(curve((x) => now(fn(x)), 1), color, 1.2, [3, 4]);
    // The loudspeaker, in front of the open end
    ctx.fillStyle = '#5d7390'; ctx.beginPath(); ctx.moveTo(x0 - 44, y - 11); ctx.lineTo(x0 - 32, y - 11); ctx.lineTo(x0 - 16, y - 27); ctx.lineTo(x0 - 16, y + 27); ctx.lineTo(x0 - 32, y + 11); ctx.lineTo(x0 - 44, y + 11); ctx.fill();
  }
  const ry = h * 0.6; line([[x0, ry], [x0 + 2 * px, ry]], faint, 1.5);
  for (let i = 0; i <= 20; i++) { const u = x0 + i / 10 * px, big = i % 5 === 0; line([[u, ry], [u, ry + (big ? 9 : 5)]], faint, 1.5); if (big) label(fmt(i / 10, 1) + (i === 20 ? ' m' : ''), Math.min(u, w - 20), ry + 20, faint, 'center', 13); }
  const by = h * 0.82, bw = w - x0 - 22; label(string ? T('swing', 'simpangan') : T('loudness', 'kenyaringan'), x0, by - 14, ink, 'left', 14);
  box(x0, by, bw, 15, '#1b3049', 4); box(x0, by, Math.max(3, bw * r.strength), 15, r.strength > 0.7 ? mint : blue, 4); if (r.strength > 0.7) dot(x0 + bw * r.strength, by + 7.5, 4, '#fff');
  for (let i = 0; i <= 4; i++) label(String(i * 25), x0 + bw * i / 4, by + 28, faint, 'center', 13);
}

export function mount(root) {
  const string = (on) => ({ visible: (s) => (s.system === 'string') === on });
  const what = (s) => s.system === 'string' ? T('Swing', 'Simpangan') : T('Loudness', 'Kenyaringan');
  return experiment(root, {
    id: 'standing-waves-pipes', model: standing, draw, live: true,
    fields: [
      choice('system', L('What vibrates', 'Yang bergetar'), SYSTEM),
      { ...range('f', L('Frequency (Hz)', 'Frekuensi (Hz)'), 40, 1000, 1, 100, 'Hz') },
      { ...range('length', L('Length (m)', 'Panjang (m)'), 0.1, 2, 0.005, 1), paramKey: 'L', format: (v) => fmt(v, 3) + ' m' },
      { ...choice('gas', L('Gas in the pipe', 'Gas di dalam pipa'), { air: L('Air', 'Udara'), unknown: L('Unknown gas', 'Gas tak dikenal') }), ...string(false) },
      { ...choice('view', L('Curve shows', 'Kurva menunjukkan'), { 0: L('How far the air moves', 'Seberapa jauh udara bergerak'), 1: L('How much the pressure changes', 'Seberapa besar tekanan berubah') }), paramKey: 'pressure', ...string(false) },
      { ...range('tension', L('Tension (N)', 'Tegangan dawai (N)'), 5, 200, 1, 50, 'N'), paramKey: 'T', ...string(true) },
      { ...range('mu', L('Mass of one metre of string (g)', 'Massa satu meter dawai (g)'), 0.5, 10, 0.1, 2), paramKey: 'mu', format: (v) => fmt(v, 1) + ' g', ...string(true) },
    ],
    describe: (s, r) => [[T('Frequency', 'Frekuensi') + ': ' + s.f + ' Hz', ink], [what(s) + ': ' + fmt(100 * r.strength, 0) + ' / 100', r.strength > 0.7 ? mint : gold]],
    note: (s) => s.system === 'string' ? L('A motor shakes the left end a little. The film is slowed down and the swing is enlarged.', 'Sebuah motor sedikit menggetarkan ujung kiri. Film diperlambat dan simpangannya diperbesar.')
      : L('A quiet loudspeaker stands in front of the left end. The film is slowed down and the movement of the air is enlarged. Real pipes sound as if they were a little longer. Speed of sound at 20 °C: helium 1007 m/s, methane 446 m/s, argon 319 m/s, carbon dioxide 268 m/s.', 'Pengeras suara pelan berada di depan ujung kiri. Film diperlambat dan gerak udara diperbesar. Pipa sungguhan berbunyi seolah sedikit lebih panjang. Cepat rambat bunyi pada 20 °C: helium 1007 m/s, metana 446 m/s, argon 319 m/s, karbon dioksida 268 m/s.'),
    lab: {
      title: L('Find the notes of a pipe', 'Temukan nada-nada sebuah pipa'),
      predict: L('Two pipes are equally long. One is open at both ends, the other is closed at one end. Which has the lower lowest note?', 'Dua pipa sama panjang. Yang satu terbuka di kedua ujung, yang lain tertutup di satu ujung. Mana yang nada terendahnya lebih rendah?'),
      procedure: [
        L('Pipe, open at both ends, 1.000 m, air. Raise the frequency slowly from 40 Hz. Record the first three frequencies at which it is loudest.', 'Pipa, terbuka di kedua ujung, 1,000 m, udara. Naikkan frekuensi perlahan dari 40 Hz. Catat tiga frekuensi pertama saat bunyinya paling nyaring.'),
        L('Close one end. Record the first three again. Compare the steps between them.', 'Tutup satu ujungnya. Catat lagi tiga yang pertama. Bandingkan langkah di antaranya.'),
        L('Keep one end closed and set 512 Hz, like a tuning fork. Make the pipe longer from 0.100 m and record every length at which it is loudest. Two neighbours differ by half a wavelength.', 'Biarkan satu ujung tertutup dan atur 512 Hz, seperti garpu tala. Panjangkan pipa mulai 0,100 m dan catat setiap panjang saat bunyinya paling nyaring. Dua yang bersebelahan berselisih setengah panjang gelombang.'),
        L('Fill the pipe with the unknown gas. Measure its speed of sound and name the gas.', 'Isi pipa dengan gas tak dikenal. Ukur cepat rambat bunyinya dan sebutkan gasnya.'),
        L('String of 1.000 m, 2.0 g. Record the lowest frequency with a large swing at 50 N, and then at 200 N.', 'Dawai 1,000 m, 2,0 g. Catat frekuensi terendah dengan simpangan besar pada 50 N, lalu pada 200 N.'),
      ],
      columns: [
        { ...column('system', L('What', 'Benda')), format: String }, { ...column('inside', L('Gas or tension', 'Gas atau tegangan')), format: String }, column('length', L('Length (m)', 'Panjang (m)'), 3), column('f', L('Frequency (Hz)', 'Frekuensi (Hz)'), 0), column('strength', L('Strength (0–100)', 'Kuat (0–100)'), 0),
      ],
      graph: { x: 'length', y: 'f' },
      measure: (s, r) => ({ system: T(SYSTEM[s.system].en, SYSTEM[s.system].id), inside: s.system === 'string' ? s.tension + ' N, ' + fmt(s.mu, 1) + ' g' : s.gas === 'air' ? T('air', 'udara') : '?', length: s.length, f: s.f, strength: 100 * r.strength }),
      conclude: L('Which frequencies fit a pipe that is open at both ends, and which fit one with a closed end? Explain it with the places where the air cannot move.', 'Frekuensi mana yang cocok dengan pipa yang terbuka di kedua ujung, dan mana yang cocok dengan pipa yang satu ujungnya tertutup? Jelaskan dengan tempat-tempat udara tidak bisa bergerak.'),
    },
  });
}
