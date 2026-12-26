export default {
  objectives: {
    en: [
      'Identify eigenvectors geometrically as nonzero directions where Av lies on the same line as v (Av = λv).',
      'Compute eigenvalues from the characteristic equation λ² − tr(A)λ + det(A) = 0 and relate trace and determinant to λ₁ + λ₂ and λ₁λ₂.',
      'Distinguish two real eigenspaces, defective 1-D shear eigenspaces, and pure rotations with complex eigenvalues.',
    ],
    id: [
      'Mengenali vektor eigen secara geometris sebagai arah tak nol ketika Av tetap segaris dengan v (Av = λv).',
      'Menghitung nilai eigen dari persamaan karakteristik λ² − tr(A)λ + det(A) = 0 serta mengaitkan trace dan determinan dengan λ₁ + λ₂ dan λ₁λ₂.',
      'Membedakan dua ruang eigen real, ruang eigen 1-D pada geseran, dan rotasi murni dengan nilai eigen kompleks.',
    ],
  },
  tryThis: {
    en: [
      'On Symmetric stretch, drag v slowly around the circle until Av snaps onto the dashed green or pink line. Notice that the two eigenspaces meet at 90°.',
      'Switch to Reflection (y = x). Find the eigenvector with λ = +1 (unchanged) and the one with λ = −1 (flipped completely backward).',
      'Switch to 90° rotation. Drag v through 360° — why can Av never line up with v?',
    ],
    id: [
      'Pada Regangan simetris, seret v perlahan mengelilingi lingkaran hingga Av sejajar dengan garis putus-putus hijau atau merah muda. Perhatikan kedua ruang eigen saling tegak lurus 90°.',
      'Pindah ke Refleksi (y = x). Temukan vektor eigen dengan λ = +1 (tetap) dan λ = −1 (berbalik arah penuh).',
      'Pindah ke Rotasi 90°. Putar v sejauh 360° — mengapa Av tidak pernah segaris dengan v?',
    ],
  },
  learn: {
    background: {
      en: [
        'When a 2×2 matrix A acts on a vector v, it usually rotates and stretches v into a new direction Av. Along a few special directions, however, A only scales the vector without knocking it off its span line: Av = λv. Any nonzero vector along such a line is an eigenvector, and the scaling factor λ is its eigenvalue.',
        'Rewriting Av = λv as (A − λI)v = 0 shows that nontrivial solutions exist only when det(A − λI) = 0. For a 2×2 matrix, this gives the quadratic characteristic equation λ² − tr(A)λ + det(A) = 0, where tr(A) = a + d is the trace and det(A) = ad − bc is the determinant. Therefore, λ₁ + λ₂ = tr(A) and λ₁ · λ₂ = det(A) always hold.',
        'The discriminant Δ = tr(A)² − 4 det(A) decides the geometry: Δ > 0 produces two distinct real eigenvalues and two eigenspace lines; Δ = 0 gives a repeated eigenvalue (a shear keeps only one 1-D eigenspace line); and Δ < 0 gives complex conjugate eigenvalues corresponding to rotation-plus-scaling with no real invariant line.',
      ],
      id: [
        'Saat matriks 2×2 A bekerja pada vektor v, biasanya vektor itu berputar sekaligus berubah panjang menjadi Av. Namun pada arah-arah khusus tertentu, A hanya memperpanjang, memperpendek, atau membalik vektor tanpa keluar dari garisnya: Av = λv. Vektor tak nol pada arah itu disebut vektor eigen, dan faktor skalanya λ disebut nilai eigen.',
        'Menulis ulang Av = λv menjadi (A − λI)v = 0 menunjukkan solusi tak nol hanya ada bila det(A − λI) = 0. Untuk matriks 2×2, ini menghasilkan persamaan karakteristik λ² − tr(A)λ + det(A) = 0, dengan tr(A) = a + d dan det(A) = ad − bc. Karena itu, λ₁ + λ₂ = tr(A) dan λ₁ · λ₂ = det(A) selalu berlaku.',
        'Diskriminan Δ = tr(A)² − 4 det(A) menentukan geometrinya: Δ > 0 menghasilkan dua nilai eigen real berbeda dan dua garis ruang eigen; Δ = 0 memberi nilai eigen kembar (geseran hanya menyisakan satu garis ruang eigen 1-D); dan Δ < 0 memberi nilai eigen kompleks konjugat berupa rotasi yang tidak memiliki garis invarian real.',
      ],
    },
    figure: {
      caption: {
        en: 'For most input vectors v, the transformed arrow Av points in a different direction. Along an eigenspace line, Av stays collinear with v and stretches by λ.',
        id: 'Bagi sebagian besar vektor v, hasil transformasi Av menunjuk ke arah berbeda. Di sepanjang garis ruang eigen, Av tetap segaris dengan v dan diperpanjang sebesar λ.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `<svg viewBox="0 0 400 185" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="12" fill="#e4efff" role="img" aria-label="${L('General vector turned by A versus eigenvector scaled along its line', 'Vektor umum berputar oleh A dibandingkan vektor eigen yang tetap segaris')}"><rect width="400" height="185" rx="12" fill="#0f2238"/><line x1="200" y1="16" x2="200" y2="168" stroke="#334155" stroke-width="1.5"/><text x="100" y="24" text-anchor="middle" fill="#ffd479" font-weight="700">${L('General vector v', 'Vektor biasa v')}</text><line x1="65" y1="138" x2="128" y2="96" stroke="#6ddaff" stroke-width="3"/><line x1="65" y1="138" x2="145" y2="62" stroke="#ffd479" stroke-width="3"/><text x="134" y="102" fill="#6ddaff" font-weight="700">v</text><text x="148" y="60" fill="#ffd479" font-weight="700">Av</text><text x="100" y="164" text-anchor="middle" fill="#9db7d5">${L('Direction changes', 'Arahnya berubah')}</text><text x="300" y="24" text-anchor="middle" fill="#65e7b1" font-weight="700">${L('Eigenvector (Av = λv)', 'Vektor eigen (Av = λv)')}</text><line x1="226" y1="146" x2="372" y2="54" stroke="#65e7b1" stroke-width="1.5" stroke-dasharray="5 4" opacity="0.6"/><line x1="255" y1="128" x2="305" y2="96" stroke="#6ddaff" stroke-width="3.5"/><line x1="255" y1="128" x2="352" y2="66" stroke="#65e7b1" stroke-width="2.5"/><text x="294" y="114" fill="#6ddaff" font-weight="700">v</text><text x="348" y="58" fill="#65e7b1" font-weight="700">Av = 2v</text><text x="300" y="164" text-anchor="middle" fill="#65e7b1">${L('Same line, scaled by λ', 'Segaris, diskala oleh λ')}</text></svg>`;
      },
    },
    keyIdeas: {
      en: [
        'An eigenvector v ≠ 0 satisfies Av = λv, meaning A scales v along its own line without changing its span.',
        'A negative eigenvalue (λ < 0) reverses the arrow 180° along the same line; λ = 0 squashes that direction to the origin.',
        'Always: λ₁ + λ₂ = tr(A) and λ₁ · λ₂ = det(A).',
        'Symmetric matrices (b = c) always have real eigenvalues and perpendicular eigenspaces.',
      ],
      id: [
        'Vektor eigen v ≠ 0 memenuhi Av = λv, artinya A hanya menskalakan v di sepanjang garis arahnya.',
        'Nilai eigen negatif (λ < 0) membalik panah 180° pada garis yang sama; λ = 0 memipihkan arah itu ke titik asal.',
        'Selalu berlaku: λ₁ + λ₂ = tr(A) dan λ₁ · λ₂ = det(A).',
        'Matriks simetris (b = c) selalu memiliki nilai eigen real dan ruang eigen yang saling tegak lurus.',
      ],
    },
    vocabulary: {
      en: [
        ['Eigenvector', 'A nonzero vector whose span line is unchanged by a linear transformation A.'],
        ['Eigenvalue (λ)', 'The scalar factor by which an eigenvector is stretched, shrunk, or reversed by A.'],
        ['Trace tr(A)', 'Sum of the main diagonal entries (a + d); always equals the sum of the eigenvalues.'],
        ['Characteristic polynomial', 'det(A − λI) = λ² − tr(A)λ + det(A), whose roots are the eigenvalues of A.'],
      ],
      id: [
        ['Vektor eigen', 'Vektor tak nol yang garis arahnya tidak berubah oleh transformasi linear A.'],
        ['Nilai eigen (λ)', 'Faktor skalar perpanjangan, pemendekan, atau pembalikan arah vektor eigen oleh A.'],
        ['Trace tr(A)', 'Jumlah elemen diagonal utama (a + d); selalu sama dengan jumlah nilai-nilai eigen.'],
        ['Polinomial karakteristik', 'det(A − λI) = λ² − tr(A)λ + det(A), yang akar-akarnya adalah nilai eigen A.'],
      ],
    },
    misconceptions: {
      en: [
        ['An arrow that flips 180° backward is not an eigenvector.', 'Flipping backward still stays on the exact same line — it is an eigenvector with a negative eigenvalue λ < 0.'],
        ['Every 2×2 matrix has two real eigenvectors.', 'Pure rotations (Δ < 0) have no real eigenvectors at all, and shears (Δ = 0) can have only one independent eigenvector direction.'],
      ],
      id: [
        ['Panah yang berbalik 180° bukan vektor eigen.', 'Berbalik arah tetap berada pada garis yang sama — itu adalah vektor eigen dengan nilai eigen negatif λ < 0.'],
        ['Setiap matriks 2×2 punya dua vektor eigen real.', 'Rotasi murni (Δ < 0) tidak punya vektor eigen real sama sekali, dan geseran (Δ = 0) hanya punya satu arah vektor eigen bebas.'],
      ],
    },
    realWorld: {
      en: [
        'Principal Component Analysis (PCA) finds eigenvectors of a data covariance matrix to compress high-dimensional datasets onto their most informative axes.',
        'Google’s PageRank ranks web pages using the dominant eigenvector (λ = 1) of the web’s link transition matrix.',
        'Structural engineers compute eigenvalues of bridges and skyscrapers to find natural vibration frequencies and prevent resonance.',
      ],
      id: [
        'Principal Component Analysis (PCA) mencari vektor eigen matriks kovarians untuk mereduksi dimensi data ke sumbu paling informatif.',
        'Algoritma PageRank mengurutkan halaman web menggunakan vektor eigen dominan (λ = 1) dari matriks tautan web.',
        'Insinyur struktur menghitung nilai eigen jembatan dan gedung tinggi untuk menemukan frekuensi getaran alami dan mencegah resonansi.',
      ],
    },
    questions: {
      en: [
        { q: 'For A = [[2, 0], [0, 0.5]], what are the eigenvalues, trace, and determinant?', a: 'λ₁ = 2 and λ₂ = 0.5; tr(A) = 2.5 = 2 + 0.5 and det(A) = 1.0 = 2 × 0.5.' },
        { q: 'If det(A) = 0, what must at least one eigenvalue equal?', a: 'At least one eigenvalue must be λ = 0, because λ₁ · λ₂ = det(A) = 0.' },
      ],
      id: [
        { q: 'Untuk A = [[2, 0], [0, 0,5]], berapakah nilai eigen, trace, dan determinannya?', a: 'λ₁ = 2 dan λ₂ = 0,5; tr(A) = 2,5 = 2 + 0,5 dan det(A) = 1,0 = 2 × 0,5.' },
        { q: 'Jika det(A) = 0, berapakah nilai paling tidak salah satu nilai eigennya?', a: 'Paling tidak satu nilai eigen harus λ = 0, karena λ₁ · λ₂ = det(A) = 0.' },
      ],
    },
    quiz: {
      en: [
        {
          q: 'Which preset matrix has complex eigenvalues and NO real eigenspace lines?',
          options: [
            { text: 'Symmetric stretch [[1.5, 1], [1, 1.5]]', why: 'Symmetric matrices always have real eigenvalues (here 2.5 and 0.5).' },
            { text: '90° rotation [[0, −1], [1, 0]]', right: true, why: 'Every nonzero vector rotates 90° off its line; tr = 0, det = 1, Δ = −4 < 0, giving λ = ±i.' },
            { text: 'Reflection [[0, 1], [1, 0]]', why: 'Reflections keep the mirror line fixed (λ = +1) and flip the perpendicular line (λ = −1).' },
          ],
        },
        {
          q: 'A matrix has eigenvalues λ₁ = 3 and λ₂ = −1. What are its trace and determinant?',
          options: [
            { text: 'tr(A) = 2 and det(A) = −3', right: true, why: 'tr(A) = λ₁ + λ₂ = 3 + (−1) = 2 and det(A) = λ₁λ₂ = 3 × (−1) = −3.' },
            { text: 'tr(A) = −3 and det(A) = 2', why: 'That swaps the sum (trace) and product (determinant).' },
            { text: 'tr(A) = 4 and det(A) = 3', why: 'Watch the negative sign on λ₂ = −1.' },
          ],
        },
        {
          q: 'What does an eigenvalue λ = −1 mean geometrically for its eigenvector v?',
          options: [
            { text: 'v shrinks to zero', why: 'Shrinking to zero corresponds to λ = 0.' },
            { text: 'v reverses direction 180° while keeping the same length', right: true, why: 'Av = (−1)v points exactly opposite to v along the same line.' },
            { text: 'v rotates by 90°', why: 'A 90° rotation moves v off its line, so it is not an eigenvector.' },
          ],
        },
      ],
      id: [
        {
          q: 'Matriks preset manakah yang memiliki nilai eigen kompleks dan TIDAK memiliki garis ruang eigen real?',
          options: [
            { text: 'Regangan simetris [[1,5, 1], [1, 1,5]]', why: 'Matriks simetris selalu memiliki nilai eigen real (di sini 2,5 dan 0,5).' },
            { text: 'Rotasi 90° [[0, −1], [1, 0]]', right: true, why: 'Setiap vektor tak nol berputar 90° keluar dari garisnya; tr = 0, det = 1, Δ = −4 < 0, menghasilkan λ = ±i.' },
            { text: 'Refleksi [[0, 1], [1, 0]]', why: 'Refleksi mempertahankan garis cermin (λ = +1) dan membalik garis tegak lurusnya (λ = −1).' },
          ],
        },
        {
          q: 'Suatu matriks memiliki nilai eigen λ₁ = 3 dan λ₂ = −1. Berapakah trace dan determinannya?',
          options: [
            { text: 'tr(A) = 2 dan det(A) = −3', right: true, why: 'tr(A) = λ₁ + λ₂ = 3 + (−1) = 2 dan det(A) = λ₁λ₂ = 3 × (−1) = −3.' },
            { text: 'tr(A) = −3 dan det(A) = 2', why: 'Itu menukar jumlah (trace) dan hasil kali (determinan).' },
            { text: 'tr(A) = 4 dan det(A) = 3', why: 'Perhatikan tanda negatif pada λ₂ = −1.' },
          ],
        },
        {
          q: 'Apa arti geometris nilai eigen λ = −1 bagi vektor eigennya v?',
          options: [
            { text: 'v menyusut menjadi nol', why: 'Menyusut ke nol adalah kasus λ = 0.' },
            { text: 'v berbalik arah 180° dengan panjang tetap sama', right: true, why: 'Av = (−1)v menunjuk tepat berlawanan arah dengan v di garis yang sama.' },
            { text: 'v berputar 90°', why: 'Rotasi 90° memindahkan v keluar dari garisnya sehingga bukan vektor eigen.' },
          ],
        },
      ],
    },
    teacher: {
      en: {
        goal: 'Students build geometric intuition for Av = λv before solving characteristic polynomials algebraically.',
        time: '40 minutes: 10 min vector dragging, 15 min lab comparison, 15 min algebraic link.',
        before: ['Ask students to predict whether a 90° rotation can leave any arrow pointing along its own line.'],
        during: ['Have students drag v around the unit circle on Symmetric stretch and Reflection before clicking Snap to eigenvector.', 'Point out the transformed yellow ellipse: its principal axes match the eigenvectors only when the matrix is symmetric!'],
        after: ['Have the class check tr(A) = λ₁ + λ₂ and det(A) = λ₁λ₂ on every row of their lab table.'],
        answers: ['Prediction: No nonzero real vector stays on its line under a 90° rotation (eigenvalues are ±i).', 'Symmetric stretch: λ₁ = 2.5 (45°), λ₂ = 0.5 (135°); tr = 3, det = 1.25.', 'Horizontal shear: only one eigenspace along the x-axis (0°), repeated λ = 1.'],
        listen: '“The major axis of the output ellipse is always an eigenvector.” Test Horizontal shear [[1, 1], [0, 1]] to show the sole eigenvector is along the x-axis, not the tilted major axis of the ellipse.',
        oneDevice: 'Project the canvas and let students call out angles θ while you drag v until Av turns bright green on alignment.',
      },
      id: {
        goal: 'Siswa membangun intuisi geometris untuk Av = λv sebelum menyelesaikan polinomial karakteristik secara aljabar.',
        time: '40 menit: 10 menit menyeret vektor, 15 menit perbandingan lab, 15 menit kaitan aljabar.',
        before: ['Minta siswa memprediksi apakah rotasi 90° bisa membiarkan panah tetap berada di garisnya sendiri.'],
        during: ['Minta siswa menyeret v mengelilingi lingkaran pada Regangan simetris dan Refleksi sebelum menekan Arahkan ke vektor eigen.', 'Tunjukkan elips kuning hasil transformasi: sumbu utamanya sejajar vektor eigen hanya bila matriksnya simetris.'],
        after: ['Ajak kelas memverifikasi tr(A) = λ₁ + λ₂ dan det(A) = λ₁λ₂ pada semua baris tabel lab.'],
        answers: ['Prediksi: Tidak ada vektor real tak nol yang tetap segaris saat rotasi 90° (nilai eigennya ±i).', 'Regangan simetris: λ₁ = 2,5 (45°), λ₂ = 0,5 (135°); tr = 3, det = 1,25.', 'Geseran horizontal: hanya satu ruang eigen sepanjang sumbu-x (0°), nilai eigen kembar λ = 1.'],
        listen: '“Sumbu panjang elips hasil selalu merupakan vektor eigen.” Uji Geseran horizontal [[1, 1], [0, 1]] untuk membuktikan vektor eigennya tepat di sumbu-x, bukan sumbu miring elips.',
        oneDevice: 'Proyeksikan kanvas dan minta siswa menebak sudut θ sambil kamu menyeret v sampai Av menyala hijau segaris.',
      },
    },
  },
};
