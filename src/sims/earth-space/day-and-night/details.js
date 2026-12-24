// Long-form text for the sim page aside, written for the teacher.
export default {
  objectives: {
    en: [
      'Explain with the turning Earth why every place has day and then night.',
      'Measure the shadow of a stick at different times and link it to the height of the Sun.',
      'Say why the clocks in Jakarta, Makassar, Jayapura, London and New York show different times.',
    ],
    id: [
      'Menjelaskan dengan Bumi yang berputar mengapa setiap tempat mengalami siang lalu malam.',
      'Mengukur bayangan tongkat pada waktu yang berbeda dan menghubungkannya dengan tinggi Matahari.',
      'Menjelaskan mengapa jam di Jakarta, Makassar, Jayapura, London, dan New York menunjukkan waktu yang berbeda.',
    ],
  },
  tryThis: {
    en: [
      'Let the Earth turn and stop it when Jakarta is on the line between light and dark. What time is it there? Where does the child see the Sun?',
      'Set Jakarta to 12:00. In which of the other cities is it midnight? Find that city on the Earth.',
      'Stay with Jakarta. At what time does the Sun rise there? What does the clock in Jakarta show when the Sun rises in Jayapura? How long does Jakarta wait?',
    ],
    id: [
      'Putar Bumi, lalu hentikan saat Jakarta berada di garis batas terang dan gelap. Pukul berapa di sana? Di mana anak itu melihat Matahari?',
      'Atur Jakarta ke 12.00. Di kota mana saat itu tengah malam? Temukan kota itu di Bumi.',
      'Tetap di Jakarta. Pukul berapa Matahari terbit di sana? Pukul berapa jam di Jakarta saat Matahari terbit di Jayapura? Berapa lama Jakarta menunggu?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'The Earth is a ball that turns, a little like a spinning top but very slowly: one turn takes 24 hours. We call that turning rotation. The Sun shines on the Earth from one side, so it can light only one half of the ball. In the half that faces the Sun it is day. In the other half it is night. As the Earth turns, every city is carried through the light and then through the dark.',
        'The Earth turns from west to east. That is why the Sun seems to come up in the east, cross the sky and go down in the west. It is like sitting in a car: the trees seem to run backwards, but it is you who moves. Seen from above the North Pole, the Earth turns the other way round from the hands of a clock (anticlockwise). From there you see only the northern half of the ball. Indonesia lies near the Equator, so its cities are at the edge.',
        'In the picture of the school yard a child holds a stick of one metre. The stick stops the sunlight, so a shadow lies on the ground, on the side away from the Sun. A low Sun shines along the ground and makes a long shadow. A high Sun shines down from above and makes a short one. Each tile of the yard is one metre wide and one metre deep. A shadow that comes towards you looks shorter in the picture than it is, so read its length under the picture.',
        'When it is noon in Jakarta, New York lies on the dark side of the Earth. So people do not all use the same time. Indonesia has three time zones: WIB in the west, WITA in the middle and WIT in the east. WITA is one hour ahead of WIB, and WIT is two hours ahead.',
        'Some things are simpler here than in the world. The simulation shows a day around 21 March or 23 September, when day and night last 12 hours in every city. On other days they are not equally long in London or New York. The clocks show standard time; in their summer, London and New York put the clocks one hour forward. The Sun and the Earth are not drawn to scale, and there are no clouds.',
      ],
      id: [
        'Bumi adalah bola yang berputar, mirip gasing tetapi sangat pelan: satu putaran memakan waktu 24 jam. Putaran ini disebut rotasi. Matahari menyinari Bumi dari satu sisi, jadi hanya separuh bola yang terang. Separuh yang menghadap Matahari mengalami siang. Separuh yang lain mengalami malam. Karena Bumi berputar, setiap kota terbawa melewati bagian terang, lalu melewati bagian gelap.',
        'Bumi berputar dari barat ke timur. Itulah sebabnya Matahari tampak muncul di timur, melintasi langit, lalu turun di barat. Ini seperti saat kamu naik mobil: pohon-pohon tampak berlari ke belakang, padahal kamulah yang bergerak. Jika dilihat dari atas Kutub Utara, Bumi berputar berlawanan arah jarum jam. Dari sana hanya separuh bola bagian utara yang terlihat. Indonesia berada di dekat khatulistiwa, jadi kota-kotanya ada di tepi.',
        'Pada gambar halaman sekolah, seorang anak memegang tongkat satu meter. Tongkat itu menghalangi cahaya Matahari, sehingga ada bayangan di tanah, di sisi yang menjauhi Matahari. Matahari yang rendah menyinari dari samping dan membuat bayangan panjang. Matahari yang tinggi menyinari dari atas dan membuat bayangan pendek. Setiap ubin halaman berukuran satu meter kali satu meter. Bayangan yang mengarah ke depan tampak lebih pendek di gambar daripada sebenarnya, jadi bacalah panjangnya di bawah gambar.',
        'Saat di Jakarta tengah hari, New York berada di sisi Bumi yang gelap. Karena itu, tidak semua orang memakai waktu yang sama. Indonesia punya tiga zona waktu: WIB di bagian barat, WITA di bagian tengah, dan WIT di bagian timur. WITA satu jam lebih cepat daripada WIB, dan WIT dua jam lebih cepat.',
        'Beberapa hal di sini lebih sederhana daripada kenyataannya. Simulasi ini menunjukkan hari di sekitar 21 Maret atau 23 September, ketika siang dan malam sama-sama 12 jam di semua kota. Pada hari lain, lamanya siang dan malam di London atau New York tidak sama. Jamnya memakai waktu standar; pada musim panas, London dan New York memajukan jamnya satu jam. Ukuran serta jarak Matahari dan Bumi tidak sesuai skala, dan awan tidak digambar.',
      ],
    },
    figure: {
      caption: {
        en: 'The Earth seen from above the North Pole. One child stands at the same place all day. The turning Earth carries the child from sunrise to noon, to sunset and to midnight. For the child, "up" is always away from the middle of the Earth.',
        id: 'Bumi dilihat dari atas Kutub Utara. Seorang anak berdiri di tempat yang sama sepanjang hari. Bumi yang berputar membawanya dari matahari terbit ke tengah hari, ke matahari terbenam, lalu ke tengah malam. Bagi anak itu, "atas" selalu berarti menjauhi pusat Bumi.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const child = (deg) => `<g transform="translate(212 122) rotate(${deg}) translate(0 -54)"><circle cx="0" cy="-22" r="5" fill="#f97316"/><path d="M0 -17V-7M0 -7L-4 0M0 -7L4 0M-6 -11L0 -14L6 -11" fill="none" stroke="#f97316" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>`;
        return `
<svg viewBox="0 0 360 244" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('The Earth from above the North Pole, with one child at four times of the day', 'Bumi dari atas Kutub Utara, dengan seorang anak pada empat waktu dalam sehari')}">
  <style>text{font:600 12px system-ui,sans-serif;fill:currentColor}</style>
  <path d="M0 72 A52 52 0 0 1 0 172 Z" fill="#fbbf24"/>
  <text x="4" y="190">${L('Sun', 'Matahari')}</text>
  <path d="M62 76H98M62 122H98M62 170H98" stroke="#f59e0b" stroke-width="2" fill="none"/>
  <path d="M106 76l-9 -4.5v9zM106 122l-9 -4.5v9zM106 170l-9 -4.5v9z" fill="#f59e0b"/>
  <circle cx="212" cy="122" r="54" fill="#1e293b"/>
  <path d="M212 68 A54 54 0 0 0 212 176 Z" fill="#60a5fa"/>
  <circle cx="212" cy="122" r="54" fill="none" stroke="currentColor" stroke-opacity=".5"/>
  <circle cx="212" cy="122" r="3" fill="#fff"/>
  <text x="185" y="126" text-anchor="middle" style="fill:#0b1220">${L('day', 'siang')}</text>
  <text x="240" y="126" text-anchor="middle" style="fill:#fff">${L('night', 'malam')}</text>
  ${child(0)}${child(90)}${child(180)}${child(270)}
  <path d="M302 103 A92 92 0 0 0 267 49" fill="none" stroke="#0d9488" stroke-width="2.5"/>
  <path d="M261 43l12 2.5l-7.5 9z" fill="#0d9488"/>
  <text x="212" y="14" text-anchor="middle">${L('sunrise, 06:00', 'terbit, 06.00')}</text>
  <text x="212" y="240" text-anchor="middle">${L('sunset, 18:00', 'terbenam, 18.00')}</text>
  <text x="122" y="143" text-anchor="middle">${L('noon,', 'tengah hari,')}</text>
  <text x="122" y="157" text-anchor="middle">${L('12:00', '12.00')}</text>
  <text x="318" y="143" text-anchor="middle">${L('midnight,', 'tengah malam,')}</text>
  <text x="318" y="157" text-anchor="middle">${L('00:00', '00.00')}</text>
  <text x="358" y="40" text-anchor="end">${L('the Earth turns', 'Bumi berputar')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'The Earth turns once in 24 hours, from west to east. This makes day and night.',
        'The Sun always lights one half of the Earth. There it is day; in the other half it is night.',
        'The Sun seems to rise in the east and set in the west because we turn with the Earth.',
        'A low Sun makes long shadows and a high Sun makes short ones. A shadow points away from the Sun.',
        'Places far apart from west to east have different clock times. Indonesia has three: WIB, WITA and WIT.',
      ],
      id: [
        'Bumi berputar satu kali dalam 24 jam, dari barat ke timur. Inilah yang membuat siang dan malam.',
        'Matahari selalu menerangi separuh Bumi. Separuh itu mengalami siang; separuh yang lain mengalami malam.',
        'Matahari tampak terbit di timur dan terbenam di barat karena kita ikut berputar bersama Bumi.',
        'Matahari yang rendah membuat bayangan panjang, Matahari yang tinggi membuat bayangan pendek. Bayangan mengarah menjauhi Matahari.',
        'Tempat-tempat yang berjauhan dari barat ke timur punya waktu yang berbeda. Indonesia punya tiga: WIB, WITA, dan WIT.',
      ],
    },
    vocabulary: {
      en: [
        ['Rotation', 'The turning of a ball about a line through its middle. One rotation of the Earth is one day.'],
        ['Axis', 'The line about which the Earth turns. It runs from the North Pole to the South Pole.'],
        ['Horizon', 'The line in the distance where the sky and the ground seem to meet.'],
        ['Noon', 'The middle of the day, when the Sun stands highest.'],
        ['Shadow', 'The dark shape behind something that stops the light.'],
        ['Time zone', 'A part of the world in which all clocks show the same time.'],
      ],
      id: [
        ['Rotasi', 'Putaran sebuah bola pada garis yang melewati tengahnya. Satu rotasi Bumi adalah satu hari.'],
        ['Poros (sumbu)', 'Garis tempat Bumi berputar. Garis ini melewati Kutub Utara dan Kutub Selatan.'],
        ['Cakrawala', 'Garis di kejauhan tempat langit dan tanah tampak bertemu.'],
        ['Tengah hari', 'Pertengahan siang, ketika Matahari berada paling tinggi.'],
        ['Bayangan', 'Bentuk gelap di belakang benda yang menghalangi cahaya.'],
        ['Zona waktu', 'Bagian dunia yang semua jamnya menunjukkan waktu yang sama.'],
      ],
    },
    misconceptions: {
      en: [
        ['The Sun travels around the Earth once a day.', 'It only looks like that from the ground. The Earth turns, and we turn with it.'],
        ['At night the Sun is switched off or hides behind the Moon or the clouds.', 'The Sun shines all the time. At night our side of the Earth faces away from it, and the Sun shines on the other side.'],
        ['When it is day in Indonesia, it is day everywhere.', 'Only one half of the Earth is in the light. When it is noon in Jakarta, it is midnight in New York.'],
        ['The shadow is always the same length, because the stick is.', 'The length also depends on how high the Sun stands. Measure it at two different times and compare.'],
      ],
      id: [
        ['Matahari mengelilingi Bumi satu kali sehari.', 'Itu hanya tampak begitu dari tanah. Bumilah yang berputar, dan kita ikut berputar.'],
        ['Pada malam hari Matahari padam atau bersembunyi di balik Bulan atau awan.', 'Matahari bersinar terus. Pada malam hari sisi Bumi tempat kita berada membelakangi Matahari, dan Matahari menyinari sisi yang lain.'],
        ['Kalau di Indonesia siang, di seluruh dunia juga siang.', 'Hanya separuh Bumi yang terang. Saat di Jakarta tengah hari, di New York tengah malam.'],
        ['Panjang bayangan selalu sama, karena tongkatnya juga sama.', 'Panjang bayangan juga bergantung pada tinggi Matahari. Ukurlah pada dua waktu yang berbeda, lalu bandingkan.'],
      ],
    },
    realWorld: {
      en: [
        'In January, a video call from Jakarta at 19:00 reaches a cousin in New York at 07:00 in the morning, on the same date.',
        'In Jayapura the Sun rises about two and a quarter hours earlier than in Jakarta. When school starts there at 07:00, it is only 05:00 in Jakarta.',
        'A sundial shows the time with the shadow of a rod. In some old mosques a stick in the yard was used to find the times for the midday and afternoon prayers.',
        'In winter, many football matches in England start at 20:00 there. In Jakarta it is then 03:00 at night, already the next day.',
      ],
      id: [
        'Pada bulan Januari, panggilan video dari Jakarta pukul 19.00 diterima sepupu di New York pukul 07.00 pagi, pada tanggal yang sama.',
        'Di Jayapura Matahari terbit sekitar dua seperempat jam lebih awal daripada di Jakarta. Saat sekolah di sana mulai pukul 07.00, di Jakarta baru pukul 05.00.',
        'Jam matahari menunjukkan waktu dengan bayangan sebuah batang. Di beberapa masjid tua, tongkat di halaman (tongkat istiwa) dipakai untuk menentukan waktu salat Zuhur dan Asar.',
        'Pada musim dingin, pertandingan sepak bola di Inggris sering dimulai pukul 20.00 waktu setempat. Di Jakarta saat itu pukul 03.00 dini hari, dan sudah hari berikutnya.',
      ],
    },
    questions: {
      en: [
        { q: 'Set Jakarta to 17:00. How high is the Sun, and to which side does the shadow point? Why?', a: 'The Sun is low in the west, 13° above the horizon. The shadow points to the east, away from the Sun, and is 429 cm long.' },
        { q: 'Compare Jakarta at 12:00 with London at 12:00. In which city is the shadow longer? What is different about the Sun?', a: 'In London: 126 cm, against 11 cm in Jakarta. Jakarta lies near the equator, so the Sun stands almost straight above it at noon (84°). London lies far to the north, and the Sun is lower there (38°).' },
        { q: 'It is Monday 07:00 in Jakarta. What time and what day is it in New York?', a: 'It is 19:00 on Sunday. New York is 12 hours behind Jakarta, so its clock still shows the evening of the day before.' },
      ],
      id: [
        { q: 'Atur Jakarta ke 17.00. Seberapa tinggi Matahari, dan ke arah mana bayangannya? Mengapa?', a: 'Matahari rendah di barat, 13° di atas cakrawala. Bayangan mengarah ke timur, menjauhi Matahari, dan panjangnya 429 cm.' },
        { q: 'Bandingkan Jakarta pukul 12.00 dengan London pukul 12.00. Di kota mana bayangannya lebih panjang? Apa yang berbeda pada Matahari?', a: 'Di London: 126 cm, sedangkan di Jakarta 11 cm. Jakarta dekat khatulistiwa, jadi pada tengah hari Matahari hampir tepat di atas kepala (84°). London jauh di utara, dan di sana Matahari lebih rendah (38°).' },
        { q: 'Di Jakarta hari Senin pukul 07.00. Pukul berapa dan hari apa di New York?', a: 'Pukul 19.00 hari Minggu. Waktu di New York 12 jam lebih lambat daripada di Jakarta, jadi jam di sana masih menunjukkan malam hari sebelumnya.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Why does the Sun seem to rise in the east?', options: [
          { text: 'The Sun flies around the Earth from east to west.', why: 'It looks that way from the ground, but the Sun does not circle the Earth. The Earth turns.' },
          { text: 'The Earth turns towards the east and carries us into the light.', why: 'Right. We move to the east, so the Sun comes into view on that side first.', right: true },
          { text: 'The Moon pulls the Sun up in the morning.', why: 'The Moon has nothing to do with sunrise. Watch what moves in the simulation: only the Earth.' },
        ] },
        { q: 'Set Jakarta to 15:00 in the simulation. Which of these cities is in the dark at that moment?', options: [
          { text: 'London', why: 'There it is 08:00, and the Sun is up.' },
          { text: 'Jayapura', why: 'There it is 17:00. The Sun is low, but it is still day.' },
          { text: 'New York', why: 'Right. There it is 03:00 at night. New York lies on the side that faces away from the Sun.', right: true },
          { text: 'None: when Jakarta has day, all cities have day.', why: 'The Sun lights only half of the Earth, so somewhere it is always night.' },
        ] },
        { q: 'It is 4 o\'clock in the afternoon. You stand in the yard and look at your shadow. What will it be like one hour later?', options: [
          { text: 'Longer', why: 'Right. The Sun goes down towards the horizon, so its light comes in more and more from the side.', right: true },
          { text: 'Shorter', why: 'That happens in the morning, while the Sun climbs. In the afternoon it sinks.' },
          { text: 'The same length, because you have not grown', why: 'Your height is the same, but the Sun is not at the same height any more.' },
        ] },
        { q: 'In Jakarta it is 17:45 and the Sun is still just up. Your friend in Jayapura calls. What does your friend see outside?', options: [
          { text: 'The same as you: it is 17:45 in all of Indonesia.', why: 'Indonesia has three time zones, because it is so wide from west to east.' },
          { text: 'Bright afternoon: in Jayapura it is 15:45.', why: 'It is the other way round. Jayapura lies in the east and is two hours ahead.' },
          { text: 'A dark sky: in Jayapura it is 19:45.', why: 'Right. Jayapura lies farther east, so it has already turned into the dark.', right: true },
        ] },
      ],
      id: [
        { q: 'Mengapa Matahari tampak terbit di timur?', options: [
          { text: 'Matahari terbang mengelilingi Bumi dari timur ke barat.', why: 'Dari tanah memang tampak begitu, tetapi Matahari tidak mengelilingi Bumi. Bumilah yang berputar.' },
          { text: 'Bumi berputar ke arah timur dan membawa kita ke bagian yang terang.', why: 'Benar. Kita bergerak ke timur, jadi Matahari lebih dulu terlihat di sisi itu.', right: true },
          { text: 'Bulan menarik Matahari ke atas pada pagi hari.', why: 'Bulan tidak ada hubungannya dengan matahari terbit. Perhatikan apa yang bergerak di simulasi: hanya Bumi.' },
        ] },
        { q: 'Atur Jakarta ke 15.00 di simulasi. Kota mana yang sedang gelap pada saat itu?', options: [
          { text: 'London', why: 'Di sana pukul 08.00, dan Matahari sudah terbit.' },
          { text: 'Jayapura', why: 'Di sana pukul 17.00. Matahari sudah rendah, tetapi belum terbenam.' },
          { text: 'New York', why: 'Benar. Di sana pukul 03.00 dini hari. New York berada di sisi yang membelakangi Matahari.', right: true },
          { text: 'Tidak ada: kalau di Jakarta siang, semua kota siang.', why: 'Matahari hanya menerangi separuh Bumi, jadi selalu ada tempat yang sedang malam.' },
        ] },
        { q: 'Sekarang pukul 4 sore. Kamu berdiri di halaman dan melihat bayanganmu. Seperti apa bayangan itu satu jam lagi?', options: [
          { text: 'Lebih panjang', why: 'Benar. Matahari turun mendekati cakrawala, jadi cahayanya makin datang dari samping.', right: true },
          { text: 'Lebih pendek', why: 'Itu terjadi pada pagi hari, saat Matahari naik. Pada sore hari Matahari turun.' },
          { text: 'Sama panjang, karena kamu tidak bertambah tinggi', why: 'Tinggimu tetap sama, tetapi tinggi Matahari sudah berubah.' },
        ] },
        { q: 'Di Jakarta pukul 17.45 dan Matahari masih terlihat sedikit. Temanmu di Jayapura menelepon. Apa yang ia lihat di luar?', options: [
          { text: 'Sama seperti kamu: di seluruh Indonesia pukul 17.45.', why: 'Indonesia punya tiga zona waktu, karena sangat lebar dari barat ke timur.' },
          { text: 'Sore yang terang: di Jayapura pukul 15.45.', why: 'Terbalik. Jayapura berada di timur dan waktunya dua jam lebih cepat daripada Jakarta.' },
          { text: 'Langit gelap: di Jayapura pukul 19.45.', why: 'Benar. Jayapura lebih ke timur, jadi sudah lebih dulu berputar ke bagian yang gelap.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students use the turning Earth to explain day, night, shadows and different clock times.',
        time: 'One lesson of 35 to 40 minutes. The lab takes about 15 minutes.',
        before: [
          'On a sunny day, mark the shadow of a stick in the yard at two times, or ask who has seen a long shadow today.',
          'Ask: where is the Sun when we sleep? Collect the ideas without judging them.',
          'Let everyone write down the prediction before they touch the simulation.',
        ],
        during: [
          'Start with the view from the side, where Indonesia is easy to find. Then change to the view from above the North Pole and ask what is the same.',
          'Lab: only the time changes, the city stays Jakarta. In the last step the time stays and the city changes.',
          'Ask often: which half is light? Did the Sun move or did the Earth move?',
        ],
        after: [
          'Let students turn a ball in front of a lamp and mark Indonesia with a sticker. Turn it to the east.',
          'Compare the graph with the shadows measured in your own yard.',
        ],
        answers: [
          'Prediction: at 12:00. Shadows in Jakarta: 333 cm at 07:00, 95 cm at 09:00, 11 cm at 12:00, 108 cm at 15:00, 429 cm at 17:00, none at 21:00.',
          'Last step: when it is 21:00 in Jakarta, it is 09:00 in New York. It is day there and the shadow is 154 cm. On the tape it looks shorter, because it also comes a little towards us.',
          'Why 09:00 and 15:00 differ a little: the clock in Jakarta follows the time at 105° east, but the city lies at 107°. The Sun is highest there at about 11:53.',
          'Try this 1: about 17:53 (with the slider: day at 17:45, night at 18:00). The Sun is at the horizon in the west. The other moment is sunrise, at about 05:53, with the Sun in the east; to see Jakarta then, look from above the North Pole.',
          'Try this 2: New York, 00:00.',
          'Try this 3: with steps of 15 minutes, the Sun is up in Jakarta from 06:00 and in Jayapura from 03:45 on the clock of Jakarta (05:45 there). Jakarta waits about two and a quarter hours.',
        ],
        listen: '"The Sun has gone down, so it moved." Ask the student to put a finger on Jakarta, turn the Earth and say what moved.',
        oneDevice: 'Show the simulation on one screen. One student sets the time, the class reads the shadow aloud and all fill in the printed worksheet. A second student stands beside a lamp and turns on the spot to the left to act the Earth.',
      },
      id: {
        goal: 'Siswa memakai Bumi yang berputar untuk menjelaskan siang, malam, bayangan, dan perbedaan waktu.',
        time: 'Satu pelajaran, 35 sampai 40 menit. Lab memerlukan sekitar 15 menit.',
        before: [
          'Pada hari cerah, tandai bayangan sebuah tongkat di halaman pada dua waktu, atau tanyakan siapa yang hari ini melihat bayangan panjang.',
          'Tanyakan: di mana Matahari saat kita tidur? Kumpulkan pendapat siswa tanpa menilainya.',
          'Minta semua siswa menulis prediksi sebelum menyentuh simulasi.',
        ],
        during: [
          'Mulailah dari tampilan samping, karena Indonesia mudah ditemukan. Lalu ganti ke tampilan dari atas Kutub Utara dan tanyakan apa yang tetap sama.',
          'Lab: hanya waktu yang berubah, kotanya tetap Jakarta. Pada langkah terakhir waktunya tetap dan kotanya yang berubah.',
          'Sering-seringlah bertanya: separuh mana yang terang? Matahari yang bergerak atau Bumi yang bergerak?',
        ],
        after: [
          'Minta siswa memutar bola di depan lampu dan menandai Indonesia dengan stiker. Putar ke arah timur.',
          'Bandingkan grafik dengan bayangan yang diukur di halaman sekolah sendiri.',
        ],
        answers: [
          'Prediksi: pukul 12.00. Bayangan di Jakarta: 333 cm pada 07.00, 95 cm pada 09.00, 11 cm pada 12.00, 108 cm pada 15.00, 429 cm pada 17.00, dan tidak ada pada 21.00.',
          'Langkah terakhir: saat di Jakarta pukul 21.00, di New York pukul 09.00. Di sana siang dan bayangannya 154 cm. Pada pita ukur tampak lebih pendek, karena bayangan itu juga sedikit mengarah ke depan.',
          'Mengapa 09.00 dan 15.00 sedikit berbeda: jam di Jakarta mengikuti waktu pada bujur 105° timur, sedangkan kotanya berada di 107°. Matahari paling tinggi di sana sekitar pukul 11.53.',
          'Coba ini 1: sekitar 17.53 (dengan penggeser waktu: siang pada 17.45, malam pada 18.00). Matahari berada di cakrawala barat. Saat yang lain adalah matahari terbit, sekitar pukul 05.53, dengan Matahari di timur; untuk melihat Jakarta saat itu, lihatlah dari atas Kutub Utara.',
          'Coba ini 2: New York, 00.00.',
          'Coba ini 3: dengan langkah 15 menit, Matahari terlihat di Jakarta mulai 06.00 dan di Jayapura mulai 03.45 menurut jam Jakarta (05.45 di sana). Jakarta menunggu sekitar dua seperempat jam.',
        ],
        listen: '"Matahari sudah turun, jadi Matahari bergerak." Minta siswa meletakkan jari di Jakarta, memutar Bumi, lalu menyebutkan apa yang bergerak.',
        oneDevice: 'Tampilkan simulasi di satu layar. Seorang siswa mengatur waktu, kelas membaca panjang bayangan dengan lantang, dan semua mengisi lembar kerja cetak. Siswa lain berdiri di dekat lampu dan berputar di tempat ke arah kiri untuk memerankan Bumi.',
      },
    },
  },
};
