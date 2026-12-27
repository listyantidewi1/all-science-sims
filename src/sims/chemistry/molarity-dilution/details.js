export default {
  objectives: {
    en: [
      'Calculate the mass needed for a solution of a given molarity.',
      'Predict the molarity after a dilution.',
      'Find the strength of a solution that is too strong to be measured directly.',
    ],
    id: [
      'Menghitung massa yang diperlukan untuk larutan dengan molaritas tertentu.',
      'Meramalkan molaritas setelah pengenceran.',
      'Menemukan kepekatan larutan yang terlalu pekat untuk diukur langsung.',
    ],
  },
  tryThis: {
    en: [
      'Table salt in the 250 mL flask: which mass brings the reading closest to 0.100 mol/L?',
      'Put 50 g of table salt into the 100 mL flask and look at the bottom. Then try the 250 mL flask.',
      'Dissolve 8.0 g of copper sulfate in 500 mL and dilute it to 0.0050 mol/L. Find two different ways.',
    ],
    id: [
      'Garam dapur di labu 250 mL: massa berapa yang membuat bacaan paling dekat dengan 0,100 mol/L?',
      'Masukkan 50 g garam dapur ke labu 100 mL dan lihat dasarnya. Lalu coba labu 250 mL.',
      'Larutkan 8,0 g tembaga sulfat dalam 500 mL dan encerkan menjadi 0,0050 mol/L. Cari dua cara yang berbeda.',
    ],
  },

  learn: {
    background: {
      en: [
        'Chemists need a way to say how much substance is in a given amount of solution, because reactions happen between particles, not between grams or millilitres. Molarity (symbol M, unit mol/L or mol dm⁻³) is the number of moles of solute dissolved in one litre of solution: M = n/V. The moles come from the mass you weigh out and the molar mass from the periodic table, n = m/Mr. For example 5.85 g of NaCl (Mr = 58.44 g/mol) is 0.100 mol; dissolved and made up to 1.000 L it gives a 0.100 mol/L solution.',
        'A volumetric flask is the tool for this. It has a single calibration mark on its narrow neck, so filling exactly to the mark gives a known total volume (100, 250, 500 or 1000 mL in this simulation) with a precision of about 0.1%. Notice that V is the volume of the whole solution, not the volume of water you add: the solute itself takes up a little space, which is why you dissolve first and then top up to the mark. The masses in the simulation are for copper sulfate without water, a white powder with 159.6 g/mol. The usual blue crystals, CuSO₄·5H₂O, contain water and have 249.7 g/mol, so you would need more of them.',
        'Diluting means adding solvent to a measured portion of a stock solution. A pipette removes V₁ of stock containing n = M₁V₁ moles of solute; those moles are then spread through a larger volume V₂, so the new molarity is M₂ = M₁V₁/V₂. The product MV is simply the number of moles, so the rule is often written as M₁V₁ = M₂V₂. The meter in the simulation reads only up to 0.200 mol/L. A stronger solution must be diluted first; from the reading and the two volumes you calculate back to the strong one. Real laboratories do the same.',
        'Colour intensity is a real, measurable sign of concentration: the Beer–Lambert law says absorbance is proportional to molarity, which is how a colorimeter measures unknown concentrations. For colourless solutes such as NaCl or glucose the simulation shows the dissolved particles as dots whose density is proportional to M. There is also an upper limit: at 20 °C only about 360 g of NaCl or 200 g of CuSO₄ dissolve per litre of water. The salt takes up space too, so a litre of saturated salt solution contains only about 317 g of NaCl, or 5.4 mol. Beyond that, extra solid simply sits on the bottom.',
      ],
      id: [
        'Kimiawan perlu cara menyatakan berapa banyak zat dalam sejumlah larutan, karena reaksi terjadi antarpartikel, bukan antargram atau antarmililiter. Molaritas (lambang M, satuan mol/L atau mol dm⁻³) adalah jumlah mol zat terlarut dalam satu liter larutan: M = n/V. Jumlah mol diperoleh dari massa yang ditimbang dan massa molar dari tabel periodik, n = m/Mr. Contoh: 5,85 g NaCl (Mr = 58,44 g/mol) adalah 0,100 mol; jika dilarutkan dan ditepatkan sampai 1,000 L, diperoleh larutan 0,100 mol/L.',
        'Labu ukur adalah alat untuk itu. Labu ini memiliki satu tanda batas pada lehernya yang sempit, sehingga mengisi tepat sampai tanda memberikan volume total yang pasti (100, 250, 500, atau 1000 mL dalam simulasi ini) dengan ketelitian sekitar 0,1%. Perhatikan bahwa V adalah volume seluruh larutan, bukan volume air yang ditambahkan: zat terlarut juga menempati ruang, karena itu zat dilarutkan dulu baru ditepatkan sampai tanda batas. Massa dalam simulasi berlaku untuk tembaga sulfat tanpa air, serbuk putih dengan 159,6 g/mol. Kristal biru yang biasa, CuSO₄·5H₂O, mengandung air dan massanya 249,7 g/mol, jadi kamu memerlukan lebih banyak.',
        'Mengencerkan berarti menambahkan pelarut ke sebagian larutan induk yang telah diukur. Pipet mengambil V₁ larutan induk yang mengandung n = M₁V₁ mol zat terlarut; mol itu lalu tersebar dalam volume yang lebih besar V₂, sehingga molaritas baru adalah M₂ = M₁V₁/V₂. Hasil kali MV adalah jumlah mol, sehingga aturan ini sering ditulis M₁V₁ = M₂V₂. Alat ukur dalam simulasi hanya membaca sampai 0,200 mol/L. Larutan yang lebih pekat harus diencerkan dulu; dari bacaan dan kedua volume, kamu menghitung balik larutan pekatnya. Laboratorium sungguhan melakukan hal yang sama.',
        'Kepekatan warna adalah tanda konsentrasi yang nyata dan terukur: hukum Beer–Lambert menyatakan absorbansi sebanding dengan molaritas, dan itulah cara kolorimeter mengukur konsentrasi yang belum diketahui. Untuk zat terlarut tak berwarna seperti NaCl atau glukosa, simulasi menampilkan partikel terlarut sebagai titik dengan kerapatan yang sebanding dengan M. Ada juga batas atas: pada 20 °C hanya sekitar 360 g NaCl atau 200 g CuSO₄ yang larut per liter air. Garamnya juga menempati ruang, jadi satu liter larutan garam jenuh hanya mengandung sekitar 317 g NaCl, atau 5,4 mol. Lebih dari itu, padatan sisanya mengendap di dasar.',
      ],
    },
    figure: {
      caption: {
        en: 'Dilution: the pipette takes M₁V₁ moles out of the stock; filling the second flask to V₂ spreads the same moles through more solvent, so M₂ = M₁V₁/V₂.',
        id: 'Pengenceran: pipet mengambil M₁V₁ mol dari larutan induk; mengisi labu kedua sampai V₂ menyebarkan mol yang sama dalam pelarut yang lebih banyak, sehingga M₂ = M₁V₁/V₂.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const flask = (cx, s, fill, dots) => {
          const a = s * 0.21;
          const bc = 200 - s * 0.88;
          const dy = Math.sqrt(s * s - a * a).toFixed(1);
          const neckTop = (bc - Number(dy) - s * 1.3).toFixed(1);
          const path = `M${cx - a} ${neckTop} L${cx - a} ${(bc - Number(dy)).toFixed(1)} A${s} ${s} 0 1 0 ${(cx - s * 0.475).toFixed(1)} ${(bc + s * 0.88).toFixed(1)} L${(cx + s * 0.475).toFixed(1)} ${(bc + s * 0.88).toFixed(1)} A${s} ${s} 0 1 0 ${cx + a} ${(bc - Number(dy)).toFixed(1)} L${cx + a} ${neckTop} Z`;
          const markY = (Number(neckTop) + s * 0.45).toFixed(1);
          return `<clipPath id="c${cx}"><path d="${path}"/></clipPath>
  <rect x="${cx - s}" y="${markY}" width="${2 * s}" height="${200 - Number(markY)}" fill="#3b82f6" opacity="${fill}" clip-path="url(#c${cx})"/>
  ${dots}
  <path d="${path}" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <line x1="${cx - a - 5}" y1="${markY}" x2="${cx + a + 5}" y2="${markY}" stroke="currentColor" stroke-width="1.4"/>`;
        };
        const dotsA = [[62, 160], [78, 175], [95, 162], [70, 188], [88, 150], [104, 182], [80, 140], [60, 176], [98, 148], [72, 160]]
          .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="currentColor"/>`).join('');
        const dotsB = [[268, 180], [300, 165], [285, 192]]
          .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="currentColor"/>`).join('');
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Dilution of a stock solution', 'Pengenceran larutan induk')}">
  <style>text{font:12px system-ui,sans-serif;fill:currentColor}.s{font-size:10.5px;opacity:.8}</style>
  ${flask(82, 42, 0.75, dotsA)}
  ${flask(284, 52, 0.25, dotsB)}
  <rect x="176" y="40" width="8" height="120" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <rect x="177" y="100" width="6" height="59" fill="#3b82f6" opacity=".75"/>
  <circle cx="180" cy="32" r="9" fill="currentColor" opacity=".6"/>
  <path d="M120 100 L168 100" stroke="currentColor" stroke-width="1.4" marker-end="url(#ar)"/>
  <path d="M192 100 L228 100" stroke="currentColor" stroke-width="1.4" marker-end="url(#ar)"/>
  <text x="82" y="222" text-anchor="middle">M₁, V₁</text>
  <text x="284" y="222" text-anchor="middle">M₂ = M₁V₁ / V₂</text>
  <text x="180" y="180" text-anchor="middle" class="s">n = M₁V₁</text>
  <text x="180" y="18" text-anchor="middle">${L('moles do not change', 'jumlah mol tidak berubah')}</text>
  <text x="284" y="60" text-anchor="middle" class="s">+ ${L('water to the mark', 'air sampai tanda batas')}</text>
  <defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="currentColor"/></marker></defs>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Molarity is moles of solute per litre of solution: M = n/V, with V in litres.',
        'Moles come from mass: n = m/Mr. Doubling the mass doubles M; doubling the volume halves it.',
        'The volume in M = n/V is the final volume of the whole solution, read at the mark of a volumetric flask.',
        'Dilution adds solvent, not solute, so the moles are conserved: M₁V₁ = M₂V₂.',
        'Colour intensity and particle density both scale with molarity; a solution cannot be made more concentrated than its solubility limit.',
      ],
      id: [
        'Molaritas adalah mol zat terlarut per liter larutan: M = n/V, dengan V dalam liter.',
        'Jumlah mol berasal dari massa: n = m/Mr. Menggandakan massa menggandakan M; menggandakan volume membagi dua M.',
        'Volume dalam M = n/V adalah volume akhir seluruh larutan, dibaca pada tanda batas labu ukur.',
        'Pengenceran menambah pelarut, bukan zat terlarut, sehingga jumlah mol kekal: M₁V₁ = M₂V₂.',
        'Kepekatan warna dan kerapatan partikel keduanya sebanding dengan molaritas; larutan tidak dapat dibuat lebih pekat daripada batas kelarutannya.',
      ],
    },
    vocabulary: {
      en: [
        ['Molarity (M)', 'Moles of solute per litre of solution, mol/L (also written mol dm⁻³ or simply M).'],
        ['Molar mass (Mr)', 'Mass of one mole of a substance in g/mol, found by adding atomic masses from the periodic table.'],
        ['Volumetric flask', 'A flask with one calibration mark on its neck, used to prepare a precisely known volume of solution.'],
        ['Stock solution', 'A concentrated solution of known molarity from which more dilute solutions are made.'],
        ['Dilution', 'Adding solvent to a solution so the same moles of solute occupy a larger volume, lowering the molarity.'],
        ['Saturated solution', 'A solution holding the maximum mass of solute that can dissolve at that temperature; extra solid stays undissolved.'],
      ],
      id: [
        ['Molaritas (M)', 'Jumlah mol zat terlarut per liter larutan, mol/L (juga ditulis mol dm⁻³ atau cukup M).'],
        ['Massa molar (Mr)', 'Massa satu mol zat dalam g/mol, diperoleh dengan menjumlahkan massa atom dari tabel periodik.'],
        ['Labu ukur', 'Labu dengan satu tanda batas pada lehernya, dipakai untuk membuat larutan dengan volume yang diketahui secara tepat.'],
        ['Larutan induk', 'Larutan pekat dengan molaritas yang diketahui, sumber untuk membuat larutan yang lebih encer.'],
        ['Pengenceran', 'Penambahan pelarut sehingga mol zat terlarut yang sama menempati volume lebih besar dan molaritasnya turun.'],
        ['Larutan jenuh', 'Larutan yang mengandung massa zat terlarut maksimum yang dapat larut pada suhu itu; padatan lebih tetap tak larut.'],
      ],
    },
    misconceptions: {
      en: [
        ['Adding 1 L of water to a 1 mol/L solution always gives 0.5 mol/L.', 'Only if you started with exactly 1 L. The new molarity is M₁V₁ divided by the new total volume, so 250 mL of 1 mol/L plus 1 L of water gives 0.2 mol/L, not 0.5.'],
        ['Diluting a solution removes some of the solute.', 'Dilution only adds solvent. Every mole of solute is still there; it is just spread through more liquid, so the concentration falls.'],
        ['The volume in M = n/V is the volume of water you poured in.', 'It is the final volume of the solution. The solute occupies space too, so you dissolve first and then fill to the mark; otherwise the solution would be slightly too dilute.'],
        ['Equal masses of different solutes give equal molarities.', 'Moles depend on molar mass. 10 g of NaCl is 0.171 mol but 10 g of glucose is only 0.056 mol, so the NaCl solution is three times as concentrated.'],
      ],
      id: [
        ['Menambahkan 1 L air ke larutan 1 mol/L selalu menghasilkan 0,5 mol/L.', 'Hanya jika volume awalnya tepat 1 L. Molaritas baru adalah M₁V₁ dibagi volume total baru, sehingga 250 mL larutan 1 mol/L ditambah 1 L air menghasilkan 0,2 mol/L, bukan 0,5.'],
        ['Mengencerkan larutan membuang sebagian zat terlarut.', 'Pengenceran hanya menambah pelarut. Setiap mol zat terlarut masih ada; hanya tersebar dalam cairan yang lebih banyak sehingga konsentrasinya turun.'],
        ['Volume dalam M = n/V adalah volume air yang dituangkan.', 'Itu adalah volume akhir larutan. Zat terlarut juga menempati ruang, karena itu dilarutkan dulu lalu ditepatkan sampai tanda batas; jika tidak, larutannya sedikit terlalu encer.'],
        ['Massa yang sama dari zat terlarut yang berbeda memberi molaritas yang sama.', 'Jumlah mol bergantung pada massa molar. 10 g NaCl adalah 0,171 mol, tetapi 10 g glukosa hanya 0,056 mol, sehingga larutan NaCl tiga kali lebih pekat.'],
      ],
    },
    realWorld: {
      en: [
        'Hospital saline is 0.9% NaCl, about 0.154 mol/L, chosen to match the concentration of dissolved particles in blood.',
        'Glucose drips are often 5% (about 0.28 mol/L); pharmacists prepare them by dilution from concentrated stock using M₁V₁ = M₂V₂.',
        'Swimming-pool and aquarium test kits compare the colour of a treated water sample against a chart: deeper colour means higher concentration.',
        'Concentrated laboratory acids (hydrochloric acid is about 12 mol/L) are always diluted by adding acid to water, never the reverse, to control the heat released.',
        'Copper(II) sulfate solutions of controlled molarity are sprayed on vines and in fish ponds; too concentrated and they are toxic to the plants or fish they are meant to protect.',
      ],
      id: [
        'Cairan infus garam fisiologis adalah NaCl 0,9%, sekitar 0,154 mol/L, dipilih agar sesuai dengan konsentrasi partikel terlarut dalam darah.',
        'Infus glukosa biasanya 5% (sekitar 0,28 mol/L); apoteker membuatnya dengan mengencerkan larutan induk pekat memakai M₁V₁ = M₂V₂.',
        'Alat uji air kolam renang dan akuarium membandingkan warna sampel air yang diberi reagen dengan bagan warna: warna lebih pekat berarti konsentrasi lebih tinggi.',
        'Asam pekat laboratorium (asam klorida sekitar 12 mol/L) selalu diencerkan dengan menambahkan asam ke air, bukan sebaliknya, untuk mengendalikan panas yang dilepaskan.',
        'Larutan tembaga(II) sulfat dengan molaritas terkontrol disemprotkan pada tanaman anggur dan kolam ikan; jika terlalu pekat justru meracuni tanaman atau ikan yang ingin dilindungi.',
      ],
    },
    questions: {
      en: [
        { q: 'What mass of CuSO₄ (Mr = 159.61 g/mol) is needed to make 500 mL of a 0.200 mol/L solution?', a: 'n = M × V = 0.200 × 0.500 = 0.100 mol; m = n × Mr = 0.100 × 159.61 = 15.96 g.' },
        { q: 'You pipette 20 mL of 2.0 mol/L NaCl into a 250 mL volumetric flask and fill to the mark. What is M₂, and how many moles are in the flask?', a: 'M₂ = M₁V₁/V₂ = 2.0 × 20/250 = 0.16 mol/L. Moles = 2.0 × 0.020 = 0.040 mol, the same before and after dilution.' },
        { q: 'Two flasks hold 0.10 mol/L CuSO₄; one is 100 mL and one is 1000 mL. Which is a deeper blue?', a: 'Neither: they have the same molarity, so the same colour intensity per centimetre of liquid. The larger flask simply contains ten times as many moles.' },
        { q: 'Up to 360 g of NaCl dissolves in one litre of water. Why does one litre of the saturated solution contain only about 317 g?', a: 'The dissolved salt takes up space. One litre of water with 360 g of NaCl gives about 1.13 L of solution, so each litre of solution holds 360 ÷ 1.13 ≈ 317 g. That is 5.4 mol/L.' },
      ],
      id: [
        { q: 'Berapa massa CuSO₄ (Mr = 159,61 g/mol) yang diperlukan untuk membuat 500 mL larutan 0,200 mol/L?', a: 'n = M × V = 0,200 × 0,500 = 0,100 mol; m = n × Mr = 0,100 × 159,61 = 15,96 g.' },
        { q: 'Kamu memipet 20 mL NaCl 2,0 mol/L ke labu ukur 250 mL dan mengisinya sampai tanda batas. Berapa M₂, dan berapa mol dalam labu?', a: 'M₂ = M₁V₁/V₂ = 2,0 × 20/250 = 0,16 mol/L. Jumlah mol = 2,0 × 0,020 = 0,040 mol, sama sebelum dan sesudah pengenceran.' },
        { q: 'Dua labu berisi CuSO₄ 0,10 mol/L; satu 100 mL dan satu 1000 mL. Mana yang birunya lebih pekat?', a: 'Tidak ada yang lebih pekat: molaritasnya sama, sehingga kepekatan warna per sentimeter cairan juga sama. Labu yang lebih besar hanya mengandung sepuluh kali lebih banyak mol.' },
        { q: 'Sampai 360 g NaCl larut dalam satu liter air. Mengapa satu liter larutan jenuhnya hanya mengandung sekitar 317 g?', a: 'Garam yang larut menempati ruang. Satu liter air dengan 360 g NaCl menjadi sekitar 1,13 L larutan, jadi setiap liter larutan mengandung 360 ÷ 1,13 ≈ 317 g. Itu 5,4 mol/L.' },
      ],
    },
    quiz: {
      en: [
        { q: '5.8 g of table salt in 1000 mL gives about 0.099 mol/L, 5.8 g of glucose only about 0.032 mol/L. Why?', options: [
          { text: 'Part of the glucose did not dissolve', why: 'There is no solid at the bottom. Glucose dissolves very well.' },
          { text: 'A mole of glucose is heavier, so 5.8 g holds fewer moles', why: 'Yes. 180 g/mol against 58 g/mol: about three times fewer.', right: true },
          { text: 'Glucose takes up more of the volume', why: 'The flask is filled to the same mark, so the volume is the same.' },
        ] },
        { q: 'Pipette 10 mL of bottle X into the 250 mL flask and read the meter. How strong is X itself?', options: [
          { text: '0.034 mol/L', why: 'That is the reading of the diluted solution.' },
          { text: '0.34 mol/L', why: '10 mL was taken, but the solution became 25 times weaker, not 10 times.' },
          { text: '0.85 mol/L', why: 'Yes. 0.034 × 250 ÷ 10 = 0.85.', right: true },
        ] },
        { q: 'A litre of syrup drink holds 0.40 mol of sugar. You drink half of it and fill the bottle up to one litre with water. How strong is it now?', options: [
          { text: '0.40 mol/L, because the bottle is full again', why: 'Water brought no sugar with it.' },
          { text: '0.20 mol/L', why: 'Yes. 0.20 mol of sugar is left, in one litre again.', right: true },
          { text: '0.10 mol/L', why: 'You halved it twice. Drinking takes away sugar but does not make the rest weaker.' },
        ] },
      ],
      id: [
        { q: '5,8 g garam dapur dalam 1000 mL memberi sekitar 0,099 mol/L, 5,8 g glukosa hanya sekitar 0,032 mol/L. Mengapa?', options: [
          { text: 'Sebagian glukosa tidak larut', why: 'Tidak ada zat padat di dasar. Glukosa sangat mudah larut.' },
          { text: 'Satu mol glukosa lebih berat, jadi 5,8 g berisi lebih sedikit mol', why: 'Benar. 180 g/mol dibanding 58 g/mol: sekitar tiga kali lebih sedikit.', right: true },
          { text: 'Glukosa menempati lebih banyak volume', why: 'Labu diisi sampai tanda yang sama, jadi volumenya sama.' },
        ] },
        { q: 'Pipet 10 mL dari botol X ke labu 250 mL dan baca alat ukurnya. Seberapa pekat X sendiri?', options: [
          { text: '0,034 mol/L', why: 'Itu bacaan larutan yang sudah diencerkan.' },
          { text: '0,34 mol/L', why: 'Yang diambil memang 10 mL, tetapi larutannya menjadi 25 kali lebih encer, bukan 10 kali.' },
          { text: '0,85 mol/L', why: 'Benar. 0,034 × 250 ÷ 10 = 0,85.', right: true },
        ] },
        { q: 'Satu liter minuman sirop mengandung 0,40 mol gula. Kamu meminum separuhnya lalu mengisi botol dengan air sampai satu liter lagi. Seberapa pekat sekarang?', options: [
          { text: '0,40 mol/L, karena botolnya penuh lagi', why: 'Airnya tidak membawa gula.' },
          { text: '0,20 mol/L', why: 'Benar. Tersisa 0,20 mol gula, kembali dalam satu liter.', right: true },
          { text: '0,10 mol/L', why: 'Kamu membaginya dua kali. Meminumnya mengurangi gula, tetapi sisanya tidak menjadi lebih encer.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils separate the amount of a substance from its concentration: diluting changes the second and not the first.',
        time: '45 to 60 minutes',
        before: 'Show two glasses with the same spoonful of syrup and different amounts of water. Ask in which there is more sugar and which tastes sweeter.',
        during: 'Pupils write the calculation before they set the mass. A reading that does not fit is a reason to look at the units: mL or litres?',
        after: 'Compare the ways in which groups diluted X. Why do they all lead to the same result, although the readings differ?',
        answers: [
          '5.8 g of NaCl: 0.0992 mol/L in 1000 mL and 0.1985 mol/L in 500 mL. 5.8 g of glucose in 1000 mL: 0.0322 mol/L.',
          '500 mL with 0.100 mol/L of CuSO₄ needs 0.050 mol, so 8.0 g. The meter shows 0.1002 mol/L.',
          '25 mL of it in 250 mL: 0.0100 mol/L.',
          'X: 10 mL in 100 mL reads 0.0850 mol/L, so X has 0.85 mol/L.',
          'Try this 1: 1.5 g (0.1027 mol/L). Try this 2: about 18 g stays at the bottom of 100 mL; in 250 mL everything dissolves.',
          'Try this 3: a dilution of 20 times, for example 5 mL into 100 mL, 25 mL into 500 mL or 50 mL into 1000 mL.',
        ],
        listen: '“After diluting there is less salt.” Ask where the salt that was in the pipette has gone.',
        oneDevice: 'One group chooses mass and flask, the next calculates the reading, a third sets the meter. Swap the roles after each solution.',
      },
      id: {
        goal: 'Siswa membedakan jumlah zat dari konsentrasinya: pengenceran mengubah yang kedua, bukan yang pertama.',
        time: '45 sampai 60 menit',
        before: 'Tunjukkan dua gelas dengan satu sendok sirop yang sama dan air yang berbeda banyaknya. Tanyakan gelas mana yang gulanya lebih banyak dan mana yang lebih manis.',
        during: 'Siswa menuliskan hitungannya sebelum mengatur massa. Bacaan yang tidak cocok menjadi alasan untuk memeriksa satuan: mL atau liter?',
        after: 'Bandingkan cara kelompok mengencerkan X. Mengapa semuanya memberi hasil yang sama, padahal bacaannya berbeda?',
        answers: [
          '5,8 g NaCl: 0,0992 mol/L dalam 1000 mL dan 0,1985 mol/L dalam 500 mL. 5,8 g glukosa dalam 1000 mL: 0,0322 mol/L.',
          '500 mL CuSO₄ 0,100 mol/L memerlukan 0,050 mol, jadi 8,0 g. Alat ukur menunjukkan 0,1002 mol/L.',
          '25 mL darinya dalam 250 mL: 0,0100 mol/L.',
          'X: 10 mL dalam 100 mL terbaca 0,0850 mol/L, jadi X 0,85 mol/L.',
          'Coba ini 1: 1,5 g (0,1027 mol/L). Coba ini 2: sekitar 18 g tersisa di dasar labu 100 mL; dalam 250 mL semuanya larut.',
          'Coba ini 3: pengenceran 20 kali, misalnya 5 mL ke 100 mL, 25 mL ke 500 mL, atau 50 mL ke 1000 mL.',
        ],
        listen: '“Setelah diencerkan garamnya berkurang.” Tanyakan ke mana garam yang tadi ada di pipet.',
        oneDevice: 'Satu kelompok memilih massa dan labu, kelompok berikutnya menghitung bacaannya, kelompok ketiga memasang alat ukur. Tukar peran setelah setiap larutan.',
      },
    },
  },
};
