import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';
import { ELEMENTS, analyzeAtom } from './model.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';

export function mount(rootEl) {
  const stage = document.createElement('div');
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(stage, ctrlPanel);

  const cv = createCanvas(stage, { aspect: (w) => (w < 460 ? 0.80 : 1.46) });
  cv.canvas.setAttribute('role', 'img');

  const state = { p: 6, n: 6, e: 6 };
  let phase = 0;

  const sP = slider({
    label: { en: 'Protons (p⁺, sets element Z)', id: 'Proton (p⁺, menentukan unsur Z)' },
    key: 'protons', min: 1, max: 10, step: 1, value: state.p,
    format: (v) => `${num(v, 0)} p⁺`,
    onInput: (v) => { state.p = v; },
  });
  const sN = slider({
    label: { en: 'Neutrons (n⁰, sets isotope & stability)', id: 'Neutron (n⁰, menentukan isotop & kestabilan)' },
    key: 'neutrons', min: 0, max: 12, step: 1, value: state.n,
    format: (v) => `${num(v, 0)} n⁰`,
    onInput: (v) => { state.n = v; },
  });
  const sE = slider({
    label: { en: 'Electrons (e⁻, sets net charge)', id: 'Elektron (e⁻, menentukan muatan bersih)' },
    key: 'electrons', min: 0, max: 10, step: 1, value: state.e,
    format: (v) => `${num(v, 0)} e⁻`,
    onInput: (v) => { state.e = v; },
  });

  const setAtom = (p, n, e) => {
    state.p = p; state.n = n; state.e = e;
    sP.value = p; sN.value = n; sE.value = e;
  };

  const bC12 = button({ label: { en: 'Neutral ¹²C', id: '¹²C Netral' }, primary: true, onClick: () => setAtom(6, 6, 6) });
  const bC14 = button({ label: { en: 'Unstable ¹⁴C', id: '¹⁴C Radioaktif' }, onClick: () => setAtom(6, 8, 6) });
  const bLiIon = button({ label: { en: 'Li⁺ Cation', id: 'Kation Li⁺' }, onClick: () => setAtom(3, 4, 2) });
  const bFIon = button({ label: { en: 'F⁻ Anion', id: 'Anion F⁻' }, onClick: () => setAtom(9, 10, 10) });

  const note = document.createElement('p');
  note.style.cssText = 'font-size:0.88rem;line-height:1.45;color:var(--color-muted);margin:0';
  note.textContent = T(
    'Bohr shell classroom model (K shell holds 2 e⁻, L shell holds 8 e⁻). Unstable nuclei shake to indicate radioactivity; real electrons occupy 3-D probability orbitals rather than flat rings.',
    'Model kulit Bohr (kulit K menampung 2 e⁻, kulit L menampung 8 e⁻). Inti tidak stabil bergetar menandakan radioaktivitas; elektron nyata menempati orbital probabilitas 3-D, bukan cincin datar.',
  );

  const lab = labPanel({
    title: { en: 'Which Particle Changes What?', id: 'Partikel Mana Mengubah Apa?' },
    filename: 'build-an-atom-lab.csv',
    predict: {
      en: 'Starting from neutral Carbon-12 (6p, 6n, 6e), which single particle must you add to turn it into Nitrogen? What happens instead if you add 2 neutrons or 1 electron?',
      id: 'Mulai dari Karbon-12 netral (6p, 6n, 6e), partikel tunggal mana yang harus ditambah untuk mengubahnya menjadi Nitrogen? Apa yang terjadi jika kamu menambah 2 neutron atau 1 elektron?',
    },
    procedure: [
      { en: 'Start at Neutral ¹²C (6p, 6n, 6e) and press Record.', id: 'Mulai dari ¹²C Netral (6p, 6n, 6e) lalu tekan Catat.' },
      { en: 'Add 1 proton (7p, 6n, 6e) and Record. Notice both the element symbol and net charge!', id: 'Tambahkan 1 proton (7p, 6n, 6e) lalu Catat. Perhatikan simbol unsur dan muatan bersihnya!' },
      { en: 'Click Unstable ¹⁴C (6p, 8n, 6e), Li⁺ Cation (3p, 4n, 2e), and F⁻ Anion (9p, 10n, 10e) — pressing Record for each.', id: 'Tekan ¹⁴C Radioaktif (6p, 8n, 6e), Kation Li⁺ (3p, 4n, 2e), dan Anion F⁻ (9p, 10n, 10e) — tekan Catat tiap kali.' },
    ],
    conclude: {
      en: 'Summarize the three distinct roles of protons, neutrons, and electrons in determining identity, mass/stability, and electrical charge.',
      id: 'Ringkas tiga peran berbeda dari proton, neutron, dan elektron dalam menentukan identitas unsur, massa/kestabilan, dan muatan listrik.',
    },
    columns: [
      { key: 'iso', label: { en: 'Nuclide', id: 'Nuklida' } },
      { key: 'p', label: { en: 'p⁺', id: 'p⁺' }, format: (v) => num(v, 0) },
      { key: 'n', label: { en: 'n⁰', id: 'n⁰' }, format: (v) => num(v, 0) },
      { key: 'e', label: { en: 'e⁻', id: 'e⁻' }, format: (v) => num(v, 0) },
      { key: 'charge', label: { en: 'Charge', id: 'Muatan' } },
      { key: 'stab', label: { en: 'Nucleus', id: 'Inti' } },
    ],
    source: () => {
      const m = analyzeAtom(state.p, state.n, state.e);
      return {
        iso: m.isotopeLabel,
        p: m.protons,
        n: m.neutrons,
        e: m.electrons,
        charge: m.chargeText,
        stab: m.stable ? T('Stable', 'Stabil') : T('Unstable', 'Tidak stabil'),
      };
    },
  });

  ctrlPanel.append(sP.el, sN.el, sE.el, row(bC12, bC14, bLiIon, bFIon), note, lab.el);

  function draw() {
    const { ctx, width: W, height: H } = cv;
    if (W < 10 || H < 10) return;
    const m = analyzeAtom(state.p, state.n, state.e);
    const narrow = W < 460;

    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0f2138');
    bg.addColorStop(1, '#08111f');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Atom canvas region
    const aw = narrow ? W : W * 0.58;
    const ah = narrow ? H * 0.62 : H;
    const cx = aw / 2;
    const cy = ah / 2;
    const rMax = Math.min(aw, ah) * 0.41;
    const r1 = rMax * 0.58;
    const r2 = rMax * 0.96;

    // Shell rings
    ctx.strokeStyle = 'rgba(109,218,255,0.28)';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.arc(cx, cy, r1, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, r2, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);

    // Nucleus cluster (gentle jitter when radioactive/unstable!)
    const jx = m.stable ? 0 : Math.sin(phase * 28) * 2.6;
    const jy = m.stable ? 0 : Math.cos(phase * 33) * 2.6;
    const totalNuc = m.protons + m.neutrons;
    const nucR = Math.max(5.5, Math.min(8.5, rMax * 0.07));

    // Deterministic golden-angle packing so nucleons never flicker
    const items = [];
    for (let i = 0; i < totalNuc; i++) {
      // Interleave protons and neutrons evenly
      const isP = i % 2 === 0 ? (Math.floor(i / 2) < m.protons) : (Math.floor(i / 2) >= m.neutrons);
      items.push(isP);
    }
    // Fix exact counts cleanly
    const kinds = [];
    let pp = m.protons, nn = m.neutrons;
    while (pp > 0 || nn > 0) {
      if (pp > 0) { kinds.push(true); pp--; }
      if (nn > 0) { kinds.push(false); nn--; }
    }
    kinds.forEach((isP, idx) => {
      const dist = idx === 0 ? 0 : Math.sqrt(idx) * nucR * 1.15;
      const ang = idx * 2.399963;
      const nx = cx + jx + Math.cos(ang) * dist;
      const ny = cy + jy + Math.sin(ang) * dist;
      ctx.beginPath();
      ctx.arc(nx, ny, nucR, 0, Math.PI * 2);
      ctx.fillStyle = isP ? '#ef4444' : '#94a3b8';
      ctx.fill();
      ctx.strokeStyle = isP ? '#fca5a5' : '#e2e8f0';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    });

    // Orbiting electrons on K and L shells
    const drawShell = (count, radius, speed, offset) => {
      for (let i = 0; i < count; i++) {
        const ang = (i / Math.max(1, count)) * Math.PI * 2 + phase * speed + offset;
        const ex = cx + Math.cos(ang) * radius;
        const ey = cy + Math.sin(ang) * radius;
        ctx.beginPath();
        ctx.arc(ex, ey, 5.8, 0, Math.PI * 2);
        ctx.fillStyle = '#38bdf8';
        ctx.fill();
        ctx.strokeStyle = '#e0f2fe';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
    };
    drawShell(m.shells[0], r1, 0.9, 0);
    drawShell(m.shells[1], r2, -0.55, 0.4);

    // Stability pill at top-left
    const fs = Math.max(11, Math.min(13, Math.round(W * 0.02)));
    ctx.font = `700 ${fs}px ${FONT}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = m.stable ? '#65e7b1' : '#ff93a5';
    ctx.fillText(
      m.stable ? T('● Stable nucleus', '● Inti stabil') : T('⚠ Unstable (radioactive)', '⚠ Tidak stabil (radioaktif)'),
      12, 10,
    );

    // Legend at bottom-left of atom panel
    ctx.font = `600 ${Math.max(10, fs - 1)}px ${FONT}`;
    ctx.textBaseline = 'bottom';
    ctx.fillStyle = '#fca5a5'; ctx.fillText(`● p⁺ (${m.protons})`, 12, ah - 8);
    ctx.fillStyle = '#cbd5e1'; ctx.fillText(`● n⁰ (${m.neutrons})`, 82, ah - 8);
    ctx.fillStyle = '#38bdf8'; ctx.fillText(`● e⁻ (${m.electrons})`, 152, ah - 8);

    // Right/bottom Info Card: Nuclide tile + mini periodic table + charge meter
    const px = narrow ? 10 : aw + 4;
    const py = narrow ? ah + 4 : 12;
    const pw = narrow ? W - 20 : W - aw - 14;
    const ph = narrow ? H - ah - 12 : H - 24;
    ctx.fillStyle = 'rgba(15,28,48,0.88)';
    ctx.strokeStyle = 'rgba(109,218,255,0.24)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(px, py, pw, ph, 10);
    ctx.fill();
    ctx.stroke();

    // Big Nuclear Notation Symbol Tile (top-left of card)
    const tileS = Math.min(narrow ? 62 : 76, ph * 0.48);
    const tx = px + 12;
    const ty = py + 12;
    ctx.fillStyle = '#142d4c';
    ctx.strokeStyle = '#6ddaff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(tx, ty, tileS, tileS, 8);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `800 ${Math.round(tileS * 0.42)}px ${FONT}`;
    ctx.fillStyle = '#f8fafc';
    ctx.fillText(m.symbol, tx + tileS * 0.5, ty + tileS * 0.54);

    // Mass number A (top-left), Atomic number Z (bottom-left), Charge q (top-right)
    const tiny = Math.max(10, Math.round(tileS * 0.19));
    ctx.font = `700 ${tiny}px ${FONT}`;
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffd479';
    ctx.fillText(String(m.massNumber), tx + 6, ty + tiny * 0.85);
    ctx.fillStyle = '#fca5a5';
    ctx.fillText(String(m.protons), tx + 6, ty + tileS - tiny * 0.7);
    ctx.textAlign = 'right';
    ctx.fillStyle = m.charge === 0 ? '#65e7b1' : m.charge > 0 ? '#ff93a5' : '#38bdf8';
    ctx.fillText(m.chargeText, tx + tileS - 6, ty + tiny * 0.85);

    // Element name + charge classification beside tile
    const ix = tx + tileS + 10;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.font = `700 ${fs + 2}px ${FONT}`;
    ctx.fillStyle = '#6ddaff';
    ctx.fillText(`${T(m.el.name.en, m.el.name.id)}-${m.massNumber}`, ix, ty + 2);

    ctx.font = `600 ${Math.max(10, fs - 1)}px ${FONT}`;
    const cLbl = m.chargeKind === 'neutral'
      ? T('Neutral atom (q = 0)', 'Atom netral (q = 0)')
      : m.chargeKind === 'cation'
        ? T(`Positive ion / Cation (${m.chargeText})`, `Ion positif / Kation (${m.chargeText})`)
        : T(`Negative ion / Anion (${m.chargeText})`, `Ion negatif / Anion (${m.chargeText})`);
    ctx.fillStyle = m.charge === 0 ? '#65e7b1' : m.charge > 0 ? '#ff93a5' : '#38bdf8';
    ctx.fillText(cLbl, ix, ty + fs + 9);

    ctx.fillStyle = '#cbd5e1';
    ctx.fillText(`Z = ${m.protons} · A = ${m.massNumber}`, ix, ty + fs * 2.4 + 9);
    ctx.fillText(`${T('Shells', 'Kulit')}: ${m.shells[0]}${m.shells[1] ? `, ${m.shells[1]}` : ''}`, ix, ty + fs * 3.7 + 9);

    // Mini Periodic Table (Period 1–2, H to Ne) at bottom of card
    const ptTop = ty + tileS + 12;
    const ptH = py + ph - ptTop - 10;
    if (ptH >= 38) {
      const cols = 8;
      const cellW = Math.min((pw - 24) / cols, 32);
      const cellH = Math.min((ptH - 4) / 2, 26);
      const ptX = px + (pw - cols * cellW) / 2;
      for (let z = 1; z <= 10; z++) {
        const el = ELEMENTS[z];
        const cx0 = ptX + el.col * cellW;
        const cy0 = ptTop + el.row * cellH;
        const active = z === m.protons;
        ctx.fillStyle = active ? '#0284c7' : 'rgba(30,41,59,0.85)';
        ctx.strokeStyle = active ? '#ffd479' : 'rgba(148,163,184,0.3)';
        ctx.lineWidth = active ? 2 : 1;
        ctx.fillRect(cx0 + 1, cy0 + 1, cellW - 2, cellH - 2);
        ctx.strokeRect(cx0 + 1, cy0 + 1, cellW - 2, cellH - 2);
        ctx.font = `700 ${Math.max(9, Math.round(cellH * 0.45))}px ${FONT}`;
        ctx.fillStyle = active ? '#ffffff' : '#cbd5e1';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(el.symbol, cx0 + cellW / 2, cy0 + cellH / 2);
      }
    }

    cv.canvas.setAttribute('aria-label', `${T('Build an Atom', 'Rakit Atom')}: ${T(m.el.name.en, m.el.name.id)}-${m.massNumber}, ${m.protons} protons, ${m.neutrons} neutrons, ${m.electrons} electrons, charge ${m.chargeText}.`);
  }

  const clock = loop((dt) => {
    phase += dt;
    draw();
  });
  draw();
  clock.start();
  return () => { clock.stop(); cv.destroy(); };
}
