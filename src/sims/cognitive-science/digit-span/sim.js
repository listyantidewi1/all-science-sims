import { createCanvas, loop } from '../../../lib/canvas.js';
import { select, button, row, slider } from '../../../lib/controls.js';
import { tr } from '../../../i18n/index.js';

const modes = {
  forward: { en: 'Forward', id: 'Maju' },
  backward: { en: 'Backward', id: 'Mundur' },
};

export function mount(root) {
  const picture = document.createElement('div');
  const controls = document.createElement('div');
  controls.className = 'sim-controls';
  root.append(picture, controls);
  const cv = createCanvas(picture, { aspect: 16 / 9 });
  cv.canvas.setAttribute('role', 'img');
  cv.canvas.setAttribute('aria-live', 'polite');

  let phase = 'idle', trial, index, since;
  const scores = {};
  const mode = select({
    label: { en: 'Mode', id: 'Urutan' }, value: 'forward',
    options: Object.entries(modes).map(([value, label]) => ({ value, label })),
    onChange: () => setPhase('idle'),
  });
  const length = slider({
    label: { en: 'Starting span', id: 'Jumlah angka awal' }, min: 3, max: 12, value: 4,
    onInput: () => setPhase('idle'),
  });
  const flash = slider({
    label: { en: 'Flash duration (ms)', id: 'Lama tampilan (ms)' }, min: 300, max: 1500,
    step: 50, value: 800, onInput: () => setPhase('idle'),
  });

  const input = document.createElement('input');
  input.type = 'text';
  input.inputMode = 'numeric';
  input.autocomplete = 'off';
  input.setAttribute('aria-label', tr({ en: 'Your digits', id: 'Jawaban kamu' }));
  input.style.cssText = 'font: 1.25rem monospace; min-height:44px; width:100%; text-align:center';
  input.addEventListener('input', validate);
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); submit(); }
  });

  const pad = Array.from({ length: 10 }, (_, digit) => button({
    label: String(digit), onClick: () => {
      if (input.value.length < input.maxLength) input.value += digit;
      validate();
    },
  }));
  pad.push(button({ label: { en: 'Delete', id: 'Hapus' }, onClick: () => {
    input.value = input.value.slice(0, -1);
    validate();
  } }));
  for (const key of pad) key.el.style.minWidth = key.el.style.minHeight = '44px';

  const start = button({ label: { en: 'Start trial', id: 'Mulai percobaan' }, primary: true, onClick: () => {
    const digits = Array.from({ length: length.value }, () => Math.floor(Math.random() * 10));
    trial = {
      digits, mode: mode.value, flash: flash.value,
      expected: (mode.value === 'forward' ? digits : [...digits].reverse()).join(''),
    };
    index = 0;
    since = performance.now();
    input.maxLength = digits.length;
    setPhase('showing');
  } });
  const send = button({ label: { en: 'Submit (Enter)', id: 'Kirim (Enter)' }, onClick: submit });
  const reset = button({ label: { en: 'Reset', id: 'Atur ulang' }, onClick: clear });
  controls.append(mode.el, length.el, flash.el, row(start, reset), input, row(...pad), send.el);

  function clear() {
    for (const key in modes) scores[key] = { correct: 0, total: 0, best: 0 };
    length.value = 4;
    trial = null;
    setPhase('idle');
  }

  function validate() {
    input.value = input.value.replace(/[^0-9]/g, '');
    send.el.disabled = phase !== 'input' || input.value.length !== trial.digits.length;
  }

  function setPhase(next) {
    phase = next;
    const busy = phase === 'showing' || phase === 'input';
    for (const field of [mode, length, flash]) field.el.querySelector('input,select').disabled = busy;
    start.el.disabled = busy;
    input.disabled = phase !== 'input';
    for (const key of pad) key.el.disabled = input.disabled;
    if (phase !== 'result') input.value = '';
    validate();
    if (phase === 'input') input.focus({ preventScroll: true });
  }

  function submit() {
    if (phase !== 'input' || send.el.disabled) return;
    const score = scores[trial.mode];
    score.total++;
    trial.correct = input.value === trial.expected;
    if (trial.correct) {
      score.correct++;
      score.best = Math.max(score.best, trial.digits.length);
      length.value = Math.min(12, trial.digits.length + 1);
    }
    setPhase('result');
    start.el.focus({ preventScroll: true });
  }

  function draw() {
    const { ctx, width: w, height: h } = cv;
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, w, h);
    let title, text;
    if (phase === 'showing') {
      title = (index + 1) + ' / ' + trial.digits.length;
      text = performance.now() - since < trial.flash ? String(trial.digits[index]) : '';
    } else if (phase === 'input') {
      title = tr(trial.mode === 'forward'
        ? { en: 'Enter the digits in order', id: 'Ketik angka sesuai urutan' }
        : { en: 'Enter the digits in reverse', id: 'Ketik angka dari belakang' });
      text = input.value || '…';
    } else if (phase === 'result') {
      title = tr(trial.correct ? { en: 'Correct', id: 'Benar' } : { en: 'Expected order', id: 'Urutan yang benar' });
      text = trial.expected;
    } else {
      title = tr(modes[mode.value]);
      text = length.value + tr({ en: ' digits', id: ' angka' });
    }
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 17px system-ui';
    ctx.fillText(title, w / 2, h * 0.22, w - 20);
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold ' + (phase === 'showing' ? h * 0.54 : Math.min(44, w / 9)) + 'px monospace';
    ctx.fillText(text, w / 2, h * 0.72, w - 20);
    const label = title + ' · ' + text;
    if (cv.canvas.getAttribute('aria-label') !== label) cv.canvas.setAttribute('aria-label', label);
    ctx.textAlign = 'left';
    ctx.font = '14px system-ui';
    ctx.fillStyle = '#fff';
    cv.readout(0,0,w,60);
    Object.entries(scores).forEach(([key, s], i) => {
      const correct = tr({ en: 'correct', id: 'benar' });
      const longest = tr({ en: 'longest correct', id: 'terpanjang benar' });
      ctx.fillText(tr(modes[key]) + ' · ' + correct + ' ' + s.correct + '/' + s.total +
        ' · ' + longest + ' ' + (s.best || '–'), 8, 18 + 23*i);
    });
  }

  clear();
  const animator = loop(() => {
    if (phase === 'showing' && performance.now() - since >= trial.flash + 200) {
      since = performance.now();
      if (++index === trial.digits.length) setPhase('input');
    }
    draw();
  });
  animator.start();
  return () => { animator.stop(); cv.destroy(); };
}
