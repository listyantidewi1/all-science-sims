// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Measure how long a sound needs for the same distance through different things.',
      'Find out what changes the loudness at the ear and what changes the time.',
      'Explain with particles how a sound gets from one place to another, and what it needs for this.',
      'Change only one thing at a time.',
    ],
    id: [
      'Mengukur berapa lama bunyi menempuh jarak yang sama lewat benda yang berbeda-beda.',
      'Menyelidiki apa yang mengubah keras bunyi di telinga dan apa yang mengubah waktunya.',
      'Menjelaskan dengan partikel bagaimana bunyi berpindah dari satu tempat ke tempat lain, dan apa yang diperlukannya.',
      'Mengubah satu hal saja setiap kali.',
    ],
  },
  tryThis: {
    en: [
      'Ring the clock in empty space, then in air. What does the clock do each time? What do the red particles do?',
      'Take the steel pipe at 100 m. Can you change the loudness at the ear without changing the time? Find two ways.',
      'Let the sound go through 20 m of air and write down the time. Now find another way and a distance with nearly the same time (not more than 3 ms apart).',
    ],
    id: [
      'Bunyikan jam di ruang hampa, lalu di udara. Apa yang terjadi pada jamnya? Apa yang terjadi pada partikel merah?',
      'Pakai pipa baja pada jarak 100 m. Bisakah kamu mengubah keras bunyi di telinga tanpa mengubah waktunya? Temukan dua cara.',
      'Biarkan bunyi melewati 20 m udara dan tulis waktunya. Sekarang cari jalur lain dan jarak yang waktunya hampir sama (selisihnya paling banyak 3 ms).',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'All things are made of tiny particles. When a clock rings, its bells shake and push the particles beside them. These push the next ones, and so on. In this way the push travels on. We call it sound. The particles do not travel with it: each one only moves a little to and fro near its place.',
        'How fast the push gets on depends on how the particles hold together. In air they are far apart. A particle must first fly to the next one before it can pass the push on. In water they lie close together, so it goes faster. In wood and steel they are joined as if by stiff springs, and the push goes on almost at once. So sound is usually fastest in solids and slowest in gases. There are exceptions: in cork, which is a solid but soft, sound is slower than in water.',
        'Fast does not mean loud. In open air a sound spreads to all sides, so only a small part of it gets to your ear. A beam, a pipe or a tight string keeps the sound together and leads it to your ear. That is why it arrives louder. But the ear must touch the end. At the border between wood or steel and air nearly all of the sound turns back. Then little is left to hear, although the sound is just as fast.',
        'Without particles nobody passes the push on. In space, between the planets, there is almost nothing, so no sound can cross it. Astronauts outside their spaceship talk by radio. Radio waves do not need particles.',
        'The simulation makes some things simpler. It shows only the sound that takes the chosen way. The loudness comes from a simple model, and a real beam or pipe may do better or worse. Each kind of wood, steel or thread has its own speed, and in air the speed changes with the temperature. The particles are drawn many millions of times too big.',
      ],
      id: [
        'Semua benda tersusun dari partikel yang sangat kecil. Ketika jam berbunyi, loncengnya bergetar dan mendorong partikel di sampingnya. Partikel itu mendorong partikel berikutnya, begitu seterusnya. Dengan cara ini dorongannya merambat. Kita menyebutnya bunyi. Partikelnya tidak ikut pergi: setiap partikel hanya bergerak sedikit bolak-balik di dekat tempatnya.',
        'Seberapa cepat dorongan itu merambat bergantung pada bagaimana partikelnya terikat. Di udara partikel berjauhan. Sebuah partikel harus terbang dulu ke partikel berikutnya sebelum bisa meneruskan dorongan. Di air partikelnya berdekatan, jadi lebih cepat. Di kayu dan baja partikelnya terikat seperti dengan pegas yang kaku, dan dorongannya diteruskan hampir seketika. Karena itu, bunyi biasanya paling cepat di zat padat dan paling lambat di gas. Ada pengecualian: di gabus, zat padat yang lunak, bunyi lebih lambat daripada di air.',
        'Cepat tidak berarti keras. Di udara terbuka bunyi menyebar ke segala arah, jadi hanya sebagian kecil yang sampai ke telingamu. Balok, pipa, atau benang yang kencang menjaga bunyi tetap terkumpul dan mengantarnya ke telingamu. Karena itu bunyinya tiba lebih keras. Tetapi telinga harus menempel di ujungnya. Di batas antara kayu atau baja dan udara, hampir semua bunyi berbalik. Maka hanya sedikit yang terdengar, padahal bunyinya sama cepat.',
        'Tanpa partikel tidak ada yang meneruskan dorongan itu. Di luar angkasa, di antara planet-planet, hampir tidak ada apa-apa, jadi bunyi tidak bisa melewatinya. Astronaut di luar pesawatnya berbicara lewat radio. Gelombang radio tidak memerlukan partikel.',
        'Simulasi ini menyederhanakan beberapa hal. Yang ditampilkan hanya bunyi yang lewat jalur yang dipilih. Keras bunyinya berasal dari model sederhana; balok atau pipa sungguhan bisa lebih baik atau lebih buruk. Setiap jenis kayu, baja, atau benang punya kecepatan sendiri, dan di udara kecepatannya berubah menurut suhu. Partikel digambar berjuta-juta kali terlalu besar.',
      ],
    },
    figure: {
      caption: {
        en: 'The same push, a short moment after the start. In air a particle must first fly to its neighbour. In steel the particles are joined as if by stiff springs, so the push is already far ahead. In empty space nothing can pass the push on. The picture is not to scale.',
        id: 'Dorongan yang sama, sesaat setelah mulai. Di udara sebuah partikel harus terbang dulu ke tetangganya. Di baja partikelnya terikat seperti dengan pegas yang kaku, jadi dorongannya sudah jauh di depan. Di ruang hampa tidak ada yang bisa meneruskan dorongan. Gambar ini tidak berskala.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const ball = (x, y, on) => `<circle cx="${x}" cy="${y}" r="8" fill="${on ? '#dc2626' : '#5b8db0'}" stroke="currentColor" stroke-width="1.2"/>`;
        const spring = (a, b, y) => { let d = `M${a} ${y}`; for (let i = 1; i < 6; i++) d += `L${(a + ((b - a) * i) / 6).toFixed(1)} ${y + (i % 2 ? -5 : 5)}`; return `<path d="${d}L${b} ${y}" class="o"/>`; };
        const plate = (y) => `<rect x="14" y="${y - 20}" width="9" height="40" rx="2" fill="#b91c1c"/>`;
        const push = (x, y) => `<path d="M30 ${y}H${x - 8}" stroke="#dc2626" stroke-width="3.5"/><path d="M${x} ${y}l-11 -6v12z" fill="#dc2626"/>`;
        const air = [52, 88, 146, 192, 238, 284, 330], steel = [32, 58, 84, 110, 136, 162, 188, 211, 232, 253, 279, 305, 331];
        return `
<svg viewBox="0 0 352 246" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Three rows. In air the push has reached the second particle, in steel the tenth, in empty space there is no particle', 'Tiga baris. Di udara dorongan baru sampai di partikel kedua, di baja sudah di partikel kesepuluh, di ruang hampa tidak ada partikel')}">
  <style>text{font:600 15px system-ui,sans-serif;fill:currentColor}.o{fill:none;stroke:currentColor;stroke-width:1.5;stroke-linejoin:round}</style>
  <text x="14" y="18">${L('Air: far apart', 'Udara: berjauhan')}</text>${plate(48)}${air.map((x, i) => ball(x, 48, i === 1)).join('')}${push(94, 72)}
  <text x="14" y="102">${L('Steel: firmly joined', 'Baja: terikat kuat')}</text>${plate(132)}${steel.slice(1).map((x, i) => spring(steel[i] + 8, x - 8, 132)).join('')}${steel.map((x, i) => ball(x, 132, i === 9)).join('')}${push(260, 156)}
  <text x="14" y="186">${L('Empty space: no particles', 'Ruang hampa: tanpa partikel')}</text>${plate(216)}<rect x="28" y="196" width="312" height="40" rx="4" class="o" stroke-dasharray="5 5"/><text x="184" y="221" text-anchor="middle">${L('nothing to push', 'tidak ada yang didorong')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Sound is a push that particles pass on to their neighbours. The particles themselves stay near their place.',
        'Sound needs particles. It cannot cross empty space.',
        'How fast a sound is depends on the material it goes through. In most solids it is faster than in water, and in water it is faster than in air.',
        'A louder sound is not a faster sound.',
        'How loud a sound arrives depends on how much of it gets to the ear: whether it spreads out, whether it is led along, and whether it can get from one thing into the next.',
      ],
      id: [
        'Bunyi adalah dorongan yang diteruskan partikel ke tetangganya. Partikelnya sendiri tetap di dekat tempatnya.',
        'Bunyi memerlukan partikel. Bunyi tidak bisa melewati ruang hampa.',
        'Kecepatan bunyi bergantung pada bahan yang dilewatinya. Di kebanyakan zat padat bunyi lebih cepat daripada di air, dan di air lebih cepat daripada di udara.',
        'Bunyi yang lebih keras bukan bunyi yang lebih cepat.',
        'Seberapa keras bunyi tiba bergantung pada seberapa banyak yang sampai ke telinga: apakah bunyinya menyebar, apakah ada yang mengantarnya, dan apakah bunyi bisa berpindah dari satu benda ke benda berikutnya.',
      ],
    },
    vocabulary: {
      en: [
        ['Particle', 'One of the tiny bits that every thing is made of. Far too small to see.'],
        ['Medium', 'The material that a sound goes through, for example air, water or steel.'],
        ['Empty space (vacuum)', 'A place without air and without anything else.'],
        ['Speed of sound', 'How far a sound gets in one second. It is measured in metres per second (m/s).'],
        ['Millisecond (ms)', 'One thousandth of a second. 1,000 ms are 1 second.'],
        ['Loudness', 'How strong a sound is for the ear. Scientists measure it in decibels (dB).'],
        ['Eardrum', 'A thin skin in the ear that shakes when sound arrives.'],
      ],
      id: [
        ['Partikel', 'Salah satu bagian sangat kecil yang menyusun setiap benda. Terlalu kecil untuk dilihat.'],
        ['Medium', 'Bahan yang dilewati bunyi, misalnya udara, air, atau baja. Disebut juga zat perantara.'],
        ['Ruang hampa', 'Tempat tanpa udara dan tanpa apa pun.'],
        ['Cepat rambat bunyi', 'Seberapa jauh bunyi merambat dalam satu detik. Satuannya meter per detik (m/s).'],
        ['Milidetik (ms)', 'Seperseribu detik. 1.000 ms sama dengan 1 detik.'],
        ['Keras bunyi', 'Seberapa kuat bunyi terdengar di telinga. Ilmuwan mengukurnya dalam desibel (dB).'],
        ['Gendang telinga', 'Kulit tipis di dalam telinga yang bergetar ketika bunyi tiba.'],
      ],
    },
    misconceptions: {
      en: [
        ['A loud sound gets there earlier than a quiet one.', 'Both need the same time. A louder ring pushes harder, but the particles do not pass the push on any faster.'],
        ['Sound is louder through steel because it is faster there.', 'It is louder because the pipe leads the sound straight to the ear. Take the ear off the end: the time stays the same, but there is hardly anything to hear.'],
        ['The air flies from the clock to the ear.', 'Look at a red particle. It shakes and is then back in its place. Only the push travels on.'],
        ['You can hear an explosion in space if it is big enough.', 'Between a rocket and you there are no particles that could pass the push on. Films add the sound later.'],
      ],
      id: [
        ['Bunyi yang keras tiba lebih dulu daripada bunyi yang pelan.', 'Keduanya memerlukan waktu yang sama. Bunyi yang lebih keras mendorong lebih kuat, tetapi partikel tidak meneruskannya lebih cepat.'],
        ['Bunyi lebih keras lewat baja karena di sana bunyi lebih cepat.', 'Bunyinya lebih keras karena pipa mengantarnya langsung ke telinga. Jauhkan telinga dari ujungnya: waktunya tetap sama, tetapi hampir tidak ada yang terdengar.'],
        ['Udara terbang dari jam ke telinga.', 'Perhatikan satu partikel merah. Partikel itu bergetar lalu kembali ke tempatnya. Yang merambat hanya dorongannya.'],
        ['Ledakan di luar angkasa bisa terdengar kalau cukup besar.', 'Di antara roket dan kamu tidak ada partikel yang bisa meneruskan dorongan. Di film, bunyinya ditambahkan kemudian.'],
      ],
    },
    realWorld: {
      en: [
        'Lay your ear on a wooden table and let a friend scratch it gently at the other end. Then lift your head a little. Compare.',
        'Make a telephone from two paper cups and 10 m of thread. Pull the thread tight and speak quietly. What happens when it hangs loose, or when somebody holds it?',
        'In 1808 Jean-Baptiste Biot worked with an iron water pipe in Paris that was 951 m long. Somebody struck one end. At the other end he heard two sounds, the second one about 2.5 seconds after the first. The first had come through the iron, the second through the air.',
        'In 1826 a bell was struck under water in Lake Geneva, and at the same moment gunpowder flashed above the water. In a boat far away the time between the flash and the sound was measured. The result was 1,435 metres in one second, in water of 8 °C.',
        'Whales and dolphins call each other under water. Doctors use a stethoscope: its tube leads the sound of the heart to the ear.',
        'Stay safe: never go near a railway track to listen, and put your head under water only when an adult is with you.',
      ],
      id: [
        'Tempelkan telingamu di meja kayu dan minta temanmu menggaruk pelan ujung yang lain. Lalu angkat kepalamu sedikit. Bandingkan.',
        'Buat telepon dari dua gelas kertas dan 10 m benang. Rentangkan benangnya kencang dan bicaralah pelan. Apa yang terjadi kalau benangnya kendur, atau kalau ada yang memegangnya?',
        'Pada tahun 1808 Jean-Baptiste Biot memakai pipa air dari besi di Paris yang panjangnya 951 m. Seseorang memukul satu ujungnya. Di ujung lain ia mendengar dua bunyi; yang kedua kira-kira 2,5 detik setelah yang pertama. Yang pertama datang lewat besi, yang kedua lewat udara.',
        'Pada tahun 1826 sebuah lonceng dipukul di bawah air di Danau Jenewa, dan pada saat yang sama bubuk mesiu dinyalakan di atas air. Di perahu yang jauh, waktu antara kilatan dan bunyi diukur. Hasilnya 1.435 meter dalam satu detik, di air bersuhu 8 °C.',
        'Paus dan lumba-lumba saling memanggil di bawah air. Dokter memakai stetoskop: selangnya mengantar bunyi jantung ke telinga.',
        'Jaga keselamatan: jangan pernah mendekati rel kereta untuk mendengarkan, dan masukkan kepalamu ke dalam air hanya kalau ada orang dewasa yang menemani.',
      ],
    },
    questions: {
      en: [
        { q: 'You see lightning and count three seconds until you hear the thunder. How far away was the lightning?', a: 'About 1 km. Sound goes about 340 m through the air in one second, so in three seconds about 1,000 m. The light needs almost no time.' },
        { q: 'Why does a string telephone stop working when somebody holds the string between two fingers?', a: 'The fingers take up the shaking. The part of the string behind them is no longer pushed.' },
        { q: 'A neighbour drills into the wall two floors below. Why do you hear it so clearly?', a: 'The drill shakes the wall directly. The wall leads the sound through the house and then shakes the air in your room over a large area.' },
      ],
      id: [
        { q: 'Kamu melihat kilat dan menghitung tiga detik sampai mendengar guntur. Seberapa jauh kilatnya?', a: 'Kira-kira 1 km. Di udara bunyi menempuh kira-kira 340 m dalam satu detik, jadi dalam tiga detik kira-kira 1.000 m. Cahaya hampir tidak memerlukan waktu.' },
        { q: 'Mengapa telepon benang tidak bekerja lagi kalau benangnya dijepit dengan dua jari?', a: 'Jari menyerap getarannya. Bagian benang di belakangnya tidak terdorong lagi.' },
        { q: 'Tetangga mengebor dinding dua lantai di bawahmu. Mengapa bunyinya terdengar begitu jelas?', a: 'Bor menggetarkan dinding secara langsung. Dinding mengantar bunyinya ke seluruh rumah, lalu menggetarkan udara di kamarmu dengan permukaan yang luas.' },
      ],
    },
    quiz: {
      en: [
        { q: 'In the simulation, choose the wooden beam and 40 m. The ear touches the end. After how many milliseconds does the ring arrive?', options: [
          { text: '4 ms', why: 'That would be 10,000 m in one second. No wood is that fast.' },
          { text: '10 ms', why: 'Right. The sound goes 4,000 m through the wood in one second (1,000 ms), so 40 m in 10 ms.', right: true },
          { text: '25 ms', why: 'That is the time for 100 m. Check the distance.' },
          { text: '117 ms', why: 'That is the time for 40 m of air.' },
        ] },
        { q: 'You make the ring of the clock louder. Everything else stays the same. What happens to the time until it arrives?', options: [
          { text: 'It gets shorter, because a loud sound has more force.', why: 'It pushes harder, but the particles do not pass the push on faster. Try it with the slider.' },
          { text: 'It gets longer, because the pushes are bigger.', why: 'Bigger pushes do not need more time. Try it with the slider.' },
          { text: 'It stays the same.', why: 'Right. Only the loudness at the ear changes. The time depends on the material and on the distance.', right: true },
        ] },
        { q: 'Two astronauts float outside their spaceship. Their radios are broken. How can one still hear the other?', options: [
          { text: 'They press their helmets together and speak.', why: 'Right. The shaking goes from one helmet into the other, and then into the air inside it.', right: true },
          { text: 'They shout as loudly as they can.', why: 'Between them there are no particles. However loud they shout, nothing passes the push on.' },
          { text: 'They float so close that only a hand would fit between them.', why: 'Even a small gap of empty space stops the sound. They must touch.' },
        ] },
        { q: 'Your ear lies on a table, and a friend taps at the other end. You lift your head a little, and the tapping is much quieter. Why?', options: [
          { text: 'Sound is slower in air than in wood, so it is quieter.', why: 'Slow and quiet are two different things. A slow sound can be loud, like thunder.' },
          { text: 'Air cannot carry sound.', why: 'It can. You hear nearly everything through air.' },
          { text: 'When you lift your head, the wood no longer shakes.', why: 'The wood shakes just as before. Your friend taps in the same way.' },
          { text: 'Only a little of the sound gets out of the wood into the air.', why: 'Right. At the border most of it turns back into the wood. If the ear touches the wood, the shaking goes straight into the head.', right: true },
        ] },
      ],
      id: [
        { q: 'Di simulasi, pilih balok kayu dan jarak 40 m. Telinga menempel di ujungnya. Setelah berapa milidetik bunyinya tiba?', options: [
          { text: '4 ms', why: 'Itu berarti 10.000 m dalam satu detik. Tidak ada kayu yang secepat itu.' },
          { text: '10 ms', why: 'Benar. Di kayu bunyi menempuh 4.000 m dalam satu detik (1.000 ms), jadi 40 m dalam 10 ms.', right: true },
          { text: '25 ms', why: 'Itu waktu untuk 100 m. Periksa jaraknya.' },
          { text: '117 ms', why: 'Itu waktu untuk 40 m udara.' },
        ] },
        { q: 'Kamu membuat bunyi jam lebih keras. Yang lain tetap sama. Apa yang terjadi pada waktu sampai bunyinya tiba?', options: [
          { text: 'Menjadi lebih singkat, karena bunyi keras punya gaya lebih besar.', why: 'Dorongannya memang lebih kuat, tetapi partikel tidak meneruskannya lebih cepat. Coba dengan penggeser.' },
          { text: 'Menjadi lebih lama, karena dorongannya lebih besar.', why: 'Dorongan yang lebih besar tidak memerlukan waktu lebih lama. Coba dengan penggeser.' },
          { text: 'Tetap sama.', why: 'Benar. Yang berubah hanya keras bunyi di telinga. Waktunya bergantung pada bahan dan jaraknya.', right: true },
        ] },
        { q: 'Dua astronaut melayang di luar pesawatnya. Radio mereka rusak. Bagaimana supaya yang satu masih bisa mendengar yang lain?', options: [
          { text: 'Mereka menempelkan helm mereka lalu berbicara.', why: 'Benar. Getarannya berpindah dari helm yang satu ke helm yang lain, lalu ke udara di dalamnya.', right: true },
          { text: 'Mereka berteriak sekeras-kerasnya.', why: 'Di antara mereka tidak ada partikel. Sekeras apa pun mereka berteriak, tidak ada yang meneruskan dorongannya.' },
          { text: 'Mereka saling mendekat sampai jaraknya hanya selebar tangan.', why: 'Celah kecil ruang hampa pun menghentikan bunyi. Helm mereka harus bersentuhan.' },
        ] },
        { q: 'Telingamu menempel di meja, dan temanmu mengetuk ujung yang lain. Kamu mengangkat kepala sedikit, dan ketukannya jauh lebih pelan. Mengapa?', options: [
          { text: 'Bunyi lebih lambat di udara daripada di kayu, jadi lebih pelan.', why: 'Lambat dan pelan adalah dua hal yang berbeda. Bunyi yang lambat bisa keras, misalnya guntur.' },
          { text: 'Udara tidak bisa membawa bunyi.', why: 'Bisa. Hampir semua yang kamu dengar datang lewat udara.' },
          { text: 'Ketika kamu mengangkat kepala, kayunya tidak bergetar lagi.', why: 'Kayunya tetap bergetar seperti tadi. Temanmu mengetuk dengan cara yang sama.' },
          { text: 'Hanya sedikit bunyi yang keluar dari kayu ke udara.', why: 'Benar. Di batasnya sebagian besar bunyi berbalik ke dalam kayu. Kalau telinga menempel di kayu, getarannya langsung masuk ke kepala.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students measure that the time a sound needs depends on the material and the distance, not on the loudness, and explain with particles why nothing is heard through empty space.',
        time: 'One lesson of 35 minutes: 5 before, 20 with the simulation, 10 after. The string telephone needs a second lesson.',
        before: [
          'Let two students at a time lay an ear on a table while you scratch it very gently at the other end. Then they listen with the head lifted. Do not explain anything yet.',
          'Say what a millisecond is: one second cut into 1,000 equal parts.',
          'Everybody writes the prediction, also those who are not sure.',
        ],
        during: [
          'Pairs: one works the simulation, the other writes. They change places after four rows.',
          'Through air the ring needs about 15 seconds on the screen, because everything is shown 50 times slower.',
          'Ask: what have you changed since the last row? What have you kept the same?',
          'If it gets too noisy, switch off “Play what the ear hears”.',
        ],
        after: [
          'Read the table twice: first only the times, then only the loudness. Which rows have the same time but another loudness?',
          'Act it out: students stand in a row and pass on a gentle push, first with arms stretched and gaps between them, then shoulder to shoulder. Then take away everybody in the middle.',
          'Grade 6: divide the distance by the time in seconds, for example 100 m : 0.02 s = 5,000 m/s.',
        ],
        answers: [
          'Prediction and steps 1 and 2 (100 m, loudness 3): steel 20 ms, wood 25 ms, string 56 ms, water 68 ms, air 292 ms, empty space nothing. Loudness: steel 8, wood 7, string 6, water 5, air 3, empty space 0.',
          'Step 3, steel without the ear on the end: still 20 ms, loudness 1. Step 4, air with ring 5: still 292 ms, loudness 5. Step 5, air at 40 m: 117 ms, loudness 4.',
          'Try this 1: the clock shakes both times. In air the red particles shake one after the other and come back to their places. In empty space there are none.',
          'Try this 2: take the ear off the end (loudness 1) or change how loud the ring is (ring 1: loudness 6; ring 5: loudness 10). The time stays 20 ms. Another pitch changes neither.',
          'Try this 3: 20 m of air take 58 ms. The string at 100 m takes 56 ms. No other setting comes that close; water at 80 m takes 54 ms.',
        ],
        listen: '“It is louder because it is faster.” In the table the materials seem to say so. Ask for the two steel rows: the same time, but loudness 8 and 1. Also: “There was no sound because the clock did not ring.” In empty space the clock does shake.',
        oneDevice: 'Show the picture on the wall. Before each ring the class shows with fingers from 0 to 10 how loud it will be. One student rings, one reads the stopwatch, all fill in the printed worksheet.',
      },
      id: {
        goal: 'Siswa mengukur bahwa waktu yang diperlukan bunyi bergantung pada bahan dan jaraknya, bukan pada kerasnya, dan menjelaskan dengan partikel mengapa tidak ada yang terdengar lewat ruang hampa.',
        time: 'Satu jam pelajaran 35 menit: 5 menit pembuka, 20 menit dengan simulasi, 10 menit penutup. Telepon benang memerlukan satu jam pelajaran lagi.',
        before: [
          'Minta siswa berdua-dua menempelkan telinga di meja sementara Anda menggaruk ujung lainnya dengan sangat pelan. Lalu mereka mendengarkan dengan kepala terangkat. Jangan jelaskan apa pun dulu.',
          'Jelaskan apa itu milidetik: satu detik dibagi menjadi 1.000 bagian yang sama.',
          'Semua siswa menulis dugaan, juga yang belum yakin.',
        ],
        during: [
          'Berpasangan: satu siswa menjalankan simulasi, satu siswa menulis. Bertukar peran setelah empat baris.',
          'Lewat udara, bunyinya memerlukan kira-kira 15 detik di layar, karena semuanya ditampilkan 50 kali lebih lambat.',
          'Tanyakan: apa yang kamu ubah sejak baris terakhir? Apa yang tetap sama?',
          'Kalau kelas menjadi terlalu ramai, matikan “Putar bunyi yang didengar telinga”.',
        ],
        after: [
          'Baca tabelnya dua kali: mula-mula waktunya saja, lalu kerasnya saja. Baris mana yang waktunya sama tetapi kerasnya berbeda?',
          'Peragakan: siswa berdiri berbaris dan meneruskan dorongan pelan, mula-mula dengan tangan terentang dan ada jarak, lalu bahu dengan bahu. Kemudian semua yang di tengah keluar dari barisan.',
          'Kelas 6: bagi jarak dengan waktu dalam detik, misalnya 100 m : 0,02 s = 5.000 m/s.',
        ],
        answers: [
          'Dugaan serta langkah 1 dan 2 (100 m, bunyi 3): baja 20 ms, kayu 25 ms, benang 56 ms, air 68 ms, udara 292 ms, ruang hampa tidak ada. Kerasnya: baja 8, kayu 7, benang 6, air 5, udara 3, ruang hampa 0.',
          'Langkah 3, baja tanpa telinga di ujungnya: tetap 20 ms, keras 1. Langkah 4, udara dengan bunyi 5: tetap 292 ms, keras 5. Langkah 5, udara pada 40 m: 117 ms, keras 4.',
          'Coba ini 1: jamnya bergetar dua-duanya. Di udara partikel merah bergetar bergantian lalu kembali ke tempatnya. Di ruang hampa tidak ada partikel.',
          'Coba ini 2: jauhkan telinga dari ujungnya (keras 1) atau ubah keras bunyi jamnya (bunyi 1: keras 6; bunyi 5: keras 10). Waktunya tetap 20 ms. Mengubah nada tidak mengubah keduanya.',
          'Coba ini 3: 20 m udara memerlukan 58 ms. Benang pada 100 m memerlukan 56 ms. Tidak ada pengaturan lain yang sedekat itu; air pada 80 m memerlukan 54 ms.',
        ],
        listen: '“Bunyinya lebih keras karena lebih cepat.” Tabelnya memang sekilas tampak begitu. Minta siswa membandingkan dua baris baja: waktunya sama, tetapi kerasnya 8 dan 1. Juga: “Tidak ada bunyi karena jamnya tidak berbunyi.” Di ruang hampa jamnya tetap bergetar.',
        oneDevice: 'Tampilkan gambarnya di dinding. Sebelum setiap percobaan, siswa menunjukkan dengan jari dari 0 sampai 10 seberapa keras bunyinya nanti. Satu siswa membunyikan jam, satu siswa membaca stopwatch, dan semua mengisi lembar kerja yang dicetak.',
      },
    },
  },
};
