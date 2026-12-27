export default {
  objectives: {
    en: [
      'Explain how language models turn earlier context words into attention weights and next-token probability distributions',
      'Calculate and observe how softmax temperature T and Top-k filtering reshape probabilities and entropy',
      'Explain why probabilistic next-word prediction can occasionally produce confident-sounding errors (hallucinations)',
    ],
    id: [
      'Menjelaskan cara model bahasa mengubah kata-kata konteks sebelumnya menjadi bobot attention dan distribusi peluang kata berikutnya',
      'Menghitung dan mengamati bagaimana suhu softmax T serta filter Top-k mengubah bentuk peluang dan entropi',
      'Menjelaskan mengapa prediksi kata berikutnya berbasis peluang sesekali dapat menghasilkan jawaban keliru yang terdengar meyakinkan (halusinasi)',
    ],
  },
  tryThis: {
    en: [
      'Choose the astronomer, Top-k = 6 and T = 1. Predict how often you will get “telescope” in 10 draws. Sample 10 twice. Compare both counts with the predicted probability.',
      'Keep Top-k at 6. Which bar do you expect to change most between T = 0.2 and 2.0? Compare entropy too.',
      'What does “bank” mean in contexts A and B? Find a clue in each sentence and compare the candidates.',
      'Choose the triangle. Can you make a wrong answer appear every time? Try changing the scores and Top-k.',
    ],
    id: [
      'Pilih kalimat astronom, Top-k = 6 dan T = 1. Tebak berapa kali “teleskop” akan muncul dalam 10 undian. Ambil 10 sampel dua kali. Bandingkan kedua hitungan dengan peluangnya.',
      'Pertahankan Top-k = 6. Batang mana yang menurutmu paling berubah antara T = 0,2 dan 2,0? Bandingkan juga entropinya.',
      'Apa arti “bisa” pada konteks A dan B? Temukan petunjuk dalam tiap kalimat dan bandingkan pilihan katanya.',
      'Pilih segitiga. Bisakah kamu membuat jawaban keliru selalu muncul? Coba ubah skor dan Top-k.',
    ],
  },
  learn: {
    background: {
      en: [
        'A language model predicts one token at a time. Attention mixes information from earlier tokens. Other operations also contribute to the final scores (logits). Here, each prompt has six hand-picked candidates, starting scores and illustrative attention weights. The arcs do not calculate the scores.',
        'Those raw logits are converted into probabilities that add up to 100% using the softmax function: Pᵢ = e^(zᵢ / T) / Σ e^(zⱼ / T). The parameter T is called temperature. Dividing logits by a small temperature (like T = 0.2) amplifies the gap between the top choice and runners-up, making the model almost deterministic. Dividing by a large temperature (like T = 2.0) shrinks the gaps, flattening the probabilities and raising Shannon entropy (uncertainty).',
        'Top-k keeps the k highest scores and softmax normalizes the retained choices. Compare those probabilities with counts over repeated draws. The fraction in a small sample can differ from the predicted probability. Neither a high probability nor a large count verifies a fact.',
      ],
      id: [
        'Model bahasa memprediksi satu token setiap kali. Mekanisme perhatian menggabungkan informasi dari token sebelumnya. Proses lain juga ikut menentukan skor akhir (logit). Di sini, enam kandidat, skor awal, dan bobot perhatian ditentukan sebagai contoh untuk tiap kalimat. Lengkungan tidak menghitung skor.',
        'Skor logit mentah tersebut diubah menjadi peluang yang berjumlah 100% menggunakan fungsi softmax: Pᵢ = e^(zᵢ / T) / Σ e^(zⱼ / T). Parameter T disebut suhu (temperature). Membagi logit dengan suhu kecil (seperti T = 0,2) memperlebar selisih kata teratas terhadap kandidat lain sehingga hasilnya nyaris selalu sama. Membagi dengan suhu besar (seperti T = 2,0) meratakan peluang dan menaikkan entropi Shannon (ketidakpastian).',
        'Top-k mempertahankan k skor tertinggi, lalu softmax mengubahnya menjadi peluang yang jumlahnya 100%. Bandingkan peluang itu dengan frekuensi relatif dari beberapa undian. Pada sampel kecil, hasilnya dapat berbeda dari peluangnya. Peluang tinggi atau frekuensi besar tidak membuktikan kebenaran.',
      ],
    },
    keyIdeas: {
      en: [
        'Language models do not retrieve stored answers directly; they compute a probability distribution over the next token given the context.',
        'The same word can have different meanings depending on the surrounding words. The arcs illustrate possible attention weights.',
        'Temperature T controls the sharpness of softmax: low T concentrates probability on the top token, high T spreads probability out and increases entropy.',
        'Top-k keeps candidates by score. Even a single remaining candidate can be wrong.',
      ],
      id: [
        'Model bahasa tidak langsung mengambil jawaban dari tabel fakta; model menghitung distribusi peluang kata berikutnya berdasarkan konteks.',
        'Arti kata yang sama dapat berubah sesuai konteksnya. Lengkungan menunjukkan contoh bobot perhatian.',
        'Suhu T mengatur ketajaman softmax: T rendah memusatkan peluang ke kata teratas, sedangkan T tinggi meratakan peluang dan menaikkan entropi.',
        'Top-k memilih kandidat berdasarkan skor. Satu-satunya kandidat yang tersisa pun bisa salah.',
      ],
    },
    vocabulary: {
      en: [
        ['Token', 'A word or word piece that a language model reads and predicts one step at a time.'],
        ['Attention', 'A mechanism that combines information from tokens using weights. One weight alone does not explain a prediction.'],
        ['Logit (z)', 'The raw unnormalized score a neural network assigns to a candidate token before softmax.'],
        ['Softmax & Temperature (T)', 'The formula converting logits into probabilities summing to 100%, scaled by T to control randomness.'],
        ['Hallucination', 'A fluent, plausible-sounding but factually false output produced by probabilistic next-token sampling.'],
      ],
      id: [
        ['Token', 'Kata atau potongan kata yang dibaca dan diprediksi model bahasa satu langkah demi satu langkah.'],
        ['Perhatian (attention)', 'Mekanisme yang menggabungkan informasi dari token dengan bobot. Satu bobot saja tidak menjelaskan prediksi.'],
        ['Logit (z)', 'Skor mentah sebelum dinormalisasi yang diberikan jaringan saraf ke setiap kandidat kata.'],
        ['Softmax & Suhu (T)', 'Rumus yang mengubah logit menjadi peluang berjumlah 100%, diatur oleh T untuk mengendalikan tingkat keacakan.'],
        ['Halusinasi AI', 'Keluaran yang terdengar lancar dan meyakinkan tetapi keliru secara fakta akibat pengambilan sampel kata berbasis peluang.'],
      ],
    },
    misconceptions: {
      en: [
        ['"AI language models look up facts in a hidden encyclopedia and always know the truth."', 'They predict statistically probable next tokens. That makes them impressive writers, yet still capable of hallucinating false dates, names, or citations unless verified.'],
        ['“Lower temperature always makes the answer correct.”', 'Lower temperature favours higher scores. A wrong word can have the highest score.'],
        ['"Top-k = 1 and high temperature give creative variety."', 'When Top-k = 1, only one candidate survives the filter, so its renormalized probability is always 100% regardless of temperature!'],
      ],
      id: [
        ['"Model bahasa AI mencari fakta di ensiklopedia tersembunyi sehingga selalu benar."', 'Model hanya memprediksi token lanjutan yang paling mungkin secara statistik. Itulah sebabnya AI tetap bisa berhalusinasi membuat tanggal, nama, atau sumber yang keliru jika tidak diperiksa ulang.'],
        ['“Suhu lebih rendah selalu membuat jawaban benar.”', 'Suhu rendah lebih mengutamakan skor tinggi. Kata yang salah pun bisa memiliki skor tertinggi.'],
        ['"Top-k = 1 dengan suhu tinggi tetap menghasilkan variasi kreatif."', 'Saat Top-k = 1, hanya satu kandidat tersisa sehingga peluangnya selalu 100% berapa pun suhunya!'],
      ],
    },
    realWorld: {
      en: [
        'Lowering temperature can make a coding suggestion more repeatable. Run a test to find out whether it works.',
        'Phone keyboards use tiny next-word language models right on your device to suggest autocomplete words as you type.',
        'Understanding probabilistic generation explains why students, journalists, and engineers must always fact-check AI outputs against primary sources.',
      ],
      id: [
        'Menurunkan suhu bisa membuat saran kode yang sama lebih sering muncul. Uji kode untuk mengetahui apakah hasilnya benar.',
        'Papan ketik ponsel menggunakan model prediksi kata berukuran kecil langsung di perangkat untuk menyarankan kata saat kamu mengetik.',
        'Memahami sifat probabilistik AI menjelaskan mengapa pelajar, jurnalis, dan insinyur wajib selalu memverifikasi informasi dari AI ke sumber tepercaya.',
      ],
    },
    questions: {
      en: [
        { q: 'What clues tell you which meaning of “bank” fits each sentence?', a: 'The muddy river suggests land at the edge of water. The city bank making a decision suggests a financial institution. Each example comes with its own scores.' },
        { q: 'What happens to entropy (in bits) when Top-k is set to 1?', a: 'Entropy drops to 0.00 bits because there is zero uncertainty — the single remaining token has 100% probability.' },
        { q: 'Can a word with 100% probability be wrong? Give an example.', a: 'Give “four” the highest triangle score and keep only one candidate. Every draw gives four, but counting the sides gives three.' },
      ],
      id: [
        { q: 'Petunjuk apa yang membantumu memahami arti “bisa” dalam setiap kalimat?', a: 'Kobra menyuntikkan bisa, yaitu racun. Anak yang berlatih bisa melakukan sesuatu, artinya mampu. Tiap contoh memiliki skor tersendiri.' },
        { q: 'Berapa nilai entropi (dalam bit) saat Top-k diatur ke 1?', a: 'Entropi menjadi 0,00 bit karena tidak ada ketidakpastian — satu-satunya kandidat yang tersisa memiliki peluang 100%.' },
        { q: 'Bisakah kata dengan peluang 100% keliru? Berikan contoh.', a: 'Beri “empat” skor tertinggi untuk segitiga dan sisakan satu kandidat. Setiap undian menghasilkan empat, padahal jika kamu hitung ada tiga sisi.' },
      ],
    },
    quiz: {
      en: [
        {
          q: 'When you increase softmax Temperature T from 0.2 to 2.0 (with Top-k = 6), what happens to the probability distribution?',
          options: [
            { text: 'It becomes sharper and more focused on the top word', why: 'Low temperature sharpens the distribution; high temperature flattens it.' },
            { text: 'It becomes flatter, giving lower-scoring words a bigger chance and raising entropy', right: true, why: 'Dividing logits by a larger T shrinks differences between scores, spreading probability out and raising entropy.' },
            { text: 'All probabilities become negative', why: 'Exponentials e^(z/T) are always positive, so softmax probabilities always lie between 0% and 100%.' },
            { text: 'The sum of probabilities becomes larger than 100%', why: 'Softmax always divides by the total sum so probabilities strictly sum to 100%.' },
          ],
        },
        {
          q: 'If Top-k is set to 1, what will happen when you click "Sample next word" 10 times at T = 2.0?',
          options: [
            { text: 'Every single sample will pick the exact same top word (100% probability)', right: true, why: 'Top-k = 1 discards all other candidates, leaving 100% probability on the top token regardless of temperature.' },
            { text: 'It will pick random words uniformly from all 6 candidates', why: 'Candidates outside the top 1 are filtered out before sampling.' },
            { text: 'Entropy will reach its maximum value', why: 'With only one choice left, uncertainty (entropy) is 0 bits.' },
          ],
        },
        {
          q: 'Why can a language model sometimes state an incorrect fact with smooth, confident grammar?',
          options: [
            { text: 'Because it is trying to trick users on purpose', why: 'Models have no personal intentions; errors come from statistical sampling.' },
            { text: 'Because it generates words by sampling likely next tokens rather than verifying real-world facts', right: true, why: 'Next-token prediction optimizes linguistic plausibility, which can still select factually wrong continuations.' },
            { text: 'Because computers cannot store text accurately', why: 'Computers store text faithfully; the issue is probabilistic prediction without fact verification.' },
          ],
        },
      ],
      id: [
        {
          q: 'Saat kamu menaikkan Suhu softmax T dari 0,2 menjadi 2,0 (dengan Top-k = 6), apa yang terjadi pada distribusi peluangnya?',
          options: [
            { text: 'Makin tajam dan terpusat pada satu kata teratas', why: 'Suhu rendah yang menajamkan peluang; suhu tinggi meratakannya.' },
            { text: 'Makin merata, memberi peluang lebih besar pada kata berskor rendah dan menaikkan entropi', right: true, why: 'Membagi logit dengan T besar memperkecil selisih skor sehingga peluang menyebar dan entropi meningkat.' },
            { text: 'Semua peluang menjadi negatif', why: 'Nilai eksponensial e^(z/T) selalu positif sehingga peluang softmax selalu antara 0% dan 100%.' },
            { text: 'Jumlah total peluang menjadi lebih dari 100%', why: 'Softmax selalu membagi dengan jumlah total sehingga semua peluang tepat berjumlah 100%.' },
          ],
        },
        {
          q: 'Jika Top-k diatur ke 1, apa yang terjadi saat kamu menekan "Pilih 1 kata" 10 kali pada T = 2,0?',
          options: [
            { text: 'Kesepuluh sampel pasti memilih kata teratas yang sama (peluang 100%)', right: true, why: 'Top-k = 1 menyaring semua kandidat lain sehingga peluang 100% tertumpu pada satu kata saja berapa pun suhunya.' },
            { text: 'Akan memilih kata secara acak merata dari keenam kandidat', why: 'Kandidat di luar peringkat 1 sudah dibuang sebelum pengundian.' },
            { text: 'Entropi mencapai nilai maksimumnya', why: 'Dengan hanya satu pilihan tersisa, ketidakpastian (entropi) adalah 0 bit.' },
          ],
        },
        {
          q: 'Mengapa model bahasa AI kadang menyebutkan fakta yang keliru dengan tata bahasa yang sangat lancar dan meyakinkan?',
          options: [
            { text: 'Karena AI sengaja ingin menipu pengguna', why: 'Model tidak memiliki niat; kesalahan berasal dari mekanisme statistiknya.' },
            { text: 'Karena AI menyusun kalimat dengan mengundi kata lanjutan yang wajar secara statistik, bukan memverifikasi fakta nyata', right: true, why: 'Prediksi token berikutnya mengutamakan kewajaran bahasa, sehingga tetap bisa memilih kelanjutan yang keliru secara fakta.' },
            { text: 'Karena komputer tidak bisa menyimpan teks dengan benar', why: 'Komputer menyimpan teks secara akurat; penyebabnya adalah prediksi probabilistik tanpa pengecekan fakta.' },
          ],
        },
      ],
    },
    teacher: {
      en: {
        goal: 'Students demystify generative AI by seeing the exact math of attention, logits, softmax temperature, Top-k filtering, and why fact-checking remains essential.',
        time: '30 minutes (directly supports AI literacy / Kurikulum Merdeka Koding & Kecerdasan Artifisial).',
        before: 'Write "The astronomer looked through the ___" on the board and ask students for the first word that pops into their minds. Note how the class itself forms a probability distribution!',
        during: 'Collect 10 then 20 draws at T = 1 and Top-k = 6. Ask for the second batch count by subtraction. Compare both senses of “bank” and identify contextual clues.',
        after: 'For the triangle, raise “four” above all other scores and set Top-k = 1. Let students count the sides of a drawing and explain why certainty can coexist with error.',
        answers: 'Astronomer with initial scores and Top-k = 6. For T = 0.2, 1 and 2 the probabilities of “telescope” are 99.8%, 66.5% and 41.9%. Entropies are 0.02, 1.49 and 2.19 bits. Counts vary.',
        listen: 'Ask which quantities were supplied and which were calculated. Starting scores and arcs are examples. The probabilities are calculated from the retained scores and temperature.',
        oneDevice: 'Let students vote on what will happen if you drag "banana"’s logit bar upward, then click Sample 10× together to test probability vs frequency.',
      },
      id: {
        goal: 'Siswa memahami cara kerja AI generatif secara transparan melalui attention, skor logit, suhu softmax, filter Top-k, serta pentingnya verifikasi fakta.',
        time: '30 menit (selaras langsung dengan mata pelajaran Koding & Kecerdasan Artifisial Kurikulum Merdeka).',
        before: 'Tulis "Astronom itu mengamati langit lewat ___" di papan dan minta tiap siswa menyebut satu kata pelengkap. Tunjukkan bahwa jawaban sekelas sendiri membentuk distribusi peluang!',
        during: 'Catat hasil 10 lalu 20 undian pada T = 1 dan Top-k = 6. Minta siswa mencari hasil kelompok kedua dengan pengurangan. Bandingkan kedua arti “bisa” dan cari petunjuk konteks.',
        after: 'Untuk segitiga, naikkan skor “empat” hingga tertinggi dan atur Top-k = 1. Minta siswa menghitung sisi gambar dan menjelaskan bagaimana hasil yang pasti bisa keliru.',
        answers: 'Kalimat astronom dengan skor awal dan Top-k = 6. Untuk T = 0,2 lalu 1 dan 2, peluang “teleskop” adalah 99,8%, 66,5% dan 41,9%. Entropinya 0,02 lalu 1,49 dan 2,19 bit. Jumlah kemunculan dapat berbeda.',
        listen: 'Tanyakan mana yang diberikan dan mana yang dihitung. Skor awal dan lengkungan adalah contoh. Peluang dihitung dari skor yang lolos penyaringan dan suhu.',
        oneDevice: 'Ajak kelas menebak apa yang terjadi bila titik logit "pisang" digeser naik, lalu tekan Sampel 10× bersama untuk membandingkan peluang teori dengan frekuensi hasil.',
      },
    },
    figure: {
      svg: (lang) => {
        const isId = lang === 'id';
        return `<svg viewBox="0 0 460 165" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${isId ? 'Alur prediksi kata berikutnya AI: konteks, attention, logit, softmax, dan sampel' : 'AI next-word prediction pipeline: context, attention, logits, softmax, and sampling'}">
  <rect width="460" height="165" rx="10" fill="#0f172a"/>
  <rect x="16" y="34" width="96" height="44" rx="7" fill="#1e293b" stroke="#38bdf8"/>
  <text x="64" y="53" fill="#7dd3fc" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle">${isId ? 'Konteks' : 'Context'}</text>
  <text x="64" y="68" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle">${isId ? 'Token awal' : 'Prompt tokens'}</text>
  <path d="M114 56 L132 56" stroke="#94a3b8" stroke-width="2"/><polygon points="132,56 125,52 125,60" fill="#94a3b8"/>
  <rect x="134" y="34" width="96" height="44" rx="7" fill="#1e293b" stroke="#a78bfa"/>
  <text x="182" y="53" fill="#c4b5fd" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle">Attention</text>
  <text x="182" y="68" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle">${isId ? 'Skor logit z' : 'Raw logits z'}</text>
  <path d="M232 56 L250 56" stroke="#94a3b8" stroke-width="2"/><polygon points="250,56 243,52 243,60" fill="#94a3b8"/>
  <rect x="252" y="34" width="96" height="44" rx="7" fill="#1e293b" stroke="#fbbf24"/>
  <text x="300" y="53" fill="#fde047" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle">Softmax (T)</text>
  <text x="300" y="68" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle">+ Top-k</text>
  <path d="M350 56 L368 56" stroke="#94a3b8" stroke-width="2"/><polygon points="368,56 361,52 361,60" fill="#94a3b8"/>
  <rect x="370" y="34" width="74" height="44" rx="7" fill="#1e293b" stroke="#34d399"/>
  <text x="407" y="53" fill="#6ee7b7" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle">${isId ? 'Sampel' : 'Sample'}</text>
  <text x="407" y="68" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle">${isId ? 'Kata baru' : 'Next token'}</text>
  <rect x="36" y="102" width="388" height="44" rx="6" fill="#111b30" stroke="#334155"/>
  <text x="230" y="120" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="11" font-weight="600" text-anchor="middle">${isId ? 'Suhu T rendah → peluang tajam (pasti)  |  Suhu T tinggi → peluang rata (kreatif &amp; berisiko)' : 'Low T → sharp probabilities (focused)  |  High T → flat probabilities (creative &amp; risky)'}</text>
  <text x="230" y="137" fill="#94a3b8" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle">P(wᵢ) = e^(zᵢ / T) / Σ e^(zⱼ / T)</text>
</svg>`;
      },
      caption: {
        en: 'Next-word prediction converts context attention into raw logits, scales them by temperature T through softmax and Top-k, and samples one token.',
        id: 'Prediksi kata berikutnya mengubah attention konteks menjadi skor logit, mengaturnya dengan suhu T melalui softmax dan Top-k, lalu mengundi satu token.',
      },
    },
  },
};
