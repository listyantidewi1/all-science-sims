// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Name the three ways that rain can take on a slope, and check that they add up to all the rain.',
      'Compare the rivers below a slope with forest and below a cleared slope after the same rain.',
      'Use measurements to say what a forest can do against floods and what it cannot do.',
      'Find out which slope loses more soil in the rain, and say why.',
    ],
    id: [
      'Menyebutkan tiga jalan air hujan di sebuah lereng dan memeriksa bahwa jumlahnya sama dengan seluruh hujan.',
      'Membandingkan sungai di bawah lereng berhutan dan di bawah lereng gundul setelah hujan yang sama.',
      'Menjelaskan dengan hasil pengukuran apa yang dapat dan apa yang tidak dapat dilakukan hutan terhadap banjir.',
      'Mencari tahu lereng mana yang kehilangan lebih banyak tanah saat hujan dan menjelaskan sebabnya.',
    ],
  },
  tryThis: {
    en: [
      'Press Start again and let it rain. When the day is over, look at the table under the picture. For each slope, add the water on the leaves, the water that soaked in and the water that ran off. What do you get?',
      'Look at the graph of the same day. Which river reaches its highest point first? How many hours later does the other one follow?',
      'Keep 100 mm of rain. What is the smallest forest that keeps its village dry? Then tick “It rained for days before” and look for it again. What do you find?',
    ],
    id: [
      'Tekan Mulai lagi, lalu turunkan hujan. Setelah satu hari selesai, lihat tabel di bawah gambar. Untuk setiap lereng, jumlahkan air yang tertahan di daun, air yang meresap, dan air yang mengalir. Berapa hasilnya?',
      'Lihat grafik hari itu. Sungai mana yang lebih dulu mencapai titik tertinggi? Berapa jam kemudian sungai yang lain menyusul?',
      'Biarkan hujannya 100 mm. Berapa luas hutan paling kecil yang menjaga desanya tetap kering? Lalu centang “Sudah berhari-hari hujan” dan cari sekali lagi. Apa yang kamu temukan?',
    ],
  },

  learn: {
    background: {
      en: [
        'Rain is measured in millimetres. 100 mm of rain means: if no water flowed away or soaked in, the water would stand 100 mm deep everywhere. That is 10 cm. In Indonesia so much rain in one day is called heavy rain, and more than 150 mm is called extreme.',
        'Rain on a slope can take three ways. A little stays on the leaves and dries off later. A part soaks into the soil. The rest runs down over the ground. This water is called runoff. It is fast and reaches the river first. No water gets lost: the three parts together are always as much as the rain.',
        'In a forest, dead leaves lie on the ground and protect the soil. Roots and small animals make holes in it. So much water can soak in, and it moves slowly. On a cleared slope the raindrops hit the bare soil. They close its small holes with mud. So more water runs off, and it runs faster. It also takes soil with it. This is called erosion, and it makes the river brown.',
        'But the soil has only so much room for water. When it has rained for days, the holes are full. When the rain is very strong, the water comes faster than it can soak in. Then a lot of water runs off in a forest too, and the river can flood. Scientists who studied many rivers say: forests help close to the forest and in the rain that comes often. They cannot stop the great floods of big rivers.',
        'So why are forests still worth protecting? The river below the forest rises later and less high, and that gives people time. The soil stays on the slope and the water stays clean. A young forest needs many years until its soil is as good as in an old one. In this simulation “cleared” means bare soil. Grass, gardens and fields with many plants are somewhere in between.',
      ],
      id: [
        'Hujan diukur dalam milimeter. Hujan 100 mm berarti: jika tidak ada air yang mengalir atau meresap, air akan menggenang setinggi 100 mm di mana-mana. Itu sama dengan 10 cm. Di Indonesia, hujan sebanyak itu dalam satu hari disebut hujan lebat, dan lebih dari 150 mm disebut hujan ekstrem.',
        'Air hujan di lereng dapat menempuh tiga jalan. Sedikit air tertahan di daun dan kemudian menguap. Sebagian meresap ke dalam tanah. Sisanya mengalir di atas permukaan tanah. Air ini disebut limpasan. Limpasan bergerak cepat dan paling dulu sampai di sungai. Tidak ada air yang hilang: jumlah ketiga bagian itu selalu sama dengan banyaknya hujan.',
        'Di hutan, daun-daun kering menutupi dan melindungi tanah. Akar dan hewan kecil membuat lubang-lubang di dalamnya. Karena itu banyak air dapat meresap dan bergerak perlahan. Di lereng gundul, tetes hujan langsung menghantam tanah. Lubang-lubang kecilnya tertutup lumpur. Akibatnya lebih banyak air yang mengalir, dan alirannya lebih cepat. Air itu juga membawa tanah. Ini disebut erosi, dan membuat sungai menjadi cokelat.',
        'Namun ruang untuk air di dalam tanah ada batasnya. Jika hujan sudah turun berhari-hari, lubang-lubang itu penuh. Jika hujannya sangat deras, air datang lebih cepat daripada yang dapat meresap. Maka di hutan pun banyak air yang mengalir, dan sungai dapat meluap. Para ilmuwan yang meneliti banyak sungai mengatakan: hutan membantu di daerah dekat hutan dan pada hujan yang sering terjadi. Hutan tidak dapat mencegah banjir besar di sungai-sungai besar.',
        'Lalu mengapa hutan tetap perlu dilindungi? Sungai di bawah hutan naik lebih lambat dan tidak setinggi yang lain, sehingga orang punya waktu untuk bersiap. Tanah tetap di lereng dan air tetap jernih. Hutan yang baru ditanam perlu bertahun-tahun sampai tanahnya sebaik tanah hutan tua. Dalam simulasi ini “gundul” berarti tanah tanpa tanaman. Padang rumput, kebun, dan ladang yang rapat tanamannya berada di antara keduanya.',
      ],
    },
    figure: {
      caption: {
        en: 'The same rain on two slopes with dry soil. A thick arrow means a lot of water. Water that soaks in moves slowly. Water that runs off reaches the river first and takes loose soil with it.',
        id: 'Hujan yang sama di dua lereng yang tanahnya kering. Panah tebal berarti banyak air. Air yang meresap bergerak perlahan. Air yang mengalir paling dulu sampai di sungai dan membawa tanah yang lepas.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        // an arrow of thickness w from (0,0) to (len,0), turned by `deg`
        const arrow = (x, y, len, w, deg, fill) => { const h = Math.max(9, w * 0.95), t = Math.max(9, w * 0.8); return `<path transform="translate(${x} ${y}) rotate(${deg})" d="M0 ${-w / 2} L${len - t} ${-w / 2} L${len - t} ${-h} L${len} 0 L${len - t} ${h} L${len - t} ${w / 2} L0 ${w / 2} z" fill="${fill}"/>`; };
        const half = (x, forest) => `<g transform="translate(${x} 0)">
    <text x="96" y="20" class="t" text-anchor="middle">${forest ? L('Forest', 'Hutan') : L('Cleared slope', 'Lereng gundul')}</text>
    ${arrow(96, 32, 46, 24, 90, '#4a9fd8')}
    <text x="122" y="54">${L('rain', 'hujan')}</text>
    <path d="M0 186 L192 220 L192 306 L0 306 z" fill="${forest ? '#5b3a22' : '#a65a30'}"/>
    ${forest ? `<path d="M52 196 q-3 26 -26 42 M54 198 q2 30 -4 56 M56 198 q8 24 26 36" fill="none" stroke="#d9b48c" stroke-width="3" stroke-linecap="round"/>
    <path d="M46 199 L49 130 L59 130 L62 201 z" fill="#7a5230"/><path d="M54 84 q-42 -2 -44 26 q-10 26 22 30 q22 10 46 0 q32 -4 22 -30 q-4 -26 -46 -26 z" fill="#2f8a3c"/>
    <text x="54" y="117" text-anchor="middle" class="w">${L('leaves', 'daun')}</text>
    <path d="M0 186 L192 220 L192 226 L0 192 z" fill="#3f6b25"/>` : '<path d="M36 193 L38 178 L56 178 L59 197 z" fill="#7a5230"/><ellipse cx="47" cy="178" rx="9" ry="3" fill="#dcb98a"/>'}
    ${arrow(118, 208, forest ? 66 : 66, forest ? 14 : 6, 90, '#7db6ff')}
    <text x="${forest ? 118 : 118}" y="296" text-anchor="middle" class="w">${L('soaks in', 'meresap')}</text>
    ${forest ? arrow(126, 200, 64, 8, 10, '#2b8fd0') : arrow(78, 186, 114, 18, 10, '#b98352')}
    <text x="190" y="${forest ? 188 : 172}" text-anchor="end">${L('runs off', 'mengalir')}</text>
  </g>`;
        return `
<svg viewBox="0 0 400 312" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Two slopes in the same rain. In the forest most water soaks in and little runs off. On the cleared slope little soaks in and most runs off.', 'Dua lereng dengan hujan yang sama. Di hutan sebagian besar air meresap dan sedikit yang mengalir. Di lereng gundul sedikit yang meresap dan sebagian besar mengalir.')}">
  <style>text{font:16.4px system-ui,sans-serif;fill:currentColor}.t{font:bold 17px system-ui,sans-serif;fill:currentColor}.w{font:bold 16.4px system-ui,sans-serif;fill:#fff}</style>
  ${half(2, true)}
  <line x1="200" y1="10" x2="200" y2="306" stroke="currentColor" opacity=".25" stroke-dasharray="4 5"/>
  ${half(206, false)}
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Rain = water on the leaves + water that soaks in + water that runs off.',
        'In a forest more water soaks in. On bare soil more water runs off, and it runs off faster.',
        'Below a forest the river rises later and less high after the same rain.',
        'When the soil is already wet or the rain is very heavy, a river can flood below a forest too.',
        'Bare soil is washed away much more easily than soil under dead leaves and plants.',
      ],
      id: [
        'Hujan = air di daun + air yang meresap + air yang mengalir di permukaan.',
        'Di hutan lebih banyak air yang meresap. Di tanah gundul lebih banyak air yang mengalir, dan alirannya lebih cepat.',
        'Setelah hujan yang sama, sungai di bawah hutan naik lebih lambat dan tidak setinggi sungai di bawah lereng gundul.',
        'Jika tanah sudah basah atau hujannya sangat lebat, sungai di bawah hutan pun dapat meluap.',
        'Tanah gundul jauh lebih mudah hanyut daripada tanah yang tertutup daun kering dan tanaman.',
      ],
    },
    vocabulary: {
      en: [
        ['Runoff', 'Rain water that flows over the ground and does not soak in.'],
        ['To soak in', 'When water goes down into the small holes of the soil.'],
        ['Erosion', 'When water or wind carries soil away.'],
        ['River bank', 'The edge of the river. When the water rises over it, there is a flood.'],
        ['Cleared slope', 'A slope where the forest has been cut down.'],
        ['Millimetre of rain (mm)', 'How deep the rain water would stand if none of it flowed away.'],
      ],
      id: [
        ['Limpasan', 'Air hujan yang mengalir di atas tanah dan tidak meresap. Nama lainnya aliran permukaan.'],
        ['Meresap', 'Ketika air masuk ke lubang-lubang kecil di dalam tanah.'],
        ['Erosi', 'Ketika air atau angin membawa tanah pergi.'],
        ['Tepi sungai', 'Pinggir sungai. Jika air naik melewatinya, terjadi banjir.'],
        ['Lereng gundul', 'Lereng yang hutannya sudah ditebang.'],
        ['Milimeter hujan (mm)', 'Tinggi air hujan jika tidak ada yang mengalir pergi.'],
      ],
    },
    misconceptions: {
      en: [
        ['“Where there is forest, there is never a flood.”', 'A forest makes the river rise less, but the soil can only take a certain amount of water. After days of rain, or in very heavy rain, there can be a flood below a forest too.'],
        ['“The trees drink all the rain with their roots.”', 'While it rains, trees drink only a little. Most of the water soaks into the holes in the soil. The trees use some of it later.'],
        ['“Nothing soaks into a cleared slope.”', 'Some water does. In the simulation about 25 mm of 100 mm soak in when the soil is dry.'],
        ['“A river is brown because the rain is dirty.”', 'Rain is clear. The river is brown from the soil that the runoff brings along.'],
      ],
      id: [
        ['“Kalau ada hutan, tidak akan pernah banjir.”', 'Hutan membuat air sungai tidak naik terlalu tinggi, tetapi tanah hanya dapat menampung air sampai batas tertentu. Setelah hujan berhari-hari atau saat hujan sangat lebat, banjir juga dapat terjadi di bawah hutan.'],
        ['“Semua air hujan diminum pohon lewat akarnya.”', 'Selama hujan, pohon hanya menyerap sedikit air. Sebagian besar air meresap ke lubang-lubang di dalam tanah. Sebagian dipakai pohon kemudian.'],
        ['“Di lereng gundul tidak ada air yang meresap.”', 'Tetap ada. Dalam simulasi, kira-kira 25 mm dari 100 mm meresap jika tanahnya kering.'],
        ['“Sungai menjadi cokelat karena air hujannya kotor.”', 'Air hujan itu jernih. Sungai menjadi cokelat karena tanah yang terbawa limpasan.'],
      ],
    },
    realWorld: {
      en: [
        'Up to the morning of 1 January 2020 a weather station in the east of Jakarta measured 377 mm of rain in one day. That is more than you can set here.',
        'In Ivory Coast scientists measured two steep slopes for years. In one year one hectare (100 m by 100 m) of bare soil lost about 570 tonnes. One hectare of forest lost about 0.1 tonnes.',
        'When farmers cover the soil with dead leaves and straw, less of it is washed away, even without a forest.',
        'Many villages watch the river upstream and warn each other by phone. Even one more hour helps people to bring themselves to safety.',
        'Forests also store carbon. When they stay, that helps to slow down climate change.',
      ],
      id: [
        'Sampai pagi hari 1 Januari 2020, sebuah stasiun cuaca di Jakarta Timur mengukur hujan 377 mm dalam satu hari. Itu lebih banyak daripada yang dapat kamu atur di sini.',
        'Di Pantai Gading, para ilmuwan mengukur lereng curam selama bertahun-tahun. Dalam satu tahun, satu hektare (100 m kali 100 m) tanah gundul kehilangan kira-kira 570 ton tanah. Satu hektare hutan hanya kehilangan kira-kira 0,1 ton.',
        'Jika petani menutup tanah dengan daun kering dan jerami, tanah yang hanyut lebih sedikit, walaupun tidak ada hutan.',
        'Banyak desa mengamati sungai di bagian hulu dan saling memberi kabar lewat telepon. Tambahan waktu satu jam saja sudah membantu orang menyelamatkan diri.',
        'Hutan juga menyimpan karbon. Jika hutan tetap ada, perubahan iklim dapat diperlambat.',
      ],
    },
    questions: {
      en: [
        { q: '60 mm of rain fall on a slope. 6 mm stay on the leaves and 40 mm soak in. How much runs off?', a: '14 mm. 60 − 6 − 40 = 14. The three parts must give all the rain.' },
        { q: 'After a storm one river is brown and the river in the next valley is nearly clear. What could you guess about the two valleys?', a: 'In the first valley there is probably bare soil, and the runoff brings it to the river. In the other valley plants and dead leaves protect the soil. To be sure you would have to go and look.' },
        { q: 'A village has a large forest above it. Does it still need a plan for a flood?', a: 'Yes. After days of rain or in very heavy rain the river can rise over its bank there too. The forest gives the people more time, and the flood is smaller.' },
      ],
      id: [
        { q: 'Hujan 60 mm turun di sebuah lereng. 6 mm tertahan di daun dan 40 mm meresap. Berapa yang mengalir di permukaan?', a: '14 mm. 60 − 6 − 40 = 14. Jumlah ketiga bagian harus sama dengan seluruh hujan.' },
        { q: 'Setelah badai, sebuah sungai menjadi cokelat, sedangkan sungai di lembah sebelah hampir jernih. Apa dugaanmu tentang kedua lembah itu?', a: 'Di lembah pertama mungkin ada tanah gundul, dan air hujan yang mengalir membawa tanah itu ke sungai. Di lembah yang lain, tanaman dan daun kering melindungi tanah. Supaya yakin, kamu harus melihatnya langsung.' },
        { q: 'Di atas sebuah desa ada hutan yang luas. Apakah desa itu tetap perlu bersiap menghadapi banjir?', a: 'Ya. Setelah hujan berhari-hari atau saat hujan sangat lebat, sungai di sana juga dapat meluap. Hutan memberi warga lebih banyak waktu, dan banjirnya lebih kecil.' },
      ],
    },
    quiz: {
      en: [
        {
          q: 'Press Start again and let 100 mm of rain fall. How much of it ran off the cleared slope?',
          options: [
            { text: '25 mm', why: 'That is the water that soaked into the cleared slope.' },
            { text: '33 mm', why: 'That is the water that ran off the slope with forest.' },
            { text: '75 mm', right: true, why: 'Of 100 mm, 25 mm soaked in and 75 mm ran off.' },
            { text: '100 mm', why: 'That would be all the rain. A part of it soaks into bare soil too.' },
          ],
        },
        {
          q: 'It has rained for a week. The soil in the forest is full of water. Now a very heavy rain comes. What can happen?',
          options: [
            { text: 'Nothing. A forest always stops the water.', why: 'The soil has no room left. Much of the new rain has to run off.' },
            { text: 'The river below the forest can flood too.', right: true, why: 'Full soil takes in only a little water. In the simulation 100 mm on wet soil is already enough.' },
            { text: 'The trees quickly drink the extra water.', why: 'While it rains, trees drink only a little.' },
          ],
        },
        {
          q: 'On a slope 80 mm of rain fall. 7 mm stay on the leaves and 53 mm soak in. How much runs off?',
          options: [
            { text: '20 mm', right: true, why: '80 − 7 − 53 = 20. The three parts together are all the rain.' },
            { text: '27 mm', why: 'You took away the water that soaked in, but forgot the leaves.' },
            { text: '60 mm', why: 'That is the water on the leaves and in the soil together. The rest runs off.' },
          ],
        },
        {
          q: 'A farmer has to work on a slope above a stream. What keeps the most soil on the slope?',
          options: [
            { text: 'Taking away all plants, so that the water can run off quickly', why: 'Fast water on bare soil carries the most soil away.' },
            { text: 'Pressing the soil flat and hard', why: 'Less water soaks into hard soil, so more runs off.' },
            { text: 'Planting only in the dry months and leaving the soil bare in the rainy ones', why: 'The soil needs its cover most of all when it rains.' },
            { text: 'Covering the soil with plants and dead leaves', right: true, why: 'The cover breaks the fall of the drops, and more water can soak in.' },
          ],
        },
      ],
      id: [
        {
          q: 'Tekan Mulai lagi dan turunkan hujan 100 mm. Berapa banyak air yang mengalir dari lereng gundul?',
          options: [
            { text: '25 mm', why: 'Itu air yang meresap di lereng gundul.' },
            { text: '33 mm', why: 'Itu air yang mengalir dari lereng berhutan.' },
            { text: '75 mm', right: true, why: 'Dari 100 mm, 25 mm meresap dan 75 mm mengalir.' },
            { text: '100 mm', why: 'Itu seluruh hujannya. Sebagian air tetap meresap ke tanah gundul.' },
          ],
        },
        {
          q: 'Hujan sudah turun selama seminggu. Tanah di hutan penuh air. Sekarang datang hujan yang sangat lebat. Apa yang dapat terjadi?',
          options: [
            { text: 'Tidak apa-apa. Hutan selalu menahan air.', why: 'Tanahnya sudah tidak punya ruang. Banyak air hujan yang baru harus mengalir.' },
            { text: 'Sungai di bawah hutan juga dapat meluap.', right: true, why: 'Tanah yang penuh hanya menyerap sedikit air. Dalam simulasi, 100 mm di tanah basah sudah cukup.' },
            { text: 'Pohon dengan cepat meminum air tambahannya.', why: 'Selama hujan, pohon hanya menyerap sedikit air.' },
          ],
        },
        {
          q: 'Hujan 80 mm turun di sebuah lereng. 7 mm tertahan di daun dan 53 mm meresap. Berapa yang mengalir?',
          options: [
            { text: '20 mm', right: true, why: '80 − 7 − 53 = 20. Jumlah ketiga bagian sama dengan seluruh hujan.' },
            { text: '27 mm', why: 'Kamu sudah mengurangi air yang meresap, tetapi lupa air di daun.' },
            { text: '60 mm', why: 'Itu air di daun dan di dalam tanah bersama-sama. Sisanya mengalir.' },
          ],
        },
        {
          q: 'Seorang petani harus menggarap lereng di atas sungai kecil. Cara mana yang paling baik menjaga tanah tetap di lereng?',
          options: [
            { text: 'Mencabut semua tanaman supaya air cepat mengalir', why: 'Air yang deras di tanah gundul membawa paling banyak tanah.' },
            { text: 'Memadatkan tanah sampai rata dan keras', why: 'Air sulit meresap ke tanah yang keras, jadi lebih banyak yang mengalir.' },
            { text: 'Menanam hanya di musim kemarau dan membiarkan tanah terbuka di musim hujan', why: 'Tanah justru paling memerlukan penutup saat hujan.' },
            { text: 'Menutup tanah dengan tanaman dan daun kering', right: true, why: 'Penutup itu menahan jatuhnya tetes hujan, dan lebih banyak air dapat meresap.' },
          ],
        },
      ],
    },
    teacher: {
      en: {
        goal: 'Students can say where rain goes on a slope with forest and on a cleared slope, and can show with numbers that a forest makes floods smaller and later but cannot stop every one.',
        time: '45 minutes: 10 for the start and the prediction, 20 for the lab, 15 for the tasks and the talk. One day in the simulation takes about 11 seconds.',
        before: [
          'Cut two large plastic bottles open lengthwise. Put bare soil into one and soil with grass or dead leaves into the other. Lay them at the same slant and pour the same glass of water on both. Compare the colour and the amount of the water that comes out.',
          'Show with a ruler how deep 100 mm of rain is.',
          'Let everyone write down the prediction before the first storm.',
        ],
        during: [
          'Let students read the table under the picture as the rain falls: the three parts always add up to the rain.',
          'Ask at 6 hours: “The rain has stopped. Why does the river below the forest go down more slowly?”',
          'With “Time since the rain began” you can go back to any hour. “Pause” stops the storm.',
        ],
        after: [
          'Look for places at school where water soaks in and places where it runs off. Go out again after the next rain.',
          'Talk about both sides: what the forest does for the village, and what else a village needs, such as warnings, free space beside the river and houses on higher ground.',
        ],
        answers: [
          'Lab, dry soil, 50, 100, 150 and 200 mm: forest 1.0, 2.4, 3.2 and 3.6 m; cleared 2.5, 3.4, 3.8 and 4.2 m.',
          'Lab, wet soil, 50, 100 and 150 mm: forest 1.9, 3.2 and 3.6 m; cleared 2.9, 3.5 and 4.0 m. In the graph the upper dot at 100 mm (3.2 m) is the wet soil, the lower one (2.4 m) the dry soil.',
          'Prediction: the river below the cleared slope rises higher in every storm of the lab. The forest keeps its village dry at 100 mm on dry soil, but not at 150 mm, and not at 100 mm when the soil is already wet.',
          'Task 1: forest 8 + 59 + 33 = 100 mm, cleared 0 + 25 + 75 = 100 mm.',
          'Task 2: the river below the cleared slope is highest after 4.0 hours, the one below the forest after 5.0 hours. That is 1 hour later.',
          'Task 3: 60% forest is enough on dry soil (3.0 m, just at the top of the bank). On wet soil even 100% is not enough (3.2 m).',
          'Soil: after 100 mm about 320 wheelbarrows from the cleared slope and less than 1 from the forest. These are estimates.',
        ],
        listen: '“The forest soaks up everything like a sponge.” Let the student read two rows of the table: 100 mm on dry soil and 100 mm on wet soil. A full sponge takes no more water.',
        oneDevice: 'Show the simulation on the projector. One half of the class watches the river below the forest, the other half the river below the cleared slope. Before each storm everyone votes: flood or no flood? One student writes the results on the board.',
      },
      id: {
        goal: 'Siswa dapat menjelaskan ke mana air hujan pergi di lereng berhutan dan di lereng gundul, dan menunjukkan dengan angka bahwa hutan membuat banjir lebih kecil dan lebih lambat datang, tetapi tidak dapat mencegah semua banjir.',
        time: '45 menit: 10 untuk pembukaan dan prediksi, 20 untuk lab, 15 untuk tugas dan diskusi. Satu hari dalam simulasi berlangsung kira-kira 11 detik.',
        before: [
          'Belah dua botol plastik besar memanjang. Isi yang satu dengan tanah gundul dan yang lain dengan tanah berumput atau bertutup daun kering. Miringkan sama besar, lalu siram masing-masing dengan segelas air. Bandingkan warna dan banyaknya air yang keluar.',
          'Tunjukkan dengan penggaris setinggi apa hujan 100 mm.',
          'Minta semua siswa menulis prediksi sebelum hujan pertama.',
        ],
        during: [
          'Minta siswa membaca tabel di bawah gambar selama hujan turun: jumlah ketiga bagian selalu sama dengan hujannya.',
          'Tanyakan pada jam ke-6: “Hujan sudah berhenti. Mengapa sungai di bawah hutan surut lebih lambat?”',
          'Dengan “Waktu sejak hujan mulai” kamu dapat kembali ke jam mana pun. “Jeda” menghentikan simulasi sementara.',
        ],
        after: [
          'Cari tempat di sekolah yang airnya meresap dan tempat yang airnya mengalir. Periksa lagi setelah hujan berikutnya.',
          'Diskusikan kedua sisi: apa yang dilakukan hutan untuk desa, dan apa lagi yang diperlukan desa, misalnya peringatan dini, lahan kosong di tepi sungai, dan rumah di tempat yang lebih tinggi.',
        ],
        answers: [
          'Lab, tanah kering, 50, 100, 150, dan 200 mm: hutan 1,0; 2,4; 3,2; dan 3,6 m. Gundul 2,5; 3,4; 3,8; dan 4,2 m.',
          'Lab, tanah basah, 50, 100, dan 150 mm: hutan 1,9; 3,2; dan 3,6 m. Gundul 2,9; 3,5; dan 4,0 m. Pada grafik, titik atas di 100 mm (3,2 m) menunjukkan tanah basah, titik bawah (2,4 m) tanah kering.',
          'Prediksi: sungai di bawah lereng gundul naik lebih tinggi pada setiap hujan di lab ini. Hutan menjaga desanya tetap kering pada hujan 100 mm di tanah kering, tetapi tidak pada 150 mm, dan tidak pada 100 mm jika tanahnya sudah basah.',
          'Tugas 1: hutan 8 + 59 + 33 = 100 mm, gundul 0 + 25 + 75 = 100 mm.',
          'Tugas 2: sungai di bawah lereng gundul paling tinggi setelah 4,0 jam, sungai di bawah hutan setelah 5,0 jam. Jadi 1 jam kemudian.',
          'Tugas 3: hutan 60% sudah cukup di tanah kering (3,0 m, tepat setinggi tepi sungai). Di tanah basah, hutan 100% pun tidak cukup (3,2 m).',
          'Tanah: setelah hujan 100 mm, kira-kira 320 gerobak dorong hanyut dari lereng gundul dan kurang dari 1 dari hutan. Ini hanya perkiraan.',
        ],
        listen: '“Hutan menyerap semua air seperti spons.” Minta siswa membaca dua baris tabel: 100 mm di tanah kering dan 100 mm di tanah basah. Spons yang sudah penuh tidak dapat menampung air lagi.',
        oneDevice: 'Tampilkan simulasi di proyektor. Separuh kelas mengamati sungai di bawah hutan, separuh lagi sungai di bawah lereng gundul. Sebelum setiap hujan semua siswa memilih: banjir atau tidak? Seorang siswa menulis hasilnya di papan tulis.',
      },
    },
  },
};
