import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';
import { CURRENCIES, computeCheckout } from './model.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';

export function mount(rootEl) {
  const stage = document.createElement('div');
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(stage, ctrlPanel);

  const cv = createCanvas(stage, { aspect: (w) => (w < 460 ? 0.78 : 1.46) });
  cv.canvas.setAttribute('role', 'img');

  const initCur = getLocale() === 'id' ? 'IDR' : 'USD';
  const cur0 = CURRENCIES[initCur];
  const state = {
    currency: initCur,
    price: cur0.defaultPrice,
    discountPct: 20,
    taxPct: cur0.defaultTax,
    order: 'discount-first',
    paid: cur0.defaultPaid,
  };
  let dirty = true;
  let lastResize = -1;

  const fmtMoney = (v, code = state.currency) => {
    if (code === 'IDR') {
      const rounded = Math.round(v);
      const sep = getLocale() === 'id' ? '.' : ',';
      const s = Math.abs(rounded).toString().replace(/\B(?=(\d{3})+(?!\d))/g, sep);
      return `${rounded < 0 ? '−' : ''}Rp ${s}`;
    }
    return `${v < 0 ? '−' : ''}$${num(Math.abs(v), 2)}`;
  };

  const curSel = select({
    label: { en: 'Currency', id: 'Mata uang' },
    key: 'currency',
    value: state.currency,
    options: [
      { value: 'IDR', label: { en: 'Indonesian Rupiah (Rp)', id: 'Rupiah Indonesia (Rp)' } },
      { value: 'USD', label: { en: 'US Dollars ($)', id: 'Dolar AS ($)' } },
    ],
    onChange: (code) => {
      const c = CURRENCIES[code];
      state.currency = code;
      state.price = c.defaultPrice;
      state.taxPct = c.defaultTax;
      state.paid = c.defaultPaid;
      rebuildPriceSliders();
      dirty = true;
    },
  });

  const orderSel = select({
    label: { en: 'Calculation order', id: 'Urutan perhitungan' },
    key: 'order',
    value: state.order,
    options: [
      { value: 'discount-first', label: { en: 'Discount first, then Tax', id: 'Diskon dulu, lalu Pajak' } },
      { value: 'tax-first', label: { en: 'Tax first, then Discount', id: 'Pajak dulu, lalu Diskon' } },
    ],
    onChange: (v) => { state.order = v; dirty = true; },
  });

  const dynamicBox = document.createElement('div');
  dynamicBox.style.cssText = 'display:flex;flex-direction:column;gap:8px';
  let priceS, paidS;

  function rebuildPriceSliders() {
    dynamicBox.innerHTML = '';
    const c = CURRENCIES[state.currency];
    priceS = slider({
      label: { en: 'Sticker price', id: 'Harga awal (label)' },
      key: 'price',
      min: c.minPrice,
      max: c.maxPrice,
      step: c.stepPrice,
      value: state.price,
      format: (v) => fmtMoney(v, state.currency),
      onInput: (v) => { state.price = v; dirty = true; },
    });
    paidS = slider({
      label: { en: 'Cash paid', id: 'Uang dibayar' },
      key: 'paid',
      min: 0,
      max: c.maxPaid,
      step: c.stepPaid,
      value: state.paid,
      format: (v) => fmtMoney(v, state.currency),
      onInput: (v) => { state.paid = v; dirty = true; },
    });
    const itemRow = document.createElement('div');
    itemRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px';
    for (const it of c.items) {
      const b = button({
        label: it.name,
        onClick: () => {
          state.price = it.price;
          priceS.value = it.price;
          if (state.paid < it.price) {
            const bump = Math.min(c.maxPaid, Math.ceil(it.price / c.stepPaid) * c.stepPaid);
            state.paid = bump;
            paidS.value = bump;
          }
          dirty = true;
        },
      });
      itemRow.appendChild(b.el);
    }
    dynamicBox.append(itemRow, priceS.el, paidS.el);
  }
  rebuildPriceSliders();

  const discS = slider({
    label: { en: 'Discount (%)', id: 'Diskon (%)' },
    key: 'discount', min: 0, max: 60, step: 5, value: state.discountPct,
    format: (v) => `${num(v, 0)}%`,
    onInput: (v) => { state.discountPct = v; dirty = true; },
  });

  const taxS = slider({
    label: { en: 'Sales tax / PPN (%)', id: 'Pajak / PPN (%)' },
    key: 'tax', min: 0, max: 15, step: 1, value: state.taxPct,
    format: (v) => `${num(v, 0)}%`,
    onInput: (v) => { state.taxPct = v; dirty = true; },
  });

  const ppnBtn = button({
    label: { en: '20% off + 11% PPN', id: 'Diskon 20% + PPN 11%' },
    primary: true,
    onClick: () => {
      state.discountPct = 20; discS.value = 20;
      state.taxPct = 11; taxS.value = 11;
      dirty = true;
    },
  });

  const flipBtn = button({
    label: { en: 'Flip order (test!)', id: 'Balik urutan (uji!)' },
    onClick: () => {
      state.order = state.order === 'discount-first' ? 'tax-first' : 'discount-first';
      orderSel.value = state.order;
      dirty = true;
    },
  });

  const note = document.createElement('p');
  note.style.cssText = 'font-size:0.88rem;line-height:1.45;color:var(--color-muted);margin:0';
  note.textContent = T(
    'Try clicking Flip order: does applying discount before tax give a different final bill from tax before discount? Check why 20% off + 10% tax is NOT 10% off!',
    'Coba tekan Balik urutan: apakah menghitung diskon dulu sebelum pajak memberi total berbeda dari pajak dulu baru diskon? Perhatikan mengapa diskon 20% + pajak 10% BUKAN hemat 10%!',
  );

  const lab = labPanel({
    title: { en: 'Checkout & Percentage Investigation', id: 'Eksperimen Kasir, Diskon & Pajak' },
    filename: 'discounts-tax-change.csv',
    predict: {
      en: 'An item costs 100. You get a 20% discount AND pay 10% sales tax. Will the final bill be 90, 88, or 92?',
      id: 'Sebuah barang berharga 100. Kamu mendapat diskon 20% DAN membayar pajak 10%. Apakah total akhirnya 90, 88, atau 92?',
    },
    procedure: [
      { en: 'Set Sticker price to 100 (Rp 100.000 or $100), Discount = 20%, Tax = 10% with Discount first. Press Record.', id: 'Atur Harga awal ke 100 (Rp 100.000 atau $100), Diskon = 20%, Pajak = 10% dengan Diskon dulu. Tekan Catat.' },
      { en: 'Click Flip order to switch to Tax first, then Discount. Press Record and compare the Final total.', id: 'Tekan Balik urutan menjadi Pajak dulu, lalu Diskon. Tekan Catat dan bandingkan Total akhirnya.' },
      { en: 'Test 20% off + 11% PPN on a School backpack and pay with enough cash to read the exact change bills and coins.', id: 'Uji Diskon 20% + PPN 11% pada Tas sekolah dan bayar tunai untuk memeriksa lembar uang dan koin kembaliannya.' },
    ],
    conclude: {
      en: 'Explain why 20% discount + 10% tax multiplies by 0.80 × 1.10 = 0.88 (12% savings, not 10%) and why order does not change the final total.',
      id: 'Jelaskan mengapa diskon 20% + pajak 10% mengalikan dengan 0,80 × 1,10 = 0,88 (hemat 12%, bukan 10%) dan mengapa urutan tidak mengubah total akhir.',
    },
    columns: [
      { key: 'order', label: { en: 'Order', id: 'Urutan' } },
      { key: 'price', label: { en: 'Price', id: 'Harga' } },
      { key: 'disc', label: { en: 'Disc %', id: 'Diskon %' }, format: (v) => `${num(v, 0)}%` },
      { key: 'tax', label: { en: 'Tax %', id: 'Pajak %' }, format: (v) => `${num(v, 0)}%` },
      { key: 'total', label: { en: 'Final total', id: 'Total akhir' } },
      { key: 'change', label: { en: 'Change', id: 'Kembalian' } },
    ],
    source: () => {
      const m = computeCheckout(state);
      return {
        order: m.order === 'discount-first' ? T('Disc→Tax', 'Disk→Pjk') : T('Tax→Disc', 'Pjk→Disk'),
        price: fmtMoney(m.price),
        disc: m.discountPct,
        tax: m.taxPct,
        total: fmtMoney(m.finalTotal),
        change: m.enoughCash ? fmtMoney(m.change) : T('Short', 'Kurang'),
      };
    },
  });

  ctrlPanel.append(curSel.el, dynamicBox, discS.el, taxS.el, orderSel.el, row(ppnBtn, flipBtn), note, lab.el);

  function draw() {
    const { ctx, width: W, height: H } = cv;
    if (W < 10 || H < 10) return;
    const m = computeCheckout(state);
    const narrow = W < 460;

    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0f2238');
    bg.addColorStop(1, '#081220');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const fs = Math.max(10, Math.min(13, Math.round(W * 0.02)));
    const pad = 10;

    // Layout: left/top = Visual Price Bar + Change Bills; right/bottom = Receipt
    const leftW = narrow ? W - 2 * pad : W * 0.54 - pad;
    const barBox = { x: pad, y: pad, w: leftW, h: narrow ? H * 0.36 : H * 0.50 - pad };
    const chgBox = { x: pad, y: barBox.y + barBox.h + 8, w: leftW, h: narrow ? H * 0.28 : H - (barBox.y + barBox.h + 18) };
    const recBox = narrow
      ? { x: pad, y: chgBox.y + chgBox.h + 8, w: W - 2 * pad, h: H - (chgBox.y + chgBox.h + 16) }
      : { x: leftW + 18, y: pad, w: W - leftW - 28, h: H - 2 * pad };

    const card = (b, border = 'rgba(109,218,255,0.24)') => {
      ctx.fillStyle = 'rgba(15,28,48,0.88)';
      ctx.strokeStyle = border;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(b.x, b.y, b.w, b.h, 10);
      ctx.fill();
      ctx.stroke();
    };

    // 1) Visual Price Step Bars
    card(barBox);
    ctx.font = `700 ${fs}px ${FONT}`;
    ctx.fillStyle = '#6ddaff';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(T('Step-by-Step Price Bar', 'Batang Harga Bertahap'), barBox.x + 10, barBox.y + 8);

    const maxVal = Math.max(m.price, m.midPrice, m.finalTotal, 1);
    const barW = Math.max(40, barBox.w - 22);
    const bars = [
      { lbl: T('Original price', 'Harga awal'), val: m.price, col: '#94a3b8' },
      {
        lbl: m.step1Label === 'discount'
          ? T(`After −${m.discountPct}% discount`, `Setelah diskon −${m.discountPct}%`)
          : T(`After +${m.taxPct}% tax`, `Setelah pajak +${m.taxPct}%`),
        val: m.midPrice,
        col: m.step1Label === 'discount' ? '#65e7b1' : '#ffd479',
      },
      {
        lbl: m.step2Label === 'tax'
          ? T(`Final (+${m.taxPct}% tax)`, `Total (+${m.taxPct}% pajak)`)
          : T(`Final (−${m.discountPct}% disc)`, `Total (−${m.discountPct}% diskon)`),
        val: m.finalTotal,
        col: '#38bdf8',
      },
    ];
    const rowStep = Math.min(38, (barBox.h - 36) / 3);
    bars.forEach((b, i) => {
      const y = barBox.y + 28 + i * rowStep;
      ctx.font = `600 ${Math.max(9, fs - 1)}px ${FONT}`;
      ctx.fillStyle = '#cbd5e1';
      ctx.textAlign = 'left';
      ctx.fillText(b.lbl, barBox.x + 10, y);
      ctx.textAlign = 'right';
      ctx.fillStyle = b.col;
      ctx.fillText(fmtMoney(b.val), barBox.x + barBox.w - 10, y);

      ctx.fillStyle = 'rgba(148,163,184,0.14)';
      ctx.fillRect(barBox.x + 10, y + fs + 1, barW, 8);
      ctx.fillStyle = b.col;
      ctx.fillRect(barBox.x + 10, y + fs + 1, Math.max(3, (b.val / maxVal) * barW), 8);
    });

    // 2) Exact Change Bills & Coins Box
    card(chgBox, m.enoughCash ? 'rgba(101,231,177,0.35)' : 'rgba(255,147,165,0.6)');
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.font = `700 ${fs}px ${FONT}`;
    if (!m.enoughCash) {
      ctx.fillStyle = '#ff93a5';
      ctx.fillText(T('Not enough cash!', 'Uang belum cukup!'), chgBox.x + 10, chgBox.y + 8);
      ctx.font = `600 ${fs}px ${FONT}`;
      ctx.fillStyle = '#fecaca';
      ctx.fillText(`${T('Short by', 'Kurang')}: ${fmtMoney(m.shortfall)}`, chgBox.x + 10, chgBox.y + 30);
    } else if (m.change <= 0) {
      ctx.fillStyle = '#65e7b1';
      ctx.fillText(T('Exact payment — Rp 0 / $0 change!', 'Uang pas — kembalian 0!'), chgBox.x + 10, chgBox.y + 8);
    } else {
      ctx.fillStyle = '#65e7b1';
      ctx.fillText(`${T('Change', 'Kembalian')}: ${fmtMoney(m.change)}`, chgBox.x + 10, chgBox.y + 8);
      // Draw visual banknotes & coins
      let bx = chgBox.x + 10;
      let by = chgBox.y + 28;
      for (const p of m.changeBreakdown.parts) {
        const chipTxt = `${p.count}× ${fmtMoney(p.denom)}`;
        ctx.font = `700 ${Math.max(9, fs - 2)}px ${FONT}`;
        const tw = ctx.measureText(chipTxt).width + 14;
        if (bx + tw > chgBox.x + chgBox.w - 8) {
          bx = chgBox.x + 10;
          by += 24;
        }
        if (by + 20 > chgBox.y + chgBox.h - 4) break;
        ctx.fillStyle = p.isCoin ? '#422006' : '#14532d';
        ctx.strokeStyle = p.isCoin ? '#fde047' : '#65e7b1';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.roundRect(bx, by, tw, 20, p.isCoin ? 10 : 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = p.isCoin ? '#fde047' : '#e4efff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(chipTxt, bx + tw / 2, by + 10);
        bx += tw + 5;
      }
      if (m.changeBreakdown.remainder > 0) {
        ctx.textAlign = 'left';
        ctx.textBaseline = 'bottom';
        ctx.font = `500 ${Math.max(9, fs - 2)}px ${FONT}`;
        ctx.fillStyle = '#94a3b8';
        ctx.fillText(`+ ${fmtMoney(m.changeBreakdown.remainder)} (${T('rounding', 'receh')})`, chgBox.x + 10, chgBox.y + chgBox.h - 4);
      }
    }

    // 3) Shop Receipt Card
    card(recBox, 'rgba(255,212,121,0.3)');
    let ry = recBox.y + 10;
    const lh = Math.max(15, fs * 1.48);
    const putRow = (left, right, col = '#e4efff', bold = false) => {
      if (ry > recBox.y + recBox.h - fs) return;
      ctx.font = `${bold ? '700 ' : '500 '}${Math.max(10, fs - 1)}px ${FONT}`;
      ctx.fillStyle = col;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(left, recBox.x + 10, ry);
      ctx.textAlign = 'right';
      ctx.fillText(right, recBox.x + recBox.w - 10, ry);
      ry += lh;
    };

    putRow(T('RECEIPT', 'STRUK BELANJA'), m.order === 'discount-first' ? T('Disc → Tax', 'Diskon → Pajak') : T('Tax → Disc', 'Pajak → Diskon'), '#ffd479', true);
    putRow(T('Sticker price', 'Harga awal'), fmtMoney(m.price));
    putRow(
      m.step1Label === 'discount' ? T(`Discount (−${m.discountPct}%)`, `Diskon (−${m.discountPct}%)`) : T(`Tax (+${m.taxPct}%)`, `Pajak (+${m.taxPct}%)`),
      fmtMoney(m.step1Delta),
      m.step1Label === 'discount' ? '#65e7b1' : '#ffd479',
    );
    putRow(T('Subtotal', 'Subtotal'), fmtMoney(m.midPrice), '#cbd5e1');
    putRow(
      m.step2Label === 'tax' ? T(`Tax (+${m.taxPct}%)`, `Pajak (+${m.taxPct}%)`) : T(`Discount (−${m.discountPct}%)`, `Diskon (−${m.discountPct}%)`),
      fmtMoney(m.step2Delta),
      m.step2Label === 'discount' ? '#65e7b1' : '#ffd479',
    );
    putRow(T('FINAL TOTAL', 'TOTAL AKHIR'), fmtMoney(m.finalTotal), '#38bdf8', true);
    putRow(T('Cash paid', 'Tunai'), fmtMoney(m.paid), '#cbd5e1');
    putRow(
      m.enoughCash ? T('Change due', 'Kembalian') : T('Shortfall', 'Kurang'),
      m.enoughCash ? fmtMoney(m.change) : fmtMoney(m.shortfall),
      m.enoughCash ? '#65e7b1' : '#ff93a5',
      true,
    );
    if (ry < recBox.y + recBox.h - fs) {
      const sign = m.effectivePct >= 0 ? '+' : '−';
      putRow(
        T('Net % change', 'Perubahan neto'),
        `${sign}${num(Math.abs(m.effectivePct), 1)}% (${T('vs naive', 'bkn')} ${m.naivePct >= 0 ? '+' : '−'}${num(Math.abs(m.naivePct), 0)}%)`,
        '#a5b4fc',
      );
    }

    cv.canvas.setAttribute('aria-label', `${T('Discounts, Tax and Change', 'Diskon, Pajak dan Kembalian')}: ${T('Final total', 'Total akhir')} ${fmtMoney(m.finalTotal)}.`);
    dirty = false;
    lastResize = cv.resizes;
  }

  const clock = loop(() => {
    if (dirty || cv.resizes !== lastResize) draw();
  });
  draw();
  clock.start();
  return () => { clock.stop(); cv.destroy(); };
}
