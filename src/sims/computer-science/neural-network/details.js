export default {
  objectives: {
    en: [
      'Observe how gradient descent and backpropagation adjust network weights to shrink cross-entropy loss',
      'Explain why a single linear perceptron (0 hidden neurons) cannot solve non-linearly separable patterns like XOR or Concentric Circle',
      'Demonstrate why nonlinear activation functions (tanh or ReLU) are essential alongside hidden neurons',
    ],
    id: [
      'Mengamati bagaimana penurunan gradien dan backpropagation menyesuaikan bobot jaringan untuk memperkecil galat (loss)',
      'Menjelaskan mengapa perseptron tunggal (0 neuron tersembunyi) tidak dapat memecahkan pola tak terpisah linear seperti XOR atau Lingkaran sepusat',
      'Membuktikan mengapa fungsi aktivasi non-linear (tanh atau ReLU) mutlak dibutuhkan bersama neuron tersembunyi',
    ],
  },
  tryThis: {
    en: [
      'Slide Hidden neurons down to 0 on XOR and watch the straight decision boundary get stuck near 50% accuracy no matter how long it trains.',
      'Raise Hidden neurons to 2 or 4 (with tanh) and watch the blue and amber zones bend cleanly around all four XOR quadrants!',
      'Keep 4 hidden neurons on XOR, but switch Hidden activation to Linear — notice it collapses back to a single straight line!',
      'Switch to Concentric circle and drag the crosshair probe across the inner ring and outer ring to check ŷ.',
    ],
    id: [
      'Geser Neuron tersembunyi ke 0 pada pola XOR dan amati batas lurusnya macet di akurasi sekitar 50% selama apa pun dilatih.',
      'Naikkan Neuron tersembunyi ke 2 atau 4 (dengan tanh) lalu saksikan wilayah biru dan kuning melengkung rapi memisahkan keempat kuadran XOR!',
      'Pertahankan 4 neuron tersembunyi pada XOR, tetapi ubah Aktivasi menjadi Linear — lihat batasnya kembali menjadi satu garis lurus!',
      'Pindah ke pola Lingkaran sepusat lalu seret tanda bidik uji antara lingkaran dalam dan luar untuk memeriksa nilai ŷ.',
    ],
  },
  learn: {
    background: {
      en: [
        'An artificial neural network is a layered mathematical function made of simple units called neurons. Each neuron takes weighted inputs, adds a bias, and passes the sum through an activation function. During training, the network compares its prediction ŷ against the true label y, measures the error (cross-entropy loss), and uses backpropagation — the calculus chain rule — to nudge every weight slightly downhill toward lower loss.',
        'In 1969, Marvin Minsky and Seymour Papert famously highlighted that a single-layer perceptron (0 hidden neurons) can only draw one straight line across the 2D input plane. That works effortlessly on linearly separable patterns like a diagonal split, yet fails completely on the simple XOR pattern, where opposite corners share the same class.',
        'Adding a hidden layer solves XOR only when the hidden neurons use a nonlinear activation function such as tanh or ReLU. Each hidden neuron creates its own folded boundary, and the output neuron combines those folds into curved or island-shaped decision regions. Without nonlinearity (Linear activation), stacking layers mathematically simplifies right back into one straight line!',
      ],
      id: [
        'Jaringan saraf tiruan adalah fungsi matematika berlapis yang tersusun dari unit sederhana bernama neuron. Setiap neuron mengalikan masukan dengan bobot, menambahkan bias, lalu melewatkannya melalui fungsi aktivasi. Saat pelatihan, jaringan membandingkan prediksinya ŷ dengan label asli y, menghitung galat (loss), lalu memakai backpropagation — penerapan aturan rantai kalkulus — untuk menggeser setiap bobot sedikit demi sedikit menuju galat yang lebih kecil.',
        'Pada tahun 1969, Marvin Minsky dan Seymour Papert menunjukkan bahwa perseptron satu lapis (0 neuron tersembunyi) hanya mampu menarik satu garis lurus pada bidang 2D. Cara ini langsung berhasil pada pola linear seperti garis diagonal, tetapi gagal total pada pola XOR karena dua kuadran yang saling berseberangan memiliki kelas yang sama.',
        'Menambahkan lapisan tersembunyi baru bisa memecahkan XOR jika neuron tersembunyinya memakai fungsi aktivasi non-linear seperti tanh atau ReLU. Setiap neuron tersembunyi membentuk lipatan batasnya sendiri, lalu neuron keluaran menggabungkan lipatan-lipatan itu menjadi daerah melengkung atau pulau tertutup. Tanpa aktivasi non-linear (aktivasi Linear), tumpukan lapisan secara matematis menyusut kembali menjadi satu garis lurus saja!',
      ],
    },
    keyIdeas: {
      en: [
        'A 0-hidden-neuron perceptron can only cut the input space with a single straight line (linear boundary).',
        'Combining ≥2 hidden neurons with a nonlinear activation (tanh or ReLU) lets the network bend the decision boundary to solve XOR and concentric circles.',
        'Linear activation collapses multiple hidden layers back into a single linear boundary — nonlinearity is non-negotiable for deep learning.',
        'Backpropagation computes how sensitive the loss is to every weight using the chain rule, and gradient descent steps opposite the gradient by learning rate η.',
      ],
      id: [
        'Perseptron dengan 0 neuron tersembunyi hanya dapat membelah bidang masukan dengan satu garis lurus (batas linear).',
        'Menggabungkan ≥2 neuron tersembunyi dengan aktivasi non-linear (tanh atau ReLU) memungkinkan jaringan melengkungkan batas untuk memecahkan XOR dan lingkaran sepusat.',
        'Aktivasi Linear menyederhanakan banyak lapisan kembali menjadi satu garis lurus — sifat non-linear wajib ada dalam deep learning.',
        'Backpropagation menghitung kepekaan galat terhadap setiap bobot memakai aturan rantai, lalu penurunan gradien melangkah berlawanan gradien sebesar laju belajar η.',
      ],
    },
    vocabulary: {
      en: [
        ['Perceptron', 'A single-layer linear classifier with no hidden layer; it can only separate data with a straight line.'],
        ['Hidden layer', 'Intermediate neurons between input and output that learn new curved combinations of the raw features.'],
        ['Activation function', 'A nonlinear curve (such as tanh or ReLU) applied to each neuron so layered networks can model curved boundaries.'],
        ['Backpropagation', 'The chain-rule algorithm that passes error gradients backward from output to input weights so the network can learn.'],
        ['Epoch', 'One complete pass of gradient-descent weight updates across all training data points.'],
      ],
      id: [
        ['Perseptron', 'Pengklasifikasi linear satu lapis tanpa lapisan tersembunyi; hanya mampu memisahkan data dengan garis lurus.'],
        ['Lapisan tersembunyi', 'Neuron perantara di antara masukan dan keluaran yang mempelajari kombinasi fitur baru untuk membentuk batas melengkung.'],
        ['Fungsi aktivasi', 'Fungsi non-linear (seperti tanh atau ReLU) pada tiap neuron agar jaringan berlapis dapat membentuk batas tak linear.'],
        ['Backpropagation', 'Algoritma berbasis aturan rantai yang mengalirkan gradien galat mundur dari keluaran ke bobot masukan agar jaringan belajar.'],
        ['Epoch', 'Satu putaran penuh pembaruan bobot menggunakan seluruh titik data pelatihan.'],
      ],
    },
    misconceptions: {
      en: [
        ['"Adding more hidden neurons with Linear activation lets a network curve around XOR."', 'A linear combination of linear functions is still strictly linear — without tanh or ReLU, even 100 hidden neurons can only draw a single straight line!'],
        ['"A larger learning rate always trains faster and better."', 'Too high a learning rate can overshoot the valley of minimum loss and cause oscillation; moderate learning rates converge smoothly.'],
        ['"Neural networks memorize answers like a lookup table."', 'A 2→4→1 network has only 17 numbers (weights + biases), yet cleanly generalizes to every continuous point across the entire 2D plane.'],
      ],
      id: [
        ['"Menambah banyak neuron tersembunyi dengan aktivasi Linear cukup untuk memecahkan XOR."', 'Kombinasi linear dari fungsi linear tetaplah linear — tanpa tanh atau ReLU, bahkan 100 neuron tersembunyi hanya bisa menggambar satu garis lurus!'],
        ['"Laju belajar lebih besar selalu membuat pelatihan lebih cepat dan baik."', 'Laju belajar yang terlalu besar bisa melompati lembah galat minimum dan memicu getaran; laju belajar sedang menghasilkan konvergensi mulus.'],
        ['"Jaringan saraf hanya menghafal titik data seperti tabel."', 'Jaringan 2→4→1 hanya menyimpan 17 angka (bobot + bias), namun mampu menggeneralisasi prediksi untuk setiap titik di seluruh bidang 2D.'],
      ],
    },
    realWorld: {
      en: [
        'Handwriting, speech, and face recognition stack dozens of nonlinear hidden layers to separate vastly higher-dimensional patterns using the exact same backpropagation principle.',
        'Medical imaging networks draw curved decision boundaries around pixel features to help doctors spot tumors or retinal disease early.',
        'Spam filters and fraud detectors weigh thousands of numeric clues nonlinearly to separate legitimate activity from suspicious patterns.',
      ],
      id: [
        'Pengenalan tulisan tangan, suara, dan wajah menumpuk puluhan lapisan tersembunyi non-linear menggunakan prinsip backpropagation yang sama persis.',
        'Jaringan saraf pada citra medis menarik batas keputusan melengkung atas fitur piksel untuk membantu dokter mendeteksi tumor atau penyakit retina lebih dini.',
        'Penyaring spam dan pendeteksi penipuan transaksi menimbang ribuan fitur secara non-linear untuk memisahkan aktivitas wajar dan mencurigakan.',
      ],
    },
    questions: {
      en: [
        { q: 'Why does Concentric Circle need at least 3 nonlinear hidden neurons while XOR only needs 2?', a: 'XOR can be enclosed by a diagonal band made of 2 parallel cuts, whereas enclosing a closed island (circle) requires at least 3 angled cuts forming a triangle-like polygon.' },
        { q: 'What does a thick red line versus a thick blue line in the network diagram mean?', a: 'Blue represents a strong positive weight (increasing that input raises the next neuron), while red represents a strong negative weight (inhibiting the next neuron).' },
        { q: 'How can you tell from the Loss curve that the network has solved the pattern?', a: 'The green cross-entropy loss curve falls steeply from ~0.69 (random guessing) toward 0.05 or below while accuracy approaches 100%.' },
      ],
      id: [
        { q: 'Mengapa pola Lingkaran sepusat memerlukan minimal 3 neuron tersembunyi non-linear sedangkan XOR cukup 2?', a: 'XOR dapat diapit oleh satu pita diagonal dari 2 garis potong sejajar, sedangkan mengepung sebuah pulau tertutup (lingkaran) butuh minimal 3 potongan yang membentuk segitiga tertutup.' },
        { q: 'Apa arti garis merah tebal dibanding garis biru tebal pada diagram jaringan?', a: 'Biru menandakan bobot positif kuat (menaikkan masukan akan menguatkan neuron berikutnya), sedangkan merah menandakan bobot negatif kuat (menghambat neuron berikutnya).' },
        { q: 'Bagaimana kamu tahu dari kurva Galat bahwa jaringan telah memecahkan polanya?', a: 'Kurva galat hijau turun tajam dari sekitar 0,69 (tebakan acak) mendekati 0,05 atau lebih kecil sementara akurasi mendekati 100%.' },
      ],
    },
    quiz: {
      en: [
        {
          q: 'Why does a 0-hidden-neuron perceptron fail to solve the XOR dataset?',
          options: [
            { text: 'Because it only draws one straight line, and no single straight line can separate opposite XOR quadrants', right: true, why: 'XOR is not linearly separable — opposite corners share the same class.' },
            { text: 'Because 0 hidden neurons cannot accept two inputs x₁ and x₂', why: 'A perceptron takes both x₁ and x₂ directly; its limitation is linearity, not input count.' },
            { text: 'Because the learning rate is always zero', why: 'Even with good learning rates and 500 epochs, a straight line stays stuck around 50% accuracy on XOR.' },
          ],
        },
        {
          q: 'You build a 2 → 4 → 1 neural network on XOR, but choose Linear activation for the hidden layer. What happens?',
          options: [
            { text: 'It solves XOR faster than tanh', why: 'Linear activation cannot bend the decision boundary at all.' },
            { text: 'It still only produces a straight linear boundary and fails XOR', right: true, why: 'Composing linear transformations produces another linear transformation — nonlinear activation (tanh or ReLU) is required.' },
            { text: 'Accuracy reaches 100% on epoch 1', why: 'A straight line gets stuck near 50% accuracy on XOR.' },
          ],
        },
        {
          q: 'What is the role of backpropagation during training?',
          options: [
            { text: 'To generate random new training points every epoch', why: 'Training data stays fixed; weights are what change.' },
            { text: 'To compute gradients of the loss with respect to each weight so gradient descent can reduce the error', right: true, why: 'Backpropagation applies the chain rule to find how each weight should change to lower the loss.' },
            { text: 'To delete all negative weights from the network', why: 'Negative (red) weights are crucial for carving complex boundaries.' },
          ],
        },
      ],
      id: [
        {
          q: 'Mengapa perseptron dengan 0 neuron tersembunyi gagal memecahkan pola XOR?',
          options: [
            { text: 'Karena hanya bisa menarik satu garis lurus, padahal tidak ada satu garis lurus pun yang bisa memisahkan kuadran XOR yang berseberangan', right: true, why: 'XOR tidak terpisah secara linear — sudut yang berlawanan memiliki kelas yang sama.' },
            { text: 'Karena 0 neuron tersembunyi tidak bisa menerima dua masukan x₁ dan x₂', why: 'Perseptron langsung menerima x₁ dan x₂; batasannya adalah bentuk garis lurus.' },
            { text: 'Karena laju belajarnya selalu nol', why: 'Meski dilatih ratusan epoch dengan laju belajar tepat, garis lurus tetap macet sekitar 50% pada XOR.' },
          ],
        },
        {
          q: 'Kamu membuat jaringan 2 → 4 → 1 pada XOR, tetapi memilih aktivasi Linear untuk lapisan tersembunyi. Apa yang terjadi?',
          options: [
            { text: 'Memecahkan XOR lebih cepat daripada tanh', why: 'Aktivasi linear sama sekali tidak bisa melengkungkan batas keputusan.' },
            { text: 'Tetap hanya menghasilkan batas garis lurus dan gagal memecahkan XOR', right: true, why: 'Gabungan fungsi linear tetap berupa fungsi linear — aktivasi non-linear (tanh atau ReLU) mutlak diperlukan.' },
            { text: 'Akurasi mencapai 100% pada epoch ke-1', why: 'Garis lurus macet di sekitar 50% pada XOR.' },
          ],
        },
        {
          q: 'Apa peran backpropagation selama proses pelatihan jaringan saraf?',
          options: [
            { text: 'Membuat titik data pelatihan acak baru setiap epoch', why: 'Data pelatihan tetap sama; yang diperbarui adalah bobot dan bias.' },
            { text: 'Menghitung gradien galat terhadap setiap bobot agar penurunan gradien dapat memperkecil kesalahan', right: true, why: 'Backpropagation memakai aturan rantai untuk mengetahui arah penyesuaian tiap bobot guna menurunkan galat.' },
            { text: 'Menghapus semua bobot negatif dari jaringan', why: 'Bobot negatif (merah) sangat penting untuk membentuk batas keputusan yang rumit.' },
          ],
        },
      ],
    },
    teacher: {
      en: {
        goal: 'Students connect the classic XOR problem to the mathematical necessity of hidden layers, nonlinear activations, and gradient-descent backpropagation.',
        time: '30–40 minutes (ideal for SMA Informatika / Koding & KA or introductory University AI).',
        before: 'Draw the 4 XOR quadrants (+ at top-right & bottom-left; − at top-left & bottom-right) on the board and challenge students to draw ONE straight line separating + from −. Once they prove it impossible, open the sim!',
        during: 'Run the 3-step comparison: (1) H = 0 fails XOR, (2) H = 4 + Linear STILL fails XOR, (3) H = 4 + tanh bends around XOR and drops loss near zero.',
        after: 'Switch to Concentric circle and ask students how many straight folds (hidden neurons) are needed to enclose a center island (3+!).',
        answers: 'XOR: H = 0 → ~50% acc, loss ~0.69; H = 4 Linear → ~50% acc, loss ~0.69; H = 2 or 4 tanh → ~98–100% acc, loss < 0.1. Circle: H = 4 tanh → ~98–100% acc.',
        listen: 'Watch for students surprised that 4 Linear hidden neurons fail — explain with algebra: a(bx + c) + d is still mx + k!',
        oneDevice: 'Project the live training canvas on XOR, pause after 0 hidden neurons stalls, then slide Hidden neurons to 4 and watch the class react as the blue band bends into place.',
      },
      id: {
        goal: 'Siswa menghubungkan masalah klasik XOR dengan keharusan matematis lapisan tersembunyi, aktivasi non-linear, dan backpropagation.',
        time: '30–40 menit (ideal untuk SMA Informatika / Koding & KA atau pengantar AI perguruan tinggi).',
        before: 'Gambar 4 kuadran XOR (+ di kanan-atas & kiri-bawah; − di kiri-atas & kanan-bawah) di papan lalu tantang siswa menarik SATU garis lurus pemisah. Setelah terbukti mustahil, buka simulasi!',
        during: 'Jalankan perbandingan 3 langkah: (1) H = 0 gagal di XOR, (2) H = 4 + Linear TETAP gagal di XOR, (3) H = 4 + tanh melengkung rapi memecahkan XOR hingga galat mendekati nol.',
        after: 'Pindah ke Lingkaran sepusat dan tanyakan minimal berapa potongan garis (neuron tersembunyi) yang dibutuhkan untuk mengepung lingkaran di tengah (minimal 3!).',
        answers: 'XOR: H = 0 → akurasi ~50%, galat ~0,69; H = 4 Linear → akurasi ~50%, galat ~0,69; H = 2 atau 4 tanh → akurasi ~98–100%, galat < 0,1. Lingkaran: H = 4 tanh → ~98–100%.',
        listen: 'Cermati keterkejutan siswa saat 4 neuron Linear gagal — tunjukkan aljabarnya: a(bx + c) + d tetap berbentuk garis lurus mx + k!',
        oneDevice: 'Tampilkan pelatihan XOR di proyektor, tunjukkan 0 neuron tersembunyi macet, lalu geser ke 4 neuron dan biarkan kelas menyaksikan batas biru melengkung hidup.',
      },
    },
    figure: {
      svg: (lang) => {
        const isId = lang === 'id';
        return `<svg viewBox="0 0 460 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${isId ? 'Perbandingan perseptron linear vs jaringan saraf berlapis pada XOR' : 'Comparison of linear perceptron vs hidden-layer neural network on XOR'}">
  <rect width="460" height="175" rx="10" fill="#0f172a"/>
  <g transform="translate(20,16)">
    <rect width="122" height="122" rx="6" fill="#1e293b" stroke="#475569"/>
    <line x1="12" y1="108" x2="110" y2="14" stroke="#f43f5e" stroke-width="2.2" stroke-dasharray="5 3"/>
    <circle cx="34" cy="34" r="7" fill="#fbbf24"/><circle cx="88" cy="88" r="7" fill="#fbbf24"/>
    <circle cx="88" cy="34" r="7" fill="#38bdf8"/><circle cx="34" cy="88" r="7" fill="#38bdf8"/>
    <text x="61" y="142" fill="#fda4af" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle">${isId ? '0 tersembunyi: Gagal XOR' : '0 hidden: Fails XOR'}</text>
  </g>
  <g transform="translate(174,26)">
    <line x1="18" y1="30" x2="62" y2="14" stroke="#38bdf8" stroke-width="2"/><line x1="18" y1="30" x2="62" y2="50" stroke="#fb7185" stroke-width="2"/><line x1="18" y1="30" x2="62" y2="86" stroke="#38bdf8" stroke-width="1.5"/>
    <line x1="18" y1="70" x2="62" y2="14" stroke="#fb7185" stroke-width="2"/><line x1="18" y1="70" x2="62" y2="50" stroke="#38bdf8" stroke-width="2"/><line x1="18" y1="70" x2="62" y2="86" stroke="#fb7185" stroke-width="1.5"/>
    <line x1="62" y1="14" x2="106" y2="50" stroke="#38bdf8" stroke-width="2.4"/><line x1="62" y1="50" x2="106" y2="50" stroke="#38bdf8" stroke-width="2.4"/><line x1="62" y1="86" x2="106" y2="50" stroke="#fb7185" stroke-width="2"/>
    <circle cx="18" cy="30" r="8" fill="#e2e8f0"/><circle cx="18" cy="70" r="8" fill="#e2e8f0"/>
    <circle cx="62" cy="14" r="8" fill="#7dd3fc"/><circle cx="62" cy="50" r="8" fill="#7dd3fc"/><circle cx="62" cy="86" r="8" fill="#fca5a5"/>
    <circle cx="106" cy="50" r="9" fill="#34d399"/>
    <text x="62" y="132" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="11" font-weight="600" text-anchor="middle">2 → H (tanh) → 1</text>
  </g>
  <g transform="translate(318,16)">
    <rect width="122" height="122" rx="6" fill="#92400e" opacity="0.6" stroke="#34d399"/>
    <polygon points="0,78 78,0 122,0 122,44 44,122 0,122" fill="#0284c7" opacity="0.72"/>
    <circle cx="34" cy="34" r="7" fill="#fbbf24" stroke="#0f172a" stroke-width="1.5"/><circle cx="88" cy="88" r="7" fill="#fbbf24" stroke="#0f172a" stroke-width="1.5"/>
    <circle cx="88" cy="34" r="7" fill="#38bdf8" stroke="#0f172a" stroke-width="1.5"/><circle cx="34" cy="88" r="7" fill="#38bdf8" stroke="#0f172a" stroke-width="1.5"/>
    <text x="61" y="142" fill="#6ee7b7" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle">${isId ? '≥2 + tanh: Pecahkan XOR!' : '≥2 + tanh: Solves XOR!'}</text>
  </g>
</svg>`;
      },
      caption: {
        en: 'A single straight line cannot separate XOR (left). Adding a nonlinear hidden layer lets the network carve a diagonal region that classifies all four quadrants (right).',
        id: 'Satu garis lurus tidak dapat memisahkan XOR (kiri). Menambahkan lapisan tersembunyi non-linear memungkinkan jaringan membentuk wilayah diagonal yang memisahkan keempat kuadran (kanan).',
      },
    },
  },
};
