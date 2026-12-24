// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Describe a mixture with a ratio such as 1 : 3.',
      'Find out which changes of the two parts keep the mixture and which change it.',
      'Make a mixture for a given total number of cups.',
      'Compare two mixtures, also when their totals are different.',
    ],
    id: [
      'Menyatakan campuran dengan rasio, misalnya 1 : 3.',
      'Menyelidiki perubahan mana pada kedua bagian yang menjaga campuran dan mana yang mengubahnya.',
      'Membuat campuran untuk jumlah gelas tertentu.',
      'Membandingkan dua campuran, juga kalau jumlah gelasnya berbeda.',
    ],
  },
  tryThis: {
    en: [
      'Take the recipe 1 : 3 and 2 cups of blue. How many cups of yellow do you need so that both halves of the board look the same?',
      'Press “Start again”. Press “+1” for both parts and mix. Do this again and again, up to 10 : 12. What happens to the colour, and why?',
      'Press “New order”. Can you fill three orders, each at the first try?',
    ],
    id: [
      'Pakai resep 1 : 3 dan 2 gelas biru. Berapa gelas kuning yang kamu perlukan supaya kedua bagian papan tampak sama?',
      'Tekan “Mulai lagi”. Tekan “+1” untuk kedua bagian, lalu campur. Ulangi terus sampai 10 : 12. Apa yang terjadi pada warnanya, dan mengapa?',
      'Tekan “Pesanan baru”. Bisakah kamu memenuhi tiga pesanan, masing-masing pada percobaan pertama?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'A recipe for green says: 1 cup of blue and 3 cups of yellow. We write this as the ratio 1 : 3 and say “one to three”. It means: for every cup of blue there are 3 cups of yellow. The ratio does not say how much paint there is. It only says how the two parts compare.',
        'If you make the recipe three times, you have 3 cups of blue and 9 cups of yellow. For every cup of blue there are still 3 cups of yellow, so the colour is the same. This works with every number: multiply or divide both parts by the same number and the mixture stays. 1 : 3, 2 : 6 and 3 : 9 are called equivalent ratios. Dividing as far as possible gives the simplest form, here 1 : 3.',
        'Adding is different. Start with 1 : 3 and add 2 cups to each part. What you add is a mixture of its own, 2 : 2, and that is much bluer than the recipe. So the result, 3 : 5, is bluer too. The difference between the parts is still 2 cups, but the comparison “3 yellow for every blue” is gone.',
        'To make a certain number of cups, look at the whole recipe. The recipe 2 : 3 makes 5 cups. For 20 cups you need it 4 times, because 20 ÷ 5 = 4. So take 4 × 2 = 8 cups of blue and 4 × 3 = 12 cups of yellow.',
        'You can also compare a part with the whole. In 2 : 3, blue is 2 of 5 cups, or 2/5 of the mixture. This is a quick way to compare two mixtures: 2/5 is more than 3/8, so 2 : 3 is bluer than 3 : 5. The colours in the simulation are made simple for the screen. They depend only on the ratio, as in real life, but real paints often give a darker or duller green.',
      ],
      id: [
        'Sebuah resep warna hijau berbunyi: 1 gelas biru dan 3 gelas kuning. Ini ditulis sebagai rasio 1 : 3 dan dibaca “satu banding tiga”. Artinya: untuk setiap gelas biru ada 3 gelas kuning. Rasio tidak menyebutkan berapa banyak catnya. Rasio hanya menyatakan perbandingan kedua bagian.',
        'Kalau resep itu dibuat tiga kali, ada 3 gelas biru dan 9 gelas kuning. Untuk setiap gelas biru tetap ada 3 gelas kuning, jadi warnanya sama. Ini berlaku untuk semua bilangan: kalikan atau bagi kedua bagian dengan bilangan yang sama, dan campurannya tetap. 1 : 3, 2 : 6, dan 3 : 9 disebut rasio senilai. Kalau dibagi sampai tidak bisa dibagi lagi, hasilnya bentuk paling sederhana, di sini 1 : 3.',
        'Menambah itu lain. Mulailah dari 1 : 3 dan tambahkan 2 gelas pada tiap bagian. Yang kamu tambahkan adalah campuran tersendiri, 2 : 2, dan campuran itu jauh lebih biru daripada resep. Jadi hasilnya, 3 : 5, juga lebih biru. Selisih kedua bagian tetap 2 gelas, tetapi perbandingan “3 kuning untuk setiap biru” sudah hilang.',
        'Untuk membuat jumlah gelas tertentu, lihat resepnya secara utuh. Resep 2 : 3 menghasilkan 5 gelas. Untuk 20 gelas resep itu dibuat 4 kali, karena 20 ÷ 5 = 4. Jadi ambil 4 × 2 = 8 gelas biru dan 4 × 3 = 12 gelas kuning.',
        'Kamu juga bisa membandingkan satu bagian dengan keseluruhan. Pada 2 : 3, biru adalah 2 dari 5 gelas, atau 2/5 campuran. Ini cara cepat membandingkan dua campuran: 2/5 lebih besar daripada 3/8, jadi 2 : 3 lebih biru daripada 3 : 5. Warna di simulasi disederhanakan untuk layar. Seperti di dunia nyata, warnanya hanya bergantung pada rasio, tetapi cat sungguhan sering menghasilkan hijau yang lebih gelap atau lebih kusam.',
      ],
    },
    figure: {
      caption: {
        en: 'Three times the recipe is made of three equal pieces, so the colour stays. Two cups more of each is the recipe and an extra piece 2 : 2. This piece is bluer than the recipe, so the whole mixture gets bluer.',
        id: 'Resep tiga kali tersusun dari tiga bagian yang sama, jadi warnanya tetap. Ditambah dua gelas tiap jenis berarti resep dan bagian tambahan 2 : 2. Bagian ini lebih biru daripada resep, jadi seluruh campuran menjadi lebih biru.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const S = 21, box = (x, y, blue) => `<rect x="${x}" y="${y}" width="${S}" height="${S}" fill="${blue ? '#2f5fc4' : '#f7cf2e'}" stroke="#1e293b"/>`;
        const piece = (x, y, a, b) => `${Array.from({ length: a + b }, (_, i) => box(x + i * S, y, i < a)).join('')}<rect x="${x - 3}" y="${y - 3}" width="${(a + b) * S + 6}" height="${S + 6}" rx="4" class="o"/>`;
        // the colours are the ones that the simulation gives for 1 : 3 and 3 : 5
        const same = '#8ebc34', bluer = '#63a53e', chip = (y, c) => `<rect x="306" y="${y - 6}" width="42" height="33" rx="5" fill="${c}" stroke="currentColor" stroke-width="1.5"/>`;
        return `
<svg viewBox="0 0 360 216" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('The recipe 1 to 3, three times the recipe with the same colour, and the recipe with 2 cups more of each with a bluer colour', 'Resep 1 banding 3, resep tiga kali dengan warna yang sama, dan resep ditambah 2 gelas tiap jenis dengan warna lebih biru')}">
  <style>text{font:600 15.5px system-ui,sans-serif;fill:currentColor}.o{fill:none;stroke:currentColor;stroke-width:2.5}</style>
  <text x="12" y="20">${L('Recipe 1 : 3', 'Resep 1 : 3')}</text>${piece(15, 32, 1, 3)}${chip(32, same)}
  <text x="12" y="88">${L('Three times: 3 : 9', 'Tiga kali: 3 : 9')}</text>${piece(15, 100, 1, 3)}${piece(110, 100, 1, 3)}${piece(205, 100, 1, 3)}${chip(100, same)}
  <text x="12" y="156">${L('2 more of each: 3 : 5', 'Tiap jenis ditambah 2: 3 : 5')}</text>${piece(15, 168, 1, 3)}<text x="110" y="184" style="font-size:17px">+</text>${piece(134, 168, 2, 2)}${chip(168, bluer)}
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'A ratio compares two amounts: 1 : 3 means 3 of the second for every 1 of the first.',
        'Multiplying or dividing both parts by the same number keeps the mixture.',
        'Adding the same number to both parts changes the mixture, unless both parts are equal.',
        'For a given total, divide the total by the number of cups in the recipe. Multiply both parts by the answer.',
        'In 2 : 3 the first part is 2/5 of the whole, not 2/3.',
      ],
      id: [
        'Rasio membandingkan dua jumlah: 1 : 3 berarti ada 3 dari yang kedua untuk setiap 1 dari yang pertama.',
        'Mengalikan atau membagi kedua bagian dengan bilangan yang sama menjaga campuran.',
        'Menambahkan bilangan yang sama pada kedua bagian mengubah campuran, kecuali kalau kedua bagian sama banyak.',
        'Untuk jumlah tertentu, bagi jumlah itu dengan banyaknya gelas dalam resep. Kalikan kedua bagian dengan hasilnya.',
        'Pada 2 : 3 bagian pertama adalah 2/5 dari keseluruhan, bukan 2/3.',
      ],
    },
    vocabulary: {
      en: [
        ['Ratio', 'A comparison of two amounts, written with a colon: 1 : 3.'],
        ['Part', 'One of the numbers in a ratio, here the cups of one kind.'],
        ['Equivalent ratios', 'Ratios that describe the same mixture, for example 1 : 3 and 3 : 9.'],
        ['Simplest form', 'The equivalent ratio with the smallest whole numbers.'],
        ['Proportion', 'A statement that two ratios are equal: 1 : 3 = 3 : 9.'],
        ['Double number line', 'Two lines with numbers. Numbers that stand one above the other always have the same ratio.'],
      ],
      id: [
        ['Rasio', 'Perbandingan dua jumlah, ditulis dengan titik dua: 1 : 3.'],
        ['Bagian', 'Salah satu bilangan dalam rasio, di sini banyaknya gelas satu jenis.'],
        ['Rasio senilai', 'Rasio yang menyatakan campuran yang sama, misalnya 1 : 3 dan 3 : 9.'],
        ['Bentuk paling sederhana', 'Rasio senilai dengan bilangan bulat terkecil.'],
        ['Proporsi', 'Pernyataan bahwa dua rasio sama: 1 : 3 = 3 : 9.'],
        ['Garis bilangan ganda', 'Dua garis dengan bilangan. Bilangan yang berdiri tepat atas dan bawah selalu mempunyai rasio yang sama.'],
      ],
    },
    misconceptions: {
      en: [
        ['1 : 3 and 3 : 5 are the same, because the difference is 2 both times.', 'In 1 : 3 there are 3 cups of yellow for every blue one. In 3 : 5 there are fewer than 2. Mix both and look at the board.'],
        ['2 : 3 means that 2/3 of the mixture is blue.', 'The whole mixture has 2 + 3 = 5 cups. Blue is 2 of them, so 2/5.'],
        ['Three times as much paint is three times as green.', 'There is more paint in the jar, but its colour is the same.'],
        ['3 : 9 must be bluer than 1 : 3, because it has more blue.', 'It has more blue and also more yellow. For every cup of blue there are still 3 cups of yellow.'],
      ],
      id: [
        ['1 : 3 dan 3 : 5 sama, karena selisihnya sama-sama 2.', 'Pada 1 : 3 ada 3 gelas kuning untuk setiap gelas biru. Pada 3 : 5 kurang dari 2. Campur keduanya dan lihat papannya.'],
        ['2 : 3 berarti 2/3 campuran berwarna biru.', 'Seluruh campuran berisi 2 + 3 = 5 gelas. Biru 2 gelas dari itu, jadi 2/5.'],
        ['Cat tiga kali lebih banyak berarti tiga kali lebih hijau.', 'Cat di wadah memang lebih banyak, tetapi warnanya sama.'],
        ['3 : 9 pasti lebih biru daripada 1 : 3, karena birunya lebih banyak.', 'Birunya lebih banyak, tetapi kuningnya juga. Untuk setiap gelas biru tetap ada 3 gelas kuning.'],
      ],
    },
    realWorld: {
      en: [
        'Make a drink at home with 1 spoon of syrup and 4 spoons of water. Then make it for the whole family so that it tastes the same.',
        'Cooks change a recipe for 4 people into one for 10 people. All the ingredients are multiplied by the same number, 2.5.',
        'Builders mix concrete by the bucket, for example 1 of cement, 2 of sand and 3 of gravel. A wrong ratio makes it weak.',
        'A map with the scale 1 : 50,000 uses a ratio: 1 cm on the map is 50,000 cm on the ground, which is 500 m.',
        'Paint shops use machines that measure the colours, so that a second tin looks like the first.',
      ],
      id: [
        'Buat minuman di rumah dengan 1 sendok sirup dan 4 sendok air. Lalu buat untuk seluruh keluarga dengan rasa yang sama.',
        'Juru masak mengubah resep untuk 4 orang menjadi resep untuk 10 orang. Semua bahan dikalikan dengan bilangan yang sama, yaitu 2,5.',
        'Tukang bangunan mencampur beton dengan ember, misalnya 1 semen, 2 pasir, dan 3 kerikil. Rasio yang salah membuat beton lemah.',
        'Peta dengan skala 1 : 50.000 memakai rasio: 1 cm di peta sama dengan 50.000 cm di lapangan, yaitu 500 m.',
        'Toko cat memakai mesin yang menakar warna, supaya kaleng kedua tampak seperti kaleng pertama.',
      ],
    },
    questions: {
      en: [
        { q: 'You need 15 cups of the green 2 : 3. How many cups of blue and of yellow?', a: 'The recipe makes 5 cups, and 15 ÷ 5 = 3. So 3 × 2 = 6 cups of blue and 3 × 3 = 9 cups of yellow.' },
        { q: 'Which juice is stronger: 2 cups of syrup with 3 cups of water, or 3 cups of syrup with 5 cups of water?', a: '2 : 3 is stronger. Syrup is 2 of 5 cups there, which is 40 %. In 3 : 5 it is 3 of 8 cups, which is 37.5 %.' },
        { q: 'Is there a mixture that stays the same when you add 1 cup to both parts?', a: 'Yes, when both parts are equal. 2 : 2 becomes 3 : 3, and both are 1 : 1.' },
      ],
      id: [
        { q: 'Kamu perlu 15 gelas hijau 2 : 3. Berapa gelas biru dan berapa gelas kuning?', a: 'Resepnya menghasilkan 5 gelas, dan 15 ÷ 5 = 3. Jadi 3 × 2 = 6 gelas biru dan 3 × 3 = 9 gelas kuning.' },
        { q: 'Minuman mana yang lebih pekat: 2 gelas sirup dengan 3 gelas air, atau 3 gelas sirup dengan 5 gelas air?', a: '2 : 3 lebih pekat. Di situ sirup 2 dari 5 gelas, yaitu 40 %. Pada 3 : 5 sirup 3 dari 8 gelas, yaitu 37,5 %.' },
        { q: 'Adakah campuran yang tetap sama kalau kedua bagian ditambah 1 gelas?', a: 'Ada, yaitu kalau kedua bagian sama banyak. 2 : 2 menjadi 3 : 3, dan keduanya 1 : 1.' },
      ],
    },
    quiz: {
      en: [
        { q: 'In the simulation, choose the recipe 2 : 3. Take 5 cups of blue and 8 cups of yellow. Mix and compare. What do you find?', options: [
          { text: 'The same colour as the recipe', why: 'Both parts got more, but not by the same factor: 2 × 2.5 = 5, and 3 × 2.5 = 7.5, not 8.' },
          { text: 'Bluer than the recipe', why: 'Look at the sentence under the picture. Blue is 5 of 13 cups, a bit less than 2 of 5.' },
          { text: 'Yellower than the recipe', why: 'Right. For 5 cups of blue the recipe needs only 7.5 cups of yellow. You took 8.', right: true },
        ] },
        { q: 'For 2 cups of rice a cook takes 3 cups of water. How much water does he need for 6 cups of rice?', options: [
          { text: '7 cups', why: 'This adds 4 to both parts. But the rice is 3 times as much, so the water must be, too.' },
          { text: '9 cups', why: 'Right. 6 is 3 times 2, so take 3 times 3 cups of water.', right: true },
          { text: '12 cups', why: 'That would be 2 cups of water for every cup of rice. The recipe has one and a half.' },
          { text: '18 cups', why: 'Here the 6 cups of rice were multiplied by 3. Multiply the 3 cups of water by 3 instead.' },
        ] },
        { q: 'A paint is mixed 2 : 3 from blue and yellow. Which part of the paint is blue?', options: [
          { text: '2/5', why: 'Right. 2 of 2 + 3 = 5 cups are blue.', right: true },
          { text: '2/3', why: 'This compares blue with yellow. The question asks about the whole paint.' },
          { text: '3/5', why: 'This is the yellow part.' },
          { text: '1/2', why: 'Then there would be as much blue as yellow.' },
        ] },
        { q: 'In a choir there are 12 boys and 18 girls. In which choir is the ratio of boys to girls the same?', options: [
          { text: '6 boys and 12 girls', why: 'Here 6 were taken away from both. The ratio is now 1 : 2.' },
          { text: '18 boys and 12 girls', why: 'The order matters. This is 3 : 2, not 2 : 3.' },
          { text: '13 boys and 19 girls', why: 'One more of each changes the ratio a little.' },
          { text: '8 boys and 12 girls', why: 'Right. 12 : 18 and 8 : 12 both have the simplest form 2 : 3.', right: true },
        ] },
      ],
      id: [
        { q: 'Di simulasi, pilih resep 2 : 3. Ambil 5 gelas biru dan 8 gelas kuning. Campur dan bandingkan. Apa hasilnya?', options: [
          { text: 'Warnanya sama dengan resep', why: 'Kedua bagian bertambah, tetapi tidak dengan pengali yang sama: 2 × 2,5 = 5, dan 3 × 2,5 = 7,5, bukan 8.' },
          { text: 'Lebih biru daripada resep', why: 'Lihat kalimat di bawah gambar. Biru 5 dari 13 gelas, sedikit kurang dari 2 dari 5.' },
          { text: 'Lebih kuning daripada resep', why: 'Benar. Untuk 5 gelas biru, resep hanya memerlukan 7,5 gelas kuning. Kamu mengambil 8.', right: true },
        ] },
        { q: 'Untuk 2 gelas beras, juru masak memakai 3 gelas air. Berapa air yang diperlukan untuk 6 gelas beras?', options: [
          { text: '7 gelas', why: 'Ini menambah 4 pada kedua bagian. Padahal berasnya 3 kali lipat, jadi airnya juga harus 3 kali lipat.' },
          { text: '9 gelas', why: 'Benar. 6 adalah 3 kali 2, jadi ambil 3 kali 3 gelas air.', right: true },
          { text: '12 gelas', why: 'Itu berarti 2 gelas air untuk setiap gelas beras. Resepnya satu setengah.' },
          { text: '18 gelas', why: 'Di sini 6 gelas beras yang dikalikan 3. Seharusnya 3 gelas air yang dikalikan 3.' },
        ] },
        { q: 'Sebuah cat dicampur 2 : 3 dari biru dan kuning. Berapa bagian dari cat itu yang biru?', options: [
          { text: '2/5', why: 'Benar. 2 dari 2 + 3 = 5 gelas adalah biru.', right: true },
          { text: '2/3', why: 'Ini membandingkan biru dengan kuning. Yang ditanyakan adalah seluruh cat.' },
          { text: '3/5', why: 'Ini bagian yang kuning.' },
          { text: '1/2', why: 'Itu berarti birunya sama banyak dengan kuningnya.' },
        ] },
        { q: 'Dalam sebuah paduan suara ada 12 anak laki-laki dan 18 anak perempuan. Paduan suara mana yang rasio anak laki-laki terhadap anak perempuannya sama?', options: [
          { text: '6 laki-laki dan 12 perempuan', why: 'Di sini keduanya dikurangi 6. Rasionya menjadi 1 : 2.' },
          { text: '18 laki-laki dan 12 perempuan', why: 'Urutannya penting. Ini 3 : 2, bukan 2 : 3.' },
          { text: '13 laki-laki dan 19 perempuan', why: 'Ditambah satu tiap kelompok, rasionya sedikit berubah.' },
          { text: '8 laki-laki dan 12 perempuan', why: 'Benar. Bentuk paling sederhana 12 : 18 dan 8 : 12 sama-sama 2 : 3.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students find by mixing that multiplying both parts keeps a ratio and that adding the same number to both parts does not, and use this to make a mixture for a given total.',
        time: 'One lesson of 35 minutes: 5 before, 20 with the simulation, 10 after.',
        before: [
          'Show two glasses of syrup and water, 1 : 4 and 2 : 8, and ask which one tastes stronger. Let the class vote. Do not taste yet.',
          'Everybody writes the prediction about Rani and Budi with a reason.',
        ],
        during: [
          'Pairs: one sets the cups, the other says first what the board will show. They change places after each mixture.',
          'Ask: for every cup of blue, how many cups of yellow do you have now?',
          'Who is ready early fills orders with “New order”, or switches the drawing to the double number line. A slanted red line means that the ratio is different.',
        ],
        after: [
          'Collect all mixtures that look like 1 : 3 on the board. What has been done with 1 and with 3?',
          'Switch on “Draw both bars equally long” for 3 : 5 and for 3 : 9. Where is the border between the colours?',
          'Grades 7 and 8: look at the graph of the lab. The mixtures that look like 1 : 3 lie on one straight line that goes through 0. The mixture 8 : 12 lies on another one.',
          'Taste the two glasses.',
        ],
        answers: [
          'Prediction: only Budi’s green looks like the recipe. Rani’s 3 : 5 is bluer: blue is 3 of 8 cups, in the recipe 1 of 4.',
          'Step 3: 2 : 6 or 4 : 12 looks like the recipe. There are no others with at most 12 cups of each kind, apart from 1 : 3 and 3 : 9. Yellower are for example 1 : 4, 2 : 7 and 3 : 10.',
          'Step 4: 8 cups of blue and 12 cups of yellow.',
          'Try this 1: 6 cups of yellow.',
          'Try this 2: the colour gets bluer each time, but the steps get smaller. Blue is 1 of 4 cups at first (25 %), then 2 of 6 (33 %), 3 of 8 (38 %) and at last 10 of 22 (45 %). Each time a mixture 1 : 1 is added, so the colour comes closer to that of 1 : 1.',
          'Try this 3: divide the order by the number of cups in the recipe. For example 21 cups of 3 : 4: 21 ÷ 7 = 3, so 9 and 12.',
        ],
        listen: '“I added 2 to both, so it is still the same.” Ask how many yellow cups there are for every blue one, before and after. Also: “2 : 3 is two thirds.” Ask how many cups there are in all.',
        oneDevice: 'Show the board on the wall. For each mixture the class shows with a thumb: up for bluer, down for yellower, level for the same. Then one student presses “Mix and compare”. All fill in the printed worksheet.',
      },
      id: {
        goal: 'Dengan mencampur, siswa menemukan bahwa mengalikan kedua bagian menjaga rasio, sedangkan menambahkan bilangan yang sama tidak, lalu memakainya untuk membuat campuran dengan jumlah tertentu.',
        time: 'Satu jam pelajaran 35 menit: 5 menit pembuka, 20 menit dengan simulasi, 10 menit penutup.',
        before: [
          'Tunjukkan dua gelas sirup dan air, 1 : 4 dan 2 : 8, lalu tanyakan mana yang rasanya lebih pekat. Minta siswa memilih. Jangan dicicipi dulu.',
          'Semua siswa menulis dugaan tentang Rani dan Budi beserta alasannya.',
        ],
        during: [
          'Berpasangan: satu siswa mengatur gelas, satu siswa menyebutkan dulu apa yang akan terlihat di papan. Bertukar peran setelah setiap campuran.',
          'Tanyakan: untuk setiap gelas biru, sekarang ada berapa gelas kuning?',
          'Yang selesai lebih dulu memenuhi pesanan dengan “Pesanan baru”, atau mengganti gambar menjadi garis bilangan ganda. Garis merah yang miring berarti rasionya berbeda.',
        ],
        after: [
          'Kumpulkan di papan tulis semua campuran yang tampak seperti 1 : 3. Apa yang dilakukan pada 1 dan pada 3?',
          'Nyalakan “Gambar kedua batang sama panjang” untuk 3 : 5 dan untuk 3 : 9. Di mana batas antara kedua warna?',
          'Kelas 7 dan 8: lihat grafik di lab. Campuran yang seperti 1 : 3 terletak pada satu garis lurus yang melalui 0. Campuran 8 : 12 terletak pada garis yang lain.',
          'Cicipi kedua gelas tadi.',
        ],
        answers: [
          'Dugaan: hanya hijau Budi yang seperti resep. Milik Rani, 3 : 5, lebih biru: biru 3 dari 8 gelas, di resep 1 dari 4.',
          'Langkah 3: 2 : 6 atau 4 : 12 seperti resep. Tidak ada yang lain dengan paling banyak 12 gelas tiap jenis, selain 1 : 3 dan 3 : 9. Yang lebih kuning misalnya 1 : 4, 2 : 7, dan 3 : 10.',
          'Langkah 4: 8 gelas biru dan 12 gelas kuning.',
          'Coba ini 1: 6 gelas kuning.',
          'Coba ini 2: warnanya makin biru, tetapi perubahannya makin kecil. Mula-mula biru 1 dari 4 gelas (25 %), lalu 2 dari 6 (33 %), 3 dari 8 (38 %), dan akhirnya 10 dari 22 (45 %). Setiap kali yang ditambahkan adalah campuran 1 : 1, jadi warnanya makin dekat dengan warna 1 : 1.',
          'Coba ini 3: bagi pesanan dengan banyaknya gelas dalam resep. Misalnya 21 gelas dari 3 : 4: 21 ÷ 7 = 3, jadi 9 dan 12.',
        ],
        listen: '“Keduanya saya tambah 2, jadi tetap sama.” Tanyakan ada berapa gelas kuning untuk setiap gelas biru, sebelum dan sesudahnya. Juga: “2 : 3 itu dua pertiga.” Tanyakan ada berapa gelas seluruhnya.',
        oneDevice: 'Tampilkan papannya di dinding. Untuk setiap campuran, siswa menunjukkan dengan ibu jari: ke atas untuk lebih biru, ke bawah untuk lebih kuning, mendatar untuk sama. Lalu satu siswa menekan “Campur dan bandingkan”. Semua mengisi lembar kerja yang dicetak.',
      },
    },
  },
};
