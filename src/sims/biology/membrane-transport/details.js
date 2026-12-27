// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Tell simple diffusion, transport through a carrier and active transport apart by three signs: a limit of speed, the direction, and the need for ATP.',
      'Explain why oxygen crosses the fat layer directly while glucose and ions need proteins.',
      'Determine from measurements that the pump moves 3 sodium and 2 potassium ions for each ATP, and explain what happens without ATP.',
    ],
    id: [
      'Membedakan difusi sederhana, transpor lewat pembawa, dan transpor aktif dari tiga tanda: batas kecepatan, arah, dan kebutuhan ATP.',
      'Menjelaskan mengapa oksigen langsung menembus lapisan lemak sedangkan glukosa dan ion membutuhkan protein.',
      'Menentukan dari pengukuran bahwa pompa memindahkan 3 ion natrium dan 2 ion kalium untuk setiap ATP, serta menjelaskan apa yang terjadi tanpa ATP.',
    ],
  },
  tryThis: {
    en: [
      'Glucose, 20 mmol/L: compare the speed going in at 0% and at 100%. Which of the two speeds has changed, and why?',
      'Substance X, 1 mmol/L outside: how many times as much is inside after one minute?',
      'Sodium and potassium, poisoned at minute 10: at which minute has the sodium inside passed 40 mmol/L?',
    ],
    id: [
      'Glukosa, 20 mmol/L: bandingkan kecepatan masuk pada 0% dan 100%. Kecepatan mana yang berubah, dan mengapa?',
      'Zat X, 1 mmol/L di luar: berapa kali lipat jumlahnya di dalam setelah satu menit?',
      'Natrium dan kalium, diracuni pada menit 10: pada menit berapa natrium di dalam melewati 40 mmol/L?',
    ],
  },

  learn: {
    background: {
      en: [
        'The cell membrane is a phospholipid bilayer about 7–8 nm thick: hydrophilic phosphate heads face the water on both sides and hydrophobic fatty-acid tails fill the middle. Small, non-polar molecules such as O₂, CO₂ and steroid hormones dissolve in the tails and cross by simple diffusion, driven only by random thermal motion. Net movement is always from high to low concentration, and at equilibrium particles still cross in both directions at equal rates. Fick’s law says the net rate is proportional to the concentration difference and the membrane area, and inversely proportional to the thickness, so cells that exchange a lot of gas, like alveolar cells, are very thin and very spread out.',
        'Polar molecules and ions cannot dissolve in the oily core. Glucose (180 g/mol, many –OH groups) crosses through carrier proteins such as GLUT1 that bind one molecule, change shape and release it on the other side: this is facilitated diffusion, still passive and still down the gradient, but it saturates because a carrier can only flip a few hundred times per second. Ions such as Na⁺ and K⁺ are charged and surrounded by water molecules, so they pass only through channel proteins with a selective pore. The glucose carrier of our red blood cells works at half of its top speed with only 1.5 mmol/L of glucose. Blood holds about 5, so the carrier is always nearly busy.',
        'Active transport moves a substance against its gradient using energy from ATP. The Na⁺/K⁺-ATPase, present in almost every animal cell, binds 3 Na⁺ from inside, is phosphorylated by one ATP, flips and releases them outside, then binds 2 K⁺ from outside and returns them inside. Typical concentrations are Na⁺ 145 mmol/L outside versus 12 inside, and K⁺ 4 outside versus 140 inside; the pump maintains these gradients and uses between a fifth and almost half of the ATP of a resting body, and in nerve cells about two thirds. Without ATP the differences slowly disappear, because both ions leak through their channels, as in a cell poisoned with cyanide. The speeds in the sim are examples: in some real cells this takes minutes, in red blood cells many hours. The sim also leaves out the electric voltage of the membrane and the swelling of the cell.',
        'Very large cargo never crosses the bilayer molecule by molecule. In endocytosis the membrane folds inward around food particles, fluid or receptor-bound hormones and pinches off as a vesicle; in exocytosis a vesicle fuses with the membrane and releases its contents, which is how neurotransmitters, insulin and digestive enzymes are secreted. Both are active processes that use ATP for the cytoskeleton.',
      ],
      id: [
        'Membran sel adalah lapisan ganda fosfolipid setebal sekitar 7–8 nm: kepala fosfat hidrofilik menghadap air di kedua sisi dan ekor asam lemak hidrofobik mengisi bagian tengah. Molekul kecil nonpolar seperti O₂, CO₂, dan hormon steroid larut dalam ekor dan menyeberang melalui difusi sederhana, hanya didorong gerak termal acak. Pergerakan neto selalu dari konsentrasi tinggi ke rendah, dan pada kesetimbangan partikel tetap menyeberang ke dua arah dengan laju sama. Hukum Fick menyatakan laju neto sebanding dengan selisih konsentrasi dan luas membran, serta berbanding terbalik dengan ketebalan, sehingga sel yang banyak bertukar gas, seperti sel alveolus, sangat tipis dan sangat melebar.',
        'Molekul polar dan ion tidak dapat larut dalam inti berminyak. Glukosa (180 g/mol, banyak gugus –OH) menyeberang lewat protein pembawa seperti GLUT1 yang mengikat satu molekul, berubah bentuk, dan melepaskannya di sisi lain: inilah difusi terfasilitasi, tetap pasif dan tetap menuruni gradien, tetapi mengalami kejenuhan karena satu pembawa hanya dapat membalik beberapa ratus kali per detik. Ion seperti Na⁺ dan K⁺ bermuatan dan dikelilingi molekul air, sehingga hanya lewat protein kanal dengan pori selektif. Pembawa glukosa pada sel darah merah kita sudah bekerja dengan separuh kecepatan tertingginya pada 1,5 mmol/L glukosa. Darah mengandung sekitar 5, sehingga pembawa itu selalu hampir sibuk.',
        'Transpor aktif memindahkan zat melawan gradiennya menggunakan energi dari ATP. Na⁺/K⁺-ATPase, yang ada di hampir setiap sel hewan, mengikat 3 Na⁺ dari dalam, difosforilasi oleh satu ATP, membalik dan melepaskannya di luar, lalu mengikat 2 K⁺ dari luar dan mengembalikannya ke dalam. Konsentrasi tipikal adalah Na⁺ 145 mmol/L di luar versus 12 di dalam, dan K⁺ 4 di luar versus 140 di dalam; pompa mempertahankan gradien ini dan memakai antara seperlima dan hampir separuh ATP tubuh yang beristirahat, dan pada sel saraf sekitar dua pertiga. Tanpa ATP perbedaannya perlahan hilang karena kedua ion merembes lewat kanalnya, seperti pada sel yang diracuni sianida. Kecepatan dalam simulasi hanyalah contoh: pada sebagian sel sungguhan ini berlangsung beberapa menit, pada sel darah merah berjam-jam. Simulasi juga tidak menyertakan tegangan listrik membran dan pembengkakan sel.',
        'Muatan yang sangat besar tidak pernah menembus lapisan ganda molekul demi molekul. Pada endositosis membran melipat ke dalam mengelilingi partikel makanan, cairan, atau hormon yang terikat reseptor dan melepaskan diri sebagai vesikel; pada eksositosis vesikel berfusi dengan membran dan melepaskan isinya, itulah cara neurotransmiter, insulin, dan enzim pencernaan disekresikan. Keduanya proses aktif yang memakai ATP untuk sitoskeleton.',
      ],
    },
    figure: {
      caption: {
        en: 'Four routes across the membrane. Simple diffusion: O₂ slips between the lipid tails down its gradient. Facilitated diffusion: glucose through a carrier (GLUT) and K⁺ through a channel, still down the gradient and without ATP. Active transport: the Na⁺/K⁺ pump uses one ATP to move 3 Na⁺ out and 2 K⁺ in against their gradients (Na⁺ 145 mM outside vs 12 inside; K⁺ 4 vs 140).',
        id: 'Empat jalur melintasi membran. Difusi sederhana: O₂ menyelinap di antara ekor lipid menuruni gradien. Difusi terfasilitasi: glukosa melalui pembawa (GLUT) dan K⁺ melalui kanal, tetap menuruni gradien dan tanpa ATP. Transpor aktif: pompa Na⁺/K⁺ memakai satu ATP untuk memindahkan 3 Na⁺ keluar dan 2 K⁺ masuk melawan gradiennya (Na⁺ 145 mM di luar vs 12 di dalam; K⁺ 4 vs 140).',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        let lipids = '';
        for (let x = 12; x < 350; x += 14) {
          if ((x > 80 && x < 120) || (x > 160 && x < 200) || (x > 240 && x < 300)) continue;
          lipids += `<circle cx="${x}" cy="104" r="5" class="hd"/><line x1="${x - 2}" y1="109" x2="${x - 2}" y2="120" class="tl"/><line x1="${x + 2}" y1="109" x2="${x + 2}" y2="120" class="tl"/>`;
          lipids += `<circle cx="${x}" cy="138" r="5" class="hd"/><line x1="${x - 2}" y1="133" x2="${x - 2}" y2="122" class="tl"/><line x1="${x + 2}" y1="133" x2="${x + 2}" y2="122" class="tl"/>`;
        }
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Simple diffusion, facilitated diffusion and the sodium-potassium pump', 'Difusi sederhana, difusi terfasilitasi, dan pompa natrium-kalium')}">
  <style>text{font:9px system-ui,sans-serif;fill:currentColor}.h{font:bold 10px system-ui,sans-serif;fill:currentColor}.hd{fill:#38bdf8}.tl{stroke:#fbbf24;stroke-width:1.4}.pr{fill:rgba(139,92,246,0.35);stroke:#8b5cf6;stroke-width:1.2}.a{fill:none;stroke-width:1.8}</style>
  <defs><marker id="mt-m" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="currentColor"/></marker></defs>
  <text x="6" y="14" class="h">${L('OUTSIDE (extracellular)', 'LUAR (ekstraseluler)')}</text>
  <text x="6" y="234" class="h">${L('INSIDE (cytoplasm)', 'DALAM (sitoplasma)')}</text>
  ${lipids}
  <rect x="84" y="96" width="32" height="50" rx="8" class="pr"/><ellipse cx="100" cy="121" rx="6" ry="12" fill="#0b1220" opacity="0.6"/>
  <rect x="164" y="96" width="32" height="50" rx="8" class="pr"/><rect x="176" y="100" width="8" height="42" fill="#0b1220" opacity="0.6"/>
  <rect x="244" y="92" width="52" height="58" rx="10" fill="rgba(244,114,182,0.3)" stroke="#f472b6" stroke-width="1.4"/>
  <text x="270" y="124" text-anchor="middle" class="h">Na⁺/K⁺</text><text x="270" y="134" text-anchor="middle">ATPase</text>
  <circle cx="40" cy="40" r="4" fill="#cbd5e1"/><circle cx="52" cy="60" r="4" fill="#cbd5e1"/><circle cx="30" cy="70" r="4" fill="#cbd5e1"/><circle cx="46" cy="190" r="4" fill="#cbd5e1"/>
  <path d="M40 78 L40 170" class="a" stroke="#cbd5e1" marker-end="url(#mt-m)"/>
  <text x="40" y="30" text-anchor="middle">O₂</text>
  <text x="40" y="210" text-anchor="middle">${L('simple', 'difusi')}</text><text x="40" y="220" text-anchor="middle">${L('diffusion', 'sederhana')}</text>
  <polygon points="100,38 106,41 106,48 100,51 94,48 94,41" fill="#f59e0b"/><polygon points="84,62 90,65 90,72 84,75 78,72 78,65" fill="#f59e0b"/><polygon points="116,66 122,69 122,76 116,79 110,76 110,69" fill="#f59e0b"/>
  <path d="M100 80 L100 170" class="a" stroke="#f59e0b" marker-end="url(#mt-m)"/>
  <text x="100" y="30" text-anchor="middle">${L('glucose', 'glukosa')}</text>
  <text x="100" y="210" text-anchor="middle">${L('carrier', 'pembawa')}</text><text x="100" y="220" text-anchor="middle">${L('(facilitated)', '(terfasilitasi)')}</text>
  <circle cx="180" cy="180" r="4" fill="#a78bfa"/><circle cx="168" cy="196" r="4" fill="#a78bfa"/><circle cx="194" cy="192" r="4" fill="#a78bfa"/><circle cx="180" cy="60" r="4" fill="#a78bfa"/>
  <path d="M180 160 L180 76" class="a" stroke="#a78bfa" marker-end="url(#mt-m)"/>
  <text x="180" y="30" text-anchor="middle">K⁺ 4 mM</text><text x="180" y="212" text-anchor="middle">K⁺ 140 mM</text>
  <text x="180" y="222" text-anchor="middle">${L('channel (leak)', 'kanal (bocor)')}</text>
  <path d="M258 168 L258 158 L258 86" class="a" stroke="#facc15" marker-end="url(#mt-m)"/>
  <text x="258" y="182" text-anchor="middle" fill="#facc15">3 Na⁺</text>
  <path d="M282 72 L282 158" class="a" stroke="#a78bfa" marker-end="url(#mt-m)"/>
  <text x="282" y="64" text-anchor="middle" fill="#a78bfa">2 K⁺</text>
  <text x="258" y="40" text-anchor="middle" fill="#facc15">Na⁺ 145 mM</text><text x="258" y="196" text-anchor="middle" fill="#facc15">Na⁺ 12 mM</text>
  <text x="318" y="176" fill="#f472b6">ATP →</text><text x="318" y="186" fill="#f472b6">ADP + Pᵢ</text>
  <text x="270" y="212" text-anchor="middle" class="h">${L('active transport', 'transpor aktif')}</text>
  <text x="270" y="222" text-anchor="middle">${L('against gradient', 'melawan gradien')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Passive transport (simple and facilitated diffusion, osmosis) needs no ATP and always moves substances down their concentration gradient; active transport uses ATP to move them up the gradient.',
        'Small non-polar molecules (O₂, CO₂) cross the lipid bilayer directly; polar molecules (glucose) need carrier proteins and ions (Na⁺, K⁺) need channel proteins because the hydrophobic core excludes them.',
        'Equilibrium is dynamic: at equal concentrations particles still cross in both directions, but the net flow is zero.',
        'Carrier-mediated transport saturates: once every carrier is occupied, adding more substrate no longer raises the rate.',
        'The Na⁺/K⁺ pump moves 3 Na⁺ out and 2 K⁺ in per ATP, maintaining about 145/12 mmol/L Na⁺ and 4/140 mmol/L K⁺ across the membrane and using a large part of the cell’s ATP.',
        'Bulk transport (endocytosis, exocytosis) moves large particles and volumes by reshaping the membrane into vesicles; it is active and ATP-dependent.',
      ],
      id: [
        'Transpor pasif (difusi sederhana dan terfasilitasi, osmosis) tidak memerlukan ATP dan selalu memindahkan zat menuruni gradien konsentrasinya; transpor aktif memakai ATP untuk memindahkannya menaiki gradien.',
        'Molekul kecil nonpolar (O₂, CO₂) menembus lapisan ganda lipid langsung; molekul polar (glukosa) perlu protein pembawa dan ion (Na⁺, K⁺) perlu protein kanal karena inti hidrofobik menolaknya.',
        'Kesetimbangan bersifat dinamis: pada konsentrasi sama partikel tetap menyeberang ke dua arah, tetapi aliran netonya nol.',
        'Transpor berpembawa mengalami kejenuhan: setelah semua pembawa terisi, menambah substrat tidak lagi menaikkan laju.',
        'Pompa Na⁺/K⁺ memindahkan 3 Na⁺ keluar dan 2 K⁺ masuk per ATP, mempertahankan sekitar 145/12 mmol/L Na⁺ dan 4/140 mmol/L K⁺ melintasi membran dan memakai banyak ATP sel.',
        'Transpor massal (endositosis, eksositosis) memindahkan partikel besar dan volume dengan membentuk ulang membran menjadi vesikel; prosesnya aktif dan bergantung ATP.',
      ],
    },
    vocabulary: {
      en: [
        ['Phospholipid bilayer', 'Two layers of phospholipids, heads outward and tails inward, forming a 7–8 nm barrier that is selectively permeable.'],
        ['Simple diffusion', 'Net movement of small non-polar molecules through the bilayer from high to low concentration, with no proteins or ATP.'],
        ['Facilitated diffusion', 'Passive movement down a gradient through a channel or carrier protein, used by ions and polar molecules such as glucose.'],
        ['Channel protein', 'A membrane protein with a water-filled, selective pore through which specific ions pass; may be gated open or closed.'],
        ['Carrier protein', 'A membrane protein that binds a specific molecule, changes shape and releases it on the other side; it saturates at high concentration.'],
        ['Active transport', 'Movement of a substance against its concentration gradient using energy, usually from ATP hydrolysis.'],
        ['Na⁺/K⁺ pump (Na⁺/K⁺-ATPase)', 'An active carrier that exports 3 Na⁺ and imports 2 K⁺ for each ATP, maintaining the ion gradients of animal cells.'],
        ['Endocytosis / exocytosis', 'Bulk transport into or out of the cell by forming or fusing membrane vesicles.'],
      ],
      id: [
        ['Lapisan ganda fosfolipid', 'Dua lapisan fosfolipid, kepala menghadap keluar dan ekor ke dalam, membentuk sawar 7–8 nm yang permeabel selektif.'],
        ['Difusi sederhana', 'Pergerakan neto molekul kecil nonpolar melalui lapisan ganda dari konsentrasi tinggi ke rendah, tanpa protein atau ATP.'],
        ['Difusi terfasilitasi', 'Pergerakan pasif menuruni gradien melalui protein kanal atau pembawa, dipakai oleh ion dan molekul polar seperti glukosa.'],
        ['Protein kanal', 'Protein membran dengan pori selektif berisi air yang dilewati ion tertentu; dapat bergerbang buka atau tutup.'],
        ['Protein pembawa', 'Protein membran yang mengikat molekul tertentu, berubah bentuk, dan melepaskannya di sisi lain; jenuh pada konsentrasi tinggi.'],
        ['Transpor aktif', 'Pergerakan zat melawan gradien konsentrasinya menggunakan energi, biasanya dari hidrolisis ATP.'],
        ['Pompa Na⁺/K⁺ (Na⁺/K⁺-ATPase)', 'Pembawa aktif yang mengekspor 3 Na⁺ dan mengimpor 2 K⁺ untuk setiap ATP, mempertahankan gradien ion sel hewan.'],
        ['Endositosis / eksositosis', 'Transpor massal ke dalam atau ke luar sel dengan membentuk atau memfusikan vesikel membran.'],
      ],
    },
    misconceptions: {
      en: [
        ['At equilibrium particles stop moving across the membrane.', 'They keep crossing in both directions at equal rates; only the net flow is zero. Oxygen after one minute in the sim: 1.00 mmol/L per second goes in and 1.00 goes out.'],
        ['Facilitated diffusion needs energy because a protein is involved.', 'The carrier or channel only provides a route. The driving force is still the concentration gradient and no ATP is used; the rate simply saturates when the proteins are busy.'],
        ['The Na⁺/K⁺ pump exchanges one Na⁺ for one K⁺.', 'It moves 3 Na⁺ out and 2 K⁺ in per ATP, so each cycle also moves one net positive charge out of the cell, which contributes to the resting membrane potential.'],
        ['Glucose is small enough to slip between the lipids like oxygen.', 'Glucose is polar, with five –OH groups that form hydrogen bonds with water, so it cannot dissolve in the hydrophobic tails. Without GLUT carriers almost no glucose would enter the cell.'],
      ],
      id: [
        ['Pada kesetimbangan partikel berhenti bergerak melintasi membran.', 'Partikel tetap menyeberang ke dua arah dengan laju sama; hanya aliran netonya yang nol. Oksigen setelah satu menit dalam simulasi: 1,00 mmol/L per detik masuk dan 1,00 keluar.'],
        ['Difusi terfasilitasi memerlukan energi karena melibatkan protein.', 'Pembawa atau kanal hanya menyediakan jalur. Gaya pendorongnya tetap gradien konsentrasi dan tidak ada ATP yang dipakai; lajunya hanya jenuh ketika protein sibuk.'],
        ['Pompa Na⁺/K⁺ menukar satu Na⁺ dengan satu K⁺.', 'Pompa memindahkan 3 Na⁺ keluar dan 2 K⁺ masuk per ATP, sehingga setiap siklus juga memindahkan satu muatan positif neto keluar sel, yang berkontribusi pada potensial membran istirahat.'],
        ['Glukosa cukup kecil untuk menyelinap di antara lipid seperti oksigen.', 'Glukosa bersifat polar, dengan lima gugus –OH yang membentuk ikatan hidrogen dengan air, sehingga tidak dapat larut dalam ekor hidrofobik. Tanpa pembawa GLUT hampir tidak ada glukosa yang masuk sel.'],
      ],
    },
    realWorld: {
      en: [
        'Cyanide blocks ATP production; within minutes the Na⁺/K⁺ pumps stop, Na⁺ and water flood into cells and they swell, which is why cyanide poisoning is so fast.',
        'Oral rehydration solution for diarrhoea contains glucose and salt because the intestinal SGLT1 co-transporter absorbs Na⁺ together with glucose, dragging water with it.',
        'Digoxin, a heart drug from foxglove, partly inhibits the Na⁺/K⁺ pump in heart muscle, raising intracellular Ca²⁺ and strengthening each heartbeat.',
        'Local anaesthetics such as lidocaine block Na⁺ channels in nerve membranes so action potentials cannot form and no pain signal is sent.',
        'Insulin triggers exocytosis of vesicles carrying GLUT4 carriers to the membrane of muscle and fat cells, raising glucose uptake up to 10-fold after a meal.',
      ],
      id: [
        'Sianida menghambat produksi ATP; dalam hitungan menit pompa Na⁺/K⁺ berhenti, Na⁺ dan air membanjiri sel sehingga sel membengkak, itulah sebabnya keracunan sianida begitu cepat.',
        'Larutan rehidrasi oral untuk diare mengandung glukosa dan garam karena kotranspor SGLT1 di usus menyerap Na⁺ bersama glukosa, menyeret air ikut serta.',
        'Digoksin, obat jantung dari tanaman foxglove, sebagian menghambat pompa Na⁺/K⁺ di otot jantung, menaikkan Ca²⁺ intrasel dan memperkuat tiap denyut jantung.',
        'Anestesi lokal seperti lidokain menghambat kanal Na⁺ di membran saraf sehingga potensial aksi tidak dapat terbentuk dan tidak ada sinyal nyeri yang dikirim.',
        'Insulin memicu eksositosis vesikel pembawa GLUT4 ke membran sel otot dan lemak, menaikkan penyerapan glukosa hingga 10 kali lipat setelah makan.',
      ],
    },
    questions: {
      en: [
        { q: 'A cell is poisoned at minute 10 of the experiment. Which way do sodium and potassium move afterwards, by what process, and when would it end?', a: 'Sodium goes in and potassium goes out, each through its channel from the side with more to the side with less. This is facilitated diffusion and needs no energy. In the sim it ends when the concentrations inside equal those outside.' },
        { q: 'In 20 minutes a healthy cell uses 20 mmol/L of ATP for its pump. How much sodium and potassium was moved, and how much positive charge left the cell in total?', a: '20 × 3 = 60 mmol/L of sodium went out and 20 × 2 = 40 mmol/L of potassium came in. So 20 mmol/L of positive charge left the cell, one for each ATP.' },
        { q: 'The speed of glucose rises from 1.74 to only 1.86 mmol/L per second when the outside concentration doubles. Explain, and name the same behaviour of enzymes.', a: 'Each carrier can bind, flip and release only a limited number of molecules per second. When glucose is plentiful nearly every carrier is occupied, so the speed comes to a maximum (here 2). This is saturation, exactly as with an enzyme and its substrate.' },
        { q: 'Why can O₂ cross anywhere along the membrane while K⁺ crosses only at its channels?', a: 'O₂ is small and non-polar, so it dissolves in the fatty tails and diffuses straight through. K⁺ is charged and surrounded by water; the fatty core repels it, so it can only pass through the pore of a potassium channel or with the pump.' },
      ],
      id: [
        { q: 'Sebuah sel diracuni pada menit 10 percobaan. Ke arah mana natrium dan kalium bergerak setelah itu, melalui proses apa, dan kapan berakhir?', a: 'Natrium masuk dan kalium keluar, masing-masing lewat kanalnya dari sisi yang lebih banyak ke sisi yang lebih sedikit. Ini difusi terfasilitasi dan tidak memerlukan energi. Dalam simulasi, gerakan berakhir ketika konsentrasi di dalam sama dengan di luar.' },
        { q: 'Dalam 20 menit sel sehat memakai 20 mmol/L ATP untuk pompanya. Berapa natrium dan kalium yang dipindahkan, dan berapa muatan positif yang keluar dari sel secara keseluruhan?', a: '20 × 3 = 60 mmol/L natrium keluar dan 20 × 2 = 40 mmol/L kalium masuk. Jadi 20 mmol/L muatan positif keluar dari sel, satu untuk setiap ATP.' },
        { q: 'Kecepatan glukosa hanya naik dari 1,74 menjadi 1,86 mmol/L per detik ketika konsentrasi luar digandakan. Jelaskan, dan sebutkan perilaku yang sama pada enzim.', a: 'Setiap pembawa hanya dapat mengikat, membalik, dan melepaskan sejumlah terbatas molekul per detik. Jika glukosa melimpah, hampir setiap pembawa terisi, sehingga kecepatannya mendekati maksimum (di sini 2). Inilah kejenuhan, persis seperti enzim dan substratnya.' },
        { q: 'Mengapa O₂ dapat menyeberang di mana saja sepanjang membran sedangkan K⁺ hanya di kanalnya?', a: 'O₂ kecil dan nonpolar, sehingga larut dalam ekor lemak dan berdifusi langsung menembus. K⁺ bermuatan dan dikelilingi air; inti lemak menolaknya, sehingga hanya dapat lewat pori kanal kalium atau bersama pompa.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Doubling the outside concentration from 10 to 20 mmol/L doubled the speed of oxygen but hardly changed that of glucose. Why?', options: [
          { text: 'Glucose is used up', why: 'The outside concentration stays the same in this experiment.' },
          { text: 'Glucose needs ATP', why: 'It also enters a poisoned cell.' },
          { text: 'Nearly all carriers are already busy', why: 'Oxygen needs no carrier and passes everywhere through the fat layer.', right: true },
        ] },
        { q: 'Roots hold 100 times as much potassium as the water in the soil, and still take in more. When the soil has no air, this stops. What does it show?', options: [
          { text: 'Potassium diffuses through the fat layer', why: 'Diffusion never leads to the side with more.' },
          { text: 'Potassium is pumped in, and the ATP for it needs oxygen', why: 'Against the difference and dependent on energy: the same signs as substance X.', right: true },
          { text: 'A carrier without energy brings it in', why: 'A carrier alone would stop when both sides are equal.' },
        ] },
        { q: 'Nerve cells pump out 600 sodium ions. How many ATP does this take, and how many potassium ions come in?', options: [
          { text: '200 ATP and 400 potassium ions', why: '3 sodium out and 2 potassium in for each ATP.', right: true },
          { text: '600 ATP and 600 potassium ions', why: 'One ATP moves more than one ion.' },
          { text: '300 ATP and 900 potassium ions', why: 'Fewer potassium ions come in than sodium ions go out.' },
        ] },
      ],
      id: [
        { q: 'Menggandakan konsentrasi luar dari 10 ke 20 mmol/L menggandakan kecepatan oksigen tetapi hampir tidak mengubah kecepatan glukosa. Mengapa?', options: [
          { text: 'Glukosanya habis', why: 'Konsentrasi luar tetap sama dalam percobaan ini.' },
          { text: 'Glukosa membutuhkan ATP', why: 'Glukosa juga masuk ke sel yang diracuni.' },
          { text: 'Hampir semua pembawa sudah sibuk', why: 'Oksigen tidak perlu pembawa dan menembus lapisan lemak di mana saja.', right: true },
        ] },
        { q: 'Akar mengandung kalium 100 kali lebih banyak daripada air tanah, dan tetap menyerapnya. Jika tanah tidak berudara, penyerapan berhenti. Apa artinya?', options: [
          { text: 'Kalium berdifusi menembus lapisan lemak', why: 'Difusi tidak pernah menuju sisi yang lebih banyak.' },
          { text: 'Kalium dipompa masuk, dan ATP untuk itu membutuhkan oksigen', why: 'Melawan perbedaan dan bergantung pada energi: tanda yang sama dengan zat X.', right: true },
          { text: 'Pembawa tanpa energi yang memasukkannya', why: 'Pembawa saja akan berhenti ketika kedua sisi sama.' },
        ] },
        { q: 'Sel saraf memompa keluar 600 ion natrium. Berapa ATP yang diperlukan, dan berapa ion kalium yang masuk?', options: [
          { text: '200 ATP dan 400 ion kalium', why: '3 natrium keluar dan 2 kalium masuk untuk setiap ATP.', right: true },
          { text: '600 ATP dan 600 ion kalium', why: 'Satu ATP memindahkan lebih dari satu ion.' },
          { text: '300 ATP dan 900 ion kalium', why: 'Ion kalium yang masuk lebih sedikit daripada natrium yang keluar.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils infer an invisible way through the membrane from measured speeds and amounts.',
        time: '60 to 80 minutes',
        before: 'Play a door game: 20 pupils cross the room, first along a wide gap, then through one door with a doorkeeper. When does a longer queue no longer help?',
        during: 'Pupils should draw speed against concentration by hand: a straight line for oxygen and Y, a curve that flattens for glucose and X. Only the last two signs, direction and poison, separate glucose from X.',
        after: 'Sort examples: alcohol into the blood, salt out of the gills of a sea fish, sugar into a muscle. Pupils defend their choice with one of the signs.',
        answers: [
          'Oxygen at 1, 5, 10, 20 mmol/L: 0.20, 1.00, 2.00, 4.00 mmol/L per second. Glucose: 0.80, 1.54, 1.74, 1.86. Glucose comes to a limit of 2, because the carriers are busy.',
          'Both speeds are 1.00. The movement goes on in both directions, only the amount no longer changes.',
          'X at 5, 10, 20: 0.71, 0.83, 0.91; inside after one minute 34.0 mmol/L, more than outside. Y: 0.30, 0.60, 1.20; inside 4.9.',
          'Poisoned: oxygen 5.0, glucose 5.0, Y 4.9, X 0.0 mmol/L. X is pumped with ATP. Y passes straight through the fat layer, more slowly than oxygen.',
          '30 minutes: 90 sodium, 60 potassium, 30 ATP. 60 minutes: 180, 120, 60. So 3 sodium out and 2 potassium in for one ATP.',
          'Poisoned: sodium inside 12, 60, 102; potassium 140, 105, 69 mmol/L. After recovery 45 instead of 30 mmol/L of ATP are used from minute 30 to 60: the pump works harder until the difference is restored.',
          'Try this 1: going in stays 1.86; going out has risen from 0 to 1.78, because glucose is now also inside. Try this 2: about 16 times. Try this 3: between minute 20 and 21.',
        ],
        listen: '“When both sides are equal, nothing moves any more.” Ask for the two speeds.',
        oneDevice: 'Four groups each stand for one substance and guess its next value before it is shown. The class sorts the four curves drawn on the board.',
      },
      id: {
        goal: 'Siswa menyimpulkan jalan yang tak terlihat melalui membran dari kecepatan dan jumlah yang diukur.',
        time: '60 sampai 80 menit',
        before: 'Mainkan permainan pintu: 20 siswa menyeberangi ruangan, mula-mula lewat celah lebar, lalu lewat satu pintu dengan penjaga. Kapan antrean yang lebih panjang tidak lagi mempercepat?',
        during: 'Siswa sebaiknya menggambar kecepatan terhadap konsentrasi dengan tangan: garis lurus untuk oksigen dan Y, kurva yang mendatar untuk glukosa dan X. Hanya dua tanda terakhir, arah dan racun, yang membedakan glukosa dari X.',
        after: 'Kelompokkan contoh: alkohol masuk ke darah, garam keluar dari insang ikan laut, gula masuk ke otot. Siswa membela pilihannya dengan salah satu tanda.',
        answers: [
          'Oksigen pada 1, 5, 10, 20 mmol/L: 0,20; 1,00; 2,00; 4,00 mmol/L per detik. Glukosa: 0,80; 1,54; 1,74; 1,86. Glukosa mendekati batas 2 karena pembawanya sibuk.',
          'Kedua kecepatan 1,00. Gerakan terus berlangsung ke dua arah, hanya jumlahnya yang tidak berubah lagi.',
          'X pada 5, 10, 20: 0,71; 0,83; 0,91; di dalam setelah satu menit 34,0 mmol/L, lebih banyak daripada di luar. Y: 0,30; 0,60; 1,20; di dalam 4,9.',
          'Diracuni: oksigen 5,0; glukosa 5,0; Y 4,9; X 0,0 mmol/L. X dipompa dengan ATP. Y langsung menembus lapisan lemak, lebih lambat daripada oksigen.',
          '30 menit: 90 natrium, 60 kalium, 30 ATP. 60 menit: 180, 120, 60. Jadi 3 natrium keluar dan 2 kalium masuk untuk satu ATP.',
          'Diracuni: natrium di dalam 12, 60, 102; kalium 140, 105, 69 mmol/L. Setelah pulih, dari menit 30 sampai 60 dipakai 45, bukan 30 mmol/L ATP: pompa bekerja lebih keras sampai perbedaannya kembali.',
          'Coba ini 1: kecepatan masuk tetap 1,86; kecepatan keluar naik dari 0 menjadi 1,78 karena glukosa kini juga ada di dalam. Coba ini 2: sekitar 16 kali. Coba ini 3: antara menit 20 dan 21.',
        ],
        listen: '“Jika kedua sisi sama, tidak ada lagi yang bergerak.” Tanyakan kedua kecepatannya.',
        oneDevice: 'Empat kelompok masing-masing mewakili satu zat dan menebak nilai berikutnya sebelum ditampilkan. Kelas mengelompokkan keempat kurva di papan tulis.',
      },
    },
  },
};
