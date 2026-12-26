export default {
  objectives: {
    en: [
      'Distinguish isotopes of the same element by their proton and neutron counts.',
      'Calculate the weighted average atomic mass from isotopic masses and percentage abundances.',
      'Explain why periodic-table atomic masses are usually decimals rather than whole numbers.',
    ],
    id: [
      'Membedakan isotop dari unsur yang sama berdasarkan jumlah proton dan neutronnya.',
      'Menghitung massa atom rata-rata tertimbang dari massa isotop dan persentase kelimpahannya.',
      'Menjelaskan mengapa massa atom di tabel periodik umumnya berupa bilangan desimal, bukan bilangan bulat.',
    ],
  },
  tryThis: {
    en: [
      'Select Chlorine and click Natural abundance. How many protons and neutrons do Cl-35 and Cl-37 each have?',
      'Click 50 / 50 mix for Chlorine. How does the balance point compare with the natural value of 35.45 u?',
      'Switch to Carbon and set C-13 abundance to 1.0%. Why is Carbon’s atomic mass so close to 12.01 u?',
    ],
    id: [
      'Pilih Klorin lalu tekan Kelimpahan alami. Berapa jumlah proton dan neutron pada Cl-35 dan Cl-37?',
      'Tekan Campuran 50 / 50 untuk Klorin. Bagaimana titik keseimbangannya dibandingkan nilai alami 35,45 u?',
      'Pindah ke Karbon dan atur kelimpahan C-13 ke 1,0%. Mengapa massa atom Karbon sangat dekat dengan 12,01 u?',
    ],
  },
  learn: {
    background: {
      en: [
        'All atoms of the same element have the exact same number of protons (the atomic number Z), which sets their chemical behaviour. However, atoms of the same element can carry different numbers of neutrons in the nucleus. These variants are called isotopes, and they have different mass numbers (A = protons + neutrons).',
        'A natural sample of an element contains a mixture of its stable isotopes in specific proportions called natural abundances. The atomic mass printed on the periodic table is not the mass of a single atom — it is the weighted average of all naturally occurring isotopes: Ar = f₁·m₁ + f₂·m₂ + …, where each fraction f is the percentage divided by 100.',
        'Because chlorine on Earth is roughly 75.8% Cl-35 and 24.2% Cl-37, its weighted average (35.45 u) sits about three-quarters of the way toward Cl-35. Even though no individual chlorine atom weighs 35.45 u, every large sample of chlorine atoms averages to that value.',
      ],
      id: [
        'Semua atom dari unsur yang sama memiliki jumlah proton yang persis sama (nomor atom Z), yang menentukan sifat kimianya. Namun, atom-atom unsur yang sama dapat memiliki jumlah neutron yang berbeda di intinya. Variasi inilah yang disebut isotop, dan tiap isotop memiliki nomor massa berbeda (A = proton + neutron).',
        'Sampel alami suatu unsur mengandung campuran isotop stabil dalam perbandingan tertentu yang disebut kelimpahan alami. Massa atom relatif (Ar) yang tertulis di tabel periodik bukanlah massa satu atom tunggal — melainkan rata-rata tertimbang dari seluruh isotop alaminya: Ar = f₁·m₁ + f₂·m₂ + …, dengan tiap fraksi f adalah persentase dibagi 100.',
        'Karena klorin di Bumi terdiri dari sekitar 75,8% Cl-35 dan 24,2% Cl-37, rata-rata tertimbangnya (35,45 u) berada sekitar tiga perempat jalan mendekati Cl-35. Meskipun tidak ada satu pun atom klorin yang bermassa tepat 35,45 u, setiap sampel besar klorin memiliki rata-rata sebesar nilai tersebut.',
      ],
    },
    figure: {
      caption: {
        en: 'Two isotopes of chlorine have the same 17 protons but 18 or 20 neutrons. Because Cl-35 is three times more abundant than Cl-37, the balance point shifts toward 35 u.',
        id: 'Dua isotop klorin memiliki 17 proton yang sama tetapi 18 atau 20 neutron. Karena Cl-35 tiga kali lebih melimpah daripada Cl-37, titik keseimbangan bergeser mendekati 35 u.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `<svg viewBox="0 0 400 185" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="13" fill="#e4efff" role="img" aria-label="${L('Weighted average balance of Cl-35 and Cl-37', 'Keseimbangan rata-rata tertimbang Cl-35 dan Cl-37')}"><rect width="400" height="185" rx="12" fill="#0f2238"/><circle cx="88" cy="64" r="28" fill="#6ddaff" opacity="0.9"/><circle cx="312" cy="76" r="16" fill="#ffd479" opacity="0.9"/><line x1="72" y1="98" x2="328" y2="98" stroke="#cbd5e1" stroke-width="4"/><polygon points="150,100 137,122 163,122" fill="#ff93a5"/><text x="88" y="69" text-anchor="middle" fill="#081322" font-weight="700">Cl-35</text><text x="312" y="81" text-anchor="middle" fill="#081322" font-weight="700" font-size="11">Cl-37</text><text x="88" y="25" text-anchor="middle" fill="#6ddaff">75${L('.', ',')}8% · 17p, 18n</text><text x="312" y="48" text-anchor="middle" fill="#ffd479">24${L('.', ',')}2% · 17p, 20n</text><text x="150" y="144" text-anchor="middle" fill="#ff93a5" font-weight="700">${L('Average = 35.45 u', 'Rata-rata = 35,45 u')}</text><text x="200" y="169" text-anchor="middle" fill="#9db7d5" font-size="12">0${L('.', ',')}758 × 34${L('.', ',')}97 + 0${L('.', ',')}242 × 36${L('.', ',')}97 = 35${L('.', ',')}45 u</text></svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Isotopes of an element share the same proton number (Z) and chemical properties, but differ in neutron count and mass number (A).',
        'Weighted atomic mass multiplies each isotope’s mass by its fractional abundance before adding.',
        'The weighted average always lies between the lightest and heaviest isotope masses, pulled toward whichever isotope is more abundant.',
        'Mass spectrometers separate ions by mass-to-charge ratio to measure both isotopic masses and abundances.',
      ],
      id: [
        'Isotop suatu unsur memiliki nomor proton (Z) dan sifat kimia yang sama, tetapi jumlah neutron dan nomor massanya (A) berbeda.',
        'Massa atom tertimbang mengalikan massa tiap isotop dengan fraksi kelimpahannya lalu menjumlahkannya.',
        'Rata-rata tertimbang selalu terletak di antara massa isotop teringan dan terberat, lebih dekat ke isotop yang lebih melimpah.',
        'Spektrometer massa memisahkan ion menurut rasio massa terhadap muatan untuk mengukur massa sekaligus kelimpahan isotop.',
      ],
    },
    vocabulary: {
      en: [
        ['Isotope', 'Atoms of the same element with the same number of protons but different numbers of neutrons.'],
        ['Mass number (A)', 'Total count of protons plus neutrons in a specific atomic nucleus.'],
        ['Natural abundance', 'The percentage of atoms of an element found as a given isotope in nature.'],
        ['Weighted average atomic mass', 'The average mass of an element’s atoms weighted by each isotope’s abundance, expressed in unified atomic mass units (u).'],
      ],
      id: [
        ['Isotop', 'Atom-atom dari unsur yang sama dengan jumlah proton sama tetapi jumlah neutron berbeda.'],
        ['Nomor massa (A)', 'Jumlah total proton ditambah neutron di dalam inti atom tertentu.'],
        ['Kelimpahan alami', 'Persentase atom suatu unsur yang ditemukan sebagai isotop tertentu di alam.'],
        ['Massa atom relatif (Ar)', 'Massa rata-rata atom suatu unsur yang ditimbang menurut kelimpahan tiap isotopnya, dinyatakan dalam satuan massa atom (u atau sma).'],
      ],
    },
    misconceptions: {
      en: [
        ['A chlorine atom has 17 protons and 18.45 neutrons.', 'Protons and neutrons only come in whole numbers. The decimal 35.45 u is an average across billions of Cl-35 (18 neutrons) and Cl-37 (20 neutrons) atoms.'],
        ['Atomic mass is the simple midpoint between the two isotopes.', 'A simple average assumes a 50/50 mix. Because one isotope is usually far more common, the real weighted average shifts closer to the abundant isotope.'],
      ],
      id: [
        ['Satu atom klorin memiliki 17 proton dan 18,45 neutron.', 'Proton dan neutron selalu berupa bilangan bulat. Angka desimal 35,45 u adalah rata-rata dari miliaran atom Cl-35 (18 neutron) dan Cl-37 (20 neutron).'],
        ['Massa atom adalah nilai tengah biasa di antara dua isotop.', 'Rata-rata biasa menganggap campurannya 50/50. Karena satu isotop umumnya jauh lebih melimpah, rata-rata tertimbang bergeser mendekati isotop yang dominan.'],
      ],
    },
    realWorld: {
      en: [
        'Archaeologists measure the ratio of carbon isotopes in ancient wood and charcoal to date historical artifacts.',
        'Climate scientists read oxygen-18 to oxygen-16 ratios trapped in Antarctic ice cores and tropical cave stalagmites to reconstruct past temperatures.',
        'Forensic chemists compare isotope fingerprints in water, crops, and minerals to trace where a sample originated.',
      ],
      id: [
        'Arkeolog mengukur perbandingan isotop karbon pada kayu dan arang kuno untuk menentukan umur artefak sejarah.',
        'Ilmuwan iklim membaca perbandingan oksigen-18 terhadap oksigen-16 di inti es Antarktika dan stalagmit gua tropis untuk merekonstruksi suhu masa lalu.',
        'Kimiawan forensik membandingkan sidik jari isotop pada air, hasil panen, dan mineral untuk melacak asal suatu sampel.',
      ],
    },
    questions: {
      en: [
        { q: 'Boron is about 20% B-10 (10.01 u) and 80% B-11 (11.01 u). Estimate its weighted atomic mass.', a: '0.20 × 10.01 + 0.80 × 11.01 = 2.002 + 8.808 = 10.81 u, matching the periodic table.' },
        { q: 'Why do Bromine-79 and Bromine-81 produce a periodic-table mass (79.90 u) almost halfway between 79 and 81?', a: 'Because natural bromine is nearly an equal 50.7% / 49.3% mixture of Br-79 and Br-81.' },
      ],
      id: [
        { q: 'Boron terdiri dari sekitar 20% B-10 (10,01 u) dan 80% B-11 (11,01 u). Perkirakan massa atom tertimbangnya.', a: '0,20 × 10,01 + 0,80 × 11,01 = 2,002 + 8,808 = 10,81 u, sesuai dengan tabel periodik.' },
        { q: 'Mengapa Bromin-79 dan Bromin-81 menghasilkan massa tabel periodik (79,90 u) yang hampir tepat di tengah antara 79 dan 81?', a: 'Karena bromin alami hampir merupakan campuran seimbang 50,7% / 49,3% antara Br-79 dan Br-81.' },
      ],
    },
    quiz: {
      en: [
        {
          q: 'Set Copper (Cu) to Natural abundance in the sim. Which isotope makes up the larger share of natural copper?',
          options: [
            { text: 'Cu-63 (about 69%), pulling the average down to 63.55 u', right: true, why: 'Natural copper is 69.15% Cu-63 and 30.85% Cu-65, so the weighted average 63.55 u is closer to 63 than to 65.' },
            { text: 'Cu-65 (about 69%), pulling the average up to 64.4 u', why: 'Check the sim: 63.55 u is closer to 63 than to 65, so the lighter isotope must be more abundant.' },
            { text: 'Both isotopes are exactly 50% each', why: 'A 50/50 mix of Cu-63 and Cu-65 would average to 63.93 u, not 63.55 u.' },
          ],
        },
        {
          q: 'How do Cl-35 and Cl-37 differ inside the nucleus?',
          options: [
            { text: 'Cl-37 has two more protons than Cl-35', why: 'Changing the proton number turns chlorine into a different element (potassium, Z = 19).' },
            { text: 'Cl-37 has two more neutrons than Cl-35, while both have 17 protons', right: true, why: 'Both have Z = 17 protons; Cl-35 has 18 neutrons and Cl-37 has 20 neutrons.' },
            { text: 'Cl-37 has two more electrons in its nucleus', why: 'Electrons orbit outside the nucleus and contribute almost no mass.' },
          ],
        },
        {
          q: 'A newly measured element X has two isotopes: 90% X-20 (20.0 u) and 10% X-22 (22.0 u). What is its weighted atomic mass?',
          options: [
            { text: '21.0 u', why: '21.0 u would only occur for a 50/50 mix, ignoring the 90% abundance of X-20.' },
            { text: '20.2 u', right: true, why: '0.90 × 20.0 + 0.10 × 22.0 = 18.0 + 2.2 = 20.2 u.' },
            { text: '21.8 u', why: 'That swaps the abundances (90% X-22 instead of 90% X-20).' },
          ],
        },
      ],
      id: [
        {
          q: 'Atur Tembaga (Cu) ke Kelimpahan alami pada simulasi. Isotop mana yang porsinya lebih besar di alam?',
          options: [
            { text: 'Cu-63 (sekitar 69%), sehingga rata-ratanya tertarik ke 63,55 u', right: true, why: 'Tembaga alami terdiri dari 69,15% Cu-63 dan 30,85% Cu-65, sehingga rata-rata tertimbang 63,55 u lebih dekat ke 63 daripada ke 65.' },
            { text: 'Cu-65 (sekitar 69%), sehingga rata-ratanya naik ke 64,4 u', why: 'Periksa simulasi: 63,55 u lebih dekat ke 63 daripada ke 65, jadi isotop yang lebih ringan lebih melimpah.' },
            { text: 'Kedua isotop tepat 50% masing-masing', why: 'Campuran 50/50 Cu-63 dan Cu-65 akan memberi rata-rata 63,93 u, bukan 63,55 u.' },
          ],
        },
        {
          q: 'Apa perbedaan inti atom Cl-35 dan Cl-37?',
          options: [
            { text: 'Cl-37 memiliki dua proton lebih banyak daripada Cl-35', why: 'Mengubah jumlah proton mengubah klorin menjadi unsur lain (kalium, Z = 19).' },
            { text: 'Cl-37 memiliki dua neutron lebih banyak daripada Cl-35, sementara keduanya sama-sama punya 17 proton', right: true, why: 'Keduanya punya Z = 17 proton; Cl-35 punya 18 neutron dan Cl-37 punya 20 neutron.' },
            { text: 'Cl-37 memiliki dua elektron lebih banyak di intinya', why: 'Elektron bergerak di luar inti dan massanya sangat kecil.' },
          ],
        },
        {
          q: 'Suatu unsur X memiliki dua isotop: 90% X-20 (20,0 u) dan 10% X-22 (22,0 u). Berapa massa atom rata-rata tertimbangnya?',
          options: [
            { text: '21,0 u', why: '21,0 u hanya terjadi pada campuran 50/50, tanpa memperhitungkan kelimpahan 90% milik X-20.' },
            { text: '20,2 u', right: true, why: '0,90 × 20,0 + 0,10 × 22,0 = 18,0 + 2,2 = 20,2 u.' },
            { text: '21,8 u', why: 'Hasil itu menukar kelimpahannya (90% X-22 alih-alih 90% X-20).' },
          ],
        },
      ],
    },
    teacher: {
      en: {
        goal: 'Students connect neutron differences among isotopes to weighted-average atomic mass using a visual balance fulcrum and mass spectrum.',
        time: '35 minutes: 5 min intro, 20 min lab table, 10 min discussion.',
        before: ['Write Cl-35 and Cl-37 on the board and ask what stays the same (17 protons) and what changes (neutrons).', 'Have students commit to their prediction before dragging the abundance slider.'],
        during: ['Ensure students record 0%, 24%, 50%, 75%, and 100% for Cl-37 and notice the linear slope of the graph.', 'Ask pairs to predict Boron’s or Bromine’s balance point before clicking Natural abundance.'],
        after: ['Compare the 50/50 midpoint (35.97 u) with nature’s 35.45 u and tie the formula back to weighted grades in class.'],
        answers: ['Prediction: closer to 35 u (~35.47 u at 25% Cl-37).', 'Task 1: Cl-35 has 17p, 18n; Cl-37 has 17p, 20n.', 'Task 2: 50/50 gives 35.967 u, higher than nature’s 35.453 u.', 'Task 3: 99% C-12 pulls the average right next to 12.000 u (12.010 u at 1.0% C-13).'],
        listen: '“Atoms can have fractional neutrons.” Reinforce with the sample dot grid that every atom is strictly whole-number Cl-35 or Cl-37.',
        oneDevice: 'Project the balance beam and call out abundances while students compute f₁m₁ + f₂m₂ on paper before checking the fulcrum.',
      },
      id: {
        goal: 'Siswa menghubungkan perbedaan jumlah neutron antar-isotop dengan massa atom rata-rata tertimbang melalui neraca keseimbangan dan spektrum massa.',
        time: '35 menit: 5 menit pengantar, 20 menit tabel lab, 10 menit diskusi.',
        before: ['Tuliskan Cl-35 dan Cl-37 di papan tulis dan tanyakan apa yang sama (17 proton) serta apa yang berbeda (neutron).', 'Minta siswa menulis prediksinya sebelum menggeser slider kelimpahan.'],
        during: ['Pastikan siswa mencatat 0%, 24%, 50%, 75%, dan 100% untuk Cl-37 serta melihat grafik linearnya.', 'Ajak siswa memperkirakan titik keseimbangan Boron atau Bromin sebelum menekan Kelimpahan alami.'],
        after: ['Bandingkan titik tengah 50/50 (35,97 u) dengan nilai alami 35,45 u dan kaitkan dengan perhitungan nilai rata-rata berbobot.'],
        answers: ['Prediksi: lebih dekat ke 35 u (sekitar 35,47 u pada 25% Cl-37).', 'Tugas 1: Cl-35 memiliki 17p, 18n; Cl-37 memiliki 17p, 20n.', 'Tugas 2: 50/50 menghasilkan 35,967 u, lebih tinggi dari nilai alami 35,453 u.', 'Tugas 3: 99% C-12 menarik rata-rata sangat dekat ke 12,000 u (12,010 u pada 1,0% C-13).'],
        listen: '“Atom bisa memiliki neutron pecahan.” Tegaskan lewat kotak sampel bahwa tiap atom hanya berupa Cl-35 atau Cl-37 utuh.',
        oneDevice: 'Proyeksikan neraca keseimbangan dan sebutkan kelimpahan sambil siswa menghitung f₁m₁ + f₂m₂ di buku sebelum memeriksa titik tumpunya.',
      },
    },
  },
};
