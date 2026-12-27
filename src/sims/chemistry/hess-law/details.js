export default {
  objectives: {
    en: [
      'Combine reaction steps so that their sum is the wanted reaction.',
      'Handle ΔH correctly when a step is reversed or multiplied.',
      'Explain why the total heat does not depend on the way taken.',
    ],
    id: [
      'Menggabungkan langkah reaksi sehingga jumlahnya menjadi reaksi yang dicari.',
      'Memperlakukan ΔH dengan benar saat langkah dibalik atau dikalikan.',
      'Menjelaskan mengapa jumlah kalornya tidak bergantung pada jalan yang ditempuh.',
    ],
  },
  tryThis: {
    en: [
      'Nitrogen and oxygen to 2 NO₂: which step is of no use, and what is the heat?',
      'Use the limestone steps for 2 mol of CaCO₃. What happens to the heat?',
      'Choose methane as the wanted reaction, but build the burning of 3 mol of methane. How much heat is given off?',
    ],
    id: [
      'Nitrogen dan oksigen menjadi 2 NO₂: langkah mana yang tidak berguna, dan berapa kalornya?',
      'Pakai langkah batu kapur untuk 2 mol CaCO₃. Apa yang terjadi pada kalornya?',
      'Pilih metana sebagai reaksi yang dicari, tetapi susun pembakaran 3 mol metana. Berapa kalor yang dilepas?',
    ],
  },

  learn: {
    background: {
      en: [
        'Enthalpy, H, is the heat content of a system at constant pressure. We can never measure H itself, only changes in it: ΔH = H(products) − H(reactants). A negative ΔH means heat flows out to the surroundings (exothermic, drawn as a downward arrow on an enthalpy level diagram); a positive ΔH means heat is absorbed (endothermic, upward arrow). Burning one mole of carbon to CO₂ releases 393.5 kJ, so ΔH = −393.5 kJ.',
        "Hess's law (Germain Hess, 1840) states that ΔH for a reaction is the same whichever route is taken from reactants to products, because enthalpy depends only on the state of the system, not on its history. Carbon can burn straight to CO₂ (−393.5 kJ) or first to CO (−110.5 kJ) and then on to CO₂ (−283.0 kJ): the two-step total is −393.5 kJ, exactly the same. This lets chemists find ΔH for reactions that are impossible to measure directly, such as the formation of methane from carbon and hydrogen, by adding up reactions that can be measured in a calorimeter.",
        'Combining equations follows three rules. Reversing a step changes the sign of ΔH. Multiplying a step by a factor multiplies ΔH by the same factor. The species that appear on both sides of the combined steps cancel, and whatever remains must be the target equation. In the simulation each step has a slider: to the right it is used once, twice or three times, to the left the other way round. The line "your steps together" shows what is left after cancelling.',
        'The most systematic route goes through the elements. The standard enthalpy of formation ΔH°f is the ΔH when one mole of a compound forms from its elements in their standard states at 298 K and 1 bar; for an element in its standard state ΔH°f = 0 by definition. Imagine taking the reactants apart into elements (−ΣΔH°f of reactants) and reassembling the elements into products (+ΣΔH°f of products). Hess\'s law then gives ΔH°rxn = ΣΔH°f(products) − ΣΔH°f(reactants). For methane combustion: [−393.5 + 2(−285.8)] − [−74.8 + 0] = −890.3 kJ/mol.',
      ],
      id: [
        'Entalpi, H, adalah kandungan kalor suatu sistem pada tekanan tetap. Kita tidak pernah bisa mengukur H itu sendiri, hanya perubahannya: ΔH = H(produk) − H(pereaksi). ΔH negatif berarti kalor mengalir keluar ke lingkungan (eksoterm, digambar sebagai panah ke bawah pada diagram tingkat entalpi); ΔH positif berarti kalor diserap (endoterm, panah ke atas). Pembakaran satu mol karbon menjadi CO₂ melepaskan 393,5 kJ, sehingga ΔH = −393,5 kJ.',
        'Hukum Hess (Germain Hess, 1840) menyatakan bahwa ΔH suatu reaksi sama berapa pun jalur yang ditempuh dari pereaksi ke produk, karena entalpi hanya bergantung pada keadaan sistem, bukan pada riwayatnya. Karbon dapat terbakar langsung menjadi CO₂ (−393,5 kJ) atau lebih dulu menjadi CO (−110,5 kJ) lalu menjadi CO₂ (−283,0 kJ): jumlah dua tahap itu −393,5 kJ, tepat sama. Hal ini memungkinkan kimiawan menentukan ΔH reaksi yang tidak mungkin diukur langsung, seperti pembentukan metana dari karbon dan hidrogen, dengan menjumlahkan reaksi-reaksi yang dapat diukur dalam kalorimeter.',
        'Menggabungkan persamaan mengikuti tiga aturan. Membalik suatu tahap mengubah tanda ΔH. Mengalikan tahap dengan suatu faktor mengalikan ΔH dengan faktor yang sama. Spesi yang muncul di kedua ruas tahap-tahap gabungan saling meniadakan, dan yang tersisa harus menjadi persamaan target. Dalam simulasi, tiap tahap memiliki slider: ke kanan tahap itu dipakai satu, dua, atau tiga kali, ke kiri dipakai terbalik. Baris "gabungan langkahmu" menunjukkan apa yang tersisa setelah saling meniadakan.',
        'Jalur yang paling sistematis melewati unsur-unsur. Entalpi pembentukan standar ΔH°f adalah ΔH ketika satu mol senyawa terbentuk dari unsur-unsurnya dalam keadaan standar pada 298 K dan 1 bar; untuk unsur dalam keadaan standar ΔH°f = 0 menurut definisi. Bayangkan pereaksi diurai menjadi unsur (−ΣΔH°f pereaksi) lalu unsur dirakit kembali menjadi produk (+ΣΔH°f produk). Hukum Hess memberikan ΔH°reaksi = ΣΔH°f(produk) − ΣΔH°f(pereaksi). Untuk pembakaran metana: [−393,5 + 2(−285,8)] − [−74,8 + 0] = −890,3 kJ/mol.',
      ],
    },
    figure: {
      caption: {
        en: 'Enthalpy level diagram for burning carbon. The direct route (dashed) and the two-step route via CO start and end at the same levels, so −110.5 + (−283.0) = −393.5 kJ.',
        id: 'Diagram tingkat entalpi pembakaran karbon. Rute langsung (putus-putus) dan rute dua tahap melalui CO berawal dan berakhir pada tingkat yang sama, sehingga −110,5 + (−283,0) = −393,5 kJ.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L("Hess's law enthalpy diagram", 'Diagram entalpi hukum Hess')}">
  <style>text{font:12px system-ui,sans-serif;fill:currentColor}.s{font-size:10.5px;opacity:.8}.lv{stroke:currentColor;stroke-width:2}</style>
  <line x1="40" y1="20" x2="40" y2="225" stroke="currentColor" stroke-width="1" opacity=".5"/>
  <text x="14" y="130" transform="rotate(-90 14 130)" text-anchor="middle" class="s">H (kJ)</text>
  <line x1="60" y1="50" x2="340" y2="50" class="lv"/>
  <text x="64" y="44">C(s) + O₂(g)      H = 0</text>
  <line x1="190" y1="106" x2="340" y2="106" class="lv" stroke="#fb923c"/>
  <text x="246" y="100" fill="#fb923c">CO(g) + ½O₂(g)</text>
  <line x1="60" y1="208" x2="340" y2="208" class="lv"/>
  <text x="64" y="226">CO₂(g)      H = −393.5</text>
  <path d="M110 50 L110 200" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#ar)"/>
  <text x="116" y="130" class="s">${L('direct', 'langsung')}</text>
  <text x="116" y="144">−393.5</text>
  <path d="M230 50 L230 98" stroke="#fb923c" stroke-width="2" marker-end="url(#ar)"/>
  <text x="236" y="80" fill="#fb923c">−110.5</text>
  <path d="M300 106 L300 200" stroke="#fb923c" stroke-width="2" marker-end="url(#ar)"/>
  <text x="306" y="160" fill="#fb923c">−283.0</text>
  <text x="200" y="20" text-anchor="middle">${L('same start, same end → same total ΔH', 'awal sama, akhir sama → ΔH total sama')}</text>
  <defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'ΔH depends only on the initial and final states, not on the route: the sum of the step ΔH values equals the ΔH of the direct reaction.',
        'Reversing a thermochemical equation reverses the sign of ΔH; multiplying it by n multiplies ΔH by n.',
        'Species appearing on both sides of combined steps cancel; the steps are correct when the leftover equation is the target.',
        'ΔH°f of an element in its standard state is zero, so the elements form a common reference level for every compound.',
        'ΔH°rxn = ΣΔH°f(products) − ΣΔH°f(reactants), each ΔH°f multiplied by its coefficient.',
        'On an enthalpy level diagram, exothermic steps point down and endothermic steps point up; the overall sign is decided by where the final level sits relative to the start.',
      ],
      id: [
        'ΔH hanya bergantung pada keadaan awal dan akhir, bukan pada jalurnya: jumlah ΔH tahap-tahap sama dengan ΔH reaksi langsung.',
        'Membalik persamaan termokimia membalik tanda ΔH; mengalikannya dengan n mengalikan ΔH dengan n.',
        'Spesi yang muncul di kedua ruas tahap gabungan saling meniadakan; tahap-tahap benar jika persamaan sisanya adalah target.',
        'ΔH°f unsur dalam keadaan standar adalah nol, sehingga unsur-unsur menjadi tingkat acuan bersama bagi setiap senyawa.',
        'ΔH°reaksi = ΣΔH°f(produk) − ΣΔH°f(pereaksi), masing-masing ΔH°f dikalikan koefisiennya.',
        'Pada diagram tingkat entalpi, tahap eksoterm mengarah ke bawah dan endoterm ke atas; tanda keseluruhan ditentukan oleh posisi tingkat akhir terhadap awal.',
      ],
    },
    vocabulary: {
      en: [
        ['Enthalpy change (ΔH)', 'Heat absorbed or released by a reaction at constant pressure, in kJ (or kJ/mol of reaction as written).'],
        ['Exothermic / endothermic', 'A reaction that releases heat (ΔH < 0) / absorbs heat (ΔH > 0).'],
        ["Hess's law", 'The total enthalpy change of a reaction is independent of the pathway; step ΔH values add.'],
        ['Standard enthalpy of formation (ΔH°f)', 'ΔH when one mole of a compound forms from its elements in their standard states at 298 K and 1 bar.'],
        ['Standard state', 'The most stable form of a substance at 1 bar and a specified temperature, usually 298 K; e.g. graphite for carbon, O₂(g) for oxygen.'],
        ['Thermochemical equation', 'A balanced equation written together with its ΔH value and the physical states of all species.'],
      ],
      id: [
        ['Perubahan entalpi (ΔH)', 'Kalor yang diserap atau dilepaskan reaksi pada tekanan tetap, dalam kJ (atau kJ/mol reaksi seperti tertulis).'],
        ['Eksoterm / endoterm', 'Reaksi yang melepaskan kalor (ΔH < 0) / menyerap kalor (ΔH > 0).'],
        ['Hukum Hess', 'Perubahan entalpi total suatu reaksi tidak bergantung pada jalurnya; nilai ΔH tahap-tahap dijumlahkan.'],
        ['Entalpi pembentukan standar (ΔH°f)', 'ΔH ketika satu mol senyawa terbentuk dari unsur-unsurnya dalam keadaan standar pada 298 K dan 1 bar.'],
        ['Keadaan standar', 'Bentuk paling stabil suatu zat pada 1 bar dan suhu tertentu, biasanya 298 K; misalnya grafit untuk karbon, O₂(g) untuk oksigen.'],
        ['Persamaan termokimia', 'Persamaan setara yang ditulis bersama nilai ΔH dan wujud fisik semua spesi.'],
      ],
    },
    misconceptions: {
      en: [
        ['A two-step route releases more (or less) heat than the direct reaction.', 'The total is identical. Energy is conserved and enthalpy is a state function, so any route between the same start and end has the same ΔH.'],
        ['ΔH°f of oxygen gas is some large negative number because O₂ is stable.', 'By definition ΔH°f = 0 for every element in its standard state. Stability of compounds is measured relative to this zero.'],
        ['When you reverse an equation you keep ΔH but swap the reactants and products.', 'Reversing a reaction reverses the direction of heat flow, so the sign of ΔH must change: if combustion of CH₄ is −890.3 kJ, forming CH₄ + 2O₂ from CO₂ + 2H₂O is +890.3 kJ.'],
        ['The formula ΣΔH°f(products) − ΣΔH°f(reactants) ignores the coefficients.', 'Each ΔH°f must be multiplied by the number of moles in the balanced equation. For 2H₂O that means 2 × (−285.8) kJ, not −285.8 kJ.'],
      ],
      id: [
        ['Rute dua tahap melepaskan kalor lebih banyak (atau lebih sedikit) daripada reaksi langsung.', 'Totalnya identik. Energi kekal dan entalpi adalah fungsi keadaan, sehingga rute mana pun antara awal dan akhir yang sama memiliki ΔH yang sama.'],
        ['ΔH°f gas oksigen adalah bilangan negatif besar karena O₂ stabil.', 'Menurut definisi ΔH°f = 0 untuk setiap unsur dalam keadaan standarnya. Kestabilan senyawa diukur relatif terhadap nol ini.'],
        ['Saat persamaan dibalik, ΔH tetap tetapi pereaksi dan produk ditukar.', 'Membalik reaksi membalik arah aliran kalor, sehingga tanda ΔH harus berubah: jika pembakaran CH₄ adalah −890,3 kJ, pembentukan CH₄ + 2O₂ dari CO₂ + 2H₂O adalah +890,3 kJ.'],
        ['Rumus ΣΔH°f(produk) − ΣΔH°f(pereaksi) mengabaikan koefisien.', 'Setiap ΔH°f harus dikalikan jumlah mol dalam persamaan setara. Untuk 2H₂O berarti 2 × (−285,8) kJ, bukan −285,8 kJ.'],
      ],
    },
    realWorld: {
      en: [
        'Food calorie labels are computed by Hess-type bookkeeping: the heats of combustion of carbohydrate, fat and protein are added according to the composition instead of burning every product in a calorimeter.',
        'Rocket engineers compare propellants with ΔH°f tables: hydrogen plus oxygen (−285.8 kJ per mol of water) gives the highest energy per kilogram of any common fuel.',
        'Cement kilns decompose limestone, CaCO₃ → CaO + CO₂ (+178 kJ/mol), an endothermic step that makes cement one of the most energy-intensive industries.',
        'The enthalpy of formation of methane cannot be measured directly because carbon and hydrogen do not react cleanly; it was obtained by subtracting combustion enthalpies, exactly as in the CH₄ puzzle.',
      ],
      id: [
        'Label kalori makanan dihitung dengan pembukuan ala Hess: kalor pembakaran karbohidrat, lemak, dan protein dijumlahkan sesuai komposisi, tanpa membakar setiap produk dalam kalorimeter.',
        'Insinyur roket membandingkan propelan dengan tabel ΔH°f: hidrogen dan oksigen (−285,8 kJ per mol air) memberikan energi per kilogram tertinggi di antara bahan bakar umum.',
        'Tanur semen menguraikan batu kapur, CaCO₃ → CaO + CO₂ (+178 kJ/mol), tahap endoterm yang menjadikan semen salah satu industri paling boros energi.',
        'Entalpi pembentukan metana tidak dapat diukur langsung karena karbon dan hidrogen tidak bereaksi dengan bersih; nilainya diperoleh dengan mengurangkan entalpi pembakaran, tepat seperti pada teka-teki CH₄.',
      ],
    },
    questions: {
      en: [
        { q: 'Given S + O₂ → SO₂ (ΔH = −296.8 kJ) and S + 1½O₂ → SO₃ (ΔH = −395.7 kJ), find ΔH for SO₂ + ½O₂ → SO₃.', a: 'Reverse the first equation (+296.8 kJ) and add it to the second: SO₂ + S + 1½O₂ → S + O₂ + SO₃, which simplifies to SO₂ + ½O₂ → SO₃ with ΔH = +296.8 − 395.7 = −98.9 kJ.' },
        { q: 'Use ΔH°f values (Fe₂O₃ −824.2, CO −110.5, CO₂ −393.5 kJ/mol) to find ΔH° for Fe₂O₃ + 3CO → 2Fe + 3CO₂ in a blast furnace. Is the reaction exothermic?', a: 'ΔH° = 3(−393.5) − [−824.2 + 3(−110.5)] = −1180.5 + 1155.7 = −24.8 kJ. Negative, so it is slightly exothermic. Iron is an element, so its ΔH°f is zero.' },
        { q: 'Why must water be written as H₂O(l), not H₂O(g), when using −285.8 kJ/mol as its enthalpy of formation?', a: 'The two states have different enthalpies: ΔH°f of H₂O(g) is −241.8 kJ/mol. The 44.0 kJ difference is the enthalpy of vaporisation, so mixing up the states gives a wrong ΔH°rxn.' },
      ],
      id: [
        { q: 'Diketahui S + O₂ → SO₂ (ΔH = −296,8 kJ) dan S + 1½O₂ → SO₃ (ΔH = −395,7 kJ), tentukan ΔH untuk SO₂ + ½O₂ → SO₃.', a: 'Balik persamaan pertama (+296,8 kJ) dan jumlahkan dengan yang kedua: SO₂ + S + 1½O₂ → S + O₂ + SO₃, yang disederhanakan menjadi SO₂ + ½O₂ → SO₃ dengan ΔH = +296,8 − 395,7 = −98,9 kJ.' },
        { q: 'Gunakan nilai ΔH°f (Fe₂O₃ −824,2, CO −110,5, CO₂ −393,5 kJ/mol) untuk menentukan ΔH° reaksi Fe₂O₃ + 3CO → 2Fe + 3CO₂ dalam tanur tinggi. Apakah reaksinya eksoterm?', a: 'ΔH° = 3(−393,5) − [−824,2 + 3(−110,5)] = −1180,5 + 1155,7 = −24,8 kJ. Negatif, berarti sedikit eksoterm. Besi adalah unsur, jadi ΔH°f-nya nol.' },
        { q: 'Mengapa air harus ditulis H₂O(l), bukan H₂O(g), ketika memakai −285,8 kJ/mol sebagai entalpi pembentukannya?', a: 'Kedua wujud memiliki entalpi berbeda: ΔH°f H₂O(g) adalah −241,8 kJ/mol. Selisih 44,0 kJ adalah entalpi penguapan, sehingga tertukar wujud memberikan ΔH°reaksi yang salah.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Build CaCO₃ → CaO + CO₂. What does the result tell you about a lime kiln?', options: [
          { text: 'It must be heated all the time: each mole takes in 178.3 kJ', why: 'Yes. The last level lies above the start.', right: true },
          { text: 'Once started it keeps itself hot, because 178.3 kJ are given off', why: 'Look at the sign and at the last level in the picture.' },
          { text: 'No heat is needed, because the steps cancel', why: 'Substances cancel, but the heats leave a sum.' },
        ] },
        { q: 'Burning methane has ΔH = −890.3 kJ. For making methane you need this step the other way round. Which value do you use?', options: [
          { text: '−890.3 kJ, it is the same reaction', why: 'The heat now flows the other way.' },
          { text: '+890.3 kJ', why: 'Yes. What was given off must be put back in.', right: true },
          { text: '0 kJ, because it does not happen by itself', why: 'You may still use it in the sum. Heat depends only on start and end.' },
        ] },
        { q: 'At 0 °C melting 1 mol of ice takes 6 kJ and evaporating 1 mol of water takes 45 kJ. In a dry frost, ice turns straight into vapour. How much heat does that take?', options: [
          { text: '39 kJ', why: 'Both steps go up. You subtracted.' },
          { text: '45 kJ, because it never becomes water', why: 'The start is ice, so the 6 kJ are needed as well.' },
          { text: '51 kJ', why: 'Yes. Start and end are the same, so the heat is the same.', right: true },
        ] },
      ],
      id: [
        { q: 'Susun CaCO₃ → CaO + CO₂. Apa arti hasilnya bagi tungku kapur?', options: [
          { text: 'Tungkunya harus terus dipanaskan: setiap mol menyerap 178,3 kJ', why: 'Benar. Tingkat terakhirnya di atas tingkat awal.', right: true },
          { text: 'Setelah mulai, tungku tetap panas sendiri karena 178,3 kJ dilepas', why: 'Lihat tandanya dan tingkat terakhir di gambar.' },
          { text: 'Tidak perlu kalor, karena langkahnya saling meniadakan', why: 'Yang saling meniadakan zatnya; kalornya menyisakan jumlah.' },
        ] },
        { q: 'Pembakaran metana memiliki ΔH = −890,3 kJ. Untuk membuat metana kamu memerlukan langkah ini terbalik. Nilai mana yang dipakai?', options: [
          { text: '−890,3 kJ, reaksinya sama', why: 'Kalornya kini mengalir ke arah sebaliknya.' },
          { text: '+890,3 kJ', why: 'Benar. Yang tadi dilepas harus dimasukkan kembali.', right: true },
          { text: '0 kJ, karena tidak terjadi sendiri', why: 'Langkah ini tetap boleh dipakai dalam penjumlahan. Kalor hanya bergantung pada awal dan akhir.' },
        ] },
        { q: 'Pada 0 °C mencairkan 1 mol es memerlukan 6 kJ dan menguapkan 1 mol air memerlukan 45 kJ. Saat beku kering, es langsung menjadi uap. Berapa kalornya?', options: [
          { text: '39 kJ', why: 'Kedua langkahnya naik. Kamu menguranginya.' },
          { text: '45 kJ, karena tidak pernah menjadi air', why: 'Awalnya es, jadi 6 kJ itu juga diperlukan.' },
          { text: '51 kJ', why: 'Benar. Awal dan akhirnya sama, jadi kalornya sama.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils treat reactions like steps on a staircase: only the difference between the first and the last level counts.',
        time: '45 to 60 minutes',
        before: 'Two pupils walk from the ground floor to the first floor, one by a detour through the second. Compare how much higher each of them is at the end.',
        during: 'Let pupils write the steps under each other on paper and cross out what stands on both sides before they move a slider.',
        after: 'Compare alcohol and methane per gram. Which fuel is better, and what does the table not tell you?',
        answers: [
          'C + ½ O₂ → CO: C + O₂ once and CO + ½ O₂ reversed, −393.5 + 283.0 = −110.5 kJ.',
          'Methane: burning of methane reversed, C + O₂ once, H₂ + ½ O₂ twice: +890.3 − 393.5 − 571.6 = −74.8 kJ.',
          'Limestone: first step reversed, the other two once: +178.3 kJ, heat is taken in.',
          'Alcohol: first step reversed, carbon twice, hydrogen three times: −1366.7 kJ, or 29.6 kJ per gram.',
          'Diamond: +1.9 kJ. Diamond holds slightly more energy than graphite.',
          'Try this 1: the step with ammonia; +66.4 kJ. Try this 2: it doubles, +356.6 kJ. Try this 3: −2,670.9 kJ.',
        ],
        listen: '“More steps give more heat.” Let these pupils add up both ways from carbon to CO₂.',
        oneDevice: 'Give each group one step on a card. The groups line up, turn their card round if needed, and the class checks the sum on the screen.',
      },
      id: {
        goal: 'Siswa memperlakukan reaksi seperti anak tangga: yang dihitung hanya selisih tingkat pertama dan terakhir.',
        time: '45 sampai 60 menit',
        before: 'Dua siswa naik dari lantai dasar ke lantai satu, salah satunya memutar lewat lantai dua. Bandingkan berapa lebih tinggi masing-masing di akhir.',
        during: 'Minta siswa menulis langkahnya bersusun di kertas dan mencoret zat yang ada di kedua sisi sebelum menggeser slider.',
        after: 'Bandingkan alkohol dan metana per gram. Bahan bakar mana yang lebih baik, dan apa yang tidak dikatakan tabel?',
        answers: [
          'C + ½ O₂ → CO: C + O₂ satu kali dan CO + ½ O₂ dibalik, −393,5 + 283,0 = −110,5 kJ.',
          'Metana: pembakaran metana dibalik, C + O₂ satu kali, H₂ + ½ O₂ dua kali: +890,3 − 393,5 − 571,6 = −74,8 kJ.',
          'Batu kapur: langkah pertama dibalik, dua lainnya satu kali: +178,3 kJ, kalor diserap.',
          'Alkohol: langkah pertama dibalik, karbon dua kali, hidrogen tiga kali: −1366,7 kJ, atau 29,6 kJ per gram.',
          'Intan: +1,9 kJ. Intan menyimpan sedikit lebih banyak energi daripada grafit.',
          'Coba ini 1: langkah dengan amonia; +66,4 kJ. Coba ini 2: menjadi dua kali, +356,6 kJ. Coba ini 3: −2.670,9 kJ.',
        ],
        listen: '“Makin banyak langkah, makin banyak kalor.” Minta siswa ini menjumlahkan kedua jalan dari karbon ke CO₂.',
        oneDevice: 'Beri setiap kelompok satu langkah di kartu. Kelompok berbaris, membalik kartunya bila perlu, dan kelas memeriksa jumlahnya di layar.',
      },
    },
  },
};
