// Long-form text for the Area and Perimeter sim (grades 4-6).
export default {
  objectives: {
    en: [
      'Find the area of a rectangle by counting squares and by multiplying, and give it in m² or cm².',
      'Find the perimeter as the length once around the edge, and give it in m or cm.',
      'Compare shapes and say what area and perimeter have to do with each other.',
    ],
    id: [
      'Menentukan luas persegi panjang dengan menghitung persegi dan dengan perkalian, lalu menuliskannya dalam m² atau cm².',
      'Menentukan keliling sebagai panjang satu putaran di tepi, lalu menuliskannya dalam m atau cm.',
      'Membandingkan bangun dan menjelaskan hubungan antara luas dan keliling.',
    ],
  },
  tryThis: {
    en: [
      'Make a rectangle 7 m long and 2 m wide. How many squares are inside, and how many metres long is the fence? Write down both numbers first. Then press the two buttons. Were you right?',
      'Make a rectangle 6 m long and 5 m wide. Switch on "Mark the squares at the edge". How many are there? Walk along the edge. Why is the fence longer than this number?',
      'Choose the L-shape, 8 m long and 6 m wide. Cut out a bigger and bigger corner. What happens to the area, and what happens to the perimeter?',
    ],
    id: [
      'Buat persegi panjang dengan panjang 7 m dan lebar 2 m. Berapa persegi di dalamnya, dan berapa meter panjang pagarnya? Tulis dulu kedua angkanya. Lalu tekan kedua tombol. Apakah kamu benar?',
      'Buat persegi panjang dengan panjang 6 m dan lebar 5 m. Nyalakan "Tandai persegi di tepi". Ada berapa? Berjalanlah di tepinya. Mengapa pagarnya lebih panjang daripada angka itu?',
      'Pilih bentuk L, panjang 8 m dan lebar 6 m. Potong sudutnya makin besar. Apa yang terjadi pada luasnya, dan apa yang terjadi pada kelilingnya?',
    ],
  },

  learn: {
    background: {
      en: [
        'Area says how much space a flat shape covers. We measure it with squares. A square that is 1 m long and 1 m wide has an area of 1 square metre, written 1 m². A square of 1 cm by 1 cm has an area of 1 cm². The little 2 reminds you of the two directions, length and width.',
        'In a rectangle the squares stand in equal rows. With 3 rows of 7 squares there are 3 × 7 = 21 squares. So you do not have to count them one by one: area = length × width.',
        'Perimeter is the length of the edge, once around the shape. It is a length, so we measure it in m or cm, like a fence or a ribbon. In a rectangle the opposite sides are equally long. For 7 m by 3 m you get 7 + 3 + 7 + 3 = 20 m, or 2 × (7 + 3) = 20 m. Do not count the squares at the edge when you want the perimeter. A square in a corner has two sides at the edge, so you walk past it for 2 m, but you would count it only once.',
        'An L-shape can be divided into two rectangles. Work out both areas and add them. For the perimeter add all six sides. A triangle with a square corner is half of a rectangle, so its area is half of length × width. Its slanted side is mostly not a whole number; the simulation rounds it to one decimal and writes ≈ (about).',
        'In the picture you look at the garden or the mosaic from straight above. All squares are equally large, but the gardener and the ant are drawn larger than they really are.',
      ],
      id: [
        'Luas menyatakan seberapa besar daerah yang ditutupi bangun datar. Kita mengukurnya dengan persegi. Persegi dengan panjang 1 m dan lebar 1 m luasnya 1 meter persegi, ditulis 1 m². Persegi 1 cm kali 1 cm luasnya 1 cm². Angka 2 kecil itu mengingatkan pada dua arah, yaitu panjang dan lebar.',
        'Di dalam persegi panjang, persegi-persegi itu tersusun dalam baris yang sama banyak. Dengan 3 baris berisi 7 persegi, ada 3 × 7 = 21 persegi. Jadi, kamu tidak perlu menghitungnya satu per satu: luas = panjang × lebar.',
        'Keliling adalah panjang tepi, satu putaran mengitari bangun. Keliling adalah panjang, jadi kita mengukurnya dalam m atau cm, seperti pagar atau pita. Pada persegi panjang, sisi yang berhadapan sama panjang. Untuk 7 m kali 3 m, kelilingnya 7 + 3 + 7 + 3 = 20 m, atau 2 × (7 + 3) = 20 m. Jangan menghitung persegi di tepi kalau kamu mencari keliling. Persegi di sudut punya dua sisi di tepi, jadi kamu melewatinya sejauh 2 m, tetapi kamu hanya akan menghitungnya satu kali.',
        'Bentuk L bisa dibagi menjadi dua persegi panjang. Hitung kedua luasnya, lalu jumlahkan. Untuk kelilingnya, jumlahkan keenam sisinya. Segitiga siku-siku adalah setengah persegi panjang, jadi luasnya setengah dari panjang × lebar. Sisi miringnya biasanya bukan bilangan bulat; simulasi membulatkannya menjadi satu angka di belakang koma dan menulis ≈ (kira-kira).',
        'Di gambar, kamu melihat kebun atau mozaik tepat dari atas. Semua persegi sama besar, tetapi tukang kebun dan semutnya digambar lebih besar daripada ukuran sebenarnya.',
      ],
    },
    figure: {
      caption: {
        en: 'Left: the area is counted in squares. Right: the perimeter is counted along the edge. The purple square in the corner is one square, but it has two sides at the edge.',
        id: 'Kiri: luas dihitung dengan persegi. Kanan: keliling dihitung di sepanjang tepi. Persegi ungu di sudut hanya satu persegi, tetapi dua sisinya ada di tepi.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en), s = 40, l = 12, x = 192, y = 50;
        const cells = (x0, y0, numbers) => Array.from({ length: 6 }, (_, i) => `<rect x="${x0 + (i % 3) * s}" y="${y0 + Math.floor(i / 3) * s}" width="${s}" height="${s}" fill="${!numbers && i === 2 ? '#a855f7' : '#22c55e'}" fill-opacity="${numbers ? 0.35 : i === 2 ? 0.45 : 0.12}" stroke="currentColor" stroke-opacity=".45"/>${numbers ? `<text x="${x0 + (i % 3) * s + s / 2}" y="${y0 + Math.floor(i / 3) * s + s / 2 + 5}" class="n">${i + 1}</text>` : ''}`).join('');
        const edge = [[0.5, -0.24], [1.5, -0.24], [2.5, -0.24], [3.27, 0.5], [3.27, 1.5], [2.5, 2.43], [1.5, 2.43], [0.5, 2.43], [-0.3, 1.5], [-0.3, 0.5]];
        return `
<svg viewBox="0 0 336 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('A rectangle of 3 by 2 squares: 6 squares inside, 10 unit lengths around it', 'Persegi panjang 3 kali 2 persegi: 6 persegi di dalam, 10 satuan panjang di sekelilingnya')}">
  <style>text{font:14.5px system-ui,sans-serif;fill:currentColor;text-anchor:middle}.n{font-weight:700}.b{font-weight:700;font-size:15.5px}</style>
  ${cells(l, y, true)}
  <text x="${l + 60}" y="20" class="b">${L('Area', 'Luas')}</text>
  <text x="${l + 60}" y="${y + 2 * s + 38}">${L('6 squares: 6 m²', '6 persegi: 6 m²')}</text>
  <text x="${l + 60}" y="${y + 2 * s + 62}">3 × 2 = 6</text>
  ${cells(x, y, false)}
  <rect x="${x}" y="${y}" width="${3 * s}" height="${2 * s}" fill="none" stroke="#ea580c" stroke-width="4"/>
  ${Array.from({ length: 4 }, (_, i) => [0, 2].map((r) => `<circle cx="${x + i * s}" cy="${y + r * s}" r="4" fill="#ea580c"/>`).join('')).join('')}<circle cx="${x}" cy="${y + s}" r="4" fill="#ea580c"/><circle cx="${x + 3 * s}" cy="${y + s}" r="4" fill="#ea580c"/>
  ${edge.map(([a, b], i) => `<text x="${x + a * s}" y="${y + b * s + (b > 0 && b < 2 ? 5 : 0)}" class="n" style="fill:#ea580c">${i + 1}</text>`).join('')}
  <text x="${x + 60}" y="20" class="b">${L('Perimeter', 'Keliling')}</text>
  <text x="${x + 60}" y="${y + 2 * s + 44}">${L('10 lengths: 10 m', '10 ruas: 10 m')}</text>
  <text x="${x + 60}" y="${y + 2 * s + 68}">3 + 2 + 3 + 2 = 10</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Area is the space inside. We count it in squares: m² or cm².',
        'Perimeter is the length once around the edge. We measure it in lengths: m or cm.',
        'Rectangle: area = length × width, perimeter = 2 × (length + width).',
        'Shapes with the same area can have different perimeters, and shapes with the same perimeter can have different areas.',
        'Compare rectangles with the same area: the longer and thinner one is, the longer its edge. The square has the shortest edge.',
      ],
      id: [
        'Luas adalah daerah di dalam bangun. Kita menghitungnya dengan persegi: m² atau cm².',
        'Keliling adalah panjang satu putaran di tepi. Kita mengukurnya dengan satuan panjang: m atau cm.',
        'Persegi panjang: luas = panjang × lebar, keliling = 2 × (panjang + lebar).',
        'Bangun yang luasnya sama bisa berbeda kelilingnya, dan bangun yang kelilingnya sama bisa berbeda luasnya.',
        'Bandingkan persegi panjang yang luasnya sama: makin panjang dan sempit bangunnya, makin panjang tepinya. Persegi punya tepi terpendek.',
      ],
    },
    vocabulary: {
      en: [
        ['Area', 'The space that a flat shape covers, counted in squares.'],
        ['Perimeter', 'The length of the edge, once around the shape.'],
        ['Square metre (m²)', 'A square that is 1 m long and 1 m wide.'],
        ['Square centimetre (cm²)', 'A square that is 1 cm long and 1 cm wide. About as large as a fingernail.'],
        ['Rectangle', 'A shape with four straight sides and four square corners. A square is a rectangle too: all its sides are equally long.'],
        ['L-shape', 'A rectangle with one corner cut out. It has six sides.'],
        ['Mosaic', 'A picture or pattern made of many small tiles.'],
      ],
      id: [
        ['Luas', 'Daerah yang ditutupi bangun datar, dihitung dengan persegi.'],
        ['Keliling', 'Panjang tepi, satu putaran mengitari bangun.'],
        ['Meter persegi (m²)', 'Persegi dengan panjang 1 m dan lebar 1 m.'],
        ['Sentimeter persegi (cm²)', 'Persegi dengan panjang 1 cm dan lebar 1 cm. Kira-kira sebesar kuku jari.'],
        ['Persegi panjang', 'Bangun dengan empat sisi lurus dan empat sudut siku-siku. Persegi juga termasuk persegi panjang: semua sisinya sama panjang.'],
        ['Bentuk L', 'Persegi panjang yang satu sudutnya dipotong. Sisinya ada enam.'],
        ['Mozaik', 'Gambar atau pola dari banyak ubin kecil.'],
      ],
    },
    misconceptions: {
      en: [
        ['For the perimeter I count the squares at the edge.', 'Then you get too few. A square in a corner has two sides at the edge, but you count it only once. Count the lengths along the edge, not the squares.'],
        ['If two shapes have the same area, they have the same perimeter.', 'Not always. 9 m by 2 m and 6 m by 3 m both have 18 m². The edges are 22 m and 18 m long.'],
        ['If I cut a corner out of a rectangle, the perimeter gets shorter.', 'The area gets smaller. The perimeter stays the same if the piece you cut out is a rectangle: the two new sides are as long as the two that are gone.'],
        ['The perimeter of a garden is 20 m².', 'm² is for squares, so for the area. A perimeter is a length: 20 m.'],
      ],
      id: [
        ['Untuk mencari keliling, aku menghitung persegi di tepi.', 'Hasilnya jadi terlalu kecil. Persegi di sudut punya dua sisi di tepi, tetapi kamu hanya menghitungnya satu kali. Hitung panjang tepinya, bukan perseginya.'],
        ['Jika dua bangun luasnya sama, kelilingnya juga sama.', 'Tidak selalu. 9 m kali 2 m dan 6 m kali 3 m sama-sama 18 m². Panjang tepinya 22 m dan 18 m.'],
        ['Jika satu sudut persegi panjang dipotong, kelilingnya menjadi lebih pendek.', 'Luasnya mengecil. Kelilingnya tetap sama jika potongannya berbentuk persegi panjang: dua sisi yang baru sama panjang dengan dua sisi yang hilang.'],
        ['Keliling kebun itu 20 m².', 'm² dipakai untuk persegi, jadi untuk luas. Keliling adalah panjang: 20 m.'],
      ],
    },
    realWorld: {
      en: [
        'You need the area when you want to cover something: tiles for a floor, paint for a wall, seedlings for a garden bed.',
        'You need the perimeter when you want to go around something: a fence, a picture frame, lace around a tablecloth.',
        'The size of a rice field is its area. The narrow bank around it, the pematang, runs along its perimeter.',
        'In the schoolyard, draw 1 m² with chalk and a ruler: how many children can stand inside?',
      ],
      id: [
        'Kamu membutuhkan luas jika ingin menutupi sesuatu: ubin untuk lantai, cat untuk dinding, bibit untuk bedengan.',
        'Kamu membutuhkan keliling jika ingin mengitari sesuatu: pagar, bingkai foto, renda di tepi taplak meja.',
        'Ukuran sawah adalah luasnya. Pematang di sekelilingnya mengikuti kelilingnya.',
        'Di halaman sekolah, gambarlah 1 m² dengan kapur dan penggaris: berapa anak yang muat berdiri di dalamnya?',
      ],
    },
    questions: {
      en: [
        { q: 'A classroom is 9 m long and 7 m wide. How many tiles of 1 m² cover the floor? How long is a ribbon once around the room?', a: 'Area: 9 × 7 = 63, so 63 tiles. Perimeter: 9 + 7 + 9 + 7 = 32 m of ribbon.' },
        { q: 'A rectangle has the area 24 m². How long can its edge be? Find two answers.', a: 'For example 6 m by 4 m: 20 m. 8 m by 3 m: 22 m. 12 m by 2 m: 28 m. The area alone does not tell you the perimeter.' },
        { q: 'How many squares of 1 cm² fit into 1 m²?', a: '1 m is 100 cm. So there are 100 rows of 100 squares: 100 × 100 = 10,000. 1 m² = 10,000 cm².' },
      ],
      id: [
        { q: 'Panjang ruang kelas 9 m dan lebarnya 7 m. Berapa ubin 1 m² yang menutupi lantainya? Berapa panjang pita untuk satu putaran di ruang itu?', a: 'Luas: 9 × 7 = 63, jadi 63 ubin. Keliling: 9 + 7 + 9 + 7 = 32 m pita.' },
        { q: 'Luas sebuah persegi panjang 24 m². Berapa panjang tepinya? Temukan dua jawaban.', a: 'Misalnya 6 m kali 4 m: 20 m. 8 m kali 3 m: 22 m. 12 m kali 2 m: 28 m. Dari luasnya saja kamu belum tahu kelilingnya.' },
        { q: 'Berapa persegi 1 cm² yang muat di dalam 1 m²?', a: '1 m sama dengan 100 cm. Jadi, ada 100 baris berisi 100 persegi: 100 × 100 = 10.000. 1 m² = 10.000 cm².' },
      ],
    },
    quiz: {
      en: [
        { q: 'Mother wants to sew lace around the edge of a tablecloth. What does she have to know?', options: [
          { text: 'The area of the tablecloth, in cm²', why: 'The area tells how much table the cloth covers. The lace only runs along the edge.' },
          { text: 'The perimeter of the tablecloth, in cm', why: 'Right. The lace goes once around the edge, and that is a length.', right: true },
          { text: 'Only the length of the longest side', why: 'The lace goes along all the sides, not only one.' },
        ] },
        { q: 'Make an L-shape in the simulation: 7 m long, 5 m wide, with 3 m by 2 m cut out. How long is the fence?', options: [
          { text: '29 m', why: '29 is the number of squares inside: the area is 29 m².' },
          { text: '19 m', why: 'You forgot the two sides at the corner that was cut out: 3 m and 2 m.' },
          { text: '24 m', why: 'Right. 4 + 2 + 3 + 3 + 7 + 5 = 24.', right: true },
          { text: '24 m²', why: 'The number is right, but a length is measured in m. m² is for the area.' },
        ] },
        { q: 'Dedi draws a rectangle of 5 by 4 squares, each 1 cm wide. He counts 14 squares at the edge and says: "The perimeter is 14 cm." What do you tell him?', options: [
          { text: 'It is 18 cm. The four corner squares have two sides at the edge.', why: 'Right. 5 + 4 + 5 + 4 = 18, and that is 4 more than 14.', right: true },
          { text: 'It is right, he counted all the squares at the edge.', why: 'He did count the squares well. But the perimeter is a length, not a number of squares.' },
          { text: 'It is 20 cm, because 5 × 4 = 20.', why: '5 × 4 gives the area: 20 cm².' },
        ] },
        { q: 'Mr Budi has 20 m of fence for a chicken run. The chickens should get as much space as possible. Which rectangle does he choose?', options: [
          { text: '9 m by 1 m', why: 'It uses 20 m of fence, but it has only 9 m² of space.' },
          { text: '8 m by 2 m', why: 'It uses 20 m of fence and has 16 m². There is one with more.' },
          { text: 'It does not matter, the fence is always 20 m long.', why: 'The perimeter is the same, but the area is not.' },
          { text: '5 m by 5 m', why: 'Right. It uses 20 m of fence and has 25 m², the most of these.', right: true },
        ] },
      ],
      id: [
        { q: 'Ibu ingin menjahit renda di tepi taplak meja. Apa yang harus Ibu ketahui?', options: [
          { text: 'Luas taplak meja, dalam cm²', why: 'Luas menunjukkan seberapa besar meja yang tertutup. Renda hanya dipasang di tepinya.' },
          { text: 'Keliling taplak meja, dalam cm', why: 'Benar. Renda dipasang satu putaran di tepi, dan itu adalah panjang.', right: true },
          { text: 'Hanya panjang sisi yang terpanjang', why: 'Renda dipasang di semua sisi, bukan hanya di satu sisi.' },
        ] },
        { q: 'Buat bentuk L di simulasi: panjang 7 m, lebar 5 m, dengan potongan 3 m kali 2 m. Berapa panjang pagarnya?', options: [
          { text: '29 m', why: '29 adalah banyaknya persegi di dalam: luasnya 29 m².' },
          { text: '19 m', why: 'Kamu lupa dua sisi di sudut yang dipotong: 3 m dan 2 m.' },
          { text: '24 m', why: 'Benar. 4 + 2 + 3 + 3 + 7 + 5 = 24.', right: true },
          { text: '24 m²', why: 'Angkanya benar, tetapi panjang diukur dalam m. m² dipakai untuk luas.' },
        ] },
        { q: 'Dedi menggambar persegi panjang berisi 5 kali 4 persegi, masing-masing lebarnya 1 cm. Ia menghitung 14 persegi di tepi dan berkata: "Kelilingnya 14 cm." Apa yang kamu katakan kepadanya?', options: [
          { text: 'Kelilingnya 18 cm. Keempat persegi di sudut punya dua sisi di tepi.', why: 'Benar. 5 + 4 + 5 + 4 = 18, yaitu 4 lebih banyak daripada 14.', right: true },
          { text: 'Benar, ia sudah menghitung semua persegi di tepi.', why: 'Hitungan perseginya memang tepat. Tetapi keliling adalah panjang, bukan banyaknya persegi.' },
          { text: 'Kelilingnya 20 cm, karena 5 × 4 = 20.', why: '5 × 4 adalah luasnya: 20 cm².' },
        ] },
        { q: 'Pak Budi punya pagar 20 m untuk kandang ayam. Ayamnya harus mendapat tempat seluas mungkin. Persegi panjang mana yang ia pilih?', options: [
          { text: '9 m kali 1 m', why: 'Pagarnya 20 m, tetapi luasnya hanya 9 m².' },
          { text: '8 m kali 2 m', why: 'Pagarnya 20 m dan luasnya 16 m². Ada yang lebih luas.' },
          { text: 'Sama saja, pagarnya selalu 20 m.', why: 'Kelilingnya sama, tetapi luasnya tidak.' },
          { text: '5 m kali 5 m', why: 'Benar. Pagarnya 20 m dan luasnya 25 m², yang terluas di antara pilihan ini.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students keep area and perimeter apart, use the right unit for each, and show with their own measurements that one does not decide the other.',
        time: '35 minutes: 5 to start and predict, 20 for the lab, 10 to talk about the results. "Try this" 2 and 3 and the challenges fit into a second lesson of 35 minutes.',
        before: [
          'Lay a string around a book and put sticky notes on its cover. Ask: which of the two shows the edge, which the space? Do not name the words yet.',
          'Draw 1 m² on the floor with chalk, so that students know how large one square of the garden is.',
          'Let everybody write the prediction before the first measurement.',
        ],
        during: [
          'Ask again and again: "Are you counting squares or lengths?" Let students say the unit with every number.',
          'Let them predict both numbers before they press the buttons. The results stay hidden until they count.',
          'Who is ready early: choose the challenge "Same perimeter" and find all the rectangles.',
        ],
        after: [
          'Write the five gardens on the board and sort them, first by area, then by perimeter.',
          'Let students draw two rectangles with the same area on squared paper and mark the edge in colour.',
        ],
        answers: [
          'Prediction: no. Gardens of 12 m² need 14 m, 16 m or 26 m of fence in the lab.',
          'Lab: 4 by 3: 12 m², 14 m. 6 by 2: 12 m², 16 m. 12 by 1: 12 m², 26 m. 5 by 2: 10 m², 14 m. 6 by 1: 6 m², 14 m.',
          'Conclusion: the first three have the same area; 4 by 3, 5 by 2 and 6 by 1 have the same perimeter. 4 by 3 needs the least fence of the gardens with 12 m².',
          'Try this 1: 14 squares, 14 m², and 18 m of fence.',
          'Try this 2: 18 squares lie at the edge, the fence is 22 m long. The four corner squares have two sides at the fence, so there are 4 m more.',
          'Try this 3: the perimeter stays 28 m. The area gets smaller: 46 m² with 2 by 1 cut out, 40 m² with 4 by 2, 13 m² with 7 by 5.',
          'Challenge "Same area", rectangles that fit into the picture. 16: 8 by 2, 4 by 4. 24: 12 by 2, 8 by 3, 6 by 4. 18: 9 by 2, 6 by 3. 20: 10 by 2, 5 by 4. 36: 12 by 3, 9 by 4, 6 by 6. 12: 12 by 1, 6 by 2, 4 by 3. Longer ones such as 16 by 1 are right too, but they do not fit.',
          'Challenge "Same perimeter". 12: 5 by 1, 4 by 2, 3 by 3. 18: 8 by 1, 7 by 2, 6 by 3, 5 by 4. 20: 9 by 1, 8 by 2, 7 by 3, 6 by 4, 5 by 5. 14: 6 by 1, 5 by 2, 4 by 3. 16: 7 by 1, 6 by 2, 5 by 3, 4 by 4. An L-shape has the same perimeter as the rectangle it was cut from.',
        ],
        listen: '"The perimeter is 10, because there are 10 squares around." The student counts squares at the edge. Switch on "Mark the squares at the edge", go to a corner square together and ask: how many metres of fence belong to this square?',
        oneDevice: 'Show the garden on one screen. Half of the class calls out the area, the other half the perimeter, each with its unit. Then press the buttons. Swap the halves for the next garden.',
      },
      id: {
        goal: 'Siswa membedakan luas dan keliling, memakai satuan yang tepat untuk masing-masing, dan menunjukkan dengan pengukurannya sendiri bahwa yang satu tidak menentukan yang lain.',
        time: '35 menit: 5 menit pembuka dan prediksi, 20 menit lab, 10 menit membahas hasil. "Coba ini" 2 dan 3 serta tantangan bisa dilakukan pada pelajaran kedua selama 35 menit.',
        before: [
          'Lingkarkan tali di tepi buku dan tempelkan kertas catatan di sampulnya. Tanyakan: mana yang menunjukkan tepi, mana yang menunjukkan daerah di dalamnya? Jangan sebutkan istilahnya dulu.',
          'Gambarlah 1 m² di lantai dengan kapur, supaya siswa tahu seberapa besar satu persegi di kebun itu.',
          'Minta semua siswa menulis prediksi sebelum pengukuran pertama.',
        ],
        during: [
          'Tanyakan berulang kali: "Kamu menghitung persegi atau panjang?" Minta siswa menyebutkan satuan pada setiap angka.',
          'Minta siswa memperkirakan kedua angka sebelum menekan tombolnya. Hasilnya tersembunyi sampai mereka menghitung.',
          'Siswa yang selesai lebih dulu memilih tantangan "Keliling sama" dan mencari semua persegi panjangnya.',
        ],
        after: [
          'Tulis kelima kebun di papan tulis, lalu urutkan, mula-mula menurut luas, kemudian menurut keliling.',
          'Minta siswa menggambar dua persegi panjang yang luasnya sama di kertas berpetak, lalu mewarnai tepinya.',
        ],
        answers: [
          'Prediksi: tidak. Di lab, kebun 12 m² membutuhkan pagar 14 m, 16 m, atau 26 m.',
          'Lab: 4 kali 3: 12 m², 14 m. 6 kali 2: 12 m², 16 m. 12 kali 1: 12 m², 26 m. 5 kali 2: 10 m², 14 m. 6 kali 1: 6 m², 14 m.',
          'Kesimpulan: tiga kebun pertama luasnya sama; 4 kali 3, 5 kali 2, dan 6 kali 1 kelilingnya sama. Di antara kebun 12 m², 4 kali 3 paling sedikit membutuhkan pagar.',
          'Coba ini 1: 14 persegi, 14 m², dan pagar 18 m.',
          'Coba ini 2: 18 persegi terletak di tepi, panjang pagarnya 22 m. Keempat persegi di sudut punya dua sisi di pagar, jadi ada tambahan 4 m.',
          'Coba ini 3: kelilingnya tetap 28 m. Luasnya mengecil: 46 m² dengan potongan 2 kali 1, 40 m² dengan 4 kali 2, 13 m² dengan 7 kali 5.',
          'Tantangan "Luas sama", persegi panjang yang muat di gambar. 16: 8 kali 2, 4 kali 4. 24: 12 kali 2, 8 kali 3, 6 kali 4. 18: 9 kali 2, 6 kali 3. 20: 10 kali 2, 5 kali 4. 36: 12 kali 3, 9 kali 4, 6 kali 6. 12: 12 kali 1, 6 kali 2, 4 kali 3. Yang lebih panjang, misalnya 16 kali 1, juga benar, tetapi tidak muat.',
          'Tantangan "Keliling sama". 12: 5 kali 1, 4 kali 2, 3 kali 3. 18: 8 kali 1, 7 kali 2, 6 kali 3, 5 kali 4. 20: 9 kali 1, 8 kali 2, 7 kali 3, 6 kali 4, 5 kali 5. 14: 6 kali 1, 5 kali 2, 4 kali 3. 16: 7 kali 1, 6 kali 2, 5 kali 3, 4 kali 4. Keliling bentuk L sama dengan keliling persegi panjang asalnya.',
        ],
        listen: '"Kelilingnya 10, karena ada 10 persegi di sekelilingnya." Siswa ini menghitung persegi di tepi. Nyalakan "Tandai persegi di tepi", lihat persegi di sudut bersama-sama, lalu tanyakan: berapa meter pagar yang ada di persegi ini?',
        oneDevice: 'Tampilkan kebun di satu layar. Separuh kelas menyebutkan luasnya, separuh lagi kelilingnya, masing-masing dengan satuannya. Lalu tekan tombolnya. Untuk kebun berikutnya, kedua kelompok bertukar tugas.',
      },
    },
  },
};
