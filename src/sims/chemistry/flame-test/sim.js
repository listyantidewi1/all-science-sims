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

  const cv = createCanvas(stage, { aspect: (w) => w / Math.min(570, Math.max(450, w * .68)) });
  cv.canvas.setAttribute('role', 'img');

  const state = { sample: 'Cu', dipped: true, cobaltGlass: false };
  let phase = 0;

  const sampleSel = select({
    label: { en: 'Salt sample on wire loop', id: 'Sampel garam pada kawat nikrom' },
    key: 'sample',
    value: state.sample,
    options: Object.entries(SAMPLES).map(([k, v]) => ({ value: k, label: v.name })),
    onChange: (k) => { state.sample = k; state.dipped = true; draw(); },
  });

  const cobaltTgl = toggle({
    label: { en: 'View through Cobalt-blue glass (blocks 589 nm Na⁺)', id: 'Lihat lewat kaca biru kobalt (menyaring kuning Na⁺ 589 nm)' },
    key: 'cobalt',
    value: state.cobaltGlass,
    onChange: (v) => { state.cobaltGlass = v; draw(); },
  });

  const dipBtn = button({
    label: { en: 'Hold wire in / out of flame', id: 'Masukkan / Keluarkan kawat' },
    primary: true,
    onClick: () => { state.dipped = !state.dipped; draw(); },
  });

  const mixBtn = button({
    label: { en: 'Test Na⁺ + K⁺ trick', id: 'Uji trik Na⁺ + K⁺' },
    onClick: () => {
      state.sample = 'NaK';
      sampleSel.value = 'NaK';
      state.dipped = true;
      draw();
    },
  });

  const rinseBtn = button({
    label: { en: 'Rinse wire in HCl', id: 'Bilas kawat di HCl' },
    onClick: () => {
      state.sample = 'blank';
      sampleSel.value = 'blank';
      state.dipped = true;
      draw();
    },
  });

  const note = document.createElement('p');
  note.style.cssText = 'font-size:0.88rem;line-height:1.45;color:var(--color-muted);margin:0';
  note.textContent = T(
    'The scale shows selected wavelengths in nanometres (nm). Taller lines mean stronger light in this model. The colours and intensities are approximate.',
    'Skala menunjukkan beberapa panjang gelombang dalam nanometer (nm). Garis yang lebih tinggi berarti cahaya lebih kuat dalam model ini. Warna dan intensitasnya berupa perkiraan.',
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

  let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const motion = () => playing
    ? { en: 'Pause flame', id: 'Jeda nyala' }
    : { en: 'Animate flame', id: 'Gerakkan nyala' };
  const pause = button({ label: motion(), onClick() {
    playing = !playing;
    pause.label = motion();
    if (playing) clock.start(); else clock.stop();
  } });
  ctrlPanel.append(sampleSel.el, cobaltTgl.el, row(dipBtn, mixBtn, rinseBtn, pause), note, lab.el);

  function spectrum(ctx, w, h, peaks) {
    const left = 22, right = w - left, bottom = h - 34;
    const xFor = nm => left + (nm - 400) / 300 * (right - left);
    ctx.fillStyle = '#030817';
    ctx.fillRect(0, bottom-82, w, 116);
    ctx.textAlign = 'center';
    ctx.font = '600 12px ' + FONT;
    const scale = ctx.createLinearGradient(left,0,right,0);
    for (let nm=400; nm<=700; nm+=10) {
      scale.addColorStop((nm-400)/300,wavelengthToHex(nm));
      const x = xFor(nm);
      ctx.fillStyle = '#afc7e2';
      ctx.fillRect(x,bottom+4,1,nm%50?3:7);
      if (nm%50===0) ctx.fillText(String(nm),x,bottom+23);
    }
    ctx.fillStyle = scale;
    ctx.fillRect(left,bottom,right-left,4);
    // Reserve space at both edges. Spread only the numbers, never the wavelengths.
    let last = left - 32;
    peaks.forEach(({nm,intensity},i) => {
      const x = xFor(nm), y = bottom - 40*intensity;
      const nx = Math.min(right-32*(peaks.length-1-i), Math.max(last+32,x));
      last = nx;
      ctx.fillStyle = wavelengthToHex(nm);
      ctx.fillRect(x-1.5,y,3,bottom-y);
      ctx.strokeStyle = '#86a0b7'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x,y-3); ctx.lineTo(x,bottom-44); ctx.lineTo(nx,bottom-55); ctx.stroke();
      ctx.fillStyle = '#f6fbff';
      ctx.fillText(String(nm),nx,bottom-66);
    });
  }

  function draw() {
    const { ctx, width:w, height:h } = cv;
    if (w<10 || h<10) return;
    const m = evaluateFlame(state.sample,state);
    const color = T(m.colorLabel.en, m.colorLabel.id), sample = T(m.sample.name.en, m.sample.name.id);
    const cx = w*.41, bench = h-127, nozzle = bench-77;
    const height = nozzle-72, size = Math.min(48,w*.102);
    const bg = ctx.createLinearGradient(0,0,0,bench);
    bg.addColorStop(0,m.cobaltGlass?'#101e52':'#0d192e');
    bg.addColorStop(1,m.cobaltGlass?'#091637':'#040a15');
    ctx.fillStyle=bg; ctx.fillRect(0,0,w,h);
    ctx.textAlign='left'; ctx.textBaseline='middle'; ctx.font='700 16px '+FONT;
    ctx.fillStyle='#f0f8ff'; ctx.fillText(color,15,21,w-30);
    ctx.font='600 13px '+FONT; ctx.fillStyle='#c1d6eb'; ctx.fillText(sample,15,44,w-30);
    const glow=ctx.createRadialGradient(cx,nozzle-height*.37,0,cx,nozzle-height*.37,height*.78);
    glow.addColorStop(0,m.displayHex+'72'); glow.addColorStop(1,m.displayHex+'00');
    ctx.fillStyle=glow; ctx.fillRect(0,54,w,bench-54);
    ctx.fillStyle='#1b2b42'; ctx.fillRect(0,bench,w,11);
    const steel = ctx.createLinearGradient(cx-15,0,cx+15,0);
    ['#263c51','#c1dae6','#78889e','#233951','#7d99ae'].forEach((c,i)=>steel.addColorStop(i/4,c));
    function block(x,y,width,height,fill,radius) {
      ctx.beginPath(); ctx.roundRect(x,y,width,height,radius); ctx.fillStyle=fill; ctx.fill();
    }
    block(cx-46,bench-7,92,11,'#43566a',5);
    block(cx-34,bench-11,68,5,'#8597a6',2);
    block(cx-12,nozzle,24,66,steel,2);
    block(cx-15,bench-40,30,29,steel,3);
    block(cx-6,bench-35,12,19,'#081421',6);
    block(cx-14,nozzle-1,28,4,'#b7cdda',2);
    // Nested curved contours follow the same tip drift, with independent edge flicker.
    function flame(width,length,drift,base,hot,tip) {
      const y = nozzle-length, flicker = Math.sin(phase*5+width)*.16;
      const g = ctx.createLinearGradient(0,nozzle,0,y);
      g.addColorStop(0,base); g.addColorStop(.45,hot); g.addColorStop(1,tip);
      ctx.beginPath(); ctx.moveTo(cx-11,nozzle);
      ctx.bezierCurveTo(cx-width*1.6,nozzle-length*.45,cx-width*flicker,y+length*.31,cx+drift,y);
      ctx.bezierCurveTo(cx+drift+width*(.6+flicker),y+length*.32,cx+width*1.2,nozzle-length*.37,cx+11,nozzle);
      ctx.closePath(); ctx.fillStyle=g; ctx.fill();
    }
    const drift=size*(.24*Math.sin(phase*3)+.13*Math.sin(phase*7.2));
    flame(size,height*(.97+.04*Math.cos(phase*4)),drift,'#3965e4',m.displayHex+'c0',m.displayHex+'32');
    flame(size*.68,height*(.72+.04*Math.sin(phase*6)),drift*.6,'#3176ed',m.coreHex+'ee',m.displayHex+'00');
    flame(13,65,1,'#324fe4','#53ccff','#aceaff');
    flame(7,48,0,'#122891','#295bc1','#2274d4');
    const px=state.dipped?cx+5:w*.72, py=nozzle-height*.41;
    ctx.lineCap='round';
    for (const [u,v,t,c] of [[px+7,py+3,2.5,'#c4d6e4'],[(px+w*.94)/2,py+24,10,'#ab5b29'],[(px+w*.94)/2,py+22,3,'#ffc278']]) {
      ctx.beginPath(); ctx.moveTo(u,v); ctx.lineTo(w*.94,py+45); ctx.lineWidth=t; ctx.strokeStyle=c; ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(px,py,8,0,Math.PI*2);
    ctx.lineWidth=3; ctx.strokeStyle=m.active?'#fff5c4':'#bdcfe4'; ctx.stroke();
    ctx.textAlign='right'; ctx.fillStyle='#d2e2fa'; ctx.font='600 13px '+FONT;
    ctx.fillText(T('Wavelength (nm)','Panjang gelombang (nm)'),w-13,bench-24,w*.53);
    const visible = m.visibleLines.filter(l => !l.blocked).sort((a,b)=>a.nm-b.nm);
    spectrum(ctx,w,h,visible);
    const peaks = visible.map(l=>l.nm+' nm');
    const description=[T('Flame Test','Uji Nyala Api'),sample,color,...peaks].join(', ');
    if(cv.canvas.getAttribute('aria-label')!==description) cv.canvas.setAttribute('aria-label',description);
  }

  const clock = loop(dt => { phase+=dt; draw(); });
  const observer = new ResizeObserver(draw);
  observer.observe(stage);
  draw();
  if(playing) clock.start();
  return () => { observer.disconnect(); clock.stop(); cv.destroy(); };
}
