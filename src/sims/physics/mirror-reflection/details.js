// Long-form text for the sim page aside, kept out of manifest.js.
/** Keeps every number and its unit on one line. */
const keep = (v) => (typeof v === 'string' ? v.replace(/(\d) (?=(?:cm|m)(?![A-Za-z]))/g, '$1\u00a0')
  : Array.isArray(v) ? v.map(keep) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, keep(x)])) : v);
export default keep({
  objectives: {
    en: [
      'Measure the angle of a light beam from the normal, before and after the mirror.',
      'Find the place where the image in a flat mirror seems to be.',
      'Find out by observation which directions a mirror swaps and which it does not.',
      'Use the rules of the mirror to guide light round an obstacle.',
    ],
    id: [
      'Mengukur sudut berkas cahaya dari garis normal, sebelum dan sesudah mengenai cermin.',
      'Menemukan tempat bayangan pada cermin datar tampak berada.',
      'Mengamati arah mana yang ditukar oleh cermin dan arah mana yang tidak.',
      'Memakai aturan cermin untuk mengarahkan cahaya melewati penghalang.',
    ],
  },
  tryThis: {
    en: [
      'Open “Left and right”. For each of the five pictures, say what you will see in the mirror. Then take the cloth away. How many times were you right?',
      'Open “Image”. Put the duck 35 cm from the mirror. Then move it 10 cm closer. By how many centimetres does the distance between the duck and its image change?',
      'Open the game and choose puzzle 3. Bring the light to the target with only two bounces. Then do it with three.',
    ],
    id: [
      'Buka “Kiri dan kanan”. Untuk setiap gambar dari lima gambar itu, sebutkan dulu apa yang akan kamu lihat di cermin. Lalu buka kainnya. Berapa kali tebakanmu benar?',
      'Buka “Bayangan”. Letakkan bebek 35 cm dari cermin. Lalu dekatkan 10 cm. Berapa sentimeter perubahan jarak antara bebek dan bayangannya?',
      'Buka permainan dan pilih teka-teki 3. Arahkan cahaya ke sasaran hanya dengan dua pantulan. Lalu lakukan dengan tiga pantulan.',
    ],
  },

  learn: {
    background: {
      en: [
        'Light travels in straight lines. When it meets a very smooth surface, such as a mirror or still water, it bounces off in one new direction. This is called reflection. A sheet of paper is rough when you look very closely. It throws the light to all sides, so you see the paper from everywhere, but you see no image in it.',
        'To measure the direction, draw a line at right angles to the mirror at the point where the light arrives. This line is the normal. The angle between the normal and the light that comes in is the angle of incidence. The angle between the normal and the light that goes out is the angle of reflection. The two angles are always equal.',
        'Your eyes and your brain expect that light has come in a straight line. So light from a mirror seems to come from a place behind it. There you see the image. It seems to be as far behind the mirror as the thing is in front, and it is the same size. You could not catch it on a sheet of paper there, because no light really comes from that place.',
        'Many people say that a mirror swaps left and right. It does not. Lift the hand that is nearer to the window: in the mirror, too, the hand on the window side goes up. What changes is front and back. You look to the mirror, and your image looks out of it. Writing looks reversed because you turned the page round to show it to the mirror.',
        'This sim makes some things simpler. The beam does not get wider or weaker on its way, and the light bounces off the front of the mirror. In most glass mirrors the shiny layer of metal is behind the glass.',
      ],
      id: [
        'Cahaya merambat lurus. Ketika mengenai permukaan yang sangat halus, misalnya cermin atau air yang tenang, cahaya memantul ke satu arah baru. Peristiwa ini disebut pemantulan. Selembar kertas sebenarnya kasar jika dilihat dari sangat dekat. Kertas memantulkan cahaya ke segala arah, jadi kertas terlihat dari mana saja, tetapi tidak ada bayangan di dalamnya.',
        'Untuk mengukur arahnya, gambarlah garis yang tegak lurus pada cermin di titik jatuhnya cahaya. Garis ini disebut garis normal. Sudut antara garis normal dan cahaya yang datang disebut sudut datang. Sudut antara garis normal dan cahaya yang dipantulkan disebut sudut pantul. Kedua sudut itu selalu sama besar.',
        'Mata dan otakmu mengira cahaya selalu datang lurus. Karena itu, cahaya dari cermin seolah-olah datang dari suatu tempat di belakangnya. Di sanalah kamu melihat bayangan. Jaraknya di belakang cermin tampak sama dengan jarak benda di depan cermin, dan ukurannya juga sama. Bayangan itu tidak dapat ditangkap dengan kertas di sana, karena sebenarnya tidak ada cahaya yang datang dari tempat itu.',
        'Banyak orang berkata bahwa cermin menukar kiri dan kanan. Sebenarnya tidak. Angkatlah tangan yang lebih dekat ke jendela: di cermin, tangan di sisi jendela juga yang naik. Yang berubah adalah depan dan belakang. Kamu menghadap ke cermin, dan bayanganmu menghadap keluar dari cermin. Tulisan tampak terbalik karena kamu memutar kertasnya supaya menghadap cermin.',
        'Simulasi ini menyederhanakan beberapa hal. Berkas cahayanya tidak melebar atau melemah di perjalanan, dan cahaya memantul di permukaan depan cermin. Pada kebanyakan cermin kaca, lapisan logam yang mengilap berada di belakang kaca.',
      ],
    },
    figure: {
      caption: {
        en: 'A mirror seen from above. The light from the duck reaches the eye by way of the mirror. Both angles at the normal are 25°. The eye sees the image straight ahead, on the dashed line, as far behind the mirror as the duck is in front.',
        id: 'Cermin dilihat dari atas. Cahaya dari bebek sampai ke mata lewat cermin. Kedua sudut pada garis normal besarnya 25°. Mata melihat bayangan lurus ke depan, pada garis putus-putus, sejauh jarak bebek di depan cermin.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        // duck at (112, 74), mirror at x = 202, 90 in front of it; the light meets the mirror at 25 degrees to the normal (another angle than in the prediction of the lab)
        const mx = 202, d = 90, A = (25 * Math.PI) / 180, tan = Math.tan(A), hy = 74 + d * tan, ex = 82, ey = hy + (mx - ex) * tan;
        const arc = (r, s) => `M${mx - r} ${hy}A${r} ${r} 0 0 ${s < 0 ? 1 : 0} ${(mx - r * Math.cos(A)).toFixed(1)} ${(hy + s * r * Math.sin(A)).toFixed(1)}`;
        return `
<svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('A mirror from above. Light goes from a duck 30 cm in front of the mirror to the mirror and on to an eye, with 25 degrees on both sides of the normal. A dashed line leads on to the image, 30 cm behind the mirror.', 'Cermin dilihat dari atas. Cahaya dari bebek 30 cm di depan cermin menuju cermin lalu ke mata, dengan sudut 25 derajat di kedua sisi garis normal. Garis putus-putus menuju bayangan 30 cm di belakang cermin.')}">
  <style>text{font:16.5px system-ui,sans-serif;fill:currentColor}.r{stroke:#e08a00;stroke-width:3;fill:none}</style>
  <path d="M${mx - d} 34H${mx + d}M${mx - d} 28V40M${mx} 28V40M${mx + d} 28V40" stroke="currentColor" stroke-width="1.3" fill="none"/>
  <text x="${mx - d / 2}" y="22" text-anchor="middle">30 cm</text><text x="${mx + d / 2}" y="22" text-anchor="middle">30 cm</text>
  <rect x="${mx}" y="48" width="9" height="172" fill="#a9743f"/><path d="M${mx} 48V220" stroke="#5aa7bd" stroke-width="3"/>
  <path d="M112 ${hy}H${mx}" stroke="currentColor" stroke-width="1.4" stroke-dasharray="6 4"/>
  <text x="4" y="${hy + 5}">${L('normal', 'garis normal')}</text>
  <path class="r" d="M${mx - d} 74L${mx} ${hy}L${ex} ${ey}"/><path class="r" d="M${mx} ${hy}L${mx + d} 74" stroke-dasharray="6 5" style="stroke-width:2"/>
  <path d="${arc(38, -1)}M0 0${arc(38, 1)}" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <text x="${mx - 48}" y="${hy - 5}" text-anchor="end">25°</text><text x="${mx - 48}" y="${hy + 18}" text-anchor="end">25°</text>
  <g id="k"><ellipse cx="${mx - d - 9}" cy="74" rx="14" ry="9" fill="#f2c21b"/><circle cx="${mx - d}" cy="74" r="7" fill="#f2c21b" stroke="#a87b00"/><path d="M${mx - d + 6} 70l8 4l-8 4z" fill="#e8751a"/></g>
  <g opacity=".6"><ellipse cx="${mx + d + 9}" cy="74" rx="14" ry="9" fill="#f2c21b"/><circle cx="${mx + d}" cy="74" r="7" fill="#f2c21b" stroke="#a87b00"/><path d="M${mx + d - 6} 70l-8 4l8 4z" fill="#e8751a"/></g>
  <text x="${mx - d - 30}" y="80" text-anchor="end">${L('duck', 'bebek')}</text><text x="${mx + d + 22}" y="105" text-anchor="middle">${L('image', 'bayangan')}</text>
  <circle cx="${ex - 9}" cy="${ey + 5}" r="11" fill="#fff" stroke="#333" stroke-width="1.5"/><circle cx="${ex - 5}" cy="${ey + 3}" r="5" fill="#333"/><text x="${ex - 28}" y="${ey + 11}" text-anchor="end">${L('eye', 'mata')}</text>
  <text x="${mx}" y="241" text-anchor="middle">${L('mirror', 'cermin')}</text><text x="100" y="241" text-anchor="middle" font-style="italic">${L('in front', 'depan')}</text><text x="312" y="241" text-anchor="middle" font-style="italic">${L('behind', 'belakang')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'On a mirror, light bounces off in one new direction. This is reflection.',
        'Angles are measured from the normal, not from the glass.',
        'The angle of reflection is equal to the angle of incidence.',
        'The image seems to be as far behind a flat mirror as the thing is in front of it.',
        'A mirror swaps front and back. It does not swap left and right.',
      ],
      id: [
        'Pada cermin, cahaya memantul ke satu arah baru. Peristiwa ini disebut pemantulan.',
        'Sudut diukur dari garis normal, bukan dari kacanya.',
        'Sudut pantul sama besar dengan sudut datang.',
        'Bayangan tampak berada di belakang cermin datar sejauh jarak benda di depannya.',
        'Cermin menukar depan dan belakang. Cermin tidak menukar kiri dan kanan.',
      ],
    },
    vocabulary: {
      en: [
        ['Reflection', 'Light bounces off a surface.'],
        ['Beam', 'A thin bundle of light, for example from a torch with a narrow slit.'],
        ['Normal', 'The line at right angles to the mirror at the point where the light arrives.'],
        ['Angle of incidence', 'The angle between the normal and the light that comes in.'],
        ['Angle of reflection', 'The angle between the normal and the light that goes out.'],
        ['Image', 'What you see in the mirror. In a flat mirror it seems to be behind the glass.'],
      ],
      id: [
        ['Pemantulan', 'Cahaya memantul dari suatu permukaan.'],
        ['Berkas cahaya', 'Kumpulan cahaya yang sempit, misalnya dari senter dengan celah tipis.'],
        ['Garis normal', 'Garis yang tegak lurus pada cermin di titik jatuhnya cahaya.'],
        ['Sudut datang', 'Sudut antara garis normal dan cahaya yang datang.'],
        ['Sudut pantul', 'Sudut antara garis normal dan cahaya yang dipantulkan.'],
        ['Bayangan', 'Gambar benda yang kamu lihat di cermin. Kata ini juga dipakai untuk daerah gelap di belakang benda yang disinari, tetapi itu hal yang berbeda.'],
      ],
    },
    misconceptions: {
      en: [
        ['“The image is on the glass of the mirror.”', 'It seems to be behind the glass. Move your head sideways: the image moves behind the frame like a thing in the next room.'],
        ['“A mirror swaps left and right.”', 'The hand on the window side stays on the window side. Only front and back are swapped.'],
        ['“The angle is measured between the beam and the mirror.”', 'It is measured from the normal. A beam that makes 20° with the glass has an angle of incidence of 70°.'],
        ['“If I step back, I see more of myself in the mirror.”', 'With a flat mirror on a wall you see the same part of yourself from near and from far. Try it at home.'],
      ],
      id: [
        ['“Bayangan ada pada kaca cermin.”', 'Bayangan tampak berada di belakang kaca. Gerakkan kepalamu ke samping: bayangan bergeser di balik bingkai seperti benda di ruangan sebelah.'],
        ['“Cermin menukar kiri dan kanan.”', 'Tangan di sisi jendela tetap di sisi jendela. Yang tertukar hanya depan dan belakang.'],
        ['“Sudut diukur antara berkas cahaya dan cermin.”', 'Sudut diukur dari garis normal. Berkas yang membentuk 20° dengan kaca mempunyai sudut datang 70°.'],
        ['“Kalau aku mundur, bagian tubuhku yang terlihat di cermin lebih banyak.”', 'Pada cermin datar di dinding, bagian tubuh yang terlihat tetap sama dari dekat maupun dari jauh. Cobalah di rumah.'],
      ],
    },
    realWorld: {
      en: [
        'A periscope has two mirrors, one above the other. With it you can look over a wall. Puzzle 2 works in the same way.',
        'Motorbikes and cars have mirrors that bring the light from the road behind to the eyes of the driver.',
        'In a small shop or a dance room a large mirror on the wall makes the room look twice as deep.',
        'Astronauts left special mirrors on the Moon. Light from a laser on Earth comes back from them, and the time it takes shows how far away the Moon is.',
      ],
      id: [
        'Periskop mempunyai dua cermin, satu di atas yang lain. Dengan periskop kamu dapat melihat ke balik tembok. Teka-teki 2 bekerja dengan cara yang sama.',
        'Sepeda motor dan mobil mempunyai kaca spion yang mengarahkan cahaya dari jalan di belakang ke mata pengemudi.',
        'Di toko kecil atau ruang tari, cermin besar di dinding membuat ruangan tampak dua kali lebih dalam.',
        'Para astronaut meninggalkan cermin khusus di Bulan. Cahaya laser dari Bumi dipantulkan kembali olehnya, dan lama perjalanannya menunjukkan seberapa jauh Bulan.',
      ],
    },
    questions: {
      en: [
        { q: 'How must you hold a mirror so that the light of your torch comes straight back to the torch?', a: 'The mirror must face the torch squarely. Then the light travels along the normal. Both angles are 0°.' },
        { q: 'Why do you see your face in still water, but not in water with waves?', a: 'Still water is smooth, so neighbouring rays of light also leave it side by side. Waves are like many small mirrors that look in different directions, so the image breaks up.' },
        { q: 'A cat sees another cat in a mirror that stands on the floor. It walks behind the mirror. What does it find there?', a: 'Nothing. The image only seems to be behind the mirror. No light comes from there.' },
      ],
      id: [
        { q: 'Bagaimana kamu harus memegang cermin supaya cahaya sentermu kembali lurus ke senter?', a: 'Cermin harus menghadap tepat ke senter. Cahaya lalu merambat sepanjang garis normal. Kedua sudutnya 0°.' },
        { q: 'Mengapa kamu dapat melihat wajahmu di air yang tenang, tetapi tidak di air yang bergelombang?', a: 'Air yang tenang permukaannya halus, jadi cahaya memantul dengan teratur. Gelombang seperti banyak cermin kecil yang menghadap ke arah berbeda, jadi bayangannya pecah.' },
        { q: 'Seekor kucing melihat kucing lain di cermin yang berdiri di lantai. Ia berjalan ke belakang cermin. Apa yang ia temukan di sana?', a: 'Tidak ada apa-apa. Bayangan hanya tampak berada di belakang cermin. Tidak ada cahaya yang datang dari sana.' },
      ],
    },
    quiz: {
      en: [
        { q: 'In the sim, open “Angles”, set the torch to 65° and find the light with the card. How large is the angle between the beam that comes in and the beam that goes out?', options: [
          { text: '65°', why: 'This is only the angle from the normal to one of the beams.' },
          { text: '25°', why: 'This is the angle between a beam and the glass.' },
          { text: '130°', why: '65° on one side of the normal and 65° on the other side make 130°.', right: true },
          { text: '180°', why: 'Then the light would go straight on, without a mirror.' },
        ] },
        { q: 'A beam of light meets a mirror. The angle between the beam and the glass is 20°. How large is the angle of reflection?', options: [
          { text: '70°', why: 'The normal stands at 90° to the glass, and 90° − 20° = 70°. The angle of reflection is just as large.', right: true },
          { text: '20°', why: 'This angle was measured from the glass. Start at the normal.' },
          { text: '40°', why: 'The angle does not become twice as large. It stays equal.' },
          { text: '90°', why: 'Then the light would run along the glass.' },
        ] },
        { q: 'You stand 2 m in front of a flat mirror. You walk 50 cm towards it. How far is your image from you now?', options: [
          { text: '1.5 m', why: 'This is how far you are from the mirror. Your image is behind it.' },
          { text: '3 m', why: 'You are 1.5 m in front of the mirror and your image is 1.5 m behind it.', right: true },
          { text: '3.5 m', why: 'Your image has moved too, not only you.' },
          { text: '4 m', why: 'That was the distance before you walked.' },
        ] },
        { q: 'On the front of many ambulances the word AMBULANCE is painted in mirror writing. How does this help?', options: [
          { text: 'The ambulance driver can read it better.', why: 'The ambulance driver sits behind the word and does not see it.' },
          { text: 'A mirror swaps left and right, so all writing on cars must be reversed.', why: 'A mirror swaps front and back. Most writing on cars is not reversed.' },
          { text: 'It can be read from the side of the road.', why: 'From there, mirror writing is hard to read.' },
          { text: 'A driver in front sees it in the car mirror, and there it can be read.', why: 'The front of the ambulance faces the mirror, like the card of the robot. Writing that is already reversed looks right in the mirror.', right: true },
        ] },
      ],
      id: [
        { q: 'Di simulasi, buka “Sudut”, atur senter ke 65°, lalu temukan cahayanya dengan kartu. Berapa besar sudut antara berkas yang datang dan berkas yang dipantulkan?', options: [
          { text: '65°', why: 'Ini hanya sudut dari garis normal ke salah satu berkas.' },
          { text: '25°', why: 'Ini sudut antara berkas dan kaca.' },
          { text: '130°', why: '65° di satu sisi garis normal dan 65° di sisi lainnya menjadi 130°.', right: true },
          { text: '180°', why: 'Jika begitu, cahaya berjalan lurus terus, seperti tanpa cermin.' },
        ] },
        { q: 'Seberkas cahaya mengenai cermin. Sudut antara berkas dan kaca adalah 20°. Berapa besar sudut pantulnya?', options: [
          { text: '70°', why: 'Garis normal membentuk 90° dengan kaca, dan 90° − 20° = 70°. Sudut pantulnya sama besar.', right: true },
          { text: '20°', why: 'Sudut ini diukur dari kaca. Mulailah dari garis normal.' },
          { text: '40°', why: 'Sudutnya tidak menjadi dua kali lipat. Besarnya tetap sama.' },
          { text: '90°', why: 'Jika begitu, cahaya merambat sepanjang kaca.' },
        ] },
        { q: 'Kamu berdiri 2 m di depan cermin datar. Kamu berjalan 50 cm mendekatinya. Berapa jarak bayanganmu dari kamu sekarang?', options: [
          { text: '1,5 m', why: 'Ini jarakmu ke cermin. Bayanganmu ada di belakangnya.' },
          { text: '3 m', why: 'Kamu 1,5 m di depan cermin dan bayanganmu 1,5 m di belakangnya.', right: true },
          { text: '3,5 m', why: 'Bayanganmu juga bergerak, bukan hanya kamu.' },
          { text: '4 m', why: 'Itu jaraknya sebelum kamu berjalan.' },
        ] },
        { q: 'Di bagian depan banyak ambulans, kata AMBULANCE ditulis terbalik seperti tulisan cermin. Apa gunanya?', options: [
          { text: 'Supaya sopir ambulans lebih mudah membacanya.', why: 'Sopir ambulans duduk di belakang tulisan itu dan tidak melihatnya.' },
          { text: 'Cermin menukar kiri dan kanan, jadi semua tulisan di mobil harus dibalik.', why: 'Cermin menukar depan dan belakang. Kebanyakan tulisan di mobil tidak dibalik.' },
          { text: 'Supaya dapat dibaca dari pinggir jalan.', why: 'Dari sana, tulisan cermin justru sulit dibaca.' },
          { text: 'Pengemudi di depannya melihatnya di kaca spion, dan di sana tulisan itu dapat dibaca.', why: 'Bagian depan ambulans menghadap kaca spion, seperti kartu robot. Tulisan yang sudah dibalik tampak benar di cermin.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students find the two rules of the flat mirror from their own measurements, and can explain why a mirror does not swap left and right.',
        time: 'One lesson of 35 minutes: 5 to predict, 20 for the lab, 10 for “Left and right” with the whole class. The game fits into a second lesson or homework.',
        before: [
          'Let everyone write down two numbers for the prediction before the torch is switched on.',
          'If you have a real mirror and a torch: cover the torch with black paper that has a narrow slit, and let the light run along a sheet of white paper. Nobody shines sunlight or a laser at the eyes of others.',
        ],
        during: [
          'Before the torch is switched on for the first time, students put the card where they expect the light. They also place the flag before they show the light rays. The Record button works only when the card or the flag is in the right place.',
          'Ask often: “From where do you measure the angle?”',
          'The table is complete with nine rows: five angles and four distances. Empty places show a dash.',
        ],
        after: [
          'Let students say both rules in their own words and point to the rows that prove them.',
          'Stand in front of a real mirror. Name the sides by the window and the door, not by left and right.',
        ],
        answers: [
          'Prediction: 30° and 20 cm.',
          'Lab, angles: 20° and 20°, 30° and 30°, 45° and 45°, 60° and 60°, 75° and 75°. Distances: 10 and 10 cm, 15 and 15 cm, 25 and 25 cm, 40 and 40 cm. When the duck stands 40 cm in front of the mirror, it is 80 cm from its own image.',
          'Try this 1: the hand on the window side is up; the hand on the plant side is up; the hands point out of the mirror; the word on the card is reversed; the word on the clear sheet can be read.',
          'Try this 2: from 70 cm to 50 cm, so 20 cm. The duck and its image both move 10 cm.',
          'Try this 3: with two bounces, first push mirror 2 out of the way, then for example mirror 1 at 297° and mirror 3 at 108°. With three, with all mirrors in their first places, for example mirror 1 at 302°, mirror 2 at 232° and mirror 3 at 99°. Puzzle 1: mirror 1 at 199°. Puzzle 2: mirror 1 at 225° and mirror 2 at 45°. Other answers are possible, because the mirrors can also be moved.',
        ],
        listen: '“The mirror turns me round, so my left hand becomes my right hand.” Ask: “Which hand is on the window side?”',
        oneDevice: 'Show the sim to the whole class. Before each measurement the students show the angle with their arms, then one student sets the card. Everyone fills in the printed worksheet.',
      },
      id: {
        goal: 'Siswa menemukan dua aturan cermin datar dari pengukurannya sendiri, dan dapat menjelaskan mengapa cermin tidak menukar kiri dan kanan.',
        time: 'Satu jam pelajaran 35 menit: 5 untuk prediksi, 20 untuk lab, 10 untuk “Kiri dan kanan” bersama seluruh kelas. Permainannya dapat dikerjakan pada jam pelajaran kedua atau di rumah.',
        before: [
          'Minta setiap siswa menulis dua angka sebagai prediksi sebelum senter dinyalakan.',
          'Jika ada cermin dan senter sungguhan: tutup senter dengan kertas hitam yang bercelah sempit, dan biarkan cahayanya merambat di atas kertas putih. Jangan mengarahkan cahaya matahari atau laser ke mata orang lain.',
        ],
        during: [
          'Sebelum senter dinyalakan untuk pertama kali, siswa meletakkan kartu di tempat yang diduganya akan dilalui cahaya. Bendera juga diletakkan dulu sebelum sinar cahaya ditampilkan. Tombol Catat hanya berfungsi jika kartu atau benderanya sudah di tempat yang tepat.',
          'Sering-seringlah bertanya, “Dari mana kamu mengukur sudutnya?”',
          'Tabel lengkap dengan sembilan baris: lima sudut dan empat jarak. Kolom yang kosong berisi tanda garis.',
        ],
        after: [
          'Minta siswa mengucapkan kedua aturan dengan kata-katanya sendiri dan menunjuk baris yang membuktikannya.',
          'Berdirilah di depan cermin sungguhan. Sebut sisinya dengan jendela dan pintu, bukan dengan kiri dan kanan.',
        ],
        answers: [
          'Prediksi: 30° dan 20 cm.',
          'Lab, sudut: 20° dan 20°, 30° dan 30°, 45° dan 45°, 60° dan 60°, 75° dan 75°. Jarak: 10 dan 10 cm, 15 dan 15 cm, 25 dan 25 cm, 40 dan 40 cm. Jika bebek berada 40 cm di depan cermin, jaraknya ke bayangannya sendiri 80 cm.',
          'Coba ini 1: tangan di sisi jendela terangkat; tangan di sisi tanaman terangkat; tangan menunjuk keluar dari cermin; tulisan pada kartu tampak terbalik; tulisan pada lembaran bening dapat dibaca.',
          'Coba ini 2: dari 70 cm menjadi 50 cm, jadi 20 cm. Bebek dan bayangannya masing-masing bergerak 10 cm.',
          'Coba ini 3: dengan dua pantulan, singkirkan dulu cermin 2, lalu misalnya cermin 1 di 297° dan cermin 3 di 108°. Dengan tiga pantulan, semua cermin tetap di tempat awalnya, misalnya cermin 1 di 302°, cermin 2 di 232°, dan cermin 3 di 99°. Teka-teki 1: cermin 1 di 199°. Teka-teki 2: cermin 1 di 225° dan cermin 2 di 45°. Jawaban lain juga mungkin, karena cermin dapat digeser.',
        ],
        listen: '“Cermin memutar tubuhku, jadi tangan kiriku menjadi tangan kanan.” Tanyakan, “Tangan mana yang ada di sisi jendela?”',
        oneDevice: 'Tampilkan simulasi untuk seluruh kelas. Sebelum setiap pengukuran, siswa menunjukkan sudutnya dengan lengan, lalu satu siswa mengatur kartu. Semua mengisi lembar kerja cetak.',
      },
    },
  },
});
