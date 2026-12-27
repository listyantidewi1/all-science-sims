// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Count collisions and reactions separately and compare them.',
      'Explain why warming speeds up a reaction far more than it adds collisions.',
      'Explain what a catalyst changes and what it leaves the same.',
    ],
    id: [
      'Menghitung tumbukan dan reaksi secara terpisah lalu membandingkannya.',
      'Menjelaskan mengapa pemanasan mempercepat reaksi jauh lebih besar daripada penambahan tumbukannya.',
      'Menjelaskan apa yang diubah katalis dan apa yang tetap sama.',
    ],
  },
  tryThis: {
    en: [
      'Set the barrier to 0. How many of the collisions lead to a reaction now?',
      'Barrier 15 kJ/mol at 300 K: in how many of the ten runs does anything react?',
      'Barrier 5 kJ/mol at 300 K: about one collision in seven succeeds. At which temperature does a barrier of 10 kJ/mol give the same share?',
    ],
    id: [
      'Atur penghalang ke 0. Berapa dari tumbukannya yang kini menghasilkan reaksi?',
      'Penghalang 15 kJ/mol pada 300 K: pada berapa dari sepuluh percobaan ada yang bereaksi?',
      'Penghalang 5 kJ/mol pada 300 K: sekitar satu dari tujuh tumbukan berhasil. Pada suhu berapa penghalang 10 kJ/mol memberi bagian yang sama?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'For two molecules to react they must first meet, and meeting is not enough: the collision must be hard enough to break or rearrange existing bonds. Collision theory says the rate of a reaction equals the number of collisions per second multiplied by the fraction of those collisions that carry at least the activation energy Eₐ (and, for real molecules, that hit in the right orientation). Because molecular speeds are spread over a wide range, the Maxwell–Boltzmann distribution, only the fast tail of the population has enough energy, and that fraction is roughly exp(−Eₐ/RT). The Arrhenius equation k = A·exp(−Eₐ/RT) packages this: the pre-factor A counts collisions and the exponential counts the successful ones.',
        'The simulation follows blue A and red B particles in a flat box whose walls are kept at the temperature you choose. The speeds are spread out as in a real gas: some particles are slow, a few are very fast. Whenever an A touches a B, the sim works out the energy with which they hit each other head-on. If it is at least as large as the barrier, the pair reacts and a green ring appears; otherwise they only bounce. The bars below the box collect the energies of all collisions, and the dashed line shows the barrier. A pair that has reacted is replaced at once by a new pair, so the numbers of A and B stay the same and one run can be compared with another.',
        'Each control changes one factor. With twice as many A there are about twice as many collisions, and also twice as many reactions. Doubling both A and B gives about four times as many. Temperature does two things. The particles move faster and collide more often, but going from 300 K to 600 K gives only about 1.4 times as many collisions. Much more important is that the whole spread of energies moves up, so a far larger share of the collisions gets over the barrier. A lower barrier, as a catalyst offers, leaves the collisions exactly as they were and lets more of them succeed. The share of successful collisions follows the rule exp(−Eₐ/RT).',
        'The model leaves things out. It is flat, with a few dozen particles, so chance makes the counts differ from run to run; that is why you should average several runs. Real molecules must also hit each other the right way round, and here every direction will do. There is no reaction back from the product. The barriers in the sim are low, up to 15 kJ/mol, so that you can see something happen. For most reactions the barrier is about 50 kJ/mol or more, and at room temperature fewer than one collision in a hundred million has that much energy. Such reactions still go on, because in a gas every molecule collides billions of times each second.',
      ],
      id: [
        'Agar dua molekul bereaksi, keduanya harus bertemu dulu, dan bertemu saja tidak cukup: tumbukannya harus cukup keras untuk memutus atau menata ulang ikatan yang ada. Teori tumbukan menyatakan laju reaksi sama dengan jumlah tumbukan per detik dikalikan fraksi tumbukan yang membawa energi setidaknya sebesar energi aktivasi Eₐ (dan, untuk molekul nyata, yang menumbuk dengan orientasi yang tepat). Karena kelajuan molekul tersebar dalam rentang lebar, yaitu distribusi Maxwell–Boltzmann, hanya ekor cepat dari populasi yang berenergi cukup, dan fraksi itu kira-kira exp(−Eₐ/RT). Persamaan Arrhenius k = A·exp(−Eₐ/RT) merangkumnya: faktor A menghitung tumbukan dan eksponensialnya menghitung tumbukan yang berhasil.',
        'Simulasi mengikuti partikel A biru dan B merah dalam kotak datar yang dindingnya dijaga pada suhu pilihanmu. Kelajuannya tersebar seperti pada gas sungguhan: ada partikel yang lambat, sedikit yang sangat cepat. Setiap kali A menyentuh B, sim menghitung energi hantaman langsung di antara keduanya. Jika energinya paling sedikit sebesar penghalang, pasangan itu bereaksi dan muncul cincin hijau; jika tidak, keduanya hanya memantul. Batang di bawah kotak mengumpulkan energi semua tumbukan, dan garis putus-putus menunjukkan penghalangnya. Pasangan yang sudah bereaksi langsung diganti dengan pasangan baru, sehingga jumlah A dan B tetap dan satu percobaan bisa dibandingkan dengan yang lain.',
        'Setiap pengatur mengubah satu faktor. Dengan A dua kali lebih banyak, tumbukannya sekitar dua kali lebih banyak, begitu juga reaksinya. Menggandakan A dan B sekaligus memberi sekitar empat kali lipat. Suhu melakukan dua hal. Partikel bergerak lebih cepat dan lebih sering bertumbukan, tetapi dari 300 K ke 600 K tumbukannya hanya menjadi sekitar 1,4 kali. Yang jauh lebih penting, seluruh sebaran energinya bergeser naik, sehingga bagian tumbukan yang melewati penghalang menjadi jauh lebih besar. Penghalang yang lebih rendah, seperti yang ditawarkan katalis, membiarkan tumbukan persis seperti semula dan membuat lebih banyak yang berhasil. Bagian tumbukan yang berhasil mengikuti aturan exp(−Eₐ/RT).',
        'Model ini mengabaikan beberapa hal. Kotaknya datar dan partikelnya hanya beberapa puluh, sehingga karena kebetulan hasil hitungan berbeda dari satu percobaan ke percobaan lain; karena itu sebaiknya kamu merata-ratakan beberapa percobaan. Molekul sungguhan juga harus bertumbukan dengan arah yang tepat, sedangkan di sini semua arah boleh. Tidak ada reaksi balik dari produknya. Penghalang di sim ini rendah, paling tinggi 15 kJ/mol, supaya ada yang bisa kamu lihat. Untuk kebanyakan reaksi penghalangnya sekitar 50 kJ/mol atau lebih, dan pada suhu ruang kurang dari satu dari seratus juta tumbukan memiliki energi sebesar itu. Reaksi seperti itu tetap berjalan, karena dalam gas setiap molekul bertumbukan miliaran kali per detik.',
      ],
    },
    figure: {
      caption: {
        en: 'Distribution of collision energies at a low and a high temperature. Only collisions to the right of Eₐ (shaded) can react. Warming the sample broadens the curve and multiplies that shaded fraction; a catalyst moves the Eₐ line to the left instead, so more of the existing collisions count.',
        id: 'Distribusi energi tumbukan pada suhu rendah dan suhu tinggi. Hanya tumbukan di sebelah kanan Eₐ (daerah berarsir) yang dapat bereaksi. Memanaskan sampel melebarkan kurva dan melipatgandakan fraksi berarsir itu; katalis justru menggeser garis Eₐ ke kiri, sehingga lebih banyak tumbukan yang sudah ada ikut dihitung.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Energy distribution and activation energy', 'Distribusi energi dan energi aktivasi')}">
  <style>text{font:11px system-ui,sans-serif;fill:currentColor}.ax{stroke:currentColor;stroke-width:1.2;fill:none}.c{fill:none;stroke-width:2.4}</style>
  <path d="M210 152 L250 167 L300 184 L340 192 L340 200 L210 200 Z" fill="#ef4444" opacity=".3"/>
  <path d="M210 190 L260 196 L340 200 L210 200 Z" fill="#3b82f6" opacity=".45"/>
  <path d="M40 200 C55 90 80 70 100 85 C130 115 170 170 340 199" class="c" stroke="#3b82f6"/>
  <path d="M40 200 C70 140 110 110 150 118 C200 130 260 170 340 192" class="c" stroke="#ef4444"/>
  <line x1="210" y1="40" x2="210" y2="200" stroke="currentColor" stroke-width="1.4" stroke-dasharray="5 3"/>
  <text x="214" y="52" style="font-weight:bold">Eₐ</text>
  <line x1="160" y1="60" x2="160" y2="200" stroke="#10b981" stroke-width="1.4" stroke-dasharray="5 3"/>
  <text x="112" y="58" fill="#10b981">${L('Eₐ with catalyst', 'Eₐ dengan katalis')}</text>
  <line x1="205" y1="66" x2="166" y2="66" stroke="#10b981" stroke-width="1.2" marker-end="url(#ar)"/>
  <text x="60" y="70" fill="#3b82f6" style="font-weight:bold">${L('low T', 'T rendah')}</text>
  <text x="150" y="108" fill="#ef4444" style="font-weight:bold">${L('high T', 'T tinggi')}</text>
  <text x="222" y="140" fill="#ef4444">${L('can react', 'dapat bereaksi')}</text>
  <text x="222" y="152" fill="#ef4444">(E ≥ Eₐ)</text>
  <line x1="40" y1="30" x2="40" y2="200" class="ax"/>
  <line x1="40" y1="200" x2="340" y2="200" class="ax" marker-end="url(#ar)"/>
  <text x="18" y="115" transform="rotate(-90 18 115)" text-anchor="middle">${L('number of collisions', 'jumlah tumbukan')}</text>
  <text x="190" y="218" text-anchor="middle">${L('collision energy', 'energi tumbukan')}</text>
  <text x="190" y="234" text-anchor="middle" opacity=".75">${L('same total area under both curves', 'luas total di bawah kedua kurva sama')}</text>
  <defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'A reaction happens only when particles collide with at least the activation energy Eₐ (and, for real molecules, the right orientation).',
        'Rate is proportional to the collision frequency, which is proportional to [A]·[B] for a two-particle reaction.',
        'Temperature works mainly through the fraction of energetic collisions, exp(−Eₐ/RT), so the rate rises steeply with T.',
        'A catalyst lowers Eₐ by offering a different pathway; it is not consumed and does not add energy.',
        'In most reactions only a tiny fraction of the collisions succeeds; the other particles simply bounce off each other.',
      ],
      id: [
        'Reaksi terjadi hanya ketika partikel bertumbukan dengan energi setidaknya sebesar energi aktivasi Eₐ (dan, untuk molekul nyata, dengan orientasi yang tepat).',
        'Laju sebanding dengan frekuensi tumbukan, yang sebanding dengan [A]·[B] untuk reaksi dua partikel.',
        'Suhu bekerja terutama melalui fraksi tumbukan berenergi tinggi, exp(−Eₐ/RT), sehingga laju naik tajam terhadap T.',
        'Katalis merendahkan Eₐ dengan menawarkan jalur lain; katalis tidak habis terpakai dan tidak menambah energi.',
        'Pada kebanyakan reaksi hanya sebagian sangat kecil tumbukan yang berhasil; partikel lainnya hanya saling memantul.',
      ],
    },
    vocabulary: {
      en: [
        ['Activation energy (Eₐ)', 'The minimum collision energy needed for a reaction to occur; the height of the energy barrier.'],
        ['Collision frequency', 'How many collisions happen per second; it grows with concentration and, more slowly, with temperature.'],
        ['Effective collision', 'A collision with enough energy and the right orientation to produce products.'],
        ['Maxwell–Boltzmann distribution', 'The spread of molecular kinetic energies at a given temperature; higher T broadens it and lengthens the high-energy tail.'],
        ['Arrhenius equation', 'k = A·exp(−Eₐ/RT), relating the rate constant to temperature and activation energy.'],
        ['Rate constant (k)', 'The proportionality constant in the rate law, rate = k[A][B]; it depends on temperature and Eₐ but not on concentration.'],
        ['Catalyst', 'A substance that speeds up a reaction by providing a pathway with lower Eₐ, while being regenerated at the end.'],
      ],
      id: [
        ['Energi aktivasi (Eₐ)', 'Energi tumbukan minimum yang diperlukan agar reaksi terjadi; tinggi penghalang energi.'],
        ['Frekuensi tumbukan', 'Banyaknya tumbukan per detik; bertambah seiring konsentrasi dan, lebih lambat, seiring suhu.'],
        ['Tumbukan efektif', 'Tumbukan dengan energi cukup dan orientasi tepat untuk menghasilkan produk.'],
        ['Distribusi Maxwell–Boltzmann', 'Sebaran energi kinetik molekul pada suhu tertentu; T lebih tinggi melebarkannya dan memanjangkan ekor berenergi tinggi.'],
        ['Persamaan Arrhenius', 'k = A·exp(−Eₐ/RT), yang menghubungkan tetapan laju dengan suhu dan energi aktivasi.'],
        ['Tetapan laju (k)', 'Tetapan kesebandingan dalam hukum laju, laju = k[A][B]; bergantung pada suhu dan Eₐ tetapi tidak pada konsentrasi.'],
        ['Katalis', 'Zat yang mempercepat reaksi dengan menyediakan jalur ber-Eₐ lebih rendah, dan terbentuk kembali di akhir reaksi.'],
      ],
    },
    misconceptions: {
      en: [
        ['Every collision between reactant particles leads to a reaction.', 'Watch the counters: collisions run far ahead of reactions. Most collisions are too gentle to cross Eₐ, and in real molecules many also hit at the wrong angle.'],
        ['Heating speeds up a reaction mainly because particles collide more often.', 'Collision frequency grows only with the square root of T, a few percent for a 10 K rise. The big effect is the exponential growth of the fraction of collisions with E ≥ Eₐ, which can double for the same 10 K.'],
        ['A catalyst gives the particles extra energy, or is used up in the reaction.', 'A catalyst lowers the barrier; the particles have exactly the same energies as before. It takes part in intermediate steps but is regenerated, so a little catalyst can process a great deal of reactant.'],
        ['Increasing concentration makes the particles more energetic.', 'Concentration changes how often particles meet, not how hard they hit. Energy per collision is set by temperature alone.'],
      ],
      id: [
        ['Setiap tumbukan antarpartikel pereaksi menghasilkan reaksi.', 'Perhatikan penghitungnya: tumbukan jauh lebih banyak daripada reaksi. Kebanyakan tumbukan terlalu lemah untuk melampaui Eₐ, dan pada molekul nyata banyak pula yang menumbuk dengan sudut yang salah.'],
        ['Pemanasan mempercepat reaksi terutama karena partikel lebih sering bertumbukan.', 'Frekuensi tumbukan hanya bertambah sebanding akar kuadrat T, beberapa persen untuk kenaikan 10 K. Efek besarnya adalah pertumbuhan eksponensial fraksi tumbukan dengan E ≥ Eₐ, yang bisa berlipat dua untuk kenaikan 10 K yang sama.'],
        ['Katalis memberi energi tambahan pada partikel, atau habis terpakai dalam reaksi.', 'Katalis merendahkan penghalang; energi partikel sama persis seperti sebelumnya. Katalis ikut dalam tahap-tahap antara tetapi terbentuk kembali, sehingga sedikit katalis dapat memproses pereaksi dalam jumlah besar.'],
        ['Menaikkan konsentrasi membuat partikel lebih berenergi.', 'Konsentrasi mengubah seberapa sering partikel bertemu, bukan seberapa keras tumbukannya. Energi per tumbukan ditentukan oleh suhu saja.'],
      ],
    },
    realWorld: {
      en: [
        'Refrigerators slow food spoilage because the chemical and bacterial reactions that cause it have activation energies; a typical reaction runs roughly half as fast for every 10 °C drop.',
        'Catalytic converters in cars use platinum, palladium and rhodium to lower the activation energy for converting CO and NOₓ into CO₂ and N₂ in the hot exhaust.',
        'Enzymes are biological catalysts that lower Eₐ so dramatically that reactions needing hours at high temperature in a lab happen in milliseconds at body temperature.',
        'Flour and coal dust explode in silos and mines because grinding a solid into fine particles multiplies the collisions between fuel and oxygen, the same effect as raising concentration.',
      ],
      id: [
        'Lemari es memperlambat pembusukan makanan karena reaksi kimia dan bakteri yang menyebabkannya memiliki energi aktivasi; reaksi pada umumnya berjalan kira-kira setengah kali lebih lambat untuk setiap penurunan 10 °C.',
        'Konverter katalitik pada mobil memakai platina, paladium, dan rodium untuk merendahkan energi aktivasi pengubahan CO dan NOₓ menjadi CO₂ dan N₂ dalam gas buang yang panas.',
        'Enzim adalah katalis biologis yang merendahkan Eₐ begitu drastis sehingga reaksi yang di laboratorium butuh berjam-jam pada suhu tinggi dapat terjadi dalam milidetik pada suhu tubuh.',
        'Debu tepung dan debu batu bara dapat meledak di silo dan tambang karena menggerus padatan menjadi partikel halus melipatgandakan tumbukan antara bahan bakar dan oksigen, efek yang sama dengan menaikkan konsentrasi.',
      ],
    },
    questions: {
      en: [
        { q: 'You double both the number of A particles and the number of B particles at the same temperature. By roughly what factor does the reaction rate change, and why?', a: 'About four times. Each A now meets twice as many B, and there are twice as many A doing the meeting, so the collision frequency, and with it the rate, is proportional to [A]·[B] = 2 × 2 = 4 times the original.' },
        { q: 'For a reaction with Eₐ = 50 kJ/mol, by what factor does exp(−Eₐ/RT) grow when the temperature rises from 300 K to 310 K? Average kinetic energy rises by only about 3%.', a: 'Ratio = exp[(Eₐ/R)(1/300 − 1/310)] = exp[(50 000 / 8.314) × 1.075 × 10⁻⁴] = exp(0.65) ≈ 1.9. The rate nearly doubles even though the average energy barely changes, because the number of particles in the high-energy tail is very sensitive to temperature.' },
        { q: 'When you lower the barrier there are more reactions, but the number of collisions stays exactly the same. Explain.', a: 'A lower Eₐ does not change temperature or concentration, so the particles move exactly as before and collide just as often. What changes is the fraction of those collisions that clear the lower threshold: more of the same collisions now react. That is what a catalyst does in real chemistry too.' },
      ],
      id: [
        { q: 'Kamu menggandakan jumlah partikel A dan jumlah partikel B pada suhu yang sama. Kira-kira berapa kali laju reaksi berubah, dan mengapa?', a: 'Sekitar empat kali. Setiap A kini bertemu dua kali lebih banyak B, dan jumlah A yang bertemu juga dua kali lipat, sehingga frekuensi tumbukan, dan dengannya laju, sebanding dengan [A]·[B] = 2 × 2 = 4 kali semula.' },
        { q: 'Untuk reaksi dengan Eₐ = 50 kJ/mol, berapa kali exp(−Eₐ/RT) bertambah ketika suhu naik dari 300 K ke 310 K? Energi kinetik rata-rata hanya naik sekitar 3%.', a: 'Rasio = exp[(Eₐ/R)(1/300 − 1/310)] = exp[(50.000 / 8,314) × 1,075 × 10⁻⁴] = exp(0,65) ≈ 1,9. Laju hampir berlipat dua walaupun energi rata-rata hampir tidak berubah, karena jumlah partikel di ekor berenergi tinggi sangat peka terhadap suhu.' },
        { q: 'Saat penghalang diturunkan reaksinya bertambah, tetapi jumlah tumbukannya tetap persis sama. Jelaskan.', a: 'Eₐ yang lebih rendah tidak mengubah suhu atau konsentrasi, sehingga partikel bergerak persis seperti sebelumnya dan bertumbukan sama seringnya. Yang berubah adalah fraksi tumbukan yang melampaui ambang yang lebih rendah: lebih banyak tumbukan yang sama kini bereaksi. Itulah yang dilakukan katalis dalam kimia nyata.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Compare 300 K and 600 K with 20 A, 20 B and a barrier of 5 kJ/mol, run 1. What grows more?', options: [
          { text: 'Collisions and reactions grow by the same factor', why: 'Divide each number at 600 K by the one at 300 K.' },
          { text: 'The reactions: from 47 to 107, while collisions go only from 263 to 338', why: 'Yes. A larger share of the collisions gets over the barrier.', right: true },
          { text: 'The collisions, because everything is twice as fast', why: 'Twice the temperature gives only about 1.4 times the speed.' },
        ] },
        { q: 'What is the barrier of reaction X? Use 600 K, 40 A and 40 B and compare with barriers of your own.', options: [
          { text: '4 kJ/mol', why: 'Then almost half of the collisions would succeed.' },
          { text: '7 kJ/mol', why: 'Yes. About one collision in four succeeds.', right: true },
          { text: '11 kJ/mol', why: 'Then only about one in nine would succeed.' },
        ] },
        { q: 'Tempeh keeps for days in the fridge but only a short time on the table. What does the cold change most?', options: [
          { text: 'The molecules no longer collide', why: 'They still collide almost as often.' },
          { text: 'The barrier of the spoiling reactions gets higher', why: 'The barrier stays the same. Only a catalyst offers a lower one.' },
          { text: 'Fewer collisions have enough energy', why: 'Yes. A few degrees less already make a large difference.', right: true },
        ] },
      ],
      id: [
        { q: 'Bandingkan 300 K dan 600 K dengan 20 A, 20 B, dan penghalang 5 kJ/mol, percobaan 1. Mana yang bertambah lebih banyak?', options: [
          { text: 'Tumbukan dan reaksi bertambah dengan faktor yang sama', why: 'Bagi setiap angka pada 600 K dengan angka pada 300 K.' },
          { text: 'Reaksinya: dari 47 menjadi 107, sedangkan tumbukan hanya dari 263 menjadi 338', why: 'Benar. Bagian tumbukan yang melewati penghalang menjadi lebih besar.', right: true },
          { text: 'Tumbukannya, karena semuanya dua kali lebih cepat', why: 'Suhu dua kali lipat hanya memberi kelajuan sekitar 1,4 kali.' },
        ] },
        { q: 'Berapa penghalang reaksi X? Pakai 600 K, 40 A dan 40 B, lalu bandingkan dengan penghalang buatanmu.', options: [
          { text: '4 kJ/mol', why: 'Maka hampir separuh tumbukan akan berhasil.' },
          { text: '7 kJ/mol', why: 'Benar. Sekitar satu dari empat tumbukan berhasil.', right: true },
          { text: '11 kJ/mol', why: 'Maka hanya sekitar satu dari sembilan yang berhasil.' },
        ] },
        { q: 'Tempe tahan berhari-hari di kulkas tetapi hanya sebentar di meja. Apa yang paling diubah oleh suhu dingin?', options: [
          { text: 'Molekulnya tidak lagi bertumbukan', why: 'Molekulnya masih bertumbukan hampir sama seringnya.' },
          { text: 'Penghalang reaksi pembusukan menjadi lebih tinggi', why: 'Penghalangnya tetap. Hanya katalis yang menawarkan penghalang lebih rendah.' },
          { text: 'Lebih sedikit tumbukan yang energinya cukup', why: 'Benar. Turun beberapa derajat saja sudah membuat perbedaan besar.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils separate two effects: how often particles meet, and how many meetings succeed.',
        time: '45 minutes',
        before: 'Dissolve an effervescent tablet in cold and in warm water. Collect reasons for the difference and keep them on the board.',
        during: 'Let every group take other run numbers and pool the results. Ask for the share: reactions divided by collisions.',
        after: 'Return to the reasons on the board. Which of them speak about more collisions, and which about more successful ones?',
        answers: [
          '20 A, 20 B, 300 K, barrier 5, runs 1 to 3: 263, 249 and 239 collisions with 47, 31 and 37 reactions. Averages 250 and 38.',
          '40 A and 20 B: averages 472 and 63. 40 A and 40 B: 957 and 142.',
          '600 K: averages 339 and 120, so 1.4 times the collisions and about three times the reactions.',
          'Barrier from 10 to 5 at 300 K: collisions stay the same (263 in run 1), reactions rise from 10 to 47.',
          'X: 351 of 1362 in run 1, about 0.26. The barrier is 7 kJ/mol.',
          'Try this 1: all of them. Try this 2: in seven of the ten (not in runs 4, 8 and 9). Try this 3: at 600 K.',
        ],
        listen: '“The catalyst gives the particles energy.” Let pupils compare the grey and green bars before and after: the bars stay, only the line moves.',
        oneDevice: 'Half of the class counts the green rings aloud while the other half watches the bars. Before each change, everybody shows with fingers how many times more reactions they expect.',
      },
      id: {
        goal: 'Siswa membedakan dua pengaruh: seberapa sering partikel bertemu, dan berapa pertemuan yang berhasil.',
        time: '45 menit',
        before: 'Larutkan tablet effervescent dalam air dingin dan air hangat. Kumpulkan alasan perbedaannya dan biarkan di papan tulis.',
        during: 'Minta tiap kelompok memakai nomor percobaan berbeda dan gabungkan hasilnya. Tanyakan bagiannya: reaksi dibagi tumbukan.',
        after: 'Kembali ke alasan di papan tulis. Mana yang berbicara tentang lebih banyak tumbukan, dan mana tentang lebih banyak yang berhasil?',
        answers: [
          '20 A, 20 B, 300 K, penghalang 5, percobaan 1 sampai 3: 263, 249, dan 239 tumbukan dengan 47, 31, dan 37 reaksi. Rata-rata 250 dan 38.',
          '40 A dan 20 B: rata-rata 472 dan 63. 40 A dan 40 B: 957 dan 142.',
          '600 K: rata-rata 339 dan 120, jadi tumbukannya 1,4 kali dan reaksinya sekitar tiga kali.',
          'Penghalang dari 10 ke 5 pada 300 K: tumbukan tetap (263 pada percobaan 1), reaksi naik dari 10 menjadi 47.',
          'X: 351 dari 1362 pada percobaan 1, sekitar 0,26. Penghalangnya 7 kJ/mol.',
          'Coba ini 1: semuanya. Coba ini 2: pada tujuh dari sepuluh (tidak pada percobaan 4, 8, dan 9). Coba ini 3: pada 600 K.',
        ],
        listen: '“Katalis memberi energi pada partikel.” Minta siswa membandingkan batang abu-abu dan hijau sebelum dan sesudahnya: batangnya tetap, hanya garisnya yang bergeser.',
        oneDevice: 'Separuh kelas menghitung cincin hijau dengan suara keras sementara separuh lainnya mengamati batang. Sebelum tiap perubahan, semua menunjukkan dengan jari berapa kali lipat reaksi yang mereka duga.',
      },
    },
  },
};
