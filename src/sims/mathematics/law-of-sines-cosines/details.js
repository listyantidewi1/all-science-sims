export default {
  objectives: {
    en: [
      'Apply the Law of Cosines to find an unknown side (SAS) or unknown angles (SSS) in any triangle.',
      'Apply the Law of Sines to connect each side with the sine of its opposite angle and circumdiameter 2R.',
      'Predict whether an SSA configuration yields 0, 1, or 2 distinct triangles by comparing opposite side a with altitude h = b sin A.',
    ],
    id: [
      'Menerapkan Aturan Kosinus untuk mencari sisi tak diketahui (SAS) atau sudut (SSS) pada sembarang segitiga.',
      'Menerapkan Aturan Sinus yang menghubungkan tiap sisi dengan sinus sudut di hadapannya serta diameter lingkaran luar 2R.',
      'Memprediksi apakah konfigurasi SSA menghasilkan 0, 1, atau 2 segitiga berbeda dengan membandingkan sisi depan a terhadap tinggi h = b sin A.',
    ],
  },
  tryThis: {
    en: [
      'Click 2 Triangles (SSA) and notice how the dashed arc of radius a crosses the base ray twice (at B₁ and B₂). Verify that B₁ + B₂ = 180°.',
      'In SAS mode with a = 6 and b = 8, slide C from 60° through 90° to 120°. Watch when −2ab cos C flips sign from negative to positive.',
      'In SSS mode, set a = 3, b = 4, c = 9. Why can no triangle close?',
    ],
    id: [
      'Tekan 2 Segitiga (SSA) dan amati busur putus-putus berjari-jari a memotong sinar alas dua kali (di B₁ dan B₂). Periksa bahwa B₁ + B₂ = 180°.',
      'Pada mode SAS dengan a = 6 dan b = 8, geser C dari 60° melewati 90° ke 120°. Amati kapan −2ab cos C berubah tanda dari negatif menjadi positif.',
      'Pada mode SSS, atur a = 3, b = 4, c = 9. Mengapa tidak ada segitiga yang bisa tertutup?',
    ],
  },
  learn: {
    background: {
      en: [
        'Right-triangle trigonometry (SOH-CAH-TOA) and the Pythagorean theorem only apply directly when one angle is 90°. For any oblique triangle with sides a, b, c opposite angles A, B, C, two general laws take over: the Law of Sines and the Law of Cosines.',
        'The Law of Sines states that a / sin A = b / sin B = c / sin C = 2R, where R is the radius of the triangle’s circumcircle. When you know two sides and a non-included angle (SSA), solving sin B = (b sin A) / a can be ambiguous because sin(180° − B) = sin B. Comparing side a against the perpendicular altitude h = b sin A reveals whether the swinging side misses the base (0 triangles), touches once (1 triangle), or crosses twice when h < a < b (2 triangles).',
        'The Law of Cosines generalizes Pythagoras to any angle C: c² = a² + b² − 2ab cos C. When C = 90°, cos C = 0 and the correction term vanishes; when C is acute, cos C > 0 makes c shorter than √(a² + b²); when C is obtuse, cos C < 0 makes c longer.',
      ],
      id: [
        'Trigonometri segitiga siku-siku dan teorema Pythagoras hanya berlaku langsung bila ada sudut 90°. Untuk sembarang segitiga dengan sisi a, b, c di hadapan sudut A, B, C, berlaku dua aturan umum: Aturan Sinus dan Aturan Kosinus.',
        'Aturan Sinus menyatakan bahwa a / sin A = b / sin B = c / sin C = 2R, dengan R adalah jari-jari lingkaran luar segitiga. Saat kamu mengetahui dua sisi dan satu sudut bukan apit (SSA), mencari sin B = (b sin A) / a bisa ambigu karena sin(180° − B) = sin B. Membandingkan sisi a dengan tinggi tegak lurus h = b sin A menunjukkan apakah sisi yang berayun tidak mencapai alas (0 segitiga), menyentuh sekali (1 segitiga), atau memotong dua kali saat h < a < b (2 segitiga).',
        'Aturan Kosinus memperumum Pythagoras untuk sudut C berapa pun: c² = a² + b² − 2ab cos C. Saat C = 90°, cos C = 0 sehingga suku koreksi hilang; saat C lancip, cos C > 0 membuat c lebih pendek dari √(a² + b²); saat C tumpul, cos C < 0 membuat c lebih panjang.',
      ],
    },
    figure: {
      caption: {
        en: 'In the SSA ambiguous case (h < a < b), a compass arc of radius a from vertex C intersects the base ray at two points B₁ (acute) and B₂ (obtuse).',
        id: 'Pada kasus ambigu SSA (h < a < b), busur berjari-jari a dari titik C memotong sinar alas di dua titik B₁ (lancip) dan B₂ (tumpul).',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `<svg viewBox="0 0 400 190" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="12" fill="#e4efff" role="img" aria-label="${L('SSA ambiguous case showing two triangles', 'Kasus ambigu SSA menampilkan dua segitiga')}"><rect width="400" height="190" rx="12" fill="#0f2238"/><line x1="40" y1="150" x2="365" y2="150" stroke="#64748b" stroke-width="2" stroke-dasharray="6 4"/><polygon points="55,150 320,150 205,46" fill="#6ddaff" fill-opacity="0.16" stroke="#6ddaff" stroke-width="2.5"/><polygon points="55,150 140,150 205,46" fill="#ffd479" fill-opacity="0.22" stroke="#ffd479" stroke-width="2.5"/><line x1="205" y1="46" x2="205" y2="150" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 4"/><path d="M 122 135 A 126 126 0 0 0 332 135" fill="none" stroke="#ffd479" stroke-width="1.5" stroke-dasharray="4 4"/><text x="48" y="168" fill="#6ddaff" font-weight="700">A</text><text x="134" y="168" fill="#ffd479" font-weight="700">B₂</text><text x="315" y="168" fill="#6ddaff" font-weight="700">B₁</text><text x="200" y="36" fill="#e4efff" font-weight="700">C</text><text x="116" y="88" fill="#6ddaff">b</text><text x="212" y="106" fill="#cbd5e1">h = b sin A</text><text x="275" y="96" fill="#6ddaff">a</text><text x="162" y="102" fill="#ffd479">a</text><text x="200" y="182" text-anchor="middle" fill="#9db7d5">${L('When h &lt; a &lt; b, both B₁ and B₂ = 180° − B₁ form valid triangles', 'Saat h &lt; a &lt; b, baik B₁ maupun B₂ = 180° − B₁ membentuk segitiga valid')}</text></svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Law of Sines: a / sin A = b / sin B = c / sin C = 2R (circumdiameter).',
        'Law of Cosines: c² = a² + b² − 2ab cos C reduces directly to Pythagoras when C = 90°.',
        'In acute SSA, compare a to h = b sin A: a < h gives 0 triangles, a = h gives 1 right triangle, h < a < b gives 2 triangles, and a ≥ b gives 1 triangle.',
        'Three sides only form a triangle if the sum of every pair of sides strictly exceeds the third side.',
      ],
      id: [
        'Aturan Sinus: a / sin A = b / sin B = c / sin C = 2R (diameter lingkaran luar).',
        'Aturan Kosinus: c² = a² + b² − 2ab cos C menyederhana menjadi Pythagoras saat C = 90°.',
        'Pada SSA lancip, bandingkan a dengan h = b sin A: a < h memberi 0 segitiga, a = h memberi 1 segitiga siku-siku, h < a < b memberi 2 segitiga, dan a ≥ b memberi 1 segitiga.',
        'Tiga sisi hanya membentuk segitiga bila jumlah setiap dua sisi lebih besar dari sisi ketiga.',
      ],
    },
    vocabulary: {
      en: [
        ['Oblique triangle', 'A triangle that does not contain a 90° right angle.'],
        ['Ambiguous case (SSA)', 'A configuration where two sides and a non-included angle can satisfy 0, 1, or 2 triangles.'],
        ['Circumdiameter (2R)', 'The diameter of the circle passing through all three vertices of a triangle; equal to a / sin A.'],
        ['Triangle inequality', 'The rule that the sum of any two side lengths of a triangle must be strictly greater than the third side.'],
      ],
      id: [
        ['Segitiga sembarang (oblique)', 'Segitiga yang tidak memiliki sudut siku-siku 90°.'],
        ['Kasus ambigu (SSA)', 'Susunan dua sisi dan satu sudut bukan apit yang dapat menghasilkan 0, 1, atau 2 segitiga.'],
        ['Diameter lingkaran luar (2R)', 'Diameter lingkaran yang melalui ketiga titik sudut segitiga; besarnya sama dengan a / sin A.'],
        ['Ketaksamaan segitiga', 'Aturan bahwa jumlah panjang dua sisi mana pun harus lebih besar daripada sisi ketiga.'],
      ],
    },
    misconceptions: {
      en: [
        ['The inverse sine button on a calculator always gives the only angle B.', 'sin⁻¹ returns an acute angle B₁ between 0° and 90°. You must also check its supplement B₂ = 180° − B₁ to see if A + B₂ < 180°.'],
        ['c² = a² + b² works for every triangle.', 'That formula only holds when C = 90°. Any other angle requires the −2ab cos C term.'],
      ],
      id: [
        ['Tombol arcsin di kalkulator selalu memberi satu-satunya sudut B.', 'sin⁻¹ hanya mengembalikan sudut lancip B₁ (0°–90°). Kamu juga harus memeriksa pelurusnya B₂ = 180° − B₁ apakah A + B₂ < 180°.'],
        ['c² = a² + b² berlaku untuk semua segitiga.', 'Rumus itu hanya berlaku bila C = 90°. Sudut lain memerlukan suku koreksi −2ab cos C.'],
      ],
    },
    realWorld: {
      en: [
        'Land surveyors triangulate distances across rivers and ravines using measured baseline angles and the Law of Sines.',
        'Ship and aircraft navigators combine two heading legs and the turning angle with the Law of Cosines to find the straight-line distance back to port.',
        'Robot arms calculate joint angles from link lengths and target reach using the SSS Law of Cosines.',
      ],
      id: [
        'Surveyor tanah mengukur jarak menyeberangi sungai dan jurang memakai sudut garis dasar dan Aturan Sinus.',
        'Navigator kapal dan pesawat menggabungkan dua segmen rute serta sudut belok dengan Aturan Kosinus untuk menghitung jarak lurus ke pelabuhan.',
        'Lengan robot menghitung sudut sendi dari panjang batang dan jarak target menggunakan Aturan Kosinus SSS.',
      ],
    },
    questions: {
      en: [
        { q: 'With A = 30° and b = 10, what value of a produces exactly one right triangle?', a: 'a = h = b sin 30° = 10 × 0.5 = 5.' },
        { q: 'If a = 5, b = 7, and C = 120°, is c larger or smaller than √(5² + 7²)?', a: 'Larger, because cos 120° = −0.5 makes −2ab cos C positive (+35), giving c = √109 ≈ 10.44.' },
      ],
      id: [
        { q: 'Dengan A = 30° dan b = 10, berapa nilai a agar terbentuk tepat satu segitiga siku-siku?', a: 'a = h = b sin 30° = 10 × 0,5 = 5.' },
        { q: 'Jika a = 5, b = 7, dan C = 120°, apakah c lebih besar atau lebih kecil dari √(5² + 7²)?', a: 'Lebih besar, karena cos 120° = −0,5 membuat −2ab cos C positif (+35), menghasilkan c = √109 ≈ 10,44.' },
      ],
    },
    quiz: {
      en: [
        {
          q: 'In SSA mode with acute angle A = 30° and b = 10 (so h = 5), how many valid triangles exist when a = 7?',
          options: [
            { text: '0 triangles', why: 'Since a = 7 > h = 5, the swinging arc easily reaches the base.' },
            { text: '1 triangle', why: 'Because a = 7 < b = 10, the arc intersects the positive base ray at two distinct points.' },
            { text: '2 triangles', right: true, why: 'Because h (5) < a (7) < b (10), both an acute B₁ and obtuse B₂ = 180° − B₁ form valid triangles.' },
          ],
        },
        {
          q: 'Using the Law of Cosines with a = 6, b = 8, and C = 90°, what is side c?',
          options: [
            { text: '10', right: true, why: 'cos 90° = 0, so c² = 36 + 64 − 0 = 100 and c = 10.' },
            { text: '14', why: '14 = a + b occurs only when C = 180° (a flat straight segment).' },
            { text: '√28', why: 'That uses +2ab cos C with an incorrect angle; at 90°, cos C = 0.' },
          ],
        },
        {
          q: 'Why can sides a = 2, b = 3, c = 6 never form a triangle?',
          options: [
            { text: 'Because 2 + 3 = 5 is less than 6, so the shorter sides cannot meet', right: true, why: 'The triangle inequality requires a + b > c.' },
            { text: 'Because all three sides must be equal', why: 'Scalene triangles have three unequal sides as long as the two shorter ones add up to more than the longest.' },
            { text: 'Because 6 is an even number', why: 'Parity has no effect on whether a triangle closes.' },
          ],
        },
      ],
      id: [
        {
          q: 'Pada mode SSA dengan sudut lancip A = 30° dan b = 10 (sehingga h = 5), berapa segitiga valid yang terbentuk saat a = 7?',
          options: [
            { text: '0 segitiga', why: 'Karena a = 7 > h = 5, busur ayunan jelas mencapai alas.' },
            { text: '1 segitiga', why: 'Karena a = 7 < b = 10, busur memotong sinar alas di dua titik berbeda.' },
            { text: '2 segitiga', right: true, why: 'Karena h (5) < a (7) < b (10), baik sudut lancip B₁ maupun sudut tumpul B₂ = 180° − B₁ membentuk segitiga valid.' },
          ],
        },
        {
          q: 'Dengan Aturan Kosinus untuk a = 6, b = 8, dan C = 90°, berapakah panjang sisi c?',
          options: [
            { text: '10', right: true, why: 'cos 90° = 0, sehingga c² = 36 + 64 − 0 = 100 dan c = 10.' },
            { text: '14', why: '14 = a + b hanya terjadi saat C = 180° (garis lurus datar).' },
            { text: '√28', why: 'Pada sudut 90°, cos C = 0 sehingga tidak ada pengurangan dari a² + b².' },
          ],
        },
        {
          q: 'Mengapa sisi a = 2, b = 3, c = 6 tidak pernah bisa membentuk segitiga?',
          options: [
            { text: 'Karena 2 + 3 = 5 lebih kecil daripada 6, sehingga kedua sisi pendek tidak bisa bertemu', right: true, why: 'Ketaksamaan segitiga mensyaratkan a + b > c.' },
            { text: 'Karena ketiga sisi harus sama panjang', why: 'Segitiga sembarang memiliki tiga sisi berbeda asalkan jumlah dua sisi terpendek melebihi sisi terpanjang.' },
            { text: 'Karena 6 adalah bilangan genap', why: 'Genap atau ganjil tidak menentukan bisa tidaknya segitiga terbentuk.' },
          ],
        },
      ],
    },
    teacher: {
      en: {
        goal: 'Students visualize the geometric meaning of the Law of Cosines and the SSA ambiguous case rather than memorizing disconnected formulas.',
        time: '40 minutes: 5 min demo, 20 min lab table, 15 min proof & debrief.',
        before: ['Ask students to compute h = 10 sin 30° = 5 on paper before opening SSA mode.', 'Have pairs predict how many triangles form for a = 4, 5, 7, and 11.'],
        during: ['Point out the dashed swinging arc of radius a from vertex C — students immediately see why 0, 1, or 2 intersections occur.', 'In SAS mode, have students sweep C across 90° to watch Pythagoras appear as a special case.'],
        after: ['Have students check B₁ + B₂ = 180° on their recorded SSA two-triangle row and connect it to the unit circle’s symmetry for sine.'],
        answers: ['Prediction (A=30°, b=10, h=5): a=4 → 0; a=5 → 1 right; a=7 → 2; a=11 → 1.', 'SAS (a=6, b=8): C=60° → c=7.21; C=90° → c=10.00; C=120° → c=12.17.', 'SSS (3, 4, 9): 3 + 4 < 9 violates the triangle inequality.'],
        listen: '“SSA always gives two triangles.” Have students test a ≥ b (e.g. a = 11, b = 10) and see why the second arc intersection falls behind vertex A.',
        oneDevice: 'Project SSA mode and slowly increase side a from 3 to 11 while the whole class shouts 0, 1, 2, 1 as the arc sweeps across the base ray.',
      },
      id: {
        goal: 'Siswa memahami makna geometris Aturan Kosinus dan kasus ambigu SSA secara visual, bukan sekadar menghafal rumus terpisah.',
        time: '40 menit: 5 menit demo, 20 menit tabel lab, 15 menit pembuktian & diskusi.',
        before: ['Minta siswa menghitung h = 10 sin 30° = 5 di buku sebelum membuka mode SSA.', 'Minta pasangan memprediksi banyak segitiga untuk a = 4, 5, 7, dan 11.'],
        during: ['Tunjukkan busur ayunan berjari-jari a dari titik C agar siswa langsung melihat mengapa muncul 0, 1, atau 2 perpotongan.', 'Pada mode SAS, ajak siswa menggeser C melewati 90° untuk melihat Pythagoras muncul sebagai kasus khusus.'],
        after: ['Minta siswa memeriksa B₁ + B₂ = 180° pada baris SSA dua segitiga yang mereka catat dan mengaitkannya dengan simetri sinus pada lingkaran satuan.'],
        answers: ['Prediksi (A=30°, b=10, h=5): a=4 → 0; a=5 → 1 siku-siku; a=7 → 2; a=11 → 1.', 'SAS (a=6, b=8): C=60° → c=7,21; C=90° → c=10,00; C=120° → c=12,17.', 'SSS (3, 4, 9): 3 + 4 < 9 melanggar ketaksamaan segitiga.'],
        listen: '“SSA selalu menghasilkan dua segitiga.” Ajak siswa menguji a ≥ b (mis. a = 11, b = 10) untuk melihat perpotongan kedua jatuh di belakang titik A.',
        oneDevice: 'Proyeksikan mode SSA lalu naikkan sisi a perlahan dari 3 ke 11 sementara kelas bersama-sama menyebut 0, 1, 2, 1 saat busur menyapu alas.',
      },
    },
  },
};
