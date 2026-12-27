// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Count alleles in a population and predict the genotypes with p², 2pq and q².',
      'Recognise from counted people that a population does not mix or that selection is at work.',
      'Show that chance changes small populations much more than large ones.',
      'Explain with numbers why the sickle cell allele stays common where there is malaria.',
    ],
    id: [
      'Menghitung alel dalam populasi dan meramalkan genotipe dengan p², 2pq, dan q².',
      'Mengenali dari orang yang dihitung bahwa suatu populasi tidak bercampur atau bahwa seleksi sedang bekerja.',
      'Menunjukkan bahwa kebetulan mengubah populasi kecil jauh lebih banyak daripada populasi besar.',
      'Menjelaskan dengan angka mengapa alel sel sabit tetap umum di tempat yang ada malaria.',
    ],
  },
  tryThis: {
    en: [
      'Valley A: set p to 0.6. Do the expected numbers match the counted ones?',
      'Ten islands, p = 0.5, generation 100: compare 10 people with 1,000 people. On how many islands has an allele been lost?',
      'Selection with 0.88, 1 and 0.14: start at p = 0.10 and at p = 0.99. Where does p stand after 100 generations?',
    ],
    id: [
      'Lembah A: atur p ke 0,6. Apakah jumlah yang diharapkan sama dengan yang dihitung?',
      'Sepuluh pulau, p = 0,5, generasi 100: bandingkan 10 orang dengan 1.000 orang. Di berapa pulau satu alel telah hilang?',
      'Seleksi dengan 0,88; 1; dan 0,14: mulai dari p = 0,10 dan dari p = 0,99. Di mana p setelah 100 generasi?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'Consider one gene with two alleles, A and a, in a population of diploid organisms. If a fraction p of all gene copies are A and q = 1 − p are a, and individuals mate at random, then an offspring receives an A from each parent with probability p × p = p². The chance of being Aa is 2pq (A from the mother and a from the father, or the reverse) and aa is q². The Hardy-Weinberg principle says that in a large population with random mating and no selection, mutation or migration, the allele frequencies p and q never change, and the genotype frequencies settle at p², 2pq and q² after a single generation. It is the "nothing is happening" baseline against which evolutionary change is measured.',
        'Chance changes p too. A child gets one of the two alleles of each parent, like the toss of a coin. In a small population a run of luck shifts p noticeably from one generation to the next. This is genetic drift. The smaller the population, the larger the steps, and sooner or later one allele is lost and the other is fixed. In the sim ten islands start alike, and no allele has an advantage. With 10 people on each island nearly all islands have lost one allele after 100 generations; with 1,000 people hardly any. Nobody can say in advance which allele will win, but the average of many islands stays near the start.',
        'Selection changes p in a direction. The three sliders say how many children people of each kind have, compared with the best one. If only aa has a disadvantage, a becomes rarer, fast at first and then very slowly, because most a alleles then sit in Aa people, where they do no harm. If Aa does best, both alleles stay. Haemoglobin is the famous case: people with SS often died young of sickle cell disease, people with AA more often of malaria, and AS people were partly protected from malaria and seldom ill. Counts of 12,387 adults in Nigeria give 0.88, 1 and 0.14 for AA, AS and SS, and with these numbers p settles at about 0.88, just the value that was counted.',
        'The model is simple on purpose. There is no mutation and nobody moves in or out, the generations do not overlap, and men and women are not told apart. The numbers from Nigeria compare adults with the genotypes expected at birth; they were counted long ago, when few children with sickle cell disease were treated. Today, with treatment, many people with SS grow old. Valley A and B are invented examples with round numbers. In the sim the counts may be compared by eye; a statistical test would tell whether a small difference could be mere chance.',
      ],
      id: [
        'Bayangkan satu gen dengan dua alel, A dan a, dalam populasi organisme diploid. Jika sebagian p dari semua salinan gen adalah A dan q = 1 − p adalah a, dan individu kawin secara acak, maka seorang anak menerima A dari kedua orang tuanya dengan peluang p × p = p². Peluang bergenotipe Aa adalah 2pq (A dari ibu dan a dari ayah, atau sebaliknya) dan aa adalah q². Prinsip Hardy-Weinberg menyatakan bahwa dalam populasi besar dengan perkawinan acak tanpa seleksi, mutasi, atau migrasi, frekuensi alel p dan q tidak pernah berubah, dan frekuensi genotipe menetap pada p², 2pq, dan q² hanya dalam satu generasi. Inilah garis dasar "tidak terjadi apa-apa" yang menjadi pembanding bagi perubahan evolusi.',
        'Kebetulan juga mengubah p. Seorang anak mendapat salah satu dari dua alel setiap orang tua, seperti lemparan koin. Dalam populasi kecil, keberuntungan berturut-turut menggeser p cukup jauh dari satu generasi ke generasi berikutnya. Inilah hanyutan genetik. Makin kecil populasinya, makin besar langkahnya, dan cepat atau lambat satu alel hilang dan yang lain menetap sendirian. Dalam simulasi, sepuluh pulau berawal sama, dan tidak ada alel yang unggul. Dengan 10 orang di tiap pulau, hampir semua pulau kehilangan satu alel setelah 100 generasi; dengan 1.000 orang hampir tidak ada. Tidak ada yang tahu sebelumnya alel mana yang menang, tetapi rata-rata banyak pulau tetap dekat dengan nilai awal.',
        'Seleksi mengubah p ke satu arah. Ketiga penggeser menyatakan berapa anak yang dimiliki orang dari tiap jenis dibandingkan dengan yang terbaik. Jika hanya aa yang dirugikan, a menjadi makin langka, mula-mula cepat lalu sangat lambat, karena sebagian besar alel a kemudian berada pada orang Aa, tempat alel itu tidak merugikan. Jika Aa yang terbaik, kedua alel bertahan. Hemoglobin adalah contoh yang terkenal: orang SS sering meninggal muda karena penyakit sel sabit, orang AA lebih sering karena malaria, sedangkan orang AS sebagian terlindung dari malaria dan jarang sakit. Penghitungan 12.387 orang dewasa di Nigeria memberi 0,88; 1; dan 0,14 untuk AA, AS, dan SS, dan dengan angka ini p menetap di sekitar 0,88, tepat nilai yang dihitung.',
        'Model ini sengaja dibuat sederhana. Tidak ada mutasi, tidak ada yang pindah masuk atau keluar, generasi tidak tumpang tindih, dan laki-laki serta perempuan tidak dibedakan. Angka dari Nigeria membandingkan orang dewasa dengan genotipe yang diharapkan saat lahir; penghitungannya sudah lama, ketika hanya sedikit anak dengan penyakit sel sabit yang mendapat pengobatan. Kini, dengan pengobatan, banyak orang SS mencapai usia tua. Lembah A dan B adalah contoh rekaan dengan angka bulat. Dalam simulasi jumlahnya cukup dibandingkan dengan mata; uji statistik akan menunjukkan apakah perbedaan kecil bisa saja hanya kebetulan.',
      ],
    },
    figure: {
      caption: {
        en: 'Random union of gametes drawn as areas: a square of side 1 split at p gives AA = p², Aa = 2pq (two rectangles) and aa = q². Shown for p = 0.7: 0.49, 0.42 and 0.09.',
        id: 'Penggabungan acak gamet digambar sebagai luas: bujur sangkar bersisi 1 yang dibagi pada p menghasilkan AA = p², Aa = 2pq (dua persegi panjang), dan aa = q². Ditampilkan untuk p = 0,7: 0,49, 0,42, dan 0,09.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const d = lang === 'id' ? ',' : '.'; // decimal separator
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Hardy-Weinberg genotype frequencies as areas', 'Frekuensi genotipe Hardy-Weinberg sebagai luas')}">
  <style>text{font:12px system-ui,sans-serif;fill:currentColor}.m{fill:none;stroke:currentColor;stroke-width:1.2;opacity:.45}.s{font-size:10px;opacity:.75}.b{font-weight:600}</style>
  <rect x="40" y="40" width="112" height="112" fill="#3b82f6" fill-opacity=".45"/>
  <rect x="152" y="40" width="48" height="112" fill="#8b5cf6" fill-opacity=".45"/>
  <rect x="40" y="152" width="112" height="48" fill="#8b5cf6" fill-opacity=".45"/>
  <rect x="152" y="152" width="48" height="48" fill="#ef4444" fill-opacity=".45"/>
  <rect x="40" y="40" width="160" height="160" class="m"/>
  <line x1="152" y1="40" x2="152" y2="200" class="m"/>
  <line x1="40" y1="152" x2="200" y2="152" class="m"/>
  <text x="80" y="92" class="b">AA</text><text x="76" y="108" class="s">p² = 0${d}49</text>
  <text x="166" y="92" class="b">Aa</text><text x="160" y="108" class="s">pq</text>
  <text x="80" y="172" class="b">Aa</text><text x="76" y="188" class="s">pq</text>
  <text x="166" y="172" class="b">aa</text><text x="160" y="188" class="s">q²</text>
  <text x="80" y="30" class="s">A (p = 0${d}7)</text>
  <text x="158" y="30" class="s">a (q = 0${d}3)</text>
  <text x="48" y="216" class="s">${L('gametes from one parent', 'gamet dari satu induk')}</text>
  <text x="14" y="200" class="s" transform="rotate(-90 14 200)">${L('gametes from the other parent', 'gamet dari induk lain')}</text>
  <text x="222" y="60" class="b">p + q = 1</text>
  <text x="222" y="84" class="b">p² + 2pq + q² = 1</text>
  <text x="222" y="116" fill="#3b82f6">AA = p² = 0${d}49</text>
  <text x="222" y="136" fill="#8b5cf6">Aa = 2pq = 0${d}42</text>
  <text x="222" y="156" fill="#ef4444">aa = q² = 0${d}09</text>
  <text x="222" y="186" class="s">${L('p next generation', 'p generasi berikut')}</text>
  <text x="222" y="200" class="s">= p² + ½·2pq = p</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Hardy-Weinberg is a null model: if nothing acts on a gene, p and q stay constant and genotypes sit at p², 2pq, q².',
        'Dominance says nothing about frequency; a dominant allele does not spread just because it is dominant.',
        'Genetic drift is sampling error in a finite population; its strength scales roughly with 1/N, so small populations fix or lose alleles quickly.',
        'Selection against a recessive phenotype slows down as q shrinks, because rare recessive alleles hide in heterozygotes.',
        'Heterozygote advantage maintains both alleles at a stable intermediate frequency.',
      ],
      id: [
        'Hardy-Weinberg adalah model nol: jika tidak ada yang bekerja pada suatu gen, p dan q tetap konstan dan genotipe berada pada p², 2pq, q².',
        'Dominansi tidak mengatakan apa pun tentang frekuensi; alel dominan tidak menyebar hanya karena ia dominan.',
        'Hanyutan genetik adalah galat pencuplikan pada populasi terbatas; kekuatannya kira-kira sebanding dengan 1/N, sehingga populasi kecil cepat memfiksasi atau kehilangan alel.',
        'Seleksi terhadap fenotipe resesif melambat ketika q mengecil, karena alel resesif yang langka bersembunyi di dalam heterozigot.',
        'Keunggulan heterozigot mempertahankan kedua alel pada frekuensi tengah yang stabil.',
      ],
    },
    vocabulary: {
      en: [
        ['Allele frequency (p, q)', 'The fraction of all gene copies in a population that are a particular allele; p + q = 1 for two alleles.'],
        ['Genotype frequency', 'The fraction of individuals that are AA, Aa or aa; under Hardy-Weinberg these are p², 2pq and q².'],
        ['Random mating', 'Every individual is equally likely to mate with any other, so gametes combine at random.'],
        ['Genetic drift', 'Random change in allele frequency from one generation to the next caused by chance sampling in a finite population.'],
        ['Fixation', 'An allele reaching a frequency of 1, so that every individual carries only that allele.'],
        ['Relative fitness', 'The average reproductive contribution of a genotype compared with a reference genotype set to 1.'],
        ['Heterozygote advantage', 'A situation in which Aa individuals have higher fitness than both AA and aa, which keeps both alleles in the population.'],
        ['Null model', 'A baseline that describes what happens when no process of interest is acting; deviations from it reveal that something is acting.'],
      ],
      id: [
        ['Frekuensi alel (p, q)', 'Bagian dari seluruh salinan gen dalam populasi yang berupa alel tertentu; p + q = 1 untuk dua alel.'],
        ['Frekuensi genotipe', 'Bagian individu yang bergenotipe AA, Aa, atau aa; menurut Hardy-Weinberg nilainya p², 2pq, dan q².'],
        ['Perkawinan acak', 'Setiap individu berpeluang sama untuk kawin dengan individu mana pun, sehingga gamet bergabung secara acak.'],
        ['Hanyutan genetik', 'Perubahan acak frekuensi alel dari satu generasi ke generasi berikutnya akibat pencuplikan kebetulan pada populasi terbatas.'],
        ['Fiksasi', 'Suatu alel mencapai frekuensi 1, sehingga setiap individu hanya membawa alel itu.'],
        ['Kebugaran relatif', 'Rata-rata sumbangan reproduksi suatu genotipe dibandingkan genotipe acuan yang diberi nilai 1.'],
        ['Keunggulan heterozigot', 'Keadaan ketika individu Aa memiliki kebugaran lebih tinggi daripada AA maupun aa, sehingga kedua alel tetap bertahan dalam populasi.'],
        ['Model nol', 'Garis dasar yang menggambarkan apa yang terjadi jika tidak ada proses yang bekerja; penyimpangan darinya menunjukkan ada sesuatu yang bekerja.'],
      ],
    },
    misconceptions: {
      en: [
        ['Dominant alleles become more common over the generations simply because they are dominant.', 'Dominance only describes which phenotype a heterozygote shows. Start the islands of 1,000 people at p = 0.2: the average of the ten islands stays near 0.2 for 100 generations.'],
        ['Selection will quickly eliminate a harmful recessive allele.', 'It removes it quickly only while q is large. Once q is small, nearly all a alleles sit in Aa carriers with normal fitness, so the decline becomes extremely slow; q² = 0.01 means only 1 in 100 individuals is exposed to selection while 18 in 100 carry the allele.'],
        ['Genetic drift only happens in tiny populations.', 'Drift happens in every finite population; it is just weaker in large ones. With 1,000 people the lines still wander, but in 100 generations hardly any island loses an allele.'],
        ['A population in Hardy-Weinberg equilibrium is not evolving, so Hardy-Weinberg is useless for studying evolution.', 'Its value is as a yardstick. When observed genotype frequencies differ from p², 2pq, q², or when p changes over time, one of the assumptions is being violated, and that points to selection, drift, migration, mutation or non-random mating.'],
      ],
      id: [
        ['Alel dominan menjadi lebih umum dari generasi ke generasi hanya karena ia dominan.', 'Dominansi hanya menggambarkan fenotipe mana yang ditampilkan heterozigot. Mulai pulau berisi 1.000 orang dari p = 0,2: rata-rata sepuluh pulau tetap di dekat 0,2 selama 100 generasi.'],
        ['Seleksi akan cepat melenyapkan alel resesif yang merugikan.', 'Seleksi menyingkirkannya dengan cepat hanya selama q besar. Setelah q kecil, hampir semua alel a berada pada pembawa Aa yang kebugarannya normal, sehingga penurunannya menjadi sangat lambat; q² = 0,01 berarti hanya 1 dari 100 individu yang terpapar seleksi, sementara 18 dari 100 membawa alel itu.'],
        ['Hanyutan genetik hanya terjadi pada populasi yang sangat kecil.', 'Hanyutan terjadi pada setiap populasi terbatas; hanya saja lebih lemah pada populasi besar. Dengan 1.000 orang garisnya tetap bergeser, tetapi dalam 100 generasi hampir tidak ada pulau yang kehilangan alel.'],
        ['Populasi dalam kesetimbangan Hardy-Weinberg tidak berevolusi, jadi Hardy-Weinberg tidak berguna untuk mempelajari evolusi.', 'Nilainya adalah sebagai tolok ukur. Ketika frekuensi genotipe yang diamati berbeda dari p², 2pq, q², atau ketika p berubah seiring waktu, salah satu asumsinya dilanggar, dan itu menunjuk pada seleksi, hanyutan, migrasi, mutasi, atau perkawinan tak acak.'],
      ],
    },
    realWorld: {
      en: [
        'Cystic fibrosis affects about 1 in 2,500 newborns of European ancestry; from q² = 1/2500, q ≈ 0.02 and the carrier frequency 2pq ≈ 0.04, so about 1 person in 25 carries the allele without knowing it.',
        'The sickle-cell allele stays common in regions with malaria because heterozygotes are partly protected from malaria while having few symptoms: heterozygote advantage in action.',
        'Island and zoo populations lose genetic variety through drift and founder effects; conservation programmes exchange individuals between populations to counter this.',
        'Forensic DNA matching uses Hardy-Weinberg proportions to calculate how rare a particular genotype combination is in the population.',
      ],
      id: [
        'Fibrosis kistik menyerang sekitar 1 dari 2.500 bayi baru lahir keturunan Eropa; dari q² = 1/2500, q ≈ 0,02 dan frekuensi pembawa 2pq ≈ 0,04, sehingga sekitar 1 dari 25 orang membawa alel itu tanpa menyadarinya.',
        'Alel sel sabit tetap umum di daerah bermalaria karena heterozigot sebagian terlindung dari malaria dengan gejala yang ringan: keunggulan heterozigot dalam praktik.',
        'Populasi di pulau dan di kebun binatang kehilangan keragaman genetik lewat hanyutan dan efek pendiri; program konservasi menukar individu antarpopulasi untuk melawannya.',
        'Pencocokan DNA forensik memakai proporsi Hardy-Weinberg untuk menghitung seberapa langka kombinasi genotipe tertentu dalam populasi.',
      ],
    },
    questions: {
      en: [
        { q: 'In a population in Hardy-Weinberg equilibrium, 9% of individuals show the recessive phenotype aa. What are q, p, and the frequency of heterozygotes?', a: 'q² = 0.09 so q = 0.3 and p = 0.7. Heterozygotes are 2pq = 2 × 0.7 × 0.3 = 0.42, so 42% of the population carries one copy of a, far more than the 9% who show the trait.' },
        { q: 'Only aa has fewer children (0.5); AA and Aa stay at 1. Why does p rise quickly at first and then almost stop rising?', a: 'Selection only "sees" the a allele in aa individuals, whose frequency is q². When q is 0.5, a quarter of the population is aa and selection is strong. When q has fallen to 0.1, only 1% of individuals are aa while 18% are Aa carriers that reproduce normally, so the allele is removed very slowly.' },
        { q: 'On an island of 10 people without selection, p usually ends at exactly 0 or 1 within a few dozen generations. Why, and will it ever move again?', a: 'With only 20 gene copies, random sampling makes p jump by large steps each generation, so it soon hits 0 or 1 by chance. That is drift leading to fixation. In this model there is no mutation or migration, so once an allele is lost it never returns, and p stays fixed.' },
      ],
      id: [
        { q: 'Dalam populasi yang berada dalam kesetimbangan Hardy-Weinberg, 9% individu menunjukkan fenotipe resesif aa. Berapa q, p, dan frekuensi heterozigotnya?', a: 'q² = 0,09 sehingga q = 0,3 dan p = 0,7. Heterozigot adalah 2pq = 2 × 0,7 × 0,3 = 0,42, jadi 42% populasi membawa satu salinan a, jauh lebih banyak daripada 9% yang menampakkan sifat itu.' },
        { q: 'Hanya aa yang punya lebih sedikit anak (0,5); AA dan Aa tetap 1. Mengapa p naik cepat di awal lalu hampir berhenti naik?', a: 'Seleksi hanya "melihat" alel a pada individu aa, yang frekuensinya q². Saat q = 0,5, seperempat populasi adalah aa dan seleksi kuat. Saat q sudah turun ke 0,1, hanya 1% individu yang aa sedangkan 18% adalah pembawa Aa yang bereproduksi normal, sehingga alel itu disingkirkan sangat lambat.' },
        { q: 'Di pulau berisi 10 orang tanpa seleksi, p biasanya berakhir tepat di 0 atau 1 dalam beberapa puluh generasi. Mengapa, dan apakah p akan bergerak lagi?', a: 'Dengan hanya 20 salinan gen, pencuplikan acak membuat p melompat dengan langkah besar setiap generasi, sehingga cepat menyentuh 0 atau 1 secara kebetulan. Itulah hanyutan yang berujung pada fiksasi. Dalam model ini tidak ada mutasi atau migrasi, sehingga alel yang sudah hilang tidak pernah kembali, dan p tetap terfiksasi.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Valley A and valley B both have p = 0.6, but B has only 300 Aa people instead of 480. A road now joins the two villages of B, and all marry freely. What will the children look like?', options: [
          { text: 'As in valley A: 36% AA, 48% Aa, 16% aa', why: 'One generation of free mixing is enough, and p stays 0.6.', right: true },
          { text: 'Still 30% Aa, because p has not changed', why: 'The same p can go with different mixtures. Who marries whom matters.' },
          { text: 'Half AA and half aa', why: 'That would need parents who never mix at all.' },
        ] },
        { q: 'In a place without malaria, the share of the S allele falls from 0.12 to 0.034 in the first 25 generations, but only from 0.020 to 0.011 between generation 50 and 100. Why so slowly?', options: [
          { text: 'Selection has stopped', why: 'People with SS still have fewer children. There are just very few of them.' },
          { text: 'New S alleles arise by mutation', why: 'This model has no mutation.' },
          { text: 'Nearly all S alleles are now in AS people, who have no disadvantage', why: 'At q = 0.02 only 4 in 10,000 newborns are SS.', right: true },
        ] },
        { q: 'A recessive condition shows in 1 of 10,000 people. About how many people carry one copy without showing it?', options: [
          { text: '2 of 10,000', why: 'Do not double the people. First take the square root: q = 0.01.' },
          { text: '1 of 50', why: 'q = 0.01, and 2pq = 2 × 0.99 × 0.01, about 0.02.', right: true },
          { text: '1 of 100', why: 'That is q, the share of the alleles. Each person has two of them.' },
        ] },
      ],
      id: [
        { q: 'Lembah A dan lembah B sama-sama punya p = 0,6, tetapi di B hanya ada 300 orang Aa, bukan 480. Kini sebuah jalan menghubungkan kedua desa di B, dan semuanya bebas menikah. Bagaimana genotipe anak-anaknya?', options: [
          { text: 'Seperti di lembah A: 36% AA, 48% Aa, 16% aa', why: 'Satu generasi percampuran bebas sudah cukup, dan p tetap 0,6.', right: true },
          { text: 'Tetap 30% Aa, karena p tidak berubah', why: 'p yang sama dapat disertai campuran yang berbeda. Siapa menikah dengan siapa ikut menentukan.' },
          { text: 'Separuh AA dan separuh aa', why: 'Itu memerlukan orang tua yang sama sekali tidak pernah bercampur.' },
        ] },
        { q: 'Di tempat tanpa malaria, bagian alel S turun dari 0,12 menjadi 0,034 dalam 25 generasi pertama, tetapi hanya dari 0,020 menjadi 0,011 antara generasi 50 dan 100. Mengapa begitu lambat?', options: [
          { text: 'Seleksinya sudah berhenti', why: 'Orang SS tetap punya lebih sedikit anak. Hanya saja jumlahnya sangat sedikit.' },
          { text: 'Alel S baru muncul karena mutasi', why: 'Model ini tidak punya mutasi.' },
          { text: 'Hampir semua alel S kini ada pada orang AS, yang tidak dirugikan', why: 'Pada q = 0,02 hanya 4 dari 10.000 bayi yang SS.', right: true },
        ] },
        { q: 'Suatu kondisi resesif tampak pada 1 dari 10.000 orang. Kira-kira berapa orang yang membawa satu salinan tanpa menunjukkannya?', options: [
          { text: '2 dari 10.000', why: 'Jangan gandakan orangnya. Ambil dulu akarnya: q = 0,01.' },
          { text: '1 dari 50', why: 'q = 0,01, dan 2pq = 2 × 0,99 × 0,01, sekitar 0,02.', right: true },
          { text: '1 dari 100', why: 'Itu q, bagian alelnya. Setiap orang punya dua alel.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils use p², 2pq and q² as a measuring stick: a difference tells that something is going on.',
        time: '80 minutes; the calculation for Nigeria takes 15 minutes',
        before: 'Give every pupil two cards, A or a. Everybody meets a random partner, both hand over one card face down, and the class counts the “children”.',
        during: 'Let groups use different repeat numbers for the islands and collect the results on the board: single islands differ, the averages hardly do.',
        after: 'Discuss why people with sickle cell disease live also where there has been no malaria for a long time.',
        answers: [
          'Valley A: p = (720 + 480) / 2000 = 0.6. Expected 360, 480, 160: a perfect fit.',
          'Valley B: p = (900 + 300) / 2000 = 0.6 as well, but Aa 300 instead of 480. The two villages do not mix.',
          'Nigeria: p = 21,723 / 24,774 = 0.877. Expected 9,527, 2,672, 187. Counted by expected: 0.98, 1.12, 0.15; divided by 1.12: 0.88, 1 and 0.14. AS survived best.',
          'Islands, p = 0.5, repeat 1, generation 100. 10 people: one allele lost on all 10 islands. 100 people: on 1 island, p from 0.00 to 0.91. 1,000 people: on none, p from 0.34 to 0.71.',
          'With 0.88, 1 and 0.14 p ends at 0.878 from both starts: the same as counted in Nigeria.',
          'Without malaria: p = 0.880, 0.966, 0.980, 0.989 at generation 0, 25, 50, 100.',
          'Try this 1: yes. Try this 2: 10 and 0 with repeat 1. Try this 3: 0.878 both times.',
        ],
        listen: '“The dominant allele wins.” Dominant only means that it shows in Aa people. It is not more common for that.',
        oneDevice: 'Play the ten islands and stop at generation 20. Every group picks an island and bets on its end. Then play on.',
      },
      id: {
        goal: 'Siswa memakai p², 2pq, dan q² sebagai tolok ukur: perbedaan menandakan ada sesuatu yang terjadi.',
        time: '80 menit; perhitungan untuk Nigeria memakan 15 menit',
        before: 'Beri setiap siswa dua kartu, A atau a. Setiap orang menemui pasangan acak, keduanya menyerahkan satu kartu tertutup, lalu kelas menghitung “anak-anaknya”.',
        during: 'Minta kelompok memakai nomor ulangan yang berbeda untuk pulau dan kumpulkan hasilnya di papan tulis: setiap pulau berbeda, rata-ratanya hampir tidak.',
        after: 'Diskusikan mengapa penderita penyakit sel sabit juga ada di tempat yang sudah lama tidak ada malaria.',
        answers: [
          'Lembah A: p = (720 + 480) / 2000 = 0,6. Diharapkan 360, 480, 160: cocok sempurna.',
          'Lembah B: p = (900 + 300) / 2000 = 0,6 juga, tetapi Aa 300, bukan 480. Kedua desanya tidak bercampur.',
          'Nigeria: p = 21.723 / 24.774 = 0,877. Diharapkan 9.527; 2.672; 187. Dihitung dibagi diharapkan: 0,98; 1,12; 0,15; dibagi 1,12: 0,88; 1; dan 0,14. AS paling banyak bertahan hidup.',
          'Pulau, p = 0,5, ulangan 1, generasi 100. 10 orang: satu alel hilang di semua 10 pulau. 100 orang: di 1 pulau, p dari 0,00 sampai 0,91. 1.000 orang: tidak ada, p dari 0,34 sampai 0,71.',
          'Dengan 0,88; 1; dan 0,14 p berakhir di 0,878 dari kedua awal: sama dengan yang dihitung di Nigeria.',
          'Tanpa malaria: p = 0,880; 0,966; 0,980; 0,989 pada generasi 0, 25, 50, 100.',
          'Coba ini 1: ya. Coba ini 2: 10 dan 0 dengan ulangan 1. Coba ini 3: 0,878 pada keduanya.',
        ],
        listen: '“Alel dominan akan menang.” Dominan hanya berarti tampak pada orang Aa. Alel itu tidak menjadi lebih umum karenanya.',
        oneDevice: 'Putar film sepuluh pulau dan berhenti di generasi 20. Setiap kelompok memilih satu pulau dan menebak akhirnya. Lalu lanjutkan.',
      },
    },
  },
};
