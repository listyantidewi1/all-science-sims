export default {
  objectives: {
    en: [
      'Distinguish primary succession (starting on bare rock without soil) from secondary succession (starting with surviving soil).',
      'Explain how pioneer species modify the environment so later plant and animal communities can establish.',
      'Compare rates of soil buildup, canopy cover, and biodiversity recovery across different rainfall regimes.',
    ],
    id: [
      'Membedakan suksesi primer (berawal dari batuan gundul tanpa tanah) dan suksesi sekunder (berawal dari tanah yang masih ada).',
      'Menjelaskan bagaimana spesies perintis mengubah lingkungan sehingga komunitas tumbuhan dan hewan berikutnya dapat tumbuh.',
      'Membandingkan laju pembentukan tanah, tutupan kanopi, dan pemulihan keanekaragaman hayati pada berbagai curah hujan.',
    ],
  },
  tryThis: {
    en: [
      'Play 200 years of Primary succession at 2,000 mm rainfall. Which organisms appear first, and roughly what year does canopy pass 50%?',
      'Switch to Secondary succession at Year 25. Compare soil depth and species richness against Primary succession at Year 25.',
      'Lower Annual rainfall to 600 mm/yr and compare climax biodiversity with 3,500 mm/yr.',
    ],
    id: [
      'Putar 200 tahun Suksesi primer pada curah hujan 2.000 mm. Organisme apa yang muncul pertama kali, dan sekitar tahun ke berapa kanopi melewati 50%?',
      'Pindah ke Suksesi sekunder di Tahun ke-25. Bandingkan kedalaman tanah dan jumlah spesies dengan Suksesi primer di Tahun ke-25.',
      'Turunkan Curah hujan ke 600 mm/thn lalu bandingkan keanekaragaman klimaksnya dengan 3.500 mm/thn.',
    ],
  },
  learn: {
    background: {
      en: [
        'Ecosystems are never frozen in time. After a major disturbance — such as a volcanic eruption, landslide, forest fire, or abandoned farm — communities of living organisms gradually replace one another in a predictable sequence called ecological succession.',
        'Primary succession begins where no soil exists at all, such as newly cooled volcanic lava or emerging volcanic islands like Anak Krakatau in Indonesia’s Sunda Strait. Hardy pioneer species — lichens and mosses — colonize bare rock, releasing mild acids that slowly break rock into tiny mineral grains and adding organic matter when they die. Only after thin soil builds up can grasses, ferns, shrubs, and trees follow.',
        'Secondary succession begins after disturbances like wildfires or logging that clear trees but leave topsoil, soil microbes, and buried seeds behind. Because soil is already present, grasses and fast-growing pioneer trees sprout quickly, rebuilding canopy cover and biodiversity decades faster than primary succession.',
      ],
      id: [
        'Ekosistem tidak pernah diam selamanya. Setelah gangguan besar — seperti letusan gunung api, tanah longsor, kebakaran hutan, atau ladang yang ditinggalkan — komunitas makhluk hidup secara bertahap saling menggantikan dalam urutan teratur yang disebut suksesi ekologis.',
        'Suksesi primer dimulai di tempat yang sama sekali belum memiliki tanah, misalnya lava dingin atau pulau vulkanik baru seperti Anak Krakatau di Selat Sunda. Spesies perintis yang tangguh — lumut kerak (liken) dan lumut — menempel di batu gundul, melapukkan batuan secara perlahan dan menambah bahan organik saat mati. Baru setelah tanah tipis terbentuk, rumput, paku-pakuan, semak, dan pohon dapat menyusul.',
        'Suksesi sekunder terjadi setelah gangguan seperti kebakaran hutan atau penebangan yang merusak pepohonan tetapi menyisakan lapisan tanah subur, mikroba tanah, dan cadangan biji. Karena tanah sudah tersedia, rumput dan pohon perintis cepat tumbuh sehingga kanopi dan keanekaragaman hayati pulih puluhan tahun lebih cepat dibanding suksesi primer.',
      ],
    },
    figure: {
      caption: {
        en: 'Over decades, soil thickens and taller plants shade out early pioneers until a diverse, multi-layered forest community develops.',
        id: 'Selama puluhan tahun, tanah menebal dan tumbuhan lebih tinggi menaungi perintis awal hingga terbentuk hutan berlapis yang beragam.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `<svg viewBox="0 0 400 170" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11.5" fill="#e4efff" role="img" aria-label="${L('Stages of ecological succession from bare rock to climax forest', 'Tahap suksesi ekologis dari batuan gundul hingga hutan klimaks')}"><rect width="400" height="170" rx="12" fill="#0f2944"/><rect x="0" y="122" width="400" height="48" fill="#475569"/><polygon points="0,122 100,122 220,112 400,98 400,122" fill="#5c3d24"/><ellipse cx="48" cy="119" rx="16" ry="6" fill="#64748b"/><circle cx="48" cy="114" r="3" fill="#a3e635"/><line x1="130" y1="118" x2="126" y2="96" stroke="#4ade80" stroke-width="2.5"/><line x1="138" y1="118" x2="142" y2="94" stroke="#4ade80" stroke-width="2.5"/><circle cx="225" cy="96" r="18" fill="#16a34a"/><rect x="318" y="54" width="9" height="48" fill="#78350f"/><circle cx="322" cy="52" r="28" fill="#15803d"/><rect x="358" y="42" width="10" height="60" fill="#78350f"/><circle cx="363" cy="40" r="32" fill="#166534"/><text x="48" y="148" text-anchor="middle">${L('Lichens', 'Liken')}</text><text x="136" y="148" text-anchor="middle">${L('Grasses', 'Rumput')}</text><text x="225" y="148" text-anchor="middle">${L('Shrubs', 'Semak')}</text><text x="342" y="148" text-anchor="middle" fill="#65e7b1" font-weight="700">${L('Climax forest', 'Hutan klimaks')}</text><text x="200" y="22" text-anchor="middle" fill="#ffd479" font-weight="700">${L('Time &amp; soil depth increase →', 'Waktu &amp; ketebalan tanah bertambah →')}</text></svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Primary succession begins on bare mineral rock with zero soil; secondary succession begins where soil and seeds remain.',
        'Pioneer species tolerate harsh sun and nutrient-poor surfaces while building soil for later species.',
        'As canopy height rises, shade-tolerant climax trees gradually replace sun-loving pioneer plants.',
        'Higher rainfall speeds weathering, plant growth, and eventual climax biodiversity.',
      ],
      id: [
        'Suksesi primer berawal di batuan gundul tanpa tanah; suksesi sekunder berawal saat tanah dan cadangan biji masih tersisa.',
        'Spesies perintis tahan terhadap panas terik dan miskin hara sambil membentuk tanah bagi spesies berikutnya.',
        'Saat tajuk makin tinggi, pohon klimaks tahan naungan perlahan menggantikan tumbuhan perintis penyuka cahaya penuh.',
        'Curah hujan lebih tinggi mempercepat pelapukan, pertumbuhan tumbuhan, dan keanekaragaman komunitas klimaks.',
      ],
    },
    vocabulary: {
      en: [
        ['Primary succession', 'Community development starting on lifeless bare rock or lava with no pre-existing soil.'],
        ['Secondary succession', 'Community recovery after a disturbance that leaves soil intact, such as a fire or flood.'],
        ['Pioneer species', 'First hardy organisms (such as lichens, mosses, or wind-borne ferns) to colonize disturbed ground.'],
        ['Climax community', 'Relatively stable, diverse mature ecosystem shaped by local climate and soil.'],
      ],
      id: [
        ['Suksesi primer', 'Perkembangan komunitas baru di batuan gundul atau lava tanpa lapisan tanah sebelumnya.'],
        ['Suksesi sekunder', 'Pemulihan komunitas setelah gangguan yang masih menyisakan tanah, misalnya kebakaran atau banjir.'],
        ['Spesies perintis (pionir)', 'Organisme tangguh pertama (seperti lumut kerak, lumut, atau paku) yang menghuni lahan terbuka.'],
        ['Komunitas klimaks', 'Ekosistem matang yang relatif stabil dan beragam sesuai iklim serta tanah setempat.'],
      ],
    },
    misconceptions: {
      en: [
        ['Trees grow immediately on fresh lava as soon as seeds blow in.', 'Tree seedlings cannot anchor roots or find water and nitrogen on bare basalt until lichens, mosses, and grasses create soil first.'],
        ['A climax forest never changes again.', 'Small gaps from fallen trees, storms, or mild fires constantly restart mini-patches of succession inside mature forests.'],
      ],
      id: [
        ['Pohon besar langsung tumbuh di lava baru begitu bijinya terbawa angin.', 'Bibit pohon tidak bisa menancapkan akar atau mendapat air dan hara di batu gundul sebelum liken, lumut, dan rumput membentuk tanah dulu.'],
        ['Hutan klimaks tidak akan pernah berubah lagi.', 'Pohon tumbang, badai, atau kebakaran kecil terus membuka celah baru yang memicu suksesi berskala kecil di dalam hutan matang.'],
      ],
    },
    realWorld: {
      en: [
        'After the 1883 Krakatau eruption sterilized the island, scientists recorded ferns and grasses arriving within a decade and young tropical woodland within 40 years — one of the world’s most famous primary-succession studies.',
        'Peatland and forest fires in Kalimantan and Sumatra trigger secondary succession, though repeated burning can trap land in invasive alang-alang grassland.',
        'Ecological restoration speeds up secondary succession by planting native pioneer trees that shade out weeds and attract seed-dispersing birds.',
      ],
      id: [
        'Setelah letusan Krakatau 1883 mensterilkan pulau, ilmuwan mencatat tumbuhan paku dan rumput hadir dalam satu dekade serta hutan muda dalam 40 tahun — salah satu studi suksesi primer paling terkenal di dunia.',
        'Kebakaran hutan dan lahan gambut di Kalimantan serta Sumatra memicu suksesi sekunder, meski kebakaran berulang bisa menahan lahan tetap menjadi padang alang-alang.',
        'Restorasi ekologis mempercepat suksesi sekunder dengan menanam pohon perintis asli agar menaungi gulma dan mengundang burung penyebar biji.',
      ],
    },
    questions: {
      en: [
        { q: 'Why do lichens and mosses play an irreplaceable role during early primary succession?', a: 'They survive directly on bare rock, trap windblown dust, chemically weather rock surfaces, and add organic humus to form the very first soil.' },
        { q: 'Why does biodiversity rise as grasses give way to shrubs and multi-layered trees?', a: 'Taller layered vegetation creates varied microhabitats (sunlit canopy, shaded understory, leaf litter, tree bark) supporting many more plant and animal niches.' },
      ],
      id: [
        { q: 'Mengapa lumut kerak dan lumut berperan sangat penting pada awal suksesi primer?', a: 'Keduanya mampu hidup langsung di batu gundul, menangkap debu angin, melapukkan batuan, dan menyumbang humus pembentuk tanah pertama.' },
        { q: 'Mengapa keanekaragaman hayati meningkat saat rumput digantikan semak dan pohon berlapis?', a: 'Vegetasi bertingkat menciptakan banyak mikrohabitat berbeda (kanopi terang, lantai hutan teduh, serasah, kulit kayu) yang menampung lebih banyak relung spesies.' },
      ],
    },
    quiz: {
      en: [
        {
          q: 'Compare Primary and Secondary succession at Year 25 (2,000 mm rainfall) in the sim. What is the key difference?',
          options: [
            { text: 'Secondary succession already has deeper soil (~36 cm) and far higher canopy and species richness because topsoil survived', right: true, why: 'Starting with 24 cm of soil lets grasses and pioneer trees establish rapidly, whereas primary succession must build soil from 0 cm.' },
            { text: 'Primary succession recovers faster because bare rock has no weeds', why: 'Without soil or water retention, bare rock recovers much more slowly than soil-rich burned ground.' },
            { text: 'Both reach identical canopy and soil depth by Year 25', why: 'Check the two Year-25 readings in the sim: secondary canopy is already well above primary canopy.' },
          ],
        },
        {
          q: 'Which event starts PRIMARY succession rather than secondary succession?',
          options: [
            { text: 'Fresh volcanic lava cooling into a brand-new rocky island', right: true, why: 'Fresh cooled lava contains zero topsoil or seed bank, requiring primary succession.' },
            { text: 'A wildfire burning trees across a hillside', why: 'Soil and buried seeds remain after a wildfire, so recovery is secondary succession.' },
            { text: 'Abandoning a plowed rice field or vegetable farm', why: 'Farm soil is already rich in minerals and seeds, initiating secondary succession.' },
          ],
        },
        {
          q: 'Why do sun-loving pioneer grasses decline once tall forest trees close the canopy?',
          options: [
            { text: 'Tall tree crowns block sunlight from reaching the forest floor', right: true, why: 'Pioneers need bright open sunlight, so dense canopy shade favors shade-tolerant understory plants instead.' },
            { text: 'Tree roots remove all soil from the ground', why: 'Trees actually stabilize and deepen soil with fallen leaves and roots.' },
            { text: 'Rainfall drops to zero once trees grow', why: 'Forests retain moisture; light competition under the canopy drives the shift.' },
          ],
        },
      ],
      id: [
        {
          q: 'Bandingkan Suksesi primer dan sekunder pada Tahun ke-25 (hujan 2.000 mm) di simulasi. Apa perbedaan utamanya?',
          options: [
            { text: 'Suksesi sekunder sudah memiliki tanah lebih dalam (~36 cm) serta kanopi dan spesies jauh lebih tinggi karena lapisan tanah masih ada', right: true, why: 'Berawal dari 24 cm tanah membuat rumput dan pohon perintis cepat tumbuh, sedangkan suksesi primer harus membangun tanah dari 0 cm.' },
            { text: 'Suksesi primer pulih lebih cepat karena batu gundul bebas gulma', why: 'Tanpa tanah penyimpan air dan hara, batuan gundul pulih jauh lebih lambat.' },
            { text: 'Keduanya mencapai kanopi dan kedalaman tanah yang persis sama pada Tahun ke-25', why: 'Periksa dua bacaan Tahun ke-25 di simulasi: kanopi sekunder jauh melampaui primer.' },
          ],
        },
        {
          q: 'Peristiwa manakah yang memulai SUKSESI PRIMER, bukan suksesi sekunder?',
          options: [
            { text: 'Lava gunung api segar yang mendingin menjadi pulau batu baru', right: true, why: 'Lava baru tidak memiliki lapisan tanah maupun cadangan biji, sehingga harus dimulai dengan suksesi primer.' },
            { text: 'Kebakaran hutan yang menghanguskan pepohonan di bukit', why: 'Tanah dan sebagian biji di bawah permukaan masih tersisa, jadi termasuk suksesi sekunder.' },
            { text: 'Lahan pertanian yang ditinggalkan tidak digarap lagi', why: 'Lahan pertanian sudah punya tanah subur, sehingga mengalami suksesi sekunder.' },
          ],
        },
        {
          q: 'Mengapa rumput perintis penyuka cahaya berkurang saat pohon-pohon tinggi menutup kanopi hutan?',
          options: [
            { text: 'Tajuk pohon tinggi menghalangi cahaya matahari mencapai lantai hutan', right: true, why: 'Tumbuhan perintis butuh cahaya penuh, sehingga naungan kanopi rapat lebih cocok bagi tumbuhan tahan teduh.' },
            { text: 'Akar pohon menghilangkan seluruh tanah di bawahnya', why: 'Pohon justru memperkaya dan menjaga tanah lewat guguran daun dan akar.' },
            { text: 'Curah hujan turun ke nol begitu pohon tumbuh', why: 'Hutan justru menjaga kelembapan; persaingan cahaya di bawah tajuk yang mengubah komposisi spesies.' },
          ],
        },
      ],
    },
    teacher: {
      en: {
        goal: 'Students contrast primary and secondary ecological succession timelines and connect soil formation to biodiversity recovery.',
        time: '40 minutes: 5 min Krakatau hook, 25 min 200-year lab comparison, 10 min conservation discussion.',
        before: ['Share the real story of Anak Krakatau emerging from the Sunda Strait in 1927 as bare ash and rock.', 'Have students write their Year-25 prediction comparing volcanic rock vs burned forest.'],
        during: ['Encourage students to read the coupled 3-line graph (soil, canopy, species) beneath the landscape.', 'Have groups test how drought (600 mm/yr) vs rainforest climate (3,500 mm/yr) alters climax richness.'],
        after: ['Discuss why preventing repeated fires is critical: clicking Disturbance repeatedly resets the ecosystem before mature trees ever return.'],
        answers: ['Prediction: Post-fire land (secondary) has deeper soil (~36 cm vs ~14 cm) and higher biodiversity (~44 vs ~22 species) at Year 25.', 'Task 1: Lichens/mosses appear first; primary canopy passes 50% near Year 80.', 'Task 2: At Year 25, secondary soil (~36 cm) and canopy (~70%) vastly exceed primary (~14 cm, ~6%).', 'Task 3: Higher rainfall raises climax species richness from ~35 (600 mm) to ~75 (3,500 mm) and speeds recovery.'],
        listen: '“Secondary succession means the forest is completely dead.” Highlight the brown topsoil layer already present at Year 0 in secondary mode.',
        oneDevice: 'Project Primary succession, scrub slowly from 0 → 200 years asking students to narrate each stage, then jump straight to Secondary at Year 25 for dramatic contrast.',
      },
      id: {
        goal: 'Siswa membandingkan garis waktu suksesi primer dan sekunder serta menghubungkan pembentukan tanah dengan pemulihan keanekaragaman hayati.',
        time: '40 menit: 5 menit kisah Krakatau, 25 menit lab 200 tahun, 10 menit diskusi konservasi.',
        before: ['Ceritakan kisah nyata Anak Krakatau yang muncul dari Selat Sunda tahun 1927 sebagai batu dan abu gersang.', 'Minta siswa menulis prediksi Tahun ke-25 antara pulau vulkanik dan hutan terbakar.'],
        during: ['Arahkan siswa membaca grafik tiga kurva (tanah, kanopi, spesies) di bawah lanskap.', 'Ajak kelompok menguji pengaruh iklim kering (600 mm/thn) vs hutan hujan (3.500 mm/thn).'],
        after: ['Diskusikan pentingnya mencegah kebakaran berulang: menekan Gangguan berulang kali mengembalikan lahan ke nol sebelum pohon dewasa sempat tumbuh.'],
        answers: ['Prediksi: Lahan pasca kebakaran (sekunder) memiliki tanah lebih dalam (~36 cm vs ~14 cm) dan spesies lebih banyak (~44 vs ~22) di Tahun ke-25.', 'Tugas 1: Lumut kerak/lumut muncul pertama; kanopi primer melewati 50% sekitar Tahun ke-80.', 'Tugas 2: Di Tahun ke-25, tanah (~36 cm) dan kanopi (~70%) sekunder jauh melampaui primer (~14 cm, ~6%).', 'Tugas 3: Curah hujan tinggi menaikkan kekayaan spesies klimaks dari ~35 (600 mm) ke ~75 (3.500 mm) dan mempercepat pemulihan.'],
        listen: '“Suksesi sekunder berarti hutan benar-benar mati total.” Tunjukkan lapisan tanah cokelat yang sudah ada pada Tahun 0 di mode sekunder.',
        oneDevice: 'Proyeksikan Suksesi primer, geser perlahan dari 0 → 200 tahun sambil siswa menceritakan tiap tahap, lalu pindah ke Suksesi sekunder di Tahun ke-25 untuk kontras tajam.',
      },
    },
  },
};
