// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Build a chain that shows how energy gets from the Sun, food, a battery or a high lake to a lamp or a radio.',
      'Name the form of energy on every arrow of a chain: light, motion, electric energy, energy stored in food, sound, heat.',
      'Find out with numbers what happens to all the energy that was sent into a chain.',
      'Compare two lamps in a fair way, by changing only the lamp.',
    ],
    id: [
      'Menyusun rantai yang menunjukkan bagaimana energi dari Matahari, makanan, baterai, atau waduk sampai ke lampu atau radio.',
      'Menyebutkan bentuk energi pada setiap panah dalam rantai: cahaya, gerak, listrik, energi yang tersimpan dalam makanan, bunyi, panas.',
      'Menyelidiki dengan angka apa yang terjadi dengan semua energi yang dikirim ke dalam rantai.',
      'Membandingkan dua lampu secara adil, yaitu dengan mengganti lampunya saja.',
    ],
  },
  tryThis: {
    en: [
      'Choose “Radio”. Make it play without a battery. Which parts do you need?',
      'Find two different chains that start with the Sun and end with the LED lamp. Send 100 units through each of them. Which one gives more light?',
      'Let the Sun feed the child on the bike. How many units of sunlight must you send so that at least 20 units of motion come out?',
    ],
    id: [
      'Pilih “Radio”. Bunyikan radio itu tanpa baterai. Bagian apa saja yang kamu perlukan?',
      'Temukan dua rantai berbeda yang dimulai dari Matahari dan berakhir di lampu LED. Kirim 100 satuan lewat masing-masing rantai. Mana yang memberi lebih banyak cahaya?',
      'Buat rantai dari Matahari sampai ke anak yang bersepeda. Berapa satuan cahaya Matahari yang harus kamu kirim supaya keluar paling sedikit 20 satuan gerak?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'Nothing moves, shines or gets warm without energy. Energy has many forms. You can see light, hear sound and feel heat. A moving wheel and rushing water have energy of motion. Electric energy comes through wires. Energy can also wait: it is stored in food, in petrol, in a battery and in the water of a high lake.',
        'Energy can change its form. A lamp takes in electric energy and gives out light. Water pushes the wheel of a turbine, and the wheel turns a generator, which gives electric energy. If you draw such changes one after the other with arrows, you get an energy chain. The end of one arrow is the start of the next.',
        'In every step a part of the energy takes a way we did not want. The lamp gets warm, the wheel rubs, and the child on the bike gets hot. This heat goes into the air and spreads out. If you count all the units, none is missing. But heat that is spread out thinly in the air is very hard to collect and use again. That is why people say that energy is “used up”, although it is still there.',
        'Lamps show the difference. An old bulb makes a thin wire glow, so it gives mostly heat. An LED lamp gives more light for the same amount of energy. That saves energy, and less fuel has to be burned in power stations.',
        'The simulation makes some things simpler. The numbers are rounded, and real machines differ. A generator on a bicycle turns about half of the motion into electric energy, a big one in a power station almost all of it. The light, sound and motion at the end of a chain do not last either. When light hits the walls, it warms them a little. In the end nearly everything becomes heat.',
      ],
      id: [
        'Tanpa energi tidak ada yang bergerak, menyala, atau menjadi hangat. Energi punya banyak bentuk. Kamu bisa melihat cahaya, mendengar bunyi, dan merasakan panas. Roda yang berputar dan air yang mengalir deras punya energi gerak. Energi listrik mengalir lewat kabel. Energi juga bisa menunggu: energi tersimpan dalam makanan, bensin, baterai, dan air di waduk yang tinggi.',
        'Energi dapat berubah bentuk. Lampu menerima energi listrik dan memancarkan cahaya. Air mendorong roda turbin, lalu roda itu memutar generator, dan generator menghasilkan energi listrik. Kalau perubahan itu digambar berurutan dengan panah, jadilah rantai energi. Ujung satu panah adalah awal panah berikutnya.',
        'Di setiap langkah, sebagian energi pergi ke arah yang tidak kita inginkan. Lampu menjadi hangat, roda bergesekan, dan anak yang bersepeda kepanasan. Panas ini masuk ke udara dan menyebar. Kalau semua satuan dihitung, tidak ada yang kurang. Namun, panas yang sudah menyebar tipis di udara sangat sulit dikumpulkan dan dipakai lagi. Karena itu orang berkata energinya “habis”, padahal energinya masih ada.',
        'Lampu menunjukkan perbedaannya. Lampu pijar membuat kawat tipis berpijar, jadi yang keluar kebanyakan panas. Lampu LED memberi lebih banyak cahaya untuk energi yang sama. Itu menghemat energi, sehingga pembangkit listrik membakar lebih sedikit bahan bakar.',
        'Simulasi ini menyederhanakan beberapa hal. Angkanya dibulatkan, dan mesin sungguhan berbeda-beda. Generator kecil di sepeda (dinamo) mengubah sekitar setengah energi gerak menjadi listrik, sedangkan generator besar di pembangkit listrik mengubah hampir semuanya. Cahaya, bunyi, dan gerak di ujung rantai juga tidak bertahan lama. Ketika cahaya mengenai dinding, dinding itu menjadi sedikit lebih hangat. Akhirnya hampir semuanya menjadi panas.',
      ],
    },
    figure: {
      caption: {
        en: 'Another example: a car. Of every 100 units of energy stored in the petrol, only about 20 move the car. About 80 become heat, mostly in the engine. That is why a car needs a radiator. The dots are drawn in rows of ten, so you can count them.',
        id: 'Contoh lain: mobil. Dari setiap 100 satuan energi yang tersimpan dalam bensin, hanya sekitar 20 yang menggerakkan mobil. Sekitar 80 menjadi panas, terutama di mesin. Itulah sebabnya mobil memerlukan radiator untuk pendingin. Titik-titiknya disusun sepuluh sebaris, jadi kamu bisa menghitungnya.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const dots = (x, y, rows, fill) => Array.from({ length: rows * 10 }, (_, i) => `<circle cx="${x + (i % 10) * 12}" cy="${y + Math.floor(i / 10) * 12}" r="4.6" fill="${fill}" stroke="currentColor" stroke-opacity=".45"/>`).join('');
        return `
<svg viewBox="0 0 348 262" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('A car takes in 100 units of energy with the petrol. About 80 become heat and about 20 become motion', 'Mobil menerima 100 satuan energi dari bensin. Sekitar 80 menjadi panas dan sekitar 20 menjadi gerak')}">
  <style>text{font:15.5px system-ui,sans-serif;fill:currentColor;text-anchor:middle}.b{font-weight:700}.o{fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round}</style>
  <path d="M12 88h34v44H12zM20 88v-8h14v8M46 96l8-9" class="o"/><path d="M29 98c7 9 9 13 9 17a9 9 0 0 1-18 0c0-4 2-8 9-17z" fill="#a3683a"/>
  <text x="30" y="154" class="b">100</text><text x="30" y="173">${L('petrol', 'bensin')}</text>
  <path d="M60 105h18v-8l16 13-16 13v-8H60z" fill="#a3683a"/>
  <path d="M100 122v-14l14-4 14-18h32l16 18 12 5v13z" class="o" style="fill:#3b82f6;fill-opacity:.35"/><path d="M132 91h11v13h-21zM150 91h8l12 13h-20z" class="o" style="stroke-width:1.5"/><circle cx="121" cy="123" r="9" fill="#374151" stroke="currentColor" stroke-width="2"/><circle cx="169" cy="123" r="9" fill="#374151" stroke="currentColor" stroke-width="2"/>
  <path d="M146 76C150 46 166 34 186 34V26L204 40L186 54V46C172 46 162 56 160 76z" fill="#f97316"/>
  <path d="M160 142C166 188 176 202 186 202V194L204 208L186 222V214C168 214 152 192 146 142z" fill="#22b8a6"/>
  ${dots(218, 20, 8, '#f97316')}${dots(218, 202, 2, '#2dd4bf')}
  <text x="272" y="131" class="b">80 ${L('heat', 'panas')}</text><text x="272" y="150">${L('mostly in the engine', 'terutama di mesin')}</text>
  <text x="272" y="242" class="b">20 ${L('motion', 'gerak')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Energy has many forms: light, heat, sound, motion, electric energy, and energy that is stored in food, fuel, batteries or high water.',
        'Machines, plants, animals and people change energy from one form into another.',
        'An energy chain shows these changes one after the other.',
        'In every step a part of the energy spreads out as heat.',
        'No energy disappears. The useful energy and the energy that has spread out are together as much as was sent.',
      ],
      id: [
        'Energi punya banyak bentuk: cahaya, panas, bunyi, gerak, listrik, dan energi yang tersimpan dalam makanan, bahan bakar, baterai, atau air di tempat tinggi.',
        'Mesin, tumbuhan, hewan, dan manusia mengubah energi dari satu bentuk ke bentuk lain.',
        'Rantai energi menunjukkan perubahan itu secara berurutan.',
        'Di setiap langkah, sebagian energi menyebar menjadi panas.',
        'Tidak ada energi yang hilang. Energi yang berguna ditambah energi yang menyebar sama banyaknya dengan energi yang dikirim.',
      ],
    },
    vocabulary: {
      en: [
        ['Energy', 'What is needed to make something move, shine, sound or get warm.'],
        ['Energy chain', 'Things in a row with arrows between them. Every arrow shows a form of energy that goes on.'],
        ['Useful energy', 'The energy we wanted, such as light from a lamp or sound from a radio.'],
        ['Stored energy', 'Energy that waits until it is needed, for example in food or in a battery.'],
        ['Turbine', 'A wheel with blades that water, steam or wind can turn.'],
        ['Generator', 'A machine that changes motion into electric energy. A small one on a bicycle is called a dynamo.'],
        ['Unit', 'Here: one small portion of energy. Scientists measure energy in joules.'],
      ],
      id: [
        ['Energi', 'Yang diperlukan supaya sesuatu bergerak, menyala, berbunyi, atau menjadi hangat.'],
        ['Rantai energi', 'Benda-benda yang berurutan dengan panah di antaranya. Setiap panah menunjukkan bentuk energi yang diteruskan.'],
        ['Energi berguna', 'Energi yang kita inginkan, misalnya cahaya dari lampu atau bunyi dari radio.'],
        ['Energi tersimpan', 'Energi yang menunggu sampai diperlukan, misalnya dalam makanan atau baterai.'],
        ['Turbin', 'Roda berbilah yang dapat diputar oleh air, uap, atau angin.'],
        ['Generator', 'Mesin yang mengubah energi gerak menjadi energi listrik. Generator kecil di sepeda disebut dinamo.'],
        ['Satuan', 'Di sini: satu porsi kecil energi. Ilmuwan mengukur energi dalam joule.'],
      ],
    },
    misconceptions: {
      en: [
        ['When the battery is empty, its energy is gone.', 'The energy went into the air and the walls as light and heat. It is spread out so thinly that we cannot use it again.'],
        ['A power station makes energy out of nothing.', 'It only changes the form. Without falling water, wind, sunlight or fuel no electric energy comes out.'],
        ['A lamp turns all its electric energy into light.', 'A part always becomes heat. In an old bulb it is by far the greater part.'],
        ['Only machines need energy.', 'Plants need light and people need food. Your body also gives off a lot of heat when you run.'],
      ],
      id: [
        ['Kalau baterai habis, energinya hilang.', 'Energinya sudah pergi ke udara dan dinding sebagai cahaya dan panas. Energi itu menyebar begitu tipis sehingga tidak bisa kita pakai lagi.'],
        ['Pembangkit listrik membuat energi dari ketiadaan.', 'Pembangkit hanya mengubah bentuk energi. Tanpa air yang jatuh, angin, cahaya Matahari, atau bahan bakar, tidak ada energi listrik yang keluar.'],
        ['Lampu mengubah semua energi listriknya menjadi cahaya.', 'Sebagian pasti menjadi panas. Pada lampu pijar, bagian yang menjadi panas jauh lebih besar.'],
        ['Hanya mesin yang memerlukan energi.', 'Tumbuhan memerlukan cahaya dan manusia memerlukan makanan. Tubuhmu juga mengeluarkan banyak panas ketika kamu berlari.'],
      ],
    },
    realWorld: {
      en: [
        'At the Cirata reservoir in West Java, falling water turns turbines. Solar panels float on the same lake.',
        'Touch the back of a television or the charger of a phone after an hour. The warmth is energy that did not become a picture or fill the battery.',
        'After a run you are hot and you sweat. Your body gets rid of the heat that your muscles made.',
        'A solar lamp in the garden stores electric energy in a battery by day and turns it into light at night.',
      ],
      id: [
        'Di Waduk Cirata, Jawa Barat, air yang jatuh memutar turbin. Di waduk yang sama, panel surya terapung di atas air.',
        'Sentuh bagian belakang televisi atau pengisi daya ponsel setelah satu jam. Rasa hangat itu adalah energi yang tidak menjadi gambar dan tidak masuk ke baterai.',
        'Setelah berlari kamu kepanasan dan berkeringat. Tubuhmu membuang panas yang dihasilkan otot.',
        'Lampu taman tenaga surya menyimpan energi listrik dalam baterai pada siang hari dan mengubahnya menjadi cahaya pada malam hari.',
      ],
    },
    questions: {
      en: [
        { q: 'Draw the energy chain of a television that gets its energy from a high lake.', a: 'Lake → turbine → generator → television. On the arrows: motion, motion, electric energy. At the end light and sound come out, and heat at every step.' },
        { q: 'Where did the energy in a banana come from?', a: 'From sunlight. The banana plant stored the energy of the light in its fruit.' },
        { q: 'Why do people replace old bulbs with LED lamps?', a: 'For the same light an LED lamp needs much less electric energy, because less of it becomes heat.' },
      ],
      id: [
        { q: 'Gambarlah rantai energi sebuah televisi yang energinya berasal dari waduk.', a: 'Waduk → turbin → generator → televisi. Pada panahnya: gerak, gerak, energi listrik. Di ujung rantai keluar cahaya dan bunyi, dan di setiap langkah ada panas.' },
        { q: 'Dari mana asal energi di dalam pisang?', a: 'Dari cahaya Matahari. Pohon pisang menyimpan energi cahaya itu di dalam buahnya.' },
        { q: 'Mengapa orang mengganti lampu pijar dengan lampu LED?', a: 'Untuk cahaya yang sama, lampu LED memerlukan jauh lebih sedikit energi listrik, karena lebih sedikit yang menjadi panas.' },
      ],
    },
    quiz: {
      en: [
        { q: 'In the sim, send 100 units from the battery into the old bulb. How many units come out as light?', options: [
          { text: '100', why: 'That is what goes in. Look at the number on the arrow behind the bulb.' },
          { text: '5', why: 'Only 5 of 100 units leave the old bulb as light. The others warm the air.', right: true },
          { text: '95', why: 'That is the heat.' },
          { text: '30', why: 'That is the LED lamp, not the old bulb.' },
        ] },
        { q: 'The motor of a fan gets 100 units of electric energy. 70 units become motion. What about the other 30?', options: [
          { text: 'They have disappeared.', why: 'Energy does not disappear. Feel the motor of a fan that has been running for a while.' },
          { text: 'They stay in the socket for the next time.', why: 'They did go into the motor. They only came out in another form.' },
          { text: 'The cable is too long, so they never arrived.', why: 'The 100 units did arrive at the motor.' },
          { text: 'They became heat and a little sound.', why: 'The motor gets warm and hums. 70 and 30 together are the 100 units that went in.', right: true },
        ] },
        { q: 'Which chain is in the right order?', options: [
          { text: 'high lake → turbine → generator → lamp', why: 'Moving water turns the turbine, the turbine turns the generator, and the generator gives the lamp electric energy.', right: true },
          { text: 'high lake → generator → turbine → lamp', why: 'The generator needs a turning wheel. The water must turn the turbine first.' },
          { text: 'lamp → generator → turbine → high lake', why: 'This is backwards. The energy starts in the lake and comes out as light.' },
        ] },
        { q: 'You want 30 units of light. The LED lamp needs 100 units of electric energy for that. How many does the old bulb need?', options: [
          { text: '100, because it is also a lamp', why: 'From 100 units the old bulb makes only 5 units of light.' },
          { text: '130', why: 'Try it with numbers: 100 units give 5 units of light. How often do you need 5 to get 30?' },
          { text: '600', why: '100 units give 5 units of light, and 6 × 5 = 30. So it needs 6 × 100 = 600 units.', right: true },
          { text: '30', why: 'Then all the energy would have to become light. A part of it always becomes heat.' },
        ] },
      ],
      id: [
        { q: 'Di simulasi, kirim 100 satuan dari baterai ke lampu pijar. Berapa satuan yang keluar sebagai cahaya?', options: [
          { text: '100', why: 'Itu yang masuk. Lihat angka di panah setelah lampu.' },
          { text: '5', why: 'Hanya 5 dari 100 satuan keluar dari lampu pijar sebagai cahaya. Yang lain menghangatkan udara.', right: true },
          { text: '95', why: 'Itu panasnya.' },
          { text: '30', why: 'Itu lampu LED, bukan lampu pijar.' },
        ] },
        { q: 'Motor kipas angin menerima 100 satuan energi listrik. 70 satuan menjadi gerak. Bagaimana dengan 30 satuan yang lain?', options: [
          { text: 'Sudah hilang.', why: 'Energi tidak hilang. Rasakan motor kipas yang sudah menyala cukup lama.' },
          { text: 'Tetap di stopkontak untuk dipakai lain kali.', why: 'Energi itu sudah masuk ke motor, hanya keluar dalam bentuk lain.' },
          { text: 'Kabelnya terlalu panjang, jadi tidak pernah sampai.', why: 'Ke-100 satuan itu sudah sampai di motor.' },
          { text: 'Menjadi panas dan sedikit bunyi.', why: 'Motornya hangat dan berdengung. 70 ditambah 30 sama dengan 100 satuan yang masuk.', right: true },
        ] },
        { q: 'Rantai mana yang urutannya benar?', options: [
          { text: 'waduk → turbin → generator → lampu', why: 'Air yang mengalir memutar turbin, turbin memutar generator, dan generator memberi energi listrik ke lampu.', right: true },
          { text: 'waduk → generator → turbin → lampu', why: 'Generator memerlukan roda yang berputar. Air harus memutar turbin dulu.' },
          { text: 'lampu → generator → turbin → waduk', why: 'Ini terbalik. Energinya berawal di waduk dan keluar sebagai cahaya.' },
        ] },
        { q: 'Kamu ingin 30 satuan cahaya. Untuk itu lampu LED memerlukan 100 satuan energi listrik. Berapa yang diperlukan lampu pijar?', options: [
          { text: '100, karena sama-sama lampu', why: 'Dari 100 satuan, lampu pijar hanya menghasilkan 5 satuan cahaya.' },
          { text: '130', why: 'Coba hitung: 100 satuan memberi 5 satuan cahaya. Berapa kali 5 supaya menjadi 30?' },
          { text: '600', why: '100 satuan memberi 5 satuan cahaya, dan 6 × 5 = 30. Jadi perlu 6 × 100 = 600 satuan.', right: true },
          { text: '30', why: 'Kalau begitu semua energi harus menjadi cahaya. Padahal sebagian selalu menjadi panas.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students can build an energy chain, name the forms of energy in it, and show with their own numbers that no energy is missing at the end.',
        time: 'One lesson of 35 minutes: 5 to predict, 20 for the lab, 10 to talk. “Try this” and the quiz fit into a second lesson.',
        before: [
          'Hold up a torch and ask: “Where is the light before I switch it on? And where is it after I switch it off?” Collect ideas without judging them.',
          'Let everybody write the prediction about the battery and the old bulb. Ask for a number and for a place.',
          'The numbers are typical values, rounded. Real ones: old bulb 2 to 10 of 100 units, LED lamp 30 to 50, kettle 80 to 90, a cyclist 17 to 23, solar panel 15 to 23, crop plants 1 to 2 (in the grains alone less than 1), loudspeaker about 1, turbine in a power station about 90. A bicycle dynamo reaches 40 to 70 and a generator in a power station 98; the sim uses 80 for both.',
        ],
        during: [
          'In step 2 only the lamp changes. Ask: “Why is this a fair comparison?”',
          'When a part does not fit, the text under the picture names what it needs. Let the students read it aloud before they tap again.',
          'With 100 units of sunlight the plant keeps only 1. “Less than 1” means that there is something left, but not a whole unit.',
          'The kettle is a good moment to talk about the word “useful”: here heat is just what we want, as long as it is in the water.',
        ],
        after: [
          'Write “Sent = Useful + Spread” on the board only after the students have added their rows.',
          'Ask what a person means who says “We must not waste energy”, if no energy disappears. (Spread-out heat cannot be used again, and fuel has to be burned to replace it.)',
          'Ask what happens to the light in the end. (It warms the walls a little. The room is dark as soon as the lamp is off, although no energy has disappeared.)',
        ],
        answers: [
          'Prediction: 5 units come out as light, and 95 spread out as heat.',
          'Step 1: 5 useful, 95 spread. Step 2, LED lamp: 30 useful, 70 spread.',
          'Step 3, high lake → turbine → generator → kettle: 61 useful, 39 spread (10 at the turbine, 18 at the generator, 11 at the kettle).',
          'Step 4, the same chain with 1,000 units: 612 useful, 388 spread.',
          'Step 5: every sum is as large as “Sent”: 100, 100, 100 and 1,000.',
          'Task 1: high lake, turbine and generator (1 unit of sound from 100). Also possible: Sun and solar panel, or bananas, child and generator. From 100 units both give less than 1 unit of sound.',
          'Task 2: Sun → solar panel → LED lamp gives 6 units. Sun → rice plant → child → generator → LED lamp gives less than 1. With 10,000 units it is 600 and 5.',
          'Task 3: 10,000 units. The rice plant stores 100 of them and the child turns 20 into motion. With 1,000 units only 2 come out.',
        ],
        listen: '“The energy is used up.” Ask the student to point at the bar under the picture and to add the numbers. Another one: “The battery pushes 100 units of light into the lamp.” What goes in is electric energy, and only a part of it becomes light.',
        oneDevice: 'Show the picture on the projector. Hand out the names of the parts on paper. Students stand up in the order of the chain, and the class says which form of energy each one passes on. Then build the chain on the screen and send the units. One student writes the table on the board.',
      },
      id: {
        goal: 'Siswa dapat menyusun rantai energi, menyebutkan bentuk energi di dalamnya, dan menunjukkan dengan angkanya sendiri bahwa pada akhirnya tidak ada energi yang kurang.',
        time: 'Satu jam pelajaran, 35 menit: 5 untuk prediksi, 20 untuk lab, 10 untuk diskusi. “Coba ini” dan kuis cocok untuk jam pelajaran berikutnya.',
        before: [
          'Angkat sebuah senter dan tanyakan: “Di mana cahayanya sebelum saya menyalakan senter ini? Dan di mana setelah saya mematikannya?” Kumpulkan pendapat tanpa menilainya.',
          'Minta semua siswa menulis prediksi tentang baterai dan lampu pijar. Mintalah satu angka dan satu tempat.',
          'Angka-angkanya nilai umum yang dibulatkan. Nilai sebenarnya: lampu pijar 2 sampai 10 dari 100 satuan, lampu LED 30 sampai 50, teko listrik 80 sampai 90, pesepeda 17 sampai 23, panel surya 15 sampai 23, tanaman pangan 1 sampai 2 (di bulirnya saja kurang dari 1), pengeras suara sekitar 1, turbin di pembangkit listrik sekitar 90. Dinamo sepeda mencapai 40 sampai 70 dan generator di pembangkit listrik 98; simulasi memakai 80 untuk keduanya.',
        ],
        during: [
          'Pada langkah 2 hanya lampunya yang diganti. Tanyakan: “Mengapa perbandingan ini adil?”',
          'Kalau sebuah bagian tidak cocok, teks di bawah gambar menyebutkan apa yang diperlukannya. Minta siswa membacanya keras-keras sebelum mengetuk lagi.',
          'Dari 100 satuan cahaya Matahari, tanaman hanya menyimpan 1. “Kurang dari 1” berarti masih ada sisa, tetapi tidak sampai satu satuan utuh.',
          'Teko listrik cocok untuk membahas kata “berguna”: di sini panas justru yang kita inginkan, asalkan ada di dalam air.',
        ],
        after: [
          'Tulis “Dikirim = Berguna + Menyebar” di papan tulis hanya setelah siswa menjumlahkan baris-barisnya.',
          'Tanyakan apa maksud orang yang berkata “Jangan boros energi”, padahal energi tidak hilang. (Panas yang sudah menyebar tidak bisa dipakai lagi, dan untuk menggantinya bahan bakar harus dibakar.)',
          'Tanyakan apa yang akhirnya terjadi dengan cahaya. (Cahaya sedikit menghangatkan dinding. Begitu lampu dimatikan, ruangan langsung gelap, meskipun energinya tidak hilang.)',
        ],
        answers: [
          'Prediksi: 5 satuan keluar sebagai cahaya, dan 95 menyebar menjadi panas.',
          'Langkah 1: berguna 5, menyebar 95. Langkah 2, lampu LED: berguna 30, menyebar 70.',
          'Langkah 3, waduk → turbin → generator → teko listrik: berguna 61, menyebar 39 (10 di turbin, 18 di generator, 11 di teko).',
          'Langkah 4, rantai yang sama dengan 1.000 satuan: berguna 612, menyebar 388.',
          'Langkah 5: setiap jumlah sama besar dengan “Dikirim”: 100, 100, 100, dan 1.000.',
          'Tugas 1: waduk, turbin, dan generator (1 satuan bunyi dari 100). Bisa juga Matahari dan panel surya, atau pisang, anak bersepeda, dan generator. Dari 100 satuan, keduanya memberi kurang dari 1 satuan bunyi.',
          'Tugas 2: Matahari → panel surya → lampu LED memberi 6 satuan. Matahari → tanaman padi → anak bersepeda → generator → lampu LED memberi kurang dari 1. Dengan 10.000 satuan hasilnya 600 dan 5.',
          'Tugas 3: 10.000 satuan. Tanaman padi menyimpan 100 dan anak itu mengubah 20 menjadi gerak. Dengan 1.000 satuan hanya keluar 2.',
        ],
        listen: '“Energinya habis.” Minta siswa menunjuk batang di bawah gambar dan menjumlahkan angka-angkanya. Yang lain: “Baterai mengirim 100 satuan cahaya ke lampu.” Yang masuk adalah energi listrik, dan hanya sebagian yang menjadi cahaya.',
        oneDevice: 'Tampilkan gambar dengan proyektor. Bagikan nama-nama bagian di atas kertas. Siswa berdiri sesuai urutan rantai, dan kelas menyebutkan bentuk energi yang diteruskan masing-masing. Lalu susun rantai itu di layar dan kirim satuannya. Satu siswa menulis tabelnya di papan tulis.',
      },
    },
  },
};
