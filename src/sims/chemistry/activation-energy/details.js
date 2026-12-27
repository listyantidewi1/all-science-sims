// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Measure how strongly temperature changes the speed of a reaction.',
      'Show that the speed depends on the barrier and not on the heat of reaction.',
      'Find an activation energy from the slope of ln(1/t) against 1/T.',
    ],
    id: [
      'Mengukur seberapa kuat suhu mengubah kelajuan reaksi.',
      'Menunjukkan bahwa kelajuan bergantung pada penghalang, bukan pada kalor reaksi.',
      'Mencari energi aktivasi dari kemiringan ln(1/t) terhadap 1/T.',
    ],
  },
  tryThis: {
    en: [
      '35 °C without catalyst: compare a barrier of 75 with one of 100 kJ/mol. How long does each take?',
      'Barrier 100 kJ/mol with the catalyst at 35 °C: which barrier without the catalyst gives the same time?',
      'Reaction X at 35 °C: how many times faster is it with the catalyst?',
    ],
    id: [
      '35 °C tanpa katalis: bandingkan penghalang 75 dengan 100 kJ/mol. Berapa lama masing-masing?',
      'Penghalang 100 kJ/mol dengan katalis pada 35 °C: penghalang berapa tanpa katalis yang memberi waktu sama?',
      'Reaksi X pada 35 °C: berapa kali lebih cepat dengan katalis?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'For a chemical reaction to happen, molecules must collide with enough energy to stretch and break existing bonds before new ones can form. The minimum energy needed is the activation energy, Eₐ, and the strained, half-rearranged arrangement at the top of the energy hill is the transition state. At any temperature, molecular energies are spread out, and only a small fraction of collisions carry at least Eₐ. That fraction is given by the Boltzmann factor exp(−Eₐ/RT), which is why the rate constant follows the Arrhenius equation k = A exp(−Eₐ/RT), where R = 8.314 J/(mol·K), T is the absolute temperature and A (the pre-exponential factor) counts how often collisions happen in the right orientation.',
        'The simulation shows the energy of a one-step reaction on the left: the start, the hill and the product. On the right two flasks with the same violet solution fade while the reaction runs. One stays at 25 °C without a catalyst, the other is yours. A clock measures the time t until half of the violet substance has reacted. A short time means a large rate constant, k = ln 2 ÷ t. The pre-exponential factor A is 10¹² s⁻¹ for every reaction in the sim. Notice that ΔH does not appear in the Arrhenius equation at all: how fast a reaction goes depends on the height of the hill, not on where it ends.',
        'The catalyst in this model lowers Eₐ by 15 kJ/mol, and a dashed grey curve keeps the original hill for comparison. A catalyst provides a different pathway, with a lower transition state, that the reactants can take; it is consumed in one step and regenerated in another, so it is not used up. Because the energies at the start and at the end are untouched, ΔH stays exactly the same, and the reverse reaction is speeded up by the same factor as the forward one. The effect is large: at 298 K, lowering Eₐ by 15 kJ/mol multiplies k by exp(15000/(8.314 × 298)) ≈ 430. The familiar rule that a rise of 10 °C roughly doubles the rate holds for Eₐ near 50 kJ/mol. With 85 kJ/mol the factor is about three.',
        'Taking logarithms turns the Arrhenius equation into a straight line: ln k = ln A − (Eₐ/R)·(1/T). Because k and 1/t differ only by the fixed factor ln 2, ln(1/t) against 1/T has the same slope, −Eₐ/R. That is how chemists find the barrier of a real reaction. The model is simple. It treats every reaction as a single step in which the half-time does not depend on the starting concentration, there is no reverse reaction, and A does not change with temperature or with the catalyst. The smooth hill is only a drawing, and the reactions are made up.',
      ],
      id: [
        'Agar reaksi kimia berlangsung, molekul harus bertumbukan dengan energi yang cukup untuk meregangkan dan memutus ikatan lama sebelum ikatan baru terbentuk. Energi minimum yang dibutuhkan disebut energi aktivasi, Eₐ, dan susunan tegang setengah-terbentuk di puncak bukit energi disebut keadaan transisi. Pada suhu berapa pun, energi molekul tersebar, dan hanya sebagian kecil tumbukan yang membawa energi sekurang-kurangnya Eₐ. Fraksi itu diberikan oleh faktor Boltzmann exp(−Eₐ/RT), sehingga tetapan laju mengikuti persamaan Arrhenius k = A exp(−Eₐ/RT), dengan R = 8,314 J/(mol·K), T suhu mutlak, dan A (faktor pra-eksponensial) menyatakan seberapa sering tumbukan terjadi dengan orientasi yang tepat.',
        'Simulasi menunjukkan energi reaksi satu tahap di sebelah kiri: keadaan awal, bukit, dan produk. Di kanan, dua labu dengan larutan ungu yang sama memudar selama reaksi berjalan. Satu labu tetap pada 25 °C tanpa katalis, yang lain milikmu. Jam mengukur waktu t sampai separuh zat ungu bereaksi. Waktu yang singkat berarti tetapan laju yang besar, k = ln 2 ÷ t. Faktor pra-eksponensial A adalah 10¹² s⁻¹ untuk semua reaksi di sim ini. Perhatikan bahwa ΔH sama sekali tidak muncul dalam persamaan Arrhenius: seberapa cepat reaksi berjalan bergantung pada tinggi bukitnya, bukan pada tempat berakhirnya.',
        'Katalis dalam model ini menurunkan Eₐ sebesar 15 kJ/mol, dan kurva putus-putus abu-abu menunjukkan bukit semula sebagai pembanding. Katalis menyediakan jalur lain dengan keadaan transisi yang lebih rendah; ia terpakai pada satu tahap dan terbentuk kembali pada tahap lain, sehingga tidak habis. Karena energi awal dan akhirnya tidak tersentuh, ΔH tetap sama persis, dan reaksi balik dipercepat dengan faktor yang sama seperti reaksi maju. Pengaruhnya besar: pada 298 K, menurunkan Eₐ sebesar 15 kJ/mol melipatgandakan k sebesar exp(15000/(8,314 × 298)) ≈ 430. Aturan praktis bahwa kenaikan 10 °C kira-kira menggandakan laju berlaku untuk Eₐ sekitar 50 kJ/mol. Dengan 85 kJ/mol faktornya sekitar tiga.',
        'Dengan logaritma, persamaan Arrhenius menjadi garis lurus: ln k = ln A − (Eₐ/R)·(1/T). Karena k dan 1/t hanya berbeda faktor tetap ln 2, ln(1/t) terhadap 1/T memiliki kemiringan yang sama, −Eₐ/R. Begitulah kimiawan mencari penghalang reaksi sungguhan. Modelnya sederhana. Setiap reaksi dianggap satu tahap dengan waktu paruh yang tidak bergantung pada konsentrasi awal, tidak ada reaksi balik, dan A tidak berubah oleh suhu maupun katalis. Bukit mulus itu hanya gambar, dan reaksinya rekaan.',
      ],
    },
    figure: {
      caption: {
        en: 'Energy profile of an exothermic reaction. The catalyst (green) lowers the barrier from Eₐ to Eₐ(cat); the product level, and therefore ΔH, is unchanged.',
        id: 'Profil energi reaksi eksotermik. Katalis (hijau) menurunkan penghalang dari Eₐ menjadi Eₐ(kat); tingkat produk, dan karenanya ΔH, tidak berubah.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Reaction energy profile with and without catalyst', 'Profil energi reaksi dengan dan tanpa katalis')}">
  <style>text{font:11px system-ui,sans-serif;fill:currentColor}.ax{stroke:currentColor;stroke-width:1.2;opacity:.6}.g{stroke:currentColor;stroke-width:1;opacity:.35}.c{fill:none;stroke-width:2.5}.s{font-size:9px}</style>
  <line x1="36" y1="20" x2="36" y2="212" class="ax"/>
  <line x1="36" y1="212" x2="345" y2="212" class="ax"/>
  <path d="M36 20 L32 28 L40 28 z" fill="currentColor" opacity=".6"/>
  <path d="M345 212 L337 208 L337 216 z" fill="currentColor" opacity=".6"/>
  <text x="42" y="30">${L('Energy', 'Energi')}</text>
  <text x="230" y="228">${L('Reaction progress →', 'Jalannya reaksi →')}</text>
  <path d="M50 120 H100 C140 120 150 40 190 40 C230 40 240 160 280 160 H330" class="c" stroke="currentColor" stroke-dasharray="5 4" opacity=".55"/>
  <path d="M50 120 H100 C140 120 150 82 190 82 C230 82 240 160 280 160 H330" class="c" stroke="#10b981"/>
  <line x1="100" y1="120" x2="330" y2="120" class="g" stroke-dasharray="2 3"/>
  <line x1="190" y1="40" x2="262" y2="40" class="g" stroke-dasharray="2 3"/>
  <line x1="190" y1="82" x2="262" y2="82" class="g" stroke-dasharray="2 3"/>
  <line x1="236" y1="120" x2="236" y2="44" stroke="#ef4444" stroke-width="2"/>
  <path d="M231 50 L236 41 L241 50 z" fill="#ef4444"/>
  <text x="206" y="66" fill="#ef4444" class="s">Eₐ</text>
  <line x1="258" y1="120" x2="258" y2="86" stroke="#10b981" stroke-width="2"/>
  <path d="M253 92 L258 83 L263 92 z" fill="#10b981"/>
  <text x="262" y="105" fill="#10b981" class="s">Eₐ(${L('cat', 'kat')})</text>
  <line x1="305" y1="120" x2="305" y2="156" stroke="#8b5cf6" stroke-width="2"/>
  <path d="M300 150 L305 159 L310 150 z" fill="#8b5cf6"/>
  <text x="309" y="142" fill="#8b5cf6" class="s">ΔH</text>
  <text x="50" y="112">${L('Reactants', 'Pereaksi')}</text>
  <text x="280" y="176">${L('Products', 'Produk')}</text>
  <text x="120" y="34" class="s" opacity=".8">${L('transition state (no catalyst)', 'keadaan transisi (tanpa katalis)')}</text>
  <text x="128" y="100" fill="#10b981" class="s">${L('with catalyst', 'dengan katalis')}</text>
  <text x="50" y="196" class="s" opacity=".8">${L('Only Eₐ changes; ΔH is fixed by start and end levels.', 'Hanya Eₐ yang berubah; ΔH ditentukan tingkat awal dan akhir.')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'A reaction only proceeds when colliding molecules have at least the activation energy Eₐ to reach the transition state.',
        'The Arrhenius equation k = A exp(−Eₐ/RT) says the rate constant grows exponentially as Eₐ falls or T rises.',
        'Rate depends on the height of the barrier, not on ΔH; an exothermic reaction can still be very slow.',
        'A catalyst offers a lower-energy pathway, cutting Eₐ while leaving ΔH and the final yield unchanged.',
        'Near room temperature, with Eₐ around 50 kJ/mol, a 10 °C rise roughly doubles the rate.',
      ],
      id: [
        'Reaksi hanya berlangsung jika molekul yang bertumbukan memiliki energi sekurang-kurangnya sebesar energi aktivasi Eₐ untuk mencapai keadaan transisi.',
        'Persamaan Arrhenius k = A exp(−Eₐ/RT) menyatakan tetapan laju naik secara eksponensial ketika Eₐ turun atau T naik.',
        'Laju bergantung pada tinggi penghalang, bukan pada ΔH; reaksi eksotermik pun bisa sangat lambat.',
        'Katalis menyediakan jalur berenergi lebih rendah, memangkas Eₐ tanpa mengubah ΔH dan hasil akhir.',
        'Di sekitar suhu kamar, dengan Eₐ sekitar 50 kJ/mol, kenaikan 10 °C kira-kira menggandakan laju.',
      ],
    },
    vocabulary: {
      en: [
        ['Activation energy (Eₐ)', 'The minimum energy colliding molecules need for a reaction to occur; the height of the hill from reactants to the transition state.'],
        ['Transition state', 'The highest-energy, short-lived arrangement of atoms partway between reactants and products.'],
        ['Rate constant (k)', 'The proportionality constant linking concentrations to reaction rate; it depends on temperature and Eₐ, not on concentration.'],
        ['Arrhenius equation', 'k = A exp(−Eₐ/RT): how the rate constant depends on activation energy and absolute temperature.'],
        ['Enthalpy change (ΔH)', 'Energy of products minus energy of reactants; negative for exothermic, positive for endothermic reactions.'],
        ['Catalyst', 'A substance that speeds up a reaction by providing a pathway with lower Eₐ and is regenerated, so it is not used up.'],
        ['Pre-exponential factor (A)', 'The frequency of collisions with the right orientation; fixed at 10¹⁰ s⁻¹ in this sim.'],
      ],
      id: [
        ['Energi aktivasi (Eₐ)', 'Energi minimum yang dibutuhkan molekul yang bertumbukan agar reaksi terjadi; tinggi bukit dari pereaksi ke keadaan transisi.'],
        ['Keadaan transisi', 'Susunan atom berenergi tertinggi dan berumur sangat singkat di tengah jalan antara pereaksi dan produk.'],
        ['Tetapan laju (k)', 'Tetapan kesebandingan yang menghubungkan konsentrasi dengan laju reaksi; bergantung pada suhu dan Eₐ, bukan pada konsentrasi.'],
        ['Persamaan Arrhenius', 'k = A exp(−Eₐ/RT): hubungan tetapan laju dengan energi aktivasi dan suhu mutlak.'],
        ['Perubahan entalpi (ΔH)', 'Energi produk dikurangi energi pereaksi; negatif untuk reaksi eksotermik, positif untuk endotermik.'],
        ['Katalis', 'Zat yang mempercepat reaksi dengan menyediakan jalur ber-Eₐ lebih rendah dan terbentuk kembali, sehingga tidak habis.'],
        ['Faktor pra-eksponensial (A)', 'Frekuensi tumbukan dengan orientasi yang tepat; ditetapkan 10¹⁰ s⁻¹ dalam simulasi ini.'],
      ],
    },
    misconceptions: {
      en: [
        ['A catalyst makes more product.', 'A catalyst only changes how fast equilibrium is reached. It lowers the barrier for both the forward and the reverse reaction equally, so the final mixture is the same, just arrived at sooner.'],
        ['Exothermic reactions are always fast because they release energy.', 'Speed is set by Eₐ, not ΔH. Burning wood releases a lot of energy, yet a log sits safely in air until a match supplies enough energy to get over the barrier.'],
        ['Heating speeds a reaction up mainly because molecules collide more often.', 'Collision frequency rises only slightly (roughly with the square root of T). The big effect is that a much larger fraction of collisions now has energy above Eₐ, which is what the exponential factor describes.'],
        ['A catalyst takes no part in the reaction.', 'It does take part: it bonds to reactants and forms intermediates. But it is released again at the end, so a small amount can process an enormous number of molecules.'],
      ],
      id: [
        ['Katalis membuat produk menjadi lebih banyak.', 'Katalis hanya mengubah seberapa cepat kesetimbangan tercapai. Ia menurunkan penghalang reaksi maju dan reaksi balik dengan besar yang sama, sehingga campuran akhirnya sama, hanya tercapai lebih cepat.'],
        ['Reaksi eksotermik selalu cepat karena melepaskan energi.', 'Kecepatan ditentukan oleh Eₐ, bukan ΔH. Pembakaran kayu melepaskan banyak energi, tetapi sebatang kayu tetap aman di udara sampai korek api memberi energi yang cukup untuk melewati penghalang.'],
        ['Pemanasan mempercepat reaksi terutama karena molekul lebih sering bertumbukan.', 'Frekuensi tumbukan hanya naik sedikit (kira-kira sebanding dengan akar kuadrat T). Pengaruh besarnya adalah fraksi tumbukan yang berenergi di atas Eₐ menjadi jauh lebih besar, dan itulah yang digambarkan faktor eksponensial.'],
        ['Katalis tidak ikut bereaksi.', 'Katalis ikut bereaksi: ia berikatan dengan pereaksi dan membentuk zat antara. Namun di akhir ia dilepaskan kembali, sehingga sedikit katalis bisa memproses molekul dalam jumlah sangat besar.'],
      ],
    },
    realWorld: {
      en: [
        'Catalytic converters in car exhausts use platinum, palladium and rhodium to turn carbon monoxide and nitrogen oxides into less harmful gases at speeds that would be impossible without them.',
        'Enzymes are biological catalysts: they lower Eₐ so dramatically that digestion and respiration run at body temperature, 37 °C.',
        'The Haber process makes ammonia for fertiliser over an iron catalyst; without it, nitrogen\'s triple bond gives a barrier far too high for a useful rate.',
        'A refrigerator slows food spoilage because the chemical reactions involved obey Arrhenius: dropping from 25 °C to 4 °C cuts their rates several-fold.',
      ],
      id: [
        'Catalytic converter pada knalpot mobil memakai platina, paladium, dan rodium untuk mengubah karbon monoksida dan oksida nitrogen menjadi gas yang kurang berbahaya dengan laju yang tidak mungkin tercapai tanpanya.',
        'Enzim adalah katalis biologis: enzim menurunkan Eₐ begitu drastis sehingga pencernaan dan respirasi berjalan pada suhu tubuh, 37 °C.',
        'Proses Haber menghasilkan amonia untuk pupuk dengan katalis besi; tanpanya, ikatan rangkap tiga nitrogen memberi penghalang yang terlalu tinggi untuk laju yang berguna.',
        'Lemari es memperlambat pembusukan makanan karena reaksi kimia yang terlibat mengikuti Arrhenius: turun dari 25 °C ke 4 °C memangkas lajunya beberapa kali lipat.',
      ],
    },
    questions: {
      en: [
        { q: 'With Eₐ = 50 kJ/mol, by what factor does k change when T rises from 298 K to 308 K?', a: 'k₂/k₁ = exp[(Eₐ/R)(1/T₁ − 1/T₂)] = exp[(50000/8.314)(1/298 − 1/308)] = exp(6014 × 1.09 × 10⁻⁴) = exp(0.655) ≈ 1.9. That is the "doubling per 10 °C" rule of thumb. The barriers in the sim are higher, so there you find larger factors.' },
        { q: 'A reaction has Eₐ = 60 kJ/mol and ΔH = +40 kJ/mol (endothermic). What is the activation energy of the reverse reaction?', a: 'The reverse reaction starts at the product level and must climb to the same transition state, so Eₐ(reverse) = Eₐ(forward) − ΔH = 60 − 40 = 20 kJ/mol. For an endothermic reaction the reverse barrier is always smaller.' },
        { q: 'You add the catalyst. Does ΔH change, and should it?', a: 'No, and it should not. ΔH is the difference between the product and reactant energy levels, which the catalyst does not touch; it only lowers the peak between them. The dashed curve shows the old barrier and the new green curve ends at exactly the same product level.' },
      ],
      id: [
        { q: 'Dengan Eₐ = 50 kJ/mol, berapa kali k berubah ketika T naik dari 298 K ke 308 K?', a: 'k₂/k₁ = exp[(Eₐ/R)(1/T₁ − 1/T₂)] = exp[(50000/8,314)(1/298 − 1/308)] = exp(6014 × 1,09 × 10⁻⁴) = exp(0,655) ≈ 1,9. Itulah aturan praktis "menggandakan tiap 10 °C". Penghalang di sim lebih tinggi, jadi di sana faktornya lebih besar.' },
        { q: 'Suatu reaksi memiliki Eₐ = 60 kJ/mol dan ΔH = +40 kJ/mol (endotermik). Berapa energi aktivasi reaksi baliknya?', a: 'Reaksi balik berangkat dari tingkat produk dan harus mendaki ke keadaan transisi yang sama, jadi Eₐ(balik) = Eₐ(maju) − ΔH = 60 − 40 = 20 kJ/mol. Untuk reaksi endotermik, penghalang baliknya selalu lebih kecil.' },
        { q: 'Kamu menambahkan katalis. Apakah ΔH berubah, dan haruskah berubah?', a: 'Tidak, dan memang tidak seharusnya. ΔH adalah selisih tingkat energi produk dan pereaksi, yang tidak disentuh katalis; katalis hanya menurunkan puncak di antara keduanya. Kurva putus-putus menunjukkan penghalang lama dan kurva hijau yang baru berakhir tepat di tingkat produk yang sama.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Barrier 85 kJ/mol, 35 °C: change ΔH from −60 to +40 kJ/mol. What happens to the time?', options: [
          { text: 'It gets longer, because no heat is given off', why: 'Play both films. The clock stops at the same moment.' },
          { text: 'It stays the same, about 3 minutes', why: 'Yes. The particles must get over the hill; what comes after it does not matter.', right: true },
          { text: 'It gets shorter, because the product lies higher', why: 'The top of the hill has not moved.' },
        ] },
        { q: 'With the catalyst at 35 °C the time falls from about 181 s to about 0.5 s. What did the catalyst change?', options: [
          { text: 'It made the solution hotter', why: 'The temperature is still 35 °C.' },
          { text: 'It lowered the energy of the product', why: 'Compare the ends of the dashed and the green curve.' },
          { text: 'It opened a way with a lower barrier', why: 'Yes. Start and product stay where they are.', right: true },
        ] },
        { q: 'A reaction gets three times faster for every 10 °C. At 25 °C it takes 90 minutes. How long at 5 °C?', options: [
          { text: '10 minutes', why: 'In the cold it takes longer, not shorter.' },
          { text: '270 minutes', why: 'That is right for 15 °C. There is another step of ten degrees.' },
          { text: '810 minutes', why: 'Yes. Two steps of ten degrees: 90 × 3 × 3.', right: true },
        ] },
      ],
      id: [
        { q: 'Penghalang 85 kJ/mol, 35 °C: ubah ΔH dari −60 menjadi +40 kJ/mol. Apa yang terjadi pada waktunya?', options: [
          { text: 'Menjadi lebih lama, karena tidak ada kalor yang dilepas', why: 'Putar kedua filmnya. Jamnya berhenti pada saat yang sama.' },
          { text: 'Tetap sama, sekitar 3 menit', why: 'Benar. Partikel harus melewati bukitnya; apa yang ada sesudahnya tidak berpengaruh.', right: true },
          { text: 'Menjadi lebih singkat, karena produknya lebih tinggi', why: 'Puncak bukitnya tidak bergeser.' },
        ] },
        { q: 'Dengan katalis pada 35 °C waktunya turun dari sekitar 181 s menjadi sekitar 0,5 s. Apa yang diubah katalis?', options: [
          { text: 'Membuat larutannya lebih panas', why: 'Suhunya tetap 35 °C.' },
          { text: 'Menurunkan energi produknya', why: 'Bandingkan ujung kurva putus-putus dan kurva hijau.' },
          { text: 'Membuka jalan dengan penghalang lebih rendah', why: 'Benar. Keadaan awal dan produknya tetap di tempatnya.', right: true },
        ] },
        { q: 'Suatu reaksi menjadi tiga kali lebih cepat setiap 10 °C. Pada 25 °C perlu 90 menit. Berapa lama pada 5 °C?', options: [
          { text: '10 menit', why: 'Dalam keadaan dingin waktunya lebih lama, bukan lebih singkat.' },
          { text: '270 menit', why: 'Itu benar untuk 15 °C. Masih ada satu langkah sepuluh derajat lagi.' },
          { text: '810 menit', why: 'Benar. Dua langkah sepuluh derajat: 90 × 3 × 3.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils find that the height of the barrier and the temperature decide the speed, while the heat of reaction does not.',
        time: '60 minutes',
        before: 'Show a match. It gives off much heat when it burns, but it lies in the box for years. Ask what it is waiting for.',
        during: 'Every group changes one thing at a time and writes down a guess before the film. For reaction X, share out the temperatures and collect the points.',
        after: 'Return to the match. Where is it on the hill, and what does striking it do?',
        answers: [
          'Barrier 85 kJ/mol: 550 s at 25 °C (9.2 min), 181 s at 35, 63.6 s at 45 and 23.9 s at 55 °C. The factor is 3.0, then 2.8, then 2.7.',
          'Changing ΔH does not change the time.',
          'Catalyst at 35 °C: 0.516 s, 350 times faster. Without it, 75 °C gives 3.98 s, still slower.',
          'X: 33,700 s at 15 °C, 2,780 s at 35, 311 s at 55 and 44.8 s at 75 °C. The slope is about −11.1 thousand kelvin, so Eₐ is about 92 kJ/mol.',
          'Try this 1: 3.6 s and 63,200 s (almost 18 hours). Try this 2: 85 kJ/mol. Try this 3: 350 times (7.9 s instead of 2,780 s).',
        ],
        listen: '“It gives off a lot of heat, so it is fast.” Ask these pupils to test it with the second step of the lab.',
        oneDevice: 'Treat it as a race. Before each film, pupils stand left or right for the flask that will fade first, and call out how many times faster it will be.',
      },
      id: {
        goal: 'Siswa menemukan bahwa tinggi penghalang dan suhu menentukan kelajuan, sedangkan kalor reaksi tidak.',
        time: '60 menit',
        before: 'Tunjukkan korek api. Saat terbakar ia melepas banyak kalor, tetapi bisa bertahun-tahun di kotaknya. Tanyakan apa yang ditunggunya.',
        during: 'Setiap kelompok mengubah satu hal saja dan menuliskan dugaan sebelum film. Untuk reaksi X, bagi suhunya dan kumpulkan titik-titiknya.',
        after: 'Kembali ke korek api. Di mana posisinya pada bukit, dan apa yang dilakukan saat digesek?',
        answers: [
          'Penghalang 85 kJ/mol: 550 s pada 25 °C (9,2 menit), 181 s pada 35, 63,6 s pada 45, dan 23,9 s pada 55 °C. Faktornya 3,0, lalu 2,8, lalu 2,7.',
          'Mengubah ΔH tidak mengubah waktunya.',
          'Katalis pada 35 °C: 0,516 s, 350 kali lebih cepat. Tanpa katalis, 75 °C memberi 3,98 s, masih lebih lambat.',
          'X: 33.700 s pada 15 °C, 2.780 s pada 35, 311 s pada 55, dan 44,8 s pada 75 °C. Kemiringannya sekitar −11,1 ribu kelvin, jadi Eₐ sekitar 92 kJ/mol.',
          'Coba ini 1: 3,6 s dan 63.200 s (hampir 18 jam). Coba ini 2: 85 kJ/mol. Coba ini 3: 350 kali (7,9 s, bukan 2.780 s).',
        ],
        listen: '“Kalornya banyak, jadi cepat.” Minta siswa ini mengujinya dengan langkah kedua lab.',
        oneDevice: 'Jadikan balapan. Sebelum tiap film, siswa berdiri di kiri atau kanan sesuai labu yang akan memudar lebih dulu, lalu menyebutkan berapa kali lebih cepat.',
      },
    },
  },
};
