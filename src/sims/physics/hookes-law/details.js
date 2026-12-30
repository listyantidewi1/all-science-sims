// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Verify F = kx empirically: each pull gives a proportional stretch.',
      'Read the spring constant k from the slope of the F-vs-x line.',
      'See the elastic limit: real springs are linear only up to a point.',
    ],
    id: [
      'Memverifikasi F = kx secara empiris: tiap tarikan memberi pemanjangan proporsional.',
      'Membaca konstanta pegas k dari kemiringan garis F-vs-x.',
      'Melihat batas elastis: pegas nyata bersifat linear hanya sampai titik tertentu.',
    ],
  },
  tryThis: {
    en: [
      'Add 1 kg to a soft spring (k = 20 N/m) — stretches ~49 cm.',
      'Add 1 kg to a stiff spring (k = 200 N/m) — stretches only ~5 cm.',
      'Drag past the elastic limit — the line bends.',
    ],
    id: [
      'Tambahkan 1 kg ke pegas lunak (k = 20 N/m) — meregang ~49 cm.',
      'Tambahkan 1 kg ke pegas kaku (k = 200 N/m) — meregang hanya ~5 cm.',
      'Geser melewati batas elastis — garis membengkok.',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'Hang a mass on a spring and the spring stretches until its upward pull balances the weight of the mass. Pull with twice the force and the spring stretches twice as far. This is Hooke\'s law: the stretch x is proportional to the applied force F, written F = kx. The constant k is the spring constant, measured in newtons per metre (N/m). It tells you how many newtons are needed for each metre of stretch, so a large k means a stiff spring and a small k means a soft one.',
        'In the simulation the force comes from the hanging mass: F = mg, with g = 9.8 m/s². Drag the mass down (or move the slider) to add weight, and the spring extends to the new equilibrium length while a ruler reads off x. Three springs are available, soft (k = 20 N/m), medium (k = 80 N/m) and stiff (k = 200 N/m). With 1 kg hanging, F = 9.8 N, so the soft spring stretches 9.8 ÷ 20 = 0.49 m while the stiff spring stretches only 9.8 ÷ 200 = 0.049 m.',
        'The graph plots force against stretch for all three springs. Up to the model limit, each is a straight line through the origin, and the slope of each line is its k: the stiff spring rises steeply, the soft spring gently. The white dot marks the current spring\'s force and stretch, so you can watch it travel along the line as you change the mass. Reading k from a slope, rather than from one measurement, is how a real experiment averages out small errors.',
        'Hooke\'s law holds only up to the elastic limit, marked by the dashed red line at 60 cm of stretch. Beyond it the simulation bends each line over to a gentler slope, about 0.3k, to remind you that the proportional rule has broken down; the exact shape past the limit is only a sketch, and the readout warns that the spring is yielding. A real spring stretched past its elastic limit stretches more for each extra newton and is permanently deformed: it does not return to its original length when unloaded. The sim also ignores the spring\'s own weight and shows only the final resting position, not the bouncing that happens when a mass is first released.',
      ],
      id: [
        'Gantungkan beban pada pegas, maka pegas memanjang sampai tarikannya ke atas mengimbangi berat beban. Tarik dengan gaya dua kali lipat, pegas memanjang dua kali lebih jauh. Inilah hukum Hooke: pemanjangan x sebanding dengan gaya F yang diberikan, ditulis F = kx. Tetapan k disebut konstanta pegas, dengan satuan newton per meter (N/m). Nilainya menyatakan berapa newton yang diperlukan untuk tiap meter pemanjangan, sehingga k besar berarti pegas kaku dan k kecil berarti pegas lunak.',
        'Dalam simulasi, gaya berasal dari beban yang digantung: F = mg, dengan g = 9,8 m/s². Seret beban ke bawah (atau geser slider) untuk menambah berat, lalu pegas memanjang ke posisi setimbang yang baru sementara penggaris menunjukkan x. Ada tiga pegas: lunak (k = 20 N/m), sedang (k = 80 N/m) dan kaku (k = 200 N/m). Dengan beban 1 kg, F = 9,8 N, sehingga pegas lunak memanjang 9,8 ÷ 20 = 0,49 m sedangkan pegas kaku hanya 9,8 ÷ 200 = 0,049 m.',
        'Grafik menunjukkan gaya terhadap pemanjangan untuk ketiga pegas. Sampai batas pada model ini, masing-masing berupa garis lurus melalui titik asal, dan kemiringan tiap garis adalah k-nya: garis pegas kaku naik curam, pegas lunak landai. Titik putih menandai gaya dan pemanjangan pegas yang sedang dipilih, jadi kamu bisa melihatnya bergerak sepanjang garis ketika massa diubah. Membaca k dari kemiringan garis, bukan dari satu pengukuran saja, adalah cara percobaan sungguhan meratakan kesalahan kecil.',
        'Hukum Hooke hanya berlaku sampai batas elastis, yang ditandai garis putus-putus merah pada pemanjangan 60 cm. Di luar itu simulasi membengkokkan tiap garis ke kemiringan yang lebih landai, sekitar 0,3k, untuk mengingatkan bahwa aturan sebanding sudah tidak berlaku; bentuk persis kurva setelah batas itu hanya sketsa, dan panel memberi peringatan bahwa pegas sedang luluh. Pegas sungguhan yang ditarik melewati batas elastisnya memanjang lebih banyak untuk tiap newton tambahan dan berubah bentuk secara permanen: ia tidak kembali ke panjang semula setelah beban dilepas. Simulasi juga mengabaikan berat pegas itu sendiri dan hanya menampilkan posisi diam akhir, bukan ayunan yang terjadi saat beban pertama kali dilepas.',
      ],
    },
    figure: {
      caption: {
        en: 'Force against stretch. Up to the elastic limit the points lie on a straight line through the origin whose slope is the spring constant k; a stiffer spring gives a steeper line. For the same weight, the soft spring stretches much further.',
        id: 'Gaya terhadap pemanjangan. Sampai batas elastis, titik-titiknya terletak pada garis lurus melalui titik asal dengan kemiringan sama dengan konstanta pegas k; pegas yang lebih kaku memberi garis lebih curam. Untuk berat yang sama, pegas lunak memanjang jauh lebih banyak.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Force-extension graph with a hanging spring', 'Grafik gaya-pemanjangan dengan pegas tergantung')}">
  <style>text{font:11px system-ui,sans-serif;fill:currentColor}.s{font-size:9.5px}.m{fill:none;stroke:currentColor;stroke-width:1.3}.g{fill:none;stroke:currentColor;stroke-width:1;opacity:.25}.l{fill:none;stroke-width:2.2}</style>
  <defs><marker id="ax" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7 z" fill="context-stroke"/></marker></defs>
  <rect x="14" y="22" width="60" height="6" fill="currentColor" opacity=".6"/>
  <path d="M44 28 L44 36 L34 42 L54 48 L34 54 L54 60 L34 66 L54 72 L34 78 L54 84 L34 90 L54 96 L34 102 L54 108 L44 114 L44 122" class="m" stroke="#10b981"/>
  <rect x="30" y="122" width="28" height="22" fill="#3b82f6"/>
  <text x="44" y="137" class="s" fill="#fff" text-anchor="middle">m</text>
  <path d="M44 144 L44 174" class="m" stroke="#ef4444" marker-end="url(#ax)"/>
  <text x="50" y="170" fill="#ef4444">F = mg</text>
  <path d="M66 28 L66 122" class="g" stroke-dasharray="3 3"/>
  <path d="M74 72 L74 122" class="m" stroke="#f59e0b"/>
  <text x="78" y="100" fill="#f59e0b">x</text>
  <text x="14" y="196" class="s">${L('spring pulls up with kx,', 'pegas menarik ke atas dengan kx,')}</text>
  <text x="14" y="208" class="s">${L('balancing the weight mg', 'mengimbangi berat mg')}</text>
  <path d="M130 200 L130 30" class="m" marker-end="url(#ax)"/>
  <path d="M130 200 L340 200" class="m" marker-end="url(#ax)"/>
  <text x="118" y="26">F (N)</text>
  <text x="300" y="218">x (m)</text>
  <path d="M130 165 L340 165 M130 130 L340 130 M130 95 L340 95 M130 60 L340 60" class="g"/>
  <path d="M180 200 L180 40 M230 200 L230 40 M280 200 L280 40" class="g"/>
  <path d="M130 200 L160 60" class="l" stroke="#f59e0b"/>
  <text x="140" y="52" fill="#f59e0b" class="s">${L('stiff: large k', 'kaku: k besar')}</text>
  <path d="M130 200 L220 60" class="l" stroke="#10b981"/>
  <text x="224" y="56" fill="#10b981" class="s">${L('medium', 'sedang')}</text>
  <path d="M130 200 L290 130" class="l" stroke="#3b82f6"/>
  <path d="M290 130 Q310 118 318 92" class="l" stroke="#3b82f6" stroke-dasharray="4 3"/>
  <text x="246" y="152" fill="#3b82f6" class="s">${L('soft: small k', 'lunak: k kecil')}</text>
  <path d="M290 205 L290 44" class="m" stroke="#ef4444" stroke-dasharray="4 3" opacity=".8"/>
  <text x="262" y="40" fill="#ef4444" class="s">${L('elastic limit', 'batas elastis')}</text>
  <path d="M130 165 L210 165 L210 200" class="g" stroke-dasharray="3 3"/>
  <circle cx="210" cy="165" r="4" fill="currentColor"/>
  <text x="214" y="180" class="s">${L('slope = F ÷ x = k', 'kemiringan = F ÷ x = k')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'For a spring within its elastic limit, stretch is proportional to force: F = kx.',
        'The spring constant k (in N/m) measures stiffness; it is the slope of the force-stretch line.',
        'Doubling the hanging mass doubles the weight and therefore doubles the stretch.',
        'The hanging mass stops moving where the spring\'s upward pull kx equals the weight mg.',
        'Past the elastic limit the straight-line rule fails and a real spring is permanently stretched.',
      ],
      id: [
        'Untuk pegas yang masih dalam batas elastisnya, pemanjangan sebanding dengan gaya: F = kx.',
        'Konstanta pegas k (dalam N/m) mengukur kekakuan; nilainya adalah kemiringan garis gaya-pemanjangan.',
        'Menggandakan massa beban menggandakan beratnya dan karena itu menggandakan pemanjangan.',
        'Beban berhenti bergerak ketika tarikan pegas ke atas kx sama dengan berat mg.',
        'Melewati batas elastis, aturan garis lurus tidak berlaku lagi dan pegas sungguhan memanjang secara permanen.',
      ],
    },
    vocabulary: {
      en: [
        ['Hooke\'s law', 'The rule that the extension of a spring is proportional to the force applied to it, F = kx, as long as the elastic limit is not exceeded.'],
        ['Spring constant (k)', 'The force needed to stretch a spring by one metre, in N/m. A larger k means a stiffer spring.'],
        ['Extension (x)', 'How much longer the spring is than its unstretched natural length.'],
        ['Weight', 'The force of gravity on a mass, W = mg; on Earth about 9.8 N for each kilogram.'],
        ['Elastic', 'Describes a material that returns to its original shape when the force is removed.'],
        ['Elastic limit', 'The largest extension from which a spring still returns to its original length; beyond it the spring is permanently deformed.'],
        ['Equilibrium', 'The position where the forces on the mass balance, so it hangs at rest.'],
      ],
      id: [
        ['Hukum Hooke', 'Aturan bahwa pertambahan panjang pegas sebanding dengan gaya yang diberikan, F = kx, selama batas elastis tidak dilampaui.'],
        ['Konstanta pegas (k)', 'Gaya yang diperlukan untuk memanjangkan pegas sebesar satu meter, dalam N/m. k yang lebih besar berarti pegas lebih kaku.'],
        ['Pertambahan panjang (x)', 'Selisih panjang pegas terhadap panjang alaminya saat tidak ditarik.'],
        ['Berat', 'Gaya gravitasi pada suatu massa, W = mg; di Bumi sekitar 9,8 N untuk tiap kilogram.'],
        ['Elastis', 'Sifat bahan yang kembali ke bentuk semula ketika gayanya dihilangkan.'],
        ['Batas elastis', 'Pertambahan panjang terbesar yang masih memungkinkan pegas kembali ke panjang semula; di luar itu pegas berubah bentuk secara permanen.'],
        ['Setimbang', 'Posisi ketika gaya-gaya pada beban saling mengimbangi, sehingga beban menggantung diam.'],
      ],
    },
    misconceptions: {
      en: [
        ['A longer or bigger spring always has a bigger spring constant.', 'Not necessarily. k depends on the wire thickness, the coil diameter, the material and the number of coils. For the same wire, a longer spring is actually softer, because each coil shares the stretch.'],
        ['The spring constant changes when you hang a heavier mass.', 'Within the elastic limit k is a property of the spring alone. A heavier mass gives a bigger stretch, but F ÷ x stays the same. That constant ratio is exactly what the lab table checks.'],
        ['Any spring will go back to its original length if you wait long enough.', 'Only if it stayed within its elastic limit. Stretched beyond it, the metal has been permanently rearranged and the spring stays longer than it was.'],
        ['Mass and weight are the same thing.', 'Mass (in kg) is the amount of matter; weight (in N) is the gravitational force on it, W = mg. The spring responds to the weight, so the same mass would stretch it less on the Moon.'],
      ],
      id: [
        ['Pegas yang lebih panjang atau lebih besar selalu memiliki konstanta pegas lebih besar.', 'Tidak selalu. k bergantung pada tebal kawat, diameter lilitan, bahan dan jumlah lilitan. Untuk kawat yang sama, pegas yang lebih panjang justru lebih lunak, karena tiap lilitan berbagi pemanjangan.'],
        ['Konstanta pegas berubah ketika beban yang digantung lebih berat.', 'Dalam batas elastis, k adalah sifat pegas itu sendiri. Beban yang lebih berat memberi pemanjangan lebih besar, tetapi F ÷ x tetap sama. Perbandingan tetap inilah yang diperiksa tabel lab.'],
        ['Pegas apa pun akan kembali ke panjang semula jika ditunggu cukup lama.', 'Hanya jika masih dalam batas elastisnya. Jika ditarik melewati batas itu, susunan logamnya sudah berubah permanen dan pegas tetap lebih panjang dari semula.'],
        ['Massa dan berat adalah hal yang sama.', 'Massa (dalam kg) adalah banyaknya materi; berat (dalam N) adalah gaya gravitasi padanya, W = mg. Pegas menanggapi berat, jadi massa yang sama akan memanjangkan pegas lebih sedikit di Bulan.'],
      ],
    },
    realWorld: {
      en: [
        'Spring balances and many bathroom and kitchen scales measure weight by how far a calibrated spring stretches or compresses.',
        'Car and motorcycle suspensions use stiff springs chosen by their k so the vehicle sits at the right height and absorbs bumps.',
        'A trampoline, a bow, and the strings of a tennis racket all store energy by being stretched elastically and give it back when they recoil.',
        'Engineers use the same proportional law, called elasticity, to predict how much a bridge cable or a skyscraper column stretches under load.',
      ],
      id: [
        'Neraca pegas serta banyak timbangan badan dan dapur mengukur berat dari seberapa jauh pegas yang sudah dikalibrasi memanjang atau memendek.',
        'Suspensi mobil dan motor memakai pegas kaku yang dipilih berdasarkan k-nya agar kendaraan berada pada ketinggian yang tepat dan meredam guncangan.',
        'Trampolin, busur panah, dan senar raket tenis semuanya menyimpan energi dengan diregangkan secara elastis dan mengembalikannya saat memantul.',
        'Insinyur memakai hukum sebanding yang sama, disebut elastisitas, untuk memperkirakan seberapa jauh kabel jembatan atau kolom gedung pencakar langit memanjang akibat beban.',
      ],
    },
    questions: {
      en: [
        { q: 'A 2.0 kg mass hangs on the medium spring (k = 80 N/m). What stretch does the sim show?', a: 'About 0.25 m (25 cm). The weight is F = mg = 2.0 × 9.8 = 19.6 N, and x = F ÷ k = 19.6 ÷ 80 = 0.245 m. This is within the 60 cm elastic limit, so Hooke\'s law applies.' },
        { q: 'You record 0.5 kg, 1.0 kg and 1.5 kg on the soft spring and calculate F ÷ x for each row. What do you expect to find, and why?', a: 'All three values should be about 20 N/m. The stretch grows in proportion to the weight, so the ratio F ÷ x stays constant; that ratio is the spring constant k. Any small spread between rows would come from reading errors.' },
        { q: 'On the graph, the soft spring\'s line is the least steep. Does that mean the soft spring is the strongest or the weakest?', a: 'The weakest, in the sense of least stiff. A gentle slope means a small force produces a large stretch, so k is small. The stiff spring has the steepest line because it needs the most force per metre of stretch.' },
      ],
      id: [
        { q: 'Beban 2,0 kg digantung pada pegas sedang (k = 80 N/m). Berapa pemanjangan yang ditampilkan simulasi?', a: 'Sekitar 0,25 m (25 cm). Beratnya F = mg = 2,0 × 9,8 = 19,6 N, dan x = F ÷ k = 19,6 ÷ 80 = 0,245 m. Nilai ini masih di dalam batas elastis 60 cm, jadi hukum Hooke berlaku.' },
        { q: 'Kamu merekam 0,5 kg, 1,0 kg dan 1,5 kg pada pegas lunak dan menghitung F ÷ x untuk tiap baris. Apa yang kamu harapkan, dan mengapa?', a: 'Ketiga nilainya seharusnya sekitar 20 N/m. Pemanjangan bertambah sebanding dengan berat, sehingga perbandingan F ÷ x tetap; perbandingan itulah konstanta pegas k. Selisih kecil antarbaris berasal dari kesalahan pembacaan.' },
        { q: 'Pada grafik, garis pegas lunak paling landai. Apakah itu berarti pegas lunak paling kuat atau paling lemah?', a: 'Paling lemah, dalam arti paling tidak kaku. Kemiringan landai berarti gaya kecil menghasilkan pemanjangan besar, sehingga k kecil. Pegas kaku memiliki garis paling curam karena butuh gaya terbesar untuk tiap meter pemanjangan.' },
      ],
    },
    quiz: {
      en: [
        { q: 'In the sim, choose the Medium spring (k = 80 N/m) and hang 2.0 kg (g = 9.8 m/s²). About how far does it stretch?', options: [
          { text: '12.3 cm', why: 'That is the stretch for 1.0 kg, not 2.0 kg.' },
          { text: '24.5 cm', why: 'Right. F = 2.0 × 9.8 = 19.6 N, so x = F/k = 19.6 / 80 = 0.245 m = 24.5 cm.', right: true },
          { text: '49.0 cm', why: 'That would be the stretch for 4.0 kg.' },
        ] },
        { q: 'On a Force-vs-stretch graph, how can you recognise the stiffest spring?', options: [
          { text: 'It has the steepest line.', why: 'Right. The slope of F vs x is k, so a stiffer spring (larger k) climbs more steeply.', right: true },
          { text: 'It has the flattest line.', why: 'A flat line means small k (soft spring): a small force gives a big stretch.' },
          { text: 'It starts higher than zero at x = 0.', why: 'With zero force, every unstretched spring starts at (0, 0).' },
        ] },
        { q: 'Within the elastic limit, you triple the hanging mass. What happens to the spring constant k?', options: [
          { text: 'k triples as well.', why: 'Both F and x triple, so their ratio k = F/x stays unchanged.' },
          { text: 'k stays the same.', why: 'Right. k is a property of the spring itself, independent of the load inside the elastic limit.', right: true },
          { text: 'k drops to one third.', why: 'x increases by 3×, but F increases by 3× too.' },
        ] },
        { q: 'What happens on the graph once the stretch passes the 60 cm elastic limit?', options: [
          { text: 'The line bends downward to a gentler slope because the spring yields.', why: 'Right. Past the elastic limit each extra newton stretches the spring more and deformation becomes permanent.', right: true },
          { text: 'The force drops straight to zero.', why: 'The yielding spring still pulls back, just with reduced tangent stiffness.' },
          { text: 'The line stays straight forever.', why: 'Hooke\'s law only holds up to the elastic limit.' },
        ] },
      ],
      id: [
        { q: 'Di simulasi, pilih pegas Sedang (k = 80 N/m) dan gantungkan 2,0 kg (g = 9,8 m/s²). Kira-kira berapa pemanjangannya?', options: [
          { text: '12,3 cm', why: 'Itu pemanjangan untuk 1,0 kg, bukan 2,0 kg.' },
          { text: '24,5 cm', why: 'Benar. F = 2,0 × 9,8 = 19,6 N, sehingga x = F/k = 19,6 / 80 = 0,245 m = 24,5 cm.', right: true },
          { text: '49,0 cm', why: 'Itu pemanjangan untuk 4,0 kg.' },
        ] },
        { q: 'Pada grafik Gaya terhadap pemanjangan, bagaimana cara mengenali pegas yang paling kaku?', options: [
          { text: 'Garisnya paling curam.', why: 'Benar. Kemiringan grafik F terhadap x adalah k, jadi pegas lebih kaku (k lebih besar) naik lebih curam.', right: true },
          { text: 'Garisnya paling landai.', why: 'Garis landai berarti k kecil (pegas lunak): gaya kecil menghasilkan pemanjangan besar.' },
          { text: 'Dimulai lebih tinggi dari nol di x = 0.', why: 'Tanpa gaya, semua pegas bermula di titik (0, 0).' },
        ] },
        { q: 'Di dalam batas elastis, kamu melipatgandakan massa beban menjadi tiga kali lipat. Apa yang terjadi pada konstanta pegas k?', options: [
          { text: 'k ikut menjadi tiga kali lipat.', why: 'Baik F maupun x menjadi 3×, sehingga rasio k = F/x tetap sama.' },
          { text: 'k tetap sama.', why: 'Benar. k adalah sifat pegas itu sendiri, tidak bergantung beban selama dalam batas elastis.', right: true },
          { text: 'k turun menjadi sepertiga.', why: 'x menjadi 3×, tetapi F juga menjadi 3×.' },
        ] },
        { q: 'Apa yang terjadi pada grafik setelah pemanjangan melewati batas elastis 60 cm?', options: [
          { text: 'Garisnya membelok lebih landai karena pegas mulai melunak (plastis).', why: 'Benar. Di luar batas elastis, tiap tambahan gaya memanjangkan pegas lebih jauh dan perubahan bentuk menjadi permanen.', right: true },
          { text: 'Gayanya langsung jatuh ke nol.', why: 'Pegas yang melunak masih memberi gaya, hanya kekakuannya menurun.' },
          { text: 'Garisnya tetap lurus selamanya.', why: 'Hukum Hooke hanya berlaku hingga batas elastis.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students verify Hooke\'s law F = kx experimentally, identify k as the slope of F vs x, and recognise where proportionality ends at the elastic limit.',
        time: '35–40 minutes for lab measurements and quiz.',
        before: [
          'Hold up a rubber band or spring and ask what happens if you hang one book, then two books.',
          'Have students write their prediction for doubling the mass before recording.',
        ],
        during: [
          'Pairs record five masses on the Medium spring (80 N/m), verifying F/x stays at 80 N/m.',
          'Switch to the Soft spring (20 N/m) and push mass to 2.0 kg so students see F/x drop past 60 cm.',
        ],
        after: 'Connect the straight line on the right chart directly to the constant F/x column in the table.',
        answers: [
          'Medium (80 N/m): 0.5 kg → 4.9 N, 0.0613 m; 1.0 kg → 9.8 N, 0.1225 m; 2.0 kg → 19.6 N, 0.2450 m; all give F/x = 80.0 N/m.',
          'Soft (20 N/m) at 2.0 kg: F = 19.6 N exceeds elastic limit (12 N at 0.6 m), stretching to 1.87 m so F/x drops.',
        ],
        listen: '"A heavier mass increases k." Point to the F/x column in the table showing 80 N/m on every row up to the elastic limit.',
        oneDevice: 'Project the sim, drag the hanging mass down slowly, and ask students to call out when the dot crosses the red dashed elastic-limit line.',
      },
      id: {
        goal: 'Siswa membuktikan hukum Hooke F = kx secara eksperimental, mengenali k sebagai kemiringan grafik F vs x, dan memahami berakhirnya kesebandingan di batas elastis.',
        time: '35–40 menit untuk pengukuran lab dan kuis.',
        before: [
          'Tunjukkan karet gelang atau pegas dan tanyakan apa yang terjadi jika digantungi satu buku lalu dua buku.',
          'Minta siswa menulis prediksi saat massa digandakan sebelum mencatat.',
        ],
        during: [
          'Siswa berpasangan mencatat lima nilai massa pada pegas Sedang (80 N/m) dan memeriksa bahwa F/x tetap 80 N/m.',
          'Beralih ke pegas Lunak (20 N/m) dan naikkan massa ke 2,0 kg agar terlihat F/x menurun melewati 60 cm.',
        ],
        after: 'Hubungkan garis lurus pada grafik kanan langsung dengan kolom F/x yang tetap di tabel.',
        answers: [
          'Sedang (80 N/m): 0,5 kg → 4,9 N, 0,0613 m; 1,0 kg → 9,8 N, 0,1225 m; 2,0 kg → 19,6 N, 0,2450 m; semuanya memberi F/x = 80,0 N/m.',
          'Lunak (20 N/m) pada 2,0 kg: F = 19,6 N melewati batas elastis (12 N di 0,6 m), sehingga F/x turun.',
        ],
        listen: '"Beban lebih berat memperbesar k." Tunjuk kolom F/x di tabel yang tetap 80 N/m di semua baris dalam batas elastis.',
        oneDevice: 'Proyeksikan simulasi, seret beban ke bawah perlahan, dan minta kelas berseru saat titik melewati garis putus-putus merah batas elastis.',
      },
    },
  },
};
