// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Describe that a coil gives a voltage only while the magnetic flux through it changes.',
      'Measure how speed, turns and magnet strength change the peak voltage.',
      'Use Lenz’s law to say which pole the coil turns towards the magnet on the way in and on the way out.',
    ],
    id: [
      'Menjelaskan bahwa kumparan hanya menghasilkan tegangan selama fluks magnet yang menembusnya berubah.',
      'Mengukur bagaimana kelajuan, jumlah lilitan, dan kekuatan magnet mengubah tegangan puncak.',
      'Memakai hukum Lenz untuk menyebutkan kutub kumparan yang menghadap magnet saat magnet masuk dan saat keluar.',
    ],
  },
  tryThis: {
    en: [
      'With 0.5 m/s and 0.2 T, how many turns do you need for a first peak of at least 1000 mV?',
      'Compare “Straight through” with “In, then pull out again” at the same speed. What is the same about the two graphs, although the magnet ends on different sides?',
      'Show the flux. Where on the flux line is the voltage zero, and where is it largest?',
    ],
    id: [
      'Dengan 0,5 m/s dan 0,2 T, berapa lilitan yang diperlukan agar puncak pertama paling sedikit 1000 mV?',
      'Bandingkan “Menembus kumparan” dengan “Masuk, lalu tarik keluar” pada kelajuan yang sama. Apa yang sama pada kedua grafik, padahal magnet berakhir di sisi yang berbeda?',
      'Tampilkan fluksnya. Di bagian mana pada garis fluks tegangannya nol, dan di mana terbesar?',
    ],
  },

  learn: {
    background: {
      en: [
        'In 1831 Michael Faraday discovered that moving a magnet near a coil of wire makes a current flow, with no battery anywhere. The key quantity is the magnetic flux Φ, which you can picture as the number of field lines passing through the coil: Φ = B·A for a field B perpendicular to a loop of area A, measured in webers (1 Wb = 1 T·m²). The flux is large when the magnet sits inside the coil and small when it is far away. The flux graph in the simulation is this bell-shaped curve traced out as the magnet moves.',
        'Faraday\'s law says the induced voltage, called the electromotive force or EMF, equals the rate of change of flux times the number of turns: EMF = −N·ΔΦ/Δt. A coil with 200 turns gives twice the EMF of a 100-turn coil for the same motion, because each turn is a little generator in series. Moving faster changes the flux in less time, so the EMF pulse becomes taller but narrower. A stronger magnet means more flux to change. When the magnet is stationary the flux is constant, ΔΦ = 0, and the EMF is zero no matter how strong the magnet is.',
        'The minus sign is Lenz\'s law: the induced current flows in the direction that opposes the change producing it. When the north pole approaches, the coil\'s own field makes its near face a north pole to push the magnet away; when the magnet leaves, the near face becomes a south pole to pull it back. That is why the needle kicks one way on entry and the opposite way on exit, and why the EMF graph has a negative lobe followed by a positive lobe (or the reverse when the magnet is flipped). Lenz\'s law is really energy conservation: the work you do against this opposing force is what becomes electrical energy.',
        'In the model the coil has an area of about 20 cm² (radius 2.5 cm) and the flux through one turn falls off with distance x from the coil centre as Φ₁ = B·A / (1 + (x/6 cm)²)^1.5, which is the shape of a bar magnet\'s field along its axis. The simulation calculates the EMF directly from this rule and the magnet\'s speed. For a 100-turn coil, a 0.2 T magnet and 0.5 m/s the peak EMF is about 0.3 V; a real school galvanometer would show this clearly.',
      ],
      id: [
        'Pada tahun 1831 Michael Faraday menemukan bahwa menggerakkan magnet di dekat kumparan kawat membuat arus mengalir, tanpa baterai sama sekali. Besaran kuncinya adalah fluks magnet Φ, yang dapat dibayangkan sebagai jumlah garis medan yang menembus kumparan: Φ = B·A untuk medan B yang tegak lurus pada lilitan berluas A, dalam satuan weber (1 Wb = 1 T·m²). Fluksnya besar ketika magnet berada di dalam kumparan dan kecil ketika jauh. Grafik fluks dalam simulasi adalah kurva berbentuk lonceng yang tergambar saat magnet bergerak.',
        'Hukum Faraday menyatakan tegangan induksi, disebut gaya gerak listrik atau GGL, sama dengan laju perubahan fluks dikalikan jumlah lilitan: GGL = −N·ΔΦ/Δt. Kumparan 200 lilitan memberi GGL dua kali kumparan 100 lilitan untuk gerakan yang sama, karena setiap lilitan adalah generator kecil yang tersusun seri. Bergerak lebih cepat mengubah fluks dalam waktu lebih singkat, sehingga pulsa GGL menjadi lebih tinggi tetapi lebih sempit. Magnet yang lebih kuat berarti lebih banyak fluks yang berubah. Ketika magnet diam, fluksnya tetap, ΔΦ = 0, dan GGL nol sekuat apa pun magnetnya.',
        'Tanda minus adalah hukum Lenz: arus induksi mengalir dalam arah yang melawan perubahan penyebabnya. Ketika kutub utara mendekat, medan kumparan sendiri membuat sisi dekatnya menjadi kutub utara untuk mendorong magnet menjauh; ketika magnet pergi, sisi dekat menjadi kutub selatan untuk menariknya kembali. Itulah sebabnya jarum menyimpang ke satu arah saat masuk dan ke arah berlawanan saat keluar, dan grafik GGL memiliki puncak negatif lalu puncak positif (atau sebaliknya jika magnet dibalik). Hukum Lenz sebenarnya adalah kekekalan energi: usaha yang kamu lakukan melawan gaya penolak inilah yang menjadi energi listrik.',
        'Dalam model ini kumparan berluas sekitar 20 cm² (jari-jari 2,5 cm) dan fluks yang menembus satu lilitan berkurang terhadap jarak x dari pusat kumparan sebagai Φ₁ = B·A / (1 + (x/6 cm)²)^1,5, yaitu bentuk medan magnet batang di sepanjang sumbunya. Simulasi menghitung GGL langsung dari aturan ini dan kecepatan magnet. Untuk kumparan 100 lilitan, magnet 0,2 T dan kecepatan 0,5 m/s, GGL puncaknya sekitar 0,3 V; galvanometer sekolah sungguhan akan menunjukkannya dengan jelas.',
      ],
    },
    figure: {
      caption: {
        en: 'Top: flux through the coil as the magnet passes, a bell curve peaking when the magnet is centred. Bottom: the induced EMF is minus the slope of the flux curve, so it is negative while flux rises (magnet entering), zero at the peak, and positive while flux falls (magnet leaving). Faster motion gives a taller, narrower pulse.',
        id: 'Atas: fluks yang menembus kumparan saat magnet lewat, kurva lonceng yang memuncak ketika magnet di tengah. Bawah: GGL induksi adalah negatif dari kemiringan kurva fluks, sehingga negatif saat fluks naik (magnet masuk), nol di puncak, dan positif saat fluks turun (magnet keluar). Gerakan lebih cepat memberi pulsa lebih tinggi dan lebih sempit.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        // flux g(u) = (1+u^2)^-1.5, emf ~ -g'(u) = 3u(1+u^2)^-2.5, u from -3..3
        const pts = [];
        const emf = [];
        for (let i = 0; i <= 60; i++) {
          const u = -3 + (i / 60) * 6;
          const g = Math.pow(1 + u * u, -1.5);
          const e = 3 * u * Math.pow(1 + u * u, -2.5);
          const x = 40 + (i / 60) * 280;
          pts.push(`${x.toFixed(1)},${(100 - g * 70).toFixed(1)}`);
          emf.push(`${x.toFixed(1)},${(182 - e * 50 / 0.86).toFixed(1)}`);
        }
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Flux and induced EMF versus magnet position', 'Fluks dan GGL induksi terhadap posisi magnet')}">
  <style>text{font:10px system-ui,sans-serif;fill:currentColor}.ax{stroke:currentColor;stroke-width:1;opacity:.5;fill:none}</style>
  <path d="M40 100 L320 100 M40 30 L40 105" class="ax"/>
  <polyline points="${pts.join(' ')}" fill="none" stroke="#38bdf8" stroke-width="2"/>
  <text x="44" y="38" fill="#38bdf8">Φ ${L('(flux)', '(fluks)')}</text>
  <text x="180" y="112" text-anchor="middle">${L('magnet centred', 'magnet di tengah')}</text>
  <text x="300" y="112" text-anchor="end">x →</text>
  <path d="M40 182 L320 182 M40 125 L40 236" class="ax"/>
  <polyline points="${emf.join(' ')}" fill="none" stroke="#fbbf24" stroke-width="2"/>
  <text x="44" y="135" fill="#fbbf24">${L('EMF = −N·ΔΦ/Δt', 'GGL = −N·ΔΦ/Δt')}</text>
  <text x="60" y="226" fill="#fbbf24">${L('entering: −', 'masuk: −')}</text>
  <text x="236" y="150" fill="#fbbf24">${L('leaving: +', 'keluar: +')}</text>
  <line x1="180" y1="30" x2="180" y2="240" stroke="currentColor" stroke-dasharray="3 3" opacity=".4"/>
  <rect x="150" y="60" width="60" height="14" rx="3" fill="#ef4444" opacity=".8"/>
  <rect x="180" y="60" width="30" height="14" rx="3" fill="#3b82f6" opacity=".8"/>
  <text x="160" y="71" fill="#fff" font-weight="bold">S</text><text x="192" y="71" fill="#fff" font-weight="bold">N</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Magnetic flux Φ = B·A counts how much field passes through the coil; it peaks when the magnet is centred.',
        'EMF is induced only while the flux changes: EMF = −N·ΔΦ/Δt (Faraday\'s law). A stationary magnet gives zero.',
        'More turns, a stronger magnet or a faster movement all increase the peak EMF; doubling any one of them doubles it.',
        'Lenz\'s law: the induced current opposes the change, so the needle kicks opposite ways on entry and exit, and flipping the magnet flips both kicks.',
        'The area under the EMF pulse equals N times the total flux change, so a faster pass gives a taller but narrower pulse with the same area.',
      ],
      id: [
        'Fluks magnet Φ = B·A menghitung seberapa banyak medan menembus kumparan; puncaknya saat magnet di tengah.',
        'GGL terinduksi hanya saat fluks berubah: GGL = −N·ΔΦ/Δt (hukum Faraday). Magnet yang diam memberi nol.',
        'Lebih banyak lilitan, magnet lebih kuat atau gerakan lebih cepat semuanya memperbesar GGL puncak; menggandakan salah satunya menggandakan GGL.',
        'Hukum Lenz: arus induksi melawan perubahan, sehingga jarum menyimpang berlawanan arah saat masuk dan keluar, dan membalik magnet membalik kedua simpangan.',
        'Luas di bawah pulsa GGL sama dengan N kali perubahan fluks total, sehingga lintasan lebih cepat memberi pulsa lebih tinggi tetapi lebih sempit dengan luas yang sama.',
      ],
    },
    vocabulary: {
      en: [
        ['Magnetic flux (Φ)', 'The amount of magnetic field passing through a loop, Φ = B·A for a perpendicular field; unit weber (Wb).'],
        ['Electromotive force (EMF)', 'The voltage produced by a changing flux, measured in volts.'],
        ['Faraday\'s law', 'EMF = −N·ΔΦ/Δt: the induced voltage equals the number of turns times the rate of flux change.'],
        ['Lenz\'s law', 'The induced current flows so as to oppose the change in flux that caused it.'],
        ['Galvanometer', 'A sensitive meter whose needle deflects left or right in proportion to a small current.'],
        ['Turn', 'One complete loop of wire in a coil; N is the number of turns.'],
      ],
      id: [
        ['Fluks magnet (Φ)', 'Banyaknya medan magnet yang menembus sebuah lilitan, Φ = B·A untuk medan tegak lurus; satuannya weber (Wb).'],
        ['Gaya gerak listrik (GGL)', 'Tegangan yang dihasilkan oleh perubahan fluks, diukur dalam volt.'],
        ['Hukum Faraday', 'GGL = −N·ΔΦ/Δt: tegangan induksi sama dengan jumlah lilitan dikali laju perubahan fluks.'],
        ['Hukum Lenz', 'Arus induksi mengalir dalam arah yang melawan perubahan fluks penyebabnya.'],
        ['Galvanometer', 'Alat ukur peka yang jarumnya menyimpang ke kiri atau kanan sebanding dengan arus kecil.'],
        ['Lilitan', 'Satu putaran penuh kawat dalam kumparan; N adalah jumlah lilitan.'],
      ],
    },
    misconceptions: {
      en: [
        ['A strong magnet held inside a coil produces a current.', 'No. Only a changing flux induces EMF. A magnet at rest, however strong, gives zero; the needle returns to the centre as soon as you stop moving.'],
        ['The induced current always flows the same way.', 'It reverses when the flux change reverses: entering and leaving give opposite kicks, and so does flipping the magnet\'s poles.'],
        ['More turns make the flux bigger.', 'The flux through each turn is set by the magnet and the coil area. More turns multiply the EMF because each turn adds its own ΔΦ/Δt in series.'],
        ['Moving faster sends more flux through the coil.', 'The flux rises to the same value at any speed. A faster pass gives a taller but shorter pulse with the same area under it (N·ΔΦ). It does give more electrical energy, but that comes from you: the coil pushes back harder, so you do more work.'],
      ],
      id: [
        ['Magnet kuat yang dipegang diam di dalam kumparan menghasilkan arus.', 'Tidak. Hanya fluks yang berubah yang menginduksi GGL. Magnet yang diam, sekuat apa pun, memberi nol; jarum kembali ke tengah begitu kamu berhenti bergerak.'],
        ['Arus induksi selalu mengalir ke arah yang sama.', 'Arus berbalik ketika perubahan fluks berbalik: masuk dan keluar memberi simpangan berlawanan, begitu juga membalik kutub magnet.'],
        ['Lebih banyak lilitan membuat fluksnya lebih besar.', 'Fluks tiap lilitan ditentukan oleh magnet dan luas kumparan. Lebih banyak lilitan melipatgandakan GGL karena tiap lilitan menambahkan ΔΦ/Δt-nya sendiri secara seri.'],
        ['Bergerak lebih cepat membuat fluks melalui kumparan lebih besar.', 'Fluksnya naik sampai nilai yang sama pada kelajuan berapa pun. Gerakan lebih cepat memberi pulsa yang lebih tinggi tetapi lebih singkat, dengan luas di bawahnya (N·ΔΦ) yang sama. Energi listriknya memang lebih besar, tetapi itu berasal darimu: kumparan melawan lebih kuat, jadi usahamu lebih besar.'],
      ],
    },
    realWorld: {
      en: [
        'Power-station generators spin coils in magnetic fields (or magnets inside coils) to induce the alternating voltage that reaches every home.',
        'A bicycle dynamo lamp uses a small magnet turned by the wheel; pedal faster and the lamp gets brighter because the flux changes faster.',
        'Induction cooktops change the magnetic field thousands of times a second, inducing currents that heat the pan directly.',
        'Shake-to-charge torches move a magnet through a coil, exactly like this simulation, to charge a capacitor.',
        'Metal detectors and the magnetic strip readers on card machines sense the tiny EMFs induced by moving or changing fields.',
      ],
      id: [
        'Generator pembangkit listrik memutar kumparan dalam medan magnet (atau magnet di dalam kumparan) untuk menginduksi tegangan bolak-balik yang sampai ke setiap rumah.',
        'Lampu dinamo sepeda memakai magnet kecil yang diputar roda; kayuh lebih cepat maka lampu lebih terang karena fluks berubah lebih cepat.',
        'Kompor induksi mengubah medan magnet ribuan kali per detik, menginduksi arus yang memanaskan panci secara langsung.',
        'Senter kocok memindahkan magnet melewati kumparan, persis seperti simulasi ini, untuk mengisi kapasitor.',
        'Detektor logam dan pembaca pita magnetik pada mesin kartu merasakan GGL kecil yang diinduksi oleh medan yang bergerak atau berubah.',
      ],
    },
    questions: {
      en: [
        { q: 'A 100-turn coil gives a peak EMF of 0.30 V when a magnet passes at 0.5 m/s. Predict the peak for 300 turns at 1.0 m/s.', a: 'Tripling the turns triples the EMF and doubling the speed doubles it: 0.30 × 3 × 2 = 1.8 V.' },
        { q: 'The flux through a coil changes by 0.04 Wb in 0.2 s. What is the EMF in a 50-turn coil?', a: 'EMF = N·ΔΦ/Δt = 50 × 0.04 / 0.2 = 10 V (in magnitude).' },
        { q: 'The magnet enters the coil north pole first and the needle kicks left. What happens if the magnet is pulled back out, and if it is flipped and pushed in south pole first?', a: 'Pulling it out reverses the flux change, so the needle kicks right. Pushing it in south-first reverses the sign of the flux, so the needle kicks right on entry and left on exit.' },
      ],
      id: [
        { q: 'Kumparan 100 lilitan memberi GGL puncak 0,30 V ketika magnet lewat dengan kecepatan 0,5 m/s. Prediksi puncaknya untuk 300 lilitan pada 1,0 m/s.', a: 'Melipattigakan lilitan melipattigakan GGL dan menggandakan kecepatan menggandakannya: 0,30 × 3 × 2 = 1,8 V.' },
        { q: 'Fluks yang menembus kumparan berubah 0,04 Wb dalam 0,2 s. Berapa GGL pada kumparan 50 lilitan?', a: 'GGL = N·ΔΦ/Δt = 50 × 0,04 / 0,2 = 10 V (besarnya).' },
        { q: 'Magnet masuk kumparan dengan kutub utara di depan dan jarum menyimpang ke kiri. Apa yang terjadi jika magnet ditarik keluar lagi, dan jika magnet dibalik lalu didorong masuk dengan kutub selatan di depan?', a: 'Menariknya keluar membalik perubahan fluks, sehingga jarum menyimpang ke kanan. Mendorongnya masuk dengan kutub selatan di depan membalik tanda fluks, sehingga jarum menyimpang ke kanan saat masuk dan ke kiri saat keluar.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Start with 100 turns, 0.2 T and 0.5 m/s. Which single change gives the same peaks, but half the time between them, when you also halve the turns?', options: [
          { text: 'A magnet of 0.4 T', why: 'The peaks are the same again, but the time between them does not change.' },
          { text: 'A speed of 1 m/s', why: 'Yes. The flux changes twice as fast, and the pass takes half the time.', right: true },
          { text: 'The south pole in front', why: 'That only swaps the signs.' },
        ] },
        { q: 'A very strong magnet rests in the middle of a coil with 500 turns. What does the meter show?', options: [
          { text: 'A large steady voltage', why: 'There is much flux, but it does not change.' },
          { text: 'Nothing', why: 'Yes. Without a change of flux there is no voltage.', right: true },
          { text: 'A voltage that slowly dies away', why: 'The voltage is gone as soon as the magnet stops.' },
        ] },
        { q: 'This time the magnet lies still on the table and you push the coil over it at the same speed. What do you expect?', options: [
          { text: 'No voltage, because the magnet does not move.', why: 'What counts is that the flux through the coil changes.' },
          { text: 'The same size of voltage.', why: 'Yes. Only the movement of one relative to the other counts. Most power stations turn the magnet.', right: true },
          { text: 'Half the voltage.', why: 'The flux changes just as fast as before.' },
        ] },
      ],
      id: [
        { q: 'Mulai dengan 100 lilitan, 0,2 T, dan 0,5 m/s. Jika lilitannya dijadikan setengah, perubahan lain mana yang memberi puncak yang sama, tetapi dengan waktu antarpuncak setengahnya?', options: [
          { text: 'Magnet 0,4 T', why: 'Puncaknya memang kembali sama, tetapi waktu antarpuncaknya tidak berubah.' },
          { text: 'Kelajuan 1 m/s', why: 'Benar. Fluks berubah dua kali lebih cepat, dan lewatnya hanya setengah waktu.', right: true },
          { text: 'Kutub selatan di depan', why: 'Itu hanya menukar tandanya.' },
        ] },
        { q: 'Magnet yang sangat kuat diam di tengah kumparan 500 lilitan. Apa yang ditunjukkan alat ukur?', options: [
          { text: 'Tegangan besar yang tetap', why: 'Fluksnya besar, tetapi tidak berubah.' },
          { text: 'Nol', why: 'Benar. Tanpa perubahan fluks tidak ada tegangan.', right: true },
          { text: 'Tegangan yang perlahan menghilang', why: 'Tegangannya hilang begitu magnet berhenti.' },
        ] },
        { q: 'Kali ini magnet diam di meja dan kamu mendorong kumparan melewatinya dengan kelajuan yang sama. Apa dugaanmu?', options: [
          { text: 'Tidak ada tegangan, karena magnetnya tidak bergerak.', why: 'Yang penting adalah fluks melalui kumparan berubah.' },
          { text: 'Tegangan yang sama besar.', why: 'Benar. Yang menentukan hanya gerak yang satu terhadap yang lain. Kebanyakan pembangkit listrik memutar magnetnya.', right: true },
          { text: 'Setengah tegangannya.', why: 'Fluks berubah secepat sebelumnya.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils separate “there is flux” from “the flux changes”, and find by measuring what makes the voltage larger.',
        time: '45 minutes',
        before: 'If you have a coil, a magnet and a meter, show one push without comment. Ask what the needle will do if you leave the magnet inside.',
        during: 'Pupils often look only at the size of the peaks. Ask for the sign and for the time between them as well. Show the flux line only after the table is full.',
        after: 'Draw the flux curve on the board and let pupils sketch the voltage below it from the steepness. Then use the poles of the coil to talk about the work you do when you push.',
        answers: [
          '100 turns, 0.2 T, 0.5 m/s: −281 mV, then +281 mV, 0.120 s apart. In, then hold still: only −281 mV, then zero.',
          '200 turns, or 1 m/s, or 0.4 T: −562 and +562 mV. At 1 m/s the peaks are only 0.060 s apart.',
          'South pole in front: +281 mV, then −281 mV.',
          'The coil always works against the magnet: it repels it on the way in and pulls it back on the way out.',
          'Try this 1: 360 turns (1012 mV).',
          'Try this 2: the graphs are the same. In both cases the flux rises and falls in the same way.',
          'Try this 3: zero at the top of the flux line, where it is flat; largest where it is steepest.',
        ],
        listen: '“The magnet gives its electricity to the coil.” Ask why it then gives nothing while it rests inside.',
        oneDevice: 'Hide the graph with a sheet of paper and let the class draw it from the needle alone. Then uncover it and compare.',
      },
      id: {
        goal: 'Siswa membedakan “ada fluks” dari “fluksnya berubah”, dan menemukan lewat pengukuran apa yang memperbesar tegangan.',
        time: '45 menit',
        before: 'Jika ada kumparan, magnet, dan alat ukur, tunjukkan satu dorongan tanpa penjelasan. Tanyakan apa yang dilakukan jarum jika magnet ditinggal di dalam.',
        during: 'Siswa sering hanya melihat besar puncak. Tanyakan juga tandanya dan waktu di antaranya. Tampilkan garis fluks hanya setelah tabelnya penuh.',
        after: 'Gambar kurva fluks di papan dan minta siswa membuat sketsa tegangan di bawahnya dari kemiringannya. Lalu gunakan kutub kumparan untuk membahas usaha yang kamu lakukan saat mendorong.',
        answers: [
          '100 lilitan, 0,2 T, 0,5 m/s: −281 mV, lalu +281 mV, berjarak 0,120 s. Masuk, lalu diam: hanya −281 mV, lalu nol.',
          '200 lilitan, atau 1 m/s, atau 0,4 T: −562 dan +562 mV. Pada 1 m/s kedua puncak hanya berjarak 0,060 s.',
          'Kutub selatan di depan: +281 mV, lalu −281 mV.',
          'Kumparan selalu melawan magnet: menolaknya saat masuk dan menariknya kembali saat keluar.',
          'Coba ini 1: 360 lilitan (1012 mV).',
          'Coba ini 2: grafiknya sama. Pada keduanya fluks naik dan turun dengan cara yang sama.',
          'Coba ini 3: nol di puncak garis fluks, tempat garisnya datar; terbesar di tempat yang paling curam.',
        ],
        listen: '“Magnet memberikan listriknya kepada kumparan.” Tanyakan mengapa magnet tidak memberi apa pun saat diam di dalam.',
        oneDevice: 'Tutup grafiknya dengan kertas dan minta kelas menggambarnya hanya dari gerak jarum. Lalu buka dan bandingkan.',
      },
    },
  },
};
