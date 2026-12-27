// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Explain with measurements why an enzyme has a best temperature, and why that temperature depends on how long the enzyme has to work.',
      'Distinguish slowing by cold (reversible) from destruction by heat (denaturation).',
      'Find the best pH of digestive enzymes and connect it with the place where they work.',
      'Tell a competitive from a non-competitive inhibitor by adding more substrate.',
    ],
    id: [
      'Menjelaskan dengan pengukuran mengapa enzim memiliki suhu terbaik, dan mengapa suhu itu bergantung pada lamanya enzim harus bekerja.',
      'Membedakan perlambatan oleh dingin (dapat balik) dari perusakan oleh panas (denaturasi).',
      'Menemukan pH terbaik enzim pencernaan dan menghubungkannya dengan tempat kerjanya.',
      'Membedakan inhibitor kompetitif dari nonkompetitif dengan menambah substrat.',
    ],
  },
  tryThis: {
    en: [
      'Trypsin, pH 8, 55 °C: move the time slowly from 0 to 100% and watch the enlarged enzymes. After how many minutes are half of them destroyed?',
      'Pepsin at 37 °C for 10 minutes: compare pH 2 with pH 7, the value of drinking water.',
      'Food and inhibitors: with A added, how much food brings the product to 50 µmol/L? How much is needed without A?',
    ],
    id: [
      'Tripsin, pH 8, 55 °C: geser waktu perlahan dari 0 ke 100% dan perhatikan enzim yang diperbesar. Setelah berapa menit separuhnya rusak?',
      'Pepsin pada 37 °C selama 10 menit: bandingkan pH 2 dengan pH 7, nilai air minum.',
      'Makanan dan inhibitor: jika A ditambahkan, berapa makanan yang membuat hasilnya 50 µmol/L? Berapa yang diperlukan tanpa A?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'Enzymes are proteins that speed up chemical reactions in living things by millions of times without being used up. Each enzyme has an active site, a pocket whose shape and charges fit one particular substrate molecule; the substrate binds, the reaction happens, the product leaves and the enzyme is ready again. That shape is held in place only by weak bonds between parts of the folded protein chain, which is why enzymes are so sensitive to their surroundings. Change the temperature or the pH too far and the pocket deforms, the substrate no longer fits, and the reaction slows or stops.',
        'Temperature pulls in two directions. Warming makes molecules move faster, so substrate meets enzyme more often: the speed roughly doubles for every 10 °C. But heat also shakes loose the weak bonds that hold the protein in shape. The enzyme denatures, and this happens the faster the hotter it is: at 50 °C it may take many minutes, at 70 °C seconds. pH acts on the charges of the amino acids in the active site. Each enzyme is tuned to the acidity of its workplace: pepsin digests protein in the stomach at pH about 2, while trypsin does the same job in the small intestine at pH about 8, and each is almost useless in the other’s place.',
        'So the best temperature is not a fixed number of the enzyme. In a test of one minute trypsin digests most near 55 to 60 °C, because it has done much work before it is destroyed. In a test of ten minutes the best temperature is lower, near 50 °C. Our body needs its enzymes for hours or days, and at 37 °C they are fast and yet last. That is why 37 °C is a good temperature for us, although it is not the peak in a test tube. In the sim, temperature and pH can be changed after the time has been set; the picture always shows a new tube that stood under these conditions from the beginning.',
        'The speed also depends on how much substrate there is. With little substrate many enzymes wait; with much, nearly all are busy and the speed reaches a limit. A competitive inhibitor (A) sits in the active site itself. With enough substrate it loses the race, and the limit is reached again. A non-competitive inhibitor (B) sits elsewhere and switches the enzyme off, so more substrate does not help. The sim is a model: the pH values and the general behaviour are those of real enzymes, but the temperatures at which each one is destroyed are rounded examples, and the exact values depend on salt, calcium and the food itself.',
      ],
      id: [
        'Enzim adalah protein yang mempercepat reaksi kimia dalam makhluk hidup hingga jutaan kali tanpa ikut habis. Setiap enzim memiliki sisi aktif, sebuah kantong yang bentuk dan muatannya cocok dengan satu molekul substrat tertentu; substrat menempel, reaksi terjadi, produk lepas, dan enzim siap bekerja lagi. Bentuk itu hanya dipertahankan oleh ikatan-ikatan lemah antarbagian rantai protein yang terlipat, dan itulah sebabnya enzim sangat peka terhadap lingkungannya. Ubah suhu atau pH terlalu jauh, kantongnya berubah bentuk, substrat tidak lagi cocok, dan reaksi melambat atau berhenti.',
        'Suhu menarik ke dua arah. Pemanasan membuat molekul bergerak lebih cepat, sehingga substrat lebih sering bertemu enzim: kecepatannya kira-kira berlipat dua setiap 10 °C. Namun panas juga melepaskan ikatan-ikatan lemah yang menjaga bentuk protein. Enzim terdenaturasi, dan makin panas makin cepat: pada 50 °C bisa butuh beberapa menit, pada 70 °C hanya hitungan detik. pH bekerja pada muatan asam amino di sisi aktif. Setiap enzim disetel untuk keasaman tempat kerjanya: pepsin mencerna protein di lambung pada pH sekitar 2, sedangkan tripsin mengerjakan tugas yang sama di usus halus pada pH sekitar 8, dan masing-masing hampir tidak berguna di tempat yang lain.',
        'Jadi suhu terbaik bukanlah angka tetap milik suatu enzim. Dalam percobaan satu menit tripsin mencerna paling banyak di dekat 55 sampai 60 °C, karena sudah banyak bekerja sebelum rusak. Dalam percobaan sepuluh menit suhu terbaiknya lebih rendah, di dekat 50 °C. Tubuh kita membutuhkan enzimnya selama berjam-jam atau berhari-hari, dan pada 37 °C enzim cepat sekaligus tahan lama. Itulah sebabnya 37 °C suhu yang baik bagi kita, meskipun bukan puncaknya di dalam tabung reaksi. Dalam simulasi, suhu dan pH dapat diubah setelah waktu diatur; gambar selalu menunjukkan tabung baru yang sejak awal berada dalam keadaan itu.',
        'Kecepatan juga bergantung pada banyaknya substrat. Jika substratnya sedikit, banyak enzim menunggu; jika banyak, hampir semuanya sibuk dan kecepatannya mencapai batas. Inhibitor kompetitif (A) menempati sisi aktif itu sendiri. Dengan substrat yang cukup banyak inhibitor ini kalah bersaing, dan batas itu tercapai lagi. Inhibitor nonkompetitif (B) menempel di tempat lain dan mematikan enzim, sehingga menambah substrat tidak menolong. Simulasi ini sebuah model: nilai pH dan perilaku umumnya sesuai dengan enzim sungguhan, tetapi suhu ketika tiap enzim rusak adalah contoh yang dibulatkan, dan nilai tepatnya bergantung pada garam, kalsium, dan makanannya.',
      ],
    },
    figure: {
      caption: {
        en: 'Left: food that trypsin digests in ten minutes. Warming speeds the reaction up, but above about 50 °C the enzyme is destroyed before it has finished. Right: pepsin (stomach) peaks at pH 2 and trypsin (small intestine) at pH 8; each is nearly inactive in the other\'s environment.',
        id: 'Kiri: makanan yang dicerna tripsin dalam sepuluh menit. Pemanasan mempercepat reaksi, tetapi di atas sekitar 50 °C enzim rusak sebelum selesai bekerja. Kanan: pepsin (lambung) berpuncak pada pH 2 dan tripsin (usus halus) pada pH 8; masing-masing hampir tidak aktif di lingkungan yang lain.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Enzyme activity against temperature and pH', 'Aktivitas enzim terhadap suhu dan pH')}">
  <style>text{font:11px system-ui,sans-serif;fill:currentColor}.s{font-size:10px}.m{fill:none;stroke:currentColor;stroke-width:1.2}</style>
  <text x="30" y="20" font-weight="700">${L('Temperature', 'Suhu')}</text>
  <line x1="30" y1="200" x2="170" y2="200" class="m"/>
  <line x1="30" y1="50" x2="30" y2="200" class="m"/>
  <rect x="104" y="50" width="20" height="150" fill="#ef4444" opacity=".12"/>
  <polyline fill="none" stroke="#3b82f6" stroke-width="2.4" points="30,190.9 32.8,189.5 35.6,188 38.4,186.2 41.2,184.2 44,181.9 46.8,179.3 49.6,176.3 52.4,172.9 55.2,169 58,164.6 60.8,159.6 63.6,154 66.4,147.8 69.2,140.8 72,133 74.8,124.6 77.6,115.5 80.4,105.9 83.2,96.2 86,86.8 88.8,78.4 91.6,71.7 94.4,67 97.2,64.3 100,63.2 102.8,63.5 105.6,67.3 108.4,82.7 111.2,114.2 114,144.6 116.8,165.5 119.6,178.7 122.4,186.8 125.2,191.8 128,194.9 130.8,196.8 133.6,198 136.4,198.7 139.2,199.2 142,199.5 144.8,199.7 147.6,199.8 150.4,199.9 153.2,199.9 156,199.9 158.8,200 161.6,200 164.4,200 167.2,200 170,200"/>
  <line x1="100" y1="62" x2="100" y2="200" stroke="#10b981" stroke-width="1.2" stroke-dasharray="3 3"/>
  <text x="88" y="214" class="s">50 °C</text>
  <text x="28" y="214" class="s">0</text>
  <text x="156" y="214" class="s">100</text>
  <text x="80" y="228" class="s">${L('temperature (°C)', 'suhu (°C)')}</text>
  <text x="34" y="80" class="s">${L('faster', 'lebih cepat')}</text>
  <text x="34" y="92" class="s">${L('collisions ↑', 'tumbukan ↑')}</text>
  <text x="104" y="40" fill="#ef4444" class="s">${L('denatures', 'denaturasi')}</text>
  <text x="126" y="52" fill="#ef4444" class="s">52–66 °C</text>
  <path d="M126 58 L117 58 L117 76" stroke="#ef4444" stroke-width="1.2" fill="none" marker-end="url(#a)"/>
  <text x="2" y="130" class="s" transform="rotate(-90 10 130)">${L('activity', 'aktivitas')}</text>
  <text x="200" y="20" font-weight="700">pH</text>
  <line x1="200" y1="200" x2="340" y2="200" class="m"/>
  <line x1="200" y1="50" x2="200" y2="200" class="m"/>
  <polyline fill="none" stroke="#ef4444" stroke-width="2.4" points="200,184.7 202.5,174.6 205,159.7 207.5,139.7 210,116.4 212.5,93.7 215,75.4 217.5,63.9 220,60 222.5,63.9 225,75.4 227.5,93.7 230,116.4 232.5,139.7 235,159.7 237.5,174.6 240,184.7 242.5,191.1 245,194.9 247.5,197.1 250,198.3 252.5,199.1 255,199.5 257.5,199.7 260,199.8 262.5,199.9 265,199.9 267.5,200 270,200 272.5,200 275,200 277.5,200 280,200 282.5,200 285,200 287.5,200 290,200 292.5,200 295,200 297.5,200 300,200 302.5,200 305,200 307.5,200 310,200 312.5,200 315,200 317.5,200 320,200 322.5,200 325,200 327.5,200 330,200 332.5,200 335,200 337.5,200 340,200"/>
  <polyline fill="none" stroke="#3b82f6" stroke-width="2.4" points="200,200 202.5,200 205,200 207.5,200 210,200 212.5,200 215,200 217.5,200 220,200 222.5,200 225,200 227.5,200 230,200 232.5,199.9 235,199.9 237.5,199.7 240,199.5 242.5,199.2 245,198.5 247.5,197.4 250,195.4 252.5,192.1 255,186.5 257.5,177.5 260,164.2 262.5,146.4 265,125.6 267.5,104.8 270,87.2 272.5,74.2 275,65.9 277.5,61.4 280,60 282.5,61.4 285,65.9 287.5,74.2 290,87.2 292.5,104.8 295,125.6 297.5,146.4 300,164.2 302.5,177.5 305,186.5 307.5,192.1 310,195.4 312.5,197.4 315,198.5 317.5,199.2 320,199.5 322.5,199.7 325,199.9 327.5,199.9 330,200 332.5,200 335,200 337.5,200 340,200"/>
  <text x="200" y="36" fill="#ef4444" class="s">${L('pepsin', 'pepsin')}</text>
  <text x="200" y="48" fill="#ef4444" class="s">${L('stomach, pH 2', 'lambung, pH 2')}</text>
  <text x="276" y="36" fill="#3b82f6" class="s">${L('trypsin', 'tripsin')}</text>
  <text x="276" y="48" fill="#3b82f6" class="s">${L('intestine, pH 8', 'usus, pH 8')}</text>
  <text x="198" y="214" class="s">0</text>
  <text x="216" y="214" class="s">2</text>
  <text x="266" y="214" class="s">7</text>
  <text x="276" y="214" class="s">8</text>
  <text x="330" y="214" class="s">14</text>
  <text x="300" y="228" class="s">pH</text>
  <text x="308" y="84" class="s">${L('wrong pH:', 'pH keliru:')}</text>
  <text x="308" y="96" class="s">${L('charges', 'muatan')}</text>
  <text x="308" y="108" class="s">${L('change', 'berubah')}</text>
  <defs><marker id="a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Enzymes speed up reactions by binding a specific substrate in an active site whose shape depends on the folded protein.',
        'Warming raises the rate until the protein denatures. The best temperature depends on how long the enzyme has to work: short tests give a higher one.',
        'pH changes the charges in the active site, and each enzyme is tuned to the pH of the place it works: pepsin near 2, trypsin near 8.',
        'Denaturation above about 50–60 °C is permanent for most enzymes; cooling only slows them and is reversible.',
        'A competitive inhibitor blocks the active site and can be beaten with more substrate; a non-competitive one binds elsewhere and cannot.',
      ],
      id: [
        'Enzim mempercepat reaksi dengan mengikat substrat tertentu pada sisi aktif yang bentuknya bergantung pada lipatan protein.',
        'Pemanasan menaikkan laju sampai protein terdenaturasi. Suhu terbaiknya bergantung pada lamanya enzim harus bekerja: percobaan singkat memberi suhu yang lebih tinggi.',
        'pH mengubah muatan di sisi aktif, dan setiap enzim disetel untuk pH tempat kerjanya: pepsin di dekat 2, tripsin di dekat 8.',
        'Denaturasi di atas sekitar 50–60 °C bersifat permanen bagi kebanyakan enzim; pendinginan hanya memperlambat dan dapat balik.',
        'Inhibitor kompetitif menyumbat sisi aktif dan dapat dikalahkan dengan lebih banyak substrat; inhibitor nonkompetitif menempel di tempat lain dan tidak dapat dikalahkan.',
      ],
    },
    vocabulary: {
      en: [
        ['Enzyme', 'A protein catalyst that speeds up a specific biochemical reaction without being consumed.'],
        ['Substrate', 'The molecule an enzyme acts on; it binds in the active site and is converted to product.'],
        ['Active site', 'The pocket on an enzyme where the substrate fits; its shape and charge determine what the enzyme can bind.'],
        ['Optimum', 'The temperature or pH at which an enzyme works fastest.'],
        ['Denaturation', 'Loss of a protein\'s folded shape, usually caused by heat or extreme pH, which destroys its activity.'],
        ['Inhibitor', 'A molecule that reduces enzyme activity, either by blocking the active site (competitive) or by binding elsewhere and distorting it (non-competitive).'],
        ['Catalyst', 'A substance that lowers the activation energy of a reaction and so speeds it up, remaining unchanged at the end.'],
      ],
      id: [
        ['Enzim', 'Katalis protein yang mempercepat reaksi biokimia tertentu tanpa ikut habis.'],
        ['Substrat', 'Molekul yang digarap enzim; menempel pada sisi aktif dan diubah menjadi produk.'],
        ['Sisi aktif', 'Kantong pada enzim tempat substrat cocok menempel; bentuk dan muatannya menentukan apa yang dapat diikat enzim.'],
        ['Optimum', 'Suhu atau pH tempat enzim bekerja paling cepat.'],
        ['Denaturasi', 'Hilangnya bentuk lipatan protein, biasanya karena panas atau pH ekstrem, yang memusnahkan aktivitasnya.'],
        ['Inhibitor', 'Molekul yang menurunkan aktivitas enzim, dengan menyumbat sisi aktif (kompetitif) atau menempel di tempat lain dan mengubah bentuknya (nonkompetitif).'],
        ['Katalis', 'Zat yang menurunkan energi aktivasi reaksi sehingga mempercepatnya, dan tetap tidak berubah pada akhir reaksi.'],
      ],
    },
    misconceptions: {
      en: [
        ['Enzymes are used up in the reaction.', 'An enzyme releases its product and binds a new substrate, cycling thousands of times per second. Only its shape matters, and that is unchanged by the reaction.'],
        ['Cold denatures enzymes just as heat does.', 'Cold only slows molecular motion, and activity returns on warming. Heat beyond the optimum breaks the bonds that hold the fold and is usually permanent. In the lab, trypsin that lay in ice water works normally at 37 °C; boiled trypsin does nothing.'],
        ['The optimum pH for all enzymes is 7, because that is neutral.', 'The optimum matches the enzyme\'s workplace. Pepsin works best around pH 2 in the stomach and would be inactive at pH 7; trypsin prefers the alkaline small intestine.'],
        ['Hotter is always faster for an enzyme reaction.', 'Only up to the optimum. Beyond it the enzyme is destroyed faster than it works. Our cells also cannot bear heat for long: a body temperature above about 41 °C is dangerous.'],
      ],
      id: [
        ['Enzim ikut habis dalam reaksi.', 'Enzim melepaskan produknya dan mengikat substrat baru, berputar ribuan kali per detik. Hanya bentuknya yang penting, dan bentuk itu tidak berubah oleh reaksi.'],
        ['Dingin mendenaturasi enzim seperti halnya panas.', 'Dingin hanya memperlambat gerak molekul, dan aktivitas pulih saat dihangatkan. Panas yang melampaui optimum memutus ikatan yang menjaga lipatan dan biasanya permanen. Dalam percobaan, tripsin yang disimpan di air es bekerja normal pada 37 °C; tripsin yang direbus tidak bekerja sama sekali.'],
        ['pH optimum semua enzim adalah 7, karena itu netral.', 'Optimum menyesuaikan tempat kerja enzim. Pepsin bekerja paling baik sekitar pH 2 di lambung dan akan tidak aktif pada pH 7; tripsin menyukai usus halus yang basa.'],
        ['Semakin panas selalu semakin cepat untuk reaksi enzim.', 'Hanya sampai optimum. Di atasnya enzim lebih cepat rusak daripada bekerja. Sel kita juga tidak tahan panas terlalu lama: suhu tubuh di atas sekitar 41 °C berbahaya.'],
      ],
    },
    realWorld: {
      en: [
        'Biological washing powders contain proteases that work best near pH 9 and stay active in warm, soapy water. In a boil wash even they are destroyed.',
        'Cooking an egg turns the clear white opaque because heat denatures its proteins; the same thing happens to enzymes above their optimum.',
        'The PCR test used to detect viruses relies on Taq polymerase, an enzyme from hot-spring bacteria that survives the 95 °C steps that would destroy human enzymes.',
        'Lactose-intolerant people lack enough lactase in the small intestine, so milk sugar passes undigested to the colon; lactase tablets supply the missing enzyme.',
      ],
      id: [
        'Deterjen biologis mengandung protease yang bekerja paling baik di dekat pH 9 dan tetap aktif dalam air sabun yang hangat. Jika cucian direbus, enzim ini pun rusak.',
        'Memasak telur mengubah putih telur yang bening menjadi putih buram karena panas mendenaturasi proteinnya; hal yang sama terjadi pada enzim di atas optimumnya.',
        'Tes PCR untuk mendeteksi virus mengandalkan polimerase Taq, enzim dari bakteri sumber air panas yang bertahan pada tahap 95 °C yang akan merusak enzim manusia.',
        'Orang dengan intoleransi laktosa kekurangan laktase di usus halus, sehingga gula susu lewat tanpa tercerna ke usus besar; tablet laktase memasok enzim yang kurang itu.',
      ],
    },
    questions: {
      en: [
        { q: 'Trypsin digests 70.7% of the food in 10 minutes at 37 °C and pH 8. What would you see with pepsin in the same tube, and what does this say about the way of food through the body?', a: 'Nothing would be digested, because pepsin works only in acid, near pH 2. Food first meets pepsin in the acidic stomach; in the small intestine, at pH about 8, trypsin takes over.' },
        { q: 'A tube with trypsin stands at 60 °C. After 1 minute 25.7% of the food is digested, after 10 minutes only 39.6%. Explain why it is not ten times as much.', a: 'At 60 °C the enzyme works fast but is destroyed within a few minutes. Nearly all the work is done at the beginning; after that only unfolded enzyme is left.' },
        { q: 'With 4 mmol/L of food, inhibitors A and B lower the product equally, to 20 µmol/L. How can you tell them apart with one more measurement?', a: 'Add much more food. With 40 mmol/L the product rises to 71 with A, because food pushes A out of the active site, but only to 36 with B, which binds elsewhere.' },
      ],
      id: [
        { q: 'Tripsin mencerna 70,7% makanan dalam 10 menit pada 37 °C dan pH 8. Apa yang akan kamu lihat dengan pepsin di tabung yang sama, dan apa artinya bagi perjalanan makanan di tubuh?', a: 'Tidak ada yang tercerna, karena pepsin hanya bekerja dalam asam, di dekat pH 2. Makanan mula-mula bertemu pepsin di lambung yang asam; di usus halus, pada pH sekitar 8, tripsin mengambil alih.' },
        { q: 'Tabung berisi tripsin didiamkan pada 60 °C. Setelah 1 menit 25,7% makanan tercerna, setelah 10 menit hanya 39,6%. Jelaskan mengapa tidak sepuluh kali lipat.', a: 'Pada 60 °C enzim bekerja cepat tetapi rusak dalam beberapa menit. Hampir semua pekerjaan terjadi di awal; setelah itu yang tersisa hanya enzim yang terurai.' },
        { q: 'Dengan 4 mmol/L makanan, inhibitor A dan B menurunkan hasil sama besar, menjadi 20 µmol/L. Bagaimana membedakannya dengan satu pengukuran lagi?', a: 'Tambahkan jauh lebih banyak makanan. Dengan 40 mmol/L hasilnya naik menjadi 71 pada A, karena makanan mendesak A keluar dari sisi aktif, tetapi hanya 36 pada B, yang menempel di tempat lain.' },
      ],
    },
    quiz: {
      en: [
        { q: 'In the test of 10 minutes trypsin did best near 50 °C, in the test of 1 minute at a higher temperature. Why?', options: [
          { text: 'In one minute the tube does not become hot', why: 'The tube has its temperature from the start.' },
          { text: 'In one minute only part of the enzyme is destroyed, and the rest works very fast', why: 'In ten minutes nearly all of it is lost at 60 °C.', right: true },
          { text: 'The enzyme gets used to heat', why: 'A protein does not learn. It keeps its shape or loses it.' },
        ] },
        { q: 'Milk stays fresh longer in the fridge, and boiled milk also keeps longer. What happens to the enzymes of the bacteria?', options: [
          { text: 'Both cold and boiling destroy them', why: 'Cooled trypsin worked again at 37 °C.' },
          { text: 'Cold destroys them, boiling slows them', why: 'It is the other way round.' },
          { text: 'Cold slows them, boiling destroys them', why: 'That is why milk from the fridge turns sour once it stands in the warm.', right: true },
        ] },
        { q: 'A medicine slows an enzyme. With ten times as much substrate the enzyme is almost as fast as without the medicine. What does the medicine do?', options: [
          { text: 'It competes for the active site, like A', why: 'Enough substrate wins the race.', right: true },
          { text: 'It switches the enzyme off from another place, like B', why: 'Then the speed would stay low: with B 36 instead of 91 µmol/L at 40 mmol/L.' },
          { text: 'It destroys the enzyme', why: 'A destroyed enzyme does not come back with more substrate.' },
        ] },
      ],
      id: [
        { q: 'Dalam percobaan 10 menit tripsin paling baik di dekat 50 °C, dalam percobaan 1 menit pada suhu yang lebih tinggi. Mengapa?', options: [
          { text: 'Dalam satu menit tabungnya belum panas', why: 'Tabung sudah bersuhu itu sejak awal.' },
          { text: 'Dalam satu menit baru sebagian enzim yang rusak, dan sisanya bekerja sangat cepat', why: 'Dalam sepuluh menit hampir semuanya rusak pada 60 °C.', right: true },
          { text: 'Enzimnya terbiasa dengan panas', why: 'Protein tidak belajar. Bentuknya bertahan atau hilang.' },
        ] },
        { q: 'Susu lebih awet di kulkas, dan susu yang direbus juga lebih awet. Apa yang terjadi pada enzim bakterinya?', options: [
          { text: 'Dingin maupun perebusan merusaknya', why: 'Tripsin yang didinginkan bekerja lagi pada 37 °C.' },
          { text: 'Dingin merusaknya, perebusan memperlambatnya', why: 'Justru sebaliknya.' },
          { text: 'Dingin memperlambatnya, perebusan merusaknya', why: 'Karena itu susu dari kulkas menjadi asam jika dibiarkan di tempat hangat.', right: true },
        ] },
        { q: 'Suatu obat memperlambat enzim. Dengan substrat sepuluh kali lebih banyak, enzim hampir secepat tanpa obat. Apa yang dilakukan obat itu?', options: [
          { text: 'Bersaing memperebutkan sisi aktif, seperti A', why: 'Substrat yang cukup banyak memenangkan persaingan.', right: true },
          { text: 'Mematikan enzim dari tempat lain, seperti B', why: 'Jika begitu kecepatannya tetap rendah: dengan B 36, bukan 91 µmol/L, pada 40 mmol/L.' },
          { text: 'Merusak enzimnya', why: 'Enzim yang rusak tidak pulih dengan menambah substrat.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils separate two effects of heat, faster work and faster destruction, and recognise inhibitors by an experiment.',
        time: '60 to 80 minutes',
        before: 'Show the real thing: fresh pineapple or papaya on gelatine makes it liquid, boiled fruit does not. Ask what boiling has changed.',
        during: 'Half of the class records the 1-minute series, the other half the 10-minute series; the disagreement about “the best temperature” is the point of the lesson. School books often name 37 °C as the optimum: discuss why.',
        after: 'Let pupils write a rule for washing clothes with enzyme powder: which temperature, how long, and why.',
        answers: [
          'Trypsin at 0, 20, 37, 50, 60, 80 °C. 1 minute: 0.7, 2.6, 8.5, 20.1, 25.7, 0.4%. 10 minutes: 6.5, 25.3, 70.7, 97.7, 39.6, 0.4%. Best of these: 60 °C and 50 °C.',
          'After ice water 39.7%, the same as fresh. After boiling water 0%. Cold only slows; heat destroys.',
          'Best pH: pepsin 2, trypsin 8, amylase 7. Pepsin does nothing at pH 8, so the intestine needs its own enzyme.',
          'X: best at pH 9.5, and after 10 minutes at 60 °C still 38.7 instead of 39.7%. It comes from washing powder.',
          'Without inhibitor at 1, 4, 16, 40 mmol/L: 20.0, 50.0, 80.0, 90.9 µmol/L. A and B both give 20.0 at 4 mmol/L; at 40 A gives 71.4, B only 36.4. A can be beaten with more food.',
          'Try this 1: after a little less than 4 minutes. Try this 2: 70.7% and 0%. Try this 3: 16 mmol/L with A, 4 mmol/L without.',
        ],
        listen: '“The enzyme dies.” An enzyme is a molecule, not a living thing: it loses its shape.',
        oneDevice: 'Collect a guess for every temperature on the board, then measure and draw both curves in two colours.',
      },
      id: {
        goal: 'Siswa memisahkan dua pengaruh panas, kerja yang lebih cepat dan kerusakan yang lebih cepat, serta mengenali inhibitor lewat percobaan.',
        time: '60 sampai 80 menit',
        before: 'Tunjukkan yang sebenarnya: nanas atau pepaya segar di atas agar-agar gelatin membuatnya cair, buah yang direbus tidak. Tanyakan apa yang berubah karena perebusan.',
        during: 'Separuh kelas mencatat rangkaian 1 menit, separuh lagi rangkaian 10 menit; perbedaan pendapat tentang “suhu terbaik” adalah inti pelajaran. Buku sekolah sering menyebut 37 °C sebagai optimum: bahaslah mengapa.',
        after: 'Minta siswa menulis aturan mencuci pakaian dengan deterjen berenzim: suhu berapa, berapa lama, dan mengapa.',
        answers: [
          'Tripsin pada 0, 20, 37, 50, 60, 80 °C. 1 menit: 0,7; 2,6; 8,5; 20,1; 25,7; 0,4%. 10 menit: 6,5; 25,3; 70,7; 97,7; 39,6; 0,4%. Yang terbaik di antaranya: 60 °C dan 50 °C.',
          'Setelah air es 39,7%, sama dengan yang segar. Setelah air mendidih 0%. Dingin hanya memperlambat; panas merusak.',
          'pH terbaik: pepsin 2, tripsin 8, amilase 7. Pepsin tidak bekerja pada pH 8, sehingga usus membutuhkan enzimnya sendiri.',
          'X: terbaik pada pH 9,5, dan setelah 10 menit pada 60 °C masih 38,7, bukan 39,7%. Asalnya dari deterjen.',
          'Tanpa inhibitor pada 1, 4, 16, 40 mmol/L: 20,0; 50,0; 80,0; 90,9 µmol/L. A dan B sama-sama memberi 20,0 pada 4 mmol/L; pada 40 A memberi 71,4, B hanya 36,4. A dapat dikalahkan dengan lebih banyak makanan.',
          'Coba ini 1: setelah sedikit kurang dari 4 menit. Coba ini 2: 70,7% dan 0%. Coba ini 3: 16 mmol/L dengan A, 4 mmol/L tanpa A.',
        ],
        listen: '“Enzimnya mati.” Enzim adalah molekul, bukan makhluk hidup: enzim kehilangan bentuknya.',
        oneDevice: 'Kumpulkan tebakan untuk setiap suhu di papan tulis, lalu ukur dan gambar kedua kurva dengan dua warna.',
      },
    },
  },
};
