// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Explain that a shadow forms where an object blocks light, because light travels in straight lines.',
      'Find out how the distances between lamp, object and wall change the size of a shadow.',
      'Find out what makes the edge of a shadow sharp or blurred.',
      'Sort materials by how much light comes through them.',
    ],
    id: [
      'Menjelaskan bahwa bayangan terbentuk ketika benda menghalangi cahaya, karena cahaya merambat lurus.',
      'Menyelidiki pengaruh jarak antara lampu, benda, dan dinding pada ukuran bayangan.',
      'Menyelidiki apa yang membuat tepi bayangan tajam atau kabur.',
      'Mengelompokkan bahan menurut banyaknya cahaya yang menembusnya.',
    ],
  },
  tryThis: {
    en: [
      'Change only the material of the toy. Which material makes the darkest shadow, and which makes one that you can hardly see?',
      'Change only the width of the lamp, from 1 cm to 8 cm. What happens to the edge of the shadow? Turn on the light rays to see why.',
      'Make a shadow that is exactly 20 cm tall. Find three different ways. What is the same in all three?',
    ],
    id: [
      'Ubah bahan mainannya saja. Bahan mana yang membuat bayangan paling gelap, dan bahan mana yang bayangannya hampir tidak terlihat?',
      'Ubah lebar lampu saja, dari 1 cm menjadi 8 cm. Apa yang terjadi pada tepi bayangan? Nyalakan sinar cahaya untuk melihat alasannya.',
      'Buat bayangan yang tingginya tepat 20 cm. Temukan tiga cara yang berbeda. Apa yang sama pada ketiganya?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'Light from a lamp travels in straight lines. It does not bend around a toy. Where the toy stops the light, the wall behind it stays dark. That dark place is the shadow. A shadow is not a thing. It is a place that gets less light.',
        'Think of a straight line from the lamp to the top of the toy. If you follow it on to the wall, you find the top of the shadow. A second line past the bottom of the toy gives the bottom of the shadow. That is all you need to find out how tall a shadow is. In the sim you can show these lines and move the lamp, the toy and the wall apart.',
        'A real lamp is not a tiny dot. It has a width, and light comes from every part of it. Some places on the wall can see the whole lamp, some see only a piece of it, and some see nothing of it. The places that see only a piece of the lamp are half dark. They make the blurred edge of the shadow.',
        'How true is the sim? It adds up the shadows from 127 points spread over the lamp, all drawn to scale. Three things are simpler than in a real room. The toy is flat and has no thickness for the light. The frosted plastic lets half of the light go straight on; real frosted plastic also spreads the light to all sides. And no light bounces back from the ceiling or from other walls, so the shadow is a little darker than in most rooms.',
      ],
      id: [
        'Cahaya dari lampu merambat lurus. Cahaya tidak berbelok mengitari mainan. Di tempat mainan menahan cahaya, dinding di belakangnya tetap gelap. Tempat gelap itulah bayangan. Bayangan bukan benda. Bayangan adalah tempat yang mendapat lebih sedikit cahaya.',
        'Bayangkan garis lurus dari lampu ke bagian atas mainan. Jika garis itu diteruskan sampai ke dinding, kamu menemukan bagian atas bayangan. Garis kedua yang melewati bagian bawah mainan menunjukkan bagian bawah bayangan. Hanya itu yang diperlukan untuk mengetahui tinggi bayangan. Di simulasi ini kamu bisa menampilkan garis-garis itu serta mengubah jarak lampu, mainan, dan dinding.',
        'Lampu sungguhan bukan titik yang sangat kecil. Lampu punya lebar, dan cahaya keluar dari setiap bagiannya. Ada tempat di dinding yang mendapat cahaya dari seluruh lampu, ada yang hanya dari sebagian lampu, dan ada yang tidak mendapat cahaya sama sekali. Tempat yang hanya mendapat cahaya dari sebagian lampu menjadi setengah gelap. Itulah tepi bayangan yang kabur.',
        'Seberapa mirip simulasi ini dengan kenyataan? Simulasi menjumlahkan bayangan dari 127 titik yang tersebar pada lampu, semuanya sesuai skala. Ada tiga hal yang lebih sederhana daripada ruangan sungguhan. Mainannya pipih dan tebalnya tidak dihitung. Plastik buramnya meneruskan setengah cahaya secara lurus; plastik buram sungguhan juga menyebarkan cahaya ke segala arah. Selain itu, tidak ada cahaya yang memantul dari langit-langit atau dinding lain, sehingga bayangannya sedikit lebih gelap daripada di kebanyakan ruangan.',
      ],
    },
    figure: {
      caption: {
        en: 'Seen from the side. Light from the top and from the bottom of the lamp passes the toy. In the dark part no light arrives. In the two grey parts light arrives from only a piece of the lamp: that is the blurred edge.',
        id: 'Dilihat dari samping. Cahaya dari bagian atas dan bagian bawah lampu melewati mainan. Bagian gelap tidak mendapat cahaya. Kedua bagian abu-abu hanya mendapat cahaya dari sebagian lampu: itulah tepi yang kabur.',
      },
      // Lamp at x = 40 (y 96 to 144), toy at x = 150 (y 80 to 160), wall at x = 300: k = 260 / 110.
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const wall = (y0, y1) => (y0 + (y1 - y0) * (260 / 110)).toFixed(1);
        const outTop = wall(144, 80), inTop = wall(96, 80), inLow = wall(144, 160), outLow = wall(96, 160);
        return `
<svg viewBox="0 0 360 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Rays from the two ends of a wide lamp pass a toy and make a dark shadow with two grey edges on a wall', 'Sinar dari kedua ujung lampu yang lebar melewati mainan dan membentuk bayangan gelap dengan dua tepi abu-abu di dinding')}">
  <style>.t{font:600 14.6px system-ui,sans-serif;fill:#1f2937}.r{stroke:#d97706;stroke-width:2;fill:none}.q{stroke:#2563eb;stroke-width:2;fill:none;stroke-dasharray:6 4}</style>
  <rect width="360" height="290" rx="10" fill="#f5f0e6"/>
  <g transform="translate(-24,24)">
  <path d="M150 80 L300 ${inTop} L300 ${inLow} L150 160 Z" fill="#1f2937" opacity=".42"/>
  <path d="M150 80 L300 ${outTop} L300 ${inTop} Z M150 160 L300 ${inLow} L300 ${outLow} Z" fill="#1f2937" opacity=".16"/>
  <line x1="40" y1="96" x2="300" y2="${inTop}" class="r"/><line x1="40" y1="96" x2="300" y2="${outLow}" class="r"/>
  <line x1="40" y1="144" x2="300" y2="${outTop}" class="q"/><line x1="40" y1="144" x2="300" y2="${inLow}" class="q"/>
  <rect x="32" y="96" width="12" height="48" rx="6" fill="#facc15" stroke="#b45309" stroke-width="1.5"/>
  <rect x="145" y="80" width="10" height="80" rx="3" fill="#a8683a"/>
  <rect x="300" y="-16" width="14" height="274" fill="#fffdf7" stroke="#8a8172"/>
  <rect x="300" y="${inTop}" width="14" height="${(inLow - inTop).toFixed(1)}" fill="#1f2937"/>
  <rect x="300" y="${outTop}" width="14" height="${(inTop - outTop).toFixed(1)}" fill="#8f949c"/><rect x="300" y="${inLow}" width="14" height="${(outLow - inLow).toFixed(1)}" fill="#8f949c"/>
  <text class="t" x="30" y="86">${L('lamp', 'lampu')}</text><text class="t" x="136" y="190" text-anchor="end">${L('toy', 'mainan')}</text>
  <text class="t" x="320" y="-5">${L('wall', 'dinding')}</text>
  <text class="t" x="320" y="${((+inTop + +inLow) / 2 + 4).toFixed(1)}">${L('dark', 'gelap')}</text>
  <text class="t" x="320" y="${((+outTop + +inTop) / 2 + 4).toFixed(1)}">${L('grey', 'abu-abu')}</text><text class="t" x="320" y="${((+inLow + +outLow) / 2 + 4).toFixed(1)}">${L('grey', 'abu-abu')}</text>
  </g>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Light travels in straight lines.',
        'A shadow is a place that gets less light because something is in the way.',
        'Straight lines from the lamp past the edges of the toy show where the shadow will be.',
        'Light comes from every part of a lamp, not only from its middle.',
      ],
      id: [
        'Cahaya merambat lurus.',
        'Bayangan adalah tempat yang mendapat lebih sedikit cahaya karena ada benda yang menghalangi.',
        'Garis lurus dari lampu melewati tepi mainan menunjukkan letak bayangannya.',
        'Cahaya keluar dari setiap bagian lampu, bukan hanya dari tengahnya.',
      ],
    },
    vocabulary: {
      en: [
        ['Shadow', 'A dark place behind an object that blocks light.'],
        ['Light source', 'Something that gives light, such as a lamp or the Sun.'],
        ['Opaque', 'Lets no light through, like thick card.'],
        ['Translucent', 'Lets some light through, but you cannot see clearly through it, like frosted plastic.'],
        ['Transparent', 'Lets nearly all light through, like clear plastic.'],
        ['Blurred', 'Not sharp. The dark changes to light little by little.'],
      ],
      id: [
        ['Bayangan', 'Tempat gelap di belakang benda yang menghalangi cahaya.'],
        ['Sumber cahaya', 'Benda yang memancarkan cahaya, misalnya lampu atau Matahari.'],
        ['Tidak tembus cahaya', 'Tidak meneruskan cahaya, misalnya karton tebal.'],
        ['Tembus cahaya sebagian', 'Meneruskan sebagian cahaya, tetapi kita tidak bisa melihat dengan jelas melaluinya, misalnya plastik buram.'],
        ['Bening', 'Meneruskan hampir semua cahaya, misalnya plastik bening.'],
        ['Kabur', 'Tidak tajam. Bagian gelap berubah menjadi terang sedikit demi sedikit.'],
      ],
    },
    misconceptions: {
      en: [
        ['A shadow is always as big as the object.', 'The size depends on the distances. In the sim the toy is 10 cm tall, but its shadow can be 13 cm or 30 cm tall.'],
        ['A stronger lamp makes a bigger shadow.', 'The strength of a lamp changes how bright the wall is. The size of the shadow depends only on where the lamp, the object and the wall are.'],
        ['The shadow is something that comes out of the object.', 'Nothing comes out of the object. The wall there simply gets less light.'],
        ['A clear object makes no shadow at all.', 'Look closely: clear plastic sends back a little of the light, so there is a very faint shadow. The stick is not clear, so its shadow stays dark.'],
      ],
      id: [
        ['Bayangan selalu sebesar bendanya.', 'Ukurannya bergantung pada jarak. Di simulasi tinggi mainan 10 cm, tetapi tinggi bayangannya bisa 13 cm atau 30 cm.'],
        ['Lampu yang lebih terang membuat bayangan lebih besar.', 'Terangnya lampu mengubah terangnya dinding. Ukuran bayangan hanya bergantung pada letak lampu, benda, dan dinding.'],
        ['Bayangan keluar dari benda.', 'Tidak ada yang keluar dari benda. Bagian dinding itu hanya mendapat lebih sedikit cahaya.'],
        ['Benda bening tidak punya bayangan sama sekali.', 'Perhatikan baik-baik: plastik bening memantulkan sedikit cahaya, jadi ada bayangan yang sangat samar. Tongkatnya tidak bening, jadi bayangannya tetap gelap.'],
      ],
    },
    realWorld: {
      en: [
        'In a wayang kulit show the dalang moves flat puppets between a lamp and a white screen. The audience watches the shadows.',
        'The Sun is very far away, but it is so wide that shadows outdoors have slightly blurred edges. Look at the shadow of a tall pole on the ground: near the foot of the pole it is sharp, at the far end it is blurred.',
        'Dentists use wide lamps, so that their hands do not make dark, sharp shadows in the mouth.',
        'In a solar eclipse the shadow of the Moon falls on the Earth. In the middle of the shadow it is dark, and around it there is a half dark part. Never look straight at the Sun, not even during an eclipse.',
      ],
      id: [
        'Dalam pertunjukan wayang kulit, dalang menggerakkan wayang yang pipih di antara lampu dan layar putih. Penonton melihat bayangannya.',
        'Matahari sangat jauh, tetapi sangat lebar, sehingga bayangan di luar rumah tepinya sedikit kabur. Amati bayangan tiang yang tinggi di tanah: di dekat kaki tiang tepinya tajam, di ujung bayangan tepinya kabur.',
        'Dokter gigi memakai lampu yang lebar supaya tangannya tidak membuat bayangan gelap dan tajam di dalam mulut.',
        'Saat gerhana matahari, bayangan Bulan jatuh di Bumi. Bagian tengah bayangan itu gelap, dan di sekelilingnya ada bagian yang setengah gelap. Jangan pernah menatap Matahari langsung, termasuk saat gerhana.',
      ],
    },
    questions: {
      en: [
        { q: 'How can you work out the height of the shadow without measuring?', a: 'Divide the distance from the lamp to the wall by the distance from the lamp to the toy. The shadow is that many times as tall as the toy. Example: the wall is 40 cm + 40 cm = 80 cm from the lamp and the toy is 40 cm from it. 80 ÷ 40 = 2, so a toy of 10 cm has a shadow of 20 cm.' },
        { q: 'You raise the lamp by 3 cm. Why does the shadow go down?', a: 'The straight lines from the lamp past the toy now start higher, and the toy stays where it is. So behind the toy the lines come out lower. They reach the wall at a lower place.' },
        { q: 'You want a very sharp shadow, but you have only a wide lamp. What can you do?', a: 'Put the toy close to the wall and the lamp far away. Then the lines from the two ends of the lamp are still close together when they reach the wall.' },
        { q: 'Why is the shadow of the letter T with a wide lamp not really dark?', a: 'The bars of the T are narrow. If the lamp is much wider than the bar, light from its sides can pass on both sides of the bar, and some of it reaches the middle of the shadow.' },
      ],
      id: [
        { q: 'Bagaimana cara menghitung tinggi bayangan tanpa mengukur?', a: 'Bagilah jarak lampu ke dinding dengan jarak lampu ke mainan. Tinggi bayangan sekian kali tinggi mainan. Contoh: jarak dinding dari lampu 40 cm + 40 cm = 80 cm dan jarak mainan dari lampu 40 cm. 80 ÷ 40 = 2, jadi mainan setinggi 10 cm punya bayangan setinggi 20 cm.' },
        { q: 'Kamu menaikkan lampu 3 cm. Mengapa bayangannya turun?', a: 'Garis lurus dari lampu melewati mainan sekarang mulai dari tempat yang lebih tinggi, sedangkan mainan tetap di tempatnya. Jadi, di belakang mainan garis itu menjadi lebih rendah dan sampai di dinding pada tempat yang lebih rendah.' },
        { q: 'Kamu ingin bayangan yang sangat tajam, tetapi hanya punya lampu yang lebar. Apa yang bisa kamu lakukan?', a: 'Letakkan mainan di dekat dinding dan lampu jauh dari mainan. Dengan begitu garis dari kedua ujung lampu masih berdekatan ketika sampai di dinding.' },
        { q: 'Mengapa bayangan huruf T dengan lampu yang lebar tidak benar-benar gelap?', a: 'Batang huruf T sempit. Jika lampu jauh lebih lebar daripada batangnya, cahaya dari tepi lampu bisa lewat di kedua sisi batang, dan sebagian sampai ke tengah bayangan.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Use the sim: set “Lamp to toy” to 20 cm and “Toy to wall” to 20 cm. How tall is the shadow of the toy?', options: [
          { text: '10 cm', why: 'That is the height of the toy itself. Read the number on the wall.' },
          { text: '40 cm', why: 'That is the distance from the lamp to the wall. Read the number on the wall.' },
          { text: '20 cm', why: 'Yes. The wall is twice as far from the lamp as the toy, so the shadow is twice as tall.', right: true },
        ] },
        { q: 'A dalang wants the shadow of a puppet on the screen to get bigger. The lamp and the screen stay where they are. What should the dalang do?', options: [
          { text: 'Move the puppet closer to the lamp.', why: 'Yes. Then the puppet blocks a larger part of the light that goes to the screen.', right: true },
          { text: 'Move the puppet closer to the screen.', why: 'Try it: drag the toy towards the wall. The shadow gets smaller and sharper.' },
          { text: 'Use a brighter lamp.', why: 'A brighter lamp makes the screen brighter. The shadow keeps its size.' },
          { text: 'Nothing. A shadow is always as big as the puppet.', why: 'In the sim the same toy makes shadows of different sizes.' },
        ] },
        { q: 'The edge of a shadow is very blurred. What is the most likely reason?', options: [
          { text: 'The light bends around the toy.', why: 'Light goes straight on. Turn on the light rays and look at the lines.' },
          { text: 'The lamp is wide.', why: 'Yes. Light from different parts of the lamp passes the edge of the toy in different directions.', right: true },
          { text: 'The wall is too bright.', why: 'A bright wall makes the shadow easier to see. It does not blur the edge.' },
        ] },
        { q: 'You raise the lamp and leave the toy where it is. What does the shadow do?', options: [
          { text: 'It goes up.', why: 'Test it with “Height of the lamp” and look at the squares on the wall.' },
          { text: 'It stays in the same place.', why: 'Test it with the lamp close to the toy. There you see it best.' },
          { text: 'It gets darker.', why: 'How dark it is depends on the material of the toy. Look at where the shadow is.' },
          { text: 'It goes down.', why: 'Yes. The straight lines from the lamp past the toy now reach the wall at a lower place.', right: true },
        ] },
      ],
      id: [
        { q: 'Gunakan simulasi: atur “Lampu ke mainan” 20 cm dan “Mainan ke dinding” 20 cm. Berapa tinggi bayangan mainannya?', options: [
          { text: '10 cm', why: 'Itu tinggi mainannya sendiri. Baca angka di dinding.' },
          { text: '40 cm', why: 'Itu jarak dari lampu ke dinding. Baca angka di dinding.' },
          { text: '20 cm', why: 'Ya. Jarak dinding dari lampu dua kali jarak mainan dari lampu, jadi bayangannya dua kali lebih tinggi.', right: true },
        ] },
        { q: 'Dalang ingin bayangan wayang di layar menjadi lebih besar. Lampu dan layar tetap di tempatnya. Apa yang harus dilakukan dalang?', options: [
          { text: 'Mendekatkan wayang ke lampu.', why: 'Ya. Wayang itu lalu menghalangi bagian yang lebih besar dari cahaya yang menuju layar.', right: true },
          { text: 'Mendekatkan wayang ke layar.', why: 'Cobalah: geser mainan ke arah dinding. Bayangannya menjadi lebih kecil dan lebih tajam.' },
          { text: 'Memakai lampu yang lebih terang.', why: 'Lampu yang lebih terang membuat layar lebih terang. Ukuran bayangannya tetap.' },
          { text: 'Tidak ada. Bayangan selalu sebesar wayangnya.', why: 'Di simulasi, mainan yang sama membuat bayangan dengan ukuran yang berbeda-beda.' },
        ] },
        { q: 'Tepi sebuah bayangan sangat kabur. Apa penyebab yang paling mungkin?', options: [
          { text: 'Cahaya berbelok mengitari mainan.', why: 'Cahaya berjalan lurus. Nyalakan sinar cahaya dan perhatikan garisnya.' },
          { text: 'Lampunya lebar.', why: 'Ya. Cahaya dari bagian lampu yang berbeda melewati tepi mainan dengan arah yang berbeda.', right: true },
          { text: 'Dindingnya terlalu terang.', why: 'Dinding yang terang membuat bayangan lebih mudah dilihat, tetapi tidak membuat tepinya kabur.' },
        ] },
        { q: 'Kamu menaikkan lampu dan membiarkan mainan di tempatnya. Apa yang terjadi pada bayangan?', options: [
          { text: 'Bayangannya naik.', why: 'Ujilah dengan “Tinggi lampu” dan perhatikan kotak di dinding.' },
          { text: 'Bayangannya tetap di tempat yang sama.', why: 'Ujilah dengan lampu yang dekat dengan mainan. Di situ paling jelas terlihat.' },
          { text: 'Bayangannya menjadi lebih gelap.', why: 'Gelapnya bayangan bergantung pada bahan mainan. Perhatikan letak bayangannya.' },
          { text: 'Bayangannya turun.', why: 'Ya. Garis lurus dari lampu melewati mainan sekarang sampai di dinding pada tempat yang lebih rendah.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students measure how the height of a shadow depends on the distance of the lamp, and explain it with straight lines.',
        time: '40 minutes: 5 to predict, 15 to measure, 10 for the tasks, 10 to compare with a real lamp and conclude.',
        before: ['Darken the room a little. Bring a torch or a phone light, a cut-out of card on a stick and, if you can, a round lamp.', 'Let every student write the prediction with a number.', 'Show in the sim where the two distances are read.'],
        during: ['One student sets the distance, one reads the height on the wall, one writes. Change roles after each task.', 'Remind groups to change only one thing at a time.', 'Ask: where on the wall would you have to put your eye to see only half of the lamp? Let them point to the place. Nobody looks into a bright lamp.'],
        after: ['Repeat one measurement with the real torch: toy 20 cm from the light, wall 20 cm behind it. Is the shadow twice as tall?', 'Let students draw the two straight lines themselves, with a ruler.'],
        answers: [
          'Lab, toy 40 cm from the wall, lamp 1 cm wide: 17 cm at 60 cm, 18 cm at 50 cm, 20 cm at 40 cm, 23 cm at 30 cm and 30 cm at 20 cm. The shadow grows as the lamp comes closer. The last step adds 7 cm, the first only 1 cm.',
          'Try 1: thick card makes the darkest shadow. The shadow of clear plastic can hardly be seen; only the stick stays dark.',
          'Try 2, with 60 cm and 40 cm: the blurred edge grows from 0.7 cm (lamp 1 cm wide) to 5.3 cm (lamp 8 cm wide). The height stays 17 cm.',
          'Try 3: 20 and 20 cm, 25 and 25 cm, 30 and 30 cm, 35 and 35 cm or 40 and 40 cm. The toy is always exactly halfway between the lamp and the wall.',
        ],
        listen: ['“The lamp is closer, so the light is stronger and the shadow is bigger.” Ask what the lines do. A stronger lamp in the same place does not change the size.', '“The blurred part is not a shadow.” Ask how much of the lamp you could see from there.'],
        oneDevice: 'Show the sim on the board. Before each new distance, let students show with their hands how tall the shadow will be. A student reads the number and all write it on the empty worksheet. Do the material test with real things in the light of the projector. Nobody looks into its lens.',
      },
      id: {
        goal: 'Siswa mengukur pengaruh jarak lampu pada tinggi bayangan, lalu menjelaskannya dengan garis lurus.',
        time: '40 menit: 5 untuk prediksi, 15 untuk mengukur, 10 untuk tugas, 10 untuk membandingkan dengan lampu sungguhan dan menyimpulkan.',
        before: ['Gelapkan ruangan sedikit. Bawalah senter atau lampu ponsel, guntingan karton pada tongkat, dan jika ada, lampu bulat.', 'Minta setiap siswa menulis prediksi dengan angka.', 'Tunjukkan di simulasi tempat membaca kedua jarak.'],
        during: ['Satu siswa mengatur jarak, satu membaca tinggi di dinding, satu mencatat. Bertukar peran setelah setiap tugas.', 'Ingatkan kelompok untuk mengubah satu hal saja setiap kali.', 'Tanyakan: di bagian dinding mana matamu harus berada supaya hanya melihat setengah lampu? Minta siswa menunjuk tempatnya. Jangan ada yang menatap lampu yang terang.'],
        after: ['Ulangi satu pengukuran dengan senter sungguhan: mainan 20 cm dari cahaya, dinding 20 cm di belakangnya. Apakah bayangannya dua kali lebih tinggi?', 'Minta siswa menggambar sendiri kedua garis lurusnya dengan penggaris.'],
        answers: [
          'Lab, mainan 40 cm dari dinding, lebar lampu 1 cm: 17 cm pada 60 cm, 18 cm pada 50 cm, 20 cm pada 40 cm, 23 cm pada 30 cm, dan 30 cm pada 20 cm. Bayangan membesar ketika lampu mendekat. Langkah terakhir menambah 7 cm, langkah pertama hanya 1 cm.',
          'Coba 1: karton tebal membuat bayangan paling gelap. Bayangan plastik bening hampir tidak terlihat; hanya tongkatnya yang tetap gelap.',
          'Coba 2, dengan 60 cm dan 40 cm: tepi kabur melebar dari 0,7 cm (lebar lampu 1 cm) menjadi 5,3 cm (lebar lampu 8 cm). Tingginya tetap 17 cm.',
          'Coba 3: 20 dan 20 cm, 25 dan 25 cm, 30 dan 30 cm, 35 dan 35 cm, atau 40 dan 40 cm. Mainan selalu tepat di tengah antara lampu dan dinding.',
        ],
        listen: ['“Lampunya lebih dekat, jadi cahayanya lebih kuat dan bayangannya lebih besar.” Tanyakan apa yang terjadi pada garisnya. Lampu yang lebih kuat di tempat yang sama tidak mengubah ukurannya.', '“Bagian yang kabur bukan bayangan.” Tanyakan seberapa banyak bagian lampu yang terlihat dari tempat itu.'],
        oneDevice: 'Tampilkan simulasi di papan. Sebelum setiap jarak baru, minta siswa menunjukkan dengan tangan perkiraan tinggi bayangannya. Seorang siswa membaca angkanya dan semua mencatat di lembar kerja kosong. Lakukan uji bahan dengan benda sungguhan di dalam cahaya proyektor. Jangan ada yang menatap lensanya.',
      },
    },
  },
};
