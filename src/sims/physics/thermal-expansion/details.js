// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Measure how the growth of a rail depends on its length, its temperature and its material.',
      'Use ΔL = α·L·ΔT to identify an unknown metal and to choose an expansion gap.',
      'Explain why a hole grows when it is heated and why a strip of two metals bends.',
    ],
    id: [
      'Mengukur bagaimana pertambahan panjang rel bergantung pada panjang, suhu, dan bahannya.',
      'Memakai ΔL = α·L·ΔT untuk mengenali logam yang tidak dikenal dan memilih celah pemuaian.',
      'Menjelaskan mengapa lubang membesar saat dipanaskan dan mengapa keping dua logam melengkung.',
    ],
  },
  tryThis: {
    en: [
      'A steel rail of 25 m is laid at 20 °C. In summer it can reach 60 °C. Find the smallest gap that stays open.',
      'Take a rail of 10 m and a gap of 20 mm. At which temperature does the gap close for steel, and for aluminium?',
      'Take an aluminium ball and heat the steel ring with it. Does the ball still get stuck? Compare with a steel ball and explain.',
    ],
    id: [
      'Rel baja 25 m dipasang pada 20 °C. Di musim panas suhunya bisa mencapai 60 °C. Cari celah terkecil yang tetap terbuka.',
      'Gunakan rel 10 m dan celah 20 mm. Pada suhu berapa celahnya tertutup untuk baja, dan untuk aluminium?',
      'Gunakan bola aluminium dan panaskan cincin baja bersamanya. Apakah bola masih tersangkut? Bandingkan dengan bola baja dan jelaskan.',
    ],
  },

  learn: {
    background: {
      en: [
        'When a solid is heated, its particles vibrate more strongly and push each other slightly further apart, so the whole object grows a little in every direction. When it cools, the particles settle closer together and the object shrinks back. This is thermal expansion. The effect is small, far too small to see on a rail or a bridge with the naked eye, but the forces involved are enormous if the object is prevented from expanding.',
        'For a change in temperature ΔT, the change in length of a bar of original length L is ΔL = α·L·ΔT. The constant α is the linear expansion coefficient of the material, measured in "per °C". Steel has α ≈ 12×10⁻⁶ /°C, meaning each metre grows by 12 millionths of a metre (0.012 mm) for every degree. Aluminium (23×10⁻⁶ /°C) expands almost twice as much; the alloy invar (1.2×10⁻⁶ /°C) hardly expands at all. A 10 m steel rail heated by 100 °C grows by 12×10⁻⁶ × 10 × 100 = 0.012 m = 12 mm.',
        'The sim draws the rail\'s expansion 100 times larger than life so you can see it, but the gap you read is the real one. If the expansion is bigger than the gap left between the rail and its stop, the rail pushes against the stop and buckles. The ring-and-ball scene shows that a ball that just fits a ring at room temperature cannot pass once it has been heated, because its diameter is also a length that obeys ΔL = α·L·ΔT. Heating the ring as well widens the hole, and the ball passes again.',
        'A bimetal strip is two metals bonded together, here brass on one side and steel on the other. Heated by the same ΔT, the brass side grows more than the steel side, and the only way both layers can stay bonded is for the strip to curve toward the steel. The sim calculates the curvature as κ = 3(α_brass − α_steel)·ΔT / (2h), where h is the total thickness, and draws the bend to scale. Because the bending is much larger than the expansion itself, a bimetal strip is an excellent temperature switch: in the sim it switches the heater off when the tip has risen 4 mm.',
      ],
      id: [
        'Ketika zat padat dipanaskan, partikelnya bergetar lebih kuat dan saling mendorong sedikit lebih jauh, sehingga seluruh benda bertambah sedikit ke segala arah. Ketika didinginkan, partikel kembali merapat dan benda menyusut. Inilah pemuaian. Efeknya kecil, terlalu kecil untuk dilihat pada rel atau jembatan dengan mata telanjang, tetapi gayanya sangat besar jika benda dihalangi memuai.',
        'Untuk perubahan suhu ΔT, perubahan panjang batang berpanjang awal L adalah ΔL = α·L·ΔT. Tetapan α disebut koefisien muai panjang bahan, dengan satuan "per °C". Baja mempunyai α ≈ 12×10⁻⁶ /°C, artinya tiap meter bertambah 12 persejuta meter (0,012 mm) untuk setiap derajat. Aluminium (23×10⁻⁶ /°C) memuai hampir dua kali lebih banyak; paduan invar (1,2×10⁻⁶ /°C) hampir tidak memuai. Rel baja 10 m yang dipanaskan 100 °C bertambah 12×10⁻⁶ × 10 × 100 = 0,012 m = 12 mm.',
        'Simulasi menggambar pemuaian rel 100 kali lebih besar dari aslinya agar terlihat, tetapi celah yang kamu baca adalah nilai sebenarnya. Jika pemuaian lebih besar daripada celah antara rel dan penahannya, rel mendorong penahan dan melengkung. Adegan cincin dan bola menunjukkan bahwa bola yang pas dengan cincin pada suhu kamar tidak bisa lewat setelah dipanaskan, karena diameternya juga sebuah panjang yang mengikuti ΔL = α·L·ΔT. Memanaskan cincin juga melebarkan lubangnya, dan bola lolos lagi.',
        'Keping bimetal adalah dua logam yang dilekatkan, di sini kuningan di satu sisi dan baja di sisi lain. Dipanaskan dengan ΔT yang sama, sisi kuningan memanjang lebih banyak daripada sisi baja, dan satu-satunya cara kedua lapisan tetap melekat adalah keping melengkung ke arah baja. Simulasi menghitung kelengkungan sebagai κ = 3(α_kuningan − α_baja)·ΔT / (2h), dengan h tebal total, dan menggambar lengkungan sesuai skala. Karena lengkungannya jauh lebih besar daripada pemuaian itu sendiri, keping bimetal menjadi sakelar suhu yang sangat baik: di simulasi, keping mematikan pemanas saat ujungnya naik 4 mm.',
      ],
    },
    figure: {
      caption: {
        en: 'Top: a rail of length L anchored at the left grows by ΔL = α·L·ΔT when heated; the gap must be wider than ΔL. Bottom: a bimetal strip at 20 °C is straight; when heated the brass layer lengthens more than the steel layer, so the strip bends toward the steel and can open a contact.',
        id: 'Atas: rel sepanjang L yang terpasang di kiri bertambah ΔL = α·L·ΔT saat dipanaskan; celah harus lebih lebar daripada ΔL. Bawah: keping bimetal pada 20 °C lurus; ketika dipanaskan lapisan kuningan memanjang lebih banyak daripada baja, sehingga keping melengkung ke arah baja dan dapat membuka kontak.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Rail expansion and a bending bimetal strip', 'Pemuaian rel dan keping bimetal yang melengkung')}">
  <style>text{font:10px system-ui,sans-serif;fill:currentColor}.t{font:11px system-ui,sans-serif;fill:currentColor}.k{font:11px ui-monospace,monospace;fill:currentColor}</style>
  <defs><marker id="ar" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7 z" fill="#ef4444"/></marker></defs>
  <text x="14" y="18" class="t">${L('Rail at 20 °C and when hot (ΔL exaggerated)', 'Rel pada 20 °C dan ketika panas (ΔL dibesarkan)')}</text>
  <rect x="14" y="26" width="10" height="60" fill="currentColor" opacity=".5"/>
  <rect x="326" y="26" width="10" height="60" fill="currentColor" opacity=".5"/>
  <rect x="24" y="32" width="220" height="14" fill="#94a3b8"/>
  <text x="130" y="60" text-anchor="middle">L (20 °C)</text>
  <line x1="244" y1="28" x2="244" y2="92" stroke="#fbbf24" stroke-dasharray="3 2"/>
  <rect x="24" y="72" width="220" height="14" fill="#94a3b8"/>
  <rect x="244" y="72" width="60" height="14" fill="#ef4444" opacity=".85"/>
  <line x1="244" y1="100" x2="304" y2="100" stroke="#ef4444" stroke-width="2" marker-end="url(#ar)"/>
  <text x="256" y="112" fill="#ef4444">ΔL = α·L·ΔT</text>
  <text x="310" y="60" text-anchor="middle">${L('gap', 'celah')}</text>
  <text x="14" y="138" class="t">${L('Bimetal strip: brass (yellow) + steel (grey)', 'Keping bimetal: kuningan (kuning) + baja (abu-abu)')}</text>
  <rect x="14" y="146" width="12" height="80" fill="currentColor" opacity=".5"/>
  <rect x="26" y="176" width="150" height="7" fill="#94a3b8"/>
  <rect x="26" y="183" width="150" height="7" fill="#eab308"/>
  <text x="100" y="206" text-anchor="middle">20 °C</text>
  <rect x="190" y="146" width="12" height="80" fill="currentColor" opacity=".5"/>
  <path d="M202 176 Q 280 176 346 148 L 348 155 Q 282 183 202 183 Z" fill="#94a3b8"/>
  <path d="M202 183 Q 282 183 348 155 L 350 162 Q 284 190 202 190 Z" fill="#eab308"/>
  <line x1="202" y1="190" x2="350" y2="190" stroke="#fbbf24" stroke-dasharray="3 2"/>
  <line x1="356" y1="190" x2="356" y2="160" stroke="#ef4444" stroke-width="2" marker-end="url(#ar)"/>
  <text x="300" y="206" text-anchor="middle">${L('hot: bends toward steel', 'panas: melengkung ke baja')}</text>
  <text x="14" y="232" class="k">${L('steel α = 12×10⁻⁶ /°C   brass α = 19×10⁻⁶ /°C', 'baja α = 12×10⁻⁶ /°C   kuningan α = 19×10⁻⁶ /°C')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Solids expand when heated and contract when cooled; the change is small but the forces can be huge.',
        'ΔL = α·L·ΔT: the change in length is proportional to the original length and to the temperature change.',
        'α is a property of the material: aluminium 23, brass 19, copper 17, steel 12, glass 9, invar 1.2 (all ×10⁻⁶ /°C).',
        'Diameters expand too, which is why a heated ball no longer fits through a ring that is still cold.',
        'Two metals with different α bonded together bend when heated: the bimetal strip, used as a thermostat switch.',
        'Engineers leave expansion gaps in rails, bridges and pipes so that expansion does not cause buckling.',
      ],
      id: [
        'Zat padat memuai ketika dipanaskan dan menyusut ketika didinginkan; perubahannya kecil tetapi gayanya bisa sangat besar.',
        'ΔL = α·L·ΔT: perubahan panjang sebanding dengan panjang awal dan dengan perubahan suhu.',
        'α adalah sifat bahan: aluminium 23, kuningan 19, tembaga 17, baja 12, kaca 9, invar 1,2 (semuanya ×10⁻⁶ /°C).',
        'Diameter juga memuai, sehingga bola yang dipanaskan tidak lagi muat melewati cincin yang masih dingin.',
        'Dua logam dengan α berbeda yang dilekatkan akan melengkung ketika dipanaskan: keping bimetal, dipakai sebagai sakelar termostat.',
        'Insinyur menyisakan celah pemuaian pada rel, jembatan dan pipa agar pemuaian tidak menyebabkan lengkungan.',
      ],
    },
    vocabulary: {
      en: [
        ['Thermal expansion', 'The increase in size of an object when its temperature rises.'],
        ['Linear expansion coefficient (α)', 'The fraction by which a length grows for each 1 °C rise, in /°C; about 12×10⁻⁶ /°C for steel.'],
        ['ΔT', 'The change in temperature, final minus initial, in °C; negative when cooling.'],
        ['Expansion gap', 'A deliberate space left between rails, bridge sections or tiles so they can expand freely.'],
        ['Bimetal strip', 'Two bonded metals with different α that bend when heated; the heart of simple thermostats.'],
        ['Invar', 'An iron-nickel alloy with a very small α, used for precise instruments and measuring tapes.'],
      ],
      id: [
        ['Pemuaian', 'Bertambahnya ukuran benda ketika suhunya naik.'],
        ['Koefisien muai panjang (α)', 'Pecahan pertambahan panjang untuk tiap kenaikan 1 °C, dalam /°C; sekitar 12×10⁻⁶ /°C untuk baja.'],
        ['ΔT', 'Perubahan suhu, akhir dikurangi awal, dalam °C; negatif jika mendingin.'],
        ['Celah pemuaian', 'Ruang yang sengaja disisakan antara rel, bagian jembatan atau ubin agar bisa memuai dengan bebas.'],
        ['Keping bimetal', 'Dua logam berbeda α yang dilekatkan dan melengkung saat dipanaskan; inti dari termostat sederhana.'],
        ['Invar', 'Paduan besi-nikel dengan α sangat kecil, dipakai untuk alat presisi dan pita ukur.'],
      ],
    },
    misconceptions: {
      en: [
        ['Only the length of a bar changes; its width and holes stay the same.', 'Every dimension grows by the same fraction α·ΔT. A hole in a heated ring gets bigger, not smaller, which is why heating the ring lets the ball pass.'],
        ['The particles themselves get bigger when heated.', 'The particles stay the same size; they vibrate more and their average spacing increases, so the object as a whole grows.'],
        ['A small expansion means a small force, so a blocked rail just stops expanding.', 'If the rail cannot expand it pushes with enormous force, enough to bend steel rails sideways in a heat wave.'],
        ['A bimetal strip bends because one metal melts or softens.', 'Both metals stay solid. The strip bends only because one side lengthens more than the other and the two are glued together.'],
      ],
      id: [
        ['Hanya panjang batang yang berubah; lebar dan lubangnya tetap.', 'Setiap dimensi bertambah dengan pecahan yang sama, α·ΔT. Lubang pada cincin yang dipanaskan menjadi lebih besar, bukan lebih kecil, itulah sebabnya memanaskan cincin membuat bola lolos.'],
        ['Partikel itu sendiri membesar ketika dipanaskan.', 'Ukuran partikel tetap; partikel bergetar lebih kuat dan jarak rata-ratanya bertambah, sehingga benda secara keseluruhan membesar.'],
        ['Pemuaian kecil berarti gayanya kecil, jadi rel yang terhalang hanya berhenti memuai.', 'Jika rel tidak bisa memuai, rel mendorong dengan gaya sangat besar, cukup untuk melengkungkan rel baja ke samping saat gelombang panas.'],
        ['Keping bimetal melengkung karena salah satu logam meleleh atau melunak.', 'Kedua logam tetap padat. Keping melengkung hanya karena satu sisi memanjang lebih banyak daripada sisi lain dan keduanya melekat.'],
      ],
    },
    realWorld: {
      en: [
        'Railway tracks and bridges have expansion joints; on very hot days rails without enough room have buckled and derailed trains.',
        'Bimetal strips switch irons, kettles, car indicator flashers and old room thermostats on and off.',
        'A tight metal lid loosens under hot water because the lid expands more than the glass jar.',
        'Power lines sag more in summer than in winter because the long cables lengthen by many centimetres.',
        'Dentists use filling materials whose α matches teeth so the filling does not loosen with hot and cold drinks.',
      ],
      id: [
        'Rel kereta dan jembatan mempunyai sambungan pemuaian; pada hari yang sangat panas rel tanpa cukup ruang pernah melengkung dan menggelincirkan kereta.',
        'Keping bimetal menghidupkan dan mematikan setrika, ketel listrik, lampu sein mobil lama dan termostat ruangan lama.',
        'Tutup logam yang seret menjadi longgar di bawah air panas karena tutupnya memuai lebih banyak daripada botol kacanya.',
        'Kabel listrik lebih kendur di musim panas daripada musim dingin karena kabel panjang memanjang beberapa sentimeter.',
        'Dokter gigi memakai bahan tambal yang α-nya mirip gigi agar tambalan tidak longgar karena minuman panas dan dingin.',
      ],
    },
    questions: {
      en: [
        { q: 'A 10 m steel rail (α = 12×10⁻⁶ /°C) warms from 20 °C to 60 °C. How much longer does it get?', a: 'ΔL = α·L·ΔT = 12×10⁻⁶ × 10 m × 40 °C = 4.8×10⁻³ m = 4.8 mm.' },
        { q: 'The same temperature rise is applied to a 10 m aluminium rail (α = 23×10⁻⁶ /°C). Compare the two expansions.', a: 'ΔL = 23×10⁻⁶ × 10 × 40 = 9.2 mm, almost twice as much, because α is almost twice as big.' },
        { q: 'A 30.00 mm steel ball just fits a 30.02 mm ring. By how much must its temperature rise before it gets stuck?', a: 'It needs ΔD = 0.02 mm: ΔT = ΔD / (α·D) = 0.02 / (12×10⁻⁶ × 30) ≈ 56 °C, so about 76 °C.' },
        { q: 'A bimetal strip is cooled below room temperature. Which way does it bend?', a: 'The brass side shrinks more than the steel side, so the strip bends the other way, toward the brass.' },
      ],
      id: [
        { q: 'Rel baja 10 m (α = 12×10⁻⁶ /°C) menghangat dari 20 °C ke 60 °C. Berapa pertambahan panjangnya?', a: 'ΔL = α·L·ΔT = 12×10⁻⁶ × 10 m × 40 °C = 4,8×10⁻³ m = 4,8 mm.' },
        { q: 'Kenaikan suhu yang sama diberikan pada rel aluminium 10 m (α = 23×10⁻⁶ /°C). Bandingkan kedua pemuaiannya.', a: 'ΔL = 23×10⁻⁶ × 10 × 40 = 9,2 mm, hampir dua kali lipat, karena α-nya hampir dua kali lebih besar.' },
        { q: 'Bola baja 30,00 mm pas dengan cincin 30,02 mm. Berapa kenaikan suhu yang membuatnya tersangkut?', a: 'Dibutuhkan ΔD = 0,02 mm: ΔT = ΔD / (α·D) = 0,02 / (12×10⁻⁶ × 30) ≈ 56 °C, jadi sekitar 76 °C.' },
        { q: 'Keping bimetal didinginkan di bawah suhu kamar. Ke arah mana keping melengkung?', a: 'Sisi kuningan menyusut lebih banyak daripada sisi baja, sehingga keping melengkung ke arah sebaliknya, ke arah kuningan.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Take a rail of 20 m at 120 °C with a gap of 60 mm. By how much has the unknown metal grown?', options: [
          { text: '26 mm', why: 'That is the gap that is left. The growth is what is missing from 60 mm.' },
          { text: '34 mm', why: 'Yes. 60 − 26 = 34 mm, or 1.7 mm for each metre.', right: true },
          { text: '17 mm', why: 'That is the growth of a 10 m rail.' },
        ] },
        { q: 'A metal ring is heated evenly. What happens to the hole?', options: [
          { text: 'It gets smaller, because the metal expands inwards.', why: 'Test it in the sim: with a hot ring, the ball that was stuck passes again.' },
          { text: 'It gets larger.', why: 'Yes. Every length grows by the same fraction, also the edge of the hole.', right: true },
          { text: 'It stays the same.', why: 'Then heating the ring would not help the ball.' },
        ] },
        { q: 'The metal lid of a jam jar is stuck. You hold it under hot water for a short time. Why does it then open more easily?', options: [
          { text: 'The metal expands more than the glass, and it warms up first.', why: 'Yes. The lid becomes a little wider than the rim.', right: true },
          { text: 'The glass shrinks when it gets warm.', why: 'Glass expands too, only less.' },
          { text: 'Hot metal becomes soft.', why: 'Hot water is far too cool for that.' },
        ] },
      ],
      id: [
        { q: 'Gunakan rel 20 m pada 120 °C dengan celah 60 mm. Berapa pertambahan panjang logam tak dikenal itu?', options: [
          { text: '26 mm', why: 'Itu celah yang tersisa. Pertambahan panjangnya adalah selisihnya dari 60 mm.' },
          { text: '34 mm', why: 'Benar. 60 − 26 = 34 mm, atau 1,7 mm untuk setiap meter.', right: true },
          { text: '17 mm', why: 'Itu pertambahan panjang rel 10 m.' },
        ] },
        { q: 'Cincin logam dipanaskan merata. Apa yang terjadi pada lubangnya?', options: [
          { text: 'Mengecil, karena logam memuai ke dalam.', why: 'Uji di simulasi: dengan cincin panas, bola yang tersangkut lolos lagi.' },
          { text: 'Membesar.', why: 'Benar. Setiap panjang bertambah dengan bagian yang sama, juga tepi lubangnya.', right: true },
          { text: 'Tetap sama.', why: 'Kalau begitu memanaskan cincin tidak akan menolong bola.' },
        ] },
        { q: 'Tutup logam stoples selai macet. Kamu menyiramnya sebentar dengan air panas. Mengapa tutup itu lebih mudah dibuka?', options: [
          { text: 'Logam memuai lebih banyak daripada kaca, dan lebih dahulu menjadi hangat.', why: 'Benar. Tutupnya menjadi sedikit lebih lebar daripada bibir stoples.', right: true },
          { text: 'Kaca menyusut saat hangat.', why: 'Kaca juga memuai, hanya lebih sedikit.' },
          { text: 'Logam panas menjadi lunak.', why: 'Air panas jauh terlalu dingin untuk itu.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils find the three factors of expansion by measuring and use them to make a decision, such as the size of a gap.',
        time: '45 minutes',
        before: 'Show a photo of a gap in a bridge or an old railway line. Ask what it is for, and let pupils guess how wide it must be.',
        during: 'The sim gives the gap, not the growth: pupils have to subtract. Ask them to write the growth in a separate column on paper.',
        after: 'Compare the growth of one metre for 100 °C across the groups. This number is α. Then return to the bridge and calculate its gap.',
        answers: [
          'Steel, 10 m, gap 60 mm: 60.0, 54.0, 48.0 and 36.0 mm are left at 20, 70, 120 and 220 °C. The growth is 0, 6, 12 and 24 mm.',
          'At 120 °C: 6 mm for 5 m and 24 mm for 20 m. Steel grows 1.2 mm per metre for 100 °C.',
          'Unknown metal: 1.7 mm per metre for 100 °C. It is copper.',
          'Steel ball: stuck from 76 °C. With a hot ring it never gets stuck.',
          'Strip: the heater goes off at 173 °C. At 0 °C the tip is at −0.5 mm.',
          'Try this 1: 12 mm just closes, so 13 mm.',
          'Try this 2: 187 °C for steel, 107 °C for aluminium.',
          'Try this 3: yes, from 81 °C instead of 49 °C. Aluminium grows faster than the steel ring. A steel ball and ring grow by the same fraction.',
        ],
        listen: '“The hole closes, because metal expands in all directions.” Let pupils imagine the disc that was cut out of the hole: does it grow too?',
        oneDevice: 'Give each group one material. Read the gaps from the big screen, and put all results in one table on the board. The group with the unknown metal compares with the others.',
      },
      id: {
        goal: 'Siswa menemukan tiga faktor pemuaian lewat pengukuran dan memakainya untuk mengambil keputusan, misalnya ukuran celah.',
        time: '45 menit',
        before: 'Tunjukkan foto celah pada jembatan atau rel lama. Tanyakan gunanya, dan minta siswa menebak seberapa lebar seharusnya.',
        during: 'Simulasi memberikan celah, bukan pertambahan panjang: siswa harus mengurangkan. Minta mereka menulis pertambahan panjang di kolom tersendiri di kertas.',
        after: 'Bandingkan pertambahan panjang satu meter untuk 100 °C antar kelompok. Bilangan ini adalah α. Lalu kembali ke jembatan dan hitung celahnya.',
        answers: [
          'Baja, 10 m, celah 60 mm: tersisa 60,0; 54,0; 48,0; dan 36,0 mm pada 20, 70, 120, dan 220 °C. Pertambahan panjangnya 0, 6, 12, dan 24 mm.',
          'Pada 120 °C: 6 mm untuk 5 m dan 24 mm untuk 20 m. Baja bertambah 1,2 mm per meter untuk 100 °C.',
          'Logam tak dikenal: 1,7 mm per meter untuk 100 °C. Itu tembaga.',
          'Bola baja: tersangkut mulai 76 °C. Dengan cincin panas, bola tidak pernah tersangkut.',
          'Keping: pemanas mati pada 173 °C. Pada 0 °C ujungnya di −0,5 mm.',
          'Coba ini 1: 12 mm tepat tertutup, jadi 13 mm.',
          'Coba ini 2: 187 °C untuk baja, 107 °C untuk aluminium.',
          'Coba ini 3: ya, mulai 81 °C, bukan 49 °C. Aluminium memuai lebih cepat daripada cincin baja. Bola dan cincin baja memuai dengan bagian yang sama.',
        ],
        listen: '“Lubangnya menutup, karena logam memuai ke segala arah.” Minta siswa membayangkan keping yang dipotong dari lubang itu: apakah ia juga membesar?',
        oneDevice: 'Beri tiap kelompok satu bahan. Baca celahnya dari layar besar, dan kumpulkan semua hasil dalam satu tabel di papan. Kelompok dengan logam tak dikenal membandingkan dengan yang lain.',
      },
    },
  },
};
