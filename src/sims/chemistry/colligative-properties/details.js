export default {
  objectives: {
    en: [
      'Measure freezing point, boiling point and osmotic pressure of solutions.',
      'Show with equal amounts in moles that the number of dissolved particles counts.',
      'Calculate a molar mass from a freezing point.',
    ],
    id: [
      'Mengukur titik beku, titik didih, dan tekanan osmotik larutan.',
      'Menunjukkan dengan jumlah mol yang sama bahwa yang menentukan adalah jumlah partikel terlarut.',
      'Menghitung massa molar dari titik beku.',
    ],
  },
  tryThis: {
    en: [
      'A road must stay free of ice at −10 °C. How many grams of NaCl per kg of water are needed at least?',
      'Boiling point of 250 g NaCl in 1 kg of water: how much above 100 °C? Compare with the freezing point.',
      'Which needs more pressure to stop the flow: 100 g of sugar or 10 g of NaCl?',
    ],
    id: [
      'Jalan harus bebas es pada −10 °C. Paling sedikit berapa gram NaCl per kg air yang diperlukan?',
      'Titik didih 250 g NaCl dalam 1 kg air: berapa di atas 100 °C? Bandingkan dengan titik bekunya.',
      'Mana yang memerlukan tekanan lebih besar untuk menghentikan alirannya: 100 g gula atau 10 g NaCl?',
    ],
  },

  learn: {
    background: {
      en: [
        'Dissolve anything in water and four things happen to the water: its vapour pressure falls, it boils at a higher temperature, it freezes at a lower temperature, and it develops an osmotic pressure. These are the colligative properties (from Latin colligatus, "bound together"), and for dilute solutions they depend only on how many dissolved particles there are per kilogram of solvent, not on what the particles are. One mole of sucrose molecules and one mole of ethylene glycol molecules lower the freezing point by the same 1.86 K.',
        'The concentration unit is molality, m = moles of solute per kilogram of solvent, which unlike molarity does not change with temperature. For electrolytes each formula unit gives several particles, counted by the van ’t Hoff factor i: 1 for sugars, about 2 for NaCl (Na⁺ + Cl⁻) and about 3 for CaCl₂ (Ca²⁺ + 2Cl⁻). The working formulas are ΔT_b = i·K_b·m with K_b = 0.512 K·kg/mol for water, and ΔT_f = i·K_f·m with K_f = 1.86 K·kg/mol. Because K_f is 3.6 times K_b, the freezing point shifts much more than the boiling point, which is why salt is so effective on icy roads.',
        'The common cause is that dissolved particles make it harder for water molecules to leave the liquid, both into the vapour and into the ice. For the vapour this is Raoult’s law: P = x_water·P°, where x_water is the mole fraction of water. Because the vapour pressure is lower, 1 atm is reached only at a higher temperature (boiling-point elevation). For the same reason ice and solution are in balance only at a lower temperature (freezing-point depression). In the figure the shifts are exaggerated: a real 1 mol/kg solution moves the boiling point by only half a degree.',
        'Osmotic pressure is the colligative property with the largest numbers. If pure water and a solution are separated by a membrane that lets water through but not the solute, water flows into the solution until an extra pressure π stops it. The van ’t Hoff equation π = i·M·R·T looks like the ideal-gas law and gives about 24.5 atm for 1 mol/L of sugar at 25 °C, a column of water over 250 m high. Blood plasma has about 7.6 atm at 37 °C, which is why fluids for a drip must match it (0.9% NaCl). The simulation starts from measured freezing points, so its salts do not follow the simple law exactly: ions attract each other and act as slightly fewer particles, and in concentrated CaCl₂ they bind so much water that they act as more than three. The same number of effective particles is used for boiling and osmosis, which is a simplification.',
      ],
      id: [
        'Larutkan apa pun dalam air dan empat hal terjadi pada air itu: tekanan uapnya turun, mendidih pada suhu lebih tinggi, membeku pada suhu lebih rendah, dan timbul tekanan osmotik. Inilah sifat koligatif (dari bahasa Latin colligatus, "terikat bersama"), dan untuk larutan encer sifat ini hanya bergantung pada jumlah partikel terlarut per kilogram pelarut, bukan pada jenis partikelnya. Satu mol molekul sukrosa dan satu mol molekul etilen glikol menurunkan titik beku dengan nilai yang sama, 1,86 K.',
        'Satuan konsentrasinya adalah molalitas, m = mol zat terlarut per kilogram pelarut, yang tidak seperti molaritas tidak berubah dengan suhu. Untuk elektrolit, setiap satuan rumus menghasilkan beberapa partikel, dihitung oleh faktor van ’t Hoff i: 1 untuk gula, sekitar 2 untuk NaCl (Na⁺ + Cl⁻), dan sekitar 3 untuk CaCl₂ (Ca²⁺ + 2Cl⁻). Rumus kerjanya ΔT_b = i·K_b·m dengan K_b = 0,512 K·kg/mol untuk air, dan ΔT_f = i·K_f·m dengan K_f = 1,86 K·kg/mol. Karena K_f adalah 3,6 kali K_b, titik beku bergeser jauh lebih besar daripada titik didih; itulah sebabnya garam sangat efektif di jalan yang membeku.',
        'Penyebab bersamanya adalah partikel terlarut membuat molekul air lebih sulit meninggalkan cairan, baik menjadi uap maupun menjadi es. Untuk uap berlaku hukum Raoult: P = x_air·P°, dengan x_air fraksi mol air. Karena tekanan uapnya lebih rendah, 1 atm baru tercapai pada suhu lebih tinggi (kenaikan titik didih). Dengan alasan yang sama, es dan larutan baru seimbang pada suhu lebih rendah (penurunan titik beku). Dalam gambar, pergeserannya dilebih-lebihkan: larutan 1 mol/kg sesungguhnya hanya menggeser titik didih setengah derajat.',
        'Tekanan osmotik adalah sifat koligatif dengan angka terbesar. Jika air murni dan larutan dipisahkan membran yang meloloskan air tetapi tidak zat terlarut, air mengalir ke larutan sampai tekanan tambahan π menghentikannya. Persamaan van ’t Hoff π = i·M·R·T mirip hukum gas ideal dan memberi sekitar 24,5 atm untuk gula 1 mol/L pada 25 °C, setara kolom air lebih dari 250 m. Plasma darah memiliki sekitar 7,6 atm pada 37 °C; karena itu cairan infus harus menyamainya (NaCl 0,9%). Simulasi bertolak dari titik beku hasil pengukuran, sehingga garamnya tidak tepat mengikuti hukum sederhana: ion saling menarik dan bekerja seperti partikel yang sedikit lebih sedikit, dan dalam CaCl₂ pekat ion mengikat begitu banyak air sehingga bekerja seperti lebih dari tiga. Jumlah partikel efektif yang sama dipakai untuk pendidihan dan osmosis; ini penyederhanaan.',
      ],
    },
    figure: {
      caption: {
        en: 'Phase diagram of water (solid lines) and of an aqueous solution (dashed). The lowered vapour-pressure curve pushes the boiling point up by ΔT_b and the freezing point down by ΔT_f, widening the liquid range.',
        id: 'Diagram fase air (garis utuh) dan larutan berair (putus-putus). Kurva tekanan uap yang turun menggeser titik didih naik sebesar ΔT_b dan titik beku turun sebesar ΔT_f, melebarkan rentang cair.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Phase diagram with colligative shifts', 'Diagram fase dengan pergeseran koligatif')}">
  <style>text{font:12px system-ui,sans-serif;fill:currentColor}.s{font-size:10.5px;opacity:.8}.ax{stroke:currentColor;stroke-width:1;opacity:.6}.w{fill:none;stroke:currentColor;stroke-width:2}.sol{fill:none;stroke:#f59e0b;stroke-width:2;stroke-dasharray:6 4}</style>
  <line x1="40" y1="20" x2="40" y2="200" class="ax"/>
  <line x1="40" y1="200" x2="340" y2="200" class="ax"/>
  <text x="190" y="226" text-anchor="middle" class="s">${L('temperature →', 'suhu →')}</text>
  <text x="18" y="110" transform="rotate(-90 18 110)" text-anchor="middle" class="s">${L('pressure →', 'tekanan →')}</text>
  <line x1="40" y1="80" x2="340" y2="80" stroke="currentColor" stroke-width="1" stroke-dasharray="3 4" opacity=".6"/>
  <text x="44" y="75" class="s">1 atm</text>
  <path d="M60 190 Q110 175 130 160" class="w"/>
  <path d="M130 160 C180 130 220 100 262 40" class="w"/>
  <path d="M130 160 L118 25" class="w"/>
  <path d="M130 160 C190 150 240 110 290 40" class="sol"/>
  <path d="M100 166 L88 25" class="sol"/>
  <circle cx="128" cy="80" r="3.5" fill="currentColor"/>
  <circle cx="232" cy="80" r="3.5" fill="currentColor"/>
  <circle cx="96" cy="80" r="3.5" fill="#f59e0b"/>
  <circle cx="256" cy="80" r="3.5" fill="#f59e0b"/>
  <path d="M124 94 L100 94" stroke="#f59e0b" stroke-width="1.6" marker-end="url(#ar)"/>
  <path d="M236 94 L252 94" stroke="#f59e0b" stroke-width="1.6" marker-end="url(#ar)"/>
  <text x="112" y="110" text-anchor="middle" fill="#f59e0b">ΔT_f</text>
  <text x="244" y="110" text-anchor="middle" fill="#f59e0b">ΔT_b</text>
  <text x="70" y="60" class="s">${L('solid', 'padat')}</text>
  <text x="170" y="60" class="s">${L('liquid', 'cair')}</text>
  <text x="270" y="160" class="s">${L('vapour', 'uap')}</text>
  <text x="300" y="140" class="s" fill="#f59e0b">${L('solution', 'larutan')}</text>
  <text x="300" y="124" class="s">${L('pure water', 'air murni')}</text>
  <defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#f59e0b"/></marker></defs>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Colligative properties depend on the number of dissolved particles per kilogram of solvent, not on their chemical identity.',
        'Electrolytes count more than once: the van ’t Hoff factor i is about 2 for NaCl and 3 for CaCl₂, so they have 2–3 times the effect of a sugar at the same molality.',
        'ΔT_b = i·K_b·m and ΔT_f = i·K_f·m; for water K_b = 0.512 and K_f = 1.86 K·kg/mol, so freezing shifts 3.6 times more than boiling.',
        'Raoult’s law, P = x_solvent·P°, is the root cause: a lower vapour pressure means the liquid must be hotter to boil and can be colder before it freezes.',
        'Osmotic pressure π = i·M·R·T is large: 1 mol/L of particles gives about 24 atm at room temperature.',
        'Molality (mol/kg solvent) is used because it does not change when the solution expands or contracts with temperature.',
      ],
      id: [
        'Sifat koligatif bergantung pada jumlah partikel terlarut per kilogram pelarut, bukan pada identitas kimianya.',
        'Elektrolit dihitung lebih dari sekali: faktor van ’t Hoff i sekitar 2 untuk NaCl dan 3 untuk CaCl₂, sehingga efeknya 2–3 kali gula pada molalitas yang sama.',
        'ΔT_b = i·K_b·m dan ΔT_f = i·K_f·m; untuk air K_b = 0,512 dan K_f = 1,86 K·kg/mol, sehingga titik beku bergeser 3,6 kali lebih besar daripada titik didih.',
        'Hukum Raoult, P = x_pelarut·P°, adalah akar penyebabnya: tekanan uap yang lebih rendah berarti cairan harus lebih panas untuk mendidih dan boleh lebih dingin sebelum membeku.',
        'Tekanan osmotik π = i·M·R·T besar: 1 mol/L partikel memberikan sekitar 24 atm pada suhu kamar.',
        'Molalitas (mol/kg pelarut) dipakai karena tidak berubah ketika larutan memuai atau menyusut akibat suhu.',
      ],
    },
    vocabulary: {
      en: [
        ['Colligative property', 'A property of a solution that depends on the concentration of solute particles but not on their identity.'],
        ['Molality (m)', 'Moles of solute per kilogram of solvent, mol/kg.'],
        ['van ’t Hoff factor (i)', 'The number of particles each formula unit of solute produces in solution; 1 for non-electrolytes, ≈2 for NaCl, ≈3 for CaCl₂.'],
        ['Boiling-point elevation (ΔT_b)', 'The increase in boiling point caused by a solute: ΔT_b = i·K_b·m.'],
        ['Freezing-point depression (ΔT_f)', 'The decrease in freezing point caused by a solute: ΔT_f = i·K_f·m.'],
        ['Osmotic pressure (π)', 'The pressure that must be applied to a solution to stop solvent flowing into it through a semipermeable membrane; π = i·M·R·T.'],
        ['Semipermeable membrane', 'A barrier that lets solvent molecules pass but blocks solute particles.'],
      ],
      id: [
        ['Sifat koligatif', 'Sifat larutan yang bergantung pada konsentrasi partikel zat terlarut tetapi tidak pada identitasnya.'],
        ['Molalitas (m)', 'Mol zat terlarut per kilogram pelarut, mol/kg.'],
        ['Faktor van ’t Hoff (i)', 'Jumlah partikel yang dihasilkan setiap satuan rumus zat terlarut dalam larutan; 1 untuk nonelektrolit, ≈2 untuk NaCl, ≈3 untuk CaCl₂.'],
        ['Kenaikan titik didih (ΔT_b)', 'Kenaikan titik didih akibat zat terlarut: ΔT_b = i·K_b·m.'],
        ['Penurunan titik beku (ΔT_f)', 'Penurunan titik beku akibat zat terlarut: ΔT_f = i·K_f·m.'],
        ['Tekanan osmotik (π)', 'Tekanan yang harus diberikan pada larutan untuk menghentikan aliran pelarut ke dalamnya melalui membran semipermeabel; π = i·M·R·T.'],
        ['Membran semipermeabel', 'Penghalang yang meloloskan molekul pelarut tetapi menahan partikel zat terlarut.'],
      ],
    },
    misconceptions: {
      en: [
        ['Salt makes water boil faster.', 'Salt raises the boiling point, so salted water must get slightly hotter before it boils; a teaspoon in a pot changes it by less than 0.1 °C. Any faster cooking comes from the hotter water, not a faster boil.'],
        ['One mole of NaCl has the same effect as one mole of sugar.', 'NaCl dissociates into two ions, so one mole of NaCl gives about two moles of particles and roughly twice the freezing-point depression of one mole of sugar.'],
        ['In osmosis the solute moves through the membrane to even out the concentration.', 'The solute cannot cross. It is the solvent that moves, from the dilute side into the concentrated side, which dilutes the solution and raises its level.'],
        ['The i values of 2 and 3 are exact.', 'They are ideal limits. Attraction between the ions makes real values smaller, about 1.9 for 0.1 mol/kg NaCl and 2.6 for CaCl₂. In concentrated solutions the effect turns around, because the ions bind much of the water.'],
      ],
      id: [
        ['Garam membuat air mendidih lebih cepat.', 'Garam menaikkan titik didih, sehingga air bergaram harus sedikit lebih panas sebelum mendidih; satu sendok teh dalam panci mengubahnya kurang dari 0,1 °C. Masakan matang lebih cepat karena airnya lebih panas, bukan karena mendidih lebih cepat.'],
        ['Satu mol NaCl berefek sama dengan satu mol gula.', 'NaCl terurai menjadi dua ion, sehingga satu mol NaCl memberikan sekitar dua mol partikel dan kira-kira dua kali penurunan titik beku dari satu mol gula.'],
        ['Pada osmosis, zat terlarut berpindah melewati membran untuk menyamakan konsentrasi.', 'Zat terlarut tidak dapat melewati membran. Pelarutlah yang berpindah, dari sisi encer ke sisi pekat, sehingga larutan terencerkan dan permukaannya naik.'],
        ['Nilai i = 2 dan 3 itu eksak.', 'Itu batas ideal. Tarikan antarion membuat nilai nyata lebih kecil, sekitar 1,9 untuk NaCl 0,1 mol/kg dan 2,6 untuk CaCl₂. Dalam larutan pekat pengaruhnya berbalik, karena ion mengikat banyak air.'],
      ],
    },
    realWorld: {
      en: [
        'Road crews spread NaCl down to about −10 °C and switch to CaCl₂ for colder nights, because i ≈ 3 and its high solubility give a brine that stays liquid to about −50 °C.',
        'Engine antifreeze is ethylene glycol; a 50:50 mix with water (very far from dilute) protects to about −37 °C and also raises the boiling point to around 108 °C.',
        'Isotonic saline for intravenous drips is 0.9% NaCl so that its osmotic pressure matches blood cells; pure water would make red cells swell and burst.',
        'Reverse-osmosis desalination plants push seawater against membranes at 50–70 atm, well above its osmotic pressure of about 27 atm, to force fresh water out.',
        'Making ice cream with a salt–ice bath works because the brine can reach −20 °C, cold enough to freeze the sugary cream mixture, which itself freezes below 0 °C.',
      ],
      id: [
        'Petugas jalan menebar NaCl sampai sekitar −10 °C dan beralih ke CaCl₂ pada malam yang lebih dingin, karena i ≈ 3 dan kelarutannya tinggi menghasilkan air garam yang tetap cair sampai sekitar −50 °C.',
        'Antibeku mesin adalah etilen glikol; campuran 50:50 dengan air (sangat jauh dari encer) melindungi sampai sekitar −37 °C dan juga menaikkan titik didih ke sekitar 108 °C.',
        'Larutan garam isotonik untuk infus adalah NaCl 0,9% agar tekanan osmotiknya sama dengan sel darah; air murni akan membuat sel darah merah membengkak dan pecah.',
        'Instalasi desalinasi osmosis balik menekan air laut ke membran pada 50–70 atm, jauh di atas tekanan osmotiknya sekitar 27 atm, untuk memaksa air tawar keluar.',
        'Membuat es krim dengan rendaman es–garam berhasil karena air garamnya bisa mencapai −20 °C, cukup dingin untuk membekukan adonan krim bergula yang titik bekunya sendiri di bawah 0 °C.',
      ],
    },
    questions: {
      en: [
        { q: 'What is the freezing point of a solution of 58.5 g NaCl (1.00 mol) in 500 g of water? Take i = 2.', a: 'm = 1.00 mol / 0.500 kg = 2.00 mol/kg. ΔT_f = 2 × 1.86 × 2.00 = 7.44 K, so the solution freezes at about −7.4 °C.' },
        { q: 'A 0.10 mol/kg solution of an unknown salt freezes at −0.56 °C. How many ions does each formula unit release?', a: 'ΔT_f = 0.56 = i × 1.86 × 0.10, so i = 3.0. Each formula unit gives three particles, as in CaCl₂ or Na₂SO₄.' },
        { q: 'Estimate the osmotic pressure of 0.30 mol/L glucose at 37 °C and explain whether it is suitable for an intravenous drip.', a: 'π = 1 × 0.30 × 0.08206 × 310 = 7.6 atm, matching blood plasma. It is roughly isotonic, which is why 5% glucose (≈0.28 mol/L) is a standard IV fluid.' },
        { q: 'Why does the phase diagram show the freezing point moving much further than the boiling point for the same solution?', a: 'Because K_f (1.86 K·kg/mol) is 3.6 times K_b (0.512 K·kg/mol). Both shifts come from the same vapour-pressure lowering, but the solid–liquid boundary is far more sensitive to it than the liquid–vapour boundary.' },
      ],
      id: [
        { q: 'Berapa titik beku larutan 58,5 g NaCl (1,00 mol) dalam 500 g air? Ambil i = 2.', a: 'm = 1,00 mol / 0,500 kg = 2,00 mol/kg. ΔT_f = 2 × 1,86 × 2,00 = 7,44 K, sehingga larutan membeku pada sekitar −7,4 °C.' },
        { q: 'Larutan 0,10 mol/kg suatu garam tak dikenal membeku pada −0,56 °C. Berapa ion yang dilepaskan tiap satuan rumus?', a: 'ΔT_f = 0,56 = i × 1,86 × 0,10, sehingga i = 3,0. Tiap satuan rumus menghasilkan tiga partikel, seperti CaCl₂ atau Na₂SO₄.' },
        { q: 'Perkirakan tekanan osmotik glukosa 0,30 mol/L pada 37 °C dan jelaskan apakah cocok untuk infus.', a: 'π = 1 × 0,30 × 0,08206 × 310 = 7,6 atm, sama dengan plasma darah. Larutan ini kira-kira isotonik; itulah sebabnya glukosa 5% (≈0,28 mol/L) adalah cairan infus standar.' },
        { q: 'Mengapa diagram fase menunjukkan titik beku bergeser jauh lebih besar daripada titik didih untuk larutan yang sama?', a: 'Karena K_f (1,86 K·kg/mol) adalah 3,6 kali K_b (0,512 K·kg/mol). Kedua pergeseran berasal dari penurunan tekanan uap yang sama, tetapi batas padat–cair jauh lebih peka terhadapnya daripada batas cair–uap.' },
      ],
    },
    quiz: {
      en: [
        { q: '29 g of NaCl and 171 g of sugar are both half a mole. In 1 kg of water the salt freezes at −1.69 °C, the sugar at −0.99 °C. Why?', options: [
          { text: 'Salt splits into two kinds of ions', why: 'Yes. Almost twice as many particles, so almost twice the effect.', right: true },
          { text: 'Salt particles are heavier', why: 'They are much lighter. Mass does not count here.' },
          { text: 'Salt is colder than sugar', why: 'Both start at the same temperature.' },
        ] },
        { q: 'How much does 29 g of salt in 1 kg of water raise the boiling point in the sim?', options: [
          { text: 'By about 10 °C, that is why pasta cooks faster', why: 'Test it. In a kitchen you would not notice the change.' },
          { text: 'By about half a degree', why: 'Yes, 100.46 °C.', right: true },
          { text: 'Not at all', why: 'The thermometer shows a little more than 100 °C.' },
        ] },
        { q: 'A cell with 0.3 mol of particles per kg of water is put into pure water. What happens?', options: [
          { text: 'It shrinks, because its salt moves out', why: 'The membrane holds the dissolved particles back.' },
          { text: 'Nothing, because water is on both sides', why: 'There is less free water inside.' },
          { text: 'Water flows in, it swells and may burst', why: 'Yes. About 7 bar would be needed to stop the flow.', right: true },
        ] },
      ],
      id: [
        { q: '29 g NaCl dan 171 g gula sama-sama setengah mol. Dalam 1 kg air, larutan garam membeku pada −1,69 °C, larutan gula pada −0,99 °C. Mengapa?', options: [
          { text: 'Garam terurai menjadi dua jenis ion', why: 'Benar. Partikelnya hampir dua kali lipat, jadi pengaruhnya hampir dua kali lipat.', right: true },
          { text: 'Partikel garam lebih berat', why: 'Justru jauh lebih ringan. Massa tidak berpengaruh di sini.' },
          { text: 'Garam lebih dingin daripada gula', why: 'Keduanya mulai pada suhu yang sama.' },
        ] },
        { q: 'Berapa kenaikan titik didih oleh 29 g garam dalam 1 kg air di sim?', options: [
          { text: 'Sekitar 10 °C, itulah sebabnya pasta lebih cepat matang', why: 'Ujilah. Di dapur perubahannya tidak akan terasa.' },
          { text: 'Sekitar setengah derajat', why: 'Benar, 100,46 °C.', right: true },
          { text: 'Tidak sama sekali', why: 'Termometernya menunjukkan sedikit di atas 100 °C.' },
        ] },
        { q: 'Sebuah sel dengan 0,3 mol partikel per kg air dimasukkan ke air murni. Apa yang terjadi?', options: [
          { text: 'Mengerut, karena garamnya keluar', why: 'Membrannya menahan partikel terlarut.' },
          { text: 'Tidak ada, karena di kedua sisi ada air', why: 'Di dalam sel air bebasnya lebih sedikit.' },
          { text: 'Air masuk, sel menggembung dan bisa pecah', why: 'Benar. Diperlukan sekitar 7 bar untuk menghentikan alirannya.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils show that dissolved particles are counted, not weighed, and use this to find a molar mass.',
        time: '60 minutes',
        before: 'Put an ice cube into water and another into salt water with a thermometer in each. Collect explanations for the difference.',
        during: 'Let pupils calculate moles before they set the mass. In the second step do not mention ions until somebody finds the factor.',
        after: 'Ask why ships do not simply drink the sea: which pressure is needed to press fresh water out of 35 g of salt per kg?',
        answers: [
          'Antifreeze 0, 50, 100, 150, 200 g: 0, −1.50, −3.03, −4.57 and −6.19 °C, almost a straight line.',
          'Half a mole each: sugar −0.99, antifreeze −0.93, NaCl −1.69, CaCl₂ −2.47 °C. Salts split into ions, into two and three particles.',
          'NaCl 29 g: 100.46 °C, 58 g: 100.93 °C. Nobody notices that in a kitchen.',
          'About 9 g of NaCl per kg (7.0 bar), like the saline for a drip.',
          'X: −1.04 °C, so 1.04 ÷ 1.86 = 0.56 mol in 100 g, about 180 g/mol. It is glucose.',
          'Try this 1: about 164 g. Try this 2: 4.53 °C above; the freezing point is 16.46 °C lower. Try this 3: 10 g of NaCl, 7.8 against 7.5 bar.',
        ],
        listen: '“Salt melts ice because it is warm.” Put a thermometer into the mixture: it gets colder.',
        oneDevice: 'Each group gets one substance and calculates the grams for half a mole. The results go on one number line.',
      },
      id: {
        goal: 'Siswa menunjukkan bahwa partikel terlarut dihitung, bukan ditimbang, dan memakainya untuk mencari massa molar.',
        time: '60 menit',
        before: 'Masukkan es batu ke air dan satu lagi ke air garam, masing-masing dengan termometer. Kumpulkan penjelasan untuk perbedaannya.',
        during: 'Minta siswa menghitung mol sebelum mengatur massa. Pada langkah kedua, jangan menyebut ion sebelum ada yang menemukan faktornya.',
        after: 'Tanyakan mengapa kapal tidak langsung meminum air laut: tekanan berapa yang diperlukan untuk memeras air tawar dari 35 g garam per kg?',
        answers: [
          'Antibeku 0, 50, 100, 150, 200 g: 0; −1,50; −3,03; −4,57; dan −6,19 °C, hampir garis lurus.',
          'Masing-masing setengah mol: gula −0,99, antibeku −0,93, NaCl −1,69, CaCl₂ −2,47 °C. Garam terurai menjadi ion, dua dan tiga partikel.',
          'NaCl 29 g: 100,46 °C, 58 g: 100,93 °C. Di dapur tidak akan terasa.',
          'Sekitar 9 g NaCl per kg (7,0 bar), seperti cairan infus.',
          'X: −1,04 °C, jadi 1,04 ÷ 1,86 = 0,56 mol dalam 100 g, sekitar 180 g/mol. Zatnya glukosa.',
          'Coba ini 1: sekitar 164 g. Coba ini 2: 4,53 °C di atasnya; titik bekunya turun 16,46 °C. Coba ini 3: 10 g NaCl, 7,8 dibandingkan 7,5 bar.',
        ],
        listen: '“Garam mencairkan es karena hangat.” Masukkan termometer ke campurannya: suhunya justru turun.',
        oneDevice: 'Setiap kelompok mendapat satu zat dan menghitung gram untuk setengah mol. Hasilnya dipasang pada satu garis bilangan.',
      },
    },
  },
};
