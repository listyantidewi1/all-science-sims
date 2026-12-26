export default {
  objectives: {
    en: [
      'Compute a single 3×3 convolution output pixel by multiplying each neighbor by its kernel weight and summing.',
      'Distinguish smoothing kernels (weights sum to 1), sharpening kernels (center boost > 1, sum = 1), and edge detectors (weights sum to 0).',
      'Connect classic image filters to feature-extraction layers inside Convolutional Neural Networks (CNNs).',
    ],
    id: [
      'Menghitung satu piksel keluaran konvolusi 3×3 dengan mengalikan tiap piksel tetangga dengan bobot kernel lalu menjumlahkannya.',
      'Membedakan kernel penghalus (jumlah bobot 1), penajam (pusat > 1, jumlah 1), dan pendeteksi tepi (jumlah bobot 0).',
      'Menghubungkan filter citra klasik dengan lapisan ekstraksi fitur pada Convolutional Neural Network (CNN).',
    ],
  },
  tryThis: {
    en: [
      'Pick House with Sobel X, then click a vertical wall edge vs the flat sky. Notice why flat areas drop to 0 while vertical edges glow bright.',
      'Compare Sobel X and Sobel Y on Checkerboard. Which kernel highlights vertical edges and which highlights horizontal edges?',
      'Switch to Box Blur and press Scan pixels to watch the 3×3 averaging window sweep across the image.',
    ],
    id: [
      'Pilih Rumah dengan Sobel X, lalu klik tepi dinding vertikal dibanding langit yang rata. Amati mengapa area rata menjadi 0 sedangkan tepi vertikal menyala terang.',
      'Bandingkan Sobel X dan Sobel Y pada Papan Catur. Kernel mana yang menyorot tepi vertikal dan mana yang menyorot tepi horizontal?',
      'Pindah ke Kabur Kotak lalu tekan Pindai piksel untuk melihat jendela rata-rata 3×3 menyapu seluruh citra.',
    ],
  },
  learn: {
    background: {
      en: [
        'Digital images are grids of numbers representing pixel brightness (0 = black, 255 = white). Image convolution transforms an image by sliding a small matrix of weights — called a kernel or filter — across every pixel. At each position, the nine overlapping pixels are multiplied by the nine kernel weights and summed together to produce one output pixel.',
        'The pattern of weights decides what the filter does. A Box Blur puts 1/9 in every cell so each output pixel becomes the average of its neighborhood, smoothing away sharp jumps. A Sharpen kernel puts a positive weight at the center (5) and subtracts its four neighbors (−1), exaggerating local differences while keeping the total weight equal to 1 so overall brightness stays balanced.',
        'Edge-detection kernels such as Sobel X, Sobel Y, and Laplacian have weights that add up to 0. On any uniform flat patch, positive and negative weights cancel to exactly 0 (black), while across a sharp brightness boundary the difference produces a large magnitude (bright edge). Modern AI vision models (CNNs) stack dozens of learned convolution kernels to detect edges, textures, and objects automatically.',
      ],
      id: [
        'Citra digital adalah kisi angka yang menyatakan kecerahan piksel (0 = hitam, 255 = putih). Konvolusi citra mengubah gambar dengan menggeser matriks bobot kecil — disebut kernel atau filter — ke setiap piksel. Di tiap posisi, sembilan piksel yang tumpang tindih dikalikan dengan sembilan bobot kernel lalu dijumlahkan untuk menghasilkan satu piksel keluaran.',
        'Pola bobot menentukan efek filter. Kabur Kotak (Box Blur) menaruh 1/9 di tiap sel sehingga tiap piksel keluaran menjadi rata-rata tetangganya dan menghaluskan batas tajam. Kernel Pertajam (Sharpen) memberi bobot besar di tengah (5) sambil mengurangi empat tetangganya (−1), mempertegas perbedaan lokal sambil menjaga jumlah total bobot tetap 1 agar kecerahan rata-rata stabil.',
        'Kernel pendeteksi tepi seperti Sobel X, Sobel Y, dan Laplacian memiliki jumlah bobot tepat 0. Pada area seragam yang rata, bobot positif dan negatif saling meniadakan menjadi 0 (hitam), sedangkan pada batas kecerahan yang tajam selisihnya menghasilkan nilai besar (tepi terang). Model visi AI modern (CNN) menumpuk puluhan kernel konvolusi yang dipelajari otomatis untuk mendeteksi tepi, tekstur, dan objek.',
      ],
    },
    figure: {
      caption: {
        en: 'A 3×3 sliding window multiplies each neighbor pixel by its matching kernel weight and sums all nine products to compute the center output pixel.',
        id: 'Jendela geser 3×3 mengalikan tiap piksel tetangga dengan bobot kernel yang bersesuaian lalu menjumlahkan kesembilan hasilnya untuk piksel keluaran di tengah.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `<svg viewBox="0 0 400 175" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="12" fill="#e4efff" role="img" aria-label="${L('3x3 image patch multiplied by 3x3 kernel producing one output pixel', 'Potongan citra 3x3 dikalikan kernel 3x3 menghasilkan satu piksel keluaran')}"><rect width="400" height="175" rx="12" fill="#0f2238"/><text x="72" y="24" text-anchor="middle" fill="#6ddaff" font-weight="700">${L('3×3 Patch', 'Area 3×3')}</text><rect x="24" y="34" width="96" height="96" fill="#1e293b" stroke="#ffd479" stroke-width="2"/><line x1="56" y1="34" x2="56" y2="130" stroke="#475569"/><line x1="88" y1="34" x2="88" y2="130" stroke="#475569"/><line x1="24" y1="66" x2="120" y2="66" stroke="#475569"/><line x1="24" y1="98" x2="120" y2="98" stroke="#475569"/><text x="40" y="55" text-anchor="middle">20</text><text x="72" y="55" text-anchor="middle">20</text><text x="104" y="55" text-anchor="middle">200</text><text x="40" y="87" text-anchor="middle">20</text><text x="72" y="87" text-anchor="middle" fill="#6ddaff" font-weight="700">200</text><text x="104" y="87" text-anchor="middle">200</text><text x="40" y="119" text-anchor="middle">20</text><text x="72" y="119" text-anchor="middle">200</text><text x="104" y="119" text-anchor="middle">200</text><text x="137" y="88" text-anchor="middle" font-size="18" fill="#ffd479">*</text><text x="200" y="24" text-anchor="middle" fill="#ffd479" font-weight="700">Sobel X</text><rect x="152" y="34" width="96" height="96" fill="#1e293b" stroke="#6ddaff" stroke-width="2"/><line x1="184" y1="34" x2="184" y2="130" stroke="#475569"/><line x1="216" y1="34" x2="216" y2="130" stroke="#475569"/><line x1="152" y1="66" x2="248" y2="66" stroke="#475569"/><line x1="152" y1="98" x2="248" y2="98" stroke="#475569"/><text x="168" y="55" text-anchor="middle" fill="#ff93a5">-1</text><text x="200" y="55" text-anchor="middle" fill="#94a3b8">0</text><text x="232" y="55" text-anchor="middle" fill="#65e7b1">+1</text><text x="168" y="87" text-anchor="middle" fill="#ff93a5">-2</text><text x="200" y="87" text-anchor="middle" fill="#94a3b8">0</text><text x="232" y="87" text-anchor="middle" fill="#65e7b1">+2</text><text x="168" y="119" text-anchor="middle" fill="#ff93a5">-1</text><text x="200" y="119" text-anchor="middle" fill="#94a3b8">0</text><text x="232" y="119" text-anchor="middle" fill="#65e7b1">+1</text><text x="266" y="88" text-anchor="middle" font-size="18" fill="#65e7b1">=</text><rect x="284" y="56" width="94" height="52" rx="8" fill="#14532d" stroke="#65e7b1" stroke-width="2"/><text x="331" y="79" text-anchor="middle" fill="#65e7b1" font-weight="700">Σ = 720</text><text x="331" y="97" text-anchor="middle" fill="#e4efff" font-size="11">${L('Clamp → 255', 'Batas → 255')}</text><text x="200" y="158" text-anchor="middle" fill="#9db7d5">${L('Large difference across left &amp; right columns → bright vertical edge', 'Selisih besar antara kolom kiri &amp; kanan → tepi vertikal terang')}</text></svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Every output pixel is a weighted linear combination of its 3×3 neighborhood, clamped to 0–255.',
        'Kernels whose weights sum to 1 (Box Blur, Gaussian, Sharpen) preserve overall average image brightness.',
        'Edge-detection kernels have weights summing to 0 so flat regions vanish while steep gradients stand out.',
        'Border pixels need a boundary policy (here edge clamping repeats the nearest border pixel).',
      ],
      id: [
        'Setiap piksel keluaran adalah kombinasi linear berbobot dari lingkungan 3×3-nya, dibatasi ke rentang 0–255.',
        'Kernel dengan jumlah bobot 1 (Kabur Kotak, Gaussian, Pertajam) mempertahankan kecerahan rata-rata gambar.',
        'Kernel pendeteksi tepi berjumlah bobot 0 sehingga area rata menghilang sementara gradien tajam menonjol.',
        'Piksel tepi memerlukan aturan batas (di sini penjepitan batas mengulang piksel pinggir terdekat).',
      ],
    },
    vocabulary: {
      en: [
        ['Kernel (filter)', 'A small matrix of numeric weights slid across an image to compute filtered pixels.'],
        ['Convolution', 'The multiply-and-sum sliding window operation producing a new filtered image or feature map.'],
        ['Edge clamping', 'Handling image boundaries by reusing the closest edge pixel whenever the 3×3 window steps outside the image.'],
        ['Feature map', 'The output grid produced by applying a convolution kernel inside a Convolutional Neural Network.'],
      ],
      id: [
        ['Kernel (filter)', 'Matriks kecil berisi bobot angka yang digeser melintasi citra untuk menghitung piksel terfilter.'],
        ['Konvolusi', 'Operasi jendela geser kali-dan-jumlah yang menghasilkan citra terfilter atau peta fitur baru.'],
        ['Penjepitan batas (edge clamping)', 'Cara menangani tepi citra dengan mengulang piksel pinggir terdekat saat jendela 3×3 melewati batas gambar.'],
        ['Peta fitur (feature map)', 'Kisi keluaran hasil penerapan kernel konvolusi di dalam Convolutional Neural Network.'],
      ],
    },
    misconceptions: {
      en: [
        ['Blurring invents new detail or raises resolution.', 'Blurring averages neighboring pixels together, which irreversibly smooths away high-frequency detail and lowers contrast.'],
        ['Each output pixel updates the input grid immediately in place.', 'True convolution reads strictly from the original input grid so neighboring calculations never interfere with one another.'],
      ],
      id: [
        ['Pengaburan (blur) menambah detail baru atau menaikkan resolusi.', 'Pengaburan merata-ratakan piksel bertetangga sehingga mengurangi detail tajam dan menurunkan kontras.'],
        ['Setiap piksel keluaran langsung menimpa kisi masukan saat pemindaian.', 'Konvolusi sejati selalu membaca dari kisi masukan asli agar perhitungan piksel tetangga tidak saling memengaruhi.'],
      ],
    },
    realWorld: {
      en: [
        'Smartphone cameras apply Gaussian-style denoising kernels in low light and sharpening kernels to make photos crisp.',
        'Self-driving cars and lane-keeping systems run Sobel-like edge detectors and learned CNN kernels to find road lines and pedestrians.',
        'Medical scanners use edge-enhancement and smoothing filters on X-ray and MRI slices to highlight fractures or tumors.',
      ],
      id: [
        'Kamera ponsel menerapkan kernel penghalus mirip Gaussian saat cahaya redup dan kernel penajam agar foto tampak jelas.',
        'Mobil otonom dan sistem penjaga jalur memakai detektor tepi mirip Sobel serta kernel CNN untuk mengenali marka jalan dan pejalan kaki.',
        'Pemindai medis memakai filter penguat tepi dan penghalus pada citra sinar-X dan MRI untuk menonjolkan retakan tulang atau jaringan.',
      ],
    },
    questions: {
      en: [
        { q: 'If all nine pixels in a 3×3 window equal 150, what does Box Blur output? What does Laplacian output?', a: 'Box Blur outputs 150 (sum of weights = 1), while Laplacian outputs 0 (sum of weights = 0).' },
        { q: 'Why does Gaussian Blur look smoother than Box Blur?', a: 'Gaussian gives higher weight (4/16) to the center pixel and smaller weights (1/16) to the diagonal corners, avoiding blocky artifacts.' },
      ],
      id: [
        { q: 'Jika kesembilan piksel dalam jendela 3×3 bernilai 150, berapa keluaran Kabur Kotak dan berapa keluaran Laplacian?', a: 'Kabur Kotak menghasilkan 150 (jumlah bobot = 1), sedangkan Laplacian menghasilkan 0 (jumlah bobot = 0).' },
        { q: 'Mengapa Kabur Gaussian tampak lebih halus daripada Kabur Kotak?', a: 'Gaussian memberi bobot terbesar (4/16) pada piksel tengah dan bobot terkecil (1/16) pada sudut diagonal sehingga tidak menimbulkan efek kotak kasar.' },
      ],
    },
    quiz: {
      en: [
        {
          q: 'What is the output of Sobel X on a completely flat region where every pixel has brightness 180?',
          options: [
            { text: '180', why: 'Sobel X weights sum to 0, not 1.' },
            { text: '0 (black)', right: true, why: '(−1−2−1 + 1+2+1) × 180 = 0 × 180 = 0, so flat areas vanish.' },
            { text: '255 (white)', why: 'Bright output appears only where left and right columns differ strongly.' },
          ],
        },
        {
          q: 'Why do the weights of a Box Blur kernel each equal 1/9?',
          options: [
            { text: 'So the nine weights sum to 1 and overall image brightness stays unchanged', right: true, why: '9 × (1/9) = 1 guarantees a uniform patch keeps its exact brightness.' },
            { text: 'To make the image nine times brighter', why: 'Without dividing by 9, the image would clip to pure white (255).' },
            { text: 'To detect vertical edges only', why: 'All equal weights average symmetrically in every direction.' },
          ],
        },
        {
          q: 'Which filter responds strongly to horizontal boundaries (bright above, dark below)?',
          options: [
            { text: 'Sobel Y', right: true, why: 'Sobel Y puts −1, −2, −1 on the top row and +1, +2, +1 on the bottom row to measure vertical brightness jumps across horizontal edges.' },
            { text: 'Identity', why: 'Identity copies the center pixel unchanged.' },
            { text: 'Box Blur', why: 'Box Blur softens boundaries instead of highlighting them.' },
          ],
        },
      ],
      id: [
        {
          q: 'Berapakah keluaran Sobel X pada area rata yang semua pikselnya bernilai 180?',
          options: [
            { text: '180', why: 'Jumlah bobot Sobel X adalah 0, bukan 1.' },
            { text: '0 (hitam)', right: true, why: '(−1−2−1 + 1+2+1) × 180 = 0 × 180 = 0, sehingga area rata menjadi hitam.' },
            { text: '255 (putih)', why: 'Keluaran terang hanya muncul saat kolom kiri dan kanan berbeda tajam.' },
          ],
        },
        {
          q: 'Mengapa tiap bobot kernel Kabur Kotak (Box Blur) bernilai 1/9?',
          options: [
            { text: 'Agar kesembilan bobot berjumlah 1 sehingga kecerahan rata-rata gambar tetap terjaga', right: true, why: '9 × (1/9) = 1 memastikan area seragam mempertahankan kecerahannya.' },
            { text: 'Agar gambar sembilan kali lebih terang', why: 'Tanpa pembagi 9, hampir semua piksel akan mentok menjadi putih (255).' },
            { text: 'Untuk mendeteksi tepi vertikal saja', why: 'Bobot seragam merata-ratakan ke segala arah secara simetris.' },
          ],
        },
        {
          q: 'Filter mana yang bereaksi kuat terhadap batas horizontal (terang di atas, gelap di bawah)?',
          options: [
            { text: 'Sobel Y', right: true, why: 'Sobel Y menempatkan −1, −2, −1 di baris atas dan +1, +2, +1 di baris bawah untuk mengukur lonjakan kecerahan melintasi tepi horizontal.' },
            { text: 'Identitas', why: 'Identitas hanya menyalin piksel tengah tanpa mengubahnya.' },
            { text: 'Kabur Kotak', why: 'Kabur Kotak justru melembutkan batas tepi, bukan menonjolkannya.' },
          ],
        },
      ],
    },
    teacher: {
      en: {
        goal: 'Students demystify photo filters and CNN layers by computing concrete 3×3 dot products on a 10×10 pixel grid.',
        time: '35 minutes: 5 min demo, 20 min pixel inspection & lab, 10 min CNN connection.',
        before: ['Ask students to predict what Sobel X outputs on a flat region of 200s before opening the sim.'],
        during: ['Have students tap both a flat interior pixel and a wall edge on House and verify at least one 9-term sum by hand.', 'Compare Box Blur vs Sharpen contrast σ in the recorded table.'],
        after: ['Group kernels on the board by weight sum (sum = 1 vs sum = 0) and explain that CNNs learn these 9 numbers automatically during training.'],
        answers: ['Prediction: 0 (black), because (−1−2−1+1+2+1)×200 = 0.', 'On House (5,2) vertical wall edge: Sobel X gives a large raw sum (clamped to 255), while Sobel Y gives a much smaller value.', 'Weight sum = 1 keeps uniform areas unchanged; weight sum = 0 zeroes flat areas so only edges survive.'],
        listen: '“Sobel X finds horizontal lines because X is horizontal.” Clarify that Sobel X measures change along X (left-to-right), which spikes across vertical walls.',
        oneDevice: 'Project Checkerboard, switch between Sobel X and Sobel Y, and have students trace which edges light up before checking the kernel weights.',
      },
      id: {
        goal: 'Siswa memahami cara kerja filter foto dan lapisan CNN lewat perhitungan perkalian-jumlah 3×3 konkret pada kisi piksel 10×10.',
        time: '35 menit: 5 menit demo, 20 menit inspeksi piksel & lab, 10 menit kaitan CNN.',
        before: ['Minta siswa memprediksi keluaran Sobel X pada area rata berisi angka 200 sebelum membuka simulasi.'],
        during: ['Minta siswa mengetuk satu piksel area rata dan satu piksel tepi dinding pada Rumah, lalu memverifikasi minimal satu jumlah 9 suku secara manual.', 'Bandingkan kontras σ antara Kabur Kotak dan Pertajam pada tabel lab.'],
        after: ['Kelompokkan kernel di papan tulis berdasarkan jumlah bobotnya (jumlah = 1 vs jumlah = 0) lalu jelaskan bahwa CNN mempelajari kesembilan bobot ini otomatis saat pelatihan.'],
        answers: ['Prediksi: 0 (hitam), karena (−1−2−1+1+2+1)×200 = 0.', 'Pada tepi dinding vertikal Rumah (5,2): Sobel X memberi jumlah mentah besar (mentok 255), sedangkan Sobel Y jauh lebih kecil.', 'Jumlah bobot = 1 menjaga area rata tetap sama; jumlah bobot = 0 mengenolkan area rata sehingga hanya tepi yang tersisa.'],
        listen: '“Sobel X mencari garis horizontal karena X mendatar.” Tegaskan bahwa Sobel X mengukur perubahan sepanjang sumbu X (kiri-ke-kanan), yang melonjak pada dinding vertikal.',
        oneDevice: 'Proyeksikan Papan Catur, ganti antara Sobel X dan Sobel Y, lalu minta siswa menunjuk tepi mana yang menyala sebelum memeriksa bobot kernel.',
      },
    },
  },
};
