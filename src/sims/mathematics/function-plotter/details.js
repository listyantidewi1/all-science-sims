// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Write a function so that it means what you intend, with powers, brackets and fractions.',
      'Connect the numbers in a rule to features of its graph: roots, turning points and asymptotes.',
      'Predict the shape of a graph from its rule, and check the prediction.',
    ],
    id: [
      'Menulis fungsi sehingga artinya sesuai maksudmu, dengan pangkat, kurung, dan pecahan.',
      'Menghubungkan bilangan dalam aturan fungsi dengan ciri grafiknya: akar, titik balik, dan asimtot.',
      'Memprediksi bentuk grafik dari aturannya, lalu memeriksa prediksi itu.',
    ],
  },
  tryThis: {
    en: [
      'Type x^2 and then -x^2. Set Point at x to 2 for both. What changes in the output and the direction of the curve?',
      'Type 1/2x and then 1/(2x). How does the formula under the text box change, and which of the two has a vertical asymptote?',
      'Type a sin(bx). Which slider changes the height of the wave, and which one the number of waves? Find a value of b that gives exactly two waves between 0 and 2π.',
    ],
    id: [
      'Ketik x^2 lalu -x^2. Atur Titik di x ke 2 untuk keduanya. Apa yang berubah pada keluaran dan arah kurva?',
      'Ketik 1/2x lalu 1/(2x). Bagaimana rumus di bawah kotak teks berubah, dan mana yang punya asimtot tegak?',
      'Ketik a sin(bx). Penggeser mana yang mengubah tinggi gelombang, dan mana yang mengubah banyaknya gelombang? Temukan nilai b yang memberi tepat dua gelombang antara 0 dan 2π.',
    ],
  },
  // "Learn" section: the mathematics behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'A function is a rule that turns each input x into exactly one output y = f(x). Its graph is the set of all points (x, f(x)), so reading a graph is reading the rule: where the curve crosses the x-axis the output is zero (a root), where it crosses the y-axis you see f(0), and where it turns around the output stops growing and starts shrinking. Type a rule and the plotter shows how it was read, as a formula, and draws its graph. Supported parameter letters such as a and b become sliders, so you can see what that number does to the shape.',
        'In a polynomial the numbers in front of the powers are the coefficients. In the quadratic ax² + bx + c, the sign of a decides whether the parabola opens upward or downward, a larger |a| makes it narrower, and c is the y-intercept because f(0) = c. In the cubic ax³ + bx² + cx + d the leading term ax³ takes over for large |x|: with a positive, the curve falls on the far left and rises on the far right, and a real cubic with a nonzero leading coefficient always crosses the x-axis at least once. The default a = 1, b = 0, c = −4, d = 0 gives f(x) = x³ − 4x = x(x − 2)(x + 2), which is why you see roots at −2, 0 and 2.',
        'The sine wave of the examples is a·sin(bx + c) + d. Books often write it as A·sin(ωx + φ) + d: a is A, b is ω and c is φ. |A| is the amplitude (half the height of the wave); for nonzero ω the period is 2π/|ω|, so doubling |ω| halves the period, φ slides the wave left or right, and d lifts the whole wave up or down. For a·e^(bx) + d with a and b both nonzero, b decides which end approaches the line y = d, and the curve never reaches that line: that line is a horizontal asymptote, which is why e^x alone never crosses y = 0. The logarithm a·ln(x) + d is only defined for x greater than 0, so the left half stays empty.',
        'The picture is a window, not the whole graph: a parabola that opens upward rises forever, even where the curve leaves the window. Zoom or move the window to see more. The page finds roots, turning points and asymptotes by calculating many values, so they are marked with ≈ and may miss something extremely thin. A wave that is too fast for the picture is drawn as a band, and the page tells you to zoom in. Angles are in radians. Type ln(x) for the natural logarithm (base e) and log(x) for log₁₀(x). For example, log(100) = 2 because 10² = 100. This plotter uses finite-precision real numbers and samples the chosen window; it cannot guarantee to find every break or feature of every expression. For a negative x, x^(1/3) is the real cube root, as in school books.',
      ],
      id: [
        'Fungsi adalah aturan yang mengubah setiap masukan x menjadi tepat satu keluaran y = f(x). Grafiknya adalah kumpulan semua titik (x, f(x)), sehingga membaca grafik berarti membaca aturannya: di tempat kurva memotong sumbu-x keluarannya nol (akar), di tempat kurva memotong sumbu-y kamu melihat f(0), dan di tempat kurva berbalik arah keluarannya berhenti naik dan mulai turun. Ketik sebuah aturan, lalu penggambar menunjukkan bagaimana aturan itu dibaca, sebagai rumus, dan melukis grafiknya. Huruf parameter yang didukung, misalnya a dan b, menjadi penggeser, sehingga kamu bisa melihat pengaruh bilangan itu pada bentuknya.',
        'Pada polinomial, bilangan di depan pangkat disebut koefisien. Pada fungsi kuadrat ax² + bx + c, tanda a menentukan parabola membuka ke atas atau ke bawah, |a| yang lebih besar membuatnya lebih sempit, dan c adalah titik potong sumbu-y karena f(0) = c. Pada fungsi kubik ax³ + bx² + cx + d, suku pemimpin ax³ mendominasi untuk |x| besar: dengan a positif, kurva turun di ujung kiri dan naik di ujung kanan, dan fungsi kubik real dengan koefisien suku pemimpin tidak nol selalu memotong sumbu-x paling sedikit sekali. Nilai awal a = 1, b = 0, c = −4, d = 0 memberi f(x) = x³ − 4x = x(x − 2)(x + 2), itulah sebabnya akar-akarnya terlihat di −2, 0, dan 2.',
        'Gelombang sinus di daftar contoh adalah a·sin(bx + c) + d. Buku sering menulisnya sebagai A·sin(ωx + φ) + d: a adalah A, b adalah ω, dan c adalah φ. |A| adalah amplitudo (setengah tinggi gelombang); untuk ω tidak nol, periodenya 2π/|ω|, jadi menggandakan |ω| membuat periode setengahnya, φ menggeser gelombang ke kiri atau kanan, dan d mengangkat seluruh gelombang ke atas atau ke bawah. Untuk a·e^(bx) + d, tanda b menentukan pertumbuhan atau peluruhan, dan kurva tidak pernah menyentuh garis y = d: garis itu adalah asimtot mendatar, sehingga e^x saja tidak pernah memotong y = 0. Logaritma a·ln(x) + d hanya terdefinisi untuk x lebih besar dari 0, jadi sisi kirinya kosong.',
        'Gambar ini adalah jendela, bukan seluruh grafik: parabola yang membuka ke atas naik selamanya, juga di tempat kurvanya keluar dari jendela. Perbesar, perkecil, atau geser jendelanya untuk melihat lebih banyak. Halaman ini mencari akar, titik balik, dan asimtot dengan menghitung banyak nilai, jadi hasilnya ditandai ≈ dan bisa melewatkan sesuatu yang sangat tipis. Gelombang yang terlalu cepat untuk gambar ini dilukis sebagai pita, dan halaman ini memintamu memperbesar. Sudut memakai radian. Ketik ln(x) untuk logaritma natural (basis e) dan log(x) untuk log₁₀(x). Misalnya, log(100) = 2 karena 10² = 100. Penggambar ini memakai bilangan real dengan ketelitian terbatas dan mengambil sampel pada jendela yang dipilih; tidak semua celah atau ciri fungsi pasti ditemukan. Untuk x negatif, x^(1/3) adalah akar pangkat tiga real, seperti di buku sekolah.',
      ],
    },
    figure: {
      caption: {
        en: 'A graph of f(x) = x³ − 4x. Squares mark roots; diamonds mark the turning points. Follow the curve from left to right to see where it rises and falls.',
        id: 'Grafik f(x) = x³ − 4x. Persegi menandai akar; belah ketupat menandai titik balik. Ikuti kurva dari kiri ke kanan untuk melihat bagian yang naik dan turun.',
      },
      svg: (lang) => {
        const L = (en, id) => lang === 'id' ? id : en;
        const X = (x) => 180 + 55 * x, Y = (y) => 108 - 21 * y;
        const path = Array.from({ length: 241 }, (_, i) => {
          const x = -2.7 + 5.4 * i / 240;
          return `${i ? 'L' : 'M'}${X(x).toFixed(2)} ${Y(x ** 3 - 4 * x).toFixed(2)}`;
        }).join(' ');
        const roots = [-2, 0, 2].map((x) => `<rect x="${X(x)-4}" y="104" width="8" height="8" rx="1" fill="#ef4444"/>`).join('');
        const turns = [-2 / Math.sqrt(3), 2 / Math.sqrt(3)].map((x) => `<rect x="${X(x)-4.5}" y="${Y(x ** 3 - 4 * x)-4.5}" width="9" height="9" fill="#22a06b" transform="rotate(45 ${X(x)} ${Y(x ** 3 - 4 * x)})"/>`).join('');
        return `
<svg viewBox="0 0 360 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Cubic graph with three roots and two turning points', 'Grafik kubik dengan tiga akar dan dua titik balik')}">
  <style>text{font:14px system-ui,sans-serif;fill:currentColor} .axis{stroke:currentColor;stroke-opacity:.5;stroke-width:1.2}</style>
  <clipPath id="fp-learn-window"><rect x="22" y="8" width="316" height="200"/></clipPath>
  <path d="M22 108 H338 M180 8 V208" class="axis" fill="none"/>
  <path d="${path}" stroke="#3b82f6" stroke-width="3" stroke-linejoin="round" fill="none" clip-path="url(#fp-learn-window)"/>
  ${roots}${turns}
  <text x="64" y="128">−2</text><text x="186" y="128">0</text><text x="286" y="128">2</text>
  <text x="340" y="104">x</text><text x="186" y="20">y</text>
  <rect x="24" y="223" width="10" height="10" rx="1" fill="#ef4444"/>
  <text x="42" y="233">${L('Root: f(x) = 0', 'Akar: f(x) = 0')}</text>
  <rect x="212" y="223" width="10" height="10" fill="#22a06b" transform="rotate(45 217 228)"/>
  <text x="230" y="233">${L('Turning point', 'Titik balik')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'A root is an x where f(x) = 0, so it is where the graph crosses or touches the x-axis.',
        'For a polynomial, the constant term is the y-intercept, because every other term vanishes at x = 0.',
        'For large |x| the highest-power term controls the shape, so its sign and degree fix the end behaviour.',
        'In A·sin(ωx + φ) + d, A sets the height, ω the number of waves (period 2π/|ω| for nonzero ω), φ the horizontal shift and d the vertical shift.',
        'With nonzero a and b, an exponential a·e^(bx) + d approaches the line y = d but never reaches it; the logarithm exists only for x greater than 0.',
      ],
      id: [
        'Akar adalah nilai x dengan f(x) = 0, yaitu tempat grafik memotong atau menyentuh sumbu-x.',
        'Pada polinomial, suku konstanta adalah titik potong sumbu-y, karena semua suku lain bernilai nol saat x = 0.',
        'Untuk |x| besar suku berpangkat tertinggi menguasai bentuk grafik, jadi tanda dan derajatnya menentukan perilaku ujung.',
        'Pada A·sin(ωx + φ) + d, A mengatur tinggi, ω jumlah gelombang (periode 2π/|ω| jika ω tidak nol), φ pergeseran mendatar, dan d pergeseran tegak.',
        'Dengan a dan b tidak nol, eksponensial a·e^(bx) + d mendekati garis y = d tetapi tidak pernah menyentuhnya; logaritma hanya ada untuk x lebih dari 0.',
      ],
    },
    vocabulary: {
      en: [
        ['Coefficient', 'A number multiplying a term, such as the a in ax². Changing it stretches, flips or shifts the graph.'],
        ['Root (zero)', 'An input x for which f(x) = 0; graphically, a crossing of the x-axis.'],
        ['Intercept', 'Where the graph meets an axis: the y-intercept is f(0), the x-intercepts are the roots.'],
        ['Turning point', 'A point where the graph changes from rising to falling (a local maximum) or from falling to rising (a local minimum).'],
        ['End behaviour', 'What the graph does as x becomes very large or very negative; for polynomials it is decided by the leading term.'],
        ['Amplitude', 'For a sine or cosine wave, the distance from the midline to a peak: the A in A·sin(ωx + φ).'],
        ['Period', 'The width of one full wave; for sin(ωx) with nonzero ω it equals 2π/|ω|.'],
        ['Asymptote', 'A line a branch of a graph approaches as x tends to a particular value or becomes very large in magnitude. A graph can cross a horizontal asymptote elsewhere.'],
      ],
      id: [
        ['Koefisien', 'Bilangan yang mengalikan sebuah suku, misalnya a pada ax². Mengubahnya meregangkan, membalik, atau menggeser grafik.'],
        ['Akar (pembuat nol)', 'Masukan x yang membuat f(x) = 0; pada grafik, perpotongan dengan sumbu-x.'],
        ['Titik potong', 'Tempat grafik bertemu sumbu: titik potong sumbu-y adalah f(0), titik potong sumbu-x adalah akar-akarnya.'],
        ['Titik balik', 'Titik tempat grafik berubah dari naik ke turun (maksimum lokal) atau dari turun ke naik (minimum lokal).'],
        ['Perilaku ujung', 'Apa yang dilakukan grafik ketika x sangat besar atau sangat negatif; untuk polinomial ditentukan oleh suku pemimpin.'],
        ['Amplitudo', 'Untuk gelombang sinus atau kosinus, jarak dari garis tengah ke puncak: A pada A·sin(ωx + φ).'],
        ['Periode', 'Lebar satu gelombang penuh; untuk sin(ωx) dengan ω tidak nol, nilainya 2π/|ω|.'],
        ['Asimtot', 'Garis yang didekati cabang grafik saat x mendekati suatu nilai atau nilai mutlak x menjadi sangat besar. Grafik bisa memotong asimtot mendatar di tempat lain.'],
      ],
    },
    misconceptions: {
      en: [
        ['A bigger a in ax² makes the parabola wider.', 'It makes it narrower. A larger a multiplies every output by more, so the curve climbs faster away from the vertex. Values of a between 0 and 1 make it wider.'],
        ['A cubic always has three roots.', 'A real cubic always has at least one real root but may have only one, as x³ + x shows. Three real roots appear only when the curve dips back across the axis, as in x³ − 4x.'],
        ['A larger b in sin(bx) makes the wave taller.', 'The number b changes how many waves fit in the window, not their height. Height is controlled by the amplitude A.'],
        ['The exponential e^x eventually reaches zero on the left.', 'It gets closer and closer to zero but is never zero; y = 0 is an asymptote. On the screen the curve merges with the axis, which hides this.'],
      ],
      id: [
        ['Nilai a yang lebih besar pada ax² membuat parabola lebih lebar.', 'Justru lebih sempit. Nilai a yang lebih besar mengalikan setiap keluaran dengan lebih banyak, sehingga kurva menanjak lebih cepat menjauhi puncak. Nilai a antara 0 dan 1 membuatnya lebih lebar.'],
        ['Fungsi kubik selalu punya tiga akar.', 'Kubik real selalu punya paling sedikit satu akar real, tetapi bisa hanya satu, seperti pada x³ + x. Tiga akar real muncul hanya jika kurva turun kembali memotong sumbu, seperti pada x³ − 4x.'],
        ['Nilai b yang lebih besar pada sin(bx) membuat gelombang lebih tinggi.', 'Bilangan b mengubah jumlah gelombang yang muat di jendela, bukan tingginya. Tinggi diatur oleh amplitudo A.'],
        ['Eksponensial e^x akhirnya mencapai nol di sisi kiri.', 'Ia semakin dekat ke nol tetapi tidak pernah nol; y = 0 adalah asimtot. Di layar kurva menyatu dengan sumbu, dan itu menyembunyikan fakta ini.'],
      ],
    },
    realWorld: {
      en: [
        'The height of a thrown ball over time follows a downward-opening parabola; the roots are the launch and landing times.',
        'Sound and alternating current are sine waves: pitch and mains frequency set b in a·sin(bx), loudness and voltage set the amplitude a.',
        'Bacterial growth, compound interest and radioactive decay all follow a·e^(bx) + d, with b positive for growth and negative for decay.',
        'The decibel scale for loudness and the pH scale for acidity are logarithmic, which is why a·ln(x) grows so slowly for large x.',
      ],
      id: [
        'Ketinggian bola yang dilempar terhadap waktu mengikuti parabola yang membuka ke bawah; akar-akarnya adalah saat lempar dan saat mendarat.',
        'Bunyi dan arus bolak-balik adalah gelombang sinus: nada dan frekuensi listrik PLN menentukan b pada a·sin(bx), kenyaringan dan tegangan menentukan amplitudo a.',
        'Pertumbuhan bakteri, bunga majemuk, dan peluruhan radioaktif semuanya mengikuti a·e^(bx) + d, dengan b positif untuk pertumbuhan dan negatif untuk peluruhan.',
        'Skala desibel untuk kenyaringan dan skala pH untuk keasaman bersifat logaritmik, itulah sebabnya a·ln(x) tumbuh begitu lambat untuk x besar.',
      ],
    },
    questions: {
      en: [
        { q: 'With the cubic set to a = 1, b = 0, c = −4, d = 0, the roots are −2, 0 and 2. If you now raise d to 1, how many roots do you expect and why?', a: 'Still three. Raising d lifts the whole curve by 1, so the roots move but the curve still has a peak above the axis and a trough below it (the peak is at about 3.08 before lifting, the trough at about −3.08). All three crossings survive; they just shift slightly.' },
        { q: 'What is the period of 2 sin x, and what happens to the period in 2 sin(2x)?', a: 'The period of sin(bx) for b ≠ 0 is 2π/|b|. With b = 1 that is 2π ≈ 6.28, so almost two full waves fit in the window from −6 to 6. In 2 sin(2x) the period halves to π ≈ 3.14, so about four waves fit. The amplitude stays 2.' },
        { q: 'Why does the graph of a·e^(bx) + d with a = 1, b = 1, d = 0 never cross the x-axis, while the cubic always does?', a: 'e^x is positive for every x, so the output can get very close to 0 on the left but never equals or crosses it: y = 0 is an asymptote. A cubic with positive a goes to very negative values on the left and very positive values on the right, so somewhere in between it must pass through zero.' },
      ],
      id: [
        { q: 'Dengan kubik diatur ke a = 1, b = 0, c = −4, d = 0, akarnya adalah −2, 0, dan 2. Jika d dinaikkan menjadi 1, berapa akar yang kamu harapkan dan mengapa?', a: 'Tetap tiga. Menaikkan d mengangkat seluruh kurva sebesar 1, sehingga akarnya bergeser tetapi kurva masih punya puncak di atas sumbu dan lembah di bawahnya (puncak sekitar 3,08 sebelum diangkat, lembah sekitar −3,08). Ketiga perpotongan tetap ada, hanya bergeser sedikit.' },
        { q: 'Berapa periode 2 sin x, dan apa yang terjadi pada periodenya di 2 sin(2x)?', a: 'Periode sin(bx) untuk b ≠ 0 adalah 2π/|b|. Dengan b = 1 hasilnya 2π ≈ 6,28, jadi hampir dua gelombang penuh muat di jendela dari −6 sampai 6. Pada 2 sin(2x) periodenya menjadi setengah, π ≈ 3,14, jadi sekitar empat gelombang muat. Amplitudonya tetap 2.' },
        { q: 'Mengapa grafik a·e^(bx) + d dengan a = 1, b = 1, d = 0 tidak pernah memotong sumbu-x, sedangkan kubik selalu memotongnya?', a: 'e^x positif untuk setiap x, sehingga keluarannya bisa sangat dekat ke 0 di sisi kiri tetapi tidak pernah sama dengan atau melewati 0: y = 0 adalah asimtot. Kubik dengan a positif bernilai sangat negatif di kiri dan sangat positif di kanan, jadi di antaranya ia pasti melewati nol.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Type -x^2 and set Point at x to 2. What output do you read?', options: [
          { text: '4', why: 'This would be the output of (-x)^2 or x^2. The minus here is outside the square.' },
          { text: '−4', why: 'Right: first square 2, then take the negative.', right: true },
          { text: '−2', why: 'That is the output of −x; the exponent must be applied.' },
        ] },
        { q: 'What is different between 1/2x and 1/(2x) in this plotter?', options: [
          { text: 'They have exactly the same graph.', why: 'The brackets change which part is in the denominator.' },
          { text: 'The first is a line; the second is undefined at zero.', why: 'Right: the first means (1/2)·x and the second has x in its denominator.', right: true },
          { text: 'The first is undefined at zero; the second is a line.', why: 'The second expression, not the first, has x in the denominator.' },
        ] },
        { q: 'A new graph has the rule √(x − 3). Where can you draw it using real numbers?', options: [
          { text: 'For all x', why: 'The square root of a negative number has no real value.' },
          { text: 'For x ≤ 3', why: 'Then x − 3 is negative or zero, so most of these inputs have no real output.' },
          { text: 'For x ≥ 3', why: 'Right: x − 3 is zero or positive on this side.', right: true },
        ] },
        { q: 'What does log(100) mean here?', options: [
          { text: '2', why: 'Right. log is base 10, and 10² = 100.', right: true },
          { text: '4.61', why: 'That is approximately ln(100), the natural logarithm.' },
          { text: '10', why: '10 is the square root of 100, not its base-10 logarithm.' },
        ] },
      ],
      id: [
        { q: 'Ketik -x^2 dan atur Titik di x ke 2. Berapa keluaran yang kamu baca?', options: [
          { text: '4', why: 'Ini keluaran (-x)^2 atau x^2. Tanda minus di sini berada di luar pangkat dua.' },
          { text: '−4', why: 'Benar: kuadratkan 2 dahulu, lalu beri tanda negatif.', right: true },
          { text: '−2', why: 'Itu keluaran −x; pangkatnya belum dihitung.' },
        ] },
        { q: 'Apa beda 1/2x dan 1/(2x) pada penggambar ini?', options: [
          { text: 'Grafiknya persis sama.', why: 'Kurung mengubah bagian yang menjadi penyebut.' },
          { text: 'Yang pertama garis lurus; yang kedua tidak terdefinisi di nol.', why: 'Benar: yang pertama berarti (1/2)·x dan yang kedua memiliki x pada penyebutnya.', right: true },
          { text: 'Yang pertama tidak terdefinisi di nol; yang kedua garis lurus.', why: 'Ekspresi kedua, bukan yang pertama, memiliki x pada penyebutnya.' },
        ] },
        { q: 'Grafik baru mengikuti aturan √(x − 3). Di mana kamu bisa menggambarnya dengan bilangan real?', options: [
          { text: 'Untuk semua x', why: 'Akar kuadrat bilangan negatif tidak mempunyai nilai real.' },
          { text: 'Untuk x ≤ 3', why: 'Maka x − 3 negatif atau nol, sehingga sebagian besar masukan itu tidak mempunyai keluaran real.' },
          { text: 'Untuk x ≥ 3', why: 'Benar: di sisi ini x − 3 nol atau positif.', right: true },
        ] },
        { q: 'Berapa nilai log(100) di sini?', options: [
          { text: '2', why: 'Benar. Basis log adalah 10, dan 10² = 100.', right: true },
          { text: '4,61', why: 'Itu kira-kira ln(100), yaitu logaritma natural.' },
          { text: '10', why: '10 adalah akar kuadrat 100, bukan logaritma basis 10.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students connect substitution into a function to the corresponding point, shape and domain of its graph.',
        time: 'One 40-minute lesson for the prediction, lab and first two tasks. Save the sine task and tangent for older classes.',
        before: ['Ask learners to calculate f(−2) and f(2) for f(x) = x^2 privately, then write a prediction before opening the graph.'],
        during: ['Have pairs record the five inputs in the lab while keeping the rule fixed.', 'Ask them to distinguish a point with no real value from a curve that merely leaves the visible window.'],
        after: 'Compare the predictions with the recorded table, then give a new input or function to test independently.',
        answers: [
          'Lab: for x = −2, −1, 0, 1, 2 the outputs are 4, 1, 0, 1, 4. Both opposite pairs have equal outputs, so f(−x) = f(x) for the square function.',
          'Task 1: at x = 2 the outputs are 4 and −4. The first graph opens upward; the second opens downward. Both turn at (0, 0).',
          'Task 2: (1/2)·x has no vertical asymptote, whereas 1/(2x) is undefined at x = 0, its vertical asymptote.',
          'Task 3: for a sin(bx), |a| controls amplitude and |b| controls the number of waves. b = 2 gives period π, so two full waves fit between 0 and 2π. Set a to 1 if it was zero.',
        ],
        listen: 'A student may interpret −x² as (−x)² or draw a line through an undefined value. Compare the formula and the separate branches of the graph.',
        oneDevice: 'Project the graph. Students take turns picking x, predicting the output, and moving the point while another student writes the table on the board.',
      },
      id: {
        goal: 'Siswa menghubungkan substitusi ke fungsi dengan titik, bentuk, dan daerah asal grafiknya.',
        time: 'Satu jam pelajaran 40 menit untuk prediksi, lab, dan dua tugas pertama. Simpan tugas sinus dan garis singgung untuk kelas lebih tinggi.',
        before: ['Minta siswa menghitung f(−2) dan f(2) untuk f(x) = x^2 sendiri, lalu menulis prediksi sebelum membuka grafik.'],
        during: ['Minta siswa berpasangan mencatat lima masukan dalam lab tanpa mengubah aturan fungsi.', 'Minta mereka membedakan titik yang tidak bernilai real dan kurva yang hanya keluar dari jendela tampilan.'],
        after: 'Bandingkan prediksi dengan tabel hasil pengukuran, lalu berikan masukan atau fungsi baru untuk diuji sendiri.',
        answers: [
          'Lab: untuk x = −2, −1, 0, 1, 2 keluarannya 4, 1, 0, 1, 4. Kedua pasang masukan berlawanan tanda mempunyai keluaran yang sama, jadi f(−x) = f(x) untuk fungsi kuadrat ini.',
          'Tugas 1: pada x = 2 keluarannya 4 dan −4. Grafik pertama membuka ke atas; grafik kedua membuka ke bawah. Keduanya berbalik arah di (0, 0).',
          'Tugas 2: (1/2)·x tidak punya asimtot tegak, sedangkan 1/(2x) tidak terdefinisi di x = 0, yaitu asimtot tegaknya.',
          'Tugas 3: pada a sin(bx), |a| mengatur amplitudo dan |b| mengatur jumlah gelombang. b = 2 memberikan periode π, sehingga dua gelombang penuh muat antara 0 dan 2π. Atur a ke 1 jika nilainya nol.',
        ],
        listen: 'Siswa mungkin mengartikan −x² sebagai (−x)² atau menyambungkan kurva melewati nilai yang tidak terdefinisi. Bandingkan rumus dan cabang grafik yang terpisah.',
        oneDevice: 'Tampilkan grafik dengan proyektor. Siswa bergiliran memilih x, memprediksi keluaran, dan menggeser titik sementara siswa lain mencatat tabel di papan tulis.',
      },
    },
  },
};
