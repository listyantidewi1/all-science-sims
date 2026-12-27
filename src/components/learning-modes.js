import { tr } from '../i18n/index.js';
import { loadDetails } from './sim-shell.js';

const T = (en, id) => tr({ en, id });
function element(tag, text, cls) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (cls) el.className = cls;
  return el;
}
function button(label, action) {
  const el = element('button', label, 'btn');
  el.type = 'button';
  el.addEventListener('click', action);
  return el;
}
function note(label) {
  const field = element('label', label);
  const input = element('textarea');
  input.rows = 2;
  field.append(input);
  return field;
}

function labGuide(panel, primary) {
  const guide = element('div', null, 'learning-guide');
  guide.append(element('p', primary
    ? T('Make a guess. Try it. What did you see that helped you decide?', 'Coba tebak dulu. Lalu coba sendiri. Apa yang kamu lihat sampai kamu yakin?')
    : T('Predict the outcome. Follow the lab steps and record your observations. Which observation supports or challenges your prediction?',
        'Buat prediksi. Ikuti langkah praktikum dan catat hasilnya. Pengamatan mana yang mendukung atau membantah prediksimu?')));
  // Jump to the actual worksheet. Keep one copy of the evidence and its export.
  for (const [selector, label] of [
    ['.lab-answer--predict', T('Predict', 'Prediksi')],
    ['.lab-procedure', T('Steps', 'Langkah')],
    ['.lab-record', T('Measure', 'Ukur')],
    ['.lab-answer--conclude', T('Explain', 'Jelaskan')],
  ]) {
    const target = panel.querySelector(selector);
    if (!target) continue;
    if (target.matches('ol')) target.tabIndex = -1;
    guide.append(button(label, () => {
      target.focus({ preventScroll: true });
      target.closest('.lab-part').scrollIntoView({ block: 'start' });
    }));
  }
  return guide;
}

function notebook(tasks, primary) {
  const box = element('div', null, 'learning-notebook');
  const prompt = element('select');
  prompt.setAttribute('aria-label', T('Choose an activity', 'Pilih kegiatan'));
  tasks.forEach((_, i) => prompt.add(new Option(T('Activity ', 'Kegiatan ') + (i + 1), i)));
  const sheets = tasks.map((task, i) => {
    const sheet = element('div');
    sheet.hidden = i !== 0;
    sheet.append(element('p', task),
      note(T('What do you think will happen?', 'Apa yang kamu duga akan terjadi?')),
      note(T('First try · What did you do and notice?', 'Percobaan pertama · Apa yang kamu lakukan dan amati?')),
      note(primary
        ? T('Try again · Change one thing. What happened?', 'Coba lagi · Ubah satu hal. Apa yang terjadi?')
        : T('Second trial · Repeat or change one factor. What stayed the same?', 'Percobaan kedua · Ulangi atau ubah satu faktor. Apa yang tetap sama?')),
      note(T('Compare both observations. Would you change your prediction? Why?', 'Bandingkan kedua hasilnya. Apakah kamu akan mengubah prediksimu? Mengapa?')));
    return sheet;
  });
  prompt.addEventListener('change', () => sheets.forEach((s, i) => { s.hidden = i !== prompt.selectedIndex; }));
  box.append(prompt, ...sheets);
  return box;
}

function challenges(questions, primary) {
  const box = element('div', null, 'learning-challenge');
  let index = 0;
  const cards = questions.map(({ q, a }, i) => {
    const card = element('div');
    card.hidden = i !== 0;
    const heading = element('h3', T('Question ', 'Pertanyaan ') + (i + 1) + ' / ' + questions.length);
    heading.tabIndex = -1;
    const response = note(T('Your explanation', 'Penjelasanmu'));
    const input = response.querySelector('textarea');
    const hint = element('details');
    hint.append(element('summary', T('Hint', 'Petunjuk')), element('p', primary
      ? T('Try it once and describe what you see. What could you change to check your idea?', 'Coba sekali dan ceritakan apa yang kamu lihat. Apa yang bisa kamu ubah untuk memeriksa dugaanmu?')
      : T('Identify the given information. Test a simple case or find an observation that could disprove your idea.',
          'Tentukan informasi yang diketahui. Uji kasus sederhana atau cari pengamatan yang bisa membantah dugaanmu.')));
    const model = element('div', null, 'learning-example');
    model.hidden = true;
    model.append(element('strong', T('Sample explanation', 'Contoh penjelasan')), element('p', a),
      element('p', T('What would you add or revise? Try a new example.', 'Apa yang ingin kamu tambahkan atau perbaiki? Coba contoh baru.')));
    const compare = button(T('Compare answers', 'Bandingkan jawaban'), () => {
      model.hidden = !model.hidden;
      compare.setAttribute('aria-expanded', String(!model.hidden));
      compare.textContent = model.hidden ? T('Compare answers', 'Bandingkan jawaban') : T('Hide example', 'Sembunyikan contoh');
    });
    compare.setAttribute('aria-expanded', 'false');
    compare.disabled = true;
    input.addEventListener('input', () => {
      if (!input.value.trim() && !model.hidden) compare.click();
      compare.disabled = !input.value.trim();
    });
    card.append(heading, element('p', q), response, hint, compare, model);
    return card;
  });
  function move(n) {
    cards[index].hidden = true;
    index += n;
    cards[index].hidden = false;
    prev.disabled = index === 0;
    next.disabled = index === cards.length - 1;
    cards[index].querySelector('h3').focus();
  }
  const prev = button(T('Previous', 'Sebelumnya'), () => move(-1));
  const next = button(T('Next', 'Berikutnya'), () => move(1));
  prev.disabled = true;
  next.disabled = cards.length < 2;
  box.append(...cards, prev, next);
  return box;
}

export function buildLearningModes(sim, stage) {
  const root = element('div', null, 'learning-modes');
  const group = element('div', null, 'learning-switch');
  group.setAttribute('role', 'group');
  group.setAttribute('aria-label', T('Learning mode', 'Cara belajar'));
  const content = element('div', null, 'learning-content');
  const primary = sim.grade.some(g => g <= 6);
  const panels = [];
  let active = 0;
  const buttons = [T('Explore', 'Jelajahi'), T('Investigate', 'Selidiki'), T('Challenge', 'Tantangan')]
    .map((label, i) => button(label, () => show(i)));
  async function show(i) {
    active = i;
    buttons.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
    content.replaceChildren();
    content.hidden = !i;
    if (!i) return;
    const lab = stage.querySelector('.lab-panel');
    if (!panels[i]) {
      if (i === 1 && lab) panels[i] = labGuide(lab, primary);
      else {
        content.append(element('p', T('Loading…', 'Memuat…')));
        try {
          const d = await loadDetails(sim);
          if (active !== i || panels[i]) return;
          panels[i] = i === 1 ? notebook(tr(d.tryThis), primary) : challenges(tr(d.learn.questions), primary);
        } catch {
          if (active === i) content.textContent = T('Choose the mode again to retry.', 'Pilih lagi cara belajar ini untuk mencoba kembali.');
          return;
        }
      }
    }
    content.replaceChildren(panels[i]);
    if (i === 2 || !lab) content.append(element('small', T(
      'Drafts last until you reload, leave or change language.',
      'Drafmu hilang saat kamu memuat ulang, meninggalkan halaman, atau mengganti bahasa.')));
  }
  group.append(...buttons);
  root.append(group, content);
  // Keep typing and native keyboard controls out of simulation shortcuts.
  root.addEventListener('keydown', e => e.stopPropagation());
  root.addEventListener('keyup', e => e.stopPropagation());
  show(0);
  return root;
}
