export default {
  objectives: {
    en: [
      'Name the main parts of a flowering plant’s reproductive organ (sepal, petal, stamen, pistil) and their roles.',
      'Sequence pollination, pollen-tube growth, fertilization, and fruit/seed formation.',
      'Compare how wind, water, animals, and explosive pods help seeds reach new places away from the parent plant.',
    ],
    id: [
      'Menyebutkan bagian utama bunga (kelopak, mahkota, benang sari, putik) beserta fungsinya.',
      'Mengurutkan tahap penyerbukan, pertumbuhan buluh serbuk sari, pembuahan, serta pembentukan buah dan biji.',
      'Membandingkan cara angin, air, hewan, dan letupan buah membantu biji menyebar jauh dari tumbuhan induk.',
    ],
  },
  tryThis: {
    en: [
      'Inspect all five parts of the flower, then click Animate. Which part swells into the fruit after fertilization?',
      'Switch to Seed dispersal distance and compare Wind — Winged meranti at 3 m/s vs 9 m/s wind. How does the distance change?',
      'Test Explosive pod at 0 m/s wind. Why can balsam (pacar air) spread seeds even on a completely calm day?',
    ],
    id: [
      'Amati kelima bagian bunga, lalu tekan Jalankan. Bagian mana yang membesar menjadi buah setelah pembuahan?',
      'Pindah ke Jarak penyebaran biji lalu bandingkan biji bersayap meranti pada angin 3 m/s dan 9 m/s. Bagaimana perubahan jaraknya?',
      'Uji Letupan buah pada angin 0 m/s. Mengapa pacar air tetap bisa menyebarkan bijinya meski hari tanpa angin?',
    ],
  },
  learn: {
    background: {
      en: [
        'Flowers are the reproductive organs of flowering plants (angiosperms). Green sepals protect the developing bud, colourful petals and sweet nectar attract pollinators such as bees and birds, male stamens produce pollen grains on the anther, and the female pistil catches pollen on its sticky stigma above the ovary.',
        'Pollination happens when pollen moves from an anther to a stigma — carried by insects, birds, bats, wind, or gravity. After landing, the pollen grain grows a tiny pollen tube down the style into an ovule inside the ovary, where fertilization occurs. Once fertilized, the petals wilt and fall, the ovules harden into seeds, and the ovary swells into a protective fruit.',
        'If all seeds simply dropped straight beneath the parent tree, seedlings would crowd each other and compete for sunlight and water. Plants therefore evolved diverse seed-dispersal strategies: winged seeds (like Indonesia’s rainforest meranti) glide on the wind, buoyant coconuts ride ocean currents, sweet berries hitch rides inside birds, and ripe balsam pods snap open explosively.',
      ],
      id: [
        'Bunga adalah alat perkembangbiakan generatif pada tumbuhan berbunga (angiospermae). Kelopak hijau melindungi kuncup, mahkota berwarna cerah dan nektar menarik penyerbuk seperti lebah dan burung, benang sari (jantan) menghasilkan serbuk sari pada kepala sari, dan putik (betina) menangkap serbuk sari di kepala putik di atas bakal buah.',
        'Penyerbukan terjadi saat serbuk sari berpindah dari kepala sari ke kepala putik — dibantu serangga, burung, kelelawar, angin, atau gravitasi. Setelah menempel, serbuk sari menumbuhkan buluh serbuk sari menuruni tangkai putik menuju bakal biji di dalam bakal buah hingga terjadi pembuahan. Setelah pembuahan, mahkota gugur, bakal biji menjadi biji, dan bakal buah membesar menjadi buah.',
        'Jika semua biji jatuh tepat di bawah pohon induk, bibit akan berdesakan memperebutkan cahaya dan air. Karena itu tumbuhan mengembangkan beragam cara penyebaran biji: biji bersayap (seperti meranti hutan hujan Indonesia) melayang tertiup angin, kelapa berongga mengapung mengikuti arus air, buah beri dimakan burung, dan polong pacar air meletup melontarkan bijinya.',
      ],
    },
    figure: {
      caption: {
        en: 'Pollen moves from anther to stigma (pollination), grows down the style to fertilize the ovule, and triggers fruit development.',
        id: 'Serbuk sari berpindah dari kepala sari ke kepala putik (penyerbukan), tumbuh menuruni tangkai putik membuahi bakal biji, lalu membentuk buah.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `<svg viewBox="0 0 400 175" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="12" fill="#e4efff" role="img" aria-label="${L('Flower parts and pollination path', 'Bagian bunga dan jalur penyerbukan')}"><rect width="400" height="175" rx="12" fill="#0f2338"/><ellipse cx="148" cy="84" rx="22" ry="42" transform="rotate(-28 148 84)" fill="#f43f5e"/><ellipse cx="252" cy="84" rx="22" ry="42" transform="rotate(28 252 84)" fill="#f43f5e"/><line x1="200" y1="54" x2="200" y2="124" stroke="#86efac" stroke-width="8"/><circle cx="200" cy="126" r="20" fill="#4ade80"/><circle cx="200" cy="126" r="6" fill="#fef3c7"/><ellipse cx="200" cy="52" rx="13" ry="6" fill="#4ade80"/><path d="M188 122 Q165 92 156 66" fill="none" stroke="#a3e635" stroke-width="3"/><ellipse cx="156" cy="64" rx="9" ry="5" fill="#facc15"/><path d="M164 56 Q180 34 196 46" fill="none" stroke="#fde047" stroke-width="2" stroke-dasharray="4 3"/><text x="64" y="62" fill="#fde047" font-weight="700">${L('Anther (pollen)', 'Kepala sari')}</text><text x="276" y="54" fill="#86efac" font-weight="700">${L('Stigma', 'Kepala putik')}</text><text x="276" y="132" fill="#4ade80" font-weight="700">${L('Ovary → Fruit', 'Bakal buah → Buah')}</text><text x="64" y="132" fill="#fb7185" font-weight="700">${L('Petal', 'Mahkota')}</text></svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Pollination (pollen landing on the stigma) happens before fertilization (gamete fusion inside the ovule).',
        'After fertilization, the ovule becomes the seed and the ovary develops into the fruit.',
        'Winged wind-dispersed seeds fall slowly, so their travel distance rises proportionally with wind speed and tree height.',
        'Seed dispersal reduces overcrowding and competition between parent plants and young seedlings.',
      ],
      id: [
        'Penyerbukan (serbuk sari menempel di kepala putik) terjadi sebelum pembuahan (peleburan sel kelamin di bakal biji).',
        'Setelah pembuahan, bakal biji berkembang menjadi biji dan bakal buah berkembang menjadi buah.',
        'Biji bersayap yang disebarkan angin jatuh perlahan sehingga jarak tempuhnya meningkat sebanding dengan kecepatan angin dan tinggi pohon.',
        'Penyebaran biji mengurangi kepadatan dan persaingan antara tumbuhan induk dan bibit muda.',
      ],
    },
    vocabulary: {
      en: [
        ['Pollination', 'Transfer of pollen grains from the male anther to the female stigma.'],
        ['Fertilization', 'Fusion of the male nucleus from pollen with the egg cell inside an ovule.'],
        ['Stamen', 'Male flower organ made of a stalk (filament) topped by a pollen-producing anther.'],
        ['Pistil (carpel)', 'Female flower organ made of the stigma, style, and ovary containing ovules.'],
      ],
      id: [
        ['Penyerbukan (polinasi)', 'Perpindahan serbuk sari dari kepala sari (jantan) ke kepala putik (betina).'],
        ['Pembuahan (fertilisasi)', 'Peleburan inti sel kelamin jantan dari serbuk sari dengan sel telur di dalam bakal biji.'],
        ['Benang sari', 'Alat kelamin jantan bunga yang terdiri atas tangkai sari dan kepala sari penghasil serbuk sari.'],
        ['Putik', 'Alat kelamin betina bunga yang terdiri atas kepala putik, tangkai putik, dan bakal buah berisi bakal biji.'],
      ],
    },
    misconceptions: {
      en: [
        ['Pollination and fertilization are the same event.', 'Pollination is only the delivery of pollen to the stigma. Fertilization occurs later inside the ovule after a pollen tube grows down the style.'],
        ['Pollination and seed dispersal are the same thing.', 'Pollination moves pollen to make seeds; seed dispersal happens afterward to carry mature seeds away to germinate.'],
      ],
      id: [
        ['Penyerbukan dan pembuahan adalah peristiwa yang sama.', 'Penyerbukan hanyalah sampainya serbuk sari di kepala putik. Pembuahan terjadi belakangan di dalam bakal biji setelah buluh serbuk sari tumbuh.'],
        ['Penyerbukan dan penyebaran biji itu sama.', 'Penyerbukan memindahkan serbuk sari untuk membentuk biji; penyebaran biji terjadi setelahnya untuk membawa biji matang jauh agar berkecambah.'],
      ],
    },
    realWorld: {
      en: [
        'Dipterocarp rainforest giants in Kalimantan and Sumatra (meranti) drop helicopter-like winged fruits that spin down slowly in canopy winds.',
        'Honeybees and stingless bees (kelulut) pollinate mango, rambutan, coffee, and vegetable crops across Indonesian farms.',
        'Coconuts can float across hundreds of kilometres of tropical ocean and still sprout when washed onto a sandy beach.',
      ],
      id: [
        'Pohon meranti raksasa di hutan hujan Kalimantan dan Sumatra menjatuhkan buah bersayap seperti baling-baling yang berputar pelan terbawa angin tajuk.',
        'Lebah madu dan lebah tanpa sengat (kelulut) menyerbuki mangga, rambutan, kopi, dan sayuran di kebun-kebun Indonesia.',
        'Buah kelapa dapat mengapung ratusan kilometer melintasi laut tropis dan tetap berkecambah saat terdampar di pantai berpasir.',
      ],
    },
    questions: {
      en: [
        { q: 'Which flower part turns into the seed, and which part turns into the fruit?', a: 'The fertilized ovule develops into the seed, while the surrounding ovary swells into the fruit.' },
        { q: 'Why do wind-pollinated flowers like grass and corn usually have dull, tiny petals instead of bright fragrant ones?', a: 'They do not need to attract insects; instead they invest energy in producing vast clouds of lightweight pollen.' },
      ],
      id: [
        { q: 'Bagian bunga mana yang berubah menjadi biji, dan bagian mana yang berubah menjadi buah?', a: 'Bakal biji yang dibuahi berkembang menjadi biji, sedangkan bakal buah di sekitarnya membesar menjadi buah.' },
        { q: 'Mengapa bunga yang penyerbukannya dibantu angin seperti rumput dan jagung umumnya bermahkota kecil dan tidak mencolok?', a: 'Mereka tidak perlu menarik serangga, melainkan menghasilkan banyak serbuk sari ringan agar mudah diterbangkan angin.' },
      ],
    },
    quiz: {
      en: [
        {
          q: 'Run the Seed dispersal sim with Wind — Winged meranti at height 3.0 m. How far does it travel at 6.0 m/s wind compared with 3.0 m/s?',
          options: [
            { text: '24.0 m vs 12.0 m — exactly twice as far', right: true, why: 'At terminal falling speed 0.75 m/s from 3.0 m, the seed stays airborne for 4.0 s, so distance = wind × 4.0 s doubles from 12 m to 24 m.' },
            { text: '48.0 m vs 12.0 m — four times as far', why: 'Airborne time depends only on height and settling speed, so doubling horizontal wind doubles distance.' },
            { text: '12.0 m in both cases', why: 'Faster horizontal wind pushes the slowly descending winged seed proportionally farther.' },
          ],
        },
        {
          q: 'Which part of a flower produces pollen grains?',
          options: [
            { text: 'The anther (top of the stamen)', right: true, why: 'The stamen is the male organ, and its anther makes pollen grains.' },
            { text: 'The stigma (top of the pistil)', why: 'The stigma is the sticky female landing surface that receives pollen, not the organ that makes it.' },
            { text: 'The sepal', why: 'Sepals protect the outer flower bud before it opens.' },
          ],
        },
        {
          q: 'Why is it helpful for a young seedling to sprout far from its parent tree?',
          options: [
            { text: 'It avoids competing with the parent tree for light, water, and soil minerals', right: true, why: 'Shade and dense roots under a parent tree make survival harder; dispersal lets seedlings colonize open ground.' },
            { text: 'Parent trees cannot photosynthesize near seedlings', why: 'It is the small seedling that gets shaded out by the tall parent tree.' },
            { text: 'Seeds cannot germinate unless wind blows on them', why: 'Seeds need water, oxygen, and suitable warmth to germinate, not wind.' },
          ],
        },
      ],
      id: [
        {
          q: 'Jalankan simulasi Penyebaran biji dengan Angin — Biji bersayap meranti pada tinggi 3,0 m. Berapa jaraknya pada angin 6,0 m/s dibandingkan 3,0 m/s?',
          options: [
            { text: '24,0 m dibanding 12,0 m — tepat dua kali lebih jauh', right: true, why: 'Dengan laju jatuh 0,75 m/s dari tinggi 3,0 m, biji melayang 4,0 detik, jadi jarak = angin × 4,0 s naik dua kali lipat dari 12 m ke 24 m.' },
            { text: '48,0 m dibanding 12,0 m — empat kali lebih jauh', why: 'Waktu melayang hanya bergantung pada tinggi dan laju jatuh, jadi angin 2× membuat jarak 2×.' },
            { text: '12,0 m pada kedua kasus', why: 'Angin horizontal lebih kencang mendorong biji bersayap lebih jauh sebanding dengan kecepatannya.' },
          ],
        },
        {
          q: 'Bagian bunga manakah yang menghasilkan serbuk sari?',
          options: [
            { text: 'Kepala sari (ujung benang sari)', right: true, why: 'Benang sari adalah alat kelamin jantan, dan kepala sarinya menghasilkan serbuk sari.' },
            { text: 'Kepala putik (ujung putik)', why: 'Kepala putik adalah permukaan lengket penerima serbuk sari, bukan penghasilnya.' },
            { text: 'Kelopak bunga', why: 'Kelopak melindungi kuncup bunga sebelum mekar.' },
          ],
        },
        {
          q: 'Mengapa bibit muda diuntungkan jika tumbuh jauh dari pohon induknya?',
          options: [
            { text: 'Menghindari persaingan cahaya, air, dan mineral tanah dengan pohon induk', right: true, why: 'Naungan dan akar padat pohon induk menyulitkan bibit bertahan; penyebaran membuka ruang tumbuh baru.' },
            { text: 'Pohon induk tidak bisa berfotosintesis di dekat bibit', why: 'Justru bibit kecil yang tertutup naungan pohon induk yang besar.' },
            { text: 'Biji tidak bisa berkecambah tanpa ditiup angin', why: 'Biji memerlukan air, oksigen, dan suhu sesuai untuk berkecambah, bukan angin.' },
          ],
        },
      ],
    },
    teacher: {
      en: {
        goal: 'Students identify flower reproductive structures, trace pollination through fruit formation, and test quantitative seed-dispersal patterns.',
        time: '40 minutes: 5 min flower check, 25 min animation + dispersal lab, 10 min ecological connections.',
        before: ['If real hibiscus (kembang sepatu) flowers are available, let pairs point out real stamens and pistils first.', 'Have students write their wind-speed prediction before recording the table.'],
        during: ['Encourage students to scrub the pollination slider slowly through stages 1–4 so they distinguish pollination from fertilization.', 'In dispersal mode, have students plot Wind vs Distance and notice the straight-line relation for winged seeds.'],
        after: ['Ask students to name local Indonesian fruits/seeds for each of the four dispersal mechanisms (meranti, kelapa, jambu/beri, pacar air).'],
        answers: ['At 3 m, compare 0 and 6 m/s. Winged seeds travel 0 and 24 m. Pods launch seeds about 3.6 and 4.5 m. Only the first model makes the distance directly proportional to wind speed.', 'Prediction: Twice as far (12.0 m at 3 m/s → 24.0 m at 6 m/s at height 3.0 m).', 'Task 1: The ovary swells into the fruit while ovules become seeds.', 'Task 2: Distance triples from 12.0 m (3 m/s) to 36.0 m (9 m/s).', 'Task 3: Stored elastic energy in the drying pod launches seeds ~3.6 m even at 0 m/s wind.'],
        listen: '“Pollination is when the seed grows.” Re-play stages 1–4 and separate pollen arrival (stage 1) from fertilization (stage 3) and seed/fruit formation (stage 4).',
        oneDevice: 'Project the flower cross-section and call on students to name each highlighted part before reading its function.',
      },
      id: {
        goal: 'Siswa mengenali struktur reproduksi bunga, melacak penyerbukan hingga pembentukan buah, dan menguji pola kuantitatif penyebaran biji.',
        time: '40 menit: 5 menit pengamatan bunga, 25 menit animasi + lab penyebaran, 10 menit diskusi ekologi.',
        before: ['Bila tersedia bunga kembang sepatu asli, minta pasangan menunjuk benang sari dan putik nyata lebih dulu.', 'Minta siswa menulis prediksi jarak terbang biji sebelum mengisi tabel.'],
        during: ['Arahkan siswa menggeser tahap penyerbukan perlahan dari 1 sampai 4 agar membedakan penyerbukan dan pembuahan.', 'Pada mode penyebaran, minta siswa membaca grafik Angin vs Jarak untuk biji bersayap.'],
        after: ['Ajak siswa menyebutkan contoh lokal Indonesia bagi tiap cara penyebaran (meranti, kelapa, jambu/beri, pacar air).'],
        answers: ['Pada tinggi 3 m, bandingkan 0 dan 6 m/s. Biji bersayap menempuh 0 dan 24 m. Biji dari letupan buah menempuh sekitar 3,6 dan 4,5 m. Hanya pada model pertama jarak berbanding lurus dengan kecepatan angin.', 'Prediksi: Dua kali lebih jauh (12,0 m pada 3 m/s → 24,0 m pada 6 m/s di tinggi 3,0 m).', 'Tugas 1: Bakal buah membesar menjadi buah sementara bakal biji menjadi biji.', 'Tugas 2: Jarak naik tiga kali lipat dari 12,0 m (3 m/s) ke 36,0 m (9 m/s).', 'Tugas 3: Energi elastis di polong kering melontarkan biji sekitar 3,6 m meski angin 0 m/s.'],
        listen: '“Penyerbukan adalah saat biji tumbuh.” Putar ulang tahap 1–4 dan bedakan sampainya serbuk sari (tahap 1), pembuahan (tahap 3), dan pembentukan biji/buah (tahap 4).',
        oneDevice: 'Proyeksikan penampang bunga dan minta siswa menyebutkan nama bagian yang disorot sebelum membaca fungsinya.',
      },
    },
  },
};
