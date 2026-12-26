export default {
  objectives: {
    en: [
      'Write the solubility product expression Ksp for 1:1 and 1:2 ionic salts.',
      'Predict whether a precipitate forms by comparing the ion product Q against Ksp.',
      'Explain qualitatively and quantitatively why adding a common ion lowers molar solubility.',
    ],
    id: [
      'Menuliskan persamaan hasil kali kelarutan Ksp untuk garam ionik 1:1 dan 1:2.',
      'Memprediksi terbentuknya endapan dengan membandingkan hasil kali ion Q terhadap Ksp.',
      'Menjelaskan secara kualitatif dan kuantitatif mengapa penambahan ion senama menurunkan kelarutan molar.',
    ],
  },
  tryThis: {
    en: [
      'Choose PbI₂ with [Pb²⁺] = 10⁻³ M. Slide log₁₀[I⁻] from −4.0 upward until yellow crystals appear. Near what concentration does Q cross Ksp?',
      'Switch to AgCl and raise Added common anion to 0.010 M. By roughly what factor does AgCl’s molar solubility drop?',
      'Compare CaF₂ and PbI₂ at [M²⁺] = 10⁻³ M and [X⁻] = 10⁻³ M. Why does one precipitate while the other stays clear?',
    ],
    id: [
      'Pilih PbI₂ dengan [Pb²⁺] = 10⁻³ M. Geser log₁₀[I⁻] naik dari −4,0 sampai kristal kuning muncul. Di sekitar konsentrasi berapa Q melewati Ksp?',
      'Pindah ke AgCl dan naikkan Ion senama tambahan menjadi 0,010 M. Kira-kira berapa kali lipat kelarutan molar AgCl turun?',
      'Bandingkan CaF₂ dan PbI₂ pada [M²⁺] = 10⁻³ M dan [X⁻] = 10⁻³ M. Mengapa salah satunya mengendap sementara yang lain tetap bening?',
    ],
  },
  learn: {
    background: {
      en: [
        'Even “insoluble” ionic solids dissolve slightly in water until a dynamic equilibrium is reached between solid crystals and dissolved ions. For a salt MₘXₙ(s) ⇌ mMᵃ⁺(aq) + nXᵇ⁻(aq), the equilibrium constant is the solubility product Ksp = [Mᵃ⁺]ᵐ[Xᵇ⁻]ⁿ. Solid MₘXₙ does not appear in Ksp because its concentration is fixed.',
        'To test any newly mixed solution, calculate the reaction quotient (ion product) Q = [Mᵃ⁺]ᵐ[Xᵇ⁻]ⁿ using the current concentrations. If Q < Ksp, the solution is unsaturated and stays clear; if Q = Ksp, it is saturated; if Q > Ksp, ions combine into solid precipitate until Q drops back to Ksp.',
        'Adding another soluble salt that shares one of the ions (such as adding NaCl to AgCl) increases [Cl⁻] in the Ksp expression. By Le Chatelier’s principle, equilibrium shifts back toward solid AgCl(s), dramatically suppressing the molar solubility s.',
      ],
      id: [
        'Bahkan padatan ionik yang disebut “tidak larut” sebenarnya larut sedikit di dalam air hingga tercapai kesetimbangan dinamis antara kristal padat dan ion terlarut. Untuk garam MₘXₙ(s) ⇌ mMᵃ⁺(aq) + nXᵇ⁻(aq), tetapan kesetimbangannya adalah hasil kali kelarutan Ksp = [Mᵃ⁺]ᵐ[Xᵇ⁻]ⁿ. Padatan MₘXₙ tidak muncul dalam Ksp karena konsentrasinya tetap.',
        'Untuk menguji campuran larutan mana pun, hitung hasil kali ion Q = [Mᵃ⁺]ᵐ[Xᵇ⁻]ⁿ dari konsentrasi saat itu. Jika Q < Ksp, larutan belum jenuh dan tetap bening; jika Q = Ksp, larutan tepat jenuh; jika Q > Ksp, ion-ion bergabung membentuk endapan padat hingga Q turun kembali ke Ksp.',
        'Menambahkan garam lain yang mudah larut dan membawa salah satu ion yang sama (misalnya menambah NaCl ke AgCl) memperbesar [Cl⁻] dalam rumus Ksp. Sesuai asas Le Chatelier, kesetimbangan bergeser kembali ke padatan AgCl(s), sehingga kelarutan molar s turun drastis.',
      ],
    },
    figure: {
      caption: {
        en: 'Comparing Q to Ksp on a logarithmic scale immediately separates dissolved solutions (left) from precipitating mixtures (right).',
        id: 'Membandingkan Q terhadap Ksp pada skala logaritmik langsung memisahkan larutan bening (kiri) dari campuran yang mengendap (kanan).',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `<svg viewBox="0 0 400 165" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="13" fill="#e4efff" role="img" aria-label="${L('Q versus Ksp precipitation scale', 'Skala pengendapan Q terhadap Ksp')}"><rect width="400" height="165" rx="12" fill="#0f2238"/><rect x="28" y="64" width="172" height="28" rx="4" fill="#34d399" opacity="0.35"/><rect x="200" y="64" width="172" height="28" rx="4" fill="#f59e0b" opacity="0.42"/><line x1="200" y1="44" x2="200" y2="112" stroke="#6ddaff" stroke-width="3"/><text x="114" y="83" text-anchor="middle" fill="#65e7b1" font-weight="700">Q &lt; Ksp</text><text x="286" y="83" text-anchor="middle" fill="#ffd479" font-weight="700">Q &gt; Ksp</text><text x="114" y="114" text-anchor="middle" fill="#cfe4ff" font-size="12">${L('Unsaturated (clear)', 'Belum jenuh (bening)')}</text><text x="286" y="114" text-anchor="middle" fill="#cfe4ff" font-size="12">${L('Precipitate forms', 'Endapan terbentuk')}</text><text x="200" y="34" text-anchor="middle" fill="#6ddaff" font-weight="700">${L('Saturated: Q = Ksp', 'Jenuh: Q = Ksp')}</text><text x="200" y="146" text-anchor="middle" fill="#9db7d5" font-size="12">MₘXₙ(s) ⇌ mMᵃ⁺(aq) + nXᵇ⁻(aq)   ·   Ksp = [Mᵃ⁺]ᵐ[Xᵇ⁻]ⁿ</text></svg>`;
      },
    },
    keyIdeas: {
      en: [
        'For 1:1 salts (like AgCl), Ksp = s²; for 1:2 salts (like PbI₂), Ksp = 4s³.',
        'Precipitate forms whenever the ion product Q exceeds Ksp at that temperature.',
        'Stoichiometric exponents matter strongly: doubling [I⁻] multiplies Q for PbI₂ by four.',
        'Adding a common ion leaves Ksp unchanged (at constant temperature) but sharply decreases molar solubility s.',
      ],
      id: [
        'Untuk garam 1:1 (seperti AgCl), Ksp = s²; untuk garam 1:2 (seperti PbI₂), Ksp = 4s³.',
        'Endapan terbentuk kapan pun hasil kali ion Q melampaui Ksp pada suhu tersebut.',
        'Pangkat koefisien sangat berpengaruh: menggandakan [I⁻] membuat Q untuk PbI₂ naik empat kali lipat.',
        'Penambahan ion senama tidak mengubah nilai Ksp (pada suhu tetap), tetapi menurunkan kelarutan molar s secara tajam.',
      ],
    },
    vocabulary: {
      en: [
        ['Solubility product (Ksp)', 'Equilibrium constant for a sparingly soluble ionic solid dissolving into aqueous ions.'],
        ['Ion product (Q)', 'Product of current ion concentrations raised to their stoichiometric powers, compared with Ksp.'],
        ['Molar solubility (s)', 'Maximum moles of solid that dissolve per litre of solution at equilibrium (mol/L or M).'],
        ['Common-ion effect', 'Reduction in a salt’s solubility when another source already supplies one of its constituent ions.'],
      ],
      id: [
        ['Hasil kali kelarutan (Ksp)', 'Tetapan kesetimbangan bagi garam ionik sukar larut yang terurai menjadi ion-ion dalam air.'],
        ['Hasil kali ion (Q)', 'Hasil perkalian konsentrasi ion saat ini berpangkat koefisiennya, dibandingkan dengan Ksp.'],
        ['Kelarutan molar (s)', 'Jumlah mol maksimum zat padat yang larut per liter larutan pada kesetimbangan (mol/L atau M).'],
        ['Efek ion senama', 'Penurunan kelarutan garam saat larutan sudah mengandung salah satu ion penyusunnya dari sumber lain.'],
      ],
    },
    misconceptions: {
      en: [
        ['A smaller Ksp always means lower molar solubility.', 'Only when salts have the same stoichiometry! CaCO₃ (1:1, Ksp = 3.4 × 10⁻⁹) has lower molar solubility (5.8 × 10⁻⁵ M) than CaF₂ (1:2, Ksp = 3.9 × 10⁻¹¹, s = 2.1 × 10⁻⁴ M).'],
        ['Adding a common ion lowers Ksp.', 'Ksp depends only on temperature. The common ion keeps Ksp constant while forcing [Mᵃ⁺] — and thus s — downward.'],
      ],
      id: [
        ['Nilai Ksp lebih kecil selalu berarti kelarutan molar lebih kecil.', 'Hanya jika garam memiliki tipe stoikiometri sama! CaCO₃ (1:1, Ksp = 3,4 × 10⁻⁹) justru kelarutannya lebih kecil (5,8 × 10⁻⁵ M) daripada CaF₂ (1:2, Ksp = 3,9 × 10⁻¹¹, s = 2,1 × 10⁻⁴ M).'],
        ['Menambah ion senama menurunkan nilai Ksp.', 'Ksp hanya bergantung pada suhu. Ion senama membiarkan Ksp tetap, sambil menekan [Mᵃ⁺] dan kelarutan s ke bawah.'],
      ],
    },
    realWorld: {
      en: [
        'Barium sulfate (BaSO₄, Ksp = 1.1 × 10⁻¹⁰) is so insoluble that patients safely drink it as an X-ray contrast meal despite Ba²⁺ ions being toxic when dissolved.',
        'Hard tap water leaves white CaCO₃ scale inside kettles and pipes when evaporation drives Q above Ksp.',
        'Toothpaste fluoride converts tooth enamel into low-Ksp fluorapatite, making teeth resist acid dissolution.',
      ],
      id: [
        'Barium sulfat (BaSO₄, Ksp = 1,1 × 10⁻¹⁰) sangat sukar larut sehingga aman diminum pasien sebagai cairan kontras rontgen meski ion Ba²⁺ terlarut beracun.',
        'Air sadah meninggalkan kerak putih CaCO₃ di dalam ketel dan pipa saat penguapan mendorong Q melebihi Ksp.',
        'Fluorida pada pasta gigi membantu membentuk lapisan email gigi ber-Ksp rendah sehingga lebih tahan terhadap pelarutan asam.',
      ],
    },
    questions: {
      en: [
        { q: 'For AgCl (Ksp = 1.8 × 10⁻¹⁰), calculate the molar solubility in pure water and in 0.010 M NaCl.', a: 'In pure water s = √(1.8 × 10⁻¹⁰) = 1.34 × 10⁻⁵ M. In 0.010 M Cl⁻, s ≈ 1.8 × 10⁻¹⁰ / 0.010 = 1.8 × 10⁻⁸ M (about 744× smaller).' },
        { q: 'Why does [I⁻] appear squared in Q = [Pb²⁺][I⁻]² for PbI₂?', a: 'Because each mole of PbI₂ produces two moles of I⁻ ions in PbI₂(s) ⇌ Pb²⁺ + 2I⁻.' },
      ],
      id: [
        { q: 'Untuk AgCl (Ksp = 1,8 × 10⁻¹⁰), hitung kelarutan molarnya di air murni dan di dalam NaCl 0,010 M.', a: 'Di air murni s = √(1,8 × 10⁻¹⁰) = 1,34 × 10⁻⁵ M. Di dalam Cl⁻ 0,010 M, s ≈ 1,8 × 10⁻¹⁰ / 0,010 = 1,8 × 10⁻⁸ M (sekitar 744× lebih kecil).' },
        { q: 'Mengapa [I⁻] dipangkatkan dua pada Q = [Pb²⁺][I⁻]² untuk PbI₂?', a: 'Karena setiap satu mol PbI₂ terurai menghasilkan dua mol ion I⁻ pada PbI₂(s) ⇌ Pb²⁺ + 2I⁻.' },
      ],
    },
    quiz: {
      en: [
        {
          q: 'Check PbI₂ in the sim at [Pb²⁺] = 10⁻³ M and [I⁻] = 10⁻² M. What is Q and what happens in the beaker?',
          options: [
            { text: 'Q = 1.0 × 10⁻⁷ > Ksp, so yellow PbI₂ precipitates', right: true, why: 'Q = (10⁻³)(10⁻²)² = 10⁻⁷, which is roughly 10× larger than Ksp = 9.8 × 10⁻⁹, forming golden yellow PbI₂ crystals.' },
            { text: 'Q = 1.0 × 10⁻⁵ < Ksp, so nothing precipitates', why: 'Remember to square [I⁻] and note that 10⁻⁷ is larger, not smaller, than 9.8 × 10⁻⁹.' },
            { text: 'Q = 1.0 × 10⁻⁹ < Ksp, so it stays clear', why: 'That would happen at [I⁻] = 10⁻³ M (Q = 10⁻⁹), not at [I⁻] = 10⁻² M.' },
          ],
        },
        {
          q: 'What happens to Ksp and molar solubility s of AgCl when you add 0.050 M NaCl at constant 25 °C?',
          options: [
            { text: 'Ksp stays 1.8 × 10⁻¹⁰ while s drops drastically', right: true, why: 'Ksp depends only on temperature; extra Cl⁻ shifts equilibrium toward solid AgCl(s), lowering s.' },
            { text: 'Both Ksp and s drop by the same factor', why: 'Adding a common ion does not change the equilibrium constant Ksp at constant temperature.' },
            { text: 's increases because there are more ions in the water', why: 'Extra common ions push the reverse precipitation reaction, decreasing how much AgCl dissolves.' },
          ],
        },
        {
          q: 'Which expression gives pure-water molar solubility s for CaF₂ (CaF₂ ⇌ Ca²⁺ + 2F⁻)?',
          options: [
            { text: 's = √Ksp', why: 's = √Ksp applies to 1:1 salts like AgCl, where both ions have coefficient 1.' },
            { text: 's = (Ksp / 4)^(1/3)', right: true, why: '[Ca²⁺] = s and [F⁻] = 2s, so Ksp = s(2s)² = 4s³, giving s = (Ksp / 4)^(1/3).' },
            { text: 's = (Ksp / 2)^(1/2)', why: 'Both the factor 2 and the exponent 2 apply to [F⁻] = 2s, giving 4s³ rather than 2s².' },
          ],
        },
      ],
      id: [
        {
          q: 'Periksa PbI₂ di simulasi pada [Pb²⁺] = 10⁻³ M dan [I⁻] = 10⁻² M. Berapa nilai Q dan apa yang terjadi di gelas kimia?',
          options: [
            { text: 'Q = 1,0 × 10⁻⁷ > Ksp, sehingga endapan kuning PbI₂ terbentuk', right: true, why: 'Q = (10⁻³)(10⁻²)² = 10⁻⁷, sekitar 10× lebih besar dari Ksp = 9,8 × 10⁻⁹, membentuk kristal kuning PbI₂.' },
            { text: 'Q = 1,0 × 10⁻⁵ < Ksp, sehingga tidak ada endapan', why: 'Ingat mengkuadratkan [I⁻], dan perhatikan 10⁻⁷ lebih besar, bukan lebih kecil, daripada 9,8 × 10⁻⁹.' },
            { text: 'Q = 1,0 × 10⁻⁹ < Ksp, sehingga larutan tetap bening', why: 'Itu terjadi pada [I⁻] = 10⁻³ M (Q = 10⁻⁹), bukan pada [I⁻] = 10⁻² M.' },
          ],
        },
        {
          q: 'Apa yang terjadi pada Ksp dan kelarutan molar s dari AgCl saat kamu menambah NaCl 0,050 M pada suhu tetap 25 °C?',
          options: [
            { text: 'Ksp tetap 1,8 × 10⁻¹⁰ sedangkan s turun drastis', right: true, why: 'Ksp hanya bergantung pada suhu; tambahan Cl⁻ menggeser kesetimbangan ke padatan AgCl(s) sehingga s turun.' },
            { text: 'Baik Ksp maupun s turun dengan faktor yang sama', why: 'Penambahan ion senama tidak mengubah tetapan kesetimbangan Ksp pada suhu tetap.' },
            { text: 's bertambah karena ada lebih banyak ion di dalam air', why: 'Tambahan ion senama mendorong reaksi balik pengendapan, menurunkan jumlah AgCl yang larut.' },
          ],
        },
        {
          q: 'Rumus mana yang memberi kelarutan molar s di air murni untuk CaF₂ (CaF₂ ⇌ Ca²⁺ + 2F⁻)?',
          options: [
            { text: 's = √Ksp', why: 's = √Ksp hanya berlaku bagi garam 1:1 seperti AgCl.' },
            { text: 's = (Ksp / 4)^(1/3)', right: true, why: '[Ca²⁺] = s dan [F⁻] = 2s, sehingga Ksp = s(2s)² = 4s³, menghasilkan s = (Ksp / 4)^(1/3).' },
            { text: 's = (Ksp / 2)^(1/2)', why: 'Baik faktor 2 maupun pangkat 2 berlaku pada [F⁻] = 2s, menghasilkan 4s³ bukan 2s².' },
          ],
        },
      ],
    },
    teacher: {
      en: {
        goal: 'Students predict precipitation using Q vs Ksp and quantify how common ions suppress solubility.',
        time: '40 minutes: 5 min intro, 25 min virtual lab, 10 min common-ion debrief.',
        before: ['Contrast qualitative solubility rules with quantitative Ksp equilibrium.', 'Have students write their PbI₂ prediction before touching sliders.'],
        during: ['Point out that log₁₀ Q moves by 0.4 whenever log₁₀[I⁻] rises by 0.2 for 1:2 salts like PbI₂.', 'Have students record AgCl solubility at 0 M, 0.010 M, and 0.050 M common Cl⁻.'],
        after: ['Compare CaCO₃ vs CaF₂ pure-water solubilities to bust the “smaller Ksp always means smaller s” myth.'],
        answers: ['Prediction: At 10⁻³ M each, Q = 10⁻⁹ < 9.8 × 10⁻⁹ (clear); at [I⁻] = 10⁻² M, Q = 10⁻⁷ > Ksp (yellow precipitate).', 'Task 1: Precipitation begins near log₁₀[I⁻] ≈ −2.5 (3.1 × 10⁻³ M).', 'Task 2: Adding 0.010 M Cl⁻ lowers AgCl solubility by ~744× (from 1.34 × 10⁻⁵ M to 1.80 × 10⁻⁸ M).', 'Task 3: At 10⁻³ M each, Q = 10⁻⁹ exceeds CaF₂ Ksp (3.9 × 10⁻¹¹) but is below PbI₂ Ksp (9.8 × 10⁻⁹).'],
        listen: '“Adding NaCl changes Ksp.” Emphasize the Ksp line on the log bar never moves when the common-ion slider changes.',
        oneDevice: 'Project PbI₂, hide the status pill conceptually by asking the class to compute Q in pairs first, then nudge log₁₀[I⁻] up step by step until crystals fall.',
      },
      id: {
        goal: 'Siswa memprediksi pengendapan memakai Q vs Ksp dan menghitung penurunan kelarutan akibat ion senama.',
        time: '40 menit: 5 menit pengantar, 25 menit lab virtual, 10 menit pembahasan ion senama.',
        before: ['Bandingkan aturan kelarutan kualitatif dengan kesetimbangan Ksp kuantitatif.', 'Minta siswa menulis prediksi PbI₂ sebelum menggeser slider.'],
        during: ['Tunjukkan bahwa log₁₀ Q naik 0,4 setiap kali log₁₀[I⁻] naik 0,2 untuk garam 1:2 seperti PbI₂.', 'Minta siswa mencatat kelarutan AgCl pada ion senama 0 M; 0,010 M; dan 0,050 M.'],
        after: ['Bandingkan kelarutan air murni CaCO₃ vs CaF₂ untuk meluruskan anggapan “Ksp lebih kecil selalu berarti s lebih kecil”.'],
        answers: ['Prediksi: Pada masing-masing 10⁻³ M, Q = 10⁻⁹ < 9,8 × 10⁻⁹ (bening); pada [I⁻] = 10⁻² M, Q = 10⁻⁷ > Ksp (endapan kuning).', 'Tugas 1: Pengendapan mulai di sekitar log₁₀[I⁻] ≈ −2,5 (3,1 × 10⁻³ M).', 'Tugas 2: Tambahan 0,010 M Cl⁻ menurunkan kelarutan AgCl sekitar 744× (dari 1,34 × 10⁻⁵ M menjadi 1,80 × 10⁻⁸ M).', 'Tugas 3: Pada masing-masing 10⁻³ M, Q = 10⁻⁹ melampaui Ksp CaF₂ (3,9 × 10⁻¹¹) tetapi di bawah Ksp PbI₂ (9,8 × 10⁻⁹).'],
        listen: '“Menambah NaCl mengubah nilai Ksp.” Tunjukkan bahwa garis Ksp pada batang log tidak pernah bergeser saat slider ion senama diubah.',
        oneDevice: 'Proyeksikan PbI₂, minta kelompok menghitung Q lebih dulu, lalu geser log₁₀[I⁻] sedikit demi sedikit hingga kristal kuning mulai turun.',
      },
    },
  },
};
