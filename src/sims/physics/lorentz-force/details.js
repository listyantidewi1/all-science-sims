// Long-form text for the Charge in a Magnetic Field sim (Fase F, grade 12).
export default {
  objectives: {
    en: [
      'Predict to which side a magnetic field bends a moving charge.',
      'Measure how the size and the time of the half circle depend on speed, field, mass and charge, and compare with r = mv/(qB).',
      'Use crossed fields to measure a speed (v = E/B), and a magnetic field to compare masses.',
    ],
    id: [
      'Meramalkan ke sisi mana medan magnet membelokkan muatan yang bergerak.',
      'Mengukur bagaimana ukuran dan waktu setengah lingkaran bergantung pada kelajuan, medan, massa, dan muatan, serta membandingkannya dengan r = mv/(qB).',
      'Memakai medan bersilangan untuk mengukur kelajuan (v = E/B), dan medan magnet untuk membandingkan massa.',
    ],
  },
  tryThis: {
    en: [
      'Make the proton land above the entrance instead of below it. Which setting do you need?',
      'A proton at 4 × 10⁵ m/s in 0.10 T lands 8.35 cm from the entrance. Make an alpha particle land there too, almost exactly. Find two ways.',
      'Neon ions, 0.50 T. At which speed do the two kinds land farthest apart while both still hit the detector?',
    ],
    id: [
      'Buat proton mendarat di atas lubang masuk, bukan di bawahnya. Pengaturan mana yang kamu perlukan?',
      'Proton dengan 4 × 10⁵ m/s dalam 0,10 T mendarat 8,35 cm dari lubang masuk. Buat partikel alfa juga mendarat hampir tepat di sana. Temukan dua cara.',
      'Ion neon, 0,50 T. Pada kelajuan berapa kedua jenisnya mendarat paling berjauhan sementara keduanya masih mengenai detektor?',
    ],
  },

  learn: {
    background: {
      en: [
        'A charge q moving with velocity v through a magnetic field B feels the Lorentz force F = q v × B. Its magnitude is F = qvB sin θ, where θ is the angle between v and B, and its direction is given by the right-hand rule: point your fingers along v, curl them toward B, and your thumb gives the force on a positive charge; a negative charge is pushed the opposite way. The force is always perpendicular to the velocity, so it changes the direction of motion but never the speed, and it does no work. An electron at 1.0 × 10⁷ m/s in a 1.0 mT field feels only 1.6 × 10⁻¹⁵ N, yet because its mass is 9.1 × 10⁻³¹ kg that is an acceleration of 1.8 × 10¹⁵ m/s².',
        'When v is perpendicular to a uniform B the force has constant magnitude and always points toward one side, so the particle moves in a circle. Setting the magnetic force equal to the centripetal force, qvB = mv²/r, gives the radius r = mv/(qB): heavier or faster particles make bigger circles, stronger fields or larger charges make tighter ones. A proton at 1.0 × 10⁵ m/s in 0.10 T circles with r = 1.04 cm; an alpha particle (twice the charge, four times the mass) at the same speed has twice the radius. One lap takes T = 2πr/v = 2πm/(qB), which does not depend on v at all. This is the principle of the cyclotron: a fixed-frequency alternating voltage can keep accelerating particles because every lap takes the same time.',
        'If an electric field E is added perpendicular to both v and B, the electric force qE can cancel the magnetic force qvB, but only for the one speed v = E/B. Particles with that speed go straight through; faster ones are bent by the magnetic force, slower ones by the electric force. This crossed-field arrangement is a velocity selector, and it works for any charge and any mass because both forces are proportional to q. With E = 1.0 × 10⁴ V/m and B = 0.10 T, only particles at 1.0 × 10⁵ m/s pass.',
        'A mass spectrometer uses a velocity selector followed by a region of magnetic field alone. Ions of the same charge and speed but different mass follow semicircles of different radius and strike a detector plate at a distance 2r = 2mv/(qB) from the entrance, so the position on the plate measures the mass. Neon-20 and neon-22 ions at 1.0 × 10⁵ m/s in 0.50 T land 8.3 cm and 9.1 cm from the slit. This is how isotope abundances are measured, how uranium was enriched for the first atomic bombs (in calutrons), and how laboratories identify molecules in medicine, forensics and doping tests.',
      ],
      id: [
        'Muatan q yang bergerak dengan kecepatan v menembus medan magnet B merasakan gaya Lorentz F = q v × B. Besarnya F = qvB sin θ, dengan θ sudut antara v dan B, dan arahnya ditentukan kaidah tangan kanan: arahkan jari-jari searah v, tekuk ke arah B, dan ibu jari menunjuk gaya pada muatan positif; muatan negatif didorong ke arah berlawanan. Gaya selalu tegak lurus kecepatan, sehingga mengubah arah gerak tetapi tidak pernah mengubah kelajuan, dan tidak melakukan usaha. Elektron berkelajuan 1,0 × 10⁷ m/s dalam medan 1,0 mT hanya merasakan 1,6 × 10⁻¹⁵ N, tetapi karena massanya 9,1 × 10⁻³¹ kg percepatannya mencapai 1,8 × 10¹⁵ m/s².',
        'Ketika v tegak lurus B yang seragam, gaya berbesar tetap dan selalu menunjuk ke satu sisi, sehingga partikel bergerak melingkar. Menyamakan gaya magnet dengan gaya sentripetal, qvB = mv²/r, menghasilkan jari-jari r = mv/(qB): partikel lebih berat atau lebih cepat membuat lingkaran lebih besar, medan lebih kuat atau muatan lebih besar membuat lingkaran lebih rapat. Proton berkelajuan 1,0 × 10⁵ m/s dalam 0,10 T melingkar dengan r = 1,04 cm; partikel alfa (muatan dua kali, massa empat kali) pada kelajuan sama berjari-jari dua kali lipat. Satu putaran memakan waktu T = 2πr/v = 2πm/(qB), yang sama sekali tidak bergantung pada v. Inilah prinsip siklotron: tegangan bolak-balik berfrekuensi tetap dapat terus mempercepat partikel karena setiap putaran memakan waktu yang sama.',
        'Jika medan listrik E ditambahkan tegak lurus terhadap v dan B, gaya listrik qE dapat meniadakan gaya magnet qvB, tetapi hanya untuk satu kelajuan v = E/B. Partikel dengan kelajuan itu lurus; yang lebih cepat dibelokkan gaya magnet, yang lebih lambat dibelokkan gaya listrik. Susunan medan bersilangan ini disebut pemilih kecepatan, dan berlaku untuk muatan dan massa apa pun karena kedua gaya sebanding dengan q. Dengan E = 1,0 × 10⁴ V/m dan B = 0,10 T, hanya partikel berkelajuan 1,0 × 10⁵ m/s yang lolos.',
        'Spektrometer massa memakai pemilih kecepatan yang diikuti daerah bermedan magnet saja. Ion dengan muatan dan kelajuan sama tetapi massa berbeda menempuh setengah lingkaran berjari-jari berbeda dan menumbuk pelat detektor pada jarak 2r = 2mv/(qB) dari celah masuk, sehingga posisi pada pelat mengukur massa. Ion neon-20 dan neon-22 berkelajuan 1,0 × 10⁵ m/s dalam 0,50 T mendarat 8,3 cm dan 9,1 cm dari celah. Begitulah kelimpahan isotop diukur, uranium diperkaya untuk bom atom pertama (dalam kalutron), dan laboratorium mengidentifikasi molekul dalam kedokteran, forensik, dan tes doping.',
      ],
    },
    figure: {
      caption: {
        en: 'A positive charge entering a field that points out of the page (dots) is pushed sideways and traces a semicircle of radius r = mv/(qB); a heavier isotope at the same speed lands farther along the detector.',
        id: 'Muatan positif yang memasuki medan yang menunjuk keluar bidang (titik) didorong ke samping dan menempuh setengah lingkaran berjari-jari r = mv/(qB); isotop yang lebih berat dengan kelajuan sama mendarat lebih jauh di detektor.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        let dots = '';
        for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) dots += `<circle cx="${150 + i * 36}" cy="${40 + j * 40}" r="2.2" fill="currentColor" opacity=".55"/>`;
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Charged particle curving in a magnetic field', 'Partikel bermuatan melengkung dalam medan magnet')}">
  <style>text{font:12px system-ui,sans-serif;fill:currentColor}.ax{stroke:currentColor;stroke-width:1.2;fill:none;opacity:.6}</style>
  <defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
  <rect x="134" y="24" width="212" height="196" fill="none" stroke="currentColor" opacity=".35" stroke-dasharray="4 4"/>
  ${dots}
  <text x="300" y="36" opacity=".7">B ${L('out of page', 'keluar bidang')}</text>
  <line x1="134" y1="60" x2="134" y2="220" stroke="currentColor" stroke-width="4" opacity=".5"/>
  <text x="80" y="232" opacity=".8">${L('detector', 'detektor')}</text>
  <line x1="20" y1="60" x2="130" y2="60" stroke="#f59e0b" stroke-width="2" marker-end="url(#ar)"/>
  <text x="40" y="52" style="fill:#f59e0b">v</text>
  <path d="M134 60 A50 50 0 0 1 134 160" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
  <path d="M134 60 A58 58 0 0 1 134 176" fill="none" stroke="#a78bfa" stroke-width="2.5" stroke-dasharray="6 3"/>
  <circle cx="134" cy="60" r="6" fill="#ef4444"/>
  <text x="140" y="52" style="fill:#ef4444">+q</text>
  <line x1="184" y1="110" x2="184" y2="62" class="ax" stroke-dasharray="3 3"/>
  <text x="188" y="92">r</text>
  <circle cx="184" cy="110" r="2" fill="currentColor"/>
  <line x1="170" y1="80" x2="150" y2="100" stroke="#22c55e" stroke-width="2" marker-end="url(#ar)"/>
  <text x="140" y="118" style="fill:#22c55e">F = qvB</text>
  <text x="100" y="164" style="fill:#38bdf8">2r</text>
  <text x="100" y="180" style="fill:#a78bfa">${L('heavier', 'lebih berat')}</text>
  <text x="20" y="100">r = mv / (qB)</text>
  <text x="20" y="120">T = 2πm / (qB)</text>
  <text x="20" y="140">${L('selector: v = E/B', 'pemilih: v = E/B')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Magnetic force on a moving charge: F = qvB sin θ, perpendicular to both v and B; direction from the right-hand rule, reversed for negative charges.',
        'The force does no work: it changes the direction of v but not its magnitude, so the kinetic energy stays constant.',
        'Circular motion in a uniform field: r = mv/(qB). Doubling v doubles r; doubling B halves r.',
        'Period T = 2πm/(qB) and frequency f = qB/(2πm) are independent of speed and radius (the cyclotron principle).',
        'Crossed E and B fields pass only particles with v = E/B, for any q and m.',
        'Mass spectrometer: same q and v, different m → different r; ions hit the detector at 2r = 2mv/(qB).',
      ],
      id: [
        'Gaya magnet pada muatan bergerak: F = qvB sin θ, tegak lurus v dan B; arahnya dari kaidah tangan kanan, dibalik untuk muatan negatif.',
        'Gaya ini tidak melakukan usaha: mengubah arah v tetapi tidak besarnya, sehingga energi kinetik tetap.',
        'Gerak melingkar dalam medan seragam: r = mv/(qB). Menggandakan v menggandakan r; menggandakan B membuat r setengahnya.',
        'Periode T = 2πm/(qB) dan frekuensi f = qB/(2πm) tidak bergantung pada kelajuan dan jari-jari (prinsip siklotron).',
        'Medan E dan B bersilangan hanya meloloskan partikel dengan v = E/B, untuk q dan m apa pun.',
        'Spektrometer massa: q dan v sama, m berbeda → r berbeda; ion menumbuk detektor pada 2r = 2mv/(qB).',
      ],
    },
    vocabulary: {
      en: [
        ['Lorentz force', 'The total force on a charge in electric and magnetic fields, F = q(E + v × B).'],
        ['Tesla (T)', 'SI unit of magnetic field; 1 T = 1 N/(A·m). Earth\'s field is about 5 × 10⁻⁵ T, an MRI magnet 1.5–3 T.'],
        ['Right-hand rule', 'Fingers along v, curl toward B, thumb gives the force on a positive charge.'],
        ['Centripetal force', 'The inward force needed for circular motion, mv²/r; here supplied by qvB.'],
        ['Velocity selector', 'Crossed E and B fields that let through only particles with v = E/B.'],
        ['Mass spectrometer', 'An instrument that sorts ions by mass using the radius r = mv/(qB) of their path in a magnetic field.'],
        ['Isotope', 'Atoms of the same element with different numbers of neutrons, so the same charge but different mass.'],
      ],
      id: [
        ['Gaya Lorentz', 'Gaya total pada muatan dalam medan listrik dan magnet, F = q(E + v × B).'],
        ['Tesla (T)', 'Satuan SI medan magnet; 1 T = 1 N/(A·m). Medan Bumi sekitar 5 × 10⁻⁵ T, magnet MRI 1,5–3 T.'],
        ['Kaidah tangan kanan', 'Jari-jari searah v, tekuk ke arah B, ibu jari menunjuk gaya pada muatan positif.'],
        ['Gaya sentripetal', 'Gaya ke pusat yang diperlukan untuk gerak melingkar, mv²/r; di sini disediakan oleh qvB.'],
        ['Pemilih kecepatan', 'Medan E dan B bersilangan yang hanya meloloskan partikel dengan v = E/B.'],
        ['Spektrometer massa', 'Alat yang memilah ion berdasarkan massa memakai jari-jari lintasan r = mv/(qB) dalam medan magnet.'],
        ['Isotop', 'Atom unsur yang sama dengan jumlah neutron berbeda, sehingga muatannya sama tetapi massanya berbeda.'],
      ],
    },
    misconceptions: {
      en: [
        ['A magnetic field speeds the particle up or slows it down.', 'The magnetic force is always perpendicular to the velocity, so it only turns the particle. The speed and kinetic energy stay exactly constant.'],
        ['A faster particle completes its circle in less time.', 'It moves faster but on a proportionally bigger circle; T = 2πm/(qB) is the same for every speed in the same field.'],
        ['The force on a charge at rest in a magnetic field points along B.', 'A charge at rest feels no magnetic force at all (v = 0), and a moving charge feels a force perpendicular to B, never along it.'],
      ],
      id: [
        ['Medan magnet mempercepat atau memperlambat partikel.', 'Gaya magnet selalu tegak lurus kecepatan, sehingga hanya membelokkan partikel. Kelajuan dan energi kinetiknya tetap sama persis.'],
        ['Partikel yang lebih cepat menyelesaikan lingkarannya dalam waktu lebih singkat.', 'Ia bergerak lebih cepat tetapi pada lingkaran yang lebih besar secara proporsional; T = 2πm/(qB) sama untuk semua kelajuan dalam medan yang sama.'],
        ['Gaya pada muatan diam dalam medan magnet mengarah sepanjang B.', 'Muatan diam tidak merasakan gaya magnet sama sekali (v = 0), dan muatan bergerak merasakan gaya yang tegak lurus B, tidak pernah sejajar.'],
      ],
    },
    realWorld: {
      en: [
        'Old CRT televisions steered an electron beam across the screen with magnetic deflection coils, 25 or 30 full pictures every second.',
        'The aurora forms where charged particles from the Sun spiral along Earth\'s magnetic field lines into the polar atmosphere.',
        'Mass spectrometers date rocks, detect doping agents in athletes\' urine and identify proteins in medical research.',
        'The Large Hadron Collider uses 8.3 T superconducting magnets to bend protons at 99.9999991% of the speed of light around a 27 km ring.',
        'Cyclotrons in hospitals make short-lived radioactive isotopes such as fluorine-18 for PET scans.',
      ],
      id: [
        'Televisi tabung (CRT) lama mengarahkan berkas elektron ke seluruh layar dengan kumparan pembelok magnetik, 25 atau 30 gambar penuh setiap detik.',
        'Aurora terbentuk ketika partikel bermuatan dari Matahari berpilin sepanjang garis medan magnet Bumi menuju atmosfer kutub.',
        'Spektrometer massa menentukan umur batuan, mendeteksi zat doping dalam urin atlet, dan mengidentifikasi protein dalam riset medis.',
        'Large Hadron Collider memakai magnet superkonduktor 8,3 T untuk membelokkan proton pada 99,9999991% kelajuan cahaya mengelilingi cincin 27 km.',
        'Siklotron di rumah sakit membuat isotop radioaktif berumur pendek seperti fluor-18 untuk pemindaian PET.',
      ],
    },
    questions: {
      en: [
        { q: 'A proton (m = 1.67 × 10⁻²⁷ kg, q = 1.60 × 10⁻¹⁹ C) moves at 2.0 × 10⁶ m/s perpendicular to a 0.50 T field. Find the force and the radius of its path.', a: 'F = qvB = 1.60 × 10⁻¹⁹ × 2.0 × 10⁶ × 0.50 = 1.6 × 10⁻¹³ N. r = mv/(qB) = 1.67 × 10⁻²⁷ × 2.0 × 10⁶ / (1.60 × 10⁻¹⁹ × 0.50) = 4.2 × 10⁻² m = 4.2 cm.' },
        { q: 'An electron and a proton enter the same field with the same speed. Compare their radii and the directions in which they curve.', a: 'The proton\'s radius is about 1836 times larger because r ∝ m. They curve in opposite directions because their charges have opposite signs.' },
        { q: 'A velocity selector has E = 2.0 × 10⁴ V/m and B = 0.20 T. Which speed passes straight through? What happens to a faster ion?', a: 'v = E/B = 1.0 × 10⁵ m/s. A faster ion feels a magnetic force qvB larger than the electric force qE, so it is deflected toward the magnetic-force side.' },
      ],
      id: [
        { q: 'Proton (m = 1,67 × 10⁻²⁷ kg, q = 1,60 × 10⁻¹⁹ C) bergerak 2,0 × 10⁶ m/s tegak lurus medan 0,50 T. Tentukan gaya dan jari-jari lintasannya.', a: 'F = qvB = 1,60 × 10⁻¹⁹ × 2,0 × 10⁶ × 0,50 = 1,6 × 10⁻¹³ N. r = mv/(qB) = 1,67 × 10⁻²⁷ × 2,0 × 10⁶ / (1,60 × 10⁻¹⁹ × 0,50) = 4,2 × 10⁻² m = 4,2 cm.' },
        { q: 'Elektron dan proton memasuki medan yang sama dengan kelajuan sama. Bandingkan jari-jari dan arah lengkungannya.', a: 'Jari-jari proton sekitar 1836 kali lebih besar karena r ∝ m. Keduanya melengkung ke arah berlawanan karena tanda muatannya berlawanan.' },
        { q: 'Pemilih kecepatan memiliki E = 2,0 × 10⁴ V/m dan B = 0,20 T. Kelajuan berapa yang lolos lurus? Apa yang terjadi pada ion yang lebih cepat?', a: 'v = E/B = 1,0 × 10⁵ m/s. Ion yang lebih cepat merasakan gaya magnet qvB lebih besar daripada gaya listrik qE, sehingga dibelokkan ke sisi gaya magnet.' },
      ],
    },
    quiz: {
      en: [
        { q: 'A proton in 0.10 T flies at 2 × 10⁵ m/s and then at 4 × 10⁵ m/s. What do you measure for the half circle?', options: [
          { text: 'Twice as large, in half the time', why: 'The path is also twice as long.' },
          { text: 'Twice as large, in the same time', why: 'Yes. It takes 328 ns both times.', right: true },
          { text: 'The same size, in half the time', why: 'Look where the faster proton lands.' },
        ] },
        { q: 'Which electric field keeps the unknown beam in the middle at 0.10 T, and how fast is the beam?', options: [
          { text: '42 kV/m, so 4.2 × 10⁵ m/s', why: 'Yes. Divide the electric field by the magnetic field.', right: true },
          { text: '42 kV/m, so 4.2 × 10³ m/s', why: 'Divide by 0.10 T, do not multiply by it.' },
          { text: '84 kV/m, so 8.4 × 10⁵ m/s', why: 'That field belongs to 0.20 T.' },
        ] },
        { q: 'A neutron flies into the same magnetic field. What does it do?', options: [
          { text: 'It bends like a proton, because it is almost as heavy.', why: 'Mass alone does not bend a path. It needs a force first.' },
          { text: 'It bends the other way.', why: 'That is what negative particles do.' },
          { text: 'It flies straight on.', why: 'Yes. It has no charge, so this force does not act on it.', right: true },
        ] },
      ],
      id: [
        { q: 'Proton dalam 0,10 T terbang dengan 2 × 10⁵ m/s, lalu 4 × 10⁵ m/s. Apa yang kamu ukur untuk setengah lingkarannya?', options: [
          { text: 'Dua kali lebih besar, dalam setengah waktu', why: 'Lintasannya juga dua kali lebih panjang.' },
          { text: 'Dua kali lebih besar, dalam waktu yang sama', why: 'Benar. Keduanya memerlukan 328 ns.', right: true },
          { text: 'Sama besar, dalam setengah waktu', why: 'Lihat di mana proton yang lebih cepat mendarat.' },
        ] },
        { q: 'Medan listrik mana yang membuat berkas tak dikenal tetap di tengah pada 0,10 T, dan seberapa cepat berkas itu?', options: [
          { text: '42 kV/m, jadi 4,2 × 10⁵ m/s', why: 'Benar. Bagi medan listrik dengan medan magnet.', right: true },
          { text: '42 kV/m, jadi 4,2 × 10³ m/s', why: 'Bagi dengan 0,10 T, jangan dikalikan.' },
          { text: '84 kV/m, jadi 8,4 × 10⁵ m/s', why: 'Medan itu untuk 0,20 T.' },
        ] },
        { q: 'Neutron terbang masuk ke medan magnet yang sama. Apa yang terjadi?', options: [
          { text: 'Berbelok seperti proton, karena hampir sama beratnya.', why: 'Massa saja tidak membelokkan lintasan. Harus ada gaya dahulu.' },
          { text: 'Berbelok ke arah sebaliknya.', why: 'Itu yang terjadi pada partikel negatif.' },
          { text: 'Terbang lurus terus.', why: 'Benar. Neutron tidak bermuatan, jadi gaya ini tidak bekerja padanya.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils discover that a faster particle makes a larger circle in the same time, and use circles to compare masses.',
        time: '45 to 60 minutes',
        before: 'Practise the direction with hands: fingers along the velocity, curl them along the field, the thumb shows the force on a positive charge. Then let pupils predict the first shot.',
        during: 'The detector shows the diameter, not the radius. Pupils who compare with r = mv/(qB) must halve it.',
        after: 'Ask why the time stays the same. Then explain the cyclotron: because each turn takes the same time, a steady beat can speed the particles up.',
        answers: [
          'Proton, 0.10 T: 4.18, 8.35 and 16.70 cm at 2, 4 and 8 × 10⁵ m/s. The time is 328 ns every time.',
          'At 4 × 10⁵ m/s: 4.18 cm in 164 ns at 0.20 T, 2.09 cm in 82 ns at 0.40 T.',
          'Alpha particle: 16.59 cm on the same side. Electron: 45 μm (0.0045 cm) on the other side, because it is 1836 times lighter.',
          'Unknown ion at 2 × 10⁵ m/s: 12.5 cm, 3 times the proton. It is hydrogen-3 (tritium).',
          'Straight beam at 42 kV/m, so v = 42 000 ÷ 0.10 = 4.2 × 10⁵ m/s. The alpha particle also stays in the middle.',
          'Try this 1: turn the magnetic field around.',
          'Try this 2: half the speed (2 × 10⁵ m/s) or twice the field (0.20 T). Both give 8.29 cm.',
          'Try this 3: 2.5 × 10⁵ m/s. They land at 20.7 and 22.8 cm. At 3 × 10⁵ m/s both miss.',
        ],
        listen: '“The magnet makes the particle faster.” Compare the times: equal steps of time give equal pieces of the arc all the way round.',
        oneDevice: 'Before each shot, pupils mark on paper where the particle will land. Whoever is closest chooses the next setting.',
      },
      id: {
        goal: 'Siswa menemukan bahwa partikel yang lebih cepat membuat lingkaran lebih besar dalam waktu yang sama, dan memakai lingkaran untuk membandingkan massa.',
        time: '45 sampai 60 menit',
        before: 'Latih arahnya dengan tangan: jari searah kecepatan, tekuk searah medan, ibu jari menunjukkan gaya pada muatan positif. Lalu minta siswa meramalkan tembakan pertama.',
        during: 'Detektor menunjukkan diameter, bukan jari-jari. Siswa yang membandingkan dengan r = mv/(qB) harus membaginya dua.',
        after: 'Tanyakan mengapa waktunya tetap. Lalu jelaskan siklotron: karena setiap putaran memerlukan waktu sama, dorongan berirama tetap bisa mempercepat partikel.',
        answers: [
          'Proton, 0,10 T: 4,18; 8,35; dan 16,70 cm pada 2, 4, dan 8 × 10⁵ m/s. Waktunya selalu 328 ns.',
          'Pada 4 × 10⁵ m/s: 4,18 cm dalam 164 ns pada 0,20 T, 2,09 cm dalam 82 ns pada 0,40 T.',
          'Partikel alfa: 16,59 cm di sisi yang sama. Elektron: 45 μm (0,0045 cm) di sisi lain, karena 1836 kali lebih ringan.',
          'Ion tak dikenal pada 2 × 10⁵ m/s: 12,5 cm, 3 kali proton. Itu hidrogen-3 (tritium).',
          'Berkas lurus pada 42 kV/m, jadi v = 42.000 ÷ 0,10 = 4,2 × 10⁵ m/s. Partikel alfa juga tetap di tengah.',
          'Coba ini 1: balik arah medan magnet.',
          'Coba ini 2: setengah kelajuan (2 × 10⁵ m/s) atau dua kali medan (0,20 T). Keduanya memberi 8,29 cm.',
          'Coba ini 3: 2,5 × 10⁵ m/s. Mereka mendarat di 20,7 dan 22,8 cm. Pada 3 × 10⁵ m/s keduanya meleset.',
        ],
        listen: '“Magnet membuat partikel lebih cepat.” Bandingkan waktunya: selang waktu yang sama memberi potongan busur yang sama sepanjang lintasan.',
        oneDevice: 'Sebelum setiap tembakan, siswa menandai di kertas di mana partikel akan mendarat. Yang paling dekat memilih pengaturan berikutnya.',
      },
    },
  },
};
