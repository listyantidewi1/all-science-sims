// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Measure a half-life from the number of nuclei that are left.',
      'Explain why one nucleus is unpredictable although a large sample is predictable.',
      'Use a half-life to name an isotope or to find an age.',
    ],
    id: [
      'Mengukur waktu paruh dari jumlah inti yang tersisa.',
      'Menjelaskan mengapa satu inti tidak bisa diramalkan padahal sampel besar bisa.',
      'Memakai waktu paruh untuk mengenali isotop atau mencari umur.',
    ],
  },
  tryThis: {
    en: [
      'Iodine-131, 1000 nuclei: how many are left after 30 days?',
      'Cobalt-60, 100 nuclei: after how many years is the last one gone? Compare three samples.',
      'Old wood has a quarter of its carbon-14 left. How old is it? Use 1000 nuclei.',
    ],
    id: [
      'Iodin-131, 1000 inti: berapa yang tersisa setelah 30 hari?',
      'Kobalt-60, 100 inti: setelah berapa tahun inti terakhir habis? Bandingkan tiga sampel.',
      'Kayu kuno masih memiliki seperempat karbon-14-nya. Berapa umurnya? Pakai 1000 inti.',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'Some atomic nuclei are unstable: sooner or later they rearrange themselves, emitting radiation and turning into a different nucleus. Nobody can say when a particular nucleus will do this. What is fixed is the probability: every nucleus of a given isotope has the same chance of decaying in the next second, no matter how old it is or what the temperature or chemical surroundings are. For a large sample this randomness produces a very regular pattern. The time for half the nuclei to decay is the half-life, T½, and it is the same whether you start with a gram or a tonne: after one half-life half remain, after two a quarter, after three an eighth, so N(t) = N₀ · (1/2)^(t/T½).',
        'In the sim every sample number stands for a new set of nuclei. When a nucleus decays its dot turns dark, and the yellow line in the graph drops by one. You read how many are left and find the half-life yourself: move the time until only half are left. One nucleus is marked in green. In one sample it is gone after minutes, in another it is still there at the end. Nothing about a nucleus tells you which will happen.',
        'The number of nuclei at the start matters more than it seems. With 100 nuclei the line has visible steps, and the time until half are left differs clearly from sample to sample. With 1000 nuclei the samples agree much better, and the line runs close to the dashed average of very many samples. A real sample with 10²⁰ nuclei decays so evenly that it can be used as a clock. Half-lives themselves are very different: about 6 hours for technetium-99m, 8 days for iodine-131, 5.3 years for cobalt-60 and 5730 years for carbon-14. The shape of the curve is always the same; only the time axis changes.',
        'The sim ignores what the atoms turn into. In reality a decayed atom is a new nucleus, often of a different element, and that daughter may itself be radioactive and start its own decay with its own half-life, forming a chain. It also does not show the kind of radiation (alpha, beta or gamma) or the energy released, and it treats all atoms as the same isotope. Activity, the number of decays per second, is proportional to the number of atoms left (A = λN with λ = ln 2 / T½), so it halves every half-life too.',
      ],
      id: [
        'Beberapa inti atom tidak stabil: cepat atau lambat inti itu menata ulang dirinya, memancarkan radiasi, dan berubah menjadi inti yang lain. Tidak ada yang dapat mengatakan kapan satu inti tertentu akan melakukannya. Yang pasti adalah peluangnya: setiap inti dari isotop tertentu memiliki peluang yang sama untuk meluruh dalam sekon berikutnya, berapa pun umurnya dan bagaimanapun suhu atau lingkungan kimianya. Untuk sampel yang besar, keacakan ini menghasilkan pola yang sangat teratur. Waktu yang diperlukan agar separuh inti meluruh disebut waktu paruh, T½, dan nilainya sama baik kamu mulai dari satu gram maupun satu ton: setelah satu waktu paruh tersisa setengah, setelah dua tersisa seperempat, setelah tiga seperdelapan, sehingga N(t) = N₀ · (1/2)^(t/T½).',
        'Di sim ini setiap nomor sampel berarti kumpulan inti yang baru. Saat sebuah inti meluruh, titiknya menjadi gelap dan garis kuning di grafik turun satu. Kamu membaca berapa yang tersisa dan mencari sendiri waktu paruhnya: geser waktu sampai tersisa separuhnya. Satu inti ditandai hijau. Pada satu sampel inti itu habis dalam hitungan menit, pada sampel lain masih ada sampai akhir. Tidak ada apa pun pada sebuah inti yang memberi tahu mana yang akan terjadi.',
        'Jumlah inti awal lebih penting daripada kelihatannya. Dengan 100 inti garisnya bertangga, dan waktu sampai tersisa separuh jelas berbeda dari sampel ke sampel. Dengan 1000 inti sampel-sampelnya jauh lebih sepakat, dan garisnya dekat dengan garis putus-putus, yaitu rata-rata dari sangat banyak sampel. Sampel nyata dengan 10²⁰ inti meluruh begitu teratur sehingga bisa dipakai sebagai jam. Waktu paruh sendiri sangat beragam: sekitar 6 jam untuk teknesium-99m, 8 hari untuk iodin-131, 5,3 tahun untuk kobalt-60, dan 5730 tahun untuk karbon-14. Bentuk kurvanya selalu sama; hanya sumbu waktunya yang berubah.',
        'Simulasi mengabaikan menjadi apa atom-atom itu. Pada kenyataannya atom yang meluruh adalah inti baru, sering kali unsur yang berbeda, dan inti anak itu bisa saja radioaktif juga dan memulai peluruhannya sendiri dengan waktu paruhnya sendiri, membentuk deret. Simulasi juga tidak menampilkan jenis radiasi (alfa, beta, atau gama) maupun energi yang dilepaskan, dan memperlakukan semua atom sebagai isotop yang sama. Aktivitas, yaitu jumlah peluruhan per sekon, sebanding dengan jumlah atom yang tersisa (A = λN dengan λ = ln 2 / T½), sehingga juga berkurang setengah setiap waktu paruh.',
      ],
    },
    figure: {
      caption: {
        en: 'Exponential decay: the expected number of undecayed nuclei halves every half-life, so the curve never reaches zero in a fixed number of steps but keeps halving: N₀, N₀/2, N₀/4, N₀/8 … The same shape applies to any isotope; only the time scale changes.',
        id: 'Peluruhan eksponensial: nilai harapan jumlah inti yang belum meluruh berkurang setengah setiap waktu paruh, sehingga kurva tidak mencapai nol dalam jumlah langkah tertentu tetapi terus membagi dua: N₀, N₀/2, N₀/4, N₀/8 … Bentuk yang sama berlaku untuk isotop apa pun; hanya skala waktunya yang berubah.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Radioactive decay curve with half-lives marked', 'Kurva peluruhan radioaktif dengan tanda waktu paruh')}">
  <style>text{font:11px system-ui,sans-serif;fill:currentColor}.ax{stroke:currentColor;stroke-width:1.2;fill:none}.g{stroke:#f59e0b;stroke-width:1;stroke-dasharray:4 3;opacity:.8}</style>
  <path d="M50 40 C72 86 96 112 120 120 C144 146 168 155 190 160 C214 173 236 178 260 180 C284 187 306 190 330 190" fill="none" stroke="#10b981" stroke-width="2.6"/>
  <line x1="50" y1="120" x2="120" y2="120" class="g"/><line x1="120" y1="120" x2="120" y2="200" class="g"/>
  <line x1="50" y1="160" x2="190" y2="160" class="g"/><line x1="190" y1="160" x2="190" y2="200" class="g"/>
  <line x1="50" y1="180" x2="260" y2="180" class="g"/><line x1="260" y1="180" x2="260" y2="200" class="g"/>
  <circle cx="50" cy="40" r="4" fill="#ef4444"/><circle cx="120" cy="120" r="4" fill="#ef4444"/>
  <circle cx="190" cy="160" r="4" fill="#ef4444"/><circle cx="260" cy="180" r="4" fill="#ef4444"/>
  <text x="46" y="44" text-anchor="end">N₀</text>
  <text x="46" y="124" text-anchor="end">N₀/2</text>
  <text x="46" y="164" text-anchor="end">N₀/4</text>
  <text x="46" y="184" text-anchor="end">N₀/8</text>
  <text x="120" y="214" text-anchor="middle">T½</text>
  <text x="190" y="214" text-anchor="middle">2T½</text>
  <text x="260" y="214" text-anchor="middle">3T½</text>
  <text x="50" y="214" text-anchor="middle">0</text>
  <text x="130" y="100" fill="#10b981">${L('half gone', 'setengah hilang')}</text>
  <text x="200" y="148" fill="#10b981">${L('half of that gone', 'setengah dari sisanya hilang')}</text>
  <text x="200" y="60">${L('each nucleus: same chance', 'tiap inti: peluang sama')}</text>
  <text x="200" y="74">${L('per second, whatever its age', 'per sekon, berapa pun umurnya')}</text>
  <text x="200" y="96" style="font-weight:bold">N = N₀ · (1/2)^(t/T½)</text>
  <line x1="50" y1="25" x2="50" y2="200" class="ax"/>
  <line x1="50" y1="200" x2="340" y2="200" class="ax" marker-end="url(#ar)"/>
  <text x="18" y="112" transform="rotate(-90 18 112)" text-anchor="middle">${L('nuclei remaining', 'inti tersisa')}</text>
  <text x="195" y="232" text-anchor="middle">${L('time', 'waktu')}</text>
  <defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Decay is random for each nucleus but statistically predictable for a large sample.',
        'In one half-life each surviving nucleus has a 50% chance of decaying. The half-life is constant for an isotope and independent of the amount present.',
        'After n half-lives the expected fraction remaining is (1/2)^n: 1/2, 1/4, 1/8, 1/16 …',
        'The curve is smoother for larger samples, which is why real-world decay with huge numbers of atoms is so regular.',
        'Temperature, pressure and chemical bonding do not change a half-life; it is a property of the nucleus.',
      ],
      id: [
        'Peluruhan bersifat acak untuk tiap inti tetapi dapat diramalkan secara statistik untuk sampel besar.',
        'Dalam satu waktu paruh, setiap inti yang tersisa berpeluang 50% untuk meluruh. Waktu paruh tetap untuk suatu isotop dan tidak bergantung pada jumlah yang ada.',
        'Setelah n waktu paruh, nilai harapan fraksi yang tersisa adalah (1/2)^n: 1/2, 1/4, 1/8, 1/16 …',
        'Kurva lebih mulus untuk sampel yang lebih besar; itulah sebabnya peluruhan di dunia nyata dengan atom yang sangat banyak begitu teratur.',
        'Suhu, tekanan, dan ikatan kimia tidak mengubah waktu paruh; waktu paruh adalah sifat inti.',
      ],
    },
    vocabulary: {
      en: [
        ['Radioactive decay', 'The spontaneous change of an unstable nucleus into a different nucleus, with emission of radiation.'],
        ['Half-life (T½)', 'The time needed for half of a large number of identical nuclei to decay.'],
        ['Decay constant (λ)', 'The probability per unit time that one nucleus decays; λ = ln 2 / T½.'],
        ['Activity', 'The number of decays per second in a sample, measured in becquerels (Bq); A = λN.'],
        ['Exponential decay', 'A quantity that falls by the same fraction in each equal time interval, giving the curve N = N₀ · e^(−λt).'],
        ['Parent and daughter nuclide', 'The nucleus that decays and the nucleus it becomes; the daughter may itself be radioactive.'],
        ['Isotope', 'Atoms of the same element with different numbers of neutrons; some isotopes are stable and others radioactive.'],
      ],
      id: [
        ['Peluruhan radioaktif', 'Perubahan spontan inti tidak stabil menjadi inti lain, disertai pancaran radiasi.'],
        ['Waktu paruh (T½)', 'Waktu yang diperlukan agar separuh dari sejumlah besar inti identik meluruh.'],
        ['Tetapan peluruhan (λ)', 'Peluang per satuan waktu bahwa satu inti meluruh; λ = ln 2 / T½.'],
        ['Aktivitas', 'Jumlah peluruhan per sekon dalam sampel, diukur dalam becquerel (Bq); A = λN.'],
        ['Peluruhan eksponensial', 'Besaran yang berkurang dengan fraksi sama pada tiap selang waktu yang sama, menghasilkan kurva N = N₀ · e^(−λt).'],
        ['Nuklida induk dan anak', 'Inti yang meluruh dan inti hasil peluruhannya; inti anak bisa saja radioaktif juga.'],
        ['Isotop', 'Atom-atom unsur yang sama dengan jumlah neutron berbeda; sebagian isotop stabil dan sebagian radioaktif.'],
      ],
    },
    misconceptions: {
      en: [
        ['After two half-lives all of the sample has decayed.', 'On average a quarter remains after two half-lives and an eighth after three. A small sample may reach zero even while its expected count is positive.'],
        ['A nucleus that has survived a long time is "due" to decay soon.', 'Decay has no memory. An atom that has survived five half-lives still has exactly a 50% chance of surviving the next one. Run the sim several times and watch which dots go first; it is different every time.'],
        ['Heating a sample, or putting it in a chemical compound, speeds up its decay.', 'Half-lives are properties of the nucleus and are unaffected by temperature, pressure or chemical bonding, which is why radioactive waste cannot be made harmless by burning or dissolving it.'],
        ['The half-life is half the time it takes for the sample to decay completely.', 'There is no fixed time for complete decay. The half-life is the time for any amount to halve, and it applies again and again to whatever remains.'],
      ],
      id: [
        ['Setelah dua waktu paruh, seluruh sampel sudah meluruh.', 'Rata-rata tersisa seperempat setelah dua waktu paruh dan seperdelapan setelah tiga waktu paruh. Pada sampel kecil jumlahnya bisa mencapai nol meski nilai harapannya masih positif.'],
        ['Inti yang sudah lama bertahan "sudah waktunya" meluruh segera.', 'Peluruhan tidak punya ingatan. Atom yang telah bertahan lima waktu paruh tetap memiliki peluang tepat 50% untuk bertahan pada waktu paruh berikutnya. Jalankan simulasi beberapa kali dan perhatikan titik mana yang lebih dulu meluruh; hasilnya berbeda setiap kali.'],
        ['Memanaskan sampel, atau memasukkannya ke dalam senyawa kimia, mempercepat peluruhannya.', 'Waktu paruh adalah sifat inti dan tidak dipengaruhi suhu, tekanan, atau ikatan kimia; itulah sebabnya limbah radioaktif tidak bisa dijadikan aman dengan membakar atau melarutkannya.'],
        ['Waktu paruh adalah separuh dari waktu yang diperlukan sampel untuk meluruh seluruhnya.', 'Tidak ada waktu tertentu untuk peluruhan sempurna. Waktu paruh adalah waktu bagi jumlah berapa pun untuk menjadi setengahnya, dan berlaku berulang-ulang pada apa pun yang tersisa.'],
      ],
    },
    realWorld: {
      en: [
        'Carbon-14 (half-life 5730 years) dating compares the ¹⁴C left in bone, wood or cloth with the amount in living tissue to date objects up to about 50 000 years old.',
        'Technetium-99m, with a half-life of about 6 hours, is injected for medical imaging: long enough for the scan, short enough to be almost gone by the next day.',
        'Household smoke detectors contain a speck of americium-241 (half-life about 432 years), so the source stays steady for the life of the device.',
        'Uranium-238 decays to lead with a half-life of about 4.5 billion years, which is how geologists dated the oldest Earth rocks and meteorites.',
      ],
      id: [
        'Penanggalan karbon-14 (waktu paruh 5730 tahun) membandingkan ¹⁴C yang tersisa dalam tulang, kayu, atau kain dengan kadarnya pada jaringan hidup untuk menentukan umur benda sampai sekitar 50.000 tahun.',
        'Teknesium-99m, dengan waktu paruh sekitar 6 jam, disuntikkan untuk pencitraan medis: cukup lama untuk pemindaian, cukup singkat sehingga hampir habis keesokan harinya.',
        'Detektor asap rumah tangga berisi sebutir kecil amerisium-241 (waktu paruh sekitar 432 tahun), sehingga sumbernya tetap stabil sepanjang umur alat.',
        'Uranium-238 meluruh menjadi timbal dengan waktu paruh sekitar 4,5 miliar tahun; dengan inilah ahli geologi menentukan umur batuan Bumi tertua dan meteorit.',
      ],
    },
    questions: {
      en: [
        { q: 'You start with 800 nuclei of cobalt-60, half-life 5.27 years. About how many should remain after 15.8 years, and why only "about"?', a: '15.8 years is three half-lives, so N ≈ 800 × (1/2)³ = 100. The actual count will scatter around 100 (typically within about ±10) because each decay is random; with more atoms the relative scatter would be smaller.' },
        { q: 'A sample has 1/16 of its original ¹⁴C left. How many half-lives have passed, and how old is it if T½ = 5730 years?', a: '1/16 = (1/2)⁴, so four half-lives have passed. Age ≈ 4 × 5730 ≈ 22 900 years.' },
        { q: 'One particular atom in the sim has survived for five half-lives. What is the chance it survives the next half-life, and what does this say about predicting a single decay?', a: 'Exactly 50%, the same as for a brand-new atom. Decay is memoryless: the half-life describes the behaviour of a population, and no measurement can tell you when one specific nucleus will go.' },
      ],
      id: [
        { q: 'Kamu mulai dengan 800 inti kobalt-60, waktu paruh 5,27 tahun. Kira-kira berapa yang tersisa setelah 15,8 tahun, dan mengapa hanya "kira-kira"?', a: '15,8 tahun adalah tiga waktu paruh, sehingga N ≈ 800 × (1/2)³ = 100. Cacah sebenarnya akan tersebar di sekitar 100 (biasanya dalam kisaran ±10) karena setiap peluruhan bersifat acak; dengan lebih banyak atom sebaran relatifnya akan lebih kecil.' },
        { q: 'Sebuah sampel masih memiliki 1/16 dari ¹⁴C semula. Berapa waktu paruh telah berlalu, dan berapa umurnya jika T½ = 5730 tahun?', a: '1/16 = (1/2)⁴, sehingga empat waktu paruh telah berlalu. Umur ≈ 4 × 5730 ≈ 22.900 tahun.' },
        { q: 'Satu atom tertentu di simulasi telah bertahan lima waktu paruh. Berapa peluangnya bertahan pada waktu paruh berikutnya, dan apa artinya bagi peramalan satu peluruhan tunggal?', a: 'Tepat 50%, sama seperti atom yang baru. Peluruhan tidak punya ingatan: waktu paruh menggambarkan perilaku populasi, dan tidak ada pengukuran yang dapat memberi tahu kapan satu inti tertentu akan meluruh.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Technetium-99m, 1000 nuclei: how many hours until about 250 are left?', options: [
          { text: 'About 6 hours', why: 'Then about 500 are left.' },
          { text: 'About 9 hours', why: 'Look again: more than a third are still there.' },
          { text: 'About 12 hours', why: 'Yes. Half, and then half of what is left.', right: true },
        ] },
        { q: 'In sample 8 of technetium-99m with 400 nuclei the marked nucleus is still there after 36 hours. What can you say about it?', options: [
          { text: 'It must decay very soon', why: 'A nucleus has no memory of its age.' },
          { text: 'It has a 50% chance of surviving the next 6 hours', why: 'Yes, exactly the same as on the first day.', right: true },
          { text: 'It is a stable nucleus', why: 'All the nuclei here are alike.' },
        ] },
        { q: 'Food contains 800 Bq of iodine-131 for each kilogram; 100 Bq would be allowed. How long must it be stored? The half-life is 8 days.', options: [
          { text: 'About 24 days', why: 'Yes. 800, 400, 200, 100: three half-lives.', right: true },
          { text: 'About 64 days', why: 'Count one half-life for each halving, not eight.' },
          { text: 'Boil it, then a few minutes are enough', why: 'Heat does not change a nucleus.' },
        ] },
      ],
      id: [
        { q: 'Teknesium-99m, 1000 inti: berapa jam sampai tersisa sekitar 250?', options: [
          { text: 'Sekitar 6 jam', why: 'Saat itu masih tersisa sekitar 500.' },
          { text: 'Sekitar 9 jam', why: 'Lihat lagi: lebih dari sepertiganya masih ada.' },
          { text: 'Sekitar 12 jam', why: 'Benar. Separuh, lalu separuh dari sisanya.', right: true },
        ] },
        { q: 'Pada sampel 8 teknesium-99m dengan 400 inti, inti yang ditandai masih ada setelah 36 jam. Apa yang bisa kamu katakan tentangnya?', options: [
          { text: 'Inti itu pasti segera meluruh', why: 'Inti tidak punya ingatan tentang umurnya.' },
          { text: 'Peluangnya bertahan 6 jam berikutnya adalah 50%', why: 'Benar, persis sama seperti pada hari pertama.', right: true },
          { text: 'Inti itu stabil', why: 'Semua inti di sini sama.' },
        ] },
        { q: 'Bahan pangan mengandung 800 Bq iodin-131 per kilogram; yang diizinkan 100 Bq. Berapa lama harus disimpan? Waktu paruhnya 8 hari.', options: [
          { text: 'Sekitar 24 hari', why: 'Benar. 800, 400, 200, 100: tiga waktu paruh.', right: true },
          { text: 'Sekitar 64 hari', why: 'Hitung satu waktu paruh untuk setiap kali menjadi separuh, bukan delapan kali.' },
          { text: 'Rebus saja, beberapa menit cukup', why: 'Panas tidak mengubah inti.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils measure a half-life and see that chance and regularity go together.',
        time: '45 minutes',
        before: 'Everybody stands and tosses a coin; heads sits down. Count who is left after each toss, and repeat the game once.',
        during: 'Pupils worry when 200 nuclei are left at 5.8 hours in one sample and at 6.4 in the next. Let them take an average instead of looking for the right sample.',
        after: 'Ask which isotope they would choose for a scan in hospital, for a machine that should run for years and for dating old wood, and why.',
        answers: [
          'Technetium-99m, 400 nuclei, 200 left: about 5.95, 6.40 and 5.80 hours in samples 1 to 3. The accepted value is 6.01 hours.',
          '100 left after 11 to 13 hours, 50 left after 16 to 19 hours: about 6 hours each time.',
          'The marked nucleus decays after 3.4, 1.6, 0.3, 1.2, 11.4, 12.0, 0.6, 38.1, 4.1 and 2.9 hours. No rule can be found.',
          'With 1000 nuclei: 5.55 to 6.50 hours, average 6.05.',
          'X: between 3.5 and 4.1 days, average 3.8. It is radon-222.',
          'Try this 1: 80, 73 and 82 in samples 1 to 3; the average of very many is 75. Try this 2: about 43, 31 and 28 years. Try this 3: about 11,100 to 11,700 years; two half-lives are 11,460.',
        ],
        listen: '“After two half-lives everything is gone.” Send the pupil back to the graph: what is left at 12 hours?',
        oneDevice: 'Give each group its own sample number. The groups call out when the teacher should stop at half, and the class averages the ten times.',
      },
      id: {
        goal: 'Siswa mengukur waktu paruh dan melihat bahwa kebetulan dan keteraturan berjalan bersama.',
        time: '45 menit',
        before: 'Semua berdiri dan melempar koin; yang mendapat gambar duduk. Hitung yang tersisa setelah tiap lemparan, lalu ulangi permainannya sekali.',
        during: 'Siswa bingung ketika 200 inti tersisa pada 5,8 jam di satu sampel dan 6,4 jam di sampel lain. Minta mereka merata-ratakan, bukan mencari sampel yang benar.',
        after: 'Tanyakan isotop mana yang mereka pilih untuk pemindaian di rumah sakit, untuk mesin yang harus bekerja bertahun-tahun, dan untuk menentukan umur kayu kuno, serta alasannya.',
        answers: [
          'Teknesium-99m, 400 inti, tersisa 200: sekitar 5,95; 6,40; dan 5,80 jam pada sampel 1 sampai 3. Nilai yang diterima 6,01 jam.',
          'Tersisa 100 setelah 11 sampai 13 jam, tersisa 50 setelah 16 sampai 19 jam: setiap kali sekitar 6 jam.',
          'Inti yang ditandai meluruh setelah 3,4; 1,6; 0,3; 1,2; 11,4; 12,0; 0,6; 38,1; 4,1; dan 2,9 jam. Tidak ada aturannya.',
          'Dengan 1000 inti: 5,55 sampai 6,50 jam, rata-rata 6,05.',
          'X: antara 3,5 dan 4,1 hari, rata-rata 3,8. Itu radon-222.',
          'Coba ini 1: 80, 73, dan 82 pada sampel 1 sampai 3; rata-rata dari sangat banyak sampel 75. Coba ini 2: sekitar 43, 31, dan 28 tahun. Coba ini 3: sekitar 11.100 sampai 11.700 tahun; dua waktu paruh adalah 11.460.',
        ],
        listen: '“Setelah dua waktu paruh semuanya habis.” Ajak siswa kembali ke grafik: berapa yang tersisa pada 12 jam?',
        oneDevice: 'Beri setiap kelompok nomor sampelnya sendiri. Kelompok menyebutkan kapan guru harus berhenti di separuh, lalu kelas merata-ratakan sepuluh waktu itu.',
      },
    },
  },
};
