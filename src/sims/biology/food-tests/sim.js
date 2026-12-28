import { glass, linear, oval } from '../apparatus.js';
import { createCanvas } from '../../../lib/canvas.js';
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

  const cv = createCanvas(stage, { aspect: (w) => w / (w < 680 ? 500 : 410) });
  cv.canvas.setAttribute('role', 'img');

  const state = { food: 'rice', added: true, heated: true };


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
      draw();
    },
  });

  const addBtn = button({
    label: { en: 'Start four tests', id: 'Mulai empat uji' },
    primary: true,
    onClick: () => { state.added = true; draw(); },
  });

  const heatTgl = toggle({
    label: { en: 'Heat water bath (required for Benedict)', id: 'Panaskan penangas air (wajib untuk Benedict)' },
    key: 'heat',
    value: state.heated,
    onChange: (v) => { state.heated = v; draw(); },
  });

  const resetBtn = button({
    label: { en: 'Fresh tubes', id: 'Tabung bersih' },
    onClick: () => {
      state.added = false;
      state.heated = false;
      heatTgl.value = false;
      draw();
    },
  });

  const note = document.createElement('p');
  note.style.cssText = 'font-size:0.88rem;line-height:1.45;color:var(--color-muted);margin:0';
  note.textContent = T(
    'These simplified results show what each test detects in the sample. A negative result can mean too little to detect. Benedict’s tests reducing sugars (glucose, fructose, lactose), not sucrose (table sugar). Always include Distilled water as a negative control!',
    'Hasil sederhana ini menunjukkan apa yang terdeteksi dalam sampel. Kadarnya bisa terlalu rendah untuk terdeteksi. Uji Benedict mendeteksi gula pereduksi (glukosa, fruktosa, laktosa), bukan sukrosa (gula pasir). Selalu bandingkan dengan Air murni sebagai kontrol negatif!',
  );

  const lab = labPanel({
    title: { en: 'Food Nutrient Detection Lab', id: 'Lab Uji Kandungan Gizi Makanan' },
    filename: 'food-nutrient-tests.csv',
    predict: {
      en: 'If you add Benedict’s reagent to Orange juice WITHOUT turning on the hot water bath, what color will the test tube stay?',
      id: 'Jika kamu meneteskan reagen Benedict ke Jus jeruk TANPA menyalakan pemanas air, warna apa yang akan terlihat di tabung reaksi?',
    },
    procedure: [
      { en: 'Test Distilled water (control): click Start four tests and turn on Heat water bath. Press Record to establish baseline negative colours.', id: 'Uji Air murni (kontrol): tekan Mulai empat uji dan nyalakan pemanas. Tekan Catat untuk warna kontrol negatif.' },
      { en: 'Compare cooked rice, egg white, orange juice and peanut oil. For each sample, select Start four tests, switch on the water bath and press Record.', id: 'Bandingkan nasi putih, putih telur, jus jeruk, dan minyak kacang. Untuk tiap sampel, pilih Mulai empat uji, aktifkan penangas air, lalu tekan Catat.' },
      { en: 'Test Mystery Snack A and Mystery Snack B to identify which nutrients each snack contains!', id: 'Uji Makanan Misteri A dan B untuk menentukan zat gizi yang dikandung masing-masing!' },
    ],
    conclude: {
      en: 'List the exact positive indicator for starch, reducing sugar, protein, and fat, and state what nutrients Mystery A and Mystery B contain.',
      id: 'Tuliskan tanda positif untuk amilum, gula pereduksi, protein, dan lemak, lalu simpulkan kandungan gizi Misteri A dan Misteri B.',
    },
    columns: [
      { key: 'food', label: { en: 'Sample', id: 'Sampel' } },
      { key: 'lugol', label: { en: 'Lugol (Starch)', id: 'Lugol (Amilum)' } },
      { key: 'benedict', label: { en: 'Benedict (Reducing sugar)', id: 'Benedict (Gula pereduksi)' } },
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
    const { ctx:c, width:w, height:h } = cv;
    const m = runFoodTests(state.food, state);
    const cols = w < 680 ? 2 : 4;
    const pitch = (w-10)/cols, height = (h-66)/(4/cols);
    const sample = T(m.food.name.en,m.food.name.id);
    const action = !m.added ? T('Ready for testing','Siap diuji')
      : !m.heated ? T('Benedict needs heat','Benedict perlu panas')
      : T('Four results','Empat hasil');
    const text = (str,x,y,size,color) => {
      c.font = '650 '+size+'px '+FONT;
      c.fillStyle = color; c.fillText(str,x,y);
    };
    const box = (x,y,W,H,r,color,stroke) => {
      c.beginPath(); c.roundRect(x,y,W,H,r); c.fillStyle=color; c.fill();
      if(stroke) { c.lineWidth=1.5; c.strokeStyle=stroke; c.stroke(); }
    };
    c.save();
    c.fillStyle='#09182a'; c.fillRect(0,0,w,h);
    c.textAlign='center'; c.textBaseline='middle';
    text(sample,w/2,19,16,'#f4f8ff');
    text(action,w/2,42,13,m.heated&&m.added?'#82edbd':'#ffce75');
    const alt = [sample,action];
    m.tests.forEach((t,i) => {
      const x = 5+pitch*(i%cols+.5), y=58+height*Math.floor(i/cols);
      const color = t.positive?'#75f1b5':t.needsHeat?'#ffd479':'#d3e2f4';
      const title=T(t.name.en,t.name.id), target=T(t.target.en,t.target.id), result=T(t.result.en,t.result.id);
      alt.push(title+' · '+target+' · '+result);
      box(x-pitch/2+5,y,pitch-10,height-10,15,'#132a42',t.positive||t.needsHeat?color:'#334b65');
      text(title,x,y+20,14,'#fff');
      text(target,x,y+40,13,'#aecae1');
      const top=y+57, bottom=y+height-60, mid=(top+bottom)/2;
      const r=Math.min(29,(bottom-top)*.154);
      if (i===3) {
        const a=Math.min(pitch*.28,(bottom-top)*.41);
        box(x-a-4,mid-a-4,2*a+8,2*a+8,7,'#facd7855');
        box(x-a,mid-a,2*a,2*a,3,'#e6dbc5','#fff4da');
        for(let j=1;j<10;j++) box(x-a+4,mid-a+j*a/5,a*2-8,1,0,'#ab916324');
        if (t.positive) {
          const g=c.createRadialGradient(x,mid,0,x,mid,a*.62);
          g.addColorStop(0,'#fffef2'); g.addColorStop(.8,'#fff2b8'); g.addColorStop(1,'#dbc595');
          oval(c,x,mid,a*.58,a*.54,g,'#d1ba88');
        }
      } else {
        const bath=i===1, foot=bottom-(bath?14:0), surface=top+(foot-top)*.32;
        if(bath) box(x-r*2.45,surface,r*4.9,bottom-surface,8,'#205c83','#91cbf7');
        const tube=new Path2D();
        tube.roundRect(x-r,top,r*2,foot-top,[2,2,r,r]);
        c.save(); c.clip(tube);
        c.fillStyle=t.color; c.fillRect(x-r,surface,r*2,foot-surface);
        oval(c,x,surface,r,4,t.color,'#fff8');
        if (bath && t.positive) {
          c.fillStyle='#a13016'; c.fillRect(x-r,foot-r*.8,2*r,r);
          for(let k=0;k<52;k++) oval(c,x+r*.9*Math.sin(31*k),foot-r*(.6+1.5*(k%17)/17),1.6,1.6,'#a53717');
        }
        c.restore();
        glass(c,tube,x,r);
        oval(c,x,top,r+3,4,'#173550','#d9f5ff');
        box(x-r+5,top+9,2,foot-top-r-12,1,'#fffa');
        if(bath) {
          box(x-r*2.45,surface,r*4.9,bottom-surface,8,'#68cfee24','#acdff6');
          box(x-r*2.5,bottom-4,r*5,9,4,'#495d75');
          box(x-r*1.8,bottom-2,r*3.6,4,2,m.heated?'#ff9568':'#213c50');
          text(m.heated?T('Heated','Panas'):T('Off','Mati'),x,bottom+15,11,m.heated?'#ffbd97':'#cbd5e1');
        }
      }
      const size = pitch>195?13:12;
      c.font='650 '+size+'px '+FONT;
      const split=result.lastIndexOf(' ',Math.ceil(result.length*.66));
      if (c.measureText(result).width>pitch-18 && split>0) {
        text(result.slice(0,split),x,y+height-34,size,color);
        text(result.slice(split+1),x,y+height-20,size,color);
      } else text(result,x,y+height-25,size,color);
    });
    c.restore();
    cv.canvas.setAttribute('aria-label',alt.join('. '));
  }

  const observer = new ResizeObserver(draw);
  observer.observe(stage);
  draw();
  return () => { observer.disconnect(); cv.destroy(); };
}
