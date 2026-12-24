// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Find out how heat gets from the hot water to the handle of a spoon.',
      'Compare five materials in a fair test and tell good conductors from insulators.',
      'Explain why two things with the same temperature can feel different.',
    ],
    id: [
      'Mencari tahu bagaimana panas sampai dari air panas ke gagang sendok.',
      'Membandingkan lima bahan dengan uji yang adil dan membedakan konduktor yang baik dari isolator.',
      'Menjelaskan mengapa dua benda yang suhunya sama bisa terasa berbeda.',
    ],
  },
  tryThis: {
    en: [
      'Set the water to 40 °C and the beads to 4 cm. Does any bead still fall?',
      'What is the largest number of beads that you can make fall in one run? Which settings do you need?',
      'Choose “Touch the spoons in the room”. Which spoon feels coldest at 25 °C, and what temperature does it have? Then find a room temperature at which all five spoons feel the same.',
    ],
    id: [
      'Atur suhu air 40 °C dan tinggi manik 4 cm. Apakah masih ada manik yang jatuh?',
      'Paling banyak berapa manik yang bisa kamu buat jatuh dalam satu percobaan? Pengaturan apa yang kamu perlukan?',
      'Pilih “Sentuh sendok di ruangan”. Pada 25 °C, sendok mana yang terasa paling dingin, dan berapa suhu sendok itu? Lalu cari suhu ruangan yang membuat kelima sendok terasa sama.',
    ],
  },

  learn: {
    background: {
      en: [
        'Heat is energy that moves from a hot place to a colder place. In a solid thing it moves like this: the tiny particles at the hot end jiggle strongly. They bump into the particles beside them, and these begin to jiggle more strongly too. So the jiggling is passed on, from neighbour to neighbour. The particles themselves stay in their places. This way of moving heat is called conduction. (The pictures exaggerate the difference. Real particles jiggle strongly at 25 °C too, and only about one tenth more at 90 °C.)',
        'Some materials pass the heat on well. They are called good conductors. Metals are good conductors, because they also have very small free particles, called electrons, which move around and carry energy quickly. Materials that pass heat on badly are called insulators. Wood, plastic, cloth and air are insulators.',
        'Scientists measure how well a material conducts heat. The larger the number, the better: aluminium 237, stainless steel 16, ceramic 1.5, plastic 0.2, wood 0.17. (The unit is W/(m·K), watts per metre per kelvin. You will learn about it later.) So there are big differences between metals too. This sim calculates the heat in the spoons with these numbers.',
        'On its way up, a spoon also gives heat to the air. That is why the handle of a spoon never gets as hot as the water, and why the heat in a bad conductor does not get far.',
        'Why does a metal spoon feel cold, although it is as warm as a wooden one in the same room? Your skin does not feel the temperature of the spoon. It feels its own temperature. Your finger is warmer than the spoon, so heat moves from the finger into the spoon. Metal carries this heat away quickly, and the skin cools. Wood carries it away slowly, and the skin stays warm.',
      ],
      id: [
        'Panas (kalor) adalah energi yang berpindah dari tempat yang panas ke tempat yang lebih dingin. Di dalam benda padat, caranya begini: partikel kecil di ujung yang panas bergetar kuat. Partikel itu menumbuk partikel di sebelahnya, sehingga partikel di sebelahnya ikut bergetar lebih kuat. Jadi getaran diteruskan dari satu partikel ke partikel tetangganya. Partikelnya sendiri tetap di tempat. Perpindahan panas seperti ini disebut konduksi. (Di gambar, perbedaannya dilebihkan. Partikel sungguhan sudah bergetar kuat pada 25 °C, dan pada 90 °C getarannya hanya sekitar sepersepuluh lebih lebar.)',
        'Ada bahan yang meneruskan panas dengan baik. Bahan itu disebut konduktor yang baik. Logam adalah konduktor yang baik karena juga punya partikel bebas yang sangat kecil, yaitu elektron, yang bergerak ke mana-mana dan membawa energi dengan cepat. Bahan yang buruk dalam meneruskan panas disebut isolator. Kayu, plastik, kain, dan udara adalah isolator.',
        'Ilmuwan mengukur seberapa baik suatu bahan menghantarkan panas. Makin besar angkanya, makin baik: aluminium 237, baja tahan karat 16, keramik 1,5, plastik 0,2, kayu 0,17. (Satuannya W/(m·K), watt per meter per kelvin. Kamu akan mempelajarinya nanti.) Jadi, sesama logam pun bedanya besar. Simulasi ini menghitung panas di dalam sendok dengan angka-angka itu.',
        'Selama panas merambat naik, sendok juga memberikan panas ke udara. Karena itu gagang sendok tidak pernah sepanas airnya, dan panas di dalam konduktor yang buruk tidak sampai jauh.',
        'Mengapa sendok logam terasa dingin, padahal suhunya sama dengan sendok kayu di ruangan yang sama? Kulitmu tidak merasakan suhu sendok. Kulit merasakan suhunya sendiri. Jarimu lebih hangat daripada sendok, jadi panas berpindah dari jari ke sendok. Logam membawa panas itu pergi dengan cepat, sehingga kulit menjadi dingin. Kayu membawanya pergi dengan lambat, sehingga kulit tetap hangat.',
      ],
    },
    figure: {
      caption: {
        en: 'Top: at the hot end the particles jiggle strongly and bump into their neighbours; each particle keeps its place. Bottom: steel and wood have the same temperature, but steel takes about three times as much heat from the finger in the first moment.',
        id: 'Atas: di ujung panas partikel bergetar kuat dan menumbuk tetangganya; tiap partikel tetap di tempatnya. Bawah: baja dan kayu bersuhu sama, tetapi pada saat pertama baja mengambil panas dari jari sekitar tiga kali lebih banyak.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        // the particles: jiggling falls from the hot end to the cold end as in a steel rod that is warmed at one end
        const warm = (f) => Math.cosh(3 * (1 - f)) / Math.cosh(3), dots = [];
        for (let i = 0; i < 14; i++) for (let j = 0; j < 3; j++) {
          const f = warm((i + 0.5) / 14), x = 31 + i * 23, y = 44 + j * 20, r = 6.5, a = 5 * f + 0.4;
          const color = f > 0.5 ? '#dc2626' : f > 0.22 ? '#f97316' : f > 0.09 ? '#facc15' : '#9ca3af';
          dots.push(`<circle cx="${x}" cy="${y}" r="${(r + a).toFixed(1)}" fill="${color}" opacity=".28"/><circle cx="${(x + a * Math.sin(i * 2.4 + j)).toFixed(1)}" cy="${(y + a * Math.cos(i * 1.7 + 2 * j)).toFixed(1)}" r="${r}" fill="${color}" stroke="#1f2937" stroke-width="1"/>`);
        }
        const finger = (x) => `<path d="M${x - 21} 196 V228 a21 19 0 0 0 42 0 V196 Z" fill="#c98f6b" stroke="#7c4a2d" stroke-width="1.5"/>`;
        const arrow = (x, len, w) => `<path d="M${x} 236 V${236 + len}" stroke="#dc2626" stroke-width="${w}"/><path d="M${x - w} ${235 + len} L${x} ${236 + len + w * 1.6} L${x + w} ${235 + len} Z" fill="#dc2626"/>`;
        return `
<svg viewBox="0 0 360 352" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Conduction in a rod, and a finger on steel and on wood', 'Konduksi di dalam batang, dan jari yang menyentuh baja dan kayu')}">
  <style>text{font:15px system-ui,sans-serif;fill:currentColor;text-anchor:middle}.h{font:bold 15px system-ui,sans-serif}.d{fill:#1f2937}.w{fill:#ffffff}</style>
  <text x="180" y="18" class="h">${L('Jiggling is passed on', 'Getaran diteruskan')}</text>
  <rect x="16" y="28" width="328" height="72" rx="10" fill="#e5e7eb" stroke="#6b7280" stroke-width="1.5"/>
  ${dots.join('')}
  <text x="44" y="122">${L('hot', 'panas')}</text>
  <text x="312" y="122">${L('cold', 'dingin')}</text>
  <path d="M84 117 H262" stroke="#dc2626" stroke-width="4"/><path d="M260 109 L276 117 L260 125 Z" fill="#dc2626"/>
  <text x="180" y="140">${L('heat', 'panas berpindah')}</text>
  <text x="180" y="180" class="h">${L('Same temperature, different feeling', 'Suhu sama, rasa berbeda')}</text>
  ${finger(92)}${finger(268)}
  <rect x="16" y="246" width="152" height="60" rx="5" fill="#9ca3af" stroke="#4b5563" stroke-width="1.5"/>
  <rect x="192" y="246" width="152" height="60" rx="5" fill="#c08a55" stroke="#6b4423" stroke-width="1.5"/>
  ${arrow(78, 24, 6)}${arrow(92, 24, 6)}${arrow(106, 24, 6)}${arrow(268, 24, 6)}
  <text x="92" y="298" class="d">${L('steel 25 °C', 'baja 25 °C')}</text>
  <text x="268" y="298" class="d">${L('wood 25 °C', 'kayu 25 °C')}</text>
  <text x="92" y="326">${L('takes much heat', 'panas cepat pindah')}</text>
  <text x="268" y="326">${L('takes little heat', 'panas lambat pindah')}</text>
  <text x="92" y="346">${L('feels cold', 'terasa dingin')}</text>
  <text x="268" y="346">${L('feels less cold', 'tidak sedingin baja')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Heat moves from hot to cold, never by itself from cold to hot.',
        'In conduction the jiggling is passed on from particle to particle. The particles stay in their places.',
        'Metals are good conductors of heat. Wood, plastic, cloth and air are insulators.',
        'The farther a place is from the hot end, the longer it takes to get warm, and the less warm it gets.',
        'Your skin feels how fast heat leaves it or comes in. It does not measure the temperature of the thing you touch.',
      ],
      id: [
        'Panas berpindah dari yang panas ke yang dingin, tidak pernah dengan sendirinya dari yang dingin ke yang panas.',
        'Pada konduksi, getaran diteruskan dari partikel ke partikel. Partikelnya tetap di tempat.',
        'Logam adalah konduktor panas yang baik. Kayu, plastik, kain, dan udara adalah isolator.',
        'Makin jauh suatu tempat dari ujung yang panas, makin lama tempat itu menghangat, dan makin rendah suhu yang dicapainya.',
        'Kulitmu merasakan seberapa cepat panas keluar atau masuk. Kulit tidak mengukur suhu benda yang kamu sentuh.',
      ],
    },
    vocabulary: {
      en: [
        ['Heat', 'Energy that moves from a hot place to a colder place.'],
        ['Temperature', 'How hot something is, measured with a thermometer in degrees Celsius (°C).'],
        ['Conduction', 'Heat moving through a thing from particle to particle, while the particles stay in their places.'],
        ['Conductor', 'A material that heat passes through easily, such as aluminium, copper or iron.'],
        ['Insulator', 'A material that heat passes through slowly, such as wood, plastic, wool or air.'],
        ['Steel', 'A metal made mostly of iron. Many spoons are made of stainless steel, a steel that does not rust easily.'],
        ['To melt', 'To change from solid to liquid. Butter melts little by little; in this sim the bead falls when the butter reaches 35 °C.'],
      ],
      id: [
        ['Panas (kalor)', 'Energi yang berpindah dari tempat yang panas ke tempat yang lebih dingin.'],
        ['Suhu', 'Seberapa panas suatu benda, diukur dengan termometer dalam derajat Celsius (°C).'],
        ['Konduksi', 'Perpindahan panas melalui benda dari partikel ke partikel, sedangkan partikelnya tetap di tempat.'],
        ['Konduktor', 'Bahan yang mudah dilalui panas, misalnya aluminium, tembaga, atau besi.'],
        ['Isolator', 'Bahan yang sulit dilalui panas, misalnya kayu, plastik, wol, atau udara.'],
        ['Baja', 'Logam yang sebagian besar terdiri dari besi. Banyak sendok dibuat dari baja tahan karat (stainless steel), yang tidak mudah berkarat.'],
        ['Meleleh', 'Berubah dari padat menjadi cair. Mentega meleleh sedikit demi sedikit; di simulasi ini manik jatuh saat suhu mentega mencapai 35 °C.'],
      ],
    },
    misconceptions: {
      en: [
        ['Metal things are colder than wooden things.', 'In the same room, after some time, they have the same temperature. A thermometer shows it. Metal only takes the heat out of your skin faster.'],
        ['The hot particles of the water climb up the spoon.', 'No particle climbs up. Each one stays in its place and only passes its jiggling on to its neighbours.'],
        ['A blanket or a wooden handle makes heat.', 'An insulator makes no heat. It only slows heat down. A cloth around a cold bottle keeps the bottle cold.'],
        ['Heat only goes upwards.', 'In a solid thing heat goes from hot to cold in every direction: up, down or sideways. Hot air rises, but that is something else.'],
      ],
      id: [
        ['Benda logam lebih dingin daripada benda kayu.', 'Di ruangan yang sama, setelah beberapa lama, suhunya sama. Termometer menunjukkannya. Logam hanya mengambil panas dari kulitmu lebih cepat.'],
        ['Partikel air yang panas memanjat sendok.', 'Tidak ada partikel yang memanjat. Tiap partikel tetap di tempatnya dan hanya meneruskan getarannya ke tetangganya.'],
        ['Selimut atau gagang kayu membuat panas.', 'Isolator tidak membuat panas. Isolator hanya memperlambat panas. Kain di sekeliling botol dingin membuat botol itu tetap dingin.'],
        ['Panas hanya bergerak ke atas.', 'Di dalam benda padat, panas berpindah dari yang panas ke yang dingin ke segala arah: ke atas, ke bawah, atau ke samping. Udara panas memang naik, tetapi itu hal lain.'],
      ],
    },
    realWorld: {
      en: [
        'Pans are made of metal, so that heat gets quickly into the food. Many handles are made of wood or plastic, so that you can hold them.',
        'A potholder or a folded cloth is an insulator. A wet cloth is not: water conducts heat much better than the air in dry cloth.',
        'An ice-cream spoon of aluminium carries heat from your hand to the ice cream, so it goes in more easily.',
        'Tiles feel cold under bare feet and a mat feels warm, although both have the temperature of the room.',
      ],
      id: [
        'Panci dan wajan dibuat dari logam supaya panas cepat masuk ke makanan. Banyak gagangnya dari kayu atau plastik supaya bisa dipegang.',
        'Cempal atau kain yang dilipat adalah isolator. Kain basah bukan: air menghantarkan panas jauh lebih baik daripada udara di dalam kain kering.',
        'Sendok es krim dari aluminium membawa panas dari tanganmu ke es krim, sehingga lebih mudah masuk.',
        'Lantai keramik terasa dingin di kaki telanjang dan tikar terasa hangat, padahal keduanya bersuhu sama dengan ruangan.',
      ],
    },
    questions: {
      en: [
        { q: 'Why must all spoons have the same size, stand in the same water and carry the bead at the same height?', a: 'Only then is the test fair. If only the material is different, a difference in time must come from the material.' },
        { q: 'A bead stays on the wooden spoon for 10 minutes. Did no heat at all go into the wood?', a: 'Heat did go in: the wood under water and just above it gets warm. But wood passes the heat on so slowly that the air takes it away before it gets as far as the bead.' },
        { q: 'In a room at 45 °C, which spoon would feel hottest? Why?', a: 'The aluminium spoon. Now the spoon is warmer than the skin, so heat goes into the finger, and aluminium brings it there fastest. The best conductor feels coldest in a cool room and hottest in a very hot place.' },
      ],
      id: [
        { q: 'Mengapa semua sendok harus sama ukurannya, berdiri di air yang sama, dan maniknya sama tingginya?', a: 'Hanya dengan begitu ujinya adil. Kalau yang berbeda hanya bahannya, perbedaan waktu pasti berasal dari bahannya.' },
        { q: 'Manik tetap menempel di sendok kayu selama 10 menit. Apakah sama sekali tidak ada panas yang masuk ke kayu?', a: 'Ada panas yang masuk: kayu di dalam air dan sedikit di atasnya menghangat. Tetapi kayu meneruskan panas begitu lambat sehingga udara sudah mengambilnya sebelum panas sampai ke manik.' },
        { q: 'Di ruangan bersuhu 45 °C, sendok mana yang terasa paling panas? Mengapa?', a: 'Sendok aluminium. Sekarang sendok lebih panas daripada kulit, jadi panas masuk ke jari, dan aluminium membawanya paling cepat. Konduktor terbaik terasa paling dingin di ruangan sejuk dan paling panas di tempat yang sangat panas.' },
      ],
    },
    quiz: {
      en: [
        { q: 'The bowl of a metal spoon stands in hot soup. How does the heat get to the handle?', options: [
          { text: 'Hot particles of the soup climb up inside the metal.', why: 'No soup gets into the metal, and the particles of the metal stay in their places.' },
          { text: 'The handle makes its own heat, because it is metal.', why: 'Metal makes no heat. The heat comes from the soup.' },
          { text: 'The particles pass their jiggling on to their neighbours, one after the other.', why: 'Yes. This is conduction: energy moves along, the particles stay where they are.', right: true },
        ] },
        { q: 'Use the sim: water at 60 °C, beads 3 cm above the water. When does the bead fall from the steel spoon?', options: [
          { text: 'After about 1 and a half minutes', why: 'That is the time with water at 90 °C. Check the slider for the water.' },
          { text: 'After a little more than 3 minutes', why: 'Yes, after 3:11. With cooler water less heat flows, and the butter needs more time to melt.', right: true },
          { text: 'It does not fall within 10 minutes', why: 'It does: the steel gets warmer than 35 °C at this height. Check that the beads are at 3 cm.' },
        ] },
        { q: 'A steel spoon and a wooden spoon lay on the table all night. In the morning the steel feels colder. What does a thermometer show?', options: [
          { text: 'Both have the same temperature.', why: 'Yes, the temperature of the room. Steel only takes the heat out of your finger faster.', right: true },
          { text: 'The steel spoon is colder.', why: 'It feels colder, but your skin feels its own cooling, not the temperature of the spoon.' },
          { text: 'The wooden spoon is warmer, because wood makes heat.', why: 'Wood makes no heat. It only carries heat away slowly.' },
        ] },
        { q: 'Two equal ice cubes lie in a warm room, one on a thick aluminium plate, one on a thick wooden board. Which one melts first?', options: [
          { text: 'The one on the wood, because wood is warm.', why: 'The wood is as warm as the aluminium. It passes its heat to the ice only slowly.' },
          { text: 'Both at the same time, because plate and board have the same temperature.', why: 'They start at the same temperature, but the heat does not move equally fast through both.' },
          { text: 'The one on the wood, because metal is cold and keeps the ice cold.', why: 'Metal only feels cold. Here it is as warm as the room.' },
          { text: 'The one on the aluminium, because heat gets to the ice faster.', why: 'Yes. The good conductor brings heat quickly from the whole plate to the ice.', right: true },
        ] },
      ],
      id: [
        { q: 'Ujung sendok logam berada di sup panas. Bagaimana panas sampai ke gagangnya?', options: [
          { text: 'Partikel sup yang panas memanjat di dalam logam.', why: 'Tidak ada sup yang masuk ke logam, dan partikel logam tetap di tempatnya.' },
          { text: 'Gagangnya membuat panas sendiri karena terbuat dari logam.', why: 'Logam tidak membuat panas. Panasnya berasal dari sup.' },
          { text: 'Partikel meneruskan getarannya ke tetangganya, satu demi satu.', why: 'Benar. Inilah konduksi: energinya berpindah, partikelnya tetap di tempat.', right: true },
        ] },
        { q: 'Gunakan simulasi: air 60 °C, manik 3 cm di atas air. Kapan manik jatuh dari sendok baja?', options: [
          { text: 'Setelah sekitar satu setengah menit', why: 'Itu waktunya kalau airnya 90 °C. Periksa penggeser suhu air.' },
          { text: 'Setelah 3 menit lebih', why: 'Benar, setelah 3:11. Kalau airnya kurang panas, panas yang mengalir lebih sedikit, jadi mentega perlu waktu lebih lama untuk meleleh.', right: true },
          { text: 'Tidak jatuh dalam 10 menit', why: 'Manik itu jatuh: di tinggi ini suhu baja melewati 35 °C. Periksa apakah maniknya di 3 cm.' },
        ] },
        { q: 'Sendok baja dan sendok kayu tergeletak di meja semalaman. Paginya, baja terasa lebih dingin. Apa yang ditunjukkan termometer?', options: [
          { text: 'Suhu keduanya sama.', why: 'Benar, sama dengan suhu ruangan. Baja hanya mengambil panas dari jarimu lebih cepat.', right: true },
          { text: 'Sendok baja lebih dingin.', why: 'Rasanya memang lebih dingin, tetapi kulitmu merasakan kulit itu sendiri mendingin, bukan suhu sendoknya.' },
          { text: 'Sendok kayu lebih hangat karena kayu membuat panas.', why: 'Kayu tidak membuat panas. Kayu hanya membawa panas pergi dengan lambat.' },
        ] },
        { q: 'Dua es batu yang sama besar diletakkan di ruangan hangat, satu di atas pelat aluminium tebal, satu di atas papan kayu tebal. Mana yang lebih dulu meleleh?', options: [
          { text: 'Yang di atas kayu, karena kayu itu hangat.', why: 'Kayu sama hangatnya dengan aluminium. Kayu hanya lambat memberikan panasnya ke es.' },
          { text: 'Bersamaan, karena suhu pelat dan papan sama.', why: 'Suhu awalnya memang sama, tetapi panas tidak sama cepat merambat di keduanya.' },
          { text: 'Yang di atas kayu, karena logam dingin dan menjaga es tetap dingin.', why: 'Logam hanya terasa dingin. Di sini suhunya sama dengan ruangan.' },
          { text: 'Yang di atas aluminium, karena panas lebih cepat sampai ke es.', why: 'Benar. Konduktor yang baik membawa panas dengan cepat dari seluruh pelat ke es.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils explain with their own measurements that heat moves through a solid from hot to cold, and that materials differ in how well they conduct it.',
        time: 'Two lessons of 35 minutes: the lab in the first, “Touch the spoons” and the quiz in the second. For one lesson, leave out step 3 or let each group test one height.',
        before: [
          'Show five real spoons or other things of the same five materials. Ask: which handle would you like to hold when the other end is in hot soup?',
          'Hand out the worksheet. Everybody writes down an order and a reason before the water is poured.',
        ],
        during: [
          'Ask in between: what do we change, and what do we keep the same?',
          'Let pupils watch the panel “Inside the spoon” for steel, then for wood. Which particles jiggle more, and do they leave their places?',
        ],
        after: [
          'Collect the times on the board. The groups of good conductors and insulators come from the table, not from the book.',
          'Let pupils touch metal and wooden things in the classroom and guess the temperature. Then measure with a thermometer.',
          'A real experiment: the teacher pours the water, not hotter than 60 °C, into a heavy dish that cannot fall over. Water of 60 °C can burn skin badly in about 5 seconds. Real times will differ from the sim, because real spoons have different shapes, the water cools and steam warms the butter.',
        ],
        answers: [
          'Prediction: with water at 90 °C and beads at 4 cm, aluminium falls first (0:12), then steel (2:38). The beads on ceramic, plastic and wood are still on after 10 minutes. There the handles have 27 °C (ceramic) and 25 °C (plastic, wood).',
          'Step 3, steel: 2 cm 0:46, 3 cm 1:31, 5 cm 4:23, 6 cm 7:34. Twice the distance (from 3 to 6 cm) takes five times as long, not twice.',
          'Try this 1: yes, one: aluminium after 1:44. The steel gets only to about 30 °C at this height.',
          'Try this 2: three. The beads must be at 2 cm and the water at 90 °C or 100 °C. Then ceramic falls too (after 6:13 at 90 °C, after 4:23 at 100 °C).',
          'Try this 3: aluminium feels coldest (skin at 25.3 °C, steel 25.9 °C), but all spoons have 25 °C. At 33 °C, the temperature of the skin, all five feel the same. Above that, aluminium feels hottest.',
        ],
        listen: [
          '“Metal is cold.” Ask: what would the thermometer say?',
          '“The heat likes metal” or “cold goes into the hand”. Ask: from where to where does the heat move?',
          '“Wood does not conduct at all.” It does, but badly. The lowest part of the wooden spoon gets warm too.',
        ],
        oneDevice: 'Show the sim on the wall. Five groups each stand for one spoon. All write a prediction. Stop the clock with “Pause” at about 1:00, 2:00 and 5:00 and let each group read its temperature and say what comes next.',
      },
      id: {
        goal: 'Murid menjelaskan dengan hasil pengukurannya sendiri bahwa panas berpindah melalui benda padat dari yang panas ke yang dingin, dan bahwa tiap bahan berbeda dalam menghantarkan panas.',
        time: 'Dua jam pelajaran (2 × 35 menit): lab pada jam pertama, “Sentuh sendok” dan kuis pada jam kedua. Kalau hanya satu jam pelajaran, lewati langkah 3 atau bagi tiap kelompok satu tinggi manik.',
        before: [
          'Tunjukkan lima sendok sungguhan atau benda lain dari lima bahan itu. Tanyakan: gagang mana yang mau kamu pegang kalau ujung lainnya ada di sup panas?',
          'Bagikan lembar kerja. Setiap murid menulis urutan dan alasannya sebelum air dituang.',
        ],
        during: [
          'Sesekali tanyakan: apa yang kita ubah, dan apa yang kita jaga tetap sama?',
          'Ajak murid mengamati panel “Di dalam sendok” untuk baja, lalu untuk kayu. Partikel mana yang bergetar lebih kuat, dan apakah partikel itu meninggalkan tempatnya?',
        ],
        after: [
          'Kumpulkan waktunya di papan tulis. Kelompok konduktor yang baik dan isolator muncul dari tabel, bukan dari buku.',
          'Ajak murid menyentuh benda logam dan benda kayu di kelas dan menebak suhunya. Lalu ukur dengan termometer.',
          'Percobaan sungguhan: guru yang menuang air, tidak lebih panas dari 60 °C, ke wadah berat yang tidak mudah terguling. Air 60 °C dapat membuat luka bakar parah dalam sekitar 5 detik. Waktunya akan berbeda dari simulasi karena bentuk sendok sungguhan berbeda-beda, airnya mendingin, dan uap menghangatkan mentega.',
        ],
        answers: [
          'Prediksi: dengan air 90 °C dan manik di 4 cm, aluminium jatuh pertama (0:12), lalu baja (2:38). Manik di keramik, plastik, dan kayu masih menempel setelah 10 menit. Suhu gagangnya di situ 27 °C (keramik) dan 25 °C (plastik, kayu).',
          'Langkah 3, baja: 2 cm 0:46, 3 cm 1:31, 5 cm 4:23, 6 cm 7:34. Jarak dua kali lipat (dari 3 ke 6 cm) perlu waktu lima kali lipat, bukan dua kali.',
          'Coba ini 1: ya, satu: aluminium setelah 1:44. Baja di tinggi ini hanya mencapai sekitar 30 °C.',
          'Coba ini 2: tiga. Manik harus di 2 cm dan airnya 90 °C atau 100 °C. Saat itu keramik juga jatuh (setelah 6:13 pada 90 °C, setelah 4:23 pada 100 °C).',
          'Coba ini 3: aluminium terasa paling dingin (kulit menjadi 25,3 °C, pada baja 25,9 °C), tetapi semua sendok bersuhu 25 °C. Pada 33 °C, yaitu suhu kulit, kelimanya terasa sama. Di atas itu aluminium terasa paling panas.',
        ],
        listen: [
          '“Logam itu dingin.” Tanyakan: berapa yang akan ditunjukkan termometer?',
          '“Panas suka logam” atau “dingin masuk ke tangan”. Tanyakan: panasnya berpindah dari mana ke mana?',
          '“Kayu sama sekali tidak menghantarkan panas.” Kayu menghantarkan, tetapi buruk. Bagian bawah sendok kayu juga menghangat.',
        ],
        oneDevice: 'Tampilkan simulasi di layar. Lima kelompok masing-masing mewakili satu sendok. Semua menulis prediksi. Hentikan jam dengan “Jeda” pada sekitar 1:00, 2:00, dan 5:00, lalu minta tiap kelompok membaca suhunya dan menebak kelanjutannya.',
      },
    },
  },
};
