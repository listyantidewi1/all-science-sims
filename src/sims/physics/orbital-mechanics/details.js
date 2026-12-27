// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Relate the launch speed to the shape of the orbit.',
      'Compare the areas swept in equal times near the star and far from it.',
      'Use measured orbits to connect the period with the size of the orbit.',
    ],
    id: [
      'Menghubungkan laju peluncuran dengan bentuk orbit.',
      'Membandingkan luas yang disapu dalam waktu yang sama di dekat dan di jauh bintang.',
      'Menggunakan orbit hasil pengukuran untuk menghubungkan periode dengan ukuran orbit.',
    ],
  },
  tryThis: {
    en: [
      'Launch at 25 km/s from 1 AU and run one full trial. Where is the planet fastest, and what do the two shaded areas have in common?',
      'Launch at 29.8 km/s in the directions 90°, 60° and 45°. What changes, and what stays the same?',
      'Double the mass of the star and keep 1 AU. By how much must you raise the launch speed to get a circle again?',
    ],
    id: [
      'Luncurkan pada 25 km/s dari 1 AU dan jalankan satu percobaan penuh. Di mana planet paling cepat, dan apa persamaan kedua daerah berwarna?',
      'Luncurkan pada 29,8 km/s dengan arah 90°, 60°, dan 45°. Apa yang berubah dan apa yang tetap?',
      'Gandakan massa bintang dan pertahankan 1 AU. Berapa kenaikan laju peluncuran agar lintasannya kembali berbentuk lingkaran?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'A planet does not orbit because something pushes it sideways. It orbits because it is falling. Gravity pulls it straight toward the sun with a force F = GMm/r², but the planet already has sideways velocity, so instead of hitting the sun it keeps curving around it. Newton showed that this one inverse-square force produces exactly the paths Kepler had measured: closed orbits are ellipses with the sun at one focus (first law), a planet sweeps out equal areas in equal times, so it moves fastest when closest to the sun (second law), and the square of the period is proportional to the cube of the orbit\'s semi-major axis (third law).',
        'The simulation keeps the star in the middle and treats the planet as a point with almost no mass, so only the planet moves. Distances are in astronomical units (1 AU is the distance from Earth to the Sun), times in years and speeds in km/s, so you can compare the numbers with the real solar system. In each small step it works out the acceleration GM/r² towards the star and then the new velocity and position. You choose the starting distance, the launch speed and direction, and the mass of the star. The playback speed changes only how fast you see the motion.',
        'The energy under the picture is the energy per kilogram of planet, E = v²/2 − GM/r. Its sign decides what happens to the planet. A negative value means that it can never get infinitely far away, so the path is an ellipse or a circle. Zero gives a parabola. With a positive value the planet leaves along a hyperbola. A sideways launch at exactly v = √(GM/r) gives a circle. A little faster, and the starting point becomes the nearest point of an ellipse (perihelion). A little slower, and it becomes the farthest point (aphelion). At v = √(2GM/r), about 1.41 times the circle speed, the energy is zero and the planet escapes.',
        'Real orbits are less simple. The Sun also moves a little, the planets pull on each other, and the orbit of Mercury shows a tiny effect of general relativity. The simulation leaves all of this out. It ends a trial when the planet has gone round once, when it comes within 0.05 AU of the star, or when it has enough energy to escape and is 12 AU away. After one full turn it shades the area that the line from star to planet sweeps in one twelfth of the period, around the nearest and around the farthest point.',
      ],
      id: [
        'Planet tidak mengorbit karena ada yang mendorongnya ke samping. Planet mengorbit karena ia sedang jatuh. Gravitasi menariknya lurus ke arah matahari dengan gaya F = GMm/r², tetapi planet sudah memiliki kecepatan menyamping, sehingga alih-alih menabrak matahari ia terus melengkung mengitarinya. Newton menunjukkan bahwa satu gaya kuadrat terbalik ini menghasilkan tepat lintasan yang diukur Kepler: orbit tertutup berbentuk elips dengan matahari di salah satu fokus (hukum pertama), planet menyapu luas yang sama dalam waktu yang sama sehingga bergerak paling cepat saat paling dekat dengan matahari (hukum kedua), dan kuadrat periode sebanding dengan pangkat tiga sumbu semimayor orbit (hukum ketiga).',
        'Simulasi menahan bintang di tengah dan memperlakukan planet sebagai titik yang hampir tak bermassa, sehingga hanya planet yang bergerak. Jarak dinyatakan dalam satuan astronomi (1 AU adalah jarak Bumi ke Matahari), waktu dalam tahun, dan laju dalam km/s, sehingga angkanya bisa kamu bandingkan dengan tata surya sungguhan. Pada tiap langkah kecil, simulasi menghitung percepatan GM/r² ke arah bintang, lalu kecepatan dan posisi yang baru. Kamu memilih jarak awal, laju dan arah peluncuran, serta massa bintang. Kecepatan putar hanya mengubah seberapa cepat gerak ditampilkan.',
        'Energi di bawah gambar adalah energi per kilogram planet, E = v²/2 − GM/r. Tandanya menentukan nasib planet. Nilai negatif berarti planet tidak pernah bisa menjauh tanpa batas, sehingga lintasannya elips atau lingkaran. Nol menghasilkan parabola. Dengan nilai positif, planet lepas sepanjang hiperbola. Peluncuran menyamping dengan laju tepat v = √(GM/r) menghasilkan lingkaran. Sedikit lebih cepat, titik awal menjadi titik terdekat elips (perihelion). Sedikit lebih lambat, titik awal menjadi titik terjauh (aphelion). Pada v = √(2GM/r), sekitar 1,41 kali laju lingkaran, energinya nol dan planet lepas.',
        'Orbit sungguhan tidak sesederhana ini. Matahari juga bergerak sedikit, planet-planet saling menarik, dan orbit Merkurius memperlihatkan efek kecil relativitas umum. Simulasi mengabaikan semua itu. Percobaan berakhir ketika planet sudah berputar satu kali, ketika jaraknya kurang dari 0,05 AU dari bintang, atau ketika energinya cukup untuk lepas dan jaraknya sudah 12 AU. Setelah satu putaran penuh, simulasi mewarnai daerah yang disapu garis dari bintang ke planet dalam seperdua belas periode, di sekitar titik terdekat dan titik terjauh.',
      ],
    },
    figure: {
      caption: {
        en: 'The sun sits at one focus of the ellipse; the other focus is empty. Gravity (red) always points at the sun and is strongest at perihelion, where the planet also moves fastest. Velocity (blue) is tangent to the path.',
        id: 'Matahari berada di salah satu fokus elips; fokus lainnya kosong. Gravitasi (merah) selalu mengarah ke matahari dan paling kuat di perihelion, tempat planet juga bergerak paling cepat. Kecepatan (biru) menyinggung lintasan.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Elliptical orbit with the sun at a focus', 'Orbit elips dengan matahari di fokus')}">
  <style>text{font:12px system-ui,sans-serif;fill:currentColor}.m{fill:none;stroke:currentColor;stroke-width:1.2;opacity:.45}.f{stroke-width:2.2;fill:none}.s{font-size:10px;opacity:.8}</style>
  <ellipse cx="170" cy="130" rx="130" ry="100" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <line x1="40" y1="130" x2="300" y2="130" class="m" stroke-dasharray="4 4"/>
  <circle cx="253" cy="130" r="11" fill="#f59e0b"/>
  <text x="243" y="156" class="s">${L('sun (focus)', 'matahari (fokus)')}</text>
  <circle cx="87" cy="130" r="3" fill="none" stroke="currentColor" stroke-width="1.2"/>
  <text x="62" y="148" class="s">${L('empty focus', 'fokus kosong')}</text>
  <circle cx="300" cy="130" r="7" fill="#3b82f6"/>
  <line x1="300" y1="137" x2="300" y2="182" class="f" stroke="#3b82f6" marker-end="url(#o)"/>
  <text x="306" y="178" fill="#3b82f6">v</text>
  <line x1="293" y1="130" x2="268" y2="130" class="f" stroke="#ef4444" marker-end="url(#o)"/>
  <text x="262" y="118" fill="#ef4444">F = GMm/r²</text>
  <text x="222" y="200" class="s">${L('perihelion: fastest,', 'perihelion: paling cepat,')}</text>
  <text x="222" y="213" class="s">${L('strongest pull', 'tarikan paling kuat')}</text>
  <circle cx="40" cy="130" r="5" fill="#3b82f6"/>
  <line x1="40" y1="125" x2="40" y2="108" class="f" stroke="#3b82f6" marker-end="url(#o)"/>
  <text x="48" y="112" fill="#3b82f6">v</text>
  <line x1="45" y1="130" x2="56" y2="130" class="f" stroke="#ef4444" marker-end="url(#o)"/>
  <text x="14" y="52" class="s">${L('aphelion: slowest,', 'aphelion: paling lambat,')}</text>
  <text x="14" y="65" class="s">${L('weakest pull', 'tarikan paling lemah')}</text>
  <path d="M100 150 A130 100 0 0 0 150 228" class="m" marker-end="url(#o)"/>
  <text x="104" y="226" class="s">${L('orbit', 'orbit')}</text>
  <defs><marker id="o" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Gravity always points toward the sun and weakens with distance as 1/r²; the planet orbits because it is continuously falling while moving sideways.',
        'Bound orbits are ellipses with the sun at one focus; a circle is the special case where speed is exactly √(GM/r).',
        'A planet speeds up as it falls toward the sun and slows as it climbs away, so it moves fastest at perihelion (Kepler\'s second law).',
        'The sign of E = v²/2 − GM/r decides everything: negative is bound, zero is a parabola, positive is escape.',
        'Escape speed is √2 ≈ 1.41 times the circular speed at the same distance.',
      ],
      id: [
        'Gravitasi selalu mengarah ke matahari dan melemah dengan jarak sebagai 1/r²; planet mengorbit karena terus-menerus jatuh sambil bergerak menyamping.',
        'Orbit terikat berbentuk elips dengan matahari di salah satu fokus; lingkaran adalah kasus khusus ketika lajunya tepat √(GM/r).',
        'Planet makin cepat saat jatuh mendekati matahari dan melambat saat menjauh, sehingga paling cepat di perihelion (hukum Kepler kedua).',
        'Tanda E = v²/2 − GM/r menentukan segalanya: negatif berarti terikat, nol parabola, positif berarti lepas.',
        'Laju lepas adalah √2 ≈ 1,41 kali laju orbit lingkaran pada jarak yang sama.',
      ],
    },
    vocabulary: {
      en: [
        ['Focus', 'One of two special points inside an ellipse; the sun sits at one of them, the other is empty.'],
        ['Perihelion / aphelion', 'The closest and farthest points of an orbit from the sun.'],
        ['Semi-major axis', 'Half the longest diameter of the ellipse; it sets the orbital period through Kepler\'s third law.'],
        ['Bound orbit', 'An orbit with negative total energy, so the planet can never reach infinity.'],
        ['Escape velocity', 'The minimum speed, √(2GM/r), that lets a body leave the sun forever.'],
        ['GM', 'The gravitational constant times the sun\'s mass; it is the only property of the sun that matters for the orbit.'],
        ['Inverse-square law', 'A force that falls to one quarter when the distance doubles.'],
      ],
      id: [
        ['Fokus', 'Salah satu dari dua titik istimewa di dalam elips; matahari berada di salah satunya, yang lain kosong.'],
        ['Perihelion / aphelion', 'Titik orbit yang paling dekat dan paling jauh dari matahari.'],
        ['Sumbu semimayor', 'Setengah diameter terpanjang elips; menentukan periode orbit lewat hukum Kepler ketiga.'],
        ['Orbit terikat', 'Orbit dengan energi total negatif, sehingga planet tidak pernah bisa mencapai tak hingga.'],
        ['Kecepatan lepas', 'Laju minimum, √(2GM/r), yang membuat benda meninggalkan matahari selamanya.'],
        ['GM', 'Konstanta gravitasi dikali massa matahari; satu-satunya sifat matahari yang berpengaruh pada orbit.'],
        ['Hukum kuadrat terbalik', 'Gaya yang turun menjadi seperempat ketika jaraknya digandakan.'],
      ],
    },
    misconceptions: {
      en: [
        ['Orbiting objects are beyond the reach of gravity, which is why astronauts float.', 'Gravity at the space station is about 90% as strong as on the ground. Astronauts float because they and the station are falling together around the Earth.'],
        ['A planet needs a sideways push to keep going around.', 'No force is needed to keep it moving; Newton\'s first law does that. Gravity only bends the path. In the sim the only force is the pull toward the sun.'],
        ['The sun is at the centre of the ellipse.', 'The sun is at a focus, off centre. Only for a perfect circle do the focus and centre coincide.'],
        ['A heavier planet would orbit differently.', 'As long as the planet is much lighter than the sun, its mass cancels out: the acceleration GM/r² does not depend on the planet\'s mass.'],
      ],
      id: [
        ['Benda yang mengorbit berada di luar jangkauan gravitasi, itulah sebabnya astronaut melayang.', 'Gravitasi di stasiun antariksa masih sekitar 90% kekuatannya di permukaan. Astronaut melayang karena mereka dan stasiunnya jatuh bersama-sama mengitari Bumi.'],
        ['Planet butuh dorongan ke samping agar terus berkeliling.', 'Tidak perlu gaya untuk menjaganya bergerak; itu hukum pertama Newton. Gravitasi hanya membelokkan lintasan. Di simulasi, satu-satunya gaya adalah tarikan ke matahari.'],
        ['Matahari berada di pusat elips.', 'Matahari berada di fokus, bukan di pusat. Hanya pada lingkaran sempurna fokus dan pusat berimpit.'],
        ['Planet yang lebih berat akan mengorbit secara berbeda.', 'Selama planet jauh lebih ringan dari matahari, massanya tidak berpengaruh: percepatan GM/r² tidak bergantung pada massa planet.'],
      ],
    },
    realWorld: {
      en: [
        'Satellites are launched sideways, not straight up: a rocket tilts over soon after lift-off to build the roughly 7.7 km/s of horizontal speed needed for low Earth orbit.',
        'Comets follow very elongated ellipses, so they spend most of their time far from the sun and race through the inner solar system in a few months.',
        'Spacecraft to the outer planets use flybys of Venus, Earth and Jupiter to gain the extra energy needed for an unbound, escaping trajectory.',
        'Communications satellites in geostationary orbit, about 36,000 km up, have a period of exactly one day, as Kepler\'s third law requires for that distance.',
      ],
      id: [
        'Satelit diluncurkan menyamping, bukan lurus ke atas: roket segera memiringkan diri setelah lepas landas untuk membangun laju mendatar sekitar 7,7 km/s yang diperlukan untuk orbit rendah Bumi.',
        'Komet mengikuti elips yang sangat lonjong, sehingga sebagian besar waktunya jauh dari matahari dan melesat melewati tata surya bagian dalam hanya dalam beberapa bulan.',
        'Wahana antariksa ke planet luar memanfaatkan lintasan dekat Venus, Bumi, dan Jupiter untuk mendapat tambahan energi yang diperlukan agar lintasannya lepas (tak terikat).',
        'Satelit komunikasi di orbit geostasioner, sekitar 36.000 km di atas permukaan, berperiode tepat satu hari, sesuai tuntutan hukum Kepler ketiga untuk jarak itu.',
      ],
    },
    questions: {
      en: [
        { q: 'A planet is in a circular orbit with speed v. How fast would it need to go, at the same distance, to escape the sun completely?', a: 'About 1.41 v. Circular speed is √(GM/r) and escape speed is √(2GM/r), so the ratio is √2. In the sim, the energy readout would move from negative to zero at exactly that speed.' },
        { q: 'You launch the planet perpendicular to the sun, slightly faster than circular speed. Is the launch point the nearest or farthest point of the resulting ellipse? Why?', a: 'The nearest point (perihelion). With extra speed the planet climbs away from the sun, slowing down as it goes, reaches its farthest point on the opposite side, then falls back. The launch point is where it is lowest and fastest.' },
        { q: 'In the sim, the planet visibly speeds up near the sun and slows far from it. Explain this using energy.', a: 'E = v²/2 − GM/r is constant. Near the sun r is small, so −GM/r is very negative and v²/2 must be large to compensate. Far away −GM/r is closer to zero, so v is smaller. Equivalently, gravity does positive work on the inbound leg and negative work on the outbound leg.' },
      ],
      id: [
        { q: 'Sebuah planet berada di orbit lingkaran dengan laju v. Berapa laju yang diperlukan, pada jarak yang sama, agar planet lepas sepenuhnya dari matahari?', a: 'Sekitar 1,41 v. Laju lingkaran adalah √(GM/r) dan laju lepas √(2GM/r), jadi perbandingannya √2. Di simulasi, angka energi akan berubah dari negatif menjadi nol tepat pada laju itu.' },
        { q: 'Kamu meluncurkan planet tegak lurus arah matahari, sedikit lebih cepat dari laju lingkaran. Apakah titik peluncuran menjadi titik terdekat atau terjauh dari elips yang terbentuk? Mengapa?', a: 'Titik terdekat (perihelion). Dengan laju ekstra, planet menjauh dari matahari sambil melambat, mencapai titik terjauh di sisi seberang, lalu jatuh kembali. Titik peluncuran adalah tempat planet paling rendah dan paling cepat.' },
        { q: 'Di simulasi, planet jelas makin cepat di dekat matahari dan melambat saat jauh. Jelaskan dengan konsep energi.', a: 'E = v²/2 − GM/r bernilai tetap. Di dekat matahari r kecil, sehingga −GM/r sangat negatif dan v²/2 harus besar untuk mengimbanginya. Saat jauh, −GM/r mendekati nol, sehingga v lebih kecil. Dengan kata lain, gravitasi melakukan kerja positif saat planet mendekat dan kerja negatif saat planet menjauh.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Use 1 Sun, 1 AU and 90°. Launch at 35 km/s and run one full trial. How far away does the planet get?', options: [
          { text: '1.00 AU', why: 'That is the nearest point, where the planet started.' },
          { text: '2.05 AU', why: 'That number is the period in years. Look for the farthest distance.' },
          { text: '2.23 AU', why: 'Yes. The planet climbs to 2.23 AU on the other side, and then comes back.', right: true },
        ] },
        { q: 'The two shaded areas are swept in equal times. Near the star the shape is short and wide, far away it is long and narrow. What does that tell you?', options: [
          { text: 'The planet moves faster when it is near the star.', why: 'Yes. The areas are equal, so a shorter line has to turn through a larger angle.', right: true },
          { text: 'The planet moves at the same speed everywhere.', why: 'Then the two pieces of the path would be equally long. Compare them in the picture.' },
          { text: 'The planet moves faster when it is far away.', why: 'Look at the piece of the path at the far side: in the same time it is shorter.' },
        ] },
        { q: 'A dwarf planet moves around the Sun in a circle of 4 AU. How long is its year?', options: [
          { text: '4 Earth years', why: 'That would hold if T grew in step with a. The path is four times longer, but the planet is also slower.' },
          { text: '8 Earth years', why: 'Yes. T² = a³ = 64, so T = 8.', right: true },
          { text: '64 Earth years', why: 'That is T². Take the square root.' },
        ] },
      ],
      id: [
        { q: 'Gunakan bintang 1 kali Matahari, 1 AU, dan 90°. Luncurkan pada 35 km/s dan jalankan satu percobaan penuh. Seberapa jauh planet itu pergi?', options: [
          { text: '1,00 AU', why: 'Itu titik terdekat, tempat planet mulai.' },
          { text: '2,05 AU', why: 'Angka itu adalah periode dalam tahun. Cari jarak terjauh.' },
          { text: '2,23 AU', why: 'Benar. Planet menjauh sampai 2,23 AU di sisi seberang, lalu kembali.', right: true },
        ] },
        { q: 'Kedua daerah berwarna disapu dalam waktu yang sama. Di dekat bintang bentuknya pendek dan lebar, di tempat jauh bentuknya panjang dan sempit. Apa artinya?', options: [
          { text: 'Planet bergerak lebih cepat saat dekat dengan bintang.', why: 'Benar. Luasnya sama, jadi garis yang lebih pendek harus berputar dengan sudut lebih besar.', right: true },
          { text: 'Planet bergerak dengan laju yang sama di mana-mana.', why: 'Kalau begitu kedua potongan lintasan akan sama panjang. Bandingkan di gambar.' },
          { text: 'Planet bergerak lebih cepat saat jauh.', why: 'Lihat potongan lintasan di sisi jauh: dalam waktu yang sama potongan itu lebih pendek.' },
        ] },
        { q: 'Sebuah planet katai mengelilingi Matahari dalam lingkaran berjari-jari 4 AU. Berapa lama satu tahunnya?', options: [
          { text: '4 tahun Bumi', why: 'Itu berlaku jika T sebanding dengan a. Lintasannya empat kali lebih panjang, tetapi planetnya juga lebih lambat.' },
          { text: '8 tahun Bumi', why: 'Benar. T² = a³ = 64, jadi T = 8.', right: true },
          { text: '64 tahun Bumi', why: 'Itu nilai T². Ambil akar kuadratnya.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils find out by measuring how launch speed decides the orbit, and how period and size belong together.',
        time: '35 minutes',
        before: 'Ask what would happen to Earth if it suddenly stopped, and what would happen if gravity stopped. Do not give the circle speed: finding it is the first step.',
        during: 'Pupils who search for the escape speed can halve the interval each time: 35 returns, 50 leaves, so try 42. Just below the limit the farthest distance becomes very large. For the lab graph, choose a³ and T².',
        after: 'Let pupils place Venus (0.72 AU, 0.62 yr) and Mars (1.52 AU, 1.88 yr) in the same graph. Do they fit the line?',
        answers: [
          'Circle at 1 AU: 29.8 km/s, period 1.00 yr. At 25 km/s the nearest distance is 0.54 AU and the period 0.68 yr. At 35 km/s the farthest distance is 2.23 AU and the period 2.05 yr.',
          'The planet first leaves for good at 42.2 km/s. 42.2 ÷ 29.8 is about 1.42, close to √2.',
          'Circle at 0.5 AU: 42.1 km/s, period 0.35 yr. At 2 AU: 21.1 km/s, period 2.84 yr. With steps of 0.1 km/s the distances may differ by 0.01 AU.',
          'Around a star of 1 Sun T² equals a³ in every row that came back, also for the ellipses.',
          'Try this: at 29.8 km/s the period stays at 1.00 yr in every direction, while the ellipse gets narrower: at 60° it reaches from 0.50 to 1.50 AU, at 45° from 0.29 to 1.71 AU. Around a star of 2 Suns the circle at 1 AU needs 42.1 km/s, √2 times as much.',
        ],
        listen: '“The planet needs a push to keep going.” Ask which forces act after the launch: only the pull towards the star.',
        oneDevice: 'Play it as a search game: the class calls “faster” or “slower” until the path is a circle, and later until the planet leaves.',
      },
      id: {
        goal: 'Siswa menemukan lewat pengukuran bagaimana laju peluncuran menentukan orbit, dan bagaimana periode berkaitan dengan ukuran orbit.',
        time: '35 menit',
        before: 'Tanyakan apa yang terjadi jika Bumi tiba-tiba berhenti, dan apa yang terjadi jika gravitasi lenyap. Jangan berikan laju lingkaran: menemukannya adalah langkah pertama.',
        during: 'Siswa yang mencari laju lepas bisa membagi dua selangnya setiap kali: 35 kembali, 50 pergi, jadi coba 42. Tepat di bawah batas, jarak terjauh menjadi sangat besar. Untuk grafik lab, pilih a³ dan T².',
        after: 'Minta siswa meletakkan Venus (0,72 AU; 0,62 tahun) dan Mars (1,52 AU; 1,88 tahun) pada grafik yang sama. Apakah keduanya cocok dengan garisnya?',
        answers: [
          'Lingkaran pada 1 AU: 29,8 km/s, periode 1,00 tahun. Pada 25 km/s jarak terdekatnya 0,54 AU dan periodenya 0,68 tahun. Pada 35 km/s jarak terjauhnya 2,23 AU dan periodenya 2,05 tahun.',
          'Planet pertama kali pergi selamanya pada 42,2 km/s. 42,2 ÷ 29,8 kira-kira 1,42, dekat dengan √2.',
          'Lingkaran pada 0,5 AU: 42,1 km/s, periode 0,35 tahun. Pada 2 AU: 21,1 km/s, periode 2,84 tahun. Dengan langkah 0,1 km/s, jaraknya bisa berbeda 0,01 AU.',
          'Pada bintang 1 kali Matahari, T² sama dengan a³ di setiap baris yang kembali, juga untuk elips.',
          'Coba ini: pada 29,8 km/s periodenya tetap 1,00 tahun ke arah mana pun, sedangkan elipsnya makin sempit: pada 60° dari 0,50 sampai 1,50 AU, pada 45° dari 0,29 sampai 1,71 AU. Pada bintang 2 kali Matahari, lingkaran pada 1 AU memerlukan 42,1 km/s, yaitu √2 kali lebih besar.',
        ],
        listen: '“Planet butuh dorongan agar terus bergerak.” Tanyakan gaya apa yang bekerja setelah peluncuran: hanya tarikan ke arah bintang.',
        oneDevice: 'Mainkan sebagai permainan mencari: kelas berseru “lebih cepat” atau “lebih lambat” sampai lintasannya lingkaran, lalu sampai planet pergi.',
      },
    },
  },
};
