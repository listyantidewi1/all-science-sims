export default {
  objectives: {
    en: [
      'Explain how slope steepness, rainfall intensity, and vegetation cover control surface runoff and topsoil erosion.',
      'Compare land-management methods — bare soil, down-slope furrows, contour planting, terracing (terasering), and dense forest.',
      'Connect water infiltration and root networks to sustainable hillside agriculture and flood prevention.',
    ],
    id: [
      'Menjelaskan bagaimana kemiringan lereng, curah hujan, dan tutupan vegetasi mengendalikan limpasan permukaan serta erosi tanah.',
      'Membandingkan metode pengelolaan lahan — tanah gundul, bajak searah lereng, tanam kontur, terasering, dan hutan lebat.',
      'Menghubungkan peresapan air dan jaringan akar tumbuhan dengan pertanian lereng yang lestari serta pencegahan banjir.',
    ],
  },
  tryThis: {
    en: [
      'Keep slope at 24° and rainfall at 70 mm/h. Watch the muddy brown runoff jar on Bare soil, then click Switch to Terracing and compare water clarity.',
      'Compare Down-slope furrows with Contour planting at the same slope. Why do furrows running straight downhill make erosion even worse than untouched soil?',
      'Increase the slope from 8° to 36° on Bare soil. Does soil loss grow slowly or jump dramatically?',
    ],
    id: [
      'Pertahankan lereng 24° dan hujan 70 mm/jam. Amati botol air berlumpur pada Tanah gundul, lalu tekan Coba Terasering dan bandingkan kejernihan airnya.',
      'Bandingkan Bajak searah lereng dengan Tanam mengikuti kontur pada kemiringan sama. Mengapa alur bajak lurus ke bawah justru memperparah erosi?',
      'Naikkan kemiringan dari 8° ke 36° pada Tanah gundul. Apakah erosi naik pelan atau melonjak drastis?',
    ],
  },
  learn: {
    background: {
      en: [
        'Fertile topsoil takes hundreds of years to form from weathered rock and decayed plants, yet heavy tropical rain on a cleared hillside can wash millimeters of it away in a single monsoon season. Fast-moving raindrops strike bare soil like tiny hammers, dislodging soil crumbs that overland runoff carries downhill into rivers.',
        'Four main factors govern soil erosion (summarized in the Universal Soil Loss Equation, RUSLE): rainfall erosivity (heavier storms pack far more kinetic energy), slope steepness and length (steeper hills speed up flowing water), vegetation cover (leaves break raindrop impact while roots knit soil particles together), and conservation practices.',
        'Across Indonesia — from Bali’s UNESCO-recognized Subak rice terraces to Javanese and Sumatran highlands — farmers build stepped terraces (terasering) with raised soil bunds. Each flat step interrupts the downhill rush of water, creating shallow pools where rainwater slows down, drops any suspended silt, and soaks gently into the ground instead of carving gullies.',
      ],
      id: [
        'Lapisan tanah subur (topsoil) membutuhkan ratusan tahun untuk terbentuk dari pelapukan batuan dan bahan organik, tetapi hujan tropis deras di lereng gundul dapat mengikisnya beberapa milimeter dalam satu musim hujan. Tetes hujan berkecepatan tinggi memukul tanah terbuka seperti palu kecil, memecah gumpalan tanah sehingga terseret aliran permukaan ke sungai.',
        'Empat faktor utama menentukan erosi tanah (dirangkum dalam persamaan RUSLE): erosivitas hujan (hujan lebat membawa energi kinetik jauh lebih besar), kemiringan dan panjang lereng (lereng curam mempercepat aliran air), tutupan vegetasi (daun meredam pukulan hujan sementara akar mengikat butir tanah), dan teknik konservasi lahan.',
        'Di berbagai wilayah Indonesia — mulai dari sawah berteras Subak di Bali yang diakui UNESCO hingga perbukitan Jawa dan Sumatra — petani membuat terasering bertangga lengkap dengan pematang. Setiap tangga datar memutus laju air menuruni lereng sehingga air hujan melambat, mengendapkan lumpur, dan meresap perlahan ke dalam tanah alih-alih menggerus parit erosi.',
      ],
    },
    figure: {
      caption: {
        en: 'Left: bare steep slopes accelerate muddy runoff and wash away topsoil. Right: stepped terraces (terasering) and vegetation slow water and boost infiltration.',
        id: 'Kiri: lereng curam gundul mempercepat limpasan berlumpur dan mengikis tanah subur. Kanan: terasering bertangga dan vegetasi memperlambat air serta meningkatkan peresapan.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `<svg viewBox="0 0 400 185" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="12" fill="#e4efff" role="img" aria-label="${L('Bare hillside with heavy muddy runoff versus terraced hillside with clean infiltration', 'Lereng gundul dengan limpasan berlumpur dibanding lereng terasering dengan resapan jernih')}"><rect width="400" height="185" rx="12" fill="#0f2238"/><polygon points="20,55 180,145 180,165 20,165" fill="#7c4a2d"/><line x1="25" y1="50" x2="178" y2="136" stroke="#b45309" stroke-width="5" stroke-dasharray="7 5"/><text x="100" y="26" text-anchor="middle" fill="#ff93a5" font-weight="700">${L('Bare Slope', 'Lereng Gundul')}</text><text x="100" y="178" text-anchor="middle" fill="#ff93a5" font-size="11">${L('Fast muddy runoff', 'Limpasan cepat &amp; keruh')}</text><line x1="200" y1="15" x2="200" y2="175" stroke="#334155" stroke-width="1.5"/><polygon points="220,55 268,55 268,85 316,85 316,115 368,115 368,145 385,145 385,165 220,165" fill="#5c4033"/><rect x="223" y="51" width="42" height="4" fill="#38bdf8"/><rect x="271" y="81" width="42" height="4" fill="#38bdf8"/><rect x="319" y="111" width="46" height="4" fill="#38bdf8"/><line x1="244" y1="62" x2="244" y2="82" stroke="#38bdf8" stroke-width="2"/><line x1="292" y1="92" x2="292" y2="112" stroke="#38bdf8" stroke-width="2"/><line x1="342" y1="122" x2="342" y2="142" stroke="#38bdf8" stroke-width="2"/><text x="300" y="26" text-anchor="middle" fill="#65e7b1" font-weight="700">${L('Terracing (Terasering)', 'Terasering')}</text><text x="300" y="178" text-anchor="middle" fill="#65e7b1" font-size="11">${L('Slow water &amp; high infiltration', 'Air lambat &amp; resapan tinggi')}</text></svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Faster-flowing water on steeper slopes carries dramatically more sediment.',
        'Plant leaves cushion raindrop impact while root networks hold soil crumbs together and open pores for infiltration.',
        'Ploughing furrows straight down a hill creates channels that accelerate erosion; contour furrows and terraces break slope length.',
        'Higher infiltration keeps groundwater recharged and reduces flash floods and muddy river siltation downstream.',
      ],
      id: [
        'Air yang mengalir lebih cepat di lereng curam mampu mengangkut sedimen jauh lebih banyak.',
        'Daun tumbuhan meredam tumbukan tetes hujan sementara jaringan akar mengikat butir tanah dan membuka pori resapan.',
        'Membajak searah lereng menciptakan saluran yang mempercepat erosi; tanam kontur dan terasering memutus panjang lereng.',
        'Resapan air yang tinggi mengisi kembali air tanah serta mengurangi banjir bandang dan pendangkalan sungai di hilir.',
      ],
    },
    vocabulary: {
      en: [
        ['Topsoil', 'The dark, nutrient-rich upper layer of soil where most plant roots and microorganisms live.'],
        ['Surface runoff', 'Rainwater that flows overland downhill instead of soaking into the soil.'],
        ['Infiltration', 'The downward soaking of rainwater into soil pores and underground aquifers.'],
        ['Terracing (terasering)', 'Cutting a hillside into flat stepped benches with raised edges to slow runoff and conserve soil.'],
      ],
      id: [
        ['Tanah lapisan atas (topsoil)', 'Lapisan tanah teratas yang gelap dan kaya unsur hara tempat sebagian besar akar dan mikroorganisme hidup.'],
        ['Limpasan permukaan (runoff)', 'Air hujan yang mengalir di atas permukaan lereng karena tidak meresap ke dalam tanah.'],
        ['Infiltrasi (resapan)', 'Proses meresapnya air hujan ke pori-pori tanah hingga lapisan air tanah.'],
        ['Terasering', 'Pembuatan tangga-tangga datar berpematang di lereng bukit untuk memperlambat aliran air dan menahan erosi.'],
      ],
    },
    misconceptions: {
      en: [
        ['Only the roots stop erosion; leaves above ground do not matter.', 'Canopy leaves absorb the impact energy of falling raindrops before they smash soil aggregates loose (splash erosion).'],
        ['Terracing stops water from reaching crops.', 'Terraces actually keep MORE water on the hillside by slowing runoff and increasing infiltration into the root zone.'],
      ],
      id: [
        ['Hanya akar yang mencegah erosi; daun di atas tanah tidak berpengaruh.', 'Tajuk daun menyerap energi tumbukan tetes hujan sebelum menghancurkan gumpalan tanah (erosi percikan).'],
        ['Terasering menghalangi air bagi tanaman.', 'Terasering justru menahan LEBIH BANYAK air di lereng karena memperlambat limpasan dan meningkatkan resapan ke zona akar.'],
      ],
    },
    realWorld: {
      en: [
        'Bali’s Subak rice terraces (Jatiluwih, Tegallalang) have sustainably farmed steep volcanic slopes for over a thousand years.',
        'Deforestation in upper watersheds across Java, Sumatra, and Kalimantan leads to muddy rivers, reservoir siltation, and downstream flash floods.',
        'Roadside engineers plant vetiver grass (akar wangi) on steep highway embankments because its deep vertical roots bind soil tightly.',
      ],
      id: [
        'Sawah terasering Subak di Bali (Jatiluwih, Tegallalang) berhasil menjaga kesuburan lereng vulkanik curam selama lebih dari seribu tahun.',
        'Penggundulan hutan di daerah hulu sungai Jawa, Sumatra, dan Kalimantan memicu sungai keruh, pendangkalan waduk, dan banjir bandang di hilir.',
        'Insinyur jalan menanam rumput vetiver (akar wangi) di tebing jalan raya karena akarnya yang dalam dan tegak mengikat tanah dengan kuat.',
      ],
    },
    questions: {
      en: [
        { q: 'Why does the runoff jar look dark brown for Bare soil but nearly clear for Dense forest?', a: 'Bare soil has nothing to block raindrops or slow runoff, so muddy topsoil washes straight into the jar; forest canopy and roots keep soil anchored so mostly clear water drains.' },
        { q: 'If two fields have the same slope and rainfall, why does contour planting lose less soil than down-slope ploughing?', a: 'Contour ridges run across the slope like mini-dams that slow water, whereas down-slope furrows act like chutes that speed water up.' },
      ],
      id: [
        { q: 'Mengapa botol limpasan tampak cokelat keruh pada Tanah gundul tetapi hampir jernih pada Hutan lebat?', a: 'Tanah gundul tidak memiliki penghalang hujan maupun penahan aliran sehingga lumpur terbawa masuk botol; tajuk dan akar hutan mengikat tanah sehingga air keluar jauh lebih jernih.' },
        { q: 'Pada lereng dan hujan yang sama, mengapa tanam kontur kehilangan tanah lebih sedikit daripada bajak searah lereng?', a: 'Guludan kontur melintang lereng seperti bendungan mini yang memperlambat air, sedangkan alur searah lereng menjadi seluncuran yang mempercepat aliran.' },
      ],
    },
    quiz: {
      en: [
        {
          q: 'Which hillside farming practice causes the HIGHEST soil erosion on a steep slope?',
          options: [
            { text: 'Down-slope furrows (ploughing straight up and down the hill)', right: true, why: 'Down-slope furrows channel rainwater into fast-moving rills that carve deep gullies.' },
            { text: 'Terracing (terasering)', why: 'Terraces flatten the slope into steps that trap water and cut erosion dramatically.' },
            { text: 'Dense forest', why: 'Forest canopy and deep root mats provide the strongest natural protection.' },
          ],
        },
        {
          q: 'How does terracing affect water infiltration into the hillside?',
          options: [
            { text: 'It decreases infiltration so all water rushes off the hill', why: 'Slowing water down on flat steps gives rainwater much more time to soak in.' },
            { text: 'It increases infiltration and reduces muddy surface runoff', right: true, why: 'Flat benches and bunds pool rainwater gently so more soaks into soil pores instead of racing downhill.' },
            { text: 'It has zero effect on water flow', why: 'Changing a continuous steep slope into level steps strongly reduces flow velocity.' },
          ],
        },
        {
          q: 'If rainfall intensity doubles on bare soil, what happens to the erosion rate?',
          options: [
            { text: 'It drops to zero', why: 'Heavier rain carries more impact energy and produces more runoff.' },
            { text: 'It increases sharply (more than doubles)', right: true, why: 'Raindrop kinetic energy and overland flow both rise nonlinearly with storm intensity.' },
            { text: 'It stays completely unchanged', why: 'Rainfall erosivity is one of the primary drivers of soil loss.' },
          ],
        },
      ],
      id: [
        {
          q: 'Cara pengolahan lereng curam manakah yang memicu erosi tanah PALING TINGGI?',
          options: [
            { text: 'Bajak searah lereng (alur lurus naik-turun bukit)', right: true, why: 'Alur searah lereng mengarahkan air hujan menjadi aliran cepat yang menggerus parit erosi dalam.' },
            { text: 'Terasering (sawah berteras)', why: 'Terasering memotong lereng menjadi tangga datar yang menahan air dan sangat menekan erosi.' },
            { text: 'Hutan lebat', why: 'Tajuk hutan dan jaringan akar dalam memberi perlindungan alami terkuat.' },
          ],
        },
        {
          q: 'Bagaimana pengaruh terasering terhadap resapan air (infiltrasi) ke dalam lereng?',
          options: [
            { text: 'Menurunkan resapan agar semua air langsung meluncur turun', why: 'Memperlambat air di tangga datar justru memberi waktu lebih lama bagi air untuk meresap.' },
            { text: 'Meningkatkan resapan dan mengurangi limpasan berlumpur', right: true, why: 'Tangga datar dan pematang menampung air hujan dengan tenang sehingga lebih banyak meresap ke pori tanah.' },
            { text: 'Tidak berpengaruh sama sekali pada aliran air', why: 'Mengubah lereng curam menjadi tangga datar sangat menurunkan kecepatan aliran.' },
          ],
        },
        {
          q: 'Jika intensitas hujan naik dua kali lipat pada tanah gundul, apa yang terjadi pada laju erosi?',
          options: [
            { text: 'Turun menjadi nol', why: 'Hujan lebih deras membawa energi tumbukan dan limpasan yang jauh lebih besar.' },
            { text: 'Meningkat tajam (lebih dari dua kali lipat)', right: true, why: 'Energi kinetik tetes hujan dan aliran permukaan meningkat secara non-linear terhadap intensitas hujan.' },
            { text: 'Tetap sama persis', why: 'Erosivitas curah hujan adalah salah satu faktor utama pemicu erosi.' },
          ],
        },
      ],
    },
    teacher: {
      en: {
        goal: 'Students compare slope-conservation strategies quantitatively and link hillside land use to water clarity, infiltration, and sustainable agriculture.',
        time: '35 minutes: 5 min prediction, 20 min controlled comparison table, 10 min local watershed discussion.',
        before: ['Show a photo of muddy river water after rain versus a terraced hillside and ask students to write their runoff-jar prediction.'],
        during: ['Keep slope = 24° and rainfall = 70 mm/h constant while students test all five land-management practices so it is a fair controlled test.', 'Have students also keep practice = Bare soil and slide Vegetation cover from 0% to 80% to isolate the cover factor.'],
        after: ['Connect the recorded infiltration % to dry-season well levels and wet-season flooding in local communities.'],
        answers: ['At 24°, 70 mm/h: Bare soil loses ~300+ t/ha/yr (severe, muddy jar) vs Terracing ~5–8 t/ha/yr (low, much higher infiltration ~70%+).', 'Two physical reasons: flat steps reduce water speed/energy, and roots + canopy absorb splash energy and bind soil particles.'],
        listen: '“Terracing only works for rice.” Explain that dryland bench terraces, contour hedges, and agroforestry use the exact same physics for corn, coffee, and vegetables.',
        oneDevice: 'Project the hillside and switch directly between Bare soil and Terracing so the class sees the runoff jar clear up immediately.',
      },
      id: {
        goal: 'Siswa membandingkan strategi konservasi lereng secara kuantitatif dan mengaitkan tata guna lahan hulu dengan kejernihan air, resapan, serta pertanian berkelanjutan.',
        time: '35 menit: 5 menit prediksi, 20 menit tabel percobaan terkontrol, 10 menit diskusi DAS lokal.',
        before: ['Tunjukkan foto air sungai keruh setelah hujan dibanding sawah terasering lalu minta siswa menulis prediksi botol limpasan.'],
        during: ['Jaga lereng = 24° dan hujan = 70 mm/jam tetap konstan saat siswa menguji kelima pengelolaan lahan agar menjadi percobaan adil.', 'Ajak siswa juga menggeser Tutupan vegetasi dari 0% ke 80% pada Tanah gundul untuk mengisolasi pengaruh tanaman.'],
        after: ['Hubungkan persentase resapan air dengan ketersediaan air sumur saat kemarau dan risiko banjir saat musim hujan.'],
        answers: ['Pada 24°, 70 mm/jam: Tanah gundul mengalami erosi berat (>300 t/ha/thn, air keruh) dibanding Terasering (~5–8 t/ha/thn, erosi rendah, resapan tinggi).', 'Dua alasan fisika: tangga datar menurunkan kecepatan aliran air, sedangkan daun dan akar meredam pukulan hujan serta mengikat tanah.'],
        listen: '“Terasering hanya untuk padi.” Jelaskan bahwa teras bangku lahan kering, strip rumput kontur, dan wanatani memakai prinsip fisika yang sama untuk jagung, kopi, dan sayuran.',
        oneDevice: 'Proyeksikan lereng bukit lalu ganti langsung antara Tanah gundul dan Terasering agar seluruh kelas melihat botol limpasan seketika menjadi jauh lebih jernih.',
      },
    },
  },
};
