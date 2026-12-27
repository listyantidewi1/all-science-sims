// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Name the reservoirs of the nitrogen cycle and the five processes that move nitrogen between them: fixation, nitrification, assimilation, ammonification and denitrification, with the organisms responsible.',
      'Explain why atmospheric N₂ is unusable to most organisms and how legumes, free-living bacteria, lightning and the Haber process convert it into usable forms.',
      'Use pool sizes (kg N/ha) and flow rates (kg N/ha/yr) to predict how fertiliser, beans and waterlogging change the harvest, the nitrate in the river and the loss to the air.',
    ],
    id: [
      'Menyebutkan cadangan dalam siklus nitrogen dan lima proses yang memindahkan nitrogen di antaranya: fiksasi, nitrifikasi, asimilasi, amonifikasi, dan denitrifikasi, beserta organisme yang berperan.',
      'Menjelaskan mengapa N₂ atmosfer tidak dapat dipakai sebagian besar organisme dan bagaimana legum, bakteri bebas, petir, dan proses Haber mengubahnya menjadi bentuk yang dapat dipakai.',
      'Menggunakan ukuran cadangan (kg N/ha) dan laju aliran (kg N/ha/tahun) untuk memprediksi bagaimana pupuk, kacang-kacangan, dan genangan air mengubah panen, nitrat di sungai, dan kehilangan ke udara.',
    ],
  },
  tryThis: {
    en: [
      'With 200 kg of fertiliser move the time from 0 to 100%. Which boxes settle within a few years, and which one keeps growing for longest?',
      'Combine beans with 100 kg of fertiliser. Compare harvest and river with 200 kg of fertiliser and no beans.',
      'Start the marked atoms in nitrate, then in ammonium. After one year, from which start has more reached the river?',
    ],
    id: [
      'Dengan pupuk 200 kg, geser waktu dari 0 ke 100%. Kotak mana yang stabil dalam beberapa tahun, dan mana yang paling lama terus bertambah?',
      'Gabungkan kacang-kacangan dengan pupuk 100 kg. Bandingkan panen dan sungai dengan pupuk 200 kg tanpa kacang-kacangan.',
      'Mulai atom bertanda dari nitrat, lalu dari amonium. Setelah satu tahun, dari mana lebih banyak yang sampai ke sungai?',
    ],
  },

  learn: {
    background: {
      en: [
        'Nitrogen is needed for every amino acid, protein and nucleotide, and the atmosphere is 78 % nitrogen gas. Yet N₂ is almost useless to living things because its triple bond (945 kJ/mol) is so hard to break. Only a few prokaryotes carry the enzyme nitrogenase that can do it: free-living soil bacteria such as Azotobacter, cyanobacteria in water and rice paddies, and Rhizobium living in the root nodules of legumes (beans, peanuts, soybean, Leucaena). A good soybean crop fixes 100–200 kg N per hectare per year; lightning adds less than 1 kg, and dust and gases in the rain add a few more. Since 1913 the Haber–Bosch process has fixed nitrogen industrially to make fertiliser, and humans now fix more nitrogen than all natural processes combined.',
        'Once in the soil, nitrogen cycles between forms. Decomposers (bacteria and fungi) break down dead leaves, dead animals, faeces and urea and release ammonium, NH₄⁺ (ammonification or mineralisation). Nitrifying bacteria oxidise ammonium to nitrite and then nitrate: Nitrosomonas does NH₄⁺ → NO₂⁻ and Nitrobacter does NO₂⁻ → NO₃⁻ (nitrification), which needs oxygen. Plants absorb both ammonium and nitrate through their roots and build them into proteins (assimilation); animals obtain nitrogen only by eating plants or other animals. In the simulation each pool is measured in kg of nitrogen per hectare and each arrow in kg N per hectare per year; the thicker an arrow, the larger the flow.',
        'Nitrogen leaves the soil in two main ways. In waterlogged soil without oxygen, bacteria such as Pseudomonas use nitrate instead of oxygen and return nitrogen gas (and some nitrous oxide, a greenhouse gas) to the air. Nitrate also dissolves well and is not held by clay particles, so rain washes it past the roots into rivers and lakes. Field experiments all over the world show that on average only about half of the fertiliser nitrogen ends up in the crop of the year; with too much fertiliser it is much less. In the sim, plants take up less and less of each extra bag, and the rest is washed out or lost to the air.',
        'Nitrate that reaches water feeds algae. The bloom blocks light, and when the algae die, their decomposition uses up dissolved oxygen and fish suffocate: this is eutrophication. Farmers can lose less nitrogen by giving fertiliser in small doses when plants grow, by growing beans, by sowing plants that cover the soil between harvests, and by leaving strips of grass and trees along streams. The sim is a simplified field: its flows have realistic sizes, but it leaves out seasons, manure and ammonia that escapes from the soil surface.',
      ],
      id: [
        'Nitrogen dibutuhkan untuk setiap asam amino, protein, dan nukleotida, dan atmosfer mengandung 78 % gas nitrogen. Namun N₂ hampir tidak berguna bagi makhluk hidup karena ikatan rangkap tiganya (945 kJ/mol) sangat sulit diputus. Hanya sedikit prokariota yang memiliki enzim nitrogenase untuk melakukannya: bakteri tanah bebas seperti Azotobacter, sianobakteri di air dan sawah, serta Rhizobium yang hidup di bintil akar legum (kacang-kacangan, kacang tanah, kedelai, lamtoro). Tanaman kedelai yang baik memfiksasi 100–200 kg N per hektar per tahun; petir menambah kurang dari 1 kg, sedangkan debu dan gas dalam hujan menambah beberapa kg lagi. Sejak 1913 proses Haber–Bosch memfiksasi nitrogen secara industri untuk membuat pupuk, dan kini manusia memfiksasi lebih banyak nitrogen daripada seluruh proses alami bersama-sama.',
        'Setelah berada di tanah, nitrogen berputar di antara berbagai bentuk. Pengurai (bakteri dan jamur) merombak daun mati, hewan mati, feses, dan urea lalu melepaskan amonium, NH₄⁺ (amonifikasi atau mineralisasi). Bakteri nitrifikasi mengoksidasi amonium menjadi nitrit lalu nitrat: Nitrosomonas melakukan NH₄⁺ → NO₂⁻ dan Nitrobacter melakukan NO₂⁻ → NO₃⁻ (nitrifikasi), yang membutuhkan oksigen. Tumbuhan menyerap amonium maupun nitrat melalui akar dan merakitnya menjadi protein (asimilasi); hewan memperoleh nitrogen hanya dengan memakan tumbuhan atau hewan lain. Dalam simulasi setiap cadangan diukur dalam kg nitrogen per hektar dan setiap panah dalam kg N per hektar per tahun; makin tebal panah, makin besar alirannya.',
        'Nitrogen meninggalkan tanah dengan dua cara utama. Di tanah tergenang tanpa oksigen, bakteri seperti Pseudomonas memakai nitrat sebagai pengganti oksigen dan mengembalikan gas nitrogen (serta sedikit dinitrogen oksida, gas rumah kaca) ke udara. Nitrat juga mudah larut dan tidak ditahan partikel lempung, sehingga hujan membilasnya melewati akar ke sungai dan danau. Percobaan lapangan di seluruh dunia menunjukkan bahwa rata-rata hanya sekitar separuh nitrogen pupuk masuk ke tanaman pada tahun itu; jika pupuknya berlebihan, jauh lebih sedikit lagi. Dalam simulasi, tumbuhan menyerap makin sedikit dari setiap tambahan karung, dan sisanya tercuci atau hilang ke udara.',
        'Nitrat yang mencapai perairan menyuburkan alga. Ledakan alga menghalangi cahaya, dan ketika alga mati, penguraiannya menghabiskan oksigen terlarut sehingga ikan mati lemas: inilah eutrofikasi. Petani dapat mengurangi kehilangan nitrogen dengan memberi pupuk sedikit demi sedikit saat tanaman tumbuh, menanam kacang-kacangan, menabur tanaman penutup tanah di antara dua panen, dan membiarkan jalur rumput dan pohon di sepanjang sungai. Simulasi ini lahan yang disederhanakan: ukuran alirannya realistis, tetapi musim, pupuk kandang, dan amonia yang menguap dari permukaan tanah tidak disertakan.',
      ],
    },
    figure: {
      caption: {
        en: 'The nitrogen cycle with typical flows for a farmed field in kg N per hectare per year. Fixation (legume root nodules, free-living bacteria, lightning) and fertiliser bring nitrogen in; nitrification turns ammonium into nitrate; plants assimilate both; decomposers return ammonium by ammonification; denitrification and nitrate leaching remove nitrogen again.',
        id: 'Siklus nitrogen dengan aliran tipikal lahan pertanian dalam kg N per hektar per tahun. Fiksasi (bintil akar legum, bakteri bebas, petir) dan pupuk memasukkan nitrogen; nitrifikasi mengubah amonium menjadi nitrat; tumbuhan mengasimilasi keduanya; pengurai mengembalikan amonium melalui amonifikasi; denitrifikasi dan pelindian nitrat mengeluarkan nitrogen kembali.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const box = (x, y, w, h, fill, t1, t2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="currentColor" stroke-width="1"/><text x="${x + w / 2}" y="${y + (t2 ? 20 : h / 2 + 6)}" text-anchor="middle" class="b">${t1}</text>${t2 ? `<text x="${x + w / 2}" y="${y + 39}" text-anchor="middle">${t2}</text>` : ''}`;
        const arrow = (x0, y0, x1, y1, color, dash = '') => `<path d="M${x0} ${y0} L${x1} ${y1}" class="a" stroke="${color}"${dash && ` stroke-dasharray="${dash}"`} marker-end="url(#nc-m)"/>`;
        const lines = (x, y, list, align = 'middle') => list.map((t, i) => `<text x="${x}" y="${y + i * 18}" text-anchor="${align}">${t}</text>`).join('');
        return `
<svg viewBox="0 0 408 584" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Nitrogen cycle reservoirs and flows', 'Cadangan dan aliran siklus nitrogen')}">
  <style>text{font:16.4px system-ui,sans-serif;fill:currentColor}.b{font:bold 16.6px system-ui,sans-serif;fill:currentColor}.a{fill:none;stroke-width:2.2}</style>
  <defs><marker id="nc-m" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="currentColor"/></marker></defs>
  ${box(6, 6, 396, 48, 'rgba(56,189,248,0.18)', L('Atmosphere N₂ (78 %)', 'Atmosfer N₂ (78 %)'), L('triple bond, 945 kJ/mol', 'ikatan rangkap tiga, 945 kJ/mol'))}
  ${box(104, 164, 112, 48, 'rgba(16,185,129,0.2)', L('Plants', 'Tumbuhan'), L('proteins, DNA', 'protein, DNA'))}
  ${box(312, 164, 90, 48, 'rgba(244,114,182,0.2)', L('Animals', 'Hewan'))}
  ${box(264, 270, 138, 48, 'rgba(180,83,9,0.3)', L('Decomposers', 'Pengurai'), L('dead matter, urea', 'bahan mati, urea'))}
  ${box(16, 400, 106, 48, 'rgba(139,92,246,0.22)', 'NO₃⁻', L('soil nitrate', 'nitrat tanah'))}
  ${box(216, 400, 138, 48, 'rgba(245,158,11,0.22)', 'NH₄⁺', L('soil ammonium', 'amonium tanah'))}
  ${box(6, 512, 182, 36, 'rgba(56,189,248,0.18)', L('River: algal bloom', 'Sungai: ledakan alga'))}
  ${box(202, 512, 200, 48, 'rgba(148,163,184,0.2)', L('Fertiliser (Haber)', 'Pupuk (Haber)'), L('0–300, made from air N₂', '0–300, dari N₂ udara'))}
  ${arrow(140, 54, 152, 162, '#10b981')}
  ${lines(160, 88, L(['fixation: Rhizobium in', 'legume nodules, 100–200'], ['fiksasi: Rhizobium di', 'bintil akar legum, 100–200']), 'start')}
  ${arrow(66, 54, 66, 398, '#eab308', '4 3')}
  <text transform="translate(84 290) rotate(-90)" text-anchor="middle">${L('lightning ≈ 5', 'petir ≈ 5')}</text>
  ${arrow(36, 400, 36, 56, '#a78bfa')}
  <text transform="translate(26 227) rotate(-90)" text-anchor="middle">${L('denitrification: Pseudomonas, wet soil', 'denitrifikasi: Pseudomonas, tanah basah')}</text>
  ${arrow(216, 188, 310, 188, '#f472b6')}
  <text x="260" y="180" text-anchor="middle">${L('eating', 'makan')}</text>
  ${arrow(366, 212, 366, 268, '#b45309')}
  ${arrow(208, 212, 262, 282, '#b45309')}
  ${lines(356, 233, L(['dead matter', 'and waste'], ['bahan mati', 'dan kotoran']), 'end')}
  ${arrow(276, 318, 272, 398, '#b45309')}
  <text x="284" y="364">${L('ammonification', 'amonifikasi')}</text>
  ${arrow(100, 400, 134, 214, '#22d3ee')}
  ${arrow(240, 400, 180, 214, '#22d3ee')}
  <text x="167" y="336" text-anchor="middle">${L('assimilation', 'asimilasi')}</text>
  ${arrow(216, 426, 124, 426, '#f59e0b')}
  <text x="170" y="418" text-anchor="middle">${L('nitrification', 'nitrifikasi')}</text>
  ${lines(184, 465, ['Nitrosomonas,', 'Nitrobacter', L('(need O₂)', '(perlu O₂)')])}
  ${arrow(88, 448, 88, 510, '#ef4444')}
  <text x="80" y="484" text-anchor="end">${L('leaching', 'pelindian')}</text>
  ${arrow(302, 512, 298, 450, '#94a3b8')}
  <text x="6" y="578">${L('numbers in kg N/ha/yr', 'angka dalam kg N/ha/tahun')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'N₂ makes up 78 % of the air but is inert; only nitrogenase-carrying prokaryotes (Rhizobium in legume nodules, Azotobacter, cyanobacteria), lightning and the Haber process can fix it into ammonium or nitrate.',
        'Nitrification (NH₄⁺ → NO₂⁻ → NO₃⁻) is carried out by aerobic bacteria such as Nitrosomonas and Nitrobacter; it is the step that makes the soil nitrogen mobile.',
        'Plants assimilate ammonium and nitrate into amino acids; animals get nitrogen only by eating; decomposers return it as ammonium by ammonification.',
        'Denitrification by anaerobic bacteria (Pseudomonas) in waterlogged soil returns N₂ and N₂O to the atmosphere, closing the cycle but also losing fertiliser.',
        'Nitrate is soluble and not held by soil particles, so leaching is roughly proportional to the nitrate pool and to rainfall; on average only about half of the fertiliser nitrogen reaches the crop.',
        'Nitrate reaching lakes and rivers drives eutrophication: algal blooms, oxygen depletion and fish kills. Legumes, split fertiliser doses, cover crops and buffer strips reduce it.',
      ],
      id: [
        'N₂ menyusun 78 % udara tetapi lembam; hanya prokariota pembawa nitrogenase (Rhizobium di bintil legum, Azotobacter, sianobakteri), petir, dan proses Haber yang dapat memfiksasinya menjadi amonium atau nitrat.',
        'Nitrifikasi (NH₄⁺ → NO₂⁻ → NO₃⁻) dilakukan bakteri aerob seperti Nitrosomonas dan Nitrobacter; tahap inilah yang membuat nitrogen tanah menjadi mudah bergerak.',
        'Tumbuhan mengasimilasi amonium dan nitrat menjadi asam amino; hewan memperoleh nitrogen hanya dengan makan; pengurai mengembalikannya sebagai amonium melalui amonifikasi.',
        'Denitrifikasi oleh bakteri anaerob (Pseudomonas) di tanah tergenang mengembalikan N₂ dan N₂O ke atmosfer, menutup siklus tetapi juga menghilangkan pupuk.',
        'Nitrat larut dan tidak ditahan partikel tanah, sehingga pelindian kira-kira sebanding dengan cadangan nitrat dan curah hujan; rata-rata hanya sekitar separuh nitrogen pupuk sampai ke tanaman.',
        'Nitrat yang mencapai danau dan sungai memicu eutrofikasi: ledakan alga, kehabisan oksigen, dan kematian ikan. Legum, dosis pupuk bertahap, tanaman penutup, dan jalur penyangga menguranginya.',
      ],
    },
    vocabulary: {
      en: [
        ['Nitrogen fixation', 'Conversion of N₂ gas into ammonia or ammonium, by nitrogenase in bacteria, by lightning, or industrially by the Haber–Bosch process.'],
        ['Nitrification', 'Oxidation of ammonium to nitrite (Nitrosomonas) and then to nitrate (Nitrobacter); needs oxygen.'],
        ['Assimilation', 'Uptake of ammonium or nitrate by plant roots and its incorporation into amino acids and nucleotides.'],
        ['Ammonification', 'Release of ammonium from dead organic matter, faeces and urea by decomposer bacteria and fungi.'],
        ['Denitrification', 'Reduction of nitrate to N₂ (and N₂O) by anaerobic bacteria such as Pseudomonas in waterlogged soil.'],
        ['Leaching', 'Loss of dissolved nitrate from soil as rainwater drains through it into groundwater and rivers.'],
        ['Eutrophication', 'Nutrient enrichment of water that causes algal blooms, oxygen depletion and fish deaths.'],
        ['Legume', 'A plant of the bean family whose root nodules house nitrogen-fixing Rhizobium bacteria.'],
      ],
      id: [
        ['Fiksasi nitrogen', 'Pengubahan gas N₂ menjadi amonia atau amonium, oleh nitrogenase dalam bakteri, oleh petir, atau secara industri melalui proses Haber–Bosch.'],
        ['Nitrifikasi', 'Oksidasi amonium menjadi nitrit (Nitrosomonas) lalu menjadi nitrat (Nitrobacter); membutuhkan oksigen.'],
        ['Asimilasi', 'Penyerapan amonium atau nitrat oleh akar tumbuhan dan penggabungannya ke dalam asam amino dan nukleotida.'],
        ['Amonifikasi', 'Pelepasan amonium dari bahan organik mati, feses, dan urea oleh bakteri dan jamur pengurai.'],
        ['Denitrifikasi', 'Reduksi nitrat menjadi N₂ (dan N₂O) oleh bakteri anaerob seperti Pseudomonas di tanah tergenang.'],
        ['Pelindian', 'Hilangnya nitrat terlarut dari tanah ketika air hujan meresap melewatinya ke air tanah dan sungai.'],
        ['Eutrofikasi', 'Pengayaan nutrien perairan yang menyebabkan ledakan alga, kehabisan oksigen, dan kematian ikan.'],
        ['Legum', 'Tumbuhan suku kacang-kacangan yang bintil akarnya dihuni bakteri pemfiksasi nitrogen Rhizobium.'],
      ],
    },
    misconceptions: {
      en: [
        ['Plants get their nitrogen straight from the air, like carbon dioxide.', 'Leaves cannot use N₂. Plants absorb only dissolved ammonium and nitrate through their roots; even legumes rely on Rhizobium bacteria in their nodules to fix the N₂ for them.'],
        ['More fertiliser always means a bigger crop.', 'Uptake saturates. In the sim the step from 200 to 300 kg adds only 8 kg to the harvest but 55 kg to the river. Extra fertiliser ends up as pollution and wasted money.'],
        ['Bacteria in the soil are harmful.', 'The nitrogen cycle depends on bacteria at every step: fixers, nitrifiers, decomposers and denitrifiers. Without them no nitrogen would reach plants and dead matter would never be recycled.'],
        ['Denitrification is just a loss, so a farmer should always prevent it.', 'Denitrification does lose fertiliser, but it is also how ecosystems return nitrogen to the air and how constructed wetlands clean nitrate from waste water before it reaches rivers.'],
      ],
      id: [
        ['Tumbuhan mendapat nitrogen langsung dari udara, seperti karbon dioksida.', 'Daun tidak dapat memakai N₂. Tumbuhan hanya menyerap amonium dan nitrat terlarut melalui akar; legum pun bergantung pada bakteri Rhizobium di bintilnya untuk memfiksasi N₂.'],
        ['Lebih banyak pupuk selalu berarti hasil panen lebih besar.', 'Penyerapan mencapai titik jenuh. Dalam simulasi, langkah dari 200 ke 300 kg hanya menambah 8 kg panen tetapi 55 kg ke sungai. Pupuk berlebih berakhir sebagai polusi dan uang yang terbuang.'],
        ['Bakteri di tanah itu berbahaya.', 'Siklus nitrogen bergantung pada bakteri di setiap tahap: pemfiksasi, penitrifikasi, pengurai, dan pendenitrifikasi. Tanpa mereka nitrogen tidak akan sampai ke tumbuhan dan bahan mati tidak pernah didaur ulang.'],
        ['Denitrifikasi hanya kerugian, jadi petani harus selalu mencegahnya.', 'Denitrifikasi memang menghilangkan pupuk, tetapi juga cara ekosistem mengembalikan nitrogen ke udara dan cara lahan basah buatan membersihkan nitrat dari air limbah sebelum mencapai sungai.'],
      ],
    },
    realWorld: {
      en: [
        'Indonesian rice farmers plant Azolla (a water fern hosting nitrogen-fixing cyanobacteria) and rotate rice with soybean or peanuts to add 50–150 kg N/ha without buying fertiliser.',
        'Fertiliser runoff from the Mississippi basin creates a summer “dead zone” of oxygen-poor water in the Gulf of Mexico that can exceed 15 000 km².',
        'Lake Toba, Lake Maninjau and Jakarta Bay all suffer recurring algal blooms linked to nitrogen and phosphorus from farms, fish cages and sewage.',
        'The Haber–Bosch process uses about 1–2 % of the world’s energy and feeds roughly half of humanity; nitrogen fertiliser is why global grain yields tripled after 1950.',
        'Nitrous oxide (N₂O) released during denitrification is a greenhouse gas about 270 times stronger than CO₂ per kilogram and the main cause of ozone depletion today.',
      ],
      id: [
        'Petani padi Indonesia menanam Azolla (paku air yang menampung sianobakteri pemfiksasi nitrogen) dan merotasi padi dengan kedelai atau kacang tanah untuk menambah 50–150 kg N/ha tanpa membeli pupuk.',
        'Limpasan pupuk dari cekungan Mississippi menciptakan “zona mati” musim panas berair miskin oksigen di Teluk Meksiko yang dapat melebihi 15.000 km².',
        'Danau Toba, Danau Maninjau, dan Teluk Jakarta semuanya mengalami ledakan alga berulang yang terkait nitrogen dan fosfor dari pertanian, keramba ikan, dan limbah domestik.',
        'Proses Haber–Bosch memakai sekitar 1–2 % energi dunia dan memberi makan kira-kira separuh umat manusia; pupuk nitrogen adalah alasan hasil biji-bijian global berlipat tiga setelah 1950.',
        'Dinitrogen oksida (N₂O) yang dilepaskan saat denitrifikasi adalah gas rumah kaca sekitar 270 kali lebih kuat daripada CO₂ per kilogram dan penyebab utama penipisan ozon saat ini.',
      ],
    },
    questions: {
      en: [
        { q: 'After 20 years with 200 kg of fertiliser the sim shows 94 kg in the harvest, 78 kg in the river and 52 kg to the air each year. Check the balance: what comes in, and what goes out?', a: 'In: 200 kg of fertiliser, 20 kg fixed by bacteria and 5 kg with the rain, 225 kg. Out: 94 + 78 + 52 = 224 kg. The field is almost in balance; about 1 kg still builds up in dead matter.' },
        { q: 'Why does less nitrate reach the river when the soil is under water, and why is this still a loss for the farmer?', a: 'Without oxygen, bacteria turn nitrate into nitrogen gas, and less ammonium becomes nitrate. The nitrogen escapes to the air instead of the river, but it is lost for the crop all the same.' },
        { q: 'Explain, step by step, how nitrogen in a dead leaf can end up in a protein in a rabbit.', a: 'Decomposers break the leaf down and release ammonium (ammonification). Nitrifying bacteria convert ammonium to nitrate. A grass plant absorbs the nitrate and builds amino acids and proteins (assimilation). The rabbit eats the grass and digests the proteins into amino acids, which it uses to build its own proteins.' },
        { q: 'Beans without fertiliser and 100 kg of fertiliser gave nearly the same harvest, 75 and 73 kg. Which way loses less nitrate, and why?', a: 'Beans: 14 instead of 30 kg reach the river. The bacteria in the root nodules hand the nitrogen directly to the plant, while fertiliser first lies in the soil, turns into nitrate and can be washed out.' },
      ],
      id: [
        { q: 'Setelah 20 tahun dengan pupuk 200 kg, simulasi menunjukkan 94 kg dalam panen, 78 kg ke sungai, dan 52 kg ke udara setiap tahun. Periksa neracanya: apa yang masuk dan apa yang keluar?', a: 'Masuk: 200 kg pupuk, 20 kg difiksasi bakteri, dan 5 kg bersama hujan, 225 kg. Keluar: 94 + 78 + 52 = 224 kg. Lahan hampir seimbang; sekitar 1 kg masih menumpuk di bahan mati.' },
        { q: 'Mengapa nitrat yang sampai ke sungai lebih sedikit ketika tanah tergenang, dan mengapa ini tetap kerugian bagi petani?', a: 'Tanpa oksigen, bakteri mengubah nitrat menjadi gas nitrogen, dan lebih sedikit amonium yang menjadi nitrat. Nitrogen lepas ke udara, bukan ke sungai, tetapi tetap hilang bagi tanaman.' },
        { q: 'Jelaskan tahap demi tahap bagaimana nitrogen dalam daun mati dapat berakhir dalam protein seekor kelinci.', a: 'Pengurai merombak daun dan melepaskan amonium (amonifikasi). Bakteri nitrifikasi mengubah amonium menjadi nitrat. Rumput menyerap nitrat dan membangun asam amino serta protein (asimilasi). Kelinci memakan rumput dan mencerna proteinnya menjadi asam amino yang dipakai untuk membangun proteinnya sendiri.' },
        { q: 'Kacang-kacangan tanpa pupuk dan pupuk 100 kg memberi panen hampir sama, 75 dan 73 kg. Cara mana yang lebih sedikit kehilangan nitrat, dan mengapa?', a: 'Kacang-kacangan: 14, bukan 30 kg, yang sampai ke sungai. Bakteri di bintil akar memberikan nitrogennya langsung ke tumbuhan, sedangkan pupuk mula-mula berada di tanah, menjadi nitrat, dan dapat tercuci.' },
      ],
    },
    quiz: {
      en: [
        { q: 'From 200 to 300 kg of fertiliser, where did most of the extra 100 kg go in the end?', options: [
          { text: 'Into the harvest', why: 'It rose only from 94 to 102 kg.' },
          { text: 'Into the river and the air', why: 'The river got 55 kg more and the air 37 kg more.', right: true },
          { text: 'Into the animals', why: 'They hold 26 instead of 23 kg.' },
        ] },
        { q: 'Rice, maize and mango trees stand in air that is 78% nitrogen. Why do they need fertiliser?', options: [
          { text: 'They cannot use nitrogen gas, only ammonium and nitrate from the soil', why: 'Only some bacteria can split nitrogen gas, for example those in the roots of beans.', right: true },
          { text: 'Nitrogen gas cannot enter the leaves', why: 'It does enter, but the plant cannot do anything with it.' },
          { text: 'Animals need the nitrogen of the air', why: 'No animal can use nitrogen gas either.' },
        ] },
        { q: 'A village leads its waste water through a pond with mud and reeds. Afterwards the water holds much less nitrate. What helps most?', options: [
          { text: 'Bacteria that make nitrate from ammonium', why: 'These need oxygen, and they make more nitrate.' },
          { text: 'Clay that holds nitrate', why: 'Clay hardly holds nitrate. That is why it is washed out.' },
          { text: 'Bacteria without oxygen in the mud, which turn nitrate into nitrogen gas', why: 'The same happened in the field under water.', right: true },
        ] },
      ],
      id: [
        { q: 'Dari pupuk 200 ke 300 kg, ke mana sebagian besar tambahan 100 kg itu akhirnya pergi?', options: [
          { text: 'Ke panen', why: 'Panen hanya naik dari 94 menjadi 102 kg.' },
          { text: 'Ke sungai dan udara', why: 'Sungai menerima 55 kg lebih banyak dan udara 37 kg lebih banyak.', right: true },
          { text: 'Ke hewan', why: 'Hewan mengandung 26 kg, sebelumnya 23 kg.' },
        ] },
        { q: 'Padi, jagung, dan pohon mangga berada di udara yang 78% nitrogen. Mengapa mereka membutuhkan pupuk?', options: [
          { text: 'Mereka tidak bisa memakai gas nitrogen, hanya amonium dan nitrat dari tanah', why: 'Hanya beberapa bakteri yang bisa memecah gas nitrogen, misalnya yang hidup di akar kacang-kacangan.', right: true },
          { text: 'Gas nitrogen tidak bisa masuk ke daun', why: 'Gas itu masuk, tetapi tumbuhan tidak bisa mengolahnya.' },
          { text: 'Nitrogen udara diperlukan hewan', why: 'Tidak ada hewan yang bisa memakai gas nitrogen juga.' },
        ] },
        { q: 'Sebuah desa mengalirkan air limbahnya melalui kolam berlumpur dan bergelagah. Setelah itu nitrat di airnya jauh lebih sedikit. Apa yang paling membantu?', options: [
          { text: 'Bakteri yang membuat nitrat dari amonium', why: 'Bakteri itu perlu oksigen, dan justru menambah nitrat.' },
          { text: 'Lempung yang menahan nitrat', why: 'Lempung hampir tidak menahan nitrat. Karena itulah nitrat tercuci.' },
          { text: 'Bakteri di lumpur tanpa oksigen, yang mengubah nitrat menjadi gas nitrogen', why: 'Hal yang sama terjadi di lahan yang tergenang.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils read the cycle as flows of measurable size and weigh harvest against loss.',
        time: '60 to 80 minutes',
        before: 'Pull out a bean or peanut plant with its root nodules. Cut one open: a pink colour means that the bacteria are working.',
        during: 'Let pupils name the arrows before they use the figure in the lesson. Units matter: boxes hold kilograms, arrows carry kilograms per year.',
        after: 'Hold a village meeting: a rice farmer, a fisher and a fertiliser seller each argue with numbers from the table.',
        answers: [
          'A fixation, D nitrification, E and F uptake, I decomposition, J denitrification, K washing out. (B fertiliser, C rain, G eating, H dying and dung, L harvest.)',
          'Fertiliser 0, 100, 200, 300: harvest 21, 73, 94, 102 kg; river 2, 30, 78, 133 kg. The steps bring 52, 21 and 8 kg of harvest, but 28, 48 and 55 kg for the river.',
          'Beans: harvest 75 kg, river 14 kg. 100 kg of fertiliser gives 73 kg, but 30 kg for the river. Beans hand their nitrogen directly to the plant.',
          'Under water: D becomes thinner, J thicker. To the air 108 instead of 52 kg, river 24 instead of 78 kg. Harvest 91 kg, almost the same.',
          'Field X: harvest 90 kg, river 65 kg, the same as your field with 175 kg.',
          'Dead leaves, 1 year: about 80 of 100 atoms are still in dead matter. The way leads through ammonium (perhaps also nitrate) and plants before an atom can be in an animal.',
          'Try this 1: ammonium and plants settle first, dead matter grows longest. Try this 2: 91 kg and 48 kg against 94 and 78 kg. Try this 3: from nitrate 23%, from ammonium 16%.',
        ],
        listen: '“Plants breathe in nitrogen.” Ask which arrow leads from the air to a mango tree without bacteria.',
        oneDevice: 'Give each pupil a role: ammonium, nitrate, plant, animal, dead matter, river, air. Pass a ball, the marked atom, along the arrows, then check with the film.',
      },
      id: {
        goal: 'Siswa membaca siklus sebagai aliran yang besarnya dapat diukur dan menimbang panen terhadap kehilangan.',
        time: '60 sampai 80 menit',
        before: 'Cabut tanaman kacang beserta bintil akarnya. Belah satu bintil: warna merah muda berarti bakterinya bekerja.',
        during: 'Biarkan siswa memberi nama panah sebelum melihat gambar di pelajaran. Satuannya penting: kotak menyimpan kilogram, panah membawa kilogram per tahun.',
        after: 'Adakan musyawarah desa: petani padi, nelayan, dan penjual pupuk masing-masing berpendapat dengan angka dari tabel.',
        answers: [
          'A fiksasi, D nitrifikasi, E dan F penyerapan, I penguraian, J denitrifikasi, K pencucian. (B pupuk, C hujan, G dimakan, H mati dan kotoran, L panen.)',
          'Pupuk 0, 100, 200, 300: panen 21, 73, 94, 102 kg; sungai 2, 30, 78, 133 kg. Setiap langkah menambah 52, 21, dan 8 kg panen, tetapi 28, 48, dan 55 kg ke sungai.',
          'Kacang-kacangan: panen 75 kg, sungai 14 kg. Pupuk 100 kg memberi 73 kg, tetapi 30 kg ke sungai. Kacang-kacangan memberikan nitrogennya langsung ke tumbuhan.',
          'Tergenang: D menipis, J menebal. Ke udara 108, bukan 52 kg; sungai 24, bukan 78 kg. Panen 91 kg, hampir sama.',
          'Lahan X: panen 90 kg, sungai 65 kg, sama dengan lahanmu dengan pupuk 175 kg.',
          'Daun mati, 1 tahun: sekitar 80 dari 100 atom masih berada di bahan mati. Jalannya melewati amonium (mungkin juga nitrat) dan tumbuhan sebelum atom bisa berada di dalam hewan.',
          'Coba ini 1: amonium dan tumbuhan lebih dulu stabil, bahan mati paling lama bertambah. Coba ini 2: 91 kg dan 48 kg dibandingkan 94 dan 78 kg. Coba ini 3: dari nitrat 23%, dari amonium 16%.',
        ],
        listen: '“Tumbuhan menghirup nitrogen.” Tanyakan panah mana yang menuju pohon mangga dari udara tanpa bakteri.',
        oneDevice: 'Beri setiap siswa peran: amonium, nitrat, tumbuhan, hewan, bahan mati, sungai, udara. Oper bola, si atom bertanda, menurut panah, lalu periksa dengan film.',
      },
    },
  },
};
