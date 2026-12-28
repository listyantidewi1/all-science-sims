export default {
  objectives: {
    en: [
      'Match each test (Lugol, Benedict + heat, Biuret, grease-spot paper) to its target nutrient and positive colour change.',
      'Explain why a distilled-water negative control and hot-water heating for Benedict’s test are essential experimental steps.',
      'Deduce the nutrient composition of mixed foods and mystery snacks from a table of four tests.',
    ],
    id: [
      'Mencocokkan tiap uji makanan (Lugol, Benedict + pemanasan, Biuret, kertas buram) dengan zat gizi sasaran dan warna positifnya.',
      'Menjelaskan mengapa kontrol negatif air murni dan pemanasan penangas air pada uji Benedict sangat penting.',
      'Menyimpulkan kandungan zat gizi makanan campuran dan sampel misteri dari tabel hasil empat uji.',
    ],
  },
  tryThis: {
    en: [
      'Select Orange juice, click Start four tests, and notice Benedict stays sky blue until you turn on Heat water bath!',
      'Test Whole milk and Soy tofu. Which foods contain MORE than one major nutrient group?',
      'Compare the four results for Mystery Snacks A and B. Which nutrients can you identify?',
    ],
    id: [
      'Pilih Jus jeruk, tekan Mulai empat uji, dan amati tabung Benedict tetap biru sebelum kamu menyalakan Pemanas air!',
      'Uji Susu murni dan Tahu kedelai. Makanan mana yang mengandung LEBIH dari satu kelompok zat gizi utama?',
      'Bandingkan empat hasil uji Makanan Misteri A dan B. Zat gizi apa saja yang bisa kamu kenali?',
    ],
  },
  learn: {
    background: {
      en: [
        'Our bodies need four major macronutrient types from food: starches and simple sugars (carbohydrates for quick and steady energy), proteins (amino acids for building muscles and enzymes), and fats/lipids (dense energy storage and cell membranes). In school biology labs, simple chemical colour reactions reveal which nutrients hide inside everyday foods.',
        'Lugol’s iodine solution is normally amber-brown; when iodine molecules slip inside the coiled helix of starch (amilum), the mixture immediately turns deep blue-black. Biuret reagent (alkaline copper sulfate) is pale blue, but copper ions bind to peptide bonds in proteins to turn rich violet/purple.',
        'Benedict’s solution tests for reducing sugars such as glucose, fructose, and milk lactose. Unlike Lugol and Biuret, Benedict’s reaction needs activation energy from a hot water bath: when heated, reducing sugars reduce blue Cu²⁺ ions into a brick-red Cu₂O precipitate. Finally, fats and oils leave a permanent translucent grease spot on brown paper when held up to light.',
      ],
      id: [
        'Tubuh kita membutuhkan empat kelompok makronutrien utama dari makanan: amilum (pati) dan gula sederhana sebagai sumber energi, protein untuk membangun otot dan enzim, serta lemak sebagai cadangan energi dan penyusun membran sel. Di laboratorium biologi, perubahan warna pereaksi sederhana mengungkap zat gizi di dalam makanan sehari-hari.',
        'Larutan Lugol (iodin) berwarna cokelat kekuningan; saat molekul iodin masuk ke lilitan heliks amilum, campuran langsung berubah menjadi biru kehitaman pekat. Pereaksi Biuret (tembaga sulfat basa) berwarna biru muda, tetapi ion tembaganya berikatan dengan ikatan peptida protein sehingga berubah menjadi ungu.',
        'Larutan Benedict menguji gula pereduksi seperti glukosa, fruktosa, dan laktosa susu. Berbeda dari Lugol dan Biuret, uji Benedict memerlukan panas dari penangas air: saat dipanaskan, gula pereduksi mereduksi ion Cu²⁺ biru menjadi endapan Cu₂O berwarna merah bata. Terakhir, lemak dan minyak meninggalkan noda tembus cahaya pada kertas buram.',
      ],
    },
    figure: {
      caption: {
        en: 'Summary of the four classic food-test positive results: Lugol (blue-black = starch), Benedict + heat (brick-red = reducing sugar), Biuret (violet = protein), Paper (translucent = fat).',
        id: 'Ringkasan empat hasil positif uji makanan klasik: Lugol (biru kehitaman = amilum), Benedict + panas (merah bata = gula pereduksi), Biuret (ungu = protein), Kertas buram (tembus cahaya = lemak).',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `<svg viewBox="0 0 400 175" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11" fill="#e4efff" role="img" aria-label="${L('Four food test positive color indicators', 'Empat indikator warna positif uji makanan')}"><rect width="400" height="175" rx="12" fill="#0f2238"/><rect x="14" y="20" width="84" height="136" rx="8" fill="#162c46" stroke="#6ddaff"/><circle cx="56" cy="76" r="22" fill="#1e1b4b" stroke="#cbd5e1" stroke-width="2"/><text x="56" y="38" text-anchor="middle" font-weight="700">Lugol</text><text x="56" y="118" text-anchor="middle" fill="#65e7b1" font-weight="700">${L('Blue-black', 'Biru gelap')}</text><text x="56" y="136" text-anchor="middle" fill="#cbd5e1">${L('Starch', 'Amilum')}</text><rect x="108" y="20" width="84" height="136" rx="8" fill="#162c46" stroke="#ffd479"/><circle cx="150" cy="76" r="22" fill="#ea580c" stroke="#cbd5e1" stroke-width="2"/><text x="150" y="38" text-anchor="middle" font-weight="700">Benedict</text><text x="150" y="118" text-anchor="middle" fill="#ffd479" font-weight="700">${L('Brick-red', 'Merah bata')}</text><text x="150" y="136" font-size="10" text-anchor="middle" fill="#cbd5e1">${L('Reducing sugar', 'Gula pereduksi')}</text><rect x="202" y="20" width="84" height="136" rx="8" fill="#162c46" stroke="#c084fc"/><circle cx="244" cy="76" r="22" fill="#7e22ce" stroke="#cbd5e1" stroke-width="2"/><text x="244" y="38" text-anchor="middle" font-weight="700">Biuret</text><text x="244" y="118" text-anchor="middle" fill="#c084fc" font-weight="700">${L('Violet', 'Ungu')}</text><text x="244" y="136" text-anchor="middle" fill="#cbd5e1">Protein</text><rect x="296" y="20" width="90" height="136" rx="8" fill="#162c46" stroke="#fde047"/><rect x="320" y="54" width="42" height="44" rx="4" fill="#d6cfc2" stroke="#94a3b8"/><circle cx="341" cy="76" r="13" fill="#fef08a"/><text x="341" y="38" text-anchor="middle" font-weight="700">${L('Paper', 'Kertas')}</text><text x="341" y="118" font-size="10" text-anchor="middle" fill="#fde047" font-weight="700">${L('Translucent', 'Tembus cahaya')}</text><text x="341" y="136" text-anchor="middle" fill="#cbd5e1">${L('Fat', 'Lemak')}</text></svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Lugol (iodine) turns blue-black in the presence of starch (amilum).',
        'Benedict’s solution turns brick-red/orange in the presence of reducing sugars ONLY when heated in a hot water bath.',
        'Biuret reagent turns violet/purple when peptide bonds of proteins are present.',
        'Fats leave a permanent translucent grease spot on paper; always run distilled water as a negative control.',
      ],
      id: [
        'Lugol (iodin) berubah menjadi biru kehitaman jika terdapat amilum (pati).',
        'Larutan Benedict berubah menjadi merah bata/jingga jika terdapat gula pereduksi HANYA setelah dipanaskan.',
        'Pereaksi Biuret berubah menjadi ungu jika terdapat ikatan peptida pada protein.',
        'Lemak meninggalkan noda tembus cahaya permanen pada kertas buram; selalu gunakan air murni sebagai kontrol negatif.',
      ],
    },
    vocabulary: {
      en: [
        ['Reagent', 'A test chemical added to a sample to produce a recognizable colour change for a specific nutrient.'],
        ['Negative control', 'A blank sample (distilled water) containing none of the nutrients, confirming what a negative result looks like.'],
        ['Reducing sugar', 'Simple sugars such as glucose, fructose, and lactose that react with heated Benedict’s solution.'],
        ['Precipitate', 'Solid insoluble particles (such as brick-red Cu₂O) formed inside a liquid during a chemical test.'],
      ],
      id: [
        ['Pereaksi (reagen)', 'Bahan kimia uji yang diteteskan ke sampel untuk memicu perubahan warna khas bagi zat gizi tertentu.'],
        ['Kontrol negatif', 'Sampel kosong (air murni) tanpa zat gizi yang memastikan tampilan hasil negatif sebagai pembanding.'],
        ['Gula pereduksi', 'Gula sederhana seperti glukosa, fruktosa, dan laktosa yang bereaksi dengan larutan Benedict panas.'],
        ['Endapan (presipitat)', 'Partikel padat tak larut (seperti Cu₂O merah bata) yang terbentuk di dalam cairan saat reaksi kimia.'],
      ],
    },
    misconceptions: {
      en: [
        ['Benedict’s reagent changes colour immediately at room temperature.', 'Without heating in a hot water bath, Benedict’s stays sky-blue even in pure glucose solution!'],
        ['A single food only ever contains one nutrient.', 'Whole foods like milk (sugar + protein + fat) and tofu (protein + fat) test positive on multiple reagents simultaneously.'],
      ],
      id: [
        ['Larutan Benedict langsung berubah warna pada suhu kamar.', 'Tanpa dipanaskan di penangas air, Benedict tetap berwarna biru meskipun sampelnya kaya glukosa!'],
        ['Satu jenis makanan hanya mengandung satu zat gizi saja.', 'Makanan utuh seperti susu murni (laktosa + protein + lemak) dan tahu (protein + lemak) memberi hasil positif pada beberapa uji sekaligus.'],
      ],
    },
    realWorld: {
      en: [
        'The nutrition label on a snack gives amounts per serving. These four tests only show which nutrients the sample contains in detectable amounts.',
        'Milk and orange juice can both give a positive Benedict result. You need other evidence to identify the sugar.',
        'Cooking staples across Indonesia — like *nasi* (starch), *tahu/tempe* (protein + plant lipids), and *buah* (natural sugars) — combine into balanced meals (*Isi Piringku*).',
      ],
      id: [
        'Label gizi pada kemasan camilan menunjukkan jumlah zat gizi per sajian. Empat uji ini hanya menunjukkan zat gizi yang terdeteksi dalam sampel.',
        'Susu dan jus jeruk bisa sama-sama memberi hasil positif pada uji Benedict. Kamu perlu bukti lain untuk mengenali jenis gulanya.',
        'Bahan pangan pokok Indonesia — seperti nasi (amilum), tahu/tempe (protein + lemak nabati), dan buah (gula alami) — berpadu membentuk gizi seimbang (*Isi Piringku*).',
      ],
    },
    questions: {
      en: [
        { q: 'A mystery food turns blue-black with Lugol, violet with Biuret, stays blue with heated Benedict, and leaves paper opaque. What nutrients does it contain?', a: 'Starch and protein (like Mystery Snack A — e.g. a soy-flour biscuit or cracker).' },
        { q: 'Why do we test distilled water alongside the food samples?', a: 'Distilled water serves as a negative control showing each reagent’s unchanged baseline colour and helping reveal unexpected changes.' },
      ],
      id: [
        { q: 'Suatu sampel misteri menjadi biru kehitaman dengan Lugol, ungu dengan Biuret, tetap biru pada Benedict panas, dan kertas tetap buram. Zat gizi apa yang dikandungnya?', a: 'Amilum dan protein (seperti Makanan Misteri A).' },
        { q: 'Mengapa kita menguji air murni bersamaan dengan sampel makanan?', a: 'Air murni berfungsi sebagai kontrol negatif untuk menunjukkan warna dasar reagen dan membantu kamu mengenali perubahan yang tidak terduga.' },
      ],
    },
    quiz: {
      en: [
        {
          q: 'Which reagent turns deep violet/purple when added to egg white?',
          options: [
            { text: 'Lugol’s iodine', why: 'Lugol tests for starch (blue-black); egg white contains protein, not starch.' },
            { text: 'Biuret reagent', right: true, why: 'Egg white is rich in albumin protein, which reacts with Biuret to form a violet complex.' },
            { text: 'Grease-spot paper', why: 'Paper tests for fats/lipids, not proteins.' },
          ],
        },
        {
          q: 'A student drops Benedict’s solution into orange juice and forgets to heat the tube. What happens?',
          options: [
            { text: 'It immediately turns brick-red', why: 'Benedict’s copper reduction requires heat energy from a hot water bath.' },
            { text: 'It stays sky-blue, causing a false negative until heated', right: true, why: 'Heating is mandatory for Benedict’s test to turn brick-red with reducing sugars.' },
            { text: 'It turns blue-black', why: 'Blue-black is the Lugol starch indicator, not Benedict’s.' },
          ],
        },
        {
          q: 'Which nutrients does Mystery Snack B contain after running all four tests with heat for Benedict?',
          options: [
            { text: 'Starch, reducing sugar, and fat (no protein)', right: true, why: 'Mystery B turns Lugol blue-black, heated Benedict brick-red, and paper translucent, while Biuret stays pale blue.' },
            { text: 'Only protein', why: 'Check Biuret on Mystery B — it stays pale blue (negative for protein).' },
            { text: 'None of the four nutrients', why: 'Only Distilled water (control) tests negative on all four.' },
          ],
        },
      ],
      id: [
        {
          q: 'Pereaksi manakah yang berubah menjadi ungu saat diteteskan ke putih telur?',
          options: [
            { text: 'Larutan Lugol', why: 'Lugol menguji amilum (biru kehitaman); putih telur kaya protein, bukan amilum.' },
            { text: 'Larutan Biuret', right: true, why: 'Putih telur kaya protein albumin yang bereaksi dengan Biuret menghasilkan warna ungu.' },
            { text: 'Kertas buram', why: 'Kertas buram menguji lemak, bukan protein.' },
          ],
        },
        {
          q: 'Seorang siswa meneteskan Benedict ke jus jeruk tetapi lupa memanaskan tabungnya. Apa yang terjadi?',
          options: [
            { text: 'Langsung berubah merah bata', why: 'Reaksi reduksi tembaga pada Benedict memerlukan energi panas dari penangas air.' },
            { text: 'Tetap biru muda sehingga tampak negatif palsu sampai dipanaskan', right: true, why: 'Pemanasan wajib dilakukan agar uji Benedict berubah merah bata pada gula pereduksi.' },
            { text: 'Berubah biru kehitaman', why: 'Biru kehitaman adalah warna positif uji amilum (Lugol), bukan Benedict.' },
          ],
        },
        {
          q: 'Zat gizi apa yang dikandung Makanan Misteri B setelah keempat uji selesai dan hanya tabung Benedict dipanaskan?',
          options: [
            { text: 'Amilum, gula pereduksi, dan lemak (tanpa protein)', right: true, why: 'Misteri B membuat Lugol biru kehitaman, Benedict panas merah bata, dan kertas tembus cahaya, sedangkan Biuret tetap biru muda.' },
            { text: 'Hanya protein', why: 'Periksa Biuret pada Misteri B — warnanya tetap biru muda (negatif protein).' },
            { text: 'Tidak mengandung keempat zat gizi', why: 'Hanya Air murni (kontrol) yang negatif pada keempat uji.' },
          ],
        },
      ],
    },
    teacher: {
      en: {
        goal: 'Students master the four standard school food tests, understand negative controls, and diagnose real mixed foods safely before wet-lab practice.',
        time: '35 minutes: 5 min prediction, 20 min reagent rack & Mystery A/B investigation, 10 min balanced diet wrap-up.',
        before: ['Ask students to predict what colour unheated Benedict + orange juice shows before opening the lab.'],
        during: ['Ensure every group tests Distilled water first so they see baseline colours (amber Lugol, blue Benedict, pale-blue Biuret, opaque paper).', 'Have groups compare Egg white (protein only) vs Whole milk (sugar + protein + fat).'],
        after: ['Have pairs defend their Mystery A (starch + protein) and Mystery B (starch + sugar + fat) conclusions using colour evidence from their table.'],
        answers: ['Prediction: Stays sky-blue until heated.', 'Rice = starch; Egg white = protein; Orange juice = sugar; Peanut oil = fat; Tofu = protein + fat; Milk = sugar + protein + fat.', 'Mystery A = starch + protein; Mystery B = starch + sugar + fat.'],
        listen: '“Benedict detects all sweet foods including pure table sugar.” Note honestly that sucrose is a non-reducing sugar and must be hydrolyzed with acid before reacting with Benedict’s.',
        oneDevice: 'Project Mystery Snack A, compare the four results, and let the class vote on each nutrient before checking.',
      },
      id: {
        goal: 'Siswa menguasai empat uji makanan standar SMP/SMA, memahami kontrol negatif, dan menganalisis kandungan gizi makanan campuran sebelum praktikum basah.',
        time: '35 menit: 5 menit prediksi, 20 menit uji rak tabung & Misteri A/B, 10 menit penutup gizi seimbang.',
        before: ['Minta siswa memprediksi warna campuran Benedict + jus jeruk yang belum dipanaskan sebelum membuka lab.'],
        during: ['Pastikan setiap kelompok menguji Air murni lebih dulu agar mengenali warna dasar (Lugol cokelat, Benedict biru, Biuret biru muda, kertas buram).', 'Bandingkan Putih telur (hanya protein) dengan Susu murni (laktosa + protein + lemak).'],
        after: ['Minta siswa mempresentasikan kesimpulan Misteri A (amilum + protein) dan Misteri B (amilum + gula pereduksi + lemak) berdasarkan bukti warna di tabel.'],
        answers: ['Prediksi: Tetap biru sampai dipanaskan.', 'Nasi = amilum; Putih telur = protein; Jus jeruk = gula pereduksi; Minyak kacang = lemak; Tahu = protein + lemak; Susu = laktosa + protein + lemak.', 'Misteri A = amilum + protein; Misteri B = amilum + gula pereduksi + lemak.'],
        listen: '“Benedict mendeteksi semua gula termasuk gula pasir murni.” Jelaskan bahwa sukrosa (gula pasir) adalah gula non-pereduksi dan perlu dihidrolisis dulu sebelum bereaksi dengan Benedict.',
        oneDevice: 'Proyeksikan Makanan Misteri A, bandingkan keempat hasil uji, lalu minta kelas menebak zat gizinya satu per satu.',
      },
    },
  },
};
