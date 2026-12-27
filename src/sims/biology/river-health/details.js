// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Describe how sewage, fertiliser runoff and factory waste each change dissolved oxygen, algae and fish along a river.',
      'Explain the oxygen sag: why oxygen is lowest some distance downstream of a sewage outlet, and how the river recovers.',
      'Use indicator insects (bioindicators) to judge water quality at a sampling station, and evaluate how much a treatment plant helps.',
    ],
    id: [
      'Menjelaskan bagaimana limbah rumah tangga, pupuk yang terbawa aliran, dan limbah pabrik masing-masing mengubah oksigen terlarut, alga, dan ikan di sepanjang sungai.',
      'Menjelaskan lengkung oksigen: mengapa oksigen paling rendah jauh di hilir saluran limbah, dan bagaimana sungai pulih.',
      'Menggunakan serangga indikator (bioindikator) untuk menilai mutu air di sebuah stasiun pengambilan sampel, dan mengevaluasi seberapa besar instalasi pengolahan limbah membantu.',
    ],
  },
  tryThis: {
    en: [
      'Sewage 100%: over how many kilometres does the river have less than 3 mg/L of oxygen?',
      'Everything at 100% and the treatment plants working: which problem remains at 100 km?',
      'What is the highest amount of sewage that leaves fish everywhere at least 5 mg/L?',
    ],
    id: [
      'Limbah rumah tangga 100%: sepanjang berapa kilometer sungai mengandung oksigen kurang dari 3 mg/L?',
      'Semua pada 100% dan instalasi pengolahan bekerja: masalah apa yang tersisa di 100 km?',
      'Berapa limbah rumah tangga terbanyak yang masih menyisakan sekurang-kurangnya 5 mg/L bagi ikan di mana-mana?',
    ],
  },

  learn: {
    background: {
      en: [
        'Fish, insect larvae and most other river animals breathe oxygen that is dissolved in the water. Warm water holds less of it than cold water: at most about 9 milligrams per litre (mg/L) at 20 °C and about 8 mg/L at 26 °C. Most fish are comfortable above 5 mg/L, struggle below 3 mg/L and die near 0. The river in this sim is 100 km long, has 26 °C, and flows past a village, a farm and a factory. You move a boat along it with an oxygen meter and a net.',
        'Untreated sewage is organic matter: food scraps, human waste, soap. Bacteria feed on it and use up oxygen as they do, so oxygen falls downstream of the outlet. The fall is not instant: the bacteria take days to consume the waste, and in this time the water carries them along, while the surface keeps taking in oxygen from the air. The result is the oxygen sag: a dip that is deepest tens of kilometres downstream and then slowly recovers. In the sim, 100% sewage drops oxygen from 7.4 mg/L to about 2 mg/L, 35 km below the village.',
        'Fertiliser washed off farmland is different. Nitrate and phosphate are not food for bacteria but for algae. Algae multiply into a green bloom; when they die, bacteria decompose them and oxygen falls, often far downstream of the farm. This chain of events is called eutrophication. Factory waste in the sim is modelled as a toxin: it does not use oxygen at all, so the oxygen reading stays high, yet fish and sensitive insects disappear. A single measurement of oxygen would miss this, which is why scientists also look at the animals living in the river.',
        'Animals in the net give a quick verdict, because they have lived in the water for weeks, while a meter shows one moment. Stonefly larvae need clean, oxygen-rich water. Freshwater shrimps tolerate mild pollution. Bloodworms (midge larvae with red haemoglobin) thrive where oxygen is low, and sludge worms survive almost anywhere. The numbers in the sim are examples; in a real river they vary from sweep to sweep. The treatment plants remove 90% of the organic waste and poison before they reach the river, but they cannot stop fertiliser washing off the fields: that needs changes on the farm itself.',
      ],
      id: [
        'Ikan, larva serangga, dan sebagian besar hewan sungai lainnya bernapas dengan oksigen yang terlarut dalam air. Air hangat menampung lebih sedikit oksigen daripada air dingin: paling banyak sekitar 9 miligram per liter (mg/L) pada 20 °C dan sekitar 8 mg/L pada 26 °C. Sebagian besar ikan nyaman di atas 5 mg/L, kesulitan di bawah 3 mg/L, dan mati di dekat 0. Sungai dalam simulasi ini panjangnya 100 km, bersuhu 26 °C, dan mengalir melewati desa, sawah, dan pabrik. Kamu menggerakkan perahu dengan pengukur oksigen dan jaring.',
        'Limbah rumah tangga yang tidak diolah adalah bahan organik: sisa makanan, kotoran manusia, sabun. Bakteri memakannya dan menghabiskan oksigen saat melakukannya, sehingga oksigen turun di hilir saluran pembuangan. Penurunannya tidak seketika: bakteri butuh berhari-hari untuk menguraikan limbah, dan selama itu air membawanya ke hilir, sementara permukaan air terus menyerap oksigen dari udara. Hasilnya adalah lengkung oksigen: cekungan yang paling dalam puluhan kilometer di hilir lalu pulih perlahan. Dalam simulasi, limbah 100% menurunkan oksigen dari 7,4 mg/L menjadi sekitar 2 mg/L, 35 km di hilir desa.',
        'Pupuk yang tersapu dari lahan pertanian berbeda. Nitrat dan fosfat bukan makanan bakteri melainkan makanan alga. Alga berlipat ganda menjadi ledakan hijau; ketika mati, bakteri menguraikannya dan oksigen turun, sering kali jauh di hilir sawah. Rangkaian peristiwa ini disebut eutrofikasi. Limbah pabrik dalam simulasi dimodelkan sebagai racun: ia tidak memakai oksigen sama sekali, sehingga angka oksigen tetap tinggi, namun ikan dan serangga peka menghilang. Satu kali pengukuran oksigen saja akan melewatkan ini, itulah sebabnya ilmuwan juga mengamati hewan yang hidup di sungai.',
        'Hewan di dalam jaring memberi penilaian cepat, karena mereka sudah hidup di air itu selama berminggu-minggu, sedangkan alat ukur menunjukkan satu saat saja. Larva lalat batu membutuhkan air bersih kaya oksigen. Udang air tawar tahan pencemaran ringan. Cacing darah (larva agas dengan hemoglobin merah) subur di tempat beroksigen rendah, dan cacing lumpur bertahan hampir di mana saja. Jumlah dalam simulasi adalah contoh; di sungai sungguhan hasilnya berbeda setiap kali menjaring. Instalasi pengolahan menyingkirkan 90% limbah organik dan racun sebelum mencapai sungai, tetapi tidak dapat menghentikan pupuk yang hanyut dari sawah: itu memerlukan perubahan di lahan pertanian itu sendiri.',
      ],
    },
    figure: {
      caption: {
        en: 'The oxygen sag. Below a sewage outlet, bacteria consume oxygen faster than the surface can replace it, so oxygen dips to a minimum some distance downstream and then recovers. The dashed line marks the 5 mg/L level most fish need.',
        id: 'Lengkung oksigen. Di hilir saluran limbah, bakteri menghabiskan oksigen lebih cepat daripada permukaan air menggantinya, sehingga oksigen turun ke titik terendah agak jauh di hilir lalu pulih. Garis putus-putus menandai batas 5 mg/L yang dibutuhkan sebagian besar ikan.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        // DO profile: steady 8.5 until the outlet at x=100, decays to 1.5 at x=190, recovers to ~6.5 at x=330.
        const pts = [];
        for (let i = 0; i <= 60; i++) {
          const x = 30 + i * 5;
          let d;
          if (x <= 100) d = 8.5;
          else { const s = (x - 100) / 90; d = s <= 1 ? 8.5 - 7 * Math.sin(s * Math.PI / 2) : 1.5 + 5 * (1 - Math.exp(-(s - 1) * 1.6)); }
          const y = 190 - (d / 10) * 150;
          pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
        }
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Dissolved oxygen along a river below a sewage outlet', 'Oksigen terlarut di sepanjang sungai di hilir saluran limbah')}">
  <style>text{font:11px system-ui,sans-serif;fill:currentColor}.ax{stroke:currentColor;stroke-width:1.2;fill:none}.g{stroke:currentColor;opacity:.3;stroke-dasharray:3 3}</style>
  <line x1="30" y1="190" x2="340" y2="190" class="ax"/><line x1="30" y1="30" x2="30" y2="190" class="ax"/>
  <text x="14" y="44">10</text><text x="20" y="118">5</text><text x="20" y="194">0</text>
  <text x="8" y="22">${L('oxygen (mg/L)', 'oksigen (mg/L)')}</text>
  <line x1="30" y1="115" x2="340" y2="115" class="g"/>
  <text x="250" y="110" fill="#f59e0b">${L('fish need > 5 mg/L', 'ikan butuh > 5 mg/L')}</text>
  <polyline points="${pts.join(' ')}" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
  <line x1="100" y1="40" x2="100" y2="190" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="4 3"/>
  <rect x="78" y="40" width="44" height="16" rx="3" fill="#ef4444"/><text x="100" y="52" text-anchor="middle" fill="#fff" style="font-size:10px">${L('sewage', 'limbah')}</text>
  <text x="196" y="182" text-anchor="middle" fill="#38bdf8">${L('lowest oxygen', 'oksigen terendah')}</text>
  <text x="290" y="70" fill="#10b981">${L('recovery', 'pemulihan')}</text>
  <text x="34" y="215">${L('upstream', 'hulu')}</text><text x="300" y="215">${L('downstream', 'hilir')}</text>
  <text x="140" y="232" text-anchor="middle">${L('distance along the river →', 'jarak sepanjang sungai →')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'River animals depend on dissolved oxygen; clean water holds about 8 to 9 mg/L at 20 to 26 °C and most fish need more than 5 mg/L.',
        'Sewage is food for bacteria, which consume oxygen; the result is an oxygen sag that is deepest far downstream of the outlet.',
        'Fertiliser runoff feeds algae; the bloom and its decay lower oxygen further downstream (eutrophication).',
        'Toxic factory waste can kill fish and insects without lowering oxygen at all, so chemistry and living indicators must both be checked.',
        'Indicator insects reveal water quality: stonefly nymphs mean clean water, bloodworms and sludge worms mean low oxygen.',
        'A treatment plant removes most organic waste and toxins, but runoff from farmland must be reduced at the source.',
      ],
      id: [
        'Hewan sungai bergantung pada oksigen terlarut; air bersih mengandung sekitar 8 sampai 9 mg/L pada 20 sampai 26 °C dan sebagian besar ikan butuh lebih dari 5 mg/L.',
        'Limbah rumah tangga adalah makanan bakteri yang menghabiskan oksigen; hasilnya lengkung oksigen yang paling dalam jauh di hilir saluran pembuangan.',
        'Pupuk yang terbawa aliran memberi makan alga; ledakan alga dan pembusukannya menurunkan oksigen lebih jauh di hilir (eutrofikasi).',
        'Limbah pabrik beracun dapat membunuh ikan dan serangga tanpa menurunkan oksigen sama sekali, sehingga kimia air dan indikator hayati harus diperiksa keduanya.',
        'Serangga indikator mengungkap mutu air: nimfa lalat batu berarti air bersih, cacing darah dan cacing lumpur berarti oksigen rendah.',
        'Instalasi pengolahan limbah menyingkirkan sebagian besar limbah organik dan racun, tetapi aliran pupuk dari sawah harus dikurangi di sumbernya.',
      ],
    },
    vocabulary: {
      en: [
        ['Dissolved oxygen (DO)', 'Oxygen gas mixed into water, measured in mg/L; river animals breathe it through gills.'],
        ['Oxygen sag', 'The dip in dissolved oxygen downstream of an organic waste outlet, followed by slow recovery.'],
        ['Eutrophication', 'Over-enrichment of water with nutrients such as nitrate and phosphate, causing algal blooms and oxygen loss.'],
        ['Bioindicator', 'A living thing whose presence or absence tells you about the quality of its environment.'],
        ['Upstream / downstream', 'Towards the source of the river / in the direction the water flows.'],
        ['Sewage treatment plant', 'A facility that removes solids, organic matter and some chemicals from wastewater before it is released.'],
      ],
      id: [
        ['Oksigen terlarut (DO)', 'Gas oksigen yang bercampur dalam air, diukur dalam mg/L; hewan sungai menghirupnya lewat insang.'],
        ['Lengkung oksigen', 'Penurunan oksigen terlarut di hilir saluran limbah organik, diikuti pemulihan perlahan.'],
        ['Eutrofikasi', 'Pengayaan air secara berlebihan oleh nutrien seperti nitrat dan fosfat, yang menyebabkan ledakan alga dan hilangnya oksigen.'],
        ['Bioindikator', 'Makhluk hidup yang keberadaan atau ketiadaannya memberi tahu mutu lingkungannya.'],
        ['Hulu / hilir', 'Ke arah sumber sungai / searah aliran air.'],
        ['Instalasi pengolahan air limbah', 'Fasilitas yang menyingkirkan padatan, bahan organik, dan beberapa bahan kimia dari air limbah sebelum dibuang.'],
      ],
    },
    misconceptions: {
      en: [
        ['Pollution is worst right at the outlet.', 'For organic waste, oxygen is lowest some distance downstream, because bacteria take time to consume the waste while the water keeps flowing. In the sim the minimum is about 35 km below the village.'],
        ['If the oxygen reading is fine, the river is healthy.', 'Toxic waste kills fish without using oxygen. Set the factory to 100%: oxygen stays near 7.5 mg/L while the fish and stoneflies disappear.'],
        ['More algae means a healthier river because algae make oxygen.', 'Algae do photosynthesise by day, but a dense bloom shades the water, respires at night and, when it dies, is decomposed by bacteria that drain oxygen. Blooms are a warning sign, not a good sign.'],
        ['A treatment plant solves every pollution problem.', 'It treats what flows through its pipes: sewage and factory effluent. Rain washing fertiliser off fields bypasses the plant completely.'],
      ],
      id: [
        ['Pencemaran paling parah tepat di saluran pembuangan.', 'Untuk limbah organik, oksigen paling rendah beberapa jarak di hilir, karena bakteri butuh waktu menguraikan limbah sementara air terus mengalir. Titik terendah dalam simulasi berada sekitar 35 km di hilir desa.'],
        ['Jika angka oksigen baik, sungai pasti sehat.', 'Limbah beracun membunuh ikan tanpa memakai oksigen. Atur pabrik ke 100%: oksigen tetap sekitar 7,5 mg/L sementara ikan dan lalat batu menghilang.'],
        ['Lebih banyak alga berarti sungai lebih sehat karena alga menghasilkan oksigen.', 'Alga memang berfotosintesis di siang hari, tetapi ledakan alga yang pekat menaungi air, bernapas di malam hari, dan ketika mati diuraikan bakteri yang menguras oksigen. Ledakan alga adalah tanda peringatan, bukan tanda baik.'],
        ['Instalasi pengolahan limbah menyelesaikan semua masalah pencemaran.', 'Instalasi hanya mengolah yang mengalir lewat pipanya: limbah rumah tangga dan pabrik. Hujan yang menyapu pupuk dari sawah melewati instalasi sepenuhnya.'],
      ],
    },
    realWorld: {
      en: [
        'The Citarum in West Java receives sewage from millions of people and waste from hundreds of textile factories; long stretches have almost no dissolved oxygen and no fish.',
        'Monitoring teams in many countries collect river insects with a kick-net and score them to produce a biotic index of water quality.',
        'Fertiliser carried by the Mississippi creates a "dead zone" of low oxygen in the Gulf of Mexico every summer.',
        'The River Thames in London was declared biologically dead in 1957; sewage treatment brought back over 100 fish species.',
        'Village-scale communal wastewater systems (IPAL komunal) in Indonesia treat household sewage before it reaches rivers.',
      ],
      id: [
        'Sungai Citarum di Jawa Barat menerima limbah rumah tangga jutaan orang dan limbah ratusan pabrik tekstil; ruas yang panjang hampir tidak mengandung oksigen terlarut dan hampir tidak ada ikan.',
        'Tim pemantau di banyak negara mengumpulkan serangga sungai dengan jaring tendang dan memberi skor untuk menghasilkan indeks biotik mutu air.',
        'Pupuk yang terbawa Sungai Mississippi menciptakan "zona mati" beroksigen rendah di Teluk Meksiko setiap musim panas.',
        'Sungai Thames di London dinyatakan mati secara biologis pada 1957; pengolahan limbah mengembalikan lebih dari 100 spesies ikan.',
        'IPAL komunal skala desa di Indonesia mengolah limbah rumah tangga sebelum mencapai sungai.',
      ],
    },
    questions: {
      en: [
        { q: 'With sewage at 100%, the meter shows 5.7 mg/L at 30 km but only 2.1 mg/L at 60 km. The sewage enters at 25 km. Why is the oxygen lower further away from the outlet?', a: 'Bacteria need time to consume the organic waste, and the water carries them downstream while they do it. Oxygen keeps falling as long as bacterial demand exceeds the oxygen the surface absorbs; the minimum lies where the two balance, about 35 km downstream.' },
        { q: 'With only the factory at 100%, which animals does the net bring up at 61 km, and what does the oxygen meter show?', a: 'Only tolerant animals such as sludge worms remain, even though oxygen is still 7.5 mg/L. The toxin, not oxygen, is the problem, which the chemistry alone would not reveal.' },
        { q: 'A town council switches on a treatment plant but farmers downstream still complain about green, smelly water. Explain using the sim.', a: 'The plant cuts sewage and factory waste by about 90%, so the oxygen sag almost disappears. Fertiliser runoff is not piped through the plant; it still feeds the algal bloom, whose decay lowers oxygen downstream. Reducing fertiliser use or planting buffer strips along the fields is needed.' },
      ],
      id: [
        { q: 'Dengan limbah rumah tangga 100%, alat ukur menunjukkan 5,7 mg/L di 30 km tetapi hanya 2,1 mg/L di 60 km. Limbah masuk di 25 km. Mengapa oksigen lebih rendah di tempat yang lebih jauh dari saluran pembuangan?', a: 'Bakteri butuh waktu untuk menguraikan limbah organik, dan air membawa mereka ke hilir selama proses itu. Oksigen terus turun selama kebutuhan bakteri melebihi oksigen yang diserap permukaan; titik terendah berada di tempat keduanya seimbang, sekitar 35 km di hilir.' },
        { q: 'Dengan hanya pabrik pada 100%, hewan apa yang terjaring di 61 km, dan apa yang ditunjukkan pengukur oksigen?', a: 'Hanya hewan yang tahan seperti cacing lumpur yang tersisa, padahal oksigen masih 7,5 mg/L. Racunlah masalahnya, bukan oksigen, yang tidak akan terungkap oleh pengukuran kimia saja.' },
        { q: 'Pemerintah kota menyalakan instalasi pengolahan limbah, tetapi petani di hilir masih mengeluhkan air hijau dan berbau. Jelaskan dengan simulasi.', a: 'Instalasi memotong limbah rumah tangga dan pabrik sekitar 90%, sehingga lengkung oksigen hampir hilang. Aliran pupuk tidak melewati pipa instalasi; pupuk itu tetap memberi makan ledakan alga yang pembusukannya menurunkan oksigen di hilir. Perlu pengurangan pemakaian pupuk atau penanaman jalur penyangga di tepi sawah.' },
      ],
    },
    quiz: {
      en: [
        { q: 'With sewage at 100% you sample every 10 km. What does the graph of oxygen look like below the village?', options: [
          { text: 'Lowest at the village, then rising', why: 'The bacteria need days for the waste, and the water flows on meanwhile.' },
          { text: 'Falling, lowest at about 60 km, then slowly rising', why: 'First the bacteria use more oxygen than the surface takes in, later less.', right: true },
          { text: 'Falling all the way to 100 km', why: 'When the waste is eaten up, the air wins and the river recovers.' },
        ] },
        { q: 'In a pond the oxygen meter shows 7.5 mg/L, but all shrimps and stoneflies are missing. What is the most likely cause?', options: [
          { text: 'Sewage', why: 'Sewage would lower the oxygen.' },
          { text: 'Too much fertiliser', why: 'You would see green water and find less oxygen at dawn.' },
          { text: 'A poison, for example an insecticide', why: 'Good oxygen without sensitive animals points to poison. Only the animals show it.', right: true },
        ] },
        { q: 'A lake is green with algae. At noon the meter shows 11 mg/L, yet in the morning fish float on the surface. Why?', options: [
          { text: 'At night the algae use oxygen and make none', why: 'They make oxygen only in light. By dawn, algae and bacteria can use up nearly all of it.', right: true },
          { text: 'The fish have eaten too many algae', why: 'The change between noon and dawn points to the oxygen.' },
          { text: 'Fish cannot live with 11 mg/L of oxygen', why: 'Much oxygen does not harm them. The value at dawn is what counts.' },
        ] },
      ],
      id: [
        { q: 'Dengan limbah rumah tangga 100% kamu mengambil sampel setiap 10 km. Seperti apa grafik oksigen di hilir desa?', options: [
          { text: 'Terendah di desa, lalu naik', why: 'Bakteri memerlukan berhari-hari untuk menguraikan limbah, sementara air terus mengalir.' },
          { text: 'Turun, terendah di sekitar 60 km, lalu naik perlahan', why: 'Mula-mula bakteri memakai lebih banyak oksigen daripada yang diserap permukaan, lalu lebih sedikit.', right: true },
          { text: 'Turun terus sampai 100 km', why: 'Setelah limbah habis dimakan, udara lebih berpengaruh dan sungai pulih.' },
        ] },
        { q: 'Di sebuah kolam pengukur oksigen menunjukkan 7,5 mg/L, tetapi semua udang dan lalat batu hilang. Apa penyebab yang paling mungkin?', options: [
          { text: 'Limbah rumah tangga', why: 'Limbah rumah tangga akan menurunkan oksigen.' },
          { text: 'Terlalu banyak pupuk', why: 'Airnya akan tampak hijau dan oksigennya berkurang saat fajar.' },
          { text: 'Racun, misalnya insektisida', why: 'Oksigen baik tanpa hewan peka menunjukkan adanya racun. Hanya hewannya yang mengungkapkannya.', right: true },
        ] },
        { q: 'Sebuah danau hijau oleh alga. Pada siang hari alat ukur menunjukkan 11 mg/L, tetapi pada pagi hari ikan mengambang. Mengapa?', options: [
          { text: 'Pada malam hari alga memakai oksigen dan tidak menghasilkannya', why: 'Alga hanya menghasilkan oksigen saat terang. Menjelang fajar, alga dan bakteri bisa menghabiskan hampir semuanya.', right: true },
          { text: 'Ikan terlalu banyak makan alga', why: 'Perbedaan antara siang dan fajar menunjuk pada oksigen.' },
          { text: 'Ikan tidak bisa hidup dengan oksigen 11 mg/L', why: 'Oksigen yang banyak itu tidak membahayakan. Nilai saat fajarlah yang menentukan.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils tell three kinds of pollution apart by the place and by the kind of the damage, and they plan where to sample.',
        time: '60 to 80 minutes',
        before: 'Show a photo of a river near your school. Ask how one could find out whether it is healthy without a laboratory.',
        during: 'Let pupils clear the table before each new river, so that the graph shows one river only. For River X, ask for a plan first: halving the stretch each time needs about seven samples.',
        after: 'Discuss who has to act in each case: the village, the farm or the factory. If you visit a river, nobody goes into the water alone.',
        answers: [
          'Clean: 7.4 to 7.5 mg/L, 12 stoneflies, 15 shrimps, 10 fish everywhere.',
          'Sewage 100%: 7.4, 5.7, 3.4, 2.4, 2.1, 2.2, 2.7, 3.2, 3.7 mg/L. Lowest at about 60 km; only bloodworms and sludge worms live there.',
          'Fertiliser 100%: 7.4, 6.4 and 3.5 mg/L. The water is green long before the oxygen is low.',
          'Factory 100%: 7.5 mg/L on both sides, but at 61 km only 3 sludge worms are left. The net notices it.',
          'River X: at 72 km everything is alive, at 73 km almost nothing, and the oxygen is still 7.0 mg/L. Poison, 13 km below the factory: another pipe.',
          'Try this 1: about 43 km, roughly from 43 to 87 km. Try this 2: the fertiliser, 3.3 mg/L. Try this 3: 40%.',
        ],
        listen: '“Green water is healthy, plants make oxygen.” Send pupils to 100 km with fertiliser at 100%: the samples are taken at dawn.',
        oneDevice: 'Give each group two places on the river. They predict the oxygen and the animals before the boat arrives there.',
      },
      id: {
        goal: 'Siswa membedakan tiga jenis pencemaran dari letak dan bentuk kerusakannya, serta merencanakan tempat mengambil sampel.',
        time: '60 sampai 80 menit',
        before: 'Tunjukkan foto sungai di dekat sekolah. Tanyakan bagaimana cara mengetahui apakah sungai itu sehat tanpa laboratorium.',
        during: 'Minta siswa menghapus tabel sebelum setiap sungai baru agar grafiknya hanya menunjukkan satu sungai. Untuk Sungai X, mintalah rencana dulu: membagi dua ruas sungai setiap kali memerlukan sekitar tujuh sampel.',
        after: 'Diskusikan siapa yang harus bertindak dalam setiap kasus: desa, petani, atau pabrik. Jika mengunjungi sungai, tidak seorang pun boleh masuk ke air sendirian.',
        answers: [
          'Bersih: 7,4 sampai 7,5 mg/L, 12 lalat batu, 15 udang, 10 ikan di mana-mana.',
          'Limbah 100%: 7,4; 5,7; 3,4; 2,4; 2,1; 2,2; 2,7; 3,2; 3,7 mg/L. Terendah di sekitar 60 km; di sana hanya hidup cacing darah dan cacing lumpur.',
          'Pupuk 100%: 7,4; 6,4; dan 3,5 mg/L. Airnya sudah hijau jauh sebelum oksigennya rendah.',
          'Pabrik 100%: 7,5 mg/L di kedua sisi, tetapi di 61 km hanya tersisa 3 cacing lumpur. Jaringlah yang mengenalinya.',
          'Sungai X: di 72 km semuanya hidup, di 73 km hampir tidak ada, dan oksigennya masih 7,0 mg/L. Racun, 13 km di hilir pabrik: ada pipa lain.',
          'Coba ini 1: sekitar 43 km, kira-kira dari 43 sampai 87 km. Coba ini 2: pupuk, 3,3 mg/L. Coba ini 3: 40%.',
        ],
        listen: '“Air hijau itu sehat, tumbuhan menghasilkan oksigen.” Minta siswa ke 100 km dengan pupuk 100%: sampelnya diambil saat fajar.',
        oneDevice: 'Beri setiap kelompok dua tempat di sungai. Mereka menebak oksigen dan hewannya sebelum perahu tiba di sana.',
      },
    },
  },
};
