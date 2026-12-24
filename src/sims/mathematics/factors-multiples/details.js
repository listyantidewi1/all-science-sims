// Long-form text for the Factors and Multiples sim (grades 5-6).
export default {
  objectives: {
    en: [
      'Find all factors of a number by laying tiles in rectangles.',
      'Recognise a prime number by the rectangles it makes.',
      'Tell factors and multiples of a number apart.',
      'Find the greatest common factor (GCF) and the least common multiple (LCM) of two numbers and explain what they mean.',
    ],
    id: [
      'Menemukan semua faktor sebuah bilangan dengan menyusun ubin menjadi persegi panjang.',
      'Mengenali bilangan prima dari persegi panjang yang dibentuknya.',
      'Membedakan faktor dan kelipatan sebuah bilangan.',
      'Menentukan faktor persekutuan terbesar (FPB) dan kelipatan persekutuan terkecil (KPK) dua bilangan serta menjelaskan artinya.',
    ],
  },
  tryThis: {
    en: [
      'Find all rectangles for every number from 1 to 10. Share the numbers in your group. Which numbers make only one rectangle?',
      'Find a number that makes four different rectangles. Up to 36 there is only one number that makes five. Which one?',
      'Two different numbers have the GCF 6 and the LCM 36. Which numbers can they be? There is more than one pair.',
    ],
    id: [
      'Temukan semua persegi panjang untuk setiap bilangan dari 1 sampai 10. Bagi bilangannya di dalam kelompokmu. Bilangan mana yang hanya membentuk satu persegi panjang?',
      'Temukan bilangan yang membentuk empat persegi panjang yang berbeda. Sampai 36 hanya ada satu bilangan yang membentuk lima. Bilangan berapa?',
      'Dua bilangan yang berbeda mempunyai FPB 6 dan KPK 36. Bilangan berapa saja itu? Ada lebih dari satu pasangan.',
    ],
  },

  learn: {
    background: {
      en: [
        'Take 10 tiles and lay them in a full rectangle. You can make 1 row of 10 or 2 rows of 5. With 3 rows one tile is left over. The sides of the full rectangles are the factors of 10: 1, 2, 5 and 10. A factor divides a number and leaves nothing over.',
        'Some numbers, such as 11, make only one rectangle: one long row. They have exactly two factors, 1 and the number itself. They are called prime numbers. The number 1 is special. It also makes only one rectangle, but it has only one factor. So it is not a prime number.',
        'Multiples go the other way. You get the multiples of 10 when you put strips of 10 tiles one after another: 10, 20, 30, 40 and so on. A number has only a few factors, and none is larger than the number itself. It has endlessly many multiples, and none except 0 is smaller than the number itself.',
        'Two numbers can have factors in common. For 8 and 12 the common factors are 1, 2 and 4. The largest, 4, is the greatest common factor or GCF. Some books call it GCD or HCF. Two numbers also have multiples in common. For 8 and 12 they are 24, 48, 72 and so on. The smallest, 24, is the least common multiple or LCM.',
        'A look at the products helps to check: 8 × 12 = 96, and 4 × 24 = 96 too. GCF × LCM is always the same as the product of the two numbers. If the GCF is 1, the LCM is simply the product.',
      ],
      id: [
        'Ambil 10 ubin dan susun menjadi persegi panjang yang penuh. Kamu bisa membuat 1 baris berisi 10 atau 2 baris berisi 5. Dengan 3 baris, tersisa satu ubin. Panjang sisi persegi panjang yang penuh adalah faktor dari 10: 1, 2, 5, dan 10. Faktor membagi sebuah bilangan tanpa sisa.',
        'Beberapa bilangan, misalnya 11, hanya membentuk satu persegi panjang: satu baris yang panjang. Faktornya tepat dua, yaitu 1 dan bilangan itu sendiri. Bilangan seperti ini disebut bilangan prima. Bilangan 1 itu istimewa. Bilangan ini juga hanya membentuk satu persegi panjang, tetapi faktornya hanya satu. Jadi 1 bukan bilangan prima.',
        'Kelipatan berjalan ke arah sebaliknya. Kelipatan 10 kamu dapatkan dengan menyambung potongan berisi 10 ubin satu per satu: 10, 20, 30, 40, dan seterusnya. Sebuah bilangan hanya mempunyai beberapa faktor, dan tidak ada yang lebih besar daripada bilangan itu sendiri. Kelipatannya tidak ada habisnya, dan selain 0 tidak ada yang lebih kecil daripada bilangan itu sendiri.',
        'Dua bilangan bisa mempunyai faktor yang sama. Untuk 8 dan 12, faktor persekutuannya adalah 1, 2, dan 4. Yang terbesar, yaitu 4, adalah faktor persekutuan terbesar atau FPB. Dua bilangan juga mempunyai kelipatan yang sama. Untuk 8 dan 12, kelipatan persekutuannya adalah 24, 48, 72, dan seterusnya. Yang terkecil, yaitu 24, adalah kelipatan persekutuan terkecil atau KPK.',
        'Kamu bisa memeriksanya dengan perkalian: 8 × 12 = 96, dan 4 × 24 = 96 juga. FPB × KPK selalu sama dengan hasil kali kedua bilangan. Jika FPB-nya 1, KPK-nya adalah hasil kali itu.',
      ],
    },
    figure: {
      caption: {
        en: 'Factors fit into 12, so there are only a few. Multiples of 12 are made of whole twelves, and they never end. The number 12 itself belongs to both.',
        id: 'Faktor pas masuk ke dalam 12, jadi jumlahnya hanya beberapa. Kelipatan 12 tersusun dari 12 yang utuh, dan tidak ada habisnya. Bilangan 12 sendiri termasuk keduanya.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en), k = 8.4, x0 = 44;
        const parts = [1, 2, 3, 4, 6, 12].map((f, i) => {
          const y = 34 + i * 27;
          return `<text x="${x0 - 10}" y="${y + 15}" class="b e">${f}</text>${Array.from({ length: 12 / f }, (_, j) => `<rect x="${(x0 + j * f * k).toFixed(1)}" y="${y}" width="${(f * k).toFixed(1)}" height="20" fill="#2f6cae" stroke="#fff" stroke-width="1.4"/>`).join('')}<text x="${x0 + 12 * k + 14}" y="${y + 15}">${L(f === 12 ? '1 part of 12' : `${12 / f} parts of ${f}`, f === 12 ? '1 bagian berisi 12' : `${12 / f} bagian berisi ${f}`)}</text>`;
        }).join('');
        const more = [1, 2, 3].map((m, i) => {
          const y = 242 + i * 27;
          return `<text x="${x0 - 10}" y="${y + 15}" class="b e">${m * 12}</text>${Array.from({ length: m }, (_, j) => `<rect x="${(x0 + j * 12 * k).toFixed(1)}" y="${y}" width="${(12 * k).toFixed(1)}" height="20" fill="#c05a1c" stroke="#fff" stroke-width="1.4"/><text x="${(x0 + (j + 0.5) * 12 * k).toFixed(1)}" y="${y + 15}" class="b m" style="fill:#fff">12</text>`).join('')}`;
        }).join('');
        return `
<svg viewBox="0 0 360 346" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Above: a strip of 12 divided into equal parts of 1, 2, 3, 4, 6 and 12. Below: strips made of one, two and three twelves', 'Atas: pita 12 dibagi menjadi bagian yang sama berisi 1, 2, 3, 4, 6, dan 12. Bawah: pita yang terdiri atas satu, dua, dan tiga kali 12')}">
  <style>text{font:15px system-ui,sans-serif;fill:currentColor}.b{font-weight:700}.e{text-anchor:end}.m{text-anchor:middle}</style>
  <text x="8" y="20" class="b">${L('Factors of 12: they fit into 12', 'Faktor dari 12: pas masuk ke dalam 12')}</text>
  ${parts}
  <path d="M8 208H352" stroke="currentColor" stroke-opacity=".3"/>
  <text x="8" y="230" class="b">${L('Multiples of 12: made of twelves', 'Kelipatan 12: tersusun dari 12')}</text>
  ${more}
  <text x="${x0 - 10}" y="338" class="b e">…</text><text x="${x0}" y="338">${L('and so on, without end', 'dan seterusnya, tanpa akhir')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Factors are the sides of the full rectangles that a number of tiles can make.',
        'A prime number has exactly two factors, so it makes only one rectangle.',
        '1 is not a prime number, because it has only one factor.',
        'Factors are never larger than the number. Multiples of a number never end.',
        'The GCF is the largest factor that two numbers have in common.',
        'The LCM is the smallest number that is a multiple of both. It is often smaller than the product.',
      ],
      id: [
        'Faktor adalah panjang sisi persegi panjang penuh yang bisa dibentuk dari sejumlah ubin.',
        'Bilangan prima mempunyai tepat dua faktor, jadi hanya membentuk satu persegi panjang.',
        '1 bukan bilangan prima karena hanya mempunyai satu faktor.',
        'Faktor tidak pernah lebih besar daripada bilangannya. Kelipatan sebuah bilangan tidak ada habisnya.',
        'FPB adalah faktor terbesar yang sama-sama dimiliki dua bilangan.',
        'KPK adalah bilangan terkecil yang merupakan kelipatan keduanya. KPK sering lebih kecil daripada hasil kalinya.',
      ],
    },
    vocabulary: {
      en: [
        ['Factor', 'A number that divides another number and leaves nothing over. 5 is a factor of 10.'],
        ['Multiple', 'What you get when you count in steps of a number. 30 is a multiple of 10.'],
        ['Prime number', 'A number with exactly two factors: 1 and itself.'],
        ['Common', 'Belonging to both numbers.'],
        ['GCF', 'Greatest common factor: the largest number that is a factor of both numbers.'],
        ['LCM', 'Least common multiple: the smallest number that is a multiple of both numbers.'],
      ],
      id: [
        ['Faktor', 'Bilangan yang membagi bilangan lain tanpa sisa. 5 adalah faktor dari 10.'],
        ['Kelipatan', 'Hasil yang kamu dapat jika membilang loncat dengan sebuah bilangan. 30 adalah kelipatan 10.'],
        ['Bilangan prima', 'Bilangan yang mempunyai tepat dua faktor: 1 dan bilangan itu sendiri.'],
        ['Persekutuan', 'Dimiliki oleh kedua bilangan.'],
        ['FPB', 'Faktor persekutuan terbesar: bilangan terbesar yang merupakan faktor dari kedua bilangan.'],
        ['KPK', 'Kelipatan persekutuan terkecil: bilangan terkecil yang merupakan kelipatan dari kedua bilangan.'],
      ],
    },
    misconceptions: {
      en: [
        ['Factors and multiples are the same.', 'The factors of 10 fit into 10: 1, 2, 5, 10. The multiples of 10 are made of tens: 10, 20, 30 and so on.'],
        ['1 is a prime number.', 'A prime number has exactly two factors. 1 has only one, itself. The smallest prime number is 2.'],
        ['You always find the LCM by multiplying the two numbers.', 'That gives a common multiple, but often not the smallest. 8 × 12 = 96, but the strips of 8 and 12 already meet at 24.'],
        ['The “greatest” one, the GCF, must be a large number.', 'It is the greatest of the factors, and factors are never larger than the smaller number. The LCM is never smaller than the larger number.'],
      ],
      id: [
        ['Faktor dan kelipatan itu sama.', 'Faktor dari 10 pas masuk ke dalam 10: 1, 2, 5, 10. Kelipatan 10 tersusun dari sepuluhan: 10, 20, 30, dan seterusnya.'],
        ['1 adalah bilangan prima.', 'Bilangan prima mempunyai tepat dua faktor. 1 hanya mempunyai satu faktor, yaitu dirinya sendiri. Bilangan prima terkecil adalah 2.'],
        ['KPK selalu didapat dengan mengalikan kedua bilangan.', 'Hasilnya memang kelipatan persekutuan, tetapi sering bukan yang terkecil. 8 × 12 = 96, padahal potongan 8 dan 12 sudah bertemu di 24.'],
        ['Karena “terbesar”, FPB pasti bilangan yang besar.', 'FPB adalah yang terbesar di antara faktor, dan faktor tidak pernah lebih besar daripada bilangan yang lebih kecil. KPK tidak pernah lebih kecil daripada bilangan yang lebih besar.'],
      ],
    },
    realWorld: {
      en: [
        'You have 24 oranges and 36 mangoes and want to fill gift bags that are all the same, with nothing left over. The GCF tells you the largest number of bags: 12, each with 2 oranges and 3 mangoes.',
        'One bus leaves every 8 minutes, another every 12 minutes. If they leave together now, they leave together again after 24 minutes, the LCM.',
        'In Java a market week has 5 days: Legi, Pahing, Pon, Wage and Kliwon. The usual week has 7. The same pair of days, such as Friday Kliwon, comes back after 35 days, the LCM of 5 and 7.',
        'Pencils often come in boxes of 12 and bottles of water in boxes of 24. These numbers have many factors, so there are many ways to lay the things in rows.',
      ],
      id: [
        'Kamu punya 24 jeruk dan 36 mangga dan ingin mengisi kantong hadiah yang semuanya sama, tanpa sisa. FPB menunjukkan jumlah kantong terbanyak: 12, masing-masing berisi 2 jeruk dan 3 mangga.',
        'Satu bus berangkat setiap 8 menit, bus lain setiap 12 menit. Jika sekarang keduanya berangkat bersama, keduanya akan berangkat bersama lagi setelah 24 menit, yaitu KPK-nya.',
        'Di Jawa ada pekan pasaran yang terdiri atas 5 hari: Legi, Pahing, Pon, Wage, dan Kliwon. Minggu biasa terdiri atas 7 hari. Pasangan hari yang sama, misalnya Jumat Kliwon, berulang setiap 35 hari, yaitu KPK dari 5 dan 7.',
        'Pensil sering dijual dalam kotak berisi 12, dan air minum botol dalam dus berisi 24. Bilangan ini mempunyai banyak faktor, jadi ada banyak cara untuk menyusun isinya dalam baris.',
      ],
    },
    questions: {
      en: [
        { q: 'Why do square numbers such as 9 and 16 have an odd number of factors?', a: 'Every rectangle gives two factors, its two sides. In a square both sides are the same, so this rectangle gives only one. 9 has the factors 1, 3 and 9.' },
        { q: 'You know that 6 is a factor of a number. Which other factors must it have?', a: '1, 2 and 3 as well, because they are factors of 6. If 6 fits in exactly, so do they.' },
        { q: 'One number is a multiple of the other, such as 7 and 21. What are the GCF and the LCM?', a: 'The GCF is the smaller number, 7. The LCM is the larger number, 21.' },
      ],
      id: [
        { q: 'Mengapa bilangan kuadrat seperti 9 dan 16 mempunyai jumlah faktor yang ganjil?', a: 'Setiap persegi panjang memberikan dua faktor, yaitu kedua sisinya. Pada persegi, kedua sisinya sama, jadi hanya memberikan satu faktor. Faktor dari 9 adalah 1, 3, dan 9.' },
        { q: 'Kamu tahu bahwa 6 adalah faktor sebuah bilangan. Faktor lain apa yang pasti dimiliki bilangan itu?', a: 'Juga 1, 2, dan 3, karena ketiganya faktor dari 6. Jika 6 pas masuk, ketiganya juga pas.' },
        { q: 'Satu bilangan adalah kelipatan bilangan yang lain, misalnya 7 dan 21. Berapa FPB dan KPK-nya?', a: 'FPB-nya bilangan yang lebih kecil, yaitu 7. KPK-nya bilangan yang lebih besar, yaitu 21.' },
      ],
    },
    quiz: {
      en: [
        { q: 'In the sim, take the numbers 16 and 24 and look for the same rows. What is the largest number of rows that fits both?', options: [
          { text: '4', why: '4 fits both, but there is a larger one. Try more rows.' },
          { text: '8', why: '8 rows of 2 and 8 rows of 3 are both full. No larger number fits both.', right: true },
          { text: '16', why: 'The 16 blue tiles fit, but with 16 rows 8 orange tiles are left over.' },
          { text: '48', why: 'At 48 the two trains meet. That is the LCM, not the GCF.' },
        ] },
        { q: 'Which sentence is right?', options: [
          { text: '5 is a factor of 15, and 45 is a multiple of 15.', why: '5 fits into 15 three times, and 45 is made of three fifteens.', right: true },
          { text: '5 is a multiple of 15, and 45 is a factor of 15.', why: 'It is the other way round. 5 fits into 15, and 45 is larger than 15.' },
          { text: '5 and 45 are both factors of 15.', why: 'A factor is never larger than the number itself.' },
          { text: '5 and 45 are both multiples of 15.', why: 'Apart from 0, a multiple is never smaller than the number itself.' },
        ] },
        { q: 'A red lamp blinks every 6 seconds, a green lamp every 10 seconds. Now they blink together. When do they next blink together?', options: [
          { text: 'After 2 seconds', why: '2 is the GCF. After 2 seconds neither lamp blinks.' },
          { text: 'After 16 seconds', why: '16 is neither a multiple of 6 nor of 10.' },
          { text: 'After 60 seconds', why: 'They do blink together then, but not for the first time.' },
          { text: 'After 30 seconds', why: '30 is the first number that is a multiple of 6 and of 10.', right: true },
        ] },
        { q: 'Why is 1 not a prime number?', options: [
          { text: 'Because it is an odd number.', why: 'Many prime numbers are odd, for example 3, 5 and 7.' },
          { text: 'Because one tile cannot make a rectangle.', why: 'It can: 1 × 1. A square is a rectangle too.' },
          { text: 'Because it has only one factor.', why: 'A prime number has exactly two factors.', right: true },
        ] },
      ],
      id: [
        { q: 'Di simulasi, ambil bilangan 16 dan 24 lalu cari baris yang sama. Berapa jumlah baris terbanyak yang cocok untuk keduanya?', options: [
          { text: '4', why: '4 cocok untuk keduanya, tetapi ada yang lebih besar. Coba lebih banyak baris.' },
          { text: '8', why: '8 baris berisi 2 dan 8 baris berisi 3 sama-sama penuh. Tidak ada bilangan lebih besar yang cocok untuk keduanya.', right: true },
          { text: '16', why: 'Untuk 16 ubin biru cocok, tetapi dengan 16 baris tersisa 8 ubin jingga.' },
          { text: '48', why: 'Di 48 kedua kereta bertemu. Itu KPK, bukan FPB.' },
        ] },
        { q: 'Kalimat mana yang benar?', options: [
          { text: '5 adalah faktor dari 15, dan 45 adalah kelipatan 15.', why: '5 masuk ke dalam 15 tepat tiga kali, dan 45 tersusun dari tiga kali 15.', right: true },
          { text: '5 adalah kelipatan 15, dan 45 adalah faktor dari 15.', why: 'Terbalik. 5 pas masuk ke dalam 15, dan 45 lebih besar daripada 15.' },
          { text: '5 dan 45 adalah faktor dari 15.', why: 'Faktor tidak pernah lebih besar daripada bilangannya sendiri.' },
          { text: '5 dan 45 adalah kelipatan 15.', why: 'Selain 0, kelipatan tidak pernah lebih kecil daripada bilangannya sendiri.' },
        ] },
        { q: 'Lampu merah berkedip setiap 6 detik, lampu hijau setiap 10 detik. Sekarang keduanya berkedip bersama. Kapan keduanya berkedip bersama lagi?', options: [
          { text: 'Setelah 2 detik', why: '2 adalah FPB. Setelah 2 detik tidak ada lampu yang berkedip.' },
          { text: 'Setelah 16 detik', why: '16 bukan kelipatan 6 dan juga bukan kelipatan 10.' },
          { text: 'Setelah 60 detik', why: 'Saat itu keduanya memang berkedip bersama, tetapi bukan untuk pertama kalinya.' },
          { text: 'Setelah 30 detik', why: '30 adalah bilangan pertama yang merupakan kelipatan 6 dan juga kelipatan 10.', right: true },
        ] },
        { q: 'Mengapa 1 bukan bilangan prima?', options: [
          { text: 'Karena 1 bilangan ganjil.', why: 'Banyak bilangan prima yang ganjil, misalnya 3, 5, dan 7.' },
          { text: 'Karena satu ubin tidak bisa membentuk persegi panjang.', why: 'Bisa: 1 × 1. Persegi juga termasuk persegi panjang.' },
          { text: 'Karena 1 hanya mempunyai satu faktor.', why: 'Bilangan prima mempunyai tepat dua faktor.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students can explain factors with rectangles and multiples with strips, and find the GCF and the LCM of two numbers without mixing them up.',
        time: '35 minutes: 5 to predict, 8 for the rectangles, 15 for the lab, 7 to talk. The tasks can be homework.',
        before: [
          'Give each group 12 bottle caps or paper squares. Let them lay all full rectangles on the desk.',
          'Agree that a rectangle that is turned round counts as the same one, and that a square is a rectangle too.',
          'Collect the predictions about the strips of 4 and 6. Many will say 24.',
        ],
        during: [
          'When a student says “I have them all”, ask: “How do you know?” Trying the numbers of rows in order is a good answer.',
          'Use the words again and again: rows that fit are factors, lengths of a train are multiples.',
          'In the trains, ask which train needs the next strip before it is added.',
          '“Go on until they meet” works only after three strips have been added by hand. Pressed again, it goes on to the next common multiple.',
        ],
        after: [
          'Make a table on the board: factors on the left, multiples on the right. Students call out a number for 10 and say on which side it belongs.',
          'Ask why the GCF can never be larger than the smaller number and the LCM never smaller than the larger one.',
        ],
        answers: [
          'Prediction: the strips of 4 and 6 meet at 12, not at 24.',
          'Lab (A, B, GCF, LCM, A × B): 4, 6, 2, 12, 24. 12, 18, 6, 36, 216. 5, 7, 1, 35, 35. 6, 12, 6, 12, 72.',
          'Conclusion: GCF × LCM = A × B in every row. The trains meet for the first time at A × B only when the GCF is 1, as with 5 and 7.',
          'Task 1: 1, 2, 3, 5 and 7 make only one rectangle. 2, 3, 5 and 7 are prime numbers, 1 is not. The numbers 4, 6, 8, 9 and 10 make two each.',
          'Task 2: 24 (1 × 24, 2 × 12, 3 × 8, 4 × 6) or 30 (1 × 30, 2 × 15, 3 × 10, 5 × 6). Five rectangles: 36 (1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6).',
          'Task 3: 12 and 18, or 6 and 36.',
        ],
        listen: '“The LCM of 8 and 12 is 4.” The student has mixed up the two. Ask for a multiple of 8 and let the student build it as a train.',
        oneDevice: 'Show the tiles on the projector. The class calls out a number of rows and says before the tiles move whether anything will be left over. For the trains, one half of the class is blue, the other half orange. The half whose train is shorter calls “add”.',
      },
      id: {
        goal: 'Siswa dapat menjelaskan faktor dengan persegi panjang dan kelipatan dengan potongan yang disambung, serta menentukan FPB dan KPK dua bilangan tanpa tertukar.',
        time: '35 menit: 5 untuk prediksi, 8 untuk persegi panjang, 15 untuk lab, 7 untuk diskusi. Tugas-tugasnya bisa menjadi pekerjaan rumah.',
        before: [
          'Beri setiap kelompok 12 tutup botol atau potongan kertas persegi. Minta mereka menyusun semua persegi panjang yang penuh di atas meja.',
          'Sepakati bahwa persegi panjang yang diputar dihitung sebagai yang sama, dan bahwa persegi juga termasuk persegi panjang.',
          'Kumpulkan prediksi tentang potongan 4 dan 6. Banyak yang akan menjawab 24.',
        ],
        during: [
          'Jika siswa berkata “sudah semua”, tanyakan: “Dari mana kamu tahu?” Mencoba jumlah baris secara berurutan adalah jawaban yang baik.',
          'Gunakan istilahnya berulang-ulang: jumlah baris yang cocok adalah faktor, panjang kereta adalah kelipatan.',
          'Pada kereta, tanyakan kereta mana yang perlu disambung sebelum potongannya ditambahkan.',
          'Tombol “Teruskan sampai bertemu” baru bekerja setelah tiga potong ditambahkan sendiri. Jika ditekan lagi, kereta berlanjut sampai kelipatan persekutuan berikutnya.',
        ],
        after: [
          'Buat tabel di papan tulis: faktor di kiri, kelipatan di kanan. Siswa menyebutkan sebuah bilangan untuk 10 dan mengatakan di sisi mana tempatnya.',
          'Tanyakan mengapa FPB tidak mungkin lebih besar daripada bilangan yang lebih kecil dan KPK tidak mungkin lebih kecil daripada bilangan yang lebih besar.',
        ],
        answers: [
          'Prediksi: potongan 4 dan 6 bertemu di 12, bukan di 24.',
          'Lab (A, B, FPB, KPK, A × B): 4, 6, 2, 12, 24. 12, 18, 6, 36, 216. 5, 7, 1, 35, 35. 6, 12, 6, 12, 72.',
          'Kesimpulan: FPB × KPK = A × B di setiap baris. Kedua kereta baru bertemu di A × B hanya jika FPB-nya 1, seperti pada 5 dan 7.',
          'Tugas 1: 1, 2, 3, 5, dan 7 hanya membentuk satu persegi panjang. 2, 3, 5, dan 7 adalah bilangan prima, 1 bukan. Bilangan 4, 6, 8, 9, dan 10 masing-masing membentuk dua.',
          'Tugas 2: 24 (1 × 24, 2 × 12, 3 × 8, 4 × 6) atau 30 (1 × 30, 2 × 15, 3 × 10, 5 × 6). Lima persegi panjang: 36 (1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6).',
          'Tugas 3: 12 dan 18, atau 6 dan 36.',
        ],
        listen: '“KPK dari 8 dan 12 adalah 4.” Siswa menukar keduanya. Minta siswa menyebutkan satu kelipatan 8 dan menyusunnya sebagai kereta.',
        oneDevice: 'Tampilkan ubinnya di proyektor. Kelas menyebutkan jumlah baris dan mengatakan, sebelum ubinnya bergerak, apakah akan ada sisa. Untuk kereta, separuh kelas menjadi biru dan separuh lagi jingga. Kelompok yang keretanya lebih pendek berseru “sambung”.',
      },
    },
  },
};
