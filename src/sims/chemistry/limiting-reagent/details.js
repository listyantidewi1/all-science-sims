export default {
  objectives: {
    en: [
      'Find out before a reaction which reactant will run out first.',
      'Calculate how much product forms and what is left over.',
      'Compare the calculated mass of a product with the mass that was collected.',
    ],
    id: [
      'Menentukan sebelum reaksi pereaksi mana yang akan habis lebih dulu.',
      'Menghitung berapa produk yang terbentuk dan apa yang tersisa.',
      'Membandingkan massa produk hasil hitungan dengan massa yang terkumpul.',
    ],
  },
  tryThis: {
    en: [
      'Burn 1.0 mol of CH₄ so that neither gas is left over. How much O₂ do you need?',
      'Make exactly 1.0 mol of NH₃ and leave exactly 0.5 mol of N₂ over.',
      'Collect and weigh the product of the water reaction and of the magnesium reaction. Where do you lose the larger share?',
    ],
    id: [
      'Bakar 1,0 mol CH₄ sehingga tidak ada gas yang tersisa. Berapa O₂ yang kamu perlukan?',
      'Buat tepat 1,0 mol NH₃ dan sisakan tepat 0,5 mol N₂.',
      'Kumpulkan dan timbang produk reaksi air dan reaksi magnesium. Di mana bagian yang hilang lebih besar?',
    ],
  },

  learn: {
    background: {
      en: [
        'A balanced equation is a recipe. 2H₂ + O₂ → 2H₂O says that two moles of hydrogen react with exactly one mole of oxygen to give two moles of water. In a real flask the reactants are rarely mixed in that perfect ratio, so one of them is used up first and the reaction stops. That reactant is the limiting reagent; the other is in excess and some of it is left over, unreacted, at the end.',
        'To find the limiting reagent, divide the moles of each reactant by its coefficient in the balanced equation. The smallest quotient belongs to the limiting reagent, and that quotient is the number of "moles of reaction" that can occur. With 3.0 mol H₂ and 1.0 mol O₂: 3.0/2 = 1.5 for hydrogen but 1.0/1 = 1.0 for oxygen, so oxygen limits. One mole of reaction forms 2 × 1.0 = 2.0 mol H₂O and consumes 2 × 1.0 = 2.0 mol H₂, leaving 1.0 mol H₂ in excess.',
        'The theoretical yield is the mass of product predicted this way: moles of product × molar mass. For the example, 2.0 mol × 18.015 g/mol = 36.0 g of water. In the laboratory the actual yield is almost always smaller, because of side reactions, incomplete reaction, and product lost during filtering or transfer. The percent yield = actual ÷ theoretical × 100% describes how efficient the process was. In the simulation you can collect the product and weigh it; compare that mass with the one you calculated.',
        'The simulation draws one particle for every 0.1 mol. While the film runs, reactant particles disappear in the ratio of the equation and product particles take the free places. At the end you read what is left and what was made; the sim does not tell you which reactant was the limiting one, you see it from what is gone. Reaction X hides the numbers in its equation. You can find them, because the amounts of A and B that disappear are always in the same ratio.',
      ],
      id: [
        'Persamaan reaksi setara adalah sebuah resep. 2H₂ + O₂ → 2H₂O menyatakan bahwa dua mol hidrogen bereaksi dengan tepat satu mol oksigen menghasilkan dua mol air. Dalam labu nyata, pereaksi jarang dicampur dalam perbandingan sempurna itu, sehingga salah satunya habis lebih dulu dan reaksi berhenti. Pereaksi itulah pereaksi pembatas; pereaksi lainnya berlebih dan sebagian tersisa, tidak bereaksi, pada akhir reaksi.',
        'Untuk menentukan pereaksi pembatas, bagilah mol tiap pereaksi dengan koefisiennya dalam persamaan setara. Hasil bagi terkecil milik pereaksi pembatas, dan hasil bagi itu adalah jumlah "mol reaksi" yang dapat berlangsung. Dengan 3,0 mol H₂ dan 1,0 mol O₂: 3,0/2 = 1,5 untuk hidrogen tetapi 1,0/1 = 1,0 untuk oksigen, sehingga oksigen menjadi pembatas. Satu mol reaksi membentuk 2 × 1,0 = 2,0 mol H₂O dan menghabiskan 2 × 1,0 = 2,0 mol H₂, menyisakan 1,0 mol H₂ berlebih.',
        'Hasil teoretis adalah massa produk yang diprediksi dengan cara ini: mol produk × massa molar. Untuk contoh di atas, 2,0 mol × 18,015 g/mol = 36,0 g air. Di laboratorium hasil nyata hampir selalu lebih kecil, karena reaksi samping, reaksi tidak tuntas, dan produk yang hilang saat penyaringan atau pemindahan. Persen hasil = nyata ÷ teoretis × 100% menggambarkan efisiensi proses. Dalam simulasi kamu bisa mengumpulkan produk dan menimbangnya; bandingkan massa itu dengan hasil hitunganmu.',
        'Simulasi menggambar satu partikel untuk setiap 0,1 mol. Selama film berjalan, partikel pereaksi hilang sesuai perbandingan dalam persamaan dan partikel produk menempati tempat yang kosong. Di akhir kamu membaca apa yang tersisa dan apa yang terbentuk; sim tidak memberi tahu mana pereaksi pembatasnya, kamu melihatnya dari yang habis. Reaksi X menyembunyikan angka dalam persamaannya. Kamu bisa menemukannya, karena jumlah A dan B yang hilang selalu berbanding sama.',
      ],
    },
    figure: {
      caption: {
        en: 'Three H₂ and one O₂ (3.0 mol and 1.0 mol): the equation needs 2 H₂ per O₂, so O₂ runs out first. Two H₂O form and one H₂ is left over.',
        id: 'Tiga H₂ dan satu O₂ (3,0 mol dan 1,0 mol): persamaan membutuhkan 2 H₂ per O₂, sehingga O₂ habis lebih dulu. Terbentuk dua H₂O dan satu H₂ tersisa.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const H2 = (x, y) => `<circle cx="${x - 6}" cy="${y}" r="6" fill="currentColor" opacity=".85"/><circle cx="${x + 6}" cy="${y}" r="6" fill="currentColor" opacity=".85"/>`;
        const O2 = (x, y) => `<circle cx="${x - 9}" cy="${y}" r="9" fill="#ef4444"/><circle cx="${x + 9}" cy="${y}" r="9" fill="#ef4444"/>`;
        const H2O = (x, y) => `<circle cx="${x - 11}" cy="${y + 8}" r="6" fill="currentColor" opacity=".85"/><circle cx="${x + 11}" cy="${y + 8}" r="6" fill="currentColor" opacity=".85"/><circle cx="${x}" cy="${y}" r="9" fill="#ef4444"/>`;
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Limiting reagent particle picture', 'Gambar partikel pereaksi pembatas')}">
  <style>text{font:12px system-ui,sans-serif;fill:currentColor}.s{font-size:10.5px;opacity:.8}.b{fill:none;stroke:currentColor;stroke-width:1.4;opacity:.6}</style>
  <text x="180" y="20" text-anchor="middle" font-weight="bold">2H₂ + O₂ → 2H₂O</text>
  <rect x="14" y="40" width="140" height="120" rx="6" class="b"/>
  <rect x="206" y="40" width="140" height="120" rx="6" class="b"/>
  ${H2(45, 70)}${H2(110, 70)}${H2(45, 130)}
  ${O2(110, 130)}
  <path d="M164 100 L196 100" stroke="currentColor" stroke-width="2" marker-end="url(#ar)"/>
  ${H2O(240, 70)}${H2O(300, 70)}
  ${H2(240, 130)}
  <text x="84" y="178" text-anchor="middle" class="s">${L('before: 3 H₂, 1 O₂', 'sebelum: 3 H₂, 1 O₂')}</text>
  <text x="276" y="178" text-anchor="middle" class="s">${L('after: 2 H₂O + 1 H₂ excess', 'sesudah: 2 H₂O + 1 H₂ sisa')}</text>
  <text x="180" y="205" text-anchor="middle">H₂: 3.0/2 = 1.5    O₂: 1.0/1 = 1.0 ← ${L('limiting', 'pembatas')}</text>
  <text x="180" y="226" text-anchor="middle" class="s">${L('product = 1.0 mol reaction × 2 = 2.0 mol H₂O = 36.0 g', 'produk = 1,0 mol reaksi × 2 = 2,0 mol H₂O = 36,0 g')}</text>
  <defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="currentColor"/></marker></defs>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'The limiting reagent is the reactant with the smallest value of moles ÷ coefficient; it is used up first and stops the reaction.',
        'All product amounts are calculated from the limiting reagent, never from the reactant in excess.',
        'Moles of product = (moles of limiting reagent ÷ its coefficient) × coefficient of product.',
        'Theoretical yield in grams = moles of product × molar mass; actual yield is what you really collect.',
        'Percent yield = actual ÷ theoretical × 100%, and is always ≤ 100% for a correctly identified product.',
        'Adding more of the excess reactant does not make more product; only more limiting reagent does.',
      ],
      id: [
        'Pereaksi pembatas adalah pereaksi dengan nilai mol ÷ koefisien terkecil; ia habis lebih dulu dan menghentikan reaksi.',
        'Semua jumlah produk dihitung dari pereaksi pembatas, tidak pernah dari pereaksi berlebih.',
        'Mol produk = (mol pereaksi pembatas ÷ koefisiennya) × koefisien produk.',
        'Hasil teoretis dalam gram = mol produk × massa molar; hasil nyata adalah yang benar-benar terkumpul.',
        'Persen hasil = nyata ÷ teoretis × 100%, dan selalu ≤ 100% untuk produk yang diidentifikasi dengan benar.',
        'Menambah pereaksi berlebih tidak menambah produk; hanya penambahan pereaksi pembatas yang bisa.',
      ],
    },
    vocabulary: {
      en: [
        ['Limiting reagent', 'The reactant that is completely consumed first and therefore determines how much product can form.'],
        ['Excess reagent', 'A reactant present in more than the stoichiometric amount; some of it remains after the reaction.'],
        ['Stoichiometric ratio', 'The mole ratio given by the coefficients of a balanced equation, e.g. 2:1:2 for 2H₂ + O₂ → 2H₂O.'],
        ['Theoretical yield', 'The maximum mass of product predicted from the limiting reagent and the balanced equation.'],
        ['Actual yield', 'The mass of product really obtained in an experiment.'],
        ['Percent yield', 'Actual yield divided by theoretical yield, times 100%.'],
      ],
      id: [
        ['Pereaksi pembatas', 'Pereaksi yang habis bereaksi lebih dulu dan karena itu menentukan berapa banyak produk yang dapat terbentuk.'],
        ['Pereaksi berlebih', 'Pereaksi yang jumlahnya melebihi jumlah stoikiometris; sebagian tersisa setelah reaksi.'],
        ['Perbandingan stoikiometris', 'Perbandingan mol sesuai koefisien persamaan setara, misalnya 2:1:2 untuk 2H₂ + O₂ → 2H₂O.'],
        ['Hasil teoretis', 'Massa produk maksimum yang diprediksi dari pereaksi pembatas dan persamaan setara.'],
        ['Hasil nyata', 'Massa produk yang benar-benar diperoleh dalam percobaan.'],
        ['Persen hasil', 'Hasil nyata dibagi hasil teoretis, dikali 100%.'],
      ],
    },
    misconceptions: {
      en: [
        ['The reactant with fewer moles is always the limiting reagent.', 'Not necessarily. 3.0 mol H₂ with 1.0 mol O₂ leaves hydrogen in excess, but 1.5 mol H₂ with 1.0 mol O₂ makes hydrogen the limiting reagent even though there is still more of it. You must divide by the coefficients first.'],
        ['The reactant with the smaller mass is limiting.', 'Mass says nothing until it is converted to moles. 32 g of O₂ is only 1 mol, while 4 g of H₂ is 2 mol: the mixture is exactly stoichiometric.'],
        ['A percent yield below 100% means the equation was wrong.', 'The balanced equation is still correct. Lower yields come from incomplete reaction, side products, and losses while handling the product.'],
      ],
      id: [
        ['Pereaksi dengan mol lebih sedikit selalu menjadi pereaksi pembatas.', 'Tidak selalu. 3,0 mol H₂ dengan 1,0 mol O₂ menyisakan hidrogen, tetapi 1,5 mol H₂ dengan 1,0 mol O₂ menjadikan hidrogen pembatas meskipun jumlahnya masih lebih banyak. Bagilah dulu dengan koefisiennya.'],
        ['Pereaksi dengan massa lebih kecil adalah pembatas.', 'Massa tidak berarti apa pun sebelum diubah ke mol. 32 g O₂ hanya 1 mol, sedangkan 4 g H₂ adalah 2 mol: campurannya tepat stoikiometris.'],
        ['Persen hasil di bawah 100% berarti persamaannya salah.', 'Persamaan setaranya tetap benar. Hasil yang lebih rendah berasal dari reaksi yang tidak tuntas, produk samping, dan kehilangan saat menangani produk.'],
      ],
    },
    realWorld: {
      en: [
        'Diesel engines take in more air than the fuel needs, so oxygen is in excess and the fuel is the limiting reagent. Petrol cars with a catalytic converter keep close to the exact ratio instead.',
        'In the Haber process for ammonia, N₂ + 3H₂ → 2NH₃, unreacted gases are recycled because a single pass converts only about 15% of the mixture.',
        'Pharmaceutical factories use the most expensive reactant as the limiting reagent and cheaper ones in excess, so none of the costly material is wasted.',
        'Bakers face the same arithmetic: with 10 eggs and a recipe needing 2 eggs and 300 g flour per cake, the eggs limit you to 5 cakes no matter how much flour you have.',
      ],
      id: [
        'Mesin diesel menghisap lebih banyak udara daripada yang diperlukan bahan bakarnya, sehingga oksigen berlebih dan bahan bakar menjadi pereaksi pembatas. Mobil bensin dengan katalisator justru dijaga dekat dengan perbandingan yang tepat.',
        'Pada proses Haber untuk amonia, N₂ + 3H₂ → 2NH₃, gas yang belum bereaksi didaur ulang karena satu lintasan hanya mengubah sekitar 15% campuran.',
        'Pabrik farmasi menjadikan pereaksi termahal sebagai pereaksi pembatas dan yang lebih murah berlebih, sehingga bahan mahal tidak terbuang.',
        'Pembuat kue menghadapi hitungan yang sama: dengan 10 telur dan resep yang butuh 2 telur dan 300 g tepung per kue, telur membatasi kamu pada 5 kue berapa pun tepung yang tersedia.',
      ],
    },
    questions: {
      en: [
        { q: '4.0 mol N₂ and 9.0 mol H₂ react to form ammonia. Which is limiting, how many moles of NH₃ form, and how much N₂ is left?', a: 'N₂: 4.0/1 = 4.0; H₂: 9.0/3 = 3.0, so H₂ limits. NH₃ = 3.0 × 2 = 6.0 mol (102 g). N₂ used = 3.0 mol, so 1.0 mol N₂ is left.' },
        { q: '24.3 g of Mg (1.0 mol) burns in excess oxygen. What is the theoretical yield of MgO, and the percent yield if 30.2 g is collected?', a: '2Mg + O₂ → 2MgO gives 1.0 mol MgO = 40.3 g. Percent yield = 30.2/40.3 × 100% = 75%.' },
        { q: '1.0 mol CH₄ burns with 1.5 mol O₂. Why is the mass of CO₂ produced less than 44 g?', a: 'CH₄ needs 2 mol O₂ per mol; only 1.5 mol is available, so O₂ limits: 1.5/2 = 0.75 mol of reaction, giving 0.75 mol CO₂ = 33 g, with 0.25 mol CH₄ left unburnt.' },
      ],
      id: [
        { q: '4,0 mol N₂ dan 9,0 mol H₂ bereaksi membentuk amonia. Mana yang pembatas, berapa mol NH₃ terbentuk, dan berapa N₂ yang tersisa?', a: 'N₂: 4,0/1 = 4,0; H₂: 9,0/3 = 3,0, sehingga H₂ pembatas. NH₃ = 3,0 × 2 = 6,0 mol (102 g). N₂ terpakai = 3,0 mol, sehingga 1,0 mol N₂ tersisa.' },
        { q: '24,3 g Mg (1,0 mol) dibakar dalam oksigen berlebih. Berapa hasil teoretis MgO, dan berapa persen hasil jika terkumpul 30,2 g?', a: '2Mg + O₂ → 2MgO menghasilkan 1,0 mol MgO = 40,3 g. Persen hasil = 30,2/40,3 × 100% = 75%.' },
        { q: '1,0 mol CH₄ dibakar dengan 1,5 mol O₂. Mengapa massa CO₂ yang terbentuk kurang dari 44 g?', a: 'CH₄ membutuhkan 2 mol O₂ per mol; hanya tersedia 1,5 mol, sehingga O₂ pembatas: 1,5/2 = 0,75 mol reaksi, menghasilkan 0,75 mol CO₂ = 33 g, dengan 0,25 mol CH₄ tidak terbakar.' },
      ],
    },
    quiz: {
      en: [
        { q: 'In the sim, let 1.0 mol of N₂ react with 2.4 mol of H₂. What do you find at the end?', options: [
          { text: '2.0 mol of NH₃ and 1.4 mol of H₂ left', why: 'That would use one H₂ for each N₂. The equation needs three.' },
          { text: '1.6 mol of NH₃ and 0.2 mol of N₂ left', why: 'Yes. 2.4 ÷ 3 = 0.8, so only 0.8 mol of N₂ finds enough hydrogen.', right: true },
          { text: '3.4 mol of NH₃ and nothing left', why: 'Amounts in moles do not simply add up. Look at the equation.' },
        ] },
        { q: 'Water: 2.4 mol of H₂ with 1.2 mol of O₂. Now you raise O₂ to 2.4 mol. What happens to the amount of water?', options: [
          { text: 'It doubles', why: 'There is no hydrogen for the extra oxygen.' },
          { text: 'It stays at 2.4 mol and the extra O₂ is left over', why: 'Yes. The hydrogen decides how much water there is.', right: true },
          { text: 'It falls, because the oxygen is in the way', why: 'The extra oxygen does not take part, and it does not undo the reaction.' },
        ] },
        { q: 'A balloon holds 4 g of hydrogen and 4 g of oxygen (H₂ 2 g/mol, O₂ 32 g/mol). It is lit. What is used up first?', options: [
          { text: 'The oxygen', why: 'Yes. 4 g is only 0.125 mol of O₂, enough for 0.25 mol of the 2 mol of H₂.', right: true },
          { text: 'The hydrogen, because two H₂ are needed for each O₂', why: 'True about the equation, but there are sixteen times as many moles of H₂.' },
          { text: 'Both at the same time, because the masses are equal', why: 'Equal masses are not equal numbers of molecules.' },
        ] },
      ],
      id: [
        { q: 'Di sim, reaksikan 1,0 mol N₂ dengan 2,4 mol H₂. Apa yang kamu temukan di akhir?', options: [
          { text: '2,0 mol NH₃ dan sisa 1,4 mol H₂', why: 'Itu berarti satu H₂ untuk setiap N₂. Persamaannya memerlukan tiga.' },
          { text: '1,6 mol NH₃ dan sisa 0,2 mol N₂', why: 'Benar. 2,4 ÷ 3 = 0,8, jadi hanya 0,8 mol N₂ yang mendapat cukup hidrogen.', right: true },
          { text: '3,4 mol NH₃ dan tidak ada sisa', why: 'Jumlah mol tidak begitu saja dijumlahkan. Lihat persamaannya.' },
        ] },
        { q: 'Air: 2,4 mol H₂ dengan 1,2 mol O₂. Sekarang O₂ dinaikkan menjadi 2,4 mol. Apa yang terjadi pada jumlah airnya?', options: [
          { text: 'Menjadi dua kali lipat', why: 'Tidak ada hidrogen untuk oksigen tambahan itu.' },
          { text: 'Tetap 2,4 mol dan O₂ tambahannya tersisa', why: 'Benar. Hidrogennya yang menentukan banyaknya air.', right: true },
          { text: 'Berkurang, karena oksigennya menghalangi', why: 'Oksigen tambahan tidak ikut bereaksi dan tidak membatalkan reaksinya.' },
        ] },
        { q: 'Sebuah balon berisi 4 g hidrogen dan 4 g oksigen (H₂ 2 g/mol, O₂ 32 g/mol), lalu dinyalakan. Apa yang habis lebih dulu?', options: [
          { text: 'Oksigennya', why: 'Benar. 4 g hanya 0,125 mol O₂, cukup untuk 0,25 mol dari 2 mol H₂.', right: true },
          { text: 'Hidrogennya, karena setiap O₂ memerlukan dua H₂', why: 'Persamaannya memang begitu, tetapi mol H₂-nya enam belas kali lebih banyak.' },
          { text: 'Keduanya bersamaan, karena massanya sama', why: 'Massa yang sama bukan berarti jumlah molekulnya sama.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils find that neither the smaller mass nor the smaller number of moles decides, but the number of moles divided by the number in the equation.',
        time: '45 minutes',
        before: 'Build sandwiches from paper: two slices of bread and one slice of cheese each. Hand out 9 slices of bread and 6 slices of cheese. How many sandwiches, and what is left?',
        during: 'Before each film, every pupil writes down the leftover. Do not give the rule; ask groups to test their own rule on another reaction.',
        after: 'Collect the rules from the groups and test them on ammonia with 2.0 mol of N₂ and 3.0 mol of H₂.',
        answers: [
          '2.4 mol of H₂ and 0.8 mol of O₂: 0.8 mol of H₂ is left, 1.6 mol of water forms.',
          'With 0.4, 1.2, 1.6 and 2.4 mol of O₂: 0.8, 2.4, 2.4 and 2.4 mol of water. From 1.2 mol on, more O₂ does not help.',
          '2.0 mol of N₂ and 3.0 mol of H₂: H₂ is used up, 1.0 mol of N₂ is left, 2.0 mol of NH₃ forms.',
          '2.0 mol of Mg and 2.0 mol of O₂: calculated 80.6 g, collected 68.5 g, so 85%.',
          'Reaction X: 2 A + 3 B → P. The smallest amounts without a rest are 0.2 mol of A and 0.3 mol of B.',
          'Try this 1: 2.0 mol. Try this 2: 1.0 mol of N₂ and 1.5 mol of H₂. Try this 3: with magnesium (15% lost, water 10%).',
        ],
        listen: '“There is less of it, so it runs out first.” Let these pupils predict the reaction with 2.4 mol of H₂ and 1.6 mol of O₂.',
        oneDevice: 'Stop the film in the middle. The class says what the picture will show at the end, and two pupils draw it on the board before you go on.',
      },
      id: {
        goal: 'Siswa menemukan bahwa yang menentukan bukan massa atau mol yang lebih kecil, melainkan jumlah mol dibagi angka dalam persamaan.',
        time: '45 menit',
        before: 'Buat roti lapis dari kertas: masing-masing dua lembar roti dan satu lembar keju. Bagikan 9 lembar roti dan 6 lembar keju. Berapa roti lapis, dan apa yang tersisa?',
        during: 'Sebelum setiap film, setiap siswa menuliskan sisanya. Jangan berikan aturannya; minta kelompok menguji aturan mereka sendiri pada reaksi lain.',
        after: 'Kumpulkan aturan dari tiap kelompok dan uji pada amonia dengan 2,0 mol N₂ dan 3,0 mol H₂.',
        answers: [
          '2,4 mol H₂ dan 0,8 mol O₂: tersisa 0,8 mol H₂, terbentuk 1,6 mol air.',
          'Dengan 0,4; 1,2; 1,6; dan 2,4 mol O₂: 0,8; 2,4; 2,4; dan 2,4 mol air. Mulai 1,2 mol, tambahan O₂ tidak membantu.',
          '2,0 mol N₂ dan 3,0 mol H₂: H₂ habis, tersisa 1,0 mol N₂, terbentuk 2,0 mol NH₃.',
          '2,0 mol Mg dan 2,0 mol O₂: hasil hitungan 80,6 g, terkumpul 68,5 g, jadi 85%.',
          'Reaksi X: 2 A + 3 B → P. Jumlah terkecil tanpa sisa adalah 0,2 mol A dan 0,3 mol B.',
          'Coba ini 1: 2,0 mol. Coba ini 2: 1,0 mol N₂ dan 1,5 mol H₂. Coba ini 3: pada magnesium (hilang 15%, air 10%).',
        ],
        listen: '“Jumlahnya lebih sedikit, jadi habis lebih dulu.” Minta siswa ini meramalkan reaksi dengan 2,4 mol H₂ dan 1,6 mol O₂.',
        oneDevice: 'Hentikan film di tengah. Kelas menyebutkan apa yang akan terlihat di akhir, dan dua siswa menggambarnya di papan tulis sebelum kamu melanjutkan.',
      },
    },
  },
};
