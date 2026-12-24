// Long-form text for the sim page, written for students of grades 5 and 6 and their teachers.
import { GLASS, eyeAt, path, radius } from './view.js';

export default {
  objectives: {
    en: [
      'Find out whether the straw itself changes when water is poured in, or only what the eye sees.',
      'Describe what light does when it goes from water into air, with the help of the normal and two angles.',
      'Measure how the depth of the water and the position of the eye change what you see.',
      'Explain how water can bring a hidden coin into view.',
    ],
    id: [
      'Mencari tahu apakah sedotannya sendiri yang berubah saat air dituang, atau hanya yang terlihat oleh mata.',
      'Menjelaskan apa yang terjadi pada cahaya saat berpindah dari air ke udara, dengan bantuan garis normal dan dua sudut.',
      'Mengukur pengaruh dalamnya air dan posisi mata terhadap apa yang terlihat.',
      'Menjelaskan bagaimana air bisa membuat koin yang tersembunyi menjadi terlihat.',
    ],
  },
  tryThis: {
    en: [
      'Look at the straw in the empty glass. Then press “Pour in water”. What changes, and where exactly? Switch on “Mark where it really is” and check whether the straw itself has moved.',
      'Set the water to 8 cm and switch on “Show the way of the light”. Put the eye at 0°, 25° and 50°. In which position is the end of the straw most out of place? In which one is the difference between the two angles largest?',
      'Choose “A coin in a bowl” and leave the eye at 60°. Guess first, then find the lowest water height at which the eye sees the whole coin. Which height do you need at 55° and at 65°? Explain the difference with the rim of the bowl.',
    ],
    id: [
      'Amati sedotan di gelas kosong. Lalu tekan “Tuang air”. Apa yang berubah, dan tepatnya di mana? Nyalakan “Tandai tempat yang sebenarnya” dan periksa apakah sedotannya sendiri berpindah.',
      'Atur air ke 8 cm dan nyalakan “Tunjukkan jalan cahaya”. Letakkan mata di 0°, 25°, dan 50°. Pada posisi mana ujung sedotan paling jauh dari tempat sebenarnya? Pada posisi mana selisih kedua sudutnya paling besar?',
      'Pilih “Koin di dalam mangkuk” dan biarkan mata di 60°. Tebak dulu, lalu cari tinggi air paling rendah yang membuat mata melihat seluruh koin. Berapa tinggi air yang diperlukan pada 55° dan 65°? Jelaskan perbedaannya dengan bibir mangkuk.',
    ],
  },

  learn: {
    background: {
      en: [
        'You see a thing when light from it reaches your eye. Inside one clear material light goes in a straight line. When it passes from one material into another at a slant, for example from water into air, it changes direction at the border. This is called refraction. The reason is speed: light goes about 300,000 km in one second in air, and about 225,000 km in one second in water.',
        'To describe the change of direction we draw a line that stands straight up on the water: the normal. We measure the angle between the light and this line. Light that leaves the water turns away from the normal, so its angle in the air is larger than in the water. The exact rule is called Snell’s law. It uses one number for each material, the refractive index: 1.33 for water and almost 1 for air. Light that goes exactly along the normal does not turn.',
        'Your brain does not know that the light has turned. It follows the light back in a straight line and puts the end of the straw at the wrong place. The part above the water is seen where it is. So the two parts no longer fit together, and you see a kink at the surface.',
        'The large picture in this simulation is not a photograph and nothing in it is moved by hand. The computer follows one line of sight for every point of the picture, turns it at the water with Snell’s law, and looks what it meets. Three things are simpler than in real life: the wall of the glass does not bend light, all colours of light turn by the same amount, and the picture is made for one eye. The depth at which something “seems” to be holds for two eyes side by side, as when you look down at a glass on the table.',
      ],
      id: [
        'Kamu melihat suatu benda kalau cahaya dari benda itu sampai ke matamu. Di dalam satu bahan bening, cahaya merambat lurus. Kalau cahaya masuk ke bahan lain dengan arah miring, misalnya dari air ke udara, arahnya berubah di batas kedua bahan. Peristiwa ini disebut pembiasan. Penyebabnya adalah kelajuan: dalam satu detik cahaya menempuh sekitar 300.000 km di udara, tetapi hanya sekitar 225.000 km di air.',
        'Untuk menjelaskan perubahan arah itu, kita menggambar garis yang tegak lurus pada permukaan air, yaitu garis normal. Sudut diukur antara cahaya dan garis ini. Cahaya yang keluar dari air membelok menjauhi garis normal, sehingga sudutnya di udara lebih besar daripada di air. Aturan tepatnya disebut hukum Snellius. Hukum ini memakai satu angka untuk setiap bahan, yaitu indeks bias: 1,33 untuk air dan hampir 1 untuk udara. Cahaya yang tepat searah garis normal tidak membelok.',
        'Otakmu tidak tahu bahwa cahaya itu sudah membelok. Otak menelusuri cahaya itu ke belakang dalam garis lurus, lalu menempatkan ujung sedotan di tempat yang salah. Bagian di atas air terlihat di tempatnya yang benar. Akibatnya kedua bagian tidak lagi tersambung lurus dan kamu melihat patahan di permukaan air.',
        'Gambar besar di simulasi ini bukan foto, dan tidak ada yang digeser dengan tangan. Untuk setiap titik gambar, komputer mengikuti satu garis pandang, membelokkannya di air menurut hukum Snellius, lalu melihat benda apa yang dikenainya. Ada tiga hal yang dibuat lebih sederhana daripada kenyataan: dinding gelas tidak membelokkan cahaya, semua warna cahaya dibelokkan sama besar, dan gambarnya dibuat untuk satu mata. Kedalaman yang “tampak” berlaku untuk dua mata yang berdampingan, seperti saat kamu melihat ke bawah ke gelas di atas meja.',
      ],
    },
    figure: {
      caption: {
        en: 'The way of the light from the end of a straw, seen from the side and calculated with Snell’s law. Orange: the light turns at the water. Purple: the straight line that the brain follows back.',
        id: 'Jalan cahaya dari ujung sedotan, dilihat dari samping dan dihitung dengan hukum Snellius. Oranye: cahaya membelok di permukaan air. Ungu: garis lurus yang ditelusuri balik oleh otak.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const f = 16, X = (x) => +(196 + x * f).toFixed(1), Y = (z) => +(264 - z * f).toFixed(1), zw = GLASS.floor + 8, P = [-2.3, 0, GLASS.floor], q = path(P, eyeAt(40), zw), R = (z) => radius(GLASS, z);
        const k = 0.235, I = [q.S[0] + (eyeAt(40)[0] - q.S[0]) * k, zw + (eyeAt(40)[2] - zw) * k], S = [X(q.S[0]), Y(zw)], end = [X(I[0]), Y(I[1])];
        return `
<svg viewBox="0 0 400 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Light from the end of a straw turns at the water surface on its way to the eye, so the end seems to be higher', 'Cahaya dari ujung sedotan membelok di permukaan air dalam perjalanannya ke mata, sehingga ujung sedotan tampak lebih tinggi')}">
  <style>text{font:600 16px system-ui,sans-serif;fill:currentColor}</style>
  <path d="M${X(-R(zw))} ${Y(zw)} L${X(-R(GLASS.floor))} ${Y(GLASS.floor)} H${X(R(GLASS.floor))} L${X(R(zw))} ${Y(zw)} Z" fill="#38bdf8" opacity=".32"/>
  <path d="M${X(-R(GLASS.top))} ${Y(GLASS.top)} L${X(-R(0))} ${Y(0)} H${X(R(0))} L${X(R(GLASS.top))} ${Y(GLASS.top)}" fill="none" stroke="currentColor" stroke-width="2"/>
  <path d="M${X(-R(zw))} ${Y(zw)} H${X(R(zw))}" stroke="#0ea5e9" stroke-width="2.5"/>
  <path d="M${X(P[0])} ${Y(P[2] + 0.2)} L${X(0.3)} ${Y(14)}" stroke="#dc2626" stroke-width="7" stroke-linecap="round"/>
  <path d="M${S[0]} ${S[1] - 58} V${S[1] + 46}" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 5"/>
  <path d="M${S[0]} ${S[1]} L${X(P[0])} ${Y(q.seen)}" stroke="#a855f7" stroke-width="2.5" stroke-dasharray="7 6"/>
  <circle cx="${X(P[0])}" cy="${Y(q.seen)}" r="6" fill="#a855f7"/>
  <path d="M${X(P[0])} ${Y(P[2])} L${S[0]} ${S[1]} L${end[0]} ${end[1]}" fill="none" stroke="#f97316" stroke-width="3.5" stroke-linejoin="round"/>
  <g transform="translate(${end[0] + 9} ${end[1] - 11}) rotate(${(90 + (q.air * 180) / Math.PI).toFixed(1)})"><path d="M14 0 Q0 -16 -18 0 Q0 16 14 0Z" fill="#fff" stroke="#1b2733" stroke-width="2"/><ellipse cx="5" cy="0" rx="4.5" ry="7" fill="#1b2733"/></g>
  <text x="${end[0] + 32}" y="${end[1] - 4}">${L('eye', 'mata')}</text>
  ${L('normal', 'garis|normal').split('|').reverse().map((s, i) => `<text x="${S[0] + 6}" y="${S[1] - 64 - i * 17}" text-anchor="middle">${s}</text>`).join('')}
  <text x="${X(R(zw)) + 8}" y="${S[1] + 5}">${L('light turns', 'cahaya')}</text><text x="${X(R(zw)) + 8}" y="${S[1] + 24}">${L('here', 'membelok')}</text>
  <path d="M119 ${Y(q.seen)} H${X(P[0]) - 9}" stroke="#a855f7" stroke-width="1.5"/>
  <text x="113" y="${Y(q.seen) + 5}" text-anchor="end">${L('seems here', 'tampak di sini')}</text>
  <path d="M119 ${Y(P[2] + 0.3)} H${X(P[0]) - 9}" stroke="#dc2626" stroke-width="1.5"/>
  <text x="113" y="${Y(P[2]) + 1}" text-anchor="end">${L('really here', 'sebenarnya')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Light changes direction when it passes at a slant from one clear material into another. This is refraction.',
        'Light that goes from water into air turns away from the normal. Its angle in the air is larger.',
        'The brain follows light back in a straight line. That is why things under water seem to be higher than they are.',
        'Deeper water and a more slanting view both make the difference larger.',
        'The straw stays straight. Only the light from it changes direction.',
      ],
      id: [
        'Cahaya berubah arah kalau masuk dengan miring dari satu bahan bening ke bahan bening lain. Inilah pembiasan.',
        'Cahaya dari air ke udara membelok menjauhi garis normal. Sudutnya di udara lebih besar.',
        'Otak menelusuri cahaya ke belakang dalam garis lurus. Karena itu benda di dalam air tampak lebih tinggi daripada tempat sebenarnya.',
        'Air yang lebih dalam dan pandangan yang lebih miring sama-sama memperbesar selisihnya.',
        'Sedotannya tetap lurus. Hanya cahaya dari sedotan itu yang berubah arah.',
      ],
    },
    vocabulary: {
      en: [
        ['Refraction', 'The change of direction of light at the border of two clear materials.'],
        ['Normal', 'A line that stands straight up on a surface. Angles of light are measured from it.'],
        ['Refractive index', 'A number that tells how strongly a material turns light. Water: 1.33. Air: almost 1.'],
        ['Apparent depth', 'How deep something seems to be. The real depth is larger.'],
        ['Transparent', 'Letting light through, so that you can see what is behind it.'],
      ],
      id: [
        ['Pembiasan', 'Perubahan arah cahaya di batas dua bahan bening.'],
        ['Garis normal', 'Garis yang tegak lurus pada suatu permukaan. Sudut cahaya diukur dari garis ini.'],
        ['Indeks bias', 'Angka yang menunjukkan seberapa kuat suatu bahan membelokkan cahaya. Air: 1,33. Udara: hampir 1.'],
        ['Kedalaman semu', 'Seberapa dalam suatu benda tampak. Kedalaman sebenarnya lebih besar.'],
        ['Bening', 'Meneruskan cahaya sehingga benda di belakangnya terlihat.'],
      ],
    },
    misconceptions: {
      en: [
        ['Water bends the straw.', 'Take the straw out: it is straight. In the water it is straight too. Only its light changes direction.'],
        ['The eye sends out something that touches the straw.', 'It is the other way round. Light from the lamp or the sun hits the straw, and a part of it travels from the straw to the eye.'],
        ['Refraction happens everywhere in the water.', 'Inside the water light goes straight on. It turns only at the surface, where water and air meet.'],
        ['When you look from straight above, everything is seen at its true depth.', 'It still seems less deep, about three quarters of the real depth. Your two eyes look from slightly different sides, so each of them gets light that has turned a little.'],
      ],
      id: [
        ['Air membengkokkan sedotan.', 'Angkat sedotannya: tetap lurus. Di dalam air pun sedotan itu lurus. Hanya cahayanya yang berubah arah.'],
        ['Mata mengirimkan sesuatu yang menyentuh sedotan.', 'Justru sebaliknya. Cahaya lampu atau matahari mengenai sedotan, lalu sebagian cahaya itu merambat dari sedotan ke mata.'],
        ['Cahaya membelok di mana-mana di dalam air.', 'Di dalam air cahaya merambat lurus. Cahaya hanya membelok di permukaan, tempat air bertemu udara.'],
        ['Kalau dilihat tepat dari atas, semua benda tampak pada kedalaman sebenarnya.', 'Benda itu tetap tampak lebih dangkal, kira-kira tiga perempat kedalaman sebenarnya. Kedua matamu melihat dari sisi yang sedikit berbeda, jadi masing-masing menerima cahaya yang sudah sedikit membelok.'],
      ],
    },
    realWorld: {
      en: [
        'A clear river or swimming pool is deeper than it seems. Never jump in before an adult has checked the depth.',
        'Somebody who catches fish with a spear must aim below the place where the fish seems to be.',
        'The archerfish (ikan sumpit) shoots a jet of water at insects above the surface. Its eyes are under water, so it sees the insect at the wrong place. Researchers filmed 480 shots. They found that the fish corrects its aim for this, and most shots hit.',
        'Glasses, magnifying glasses and cameras have lenses: pieces of clear material with a curved surface that turn light in a planned way.',
      ],
      id: [
        'Sungai atau kolam renang yang jernih lebih dalam daripada kelihatannya. Jangan melompat sebelum orang dewasa memeriksa kedalamannya.',
        'Orang yang menangkap ikan dengan tombak harus membidik di bawah tempat ikan itu tampak.',
        'Ikan sumpit menyemprotkan air ke serangga di atas permukaan air. Matanya berada di dalam air, jadi ia melihat serangga itu di tempat yang salah. Para peneliti merekam 480 semprotan. Ternyata ikan ini menyesuaikan bidikannya, dan sebagian besar semprotannya kena.',
        'Kacamata, kaca pembesar, dan kamera memakai lensa: bahan bening dengan permukaan melengkung yang membelokkan cahaya sesuai kebutuhan.',
      ],
    },
    questions: {
      en: [
        { q: 'Switch on “Mark where it really is” and lower the water to 0 cm. Why do the mark and the straw now fit together?', a: 'There is only air between the straw and the eye. The light goes straight all the way, so the straw is seen where it is.' },
        { q: 'A clear pool is 2 m deep. You look straight down from the edge. About how deep does it seem? Use your lab table.', a: 'About 1.5 m. Seen from straight above, the depth in the table is about three quarters of the real depth, and three quarters of 2 m is 1.5 m.' },
        { q: 'The coin in the bowl is hidden. Name two ways to see it without touching the bowl or the coin.', a: 'Pour in water, so that light from the coin turns at the surface and passes over the rim. Or move the eye further up, so that the rim is no longer in the way.' },
      ],
      id: [
        { q: 'Nyalakan “Tandai tempat yang sebenarnya” dan turunkan air sampai 0 cm. Mengapa tanda itu dan sedotannya kini berimpit?', a: 'Di antara sedotan dan mata hanya ada udara. Cahaya merambat lurus sepanjang jalan, jadi sedotan terlihat di tempatnya yang benar.' },
        { q: 'Sebuah kolam jernih dalamnya 2 m. Kamu melihat tepat ke bawah dari tepinya. Kira-kira tampak sedalam apa? Pakai tabel labmu.', a: 'Kira-kira 1,5 m. Jika dilihat tepat dari atas, kedalaman yang tampak di tabel kira-kira tiga perempat kedalaman sebenarnya, dan tiga perempat dari 2 m adalah 1,5 m.' },
        { q: 'Koin di mangkuk tersembunyi. Sebutkan dua cara untuk melihatnya tanpa menyentuh mangkuk atau koinnya.', a: 'Tuang air supaya cahaya dari koin membelok di permukaan dan lewat di atas bibir mangkuk. Atau pindahkan mata lebih ke atas supaya bibir mangkuk tidak lagi menghalangi.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Why does a straight straw look bent at the surface of the water?', options: [
          { text: 'The water presses against the straw and bends it a little.', why: 'If you take the straw out, or mark where it really is, you see that it is straight all the time.' },
          { text: 'Its light changes direction at the surface, and the brain follows it back in a straight line.', why: 'Yes. So the part under water is seen at the wrong place, and the part above it at the right place.', right: true },
          { text: 'Light goes in curves through the water.', why: 'Inside the water light goes straight. It changes direction only at the surface.' },
        ] },
        { q: 'Use the simulation: a straw in a glass, eye at 25°, water 6 cm high. How deep does the end of the straw seem to be?', options: [
          { text: '6.0 cm', why: 'That is the real depth. Read the second number under the picture.' },
          { text: '7.7 cm', why: 'Things under water seem to be less deep, not deeper. Read the number under the picture again.' },
          { text: '4.3 cm', why: 'Yes. The end seems to be 1.7 cm higher than it is.', right: true },
        ] },
        { q: 'You stand beside a pond and want to touch a fish with a long straight stick. You look at it at a slant. Where must you aim?', options: [
          { text: 'Below the place where the fish seems to be.', why: 'Yes. The light of the fish turned at the surface, so you see it higher than it is.', right: true },
          { text: 'Exactly at the place where you see the fish.', why: 'There the stick would pass above the fish. You see the fish higher than it really is.' },
          { text: 'Above the place where the fish seems to be.', why: 'Then you miss it by even more, because the fish is deeper than it seems.' },
        ] },
        { q: 'A coin is hidden behind the rim of a bowl. You pour in water and the coin comes into view, although your eye has not moved. What happened?', options: [
          { text: 'The coin floated up.', why: 'The coin is metal and stays on the bottom. Look at the picture from the side.' },
          { text: 'Light went through the wall of the bowl.', why: 'The bowl lets no light through, with or without water.' },
          { text: 'The water works like a mirror for the coin.', why: 'The light of the coin comes up from below and goes through the surface. It is not mirrored to your eye.' },
          { text: 'Light from the coin turned at the surface and passed over the rim to the eye.', why: 'Yes. Without water the straight way to the eye was blocked by the rim.', right: true },
        ] },
      ],
      id: [
        { q: 'Mengapa sedotan yang lurus tampak bengkok di permukaan air?', options: [
          { text: 'Air menekan sedotan sehingga sedikit bengkok.', why: 'Kalau sedotan diangkat, atau tempat sebenarnya ditandai, terlihat bahwa sedotan itu selalu lurus.' },
          { text: 'Cahayanya berubah arah di permukaan, dan otak menelusurinya ke belakang dalam garis lurus.', why: 'Benar. Jadi bagian di dalam air terlihat di tempat yang salah, dan bagian di atasnya di tempat yang benar.', right: true },
          { text: 'Cahaya merambat melengkung di dalam air.', why: 'Di dalam air cahaya merambat lurus. Arahnya hanya berubah di permukaan.' },
        ] },
        { q: 'Gunakan simulasi: sedotan di dalam gelas, mata di 25°, tinggi air 6 cm. Ujung sedotan tampak sedalam apa?', options: [
          { text: '6,0 cm', why: 'Itu kedalaman sebenarnya. Baca angka kedua di bawah gambar.' },
          { text: '7,7 cm', why: 'Benda di dalam air tampak lebih dangkal, bukan lebih dalam. Baca lagi angka di bawah gambar.' },
          { text: '4,3 cm', why: 'Benar. Ujungnya tampak 1,7 cm lebih tinggi daripada tempat sebenarnya.', right: true },
        ] },
        { q: 'Kamu berdiri di tepi kolam dan ingin menyentuh ikan dengan tongkat panjang yang lurus. Kamu melihatnya dari arah miring. Ke mana kamu harus membidik?', options: [
          { text: 'Ke bawah tempat ikan itu tampak.', why: 'Benar. Cahaya dari ikan membelok di permukaan, jadi kamu melihatnya lebih tinggi daripada tempat sebenarnya.', right: true },
          { text: 'Tepat ke tempat kamu melihat ikan itu.', why: 'Tongkatnya akan lewat di atas ikan. Ikan itu terlihat lebih tinggi daripada tempat sebenarnya.' },
          { text: 'Ke atas tempat ikan itu tampak.', why: 'Bidikanmu malah makin meleset, karena ikan itu lebih dalam daripada yang tampak.' },
        ] },
        { q: 'Sebuah koin tersembunyi di balik bibir mangkuk. Kamu menuang air dan koin itu terlihat, padahal matamu tidak berpindah. Apa yang terjadi?', options: [
          { text: 'Koinnya terapung ke atas.', why: 'Koin terbuat dari logam dan tetap di dasar. Lihat gambar dari samping.' },
          { text: 'Cahaya menembus dinding mangkuk.', why: 'Mangkuk itu tidak meneruskan cahaya, dengan atau tanpa air.' },
          { text: 'Air bekerja seperti cermin bagi koin.', why: 'Cahaya dari koin datang dari bawah dan menembus permukaan. Cahaya itu tidak dipantulkan ke matamu.' },
          { text: 'Cahaya dari koin membelok di permukaan dan lewat di atas bibir mangkuk menuju mata.', why: 'Benar. Tanpa air, jalan lurus ke mata terhalang oleh bibir mangkuk.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students explain with a light ray and the normal why things under water seem to be higher than they are, and support it with their own measurements.',
        time: 'One lesson of 35 minutes: 5 minutes a real glass and predictions, 8 minutes tasks 1 and 2, 12 minutes the lab, 10 minutes conclusion. Task 3 with the coin fits into a second lesson or homework.',
        before: [
          'Put a real glass, a straw and water on the table. Let students draw what they see before and after you pour in the water. Do not explain yet.',
          'Ask: did the straw change, or did something happen on the way to your eye? Collect the ideas.',
          'Let every student write down the lab prediction before anybody moves a slider.',
        ],
        during: [
          'Task 1: let students point at the place of the kink. It is always at the surface, and it moves up with the water.',
          'Lab: 8 rows. Let one half of the class record at 50° and the other half at 0° if time is short, then exchange numbers.',
          'Students who are ready can switch on the way of the light and say which angle is larger, in the water or in the air.',
        ],
        after: [
          'Let students compare their first drawing with the picture from the side and add the light ray.',
          'Do the coin in a real bowl: one student sits still, the other pours. The bowl must not let light through.',
          'Talk about safety: why do people judge the depth of a river wrongly?',
        ],
        answers: [
          'Task 1: the straw above the water stays the same. The part under water seems to be higher, and the kink is at the surface. The mark shows that the straw has not moved.',
          'Task 2, water 8 cm: at 0° the end seems to be 6.0 cm deep, at 25° 5.7 cm, at 50° 4.7 cm. So it is most out of place at 50°. The angles in water and air are 3° and 4°, 20° and 27°, 35° and 50°: the difference is largest at 50° too.',
          'Lab at 50°: 2, 4, 6 and 8 cm seem to be 1.2, 2.4, 3.6 and 4.7 cm. Higher by 0.8, 1.6, 2.4 and 3.3 cm.',
          'Lab at 0°: 2, 4, 6 and 8 cm seem to be 1.5, 3.0, 4.5 and 6.0 cm. Higher by 0.5, 1.0, 1.5 and 2.0 cm. In the graph the points of 50° and those of 0° lie on two straight lines through 0, and the line of 50° is steeper.',
          'Conclusion: twice as deep gives twice the difference (3.3 instead of 3.2 cm comes from rounding and a slightly different angle). The slanting view gives the larger difference. A river is deeper than it seems.',
          'Task 3: the whole coin is seen from 4.5 cm of water at 60°, from 3.0 cm at 55° and from 5.5 cm at 65°. At 60° the first piece of the coin appears at 1.5 cm. At 55° a part of the coin can be seen without any water. The flatter the view, the more the light has to turn to get over the rim.',
        ],
        listen: [
          '“The water makes the straw bigger.” Let the student look at the kink, not at the thickness, and use the mark. In a real round glass the straw can also look thicker from the side, because the curved water works like a lens.',
          '“From straight above there is no refraction.” The lab shows 0.5 to 2.0 cm. The misconceptions above explain it with two eyes.',
          'The angle beside the ray can differ from the slider by a few degrees. The slider turns the eye around the middle of the glass, and the end of the straw is not in the middle.',
        ],
        oneDevice: 'Show the picture on the wall without the light rays. The class votes with fingers how many centimetres higher the end will seem, then one student sets the slider and reads the number aloud. Everybody fills in the printed worksheet.',
      },
      id: {
        goal: 'Siswa menjelaskan dengan sinar cahaya dan garis normal mengapa benda di dalam air tampak lebih tinggi daripada tempat sebenarnya, dan mendukungnya dengan hasil pengukuran sendiri.',
        time: 'Satu jam pelajaran 35 menit: 5 menit gelas sungguhan dan prediksi, 8 menit tugas 1 dan 2, 12 menit lab, 10 menit kesimpulan. Tugas 3 dengan koin cocok untuk pertemuan kedua atau pekerjaan rumah.',
        before: [
          'Letakkan gelas sungguhan, sedotan, dan air di meja. Minta siswa menggambar apa yang mereka lihat sebelum dan sesudah air dituang. Jangan dijelaskan dulu.',
          'Tanyakan: apakah sedotannya berubah, atau ada yang terjadi di perjalanan menuju matamu? Kumpulkan pendapat siswa.',
          'Minta setiap siswa menulis prediksi lab sebelum ada yang menggeser penggeser.',
        ],
        during: [
          'Tugas 1: minta siswa menunjuk letak patahannya. Patahan selalu ada di permukaan air dan ikut naik bersama air.',
          'Lab: 8 baris. Kalau waktunya sempit, separuh kelas mencatat pada 50° dan separuh lagi pada 0°, lalu bertukar angka.',
          'Siswa yang sudah siap dapat menyalakan jalan cahaya dan menyebutkan sudut mana yang lebih besar, di air atau di udara.',
        ],
        after: [
          'Minta siswa membandingkan gambar pertama mereka dengan gambar dari samping, lalu menambahkan sinar cahayanya.',
          'Lakukan percobaan koin dengan mangkuk sungguhan: satu siswa duduk diam, siswa lain menuang air. Mangkuknya tidak boleh tembus cahaya.',
          'Bicarakan keselamatan: mengapa orang salah menilai dalamnya sungai?',
        ],
        answers: [
          'Tugas 1: bagian sedotan di atas air tetap sama. Bagian di dalam air tampak lebih tinggi, dan patahannya ada di permukaan. Tandanya menunjukkan bahwa sedotan tidak berpindah.',
          'Tugas 2, air 8 cm: pada 0° ujungnya tampak sedalam 6,0 cm, pada 25° 5,7 cm, pada 50° 4,7 cm. Jadi yang paling jauh dari tempat sebenarnya adalah pada 50°. Sudut di air dan di udara adalah 3° dan 4°, 20° dan 27°, 35° dan 50°: selisihnya juga paling besar pada 50°.',
          'Lab pada 50°: 2, 4, 6, dan 8 cm tampak sedalam 1,2; 2,4; 3,6; dan 4,7 cm. Lebih tinggi 0,8; 1,6; 2,4; dan 3,3 cm.',
          'Lab pada 0°: 2, 4, 6, dan 8 cm tampak sedalam 1,5; 3,0; 4,5; dan 6,0 cm. Lebih tinggi 0,5; 1,0; 1,5; dan 2,0 cm. Di grafik, titik-titik 50° dan titik-titik 0° terletak pada dua garis lurus yang melalui 0, dan garis untuk 50° lebih curam.',
          'Kesimpulan: kedalaman dua kali lipat memberi selisih dua kali lipat (3,3 dan bukan 3,2 cm karena pembulatan dan sudut yang sedikit berbeda). Pandangan miring memberi selisih yang lebih besar. Sungai lebih dalam daripada kelihatannya.',
          'Tugas 3: seluruh koin terlihat mulai dari 4,5 cm air pada 60°, 3,0 cm pada 55°, dan 5,5 cm pada 65°. Pada 60° bagian koin yang pertama muncul pada 1,5 cm. Pada 55° sebagian koin sudah terlihat tanpa air. Makin rendah posisi mata, makin besar belokan yang diperlukan cahaya untuk melewati bibir mangkuk.',
        ],
        listen: [
          '“Air membuat sedotan lebih besar.” Minta siswa memperhatikan patahannya, bukan tebalnya, dan memakai tanda. Di gelas bulat sungguhan sedotan memang bisa tampak lebih tebal dari samping, karena air yang melengkung bekerja seperti lensa.',
          '“Kalau dilihat tepat dari atas tidak ada pembiasan.” Lab menunjukkan 0,5 sampai 2,0 cm. Bagian miskonsepsi di atas menjelaskannya dengan dua mata.',
          'Sudut di samping sinar bisa berbeda beberapa derajat dari penggeser. Penggeser memutar mata terhadap tengah gelas, sedangkan ujung sedotan tidak berada di tengah.',
        ],
        oneDevice: 'Tampilkan gambar di dinding tanpa jalan cahaya. Kelas menebak dengan jari berapa sentimeter lebih tinggi ujung sedotan akan tampak, lalu satu siswa mengatur penggeser dan membacakan angkanya. Semua mengisi lembar kerja cetak.',
      },
    },
  },
};
