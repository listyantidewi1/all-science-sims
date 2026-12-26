export default {
  objectives: {
    en: [
      'Encode repeated runs with Run-Length Encoding (RLE) and recognize when RLE shrinks versus expands data.',
      'Build and read a variable-length prefix-free Huffman binary tree that assigns shorter bit codes to frequent symbols.',
      'Compare actual lossless compressed bit lengths against the Shannon entropy theoretical limit.',
    ],
    id: [
      'Menyandikan pengulangan berurutan dengan Run-Length Encoding (RLE) dan mengenali kapan RLE mengecilkan atau justru memperbesar data.',
      'Membangun dan membaca pohon biner prefiks Huffman yang memberi kode biner lebih pendek pada simbol yang lebih sering muncul.',
      'Membandingkan panjang bit kompresi nir-rugi terhadap batas teoretis entropi Shannon.',
    ],
  },
  tryThis: {
    en: [
      'Pick Repeated letters (AAAAAABBBCCDDDDDDDD) and compare RLE vs ASCII. How many bits does RLE save?',
      'Switch to All unique (ABCDEFGH12345678). Why does RLE become TWICE as large as uncompressed ASCII?',
      'Pick Indonesian phrase (INDONESIA NUSANTARA) and read the Huffman tree leaves. Which letters got the shortest 2-bit or 3-bit codes?',
    ],
    id: [
      'Pilih Huruf berulang (AAAAAABBBCCDDDDDDDD) lalu bandingkan RLE dengan ASCII. Berapa persen penghematan RLE?',
      'Pindah ke Semua unik (ABCDEFGH12345678). Mengapa ukuran RLE menjadi DUA KALI lebih besar daripada ASCII biasa?',
      'Pilih Frasa Indonesia (INDONESIA NUSANTARA) dan baca daun pohon Huffman. Huruf mana yang mendapat kode 2-bit atau 3-bit terpendek?',
    ],
  },
  learn: {
    background: {
      en: [
        'Plain ASCII stores every character using 8 fixed bits, whether it is a common letter like A or a rare symbol like Z. Lossless compression shrinks files without losing a single character — so the original text can always be reconstructed bit for bit — by exploiting patterns and uneven symbol frequencies.',
        'Run-Length Encoding (RLE) replaces consecutive repeated symbols with a count-and-symbol pair (for instance, AAAAAA becomes 6A). RLE shines on flat-color pixel scanlines and long runs, but if symbols rarely repeat in a row, storing a count for every single character actually inflates the file size.',
        'Huffman coding instead counts how often each symbol appears anywhere in the message and builds a binary tree from the bottom up, repeatedly merging the two least-frequent nodes. Frequent symbols sit near the root and get short binary codes, while rare symbols sit deeper with longer codes. Because every symbol lives only at a leaf, no code is the prefix of another — allowing unambiguous bit-by-bit decoding close to Claude Shannon’s entropy limit H = −Σ pᵢ log₂ pᵢ.',
      ],
      id: [
        'ASCII biasa menyimpan setiap karakter dengan 8 bit tetap, baik huruf yang sangat sering seperti A maupun simbol jarang seperti Z. Kompresi nir-rugi (lossless) memperkecil ukuran berkas tanpa kehilangan satu karakter pun — sehingga teks asli dapat dipulihkan secara persis — dengan memanfaatkan pola berulang dan perbedaan frekuensi simbol.',
        'Run-Length Encoding (RLE) mengganti deretan simbol kembar berturut-turut menjadi pasangan jumlah-dan-simbol (misalnya AAAAAA menjadi 6A). RLE sangat efektif pada baris piksel berwarna seragam, tetapi jika simbol tidak berulang berurutan, menyimpan angka hitung untuk tiap huruf justru memperbesar ukuran berkas.',
        'Pengkodean Huffman menghitung frekuensi tiap simbol di seluruh pesan lalu membangun pohon biner dari bawah ke atas dengan terus menggabungkan dua simpul berfrekuensi terkecil. Simbol yang sering muncul berada dekat akar dengan kode biner pendek, sedangkan simbol jarang lebih dalam dengan kode lebih panjang. Karena semua simbol hanya berada di daun, tidak ada kode yang menjadi awalan (prefiks) kode lain — sehingga dapat didekode tanpa ambigu mendekati batas entropi Claude Shannon H = −Σ pᵢ log₂ pᵢ.',
      ],
    },
    figure: {
      caption: {
        en: 'A Huffman tree merges the smallest frequencies first. Frequent letters stay near the root (short bit codes like 0), while rare letters sit deeper (longer codes like 110).',
        id: 'Pohon Huffman menggabungkan frekuensi terkecil lebih dulu. Huruf yang sering muncul berada dekat akar (kode pendek seperti 0), sedangkan huruf jarang lebih dalam (kode lebih panjang seperti 110).',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `<svg viewBox="0 0 400 185" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="12" fill="#e4efff" role="img" aria-label="${L('Huffman binary prefix tree assigning 0 to A and longer codes to B, C, D', 'Pohon biner prefiks Huffman memberi kode 0 pada A dan kode lebih panjang pada B, C, D')}"><rect width="400" height="185" rx="12" fill="#0f2238"/><line x1="185" y1="36" x2="105" y2="86" stroke="#6ddaff" stroke-width="2"/><line x1="185" y1="36" x2="265" y2="86" stroke="#ffd479" stroke-width="2"/><line x1="265" y1="86" x2="215" y2="132" stroke="#6ddaff" stroke-width="2"/><line x1="265" y1="86" x2="315" y2="132" stroke="#ffd479" stroke-width="2"/><circle cx="185" cy="36" r="15" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/><text x="185" y="40" text-anchor="middle" font-weight="700">10</text><circle cx="105" cy="86" r="16" fill="#14532d" stroke="#65e7b1" stroke-width="2"/><text x="105" y="90" text-anchor="middle" fill="#65e7b1" font-weight="700">A:5</text><circle cx="265" cy="86" r="15" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/><text x="265" y="90" text-anchor="middle" font-weight="700">5</text><circle cx="215" cy="132" r="16" fill="#14532d" stroke="#65e7b1" stroke-width="2"/><text x="215" y="136" text-anchor="middle" fill="#65e7b1" font-weight="700">B:3</text><circle cx="315" cy="132" r="16" fill="#14532d" stroke="#65e7b1" stroke-width="2"/><text x="315" y="136" text-anchor="middle" fill="#65e7b1" font-weight="700">C:2</text><text x="136" y="57" fill="#6ddaff" font-weight="700">0</text><text x="234" y="57" fill="#ffd479" font-weight="700">1</text><text x="230" y="108" fill="#6ddaff" font-weight="700">0</text><text x="298" y="108" fill="#ffd479" font-weight="700">1</text><text x="105" y="118" text-anchor="middle" fill="#ffd479" font-family="monospace">0</text><text x="215" y="164" text-anchor="middle" fill="#ffd479" font-family="monospace">10</text><text x="315" y="164" text-anchor="middle" fill="#ffd479" font-family="monospace">11</text><text x="200" y="180" text-anchor="middle" fill="#9db7d5" font-size="11">${L('Total: 5×1 + 3×2 + 2×2 = 15 bits (vs 80 bits in ASCII)', 'Total: 5×1 + 3×2 + 2×2 = 15 bit (dibanding 80 bit ASCII)')}</text></svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Lossless compression shrinks data while guaranteeing 100% exact restoration on decompression.',
        'RLE compresses long consecutive runs dramatically, but inflates data with no consecutive repeats.',
        'Huffman coding produces optimal symbol-by-symbol prefix-free binary codes based on frequency.',
        'Shannon entropy H = −Σ pᵢ log₂ pᵢ gives the theoretical minimum average bits per symbol for independent draws.',
      ],
      id: [
        'Kompresi nir-rugi (lossless) memperkecil data sekaligus menjamin pemulihan 100% persis saat didekompresi.',
        'RLE sangat hemat untuk pengulangan berurutan panjang, tetapi memperbesar data tanpa pengulangan berurutan.',
        'Pengkodean Huffman menghasilkan kode biner prefiks optimal per simbol berdasarkan frekuensi kemunculan.',
        'Entropi Shannon H = −Σ pᵢ log₂ pᵢ memberi batas minimum teoretis rata-rata bit per simbol.',
      ],
    },
    vocabulary: {
      en: [
        ['Lossless compression', 'Reducing file size so the original data can be rebuilt identically with zero information loss.'],
        ['Run-Length Encoding (RLE)', 'Replacing consecutive runs of identical symbols with a count and a single copy of the symbol.'],
        ['Prefix-free code', 'A variable-length binary code where no symbol’s code is the starting prefix of another symbol’s code.'],
        ['Shannon entropy', 'The theoretical lower bound on average bits per symbol needed to encode a source without loss.'],
      ],
      id: [
        ['Kompresi nir-rugi (lossless)', 'Pengecilan ukuran berkas yang memungkinkan data asli dipulihkan 100% identik tanpa kehilangan informasi.'],
        ['Run-Length Encoding (RLE)', 'Penggantian deretan simbol sama berurutan menjadi angka hitung diikuti satu simbol.'],
        ['Kode bebas prefiks', 'Kode biner panjang bervariasi di mana tidak ada kode simbol yang menjadi awalan kode simbol lain.'],
        ['Entropi Shannon', 'Batas bawah teoretis rata-rata bit per simbol untuk menyandikan sumber data tanpa kehilangan informasi.'],
      ],
    },
    misconceptions: {
      en: [
        ['A compression algorithm can shrink every possible file.', 'By the pigeonhole principle, no lossless compressor can shrink every input — random or all-unique strings either barely shrink or actually expand.'],
        ['Variable-length binary codes need spaces or commas between letters.', 'Because Huffman codes are prefix-free (all symbols sit at leaves of a binary tree), the decoder knows instantly where every symbol ends without separators.'],
      ],
      id: [
        ['Algoritma kompresi bisa memperkecil semua jenis berkas.', 'Berdasarkan prinsip sarang merpati, tidak ada kompresor nir-rugi yang bisa mengecilkan semua masukan — teks acak atau semua unik justru sulit dikompresi atau membengkak.'],
        ['Kode biner dengan panjang berbeda perlu spasi pemisah antar-huruf.', 'Karena kode Huffman bebas prefiks (semua simbol di daun pohon biner), dekoder langsung tahu di mana tiap simbol berakhir tanpa pemisah.'],
      ],
    },
    realWorld: {
      en: [
        'ZIP, GZIP, and PNG images use DEFLATE, which combines back-reference matching with Huffman coding.',
        'Fax machines and classic BMP/TGA icons used Run-Length Encoding because black-and-white scans contain long horizontal runs of white pixels.',
        'MP3 and JPEG also use Huffman coding as their final lossless stage after lossy frequency quantization.',
      ],
      id: [
        'Berkas ZIP, GZIP, dan gambar PNG memakai algoritma DEFLATE yang memadukan pencarian pola berulang dengan pengkodean Huffman.',
        'Mesin faks dan gambar ikon klasik memakai Run-Length Encoding karena pindaian hitam-putih penuh dengan deretan panjang piksel putih.',
        'Format MP3 dan JPEG juga memakai pengkodean Huffman pada tahap akhir nir-rugi setelah kuantisasi frekuensi.',
      ],
    },
    questions: {
      en: [
        { q: 'Why does RLE turn "ABCDEFGH" (64 bits ASCII) into 128 bits?', a: 'There are 8 separate runs of length 1 (1A1B1C1D1E1F1G1H), and each run stores both an 8-bit count and an 8-bit character (8 × 16 = 128 bits).' },
        { q: 'In a Huffman tree, could one letter have code 01 and another have code 011?', a: 'No! 01 would be a prefix of 011, violating the leaf-only tree structure and making decoding ambiguous.' },
      ],
      id: [
        { q: 'Mengapa RLE mengubah "ABCDEFGH" (64 bit ASCII) menjadi 128 bit?', a: 'Ada 8 run terpisah sepanjang 1 (1A1B1C1D1E1F1G1H), dan tiap run menyimpan 8-bit jumlah serta 8-bit huruf (8 × 16 = 128 bit).' },
        { q: 'Dalam pohon Huffman, mungkinkah satu huruf berkode 01 dan huruf lain berkode 011?', a: 'Tidak! 01 akan menjadi awalan (prefiks) dari 011, melanggar aturan daun pohon dan membuat dekoding ambigu.' },
      ],
    },
    quiz: {
      en: [
        {
          q: 'Which input lets RLE beat ASCII most dramatically?',
          options: [
            { text: 'All unique characters (ABCDEFGHIJKLMNOP)', why: 'Every character forms a run of length 1, making RLE twice as large as ASCII.' },
            { text: 'Long consecutive runs (AAAAAAAAAAAAAAAAAAAA)', right: true, why: 'Twenty As collapse into a single run (20A = 16 bits vs 160 bits ASCII — 90% smaller!).' },
            { text: 'Alternating pairs (ABABABABABAB)', why: 'Alternating letters never repeat consecutively, so RLE emits 12 separate runs.' },
          ],
        },
        {
          q: 'How does Huffman coding decide which symbols get the shortest binary codes?',
          options: [
            { text: 'Alphabetical order (A is always shortest)', why: 'Alphabetical order ignores how often each letter appears.' },
            { text: 'Highest-frequency symbols get the shortest codes near the root of the tree', right: true, why: 'Merging least-frequent nodes first leaves the most common symbols closest to the root.' },
            { text: 'Every symbol gets the exact same number of bits', why: 'Fixed-width coding does not exploit unequal frequencies.' },
          ],
        },
        {
          q: 'Why can a continuous Huffman bitstring like 010110 be decoded unambiguously without spaces?',
          options: [
            { text: 'Because every symbol is a leaf, so no code is a prefix of any other code', right: true, why: 'Following 0/1 edges from the root hits a unique leaf and immediately resets to the root for the next symbol.' },
            { text: 'Because every Huffman code is always 4 bits long', why: 'Huffman codes have variable lengths.' },
            { text: 'Because the decoder guesses the nearest English word', why: 'Lossless Huffman decoding is 100% deterministic and exact.' },
          ],
        },
      ],
      id: [
        {
          q: 'Masukan manakah yang membuat RLE paling jauh mengalahkan ukuran ASCII?',
          options: [
            { text: 'Semua karakter unik (ABCDEFGHIJKLMNOP)', why: 'Setiap karakter menjadi run sepanjang 1, sehingga RLE dua kali lebih besar dari ASCII.' },
            { text: 'Deretan panjang huruf kembar (AAAAAAAAAAAAAAAAAAAA)', right: true, why: 'Dua puluh huruf A menyusut menjadi satu run (20A = 16 bit dibanding 160 bit ASCII — hemat 90%!).' },
            { text: 'Huruf berselang-seling (ABABABABABAB)', why: 'Huruf berselang-seling tidak pernah kembar berurutan, sehingga RLE menghasilkan 12 run terpisah.' },
          ],
        },
        {
          q: 'Bagaimana Huffman menentukan simbol mana yang mendapat kode biner terpendek?',
          options: [
            { text: 'Urutan abjad (A selalu terpendek)', why: 'Urutan abjad mengabaikan seberapa sering huruf muncul.' },
            { text: 'Simbol berfrekuensi tertinggi mendapat kode terpendek dekat akar pohon', right: true, why: 'Menggabungkan simpul paling jarang terlebih dahulu membuat simbol paling sering tetap dekat akar.' },
            { text: 'Semua simbol diberi jumlah bit sama rata', why: 'Kode panjang tetap tidak memanfaatkan perbedaan frekuensi.' },
          ],
        },
        {
          q: 'Mengapa deretan bit Huffman seperti 010110 dapat didekode tanpa spasi pemisah?',
          options: [
            { text: 'Karena semua simbol berada di daun pohon, sehingga tidak ada kode yang menjadi awalan kode lain', right: true, why: 'Menelusuri cabang 0/1 dari akar selalu tiba di satu daun unik lalu langsung kembali ke akar untuk simbol berikutnya.' },
            { text: 'Karena semua kode Huffman selalu panjangnya 4 bit', why: 'Kode Huffman panjangnya bervariasi.' },
            { text: 'Karena dekoder menebak kata yang paling mendekati', why: 'Dekoding Huffman bersifat nir-rugi dan 100% pasti.' },
          ],
        },
      ],
    },
    teacher: {
      en: {
        goal: 'Students compare two classic lossless algorithms visually and discover why data structure (runs vs frequency skew) determines compressibility.',
        time: '35 minutes: 5 min prediction, 20 min preset & custom text lab, 10 min entropy wrap-up.',
        before: ['Ask students whether RLE will shrink or expand "ABCDEFGH12345678" before opening the sim.'],
        during: ['Have students type their own name and trace one letter down the 0/1 edges of the live Huffman tree to verify its bit code.', 'Discuss why "INDONESIA NUSANTARA" beats RLE dramatically with Huffman (many repeated A/N/I/S letters, but not adjacent).'],
        after: ['Point out the Shannon entropy bar and note that real ZIP/PNG files also add a compact dictionary/tree header alongside the payload bits.'],
        answers: ['Prediction: RLE expands all-unique text to 2× ASCII (256 bits vs 128 bits for 16 unique chars).', 'Repeated banner: ASCII 152 b, RLE 64 b (58% savings), Huffman 35 b (77% savings).', 'INDONESIA NUSANTARA: ASCII 152 b, RLE 304 b (expands 100%), Huffman 62 b (59% savings).'],
        listen: '“Huffman always gives 1 bit to the most common letter.” Show "ABCDEFGH" (all equal frequencies) where every symbol takes 3 or 4 bits.',
        oneDevice: 'Project the live tree while typing student-suggested words and watching the tree rebalance and shrink/grow in real time.',
      },
      id: {
        goal: 'Siswa membandingkan dua algoritma kompresi nir-rugi secara visual dan memahami mengapa struktur data (deretan vs frekuensi) menentukan hasil kompresi.',
        time: '35 menit: 5 menit prediksi, 20 menit lab preset & teks bebas, 10 menit penutup entropi.',
        before: ['Minta siswa memprediksi apakah RLE akan mengecilkan atau memperbesar "ABCDEFGH12345678" sebelum membuka simulasi.'],
        during: ['Minta siswa mengetik namanya sendiri lalu menelusuri cabang 0/1 pohon Huffman untuk memeriksa kode binernya.', 'Diskusikan mengapa "INDONESIA NUSANTARA" jauh lebih hemat dengan Huffman dibanding RLE (huruf A/N/I/S sering muncul, tetapi tidak berurutan).'],
        after: ['Tunjukkan batang batas entropi Shannon dan jelaskan bahwa berkas ZIP/PNG asli juga menyertakan header pohon ringkas selain bit isi.'],
        answers: ['Prediksi: RLE memperbesar teks semua unik menjadi 2× ASCII (256 bit vs 128 bit untuk 16 karakter unik).', 'Huruf berulang: ASCII 152 bit, RLE 64 bit (hemat 58%), Huffman 35 bit (hemat 77%).', 'INDONESIA NUSANTARA: ASCII 152 bit, RLE 304 bit (membengkak 100%), Huffman 62 bit (hemat 59%).'],
        listen: '“Huffman selalu memberi 1 bit pada huruf paling sering.” Tunjukkan "ABCDEFGH" (frekuensi sama) di mana semua huruf butuh 3–4 bit.',
        oneDevice: 'Proyeksikan pohon langsung sambil mengetik kata usulan siswa dan mengamati pohon serta grafik bit berubah seketika.',
      },
    },
  },
};
