// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Say what the top number and the bottom number of a fraction mean, and show it with equal parts.',
      'Compare two fractions of the same whole and give a reason.',
      'Find fractions that are the same amount although they have other numbers.',
      'Add and take away fractions with parts of the same size (grades 5 and 6).',
    ],
    id: [
      'Menjelaskan arti pembilang dan penyebut, dan menunjukkannya dengan bagian yang sama besar.',
      'Membandingkan dua pecahan dari benda utuh yang sama dan memberi alasannya.',
      'Menemukan pecahan yang senilai walaupun angkanya berbeda.',
      'Menjumlahkan dan mengurangkan pecahan dengan bagian yang sama besar (kelas 5 dan 6).',
    ],
  },
  tryThis: {
    en: [
      'Choose “Compare” and set A to 1/8. Find a B with 1 at the top that is more than A. Then find a B with 1 at the top that is less than A.',
      'Set A to 3/4 and press “Cut each part in 2” under A. What changes and what stays? Then find a B with other numbers that is the same amount.',
      'Choose “Add”. Find two fractions with different bottom numbers that make exactly 1 whole together. How many pairs can you find?',
    ],
    id: [
      'Pilih “Bandingkan” dan atur A menjadi 1/8. Cari B dengan angka 1 di atas yang lebih banyak daripada A. Lalu cari B dengan angka 1 di atas yang lebih sedikit daripada A.',
      'Atur A menjadi 3/4 dan tekan “Belah dua tiap bagian” di bawah A. Apa yang berubah dan apa yang tetap? Lalu cari B dengan angka lain yang sama banyaknya.',
      'Pilih “Tambah”. Cari dua pecahan dengan angka bawah yang berbeda yang jumlahnya tepat 1. Berapa pasang yang bisa kamu temukan?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'A fraction tells you about parts of a whole. The whole can be a pizza, a bar of chocolate or a strip of paper. The bottom number says into how many equal parts the whole is cut. The top number says how many of these parts you take. For 3/4 you cut the whole into 4 equal parts and take 3 of them. The parts must be equally large. If one piece is bigger than the others, it is not a quarter.',
        'Now compare 1/5 and 1/6. The 6 is larger than the 5. But when you cut the same pizza into 6 parts, each part is smaller than when you cut it into 5. So 1/6 is less than 1/5. You can only compare in this way if the whole is the same. A sixth of a very big pizza can be more than a fifth of a small one.',
        'Cut each half of a pizza in two again. Now there are 4 parts, and 1/2 has become 2/4. There are more parts, but it is not more pizza. Fractions that are the same amount are called equivalent fractions. You find them when you multiply the top number and the bottom number by the same number.',
        'For grades 5 and 6: to add fractions, the parts must be equally large. A half and a third are not. So cut both into sixths: 1/2 = 3/6 and 1/3 = 2/6. Now you can count the parts: 3 sixths and 2 sixths are 5 sixths. Taking away works in the same way.',
        'If the top number is larger than the bottom number, the fraction is more than one whole. 7/4 is one whole and three quarters more. We can write 1 3/4. In the sim you then see more than one pizza. The sim cuts perfectly equal parts. With a real knife that is hard.',
      ],
      id: [
        'Pecahan menyatakan bagian dari satu benda utuh. Benda utuhnya bisa berupa pizza, batang cokelat, atau pita kertas. Angka bawah (penyebut) menyatakan menjadi berapa bagian yang sama besar benda itu dipotong. Angka atas (pembilang) menyatakan berapa bagian yang diambil. Untuk 3/4, benda utuh dipotong menjadi 4 bagian yang sama besar, lalu 3 bagian diambil. Bagiannya harus sama besar. Kalau satu potong lebih besar daripada yang lain, itu bukan seperempat.',
        'Sekarang bandingkan 1/5 dan 1/6. Angka 6 lebih besar daripada 5. Namun, kalau pizza yang sama dipotong menjadi 6 bagian, tiap bagian lebih kecil daripada kalau dipotong menjadi 5. Jadi, 1/6 lebih kecil daripada 1/5. Cara ini hanya berlaku kalau benda utuhnya sama. Seperenam pizza yang sangat besar bisa lebih banyak daripada seperlima pizza kecil.',
        'Belah lagi tiap setengah pizza menjadi dua. Sekarang ada 4 bagian, dan 1/2 menjadi 2/4. Jumlah bagiannya bertambah, tetapi pizzanya tidak bertambah. Pecahan yang sama banyaknya disebut pecahan senilai. Kamu bisa menemukannya dengan mengalikan pembilang dan penyebut dengan bilangan yang sama.',
        'Untuk kelas 5 dan 6: untuk menjumlahkan pecahan, bagiannya harus sama besar. Setengah dan sepertiga tidak sama besar. Karena itu, potong keduanya menjadi perenam: 1/2 = 3/6 dan 1/3 = 2/6. Sekarang bagiannya bisa dihitung: 3 perenam dan 2 perenam menjadi 5 perenam. Pengurangan dilakukan dengan cara yang sama.',
        'Kalau pembilang lebih besar daripada penyebut, pecahan itu lebih dari satu utuh. 7/4 adalah satu utuh dan tiga perempat lagi. Kita bisa menulis 1 3/4. Di simulasi kamu akan melihat lebih dari satu pizza. Simulasi memotong bagian yang tepat sama besar. Dengan pisau sungguhan, itu sulit.',
      ],
    },
    figure: {
      caption: {
        en: 'Top: the same pizza cut into 5 and into 6 parts. One part is taken each time. Bottom: the same bar cut into 2, 4 and 6 parts.',
        id: 'Atas: pizza yang sama dipotong menjadi 5 dan menjadi 6 bagian. Setiap kali satu bagian diambil. Bawah: batang yang sama dipotong menjadi 2, 4, dan 6 bagian.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const at = (cx, cy, r, a) => `${(cx + r * Math.sin(a)).toFixed(1)} ${(cy - r * Math.cos(a)).toFixed(1)}`;
        const pie = (cx, cy, r, d, c) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="currentColor" fill-opacity=".08" stroke="currentColor" stroke-width="1.5"/><path d="M${cx} ${cy} L${at(cx, cy, r, 0)} A${r} ${r} 0 0 1 ${at(cx, cy, r, (2 * Math.PI) / d)} Z" fill="${c}"/>${Array.from({ length: d }, (_, i) => `<path d="M${cx} ${cy} L${at(cx, cy, r, (i * 2 * Math.PI) / d)}" stroke="currentColor" stroke-width="1.5"/>`).join('')}`;
        const bar = (y, n, d) => `<rect x="60" y="${y}" width="${(240 * n) / d}" height="26" fill="#d97706"/><rect x="60" y="${y}" width="240" height="26" fill="none" stroke="currentColor" stroke-width="1.5"/>${Array.from({ length: d - 1 }, (_, i) => `<path d="M${60 + (240 * (i + 1)) / d} ${y} v26" stroke="currentColor" stroke-width="1.5"/>`).join('')}<text x="34" y="${y + 19}" class="h">${n}/${d}</text>`;
        return `
<svg viewBox="0 0 340 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('One fifth of a pizza is more than one sixth of the same pizza. 1/2, 2/4 and 3/6 of a bar are equally long.', 'Seperlima pizza lebih banyak daripada seperenam pizza yang sama. 1/2, 2/4, dan 3/6 batang sama panjang.')}">
  <style>text{font:14.6px system-ui,sans-serif;fill:currentColor;text-anchor:middle}.h{font-weight:700;font-size:16px}</style>
  ${pie(88, 72, 60, 5, '#2563eb')}${pie(252, 72, 60, 6, '#ea580c')}
  <text x="88" y="154" class="h">1/5</text><text x="170" y="154" class="h">&gt;</text><text x="252" y="154" class="h">1/6</text>
  <text x="170" y="178">${L('More parts: each part is smaller.', 'Bagian lebih banyak: tiap bagian lebih kecil.')}</text>
  <path d="M0 192 H340" stroke="currentColor" opacity=".3"/>
  ${bar(204, 1, 2)}${bar(238, 2, 4)}${bar(272, 3, 6)}
  <path d="M180 200 V302" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4"/>
  <text x="170" y="322">${L('Other numbers, the same amount.', 'Angkanya lain, banyaknya sama.')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'The bottom number says into how many equal parts the whole is cut. The top number says how many parts you take.',
        'The more parts you cut the same whole into, the smaller each part is.',
        'If you cut every part again, the numbers change but the amount stays the same.',
        'When the parts are equally large, you can count them: to compare, to add and to take away.',
      ],
      id: [
        'Penyebut (angka bawah) menyatakan menjadi berapa bagian yang sama besar benda utuh dipotong. Pembilang (angka atas) menyatakan berapa bagian yang diambil.',
        'Kalau benda utuh yang sama dipotong menjadi lebih banyak bagian, tiap bagiannya lebih kecil.',
        'Kalau setiap bagian dipotong lagi, angkanya berubah, tetapi banyaknya tetap sama.',
        'Kalau bagiannya sama besar, kamu bisa menghitungnya: untuk membandingkan, menjumlahkan, dan mengurangkan.',
      ],
    },
    vocabulary: {
      en: [
        ['Fraction', 'A number for parts of a whole, such as 3/4.'],
        ['Numerator', 'The top number of a fraction: how many parts you take.'],
        ['Denominator', 'The bottom number of a fraction: how many equal parts make one whole.'],
        ['Equivalent fractions', 'Fractions with other numbers but the same amount, such as 1/2 and 2/4.'],
        ['Common denominator', 'A bottom number that fits both fractions, so that all parts are equally large.'],
        ['Mixed number', 'A whole number and a fraction together, such as 1 3/4.'],
      ],
      id: [
        ['Pecahan', 'Bilangan untuk bagian dari satu utuh, misalnya 3/4.'],
        ['Pembilang', 'Angka atas pada pecahan: berapa bagian yang diambil.'],
        ['Penyebut', 'Angka bawah pada pecahan: berapa bagian sama besar yang membentuk satu utuh.'],
        ['Pecahan senilai', 'Pecahan yang angkanya berbeda tetapi sama banyaknya, misalnya 1/2 dan 2/4.'],
        ['Penyebut yang sama', 'Penyebut yang cocok untuk kedua pecahan, sehingga semua bagiannya sama besar.'],
        ['Pecahan campuran', 'Bilangan bulat dan pecahan yang ditulis bersama, misalnya 1 3/4.'],
      ],
    },
    misconceptions: {
      en: [
        ['1/8 is more than 1/4, because 8 is more than 4.', 'The 8 says that the whole is cut into 8 parts. Then each part is smaller. Cut the same pizza into 4 and into 8 and look at one part.'],
        ['3/4 and 4/5 are the same, because one part is missing each time.', 'The missing parts are not equally large. A fifth is smaller than a quarter, so less is missing from 4/5. 4/5 is more.'],
        ['To add fractions, add the top numbers and add the bottom numbers.', 'Then 1/2 + 1/3 would be 2/5. But 2/5 is less than 1/2 alone. First make the parts equally large: 3/6 + 2/6 = 5/6.'],
        ['2/4 is more than 1/2, because the numbers are larger.', 'It is the same amount, cut into more parts. Both lie at the same place on the number line.'],
        ['A fraction is always less than 1.', '7/4 is more than 1. You need two pizzas to show it.'],
      ],
      id: [
        ['1/8 lebih banyak daripada 1/4, karena 8 lebih besar daripada 4.', 'Angka 8 berarti benda utuh dipotong menjadi 8 bagian. Karena itu, tiap bagian lebih kecil. Potong pizza yang sama menjadi 4 dan menjadi 8, lalu lihat satu bagiannya.'],
        ['3/4 dan 4/5 sama, karena keduanya kurang satu bagian.', 'Bagian yang tidak ada itu tidak sama besar. Seperlima lebih kecil daripada seperempat, jadi yang tidak ada pada 4/5 lebih kecil. Karena itu, 4/5 lebih banyak.'],
        ['Untuk menjumlahkan pecahan, jumlahkan angka atas dan jumlahkan angka bawah.', 'Kalau begitu, 1/2 + 1/3 menjadi 2/5. Padahal 2/5 lebih kecil daripada 1/2 saja. Samakan dulu besar bagiannya: 3/6 + 2/6 = 5/6.'],
        ['2/4 lebih banyak daripada 1/2, karena angkanya lebih besar.', 'Banyaknya sama, hanya dipotong menjadi lebih banyak bagian. Keduanya terletak di titik yang sama pada garis bilangan.'],
        ['Pecahan selalu kurang dari 1.', '7/4 lebih dari 1. Perlu dua pizza untuk menunjukkannya.'],
      ],
    },
    realWorld: {
      en: [
        'A martabak is cut into 8 equal pieces. You eat 2 of them. That is 2/8, the same as 1/4 of the martabak.',
        'A quarter of an hour is 15 minutes, because an hour has 60 minutes and 60 ÷ 4 = 15.',
        'A recipe needs 1/2 cup of flour, but you only have a 1/4 cup. Fill it twice: 2/4 = 1/2.',
        'When you fold a sheet of paper in the middle and fold it once more, you get quarters. After the next fold you get eighths.',
      ],
      id: [
        'Martabak dipotong menjadi 8 bagian yang sama besar. Kamu makan 2 potong. Itu 2/8, sama dengan 1/4 martabak.',
        'Seperempat jam adalah 15 menit, karena satu jam ada 60 menit dan 60 : 4 = 15.',
        'Resep memerlukan 1/2 cangkir tepung, tetapi kamu hanya punya takaran 1/4 cangkir. Isi dua kali: 2/4 = 1/2.',
        'Kalau selembar kertas dilipat di tengah lalu dilipat sekali lagi, kamu mendapat perempat. Setelah lipatan berikutnya, kamu mendapat perdelapan.',
      ],
    },
    questions: {
      en: [
        { q: 'You are very hungry. Would you like 1/3 or 1/10 of the pizza?', a: '1/3. When the pizza is cut into only 3 parts, each part is much larger than when it is cut into 10.' },
        { q: 'Which is more, 2/3 or 3/5?', a: 'Cut both into fifteenths: 2/3 = 10/15 and 3/5 = 9/15. So 2/3 is more. Set A to 2/3 and B to 3/5 in the sim to check it.' },
        { q: 'What is 3/4 + 1/8?', a: 'Cut each quarter in 2: 3/4 = 6/8. Then 6/8 + 1/8 = 7/8.' },
      ],
      id: [
        { q: 'Kamu sangat lapar. Kamu memilih 1/3 atau 1/10 pizza?', a: '1/3. Kalau pizza hanya dipotong menjadi 3 bagian, tiap bagian jauh lebih besar daripada kalau dipotong menjadi 10.' },
        { q: 'Mana yang lebih banyak, 2/3 atau 3/5?', a: 'Potong keduanya menjadi perlima belas: 2/3 = 10/15 dan 3/5 = 9/15. Jadi, 2/3 lebih banyak. Atur A menjadi 2/3 dan B menjadi 3/5 di simulasi untuk memeriksanya.' },
        { q: 'Berapa 3/4 + 1/8?', a: 'Belah dua tiap perempat: 3/4 = 6/8. Lalu 6/8 + 1/8 = 7/8.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Two pizzas are equally large. Ani takes 1/9 of one pizza, Budi takes 1/7 of the other. Who has more?', options: [
          { text: 'Ani, because 9 is more than 7.', why: 'The 9 means that the pizza is cut into 9 parts. Those parts are smaller.' },
          { text: 'Budi, because his pizza is cut into fewer parts.', why: 'Yes. Fewer parts of the same pizza are larger parts.', right: true },
          { text: 'Both have the same, because each takes one part.', why: 'Both take one part, but the parts are not equally large.' },
        ] },
        { q: 'Which fraction is the same amount as 2/3?', options: [
          { text: '3/4', why: 'Here 1 was added at the top and at the bottom. That changes the amount.' },
          { text: '2/6', why: 'Here only the bottom number was doubled. Sixths are half as large as thirds, so it is only half as much.' },
          { text: '4/6', why: 'Yes. Each third is cut in 2: twice as many parts, and twice as many of them taken.', right: true },
        ] },
        { q: 'Set A to 3/4 and B to 4/5 in the sim. Which sign is right?', options: [
          { text: '3/4 < 4/5', why: 'Yes. 3/4 = 15/20 and 4/5 = 16/20.', right: true },
          { text: '3/4 = 4/5', why: 'One part is missing each time, but a quarter is larger than a fifth.' },
          { text: '3/4 > 4/5', why: 'Look at the two pizzas: more is missing from 3/4.' },
        ] },
        { q: 'What is 1/2 + 1/4?', options: [
          { text: '2/6', why: '2/6 is less than 1/2. A sum cannot be less than one of its parts here.' },
          { text: '3/4', why: 'Yes. 1/2 is 2/4, and 2/4 + 1/4 = 3/4.', right: true },
          { text: '2/4', why: '2/4 is only the half. The quarter still has to be added.' },
        ] },
      ],
      id: [
        { q: 'Ada dua pizza yang sama besar. Ani mengambil 1/9 dari satu pizza, Budi mengambil 1/7 dari pizza yang lain. Siapa yang mendapat lebih banyak?', options: [
          { text: 'Ani, karena 9 lebih besar daripada 7.', why: 'Angka 9 berarti pizzanya dipotong menjadi 9 bagian. Bagian-bagian itu lebih kecil.' },
          { text: 'Budi, karena pizzanya dipotong menjadi lebih sedikit bagian.', why: 'Ya. Kalau pizza yang sama dipotong menjadi lebih sedikit bagian, tiap bagiannya lebih besar.', right: true },
          { text: 'Sama saja, karena masing-masing mengambil satu bagian.', why: 'Keduanya mengambil satu bagian, tetapi bagiannya tidak sama besar.' },
        ] },
        { q: 'Pecahan mana yang sama banyaknya dengan 2/3?', options: [
          { text: '3/4', why: 'Di sini angka atas dan angka bawah ditambah 1. Banyaknya menjadi berbeda.' },
          { text: '2/6', why: 'Di sini hanya angka bawah yang dikalikan 2. Seperenam besarnya setengah dari sepertiga, jadi banyaknya hanya setengahnya.' },
          { text: '4/6', why: 'Ya. Tiap sepertiga dibelah dua: jumlah bagian menjadi dua kali lipat, dan yang diambil juga dua kali lipat.', right: true },
        ] },
        { q: 'Atur A menjadi 3/4 dan B menjadi 4/5 di simulasi. Tanda mana yang benar?', options: [
          { text: '3/4 < 4/5', why: 'Ya. 3/4 = 15/20 dan 4/5 = 16/20.', right: true },
          { text: '3/4 = 4/5', why: 'Keduanya kurang satu bagian, tetapi seperempat lebih besar daripada seperlima.' },
          { text: '3/4 > 4/5', why: 'Lihat kedua pizza: bagian yang tidak ada pada 3/4 lebih besar.' },
        ] },
        { q: 'Berapa 1/2 + 1/4?', options: [
          { text: '2/6', why: '2/6 lebih kecil daripada 1/2. Di sini hasil penjumlahan tidak mungkin lebih kecil daripada salah satu bagiannya.' },
          { text: '3/4', why: 'Ya. 1/2 sama dengan 2/4, dan 2/4 + 1/4 = 3/4.', right: true },
          { text: '2/4', why: '2/4 baru setengahnya. Seperempatnya masih harus ditambahkan.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students compare fractions of the same whole with a reason: more parts means smaller parts. They find equivalent fractions with a measured length as evidence.',
        time: 'One lesson of 35 minutes for the lab. Grades 5 and 6: a second lesson with “Add” and “Take away” and Try this 3.',
        before: ['Hand out paper strips of the same length. Fold one into 2, one into 4 and one into 8 equal parts. Compare one part of each.', 'Ask: would you like 1/4 or 1/8 of the chocolate? Let everybody write down an answer before the sim is opened.'],
        during: ['Lab with the paper strip: 5 rows. The strip is 24 cm long, so many fractions give whole centimetres.', 'Let the children say the sign aloud: “1/4 is more than 1/8”.', '“Cut each part in 2” shows step by step that the amount stays the same.'],
        after: ['Compare the table with the guesses. Which pair surprised you most?', 'Ask for a rule: when are two fractions with 1 at the top easy to compare? When the bottom numbers are the same?', 'Look at the number line: several fractions, one point.'],
        answers: ['Lab: 1/4 = 6 cm, 1/8 = 3 cm. 2/3 = 16 cm, 5/8 = 15 cm. 1/2 = 12 cm, 3/6 = 12 cm. Also 12 cm: 2/4, 4/8, 5/10, 6/12, 7/14, 8/16, 9/18, 10/20.', 'Conclusion: no. 8 is larger than 4 and than 3, but both times B is shorter. A larger bottom number does not always mean shorter either: 3/6 is as long as 1/2. In every fraction that is as long as 1/2, the top number is half of the bottom number.', 'Try this 1: more than 1/8: 1/7, 1/6 and so on to 1/1. Less than 1/8: 1/9 to 1/20.', 'Try this 2: 3/4 becomes 6/8, then 12/16. The numbers and the parts change, the amount stays. Other fractions: 9/12 and 15/20.', 'Try this 3: for example 1/2 + 2/4, 1/3 + 4/6, 3/4 + 2/8, 2/5 + 6/10.'],
        listen: ['“1/8 is more, 8 is a bigger number.” Ask: into how many parts is the pizza cut, and how large is one part then?', '“3/4 and 4/5 are the same, one is missing.” Ask how large the missing part is. The strip shows 18 cm and 19.2 cm.', '“1/2 + 1/3 = 2/5.” Ask whether 2/5 is more or less than 1/2.'],
        oneDevice: 'Show two fractions on the big screen with “Compare”. Everybody shows the sign with both arms or on a card. Then one child chooses the sign in the sim, and another one explains it with the picture.',
      },
      id: {
        goal: 'Siswa membandingkan pecahan dari benda utuh yang sama dengan alasan: makin banyak bagian, makin kecil tiap bagiannya. Siswa menemukan pecahan senilai dengan panjang yang diukur sebagai bukti.',
        time: 'Satu jam pelajaran (35 menit) untuk lab. Kelas 5 dan 6: satu jam pelajaran lagi dengan “Tambah” dan “Kurangi” serta Coba ini 3.',
        before: ['Bagikan pita kertas yang sama panjang. Lipat satu menjadi 2, satu menjadi 4, dan satu menjadi 8 bagian yang sama besar. Bandingkan satu bagian dari masing-masing pita.', 'Tanyakan: kamu mau 1/4 atau 1/8 batang cokelat? Semua menulis jawabannya sebelum simulasi dibuka.'],
        during: ['Lab dengan pita kertas: 5 baris. Panjang pita 24 cm, jadi banyak pecahan menghasilkan sentimeter yang bulat.', 'Minta anak-anak mengucapkan tandanya: “1/4 lebih dari 1/8”.', '“Belah dua tiap bagian” menunjukkan langkah demi langkah bahwa banyaknya tetap sama.'],
        after: ['Bandingkan tabel dengan dugaan. Pasangan mana yang paling mengejutkan?', 'Minta sebuah aturan: kapan dua pecahan dengan angka 1 di atas mudah dibandingkan? Bagaimana kalau penyebutnya sama?', 'Lihat garis bilangan: beberapa pecahan, satu titik.'],
        answers: ['Lab: 1/4 = 6 cm, 1/8 = 3 cm. 2/3 = 16 cm, 5/8 = 15 cm. 1/2 = 12 cm, 3/6 = 12 cm. Yang juga 12 cm: 2/4, 4/8, 5/10, 6/12, 7/14, 8/16, 9/18, 10/20.', 'Kesimpulan: tidak. Angka 8 lebih besar daripada 4 dan daripada 3, tetapi kedua kali B lebih pendek. Namun, penyebut yang lebih besar tidak selalu berarti lebih pendek: 3/6 sama panjang dengan 1/2. Pada setiap pecahan yang sama panjang dengan 1/2, pembilangnya setengah dari penyebutnya.', 'Coba ini 1: lebih dari 1/8: 1/7, 1/6, dan seterusnya sampai 1/1. Kurang dari 1/8: 1/9 sampai 1/20.', 'Coba ini 2: 3/4 menjadi 6/8, lalu 12/16. Angka dan jumlah bagiannya berubah, banyaknya tetap. Pecahan lain: 9/12 dan 15/20.', 'Coba ini 3: misalnya 1/2 + 2/4, 1/3 + 4/6, 3/4 + 2/8, 2/5 + 6/10.'],
        listen: ['“1/8 lebih banyak, 8 kan lebih besar.” Tanyakan: pizzanya dipotong menjadi berapa bagian, dan sebesar apa satu bagiannya?', '“3/4 dan 4/5 sama, kurang satu.” Tanyakan sebesar apa bagian yang kurang itu. Pita menunjukkan 18 cm dan 19,2 cm.', '“1/2 + 1/3 = 2/5.” Tanyakan apakah 2/5 lebih atau kurang dari 1/2.'],
        oneDevice: 'Tampilkan dua pecahan di layar kelas dengan “Bandingkan”. Semua anak menunjukkan tandanya dengan kedua lengan atau dengan kartu. Lalu satu anak memilih tandanya di simulasi, dan anak lain menjelaskannya dengan gambar.',
      },
    },
  },
};
