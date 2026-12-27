// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Read pressure from a barometer and from isobars.',
      'Show with measurements that wind is stronger where isobars lie closer together.',
      'Explain how the turning Earth changes the direction of the wind, north and south of the equator.',
      'Find the centre of a hidden low with as few measurements as possible.',
    ],
    id: [
      'Membaca tekanan dari barometer dan dari isobar.',
      'Menunjukkan dengan pengukuran bahwa angin lebih kencang di tempat isobar lebih rapat.',
      'Menjelaskan bagaimana Bumi yang berputar mengubah arah angin, di utara dan di selatan khatulistiwa.',
      'Menemukan pusat tekanan rendah yang tersembunyi dengan pengukuran sesedikit mungkin.',
    ],
  },
  tryThis: {
    en: [
      'Latitude 0: move the two centres from 900 to 600 km apart. What happens to the isobars and to the wind on the ship?',
      'Change the latitude from 0 to 60, then to −60. Which way does the wind turn each time?',
      'Choose hidden storm 1. Drag the ship until the barometer shows its lowest value. Where is that?',
    ],
    id: [
      'Lintang 0: dekatkan kedua pusat dari 900 ke 600 km. Apa yang terjadi pada isobar dan pada angin di kapal?',
      'Ubah lintang dari 0 ke 60, lalu ke −60. Ke arah mana angin berbelok setiap kali?',
      'Pilih badai tersembunyi 1. Geser kapal sampai barometer menunjukkan nilai terendahnya. Di mana itu?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'Air has weight. The whole column of air above one square metre of ground weighs about ten tonnes, and that weight pressing down is air pressure. At sea level it averages about 1013 hectopascals (hPa), but it is never exactly the same everywhere: where air is warm and rising, less air presses down and the pressure is a little lower; where air is cool and sinking, the pressure is a little higher. A barometer measures the pressure at one place, and a weather map joins places with equal pressure using lines called isobars.',
        'The map in the sim is 1500 km wide. A high adds pressure around itself and a low takes pressure away, like a round hill and a round hollow. Isobars are drawn every 2 hPa, so where the pressure changes quickly the lines crowd together. The difference in pressure pushes the air from high to low. The closer the isobars, the stronger the push and the stronger the wind. Move the two centres closer together and measure it with the ship.',
        'The Earth turns below the moving air. Seen from the ground, the wind is therefore deflected: to the right in the northern hemisphere and to the left in the southern hemisphere. This is the Coriolis effect. It is zero at the equator and grows towards the poles. High above the ground the wind blows almost along the isobars. Near the ground friction slows the wind down, so the push of the pressure wins a little and the air crosses the isobars towards the low. The sim balances these three: push, turning and friction. That is why air spirals anticlockwise into a low in the north and clockwise in the south.',
        'Near a low, air flows together and has to go somewhere: it rises, cools, and its water vapour condenses into cloud and rain. The white patches in the sim show where this happens. Near a high, air sinks and warms, clouds dissolve and the sky is clear. A front is the border between cold and warm air. A cold front (blue triangles on a weather map) brings tall clouds and heavy showers, then cooler, clearer air. A warm front (red half-circles) brings wide sheets of cloud and steady light rain, then milder air. The sim shows no fronts. It also ignores temperature, moisture, mountains and the sea, and nothing changes with time. In Indonesia, close to the equator, pressure differs little from place to place, and much rain comes from local showers and the monsoon rather than from such lows.',
      ],
      id: [
        'Udara memiliki berat. Seluruh kolom udara di atas satu meter persegi tanah beratnya sekitar sepuluh ton, dan berat yang menekan ke bawah itulah yang disebut tekanan udara. Di permukaan laut rata-ratanya sekitar 1013 hektopascal (hPa), tetapi nilainya tidak pernah sama persis di semua tempat: di tempat udara hangat dan naik, udara yang menekan lebih sedikit sehingga tekanannya sedikit lebih rendah; di tempat udara sejuk dan turun, tekanannya sedikit lebih tinggi. Barometer mengukur tekanan di satu tempat, dan peta cuaca menghubungkan tempat-tempat bertekanan sama dengan garis yang disebut isobar.',
        'Peta dalam simulasi ini lebarnya 1500 km. Pusat tinggi menambah tekanan di sekitarnya dan pusat rendah mengurangi tekanan, seperti bukit bundar dan cekungan bundar. Isobar digambar setiap 2 hPa, sehingga di tempat tekanan berubah cepat garis-garisnya berdesakan. Selisih tekanan mendorong udara dari tinggi ke rendah. Makin rapat isobarnya, makin kuat dorongannya dan makin kencang anginnya. Dekatkan kedua pusat dan ukur dengan kapal.',
        'Bumi berputar di bawah udara yang bergerak. Karena itu, dilihat dari permukaan, angin dibelokkan: ke kanan di belahan bumi utara dan ke kiri di belahan bumi selatan. Inilah efek Coriolis. Efek ini nol di khatulistiwa dan bertambah ke arah kutub. Jauh di atas permukaan, angin bertiup hampir sejajar isobar. Di dekat permukaan, gesekan memperlambat angin, sehingga dorongan tekanan sedikit menang dan udara memotong isobar ke arah pusat rendah. Simulasi ini menyeimbangkan ketiganya: dorongan, putaran, dan gesekan. Itulah sebabnya udara berpusar masuk ke pusat rendah berlawanan arah jarum jam di utara dan searah jarum jam di selatan.',
        'Di dekat pusat rendah, udara berkumpul dan harus pergi ke suatu tempat: udara naik, mendingin, dan uap airnya mengembun menjadi awan dan hujan. Bercak putih dalam simulasi menunjukkan tempatnya. Di dekat pusat tinggi, udara turun dan menghangat, awan menghilang dan langit cerah. Front adalah batas antara udara dingin dan udara hangat. Front dingin (segitiga biru di peta cuaca) membawa awan tinggi dan hujan deras, lalu udara lebih sejuk dan cerah. Front hangat (setengah lingkaran merah) membawa lapisan awan luas dan hujan ringan terus-menerus, lalu udara lebih hangat. Simulasi ini tidak menampilkan front. Simulasi ini juga mengabaikan suhu, kelembapan, gunung, dan laut, dan tidak ada yang berubah terhadap waktu. Di Indonesia, yang dekat khatulistiwa, tekanan hanya sedikit berbeda dari satu tempat ke tempat lain, dan banyak hujan berasal dari hujan lokal dan monsun, bukan dari pusat rendah seperti ini.',
      ],
    },
    figure: {
      caption: {
        en: 'Isobars around a high (H) and a low (L). Air flows from high to low pressure, fastest where the isobars are closest. With the Coriolis effect (northern hemisphere) the wind is bent to the right, so it spirals anticlockwise into the low.',
        id: 'Isobar di sekitar pusat tinggi (H) dan pusat rendah (L). Udara mengalir dari tekanan tinggi ke rendah, paling kencang di tempat isobar paling rapat. Dengan efek Coriolis (belahan utara) angin dibelokkan ke kanan, sehingga berpusar berlawanan arah jarum jam ke dalam pusat rendah.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Isobars and wind between a high and a low', 'Isobar dan angin antara pusat tinggi dan rendah')}">
  <style>text{font:12px system-ui,sans-serif;fill:currentColor}.m{fill:none;stroke:currentColor;stroke-width:1.2;opacity:.45}.f{stroke-width:2.2;fill:none}.s{font-size:10px}</style>
  <rect x="6" y="6" width="348" height="196" rx="6" class="m"/>
  <ellipse cx="92" cy="104" rx="28" ry="22" fill="none" stroke="#ef4444" stroke-width="1.6"/>
  <ellipse cx="92" cy="104" rx="56" ry="44" fill="none" stroke="#ef4444" stroke-width="1.6" opacity=".7"/>
  <ellipse cx="92" cy="104" rx="84" ry="66" fill="none" stroke="#ef4444" stroke-width="1.6" opacity=".4"/>
  <text x="92" y="109" text-anchor="middle" font-weight="700" fill="#ef4444">H</text>
  <text x="92" y="78" text-anchor="middle" class="s" fill="#ef4444">1025</text>
  <text x="92" y="56" text-anchor="middle" class="s" fill="#ef4444">1021</text>
  <text x="92" y="34" text-anchor="middle" class="s" fill="#ef4444">1017</text>
  <ellipse cx="274" cy="112" rx="18" ry="14" fill="none" stroke="#3b82f6" stroke-width="1.6"/>
  <ellipse cx="274" cy="112" rx="36" ry="28" fill="none" stroke="#3b82f6" stroke-width="1.6" opacity=".7"/>
  <ellipse cx="274" cy="112" rx="54" ry="42" fill="none" stroke="#3b82f6" stroke-width="1.6" opacity=".4"/>
  <text x="274" y="117" text-anchor="middle" font-weight="700" fill="#3b82f6">L</text>
  <text x="274" y="94" text-anchor="middle" class="s" fill="#3b82f6">997</text>
  <text x="274" y="80" text-anchor="middle" class="s" fill="#3b82f6">1001</text>
  <text x="274" y="66" text-anchor="middle" class="s" fill="#3b82f6">1005</text>
  <line x1="150" y1="104" x2="212" y2="110" class="f" stroke="#10b981" marker-end="url(#a)"/>
  <text x="140" y="96" class="s" fill="#10b981">${L('wind: high to low', 'angin: tinggi ke rendah')}</text>
  <path d="M150 128 Q190 128 226 150" class="f" stroke="#8b5cf6" stroke-dasharray="5 3" marker-end="url(#a)"/>
  <text x="128" y="166" class="s" fill="#8b5cf6">${L('with Coriolis: bent right (N)', 'dengan Coriolis: belok kanan (U)')}</text>
  <path d="M296 150 A30 30 0 1 1 250 150" fill="none" stroke="#8b5cf6" stroke-width="1.6" marker-end="url(#a)"/>
  <path d="M286 52 q-6 -12 6 -14 q4 -10 14 -5 q12 -3 12 8 q6 6 -4 11 z" fill="#8b5cf6" opacity=".55"/>
  <text x="318" y="66" class="s">${L('rising air, cloud, rain', 'udara naik, awan, hujan')}</text>
  <text x="60" y="188" class="s" fill="#ef4444">${L('sinking air, clear sky', 'udara turun, langit cerah')}</text>
  <text x="180" y="226" text-anchor="middle" class="s">${L('isobars close together = strong wind', 'isobar rapat = angin kencang')}</text>
  <defs><marker id="a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Air pressure is the weight of the air above you; at sea level it is about 1013 hPa and varies from place to place by a few tens of hPa.',
        'Isobars join places with equal pressure; where they crowd together the pressure changes steeply and the wind is strong.',
        'Wind flows from high pressure to low pressure, but the spinning Earth bends it: right in the northern hemisphere, left in the southern.',
        'Air rises at a low, making clouds and rain; air sinks at a high, giving clear skies.',
        'A front is the boundary between two air masses; a cold front brings heavy showers then cooler air, a warm front brings steady rain then milder air.',
      ],
      id: [
        'Tekanan udara adalah berat udara di atas kita; di permukaan laut sekitar 1013 hPa dan berbeda beberapa puluh hPa dari satu tempat ke tempat lain.',
        'Isobar menghubungkan tempat-tempat bertekanan sama; di tempat isobar berdesakan, tekanan berubah curam dan angin kencang.',
        'Angin mengalir dari tekanan tinggi ke tekanan rendah, tetapi Bumi yang berputar membelokkannya: ke kanan di belahan utara, ke kiri di belahan selatan.',
        'Udara naik di pusat rendah dan membentuk awan serta hujan; udara turun di pusat tinggi dan memberi langit cerah.',
        'Front adalah batas antara dua massa udara; front dingin membawa hujan deras lalu udara sejuk, front hangat membawa hujan ringan terus-menerus lalu udara lebih hangat.',
      ],
    },
    vocabulary: {
      en: [
        ['Air pressure', 'The push of the air on a surface, caused by the weight of the air above it. Measured in hectopascals (hPa).'],
        ['Barometer', 'An instrument that measures air pressure. Falling pressure often means rain is coming; rising pressure means clearing weather.'],
        ['Isobar', 'A line on a weather map joining places that have the same air pressure.'],
        ['Pressure gradient', 'How quickly pressure changes with distance. A steep gradient (close isobars) drives a strong wind.'],
        ['High (anticyclone)', 'A region where pressure is higher than its surroundings; air sinks and spreads outward, usually bringing clear, settled weather.'],
        ['Low (depression)', 'A region where pressure is lower than its surroundings; air flows in and rises, usually bringing clouds and rain.'],
        ['Coriolis effect', 'The apparent sideways bending of moving air (or water) caused by the Earth\'s rotation.'],
        ['Front', 'The boundary where a cold air mass and a warm air mass meet. Clouds and rain form along it.'],
      ],
      id: [
        ['Tekanan udara', 'Dorongan udara pada suatu permukaan, yang disebabkan oleh berat udara di atasnya. Diukur dalam hektopascal (hPa).'],
        ['Barometer', 'Alat untuk mengukur tekanan udara. Tekanan yang turun sering berarti hujan akan datang; tekanan naik berarti cuaca akan cerah.'],
        ['Isobar', 'Garis pada peta cuaca yang menghubungkan tempat-tempat dengan tekanan udara yang sama.'],
        ['Gradien tekanan', 'Seberapa cepat tekanan berubah terhadap jarak. Gradien curam (isobar rapat) menghasilkan angin kencang.'],
        ['Pusat tekanan tinggi (antisiklon)', 'Daerah dengan tekanan lebih tinggi daripada sekitarnya; udara turun dan menyebar ke luar, biasanya membawa cuaca cerah dan tenang.'],
        ['Pusat tekanan rendah (depresi)', 'Daerah dengan tekanan lebih rendah daripada sekitarnya; udara mengalir masuk dan naik, biasanya membawa awan dan hujan.'],
        ['Efek Coriolis', 'Pembelokan udara (atau air) yang bergerak ke samping, yang tampak terjadi karena rotasi Bumi.'],
        ['Front', 'Batas tempat massa udara dingin dan massa udara hangat bertemu. Awan dan hujan terbentuk di sepanjangnya.'],
      ],
    },
    misconceptions: {
      en: [
        ['Air is weightless, so it cannot press on anything.', 'Air has mass. The column of air above one square metre weighs about ten tonnes; we do not feel it because it presses equally from all sides and our bodies push back.'],
        ['High pressure means bad weather, because the air is "pressing down" hard.', 'It is the opposite. In a high, air sinks and warms, which dries it out and clears the sky. Clouds and rain belong to lows, where air rises and cools.'],
        ['Wind blows in a straight line from the high to the nearest low.', 'Only in the simplest picture. Over hundreds of kilometres the Earth\'s rotation bends the flow, so air actually spirals around highs and lows rather than running straight between them.'],
        ['The Coriolis effect decides which way water swirls down a sink.', 'The effect is far too weak at the scale of a sink; the swirl there is set by how the water was poured. Coriolis matters for air and water moving over hundreds of kilometres for hours.'],
      ],
      id: [
        ['Udara tidak punya berat, jadi tidak bisa menekan apa pun.', 'Udara punya massa. Kolom udara di atas satu meter persegi beratnya sekitar sepuluh ton; kita tidak merasakannya karena tekanan itu datang sama besar dari semua arah dan tubuh kita menekan balik.'],
        ['Tekanan tinggi berarti cuaca buruk, karena udaranya "menekan" kuat ke bawah.', 'Justru kebalikannya. Di pusat tinggi udara turun dan menghangat, sehingga mengering dan langit cerah. Awan dan hujan milik pusat rendah, tempat udara naik dan mendingin.'],
        ['Angin bertiup lurus dari pusat tinggi ke pusat rendah terdekat.', 'Hanya dalam gambaran paling sederhana. Pada jarak ratusan kilometer rotasi Bumi membelokkan aliran, sehingga udara sebenarnya berpusar mengelilingi pusat tinggi dan rendah, bukan mengalir lurus di antara keduanya.'],
        ['Efek Coriolis menentukan arah putaran air di wastafel.', 'Efek itu terlalu lemah pada skala wastafel; putaran di sana ditentukan oleh cara air dituang. Coriolis baru berarti untuk udara dan air yang bergerak ratusan kilometer selama berjam-jam.'],
      ],
    },
    realWorld: {
      en: [
        'Weather maps on TV and in apps use H and L and isobars as in the sim, and add cold fronts with blue triangles and warm fronts with red half-circles.',
        'A tropical cyclone (typhoon or hurricane) is an extremely deep low, down to 900 hPa in the strongest storms, with winds spiralling into it under the Coriolis effect.',
        'Tropical cyclones almost never form within about 5 degrees of the equator, because the Coriolis effect is too weak there to start the spin. This is one reason Indonesia is rarely hit directly.',
        'Many phones and watches contain a tiny barometer; hikers use the falling pressure reading as an early warning of a storm.',
      ],
      id: [
        'Peta cuaca di TV dan aplikasi memakai H dan L serta isobar seperti di simulasi, ditambah front dingin dengan segitiga biru dan front hangat dengan setengah lingkaran merah.',
        'Siklon tropis (topan atau hurikan) adalah pusat rendah yang sangat dalam, sampai 900 hPa pada badai terkuat, dengan angin yang berpusar masuk karena efek Coriolis.',
        'Siklon tropis hampir tidak pernah terbentuk dalam jarak sekitar 5 derajat dari khatulistiwa, karena efek Coriolis di sana terlalu lemah untuk memulai pusaran. Ini salah satu alasan Indonesia jarang diterjang langsung.',
        'Banyak ponsel dan jam tangan berisi barometer kecil; pendaki memakai bacaan tekanan yang turun sebagai peringatan dini akan badai.',
      ],
    },
    questions: {
      en: [
        { q: 'One town measures 1030 hPa, another at the same height 1000 hPa. Which town is more likely to have rain, and why?', a: 'The one with 1000 hPa. Near a low, air flows together and rises. Rising air cools, and its water vapour condenses into cloud and rain. Near a high, air sinks and warms, so the sky usually stays clear.' },
        { q: 'You move the high and the low closer together without changing their pressures. What happens to the wind between them, and why?', a: 'It gets stronger. The difference in pressure is the same, but it now lies over a shorter distance, so the pressure changes more per kilometre. The isobars crowd together and the air is pushed harder. In the lab it grows from 91 km/h at 900 km to 133 km/h at 600 km.' },
        { q: 'At latitude 45 north, which way does the air circle the low? What changes at 45 south, and what at the equator?', a: 'Anticlockwise. Air that flows towards the low is turned to its right, and this makes an anticlockwise spiral. In the south it is turned to the left, so the spiral is clockwise. At the equator nothing turns the wind, and it blows straight in.' },
      ],
      id: [
        { q: 'Sebuah kota mengukur 1030 hPa, kota lain pada ketinggian yang sama 1000 hPa. Kota mana yang lebih mungkin hujan, dan mengapa?', a: 'Kota dengan 1000 hPa. Di dekat pusat rendah, udara berkumpul dan naik. Udara yang naik mendingin, dan uap airnya mengembun menjadi awan dan hujan. Di dekat pusat tinggi, udara turun dan menghangat, sehingga langit biasanya tetap cerah.' },
        { q: 'Kamu mendekatkan pusat tinggi dan rendah tanpa mengubah tekanannya. Apa yang terjadi pada angin di antara keduanya, dan mengapa?', a: 'Anginnya lebih kencang. Selisih tekanannya sama, tetapi kini terjadi pada jarak yang lebih pendek, sehingga tekanan berubah lebih banyak per kilometer. Isobar berdesakan dan udara didorong lebih kuat. Di lab, angin naik dari 91 km/jam pada 900 km menjadi 133 km/jam pada 600 km.' },
        { q: 'Pada lintang 45 utara, ke arah mana udara mengelilingi pusat rendah? Apa yang berubah pada 45 selatan, dan apa di khatulistiwa?', a: 'Berlawanan arah jarum jam. Udara yang mengalir ke pusat rendah dibelokkan ke kanannya, dan ini membentuk pusaran berlawanan arah jarum jam. Di selatan udara dibelokkan ke kiri, sehingga pusarannya searah jarum jam. Di khatulistiwa tidak ada yang membelokkan angin, dan angin bertiup lurus ke dalam.' },
      ],
    },
    quiz: {
      en: [
        { q: 'In the lab at latitude 0, the wind on the ship is 75, 107 and 133 km/h when the centres are 1000, 800 and 600 km apart. The pressures of the centres stay the same. Why does the wind grow?', options: [
          { text: 'The air has a shorter way, so it gets less tired', why: 'Air does not get tired. What counts is how hard it is pushed on the way.' },
          { text: 'The pressure now changes more over each kilometre', why: 'The isobars lie closer together, so the push on the air is stronger.', right: true },
          { text: 'The barometer on the ship falls', why: 'It shows 1013.0 hPa every time. The value itself does not set the wind, its change from place to place does.' },
        ] },
        { q: 'You stand in Europe with the wind at your back. Where, roughly, is the low?', options: [
          { text: 'To my left', why: 'In the north air circles a low anticlockwise, so with the wind at your back the low is on the left, a little ahead.', right: true },
          { text: 'Straight ahead', why: 'That would be true only at the equator, where nothing turns the wind.' },
          { text: 'To my right', why: 'That is true in the southern hemisphere, for example in Australia.' },
        ] },
        { q: 'On a mountain hike the barometer in your watch falls by 5 hPa while you rest at the same place. What is the best conclusion?', options: [
          { text: 'The weather will surely stay fine', why: 'A high brings fine weather, but the pressure is falling, not rising.' },
          { text: 'We have climbed higher', why: 'Pressure does fall as you climb, but you have not moved.' },
          { text: 'A low is probably coming closer: be ready for wind and rain', why: 'At the same height, a fall in pressure means that the air above you is changing.', right: true },
        ] },
      ],
      id: [
        { q: 'Di lab pada lintang 0, angin di kapal 75, 107, dan 133 km/jam ketika jarak kedua pusat 1000, 800, dan 600 km. Tekanan kedua pusat tetap sama. Mengapa anginnya bertambah?', options: [
          { text: 'Jalan udara lebih pendek, sehingga udara kurang lelah', why: 'Udara tidak lelah. Yang penting adalah seberapa kuat udara didorong di sepanjang jalan.' },
          { text: 'Tekanan kini berubah lebih banyak untuk setiap kilometer', why: 'Isobarnya lebih rapat, sehingga dorongan pada udara lebih kuat.', right: true },
          { text: 'Barometer di kapal turun', why: 'Barometer selalu menunjukkan 1013,0 hPa. Bukan nilainya yang menentukan angin, melainkan perubahannya dari tempat ke tempat.' },
        ] },
        { q: 'Kamu berdiri di Eropa dengan angin dari belakang. Kira-kira di mana pusat rendahnya?', options: [
          { text: 'Di sebelah kiriku', why: 'Di utara udara mengelilingi pusat rendah berlawanan arah jarum jam, jadi dengan angin dari belakang, pusat rendah ada di kiri, sedikit di depan.', right: true },
          { text: 'Lurus di depan', why: 'Itu hanya benar di khatulistiwa, tempat tidak ada yang membelokkan angin.' },
          { text: 'Di sebelah kananku', why: 'Itu benar di belahan bumi selatan, misalnya di Australia.' },
        ] },
        { q: 'Saat mendaki gunung, barometer di jam tanganmu turun 5 hPa ketika kamu beristirahat di tempat yang sama. Apa kesimpulan terbaik?', options: [
          { text: 'Cuaca pasti tetap cerah', why: 'Pusat tinggi membawa cuaca cerah, tetapi tekanannya turun, bukan naik.' },
          { text: 'Kita sudah naik lebih tinggi', why: 'Tekanan memang turun saat mendaki, tetapi kamu tidak berpindah.' },
          { text: 'Pusat rendah mungkin mendekat: bersiaplah untuk angin dan hujan', why: 'Pada ketinggian yang sama, turunnya tekanan berarti udara di atasmu sedang berubah.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils explain the strength and direction of wind from measurements and use them to find a hidden storm.',
        time: '80 minutes',
        before: 'Blow up a balloon and let the air out. Where does the air go, and why? What would change if there were many small holes instead of one?',
        during: 'Wind is named after where it comes from. The arrow points to where it goes. Let pupils say both aloud a few times before they fill in the table.',
        after: 'Look at today\'s weather map of BMKG together. Where are the highs and lows? Why are there so few isobars over Indonesia?',
        answers: [
          'Latitude 0, ship in the middle: 1200, 1000, 800 and 600 km apart: 47, 75, 107 and 133 km/h, always from the west (270°), at 1013.0 hPa.',
          '900 km apart: latitude 0, 15, 30 and 60: from 270°, 298°, 320° and 341°, with 91, 85, 73 and 52 km/h. At −30: from 220°. The wind turns right in the north, left in the south, and becomes weaker.',
          'Latitude 30, low only, 200 km from its centre: north of it the wind comes from 47°, west of it from 317°, south from 227°, east from 137°: anticlockwise and inwards. Around a high it goes clockwise and outwards.',
          'White patches lie around the low, because air flows in from all sides and must rise.',
          'Storm 1: 950 and 600 km, 997.0 hPa. Storm 2: 450 and 350 km, 991.0 hPa, south of the equator. Four to six records are enough if you use the wind.',
          'Storm 3: 700 and 750 km, 1005.0 hPa. The wind blows almost straight into it, so it lies near the equator (5° north).',
          'Try this 1: isobars closer, wind from 91 to 133 km/h. Try this 2: right in the north, left in the south. Try this 3: 950 and 600 km.',
        ],
        listen: '“Where the pressure is lowest the wind is strongest.” Ask for the wind exactly in the centre of the low.',
        oneDevice: 'Play it as a hunt: the class chooses the next position of the ship by vote and one pupil marks pressure and wind on a grid on the board.',
      },
      id: {
        goal: 'Siswa menjelaskan kekuatan dan arah angin dari pengukuran dan memakainya untuk menemukan badai tersembunyi.',
        time: '80 menit',
        before: 'Tiup balon dan lepaskan udaranya. Ke mana udara pergi, dan mengapa? Apa yang berubah jika ada banyak lubang kecil, bukan satu?',
        during: 'Angin dinamai menurut asalnya. Panah menunjuk ke arah tujuannya. Minta siswa menyebutkan keduanya beberapa kali sebelum mengisi tabel.',
        after: 'Lihat bersama peta cuaca BMKG hari ini. Di mana pusat tinggi dan rendahnya? Mengapa isobar di atas Indonesia begitu sedikit?',
        answers: [
          'Lintang 0, kapal di tengah: jarak 1200, 1000, 800, dan 600 km: 47, 75, 107, dan 133 km/jam, selalu dari barat (270°), pada 1013,0 hPa.',
          'Jarak 900 km: lintang 0, 15, 30, dan 60: dari 270°, 298°, 320°, dan 341°, dengan 91, 85, 73, dan 52 km/jam. Pada −30: dari 220°. Angin berbelok ke kanan di utara, ke kiri di selatan, dan melemah.',
          'Lintang 30, hanya pusat rendah, 200 km dari pusatnya: di utaranya angin datang dari 47°, di baratnya dari 317°, di selatannya dari 227°, di timurnya dari 137°: berlawanan arah jarum jam dan ke dalam. Di sekitar pusat tinggi searah jarum jam dan ke luar.',
          'Bercak putih ada di sekitar pusat rendah, karena udara mengalir masuk dari semua sisi dan harus naik.',
          'Badai 1: 950 dan 600 km, 997,0 hPa. Badai 2: 450 dan 350 km, 991,0 hPa, di selatan khatulistiwa. Empat sampai enam catatan cukup jika anginnya dipakai.',
          'Badai 3: 700 dan 750 km, 1005,0 hPa. Angin bertiup hampir lurus ke dalamnya, jadi letaknya dekat khatulistiwa (5° utara).',
          'Coba ini 1: isobar lebih rapat, angin dari 91 ke 133 km/jam. Coba ini 2: ke kanan di utara, ke kiri di selatan. Coba ini 3: 950 dan 600 km.',
        ],
        listen: '“Di tempat tekanan paling rendah angin paling kencang.” Tanyakan berapa anginnya tepat di pusat rendah.',
        oneDevice: 'Mainkan sebagai perburuan: kelas memilih posisi kapal berikutnya dengan pemungutan suara dan satu siswa menandai tekanan serta angin pada kisi di papan.',
      },
    },
  },
};
