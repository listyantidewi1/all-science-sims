export default {
  objectives: {
    en: [
      'Estimate left-hand and right-hand limits numerically and graphically as x approaches c',
      'Explain why a limit can exist at x = c even when f(c) has no value (a removable hole)',
      'Distinguish continuous points from removable, jump, and infinite (asymptote) discontinuities',
    ],
    id: [
      'Memperkirakan limit kiri dan limit kanan secara numerik maupun grafik saat x mendekati c',
      'Menjelaskan mengapa limit dapat bernilai ada di x = c meskipun f(c) tidak memiliki nilai (lubang dapat dihilangkan)',
      'Membedakan titik kontinu dari diskontinu dapat dihilangkan, diskontinu lompat, dan diskontinu tak hingga (asimtot)',
    ],
  },
  tryThis: {
    en: [
      'Press Animate x → c on sin(x)/x at c = 0 and watch both colored dots glide toward y = 1 even though the center circle is hollow.',
      'Switch to Jump: |x|/x at c = 0. Shrink δ to 0.01 and notice that the left dot stays at −1 while the right dot stays at +1.',
      'Toggle Zoom in around c on (x² − 1)/(x − 1) at c = 1 to inspect the removable hole right at (1, 2).',
      'Type your own function into f(x) = — try (x^2 - 4)/(x - 2) at c = 2 or 1/(x - 1)^2 at c = 1.',
    ],
    id: [
      'Tekan Animasi x → c pada sin(x)/x di c = 0 dan amati kedua titik warna meluncur menuju y = 1 meskipun lingkaran di pusatnya berlubang.',
      'Pindah ke Lompatan: |x|/x di c = 0. Perkecil δ ke 0,01 dan lihat bahwa titik kiri tetap di −1 sedangkan titik kanan tetap di +1.',
      'Aktifkan Perbesar sekitar titik c pada (x² − 1)/(x − 1) di c = 1 untuk mengamati lubang di titik (1, 2).',
      'Ketik fungsimu sendiri di f(x) = — coba (x^2 - 4)/(x - 2) di c = 2 atau 1/(x - 1)^2 di c = 1.',
    ],
  },
  learn: {
    background: {
      en: [
        'A limit asks what value f(x) gets closer and closer to as x approaches a target number c — without ever needing to evaluate f at x = c itself. That subtle separation is the foundation of all calculus: both derivatives (instantaneous slopes) and integrals (exact areas) are defined as limits.',
        'For a two-sided limit lim(x→c) f(x) = L to exist as a finite number, the function must approach the exact same height L from the left (x → c⁻) and from the right (x → c⁺). In sin(x)/x at c = 0, plugging in 0 gives the indeterminate form 0/0, so f(0) has no value; yet approaching from both sides squeezes smoothly toward 1, so the limit is 1.',
        'A function is continuous at c only when three conditions all hold together: f(c) exists, the two-sided limit lim(x→c) f(x) exists, and the two numbers are equal. When one condition fails, we see a characteristic break on the graph: a single-point hole (removable discontinuity), a step where left and right limits disagree (jump discontinuity), or a vertical asymptote where values blow up without bound.',
      ],
      id: [
        'Limit menanyakan nilai berapa yang makin didekati oleh f(x) ketika x mendekati suatu titik c — tanpa perlu menghitung nilai f tepat di x = c. Pemisahan yang halus inilah fondasi seluruh kalkulus: baik turunan (kemiringan sesaat) maupun integral (luas eksak) sama-sama didefinisikan menggunakan limit.',
        'Agar limit dua sisi lim(x→c) f(x) = L ada sebagai bilangan berhingga, kurva harus menuju ketinggian L yang persis sama saat didekati dari kiri (x → c⁻) maupun dari kanan (x → c⁺). Pada sin(x)/x di c = 0, memasukkan 0 menghasilkan bentuk tak tentu 0/0 sehingga f(0) tidak memiliki nilai; namun pendekatan dari kedua sisi menuju 1 dengan mulus, sehingga limitnya bernilai 1.',
        'Suatu fungsi kontinu di titik c hanya jika tiga syarat terpenuhi sekaligus: f(c) ada nilainya, limit dua sisi lim(x→c) f(x) ada, dan kedua nilai tersebut sama. Bila salah satu gagal, kita melihat patahan khas pada grafik: lubang satu titik (diskontinu dapat dihilangkan), tangga ketika limit kiri dan kanan berbeda (diskontinu lompat), atau asimtot tegak ketika nilai membesar tanpa batas.',
      ],
    },
    keyIdeas: {
      en: [
        'The limit at c depends only on the behavior of f(x) near c, never on the value f(c) itself.',
        'A finite two-sided limit exists if and only if the left-hand limit (c⁻) and right-hand limit (c⁺) both exist and are equal.',
        'Continuity at c requires three checks: f(c) exists, lim(x→c) f(x) exists, and lim(x→c) f(x) = f(c).',
        'Discontinuities fall into three main geometric types: holes (removable), jumps, and vertical asymptotes.',
      ],
      id: [
        'Limit di c hanya bergantung pada perilaku f(x) di sekitar c, bukan pada nilai f(c) itu sendiri.',
        'Limit dua sisi berhingga ada jika dan hanya jika limit kiri (c⁻) dan limit kanan (c⁺) sama-sama ada dan bernilai sama.',
        'Kekontinuan di c memerlukan tiga syarat: f(c) ada, lim(x→c) f(x) ada, dan lim(x→c) f(x) = f(c).',
        'Diskontinuitas terbagi menjadi tiga jenis geometris utama: lubang (dapat dihilangkan), lompatan, dan asimtot tegak.',
      ],
    },
    vocabulary: {
      en: [
        ['Limit (lim x→c)', 'The value L that f(x) approaches arbitrarily closely as x approaches c without equaling c.'],
        ['One-sided limit', 'The limit approaching c from only the left (c⁻, where x < c) or only the right (c⁺, where x > c).'],
        ['Continuous', 'Unbroken at c: f(c) is defined, the limit exists, and lim(x→c) f(x) = f(c).'],
        ['Removable discontinuity', 'A single-point hole where the two-sided limit exists but f(c) is missing or placed elsewhere.'],
        ['Jump discontinuity', 'A break where left and right limits are both finite numbers, but they do not match.'],
      ],
      id: [
        ['Limit (lim x→c)', 'Nilai L yang didekati sedekat mungkin oleh f(x) saat x mendekati c tanpa harus sama dengan c.'],
        ['Limit sepihak', 'Limit saat x mendekati c hanya dari kiri (c⁻, dengan x < c) atau hanya dari kanan (c⁺, dengan x > c).'],
        ['Kontinu', 'Tersambung tanpa putus di c: f(c) ada, limitnya ada, dan lim(x→c) f(x) = f(c).'],
        ['Diskontinu dapat dihilangkan', 'Lubang satu titik ketika limit dua sisi ada, tetapi f(c) kosong atau berada di tempat lain.'],
        ['Diskontinu lompat', 'Patahan ketika limit kiri dan limit kanan keduanya bilangan berhingga, namun nilainya berbeda.'],
      ],
    },
    misconceptions: {
      en: [
        ['"If plugging in x = c gives 0/0, then the limit does not exist."', '0/0 is an indeterminate form, not a final answer! Both sin(x)/x at 0 and (x² − 1)/(x − 1) at 1 give 0/0 yet have clean finite limits (1 and 2).'],
        ['"To find any limit, just plug x = c into the formula."', 'Direct substitution only works when the function is continuous at c. At holes, jumps, or asymptotes, you must inspect the approach from both sides.'],
        ['"A graph with a hole at c cannot have a limit at c."', 'A hole only removes the single point f(c); the limit cares exclusively about points arbitrarily close to c, so the limit still exists.'],
      ],
      id: [
        ['"Jika substitusi x = c menghasilkan 0/0, berarti limitnya tidak ada."', '0/0 adalah bentuk tak tentu, bukan jawaban akhir! Baik sin(x)/x di 0 maupun (x² − 1)/(x − 1) di 1 memberi 0/0 namun tetap memiliki limit berhingga (1 dan 2).'],
        ['"Untuk mencari limit apa pun, cukup masukkan x = c ke rumus."', 'Substitusi langsung hanya berlaku jika fungsi kontinu di c. Pada lubang, lompatan, atau asimtot, kamu harus memeriksa pendekatan dari kiri dan kanan.'],
        ['"Grafik yang berlubang di c tidak bisa memiliki limit di c."', 'Lubang hanya menghilangkan satu titik f(c); limit hanya melihat nilai di sekitar c, sehingga limitnya tetap ada.'],
      ],
    },
    realWorld: {
      en: [
        'Instantaneous speed on a car speedometer is defined as the limit of average speed Δd/Δt as the time interval Δt approaches 0.',
        'Signal processing uses the sinc function sin(x)/x (with its removable hole filled at y = 1) to reconstruct smooth digital audio waves.',
        'Physics and engineering test continuity of temperature, pressure, and stress curves to spot phase transitions and shock waves (jump discontinuities).',
      ],
      id: [
        'Kelajuan sesaat pada spidometer kendaraan didefinisikan sebagai limit kelajuan rata-rata Δs/Δt saat selang waktu Δt mendekati 0.',
        'Pengolahan sinyal digital menggunakan fungsi sinc sin(x)/x (dengan lubang di x = 0 diisi nilai 1) untuk merekonstruksi gelombang audio yang halus.',
        'Fisika dan teknik memeriksa kekontinuan kurva suhu, tekanan, dan tegangan untuk mendeteksi transisi fase serta gelombang kejut (diskontinu lompat).',
      ],
    },
    questions: {
      en: [
        { q: 'Why is the limit of (x² − 1)/(x − 1) as x → 1 equal to 2 even though x = 1 makes the denominator zero?', a: 'For all x ≠ 1, (x² − 1)/(x − 1) factors and simplifies to x + 1. As x approaches 1 (without equaling 1), x + 1 approaches 1 + 1 = 2.' },
        { q: 'Why does lim(x→0) |x|/x fail to exist?', a: 'For any negative x, |x|/x = −1, so the left-hand limit is −1. For any positive x, |x|/x = +1, so the right-hand limit is +1. Since −1 ≠ +1, the two-sided limit does not exist.' },
        { q: 'What single change would make f(x) = sin(x)/x continuous at x = 0?', a: 'Define f(0) = 1 piecewise so that f(0) matches the two-sided limit lim(x→0) sin(x)/x = 1.' },
      ],
      id: [
        { q: 'Mengapa limit (x² − 1)/(x − 1) saat x → 1 bernilai 2 padahal x = 1 membuat penyebutnya nol?', a: 'Untuk semua x ≠ 1, (x² − 1)/(x − 1) dapat difaktorkan menjadi x + 1. Saat x mendekati 1 (tanpa sama dengan 1), x + 1 mendekati 1 + 1 = 2.' },
        { q: 'Mengapa lim(x→0) |x|/x tidak ada?', a: 'Untuk setiap x negatif, |x|/x = −1 sehingga limit kirinya −1. Untuk setiap x positif, |x|/x = +1 sehingga limit kanannya +1. Karena −1 ≠ +1, limit dua sisinya tidak ada.' },
        { q: 'Satu perubahan apa yang membuat f(x) = sin(x)/x menjadi kontinu di x = 0?', a: 'Definisikan f(0) = 1 secara sepotong-sepotong sehingga nilai f(0) tepat sama dengan limit dua sisinya yaitu 1.' },
      ],
    },
    quiz: {
      en: [
        {
          q: 'At x = 1, the function f(x) = (x² − 1)/(x − 1) has no value, yet both f(0.999) and f(1.001) are within 0.001 of 2. What is true at x = 1?',
          options: [
            { text: 'The limit is 2, and f has a removable discontinuity (hole) at x = 1', right: true, why: 'Both one-sided limits equal 2, while f(1) is missing — the definition of a removable hole.' },
            { text: 'The limit does not exist because 0/0 has no value', why: 'The limit depends on nearby x values, not on evaluating x = 1 directly.' },
            { text: 'The function is continuous at x = 1', why: 'Continuity also requires f(1) to exist and equal 2.' },
            { text: 'There is a vertical asymptote at x = 1', why: 'Values stay near 2 instead of blowing up toward infinity.' },
          ],
        },
        {
          q: 'Suppose lim(x→2⁻) f(x) = 4 and lim(x→2⁺) f(x) = −1. What can you conclude?',
          options: [
            { text: 'The two-sided limit is 1.5 (the average)', why: 'Limits never average unequal sides; left and right must agree.' },
            { text: 'The two-sided limit does not exist (jump discontinuity)', right: true, why: 'Because 4 ≠ −1, the two-sided limit fails to exist at a jump.' },
            { text: 'The two-sided limit equals f(2)', why: 'Even if f(2) is defined, unequal one-sided limits prevent a two-sided limit.' },
          ],
        },
        {
          q: 'Which three conditions together guarantee that f(x) is continuous at x = c?',
          options: [
            { text: 'f(c) is positive, smooth, and increasing', why: 'Continuous functions can be negative, decreasing, or have sharp corners like |x|.' },
            { text: 'f(c) exists, lim(x→c) f(x) exists, and lim(x→c) f(x) = f(c)', right: true, why: 'These three exact conditions ensure there is no hole, jump, or asymptote at c.' },
            { text: 'Only that f(c) is a finite number', why: 'A jump function can have a finite f(c) and still break.' },
          ],
        },
      ],
      id: [
        {
          q: 'Di x = 1, fungsi f(x) = (x² − 1)/(x − 1) tidak bernilai, namun f(0,999) dan f(1,001) keduanya sangat dekat dengan 2. Apa yang benar di x = 1?',
          options: [
            { text: 'Limitnya 2, dan f memiliki diskontinu dapat dihilangkan (lubang) di x = 1', right: true, why: 'Kedua limit sepihak bernilai 2 sedangkan f(1) kosong — tepat definisi lubang dapat dihilangkan.' },
            { text: 'Limitnya tidak ada karena 0/0 tidak bernilai', why: 'Limit hanya melihat nilai di sekitar x = 1, bukan substitusi langsung di x = 1.' },
            { text: 'Fungsi kontinu di x = 1', why: 'Kekontinuan juga mensyaratkan f(1) ada dan bernilai 2.' },
            { text: 'Terdapat asimtot tegak di x = 1', why: 'Nilai kurva tetap dekat dengan 2, tidak membesar tanpa batas.' },
          ],
        },
        {
          q: 'Misalkan lim(x→2⁻) f(x) = 4 dan lim(x→2⁺) f(x) = −1. Apa kesimpulanmu?',
          options: [
            { text: 'Limit dua sisinya adalah 1,5 (rata-ratanya)', why: 'Limit tidak pernah merata-ratakan sisi yang berbeda; kiri dan kanan harus sama.' },
            { text: 'Limit dua sisinya tidak ada (diskontinu lompat)', right: true, why: 'Karena 4 ≠ −1, limit dua sisi tidak ada dan terbentuk diskontinu lompat.' },
            { text: 'Limit dua sisinya sama dengan f(2)', why: 'Meski f(2) ada, limit kiri dan kanan yang berbeda membuat limit dua sisi tetap tidak ada.' },
          ],
        },
        {
          q: 'Tiga syarat manakah yang bersama-sama menjamin f(x) kontinu di x = c?',
          options: [
            { text: 'f(c) positif, mulus, dan selalu naik', why: 'Fungsi kontinu boleh negatif, turun, atau bersudut tajam seperti |x|.' },
            { text: 'f(c) ada, lim(x→c) f(x) ada, dan lim(x→c) f(x) = f(c)', right: true, why: 'Ketiga syarat tepat ini memastikan tidak ada lubang, lompatan, maupun asimtot di c.' },
            { text: 'Cukup f(c) berupa bilangan berhingga', why: 'Fungsi dengan lompatan bisa saja memiliki f(c) berhingga namun tetap terputus.' },
          ],
        },
      ],
    },
    teacher: {
      en: {
        goal: 'Students connect numerical tables of approaching values (c − δ and c + δ) to the geometric meaning of limits and the three types of discontinuity.',
        time: '30–40 minutes (works well as an introduction to Chapter 1 of Calculus / Matematika Peminatan SMA Kelas XI).',
        before: 'Write f(x) = (x² − 1)/(x − 1) on the board and ask what happens at x = 1. Many students will immediately answer "impossible / no answer" — use that tension to motivate limits.',
        during: 'Animate sin(x)/x first, then switch to |x|/x and 1/x so students contrast all three discontinuity types side by side. Encourage them to toggle Zoom in around c.',
        after: 'Have students type a custom hole function like (x^2 - 9)/(x - 3) and predict both the hole location and the limit before pressing Enter.',
        answers: 'sin(x)/x at 0 → limit 1 (hole); (x²−1)/(x−1) at 1 → limit 2 (hole); |x|/x at 0 → left −1, right +1 (jump); 1/x at 0 → −∞ / +∞ (asymptote).',
        listen: 'Listen for students equating "limit exists" with "continuous" — return to sin(x)/x at c = 0 where the badge reads "Hole (Limit exists)".',
        oneDevice: 'Use the Animate x → c button at the front of class while students read aloud the left and right values from the readout panel beneath the canvas.',
      },
      id: {
        goal: 'Siswa menghubungkan tabel pendekatan numerik (c − δ dan c + δ) dengan makna geometris limit serta tiga jenis diskontinuitas.',
        time: '30–40 menit (cocok sebagai pengantar bab Limit Fungsi Matematika SMA Kelas XI).',
        before: 'Tulis f(x) = (x² − 1)/(x − 1) di papan dan tanyakan nilainya di x = 1. Banyak siswa akan langsung menjawab "tidak bisa dihitung" — gunakan momen ini untuk memperkenalkan konsep limit.',
        during: 'Jalankan animasi sin(x)/x terlebih dahulu, lalu bandingkan dengan |x|/x dan 1/x agar siswa melihat perbedaan lubang, lompatan, dan asimtot secara langsung. Ajak siswa mengaktifkan Perbesar sekitar titik c.',
        after: 'Minta siswa mengetik fungsi berlubang buatan sendiri seperti (x^2 - 9)/(x - 3), lalu menebak lokasi lubang dan nilai limitnya sebelum menekan Enter.',
        answers: 'sin(x)/x di 0 → limit 1 (lubang); (x²−1)/(x−1) di 1 → limit 2 (lubang); |x|/x di 0 → kiri −1, kanan +1 (lompatan); 1/x di 0 → −∞ / +∞ (asimtot).',
        listen: 'Cermati siswa yang menyamakan "limit ada" dengan "kontinu" — tunjukkan kembali sin(x)/x di c = 0 yang berlabel "Lubang (Limit ada)".',
        oneDevice: 'Tekan Animasi x → c di layar kelas sementara siswa membacakan nilai pendekatan kiri dan kanan dari panel pembacaan di bawah kanvas.',
      },
    },
    figure: {
      svg: (lang) => {
        const isId = lang === 'id';
        return `<svg viewBox="0 0 460 165" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${isId ? 'Tiga jenis diskontinuitas: lubang, lompatan, dan asimtot' : 'Three discontinuity types: hole, jump, and asymptote'}">
  <rect width="460" height="165" rx="10" fill="#0f172a"/>
  <g transform="translate(15,15)">
    <rect width="132" height="110" rx="6" fill="#1e293b"/>
    <path d="M16 86 Q66 20 116 86" fill="none" stroke="#58c4dd" stroke-width="2.6"/>
    <circle cx="66" cy="53" r="5" fill="#0f172a" stroke="#58c4dd" stroke-width="2.4"/>
    <circle cx="48" cy="59" r="3.5" fill="#f472b6"/><circle cx="84" cy="59" r="3.5" fill="#fbbf24"/>
    <text x="66" y="132" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="11" font-weight="600" text-anchor="middle">${isId ? 'Lubang (limit ada)' : 'Hole (limit exists)'}</text>
  </g>
  <g transform="translate(164,15)">
    <rect width="132" height="110" rx="6" fill="#1e293b"/>
    <line x1="16" y1="82" x2="66" y2="82" stroke="#58c4dd" stroke-width="2.6"/>
    <line x1="66" y1="34" x2="116" y2="34" stroke="#58c4dd" stroke-width="2.6"/>
    <circle cx="66" cy="82" r="4.5" fill="#0f172a" stroke="#f472b6" stroke-width="2.2"/>
    <circle cx="66" cy="34" r="4.5" fill="#0f172a" stroke="#fbbf24" stroke-width="2.2"/>
    <text x="66" y="132" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="11" font-weight="600" text-anchor="middle">${isId ? 'Lompatan (kiri ≠ kanan)' : 'Jump (left ≠ right)'}</text>
  </g>
  <g transform="translate(313,15)">
    <rect width="132" height="110" rx="6" fill="#1e293b"/>
    <line x1="66" y1="10" x2="66" y2="100" stroke="#fb7185" stroke-width="1.5" stroke-dasharray="4 3"/>
    <path d="M16 62 Q58 64 61 102" fill="none" stroke="#58c4dd" stroke-width="2.6"/>
    <path d="M71 8 Q74 46 116 48" fill="none" stroke="#58c4dd" stroke-width="2.6"/>
    <text x="66" y="132" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="11" font-weight="600" text-anchor="middle">${isId ? 'Asimtot tegak (±∞)' : 'Vertical asymptote (±∞)'}</text>
  </g>
</svg>`;
      },
      caption: {
        en: 'Left: removable hole where both sides meet at the same limit. Center: jump where left and right limits disagree. Right: vertical asymptote diverging to ±∞.',
        id: 'Kiri: lubang dapat dihilangkan ketika kedua sisi bertemu di limit yang sama. Tengah: lompatan ketika limit kiri dan kanan berbeda. Kanan: asimtot tegak menuju ±∞.',
      },
    },
  },
};
