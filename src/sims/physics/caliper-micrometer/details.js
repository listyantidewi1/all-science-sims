export default {
  objectives: {
    en: [
      'Read a 0.05 mm Vernier Caliper by summing the main scale (SU) to the left of zero and the aligned vernier tick (SN).',
      'Read a 0.01 mm Micrometer Screw Gauge by summing the sleeve scale (including 0.5 mm half-marks) and the thimble scale.',
      'Compare instrument precision (least count) and half-division measurement uncertainty (±Δx).',
    ],
    id: [
      'Membaca Jangka Sorong (ketelitian 0,05 mm) dengan menjumlahkan Skala Utama (SU) di kiri angka nol dan garis Skala Nonius (SN) yang berimpit.',
      'Membaca Mikrometer Sekrup (ketelitian 0,01 mm) dengan menjumlahkan skala selubung (termasuk garis 0,5 mm) dan skala putar.',
      'Membandingkan ketelitian alat (nilai skala terkecil) serta ketidakpastian pengukuran (±Δx).',
    ],
  },
  tryThis: {
    en: [
      'Select Steel bolt (8.42 mm) on Vernier Caliper, then click Switch Caliper / Micrometer. Notice why the caliper rounds to 8.40 mm while the micrometer resolves 8.42 mm.',
      'In Micrometer mode, slowly slide Jaw opening from 4.45 mm across 4.55 mm and watch the lower blue 0.5 mm tick appear on the sleeve!',
      'Select Mystery A and Mystery B in Practice quiz mode, write SU + SN on paper, then click Reveal to check yourself.',
    ],
    id: [
      'Pilih Baut baja (8,42 mm) pada Jangka Sorong, lalu tekan Ganti Jangka / Mikrometer. Perhatikan jangka sorong membaca 8,40 mm sementara mikrometer membedakan hingga 8,42 mm.',
      'Pada mode Mikrometer, geser bukaan dari 4,45 mm melewati 4,55 mm dan amati garis biru 0,5 mm di bagian bawah selubung mulai tampak!',
      'Pilih Misteri A dan Misteri B pada mode latihan, hitung SU + SN di buku, lalu tekan Tampilkan untuk mengecek jawabanmu.',
    ],
  },
  learn: {
    background: {
      en: [
        'An ordinary classroom ruler only marks every 1 mm, so thin wires, coins, and machined bolts cannot be measured accurately with a ruler alone. Physics labs and workshops use two classic precision instruments: the Vernier Caliper (jangka sorong) and the Micrometer Screw Gauge (mikrometer sekrup).',
        'A 20-division Vernier Caliper has a least count of 0.05 mm (0.005 cm) because 20 vernier spaces span exactly 19 mm (each space is 0.95 mm). To read it: (1) read the last whole millimeter mark on the Main Scale (SU) to the left of the vernier 0 mark; (2) find the single Vernier mark (SN) that lines up straight with a Main Scale line and multiply by 0.05 mm; (3) add SU + SN.',
        'A Micrometer Screw Gauge uses a precision screw whose spindle advances 0.50 mm per full turn of the 50-division thimble, giving a least count of 0.50 / 50 = 0.01 mm — five times finer! Read the sleeve scale (SU) carefully — do NOT miss the lower 0.5 mm half-mark if it is visible past the whole mm tick — then add the thimble number aligned on the horizontal datum line multiplied by 0.01 mm.',
      ],
      id: [
        'Mistar sekolah biasa hanya memiliki skala terkecil 1 mm, sehingga kawat tipis, koin, dan baut mesin tidak dapat diukur secara teliti hanya dengan mistar. Laboratorium fisika dan bengkel teknik menggunakan dua alat ukur presisi utama: Jangka Sorong dan Mikrometer Sekrup.',
        'Jangka Sorong berskala nonius 20 garis memiliki nilai skala terkecil (NST) 0,05 mm (0,005 cm) karena 20 bagian nonius panjangnya tepat 19 mm (tiap bagian 0,95 mm). Cara membacanya: (1) baca garis milimeter utuh pada Skala Utama (SU) tepat di sebelah kiri angka 0 nonius; (2) cari satu garis Skala Nonius (SN) yang tepat segaris dengan garis skala utama lalu kalikan 0,05 mm; (3) jumlahkan SU + SN.',
        'Mikrometer Sekrup memakai ulir halus yang maju 0,50 mm setiap satu putaran penuh selubung putar 50 skala, menghasilkan NST 0,50 / 50 = 0,01 mm — lima kali lebih teliti! Baca Skala Utama (SU) dengan cermat — jangan lewatkan garis 0,5 mm di bagian bawah bila sudah terlihat — lalu tambahkan angka Skala Putar yang berimpit dengan garis mendatar dikali 0,01 mm.',
      ],
    },
    figure: {
      caption: {
        en: 'Top: Vernier Caliper reading SU + (aligned tick × 0.05 mm). Bottom: Micrometer reading sleeve (watch the 0.5 mm lower mark!) + (thimble tick × 0.01 mm).',
        id: 'Atas: Jangka Sorong membaca SU + (garis berimpit × 0,05 mm). Bawah: Mikrometer membaca selubung (perhatikan garis 0,5 mm di bawah!) + (skala putar × 0,01 mm).',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `<svg viewBox="0 0 400 185" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="12" fill="#e4efff" role="img" aria-label="${L('Vernier caliper and micrometer reading formulas', 'Rumus pembacaan jangka sorong dan mikrometer sekrup')}"><rect width="400" height="185" rx="12" fill="#0f2238"/><rect x="18" y="16" width="364" height="70" rx="8" fill="#162c46" stroke="#6ddaff" stroke-width="1.5"/><text x="30" y="36" fill="#6ddaff" font-weight="700">${L('Vernier Caliper (NST = 0.05 mm)', 'Jangka Sorong (NST = 0,05 mm)')}</text><text x="30" y="57" fill="#e4efff">${L('Total = Main Scale (SU) + Aligned Tick × 0.05 mm', 'Hasil = Skala Utama (SU) + Garis Berimpit × 0,05 mm')}</text><text x="30" y="75" fill="#65e7b1" font-size="11">${L('Example: 16.0 mm + (7 × 0.05 mm) = 16.35 ± 0.025 mm', 'Contoh: 16,0 mm + (7 × 0,05 mm) = 16,35 ± 0,025 mm')}</text><rect x="18" y="98" width="364" height="72" rx="8" fill="#162c46" stroke="#ffd479" stroke-width="1.5"/><text x="30" y="118" fill="#ffd479" font-weight="700">${L('Micrometer Screw Gauge (NST = 0.01 mm)', 'Mikrometer Sekrup (NST = 0,01 mm)')}</text><text x="30" y="139" fill="#e4efff">${L('Total = Sleeve (0.5 mm steps) + Thimble × 0.01 mm', 'Hasil = Skala Utama (kelipatan 0,5 mm) + Putar × 0,01 mm')}</text><text x="30" y="157" fill="#65e7b1" font-size="11">${L('Example: 4.5 mm + (23 × 0.01 mm) = 4.73 ± 0.005 mm', 'Contoh: 4,5 mm + (23 × 0,01 mm) = 4,73 ± 0,005 mm')}</text></svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Least count (NST): ruler = 1 mm, 20-div Vernier Caliper = 0.05 mm, Micrometer = 0.01 mm.',
        'Standard single-measurement uncertainty Δx is half the least count (±0.025 mm for caliper, ±0.005 mm for micrometer).',
        'On a micrometer, always inspect whether the lower 0.5 mm tick is uncovered before adding the thimble reading.',
        'Always check for zero error (when jaws are closed tightly) on physical instruments before recording.',
      ],
      id: [
        'Nilai skala terkecil (NST): mistar = 1 mm, Jangka Sorong 20 skala = 0,05 mm, Mikrometer Sekrup = 0,01 mm.',
        'Ketidakpastian pengukuran tunggal Δx bernilai setengah NST (±0,025 mm untuk jangka sorong, ±0,005 mm untuk mikrometer).',
        'Pada mikrometer, selalu periksa apakah garis 0,5 mm di bawah sudah tampak sebelum menjumlahkan skala putar.',
        'Pada alat fisik nyata, selalu periksa kesalahan nol saat rahang rapat sebelum mencatat data.',
      ],
    },
    vocabulary: {
      en: [
        ['Main scale (SU)', 'The fixed millimeter/centimeter scale on the beam or sleeve of the measuring tool.'],
        ['Vernier / Thimble scale (SN)', 'The secondary fine scale that subdivides one main-scale step into 0.05 mm or 0.01 mm increments.'],
        ['Least count (NST)', 'The smallest length change an instrument can resolve directly.'],
        ['Uncertainty (±Δx)', 'Half the least count for a single direct reading, showing the precision interval of the measurement.'],
      ],
      id: [
        ['Skala Utama (SU)', 'Skala tetap dalam milimeter/sentimeter pada batang jangka sorong atau selubung mikrometer.'],
        ['Skala Nonius / Putar (SN)', 'Skala tambahan halus yang membagi satu langkah skala utama menjadi ketelitian 0,05 mm atau 0,01 mm.'],
        ['Nilai Skala Terkecil (NST)', 'Perubahan panjang terkecil yang dapat dibedakan secara langsung oleh alat ukur.'],
        ['Ketidakpastian (±Δx)', 'Setengah dari NST pada pengukuran tunggal yang menyatakan rentang ketelitian hasil ukur.'],
      ],
    },
    misconceptions: {
      en: [
        ['Reading the Vernier Caliper at the left edge of the slider instead of the 0 tick.', 'Always read the Main Scale directly at the vernier 0 mark (drawn in red here), not the outer edge of the metal bracket.'],
        ['Forgetting the 0.5 mm lower mark on a micrometer.', 'Missing the visible 0.5 mm tick causes a huge 0.50 mm error (reading 4.23 mm instead of 4.73 mm!).'],
      ],
      id: [
        ['Membaca Jangka Sorong pada pinggir kiri penggeser, bukan pada garis angka 0 nonius.', 'Selalu baca Skala Utama tepat di sebelah kiri garis 0 nonius (berwarna merah), bukan tepi logam penggeser.'],
        ['Melewatkan garis 0,5 mm di bagian bawah selubung mikrometer.', 'Lupa menghitung garis 0,5 mm yang sudah tampak membuat hasil meleset 0,50 mm (terbaca 4,23 mm padahal 4,73 mm!).'],
      ],
    },
    realWorld: {
      en: [
        'Automotive mechanics use micrometers to check motorcycle brake-disc thickness and piston clearance to 0.01 mm.',
        'CNC machinists and 3D-printing makers use vernier/digital calipers to measure inner hole diameters, outer shafts, and slot depths.',
        'Wire manufacturers verify copper cable gauge with micrometers so electrical circuits carry current safely without overheating.',
      ],
      id: [
        'Mekanik otomotif memakai mikrometer sekrup untuk mengecek ketebalan cakram rem motor dan celah piston hingga ketelitian 0,01 mm.',
        'Teknisi mesin CNC dan pembuat cetak 3D memakai jangka sorong untuk mengukur diameter luar, diameter dalam lubang, serta kedalaman celah.',
        'Pabrik kabel memeriksa diameter kawat tembaga dengan mikrometer agar kabel aman mengalirkan arus listrik tanpa panas berlebih.',
      ],
    },
    questions: {
      en: [
        { q: 'On a micrometer, the sleeve shows 4 mm AND the lower 0.5 mm mark, and the thimble aligns at 23. What is the reading?', a: 'SU = 4.5 mm, SN = 23 × 0.01 = 0.23 mm → Total = 4.73 ± 0.005 mm.' },
        { q: 'On a 0.05 mm caliper, the 0 mark sits just past 12 mm and the 13th vernier tick (6.5) aligns. What is the reading in mm and cm?', a: '12.0 + 13 × 0.05 = 12.65 mm = 1.265 cm.' },
      ],
      id: [
        { q: 'Pada mikrometer, selubung menunjukkan 4 mm DAN garis bawah 0,5 mm, lalu skala putar berimpit di 23. Berapa hasilnya?', a: 'SU = 4,5 mm, SN = 23 × 0,01 = 0,23 mm → Hasil = 4,73 ± 0,005 mm.' },
        { q: 'Pada jangka sorong 0,05 mm, garis 0 lewat sedikit dari 12 mm dan garis nonius ke-13 berimpit. Berapa hasilnya dalam mm dan cm?', a: '12,0 + 13 × 0,05 = 12,65 mm = 1,265 cm.' },
      ],
    },
    quiz: {
      en: [
        {
          q: 'A micrometer sleeve shows 4.5 mm (the 4 mm top mark and the 0.5 mm bottom mark are visible) and the thimble reads 23. What is the measurement?',
          options: [
            { text: '4.23 mm', why: 'That forgets the visible 0.5 mm lower tick on the sleeve!' },
            { text: '4.73 mm', right: true, why: '4.5 mm + 0.23 mm = 4.73 mm (±0.005 mm).' },
            { text: '6.80 mm', why: 'Each thimble tick is 0.01 mm, not 0.1 mm.' },
          ],
        },
        {
          q: 'Which instrument has the smaller least count (higher precision) for measuring a 1.28 mm copper wire?',
          options: [
            { text: 'Classroom ruler (1 mm)', why: 'A 1 mm ruler can only tell you the wire is roughly 1 mm.' },
            { text: 'Vernier Caliper (0.05 mm)', why: 'A 0.05 mm caliper rounds 1.28 mm to 1.30 mm.' },
            { text: 'Micrometer Screw Gauge (0.01 mm)', right: true, why: '0.01 mm least count resolves 1.28 mm exactly to the hundredth of a millimeter.' },
          ],
        },
        {
          q: 'On a 0.05 mm Vernier Caliper, the vernier 0 mark sits between 16 mm and 17 mm, and vernier tick 7 (3.5 label) aligns cleanly. What is the reading?',
          options: [
            { text: '16.35 mm (1.635 cm)', right: true, why: 'SU = 16 mm and SN = 7 × 0.05 mm = 0.35 mm → 16.35 mm = 1.635 cm.' },
            { text: '16.70 mm (1.670 cm)', why: 'Each tick on a 20-division vernier is 0.05 mm, not 0.10 mm.' },
            { text: '17.35 mm (1.735 cm)', why: 'Always read the main-scale tick to the LEFT of the vernier 0 mark (16 mm, not 17 mm).' },
          ],
        },
      ],
      id: [
        {
          q: 'Selubung mikrometer menunjukkan 4,5 mm (garis 4 mm di atas dan garis 0,5 mm di bawah tampak) serta skala putar di angka 23. Berapa hasil ukurnya?',
          options: [
            { text: '4,23 mm', why: 'Jawaban itu melewatkan garis 0,5 mm di bagian bawah selubung!' },
            { text: '4,73 mm', right: true, why: '4,5 mm + 0,23 mm = 4,73 mm (±0,005 mm).' },
            { text: '6,80 mm', why: 'Tiap skala putar bernilai 0,01 mm, bukan 0,1 mm.' },
          ],
        },
        {
          q: 'Alat manakah yang memiliki ketelitian paling tinggi (NST terkecil) untuk mengukur kawat tembaga 1,28 mm?',
          options: [
            { text: 'Mistar sekolah (1 mm)', why: 'Mistar 1 mm hanya mampu memperkirakan kawat sekitar 1 mm.' },
            { text: 'Jangka Sorong (0,05 mm)', why: 'Jangka sorong 0,05 mm hanya bisa membaca kelipatan 0,05 mm (1,30 mm).' },
            { text: 'Mikrometer Sekrup (0,01 mm)', right: true, why: 'NST 0,01 mm mampu membedakan tepat hingga 1,28 mm.' },
          ],
        },
        {
          q: 'Pada Jangka Sorong 0,05 mm, angka 0 nonius berada di antara 16 mm dan 17 mm, dan garis nonius ke-7 berimpit tepat. Berapa hasil ukurnya?',
          options: [
            { text: '16,35 mm (1,635 cm)', right: true, why: 'SU = 16 mm dan SN = 7 × 0,05 mm = 0,35 mm → 16,35 mm = 1,635 cm.' },
            { text: '16,70 mm (1,670 cm)', why: 'Tiap satu garis pada nonius 20 skala bernilai 0,05 mm, bukan 0,10 mm.' },
            { text: '17,35 mm (1,735 cm)', why: 'Selalu baca skala utama di sebelah KIRI angka 0 nonius (16 mm, bukan 17 mm).' },
          ],
        },
      ],
    },
    teacher: {
      en: {
        goal: 'Students learn to read Vernier Calipers and Micrometer Screw Gauges accurately without memorizing blind formulas, including the 0.5 mm half-tick trap.',
        time: '40 minutes: 10 min scale walkthrough, 20 min paired measurement & Mystery A/B challenge, 10 min precision debate.',
        before: ['Ask students to predict what a 0.05 mm caliper reads for an 8.42 mm bolt before switching to the micrometer.'],
        during: ['Have students toggle Hide reading on Mystery A (12.65 mm) and Mystery B (4.73 mm) and write SU + SN in their notebooks before clicking Reveal.', 'Emphasize the blue 0.5 mm lower tick on the micrometer sleeve around 4.5 mm.'],
        after: ['Discuss significant figures and why writing 8.40 mm (not 8.4 mm) communicates the instrument’s resolution.'],
        answers: ['Steel bolt (8.42 mm): Caliper reads 8.40 ± 0.025 mm; Micrometer reads 8.42 ± 0.005 mm.', 'Copper wire (1.28 mm): Caliper reads 1.30 mm; Micrometer reads 1.28 mm.', 'Mystery A = 12.65 mm; Mystery B = 4.73 mm.'],
        listen: '“The micrometer says 4.23 mm!” Point directly to the blue lower 0.5 mm mark sitting past 4 mm on the sleeve.',
        oneDevice: 'Turn on Practice quiz mode on the projector, pick random slider values, and have students hold up whiteboards with SU + SN before clicking Reveal.',
      },
      id: {
        goal: 'Siswa terampil membaca Jangka Sorong dan Mikrometer Sekrup dengan benar, termasuk waspada terhadap garis 0,5 mm pada mikrometer.',
        time: '40 menit: 10 menit penjelasan skala, 20 menit praktikum & tantangan Misteri A/B, 10 menit diskusi ketelitian.',
        before: ['Minta siswa memprediksi hasil bacaan jangka sorong 0,05 mm untuk baut 8,42 mm sebelum beralih ke mikrometer.'],
        during: ['Minta siswa mengaktifkan mode latihan pada Misteri A (12,65 mm) dan Misteri B (4,73 mm) lalu menulis SU + SN di buku sebelum menekan Tampilkan.', 'Tekankan garis biru 0,5 mm di bagian bawah selubung mikrometer saat melewati 4,5 mm.'],
        after: ['Bahas angka penting dan mengapa menulis 8,40 mm (bukan 8,4 mm) menunjukkan tingkat ketelitian alat ukur.'],
        answers: ['Baut baja (8,42 mm): Jangka Sorong 8,40 ± 0,025 mm; Mikrometer 8,42 ± 0,005 mm.', 'Kawat tembaga (1,28 mm): Jangka Sorong 1,30 mm; Mikrometer 1,28 mm.', 'Misteri A = 12,65 mm; Misteri B = 4,73 mm.'],
        listen: '“Mikrometernya terbaca 4,23 mm!” Tunjuk langsung garis biru 0,5 mm di bagian bawah yang sudah lewat dari 4 mm.',
        oneDevice: 'Aktifkan Mode latihan di proyektor, geser bukaan secara acak, lalu minta siswa menuliskan SU + SN sebelum kamu menekan Tampilkan.',
      },
    },
  },
};
