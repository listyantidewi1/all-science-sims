// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Add and take away by jumping on a number line.',
      'Say on which number the first jump lands, and count the jumps in the right way.',
      'Use jumps of 10 and jumps of 1 on a line from 0 to 100.',
      'Say how many tens and how many ones a number has.',
    ],
    id: [
      'Menjumlahkan dan mengurangkan dengan melompat di garis bilangan.',
      'Menyebutkan di bilangan mana lompatan pertama mendarat, dan menghitung lompatan dengan benar.',
      'Memakai lompatan 10 dan lompatan 1 di garis dari 0 sampai 100.',
      'Menyebutkan banyaknya puluhan dan satuan pada sebuah bilangan.',
    ],
  },
  tryThis: {
    en: [
      'Choose Jump and the line 0 – 10. Put the frog on 3. Let it jump 4 times to the right. On which number does jump 1 land? And jump 4?',
      'Choose Guess and the line 0 – 20. Do 5 cards. How many times does the frog land at your flag?',
      'Choose To the flag and the line 0 – 100. Put the frog on 38 and the flag on 57. How few jumps do you need?',
    ],
    id: [
      'Pilih Lompat dan garis 0 – 10. Taruh katak di 3. Buat katak melompat 4 kali ke kanan. Di bilangan mana lompatan 1 mendarat? Lalu lompatan 4?',
      'Pilih Tebak dan garis 0 – 20. Kerjakan 5 kartu. Berapa kali katak mendarat di benderamu?',
      'Pilih Ke bendera dan garis 0 – 100. Taruh katak di 38 dan bendera di 57. Paling sedikit berapa lompatan yang kamu perlukan?',
    ],
  },

  learn: {
    background: {
      en: [
        'A number line is a straight line with numbers in order. The gap between two marks next to each other is always the same: one. Numbers get bigger to the right and smaller to the left.',
        'Adding is jumping to the right. For 4 + 3 the frog begins on 4 and makes 3 jumps. The first jump lands on 5, the second on 6 and the third on 7. So 4 + 3 = 7. Taking away is jumping to the left. For 12 − 4 the frog begins on 12 and lands on 8.',
        'Count the jumps, not the numbers. At the start the frog only sits there. It has made 0 jumps, so the start does not count as jump 1.',
        'With bigger numbers, jumps of 10 save time. For 23 + 32 the frog can jump 10, 10, 10, 1 and 1. That is 5 jumps in place of 32. It works because 32 is 3 tens and 2 ones.',
      ],
      id: [
        'Garis bilangan adalah garis lurus dengan bilangan yang berurutan. Jarak antara dua garis yang bersebelahan selalu sama, yaitu satu. Makin ke kanan bilangannya makin besar, makin ke kiri makin kecil.',
        'Menjumlahkan sama dengan melompat ke kanan. Untuk 4 + 3, katak mulai di 4 dan melompat 3 kali. Lompatan pertama mendarat di 5, lompatan kedua di 6, dan lompatan ketiga di 7. Jadi, 4 + 3 = 7. Mengurangkan sama dengan melompat ke kiri. Untuk 12 − 4, katak mulai di 12 dan mendarat di 8.',
        'Hitunglah lompatannya, bukan bilangannya. Di tempat mulai, katak hanya duduk. Katak baru membuat 0 lompatan, jadi tempat mulai tidak dihitung sebagai lompatan 1.',
        'Untuk bilangan yang lebih besar, lompatan 10 menghemat waktu. Untuk 23 + 32, katak dapat melompat 10, 10, 10, 1, dan 1. Itu hanya 5 lompatan, bukan 32. Cara ini benar karena 32 adalah 3 puluhan dan 2 satuan.',
      ],
    },
    figure: {
      caption: {
        en: '4 + 3 on a number line. Above: the jumps are counted, and the frog lands on 7. Below: a common mistake. The start is counted as 1, and the answer is one too small.',
        id: '4 + 3 di garis bilangan. Atas: yang dihitung adalah lompatannya, dan katak mendarat di 7. Bawah: kekeliruan yang sering terjadi. Tempat mulai dihitung sebagai 1, sehingga jawabannya kurang satu.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const x = (n) => 34 + (n - 3) * 66;
        const line = (y, end, color) => [3, 4, 5, 6, 7, 8].map((n) => `<line x1="${x(n)}" y1="${y - 7}" x2="${x(n)}" y2="${y + 7}" class="m"/>${n === end ? `<rect x="${x(n) - 15}" y="${y + 13}" width="30" height="26" rx="6" fill="none" stroke="${color}" stroke-width="2.5"/>` : ''}<text x="${x(n)}" y="${y + 32}" class="n">${n}</text>`).join('') + `<line x1="14" y1="${y}" x2="386" y2="${y}" class="m"/>`;
        const count = (cx, cy, n, color) => `<circle cx="${cx}" cy="${cy}" r="12" fill="${color}"/><text x="${cx}" y="${cy + 5.5}" class="c">${n}</text>`;
        const jump = (n, k) => `<path d="M${x(n)} 100 Q${x(n) + 33} 20 ${x(n + 1) - 2} 97" fill="none" stroke="#2563eb" stroke-width="2.5"/><path d="M${x(n + 1)} 101 l-9 -9 l8 -4 z" fill="#2563eb"/>${count(x(n) + 33, 60, k, '#2563eb')}`;
        return `
<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('4 plus 3 on two number lines: counting the jumps gives 7, counting the start gives the wrong answer 6', '4 tambah 3 di dua garis bilangan: menghitung lompatan menghasilkan 7, ikut menghitung tempat mulai menghasilkan jawaban salah 6')}">
  <style>text{font:14px system-ui,sans-serif;fill:currentColor}.n{font-size:17px;font-weight:700;text-anchor:middle}.c{font-size:16px;font-weight:700;fill:#fff;text-anchor:middle}.m{stroke:currentColor;stroke-width:2}.t{font-size:16px;font-weight:700}</style>
  <text x="14" y="24" class="t">${L('Right: count the jumps', 'Benar: hitung lompatannya')}</text>
  ${line(108, 7, '#16a34a')}
  ${jump(4, 1)}${jump(5, 2)}${jump(6, 3)}
  <text x="386" y="24" text-anchor="end" class="t">4 + 3 = 7 ✓</text>
  <line x1="14" y1="160" x2="386" y2="160" stroke="currentColor" opacity=".25"/>
  <text x="14" y="188" class="t">${L('Wrong: the start is counted', 'Salah: tempat mulai dihitung')}</text>
  <text x="386" y="212" text-anchor="end" class="t">4 + 3 = 6 ✗</text>
  ${line(252, 6, '#dc2626')}
  ${count(x(4), 228, 1, '#dc2626')}${count(x(5), 228, 2, '#dc2626')}${count(x(6), 228, 3, '#dc2626')}
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'All gaps on a number line are the same size.',
        'Adding goes to the right. Taking away goes to the left.',
        'Count the jumps. The start is not a jump.',
        'A jump of 10 is as long as ten jumps of 1.',
        '47 has 4 tens and 7 ones, so 47 = 40 + 7.',
      ],
      id: [
        'Semua jarak di garis bilangan sama besar.',
        'Menjumlahkan bergerak ke kanan. Mengurangkan bergerak ke kiri.',
        'Hitung lompatannya. Tempat mulai bukan lompatan.',
        'Satu lompatan 10 sama panjang dengan sepuluh lompatan 1.',
        '47 terdiri dari 4 puluhan dan 7 satuan, jadi 47 = 40 + 7.',
      ],
    },
    vocabulary: {
      en: [
        ['Number line', 'A straight line with numbers in order and the same gap between them.'],
        ['Jump', 'One move on the number line. In this sim a jump is 1 or 10 marks long.'],
        ['Start', 'The number where the frog sits before it jumps.'],
        ['Tens', 'Groups of ten. 47 has 4 tens.'],
        ['Ones', 'What is left over when the tens are made. 47 has 7 ones.'],
      ],
      id: [
        ['Garis bilangan', 'Garis lurus dengan bilangan yang berurutan dan jarak yang sama besar.'],
        ['Lompatan', 'Satu gerakan di garis bilangan. Di simulasi ini satu lompatan panjangnya 1 atau 10 garis.'],
        ['Mulai', 'Bilangan tempat katak duduk sebelum melompat.'],
        ['Puluhan', 'Kelompok sepuluh. 47 mempunyai 4 puluhan.'],
        ['Satuan', 'Sisa setelah dibuat puluhan. 47 mempunyai 7 satuan.'],
      ],
    },
    misconceptions: {
      en: [
        ['For 4 + 3 I point at 4, 5, 6 and say one, two, three. The answer is 6.', 'You counted the start as a jump. Say “one” when the frog lands on 5. Three jumps end on 7.'],
        ['A jump of 10 always lands on 10, 20, 30 and so on.', 'A jump of 10 begins where the frog sits. From 23 it lands on 33, not on 30.'],
        ['The 4 in 47 means four.', 'It means 4 tens, and that is 40. Turn on “Show tens and ones” and look at the blocks.'],
      ],
      id: [
        ['Untuk 4 + 3, aku menunjuk 4, 5, 6 sambil berkata satu, dua, tiga. Jawabannya 6.', 'Kamu ikut menghitung tempat mulai. Ucapkan “satu” ketika katak mendarat di 5. Tiga lompatan berakhir di 7.'],
        ['Lompatan 10 selalu mendarat di 10, 20, 30, dan seterusnya.', 'Lompatan 10 dimulai dari tempat katak duduk. Dari 23 katak mendarat di 33, bukan di 30.'],
        ['Angka 4 pada 47 berarti empat.', 'Artinya 4 puluhan, yaitu 40. Nyalakan “Tampilkan puluhan dan satuan” dan lihat baloknya.'],
      ],
    },
    realWorld: {
      en: [
        'In a board game such as snakes and ladders you count the moves. The square where your piece stands does not count.',
        'Today is the 5th. The school trip is in 3 days: the 6th, the 7th, the 8th.',
        'A tape measure is a number line. The numbers are 1 centimetre apart, and every 10 centimetres has a bigger number or another colour.',
        'Money jumps too: 23 thousand rupiah and three notes of 10 thousand make 53 thousand rupiah.',
      ],
      id: [
        'Dalam permainan ular tangga kamu menghitung langkahnya. Kotak tempat pionmu berdiri tidak dihitung.',
        'Hari ini tanggal 5. Karyawisata 3 hari lagi: tanggal 6, 7, 8.',
        'Meteran adalah garis bilangan. Jarak antarangkanya 1 sentimeter, dan setiap 10 sentimeter ada angka yang lebih besar atau berwarna lain.',
        'Uang juga melompat: 23 ribu rupiah ditambah tiga lembar 10 ribuan menjadi 53 ribu rupiah.',
      ],
    },
    questions: {
      en: [
        { q: 'The frog jumps from 8 to 12 and then back to 8. Write both jumps as number sentences. What do you notice?', a: '8 + 4 = 12 and 12 − 4 = 8. Taking away 4 undoes adding 4.' },
        { q: 'Sari has to work out 38 + 19. She jumps 10 and 10 to the right and then 1 to the left. Is that right?', a: 'Yes. Two jumps of 10 are one more than 19, so she takes 1 away again: 38 + 20 − 1 = 57.' },
        { q: 'You stand on the third step of the stairs and go up two steps. On which step are you now? How did you count?', a: 'On the fifth step. The step you stand on does not count. You say “one” when your foot is on the fourth step.' },
      ],
      id: [
        { q: 'Katak melompat dari 8 ke 12, lalu kembali ke 8. Tulis keduanya sebagai kalimat matematika. Apa yang kamu lihat?', a: '8 + 4 = 12 dan 12 − 4 = 8. Mengurangi 4 membatalkan menambah 4.' },
        { q: 'Sari harus menghitung 38 + 19. Ia melompat 10 dan 10 ke kanan, lalu 1 ke kiri. Apakah itu benar?', a: 'Benar. Dua lompatan 10 lebih satu daripada 19, jadi Sari mengurangi 1 lagi: 38 + 20 − 1 = 57.' },
        { q: 'Kamu berdiri di anak tangga ketiga, lalu naik dua anak tangga. Sekarang kamu di anak tangga ke berapa? Bagaimana kamu menghitungnya?', a: 'Di anak tangga kelima. Anak tangga tempatmu berdiri tidak dihitung. Kamu berkata “satu” ketika kakimu sampai di anak tangga keempat.' },
      ],
    },
    quiz: {
      en: [
        { q: 'The frog sits on 6. It jumps 3 times to the right, 1 mark each time. Where does it land?', options: [
          { text: 'On 8', why: 'Then 6 was counted as jump 1. Jump 1 lands on 7.' },
          { text: 'On 9', why: 'Yes. The jumps land on 7, 8 and 9.', right: true },
          { text: 'On 3', why: 'That is 3 jumps to the left.' },
        ] },
        { q: 'Test it in the sim: line 0 – 20, frog on 14, press −1 six times. What stands under the picture?', options: [
          { text: '14 − 6 = 8', why: 'Yes. Six jumps to the left from 14 end on 8.', right: true },
          { text: '14 − 6 = 9', why: 'Then 14 was counted as jump 1. The first jump lands on 13.' },
          { text: '14 + 6 = 20', why: 'That is six jumps to the right. −1 jumps to the left.' },
        ] },
        { q: 'You play snakes and ladders. Your piece stands on 17 and you throw a 4. There is no snake or ladder. To which square do you go?', options: [
          { text: 'To 20', why: 'Then you counted square 17 too. The first move goes to 18.' },
          { text: 'To 4', why: 'You do not begin again at 0. You go on from 17.' },
          { text: 'To 21', why: 'Yes. 18, 19, 20, 21: that is four moves.', right: true },
        ] },
        { q: 'The frog sits on 35. It jumps two times to the right, 10 marks each time. Where does it land?', options: [
          { text: 'On 37', why: 'That is two jumps of 1 mark. One jump of 10 passes ten marks.' },
          { text: 'On 55', why: 'Yes. First to 45 and then to 55. The 5 ones stay the same.', right: true },
          { text: 'On 50', why: 'The jump begins at 35, so jump 1 lands on 45 and not on 40.' },
        ] },
      ],
      id: [
        { q: 'Katak duduk di 6. Katak melompat 3 kali ke kanan, setiap kali 1 garis. Di mana katak mendarat?', options: [
          { text: 'Di 8', why: 'Berarti 6 dihitung sebagai lompatan 1. Lompatan 1 mendarat di 7.' },
          { text: 'Di 9', why: 'Ya. Lompatannya mendarat di 7, 8, dan 9.', right: true },
          { text: 'Di 3', why: 'Itu 3 lompatan ke kiri.' },
        ] },
        { q: 'Coba di simulasi: garis 0 – 20, katak di 14, tekan −1 enam kali. Apa yang tertulis di bawah gambar?', options: [
          { text: '14 − 6 = 8', why: 'Ya. Enam lompatan ke kiri dari 14 berakhir di 8.', right: true },
          { text: '14 − 6 = 9', why: 'Berarti 14 dihitung sebagai lompatan 1. Lompatan pertama mendarat di 13.' },
          { text: '14 + 6 = 20', why: 'Itu enam lompatan ke kanan. −1 melompat ke kiri.' },
        ] },
        { q: 'Kamu bermain ular tangga. Pionmu berdiri di 17 dan dadumu menunjukkan 4. Tidak ada ular atau tangga. Ke kotak mana pionmu pergi?', options: [
          { text: 'Ke 20', why: 'Berarti kotak 17 ikut dihitung. Langkah pertama menuju 18.' },
          { text: 'Ke 4', why: 'Kamu tidak mulai lagi dari 0. Kamu melanjutkan dari 17.' },
          { text: 'Ke 21', why: 'Ya. 18, 19, 20, 21: itu empat langkah.', right: true },
        ] },
        { q: 'Katak duduk di 35. Katak melompat dua kali ke kanan, setiap kali 10 garis. Di mana katak mendarat?', options: [
          { text: 'Di 37', why: 'Itu dua kali melompat 1 garis. Satu lompatan 10 melewati sepuluh garis.' },
          { text: 'Di 55', why: 'Ya. Pertama ke 45, lalu ke 55. Satuannya tetap 5.', right: true },
          { text: 'Di 50', why: 'Lompatannya mulai di 35, jadi lompatan 1 mendarat di 45, bukan di 40.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students add and take away on a number line, count the jumps and not the start, and explain what jumps to the right and to the left mean.',
        time: 'One lesson of 35 minutes for grade 1 with the lines 0 – 10 and 0 – 20. The line 0 – 100 is for grades 2 and 3.',
        before: ['Put a line of numbered papers on the floor. One child stands on 4 and makes 3 jumps. The class says “one” only when the feet land.', 'Read the prediction aloud. Everyone shows the guess with fingers or on a slate.'],
        during: ['Lab: 6 rows. Children who cannot write much yet say the sentence, and you or a partner types it.', 'Let one child press the button and another count aloud. Then they change places.', 'In “Guess” the flag must stand before the frog jumps. The sentence that follows names the mistake.'],
        after: ['Ask: why does nobody say “one” on the start?', 'Make both number sentences for one arc: 8 + 4 = 12 and 12 − 4 = 8.', 'Use the four quiz questions as an oral check.'],
        answers: ['Prediction: 8.', 'Lab, from 5: 3 jumps → 8, 6 jumps → 11, 9 jumps → 14. From 12 to the left: 3 jumps → 9, 6 jumps → 6, 9 jumps → 3.', 'Conclusion: to the right, add the number of jumps to the start (5 + 6 = 11). To the left, take it away (12 − 6 = 6).', 'Try this 1: jump 1 lands on 4 and jump 4 on 7.', 'Try this 2: the cards are different each time. The sim keeps the score.', 'Try this 3: 3 jumps, 10 and 10 to the right and 1 to the left (38 + 20 − 1 = 57). With 1 jump of 10 and 9 of 1 it takes 10.'],
        listen: ['“Five, six, seven: it is seven.” The child counts the start. Let the child put a finger on the start and say “zero”, then jump.', '“From 23 a jump of 10 goes to 30.” The child looks for the next long mark. Count ten small marks together.', 'The sim shows 0 as the end of the wood. Numbers go on to the left of 0 too. That belongs to a later grade.'],
        oneDevice: 'Show the line 0 – 20 on the big screen. Choose “Guess”. The class works out the card, every child shows a number, and one child places the flag. Then the class counts aloud with the frog.',
      },
      id: {
        goal: 'Siswa menjumlahkan dan mengurangkan di garis bilangan, menghitung lompatannya dan bukan tempat mulainya, serta menjelaskan arti lompatan ke kanan dan ke kiri.',
        time: 'Satu jam pelajaran (35 menit) untuk kelas 1 dengan garis 0 – 10 dan 0 – 20. Garis 0 – 100 untuk kelas 2 dan 3.',
        before: ['Susun kertas bernomor di lantai. Seorang anak berdiri di 4 dan melompat 3 kali. Anak-anak lain berkata “satu” hanya ketika kakinya mendarat.', 'Bacakan pertanyaan prediksi. Semua menunjukkan tebakannya dengan jari atau di papan tulis kecil.'],
        during: ['Lab: 6 baris. Anak yang belum lancar menulis mengucapkan kalimatnya, lalu guru atau temannya mengetik.', 'Satu anak menekan tombol dan satu anak menghitung dengan suara keras. Lalu mereka bertukar.', 'Pada “Tebak”, bendera harus berdiri sebelum katak melompat. Kalimat yang muncul sesudahnya menyebutkan kekeliruannya.'],
        after: ['Tanyakan: mengapa tidak ada yang berkata “satu” di tempat mulai?', 'Buat dua kalimat matematika untuk satu lintasan: 8 + 4 = 12 dan 12 − 4 = 8.', 'Pakai empat soal kuis untuk tanya jawab lisan.'],
        answers: ['Prediksi: 8.', 'Lab, dari 5: 3 lompatan → 8, 6 lompatan → 11, 9 lompatan → 14. Dari 12 ke kiri: 3 lompatan → 9, 6 lompatan → 6, 9 lompatan → 3.', 'Kesimpulan: ke kanan, bilangan mulai ditambah banyaknya lompatan (5 + 6 = 11). Ke kiri, bilangan mulai dikurangi banyaknya lompatan (12 − 6 = 6).', 'Coba ini 1: lompatan 1 mendarat di 4 dan lompatan 4 di 7.', 'Coba ini 2: kartunya selalu berbeda. Simulasi mencatat jawaban yang benar.', 'Coba ini 3: 3 lompatan, yaitu 10 dan 10 ke kanan, lalu 1 ke kiri (38 + 20 − 1 = 57). Dengan 1 lompatan 10 dan 9 lompatan 1 perlu 10 lompatan.'],
        listen: ['“Lima, enam, tujuh: jawabannya tujuh.” Anak ikut menghitung tempat mulai. Minta anak menunjuk tempat mulai sambil berkata “nol”, baru melompat.', '“Dari 23, lompatan 10 sampai di 30.” Anak mencari garis panjang berikutnya. Hitung bersama sepuluh garis kecil.', 'Di simulasi, kayunya berakhir di 0. Sebenarnya bilangan masih berlanjut di sebelah kiri 0. Itu pelajaran di kelas yang lebih tinggi.'],
        oneDevice: 'Tampilkan garis 0 – 20 di layar kelas. Pilih “Tebak”. Seluruh kelas menghitung kartunya, setiap anak menunjukkan sebuah bilangan, dan satu anak menaruh bendera. Lalu seluruh kelas menghitung dengan suara keras bersama katak.',
      },
    },
  },
};
