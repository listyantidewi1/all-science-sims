export default {
  objectives: {
    en: [
      'Explain how evaporation through stomata drives water uptake up xylem vessels.',
      'Predict how light, relative humidity, wind, temperature, and soil water affect transpiration rate.',
      'Connect guard-cell turgor pressure to the trade-off between CO₂ uptake and water conservation.',
    ],
    id: [
      'Menjelaskan bagaimana penguapan melalui stomata menarik air naik lewat pembuluh xilem.',
      'Memprediksi pengaruh cahaya, kelembapan udara, angin, suhu, dan air tanah terhadap laju transpirasi.',
      'Menghubungkan tekanan turgor sel penjaga dengan keseimbangan antara penyerapan CO₂ dan penghematan air.',
    ],
  },
  tryThis: {
    en: [
      'Set Light to 0% (night) and then 100% (bright sun). What happens to the guard cells and the transpiration rate?',
      'Raise Wind speed from 0 m/s to 8.0 m/s while keeping other controls fixed. Why does moving air speed up water loss?',
      'Drop Soil water to 5% on a sunny day. How do the guard cells protect the plant from wilting?',
    ],
    id: [
      'Atur Cahaya ke 0% (malam) lalu ke 100% (terik). Apa yang terjadi pada sel penjaga dan laju transpirasi?',
      'Naikkan Kecepatan angin dari 0 m/s ke 8,0 m/s sementara kontrol lain tetap. Mengapa angin mempercepat penguapan?',
      'Turunkan Kadar air tanah ke 5% di siang terik. Bagaimana sel penjaga melindungi tumbuhan dari kelayuan?',
    ],
  },
  learn: {
    background: {
      en: [
        'Transpiration is the evaporation of water vapor from inside plant leaves out through microscopic pores called stomata. As water evaporates from spongy mesophyll cell walls, cohesion between water molecules pulls a continuous column of water upward from the roots through xylem vessels — delivering water and dissolved minerals even to the tops of 50-metre rainforest trees.',
        'Each stomatal pore is framed by two bean-shaped guard cells. In daylight, when soil water is plentiful, guard cells pump ions in, draw water by osmosis, become turgid (swollen), and bow outward to open the pore so CO₂ can enter for photosynthesis. In darkness or drought, guard cells lose water, turn flaccid, and close the pore to conserve moisture.',
        'Environmental conditions control the evaporative pull outside the leaf. Higher temperature and lower relative humidity raise the vapor pressure deficit (VPD), steepening the water-vapor concentration gradient. Wind sweeps away the thin blanket of humid air clinging to the leaf surface, speeding evaporation further. A bubble potometer measures this water loss by tracking an air bubble drawn along a narrow glass tube.',
      ],
      id: [
        'Transpirasi adalah penguapan uap air dari dalam daun tumbuhan keluar melalui pori-pori mikroskopis bernama stomata. Saat air menguap dari dinding sel mesofil spons, gaya kohesi antarmolekul air menarik kolom air secara berkesinambungan dari akar naik melalui pembuluh xilem — mengantarkan air dan mineral bahkan ke puncak pohon hutan setinggi 50 meter.',
        'Setiap pori stomata diapit sepasang sel penjaga berbentuk ginjal. Di siang hari saat air tanah cukup, sel penjaga menyerap ion, menarik air secara osmosis, mengembang (turgid), lalu melengkung membuka pori agar CO₂ masuk untuk fotosintesis. Saat gelap atau kekeringan, sel penjaga kehilangan air, menjadi lembek (flasid), dan menutup pori untuk menghemat air.',
        'Kondisi lingkungan mengatur tarikan penguapan di luar daun. Suhu lebih tinggi dan kelembapan udara lebih rendah memperbesar defisit tekanan uap (VPD), sehingga gradien penguapan makin curam. Angin menyapu lapisan tipis udara lembap di permukaan daun sehingga penguapan makin cepat. Potometer gelembung mengukur kehilangan air ini dengan melacak pergerakan gelembung udara dalam pipa kapiler.',
      ],
    },
    figure: {
      caption: {
        en: 'Turgid guard cells bow apart in daylight to let CO₂ in and water vapor out; flaccid guard cells close during night or drought.',
        id: 'Sel penjaga yang turgid melengkung membuka di siang hari agar CO₂ masuk dan uap air keluar; sel penjaga lembek menutup saat malam atau kekeringan.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `<svg viewBox="0 0 400 168" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="12.5" fill="#e4efff" role="img" aria-label="${L('Open turgid stoma versus closed flaccid stoma', 'Stomata terbuka turgid dibanding stomata tertutup flasid')}"><rect width="400" height="168" rx="12" fill="#0f2338"/><ellipse cx="106" cy="76" rx="18" ry="38" fill="#07131f"/><path d="M106 34 C66 44 66 108 106 118 C90 98 90 54 106 34 Z" fill="#22c55e" stroke="#14532d" stroke-width="2"/><path d="M106 34 C146 44 146 108 106 118 C122 98 122 54 106 34 Z" fill="#22c55e" stroke="#14532d" stroke-width="2"/><text x="106" y="140" text-anchor="middle" fill="#65e7b1" font-weight="700">${L('Turgid · Open (Light)', 'Turgid · Terbuka (Cahaya)')}</text><path d="M294 38 C268 50 268 102 294 114 C290 94 290 58 294 38 Z" fill="#84a955" stroke="#14532d" stroke-width="2"/><path d="M294 38 C320 50 320 102 294 114 C298 94 298 58 294 38 Z" fill="#84a955" stroke="#14532d" stroke-width="2"/><text x="294" y="140" text-anchor="middle" fill="#ff93a5" font-weight="700">${L('Flaccid · Closed (Drought)', 'Lembek · Menutup (Kering)')}</text><text x="106" y="22" text-anchor="middle" fill="#6ddaff" font-size="11.5">CO₂ ↓ · H₂O ↑</text><text x="294" y="22" text-anchor="middle" fill="#ffd479" font-size="11.5">${L('Water saved', 'Air dihemat')}</text></svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Stomata open in light for photosynthesis, creating a necessary trade-off with water loss by transpiration.',
        'Higher humidity lowers the vapor pressure deficit (VPD) and slows transpiration; dry, warm, windy air speeds it up.',
        'Under soil drought, guard cells lose turgor and close the pore, cutting water loss even in bright sun.',
        'A potometer measures water uptake, which closely tracks transpiration rate.',
      ],
      id: [
        'Stomata membuka saat ada cahaya untuk fotosintesis, sehingga selalu ada kompromi dengan kehilangan air lewat transpirasi.',
        'Kelembapan tinggi menurunkan defisit tekanan uap (VPD) dan memperlambat transpirasi; udara kering, hangat, dan berangin mempercepatnya.',
        'Saat tanah kering, sel penjaga kehilangan turgor dan menutup pori untuk menekan kehilangan air meski matahari terik.',
        'Potometer mengukur laju penyerapan air yang sangat mendekati laju transpirasi.',
      ],
    },
    vocabulary: {
      en: [
        ['Transpiration', 'Evaporation of water vapor from aerial plant surfaces, primarily through leaf stomata.'],
        ['Guard cells', 'Pair of specialized epidermal cells whose swelling or shrinking opens and closes a stoma.'],
        ['Potometer', 'Glass apparatus that estimates transpiration by measuring the rate of water uptake by a cut leafy shoot.'],
        ['Vapor pressure deficit (VPD)', 'Difference between moisture inside a saturated leaf and moisture in the surrounding air (in kPa).'],
      ],
      id: [
        ['Transpirasi', 'Penguapan uap air dari bagian tumbuhan di atas tanah, terutama melalui stomata daun.'],
        ['Sel penjaga', 'Sepasang sel epidermis khusus yang mengembang atau mengempis untuk membuka dan menutup stomata.'],
        ['Potometer', 'Alat kaca untuk memperkirakan transpirasi dengan mengukur laju penyerapan air oleh potongan ranting berdaun.'],
        ['Defisit tekanan uap (VPD)', 'Selisih tekanan uap air jenuh di dalam daun dan uap air di udara sekitar (dalam kPa).'],
      ],
    },
    misconceptions: {
      en: [
        ['Transpiration is just wasted water with no benefit to the plant.', 'Transpiration pulls water and mineral ions up from roots to leaves and cools sun-heated leaves by evaporative cooling.'],
        ['High air humidity speeds up transpiration because there is more water.', 'It does the opposite: humid air is already packed with water vapor, lowering the gradient so evaporation slows down.'],
      ],
      id: [
        ['Transpirasi hanya membuang-buang air tanpa manfaat bagi tumbuhan.', 'Transpirasi menarik air dan ion mineral dari akar ke daun sekaligus mendinginkan daun yang panas terkena matahari.'],
        ['Udara lembap mempercepat transpirasi karena banyak air.', 'Justru kebalikannya: udara lembap sudah sarat uap air sehingga gradien penguapan mengecil dan transpirasi melambat.'],
      ],
    },
    realWorld: {
      en: [
        'Tropical rainforests like Sumatra, Kalimantan, and the Amazon pump huge clouds of transpired water vapor back into the sky, helping generate local rainfall.',
        'Farmers use shade nets and windbreaks over seedling nurseries to reduce VPD and keep tender cuttings from wilting.',
        'Desert cacti open their stomata at night (CAM photosynthesis) when temperatures are lower and humidity is higher.',
      ],
      id: [
        'Hutan hujan tropis di Sumatra, Kalimantan, dan Amazon memompa uap air transpirasi dalam jumlah raksasa ke atmosfer sehingga membantu membentuk hujan lokal.',
        'Petani memasang paranet peneduh dan penahan angin di pembibitan untuk menurunkan VPD agar bibit muda tidak cepat layu.',
        'Kaktus gurun membuka stomata pada malam hari (fotosintesis CAM) saat suhu lebih dingin dan kelembapan lebih tinggi.',
      ],
    },
    questions: {
      en: [
        { q: 'Why does wrapping a clear plastic bag around a leafy branch slow down its transpiration?', a: 'Water vapor trapped inside the bag quickly raises relative humidity near 100%, collapsing the vapor pressure deficit.' },
        { q: 'Why do most broad leaves have far more stomata on their shaded lower underside than on their sunlit upper surface?', a: 'Placing stomata on the cooler, less windy underside reduces excess water evaporation while still letting CO₂ diffuse in.' },
      ],
      id: [
        { q: 'Mengapa membungkus ranting berdaun dengan kantong plastik bening memperlambat transpirasinya?', a: 'Uap air yang terperangkap di dalam kantong cepat menaikkan kelembapan mendekati 100%, sehingga defisit tekanan uap menyusut.' },
        { q: 'Mengapa sebagian besar daun lebar memiliki jauh lebih banyak stomata di permukaan bawah daripada permukaan atas?', a: 'Menempatkan stomata di sisi bawah yang lebih teduh dan tenang mengurangi penguapan berlebih sambil tetap memberi jalan masuk bagi CO₂.' },
      ],
    },
    quiz: {
      en: [
        {
          q: 'In the sim at Light 70%, Wind 2.0 m/s, 25 °C, and Soil water 80%, how does raising Humidity from 20% to 80% change transpiration rate?',
          options: [
            { text: 'It drops to one-quarter of the rate because (100 − RH) shrinks from 80% to 20%', right: true, why: 'At constant temperature and stomatal opening, VPD is proportional to (1 − RH/100), so moving from 20% to 80% RH cuts transpiration by 4×.' },
            { text: 'It rises four times higher because the air holds more moisture', why: 'More moisture in the air reduces the evaporation gradient rather than increasing it.' },
            { text: 'It stays unchanged because stomata remain open in light', why: 'Even with open stomata, water cannot diffuse out rapidly into nearly saturated air.' },
          ],
        },
        {
          q: 'What makes guard cells bow open to widen a stomatal pore?',
          options: [
            { text: 'Water enters guard cells by osmosis, making them swollen (turgid)', right: true, why: 'Turgor pressure pushes the thinner outer wall outward, bowing the pair of guard cells apart.' },
            { text: 'Guard cells dry out and shrink back from the hole', why: 'Losing water makes guard cells flaccid and collapses the pore shut.' },
            { text: 'Wind blows the pore open mechanically', why: 'Stomatal opening is controlled physiologically by guard-cell turgor, not pushed open by wind.' },
          ],
        },
        {
          q: 'Under severe soil drought on a hot sunny afternoon, why does a plant’s photosynthesis rate also drop?',
          options: [
            { text: 'Closing stomata to save water also restricts CO₂ from entering the leaf', right: true, why: 'Water vapor exits and CO₂ enters through the very same stomatal pores.' },
            { text: 'Sunlight stops reaching chloroplasts during drought', why: 'Sunlight still hits the leaf, but closed stomata starve the mesophyll of CO₂.' },
            { text: 'Roots convert CO₂ into water only at night', why: 'CO₂ enters through leaf stomata, not through roots.' },
          ],
        },
      ],
      id: [
        {
          q: 'Pada simulasi dengan Cahaya 70%, Angin 2,0 m/s, 25 °C, dan Air tanah 80%, bagaimana kenaikan Kelembapan dari 20% ke 80% mengubah laju transpirasi?',
          options: [
            { text: 'Turun menjadi seperempatnya karena (100 − RH) menyusut dari 80% ke 20%', right: true, why: 'Pada suhu dan bukaan stomata tetap, VPD sebanding dengan (1 − RH/100), jadi naik dari 20% ke 80% RH menurunkan transpirasi 4×.' },
            { text: 'Naik empat kali lipat karena udara mengandung lebih banyak air', why: 'Makin banyak uap air di udara justru mengecilkan gradien penguapan.' },
            { text: 'Tetap sama karena stomata masih terbuka di bawah cahaya', why: 'Meski stomata terbuka, uap air sulit keluar ke udara yang hampir jenuh.' },
          ],
        },
        {
          q: 'Apa yang membuat sel penjaga melengkung membuka pori stomata?',
          options: [
            { text: 'Air masuk ke sel penjaga secara osmosis sehingga sel mengembang (turgid)', right: true, why: 'Tekanan turgor mendorong dinding luar yang lebih tipis sehingga sepasang sel penjaga melengkung membuka celah.' },
            { text: 'Sel penjaga mengering lalu menyusut menjauhi lubang', why: 'Kehilangan air membuat sel penjaga lembek (flasid) dan justru menutup celah stomata.' },
            { text: 'Angin meniup lubang stomata hingga terbuka', why: 'Bukaan stomata diatur secara fisiologis oleh tekanan turgor sel penjaga, bukan dorongan angin.' },
          ],
        },
        {
          q: 'Saat kekeringan tanah parah di siang hari terik, mengapa laju fotosintesis tumbuhan ikut turun?',
          options: [
            { text: 'Menutup stomata untuk menghemat air juga membatasi masuknya CO₂ ke dalam daun', right: true, why: 'Uap air keluar dan CO₂ masuk melewati pori stomata yang sama.' },
            { text: 'Cahaya matahari tidak lagi mencapai kloroplas saat kering', why: 'Cahaya tetap mengenai daun, tetapi stomata yang menutup membatasi pasokan CO₂.' },
            { text: 'Akar hanya mengubah CO₂ menjadi air di malam hari', why: 'CO₂ masuk melalui stomata daun, bukan lewat akar.' },
          ],
        },
      ],
    },
    teacher: {
      en: {
        goal: 'Students investigate environmental and physiological controls on transpiration using a bubble potometer paired with live guard cells.',
        time: '40 minutes: 5 min intro, 25 min humidity & drought lab, 10 min water-vs-CO₂ discussion.',
        before: ['Link back to the stomata slide in Microscope Simulator so students picture real guard cells.', 'Have students record their humidity prediction before changing sliders.'],
        during: ['Verify students change only Humidity while recording the five lab rows.', 'Draw attention to the VPD readout and ask why 20% → 80% RH produces an exact 4× drop.'],
        after: ['Discuss the biological dilemma: open stomata feed photosynthesis with CO₂ but risk dehydration under drought.'],
        answers: ['Prediction: Slower — high humidity shrinks the water-vapor gradient (VPD).', 'Task 1: At 0% light stomata nearly close (~6%) and rate plunges; at 100% light aperture nears 82% and rate jumps.', 'Task 2: Wind thins the humid boundary layer around the leaf, raising rate from ~11 to ~28 mm³/min.', 'Task 3: At 5% soil water guard cells turn flaccid and shut (~13% aperture), slashing water loss.'],
        listen: '“Humidity makes stomata close.” Clarify that high humidity slows evaporation physically (lower VPD) even while guard cells stay open.',
        oneDevice: 'Project the potometer and challenge groups to predict which single slider change will cut transpiration most sharply.',
      },
      id: {
        goal: 'Siswa menyelidiki faktor lingkungan dan fisiologis yang mengatur transpirasi memakai potometer gelembung dan animasi sel penjaga.',
        time: '40 menit: 5 menit pengantar, 25 menit lab kelembapan & kekeringan, 10 menit diskusi kompromi air–CO₂.',
        before: ['Kaitkan dengan preparat stomata di Simulator Mikroskop agar siswa membayangkan sel penjaga nyata.', 'Minta siswa menulis prediksi kelembapan sebelum menggeser slider.'],
        during: ['Pastikan siswa hanya mengubah Kelembapan saat mencatat lima baris lab.', 'Soroti angka VPD dan tanyakan mengapa 20% → 80% RH memberi penurunan tepat 4×.'],
        after: ['Diskusikan dilema biologis: stomata terbuka memasukkan CO₂ untuk fotosintesis tetapi berisiko dehidrasi saat kekeringan.'],
        answers: ['Prediksi: Lebih lambat — kelembapan tinggi mengecilkan gradien uap air (VPD).', 'Tugas 1: Pada cahaya 0% stomata hampir menutup (~6%) dan laju turun tajam; pada 100% bukaan naik dan laju melonjak.', 'Tugas 2: Angin menipiskan lapisan udara lembap di sekitar daun sehingga laju naik dari ~11 ke ~28 mm³/menit.', 'Tugas 3: Pada air tanah 5% sel penjaga lembek dan menutup (~13%), menekan kehilangan air.'],
        listen: '“Kelembapan membuat stomata menutup.” Jelaskan bahwa kelembapan tinggi memperlambat penguapan secara fisika (VPD turun) meski stomata tetap terbuka.',
        oneDevice: 'Proyeksikan potometer dan tantang kelompok menebak perubahan satu slider mana yang paling tajam menurunkan transpirasi.',
      },
    },
  },
};
