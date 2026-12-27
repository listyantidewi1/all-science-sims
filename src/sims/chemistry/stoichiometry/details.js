// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Find from masses how much of one substance reacts with another.',
      'Turn grams into moles and compare them with the numbers in the equation.',
      'Predict what runs out first and how much product forms.',
    ],
    id: [
      'Mencari dari massa berapa banyak suatu zat bereaksi dengan zat lain.',
      'Mengubah gram menjadi mol dan membandingkannya dengan angka dalam persamaan reaksi.',
      'Meramalkan mana yang habis lebih dulu dan berapa produk yang terbentuk.',
    ],
  },
  tryThis: {
    en: [
      'How much oxygen burns 8 g of methane so that almost nothing is left over?',
      'Burn 20 g of magnesium, of aluminium and of X, each with 60 g of oxygen. Which one takes up the most oxygen?',
      'Make about 40 g of magnesium oxide with nothing left over. Which masses do you need?',
    ],
    id: [
      'Berapa oksigen yang membakar 8 g metana sehingga hampir tidak ada yang tersisa?',
      'Bakar 20 g magnesium, aluminium, dan X, masing-masing dengan 60 g oksigen. Mana yang mengambil oksigen paling banyak?',
      'Buat sekitar 40 g magnesium oksida tanpa sisa. Massa berapa yang kamu perlukan?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'A balanced chemical equation is a recipe that counts particles, not grams. CH₄ + 2 O₂ → CO₂ + 2 H₂O says that one molecule of methane reacts with two molecules of oxygen. Because molecules cannot be counted one by one, chemists count them in moles: one mole is 6.022 × 10²³ particles, and the molar mass M (in g/mol) tells you how many grams one mole of a substance weighs. Dividing a mass by the molar mass, n = m / M, converts a quantity you can weigh into a number of particles you can compare with the equation.',
        'When the amounts you have do not match the recipe, one reactant runs out first. If you have ten slices of bread and three slices of cheese, you can only make three sandwiches: the cheese limits. In chemistry the test is to divide the moles of each reactant by its coefficient in the equation; the reactant with the smallest result is the limiting reagent. Every other reactant is in excess, and some of it is still there when the reaction stops. The amount of product is fixed entirely by the limiting reagent.',
        'In the simulation you burn a metal or methane in a closed jar and weigh everything afterwards. The dashed outlines show what you put in, the filled bars what is there now. The mass of the whole jar never changes, because nothing gets in or out. The table tells you what is left over, so you can find out what was used up: mass before − mass after. Turn that into moles and the numbers of the equation appear. With the bars set to moles you can check your calculation: the bars then shrink in step with the coefficients.',
        'The sim assumes that the reaction runs until one substance is completely used up and that nothing is lost. This is a good picture of a burning metal. Other reactions stop earlier at equilibrium (as in the Haber process), lose product during separation or have side reactions, so the actual yield is lower; chemists report percent yield = actual ÷ theoretical × 100%. Real magnesium burnt in air also reacts a little with nitrogen; the jar here holds only oxygen. Reaction speed, heat and pressure are left out. A metal burning in pure oxygen is dangerous and should only be shown by a teacher with very small amounts.',
      ],
      id: [
        'Persamaan reaksi yang setara adalah resep yang menghitung partikel, bukan gram. CH₄ + 2 O₂ → CO₂ + 2 H₂O berarti satu molekul metana bereaksi dengan dua molekul oksigen. Karena molekul tidak bisa dihitung satu per satu, kimiawan menghitungnya dalam mol: satu mol berisi 6,022 × 10²³ partikel, dan massa molar M (dalam g/mol) menyatakan berapa gram massa satu mol zat. Membagi massa dengan massa molar, n = m / M, mengubah jumlah yang bisa ditimbang menjadi jumlah partikel yang bisa dibandingkan dengan persamaan reaksi.',
        'Jika jumlah yang kamu miliki tidak sesuai resep, salah satu pereaksi akan habis lebih dulu. Dengan sepuluh lembar roti dan tiga lembar keju, kamu hanya bisa membuat tiga roti isi: kejunya yang membatasi. Dalam kimia, caranya adalah membagi mol tiap pereaksi dengan koefisiennya dalam persamaan; pereaksi dengan hasil bagi terkecil adalah pereaksi pembatas. Pereaksi lainnya berlebih, dan sebagian masih tersisa ketika reaksi berhenti. Jumlah produk sepenuhnya ditentukan oleh pereaksi pembatas.',
        'Di simulasi kamu membakar logam atau metana di wadah tertutup dan menimbang semuanya sesudahnya. Garis putus-putus menunjukkan yang kamu masukkan, batang berwarna menunjukkan yang ada sekarang. Massa seluruh wadah tidak pernah berubah, karena tidak ada yang masuk atau keluar. Tabel memberi tahu yang tersisa, sehingga kamu bisa mencari yang terpakai: massa sebelum − massa sesudah. Ubah menjadi mol, dan angka-angka dalam persamaan reaksi pun muncul. Jika batang diatur ke mol, kamu bisa memeriksa hitunganmu: batangnya menyusut sesuai koefisien.',
        'Simulasi menganggap reaksi berjalan sampai salah satu zat habis dan tidak ada yang hilang. Ini gambaran yang baik untuk logam yang terbakar. Reaksi lain berhenti lebih awal pada kesetimbangan (seperti proses Haber), kehilangan produk saat pemisahan, atau memiliki reaksi samping, sehingga hasil nyatanya lebih rendah; kimiawan melaporkan persen hasil = hasil nyata ÷ hasil teoretis × 100%. Magnesium sungguhan yang dibakar di udara juga sedikit bereaksi dengan nitrogen; wadah di sini hanya berisi oksigen. Kecepatan reaksi, panas, dan tekanan diabaikan. Logam yang terbakar dalam oksigen murni berbahaya dan hanya boleh ditunjukkan guru dengan jumlah sangat kecil.',
      ],
    },
    figure: {
      caption: {
        en: 'Worked example: 10 g CH₄ and 30 g O₂. Each mass is converted to moles, divided by its coefficient, and the smaller value (O₂) sets the yield. Mass is conserved: 10 + 30 = 20.6 + 16.9 + 2.5.',
        id: 'Contoh perhitungan: 10 g CH₄ dan 30 g O₂. Tiap massa diubah ke mol, dibagi koefisiennya, dan nilai yang lebih kecil (O₂) menentukan hasil. Massa kekal: 10 + 30 = 20,6 + 16,9 + 2,5.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const d = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Mole-ratio worked example', 'Contoh perhitungan rasio mol')}">
  <style>text{font:11px system-ui,sans-serif;fill:currentColor}.b{font-weight:700}.s{font-size:9.5px;opacity:.75}.box{fill:none;stroke:currentColor;stroke-width:1;opacity:.5}.ar{stroke:currentColor;stroke-width:1.2;fill:none;opacity:.6}</style>
  <text x="180" y="16" text-anchor="middle" class="b">CH₄ + 2 O₂ → CO₂ + 2 H₂O</text>
  <rect x="10" y="30" width="105" height="60" rx="6" class="box"/>
  <text x="62" y="46" text-anchor="middle" class="b" fill="#3b82f6">CH₄  10 g</text>
  <text x="62" y="62" text-anchor="middle">÷ 16.04 g/mol</text>
  <text x="62" y="80" text-anchor="middle">= ${d('0.623 mol', '0,623 mol')}</text>
  <rect x="10" y="150" width="105" height="60" rx="6" class="box" stroke="#ef4444" style="opacity:1"/>
  <text x="62" y="166" text-anchor="middle" class="b" fill="#10b981">O₂  30 g</text>
  <text x="62" y="182" text-anchor="middle">÷ 32.00 g/mol</text>
  <text x="62" y="200" text-anchor="middle">= ${d('0.938 mol', '0,938 mol')}</text>
  <path d="M115 60 L140 60" class="ar" marker-end="url(#m)"/>
  <path d="M115 180 L140 180" class="ar" marker-end="url(#m)"/>
  <text x="150" y="52" class="s">${L('÷ coefficient 1', '÷ koefisien 1')}</text>
  <text x="150" y="66" class="b">${d('0.623', '0,623')}</text>
  <text x="150" y="172" class="s">${L('÷ coefficient 2', '÷ koefisien 2')}</text>
  <text x="150" y="186" class="b" fill="#ef4444">${d('0.469', '0,469')}  ←</text>
  <text x="150" y="200" class="s" fill="#ef4444">${L('smallest: limiting', 'terkecil: pembatas')}</text>
  <text x="150" y="80" class="s" fill="#10b981">${L('leftover 0.155 mol = 2.5 g', 'sisa 0,155 mol = 2,5 g')}</text>
  <path d="M215 180 L240 180 L240 120 L255 120" class="ar" marker-end="url(#m)"/>
  <rect x="258" y="92" width="94" height="56" rx="6" class="box" stroke="#f59e0b" style="opacity:1"/>
  <text x="305" y="108" text-anchor="middle" class="b" fill="#f59e0b">CO₂</text>
  <text x="305" y="122" text-anchor="middle" class="s">1 × ${d('0.469', '0,469')} mol</text>
  <text x="305" y="138" text-anchor="middle">× 44.01 = ${d('20.6 g', '20,6 g')}</text>
  <rect x="258" y="158" width="94" height="56" rx="6" class="box" stroke="#8b5cf6" style="opacity:1"/>
  <text x="305" y="174" text-anchor="middle" class="b" fill="#8b5cf6">H₂O</text>
  <text x="305" y="188" text-anchor="middle" class="s">2 × ${d('0.469', '0,469')} mol</text>
  <text x="305" y="204" text-anchor="middle">× 18.02 = ${d('16.9 g', '16,9 g')}</text>
  <path d="M240 150 L240 186 L255 186" class="ar" marker-end="url(#m)"/>
  <text x="180" y="232" text-anchor="middle" class="s">${L('grams → moles → ÷ coefficient → smallest wins → × coefficient → × M → grams', 'gram → mol → ÷ koefisien → terkecil menang → × koefisien → × M → gram')}</text>
  <defs><marker id="m" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Coefficients in a balanced equation are ratios of moles (particles), never ratios of grams.',
        'Moles = mass ÷ molar mass; this conversion is the bridge between the balance and the equation.',
        'The limiting reagent is the one with the smallest value of moles ÷ coefficient, not the smallest mass or fewest moles.',
        'Theoretical yield is calculated from the limiting reagent alone; the excess reactant is partly left over.',
        'Mass is conserved: reactants consumed plus leftover excess equals reactants added, and consumed mass equals product mass.',
      ],
      id: [
        'Koefisien dalam persamaan setara adalah perbandingan mol (partikel), bukan perbandingan gram.',
        'Mol = massa ÷ massa molar; konversi ini adalah jembatan antara timbangan dan persamaan reaksi.',
        'Pereaksi pembatas adalah yang nilai mol ÷ koefisiennya terkecil, bukan yang massanya terkecil atau molnya paling sedikit.',
        'Hasil teoretis dihitung hanya dari pereaksi pembatas; pereaksi berlebih sebagian tersisa.',
        'Massa kekal: pereaksi yang terpakai ditambah sisa berlebih sama dengan pereaksi yang dimasukkan, dan massa yang terpakai sama dengan massa produk.',
      ],
    },
    vocabulary: {
      en: [
        ['Mole (mol)', 'The chemist\'s counting unit: 6.022 × 10²³ particles.'],
        ['Molar mass (M)', 'Mass of one mole of a substance, in g/mol; the sum of the atomic masses in the formula.'],
        ['Stoichiometric coefficient', 'The number in front of a formula in a balanced equation; it gives the mole ratio.'],
        ['Limiting reagent', 'The reactant that is used up first and therefore decides how much product can form.'],
        ['Excess reactant', 'A reactant that is present in more than the required amount; some remains after the reaction.'],
        ['Theoretical yield', 'The maximum mass of product predicted from the limiting reagent, assuming complete reaction.'],
        ['Percent yield', 'Actual yield ÷ theoretical yield × 100%; a measure of how efficient a real reaction was.'],
      ],
      id: [
        ['Mol', 'Satuan hitung kimiawan: 6,022 × 10²³ partikel.'],
        ['Massa molar (M)', 'Massa satu mol zat, dalam g/mol; jumlah massa atom dalam rumus kimianya.'],
        ['Koefisien stoikiometri', 'Angka di depan rumus dalam persamaan setara; menyatakan perbandingan mol.'],
        ['Pereaksi pembatas', 'Pereaksi yang habis lebih dulu sehingga menentukan banyaknya produk yang dapat terbentuk.'],
        ['Pereaksi berlebih', 'Pereaksi yang jumlahnya melebihi kebutuhan; sebagian tersisa setelah reaksi.'],
        ['Hasil teoretis', 'Massa produk maksimum yang diprediksi dari pereaksi pembatas, dengan anggapan reaksi tuntas.'],
        ['Persen hasil', 'Hasil nyata ÷ hasil teoretis × 100%; ukuran efisiensi reaksi yang sesungguhnya.'],
      ],
    },
    misconceptions: {
      en: [
        ['The reactant with the smaller mass is the limiting reagent.', 'Mass alone says nothing. With 10 g of CH₄ and 30 g of O₂, the oxygen has three times the mass of 10 g of CH₄, yet O₂ is limiting, because each CH₄ needs two O₂ and O₂ molecules are twice as heavy.'],
        ['The reactant with fewer moles is the limiting reagent.', 'You must divide by the coefficient first. In N₂ + 3 H₂ → 2 NH₃, 1 mol N₂ with 2 mol H₂ has more moles of H₂, but 2 ÷ 3 is smaller than 1 ÷ 1, so H₂ limits.'],
        ['The mass of product equals the total mass of reactants you put in.', 'Mass is conserved, but part of the excess reactant is left over unreacted. Product mass equals the mass of reactants actually consumed.'],
        ['Coefficients tell you how many grams to mix.', 'They give mole ratios. 2 Mg + O₂ needs 2 mol Mg (48.6 g) for 1 mol O₂ (32.0 g), nothing like a 2:1 ratio by mass.'],
      ],
      id: [
        ['Pereaksi dengan massa lebih kecil adalah pereaksi pembatas.', 'Massa saja tidak menentukan. Jika 10 g CH₄ dibakar dengan 30 g O₂, massa oksigennya tiga kali massa CH₄, tetapi O₂ justru pembatas, karena tiap CH₄ membutuhkan dua O₂ dan molekul O₂ dua kali lebih berat.'],
        ['Pereaksi dengan mol lebih sedikit adalah pereaksi pembatas.', 'Harus dibagi koefisien dulu. Pada N₂ + 3 H₂ → 2 NH₃, 1 mol N₂ dengan 2 mol H₂ memiliki mol H₂ lebih banyak, tetapi 2 ÷ 3 lebih kecil daripada 1 ÷ 1, sehingga H₂ yang membatasi.'],
        ['Massa produk sama dengan total massa pereaksi yang dimasukkan.', 'Massa memang kekal, tetapi sebagian pereaksi berlebih tersisa tanpa bereaksi. Massa produk sama dengan massa pereaksi yang benar-benar terpakai.'],
        ['Koefisien menyatakan berapa gram yang harus dicampur.', 'Koefisien menyatakan perbandingan mol. 2 Mg + O₂ membutuhkan 2 mol Mg (48,6 g) untuk 1 mol O₂ (32,0 g), sama sekali bukan perbandingan massa 2:1.'],
      ],
    },
    realWorld: {
      en: [
        'A petrol engine is tuned to the stoichiometric air-fuel ratio of about 14.7 kg of air per kilogram of fuel; too little air leaves unburnt fuel, too much wastes power.',
        'In the Haber process, nitrogen and hydrogen are fed in the 1:3 mole ratio so that neither is wasted, and unreacted gas is recycled because the reaction does not go to completion.',
        'Pharmaceutical chemists deliberately make the cheap reagent the excess one, so that the expensive reagent is the limiting one and none of it is wasted.',
        'Car airbags inflate from a measured mass of sodium azide; stoichiometry fixes exactly how many litres of nitrogen gas it produces.',
      ],
      id: [
        'Mesin bensin disetel pada perbandingan udara-bahan bakar stoikiometrik sekitar 14,7 kg udara per kilogram bahan bakar; udara terlalu sedikit menyisakan bahan bakar tak terbakar, terlalu banyak membuang tenaga.',
        'Pada proses Haber, nitrogen dan hidrogen dimasukkan dengan perbandingan mol 1:3 agar tidak ada yang terbuang, dan gas yang belum bereaksi didaur ulang karena reaksinya tidak berlangsung tuntas.',
        'Kimiawan farmasi sengaja menjadikan pereaksi yang murah sebagai pereaksi berlebih, sehingga pereaksi yang mahal menjadi pembatas dan tidak ada yang terbuang.',
        'Kantung udara mobil mengembang dari massa natrium azida yang terukur; stoikiometri menentukan tepat berapa liter gas nitrogen yang dihasilkan.',
      ],
    },
    questions: {
      en: [
        { q: 'You set CH₄ = 10.0 g and O₂ = 10.0 g. Which reactant is limiting, and how many grams of CO₂ form?', a: 'CH₄: 10 ÷ 16.04 = 0.623 mol, ÷ 1 = 0.623. O₂: 10 ÷ 32.00 = 0.3125 mol, ÷ 2 = 0.156. O₂ is limiting. CO₂ moles = 1 × 0.156 = 0.156 mol, mass = 0.156 × 44.01 ≈ 6.9 g.' },
        { q: 'In the magnesium reaction you burn 24.3 g Mg (1.00 mol) in 32.0 g O₂ (1.00 mol). Which is limiting, how much MgO forms, and what is left over?', a: 'Mg: 1.00 ÷ 2 = 0.50; O₂: 1.00 ÷ 1 = 1.00, so Mg is limiting even though the moles are equal. MgO = 2 × 0.50 = 1.00 mol = 40.3 g. Only 0.50 mol O₂ (16.0 g) is consumed, so 16.0 g O₂ is left over. Check: 24.3 + 16.0 = 40.3 g.' },
        { q: 'Keep CH₄ at 10 g and slide O₂ from 10 g up to 60 g. Why does the CO₂ yield stop rising at a certain point, and where is that point?', a: 'While O₂ is limiting, more O₂ means more product. Once there is enough O₂ for all the CH₄, CH₄ becomes limiting and extra O₂ only adds to the leftover. That happens at 0.623 mol CH₄ × 2 × 32.00 g/mol ≈ 39.9 g of O₂, where the yield levels off at 0.623 × 44.01 ≈ 27.4 g CO₂.' },
      ],
      id: [
        { q: 'Kamu mengatur CH₄ = 10,0 g dan O₂ = 10,0 g. Pereaksi mana yang membatasi, dan berapa gram CO₂ yang terbentuk?', a: 'CH₄: 10 ÷ 16,04 = 0,623 mol, ÷ 1 = 0,623. O₂: 10 ÷ 32,00 = 0,3125 mol, ÷ 2 = 0,156. O₂ adalah pembatas. Mol CO₂ = 1 × 0,156 = 0,156 mol, massanya 0,156 × 44,01 ≈ 6,9 g.' },
        { q: 'Pada reaksi magnesium kamu membakar 24,3 g Mg (1,00 mol) dalam 32,0 g O₂ (1,00 mol). Mana yang membatasi, berapa MgO yang terbentuk, dan apa yang tersisa?', a: 'Mg: 1,00 ÷ 2 = 0,50; O₂: 1,00 ÷ 1 = 1,00, jadi Mg yang membatasi walaupun molnya sama. MgO = 2 × 0,50 = 1,00 mol = 40,3 g. Hanya 0,50 mol O₂ (16,0 g) yang terpakai, sehingga 16,0 g O₂ tersisa. Cek: 24,3 + 16,0 = 40,3 g.' },
        { q: 'Pertahankan CH₄ pada 10 g dan geser O₂ dari 10 g sampai 60 g. Mengapa hasil CO₂ berhenti naik pada titik tertentu, dan di mana titik itu?', a: 'Selama O₂ menjadi pembatas, lebih banyak O₂ berarti lebih banyak produk. Setelah O₂ cukup untuk semua CH₄, CH₄ menjadi pembatas dan O₂ tambahan hanya menambah sisa. Itu terjadi pada 0,623 mol CH₄ × 2 × 32,00 g/mol ≈ 39,9 g O₂, ketika hasil mendatar di 0,623 × 44,01 ≈ 27,4 g CO₂.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Burn 24 g of magnesium with 32 g of oxygen. How much oxygen is used up?', options: [
          { text: '15.8 g', why: 'Yes. 32 g − 16.2 g that is left over.', right: true },
          { text: '16.2 g', why: 'That is what is left over.' },
          { text: '12 g, because the equation says 2 to 1', why: 'The numbers count particles, not grams.' },
        ] },
        { q: '20 g of methane burns with 20 g of oxygen. What runs out first?', options: [
          { text: 'Both together, because the masses are equal', why: 'Try it: 15 g of one of them are left.' },
          { text: 'Methane, because it is the fuel', why: 'Being the fuel does not decide this. Divide moles by the coefficient.' },
          { text: 'Oxygen', why: 'Yes. 20 g of methane would need 80 g.', right: true },
        ] },
        { q: 'Steel wool is weighed, burnt in air and weighed again. The scale shows more. Why?', options: [
          { text: 'Fire adds mass', why: 'What was added is a substance, not fire.' },
          { text: 'Oxygen from the air has joined the iron', why: 'Yes. In a closed jar the total would not change.', right: true },
          { text: 'Hot iron is heavier', why: 'It weighs the same hot or cold.' },
        ] },
      ],
      id: [
        { q: 'Bakar 24 g magnesium dengan 32 g oksigen. Berapa oksigen yang terpakai?', options: [
          { text: '15,8 g', why: 'Benar. 32 g − 16,2 g yang tersisa.', right: true },
          { text: '16,2 g', why: 'Itu yang tersisa.' },
          { text: '12 g, karena persamaannya berkata 2 banding 1', why: 'Angkanya menghitung partikel, bukan gram.' },
        ] },
        { q: '20 g metana dibakar dengan 20 g oksigen. Mana yang habis lebih dulu?', options: [
          { text: 'Keduanya bersamaan, karena massanya sama', why: 'Cobalah: 15 g dari salah satunya tersisa.' },
          { text: 'Metana, karena metana bahan bakarnya', why: 'Bukan itu yang menentukan. Bagi mol dengan koefisiennya.' },
          { text: 'Oksigen', why: 'Benar. 20 g metana memerlukan 80 g.', right: true },
        ] },
        { q: 'Sabut baja ditimbang, dibakar di udara, lalu ditimbang lagi. Timbangan menunjukkan lebih besar. Mengapa?', options: [
          { text: 'Api menambah massa', why: 'Yang ditambahkan adalah zat, bukan api.' },
          { text: 'Oksigen dari udara bergabung dengan besi', why: 'Benar. Di wadah tertutup massa totalnya tidak akan berubah.', right: true },
          { text: 'Besi panas lebih berat', why: 'Panas atau dingin massanya sama.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils meet the mole as the tool that turns weighed masses into the numbers of the equation.',
        time: '60 minutes',
        before: 'Make pairs of one bolt and two nuts from a box. Let pupils weigh what they need for ten pairs instead of counting.',
        during: 'Watch for pupils who read 2 : 1 as grams. Send them to their own table: did 24 g of magnesium take 12 g of oxygen?',
        after: 'Go on with the lab “Limiting Reagent”, which starts from moles and adds percent yield.',
        answers: [
          '24 g of magnesium with 32 g of oxygen: 16.2 g of oxygen left, 39.8 g of magnesium oxide. 15.8 g of oxygen were used.',
          'With 8 g of oxygen: 20.2 g of product and 11.8 g of magnesium left. With 16, 24 and 40 g the product stays at 39.8 g.',
          '24 ÷ 24.3 = 0.99 mol of magnesium and 15.8 ÷ 32.0 = 0.49 mol of oxygen: 2 to 1.',
          '54 g of aluminium is 2 mol, which needs 1.5 mol of oxygen: 48 g. It makes 102.0 g.',
          'X: 7.3 g of oxygen used, 0.229 mol, so 0.459 mol of X; 30 ÷ 0.459 = 65 g/mol. X is zinc.',
          'Try this 1: 32 g (0.1 g is left). Try this 2: aluminium, 17.8 g; magnesium 13.2 g, X 4.9 g. Try this 3: 24 g of magnesium and 16 g of oxygen.',
        ],
        listen: '“The smaller mass runs out first.” Ask for a test: 20 g of magnesium with 16 g of oxygen.',
        oneDevice: 'Each group calculates the oxygen for a different mass of aluminium. Test the answers one by one; the group with the least left over wins.',
      },
      id: {
        goal: 'Siswa mengenal mol sebagai alat yang mengubah massa hasil timbangan menjadi angka dalam persamaan reaksi.',
        time: '60 menit',
        before: 'Buat pasangan satu baut dan dua mur dari sebuah kotak. Minta siswa menimbang kebutuhan untuk sepuluh pasang, bukan menghitungnya.',
        during: 'Perhatikan siswa yang membaca 2 : 1 sebagai gram. Arahkan ke tabel mereka sendiri: apakah 24 g magnesium mengambil 12 g oksigen?',
        after: 'Lanjutkan dengan lab “Pereaksi Pembatas”, yang mulai dari mol dan menambahkan persen hasil.',
        answers: [
          '24 g magnesium dengan 32 g oksigen: tersisa 16,2 g oksigen, terbentuk 39,8 g magnesium oksida. Oksigen yang terpakai 15,8 g.',
          'Dengan 8 g oksigen: 20,2 g produk dan 11,8 g magnesium tersisa. Dengan 16, 24, dan 40 g produknya tetap 39,8 g.',
          '24 ÷ 24,3 = 0,99 mol magnesium dan 15,8 ÷ 32,0 = 0,49 mol oksigen: 2 banding 1.',
          '54 g aluminium adalah 2 mol, yang memerlukan 1,5 mol oksigen: 48 g. Terbentuk 102,0 g.',
          'X: oksigen terpakai 7,3 g, 0,229 mol, jadi X 0,459 mol; 30 ÷ 0,459 = 65 g/mol. X adalah seng.',
          'Coba ini 1: 32 g (tersisa 0,1 g). Coba ini 2: aluminium, 17,8 g; magnesium 13,2 g, X 4,9 g. Coba ini 3: 24 g magnesium dan 16 g oksigen.',
        ],
        listen: '“Yang massanya lebih kecil habis lebih dulu.” Minta mereka mengujinya: 20 g magnesium dengan 16 g oksigen.',
        oneDevice: 'Setiap kelompok menghitung oksigen untuk massa aluminium yang berbeda. Uji jawabannya satu per satu; kelompok dengan sisa paling sedikit menang.',
      },
    },
  },
};
