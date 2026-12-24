// Long-form text for the sim page aside, kept out of manifest.js so the home page does not download it.
export default {
  objectives: {
    en: [
      'Explain how a machine finds a name for a new fruit with the method “nearest example”.',
      'Test a machine in a fair way, with fruits that are not among its examples.',
      'Find out which examples help the machine and which lead it to wrong answers.',
    ],
    id: [
      'Menjelaskan cara mesin menemukan nama untuk buah baru dengan metode “contoh terdekat”.',
      'Menguji mesin dengan adil, memakai buah yang tidak ada di antara contohnya.',
      'Menyelidiki contoh mana yang membantu mesin dan contoh mana yang membuat jawabannya salah.',
    ],
  },
  tryThis: {
    en: [
      'Press Start again. Teach the machine one apple and one mango of your choice. Test all 10 new fruits. Tap a fruit marked ✗ and explain the wrong answer with the chart.',
      'Press set A, then 2 Test. Compare “Test its own examples” with “Test all 10 new fruits”. Which of the two tests tells you more about the machine? Why?',
      'Can the machine give all 10 new fruits the right name with only 2 examples? Search for such a pair. What is special about the two fruits?',
    ],
    id: [
      'Tekan Mulai lagi. Ajari mesin dengan satu apel dan satu mangga pilihanmu. Uji semua 10 buah baru. Ketuk buah bertanda ✗ dan jelaskan jawaban yang salah itu dengan diagram.',
      'Tekan set A, lalu 2 Uji. Bandingkan “Uji contohnya sendiri” dengan “Uji 10 buah baru”. Ujian mana yang lebih banyak memberi tahu tentang mesin ini? Mengapa?',
      'Bisakah mesin memberi nama yang benar pada semua 10 buah baru hanya dengan 2 contoh? Cari pasangan seperti itu. Apa yang istimewa dari kedua buah itu?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'You see at once that a fruit is an apple. The machine in this simulation has no picture of the fruit. It gets two numbers: the length in centimetres and a colour number from 0 (green) to 10 (red). A number that describes a thing in this way is called a feature.',
        'To teach the machine, you give it examples. An example is a fruit with its two numbers and a name that a person has chosen. The machine stores the examples and does nothing else with them. On the chart each example has its place: the length says how far to the right, the colour number says how high.',
        'Now comes a new fruit. The machine measures the straight distance from the new fruit to every example on the chart. It takes the example with the shortest distance and gives the same name. This method is called nearest neighbour. It is one of the simplest kinds of machine learning, which is a part of artificial intelligence (AI).',
        'People choose the features, the examples and the names. The machine only measures and compares. So when an answer is wrong, look at the examples first: which one was the nearest, and which example was missing?',
        'To find out how good a machine is, you test it with things that are not among its examples, and you count the right answers. The things in the test must be as different from each other as the things that the machine will meet later.',
      ],
      id: [
        'Kamu langsung tahu bahwa sebuah buah adalah apel. Mesin di simulasi ini tidak mendapat gambar buahnya. Mesin hanya mendapat dua angka: panjang dalam sentimeter dan nomor warna dari 0 (hijau) sampai 10 (merah). Angka yang menggambarkan suatu benda seperti ini disebut fitur atau ciri.',
        'Untuk mengajari mesin, kamu memberinya contoh. Sebuah contoh adalah buah dengan dua angkanya dan nama yang dipilih oleh manusia. Mesin menyimpan contoh-contoh itu, tidak lebih. Di diagram, setiap contoh punya tempat: panjang menentukan seberapa jauh ke kanan, nomor warna menentukan seberapa tinggi.',
        'Lalu datang buah baru. Mesin mengukur jarak lurus dari buah baru itu ke setiap contoh di diagram. Mesin mengambil contoh dengan jarak terpendek dan memberikan nama yang sama. Metode ini disebut tetangga terdekat. Ini salah satu bentuk paling sederhana dari pembelajaran mesin, bagian dari kecerdasan artifisial (KA, sering disebut juga AI).',
        'Manusialah yang memilih fitur, contoh, dan namanya. Mesin hanya mengukur dan membandingkan. Jadi, kalau jawabannya salah, periksa dulu contohnya: contoh mana yang terdekat, dan contoh apa yang tidak ada?',
        'Untuk mengetahui seberapa baik sebuah mesin, kita mengujinya dengan benda yang tidak ada di antara contohnya, lalu menghitung jawaban yang benar. Benda untuk ujian harus sama beragamnya dengan benda yang nanti akan dihadapi mesin.',
      ],
    },
    figure: {
      caption: {
        en: 'The method “nearest example”. The circle around the new fruit grows until it meets the first example. That is the nearest one, 2.5 squares away. The other two are 4.0 and 4.6 squares away. The new fruit gets the name of the nearest example: apple.',
        id: 'Metode “contoh terdekat”. Lingkaran di sekitar buah baru membesar sampai mengenai contoh pertama. Itulah contoh terdekat, sejauh 2,5 kotak. Dua contoh lainnya berjarak 4,0 dan 4,6 kotak. Buah baru mendapat nama contoh terdekat: apel.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en), dot = (v) => v.toFixed(1).replace('.', L('.', ','));
        // One square is 26 units; places are length (cm) and colour number, as in the sim.
        const u = 26, X = (cm) => 52 + (cm - 5) * u, Y = (c) => 20 + (10 - c) * u, bottom = Y(1.5), right = X(16);
        const fresh = [9, 6.5], ex = [[7, 8, 'apple', '#d9402a'], [13, 7, 'mango', '#f0861e'], [12, 3, 'mango', '#a3bd2e']];
        const far = (p) => Math.hypot(p[0] - fresh[0], p[1] - fresh[1]);
        const lines = Array.from({ length: 12 }, (_, i) => `M${X(5 + i)} 20V${bottom}`).join('') + Array.from({ length: 9 }, (_, i) => `M52 ${Y(10 - i)}H${right}`).join('');
        const name = { apple: L('apple', 'apel'), mango: L('mango', 'mangga') };
        const signs = ex.map(([cm, c, k, fill]) => {
          const x = X(cm), y = Y(c), d = dot(far([cm, c]));
          const shape = k === 'apple' ? `<path d="M${x} ${y - 9}v-5" stroke="#1f2937" stroke-width="2"/><circle cx="${x}" cy="${y}" r="9" fill="${fill}" stroke="#1f2937" stroke-width="1.8"/>` : `<ellipse cx="${x}" cy="${y}" rx="13" ry="7.5" transform="rotate(-28 ${x} ${y})" fill="${fill}" stroke="#1f2937" stroke-width="1.8"/>`;
          return `<line x1="${X(fresh[0])}" y1="${Y(fresh[1])}" x2="${x}" y2="${y}" stroke="${k === 'apple' ? '#1d4ed8' : '#64748b'}" stroke-width="${k === 'apple' ? 3 : 1.4}"${k === 'apple' ? '' : ' stroke-dasharray="4 4"'}/>${shape}<text class="b" x="${x + (k === 'apple' ? 26 : c > 5 ? 15 : 0)}" y="${k === 'apple' ? y - 24 : c > 5 ? y - 15 : y + 27}" text-anchor="${k === 'apple' ? 'end' : 'middle'}">${name[k]}: ${d}</text>`;
        }).join('');
        return `
<svg viewBox="0 0 360 292" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Chart with three examples and a new fruit. The nearest example is an apple.', 'Diagram dengan tiga contoh dan satu buah baru. Contoh terdekat adalah apel.')}">
  <style>.tc-fig text{font:15px system-ui,sans-serif;fill:#1f2937}.tc-fig .b{font-weight:700}</style>
  <g class="tc-fig">
  <rect x="0" y="0" width="360" height="292" rx="8" fill="#fffefb"/>
  <path d="${lines}" stroke="#94a3b8" stroke-opacity=".4" fill="none"/>
  <path d="M52 20V${bottom}H${right}" stroke="#334155" stroke-width="1.6" fill="none"/>
  <circle cx="${X(fresh[0])}" cy="${Y(fresh[1])}" r="${(far(ex[0]) * u).toFixed(1)}" fill="#1d4ed8" fill-opacity=".09" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="6 4"/>
  ${signs}
  <rect x="${X(fresh[0]) - 10}" y="${Y(fresh[1]) - 10}" width="20" height="20" rx="3" fill="#f5b52a" stroke="#1f2937" stroke-width="2"/>
  <text x="${X(fresh[0])}" y="${Y(fresh[1]) + 5}" text-anchor="middle" class="b">?</text>
  <text x="${X(fresh[0]) + 13}" y="${Y(fresh[1]) + 29}" text-anchor="end">${L('new fruit', 'buah baru')}</text>
  <text x="${(52 + right) / 2}" y="${bottom + 24}" text-anchor="middle">${L('length: short → long', 'panjang: pendek → panjang')}</text>
  <text transform="translate(30 ${(20 + bottom) / 2}) rotate(-90)" text-anchor="middle">${L('colour: green → red', 'warna: hijau → merah')}</text>
  </g>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'A machine gets numbers (features), not the thing itself.',
        'Examples with names are the only thing that this machine learns from.',
        'Nearest neighbour: a new thing gets the name of the example that is nearest on the chart.',
        'A fair test uses things that are not among the examples.',
        'People choose the examples. The answers can only be as good as that choice.',
      ],
      id: [
        'Mesin mendapat angka (fitur), bukan bendanya sendiri.',
        'Mesin ini hanya belajar dari contoh yang diberi nama.',
        'Tetangga terdekat: benda baru mendapat nama contoh yang paling dekat di diagram.',
        'Ujian yang adil memakai benda yang tidak ada di antara contohnya.',
        'Manusia yang memilih contohnya. Jawaban mesin hanya sebaik pilihan itu.',
      ],
    },
    vocabulary: {
      en: [
        ['Example', 'A fruit with its two numbers and the name that a person gave it. All examples together are called training data.'],
        ['Feature', 'A number that describes a thing, here the length and the colour number.'],
        ['Label', 'The name that a person gives to an example, here apple or mango.'],
        ['Nearest neighbour', 'The method of this machine: find the example with the shortest distance and use its name.'],
        ['Test data', 'Things that are not among the examples. They show how good the machine is with something new.'],
        ['Bias', 'The examples show only a part of what exists. For the rest the machine often gives wrong answers.'],
      ],
      id: [
        ['Contoh', 'Buah dengan dua angkanya dan nama yang diberikan manusia. Semua contoh bersama-sama disebut data latih.'],
        ['Fitur (ciri)', 'Angka yang menggambarkan suatu benda, di sini panjang dan nomor warna.'],
        ['Label', 'Nama yang diberikan manusia pada sebuah contoh, di sini apel atau mangga.'],
        ['Tetangga terdekat', 'Metode mesin ini: cari contoh dengan jarak terpendek, lalu pakai namanya.'],
        ['Data uji', 'Benda yang tidak ada di antara contohnya. Data uji menunjukkan seberapa baik mesin menghadapi hal baru.'],
        ['Bias', 'Contohnya hanya menunjukkan sebagian dari yang ada. Untuk bagian lainnya, jawaban mesin sering salah.'],
      ],
    },
    misconceptions: {
      en: [
        ['The machine knows what an apple is.', 'It has two numbers for each example and the name that you gave. Give an apple the name mango, and the machine stores that too. A tomato also gets one of the two names.'],
        ['More examples always make a machine better.', 'Look at your results for set A and set C. Which fruits got a wrong name with 4 examples, and which with 8?'],
        ['A machine only calculates, so it is always fair.', 'It calculates with examples that people chose. If a group is missing there, the machine makes more mistakes with that group.'],
        ['A wrong answer means that the machine is broken.', 'The machine did what it always does: it took the nearest example. Ask which example would have led to the right name.'],
      ],
      id: [
        ['Mesin tahu apa itu apel.', 'Mesin hanya punya dua angka untuk setiap contoh dan nama yang kamu berikan. Beri nama mangga pada sebuah apel, dan mesin menyimpannya juga. Tomat pun mendapat salah satu dari dua nama itu.'],
        ['Makin banyak contoh, mesin pasti makin baik.', 'Lihat hasilmu untuk set A dan set C. Buah mana yang namanya salah dengan 4 contoh, dan mana yang salah dengan 8 contoh?'],
        ['Mesin hanya menghitung, jadi selalu adil.', 'Mesin menghitung dengan contoh yang dipilih manusia. Kalau suatu kelompok tidak ada di dalamnya, mesin lebih sering salah untuk kelompok itu.'],
        ['Jawaban yang salah berarti mesinnya rusak.', 'Mesin melakukan hal yang sama seperti biasa: mengambil contoh terdekat. Tanyakan contoh apa yang akan menghasilkan nama yang benar.'],
      ],
    },
    realWorld: {
      en: [
        'Machines in fruit packing halls photograph each fruit and sort it by size and colour. They use more features than two.',
        'In 2018 researchers tested three programs that decide from a photo whether a face is a woman or a man. For men with light skin at most 1 answer in 100 was wrong. For women with dark skin it was up to 35 in 100. Two well-known collections of test photos showed mostly people with light skin, so a test with them hardly shows this mistake. (Study “Gender Shades”, Buolamwini and Gebru.)',
        'Some programs that suggest songs or films look for people with the most similar choices, the “nearest neighbours”, and suggest what these people liked.',
      ],
      id: [
        'Mesin di tempat pengemasan buah memotret setiap buah dan menyortirnya menurut ukuran dan warna. Fitur yang dipakai lebih dari dua.',
        'Pada tahun 2018 para peneliti menguji tiga program yang menentukan dari foto apakah sebuah wajah adalah perempuan atau laki-laki. Untuk laki-laki berkulit terang, paling banyak 1 dari 100 jawaban salah. Untuk perempuan berkulit gelap, sampai 35 dari 100 jawaban salah. Dua kumpulan foto uji yang terkenal sebagian besar berisi orang berkulit terang, jadi ujian dengan foto itu hampir tidak menunjukkan kesalahan ini. (Penelitian “Gender Shades”, Buolamwini dan Gebru.)',
        'Beberapa program yang menyarankan lagu atau film mencari orang dengan pilihan paling mirip, yaitu “tetangga terdekat”, lalu menyarankan apa yang disukai orang-orang itu.',
      ],
    },
    questions: {
      en: [
        { q: 'A machine has three examples, and all of them have the name apple. What does it answer for a mango? Why?', a: 'Apple. The nearest example always has the name apple, because there is no other name among the examples.' },
        { q: 'A machine has two examples: an apple (7 cm, colour number 8) and a mango (12 cm, colour number 3). A new fruit is 9 cm long and has colour number 6. Which name does it get? Draw it on squared paper and measure, or calculate.', a: 'Apple. The apple is 2 squares to the left and 2 squares higher: √(2² + 2²) = 2.8 squares. The mango is 3 squares to the right and 3 squares lower: √(3² + 3²) = 4.2 squares.' },
        { q: 'Your class wants to teach a machine to read handwritten digits. Whose handwriting should be among the examples, and whose in the test?', a: 'For the examples: many different people, with small, large, neat and messy writing, left-handed and right-handed. For the test: other people, whose writing is not among the examples, but just as different from each other.' },
      ],
      id: [
        { q: 'Sebuah mesin punya tiga contoh, dan semuanya bernama apel. Apa jawabannya untuk sebuah mangga? Mengapa?', a: 'Apel. Contoh terdekat selalu bernama apel, karena tidak ada nama lain di antara contohnya.' },
        { q: 'Sebuah mesin punya dua contoh: apel (7 cm, nomor warna 8) dan mangga (12 cm, nomor warna 3). Buah baru panjangnya 9 cm dan nomor warnanya 6. Nama apa yang didapatnya? Gambar di kertas berpetak lalu ukur, atau hitung.', a: 'Apel. Apel itu 2 kotak ke kiri dan 2 kotak ke atas: √(2² + 2²) = 2,8 kotak. Mangga itu 3 kotak ke kanan dan 3 kotak ke bawah: √(3² + 3²) = 4,2 kotak.' },
        { q: 'Kelasmu ingin mengajari mesin membaca angka tulisan tangan. Tulisan siapa yang sebaiknya menjadi contoh, dan tulisan siapa yang dipakai untuk ujian?', a: 'Untuk contoh: tulisan banyak orang yang berbeda, yang kecil, besar, rapi, dan kurang rapi, dari orang kidal dan bukan kidal. Untuk ujian: tulisan orang lain yang tidak ada di antara contohnya, tetapi sama beragamnya.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Press set B, open 2 Test and tap new fruit 5, a green apple. How far away is the nearest example, and which name does it have?', options: [
          { text: '4.4 squares, apple', why: 'This is the distance to the nearest example with the name apple. But another example is nearer. Look where the circle stops.' },
          { text: '4.0 squares, mango', why: 'The circle stops at the mango of 12.6 cm with colour number 2. So the machine answers mango, although the fruit is an apple.', right: true },
          { text: '0 squares, apple', why: 'The distance is 0 only when the fruit itself is an example. New fruit 5 is not.' },
        ] },
        { q: 'Why do we test a machine with fruits that are not among its examples?', options: [
          { text: 'So that the machine can learn from the test, too.', why: 'A test adds no examples. The machine is the same before and after it.' },
          { text: 'New fruits are easier for the machine.', why: 'They are harder: their nearest example can have the wrong name.' },
          { text: 'An example is always nearest to itself. A test with the machine’s own examples makes it look better than it is.', why: 'The distance is 0, so the machine just gives back the name that it was given. Only new things show how it does with something new.', right: true },
        ] },
        { q: 'Another machine gets the size and the brightness of an animal. All its examples are black cats and white dogs. Now comes a white cat, nearly as large as a small dog. What will the machine probably answer?', options: [
          { text: 'Dog, because the nearest examples are white animals, and these are all dogs.', why: 'In brightness the white cat is far from all black cats. The examples were one-sided: white cats were missing.', right: true },
          { text: 'Cat, because it is a cat.', why: 'The machine does not get the animal, only two numbers. It compares them with its examples.' },
          { text: '“I do not know”, because it never had a white cat.', why: 'This method always finds a nearest example, however far away it is, and gives its name.' },
        ] },
        { q: 'A machine gives green apples the name mango. What will help most?', options: [
          { text: 'Test the same green apples once more.', why: 'The numbers are the same and the examples are the same, so the answer is the same.' },
          { text: 'Give it many more red apples as examples.', why: 'On the chart red apples are far away from green ones. They do not become the nearest example.' },
          { text: 'Tell the machine that its answer was wrong.', why: 'This machine learns only from examples. A complaint changes nothing.' },
          { text: 'Give it green apples of different sizes as examples, with the name apple.', why: 'Then an example with the right name lies near the new green apples.', right: true },
        ] },
      ],
      id: [
        { q: 'Tekan set B, buka 2 Uji, lalu ketuk buah baru 5, sebuah apel hijau. Seberapa jauh contoh terdekatnya, dan apa namanya?', options: [
          { text: '4,4 kotak, apel', why: 'Ini jarak ke contoh terdekat yang bernama apel. Tetapi ada contoh lain yang lebih dekat. Lihat di mana lingkarannya berhenti.' },
          { text: '4,0 kotak, mangga', why: 'Lingkarannya berhenti di mangga 12,6 cm dengan nomor warna 2. Jadi mesin menjawab mangga, padahal buahnya apel.', right: true },
          { text: '0 kotak, apel', why: 'Jaraknya 0 hanya kalau buah itu sendiri menjadi contoh. Buah baru 5 bukan contoh.' },
        ] },
        { q: 'Mengapa kita menguji mesin dengan buah yang tidak ada di antara contohnya?', options: [
          { text: 'Supaya mesin juga belajar dari ujian itu.', why: 'Ujian tidak menambah contoh. Mesinnya sama saja sebelum dan sesudah ujian.' },
          { text: 'Buah baru lebih mudah bagi mesin.', why: 'Justru lebih sulit: contoh terdekatnya bisa punya nama yang salah.' },
          { text: 'Contoh selalu paling dekat dengan dirinya sendiri. Kalau diuji dengan contohnya sendiri, mesin tampak lebih baik daripada sebenarnya.', why: 'Jaraknya 0, jadi mesin hanya mengulang nama yang sudah diberikan. Hanya benda baru yang menunjukkan kemampuannya menghadapi hal baru.', right: true },
        ] },
        { q: 'Mesin lain mendapat ukuran dan tingkat kecerahan warna seekor hewan. Semua contohnya adalah kucing hitam dan anjing putih. Sekarang datang kucing putih, hampir sebesar anjing kecil. Apa kemungkinan jawaban mesin?', options: [
          { text: 'Anjing, karena contoh terdekatnya adalah hewan putih, dan semuanya anjing.', why: 'Dalam hal kecerahan, kucing putih jauh dari semua kucing hitam. Contohnya kurang beragam: tidak ada kucing putih.', right: true },
          { text: 'Kucing, karena memang kucing.', why: 'Mesin tidak mendapat hewannya, hanya dua angka. Mesin membandingkannya dengan contoh-contohnya.' },
          { text: '“Tidak tahu”, karena belum pernah mendapat kucing putih.', why: 'Metode ini selalu menemukan contoh terdekat, sejauh apa pun jaraknya, lalu memberikan namanya.' },
        ] },
        { q: 'Sebuah mesin memberi nama mangga pada apel hijau. Apa yang paling membantu?', options: [
          { text: 'Menguji apel hijau yang sama sekali lagi.', why: 'Angkanya sama dan contohnya sama, jadi jawabannya juga sama.' },
          { text: 'Memberi lebih banyak contoh apel merah.', why: 'Di diagram, apel merah jauh dari apel hijau. Apel merah tidak akan menjadi contoh terdekat.' },
          { text: 'Memberi tahu mesin bahwa jawabannya salah.', why: 'Mesin ini hanya belajar dari contoh. Teguran tidak mengubah apa pun.' },
          { text: 'Memberi contoh apel hijau dengan berbagai ukuran, dengan nama apel.', why: 'Dengan begitu, di dekat apel hijau yang baru ada contoh dengan nama yang benar.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students explain the answers of a simple learning machine with the method “nearest example”, and show with a fair test how the choice of examples changes the answers.',
        time: 'One lesson of 35 minutes: 5 for the start and the prediction, 15 for the lab, 10 for the talk about it, 5 for task 1. Tasks 2 and 3 fit into a second lesson.',
        before: [
          'Draw a small chart on the board with two examples. Let a student put a new point on it and find the nearest example with a piece of string.',
          'Let everyone write the prediction with a reason. Do not say yet what is right.',
        ],
        during: [
          'Let pairs do the lab: one chooses and tests, the other writes. They change roles after set B.',
          'Ask at each ✗: “Which example is the nearest? Which example would have helped?”',
          'The switch “Show the answer for every place on the chart” is good for the end of the lab. It shows where the answer changes from apple to mango.',
          'Let quick groups give an apple the name mango and look for the new fruits that this changes, or test the tomato and the cucumber.',
        ],
        after: [
          'Compare the sets of the groups from step 5. Which examples do the best sets have?',
          'Talk about a machine that students know, such as one that unlocks a phone with a face. Which examples must it have so that it works well for everyone?',
          'For grade 10 and above there is the simulation “k-Nearest Neighbours”, in which several examples vote.',
        ],
        answers: [
          'Lab: set A, 4 examples, 5 right, wrong: 1 3 5 8 9. Set B, 4 examples, 8 right, wrong: 5 8. Set C, 8 examples, 5 right, wrong: 1 3 5 8 9. Set D, 8 examples, 9 right, wrong: 8.',
          'Prediction: more colours help more. Four more examples of the same kind (A to C) changed nothing in this test. Other colours with the same number of examples (A to B) gave 3 more right answers.',
          'Step 4: fruits 1, 5 and 9 are green apples, 3 and 8 are red or orange mangoes. The sets have no apples and mangoes in these colours, so the nearest example is of the other kind.',
          'Fruit 8 is a small red mango (9.0 cm, colour number 8). An apple in set D (8.3 cm, colour number 8) is only 0.7 squares away. Even good examples do not make every answer right.',
          'Step 5: with at most 6 examples all 10 can be right. 8 or 9 is common.',
          'Task 1: depends on the pair. Most pairs give 5 to 9 right. In a wrong answer the nearest example has the other name, often because its colour is similar.',
          'Task 2: its own examples 4 of 4, the new fruits 5 of 10. Each example is nearest to itself (distance 0). Only the test with new fruits shows the weakness.',
          'Task 3: four pairs give 10 of 10: apple 7.0 cm, colour 2 with mango 13.4 cm, colour 5; apple 7.8 cm, colour 4 with mango 12.0 cm, colour 6; apple 8.0 cm, colour 1 with mango 12.6 cm, colour 2; apple 6.8 cm, colour 6 with mango 10.4 cm, colour 8. The two fruits differ more in length than in colour, so length decides. Other pairs of this kind give 6 to 9.',
          'A point for older classes: whoever picks examples by looking at the test again and again makes them fit these 10 fruits. With other new fruits the same pair may do worse.',
        ],
        listen: [
          '“The machine thinks this is a mango.” Ask back: “Which numbers did it get, and which example is the nearest?”',
          '“It needs more examples.” Ask: “Which ones?”',
        ],
        oneDevice: 'Show the sim on a projector. Before each test the class votes: hands up for apple, hands down for mango. A student comes to the front and shows the nearest example with a finger, then you tap the fruit. The groups fill in the printed worksheet.',
      },
      id: {
        goal: 'Siswa menjelaskan jawaban sebuah mesin belajar sederhana dengan metode “contoh terdekat”, dan menunjukkan lewat ujian yang adil bagaimana pilihan contoh mengubah jawabannya.',
        time: 'Satu jam pelajaran 35 menit: 5 menit untuk pembukaan dan prediksi, 15 menit untuk lab, 10 menit untuk pembahasan, 5 menit untuk tugas 1. Tugas 2 dan 3 cocok untuk pertemuan kedua.',
        before: [
          'Gambar diagram kecil di papan tulis dengan dua contoh. Minta seorang siswa menaruh titik baru dan mencari contoh terdekat dengan seutas tali.',
          'Minta semua siswa menulis prediksi beserta alasannya. Jangan sebutkan dulu mana yang benar.',
        ],
        during: [
          'Siswa mengerjakan lab berpasangan: satu memilih dan menguji, satu mencatat. Mereka bertukar peran setelah set B.',
          'Pada setiap tanda ✗ tanyakan: “Contoh mana yang terdekat? Contoh apa yang akan membantu?”',
          'Pilihan “Tampilkan jawaban untuk setiap tempat di diagram” cocok untuk akhir lab. Di sana terlihat di mana jawabannya berubah dari apel menjadi mangga.',
          'Kelompok yang cepat bisa memberi nama mangga pada sebuah apel dan mencari buah baru mana yang jawabannya berubah, atau menguji tomat dan timun.',
        ],
        after: [
          'Bandingkan set buatan tiap kelompok dari langkah 5. Contoh apa saja yang ada di set terbaik?',
          'Bicarakan mesin yang dikenal siswa, misalnya yang membuka kunci ponsel dengan wajah. Contoh apa yang harus dimilikinya supaya bekerja baik untuk semua orang?',
          'Untuk kelas 10 ke atas ada simulasi “k-Tetangga Terdekat”, yang memakai suara terbanyak dari beberapa contoh.',
        ],
        answers: [
          'Lab: set A, 4 contoh, 5 benar, salah: 1 3 5 8 9. Set B, 4 contoh, 8 benar, salah: 5 8. Set C, 8 contoh, 5 benar, salah: 1 3 5 8 9. Set D, 8 contoh, 9 benar, salah: 8.',
          'Prediksi: warna yang lebih beragam lebih membantu. Empat contoh tambahan yang mirip (A ke C) tidak mengubah apa pun dalam ujian ini. Warna lain dengan jumlah contoh yang sama (A ke B) menambah 3 jawaban benar.',
          'Langkah 4: buah 1, 5, dan 9 adalah apel hijau, buah 3 dan 8 adalah mangga merah atau jingga. Set itu tidak punya apel dan mangga dengan warna tersebut, jadi contoh terdekatnya dari jenis yang lain.',
          'Buah 8 adalah mangga merah kecil (9,0 cm, nomor warna 8). Sebuah apel di set D (8,3 cm, nomor warna 8) hanya berjarak 0,7 kotak. Contoh yang baik pun tidak membuat semua jawaban benar.',
          'Langkah 5: dengan paling banyak 6 contoh, semua 10 buah bisa benar. Hasil 8 atau 9 sering muncul.',
          'Tugas 1: tergantung pasangannya. Sebagian besar pasangan menghasilkan 5 sampai 9 jawaban benar. Pada jawaban yang salah, contoh terdekatnya bernama lain, sering kali karena warnanya mirip.',
          'Tugas 2: contohnya sendiri 4 dari 4, buah baru 5 dari 10. Setiap contoh paling dekat dengan dirinya sendiri (jarak 0). Hanya ujian dengan buah baru yang menunjukkan kelemahannya.',
          'Tugas 3: empat pasangan menghasilkan 10 dari 10: apel 7,0 cm, warna 2 dengan mangga 13,4 cm, warna 5; apel 7,8 cm, warna 4 dengan mangga 12,0 cm, warna 6; apel 8,0 cm, warna 1 dengan mangga 12,6 cm, warna 2; apel 6,8 cm, warna 6 dengan mangga 10,4 cm, warna 8. Kedua buah itu lebih berbeda panjangnya daripada warnanya, jadi panjanglah yang menentukan. Pasangan lain seperti ini menghasilkan 6 sampai 9.',
          'Untuk kelas yang lebih tinggi: siapa yang memilih contoh sambil terus melihat hasil ujian, membuat contohnya cocok dengan 10 buah ini saja. Dengan buah baru yang lain, hasil pasangan yang sama bisa lebih buruk.',
        ],
        listen: [
          '“Mesinnya mengira ini mangga.” Tanyakan balik: “Angka apa yang didapat mesin, dan contoh mana yang terdekat?”',
          '“Contohnya kurang banyak.” Tanyakan: “Contoh yang seperti apa?”',
        ],
        oneDevice: 'Tampilkan simulasi dengan proyektor. Sebelum setiap ujian, kelas memilih: angkat tangan untuk apel, tangan di meja untuk mangga. Seorang siswa maju dan menunjuk contoh terdekat, lalu guru mengetuk buahnya. Setiap kelompok mengisi lembar kerja cetak.',
      },
    },
  },
};
