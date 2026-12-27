// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Describe how energy moves between kinetic and gravitational potential stores as a cart rolls.',
      'Show that the total energy stays the same when there is no friction.',
      'Explain where the energy goes when friction is switched on.',
    ],
    id: [
      'Menjelaskan bagaimana energi berpindah antara energi kinetik dan energi potensial gravitasi saat kereta meluncur.',
      'Menunjukkan bahwa energi total tetap sama ketika tidak ada gesekan.',
      'Menjelaskan ke mana energi pergi ketika gesekan dinyalakan.',
    ],
  },
  tryThis: {
    en: [
      'Start at 30 m without friction and make the hill 35 m high. How high does the cart climb on the hill?',
      'Set friction to 0.10 and start at 40 m. What is the highest hill that the cart still gets over?',
      'Set friction to 0.30 and start at 30 m. Where does the cart stop, and what does the energy bar look like then?',
    ],
    id: [
      'Mulai dari 30 m tanpa gesekan dan buat bukitnya setinggi 35 m. Setinggi apa kereta menaiki bukit itu?',
      'Atur gesekan 0,10 dan mulai dari 40 m. Bukit tertinggi mana yang masih bisa dilewati kereta?',
      'Atur gesekan 0,30 dan mulai dari 30 m. Di mana kereta berhenti, dan seperti apa batang energinya saat itu?',
    ],
  },

  // "Learn" section: the physics behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'Energy is a quantity that is never created or destroyed, only moved from one store to another. A cart high on a roller-coaster track has energy stored because of its height: gravitational potential energy, which equals mass × g × height, where g is about 9.8 N/kg. As the cart rolls down, gravity does work on it and that energy becomes kinetic energy, the energy of movement, which equals half × mass × speed². Rolling up a hill reverses the trade. At every moment the two stores add up to the same total, so the cart can never climb higher than the point it was released from.',
        'The simulation draws a track with a first dip at 5 m, a hill that you can raise or lower, a second dip at 0 m, and a far end at 45 m. A cart of 1 kg that is released from 30 m carries 1 × 9.8 × 30 = 294 J. The bar under the track stands for all of this energy. Its parts show how much belongs to movement, how much to height and how much has become heat. The parts change all the time, but the length of the bar does not. The sim works out the motion from the forces on the cart, so the balance of energy is a result, not an input.',
        'With friction a third store appears. Friction between the wheels and the track turns some energy of movement into thermal energy, which warms the track and the cart. The heat grows a little with every metre, and the cart climbs less high each time. In the end it stops, in or near one of the dips. The energy was not lost. It was spread into heat that cannot be gathered back to lift the cart.',
        'The sim simplifies a few things. The cart is a point that follows the track, so there is no air resistance and no energy in spinning wheels. The friction rule is simple: the friction force is the same part of the weight on slopes and on flat track, whereas real friction depends on how hard the track presses on the wheels. If a hill is higher than the energy allows, the cart turns around at the point where its kinetic energy reaches zero, exactly as a real cart would.',
      ],
      id: [
        'Energi adalah besaran yang tidak pernah diciptakan atau dimusnahkan, hanya dipindahkan dari satu bentuk ke bentuk lain. Kereta yang berada tinggi di lintasan roller coaster menyimpan energi karena ketinggiannya: energi potensial gravitasi, yang sama dengan massa × g × tinggi, dengan g sekitar 9,8 N/kg. Saat kereta meluncur turun, gravitasi melakukan kerja padanya dan energi itu berubah menjadi energi kinetik, energi gerak, yang sama dengan setengah × massa × kelajuan². Naik bukit membalik pertukaran itu. Setiap saat kedua bentuk energi berjumlah sama dengan total yang tetap, sehingga kereta tidak pernah bisa naik lebih tinggi daripada titik pelepasannya.',
        'Simulasi menggambar lintasan dengan lembah pertama setinggi 5 m, bukit yang bisa kamu naikkan atau turunkan, lembah kedua setinggi 0 m, dan ujung setinggi 45 m. Kereta 1 kg yang dilepas dari 30 m membawa 1 × 9,8 × 30 = 294 J. Batang di bawah lintasan mewakili seluruh energi ini. Bagian-bagiannya menunjukkan berapa yang berupa gerak, berapa yang berupa ketinggian, dan berapa yang sudah menjadi panas. Bagiannya terus berubah, tetapi panjang batangnya tidak. Simulasi menghitung geraknya dari gaya pada kereta, jadi keseimbangan energi adalah hasil, bukan masukan.',
        'Dengan gesekan muncul bentuk energi ketiga. Gesekan antara roda dan lintasan mengubah sebagian energi kinetik menjadi energi panas, yang menghangatkan lintasan dan kereta. Panasnya bertambah sedikit pada setiap meter, dan kereta naik makin rendah setiap kali. Akhirnya kereta berhenti, di dalam atau di dekat salah satu lembah. Energinya tidak hilang, melainkan menyebar menjadi panas yang tidak bisa dikumpulkan kembali untuk mengangkat kereta.',
        'Sim ini menyederhanakan beberapa hal. Kereta berupa titik yang mengikuti lintasan, jadi tidak ada hambatan udara dan tidak ada energi pada putaran roda. Aturan gesekannya sederhana: gaya gesek adalah bagian yang sama dari berat, di lereng maupun di bagian datar, sedangkan gesekan sungguhan bergantung pada seberapa kuat lintasan menekan roda. Jika sebuah bukit lebih tinggi daripada yang dimungkinkan energinya, kereta berbalik di titik tempat energi kinetiknya menjadi nol, persis seperti kereta sungguhan.',
      ],
    },
    figure: {
      caption: {
        en: 'The same cart at three places on a frictionless track. High up, nearly all its energy is potential; in the dip, most is kinetic; on the hill it is a mix. The two bars always add up to the same total, shown by the dashed line.',
        id: 'Kereta yang sama di tiga tempat pada lintasan tanpa gesekan. Di tempat tinggi, hampir semua energinya potensial; di lembah, sebagian besar kinetik; di bukit, campuran. Kedua batang selalu berjumlah sama, ditunjukkan garis putus-putus.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Energy bars for a cart at three points on a roller coaster', 'Batang energi kereta di tiga titik roller coaster')}">
  <style>text{font:11px system-ui,sans-serif;fill:currentColor}.tr{fill:none;stroke:currentColor;stroke-width:3;opacity:.7}.t{font-size:10px;opacity:.8}.d{stroke:#f59e0b;stroke-width:1.2;stroke-dasharray:4 3}.g{stroke:currentColor;stroke-width:.6;opacity:.2}</style>
  <line x1="20" y1="150" x2="340" y2="150" class="g"/>
  <path d="M40 40 C80 40 90 140 130 140 S180 70 210 80 S260 140 320 130" class="tr"/>
  <rect x="32" y="26" width="18" height="10" fill="#ef4444"/><circle cx="36" cy="38" r="2.5" fill="currentColor"/><circle cx="46" cy="38" r="2.5" fill="currentColor"/>
  <rect x="121" y="126" width="18" height="10" fill="#ef4444"/><circle cx="125" cy="138" r="2.5" fill="currentColor"/><circle cx="135" cy="138" r="2.5" fill="currentColor"/>
  <rect x="201" y="66" width="18" height="10" fill="#ef4444"/><circle cx="205" cy="78" r="2.5" fill="currentColor"/><circle cx="215" cy="78" r="2.5" fill="currentColor"/>
  <text x="56" y="34" class="t">${L('start, 30 m', 'awal, 30 m')}</text>
  <text x="140" y="150" class="t">${L('dip, 5 m', 'lembah, 5 m')}</text>
  <text x="224" y="74" class="t">${L('hill, 20 m', 'bukit, 20 m')}</text>
  <line x1="20" y1="166" x2="340" y2="166" class="d"/>
  <text x="300" y="162" class="t" fill="#f59e0b">${L('total 294 J', 'total 294 J')}</text>
  <rect x="34" y="166" width="12" height="60" fill="#10b981"/><rect x="50" y="226" width="12" height="0.5" fill="#3b82f6"/>
  <rect x="122" y="216" width="12" height="10" fill="#10b981"/><rect x="138" y="176" width="12" height="50" fill="#3b82f6"/>
  <rect x="202" y="186" width="12" height="40" fill="#10b981"/><rect x="218" y="206" width="12" height="20" fill="#3b82f6"/>
  <text x="34" y="236" class="t">PE 294 · KE 0</text>
  <text x="118" y="236" class="t">PE 49 · KE 245</text>
  <text x="198" y="236" class="t">PE 196 · KE 98</text>
  <text x="252" y="190" class="t" fill="#10b981">${L('potential = m·g·h', 'potensial = m·g·h')}</text>
  <text x="252" y="204" class="t" fill="#3b82f6">${L('kinetic = ½·m·v²', 'kinetik = ½·m·v²')}</text>
  <text x="252" y="218" class="t">${L('friction on: a thermal', 'gesekan nyala: batang')}</text>
  <text x="252" y="230" class="t">${L('bar grows, total stays', 'panas tumbuh, total tetap')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Gravitational potential energy depends on height: mass × g × height. Kinetic energy depends on speed: half × mass × speed².',
        'Without friction, potential and kinetic energy swap back and forth but their total never changes.',
        'The cart can never rise above its release height, because that would need more energy than it has.',
        'Doubling the start height doubles the energy and the kinetic energy at the bottom, but the speed only grows by about 1.4 times, because kinetic energy depends on speed squared.',
        'Friction converts kinetic energy into thermal energy; the total is still conserved, but the thermal part cannot be turned back into motion.',
      ],
      id: [
        'Energi potensial gravitasi bergantung pada tinggi: massa × g × tinggi. Energi kinetik bergantung pada kelajuan: setengah × massa × kelajuan².',
        'Tanpa gesekan, energi potensial dan kinetik saling bertukar, tetapi jumlahnya tidak pernah berubah.',
        'Kereta tidak pernah bisa naik melampaui tinggi pelepasannya, karena itu membutuhkan energi lebih banyak daripada yang dimilikinya.',
        'Menggandakan tinggi awal menggandakan energi dan energi kinetik di dasar, tetapi kelajuannya hanya bertambah sekitar 1,4 kali, karena energi kinetik bergantung pada kuadrat kelajuan.',
        'Gesekan mengubah energi kinetik menjadi energi panas; totalnya tetap kekal, tetapi bagian panas tidak bisa diubah kembali menjadi gerak.',
      ],
    },
    vocabulary: {
      en: [
        ['Energy', 'The capacity to make things happen; measured in joules (J). It can change form but the total amount is conserved.'],
        ['Gravitational potential energy', 'Energy stored by being high up, equal to mass × g × height.'],
        ['Kinetic energy', 'Energy of motion, equal to half × mass × speed squared.'],
        ['Thermal energy', 'Energy in the random motion of particles; friction turns movement energy into this form and warms things up.'],
        ['Conservation of energy', 'The rule that the total energy of a closed system stays the same, whatever changes of form happen.'],
        ['Friction', 'A force between surfaces that rub, which opposes motion and converts kinetic energy into heat.'],
        ['Joule (J)', 'The unit of energy; lifting a 1 kg mass by about 10 cm stores about 1 J.'],
      ],
      id: [
        ['Energi', 'Kemampuan untuk membuat sesuatu terjadi; diukur dalam joule (J). Bentuknya bisa berubah tetapi jumlah totalnya kekal.'],
        ['Energi potensial gravitasi', 'Energi yang tersimpan karena berada di tempat tinggi, sama dengan massa × g × tinggi.'],
        ['Energi kinetik', 'Energi gerak, sama dengan setengah × massa × kuadrat kelajuan.'],
        ['Energi panas', 'Energi dalam gerak acak partikel; gesekan mengubah energi gerak menjadi bentuk ini dan menghangatkan benda.'],
        ['Kekekalan energi', 'Aturan bahwa energi total suatu sistem tertutup tetap sama, apa pun perubahan bentuk yang terjadi.'],
        ['Gesekan', 'Gaya antara permukaan yang saling bergesek, yang melawan gerak dan mengubah energi kinetik menjadi panas.'],
        ['Joule (J)', 'Satuan energi; mengangkat massa 1 kg setinggi sekitar 10 cm menyimpan sekitar 1 J.'],
      ],
    },
    misconceptions: {
      en: [
        ['When friction slows the cart, its energy is used up and disappears.', 'The energy becomes thermal energy in the track and cart. The bar in the sim keeps its length; the heat part simply grows.'],
        ['Twice the height means twice the speed at the bottom.', 'Twice the height means twice the kinetic energy, but kinetic energy grows with speed squared, so the speed only increases by √2 ≈ 1.4 times. Check it in the second dip with a start at 15 m and at 30 m.'],
        ['A heavier cart would go faster down the same track.', 'Mass appears in both energy stores, so it cancels: the speed at any height is the same for any mass (without friction). The heavier cart has more energy, but needs more to reach the same speed.'],
        ['The cart has no energy at the bottom because it is at height zero.', 'At the bottom its potential energy is zero but its kinetic energy is largest; it is moving fastest there. The total is unchanged.'],
      ],
      id: [
        ['Saat gesekan memperlambat kereta, energinya habis dan hilang.', 'Energi itu berubah menjadi energi panas pada lintasan dan kereta. Panjang batang di sim tetap; hanya bagian panasnya yang membesar.'],
        ['Tinggi dua kali lipat berarti kelajuan di dasar dua kali lipat.', 'Tinggi dua kali lipat berarti energi kinetik dua kali lipat, tetapi energi kinetik bertambah dengan kuadrat kelajuan, jadi kelajuan hanya naik √2 ≈ 1,4 kali. Periksa di lembah kedua dengan mulai dari 15 m dan dari 30 m.'],
        ['Kereta yang lebih berat akan lebih cepat menuruni lintasan yang sama.', 'Massa muncul di kedua bentuk energi, sehingga saling meniadakan: kelajuan pada ketinggian mana pun sama untuk massa apa pun (tanpa gesekan). Kereta yang lebih berat punya energi lebih banyak, tetapi juga butuh lebih banyak untuk mencapai kelajuan yang sama.'],
        ['Kereta tidak punya energi di dasar karena tingginya nol.', 'Di dasar energi potensialnya nol tetapi energi kinetiknya terbesar; di sanalah ia bergerak paling cepat. Totalnya tidak berubah.'],
      ],
    },
    realWorld: {
      en: [
        'Real roller coasters are pulled up only the first hill; every later hill must be lower, and the ride ends with brakes turning the remaining motion into heat.',
        'A pendulum clock or a child\'s swing trades height for speed on every swing, and air resistance slowly drains the energy as heat unless it is topped up.',
        'Hydroelectric dams store water high up and let it fall through turbines, converting gravitational potential energy into electricity.',
        'Car brakes get hot because they convert the car\'s kinetic energy into thermal energy; hybrid cars recover part of it as electricity instead.',
      ],
      id: [
        'Roller coaster sungguhan hanya ditarik ke bukit pertama; setiap bukit berikutnya harus lebih rendah, dan wahana berakhir dengan rem yang mengubah sisa gerak menjadi panas.',
        'Jam bandul atau ayunan anak menukar tinggi dengan kelajuan pada setiap ayunan, dan hambatan udara perlahan menguras energinya menjadi panas kecuali ditambah lagi.',
        'Bendungan PLTA menyimpan air di tempat tinggi dan membiarkannya jatuh melalui turbin, mengubah energi potensial gravitasi menjadi listrik.',
        'Rem mobil menjadi panas karena mengubah energi kinetik mobil menjadi energi panas; mobil hibrida memulihkan sebagian darinya sebagai listrik.',
      ],
    },
    questions: {
      en: [
        { q: 'The cart (1 kg) is released from 20 m with friction off. How much kinetic energy does it have when it passes a point 5 m high, and roughly how fast is it going?', a: 'Total energy = 1 × 9.8 × 20 = 196 J. At 5 m the potential energy is 49 J, so the kinetic energy is 147 J. From half × 1 × v² = 147, v² = 294 and v ≈ 17 m/s.' },
        { q: 'You raise the middle hill to 35 m while the start is at 30 m. What does the cart do, and what would you have to change to get it over?', a: 'It climbs the hill, slows, and turns back before the top: at 30 m its kinetic energy would already be zero, so it cannot reach 35 m. Raise the start height above 35 m (or lower the hill) so that the total energy exceeds the potential energy needed at the top.' },
        { q: 'With friction 0.30 the cart (1 kg) released from 30 m stops in the first dip, which is 5 m high. About 245 J has become heat, not 294 J. Why, and has energy been destroyed?', a: 'The cart started with 294 J. At rest in the dip it has no kinetic energy but still 1 × 9.8 × 5 = 49 J of potential energy, so 294 − 49 = 245 J has become thermal energy. Nothing was destroyed: the three parts still total 294 J, but the thermal part now warms the track and wheels and cannot be collected to lift the cart again.' },
      ],
      id: [
        { q: 'Kereta (1 kg) dilepas dari 20 m dengan gesekan mati. Berapa energi kinetiknya saat melewati titik setinggi 5 m, dan kira-kira berapa kelajuannya?', a: 'Energi total = 1 × 9,8 × 20 = 196 J. Pada 5 m energi potensialnya 49 J, jadi energi kinetiknya 147 J. Dari setengah × 1 × v² = 147, v² = 294 dan v ≈ 17 m/s.' },
        { q: 'Kamu menaikkan bukit tengah ke 35 m sementara titik awal di 30 m. Apa yang dilakukan kereta, dan apa yang harus diubah agar ia bisa melewatinya?', a: 'Kereta menaiki bukit, melambat, dan berbalik sebelum puncak: pada 30 m energi kinetiknya sudah nol, sehingga tidak mungkin mencapai 35 m. Naikkan tinggi awal melebihi 35 m (atau rendahkan bukit) agar energi total melebihi energi potensial yang dibutuhkan di puncak.' },
        { q: 'Dengan gesekan 0,30 kereta (1 kg) yang dilepas dari 30 m berhenti di lembah pertama setinggi 5 m. Sekitar 245 J menjadi panas, bukan 294 J. Mengapa, dan apakah energi telah musnah?', a: 'Kereta mulai dengan 294 J. Saat diam di lembah ia tidak punya energi kinetik tetapi masih punya 1 × 9,8 × 5 = 49 J energi potensial, sehingga 294 − 49 = 245 J telah menjadi energi panas. Tidak ada yang musnah: ketiga bagian masih berjumlah 294 J, tetapi bagian panas kini menghangatkan lintasan dan roda dan tidak bisa dikumpulkan untuk mengangkat kereta lagi.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Start at 40 m without friction. The hill is 20 m high. How fast is the cart on top of the hill?', options: [
          { text: '0 m/s', why: 'The cart stops only at the height where it started, 40 m.' },
          { text: '19.8 m/s', why: 'Yes. The cart is 20 m below its start, and ½ v² = 9.8 × 20.', right: true },
          { text: '28.0 m/s', why: 'That is the speed at 0 m, 40 m below the start.' },
        ] },
        { q: 'A cart starts at 30 m and passes the second dip at 0 m. With friction it is slower there than without. What is true?', options: [
          { text: 'Part of the energy has disappeared.', why: 'Energy does not disappear. The track and the wheels have become warmer.' },
          { text: 'Part of the energy is still stored as height.', why: 'At 0 m there is no energy of height left.' },
          { text: 'Part of the energy has become heat.', why: 'Yes. Movement and heat together are as much as the energy at the start.', right: true },
        ] },
        { q: 'A cyclist rolls down a 5 m high hill without pedalling. Which hill gives twice the speed at the bottom, if there is no friction?', options: [
          { text: '10 m', why: 'That gives twice the energy, but only 1.4 times the speed.' },
          { text: '20 m', why: 'Yes. Twice the speed needs four times the energy, so four times the height.', right: true },
          { text: '25 m', why: 'That would be 5 times the height, for about 2.2 times the speed.' },
        ] },
      ],
      id: [
        { q: 'Mulai dari 40 m tanpa gesekan. Bukitnya setinggi 20 m. Berapa kelajuan kereta di puncak bukit?', options: [
          { text: '0 m/s', why: 'Kereta hanya berhenti pada ketinggian awalnya, 40 m.' },
          { text: '19,8 m/s', why: 'Benar. Kereta berada 20 m di bawah titik awal, dan ½ v² = 9,8 × 20.', right: true },
          { text: '28,0 m/s', why: 'Itu kelajuan di 0 m, 40 m di bawah titik awal.' },
        ] },
        { q: 'Kereta mulai dari 30 m dan melewati lembah kedua di 0 m. Dengan gesekan kelajuannya di sana lebih kecil daripada tanpa gesekan. Apa yang benar?', options: [
          { text: 'Sebagian energinya hilang.', why: 'Energi tidak hilang. Lintasan dan rodanya menjadi lebih hangat.' },
          { text: 'Sebagian energinya masih tersimpan sebagai ketinggian.', why: 'Di 0 m tidak ada lagi energi potensial.' },
          { text: 'Sebagian energinya menjadi panas.', why: 'Benar. Energi gerak dan panas bersama-sama sama dengan energi awal.', right: true },
        ] },
        { q: 'Seorang pesepeda meluncur turun dari bukit setinggi 5 m tanpa mengayuh. Bukit setinggi apa yang memberi kelajuan dua kali lipat di bawah, jika tidak ada gesekan?', options: [
          { text: '10 m', why: 'Itu memberi energi dua kali lipat, tetapi kelajuannya hanya 1,4 kali.' },
          { text: '20 m', why: 'Benar. Kelajuan dua kali lipat memerlukan energi empat kali, jadi tingginya empat kali.', right: true },
          { text: '25 m', why: 'Itu 5 kali tingginya, untuk kelajuan sekitar 2,2 kali.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils work out energy from height and speed, find that the sum stays the same, and find the missing part when there is friction.',
        time: '40 minutes',
        before: 'Let a ball hang on a string, pull it to your nose and let go. Ask whether it will hit your nose when it comes back. Keep still and do not push.',
        during: 'Let pairs share the sums: one works out the energy of height, the other the energy of movement. The bar shows whether their shares are reasonable.',
        after: 'Compare the rows with 1 kg and 5 kg. The heavier cart has more energy but the same speed. Then discuss where the missing 245 J went.',
        answers: [
          'Start 30 m, 1 kg: 22.1 m/s at 5 m, 14.0 m/s at 20 m and 24.2 m/s at 0 m. The sum is about 294 J each time.',
          '5 kg: again 22.1 m/s in the first dip.',
          'Hill 10 m: 17.1 m/s from 15 m and 24.2 m/s from 30 m, 1.4 times as fast.',
          'Friction 0.30: the cart stops in the first dip at 5.0 m. 49 J is left as height and 245 J has become heat.',
          'Readings can differ by a few tenths, because the time slider moves in small steps.',
          'Try this 1: 30 m, then it rolls back.',
          'Try this 2: 31 m.',
          'Try this 3: in the first dip. Most of the bar is heat, and a small part is height.',
        ],
        listen: '“The heavier cart is faster.” Let pupils cross out the mass on both sides of m × 9.8 × h = ½ × m × v².',
        oneDevice: 'Three groups each get one place on the track and predict the speed there. Stop the cart at each place and compare.',
      },
      id: {
        goal: 'Siswa menghitung energi dari tinggi dan kelajuan, menemukan bahwa jumlahnya tetap, dan menemukan bagian yang hilang ketika ada gesekan.',
        time: '40 menit',
        before: 'Gantungkan bola pada tali, tarik sampai ke hidungmu lalu lepaskan. Tanyakan apakah bola akan mengenai hidungmu saat kembali. Diamlah dan jangan mendorong bolanya.',
        during: 'Minta tiap pasangan berbagi hitungan: satu menghitung energi potensial, yang lain energi kinetik. Batangnya menunjukkan apakah bagian mereka masuk akal.',
        after: 'Bandingkan baris 1 kg dan 5 kg. Kereta yang lebih berat punya energi lebih besar tetapi kelajuannya sama. Lalu bahas ke mana perginya 245 J yang tidak ada lagi.',
        answers: [
          'Mulai 30 m, 1 kg: 22,1 m/s di 5 m, 14,0 m/s di 20 m, dan 24,2 m/s di 0 m. Jumlahnya setiap kali sekitar 294 J.',
          '5 kg: di lembah pertama juga 22,1 m/s.',
          'Bukit 10 m: 17,1 m/s dari 15 m dan 24,2 m/s dari 30 m, 1,4 kali lebih cepat.',
          'Gesekan 0,30: kereta berhenti di lembah pertama pada 5,0 m. Tersisa 49 J sebagai ketinggian dan 245 J menjadi panas.',
          'Bacaan bisa berbeda beberapa persepuluh, karena waktu bergeser dalam langkah kecil.',
          'Coba ini 1: 30 m, lalu kereta meluncur kembali.',
          'Coba ini 2: 31 m.',
          'Coba ini 3: di lembah pertama. Sebagian besar batang berupa panas, dan sebagian kecil ketinggian.',
        ],
        listen: '“Kereta yang lebih berat lebih cepat.” Minta siswa mencoret massa di kedua sisi m × 9,8 × h = ½ × m × v².',
        oneDevice: 'Tiga kelompok masing-masing mendapat satu tempat di lintasan dan memprediksi kelajuannya. Hentikan kereta di tiap tempat dan bandingkan.',
      },
    },
  },
};
