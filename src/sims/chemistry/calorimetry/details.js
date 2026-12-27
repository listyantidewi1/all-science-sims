// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Measure a final temperature and calculate the heat that the water has taken in.',
      'Find the specific heat of a metal from an experiment and use it to name the metal.',
      'Explain why the cup can make the result wrong.',
    ],
    id: [
      'Mengukur suhu akhir dan menghitung kalor yang diserap air.',
      'Mencari kalor jenis logam dari percobaan dan memakainya untuk mengenali logam itu.',
      'Menjelaskan mengapa wadah bisa membuat hasilnya salah.',
    ],
  },
  tryThis: {
    en: [
      '100 g of each metal at 100 °C into 100 g of water at 20 °C: which one warms the water most?',
      'Hot oil or hot water: 100 g at 90 °C into 100 g at 20 °C. Which gives the warmer cup?',
      '200 g of iron at 100 °C: how warm do 50 g of water at 20 °C get, and how warm do 300 g get?',
    ],
    id: [
      '100 g setiap logam pada 100 °C ke 100 g air pada 20 °C: mana yang paling menghangatkan air?',
      'Minyak panas atau air panas: 100 g pada 90 °C ke 100 g pada 20 °C. Mana yang menghasilkan wadah lebih hangat?',
      '200 g besi pada 100 °C: sehangat apa 50 g air bersuhu 20 °C jadinya, dan sehangat apa jika 300 g?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'Put a hot object in contact with a cold one and energy flows from hot to cold as heat, until both reach the same temperature: thermal equilibrium. How much the temperature of an object changes for a given amount of heat depends on its mass and on its material. The rule is Q = m · c · ΔT, where Q is the heat in joules, m the mass in grams, ΔT the temperature change, and c the specific heat capacity: the energy needed to warm 1 g of the material by 1 °C. Water has an unusually large c (4.184 J/g·°C); iron (0.449) needs about nine times less energy for the same temperature rise.',
        'If the two objects are insulated from everything else, all the heat the hot object loses is gained by the cold one: m₁c₁(T₁ − T_f) = m₂c₂(T_f − T₂). Solving for the final temperature gives T_f = (m₁c₁T₁ + m₂c₂T₂) ÷ (m₁c₁ + m₂c₂). This is a weighted average of the two starting temperatures, where each object\'s weight is its heat capacity m·c. The object with the larger m·c "wins": the final temperature ends up closer to where it started.',
        'In the simulation you choose a hot sample and put it into cool water. A thermometer in the water shows how the temperature rises, first fast, then slowly, until sample and water are equally warm. You can measure the masses and the temperatures, but not the heat. That you calculate: the water has taken in 4.18 J for each gram and each °C. In a good foam cup the sample has given off just as much. Divide this heat by the mass of the metal and by the number of °C it has cooled, and you have its specific heat, a number that tells you which metal it is.',
        'The sim leaves out several things. No heat escapes to the room, and nothing sticks to the metal on its way into the cup. The foam cup takes in no heat at all; the glass beaker does, and if you forget this, your specific heat comes out too small. That is why real calorimeters have their own heat capacity written on them. How fast the temperature settles is only a rough estimate. Specific heat is treated as constant, although for real materials it changes slightly with temperature. Samples are never hotter than 100 °C, because a hotter metal would make the water around it boil.',
      ],
      id: [
        'Jika benda panas disentuhkan dengan benda dingin, energi mengalir dari yang panas ke yang dingin sebagai kalor, sampai keduanya mencapai suhu yang sama: kesetimbangan termal. Seberapa besar suhu benda berubah untuk sejumlah kalor tertentu bergantung pada massanya dan bahannya. Aturannya Q = m · c · ΔT, dengan Q kalor dalam joule, m massa dalam gram, ΔT perubahan suhu, dan c kalor jenis: energi yang diperlukan untuk memanaskan 1 g bahan sebesar 1 °C. Air memiliki c yang luar biasa besar (4,184 J/g·°C); besi (0,449) membutuhkan energi sekitar sembilan kali lebih sedikit untuk kenaikan suhu yang sama.',
        'Jika kedua benda terisolasi dari lingkungan, semua kalor yang dilepas benda panas diterima oleh benda dingin: m₁c₁(T₁ − T_f) = m₂c₂(T_f − T₂). Menyelesaikan untuk suhu akhir memberi T_f = (m₁c₁T₁ + m₂c₂T₂) ÷ (m₁c₁ + m₂c₂). Ini adalah rata-rata berbobot dari kedua suhu awal, dengan bobot tiap benda adalah kapasitas kalornya m·c. Benda dengan m·c lebih besar "menang": suhu akhir berakhir lebih dekat ke suhu awalnya.',
        'Di simulasi kamu memilih benda panas dan memasukkannya ke air dingin. Termometer di dalam air menunjukkan bagaimana suhunya naik, mula-mula cepat, lalu lambat, sampai benda dan air sama hangatnya. Kamu bisa mengukur massa dan suhu, tetapi tidak kalornya. Kalor itu kamu hitung: air telah menyerap 4,18 J untuk setiap gram dan setiap °C. Di gelas busa yang baik, benda itu melepas kalor yang sama banyaknya. Bagi kalor ini dengan massa logam dan dengan penurunan suhunya dalam °C, dan kamu mendapat kalor jenisnya, bilangan yang menunjukkan logam apa itu.',
        'Simulasi mengabaikan beberapa hal. Tidak ada kalor yang lolos ke ruangan, dan tidak ada yang menempel pada logam saat dipindahkan ke wadah. Gelas busa sama sekali tidak menyerap kalor; gelas kaca menyerap, dan jika kamu melupakannya, kalor jenis hitunganmu menjadi terlalu kecil. Itulah sebabnya kalorimeter sungguhan dilengkapi keterangan kapasitas kalornya sendiri. Cepatnya suhu menjadi tetap hanyalah perkiraan kasar. Kalor jenis dianggap tetap, padahal pada bahan nyata nilainya sedikit berubah terhadap suhu. Bendanya tidak pernah lebih panas dari 100 °C, karena logam yang lebih panas akan membuat air di sekitarnya mendidih.',
      ],
    },
    figure: {
      caption: {
        en: 'Heat flows from the hot iron into the cool water until both reach T_f. The heat lost equals the heat gained, but the iron\'s temperature falls far more than the water\'s rises because the water\'s m·c is about 19 times larger.',
        id: 'Kalor mengalir dari besi panas ke air dingin sampai keduanya mencapai T_f. Kalor yang dilepas sama dengan kalor yang diterima, tetapi suhu besi turun jauh lebih besar daripada kenaikan suhu air karena m·c air sekitar 19 kali lebih besar.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Heat flow between a hot block and cool water', 'Aliran kalor antara balok panas dan air dingin')}">
  <style>text{font:11px system-ui,sans-serif;fill:currentColor}.b{font-weight:700}.s{font-size:9.5px;opacity:.75}.m{fill:none;stroke:currentColor;stroke-width:1;opacity:.45}.g{fill:none;stroke-width:2.2}</style>
  <rect x="14" y="40" width="80" height="70" rx="6" fill="#ef4444" opacity=".25" stroke="#ef4444"/>
  <text x="54" y="60" text-anchor="middle" class="b" fill="#ef4444">${L('iron 100 g', 'besi 100 g')}</text>
  <text x="54" y="76" text-anchor="middle">c = ${L('0.449', '0,449')}</text>
  <text x="54" y="92" text-anchor="middle">100 °C → T_f</text>
  <rect x="150" y="40" width="80" height="70" rx="6" fill="#3b82f6" opacity=".25" stroke="#3b82f6"/>
  <text x="190" y="60" text-anchor="middle" class="b" fill="#3b82f6">${L('water 200 g', 'air 200 g')}</text>
  <text x="190" y="76" text-anchor="middle">c = ${L('4.184', '4,184')}</text>
  <text x="190" y="92" text-anchor="middle">20 °C → T_f</text>
  <path d="M98 75 L144 75" stroke="#f59e0b" stroke-width="4" fill="none" marker-end="url(#h)"/>
  <text x="121" y="66" text-anchor="middle" class="b" fill="#f59e0b">Q</text>
  <text x="122" y="130" text-anchor="middle" class="s">${L('Q lost = m₁c₁(T₁ − T_f)', 'Q lepas = m₁c₁(T₁ − T_f)')}</text>
  <text x="122" y="144" text-anchor="middle" class="s">${L('Q gained = m₂c₂(T_f − T₂)', 'Q terima = m₂c₂(T_f − T₂)')}</text>
  <text x="122" y="160" text-anchor="middle" class="b">T_f ≈ ${L('24.1', '24,1')} °C</text>
  <text x="122" y="174" text-anchor="middle" class="s">Q ≈ ${L('3,400', '3.400')} J</text>
  <line x1="262" y1="30" x2="262" y2="200" class="m"/>
  <line x1="262" y1="200" x2="350" y2="200" class="m"/>
  <text x="306" y="214" text-anchor="middle" class="s">${L('time', 'waktu')}</text>
  <text x="258" y="36" text-anchor="end" class="s">100</text>
  <text x="258" y="176" text-anchor="end" class="s">20</text>
  <text x="258" y="166" text-anchor="end" class="s" fill="#10b981">T_f</text>
  <line x1="262" y1="163" x2="350" y2="163" stroke="#10b981" stroke-width="1" stroke-dasharray="3 3"/>
  <path d="M262 34 C280 150 300 162 350 163" class="g" stroke="#ef4444"/>
  <path d="M262 174 C280 166 300 163 350 163" class="g" stroke="#3b82f6"/>
  <text x="306" y="22" text-anchor="middle" class="s">${L('temperature', 'suhu')}</text>
  <text x="180" y="232" text-anchor="middle" class="s">${L('T_f = (m₁c₁T₁ + m₂c₂T₂) ÷ (m₁c₁ + m₂c₂)', 'T_f = (m₁c₁T₁ + m₂c₂T₂) ÷ (m₁c₁ + m₂c₂)')}</text>
  <defs><marker id="h" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Heat is energy in transfer from a hotter object to a colder one; temperature measures how hot something is, not how much heat it holds.',
        'Q = m·c·ΔT: the heat needed to change a temperature grows with mass, specific heat and the size of the change.',
        'In an insulated system the heat lost by the hot object equals the heat gained by the cold one.',
        'The final temperature is a weighted average of the starting temperatures, weighted by each object\'s heat capacity m·c.',
        'Water\'s very large specific heat means it changes temperature slowly, which is why oceans moderate climate.',
      ],
      id: [
        'Kalor adalah energi yang berpindah dari benda yang lebih panas ke yang lebih dingin; suhu mengukur seberapa panas suatu benda, bukan berapa banyak kalor yang dikandungnya.',
        'Q = m·c·ΔT: kalor yang diperlukan untuk mengubah suhu bertambah dengan massa, kalor jenis, dan besar perubahannya.',
        'Dalam sistem terisolasi, kalor yang dilepas benda panas sama dengan kalor yang diterima benda dingin.',
        'Suhu akhir adalah rata-rata berbobot dari suhu-suhu awal, dengan bobot kapasitas kalor m·c tiap benda.',
        'Kalor jenis air yang sangat besar membuat suhunya berubah lambat; itulah sebabnya lautan menyejukkan iklim.',
      ],
    },
    vocabulary: {
      en: [
        ['Heat (Q)', 'Energy transferred because of a temperature difference, measured in joules.'],
        ['Temperature', 'A measure of how hot an object is, related to the average kinetic energy of its particles.'],
        ['Specific heat capacity (c)', 'Energy needed to raise 1 g of a substance by 1 °C, in J/g·°C.'],
        ['Heat capacity (m·c)', 'Energy needed to raise a whole object by 1 °C; also called thermal mass.'],
        ['Thermal equilibrium', 'The state in which two objects in contact have the same temperature and no net heat flows.'],
        ['Calorimeter', 'An insulated container used to measure heat exchange from temperature changes.'],
        ['Conservation of energy', 'Energy is never created or destroyed; here, heat lost equals heat gained.'],
      ],
      id: [
        ['Kalor (Q)', 'Energi yang berpindah karena perbedaan suhu, diukur dalam joule.'],
        ['Suhu', 'Ukuran seberapa panas suatu benda, terkait energi kinetik rata-rata partikelnya.'],
        ['Kalor jenis (c)', 'Energi yang diperlukan untuk menaikkan suhu 1 g zat sebesar 1 °C, dalam J/g·°C.'],
        ['Kapasitas kalor (m·c)', 'Energi yang diperlukan untuk menaikkan suhu seluruh benda sebesar 1 °C; disebut juga massa termal.'],
        ['Kesetimbangan termal', 'Keadaan ketika dua benda yang bersentuhan bersuhu sama dan tidak ada lagi kalor yang mengalir bersih.'],
        ['Kalorimeter', 'Wadah terisolasi untuk mengukur pertukaran kalor dari perubahan suhu.'],
        ['Kekekalan energi', 'Energi tidak pernah diciptakan atau dimusnahkan; di sini, kalor yang dilepas sama dengan kalor yang diterima.'],
      ],
    },
    misconceptions: {
      en: [
        ['The final temperature is halfway between the two starting temperatures.', 'Only if both objects have the same heat capacity m·c. 200 g of iron at 100 °C warm 100 g of water only from 20 °C to about 34 °C, because the water\'s m·c is almost five times as large.'],
        ['Heat and temperature are the same thing.', 'Heat is energy that moves between objects (joules); temperature describes how hot an object is (°C). A bathtub of warm water gives off far more heat while it cools than a red-hot pin, even though the pin has the higher temperature.'],
        ['The hot object loses more heat than the cold object gains, because it cools by more degrees.', 'In an insulated system the two amounts of heat are exactly equal. The hot object changes by more degrees only because its m·c is smaller, so the same joules shift its temperature further.'],
        ['Metals have a high specific heat because they heat up fast.', 'The opposite: metals heat up fast precisely because their specific heat is low, so a little energy raises their temperature a lot. Water heats up slowly because its c is high.'],
      ],
      id: [
        ['Suhu akhir berada tepat di tengah antara kedua suhu awal.', 'Hanya jika kedua benda memiliki kapasitas kalor m·c yang sama. 200 g besi 100 °C hanya menghangatkan 100 g air dari 20 °C menjadi sekitar 34 °C, karena m·c air hampir lima kali lebih besar.'],
        ['Kalor dan suhu adalah hal yang sama.', 'Kalor adalah energi yang berpindah antarbenda (joule); suhu menggambarkan seberapa panas benda (°C). Satu bak mandi air hangat melepas kalor jauh lebih banyak saat mendingin daripada jarum membara, walaupun suhu jarum lebih tinggi.'],
        ['Benda panas melepas kalor lebih banyak daripada yang diterima benda dingin, karena suhunya turun lebih banyak derajat.', 'Dalam sistem terisolasi kedua jumlah kalor itu tepat sama. Suhu benda panas berubah lebih banyak derajat hanya karena m·c-nya lebih kecil, sehingga joule yang sama menggeser suhunya lebih jauh.'],
        ['Logam punya kalor jenis tinggi karena cepat panas.', 'Justru sebaliknya: logam cepat panas karena kalor jenisnya rendah, sehingga sedikit energi sudah menaikkan suhunya banyak. Air lambat panas karena c-nya tinggi.'],
      ],
    },
    realWorld: {
      en: [
        'Coastal cities have milder summers and winters than inland ones because the sea, with its huge heat capacity, warms and cools slowly.',
        'Car engines are cooled with water-based coolant because each kilogram of water can carry away far more heat per degree than oil or air.',
        'A metal spoon left in hot soup becomes too hot to touch in seconds, while the ceramic bowl stays comfortable: the spoon has a low specific heat and conducts well.',
        'The Calorie values printed on food packets are measured in bomb calorimeters: the food is burned and the temperature rise of a known mass of water gives the energy released.',
      ],
      id: [
        'Kota pesisir mengalami musim panas dan musim dingin yang lebih lunak daripada kota pedalaman karena laut, dengan kapasitas kalornya yang sangat besar, memanas dan mendingin dengan lambat.',
        'Mesin mobil didinginkan dengan cairan pendingin berbasis air karena tiap kilogram air dapat membawa kalor jauh lebih banyak per derajat dibanding minyak atau udara.',
        'Sendok logam yang ditinggalkan dalam sup panas menjadi terlalu panas untuk disentuh dalam hitungan detik, sementara mangkuk keramiknya tetap nyaman: sendok memiliki kalor jenis rendah dan menghantarkan kalor dengan baik.',
        'Nilai kalori pada kemasan makanan diukur dengan kalorimeter bom: makanan dibakar dan kenaikan suhu sejumlah air yang massanya diketahui menunjukkan energi yang dilepaskan.',
      ],
    },
    questions: {
      en: [
        { q: '100 g of iron at 100 °C goes into 200 g of water at 20 °C. Calculate the final temperature and the heat exchanged.', a: 'm₁c₁ = 100 × 0.449 = 44.9 J/°C; m₂c₂ = 200 × 4.184 = 836.8 J/°C. T_f = (44.9 × 100 + 836.8 × 20) ÷ (44.9 + 836.8) = 21,226 ÷ 881.7 ≈ 24.1 °C. Heat lost by the iron: 44.9 × (100 − 24.07) ≈ 3,410 J, the same as the heat gained by the water: 836.8 × 4.07 ≈ 3,410 J.' },
        { q: 'Equal masses of water at 20 °C and cooking oil (c = 2.0) at 80 °C are stirred together. Is the final temperature 50 °C? Calculate it.', a: 'No. The masses cancel, so T_f = (4.184 × 20 + 2.0 × 80) ÷ (4.184 + 2.0) = 243.7 ÷ 6.184 ≈ 39.4 °C. Water has the larger specific heat, so the result is pulled toward water\'s starting temperature.' },
        { q: 'A 100 g block of copper (c = 0.385) and a 100 g block of aluminium (c = 0.897), both at 100 °C, are dropped into identical cups of cold water. Which cup ends up warmer, and why?', a: 'The aluminium cup. For the same mass and the same temperature drop, aluminium gives off about 0.897 ÷ 0.385 ≈ 2.3 times as much heat, because each gram stores more energy per degree. More heat delivered to the same water means a higher final temperature.' },
      ],
      id: [
        { q: '100 g besi 100 °C dimasukkan ke 200 g air 20 °C. Hitung suhu akhir dan kalor yang dipertukarkan.', a: 'm₁c₁ = 100 × 0,449 = 44,9 J/°C; m₂c₂ = 200 × 4,184 = 836,8 J/°C. T_f = (44,9 × 100 + 836,8 × 20) ÷ (44,9 + 836,8) = 21.226 ÷ 881,7 ≈ 24,1 °C. Kalor yang dilepas besi: 44,9 × (100 − 24,07) ≈ 3.410 J, sama dengan kalor yang diterima air: 836,8 × 4,07 ≈ 3.410 J.' },
        { q: 'Air 20 °C dan minyak goreng (c = 2,0) 80 °C dengan massa sama diaduk bersama. Apakah suhu akhirnya 50 °C? Hitunglah.', a: 'Tidak. Massanya saling meniadakan, sehingga T_f = (4,184 × 20 + 2,0 × 80) ÷ (4,184 + 2,0) = 243,7 ÷ 6,184 ≈ 39,4 °C. Kalor jenis air lebih besar, sehingga hasilnya tertarik ke arah suhu awal air.' },
        { q: 'Balok tembaga 100 g (c = 0,385) dan balok aluminium 100 g (c = 0,897), keduanya 100 °C, dimasukkan ke dua cangkir air dingin yang identik. Cangkir mana yang berakhir lebih hangat, dan mengapa?', a: 'Cangkir aluminium. Untuk massa dan penurunan suhu yang sama, aluminium melepas kalor sekitar 0,897 ÷ 0,385 ≈ 2,3 kali lebih banyak, karena tiap gramnya menyimpan lebih banyak energi per derajat. Kalor lebih banyak ke air yang sama berarti suhu akhir lebih tinggi.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Put 200 g of metal X at 100 °C into 100 g of water at 20 °C in the foam cup. Which metal is it?', options: [
          { text: 'Copper, 0.39 J for each gram and °C', why: 'Copper would warm the water to 32.4 °C.' },
          { text: 'Tin, 0.23 J for each gram and °C', why: 'Yes. The water takes in 4.18 × 100 × 7.8 = 3260 J, and 200 g of metal cool by 72.2 °C.', right: true },
          { text: 'Lead, 0.13 J for each gram and °C', why: 'Lead would warm the water only to 24.7 °C.' },
        ] },
        { q: '100 g of hot water at 100 °C and 100 g at 20 °C end at 60 °C. Why does the same mass of iron give a much cooler cup?', options: [
          { text: 'Iron keeps its heat inside', why: 'At the end the iron is just as cool as the water.' },
          { text: 'Some heat gets lost in the metal', why: 'No heat is lost: what the iron gives off, the water takes in.' },
          { text: 'Each gram of iron gives off far less heat for each °C', why: 'Yes. 0.45 J instead of 4.18 J.', right: true },
        ] },
        { q: 'A hot-water bottle keeps a bed warm for hours. Would 1 kg of hot sand (0.8 J for each gram and °C) work as well as 1 kg of water at the same temperature?', options: [
          { text: 'No, it gives off only about a fifth of the heat', why: 'Yes. 0.8 ÷ 4.18 is about 0.19.', right: true },
          { text: 'Yes, same mass and same temperature mean the same heat', why: 'The material counts too.' },
          { text: 'It works better, because sand gets hot more easily', why: 'It gets hot easily because it takes in little heat, so it has little to give.' },
        ] },
      ],
      id: [
        { q: 'Masukkan 200 g logam X pada 100 °C ke 100 g air 20 °C di gelas busa. Logam apakah itu?', options: [
          { text: 'Tembaga, 0,39 J untuk setiap gram dan °C', why: 'Tembaga akan menghangatkan air menjadi 32,4 °C.' },
          { text: 'Timah, 0,23 J untuk setiap gram dan °C', why: 'Benar. Air menyerap 4,18 × 100 × 7,8 = 3260 J, dan 200 g logam turun 72,2 °C.', right: true },
          { text: 'Timbal, 0,13 J untuk setiap gram dan °C', why: 'Timbal hanya menghangatkan air menjadi 24,7 °C.' },
        ] },
        { q: '100 g air panas 100 °C dan 100 g air 20 °C berakhir pada 60 °C. Mengapa besi dengan massa sama menghasilkan wadah yang jauh lebih dingin?', options: [
          { text: 'Besi menyimpan kalornya di dalam', why: 'Pada akhirnya besi sama dinginnya dengan air.' },
          { text: 'Sebagian kalor hilang di dalam logam', why: 'Tidak ada kalor yang hilang: yang dilepas besi diserap air.' },
          { text: 'Setiap gram besi melepas kalor jauh lebih sedikit untuk setiap °C', why: 'Benar. 0,45 J, bukan 4,18 J.', right: true },
        ] },
        { q: 'Botol air panas menghangatkan tempat tidur berjam-jam. Apakah 1 kg pasir panas (0,8 J untuk setiap gram dan °C) sama baiknya dengan 1 kg air bersuhu sama?', options: [
          { text: 'Tidak, pasir hanya melepas sekitar seperlima kalornya', why: 'Benar. 0,8 ÷ 4,18 sekitar 0,19.', right: true },
          { text: 'Ya, massa dan suhu sama berarti kalornya sama', why: 'Bahannya juga berpengaruh.' },
          { text: 'Lebih baik, karena pasir lebih mudah panas', why: 'Pasir mudah panas karena hanya menyerap sedikit kalor, jadi yang dilepas juga sedikit.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils find a specific heat from masses and temperatures alone.',
        time: '60 minutes',
        before: 'Ask for guesses: equal amounts of boiling water and tap water, then a boiling-hot piece of iron in tap water. Write the guesses on the board.',
        during: 'The most common error is one temperature change for both. Let pupils draw two arrows: how far the water has risen and how far the metal has fallen.',
        after: 'Discuss what a real class would get wrong: drops of hot water on the metal, slow transfer, no lid. Decide for each whether the result becomes too large or too small.',
        answers: [
          'Hot water: 60.0 °C with 100 g, 73.3 °C with 200 g.',
          '200 g of metal at 100 °C into 100 g of water at 20 °C (foam cup): aluminium 44.0 °C, iron 34.1 °C, copper 32.4 °C, lead 24.7 °C, X 27.8 °C.',
          'Iron: 4.18 × 100 × 14.1 = 5900 J; 5900 ÷ (200 × 65.9) = 0.45 J for each gram and °C.',
          'X: 0.23, tin.',
          'Iron in the glass beaker: 32.1 °C, which seems to give only 0.37. The glass has taken in heat as well.',
          'Try this 1: aluminium, 34.1 °C.',
          'Try this 2: the water, 55.0 °C against 42.7 °C.',
          'Try this 3: 44.0 °C with 50 g, 25.3 °C with 300 g.',
        ],
        listen: '“The iron was at 100 °C, so it had a lot of heat.” Ask what else had 100 °C and warmed the water far more.',
        oneDevice: 'Before each film, every group writes its guess for the final temperature. The closest guess chooses the next sample.',
      },
      id: {
        goal: 'Siswa mencari kalor jenis hanya dari massa dan suhu.',
        time: '60 menit',
        before: 'Minta tebakan: air mendidih dan air keran sama banyak, lalu sepotong besi panas di air keran. Tulis tebakannya di papan tulis.',
        during: 'Kesalahan paling sering adalah memakai satu perubahan suhu untuk keduanya. Minta siswa menggambar dua panah: seberapa jauh air naik dan seberapa jauh logam turun.',
        after: 'Diskusikan kesalahan di kelas sungguhan: tetes air panas pada logam, pemindahan yang lambat, tanpa tutup. Putuskan untuk masing-masing apakah hasilnya terlalu besar atau terlalu kecil.',
        answers: [
          'Air panas: 60,0 °C dengan 100 g; 73,3 °C dengan 200 g.',
          '200 g logam 100 °C ke 100 g air 20 °C (gelas busa): aluminium 44,0 °C; besi 34,1 °C; tembaga 32,4 °C; timbal 24,7 °C; X 27,8 °C.',
          'Besi: 4,18 × 100 × 14,1 = 5900 J; 5900 ÷ (200 × 65,9) = 0,45 J untuk setiap gram dan °C.',
          'X: 0,23, timah.',
          'Besi di gelas kaca: 32,1 °C, seolah hanya 0,37. Kacanya juga menyerap kalor.',
          'Coba ini 1: aluminium, 34,1 °C.',
          'Coba ini 2: air, 55,0 °C dibanding 42,7 °C.',
          'Coba ini 3: 44,0 °C dengan 50 g; 25,3 °C dengan 300 g.',
        ],
        listen: '“Besinya 100 °C, jadi kalornya banyak.” Tanyakan apa lagi yang bersuhu 100 °C dan jauh lebih menghangatkan air.',
        oneDevice: 'Sebelum setiap film, tiap kelompok menulis tebakan suhu akhirnya. Tebakan terdekat memilih benda berikutnya.',
      },
    },
  },
};
