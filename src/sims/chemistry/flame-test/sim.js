import { createCanvas, loop } from '../../../lib/canvas.js';
import { select, toggle, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';
import { SAMPLES, evaluateFlame, wavelengthToHex } from './model.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';

export function mount(rootEl) {
  const stage = document.createElement('div');
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(stage, ctrlPanel);

  const cv = createCanvas(stage, { aspect: (w) => (w < 460 ? 0.80 : 1.46) });
  cv.canvas.setAttribute('role', 'img');

  const state = { sample: 'Cu', dipped: true, cobaltGlass: false };
  let phase = 0;

  const sampleSel = select({
    label: { en: 'Salt sample on wire loop', id: 'Sampel garam pada kawat nikrom' },
    key: 'sample',
    value: state.sample,
    options: Object.entries(SAMPLES).map(([k, v]) => ({ value: k, label: v.name })),
    onChange: (k) => { state.sample = k; state.dipped = true; },
  });

  const cobaltTgl = toggle({
    label: { en: 'View through Cobalt-blue glass (blocks 589 nm Na⁺)', id: 'Lihat lewat kaca biru kobalt (menyaring kuning Na⁺ 589 nm)' },
    key: 'cobalt',
    value: state.cobaltGlass,
    onChange: (v) => { state.cobaltGlass = v; },
  });

  const dipBtn = button({
    label: { en: 'Hold wire in / out of flame', id: 'Masukkan / Keluarkan kawat' },
    primary: true,
    onClick: () => { state.dipped = !state.dipped; },
  });

  const mixBtn = button({
    label: { en: 'Test Na⁺ + K⁺ trick', id: 'Uji trik Na⁺ + K⁺' },
    onClick: () => {
      state.sample = 'NaK';
      sampleSel.value = 'NaK';
      state.dipped = true;
    },
  });

  const rinseBtn = button({
    label: { en: 'Rinse wire in HCl', id: 'Bilas kawat di HCl' },
    onClick: () => {
      state.sample = 'blank';
      sampleSel.value = 'blank';
      state.dipped = true;
    },
  });

  const note = document.createElement('p');
  note.style.cssText = 'font-size:0.88rem;line-height:1.45;color:var(--color-muted);margin:0';
  note.textContent = T(
    'Chloride salts are used because they vaporize easily in a hot Bunsen flame, and Cl⁻ emits no visible flame color of its own — so the color belongs strictly to the metal cation.',
    'Garam klorida dipakai karena mudah menguap dalam nyala Bunsen dan ion Cl⁻ tidak memancarkan warna tampak — sehingga warna nyala murni berasal dari kation logamnya.',
  );

  const lab = labPanel({
    title: { en: 'Metal Cation Flame Identification Lab', id: 'Lab Identifikasi Kation Logam via Uji Nyala' },
    filename: 'flame-test-metal-ions.csv',
    predict: {
      en: 'If a salt mixture contains both NaCl and KCl, why does the naked eye see only bright yellow — and how does cobalt-blue glass reveal K⁺?',
      id: 'Jika campuran garam berisi NaCl sekaligus KCl, mengapa mata telanjang hanya melihat kuning menyala — dan bagaimana kaca biru kobalt menyingkap K⁺?',
    },
    procedure: [
      { en: 'Test LiCl, NaCl, KCl, BaCl₂, and CuCl₂ in the flame and press Record for each reference cation.', id: 'Uji LiCl, NaCl, KCl, BaCl₂, dan CuCl₂ dalam nyala api lalu tekan Catat untuk tiap kation acuan.' },
      { en: 'Click Test Na⁺ + K⁺ trick: Record without Cobalt glass, then turn ON Cobalt-blue glass and Record again!', id: 'Tekan Uji trik Na⁺ + K⁺: Catat tanpa kaca kobalt, lalu aktifkan kaca biru kobalt dan Catat lagi!' },
      { en: 'Test Mystery Salt 1, 2, and 3 (Record each) and match their flame colours and spectral lines to identify the metal cations.', id: 'Uji Garam Misteri 1, 2, dan 3 (Catat ketiganya) lalu cocokkan warna nyala dan panjang gelombangnya untuk menebak kation logamnya.' },
    ],
    conclude: {
      en: 'Identify Mystery Salts 1, 2, and 3 using both flame colour and dominant wavelength (nm) from your recorded table.',
      id: 'Identifikasi Garam Misteri 1, 2, dan 3 berdasarkan warna nyala dan panjang gelombang dominan (nm) pada tabelmu.',
    },
    columns: [
      { key: 'sample', label: { en: 'Sample', id: 'Sampel' } },
      { key: 'ion', label: { en: 'Ion', id: 'Ion' } },
      { key: 'glass', label: { en: 'Cobalt glass?', id: 'Kaca kobalt?' } },
      { key: 'color', label: { en: 'Flame colour', id: 'Warna nyala' } },
      { key: 'nm', label: { en: 'Peak (nm)', id: 'Puncak (nm)' }, format: (v) => (v > 0 ? `${num(v, 0)} nm` : '—') },
    ],
    source: () => {
      const m = evaluateFlame(state.sample, state);
      return {
        sample: m.sample.formula === '?' ? T(m.sample.name.en, m.sample.name.id) : m.sample.formula,
        ion: m.sample.ion,
        glass: m.cobaltGlass ? T('On', 'Aktif') : T('Off', 'Tidak'),
        color: T(m.colorLabel.en, m.colorLabel.id),
        nm: m.dominantNm,
      };
    },
  });

  ctrlPanel.append(sampleSel.el, cobaltTgl.el, row(dipBtn, mixBtn, rinseBtn), note, lab.el);

  function draw() {
    const { ctx, width: W, height: H } = cv;
    if (W < 10 || H < 10) return;
    const m = evaluateFlame(state.sample, state);

    // Dark lab hood backdrop (tinted deep blue when viewing through cobalt glass!)
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, m.cobaltGlass ? '#09163a' : '#080e1a');
    bg.addColorStop(1, m.cobaltGlass ? '#060c24' : '#050811');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const specH = 74;
    const benchY = H - specH - 12;
    const cx = W * 0.44;
    const burnerTop = benchY - 76;

    // Bunsen burner base & vertical metal barrel
    ctx.fillStyle = '#334155';
    ctx.fillRect(cx - 38, benchY - 12, 76, 12);
    ctx.fillStyle = '#64748b';
    ctx.fillRect(cx - 11, burnerTop, 22, 64);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(cx - 11, burnerTop, 22, 64);
    // Open air collar hole (roaring non-luminous blue flame)
    ctx.fillStyle = '#0f172a';
    ctx.beginPath(); ctx.arc(cx, burnerTop + 48, 5, 0, Math.PI * 2); ctx.fill();

    // Animated flickering outer flame mantle
    const sway = Math.sin(phase * 9) * 5 + Math.cos(phase * 15) * 2.5;
    const fHeight = Math.min(burnerTop - 24, 138 + Math.sin(phase * 12) * 5);

    // Soft radial glow behind flame
    const glow = ctx.createRadialGradient(cx, burnerTop - fHeight * 0.48, 6, cx, burnerTop - fHeight * 0.48, fHeight * 0.82);
    glow.addColorStop(0, m.displayHex);
    glow.addColorStop(0.55, `${m.displayHex}55`);
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, burnerTop - fHeight * 0.48, fHeight * 0.82, 0, Math.PI * 2);
    ctx.fill();

    // Outer flame teardrop
    ctx.fillStyle = m.displayHex;
    ctx.globalAlpha = 0.92;
    ctx.beginPath();
    ctx.moveTo(cx - 13, burnerTop);
    ctx.bezierCurveTo(cx - 32, burnerTop - fHeight * 0.42, cx - 18 + sway * 0.5, burnerTop - fHeight * 0.82, cx + sway, burnerTop - fHeight);
    ctx.bezierCurveTo(cx + 18 + sway * 0.5, burnerTop - fHeight * 0.82, cx + 32, burnerTop - fHeight * 0.42, cx + 13, burnerTop);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;

    // Inner roaring blue cone (always blue in hot complete-combustion Bunsen flame)
    const innerH = fHeight * 0.44;
    ctx.fillStyle = '#2563eb';
    ctx.beginPath();
    ctx.moveTo(cx - 9, burnerTop);
    ctx.quadraticCurveTo(cx - 10, burnerTop - innerH * 0.65, cx + sway * 0.25, burnerTop - innerH);
    ctx.quadraticCurveTo(cx + 10, burnerTop - innerH * 0.65, cx + 9, burnerTop);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = m.coreHex;
    ctx.globalAlpha = 0.55;
    ctx.beginPath();
    ctx.moveTo(cx - 5, burnerTop - 6);
    ctx.quadraticCurveTo(cx, burnerTop - innerH * 1.15, cx + 5, burnerTop - 6);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;

    // Nichrome wire loop handle entering from right into hot zone of flame
    const loopX = state.dipped ? cx + 10 : cx + 82;
    const loopY = burnerTop - innerH - 8;
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(loopX + 78, loopY + 34);
    ctx.lineTo(loopX + 6, loopY + 2);
    ctx.stroke();
    // Wooden/glass handle grip
    ctx.strokeStyle = '#a16207';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(loopX + 74, loopY + 32);
    ctx.lineTo(loopX + 126, loopY + 55);
    ctx.stroke();
    ctx.lineCap = 'butt';
    // Glowing metal loop
    ctx.beginPath();
    ctx.arc(loopX, loopY, 6, 0, Math.PI * 2);
    ctx.strokeStyle = state.dipped ? '#fde047' : '#94a3b8';
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Cobalt glass filter badge if active
    const fs = Math.max(11, Math.min(13, Math.round(W * 0.02)));
    if (m.cobaltGlass) {
      ctx.fillStyle = 'rgba(37,99,235,0.22)';
      ctx.strokeStyle = '#60a5fa';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(10, 10, W - 20, benchY - 14, 12);
      ctx.fill();
      ctx.stroke();
    }

    // Top-left label card
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.font = `700 ${fs + 1}px ${FONT}`;
    ctx.fillStyle = m.displayHex;
    ctx.fillText(T(m.colorLabel.en, m.colorLabel.id), 18, 16);
    ctx.font = `600 ${fs}px ${FONT}`;
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText(
      `${T('Sample', 'Sampel')}: ${T(m.sample.name.en, m.sample.name.id)}`,
      18, 18 + fs * 1.45, W - 36,
    );
    if (m.cobaltGlass) {
      ctx.fillStyle = '#93c5fd';
      ctx.fillText(T('Cobalt-blue glass ON (589 nm yellow absorbed)', 'Kaca biru kobalt AKTIF (kuning 589 nm terserap)'), 18, 18 + fs * 2.9, W - 36);
    }

    // Bottom Visible Emission Spectrum Strip (400–700 nm)
    const sx = 14;
    const sy = H - specH;
    const sw = W - 28;
    const sh = 36;
    ctx.fillStyle = '#020617';
    ctx.strokeStyle = 'rgba(148,163,184,0.35)';
    ctx.lineWidth = 1.2;
    ctx.fillRect(sx, sy, sw, sh);
    ctx.strokeRect(sx, sy, sw, sh);

    // Subtle rainbow ruler along bottom 4px of spectrum bar
    const rGrad = ctx.createLinearGradient(sx, 0, sx + sw, 0);
    rGrad.addColorStop(0, '#7c3aed');
    rGrad.addColorStop(0.22, '#2563eb');
    rGrad.addColorStop(0.45, '#10b981');
    rGrad.addColorStop(0.64, '#f59e0b');
    rGrad.addColorStop(1, '#dc2626');
    ctx.fillStyle = rGrad;
    ctx.fillRect(sx, sy + sh - 4, sw, 4);

    // Draw discrete emission lines
    for (const ln of m.visibleLines) {
      const f = (Math.max(400, Math.min(700, ln.nm)) - 400) / 300;
      const lx = sx + f * sw;
      ctx.strokeStyle = wavelengthToHex(ln.nm);
      ctx.globalAlpha = Math.max(0.08, ln.intensity);
      ctx.lineWidth = ln.blocked ? 1.5 : 3.5;
      ctx.beginPath();
      ctx.moveTo(lx, sy + 2);
      ctx.lineTo(lx, sy + sh - 5);
      ctx.stroke();
      ctx.globalAlpha = 1;
      if (!ln.blocked) {
        ctx.font = `700 ${Math.max(9, fs - 2)}px ${FONT}`;
        ctx.fillStyle = '#f8fafc';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(`${ln.nm}`, lx, sy - 2);
      }
    }

    // Wavelength axis ticks
    ctx.font = `500 ${Math.max(9, fs - 2)}px ${FONT}`;
    ctx.fillStyle = '#94a3b8';
    ctx.textBaseline = 'top';
    for (const nm of [400, 500, 589, 650, 700]) {
      const lx = sx + ((nm - 400) / 300) * sw;
      ctx.textAlign = nm === 400 ? 'left' : nm === 700 ? 'right' : 'center';
      ctx.fillText(`${nm} nm`, lx, sy + sh + 4);
    }

    cv.canvas.setAttribute('aria-label', `${T('Flame Test', 'Uji Nyala Api')}: ${T(m.sample.name.en, m.sample.name.id)} — ${T(m.colorLabel.en, m.colorLabel.id)}.`);
  }

  const clock = loop((dt) => {
    phase += dt;
    draw();
  });
  draw();
  clock.start();
  return () => { clock.stop(); cv.destroy(); };
}
