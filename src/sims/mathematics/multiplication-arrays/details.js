// Long-form text for the sim page, written for students of grades 3 and 4 and their teachers.
// Everywhere: rows × columns = number of groups × how many in each group, as in Indonesian school books (3 × 4 = 4 + 4 + 4).
export default {
  objectives: {
    en: [
      'Read an array as equal groups: the first number tells how many rows, the second how many are in each row.',
      'Find out what changes and what stays the same when an array is turned.',
      'Cut a hard multiplication into two easier ones.',
      'Use rows to share equally, with or without a remainder, and find the factors of a number.',
    ],
    id: [
      'Membaca larik sebagai kelompok yang sama banyak: bilangan pertama adalah banyak baris, bilangan kedua adalah isi setiap baris.',
      'Mencari tahu apa yang berubah dan apa yang tetap sama saat larik diputar.',
      'Memotong perkalian yang sulit menjadi dua perkalian yang lebih mudah.',
      'Memakai baris untuk membagi sama banyak, dengan atau tanpa sisa, dan menemukan faktor suatu bilangan.',
    ],
  },
  tryThis: {
    en: [
      'Choose “Rows and columns” and make 5 rows of 8 cookies. Before you count: how many groups are there, and how many are in each group? Say the sum aloud. Then count row by row.',
      'Choose “Cut it into two parts” with 7 rows and 8 columns. Where do you cut so that you know both parts by heart? Find two different cuts, one between columns and one between rows. What is the total each time?',
      'Choose “Share into rows” with 24 things. Try every number of rows from 1 to 10. When is something left over? Then choose “All rectangles for one number” with 24. What do you notice?',
    ],
    id: [
      'Pilih “Baris dan kolom” dan buat 5 baris berisi 8 kue. Sebelum menghitung: ada berapa kelompok, dan berapa isi setiap kelompok? Ucapkan penjumlahannya. Lalu hitung baris demi baris.',
      'Pilih “Potong menjadi dua bagian” dengan 7 baris dan 8 kolom. Di mana kamu memotong agar kedua bagiannya sudah kamu hafal? Temukan dua potongan berbeda, satu di antara kolom dan satu di antara baris. Berapa jumlahnya setiap kali?',
      'Pilih “Bagi ke dalam baris” dengan 24 benda. Coba setiap banyak baris dari 1 sampai 10. Kapan ada sisa? Lalu pilih “Semua persegi panjang untuk satu bilangan” dengan 24. Apa yang kamu temukan?',
    ],
  },

  learn: {
    background: {
      en: [
        'Look at an egg tray. The eggs lie in rows, and every row has the same number of eggs. Things that lie in equal rows and columns like this are called an array. A row goes from left to right. A column goes from top to bottom.',
        'Every row is a group. If a tray has 3 rows with 4 eggs in each row, there are 3 groups of 4. We write 3 × 4. It means 4 + 4 + 4. So the first number tells how many groups there are, and the second number tells how many are in each group.',
        'You can turn the tray. Then the rows become columns, and the groups are different. But nobody put an egg in or took one out. This helps you to learn the times tables: if you know one fact, you know its turned partner too.',
        'You can also cut an array into two parts. You count each part and add. This is useful for hard facts: cut so that you get numbers that you know by heart, for example 5 or 10 in a row.',
        'Division is the same picture, the other way round. You have all the things and share them equally into rows. If the last round cannot be finished, something is left over. This is the remainder. When nothing is left over, the number of rows is a factor of the total.',
      ],
      id: [
        'Perhatikan rak telur. Telurnya tersusun dalam baris, dan isi setiap baris sama banyak. Benda yang tersusun dalam baris dan kolom seperti ini, dengan isi setiap baris sama banyak, disebut larik. Baris berjalan dari kiri ke kanan. Kolom berjalan dari atas ke bawah.',
        'Setiap baris adalah satu kelompok. Kalau sebuah rak punya 3 baris dan setiap baris berisi 4 telur, ada 3 kelompok berisi 4. Kita menulis 3 × 4. Artinya 4 + 4 + 4. Jadi, bilangan pertama adalah banyak kelompok, dan bilangan kedua adalah isi setiap kelompok.',
        'Raknya bisa diputar. Lalu baris menjadi kolom, dan kelompoknya berbeda. Tetapi, tidak ada yang menambah atau mengambil telur. Ini membantumu menghafal perkalian: kalau kamu tahu satu perkalian, kamu juga tahu pasangannya yang diputar.',
        'Larik juga bisa dipotong menjadi dua bagian. Hitung setiap bagian, lalu jumlahkan. Ini berguna untuk perkalian yang sulit: potonglah sehingga muncul bilangan yang sudah kamu hafal, misalnya 5 atau 10 dalam satu baris.',
        'Pembagian memakai gambar yang sama, tetapi dari arah sebaliknya. Kamu punya semua bendanya dan membaginya sama banyak ke dalam baris. Kalau putaran terakhir tidak bisa selesai, ada benda yang tersisa. Itu disebut sisa. Kalau tidak ada sisa, banyak barisnya adalah faktor dari jumlah benda.',
      ],
    },
    figure: {
      caption: {
        en: 'Above: the same tray before and after turning. Below: a tray cut into two easier parts.',
        id: 'Atas: rak yang sama sebelum dan sesudah diputar. Bawah: rak yang dipotong menjadi dua bagian yang lebih mudah.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const S = 25;
        const array = (x, y, rows, cols, fill, line) => `<rect x="${x - 4}" y="${y - 4}" width="${cols * S + 8}" height="${rows * S + 8}" rx="6" fill="#c9c6bd" stroke="#77746b" stroke-width="1.4"/>${Array.from({ length: rows }, (_, r) => `${Array.from({ length: cols }, (_, c) => `<ellipse cx="${x + (c + 0.5) * S}" cy="${y + (r + 0.5) * S}" rx="8" ry="9.6" fill="${fill}" stroke="#7a4a24" stroke-width="1.2"/>`).join('')}<rect x="${x + 0.8}" y="${y + r * S + 0.8}" width="${cols * S - 1.6}" height="${S - 1.6}" rx="8" fill="none" stroke="${line}" stroke-width="2.2"/>`).join('')}`;
        return `
<svg viewBox="0 0 344 372" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('3 rows of 4 eggs, 3 times 4 is 12. The tray is turned: 4 rows of 3 eggs, 4 times 3 is 12. Below: 4 rows of 7 eggs cut after the fifth column into 4 times 5 and 4 times 2, 20 and 8, together 28.', '3 baris berisi 4 telur, 3 kali 4 sama dengan 12. Raknya diputar: 4 baris berisi 3 telur, 4 kali 3 sama dengan 12. Di bawah: 4 baris berisi 7 telur dipotong setelah kolom kelima menjadi 4 kali 5 dan 4 kali 2, 20 dan 8, bersama-sama 28.')}">
  <defs><marker id="maA" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" refX="6" refY="6" orient="auto"><path d="M0 0L12 6L0 12z" fill="#c2410c"/></marker></defs>
  <style>text{font:600 14px system-ui,sans-serif;fill:currentColor;text-anchor:middle}.b{font-size:17px;font-weight:800}</style>
  ${array(24, 24, 3, 4, '#e6b083', '#1d4ed8')}
  ${array(228, 12, 4, 3, '#e6b083', '#1d4ed8')}
  <path d="M142 78Q174 34 208 66" fill="none" stroke="#c2410c" stroke-width="3" marker-end="url(#maA)"/>
  <text x="174" y="36">${L('turn', 'putar')}</text>
  <text x="74" y="140" class="b">3 × 4 = 12</text><text x="74" y="159">${L('3 groups of 4', '3 kelompok berisi 4')}</text><text x="74" y="177">4 + 4 + 4</text>
  <text x="266" y="140" class="b">4 × 3 = 12</text><text x="266" y="159">${L('4 groups of 3', '4 kelompok berisi 3')}</text><text x="266" y="177">3 + 3 + 3 + 3</text>
  ${array(70, 204, 4, 5, '#e6b083', '#0f766e')}
  ${array(219, 204, 4, 2, '#e6b083', '#7e22ce')}
  <path d="M207 194V316" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/>
  <text x="132" y="330">4 × 5 = 20</text><text x="252" y="330">4 × 2 = 8</text>
  <text x="172" y="358" class="b">4 × 7 = 20 + 8 = 28</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'In an array all rows are equally long. Rows are the groups.',
        '3 × 4 means 3 groups of 4: 4 + 4 + 4.',
        'When you turn an array, the groups change and the total stays the same: 3 × 4 = 4 × 3.',
        'You may cut an array into two parts, count both and add: 4 × 7 = 4 × 5 + 4 × 2.',
        'Dividing means sharing equally. What does not fill a whole round is the remainder.',
        'The factors of a number are the numbers of rows that leave no remainder.',
      ],
      id: [
        'Dalam larik, semua baris sama panjang. Baris adalah kelompoknya.',
        '3 × 4 artinya 3 kelompok berisi 4: 4 + 4 + 4.',
        'Kalau larik diputar, kelompoknya berubah dan jumlahnya tetap: 3 × 4 = 4 × 3.',
        'Larik boleh dipotong menjadi dua bagian. Hitung keduanya, lalu jumlahkan: 4 × 7 = 4 × 5 + 4 × 2.',
        'Membagi artinya membagi sama banyak. Benda yang tidak cukup untuk satu putaran penuh adalah sisa.',
        'Faktor suatu bilangan adalah banyak baris yang tidak meninggalkan sisa.',
      ],
    },
    vocabulary: {
      en: [
        ['Array', 'Things in equal rows and columns.'],
        ['Row', 'A line from left to right.'],
        ['Column', 'A line from top to bottom.'],
        ['Product', 'The result of a multiplication. In 3 × 4 = 12 it is 12.'],
        ['Remainder', 'What is left over when you cannot share everything equally.'],
        ['Factor', 'A number that divides another number with nothing left over. 3 is a factor of 12.'],
        ['Prime number', 'A number with exactly two factors: 1 and itself. 13 is a prime number.'],
      ],
      id: [
        ['Larik', 'Benda yang tersusun dalam baris dan kolom. Isi setiap baris sama banyak.'],
        ['Baris', 'Susunan dari kiri ke kanan.'],
        ['Kolom', 'Susunan dari atas ke bawah.'],
        ['Hasil kali', 'Hasil dari perkalian. Pada 3 × 4 = 12, hasil kalinya 12.'],
        ['Sisa', 'Benda yang tertinggal karena tidak bisa dibagi sama banyak.'],
        ['Faktor', 'Bilangan yang membagi habis bilangan lain. 3 adalah faktor dari 12.'],
        ['Bilangan prima', 'Bilangan yang punya tepat dua faktor: 1 dan bilangan itu sendiri. 13 adalah bilangan prima.'],
      ],
    },
    misconceptions: {
      en: [
        ['3 × 4 and 4 × 3 mean the same thing.', 'The total is the same, but the groups are not. 3 plates with 4 cookies look different from 4 plates with 3 cookies.'],
        ['When you cut 4 × 7, you must cut both numbers.', 'Only one number is cut. 4 × 7 becomes 4 × 5 and 4 × 2: both parts still have 4 rows.'],
        ['A bigger number always has more factors.', 'No. 12 has six factors, but 13 has only two.'],
        ['Everything can be shared equally without a remainder.', '24 things in 5 rows: each row gets 4, and 4 are left over.'],
      ],
      id: [
        ['3 × 4 dan 4 × 3 artinya sama.', 'Jumlahnya sama, tetapi kelompoknya tidak. 3 piring berisi 4 kue tampak berbeda dari 4 piring berisi 3 kue.'],
        ['Saat memotong 4 × 7, kedua bilangannya harus dipotong.', 'Hanya satu bilangan yang dipotong. 4 × 7 menjadi 4 × 5 dan 4 × 2: kedua bagian tetap punya 4 baris.'],
        ['Bilangan yang lebih besar selalu punya lebih banyak faktor.', 'Tidak. 12 punya enam faktor, tetapi 13 hanya punya dua.'],
        ['Semua bilangan bisa dibagi sama banyak tanpa sisa.', '24 benda dalam 5 baris: setiap baris mendapat 4, dan bersisa 4.'],
      ],
    },
    realWorld: {
      en: [
        'An egg tray for a shop often has 5 rows of 6 places. With two numbers the shopkeeper knows how many eggs it holds.',
        'Farmers plant seedlings in equal rows. They count one row and the number of rows, and so they know how many seedlings to buy.',
        'Floor tiles, chairs in a hall and windows of a tall building are arrays too.',
        'On medicine you may read 3 × 1. It means one tablet, three times a day. It does not mean three tablets at once.',
      ],
      id: [
        'Rak telur di toko sering punya 5 baris dan setiap baris berisi 6 tempat. Dengan dua bilangan, penjual tahu berapa telur isinya.',
        'Petani menanam bibit dalam baris, dan isi setiap baris sama banyak. Mereka menghitung isi satu baris dan banyak barisnya, jadi mereka tahu berapa bibit yang harus dibeli.',
        'Ubin lantai, kursi di aula, dan jendela gedung tinggi juga membentuk larik.',
        'Pada obat kamu bisa membaca 3 × 1. Artinya satu tablet, tiga kali sehari. Bukan tiga tablet sekaligus.',
      ],
    },
    questions: {
      en: [
        { q: 'Draw 2 × 5 and 5 × 2 as cookies on plates. What is different?', a: '2 × 5 is 2 plates with 5 cookies on each. 5 × 2 is 5 plates with 2 cookies on each. Both have 10 cookies.' },
        { q: 'You do not know 6 × 9 by heart. Which two easier facts could you use?', a: 'For example 6 × 5 = 30 and 6 × 4 = 24, together 54. Or 5 × 9 = 45 and 1 × 9 = 9, together 54.' },
        { q: '30 children line up in rows of equal length. How many rows can there be?', a: '1, 2, 3, 5, 6, 10, 15 or 30 rows. These are the factors of 30. With 4 rows two children are left over.' },
      ],
      id: [
        { q: 'Gambarlah 2 × 5 dan 5 × 2 sebagai kue di atas piring. Apa bedanya?', a: '2 × 5 adalah 2 piring, masing-masing berisi 5 kue. 5 × 2 adalah 5 piring, masing-masing berisi 2 kue. Keduanya 10 kue.' },
        { q: 'Kamu belum hafal 6 × 9. Dua perkalian lebih mudah mana yang bisa kamu pakai?', a: 'Misalnya 6 × 5 = 30 dan 6 × 4 = 24, bersama-sama 54. Atau 5 × 9 = 45 dan 1 × 9 = 9, bersama-sama 54.' },
        { q: '30 anak berbaris dalam baris yang sama panjang. Berapa baris yang mungkin?', a: '1, 2, 3, 5, 6, 10, 15, atau 30 baris. Itulah faktor dari 30. Dengan 4 baris, dua anak tersisa.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Use the simulation: 8 rows and 7 columns, cut between columns after number 5. Count both parts. Which numbers do you get?', options: [
          { text: '35 and 21', why: 'You get these when you cut 8 × 7 between rows: 5 × 7 and 3 × 7. Look at “Cut between”.' },
          { text: '40 and 16', why: 'Yes. 8 × 5 = 40 and 8 × 2 = 16, together 56.', right: true },
          { text: '13 and 10', why: 'Here the numbers were added: 8 + 5 and 8 + 2. But there are 8 rows of 5 and 8 rows of 2.' },
          { text: '40 and 2', why: 'The second part has 2 columns, but it has 8 rows too: 8 × 2.' },
        ] },
        { q: 'Which story fits 3 × 5?', options: [
          { text: '3 bags with 5 oranges in each', why: 'Yes. 3 groups of 5: 5 + 5 + 5.', right: true },
          { text: '5 bags with 3 oranges in each', why: 'This is 5 groups of 3, so 5 × 3. The total is also 15, but the groups are different.' },
          { text: 'One bag with 3 oranges and one bag with 5 oranges', why: 'These groups are not equal. This is 3 + 5 = 8.' },
        ] },
        { q: 'On a box of medicine it says “3 × 1 tablet a day”. What must the patient do?', options: [
          { text: 'Take 3 tablets at once, one time a day', why: 'This would be 1 × 3. The total is the same, but 3 tablets at once can be dangerous.' },
          { text: 'Take 4 tablets a day', why: 'Do not add 3 and 1. It is 3 times 1 tablet.' },
          { text: 'Take 1 tablet at a time, three times a day', why: 'Yes. 3 groups of 1: 1 + 1 + 1.', right: true },
        ] },
        { q: 'A teacher has 23 chairs. She wants more than one row, all rows equally long, more than one chair in each row and no chair left over. Can she do it?', options: [
          { text: 'Yes, with 4 rows of 6', why: '4 × 6 = 24. One chair is missing.' },
          { text: 'No, some chairs are always left over', why: 'Yes. 23 is a prime number. Only 1 × 23 and 23 × 1 fit. You can test it with “All rectangles for one number”.', right: true },
          { text: 'Yes, with 3 rows of 7', why: '3 × 7 = 21. Two chairs are left over.' },
        ] },
      ],
      id: [
        { q: 'Pakai simulasi: 8 baris dan 7 kolom, potong di antara kolom setelah nomor 5. Hitung kedua bagian. Bilangan berapa yang kamu dapat?', options: [
          { text: '35 dan 21', why: 'Ini hasilnya kalau 8 × 7 dipotong di antara baris: 5 × 7 dan 3 × 7. Periksa “Potong di antara”.' },
          { text: '40 dan 16', why: 'Benar. 8 × 5 = 40 dan 8 × 2 = 16, bersama-sama 56.', right: true },
          { text: '13 dan 10', why: 'Di sini bilangannya dijumlahkan: 8 + 5 dan 8 + 2. Padahal ada 8 baris berisi 5 dan 8 baris berisi 2.' },
          { text: '40 dan 2', why: 'Bagian kedua punya 2 kolom, tetapi juga punya 8 baris: 8 × 2.' },
        ] },
        { q: 'Cerita mana yang cocok dengan 3 × 5?', options: [
          { text: '3 kantong, masing-masing berisi 5 jeruk', why: 'Benar. 3 kelompok berisi 5: 5 + 5 + 5.', right: true },
          { text: '5 kantong, masing-masing berisi 3 jeruk', why: 'Ini 5 kelompok berisi 3, jadi 5 × 3. Jumlahnya juga 15, tetapi kelompoknya berbeda.' },
          { text: 'Satu kantong berisi 3 jeruk dan satu kantong berisi 5 jeruk', why: 'Kelompoknya tidak sama banyak. Ini 3 + 5 = 8.' },
        ] },
        { q: 'Pada kotak obat tertulis “3 × 1 tablet sehari”. Apa yang harus dilakukan pasien?', options: [
          { text: 'Minum 3 tablet sekaligus, satu kali sehari', why: 'Ini 1 × 3. Jumlahnya sama, tetapi 3 tablet sekaligus bisa berbahaya.' },
          { text: 'Minum 4 tablet sehari', why: 'Jangan menjumlahkan 3 dan 1. Artinya 3 kali 1 tablet.' },
          { text: 'Minum 1 tablet setiap kali, tiga kali sehari', why: 'Benar. 3 kelompok berisi 1: 1 + 1 + 1.', right: true },
        ] },
        { q: 'Seorang guru punya 23 kursi. Ia ingin lebih dari satu baris, semua baris sama panjang, lebih dari satu kursi di setiap baris, dan tidak ada kursi yang tersisa. Bisakah?', options: [
          { text: 'Bisa, dengan 4 baris berisi 6', why: '4 × 6 = 24. Kurang satu kursi.' },
          { text: 'Tidak, selalu ada kursi yang tersisa', why: 'Benar. 23 adalah bilangan prima. Hanya 1 × 23 dan 23 × 1 yang cocok. Kamu bisa mengujinya dengan “Semua persegi panjang untuk satu bilangan”.', right: true },
          { text: 'Bisa, dengan 3 baris berisi 7', why: '3 × 7 = 21. Dua kursi tersisa.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students read rows × columns as equal groups, explain with the turned tray why the order does not change the total, and cut a hard fact into two easy ones.',
        time: 'Two lessons of 35 minutes. Lesson 1: 5 to predict, 20 for the lab, 10 to talk. Lesson 2: 15 for cutting, 10 for sharing and the rectangles, 10 for the quiz. Grade 3 can leave out the rectangles and prime numbers.',
        before: [
          'Bring real things: an egg tray, bottle caps, beans or buttons. Let students lay 3 rows of 4 and say the sum.',
          'Write 3 × 4 = 4 + 4 + 4 on the board. The first number is the number of groups. Indonesian school books read it this way. In some other countries a book may read it as 3 taken four times. The total is the same.',
          'Collect the predictions for 7 rows of 3 and 3 rows of 7 before anybody touches the simulation.',
        ],
        during: [
          'The total stays hidden until the student presses “Count row by row”. Ask for a guess first.',
          'Let students read each array aloud as a sentence: “6 rows of 4: 6 groups, with 4 in each.”',
          'In step 4 of the lab let them search on their own. Ask pairs who stop early: “How do you know that you have found all?”',
          'When they cut, ask: “Which number did you cut, and which one stayed the same?”',
        ],
        after: [
          'Lay a real tray on the table and walk around it. The children on two sides see different rows, but the same eggs.',
          'Collect all cuts of 7 × 8 on the board. Which one was the easiest for most students?',
          'Take a multiplication table and mark which facts you get for nothing by turning.',
        ],
        answers: [
          'Prediction and steps 1 and 2: 7 × 3 = 21 and 3 × 7 = 21. Both trays hold the same number. There are 7 groups of 3 or 3 groups of 7.',
          'Step 3: each pair has the same total, for example 5 × 6 = 30 and 6 × 5 = 30. With two equal numbers the turned array looks the same.',
          'Step 4: with 1 to 10 rows and columns there are four trays with 24: 3 × 8, 8 × 3, 4 × 6 and 6 × 4. With longer rows there would also be 1 × 24, 24 × 1, 2 × 12 and 12 × 2.',
          'Task 1: 5 groups of 8: 8 + 8 + 8 + 8 + 8. Counting gives 8, 16, 24, 32, 40.',
          'Task 2: for example between columns after number 5: 7 × 5 + 7 × 3 = 35 + 21 = 56. Between rows after number 5: 5 × 8 + 2 × 8 = 40 + 16 = 56. The total is always 56.',
          'Task 3: nothing is left over with 1, 2, 3, 4, 6 and 8 rows. Left over: 5 rows 4, 7 rows 3, 9 rows 6, 10 rows 4. The rows without a remainder are factors of 24. The rectangles also show 12 and 24, which the slider does not reach.',
        ],
        listen: '“7 × 3 and 3 × 7 are the same.” Ask what exactly is the same. The total is, the groups are not: 7 children with 3 sweets each are not 3 children with 7 sweets each. Listen also for students who cut both numbers: 7 × 8 is not 5 × 5 + 2 × 3.',
        oneDevice: 'Show the tray on the projector. The class says the sum together while the rows are counted. For the turn, let everyone turn a sheet of paper with a drawn array at the same moment.',
      },
      id: {
        goal: 'Siswa membaca baris × kolom sebagai kelompok yang sama banyak, menjelaskan dengan rak yang diputar mengapa urutan tidak mengubah jumlah, dan memotong perkalian yang sulit menjadi dua yang mudah.',
        time: 'Dua jam pelajaran, masing-masing 35 menit. Pelajaran 1: 5 menit prediksi, 20 menit lab, 10 menit diskusi. Pelajaran 2: 15 menit memotong, 10 menit membagi dan persegi panjang, 10 menit kuis. Kelas 3 boleh melewati persegi panjang dan bilangan prima.',
        before: [
          'Bawa benda sungguhan: rak telur, tutup botol, kacang, atau kancing. Minta siswa menyusun 3 baris berisi 4 dan mengucapkan penjumlahannya.',
          'Tulis 3 × 4 = 4 + 4 + 4 di papan tulis. Bilangan pertama adalah banyak kelompok. Buku pelajaran di Indonesia membacanya seperti ini. Di beberapa negara lain, buku bisa membacanya sebagai 3 yang diambil empat kali. Jumlahnya sama.',
          'Kumpulkan prediksi untuk 7 baris berisi 3 dan 3 baris berisi 7 sebelum ada yang menyentuh simulasi.',
        ],
        during: [
          'Jumlahnya tersembunyi sampai siswa menekan “Hitung baris demi baris”. Minta tebakan dulu.',
          'Minta siswa membaca setiap larik sebagai kalimat: “6 baris berisi 4: 6 kelompok, masing-masing berisi 4.”',
          'Pada langkah 4 di lab, biarkan mereka mencari sendiri. Tanyakan kepada pasangan yang cepat berhenti: “Bagaimana kamu tahu bahwa semuanya sudah ditemukan?”',
          'Saat mereka memotong, tanyakan: “Bilangan mana yang kamu potong, dan mana yang tetap?”',
        ],
        after: [
          'Letakkan rak sungguhan di meja dan berjalanlah mengelilinginya. Anak-anak di dua sisi melihat baris yang berbeda, tetapi telurnya sama.',
          'Kumpulkan semua potongan 7 × 8 di papan tulis. Mana yang paling mudah bagi kebanyakan siswa?',
          'Ambil tabel perkalian dan tandai perkalian mana yang langsung didapat dengan memutar.',
        ],
        answers: [
          'Prediksi serta langkah 1 dan 2: 7 × 3 = 21 dan 3 × 7 = 21. Isi kedua rak sama banyak. Ada 7 kelompok berisi 3 atau 3 kelompok berisi 7.',
          'Langkah 3: setiap pasangan punya jumlah yang sama, misalnya 5 × 6 = 30 dan 6 × 5 = 30. Kalau kedua bilangannya sama, larik yang diputar tampak sama.',
          'Langkah 4: dengan 1 sampai 10 baris dan kolom ada empat rak berisi 24: 3 × 8, 8 × 3, 4 × 6, dan 6 × 4. Dengan baris yang lebih panjang ada juga 1 × 24, 24 × 1, 2 × 12, dan 12 × 2.',
          'Tugas 1: 5 kelompok berisi 8: 8 + 8 + 8 + 8 + 8. Hitungannya 8, 16, 24, 32, 40.',
          'Tugas 2: misalnya di antara kolom setelah nomor 5: 7 × 5 + 7 × 3 = 35 + 21 = 56. Di antara baris setelah nomor 5: 5 × 8 + 2 × 8 = 40 + 16 = 56. Jumlahnya selalu 56.',
          'Tugas 3: tidak ada sisa dengan 1, 2, 3, 4, 6, dan 8 baris. Sisanya: 5 baris 4, 7 baris 3, 9 baris 6, 10 baris 4. Banyak baris tanpa sisa adalah faktor dari 24. Persegi panjangnya juga menunjukkan 12 dan 24, yang tidak dicapai penggeser.',
        ],
        listen: '“7 × 3 dan 3 × 7 itu sama.” Tanyakan apa tepatnya yang sama. Jumlahnya sama, kelompoknya tidak: 7 anak dengan masing-masing 3 permen bukan 3 anak dengan masing-masing 7 permen. Perhatikan juga siswa yang memotong kedua bilangan: 7 × 8 bukan 5 × 5 + 2 × 3.',
        oneDevice: 'Tampilkan rak dengan proyektor. Kelas mengucapkan penjumlahannya bersama-sama saat baris dihitung. Untuk bagian memutar, minta semua siswa memutar selembar kertas bergambar larik pada saat yang sama.',
      },
    },
  },
};
