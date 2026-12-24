// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Compare what you see in a figure with what you measure.',
      'Work out from several tries whether you were only a little inexact or were led in one direction.',
      'Tell apart what scientists know about illusions and what they do not know yet.',
    ],
    id: [
      'Membandingkan apa yang kamu lihat pada sebuah gambar dengan hasil pengukuranmu.',
      'Menyimpulkan dari beberapa percobaan apakah kamu hanya kurang teliti atau terdorong ke satu arah.',
      'Membedakan apa yang sudah diketahui ilmuwan tentang ilusi dan apa yang belum.',
    ],
  },
  tryThis: {
    en: [
      'Choose the café wall. Are the grey lines level? Decide with your eyes first. Then find two different ways on this page to test it.',
      'Choose the checker shadow. A friend does not believe what you say about the greys of tiles A and B. How can you prove it with the strip of paper?',
      'Press "Set it yourself" and choose Ponzo. Can you get closer than 3% three times in a row while the railway is there? What helps you?',
    ],
    id: [
      'Pilih dinding kafe. Apakah garis abu-abunya mendatar? Putuskan dulu dengan matamu. Lalu temukan dua cara berbeda di halaman ini untuk mengujinya.',
      'Pilih bayangan papan catur. Temanmu tidak percaya pada perkataanmu tentang abu-abu petak A dan B. Bagaimana kamu membuktikannya dengan potongan kertas?',
      'Tekan "Atur sendiri" dan pilih Ponzo. Bisakah kamu meleset kurang dari 3% tiga kali berturut-turut saat gambar relnya ada? Apa yang membantumu?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'Light enters your eye and makes a small, flat picture at the back of it. Your brain works out from this picture what is out there: how large things are, how far away, and what colour. It does this very fast and without asking you. Most of the time the answer is good. You can catch a ball and pour water into a glass without measuring anything.',
        'The flat picture alone is not enough. A small thing close by and a large thing far away can be equally large in it. A white wall in the shade can send as little light to the eye as a grey wall in the sun. So the brain also uses what is around a thing: other lines, other sizes, shadows. In an optical illusion the surroundings lead it to a wrong answer. That does not mean that your eyes are broken.',
        'Knowing the answer hardly helps. You can measure two lines, read the same number twice, and they may still look different. What you see and what you know are partly separate. That is why people who must be exact use a ruler, a level or a colour chart, however good their eyes are.',
        'To find out how strong an illusion is, scientists let people set a figure until it looks right, many times. They look at the average error and at its direction. This page does the same with you. How strong an illusion is differs from person to person. Someone who is easily misled by one figure need not be misled by another one.',
        'Many illusions have been known for more than a hundred years, but there is no single explanation that fits all of them. For some, several ideas compete and experiments have not decided yet. Under each figure you can open what is known and what is not.',
      ],
      id: [
        'Cahaya masuk ke mata dan membentuk gambar kecil yang datar di bagian belakangnya. Dari gambar itu otak menyimpulkan apa yang ada di luar: seberapa besar bendanya, seberapa jauh, dan apa warnanya. Otak melakukannya dengan sangat cepat tanpa bertanya kepadamu. Biasanya jawabannya baik. Kamu bisa menangkap bola dan menuang air ke gelas tanpa mengukur apa pun.',
        'Gambar datar itu saja tidak cukup. Benda kecil yang dekat dan benda besar yang jauh bisa tampak sama besar di dalamnya. Dinding putih di tempat teduh bisa mengirim cahaya ke mata sama sedikitnya dengan dinding abu-abu di bawah sinar matahari. Karena itu otak juga memakai hal-hal di sekitar benda: garis lain, ukuran lain, bayangan. Pada ilusi optik, hal-hal di sekitarnya membawa otak ke jawaban yang salah. Ini tidak berarti matamu rusak.',
        'Mengetahui jawabannya hampir tidak membantu. Kamu bisa mengukur dua garis, membaca angka yang sama dua kali, dan keduanya mungkin tetap tampak berbeda. Apa yang kamu lihat dan apa yang kamu ketahui sebagian terpisah. Karena itu orang yang harus bekerja tepat memakai penggaris, waterpas, atau kartu warna, sebaik apa pun matanya.',
        'Untuk mengetahui seberapa kuat sebuah ilusi, ilmuwan meminta orang mengatur gambar sampai tampak tepat, berkali-kali. Mereka melihat rata-rata kesalahannya dan arahnya. Halaman ini melakukan hal yang sama denganmu. Kuatnya sebuah ilusi berbeda dari orang ke orang. Orang yang mudah tertipu oleh satu gambar belum tentu tertipu oleh gambar lain.',
        'Banyak ilusi sudah dikenal lebih dari seratus tahun, tetapi tidak ada satu penjelasan yang cocok untuk semuanya. Untuk beberapa ilusi, ada beberapa dugaan yang bersaing dan percobaan belum memberi keputusan. Di bawah setiap gambar kamu bisa membuka apa yang sudah diketahui dan apa yang belum.',
      ],
    },
    figure: {
      caption: {
        en: 'A small tree nearby and a tree twice as tall and twice as far away fill the same angle at the eye. The flat picture in the eye is equally tall for both. The brain needs other signs to tell them apart. Drawn to scale: 3 m and 6 m tall, 7 m and 14 m away. The eye is drawn much too large.',
        id: 'Pohon kecil yang dekat dan pohon yang dua kali lebih tinggi dan dua kali lebih jauh mengisi sudut yang sama di mata. Gambar datar di dalam mata sama tingginya untuk keduanya. Otak perlu petunjuk lain untuk membedakannya. Skalanya tepat: tinggi 3 m dan 6 m, jarak 7 m dan 14 m. Matanya digambar jauh terlalu besar.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const S = 18, X = 34, Y = 134; // 18 units for a metre; the eye is at the height of the ground
        const tree = (d, h) => {
          const x = X + d * S, H = h * S, w = H * 0.3;
          return `<rect x="${x - H * 0.03}" y="${Y - H * 0.4}" width="${H * 0.06}" height="${H * 0.4}" fill="#7c5a3a"/><path d="M${x} ${Y - H} C${x + w * 0.9} ${Y - H} ${x + w * 1.2} ${Y - H * 0.55} ${x + w * 0.7} ${Y - H * 0.35} Q${x} ${Y - H * 0.24} ${x - w * 0.7} ${Y - H * 0.35} C${x - w * 1.2} ${Y - H * 0.55} ${x - w * 0.9} ${Y - H} ${x} ${Y - H}Z" fill="#3f8a4d"/>`;
        };
        const size = (y, d, words) => `<path d="M${X} ${y - 4} v8 M${X} ${y} H${X + d * S} m0 -4 v8" class="o"/><rect x="${X + (d * S) / 2 - 24}" y="${y - 9}" width="48" height="18" rx="4" class="bg"/><text x="${X + (d * S) / 2}" y="${y + 5}">${words}</text>`;
        return `
<svg viewBox="0 0 322 206" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('A near small tree and a far large tree seen under the same angle', 'Pohon kecil yang dekat dan pohon besar yang jauh terlihat dengan sudut yang sama')}">
  <style>text{font:13.5px system-ui,sans-serif;fill:currentColor;text-anchor:middle}.o{fill:none;stroke:currentColor;stroke-width:1.3}.bg{fill:#fff;stroke:none}.bg+text{fill:#1f2937}</style>
  <line x1="${X}" y1="${Y}" x2="318" y2="${Y}" class="o"/>
  ${tree(14, 6)}${tree(7, 3)}
  <path d="M${X} ${Y} L${X + 14 * S} ${Y - 6 * S}" stroke="#d97706" stroke-width="1.8" stroke-dasharray="6 4" fill="none"/>
  <path d="M${X} ${Y} L${X + 14 * S} ${Y}" stroke="#d97706" stroke-width="1.8" stroke-dasharray="6 4" fill="none"/>
  <circle cx="${X - 10}" cy="${Y}" r="12" fill="#fff" stroke="#334155" stroke-width="1.6"/><path d="M${X - 1} ${Y - 7} A12 12 0 0 1 ${X - 1} ${Y + 7} Q${X - 6} ${Y} ${X - 1} ${Y - 7}Z" fill="#2563eb"/>
  <text x="${X + 7 * S}" y="${Y - 3 * S - 14}">3 m</text>
  <text x="${X + 14 * S - 46}" y="${Y - 6 * S + 8}">6 m</text>
  ${size(162, 7, '7 m')}${size(190, 14, '14 m')}
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Seeing is working out, not measuring. The brain uses the surroundings of a thing as well.',
        'An illusion misleads most people in the same direction, but not equally strongly.',
        'Knowing the answer hardly changes what you see.',
        'Small errors in both directions mean that you were inexact. Errors that all point in one direction have a cause.',
        'For many illusions, scientists still argue about the reason.',
      ],
      id: [
        'Melihat berarti menyimpulkan, bukan mengukur. Otak juga memakai hal-hal di sekitar benda.',
        'Sebuah ilusi menipu kebanyakan orang ke arah yang sama, tetapi tidak sama kuatnya.',
        'Mengetahui jawabannya hampir tidak mengubah apa yang kamu lihat.',
        'Kesalahan kecil ke dua arah berarti kamu kurang teliti. Kesalahan yang semuanya ke satu arah punya penyebab.',
        'Untuk banyak ilusi, ilmuwan masih memperdebatkan alasannya.',
      ],
    },
    vocabulary: {
      en: [
        ['Perception', 'What the brain makes of the signals from the eyes, ears and other senses.'],
        ['Optical illusion', 'A picture or thing that looks different from what you measure.'],
        ['Surroundings (context)', 'Everything around the part you are looking at.'],
        ['Estimate', 'A value you find by looking, without measuring.'],
        ['Error in percent', 'How far you are off, compared with the right size. 66 mm in place of 60 mm is 10% too long.'],
        ['Systematic error', 'An error that goes in the same direction again and again. An average does not remove it.'],
      ],
      id: [
        ['Persepsi', 'Hasil olahan otak dari sinyal mata, telinga, dan indra lainnya.'],
        ['Ilusi optik', 'Gambar atau benda yang tampak berbeda dari hasil pengukurannya.'],
        ['Konteks', 'Segala sesuatu di sekitar bagian yang sedang kamu lihat.'],
        ['Perkiraan', 'Nilai yang kamu dapat dengan melihat saja, tanpa mengukur.'],
        ['Kesalahan dalam persen', 'Seberapa jauh kamu meleset dibandingkan ukuran yang benar. 66 mm padahal seharusnya 60 mm berarti 10% terlalu panjang.'],
        ['Kesalahan sistematis', 'Kesalahan yang berulang ke arah yang sama. Menghitung rata-rata tidak menghilangkannya.'],
      ],
    },
    misconceptions: {
      en: [
        ['Whoever falls for an illusion has bad eyes.', 'Most people with healthy eyes see these illusions. They arise when the brain works with the picture from the eyes.'],
        ['When I know the answer, the illusion goes away.', 'For most people it stays. Look at a figure again after measuring and see for yourself.'],
        ['Scientists know exactly how every illusion works.', 'They know well when an illusion gets stronger or weaker. Why it happens is still open for many of them.'],
        ['You must have grown up among houses with corners to see the two lines wrongly.', 'That was a well-known idea. Some animals and children who had just gained their sight were misled too, so many researchers doubt it today.'],
      ],
      id: [
        ['Orang yang tertipu ilusi matanya tidak sehat.', 'Kebanyakan orang dengan mata sehat melihat ilusi ini. Ilusi muncul saat otak mengolah gambar dari mata.'],
        ['Kalau aku tahu jawabannya, ilusinya hilang.', 'Bagi kebanyakan orang, ilusinya tetap ada. Lihat lagi sebuah gambar setelah mengukurnya dan periksa sendiri.'],
        ['Ilmuwan tahu persis cara kerja setiap ilusi.', 'Mereka tahu kapan sebuah ilusi menjadi lebih kuat atau lebih lemah. Alasan terjadinya masih belum pasti untuk banyak ilusi.'],
        ['Hanya orang yang tumbuh di antara rumah bersudut yang keliru melihat kedua garis itu.', 'Dugaan itu pernah terkenal. Namun, beberapa hewan dan anak-anak yang baru bisa melihat juga tertipu, sehingga sekarang banyak peneliti meragukannya.'],
      ],
    },
    realWorld: {
      en: [
        'The Moon looks larger near the horizon than high in the sky. Hold a pencil at arm\'s length beside it both times: it is equally wide. Scientists do not agree on the reason.',
        'Pilots learn about illusions. A runway that is narrower than usual can make them believe that they are higher than they are. So they also trust their instruments.',
        'A colour looks different beside dark cloth and beside light cloth. Whoever sews or paints compares colours on the same background and in the same light.',
        'Builders check a shelf with a level and a wall with a plumb line, because tiles, slanting ceilings and patterns can mislead the eye.',
      ],
      id: [
        'Bulan tampak lebih besar di dekat ufuk daripada saat tinggi di langit. Rentangkan lenganmu dan pegang pensil di sampingnya pada kedua waktu itu: lebarnya sama. Ilmuwan belum sepakat tentang alasannya.',
        'Pilot belajar tentang ilusi. Landasan yang lebih sempit daripada biasanya bisa membuat mereka mengira pesawatnya lebih tinggi daripada sebenarnya. Karena itu mereka juga mengandalkan alat ukur di pesawat.',
        'Sebuah warna tampak berbeda di samping kain gelap dan di samping kain terang. Penjahit dan pelukis membandingkan warna di atas latar yang sama dan dalam cahaya yang sama.',
        'Tukang memeriksa rak dengan waterpas dan dinding dengan unting-unting, karena ubin, langit-langit miring, dan pola bisa menipu mata.',
      ],
    },
    questions: {
      en: [
        { q: 'Two people set a line by eye, three times each. Sari is off by +3%, −2% and 0%. Dimas is off by +9%, +8% and +10%. What can you say about the two?', a: 'Sari is a little inexact, once too long and once too short. Dimas is off in the same direction each time and by almost the same amount. Something led him there. Look at his figure for the cause.' },
        { q: 'Why does the page start each try with another line and another place of the slider?', a: 'So that you cannot remember the right place of the slider. You have to look at the lines each time. Only then does the experiment measure your eyes and not your memory.' },
        { q: 'A white cup in the shade and a grey cup in the sun send equally much light to your eye. Why is it useful that the white cup still looks white to you?', a: 'You want to know what the cup is like, not how much light it sends at the moment. The brain allows for the shade, so you recognise the same cup in the sun and in the shade.' },
      ],
      id: [
        { q: 'Dua orang mengatur garis dengan mata, masing-masing tiga kali. Sari meleset +3%, −2%, dan 0%. Dimas meleset +9%, +8%, dan +10%. Apa yang bisa kamu katakan tentang keduanya?', a: 'Sari sedikit kurang teliti, sekali terlalu panjang dan sekali terlalu pendek. Dimas selalu meleset ke arah yang sama dan hampir sama besarnya. Ada sesuatu yang mendorongnya ke sana. Carilah penyebabnya pada gambarnya.' },
        { q: 'Mengapa halaman ini memulai setiap percobaan dengan garis dan letak penggeser yang berbeda?', a: 'Supaya kamu tidak bisa mengingat letak penggeser yang benar. Kamu harus melihat garisnya setiap kali. Hanya dengan begitu percobaan ini mengukur matamu, bukan ingatanmu.' },
        { q: 'Cangkir putih di tempat teduh dan cangkir abu-abu di bawah sinar matahari mengirim cahaya sama banyak ke matamu. Mengapa berguna bahwa cangkir putih itu tetap tampak putih?', a: 'Kamu ingin tahu seperti apa cangkirnya, bukan berapa banyak cahaya yang dikirimnya saat itu. Otak memperhitungkan tempat teduh, sehingga kamu mengenali cangkir yang sama di bawah sinar matahari maupun di tempat teduh.' },
      ],
    },
    quiz: {
      en: [
        {
          q: 'Use the simulation. Choose Ebbinghaus, switch on the ruler and measure both orange discs. What do you find?',
          options: [
            { text: 'Left 16 mm, right 20 mm', why: 'That may be how it looks. Put the 0 exactly at the left edge of the disc and read the number at its right edge.' },
            { text: 'Both 18 mm', why: 'The ruler shows 18 mm for both discs. Only the circles around them differ.', right: true },
            { text: 'Left 20 mm, right 16 mm', why: 'Measure again. The upper edge of the ruler must run through the middle of the disc.' },
          ],
        },
        {
          q: 'You have measured two lines, and both are equally long. You put the ruler away and look again. What do most people see?',
          options: [
            { text: 'The lines look equal now, because they know the answer.', why: 'Knowing does not change the picture much. Try it with a figure on this page.' },
            { text: 'The other line looks longer now.', why: 'Measuring does not turn an illusion round.' },
            { text: 'One line still looks longer.', why: 'What we see and what we know are partly separate, so the illusion stays.', right: true },
          ],
        },
        {
          q: 'A sheet of white paper in the shade of a tree still looks white, although a grey stone in the sun sends just as much light to your eye. Why?',
          options: [
            { text: 'The brain compares the paper with what is around it and allows for the shade.', why: 'The checker shadow works in the same way. Here it helps you to see what the paper is really like.', right: true },
            { text: 'The eye measures the light and finds more light from the paper.', why: 'Both send equally much light. Light alone cannot tell them apart.' },
            { text: 'White things shine a little by themselves in the shade.', why: 'Paper sends back light that falls on it. It has no light of its own.' },
          ],
        },
        {
          q: 'Four students set a disc by eye, three times each. Whose errors show best that something in the figure misled them?',
          options: [
            { text: 'Ani: +4%, −5%, +2%', why: 'Her errors go in both directions. She is only a little inexact.' },
            { text: 'Beni: 0%, +1%, −1%', why: 'He is almost exact.' },
            { text: 'Citra: +15%, −14%, +1%', why: 'She is very inexact, but not in one direction. The average is close to 0.' },
            { text: 'Dodi: −11%, −13%, −12%', why: 'All his errors go in one direction and are nearly equal. That is not chance.', right: true },
          ],
        },
      ],
      id: [
        {
          q: 'Gunakan simulasi. Pilih Ebbinghaus, nyalakan penggaris, dan ukur kedua lingkaran jingga. Apa hasilnya?',
          options: [
            { text: 'Kiri 16 mm, kanan 20 mm', why: 'Mungkin begitulah tampaknya. Letakkan angka 0 tepat di tepi kiri lingkaran dan baca angka di tepi kanannya.' },
            { text: 'Keduanya 18 mm', why: 'Penggaris menunjukkan 18 mm untuk kedua lingkaran. Yang berbeda hanya lingkaran di sekitarnya.', right: true },
            { text: 'Kiri 20 mm, kanan 16 mm', why: 'Ukur lagi. Tepi atas penggaris harus melewati tengah lingkaran.' },
          ],
        },
        {
          q: 'Kamu sudah mengukur dua garis, dan keduanya sama panjang. Penggarisnya kamu singkirkan, lalu kamu melihat lagi. Apa yang dilihat kebanyakan orang?',
          options: [
            { text: 'Kedua garis sekarang tampak sama, karena mereka tahu jawabannya.', why: 'Mengetahui jawabannya hampir tidak mengubah apa yang terlihat. Coba dengan sebuah gambar di halaman ini.' },
            { text: 'Sekarang garis yang lain tampak lebih panjang.', why: 'Mengukur tidak membalik sebuah ilusi.' },
            { text: 'Salah satu garis tetap tampak lebih panjang.', why: 'Apa yang kita lihat dan apa yang kita ketahui sebagian terpisah, jadi ilusinya tetap ada.', right: true },
          ],
        },
        {
          q: 'Selembar kertas putih di bawah pohon yang teduh tetap tampak putih, padahal batu abu-abu di bawah sinar matahari mengirim cahaya sama banyak ke matamu. Mengapa?',
          options: [
            { text: 'Otak membandingkan kertas dengan hal-hal di sekitarnya dan memperhitungkan tempat teduh.', why: 'Bayangan papan catur bekerja dengan cara yang sama. Di sini hal itu membantumu melihat seperti apa kertas itu sebenarnya.', right: true },
            { text: 'Mata mengukur cahaya dan menemukan lebih banyak cahaya dari kertas.', why: 'Keduanya mengirim cahaya sama banyak. Dari cahaya saja, keduanya tidak bisa dibedakan.' },
            { text: 'Benda putih sedikit bersinar sendiri di tempat teduh.', why: 'Kertas memantulkan cahaya yang jatuh padanya. Kertas tidak punya cahaya sendiri.' },
          ],
        },
        {
          q: 'Empat siswa mengatur sebuah lingkaran dengan mata, masing-masing tiga kali. Kesalahan siapa yang paling jelas menunjukkan bahwa sesuatu di gambar menipunya?',
          options: [
            { text: 'Ani: +4%, −5%, +2%', why: 'Kesalahannya ke dua arah. Ia hanya sedikit kurang teliti.' },
            { text: 'Beni: 0%, +1%, −1%', why: 'Ia hampir tepat.' },
            { text: 'Citra: +15%, −14%, +1%', why: 'Ia sangat kurang teliti, tetapi tidak ke satu arah. Rata-ratanya mendekati 0.' },
            { text: 'Dodi: −11%, −13%, −12%', why: 'Semua kesalahannya ke satu arah dan hampir sama besar. Itu bukan kebetulan.', right: true },
          ],
        },
      ],
    },
    teacher: {
      en: {
        goal: 'Students measure how far their own eyes are off, and tell a small inexactness from an error that has a cause.',
        time: 'One lesson of 40 minutes. In a lesson of 35 minutes leave out step 4 of the lab.',
        before: [
          'Nothing on this page flashes. Still, stripes and rays can be unpleasant to look at, and in a few people with photosensitive epilepsy strong stripes can start a seizure. Ask beforehand, and let these students leave out the café wall and Hering.',
          'Show Müller-Lyer without the ruler. Each student writes down which line looks longer. Count the votes, but do not say who is right.',
          'Everyone writes a prediction with a number of percent before the first try.',
        ],
        during: [
          'Each student needs nine tries. In pairs, one sets and the other writes. The partner says nothing while the first one is setting.',
          'Watch that nobody holds a ruler or a finger against the screen in the lab. In "Try this" they may.',
          'Ask: "Why do we take three tries and not one?" (One try can be off by chance.)',
        ],
        after: [
          'Collect the averages with and without fins on the board. Do most of them go in one direction? How different are the students?',
          'Open "what is known, and what is not" under two figures. Let students say in their own words which part is open. What experiment could help to decide?',
          'Talk about other cases in which people measure because eyes can be wrong: a referee, a pilot, a builder, a doctor who reads an X-ray.',
        ],
        answers: [
          'Lab: the numbers are different for each person, screen and distance, so this page gives no normal value. Expect small errors in both directions without fins. With fins most people make the lower line too long, with + in each try. A few will hardly be misled. That is a correct result too.',
          'Step 4, for most people: Ponzo −, Ebbinghaus −, Hering −, checker shadow −, café wall +. With the café wall the sign says on which side the top row is higher: + is the right side.',
          'Figures, measured: Müller-Lyer 64 mm and 64 mm, Ponzo 30 mm and 30 mm, Ebbinghaus 18 mm and 18 mm, Hering 44 mm in the middle and at the ends, café wall 10 mm for each row, checker shadow grey 132 and 132.',
          'Try this 1: the lines are level. One way is the ruler along a grey line. The other way is to switch off "Show the extras around it": without the tiles the lines look level at once.',
          'Try this 2: lay the strip over A and B at once. It has one grey all over, and its ends cannot be seen on either tile. So both tiles have its grey. Switching off the extras also shows two equal greys.',
          'Try this 3: this is possible with some skill. It helps to cover the railway with two sheets of paper, to look at the ends of the bars one after the other, or to compare a bar with the width of a finger. All of these take away the surroundings or bring in a measure.',
        ],
        listen: '"I was wrong, so my eyes are bad." Ask: "How many of us were off in the same direction? Are all our eyes bad?"',
        oneDevice: 'Show the page on the board and choose "Set it yourself". One student moves the slider, and the class calls "stop" when the lines look equal. Write down the error. Take six tries, three without and three with fins. Students at the back and at the front can compare whether distance matters.',
      },
      id: {
        goal: 'Siswa mengukur seberapa jauh matanya sendiri meleset, dan membedakan ketidaktelitian kecil dari kesalahan yang punya penyebab.',
        time: 'Satu jam pelajaran (40 menit). Jika hanya 35 menit, lewati langkah 4 pada lab.',
        before: [
          'Tidak ada yang berkedip di halaman ini. Namun, pola garis dan garis yang memancar bisa terasa tidak nyaman, dan pada sebagian kecil orang dengan epilepsi fotosensitif, pola garis yang kuat bisa memicu kejang. Tanyakan sebelumnya, dan izinkan siswa tersebut melewati dinding kafe dan Hering.',
          'Tampilkan Müller-Lyer tanpa penggaris. Setiap siswa menulis garis mana yang tampak lebih panjang. Hitung suaranya, tetapi jangan katakan siapa yang benar.',
          'Setiap siswa menulis prediksi dengan angka persen sebelum percobaan pertama.',
        ],
        during: [
          'Setiap siswa melakukan sembilan percobaan. Berpasangan: satu mengatur, satu mencatat. Pencatat tidak berkomentar saat temannya mengatur.',
          'Perhatikan agar tidak ada yang menempelkan penggaris atau jari ke layar selama lab. Pada "Coba ini" hal itu boleh.',
          'Tanyakan: "Mengapa kita mencoba tiga kali, bukan sekali?" (Satu percobaan bisa meleset karena kebetulan.)',
        ],
        after: [
          'Kumpulkan rata-rata dengan sirip dan tanpa sirip di papan tulis. Apakah sebagian besar ke satu arah? Seberapa berbeda hasil antarsiswa?',
          'Buka "apa yang sudah diketahui dan apa yang belum" di bawah dua gambar. Minta siswa menjelaskan dengan kata-kata sendiri bagian mana yang belum pasti. Percobaan apa yang bisa membantu memutuskannya?',
          'Bicarakan contoh lain saat orang mengukur karena mata bisa keliru: wasit, pilot, tukang bangunan, dokter yang membaca foto rontgen.',
        ],
        answers: [
          'Lab: angkanya berbeda untuk setiap orang, layar, dan jarak, jadi halaman ini tidak memberi nilai normal. Tanpa sirip, kesalahannya biasanya kecil dan ke dua arah. Dengan sirip, kebanyakan orang membuat garis bawah terlalu panjang, dengan tanda + pada setiap percobaan. Beberapa siswa hampir tidak tertipu. Itu juga hasil yang benar.',
          'Langkah 4, untuk kebanyakan orang: Ponzo −, Ebbinghaus −, Hering −, bayangan papan catur −, dinding kafe +. Pada dinding kafe, tandanya menunjukkan di sisi mana baris atas lebih tinggi: + berarti di kanan.',
          'Hasil ukur gambar: Müller-Lyer 64 mm dan 64 mm, Ponzo 30 mm dan 30 mm, Ebbinghaus 18 mm dan 18 mm, Hering 44 mm di tengah dan di ujung, dinding kafe 10 mm untuk setiap baris, bayangan papan catur abu-abu 132 dan 132.',
          'Coba ini 1: garisnya mendatar. Cara pertama: menempelkan penggaris pada garis abu-abu. Cara kedua: mematikan "Tampilkan gambar tambahan". Tanpa ubin, garisnya langsung tampak mendatar.',
          'Coba ini 2: letakkan kertas di atas A dan B sekaligus. Abu-abunya sama di semua bagian, dan ujungnya tidak terlihat di kedua petak. Jadi, kedua petak memiliki abu-abu yang sama dengan kertas itu. Mematikan gambar tambahan juga menunjukkan dua abu-abu yang sama.',
          'Coba ini 3: bisa, dengan sedikit latihan. Yang membantu: menutup relnya dengan dua lembar kertas, melihat ujung batang satu per satu, atau membandingkan batang dengan lebar jari. Semua cara itu menghilangkan gambar di sekitarnya atau memakai pembanding.',
        ],
        listen: '"Aku salah, berarti mataku jelek." Tanyakan: "Berapa banyak dari kita yang meleset ke arah yang sama? Apakah mata kita semua jelek?"',
        oneDevice: 'Tampilkan halaman ini di papan dan pilih "Atur sendiri". Seorang siswa menggeser penggeser, dan kelas berseru "stop" saat kedua garis tampak sama panjang. Catat kesalahannya. Lakukan enam percobaan, tiga tanpa sirip dan tiga dengan sirip. Siswa di belakang dan di depan bisa membandingkan apakah jarak berpengaruh.',
      },
    },
  },
};
