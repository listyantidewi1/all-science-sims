export default {
  objectives: {
    en: [
      'Assign oxidation numbers to elements, ions, and compounds to detect oxidation and reduction.',
      'Identify the reducing agent and oxidizing agent from electron transfer direction.',
      'Verify that total electrons lost in oxidation always equal total electrons gained in reduction.',
    ],
    id: [
      'Menentukan bilangan oksidasi pada unsur bebas, ion, dan senyawa untuk mengenali oksidasi dan reduksi.',
      'Mengidentifikasi reduktor dan oksidator dari arah perpindahan elektron.',
      'Memastikan jumlah total elektron yang dilepas pada oksidasi selalu sama dengan yang diterima pada reduksi.',
    ],
  },
  tryThis: {
    en: [
      'Select Zinc + Copper(II) and click Transfer electrons. Which species is oxidized and which is the oxidizing agent?',
      'Select Blast Furnace (Fe₂O₃ + CO). How much does carbon’s oxidation number rise, and why are 3 CO molecules needed for 1 Fe₂O₃?',
      'Select Permanganate + Iron(II) at 2.0 mol scale. How many moles of electrons transfer in total?',
    ],
    id: [
      'Pilih Seng + Ion Tembaga(II) lalu tekan Pindahkan elektron. Spesi mana yang teroksidasi dan mana yang menjadi oksidator?',
      'Pilih Tanur Tinggi (Fe₂O₃ + CO). Berapa kenaikan bilangan oksidasi karbon, dan mengapa diperlukan 3 molekul CO untuk 1 Fe₂O₃?',
      'Pilih Permanganat + Besi(II) pada skala 2,0 mol. Berapa total mol elektron yang berpindah?',
    ],
  },
  learn: {
    background: {
      en: [
        'Reduction–oxidation (redox) reactions power batteries, rust iron, smelt metals from ore, and drive cellular respiration. Every redox reaction pairs two simultaneous changes: oxidation (loss of electrons, causing an atom’s oxidation number to increase) and reduction (gain of electrons, causing an oxidation number to decrease).',
        'Oxidation numbers are a bookkeeping tool that tracks electron shifts even in covalent compounds like CO₂ or MnO₄⁻. Free elements have oxidation number 0; monatomic ions equal their charge; oxygen is usually −2; hydrogen with nonmetals is +1; and all oxidation numbers in a species add up to its overall charge.',
        'Because free electrons do not pile up in a flask, every electron lost by the reducing agent must be accepted by the oxidizing agent. Multiplying the two half-reactions so electrons lost equal electrons gained automatically fixes the stoichiometric ratio in the balanced redox equation.',
      ],
      id: [
        'Reaksi reduksi–oksidasi (redoks) menggerakkan baterai, membuat besi berkarat, mengekstraksi logam dari bijih, dan menjalankan respirasi seluler. Setiap reaksi redoks memasangkan dua perubahan serentak: oksidasi (pelepasan elektron sehingga bilangan oksidasi naik) dan reduksi (penerimaan elektron sehingga bilangan oksidasi turun).',
        'Bilangan oksidasi adalah sistem pencatatan pergeseran elektron, termasuk pada senyawa kovalen seperti CO₂ atau MnO₄⁻. Unsur bebas bernilai 0; ion monoatomik sama dengan muatannya; oksigen umumnya −2; hidrogen bersama nonlogam bernilai +1; dan jumlah seluruh bilangan oksidasi dalam suatu spesi sama dengan muatan totalnya.',
        'Karena elektron bebas tidak menumpuk di dalam wadah, setiap elektron yang dilepas reduktor harus diterima oleh oksidator. Menyamakan jumlah elektron pada kedua setengah reaksi otomatis menentukan perbandingan koefisien persamaan redoks yang setara.',
      ],
    },
    figure: {
      caption: {
        en: 'Oxidation moves right (higher oxidation number, losing electrons); reduction moves left (lower oxidation number, gaining electrons).',
        id: 'Oksidasi bergerak ke kanan (bilangan oksidasi naik, melepas elektron); reduksi bergerak ke kiri (bilangan oksidasi turun, menerima elektron).',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `<svg viewBox="0 0 400 170" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="13" fill="#e4efff" role="img" aria-label="${L('Oxidation number ladder showing oxidation up and reduction down', 'Tangga bilangan oksidasi menunjukkan oksidasi naik dan reduksi turun')}"><rect width="400" height="170" rx="12" fill="#0f2238"/><line x1="36" y1="98" x2="364" y2="98" stroke="#64748b" stroke-width="2.5"/><text x="64" y="120" text-anchor="middle" fill="#9db7d5">−2</text><text x="132" y="120" text-anchor="middle" fill="#9db7d5">0</text><text x="200" y="120" text-anchor="middle" fill="#9db7d5">+2</text><text x="268" y="120" text-anchor="middle" fill="#9db7d5">+4</text><text x="336" y="120" text-anchor="middle" fill="#9db7d5">+6</text><path d="M132 76 Q166 44 200 76" fill="none" stroke="#ff93a5" stroke-width="3"/><polygon points="200,76 190,67 195,80" fill="#ff93a5"/><text x="166" y="38" text-anchor="middle" fill="#ff93a5" font-weight="700">${L('Oxidation: Zn 0 → +2 (−2e⁻)', 'Oksidasi: Zn 0 → +2 (−2e⁻)')}</text><path d="M200 132 Q166 156 132 132" fill="none" stroke="#6ddaff" stroke-width="3"/><polygon points="132,132 142,140 138,127" fill="#6ddaff"/><text x="200" y="160" text-anchor="middle" fill="#6ddaff" font-weight="700">${L('Reduction: Cu²⁺ +2 → 0 (+2e⁻)', 'Reduksi: Cu²⁺ +2 → 0 (+2e⁻)')}</text></svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Oxidation is loss of electrons (increase in oxidation number); reduction is gain of electrons (decrease in oxidation number).',
        'The reducing agent gets oxidized because it supplies electrons; the oxidizing agent gets reduced because it accepts them.',
        'Total electrons lost must always equal total electrons gained in any balanced redox reaction.',
        'One mole of electrons carries Faraday’s constant of charge: 96,485 C/mol.',
      ],
      id: [
        'Oksidasi adalah pelepasan elektron (kenaikan bilangan oksidasi); reduksi adalah penerimaan elektron (penurunan bilangan oksidasi).',
        'Reduktor mengalami oksidasi karena memberi elektron; oksidator mengalami reduksi karena menerima elektron.',
        'Jumlah elektron yang dilepas selalu sama dengan jumlah elektron yang diterima pada reaksi redoks yang setara.',
        'Satu mol elektron membawa muatan sebesar tetapan Faraday: 96.485 C/mol.',
      ],
    },
    vocabulary: {
      en: [
        ['Oxidation number', 'A signed integer tracking an atom’s apparent electron gain or loss in a chemical species.'],
        ['Reducing agent (reductant)', 'The reactant that donates electrons and is itself oxidized.'],
        ['Oxidizing agent (oxidant)', 'The reactant that accepts electrons and is itself reduced.'],
        ['Half-reaction', 'Either the oxidation part or the reduction part written separately with explicit electrons.'],
      ],
      id: [
        ['Bilangan oksidasi (biloks)', 'Bilangan bertanda yang mencatat pelepasan atau penerimaan elektron semu pada suatu atom dalam spesi kimia.'],
        ['Reduktor (pereduksi)', 'Pereaksi yang mendonorkan elektron dan mengalami oksidasi.'],
        ['Oksidator (pengoksidasi)', 'Pereaksi yang menerima elektron dan mengalami reduksi.'],
        ['Setengah reaksi', 'Bagian reaksi oksidasi atau reduksi yang ditulis terpisah dengan elektron secara eksplisit.'],
      ],
    },
    misconceptions: {
      en: [
        ['Oxidation always requires oxygen gas.', 'Many redox reactions involve no oxygen at all, such as Zn + Cu²⁺ → Zn²⁺ + Cu or H₂ + Cl₂ → 2HCl.'],
        ['The oxidizing agent is the substance that gets oxidized.', 'It is the opposite: the oxidizing agent oxidizes something else by taking its electrons, so the oxidizing agent itself is reduced.'],
      ],
      id: [
        ['Oksidasi selalu memerlukan gas oksigen.', 'Banyak reaksi redoks sama sekali tidak melibatkan oksigen, seperti Zn + Cu²⁺ → Zn²⁺ + Cu atau H₂ + Cl₂ → 2HCl.'],
        ['Oksidator adalah zat yang mengalami oksidasi.', 'Justru kebalikannya: oksidator mengoksidasi zat lain dengan mengambil elektronnya, sehingga oksidator sendiri mengalami reduksi.'],
      ],
    },
    realWorld: {
      en: [
        'Steel mills reduce iron(III) oxide ore (Fe₂O₃) with carbon monoxide in blast furnaces to produce molten iron.',
        'Lithium-ion phone batteries run reversible redox reactions to store and release electrical energy.',
        'Titrating water samples with purple potassium permanganate (MnO₄⁻) measures dissolved iron or organic pollutants.',
      ],
      id: [
        'Pabrik baja mereduksi bijih besi(III) oksida (Fe₂O₃) dengan karbon monoksida di tanur tinggi untuk menghasilkan besi cair.',
        'Baterai litium-ion pada ponsel menjalankan reaksi redoks bolak-balik untuk menyimpan dan melepaskan energi listrik.',
        'Titrasi sampel air dengan kalium permanganat ungu (MnO₄⁻) digunakan untuk mengukur kadar besi terlarut atau polutan organik.',
      ],
    },
    questions: {
      en: [
        { q: 'What is the oxidation number of manganese in MnO₄⁻?', a: 'Since 4 × (−2) = −8 and the ion charge is −1, Mn must be +7.' },
        { q: 'In Cu + 2Ag⁺ → Cu²⁺ + 2Ag, why are two Ag⁺ ions needed for each Cu atom?', a: 'Each Cu loses 2e⁻ (0 → +2) while each Ag⁺ gains only 1e⁻ (+1 → 0), so two Ag⁺ ions accept the 2e⁻.' },
      ],
      id: [
        { q: 'Berapa bilangan oksidasi mangan (Mn) dalam ion MnO₄⁻?', a: 'Karena 4 × (−2) = −8 dan muatan ionnya −1, maka Mn harus bernilai +7.' },
        { q: 'Pada Cu + 2Ag⁺ → Cu²⁺ + 2Ag, mengapa dibutuhkan dua ion Ag⁺ untuk setiap satu atom Cu?', a: 'Tiap atom Cu melepas 2e⁻ (0 → +2) sedangkan tiap ion Ag⁺ hanya menerima 1e⁻ (+1 → 0), sehingga diperlukan dua ion Ag⁺ untuk menerima 2e⁻.' },
      ],
    },
    quiz: {
      en: [
        {
          q: 'Inspect Permanganate + Iron(II) in the sim. How much does Mn’s oxidation number change?',
          options: [
            { text: 'From +7 down to +2 (a gain of 5 electrons per Mn)', right: true, why: 'Mn drops by 5 units (+7 → +2), so each MnO₄⁻ accepts 5 electrons supplied by five Fe²⁺ → Fe³⁺ ions.' },
            { text: 'From +4 down to +2 (a gain of 2 electrons)', why: 'In MnO₄⁻, four O atoms contribute −8 and the ion charge is −1, placing Mn at +7, not +4.' },
            { text: 'From +2 up to +7 (a loss of 5 electrons)', why: 'Mn is reduced on the left-to-right reaction, so its oxidation number falls from +7 to +2.' },
          ],
        },
        {
          q: 'In Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s), which species is the oxidizing agent?',
          options: [
            { text: 'Zn(s)', why: 'Zn loses electrons (is oxidized), making Zn the reducing agent.' },
            { text: 'Cu²⁺(aq)', right: true, why: 'Cu²⁺ accepts 2 electrons from Zn and is reduced to Cu(s), so Cu²⁺ is the oxidizing agent.' },
            { text: 'Zn²⁺(aq)', why: 'Zn²⁺ is a product on the right side, not the reactant driving oxidation.' },
          ],
        },
        {
          q: 'If 2.0 mol of Fe₂O₃ reacts completely with 6.0 mol of CO, how many moles of electrons are transferred?',
          options: [
            { text: '6.0 mol e⁻', why: '6.0 mol e⁻ is transferred per 1.0 mol of Fe₂O₃. At 2.0 mol scale, double that amount transfers.' },
            { text: '12.0 mol e⁻', right: true, why: 'Each Fe₂O₃ has two Fe³⁺ ions dropping +3 → 0 (6e⁻ per mol Fe₂O₃), so 2.0 mol transfers 12.0 mol e⁻.' },
            { text: '3.0 mol e⁻', why: 'Each Fe atom alone gains 3e⁻, and Fe₂O₃ contains two Fe atoms per formula unit.' },
          ],
        },
      ],
      id: [
        {
          q: 'Amati reaksi Permanganat + Besi(II) pada simulasi. Bagaimana perubahan bilangan oksidasi Mn?',
          options: [
            { text: 'Dari +7 turun ke +2 (menerima 5 elektron per Mn)', right: true, why: 'Mn turun 5 satuan (+7 → +2), sehingga tiap MnO₄⁻ menerima 5 elektron yang diberikan lima ion Fe²⁺ → Fe³⁺.' },
            { text: 'Dari +4 turun ke +2 (menerima 2 elektron)', why: 'Pada MnO₄⁻, empat atom O menyumbang −8 dan muatan ionnya −1, sehingga Mn bernilai +7, bukan +4.' },
            { text: 'Dari +2 naik ke +7 (melepas 5 elektron)', why: 'Mn mengalami reduksi dari kiri ke kanan, jadi bilangan oksidasinya turun dari +7 ke +2.' },
          ],
        },
        {
          q: 'Pada Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s), spesi manakah oksidatornya?',
          options: [
            { text: 'Zn(s)', why: 'Zn melepas elektron (mengalami oksidasi), sehingga Zn adalah reduktor.' },
            { text: 'Cu²⁺(aq)', right: true, why: 'Cu²⁺ menerima 2 elektron dari Zn dan tereduksi menjadi Cu(s), jadi Cu²⁺ adalah oksidator.' },
            { text: 'Zn²⁺(aq)', why: 'Zn²⁺ adalah produk di sisi kanan, bukan pereaksi yang mengoksidasi seng.' },
          ],
        },
        {
          q: 'Jika 2,0 mol Fe₂O₃ bereaksi sempurna dengan 6,0 mol CO, berapa mol elektron yang berpindah?',
          options: [
            { text: '6,0 mol e⁻', why: '6,0 mol e⁻ berpindah untuk 1,0 mol Fe₂O₃. Pada skala 2,0 mol, jumlahnya dua kali lipat.' },
            { text: '12,0 mol e⁻', right: true, why: 'Tiap Fe₂O₃ memiliki dua ion Fe³⁺ yang turun +3 → 0 (6e⁻ per mol Fe₂O₃), jadi 2,0 mol memindahkan 12,0 mol e⁻.' },
            { text: '3,0 mol e⁻', why: 'Tiap satu atom Fe saja menerima 3e⁻, dan Fe₂O₃ mengandung dua atom Fe per satuan rumus.' },
          ],
        },
      ],
    },
    teacher: {
      en: {
        goal: 'Students connect oxidation-number changes to electron transfer direction and stoichiometric balance across six redox reactions.',
        time: '40 minutes: 5 min rules review, 25 min exploration & lab table, 10 min quiz debrief.',
        before: ['Review oxidation-number rules for free elements, monatomic ions, O (−2), and H (+1).', 'Have students write a prediction for why five Fe²⁺ ions pair with one MnO₄⁻.'],
        during: ['Toggle oxidation numbers off briefly for one reaction and ask pairs to predict from/to values before turning them back on.', 'Highlight the oxidation ladder so students literally see oxidation moving right and reduction moving left.'],
        after: ['Collect the lab table and point out that every single balanced row obeys e⁻ lost = e⁻ gained.'],
        answers: ['Prediction: Mn drops +7 → +2 (gains 5e⁻) while each Fe²⁺ rises +2 → +3 (loses 1e⁻), so 5 Fe²⁺ ions balance 1 MnO₄⁻.', 'Task 1: Zn is oxidized; Cu²⁺ is the oxidizing agent.', 'Task 2: C rises +2 → +4 (+2e⁻ each), so 3 CO supply 6e⁻ for two Fe³⁺ (+3 → 0).', 'Task 3: 10.0 mol e⁻ at 2.0 mol scale.'],
        listen: '“The oxidizing agent is oxidized.” Keep pointing to the donor/acceptor boxes to distinguish what happens to a species from what it causes.',
        oneDevice: 'Project the reaction with oxidation numbers hidden, let groups determine ΔON on mini-whiteboards, then reveal and animate electron flow.',
      },
      id: {
        goal: 'Siswa menghubungkan perubahan bilangan oksidasi dengan arah perpindahan elektron dan penyetaraan koefisien pada enam reaksi redoks.',
        time: '40 menit: 5 menit aturan biloks, 25 menit eksplorasi & tabel lab, 10 menit pembahasan kuis.',
        before: ['Ulas aturan biloks unsur bebas, ion monoatomik, O (−2), dan H (+1).', 'Minta siswa menulis prediksi mengapa lima ion Fe²⁺ berpasangan dengan satu MnO₄⁻.'],
        during: ['Matikan sebentar tampilan biloks pada satu reaksi dan minta siswa menghitung nilai awal/akhir sebelum membukanya kembali.', 'Tekankan tangga biloks agar siswa melihat oksidasi bergerak ke kanan dan reduksi ke kiri.'],
        after: ['Kumpulkan tabel lab dan tunjukkan bahwa tiap baris setara selalu memenuhi e⁻ dilepas = e⁻ diterima.'],
        answers: ['Prediksi: Mn turun +7 → +2 (menerima 5e⁻) sedangkan tiap Fe²⁺ naik +2 → +3 (melepas 1e⁻), jadi 5 Fe²⁺ menyetarakan 1 MnO₄⁻.', 'Tugas 1: Zn teroksidasi; Cu²⁺ adalah oksidator.', 'Tugas 2: C naik +2 → +4 (+2e⁻ tiap atom), jadi 3 CO menyuplai 6e⁻ untuk dua Fe³⁺ (+3 → 0).', 'Tugas 3: 10,0 mol e⁻ pada skala 2,0 mol.'],
        listen: '“Oksidator adalah zat yang teroksidasi.” Gunakan kotak donor/penerima untuk membedakan apa yang dialami zat dan apa yang dilakukannya.',
        oneDevice: 'Proyeksikan reaksi dengan biloks tersembunyi, minta kelompok menghitung ΔBiloks di papan kecil, lalu buka dan jalankan animasi aliran elektron.',
      },
    },
  },
};
