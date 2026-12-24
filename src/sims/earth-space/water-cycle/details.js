// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Name the places where water can be, and describe how it gets from one to the next.',
      'Measure how the strength of the Sun changes the amount of rain.',
      'Follow single drops and compare their ways.',
      'Check whether water gets lost on the way.',
    ],
    id: [
      'Menyebutkan tempat-tempat air berada, dan menjelaskan bagaimana air berpindah dari satu tempat ke tempat lain.',
      'Mengukur bagaimana kekuatan Matahari mengubah jumlah hujan.',
      'Mengikuti beberapa tetes dan membandingkan perjalanannya.',
      'Memeriksa apakah ada air yang hilang di perjalanan.',
    ],
  },
  tryThis: {
    en: [
      'Untick “Show the invisible vapour” and watch for a while. Which step of the water cycle can your eyes no longer see? What tells you that it still happens?',
      'Follow five drops. Write down the way of each one. How many went over the land? Did every drop make the same journey?',
      'Set the Sun to 0% and keep watching. What stops first, and what goes on for a while? Where is most of the water after 30 days?',
    ],
    id: [
      'Hapus centang “Tampilkan uap yang tidak terlihat” dan amati sebentar. Langkah mana dari siklus air yang tidak lagi terlihat? Apa yang menunjukkan bahwa langkah itu tetap terjadi?',
      'Ikuti lima tetes. Tulis perjalanan masing-masing. Berapa tetes yang melewati daratan? Apakah semua tetes menempuh perjalanan yang sama?',
      'Atur Matahari ke 0% dan amati terus. Apa yang berhenti lebih dulu, dan apa yang masih berlangsung sebentar? Di mana sebagian besar air setelah 30 hari?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'Water never stays in one place for ever. The Sun warms the sea, the rivers and the wet ground. A little of the water turns into a gas, called water vapour, and mixes with the air. This is evaporation. The water does not have to boil for that. A puddle dries at 27 °C too. Warm water only evaporates faster than cold water.',
        'You cannot see water vapour. It is in the air around you now. High up the air is cold, and there the vapour turns into tiny drops of water. This is condensation. Very many of these drops together are a cloud. One of them is only about 0.02 mm wide. About a million of them must join to make one raindrop. The large drops are too heavy for the air, so they fall. This is precipitation: rain, or snow where it is cold.',
        'Most rain falls straight back into the sea. The rest falls on the land, and there it can take many ways. Some of it runs into a river. Some of it sinks into the ground and moves on very slowly between the grains of sand. Some of it is taken up by roots, and the leaves give it back to the air as vapour. This is transpiration. So the water cycle is not one circle. It has many short ways and long ways.',
        'On all these ways no water is lost. It only changes its place and its form. On the real Earth about 97 of 100 parts of all water are in the sea. A drop stays in the air for about 9 days. In the sea it can stay for thousands of years.',
        'The simulation makes some things simpler. It shows a small piece of coast, and the amounts and times are made up so that you can watch them. Snow, ice and changing wind are left out. More Sun gives more rain here, because the sea is close by. In a desert the Sun is strong too, but there is hardly any water that could evaporate.',
      ],
      id: [
        'Air tidak pernah tinggal di satu tempat selamanya. Matahari menghangatkan laut, sungai, dan tanah yang basah. Sedikit air berubah menjadi gas yang disebut uap air dan bercampur dengan udara. Ini disebut penguapan atau evaporasi. Untuk itu air tidak perlu mendidih. Genangan air pada suhu 27 °C pun bisa mengering. Air hangat hanya menguap lebih cepat daripada air dingin.',
        'Uap air tidak bisa dilihat. Uap air ada di udara di sekitarmu sekarang. Di tempat yang tinggi udara dingin, dan di sana uap berubah menjadi titik-titik air yang sangat kecil. Ini disebut pengembunan atau kondensasi. Kumpulan titik air yang sangat banyak itu adalah awan. Lebar satu titik air di awan hanya sekitar 0,02 mm. Sekitar satu juta titik air harus bergabung untuk menjadi satu tetes hujan. Tetes yang besar terlalu berat bagi udara, jadi tetes itu jatuh. Ini disebut presipitasi: hujan, atau salju di tempat yang dingin.',
        'Sebagian besar hujan langsung jatuh kembali ke laut. Sisanya jatuh di daratan, dan di sana ada banyak jalan. Sebagian mengalir ke sungai. Sebagian meresap ke dalam tanah dan bergerak sangat lambat di antara butir pasir. Sebagian lagi diserap akar, lalu daun melepaskannya ke udara sebagai uap. Ini disebut transpirasi. Jadi siklus air bukan satu lingkaran saja. Ada banyak jalan pendek dan jalan panjang.',
        'Di semua jalan itu tidak ada air yang hilang. Air hanya berpindah tempat dan berubah wujud. Di Bumi yang sebenarnya, sekitar 97 dari 100 bagian air ada di laut. Satu tetes tinggal di udara selama kira-kira 9 hari. Di laut, tetes itu bisa tinggal ribuan tahun.',
        'Simulasi ini menyederhanakan beberapa hal. Yang ditampilkan hanya sepotong kecil pantai, dan jumlah serta waktunya dibuat supaya mudah diamati. Salju, es, dan angin yang berubah-ubah tidak dimasukkan. Di sini Matahari yang lebih kuat memberi lebih banyak hujan, karena laut ada di dekatnya. Di gurun Matahari juga kuat, tetapi hampir tidak ada air yang bisa menguap.',
      ],
    },
    figure: {
      caption: {
        en: 'The same water in three forms, as if you looked through a very strong magnifier. The drawing is not to scale: a raindrop is about 100 times as wide as a drop in a cloud.',
        id: 'Air yang sama dalam tiga bentuk, seolah-olah dilihat melalui kaca pembesar yang sangat kuat. Ukurannya tidak sesuai skala: lebar tetes hujan sekitar 100 kali lebar titik air di dalam awan.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const lens = (x) => `<circle cx="${x}" cy="94" r="47" fill="#cfe6f7"/><circle cx="${x}" cy="94" r="47" fill="none" stroke="currentColor" stroke-width="3"/>`;
        const gas = [[-28, -14], [-6, -31], [20, -22], [31, 6], [8, -2], [-17, 12], [-3, 31], [22, 28], [-33, 22]].map(([a, b]) => `<circle cx="${55 + a}" cy="${94 + b}" r="1.9" fill="#1d4ed8"/>`).join('');
        const fog = [[-30, -10], [-20, -26], [-8, -12], [4, -33], [14, -17], [29, -16], [34, 4], [20, 4], [3, 3], [-12, 8], [-26, 12], [-15, 26], [2, 20], [12, 33], [24, 21], [-3, 38], [-36, 3]].map(([a, b], i) => `<circle cx="${180 + a}" cy="${94 + b}" r="${4 + (i % 3) * 0.7}" fill="#3b82f6" stroke="#fff" stroke-width="1"/>`).join('');
        const arrow = (x) => `<path d="M${x - 11} 91h11v-7l12 10-12 10v-7h-11z" fill="#ea580c"/>`;
        return `
<svg viewBox="0 0 360 262" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Three magnifiers: single particles of vapour far apart, many tiny drops of a cloud, one large raindrop', 'Tiga kaca pembesar: partikel uap yang berjauhan, banyak titik air kecil di awan, satu tetes hujan besar')}">
  <style>text{font:15.5px system-ui,sans-serif;fill:currentColor;text-anchor:middle}.b{font:bold 17px system-ui,sans-serif}</style>
  ${lens(55)}${gas}${lens(180)}${fog}${lens(305)}
  <circle cx="305" cy="94" r="36" fill="#3b82f6"/><path d="M284 82a25 25 0 0 1 19-14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>
  ${arrow(117)}${arrow(242)}
  <text x="117" y="28">${L('it gets cold', 'mendingin')}</text><text x="243" y="28">${L('drops join', 'bergabung')}</text>
  <text x="55" y="164" class="b">${L('Vapour', 'Uap air')}</text><text x="180" y="164" class="b">${L('Cloud', 'Awan')}</text><text x="305" y="164" class="b">${L('Rain', 'Hujan')}</text>
  <text x="55" y="185">${L('invisible', 'tak terlihat')}</text><text x="180" y="185">${L('tiny drops', 'titik kecil')}</text><text x="305" y="185">${L('large drops', 'tetes besar')}</text>
  <path d="M305 198v14a10 10 0 0 1-10 10H65a10 10 0 0 1-10-10v-3" fill="none" stroke="#ea580c" stroke-width="4"/><path d="M45 210l10-13 10 13z" fill="#ea580c"/>
  <text x="180" y="248">${L('the Sun warms the water', 'Matahari menghangatkan air')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'The Sun drives the water cycle. Without its warmth hardly any water would go up into the air.',
        'Water evaporates at every temperature, not only when it boils at 100 °C.',
        'Water vapour is invisible. A cloud is made of tiny drops, so you can see it.',
        'Rain on the land can run into rivers, sink into the ground, or go back into the air through plants.',
        'Water is not lost. It only changes its place and its form.',
      ],
      id: [
        'Matahari menggerakkan siklus air. Tanpa panas Matahari, hampir tidak ada air yang naik ke udara.',
        'Air menguap pada setiap suhu, bukan hanya ketika mendidih pada 100 °C.',
        'Uap air tidak terlihat. Awan terdiri dari titik-titik air, karena itu awan bisa dilihat.',
        'Hujan di daratan bisa mengalir ke sungai, meresap ke dalam tanah, atau kembali ke udara lewat tumbuhan.',
        'Air tidak hilang. Air hanya berpindah tempat dan berubah wujud.',
      ],
    },
    vocabulary: {
      en: [
        ['Evaporation', 'Liquid water turns into water vapour and goes into the air.'],
        ['Water vapour', 'Water as a gas. It is mixed with the air, and you cannot see it.'],
        ['Condensation', 'Water vapour cools down and turns into tiny drops of water.'],
        ['Precipitation', 'Water that falls from the clouds, as rain, snow or hail.'],
        ['Transpiration', 'Plants give off water vapour through their leaves.'],
        ['Ground water', 'Water under the ground, in the gaps between sand, gravel and rock. Wells reach down to it.'],
        ['Runoff', 'Rain water that flows over the land into streams and rivers.'],
      ],
      id: [
        ['Penguapan (evaporasi)', 'Air cair berubah menjadi uap air dan masuk ke udara.'],
        ['Uap air', 'Air dalam wujud gas. Uap air bercampur dengan udara dan tidak bisa dilihat.'],
        ['Pengembunan (kondensasi)', 'Uap air mendingin dan berubah menjadi titik-titik air yang sangat kecil.'],
        ['Presipitasi', 'Air yang jatuh dari awan, sebagai hujan, salju, atau hujan es.'],
        ['Transpirasi', 'Tumbuhan melepaskan uap air lewat daunnya.'],
        ['Air tanah', 'Air di bawah permukaan tanah, di celah antara pasir, kerikil, dan batu. Sumur menjangkau air ini.'],
        ['Aliran permukaan', 'Air hujan yang mengalir di atas tanah menuju anak sungai dan sungai.'],
      ],
    },
    misconceptions: {
      en: [
        ['A cloud is water vapour.', 'Vapour is an invisible gas. A cloud is made of tiny drops of water or tiny pieces of ice.'],
        ['Water only evaporates when it boils.', 'Water evaporates at every temperature. Laundry dries without boiling.'],
        ['When a puddle dries, the water is gone.', 'It has gone into the air as vapour, or into the ground. Later it can fall as rain somewhere else.'],
        ['Every drop goes from the sea to the mountain and back in one big circle.', 'Many drops fall straight back into the sea. Others stay in the ground for a long time or go back into the air through a leaf.'],
      ],
      id: [
        ['Awan adalah uap air.', 'Uap adalah gas yang tidak terlihat. Awan terdiri dari titik air atau butir es yang sangat kecil.'],
        ['Air hanya menguap ketika mendidih.', 'Air menguap pada setiap suhu. Jemuran kering tanpa mendidih.'],
        ['Kalau genangan mengering, airnya hilang.', 'Air itu masuk ke udara sebagai uap, atau meresap ke dalam tanah. Nanti air itu bisa turun sebagai hujan di tempat lain.'],
        ['Setiap tetes pergi dari laut ke gunung dan kembali dalam satu lingkaran besar.', 'Banyak tetes langsung jatuh kembali ke laut. Tetes lain lama tinggal di dalam tanah atau kembali ke udara lewat daun.'],
      ],
    },
    realWorld: {
      en: [
        'Laundry dries faster in the sunshine than in the shade, but it dries in the shade too.',
        'Drops on the outside of a glass with ice water come from the air. Vapour has condensed on the cold glass.',
        'In the rainy season, warm seas around Indonesia send a great deal of vapour into the air, and wind brings it over the islands.',
        'Many families get their water from a well. In a long dry season the ground water sinks, and shallow wells can run dry.',
        'Fog on a mountain road is a cloud that touches the ground.',
      ],
      id: [
        'Jemuran lebih cepat kering di bawah sinar Matahari daripada di tempat teduh, tetapi di tempat teduh pun jemuran bisa kering.',
        'Tetes di bagian luar gelas berisi air es berasal dari udara. Uap air mengembun pada gelas yang dingin.',
        'Pada musim hujan, laut yang hangat di sekitar Indonesia mengirim banyak sekali uap ke udara, dan angin membawanya ke atas pulau-pulau.',
        'Banyak keluarga mengambil air dari sumur. Pada musim kemarau yang panjang, permukaan air tanah turun dan sumur dangkal bisa kering.',
        'Kabut di jalan pegunungan adalah awan yang menyentuh tanah.',
      ],
    },
    questions: {
      en: [
        { q: 'A plate of water stands in a cool, shady room. After some days it is empty. Nobody drank it. What happened?', a: 'The water evaporated. This also happens in the cool and in the shade, only more slowly than in the sunshine. The water is now in the air as vapour.' },
        { q: 'What would change if the forest on the mountain were cut down?', a: 'Fewer leaves would give water back to the air. More rain would run off quickly into the river, and less would sink into the ground.' },
        { q: 'The water in your glass is very old. Explain this sentence.', a: 'Hardly any new water is made. The same water has been going from the sea to the air, to the land and back for a very long time.' },
      ],
      id: [
        { q: 'Sepiring air diletakkan di ruangan yang sejuk dan teduh. Setelah beberapa hari piring itu kosong. Tidak ada yang meminumnya. Apa yang terjadi?', a: 'Airnya menguap. Hal itu juga terjadi di tempat yang sejuk dan teduh, hanya lebih lambat daripada di bawah sinar Matahari. Sekarang air itu ada di udara sebagai uap.' },
        { q: 'Apa yang akan berubah jika hutan di gunung ditebang?', a: 'Lebih sedikit daun yang mengembalikan air ke udara. Lebih banyak air hujan cepat mengalir ke sungai, dan lebih sedikit yang meresap ke dalam tanah.' },
        { q: 'Air di dalam gelasmu sudah sangat tua. Jelaskan kalimat ini.', a: 'Hampir tidak ada air baru yang terbentuk. Air yang sama sudah sangat lama berpindah dari laut ke udara, ke daratan, dan kembali lagi.' },
      ],
    },
    quiz: {
      en: [
        { q: 'In the sim, press Pause and add up the seven numbers yourself. Press “Go on”, wait a little, pause and add them up again. What do you find?', options: [
          { text: 'The second sum is smaller, because water evaporated.', why: 'The water that evaporated is still there. It is counted as vapour or as cloud.' },
          { text: 'Both sums are 100.', why: 'Every portion only changes its place. No water is lost and none is added.', right: true },
          { text: 'The second sum is greater, because it rained.', why: 'Rain is not new water. It was in the clouds before.' },
        ] },
        { q: 'A wet school yard dries on a cloudy day. The air has 26 °C. What happened to the water that did not run off?', options: [
          { text: 'It evaporated, although it was much colder than 100 °C.', why: 'Water evaporates at every temperature. At 100 °C it boils, and then it goes very fast.', right: true },
          { text: 'Nothing can evaporate at 26 °C, so it must have been wiped away.', why: 'Think of laundry. It dries on a cloudy day too.' },
          { text: 'It turned into nothing.', why: 'Water does not stop existing. It is in the air now, as vapour.' },
        ] },
        { q: 'You look up at a white cloud. What do you see?', options: [
          { text: 'Water vapour', why: 'Vapour is a gas that nobody can see.' },
          { text: 'Smoke that has soaked up water', why: 'A cloud can form without any smoke.' },
          { text: 'Very many tiny drops of water or pieces of ice', why: 'The drops are so small that the air can carry them. Together they look white.', right: true },
        ] },
        { q: 'Rain falls on a forest. Which sentence is right?', options: [
          { text: 'Each drop must first flow to the sea before it can evaporate again.', why: 'Water also evaporates from rivers, from wet ground and from leaves.' },
          { text: 'A drop can go back into the air through a root and a leaf.', why: 'This is transpiration. That drop never comes to the sea on this round.', right: true },
          { text: 'A drop that sinks into the ground stays there for ever.', why: 'Ground water moves on, only very slowly. It comes out in springs, rivers and the sea.' },
        ] },
      ],
      id: [
        { q: 'Di simulasi, tekan Jeda dan jumlahkan sendiri ketujuh angkanya. Tekan “Lanjutkan”, tunggu sebentar, tekan Jeda, lalu jumlahkan lagi. Apa yang kamu temukan?', options: [
          { text: 'Jumlah kedua lebih kecil, karena air menguap.', why: 'Air yang menguap masih ada. Air itu dihitung sebagai uap air atau awan.' },
          { text: 'Kedua jumlahnya 100.', why: 'Setiap bagian air hanya berpindah tempat. Tidak ada air yang hilang dan tidak ada yang bertambah.', right: true },
          { text: 'Jumlah kedua lebih besar, karena turun hujan.', why: 'Hujan bukan air baru. Sebelumnya air itu ada di awan.' },
        ] },
        { q: 'Halaman sekolah yang basah mengering pada hari berawan. Suhu udara 26 °C. Apa yang terjadi dengan air yang tidak mengalir pergi?', options: [
          { text: 'Air itu menguap, walaupun suhunya jauh di bawah 100 °C.', why: 'Air menguap pada setiap suhu. Pada 100 °C air mendidih, dan penguapannya sangat cepat.', right: true },
          { text: 'Pada 26 °C tidak ada yang bisa menguap, jadi pasti ada yang mengelapnya.', why: 'Ingat jemuran. Pada hari berawan pun jemuran bisa kering.' },
          { text: 'Air itu lenyap begitu saja.', why: 'Air tidak lenyap. Sekarang air itu ada di udara sebagai uap.' },
        ] },
        { q: 'Kamu melihat awan putih di langit. Apa yang sebenarnya kamu lihat?', options: [
          { text: 'Uap air', why: 'Uap air adalah gas yang tidak bisa dilihat siapa pun.' },
          { text: 'Asap yang menyerap air', why: 'Awan bisa terbentuk tanpa asap sama sekali.' },
          { text: 'Titik air atau butir es yang sangat kecil dan sangat banyak', why: 'Titik air itu begitu kecil sehingga udara bisa membawanya. Bersama-sama semuanya tampak putih.', right: true },
        ] },
        { q: 'Hujan jatuh di hutan. Kalimat mana yang benar?', options: [
          { text: 'Setiap tetes harus mengalir ke laut dulu sebelum bisa menguap lagi.', why: 'Air juga menguap dari sungai, tanah yang basah, dan daun.' },
          { text: 'Satu tetes bisa kembali ke udara lewat akar dan daun.', why: 'Ini disebut transpirasi. Pada putaran ini, tetes itu tidak sampai ke laut.', right: true },
          { text: 'Tetes yang meresap ke dalam tanah tinggal di sana selamanya.', why: 'Air tanah terus bergerak, hanya sangat lambat. Air itu keluar di mata air, sungai, dan laut.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students can explain with their own measurements that the Sun drives the water cycle, and that the amount of water stays the same while it changes its place.',
        time: 'One lesson of 35 minutes: 5 to look at the picture and tap the names, 5 to predict, 15 for the lab, 10 to talk. The three tasks and the quiz fit into a second lesson.',
        before: [
          'The day before, put two equal plates with a spoonful of water in the sunshine and in the shade. Let the class check them in the lesson. Both dry, the one in the sunshine first.',
          'Untick “Show the names” and let the students name the parts of the picture themselves.',
          'Let everybody write the prediction for 100% and 25%.',
        ],
        during: [
          'One measurement takes about 10 seconds. The first 15 days are not counted, so that the clouds get used to the new Sun.',
          'The numbers differ a little from group to group, as in a real experiment. Let the groups compare.',
          'Ask while a group is waiting: “Where was the water before it was in the cloud?”',
        ],
        after: [
          'Let one group read out its table. Ask: “Was any water lost? How do you know?”',
          'Compare the ways of the drops from the second task. Draw them on the blackboard with arrows between sea, vapour, cloud, rain, river, ground water and plant.',
          'Say that the dotted rings are only a help. Real vapour cannot be seen.',
        ],
        answers: [
          'Lab, 30 days: Sun 25% about 30 portions down, 50% about 60, 75% about 85, 100% about 110. Up and down are almost the same in every row. All together it is always 100. The stronger the Sun, the more rain.',
          'If the two numbers of a row differ by a few portions, these portions were still in the air at the end, or had been there before.',
          'Task 1: you no longer see the evaporation and the vapour rising. The numbers still show vapour, and new drops still come to the clouds.',
          'Task 2: on average about 2 of 3 drops fall straight back into the sea, so 1 or 2 of 5 drops go over the land. With so few drops, other results are possible. The way from the sea and back takes from about 4 days to more than 40 days.',
          'Task 3: no more water goes up. It still rains for about a week until the clouds are gone. The river goes on longer, for two or three weeks, because ground water still flows into it. After 30 days about 90 of 100 portions are in the sea. The rest is in the ground and in the plants.',
        ],
        listen: '“The cloud is steam” or “the vapour is white”. The white mist above a pot is not vapour either. It is made of tiny drops, just like a cloud. The vapour is in the clear gap right above the hot water.',
        oneDevice: 'Show the sim on the projector. Give each row of students one place, for example river or ground water. Follow a drop. The row whose place the drop reaches stands up.',
      },
      id: {
        goal: 'Siswa dapat menjelaskan dengan hasil pengukurannya sendiri bahwa Matahari menggerakkan siklus air, dan bahwa jumlah air tetap sama walaupun air berpindah tempat.',
        time: 'Satu jam pelajaran, 35 menit: 5 untuk mengamati gambar dan mengetuk nama-namanya, 5 untuk prediksi, 15 untuk lab, 10 untuk diskusi. Ketiga tugas dan kuis cocok untuk jam pelajaran berikutnya.',
        before: [
          'Sehari sebelumnya, letakkan dua piring yang sama berisi sesendok air, satu di bawah sinar Matahari dan satu di tempat teduh. Minta siswa memeriksanya saat pelajaran. Keduanya kering, yang di bawah sinar Matahari lebih dulu.',
          'Hapus centang “Tampilkan nama” dan minta siswa sendiri menyebutkan bagian-bagian gambar.',
          'Minta semua siswa menulis prediksi untuk 100% dan 25%.',
        ],
        during: [
          'Satu pengukuran berlangsung sekitar 10 detik. Hari 1 sampai 15 tidak dihitung, supaya awan menyesuaikan diri dengan Matahari yang baru.',
          'Angkanya sedikit berbeda di setiap kelompok, seperti pada percobaan sungguhan. Minta kelompok-kelompok membandingkannya.',
          'Sambil menunggu, tanyakan: “Di mana air itu sebelum berada di awan?”',
        ],
        after: [
          'Minta satu kelompok membacakan tabelnya. Tanyakan: “Apakah ada air yang hilang? Dari mana kalian tahu?”',
          'Bandingkan perjalanan tetes dari tugas kedua. Gambarlah di papan tulis dengan panah antara laut, uap air, awan, hujan, sungai, air tanah, dan tumbuhan.',
          'Jelaskan bahwa lingkaran putus-putus hanya alat bantu. Uap air yang sebenarnya tidak terlihat.',
        ],
        answers: [
          'Lab, 30 hari: Matahari 25% sekitar 30 bagian turun, 50% sekitar 60, 75% sekitar 85, 100% sekitar 110. Air yang naik dan yang turun hampir sama di setiap baris. Jumlah semuanya selalu 100. Makin kuat Matahari, makin banyak hujan.',
          'Jika dua angka dalam satu baris berbeda beberapa bagian, bagian itu masih ada di udara pada akhir penghitungan, atau sudah ada di sana sebelumnya.',
          'Tugas 1: penguapan dan naiknya uap tidak lagi terlihat. Angkanya masih menunjukkan uap air, dan tetes baru tetap datang ke awan.',
          'Tugas 2: rata-rata sekitar 2 dari 3 tetes langsung jatuh kembali ke laut, jadi 1 atau 2 dari 5 tetes melewati daratan. Dengan tetes sesedikit itu, hasil lain juga mungkin. Perjalanan dari laut sampai kembali berlangsung sekitar 4 hari sampai lebih dari 40 hari.',
          'Tugas 3: tidak ada lagi air yang naik. Hujan masih turun sekitar satu minggu sampai awan habis. Sungai mengalir lebih lama, dua sampai tiga minggu, karena air tanah masih mengalir ke sungai. Setelah 30 hari sekitar 90 dari 100 bagian ada di laut. Sisanya ada di dalam tanah dan di tumbuhan.',
        ],
        listen: '“Awan itu uap” atau “uap air berwarna putih”. Kabut putih di atas panci juga bukan uap air. Kabut itu terdiri dari titik-titik air, sama seperti awan. Uap airnya ada di celah bening tepat di atas air panas.',
        oneDevice: 'Tampilkan simulasi di proyektor. Beri setiap baris siswa satu tempat, misalnya sungai atau air tanah. Ikuti satu tetes. Siswa di baris yang tempatnya didatangi tetes itu berdiri.',
      },
    },
  },
};
