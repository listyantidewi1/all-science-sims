// Long-form text for the sim page, written for students of grades 3 to 6 and their teachers.
export default {
  objectives: {
    en: [
      'Find the volume of a box by counting cubes of 1 cm³, the hidden ones too.',
      'Use the layers of a box to count its cubes faster.',
      'Find different boxes with the same volume.',
      'Say how cm³, millilitres and litres belong together.',
      'Match a box with its views from the front, from above and from the side.',
    ],
    id: [
      'Menentukan volume kotak dengan menghitung kubus 1 cm³, termasuk kubus yang tersembunyi.',
      'Memakai lapisan supaya kubus bisa dihitung lebih cepat.',
      'Menemukan beberapa kotak berbeda dengan volume yang sama.',
      'Menjelaskan hubungan cm³, mililiter, dan liter.',
      'Memasangkan kotak dengan tampak depan, tampak atas, dan tampak sampingnya.',
    ],
  },
  tryThis: {
    en: [
      'Make a box 4 cm long, 3 cm wide and 3 cm high and fill it up. How many of the cubes are hidden from you? Write down a guess. Then switch on “Show the hidden cubes” and count.',
      'From the front a box shows 5 squares across and 2 up. From above it shows 5 across and 4 from front to back. Build this box and fill it up. What do you see from the right side, and what is the volume?',
      'Choose “Same cubes, other boxes” and take 36 cubes. Find as many different boxes as you can. How can you be sure that you have found them all?',
    ],
    id: [
      'Buat kotak dengan panjang 4 cm, lebar 3 cm, dan tinggi 3 cm, lalu isi penuh. Berapa kubus yang tersembunyi? Tulis dugaanmu. Lalu nyalakan “Tampilkan kubus tersembunyi” dan hitunglah.',
      'Dari depan, sebuah kotak menampilkan 5 persegi ke samping dan 2 ke atas. Dari atas terlihat 5 ke samping dan 4 dari depan ke belakang. Buat kotak itu dan isi penuh. Apa yang terlihat dari samping kanan, dan berapa volumenya?',
      'Pilih “Kubus sama, kotak berbeda” dan ambil 36 kubus. Temukan sebanyak mungkin kotak yang berbeda. Bagaimana kamu bisa yakin bahwa semuanya sudah ditemukan?',
    ],
  },

  learn: {
    background: {
      en: [
        'Volume is the amount of space that a thing takes up. To measure it we need a unit. A cube that is 1 cm long, 1 cm wide and 1 cm high has a volume of 1 cubic centimetre. We write 1 cm³. If 30 of these cubes fill a box, the box has a volume of 30 cm³.',
        'You do not have to count every cube. Look at the bottom of the box. The cubes lie there in rows, and all the rows together make one layer. Every layer has the same number of cubes. So you count one layer and multiply by the number of layers. That also counts the cubes that you cannot see.',
        'The number of cubes in one layer is length × width. The number of layers is the height. That is why the volume of a box is length × width × height. All three sides must be measured in the same unit.',
        'Boxes with different shapes can have the same volume. You can put the same cubes together to make a long, thin box or a short, thick one. No cube is added and none is taken away, so the volume stays the same.',
        'For water, milk and other liquids we use litres and millilitres. 1 cm³ is as much space as 1 mL. A cube that is 10 cm on every side has room for 1,000 small cubes, and 1,000 cm³ is 1 litre.',
      ],
      id: [
        'Volume adalah banyaknya ruang yang ditempati suatu benda. Untuk mengukurnya kita memerlukan satuan. Kubus dengan panjang 1 cm, lebar 1 cm, dan tinggi 1 cm mempunyai volume 1 sentimeter kubik. Kita menulisnya 1 cm³. Kalau 30 kubus seperti itu mengisi penuh sebuah kotak, volume kotak itu 30 cm³.',
        'Kamu tidak perlu menghitung setiap kubus satu per satu. Lihat dasar kotaknya. Kubus-kubus di sana tersusun dalam baris, dan semua baris bersama-sama membentuk satu lapisan. Setiap lapisan berisi kubus yang sama banyak. Jadi, hitung satu lapisan, lalu kalikan dengan banyak lapisan. Dengan cara ini kubus yang tidak terlihat pun ikut terhitung.',
        'Banyak kubus dalam satu lapisan adalah panjang × lebar. Banyak lapisan adalah tinggi. Karena itu volume balok adalah panjang × lebar × tinggi. Panjang, lebar, dan tinggi harus diukur dengan satuan yang sama.',
        'Kotak yang bentuknya berbeda bisa mempunyai volume yang sama. Kubus yang sama bisa kamu susun menjadi kotak yang panjang dan ramping atau yang pendek dan tebal. Tidak ada kubus yang ditambah atau dikurangi, jadi volumenya tetap.',
        'Untuk air, susu, dan zat cair lain kita memakai liter dan mililiter. 1 cm³ sama besarnya dengan 1 mL. Kubus dengan panjang, lebar, dan tinggi 10 cm memuat 1.000 kubus kecil, dan 1.000 cm³ sama dengan 1 liter.',
      ],
    },
    figure: {
      caption: {
        en: 'The same box twice: closed, and with its layers pulled apart. In the closed box some cubes are hidden. In the layers you can count them all.',
        id: 'Kotak yang sama digambar dua kali: tertutup, dan dengan lapisan yang dipisahkan. Pada kotak yang tertutup ada kubus yang tersembunyi. Pada lapisannya semua kubus bisa dihitung.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const u = 23, EX = [0.883 * u, 0.213 * u], EY = [0.469 * u, -0.401 * u], EZ = -0.891 * u;
        const box = (ox, oy, z0, h) => {
          const P = (x, y, z) => `${(ox + x * EX[0] + y * EY[0]).toFixed(1)} ${(oy + x * EX[1] + y * EY[1] + z * EZ).toFixed(1)}`;
          const face = (a, b, c, d, fill) => `<path d="M${P(...a)}L${P(...b)}L${P(...c)}L${P(...d)}Z" fill="${fill}"/>`;
          let s = '';
          for (let z = z0; z < z0 + h; z++) {
            const c = Math.round(z) % 2 ? ['#d49a72', '#b87450', '#935738'] : ['#f3d6a4', '#e0ba80', '#bf9459'];
            for (let x = 0; x < 5; x++) s += face([x, 0, z], [x + 1, 0, z], [x + 1, 0, z + 1], [x, 0, z + 1], c[1]);
            for (let y = 0; y < 2; y++) s += face([5, y, z], [5, y + 1, z], [5, y + 1, z + 1], [5, y, z + 1], c[2]);
            if (z === z0 + h - 1) for (let x = 0; x < 5; x++) for (let y = 0; y < 2; y++) s += face([x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1], c[0]);
          }
          return s;
        };
        const part = (k) => box(231, 186 - k * 20, k, 1); // the layers with a gap between them
        return `
<svg viewBox="0 56 360 254" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('A box 5 cm long, 2 cm wide and 3 cm high, and beside it the same box pulled apart into 3 layers of 10 cubes', 'Kotak dengan panjang 5 cm, lebar 2 cm, dan tinggi 3 cm, dan di sampingnya kotak yang sama dipisahkan menjadi 3 lapisan yang masing-masing berisi 10 kubus')}">
  <style>text{font:600 14.5px system-ui,sans-serif;fill:currentColor;stroke:none}.b{font-weight:800;font-size:16px}.m{text-anchor:middle}</style>
  <g stroke="#5a3518" stroke-width="1" stroke-linejoin="round">${box(42, 152, 0, 3)}</g>
  <text x="80" y="184" class="m">5 cm</text><text x="157" y="184">2 cm</text><text x="2" y="126">3 cm</text>
  <g stroke="#5a3518" stroke-width="1" stroke-linejoin="round">${[0, 1, 2].map(part).join('')}</g>
  ${[0, 1, 2].map((k) => `<text x="225" y="${182 - k * 40.5}" text-anchor="end">10</text>`).join('')}
  <text x="180" y="248" class="m">${L('1 layer: 5 × 2 = 10 cubes', '1 lapisan: 5 × 2 = 10 kubus')}</text>
  <text x="180" y="271" class="m">${L('3 layers: 10 × 3 = 30 cubes', '3 lapisan: 10 × 3 = 30 kubus')}</text>
  <text x="180" y="298" class="m b">${L('volume = 5 × 2 × 3 = 30 cm³', 'volume = 5 × 2 × 3 = 30 cm³')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Volume tells how much space a thing takes up. A cube of 1 cm × 1 cm × 1 cm has a volume of 1 cm³.',
        'Volume of a box = cubes in one layer × number of layers.',
        'Cubes in one layer = length × width. Number of layers = height. So volume = length × width × height.',
        'Hidden cubes count too.',
        'Boxes with different shapes can have the same volume.',
        '1 cm³ = 1 mL, and 1,000 cm³ = 1 litre.',
      ],
      id: [
        'Volume menunjukkan banyaknya ruang yang ditempati suatu benda. Kubus 1 cm × 1 cm × 1 cm mempunyai volume 1 cm³.',
        'Volume balok = banyak kubus dalam satu lapisan × banyak lapisan.',
        'Banyak kubus dalam satu lapisan = panjang × lebar. Banyak lapisan = tinggi. Jadi, volume = panjang × lebar × tinggi.',
        'Kubus yang tersembunyi juga dihitung.',
        'Kotak yang bentuknya berbeda bisa mempunyai volume yang sama.',
        '1 cm³ = 1 mL, dan 1.000 cm³ = 1 liter.',
      ],
    },
    vocabulary: {
      en: [
        ['Volume', 'The amount of space that a thing takes up.'],
        ['Cubic centimetre (cm³)', 'The volume of a cube that is 1 cm on every side.'],
        ['Cuboid', 'The name in mathematics for a box with six rectangular faces.'],
        ['Cube', 'A cuboid whose length, width and height are the same.'],
        ['Edge', 'The line where two faces of a solid meet. Length, width and height are the lengths of the edges of a cuboid.'],
        ['Layer', 'All the cubes that lie at the same height in the box.'],
        ['Litre (L)', 'A unit for liquids. 1 litre = 1,000 millilitres = 1,000 cm³.'],
        ['View', 'A flat picture of a solid, seen from the front, from above or from the side.'],
      ],
      id: [
        ['Volume', 'Banyaknya ruang yang ditempati suatu benda.'],
        ['Sentimeter kubik (cm³)', 'Volume kubus dengan panjang rusuk 1 cm.'],
        ['Balok', 'Bangun ruang seperti kotak dengan enam sisi berbentuk persegi panjang.'],
        ['Kubus', 'Balok yang panjang, lebar, dan tingginya sama.'],
        ['Rusuk', 'Garis pertemuan dua sisi bangun ruang. Panjang, lebar, dan tinggi adalah panjang rusuk-rusuk balok.'],
        ['Lapisan', 'Semua kubus yang terletak pada ketinggian yang sama di dalam kotak.'],
        ['Liter (L)', 'Satuan untuk zat cair. 1 liter = 1.000 mililiter = 1.000 cm³.'],
        ['Tampak', 'Gambar datar sebuah bangun ruang, dilihat dari depan, dari atas, atau dari samping.'],
      ],
    },
    misconceptions: {
      en: [
        ['To get the volume you add length, width and height.', 'A box of 5 cm × 2 cm × 3 cm does not hold 5 + 2 + 3 = 10 cubes. It holds 3 layers of 10 cubes, so 30.'],
        ['You only count the cubes that you can see.', 'Behind and below them there are more. Count one whole layer and multiply by the number of layers.'],
        ['The tallest box has the greatest volume.', 'A tower of 1 cm × 1 cm × 9 cm holds 9 cubes. A flat box of 5 cm × 5 cm × 1 cm holds 25.'],
        ['1 litre is 100 cm³.', 'A box for 1 litre is 10 cm on every side. One layer has 100 cubes and there are 10 layers: 1,000 cm³.'],
      ],
      id: [
        ['Volume didapat dengan menjumlahkan panjang, lebar, dan tinggi.', 'Kotak 5 cm × 2 cm × 3 cm tidak memuat 5 + 2 + 3 = 10 kubus. Kotak itu memuat 3 lapisan yang masing-masing berisi 10 kubus, jadi 30.'],
        ['Yang dihitung hanya kubus yang kelihatan.', 'Di belakang dan di bawahnya masih ada kubus lain. Hitung satu lapisan penuh, lalu kalikan dengan banyak lapisan.'],
        ['Kotak yang paling tinggi volumenya paling besar.', 'Menara 1 cm × 1 cm × 9 cm memuat 9 kubus. Kotak datar 5 cm × 5 cm × 1 cm memuat 25 kubus.'],
        ['1 liter sama dengan 100 cm³.', 'Kotak untuk 1 liter panjang, lebar, dan tingginya 10 cm. Satu lapisan berisi 100 kubus dan ada 10 lapisan: 1.000 cm³.'],
      ],
    },
    realWorld: {
      en: [
        'Workers in a warehouse stack cartons in layers. They count one layer and the number of layers to know how many cartons stand on a pallet.',
        'A bath tank (bak mandi) that is 100 cm long, 60 cm wide and filled 50 cm high holds 100 × 60 × 50 = 300,000 cm³. That is 300 litres of water.',
        'Measure a drink carton with a ruler. A carton of 5 cm × 4 cm × 12.5 cm has room for 250 cm³, so 250 mL.',
        'Architects draw a house from the front, from the side and from above before it is built.',
      ],
      id: [
        'Pekerja gudang menumpuk kardus berlapis-lapis. Mereka menghitung satu lapisan dan banyak lapisannya untuk mengetahui jumlah kardus.',
        'Bak mandi dengan panjang 100 cm, lebar 60 cm, dan tinggi air 50 cm memuat 100 × 60 × 50 = 300.000 cm³. Itu sama dengan 300 liter air.',
        'Ukurlah kotak minuman dengan penggaris. Kotak 5 cm × 4 cm × 12,5 cm memuat 250 cm³, jadi 250 mL.',
        'Arsitek menggambar rumah dari depan, dari samping, dan dari atas sebelum rumah itu dibangun.',
      ],
    },
    questions: {
      en: [
        { q: 'One layer of a box has 18 cubes. The box is 4 cubes high. How many cubes fill the box?', a: 'There are 4 layers of 18 cubes: 18 × 4 = 72 cubes.' },
        { q: 'A box has a volume of 60 cm³. It is 5 cm long and 4 cm wide. How high is it?', a: 'One layer has 5 × 4 = 20 cubes. 60 ÷ 20 = 3, so there are 3 layers and the box is 3 cm high.' },
        { q: 'Why can you not find the volume of a box from its front view alone?', a: 'The front view shows only the length and the height. You do not see how many cubes stand behind one another. For that you need the width, from the view from above or from the side.' },
      ],
      id: [
        { q: 'Satu lapisan kotak berisi 18 kubus. Tinggi kotak 4 kubus. Berapa kubus yang mengisi kotak itu?', a: 'Ada 4 lapisan yang masing-masing berisi 18 kubus: 18 × 4 = 72 kubus.' },
        { q: 'Volume sebuah kotak 60 cm³. Panjangnya 5 cm dan lebarnya 4 cm. Berapa tingginya?', a: 'Satu lapisan berisi 5 × 4 = 20 kubus. 60 ÷ 20 = 3, jadi ada 3 lapisan dan tinggi kotak 3 cm.' },
        { q: 'Mengapa volume kotak tidak bisa ditentukan hanya dari tampak depannya?', a: 'Tampak depan hanya menunjukkan panjang dan tinggi. Kita tidak melihat berapa kubus yang berjajar ke belakang. Untuk itu diperlukan lebar, dari tampak atas atau tampak samping.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Fill a box 5 cm long, 4 cm wide and 4 cm high in the simulation. Look at it from the corner and show the hidden cubes. How many are hidden?', options: [
          { text: '80', why: 'That is the number of all cubes in the box: 20 × 4.' },
          { text: '44', why: 'That is the number of cubes that you can see from the corner.' },
          { text: '36', why: 'The hidden cubes make a smaller box: 4 × 3 × 3 = 36.', right: true },
          { text: '12', why: 'That is only one layer of the hidden cubes. There are 3 such layers.' },
        ] },
        { q: 'A box is 6 cm long, 3 cm wide and 2 cm high. What is its volume?', options: [
          { text: '11 cm³', why: 'Here the three sides were added. Think of the layers: how many cubes lie on the bottom?' },
          { text: '36 cm³', why: 'One layer has 6 × 3 = 18 cubes, and there are 2 layers.', right: true },
          { text: '18 cm³', why: 'That is only one layer. The box has 2 layers.' },
        ] },
        { q: 'The bottom of an aquarium is 50 cm long and 20 cm wide. The water is 30 cm high. How many litres of water are in it?', options: [
          { text: '30 litres', why: '50 × 20 × 30 = 30,000 cm³, and every 1,000 cm³ is 1 litre.', right: true },
          { text: '100 litres', why: '50 + 20 + 30 = 100. But volume is not a sum of the three sides.' },
          { text: '300 litres', why: 'The volume is 30,000 cm³. 1 litre is 1,000 cm³, not 100 cm³.' },
        ] },
        { q: 'Box A is 2 cm × 2 cm × 9 cm. Box B is 3 cm × 3 cm × 4 cm. Which one holds more cubes?', options: [
          { text: 'Box A, because it is longer', why: 'Box A is longer, but thinner. Count one layer of each box.' },
          { text: 'Both hold the same number', why: '2 × 2 × 9 = 36 and 3 × 3 × 4 = 36.', right: true },
          { text: 'Box B, because it is wider', why: 'Box B is wider, but shorter. Count one layer of each box.' },
        ] },
      ],
      id: [
        { q: 'Isi penuh kotak dengan panjang 5 cm, lebar 4 cm, dan tinggi 4 cm di simulasi. Lihat dari sudut dan tampilkan kubus yang tersembunyi. Berapa kubus yang tersembunyi?', options: [
          { text: '80', why: 'Itu banyak semua kubus di dalam kotak: 20 × 4.' },
          { text: '44', why: 'Itu banyak kubus yang terlihat dari sudut.' },
          { text: '36', why: 'Kubus yang tersembunyi membentuk kotak yang lebih kecil: 4 × 3 × 3 = 36.', right: true },
          { text: '12', why: 'Itu hanya satu lapisan kubus tersembunyi. Ada 3 lapisan seperti itu.' },
        ] },
        { q: 'Sebuah kotak panjangnya 6 cm, lebarnya 3 cm, dan tingginya 2 cm. Berapa volumenya?', options: [
          { text: '11 cm³', why: 'Di sini panjang, lebar, dan tinggi dijumlahkan. Pikirkan lapisannya: berapa kubus di dasar kotak?' },
          { text: '36 cm³', why: 'Satu lapisan berisi 6 × 3 = 18 kubus, dan ada 2 lapisan.', right: true },
          { text: '18 cm³', why: 'Itu hanya satu lapisan. Kotak ini punya 2 lapisan.' },
        ] },
        { q: 'Dasar akuarium panjangnya 50 cm dan lebarnya 20 cm. Tinggi airnya 30 cm. Berapa liter air di dalamnya?', options: [
          { text: '30 liter', why: '50 × 20 × 30 = 30.000 cm³, dan setiap 1.000 cm³ sama dengan 1 liter.', right: true },
          { text: '100 liter', why: '50 + 20 + 30 = 100. Tetapi volume bukan jumlah panjang, lebar, dan tinggi.' },
          { text: '300 liter', why: 'Volumenya 30.000 cm³. 1 liter sama dengan 1.000 cm³, bukan 100 cm³.' },
        ] },
        { q: 'Kotak A berukuran 2 cm × 2 cm × 9 cm. Kotak B berukuran 3 cm × 3 cm × 4 cm. Kotak mana yang memuat lebih banyak kubus?', options: [
          { text: 'Kotak A, karena lebih panjang', why: 'Kotak A lebih panjang, tetapi lebih ramping. Hitung satu lapisan setiap kotak.' },
          { text: 'Keduanya memuat kubus yang sama banyak', why: '2 × 2 × 9 = 36 dan 3 × 3 × 4 = 36.', right: true },
          { text: 'Kotak B, karena lebih lebar', why: 'Kotak B lebih lebar, tetapi lebih pendek. Hitung satu lapisan setiap kotak.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students can find the volume of a box as cubes in one layer times the number of layers, count the hidden cubes too, and explain why 1,000 cm³ is 1 litre.',
        time: 'One lesson of 35 minutes: 5 to guess, 10 to fill boxes and look for hidden cubes, 15 for the lab, 5 to talk. “Same cubes, other boxes” fills a second lesson, best with real cubes.',
        before: [
          'If you can, bring about 24 sugar cubes, dice or wooden cubes for each group and a small carton box.',
          'Show one cube of 1 cm and ask: how many of these fit into this carton? Write the guesses on the board.',
          'Students should know that 3 × 4 is the number of things in 3 rows of 4.',
        ],
        during: [
          'Start with “One row”, then “One layer”. Let students say what comes next before they press the button.',
          'Cover the three number cards with a sheet of paper until the group has written its own number.',
          'Ask “How many can you not see?” before the hidden cubes are shown.',
          'With grades 3 and 4 stay with counting layers. The formula and the litre are for grades 5 and 6.',
          'On the paper worksheet students write the units themselves: cm for the sides, cm³ for the volume.',
          'Another length or width starts with an empty box. If only the height changes, the cubes stay in: a good moment to ask how many are still missing.',
          'The colours of the wood show the layers. They have no other meaning.',
        ],
        after: [
          'Go back to the carton from the beginning. Measure it, calculate, and compare with the guesses.',
          'Let students explain why you may turn a box and the volume stays the same.',
          'Fold a cube of 10 cm out of paper. Is there really room for 1 litre? Try it with rice and a measuring jug.',
        ],
        answers: [
          'Prediction and lab: 2 × 3 × 2 cm has 6 cubes in one layer and a volume of 12 cm³. Double the height (2 × 3 × 4): 6 cubes and 24 cm³, so 2 times as much. Double all three sides (4 × 6 × 4): 24 cubes and 96 cm³, so 8 times as much. 10 × 10 × 10: 100 cubes and 1,000 cm³, and the jug is full to the mark of 1,000 mL.',
          'Try this 1: 36 cubes in all, 24 can be seen from the corner, 12 are hidden (3 × 2 × 2).',
          'Try this 2: the box is 5 cm long, 4 cm wide and 2 cm high. From the right side you see 4 squares across and 2 up, together 8. The volume is 40 cm³.',
          'Try this 3: with 36 cubes there are 5 boxes with no side longer than 10 cm: 1 × 4 × 9, 1 × 6 × 6, 2 × 2 × 9, 2 × 3 × 6 and 3 × 3 × 4. To be sure, go through the shortest side in order: 1, 2, 3. A turned box does not count again.',
          'The other numbers: 12 cubes give 3 boxes (1 × 2 × 6, 1 × 3 × 4, 2 × 2 × 3), 24 cubes give 4 (1 × 3 × 8, 1 × 4 × 6, 2 × 2 × 6, 2 × 3 × 4), 64 cubes give 3 (1 × 8 × 8, 2 × 4 × 8, 4 × 4 × 4). Boxes with a side longer than 10 cm, such as 1 × 1 × 12, do not fit into the simulation.',
        ],
        listen: '“I see 24 cubes, so the volume is 24.” The student counts only what can be seen. Show the hidden cubes and ask how many lie in one whole layer.',
        oneDevice: 'Show the simulation on the projector. One student chooses the three sides, the class writes the volume on paper and holds it up, then “Fill up” shows whether it is right. In “Same cubes, other boxes” every group names one box in turn.',
      },
      id: {
        goal: 'Siswa dapat menentukan volume kotak sebagai banyak kubus dalam satu lapisan dikali banyak lapisan, ikut menghitung kubus yang tersembunyi, dan menjelaskan mengapa 1.000 cm³ sama dengan 1 liter.',
        time: 'Satu jam pelajaran, 35 menit: 5 menit menebak, 10 menit mengisi kotak dan mencari kubus tersembunyi, 15 menit lab, 5 menit diskusi. “Kubus sama, kotak berbeda” cocok untuk pelajaran kedua, paling baik dengan kubus sungguhan.',
        before: [
          'Kalau bisa, bawa sekitar 24 gula kotak, dadu, atau kubus kayu untuk setiap kelompok dan satu kardus kecil.',
          'Tunjukkan satu kubus 1 cm dan tanyakan: berapa kubus seperti ini yang muat di kardus ini? Tulis tebakannya di papan tulis.',
          'Siswa perlu tahu bahwa 3 × 4 adalah banyak benda dalam 3 baris yang masing-masing berisi 4.',
        ],
        during: [
          'Mulailah dengan “Satu baris”, lalu “Satu lapisan”. Minta siswa mengatakan apa yang akan terjadi sebelum menekan tombol.',
          'Tutup ketiga kartu angka dengan kertas sampai kelompok menulis angkanya sendiri.',
          'Tanyakan “Berapa kubus yang tidak kelihatan?” sebelum kubus tersembunyi ditampilkan.',
          'Untuk kelas 3 dan 4, cukup dengan menghitung lapisan. Rumus dan liter untuk kelas 5 dan 6.',
          'Pada lembar kerja kertas, siswa menulis satuannya sendiri: cm untuk panjang, lebar, dan tinggi, cm³ untuk volume.',
          'Kalau panjang atau lebar diubah, kotaknya kosong lagi. Kalau hanya tingginya yang diubah, kubusnya tetap di dalam: saat yang baik untuk bertanya berapa kubus yang masih kurang.',
          'Warna kayu hanya menunjukkan lapisan. Tidak ada arti lain.',
        ],
        after: [
          'Kembali ke kardus tadi. Ukur, hitung volumenya, dan bandingkan dengan tebakan.',
          'Minta siswa menjelaskan mengapa kotak boleh diputar dan volumenya tetap sama.',
          'Buat kubus 10 cm dari kertas. Apakah benar muat 1 liter? Coba dengan beras dan gelas ukur.',
        ],
        answers: [
          'Prediksi dan lab: 2 × 3 × 2 cm berisi 6 kubus dalam satu lapisan dan volumenya 12 cm³. Tinggi digandakan (2 × 3 × 4): 6 kubus dan 24 cm³, jadi 2 kali lipat. Panjang, lebar, dan tinggi digandakan (4 × 6 × 4): 24 kubus dan 96 cm³, jadi 8 kali lipat. 10 × 10 × 10: 100 kubus dan 1.000 cm³, dan gelas ukur terisi sampai tanda 1.000 mL.',
          'Coba ini 1: semuanya 36 kubus, 24 terlihat dari sudut, 12 tersembunyi (3 × 2 × 2).',
          'Coba ini 2: panjang kotak 5 cm, lebar 4 cm, tinggi 2 cm. Dari samping kanan terlihat 4 persegi ke samping dan 2 ke atas, semuanya 8. Volumenya 40 cm³.',
          'Coba ini 3: dengan 36 kubus ada 5 kotak dengan panjang, lebar, dan tinggi paling besar 10 cm: 1 × 4 × 9, 1 × 6 × 6, 2 × 2 × 9, 2 × 3 × 6, dan 3 × 3 × 4. Supaya yakin, periksa ukuran terpendeknya secara berurutan: 1, 2, 3. Kotak yang hanya diputar tidak dihitung lagi.',
          'Banyak kubus yang lain: 12 kubus memberi 3 kotak (1 × 2 × 6, 1 × 3 × 4, 2 × 2 × 3), 24 kubus memberi 4 kotak (1 × 3 × 8, 1 × 4 × 6, 2 × 2 × 6, 2 × 3 × 4), 64 kubus memberi 3 kotak (1 × 8 × 8, 2 × 4 × 8, 4 × 4 × 4). Kotak yang lebih panjang dari 10 cm, misalnya 1 × 1 × 12, tidak bisa dibuat di simulasi.',
        ],
        listen: '“Aku melihat 24 kubus, jadi volumenya 24.” Siswa hanya menghitung yang kelihatan. Tampilkan kubus tersembunyi dan tanyakan berapa kubus dalam satu lapisan penuh.',
        oneDevice: 'Tampilkan simulasi dengan proyektor. Satu siswa memilih panjang, lebar, dan tingginya, kelas menulis volumenya di kertas dan mengangkatnya, lalu “Isi penuh” menunjukkan apakah jawabannya benar. Dalam “Kubus sama, kotak berbeda”, setiap kelompok bergiliran menyebutkan satu kotak.',
      },
    },
  },
};
