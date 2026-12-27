// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Predict which way a balanced mixture goes when it is disturbed.',
      'Show with measurements that a disturbance is only partly undone.',
      'Calculate K and find out which change alters it.',
    ],
    id: [
      'Meramalkan ke mana campuran setimbang bergerak saat diganggu.',
      'Menunjukkan dengan pengukuran bahwa gangguan hanya sebagian diimbangi.',
      'Menghitung K dan mencari tahu perubahan mana yang mengubahnya.',
    ],
  },
  tryThis: {
    en: [
      'Pull the piston out on the brown gas. How does the colour change at once, and which way does the reaction go afterwards?',
      'Haber reaction: which single change gives the most ammonia per litre at the end?',
      'Haber reaction: add nitrogen. Is all of the added nitrogen used up?',
    ],
    id: [
      'Tarik piston pada gas cokelat. Bagaimana warnanya berubah seketika, dan ke arah mana reaksi berjalan sesudahnya?',
      'Reaksi Haber: satu perubahan mana yang memberi amonia per liter terbanyak di akhir?',
      'Reaksi Haber: tambahkan nitrogen. Apakah semua nitrogen tambahannya terpakai?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'Many reactions run in both directions at once. Reactants form products while products turn back into reactants, and when the two rates become equal the mixture reaches dynamic equilibrium: the concentrations stop changing, even though both reactions are still running. The balance is described by the equilibrium constant K, the ratio of product concentrations to reactant concentrations, each raised to its coefficient (for N₂ + 3 H₂ ⇌ 2 NH₃, K = [NH₃]² / ([N₂][H₂]³)). The same ratio evaluated at any moment is the reaction quotient Q. If Q is less than K the forward reaction wins until Q climbs to K; if Q is greater, the reverse reaction wins.',
        'Le Chatelier\'s principle is a shortcut for predicting this: when a system at equilibrium is disturbed, it shifts in the direction that partly undoes the disturbance. In the simulation the mixture is balanced at first. At the dashed line one thing changes, and the lines then show how the concentrations move to a new balance. At every moment the sim compares Q with K at the present temperature and lets the reaction run toward the side that brings Q back to K. The number of atoms stays the same throughout.',
        'Each disturbance works in its own way. Adding a reactant makes Q smaller than K, so the system uses up part of what you added and makes more product, but the added substance still ends higher than before. Halving the volume first doubles every concentration. For the Haber reaction, 4 moles of gas become 2, so Q drops below K and the system shifts toward ammonia, the side with fewer gas molecules. For H₂ + I₂ ⇌ 2 HI both sides have two, so Q does not change and nothing more happens. Temperature does not change the concentrations directly; it changes K, because heat behaves like a reactant in an endothermic reaction (K rises with T) and like a product in an exothermic one (K falls with T).',
        'The equilibrium constants are realistic values: about 0.006 mol/L for N₂O₄ at 25 °C, 0.5 for the Haber reaction at 400 °C and 54.5 for hydrogen iodide at 425 °C. The final concentrations are therefore meaningful, but the time is not: in reality N₂O₄ settles faster than you can see, while hydrogen iodide can take hours. A catalyst speeds up both directions equally and does not move the balance. Argon added at constant volume raises the total pressure, but the concentrations of the reacting gases stay the same, so nothing shifts. The gases are treated as ideal, and reaction X is made up.',
      ],
      id: [
        'Banyak reaksi berlangsung dua arah sekaligus. Pereaksi membentuk produk sementara produk kembali menjadi pereaksi, dan ketika kedua laju itu sama, campuran mencapai kesetimbangan dinamis: konsentrasi berhenti berubah walaupun kedua reaksi tetap berjalan. Keseimbangan ini dinyatakan oleh tetapan kesetimbangan K, yaitu perbandingan konsentrasi produk terhadap pereaksi, masing-masing dipangkatkan koefisiennya (untuk N₂ + 3 H₂ ⇌ 2 NH₃, K = [NH₃]² / ([N₂][H₂]³)). Perbandingan yang sama bila dihitung pada saat sembarang disebut kuosien reaksi Q. Jika Q lebih kecil dari K, reaksi maju menang sampai Q naik ke K; jika Q lebih besar, reaksi balik yang menang.',
        'Asas Le Chatelier adalah jalan pintas untuk meramalkannya: bila sistem setimbang diganggu, sistem bergeser ke arah yang sebagian membatalkan gangguan itu. Dalam simulasi campuran mula-mula setimbang. Pada garis putus-putus satu hal berubah, lalu garis-garisnya menunjukkan bagaimana konsentrasi bergerak menuju kesetimbangan baru. Setiap saat sim membandingkan Q dengan K pada suhu saat itu dan membiarkan reaksi berjalan ke sisi yang mengembalikan Q ke K. Jumlah atomnya selalu tetap.',
        'Setiap gangguan bekerja dengan caranya sendiri. Menambah pereaksi membuat Q lebih kecil dari K, sehingga sistem menghabiskan sebagian tambahan itu dan membentuk lebih banyak produk, tetapi zat yang ditambahkan tetap berakhir lebih tinggi daripada semula. Volume setengah mula-mula menggandakan semua konsentrasi. Pada reaksi Haber, 4 mol gas menjadi 2, sehingga Q jatuh di bawah K dan sistem bergeser ke arah amonia, sisi dengan molekul gas lebih sedikit. Pada H₂ + I₂ ⇌ 2 HI kedua sisi memiliki dua, sehingga Q tidak berubah dan tidak terjadi apa-apa lagi. Suhu tidak mengubah konsentrasi secara langsung; ia mengubah K, karena kalor berperilaku seperti pereaksi pada reaksi endotermik (K naik dengan T) dan seperti produk pada reaksi eksotermik (K turun dengan T).',
        'Tetapan kesetimbangannya bernilai realistis: sekitar 0,006 mol/L untuk N₂O₄ pada 25 °C, 0,5 untuk reaksi Haber pada 400 °C, dan 54,5 untuk hidrogen iodida pada 425 °C. Karena itu konsentrasi akhirnya bermakna, tetapi waktunya tidak: kenyataannya N₂O₄ setimbang lebih cepat daripada yang bisa kamu lihat, sedangkan hidrogen iodida bisa perlu berjam-jam. Katalis mempercepat kedua arah sama besar dan tidak menggeser kesetimbangan. Argon yang ditambahkan pada volume tetap menaikkan tekanan total, tetapi konsentrasi gas yang bereaksi tetap sama, jadi tidak ada pergeseran. Gasnya dianggap ideal, dan reaksi X adalah reaksi rekaan.',
      ],
    },
    figure: {
      caption: {
        en: 'Concentrations against time for N₂ + 3 H₂ ⇌ 2 NH₃. At the dashed line extra N₂ is added, so Q falls below K. The system responds by consuming some N₂ and H₂ and making more NH₃ until Q equals K again; note that N₂ ends higher than it started.',
        id: 'Konsentrasi terhadap waktu untuk N₂ + 3 H₂ ⇌ 2 NH₃. Pada garis putus-putus, N₂ tambahan dimasukkan sehingga Q jatuh di bawah K. Sistem menanggapinya dengan menghabiskan sebagian N₂ dan H₂ serta membentuk lebih banyak NH₃ sampai Q kembali sama dengan K; perhatikan N₂ berakhir lebih tinggi daripada semula.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Equilibrium shift after adding a reactant', 'Pergeseran kesetimbangan setelah pereaksi ditambahkan')}">
  <style>text{font:11px system-ui,sans-serif;fill:currentColor}.ax{stroke:currentColor;stroke-width:1.2;fill:none}.c{fill:none;stroke-width:2.4}</style>
  <line x1="40" y1="20" x2="40" y2="200" class="ax"/>
  <line x1="40" y1="200" x2="340" y2="200" class="ax"/>
  <line x1="150" y1="20" x2="150" y2="200" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity=".6"/>
  <text x="155" y="32" style="font-weight:bold">${L('+ N₂ added', '+ N₂ ditambahkan')}</text>
  <text x="155" y="46" opacity=".8">Q &lt; K → ${L('shift right', 'geser ke kanan')}</text>
  <path d="M40 130 L150 130 L150 70 C180 82 210 90 240 90 L340 90" class="c" stroke="#ef4444"/>
  <path d="M40 100 L150 100 C180 110 210 115 240 115 L340 115" class="c" stroke="#f59e0b"/>
  <path d="M40 150 L150 150 C180 136 210 128 240 128 L340 128" class="c" stroke="#10b981"/>
  <text x="300" y="86" fill="#ef4444">N₂</text>
  <text x="300" y="111" fill="#f59e0b">H₂</text>
  <text x="300" y="142" fill="#10b981">NH₃</text>
  <line x1="60" y1="130" x2="60" y2="150" stroke="currentColor" stroke-width=".8" opacity=".5"/>
  <text x="46" y="170" opacity=".8">${L('old equilibrium', 'kesetimbangan lama')}</text>
  <text x="46" y="183" opacity=".8">Q = K</text>
  <text x="250" y="170" opacity=".8">${L('new equilibrium', 'kesetimbangan baru')}</text>
  <text x="250" y="183" opacity=".8">Q = K ${L('again', 'lagi')}</text>
  <line x1="130" y1="90" x2="146" y2="128" stroke="#ef4444" stroke-width="1" marker-end="url(#ar)"/>
  <text x="62" y="86" fill="#ef4444">${L('N₂ consumed, but still above old level', 'N₂ terpakai, tapi tetap di atas semula')}</text>
  <text x="18" y="110" transform="rotate(-90 18 110)" text-anchor="middle">${L('concentration', 'konsentrasi')}</text>
  <text x="190" y="222" text-anchor="middle">${L('time', 'waktu')}</text>
  <defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'At equilibrium the forward and reverse reactions run at the same rate, so concentrations are constant but usually not equal.',
        'Q compared with K tells the direction: Q < K drives the forward reaction, Q > K drives the reverse one.',
        'Adding a species shifts the equilibrium away from that species, but only part of the addition is used up.',
        'Only temperature changes K: heating favours the endothermic direction, cooling favours the exothermic one.',
        'Compressing a gas mixture shifts the equilibrium toward the side with fewer moles of gas; if both sides have equal moles, pressure has no effect.',
      ],
      id: [
        'Pada kesetimbangan, reaksi maju dan balik berlangsung dengan laju yang sama, sehingga konsentrasi tetap tetapi biasanya tidak sama besar.',
        'Perbandingan Q dengan K menentukan arah: Q < K mendorong reaksi maju, Q > K mendorong reaksi balik.',
        'Menambahkan suatu zat menggeser kesetimbangan menjauhi zat itu, tetapi hanya sebagian tambahan yang terpakai.',
        'Hanya suhu yang mengubah K: pemanasan menguntungkan arah endotermik, pendinginan menguntungkan arah eksotermik.',
        'Memampatkan campuran gas menggeser kesetimbangan ke sisi dengan mol gas lebih sedikit; jika mol gas kedua sisi sama, tekanan tidak berpengaruh.',
      ],
    },
    vocabulary: {
      en: [
        ['Dynamic equilibrium', 'A state in which forward and reverse reactions continue at equal rates, so no net change is seen.'],
        ['Equilibrium constant (K)', 'The value of the product/reactant concentration ratio at equilibrium; it depends only on temperature.'],
        ['Reaction quotient (Q)', 'The same ratio as K but calculated from the concentrations at any moment, equilibrium or not.'],
        ['Le Chatelier\'s principle', 'A disturbed equilibrium shifts in the direction that partly counteracts the disturbance.'],
        ['Exothermic / endothermic', 'A reaction that releases heat (ΔH < 0) / absorbs heat (ΔH > 0) in the forward direction.'],
        ['Shift', 'A temporary net reaction in one direction that carries the system to a new equilibrium composition.'],
        ['Haber process', 'The industrial synthesis of ammonia, N₂ + 3 H₂ ⇌ 2 NH₃, exothermic and run under high pressure.'],
      ],
      id: [
        ['Kesetimbangan dinamis', 'Keadaan ketika reaksi maju dan balik terus berlangsung dengan laju sama, sehingga tidak tampak perubahan bersih.'],
        ['Tetapan kesetimbangan (K)', 'Nilai perbandingan konsentrasi produk/pereaksi pada kesetimbangan; hanya bergantung pada suhu.'],
        ['Kuosien reaksi (Q)', 'Perbandingan yang sama dengan K tetapi dihitung dari konsentrasi pada saat sembarang, setimbang atau tidak.'],
        ['Asas Le Chatelier', 'Kesetimbangan yang diganggu bergeser ke arah yang sebagian melawan gangguan tersebut.'],
        ['Eksotermik / endotermik', 'Reaksi yang melepas kalor (ΔH < 0) / menyerap kalor (ΔH > 0) pada arah maju.'],
        ['Pergeseran', 'Reaksi bersih sementara ke satu arah yang membawa sistem ke komposisi kesetimbangan baru.'],
        ['Proses Haber', 'Sintesis amonia skala industri, N₂ + 3 H₂ ⇌ 2 NH₃, eksotermik dan dijalankan pada tekanan tinggi.'],
      ],
    },
    misconceptions: {
      en: [
        ['At equilibrium the reaction has stopped.', 'Both reactions continue at full speed; they merely cancel. Isotope-labelling experiments show atoms still swapping between reactants and products at equilibrium.'],
        ['Equilibrium means the concentrations of reactants and products are equal.', 'It means the rates are equal. The concentrations can be very different; K = 0.5 or K = 1000 are both equilibria.'],
        ['Adding more reactant converts all of it into product, or the reactant returns to its original level.', 'Neither. Part of the addition is converted; at the new equilibrium the added reactant is higher than before and the product is higher too, with Q back at the same K.'],
        ['Raising the pressure always pushes a gas reaction to the right.', 'It pushes toward the side with fewer gas molecules. For 2 SO₂ + O₂ ⇌ 2 SO₃ that is the right, but for a reaction with more gas moles in the products it would be the left, and with equal moles there is no shift.'],
      ],
      id: [
        ['Pada kesetimbangan, reaksi sudah berhenti.', 'Kedua reaksi terus berjalan penuh; keduanya hanya saling meniadakan. Percobaan penandaan isotop menunjukkan atom masih bertukar antara pereaksi dan produk pada kesetimbangan.'],
        ['Kesetimbangan berarti konsentrasi pereaksi dan produk sama besar.', 'Yang sama adalah lajunya. Konsentrasinya bisa sangat berbeda; K = 0,5 dan K = 1000 sama-sama kesetimbangan.'],
        ['Menambah pereaksi mengubah semuanya menjadi produk, atau pereaksi kembali ke kadar semula.', 'Keduanya salah. Hanya sebagian tambahan yang diubah; pada kesetimbangan baru pereaksi yang ditambahkan lebih tinggi daripada semula dan produk juga lebih tinggi, dengan Q kembali ke K yang sama.'],
        ['Menaikkan tekanan selalu mendorong reaksi gas ke kanan.', 'Tekanan mendorong ke sisi dengan molekul gas lebih sedikit. Untuk 2 SO₂ + O₂ ⇌ 2 SO₃ itu ke kanan, tetapi untuk reaksi yang produknya bermol gas lebih banyak dorongannya ke kiri, dan bila molnya sama tidak ada pergeseran.'],
      ],
    },
    realWorld: {
      en: [
        'The Haber process makes ammonia for fertiliser at roughly 400–500 °C and 150–300 atm with an iron catalyst: high pressure for yield, moderate heat as a compromise between yield and speed.',
        'The Contact process for sulfuric acid oxidises SO₂ to SO₃ over a vanadium(V) oxide catalyst, again balancing an exothermic equilibrium against reaction rate.',
        'A fizzy drink goes flat when opened: releasing the pressure shifts CO₂(aq) ⇌ CO₂(g) toward the gas.',
        'At high altitude the body makes more haemoglobin because low oxygen pressure shifts the Hb + O₂ ⇌ HbO₂ equilibrium to the left.',
      ],
      id: [
        'Proses Haber membuat amonia untuk pupuk pada kira-kira 400–500 °C dan 150–300 atm dengan katalis besi: tekanan tinggi demi hasil, suhu sedang sebagai kompromi antara hasil dan kecepatan.',
        'Proses Kontak untuk asam sulfat mengoksidasi SO₂ menjadi SO₃ dengan katalis vanadium(V) oksida, sekali lagi menyeimbangkan kesetimbangan eksotermik dengan laju reaksi.',
        'Minuman bersoda kehilangan gasnya saat dibuka: pelepasan tekanan menggeser CO₂(aq) ⇌ CO₂(g) ke arah gas.',
        'Di dataran tinggi tubuh membuat lebih banyak hemoglobin karena tekanan oksigen yang rendah menggeser kesetimbangan Hb + O₂ ⇌ HbO₂ ke kiri.',
      ],
    },
    questions: {
      en: [
        { q: 'The Haber mixture is at equilibrium and you add H₂. Predict what happens to each of [N₂], [H₂] and [NH₃] by the time the mixture has settled.', a: '[H₂] jumps up, then falls part of the way back but stays above its old value. [N₂] falls, because some of it reacts with the extra hydrogen. [NH₃] rises. The shift uses up only part of the added H₂; at the end Q equals K again.' },
        { q: 'For 2 SO₂ + O₂ ⇌ 2 SO₃ the gas is compressed so every concentration doubles. By what factor does Q change, and which way does the system shift?', a: 'Q = [SO₃]² / ([SO₂]²[O₂]). Doubling everything multiplies the top by 2² = 4 and the bottom by 2² × 2 = 8, so Q halves. Q is now below K, so the system shifts right, toward SO₃, the side with fewer gas molecules (3 → 2).' },
        { q: 'Heating the exothermic Haber reaction lowers the yield of ammonia, so why does industry run it hot (about 400–500 °C) instead of at room temperature?', a: 'K is largest at low temperature, but the reaction is then far too slow to be useful. A moderate temperature with an iron catalyst reaches equilibrium quickly, and high pressure plus removing ammonia as it forms recovers the yield. It is a trade-off between equilibrium (thermodynamics) and rate (kinetics).' },
      ],
      id: [
        { q: 'Campuran Haber sedang setimbang dan kamu menambahkan H₂. Ramalkan apa yang terjadi pada [N₂], [H₂], dan [NH₃] setelah campurannya kembali tenang.', a: '[H₂] melonjak, lalu turun sebagian tetapi tetap di atas nilai lamanya. [N₂] turun, karena sebagian bereaksi dengan hidrogen tambahan. [NH₃] naik. Pergeseran hanya menghabiskan sebagian H₂ yang ditambahkan; pada akhirnya Q kembali sama dengan K.' },
        { q: 'Untuk 2 SO₂ + O₂ ⇌ 2 SO₃ gas dimampatkan sehingga setiap konsentrasi menjadi dua kali. Berapa kali Q berubah, dan ke arah mana sistem bergeser?', a: 'Q = [SO₃]² / ([SO₂]²[O₂]). Menggandakan semuanya mengalikan pembilang dengan 2² = 4 dan penyebut dengan 2² × 2 = 8, sehingga Q menjadi setengahnya. Q kini di bawah K, maka sistem bergeser ke kanan, ke arah SO₃, sisi dengan molekul gas lebih sedikit (3 → 2).' },
        { q: 'Memanaskan reaksi Haber yang eksotermik menurunkan hasil amonia, jadi mengapa industri menjalankannya pada suhu tinggi (sekitar 400–500 °C), bukan pada suhu kamar?', a: 'K paling besar pada suhu rendah, tetapi reaksinya jauh terlalu lambat untuk berguna. Suhu sedang dengan katalis besi mencapai kesetimbangan dengan cepat, dan tekanan tinggi serta pengambilan amonia begitu terbentuk mengembalikan hasilnya. Ini kompromi antara kesetimbangan (termodinamika) dan laju (kinetika).' },
      ],
    },
    quiz: {
      en: [
        { q: 'Push the piston in on N₂O₄ ⇌ 2 NO₂. NO₂ goes from 6.38 to 9.54 mmol/L, not to twice as much. What happened?', options: [
          { text: 'Some of the gas escaped', why: 'The container is closed. Look at what happened to N₂O₄.' },
          { text: 'Part of the NO₂ joined up to N₂O₄', why: 'Yes. That makes fewer gas particles and undoes part of the squeeze.', right: true },
          { text: 'The mixture went back to the amounts it had before', why: '9.54 is still well above 6.38. The disturbance is only partly undone.' },
        ] },
        { q: 'For H₂ + I₂ ⇌ 2 HI, which change gives K a new value? Calculate it before and after.', options: [
          { text: 'Adding hydrogen', why: 'The concentrations change, but K stays about 54.5.' },
          { text: 'Pushing the piston in', why: 'Every concentration doubles, and K stays the same.' },
          { text: 'Warming', why: 'Yes. K falls from about 54.5 to about 44.', right: true },
        ] },
        { q: 'A cobalt solution can be pink or blue. Pink → blue takes in heat. You put the violet mixture into ice water. What do you see?', options: [
          { text: 'It turns pink', why: 'Yes. Cooling favours the direction that gives off heat, from blue to pink.', right: true },
          { text: 'It turns blue', why: 'That direction needs heat, and you are taking heat away.' },
          { text: 'Nothing, because it was in balance', why: 'Temperature is the one change that moves K itself.' },
        ] },
      ],
      id: [
        { q: 'Dorong piston pada N₂O₄ ⇌ 2 NO₂. NO₂ naik dari 6,38 menjadi 9,54 mmol/L, bukan dua kali lipat. Apa yang terjadi?', options: [
          { text: 'Sebagian gasnya keluar', why: 'Wadahnya tertutup. Lihat apa yang terjadi pada N₂O₄.' },
          { text: 'Sebagian NO₂ bergabung menjadi N₂O₄', why: 'Benar. Partikel gasnya menjadi lebih sedikit dan sebagian dorongan itu diimbangi.', right: true },
          { text: 'Campuran kembali ke kadar semula', why: '9,54 masih jauh di atas 6,38. Gangguan hanya sebagian diimbangi.' },
        ] },
        { q: 'Untuk H₂ + I₂ ⇌ 2 HI, perubahan mana yang memberi K nilai baru? Hitung sebelum dan sesudahnya.', options: [
          { text: 'Menambah hidrogen', why: 'Konsentrasinya berubah, tetapi K tetap sekitar 54,5.' },
          { text: 'Mendorong piston', why: 'Semua konsentrasi menjadi dua kali, dan K tetap sama.' },
          { text: 'Menghangatkan', why: 'Benar. K turun dari sekitar 54,5 menjadi sekitar 44.', right: true },
        ] },
        { q: 'Larutan kobalt bisa berwarna merah muda atau biru. Merah muda → biru menyerap kalor. Campuran ungunya kamu masukkan ke air es. Apa yang terlihat?', options: [
          { text: 'Menjadi merah muda', why: 'Benar. Pendinginan menguntungkan arah yang melepas kalor, dari biru ke merah muda.', right: true },
          { text: 'Menjadi biru', why: 'Arah itu memerlukan kalor, padahal kamu mengambil kalornya.' },
          { text: 'Tidak ada, karena sudah setimbang', why: 'Suhu justru perubahan yang menggeser K itu sendiri.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils replace “the reaction goes back” with a measured statement: the change is partly undone, and only temperature alters K.',
        time: '60 minutes',
        before: 'Two groups pass paper balls to each other at the same rate. The numbers on each side stay constant although the balls keep moving. Then add ten balls on one side.',
        during: 'Insist on two predictions: what happens at the moment of the change, and what happens afterwards. The dashed line in the graph separates them.',
        after: 'Let groups explain why an ammonia factory works at high pressure and removes the ammonia all the time.',
        answers: [
          'N₂O₄ and NO₂ in mmol/L: before 6.81 and 6.38; piston in 15.23 and 9.54; warmed 4.16 and 11.69; cooled 8.69 and 2.62.',
          'Right after the push both values are doubled (13.62 and 12.75), so the gas is darkest then and fades a little. N₂O₄ ends above double, NO₂ below: the reaction went to N₂O₄.',
          'H₂, I₂ and HI: before 2.13, 2.13 and 15.74; piston in: all doubled, no shift; hydrogen added 2.83, 1.76 and 16.48. Argon and a catalyst change nothing.',
          'K of hydrogen iodide: about 54.5 before and after adding hydrogen, about 44 after warming.',
          'X: R and P 12.18 and 8.91 before, 18.58 and 20.71 with the piston in, 21.13 and 4.43 warmed. The R side has more gas particles, and R → P gives off heat (2 R ⇌ P).',
          'Try this 1: lighter at once, then NO₂ forms and part of the colour comes back. Try this 2: the piston in, 2.39 mol/L. Try this 3: no, N₂ goes from 0.51 to 0.77 and ends at 0.74 mol/L.',
        ],
        listen: '“It goes back to how it was.” Let these pupils put the numbers before and after side by side.',
        oneDevice: 'Stop the film at the dashed line. The class votes with arrows: left, right or no shift. Only then let it run.',
      },
      id: {
        goal: 'Siswa mengganti “reaksinya kembali” dengan pernyataan yang terukur: perubahan sebagian diimbangi, dan hanya suhu yang mengubah K.',
        time: '60 menit',
        before: 'Dua kelompok saling mengoper bola kertas dengan laju yang sama. Jumlah di tiap sisi tetap walaupun bolanya terus berpindah. Lalu tambahkan sepuluh bola di satu sisi.',
        during: 'Mintalah dua ramalan: apa yang terjadi tepat saat perubahan, dan apa yang terjadi sesudahnya. Garis putus-putus pada grafik memisahkan keduanya.',
        after: 'Minta kelompok menjelaskan mengapa pabrik amonia bekerja pada tekanan tinggi dan terus mengambil amonianya.',
        answers: [
          'N₂O₄ dan NO₂ dalam mmol/L: sebelum 6,81 dan 6,38; piston didorong 15,23 dan 9,54; dihangatkan 4,16 dan 11,69; didinginkan 8,69 dan 2,62.',
          'Tepat setelah didorong kedua nilai menjadi dua kali (13,62 dan 12,75), jadi saat itu gasnya paling gelap lalu sedikit memudar. N₂O₄ berakhir di atas dua kali, NO₂ di bawahnya: reaksi berjalan ke N₂O₄.',
          'H₂, I₂, dan HI: sebelum 2,13; 2,13; dan 15,74; piston didorong: semua dua kali, tidak bergeser; hidrogen ditambah 2,83; 1,76; dan 16,48. Argon dan katalis tidak mengubah apa pun.',
          'K hidrogen iodida: sekitar 54,5 sebelum dan sesudah menambah hidrogen, sekitar 44 setelah dihangatkan.',
          'X: R dan P 12,18 dan 8,91 sebelum; 18,58 dan 20,71 saat piston didorong; 21,13 dan 4,43 saat dihangatkan. Sisi R memiliki lebih banyak partikel gas, dan R → P melepas kalor (2 R ⇌ P).',
          'Coba ini 1: seketika lebih terang, lalu NO₂ terbentuk dan sebagian warnanya kembali. Coba ini 2: piston didorong, 2,39 mol/L. Coba ini 3: tidak, N₂ naik dari 0,51 ke 0,77 dan berakhir di 0,74 mol/L.',
        ],
        listen: '“Kembali seperti semula.” Minta siswa ini menyandingkan angka sebelum dan sesudahnya.',
        oneDevice: 'Hentikan film di garis putus-putus. Kelas memilih dengan tanda panah: kiri, kanan, atau tidak bergeser. Baru setelah itu jalankan.',
      },
    },
  },
};
