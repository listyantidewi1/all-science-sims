import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, toggle, select, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { L, T, fmt, column, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';
import { ORGANISMS, QUESTIONS, NUMBERS, Q, ORG, under, follow, start, clone, groups, split, measure } from './model.js';
import { drawOrganism } from './organisms.js';

const say = (v) => T(v.en, v.id), yesNo = (yes) => yes ? T('yes', 'ya') : T('no', 'tidak');

export function mount(root) {
  const picture = document.createElement('div'), controls = document.createElement('div'); controls.className = 'sim-controls'; root.append(picture, controls);
  const cv = createCanvas(picture, { aspect: (width) => width < 480 ? 0.86 : 1.5 }), { ctx } = cv;
  cv.canvas.setAttribute('role', 'img');
  const state = { part: 'use', specimen: 0, answers: [], notes: false, tree: start(), chosen: 0, past: [], message: null };
  let dirty = true, size = -1;
  const shown = () => ORG(NUMBERS[state.specimen]), changed = () => { dirty = true; refresh(); };
  const open = () => groups(state.tree).filter((g) => g.ids.length > 1), selected = () => open()[state.chosen] ?? open()[0] ?? null;

  const text = (words, x, y, color = ink, size_ = 14, align = 'left', bold = true) => { ctx.font = `${bold ? 600 : 400} ${size_}px system-ui, sans-serif`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillStyle = color; ctx.fillText(words, x, y); };
  const box = (x, y, w, h, fill, edge, wide = 2) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, 9); ctx.fillStyle = fill; ctx.fill(); if (edge) { ctx.strokeStyle = edge; ctx.lineWidth = wide; ctx.stroke(); } };
  function paragraph(words, x, y, width, color, size_) {
    ctx.font = `600 ${size_}px system-ui, sans-serif`; let line = '';
    for (const word of words.split(' ')) { const next = line ? line + ' ' + word : word; if (ctx.measureText(next).width > width && line) { text(line, x, y, color, size_); y += size_ * 1.3; line = word; } else line = next; }
    text(line, x, y, color, size_); return y + size_ * 1.3;
  }

  function drawUse(w, h) {
    const phone = w < 480, big = phone ? 14.5 : 18, small = phone ? 12.5 : 14, tall = h * (phone ? 0.44 : 0.42), side = w * (phone ? 0.36 : 0.32), r = follow(shown().id, state.answers);
    box(8, 8, side - 12, tall - 12, '#13293f'); text(T('Specimen ', 'Spesimen ') + (state.specimen === 12 ? 'X' : state.specimen + 1), 8 + (side - 12) / 2, 26, faint, small, 'center'); drawOrganism(ctx, shown().id, 8 + (side - 12) / 2, tall * 0.55, Math.min(side * 0.3, tall * 0.28));
    box(side + 4, 8, w - side - 12, tall - 12, '#173049'); const x = side + 14, wide = w - side - 34;
    if (!r.done) { text(T('Question ', 'Pertanyaan ') + (r.asked.length + 1), x, 28, gold, small); paragraph(say(Q(r.node.q)), x, 54, wide, ink, big); }
    else {
      text(T(`After ${r.asked.length} questions the key says:`, `Setelah ${r.asked.length} pertanyaan:`), x, 28, gold, small); let y = paragraph(say(ORG(r.node).name), x, 54, wide, ink, big + 3);
      if (state.specimen === 12) paragraph(T('Compare it with the picture. Can this be right?', 'Bandingkan dengan gambarnya. Mungkinkah ini benar?'), x, y + 6, wide, rose, small);
      else if (r.wrong < 0) paragraph(T('All answers fit. Group: ', 'Semua jawaban cocok. Kelompok: ') + say(ORG(r.node).group) + '.', x, y + 6, wide, mint, small);
      else paragraph(T(`Your answer ${r.wrong + 1} does not fit this specimen: “${Q(r.asked[r.wrong].q).en}”`, `Jawabanmu nomor ${r.wrong + 1} tidak cocok untuk spesimen ini: “${Q(r.asked[r.wrong].q).id}”`), x, y + 6, wide, rose, small);
    }
    const left = under(r.node), cw = (w - 16) / 4, ch = (h - tall - 34) / 3; text(T('Still possible: ', 'Masih mungkin: ') + left.length + T(' of 12', ' dari 12'), 10, tall + 12, faint, small);
    ORGANISMS.forEach((o, i) => { const u = 8 + cw * (i % 4), v = tall + 26 + ch * Math.floor(i / 4), alive = left.includes(o.id); box(u + 2, v + 2, cw - 4, ch - 4, alive ? '#173049' : '#0e1c2c', r.done && alive ? (state.specimen < 12 && r.wrong < 0 ? mint : rose) : null); drawOrganism(ctx, o.id, u + cw / 2, v + ch * 0.4, Math.min(cw, ch) * 0.25, alive ? 1 : 0.16); text(say(o.name), u + cw / 2, v + ch * 0.83, alive ? ink : '#5a7088', phone ? 11.5 : 13, 'center'); });
    return r.done ? say(ORG(r.node).name) : say(Q(r.node.q));
  }

  let places = [];
  function drawBuild(w, h) {
    const list = groups(state.tree), phone = w < 480, unit = (w - 12) / Math.max(1, list.reduce((sum, g) => sum + Math.sqrt(g.ids.length), 0)), top = 22, low = h * 0.6, deep = Math.max(1, measure(state.tree).longest); let u = 6, count = 0;
    const seats = [], size_ = phone ? 11.5 : 14; places = [];
    (function place(n, level) { const me = { n }; seats.push(me); if (n.ids) { me.wide = unit * Math.sqrt(n.ids.length); me.x = u + me.wide / 2; u += me.wide; me.y = low; } else { me.number = ++count; const a = place(n.yes, level + 1), b = place(n.no, level + 1); me.x = (a.x + b.x) / 2; me.y = top + (low - top) * level / deep; me.kids = [[a, true], [b, false]]; } return me; })(state.tree, 0);
    for (const s of seats) for (const [kid, yes] of s.kids ?? []) { ctx.strokeStyle = yes ? mint : rose; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(kid.x, kid.y); ctx.stroke(); }
    for (const s of seats) if (s.kids) { ctx.beginPath(); ctx.arc(s.x, s.y, phone ? 10 : 14, 0, 2 * Math.PI); ctx.fillStyle = '#2c6ca8'; ctx.fill(); text(String(s.number), s.x, s.y + 0.5, '#fff', size_, 'center'); }
    const now = selected();
    for (const s of seats) if (s.n.ids) {
      const n = s.n.ids.length, wide = s.wide - 3, high = h - low - 34, cols = Math.max(1, Math.round(Math.sqrt(n * wide / high))), rows = Math.ceil(n / cols), cell = Math.min(wide / cols, high / rows), hit = { x: s.x - wide / 2, y: low, w: wide, h: Math.min(high, rows * cell + 8) };
      box(hit.x, hit.y, hit.w, hit.h, s.n === now ? 'rgba(255,212,121,0.2)' : '#173049', s.n === now ? gold : n === 1 ? mint : faint, s.n === now ? 3 : 1.5); s.n.ids.forEach((id, i) => drawOrganism(ctx, id, s.x + (i % cols - (Math.min(cols, n) - 1) / 2) * wide / cols, hit.y + 4 + cell * (Math.floor(i / cols) + 0.5), cell * 0.3));
      if (n > 1) { places.push({ ...hit, group: s.n }); text(String(n), s.x, hit.y + hit.h + 11, gold, size_, 'center'); } else if (!phone) { const words = say(ORG(s.n.ids[0]).name).split(' '); words.forEach((t, i) => text(t, s.x, hit.y + hit.h + 11 + 13 * i, mint, 11.5, 'center')); }
    }
    text(T('yes', 'ya'), 8, 14, mint, 13); text(T('no', 'tidak'), 38, 14, rose, 13);
    const m = measure(state.tree); return m.complete ? T('The key is complete', 'Kunci selesai') : T(`${places.length} groups to split`, `${places.length} kelompok belum terbagi`);
  }
  function render() {
    const w = cv.width, h = cv.height; if (w < 10) return; ctx.fillStyle = '#0d1b2b'; ctx.fillRect(0, 0, w, h);
    const name = T('Classification key', 'Kunci determinasi') + '. ' + (state.part === 'use' ? drawUse(w, h) : drawBuild(w, h)); if (cv.canvas.getAttribute('aria-label') !== name) cv.canvas.setAttribute('aria-label', name);
    dirty = false; size = cv.resizes;
  }

  const drag = dragHandle(cv.canvas, {
    hitTest: (x, y) => { if (state.part === 'use') return null; const i = places.findIndex((p) => x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h); return i < 0 ? null : i; },
    onStart(i) { state.chosen = open().indexOf(places[i]?.group); changed(); },
    handles: () => state.part === 'use' ? [] : places.map((p, i) => ({ id: i, x: p.x + p.w / 2, y: p.y + p.h / 2, label: T('Group: ', 'Kelompok: ') + p.group.ids.map((id) => say(ORG(id).name)).join(', ') })),
    cursor: 'default', hoverCursor: 'pointer',
  });

  const partChoice = select({ key: 'mode', label: L('Part', 'Bagian'), value: 'use', options: [{ value: 'use', label: L('use a key', 'memakai kunci') }, { value: 'build', label: L('build your own key', 'membuat kunci sendiri') }], onChange: (v) => { state.part = v; changed(); } });
  const specimen = select({ key: 'specimen', label: L('Specimen', 'Spesimen'), value: '1', options: NUMBERS.map((_, i) => ({ value: i === 12 ? 'x' : String(i + 1), label: i === 12 ? L('X, a visitor', 'X, tamu') : String(i + 1) })), onChange: (v) => { state.specimen = v === 'x' ? 12 : Number(v) - 1; state.answers = []; changed(); } });
  const answer = (yes) => { if (!follow(shown().id, state.answers).done) { state.answers.push(yes); changed(); } };
  const yes = button({ label: L('Yes', 'Ya'), primary: true, onClick: () => answer(true) }), no = button({ label: L('No', 'Tidak'), primary: true, onClick: () => answer(false) });
  const back = button({ label: L('One question back', 'Mundur satu pertanyaan'), onClick: () => { state.answers.pop(); changed(); } }), again = button({ label: L('Start again', 'Mulai lagi'), onClick: () => { state.answers = []; changed(); } });
  const notes = toggle({ key: 'facts', label: L('Field notes', 'Catatan lapangan'), value: false, onChange: (v) => { state.notes = v; changed(); } });
  const question = select({ key: 'q', label: L('Question for the yellow group', 'Pertanyaan untuk kelompok kuning'), value: 'eightLegs', options: QUESTIONS.map((q) => ({ value: q.key, label: L(q.en, q.id) })), onChange: () => { state.message = null; changed(); } });
  const cut = button({ label: L('Split the group', 'Bagi kelompok'), primary: true, onClick: () => {
    const group = selected(); if (!group) return; const before = clone(state.tree);
    if (split(group, question.value)) { state.past.push([before, state.chosen]); state.chosen = 0; state.message = null; } else state.message = L('Everyone in this group gives the same answer. The question does not split it.', 'Semua anggota kelompok ini memberi jawaban yang sama. Pertanyaan itu tidak membaginya.');
    changed();
  } });
  const undo = button({ label: L('Undo', 'Batalkan'), onClick: () => { const last = state.past.pop(); if (last) [state.tree, state.chosen] = last; state.message = null; changed(); } });
  const fresh = button({ label: L('New key', 'Kunci baru'), onClick: () => { state.tree = start(); state.past = []; state.chosen = 0; state.message = null; changed(); } });
  const words = document.createElement('div'); words.setAttribute('aria-live', 'polite'); words.style.cssText = 'font-size:0.94rem;line-height:1.5;white-space:pre-line';
  const useRow = row(yes, no), moreRow = row(back, again, notes), buildRow = row(cut, undo, fresh);
  controls.append(partChoice.el, specimen.el, useRow, moreRow, question.el, buildRow, words);

  function written() {
    let n = 0; const numbers = new Map(), lines = []; (function count(t) { if (!t.ids) { numbers.set(t, ++n); count(t.yes); count(t.no); } })(state.tree);
    const go = (t) => t.ids ? t.ids.map((id) => say(ORG(id).name)).join(', ') : T('go to ', 'ke ') + numbers.get(t);
    for (const [t, k] of numbers) lines.push(`${k}. ${say(Q(t.q))} ${T('Yes', 'Ya')}: ${go(t.yes)}. ${T('No', 'Tidak')}: ${go(t.no)}.`);
    return lines;
  }
  function refresh() {
    const using = state.part === 'use'; for (const el of [specimen.el, useRow, moreRow]) el.style.display = using ? '' : 'none'; for (const el of [question.el, buildRow]) el.style.display = using ? 'none' : '';
    if (using) {
      const r = follow(shown().id, state.answers), path = r.asked.map((a, i) => `${i + 1}. ${say(Q(a.q))} ${yesNo(a.yes)}`);
      words.textContent = [T('Look at the picture and answer with Yes or No. The notes tell what a picture cannot show.', 'Amati gambarnya lalu jawab Ya atau Tidak. Catatan lapangan memberi tahu apa yang tidak terlihat pada gambar.'), ...(state.notes ? [T('Field notes, all true for this specimen: ', 'Catatan lapangan, semuanya benar untuk spesimen ini: ') + shown().traits.map((k) => say(NOTES[k])).join('; ') + '.'] : []), ...path].join('\n');
    } else words.textContent = [say(state.message ?? L('Tap a group with two or more members, choose a question and split it. Go on until everybody stands alone.', 'Ketuk kelompok yang beranggota dua atau lebih, pilih pertanyaan, lalu bagi. Lanjutkan sampai setiap makhluk berdiri sendiri.')), ...written()].join('\n');
  }

  const cell = (key, name, digits) => ({ ...column(key, name), format: (v) => typeof v === 'number' ? fmt(v, digits) : v });
  const lab = labPanel({
    title: L('Keys on the test bench', 'Menguji kunci determinasi'), filename: 'dichotomous-key.csv',
    predict: L('How many yes/no questions are needed to pick out one organism among twelve?', 'Berapa pertanyaan ya/tidak yang diperlukan untuk menemukan satu makhluk di antara dua belas?'),
    procedure: [
      L('Use the key for specimens 1, 3, 10 and 12. Record each result. Which one takes the most questions, which the fewest?', 'Pakai kunci untuk spesimen 1, 3, 10, dan 12. Catat setiap hasilnya. Mana yang memerlukan pertanyaan terbanyak, mana yang paling sedikit?'),
      L('Identify visitor X and record. Which name does the key give? What do you conclude about the use of a key?', 'Tentukan nama tamu X dan catat. Nama apa yang diberikan kunci? Apa kesimpulanmu tentang pemakaian kunci?'),
      L('Build a key that starts with “Does it have eight legs?”. Split until everybody stands alone, then record.', 'Buat kunci yang dimulai dengan “Apakah kakinya delapan?”. Bagi terus sampai semua berdiri sendiri, lalu catat.'),
      L('Build a second key with a first question that makes two equal groups. Record. Compare the longest way and the mean way.', 'Buat kunci kedua dengan pertanyaan pertama yang menghasilkan dua kelompok sama besar. Catat. Bandingkan jalan terpanjang dan jalan rata-ratanya.'),
      L('Compare the number of questions in both keys. Can you build a complete key with fewer?', 'Bandingkan jumlah pertanyaan dalam kedua kunci. Bisakah kamu membuat kunci lengkap dengan pertanyaan lebih sedikit?'),
    ],
    columns: [{ ...column('name', L('Specimen or key', 'Spesimen atau kunci')), format: String }, { ...column('result', L('Result', 'Hasil')), format: String }, cell('questions', L('Questions', 'Pertanyaan'), 0), cell('longest', L('Longest way', 'Jalan terpanjang'), 0), cell('mean', L('Mean way', 'Jalan rata-rata'), 2)],
    graph: false,
    source: () => {
      if (state.part === 'use') { const r = follow(shown().id, state.answers); return r.done ? { name: state.specimen === 12 ? 'X' : String(state.specimen + 1), result: say(ORG(r.node).name), questions: r.asked.length, longest: '–', mean: '–' } : null; }
      const m = measure(state.tree); return m.complete ? { name: T('Key: ', 'Kunci: ') + say(Q(state.tree.q)), result: T('complete', 'lengkap'), questions: m.questions, longest: m.longest, mean: m.mean } : null;
    },
    conclude: L('What makes a good first question, and what can a key not do? Use your measurements.', 'Seperti apa pertanyaan pertama yang baik, dan apa yang tidak bisa dilakukan sebuah kunci? Gunakan pengukuranmu.'),
  });
  controls.append(lab.el); refresh(); render();
  const clock = loop(() => { if (dirty || size !== cv.resizes) render(); }); clock.start();
  return () => { clock.stop(); drag.destroy(); cv.destroy(); };
}
const NOTES = {
  animal: L('moves about by itself', 'berpindah tempat sendiri'), backbone: L('has a backbone', 'punya tulang belakang'), feathers: L('feathers', 'berbulu seperti burung'), fur: L('fur', 'berambut'), milk: L('feeds its young with milk', 'menyusui anaknya'), scales: L('scales', 'bersisik'), gills: L('gills all its life', 'berinsang seumur hidup'), aquatic: L('never leaves the water', 'tidak pernah meninggalkan air'), legs: L('has legs', 'punya kaki'), sixLegs: L('six legs', 'kaki enam'), eightLegs: L('eight legs', 'kaki delapan'), wings: L('wings', 'bersayap'), exoskeleton: L('hard outer skeleton', 'rangka luar keras'), segments: L('body made of rings', 'tubuh beruas-ruas'), moistSkin: L('smooth, moist skin', 'kulit licin dan lembap'), green: L('green, makes its own food', 'hijau, membuat makanan sendiri'), flowers: L('flowers and fruit', 'berbunga dan berbuah'), spores: L('spreads by spores', 'menyebar dengan spora'),
};
