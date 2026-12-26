// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      "See the derivative defined geometrically as instantaneous slope.",
      "Identify where f' = 0 (turning points) and where f' is positive/negative.",
      'Compare a function with its derivative side by side.',
    ],
    id: [
      'Melihat turunan didefinisikan secara geometris sebagai kemiringan sesaat.',
      "Mengenali di mana f' = 0 (titik balik) dan di mana f' positif/negatif.",
      'Membandingkan fungsi dengan turunannya secara berdampingan.',
    ],
  },
  tryThis: {
    en: [
      'Choose x³ − 3x and drag to the peak at x = −1 — what does f\'(x) equal there?',
      'Switch to sin(x) and watch the lower graph — which familiar wave is its derivative?',
      'Type |x| in the f(x) box and move x across 0 — what happens to the tangent and to f\'(x) at the corner?',
    ],
    id: [
      'Pilih x³ − 3x dan geser ke puncak di x = −1 — berapa nilai f\'(x) di sana?',
      'Beralih ke sin(x) dan amati grafik bawah — gelombang terkenal apa turunannya?',
      'Ketik |x| pada kotak f(x) lalu geser x melewati 0 — apa yang terjadi pada garis singgung dan f\'(x) di sudut tajam itu?',
    ],
  },
  // "Learn" section: the mathematics behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'The slope of a straight line is rise over run, and it is the same everywhere on the line. A curve has no single slope: it is steep in some places and flat in others. The derivative answers the question "how steep is the curve right here?" The idea is to draw a secant line through two nearby points on the curve, measure its slope (f(x + h) − f(x))/h, and then slide the second point toward the first. As h shrinks to zero the secant settles onto a single line, the tangent, and its slope is the derivative f\'(x).',
        'The upper panel of the simulation shows the function f (blue) with a red point you can drag horizontally and the tangent line (yellow) drawn at that point. The lower panel plots f\'(x) in amber, and the red point there sits at the height equal to the slope above. So when the tangent in the top panel tilts upward, the point in the bottom panel is above zero; when the tangent is flat, the point is on the axis; when the tangent tilts downward, the point is below zero. Dragging across the whole curve traces out the derivative as a second function.',
        'Each choice in the Function menu makes a different connection visible. For x² the derivative is the straight line 2x, so the slope grows steadily as you move right. For x³ − 3x the tangent is horizontal at x = −1 and x = 1, exactly where the derivative crosses zero, and those are the local maximum and minimum. For sin(x) the derivative is cos(x): the slope is largest where the sine crosses the axis and zero at its peaks. For e^x − 1 the derivative is e^x, so the curve has the same shape as its own slope, shifted down by one.',
        'You can also type any function of x directly into the f(x) box — for example x^4 - 2x^2, ln(x), log(x) (base 10), or |x|. For built-in smooth examples the derivative formula is exact; for typed functions it is computed numerically from tiny left and right steps, so corners such as |x| at x = 0 and vertical asymptotes such as 1/x show clearly where no tangent exists. Angles are in radians, and extra letters such as a or k become sliders.',
      ],
      id: [
        'Kemiringan garis lurus adalah kenaikan dibagi pergeseran mendatar, dan nilainya sama di seluruh garis. Kurva tidak punya satu kemiringan: ia curam di beberapa tempat dan landai di tempat lain. Turunan menjawab pertanyaan "seberapa curam kurva tepat di sini?" Gagasannya: tarik garis sekan melalui dua titik berdekatan pada kurva, ukur kemiringannya (f(x + h) − f(x))/h, lalu geser titik kedua mendekati titik pertama. Saat h menyusut ke nol, sekan itu menetap menjadi satu garis, yaitu garis singgung, dan kemiringannya adalah turunan f\'(x).',
        'Panel atas simulasi menampilkan fungsi f (biru) dengan titik merah yang bisa kamu seret mendatar dan garis singgung (kuning) yang digambar di titik itu. Panel bawah menggambar f\'(x) dengan warna kuning tua, dan titik merah di sana berada pada ketinggian yang sama dengan kemiringan di atasnya. Jadi ketika garis singgung di panel atas miring ke atas, titik di panel bawah berada di atas nol; ketika garis singgung mendatar, titik itu tepat di sumbu; ketika garis singgung miring ke bawah, titik itu di bawah nol. Menyeret sepanjang kurva akan menjejaki turunan sebagai fungsi kedua.',
        'Setiap pilihan di menu Fungsi memperlihatkan hubungan yang berbeda. Untuk x² turunannya adalah garis lurus 2x, jadi kemiringan bertambah teratur saat bergerak ke kanan. Untuk x³ − 3x garis singgungnya mendatar di x = −1 dan x = 1, tepat di tempat turunan melewati nol, dan itulah maksimum dan minimum lokalnya. Untuk sin(x) turunannya adalah cos(x): kemiringan paling besar saat sinus memotong sumbu dan nol di puncaknya. Untuk e^x − 1 turunannya adalah e^x, jadi kurvanya berbentuk sama dengan kemiringannya sendiri, hanya bergeser turun satu satuan.',
        'Kamu juga bisa mengetik fungsi x apa saja langsung di kotak f(x) — misalnya x^4 - 2x^2, ln(x), log(x) (basis 10), atau |x|. Untuk contoh bawaan yang mulus rumus turunannya eksak; untuk fungsi ketikan sendiri turunannya dihitung secara numerik dari langkah kiri dan kanan yang sangat kecil, sehingga sudut tajam seperti |x| di x = 0 dan asimtot tegak seperti 1/x memperlihatkan dengan jelas di mana garis singgung tidak ada. Sudut memakai radian, dan huruf tambahan seperti a atau k menjadi penggeser.',
      ],
    },
    figure: {
      caption: {
        en: 'The secant through P and Q has slope Δy/Δx. As Q slides toward P the secant turns into the tangent at P, whose slope is the derivative f\'(x) at that point.',
        id: 'Sekan melalui P dan Q berkemiringan Δy/Δx. Saat Q digeser mendekati P, sekan berubah menjadi garis singgung di P, yang kemiringannya adalah turunan f\'(x) di titik itu.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Secant and tangent lines on a curve', 'Garis sekan dan garis singgung pada kurva')}">
  <style>text{font:12px system-ui,sans-serif;fill:currentColor}.m{fill:none;stroke:currentColor;stroke-width:1.2;opacity:.45}.s{font-size:10px;opacity:.7}</style>
  <clipPath id="w"><rect x="20" y="10" width="320" height="222"/></clipPath>
  <line x1="20" y1="215" x2="340" y2="215" class="m"/>
  <line x1="72.9" y1="12" x2="72.9" y2="232" class="m"/>
  <text x="326" y="229" class="s">x</text>
  <path d="M30 208.7 Q169.3 249.8 308.6 23.4" fill="none" stroke="#3b82f6" stroke-width="2.5"/>
  <text x="300" y="20" fill="#3b82f6">y = f(x)</text>
  <line x1="124.3" y1="222.6" x2="308.6" y2="45.6" stroke="#8b5cf6" stroke-width="1.8" stroke-dasharray="6 4" clip-path="url(#w)"/>
  <text x="236" y="50" fill="#8b5cf6">${L('secant', 'sekan')}</text>
  <text x="236" y="63" fill="#8b5cf6" class="s">${L('slope = Δy / Δx', 'kemiringan = Δy / Δx')}</text>
  <line x1="85.7" y1="232.7" x2="308.6" y2="101" stroke="#f59e0b" stroke-width="2.2" clip-path="url(#w)"/>
  <text x="258" y="128" fill="#f59e0b">${L('tangent', 'garis singgung')}</text>
  <text x="258" y="141" fill="#f59e0b" class="s">${L("slope = f'(x)", "kemiringan = f'(x)")}</text>
  <line x1="158.6" y1="189.7" x2="265.7" y2="189.7" stroke="#10b981" stroke-width="1.5"/>
  <line x1="265.7" y1="189.7" x2="265.7" y2="86.8" stroke="#10b981" stroke-width="1.5"/>
  <text x="200" y="204" fill="#10b981">Δx</text>
  <text x="271" y="142" fill="#10b981">Δy</text>
  <circle cx="158.6" cy="189.7" r="5" fill="#ef4444"/>
  <text x="140" y="183">P</text>
  <circle cx="265.7" cy="86.8" r="4.5" fill="#ef4444"/>
  <text x="252" y="82">Q</text>
  <path d="M250 96 L228 118" stroke="currentColor" stroke-width="1.2" fill="none" marker-end="url(#a)" opacity=".7"/>
  <text x="178" y="112" class="s">${L('Q slides toward P', 'Q digeser ke P')}</text>
  <defs><marker id="a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'The derivative at a point is the slope of the tangent line there: the limit of secant slopes as the two points merge.',
        "Where f is rising, f' is positive; where f is falling, f' is negative; at a local maximum or minimum, f' = 0.",
        "The derivative is itself a function: plotting the tangent slope at every x gives the curve f'(x).",
        'Basic pairs to recognise: x² goes to 2x, x³ to 3x², sin(x) to cos(x), and e^x to itself.',
        'The size of the derivative tells you how fast the output changes per unit of input, not how large the output is.',
      ],
      id: [
        'Turunan di suatu titik adalah kemiringan garis singgung di sana: limit kemiringan sekan saat kedua titik menyatu.',
        "Saat f naik, f' positif; saat f turun, f' negatif; pada maksimum atau minimum lokal, f' = 0.",
        "Turunan juga sebuah fungsi: menggambar kemiringan garis singgung di setiap x menghasilkan kurva f'(x).",
        'Pasangan dasar yang perlu dikenali: x² menjadi 2x, x³ menjadi 3x², sin(x) menjadi cos(x), dan e^x tetap e^x.',
        'Besar turunan menyatakan seberapa cepat keluaran berubah per satuan masukan, bukan seberapa besar keluarannya.',
      ],
    },
    vocabulary: {
      en: [
        ['Secant line', 'A straight line through two points on a curve; its slope is the average rate of change between them.'],
        ['Tangent line', 'The line that just touches the curve at one point and has the same direction as the curve there.'],
        ['Derivative f\'(x)', 'The slope of the tangent at x; the instantaneous rate of change of f.'],
        ['Difference quotient', 'The expression (f(x + h) − f(x))/h, the slope of a secant with horizontal gap h.'],
        ['Limit', 'The value an expression approaches as a quantity (here h) gets arbitrarily close to a target (here 0).'],
        ['Critical point', 'An x where f\'(x) = 0, the candidate location of a local maximum or minimum.'],
        ['Rate of change', 'How much the output changes for each unit change of input; speed is the rate of change of position.'],
      ],
      id: [
        ['Garis sekan', 'Garis lurus melalui dua titik pada kurva; kemiringannya adalah laju perubahan rata-rata di antara keduanya.'],
        ['Garis singgung', 'Garis yang hanya menyentuh kurva di satu titik dan searah dengan kurva di titik itu.'],
        ['Turunan f\'(x)', 'Kemiringan garis singgung di x; laju perubahan sesaat dari f.'],
        ['Hasil bagi beda', 'Ungkapan (f(x + h) − f(x))/h, yaitu kemiringan sekan dengan jarak mendatar h.'],
        ['Limit', 'Nilai yang didekati suatu ungkapan ketika sebuah besaran (di sini h) mendekati target (di sini 0) sedekat apa pun.'],
        ['Titik kritis', 'Nilai x dengan f\'(x) = 0, calon lokasi maksimum atau minimum lokal.'],
        ['Laju perubahan', 'Seberapa besar keluaran berubah untuk setiap satuan perubahan masukan; kelajuan adalah laju perubahan posisi.'],
      ],
    },
    misconceptions: {
      en: [
        ['The derivative is large where the function is large.', "Size and steepness are different. At the top of x³ − 3x the function is at a local high but f' = 0, and sin(x) has its biggest slope where it equals zero."],
        ["If f' = 0 at a point, that point must be a maximum or minimum.", 'Not always. For x³ the slope is zero at x = 0 but the curve keeps rising through it. A zero slope is only a candidate; you must check whether the sign of f\' changes.'],
        ['A tangent line touches the curve at exactly one point and never crosses it.', 'Tangency is about matching direction at one point. The tangent to x³ − 3x at x = 0 crosses the curve there, and a tangent can meet the curve again far away.'],
        ["The derivative is the change in y.", 'It is the change in y per unit change in x, a ratio. Doubling the vertical scale of a graph does not change what the derivative means.'],
      ],
      id: [
        ['Turunan besar ketika nilai fungsinya besar.', "Ukuran dan kecuraman itu berbeda. Di puncak x³ − 3x nilai fungsi tinggi secara lokal tetapi f' = 0, dan sin(x) punya kemiringan terbesar justru saat nilainya nol."],
        ["Jika f' = 0 di suatu titik, titik itu pasti maksimum atau minimum.", 'Tidak selalu. Untuk x³ kemiringan nol di x = 0 tetapi kurva terus naik melewatinya. Kemiringan nol hanyalah calon; kamu harus memeriksa apakah tanda f\' berubah.'],
        ['Garis singgung menyentuh kurva tepat di satu titik dan tidak pernah memotongnya.', 'Menyinggung berarti searah di satu titik. Garis singgung x³ − 3x di x = 0 memotong kurva di titik itu, dan garis singgung bisa bertemu kurva lagi di tempat yang jauh.'],
        ['Turunan adalah perubahan y.', 'Turunan adalah perubahan y per satuan perubahan x, sebuah perbandingan. Menggandakan skala tegak grafik tidak mengubah makna turunan.'],
      ],
    },
    realWorld: {
      en: [
        'A speedometer shows the derivative of distance with respect to time; the odometer shows the distance itself.',
        'In economics, marginal cost is the derivative of total cost: the extra cost of producing one more unit.',
        'Weather reports quote the rate at which temperature is rising or falling, which is a derivative of temperature over time.',
        'Engineers find the strongest or cheapest design by locating where the derivative of a cost or stress function is zero.',
      ],
      id: [
        'Spidometer menunjukkan turunan jarak terhadap waktu; odometer menunjukkan jaraknya sendiri.',
        'Dalam ekonomi, biaya marginal adalah turunan biaya total: tambahan biaya untuk memproduksi satu unit lagi.',
        'Laporan cuaca menyebut laju kenaikan atau penurunan suhu, yang merupakan turunan suhu terhadap waktu.',
        'Insinyur menemukan rancangan terkuat atau termurah dengan mencari tempat turunan fungsi biaya atau tegangan bernilai nol.',
      ],
    },
    questions: {
      en: [
        { q: 'Select x² and drag the point to x = 1.5. What value does the simulation show for f\'(x), and how could you check it with a secant?', a: "f'(1.5) = 2 × 1.5 = 3. A check: the secant from x = 1.5 to x = 1.6 has slope (2.56 − 2.25)/0.1 = 3.1, already close to 3; a smaller gap gives a slope even closer to 3." },
        { q: 'For x³ − 3x, at which x values is the tangent horizontal, and which one is the local maximum?', a: "f'(x) = 3x² − 3 = 0 gives x = −1 and x = 1. At x = −1, f = 2 and the slope changes from positive to negative, so it is the local maximum; at x = 1, f = −2 and it is the local minimum." },
        { q: 'When the function is sin(x), the lower panel shows cos(x). Explain, using the tangent line, why the derivative is zero at x = π/2.', a: 'At x = π/2 the sine reaches its peak value 1. Just before the peak the curve is still rising and just after it is falling, so at the peak itself the tangent is horizontal, and a horizontal line has slope 0. That matches cos(π/2) = 0.' },
      ],
      id: [
        { q: 'Pilih x² dan seret titik ke x = 1,5. Berapa nilai f\'(x) yang ditampilkan simulasi, dan bagaimana memeriksanya dengan sekan?', a: "f'(1,5) = 2 × 1,5 = 3. Pemeriksaan: sekan dari x = 1,5 ke x = 1,6 berkemiringan (2,56 − 2,25)/0,1 = 3,1, sudah dekat ke 3; jarak yang lebih kecil memberi kemiringan yang lebih dekat lagi ke 3." },
        { q: 'Untuk x³ − 3x, pada nilai x berapa garis singgungnya mendatar, dan mana yang merupakan maksimum lokal?', a: "f'(x) = 3x² − 3 = 0 memberi x = −1 dan x = 1. Di x = −1, f = 2 dan kemiringan berubah dari positif ke negatif, jadi itu maksimum lokal; di x = 1, f = −2 dan itu minimum lokal." },
        { q: 'Ketika fungsinya sin(x), panel bawah menampilkan cos(x). Jelaskan, dengan garis singgung, mengapa turunannya nol di x = π/2.', a: 'Di x = π/2 sinus mencapai puncaknya, 1. Sesaat sebelum puncak kurva masih naik dan sesaat sesudahnya turun, jadi tepat di puncak garis singgungnya mendatar, dan garis mendatar berkemiringan 0. Ini cocok dengan cos(π/2) = 0.' },
      ],
    },
    quiz: {
      en: [
        { q: 'In the sim, choose x³ − 3x and set Point x to 0. What is f\'(0)?', options: [
          { text: '0', why: 'f(0) = 0, but the curve is falling steeply through the origin, so the slope is not zero.' },
          { text: '−3', why: 'Right. Since f\'(x) = 3x² − 3, at x = 0 the tangent slopes downward with gradient −3.', right: true },
          { text: '3', why: 'That has the wrong sign: the curve drops from left to right at x = 0.' },
        ] },
        { q: 'Where a smooth curve turns from rising to falling (a local peak), what does the graph of f\'(x) do?', options: [
          { text: 'It also reaches a peak.', why: 'A peak of f is where the slope flattens to zero, not where the slope is largest.' },
          { text: 'It crosses zero from positive to negative.', why: 'Right. Before the peak f rises (f\' > 0), at the peak f\' = 0, and after it f falls (f\' < 0).', right: true },
          { text: 'It stays positive.', why: 'If f\' stayed positive, the curve would keep rising instead of turning downward.' },
        ] },
        { q: 'Type |x| in the sim. Why is there no tangent slope at x = 0?', options: [
          { text: 'Because |0| = 0.', why: 'Many functions equal 0 at x = 0 and still have a tangent, such as x² or sin(x).' },
          { text: 'Because the left slope is −1 and the right slope is +1, so they do not meet at one tangent.', why: 'Right. A sharp corner has two different one-sided slopes, so the derivative does not exist there.', right: true },
          { text: 'Because the curve goes to infinity.', why: '|x| is continuous and finite at 0; the issue is the sharp corner, not an asymptote.' },
        ] },
        { q: 'A runner\'s distance-time graph becomes flatter between 10 s and 20 s. What happens to the runner\'s speed (the derivative)?', options: [
          { text: 'It decreases.', why: 'Right. Speed is the slope of distance vs time, so a flatter curve means lower speed.', right: true },
          { text: 'It increases.', why: 'A steeper curve would mean faster speed, not a flatter one.' },
          { text: 'It stays constant because distance is still growing.', why: 'Distance can keep growing while its rate of growth slows down.' },
        ] },
      ],
      id: [
        { q: 'Di simulasi, pilih x³ − 3x dan atur Titik x ke 0. Berapa f\'(0)?', options: [
          { text: '0', why: 'f(0) = 0, tetapi kurva sedang turun curam melewati titik asal, jadi kemiringannya bukan nol.' },
          { text: '−3', why: 'Benar. Karena f\'(x) = 3x² − 3, di x = 0 garis singgung miring turun dengan gradien −3.', right: true },
          { text: '3', why: 'Tandanya terbalik: kurva turun dari kiri ke kanan di x = 0.' },
        ] },
        { q: 'Ketika kurva mulus berbalik dari naik menjadi turun (puncak lokal), apa yang dilakukan grafik f\'(x)?', options: [
          { text: 'Ikut mencapai puncak.', why: 'Puncak f adalah tempat kemiringan mendatar menjadi nol, bukan tempat kemiringan terbesar.' },
          { text: 'Memotong nol dari positif ke negatif.', why: 'Benar. Sebelum puncak f naik (f\' > 0), di puncak f\' = 0, dan sesudahnya f turun (f\' < 0).', right: true },
          { text: 'Tetap positif.', why: 'Jika f\' tetap positif, kurva akan terus naik, tidak berbalik turun.' },
        ] },
        { q: 'Ketik |x| di simulasi. Mengapa tidak ada kemiringan garis singgung di x = 0?', options: [
          { text: 'Karena |0| = 0.', why: 'Banyak fungsi bernilai 0 di x = 0 namun tetap punya garis singgung, misalnya x² atau sin(x).' },
          { text: 'Karena kemiringan kiri −1 dan kemiringan kanan +1, sehingga tidak bertemu menjadi satu garis singgung.', why: 'Benar. Sudut tajam memiliki dua kemiringan sisi yang berbeda, jadi turunannya tidak ada di sana.', right: true },
          { text: 'Karena kurvanya menuju tak hingga.', why: '|x| kontinu dan berhingga di 0; masalahnya adalah sudut tajam, bukan asimtot.' },
        ] },
        { q: 'Grafik jarak-waktu seorang pelari makin melandai antara detik ke-10 dan ke-20. Apa yang terjadi pada kelajuannya (turunannya)?', options: [
          { text: 'Menurun.', why: 'Benar. Kelajuan adalah kemiringan grafik jarak terhadap waktu, jadi kurva lebih landai berarti kelajuan lebih kecil.', right: true },
          { text: 'Meningkat.', why: 'Kurva yang lebih curam berarti kelajuan lebih besar, bukan lebih landai.' },
          { text: 'Tetap sama karena jaraknya masih bertambah.', why: 'Jarak bisa tetap bertambah sementara laju pertambahannya melambat.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students connect the tilt of a curve\'s tangent line to the sign and height of the derivative graph f\'(x), including corners where no derivative exists.',
        time: '35–45 minutes for the lab, Try this tasks, and Check yourself quiz.',
        before: [
          'Sketch a simple hill on the board and ask where a cyclist pedals uphill, coasts level, and rolls downhill.',
          'Have students write their prediction for x³ − 3x before touching the slider.',
        ],
        during: [
          'Let pairs record the five points of x³ − 3x, checking the sign of f\'(x) on each interval.',
          'Ask students to type |x| and x^2 + 2 and compare how adding a constant shifts f(x) without changing f\'(x).',
        ],
        after: 'Summarise the sign table: rising ↔ f\' > 0, turning ↔ f\' = 0, falling ↔ f\' < 0, corner ↔ f\' jumps.',
        answers: [
          'Lab x³ − 3x: at x = −1.5, f = 1.13, f\' = 3.75; at −1, f = 2, f\' = 0; at 0, f = 0, f\' = −3; at 1, f = −2, f\' = 0; at 1.5, f = −1.13, f\' = 3.75.',
          'sin(x): at x = 0, f = 0, f\' = 1; near π/2 ≈ 1.55, f ≈ 1, f\' ≈ 0.02; at x = 3, f ≈ 0.14, f\' ≈ −0.99 (cosine wave).',
          '|x|: f\'(−1) = −1, no tangent at x = 0, f\'(1) = +1.',
        ],
        listen: '"f\'(x) is largest at the top of the hill." Point directly at the yellow horizontal tangent at x = −1 and compare it with the steep tangent at x = 0.',
        oneDevice: 'Project the sim, cover the lower panel with a card, move x along sin(x), and ask the class to show positive/zero/negative slope with thumbs before revealing the lower graph.',
      },
      id: {
        goal: 'Siswa menghubungkan kemiringan garis singgung kurva dengan tanda dan tinggi grafik turunan f\'(x), termasuk sudut tajam yang tidak memiliki turunan.',
        time: '35–45 menit untuk lab, tugas Coba ini, dan kuis Uji dirimu.',
        before: [
          'Gambar bukit sederhana di papan tulis dan tanyakan di mana pesepeda menanjak, mendatar, dan menurun.',
          'Minta siswa menulis prediksi untuk x³ − 3x sebelum menggeser slider.',
        ],
        during: [
          'Minta siswa berpasangan mencatat lima titik pada x³ − 3x dan memeriksa tanda f\'(x) di tiap selang.',
          'Ajak siswa mengetik |x| dan x^2 + 2 lalu mengamati bahwa menambah konstanta menggeser f(x) tanpa mengubah f\'(x).',
        ],
        after: 'Rangkum tabel tanda: naik ↔ f\' > 0, titik balik ↔ f\' = 0, turun ↔ f\' < 0, sudut tajam ↔ f\' melompat.',
        answers: [
          'Lab x³ − 3x: di x = −1,5, f = 1,13, f\' = 3,75; di −1, f = 2, f\' = 0; di 0, f = 0, f\' = −3; di 1, f = −2, f\' = 0; di 1,5, f = −1,13, f\' = 3,75.',
          'sin(x): di x = 0, f = 0, f\' = 1; dekat π/2 ≈ 1,55, f ≈ 1, f\' ≈ 0,02; di x = 3, f ≈ 0,14, f\' ≈ −0,99 (gelombang kosinus).',
          '|x|: f\'(−1) = −1, tidak ada garis singgung di x = 0, f\'(1) = +1.',
        ],
        listen: '"f\'(x) paling besar di puncak bukit." Tunjuk garis singgung kuning yang mendatar di x = −1 lalu bandingkan dengan garis singgung curam di x = 0.',
        oneDevice: 'Proyeksikan simulasi, tutup panel bawah, geser x sepanjang sin(x), dan minta kelas menunjukkan tanda kemiringan (naik/nol/turun) dengan ibu jari sebelum membuka grafik bawah.',
      },
    },
  },
};
