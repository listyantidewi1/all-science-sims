// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Read from a graph when prey and predators are most numerous, and explain the order.',
      'Compare a meadow with foxes and a meadow without foxes: rabbits, grass, and what the rabbits die of.',
      'Test with a model who gains when more food grows at the start of a food chain, and say what the model leaves out.',
    ],
    id: [
      'Membaca dari grafik kapan mangsa dan pemangsa paling banyak, dan menjelaskan urutannya.',
      'Membandingkan padang dengan rubah dan padang tanpa rubah: kelincinya, rumputnya, dan penyebab kelinci mati.',
      'Menguji dengan model siapa yang diuntungkan ketika makanan di awal rantai makanan bertambah, dan menyebutkan apa yang tidak ada di dalam model.',
    ],
  },
  tryThis: {
    en: [
      'Let one run go to the end. Drag the line in the graph to the first high point of the rabbits, then to the first high point of the foxes. Which comes later, and by how many steps?',
      'Set the foxes at the start to 0. How many rabbits live in the meadow at the end? What do the rabbits die of now?',
      'Do foxes do better when every rabbit feeds them for longer? Try 4, 6 and 10 steps and press Start again each time. Compare the averages and the graphs, and explain what you see.',
    ],
    id: [
      'Biarkan satu percobaan berjalan sampai selesai. Geser garis di grafik ke puncak pertama kelinci, lalu ke puncak pertama rubah. Mana yang datang belakangan, dan berapa langkah selisihnya?',
      'Atur rubah pada awal menjadi 0. Berapa kelinci yang hidup di padang pada akhirnya? Apa penyebab kelinci mati sekarang?',
      'Apakah rubah lebih diuntungkan kalau satu kelinci cukup untuk waktu yang lebih lama? Coba 4, 6, dan 10 langkah, dan tekan Mulai lagi setiap kali. Bandingkan rata-rata dan grafiknya, lalu jelaskan apa yang kamu lihat.',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'Grass gets its energy from the Sun. Rabbits get theirs from grass, and foxes get theirs from rabbits. This is a food chain. At each link animals use up most of the energy themselves, to move and to keep warm. Only a small part becomes a body that the next animal can eat. So there are usually far fewer predators than prey.',
        'The numbers of prey and predators depend on each other. When there are many rabbits, foxes find food easily and raise more young. That takes time, so the foxes reach their highest number after the rabbits. Now many foxes hunt, and the rabbits become fewer. Then many foxes go hungry. When few foxes are left, more young rabbits survive, and it can begin again.',
        'The simulation does not contain a rule for these ups and downs. It has rules only for single animals: move, eat, use up energy, have young, die. The curves come out of what all the animals do together. Scientists use such models to test ideas that they cannot try out in nature.',
        'What the simulation leaves out: real animal numbers go up and down less regularly. Weather, disease and other food change them, and animals move in and out. Real foxes also eat voles, birds, insects and fruit, so they do not depend on rabbits alone. Real rabbits dig burrows and live in groups.',
      ],
      id: [
        'Rumput mendapat energi dari Matahari. Kelinci mendapat energi dari rumput, dan rubah dari kelinci. Inilah rantai makanan. Di setiap mata rantai, hewan memakai sendiri sebagian besar energinya untuk bergerak dan menjaga suhu tubuh. Hanya sebagian kecil menjadi tubuh yang bisa dimakan hewan berikutnya. Karena itu, pemangsa biasanya jauh lebih sedikit daripada mangsanya.',
        'Jumlah mangsa dan jumlah pemangsa saling memengaruhi. Ketika kelinci banyak, rubah mudah mendapat makanan dan membesarkan lebih banyak anak. Itu perlu waktu, jadi jumlah rubah mencapai puncaknya setelah kelinci. Sekarang banyak rubah berburu, dan kelinci berkurang. Lalu banyak rubah kelaparan. Ketika rubah tinggal sedikit, lebih banyak anak kelinci bertahan hidup, dan semuanya bisa mulai lagi.',
        'Di dalam simulasi ini tidak ada aturan tentang naik turunnya jumlah hewan. Aturannya hanya untuk setiap hewan: bergerak, makan, memakai energi, beranak, mati. Bentuk grafiknya muncul dari apa yang dilakukan semua hewan bersama-sama. Ilmuwan memakai model seperti ini untuk menguji gagasan yang tidak bisa dicoba di alam.',
        'Yang tidak ada di simulasi ini: di alam, jumlah hewan naik turun dengan kurang teratur. Cuaca, penyakit, dan makanan lain ikut mengubahnya, dan hewan datang dan pergi. Rubah yang sebenarnya juga memakan tikus, burung, serangga, dan buah, jadi tidak bergantung pada kelinci saja. Kelinci yang sebenarnya menggali liang dan hidup berkelompok.',
      ],
    },
    figure: {
      caption: {
        en: 'One round of the ups and downs, in four stages. The curves are calculated with very simple equations for prey and predators. Curves measured in nature are never this regular.',
        id: 'Satu putaran naik turun dalam empat tahap. Garisnya dihitung dengan persamaan yang sangat sederhana untuk mangsa dan pemangsa. Data dari alam tidak pernah seteratur ini.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const stage = (n, x, y, dx, dy) => `<circle cx="${x}" cy="${y}" r="3.5" fill="currentColor"/><text x="${x + dx}" y="${y + dy}" class="b" text-anchor="middle">${n}</text>`;
        return `
<svg viewBox="0 0 340 296" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Two curves over time. The rabbits reach their highest number first, the foxes a little later. Then the rabbits are fewest, and after them the foxes.', 'Dua garis menurut waktu. Kelinci mencapai puncak lebih dulu, rubah sedikit kemudian. Lalu kelinci paling sedikit, dan setelah itu rubah.')}">
  <style>text{font:15px system-ui,sans-serif;fill:currentColor}.b{font-weight:700}.r{fill:none;stroke:#8b7355;stroke-width:3}.f{fill:none;stroke:#ea580c;stroke-width:3;stroke-dasharray:7 4}.a{fill:none;stroke:currentColor;stroke-width:1.4}</style>
  <path class="a" d="M22 14V170H334"/>
  <text transform="translate(15 158) rotate(-90)">${L('number', 'jumlah')}</text>
  <text x="334" y="187" text-anchor="end">${L('time', 'waktu')}</text>
  <path class="r" d="M22.0 97.6L25.9 90.3L29.8 82.3L33.7 73.8L37.6 65.1L41.5 56.5L45.4 48.6L49.3 41.9L53.2 37.5L57.1 36.0L61.0 38.3L64.9 44.5L68.9 54.2L72.8 66.2L76.7 79.2L80.6 91.7L84.5 102.8L88.4 112.1L92.3 119.6L96.2 125.3L100.1 129.6L104.0 132.7L107.9 134.8L111.8 136.1L115.7 136.7L119.6 136.7L123.5 136.1L127.4 135.0L131.3 133.3L135.2 131.2L139.1 128.5L143.0 125.3L146.9 121.5L150.8 117.0L154.7 112.0L158.6 106.2L162.6 99.7L166.5 92.5L170.4 84.7L174.3 76.4L178.2 67.7L182.1 59.0L186.0 50.8L189.9 43.7L193.8 38.5L197.7 36.1L201.6 37.2L205.5 42.2L209.4 51.0L213.3 62.5L217.2 75.3L221.1 88.1L225.0 99.7L228.9 109.6L232.8 117.6L236.7 123.8L240.6 128.5L244.5 131.9L248.4 134.3L252.3 135.8L256.3 136.6L260.2 136.7L264.1 136.3L268.0 135.3L271.9 133.9L275.8 131.9L279.7 129.4L283.6 126.3L287.5 122.7L291.4 118.4L295.3 113.5L299.2 108.0L303.1 101.7L307.0 94.7L310.9 87.1L314.8 78.9L318.7 70.3L322.6 61.6L326.5 53.2"/>
  <path class="f" d="M22.0 151.7L25.9 151.5L29.8 151.0L33.7 150.1L37.6 148.6L41.5 146.6L45.4 143.8L49.3 140.1L53.2 135.4L57.1 129.7L61.0 123.1L64.9 116.0L68.9 109.1L72.8 103.1L76.7 98.8L80.6 96.6L84.5 96.5L88.4 98.3L92.3 101.5L96.2 105.6L100.1 110.2L104.0 115.0L107.9 119.8L111.8 124.3L115.7 128.5L119.6 132.3L123.5 135.8L127.4 138.9L131.3 141.6L135.2 143.9L139.1 145.9L143.0 147.6L146.9 149.0L150.8 150.1L154.7 150.9L158.6 151.5L162.6 151.7L166.5 151.6L170.4 151.2L174.3 150.4L178.2 149.1L182.1 147.2L186.0 144.7L189.9 141.3L193.8 136.9L197.7 131.5L201.6 125.1L205.5 118.1L209.4 111.1L213.3 104.7L217.2 99.8L221.1 97.0L225.0 96.3L228.9 97.6L232.8 100.5L236.7 104.3L240.6 108.8L244.5 113.6L248.4 118.4L252.3 123.0L256.3 127.3L260.2 131.2L264.1 134.8L268.0 138.0L271.9 140.8L275.8 143.3L279.7 145.4L283.6 147.1L287.5 148.6L291.4 149.8L295.3 150.7L299.2 151.3L303.1 151.7L307.0 151.7L310.9 151.4L314.8 150.7L318.7 149.5L322.6 147.8L326.5 145.5"/>
  <path class="a" stroke-dasharray="2 3" d="M198.5 34V16M224.3 94V16"/>
  <path class="a" d="M198.5 20H224.3"/>
  <text x="230" y="25">${L('delay', 'jeda waktu')}</text>
  <text x="180" y="58" text-anchor="end" class="b" style="fill:#8b7355">${L('rabbits', 'kelinci')}</text>
  <text x="242" y="98" class="b" style="fill:#ea580c">${L('foxes', 'rubah')}</text>
  ${stage(1, 56.8, 36, 0, -9)}${stage(2, 82.6, 96.3, 12, -7)}${stage(3, 117.4, 136.7, 0, 17)}${stage(4, 163.7, 151.7, 13, 9)}
  <text x="6" y="215"><tspan class="b">1</tspan>  ${L('Many rabbits: more young foxes', 'Banyak kelinci: anak rubah bertambah')}</text>
  <text x="6" y="239"><tspan class="b">2</tspan>  ${L('Many foxes: rabbits become fewer', 'Banyak rubah: kelinci berkurang')}</text>
  <text x="6" y="263"><tspan class="b">3</tspan>  ${L('Few rabbits: many foxes go hungry', 'Sedikit kelinci: banyak rubah kelaparan')}</text>
  <text x="6" y="287"><tspan class="b">4</tspan>  ${L('Few foxes: more rabbits survive', 'Sedikit rubah: kelinci bertambah lagi')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Energy goes from grass to rabbits to foxes. There are usually far fewer predators than prey.',
        'Predators and prey change each other’s numbers. The predators follow with a delay, because raising young and starving take time.',
        'Without predators the prey does not grow without end. Its food runs short, and hunger sets the limit.',
        'More food at the start of a food chain does not help every link equally.',
        'A model shows what can follow from its rules. In nature the ups and downs are less regular.',
      ],
      id: [
        'Energi berpindah dari rumput ke kelinci, lalu ke rubah. Pemangsa biasanya jauh lebih sedikit daripada mangsanya.',
        'Pemangsa dan mangsa saling mengubah jumlah. Pemangsa mengikuti dengan jeda waktu, karena membesarkan anak dan kelaparan perlu waktu.',
        'Tanpa pemangsa, mangsa tidak bertambah tanpa batas. Makanannya menjadi kurang, dan kelaparan menjadi batasnya.',
        'Makanan tambahan di awal rantai makanan tidak membantu semua mata rantai dengan sama besar.',
        'Model menunjukkan apa yang bisa terjadi dari aturan-aturannya. Di alam, naik turunnya kurang teratur.',
      ],
    },
    vocabulary: {
      en: [
        ['Predator', 'An animal that hunts and eats other animals.'],
        ['Prey', 'An animal that is hunted and eaten by others.'],
        ['Food chain', 'A row of living things in which each one is food for the next.'],
        ['Population', 'All the animals of one kind that live in one place.'],
        ['Cycle', 'Something that comes back again and again, here the ups and downs of the numbers.'],
        ['Model', 'A simplified copy of a part of the world, used to test ideas.'],
      ],
      id: [
        ['Pemangsa', 'Hewan yang berburu dan memakan hewan lain. Disebut juga predator.'],
        ['Mangsa', 'Hewan yang diburu dan dimakan hewan lain.'],
        ['Rantai makanan', 'Urutan makhluk hidup, yang satu menjadi makanan bagi yang berikutnya.'],
        ['Populasi', 'Semua hewan sejenis yang hidup di satu tempat.'],
        ['Siklus', 'Sesuatu yang berulang terus, di sini naik turunnya jumlah hewan.'],
        ['Model', 'Tiruan sederhana dari sebagian dunia, dipakai untuk menguji gagasan.'],
      ],
    },
    misconceptions: {
      en: [
        ['Foxes are bad and rabbits are good.', 'Animals are not good or bad because of what they eat. A rabbit eats grass to live, a fox eats rabbits to live. Each has a place in the food chain.'],
        ['Without foxes every rabbit would have a long life.', 'The rabbits become more, until there is not enough grass for all. Then many of them die of hunger.'],
        ['When the rabbits become fewer, the foxes become fewer at the same moment.', 'Foxes can live on their stored energy for a while. Their number falls only later.'],
        ['In nature the numbers go up and down as regularly as in a textbook.', 'Weather, disease and other food disturb the ups and downs. Many kinds of animals show no clear cycle at all.'],
      ],
      id: [
        ['Rubah itu jahat dan kelinci itu baik.', 'Hewan tidak baik atau jahat karena makanannya. Kelinci makan rumput untuk hidup, rubah makan kelinci untuk hidup. Masing-masing punya tempat di rantai makanan.'],
        ['Tanpa rubah, semua kelinci akan berumur panjang.', 'Kelinci bertambah sampai rumputnya tidak cukup untuk semua. Lalu banyak kelinci mati kelaparan.'],
        ['Ketika kelinci berkurang, rubah juga langsung berkurang.', 'Rubah bisa hidup dari simpanan energinya untuk sementara. Jumlahnya baru turun kemudian.'],
        ['Di alam, jumlah hewan naik turun seteratur di buku pelajaran.', 'Cuaca, penyakit, dan makanan lain mengganggu naik turunnya. Banyak jenis hewan sama sekali tidak menunjukkan siklus yang jelas.'],
      ],
    },
    realWorld: {
      en: [
        'In the forests of northern Canada the snowshoe hare becomes common and rare again about every 8 to 11 years. The lynx, which hunts it, follows one to two years later. People first noticed this in the old lists of furs that hunters sold.',
        'Farmers in Central Java and Yogyakarta put up nest boxes for barn owls beside their rice fields. In one study in Central Java, about nine out of ten animals that the owls had eaten were rats. The owls lower the damage, but they do not remove every rat.',
        'European rabbits were set free in Australia in 1859. About 50 years later they lived in most of the continent.',
        'Real red foxes eat about half a kilogram of food a day. When one kind of food becomes rare, they eat more of another.',
      ],
      id: [
        'Di hutan Kanada utara, terwelu salju menjadi banyak lalu langka lagi kira-kira setiap 8 sampai 11 tahun. Lynx, kucing liar yang memburunya, menyusul satu sampai dua tahun kemudian. Hal ini pertama kali terlihat dari catatan lama tentang kulit bulu yang dijual para pemburu.',
        'Petani di Jawa Tengah dan Yogyakarta memasang rumah burung hantu (serak jawa) di dekat sawah. Dalam satu penelitian di Jawa Tengah, sekitar sembilan dari sepuluh hewan yang dimakan burung hantu itu adalah tikus. Burung hantu mengurangi kerusakan, tetapi tidak menghabiskan semua tikus.',
        'Kelinci Eropa dilepaskan di Australia pada tahun 1859. Sekitar 50 tahun kemudian, kelinci sudah hidup di sebagian besar benua itu.',
        'Rubah merah yang sebenarnya makan sekitar setengah kilogram sehari. Kalau satu jenis makanan menjadi langka, rubah makan lebih banyak makanan lain.',
      ],
    },
    questions: {
      en: [
        { q: 'A summer has much rain, and the grass grows well. What happens to the rabbits first, and what may happen to the foxes later?', a: 'More rabbits find food and have young, so there are more rabbits. After some time the foxes find more prey and raise more young. Their number rises later than the number of rabbits.' },
        { q: 'Why can a meadow feed many more rabbits than foxes?', a: 'Rabbits use up most of the energy from the grass themselves, to move and keep warm. Only what is left in their bodies can feed foxes. So it takes many rabbits to feed one fox.' },
        { q: 'The simulation shows cycles. Does this prove that rabbits and foxes in a real meadow go up and down in the same way?', a: 'No. It shows that such rules can lead to cycles. Whether it happens in a real meadow must be checked by counting animals there for many years.' },
      ],
      id: [
        { q: 'Pada suatu musim hujan turun banyak, dan rumput tumbuh subur. Apa yang terjadi pada kelinci lebih dulu, dan apa yang mungkin terjadi pada rubah kemudian?', a: 'Lebih banyak kelinci mendapat makanan dan beranak, jadi kelinci bertambah. Setelah beberapa waktu, rubah mendapat lebih banyak mangsa dan membesarkan lebih banyak anak. Jumlah rubah naik lebih lambat daripada jumlah kelinci.' },
        { q: 'Mengapa sebuah padang bisa memberi makan jauh lebih banyak kelinci daripada rubah?', a: 'Kelinci memakai sendiri sebagian besar energi dari rumput untuk bergerak dan menjaga suhu tubuh. Hanya sisa energi di tubuhnya yang bisa menjadi makanan rubah. Jadi, perlu banyak kelinci untuk memberi makan satu rubah.' },
        { q: 'Simulasi ini menunjukkan siklus. Apakah ini membuktikan bahwa kelinci dan rubah di padang yang sebenarnya naik turun dengan cara yang sama?', a: 'Tidak. Simulasi ini menunjukkan bahwa aturan seperti itu bisa menghasilkan siklus. Untuk mengetahui apakah itu terjadi di padang yang sebenarnya, hewan di sana harus dihitung selama bertahun-tahun.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Why does the number of foxes reach its highest point later than the number of rabbits?', options: [
          { text: 'Foxes need time to eat well and raise young.', why: 'Yes. The rise in food comes first, the young foxes come after it.', right: true },
          { text: 'Foxes walk more slowly than rabbits.', why: 'No. Speed does not matter here. In the simulation both move one square at most in each step.' },
          { text: 'Foxes sleep until there are enough rabbits.', why: 'No. Foxes hunt all the time. But it takes time to turn food into young.' },
        ] },
        { q: 'In a rice field barn owls eat rats. This season there is a lot of rice, and the rats have many young. What will most likely happen to the owls?', options: [
          { text: 'Nothing, because owls do not eat rice.', why: 'They do not eat rice, but they eat the rats that do. The extra food reaches them through the food chain.' },
          { text: 'Their number rises, but later than the number of rats.', why: 'Yes. First the owls find more prey, then they raise more young.', right: true },
          { text: 'Their number rises on the same day as the number of rats.', why: 'No. More food does not become more owls at once. The young must hatch and grow.' },
          { text: 'They become fewer, because there are too many rats.', why: 'No. More prey means more food for the owls.' },
        ] },
        { q: 'Use the simulation: press Standard rules, set the foxes at the start to 0, press Play and wait for the end. How many rabbits live there at the end?', options: [
          { text: 'About 60, as many as at the start', why: 'No. Without foxes the number changes a lot in the first steps. Look at the graph.' },
          { text: 'About 120', why: 'That is what you get when the grass grows back half as fast. Check that the grass is at 8 %.' },
          { text: 'About 250', why: 'Yes. More rabbits than that do not find enough grass.', right: true },
          { text: 'More than 1,000, and the number keeps rising', why: 'No. Look at the graph: the curve becomes flat, because the grass is not enough for more.' },
        ] },
        { q: 'In a pond small fish eat water fleas, and water fleas eat tiny green algae. All the fish are taken out. What will most likely happen to the algae?', options: [
          { text: 'They become more, because there are fewer animals in the pond.', why: 'Count again: which animal eats the algae, and does it become fewer or more?' },
          { text: 'They stay the same, because fish do not eat algae.', why: 'No. The fish do not eat algae, but they eat the animals that do.' },
          { text: 'They become fewer, because more water fleas eat them.', why: 'Yes. It is like the grass in the meadow: without the predator there are more plant eaters.', right: true },
        ] },
      ],
      id: [
        { q: 'Mengapa jumlah rubah mencapai puncaknya lebih lambat daripada jumlah kelinci?', options: [
          { text: 'Rubah perlu waktu untuk makan cukup dan membesarkan anak.', why: 'Ya. Makanannya bertambah dulu, anak rubah menyusul kemudian.', right: true },
          { text: 'Rubah berjalan lebih lambat daripada kelinci.', why: 'Bukan. Kecepatan tidak berpengaruh di sini. Di simulasi, keduanya bergerak paling jauh satu petak di setiap langkah.' },
          { text: 'Rubah tidur sampai kelincinya cukup banyak.', why: 'Bukan. Rubah selalu berburu. Tetapi perlu waktu sampai makanan menjadi anak-anak rubah.' },
        ] },
        { q: 'Di sawah, burung hantu memakan tikus. Musim ini padinya banyak, dan tikus beranak banyak. Apa yang paling mungkin terjadi pada burung hantu?', options: [
          { text: 'Tidak ada, karena burung hantu tidak makan padi.', why: 'Burung hantu memang tidak makan padi, tetapi memakan tikus yang makan padi. Makanan tambahan itu sampai kepadanya lewat rantai makanan.' },
          { text: 'Jumlahnya naik, tetapi lebih lambat daripada jumlah tikus.', why: 'Ya. Burung hantu mendapat lebih banyak mangsa dulu, baru kemudian membesarkan lebih banyak anak.', right: true },
          { text: 'Jumlahnya naik pada hari yang sama dengan jumlah tikus.', why: 'Bukan. Makanan tambahan tidak langsung menjadi burung hantu baru. Anaknya harus menetas dan tumbuh.' },
          { text: 'Jumlahnya berkurang, karena tikusnya terlalu banyak.', why: 'Bukan. Lebih banyak mangsa berarti lebih banyak makanan bagi burung hantu.' },
        ] },
        { q: 'Pakai simulasi: tekan Aturan standar, atur rubah pada awal menjadi 0, tekan Jalankan, dan tunggu sampai selesai. Berapa kelinci yang hidup di sana pada akhirnya?', options: [
          { text: 'Sekitar 60, sama seperti pada awal', why: 'Bukan. Tanpa rubah, jumlahnya banyak berubah pada langkah-langkah pertama. Lihat grafiknya.' },
          { text: 'Sekitar 120', why: 'Itu hasilnya kalau rumput tumbuh dua kali lebih lambat. Periksa apakah rumputnya 8 %.' },
          { text: 'Sekitar 250', why: 'Ya. Kalau lebih dari itu, rumputnya tidak cukup.', right: true },
          { text: 'Lebih dari 1.000, dan jumlahnya terus naik', why: 'Bukan. Lihat grafiknya: garisnya menjadi datar, karena rumputnya tidak cukup untuk lebih banyak kelinci.' },
        ] },
        { q: 'Di sebuah kolam, ikan kecil memakan kutu air, dan kutu air memakan ganggang hijau yang sangat kecil. Semua ikan diambil. Apa yang paling mungkin terjadi pada ganggang?', options: [
          { text: 'Ganggang bertambah, karena hewan di kolam berkurang.', why: 'Hitung lagi: hewan mana yang memakan ganggang, dan apakah hewan itu berkurang atau bertambah?' },
          { text: 'Ganggang tetap sama, karena ikan tidak memakan ganggang.', why: 'Bukan. Ikan itu tidak memakan ganggang, tetapi memakan hewan yang memakannya.' },
          { text: 'Ganggang berkurang, karena lebih banyak kutu air memakannya.', why: 'Ya. Seperti rumput di padang: tanpa pemangsa, pemakan tumbuhan bertambah.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students explain the delay between prey and predators and use averages from a model to test who gains when more grass grows.',
        time: 'One lesson of 40 minutes: 5 before, 25 with the simulation, 10 after. One run takes about 50 seconds at the normal speed and about 13 seconds at the highest speed. The third task under Try this can be homework.',
        before: [
          'Ask: what would happen to the rabbits in a meadow if all the foxes were gone? Collect ideas without judging them.',
          'Let students write their prediction for the lab before they start the first run.',
        ],
        during: [
          'Let everyone watch one run at normal speed first. Ask: where do you see grass that has been eaten? Where are the foxes?',
          'The same settings always give the same run, so pairs can compare numbers. “New meadow” starts with other places for the animals.',
          'Press Start again after every change. The sim does not record a run in which a rule was changed on the way.',
        ],
        after: [
          'Compare the two pairs of runs: how much did the rabbits gain without foxes, and how much with foxes?',
          'Ask: what is missing in this meadow? Collect at least three things, for example weather, disease, other food, burrows, people.',
        ],
        answers: [
          'Lab (average rabbits / foxes, first meadow): without foxes 125.9 / 0 at 4 % and 255.6 / 0 at 8 %. With 6 foxes at the start 67.4 / 7.8 at 4 % and 85.0 / 16.9 at 8 %.',
          'Conclusion: without foxes, twice as much grass means about twice as many rabbits. With foxes, the foxes double and the rabbits rise only by about a quarter: most of the extra rabbits are eaten. In other meadows the numbers differ a little (at 8 % about 77 to 85 rabbits and 16 to 18 foxes in the first five).',
          'Try 1: rabbits highest at step 29 (162), foxes at step 58 (32), so 29 steps later. In meadows 2 and 3 it is 30 and 37 steps.',
          'Try 2: 247 rabbits at the end (average 255.6). None are eaten, 1,996 starve. With foxes 2,575 are eaten and 174 starve, and more grass is left.',
          'Try 3 (average rabbits / foxes): 4 steps 85.0 / 16.9; 6 steps 43.8 / 20.1; 10 steps 10.7 / 10.6. At 10 steps the foxes become so many that they eat the last rabbit at step 281. The last fox starves at step 310. Chance matters here: in some meadows a few animals survive.',
        ],
        listen: '“The foxes are too greedy.” The foxes follow the same simple rule all the time; only the number of rabbits changes. “The foxes make the rabbits die out.” Look at the graph: in the standard meadow the rabbits come back every time.',
        oneDevice: 'Show the simulation on the board. Before each run the class votes: more rabbits, fewer, or the same as before? One student records, everyone fills in the printed worksheet.',
      },
      id: {
        goal: 'Siswa menjelaskan jeda waktu antara mangsa dan pemangsa, lalu memakai rata-rata dari model untuk menguji siapa yang diuntungkan ketika rumput tumbuh lebih banyak.',
        time: 'Satu jam pelajaran, 40 menit: 5 menit pembuka, 25 menit dengan simulasi, 10 menit penutup. Satu percobaan berlangsung sekitar 50 detik pada kecepatan biasa dan sekitar 13 detik pada kecepatan tertinggi. Tugas ketiga di bagian Coba ini bisa menjadi pekerjaan rumah.',
        before: [
          'Tanyakan: apa yang terjadi pada kelinci di padang kalau semua rubah hilang? Kumpulkan pendapat tanpa menilainya.',
          'Minta siswa menulis prediksi untuk lab sebelum memulai percobaan pertama.',
        ],
        during: [
          'Biarkan semua siswa mengamati satu percobaan pada kecepatan biasa dulu. Tanyakan: di mana rumput yang sudah dimakan? Di mana rubahnya?',
          'Pengaturan yang sama selalu memberi hasil yang sama, jadi siswa bisa membandingkan angkanya. “Padang lain” memulai dengan letak hewan yang berbeda.',
          'Tekan Mulai lagi setelah setiap perubahan. Simulasi tidak mencatat percobaan yang aturannya diubah di tengah jalan.',
        ],
        after: [
          'Bandingkan kedua pasang percobaan: seberapa banyak kelinci bertambah tanpa rubah, dan seberapa banyak dengan rubah?',
          'Tanyakan: apa yang tidak ada di padang ini? Kumpulkan sedikitnya tiga hal, misalnya cuaca, penyakit, makanan lain, liang, manusia.',
        ],
        answers: [
          'Lab (rata-rata kelinci / rubah, padang pertama): tanpa rubah 125,9 / 0 pada 4 % dan 255,6 / 0 pada 8 %. Dengan 6 rubah pada awal 67,4 / 7,8 pada 4 % dan 85,0 / 16,9 pada 8 %.',
          'Kesimpulan: tanpa rubah, rumput dua kali lebih banyak berarti kelinci sekitar dua kali lebih banyak. Dengan rubah, jumlah rubah menjadi dua kali lipat, sedangkan kelinci hanya naik sekitar seperempat: sebagian besar kelinci tambahan dimakan. Di padang lain angkanya sedikit berbeda (pada 8 % sekitar 77 sampai 85 kelinci dan 16 sampai 18 rubah di lima padang pertama).',
          'Coba 1: kelinci paling banyak pada langkah 29 (162), rubah pada langkah 58 (32), jadi 29 langkah kemudian. Di padang 2 dan 3 selisihnya 30 dan 37 langkah.',
          'Coba 2: 247 kelinci pada akhirnya (rata-rata 255,6). Tidak ada yang dimakan, 1.996 mati kelaparan. Dengan rubah, 2.575 dimakan dan 174 kelaparan, dan rumput yang tersisa lebih banyak.',
          'Coba 3 (rata-rata kelinci / rubah): 4 langkah 85,0 / 16,9; 6 langkah 43,8 / 20,1; 10 langkah 10,7 / 10,6. Pada 10 langkah, rubah menjadi begitu banyak sehingga kelinci terakhir dimakan pada langkah 281. Rubah terakhir mati kelaparan pada langkah 310. Kebetulan berperan di sini: di beberapa padang ada hewan yang bertahan.',
        ],
        listen: '“Rubahnya terlalu rakus.” Rubah selalu mengikuti aturan sederhana yang sama; hanya jumlah kelinci yang berubah. “Rubah membuat kelinci punah.” Lihat grafiknya: di padang standar, kelinci selalu bertambah lagi.',
        oneDevice: 'Tampilkan simulasi di papan. Sebelum setiap percobaan, kelas menebak: kelinci lebih banyak, lebih sedikit, atau sama? Satu siswa mencatat, semua mengisi lembar kerja yang dicetak.',
      },
    },
  },
};
