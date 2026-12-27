// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Read the arrival of P and S waves from a seismogram.',
      'Find from your own measurements how the time between P and S depends on distance.',
      'Locate an unknown earthquake with three stations.',
      'Explain why the circles do not meet in one point when a quake is deep.',
    ],
    id: [
      'Membaca kedatangan gelombang P dan S dari seismogram.',
      'Menemukan dari pengukuranmu sendiri bagaimana waktu antara P dan S bergantung pada jarak.',
      'Menentukan letak gempa yang tidak diketahui dengan tiga stasiun.',
      'Menjelaskan mengapa lingkaran tidak bertemu di satu titik jika gempanya dalam.',
    ],
  },
  tryThis: {
    en: [
      'Move the quake close to station A and set the time to 100%. Which station has the longest time between P and S?',
      'Choose mystery quake 1 and station A. Put the P mark at 18.2 s and the S mark at 26.4 s. How far away was the quake?',
      'Your own quake: change only the depth from 0 to 60 km. What happens to the seismogram of the nearest station?',
    ],
    id: [
      'Pindahkan gempa ke dekat stasiun A dan atur waktu ke 100%. Stasiun mana yang waktu antara P dan S-nya paling lama?',
      'Pilih gempa misteri 1 dan stasiun A. Letakkan tanda P di 18,2 s dan tanda S di 26,4 s. Berapa jauh gempanya?',
      'Gempamu sendiri: ubah hanya kedalamannya dari 0 ke 60 km. Apa yang terjadi pada seismogram stasiun terdekat?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'An earthquake happens when rock along a fault suddenly slips. The energy released spreads out through the Earth as seismic waves. Two kinds travel through the body of the Earth. P waves (primary waves) push and pull the rock back and forth along the direction they travel, like a sound wave, and they are the fastest; they pass through solids and liquids. S waves (secondary waves) shake the rock from side to side, they travel at a little more than half the speed of P waves, and they can only pass through solids. Both start at the same instant, so the farther a seismograph is from the quake, the longer the S wave lags behind the P wave, in the same way that thunder lags further behind lightning the farther away the storm is.',
        'The map in the sim is 240 km wide and 160 km high. The waves have the speeds that the reference model iasp91 gives for the upper 20 km of the crust: 5.8 km/s for P waves and 3.36 km/s for S waves. You choose where the quake is, and three stations A, B and C draw a seismogram each. A small shaking begins when the P wave arrives. It grows suddenly when the S wave arrives. You put one mark at each of these moments. Every kilometre costs the S wave a little more time than the P wave, about an eighth of a second. So near the surface each second between P and S stands for about 8 km. School labs use this rule for real seismograms of nearby quakes.',
        'One station tells you how far away the quake was, but not in which direction: it could be anywhere on a circle around the station. A second circle usually crosses the first at two points, and a third one picks out the right one. In the mystery quakes nobody knows when the quake began, because the clocks were already running. That does not matter: the time between P and S is enough. People often call this method triangulation. Real networks use many more stations and let a computer find the place that fits all arrival times best.',
        'The model leaves out a lot. The waves have the same speed everywhere, while in the real Earth the speed grows with depth and the paths bend. Beyond about 150 to 200 km a wave that dives into the mantle often arrives first, and the simple rule no longer holds. Surface waves, which come after the S waves and often do most damage, are missing, and the traces are only a sketch. The sim does show depth: the time between P and S measures the way through the rock to the focus, not the distance on the map. For a deep quake the three circles are therefore too large and overlap instead of meeting in a point.',
      ],
      id: [
        'Gempa bumi terjadi ketika batuan di sepanjang patahan tiba-tiba bergeser. Energi yang dilepaskan menyebar ke seluruh Bumi sebagai gelombang seismik. Dua jenis gelombang merambat melalui bagian dalam Bumi. Gelombang P (gelombang primer) mendorong dan menarik batuan maju-mundur searah rambatnya, seperti gelombang bunyi, dan merupakan yang tercepat; gelombang ini melewati zat padat maupun cair. Gelombang S (gelombang sekunder) menggoyang batuan ke samping, kecepatannya sedikit lebih dari separuh gelombang P, dan hanya bisa melewati zat padat. Keduanya berangkat pada saat yang sama, sehingga makin jauh seismograf dari gempa, makin lama gelombang S tertinggal di belakang gelombang P, sama seperti guntur yang makin tertinggal di belakang kilat ketika badai makin jauh.',
        'Peta dalam simulasi ini lebarnya 240 km dan tingginya 160 km. Gelombangnya memiliki kecepatan yang diberikan model acuan iasp91 untuk 20 km teratas kerak Bumi: 5,8 km/s untuk gelombang P dan 3,36 km/s untuk gelombang S. Kamu memilih letak gempa, dan tiga stasiun A, B, dan C masing-masing menggambar seismogram. Getaran kecil mulai saat gelombang P tiba. Getaran itu tiba-tiba membesar saat gelombang S tiba. Kamu meletakkan satu tanda pada masing-masing saat itu. Untuk setiap kilometer, gelombang S butuh sedikit lebih banyak waktu daripada gelombang P, sekitar seperdelapan sekon. Jadi, di dekat permukaan setiap sekon di antara P dan S berarti sekitar 8 km. Praktikum sekolah memakai aturan ini untuk seismogram sungguhan dari gempa yang dekat.',
        'Satu stasiun memberi tahu seberapa jauh gempa itu, tetapi tidak ke arah mana: gempanya bisa berada di mana saja pada lingkaran di sekeliling stasiun. Lingkaran kedua biasanya memotong lingkaran pertama di dua titik, dan lingkaran ketiga memilih titik yang benar. Pada gempa misteri tidak ada yang tahu kapan gempa dimulai, karena jamnya sudah berjalan. Itu tidak masalah: waktu antara P dan S sudah cukup. Metode ini sering disebut triangulasi. Jaringan sungguhan memakai jauh lebih banyak stasiun, dan komputer mencari tempat yang paling cocok dengan semua waktu kedatangan.',
        'Model ini mengabaikan banyak hal. Gelombangnya berkecepatan sama di mana-mana, padahal di Bumi sebenarnya kecepatan bertambah dengan kedalaman dan lintasannya melengkung. Lebih jauh dari sekitar 150 sampai 200 km, gelombang yang menyelam ke mantel sering tiba lebih dulu, dan aturan sederhana itu tidak berlaku lagi. Gelombang permukaan, yang datang setelah gelombang S dan sering menyebabkan kerusakan terbesar, tidak ada, dan rekamannya hanya sketsa. Simulasi ini menunjukkan kedalaman: waktu antara P dan S mengukur jalur melalui batuan sampai ke fokus, bukan jarak di peta. Karena itu, untuk gempa yang dalam ketiga lingkaran terlalu besar dan saling tumpang tindih, bukan bertemu di satu titik.',
      ],
    },
    figure: {
      caption: {
        en: 'P waves (blue ring) spread about 1.7 times as fast as S waves (red ring). The time between the two arrivals on a seismogram gives the distance: about 8 km for each second.',
        id: 'Gelombang P (lingkaran biru) menyebar sekitar 1,7 kali lebih cepat daripada gelombang S (lingkaran merah). Waktu antara kedua kedatangan pada seismogram memberi jaraknya: sekitar 8 km untuk setiap sekon.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('P and S wave rings reaching three stations, with a seismogram', 'Lingkaran gelombang P dan S mencapai tiga stasiun, dengan seismogram')}">
  <style>text{font:12px system-ui,sans-serif;fill:currentColor}.m{fill:none;stroke:currentColor;stroke-width:1.2;opacity:.45}.s{font-size:10px}.st{fill:currentColor}</style>
  <rect x="6" y="6" width="226" height="200" rx="4" class="m"/>
  <circle cx="120" cy="106" r="92" fill="none" stroke="#3b82f6" stroke-width="2"/>
  <circle cx="120" cy="106" r="53" fill="none" stroke="#ef4444" stroke-width="2"/>
  <path d="M120 96 L123 103 L130 104 L125 109 L126 116 L120 113 L114 116 L115 109 L110 104 L117 103 Z" fill="#f59e0b"/>
  <text x="128" y="94" class="s">${L('epicentre', 'episentrum')}</text>
  <text x="166" y="199" class="s" fill="#3b82f6">P 5${L('.', ',')}8 km/s</text>
  <text x="118" y="174" class="s" fill="#ef4444">S 3${L('.', ',')}4 km/s</text>
  <path d="M60 170 L70 186 L50 186 Z" class="st"/><text x="40" y="198" class="s">A</text>
  <path d="M200 150 L210 166 L190 166 Z" class="st"/><text x="214" y="166" class="s">B</text>
  <path d="M120 22 L130 38 L110 38 Z" class="st"/><text x="134" y="34" class="s">C</text>
  <line x1="120" y1="106" x2="60" y2="170" class="m" stroke-dasharray="3 3"/>
  <text x="68" y="140" class="s">${L('distance', 'jarak')}</text>
  <text x="246" y="30" class="s">${L('Seismogram, station A', 'Seismogram, stasiun A')}</text>
  <rect x="244" y="36" width="110" height="110" rx="4" class="m"/>
  <path d="M248 92 L266 92 L269 86 L272 98 L275 88 L278 95 L281 90 L284 93 L296 92 L298 70 L302 116 L306 74 L310 110 L314 80 L318 102 L322 86 L326 96 L330 90 L336 92 L350 92" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <text x="258" y="80" class="s" fill="#3b82f6">P</text>
  <text x="298" y="64" class="s" fill="#ef4444">S</text>
  <path d="M266 124 L266 136 M266 130 L296 130 M296 124 L296 136" fill="none" stroke="#8b5cf6" stroke-width="2"/>
  <text x="281" y="142" text-anchor="middle" class="s" fill="#8b5cf6">${L('S−P gap', 'selisih S−P')}</text>
  <text x="299" y="166" text-anchor="middle" class="s">${L('1 s of gap = about 8 km', 'selisih 1 s = sekitar 8 km')}</text>
  <text x="299" y="182" text-anchor="middle" class="s">${L('farther = longer gap', 'lebih jauh = lebih lama')}</text>
  <text x="120" y="228" text-anchor="middle" class="s">${L('three circles cross at the epicentre', 'tiga lingkaran berpotongan di episentrum')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'P waves are compressional and travel fastest; S waves are shear waves and travel at a little more than half that speed.',
        'Both waves leave the focus together, so the S−P time gap grows with distance from the quake.',
        'Near the surface P travels at 5.8 km/s and S at about 3.4 km/s, so each second between them stands for about 8 km.',
        'One distance gives a circle of possible positions; three circles cross at a single point, the epicentre.',
        'The time between P and S gives the way to the focus. For a deep quake that is longer than the distance on the map, and the circles overlap.',
      ],
      id: [
        'Gelombang P adalah gelombang longitudinal dan merambat paling cepat; gelombang S adalah gelombang geser dan merambat sedikit lebih cepat dari separuhnya.',
        'Kedua gelombang berangkat bersamaan dari fokus, sehingga selisih waktu S−P bertambah seiring jarak dari gempa.',
        'Di dekat permukaan P merambat 5,8 km/s dan S sekitar 3,4 km/s, sehingga setiap sekon di antaranya berarti sekitar 8 km.',
        'Satu jarak memberi satu lingkaran kemungkinan posisi; tiga lingkaran berpotongan di satu titik, yaitu episentrum.',
        'Waktu antara P dan S memberi jarak ke fokus. Untuk gempa yang dalam, itu lebih panjang daripada jarak di peta, dan lingkarannya saling tumpang tindih.',
      ],
    },
    vocabulary: {
      en: [
        ['Focus (hypocentre)', 'The point underground where the rock first slips and the seismic waves start.'],
        ['Epicentre', 'The point on the surface directly above the focus. It is what the circles locate.'],
        ['P wave', 'Primary wave: a push-pull (compressional) wave, the fastest seismic wave, able to pass through solids and liquids.'],
        ['S wave', 'Secondary wave: a side-to-side (shear) wave, slower than P, able to pass only through solids.'],
        ['Seismograph', 'An instrument that records ground shaking; its record is called a seismogram.'],
        ['S−P gap', 'The time between the arrival of the P wave and the arrival of the S wave at one station.'],
        ['Triangulation', 'Finding a position from its distances to three known points, by drawing three circles.'],
      ],
      id: [
        ['Fokus (hiposentrum)', 'Titik di bawah tanah tempat batuan pertama kali bergeser dan gelombang seismik bermula.'],
        ['Episentrum', 'Titik di permukaan tepat di atas fokus. Inilah yang ditemukan oleh ketiga lingkaran.'],
        ['Gelombang P', 'Gelombang primer: gelombang dorong-tarik (longitudinal), gelombang seismik tercepat, mampu melewati zat padat dan cair.'],
        ['Gelombang S', 'Gelombang sekunder: gelombang goyang ke samping (geser), lebih lambat dari P, hanya bisa melewati zat padat.'],
        ['Seismograf', 'Alat yang merekam guncangan tanah; rekamannya disebut seismogram.'],
        ['Selisih S−P', 'Waktu antara kedatangan gelombang P dan kedatangan gelombang S di satu stasiun.'],
        ['Triangulasi', 'Menentukan posisi dari jaraknya ke tiga titik yang diketahui, dengan menggambar tiga lingkaran.'],
      ],
    },
    misconceptions: {
      en: [
        ['The epicentre is the place where the earthquake happens.', 'The quake starts at the focus, which can be hundreds of kilometres underground. The epicentre is only the surface point above it. Change the depth in the lab: the dot on the map stays, but the seismograms change.'],
        ['A bigger S−P gap means a bigger earthquake.', 'The gap only tells you distance. A gap of 15 seconds means the quake was about 120 km away, whether it was tiny or huge. Size (magnitude) is judged from how large the wiggles are, which this sim does not measure.'],
        ['Two stations are enough to locate a quake.', 'Two circles can cross at two points. A third station off the line through the first two can distinguish these locations in this model.'],
        ['The first wave to arrive is the most dangerous.', 'The P wave arrives first but shakes the ground least. The S wave shakes harder, and the surface waves that follow usually do the most damage. Early-warning systems use the gentle P wave to warn people before the strong shaking arrives.'],
      ],
      id: [
        ['Episentrum adalah tempat gempa itu terjadi.', 'Gempa bermula di fokus, yang bisa berada ratusan kilometer di bawah tanah. Episentrum hanyalah titik permukaan di atasnya. Ubah kedalaman di lab: titik di peta tetap, tetapi seismogramnya berubah.'],
        ['Selisih S−P yang lebih besar berarti gempa yang lebih besar.', 'Selisih itu hanya memberi tahu jarak. Selisih 15 sekon berarti gempa berada sekitar 120 km jauhnya, baik gempanya kecil maupun besar. Kekuatan (magnitudo) dinilai dari seberapa besar goyangannya, yang tidak diukur oleh simulasi ini.'],
        ['Dua stasiun sudah cukup untuk menemukan lokasi gempa.', 'Dua lingkaran bisa berpotongan di dua titik. Dalam model ini, stasiun ketiga yang tidak segaris dengan dua stasiun pertama bisa membedakan kedua lokasi itu.'],
        ['Gelombang yang tiba pertama adalah yang paling berbahaya.', 'Gelombang P tiba pertama tetapi mengguncang tanah paling lemah. Gelombang S mengguncang lebih keras, dan gelombang permukaan yang menyusul biasanya menyebabkan kerusakan terbesar. Sistem peringatan dini memakai gelombang P yang lembut untuk memperingatkan orang sebelum guncangan kuat tiba.'],
      ],
    },
    realWorld: {
      en: [
        'Indonesia sits where several tectonic plates meet, and the national agency BMKG runs hundreds of seismographs that locate quakes within minutes from the arrival times of P and S waves at many stations, then decides whether to issue a tsunami warning.',
        'Earthquake early-warning systems in Japan, Mexico and California detect the P wave and send phone alerts a few seconds before the stronger S and surface waves arrive, enough time to stop trains and take cover.',
        'Because S waves cannot pass through liquids, there is an S-wave "shadow zone" on the far side of the Earth from any quake, which is how geologists discovered that the Earth\'s outer core is liquid.',
        'Apollo astronauts left seismometers on the Moon; the arrival times of moonquake waves revealed the thickness of the lunar crust.',
      ],
      id: [
        'Indonesia terletak di pertemuan beberapa lempeng tektonik, dan BMKG mengoperasikan ratusan seismograf yang menentukan lokasi gempa dalam hitungan menit dari waktu tiba gelombang P dan S di banyak stasiun, lalu memutuskan apakah perlu mengeluarkan peringatan tsunami.',
        'Sistem peringatan dini gempa di Jepang, Meksiko, dan California mendeteksi gelombang P dan mengirim peringatan ke ponsel beberapa detik sebelum gelombang S dan gelombang permukaan yang lebih kuat tiba, cukup untuk menghentikan kereta dan berlindung.',
        'Karena gelombang S tidak bisa melewati zat cair, ada "zona bayangan" gelombang S di sisi Bumi yang berseberangan dengan gempa; dari sinilah para ahli geologi menemukan bahwa inti luar Bumi bersifat cair.',
        'Para astronaut Apollo meninggalkan seismometer di Bulan; waktu kedatangan gelombang gempa bulan mengungkapkan ketebalan kerak Bulan.',
      ],
    },
    questions: {
      en: [
        { q: 'A quake happens at 0 s. Station B records the P wave at 20 s and the S wave at 34.5 s. How far away was it? Check your answer with the speed of the P wave.', a: 'The time between them is 14.5 s, so the distance is about 14.5 × 8 km = 116 km. Check: a P wave at 5.8 km/s covers 5.8 × 20 = 116 km in 20 s.' },
        { q: 'You place the quake right beside station A at depth 0. Which station shows the longest time between P and S, and why?', a: 'The station farthest from the quake, here B. Station A gets both waves nearly together. The farther the waves travel, the more the slower S wave falls behind.' },
        { q: 'You draw circles around A and B and they cross at two points. Why does the third circle around C settle the question?', a: 'Each circle holds all points at the right distance from one station. Two circles usually meet at two points, and the quake could be at either. The third circle passes through only one of them, so that must be the epicentre.' },
      ],
      id: [
        { q: 'Gempa terjadi pada 0 s. Stasiun B merekam gelombang P pada 20 s dan gelombang S pada 34,5 s. Berapa jauh gempanya? Periksa jawabanmu dengan kecepatan gelombang P.', a: 'Waktu di antaranya 14,5 s, jadi jaraknya sekitar 14,5 × 8 km = 116 km. Periksa: gelombang P berkecepatan 5,8 km/s menempuh 5,8 × 20 = 116 km dalam 20 s.' },
        { q: 'Kamu meletakkan gempa tepat di samping stasiun A pada kedalaman 0. Stasiun mana yang menunjukkan waktu antara P dan S paling lama, dan mengapa?', a: 'Stasiun yang paling jauh dari gempa, di sini B. Stasiun A menerima kedua gelombang hampir bersamaan. Makin jauh gelombang merambat, makin tertinggal gelombang S yang lebih lambat.' },
        { q: 'Kamu menggambar lingkaran di sekitar A dan B, dan keduanya berpotongan di dua titik. Mengapa lingkaran ketiga di sekitar C menyelesaikan persoalan?', a: 'Setiap lingkaran memuat semua titik yang berjarak tepat dari satu stasiun. Dua lingkaran biasanya bertemu di dua titik, dan gempa bisa berada di salah satunya. Lingkaran ketiga hanya melewati satu dari keduanya, sehingga titik itulah episentrumnya.' },
      ],
    },
    quiz: {
      en: [
        { q: 'In the lab, a quake 78 km away gives 9.8 s between P and S, and one 146 km away gives 18.2 s. What do you expect for 120 km?', options: [
          { text: 'About 15 s', why: 'Each second stands for about 8 km, and 120 : 8 = 15.', right: true },
          { text: 'About 21 s', why: 'That is the time the P wave itself needs for 120 km (120 : 5.8), not the time between P and S.' },
          { text: 'About 10 s, because the gap hardly changes', why: 'It almost doubles from 78 to 146 km. It grows in step with distance.' },
        ] },
        { q: 'At mystery quake 3 the three circles overlap widely but have no common point on their edges. What is the best explanation?', options: [
          { text: 'One station has a wrong clock', why: 'The time between P and S needs no exact clock. And all three circles are too large, not just one.' },
          { text: 'The quake was very strong', why: 'Strength makes the shaking larger, but the time between P and S stays the same.' },
          { text: 'The quake was deep below the ground', why: 'The waves first had to come up. The way through the rock is longer than the distance on the map.', right: true },
        ] },
        { q: 'A warning centre near a fault notices a P wave. A city lies 100 km from the quake. About how long after the quake does the strong S wave arrive there?', options: [
          { text: 'About 17 s', why: 'That is when the weaker P wave arrives (100 : 5.8).' },
          { text: 'About 30 s', why: '100 : 3.36 is about 30. A quick message can reach the city before that.', right: true },
          { text: 'About 5 minutes', why: 'At 3.36 km/s the S wave covers about 1000 km in 5 minutes.' },
        ] },
      ],
      id: [
        { q: 'Di lab, gempa sejauh 78 km memberi 9,8 s antara P dan S, dan yang sejauh 146 km memberi 18,2 s. Berapa yang kamu perkirakan untuk 120 km?', options: [
          { text: 'Sekitar 15 s', why: 'Setiap sekon berarti sekitar 8 km, dan 120 : 8 = 15.', right: true },
          { text: 'Sekitar 21 s', why: 'Itu waktu yang dibutuhkan gelombang P sendiri untuk 120 km (120 : 5,8), bukan waktu antara P dan S.' },
          { text: 'Sekitar 10 s, karena selisihnya hampir tidak berubah', why: 'Dari 78 ke 146 km selisihnya hampir dua kali lipat. Selisih itu bertambah sebanding dengan jarak.' },
        ] },
        { q: 'Pada gempa misteri 3 ketiga lingkaran saling tumpang tindih lebar, tetapi tidak punya titik potong bersama. Apa penjelasan terbaiknya?', options: [
          { text: 'Jam di satu stasiun salah', why: 'Waktu antara P dan S tidak membutuhkan jam yang tepat. Lagi pula ketiga lingkarannya terlalu besar, bukan hanya satu.' },
          { text: 'Gempanya sangat kuat', why: 'Kekuatan membuat getaran lebih besar, tetapi waktu antara P dan S tetap sama.' },
          { text: 'Gempanya jauh di bawah tanah', why: 'Gelombangnya harus naik dahulu. Jalur melalui batuan lebih panjang daripada jarak di peta.', right: true },
        ] },
        { q: 'Pusat peringatan di dekat patahan mendeteksi gelombang P. Sebuah kota berada 100 km dari gempa. Kira-kira berapa lama setelah gempa gelombang S yang kuat tiba di sana?', options: [
          { text: 'Sekitar 17 s', why: 'Itu saat gelombang P yang lebih lemah tiba (100 : 5,8).' },
          { text: 'Sekitar 30 s', why: '100 : 3,36 sekitar 30. Pesan yang cepat bisa sampai di kota sebelum itu.', right: true },
          { text: 'Sekitar 5 menit', why: 'Dengan 3,36 km/s, gelombang S menempuh sekitar 1000 km dalam 5 menit.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils find the link between time and distance themselves and use it to locate a quake that nobody has seen.',
        time: '80 minutes, or two lessons: the rule first, the mystery quakes second',
        before: 'Two pupils start together at the wall, one walking fast, one slowly. The class closes its eyes and hears a clap from each at the finish line. How can you tell from the claps how long the way was?',
        during: 'Let pupils zoom in or agree on a reading in pairs: half a second too much makes a circle 4 km too large. In some classes there are pupils who have lived through an earthquake. Ask beforehand and let nobody be forced to tell.',
        after: 'Talk about what to do when the ground shakes: drop, cover, hold on, and at the coast go to high ground after a long or strong quake without waiting for a warning.',
        answers: [
          'Depth 0, station A: 20 km: 2.5 s; 78 km: 9.8 s; 98 km: 12.3 s; 146 km: 18.2 s; 192 km: 24.1 s. About 8 km for each second.',
          'Speeds: 78 km in 13.5 s (P) and 23.2 s (S): 5.8 and 3.4 km/s.',
          'Mystery 1: S − P is 8.1, 15.2 and 7.4 s, so 65, 121 and 59 km. Place: 90 km from the left, 80 km from below.',
          'Mystery 2: 17.9, 9.6 and 7.3 s, so 144, 76 and 59 km. Place: 170 and 60 km. Two or three kilometres off is good.',
          'Beginning of quake 1: P reaches C at 17.2 s after 59 km, that is 10.2 s earlier: about 7 s on the clock.',
          'Below station A: 0, 30 and 60 km deep give 0, 3.8 and 7.5 s, although the distance on the map is always 0.',
          'Mystery 3: 14.1, 12.6 and 10.7 s, so 112, 101 and 86 km. The circles share a wide area around 130 and 90 km. The quake lies about 60 km deep; the distances on the map are 95, 81 and 61 km.',
          'Try this 1: B, the farthest. Try this 2: 8.2 s, about 65 km. Try this 3: P and S come later and farther apart.',
        ],
        listen: '“A long gap means a strong quake.” Ask what would change on the seismogram if the same place shook ten times as hard.',
        oneDevice: 'Draw the map on the board with a scale. Three groups each read one station from the screen and draw their circle with string and chalk.',
      },
      id: {
        goal: 'Siswa menemukan sendiri hubungan waktu dan jarak lalu memakainya untuk menentukan letak gempa yang tidak dilihat siapa pun.',
        time: '80 menit, atau dua pelajaran: aturannya dahulu, lalu gempa misteri',
        before: 'Dua siswa berangkat bersama dari dinding, satu berjalan cepat, satu lambat. Kelas menutup mata dan mendengar satu tepukan dari masing-masing di garis akhir. Bagaimana kamu tahu dari tepukan itu seberapa jauh jalannya?',
        during: 'Minta siswa menyepakati pembacaan berpasangan: kelebihan setengah sekon membuat lingkaran 4 km terlalu besar. Di beberapa kelas ada siswa yang pernah mengalami gempa. Tanyakan sebelumnya dan jangan memaksa siapa pun bercerita.',
        after: 'Bicarakan apa yang harus dilakukan saat tanah berguncang: merunduk, berlindung, berpegangan, dan di pantai segera ke tempat tinggi setelah gempa yang lama atau kuat tanpa menunggu peringatan.',
        answers: [
          'Kedalaman 0, stasiun A: 20 km: 2,5 s; 78 km: 9,8 s; 98 km: 12,3 s; 146 km: 18,2 s; 192 km: 24,1 s. Sekitar 8 km untuk setiap sekon.',
          'Kecepatan: 78 km dalam 13,5 s (P) dan 23,2 s (S): 5,8 dan 3,4 km/s.',
          'Misteri 1: S − P sebesar 8,1; 15,2; dan 7,4 s, jadi 65, 121, dan 59 km. Tempat: 90 km dari kiri, 80 km dari bawah.',
          'Misteri 2: 17,9; 9,6; dan 7,3 s, jadi 144, 76, dan 59 km. Tempat: 170 dan 60 km. Meleset dua atau tiga kilometer sudah baik.',
          'Awal gempa 1: P mencapai C pada 17,2 s setelah 59 km, yaitu 10,2 s sebelumnya: sekitar 7 s pada jam.',
          'Di bawah stasiun A: kedalaman 0, 30, dan 60 km memberi 0; 3,8; dan 7,5 s, padahal jarak di peta selalu 0.',
          'Misteri 3: 14,1; 12,6; dan 10,7 s, jadi 112, 101, dan 86 km. Lingkarannya berbagi daerah luas di sekitar 130 dan 90 km. Gempanya sedalam sekitar 60 km; jarak di peta adalah 95, 81, dan 61 km.',
          'Coba ini 1: B, yang paling jauh. Coba ini 2: 8,2 s, sekitar 65 km. Coba ini 3: P dan S datang lebih lambat dan jaraknya makin lebar.',
        ],
        listen: '“Selisih yang lama berarti gempa yang kuat.” Tanyakan apa yang berubah pada seismogram jika tempat yang sama berguncang sepuluh kali lebih kuat.',
        oneDevice: 'Gambar peta di papan dengan skala. Tiga kelompok masing-masing membaca satu stasiun dari layar dan menggambar lingkarannya dengan tali dan kapur.',
      },
    },
  },
};
