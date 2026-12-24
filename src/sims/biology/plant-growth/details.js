// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Describe how a bean grows: root, bent stem, first two leaves, leaves in three parts, flowers, pods.',
      'Find out what light, water and warmth do to a growing bean.',
      'Do a fair test: change one thing and keep everything else the same.',
      'Use more than one sign (height, green leaves, stem) to say whether a plant is healthy.',
    ],
    id: [
      'Menjelaskan urutan pertumbuhan kacang: akar, batang yang melengkung, dua daun pertama, daun dengan tiga helai, bunga, polong.',
      'Menyelidiki pengaruh cahaya, air, dan suhu pada tanaman kacang yang sedang tumbuh.',
      'Melakukan uji yang adil: mengubah satu hal dan menyamakan yang lain.',
      'Memakai lebih dari satu tanda (tinggi, daun hijau, batang) untuk menentukan apakah tanaman sehat.',
    ],
  },
  tryThis: {
    en: [
      'Test water: “Enough” in pot A and “None” in pot B. Go to day 5 and look into the soil. What is different?',
      'Test warmth. Which temperature gives the tallest plant on day 21? Try at least four temperatures.',
      'Test water: “Enough” in pot A and “Too much” in pot B. Press Next day again and again. On which day does pot B first look ill? What did you see in the glass just before that?',
    ],
    id: [
      'Uji air: “Cukup” di pot A dan “Tanpa air” di pot B. Buka hari ke-5 dan amati isi tanahnya. Apa yang berbeda?',
      'Uji suhu. Suhu mana yang menghasilkan tanaman paling tinggi pada hari ke-21? Coba paling sedikit empat suhu.',
      'Uji air: “Cukup” di pot A dan “Terlalu banyak” di pot B. Tekan Hari berikutnya berkali-kali. Pada hari ke berapa pot B mulai tampak sakit? Apa yang kamu lihat di gelasnya tepat sebelum itu?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'A bean is a seed. Inside its skin lies a tiny plant with two thick halves full of food. The dry seed waits. When it soaks up water it swells, the skin breaks and a root grows down. Then the stem pushes up through the soil. It is bent like a hook, so the soft tip is pulled up and not pushed. The two halves of the seed come up with it. They feed the young plant, shrink and fall off. The first two leaves are simple. Every later leaf has three parts. At last come flowers, and the flowers turn into pods with new seeds.',
        'A bean needs water, air for its roots, warmth and light. Green leaves use light to make food from water and from a gas in the air (carbon dioxide). What does a bean do when one of these things is missing, or when there is too much of it? Test it first. What scientists have measured is in the answers under “Check yourself” below.',
        'How true is the sim? The day on which the shoot comes up was measured at each temperature. The order of the leaves, flowers and pods, and the time between them, come from a guide for bean farmers. How strongly too little or too much of something slows the plant down is a simple model. The sim also leaves things out. Its bean always comes up when it can; in a real pot some seeds fail, and more of them when it is very cold or very hot. No insects eat the leaves. The temperature is the same day and night, and every pot gets the same amount of water every day. So grow real beans too, and compare.',
      ],
      id: [
        'Kacang adalah biji. Di dalam kulitnya ada tumbuhan yang sangat kecil dan dua keping tebal yang penuh makanan. Biji kering hanya menunggu. Ketika menyerap air, biji menggembung, kulitnya pecah, dan akar tumbuh ke bawah. Kemudian batang mendorong ke atas menembus tanah. Batang itu melengkung seperti kait, sehingga ujungnya yang lembut ditarik ke atas, bukan didorong. Kedua keping biji ikut naik. Keping itu memberi makan tanaman muda, lalu mengerut dan lepas. Dua daun pertama berbentuk sederhana. Setiap daun berikutnya terdiri atas tiga helai. Akhirnya muncul bunga, dan bunga menjadi polong berisi biji baru.',
        'Kacang membutuhkan air, udara untuk akarnya, suhu yang hangat, dan cahaya. Daun hijau memakai cahaya untuk membuat makanan dari air dan dari gas di udara (karbon dioksida). Apa yang terjadi pada kacang jika salah satunya tidak ada, atau malah terlalu banyak? Ujilah dulu. Hasil pengukuran para ilmuwan ada di jawaban pada bagian “Uji pemahaman” di bawah.',
        'Seberapa mirip simulasi ini dengan kenyataan? Hari munculnya tunas diambil dari hasil pengukuran pada tiap suhu. Urutan daun, bunga, dan polong serta jarak waktunya diambil dari buku panduan untuk petani kacang. Seberapa kuat kekurangan atau kelebihan sesuatu memperlambat tanaman adalah model sederhana. Ada juga yang tidak ditampilkan. Biji di simulasi selalu tumbuh jika keadaannya memungkinkan; di pot sungguhan ada biji yang gagal, apalagi jika sangat dingin atau sangat panas. Tidak ada serangga yang memakan daun. Suhu siang dan malam sama, dan setiap pot mendapat air yang sama banyak setiap hari. Jadi, tanamlah juga kacang sungguhan dan bandingkan.',
      ],
    },
    figure: {
      caption: {
        en: 'Left: a bean with one half taken off. The baby plant lies between the two halves, which are full of food. Right: when that food is used up, the green leaves have to make new food. For that they need light, water and carbon dioxide from the air.',
        id: 'Kiri: biji kacang yang satu kepingnya dilepas. Bakal tumbuhan terletak di antara dua keping yang penuh makanan. Kanan: setelah makanan itu habis, daun hijau harus membuat makanan baru. Untuk itu daun membutuhkan cahaya, air, dan karbon dioksida dari udara.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        // An arrow with its own head: a marker that takes the colour of its line does not work in every browser.
        const arrow = (x1, y1, x2, y2, c) => {
          const a = Math.atan2(y2 - y1, x2 - x1), at = (d, w) => `${(x2 - d * Math.cos(a) - w * Math.sin(a)).toFixed(1)} ${(y2 - d * Math.sin(a) + w * Math.cos(a)).toFixed(1)}`;
          return `<path d="M${x1} ${y1} L${at(9, 0)}" stroke="${c}" stroke-width="3.5" fill="none"/><path d="M${x2} ${y2} L${at(12, 6.5)} L${at(12, -6.5)} z" fill="${c}"/>`;
        };
        const lines = (x, y, anchor, list) => list.map((text, i) => `<text x="${x}" y="${y + i * 16}" text-anchor="${anchor}">${text}</text>`).join('');
        return `
<svg viewBox="0 0 360 276" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('A bean cut open, and a green leaf that makes food from light, water and carbon dioxide', 'Biji kacang yang dibelah, dan daun hijau yang membuat makanan dari cahaya, air, dan karbon dioksida')}">
  <style>text{font:14.6px system-ui,sans-serif;fill:currentColor}.h{font-weight:700;font-size:14.8px}.l{stroke:currentColor;stroke-width:1.2;fill:none;opacity:.65}</style>
  <text x="82" y="18" text-anchor="middle" class="h">${L('Food from the seed', 'Makanan dari biji')}</text>
  <text x="268" y="18" text-anchor="middle" class="h">${L('Food from the leaves', 'Makanan dari daun')}</text>
  <line x1="172" y1="32" x2="172" y2="268" class="l" stroke-dasharray="3 4"/>
  <g transform="translate(-3 34)">
  <path d="M20 108 C16 80 40 66 62 74 C76 79 92 79 106 74 C130 66 154 80 150 108 C146 134 118 142 86 142 C52 142 24 134 20 108 Z" fill="#9f2d20"/>
  <path d="M26 108 C23 85 42 73 61 80 C76 85 92 85 107 80 C128 73 147 86 144 108 C140 129 116 136 86 136 C54 136 30 129 26 108 Z" fill="#f2e2b0"/>
  <path d="M68 86 C76 94 86 95 96 98" fill="none" stroke="#7fb24d" stroke-width="7" stroke-linecap="round"/>
  <path d="M94 97 C102 88 116 88 124 95 C114 102 102 103 94 97 Z M94 98 C104 100 112 108 113 118 C102 116 95 108 94 98 Z" fill="#5f9f3a"/>
  <path d="M84 86 L84 40" class="l"/>${lines(84, 32, 'middle', [L('baby plant', 'bakal tumbuhan')])}
  <path d="M54 136 L50 160" class="l"/>${lines(48, 175, 'middle', L(['food store'], ['cadangan', 'makanan']))}
  <path d="M124 135 L130 160" class="l"/>${lines(132, 175, 'middle', [L('skin', 'kulit biji')])}
  </g>
  <path d="M262 262 L262 150" stroke="#5b9a3a" stroke-width="6" stroke-linecap="round" fill="none"/>
  <path d="M262 152 C232 140 218 110 262 76 C306 110 292 140 262 152 Z" fill="#4f9a3a"/>
  <path d="M262 150 L262 84 M262 134 L244 120 M262 134 L280 120 M262 116 L248 104 M262 116 L276 104" stroke="#bfe08f" stroke-width="1.6" fill="none"/>
  <circle cx="200" cy="54" r="13" fill="#f59e0b"/>
  ${arrow(214, 62, 240, 82, '#f59e0b')}${lines(203, 90, 'middle', [L('light', 'cahaya')])}
  ${arrow(326, 76, 296, 98, '#64748b')}${lines(326, 52, 'middle', L(['carbon', 'dioxide'], ['karbon', 'dioksida']))}
  ${arrow(248, 262, 248, 166, '#3b82f6')}${lines(240, 210, 'end', L(['water', 'from the', 'roots'], ['air', 'dari', 'akar']))}
  ${arrow(276, 166, 276, 262, '#c2410c')}${lines(288, 196, 'start', L(['food for', 'the whole', 'plant'], ['makanan', 'untuk', 'seluruh', 'tanaman']))}
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'A seed holds a tiny plant and the food for its first days.',
        'Water wakes the seed. The root comes first, then the stem.',
        'Roots need air as well as water.',
        'Green leaves make the food of the plant, and for that they need light.',
        'In a fair test only one thing is different. Then you know what made the change.',
      ],
      id: [
        'Biji berisi tumbuhan yang sangat kecil dan makanan untuk hari-hari pertamanya.',
        'Air membuat biji mulai tumbuh. Akar muncul lebih dulu, lalu batang.',
        'Akar membutuhkan udara, bukan hanya air.',
        'Daun hijau membuat makanan untuk tumbuhan, dan untuk itu daun membutuhkan cahaya.',
        'Dalam uji yang adil hanya satu hal yang berbeda. Dengan begitu kamu tahu apa penyebab perubahannya.',
      ],
    },
    vocabulary: {
      en: [
        ['Root', 'The part that grows down. It holds the plant and takes in water.'],
        ['Shoot', 'The young stem with its first leaves.'],
        ['Seed halves (cotyledons)', 'The two thick halves of the bean. They hold the food for the young plant.'],
        ['Pod', 'The long green fruit of the bean plant. The new seeds lie inside.'],
        ['Wilt', 'To hang down and go soft.'],
        ['Fair test', 'A test in which only one thing is different.'],
      ],
      id: [
        ['Akar', 'Bagian yang tumbuh ke bawah. Akar menahan tanaman dan menyerap air.'],
        ['Tunas', 'Batang muda dengan daun-daun pertamanya.'],
        ['Keping biji (kotiledon)', 'Dua belahan tebal pada kacang. Di dalamnya ada makanan untuk tanaman muda.'],
        ['Polong', 'Buah kacang yang panjang dan hijau. Biji baru ada di dalamnya.'],
        ['Layu', 'Terkulai dan menjadi lemas.'],
        ['Uji yang adil', 'Uji dengan hanya satu hal yang berbeda.'],
      ],
    },
    misconceptions: {
      en: [
        ['The tallest plant is the healthiest plant.', 'Look at the leaves and the stem too. A bean in the dark grows a long, thin, pale stem very fast. It is using up the last food from the seed.'],
        ['More water is always better.', 'Between the crumbs of soil there are small holes with air. Water that cannot run away fills these holes, and roots without air die.'],
        ['A bean needs light to start growing.', 'It starts in the dark soil, with food from the seed. It needs light later, when that food is gone.'],
        ['Plants eat soil.', 'Plants take water and a very small amount of minerals from the soil. They make their food themselves, in the green leaves.'],
      ],
      id: [
        ['Tanaman yang paling tinggi pasti paling sehat.', 'Perhatikan juga daun dan batangnya. Kacang di tempat gelap menumbuhkan batang yang panjang, kurus, dan pucat dengan sangat cepat. Tanaman itu sedang menghabiskan sisa makanan dari bijinya.'],
        ['Makin banyak air selalu makin baik.', 'Di antara butiran tanah ada rongga kecil berisi udara. Air yang tidak bisa mengalir keluar mengisi rongga itu, dan akar tanpa udara akan mati.'],
        ['Kacang membutuhkan cahaya untuk mulai tumbuh.', 'Kacang mulai tumbuh di dalam tanah yang gelap, dengan makanan dari bijinya. Cahaya dibutuhkan kemudian, setelah makanan itu habis.'],
        ['Tumbuhan memakan tanah.', 'Dari tanah, tumbuhan mengambil air dan sedikit sekali mineral. Makanannya dibuat sendiri di daun yang hijau.'],
      ],
    },
    realWorld: {
      en: [
        'Bean sprouts (tauge) are grown in the dark on purpose. That is why they are long and white.',
        'Farmers build raised beds with ditches between them, so that rain water can run away from the roots.',
        'Flower pots have a hole in the bottom. The glasses in the sim have none.',
        'Farmers in cold countries wait until the soil is warm before they sow beans.',
      ],
      id: [
        'Tauge sengaja ditumbuhkan di tempat gelap. Itulah sebabnya tauge panjang dan putih.',
        'Petani membuat bedengan dengan parit di antaranya, supaya air hujan mengalir menjauh dari akar.',
        'Pot bunga punya lubang di dasarnya. Gelas di simulasi ini tidak berlubang.',
        'Petani di negara dingin menunggu sampai tanah hangat sebelum menanam kacang.',
      ],
    },
    questions: {
      en: [
        { q: 'What is known about beans and light?', a: 'Beans come up with or without light. In the dark the stem grows very fast, up to about 5 cm a day in one study, and stays thin and pale. The plant lives on the food from the seed and dies when it is used up (Díaz-Ruiz and others, 1999). In weak light the stem gets long and thin and the leaves are thin and few. In good light the stem is short and strong and the leaves are dark green.' },
        { q: 'What is known about beans and water?', a: 'A dry bean does not start. To start, it soaks up about as much water as it weighs. With too little water the plant stays small. When the soil is full of water, the roots get no air, because oxygen moves about 10,000 times more slowly through water than through air. In one greenhouse test almost all bush beans with flowers or pods died after standing in water for more than one day (Reed and others, 2005).' },
        { q: 'What is known about beans and warmth?', a: 'Days until the shoot comes up, measured by J. F. Harrington: 16 days at 15 °C, 11 days at 20 °C, 8 days at 25 °C and 6 days at 30 °C and 35 °C. At 10 °C and at 40 °C few or no beans come up. When days are hotter than about 30 °C, many flowers fall off and there are fewer pods.' },
        { q: 'You put a bean in the shade and give it less water too. It stays small. Can you say that the shade is the reason?', a: 'No. You changed two things, so either of them could be the reason. For a fair test, give both plants the same water and change only the light.' },
      ],
      id: [
        { q: 'Apa yang diketahui tentang kacang dan cahaya?', a: 'Tunas kacang muncul dengan atau tanpa cahaya. Di tempat gelap batangnya tumbuh sangat cepat, sampai sekitar 5 cm sehari dalam satu penelitian, dan tetap kurus serta pucat. Tanaman itu hidup dari makanan di bijinya dan mati setelah makanan itu habis (Díaz-Ruiz dan rekan, 1999). Pada cahaya yang lemah batangnya panjang dan kurus, daunnya tipis dan sedikit. Pada cahaya yang cukup batangnya pendek dan kuat, daunnya hijau tua.' },
        { q: 'Apa yang diketahui tentang kacang dan air?', a: 'Kacang kering tidak mulai tumbuh. Untuk mulai tumbuh, biji menyerap air kira-kira seberat bijinya sendiri. Dengan air yang terlalu sedikit tanaman tetap kecil. Jika tanah penuh air, akar tidak mendapat udara, karena oksigen bergerak sekitar 10.000 kali lebih lambat di dalam air daripada di udara. Dalam satu percobaan di rumah kaca, hampir semua tanaman buncis tegak yang sudah berbunga atau berpolong mati setelah tergenang lebih dari satu hari (Reed dan rekan, 2005).' },
        { q: 'Apa yang diketahui tentang kacang dan suhu?', a: 'Lama waktu sampai tunas muncul, diukur oleh J. F. Harrington: 16 hari pada 15 °C, 11 hari pada 20 °C, 8 hari pada 25 °C, dan 6 hari pada 30 °C dan 35 °C. Pada 10 °C dan 40 °C hanya sedikit atau tidak ada kacang yang tumbuh. Jika siang hari lebih panas dari sekitar 30 °C, banyak bunga rontok dan polongnya lebih sedikit.' },
        { q: 'Kamu menaruh kacang di tempat teduh dan juga mengurangi airnya. Tanamannya tetap kecil. Bisakah kamu mengatakan bahwa tempat teduh penyebabnya?', a: 'Tidak. Kamu mengubah dua hal, jadi penyebabnya bisa salah satu dari keduanya. Untuk uji yang adil, beri kedua tanaman air yang sama dan ubah cahayanya saja.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Use the sim: test warmth with 20 °C in pot A and 30 °C in pot B. On which day does the stem come out of the soil?', options: [
          { text: 'Both on day 8', why: 'Day 8 is right for 25 °C. Set the two pots to 20 °C and 30 °C and count again.' },
          { text: 'Pot A on day 11, pot B on day 6', why: 'Yes. Measurements with real beans gave the same days. The warmer bean comes up sooner.', right: true },
          { text: 'Pot A on day 6, pot B on day 11', why: 'It is the other way round. Look at the name on each picture.' },
          { text: 'Pot A on day 20, pot B on day 30', why: '20 and 30 are the temperatures. The days are on the day slider.' },
        ] },
        { q: 'Why can a bean start to grow in a dark place?', options: [
          { text: 'It uses the food in the seed.', why: 'Yes. The two halves of the bean feed the young plant for the first weeks.', right: true },
          { text: 'It eats the soil.', why: 'Plants do not eat soil. From the soil they take water and a little minerals.' },
          { text: 'It makes food without light.', why: 'Green leaves can make food only with light.' },
        ] },
        { q: 'Rani puts bean A in the sun and waters it every day. She puts bean B in the shade and waters it once a week. A grows better. What can Rani say?', options: [
          { text: 'Beans need sun.', why: 'That may be true, but this test does not show it. The water was different too.' },
          { text: 'Beans need water every day.', why: 'That may be true, but this test does not show it. The light was different too.' },
          { text: 'She cannot say what made the difference.', why: 'Yes. Two things were different, so it was not a fair test.', right: true },
        ] },
        { q: 'After heavy rain a bean field stays under water for two weeks. What will most likely happen?', options: [
          { text: 'The beans grow faster, because they have a lot to drink.', why: 'Roots can take in only what they need. The water also keeps the air away.' },
          { text: 'The leaves turn yellow and the plants die.', why: 'Yes. The water fills the holes in the soil, and roots without air die. You saw the same with “Too much”.', right: true },
          { text: 'Nothing changes, because plants only stop growing without water.', why: 'Too little water is bad for a plant, and so is too much.' },
        ] },
      ],
      id: [
        { q: 'Gunakan simulasi: uji suhu dengan 20 °C di pot A dan 30 °C di pot B. Pada hari ke berapa batangnya keluar dari tanah?', options: [
          { text: 'Keduanya pada hari ke-8', why: 'Hari ke-8 benar untuk 25 °C. Atur kedua pot ke 20 °C dan 30 °C, lalu hitung lagi.' },
          { text: 'Pot A pada hari ke-11, pot B pada hari ke-6', why: 'Ya. Pengukuran pada kacang sungguhan memberi hari yang sama. Kacang di suhu lebih hangat muncul lebih dulu.', right: true },
          { text: 'Pot A pada hari ke-6, pot B pada hari ke-11', why: 'Terbalik. Perhatikan nama pada tiap gambar.' },
          { text: 'Pot A pada hari ke-20, pot B pada hari ke-30', why: '20 dan 30 adalah suhunya. Harinya terlihat di penggeser hari.' },
        ] },
        { q: 'Mengapa kacang bisa mulai tumbuh di tempat gelap?', options: [
          { text: 'Kacang memakai makanan di dalam bijinya.', why: 'Ya. Kedua keping biji memberi makan tanaman muda pada minggu-minggu pertama.', right: true },
          { text: 'Kacang memakan tanah.', why: 'Tumbuhan tidak memakan tanah. Dari tanah tumbuhan mengambil air dan sedikit mineral.' },
          { text: 'Kacang membuat makanan tanpa cahaya.', why: 'Daun hijau hanya bisa membuat makanan jika ada cahaya.' },
        ] },
        { q: 'Rani menaruh kacang A di tempat terang dan menyiramnya setiap hari. Kacang B ditaruh di tempat teduh dan disiram seminggu sekali. Kacang A tumbuh lebih baik. Apa yang bisa dikatakan Rani?', options: [
          { text: 'Kacang membutuhkan cahaya matahari.', why: 'Mungkin benar, tetapi uji ini tidak menunjukkannya. Airnya juga berbeda.' },
          { text: 'Kacang membutuhkan air setiap hari.', why: 'Mungkin benar, tetapi uji ini tidak menunjukkannya. Cahayanya juga berbeda.' },
          { text: 'Ia tidak bisa mengatakan apa penyebab perbedaannya.', why: 'Ya. Ada dua hal yang berbeda, jadi ujinya tidak adil.', right: true },
        ] },
        { q: 'Setelah hujan lebat, kebun kacang tergenang air selama dua minggu. Apa yang paling mungkin terjadi?', options: [
          { text: 'Kacang tumbuh lebih cepat karena airnya banyak.', why: 'Akar hanya mengambil air seperlunya. Air itu juga menghalangi udara.' },
          { text: 'Daunnya menguning dan tanamannya mati.', why: 'Ya. Air mengisi rongga di tanah, dan akar tanpa udara akan mati. Kamu melihat hal yang sama pada “Terlalu banyak”.', right: true },
          { text: 'Tidak ada yang berubah, karena tumbuhan hanya terganggu jika kekurangan air.', why: 'Air yang terlalu sedikit buruk untuk tumbuhan, begitu juga air yang terlalu banyak.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students test one condition at a time and use height and green leaves together to judge whether a bean is healthy.',
        time: '40 minutes: 5 to predict, 20 for the light test, 10 for water or warmth, 5 to conclude. Real beans beside it need about four weeks.',
        before: ['Show dry beans and beans that have soaked overnight. Let students open a soaked bean and look for the baby plant.', 'If you can, plant real beans in clear cups on the same day: one by the window, one in a cupboard, with the same water.', 'Let every student write the prediction before the sim starts.'],
        during: ['One student sets the day, one reads the ruler, one counts the green leaves, one writes.', 'At day 14, stop. Ask: which bean would you rather have? How do you know?', 'Changing a condition plants new seeds, so the days start again at 0.'],
        after: ['Let students complete the sentence: “I know that light matters, because on day … the plant in the … had …”.', 'Compare with the real beans. Talk about why they are not exactly like the sim.'],
        answers: [
          'Light test, day 7: 0 cm in both pots. Day 14: 10 cm with 2 green leaves in the sun, 22 cm with 0 green leaves in the dark. Day 21: 20 cm with 5 green leaves, and 17 cm with a limp stem. Day 28: 35 cm with 8 green leaves, and a dead plant of 8 cm. The bean in the dark is taller at first, but it is not healthy.',
          'Try 1: with enough water the seed has a root of about 3 cm on day 5. Without water the seed is still dry and hard.',
          'Try 2, height on day 21: 0 cm at 10 °C, 5 cm at 15 °C, 11 cm at 20 °C, 20 cm at 25 °C, 28 cm at 30 °C, 13 cm at 35 °C and 0 cm at 40 °C. So 30 °C gives the tallest plant.',
          'Try 3: the water reaches the top of the soil on day 12. On day 15 the leaves turn yellow, on day 18 the plant hangs limp, and on day 23 it is dead.',
          'Water test, height on day 21: 0 cm with none, 8 cm with a little, 20 cm with enough, 8 cm (limp) with too much.',
        ],
        listen: ['“It is taller, so it is better.” Ask about the colour and the leaves.', '“It grew in the dark, so it does not need light.” Go on to day 28 and ask where its food came from.', '“The plant drinks more, so it grows more.” Ask what is in the holes between the crumbs of soil.'],
        oneDevice: 'Show the sim on the board and hand out the empty worksheet. Vote on the prediction with raised hands. Different students come forward to set the day and read the ruler, and everyone fills in the table. For the warmth test, each group is in charge of one temperature.',
      },
      id: {
        goal: 'Siswa menguji satu keadaan pada satu waktu, lalu memakai tinggi dan jumlah daun hijau bersama-sama untuk menilai apakah tanaman kacang sehat.',
        time: '40 menit: 5 untuk prediksi, 20 untuk uji cahaya, 10 untuk uji air atau suhu, 5 untuk kesimpulan. Kacang sungguhan sebagai pembanding membutuhkan sekitar empat minggu.',
        before: ['Tunjukkan kacang kering dan kacang yang sudah direndam semalam. Minta siswa membuka kacang yang direndam dan mencari bakal tumbuhannya.', 'Jika bisa, tanam kacang sungguhan di gelas plastik bening pada hari yang sama: satu di dekat jendela, satu di lemari, dengan air yang sama banyak.', 'Minta setiap siswa menulis prediksi sebelum simulasi dimulai.'],
        during: ['Satu siswa mengatur hari, satu membaca penggaris, satu menghitung daun hijau, satu mencatat.', 'Berhentilah pada hari ke-14. Tanyakan: kacang mana yang lebih kamu inginkan? Dari mana kamu tahu?', 'Mengubah keadaan berarti menanam biji baru, jadi harinya mulai lagi dari 0.'],
        after: ['Minta siswa melengkapi kalimat: “Aku tahu cahaya itu penting, karena pada hari ke-… tanaman di tempat … memiliki …”.', 'Bandingkan dengan kacang sungguhan. Bahas mengapa hasilnya tidak persis sama dengan simulasi.'],
        answers: [
          'Uji cahaya, hari ke-7: 0 cm di kedua pot. Hari ke-14: 10 cm dengan 2 daun hijau di tempat terang, 22 cm dengan 0 daun hijau di tempat gelap. Hari ke-21: 20 cm dengan 5 daun hijau, dan 17 cm dengan batang yang lemas. Hari ke-28: 35 cm dengan 8 daun hijau, dan tanaman mati setinggi 8 cm. Kacang di tempat gelap mula-mula lebih tinggi, tetapi tidak sehat.',
          'Coba 1: dengan air yang cukup, biji sudah punya akar sekitar 3 cm pada hari ke-5. Tanpa air, biji tetap kering dan keras.',
          'Coba 2, tinggi pada hari ke-21: 0 cm pada 10 °C, 5 cm pada 15 °C, 11 cm pada 20 °C, 20 cm pada 25 °C, 28 cm pada 30 °C, 13 cm pada 35 °C, dan 0 cm pada 40 °C. Jadi, tanaman paling tinggi ada pada 30 °C.',
          'Coba 3: air mencapai permukaan tanah pada hari ke-12. Pada hari ke-15 daunnya menguning, pada hari ke-18 tanaman layu, dan pada hari ke-23 tanaman mati.',
          'Uji air, tinggi pada hari ke-21: 0 cm tanpa air, 8 cm dengan sedikit air, 20 cm dengan air cukup, 8 cm (layu) dengan air terlalu banyak.',
        ],
        listen: ['“Lebih tinggi, jadi lebih bagus.” Tanyakan warna dan daunnya.', '“Kacangnya tumbuh di tempat gelap, jadi tidak butuh cahaya.” Lanjutkan ke hari ke-28 dan tanyakan dari mana makanannya.', '“Makin banyak minum, makin besar tumbuhnya.” Tanyakan apa isi rongga di antara butiran tanah.'],
        oneDevice: 'Tampilkan simulasi di papan dan bagikan lembar kerja kosong. Ambil suara untuk prediksi dengan angkat tangan. Siswa bergantian maju untuk mengatur hari dan membaca penggaris, dan semua siswa mengisi tabel. Untuk uji suhu, setiap kelompok bertanggung jawab atas satu suhu.',
      },
    },
  },
};
