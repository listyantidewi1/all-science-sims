import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, toggle, button } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { num, getLocale } from '../../../i18n/index.js';
import { gcd, lcm, moments, roundTime, tapError } from './rhythm.js';
import smallUrl from './small.webp';
import bigUrl from './big.webp';
import malletUrl from './mallet.webp';

const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const INK = '#292524', RED = '#dc2626';
const COL = { a: '#c2410c', b: '#1d4ed8' };
const AHEAD = 0.25; // s: beats are handed to the sound card this long before they sound
const KEEP = 8; // taps on the chart
// The two rendered drums in cm: width and height of the picture, height of the middle of the skin above its lower edge,
// and where they stand inside the ring (x of the middle, y of the lower edge, from the middle of the ring).
const DRUM = { a: { w: 27.49, h: 29.67, skin: 21.68, x: -20.5, y: 21 }, b: { w: 38.82, h: 44.11, skin: 33.05, x: 13.5, y: 21 } };
const STICK = { w: 29, h: 7.2, head: 25, k: 0.72 }; // the mallet: its picture, where the head is, drawn at 72 %

export function mount(rootEl) {
  const T = (en, id) => (getLocale() === 'id' ? id : en);
  const main = document.createElement('div');
  const canvasWrap = document.createElement('div');
  const words = document.createElement('div');
  words.style.cssText = 'display:grid;gap:10px;padding:12px 16px 14px';
  main.append(canvasWrap, words);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const state = { a: 3, b: 4, bpm: 90, sound: 'both', steps: true, playing: false, stepAt: -1, stepped: 0, whole: false, taps: [] };
  const count = (d) => state[d], round = () => roundTime(state.a, state.bpm);
  const names = () => ({ a: T('small drum', 'gendang kecil'), b: T('big drum', 'gendang besar') });
  const plays = (d) => state.sound === 'both' || state.sound === d;

  // ---- The clock. All times are seconds on the clock of the sound card; without sound, on the clock of the page.
  const AC = window.AudioContext || window.webkitAudioContext;
  let ac = null, noSound = !AC, offsets = [], pressed = null;
  let t0 = 0, since = 0, next = { a: 0, b: 0 }, voices = [];
  const struck = { a: -9, b: -9 }, tapped = { a: -9, b: -9 }; // when a drum was last hit by "Next beat" or by the student
  const now = () => (noSound || !ac ? performance.now() / 1000 : ac.currentTime);
  function wake() {
    if (noSound) return;
    if (!ac) try { ac = new AC({ latencyHint: 'interactive' }); } catch { ac = null; noSound = true; return; }
    if (ac.state !== 'running') { offsets = []; ac.resume()?.catch?.(() => {}); }
  }
  /** Which moment of the audio clock comes out of the loudspeaker at this moment of the page clock (ms)? */
  function sample() {
    const p = performance.now(), s = ac.getOutputTimestamp?.();
    let o = ac.currentTime - (ac.outputLatency || ac.baseLatency || 0) - p / 1000;
    if (s && s.contextTime > 0 && s.performanceTime > 0) { const better = s.contextTime - s.performanceTime / 1000; if (Math.abs(better - o) < 0.5) o = better; }
    offsets.push(o);
    if (offsets.length > 25) offsets.shift();
  }
  function heard(ms = performance.now()) {
    if (noSound || !ac) return ms / 1000;
    if (!offsets.length) sample();
    return ms / 1000 + [...offsets].sort((x, y) => x - y)[offsets.length >> 1]; // the middle one: single readings jump by some ms
  }

  // ---- The sound of the drums, made here
  let noise = null;
  function strike(d, t) {
    if (noSound || !ac) return;
    const out = ac.createGain(), end = t + (d === 'a' ? 0.22 : 0.5), nodes = [];
    out.connect(ac.destination);
    const tone = (type, f0, f1, level, len) => {
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + 0.06);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(level, t + 0.001); g.gain.exponentialRampToValueAtTime(0.0005, t + len);
      o.connect(g).connect(out); o.start(t); o.stop(end); nodes.push(o);
    };
    if (d === 'a') { tone('sine', 520, 410, 0.36, 0.16); tone('triangle', 900, 760, 0.1, 0.06); }
    else { tone('sine', 150, 92, 0.42, 0.42); tone('triangle', 260, 180, 0.17, 0.16); }
    if (!noise) { noise = ac.createBuffer(1, Math.round(ac.sampleRate * 0.05), ac.sampleRate); const n = noise.getChannelData(0); for (let i = 0; i < n.length; i++) n[i] = (Math.random() * 2 - 1) * (1 - i / n.length) ** 3; }
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = noise; f.type = 'bandpass'; f.frequency.value = d === 'a' ? 2100 : 700; g.gain.value = d === 'a' ? 0.3 : 0.35;
    s.connect(f).connect(g).connect(out); s.start(t); nodes.push(s);
    voices = voices.filter((v) => v.end > ac.currentTime);
    voices.push({ t, end, stop: () => { out.disconnect(); for (const x of nodes) try { x.stop(); } catch { /* it has ended */ } } });
  }

  // ---- The plan: beat k of a drum with n beats sounds at t0 + k · round / n. Nothing is added up, so nothing drifts.
  function plan() {
    if (!state.playing) return;
    const c = now(), R = round();
    for (const d of ['a', 'b']) {
      for (let t; (t = t0 + (next[d] * R) / count(d)) < c + AHEAD; next[d]++) if (t > c - 0.03 && plays(d)) strike(d, Math.max(t, c));
    }
  }
  function hush(after = -1) { voices = voices.filter((v) => (v.t > after ? (v.stop(), false) : true)); }
  /** Change a setting while the drums play: the round goes on from the same place. */
  function change(set) {
    if (!state.playing) { set(); return; }
    const c = now() + 0.03;
    if (c < t0) { set(); return; }
    const p = ((c - t0) / round()) % 1;
    hush(c);
    set();
    t0 = c - p * round(); since = c;
    next = { a: Math.ceil(p * state.a - 1e-9), b: Math.ceil(p * state.b - 1e-9) };
    plan();
  }
  function play() {
    wake();
    pressed = { ms: performance.now(), t: ac?.currentTime };
    Object.assign(state, { playing: true, stepAt: -1, stepped: 0, whole: false, taps: [] });
    t0 = since = now() + 0.15; next = { a: 0, b: 0 };
    plan(); refresh();
  }
  function stop() { state.playing = false; hush(); refresh(); }
  function nextBeat() {
    if (state.playing) return;
    wake();
    const list = moments(state.a, state.b);
    state.stepAt = (state.stepAt + 1) % list.length; state.stepped++;
    if (state.stepped > list.length) state.whole = true;
    for (const d of ['a', 'b']) if (list[state.stepAt][d]) { struck[d] = performance.now(); if (plays(d)) strike(d, now() + 0.01); }
    refresh();
  }

  // ---- Tapping along
  function tap(d, e) {
    wake();
    const ms = e && Math.abs(performance.now() - e.timeStamp) < 1000 ? e.timeStamp : performance.now(); // when the finger came down, not when the page found time for it
    tapped[d] = performance.now();
    if (!state.playing) { if (!noSound) strike(d, now() + 0.005); struck[d] = tapped[d]; state.freeTap = true; refresh(); return; }
    const t = heard(ms), gap = round() / count(d);
    if (t < t0 - gap / 2) return;
    state.taps.push({ d, err: tapError(t, t0, gap) * 1000, at: (((t - t0) / round()) % 1 + 1) % 1, finger: e?.pointerId });
    if (state.taps.length > KEEP) state.taps.shift();
    refresh();
  }
  // A finger that came down on a drum but then scrolls the page has not tapped.
  const onCancel = (e) => { const n = state.taps.length; state.taps = state.taps.filter((q, i) => i < n - 1 || q.finger !== e.pointerId); if (state.taps.length < n) refresh(); };
  window.addEventListener('pointercancel', onCancel);
  const typing = (el) => el?.closest?.('input:not([type=range]):not([type=checkbox]), textarea, select, [contenteditable]');
  const onKey = (e) => {
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || typing(e.target)) return;
    const d = { KeyF: 'a', KeyJ: 'b' }[e.code];
    if (d) { e.preventDefault(); tap(d, e); }
  };
  window.addEventListener('keydown', onKey);
  const onHide = () => { if (document.hidden && state.playing) stop(); }; // a hidden page may not keep time
  document.addEventListener('visibilitychange', onHide);
  function tapButton(d, label) {
    const b = button({ label });
    b.el.style.cssText = 'flex:1 1 0;min-width:0;min-height:52px;text-align:left;touch-action:manipulation;user-select:none;-webkit-user-select:none';
    let done = -9999;
    b.el.addEventListener('pointerdown', (e) => { if (e.button > 0) return; done = performance.now(); tap(d, e); });
    b.el.addEventListener('keydown', (e) => { if (e.key !== ' ' && e.key !== 'Enter') return; e.preventDefault(); if (!e.repeat) { done = performance.now(); tap(d, e); } });
    b.el.addEventListener('keyup', (e) => { if (e.key === ' ') e.preventDefault(); });
    b.el.addEventListener('click', (e) => { if (performance.now() - done > 700) tap(d, e); }); // a screen reader only clicks
    return b;
  }

  // ---- Under the picture
  const line = (css) => { const p = document.createElement('div'); p.style.cssText = css; return p; };
  const bar = () => line('display:flex;gap:12px;flex-wrap:wrap');
  const runB = button({ label: { en: 'Play', id: 'Mainkan' }, primary: true, onClick: () => (state.playing ? stop() : play()) });
  const nextB = button({ label: { en: 'Next beat', id: 'Ketukan berikutnya' }, onClick: nextBeat });
  for (const b of [runB, nextB]) b.el.style.cssText = 'flex:1 1 0;min-width:0;max-width:260px;min-height:44px;text-align:left';
  const buttons = bar(), tapBar = bar();
  buttons.append(runB.el, nextB.el);
  const keys = !matchMedia('(hover: none)').matches, key = (k) => (keys ? { en: ` (key\u00a0${k})`, id: ` (tombol\u00a0${k})` } : { en: '', id: '' }), F = key('F'), J = key('J'); // a phone has no keys
  const tapA = tapButton('a', { en: `Tap small drum${F.en}`, id: `Ketuk gendang kecil${F.id}` }), tapB = tapButton('b', { en: `Tap big drum${J.en}`, id: `Ketuk gendang besar${J.id}` });
  tapA.el.style.borderLeft = `5px solid ${COL.a}`; tapB.el.style.borderLeft = `5px solid ${COL.b}`;
  tapBar.append(tapA.el, tapB.el);
  const tapLine = line('font-weight:600;font-size:15px;min-height:2.9em;line-height:1.45'), message = line('font-size:15px;line-height:1.45'), facts = line('display:flex;flex-wrap:wrap;gap:4px 24px;font-size:15px'), note = line('font-size:13px;line-height:1.5;color:var(--color-text-muted)');
  message.setAttribute('role', 'status');
  words.append(buttons, tapBar, tapLine, message, facts, note);
  note.textContent = T('Round dot: small drum. Square: big drum. A dot inside a square: both sound at the same moment, and the number counts the small drum. Your own taps make no sound while the drums play. 1000 ms (milliseconds) = 1 second. Wireless headphones and loudspeakers can make every tap seem early or late.',
    'Bulatan: gendang kecil. Kotak: gendang besar. Bulatan di dalam kotak: keduanya berbunyi pada saat yang sama, dan angkanya milik gendang kecil. Ketukanmu sendiri tidak berbunyi selama gendang dimainkan. 1.000 ms (milidetik) = 1 detik. Headphone atau speaker nirkabel bisa membuat semua ketukan tampak terlalu cepat atau terlalu lambat.');

  const say = (el, html) => { if (el.dataset.t !== html) { el.dataset.t = html; el.innerHTML = html; } };
  const speed = (v) => num(v, Math.abs(v - Math.round(v)) < 0.05 ? 0 : 1);
  function together() {
    const n = gcd(state.a, state.b);
    return T(`${n} ${n === 1 ? 'time' : 'times'}`, `${n} kali`);
  }
  function refresh() {
    dirty = true;
    const N = names(), L = lcm(state.a, state.b);
    runB.label = state.playing ? { en: 'Stop', id: 'Berhenti' } : { en: 'Play', id: 'Mainkan' };
    nextB.el.disabled = state.playing; nextB.el.style.opacity = state.playing ? 0.45 : 1;
    nextB.el.title = state.playing ? T('Press Stop first', 'Tekan Berhenti dahulu') : '';
    say(facts, `<span>${T('Small steps in one round', 'Langkah kecil dalam satu putaran')}: <b>${L}</b></span><span>${T('One round', 'Satu putaran')}: <b>${num(round(), 2)}&nbsp;${T('s', 'detik')}</b></span><span>${T('Big drum', 'Gendang besar')}: <b>${speed((state.bpm * state.b) / state.a)}</b> ${T('beats per minute', 'ketukan per menit')}</span>`);
    let text;
    const list = moments(state.a, state.b), here = list[state.stepAt];
    if (here) text = `${T('Step', 'Langkah')} ${here.step}: ${here.a && here.b ? T('both drums together', 'kedua gendang bersamaan') : here.a ? N.a : N.b}.${state.whole ? ` ${T('In one round, both sound together', 'Dalam satu putaran, keduanya berbunyi bersamaan')} ${together()}.` : ''}`;
    else if (state.whole && state.sound === 'both') text = `${T('One whole round is over. In one round, both drums sound together', 'Satu putaran penuh sudah selesai. Dalam satu putaran, kedua gendang berbunyi bersamaan')} <b>${together()}</b>.`;
    else if (state.playing) text = T('Listen to one whole round. The red pointer goes round once.', 'Dengarkan satu putaran penuh. Penunjuk merah berputar satu kali.');
    else text = T('Press Play to hear one round after another, or “Next beat” to go slowly, beat by beat.', 'Tekan Mainkan untuk mendengar putaran demi putaran, atau “Ketukan berikutnya” untuk maju pelan-pelan, satu demi satu.');
    if (noSound && state.playing) text += T(' There is no sound on this device. The picture keeps time.', ' Tidak ada suara di perangkat ini. Gambarnya tetap berjalan tepat waktu.');
    say(message, text);
    const last = state.taps.at(-1);
    if (!last) say(tapLine, state.playing ? T('Now tap along with one drum.', 'Sekarang ikutlah mengetuk satu gendang.') : state.freeTap ? T('Press Play, then tap along with one drum.', 'Tekan Mainkan, lalu ikutlah mengetuk satu gendang.') : keys ? T('You can tap along: on a drum in the picture, on a button, or with a key.', 'Kamu bisa ikut mengetuk: pada gendang di gambar, dengan tombol di layar, atau dengan papan ketik.') : T('You can tap along: on a drum in the picture or on a button.', 'Kamu bisa ikut mengetuk: pada gendang di gambar atau dengan tombol di bawahnya.'));
    else {
      const e = Math.round(last.err), n = state.taps.length, mean = Math.round(state.taps.reduce((s, x) => s + Math.abs(x.err), 0) / n);
      const side = state.taps.filter((x) => x.err > 0).length, name = N[last.d];
      let s = `${name[0].toUpperCase()}${name.slice(1)}: ${e === 0 ? T('exactly on the beat', 'tepat pada ketukan') : `${num(Math.abs(e))}&nbsp;ms ${e < 0 ? T('too early', 'terlalu cepat') : T('too late', 'terlalu lambat')}`}.`;
      if (n > 1) s += ` ${T(`Average error of your last ${n} taps`, `Rata-rata selisih ${n} ketukan terakhirmu`)}: ${num(mean)}&nbsp;ms.`;
      if (n === KEEP && (side >= 7 || side <= 1)) s += ` ${side >= 7 ? T('Mostly too late.', 'Sebagian besar terlalu lambat.') : T('Mostly too early.', 'Sebagian besar terlalu cepat.')}`;
      say(tapLine, s);
    }
    const label = T(`Ring for one round. The small drum plays ${state.a} beats and the big drum ${state.b} beats, evenly spread. The round has ${L} small steps. ${state.playing ? 'The drums are playing.' : 'The drums are silent.'}`,
      `Lingkaran untuk satu putaran. Gendang kecil memainkan ${state.a} ketukan dan gendang besar ${state.b} ketukan dengan jarak yang sama. Satu putaran punya ${L} langkah kecil. ${state.playing ? 'Gendang sedang dimainkan.' : 'Gendang sedang diam.'}`);
    if (cv.canvas.getAttribute('aria-label') !== label) cv.canvas.setAttribute('aria-label', label);
  }

  // ---- The picture
  let view = null, dirty = true;
  function layout(W) {
    const wide = W >= 600, box = wide ? Math.min(W * 0.62, 540) : W, R = Math.min(box / 2 - 46, wide ? 230 : 150), ringH = 2 * (R + 42);
    const chart = wide ? { x: box + 6, y: ringH / 2 - 132, w: W - box - 26, row: 24 } : { x: 16, y: ringH + 2, w: W - 32, row: 8 };
    return { W, H: Math.round(wide ? ringH : ringH + 128), wide, R, x: box / 2, y: ringH / 2, u: (R - 22) / 42, chart };
  }
  const cv = createCanvas(canvasWrap, { aspect: (w) => w / layout(w).H });
  cv.canvas.setAttribute('role', 'img');
  cv.canvas.style.touchAction = 'manipulation'; // two quick taps are two taps, not a zoom
  view = layout(cv.width);
  const pics = {};
  for (const [k, url] of [['a', smallUrl], ['b', bigUrl], ['stick', malletUrl]]) { const i = new Image(); i.onload = () => { pics[k] = i; dirty = true; }; i.src = url; }

  const angle = (part) => part * 2 * Math.PI - Math.PI / 2;
  const at = (part, r) => [view.x + r * Math.cos(angle(part)), view.y + r * Math.sin(angle(part))];
  const skin = (d) => ({ x: view.x + DRUM[d].x * view.u, y: view.y + (DRUM[d].y - DRUM[d].skin) * view.u });
  function drumAt(x, y) {
    for (const d of ['a', 'b']) { const D = DRUM[d]; if (Math.abs(x - view.x - D.x * view.u) < (D.w / 2) * view.u && y < view.y + D.y * view.u && y > view.y + (D.y - D.h) * view.u) return d; }
    return null;
  }
  const down = (e) => { if (e.button > 0) return; const p = cv.at(e), d = drumAt(p.x, p.y); if (d) tap(d, e); };
  const over = (e) => { const p = cv.at(e); cv.canvas.style.cursor = drumAt(p.x, p.y) ? 'pointer' : ''; };
  cv.canvas.addEventListener('pointerdown', down);
  cv.canvas.addEventListener('pointermove', over);

  function mark(ctx, x, y, r, a, b, glow) { // one place on the ring: a dot, a square, or a dot inside a square
    const disc = (q) => { ctx.beginPath(); ctx.arc(x, y, q, 0, 7); };
    if (glow > 0) { ctx.fillStyle = `rgba(250,204,21,${0.75 * glow})`; disc(r * 1.35 + 9 * glow); ctx.fill(); }
    ctx.lineWidth = Math.max(1, r * 0.14); ctx.strokeStyle = '#fff';
    if (b) {
      const s = a ? r * 1.22 : r * 0.92; ctx.fillStyle = COL.b;
      ctx.beginPath(); ctx.roundRect(x - s, y - s, 2 * s, 2 * s, s * 0.25); ctx.fill(); ctx.stroke();
    }
    if (a) { ctx.fillStyle = COL.a; disc(b ? r * 0.78 : r); ctx.fill(); ctx.stroke(); }
  }
  function ring(ctx, part, h, playing) {
    const { R, x, y } = view, n = state.a, m = state.b, L = lcm(n, m), list = moments(n, m);
    // a wooden ring, lit from the upper left
    ctx.save();
    ctx.shadowColor = 'rgba(60,40,20,.35)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3;
    const wood = ctx.createLinearGradient(x - R, y - R, x + R, y + R);
    wood.addColorStop(0, '#f0d9b0'); wood.addColorStop(0.5, '#dfbf8d'); wood.addColorStop(1, '#c79f68');
    ctx.strokeStyle = wood; ctx.lineWidth = 30; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.stroke();
    ctx.restore();
    ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(120,80,40,.55)';
    for (const r of [R - 15, R + 15]) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(120,80,40,.16)';
    for (const r of [R - 9, R - 3, R + 4, R + 10]) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); }
    const arc = (2 * Math.PI * R) / L; // px between two small steps
    if (state.steps) {
      ctx.strokeStyle = 'rgba(68,45,20,.75)'; ctx.lineWidth = arc < 7 ? 0.8 : 1.4;
      ctx.beginPath();
      for (let i = 0; i < L; i++) { ctx.moveTo(...at(i / L, R - 15)); ctx.lineTo(...at(i / L, R + 15)); }
      ctx.stroke();
      ctx.fillStyle = '#57534e'; ctx.font = `600 ${view.wide ? 13 : 11}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const busy = new Set(list.map((k) => k.step)), all = arc > 21;
      let last = -99;
      for (let i = 1; i < L; i++) {
        if (!all && (!busy.has(i) || (i - last) * arc < 21)) continue;
        if ((L - i) * arc < 36) continue; // here stands the number of the last step
        last = i; const p = at(i / L, R + 29); ctx.fillText(String(i), ...p);
      }
      ctx.fillStyle = INK; ctx.textAlign = 'right'; ctx.fillText(String(L), x - 6, y - R - 28); ctx.textAlign = 'left'; ctx.fillText('0', x + 6, y - R - 28);
      ctx.strokeStyle = '#78716c'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(x, y - R - 36); ctx.lineTo(x, y - R - 17); ctx.stroke();
      ctx.textBaseline = 'alphabetic';
    }
    // beats: one place on the ring for each moment, whoever plays
    const gapMin = Math.min(...list.map((k, i) => ((list[i + 1]?.step ?? L) - k.step))) * arc, r = Math.max(3.4, Math.min(11, gapMin * 0.42));
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `700 ${view.wide ? 12 : 11}px ${FONT}`;
    for (const k of list) {
      let glow = 0;
      if (playing) { const ago = (((part - k.step / L) % 1) + 1) % 1 * round(); glow = Math.max(0, 1 - ago / 0.18); }
      else if (list[state.stepAt] === k) glow = 0.8;
      const a = k.a && plays('a'), b = k.b && plays('b'), [px, py] = at(k.step / L, R);
      const silent = (d, q) => { ctx.strokeStyle = COL[d]; ctx.lineWidth = 1.5; ctx.beginPath(); d === 'a' ? ctx.arc(px, py, q, 0, 7) : ctx.rect(px - q, py - q, 2 * q, 2 * q); ctx.stroke(); }; // only the outline of a drum that is switched off
      if (!a && !b) { silent(k.a ? 'a' : 'b', r * 0.8); continue; }
      mark(ctx, px, py, r, a, b, glow);
      if (k.a && !a) silent('a', r * 1.5); else if (k.b && !b) silent('b', r * 1.3);
      if (r > 9.5) { ctx.fillStyle = '#fff'; ctx.fillText(String(a ? k.a : k.b), px, py + 0.5); }
    }
    ctx.textBaseline = 'alphabetic';
    // the taps of the student, just outside the ring
    state.taps.forEach((q, i) => { ctx.strokeStyle = COL[q.d]; ctx.globalAlpha = 0.35 + (0.65 * (i + 1)) / state.taps.length; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(...at(q.at, R + 16)); ctx.lineTo(...at(q.at, R + 23)); ctx.stroke(); });
    ctx.globalAlpha = 1;
    // the pointer, inside the ring
    const tip = at(part, R - 14), l = at(part - 9 / (2 * Math.PI * R), R - 29), q = at(part + 9 / (2 * Math.PI * R), R - 29);
    ctx.fillStyle = RED; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(...tip); ctx.lineTo(...l); ctx.lineTo(...q); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  /** How high the mallet is: 0 = on the skin, 1 = up. It comes down just before a beat and is on the skin when it sounds. */
  function lift(d, h, playing) {
    const own = (performance.now() - struck[d]) / 1000;
    if (still) return playing || own < 0.25 ? 0.25 : 1;
    if (!playing || !plays(d)) return own < 0.3 ? Math.min(1, Math.max(0, own - 0.03) / 0.2) : 1;
    const gap = round() / count(d), x = h - t0;
    if (x < 0) return Math.min(1, -x / 0.09);
    const ago = x % gap;
    return Math.min(1, ago / Math.min(0.16, gap * 0.45), (gap - ago) / Math.min(0.09, gap * 0.35)) * Math.min(1, 0.25 + gap / 0.4);
  }
  function drum(ctx, d, h, playing) {
    const D = DRUM[d], u = view.u, s = skin(d), left = view.x + (D.x - D.w / 2) * u, top = view.y + (D.y - D.h) * u;
    ctx.save();
    if (!plays(d)) ctx.globalAlpha = 0.4;
    const foot = ctx.createRadialGradient(0, 0, 0, 0, 0, D.w * 0.55 * u);
    foot.addColorStop(0, 'rgba(50,35,20,.5)'); foot.addColorStop(0.75, 'rgba(50,35,20,.28)'); foot.addColorStop(1, 'rgba(50,35,20,0)');
    ctx.save(); ctx.translate(s.x + 1.5 * u, view.y + (D.y - D.w * 0.24) * u); ctx.scale(1, 0.55); ctx.fillStyle = foot; ctx.beginPath(); ctx.arc(0, 0, D.w * 0.55 * u, 0, 7); ctx.fill(); ctx.restore();
    if (pics[d]) ctx.drawImage(pics[d], left, top, D.w * u, D.h * u);
    else { ctx.fillStyle = COL[d]; ctx.fillRect(left + 2 * u, s.y, (D.w - 4) * u, (D.skin - 3) * u); ctx.fillStyle = '#e7dcc4'; ctx.beginPath(); ctx.ellipse(s.x, s.y, (D.w / 2 - 2) * u, D.w * 0.25 * u, 0, 0, 7); ctx.fill(); }
    const up = lift(d, h, playing), mine = (performance.now() - tapped[d]) / 1000;
    if (mine < 0.3) { ctx.strokeStyle = `rgba(22,163,74,${1 - mine / 0.3})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(s.x, s.y, D.w * (0.2 + 0.7 * mine) * u, D.w * (0.11 + 0.38 * mine) * u, 0, 0, 7); ctx.stroke(); }
    // the mallet: the hand is at the outer side; on the skin it slopes down by 25 degrees
    const side = d === 'a' ? 1 : -1, reach = STICK.head * STICK.k * u, slope = (25 * Math.PI) / 180;
    ctx.translate(s.x, s.y - 2.2 * u * STICK.k); ctx.scale(side, 1); ctx.translate(-reach * Math.cos(slope), -reach * Math.sin(slope)); ctx.rotate(slope - up * 0.62);
    if (pics.stick) ctx.drawImage(pics.stick, 0, (-STICK.h / 2) * STICK.k * u, STICK.w * STICK.k * u, STICK.h * STICK.k * u);
    else { ctx.strokeStyle = '#8a5a2b'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(reach, 0); ctx.stroke(); ctx.fillStyle = '#e7e5e4'; ctx.beginPath(); ctx.arc(reach, 0, 2.2 * u, 0, 7); ctx.fill(); }
    ctx.restore();
    ctx.font = `600 ${view.wide ? 14 : 12}px ${FONT}`; ctx.textAlign = 'center'; ctx.fillStyle = COL[d];
    ctx.fillText(d === 'a' ? T('small', 'kecil') : T('big', 'besar'), s.x + (d === 'a' ? 2 * u : 0), view.y + (D.y + 1) * u + (view.wide ? 16 : 12));
  }
  function chart(ctx) {
    const { x, y, w, row } = view.chart, big = view.wide, size = big ? 13 : 11, max = 200, mid = x + w / 2, half = w / 2 - 14, top = y + (big ? 48 : 36), low = top + KEEP * row, X = (e) => mid + (Math.max(-1, Math.min(1, e / max)) * half);
    ctx.fillStyle = '#fffdf7'; ctx.strokeStyle = '#d6cbb6'; ctx.lineWidth = 1; ctx.beginPath(); ctx.roundRect(x, y, w, low - y + (big ? 26 : 20), 8); ctx.fill(); ctx.stroke();
    ctx.textAlign = 'left'; ctx.fillStyle = INK; ctx.font = `700 ${size}px ${FONT}`; ctx.fillText(T('Your taps', 'Ketukanmu'), x + 10, y + (big ? 20 : 14));
    ctx.font = `500 ${size}px ${FONT}`; ctx.fillStyle = '#57534e';
    ctx.fillText(T('too early', 'terlalu cepat'), x + 10, y + (big ? 40 : 29)); ctx.textAlign = 'right'; ctx.fillText(T('too late', 'terlalu lambat'), x + w - 10, y + (big ? 40 : 29));
    ctx.strokeStyle = '#e7e0d0'; ctx.beginPath(); for (const e of [-200, -100, 100, 200]) { ctx.moveTo(X(e), top); ctx.lineTo(X(e), low); } ctx.stroke();
    ctx.strokeStyle = '#16a34a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(mid, top - 4); ctx.lineTo(mid, low + 3); ctx.stroke();
    ctx.textAlign = 'center'; ctx.font = `500 ${big ? 12 : 10.5}px ${FONT}`;
    for (const e of [-200, -100, 0, 100, 200]) ctx.fillText(e === 0 ? '0 ms' : num(Math.abs(e)), X(e), low + (big ? 18 : 14));
    state.taps.forEach((q, i) => {
      const py = top + (i + 0.5) * row, px = X(q.err), out = Math.abs(q.err) > max;
      ctx.strokeStyle = `${COL[q.d]}66`; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(mid, py); ctx.lineTo(px, py); ctx.stroke();
      if (out) { const s = Math.sign(q.err), c = big ? 6 : 4; ctx.fillStyle = COL[q.d]; ctx.beginPath(); ctx.moveTo(px + s * c * 1.6, py); ctx.lineTo(px, py - c); ctx.lineTo(px, py + c); ctx.fill(); } // farther than the scale
      else mark(ctx, px, py, big ? 7 : 3.8, q.d === 'a', q.d === 'b', 0);
    });
    if (!state.taps.length && big) { ctx.fillStyle = '#78716c'; ctx.font = `500 13px ${FONT}`; const s = T('no taps yet', 'belum ada ketukan'), sw = ctx.measureText(s).width / 2 + 8; ctx.fillStyle = '#fffdf7'; ctx.fillRect(mid - sw, top + 3.9 * row - 12, 2 * sw, 24); ctx.fillStyle = '#78716c'; ctx.fillText(s, mid, top + 3.9 * row + 4); }
  }
  function draw(h) {
    const ctx = cv.ctx, { W, H } = view, bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#fbf6ec'); bg.addColorStop(1, '#eee4d2'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const playing = state.playing && h >= t0, list = moments(state.a, state.b), L = lcm(state.a, state.b);
    let part = playing ? ((h - t0) / round()) % 1 : state.stepAt >= 0 ? list[state.stepAt].step / L : 0;
    if (playing && still) part = list.findLast((k) => k.step / L <= part + 1e-9).step / L; // from beat to beat, without gliding
    ring(ctx, part, h, playing);
    drum(ctx, 'b', h, state.playing); drum(ctx, 'a', h, state.playing);
    chart(ctx);
    ctx.textAlign = 'left';
  }

  // ---- Controls
  const beats = (en, id, key, d) => slider({ label: { en, id }, key, min: 2, max: 11, step: 1, value: state[d], onInput: (v) => { change(() => { state[d] = v; }); Object.assign(state, { stepAt: -1, stepped: 0, whole: false, taps: [] }); refresh(); } });
  const aS = beats('Small drum: beats in one round', 'Gendang kecil: ketukan per putaran', 'top-rhythm-n', 'a'), bS = beats('Big drum: beats in one round', 'Gendang besar: ketukan per putaran', 'bottom-rhythm-m', 'b');
  const tempoS = slider({ label: { en: 'Tempo of the small drum (beats per minute)', id: 'Tempo gendang kecil (ketukan per menit)' }, key: 'tempo-bpm', min: 30, max: 240, step: 1, value: state.bpm, onInput: (v) => { change(() => { state.bpm = v; }); state.taps = []; refresh(); } });
  const soundS = select({ label: { en: 'You hear', id: 'Yang berbunyi' }, key: 'sound', value: 'both',
    options: [{ value: 'both', label: { en: 'both drums', id: 'kedua gendang' } }, { value: 'a', label: { en: 'only the small drum', id: 'hanya gendang kecil' } }, { value: 'b', label: { en: 'only the big drum', id: 'hanya gendang besar' } }],
    onChange: (v) => { change(() => { state.sound = v; }); state.whole = false; refresh(); } });
  const stepsT = toggle({ label: { en: 'Show the small steps', id: 'Tampilkan langkah kecil' }, key: 'steps', value: true, onChange: (v) => { state.steps = v; dirty = true; } });
  const column = matchMedia('(min-width: 1024px)'), home = () => (document.body.classList.contains('is-embed') || !column.matches ? words : ctrlPanel); // without a column beside the picture, what changes the picture stands right under it
  const place = (where) => { where === words ? buttons.after(aS.el, bS.el) : where.prepend(aS.el, bS.el); };
  ctrlPanel.append(tempoS.el, soundS.el, stepsT.el);
  place(home());

  const lab = labPanel({
    title: { en: 'Lab: when do both drums sound together?', id: 'Lab: kapan kedua gendang berbunyi bersamaan?' },
    filename: 'polyrhythms-lab.csv',
    sheetRows: 6,
    graph: false,
    predict: {
      en: 'In one round, the small drum plays 4 beats and the big drum plays 6. Each drum spreads its beats evenly, and both start together. How many times do they sound together in one round? Why?',
      id: 'Dalam satu putaran, gendang kecil berbunyi 4 kali dan gendang besar 6 kali. Jarak ketukan tiap gendang selalu sama, dan keduanya mulai bersamaan. Berapa kali keduanya berbunyi bersamaan dalam satu putaran? Mengapa?',
    },
    procedure: [
      { en: 'Set the small drum to 3 and the big drum to 5. Press Play and listen to one whole round. Record.', id: 'Atur gendang kecil ke 3 dan gendang besar ke 5. Tekan Mainkan dan dengarkan satu putaran penuh. Catat.' },
      { en: 'Do the same with 4 and 6, then 4 and 7, 3 and 6, 6 and 9, 5 and 8.', id: 'Lakukan hal yang sama dengan 4 dan 6, lalu 4 dan 7, 3 dan 6, 6 dan 9, 5 dan 8.' },
      { en: 'In which rows do the drums meet more than once in a round? Look for something that the two numbers share.', id: 'Pada baris mana kedua gendang bertemu lebih dari sekali dalam satu putaran? Carilah kesamaan kedua bilangannya.' },
      { en: 'In every row, multiply Small × Big. Then multiply Steps × Together. Compare.', id: 'Di setiap baris, kalikan Kecil × Besar. Lalu kalikan Langkah × Bersama. Bandingkan.' },
    ],
    columns: [
      { key: 'a', label: { en: 'Small', id: 'Kecil' } },
      { key: 'b', label: { en: 'Big', id: 'Besar' } },
      { key: 'steps', label: { en: 'Steps', id: 'Langkah' } },
      { key: 'both', label: { en: 'Together', id: 'Bersama' } },
    ],
    conclude: {
      en: 'How can you find the number of meetings in one round from the two numbers, without listening? How can you find the number of small steps? Use rows of your table to show it.',
      id: 'Bagaimana cara mengetahui berapa kali keduanya bertemu dalam satu putaran hanya dari dua bilangan itu, tanpa mendengarkan? Bagaimana dengan jumlah langkah kecil? Tunjukkan dengan baris dari tabelmu.',
    },
    source: () => {
      if (state.sound !== 'both') throw new Error(T('Set “You hear” to both drums first.', 'Atur dahulu “Yang berbunyi” ke kedua gendang.'));
      if (!state.whole) throw new Error(T('Listen to one whole round first.', 'Dengarkan satu putaran penuh dahulu.'));
      return { a: state.a, b: state.b, steps: lcm(state.a, state.b), both: gcd(state.a, state.b) };
    },
  });
  ctrlPanel.appendChild(lab.el);

  // ---- Every frame
  const animator = loop(() => {
    if (cv.width < 20) return;
    if (aS.el.parentElement !== home()) place(home());
    const seen = `${cv.width}x${cv.height}.${cv.resizes}`;
    if (seen !== view.seen) { view = { ...layout(cv.width), seen }; dirty = true; }
    const ms = performance.now();
    if (state.playing) {
      if (!noSound && ac) {
        if (ac.state === 'running') sample();
        if (pressed && ms - pressed.ms > 1500) { if (ac.currentTime === pressed.t) { noSound = true; t0 = since = now() + 0.1; next = { a: 0, b: 0 }; refresh(); } pressed = null; } // no sound card
      }
      plan();
      if (!state.whole && heard() - since >= round()) { state.whole = true; refresh(); }
      dirty = true;
    } else if (ms - Math.max(struck.a, struck.b, tapped.a, tapped.b) < 500) dirty = true;
    if (!dirty) return;
    dirty = false;
    draw(state.playing ? heard() : 0);
  });
  const still = animator.reduceMotion;
  const timer = setInterval(plan, 50); // also when the picture is slow
  refresh();
  animator.start();
  return () => {
    clearInterval(timer); animator.stop();
    window.removeEventListener('keydown', onKey); window.removeEventListener('pointercancel', onCancel); document.removeEventListener('visibilitychange', onHide);
    hush(); ac?.close?.().catch?.(() => {});
    cv.destroy();
  };
}
