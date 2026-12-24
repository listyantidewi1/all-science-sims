// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Follow a drop of blood on one round through the body and name every stop.',
      'Find the left and the right half of a heart in a picture that is seen from the front.',
      'Tell arteries and veins apart by where they lead.',
      'Measure a pulse and find out how the time for one round depends on it.',
    ],
    id: [
      'Mengikuti setetes darah dalam satu putaran di dalam tubuh dan menyebutkan setiap perhentiannya.',
      'Menemukan jantung bagian kiri dan bagian kanan pada gambar yang dilihat dari depan.',
      'Membedakan arteri dan vena dari arah alirannya.',
      'Mengukur denyut nadi dan mencari tahu bagaimana waktu satu putaran bergantung padanya.',
    ],
  },
  tryThis: {
    en: [
      'One artery in the picture carries dark red blood, and one vein carries bright red blood. Find both and tap them. Where do they lead?',
      'Press Pause and count the drops in the big vein and in the aorta. Where is more of the blood? What does this tell you about how fast it flows there?',
      'When he sits, one round takes 39 seconds. At which heart rate does it take only half as long? Guess first, then use “Measure pulse and round”.',
    ],
    id: [
      'Di gambar ada satu arteri yang membawa darah merah gelap dan satu vena yang membawa darah merah terang. Temukan dan ketuk keduanya. Ke mana arahnya?',
      'Tekan Jeda dan hitung tetes di vena besar dan di aorta. Di mana darahnya lebih banyak? Apa artinya bagi kecepatan alirannya di sana?',
      'Saat dia duduk, satu putaran memerlukan 39 detik. Pada denyut jantung berapa waktunya hanya separuh? Tebak dulu, lalu gunakan “Mengukur denyut dan putaran”.',
    ],
  },

  learn: {
    background: {
      en: [
        'Every part of your body needs oxygen, all the time. Blood brings it there. The heart is the pump that keeps the blood moving. It is a hollow muscle about as big as your fist, and it lies in the middle of the chest with its tip pointing to your left.',
        'A wall divides the heart into two halves, so it is really two pumps in one. The right half pushes blood to the lungs. There the blood takes in oxygen and gives off carbon dioxide, which you breathe out. The blood comes back to the left half, and the left half pushes it through the whole body. In the muscles and organs the blood gives away oxygen and takes carbon dioxide with it. Then it returns to the right half. In one round a drop passes through the heart twice. This is called double circulation.',
        'Vessels that lead away from the heart are called arteries. Their walls are thick because the heart pushes the blood into them with force. Vessels that lead to the heart are called veins. They are wide and have thin walls. Most of your blood is in the veins, where it flows slowly. Between arteries and veins lie the capillaries, which are thinner than a hair. Only through their walls can oxygen leave the blood.',
        'When you run, your muscles need much more oxygen. The heart beats more often, and it also pushes out more blood with each beat. So one round takes much less time. In this simulation the heart moves about 4 litres a minute when the boy sits and about 11 litres when he runs. The numbers fit a child of 35 kg who has about 2.6 litres of blood. Real children differ from each other.',
      ],
      id: [
        'Setiap bagian tubuhmu memerlukan oksigen setiap saat. Darah membawanya ke sana. Jantung adalah pompa yang membuat darah terus mengalir. Jantung berupa otot berongga, kira-kira sebesar kepalan tanganmu, dan letaknya di tengah dada dengan ujung yang mengarah ke kiri tubuhmu.',
        'Sebuah dinding membagi jantung menjadi dua bagian, jadi sebenarnya jantung adalah dua pompa dalam satu. Bagian kanan mendorong darah ke paru-paru. Di sana darah mengambil oksigen dan melepaskan karbon dioksida, yang kamu embuskan. Darah kembali ke bagian kiri, lalu bagian kiri mendorongnya ke seluruh tubuh. Di otot dan organ, darah memberikan oksigen dan membawa karbon dioksida. Setelah itu darah kembali ke bagian kanan. Dalam satu putaran, setetes darah melewati jantung dua kali. Ini disebut peredaran darah ganda.',
        'Pembuluh yang meninggalkan jantung disebut arteri atau pembuluh nadi. Dindingnya tebal karena jantung mendorong darah ke dalamnya dengan kuat. Pembuluh yang menuju jantung disebut vena atau pembuluh balik. Vena itu lebar dan dindingnya tipis. Sebagian besar darahmu ada di vena, dan di sana darah mengalir perlahan. Di antara arteri dan vena ada pembuluh kapiler, yang lebih tipis daripada rambut. Hanya melalui dinding kapiler oksigen bisa keluar dari darah.',
        'Saat kamu berlari, ototmu memerlukan jauh lebih banyak oksigen. Jantung berdenyut lebih sering, dan setiap denyut juga mendorong lebih banyak darah. Karena itu satu putaran memerlukan waktu yang jauh lebih singkat. Dalam simulasi ini jantung memompa sekitar 4 liter per menit saat anak itu duduk dan sekitar 11 liter saat dia berlari. Angkanya cocok untuk anak dengan berat badan 35 kg yang mempunyai sekitar 2,6 liter darah. Pada setiap anak, angkanya berbeda.',
      ],
    },
    figure: {
      caption: {
        en: 'The way of the blood, simplified: one heart, two pumps, two loops. Look at the arrows and not at the colour: arteries lead away from the heart, veins lead to it. As in the sim, the heart is seen from the front.',
        id: 'Jalan darah yang disederhanakan: satu jantung, dua pompa, dua lintasan. Perhatikan panahnya, bukan warnanya: arteri meninggalkan jantung, vena menuju jantung. Seperti di simulasi, jantung dilihat dari depan.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const pipe = (d, c, w) => `<path d="${d}" stroke="currentColor" stroke-opacity=".55" stroke-width="${w + 5}"/><path d="${d}" stroke="${c}" stroke-width="${w}"/>`;
        const D = '#8a1a2c', B = '#e03535';
        const arrow = (x, y, down) => `<path d="M${x - 7} ${y + (down ? -6 : 6)}L${x} ${y + (down ? 7 : -7)}L${x + 7} ${y + (down ? -6 : 6)}z" fill="#fff"/>`;
        return `
<svg viewBox="0 0 360 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Two loops that meet in the heart: right half, lung artery, lungs, lung veins, left half, aorta, muscles and organs, big veins, right half again', 'Dua lintasan yang bertemu di jantung: bagian kanan, arteri paru-paru, paru-paru, vena paru-paru, bagian kiri, aorta, otot dan organ, vena besar, kembali ke bagian kanan')}">
  <style>text{font:15px system-ui,sans-serif;fill:currentColor;text-anchor:middle}.b{font-weight:700}.w{fill:#fff;font-weight:700}.v{fill:none;stroke-linejoin:round}</style>
  <g class="v">
    ${pipe('M150 170V140Q150 120 130 120H118Q98 120 98 100V72', D, 13)}
    ${pipe('M262 72V100Q262 120 242 120H230Q210 120 210 140V170', B, 13)}
    ${pipe('M210 246V276Q210 296 230 296H242Q262 296 262 316V346', B, 13)}
    ${pipe('M98 346V316Q98 296 118 296H130Q150 296 150 276V246', D, 13)}
  </g>
  <rect x="62" y="26" width="236" height="50" rx="22" fill="#f3aaa2" stroke="currentColor" stroke-width="1.5"/>
  <text x="180" y="57" class="b" style="fill:#3b0d12">${L('lungs', 'paru-paru')}</text>
  <rect x="62" y="342" width="236" height="50" rx="12" fill="#d98a7e" stroke="currentColor" stroke-width="1.5"/>
  <text x="180" y="373" class="b" style="fill:#3b0d12">${L('muscles and organs', 'otot dan organ')}</text>
  <path d="M176 162H128Q108 162 108 186Q108 226 176 254z" fill="${D}" stroke="currentColor" stroke-width="1.5"/>
  <path d="M184 162H232Q252 162 252 186Q252 226 184 254z" fill="${B}" stroke="currentColor" stroke-width="1.5"/>
  <text x="143" y="194" class="w">${L('right', 'bagian')}</text><text x="146" y="212" class="w">${L('half', 'kanan')}</text>
  <text x="217" y="194" class="w">${L('left', 'bagian')}</text><text x="214" y="212" class="w">${L('half', 'kiri')}</text>
  ${arrow(98, 96, false)}${arrow(262, 96, true)}${arrow(262, 322, true)}${arrow(98, 322, false)}
  <text x="45" y="112">${L('artery', 'arteri')}</text><text x="314" y="112">${L('vein', 'vena')}</text>
  <text x="314" y="314">${L('artery', 'arteri')}</text><text x="45" y="314">${L('vein', 'vena')}</text>
  <text x="180" y="18">${L('+ oxygen, − carbon dioxide', '+ oksigen, − karbon dioksida')}</text>
  <text x="180" y="412">${L('− oxygen, + carbon dioxide', '− oksigen, + karbon dioksida')}</text>
  <text x="45" y="200">${L('his', 'sisi')}</text><text x="45" y="218">${L('right', 'kanannya')}</text>
  <text x="314" y="200">${L('his', 'sisi')}</text><text x="314" y="218">${L('left', 'kirinya')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'The heart has two halves with a wall between them. The right half pumps blood to the lungs, the left half pumps it through the whole body.',
        'In one round the blood passes through the heart twice.',
        'Arteries lead away from the heart, veins lead to the heart. It does not matter how much oxygen is in the blood.',
        'Blood is always red: bright red with much oxygen, dark red with less.',
        'Valves work like one-way doors. They keep the blood from flowing back.',
        'When the muscles work, the heart beats more often and pushes out more with each beat, so the round takes less time.',
      ],
      id: [
        'Jantung mempunyai dua bagian dengan dinding di antaranya. Bagian kanan memompa darah ke paru-paru, bagian kiri memompa darah ke seluruh tubuh.',
        'Dalam satu putaran, darah melewati jantung dua kali.',
        'Arteri meninggalkan jantung, vena menuju jantung. Banyaknya oksigen di dalam darah tidak menentukan namanya.',
        'Darah selalu merah: merah terang jika oksigennya banyak, merah gelap jika oksigennya lebih sedikit.',
        'Katup bekerja seperti pintu satu arah. Katup mencegah darah mengalir kembali.',
        'Saat otot bekerja, jantung berdenyut lebih sering dan mendorong lebih banyak darah setiap denyut, sehingga satu putaran memerlukan waktu lebih singkat.',
      ],
    },
    vocabulary: {
      en: [
        ['Atrium', 'One of the two upper rooms of the heart. It collects the blood that arrives.'],
        ['Ventricle', 'One of the two lower rooms of the heart. It pumps the blood out.'],
        ['Valve', 'A door in the heart that opens only one way.'],
        ['Artery', 'A vessel that leads away from the heart.'],
        ['Vein', 'A vessel that leads to the heart.'],
        ['Capillary', 'One of the thinnest vessels. Here the blood gives and takes oxygen and carbon dioxide.'],
        ['Pulse', 'The push of each heartbeat that you can feel in an artery, for example at the wrist.'],
      ],
      id: [
        ['Serambi', 'Salah satu dari dua ruang atas jantung. Ruang ini menampung darah yang datang. Nama lainnya atrium.'],
        ['Bilik', 'Salah satu dari dua ruang bawah jantung. Ruang ini memompa darah keluar. Nama lainnya ventrikel.'],
        ['Katup', 'Pintu di dalam jantung yang hanya membuka ke satu arah.'],
        ['Arteri', 'Pembuluh yang meninggalkan jantung. Nama lainnya pembuluh nadi.'],
        ['Vena', 'Pembuluh yang menuju jantung. Nama lainnya pembuluh balik.'],
        ['Kapiler', 'Pembuluh yang paling tipis. Di sini darah memberi dan mengambil oksigen dan karbon dioksida.'],
        ['Denyut nadi', 'Dorongan setiap denyut jantung yang bisa kamu rasakan di arteri, misalnya di pergelangan tangan.'],
      ],
    },
    misconceptions: {
      en: [
        ['Blood with little oxygen is blue.', 'It is dark red. Veins look bluish because of the way light passes through the skin. Some books draw them blue only to make the picture easier to read.'],
        ['Arteries always carry blood with much oxygen.', 'The name tells you the direction, not the oxygen. The lung artery leads away from the heart and carries dark red blood.'],
        ['The left half of the heart is on the left of the picture.', 'In a picture seen from the front the person looks at you, like a friend who stands in front of you. His left side is on your right.'],
        ['The heart lies on the left side of the chest.', 'It lies in the middle, behind the breastbone. Its tip points to the left, and there you feel the beat best.'],
      ],
      id: [
        ['Darah yang sedikit oksigennya berwarna biru.', 'Warnanya merah gelap. Vena terlihat kebiruan karena cara cahaya menembus kulit. Beberapa buku menggambarnya biru hanya agar gambarnya lebih mudah dibaca.'],
        ['Arteri selalu membawa darah yang banyak oksigennya.', 'Nama itu menunjukkan arah, bukan oksigennya. Arteri paru-paru meninggalkan jantung dan membawa darah merah gelap.'],
        ['Jantung bagian kiri ada di sebelah kiri gambar.', 'Pada gambar yang dilihat dari depan, orang itu menghadap kepadamu, seperti teman yang berdiri di depanmu. Sisi kirinya ada di sebelah kananmu.'],
        ['Jantung terletak di sisi kiri dada.', 'Jantung terletak di tengah, di belakang tulang dada. Ujungnya mengarah ke kiri, dan di sanalah denyutnya paling terasa.'],
      ],
    },
    realWorld: {
      en: [
        'A nurse who counts your pulse at the wrist feels the push of the left ventricle in an artery. A child who is awake and sits still often has 75 to 118 beats a minute.',
        'Through a stethoscope a doctor hears “lub-dub”. These are the valves of the heart as they shut. Turn on “Hear the heart” to listen to it.',
        'People who train for long runs have a heart that pushes out more blood with each beat. At rest it may need only 40 to 60 beats a minute.',
        'On a long bus ride it helps to move your feet. The muscles of the legs squeeze the veins and push the blood up towards the heart.',
      ],
      id: [
        'Perawat yang menghitung nadimu di pergelangan tangan merasakan dorongan bilik kiri di dalam arteri. Anak yang bangun dan duduk tenang sering mempunyai 75 sampai 118 denyut per menit.',
        'Melalui stetoskop dokter mendengar bunyi “lub-dub”. Itu bunyi katup jantung saat menutup. Aktifkan “Dengarkan jantung” untuk mendengarnya.',
        'Orang yang berlatih lari jarak jauh mempunyai jantung yang mendorong lebih banyak darah setiap denyut. Saat istirahat, jantungnya mungkin hanya memerlukan 40 sampai 60 denyut per menit.',
        'Dalam perjalanan bus yang lama, ada baiknya kamu menggerakkan kaki. Otot kaki menekan vena dan mendorong darah naik ke arah jantung.',
      ],
    },
    questions: {
      en: [
        { q: 'Why does the left ventricle have a thicker wall than the right one?', a: 'The left ventricle pushes the blood through the whole body, the right one only to the lungs close by. More force needs more muscle.' },
        { q: 'A baby can be born with a hole in the wall between the two halves of the heart. Why can this be a problem?', a: 'Blood with much oxygen and blood with less oxygen can mix, and part of the blood goes to the lungs twice. The heart has to work harder. Small holes often close by themselves, larger ones can be repaired.' },
        { q: 'Why does your heart go on beating fast for a while after you stop running?', a: 'The muscles still need extra oxygen to recover, and the carbon dioxide has to be carried away.' },
      ],
      id: [
        { q: 'Mengapa dinding bilik kiri lebih tebal daripada dinding bilik kanan?', a: 'Bilik kiri mendorong darah ke seluruh tubuh, sedangkan bilik kanan hanya ke paru-paru yang dekat. Dorongan yang lebih kuat memerlukan otot yang lebih banyak.' },
        { q: 'Bayi bisa lahir dengan lubang di dinding antara kedua bagian jantung. Mengapa ini bisa menjadi masalah?', a: 'Darah yang banyak oksigennya dan darah yang lebih sedikit oksigennya bisa bercampur, dan sebagian darah pergi ke paru-paru dua kali. Jantung harus bekerja lebih berat. Lubang kecil sering menutup sendiri, lubang yang lebih besar dapat diperbaiki.' },
        { q: 'Mengapa jantungmu masih berdenyut cepat beberapa saat setelah kamu berhenti berlari?', a: 'Otot masih memerlukan oksigen tambahan untuk pulih, dan karbon dioksida harus dibawa pergi.' },
      ],
    },
    quiz: {
      en: [
        { q: 'In the sim, choose “Measure pulse and round” and set the heart rate to 120 per minute. What do you measure?', options: [
          { text: '120 beats in 15 seconds, one round in 21 seconds', why: '120 is the number of beats in a whole minute. 15 seconds are a quarter of it.' },
          { text: '30 beats in 15 seconds, one round in 39 seconds', why: '39 seconds is the time at 80 beats per minute. Measure again.' },
          { text: '30 beats in 15 seconds, one round in 21 seconds', why: '30 beats × 4 = 120 beats in a minute, and the drop is back after 21 seconds.', right: true },
          { text: '20 beats in 15 seconds, one round in 21 seconds', why: '20 beats × 4 = 80 beats in a minute. The heart rate was 120.' },
        ] },
        { q: 'Which vessel is an artery and carries dark red blood?', options: [
          { text: 'The big vein from the body', why: 'Its blood is dark red, but it leads to the heart. So it is a vein.' },
          { text: 'The lung artery', why: 'It leads away from the heart, and its blood is on the way to fetch oxygen.', right: true },
          { text: 'The lung vein', why: 'It leads to the heart, and its blood is bright red.' },
          { text: 'The aorta', why: 'It is an artery, but its blood is bright red.' },
        ] },
        { q: 'High on a mountain every breath brings less oxygen. You sit there quietly. What will your heart probably do?', options: [
          { text: 'Beat more often than at the beach.', why: 'Each drop carries less oxygen, so the blood has to go round more quickly to bring the muscles enough.', right: true },
          { text: 'Beat less often, to save oxygen.', why: 'Then the muscles and the brain would get even less oxygen.' },
          { text: 'Beat just as at the beach, because you sit.', why: 'The body needs the same amount of oxygen, but each drop carries less of it.' },
        ] },
        { q: 'A poster shows a heart from the front. You point to the thick-walled ventricle on the right of the poster. Where does it push the blood?', options: [
          { text: 'To the lungs, because it is the right ventricle.', why: 'On the poster the person looks at you. The right of the poster is his left side.' },
          { text: 'Into the right atrium.', why: 'A ventricle pumps blood out of the heart. The wall and the valves close all other ways.' },
          { text: 'Into the big veins.', why: 'Veins lead to the heart. A ventricle pumps into an artery.' },
          { text: 'Into the aorta and through the whole body.', why: 'It is the left ventricle. Its thick wall gives the push for the long way.', right: true },
        ] },
      ],
      id: [
        { q: 'Di simulasi, pilih “Mengukur denyut dan putaran” dan atur denyut jantung menjadi 120 per menit. Apa hasil pengukuranmu?', options: [
          { text: '120 denyut dalam 15 detik, satu putaran dalam 21 detik', why: '120 adalah jumlah denyut dalam satu menit penuh. 15 detik hanya seperempatnya.' },
          { text: '30 denyut dalam 15 detik, satu putaran dalam 39 detik', why: '39 detik adalah waktu pada 80 denyut per menit. Ukur sekali lagi.' },
          { text: '30 denyut dalam 15 detik, satu putaran dalam 21 detik', why: '30 denyut × 4 = 120 denyut dalam satu menit, dan tetesnya kembali setelah 21 detik.', right: true },
          { text: '20 denyut dalam 15 detik, satu putaran dalam 21 detik', why: '20 denyut × 4 = 80 denyut dalam satu menit. Padahal denyut jantungnya 120.' },
        ] },
        { q: 'Pembuluh mana yang termasuk arteri dan membawa darah merah gelap?', options: [
          { text: 'Vena besar dari tubuh', why: 'Darahnya merah gelap, tetapi arahnya menuju jantung. Jadi ini vena.' },
          { text: 'Arteri paru-paru', why: 'Pembuluh ini meninggalkan jantung, dan darahnya sedang menuju tempat mengambil oksigen.', right: true },
          { text: 'Vena paru-paru', why: 'Arahnya menuju jantung, dan darahnya merah terang.' },
          { text: 'Aorta', why: 'Ini memang arteri, tetapi darahnya merah terang.' },
        ] },
        { q: 'Di gunung yang tinggi, setiap tarikan napas membawa lebih sedikit oksigen. Kamu duduk tenang di sana. Apa yang mungkin terjadi pada jantungmu?', options: [
          { text: 'Berdenyut lebih sering daripada di pantai.', why: 'Setiap tetes membawa lebih sedikit oksigen, jadi darah harus berputar lebih cepat agar otot mendapat cukup oksigen.', right: true },
          { text: 'Berdenyut lebih jarang, untuk menghemat oksigen.', why: 'Kalau begitu, otot dan otak akan mendapat oksigen lebih sedikit lagi.' },
          { text: 'Berdenyut sama seperti di pantai, karena kamu duduk.', why: 'Tubuh memerlukan oksigen yang sama banyaknya, tetapi setiap tetes membawa lebih sedikit.' },
        ] },
        { q: 'Sebuah poster menunjukkan jantung dari depan. Kamu menunjuk bilik berdinding tebal di sebelah kanan poster. Ke mana bilik itu mendorong darah?', options: [
          { text: 'Ke paru-paru, karena itu bilik kanan.', why: 'Di poster, orang itu menghadap kepadamu. Sebelah kanan poster adalah sisi kirinya.' },
          { text: 'Ke serambi kanan.', why: 'Bilik memompa darah keluar dari jantung. Dinding dan katup menutup jalan yang lain.' },
          { text: 'Ke vena besar.', why: 'Vena menuju jantung. Bilik memompa darah ke arteri.' },
          { text: 'Ke aorta dan ke seluruh tubuh.', why: 'Itu bilik kiri. Dindingnya yang tebal memberi dorongan untuk jalan yang jauh.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students can describe one round of the blood with both passes through the heart, and show with their own numbers what changes when the body works.',
        time: '35 minutes: 5 to predict, 8 for the journey, 15 for the lab, 7 to talk. The third task can be homework.',
        before: [
          'Let everyone find the pulse at the wrist or at the side of the neck, with two fingers and not with the thumb.',
          'Two students stand face to face and raise their left hands. This prepares left and right in the picture.',
          'If you want the class to measure after exercise, ask first who should not exercise that day. The simulation gives numbers for everyone.',
        ],
        during: [
          'In the journey, ask for the reason before the tap: “Why there?” A wrong choice gets a hint and can be tried again.',
          'Let students count the beats themselves and only then read the number on the screen. “Skip” shortens the wait for the drop.',
          'In the graph the points do not lie on a straight line. Ask what happens between the first two points and between the last two.',
        ],
        after: [
          'Let students walk the round on the floor: four sheets of paper for right half, lungs, left half and body, with a red card for oxygen that is taken and given away.',
          'Compare the pulses of the class. Different numbers are normal.',
        ],
        answers: [
          'Journey: right half of the heart, lungs, left half of the heart, muscles and organs, right half again. The drop is in the heart twice in one round.',
          'Lab: he sits: 20 beats in 15 seconds, 80 a minute, 39 seconds. He walks: 27, 108, 24 seconds. He runs: 40, 160, 14 seconds. Other examples: 100 a minute gives 28 seconds, 180 gives 12 seconds.',
          'Prediction: a drop needs less time. With twice as many beats the round takes 14 seconds, less than half of 39, because each beat also pushes out more blood (about 50 mL when he sits, 70 mL when he runs).',
          'Beats in 15 seconds × 4 gives the column “per min”.',
          'Task 1: the lung artery leads from the heart to the lungs, the lung vein leads from the lungs to the heart.',
          'Task 2: about 30 of the 50 drops are in the big vein, 6 to 8 in the aorta (one or two may hide behind the heart). The same amount of blood passes through both every second, so it must flow more slowly where there is more of it.',
          'Task 3: at 124 beats per minute the round takes 19 seconds, about half of 39.',
        ],
        listen: '“Arteries are red and veins are blue.” Ask the student to tap the lung artery and to say where it leads and what colour its blood has.',
        oneDevice: 'Show the journey on the projector. At each stop the class points to the place where the drop goes next. For the lab, one group counts the beats, another watches the gold drop, and a third writes the table on the board.',
      },
      id: {
        goal: 'Siswa dapat menjelaskan satu putaran darah yang melewati jantung dua kali, dan menunjukkan dengan angkanya sendiri apa yang berubah saat tubuh bekerja.',
        time: '35 menit: 5 untuk prediksi, 8 untuk perjalanan, 15 untuk lab, 7 untuk diskusi. Tugas ketiga bisa menjadi pekerjaan rumah.',
        before: [
          'Minta semua siswa mencari denyut nadi di pergelangan tangan atau di sisi leher, dengan dua jari dan bukan dengan ibu jari.',
          'Dua siswa berdiri berhadapan dan mengangkat tangan kirinya. Ini mempersiapkan pemahaman kiri dan kanan pada gambar.',
          'Jika kelas ingin mengukur nadi setelah berolahraga, tanyakan dulu siapa yang sebaiknya tidak berolahraga hari itu. Simulasi menyediakan angka untuk semua.',
        ],
        during: [
          'Dalam perjalanan, tanyakan alasannya sebelum siswa mengetuk: “Mengapa ke sana?” Pilihan yang salah mendapat petunjuk dan boleh dicoba lagi.',
          'Minta siswa menghitung denyutnya sendiri, baru kemudian membaca angka di layar. Tombol “Lewati” mempersingkat waktu menunggu tetesnya.',
          'Pada grafik, titik-titiknya tidak membentuk garis lurus. Tanyakan apa yang terjadi di antara dua titik pertama dan di antara dua titik terakhir.',
        ],
        after: [
          'Minta siswa berjalan mengikuti putaran darah di lantai: empat lembar kertas untuk bagian kanan, paru-paru, bagian kiri, dan tubuh, dengan kartu merah sebagai oksigen yang diambil dan diberikan.',
          'Bandingkan denyut nadi siswa di kelas. Angka yang berbeda itu wajar.',
        ],
        answers: [
          'Perjalanan: jantung bagian kanan, paru-paru, jantung bagian kiri, otot dan organ, kembali ke bagian kanan. Dalam satu putaran, tetes itu masuk ke jantung dua kali.',
          'Lab: dia duduk: 20 denyut dalam 15 detik, 80 per menit, 39 detik. Dia berjalan: 27, 108, 24 detik. Dia berlari: 40, 160, 14 detik. Contoh lain: 100 per menit menghasilkan 28 detik, 180 menghasilkan 12 detik.',
          'Prediksi: setetes darah memerlukan waktu lebih singkat. Dengan denyut dua kali lebih sering, satu putaran memerlukan 14 detik, kurang dari separuh 39, karena setiap denyut juga mendorong lebih banyak darah (sekitar 50 mL saat duduk, 70 mL saat berlari).',
          'Jumlah denyut dalam 15 detik × 4 sama dengan kolom “per mnt”.',
          'Tugas 1: arteri paru-paru mengarah dari jantung ke paru-paru, vena paru-paru mengarah dari paru-paru ke jantung.',
          'Tugas 2: sekitar 30 dari 50 tetes ada di vena besar, 6 sampai 8 di aorta (satu atau dua bisa tertutup jantung). Setiap detik darah yang lewat di keduanya sama banyak, jadi darah pasti mengalir lebih lambat di tempat yang darahnya lebih banyak.',
          'Tugas 3: pada 124 denyut per menit satu putaran memerlukan 19 detik, kira-kira separuh dari 39.',
        ],
        listen: '“Arteri berwarna merah dan vena berwarna biru.” Minta siswa mengetuk arteri paru-paru, lalu menyebutkan ke mana arahnya dan apa warna darahnya.',
        oneDevice: 'Tampilkan perjalanannya di proyektor. Di setiap perhentian, kelas menunjuk tempat tujuan tetes itu berikutnya. Untuk lab, satu kelompok menghitung denyut, kelompok lain mengamati tetes emas, dan kelompok ketiga menulis tabel di papan tulis.',
      },
    },
  },
};
