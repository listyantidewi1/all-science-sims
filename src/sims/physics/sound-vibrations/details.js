// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Show with a string, a drum, a tuning fork or a gong where a sound comes from.',
      'Find out what changes on the screen when a sound gets louder, and what changes when it gets higher.',
      'Change only one thing at a time: how hard you hit, or how long or big the thing is.',
      'Test what a sound needs to get to your ear.',
    ],
    id: [
      'Menunjukkan dari mana bunyi berasal dengan senar, drum, garpu tala, atau gong.',
      'Menyelidiki apa yang berubah di layar kalau bunyi menjadi lebih keras, dan apa yang berubah kalau bunyi menjadi lebih tinggi.',
      'Mengubah satu hal saja setiap kali: seberapa kuat kamu memukul, atau seberapa panjang atau besar bendanya.',
      'Menguji apa yang diperlukan bunyi untuk sampai ke telingamu.',
    ],
  },
  tryThis: {
    en: [
      'Strike the gong. After about two seconds press “Hold it still”. What happens to the gong, to the red dots and to the sound?',
      'Make a sound that is high but quiet. Then make one that is low but loud. Which settings did you use?',
      'Find a string, a drum and a gong that make the same number of waves on the screen. Is one of them higher than the others? Do they sound the same?',
    ],
    id: [
      'Pukul gong. Setelah kira-kira dua detik tekan “Pegang supaya diam”. Apa yang terjadi pada gong, titik-titik merah, dan bunyinya?',
      'Buat bunyi yang tinggi tetapi pelan. Lalu buat bunyi yang rendah tetapi keras. Pengaturan apa yang kamu pakai?',
      'Cari senar, drum, dan gong yang membuat jumlah gelombang yang sama di layar. Apakah salah satunya lebih tinggi daripada yang lain? Apakah bunyinya sama?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'Every sound begins with something that moves back and forth very quickly. We say that it vibrates. A string, the skin of a drum and the metal of a gong all do this. When the vibration stops, the sound stops too.',
        'A thing that vibrates pushes the air next to it. This air pushes the air beside it, and so on, until the push arrives at your ear. The air itself does not fly to you. Every bit of air only moves a little to and fro and stays near its place. In your ear a thin skin, the eardrum, is pushed and begins to vibrate as well. Then you hear the sound.',
        'Two things about a vibration can be different. It can be bigger or smaller: that makes the sound louder or quieter. And it can be faster or slower: that makes the sound higher or lower. These two do not depend on each other. A mouse squeaks high and quietly, a ship’s horn is low and very loud. Long, big and loose things vibrate slowly. Short, small and tight things vibrate fast.',
        'Sound needs something it can go through. This can be air, but also water, wood or metal. Whales hear each other through the water. In empty space there is nothing that could pass on the pushes, so there it is silent.',
        'The simulation makes some things simpler. Real sound is very fast: in one second it goes about 340 metres through the air. In the picture you can follow it with your eyes. A real glass dome holds back much more of the sound than this one, and a pump never gets out all the air. The screen shows only the main vibration. A real string, drum or gong has many smaller vibrations at the same time. They are the reason why a gong sounds different from a guitar.',
      ],
      id: [
        'Setiap bunyi berawal dari sesuatu yang bergerak bolak-balik dengan sangat cepat. Kita sebut benda itu bergetar. Senar, kulit drum, dan logam gong semuanya bergetar. Kalau getarannya berhenti, bunyinya juga berhenti.',
        'Benda yang bergetar mendorong udara di dekatnya. Udara ini mendorong udara di sebelahnya, begitu seterusnya, sampai dorongan itu tiba di telingamu. Udaranya sendiri tidak terbang ke arahmu. Setiap bagian udara hanya bergerak sedikit bolak-balik dan tetap di dekat tempatnya. Di telingamu ada kulit tipis, yaitu gendang telinga, yang terdorong dan ikut bergetar. Lalu kamu mendengar bunyi.',
        'Ada dua hal yang bisa berbeda pada getaran. Getaran bisa lebih besar atau lebih kecil: itu membuat bunyi lebih keras atau lebih pelan. Getaran juga bisa lebih cepat atau lebih lambat: itu membuat bunyi lebih tinggi atau lebih rendah. Keduanya tidak saling bergantung. Cicit tikus itu tinggi dan pelan, sedangkan klakson kapal rendah dan sangat keras. Benda yang panjang, besar, dan kendur bergetar lambat. Benda yang pendek, kecil, dan kencang bergetar cepat.',
        'Bunyi memerlukan sesuatu yang bisa dilaluinya. Itu bisa udara, tetapi juga air, kayu, atau logam. Paus saling mendengar lewat air laut. Di ruang hampa tidak ada apa pun yang bisa meneruskan dorongan itu, jadi di sana sunyi.',
        'Simulasi ini menyederhanakan beberapa hal. Bunyi yang sebenarnya sangat cepat: dalam satu detik bunyi menempuh sekitar 340 meter di udara. Di gambar kamu bisa mengikutinya dengan mata. Kubah kaca sungguhan menahan bunyi jauh lebih banyak daripada kubah ini, dan pompa tidak pernah bisa mengeluarkan semua udara. Layar hanya menunjukkan getaran utama. Senar, drum, atau gong sungguhan mempunyai banyak getaran kecil lain pada saat yang sama. Itulah sebabnya bunyi gong berbeda dari bunyi gitar.',
      ],
    },
    figure: {
      caption: {
        en: 'A telephone made of two cups and a string. 1: The voice makes the bottom of the first cup vibrate. 2: The tight string passes the vibration on. 3: The bottom of the second cup shakes the air in front of the ear. If the string hangs down loosely or somebody holds it, the vibration does not get through.',
        id: 'Telepon dari dua gelas dan benang. 1: Suara membuat dasar gelas pertama bergetar. 2: Benang yang kencang meneruskan getaran itu. 3: Dasar gelas kedua menggetarkan udara di depan telinga. Kalau benangnya kendur atau dipegang orang, getarannya tidak sampai.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const num = (x, y, n) => `<circle cx="${x}" cy="${y}" r="12" fill="#1d4ed8"/><text x="${x}" y="${y + 5.5}" style="fill:#fff;font-weight:700">${n}</text>`;
        return `
<svg viewBox="0 42 350 134" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('A child speaks into a cup. A tight string leads to a second cup at the ear of another child', 'Seorang anak berbicara ke dalam gelas. Benang yang kencang menghubungkannya dengan gelas kedua di telinga anak lain')}">
  <style>text{font:15.5px system-ui,sans-serif;fill:currentColor;text-anchor:middle}.o{fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round;stroke-linecap:round}</style>
  <circle cx="38" cy="92" r="30" fill="#d99b6c" stroke="currentColor" stroke-width="2"/><path d="M10 82a30 30 0 0 1 56 0c-18-10-38-10-56 0z" fill="#3b2a22"/><circle cx="54" cy="87" r="3" fill="#222"/><ellipse cx="60" cy="102" rx="5" ry="6.500" fill="#7f1d1d"/>
  <path d="M74 84l30 7v22l-30 7z" fill="#f59e0b" stroke="currentColor" stroke-width="2"/><path d="M105 88v28" stroke="#dc2626" stroke-width="4"/>
  <path d="M107 102H243" stroke="currentColor" stroke-width="2.500"/><path d="M130 92l6-6m-6 30l6 6M172 92l6-6M210 92l6-6m-6 30l6 6" class="o" style="stroke:#dc2626"/>
  <path d="M276 84l-30 7v22l30 7z" fill="#f59e0b" stroke="currentColor" stroke-width="2"/><path d="M245 88v28" stroke="#dc2626" stroke-width="4"/>
  <circle cx="312" cy="92" r="30" fill="#b9764a" stroke="currentColor" stroke-width="2"/><path d="M284 82a30 30 0 0 1 56 0l2 12c-10-14-40-22-58-12z" fill="#1f1713"/><path d="M296 92c-9-5-13 4-11 11 2 8 9 9 11 3 1-4-3-5-3-8" fill="#c98a5c" stroke="currentColor" stroke-width="2"/>
  ${num(105, 64, 1)}${num(175, 64, 2)}${num(245, 64, 3)}
  <text x="90" y="142">${L('cup', 'gelas')}</text><text x="175" y="166">${L('tight string', 'benang kencang')}</text><path d="M175 146V112" class="o" style="stroke-width:1.500"/><text x="260" y="142">${L('cup', 'gelas')}</text>
  <text x="38" y="166">${L('speaks', 'bicara')}</text><text x="306" y="166">${L('listens', 'mendengar')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Every sound comes from something that vibrates.',
        'A bigger vibration makes a louder sound.',
        'A faster vibration makes a higher sound.',
        'Loud and high are two different things. You can change one and keep the other.',
        'Sound needs matter to travel through: air, water, wood or metal. Without matter there is no sound.',
      ],
      id: [
        'Setiap bunyi berasal dari sesuatu yang bergetar.',
        'Getaran yang lebih besar menghasilkan bunyi yang lebih keras.',
        'Getaran yang lebih cepat menghasilkan bunyi yang lebih tinggi.',
        'Keras dan tinggi adalah dua hal yang berbeda. Kamu bisa mengubah yang satu dan membiarkan yang lain tetap sama.',
        'Bunyi memerlukan zat untuk merambat: udara, air, kayu, atau logam. Tanpa zat tidak ada bunyi.',
      ],
    },
    vocabulary: {
      en: [
        ['Vibration', 'A quick movement back and forth, again and again.'],
        ['Loud and quiet', 'How strong a sound is. Scientists measure it in decibels.'],
        ['High and low', 'A bird sings high, a big drum sounds low. How high a sound is, is also called its pitch.'],
        ['Wave on the screen', 'One hill and one valley of the line. It shows one movement to and fro.'],
        ['Tuning fork', 'A steel fork that always gives the same tone. Musicians use it to tune their instruments.'],
        ['Eardrum', 'A thin skin in the ear that vibrates when sound arrives.'],
        ['Matter', 'Everything that takes up room and has weight, such as air, water, wood and metal.'],
      ],
      id: [
        ['Getaran', 'Gerakan bolak-balik yang cepat dan berulang-ulang.'],
        ['Keras dan pelan', 'Seberapa kuat suatu bunyi. Ilmuwan mengukurnya dalam desibel.'],
        ['Tinggi dan rendah', 'Burung berkicau tinggi, drum besar berbunyi rendah. Tinggi rendahnya bunyi juga disebut nada.'],
        ['Gelombang di layar', 'Satu bukit dan satu lembah pada garis. Itu menunjukkan satu gerakan bolak-balik.'],
        ['Garpu tala', 'Garpu baja yang selalu memberi nada yang sama. Pemusik memakainya untuk menyetel alat musik.'],
        ['Gendang telinga', 'Kulit tipis di dalam telinga yang bergetar ketika bunyi datang.'],
        ['Zat', 'Segala sesuatu yang menempati ruang dan mempunyai berat, misalnya udara, air, kayu, dan logam.'],
      ],
    },
    misconceptions: {
      en: [
        ['If I hit harder, the sound gets higher.', 'It gets louder. How high it is depends on the thing: its length, its size and how tight it is.'],
        ['Air flies from the drum to my ear.', 'The air only shakes near its place. The push travels on, as in a row of children who pass on a gentle push.'],
        ['Sound can only go through air.', 'It also goes through water, wood and metal, and even faster. It cannot go through empty space.'],
        ['The glass keeps the sound in, so the bell under it is silent.', 'With air inside you still hear it through the glass, only more quietly. It gets silent when the air is taken away.'],
      ],
      id: [
        ['Kalau aku memukul lebih kuat, bunyinya lebih tinggi.', 'Bunyinya menjadi lebih keras. Tinggi rendahnya bergantung pada bendanya: panjangnya, ukurannya, dan seberapa kencang.'],
        ['Udara terbang dari drum ke telingaku.', 'Udara hanya bergetar di dekat tempatnya. Yang berjalan terus adalah dorongannya, seperti barisan anak yang meneruskan dorongan pelan.'],
        ['Bunyi hanya bisa lewat udara.', 'Bunyi juga merambat lewat air, kayu, dan logam, bahkan lebih cepat. Bunyi tidak bisa lewat ruang hampa.'],
        ['Kacanya menahan bunyi, jadi lonceng di bawahnya tidak terdengar.', 'Kalau ada udara di dalamnya, bunyinya masih terdengar lewat kaca, hanya lebih pelan. Bunyinya hilang ketika udaranya dikeluarkan.'],
      ],
    },
    realWorld: {
      en: [
        'Put your fingers on your throat and hum. You feel the vibration of your voice.',
        'Put your ear on a wooden table and let somebody scratch it gently at the other end. The sound comes to you through the wood.',
        'A guitar player presses a string down with a finger. The part that can vibrate gets shorter, and the tone gets higher.',
        'In a gamelan the big gongs give the low tones and the small bonang gongs the high ones. After a stroke the player can stop the sound by holding the gong.',
        'Very loud sound can damage the ear for ever. Keep the volume of headphones down and stay away from big loudspeakers.',
      ],
      id: [
        'Letakkan jarimu di leher lalu bergumam. Kamu merasakan getaran suaramu.',
        'Tempelkan telingamu di meja kayu dan minta temanmu menggaruknya pelan di ujung yang lain. Bunyinya sampai kepadamu lewat kayu.',
        'Pemain gitar menekan senar dengan jari. Bagian yang bisa bergetar menjadi lebih pendek, dan nadanya menjadi lebih tinggi.',
        'Dalam gamelan, gong besar memberi nada rendah dan bonang yang kecil memberi nada tinggi. Setelah dipukul, bunyinya bisa dihentikan dengan memegang gongnya.',
        'Bunyi yang sangat keras bisa merusak telinga selamanya. Kecilkan volume headphone dan jangan berdiri dekat pengeras suara besar.',
      ],
    },
    questions: {
      en: [
        { q: 'Why does a bell stop ringing when you put your hand on it?', a: 'Your hand stops the vibration. Without a vibration there is no sound.' },
        { q: 'Two guitar strings are equally long and equally thick, but one is stretched more tightly. Which one sounds higher?', a: 'The tight one. It vibrates faster.' },
        { q: 'Someone knocks on a water pipe on the ground floor. Why can you hear it upstairs?', a: 'The vibration travels through the metal of the pipe and shakes the air upstairs. Sound goes through metal very well.' },
      ],
      id: [
        { q: 'Mengapa lonceng berhenti berbunyi ketika kamu memegangnya?', a: 'Tanganmu menghentikan getarannya. Tanpa getaran tidak ada bunyi.' },
        { q: 'Dua senar gitar sama panjang dan sama tebal, tetapi yang satu direntangkan lebih kencang. Mana yang bunyinya lebih tinggi?', a: 'Yang kencang. Senar itu bergetar lebih cepat.' },
        { q: 'Seseorang mengetuk pipa air di lantai bawah. Mengapa kamu bisa mendengarnya di lantai atas?', a: 'Getarannya merambat lewat logam pipa dan menggetarkan udara di lantai atas. Bunyi merambat dengan baik lewat logam.' },
      ],
    },
    quiz: {
      en: [
        { q: 'In the sim, tap the long tuning fork. How many waves do you count on the screen?', options: [
          { text: '3', why: 'That is a slower vibration, such as the long string.' },
          { text: '5', why: 'Five hills and five valleys in 1/50 second. That is 250 vibrations in one second.', right: true },
          { text: '8', why: 'That is the medium fork. The long one vibrates more slowly.' },
          { text: '10', why: 'Count a hill and a valley together as one wave. Or did you use the short fork?' },
        ] },
        { q: 'You turn up the volume of a radio. How does its loudspeaker vibrate now?', options: [
          { text: 'faster', why: 'Then the music would become higher, not louder.' },
          { text: 'more slowly', why: 'Then the music would become lower.' },
          { text: 'farther to and fro, but just as fast', why: 'A bigger vibration makes a louder sound. The tones stay as high as before.', right: true },
          { text: 'farther to and fro and faster', why: 'The music gets louder, but it does not get higher. So only one thing has changed.' },
        ] },
        { q: 'A mosquito hums higher than a bee. What do you know about their wings?', options: [
          { text: 'The mosquito beats its wings more often in one second.', why: 'A faster vibration makes a higher sound.', right: true },
          { text: 'The mosquito beats its wings more strongly.', why: 'That would make the sound louder, not higher.' },
          { text: 'The mosquito has bigger wings.', why: 'Big things usually vibrate more slowly, and then the sound is lower.' },
        ] },
        { q: 'There is no air in space. An astronaut taps on the outside of a space station with a spanner. What does another astronaut hear, who floats outside a few metres away and touches nothing?', options: [
          { text: 'A loud bang, because it is so quiet out there.', why: 'The wall vibrates, but what could carry the vibration to the astronaut?' },
          { text: 'A very quiet knock.', why: 'Even a quiet sound needs something to travel through.' },
          { text: 'Nothing.', why: 'Between the wall and the astronaut there is no air that could pass on the vibration.', right: true },
        ] },
      ],
      id: [
        { q: 'Di simulasi, ketuk garpu tala yang panjang. Ada berapa gelombang di layar?', options: [
          { text: '3', why: 'Itu getaran yang lebih lambat, misalnya senar panjang.' },
          { text: '5', why: 'Lima bukit dan lima lembah dalam 1/50 detik. Itu berarti 250 getaran dalam satu detik.', right: true },
          { text: '8', why: 'Itu garpu tala sedang. Yang panjang bergetar lebih lambat.' },
          { text: '10', why: 'Satu bukit dan satu lembah dihitung sebagai satu gelombang. Atau apakah kamu memakai garpu tala pendek?' },
        ] },
        { q: 'Kamu membesarkan volume radio. Bagaimana getaran pengeras suaranya sekarang?', options: [
          { text: 'lebih cepat', why: 'Kalau begitu musiknya menjadi lebih tinggi, bukan lebih keras.' },
          { text: 'lebih lambat', why: 'Kalau begitu musiknya menjadi lebih rendah.' },
          { text: 'bolak-balik lebih jauh, tetapi sama cepatnya', why: 'Getaran yang lebih besar menghasilkan bunyi yang lebih keras. Nadanya tetap setinggi tadi.', right: true },
          { text: 'bolak-balik lebih jauh dan lebih cepat', why: 'Musiknya menjadi lebih keras, tetapi tidak lebih tinggi. Jadi hanya satu hal yang berubah.' },
        ] },
        { q: 'Dengung nyamuk lebih tinggi daripada dengung lebah. Apa yang kamu ketahui tentang sayapnya?', options: [
          { text: 'Nyamuk mengepakkan sayapnya lebih sering dalam satu detik.', why: 'Getaran yang lebih cepat menghasilkan bunyi yang lebih tinggi.', right: true },
          { text: 'Nyamuk mengepakkan sayapnya lebih kuat.', why: 'Itu membuat bunyinya lebih keras, bukan lebih tinggi.' },
          { text: 'Sayap nyamuk lebih besar.', why: 'Benda besar biasanya bergetar lebih lambat, dan bunyinya lebih rendah.' },
        ] },
        { q: 'Di luar angkasa tidak ada udara. Seorang astronaut mengetuk dinding luar stasiun ruang angkasa dengan kunci pas. Apa yang didengar astronaut lain yang melayang di luar, beberapa meter dari situ, dan tidak menyentuh apa pun?', options: [
          { text: 'Dentuman keras, karena di sana sangat sunyi.', why: 'Dindingnya memang bergetar, tetapi apa yang bisa membawa getaran itu ke astronaut?' },
          { text: 'Ketukan yang sangat pelan.', why: 'Bunyi yang pelan pun memerlukan sesuatu untuk merambat.' },
          { text: 'Tidak ada.', why: 'Di antara dinding dan astronaut tidak ada udara yang bisa meneruskan getaran.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students can show with their table that a bigger vibration is louder and a faster vibration is higher, and that sound needs something to travel through.',
        time: 'One lesson of 35 minutes: 5 to predict, 20 for the lab, 10 to talk. “Try this” and the quiz fit into a second lesson.',
        before: [
          'Let everybody put two fingers on the throat and hum, first quietly and then louder. What do they feel?',
          'Turn the volume of the devices low and press once yourself. The sim plays only when somebody presses, and it lasts a few seconds. With many devices, use one row at a time or switch off “Play the sound”. The words under the picture say what would be heard, so students who hear badly can do the whole lab.',
          'Small loudspeakers are weak for low tones. The big drum and the big gong are easier to hear with headphones or a loudspeaker box.',
          'Explain the screen: it draws how the air at the ear shakes. One hill and one valley together count as one wave.',
        ],
        during: [
          'Steps 2 and 3 each change one thing. Ask: “What did you change? What stayed the same?”',
          'Some students look at the size of the string in the picture and not at the screen. Let them put a finger on the top of a wave and count the squares.',
          'For 48 cm and 32 cm a dark clamp sits on the neck of the guitar. Only the part of the string between the clamp and the bridge can shake.',
          'Point to one red dot and ask how far it travels. It only shakes to and fro.',
          'In step 4 ask why there is a dome with air as well. Without it nobody could know whether the glass or the missing air makes the difference.',
        ],
        after: [
          'Collect two sentences on the board: “Louder means …” and “Higher means …”. Every sentence needs numbers from the table.',
          'Put some grains of rice on a cloth or a plastic bag stretched tightly over a bowl and hold a loudspeaker or a beaten pot near it. The grains jump although nothing touches them.',
          'Older students can work out the vibrations in one second: the screen shows 1/50 second, so 3 waves mean 3 × 50 = 150.',
        ],
        answers: [
          'Prediction: only the height of the waves changes. The sound gets louder, but not higher.',
          'Steps 1 and 2, string of 64 cm: 3 waves each time. The height is 1 square (very quiet), 3 squares (fairly loud) and 5 squares (loud). The sound is always low.',
          'Step 3, force 3: 48 cm gives 4 waves (fairly high) and 32 cm gives 6 waves (high). The height stays at 3 squares.',
          'Step 4, short string, force 3: under the dome with air 6 waves, 1.5 squares high (quiet, high). With the air pumped out the screen stays flat, although the string still shakes.',
          'Task 1: the gong stands still, the dots come to rest a moment later, and the sound stops.',
          'Task 2, for example: the short fork with force 1 (10 waves, 1 square) and the big drum with force 5 (2 waves, 5 squares).',
          'Task 3: the string of 64 cm, the medium drum and the medium gong all make 3 waves. They are equally high, but they do not sound the same, because each has other small vibrations besides the main one.',
        ],
        listen: '“It got higher”, said about a sound that got louder. In everyday life we also say that we turn the sound up. Let the student sing a quiet high tone and a loud low tone. Another one: “The sound cannot get out of the glass.” Go back to the dome with air inside.',
        oneDevice: 'Connect a loudspeaker and turn the screen away from the class. Pluck twice and change only one thing. The class shows with the hands: farther apart = louder, higher up = higher. Then turn the screen round and check. One student writes the table on the board.',
      },
      id: {
        goal: 'Siswa dapat menunjukkan dengan tabelnya bahwa getaran yang lebih besar bunyinya lebih keras dan getaran yang lebih cepat bunyinya lebih tinggi, dan bahwa bunyi memerlukan sesuatu untuk merambat.',
        time: 'Satu jam pelajaran, 35 menit: 5 untuk prediksi, 20 untuk lab, 10 untuk diskusi. “Coba ini” dan kuis cocok untuk jam pelajaran berikutnya.',
        before: [
          'Minta semua siswa meletakkan dua jari di leher dan bergumam, mula-mula pelan lalu lebih keras. Apa yang mereka rasakan?',
          'Kecilkan volume perangkat dan coba tekan sekali. Simulasi hanya berbunyi kalau ada yang menekan, dan bunyinya beberapa detik saja. Kalau perangkatnya banyak, bergiliranlah per baris atau matikan “Nyalakan suara”. Kata-kata di bawah gambar menyebutkan apa yang akan terdengar, jadi siswa yang sulit mendengar pun bisa mengerjakan seluruh lab.',
          'Pengeras suara kecil lemah untuk nada rendah. Drum besar dan gong besar lebih mudah didengar dengan headphone atau speaker.',
          'Jelaskan layarnya: layar menggambar bagaimana udara di telinga bergetar. Satu bukit dan satu lembah bersama-sama dihitung sebagai satu gelombang.',
        ],
        during: [
          'Langkah 2 dan 3 masing-masing mengubah satu hal. Tanyakan: “Apa yang kamu ubah? Apa yang tetap sama?”',
          'Beberapa siswa melihat besarnya senar di gambar dan bukan layarnya. Minta mereka menunjuk puncak gelombang dan menghitung kotaknya.',
          'Untuk 48 cm dan 32 cm ada penjepit gelap di leher gitar. Hanya bagian senar di antara penjepit dan jembatan (penyangga senar di badan gitar) yang bisa bergetar.',
          'Tunjuk satu titik merah dan tanyakan seberapa jauh titik itu pergi. Titik itu hanya bergerak bolak-balik.',
          'Pada langkah 4 tanyakan mengapa ada juga kubah yang berisi udara. Tanpa itu, tidak ada yang tahu apakah penyebabnya kaca atau udara yang tidak ada.',
        ],
        after: [
          'Kumpulkan dua kalimat di papan tulis: “Lebih keras berarti …” dan “Lebih tinggi berarti …”. Setiap kalimat harus memakai angka dari tabel.',
          'Taruh beberapa butir beras di atas kain atau plastik yang direntangkan kencang di atas mangkuk, lalu dekatkan pengeras suara atau panci yang dipukul. Berasnya melompat meskipun tidak ada yang menyentuhnya.',
          'Siswa yang lebih besar bisa menghitung getaran dalam satu detik: layar menunjukkan 1/50 detik, jadi 3 gelombang berarti 3 × 50 = 150.',
        ],
        answers: [
          'Prediksi: hanya tinggi gelombangnya yang berubah. Bunyinya menjadi lebih keras, tetapi tidak lebih tinggi.',
          'Langkah 1 dan 2, senar 64 cm: selalu 3 gelombang. Tingginya 1 kotak (sangat pelan), 3 kotak (agak keras), dan 5 kotak (keras). Bunyinya selalu rendah.',
          'Langkah 3, kekuatan 3: 48 cm memberi 4 gelombang (agak tinggi) dan 32 cm memberi 6 gelombang (tinggi). Tingginya tetap 3 kotak.',
          'Langkah 4, senar pendek, kekuatan 3: di bawah kubah berisi udara ada 6 gelombang setinggi 1,5 kotak (pelan, tinggi). Setelah udaranya dipompa keluar, garis di layar tetap datar, meskipun senarnya masih bergetar.',
          'Tugas 1: gongnya diam, titik-titiknya diam sesaat kemudian, dan bunyinya berhenti.',
          'Tugas 2, misalnya: garpu tala pendek dengan kekuatan 1 (10 gelombang, 1 kotak) dan drum besar dengan kekuatan 5 (2 gelombang, 5 kotak).',
          'Tugas 3: senar 64 cm, drum sedang, dan gong sedang semuanya membuat 3 gelombang. Nadanya sama tinggi, tetapi bunyinya tidak sama, karena masing-masing punya getaran kecil lain di samping getaran utamanya.',
        ],
        listen: '“Suaranya jadi tinggi”, untuk bunyi yang sebenarnya menjadi lebih keras. Dalam bahasa sehari-hari kita juga berkata “jangan bicara dengan nada tinggi” kepada orang yang bersuara keras. Minta siswa menyanyikan nada tinggi dengan pelan dan nada rendah dengan keras. Yang lain: “Bunyinya tidak bisa keluar dari kaca.” Kembalilah ke kubah yang berisi udara.',
        oneDevice: 'Sambungkan pengeras suara dan putar layar supaya tidak terlihat oleh kelas. Petik dua kali dan ubah satu hal saja. Kelas menunjukkan dengan tangan: kedua tangan makin jauh = makin keras, tangan makin ke atas = makin tinggi. Lalu putar layarnya dan periksa. Satu siswa menulis tabelnya di papan tulis.',
      },
    },
  },
};
