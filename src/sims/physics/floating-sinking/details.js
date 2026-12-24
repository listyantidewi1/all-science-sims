// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Guess whether an everyday object floats or sinks, then test the guess.',
      'Use measured numbers to explain why an object floats or sinks.',
      'Test whether the shape of a piece of clay changes what it does in water.',
      'Find out how salt in the water changes the result.',
    ],
    id: [
      'Menebak apakah benda sehari-hari terapung atau tenggelam, lalu menguji tebakan itu.',
      'Menggunakan angka hasil pengukuran untuk menjelaskan mengapa benda terapung atau tenggelam.',
      'Menguji apakah bentuk tanah liat memengaruhi yang terjadi padanya di dalam air.',
      'Menyelidiki bagaimana garam di dalam air mengubah hasilnya.',
    ],
  },
  tryThis: {
    en: [
      'Drop the wooden block and then the coin. Which one is heavier? Which one goes to the bottom?',
      'Drop the clay lump and then the clay boat. Read both numbers each time. Which number changes, and which one stays the same?',
      'Put the egg in the water and add salt, 5 g at a time. How much salt does the egg need before it floats at the top?',
    ],
    id: [
      'Jatuhkan balok kayu, lalu koin. Mana yang lebih berat? Mana yang sampai ke dasar?',
      'Jatuhkan gumpalan tanah liat, lalu perahu tanah liat. Baca kedua angkanya setiap kali. Angka mana yang berubah, dan mana yang tetap?',
      'Masukkan telur ke dalam air, lalu tambahkan garam 5 g demi 5 g. Berapa banyak garam yang diperlukan sampai telur itu terapung di permukaan?',
    ],
  },

  // "Learn" section: the science behind the sim, for young students and their teachers.
  learn: {
    background: {
      en: [
        'Press an empty plastic bowl down into a bucket of water. You feel the water push back. Water pushes up on everything that is in it. The deeper you press the bowl, the more water has to move out of the way, and the harder the water pushes. This push is as strong as the weight of the water that had to move.',
        'So you can compare two things: the object, and water of the same size. One cubic centimetre (1 cm³) is as big as a small dice, and that much water weighs 1 g. A wooden block of 700 cm³ takes the place of 700 g of water when it is all under. The block weighs only 420 g, so the water pushes it up again until just enough of it is under. A stone of 110 cm³ takes the place of only 110 g of water, but it weighs 286 g. The water cannot carry it, and it goes to the bottom. We say: the block is light for its size, and the stone is heavy for its size.',
        'Shape can help. A lump of clay is heavy for its size. Press the same clay into a boat, and the boat takes up much more room, because there is air inside. Now it pushes away more water, and the water carries it. If water runs in, the air is gone and the boat goes down. Salt helps too. Salty water is heavier than tap water, so it pushes harder.',
        'In the simulation you see an object at its true depth, worked out from its weight and its size. Some things are simpler than in real life. Falling and bobbing are shown at half speed, so that you can follow them. The objects only move up and down. They do not roll or tip over. On the shelf, small things are drawn larger than they are, so that you can see them well. In the tank, all things have the right size next to each other. The longer arrow always has the same length, so compare only the two arrows of one object. The weights are typical ones: your own apple or stone will be a little different. For the bottle without a cap, the size counts only the plastic, because water runs into the rest.',
      ],
      id: [
        'Tekan mangkuk plastik kosong ke dalam seember air. Kamu merasakan air mendorong balik. Air mendorong ke atas semua benda yang ada di dalamnya. Makin dalam kamu menekan mangkuk itu, makin banyak air yang harus menyingkir, dan makin kuat dorongan air itu. Dorongan ini sama besar dengan berat air yang harus menyingkir.',
        'Jadi, kamu bisa membandingkan dua hal: bendanya, dan air dengan ukuran yang sama. Satu sentimeter kubik (1 cm³) sebesar dadu kecil, dan air sebanyak itu beratnya 1 g. Balok kayu berukuran 700 cm³ menggantikan tempat 700 g air kalau seluruhnya di dalam air. Berat balok itu hanya 420 g, jadi air mendorongnya naik lagi sampai bagian yang di dalam air pas banyaknya. Batu berukuran 110 cm³ hanya menggantikan tempat 110 g air, padahal beratnya 286 g. Air tidak bisa menopangnya, dan batu itu turun ke dasar. Kita katakan: balok itu ringan untuk ukurannya, dan batu itu berat untuk ukurannya.',
        'Bentuk juga bisa membantu. Gumpalan tanah liat berat untuk ukurannya. Kalau tanah liat yang sama dibentuk menjadi perahu, perahu itu memakai tempat yang jauh lebih besar, karena ada udara di dalamnya. Sekarang lebih banyak air yang tersingkir, dan air bisa menopangnya. Kalau air masuk, udaranya hilang dan perahu itu turun. Garam juga membantu. Air garam lebih berat daripada air keran, jadi dorongannya lebih kuat.',
        'Dalam simulasi ini, benda digambar pada kedalaman yang sebenarnya, yang dihitung dari berat dan ukurannya. Beberapa hal lebih sederhana daripada kenyataan. Gerak jatuh dan naik-turun diperlihatkan dengan setengah kecepatan, supaya mudah kamu ikuti. Bendanya hanya bergerak naik dan turun, tidak berguling atau terbalik. Di rak, benda kecil digambar lebih besar daripada ukuran sebenarnya supaya jelas terlihat. Di dalam akuarium, perbandingan ukuran semua benda sudah benar. Panah yang lebih panjang selalu sama panjangnya, jadi bandingkan hanya dua panah pada benda yang sama. Beratnya adalah berat yang umum: apel atau batumu sendiri akan sedikit berbeda. Untuk botol tanpa tutup, yang dihitung sebagai ukuran hanya plastiknya, karena bagian lainnya dimasuki air.',
      ],
    },
    figure: {
      caption: {
        en: 'Weigh a thing against water of the same size. Is the thing lighter than the water? Then it floats. Is it heavier? Then it sinks.',
        id: 'Bandingkan berat benda dengan air yang ukurannya sama. Bendanya lebih ringan daripada air? Benda itu terapung. Lebih berat? Benda itu tenggelam.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        // A balance: the pan on the left holds the thing, the pan on the right the water; drop is how far the left side hangs down.
        const scale = (x, drop, fill, line, name) => {
          const l = 96 + drop, r = 96 - drop;
          return `
  <path d="M${x} 190 V88 M${x - 24} 190 H${x + 24}" class="st"/><path d="M${x - 48} ${l - 14} L${x + 48} ${r - 14}" class="st"/><circle cx="${x}" cy="82" r="4" fill="currentColor"/>
  <path d="M${x - 48} ${l - 14} L${x - 68} ${l + 40} H${x - 28} Z M${x + 48} ${r - 14} L${x + 28} ${r + 40} H${x + 68} Z" class="th"/>
  <path d="M${x - 72} ${l + 40} H${x - 24} M${x + 24} ${r + 40} H${x + 72}" class="st"/>
  <rect x="${x - 62}" y="${l + 11}" width="28" height="28" fill="${fill}" stroke="${line}" stroke-width="1.5"/><rect x="${x + 34}" y="${r + 11}" width="28" height="28" fill="#60a5fa" stroke="#1d4ed8" stroke-width="1.5"/>
  <text x="${x - 48}" y="${l + 56}">${name}</text><text x="${x + 48}" y="${r + 56}">${L('water', 'air')}</text>`;
        };
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Two balances: wood is lighter than water of the same size and floats, stone is heavier and sinks', 'Dua timbangan: kayu lebih ringan daripada air berukuran sama dan terapung, batu lebih berat dan tenggelam')}">
  <style>text{font:12px system-ui,sans-serif;fill:currentColor;text-anchor:middle}.st{fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round}.th{fill:none;stroke:currentColor;stroke-width:1;opacity:.6}.b{font-weight:700;font-size:13px}</style>
  <text x="90" y="20" class="b">${L('lighter than water', 'lebih ringan dari air')}</text><text x="270" y="20" class="b">${L('heavier than water', 'lebih berat dari air')}</text>
  <text x="90" y="37">${L('of the same size', 'berukuran sama')}</text><text x="270" y="37">${L('of the same size', 'berukuran sama')}</text>
  ${scale(90, -14, '#d6a46c', '#8a5a2b', L('wood', 'kayu'))}
  ${scale(270, 14, '#9ca3af', '#4b5563', L('stone', 'batu'))}
  <text x="90" y="216" class="b">${L('It floats.', 'Terapung.')}</text><text x="270" y="216" class="b">${L('It sinks.', 'Tenggelam.')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Water pushes up on everything that is in it.',
        'A thing floats if it is lighter than water of the same size. It sinks if it is heavier.',
        'In tap water you can use the numbers. If a thing has fewer grams than cm³, it floats. If it has more grams than cm³, it sinks.',
        'The heavier a floating thing is for its size, the more of it is under water.',
        'A hollow shape takes up more room, so it can float even if it is made of clay or steel.',
      ],
      id: [
        'Air mendorong ke atas semua benda yang ada di dalamnya.',
        'Benda terapung kalau lebih ringan daripada air yang ukurannya sama. Benda tenggelam kalau lebih berat.',
        'Di air keran kamu bisa memakai angkanya. Kalau angka gramnya lebih kecil daripada angka cm³-nya, benda terapung. Kalau lebih besar, benda tenggelam.',
        'Makin berat benda terapung untuk ukurannya, makin banyak bagiannya yang ada di dalam air.',
        'Bentuk berongga memakai tempat lebih besar, jadi benda itu bisa terapung walaupun dibuat dari tanah liat atau baja.',
      ],
    },
    vocabulary: {
      en: [
        ['Float', 'To stay at the top of the water. Part of the thing is above the water.'],
        ['Sink', 'To go down to the bottom.'],
        ['Hover', 'To stay in the middle of the water, neither rising nor sinking.'],
        ['Weight', 'How heavy a thing is. Here it is given in grams (g). Older students call this the mass.'],
        ['Size (volume)', 'How much room a thing takes up. Here it is given in cubic centimetres (cm³).'],
        ['Density', 'How heavy something is for its size: the grams in each cm³. Tap water has 1 g in each cm³.'],
        ['Per cent (%)', 'How many out of 100. "60% under water" means that 60 of every 100 parts are under water.'],
        ['Hollow', 'With empty room or air inside, like a boat or a ping-pong ball.'],
      ],
      id: [
        ['Terapung', 'Tetap berada di permukaan air. Sebagian benda ada di atas air.'],
        ['Tenggelam', 'Turun sampai ke dasar.'],
        ['Melayang', 'Diam di tengah air, tidak naik dan tidak turun.'],
        ['Berat', 'Seberapa berat suatu benda. Di sini ditulis dalam gram (g). Di kelas yang lebih tinggi ini disebut massa.'],
        ['Ukuran (volume)', 'Seberapa besar tempat yang dipakai benda. Di sini ditulis dalam sentimeter kubik (cm³).'],
        ['Massa jenis', 'Seberapa berat suatu benda untuk ukurannya: berapa gram dalam tiap cm³. Air keran punya 1 g dalam tiap cm³.'],
        ['Persen (%)', 'Berapa dari setiap 100. "60% di dalam air" berarti 60 dari setiap 100 bagian ada di dalam air.'],
        ['Berongga', 'Punya ruang kosong atau udara di dalamnya, seperti perahu atau bola pingpong.'],
      ],
    },
    misconceptions: {
      en: [
        ['Heavy things sink and light things float.', 'The wooden block weighs 420 g and floats. The coin weighs 6 g and sinks. You need the size as well as the weight.'],
        ['Big things sink and small things float.', 'The bottle with a cap takes up 350 cm³, and it floats. The coin takes up only 0.7 cm³, and it sinks.'],
        ['A floating thing has no weight in the water.', 'It weighs as much as before. The water carries it. Switch on "Show the weight and what the water carries": for a floating thing both arrows are the same length.'],
        ['The water does not push on things that sink.', 'It does. A stone feels lighter when you lift it under water. The push is just too small to carry the whole stone.'],
      ],
      id: [
        ['Benda berat tenggelam dan benda ringan terapung.', 'Balok kayu beratnya 420 g dan terapung. Koin beratnya 6 g dan tenggelam. Selain berat, kamu juga perlu tahu ukurannya.'],
        ['Benda besar tenggelam dan benda kecil terapung.', 'Botol bertutup memakai tempat 350 cm³, dan botol itu terapung. Koin hanya memakai tempat 0,7 cm³, dan koin itu tenggelam.'],
        ['Benda yang terapung tidak punya berat di dalam air.', 'Beratnya sama seperti semula. Air yang menopangnya. Centang "Tampilkan berat benda dan yang ditopang air": pada benda yang terapung, kedua panah sama panjang.'],
        ['Air tidak mendorong benda yang tenggelam.', 'Air tetap mendorongnya. Batu terasa lebih ringan saat kamu angkat di dalam air. Hanya saja dorongannya terlalu kecil untuk menopang seluruh batu.'],
      ],
    },
    realWorld: {
      en: [
        'A steel ship floats because it is hollow. A steel nail sinks because it is not.',
        'A life jacket is big and weighs very little. Together, you and the jacket are light for your size.',
        'A submarine lets water into its tanks to go down. It blows the water out again to come up.',
        'In the Dead Sea there is so much salt that you can lie on the water and read.',
        'Old eggs float in tap water. Inside the shell, air has taken the place of some of the water. Cooks use this to find old eggs.',
      ],
      id: [
        'Kapal baja terapung karena berongga. Paku baja tenggelam karena tidak berongga.',
        'Jaket pelampung ukurannya besar tetapi sangat ringan. Bersama jaket itu, kamu menjadi ringan untuk ukuranmu.',
        'Kapal selam memasukkan air ke tangkinya untuk turun. Untuk naik lagi, air itu didorong keluar.',
        'Air Laut Mati begitu asin sehingga orang bisa berbaring di atas air sambil membaca.',
        'Telur yang sudah lama terapung di air keran. Di dalam cangkangnya, udara menggantikan sebagian air. Juru masak memakai cara ini untuk mengenali telur lama.',
      ],
    },
    questions: {
      en: [
        { q: 'The bottle with a cap floats, and the bottle without a cap goes to the bottom. Both are made of the same plastic. What makes the difference?', a: 'The cap keeps the air in. The bottle and its air take up 350 cm³ and weigh only 27 g. Without a cap, water runs in and the air goes out. Then only the plastic counts: 24 g for 17.4 cm³, and that is heavier than water of the same size.' },
        { q: 'Let the clay boat float. Then drag it under the water and let go. What happens, and why?', a: 'Water runs into the boat and takes the place of the air. Now only the clay counts: 180 g for 100 cm³. It sinks, just like the lump.' },
        { q: 'The wooden block and the apple both float. Which one has the bigger part under water, and how could you know this from the numbers?', a: 'The apple. It weighs 160 g and its size is 200 cm³, so 80 out of every 100 parts are under water. For the block it is 420 g and 700 cm³, so 60 out of every 100. The apple is heavier for its size.' },
      ],
      id: [
        { q: 'Botol bertutup terapung, sedangkan botol tanpa tutup turun ke dasar. Keduanya terbuat dari plastik yang sama. Apa yang membuatnya berbeda?', a: 'Tutupnya menahan udara di dalam. Botol bersama udaranya memakai tempat 350 cm³ dan beratnya hanya 27 g. Tanpa tutup, air masuk dan udaranya keluar. Maka hanya plastiknya yang dihitung: 24 g untuk 17,4 cm³, dan itu lebih berat daripada air yang ukurannya sama.' },
        { q: 'Biarkan perahu tanah liat terapung. Lalu seret perahu itu ke dalam air dan lepaskan. Apa yang terjadi, dan mengapa?', a: 'Air masuk ke dalam perahu dan menggantikan udaranya. Sekarang hanya tanah liatnya yang dihitung: 180 g untuk 100 cm³. Perahu itu tenggelam, sama seperti gumpalannya.' },
        { q: 'Balok kayu dan apel sama-sama terapung. Mana yang bagiannya lebih banyak di dalam air, dan bagaimana kamu bisa tahu dari angkanya?', a: 'Apel. Beratnya 160 g dan ukurannya 200 cm³, jadi 80 dari setiap 100 bagian ada di dalam air. Untuk balok 420 g dan 700 cm³, jadi 60 dari setiap 100 bagian. Apel lebih berat untuk ukurannya.' },
      ],
    },
    quiz: {
      en: [
        {
          q: 'Use the simulation with no salt. How much of the apple is under water when it floats?',
          options: [
            { text: '8%', why: 'That is the ping-pong ball, which is very light for its size. Drop the apple and wait until it is at rest.' },
            { text: '60%', why: 'That is the wooden block. The apple is heavier for its size.' },
            { text: '80%', why: 'The apple weighs 160 g and its size is 200 cm³. 160 is 80% of 200.', right: true },
            { text: '100%', why: 'Then nothing of the apple would be above the water. It would hover or sink.' },
          ],
        },
        {
          q: 'The wooden block weighs 420 g and floats. The coin weighs 6 g and sinks. Why?',
          options: [
            { text: 'The block is lighter than water of the same size. The coin is heavier than water of the same size.', why: 'You compare each thing with water of its own size. Then the weight of the other thing does not matter.', right: true },
            { text: 'Big things float and small things sink.', why: 'The ping-pong ball is smaller than the stone, and the ball floats.' },
            { text: 'The water pushes on the block, but not on the coin.', why: 'Water pushes on both. The push on the coin is too small to carry it.' },
          ],
        },
        {
          q: 'A toy weighs 50 g. Its size is 40 cm³. What does it do in tap water?',
          options: [
            { text: 'It floats, because 50 g is not much.', why: 'The weight alone does not decide. The coin weighs only 6 g, and it sinks.' },
            { text: 'It sinks, because 40 cm³ of water weighs only 40 g.', why: 'The toy is heavier than water of the same size, so the water cannot carry it.', right: true },
            { text: 'You cannot know this without a test.', why: 'You have both numbers. Compare 50 g with the weight of 40 cm³ of water.' },
          ],
        },
        {
          q: 'A big ship is made of steel and floats. A small steel nail sinks. Why does the ship float?',
          options: [
            { text: 'Its engine keeps it up.', why: 'A ship also floats in the harbour when its engine is off.' },
            { text: 'The steel of a ship is lighter than the steel of a nail.', why: 'It is the same steel. One cm³ of it weighs about 8 g in a ship and in a nail.' },
            { text: 'All big things float.', why: 'A big rock sinks. Being big is not enough.' },
            { text: 'It is hollow. With the air inside, it is lighter than water of the same size.', why: 'It is like the clay boat. If water runs in, the ship sinks.', right: true },
          ],
        },
      ],
      id: [
        {
          q: 'Gunakan simulasi tanpa garam. Berapa bagian apel yang ada di dalam air saat apel terapung?',
          options: [
            { text: '8%', why: 'Itu bola pingpong, yang sangat ringan untuk ukurannya. Jatuhkan apel dan tunggu sampai diam.' },
            { text: '60%', why: 'Itu balok kayu. Apel lebih berat untuk ukurannya.' },
            { text: '80%', why: 'Berat apel 160 g dan ukurannya 200 cm³. 160 adalah 80% dari 200.', right: true },
            { text: '100%', why: 'Kalau begitu, tidak ada bagian apel di atas air. Apelnya akan melayang atau tenggelam.' },
          ],
        },
        {
          q: 'Balok kayu beratnya 420 g dan terapung. Koin beratnya 6 g dan tenggelam. Mengapa?',
          options: [
            { text: 'Balok lebih ringan daripada air yang ukurannya sama. Koin lebih berat daripada air yang ukurannya sama.', why: 'Setiap benda dibandingkan dengan air seukuran benda itu sendiri. Berat benda yang lain tidak berpengaruh.', right: true },
            { text: 'Benda besar terapung dan benda kecil tenggelam.', why: 'Bola pingpong lebih kecil daripada batu, dan bola itu terapung.' },
            { text: 'Air mendorong balok, tetapi tidak mendorong koin.', why: 'Air mendorong keduanya. Dorongan pada koin terlalu kecil untuk menopangnya.' },
          ],
        },
        {
          q: 'Sebuah mainan beratnya 50 g. Ukurannya 40 cm³. Apa yang terjadi di air keran?',
          options: [
            { text: 'Terapung, karena 50 g itu ringan.', why: 'Berat saja tidak menentukan. Koin beratnya hanya 6 g, dan koin itu tenggelam.' },
            { text: 'Tenggelam, karena 40 cm³ air beratnya hanya 40 g.', why: 'Mainan itu lebih berat daripada air yang ukurannya sama, jadi air tidak bisa menopangnya.', right: true },
            { text: 'Tidak bisa diketahui tanpa diuji.', why: 'Kamu punya kedua angkanya. Bandingkan 50 g dengan berat 40 cm³ air.' },
          ],
        },
        {
          q: 'Kapal besar terbuat dari baja dan terapung. Paku baja yang kecil tenggelam. Mengapa kapal itu terapung?',
          options: [
            { text: 'Mesinnya menahan kapal itu di atas air.', why: 'Kapal juga terapung di pelabuhan saat mesinnya mati.' },
            { text: 'Baja kapal lebih ringan daripada baja paku.', why: 'Bajanya sama. Satu cm³ baja beratnya sekitar 8 g, baik di kapal maupun di paku.' },
            { text: 'Semua benda besar terapung.', why: 'Batu besar tenggelam. Besar saja tidak cukup.' },
            { text: 'Kapal itu berongga. Bersama udara di dalamnya, kapal lebih ringan daripada air yang ukurannya sama.', why: 'Seperti perahu tanah liat. Kalau air masuk, kapal itu tenggelam.', right: true },
          ],
        },
      ],
    },
    teacher: {
      en: {
        goal: 'Students find out that neither weight nor size alone decides whether a thing floats, and use both numbers to predict it.',
        time: '40 minutes: 5 to guess, 20 to measure, 15 to talk.',
        before: [
          'Bring a bowl of water, a coin, an apple and some modelling clay. Ask for guesses with thumbs up or down, but do not test yet.',
          'Show a cube of 1 cm³ from the maths box and say: "This much water weighs 1 g."',
          'Every student writes an answer in the box "Predict".',
        ],
        during: [
          'Students work in pairs: one guesses and drops, the other reads the numbers. They change places after each object.',
          'Ask while they work: "What did you look at before you guessed?"',
          'For younger classes, sort into two groups and leave out the numbers. Say "heavy for its size" and "light for its size".',
        ],
        after: [
          'Write the table on the board in two groups, sinks and floats. Ask what the two numbers in each group have in common.',
          'Test the real apple, coin and clay in the bowl. Let students build a clay boat that carries coins.',
        ],
        answers: [
          'Lab, weight and size: wooden block 420 g and 700 cm³, floats, 60% under water. Coin 6 g and 0.7 cm³, sinks. Stone 286 g and 110 cm³, sinks. Apple 160 g and 200 cm³, floats, 80%. Ping-pong ball 2.7 g and 33.5 cm³, floats, 8%. Clay lump 180 g and 100 cm³, sinks. Clay boat 180 g and 240 cm³, floats, 75%.',
          'Rule: if the number of grams is smaller than the number of cm³, it floats. If it is bigger, it sinks. The melon (900 g, 1000 cm³) floats with 90% under water.',
          'The other objects: egg 57 g and 53 cm³, sinks. Metal spoon 36 g and 4.5 cm³, sinks. Bottle with a cap 27 g and 350 cm³, floats, 8%. Bottle without a cap 24 g and 17.4 cm³ of plastic, sinks.',
          'Try this 1: the block is 70 times as heavy as the coin (420 g and 6 g), and the coin goes to the bottom.',
          'Try this 2: the size changes from 100 cm³ to 240 cm³. The weight stays 180 g.',
          'Try this 3: 120 g in each litre. With 115 g the egg hovers in the middle. In sea water (35 g) it still sinks.',
        ],
        listen: '"It sinks because it is heavy." Ask: "Heavy compared with what?" and point to the wooden block, which is the heaviest thing on the shelf and floats.',
        oneDevice: 'Show the simulation on the board. The class stands up for "float" and sits down for "sink", and one student drops the object. Each group writes down the numbers of two objects, and the class makes one table.',
      },
      id: {
        goal: 'Siswa menemukan bahwa berat saja atau ukuran saja tidak menentukan apakah benda terapung, lalu memakai kedua angka itu untuk memprediksi.',
        time: '40 menit: 5 menit menebak, 20 menit mengukur, 15 menit berdiskusi.',
        before: [
          'Siapkan baskom berisi air, koin, apel, dan tanah liat atau plastisin. Minta siswa menebak dengan jempol ke atas atau ke bawah, tetapi jangan diuji dulu.',
          'Perlihatkan kubus 1 cm³ dari alat peraga matematika dan katakan: "Air sebanyak ini beratnya 1 g."',
          'Setiap siswa menulis jawaban di kotak prediksi.',
        ],
        during: [
          'Siswa bekerja berpasangan: satu menebak dan menjatuhkan benda, satu membaca angkanya. Mereka bertukar tugas setelah setiap benda.',
          'Tanyakan sambil berkeliling: "Apa yang kamu perhatikan sebelum menebak?"',
          'Untuk kelas yang lebih rendah, cukup kelompokkan benda menjadi dua tanpa angka. Gunakan kata "berat untuk ukurannya" dan "ringan untuk ukurannya".',
        ],
        after: [
          'Tulis tabel di papan dalam dua kelompok, tenggelam dan terapung. Tanyakan apa persamaan kedua angka dalam setiap kelompok.',
          'Uji apel, koin, dan tanah liat sungguhan di baskom. Minta siswa membuat perahu tanah liat yang bisa membawa koin.',
        ],
        answers: [
          'Lab, berat dan ukuran: balok kayu 420 g dan 700 cm³, terapung, 60% di dalam air. Koin 6 g dan 0,7 cm³, tenggelam. Batu 286 g dan 110 cm³, tenggelam. Apel 160 g dan 200 cm³, terapung, 80%. Bola pingpong 2,7 g dan 33,5 cm³, terapung, 8%. Gumpalan tanah liat 180 g dan 100 cm³, tenggelam. Perahu tanah liat 180 g dan 240 cm³, terapung, 75%.',
          'Aturan: kalau angka gramnya lebih kecil daripada angka cm³-nya, benda terapung. Kalau lebih besar, benda tenggelam. Melon (900 g, 1000 cm³) terapung dengan 90% di dalam air.',
          'Benda lainnya: telur 57 g dan 53 cm³, tenggelam. Sendok logam 36 g dan 4,5 cm³, tenggelam. Botol bertutup 27 g dan 350 cm³, terapung, 8%. Botol tanpa tutup 24 g dan 17,4 cm³ plastik, tenggelam.',
          'Coba ini 1: berat balok 70 kali berat koin (420 g dan 6 g), dan koinlah yang sampai ke dasar.',
          'Coba ini 2: ukurannya berubah dari 100 cm³ menjadi 240 cm³. Beratnya tetap 180 g.',
          'Coba ini 3: 120 g untuk tiap liter. Dengan 115 g telur melayang di tengah. Di air laut (35 g) telur masih tenggelam.',
        ],
        listen: '"Tenggelam karena berat." Tanyakan: "Berat dibandingkan dengan apa?" lalu tunjuk balok kayu, yang paling berat di rak tetapi terapung.',
        oneDevice: 'Tampilkan simulasi di papan. Siswa berdiri untuk "terapung" dan duduk untuk "tenggelam", lalu seorang siswa menjatuhkan bendanya. Setiap kelompok mencatat angka dua benda, dan seluruh kelas membuat satu tabel.',
      },
    },
  },
};
