// Long-form text for the PCR and Gel Electrophoresis sim (grade 12).
export default {
  objectives: {
    en: [
      'Explain why DNA moves to the positive pole and why short pieces run ahead of long ones.',
      'Use a ladder of known pieces to find the length of unknown ones.',
      'Read a test in which an enzyme cuts one allele and not the other.',
      'Work out from the number of cycles how much DNA was there before copying (PCR).',
    ],
    id: [
      'Menjelaskan mengapa DNA bergerak ke kutub positif dan mengapa potongan pendek mendahului yang panjang.',
      'Memakai tangga berisi potongan yang diketahui untuk menentukan panjang potongan yang belum diketahui.',
      'Membaca tes yang enzimnya memotong satu alel tetapi tidak memotong alel lain.',
      'Menghitung dari banyaknya siklus berapa DNA yang ada sebelum disalin (PCR).',
    ],
  },
  tryThis: {
    en: [
      '2% agarose, 5 V/cm, 100% of the film: put the ruler at 42 mm. How long are the pieces of this ladder band?',
      'Family, enzyme added: how many bands does each person show at 100% of the film with 2% agarose?',
      'Copying: from which cycle on do you see a band if you start with 1 molecule, and if you start with 1,000?',
    ],
    id: [
      'Agarosa 2%, 5 V/cm, film 100%: letakkan penggaris di 42 mm. Berapa panjang potongan pada pita tangga ini?',
      'Keluarga, enzim diberikan: berapa pita yang tampak pada tiap orang pada film 100% dengan agarosa 2%?',
      'Menyalin: mulai siklus ke berapa pita terlihat jika kamu mulai dengan 1 molekul, dan jika mulai dengan 1.000?',
    ],
  },

  learn: {
    background: {
      en: [
        'The polymerase chain reaction (PCR) makes millions of copies of a chosen stretch of DNA in a test tube. Each cycle has three steps controlled by temperature. At about 94 °C the hydrogen bonds between the strands break and the double helix denatures into two single strands. Cooling to about 50–60 °C lets two short synthetic primers anneal to the ends of the target sequence on each strand. Warming to 72 °C lets Taq polymerase, a heat-stable enzyme from a hot-spring bacterium, extend each primer by adding nucleotides, so every original strand becomes a double strand again. One molecule becomes 2, then 4, then 8: after n cycles there are 2ⁿ copies, so 30 cycles (about an hour) give over a billion (2³⁰ ≈ 1.07 × 10⁹). In real reactions the doubling slows after 25–35 cycles as primers and nucleotides run out.',
        'Gel electrophoresis sorts pieces of DNA by length. The samples are put into wells at one end of a slab of agarose, a jelly full of tiny pores, and a voltage is applied. Every DNA piece carries a negative charge on each phosphate group, so a piece that is twice as long is pulled twice as hard. In free water both would run equally fast. In the pores the long pieces are held back more, so short ones run ahead. A denser gel (2%) separates short pieces better, a thinner one (1%) is better for long pieces. Over a part of the gel the distance falls nearly in a straight line with the logarithm of the length. Because this depends on gel, voltage and time, a ladder of known pieces runs in every gel. The sim uses speeds of DNA that were measured in agarose; for the 2% gel they are extended a little beyond the measured gels.',
        'An enzyme that cuts DNA only at one short sequence can show a change of a single base. In the usual allele of the beta-globin gene there is a place, CTGAG, that the enzyme DdeI cuts. In the sickle cell allele the A has become T, and the enzyme no longer cuts there. A copied piece of 376 base pairs then stays whole, while the usual allele gives pieces of 201 and 175. A person with both alleles shows all three bands. A DNA profile for identifying people works with lengths too: it compares pieces from many places of the DNA whose lengths differ from person to person. Two people can agree by chance at a few places, so real profiles use about 20 and state how likely a chance match is.',
        'Copying makes tiny traces readable. In every cycle the number doubles, so a tube that starts with ten times more DNA reaches the same amount about 3.3 cycles earlier. This is how a laboratory finds out how much DNA, or how much of a virus, was in a sample. The sim is a model: it doubles perfectly until the building blocks run low, while real reactions copy a little less in each cycle. The bands are drawn sharp; in a real gel a lot of DNA gives a thicker band, and small pieces blur.',
      ],
      id: [
        'Reaksi berantai polimerase (PCR) membuat jutaan salinan ruas DNA pilihan di dalam tabung. Setiap siklus memiliki tiga tahap yang dikendalikan suhu. Pada sekitar 94 °C ikatan hidrogen antar untai putus dan heliks ganda terdenaturasi menjadi dua untai tunggal. Pendinginan ke sekitar 50–60 °C memungkinkan dua primer sintetik pendek menempel pada ujung urutan target di tiap untai. Pemanasan ke 72 °C memungkinkan Taq polimerase, enzim tahan panas dari bakteri sumber air panas, memanjangkan tiap primer dengan menambahkan nukleotida, sehingga setiap untai asli kembali menjadi untai ganda. Satu molekul menjadi 2, lalu 4, lalu 8: setelah n siklus ada 2ⁿ salinan, sehingga 30 siklus (sekitar satu jam) menghasilkan lebih dari satu miliar (2³⁰ ≈ 1,07 × 10⁹). Pada reaksi nyata penggandaan melambat setelah 25–35 siklus karena primer dan nukleotida habis.',
        'Elektroforesis gel memilah potongan DNA menurut panjangnya. Sampel dimasukkan ke sumur di salah satu ujung lempeng agarosa, jeli yang penuh pori sangat kecil, lalu diberi tegangan. Setiap potongan DNA bermuatan negatif pada setiap gugus fosfat, sehingga potongan yang dua kali lebih panjang ditarik dua kali lebih kuat. Di air bebas keduanya bergerak sama cepat. Di dalam pori, potongan panjang lebih tertahan, sehingga yang pendek mendahului. Gel yang lebih pekat (2%) memisahkan potongan pendek dengan lebih baik, yang lebih encer (1%) lebih baik untuk potongan panjang. Pada sebagian gel, jaraknya turun hampir lurus terhadap logaritma panjangnya. Karena bergantung pada gel, tegangan, dan waktu, tangga berisi potongan yang diketahui dijalankan di setiap gel. Simulasi memakai kecepatan DNA yang diukur di dalam agarosa; untuk gel 2% nilainya diperpanjang sedikit melewati gel yang diukur.',
        'Enzim yang memotong DNA hanya pada satu urutan pendek dapat memperlihatkan perubahan satu basa. Pada alel biasa gen beta-globin ada tempat, CTGAG, yang dipotong enzim DdeI. Pada alel sel sabit A telah menjadi T, dan enzim itu tidak lagi memotong di sana. Potongan salinan sepanjang 376 pasang basa lalu tetap utuh, sedangkan alel biasa memberi potongan 201 dan 175. Orang dengan kedua alel menunjukkan ketiga pita. Profil DNA untuk mengenali orang juga memakai panjang: potongan dari banyak tempat pada DNA yang panjangnya berbeda antarorang dibandingkan. Dua orang bisa kebetulan sama di beberapa tempat, jadi profil sungguhan memakai sekitar 20 tempat dan menyebutkan seberapa besar peluang kecocokan kebetulan.',
        'Penyalinan membuat jejak yang sangat sedikit dapat dibaca. Pada setiap siklus jumlahnya berlipat dua, sehingga tabung yang mulai dengan DNA sepuluh kali lebih banyak mencapai jumlah yang sama sekitar 3,3 siklus lebih awal. Dengan cara inilah laboratorium mengetahui berapa banyak DNA, atau berapa banyak virus, di dalam sampel. Simulasi ini sebuah model: salinannya berlipat dua dengan sempurna sampai bahan penyusunnya menipis, sedangkan reaksi nyata menyalin sedikit lebih sedikit di setiap siklus. Pitanya digambar tajam; pada gel nyata DNA yang banyak memberi pita lebih tebal, dan potongan kecil menjadi kabur.',
      ],
    },
    figure: {
      caption: {
        en: 'Left: one PCR cycle doubles the DNA, so copies = 2ⁿ (1 → 2 → 4 → 8 …). Right: in a gel the negatively charged fragments move towards the positive electrode; distance travelled falls roughly linearly with log(size), so the ladder lets you size unknown bands.',
        id: 'Kiri: satu siklus PCR menggandakan DNA, sehingga salinan = 2ⁿ (1 → 2 → 4 → 8 …). Kanan: di dalam gel fragmen bermuatan negatif bergerak menuju elektrode positif; jarak tempuh turun hampir linear terhadap log(ukuran), sehingga tangga memungkinkanmu menaksir ukuran pita tak dikenal.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const sizes = [3000, 2000, 1500, 1000, 700, 500, 300, 200, 100];
        const dist = (bp) => 60 * (Math.log10(5000) - Math.log10(bp)) / (Math.log10(5000) - Math.log10(100));
        const Y = (bp) => 40 + dist(bp) * 2.6;
        const ladder = sizes.map((bp) => `<rect x="226" y="${Y(bp).toFixed(1)}" width="22" height="3" fill="#facc15"/><text x="222" y="${(Y(bp) + 4).toFixed(1)}" text-anchor="end" class="s">${bp}</text>`).join('');
        const sample = [1450, 780, 320].map((bp) => `<rect x="262" y="${Y(bp).toFixed(1)}" width="22" height="3" fill="#facc15"/>`).join('');
        const pts = sizes.map((bp) => `${(300 + Math.log10(bp) * 0).toFixed(0)}`).join('');
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('PCR doubling and gel electrophoresis', 'Penggandaan PCR dan elektroforesis gel')}">
  <style>text{font:10px system-ui,sans-serif;fill:currentColor}.s{font:8px system-ui,sans-serif;fill:currentColor;opacity:.85}.d{stroke-width:2.2;fill:none}</style>
  <text x="90" y="16" text-anchor="middle">${L('PCR: copies = 2ⁿ', 'PCR: salinan = 2ⁿ')}</text>
  <path d="M40 40 C50 34 60 46 70 40 S90 34 100 40 S120 46 130 40" class="d" stroke="#38bdf8"/>
  <path d="M40 46 C50 52 60 40 70 46 S90 52 100 46 S120 40 130 46" class="d" stroke="#ec4899"/>
  <text x="140" y="46" class="s">1</text>
  <text x="90" y="64" text-anchor="middle" class="s">${L('94 °C denature → 55 °C anneal primers → 72 °C extend', '94 °C denaturasi → 55 °C tempel primer → 72 °C perpanjang')}</text>
  <path d="M30 80 C40 74 50 86 60 80 S80 74 90 80" class="d" stroke="#38bdf8"/><path d="M30 86 C40 92 50 80 60 86 S80 92 90 86" class="d" stroke="#22c55e"/>
  <path d="M100 80 C110 74 120 86 130 80 S150 74 160 80" class="d" stroke="#22c55e"/><path d="M100 86 C110 92 120 80 130 86 S150 92 160 86" class="d" stroke="#ec4899"/>
  <text x="170" y="86" class="s">2</text>
  <text x="90" y="110" text-anchor="middle" class="s">4 · 8 · 16 · … · 2³⁰ ≈ 1,07 × 10⁹</text>
  <line x1="30" y1="200" x2="170" y2="200" stroke="currentColor" stroke-width="1" opacity=".6"/>
  <line x1="30" y1="200" x2="30" y2="125" stroke="currentColor" stroke-width="1" opacity=".6"/>
  <path d="M30 199 L44 198 L58 196 L72 192 L86 184 L100 168 L114 136 L124 126" fill="none" stroke="#facc15" stroke-width="2"/>
  <text x="100" y="215" text-anchor="middle" class="s">${L('cycle number', 'nomor siklus')}</text>
  <text x="26" y="130" text-anchor="end" class="s">2³⁰</text><text x="26" y="200" text-anchor="end" class="s">1</text>
  <text x="60" y="140" class="s">${L('copies (exponential)', 'salinan (eksponensial)')}</text>
  <rect x="210" y="30" width="130" height="190" rx="6" fill="#1e293b" stroke="currentColor" stroke-width="1" opacity=".9"/>
  <rect x="226" y="34" width="22" height="5" fill="#0b1220"/><rect x="262" y="34" width="22" height="5" fill="#0b1220"/>
  <text x="237" y="28" text-anchor="middle" class="s">${L('ladder', 'tangga')}</text><text x="273" y="28" text-anchor="middle" class="s">${L('sample', 'sampel')}</text>
  ${ladder}
  ${sample}
  <text x="300" y="44" class="s">− ${L('well', 'sumur')}</text>
  <text x="300" y="214" class="s">+ ${L('anode', 'anode')}</text>
  <path d="M310 60 L310 190" stroke="currentColor" stroke-width="1.2" marker-end="url(#ar)" opacity=".7"/>
  <text x="314" y="128" class="s" transform="rotate(90 314 128)">${L('d ∝ −log(size)', 'd ∝ −log(ukuran)')}</text>
  <defs><marker id="ar" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7 z" fill="currentColor"/></marker></defs>
  <text x="290" y="${(Y(320) + 4).toFixed(1)}" class="s">320 bp</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'PCR cycle: denature (94 °C) → anneal primers (55 °C) → extend with Taq polymerase (72 °C); each cycle doubles the DNA, so copies = 2ⁿ.',
        'Thirty cycles turn one molecule into about a billion copies, enough to analyse DNA from a single hair or drop of blood.',
        'DNA is negatively charged, so in a gel it moves towards the positive electrode; smaller fragments move faster through the agarose pores.',
        'Migration distance falls roughly linearly with log(fragment size); a DNA ladder of known sizes calibrates the gel so unknown bands can be sized.',
        'Distance also scales with voltage × time, so a run must be long enough to separate the bands but not so long that small fragments run off the gel.',
        'A DNA profile match means the same band pattern at every tested region; restriction enzymes or extra regions add discriminating power.',
      ],
      id: [
        'Siklus PCR: denaturasi (94 °C) → tempel primer (55 °C) → perpanjang dengan Taq polimerase (72 °C); tiap siklus menggandakan DNA, sehingga salinan = 2ⁿ.',
        'Tiga puluh siklus mengubah satu molekul menjadi sekitar satu miliar salinan, cukup untuk menganalisis DNA dari sehelai rambut atau setetes darah.',
        'DNA bermuatan negatif, sehingga di dalam gel bergerak menuju elektrode positif; fragmen lebih kecil bergerak lebih cepat melewati pori agarosa.',
        'Jarak migrasi turun hampir linear terhadap log(ukuran fragmen); tangga DNA berukuran diketahui mengalibrasi gel sehingga pita tak dikenal bisa ditaksir ukurannya.',
        'Jarak juga sebanding dengan tegangan × waktu, sehingga pemisahan harus cukup lama untuk memisahkan pita tetapi tidak sampai fragmen kecil keluar dari gel.',
        'Kecocokan profil DNA berarti pola pita yang sama pada setiap daerah yang diuji; enzim restriksi atau daerah tambahan menambah daya pembeda.',
      ],
    },
    vocabulary: {
      en: [
        ['PCR (polymerase chain reaction)', 'A cyclic laboratory method that copies a target DNA sequence exponentially using primers and a heat-stable polymerase.'],
        ['Primer', 'A short single-stranded DNA (about 20 bases) that binds to the start of the target and gives the polymerase a place to begin.'],
        ['Taq polymerase', 'A DNA polymerase from Thermus aquaticus that survives the 94 °C denaturation step.'],
        ['Agarose gel', 'A porous jelly through which DNA fragments are pulled by an electric field; smaller fragments pass more easily.'],
        ['DNA ladder', 'A mixture of fragments of known sizes run alongside samples to calibrate the gel.'],
        ['Base pair (bp)', 'The unit of DNA length; a 1000 bp fragment is 1 kb.'],
        ['Restriction enzyme', 'A bacterial enzyme that cuts DNA at a specific short sequence, for example EcoRI at GAATTC.'],
        ['DNA profile', 'The pattern of fragment sizes from highly variable regions of a person\'s DNA, used for identification.'],
      ],
      id: [
        ['PCR (reaksi berantai polimerase)', 'Metode laboratorium bersiklus yang menyalin urutan DNA target secara eksponensial memakai primer dan polimerase tahan panas.'],
        ['Primer', 'DNA untai tunggal pendek (sekitar 20 basa) yang menempel pada awal target dan memberi tempat mulai bagi polimerase.'],
        ['Taq polimerase', 'DNA polimerase dari Thermus aquaticus yang bertahan pada tahap denaturasi 94 °C.'],
        ['Gel agarosa', 'Jeli berpori yang dilewati fragmen DNA yang ditarik medan listrik; fragmen lebih kecil lewat lebih mudah.'],
        ['Tangga DNA', 'Campuran fragmen berukuran diketahui yang dijalankan di samping sampel untuk mengalibrasi gel.'],
        ['Pasangan basa (bp)', 'Satuan panjang DNA; fragmen 1000 bp adalah 1 kb.'],
        ['Enzim restriksi', 'Enzim bakteri yang memotong DNA pada urutan pendek tertentu, misalnya EcoRI pada GAATTC.'],
        ['Profil DNA', 'Pola ukuran fragmen dari daerah DNA seseorang yang sangat bervariasi, dipakai untuk identifikasi.'],
      ],
    },
    misconceptions: {
      en: [
        ['Larger DNA fragments move further because the field pulls them harder.', 'All fragments have the same charge per unit length, so the force per length is equal; large fragments move less because they are tangled by the gel pores. Small fragments travel furthest.'],
        ['Distance in a gel is proportional to fragment size.', 'It is roughly proportional to the logarithm of size: doubling the size does not halve the distance. That is why the ladder bands are unevenly spaced and a semi-log plot is used.'],
        ['Each PCR cycle adds the same number of copies.', 'Each cycle doubles the total: 1, 2, 4, 8 … The growth is exponential, which is why 30 cycles give about a billion copies rather than 30 or 60.'],
        ['Two samples with the same bands prove they come from the same person.', 'At a few regions different people can share a pattern by chance. Real profiling uses many regions and reports the probability of a chance match; the family in the sim shows it: father and mother have the same three bands.'],
      ],
      id: [
        ['Fragmen DNA yang lebih besar bergerak lebih jauh karena medan menariknya lebih kuat.', 'Semua fragmen memiliki muatan per satuan panjang yang sama, sehingga gaya per panjangnya setara; fragmen besar bergerak lebih sedikit karena tersangkut pori gel. Fragmen kecil bergerak paling jauh.'],
        ['Jarak dalam gel sebanding dengan ukuran fragmen.', 'Jarak kira-kira sebanding dengan logaritma ukuran: menggandakan ukuran tidak membagi dua jaraknya. Itulah sebabnya pita tangga berjarak tidak rata dan grafik semi-log dipakai.'],
        ['Setiap siklus PCR menambah jumlah salinan yang sama.', 'Setiap siklus menggandakan total: 1, 2, 4, 8 … Pertumbuhannya eksponensial, itulah sebabnya 30 siklus memberi sekitar satu miliar salinan, bukan 30 atau 60.'],
        ['Dua sampel dengan pita yang sama membuktikan berasal dari orang yang sama.', 'Pada beberapa daerah orang yang berbeda bisa kebetulan berpola sama. Profil sungguhan memakai banyak daerah dan melaporkan peluang kecocokan kebetulan; keluarga di simulasi menunjukkannya: ayah dan ibu punya tiga pita yang sama.'],
      ],
    },
    realWorld: {
      en: [
        'Forensic laboratories use PCR to amplify DNA from a single hair root or a few skin cells, then profile 20 or more variable regions to identify suspects or victims.',
        'PCR tests for viruses such as SARS-CoV-2 amplify a stretch of the viral genome; the cycle number at which the signal appears tells how much virus was present.',
        'Paternity tests compare a child\'s bands with those of both parents: every band in the child must come from one parent or the other.',
        'Restriction enzymes and gels are routine tools in genetic engineering for checking that a gene has been inserted into a plasmid correctly.',
        'Ancient-DNA studies have amplified and sequenced DNA from Neanderthal bones tens of thousands of years old.',
      ],
      id: [
        'Laboratorium forensik memakai PCR untuk memperbanyak DNA dari satu akar rambut atau beberapa sel kulit, lalu memprofilkan 20 atau lebih daerah variabel untuk mengidentifikasi tersangka atau korban.',
        'Tes PCR untuk virus seperti SARS-CoV-2 memperbanyak ruas genom virus; nomor siklus saat sinyal muncul menunjukkan seberapa banyak virus yang ada.',
        'Tes paternitas membandingkan pita anak dengan pita kedua orang tua: setiap pita pada anak harus berasal dari salah satu orang tua.',
        'Enzim restriksi dan gel adalah alat rutin rekayasa genetika untuk memeriksa bahwa sebuah gen telah disisipkan ke plasmid dengan benar.',
        'Studi DNA purba telah memperbanyak dan mengurutkan DNA dari tulang Neanderthal berumur puluhan ribu tahun.',
      ],
    },
    questions: {
      en: [
        { q: 'How many copies of a DNA target are produced from one molecule after 20 PCR cycles? How many more cycles are needed to pass one billion?', a: '2²⁰ = 1,048,576 copies (about a million). 2³⁰ ≈ 1.07 × 10⁹, so 10 more cycles are needed; each cycle doubles the total.' },
        { q: 'On a gel run at 100 V for 60 min the 1000 bp ladder band travelled 25 mm and the 100 bp band 60 mm. An unknown band travelled 42 mm. Estimate its size.', a: 'Distance is linear in log(size): 42 mm is (42 − 25)/(60 − 25) = 0.49 of the way from 1000 bp to 100 bp in log units, so log₁₀(size) = 3 − 0.49 = 2.51 and size ≈ 320 bp.' },
        { q: 'A piece of DNA from two people has the same length. After a restriction enzyme is added, one gives one band and the other gives two. Explain.', a: 'Pieces of equal length can differ in sequence. The enzyme cuts only where its short sequence occurs. The DNA with two bands has this sequence, the other has lost it, perhaps by a change of a single base.' },
      ],
      id: [
        { q: 'Berapa salinan target DNA yang dihasilkan dari satu molekul setelah 20 siklus PCR? Berapa siklus lagi yang diperlukan untuk melewati satu miliar?', a: '2²⁰ = 1.048.576 salinan (sekitar sejuta). 2³⁰ ≈ 1,07 × 10⁹, jadi diperlukan 10 siklus lagi; setiap siklus menggandakan total.' },
        { q: 'Pada gel yang dijalankan 100 V selama 60 menit, pita tangga 1000 bp bergerak 25 mm dan pita 100 bp 60 mm. Pita tak dikenal bergerak 42 mm. Taksir ukurannya.', a: 'Jarak linear terhadap log(ukuran): 42 mm adalah (42 − 25)/(60 − 25) = 0,49 bagian perjalanan dari 1000 bp ke 100 bp dalam satuan log, sehingga log₁₀(ukuran) = 3 − 0,49 = 2,51 dan ukuran ≈ 320 bp.' },
        { q: 'Sepotong DNA dari dua orang sama panjangnya. Setelah enzim restriksi diberikan, yang satu memberi satu pita dan yang lain dua pita. Jelaskan.', a: 'Potongan yang sama panjang dapat berbeda urutannya. Enzim hanya memotong di tempat urutan pendeknya berada. DNA dengan dua pita memiliki urutan itu, yang lain kehilangannya, mungkin karena perubahan satu basa.' },
      ],
    },
    quiz: {
      en: [
        { q: 'In the sim (2% agarose) the piece of 1,000 base pairs travels 28 mm and the piece of 100 travels 71 mm. Why not ten times as far?', options: [
          { text: 'The long piece is also pulled ten times as hard, but the pores hold it back', why: 'Pull and friction both grow with length. Only the pores make a difference between them.', right: true },
          { text: 'The short piece reached the end of the gel', why: 'The gel is 80 mm long.' },
          { text: 'Short pieces have no charge', why: 'Every piece is negative, otherwise it would stay in the well.' },
        ] },
        { q: 'With the enzyme a person shows three bands: 376, 201 and 175. Which alleles does this person have?', options: [
          { text: 'Two A', why: 'Then every piece would be cut, and 376 would be missing.' },
          { text: 'Two S', why: 'Then nothing would be cut: only 376.' },
          { text: 'One A and one S', why: 'A is cut into 201 and 175, S stays 376 long.', right: true },
        ] },
        { q: 'Two patients are tested for a virus. The signal appears at cycle 20 in one and at cycle 30 in the other. How much more virus did the first sample hold?', options: [
          { text: '10 times', why: 'Ten cycles are ten doublings, not ten more copies.' },
          { text: 'About 1,000 times', why: 'Ten doublings make 2¹⁰ = 1,024.', right: true },
          { text: '1.5 times', why: '30 divided by 20 says nothing about doublings.' },
        ] },
      ],
      id: [
        { q: 'Dalam simulasi (agarosa 2%) potongan 1.000 pasang basa menempuh 28 mm dan potongan 100 menempuh 71 mm. Mengapa tidak sepuluh kali lebih jauh?', options: [
          { text: 'Potongan panjang juga ditarik sepuluh kali lebih kuat, tetapi pori menahannya', why: 'Tarikan dan gesekan sama-sama bertambah dengan panjangnya. Hanya pori yang membuat keduanya berbeda.', right: true },
          { text: 'Potongan pendek sudah sampai di ujung gel', why: 'Panjang gelnya 80 mm.' },
          { text: 'Potongan pendek tidak bermuatan', why: 'Setiap potongan bermuatan negatif, jika tidak ia tetap di sumur.' },
        ] },
        { q: 'Dengan enzim, seseorang menunjukkan tiga pita: 376, 201, dan 175. Alel apa yang dimiliki orang ini?', options: [
          { text: 'Dua A', why: 'Jika begitu, setiap potongan terpotong, dan 376 tidak ada.' },
          { text: 'Dua S', why: 'Jika begitu, tidak ada yang terpotong: hanya 376.' },
          { text: 'Satu A dan satu S', why: 'A terpotong menjadi 201 dan 175, S tetap sepanjang 376.', right: true },
        ] },
        { q: 'Dua pasien dites untuk suatu virus. Sinyalnya muncul pada siklus 20 pada pasien pertama dan siklus 30 pada pasien kedua. Berapa kali lebih banyak virus di sampel pertama?', options: [
          { text: '10 kali', why: 'Sepuluh siklus berarti sepuluh kali berlipat dua, bukan sepuluh salinan lagi.' },
          { text: 'Sekitar 1.000 kali', why: 'Sepuluh kali berlipat dua menghasilkan 2¹⁰ = 1.024.', right: true },
          { text: '1,5 kali', why: '30 dibagi 20 tidak menyatakan banyaknya pelipatan.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils measure unknown lengths against a ladder and draw conclusions about a family and about a trace of DNA.',
        time: '80 minutes, or two lessons: gel first, copying second',
        before: 'Let some pupils walk through a crowd of others alone, others in chains of four holding hands. Who is through first?',
        during: 'Plot length on a logarithmic axis if you have such paper; otherwise read between neighbours on the curve. The family is invented; the test itself is real. Speak about people with sickle cell disease with respect.',
        after: 'Ask which mistakes a laboratory must fear when it can copy a single molecule, and how it can notice them (a tube without a sample).',
        answers: [
          '2%, 5 V/cm, 120 min. Ladder 100, 200, 300, 400, 500, 700, 1000, 1500, 3000: 71.2, 60.6, 52.8, 46.8, 42.1, 35.1, 28.2, 21.4, 12.8 mm.',
          'X: 25.0, 40.1 and 56.4 mm, that is about 1200, 550 and 250 base pairs. Answers within 10% are good.',
          'Half the time: half the distance. Double voltage: double the distance, so the short pieces run off the gel. 1%: all run further, and the long pieces are better apart.',
          '1% at 60 min: 201 and 175 lie at 47.8 and 48.5 mm and look like one band. 2% at 120 min: 60.5 and 62.9 mm, two bands. 376 lies at 48.1 mm.',
          'Father AS, mother AS, child 1 AA, child 2 SS. A third child could be AA, AS or SS (chances 1 : 2 : 1).',
          'First visible band: 1 molecule cycle 35, 10 cycle 32, 100 cycle 28, 1,000 cycle 25. Hair: cycle 26. Two cycles earlier than 100 molecules means four times as many: about 400 (between about 380 and 740 fits).',
          'Try this 1: 500 base pairs. Try this 2: father 3, mother 3, child 1 two, child 2 one. Try this 3: cycle 35 and cycle 25.',
        ],
        listen: '“The big pieces are too heavy.” Weight plays no part here; the pores do.',
        oneDevice: 'Project the finished gel, let every pair read the bands with a ruler on the wall or on a printed picture, and compare the results.',
      },
      id: {
        goal: 'Siswa mengukur panjang yang belum diketahui terhadap tangga dan menarik kesimpulan tentang sebuah keluarga dan tentang jejak DNA.',
        time: '80 menit, atau dua pelajaran: gel dahulu, lalu penyalinan',
        before: 'Minta beberapa siswa berjalan melewati kerumunan sendirian, yang lain bergandengan berempat. Siapa yang lebih dulu sampai?',
        during: 'Gambar panjang pada sumbu logaritmik jika ada kertasnya; jika tidak, baca di antara dua titik yang bersebelahan pada kurva. Keluarganya rekaan; tesnya nyata. Bicarakan penderita penyakit sel sabit dengan hormat.',
        after: 'Tanyakan kesalahan apa yang harus diwaspadai laboratorium yang dapat menyalin satu molekul saja, dan bagaimana mengetahuinya (tabung tanpa sampel).',
        answers: [
          '2%, 5 V/cm, 120 menit. Tangga 100, 200, 300, 400, 500, 700, 1000, 1500, 3000: 71,2; 60,6; 52,8; 46,8; 42,1; 35,1; 28,2; 21,4; 12,8 mm.',
          'X: 25,0; 40,1; dan 56,4 mm, yaitu sekitar 1200, 550, dan 250 pasang basa. Jawaban dalam rentang 10% sudah baik.',
          'Setengah waktu: setengah jarak. Dua kali tegangan: dua kali jarak, sehingga potongan pendek keluar dari gel. 1%: semua berjalan lebih jauh, dan potongan panjang lebih terpisah.',
          '1% pada 60 menit: 201 dan 175 berada di 47,8 dan 48,5 mm dan tampak seperti satu pita. 2% pada 120 menit: 60,5 dan 62,9 mm, dua pita. 376 berada di 48,1 mm.',
          'Ayah AS, ibu AS, anak 1 AA, anak 2 SS. Anak ketiga bisa AA, AS, atau SS (peluang 1 : 2 : 1).',
          'Pita pertama yang terlihat: 1 molekul siklus 35, 10 siklus 32, 100 siklus 28, 1.000 siklus 25. Rambut: siklus 26. Dua siklus lebih awal daripada 100 molekul berarti empat kali lebih banyak: sekitar 400 (antara sekitar 380 dan 740 masih cocok).',
          'Coba ini 1: 500 pasang basa. Coba ini 2: ayah 3, ibu 3, anak 1 dua, anak 2 satu. Coba ini 3: siklus 35 dan siklus 25.',
        ],
        listen: '“Potongan besar terlalu berat.” Berat tidak berperan di sini; pori yang berperan.',
        oneDevice: 'Proyeksikan gel yang sudah selesai, minta setiap pasangan membaca pita dengan penggaris di dinding atau pada gambar cetak, lalu bandingkan hasilnya.',
      },
    },
  },
};
