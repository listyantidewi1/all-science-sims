// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Name the layers of the Earth and find the depth at which each one begins.',
      'Compare the temperature with the melting point to explain whether a layer is solid or liquid.',
      'Describe how thick the crust is under land, under the ocean and under high mountains.',
    ],
    id: [
      'Menyebutkan lapisan-lapisan Bumi dan menemukan pada kedalaman berapa setiap lapisan mulai.',
      'Membandingkan suhu dengan titik leleh untuk menjelaskan apakah suatu lapisan padat atau cair.',
      'Menjelaskan tebal kerak di bawah daratan, di bawah samudra, dan di bawah gunung tinggi.',
    ],
  },
  tryThis: {
    en: [
      'Go down under land, under the ocean and under high mountains. After how many kilometres do you reach the mantle each time?',
      'Which of the four layers is the thickest? Find where it begins and where it ends, and work out the difference.',
      'Switch on “Show the melting point”. Find a depth where the temperature and the melting point are the same. What is just above this depth, and what is just below it?',
    ],
    id: [
      'Turunlah di bawah daratan, di bawah samudra, dan di bawah gunung tinggi. Setelah berapa kilometer kamu sampai di mantel?',
      'Lapisan mana yang paling tebal di antara keempat lapisan itu? Cari di mana lapisan itu mulai dan berakhir, lalu hitung selisihnya.',
      'Nyalakan “Tampilkan titik leleh”. Cari kedalaman yang suhunya sama dengan titik lelehnya. Ada apa tepat di atas kedalaman itu, dan ada apa tepat di bawahnya?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'The deepest hole that people have drilled ends at about 12 km. The centre of the Earth is 6,371 km away. So nobody has seen the inside of the Earth. We know it from earthquakes. A strong earthquake sends waves through the whole planet, and instruments all over the world write down when they arrive. S waves shake rock from side to side. They can pass through solids, but not through liquids. P waves push and pull. They pass through both. On the far side of the Earth no S waves arrive that have gone straight through. So there must be a liquid layer in the middle.',
        'The crust is a thin skin of rock and the coolest layer: 5 to 10 km under the oceans, about 35 km under land and 70 km or more under the highest mountains. Below it lies the mantle, down to 2,890 km. It is solid rock, but hot rock under great pressure can flow very slowly, a few centimetres in a year. The outer core, down to 5,150 km, is liquid iron with some nickel. The inner core is a solid ball of iron and nickel.',
        'Why does the hottest part not melt? Pressure presses the atoms together, and then it takes more heat to melt the material. The deeper you go, the hotter it gets, but the melting point rises too. In the mantle the temperature stays below the melting point of the rock. The metal of the core melts more easily than the rock at the bottom of the mantle, so the outer core is liquid. Towards the centre the melting point of iron climbs above the temperature, and the iron is solid again.',
        'What the simulation leaves out: the real layers are not equally thick everywhere, and the temperature is different from place to place. Old land, for example in Russia, is much cooler near the surface than land with volcanoes. The depths of the core are known to within a few kilometres. The temperatures are estimates from laboratory tests with tiny samples under enormous pressure. In the core they may be wrong by about 500 °C. Rock and the metal of the core are mixtures, and a mixture does not melt at one sharp temperature.',
      ],
      id: [
        'Lubang terdalam yang pernah dibor manusia berakhir pada sekitar 12 km. Pusat Bumi berada pada 6.371 km. Jadi, belum pernah ada orang yang melihat bagian dalam Bumi. Kita mengenalnya dari gempa bumi. Gempa yang kuat mengirim gelombang menembus seluruh planet, dan alat di seluruh dunia mencatat kapan gelombang itu tiba. Gelombang S menggoyang batuan ke samping. Gelombang ini bisa merambat melalui benda padat, tetapi tidak melalui cairan. Gelombang P mendorong dan menarik. Gelombang ini bisa melalui keduanya. Di sisi Bumi yang berlawanan, tidak ada gelombang S yang tiba dengan menembus lurus. Jadi, pasti ada lapisan cair di tengah.',
        'Kerak adalah kulit tipis dari batuan dan lapisan yang paling dingin: 5 sampai 10 km di bawah samudra, sekitar 35 km di bawah daratan, dan 70 km atau lebih di bawah gunung tertinggi. Di bawahnya ada mantel, sampai kedalaman 2.890 km. Mantel adalah batuan padat, tetapi batuan panas yang sangat tertekan bisa mengalir sangat lambat, beberapa sentimeter dalam setahun. Inti luar, sampai 5.150 km, adalah besi cair dengan sedikit nikel. Inti dalam adalah bola padat dari besi dan nikel.',
        'Mengapa bagian yang paling panas tidak meleleh? Tekanan mendesak atom-atom menjadi rapat, sehingga perlu suhu lebih tinggi untuk melelehkan bahannya. Makin dalam, makin panas, tetapi titik lelehnya juga naik. Di mantel, suhunya tetap di bawah titik leleh batuan. Logam di inti lebih mudah meleleh daripada batuan di dasar mantel, maka inti luar cair. Makin ke pusat, titik leleh besi naik melewati suhunya, dan besinya menjadi padat lagi.',
        'Yang tidak ditunjukkan simulasi ini: tebal lapisan yang sebenarnya tidak sama di semua tempat, dan suhunya berbeda dari tempat ke tempat. Daratan tua, misalnya di Rusia, jauh lebih dingin di dekat permukaan daripada daratan yang bergunung api. Kedalaman inti diketahui dengan ketelitian beberapa kilometer. Suhunya adalah perkiraan dari percobaan laboratorium dengan contoh yang sangat kecil di bawah tekanan luar biasa. Di inti, perkiraan itu bisa meleset sekitar 500 °C. Batuan dan logam di inti adalah campuran, dan campuran tidak meleleh tepat pada satu suhu.',
      ],
    },
    figure: {
      caption: {
        en: 'How we know that the outer core is liquid. The paths are calculated with the measured speeds of the waves. S waves (red, dashed) end at the liquid. P waves (blue) go through and bend where the material changes.',
        id: 'Dari mana kita tahu bahwa inti luar cair. Jalurnya dihitung dengan kecepatan gelombang yang terukur. Gelombang S (merah, putus-putus) berhenti di cairan. Gelombang P (biru) menembus dan membelok di tempat bahannya berubah.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 340 306" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('A cut through the Earth. Waves of an earthquake at the top travel down: P waves cross the liquid outer core, S waves end at its edge.', 'Penampang Bumi. Gelombang gempa dari atas merambat ke bawah: gelombang P menembus inti luar yang cair, gelombang S berhenti di tepinya.')}">
  <style>text{font:15px system-ui,sans-serif;fill:currentColor}.b{font-weight:700}.p{fill:none;stroke:#2563eb;stroke-width:2.2}.s{fill:none;stroke:#dc2626;stroke-width:2.4;stroke-dasharray:6 4}.x{stroke:#dc2626;stroke-width:3;stroke-linecap:round}.d{fill:#1f2937}</style>
  <defs><marker id="ei-p" markerWidth="6" markerHeight="6" viewBox="0 0 8 8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#2563eb"/></marker><marker id="ei-s" markerWidth="6" markerHeight="6" viewBox="0 0 8 8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#dc2626"/></marker></defs>
  <circle cx="170" cy="164" r="113" fill="#fdba74" stroke="#7c2d12" stroke-width="1.5"/>
  <circle cx="170" cy="164" r="61.7" fill="#fde68a" stroke="#b45309"/>
  <circle cx="170" cy="164" r="21.7" fill="#fffbeb" stroke="#b45309"/>
  <path class="p" marker-end="url(#ei-p)" d="M170.0 51.0L171.0 53.1L172.0 55.1L173.1 57.2L174.3 59.3L175.6 61.4L177.0 63.6L178.7 65.8L180.5 68.0L182.3 70.3L184.3 72.7L186.5 75.1L188.8 77.7L191.4 80.4L194.3 83.4L197.8 86.7L202.2 90.7L210.0 97.0L226.8 108.6L232.7 112.1L237.2 114.6L241.1 116.5L244.6 118.2L247.9 119.7L250.9 121.0L253.8 122.2L256.6 123.2L259.4 124.2L262.0 125.1L264.5 125.9L267.0 126.5L269.4 127.0L271.7 127.4L274.0 127.8L276.3 128.0L277.2 128.1"/>
  <path class="p" marker-end="url(#ei-p)" d="M170.0 51.0L171.0 53.7L172.1 56.5L173.2 59.2L174.5 62.0L176.0 64.8L177.6 67.7L179.3 70.6L181.1 73.5L183.0 76.5L185.0 79.6L187.2 82.8L189.5 86.2L192.1 89.7L195.1 93.6L198.5 97.9L203.0 103.1L210.7 111.4L225.8 124.4L231.9 128.9L236.7 132.2L240.9 134.9L244.7 137.3L248.3 139.4L251.8 141.4L255.0 143.1L258.2 144.8L261.3 146.4L264.4 147.8L267.4 149.2L270.3 150.5L273.2 151.6L276.1 152.6L278.9 153.5L281.7 154.2L282.6 154.5"/>
  <path class="p" marker-end="url(#ei-p)" d="M170.0 51.0L171.2 55.7L172.5 60.3L174.0 65.0L175.8 69.8L177.6 74.6L179.6 79.4L181.7 84.4L183.9 89.5L186.4 94.7L189.1 100.3L192.2 106.2L192.8 111.5L193.5 117.0L194.4 122.7L195.6 129.1L197.3 136.6L200.6 149.3L207.3 170.1L210.2 177.6L212.8 183.7L215.2 189.1L217.7 194.1L220.1 198.8L221.1 205.2L221.9 211.4L222.8 217.2L223.7 222.8L224.7 228.1L225.8 233.3L226.9 238.3L228.1 243.2L229.3 248.0L230.8 252.7L232.4 257.2L232.7 258.0"/>
  <path class="p" marker-end="url(#ei-p)" d="M170 51L170 275"/>
  <path class="s" marker-end="url(#ei-s)" d="M170.0 51.0L169.0 52.8L168.0 54.7L167.0 56.6L165.8 58.5L164.6 60.4L163.2 62.3L161.6 64.3L159.8 66.3L157.8 68.4L155.8 70.5L153.5 72.8L151.1 75.1L148.4 77.6L145.3 80.4L141.7 83.5L137.0 87.3L128.4 93.7L114.7 101.9L109.0 104.8L104.6 106.9L100.7 108.7L97.3 110.2L94.1 111.4L91.1 112.6L88.2 113.6L85.5 114.5L82.9 115.4L80.4 116.1L78.1 116.6L75.8 117.0L73.6 117.3L71.5 117.5L69.4 117.6L67.3 117.8L66.8 117.8"/>
  <path class="s" marker-end="url(#ei-s)" d="M170.0 51.0L169.0 54.0L167.8 57.0L166.6 60.0L165.2 63.0L163.6 66.1L161.9 69.2L160.1 72.4L158.2 75.6L156.2 78.9L154.1 82.3L151.8 85.9L149.4 89.6L146.7 93.5L143.6 97.8L140.0 102.6L135.2 108.7L126.1 119.8L110.9 137.6L105.4 143.9L101.1 148.5L97.3 152.3L93.8 155.7L90.6 158.8L87.5 161.7L84.5 164.4L81.5 167.0L78.7 169.4L75.8 171.8L73.1 174.0L70.3 176.2L67.5 178.1L64.8 179.9L62.0 181.5L59.3 183.0L58.6 183.4"/>
  <path class="s" d="M170.0 51.0L169.7 52.5L169.3 54.0L169.0 55.5L168.7 57.0L168.3 58.5L167.9 60.0L167.5 61.5L167.1 63.0L166.6 64.5L166.1 66.0L165.6 67.5L165.1 69.0L164.6 70.5L164.1 72.0L163.6 73.6L163.1 75.1L162.5 76.6L162.0 78.2L161.4 79.7L160.9 81.3L160.3 82.9L159.7 84.4L159.1 86.0L158.5 87.6L157.9 89.2L157.3 90.8L156.6 92.5L156.0 94.1L155.3 95.8L154.6 97.5L153.9 99.2L153.2 100.9L152.4 102.6L151.7 104.4L151.4 105.1"/>
  <path class="x" d="M146.4 100.1l10 10m0 -10l-10 10"/>
  <path class="s" d="M170.0 51.0L169.9 52.5L169.7 54.0L169.6 55.5L169.4 57.0L169.3 58.5L169.1 59.9L168.9 61.4L168.7 62.9L168.5 64.4L168.3 65.9L168.1 67.4L167.9 68.9L167.7 70.4L167.5 71.9L167.3 73.4L167.0 74.9L166.8 76.4L166.6 77.9L166.4 79.4L166.1 80.9L165.9 82.4L165.7 83.9L165.4 85.4L165.2 86.9L165.0 88.4L164.7 89.9L164.5 91.4L164.2 93.0L164.0 94.5L163.7 96.0L163.4 97.5L163.2 99.0L162.9 100.6L162.6 102.1L162.5 102.7"/>
  <path class="x" d="M157.5 97.7l10 10m0 -10l-10 10"/>
  <path d="M170 39l3.5 7 7.500 1-5.500 5.200 1.500 7.500-7-3.700-7 3.700 1.500-7.500-5.500-5.200 7.500-1z" fill="#facc15" stroke="#7c2d12"/>
  <text x="170" y="16" text-anchor="middle" class="b">${L('earthquake', 'gempa bumi')}</text>
  <text x="146" y="206" text-anchor="middle" class="d">${L('liquid', 'cair')}</text>
  <text x="104" y="232" text-anchor="middle" class="d">${L('solid', 'padat')}</text>
  <text x="4" y="40" class="b">${L('S waves', 'Gelombang S')}</text>
  <text x="4" y="58">${L('stop here: ×', 'berhenti: ×')}</text>
  <text x="336" y="40" text-anchor="end" class="b">${L('P waves', 'Gelombang P')}</text>
  <text x="336" y="58" text-anchor="end">${L('go through', 'menembus')}</text>
  <text x="170" y="300" text-anchor="middle">${L('the far side of the Earth', 'sisi Bumi yang berlawanan')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'The Earth has a thin crust, a thick mantle, an outer core and an inner core.',
        'The mantle is solid rock that flows very slowly. It is not a sea of lava.',
        'The outer core is liquid iron and nickel. The inner core is hotter, but solid.',
        'Whether something is solid or liquid depends on its temperature and on its melting point. Under great pressure most materials melt at a higher temperature.',
        'We know the layers from the waves of earthquakes, not from drilling.',
      ],
      id: [
        'Bumi mempunyai kerak yang tipis, mantel yang tebal, inti luar, dan inti dalam.',
        'Mantel adalah batuan padat yang mengalir sangat lambat. Mantel bukan lautan lava.',
        'Inti luar adalah besi dan nikel cair. Inti dalam lebih panas, tetapi padat.',
        'Padat atau cairnya suatu bahan bergantung pada suhu dan titik lelehnya. Di bawah tekanan besar, kebanyakan bahan meleleh pada suhu yang lebih tinggi.',
        'Kita mengenal lapisan Bumi dari gelombang gempa, bukan dari pengeboran.',
      ],
    },
    vocabulary: {
      en: [
        ['Crust', 'The thin outer skin of the Earth, made of solid rock. It is the coolest layer.'],
        ['Mantle', 'The thick layer of hot, solid rock between the crust and the core.'],
        ['Outer core', 'The layer of liquid iron and nickel below the mantle.'],
        ['Inner core', 'The solid ball of iron and nickel at the centre of the Earth.'],
        ['Melting point', 'The temperature at which a solid becomes liquid. It rises when the pressure rises.'],
        ['Pressure', 'How hard something presses on each square centimetre. Deep in the Earth all the rock above presses down.'],
        ['P wave', 'An earthquake wave that pushes and pulls. It passes through solids and liquids.'],
        ['S wave', 'An earthquake wave that shakes from side to side. It passes only through solids.'],
      ],
      id: [
        ['Kerak', 'Kulit luar Bumi yang tipis, terbuat dari batuan padat. Lapisan ini paling dingin.'],
        ['Mantel', 'Lapisan tebal dari batuan padat yang panas, di antara kerak dan inti.'],
        ['Inti luar', 'Lapisan besi dan nikel cair di bawah mantel.'],
        ['Inti dalam', 'Bola padat dari besi dan nikel di pusat Bumi.'],
        ['Titik leleh', 'Suhu saat benda padat menjadi cair. Titik leleh naik kalau tekanannya naik. Disebut juga titik lebur.'],
        ['Tekanan', 'Seberapa kuat sesuatu menekan setiap sentimeter persegi. Jauh di dalam Bumi, semua batuan di atasnya menekan ke bawah.'],
        ['Gelombang P', 'Gelombang gempa yang mendorong dan menarik. Merambat melalui benda padat dan cairan.'],
        ['Gelombang S', 'Gelombang gempa yang bergoyang ke samping. Hanya merambat melalui benda padat.'],
      ],
    },
    misconceptions: {
      en: [
        ['Just below the crust there is a sea of lava.', 'The mantle is solid rock. S waves pass through it, and they cannot pass through a liquid. Magma, the melted rock that feeds volcanoes, forms only in some places in the upper mantle and the crust.'],
        ['The deeper you go, the more liquid it gets, because it is hotter.', 'The melting point rises with the pressure. The inner core is the hottest part, and it is solid.'],
        ['The crust is a thick shell.', 'If the Earth were an apple, the crust under land would be about as thick as its skin.'],
        ['The core is hot because the Sun heats the Earth.', 'The Sun warms only the top few metres of the ground. The heat inside is left over from the time when the Earth formed, and radioactive atoms in the rock make new heat.'],
      ],
      id: [
        ['Tepat di bawah kerak ada lautan lava.', 'Mantel adalah batuan padat. Gelombang S bisa melewatinya, padahal gelombang itu tidak bisa melewati cairan. Magma, batuan leleh yang mengisi gunung api, hanya terbentuk di beberapa tempat di mantel atas dan kerak.'],
        ['Makin dalam, makin cair, karena makin panas.', 'Titik leleh naik bersama tekanan. Inti dalam adalah bagian terpanas, dan wujudnya padat.'],
        ['Kerak Bumi adalah cangkang yang tebal.', 'Seandainya Bumi sebuah apel, kerak di bawah daratan kira-kira setebal kulitnya.'],
        ['Inti Bumi panas karena dipanaskan Matahari.', 'Matahari hanya menghangatkan beberapa meter teratas tanah. Panas di dalam adalah sisa dari saat Bumi terbentuk, dan atom radioaktif di dalam batuan menghasilkan panas baru.'],
      ],
    },
    realWorld: {
      en: [
        'The deepest hole is the Kola borehole in Russia: 12.3 km. At the bottom it was about 180 °C, much hotter than expected.',
        'Geothermal power stations in Indonesia, such as Kamojang in West Java, use steam from hot rock in the crust to make electricity.',
        'A compass works because liquid iron moves in the outer core. This makes the magnetic field of the Earth.',
        'Most natural diamonds formed in the mantle, more than 140 km down. Rare volcanoes carried them up.',
      ],
      id: [
        'Lubang terdalam adalah lubang bor Kola di Rusia: 12,3 km. Suhu di dasarnya sekitar 180 °C, jauh lebih panas daripada perkiraan.',
        'Pembangkit listrik panas bumi di Indonesia, misalnya di Kamojang, Jawa Barat, memakai uap dari batuan panas di kerak untuk menghasilkan listrik.',
        'Kompas bekerja karena besi cair bergerak di inti luar. Gerakan ini menghasilkan medan magnet Bumi.',
        'Kebanyakan berlian alami terbentuk di mantel, lebih dari 140 km di bawah permukaan. Gunung api yang langka membawanya naik.',
      ],
    },
    questions: {
      en: [
        { q: 'Nobody has drilled as far as the mantle. How do we know that the outer core is liquid?', a: 'From earthquakes. S waves cannot pass through a liquid, and they do not come out on the far side of the Earth. P waves do come out there.' },
        { q: 'The mantle flows a few centimetres in a year. Why do we still call it solid?', a: 'A piece of it is hard, keeps its shape when you push it for a short time, and lets S waves through. It changes its shape only over a very long time, like the ice of a glacier.' },
        { q: 'You want to drill to the mantle with the shortest hole. Where do you start, and what makes it difficult?', a: 'On the floor of the ocean, where the crust is only 5 to 10 km thick. But the ship floats several kilometres above the sea floor, and the rock gets hotter as you go down.' },
      ],
      id: [
        { q: 'Belum pernah ada yang mengebor sampai ke mantel. Dari mana kita tahu bahwa inti luar cair?', a: 'Dari gempa bumi. Gelombang S tidak bisa melewati cairan, dan gelombang itu tidak keluar di sisi Bumi yang berlawanan. Gelombang P keluar di sana.' },
        { q: 'Mantel mengalir beberapa sentimeter dalam setahun. Mengapa mantel tetap disebut padat?', a: 'Sepotong mantel itu keras, bentuknya tetap kalau ditekan sebentar, dan gelombang S bisa melewatinya. Bentuknya hanya berubah dalam waktu yang sangat lama, seperti es gletser.' },
        { q: 'Kamu ingin mengebor sampai ke mantel dengan lubang yang paling pendek. Di mana kamu mulai, dan apa kesulitannya?', a: 'Di dasar samudra, karena keraknya hanya setebal 5 sampai 10 km. Tetapi kapalnya terapung beberapa kilometer di atas dasar laut, dan batuannya makin panas ke bawah.' },
      ],
    },
    quiz: {
      en: [
        { q: 'The mantle flows. What does this mean?', options: [
          { text: 'The mantle is lava that streams under the crust.', why: 'No. Lava is melted rock. The mantle is solid: S waves pass through it.' },
          { text: 'The mantle is solid rock that changes its shape very slowly.', why: 'Yes. It moves a few centimetres in a year, like very slow glacier ice.', right: true },
          { text: 'Water flows through holes in the mantle.', why: 'No. The rock itself moves. There are no rivers in it.' },
          { text: 'The mantle turns round the core once a day.', why: 'No. The whole Earth turns once a day. The flow in the mantle is something else, and far slower.' },
        ] },
        { q: 'Use the simulation: set the depth to 2,500 km under land and show the melting point. How does the rock there compare with its melting point?', options: [
          { text: 'It is about 1,300 °C hotter than its melting point.', why: 'The difference is right, but look again: which of the two numbers is larger?' },
          { text: 'It is just at its melting point.', why: 'No. That happens at 5,150 km. At 2,500 km the two lines in the graph are far apart.' },
          { text: 'It is about 1,300 °C below its melting point.', why: 'Yes: about 2,290 °C, and the rock melts there at about 3,600 °C.', right: true },
          { text: 'It is about 2,300 °C below its melting point.', why: 'No. 2,290 °C is the temperature itself. Take the difference between the two numbers.' },
        ] },
        { q: 'The inner core is hotter than the outer core. Why is it solid?', options: [
          { text: 'The pressure there is so high that iron melts only at an even higher temperature.', why: 'Yes. The melting point has risen above the temperature.', right: true },
          { text: 'It is made of rock, and rock does not melt.', why: 'No. It is iron and nickel. Rock can melt too: that is how lava forms.' },
          { text: 'It has cooled down because it is so far from the Sun.', why: 'No. The Sun does not heat the inside of the Earth, and the centre is the hottest place in it.' },
        ] },
        { q: 'On another planet a strong quake sends out waves. S waves come out on the far side, straight through the centre. What can you say about this planet?', options: [
          { text: 'It has a liquid core, like the Earth.', why: 'No. A liquid core stops S waves.' },
          { text: 'It is cold all the way to the centre.', why: 'You cannot know that. Hot rock can be solid too, like the mantle of the Earth.' },
          { text: 'It has no crust.', why: 'No. Waves pass through a solid crust, so they do not tell you that it is missing.' },
          { text: 'There is no liquid layer on the way of the waves.', why: 'Yes. S waves pass only through solids, so everything on their way is solid.', right: true },
        ] },
      ],
      id: [
        { q: 'Mantel mengalir. Apa artinya?', options: [
          { text: 'Mantel adalah lava yang mengalir di bawah kerak.', why: 'Bukan. Lava adalah batuan leleh. Mantel padat: gelombang S bisa melewatinya.' },
          { text: 'Mantel adalah batuan padat yang bentuknya berubah sangat lambat.', why: 'Ya. Gerakannya beberapa sentimeter dalam setahun, seperti es gletser yang sangat lambat.', right: true },
          { text: 'Air mengalir melalui lubang-lubang di mantel.', why: 'Bukan. Batuannya sendiri yang bergerak. Tidak ada sungai di dalamnya.' },
          { text: 'Mantel mengelilingi inti sekali sehari.', why: 'Bukan. Seluruh Bumi berputar sekali sehari. Aliran di mantel adalah hal lain, dan jauh lebih lambat.' },
        ] },
        { q: 'Pakai simulasi: atur kedalaman 2.500 km di bawah daratan dan tampilkan titik leleh. Bagaimana suhu batuan di sana dibandingkan dengan titik lelehnya?', options: [
          { text: 'Sekitar 1.300 °C di atas titik lelehnya.', why: 'Selisihnya benar, tetapi lihat lagi: angka mana yang lebih besar?' },
          { text: 'Tepat pada titik lelehnya.', why: 'Bukan. Itu terjadi pada 5.150 km. Pada 2.500 km, kedua garis di grafik berjauhan.' },
          { text: 'Sekitar 1.300 °C di bawah titik lelehnya.', why: 'Ya: suhunya sekitar 2.290 °C, dan batuan di sana meleleh pada sekitar 3.600 °C.', right: true },
          { text: 'Sekitar 2.300 °C di bawah titik lelehnya.', why: 'Bukan. 2.290 °C adalah suhunya sendiri. Hitung selisih kedua angka itu.' },
        ] },
        { q: 'Inti dalam lebih panas daripada inti luar. Mengapa wujudnya padat?', options: [
          { text: 'Tekanan di sana begitu besar sehingga besi baru meleleh pada suhu yang lebih tinggi lagi.', why: 'Ya. Titik lelehnya sudah naik melewati suhunya.', right: true },
          { text: 'Karena terbuat dari batuan, dan batuan tidak bisa meleleh.', why: 'Bukan. Inti dalam terbuat dari besi dan nikel. Batuan juga bisa meleleh: begitulah lava terbentuk.' },
          { text: 'Karena sudah mendingin, sebab letaknya jauh dari Matahari.', why: 'Bukan. Matahari tidak memanaskan bagian dalam Bumi, dan pusat Bumi adalah tempat terpanas di dalamnya.' },
        ] },
        { q: 'Di planet lain, gempa kuat mengirim gelombang. Gelombang S keluar di sisi yang berlawanan, lurus melewati pusatnya. Apa yang bisa kamu simpulkan tentang planet ini?', options: [
          { text: 'Planet ini mempunyai inti cair, seperti Bumi.', why: 'Bukan. Inti cair menghentikan gelombang S.' },
          { text: 'Planet ini dingin sampai ke pusatnya.', why: 'Itu tidak bisa diketahui. Batuan panas juga bisa padat, seperti mantel Bumi.' },
          { text: 'Planet ini tidak mempunyai kerak.', why: 'Bukan. Gelombang bisa melewati kerak yang padat, jadi gelombang itu tidak menunjukkan bahwa keraknya tidak ada.' },
          { text: 'Tidak ada lapisan cair di jalur gelombang itu.', why: 'Ya. Gelombang S hanya melewati benda padat, jadi semua yang ada di jalurnya padat.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students find the depth and the state of the four layers and explain the state by comparing the temperature with the melting point.',
        time: 'One lesson of 40 minutes: 5 before, 25 with the simulation, 10 after. The borders (step 3) can be homework.',
        before: [
          'Ask: what is under your feet if you go down and down? Let everyone draw a quick cut through the Earth and write “solid” or “liquid” in each layer.',
          'Let students write their prediction before anyone moves the slider.',
        ],
        during: [
          'Work in pairs: one sets the depth, the other reads and records.',
          'Students read the enlarged box for the crust and the graph for the deep layers.',
          'Ask at 4,000 km and at 6,000 km: which is larger, the temperature or the melting point?',
        ],
        after: [
          'Compare the first drawings with the table. What would you change?',
          'Look at the figure in Learn: how can earthquakes show us a liquid that nobody has seen?',
        ],
        answers: [
          'Lab, step 2 (temperature / melting point in °C): 0 km 15 / 950, crust, solid; 1,000 km 1,810 / 2,460 and 2,000 km 2,130 / 3,220, mantle, solid; 4,000 km 4,450 / 4,300, outer core, liquid; 6,000 km 5,300 / 5,420, inner core, solid.',
          'Lab, step 3: the mantle begins at 35 km under land (600 / 1,250), the outer core at 2,890 km (3,700 / 3,400), the inner core at 5,150 km (5,230 / 5,230).',
          'Prediction: only the outer core is liquid. There the temperature is above the melting point; in the other three layers it is below.',
          'Try 1: 35 km under land, 7 km under the ocean, 70 km under high mountains. Real values differ from place to place: 5 to 10 km under the ocean, about 25 to 75 km under land and mountains.',
          'Try 2: the mantle, 2,890 − 35 = 2,855 km. The outer core is 2,260 km thick, the inner core reaches 1,221 km from the centre.',
          'Try 3: at 5,150 km, about 5,230 °C. Above it is the liquid outer core, below it the solid inner core. With rounded numbers the two look the same from about 70 km above to 70 km below this border. At 2,890 km the two lines also change places, but there the material changes.',
        ],
        listen: '“Hotter means liquid.” Ask for the melting point at the same depth. “The mantle flows, so it is liquid.” Ask how far it flows in a year.',
        oneDevice: 'Show the simulation on the board. Before each new depth the class votes with thumbs up for solid and thumbs down for liquid. One student reads the numbers, everyone fills in the printed worksheet.',
      },
      id: {
        goal: 'Siswa menemukan kedalaman dan wujud keempat lapisan Bumi, lalu menjelaskan wujudnya dengan membandingkan suhu dan titik leleh.',
        time: 'Satu jam pelajaran, 40 menit: 5 menit pembuka, 25 menit dengan simulasi, 10 menit penutup. Pencarian batas (langkah 3) bisa menjadi pekerjaan rumah.',
        before: [
          'Tanyakan: ada apa di bawah kakimu kalau kamu terus turun? Minta setiap siswa menggambar penampang Bumi dengan cepat dan menulis “padat” atau “cair” di setiap lapisan.',
          'Minta siswa menulis prediksi sebelum ada yang menggeser penggeser.',
        ],
        during: [
          'Bekerja berdua: satu mengatur kedalaman, satu membaca dan mencatat.',
          'Siswa membaca kotak yang diperbesar untuk kerak dan grafik untuk lapisan yang dalam.',
          'Tanyakan pada 4.000 km dan 6.000 km: mana yang lebih besar, suhu atau titik lelehnya?',
        ],
        after: [
          'Bandingkan gambar pertama dengan tabel. Apa yang ingin kamu ubah?',
          'Lihat gambar di bagian Belajar: bagaimana gempa bisa menunjukkan cairan yang belum pernah dilihat orang?',
        ],
        answers: [
          'Lab, langkah 2 (suhu / titik leleh dalam °C): 0 km 15 / 950, kerak, padat; 1.000 km 1.810 / 2.460 dan 2.000 km 2.130 / 3.220, mantel, padat; 4.000 km 4.450 / 4.300, inti luar, cair; 6.000 km 5.300 / 5.420, inti dalam, padat.',
          'Lab, langkah 3: mantel mulai pada 35 km di bawah daratan (600 / 1.250), inti luar pada 2.890 km (3.700 / 3.400), inti dalam pada 5.150 km (5.230 / 5.230).',
          'Prediksi: hanya inti luar yang cair. Di sana suhunya di atas titik leleh; di tiga lapisan lainnya suhunya di bawah titik leleh.',
          'Coba 1: 35 km di bawah daratan, 7 km di bawah samudra, 70 km di bawah gunung tinggi. Nilai sebenarnya berbeda dari tempat ke tempat: 5 sampai 10 km di bawah samudra, sekitar 25 sampai 75 km di bawah daratan dan gunung.',
          'Coba 2: mantel, 2.890 − 35 = 2.855 km. Tebal inti luar 2.260 km, jari-jari inti dalam 1.221 km.',
          'Coba 3: pada 5.150 km, sekitar 5.230 °C. Di atasnya inti luar yang cair, di bawahnya inti dalam yang padat. Karena angkanya dibulatkan, keduanya tampak sama dari sekitar 70 km di atas sampai 70 km di bawah batas ini. Pada 2.890 km kedua garis juga bertukar tempat, tetapi di sana bahannya berganti.',
        ],
        listen: '“Lebih panas berarti cair.” Tanyakan titik leleh pada kedalaman yang sama. “Mantel mengalir, jadi mantel cair.” Tanyakan berapa jauh alirannya dalam setahun.',
        oneDevice: 'Tampilkan simulasi di papan. Sebelum setiap kedalaman baru, kelas menebak: ibu jari ke atas untuk padat, ke bawah untuk cair. Satu siswa membaca angkanya, semua mengisi lembar kerja yang dicetak.',
      },
    },
  },
};
