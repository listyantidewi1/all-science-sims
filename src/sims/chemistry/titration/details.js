// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Find the equivalence point from your own measurements.',
      'Calculate the concentration of an acid from the volume of base.',
      'Choose an indicator that suits the acid, and find the pKa of a weak acid.',
    ],
    id: [
      'Menemukan titik ekuivalen dari pengukuranmu sendiri.',
      'Menghitung konsentrasi asam dari volume basa.',
      'Memilih indikator yang cocok untuk asamnya, dan mencari pKa asam lemah.',
    ],
  },
  tryThis: {
    en: [
      'Hydrochloric acid with the pH meter: how many mL raise the pH from 1 to 2, and how many from below 4 to above 10?',
      'Acetic acid: at which volume is the pH closest to 4.76? How does that volume compare with 25 mL?',
      'Use methyl orange with hydrochloric acid and with acetic acid. When is it fully yellow each time?',
    ],
    id: [
      'Asam klorida dengan pH meter: berapa mL menaikkan pH dari 1 ke 2, dan berapa mL dari bawah 4 ke atas 10?',
      'Asam asetat: pada volume berapa pH paling dekat dengan 4,76? Bagaimana volume itu dibandingkan dengan 25 mL?',
      'Pakai metil oranye dengan asam klorida dan dengan asam asetat. Kapan warnanya sepenuhnya kuning pada tiap asam?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'A titration is a way of measuring how much acid is in a solution by neutralising it with a base of known concentration. The base (the titrant, here NaOH) is added from a burette into the flask of acid (the analyte) while the pH is followed. H⁺ from the acid and OH⁻ from the base combine to form water, so each millilitre of base removes a known number of moles of acid. The equivalence point is the moment when the moles of base added exactly equal the moles of acid that were present: V_eq = Ca·Va / Cb.',
        'The simulation calculates the pH from the moles in the flask at each volume. For a strong acid, the acid is fully dissociated, so before equivalence the pH comes from the H⁺ left over and after equivalence from the OH⁻ in excess; at equivalence only water and a neutral salt remain, so pH = 7 (at 25 °C). For a weak acid the sim solves the full acid–base equilibrium from Ka: the starting pH follows from Ka and the concentration, the middle of the curve is a buffer where pH = pKa + log([A⁻]/[HA]) (Henderson–Hasselbalch), and at equivalence the conjugate base A⁻ reacts slightly with water to make OH⁻, so the equivalence pH is above 7.',
        'The pH meter draws only the part of the curve that you have measured. How far you must go depends on how much acid is in the flask, not on whether it is strong or weak. A weaker acid (larger pKa) has its flat middle part and its equivalence point at a higher pH. At half-equivalence [A⁻] = [HA], so the pH there equals the pKa, which is how chemists measure Ka in the lab. With an indicator you see only a colour, which changes over a certain pH range. A good indicator changes inside the steep part of the curve, so that one or two drops make it flip.',
        'The model is simplified. It assumes 25 °C (Kw = 1.0 × 10⁻¹⁴), a monoprotic acid, and ideal behaviour. Real titrations are also affected by dissolved CO₂, the temperature of the room, and how well the flask is mixed. The pH you see jumps by several units within a few tenths of a millilitre near equivalence, which is why real titrations are finished drop by drop.',
      ],
      id: [
        'Titrasi adalah cara mengukur banyaknya asam dalam suatu larutan dengan menetralkannya memakai basa yang konsentrasinya diketahui. Basa (titran, di sini NaOH) ditambahkan dari buret ke dalam labu berisi asam (analit) sambil pH-nya dipantau. H⁺ dari asam dan OH⁻ dari basa bergabung membentuk air, sehingga setiap mililiter basa menghabiskan sejumlah mol asam yang pasti. Titik ekuivalen adalah saat mol basa yang ditambahkan tepat sama dengan mol asam semula: V_ek = Ca·Va / Cb.',
        'Simulasi ini menghitung pH dari jumlah mol di dalam labu pada setiap volume. Untuk asam kuat, asam terionisasi sempurna, sehingga sebelum ekuivalen pH ditentukan oleh sisa H⁺ dan setelah ekuivalen oleh kelebihan OH⁻; pada titik ekuivalen hanya ada air dan garam netral, jadi pH = 7 (pada 25 °C). Untuk asam lemah simulasi menyelesaikan kesetimbangan asam–basa secara lengkap dari Ka: pH awal dihitung dari Ka dan konsentrasi, bagian tengah kurva adalah daerah penyangga dengan pH = pKa + log([A⁻]/[HA]) (Henderson–Hasselbalch), dan pada titik ekuivalen basa konjugat A⁻ bereaksi sedikit dengan air menghasilkan OH⁻, sehingga pH ekuivalennya di atas 7.',
        'pH meter hanya menggambar bagian kurva yang sudah kamu ukur. Seberapa jauh kamu harus menambahkan basa bergantung pada banyaknya asam di labu, bukan pada kuat atau lemahnya. Asam yang lebih lemah (pKa lebih besar) memiliki bagian tengah yang datar dan titik ekuivalen pada pH lebih tinggi. Pada setengah ekuivalen [A⁻] = [HA], sehingga pH di titik itu sama dengan pKa; inilah cara kimiawan mengukur Ka di laboratorium. Dengan indikator kamu hanya melihat warna, yang berubah dalam rentang pH tertentu. Indikator yang baik berubah di dalam bagian kurva yang curam, sehingga satu atau dua tetes saja sudah membalik warnanya.',
        'Modelnya disederhanakan. Simulasi mengasumsikan suhu 25 °C (Kw = 1,0 × 10⁻¹⁴), asam monoprotik, dan perilaku ideal. Titrasi sungguhan juga dipengaruhi CO₂ terlarut, suhu ruangan, dan seberapa baik labu diaduk. pH yang kamu lihat melonjak beberapa satuan hanya dalam beberapa persepuluh mililiter di dekat ekuivalen; itulah sebabnya titrasi sungguhan diselesaikan tetes demi tetes.',
      ],
    },
    figure: {
      caption: {
        en: 'Titration of 25 mL of 0.10 M acid with 0.10 M NaOH. Both curves reach equivalence at 25 mL, but the weak acid starts higher, has a buffer plateau where pH = pKa at half-equivalence, and its equivalence pH is above 7. The amber band is the colour-change range of phenolphthalein.',
        id: 'Titrasi 25 mL asam 0,10 M dengan NaOH 0,10 M. Kedua kurva mencapai ekuivalen pada 25 mL, tetapi asam lemah mulai lebih tinggi, memiliki plato penyangga dengan pH = pKa di setengah ekuivalen, dan pH ekuivalennya di atas 7. Pita jingga adalah rentang perubahan warna fenolftalein.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Titration curves for a strong and a weak acid', 'Kurva titrasi asam kuat dan asam lemah')}">
  <style>text{font:11px system-ui,sans-serif;fill:currentColor}.ax{stroke:currentColor;stroke-width:1.2;fill:none}.g{stroke:currentColor;stroke-width:.6;opacity:.3}.c{fill:none;stroke-width:2.4}</style>
  <rect x="50" y="71" width="290" height="23" fill="#f59e0b" opacity=".25"/>
  <text x="246" y="88" fill="#f59e0b">${L('phenolphthalein 8.2–10', 'fenolftalein 8,2–10')}</text>
  <line x1="50" y1="110" x2="340" y2="110" class="g" stroke-dasharray="3 3"/>
  <text x="325" y="106" opacity=".7">pH 7</text>
  <path d="M50 187 L108 182 L166 175 L189 165 L194 152 L195 110 L196 68 L201 55 L224 46 L282 41 L340 39" class="c" stroke="#3b82f6"/>
  <path d="M50 163 L79 147 L122 139 L166 131 L189 121 L194 108 L195 88 L196 68 L201 55" class="c" stroke="#10b981"/>
  <circle cx="195" cy="110" r="4" fill="#ef4444"/>
  <circle cx="195" cy="88" r="4" fill="#ef4444"/>
  <text x="203" y="118" fill="#ef4444">${L('equivalence (strong) pH 7', 'ekuivalen (kuat) pH 7')}</text>
  <text x="203" y="33" fill="#ef4444">${L('equivalence (weak) pH ≈ 8.7', 'ekuivalen (lemah) pH ≈ 8,7')}</text>
  <line x1="203" y1="36" x2="197" y2="85" stroke="#ef4444" stroke-width=".8"/>
  <circle cx="122" cy="139" r="3.5" fill="#10b981"/>
  <text x="56" y="128" fill="#10b981">${L('half-equivalence: pH = pKa', 'setengah ekuivalen: pH = pKa')}</text>
  <text x="60" y="178" fill="#3b82f6">${L('strong acid', 'asam kuat')}</text>
  <text x="60" y="155" fill="#10b981">${L('weak acid', 'asam lemah')}</text>
  <line x1="50" y1="20" x2="50" y2="200" class="ax"/>
  <line x1="50" y1="200" x2="340" y2="200" class="ax"/>
  <text x="30" y="24">14</text><text x="36" y="113">7</text><text x="36" y="203">0</text>
  <text x="18" y="112" transform="rotate(-90 18 112)" text-anchor="middle">pH</text>
  <text x="47" y="214">0</text><text x="185" y="214">25</text><text x="330" y="214">50</text>
  <text x="195" y="230" text-anchor="middle">${L('volume of NaOH added (mL)', 'volume NaOH yang ditambahkan (mL)')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'The equivalence volume depends only on the moles of acid and the base concentration: V_eq = Ca·Va / Cb, and is the same for a strong or a weak acid.',
        'A strong acid titrated with a strong base has its equivalence point at pH 7; a weak acid has it above 7 because its conjugate base is slightly basic.',
        'A weak acid shows a buffer plateau, and at half-equivalence the pH equals its pKa.',
        'Near equivalence the pH jumps by several units for a fraction of a millilitre, which is where the indicator should change colour.',
        'An indicator is itself a weak acid whose two forms have different colours; it changes over a pH range of about two units, not at one exact pH.',
      ],
      id: [
        'Volume ekuivalen hanya bergantung pada mol asam dan konsentrasi basa: V_ek = Ca·Va / Cb, dan sama untuk asam kuat maupun lemah.',
        'Asam kuat yang dititrasi dengan basa kuat memiliki titik ekuivalen pada pH 7; asam lemah titik ekuivalennya di atas 7 karena basa konjugatnya sedikit bersifat basa.',
        'Asam lemah menunjukkan plato penyangga, dan pada setengah ekuivalen pH-nya sama dengan pKa.',
        'Di dekat ekuivalen pH melonjak beberapa satuan hanya dalam sepersekian mililiter; di situlah indikator seharusnya berubah warna.',
        'Indikator sendiri adalah asam lemah yang dua bentuknya berbeda warna; ia berubah dalam rentang pH sekitar dua satuan, bukan pada satu pH tepat.',
      ],
    },
    vocabulary: {
      en: [
        ['Titrant', 'The solution of known concentration added from the burette (here NaOH).'],
        ['Analyte', 'The solution being analysed, in the flask (here the acid).'],
        ['Equivalence point', 'The volume at which moles of added base equal the moles of acid originally present.'],
        ['End point', 'The volume at which the indicator visibly changes colour; a good indicator makes this coincide with the equivalence point.'],
        ['Ka and pKa', 'The acid dissociation constant and its negative logarithm; a smaller Ka (larger pKa) means a weaker acid.'],
        ['Buffer region', 'The part of a weak-acid curve where HA and A⁻ are both present and the pH changes only slowly.'],
        ['Half-equivalence point', 'Where half the acid has been neutralised, so [HA] = [A⁻] and pH = pKa.'],
        ['Indicator', 'A dye whose colour depends on pH; each has its own transition range, such as 8.2–10.0 for phenolphthalein.'],
      ],
      id: [
        ['Titran', 'Larutan berkonsentrasi diketahui yang ditambahkan dari buret (di sini NaOH).'],
        ['Analit', 'Larutan yang dianalisis, berada di dalam labu (di sini asam).'],
        ['Titik ekuivalen', 'Volume saat mol basa yang ditambahkan sama dengan mol asam semula.'],
        ['Titik akhir', 'Volume saat indikator terlihat berubah warna; indikator yang baik membuat titik ini berimpit dengan titik ekuivalen.'],
        ['Ka dan pKa', 'Tetapan ionisasi asam dan negatif logaritmanya; Ka lebih kecil (pKa lebih besar) berarti asam lebih lemah.'],
        ['Daerah penyangga', 'Bagian kurva asam lemah ketika HA dan A⁻ sama-sama ada sehingga pH berubah sangat lambat.'],
        ['Titik setengah ekuivalen', 'Saat separuh asam telah dinetralkan, sehingga [HA] = [A⁻] dan pH = pKa.'],
        ['Indikator', 'Zat warna yang warnanya bergantung pada pH; masing-masing punya rentang perubahan sendiri, misalnya 8,2–10,0 untuk fenolftalein.'],
      ],
    },
    misconceptions: {
      en: [
        ['The equivalence point is always at pH 7.', 'Only for a strong acid with a strong base. For a weak acid the salt formed (such as acetate) is slightly basic, so the equivalence pH is above 7; the simulation gives about 8.7 for acetic acid.'],
        ['A weak acid needs less base to neutralise than a strong acid of the same concentration.', 'It needs exactly the same volume. Weak means few molecules are dissociated at any moment, not that there are fewer molecules; as OH⁻ removes H⁺, more HA dissociates until all of it has reacted.'],
        ['The indicator changes colour exactly at the equivalence point.', 'It changes over its own pH range, which has nothing to do with the acid in the flask. Methyl orange (3.1–4.4) would change far too early in a weak-acid titration, inside the buffer region.'],
        ['pH rises steadily as base is added.', 'Most of the added base barely moves the pH; then within a few tenths of a millilitre the pH jumps by 5 or 6 units. That is why the curve is S-shaped and why the last drops matter.'],
      ],
      id: [
        ['Titik ekuivalen selalu berada pada pH 7.', 'Hanya untuk asam kuat dengan basa kuat. Untuk asam lemah, garam yang terbentuk (misalnya asetat) sedikit bersifat basa, sehingga pH ekuivalen di atas 7; simulasi memberi sekitar 8,7 untuk asam asetat.'],
        ['Asam lemah membutuhkan basa lebih sedikit daripada asam kuat dengan konsentrasi sama.', 'Volumenya tepat sama. Lemah berarti hanya sedikit molekul yang terionisasi pada suatu saat, bukan jumlah molekulnya lebih sedikit; saat OH⁻ menghabiskan H⁺, lebih banyak HA terionisasi sampai semuanya bereaksi.'],
        ['Indikator berubah warna tepat pada titik ekuivalen.', 'Indikator berubah dalam rentang pH-nya sendiri, yang tidak berkaitan dengan asam di labu. Metil oranye (3,1–4,4) akan berubah terlalu awal pada titrasi asam lemah, masih di daerah penyangga.'],
        ['pH naik secara merata saat basa ditambahkan.', 'Sebagian besar basa yang ditambahkan hampir tidak menggeser pH; lalu dalam beberapa persepuluh mililiter pH melonjak 5 atau 6 satuan. Itulah sebabnya kurvanya berbentuk S dan tetes-tetes terakhir sangat menentukan.'],
      ],
    },
    realWorld: {
      en: [
        'Food laboratories titrate vinegar with NaOH to check that it contains the acetic acid content stated on the label (typically 4–5%).',
        'Water-quality technicians titrate samples to measure alkalinity and hardness, which decide how a treatment plant doses chemicals.',
        'Pharmacists and quality-control chemists titrate aspirin and other acidic drugs to confirm the dose in each tablet.',
        'Measuring the pH at half-equivalence is the standard laboratory method for finding the pKa of a new compound.',
      ],
      id: [
        'Laboratorium pangan menitrasi cuka dengan NaOH untuk memastikan kadar asam asetatnya sesuai label (biasanya 4–5%).',
        'Teknisi kualitas air menitrasi sampel untuk mengukur alkalinitas dan kesadahan, yang menentukan takaran bahan kimia di instalasi pengolahan.',
        'Apoteker dan kimiawan kendali mutu menitrasi aspirin dan obat asam lainnya untuk memastikan dosis tiap tablet.',
        'Mengukur pH pada setengah ekuivalen adalah metode laboratorium baku untuk menentukan pKa senyawa baru.',
      ],
    },
    questions: {
      en: [
        { q: 'You titrate 20.0 mL of 0.150 M HCl with 0.100 M NaOH. At what volume is the equivalence point?', a: 'Moles of acid = 0.0200 L × 0.150 M = 3.00 × 10⁻³ mol. The same number of moles of NaOH is needed: V = 3.00 × 10⁻³ mol / 0.100 M = 0.0300 L = 30.0 mL.' },
        { q: 'Why is the equivalence pH of a weak acid above 7, even though all the acid has been neutralised?', a: 'At equivalence the flask contains the conjugate base A⁻. It is a weak base and reacts a little with water (A⁻ + H₂O ⇌ HA + OH⁻), producing OH⁻. The smaller the Ka of the acid, the stronger its conjugate base and the higher the equivalence pH.' },
        { q: 'For the weak acid with Ka = 1.8 × 10⁻⁵, which indicator in the sim is suitable and which is not? Explain using the curve.', a: 'Phenolphthalein (8.2–10.0) is suitable: its band lies inside the steep jump around equivalence, so it flips within a drop. Methyl orange (3.1–4.4) is not: pH 3–4 is reached while the solution is still a buffer, several millilitres before equivalence, so it would signal far too early. Bromothymol blue (6.0–7.6) is borderline here because the equivalence pH is about 8.7.' },
      ],
      id: [
        { q: 'Kamu menitrasi 20,0 mL HCl 0,150 M dengan NaOH 0,100 M. Pada volume berapa titik ekuivalennya?', a: 'Mol asam = 0,0200 L × 0,150 M = 3,00 × 10⁻³ mol. Dibutuhkan mol NaOH yang sama: V = 3,00 × 10⁻³ mol / 0,100 M = 0,0300 L = 30,0 mL.' },
        { q: 'Mengapa pH ekuivalen asam lemah berada di atas 7, padahal semua asam sudah dinetralkan?', a: 'Pada titik ekuivalen labu berisi basa konjugat A⁻. Ia basa lemah dan bereaksi sedikit dengan air (A⁻ + H₂O ⇌ HA + OH⁻) menghasilkan OH⁻. Semakin kecil Ka asamnya, semakin kuat basa konjugatnya dan semakin tinggi pH ekuivalennya.' },
        { q: 'Untuk asam lemah dengan Ka = 1,8 × 10⁻⁵, indikator mana di simulasi yang cocok dan mana yang tidak? Jelaskan dengan kurva.', a: 'Fenolftalein (8,2–10,0) cocok: pitanya berada di dalam lonjakan curam di sekitar ekuivalen, sehingga berubah dalam satu tetes. Metil oranye (3,1–4,4) tidak cocok: pH 3–4 sudah tercapai saat larutan masih berupa penyangga, beberapa mililiter sebelum ekuivalen, jadi sinyalnya terlalu awal. Bromotimol biru (6,0–7,6) kurang pas di sini karena pH ekuivalennya sekitar 8,7.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Titrate acetic acid with methyl orange. It is fully yellow at about 7.6 mL. What does that tell you?', options: [
          { text: 'All the acid has reacted at 7.6 mL', why: 'The pH meter shows the jump only near 25 mL.' },
          { text: 'Methyl orange changes long before the equivalence point of this acid', why: 'Yes. It changes between pH 3.1 and 4.4, and a weak acid passes that early.', right: true },
          { text: 'A weak acid needs less base', why: 'Compare with the pH meter: both acids need 25 mL.' },
        ] },
        { q: 'Hydrochloric and acetic acid, both 0.100 mol/L, need the same 25 mL of NaOH. Why?', options: [
          { text: 'Both start at the same pH', why: 'Look at 0 mL: 1.00 and 2.88.' },
          { text: 'There are equally many acid molecules, and in the end each one gives up its H⁺', why: 'Yes. Weak means that only a few do so at any one moment.', right: true },
          { text: 'NaOH turns acetic acid into hydrochloric acid', why: 'There is no chlorine in NaOH or acetic acid.' },
        ] },
        { q: '10.0 mL of another strong acid (one H⁺ per molecule) needs 30.0 mL of 0.100 mol/L NaOH. How strong is the acid?', options: [
          { text: '0.033 mol/L', why: 'You divided the wrong way round. The acid took less space for the same number of moles.' },
          { text: '0.100 mol/L', why: 'That would need equal volumes.' },
          { text: '0.300 mol/L', why: 'Yes. The same 0.00300 mol was in a third of the volume.', right: true },
        ] },
      ],
      id: [
        { q: 'Titrasi asam asetat dengan metil oranye. Warnanya sepenuhnya kuning pada sekitar 7,6 mL. Apa artinya?', options: [
          { text: 'Semua asam sudah bereaksi pada 7,6 mL', why: 'pH meter menunjukkan lonjakannya baru di dekat 25 mL.' },
          { text: 'Metil oranye berubah jauh sebelum titik ekuivalen asam ini', why: 'Benar. Warnanya berubah antara pH 3,1 dan 4,4, dan asam lemah melewatinya sejak awal.', right: true },
          { text: 'Asam lemah memerlukan lebih sedikit basa', why: 'Bandingkan dengan pH meter: kedua asam memerlukan 25 mL.' },
        ] },
        { q: 'Asam klorida dan asam asetat, sama-sama 0,100 mol/L, memerlukan 25 mL NaOH yang sama. Mengapa?', options: [
          { text: 'Keduanya mulai dari pH yang sama', why: 'Lihat pada 0 mL: 1,00 dan 2,88.' },
          { text: 'Jumlah molekul asamnya sama, dan akhirnya masing-masing melepas H⁺', why: 'Benar. Lemah berarti hanya sedikit yang melakukannya pada suatu saat.', right: true },
          { text: 'NaOH mengubah asam asetat menjadi asam klorida', why: 'Tidak ada klorin dalam NaOH maupun asam asetat.' },
        ] },
        { q: '10,0 mL asam kuat lain (satu H⁺ per molekul) memerlukan 30,0 mL NaOH 0,100 mol/L. Berapa konsentrasi asamnya?', options: [
          { text: '0,033 mol/L', why: 'Pembagiannya terbalik. Asamnya memuat jumlah mol yang sama dalam volume lebih kecil.' },
          { text: '0,100 mol/L', why: 'Itu berarti volumenya harus sama.' },
          { text: '0,300 mol/L', why: 'Benar. 0,00300 mol yang sama berada dalam sepertiga volumenya.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils read the equivalence point from measurements and see that it depends on the amount of acid, not on its strength.',
        time: '60 minutes, or two lessons of 40',
        before: 'Let every pupil sketch the pH curve they expect. Most draw a straight line; keep the sketches.',
        during: 'Remind groups to take small steps near the jump. Whoever goes too far moves the slider back, which a real burette does not allow.',
        after: 'Compare the sketches with the measured curve. Then ask which indicator each acid needs, and why.',
        answers: [
          'Hydrochloric acid: pH 1.00 at 0 mL, 3.70 at 24.9, 7.00 at 25.0 and 10.30 at 25.1 mL.',
          'Acetic acid: pH 2.88 at 0 mL, 4.76 at 12.5, 8.73 at 25.0 and 10.30 at 25.1 mL.',
          'Acetic acid: methyl orange changes from 0.4 to 7.6 mL, bromothymol blue from 23.7 to 25.0 mL, phenolphthalein within the last tenth, 25.0 to 25.1 mL. Phenolphthalein fits.',
          'Vinegar: 21.0 mL, so 0.00210 mol in 25 mL, 0.084 mol/L diluted and 0.84 mol/L undiluted. That is about 50 g of acetic acid per litre.',
          'X: equivalence at 30.0 mL (0.120 mol/L), pH 3.75 at 15.0 mL. X is formic acid, the acid of ants.',
          'Try this 1: about 20.5 mL, then only 0.2 mL. Try this 2: 12.5 mL, half of 25. Try this 3: at 25.0 mL and at 7.6 mL.',
        ],
        listen: '“It is neutral when the acid is used up.” Let these pupils compare the pH at 25.0 mL for both acids.',
        oneDevice: 'The class calls out the next volume to add. Before each step everybody writes the pH they expect; the closest guess chooses the next step.',
      },
      id: {
        goal: 'Siswa membaca titik ekuivalen dari pengukuran dan melihat bahwa letaknya bergantung pada jumlah asam, bukan pada kekuatannya.',
        time: '60 menit, atau dua pertemuan 40 menit',
        before: 'Minta setiap siswa membuat sketsa kurva pH dugaannya. Kebanyakan menggambar garis lurus; simpan sketsanya.',
        during: 'Ingatkan kelompok untuk melangkah kecil di dekat lonjakan. Yang kelewatan bisa menggeser balik, hal yang tidak mungkin dengan buret sungguhan.',
        after: 'Bandingkan sketsa dengan kurva hasil pengukuran. Lalu tanyakan indikator mana yang diperlukan tiap asam, dan mengapa.',
        answers: [
          'Asam klorida: pH 1,00 pada 0 mL; 3,70 pada 24,9; 7,00 pada 25,0; dan 10,30 pada 25,1 mL.',
          'Asam asetat: pH 2,88 pada 0 mL; 4,76 pada 12,5; 8,73 pada 25,0; dan 10,30 pada 25,1 mL.',
          'Asam asetat: metil oranye berubah dari 0,4 sampai 7,6 mL, bromotimol biru dari 23,7 sampai 25,0 mL, fenolftalein dalam sepersepuluh terakhir, 25,0 sampai 25,1 mL. Yang cocok fenolftalein.',
          'Cuka: 21,0 mL, jadi 0,00210 mol dalam 25 mL, 0,084 mol/L setelah diencerkan dan 0,84 mol/L aslinya. Itu sekitar 50 g asam asetat per liter.',
          'X: ekuivalen pada 30,0 mL (0,120 mol/L), pH 3,75 pada 15,0 mL. X adalah asam format, asam semut.',
          'Coba ini 1: sekitar 20,5 mL, lalu hanya 0,2 mL. Coba ini 2: 12,5 mL, separuh dari 25. Coba ini 3: pada 25,0 mL dan pada 7,6 mL.',
        ],
        listen: '“Larutannya netral saat asamnya habis.” Minta siswa ini membandingkan pH pada 25,0 mL untuk kedua asam.',
        oneDevice: 'Kelas menyebutkan volume berikutnya. Sebelum tiap langkah semua menuliskan pH dugaannya; tebakan terdekat memilih langkah selanjutnya.',
      },
    },
  },
};
