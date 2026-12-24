// Long-form text for the Angle Explorer page (grades 5 and 6).

/** A protractor lies on an angle of 50 degrees: which of the two rows is the right one? */
function figure(lang) {
  const L = (en, id) => (lang === 'id' ? id : en);
  const cx = 200, cy = 196, R = 172;
  const at = (d, r) => [cx + r * Math.cos((d * Math.PI) / 180), cy - r * Math.sin((d * Math.PI) / 180)].map((v) => v.toFixed(1));
  let marks = '';
  for (let d = 0; d <= 180; d += 10) {
    const [x1, y1] = at(d, R - 2), [x2, y2] = at(d, R - (d % 30 ? 10 : 16));
    marks += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#33414d" stroke-width="${d % 30 ? 1.2 : 2}"/>`;
    if (d % 30 || d === 180) continue;
    const y = d === 0 ? -9 : 6, [ax, ay] = at(d, R - 31), [bx, by] = at(d, R - 62);
    marks += `<text x="${ax}" y="${Number(ay) + y}" class="o">${180 - d}</text><text x="${bx}" y="${Number(by) + y}" class="i">${d}</text>`;
  }
  const [ox, oy] = at(180, R - 31), [ix, iy] = at(180, R - 62);
  marks += `<text x="${ox}" y="${Number(oy) - 9}" class="o">0</text><text x="${ix}" y="${Number(iy) - 9}" class="i">180</text>`;
  const [ex, ey] = at(50, R + 14), [rx, ry] = at(50, R), [s1x, s1y] = at(50, 46), [p0x, p0y] = at(9, R - 84), [p1x, p1y] = at(46, R - 84), [hx, hy] = at(50, R - 84), [h1x, h1y] = at(43, R - 92), [h2x, h2y] = at(43, R - 76);
  return `<svg viewBox="0 0 400 268" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('A protractor on an angle of 50 degrees. The inner row has its 0 on the arm and is the right one. The outer row shows 130 there.', 'Busur derajat pada sudut 50 derajat. Baris dalam punya angka 0 pada lengan, jadi baris itulah yang benar. Baris luar menunjukkan 130 di situ.')}">
  <style>text{font:600 16.5px system-ui,sans-serif;fill:currentColor;text-anchor:middle}.o{fill:#1c2530}.i{fill:#a3182b}.w{text-anchor:start}</style>
  <path d="M${cx - R} ${cy} A${R} ${R} 0 0 1 ${cx + R} ${cy} v14 h${-2 * R} Z" fill="#d8e8ee" stroke="#7f9aa6" stroke-width="2"/>
  ${marks}
  <path d="M${cx} ${cy} h46 A46 46 0 0 0 ${s1x} ${s1y} Z" fill="#d9600a" opacity=".55"/>
  <path d="M${cx + R} ${cy} h22 M${rx} ${ry} L${ex} ${ey}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
  <path d="M${cx + R} ${cy} H${cx} L${rx} ${ry}" fill="none" stroke="#1c2530" stroke-width="3" stroke-linejoin="round"/>
  <path d="M${p0x} ${p0y} A${R - 84} ${R - 84} 0 0 0 ${p1x} ${p1y}" fill="none" stroke="#a3182b" stroke-width="3"/><path d="M${hx} ${hy} L${h1x} ${h1y} L${h2x} ${h2y} Z" fill="#a3182b"/>
  <circle cx="${cx}" cy="${cy}" r="5" fill="#fff" stroke="#1c2530" stroke-width="2"/>
  <rect x="22" y="224" width="14" height="14" fill="#a3182b"/><text x="44" y="237" class="w">${L('starts at 0 on the arm: 50°', 'mulai dari 0 di lengan: 50°')}</text>
  <rect x="22" y="247" width="14" height="14" fill="#1c2530" stroke="currentColor"/><text x="44" y="260" class="w">${L('has 180 on the arm: wrong row', 'di lengan ada 180: baris salah')}</text>
</svg>`;
}

export default {
  objectives: {
    en: [
      'Lay a protractor on an angle, choose the right row of numbers and read the angle in degrees.',
      'Tell acute, right, obtuse, straight and reflex angles apart.',
      'Find out whether the length of the arms changes an angle.',
      'Find out how the three angles of a triangle belong together, and the four angles where two lines cross.',
    ],
    id: [
      'Meletakkan busur derajat pada sudut, memilih baris angka yang benar, dan membaca besar sudut dalam derajat.',
      'Membedakan sudut lancip, siku-siku, tumpul, lurus, dan refleks.',
      'Menyelidiki apakah panjang lengan mengubah besar sudut.',
      'Menyelidiki hubungan ketiga sudut segitiga, dan hubungan keempat sudut pada dua garis yang berpotongan.',
    ],
  },
  tryThis: {
    en: [
      'Lay the protractor on the marked angle, read it, type the number and press Check. Then pull the end of one arm outwards. Measure again: what has changed?',
      'Choose Two crossing lines. Measure only angle a. Write down how large b, c and d must be. Then measure them and compare.',
      'Choose One angle and press New drawing until the marked angle is larger than the protractor. How can you still find out how large it is?',
    ],
    id: [
      'Letakkan busur derajat pada sudut yang ditandai, baca, ketik angkanya, dan tekan Periksa. Lalu tarik ujung satu lengan ke luar. Ukur sekali lagi: apa yang berubah?',
      'Pilih Dua garis berpotongan. Ukur sudut a saja. Tulis berapa seharusnya besar b, c, dan d. Lalu ukur ketiganya dan bandingkan.',
      'Pilih Satu sudut dan tekan Gambar baru sampai sudut yang ditandai lebih besar daripada busur derajat. Bagaimana kamu tetap bisa mengetahui besarnya?',
    ],
  },

  learn: {
    background: {
      en: [
        'Two arms that begin at the same point make an angle. Its size tells how far you must turn one arm to bring it onto the other. We measure this turn in degrees. A full turn is 360°, half a turn is 180°, a quarter turn is 90°. The number 360 probably comes from the astronomers of old Babylon, more than 2,000 years ago.',
        'You measure an angle with a protractor in three steps. Lay the middle mark on the corner of the angle. Turn the protractor until the zero line lies on one arm. Then begin at the 0 on that arm and follow its row of numbers to the other arm. A protractor has two rows, so that you can begin on the left or on the right. If you are not sure, look at the angle first: is it smaller or larger than the corner of a book?',
        'Angles have names. An acute angle is smaller than 90°. A right angle is exactly 90°. An obtuse angle lies between 90° and 180°. A straight angle is exactly 180°: both arms make one straight line. A reflex angle is larger than 180°. To find a reflex angle, measure the small angle beside it and take that away from 360°.',
        'The three angles of a triangle belong together. Make one larger, and the others must become smaller. Tear off the three corners of a paper triangle and lay them point to point: they fit exactly along a straight line, half a turn. So on flat paper they always add up to 180°.',
        'Two crossing lines make four angles. Neighbours, such as a and b, lie together along a straight line, so a + b = 180°. But b + c = 180° too. So a and c must be equal. In the same way b and d are equal.',
      ],
      id: [
        'Dua lengan yang berpangkal di titik yang sama membentuk sudut. Besar sudut menunjukkan seberapa jauh satu lengan harus diputar supaya berimpit dengan lengan yang lain. Putaran ini diukur dalam derajat. Satu putaran penuh 360°, setengah putaran 180°, seperempat putaran 90°. Angka 360 kemungkinan berasal dari ahli bintang di Babilonia kuno, lebih dari 2.000 tahun lalu.',
        'Kamu mengukur sudut dengan busur derajat dalam tiga langkah. Letakkan tanda tengahnya di titik sudut. Putar busur derajat sampai garis nolnya berimpit dengan satu lengan. Lalu mulai dari angka 0 pada lengan itu dan ikuti baris angkanya sampai lengan yang lain. Busur derajat punya dua baris angka, supaya kamu bisa mulai dari kiri atau dari kanan. Kalau ragu, lihat dulu sudutnya: lebih kecil atau lebih besar daripada pojok buku?',
        'Sudut punya nama. Sudut lancip kurang dari 90°. Sudut siku-siku tepat 90°. Sudut tumpul di antara 90° dan 180°. Sudut lurus tepat 180°: kedua lengannya membentuk satu garis lurus. Sudut refleks lebih dari 180°. Untuk mengetahui besar sudut refleks, ukur sudut kecil di sebelahnya, lalu kurangkan dari 360°.',
        'Ketiga sudut segitiga saling berhubungan. Kalau satu diperbesar, yang lain pasti mengecil. Sobek ketiga sudut segitiga kertas dan pertemukan ujung-ujungnya: ketiganya pas di sepanjang garis lurus, yaitu setengah putaran. Jadi, di kertas yang datar jumlahnya selalu 180°.',
        'Dua garis yang berpotongan membentuk empat sudut. Sudut yang bersebelahan, misalnya a dan b, bersama-sama terletak pada satu garis lurus, jadi a + b = 180°. Tetapi b + c juga 180°. Jadi a dan c pasti sama besar. Begitu juga b dan d.',
      ],
    },
    figure: {
      caption: {
        en: 'Which row is the right one? The inner row (red) has its 0 on the lower arm. Follow it to the other arm: 50°. The outer row (dark) shows 130 there, but it has its 0 on the other side.',
        id: 'Baris mana yang benar? Baris dalam (merah) punya angka 0 pada lengan bawah. Ikuti baris itu sampai lengan yang lain: 50°. Baris luar (gelap) menunjukkan 130 di situ, tetapi angka 0-nya ada di sisi lain.',
      },
      svg: figure,
    },
    keyIdeas: {
      en: [
        'The size of an angle is a turn. It is measured in degrees: a full turn is 360°.',
        'Middle mark on the corner, zero line on an arm, then begin at the 0 on that arm.',
        'Longer arms do not make an angle larger.',
        'Acute: smaller than 90°. Right: 90°. Obtuse: between 90° and 180°. Straight: 180°. Reflex: larger than 180°.',
        'The three angles of a triangle add up to 180°.',
        'Where two lines cross, opposite angles are equal, and neighbours add up to 180°.',
      ],
      id: [
        'Besar sudut adalah besar putaran. Satuannya derajat: satu putaran penuh 360°.',
        'Tanda tengah di titik sudut, garis nol pada satu lengan, lalu mulai dari angka 0 di lengan itu.',
        'Lengan yang lebih panjang tidak membuat sudut lebih besar.',
        'Lancip: kurang dari 90°. Siku-siku: 90°. Tumpul: antara 90° dan 180°. Lurus: 180°. Refleks: lebih dari 180°.',
        'Jumlah ketiga sudut segitiga adalah 180°.',
        'Pada dua garis yang berpotongan, sudut yang bertolak belakang sama besar, dan sudut yang bersebelahan berjumlah 180°.',
      ],
    },
    vocabulary: {
      en: [
        ['Angle', 'The turn between two arms that begin at the same point.'],
        ['Corner of an angle (vertex)', 'The point where the two arms meet.'],
        ['Degree (°)', 'The unit for angles. A full turn has 360 degrees.'],
        ['Protractor', 'A tool for measuring angles, with a zero line, a middle mark and rows of numbers.'],
        ['Acute, right, obtuse', 'Smaller than 90°, exactly 90°, between 90° and 180°.'],
        ['Straight, reflex', 'Exactly 180°, larger than 180°.'],
        ['Opposite angles', 'Two angles that face each other where two lines cross.'],
      ],
      id: [
        ['Sudut', 'Putaran antara dua lengan yang berpangkal di titik yang sama.'],
        ['Titik sudut', 'Titik tempat kedua lengan bertemu.'],
        ['Derajat (°)', 'Satuan besar sudut. Satu putaran penuh adalah 360 derajat.'],
        ['Busur derajat', 'Alat untuk mengukur sudut, dengan garis nol, tanda tengah, dan baris angka.'],
        ['Lancip, siku-siku, tumpul', 'Kurang dari 90°, tepat 90°, antara 90° dan 180°.'],
        ['Lurus, refleks', 'Tepat 180°, lebih dari 180°.'],
        ['Sudut bertolak belakang', 'Dua sudut yang saling berhadapan pada dua garis yang berpotongan.'],
      ],
    },
    misconceptions: {
      en: [
        ['An angle with longer arms is larger.', 'The size is the turn between the arms. You can make the arms as long as you like, and the angle stays the same.'],
        ['It does not matter which row of the protractor I read.', 'It does: 50° and 130° stand at the same mark. Begin at the 0 that lies on the arm, and stay in that row.'],
        ['A large triangle has a larger sum of angles than a small one.', 'Large or small, flat or tall: on flat paper the three angles add up to 180°.'],
        ['One arm of an angle must lie flat.', 'An angle can lie in any direction. Turn the protractor until its zero line lies on one arm.'],
      ],
      id: [
        ['Sudut dengan lengan yang lebih panjang lebih besar.', 'Besar sudut adalah putaran antara kedua lengannya. Lengannya boleh sepanjang apa pun, sudutnya tetap sama.'],
        ['Baris busur derajat yang mana pun boleh dibaca.', 'Tidak: 50° dan 130° ada di garis yang sama. Mulai dari angka 0 yang terletak pada lengan, dan tetaplah di baris itu.'],
        ['Jumlah sudut segitiga besar lebih besar daripada segitiga kecil.', 'Besar atau kecil, pipih atau tinggi: di kertas yang datar jumlah ketiga sudutnya 180°.'],
        ['Satu lengan sudut harus mendatar.', 'Sudut boleh mengarah ke mana saja. Putar busur derajatnya sampai garis nolnya berimpit dengan satu lengan.'],
      ],
    },
    realWorld: {
      en: [
        'The hands of a clock make a right angle at 3 o\'clock and a straight angle at 6 o\'clock.',
        'A ramp for wheelchairs rises at only about 5°, so that one can push a chair up without help.',
        'Builders check corners of walls, doors and tables with a tool that has a right angle.',
        'Ships and aeroplanes give their direction in degrees, from 0° to 360° all around the compass.',
      ],
      id: [
        'Jarum jam membentuk sudut siku-siku pada pukul 3 dan sudut lurus pada pukul 6.',
        'Jalur landai untuk kursi roda naik hanya sekitar 5°, supaya kursi roda bisa didorong naik dengan mudah.',
        'Tukang memeriksa pojok dinding, pintu, dan meja dengan penggaris siku.',
        'Kapal dan pesawat menyatakan arahnya dalam derajat, dari 0° sampai 360° mengelilingi kompas.',
      ],
    },
    questions: {
      en: [
        { q: 'Dita measures an angle that is clearly smaller than the corner of a book. She says: “125°.” What went wrong, and how large is the angle?', a: 'She read the other row of numbers. The angle is 180° − 125° = 55°.' },
        { q: 'Can a triangle have two obtuse angles?', a: 'No. Two obtuse angles are together already more than 180°, and nothing would be left for the third angle.' },
        { q: 'How can you draw an angle of 300° with a half-circle protractor?', a: '360° − 300° = 60°. Draw an angle of 60° and mark the other side, the long way round.' },
      ],
      id: [
        { q: 'Dita mengukur sudut yang jelas lebih kecil daripada pojok buku. Katanya: “125°.” Apa yang salah, dan berapa besar sudut itu?', a: 'Dita membaca baris angka yang lain. Besar sudutnya 180° − 125° = 55°.' },
        { q: 'Bisakah sebuah segitiga punya dua sudut tumpul?', a: 'Tidak. Dua sudut tumpul saja sudah lebih dari 180°, sehingga tidak ada sisa untuk sudut ketiga.' },
        { q: 'Bagaimana menggambar sudut 300° dengan busur derajat setengah lingkaran?', a: '360° − 300° = 60°. Gambar sudut 60°, lalu tandai sisi yang lain, yaitu putaran yang jauh.' },
      ],
    },
    quiz: {
      en: [
        { q: 'The zero line of a protractor lies on the left arm of an angle. The outer row has its 0 on that arm. The other arm passes through 140 on the outer row and 40 on the inner row. How large is the angle?', options: [
          { text: '40°', why: 'That is the inner row, and it has its 0 on the right side. Begin at the 0 on the arm.' },
          { text: '90°', why: 'Neither row shows 90 at the second arm.' },
          { text: '140°', right: true, why: 'Yes. The outer row begins with 0 on the arm, so this row counts.' },
          { text: '180°', why: 'That is the sum of both numbers, not the angle.' },
        ] },
        { q: 'Use the sim: choose One angle, switch on Show degrees and turn an arm until the marked angle is 250°. Now measure the small angle beside it. How large is it?', options: [
          { text: '70°', why: 'This is the other row of numbers, or 250° − 180°. Begin at the 0 on the arm.' },
          { text: '110°', right: true, why: 'Yes. Together both angles make a full turn: 250° + 110° = 360°.' },
          { text: '250°', why: 'That is the marked angle. The question asks for the small one beside it.' },
        ] },
        { q: 'Ali draws an angle of 35° with arms of 4 cm. Sari draws an angle of 35° with arms of 12 cm. Whose angle is larger?', options: [
          { text: 'Sari\'s, because her arms are longer', why: 'Her drawing is larger. But the turn between the arms is the same.' },
          { text: 'Ali\'s, because his arms are closer together', why: 'The ends of his arms are closer because the arms are short. The turn is the same.' },
          { text: 'You cannot tell without a protractor', why: 'You can: both angles are given in degrees.' },
          { text: 'Both are the same', right: true, why: 'Yes. Both are 35°. The length of the arms does not matter.' },
        ] },
        { q: 'The front of a roof is a triangle. The two angles at the bottom are 40° each. How large is the angle at the top?', options: [
          { text: '100°', right: true, why: 'Yes: 180° − 40° − 40° = 100°.' },
          { text: '140°', why: 'You took away only one of the two angles at the bottom.' },
          { text: '80°', why: 'That is 40° + 40°. The three angles together must make 180°.' },
          { text: '280°', why: 'You began with 360°. The three angles of a triangle make only half a turn.' },
        ] },
      ],
      id: [
        { q: 'Garis nol busur derajat berimpit dengan lengan kiri sebuah sudut. Angka 0 baris luar ada pada lengan itu. Lengan yang lain melewati angka 140 di baris luar dan 40 di baris dalam. Berapa besar sudutnya?', options: [
          { text: '40°', why: 'Itu baris dalam, dan angka 0-nya ada di sisi kanan. Mulailah dari angka 0 pada lengan.' },
          { text: '90°', why: 'Tidak ada baris yang menunjukkan 90 pada lengan kedua.' },
          { text: '140°', right: true, why: 'Ya. Baris luar mulai dari 0 pada lengan, jadi baris itulah yang dipakai.' },
          { text: '180°', why: 'Itu jumlah kedua angka, bukan besar sudutnya.' },
        ] },
        { q: 'Pakai simulasi: pilih Satu sudut, nyalakan Tampilkan derajat, dan putar satu lengan sampai sudut yang ditandai besarnya 250°. Sekarang ukur sudut kecil di sebelahnya. Berapa besarnya?', options: [
          { text: '70°', why: 'Itu baris angka yang lain, atau 250° − 180°. Mulailah dari angka 0 pada lengan.' },
          { text: '110°', right: true, why: 'Ya. Kedua sudut bersama-sama menjadi satu putaran penuh: 250° + 110° = 360°.' },
          { text: '250°', why: 'Itu sudut yang ditandai. Yang ditanyakan sudut kecil di sebelahnya.' },
        ] },
        { q: 'Ali menggambar sudut 35° dengan lengan 4 cm. Sari menggambar sudut 35° dengan lengan 12 cm. Sudut siapa yang lebih besar?', options: [
          { text: 'Sudut Sari, karena lengannya lebih panjang', why: 'Gambarnya memang lebih besar. Tetapi putaran di antara kedua lengannya sama.' },
          { text: 'Sudut Ali, karena kedua lengannya lebih berdekatan', why: 'Ujung lengannya lebih dekat karena lengannya pendek. Putarannya sama.' },
          { text: 'Tidak bisa diketahui tanpa busur derajat', why: 'Bisa: besar kedua sudut sudah diketahui.' },
          { text: 'Keduanya sama besar', right: true, why: 'Ya. Keduanya 35°. Panjang lengan tidak berpengaruh.' },
        ] },
        { q: 'Bagian depan sebuah atap berbentuk segitiga. Kedua sudut di bawah besarnya masing-masing 40°. Berapa besar sudut di puncaknya?', options: [
          { text: '100°', right: true, why: 'Ya: 180° − 40° − 40° = 100°.' },
          { text: '140°', why: 'Kamu baru mengurangkan satu dari dua sudut di bawah.' },
          { text: '80°', why: 'Itu 40° + 40°. Ketiga sudut bersama-sama harus 180°.' },
          { text: '280°', why: 'Kamu mulai dari 360°. Ketiga sudut segitiga hanya setengah putaran.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students measure angles with a protractor, choose the right row of numbers, name the angles, and find out by measuring that the three angles of a triangle add up to 180°.',
        time: 'Two lessons of 35 minutes. First lesson: measuring one angle, the names, Try this 1 and 3. Second lesson: the lab with the triangle, then Try this 2 or the quiz.',
        before: [
          'Every student should have a real protractor. Let them find the zero line, the middle mark and both rows of numbers.',
          'Draw an angle with short arms and one of the same size with long arms on the board. Ask: “Which one is larger?” Do not answer yet.',
        ],
        during: [
          'First lay the protractor by hand: pull the middle, then turn it at the green arrow. The button Protractor on the angle helps where this takes too long.',
          'Before each reading ask: “Smaller or larger than a right angle?” Then a wrong row is noticed at once.',
          'In the lab one student lays the protractor, one reads, one types. They change places at every corner.',
        ],
        after: [
          'Every student cuts a triangle out of paper, tears off the corners and lays them point to point on a line.',
          'Compare the measured sums: 179° or 181° is a good measurement. Talk about why nobody reads exactly.',
        ],
        answers: [
          'Try this 1: the angle at the start is 56°. With a longer arm it is still 56°. The sim accepts readings up to 2° beside the true size.',
          'Try this 2: at the start a = 66°, so b = 114°, c = 66°, d = 114°. In other drawings: a = c, b = d, a + b = 180°.',
          'Try this 3: measure the small angle and take it away from 360°.',
          'Lab: the triangle at the start has A = 55°, B = 61°, C = 64°. The last column shows 180, with measured angles 180 up to a few degrees more or less.',
          'Lab, last step: the three corners make a straight angle, 180°.',
          'Kinds: under New drawing in One angle all five kinds come up within eight drawings.',
        ],
        listen: '“This angle is larger, look how long it is.” Let the student pull an arm and measure again. Also “130°” for an acute angle: ask where the 0 of this row lies.',
        oneDevice: 'Show the sim on the wall. All students estimate first and write the number down, then one lays the protractor, another reads. Whose estimate was closest? Meanwhile the others measure an angle in their book with their own protractor.',
      },
      id: {
        goal: 'Murid mengukur sudut dengan busur derajat, memilih baris angka yang benar, menyebut jenis sudutnya, dan menemukan lewat pengukuran bahwa jumlah ketiga sudut segitiga adalah 180°.',
        time: 'Dua jam pelajaran (2 × 35 menit). Pelajaran pertama: mengukur satu sudut, nama-nama sudut, Coba ini 1 dan 3. Pelajaran kedua: lab segitiga, lalu Coba ini 2 atau kuis.',
        before: [
          'Sebaiknya setiap murid memegang busur derajat sungguhan. Minta mereka mencari garis nol, tanda tengah, dan kedua baris angkanya.',
          'Gambar di papan sebuah sudut dengan lengan pendek dan sudut yang sama besar dengan lengan panjang. Tanyakan: “Mana yang lebih besar?” Jangan dijawab dulu.',
        ],
        during: [
          'Letakkan busur derajat dengan tangan dulu: geser tengahnya, lalu putar di panah hijau. Tombol Busur ke sudutnya membantu kalau ini terlalu lama.',
          'Sebelum setiap pembacaan tanyakan: “Lebih kecil atau lebih besar daripada sudut siku-siku?” Dengan begitu, baris yang salah langsung ketahuan.',
          'Di lab, satu murid meletakkan busur derajat, satu membaca, satu mengetik. Mereka bertukar tugas di setiap sudut.',
        ],
        after: [
          'Setiap murid menggunting segitiga dari kertas, menyobek ketiga sudutnya, dan mempertemukan ujungnya pada sebuah garis.',
          'Bandingkan jumlah hasil pengukuran: 179° atau 181° sudah baik. Bicarakan mengapa tidak ada yang bisa membaca dengan persis.',
        ],
        answers: [
          'Coba ini 1: sudut di awal besarnya 56°. Dengan lengan yang lebih panjang tetap 56°. Simulasi menerima bacaan yang meleset sampai 2°.',
          'Coba ini 2: di awal a = 66°, jadi b = 114°, c = 66°, d = 114°. Pada gambar lain: a = c, b = d, a + b = 180°.',
          'Coba ini 3: ukur sudut kecilnya, lalu kurangkan dari 360°.',
          'Lab: segitiga di awal punya A = 55°, B = 61°, C = 64°. Kolom terakhir menunjukkan 180; dengan sudut hasil pengukuran bisa lebih atau kurang beberapa derajat.',
          'Lab, langkah terakhir: ketiga sudut membentuk sudut lurus, 180°.',
          'Jenis sudut: dengan Gambar baru pada Satu sudut, kelima jenis muncul dalam delapan gambar.',
        ],
        listen: '“Sudut ini lebih besar, lihat, garisnya panjang.” Minta murid itu menarik satu lengan dan mengukur lagi. Juga “130°” untuk sudut lancip: tanyakan di mana angka 0 baris itu.',
        oneDevice: 'Tampilkan simulasi di dinding. Semua murid menaksir dulu dan menulis angkanya, lalu satu murid meletakkan busur derajat dan murid lain membaca. Taksiran siapa yang paling dekat? Sementara itu yang lain mengukur sudut di buku dengan busur derajatnya sendiri.',
      },
    },
  },
};
