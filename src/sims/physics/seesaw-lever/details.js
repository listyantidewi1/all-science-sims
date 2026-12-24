// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Say which two things decide which side of a seesaw goes down.',
      'Find places for two people of different weight so that the board is level.',
      'Discover a rule with weight and distance, and test it with your own measurements.',
    ],
    id: [
      'Menyebutkan dua hal yang menentukan sisi mana dari jungkat-jungkit yang turun.',
      'Menemukan tempat duduk untuk dua orang yang beratnya berbeda supaya papan mendatar.',
      'Menemukan aturan tentang berat dan jarak, lalu mengujinya dengan hasil pengukuranmu sendiri.',
    ],
  },
  tryThis: {
    en: [
      'Press Start again and send both riders back to the bench. Then press “Let go”. What does the empty board do? What could be the reason?',
      'Can Sari (20 kg) lift Mr Adi (60 kg)? Look for a mark for each of them.',
      'Doni weighs 25 kg. On this board only one of the other five people can be level with him. Who is it, and at which marks must the two sit?',
    ],
    id: [
      'Tekan Mulai lagi dan kembalikan kedua penumpang ke bangku. Lalu tekan “Lepaskan”. Apa yang terjadi pada papan yang kosong? Apa kira-kira sebabnya?',
      'Dapatkah Sari (20 kg) mengangkat Pak Adi (60 kg)? Cari satu tanda untuk masing-masing.',
      'Berat Doni 25 kg. Di papan ini hanya satu dari lima orang lainnya yang bisa seimbang dengannya. Siapa orangnya, dan di tanda berapa keduanya harus duduk?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'A seesaw is a long board that can turn around a point in the middle. This point is called the pivot. A bar that turns around a pivot is a lever. A rider on the left tries to turn the board one way, and a rider on the right tries to turn it the other way. The stronger side wins and goes down.',
        'Two things decide how strong a side is. The first is the weight: a heavier rider turns the board more strongly. The second is the distance from the pivot: the same rider turns the board more strongly from a place farther out. That is why a small child can lift a grown-up.',
        'Both things together are called the turning effect. You get it when you multiply the weight by the distance from the middle. Somebody of 50 kg at mark 1 has the turning effect 50 × 1 = 50. Somebody of 10 kg at mark 5 has 10 × 5 = 50 too. So these two would be balanced. The board is level when the turning effects of both sides are equal.',
        'Why does the distance help? When the board turns, a place far out moves a long way, and a place near the middle moves only a short way. The rider far out goes a long way down to lift the other one a little. You pay for the easy lifting with a longer way.',
        'The board has a weight too. But one half of it is on the left and the other half is on the right, just as far from the middle. So the two halves balance each other. That is why you need not count the board here. The simulation makes some things simpler. A real seesaw rubs a little at the pivot, and real riders lean forward or back. So a real board can also stay still when the two sides are not exactly equal. The riders here sit still, and the board becomes level by itself.',
      ],
      id: [
        'Jungkat-jungkit adalah papan panjang yang dapat berputar pada satu titik di tengah. Titik itu disebut titik tumpu. Batang yang berputar pada titik tumpu disebut tuas atau pengungkit. Penumpang di kiri memutar papan ke satu arah, dan penumpang di kanan memutarnya ke arah sebaliknya. Sisi yang lebih kuat menang dan turun.',
        'Ada dua hal yang menentukan kuatnya satu sisi. Yang pertama adalah berat: penumpang yang lebih berat memutar papan lebih kuat. Yang kedua adalah jarak dari titik tumpu: penumpang yang sama memutar papan lebih kuat jika duduk lebih jauh dari tengah. Karena itu anak kecil bisa mengangkat orang dewasa.',
        'Gabungan keduanya disebut efek putar. Cara menghitungnya: berat dikalikan jarak dari tengah. Orang yang beratnya 50 kg di tanda 1 mempunyai efek putar 50 × 1 = 50. Orang yang beratnya 10 kg di tanda 5 juga mempunyai 10 × 5 = 50. Jadi keduanya akan seimbang. Papan mendatar jika efek putar kedua sisi sama besar.',
        'Mengapa jarak membantu? Ketika papan berputar, tempat yang jauh dari tengah bergerak jauh, sedangkan tempat yang dekat dengan tengah hanya bergerak sedikit. Penumpang di ujung harus turun jauh untuk mengangkat penumpang lain sedikit saja. Mengangkat menjadi ringan, tetapi jalannya lebih panjang.',
        'Papan juga mempunyai berat. Tetapi separuhnya ada di kiri dan separuhnya lagi di kanan, sama jauh dari tengah. Jadi kedua bagian itu saling menyeimbangkan. Karena itu berat papan tidak perlu dihitung di sini. Simulasi ini menyederhanakan beberapa hal. Pada jungkat-jungkit sungguhan ada sedikit gesekan di titik tumpu, dan penumpangnya bisa condong ke depan atau ke belakang. Jadi papan sungguhan bisa juga diam walaupun kedua sisinya tidak persis sama. Penumpang di sini duduk diam, dan papannya mendatar sendiri.',
      ],
    },
    figure: {
      caption: {
        en: 'The light box sits twice as far from the pivot as the heavy box. When the board turns, the light box goes twice as far down as the heavy box goes up. Always measure the distance from the pivot, not from the end of the board.',
        id: 'Kotak ringan berada dua kali lebih jauh dari titik tumpu daripada kotak berat. Ketika papan berputar, kotak ringan turun dua kali lebih jauh daripada naiknya kotak berat. Selalu ukur jarak dari titik tumpu, bukan dari ujung papan.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        // pivot at (150, 150); heavy box 75 to the left, light box 150 to the right; the board turned by 16 degrees
        const c = Math.cos((16 * Math.PI) / 180), s = Math.sin((16 * Math.PI) / 180), X = (d) => (150 + d * c).toFixed(1), Y = (d) => (150 + d * s).toFixed(1);
        const box = (d, w, fill, t) => `<g transform="translate(${X(d)} ${Y(d)}) rotate(16)"><rect x="${-w / 2}" y="${-w - 4}" width="${w}" height="${w}" rx="3" fill="${fill}"/><text x="0" y="${-w / 2 + 2}" text-anchor="middle" class="w">${t}</text></g>`;
        // an arrow from the dotted line to the height that the box has now
        const way = (x, len) => { const k = Math.sign(len); return `<path d="M${x - 4} 150V${(150 + len - 13 * k).toFixed(1)}H${x - 10}L${x} ${(150 + len).toFixed(1)}L${x + 10} ${(150 + len - 13 * k).toFixed(1)}H${x + 4}V150z" fill="#ea580c"/>`; };
        return `
<svg viewBox="0 48 360 248" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('A lever. The heavy box near the pivot goes up a little. The light box twice as far out goes down twice as much', 'Sebuah pengungkit. Kotak berat di dekat titik tumpu naik sedikit. Kotak ringan yang dua kali lebih jauh turun dua kali lebih banyak')}">
  <style>text{font:17px system-ui,sans-serif;fill:currentColor}.b{font:bold 17px system-ui,sans-serif;fill:currentColor}.w{font:bold 16px system-ui,sans-serif;fill:#fff}.g{stroke:currentColor;stroke-width:1.4;stroke-dasharray:5 4;opacity:.6;fill:none}.d{stroke:currentColor;stroke-width:1.6;fill:none}</style>
  <path d="M22 150H352" class="g"/>
  <path d="M126 210L150 152L174 210z" fill="currentColor" opacity=".55"/>
  <path d="M${X(-108)} ${Y(-108)}L${X(180)} ${Y(180)}" stroke="#b7793f" stroke-width="8" stroke-linecap="round"/>
  <circle cx="150" cy="150" r="5" fill="currentColor"/>
  ${box(-75, 56, '#2563a8', '10 kg')}${box(150, 48, '#a14a08', '6 kg')}
  ${way(32, -75 * s)}${way(338, 150 * s)}
  <text x="6" y="174" class="b">${L('a short way up', 'naik sedikit')}</text>
  <text x="354" y="112" class="b" text-anchor="end">${L('a long way down', 'turun jauh')}</text>
  <path d="M150 236H${X(-75)}M${X(-75)} 229v14M150 229v14M150 236H${X(150)}M${X(150)} 229v14" class="d"/>
  <text x="114" y="260" text-anchor="middle">${L('near', 'dekat')}</text><text x="224" y="260" text-anchor="middle">${L('twice as far', 'dua kali jauhnya')}</text>
  <text x="180" y="288" text-anchor="middle" class="b">${L('measured from the pivot', 'diukur dari titik tumpu')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Two things decide how strongly a rider turns the board: the weight and the distance from the middle.',
        'Turning effect = weight × distance from the middle.',
        'The side with the greater turning effect goes down.',
        'The board is level when both sides have the same turning effect. The weights need not be the same.',
        'The distance is counted from the pivot, not from the end of the board.',
      ],
      id: [
        'Dua hal menentukan seberapa kuat penumpang memutar papan: berat dan jarak dari tengah.',
        'Efek putar = berat × jarak dari tengah.',
        'Sisi dengan efek putar yang lebih besar akan turun.',
        'Papan mendatar jika efek putar kedua sisi sama besar. Beratnya tidak harus sama.',
        'Jarak dihitung dari titik tumpu, bukan dari ujung papan.',
      ],
    },
    vocabulary: {
      en: [
        ['Pivot', 'The point around which the board turns. On this seesaw it is in the middle.'],
        ['Lever', 'A stiff bar that turns around a pivot. It helps you to lift or move things.'],
        ['Balanced', 'Both sides have the same turning effect, so the board does not turn.'],
        ['Level', 'Not sloping: both ends are at the same height.'],
        ['Turning effect', 'How strongly a rider turns the board: weight × distance from the middle. Older students call it moment or torque.'],
      ],
      id: [
        ['Titik tumpu', 'Titik tempat papan berputar. Pada jungkat-jungkit ini letaknya di tengah.'],
        ['Tuas (pengungkit)', 'Batang kaku yang berputar pada titik tumpu. Tuas membantu kita mengangkat atau menggerakkan benda.'],
        ['Seimbang', 'Efek putar kedua sisi sama besar, jadi papan tidak berputar.'],
        ['Mendatar', 'Tidak miring: kedua ujung sama tinggi.'],
        ['Efek putar', 'Seberapa kuat penumpang memutar papan: berat × jarak dari tengah. Di kelas yang lebih tinggi disebut momen gaya atau torsi.'],
      ],
    },
    misconceptions: {
      en: [
        ['The heavier side always goes down.', 'Only if both sit equally far from the middle. A light rider far out can lift a heavy rider near the middle.'],
        ['When the board is level, both riders have the same weight.', 'The turning effects are equal, not always the weights. Different weights can be balanced from different places.'],
        ['The distance is counted from the end of the board.', 'It is counted from the pivot. Somebody who sits right above the pivot does not turn the board at all.'],
        ['The rider who is lifted has become lighter.', 'The weight stays the same. Only the turning effect depends on the place.'],
      ],
      id: [
        ['Sisi yang lebih berat selalu turun.', 'Itu hanya benar jika keduanya duduk sama jauh dari tengah. Penumpang ringan di ujung bisa mengangkat penumpang berat di dekat tengah.'],
        ['Jika papan mendatar, berat kedua penumpang sama.', 'Yang sama adalah efek putarnya, bukan selalu beratnya. Berat yang berbeda bisa seimbang dari tempat yang berbeda.'],
        ['Jarak dihitung dari ujung papan.', 'Jarak dihitung dari titik tumpu. Orang yang duduk tepat di atas titik tumpu sama sekali tidak memutar papan.'],
        ['Penumpang yang terangkat menjadi lebih ringan.', 'Beratnya tetap sama. Hanya efek putarnya yang bergantung pada tempat duduk.'],
      ],
    },
    realWorld: {
      en: [
        'Some street sellers in Indonesia carry two baskets on a pole. If one basket is heavier, the seller moves the shoulder closer to it. Then the pole is balanced.',
        'A door handle is far from the hinges. There a small push is enough to turn the door.',
        'A long spanner loosens a tight nut more easily than a short one.',
        'On some old market scales a small weight slides along a long arm. The farther out it hangs when the arm is level, the heavier the goods are.',
      ],
      id: [
        'Pedagang keliling memikul dua keranjang dengan pikulan. Jika satu keranjang lebih berat, ia menggeser bahunya mendekati keranjang itu. Maka pikulannya seimbang.',
        'Gagang pintu letaknya jauh dari engsel. Di sana dorongan kecil sudah cukup untuk memutar pintu.',
        'Kunci pas yang panjang lebih mudah membuka mur yang kencang daripada kunci yang pendek.',
        'Pada dacin, timbangan lama di pasar, sebuah pemberat kecil digeser di sepanjang batang. Makin jauh pemberat itu ketika batangnya mendatar, makin berat barangnya.',
      ],
    },
    questions: {
      en: [
        { q: 'A pole rests on a shoulder. In front hangs a basket of 12 kg, 50 cm from the shoulder. Behind hangs a basket of 10 kg. How far from the shoulder must it hang?', a: '60 cm. In front: 12 × 50 = 600. Behind: 10 × 60 = 600. The lighter basket hangs farther out.' },
        { q: 'Two riders are balanced. Now both move one mark towards the middle. Is the board always level after that?', a: 'No, only if both riders have the same weight. Example: 50 kg at mark 2 and 25 kg at mark 4 are balanced. One mark further in, they are 50 × 1 = 50 and 25 × 3 = 75. The lighter side goes down.' },
        { q: 'Why does it not matter for the balance that the board itself is heavy?', a: 'The pivot is in the middle. Each half of the board has the same weight and the same distance, so the two halves balance each other.' },
      ],
      id: [
        { q: 'Sebuah pikulan bertumpu di bahu. Di depan tergantung keranjang 12 kg, 50 cm dari bahu. Di belakang tergantung keranjang 10 kg. Berapa jauh dari bahu keranjang itu harus digantung?', a: '60 cm. Depan: 12 × 50 = 600. Belakang: 10 × 60 = 600. Keranjang yang lebih ringan digantung lebih jauh.' },
        { q: 'Dua penumpang seimbang. Sekarang keduanya bergeser satu tanda ke arah tengah. Apakah papan pasti tetap mendatar?', a: 'Tidak, hanya jika berat keduanya sama. Contoh: 50 kg di tanda 2 dan 25 kg di tanda 4 seimbang. Setelah bergeser, hasilnya 50 × 1 = 50 dan 25 × 3 = 75. Sisi yang lebih ringan turun.' },
        { q: 'Mengapa berat papan itu sendiri tidak memengaruhi keseimbangan?', a: 'Titik tumpunya di tengah. Setiap separuh papan sama beratnya dan sama jaraknya, jadi keduanya saling menyeimbangkan.' },
      ],
    },
    quiz: {
      en: [
        { q: 'In the sim, put Mr Adi (60 kg) on the left at mark 2 and Doni (25 kg) on the right at mark 5. Let go. What does the board do?', options: [
          { text: 'The left side goes down, because Mr Adi is much heavier.', why: 'The weight alone does not decide it. Count the distance too, or try it.' },
          { text: 'The board is level.', why: 'Almost, but not quite. 60 × 2 and 25 × 5 are not the same.' },
          { text: 'The right side goes down.', why: '60 × 2 = 120 and 25 × 5 = 125. The right side has the greater turning effect.', right: true },
        ] },
        { q: 'Two children of the same weight sit at mark 4 on both sides. The board is level. One child moves to mark 3. What happens?', options: [
          { text: 'The side of the child who moved goes up.', why: 'This child now turns the board less strongly, so the other side goes down.', right: true },
          { text: 'The side of the child who moved goes down.', why: 'A place nearer to the middle makes the turning effect smaller, not greater.' },
          { text: 'Nothing, because the two weights are still the same.', why: 'The weights are the same, but the distances are not.' },
        ] },
        { q: 'A ruler lies on a pencil and is balanced. You put 2 coins on it, 6 cm from the pencil. Where must a pile of 3 coins of the same kind go on the other side?', options: [
          { text: '6 cm from the pencil', why: 'At the same distance the 3 coins are stronger: 3 × 6 is more than 2 × 6.' },
          { text: '9 cm from the pencil', why: 'The heavier pile must be nearer to the pencil, not farther away.' },
          { text: '4 cm from the end of the ruler', why: 'The distance is counted from the pencil. The pencil is the pivot.' },
          { text: '4 cm from the pencil', why: '2 × 6 = 12 and 3 × 4 = 12. Both sides have the same turning effect.', right: true },
        ] },
        { q: 'Why is a door handle far away from the hinges?', options: [
          { text: 'The door is lighter there.', why: 'The door has the same weight, wherever you push it.' },
          { text: 'Far from the pivot a small push has a great turning effect.', why: 'The hinges are the pivot. Try to push a door open close to the hinges: it is much harder.', right: true },
          { text: 'It only looks better there.', why: 'Push a door once at the handle and once close to the hinges, and feel the difference.' },
        ] },
      ],
      id: [
        { q: 'Di simulasi, taruh Pak Adi (60 kg) di kiri di tanda 2 dan Doni (25 kg) di kanan di tanda 5. Lepaskan papannya. Apa yang terjadi?', options: [
          { text: 'Sisi kiri turun, karena Pak Adi jauh lebih berat.', why: 'Bukan hanya berat yang menentukan. Hitung juga jaraknya, atau cobalah.' },
          { text: 'Papan mendatar.', why: 'Hampir, tetapi belum. 60 × 2 dan 25 × 5 tidak sama.' },
          { text: 'Sisi kanan turun.', why: '60 × 2 = 120 dan 25 × 5 = 125. Efek putar sisi kanan lebih besar.', right: true },
        ] },
        { q: 'Dua anak yang beratnya sama duduk di tanda 4 di kedua sisi. Papan mendatar. Satu anak pindah ke tanda 3. Apa yang terjadi?', options: [
          { text: 'Sisi anak yang pindah naik.', why: 'Sekarang anak itu memutar papan lebih lemah, jadi sisi yang lain turun.', right: true },
          { text: 'Sisi anak yang pindah turun.', why: 'Tempat yang lebih dekat ke tengah membuat efek putar lebih kecil, bukan lebih besar.' },
          { text: 'Tidak terjadi apa-apa, karena berat keduanya tetap sama.', why: 'Beratnya sama, tetapi jaraknya tidak.' },
        ] },
        { q: 'Sebuah penggaris terletak seimbang di atas pensil. Kamu menaruh 2 koin di atasnya, 6 cm dari pensil. Di mana tumpukan 3 koin yang sejenis harus ditaruh di sisi lain?', options: [
          { text: '6 cm dari pensil', why: 'Pada jarak yang sama, 3 koin lebih kuat: 3 × 6 lebih besar daripada 2 × 6.' },
          { text: '9 cm dari pensil', why: 'Tumpukan yang lebih berat harus lebih dekat ke pensil, bukan lebih jauh.' },
          { text: '4 cm dari ujung penggaris', why: 'Jarak dihitung dari pensil. Pensil itulah titik tumpunya.' },
          { text: '4 cm dari pensil', why: '2 × 6 = 12 dan 3 × 4 = 12. Efek putar kedua sisi sama besar.', right: true },
        ] },
        { q: 'Mengapa gagang pintu dipasang jauh dari engsel?', options: [
          { text: 'Di sana pintunya lebih ringan.', why: 'Berat pintu tetap sama, di mana pun kamu mendorongnya.' },
          { text: 'Jauh dari titik tumpu, dorongan kecil mempunyai efek putar yang besar.', why: 'Engsel adalah titik tumpunya. Coba dorong pintu di dekat engsel: jauh lebih berat rasanya.', right: true },
          { text: 'Supaya kelihatan lebih bagus saja.', why: 'Dorong pintu di gagangnya, lalu di dekat engselnya, dan rasakan bedanya.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students can explain with numbers from their table why a light rider can lift a heavy one, and use weight × distance to find places where the board is level.',
        time: 'One lesson of 35 minutes: 5 to predict, 20 for the lab, 5 for the first task, 5 to talk. The other two tasks and the quiz fit into a second lesson.',
        before: [
          'Ask who has sat on a seesaw with somebody much heavier. What happened, and what did you do about it?',
          'Let everybody write the prediction about Raka and Sari before the board is let go.',
          'The posts hold the board, so that students can set it up and guess first.',
        ],
        during: [
          'In step 2 only Sari moves. Ask before each move: “Which side will go down now?”',
          'Leave “Show arrows and calculation” off until the end of step 5. The students should find out themselves that multiplying works and adding does not.',
          'Students who find a balance by trying can be asked: “How could you have known it before?”',
        ],
        after: [
          'Let one group read out a row with a level board and another group a row where one side went down. The class does the two multiplications.',
          'In the table, “none” in the last column means that no side goes down: the board is level.',
          'Ask where on the board somebody could sit without turning it at all. (Right above the pivot.)',
          'If there is time: put a ruler on a pencil and test the rule with equal coins, for example 1 coin against 2 coins.',
        ],
        answers: [
          'Prediction: yes. At mark 4 Sari balances Raka, and at mark 5 she lifts him.',
          'Step 1 and 2, Raka at mark 2 (40 × 2 = 80): Sari at mark 2 (40) and mark 3 (60) left side down, at mark 4 (80) level, at mark 5 (100) right side down.',
          'Step 3: only Raka at mark 3 and Maya at mark 4 (120 and 120).',
          'Step 4: Raka at mark 3 (120), or Maya or Budi at mark 4 (120).',
          'Step 5: multiplying. Example: 40 × 3 = 120 and 30 × 4 = 120, but 40 + 3 = 43 and 30 + 4 = 34. In the other rows the side with the greater product went down.',
          'Task 1: the empty board stays level. Both halves have the same weight and lie equally far from the middle.',
          'Task 2: yes. Mr Adi must sit at mark 1 (60). Sari balances him at mark 3 (60) and lifts him at mark 4 (80) or mark 5 (100).',
          'Task 3: Sari. Doni at mark 4 and Sari at mark 5 (100 and 100).',
        ],
        listen: '“The heavier one always goes down.” Put Raka at mark 2 and Sari at mark 5 and let the student describe what happens. In class 4 and 5 you may add: kilogram is the unit of mass, and we use the everyday word weight here. The rule stays the same, because every mass is pulled down in the same way.',
        oneDevice: 'Show the board on the projector while the posts hold it. The class votes with an arm: up or down for the left side. Then press “Let go”. One student writes the table on the blackboard.',
      },
      id: {
        goal: 'Siswa dapat menjelaskan dengan angka dari tabelnya mengapa penumpang ringan bisa mengangkat penumpang berat, dan memakai berat × jarak untuk mencari tempat duduk yang membuat papan mendatar.',
        time: 'Satu jam pelajaran, 35 menit: 5 untuk prediksi, 20 untuk lab, 5 untuk tugas pertama, 5 untuk diskusi. Dua tugas lainnya dan kuis cocok untuk jam pelajaran berikutnya.',
        before: [
          'Tanyakan siapa yang pernah naik jungkat-jungkit dengan orang yang jauh lebih berat. Apa yang terjadi, dan apa yang kamu lakukan waktu itu?',
          'Minta semua siswa menulis prediksi tentang Raka dan Sari sebelum papan dilepaskan.',
          'Tiang-tiang menahan papan, supaya siswa bisa mengatur tempat duduk dan menebak lebih dulu.',
        ],
        during: [
          'Pada langkah 2 hanya Sari yang pindah. Sebelum setiap perpindahan tanyakan: “Sisi mana yang akan turun sekarang?”',
          'Jangan centang “Tampilkan panah dan hitungan” sebelum akhir langkah 5. Siswa sebaiknya menemukan sendiri bahwa yang cocok adalah mengalikan, bukan menjumlahkan.',
          'Siswa yang menemukan keseimbangan dengan coba-coba dapat ditanya: “Bagaimana caranya supaya kamu tahu sebelum mencoba?”',
        ],
        after: [
          'Minta satu kelompok membacakan baris dengan papan mendatar, dan kelompok lain baris dengan satu sisi turun. Seluruh kelas menghitung kedua perkaliannya.',
          'Di tabel, “tidak” di kolom terakhir berarti tidak ada sisi yang turun: papannya mendatar.',
          'Tanyakan di mana orang bisa duduk tanpa memutar papan sama sekali. (Tepat di atas titik tumpu.)',
          'Jika masih ada waktu: letakkan penggaris di atas pensil dan uji aturannya dengan koin yang sama, misalnya 1 koin melawan 2 koin.',
        ],
        answers: [
          'Prediksi: bisa. Di tanda 4 Sari seimbang dengan Raka, dan di tanda 5 Sari mengangkatnya.',
          'Langkah 1 dan 2, Raka di tanda 2 (40 × 2 = 80): dengan Sari di tanda 2 (40) dan tanda 3 (60) sisi kiri turun, di tanda 4 (80) papan mendatar, di tanda 5 (100) sisi kanan turun.',
          'Langkah 3: hanya Raka di tanda 3 dan Maya di tanda 4 (120 dan 120).',
          'Langkah 4: Raka di tanda 3 (120), atau Maya atau Budi di tanda 4 (120).',
          'Langkah 5: mengalikan. Contoh: 40 × 3 = 120 dan 30 × 4 = 120, tetapi 40 + 3 = 43 dan 30 + 4 = 34. Pada baris yang lain, sisi dengan hasil kali yang lebih besar turun.',
          'Tugas 1: papan yang kosong tetap mendatar. Kedua bagiannya sama berat dan sama jauh dari tengah.',
          'Tugas 2: bisa. Pak Adi harus duduk di tanda 1 (60). Sari seimbang dengannya di tanda 3 (60) dan mengangkatnya di tanda 4 (80) atau tanda 5 (100).',
          'Tugas 3: Sari. Doni di tanda 4 dan Sari di tanda 5 (100 dan 100).',
        ],
        listen: '“Yang lebih berat selalu turun.” Taruh Raka di tanda 2 dan Sari di tanda 5, lalu minta siswa menjelaskan apa yang terjadi. Di kelas 4 dan 5 Anda bisa menambahkan: kilogram adalah satuan massa, dan di sini kita memakai kata sehari-hari berat. Aturannya tetap sama, karena semua massa ditarik ke bawah dengan cara yang sama.',
        oneDevice: 'Tampilkan papan di proyektor selagi tiang menahannya. Kelas memilih dengan tangan: naik atau turun untuk sisi kiri. Lalu tekan “Lepaskan”. Satu siswa menulis tabelnya di papan tulis.',
      },
    },
  },
};
