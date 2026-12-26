export default {
  objectives: {
    en: [
      'Identify characteristic flame colours produced by alkali, alkaline-earth, and copper cations (Li⁺, Na⁺, K⁺, Ca²⁺, Sr²⁺, Ba²⁺, Cu²⁺).',
      'Explain how thermal excitation lifts electrons to higher energy levels and how their return emits photons of specific wavelengths.',
      'Use cobalt-blue glass to filter intense sodium 589 nm glare and uncover potassium’s faint lilac emission.',
    ],
    id: [
      'Mengenali warna nyala khas kation logam alkali, alkali tanah, dan tembaga (Li⁺, Na⁺, K⁺, Ca²⁺, Sr²⁺, Ba²⁺, Cu²⁺).',
      'Menjelaskan bagaimana panas mengeksitasi elektron ke tingkat energi lebih tinggi lalu saat kembali memancarkan foton berpanjang gelombang khas.',
      'Menggunakan kaca biru kobalt untuk menyaring kilau kuning natrium 589 nm dan menyingkap warna ungu kalium.',
    ],
  },
  tryThis: {
    en: [
      'Compare Sodium chloride (NaCl, 589 nm yellow) with Potassium chloride (KCl, lilac). Now click Test Na⁺ + K⁺ trick.',
      'On NaCl + KCl, toggle Cobalt-blue glass ON and watch the 589 nm yellow line vanish while K⁺ lilac shines through!',
      'Test Mystery Salts 1, 2, and 3 and match both colour and peak wavelength (nm) against your reference salts.',
    ],
    id: [
      'Bandingkan Natrium klorida (NaCl, kuning 589 nm) dengan Kalium klorida (KCl, ungu muda). Lalu tekan Uji trik Na⁺ + K⁺.',
      'Pada campuran NaCl + KCl, aktifkan kaca biru kobalt dan amati garis kuning 589 nm menghilang sementara ungu K⁺ muncul jelas!',
      'Uji Garam Misteri 1, 2, dan 3 lalu cocokkan warna nyala serta panjang gelombang puncak (nm) dengan garam acuan.',
    ],
  },
  learn: {
    background: {
      en: [
        'When a metal salt is heated in a roaring blue Bunsen flame, thermal energy kicks valence electrons inside the vaporized metal atoms up to higher, unstable energy levels (excited states). Within billionths of a second, those electrons drop back to lower energy levels and release the exact energy gap ΔE as a photon of light (E = hc / λ).',
        'Because every element has its own unique ladder of quantized electron energy levels, each metal cation radiates a signature combination of wavelengths — giving Sodium its intense 589 nm golden yellow, Lithium a crimson 671 nm red, Barium an apple-green 524 nm glow, and Copper(II) a bright blue-green flame. Chloride salts are chosen because they volatilize easily and Cl⁻ contributes no visible colour.',
        'In real labs, trace Sodium contamination is almost everywhere and its 589 nm emission is so bright that it completely hides Potassium’s pale lilac flame. Viewing the flame through cobalt-blue glass solves this: cobalt glass strongly absorbs yellow-orange wavelengths around 589 nm while transmitting violet and red light, revealing K⁺ clearly.',
      ],
      id: [
        'Saat garam logam dipanaskan dalam nyala api Bunsen biru, energi panas mendorong elektron valensi atom logam yang menguap naik ke tingkat energi lebih tinggi (keadaan tereksitasi). Dalam sepersekian miliar detik, elektron itu jatuh kembali ke tingkat energi lebih rendah sambil memancarkan selisih energi ΔE sebagai foton cahaya (E = hc / λ).',
        'Karena setiap unsur memiliki tangga tingkat energi elektron terkuantisasi yang unik, tiap kation logam memancarkan kombinasi panjang gelombang khas — membuat Natrium kuning keemasan 589 nm, Litium merah karmin 671 nm, Barium hijau apel 524 nm, dan Tembaga(II) biru kehijauan. Garam klorida dipilih karena mudah menguap dan Cl⁻ tidak memancarkan warna tampak.',
        'Di laboratorium nyata, jejak Natrium ada di mana-mana dan pancaran 589 nm-nya begitu terang hingga menutupi nyala ungu pucat milik Kalium. Mengamati nyala lewat kaca biru kobalt mengatasi hal ini: kaca kobalt menyerap kuat cahaya kuning sekitar 589 nm sambil meneruskan cahaya ungu, sehingga K⁺ tampak jelas.',
      ],
    },
    figure: {
      caption: {
        en: 'Heat excites an electron to a higher energy level; when it drops back down, it emits a photon whose wavelength λ determines the metal’s signature flame colour.',
        id: 'Panas mengeksitasi elektron ke tingkat energi lebih tinggi; saat turun kembali, elektron memancarkan foton dengan panjang gelombang λ yang menentukan warna nyala khas logam.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `<svg viewBox="0 0 400 175" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11" fill="#e4efff" role="img" aria-label="${L('Electron excitation by Bunsen heat and photon emission giving flame color', 'Eksitasi elektron oleh panas Bunsen dan pemancaran foton penghasil warna nyala')}"><rect width="400" height="175" rx="12" fill="#0f2238"/><line x1="34" y1="128" x2="188" y2="128" stroke="#64748b" stroke-width="2"/><line x1="34" y1="54" x2="188" y2="54" stroke="#6ddaff" stroke-width="2" stroke-dasharray="5 4"/><text x="34" y="144" fill="#94a3b8">${L('Ground state (E₁)', 'Keadaan dasar (E₁)')}</text><text x="34" y="46" fill="#6ddaff">${L('Excited state (E₂)', 'Tereksitasi (E₂)')}</text><line x1="76" y1="124" x2="76" y2="60" stroke="#f97316" stroke-width="2.5"/><polygon points="76,54 71,65 81,65" fill="#f97316"/><text x="76" y="96" text-anchor="end" dx="-6" fill="#f97316" font-weight="700">${L('Heat', 'Panas')}</text><line x1="142" y1="58" x2="142" y2="122" stroke="#fde047" stroke-width="2.5"/><polygon points="142,128 137,117 147,117" fill="#fde047"/><text x="150" y="96" fill="#fde047" font-weight="700">ΔE = hc/λ</text><rect x="220" y="24" width="162" height="126" rx="8" fill="#162c46" stroke="#334155"/><text x="301" y="42" text-anchor="middle" font-weight="700" fill="#cbd5e1">${L('Signature Flames', 'Warna Nyala Khas')}</text><circle cx="242" cy="64" r="7" fill="#e11d48"/><text x="256" y="68">Li⁺ · 671 nm</text><circle cx="242" cy="86" r="7" fill="#f59e0b"/><text x="256" y="90">Na⁺ · 589 nm</text><circle cx="242" cy="108" r="7" fill="#84cc16"/><text x="256" y="112">Ba²⁺ · 524 nm</text><circle cx="242" cy="130" r="7" fill="#14b8a6"/><text x="256" y="134">Cu²⁺ · 510 nm</text></svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Flame colours come from quantized electron transitions in metal ions, not from the chloride anion (Cl⁻).',
        'Rinsing the nichrome wire in HCl and burning off residue prevents leftover Na⁺ from contaminating the next sample.',
        'Cobalt-blue glass absorbs intense 589 nm sodium yellow so potassium’s lilac colour can be observed.',
        'The same metal-salt chemistry creates the vivid reds, greens, blues, and golds in fireworks.',
      ],
      id: [
        'Warna nyala berasal dari transisi elektron terkuantisasi pada ion logam, bukan dari anion klorida (Cl⁻).',
        'Membilas kawat nikrom dengan HCl dan memijarkannya mencegah sisa Na⁺ mencemari sampel berikutnya.',
        'Kaca biru kobalt menyerap kilau kuning natrium 589 nm sehingga warna ungu kalium dapat terlihat.',
        'Prinsip kimia garam logam yang sama menghasilkan warna merah, hijau, biru, dan emas pada kembang api.',
      ],
    },
    vocabulary: {
      en: [
        ['Excited state', 'A higher, temporary energy level reached when an electron absorbs heat or light energy.'],
        ['Emission spectrum', 'The set of discrete wavelengths of light released when excited electrons return to lower energy levels.'],
        ['Nichrome wire', 'A heat-resistant nickel-chromium alloy wire that glows cleanly without adding bright flame colour of its own.'],
        ['Cobalt-blue glass', 'A blue optical filter containing cobalt ions that absorbs yellow 589 nm sodium light.'],
      ],
      id: [
        ['Keadaan tereksitasi', 'Tingkat energi lebih tinggi dan sementara saat elektron menyerap energi panas atau cahaya.'],
        ['Spektrum emisi', 'Deretan panjang gelombang cahaya diskrit yang dipancarkan saat elektron tereksitasi turun kembali ke tingkat energi lebih rendah.'],
        ['Kawat nikrom', 'Kawat paduan nikel-krom tahan panas yang tidak menghasilkan warna nyala kuat sendiri.'],
        ['Kaca biru kobalt', 'Filter optik biru mengandung ion kobalt yang menyerap kuat cahaya kuning natrium 589 nm.'],
      ],
    },
    misconceptions: {
      en: [
        ['The flame turns colored because the metal salt is burning into ash.', 'The colour comes from excited electrons dropping back to lower energy levels and emitting photons, not ordinary combustion smoke.'],
        ['Sodium and potassium look completely different even when mixed together.', 'Even tiny traces of Na⁺ produce blinding 589 nm yellow light that overwhelms K⁺ unless viewed through cobalt-blue glass.'],
      ],
      id: [
        ['Nyala berubah warna karena garam logam terbakar menjadi abu.', 'Warna berasal dari elektron tereksitasi yang turun kembali ke tingkat energi rendah sambil memancarkan foton, bukan asap pembakaran biasa.'],
        ['Natrium dan kalium tetap mudah dibedakan saat tercampur.', 'Bahkan sedikit kontaminasi Na⁺ menghasilkan kuning 589 nm yang sangat menyilaukan hingga menutupi K⁺ kecuali dilihat lewat kaca biru kobalt.'],
      ],
    },
    realWorld: {
      en: [
        'Fireworks manufacturers pack Strontium salts for red bursts, Barium for green, Copper for blue-green, and Sodium for bright gold.',
        'Yellow highway streetlamps use low-pressure sodium vapor emitting the exact same 589 nm D-line.',
        'Analytical laboratories use Flame Atomic Emission Spectroscopy (FAES) to measure Na⁺ and K⁺ concentrations in blood serum and drinking water.',
      ],
      id: [
        'Pembuat kembang api memakai garam Stronsium untuk warna merah, Barium untuk hijau, Tembaga untuk biru-hijau, dan Natrium untuk kuning emas.',
        'Lampu jalan raya berwarna kuning memakai uap natrium bertekanan rendah yang memancarkan garis D 589 nm yang persis sama.',
        'Laboratorium analitik memakai spektroskopi emisi nyala untuk mengukur kadar ion Na⁺ dan K⁺ dalam serum darah serta air minum.',
      ],
    },
    questions: {
      en: [
        { q: 'Why do LiCl and Li₂CO₃ produce the same crimson flame colour?', a: 'Because the visible emission comes from the Li⁺ metal cation, not the Cl⁻ or CO₃²⁻ anion.' },
        { q: 'Which metal cations correspond to Mystery Salts 1, 2, and 3 in the lab?', a: 'Mystery 1 is Cu²⁺ (blue-green, 510 nm), Mystery 2 is Li⁺ (crimson red, 671 nm), and Mystery 3 is Ba²⁺ (apple green, 524 nm).' },
      ],
      id: [
        { q: 'Mengapa LiCl dan Li₂CO₃ sama-sama menghasilkan nyala merah karmin?', a: 'Karena cahaya tampak dipancarkan oleh kation logam Li⁺, bukan oleh anion Cl⁻ maupun CO₃²⁻.' },
        { q: 'Kation logam apa yang sesuai dengan Garam Misteri 1, 2, dan 3 di simulasi?', a: 'Misteri 1 adalah Cu²⁺ (biru-hijau, 510 nm), Misteri 2 adalah Li⁺ (merah karmin, 671 nm), dan Misteri 3 adalah Ba²⁺ (hijau apel, 524 nm).' },
      ],
    },
    quiz: {
      en: [
        {
          q: 'Which metal cation produces a vivid blue-green flame with a peak near 510 nm?',
          options: [
            { text: 'Na⁺ (Sodium)', why: 'Sodium produces intense golden yellow at 589 nm.' },
            { text: 'Cu²⁺ (Copper(II))', right: true, why: 'Copper(II) chloride emits bright blue-green light around 510–522 nm.' },
            { text: 'Li⁺ (Lithium)', why: 'Lithium emits crimson red at 671 nm.' },
          ],
        },
        {
          q: 'Why do chemists view a mixed NaCl + KCl flame through cobalt-blue glass?',
          options: [
            { text: 'To absorb bright 589 nm sodium yellow so potassium’s lilac flame becomes visible', right: true, why: 'Cobalt glass blocks yellow-orange light around 589 nm while transmitting violet light from K⁺.' },
            { text: 'To cool the Bunsen burner down', why: 'The glass is held in front of your eye as an optical filter, not placed inside the burner.' },
            { text: 'To turn sodium into potassium', why: 'Optical filters only block certain wavelengths of light; they do not change elements.' },
          ],
        },
        {
          q: 'What actually causes a metal salt to emit light of a specific colour in a hot flame?',
          options: [
            { text: 'Excited electrons dropping back to lower energy levels and releasing photons of energy ΔE', right: true, why: 'Each element’s unique electron energy gaps ΔE = hc/λ produce its signature flame wavelengths.' },
            { text: 'Chloride anions catching fire', why: 'Chloride ions emit no visible flame colour; metal cations produce the light.' },
            { text: 'The nichrome wire melting', why: 'Nichrome has a very high melting point and acts only as an inert holder.' },
          ],
        },
      ],
      id: [
        {
          q: 'Kation logam mana yang menghasilkan nyala biru kehijauan cerah dengan puncak sekitar 510 nm?',
          options: [
            { text: 'Na⁺ (Natrium)', why: 'Natrium menghasilkan kuning keemasan terang pada 589 nm.' },
            { text: 'Cu²⁺ (Tembaga(II))', right: true, why: 'Tembaga(II) klorida memancarkan cahaya biru kehijauan cerah di sekitar 510–522 nm.' },
            { text: 'Li⁺ (Litium)', why: 'Litium memancarkan merah karmin pada 671 nm.' },
          ],
        },
        {
          q: 'Mengapa ahli kimia mengamati nyala campuran NaCl + KCl melalui kaca biru kobalt?',
          options: [
            { text: 'Untuk menyerap cahaya kuning natrium 589 nm sehingga warna ungu kalium terlihat jelas', right: true, why: 'Kaca kobalt menyaring panjang gelombang kuning sekitar 589 nm sambil meneruskan warna ungu dari K⁺.' },
            { text: 'Untuk mendinginkan api pembakar Bunsen', why: 'Kaca kobalt hanya dipakai sebagai filter optik di depan mata, bukan untuk mendinginkan api.' },
            { text: 'Untuk mengubah natrium menjadi kalium', why: 'Filter optik hanya menyaring panjang gelombang cahaya, tidak mengubah unsur kimia.' },
          ],
        },
        {
          q: 'Apa penyebab sebenarnya garam logam memancarkan warna tertentu di dalam nyala api panas?',
          options: [
            { text: 'Elektron tereksitasi yang turun kembali ke tingkat energi lebih rendah sambil melepas foton berenergi ΔE', right: true, why: 'Selisih tingkat energi elektron khas tiap unsur (ΔE = hc/λ) menentukan panjang gelombang nyalanya.' },
            { text: 'Ion klorida yang terbakar', why: 'Ion klorida tidak memancarkan warna tampak; kation logam lah sumber warnanya.' },
            { text: 'Kawat nikrom yang meleleh', why: 'Kawat nikrom bertitik leleh tinggi dan hanya berfungsi sebagai pegangan lembam.' },
          ],
        },
      ],
    },
    teacher: {
      en: {
        goal: 'Students connect observable metal-salt flame colours and discrete spectral wavelengths to quantized electron energy levels — without open-flame lab hazards.',
        time: '35 minutes: 5 min prediction, 20 min reference table + cobalt-glass demo + 3 mystery salts, 10 min fireworks & atomic-spectra tie-in.',
        before: ['Ask students why a NaCl + KCl mixture looks purely yellow and how a coloured glass filter could possibly reveal a hidden element.'],
        during: ['Have students compare Li⁺ (671 nm crimson) vs Sr²⁺ (650 nm scarlet + 461 nm blue line) on the spectrum strip to see why spectroscopes beat naked-eye judgement alone.', 'Have pairs test Mystery Salts 1, 2, and 3 and record both colour and peak nm.'],
        after: ['Connect the discrete bright lines on the spectrum bar to the Atomic Emission Spectra sim and fireworks chemistry.'],
        answers: ['NaCl + KCl without cobalt glass: bright yellow (589 nm Na⁺ masks K⁺); with cobalt glass: lilac violet (K⁺ 404 nm visible).', 'Mystery 1 = Cu²⁺ (blue-green, 510 nm); Mystery 2 = Li⁺ (crimson, 671 nm); Mystery 3 = Ba²⁺ (apple green, 524 nm).'],
        listen: '“The chloride makes it green.” Point out that all seven salts in the dropdown are chlorides (LiCl, NaCl, KCl, CaCl₂, SrCl₂, BaCl₂, CuCl₂) yet every one gives a different flame colour — proving the metal cation is responsible.',
        oneDevice: 'Project Mystery Salt 1, 2, and 3 one by one, then toggle Cobalt glass on NaCl + KCl so the entire class sees the 589 nm line drop out live.',
      },
      id: {
        goal: 'Siswa menghubungkan warna nyala garam logam dan garis spektrum diskrit dengan tingkat energi elektron terkuantisasi tanpa risiko api terbuka.',
        time: '35 menit: 5 menit prediksi, 20 menit tabel acuan + trik kaca kobalt + 3 garam misteri, 10 menit kaitan kembang api & spektrum atom.',
        before: ['Tanyakan mengapa campuran NaCl + KCl tampak kuning polos dan bagaimana filter kaca berwarna dapat menyingkap unsur tersembunyi.'],
        during: ['Ajak siswa membandingkan Li⁺ (671 nm) dan Sr²⁺ (650 nm + garis biru 461 nm) pada pita spektrum untuk memahami mengapa spektroskop lebih akurat daripada mata telanjang.', 'Minta siswa menguji Garam Misteri 1, 2, dan 3 lalu mencatat warna serta puncak nm-nya.'],
        after: ['Hubungkan garis terang diskrit pada pita spektrum dengan simulasi Spektrum Emisi Atom dan kimia kembang api.'],
        answers: ['NaCl + KCl tanpa kaca kobalt: kuning terang (Na⁺ 589 nm menutupi K⁺); dengan kaca kobalt: ungu lilac (K⁺ 404 nm tampak jelas).', 'Misteri 1 = Cu²⁺ (biru-hijau, 510 nm); Misteri 2 = Li⁺ (merah karmin, 671 nm); Misteri 3 = Ba²⁺ (hijau apel, 524 nm).'],
        listen: '“Klorida yang membuatnya hijau.” Tunjukkan bahwa ketujuh garam semuanya klorida (LiCl, NaCl, KCl, CaCl₂, SrCl₂, BaCl₂, CuCl₂) tetapi warnanya berbeda semua — bukti bahwa kation logam lah penyebabnya.',
        oneDevice: 'Proyeksikan Garam Misteri 1, 2, dan 3 satu per satu, lalu nyalakan kaca kobalt pada NaCl + KCl agar seluruh kelas melihat garis 589 nm meredup langsung.',
      },
    },
  },
};
