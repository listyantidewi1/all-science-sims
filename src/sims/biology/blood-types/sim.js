import { createCanvas, loop } from '../../../lib/canvas.js';
import { select, toggle, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale } from '../../../i18n/index.js';
import { BLOOD_TYPES, testAntisera, checkTransfusion } from './model.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);

export function mount(rootEl) {
  const stage = document.createElement('div');
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(stage, ctrlPanel);

  const cv = createCanvas(stage, { aspect: (w) => (w < 460 ? 0.84 : 1.38) });
  cv.canvas.setAttribute('role', 'img');

  const state = {
    mode: 'typing',
    sample: 'A+',
    addA: true,
    addB: true,
    addD: true,
    donor: 'O-',
    recip: 'A+',
  };
  let dirty = true;
  let lastResize = -1;

  const modeSel = select({
    label: { en: 'Mode', id: 'Mode' },
    key: 'mode',
    value: state.mode,
    options: [
      { value: 'typing', label: { en: 'Blood typing card (Anti-A, Anti-B, Anti-D)', id: 'Kartu uji darah (Anti-A, Anti-B, Anti-D)' } },
      { value: 'transfusion', label: { en: 'Transfusion compatibility (Donor → Recipient)', id: 'Kecocokan transfusi (Donor → Penerima)' } },
    ],
    onChange: (v) => { state.mode = v; syncVis(); dirty = true; },
  });

  const sampleSel = select({
    label: { en: 'Blood sample', id: 'Sampel darah' },
    key: 'sample',
    value: state.sample,
    options: [
      ...Object.entries(BLOOD_TYPES).map(([k, v]) => ({ value: k, label: { en: `Type ${v.label}`, id: `Golongan ${v.label}` } })),
      { value: 'M1', label: { en: 'Mystery patient 1', id: 'Pasien misteri 1' } },
      { value: 'M2', label: { en: 'Mystery patient 2', id: 'Pasien misteri 2' } },
      { value: 'M3', label: { en: 'Mystery patient 3', id: 'Pasien misteri 3' } },
    ],
    onChange: (v) => { state.sample = v; dirty = true; },
  });

  const tA = toggle({ label: { en: 'Drop Anti-A', id: 'Tetes Anti-A' }, key: 'anti-a', value: true, onChange: (v) => { state.addA = v; dirty = true; } });
  const tB = toggle({ label: { en: 'Drop Anti-B', id: 'Tetes Anti-B' }, key: 'anti-b', value: true, onChange: (v) => { state.addB = v; dirty = true; } });
  const tD = toggle({ label: { en: 'Drop Anti-D (Rh)', id: 'Tetes Anti-D (Rh)' }, key: 'anti-d', value: true, onChange: (v) => { state.addD = v; dirty = true; } });

  const typeOpts = Object.entries(BLOOD_TYPES).map(([k, v]) => ({ value: k, label: { en: `Type ${v.label}`, id: `Golongan ${v.label}` } }));
  const donorSel = select({
    label: { en: 'Donor RBC type', id: 'Golongan darah donor' },
    key: 'donor',
    value: state.donor,
    options: typeOpts,
    onChange: (v) => { state.donor = v; dirty = true; },
  });
  const recipSel = select({
    label: { en: 'Recipient blood type', id: 'Golongan darah penerima' },
    key: 'recip',
    value: state.recip,
    options: typeOpts,
    onChange: (v) => { state.recip = v; dirty = true; },
  });

  const swapBtn = button({
    label: { en: 'Swap donor & recipient', id: 'Tukar donor & penerima' },
    onClick: () => {
      const tmp = state.donor;
      state.donor = state.recip;
      state.recip = tmp;
      donorSel.value = state.donor;
      recipSel.value = state.recip;
      dirty = true;
    },
  });

  const serumRow = row(tA, tB, tD);
  function syncVis() {
    const isTyping = state.mode === 'typing';
    sampleSel.el.style.display = isTyping ? '' : 'none';
    serumRow.style.display = isTyping ? '' : 'none';
    donorSel.el.style.display = isTyping ? 'none' : '';
    recipSel.el.style.display = isTyping ? 'none' : '';
    swapBtn.el.style.display = isTyping ? 'none' : '';
  }

  const note = document.createElement('p');
  note.style.cssText = 'font-size:0.86rem;line-height:1.45;color:var(--color-muted);margin:0';
  note.textContent = T(
    'Educational ABO & Rh red-blood-cell model. Real hospital transfusions always perform lab crossmatching for additional blood-group antigens.',
    'Model edukasi sel darah merah ABO & Rh. Transfusi di rumah sakit sungguhan selalu melakukan uji silang (crossmatch) untuk antigen darah lainnya.',
  );

  const lab = labPanel({
    title: { en: 'Identify mystery patients & test transfusions', id: 'Kenali pasien misteri & uji transfusi' },
    filename: 'blood-types-lab.csv',
    predict: {
      en: 'If a patient’s blood clumps with Anti-B and Anti-D but stays smooth with Anti-A, what is their blood type — and can they safely receive Type A+ red blood cells?',
      id: 'Jika darah pasien menggumpal pada Anti-B dan Anti-D tetapi tetap halus pada Anti-A, apa golongan darahnya — dan apakah aman menerima sel darah merah golongan A+?',
    },
    procedure: [
      { en: 'In Blood typing card mode with all three antisera on, test Mystery patient 1, 2, and 3 and press Record after each.', id: 'Pada mode Kartu uji darah dengan ketiga serum aktif, uji Pasien misteri 1, 2, dan 3 lalu tekan Catat setelah tiap pasien.' },
      { en: 'Switch to Transfusion compatibility mode. Test Donor O− → Recipient A+, Donor A+ → Recipient B+, and Donor O+ → Recipient O−, recording each.', id: 'Pindah ke mode Kecocokan transfusi. Uji Donor O− → Penerima A+, Donor A+ → Penerima B+, dan Donor O+ → Penerima O−, lalu catat masing-masing.' },
    ],
    conclude: {
      en: 'Using your recorded rows, explain why O− is called the universal red-blood-cell donor and why an Rh− recipient must not receive Rh+ blood.',
      id: 'Berdasarkan data yang kamu catat, jelaskan mengapa O− disebut donor sel darah merah universal dan mengapa penerima Rh− tidak boleh menerima darah Rh+.',
    },
    columns: [
      { key: 'mode', label: { en: 'Test', id: 'Uji' } },
      { key: 'detail', label: { en: 'Sample / Pair', id: 'Sampel / Pasangan' } },
      { key: 'clumping', label: { en: 'Anti-A / B / D or Conflict', id: 'Anti-A / B / D atau Konflik' } },
      { key: 'result', label: { en: 'Conclusion', id: 'Kesimpulan' } },
    ],
    graph: false,
    source: () => {
      if (state.mode === 'typing') {
        const res = testAntisera(state.sample);
        const mk = (added, cl) => (!added ? '–' : cl ? T('Clump', 'Gumpal') : T('Smooth', 'Halus'));
        return {
          mode: T('Typing', 'Uji darah'),
          detail: res.sample.isMystery ? state.sample : res.sample.label,
          clumping: `${mk(state.addA, res.clumpA)} / ${mk(state.addB, res.clumpB)} / ${mk(state.addD, res.clumpD)}`,
          result: state.addA && state.addB && state.addD ? (res.sample.isMystery ? T('Read pattern', 'Baca pola') : res.sample.label) : T('Incomplete', 'Belum lengkap'),
        };
      }
      const trRes = checkTransfusion(state.donor, state.recip);
      return {
        mode: T('Transfusion', 'Transfusi'),
        detail: `${trRes.donor.label} → ${trRes.recip.label}`,
        clumping: trRes.conflicts.length ? trRes.conflicts.join(', ') : T('None', 'Tidak ada'),
        result: trRes.safe ? T('Compatible', 'Cocok') : T('Agglutination!', 'Aglutinasi!'),
      };
    },
  });

  ctrlPanel.append(modeSel.el, sampleSel.el, serumRow, donorSel.el, recipSel.el, swapBtn.el, note, lab.el);
  syncVis();

  function drawRbcCell(ctx, cx, cy, r, typeObj) {
    // Biconcave crimson RBC disc
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = '#dc2626';
    ctx.fill();
    ctx.strokeStyle = '#991b1b';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.48, 0, Math.PI * 2);
    ctx.fillStyle = '#ef4444';
    ctx.fill();

    // Surface antigens around rim (shapes differ so color is never the sole cue)
    const drawMarkers = (n, offset, kind) => {
      for (let i = 0; i < n; i++) {
        const a = offset + (i * Math.PI * 2) / n;
        const mx = cx + Math.cos(a) * (r + 5);
        const my = cy + Math.sin(a) * (r + 5);
        ctx.save();
        ctx.translate(mx, my);
        ctx.rotate(a);
        if (kind === 'A') {
          ctx.fillStyle = '#38bdf8';
          ctx.beginPath(); ctx.moveTo(6, 0); ctx.lineTo(-4, -5); ctx.lineTo(-4, 5); ctx.closePath(); ctx.fill();
        } else if (kind === 'B') {
          ctx.fillStyle = '#facc15';
          ctx.fillRect(-4, -4, 8, 8);
        } else {
          ctx.fillStyle = '#34d399';
          ctx.beginPath(); ctx.moveTo(6, 0); ctx.lineTo(0, -5); ctx.lineTo(-6, 0); ctx.lineTo(0, 5); ctx.closePath(); ctx.fill();
        }
        ctx.restore();
      }
    };
    if (typeObj.A) drawMarkers(4, 0, 'A');
    if (typeObj.B) drawMarkers(4, Math.PI / 4, 'B');
    if (typeObj.Rh) drawMarkers(4, Math.PI / 8, 'Rh');
  }

  function drawWell(ctx, cx, cy, r, label, serumColor, added, clumps) {
    // White porcelain well
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Blood drop fill
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, r - 4, 0, Math.PI * 2); ctx.clip();
    if (!added) {
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    } else if (!clumps) {
      // Smooth evenly mixed blood + serum tint
      ctx.fillStyle = '#c81e2b';
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      ctx.fillStyle = serumColor;
      ctx.globalAlpha = 0.16;
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      ctx.globalAlpha = 1;
    } else {
      // Clear pinkish plasma background with distinct dark-red agglutinated clumps!
      ctx.fillStyle = '#fecdd3';
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      ctx.fillStyle = '#7f1d1d';
      const offsets = [
        [-0.45, -0.35, 0.24], [0.22, -0.42, 0.2], [0.46, 0.08, 0.23],
        [-0.12, 0.04, 0.28], [-0.42, 0.36, 0.21], [0.18, 0.44, 0.22],
        [-0.08, -0.45, 0.16], [0.42, -0.30, 0.15],
      ];
      for (const [ox, oy, sr] of offsets) {
        ctx.beginPath();
        ctx.arc(cx + ox * r, cy + oy * r, sr * r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#e4efff';
    ctx.font = '700 12.5px system-ui, sans-serif';
    ctx.fillText(label, cx, cy - r - 10);

    const badge = !added ? T('No serum', 'Tanpa serum') : clumps ? T('Clumped (+)', 'Menggumpal (+)') : T('Smooth (−)', 'Halus (−)');
    ctx.fillStyle = !added ? '#94a3b8' : clumps ? '#ff93a5' : '#65e7b1';
    ctx.font = '700 11.5px system-ui, sans-serif';
    ctx.fillText(badge, cx, cy + r + 18);
  }

  function render() {
    const { ctx, width: w, height: h } = cv;
    const compact = w < 440;
    ctx.save();
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#102238');
    bg.addColorStop(1, '#091423');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    let lines = [];
    let aria = '';

    if (state.mode === 'typing') {
      const res = testAntisera(state.sample);
      const header = res.sample.isMystery
        ? `${T('Antisera test card — Mystery patient', 'Kartu uji serum — Pasien misteri')} ${state.sample.slice(1)}`
        : `${T('Antisera test card — Blood Type', 'Kartu uji serum — Golongan Darah')} ${res.sample.label}`;
      ctx.fillStyle = '#e4efff';
      ctx.font = `700 ${compact ? 13 : 15.5}px system-ui, sans-serif`;
      ctx.textAlign = 'left';
      ctx.fillText(header, 14, 24);

      const wellR = Math.min(44, (w - 86) / 6.6);
      const wy = 98;
      const xs = [w * 0.2, w * 0.5, w * 0.8];
      drawWell(ctx, xs[0], wy, wellR, 'Anti-A', '#38bdf8', state.addA, res.clumpA);
      drawWell(ctx, xs[1], wy, wellR, 'Anti-B', '#facc15', state.addB, res.clumpB);
      drawWell(ctx, xs[2], wy, wellR, 'Anti-D (Rh)', '#34d399', state.addD, res.clumpD);

      // Bottom microscopic RBC antigen card
      const by = wy + wellR + 34;
      const bh = Math.max(82, h - by - 12);
      ctx.fillStyle = '#152c46';
      ctx.beginPath(); ctx.roundRect(14, by, w - 28, bh, 10); ctx.fill();

      if (res.sample.isMystery) {
        ctx.textAlign = 'center';
        ctx.fillStyle = '#ffd479';
        ctx.font = `700 ${compact ? 12.5 : 14}px system-ui, sans-serif`;
        ctx.fillText(T('Mystery blood cell hidden — deduce the type from the three wells!', 'Sel darah misteri disembunyikan — simpulkan golongan dari ketiga sumur!'), w / 2, by + bh * 0.44, w - 44);
        ctx.fillStyle = '#9db7d5';
        ctx.font = `500 ${compact ? 11 : 12}px system-ui, sans-serif`;
        ctx.fillText(T('Clumping in Anti-A → A antigen · Anti-B → B antigen · Anti-D → Rh+', 'Menggumpal di Anti-A → antigen A · Anti-B → antigen B · Anti-D → Rh+'), w / 2, by + bh * 0.72, w - 44);
      } else {
        const rbcR = Math.min(26, bh * 0.30);
        drawRbcCell(ctx, 56, by + bh / 2, rbcR, res.sample);
        ctx.textAlign = 'left';
        ctx.fillStyle = '#e4efff';
        ctx.font = `700 ${compact ? 12 : 13.5}px system-ui, sans-serif`;
        ctx.fillText(`${T('Surface antigens on RBC', 'Antigen di permukaan eritrosit')}: ${res.antigens.length ? res.antigens.join(', ') : T('None (O−)', 'Tidak ada (O−)')}`, 106, by + bh * 0.36, w - 124);
        ctx.fillStyle = '#6ddaff';
        ctx.font = `600 ${compact ? 11.5 : 13}px system-ui, sans-serif`;
        ctx.fillText(`${T('Plasma antibodies', 'Antibodi dalam plasma')}: ${res.antibodies.length ? res.antibodies.join(', ') : T('None (AB)', 'Tidak ada (AB)')}`, 106, by + bh * 0.68, w - 124);
      }

      const st = (added, c) => (!added ? '–' : c ? T('Clump', 'Gumpal') : T('Smooth', 'Halus'));
      lines = [
        [`Anti-A: ${st(state.addA, res.clumpA)}   ·   Anti-B: ${st(state.addB, res.clumpB)}   ·   Anti-D (Rh): ${st(state.addD, res.clumpD)}`, '#ffd479'],
        [res.sample.isMystery ? T('Identify the mystery blood type from the clumping pattern.', 'Tentukan golongan darah misteri dari pola penggumpalan.') : `${T('Blood type', 'Golongan darah')}: ${res.sample.label}`, '#65e7b1'],
      ];
      aria = `${header}. Anti-A ${st(state.addA, res.clumpA)}, Anti-B ${st(state.addB, res.clumpB)}, Anti-D ${st(state.addD, res.clumpD)}.`;
    } else {
      const trRes = checkTransfusion(state.donor, state.recip);
      ctx.fillStyle = '#e4efff';
      ctx.font = `700 ${compact ? 13 : 15.5}px system-ui, sans-serif`;
      ctx.textAlign = 'left';
      ctx.fillText(`${T('Packed RBC Transfusion', 'Transfusi Sel Darah Merah')}: ${trRes.donor.label} → ${trRes.recip.label}`, 14, 24);

      const bannerCol = trRes.safe ? '#34d399' : '#f87171';
      const bannerTxt = trRes.safe
        ? T('✓ COMPATIBLE — No recipient antibody attacks donor RBCs', '✓ COCOK — Tidak ada antibodi penerima yang menyerang eritrosit donor')
        : `${T('✕ INCOMPATIBLE — Agglutination against', '✕ TIDAK COCOK — Aglutinasi terhadap')}: ${trRes.conflicts.join(', ')}`;
      ctx.fillStyle = trRes.safe ? 'rgba(52,211,153,0.18)' : 'rgba(248,113,113,0.22)';
      ctx.strokeStyle = bannerCol;
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.roundRect(14, 36, w - 28, 34, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = bannerCol;
      ctx.textAlign = 'center';
      ctx.font = `700 ${compact ? 11 : 13}px system-ui, sans-serif`;
      ctx.fillText(bannerTxt, w / 2, 57, w - 42);

      // Side-by-side Donor RBC vs Recipient Plasma
      const cardY = 82;
      const cardH = Math.max(138, h - cardY - 40);
      const cardW = (w - 40) / 2;

      // Donor card
      ctx.fillStyle = '#152c46';
      ctx.beginPath(); ctx.roundRect(14, cardY, cardW, cardH, 10); ctx.fill();
      ctx.fillStyle = '#ffd479';
      ctx.font = `700 ${compact ? 12 : 13.5}px system-ui, sans-serif`;
      ctx.fillText(`${T('Donor RBC', 'Eritrosit Donor')} (${trRes.donor.label})`, 14 + cardW / 2, cardY + 20);
      drawRbcCell(ctx, 14 + cardW / 2, cardY + cardH * 0.54, Math.min(34, cardH * 0.24, cardW * 0.22), trRes.donor);

      // Recipient card
      const rx = 14 + cardW + 12;
      ctx.fillStyle = '#152c46';
      ctx.beginPath(); ctx.roundRect(rx, cardY, cardW, cardH, 10); ctx.fill();
      ctx.fillStyle = '#6ddaff';
      ctx.font = `700 ${compact ? 12 : 13.5}px system-ui, sans-serif`;
      ctx.fillText(`${T('Recipient Plasma', 'Plasma Penerima')} (${trRes.recip.label})`, rx + cardW / 2, cardY + 20);

      const abList = [];
      if (!trRes.recip.A) abList.push({ name: 'anti-A', col: '#38bdf8', hits: trRes.donor.A });
      if (!trRes.recip.B) abList.push({ name: 'anti-B', col: '#facc15', hits: trRes.donor.B });
      if (!trRes.recip.Rh) abList.push({ name: T('anti-Rh (if exposed)', 'anti-Rh (sensitisasi)'), col: '#34d399', hits: trRes.donor.Rh });

      if (abList.length === 0) {
        ctx.fillStyle = '#65e7b1';
        ctx.font = `600 ${compact ? 11.5 : 13}px system-ui, sans-serif`;
        ctx.fillText(T('No anti-A, anti-B, or anti-Rh!', 'Tanpa anti-A, anti-B, maupun anti-Rh!'), rx + cardW / 2, cardY + cardH * 0.56, cardW - 16);
      } else {
        abList.forEach((ab, i) => {
          const ay = cardY + 48 + i * 32;
          ctx.fillStyle = ab.hits ? 'rgba(248,113,113,0.28)' : 'rgba(148,163,184,0.14)';
          ctx.beginPath(); ctx.roundRect(rx + 10, ay - 12, cardW - 20, 24, 6); ctx.fill();
          ctx.fillStyle = ab.hits ? '#ff93a5' : ab.col;
          ctx.font = `700 ${compact ? 11 : 12}px system-ui, sans-serif`;
          ctx.fillText(`${ab.hits ? '⚠ ' : 'Y '}${ab.name}`, rx + cardW / 2, ay + 4, cardW - 24);
        });
      }

      // Antigen legend at bottom
      ctx.textAlign = 'center';
      ctx.font = '600 11px system-ui, sans-serif';
      ctx.fillStyle = '#9db7d5';
      ctx.fillText(T('▲ Antigen A (blue)   ■ Antigen B (yellow)   ◆ Antigen Rh (green)', '▲ Antigen A (biru)   ■ Antigen B (kuning)   ◆ Antigen Rh (hijau)'), w / 2, h - 14, w - 20);

      lines = [
        [bannerTxt, bannerCol],
        [`${T('Donor antigens', 'Antigen donor')}: ${[trRes.donor.A && 'A', trRes.donor.B && 'B', trRes.donor.Rh && 'Rh'].filter(Boolean).join(', ') || T('None', 'Tidak ada')}`, '#e4efff'],
      ];
      aria = `${trRes.donor.label} to ${trRes.recip.label}: ${bannerTxt}`;
    }
    ctx.restore();

    cv.readout(0, 0, 1500, lines.length * 24 + 4);
    ctx.textAlign = 'left';
    ctx.font = '600 14px system-ui, sans-serif';
    lines.forEach(([txt, col], idx) => { ctx.fillStyle = col; ctx.fillText(txt, 4, 16 + idx * 24); });
    cv.canvas.setAttribute('aria-label', aria);

    dirty = false;
    lastResize = cv.resizes;
  }

  const clock = loop(() => {
    if (dirty || cv.resizes !== lastResize) render();
  });
  render();
  clock.start();
  return () => { clock.stop(); cv.destroy(); };
}
