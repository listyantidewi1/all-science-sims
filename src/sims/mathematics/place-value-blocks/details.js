// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Build and read numbers with ones, tens, hundreds and thousands.',
      'Trade ten blocks for one bigger block, and one block for ten smaller ones, and check what this does to the number.',
      'Say what the digit 0 does in a number such as 304.',
      'Compare two numbers place by place and choose the sign <, = or >.',
    ],
    id: [
      'Menyusun dan membaca bilangan dengan satuan, puluhan, ratusan, dan ribuan.',
      'Menukar sepuluh balok dengan satu balok yang lebih besar, juga sebaliknya, lalu memeriksa akibatnya pada bilangannya.',
      'Menjelaskan kegunaan angka 0 dalam bilangan seperti 304.',
      'Membandingkan dua bilangan menurut nilai tempatnya dan memilih tanda <, = atau >.',
    ],
  },
  tryThis: {
    en: [
      'Press “Clear the mat”. Add ones, one at a time, until one digit is no longer enough for the card. How many ones are there now? What can you do about it?',
      'Build three hundred four. Which card shows a 0? Then switch on “Leave out the zeros”. Which number do the cards show now, and what is wrong with it?',
      'Switch on “Compare two numbers”. Make A smaller than B, but give A as many more blocks than B as you can. Every place may hold at most 9 blocks.',
    ],
    id: [
      'Tekan “Kosongkan alas”. Tambahkan satuan satu per satu sampai satu angka tidak cukup lagi untuk kartunya. Berapa satuan yang ada sekarang? Apa yang bisa kamu lakukan?',
      'Susun tiga ratus empat. Kartu mana yang menunjukkan angka 0? Lalu nyalakan “Hilangkan angka nol”. Bilangan apa yang ditunjukkan kartu sekarang, dan apa yang salah?',
      'Nyalakan “Bandingkan dua bilangan”. Buat A lebih kecil dari B, tetapi balok A harus sebanyak mungkin melebihi balok B. Setiap tempat hanya boleh berisi paling banyak 9 balok.',
    ],
  },

  // "Learn" section: the idea behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'We write every number with only ten digits: 0, 1, 2, 3, 4, 5, 6, 7, 8 and 9. What a digit is worth depends on its place. Look at 242. The 2 on the right stands in the ones place, so it is worth 2. The 2 on the left stands in the hundreds place, so it is worth 200. From right to left the places are ones, tens, hundreds and thousands. Each place is worth ten times the place to its right.',
        'The wooden blocks show this. One small cube is a one. Ten small cubes in a line are as long as a rod, which is a ten. Ten rods side by side are as big as a square block, which is a hundred. Ten square blocks on top of each other are as big as a large cube, which is a thousand. When you trade, you give away ten blocks and get one that is just as big as all ten together. The number stays the same. Only the number of blocks changes.',
        'A place can hold only one digit. If there are ten or more blocks in a place, you have to trade before you can write the number. You do the same when you carry a 1 in an addition. It also works the other way: you can trade one ten for ten ones. You need this for 32 − 5, because 2 ones are not enough to take 5 away.',
        'What do we write when a place is empty? We write 0. Three hundred four has 3 hundreds, no tens and 4 ones, so we write 304. The 0 keeps the tens place open. Without it, the 3 would move into the tens place and we would read 34. When we say “three hundred four” we do not hear any zero. That is why it is easy to forget. A 0 in front of a number, as in 045, is not needed: 45 means the same.',
        'To compare two numbers, start at the biggest place. If the digits there are the same, go one place to the right, until you find a place where they differ. That place decides. The open side of the signs < and > always faces the bigger number.',
      ],
      id: [
        'Kita menulis semua bilangan hanya dengan sepuluh angka: 0, 1, 2, 3, 4, 5, 6, 7, 8, dan 9. Nilai sebuah angka bergantung pada tempatnya. Lihat bilangan 242. Angka 2 di kanan menempati tempat satuan, jadi nilainya 2. Angka 2 di kiri menempati tempat ratusan, jadi nilainya 200. Dari kanan ke kiri, tempatnya adalah satuan, puluhan, ratusan, dan ribuan. Nilai setiap tempat sepuluh kali nilai tempat di sebelah kanannya.',
        'Balok kayu menunjukkan hal ini. Satu kubus kecil adalah satu satuan. Sepuluh kubus kecil yang berjajar sama panjang dengan satu batang, yaitu satu puluhan. Sepuluh batang yang berdampingan sama besar dengan satu lempeng persegi, yaitu satu ratusan. Sepuluh lempeng yang ditumpuk sama besar dengan satu kubus besar, yaitu satu ribuan. Ketika menukar, kamu memberikan sepuluh balok dan menerima satu balok yang sama besar dengan kesepuluhnya. Bilangannya tetap. Yang berubah hanya banyaknya balok.',
        'Satu tempat hanya memuat satu angka. Jika di satu tempat ada sepuluh balok atau lebih, kamu harus menukar dulu sebelum bilangannya bisa ditulis. Ini sama dengan menyimpan 1 pada penjumlahan. Sebaliknya juga bisa: satu puluhan ditukar dengan sepuluh satuan. Kamu memerlukannya untuk 32 − 5, karena 2 satuan tidak cukup untuk dikurangi 5. Di sekolah ini sering disebut meminjam.',
        'Apa yang kita tulis jika suatu tempat kosong? Kita menulis 0. Tiga ratus empat terdiri dari 3 ratusan, tidak ada puluhan, dan 4 satuan, jadi ditulis 304. Angka 0 menjaga tempat puluhan. Tanpa angka 0, angka 3 bergeser ke tempat puluhan dan terbaca 34. Ketika kita mengucapkan “tiga ratus empat”, nolnya tidak terdengar. Karena itu nolnya mudah terlupa. Angka 0 di depan bilangan, seperti 045, tidak diperlukan: artinya sama dengan 45.',
        'Untuk membandingkan dua bilangan, mulailah dari nilai tempat terbesar. Jika angkanya sama, bergeserlah satu tempat ke kanan sampai kamu menemukan tempat yang angkanya berbeda. Tempat itulah yang menentukan. Sisi terbuka tanda < dan > selalu menghadap bilangan yang lebih besar.',
      ],
    },
    figure: {
      caption: {
        en: 'The same digits 3 and 4 in two numbers. In 304 the 0 keeps the tens place, so the 3 is worth 300. In 34 the 3 is worth only 30. This is how you can draw blocks quickly on paper: a square is a hundred, a line is a ten and a dot is a one.',
        id: 'Angka 3 dan 4 yang sama dalam dua bilangan. Pada 304, angka 0 menjaga tempat puluhan, jadi angka 3 bernilai 300. Pada 34, angka 3 hanya bernilai 30. Begini cara cepat menggambar balok di kertas: persegi adalah ratusan, garis adalah puluhan, dan titik adalah satuan.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const X = [140, 240, 340];
        const card = (x, y, d, zero) => `<rect x="${x - 22}" y="${y}" width="44" height="50" rx="6" fill="${zero ? '#fde68a' : '#fffdf7'}" stroke="${zero ? '#b45309' : '#64748b'}" stroke-width="2"/><text x="${x}" y="${y + 37}" class="d">${d}</text>`;
        const squares = (x, y) => [-30, 0, 30].map((k) => `<rect x="${x + k - 12}" y="${y}" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"/>`).join('');
        const lines = (x, y) => [-10, 0, 10].map((k) => `<path d="M${x + k} ${y}V${y + 24}" stroke="currentColor" stroke-width="3"/>`).join('');
        const dots = (x, y) => [-15, -5, 5, 15].map((k) => `<circle cx="${x + k}" cy="${y + 12}" r="3.2" fill="currentColor"/>`).join('');
        return `
<svg viewBox="0 0 400 316" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('A table with the places hundreds, tens and ones. 304 has 3 hundreds, 0 tens and 4 ones: 300 plus 0 plus 4. 34 has 3 tens and 4 ones: 30 plus 4', 'Tabel dengan tempat ratusan, puluhan, dan satuan. 304 terdiri dari 3 ratusan, 0 puluhan, dan 4 satuan: 300 ditambah 0 ditambah 4. 34 terdiri dari 3 puluhan dan 4 satuan: 30 ditambah 4')}">
  <style>text{font:16.5px system-ui,sans-serif;fill:currentColor;text-anchor:middle}.b{font-weight:700}.n{font-size:24px;font-weight:700}.d{font-size:32px;font-weight:700;fill:#1c1917}</style>
  <text x="${X[0]}" y="18" class="b">${L('hundreds', 'ratusan')}</text><text x="${X[1]}" y="18" class="b">${L('tens', 'puluhan')}</text><text x="${X[2]}" y="18" class="b">${L('ones', 'satuan')}</text>
  <path d="M90 6V310M190 6V134M190 158V310M290 6V134M290 158V274M290 298V310M8 28H392M8 168H392" stroke="currentColor" stroke-opacity=".3"/>
  <text x="48" y="104" class="n">304</text>
  ${squares(X[0], 38)}${dots(X[2], 38)}
  ${card(X[0], 74, 3)}${card(X[1], 74, 0, true)}${card(X[2], 74, 4)}
  <text x="${X[0]}" y="149">300</text><text x="${X[1]}" y="149">0</text><text x="${X[2]}" y="149">4</text><text x="190" y="149">+</text><text x="290" y="149">+</text>
  <text x="48" y="244" class="n">34</text>
  ${lines(X[1], 178)}${dots(X[2], 178)}
  ${card(X[1], 214, 3)}${card(X[2], 214, 4)}
  <text x="${X[1]}" y="289">30</text><text x="${X[2]}" y="289">4</text><text x="290" y="289">+</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'What a digit is worth depends on its place: the 2 in 2,345 is worth 2,000.',
        'Each place is worth ten times the place to its right: ones, tens, hundreds, thousands.',
        'Ten blocks can be traded for one block of the next place. The number stays the same.',
        'A 0 inside a number keeps an empty place open. 304 is not 34.',
        'To compare two numbers, look for the first place from the left where they differ.',
      ],
      id: [
        'Nilai sebuah angka bergantung pada tempatnya: angka 2 pada 2.345 bernilai 2.000.',
        'Nilai setiap tempat sepuluh kali nilai tempat di sebelah kanannya: satuan, puluhan, ratusan, ribuan.',
        'Sepuluh balok bisa ditukar dengan satu balok di tempat berikutnya. Bilangannya tetap.',
        'Angka 0 di dalam bilangan menjaga tempat yang kosong. 304 bukan 34.',
        'Untuk membandingkan dua bilangan, cari tempat pertama dari kiri yang angkanya berbeda.',
      ],
    },
    vocabulary: {
      en: [
        ['Digit', 'One of the ten signs 0 to 9. The number 304 has three digits.'],
        ['Place value', 'What a digit is worth because of its place. In 45 the 4 is worth 40.'],
        ['Ones', 'The first place from the right. One small cube is a one.'],
        ['Tens', 'The second place from the right. A rod of ten small cubes is a ten.'],
        ['Hundreds', 'The third place from the right. A square of ten rods is a hundred.'],
        ['Thousands', 'The fourth place from the right. A large cube of ten squares is a thousand.'],
        ['Trade', 'To give ten blocks of one kind for one block of the next kind, or the other way round. Many books say “regroup”.'],
      ],
      id: [
        ['Angka', 'Salah satu dari sepuluh lambang 0 sampai 9. Bilangan 304 ditulis dengan tiga angka.'],
        ['Nilai tempat', 'Nilai sebuah angka karena tempatnya. Pada 45, angka 4 bernilai 40.'],
        ['Satuan', 'Tempat pertama dari kanan. Satu kubus kecil adalah satu satuan.'],
        ['Puluhan', 'Tempat kedua dari kanan. Satu batang dari sepuluh kubus kecil adalah satu puluhan.'],
        ['Ratusan', 'Tempat ketiga dari kanan. Satu lempeng persegi dari sepuluh batang adalah satu ratusan.'],
        ['Ribuan', 'Tempat keempat dari kanan. Satu kubus besar dari sepuluh lempeng adalah satu ribuan.'],
        ['Menukar', 'Memberikan sepuluh balok satu jenis untuk mendapat satu balok jenis berikutnya, atau sebaliknya. Dalam hitung bersusun disebut menyimpan dan meminjam.'],
      ],
    },
    misconceptions: {
      en: [
        ['Three hundred four is written 3004.', 'That writes 300 and then 4. The 4 belongs in the ones place of 300, so it takes the place of the last 0: 304.'],
        ['The 0 is nothing, so you can leave it out.', 'Without the 0 the other digits move to other places. 304 turns into 34. Switch on “Leave out the zeros” to see it.'],
        ['The number with more blocks is bigger.', '999 needs 27 blocks and 1,000 needs only one, but 1,000 is bigger. It matters what the blocks are worth.'],
        ['After a trade there are fewer blocks, so the number is smaller.', 'Ten ones and one ten are worth the same. The number does not change.'],
        ['The 4 in 2,345 means four.', 'It means four tens, which is 40.'],
      ],
      id: [
        ['Tiga ratus empat ditulis 3004.', 'Itu berarti menulis 300 lalu 4. Angka 4 seharusnya menempati tempat satuan pada 300, jadi menggantikan 0 yang terakhir: 304.'],
        ['Angka 0 tidak berarti apa-apa, jadi boleh dihilangkan.', 'Tanpa angka 0, angka lain bergeser ke tempat lain. 304 berubah menjadi 34. Nyalakan “Hilangkan angka nol” untuk melihatnya.'],
        ['Bilangan yang baloknya lebih banyak pasti lebih besar.', '999 memerlukan 27 balok dan 1.000 hanya satu, tetapi 1.000 lebih besar. Yang menentukan adalah nilai baloknya.'],
        ['Setelah ditukar, baloknya lebih sedikit, jadi bilangannya lebih kecil.', 'Sepuluh satuan dan satu puluhan nilainya sama. Bilangannya tidak berubah.'],
        ['Angka 4 pada 2.345 berarti empat.', 'Artinya empat puluhan, yaitu 40.'],
      ],
    },
    realWorld: {
      en: [
        'Indonesian money can be traded in the same way: ten notes of Rp1.000 for one note of Rp10.000, and ten of those for one note of Rp100.000.',
        'The counter in a car or on a motorbike that shows the kilometres works in places. When the ones wheel goes from 9 to 0, the tens wheel moves on by one.',
        'In Indonesia people write a dot after the thousands: 1.000. In English it is a comma: 1,000. Both mean one thousand.',
        'The ancient Romans wrote numbers without places and without a zero. For 2,345 they needed eight letters: MMCCCXLV.',
      ],
      id: [
        'Uang rupiah bisa ditukar dengan cara yang sama: sepuluh lembar Rp1.000 dengan satu lembar Rp10.000, dan sepuluh lembar itu dengan satu lembar Rp100.000.',
        'Penunjuk kilometer pada mobil atau motor memakai nilai tempat. Ketika roda satuan berputar dari 9 ke 0, roda puluhan maju satu.',
        'Di Indonesia, ribuan ditulis dengan titik: 1.000. Dalam bahasa Inggris dipakai koma: 1,000. Keduanya berarti seribu.',
        'Bangsa Romawi kuno menulis bilangan tanpa nilai tempat dan tanpa nol. Untuk 2.345 mereka memerlukan delapan huruf: MMCCCXLV.',
      ],
    },
    questions: {
      en: [
        { q: 'On the mat lie 3 squares, 12 rods and 4 small cubes. Which number is that, and how do you write it?', a: 'It is 424. Ten of the 12 rods can be traded for one square. Then there are 4 squares, 2 rods and 4 small cubes: 400 + 20 + 4 = 424.' },
        { q: 'Which is bigger, 3,099 or 3,100? Which place decides?', a: '3,100 is bigger. The thousands are the same. The hundreds decide: 1 is more than 0. You do not have to look at the 99.' },
        { q: 'You want to take 5 away from 32. There are only 2 small cubes. What can you do with the blocks?', a: 'Trade one rod for ten small cubes. Now there are 2 rods and 12 small cubes, which is still 32. Take 5 small cubes away: 2 rods and 7 small cubes are left, so 32 − 5 = 27.' },
      ],
      id: [
        { q: 'Di atas alas ada 3 lempeng, 12 batang, dan 4 kubus kecil. Bilangan apa itu, dan bagaimana menulisnya?', a: 'Bilangannya 424. Sepuluh dari 12 batang bisa ditukar dengan satu lempeng. Lalu ada 4 lempeng, 2 batang, dan 4 kubus kecil: 400 + 20 + 4 = 424.' },
        { q: 'Mana yang lebih besar, 3.099 atau 3.100? Tempat mana yang menentukan?', a: '3.100 lebih besar. Ribuannya sama. Ratusannya yang menentukan: 1 lebih dari 0. Kamu tidak perlu melihat 99.' },
        { q: 'Kamu ingin mengurangi 32 dengan 5. Kubus kecilnya hanya 2. Apa yang bisa kamu lakukan dengan baloknya?', a: 'Tukar satu batang dengan sepuluh kubus kecil. Sekarang ada 2 batang dan 12 kubus kecil, tetap 32. Ambil 5 kubus kecil: tersisa 2 batang dan 7 kubus kecil, jadi 32 − 5 = 27.' },
      ],
    },
    quiz: {
      en: [
        { q: 'In the sim, clear the mat and build 3 hundreds, 11 tens and 5 ones. Which number is that?', options: [
          { text: '3115', why: 'Here the three counts are written one after the other. But a place can hold only one digit. Trade ten tens first.' },
          { text: '415', why: '11 tens are 110. So it is 300 + 110 + 5 = 415. After the trade there are 4 hundreds, 1 ten and 5 ones.', right: true },
          { text: '315', why: 'Ten of the 11 tens were lost here. They are worth one more hundred.' },
          { text: '19', why: '19 is the number of blocks. The blocks are not all worth 1.' },
        ] },
        { q: 'How do you write four hundred seven in digits?', options: [
          { text: '47', why: 'In 47 the 4 stands in the tens place. That is only forty-seven.' },
          { text: '4007', why: 'This is 400 with a 7 after it. It reads four thousand seven.' },
          { text: '407', why: '4 hundreds, no tens, 7 ones. The 0 keeps the tens place open.', right: true },
          { text: '470', why: 'Here the 7 stands in the tens place. That is four hundred seventy.' },
        ] },
        { q: 'You trade one rod for ten small cubes. What is true after that?', options: [
          { text: 'There are 9 more blocks, and the number is the same.', why: 'One block goes away and ten come. Together they are worth the same as before.', right: true },
          { text: 'There are 9 more blocks, and the number is bigger by 9.', why: 'You see more blocks, but ten small cubes are worth just as much as one rod.' },
          { text: 'There are 10 more blocks, and the number is the same.', why: 'The number is the same, that is right. But the rod is gone, so there are only 9 more blocks.' },
        ] },
        { q: 'A factory puts 10 pencils in a box and 10 boxes in a carton. Sari counts 2 full cartons and 6 single pencils. There are no single boxes. How many pencils are there?', options: [
          { text: '26', why: 'That would be 2 boxes and 6 pencils. A carton holds 100 pencils.' },
          { text: '260', why: 'That would be 2 cartons and 6 boxes. The 6 are single pencils.' },
          { text: '2006', why: 'That is 200 with a 6 after it. The 6 belongs in the ones place of 200.' },
          { text: '206', why: '2 cartons are 200 pencils. There are no boxes, so a 0 stands in the tens place, and 6 in the ones place.', right: true },
        ] },
      ],
      id: [
        { q: 'Di simulasi, kosongkan alas, lalu susun 3 ratusan, 11 puluhan, dan 5 satuan. Bilangan apa itu?', options: [
          { text: '3115', why: 'Di sini banyaknya balok ditulis berurutan. Padahal satu tempat hanya memuat satu angka. Tukar dulu sepuluh puluhan.' },
          { text: '415', why: '11 puluhan adalah 110. Jadi 300 + 110 + 5 = 415. Setelah ditukar ada 4 ratusan, 1 puluhan, dan 5 satuan.', right: true },
          { text: '315', why: 'Sepuluh dari 11 puluhan hilang di sini. Nilainya satu ratusan lagi.' },
          { text: '19', why: '19 adalah banyaknya balok. Nilai baloknya tidak semuanya 1.' },
        ] },
        { q: 'Bagaimana menulis empat ratus tujuh dengan angka?', options: [
          { text: '47', why: 'Pada 47, angka 4 menempati tempat puluhan. Itu hanya empat puluh tujuh.' },
          { text: '4007', why: 'Ini 400 yang diikuti angka 7. Dibaca empat ribu tujuh.' },
          { text: '407', why: '4 ratusan, tidak ada puluhan, 7 satuan. Angka 0 menjaga tempat puluhan.', right: true },
          { text: '470', why: 'Di sini angka 7 menempati tempat puluhan. Itu empat ratus tujuh puluh.' },
        ] },
        { q: 'Kamu menukar satu batang dengan sepuluh kubus kecil. Apa yang benar setelah itu?', options: [
          { text: 'Baloknya bertambah 9, dan bilangannya tetap.', why: 'Satu balok pergi dan sepuluh balok datang. Nilai seluruhnya sama seperti sebelumnya.', right: true },
          { text: 'Baloknya bertambah 9, dan bilangannya bertambah 9.', why: 'Baloknya tampak lebih banyak, tetapi nilai sepuluh kubus kecil sama dengan nilai satu batang.' },
          { text: 'Baloknya bertambah 10, dan bilangannya tetap.', why: 'Benar, bilangannya tetap. Tetapi batangnya sudah diberikan, jadi baloknya hanya bertambah 9.' },
        ] },
        { q: 'Sebuah pabrik memasukkan 10 pensil ke dalam satu kotak dan 10 kotak ke dalam satu kardus. Sari menghitung 2 kardus penuh dan 6 pensil lepas. Tidak ada kotak yang lepas. Berapa banyak pensilnya?', options: [
          { text: '26', why: 'Itu berarti 2 kotak dan 6 pensil. Satu kardus berisi 100 pensil.' },
          { text: '260', why: 'Itu berarti 2 kardus dan 6 kotak. Padahal yang 6 adalah pensil lepas.' },
          { text: '2006', why: 'Ini 200 yang diikuti angka 6. Angka 6 seharusnya menempati tempat satuan pada 200.' },
          { text: '206', why: '2 kardus adalah 200 pensil. Tidak ada kotak lepas, jadi angka 0 menempati tempat puluhan, dan 6 menempati tempat satuan.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students can trade ten blocks for one and one for ten, show that the number stays the same, and write numbers with a 0 inside.',
        time: '35 minutes: 5 to predict, 15 for the lab, 10 for the tasks and “Give me a number”, 5 to talk.',
        before: [
          'Choose the mat for your class under “Places on the mat”: tens and ones for the youngest, thousands for grades 3 and 4.',
          'Real blocks are best to start with. Sticks tied in bundles of ten work as well.',
          'Let everyone write down the prediction before the first trade.',
        ],
        during: [
          'Ask before every trade: “Which blocks go away? What do you get for them?”',
          'After a trade, let students lay ten small cubes beside a rod in their minds: are they equally long?',
          '“Give me a number” gives a number in words, often one with a 0. Students write it in digits first and then build it. The cards stay face down until the blocks are right.',
        ],
        after: [
          'Collect ways to write “three hundred four”: 34, 3004, 304. Let students show with blocks what each one means.',
          'Compare with a sum on paper: carrying a 1 is the same trade.',
        ],
        answers: [
          'Prediction: the number stays the same, 242. There are 9 blocks fewer: 8 instead of 17.',
          'Lab, blocks in each row: 17, 8 and 17 for 242, then 25, 16 and 7 for 304. Ten blocks go and one comes, so the difference is always 9.',
          'Task 1: at 10 ones. Trade them for one ten. Then the cards show 10.',
          'Task 2: the card for the tens shows 0. Without it the cards read 34, because the 3 has moved into the tens place.',
          'Task 3: with three places, 17 more blocks, such as 99 (18 blocks) and 100 (1 block). With four places, 26 more, such as 999 (27 blocks) and 1,000 (1 block).',
        ],
        listen: '“Zero is nothing, so I leave it out.” Ask the student to build 304 and to switch on “Leave out the zeros”. Then ask: “What is the 3 worth now?”',
        oneDevice: 'Switch on “Turn the cards over” and build a number on the projector. Everyone writes the number on paper. Turn the cards face up again and compare. Begin with 215, then 304, then 4 hundreds, 9 tens and 13 ones (503).',
      },
      id: {
        goal: 'Siswa dapat menukar sepuluh balok dengan satu balok dan sebaliknya, menunjukkan bahwa bilangannya tetap, dan menulis bilangan yang memuat angka 0.',
        time: '35 menit (satu jam pelajaran): 5 untuk prediksi, 15 untuk lab, 10 untuk tugas dan “Beri aku bilangan”, 5 untuk diskusi.',
        before: [
          'Pilih alas yang cocok untuk kelasmu di “Nilai tempat pada alas”: puluhan dan satuan untuk siswa termuda, ribuan untuk kelas 3 dan 4.',
          'Sebaiknya mulai dengan balok sungguhan. Lidi atau stik yang diikat sepuluh-sepuluh juga bisa dipakai.',
          'Minta semua siswa menulis prediksi sebelum penukaran pertama.',
        ],
        during: [
          'Tanyakan sebelum setiap penukaran: “Balok mana yang diberikan? Apa yang kamu dapat?”',
          'Setelah menukar, minta siswa membayangkan sepuluh kubus kecil di samping satu batang: apakah sama panjang?',
          '“Beri aku bilangan” menyebut bilangan dengan kata-kata, sering kali yang memuat angka 0. Siswa menulisnya dengan angka dulu, lalu menyusunnya. Kartunya tetap tertutup sampai baloknya tepat.',
        ],
        after: [
          'Kumpulkan berbagai cara menulis “tiga ratus empat”: 34, 3004, 304. Minta siswa menunjukkan arti masing-masing dengan balok.',
          'Bandingkan dengan penjumlahan bersusun: menyimpan 1 adalah penukaran yang sama.',
        ],
        answers: [
          'Prediksi: bilangannya tetap, yaitu 242. Baloknya berkurang 9: dari 17 menjadi 8.',
          'Lab, banyaknya balok di setiap baris: 17, 8, dan 17 untuk 242, lalu 25, 16, dan 7 untuk 304. Sepuluh balok diberikan dan satu diterima, jadi selisihnya selalu 9.',
          'Tugas 1: pada 10 satuan. Tukar dengan satu puluhan. Lalu kartunya menunjukkan 10.',
          'Tugas 2: kartu puluhan menunjukkan 0. Tanpa angka 0 kartunya terbaca 34, karena angka 3 bergeser ke tempat puluhan.',
          'Tugas 3: dengan tiga tempat, lebih 17 balok, misalnya 99 (18 balok) dan 100 (1 balok). Dengan empat tempat, lebih 26 balok, misalnya 999 (27 balok) dan 1.000 (1 balok).',
        ],
        listen: '“Nol itu tidak ada, jadi tidak usah ditulis.” Minta siswa menyusun 304 dan menyalakan “Hilangkan angka nol”. Lalu tanyakan: “Berapa nilai angka 3 sekarang?”',
        oneDevice: 'Nyalakan “Balikkan kartu angka” dan susun sebuah bilangan di layar proyektor. Semua siswa menulis bilangannya di kertas. Buka lagi kartunya dan bandingkan. Mulai dengan 215, lalu 304, lalu 4 ratusan, 9 puluhan, dan 13 satuan (503).',
      },
    },
  },
};
