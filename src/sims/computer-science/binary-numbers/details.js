// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Read a number from lamps that are on or off by adding what the lamps are worth.',
      'Show a given number with the switches.',
      'Explain what happens to the lamps when you add 1.',
      'Find out how many numbers a few lamps can show, and look for a rule.',
    ],
    id: [
      'Membaca bilangan dari lampu yang menyala atau mati dengan menjumlahkan nilai lampu.',
      'Menunjukkan sebuah bilangan dengan sakelar.',
      'Menjelaskan apa yang terjadi pada lampu saat ditambah 1.',
      'Mencari tahu berapa banyak bilangan yang dapat ditunjukkan beberapa lampu, lalu mencari polanya.',
    ],
  },
  tryThis: {
    en: [
      'Press All off. Now show the number 13 with the switches only. Which lamps are on? Can you find a second way to make 13?',
      'Press All off, then press + 1 again and again and watch the right-hand lamps. When does only one lamp change? When do several change?',
      'Choose 4 lamps and press All on. What happens at + 1? Then choose 8 lamps, make the same number again and press + 1. What is different now?',
      'Choose “Puzzle: read the lamps” and solve three puzzles. How do you find the answer fastest?',
    ],
    id: [
      'Tekan Matikan semua. Sekarang tunjukkan bilangan 13 hanya dengan sakelar. Lampu mana yang menyala? Adakah cara kedua untuk membuat 13?',
      'Tekan Matikan semua, lalu tekan + 1 berulang kali dan amati lampu di sebelah kanan. Kapan hanya satu lampu yang berubah? Kapan beberapa lampu berubah?',
      'Pilih 4 lampu dan tekan Nyalakan semua. Apa yang terjadi saat + 1 ditekan? Lalu pilih 8 lampu, buat lagi bilangan yang sama, dan tekan + 1. Apa bedanya sekarang?',
      'Pilih “Teka-teki: baca lampu” dan selesaikan tiga teka-teki. Bagaimana cara tercepat menemukan jawabannya?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'We write numbers with ten digits, 0 to 9. The place of a digit tells what it is worth. In 347 the 3 stands for 3 hundreds, the 4 for 4 tens and the 7 for 7 ones. Each place is worth ten times as much as the place on its right.',
        'A lamp has no ten digits. It is on or it is off. We write 1 for on and 0 for off. So that a row of lamps can still show large numbers, each place is worth two times as much as the place on its right: 1, 2, 4, 8, 16, 32, 64, 128. To read the number, add what the lamps that are on are worth. If the lamps 64, 8, 4 and 1 are on, the number is 64 + 8 + 4 + 1 = 77. We write it as 0100 1101. A number written like this is called a binary number. “Bi” means two. To show a number yourself, begin on the left with the largest lamp that fits, and go on with what is left over.',
        'Adding 1 works as on paper. In 999 + 1 every 9 becomes 0, and a 1 is carried to the next place: 1000. With lamps the place is already full at 1. In 0111 + 1 every 1 becomes 0, and the 1 is carried to the next lamp: 1000. If all lamps are on, there is no lamp left for the carried 1. The board then starts again at 0.',
        'Why do computers use only 0 and 1? A tiny electric switch that is on or off is easy to build and hard to misread. Eight places together are called a byte. Computers keep letters, colours and sounds as such numbers. This board shows only whole numbers from 0 up. Computers have further rules for numbers below zero and for numbers with a decimal point.',
        'For grade 7 and up: long rows of 0 and 1 are hard to read. People who write programs often put four places together into one sign. This is hexadecimal, with sixteen signs: 0 to 9, then A for 10 up to F for 15. 0100 is 4 and 1101 is 13, which is D. So 0100 1101 is written 4D. It is the same number, only written in a shorter way.',
      ],
      id: [
        'Kita menulis bilangan dengan sepuluh angka, yaitu 0 sampai 9. Tempat sebuah angka menentukan nilainya. Pada 347, angka 3 berarti 3 ratusan, angka 4 berarti 4 puluhan, dan angka 7 berarti 7 satuan. Setiap tempat bernilai sepuluh kali tempat di kanannya.',
        'Lampu tidak punya sepuluh angka. Lampu hanya menyala atau mati. Kita menulis 1 untuk menyala dan 0 untuk mati. Supaya sebaris lampu tetap dapat menunjukkan bilangan besar, setiap tempat bernilai dua kali tempat di kanannya: 1, 2, 4, 8, 16, 32, 64, 128. Untuk membaca bilangannya, jumlahkan nilai lampu yang menyala. Jika lampu 64, 8, 4, dan 1 menyala, bilangannya 64 + 8 + 4 + 1 = 77. Kita menulisnya 0100 1101. Bilangan yang ditulis seperti ini disebut bilangan biner. “Bi” berarti dua. Untuk menunjukkan sebuah bilangan, mulailah dari kiri dengan lampu terbesar yang masih muat, lalu lanjutkan dengan sisanya.',
        'Menambah 1 sama seperti penjumlahan bersusun. Pada 999 + 1, setiap angka 9 menjadi 0, lalu 1 disimpan ke tempat berikutnya: 1000. Pada lampu, satu tempat sudah penuh saat berisi 1. Pada 0111 + 1, setiap angka 1 menjadi 0, lalu 1 disimpan ke lampu berikutnya: 1000. Jika semua lampu menyala, tidak ada lampu lagi untuk simpanan itu. Papan lalu mulai lagi dari 0.',
        'Mengapa komputer hanya memakai 0 dan 1? Sakelar listrik yang sangat kecil, yang hanya hidup atau mati, mudah dibuat dan jarang salah dibaca. Delapan tempat bersama-sama disebut satu byte. Komputer menyimpan huruf, warna, dan suara sebagai bilangan seperti itu. Papan ini hanya menunjukkan bilangan bulat mulai dari 0. Untuk bilangan di bawah nol dan bilangan dengan koma, komputer punya aturan lain.',
        'Untuk kelas 7 ke atas: deretan panjang 0 dan 1 sulit dibaca. Orang yang menulis program sering menggabungkan empat tempat menjadi satu tanda. Cara ini disebut heksadesimal, dengan enam belas tanda: 0 sampai 9, lalu A untuk 10 sampai F untuk 15. 0100 adalah 4 dan 1101 adalah 13, yaitu D. Jadi, 0100 1101 ditulis 4D. Bilangannya sama, hanya ditulis lebih pendek.',
      ],
    },
    figure: {
      caption: {
        en: 'Above: four lamps with what they are worth. The lamps that are on are added. Below: adding 1 to 7. Three lamps go off, and the 1 is carried to lamp 8.',
        id: 'Atas: empat lampu dengan nilainya. Nilai lampu yang menyala dijumlahkan. Bawah: 7 ditambah 1. Tiga lampu mati, lalu 1 disimpan ke lampu 8.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const xs = [271, 204, 137, 70]; // lamp 1 on the right
        const on = (v, i) => (v >> i) & 1;
        const dots = (i) => {
          const cols = 2 ** Math.floor(i / 2), rows = 2 ** Math.ceil(i / 2);
          return Array.from({ length: cols * rows }, (_, k) => `<circle cx="${xs[i] + ((k % cols) - (cols - 1) / 2) * 12}" cy="${56 - Math.floor(k / cols) * 12}" r="4.6" fill="${on(11, i) ? '#f59e0b' : 'none'}" stroke="${on(11, i) ? '#b45309' : 'currentColor'}"/>`).join('');
        };
        const lamp = (x, y, r, lit) => `<rect x="${x - r * 0.55}" y="${y + r * 0.7}" width="${r * 1.1}" height="${r * 0.75}" rx="1.5" fill="#a16207"/><circle cx="${x}" cy="${y}" r="${r}" fill="${lit ? '#fcd34d' : '#64748b'}" fill-opacity="${lit ? 1 : 0.25}" stroke="${lit ? '#b45309' : 'currentColor'}" stroke-width="1.4"/>`;
        const top = xs.map((x, i) => `${dots(i)}<text x="${x}" y="82" class="b">${2 ** i}</text>${lamp(x, 107, 15, on(11, i))}<text x="${x}" y="148" class="b">${on(11, i)}</text>`).join('');
        const line = (v, y) => `<text x="22" y="${y + 6}" class="b">${v}</text>${xs.map((x, i) => `${lamp(x, y, 10, on(v, i))}<text x="${x + 21}" y="${y + 6}">${on(v, i)}</text>`).join('')}`;
        const hops = [0, 1, 2].map((i) => `<path d="M${xs[i] - 2} 244 Q${(xs[i] + xs[i + 1]) / 2} 262 ${xs[i + 1] + 6} 248" class="go" marker-end="url(#bnGo)"/>`).join('');
        return `
<svg viewBox="0 0 340 304" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Four lamps worth 8, 4, 2 and 1. The lamps 8, 2 and 1 are on: 11. Below: 0111 plus 1 is 1000', 'Empat lampu bernilai 8, 4, 2, dan 1. Lampu 8, 2, dan 1 menyala: 11. Di bawahnya: 0111 ditambah 1 sama dengan 1000')}">
  <defs><marker id="bnGo" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#0ea5e9"/></marker></defs>
  <style>text{font:15px system-ui,sans-serif;fill:currentColor;text-anchor:middle}.b{font-weight:700}.go{fill:none;stroke:#0ea5e9;stroke-width:2.4}</style>
  ${top}
  <text x="170" y="174" class="b">8 + 2 + 1 = 11</text>
  <path d="M14 188 H326" stroke="currentColor" stroke-opacity=".25"/>
  <text x="170" y="209" class="b">7 + 1 = 8</text>
  ${line(7, 229)}${hops}${line(8, 281)}
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'A lamp or switch has two states. We write 1 for on and 0 for off.',
        'Every place is worth two times as much as the place on its right: 1, 2, 4, 8, and so on.',
        'The number is the sum of the places that hold a 1.',
        'Adding 1: from the right, every 1 becomes 0 until the first 0 is found. That 0 becomes 1.',
        'One place more gives twice as many different numbers. The largest number is one less than how many there are, because 0 counts too.',
      ],
      id: [
        'Lampu atau sakelar punya dua keadaan. Kita menulis 1 untuk menyala dan 0 untuk mati.',
        'Setiap tempat bernilai dua kali tempat di kanannya: 1, 2, 4, 8, dan seterusnya.',
        'Bilangannya adalah jumlah nilai semua tempat yang berisi 1.',
        'Menambah 1: dari kanan, setiap 1 menjadi 0 sampai bertemu 0 yang pertama. Angka 0 itu menjadi 1.',
        'Satu tempat lagi memberi dua kali lebih banyak bilangan berbeda. Bilangan terbesar satu kurang dari banyaknya bilangan, karena 0 juga dihitung.',
      ],
    },
    vocabulary: {
      en: [
        ['Binary number', 'A number written only with the digits 0 and 1.'],
        ['Place value', 'What a digit is worth because of its place. In binary numbers: 1, 2, 4, 8, 16 and so on, from the right.'],
        ['Carry', 'To take a 1 to the next place on the left when a place is full.'],
        ['Bit', 'One place of a binary number. It holds 0 or 1, like one lamp.'],
        ['Byte', 'Eight bits together, like the board with 8 lamps.'],
        ['Hexadecimal', 'A short way to write binary numbers, with sixteen signs: 0 to 9 and A to F (from grade 7).'],
      ],
      id: [
        ['Bilangan biner', 'Bilangan yang ditulis hanya dengan angka 0 dan 1.'],
        ['Nilai tempat', 'Nilai sebuah angka karena tempatnya. Pada bilangan biner: 1, 2, 4, 8, 16, dan seterusnya, dari kanan.'],
        ['Menyimpan', 'Memindahkan 1 ke tempat berikutnya di kiri jika satu tempat sudah penuh.'],
        ['Bit', 'Satu tempat pada bilangan biner. Isinya 0 atau 1, seperti satu lampu.'],
        ['Byte', 'Delapan bit bersama-sama, seperti papan dengan 8 lampu.'],
        ['Heksadesimal', 'Cara singkat menulis bilangan biner dengan enam belas tanda: 0 sampai 9 dan A sampai F (mulai kelas 7).'],
      ],
    },
    misconceptions: {
      en: [
        ['The binary number 10 is ten.', 'It has a 1 in the place worth 2 and a 0 in the place worth 1. So it is two. Say “one zero”, not “ten”.'],
        ['The number is how many lamps are on.', 'One lamp can be worth more than three others. Lamp 8 alone is more than the lamps 4, 2 and 1 together.'],
        ['8 lamps can show 256, because there are 256 numbers.', 'There are 256 different numbers, but the first one is 0. So the largest is 255.'],
        ['More digits always mean a larger number.', 'Only if both numbers are written in the same way. The binary number 1000 is eight. That is less than our ordinary 9.'],
      ],
      id: [
        ['Bilangan biner 10 adalah sepuluh.', 'Ada 1 di tempat yang bernilai 2 dan 0 di tempat yang bernilai 1. Jadi, nilainya dua. Bacalah “satu nol”, bukan “sepuluh”.'],
        ['Bilangannya sama dengan banyaknya lampu yang menyala.', 'Satu lampu bisa bernilai lebih dari tiga lampu lain. Lampu 8 saja sudah lebih besar daripada lampu 4, 2, dan 1 bersama-sama.'],
        ['8 lampu dapat menunjukkan 256, karena ada 256 bilangan.', 'Memang ada 256 bilangan berbeda, tetapi yang pertama adalah 0. Jadi, yang terbesar 255.'],
        ['Makin banyak angkanya, makin besar bilangannya.', 'Itu benar hanya jika kedua bilangan ditulis dengan cara yang sama. Bilangan biner 1000 adalah delapan. Itu lebih kecil daripada 9 yang biasa kita tulis.'],
      ],
    },
    realWorld: {
      en: [
        'Fingers: a raised finger is 1, a bent finger is 0. In this way you can count on one hand to 31, and on two hands to 1,023.',
        'Letters: in a computer every letter has a number. The capital A is 65, or 0100 0001.',
        'Colours: many screens mix each colour from red, green and blue. Each of the three gets a number from 0 to 255, which is one byte.',
        'An old video game: Pac-Man counts its levels with one byte. At level 256 the counting no longer fits, and half of the picture is spoilt.',
      ],
      id: [
        'Jari: jari yang tegak berarti 1, jari yang ditekuk berarti 0. Dengan cara ini kamu dapat menghitung sampai 31 dengan satu tangan, dan sampai 1.023 dengan dua tangan.',
        'Huruf: di dalam komputer setiap huruf punya nomor. Huruf besar A bernomor 65, yaitu 0100 0001.',
        'Warna: banyak layar mencampur setiap warna dari merah, hijau, dan biru. Masing-masing mendapat bilangan dari 0 sampai 255, yaitu satu byte.',
        'Permainan video lama: Pac-Man menghitung levelnya dengan satu byte. Pada level 256 hitungannya tidak muat lagi, dan setengah gambarnya menjadi rusak.',
      ],
    },
    questions: {
      en: [
        { q: 'The lamps show 1010 0110. Which number is it?', a: 'The lamps 128, 32, 4 and 2 are on. 128 + 32 + 4 + 2 = 166.' },
        { q: 'Which lamps do you need for 45?', a: '32 fits, 13 are left. 8 fits, 5 are left. 4 fits, 1 is left. 1 fits. So you need 32, 8, 4 and 1: 0010 1101.' },
        { q: 'A binary number ends in 0 on the right. What do you know about the number?', a: 'It is even. The lamp worth 1 is off, and all other lamps are worth an even number.' },
      ],
      id: [
        { q: 'Lampu menunjukkan 1010 0110. Bilangan berapa itu?', a: 'Lampu 128, 32, 4, dan 2 menyala. 128 + 32 + 4 + 2 = 166.' },
        { q: 'Lampu mana yang kamu perlukan untuk 45?', a: '32 muat, sisanya 13. 8 muat, sisanya 5. 4 muat, sisanya 1. 1 muat. Jadi, kamu perlu lampu 32, 8, 4, dan 1: 0010 1101.' },
        { q: 'Sebuah bilangan biner berakhir dengan 0 di sebelah kanan. Apa yang kamu ketahui tentang bilangan itu?', a: 'Bilangan itu genap. Lampu yang bernilai 1 mati, dan semua lampu lain bernilai genap.' },
      ],
    },
    quiz: {
      en: [
        {
          q: 'The lamps worth 16, 4 and 1 are on. Which number do they show?',
          options: [
            { text: '3', why: 'Three lamps are on, but each lamp is worth a different amount.' },
            { text: '20', why: 'The lamp on the far right counts too. It is worth 1.' },
            { text: '21', right: true, why: '16 + 4 + 1 = 21.' },
          ],
        },
        {
          q: 'Choose 8 lamps and show the number 39. Which lamps are on?',
          options: [
            { text: '32, 4, 2 and 1', right: true, why: '32 + 4 + 2 + 1 = 39.' },
            { text: '32, 8 and 1', why: '32 + 8 + 1 = 41. That is 2 too many.' },
            { text: '16, 8, 4, 2 and 1', why: 'Together that is only 31. You need the lamp worth 32.' },
          ],
        },
        {
          q: 'A board with 6 lamps can show 64 different numbers. You add one lamp on the left. How many numbers are there now?',
          options: [
            { text: '65', why: 'The new lamp can be off or on. With each of the 64 old patterns there are now two possibilities.' },
            { text: '128', right: true, why: 'All 64 patterns with the new lamp off, and all 64 with the new lamp on: 64 + 64 = 128.' },
            { text: '66', why: 'The new lamp has two states, but it can be joined with every one of the 64 old patterns.' },
            { text: '70', why: 'Numbers of lamps and numbers of patterns are not simply added.' },
          ],
        },
        {
          q: 'A ship has 4 flags. Each flag can be up or down. The captain wants to send 20 different messages with them. Is that possible?',
          options: [
            { text: 'Yes. Each flag gives 5 messages, and 4 × 5 = 20.', why: 'One flag has only two states: up or down.' },
            { text: 'No. 4 flags with 2 states give only 8 messages.', why: 'The flags are seen together. Each further flag makes twice as many patterns: 2, 4, 8, 16.' },
            { text: 'No. 4 flags give only 16 messages.', right: true, why: 'A flag is like a lamp: 2 × 2 × 2 × 2 = 16 patterns. For 20 messages the ship needs a fifth flag.' },
          ],
        },
      ],
      id: [
        {
          q: 'Lampu yang bernilai 16, 4, dan 1 menyala. Bilangan berapa yang ditunjukkan?',
          options: [
            { text: '3', why: 'Memang ada tiga lampu yang menyala, tetapi nilai setiap lampu berbeda.' },
            { text: '20', why: 'Lampu paling kanan juga dihitung. Nilainya 1.' },
            { text: '21', right: true, why: '16 + 4 + 1 = 21.' },
          ],
        },
        {
          q: 'Pilih 8 lampu dan tunjukkan bilangan 39. Lampu mana yang menyala?',
          options: [
            { text: '32, 4, 2, dan 1', right: true, why: '32 + 4 + 2 + 1 = 39.' },
            { text: '32, 8, dan 1', why: '32 + 8 + 1 = 41. Itu kelebihan 2.' },
            { text: '16, 8, 4, 2, dan 1', why: 'Jumlahnya hanya 31. Kamu memerlukan lampu yang bernilai 32.' },
          ],
        },
        {
          q: 'Papan dengan 6 lampu dapat menunjukkan 64 bilangan berbeda. Kamu menambah satu lampu di kiri. Sekarang ada berapa bilangan?',
          options: [
            { text: '65', why: 'Lampu baru dapat mati atau menyala. Setiap pola dari 64 pola lama sekarang punya dua kemungkinan.' },
            { text: '128', right: true, why: 'Semua 64 pola dengan lampu baru mati, dan semua 64 pola dengan lampu baru menyala: 64 + 64 = 128.' },
            { text: '66', why: 'Lampu baru punya dua keadaan, tetapi dapat digabung dengan setiap pola dari 64 pola lama.' },
            { text: '70', why: 'Banyak lampu dan banyak pola tidak bisa dijumlahkan begitu saja.' },
          ],
        },
        {
          q: 'Sebuah kapal punya 4 bendera. Setiap bendera dapat dinaikkan atau diturunkan. Kapten ingin mengirim 20 pesan berbeda dengan bendera itu. Apakah bisa?',
          options: [
            { text: 'Bisa. Setiap bendera memberi 5 pesan, dan 4 × 5 = 20.', why: 'Satu bendera hanya punya dua keadaan: naik atau turun.' },
            { text: 'Tidak. 4 bendera dengan 2 keadaan hanya memberi 8 pesan.', why: 'Semua bendera dilihat bersama-sama. Setiap bendera tambahan membuat polanya dua kali lebih banyak: 2, 4, 8, 16.' },
            { text: 'Tidak. 4 bendera hanya memberi 16 pesan.', right: true, why: 'Bendera itu seperti lampu: 2 × 2 × 2 × 2 = 16 pola. Untuk 20 pesan, kapal memerlukan bendera kelima.' },
          ],
        },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils read and make numbers with places worth 1, 2, 4, 8 and so on, and find out that one place more gives twice as many numbers.',
        time: 'One lesson of 35 minutes: 5 minutes to start, 10 minutes for the first two tasks, 15 minutes for the lab, 5 minutes to talk about it. The puzzles and the 8 lamps can wait for a second lesson.',
        before: [
          'Write 347 on the board. Ask what the 3, the 4 and the 7 are worth, and why. Then ask: how could we show numbers if we had only lamps?',
          'Let everybody write the prediction before the first measurement.',
        ],
        during: [
          'Ask pupils to say the number before they look at it. Cover the line under the picture with a sheet of paper.',
          'When several lamps change at + 1, ask: where did you see the same thing in 99 + 1?',
          'The counting stops by itself when all lamps are on. “Record” refuses as long as not all numbers have been shown.',
        ],
        after: [
          'Let five pupils stand in a row as the places 16, 8, 4, 2 and 1. Standing is 1, sitting is 0. The class calls out numbers up to 31.',
          'Ask for the reason for the rule: every old pattern can be joined with the new lamp off and with the new lamp on.',
        ],
        answers: [
          'Prediction: from 3 to 4 lamps there are 8 more numbers: 16 in place of 8.',
          'Lab, lamps: largest number, how many. 1: 1, 2. 2: 3, 4. 3: 7, 8. 4: 15, 16. 5: 31, 32. 8: 255, 256.',
          'Conclusion: one lamp more gives twice as many numbers. The largest number is one less than how many there are, because 0 is one of them.',
          'Task 1: 13 = 8 + 4 + 1, that is 0000 1101. There is no second way.',
          'Task 2: only lamp 1 changes when it was off, that is after every even number. From 1 to 2 two lamps change, from 3 to 4 three lamps, from 7 to 8 four lamps.',
          'Task 3: 4 lamps show 15 at most. At + 1 they all go off and show 0. With 8 lamps 15 + 1 = 16, because lamp 16 can take the carried 1.',
          'Task 4: add from the left, beginning with the largest lamp. When only a few lamps are off, it is faster to begin with the largest number, 255, and take away what those lamps are worth.',
        ],
        listen: '“The number is how many lamps are on.” “One lamp more is one number more.” Ask such pupils to show 8 and then 7, or to list all patterns of two lamps.',
        oneDevice: 'Show the board on the wall and hide the line with the number. Pupils write the number on paper and hold it up. For the lab, one pupil counts aloud with the lamps and the others fill in the printed worksheet.',
      },
      id: {
        goal: 'Siswa membaca dan membuat bilangan dengan nilai tempat 1, 2, 4, 8, dan seterusnya, lalu menemukan bahwa satu tempat lagi memberi dua kali lebih banyak bilangan.',
        time: 'Satu jam pelajaran 35 menit: 5 menit pembukaan, 10 menit untuk dua kegiatan pertama, 15 menit untuk lab, 5 menit untuk diskusi. Teka-teki dan papan 8 lampu dapat dikerjakan pada pertemuan kedua.',
        before: [
          'Tulis 347 di papan tulis. Tanyakan nilai angka 3, 4, dan 7, serta alasannya. Lalu tanyakan: bagaimana menunjukkan bilangan jika kita hanya punya lampu?',
          'Mintalah semua siswa menulis prediksi sebelum pengukuran pertama.',
        ],
        during: [
          'Mintalah siswa menyebutkan bilangannya sebelum melihat jawabannya. Tutuplah baris di bawah gambar dengan selembar kertas.',
          'Saat beberapa lampu berubah ketika + 1 ditekan, tanyakan: di mana kalian melihat hal yang sama pada 99 + 1?',
          'Hitungan berhenti sendiri saat semua lampu menyala. Tombol “Catat” menolak selama belum semua bilangan ditunjukkan.',
        ],
        after: [
          'Mintalah lima siswa berdiri berjajar sebagai tempat 16, 8, 4, 2, dan 1. Berdiri berarti 1, jongkok berarti 0. Siswa lain menyebutkan bilangan sampai 31.',
          'Tanyakan alasan pola itu: setiap pola lama dapat digabung dengan lampu baru yang mati dan dengan lampu baru yang menyala.',
        ],
        answers: [
          'Prediksi: dari 3 ke 4 lampu ada 8 bilangan lagi, yaitu dari 8 menjadi 16.',
          'Lab, lampu: bilangan terbesar, banyaknya. 1: 1, 2. 2: 3, 4. 3: 7, 8. 4: 15, 16. 5: 31, 32. 8: 255, 256.',
          'Simpulan: satu lampu lagi memberi dua kali lebih banyak bilangan. Bilangan terbesar satu kurang dari banyaknya, karena 0 termasuk di dalamnya.',
          'Kegiatan 1: 13 = 8 + 4 + 1, yaitu 0000 1101. Tidak ada cara kedua.',
          'Kegiatan 2: hanya lampu 1 yang berubah jika tadinya mati, yaitu setelah setiap bilangan genap. Dari 1 ke 2 dua lampu berubah, dari 3 ke 4 tiga lampu, dari 7 ke 8 empat lampu.',
          'Kegiatan 3: 4 lampu paling besar menunjukkan 15. Saat + 1 ditekan, semuanya mati dan menunjukkan 0. Dengan 8 lampu, 15 + 1 = 16, karena lampu 16 dapat menerima simpanan 1.',
          'Kegiatan 4: jumlahkan dari kiri, mulai dari lampu terbesar. Jika hanya sedikit lampu yang mati, lebih cepat mulai dari bilangan terbesar, yaitu 255, lalu kurangi dengan nilai lampu yang mati.',
        ],
        listen: '“Bilangannya sama dengan banyaknya lampu yang menyala.” “Satu lampu lagi berarti satu bilangan lagi.” Mintalah siswa itu menunjukkan 8 lalu 7, atau menuliskan semua pola dari dua lampu.',
        oneDevice: 'Tampilkan papan dengan proyektor dan tutup baris yang memuat bilangannya. Siswa menulis bilangannya di kertas lalu mengangkatnya. Untuk lab, satu siswa menghitung dengan lampu sambil bersuara, siswa lain mengisi lembar kerja cetak.',
      },
    },
  },
};
