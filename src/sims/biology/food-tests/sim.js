import { createCanvas, loop } from '../../../lib/canvas.js';
import { select, toggle, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale } from '../../../i18n/index.js';
import { FOODS, runFoodTests } from './model.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';

export function mount(rootEl) {
  const stage = document.createElement('div');
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(stage, ctrlPanel);

  const cv = createCanvas(stage, { aspect: (w) => (w < 460 ? 0.80 : 1.48) });
  cv.canvas.setAttribute('role', 'img');

  const state = { food: 'rice', added: true, heated: true };
  let phase = 0;

  const foodSel = select({
    label: { en: 'Food sample', id: 'Sampel makanan' },
    key: 'food',
    value: state.food,
    options: Object.entries(FOODS).map(([k, v]) => ({ value: k, label: v.name })),
    onChange: (k) => {
      state.food = k;
      state.added = false;
      state.heated = false;
      heatTgl.value = false;
    },
  });

  const addBtn = button({
    label: { en: 'Add all 4 reagents', id: 'Teteskan 4 reagen' },
    primary: true,
    onClick: () => { state.added = true; },
  });

  const heatTgl = toggle({
    label: { en: 'Heat water bath (required for Benedict)', id: 'Panaskan penangas air (wajib untuk Benedict)' },
    key: 'heat',
    value: state.heated,
    onChange: (v) => { state.heated = v; },
  });

  const resetBtn = button({
    label: { en: 'Fresh tubes', id: 'Tabung bersih' },
    onClick: () => {
      state.added = false;
      state.heated = false;
      heatTgl.value = false;
    },
  });

  const note = document.createElement('p');
  note.style.cssText = 'font-size:0.88rem;line-height:1.45;color:var(--color-muted);margin:0';
  note.textContent = T(
    'Note: Benedict’s tests reducing sugars (glucose, fructose, lactose), not sucrose (table sugar). Always include Distilled water as a negative control!',
    'Catatan: Uji Benedict mendeteksi gula pereduksi (glukosa, fruktosa, laktosa), bukan sukrosa (gula pasir). Selalu bandingkan dengan Air murni sebagai kontrol negatif!',
  );

  const lab = labPanel({
    title: { en: 'Food Nutrient Detection Lab', id: 'Lab Uji Kandungan Gizi Makanan' },
    filename: 'food-nutrient-tests.csv',
    predict: {
      en: 'If you add Benedict’s reagent to Orange juice WITHOUT turning on the hot water bath, what color will the test tube stay?',
      id: 'Jika kamu meneteskan reagen Benedict ke Jus jeruk TANPA menyalakan pemanas air, warna apa yang akan terlihat di tabung reaksi?',
    },
    procedure: [
      { en: 'Test Distilled water (control): click Add all 4 reagents and turn on Heat water bath. Press Record to establish baseline negative colours.', id: 'Uji Air murni (kontrol): tekan Teteskan 4 reagen dan nyalakan pemanas. Tekan Catat untuk warna kontrol negatif.' },
      { en: 'Test Cooked rice, Egg white, Orange juice, and Peanut oil — clicking Add reagents + Heat and pressing Record for each.', id: 'Uji Nasi putih, Putih telur, Jus jeruk, dan Minyak kacang — tekan Teteskan reagen + Panaskan lalu Catat tiap kali.' },
      { en: 'Test Mystery Snack A and Mystery Snack B to identify which nutrients each snack contains!', id: 'Uji Makanan Misteri A dan B untuk menentukan zat gizi yang dikandung masing-masing!' },
    ],
    conclude: {
      en: 'List the exact positive colour indicator for starch, glucose, protein, and fat, and state what nutrients Mystery A and Mystery B contain.',
      id: 'Tuliskan perubahan warna positif untuk amilum, glukosa, protein, dan lemak, lalu simpulkan kandungan gizi Misteri A dan Misteri B.',
    },
    columns: [
      { key: 'food', label: { en: 'Sample', id: 'Sampel' } },
      { key: 'lugol', label: { en: 'Lugol (Starch)', id: 'Lugol (Amilum)' } },
      { key: 'benedict', label: { en: 'Benedict (Sugar)', id: 'Benedict (Glukosa)' } },
      { key: 'biuret', label: { en: 'Biuret (Protein)', id: 'Biuret (Protein)' } },
      { key: 'paper', label: { en: 'Paper (Fat)', id: 'Kertas (Lemak)' } },
    ],
    source: () => {
      const m = runFoodTests(state.food, state);
      const sym = (t) => (!m.added ? '—' : t.needsHeat ? T('Unheated', 'Belum panas') : t.positive ? '+' : '−');
      return {
        food: T(m.food.name.en, m.food.name.id),
        lugol: sym(m.tests[0]),
        benedict: sym(m.tests[1]),
        biuret: sym(m.tests[2]),
        paper: sym(m.tests[3]),
      };
    },
  });

  ctrlPanel.append(foodSel.el, row(addBtn, resetBtn), heatTgl.el, note, lab.el);

  function draw() {
    const { ctx, width: W, height: H } = cv;
    if (W < 10 || H < 10) return;
    const m = runFoodTests(state.food, state);
    const narrow = W < 460;

    // Lab bench backdrop
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#102239');
    bg.addColorStop(0.78, '#0b182a');
    bg.addColorStop(1, '#1e293b');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Header
    const fs = Math.max(11, Math.min(13, Math.round(W * 0.02)));
    ctx.font = `700 ${fs + 1}px ${FONT}`;
    ctx.fillStyle = '#6ddaff';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(`${T('Sample', 'Sampel')}: ${T(m.food.name.en, m.food.name.id)}`, 14, 10);

    ctx.textAlign = 'right';
    ctx.font = `600 ${fs}px ${FONT}`;
    ctx.fillStyle = m.added ? '#65e7b1' : '#ffd479';
    ctx.fillText(
      !m.added
        ? T('Step 1: Click “Add all 4 reagents”', 'Langkah 1: Tekan “Teteskan 4 reagen”')
        : !m.heated
          ? T('Step 2: Turn on Heat for Benedict!', 'Langkah 2: Nyalakan Pemanas untuk Benedict!')
          : T('All 4 tests active', 'Semua 4 uji aktif'),
      W - 14, 11,
    );

    // Four lab stations evenly spaced across canvas
    const pad = 10;
    const gap = 8;
    const cardW = (W - 2 * pad - 3 * gap) / 4;
    const cardY = 38;
    const cardH = H - cardY - 12;

    m.tests.forEach((t, idx) => {
      const cx0 = pad + idx * (cardW + gap);
      const midX = cx0 + cardW / 2;

      // Station card
      ctx.fillStyle = 'rgba(15,28,48,0.88)';
      ctx.strokeStyle = t.positive ? '#65e7b1' : t.needsHeat ? '#ffd479' : 'rgba(148,163,184,0.28)';
      ctx.lineWidth = t.positive || t.needsHeat ? 2 : 1;
      ctx.beginPath();
      ctx.roundRect(cx0, cardY, cardW, cardH, 10);
      ctx.fill();
      ctx.stroke();

      // Reagent title & target nutrient
      const tfs = Math.max(9, Math.min(12, Math.round(cardW * 0.105)));
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.font = `700 ${tfs}px ${FONT}`;
      ctx.fillStyle = '#e4efff';
      ctx.fillText(T(t.name.en, t.name.id), midX, cardY + 8, cardW - 6);
      ctx.font = `600 ${Math.max(9, tfs - 1)}px ${FONT}`;
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(T(t.target.en, t.target.id), midX, cardY + 10 + tfs * 1.25, cardW - 6);

      // Visual apparatus: test tube for idx 0..2, translucent grease-spot paper for idx 3
      const visTop = cardY + 14 + tfs * 2.8;
      const visH = Math.max(66, cardH - (tfs * 6.5) - 24);

      if (idx < 3) {
        const tubeW = Math.min(34, cardW * 0.36);
        const tubeH = Math.min(visH - (idx === 1 ? 18 : 6), 110);
        const tx = midX - tubeW / 2;
        const ty = visTop + 4;

        // Liquid fill inside test tube
        const liqH = tubeH * 0.62;
        ctx.fillStyle = t.color;
        ctx.beginPath();
        ctx.roundRect(tx + 2, ty + tubeH - liqH, tubeW - 4, liqH - 2, [0, 0, tubeW / 2, tubeW / 2]);
        ctx.fill();

        // Bubbles when Benedict is heated!
        if (idx === 1 && state.heated) {
          ctx.fillStyle = 'rgba(255,255,255,0.55)';
          for (let b = 0; b < 4; b++) {
            const by = ty + tubeH - 8 - ((phase * 36 + b * 19) % Math.max(12, liqH - 12));
            const bx = tx + 7 + ((b * 9) % Math.max(6, tubeW - 14));
            ctx.beginPath(); ctx.arc(bx, by, 2.2, 0, Math.PI * 2); ctx.fill();
          }
          // Glowing burner flame under Benedict tube
          const fx = midX;
          const fy = ty + tubeH + 14;
          const flick = Math.sin(phase * 18) * 2;
          ctx.fillStyle = '#f97316';
          ctx.beginPath();
          ctx.moveTo(fx - 10, fy); ctx.quadraticCurveTo(fx, fy - 16 - flick, fx + 10, fy); ctx.closePath(); ctx.fill();
          ctx.fillStyle = '#38bdf8';
          ctx.beginPath();
          ctx.moveTo(fx - 5, fy); ctx.quadraticCurveTo(fx, fy - 9 - flick * 0.5, fx + 5, fy); ctx.closePath(); ctx.fill();
        }

        // Glass tube outline
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(tx, ty, tubeW, tubeH, [2, 2, tubeW / 2, tubeW / 2]);
        ctx.stroke();
      } else {
        // Grease-spot paper held against backlight
        const pw = Math.min(cardW * 0.72, 74);
        const ph = Math.min(visH - 8, 86);
        const px = midX - pw / 2;
        const py = visTop + 8;
        ctx.fillStyle = '#d6cfc2';
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(px, py, pw, ph, 5);
        ctx.fill();
        ctx.stroke();

        if (m.added) {
          // Spot in center of paper: bright translucent halo if fat positive, faint damp ring if negative
          const rSpot = Math.min(pw, ph) * 0.28;
          if (t.positive) {
            const radG = ctx.createRadialGradient(midX, py + ph / 2, 2, midX, py + ph / 2, rSpot * 1.25);
            radG.addColorStop(0, '#fef9c3');
            radG.addColorStop(0.6, '#fde047');
            radG.addColorStop(1, 'rgba(250,204,21,0.15)');
            ctx.fillStyle = radG;
            ctx.beginPath(); ctx.arc(midX, py + ph / 2, rSpot * 1.25, 0, Math.PI * 2); ctx.fill();
          } else {
            ctx.fillStyle = 'rgba(148,163,184,0.35)';
            ctx.beginPath(); ctx.arc(midX, py + ph / 2, rSpot * 0.75, 0, Math.PI * 2); ctx.fill();
          }
        }
      }

      // Result label at bottom of card
      const resY = cardY + cardH - (narrow ? 32 : 36);
      ctx.font = `700 ${Math.max(9, tfs - 1)}px ${FONT}`;
      ctx.fillStyle = !m.added ? '#94a3b8' : t.positive ? '#65e7b1' : t.needsHeat ? '#ffd479' : '#cbd5e1';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(T(t.result.en, t.result.id), midX, resY, cardW - 8);
      if (m.added && !t.needsHeat) {
        ctx.font = `700 ${Math.max(9, tfs - 1)}px ${FONT}`;
        ctx.fillStyle = t.positive ? '#65e7b1' : '#64748b';
        ctx.fillText(t.positive ? T('PRESENT ✓', 'ADA ✓') : T('Absent', 'Tidak ada'), midX, resY + tfs + 4, cardW - 8);
      }
    });

    cv.canvas.setAttribute('aria-label', `${T('Food Nutrient Tests', 'Uji Makanan')}: ${T(m.food.name.en, m.food.name.id)}.`);
  }

  const clock = loop((dt) => {
    phase += dt;
    draw();
  });
  draw();
  clock.start();
  return () => { clock.stop(); cv.destroy(); };
}
