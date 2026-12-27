// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Read a boiling point and a heat of vaporisation from a heating curve.',
      'Explain with dispersion forces why boiling points rise with the size of similar molecules.',
      'Recognise hydrogen bonding from a boiling point that is far too high for the mass.',
    ],
    id: [
      'Membaca titik didih dan kalor penguapan dari kurva pemanasan.',
      'Menjelaskan dengan gaya dispersi mengapa titik didih naik dengan ukuran molekul yang serupa.',
      'Mengenali ikatan hidrogen dari titik didih yang jauh terlalu tinggi untuk massanya.',
    ],
  },
  tryThis: {
    en: [
      'H₂S and H₂O: how much more heat does one mole of water need just for boiling?',
      'Which of the ten known liquids needs the least heat for boiling?',
      'One molecule is seven times as heavy as water, yet it boils 135 °C lower. Which one?',
    ],
    id: [
      'H₂S dan H₂O: berapa kalor lebih yang diperlukan satu mol air hanya untuk mendidih?',
      'Zat mana dari sepuluh zat cair yang dikenal memerlukan kalor paling sedikit untuk mendidih?',
      'Suatu molekul tujuh kali lebih berat daripada air, tetapi mendidih 135 °C lebih rendah. Yang mana?',
    ],
  },

  learn: {
    background: {
      en: [
        'The covalent bonds inside a molecule are strong (hundreds of kJ/mol) and do not break when a liquid boils. What breaks is the much weaker attraction between molecules, the intermolecular forces, typically 1–40 kJ/mol. Three kinds matter here. London dispersion forces exist between all molecules: the electron cloud flickers into momentary dipoles that induce dipoles in neighbours. They grow with the number of electrons, so roughly with molar mass and molecular size: CH₄ (M = 16) boils at −161.5 °C, C₂H₆ (30) at −88.6 °C, C₃H₈ (44) at −42.1 °C, and the noble gases Ne (20) and Ar (40) follow the same rule at −246 and −186 °C.',
        'Polar molecules add dipole–dipole attraction between their permanent δ+ and δ− ends. It is usually weaker than people expect. Down the hydrogen halides the dipole moment falls (HCl 1.08 D, HBr 0.82 D, HI 0.44 D) yet the boiling point rises (−85, −67, −35 °C), because the growing dispersion force of the heavier, more polarisable halogen outweighs the shrinking dipole. Hydrogen bonding is the strong special case: a hydrogen bonded to N, O or F is almost bare of electrons and is pulled strongly toward a lone pair on a neighbouring N, O or F. Each hydrogen bond is worth about 20 kJ/mol, several times a typical dipole–dipole attraction.',
        'The figure shows how large the effect is. In groups 14 to 17 the boiling point of the hydrides falls from period 5 to period 3 as dispersion weakens. Extending each trend to period 2 predicts roughly −80 °C for H₂O, −100 °C for HF and −110 °C for NH₃ (the dashed points). The real values are 100 °C, 19.5 °C and −33 °C: water boils about 180 K higher than its mass alone would allow, because each molecule can form up to four hydrogen bonds. CH₄, with no hydrogen bonding, lies exactly where the group 14 trend puts it.',
        'In the simulation one mole of liquid takes up heat, starting just above its melting point. First the temperature rises. At the boiling point it stops, although heat is still flowing in: now the energy separates the molecules instead of making them faster. The length of this flat part is the heat of vaporisation, 8.2 kJ/mol for methane and 40.7 kJ/mol for water, a direct measure of how firmly the molecules hold on to each other. When the last drop is gone, the temperature rises again. The model uses measured boiling points and heats of vaporisation. The heat capacities are rounded and constant, and evaporation below the boiling point is left out.',
      ],
      id: [
        'Ikatan kovalen di dalam molekul bersifat kuat (ratusan kJ/mol) dan tidak putus ketika cairan mendidih. Yang putus adalah tarikan antarmolekul yang jauh lebih lemah, yaitu gaya antarmolekul, umumnya 1–40 kJ/mol. Tiga jenis penting di sini. Gaya dispersi London ada di antara semua molekul: awan elektron berkedip menjadi dipol sesaat yang mengimbas dipol pada tetangganya. Gaya ini membesar seiring jumlah elektron, jadi kira-kira seiring massa molar dan ukuran molekul: CH₄ (M = 16) mendidih pada −161,5 °C, C₂H₆ (30) pada −88,6 °C, C₃H₈ (44) pada −42,1 °C, dan gas mulia Ne (20) dan Ar (40) mengikuti aturan yang sama pada −246 dan −186 °C.',
        'Molekul polar menambahkan tarikan dipol–dipol antara ujung δ+ dan δ− permanennya. Tarikan ini biasanya lebih lemah daripada yang disangka. Menuruni hidrogen halida, momen dipol turun (HCl 1,08 D, HBr 0,82 D, HI 0,44 D) tetapi titik didih naik (−85, −67, −35 °C), karena gaya dispersi yang membesar dari halogen yang lebih berat dan lebih mudah terpolarisasi mengalahkan dipol yang mengecil. Ikatan hidrogen adalah kasus khusus yang kuat: hidrogen yang terikat pada N, O, atau F hampir gundul dari elektron dan tertarik kuat ke pasangan bebas pada N, O, atau F tetangganya. Setiap ikatan hidrogen bernilai sekitar 20 kJ/mol, beberapa kali tarikan dipol–dipol biasa.',
        'Gambar menunjukkan seberapa besar pengaruhnya. Pada golongan 14 sampai 17 titik didih hidrida turun dari periode 5 ke periode 3 karena dispersi melemah. Memperpanjang tiap tren ke periode 2 memprediksi kira-kira −80 °C untuk H₂O, −100 °C untuk HF, dan −110 °C untuk NH₃ (titik putus-putus). Nilai sebenarnya adalah 100 °C, 19,5 °C, dan −33 °C: air mendidih sekitar 180 K lebih tinggi daripada yang sesuai dengan massanya saja, karena setiap molekul dapat membentuk hingga empat ikatan hidrogen. CH₄, tanpa ikatan hidrogen, terletak tepat di tempat yang diprediksi tren golongan 14.',
        'Dalam simulasi satu mol zat cair menyerap kalor, mulai tepat di atas titik lelehnya. Mula-mula suhunya naik. Pada titik didih suhunya berhenti, padahal kalor masih mengalir masuk: sekarang energinya memisahkan molekul, bukan membuatnya lebih cepat. Panjang bagian datar ini adalah kalor penguapan, 8,2 kJ/mol untuk metana dan 40,7 kJ/mol untuk air, ukuran langsung seberapa kuat molekul saling berpegangan. Setelah tetes terakhir habis, suhunya naik lagi. Model ini memakai titik didih dan kalor penguapan hasil pengukuran. Kapasitas kalornya dibulatkan dan tetap, dan penguapan di bawah titik didih diabaikan.',
      ],
    },
    figure: {
      caption: {
        en: 'Boiling points of the group 14–17 hydrides against period. Groups 15, 16 and 17 fall from period 5 to 3 as dispersion weakens, then jump for NH₃, H₂O and HF because of hydrogen bonding. CH₄ has no hydrogen bonding and follows the trend. Dashed markers show where the period-2 points would lie without hydrogen bonds.',
        id: 'Titik didih hidrida golongan 14–17 terhadap periode. Golongan 15, 16, dan 17 turun dari periode 5 ke 3 karena dispersi melemah, lalu melonjak untuk NH₃, H₂O, dan HF karena ikatan hidrogen. CH₄ tidak berikatan hidrogen dan mengikuti tren. Penanda putus-putus menunjukkan letak titik periode 2 tanpa ikatan hidrogen.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const x = (p) => 70 + (p - 2) * 80;
        const y = (t) => (205 - ((t + 270) / 400) * 180).toFixed(1);
        const series = [
          ['#94a3b8', [-161.5, -111.8, -88.1, -52.0], ['CH₄', 'SiH₄', 'GeH₄', 'SnH₄']],
          ['#60a5fa', [-33.3, -87.7, -62.5, -17.0], ['NH₃', 'PH₃', 'AsH₃', 'SbH₃']],
          ['#f87171', [100.0, -60.3, -41.3, -2.0], ['H₂O', 'H₂S', 'H₂Se', 'H₂Te']],
          ['#4ade80', [19.5, -85.0, -66.8, -35.4], ['HF', 'HCl', 'HBr', 'HI']],
        ];
        let body = '';
        series.forEach(([c, v, n], si) => {
          const pts = v.map((t, i) => `${x(i + 2)},${y(t)}`).join(' ');
          body += `<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="2"/>`;
          if (si > 0) {
            const exp = v[1] - (v[2] - v[1]);
            body += `<line x1="${x(3)}" y1="${y(v[1])}" x2="${x(2)}" y2="${y(exp)}" stroke="${c}" stroke-width="1" stroke-dasharray="3 3"/><circle cx="${x(2)}" cy="${y(exp)}" r="3" fill="none" stroke="${c}"/>`;
          }
          v.forEach((t, i) => { body += `<circle cx="${x(i + 2)}" cy="${y(t)}" r="3.2" fill="${c}"/>`; });
          const dy = si === 1 ? 14 : -6;
          body += `<text x="${x(2) - 6}" y="${(Number(y(v[0])) + (si === 0 ? 12 : 4)).toFixed(1)}" text-anchor="end" fill="${c}">${n[0]}</text>`;
          body += `<text x="${x(5) + 6}" y="${(Number(y(v[3])) + 4).toFixed(1)}" fill="${c}">${n[3]}</text>`;
          body += `<text x="${x(3)}" y="${(Number(y(v[1])) + dy).toFixed(1)}" text-anchor="middle" fill="${c}" style="font-size:9px">${n[1]}</text>`;
        });
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Boiling points of group 14 to 17 hydrides by period', 'Titik didih hidrida golongan 14 sampai 17 menurut periode')}">
  <style>text{font:10px system-ui,sans-serif;fill:currentColor}.ax{stroke:currentColor;stroke-width:1;opacity:.5}.g{stroke:currentColor;stroke-width:.5;opacity:.25}</style>
  <line x1="70" y1="25" x2="70" y2="205" class="ax"/><line x1="70" y1="205" x2="330" y2="205" class="ax"/>
  <line x1="70" y1="${y(0)}" x2="330" y2="${y(0)}" class="g"/><line x1="70" y1="${y(-100)}" x2="330" y2="${y(-100)}" class="g"/><line x1="70" y1="${y(-200)}" x2="330" y2="${y(-200)}" class="g"/><line x1="70" y1="${y(100)}" x2="330" y2="${y(100)}" class="g"/>
  <text x="64" y="${(Number(y(100)) + 3).toFixed(1)}" text-anchor="end">100</text><text x="64" y="${(Number(y(0)) + 3).toFixed(1)}" text-anchor="end">0</text><text x="64" y="${(Number(y(-100)) + 3).toFixed(1)}" text-anchor="end">−100</text><text x="64" y="${(Number(y(-200)) + 3).toFixed(1)}" text-anchor="end">−200</text>
  <text x="14" y="120" transform="rotate(-90 14 120)" text-anchor="middle">${L('boiling point (°C)', 'titik didih (°C)')}</text>
  <text x="${x(2)}" y="220" text-anchor="middle">2</text><text x="${x(3)}" y="220" text-anchor="middle">3</text><text x="${x(4)}" y="220" text-anchor="middle">4</text><text x="${x(5)}" y="220" text-anchor="middle">5</text>
  <text x="200" y="234" text-anchor="middle">${L('period of central atom', 'periode atom pusat')}</text>
  ${body}
  <text x="150" y="16" text-anchor="middle" style="font-weight:bold">${L('H-bonding lifts NH₃, H₂O, HF off the trend', 'Ikatan H mengangkat NH₃, H₂O, HF dari tren')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Boiling breaks intermolecular forces (1–40 kJ/mol), not covalent bonds (hundreds of kJ/mol); stronger forces mean a higher boiling point.',
        'London dispersion acts between all molecules and grows with electron count and size: CH₄ −161.5 °C → C₂H₆ −88.6 °C → C₃H₈ −42.1 °C; Ne −246 °C → Ar −186 °C.',
        'Dipole–dipole forces add to dispersion in polar molecules but are often outweighed by it: HCl (μ 1.08 D) boils 50 K below HI (μ 0.44 D) because HI has far more electrons.',
        'Hydrogen bonding (H on N, O or F attracted to a lone pair on N, O or F) is about 20 kJ/mol per bond and lifts H₂O, HF and NH₃ 80–180 K above the dispersion trend.',
        'Kinetic theory: v_rms = √(3RT/M). At a given temperature lighter molecules move faster, but it is the attraction strength, not speed, that decides when the liquid boils.',
        'While a liquid boils, its temperature stays the same: the heat goes into separating the molecules (40.7 kJ per mole of water).',
      ],
      id: [
        'Pendidihan memutus gaya antarmolekul (1–40 kJ/mol), bukan ikatan kovalen (ratusan kJ/mol); gaya yang lebih kuat berarti titik didih lebih tinggi.',
        'Dispersi London bekerja di antara semua molekul dan membesar seiring jumlah elektron dan ukuran: CH₄ −161,5 °C → C₂H₆ −88,6 °C → C₃H₈ −42,1 °C; Ne −246 °C → Ar −186 °C.',
        'Gaya dipol–dipol menambah dispersi pada molekul polar tetapi sering kalah olehnya: HCl (μ 1,08 D) mendidih 50 K di bawah HI (μ 0,44 D) karena HI memiliki jauh lebih banyak elektron.',
        'Ikatan hidrogen (H pada N, O, atau F yang tertarik ke pasangan bebas pada N, O, atau F) bernilai sekitar 20 kJ/mol per ikatan dan mengangkat H₂O, HF, dan NH₃ 80–180 K di atas tren dispersi.',
        'Teori kinetik: v_rms = √(3RT/M). Pada suhu tertentu molekul yang lebih ringan bergerak lebih cepat, tetapi kekuatan tarikanlah, bukan laju, yang menentukan kapan cairan mendidih.',
        'Selama zat cair mendidih, suhunya tetap: kalornya dipakai untuk memisahkan molekul (40,7 kJ per mol air).',
      ],
    },
    vocabulary: {
      en: [
        ['Intermolecular force', 'An attraction between separate molecules; much weaker than the covalent bonds within a molecule.'],
        ['London dispersion force', 'Attraction caused by momentary, flickering dipoles in electron clouds; present between all molecules and stronger for larger, heavier ones.'],
        ['Dipole–dipole force', 'Attraction between the permanent δ+ end of one polar molecule and the δ− end of another.'],
        ['Hydrogen bond', 'An unusually strong dipole attraction between an H atom bonded to N, O or F and a lone pair on N, O or F in another molecule.'],
        ['Dipole moment (μ)', 'A measure of how polar a molecule is, in debye (D); H₂O 1.85 D, HCl 1.08 D, CH₄ 0 D.'],
        ['Boiling point', 'The temperature at which a liquid\'s vapour pressure equals the external pressure (here 1 atm) and bubbles of vapour form throughout the liquid.'],
        ['v_rms', 'Root-mean-square speed of gas molecules, √(3RT/M), where R = 8.314 J/(mol·K), T is in kelvin and M in kg/mol.'],
      ],
      id: [
        ['Gaya antarmolekul', 'Tarikan antara molekul-molekul yang terpisah; jauh lebih lemah daripada ikatan kovalen di dalam molekul.'],
        ['Gaya dispersi London', 'Tarikan akibat dipol sesaat yang berkedip dalam awan elektron; ada di antara semua molekul dan lebih kuat untuk molekul yang lebih besar dan berat.'],
        ['Gaya dipol–dipol', 'Tarikan antara ujung δ+ permanen satu molekul polar dan ujung δ− molekul lainnya.'],
        ['Ikatan hidrogen', 'Tarikan dipol yang luar biasa kuat antara atom H yang terikat pada N, O, atau F dan pasangan bebas pada N, O, atau F di molekul lain.'],
        ['Momen dipol (μ)', 'Ukuran seberapa polar suatu molekul, dalam debye (D); H₂O 1,85 D, HCl 1,08 D, CH₄ 0 D.'],
        ['Titik didih', 'Suhu ketika tekanan uap cairan sama dengan tekanan luar (di sini 1 atm) dan gelembung uap terbentuk di seluruh cairan.'],
        ['v_rms', 'Laju akar rata-rata kuadrat molekul gas, √(3RT/M), dengan R = 8,314 J/(mol·K), T dalam kelvin, dan M dalam kg/mol.'],
      ],
    },
    misconceptions: {
      en: [
        ['When water boils, H₂O molecules split into hydrogen and oxygen.', 'No covalent bond breaks. Boiling only separates whole molecules from one another by overcoming hydrogen bonds; steam is still H₂O.'],
        ['The more polar a molecule, the higher its boiling point.', 'Not reliably. HCl is the most polar hydrogen halide but has the lowest boiling point, because dispersion forces grow faster down the group than the dipole shrinks.'],
        ['Hydrogen bonds are the bonds between H and O inside a water molecule.', 'Those are covalent O–H bonds (about 460 kJ/mol). A hydrogen bond is the weaker attraction (about 20 kJ/mol) between the H of one molecule and the O of a neighbour.'],
        ['Heavier molecules move faster because they have more energy.', 'At the same temperature all gases have the same average kinetic energy, so heavier molecules move more slowly: v_rms = √(3RT/M). At 25 °C H₂O averages 640 m/s and HI 240 m/s.'],
      ],
      id: [
        ['Ketika air mendidih, molekul H₂O terpecah menjadi hidrogen dan oksigen.', 'Tidak ada ikatan kovalen yang putus. Pendidihan hanya memisahkan molekul utuh satu dari yang lain dengan mengatasi ikatan hidrogen; uap air tetap H₂O.'],
        ['Semakin polar suatu molekul, semakin tinggi titik didihnya.', 'Tidak selalu. HCl adalah hidrogen halida paling polar tetapi titik didihnya paling rendah, karena gaya dispersi membesar lebih cepat menuruni golongan daripada menyusutnya dipol.'],
        ['Ikatan hidrogen adalah ikatan antara H dan O di dalam molekul air.', 'Itu ikatan kovalen O–H (sekitar 460 kJ/mol). Ikatan hidrogen adalah tarikan yang lebih lemah (sekitar 20 kJ/mol) antara H satu molekul dan O molekul tetangganya.'],
        ['Molekul yang lebih berat bergerak lebih cepat karena energinya lebih besar.', 'Pada suhu yang sama semua gas memiliki energi kinetik rata-rata yang sama, sehingga molekul yang lebih berat bergerak lebih lambat: v_rms = √(3RT/M). Pada 25 °C H₂O rata-rata 640 m/s dan HI 240 m/s.'],
      ],
    },
    realWorld: {
      en: [
        'Water is liquid over the 0–100 °C range that life needs only because of hydrogen bonding; a molecule of its size without it would boil near −80 °C, and there would be no oceans.',
        'LPG (propane and butane) is stored as a liquid under modest pressure because its dispersion forces are weak: propane boils at −42 °C, so it vaporises the moment the valve opens.',
        'Hydrogen bonds hold the two strands of DNA together and fold proteins into shape; they are strong enough to be stable at body temperature yet weak enough to unzip when needed.',
        'Perfume and nail-polish remover (acetone, b.p. 56 °C) evaporate fast because their intermolecular forces are weaker than water\'s, even though acetone\'s molar mass is three times larger.',
        'Liquefying natural gas for shipping requires cooling methane to −162 °C, just below its boiling point, in insulated tanks; the energy cost is a direct consequence of its weak dispersion forces.',
      ],
      id: [
        'Air berwujud cair pada rentang 0–100 °C yang dibutuhkan kehidupan hanya karena ikatan hidrogen; molekul seukuran itu tanpa ikatan hidrogen akan mendidih sekitar −80 °C, dan tidak akan ada lautan.',
        'LPG (propana dan butana) disimpan sebagai cairan di bawah tekanan sedang karena gaya dispersinya lemah: propana mendidih pada −42 °C, sehingga menguap seketika saat katup dibuka.',
        'Ikatan hidrogen menyatukan dua untai DNA dan melipat protein ke bentuknya; cukup kuat untuk stabil pada suhu tubuh namun cukup lemah untuk dibuka saat diperlukan.',
        'Parfum dan pembersih cat kuku (aseton, t.d. 56 °C) menguap cepat karena gaya antarmolekulnya lebih lemah daripada air, meskipun massa molar aseton tiga kali lebih besar.',
        'Mencairkan gas alam untuk pengiriman memerlukan pendinginan metana hingga −162 °C, tepat di bawah titik didihnya, dalam tangki berinsulasi; biaya energinya adalah akibat langsung gaya dispersinya yang lemah.',
      ],
    },
    questions: {
      en: [
        { q: 'CH₄ (M = 16.0) boils at −161.5 °C and H₂O (M = 18.0) at 100 °C. Explain the 260 K difference.', a: 'Their dispersion forces are similar because the molar masses are similar. Water, however, has two O–H bonds and two lone pairs on O, so each molecule forms up to four hydrogen bonds (about 20 kJ/mol each). Methane\'s C–H bonds are nearly non-polar and cannot hydrogen-bond, so only weak dispersion holds its liquid together.' },
        { q: 'Arrange HCl, HBr and HI in order of increasing boiling point and justify the order, given that their dipole moments are 1.08, 0.82 and 0.44 D.', a: 'HCl (−85 °C) < HBr (−67 °C) < HI (−35 °C). The dipole–dipole contribution falls along the series, but the dispersion contribution rises steeply as the halogen gains electrons (Cl 17, Br 35, I 53) and becomes more polarisable. Dispersion dominates, so the heaviest boils highest.' },
        { q: 'Use the figure with the hydrides: estimate the boiling point water would have if it followed the group 16 dispersion trend, and state how much hydrogen bonding adds.', a: 'Extrapolating from H₂Te (−2 °C) → H₂Se (−41 °C) → H₂S (−60 °C) gives roughly −80 °C for period 2. The real value is 100 °C, so hydrogen bonding adds about 180 K.' },
        { q: 'Calculate v_rms for N₂ (M = 28.0 g/mol) at 25 °C and compare it with H₂O. Does the faster gas have the lower boiling point?', a: 'v_rms = √(3 × 8.314 × 298 / 0.0280) ≈ 515 m/s, slower than H₂O (≈ 640 m/s). N₂ boils at −196 °C, far below water, so no: speed at a given temperature depends only on mass, whereas the boiling point depends on the strength of the intermolecular forces.' },
      ],
      id: [
        { q: 'CH₄ (M = 16,0) mendidih pada −161,5 °C dan H₂O (M = 18,0) pada 100 °C. Jelaskan selisih 260 K ini.', a: 'Gaya dispersi keduanya serupa karena massa molarnya serupa. Namun air memiliki dua ikatan O–H dan dua pasangan bebas pada O, sehingga setiap molekul membentuk hingga empat ikatan hidrogen (sekitar 20 kJ/mol masing-masing). Ikatan C–H metana hampir nonpolar dan tidak dapat berikatan hidrogen, sehingga hanya dispersi lemah yang menyatukan cairannya.' },
        { q: 'Urutkan HCl, HBr, dan HI menurut titik didih yang meningkat dan jelaskan urutannya, mengingat momen dipolnya 1,08, 0,82, dan 0,44 D.', a: 'HCl (−85 °C) < HBr (−67 °C) < HI (−35 °C). Sumbangan dipol–dipol turun sepanjang deret, tetapi sumbangan dispersi naik tajam karena halogen bertambah elektron (Cl 17, Br 35, I 53) dan lebih mudah terpolarisasi. Dispersi mendominasi, sehingga yang terberat mendidih paling tinggi.' },
        { q: 'Gunakan gambar hidrida: taksir titik didih air jika mengikuti tren dispersi golongan 16, dan sebutkan berapa yang ditambahkan ikatan hidrogen.', a: 'Ekstrapolasi dari H₂Te (−2 °C) → H₂Se (−41 °C) → H₂S (−60 °C) memberi kira-kira −80 °C untuk periode 2. Nilai sebenarnya 100 °C, jadi ikatan hidrogen menambah sekitar 180 K.' },
        { q: 'Hitung v_rms untuk N₂ (M = 28,0 g/mol) pada 25 °C dan bandingkan dengan H₂O. Apakah gas yang lebih cepat memiliki titik didih lebih rendah?', a: 'v_rms = √(3 × 8,314 × 298 / 0,0280) ≈ 515 m/s, lebih lambat daripada H₂O (≈ 640 m/s). N₂ mendidih pada −196 °C, jauh di bawah air, jadi tidak: laju pada suhu tertentu hanya bergantung pada massa, sedangkan titik didih bergantung pada kekuatan gaya antarmolekul.' },
      ],
    },
    quiz: {
      en: [
        { q: 'While water boils in the sim, heat keeps flowing in but the thermometer stays at 100 °C. Where does the heat go?', options: [
          { text: 'It splits water into hydrogen and oxygen', why: 'That would take 926 kJ per mole, not 41. Steam is still water.' },
          { text: 'It pulls the molecules apart from each other', why: 'Yes. 40.7 kJ per mole are needed to undo the attraction between them.', right: true },
          { text: 'It gets lost, because the thermometer is too slow', why: 'The flat part is just as long however slowly you heat.' },
        ] },
        { q: 'From HCl to HI the dipole falls from 1.08 to 0.44 D, but the boiling point rises from −85 to −35 °C. Why?', options: [
          { text: 'Hydrogen bonds get stronger from HCl to HI', why: 'Strong hydrogen bonds need H on N, O or F.' },
          { text: 'The bond inside the molecule gets stronger', why: 'It gets weaker, and boiling does not break it.' },
          { text: 'Dispersion forces grow with the number of electrons', why: 'Yes. They outweigh the smaller dipole.', right: true },
        ] },
        { q: 'Pentane and butan-1-ol have almost the same molar mass (72 and 74 g/mol). Butan-1-ol has an O–H group. Which boils higher?', options: [
          { text: 'Butan-1-ol, by about 80 °C', why: 'Yes. It forms hydrogen bonds: 118 °C against 36 °C.', right: true },
          { text: 'Both almost equal, because the mass is equal', why: 'That works for similar molecules only. Remember X and Y.' },
          { text: 'Pentane, because it has more hydrogen atoms', why: 'Hydrogen on carbon forms no hydrogen bonds.' },
        ] },
      ],
      id: [
        { q: 'Saat air mendidih di sim, kalor terus masuk tetapi termometer tetap 100 °C. Ke mana kalornya?', options: [
          { text: 'Memecah air menjadi hidrogen dan oksigen', why: 'Itu memerlukan 926 kJ per mol, bukan 41. Uap tetaplah air.' },
          { text: 'Memisahkan molekul satu dari yang lain', why: 'Benar. Diperlukan 40,7 kJ per mol untuk melepaskan tarikan di antaranya.', right: true },
          { text: 'Hilang, karena termometernya terlalu lambat', why: 'Bagian datarnya sama panjang meskipun dipanaskan pelan-pelan.' },
        ] },
        { q: 'Dari HCl ke HI dipolnya turun dari 1,08 menjadi 0,44 D, tetapi titik didihnya naik dari −85 menjadi −35 °C. Mengapa?', options: [
          { text: 'Ikatan hidrogen makin kuat dari HCl ke HI', why: 'Ikatan hidrogen yang kuat memerlukan H pada N, O, atau F.' },
          { text: 'Ikatan di dalam molekulnya makin kuat', why: 'Justru makin lemah, dan pendidihan tidak memutusnya.' },
          { text: 'Gaya dispersi membesar dengan jumlah elektron', why: 'Benar. Gaya ini mengalahkan dipol yang mengecil.', right: true },
        ] },
        { q: 'Pentana dan butan-1-ol memiliki massa molar hampir sama (72 dan 74 g/mol). Butan-1-ol memiliki gugus O–H. Mana yang titik didihnya lebih tinggi?', options: [
          { text: 'Butan-1-ol, sekitar 80 °C lebih tinggi', why: 'Benar. Ia membentuk ikatan hidrogen: 118 °C dibandingkan 36 °C.', right: true },
          { text: 'Keduanya hampir sama, karena massanya sama', why: 'Itu hanya berlaku untuk molekul yang serupa. Ingat X dan Y.' },
          { text: 'Pentana, karena atom hidrogennya lebih banyak', why: 'Hidrogen pada karbon tidak membentuk ikatan hidrogen.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils measure how firmly molecules hold on to each other and separate this from the bonds inside a molecule.',
        time: '60 minutes',
        before: 'Ask what the bubbles in boiling water are made of. Keep the answers “air”, “hydrogen” and “water” on the board.',
        during: 'Share out the liquids and collect all points in one plot of boiling point against molar mass. The outliers then speak for themselves.',
        after: 'Return to the bubbles. Compare 41 kJ for boiling with 926 kJ for breaking the bonds of one mole of water.',
        answers: [
          'Methane boils at −161.5 °C from about 1.2 to 9.4 kJ, so 8.2 kJ. Water boils at 100 °C from about 7.5 to 48.2 kJ, so 40.7 kJ.',
          'Methane, ethane, propane: −161.5, −88.6, −42.1 °C, rising with size. HCl, HBr, HI: −85.1, −66.7, −35.4 °C, rising although the dipole falls.',
          'Far too high for their mass: water (100 °C), methanol (64.7 °C) and ammonia (−33.3 °C). Hydrogen is bound to O or N.',
          'X boils at 78.4 °C and needs 38.6 kJ: ethanol, CH₃–CH₂–OH. Y boils at −24.8 °C and needs 21.5 kJ: dimethyl ether, CH₃–O–CH₃.',
          'Try this 1: 22 kJ more (40.7 and 18.7). Try this 2: methane, 8.2 kJ. Try this 3: HI, 127.9 g/mol, −35.4 °C.',
        ],
        listen: '“When water boils, the H and the O come apart.” Ask what would then happen if you held a flame over the pot.',
        oneDevice: 'Before each film pupils mark their guess for the boiling point on a number line at the wall. Whoever is nearest explains why.',
      },
      id: {
        goal: 'Siswa mengukur seberapa kuat molekul saling berpegangan dan membedakannya dari ikatan di dalam molekul.',
        time: '60 menit',
        before: 'Tanyakan gelembung dalam air mendidih terbuat dari apa. Biarkan jawaban “udara”, “hidrogen”, dan “air” tetap di papan.',
        during: 'Bagi zat cairnya dan kumpulkan semua titik dalam satu grafik titik didih terhadap massa molar. Titik yang menyimpang akan berbicara sendiri.',
        after: 'Kembali ke gelembung. Bandingkan 41 kJ untuk mendidih dengan 926 kJ untuk memutus ikatan satu mol air.',
        answers: [
          'Metana mendidih pada −161,5 °C dari sekitar 1,2 sampai 9,4 kJ, jadi 8,2 kJ. Air mendidih pada 100 °C dari sekitar 7,5 sampai 48,2 kJ, jadi 40,7 kJ.',
          'Metana, etana, propana: −161,5, −88,6, −42,1 °C, naik dengan ukurannya. HCl, HBr, HI: −85,1, −66,7, −35,4 °C, naik meskipun dipolnya turun.',
          'Jauh terlalu tinggi untuk massanya: air (100 °C), metanol (64,7 °C), dan amonia (−33,3 °C). Hidrogennya terikat pada O atau N.',
          'X mendidih pada 78,4 °C dan memerlukan 38,6 kJ: etanol, CH₃–CH₂–OH. Y mendidih pada −24,8 °C dan memerlukan 21,5 kJ: dimetil eter, CH₃–O–CH₃.',
          'Coba ini 1: 22 kJ lebih banyak (40,7 dan 18,7). Coba ini 2: metana, 8,2 kJ. Coba ini 3: HI, 127,9 g/mol, −35,4 °C.',
        ],
        listen: '“Saat air mendidih, H dan O terpisah.” Tanyakan apa yang akan terjadi jika api didekatkan ke uap di atas panci.',
        oneDevice: 'Sebelum tiap film siswa menandai dugaan titik didih pada garis bilangan di dinding. Yang paling dekat menjelaskan alasannya.',
      },
    },
  },
};
