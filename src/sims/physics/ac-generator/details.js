// Long-form text for the AC Generator sim (Fase F, grade 12).
export default {
  objectives: {
    en: [
      'Read the voltage at different angles and explain why it is largest when the flux is zero.',
      'Find by measuring how turns, field, area and speed decide the peak voltage ε₀ = NBAω.',
      'Compare peak and effective voltage, and explain what a commutator changes.',
    ],
    id: [
      'Membaca tegangan pada berbagai sudut dan menjelaskan mengapa nilainya terbesar ketika fluks nol.',
      'Menemukan lewat pengukuran bagaimana lilitan, medan, luas, dan kecepatan putar menentukan tegangan puncak ε₀ = NBAω.',
      'Membandingkan tegangan puncak dan efektif, serta menjelaskan apa yang diubah komutator.',
    ],
  },
  tryThis: {
    en: [
      'Play the film and count: how often does the lamp light up in one turn? Why not once?',
      'Take 25 Hz instead of 50 Hz. Change one other setting so that the AC voltmeter shows 22.2 V again. What is still different?',
      'Find settings at 50 Hz for which the AC voltmeter shows 220 V, as in a wall socket. How high is the peak?',
    ],
    id: [
      'Putar filmnya dan hitung: berapa kali lampu menyala dalam satu putaran? Mengapa bukan sekali?',
      'Gunakan 25 Hz, bukan 50 Hz. Ubah satu pengaturan lain agar voltmeter AC kembali menunjukkan 22,2 V. Apa yang tetap berbeda?',
      'Cari pengaturan pada 50 Hz yang membuat voltmeter AC menunjukkan 220 V, seperti stopkontak. Berapa tinggi puncaknya?',
    ],
  },

  learn: {
    background: {
      en: [
        'A generator turns mechanical motion into electrical energy using Faraday\'s law of induction: an EMF is induced in a coil whenever the magnetic flux through it changes, ε = −N dΦ/dt. The flux through one turn of a flat coil of area A in a uniform field B is Φ = BA cos θ, where θ is the angle between the field and the normal to the coil. In a generator the coil is rotated at constant angular speed ω = 2πf, so θ = ωt and the flux through N turns oscillates: Φ_total = NBA cos ωt. The maximum flux NBA occurs when the coil face is perpendicular to the field.',
        'Differentiating gives the induced EMF ε = −dΦ_total/dt = NBAω sin ωt. It is a sine wave with peak value ε₀ = NBAω, so the voltage grows with more turns, a stronger magnet, a bigger coil or faster rotation. Notice the quarter-cycle shift: the EMF is largest when the flux is zero, because that is when the flux is changing fastest, and zero when the flux is maximum, because the flux is momentarily not changing at all. Show the flux in the sim and compare the two curves to see this shift.',
        'The numbers matter. A school coil with N = 100 turns, A = 100 cm² = 0.010 m², B = 0.10 T spun at 50 Hz (ω = 314 rad/s) gives ε₀ = 100 × 0.10 × 0.010 × 314 = 31.4 V. The effective (rms) value, which decides the heating in a resistor, is ε_rms = ε₀/√2 = 22.2 V. Mains electricity in Indonesia is 220 V rms at 50 Hz, so its peak is 311 V. Power-station generators use electromagnets of about 1 T, many turns and large areas, and are kept at a steady speed to hold the grid at 50 Hz: 3000 turns per minute with one pair of poles, and fewer with more pairs.',
        'The rotating coil must be connected to the outside circuit without the wires twisting. Slip rings are two metal rings on the axle, one for each end of the coil, touched by fixed carbon brushes; they deliver the alternating EMF unchanged. A commutator is a single ring split into two halves: every half turn the brushes swap which half they touch, exactly when the EMF changes sign, so the output is always the same polarity, ε_out = |NBAω sin ωt|. This is pulsing DC, used in simple dynamos; smoothing it needs capacitors or many coils at different angles. Reversing the idea, feeding current into a commutator machine makes it a DC motor.',
      ],
      id: [
        'Generator mengubah gerak mekanik menjadi energi listrik berdasarkan hukum induksi Faraday: GGL terinduksi dalam kumparan setiap kali fluks magnet yang menembusnya berubah, ε = −N dΦ/dt. Fluks melalui satu lilitan kumparan datar berluas A dalam medan seragam B adalah Φ = BA cos θ, dengan θ sudut antara medan dan garis normal kumparan. Pada generator, kumparan diputar dengan kecepatan sudut tetap ω = 2πf, sehingga θ = ωt dan fluks melalui N lilitan berosilasi: Φ_total = NBA cos ωt. Fluks maksimum NBA terjadi ketika bidang kumparan tegak lurus medan.',
        'Menurunkan terhadap waktu memberikan GGL induksi ε = −dΦ_total/dt = NBAω sin ωt. Ini gelombang sinus dengan nilai puncak ε₀ = NBAω, sehingga tegangan bertambah dengan lebih banyak lilitan, magnet lebih kuat, kumparan lebih besar, atau putaran lebih cepat. Perhatikan pergeseran seperempat siklus: GGL terbesar saat fluks nol, karena saat itulah fluks berubah paling cepat, dan nol saat fluks maksimum, karena sesaat fluks tidak berubah. Tampilkan fluksnya di simulasi dan bandingkan kedua kurva untuk melihat pergeseran ini.',
        'Angkanya penting. Kumparan sekolah dengan N = 100 lilitan, A = 100 cm² = 0,010 m², B = 0,10 T yang diputar 50 Hz (ω = 314 rad/s) menghasilkan ε₀ = 100 × 0,10 × 0,010 × 314 = 31,4 V. Nilai efektif (rms), yang menentukan pemanasan pada resistor, adalah ε_rms = ε₀/√2 = 22,2 V. Listrik PLN di Indonesia 220 V rms pada 50 Hz, sehingga puncaknya 311 V. Generator pembangkit listrik memakai elektromagnet sekitar 1 T, banyak lilitan dan luas besar, dan dijaga pada kecepatan tetap agar jaringan tetap 50 Hz: 3000 putaran per menit dengan satu pasang kutub, dan lebih lambat dengan lebih banyak pasang.',
        'Kumparan yang berputar harus terhubung ke rangkaian luar tanpa kabel terpilin. Cincin geser adalah dua cincin logam pada poros, satu untuk tiap ujung kumparan, yang disentuh sikat karbon diam; cincin ini menyalurkan GGL bolak-balik tanpa perubahan. Komutator adalah satu cincin yang dibelah dua: setiap setengah putaran sikat bertukar belahan yang disentuhnya, tepat saat GGL berganti tanda, sehingga keluaran selalu berpolaritas sama, ε_out = |NBAω sin ωt|. Inilah DC berdenyut yang dipakai dinamo sederhana; meratakannya memerlukan kapasitor atau banyak kumparan pada sudut berbeda. Jika dibalik, mengalirkan arus ke mesin berkomutator menjadikannya motor DC.',
      ],
    },
    figure: {
      caption: {
        en: 'Flux Φ = NBA cos ωt (top) and EMF ε = NBAω sin ωt (bottom) over one rotation. The EMF peaks when the flux crosses zero, where the coil is edge-on to the field and the flux changes fastest.',
        id: 'Fluks Φ = NBA cos ωt (atas) dan GGL ε = NBAω sin ωt (bawah) selama satu putaran. GGL mencapai puncak saat fluks melewati nol, ketika kumparan sejajar medan dan fluks berubah paling cepat.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const cosPts = [], sinPts = [];
        for (let i = 0; i <= 60; i++) {
          const x = 60 + i * 4.5, th = i / 60 * 2 * Math.PI;
          cosPts.push(`${x.toFixed(1)},${(70 - 40 * Math.cos(th)).toFixed(1)}`);
          sinPts.push(`${x.toFixed(1)},${(170 - 40 * Math.sin(th)).toFixed(1)}`);
        }
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Flux and EMF of a rotating coil', 'Fluks dan GGL kumparan berputar')}">
  <style>text{font:12px system-ui,sans-serif;fill:currentColor}.ax{stroke:currentColor;stroke-width:1.2;fill:none;opacity:.6}</style>
  <line x1="60" y1="70" x2="330" y2="70" class="ax"/>
  <line x1="60" y1="170" x2="330" y2="170" class="ax"/>
  <line x1="60" y1="25" x2="60" y2="215" class="ax"/>
  <polyline points="${cosPts.join(' ')}" fill="none" stroke="#38bdf8" stroke-width="2.2"/>
  <polyline points="${sinPts.join(' ')}" fill="none" stroke="#fbbf24" stroke-width="2.2"/>
  <line x1="127.5" y1="25" x2="127.5" y2="215" class="ax" stroke-dasharray="3 3"/>
  <line x1="262.5" y1="25" x2="262.5" y2="215" class="ax" stroke-dasharray="3 3"/>
  <text x="8" y="40" style="fill:#38bdf8">Φ</text>
  <text x="8" y="140" style="fill:#fbbf24">ε</text>
  <text x="66" y="24">Φ = NBA cos ωt</text>
  <text x="66" y="124">ε = NBAω sin ωt</text>
  <text x="300" y="60">NBA</text>
  <text x="296" y="160">NBAω</text>
  <text x="112" y="230">T/4</text>
  <text x="180" y="230">T/2</text>
  <text x="246" y="230">3T/4</text>
  <text x="318" y="230">T</text>
  <rect x="100" y="40" width="4" height="60" fill="currentColor" opacity=".35"/>
  <rect x="235" y="40" width="4" height="60" fill="currentColor" opacity=".35"/>
  <rect x="138" y="72" width="4" height="14" fill="currentColor" opacity=".35"/>
  <text x="104" y="112" font-size="10" opacity=".8">${L('edge-on', 'sejajar')}</text>
  <text x="140" y="96" font-size="10" opacity=".8">${L('face-on', 'tegak lurus')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Flux through a rotating coil: Φ = NBA cos ωt, with ω = 2πf; it is maximum (NBA) when the coil faces the field.',
        'Faraday\'s law gives ε = −dΦ/dt = NBAω sin ωt: a sine wave shifted a quarter cycle from the flux.',
        'Peak EMF ε₀ = NBAω: doubling N, B, A or f doubles the peak voltage; doubling f also doubles the frequency of the output.',
        'ε_rms = ε₀/√2 is the equivalent steady voltage for heating; 220 V mains has a peak of about 311 V.',
        'Slip rings deliver AC; a split-ring commutator reverses the connections every half turn and gives pulsing DC, |ε|.',
      ],
      id: [
        'Fluks melalui kumparan berputar: Φ = NBA cos ωt, dengan ω = 2πf; maksimum (NBA) saat kumparan menghadap medan.',
        'Hukum Faraday memberi ε = −dΦ/dt = NBAω sin ωt: gelombang sinus yang bergeser seperempat siklus dari fluks.',
        'GGL puncak ε₀ = NBAω: menggandakan N, B, A, atau f menggandakan tegangan puncak; menggandakan f juga menggandakan frekuensi keluaran.',
        'ε_rms = ε₀/√2 adalah tegangan tetap yang setara untuk pemanasan; listrik 220 V memiliki puncak sekitar 311 V.',
        'Cincin geser menyalurkan AC; komutator cincin belah membalik sambungan tiap setengah putaran dan menghasilkan DC berdenyut, |ε|.',
      ],
    },
    vocabulary: {
      en: [
        ['Magnetic flux (Φ)', 'The amount of field passing through a surface, Φ = BA cos θ, measured in webers (1 Wb = 1 T·m²).'],
        ['Faraday\'s law', 'The induced EMF equals minus the rate of change of flux: ε = −N dΦ/dt.'],
        ['EMF (ε)', 'Electromotive force: the voltage a source can supply, in volts.'],
        ['Angular frequency (ω)', 'ω = 2πf, in rad/s; one rotation per second is 6.28 rad/s.'],
        ['rms value', 'Root-mean-square: for a sine wave ε_rms = ε₀/√2 ≈ 0.707 ε₀.'],
        ['Slip rings and brushes', 'Rings on the axle and fixed contacts that connect a rotating coil to a stationary circuit.'],
        ['Commutator', 'A split ring that swaps the coil connections every half turn, making the output one-directional.'],
      ],
      id: [
        ['Fluks magnet (Φ)', 'Banyaknya medan yang menembus suatu permukaan, Φ = BA cos θ, dalam weber (1 Wb = 1 T·m²).'],
        ['Hukum Faraday', 'GGL induksi sama dengan negatif laju perubahan fluks: ε = −N dΦ/dt.'],
        ['GGL (ε)', 'Gaya gerak listrik: tegangan yang dapat diberikan sumber, dalam volt.'],
        ['Frekuensi sudut (ω)', 'ω = 2πf, dalam rad/s; satu putaran per sekon sama dengan 6,28 rad/s.'],
        ['Nilai rms', 'Akar rata-rata kuadrat: untuk gelombang sinus ε_rms = ε₀/√2 ≈ 0,707 ε₀.'],
        ['Cincin geser dan sikat', 'Cincin pada poros dan kontak diam yang menghubungkan kumparan berputar dengan rangkaian diam.'],
        ['Komutator', 'Cincin belah yang menukar sambungan kumparan tiap setengah putaran, sehingga keluaran searah.'],
      ],
    },
    misconceptions: {
      en: [
        ['The EMF is biggest when the most flux passes through the coil.', 'The EMF depends on how fast the flux changes, not on how much there is. At maximum flux the rate of change is zero, so the EMF is zero.'],
        ['Spinning the coil faster only makes the voltage change more often.', 'It also raises the peak voltage, because ε₀ = NBAω grows with ω. Doubling f doubles both the frequency and the amplitude.'],
        ['A commutator makes smooth, steady DC.', 'A single-coil commutator gives pulsing DC that still drops to zero twice per turn; smoothing needs filters or many coils.'],
      ],
      id: [
        ['GGL terbesar saat fluks yang menembus kumparan paling banyak.', 'GGL bergantung pada seberapa cepat fluks berubah, bukan pada banyaknya. Saat fluks maksimum laju perubahannya nol, sehingga GGL nol.'],
        ['Memutar kumparan lebih cepat hanya membuat tegangan berubah lebih sering.', 'Itu juga menaikkan tegangan puncak, karena ε₀ = NBAω bertambah dengan ω. Menggandakan f menggandakan frekuensi sekaligus amplitudo.'],
        ['Komutator menghasilkan DC yang halus dan tetap.', 'Komutator satu kumparan menghasilkan DC berdenyut yang masih turun ke nol dua kali per putaran; meratakannya memerlukan filter atau banyak kumparan.'],
      ],
    },
    realWorld: {
      en: [
        'Every power station, whether coal, gas, hydro, nuclear or wind, ends in a generator spinning at a fixed frequency: 50 Hz in Indonesia and Europe, 60 Hz in the Americas.',
        'A bicycle dynamo is a small generator; pedalling faster makes the lamp brighter because ε₀ ∝ ω.',
        'Hand-crank torches and shake-to-charge flashlights use the same induction principle at a few hertz.',
        'Regenerative braking in electric cars and trains runs the motor backwards as a generator, feeding energy to the battery or the grid.',
      ],
      id: [
        'Setiap pembangkit listrik, baik batu bara, gas, air, nuklir, maupun angin, berakhir pada generator yang berputar dengan frekuensi tetap: 50 Hz di Indonesia dan Eropa, 60 Hz di Amerika.',
        'Dinamo sepeda adalah generator kecil; mengayuh lebih cepat membuat lampu lebih terang karena ε₀ ∝ ω.',
        'Senter engkol tangan dan senter kocok memakai prinsip induksi yang sama pada beberapa hertz.',
        'Pengereman regeneratif pada mobil dan kereta listrik menjalankan motor terbalik sebagai generator, mengalirkan energi ke baterai atau jaringan.',
      ],
    },
    questions: {
      en: [
        { q: 'A coil of 200 turns and area 50 cm² rotates at 60 Hz in a 0.20 T field. Find the peak and rms EMF.', a: 'ω = 2π × 60 = 377 rad/s. ε₀ = NBAω = 200 × 0.20 × 0.0050 × 377 = 75.4 V. ε_rms = 75.4/√2 = 53.3 V.' },
        { q: 'At what position of the coil is the induced EMF zero, and why?', a: 'When the coil faces the field (θ = 0° or 180°), the flux is at a maximum or minimum and momentarily not changing, so dΦ/dt = 0 and ε = 0.' },
        { q: 'You want to double the peak voltage of a generator without changing the coil or the magnet. What can you do, and what else changes?', a: 'Double the rotation frequency. The peak doubles because ε₀ ∝ ω, but the output frequency also doubles, from 50 Hz to 100 Hz for example.' },
      ],
      id: [
        { q: 'Kumparan 200 lilitan berluas 50 cm² berputar 60 Hz dalam medan 0,20 T. Tentukan GGL puncak dan rms.', a: 'ω = 2π × 60 = 377 rad/s. ε₀ = NBAω = 200 × 0,20 × 0,0050 × 377 = 75,4 V. ε_rms = 75,4/√2 = 53,3 V.' },
        { q: 'Pada posisi kumparan yang mana GGL induksi nol, dan mengapa?', a: 'Saat kumparan menghadap medan (θ = 0° atau 180°), fluks berada di maksimum atau minimum dan sesaat tidak berubah, sehingga dΦ/dt = 0 dan ε = 0.' },
        { q: 'Kamu ingin menggandakan tegangan puncak generator tanpa mengubah kumparan atau magnet. Apa yang bisa dilakukan, dan apa lagi yang berubah?', a: 'Gandakan frekuensi putaran. Puncaknya menjadi dua kali karena ε₀ ∝ ω, tetapi frekuensi keluaran juga menjadi dua kali, misalnya dari 50 Hz ke 100 Hz.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Use 100 turns, 0.1 T, 100 cm² and 50 Hz. At which of these angles is the voltage exactly zero?', options: [
          { text: '90°', why: 'There the voltage is at its peak, 31.4 V.' },
          { text: '180°', why: 'Yes. The face of the coil looks along the field, and the flux does not change for a moment.', right: true },
          { text: '270°', why: 'There the voltage is −31.4 V.' },
        ] },
        { q: 'You turn a generator twice as fast. What happens to its voltage?', options: [
          { text: 'The peak stays the same, but it changes twice as often.', why: 'The flux also changes twice as fast, so the peak grows.' },
          { text: 'The peak doubles, and it changes twice as often.', why: 'Yes. That is why power stations hold their speed so exactly.', right: true },
          { text: 'The peak doubles, but it changes just as often as before.', why: 'Each turn gives one full wave. Twice the turns give twice the waves.' },
        ] },
        { q: 'A bicycle dynamo has a magnet that turns inside a fixed coil. Does it need slip rings?', options: [
          { text: 'No, because the wires of the coil do not turn.', why: 'Yes. Only the flux has to change. Most large generators work this way too.', right: true },
          { text: 'Yes, otherwise there is no voltage.', why: 'The voltage comes from the changing flux, not from the rings.' },
          { text: 'Yes, otherwise it gives direct current.', why: 'A turning magnet also gives alternating voltage.' },
        ] },
      ],
      id: [
        { q: 'Gunakan 100 lilitan, 0,1 T, 100 cm², dan 50 Hz. Pada sudut mana tegangannya tepat nol?', options: [
          { text: '90°', why: 'Di sana tegangannya di puncak, 31,4 V.' },
          { text: '180°', why: 'Benar. Bidang kumparan menghadap searah medan, dan fluksnya sesaat tidak berubah.', right: true },
          { text: '270°', why: 'Di sana tegangannya −31,4 V.' },
        ] },
        { q: 'Kamu memutar generator dua kali lebih cepat. Apa yang terjadi pada tegangannya?', options: [
          { text: 'Puncaknya tetap, tetapi berubah dua kali lebih sering.', why: 'Fluksnya juga berubah dua kali lebih cepat, jadi puncaknya membesar.' },
          { text: 'Puncaknya menjadi dua kali, dan berubah dua kali lebih sering.', why: 'Benar. Itulah sebabnya pembangkit listrik menjaga kecepatannya dengan sangat tepat.', right: true },
          { text: 'Puncaknya menjadi dua kali, tetapi berubah sesering semula.', why: 'Setiap putaran memberi satu gelombang penuh. Dua kali putaran memberi dua kali gelombang.' },
        ] },
        { q: 'Dinamo sepeda memiliki magnet yang berputar di dalam kumparan diam. Apakah dinamo itu memerlukan cincin geser?', options: [
          { text: 'Tidak, karena kawat kumparannya tidak berputar.', why: 'Benar. Yang perlu berubah hanya fluksnya. Kebanyakan generator besar juga bekerja seperti ini.', right: true },
          { text: 'Ya, tanpa itu tidak ada tegangan.', why: 'Tegangannya berasal dari fluks yang berubah, bukan dari cincin.' },
          { text: 'Ya, tanpa itu menghasilkan arus searah.', why: 'Magnet yang berputar juga menghasilkan tegangan bolak-balik.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils connect the position of the coil with the voltage and find the four factors of the peak voltage.',
        time: '45 minutes',
        before: 'Repeat with one question: when does a coil give a voltage? Then turn a book in the direction of an imagined field and let pupils say when most lines pass through.',
        during: 'Pupils need the peak for every comparison. Let them stay at 90° (12.5% of the film). The settings can be changed without going back to the start.',
        after: 'Let pupils sketch the voltage below the flux and mark where the flux is steepest. With older pupils, derive ε₀ = NBAω and check one row.',
        answers: [
          '100 turns, 0.1 T, 100 cm², 50 Hz: 0, about 22, 31.4, 0 and −31.4 V at 0°, 45°, 90°, 180° and 270°.',
          'Twice the turns, field or area: 62.8 V. At 25 Hz: 15.7 V.',
          'AC voltmeter ÷ peak is 0.707 in every row, which is 1/√2.',
          'One turn takes 20 ms at 50 Hz and 40 ms at 25 Hz.',
          'Split ring: +31.4 V at 90° and at 270°.',
          'Try this 1: twice, because the lamp does not care about the direction of the current.',
          'Try this 2: 200 turns, or 0.2 T, or 200 cm². A wave still takes 40 ms instead of 20 ms.',
          'Try this 3: for example 495 turns, 0.2 T and 100 cm². The peak is 311 V.',
        ],
        listen: '“Most flux, so most voltage.” Go to 0° together and read the voltmeter. Then ask how fast the flux changes there.',
        oneDevice: 'Let one pupil turn a sheet of paper as the coil while another moves the film. The class calls out where the voltage must be zero.',
      },
      id: {
        goal: 'Siswa menghubungkan posisi kumparan dengan tegangan dan menemukan empat faktor tegangan puncak.',
        time: '45 menit',
        before: 'Ulangi dengan satu pertanyaan: kapan kumparan menghasilkan tegangan? Lalu putar sebuah buku dalam medan yang dibayangkan dan minta siswa menyebutkan kapan paling banyak garis menembusnya.',
        during: 'Siswa memerlukan puncak untuk setiap perbandingan. Biarkan mereka tetap di 90° (12,5% film). Pengaturan bisa diubah tanpa kembali ke awal.',
        after: 'Minta siswa membuat sketsa tegangan di bawah fluks dan menandai tempat fluks paling curam. Untuk siswa yang lebih tua, turunkan ε₀ = NBAω dan periksa satu baris.',
        answers: [
          '100 lilitan, 0,1 T, 100 cm², 50 Hz: 0; sekitar 22; 31,4; 0; dan −31,4 V pada 0°, 45°, 90°, 180°, dan 270°.',
          'Dua kali lilitan, medan, atau luas: 62,8 V. Pada 25 Hz: 15,7 V.',
          'Voltmeter AC ÷ puncak adalah 0,707 di setiap baris, yaitu 1/√2.',
          'Satu putaran memerlukan 20 ms pada 50 Hz dan 40 ms pada 25 Hz.',
          'Cincin belah: +31,4 V pada 90° dan 270°.',
          'Coba ini 1: dua kali, karena bagi lampu arah arus tidak penting.',
          'Coba ini 2: 200 lilitan, atau 0,2 T, atau 200 cm². Satu gelombang tetap memerlukan 40 ms, bukan 20 ms.',
          'Coba ini 3: misalnya 495 lilitan, 0,2 T, dan 100 cm². Puncaknya 311 V.',
        ],
        listen: '“Fluks terbesar, jadi tegangan terbesar.” Buka 0° bersama-sama dan baca tegangannya. Lalu tanyakan seberapa cepat fluks berubah di sana.',
        oneDevice: 'Minta satu siswa memutar selembar kertas sebagai kumparan sementara siswa lain menggeser filmnya. Kelas menyebutkan di mana tegangannya harus nol.',
      },
    },
  },
};
