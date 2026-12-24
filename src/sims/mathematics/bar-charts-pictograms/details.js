// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Sort and count things, and write the count with tally marks.',
      'Read a picture graph with its key, also when a row ends with half a picture.',
      'Read a bar chart when the top of a bar lies between two numbers of the scale.',
      'Compare two rows of a graph and say how many more there are.',
    ],
    id: [
      'Memilah dan menghitung benda, lalu mencatat banyaknya dengan turus.',
      'Membaca diagram gambar dengan keterangannya, juga ketika sebuah baris berakhir dengan setengah gambar.',
      'Membaca diagram batang ketika ujung batangnya berada di antara dua bilangan pada skala.',
      'Membandingkan dua baris pada diagram dan menyebutkan selisihnya.',
    ],
  },
  tryThis: {
    en: [
      'Press Start again and sort the whole crate. Then set the scale of the bar chart to “every 2”. Which bar ends between two numbers? How many fruits is that? Check with the tally marks.',
      'Let 1 picture mean 4. Look at the row of the mangoes. How many mangoes does the half picture stand for?',
      'Set the scale to “starting at 3”. How many times as tall as the mango bar does the orange bar look? How many times as many oranges as mangoes are there really?',
    ],
    id: [
      'Tekan Mulai lagi dan pilah seluruh isi peti. Lalu atur skala diagram batang ke “setiap 2”. Batang mana yang berakhir di antara dua bilangan? Berapa banyak buahnya? Periksa dengan turus.',
      'Atur 1 gambar berarti 4. Lihat baris mangga. Berapa mangga yang diwakili setengah gambar itu?',
      'Atur skalanya ke “mulai dari 3”. Batang jeruk tampak berapa kali setinggi batang mangga? Sebenarnya banyak jeruk itu berapa kali banyak mangga?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'A heap of mixed fruit is hard to count. So we sort first and then count each kind. The numbers that we find are called data. Tally marks help us count: one stroke for each fruit, and every fifth stroke goes across the four before it. Then we can count in fives: 5, 10, and the strokes that are left.',
        'A picture graph shows data with small pictures, one row for each kind. All pictures have the same size. Every picture graph needs a key. The key says how many things one picture stands for. When 1 picture means 2 fruits, count in twos. Half a picture then means 1 fruit. When 1 picture means 4 fruits, half a picture means 2.',
        'A bar chart shows the same data with bars. All bars have the same width, and the height tells how many. Follow the top of the bar straight across to the numbers at the side. These numbers are the scale. First look at how far it is from one number to the next: 1, 2 or 5? If the top of the bar lies between two numbers, the count lies between them too. Halfway between 6 and 8 is 7.',
        'The scale of a bar chart should start at 0. Only then is a bar that is twice as tall really twice as many. If the scale starts at a bigger number, the lower part of every bar is missing, and small differences look big.',
        'To compare two groups, find the difference: take the smaller number away from the bigger one. The graph does not say why there are more of one kind. It only shows how many there are.',
      ],
      id: [
        'Tumpukan buah yang tercampur sulit dihitung. Karena itu kita memilah dulu, lalu menghitung tiap jenisnya. Bilangan yang kita peroleh disebut data. Turus membantu kita menghitung: satu garis untuk setiap buah, dan setiap garis kelima ditarik menyilang empat garis sebelumnya. Lalu kita dapat menghitung lima-lima: 5, 10, kemudian garis yang tersisa.',
        'Diagram gambar menampilkan data dengan gambar kecil, satu baris untuk setiap jenis. Semua gambarnya berukuran sama. Nama lainnya piktogram. Setiap diagram gambar memerlukan keterangan. Keterangan menyebutkan berapa benda yang diwakili satu gambar. Jika 1 gambar berarti 2 buah, hitunglah dua-dua. Setengah gambar berarti 1 buah. Jika 1 gambar berarti 4 buah, setengah gambar berarti 2 buah.',
        'Diagram batang menampilkan data yang sama dengan batang. Semua batang sama lebar, dan tingginya menunjukkan banyaknya. Dari ujung atas batang, tarik garis lurus ke bilangan di samping. Bilangan-bilangan itu disebut skala. Lihat dulu jarak dari satu bilangan ke bilangan berikutnya: 1, 2, atau 5? Jika ujung batang berada di antara dua bilangan, banyaknya juga di antara kedua bilangan itu. Di tengah-tengah antara 6 dan 8 ada 7.',
        'Skala diagram batang sebaiknya mulai dari 0. Hanya dengan begitu batang yang dua kali lebih tinggi benar-benar berarti dua kali lebih banyak. Jika skalanya mulai dari bilangan yang lebih besar, bagian bawah setiap batang hilang, dan selisih yang kecil tampak besar.',
        'Untuk membandingkan dua kelompok, carilah selisihnya: kurangkan bilangan yang kecil dari bilangan yang besar. Diagram tidak menjelaskan mengapa satu jenis lebih banyak. Diagram hanya menunjukkan berapa banyaknya.',
      ],
    },
    figure: {
      caption: {
        en: 'Seven apples in two graphs. In the picture graph each picture means 2 apples, so we count 2, 4, 6 and the half picture makes 7. In the bar chart the top of the bar lies halfway between 6 and 8.',
        id: 'Tujuh apel pada dua diagram. Pada diagram gambar, tiap gambar berarti 2 apel. Jadi kita menghitung 2, 4, 6, dan setengah gambar menjadikannya 7. Pada diagram batang, ujung batang berada di tengah-tengah antara 6 dan 8.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const apple = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 -10 C-7 -18 -23 -14 -22 2 C-21 15 -10 21 -4 18 Q0 16 4 18 C10 21 21 15 22 2 C23 -14 7 -18 0 -10 Z" fill="#d3392b"/><path d="M0 -9 q0 -7 4 -11" fill="none" stroke="#6b4423" stroke-width="3" stroke-linecap="round"/><path d="M3 -15 q8 -9 15 -4 q-6 7 -15 4 Z" fill="#4f9a35"/><path d="M-15 -3 q1 -7 7 -8" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/></g>`;
        let row = '';
        for (const [i, n] of [2, 4, 6].entries()) row += `${apple(52 + i * 62, 70)}<text x="${52 + i * 62}" y="112" text-anchor="middle" class="b">${n}</text>`;
        row += `<g opacity=".2">${apple(238, 70)}</g><g clip-path="url(#bcp-half)">${apple(238, 70)}</g><text x="238" y="112" text-anchor="middle" class="b">7</text>`;
        const y = (n) => 330 - n * 16;
        let scale = '';
        for (let n = 0; n <= 8; n += 2) scale += `<line x1="52" y1="${y(n)}" x2="230" y2="${y(n)}" stroke="currentColor" opacity=".3"/><line x1="46" y1="${y(n)}" x2="52" y2="${y(n)}" stroke="currentColor" stroke-width="1.5"/><text x="40" y="${y(n) + 5}" text-anchor="end">${n}</text>`;
        return `
<svg viewBox="0 0 400 366" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('A row of three and a half apples with a key, and a bar that ends between 6 and 8', 'Sebaris tiga setengah apel dengan keterangan, dan sebuah batang yang berakhir di antara 6 dan 8')}">
  <style>text{font:16.2px system-ui,sans-serif;fill:currentColor}.t{font:bold 16.4px system-ui,sans-serif;fill:currentColor}.b{font:bold 18px system-ui,sans-serif;fill:currentColor}</style>
  <defs><clipPath id="bcp-half"><rect x="200" y="30" width="38" height="70"/></clipPath><marker id="bcp-tip" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#2563eb"/></marker></defs>
  <text x="16" y="24" class="t">${L('Picture graph: count with the key', 'Diagram gambar: pakai keterangannya')}</text>
  ${row}
  <rect x="280" y="42" width="110" height="60" rx="8" fill="none" stroke="#d99a1c" stroke-width="2"/>
  <text x="335" y="67" text-anchor="middle">${L('1 picture', '1 gambar')}</text><text x="335" y="89" text-anchor="middle">${L('= 2 apples', '= 2 apel')}</text>
  <line x1="16" y1="134" x2="384" y2="134" stroke="currentColor" opacity=".25"/>
  <text x="16" y="164" class="t">${L('Bar chart: go across to the scale', 'Diagram batang: lihat lurus ke skala')}</text>
  ${scale}
  <line x1="52" y1="190" x2="52" y2="330" stroke="currentColor" stroke-width="2"/><line x1="52" y1="330" x2="230" y2="330" stroke="currentColor" stroke-width="2"/>
  <rect x="140" y="${y(7)}" width="52" height="${7 * 16}" fill="#d3392b"/>
  <line x1="138" y1="${y(7)}" x2="58" y2="${y(7)}" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="6 4" marker-end="url(#bcp-tip)"/>
  <text x="166" y="350" text-anchor="middle">${L('apples', 'apel')}</text>
  <text x="244" y="212" class="b">7</text>
  <text x="244" y="235">${L('halfway between', 'di tengah-tengah')}</text><text x="244" y="256">${L('6 and 8', 'antara 6 dan 8')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Sort first, then count. Tally marks in groups of five are quick to count.',
        'A picture graph needs a key. Number of things = pictures × what one picture means.',
        'On a bar chart, first find out how big one step of the scale is. Then read the top of the bar.',
        'A picture graph and a bar chart can show the same data. They only look different.',
        'The scale of a bar chart should start at 0, so that heights can be compared.',
        '“How many more” means the difference between two numbers.',
      ],
      id: [
        'Pilah dulu, lalu hitung. Turus dalam kelompok lima cepat dihitung.',
        'Diagram gambar memerlukan keterangan. Banyak benda = banyak gambar × arti satu gambar.',
        'Pada diagram batang, cari dulu berapa besar satu langkah skalanya. Lalu baca ujung batangnya.',
        'Diagram gambar dan diagram batang dapat menunjukkan data yang sama. Hanya tampilannya yang berbeda.',
        'Skala diagram batang sebaiknya mulai dari 0 supaya tinggi batang dapat dibandingkan.',
        '“Selisih” berarti beda antara dua bilangan.',
      ],
    },
    vocabulary: {
      en: [
        ['Data', 'Facts or numbers that we collect, such as how many fruits of each kind there are.'],
        ['Tally marks', 'Strokes for counting. Every fifth stroke goes across the four before it.'],
        ['Picture graph', 'A graph with small pictures. It is also called a pictogram.'],
        ['Key', 'The note that says how many things one picture stands for.'],
        ['Bar chart', 'A graph with bars. The taller the bar, the more things.'],
        ['Scale', 'The numbers along the side of a bar chart, with equal steps between them.'],
      ],
      id: [
        ['Data', 'Keterangan atau bilangan yang kita kumpulkan, misalnya banyaknya buah tiap jenis.'],
        ['Turus', 'Garis-garis untuk menghitung. Setiap garis kelima ditarik menyilang empat garis sebelumnya.'],
        ['Diagram gambar', 'Diagram dengan gambar kecil. Nama lainnya piktogram.'],
        ['Keterangan', 'Tulisan yang menyebutkan berapa benda yang diwakili satu gambar.'],
        ['Diagram batang', 'Diagram dengan batang. Makin tinggi batangnya, makin banyak bendanya.'],
        ['Skala', 'Bilangan-bilangan di sisi diagram batang, dengan langkah yang sama besar.'],
      ],
    },
    misconceptions: {
      en: [
        ['“There are three and a half pictures, so there are three and a half apples.”', 'Look at the key first. If 1 picture means 2 apples, three and a half pictures are 7 apples.'],
        ['“The bar ends one line above 6, so it is 7.”', 'One line is not always 1. On a scale with 0, 2, 4, 6 the next line above 6 is 8.'],
        ['“How many more oranges than apples? 12.”', 'That is how many oranges there are. “How many more” is the difference: 12 − 7 = 5.'],
        ['“This bar is three times as tall, so it is three times as many.”', 'That is true only if the scale starts at 0. Look at the lowest number of the scale.'],
      ],
      id: [
        ['“Ada tiga setengah gambar, jadi ada tiga setengah apel.”', 'Lihat dulu keterangannya. Jika 1 gambar berarti 2 apel, tiga setengah gambar berarti 7 apel.'],
        ['“Batangnya berakhir satu garis di atas 6, jadi 7.”', 'Satu garis tidak selalu berarti 1. Pada skala 0, 2, 4, 6, garis berikutnya di atas 6 adalah 8.'],
        ['“Berapa selisih banyak jeruk dan apel? 12.”', 'Itu banyak jeruknya. Selisih dicari dengan mengurangkan: 12 − 7 = 5.'],
        ['“Batang ini tiga kali setinggi yang itu, jadi banyaknya juga tiga kali.”', 'Itu hanya benar jika skalanya mulai dari 0. Lihat bilangan paling bawah pada skala.'],
      ],
    },
    realWorld: {
      en: [
        'A shopkeeper counts what was sold this week and sees in a bar chart what to order.',
        'A class counts sunny and rainy days for a month and shows them in a picture graph.',
        'Newspapers and television use bar charts. Some of them start the scale above 0, so look at the lowest number.',
        'A map or an information board often has a key too. It says what each small picture means.',
      ],
      id: [
        'Pemilik toko menghitung barang yang terjual minggu ini dan melihat pada diagram batang apa yang perlu dipesan.',
        'Satu kelas menghitung hari cerah dan hari hujan selama sebulan, lalu menampilkannya pada diagram gambar.',
        'Koran dan televisi memakai diagram batang. Kadang skalanya tidak mulai dari 0, jadi lihatlah bilangan paling bawahnya.',
        'Peta atau papan informasi juga sering mempunyai keterangan yang menyebutkan arti setiap gambar kecil.',
      ],
    },
    questions: {
      en: [
        { q: 'You count birds and write two groups of five strokes and three more. How many birds is that?', a: '13. Two groups of five are 10, and 3 more make 13.' },
        { q: 'A friend shows you a picture graph without a key. Why can you not say how many things there are?', a: 'You do not know what one picture stands for. It may be 1, 2, 10 or another number.' },
        { q: 'You want to show 40 children in one row of a picture graph. Would you let 1 picture mean 1 child?', a: 'No, 40 pictures do not fit well and are hard to count. If 1 picture means 5 children, 8 pictures are enough. With 10 children it takes only 4.' },
      ],
      id: [
        { q: 'Kamu menghitung burung dan menulis dua kelompok lima garis dan tiga garis lagi. Berapa banyak burungnya?', a: '13. Dua kelompok lima adalah 10, ditambah 3 menjadi 13.' },
        { q: 'Seorang teman menunjukkan diagram gambar tanpa keterangan. Mengapa kamu tidak dapat menyebutkan banyak bendanya?', a: 'Kamu tidak tahu berapa benda yang diwakili satu gambar. Bisa 1, 2, 10, atau bilangan lain.' },
        { q: 'Kamu ingin menampilkan 40 anak dalam satu baris diagram gambar. Apakah kamu memilih 1 gambar berarti 1 anak?', a: 'Tidak. 40 gambar tidak cukup tempatnya dan sulit dihitung. Jika 1 gambar berarti 5 anak, cukup 8 gambar. Jika berarti 10 anak, cukup 4 gambar.' },
      ],
    },
    quiz: {
      en: [
        {
          q: 'In a picture graph 1 picture means 2 eggs. One row has 4 pictures and half a picture. How many eggs is that?',
          options: [
            { text: '4 and a half', why: 'You counted the pictures. Each picture means 2 eggs.' },
            { text: '8', why: 'The 4 whole pictures are 8 eggs. The half picture is still missing.' },
            { text: '9', right: true, why: '4 pictures are 8 eggs, and half a picture is 1 egg more.' },
            { text: '10', why: 'You counted the half picture as a whole one.' },
          ],
        },
        {
          q: 'Press Start again and sort the whole crate. How many more oranges than apples are there?',
          options: [
            { text: '5', right: true, why: 'There are 12 oranges and 7 apples. 12 − 7 = 5.' },
            { text: '12', why: 'That is how many oranges there are. Take away the apples.' },
            { text: '19', why: 'You added oranges and apples. “How many more” means the difference.' },
          ],
        },
        {
          q: 'A bar chart shows how many books were lent. The scale says 0, 10, 20, 30. The bar for Monday ends halfway between 20 and 30. How many books is that?',
          options: [
            { text: '20', why: '20 is the number below the top of the bar. The bar goes on.' },
            { text: '21', why: 'One step on this scale means 10, not 1. Half a step means 5.' },
            { text: '30', why: '30 is the number above the top of the bar. The bar does not reach it.' },
            { text: '25', right: true, why: 'One step means 10, so half a step means 5. 20 + 5 = 25.' },
          ],
        },
        {
          q: 'A poster compares two bicycles: A goes 22 km in an hour, B goes 21 km. The scale starts at 20, and bar A is twice as tall as bar B. What is true?',
          options: [
            { text: 'A goes twice as far as B in an hour.', why: 'The bars look like that because the part from 0 to 20 is missing.' },
            { text: 'A goes 1 km farther than B in an hour.', right: true, why: '22 − 21 = 1. The numbers on the scale count, not the look of the bars.' },
            { text: 'Nobody can tell without a scale that starts at 0.', why: 'You can still read the numbers beside the bars: 22 and 21. Only the heights mislead you.' },
          ],
        },
      ],
      id: [
        {
          q: 'Pada sebuah diagram gambar, 1 gambar berarti 2 telur. Satu baris berisi 4 gambar dan setengah gambar. Berapa banyak telurnya?',
          options: [
            { text: '4 setengah', why: 'Kamu menghitung gambarnya. Tiap gambar berarti 2 telur.' },
            { text: '8', why: '4 gambar utuh berarti 8 telur. Setengah gambarnya belum dihitung.' },
            { text: '9', right: true, why: '4 gambar berarti 8 telur, dan setengah gambar berarti 1 telur lagi.' },
            { text: '10', why: 'Kamu menghitung setengah gambar sebagai satu gambar utuh.' },
          ],
        },
        {
          q: 'Tekan Mulai lagi dan pilah seluruh isi peti. Berapa selisih banyak jeruk dan apel?',
          options: [
            { text: '5', right: true, why: 'Ada 12 jeruk dan 7 apel. 12 − 7 = 5.' },
            { text: '12', why: 'Itu banyak jeruknya. Kurangi dengan banyak apel.' },
            { text: '19', why: 'Kamu menjumlahkan jeruk dan apel. Selisih dicari dengan mengurangkan.' },
          ],
        },
        {
          q: 'Sebuah diagram batang menunjukkan banyak buku yang dipinjam. Skalanya 0, 10, 20, 30. Batang hari Senin berakhir di tengah-tengah antara 20 dan 30. Berapa banyak bukunya?',
          options: [
            { text: '20', why: '20 adalah bilangan di bawah ujung batang. Batangnya masih naik.' },
            { text: '21', why: 'Satu langkah pada skala ini berarti 10, bukan 1. Setengah langkah berarti 5.' },
            { text: '30', why: '30 adalah bilangan di atas ujung batang. Batangnya tidak sampai ke sana.' },
            { text: '25', right: true, why: 'Satu langkah berarti 10, jadi setengah langkah berarti 5. 20 + 5 = 25.' },
          ],
        },
        {
          q: 'Sebuah poster membandingkan dua sepeda: A menempuh 22 km dalam satu jam, B menempuh 21 km. Skalanya mulai dari 20, dan batang A dua kali setinggi batang B. Mana yang benar?',
          options: [
            { text: 'Dalam satu jam A menempuh jarak dua kali jarak B.', why: 'Batangnya tampak begitu karena bagian dari 0 sampai 20 tidak digambar.' },
            { text: 'Dalam satu jam A menempuh 1 km lebih jauh daripada B.', right: true, why: '22 − 21 = 1. Yang penting bilangan pada skala, bukan tampilan batangnya.' },
            { text: 'Tidak ada yang tahu kalau skalanya tidak mulai dari 0.', why: 'Kamu tetap dapat membaca bilangannya: 22 dan 21. Hanya tinggi batangnya yang menyesatkan.' },
          ],
        },
      ],
    },
    teacher: {
      en: {
        goal: 'Students can read the same data from a picture graph with a key and from a bar chart, also between two numbers of the scale.',
        time: '40 minutes: 5 to predict, 10 to sort and count, 15 for the lab, 10 for the tasks. For grades 1 and 2, sorting, tally marks and “1 picture means 1” are enough.',
        before: [
          'Put a handful of mixed buttons or bottle caps on the table. Ask: “How many of each kind?” Let students say why sorting helps.',
          'Let everyone write down the prediction about the orange row before the key is changed.',
        ],
        during: [
          'Let students sort the first crate by hand, fruit by fruit, so that they see one tap change all three pictures.',
          'Ask before each reading: “How much is one step on this scale?”',
          'Keep “Show the numbers” switched off. Students read first, then check with the tally marks.',
          '“Ask me a question” gives reading practice. Every wrong answer says what went wrong. “Another crate” brings new numbers.',
        ],
        after: [
          'Do a survey in your class: choose “My class” in the list and add one answer at a time.',
          'Let groups draw the same data on paper once with 1 picture = 1 and once with 1 picture = 2. Compare them.',
        ],
        answers: [
          'First crate: 7 apples, 4 bananas, 12 oranges, 6 mangoes, together 29.',
          'Prediction: the orange row gets shorter, from 12 pictures to 6 and to 3. The bar stays at 12.',
          'Lab: orange 12, 6 and 3 pictures with key 1, 2 and 4. Mango 1½, 3 and 6 pictures with key 4, 2 and 1. Apple 7 pictures with key 1 and 3½ with key 2, where the half means 1 apple. Pictures × key is always the number of fruits.',
          'Task 1: the apple bar ends halfway between 6 and 8, so there are 7 apples.',
          'Task 2: 2 mangoes. One and a half pictures are 4 + 2 = 6.',
          'Task 3: the orange bar looks 3 times as tall (9 steps against 3). Really there are twice as many: 12 against 6.',
          'With 1 picture = 4 the apple row ends with three quarters of a picture. That is hard to read, and a good reason to choose another key.',
          'Second crate: 5, 10, 3, 8. Third crate: 9, 6, 2, 11 (apples, bananas, oranges, mangoes).',
        ],
        listen: '“It is one line above 6, so 7.” Ask the student to read the numbers on the scale aloud, 0, 2, 4, 6, 8, and then to point to 7.',
        oneDevice: 'Show the crate on the projector. Students come up one by one and tap a fruit, while the others draw tally marks on paper. Then set the scale to “every 2” and let everyone show the number of apples with their fingers.',
      },
      id: {
        goal: 'Siswa dapat membaca data yang sama dari diagram gambar dengan keterangan dan dari diagram batang, juga di antara dua bilangan pada skala.',
        time: '40 menit: 5 untuk prediksi, 10 untuk memilah dan menghitung, 15 untuk lab, 10 untuk tugas. Untuk kelas 1 dan 2, memilah, turus, dan “1 gambar berarti 1” sudah cukup.',
        before: [
          'Letakkan segenggam kancing atau tutup botol yang tercampur di meja. Tanyakan: “Ada berapa tiap jenisnya?” Minta siswa menjelaskan mengapa memilah itu membantu.',
          'Minta semua siswa menulis prediksi tentang baris jeruk sebelum keterangannya diubah.',
        ],
        during: [
          'Minta siswa memilah peti pertama satu per satu supaya mereka melihat bahwa satu ketukan mengubah ketiga gambar.',
          'Tanyakan sebelum setiap pembacaan: “Berapa besar satu langkah pada skala ini?”',
          'Biarkan “Tampilkan bilangannya” tidak dicentang. Siswa membaca dulu, lalu memeriksa dengan turus.',
          '“Beri aku pertanyaan” melatih siswa membaca diagram. Setiap jawaban yang salah diberi penjelasan. “Peti lain” memberi bilangan baru.',
        ],
        after: [
          'Lakukan survei di kelas: pilih “Kelasku” pada daftar dan tambahkan jawaban satu per satu.',
          'Minta kelompok menggambar data yang sama di kertas, sekali dengan 1 gambar = 1 dan sekali dengan 1 gambar = 2. Lalu bandingkan.',
        ],
        answers: [
          'Peti pertama: 7 apel, 4 pisang, 12 jeruk, 6 mangga, semuanya 29.',
          'Prediksi: baris jeruk memendek, dari 12 gambar menjadi 6 lalu 3. Batangnya tetap di 12.',
          'Lab: jeruk 12, 6, dan 3 gambar dengan keterangan 1, 2, dan 4. Mangga 1½, 3, dan 6 gambar dengan keterangan 4, 2, dan 1. Apel 7 gambar dengan keterangan 1 dan 3½ gambar dengan keterangan 2. Setengah gambar itu berarti 1 apel. Banyak gambar × keterangan selalu sama dengan banyak buah.',
          'Tugas 1: batang apel berakhir di tengah-tengah antara 6 dan 8, jadi ada 7 apel.',
          'Tugas 2: 2 mangga. Satu setengah gambar berarti 4 + 2 = 6.',
          'Tugas 3: batang jeruk tampak 3 kali setinggi batang mangga (9 langkah dan 3 langkah). Sebenarnya hanya 2 kali: 12 dan 6.',
          'Dengan 1 gambar = 4, baris apel berakhir dengan tiga perempat gambar. Itu sulit dibaca, dan menjadi alasan yang baik untuk memilih keterangan lain.',
          'Peti kedua: 5, 10, 3, 8. Peti ketiga: 9, 6, 2, 11 (apel, pisang, jeruk, mangga).',
        ],
        listen: '“Satu garis di atas 6, jadi 7.” Minta siswa membaca bilangan pada skala dengan suara keras, 0, 2, 4, 6, 8, lalu menunjuk tempat 7.',
        oneDevice: 'Tampilkan peti di proyektor. Siswa maju satu per satu dan mengetuk satu buah, sementara yang lain menulis turus di kertas. Lalu atur skala ke “setiap 2” dan minta semua siswa menunjukkan banyak apel dengan jari.',
      },
    },
  },
};
