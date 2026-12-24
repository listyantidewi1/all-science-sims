// Long-form text for the sim page, written for students of grades 4 to 8 and their teachers.
export default {
  objectives: {
    en: [
      'Name the eight planets in their order from the Sun and compare their sizes with the Earth.',
      'Measure how long different planets need for one lap round the Sun and compare this with their distances.',
      'Explain why a picture of the solar system cannot show the sizes and the distances truly and still be easy to read.',
    ],
    id: [
      'Menyebutkan delapan planet menurut urutannya dari Matahari dan membandingkan ukurannya dengan Bumi.',
      'Mengukur waktu yang diperlukan beberapa planet untuk satu putaran mengelilingi Matahari dan membandingkannya dengan jaraknya.',
      'Menjelaskan mengapa satu gambar tata surya tidak bisa menampilkan ukuran dan jarak sesuai skala sekaligus tetap mudah dibaca.',
    ],
  },
  tryThis: {
    en: [
      'Choose “1. The way round the Sun” and time one lap of the Earth. Do the planets move with the hands of a clock or against them? Does one of them go the other way? How many laps has Mercury made when the Earth is back?',
      'Choose “2. The sizes”. How many Earths side by side are as wide as Jupiter, and how many as wide as the Sun? Which planet is almost as large as the Earth?',
      'Between which two neighbouring planets is the widest empty gap? Guess first. Then choose “3. Everything true to scale” and fly from planet to planet to find out.',
    ],
    id: [
      'Pilih “1. Mengelilingi Matahari” dan ukur satu putaran Bumi. Apakah planet bergerak searah jarum jam atau berlawanan? Adakah yang bergerak ke arah lain? Berapa putaran sudah ditempuh Merkurius ketika Bumi kembali ke garis mulai?',
      'Pilih “2. Ukurannya”. Berapa Bumi yang dijajarkan sama lebarnya dengan Jupiter, dan berapa yang sama lebarnya dengan Matahari? Planet mana yang ukurannya hampir sama dengan Bumi?',
      'Di antara dua planet bertetangga manakah celah kosong yang paling lebar? Tebak dulu. Lalu pilih “3. Semua sesuai skala” dan terbanglah dari planet ke planet untuk mengetahuinya.',
    ],
  },

  learn: {
    background: {
      en: [
        'The Sun is a star. It is so heavy that its pull, called gravity, holds eight planets on their ways around it. Each of these ways is called an orbit. The time for one lap is the planet’s year. One lap of the Earth is what we call a year.',
        'From the Sun outwards the order is Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune. The first four are balls of rock. Jupiter and Saturn are gas giants, Uranus and Neptune are ice giants. Seen from above the North Pole, all eight go round the Sun against the hands of a clock. The reason is their birth: about 4.6 billion years ago the Sun and the planets formed from one turning cloud of gas and dust, and they kept its direction.',
        'Since 2006 Pluto has been called a dwarf planet. A planet goes round the Sun, is round, and has cleared its orbit of other large bodies. Pluto goes round the Sun and is round, but it shares its region with many other icy bodies. Four others are also recognised as dwarf planets: Ceres, Eris, Haumea and Makemake.',
        'How true is this simulation? The sizes, the distances and the times come from tables of NASA. In view 1 the planets are drawn far too large, and without the switch “True distances” the gaps are squeezed. The orbits are drawn as circles in one flat plane. Real orbits are slightly oval and tilted a little against each other. The orbit of Pluto is clearly oval and tilted, so for some years it is nearer to the Sun than Neptune. All planets start in one row so that you can time their laps. When the time runs very fast, a planet that is too quick to see is drawn as a coloured band along its orbit. Moons, asteroids and comets are left out, apart from our Moon in view 3.',
      ],
      id: [
        'Matahari adalah bintang. Matahari begitu berat sehingga tarikannya, yang disebut gravitasi, menahan delapan planet pada lintasannya. Lintasan itu disebut orbit. Waktu untuk satu putaran disebut satu tahun planet itu. Satu putaran Bumi adalah yang kita sebut setahun.',
        'Urutannya dari Matahari ke luar adalah Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus. Empat yang pertama adalah bola batu. Jupiter dan Saturnus adalah raksasa gas, Uranus dan Neptunus adalah raksasa es. Dilihat dari atas Kutub Utara, kedelapan planet mengelilingi Matahari berlawanan arah jarum jam. Sebabnya ada pada kelahirannya: sekitar 4,6 miliar tahun yang lalu Matahari dan planet terbentuk dari satu awan gas dan debu yang berputar, dan arah putaran itu tetap sama sampai sekarang.',
        'Sejak 2006 Pluto disebut planet kerdil (atau planet katai). Sebuah planet mengelilingi Matahari, berbentuk bulat, dan sudah membersihkan orbitnya dari benda besar lain. Pluto mengelilingi Matahari dan berbentuk bulat, tetapi berbagi daerah dengan banyak benda es lain. Empat benda lain juga diakui sebagai planet kerdil: Ceres, Eris, Haumea, dan Makemake.',
        'Seberapa mirip simulasi ini dengan kenyataan? Ukuran, jarak, dan waktunya diambil dari tabel NASA. Pada tampilan 1 planet digambar jauh terlalu besar, dan tanpa tombol “Jarak sesuai skala” celahnya dimampatkan. Orbit digambar sebagai lingkaran pada satu bidang datar. Orbit sebenarnya agak lonjong dan sedikit miring satu sama lain. Orbit Pluto jelas lonjong dan miring, sehingga selama beberapa tahun Pluto lebih dekat ke Matahari daripada Neptunus. Semua planet mulai dalam satu baris supaya kamu bisa mengukur waktu putarannya. Kalau waktu berjalan sangat cepat, planet yang terlalu cepat untuk dilihat digambar sebagai pita berwarna di sepanjang orbitnya. Bulan-bulan, asteroid, dan komet tidak ditampilkan, kecuali Bulan kita pada tampilan 3.',
      ],
    },
    figure: {
      caption: {
        en: 'A model for a long road, 10 billion times smaller. The Sun is a pomelo, 14 cm wide. The Earth is a mustard seed 15 m away from it, Jupiter a marble and Neptune a peppercorn at 450 m. The balls in the drawing are true to each other, and so are the lines, but the lines are shrunk far more.',
        id: 'Model untuk jalan yang panjang, 10 miliar kali lebih kecil. Matahari menjadi jeruk bali selebar 14 cm. Bumi menjadi biji sawi sejauh 15 m darinya, Jupiter sebutir kelereng, dan Neptunus sebutir merica pada jarak 450 m. Bola-bola dalam gambar sesuai satu sama lain, begitu juga garis-garisnya, tetapi garisnya jauh lebih diperkecil.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en), n = (v) => (lang === 'id' ? String(v).replace('.', ',') : String(v));
        const rows = [['Mercury', 'Merkurius', 0.5, 6, '#a8a39b'], ['Venus', 'Venus', 1.2, 11, '#d9b979'], ['Earth', 'Bumi', 1.3, 15, '#3f7fe8'], ['Mars', 'Mars', 0.7, 23, '#d4622c'], ['Jupiter', 'Jupiter', 14, 78, '#cf9a66'], ['Saturn', 'Saturnus', 12, 143, '#d8b85f'], ['Uranus', 'Uranus', 5, 287, '#58bcbc'], ['Neptune', 'Neptunus', 5, 450, '#4a6cf0']];
        return `
<svg viewBox="0 0 400 322" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Model of the solar system. Width of each ball and distance from the Sun: ', 'Model tata surya. Lebar setiap bola dan jaraknya dari Matahari: ')}${rows.map((r) => `${L(r[0], r[1])} ${n(r[2])} mm, ${r[3]} m`).join('; ')}.">
  <style>text{font:600 16px system-ui,sans-serif;fill:currentColor}</style>
  <circle cx="290" cy="-112" r="140" fill="#fcc419"/>
  <text x="4" y="18">${L('Sun: 14 cm wide', 'Matahari: lebar 14 cm')}</text>
  <text x="183" y="50" text-anchor="end">${L('width', 'lebar')}</text><text x="194" y="50">${L('distance from the Sun', 'jarak dari Matahari')}</text>
  <path d="M4 60H396" stroke="currentColor" stroke-opacity=".35"/>
  ${rows.map(([en, id, mm, m, c], i) => { const y = 82 + i * 31, w = (m / 450) * 148; return `<circle cx="18" cy="${y}" r="${mm}" fill="${c}"/><text x="36" y="${y + 6}">${L(en, id)}</text><text x="183" y="${y + 6}" text-anchor="end">${n(mm)} mm</text><path d="M191.5 ${y}h${w.toFixed(1)}" stroke="${c}" stroke-width="7"/><path d="M190 ${y - 9}v18" stroke="#f59f00" stroke-width="3"/><text x="${(198 + w).toFixed(1)}" y="${y + 6}">${m} m</text>`; }).join('')}
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'The Sun is the star in the middle of the solar system. Its gravity holds the planets on their orbits.',
        'There are eight planets: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune. Pluto is a dwarf planet.',
        'All planets go round the Sun in the same direction, but each needs its own time for a lap.',
        'A planet’s year depends on its distance from the Sun and not on the size of the planet.',
        'Space is almost empty. The planets are tiny compared with the gaps between them, so pictures in books cannot show both to scale.',
      ],
      id: [
        'Matahari adalah bintang di tengah tata surya. Gravitasinya menahan planet pada orbitnya.',
        'Ada delapan planet: Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, dan Neptunus. Pluto adalah planet kerdil.',
        'Semua planet mengelilingi Matahari ke arah yang sama, tetapi waktu putarannya berbeda-beda.',
        'Panjang tahun sebuah planet bergantung pada jaraknya dari Matahari, bukan pada ukuran planetnya.',
        'Ruang angkasa hampir kosong. Planet sangat kecil dibandingkan dengan celah di antaranya, jadi gambar di buku tidak bisa menampilkan keduanya sesuai skala.',
      ],
    },
    vocabulary: {
      en: [
        ['Orbit', 'The way of a planet round the Sun, or of a moon round a planet.'],
        ['Year of a planet', 'The time for one lap round the Sun. It is also called the orbital period.'],
        ['Gravity', 'The pull that every body has on every other body. The heavier the body, the stronger the pull.'],
        ['True to scale', 'Everything is made smaller by the same number of times.'],
        ['Gas giant, ice giant', 'A very large planet without solid ground to stand on.'],
        ['Dwarf planet', 'A round body that goes round the Sun but shares its region with many other bodies, for example Pluto.'],
        ['Orrery', 'A model that shows how the planets move round the Sun.'],
      ],
      id: [
        ['Orbit', 'Lintasan planet mengelilingi Matahari, atau lintasan bulan mengelilingi planet.'],
        ['Tahun sebuah planet', 'Waktu untuk satu putaran mengelilingi Matahari. Disebut juga kala revolusi atau periode orbit.'],
        ['Gravitasi', 'Tarikan setiap benda pada benda lain. Makin berat bendanya, makin kuat tarikannya.'],
        ['Sesuai skala', 'Semuanya diperkecil dengan perbandingan yang sama.'],
        ['Raksasa gas, raksasa es', 'Planet yang sangat besar tanpa permukaan padat untuk berpijak.'],
        ['Planet kerdil', 'Benda bulat yang mengelilingi Matahari tetapi berbagi daerah dengan banyak benda lain, misalnya Pluto. Disebut juga planet katai.'],
        ['Orrery', 'Model yang memperlihatkan gerak planet mengelilingi Matahari.'],
      ],
    },
    misconceptions: {
      en: [
        ['The planets stand in a row, as in the pictures in books.', 'Each planet moves at its own pace, so they are spread all round the Sun. The simulation only starts them in a row so that you can time their laps.'],
        ['The gaps between the planets are all about the same.', 'The inner four are close together. The gap between Uranus and Neptune alone is wider than the whole way from the Sun to Saturn.'],
        ['A big planet needs longer for a lap because it is heavy.', 'What counts is the distance from the Sun. A small stone on the orbit of Jupiter would need the same time as Jupiter.'],
        ['Pluto has disappeared, or it is no longer part of the solar system.', 'Pluto is still there and still goes round the Sun. Only the name of its group has changed, because astronomers found many similar bodies near it.'],
      ],
      id: [
        ['Planet berjajar dalam satu baris seperti pada gambar di buku.', 'Setiap planet bergerak dengan kecepatannya sendiri, jadi planet tersebar di sekeliling Matahari. Simulasi hanya memulainya dalam satu baris supaya kamu bisa mengukur waktu putarannya.'],
        ['Celah antarplanet kira-kira sama lebar.', 'Empat planet dalam saling berdekatan. Celah antara Uranus dan Neptunus saja lebih lebar daripada seluruh jarak dari Matahari ke Saturnus.'],
        ['Planet besar memerlukan waktu lebih lama untuk satu putaran karena berat.', 'Yang menentukan adalah jaraknya dari Matahari. Sebuah batu kecil di orbit Jupiter akan memerlukan waktu yang sama dengan Jupiter.'],
        ['Pluto sudah hilang, atau bukan lagi bagian dari tata surya.', 'Pluto masih ada dan masih mengelilingi Matahari. Yang berubah hanya nama kelompoknya, karena para astronom menemukan banyak benda serupa di dekatnya.'],
      ],
    },
    realWorld: {
      en: [
        'You can see five planets without a telescope: Mercury, Venus, Mars, Jupiter and Saturn. They look like stars, but from week to week they change their place among the stars. In Indonesia bright Venus is called the morning star or the evening star.',
        'The best time to send a spacecraft to Mars comes only about every 26 months, when the Earth and Mars stand in the right places for the trip.',
        'Neptune was discovered in 1846. It finished its first full lap since then in 2011.',
        'In the model with the pomelo as the Sun, the nearest other star would be about 4,000 km away. That is a little further than from Jakarta to Jayapura.',
        'Never look at the Sun directly, and never through binoculars or a telescope. It can blind you.',
      ],
      id: [
        'Kamu bisa melihat lima planet tanpa teleskop: Merkurius, Venus, Mars, Jupiter, dan Saturnus. Tampaknya seperti bintang, tetapi dari minggu ke minggu letaknya berpindah di antara bintang-bintang. Venus yang terang sering disebut bintang kejora, bintang timur, atau bintang senja.',
        'Waktu terbaik untuk mengirim wahana ke Mars hanya datang sekitar setiap 26 bulan, ketika letak Bumi dan Mars tepat untuk perjalanan itu.',
        'Neptunus ditemukan pada 1846. Sejak itu, Neptunus baru menyelesaikan satu putaran penuh pada 2011.',
        'Dalam model dengan jeruk bali sebagai Matahari, bintang lain yang terdekat berjarak sekitar 4.000 km. Itu sedikit lebih jauh daripada dari Jakarta ke Jayapura.',
        'Jangan pernah menatap Matahari secara langsung, apalagi lewat teropong atau teleskop. Matamu bisa buta.',
      ],
    },
    questions: {
      en: [
        { q: 'In view 1, switch on “True distances”. Which planets can you hardly tell apart now? Move the slider “Picture reaches to” down to 2. What do you see, and what is missing?', a: 'With the picture reaching to 31, Mercury, Venus, Earth and Mars crowd round the Sun. With 2 you can tell these four apart, but Jupiter, Saturn, Uranus and Neptune are outside the picture. One picture cannot show both well.' },
        { q: 'You divided the time by the distance in the lab. What does the result say about the speed of the planets, and what is the reason?', a: 'The way round grows in step with the distance. If the result is larger than 1, the planet moves more slowly than the Earth: Saturn gives about 3, so it is about 3 times slower. Mercury gives about 0.6, so it is faster. Far from the Sun the pull is weaker, and a slower planet still stays on its orbit there.' },
        { q: 'Somebody is 11 years old on the Earth. How many birthdays would this person have had on Mercury, and how many on Jupiter?', a: 'On Mercury 11 ÷ 0.24, which is about 45 birthdays. On Jupiter none yet, because one lap there takes almost 12 of our years.' },
      ],
      id: [
        { q: 'Pada tampilan 1, nyalakan “Jarak sesuai skala”. Planet mana yang sekarang hampir tidak bisa dibedakan? Geser “Gambar sampai jarak” ke 2. Apa yang terlihat, dan apa yang tidak ada?', a: 'Kalau gambarnya sampai 31, Merkurius, Venus, Bumi, dan Mars berdesakan di sekitar Matahari. Pada angka 2 keempatnya bisa dibedakan, tetapi Jupiter, Saturnus, Uranus, dan Neptunus berada di luar gambar. Satu gambar tidak bisa menampilkan keduanya dengan baik.' },
        { q: 'Di lab kamu membagi waktu dengan jarak. Apa arti hasilnya bagi kecepatan planet, dan apa sebabnya?', a: 'Panjang lintasan sebanding dengan jaraknya. Kalau hasilnya lebih dari 1, planet itu bergerak lebih lambat daripada Bumi: hasil Saturnus sekitar 3, jadi Saturnus sekitar 3 kali lebih lambat. Hasil Merkurius sekitar 0,6, jadi Merkurius lebih cepat. Jauh dari Matahari tarikannya lebih lemah, dan planet yang lebih lambat pun tetap berada di orbitnya.' },
        { q: 'Seseorang berumur 11 tahun di Bumi. Sudah berapa kali ia berulang tahun kalau dihitung dengan tahun Merkurius, dan berapa kali dengan tahun Jupiter?', a: 'Di Merkurius 11 ÷ 0,24, jadi sekitar 45 kali. Di Jupiter belum pernah, karena satu putaran di sana hampir 12 tahun kita.' },
      ],
    },
    quiz: {
      en: [
        { q: 'A poster shows all eight planets large and close together. Why does it not draw the sizes and the distances with the same scale?', options: [
          { text: 'The gaps are so wide that the planets would be too small to see.', why: 'Yes. If the Sun were as wide as a pomelo, the Earth would be a mustard seed 15 m away.', right: true },
          { text: 'The planets move too fast for a drawing.', why: 'A drawing can show one moment. The problem is the empty space between the planets.' },
          { text: 'Nobody knows the real distances.', why: 'They are known very exactly. Spacecraft have flown to all seven other planets.' },
        ] },
        { q: 'Use the simulation: choose “3. Everything true to scale” and fly to the Earth. How many Suns side by side would fill the gap between the Sun and the Earth?', options: [
          { text: '42', why: 'That is the number for Mercury, the first stop.' },
          { text: '78', why: 'That is the number for Venus. Fly one planet further.' },
          { text: '108', why: 'Yes. The gap is more than a hundred times as wide as the Sun.', right: true },
          { text: '164', why: 'That is the number for Mars. You have flown one planet too far.' },
        ] },
        { q: 'A lump of rock goes round the Sun on an orbit between Mars and Jupiter. What do you expect of the time for one lap?', options: [
          { text: 'It is shorter than one lap of the Earth, because the rock is small and light.', why: 'The size does not matter. What counts is the distance from the Sun.' },
          { text: 'It is longer than one lap of Mars and shorter than one lap of Jupiter.', why: 'Yes. The further away the orbit is, the longer the lap takes, for a planet as well as for a rock.', right: true },
          { text: 'It is exactly one year, because every lap round the Sun is a year.', why: 'Our year is the lap of the Earth. Every other orbit has its own time.' },
        ] },
        { q: 'Why do astronomers call Pluto a dwarf planet and not a planet?', options: [
          { text: 'It goes round the Earth.', why: 'Pluto goes round the Sun, like the planets.' },
          { text: 'It is not round.', why: 'It is round. You can see that in the picture.' },
          { text: 'It is too far away from the Sun.', why: 'The distance is not part of the rule.' },
          { text: 'It shares the region of its orbit with many other bodies.', why: 'Yes. A planet has cleared its orbit, and Pluto has not.', right: true },
        ] },
      ],
      id: [
        { q: 'Sebuah poster menampilkan kedelapan planet besar-besar dan berdekatan. Mengapa ukuran dan jaraknya tidak digambar dengan skala yang sama?', options: [
          { text: 'Celahnya begitu lebar sehingga planet akan terlalu kecil untuk dilihat.', why: 'Ya. Kalau Matahari selebar jeruk bali, Bumi hanya sebutir biji sawi sejauh 15 m.', right: true },
          { text: 'Planet bergerak terlalu cepat untuk digambar.', why: 'Gambar bisa menunjukkan satu saat saja. Masalahnya adalah ruang kosong di antara planet.' },
          { text: 'Tidak ada yang tahu jarak sebenarnya.', why: 'Jaraknya diketahui dengan sangat tepat. Wahana antariksa sudah terbang ke ketujuh planet lainnya.' },
        ] },
        { q: 'Gunakan simulasi: pilih “3. Semua sesuai skala” dan terbanglah ke Bumi. Berapa Matahari yang dijajarkan akan mengisi celah antara Matahari dan Bumi?', options: [
          { text: '42', why: 'Itu angka untuk Merkurius, perhentian pertama.' },
          { text: '78', why: 'Itu angka untuk Venus. Terbanglah satu planet lagi.' },
          { text: '108', why: 'Ya. Celah itu lebih dari seratus kali lebar Matahari.', right: true },
          { text: '164', why: 'Itu angka untuk Mars. Kamu terbang satu planet terlalu jauh.' },
        ] },
        { q: 'Sebongkah batu mengelilingi Matahari pada orbit di antara Mars dan Jupiter. Bagaimana perkiraanmu tentang waktu satu putarannya?', options: [
          { text: 'Lebih singkat daripada satu putaran Bumi, karena batunya kecil dan ringan.', why: 'Ukurannya tidak berpengaruh. Yang menentukan adalah jaraknya dari Matahari.' },
          { text: 'Lebih lama daripada satu putaran Mars dan lebih singkat daripada satu putaran Jupiter.', why: 'Ya. Makin jauh orbitnya, makin lama satu putarannya, baik untuk planet maupun untuk batu.', right: true },
          { text: 'Tepat satu tahun, karena setiap putaran mengelilingi Matahari adalah satu tahun.', why: 'Satu tahun kita adalah satu putaran Bumi. Setiap orbit lain punya waktunya sendiri.' },
        ] },
        { q: 'Mengapa para astronom menyebut Pluto planet kerdil, bukan planet?', options: [
          { text: 'Pluto mengelilingi Bumi.', why: 'Pluto mengelilingi Matahari, seperti planet-planet.' },
          { text: 'Pluto tidak bulat.', why: 'Pluto bulat. Kamu bisa melihatnya pada gambar.' },
          { text: 'Pluto terlalu jauh dari Matahari.', why: 'Jarak bukan bagian dari aturannya.' },
          { text: 'Pluto berbagi daerah orbitnya dengan banyak benda lain.', why: 'Ya. Planet sudah membersihkan orbitnya, sedangkan Pluto belum.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students can put the eight planets in order, compare their sizes with the Earth, and use measured laps to show that a planet far from the Sun needs longer both because its way is longer and because it moves more slowly.',
        time: 'Two lessons of 35 minutes. Lesson 1: sizes (10), flight (15), talk about pictures in books (10). Lesson 2: predict (5), lab (20), conclude (10).',
        before: [
          'Let everybody draw the Sun and the Earth on one sheet, as large and as far apart as they think is right. Keep the sheets for the end.',
          'Let everybody write the prediction for the lab with a reason before the first lap is timed.',
          'For grades 4 and 5 leave out step 3 of the lab. It is enough to see that the lap gets longer with the distance.',
        ],
        during: [
          'In view 1 only the times are true. Ask again and again: “What is true in this picture, and what is not?”',
          'During the flight to Uranus and Neptune let the class watch the line at the bottom of the picture. The marker shows how far they have come.',
          'In the lab one lap takes at most about 8 seconds on the screen. The simulation changes the pace itself, so students must read the clock in years and not count seconds.',
        ],
        after: [
          'Take out the first drawings again. If the Sun is drawn 1 cm wide, the Earth belongs a little more than 1 m away, as a dot of 0.1 mm.',
          'Walk the model from the Learn figure on a road or a long field: a pomelo for the Sun, a mustard seed at 15 m, a marble at 78 m. Who can still see the pomelo?',
          'Older students can test a rule found by Johannes Kepler: time × time equals distance × distance × distance. Jupiter: 11.86 × 11.86 is about 141, and 5.20 × 5.20 × 5.20 is also about 141.',
        ],
        answers: [
          'Prediction: more than 5 years. Jupiter needs 11.86 years, because it does not only have a longer way but also moves more slowly.',
          'Lab, distance and lap: Earth 1.00 and 1.00 year; Saturn 9.57 and 29.45 years; Mercury 0.39 and 0.24 years; Mars 1.52 and 1.88 years; Jupiter 5.20 and 11.86 years.',
          'Time divided by distance: Mercury 0.6, Earth 1, Mars 1.2, Jupiter 2.3, Saturn 3.1. If all planets were equally fast, every planet would give 1. So the far planets are slower. Real speeds: Mercury 47, Earth 30, Jupiter 13, Saturn 10 km per second.',
          'Task 1: against the hands of a clock, all of them. Seen from above the South Pole it would be the other way round. When the Earth is back, Mercury has made 4.15 laps.',
          'Task 2: 11.2 Earths across Jupiter and 109 across the Sun. Venus is almost as large as the Earth.',
          'Task 3: between Uranus and Neptune, 1,648 million km. The next widest is between Saturn and Uranus, 1,435 million km. With Pluto switched on, the answer for the planets stays the same.',
        ],
        listen: '“The far planets need longer because their way is longer.” That is only half of it. Ask: “Jupiter’s way is 5 times as long. Why does it need almost 12 times as long?” Listen also for “bigger planets are slower”.',
        oneDevice: 'Show view 1 on the projector. Give five groups one planet each. Each group says how long its lap will be, then the class times it together and everybody fills in the same table. In the schoolyard, let one student walk a small circle and one a large circle around a third one.',
      },
      id: {
        goal: 'Siswa dapat mengurutkan delapan planet, membandingkan ukurannya dengan Bumi, dan memakai hasil pengukuran untuk menunjukkan bahwa planet yang jauh dari Matahari memerlukan waktu lebih lama karena lintasannya lebih panjang dan juga karena geraknya lebih lambat.',
        time: 'Dua jam pelajaran, masing-masing 35 menit. Pertemuan 1: ukuran (10), penerbangan (15), diskusi tentang gambar di buku (10). Pertemuan 2: prediksi (5), lab (20), simpulan (10).',
        before: [
          'Minta semua siswa menggambar Matahari dan Bumi pada satu lembar kertas, dengan ukuran dan jarak yang menurut mereka benar. Simpan gambarnya untuk akhir pelajaran.',
          'Minta semua siswa menulis prediksi untuk lab beserta alasannya sebelum putaran pertama diukur.',
          'Untuk kelas 4 dan 5, lewati langkah 3 pada lab. Cukup sampai mereka melihat bahwa waktu satu putaran bertambah lama kalau jaraknya bertambah.',
        ],
        during: [
          'Pada tampilan 1 hanya waktunya yang sesuai kenyataan. Tanyakan berulang kali: “Apa yang benar pada gambar ini, dan apa yang tidak?”',
          'Saat terbang ke Uranus dan Neptunus, ajak kelas memperhatikan garis di bagian bawah gambar. Penandanya menunjukkan sejauh mana mereka sudah terbang.',
          'Di lab, satu putaran paling lama sekitar 8 detik di layar. Simulasi mengatur sendiri kecepatannya, jadi siswa harus membaca waktu dalam tahun dan tidak menghitung detik.',
        ],
        after: [
          'Keluarkan lagi gambar yang pertama. Kalau Matahari digambar selebar 1 cm, Bumi seharusnya berjarak sedikit lebih dari 1 m, sebagai titik selebar 0,1 mm.',
          'Buat model dari gambar pada bagian Pelajari di jalan atau lapangan yang panjang: jeruk bali sebagai Matahari, biji sawi pada 15 m, kelereng pada 78 m. Siapa yang masih bisa melihat jeruk balinya?',
          'Siswa yang lebih tua bisa menguji aturan yang ditemukan Johannes Kepler: waktu × waktu sama dengan jarak × jarak × jarak. Jupiter: 11,86 × 11,86 sekitar 141, dan 5,20 × 5,20 × 5,20 juga sekitar 141.',
        ],
        answers: [
          'Prediksi: lebih dari 5 tahun. Jupiter memerlukan 11,86 tahun, karena lintasannya lebih panjang dan geraknya juga lebih lambat.',
          'Lab, jarak dan waktu satu putaran: Bumi 1,00 dan 1,00 tahun; Saturnus 9,57 dan 29,45 tahun; Merkurius 0,39 dan 0,24 tahun; Mars 1,52 dan 1,88 tahun; Jupiter 5,20 dan 11,86 tahun.',
          'Waktu dibagi jarak: Merkurius 0,6, Bumi 1, Mars 1,2, Jupiter 2,3, Saturnus 3,1. Kalau semua planet sama cepat, hasilnya selalu 1. Jadi planet yang jauh lebih lambat. Kecepatan sebenarnya: Merkurius 47, Bumi 30, Jupiter 13, Saturnus 10 km per detik.',
          'Tugas 1: berlawanan arah jarum jam, semuanya. Kalau dilihat dari atas Kutub Selatan, arahnya terbalik. Ketika Bumi kembali, Merkurius sudah menempuh 4,15 putaran.',
          'Tugas 2: 11,2 Bumi untuk lebar Jupiter dan 109 untuk lebar Matahari. Venus hampir sebesar Bumi.',
          'Tugas 3: antara Uranus dan Neptunus, 1.648 juta km. Yang terlebar berikutnya antara Saturnus dan Uranus, 1.435 juta km. Kalau Pluto ditampilkan, jawaban untuk planet tetap sama.',
        ],
        listen: '“Planet yang jauh perlu waktu lebih lama karena lintasannya lebih panjang.” Itu baru setengahnya. Tanyakan: “Lintasan Jupiter 5 kali lebih panjang. Mengapa waktunya hampir 12 kali lebih lama?” Perhatikan juga anggapan “planet yang lebih besar lebih lambat”.',
        oneDevice: 'Tampilkan tampilan 1 dengan proyektor. Beri lima kelompok masing-masing satu planet. Setiap kelompok menebak lama putarannya, lalu kelas mengukurnya bersama dan semua mengisi tabel yang sama. Di halaman sekolah, minta satu siswa berjalan pada lingkaran kecil dan satu siswa pada lingkaran besar mengelilingi siswa ketiga.',
      },
    },
  },
};
