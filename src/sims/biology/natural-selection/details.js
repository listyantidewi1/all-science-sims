// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Explain adaptation by inherited variation, selection and reproduction, without saying that animals want or need to change.',
      'Show how the kind of offspring decides whether a population can follow a change of its environment.',
      'Distinguish chance (genetic drift) from selection by repeating an experiment with small and large populations.',
    ],
    id: [
      'Menjelaskan adaptasi dengan variasi yang diwariskan, seleksi, dan reproduksi, tanpa mengatakan bahwa hewan ingin atau butuh berubah.',
      'Menunjukkan bagaimana keragaman keturunan menentukan apakah suatu populasi dapat mengikuti perubahan lingkungannya.',
      'Membedakan kebetulan (hanyut genetik) dari seleksi dengan mengulang percobaan pada populasi kecil dan besar.',
    ],
  },
  tryThis: {
    en: [
      'Light sand, 200 beetles, repeat 1: in which generation does the mean first fall below 35?',
      'Light sand, 20 beetles, young exactly like the parent, repeat 1: in which generation do all beetles have the same colour?',
      'Compare the bars for “almost like the parent” and “often different” in generation 40 on sand. Which population fits better, and which is more varied?',
    ],
    id: [
      'Pasir terang, 200 kumbang, ulangan 1: pada generasi berapa rata-ratanya pertama kali di bawah 35?',
      'Pasir terang, 20 kumbang, anak persis seperti induknya, ulangan 1: pada generasi berapa semua kumbang berwarna sama?',
      'Bandingkan batang untuk “hampir seperti induknya” dan “sering berbeda” pada generasi 40 di pasir. Populasi mana yang lebih cocok, dan mana yang lebih beragam?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'Natural selection needs only three ingredients: individuals vary, the variation is inherited, and some variants survive and reproduce more than others. Nobody plans the outcome. In this sim every beetle has a darkness between 0 (white) and 100 (black), which it inherits from its parent. The ground has a darkness too. Birds find a beetle more easily the more it stands out, so beetles that differ much from the ground are eaten more often and leave no young. Over the generations the colour of the whole population moves toward the ground, even though no beetle ever changes its colour.',
        'In every generation birds catch half of the beetles. A beetle that differs from the ground by 15 steps is caught twice as easily as one that matches, by 30 steps five times as easily. Each survivor then has two young, and the number of beetles is the same again. The young resemble their parent, but not always exactly: the difference is random and goes in both directions. The mean darkness changes fast while the population fits badly, because then the birds make a great difference, and slowly when it fits well.',
        'Without birds, half of the beetles die by chance, whatever their colour. Which colours remain is then pure luck. This is genetic drift. In a group of 20 the mean ends far from where it began, and in another direction in every repeat; in a group of 200 it moves less. With birds, variation among the young plays two roles. It supplies the new colours that selection needs, for example when lava buries the sand. But it also keeps producing beetles that do not fit, so a varied population never matches the ground perfectly.',
        'The model is deliberately stripped down. Every beetle has one parent, so nothing is mixed; there are no genes with two alleles and no dominance. Darkness is a single number, and the number of beetles never changes. Real populations also face trade-offs, such as a dark colour that camouflages but heats up in the sun. Treat it as a demonstration of the logic of selection, not as a picture of a particular species.',
      ],
      id: [
        'Seleksi alam hanya membutuhkan tiga bahan: individu beragam, keragaman itu diwariskan, dan sebagian varian bertahan serta berkembang biak lebih banyak daripada yang lain. Tidak ada yang merencanakan hasilnya. Dalam simulasi ini setiap kumbang memiliki kegelapan antara 0 (putih) dan 100 (hitam) yang diwarisi dari induknya. Tanah juga memiliki kegelapan. Makin mencolok seekor kumbang, makin mudah burung menemukannya, sehingga kumbang yang sangat berbeda dari tanah lebih sering dimakan dan tidak meninggalkan anak. Dari generasi ke generasi warna seluruh populasi bergerak mendekati tanah, meskipun tidak ada kumbang yang berubah warna.',
        'Pada setiap generasi burung menangkap separuh kumbang. Kumbang yang berbeda 15 tingkat dari tanah dua kali lebih mudah tertangkap daripada yang cocok, dan yang berbeda 30 tingkat lima kali lebih mudah. Setiap kumbang yang selamat lalu memiliki dua anak, sehingga jumlah kumbang kembali sama. Anak mirip induknya, tetapi tidak selalu persis: perbedaannya acak dan bisa ke dua arah. Rata-rata kegelapan berubah cepat selama populasi belum cocok, karena saat itu burung sangat berpengaruh, dan berubah lambat ketika sudah cocok.',
        'Tanpa burung, separuh kumbang mati karena kebetulan, apa pun warnanya. Warna mana yang tersisa sepenuhnya soal keberuntungan. Inilah hanyut genetik. Pada kelompok 20 kumbang rata-ratanya berakhir jauh dari awal, dan ke arah yang berbeda pada setiap ulangan; pada kelompok 200 pergeserannya lebih kecil. Jika ada burung, keragaman anak memainkan dua peran. Keragaman menyediakan warna baru yang dibutuhkan seleksi, misalnya ketika lava menutupi pasir. Namun keragaman juga terus menghasilkan kumbang yang tidak cocok, sehingga populasi yang beragam tidak pernah cocok sempurna dengan tanah.',
        'Model ini sengaja dibuat sangat sederhana. Setiap kumbang memiliki satu induk, jadi tidak ada percampuran; tidak ada gen dengan dua alel dan tidak ada dominansi. Kegelapan hanyalah satu angka, dan jumlah kumbang tidak pernah berubah. Populasi nyata juga menghadapi untung-rugi, misalnya warna gelap yang menyamarkan tetapi menjadi panas di bawah matahari. Anggaplah ini peragaan logika seleksi, bukan gambaran spesies tertentu.',
      ],
    },
    figure: {
      caption: {
        en: 'The spread of colours in the population over generations. Predators remove the poorly matched individuals (shaded), survivors reproduce with small mutations, and the distribution narrows around the colour of the ground. No individual changes colour; the population changes because of who survives.',
        id: 'Sebaran warna dalam populasi selama beberapa generasi. Predator menyingkirkan individu yang kurang cocok (daerah berarsir), penyintas berkembang biak dengan mutasi kecil, dan sebaran menyempit di sekitar warna tanah. Tidak ada individu yang berubah warna; populasi berubah karena siapa yang bertahan.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Colour distribution narrowing toward the background over generations', 'Sebaran warna yang menyempit menuju warna latar selama beberapa generasi')}">
  <style>text{font:11px system-ui,sans-serif;fill:currentColor}.s{font-size:10px}.m{fill:none;stroke:currentColor;stroke-width:1.2}</style>
  <rect x="30" y="86" width="300" height="124" fill="#ef4444" opacity=".08"/>
  <rect x="100" y="86" width="60" height="124" fill="#10b981" opacity=".14"/>
  <line x1="30" y1="210" x2="330" y2="210" class="m"/>
  <line x1="30" y1="86" x2="30" y2="210" class="m"/>
  <line x1="130" y1="86" x2="130" y2="210" stroke="#10b981" stroke-width="2" stroke-dasharray="4 3"/>
  <text x="94" y="80" fill="#10b981" font-weight="700">${L('colour of the ground', 'warna tanah')}</text>
  <polyline fill="none" stroke="currentColor" stroke-width="1.6" opacity=".5" points="30,196.9 60,194.7 90,191 110,188.9 130,188 150,188.9 170,191 200,194.7 230,196.9 270,197.9 330,198"/>
  <polyline fill="none" stroke="#3b82f6" stroke-width="1.8" points="30,210 60,209.5 75,207 85,202.7 95,195.1 105,184.4 115,173.2 125,166 130,165 135,166 145,173.2 155,184.4 165,195.1 175,202.7 185,207 200,209.5 230,210 330,210"/>
  <polyline fill="none" stroke="#8b5cf6" stroke-width="2.4" points="30,210 100,209.9 105,209.2 110,205.8 115,194.7 120,171.6 125,143.4 130,130 135,143.4 140,171.6 145,194.7 150,205.8 155,209.2 160,209.9 330,210"/>
  <text x="236" y="186" class="s" opacity=".7">${L('gen 0: many colours', 'gen 0: banyak warna')}</text>
  <text x="170" y="170" fill="#3b82f6" class="s">${L('gen 10', 'gen 10')}</text>
  <text x="140" y="134" fill="#8b5cf6" class="s">${L('gen 30', 'gen 30')}</text>
  <text x="32" y="224" class="s">0</text>
  <text x="318" y="224" class="s">100</text>
  <text x="128" y="224" class="s">${L('colour of the animals', 'warna hewan')}</text>
  <text x="2" y="150" class="s" transform="rotate(-90 10 150)">${L('number of animals', 'jumlah hewan')}</text>
  <text x="222" y="104" fill="#ef4444" class="s">${L('far from background:', 'jauh dari latar:')}</text>
  <text x="222" y="116" fill="#ef4444" class="s">${L('eaten more often', 'lebih sering dimakan')}</text>
  <rect x="30" y="14" width="88" height="40" rx="6" fill="#3b82f6" opacity=".18"/>
  <text x="38" y="30" class="s">${L('1. variation', '1. variasi')}</text>
  <text x="38" y="44" class="s">${L('(mutation)', '(mutasi)')}</text>
  <path d="M120 34 L132 34" class="m" marker-end="url(#a)"/>
  <rect x="136" y="14" width="88" height="40" rx="6" fill="#ef4444" opacity=".18"/>
  <text x="144" y="30" class="s">${L('2. selection', '2. seleksi')}</text>
  <text x="144" y="44" class="s">${L('(predator)', '(predator)')}</text>
  <path d="M226 34 L238 34" class="m" marker-end="url(#a)"/>
  <rect x="242" y="14" width="88" height="40" rx="6" fill="#10b981" opacity=".18"/>
  <text x="250" y="30" class="s">${L('3. inheritance', '3. pewarisan')}</text>
  <text x="250" y="44" class="s">${L('(survivors breed)', '(penyintas beranak)')}</text>
  <path d="M286 56 L286 64 L74 64 L74 58" class="m" marker-end="url(#a)"/>
  <defs><marker id="a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Natural selection requires variation, inheritance and differences in survival or reproduction; given those, adaptation follows automatically.',
        'Individuals do not adapt; populations change because better-matched individuals leave more offspring.',
        'The population changes fast while it fits badly, and the pace slows as it nears the optimum.',
        'Mutation supplies the raw variation selection acts on, but large mutation steps keep the population from matching the background tightly.',
        'With selection off, traits still change by chance (genetic drift), and the effect is strongest in small populations.',
      ],
      id: [
        'Seleksi alam membutuhkan variasi, pewarisan, dan perbedaan dalam bertahan hidup atau berkembang biak; jika ketiganya ada, adaptasi terjadi dengan sendirinya.',
        'Individu tidak beradaptasi; populasi berubah karena individu yang lebih cocok meninggalkan lebih banyak keturunan.',
        'Populasi berubah cepat selama belum cocok, dan lajunya melambat saat mendekati optimum.',
        'Mutasi memasok variasi mentah yang digarap seleksi, tetapi langkah mutasi yang besar menghalangi populasi menyamai latar dengan rapat.',
        'Dengan seleksi dimatikan, sifat tetap berubah karena kebetulan (hanyut genetik), dan efeknya paling kuat pada populasi kecil.',
      ],
    },
    vocabulary: {
      en: [
        ['Natural selection', 'The process by which individuals with traits suited to their environment survive and reproduce more, making those traits more common.'],
        ['Fitness', 'An individual\'s expected contribution of offspring to the next generation; in the sim it is lower the more a beetle stands out from the ground.'],
        ['Heritable variation', 'Differences between individuals that are passed from parent to offspring.'],
        ['Mutation', 'A random change in an inherited trait; in the sim, a random difference in darkness between parent and young.'],
        ['Adaptation', 'A trait that has become common because it improves survival or reproduction in a particular environment.'],
        ['Genetic drift', 'Change in a population\'s traits caused by chance alone, noticeable mainly in small populations.'],
        ['Carrying capacity', 'The maximum population the environment supports; in the sim it always stays at 20 or 200 beetles.'],
        ['Directional selection', 'Selection that favours one end of a trait\'s range, shifting the population mean toward it.'],
      ],
      id: [
        ['Seleksi alam', 'Proses ketika individu dengan sifat yang sesuai lingkungannya lebih banyak bertahan dan berkembang biak, sehingga sifat itu menjadi lebih umum.'],
        ['Kebugaran (fitness)', 'Sumbangan keturunan yang diharapkan dari seorang individu ke generasi berikutnya; di simulasi, makin mencolok seekor kumbang di atas tanah, makin rendah kebugarannya.'],
        ['Variasi terwariskan', 'Perbedaan antar-individu yang diturunkan dari induk ke keturunan.'],
        ['Mutasi', 'Perubahan acak pada sifat yang diwariskan; di simulasi, perbedaan kegelapan yang acak antara induk dan anak.'],
        ['Adaptasi', 'Sifat yang menjadi umum karena meningkatkan peluang bertahan atau berkembang biak di lingkungan tertentu.'],
        ['Hanyut genetik', 'Perubahan sifat populasi yang disebabkan kebetulan semata, terutama terlihat pada populasi kecil.'],
        ['Daya dukung', 'Populasi maksimum yang ditopang lingkungan; di simulasi jumlahnya selalu tetap 20 atau 200 kumbang.'],
        ['Seleksi terarah', 'Seleksi yang menguntungkan satu ujung rentang sifat, menggeser rerata populasi ke arah itu.'],
      ],
    },
    misconceptions: {
      en: [
        ['Animals change their colour to match the background because they need to.', 'No individual changes. Each animal keeps the colour it was born with; the population shifts because mismatched animals are eaten and leave fewer offspring.'],
        ['Mutations happen in order to help the organism.', 'Mutations are random with respect to need. In the sim, offspring are just as likely to shift away from the background as toward it; selection, not mutation, provides the direction.'],
        ['Evolution always produces perfectly adapted organisms.', 'Mutation keeps reintroducing variation, chance removes some well-matched individuals, and environments change. The sim\'s population hovers near the optimum but never sits exactly on it.'],
        ['If selection is turned off, the population stays the same.', 'Random survival and random mutation still change which colours are present. This drift is small in large populations but can be dramatic in small ones.'],
      ],
      id: [
        ['Hewan mengubah warnanya agar sesuai latar karena membutuhkannya.', 'Tidak ada individu yang berubah. Setiap hewan mempertahankan warna lahirnya; populasi bergeser karena hewan yang tidak cocok dimakan dan meninggalkan lebih sedikit keturunan.'],
        ['Mutasi terjadi untuk membantu organisme.', 'Mutasi bersifat acak terhadap kebutuhan. Di simulasi, keturunan sama mungkinnya bergeser menjauhi latar maupun mendekatinya; seleksi, bukan mutasi, yang memberi arah.'],
        ['Evolusi selalu menghasilkan organisme yang beradaptasi sempurna.', 'Mutasi terus memunculkan variasi baru, kebetulan menyingkirkan sebagian individu yang cocok, dan lingkungan berubah. Populasi di simulasi berkisar dekat optimum tetapi tidak pernah tepat di atasnya.'],
        ['Jika seleksi dimatikan, populasi tetap sama.', 'Bertahan hidup secara acak dan mutasi acak tetap mengubah warna mana yang ada. Hanyut ini kecil pada populasi besar tetapi bisa dramatis pada populasi kecil.'],
      ],
    },
    realWorld: {
      en: [
        'Peppered moths in industrial England shifted from pale to dark forms as soot blackened tree trunks, and shifted back after clean-air laws, a classic case of selection by visual predators.',
        'Rock pocket mice in the American Southwest are sandy-coloured on desert sand but dark on old lava flows only a few kilometres away, matching each background.',
        'Bacteria evolve antibiotic resistance by exactly this logic: the drug is the "predator", and the few cells that happen to tolerate it repopulate the patient.',
        'Island populations are small, so genetic drift is strong there; this is one reason isolated islands often have unusual species.',
      ],
      id: [
        'Ngengat Biston betularia di Inggris era industri bergeser dari bentuk pucat ke bentuk gelap ketika jelaga menghitamkan batang pohon, dan bergeser kembali setelah undang-undang udara bersih, kasus klasik seleksi oleh predator visual.',
        'Tikus kantong batu di barat daya Amerika berwarna pasir di gurun berpasir tetapi gelap di aliran lava tua yang hanya beberapa kilometer jauhnya, menyamai masing-masing latarnya.',
        'Bakteri mengembangkan resistansi antibiotik dengan logika yang sama persis: obat adalah "predator"-nya, dan sedikit sel yang kebetulan tahan akan mengisi kembali tubuh pasien.',
        'Populasi di pulau berukuran kecil, sehingga hanyut genetik kuat di sana; ini salah satu alasan pulau-pulau terpencil sering memiliki spesies yang tidak biasa.',
      ],
    },
    questions: {
      en: [
        { q: 'Beetles have lived on light sand for 20 generations. Then lava buries the sand. Describe what the mean darkness will do and why.', a: 'It stays low at first and then rises, because now the light beetles are the conspicuous ones and the darkest leave more young. Their past match with the sand helps nothing. How fast it rises depends on the variation among the young.' },
        { q: 'Without birds, in which population does the mean darkness change more by chance, in one of 20 or in one of 200 beetles? Why?', a: 'In the population of 20. A few accidental deaths change the mix of colours a lot. Among 200 beetles the losses of light and dark ones nearly balance.' },
        { q: 'The young are exactly like their parents and birds hunt on light sand. What happens after many generations, and what does it show about mutation?', a: 'Only the lightest colours that were there at the start remain, and then nothing changes any more. No new colour can appear without mutation. Mutation supplies the variation that selection needs.' },
      ],
      id: [
        { q: 'Kumbang hidup di pasir terang selama 20 generasi. Lalu lava menutupi pasir. Gambarkan apa yang terjadi pada rata-rata kegelapan dan mengapa.', a: 'Mula-mula tetap rendah lalu naik, karena sekarang kumbang teranglah yang mencolok dan yang paling gelap meninggalkan lebih banyak anak. Kecocokan dengan pasir di masa lalu tidak membantu. Kecepatan naiknya bergantung pada keragaman anak.' },
        { q: 'Tanpa burung, pada populasi mana rata-rata kegelapan lebih banyak berubah karena kebetulan, pada 20 atau 200 kumbang? Mengapa?', a: 'Pada populasi 20. Beberapa kematian kebetulan sudah banyak mengubah campuran warna. Di antara 200 kumbang, kehilangan yang terang dan yang gelap hampir seimbang.' },
        { q: 'Anak kumbang persis seperti induknya dan burung berburu di pasir terang. Apa yang terjadi setelah banyak generasi, dan apa artinya tentang mutasi?', a: 'Hanya warna yang paling cocok di antara warna awal yang tersisa, lalu tidak ada lagi yang berubah. Tanpa mutasi tidak ada warna baru. Mutasi menyediakan keragaman yang dibutuhkan seleksi.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Sand was buried by lava in generation 20. Which beetles were best adapted to it in generation 40?', options: [
          { text: 'Those whose young were exactly like the parent', why: 'They stayed light, at about 25. Without variation there is nothing to select.' },
          { text: 'Those whose young were often different', why: 'Among them there were always some darker ones, and the birds did the rest.', right: true },
          { text: 'All three equally', why: 'Compare the means in generation 40: about 26, 57 and 85.' },
        ] },
        { q: 'Without birds, five groups of 20 beetles ended at 45, 69, 46, 35 and 49. What does this show?', options: [
          { text: 'The ground was different every time', why: 'Without hunters the ground plays no role.' },
          { text: 'A count was wrong', why: 'Repeats of chance never give equal results.' },
          { text: 'Small populations change by chance alone', why: 'This is drift. With 200 beetles the results lie closer together, between 45 and 53.', right: true },
        ] },
        { q: 'Head lice survive a remedy more often than they did ten years ago. Which explanation fits?', options: [
          { text: 'A few lice already tolerated the remedy, and they left more young', why: 'The remedy selected, just as the birds did. It did not create the difference.', right: true },
          { text: 'Each louse got used to the remedy', why: 'What one louse experiences does not become a trait of its young.' },
          { text: 'The lice changed in order to survive', why: 'Changes do not come because they are needed.' },
        ] },
      ],
      id: [
        { q: 'Pasir tertutup lava pada generasi 20. Kumbang mana yang paling cocok dengannya pada generasi 40?', options: [
          { text: 'Yang anaknya persis seperti induknya', why: 'Kumbang itu tetap terang, sekitar 25. Tanpa keragaman tidak ada yang bisa diseleksi.' },
          { text: 'Yang anaknya sering berbeda', why: 'Di antaranya selalu ada yang lebih gelap, dan burung melakukan sisanya.', right: true },
          { text: 'Ketiganya sama', why: 'Bandingkan rata-rata pada generasi 40: sekitar 26, 57, dan 85.' },
        ] },
        { q: 'Tanpa burung, lima kelompok 20 kumbang berakhir pada 45, 69, 46, 35, dan 49. Apa yang ditunjukkannya?', options: [
          { text: 'Tanahnya berbeda setiap kali', why: 'Tanpa pemburu, tanah tidak berperan.' },
          { text: 'Ada penghitungan yang salah', why: 'Ulangan peristiwa kebetulan tidak pernah memberi hasil yang sama.' },
          { text: 'Populasi kecil berubah hanya karena kebetulan', why: 'Inilah hanyut genetik. Dengan 200 kumbang hasilnya lebih berdekatan, antara 45 dan 53.', right: true },
        ] },
        { q: 'Kutu kepala lebih sering bertahan terhadap obat dibandingkan sepuluh tahun lalu. Penjelasan mana yang tepat?', options: [
          { text: 'Beberapa kutu sejak awal tahan obat itu, dan merekalah yang meninggalkan lebih banyak keturunan', why: 'Obat itu menyeleksi, seperti burung. Obat tidak menciptakan perbedaannya.', right: true },
          { text: 'Setiap kutu menjadi terbiasa dengan obat itu', why: 'Pengalaman seekor kutu tidak menjadi sifat keturunannya.' },
          { text: 'Kutu berubah agar bertahan hidup', why: 'Perubahan tidak datang karena dibutuhkan.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils explain adaptation by variation, inheritance and selection, and tell selection from chance by repeating.',
        time: '60 minutes',
        before: 'Scatter 20 green and 20 red paper dots on grass or on a green cloth. Pupils pick up as many as they can in 10 seconds. Count what is left.',
        during: 'When somebody says “the beetles adapt”, ask which beetle did what. Let each group use its own repeat, so that the class sees the spread.',
        after: 'Rewrite a sentence such as “the giraffe got a long neck to reach the leaves” so that it is correct.',
        answers: [
          'Sand, repeat 1: 50.2, 41.7, 32.7, 24.9, 19.6, 19.9. Fastest at the beginning, when the beetles fit worst.',
          'Lava, repeat 1: 50.2, 58.4, 67.5, 81.0, 84.7, 84.6. The birds only choose; new shades come from the random differences of the young.',
          'After the lava, generation 20, 30, 40: almost like the parent 19.6, 32.9, 56.6; often different 19.7, 68.4, 84.9; exactly like the parent 24.7, 24.8, 25.8.',
          'No birds, 20 beetles: 45, 69, 46, 35, 49. With 200 beetles: 45, 53, 51, 50, 50.',
          'X: the mean settles at 35 to 37, so the ground has a darkness of about 36.',
          'Try this 1: generation 5. Try this 2: generation 22. Try this 3: the means are about equal; “almost like the parent” fits better because it is less spread, “often different” is more varied.',
        ],
        listen: '“They turned lighter to hide.” Let the film stop and ask pupils to find one beetle that changed.',
        oneDevice: 'Before each step of five generations the class predicts the bars with a hand signal: left, right or unchanged.',
      },
      id: {
        goal: 'Siswa menjelaskan adaptasi dengan variasi, pewarisan, dan seleksi, serta membedakan seleksi dari kebetulan dengan mengulang.',
        time: '60 menit',
        before: 'Sebarkan 20 lingkaran kertas hijau dan 20 merah di rumput atau kain hijau. Siswa memungut sebanyak mungkin dalam 10 detik. Hitung yang tersisa.',
        during: 'Jika ada yang berkata “kumbang beradaptasi”, tanyakan kumbang mana yang melakukan apa. Minta setiap kelompok memakai ulangannya sendiri agar kelas melihat sebarannya.',
        after: 'Tulis ulang kalimat seperti “jerapah berleher panjang agar bisa meraih daun” sehingga menjadi benar.',
        answers: [
          'Pasir, ulangan 1: 50,2; 41,7; 32,7; 24,9; 19,6; 19,9. Paling cepat di awal, saat kumbang paling tidak cocok.',
          'Lava, ulangan 1: 50,2; 58,4; 67,5; 81,0; 84,7; 84,6. Burung hanya memilih; warna baru berasal dari perbedaan acak pada anak.',
          'Setelah lava, generasi 20, 30, 40: hampir seperti induk 19,6; 32,9; 56,6; sering berbeda 19,7; 68,4; 84,9; persis seperti induk 24,7; 24,8; 25,8.',
          'Tanpa burung, 20 kumbang: 45, 69, 46, 35, 49. Dengan 200 kumbang: 45, 53, 51, 50, 50.',
          'X: rata-ratanya menetap pada 35 sampai 37, jadi kegelapan tanahnya sekitar 36.',
          'Coba ini 1: generasi 5. Coba ini 2: generasi 22. Coba ini 3: rata-ratanya hampir sama; “hampir seperti induknya” lebih cocok karena sebarannya lebih sempit, “sering berbeda” lebih beragam.',
        ],
        listen: '“Mereka menjadi terang supaya bisa bersembunyi.” Hentikan film dan minta siswa menemukan satu kumbang yang berubah.',
        oneDevice: 'Sebelum setiap langkah lima generasi, kelas menebak arah batang dengan isyarat tangan: kiri, kanan, atau tetap.',
      },
    },
  },
};
