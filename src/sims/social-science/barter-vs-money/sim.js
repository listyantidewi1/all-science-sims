import { createCanvas, loop } from '../../../lib/canvas.js';
import { select, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';
import { GOODS, SCENARIOS, createMarket, tryTrade, canTradeAt } from './model.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';

export function mount(rootEl) {
  const stage = document.createElement('div');
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(stage, ctrlPanel);

  const cv = createCanvas(stage, { aspect: (w) => (w < 460 ? 0.78 : 1.44) });
  cv.canvas.setAttribute('role', 'img');

  let market = createMarket('chain3', 'barter');
  let dirty = true;
  let lastResize = -1;
  let stallRects = [];

  const modeSel = select({
    label: { en: 'Trading system', id: 'Sistem perdagangan' },
    key: 'mode',
    value: market.mode,
    options: [
      { value: 'barter', label: { en: 'Barter (goods for goods)', id: 'Barter (barang tukar barang)' } },
      { value: 'money', label: { en: 'Money (use coins)', id: 'Uang (pakai koin)' } },
    ],
    onChange: (m) => {
      market = createMarket(market.scenarioKey, m);
      updateStallButtons();
      dirty = true;
    },
  });

  const scenSel = select({
    label: { en: 'Market challenge', id: 'Tantangan pasar' },
    key: 'scenario',
    value: market.scenarioKey,
    options: Object.entries(SCENARIOS).map(([k, v]) => ({ value: k, label: v.name })),
    onChange: (k) => {
      market = createMarket(k, market.mode);
      updateStallButtons();
      dirty = true;
    },
  });

  // Accessible big stall buttons for touch & keyboard users
  const btnBar = document.createElement('div');
  btnBar.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px';
  const stallBtns = [];
  for (let i = 0; i < 5; i++) {
    const b = button({
      label: { en: `Stall ${i + 1}`, id: `Kios ${i + 1}` },
      onClick: () => {
        market = tryTrade(market, i);
        updateStallButtons();
        dirty = true;
      },
    });
    stallBtns.push(b);
    btnBar.appendChild(b.el);
  }

  function updateStallButtons() {
    const sc = SCENARIOS[market.scenarioKey];
    sc.stalls.forEach((st, idx) => {
      const gHas = GOODS[st.has];
      const lbl = market.mode === 'barter'
        ? { en: `${gHas.icon} ${st.vendor.en} (${gHas.en})`, id: `${gHas.icon} ${st.vendor.id} (${gHas.id})` }
        : market.holding !== 'coins'
          ? { en: `🪙 Sell to ${st.vendor.en}`, id: `🪙 Jual ke ${st.vendor.id}` }
          : { en: `${gHas.icon} Buy ${gHas.en}`, id: `${gHas.icon} Beli ${gHas.id}` };
      stallBtns[idx].label = lbl;
    });
  }
  updateStallButtons();

  const resetBtn = button({
    label: { en: 'Reset market', id: 'Ulangi pasar' },
    onClick: () => {
      market = createMarket(market.scenarioKey, market.mode);
      updateStallButtons();
      dirty = true;
    },
  });

  const swapBtn = button({
    label: { en: 'Switch Barter / Money', id: 'Ganti Barter / Uang' },
    primary: true,
    onClick: () => {
      const next = market.mode === 'barter' ? 'money' : 'barter';
      modeSel.value = next;
      market = createMarket(market.scenarioKey, next);
      updateStallButtons();
      dirty = true;
    },
  });

  const note = document.createElement('p');
  note.style.cssText = 'font-size:0.88rem;line-height:1.45;color:var(--color-muted);margin:0';
  note.textContent = T(
    'Tap any stall directly in the village market (or use the buttons above) to offer a trade. Notice how Money removes the need to find someone who wants your exact item.',
    'Ketuk kios mana saja di pasar desa (atau gunakan tombol di atas) untuk menawar. Perhatikan bagaimana Uang menghilangkan keharusan mencari orang yang kebetulan menginginkan barangmu.',
  );

  const lab = labPanel({
    title: { en: 'Counting Trades: Barter vs Money', id: 'Menghitung Langkah: Barter vs Uang' },
    filename: 'barter-vs-money-lab.csv',
    predict: {
      en: 'In the 4-Step Chain (Rice → Fruit), how many trades will you need with Barter versus with Money?',
      id: 'Pada Rantai 4 Langkah (Beras → Buah), berapa kali tukar yang kamu butuhkan dengan Barter dibanding dengan Uang?',
    },
    procedure: [
      { en: 'Play 3-Step Chain in Barter mode until you hold Cloth, then press Record.', id: 'Mainkan Rantai 3 Langkah pada mode Barter sampai kamu mendapat Kain, lalu tekan Catat.' },
      { en: 'Switch to Money mode on the same challenge, reach Cloth, and press Record.', id: 'Ganti ke mode Uang pada tantangan yang sama, dapatkan Kain, lalu tekan Catat.' },
      { en: 'Try Barter Deadlock in Barter mode (try offering Rice to two stalls), press Record, then solve it with Money!', id: 'Coba Barter Buntu pada mode Barter (tawarkan Beras ke dua kios), tekan Catat, lalu selesaikan dengan Uang!' },
    ],
    conclude: {
      en: 'Explain why villages invented money as a shared medium of exchange instead of staying with pure barter.',
      id: 'Jelaskan mengapa masyarakat menciptakan uang sebagai alat tukar bersama alih-alih tetap menggunakan barter murni.',
    },
    columns: [
      { key: 'mode', label: { en: 'System', id: 'Sistem' } },
      { key: 'scenario', label: { en: 'Challenge', id: 'Tantangan' } },
      { key: 'trades', label: { en: 'Trades', id: 'Langkah' }, format: (v) => num(v, 0) },
      { key: 'rej', label: { en: 'Rejected', id: 'Ditolak' }, format: (v) => num(v, 0) },
      { key: 'done', label: { en: 'Goal?', id: 'Tercapai?' } },
    ],
    source: () => {
      const sc = SCENARIOS[market.scenarioKey];
      return {
        mode: market.mode === 'barter' ? T('Barter', 'Barter') : T('Money', 'Uang'),
        scenario: T(sc.name.en, sc.name.id).split('(')[0].trim(),
        trades: market.trades,
        rej: market.rejections,
        done: market.goalReached ? T('Yes', 'Ya') : T('No', 'Belum'),
      };
    },
  });

  ctrlPanel.append(modeSel.el, scenSel.el, btnBar, row(swapBtn, resetBtn), note, lab.el);

  function onPointer(e) {
    const rect = cv.canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    for (const r of stallRects) {
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
        market = tryTrade(market, r.idx);
        updateStallButtons();
        dirty = true;
        return;
      }
    }
  }
  cv.canvas.style.cursor = 'pointer';
  cv.canvas.addEventListener('pointerdown', onPointer);

  function draw() {
    const { ctx, width: W, height: H } = cv;
    if (W < 10 || H < 10) return;
    const sc = SCENARIOS[market.scenarioKey];
    const narrow = W < 460;

    // Warm village square background
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#132742');
    bg.addColorStop(1, '#0b1829');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const fs = Math.max(11, Math.min(13, Math.round(W * 0.02)));

    // Top status bar: Holding & Goal & Steps
    const topH = narrow ? 54 : 46;
    ctx.fillStyle = 'rgba(15,28,48,0.92)';
    ctx.fillRect(0, 0, W, topH);
    ctx.strokeStyle = 'rgba(109,218,255,0.22)';
    ctx.beginPath(); ctx.moveTo(0, topH); ctx.lineTo(W, topH); ctx.stroke();

    const holdG = GOODS[market.holding];
    const goalG = GOODS[market.goal];
    ctx.font = `700 ${fs}px ${FONT}`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillStyle = holdG.col;
    ctx.fillText(`${T('You hold', 'Kamu bawa')}: ${holdG.icon} ${T(holdG.en, holdG.id)}`, 12, topH * 0.34);
    ctx.fillStyle = '#65e7b1';
    ctx.fillText(`${T('Goal', 'Tujuan')}: ${goalG.icon} ${T(goalG.en, goalG.id)}`, 12, topH * 0.74);

    ctx.textAlign = 'right';
    ctx.fillStyle = market.goalReached ? '#65e7b1' : '#ffd479';
    ctx.fillText(`${T('Trades', 'Langkah')}: ${num(market.trades, 0)}  ·  ${T('No-match', 'Ditolak')}: ${num(market.rejections, 0)}`, W - 12, topH * 0.5);

    // Five market stalls arranged in a neat grid (2 top, 3 bottom)
    const feedH = narrow ? 62 : 52;
    const midTop = topH + 10;
    const midH = Math.max(120, H - topH - feedH - 18);
    const colsTop = 2;
    const colsBot = 3;
    const gap = 8;
    const rowH = (midH - gap) / 2;

    stallRects = [];
    sc.stalls.forEach((st, idx) => {
      const isTop = idx < 2;
      const col = isTop ? idx : idx - 2;
      const nCols = isTop ? colsTop : colsBot;
      const sw = Math.min(isTop ? (W - 3 * gap) / 2 : (W - 4 * gap) / 3, 210);
      const totalRowW = nCols * sw + (nCols - 1) * gap;
      const x0 = (W - totalRowW) / 2 + col * (sw + gap);
      const y0 = midTop + (isTop ? 0 : rowH + gap);
      const sh = rowH;
      stallRects.push({ idx, x: x0, y: y0, w: sw, h: sh });

      const matchable = canTradeAt(market, st);
      const gHas = GOODS[st.has];
      const gWants = GOODS[st.wants];
      const isGoalStall = st.has === market.goal;

      // Stall card
      ctx.fillStyle = matchable ? 'rgba(20,58,76,0.92)' : 'rgba(18,30,48,0.86)';
      ctx.strokeStyle = isGoalStall ? '#65e7b1' : matchable ? '#ffd479' : 'rgba(148,163,184,0.28)';
      ctx.lineWidth = isGoalStall || matchable ? 2.2 : 1.2;
      ctx.beginPath();
      ctx.roundRect(x0, y0, sw, sh, 10);
      ctx.fill();
      ctx.stroke();

      // Colorful awning stripe along top of stall
      ctx.fillStyle = gHas.col;
      ctx.beginPath();
      ctx.roundRect(x0 + 1, y0 + 1, sw - 2, 10, [9, 9, 0, 0]);
      ctx.fill();

      // Stall text
      const sfs = Math.max(10, Math.min(12, Math.round(sw * 0.095)));
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.font = `700 ${sfs}px ${FONT}`;
      ctx.fillStyle = '#f8fafc';
      ctx.fillText(T(st.vendor.en, st.vendor.id), x0 + sw / 2, y0 + 14);

      ctx.font = `700 ${sfs + 1}px ${FONT}`;
      ctx.fillStyle = gHas.col;
      ctx.fillText(`${T('Has', 'Punya')}: ${gHas.icon} ${T(gHas.en, gHas.id)}`, x0 + sw / 2, y0 + 14 + sfs * 1.38);

      ctx.font = `600 ${Math.max(9, sfs - 1)}px ${FONT}`;
      ctx.fillStyle = market.mode === 'money' ? '#fde047' : '#cbd5e1';
      const wantTxt = market.mode === 'money'
        ? T('Accepts 🪙 Coins', 'Terima 🪙 Koin')
        : `${T('Wants', 'Mau')}: ${gWants.icon} ${T(gWants.en, gWants.id)}`;
      ctx.fillText(wantTxt, x0 + sw / 2, y0 + 14 + sfs * 2.85);
    });

    // Bottom feedback & trade trail banner
    const fy = H - feedH;
    ctx.fillStyle = market.goalReached
      ? 'rgba(20,83,45,0.9)'
      : market.lastOk ? 'rgba(15,28,48,0.92)' : 'rgba(127,29,29,0.85)';
    ctx.fillRect(0, fy, W, feedH);
    ctx.strokeStyle = market.goalReached ? '#65e7b1' : market.lastOk ? 'rgba(109,218,255,0.28)' : '#ff93a5';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(0, fy); ctx.lineTo(W, fy); ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.font = `700 ${Math.max(10, fs - 1)}px ${FONT}`;
    ctx.fillStyle = market.goalReached ? '#65e7b1' : market.lastOk ? '#e4efff' : '#fecaca';
    ctx.fillText(T(market.feedback.en, market.feedback.id), W / 2, fy + 8, W - 18);

    const trail = market.history.map((k) => `${GOODS[k].icon}${T(GOODS[k].en, GOODS[k].id)}`).join(' → ');
    ctx.font = `500 ${Math.max(9, fs - 2)}px ${FONT}`;
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(`${T('Path', 'Jalur')}: ${trail}`, W / 2, fy + 28, W - 18);

    cv.canvas.setAttribute('aria-label', `${T('Barter vs Money Village Market', 'Pasar Desa Barter vs Uang')}. ${T(market.feedback.en, market.feedback.id)}`);
    dirty = false;
    lastResize = cv.resizes;
  }

  const clock = loop(() => {
    if (dirty || cv.resizes !== lastResize) draw();
  });
  draw();
  clock.start();
  return () => { clock.stop(); cv.canvas.removeEventListener('pointerdown', onPointer); cv.destroy(); };
}
