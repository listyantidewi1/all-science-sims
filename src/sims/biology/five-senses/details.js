// Long-form text for the sim page, written for students of grades 3 and 4 and their teachers.
export default {
  objectives: {
    en: [
      'Name the five senses and their organs, and say which senses get a message from a thing.',
      'Follow a message from the sense organ along the nerve to the brain.',
      'Find out how the nose helps the tongue when you eat.',
      'Measure on which parts of the skin the sense of touch is finest.',
    ],
    id: [
      'Menyebutkan lima indra dan alat indranya, serta menentukan indra mana yang mendapat pesan dari sebuah benda.',
      'Mengikuti pesan dari alat indra lewat saraf sampai ke otak.',
      'Mencari tahu bagaimana hidung membantu lidah saat kamu makan.',
      'Mengukur di bagian kulit mana perabaan paling peka.',
    ],
  },
  tryThis: {
    en: [
      'Put the salt on the mat and ask all five senses. Then do the same with the sugar. Which sense can tell these two apart?',
      'Taste the mango with the nose open. Then switch on “Hold the nose closed” and taste it again. What does the brain still get to know? What is missing? Does the closed nose change the sugar too?',
      'Play “What is in the bag?” three times. Begin with a different sense each time. Which first question helped you most? Which things can still be mixed up after it?',
    ],
    id: [
      'Letakkan garam di atas alas dan tanyakan pada kelima indra. Lalu lakukan hal yang sama dengan gula. Indra mana yang bisa membedakan keduanya?',
      'Cicipi mangga dengan hidung terbuka. Lalu nyalakan “Tutup hidungnya” dan cicipi lagi. Apa yang masih diketahui otak? Apa yang hilang? Apakah hidung yang ditutup juga mengubah rasa gula?',
      'Mainkan “Apa isi kantongnya?” tiga kali. Mulailah dengan indra yang berbeda setiap kali. Pertanyaan pertama mana yang paling membantu? Benda mana yang masih bisa tertukar setelah itu?',
    ],
  },

  learn: {
    background: {
      en: [
        'Your body finds out about the world with five senses. The eyes see light and colours. The ears hear sounds. The nose smells tiny bits of things that float in the air. The tongue tastes food: sweet, salty, sour, bitter and savoury. The skin feels touch, pressure, heat, cold and pain. Eyes, ears, nose, tongue and skin are called sense organs.',
        'A sense organ does not understand anything by itself. It turns light, sound, smell, taste or touch into messages. The messages run along nerves to the brain. Nerves are like very thin cables inside your body. The brain puts all the messages together. Only then do you know: this is a mango.',
        'When you eat, the tongue does not work alone. While you chew, the smell of the food rises from the mouth into the nose. Taste and smell together make the flavour. That is why food seems dull when a cold blocks your nose: you can still taste sweet or sour, but the smell is missing.',
        'Every part of the tongue that tastes can notice all five tastes. Old books show a “tongue map” with one place for sweet and another for bitter. This map is wrong.',
        'Skin does not feel equally well everywhere. In some places the nerve ends for touch lie close together, in others far apart. You can test it: touch the skin with two points at the same moment. If they are too close together, they feel like one point.',
      ],
      id: [
        'Tubuhmu mengenali dunia dengan lima indra. Mata melihat cahaya dan warna. Telinga mendengar bunyi. Hidung mencium bagian benda yang sangat kecil dan melayang di udara. Lidah mengecap rasa makanan: manis, asin, asam, pahit, dan gurih. Kulit merasakan sentuhan, tekanan, panas, dingin, dan nyeri. Mata, telinga, hidung, lidah, dan kulit disebut alat indra.',
        'Alat indra tidak memahami apa pun sendirian. Alat indra mengubah cahaya, bunyi, bau, rasa, atau sentuhan menjadi pesan. Pesan itu berjalan lewat saraf ke otak. Saraf mirip kabel yang sangat tipis di dalam tubuhmu. Otak menggabungkan semua pesan. Barulah kamu tahu: ini mangga.',
        'Saat kamu makan, lidah tidak bekerja sendirian. Saat kamu mengunyah, bau makanan naik dari mulut ke hidung. Rasa di lidah dan bau bersama-sama membentuk cita rasa. Karena itu makanan terasa hambar saat hidungmu tersumbat karena pilek: manis atau asam masih terasa, tetapi baunya hilang.',
        'Setiap bagian lidah yang bisa mengecap dapat mengenali kelima rasa. Buku lama menampilkan “peta lidah” dengan satu tempat untuk manis dan tempat lain untuk pahit. Peta itu salah.',
        'Kepekaan kulit tidak sama di semua tempat. Di beberapa tempat ujung saraf peraba letaknya rapat, di tempat lain renggang. Kamu bisa mengujinya: sentuh kulit dengan dua titik pada saat yang sama. Kalau jaraknya terlalu dekat, keduanya terasa seperti satu titik.',
      ],
    },
    figure: {
      caption: {
        en: 'Each sense organ turns what reaches it into messages for the brain. When you chew, the smell of the food also gets from the mouth into the nose.',
        id: 'Setiap alat indra mengubah apa yang diterimanya menjadi pesan untuk otak. Saat kamu mengunyah, bau makanan juga masuk dari mulut ke hidung.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const skin = 'fill="#d9a27e" stroke="#7a4a2c" stroke-width="1.6"';
        const icons = [
          `<path d="M-24 0Q0 -21 24 0Q0 21 -24 0Z" fill="#fff" stroke="#7a4a2c" stroke-width="1.8"/><circle r="9.5" fill="#7a4a24"/><circle r="4.4" fill="#111"/><circle cx="-3" cy="-4" r="2" fill="#fff"/>`,
          `<path d="M-6 20C-16 6 -16 -18 2 -22C20 -24 22 -2 12 8C8 13 8 22 0 24C-3 24 -5 22 -6 20Z" ${skin}/><path d="M-5 -6C-3 -15 12 -15 12 -4C11 3 3 2 4 10" fill="none" stroke="#7a4a2c" stroke-width="2.4"/>`,
          `<path d="M4 -24C2 -8 -20 6 -20 13C-20 19 -12 20 -6 17C-3 23 10 23 14 15C20 2 16 -14 16 -24" ${skin}/><path d="M-5 16Q-2 9 5 12" fill="none" stroke="#5a2f18" stroke-width="3"/>`,
          `<path d="M-22 -14Q0 -24 22 -14Q0 -6 -22 -14Z" fill="#7a1f22"/><path d="M-15 -12Q0 -17 15 -12V6Q15 23 0 23Q-15 23 -15 6Z" fill="#ec8f8b" stroke="#98383c" stroke-width="1.8"/><path d="M0 -8V12" stroke="#98383c" stroke-width="1.6"/>`,
          `<path d="M-12 24V6L-17 -8Q-18 -13 -14 -13L-8 -1L-10 -20Q-9 -24 -5 -22L-1 -4L1 -23Q4 -27 7 -23L6 -4L12 -18Q16 -20 17 -16L13 2L20 -3Q25 -4 24 0L14 14L11 24Z" ${skin}/>`,
        ];
        const rows = [
          [L('light', 'cahaya'), L('eyes', 'mata')], [L('sound', 'bunyi'), L('ears', 'telinga')], [L('smell', 'bau'), L('nose', 'hidung')],
          [L('taste', 'rasa'), L('tongue', 'lidah')], [L('touch, heat', 'sentuhan, panas'), L('skin', 'kulit')],
        ];
        const Y = (i) => 32 + i * 62;
        return `
<svg viewBox="0 0 344 316" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Light goes to the eyes, sound to the ears, smell to the nose, taste to the tongue, touch and heat to the skin. From each organ a nerve goes to the brain. An arrow leads from the tongue to the nose.', 'Cahaya menuju mata, bunyi menuju telinga, bau menuju hidung, rasa menuju lidah, sentuhan dan panas menuju kulit. Dari setiap alat indra ada saraf ke otak. Sebuah panah menuju dari lidah ke hidung.')}">
  <defs><marker id="fsA" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" refX="6" refY="5.5" orient="auto"><path d="M0 0L11 5.5L0 11z" fill="#c2410c"/></marker></defs>
  <style>text{font:600 14px system-ui,sans-serif;fill:currentColor}.o{font-weight:800}.a{fill:none;stroke:#c2410c;stroke-width:2.5}</style>
  ${rows.map(([what, organ], i) => {
    const y = Y(i), words = what.split(', ');
    return `${words.map((w, k) => `<text x="0" y="${y + 5 + (words.length > 1 ? k * 17 - 8 : 0)}">${w}${k < words.length - 1 ? ',' : ''}</text>`).join('')}<path d="M74 ${y}H86" class="a" marker-end="url(#fsA)"/><path d="M138 ${y}C214 ${y} 216 ${134 + (y - 156) * 0.32} 258 ${142 + (y - 156) * 0.2}" fill="none" stroke="#7a5a00" stroke-width="6"/><path d="M138 ${y}C214 ${y} 216 ${134 + (y - 156) * 0.32} 258 ${142 + (y - 156) * 0.2}" fill="none" stroke="#f2c230" stroke-width="3.4"/><g transform="translate(118 ${y})">${icons[i]}</g><text x="147" y="${y + (i > 2 ? 21 : -11)}" class="o">${organ}</text>`;
  }).join('')}
  <path d="M98 ${Y(3) - 10}Q82 ${Y(2) + 32} 95 ${Y(2) + 17}" class="a" marker-end="url(#fsA)"/>
  <g transform="translate(-60 0)"><path d="M312 150C294 128 306 98 334 100C344 84 376 88 380 106C400 112 402 142 388 152C388 170 366 178 356 168C338 180 314 172 312 150Z" fill="#eeb0a8" stroke="#8f4a44" stroke-width="2"/>
  <path d="M322 146C326 132 340 138 340 126M334 100C338 112 350 110 350 120M362 104C358 118 374 118 368 132M388 152C378 150 374 142 362 146M356 168C352 158 342 160 340 150" fill="none" stroke="#8f4a44" stroke-width="1.8"/>
  <text x="350" y="202" text-anchor="middle" class="o">${L('brain', 'otak')}</text></g><text x="232" y="44" text-anchor="middle">${L('nerve', 'saraf')}</text><path d="M230 50L213 65" stroke="currentColor" stroke-width="1.4"/>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'We have five senses: sight, hearing, smell, taste and touch. The sense organs are the eyes, ears, nose, tongue and skin.',
        'Sense organs turn light, sound, smell, taste and touch into messages. Nerves carry the messages to the brain.',
        'One thing can send messages to several senses at once. The brain puts them together.',
        'Flavour is taste and smell together.',
        'Touch is finest where many nerve ends lie close together.',
      ],
      id: [
        'Kita punya lima indra: penglihatan, pendengaran, penciuman, pengecapan, dan perabaan. Alat indranya adalah mata, telinga, hidung, lidah, dan kulit.',
        'Alat indra mengubah cahaya, bunyi, bau, rasa, dan sentuhan menjadi pesan. Saraf membawa pesan itu ke otak.',
        'Satu benda bisa mengirim pesan ke beberapa indra sekaligus. Otak menggabungkannya.',
        'Cita rasa adalah gabungan rasa di lidah dan bau.',
        'Perabaan paling peka di tempat yang ujung sarafnya banyak dan rapat.',
      ],
    },
    vocabulary: {
      en: [
        ['Sense', 'A way for your body to notice something: sight, hearing, smell, taste or touch.'],
        ['Sense organ', 'The part of the body that does it: eye, ear, nose, tongue or skin.'],
        ['Nerve', 'A very thin thread in the body. It carries messages to the brain and back.'],
        ['Brain', 'The organ in your head that puts all the messages together.'],
        ['Flavour', 'What you notice when you eat: taste and smell together.'],
        ['Taste bud', 'A tiny group of cells on the tongue that notices tastes.'],
        ['Savoury', 'The fifth taste, for example of broth or fried prawns. It is also called umami.'],
      ],
      id: [
        ['Indra', 'Kemampuan tubuh untuk mengenali sesuatu: penglihatan, pendengaran, penciuman, pengecapan, atau perabaan.'],
        ['Alat indra', 'Bagian tubuh yang melakukannya: mata, telinga, hidung, lidah, atau kulit.'],
        ['Saraf', 'Benang yang sangat tipis di dalam tubuh. Saraf membawa pesan ke otak dan sebaliknya.'],
        ['Otak', 'Organ di dalam kepala yang menggabungkan semua pesan.'],
        ['Cita rasa', 'Apa yang kamu rasakan saat makan: gabungan rasa di lidah dan bau.'],
        ['Kuncup pengecap', 'Kumpulan sel yang sangat kecil di lidah dan mengenali rasa.'],
        ['Gurih', 'Rasa kelima, misalnya rasa kaldu atau udang goreng. Disebut juga umami.'],
      ],
    },
    misconceptions: {
      en: [
        ['Sweet is tasted at the tip of the tongue and bitter at the back.', 'Every part of the tongue with taste buds notices all five tastes. Some places are only a little more sensitive than others.'],
        ['The tongue alone tells us how food tastes.', 'The tongue tells sweet, salty, sour, bitter and savoury. Whether it is mango or orange, the nose tells mostly.'],
        ['The eyes see and the ears hear by themselves.', 'They only send messages. You see and hear when the brain has worked on them.'],
        ['Only the hands can feel.', 'The skin feels all over the body. But it does not feel equally well everywhere.'],
      ],
      id: [
        ['Manis dirasakan di ujung lidah dan pahit di pangkal lidah.', 'Setiap bagian lidah yang punya kuncup pengecap mengenali kelima rasa. Beberapa tempat hanya sedikit lebih peka.'],
        ['Hanya lidah yang menentukan cita rasa makanan.', 'Lidah mengenali manis, asin, asam, pahit, dan gurih. Untuk tahu apakah itu mangga atau jeruk, yang paling membantu adalah hidung.'],
        ['Mata melihat dan telinga mendengar sendirian.', 'Keduanya hanya mengirim pesan. Kamu melihat dan mendengar setelah otak mengolahnya.'],
        ['Hanya tangan yang bisa meraba.', 'Kulit di seluruh tubuh bisa merasakan. Namun, kepekaannya tidak sama di semua tempat.'],
      ],
    },
    realWorld: {
      en: [
        'People who cannot see read Braille with their fingertips. The letters are small raised dots, about 2.5 mm apart.',
        'Cooks smell the food again and again while they cook, because the smell tells them more than the tongue alone.',
        'The smell of cooking gas is added on purpose. The gas itself has no smell, so the nose could not warn us of a leak.',
        'Loud sound can harm the ears for ever, and looking into the sun harms the eyes. Turn the sound down, wear ear protection near loud machines, and never look into the sun.',
      ],
      id: [
        'Orang yang tidak bisa melihat membaca huruf Braille dengan ujung jari. Hurufnya berupa titik kecil yang menonjol dengan jarak sekitar 2,5 mm.',
        'Juru masak sering mencium masakannya, karena baunya memberi tahu lebih banyak daripada lidah saja.',
        'Bau gas elpiji sengaja ditambahkan. Gasnya sendiri tidak berbau, jadi tanpa bau tambahan hidung tidak bisa memperingatkan kita saat ada kebocoran.',
        'Bunyi yang keras bisa merusak telinga selamanya, dan menatap matahari merusak mata. Kecilkan suaranya, pakai pelindung telinga di dekat mesin yang bising, dan jangan pernah menatap matahari.',
      ],
    },
    questions: {
      en: [
        { q: 'You peel an orange in a dark room. Which senses tell you that it is an orange, and what does each one tell?', a: 'The skin feels a round thing with a soft, bumpy peel and wet juice. The nose smells orange. If you taste it, the tongue tells sweet and sour. The ears may hear the peel tear. Only the eyes have little to tell.' },
        { q: 'Why is it useful that the fingertips feel finer than the back or the arm?', a: 'With the fingertips we find, hold and work with small things: a needle, a button, a grain of rice. The back and the arm mostly have to notice that something touches them at all.' },
        { q: 'Which warnings do your senses give you at home and in the street? Find one for each sense.', a: 'For example: the eyes see a red light, the ears hear a horn, the nose smells smoke, the tongue notices milk that has gone sour, the skin feels a hot pan.' },
      ],
      id: [
        { q: 'Kamu mengupas jeruk di ruangan gelap. Indra mana yang memberi tahu bahwa itu jeruk, dan apa pesannya masing-masing?', a: 'Kulit merasakan benda bulat dengan kulit buah yang lunak dan tidak rata, serta air jeruk yang basah. Hidung mencium bau jeruk. Kalau dicicipi, lidah merasakan manis dan asam. Telinga mungkin mendengar kulit buahnya robek. Hanya mata yang hampir tidak mendapat pesan.' },
        { q: 'Mengapa berguna bahwa ujung jari lebih peka daripada punggung atau lengan?', a: 'Dengan ujung jari kita mencari, memegang, dan mengerjakan benda kecil: jarum, kancing, sebutir beras. Punggung dan lengan cukup merasakan bahwa ada sesuatu yang menyentuh.' },
        { q: 'Peringatan apa yang diberikan indramu di rumah dan di jalan? Cari satu contoh untuk setiap indra.', a: 'Misalnya: mata melihat lampu merah, telinga mendengar klakson, hidung mencium asap, lidah merasakan susu yang sudah basi, kulit merasakan panci yang panas.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Use the touch test in the simulation. The two points are 12 mm apart. Where does the brain feel two points?', options: [
          { text: 'Only on the fingertip', why: 'The fingertip does feel two points. But test the other places at 12 mm too.' },
          { text: 'On the fingertip and on the palm', why: 'Yes. The fingertip needs a gap of 3 mm and the palm 10 mm. The other two places need more than 12 mm.', right: true },
          { text: 'On the fingertip, the palm and the forehead', why: 'On the forehead 12 mm still feels like one point. Set the forehead and touch.' },
          { text: 'On all four places', why: 'Test the forearm at 12 mm. The brain feels only one point there.' },
        ] },
        { q: 'A friend says: “Only the tip of the tongue tastes sweet.” What is a fair test?', options: [
          { text: 'Look at the tongue in a mirror and search for the sweet place.', why: 'You see bumps, but you cannot see what they taste.' },
          { text: 'Taste sugar with the tip and salt with the side.', why: 'Here two things change at once: the place and the food. Then you cannot compare.' },
          { text: 'Put sugar water on the tip and then on the side of the tongue, each time with a clean cotton bud.', why: 'Yes. Only the place changes. You will taste sweet in both places.', right: true },
        ] },
        { q: 'Rina has a cold and her nose is blocked. She drinks orange juice. It is only sweet and sour, not like orange. Why?', options: [
          { text: 'The smell of the juice does not get to the smell cells in her nose.', why: 'Yes. The tongue still tells sweet and sour. The rest of the flavour comes from the smell.', right: true },
          { text: 'A cold makes the tongue stop working.', why: 'Her tongue still works: she tastes sweet and sour.' },
          { text: 'The juice has lost its smell.', why: 'Her brother can smell it well. The nose is blocked, the juice has not changed.' },
        ] },
        { q: 'A dentist gives an injection. The drill touches the tooth, but the child feels no pain. What has the injection stopped?', options: [
          { text: 'The drill: it does not really touch the tooth.', why: 'The drill does touch the tooth. The child can hear it.' },
          { text: 'The message in the nerve on its way to the brain', why: 'Yes. Without a message the brain does not know about the drill.', right: true },
          { text: 'The brain: it is asleep.', why: 'The child is awake and can hear, see and answer. So the brain works.' },
        ] },
      ],
      id: [
        { q: 'Pakai tes peraba di simulasi. Jarak kedua titik 12 mm. Di mana otak merasakan dua titik?', options: [
          { text: 'Hanya di ujung jari', why: 'Ujung jari memang merasakan dua titik. Tetapi, uji juga tempat lain pada 12 mm.' },
          { text: 'Di ujung jari dan di telapak tangan', why: 'Benar. Ujung jari memerlukan jarak 3 mm dan telapak tangan 10 mm. Dua tempat yang lain memerlukan lebih dari 12 mm.', right: true },
          { text: 'Di ujung jari, telapak tangan, dan dahi', why: 'Di dahi, 12 mm masih terasa seperti satu titik. Pilih dahi, lalu sentuh.' },
          { text: 'Di keempat tempat', why: 'Uji lengan bawah pada 12 mm. Di sana otak hanya merasakan satu titik.' },
        ] },
        { q: 'Seorang teman berkata: “Hanya ujung lidah yang merasakan manis.” Bagaimana cara mengujinya dengan adil?', options: [
          { text: 'Melihat lidah di cermin dan mencari tempat untuk rasa manis.', why: 'Kamu melihat bintil, tetapi tidak bisa melihat rasa apa yang dikenalinya.' },
          { text: 'Mengecap gula dengan ujung lidah dan garam dengan sisi lidah.', why: 'Di sini dua hal berubah sekaligus: tempatnya dan makanannya. Hasilnya tidak bisa dibandingkan.' },
          { text: 'Mengoleskan air gula di ujung lidah, lalu di sisi lidah, setiap kali dengan kapas lidi yang bersih.', why: 'Benar. Hanya tempatnya yang berubah. Kamu akan merasakan manis di kedua tempat.', right: true },
        ] },
        { q: 'Rina pilek dan hidungnya tersumbat. Ia minum jus jeruk. Rasanya hanya manis dan asam, tidak seperti jeruk. Mengapa?', options: [
          { text: 'Bau jus tidak sampai ke sel pembau di dalam hidungnya.', why: 'Benar. Lidah masih mengenali manis dan asam. Bagian lain dari cita rasa datang dari baunya.', right: true },
          { text: 'Pilek membuat lidah berhenti bekerja.', why: 'Lidahnya masih bekerja: ia merasakan manis dan asam.' },
          { text: 'Jusnya kehilangan bau.', why: 'Adiknya bisa mencium baunya dengan jelas. Yang tersumbat hidungnya, jusnya tidak berubah.' },
        ] },
        { q: 'Dokter gigi memberi suntikan. Bor menyentuh gigi, tetapi anak itu tidak merasa sakit. Apa yang dihentikan oleh suntikan?', options: [
          { text: 'Bornya: sebenarnya bor tidak menyentuh gigi.', why: 'Bornya menyentuh gigi. Anak itu bisa mendengarnya.' },
          { text: 'Pesan di dalam saraf yang sedang menuju otak', why: 'Benar. Tanpa pesan, otak tidak tahu tentang bornya.', right: true },
          { text: 'Otaknya: otaknya tidur.', why: 'Anak itu sadar, bisa mendengar, melihat, dan menjawab. Jadi, otaknya bekerja.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students can say which senses get a message from a thing, follow the message to the brain, and show with their own numbers that skin does not feel equally well everywhere.',
        time: 'Two lessons of 35 minutes. Lesson 1: 5 to guess, 10 for “Ask the five senses”, 10 for the bag game, 10 for the taste test with sweets. Lesson 2: 5 for the prediction, 10 for the lab in the simulation, 15 for the test with a partner, 5 to talk.',
        before: [
          'For lesson 1: fruit sweets of three flavours. They feel the same in the mouth, so only the smell tells them apart. Ask about allergies first, and let everyone wash their hands.',
          'For lesson 2: one clean paper clip and one ruler for each pair. Bend the clip into a U and make sure that the ends are not sharp.',
          'The picture shows an open mouth and a visible brain. Say that this is a drawing that lets us look inside.',
        ],
        during: [
          'Let students say each message as a sentence: “The tongue tells the brain: sour.”',
          'Taste test: close your eyes, hold your nose, put a sweet in your mouth. Which flavour is it? Then let go of the nose. Never let anybody taste something unknown.',
          'In the lab students may move the slider in big steps first and in small steps near the change.',
          'With a real partner: both points must touch at the same moment and gently. The partner keeps the eyes closed and does not see the screen. Mix one point and two points as the simulation says. Never touch near the eyes.',
          'With 6 rounds, 3 right answers can be pure luck. Only 5 or 6 right answers show that the partner really feels the difference.',
        ],
        after: [
          'Put the results of all pairs in one table. How many pairs had more right answers on the fingertip than on the forearm?',
          'Ask where in the body a finer sense of touch would be useful, and where not.',
          'Look inside one organ together and let students explain the way of the message with the numbers in the picture.',
        ],
        answers: [
          'Prediction and lab: fingertip 3 mm, palm 10 mm, forehead 15 mm, forearm 35 mm. In the same order the window shows 241, 58, 48 and 13 dots. The more nerves in 1 cm × 1 cm, the smaller the gap that is felt.',
          'With the partner at 10 mm: on the fingertip mostly 5 or 6 of 6 right, on the forearm about 3 of 6, which is no better than luck. Real classes vary a lot. Small fingertips feel a little finer than big ones, and older people need bigger gaps.',
          'Task 1: only the tongue. Salt and sugar look and feel the same, make no sound and have almost no smell. Both get a message to 3 of 5 senses.',
          'Task 2: with the closed nose the brain still gets “sweet”. The smell of ripe fruit is missing, so it could be mango or sugar. The sugar does not change, because it has almost no smell.',
          'Task 3: the skin helps most. It tells 8 of the 10 things apart; only salt and sugar feel the same. The ears hear only the bell and the cracker. The nose finds mango, jasmine, coffee, lime and cracker. The tongue gets no message from things that are not food. But “not food” is a clue too: only the bell, the jasmine and the feather are left.',
          'Sources: gaps are rounded averages for adults (S. Weinstein, 1968). Numbers of touch nerves: Corniani and Saal, Journal of Neurophysiology, 2020 (fingertips 241, palm 58, forehead area of the face 48, arm 13 in 1 cm × 1 cm). The brain also gives more room to the fingertips; the simulation leaves this out. The two-point test is a rough measure: people sometimes guess right from other small signs.',
        ],
        listen: '“The tongue has a place for sweet and a place for bitter.” Many school books and exams still show this map. Let students test it with sugar water and a clean cotton bud. Listen also for “the eye understands what it sees”: ask where the message goes.',
        oneDevice: 'Play the bag game on the projector: the class votes which sense to ask next and gives a reason. For the lab let one student move the slider while everybody writes the numbers in the table. The partner test needs no device: the teacher calls “one” or “two” for all pairs in secret, for example with cards.',
      },
      id: {
        goal: 'Siswa dapat menentukan indra mana yang mendapat pesan dari sebuah benda, mengikuti pesannya sampai ke otak, dan menunjukkan dengan angkanya sendiri bahwa kepekaan kulit tidak sama di semua tempat.',
        time: 'Dua jam pelajaran, masing-masing 35 menit. Pelajaran 1: 5 menit menebak, 10 menit “Tanyakan pada lima indra”, 10 menit permainan kantong, 10 menit tes rasa dengan permen. Pelajaran 2: 5 menit prediksi, 10 menit lab di simulasi, 15 menit tes dengan teman, 5 menit diskusi.',
        before: [
          'Untuk pelajaran 1: permen buah dengan tiga cita rasa. Bentuknya terasa sama di mulut, jadi hanya baunya yang membedakan. Tanyakan dulu tentang alergi, dan minta semua mencuci tangan.',
          'Untuk pelajaran 2: satu klip kertas bersih dan satu penggaris untuk setiap pasangan. Bengkokkan klip menjadi huruf U dan pastikan ujungnya tidak tajam.',
          'Gambarnya menampilkan mulut terbuka dan otak yang terlihat. Jelaskan bahwa ini gambar untuk melihat ke dalam tubuh.',
        ],
        during: [
          'Minta siswa mengucapkan setiap pesan sebagai kalimat: “Lidah memberi tahu otak: asam.”',
          'Tes rasa: tutup mata, pencet hidung, masukkan permen ke mulut. Rasa buah apa itu? Lalu lepaskan hidungnya. Jangan biarkan siapa pun mencicipi sesuatu yang tidak dikenal.',
          'Di lab, siswa boleh menggeser dengan langkah besar dulu, lalu langkah kecil di dekat perubahannya.',
          'Dengan teman sungguhan: kedua ujung harus menyentuh pada saat yang sama dan pelan-pelan. Teman yang dites menutup mata dan tidak melihat layar. Campur satu ujung dan dua ujung sesuai petunjuk simulasi. Jangan menyentuh di dekat mata.',
          'Dalam 6 putaran, 3 jawaban benar bisa murni kebetulan. Hanya 5 atau 6 jawaban benar yang menunjukkan bahwa teman itu sungguh merasakan bedanya.',
        ],
        after: [
          'Kumpulkan hasil semua pasangan dalam satu tabel. Berapa pasangan yang jawaban benarnya lebih banyak di ujung jari daripada di lengan bawah?',
          'Tanyakan di bagian tubuh mana perabaan yang peka berguna, dan di mana tidak.',
          'Lihat bagian dalam satu alat indra bersama-sama. Minta siswa menjelaskan jalan pesannya dengan nomor di gambar.',
        ],
        answers: [
          'Prediksi dan lab: ujung jari 3 mm, telapak tangan 10 mm, dahi 15 mm, lengan bawah 35 mm. Dengan urutan yang sama, jendela menampilkan 241, 58, 48, dan 13 titik. Makin banyak saraf dalam 1 cm × 1 cm, makin kecil jarak yang bisa dirasakan.',
          'Dengan teman pada 10 mm: di ujung jari kebanyakan 5 atau 6 dari 6 benar, di lengan bawah sekitar 3 dari 6, sama saja dengan kebetulan. Hasil di kelas sungguhan sangat beragam. Ujung jari yang kecil sedikit lebih peka daripada yang besar, dan orang lanjut usia memerlukan jarak yang lebih besar.',
          'Tugas 1: hanya lidah. Garam dan gula tampak dan terasa sama di kulit, tidak berbunyi, dan hampir tidak berbau. Pesan dari keduanya sampai ke 3 dari 5 indra.',
          'Tugas 2: dengan hidung tertutup otak masih mendapat “manis”. Bau buah matang hilang, jadi bisa mangga atau gula. Rasa gula tidak berubah karena gula hampir tidak berbau.',
          'Tugas 3: kulit paling membantu. Kulit bisa membedakan 8 dari 10 benda; hanya garam dan gula yang terasa sama. Telinga hanya mendengar lonceng dan kerupuk. Hidung menemukan mangga, melati, kopi, jeruk nipis, dan kerupuk. Lidah tidak mendapat pesan dari benda yang bukan makanan. Tetapi, “bukan makanan” juga petunjuk: tinggal lonceng, melati, dan bulu ayam.',
          'Sumber: jaraknya adalah rata-rata yang dibulatkan untuk orang dewasa (S. Weinstein, 1968). Jumlah saraf peraba: Corniani dan Saal, Journal of Neurophysiology, 2020 (ujung jari 241, telapak tangan 58, daerah dahi pada wajah 48, lengan 13 dalam 1 cm × 1 cm). Otak juga menyediakan tempat lebih luas untuk ujung jari; simulasi tidak menampilkannya. Tes dua titik adalah ukuran kasar: kadang orang menebak benar dari tanda kecil lain.',
        ],
        listen: '“Lidah punya tempat untuk manis dan tempat untuk pahit.” Banyak buku pelajaran dan soal ujian masih menampilkan peta ini. Biarkan siswa mengujinya dengan air gula dan kapas lidi yang bersih. Perhatikan juga “mata memahami apa yang dilihatnya”: tanyakan ke mana pesannya pergi.',
        oneDevice: 'Mainkan permainan kantong dengan proyektor: kelas memilih indra yang ditanya berikutnya dan memberi alasan. Untuk lab, satu siswa menggeser penggeser dan semua menulis angkanya di tabel. Tes dengan teman tidak memerlukan perangkat: guru menunjukkan “satu” atau “dua” secara rahasia untuk semua pasangan, misalnya dengan kartu.',
      },
    },
  },
};
