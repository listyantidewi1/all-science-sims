// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Measure the largest energy of the electrons with a stopping voltage.',
      'Tell apart what the brightness and the frequency of the light change.',
      'Use E = hf − φ to find the threshold frequency and Planck’s constant from measurements.',
    ],
    id: [
      'Mengukur energi terbesar elektron dengan tegangan penghenti.',
      'Membedakan apa yang diubah oleh kecerahan dan oleh frekuensi cahaya.',
      'Menggunakan E = hf − φ untuk mencari frekuensi ambang dan tetapan Planck dari hasil pengukuran.',
    ],
  },
  tryThis: {
    en: [
      'Set the voltage to 0 and use visible light only, up to 7.8 × 10¹⁴ Hz. Which metals give a current?',
      'Use zinc at 9.0 × 10¹⁴ Hz and raise the intensity from the lowest to the highest value. What happens to the current?',
      'Use cesium at 10.0 × 10¹⁴ Hz and find the stopping voltage. Then find the frequency at which copper has the same one.',
    ],
    id: [
      'Atur tegangan 0 dan gunakan hanya cahaya tampak, sampai 7,8 × 10¹⁴ Hz. Logam mana yang memberi arus?',
      'Gunakan seng pada 9,0 × 10¹⁴ Hz dan naikkan intensitas dari nilai terendah ke tertinggi. Apa yang terjadi pada arusnya?',
      'Gunakan sesium pada 10,0 × 10¹⁴ Hz dan cari tegangan penghentinya. Lalu cari frekuensi yang membuat tegangan penghenti tembaga sama.',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'Shine light on a clean metal surface and electrons can be knocked out of it. Classical wave theory predicted that brighter light, carrying more energy, should always eject electrons eventually, and should eject them faster. Experiments said otherwise: below a certain frequency no electrons appear however bright the light, while above it they appear instantly, even in dim light, and their maximum energy depends on the frequency alone. In 1905 Einstein explained this by treating light as a stream of packets, photons, each with energy E = hf, where h = 4.136 × 10⁻¹⁵ eV·s is Planck\'s constant. This explanation earned him the 1921 Nobel Prize in Physics.',
        'An electron absorbs one photon at a time, all or nothing. To escape the metal it must pay an energy toll, the work function φ, which depends on the metal: about 2.1 eV for cesium but 5.1 eV for gold. Whatever is left over becomes kinetic energy: KE_max = hf − φ. If hf is smaller than φ the electron simply cannot leave, so the threshold frequency is f₀ = φ/h. Brighter light means more photons per second, and therefore more electrons per second, but each photon still carries the same hf, so the energy of each electron does not change.',
        'In the simulation the metal plate and a second plate stand in an empty glass tube. The lamp sends photons to the metal. The frequency slider sets their energy hf and the intensity slider sets how many arrive per second. Electrons that cross to the second plate make a current. The voltage pushes them back: an electron must have more than 1 eV to get past 1 volt. When the current just reaches zero, even the fastest electrons turn back, so the stopping voltage in volts equals KE_max in electronvolts. For sodium (φ = 2.36 eV) the threshold is 5.7 × 10¹⁴ Hz, green light. At 10 × 10¹⁴ Hz the photon energy is 4.14 eV and KE_max = 1.78 eV.',
        'The electrons leave with different energies, from nearly zero up to KE_max, because many lose energy on their way to the surface. The sim spreads these energies evenly, so the current falls in a straight line as the voltage rises. A real curve is not quite straight. In a real metal only a few photons in a thousand free an electron, and in a real tube the material of the second plate shifts the voltage a little. The speeds on the screen are not to scale. Work functions are typical values. Real surfaces differ with cleanliness and crystal structure.',
      ],
      id: [
        'Sinari permukaan logam yang bersih dengan cahaya, maka elektron dapat terlontar keluar. Teori gelombang klasik meramalkan bahwa cahaya yang lebih terang, yang membawa lebih banyak energi, pada akhirnya selalu bisa melontarkan elektron, dan melontarkannya lebih cepat. Percobaan berkata lain: di bawah frekuensi tertentu tidak ada elektron yang muncul seterang apa pun cahayanya, sedangkan di atasnya elektron muncul seketika, bahkan pada cahaya redup, dan energi maksimumnya hanya bergantung pada frekuensi. Pada 1905 Einstein menjelaskannya dengan memperlakukan cahaya sebagai aliran paket, foton, yang masing-masing berenergi E = hf, dengan h = 4,136 × 10⁻¹⁵ eV·s adalah tetapan Planck. Penjelasan ini menghadiahinya Nobel Fisika 1921.',
        'Sebuah elektron menyerap satu foton sekaligus, seluruhnya atau tidak sama sekali. Untuk lepas dari logam elektron harus membayar ongkos energi, yaitu fungsi kerja φ, yang bergantung pada jenis logam: sekitar 2,1 eV untuk sesium tetapi 5,1 eV untuk emas. Sisanya menjadi energi kinetik: KE_max = hf − φ. Jika hf lebih kecil daripada φ elektron sama sekali tidak bisa keluar, sehingga frekuensi ambangnya f₀ = φ/h. Cahaya lebih terang berarti lebih banyak foton per detik, dan karenanya lebih banyak elektron per detik, tetapi tiap foton tetap membawa hf yang sama, sehingga energi tiap elektron tidak berubah.',
        'Di simulasi, pelat logam dan pelat kedua berada di dalam tabung kaca hampa. Lampu mengirim foton ke logam. Penggeser frekuensi mengatur energinya, hf, dan penggeser intensitas mengatur berapa foton yang tiba per detik. Elektron yang sampai di pelat kedua menghasilkan arus. Tegangan mendorongnya kembali: elektron harus memiliki lebih dari 1 eV untuk melewati 1 volt. Ketika arus tepat menjadi nol, elektron tercepat pun berbalik, sehingga tegangan penghenti dalam volt sama dengan KE_max dalam elektronvolt. Untuk natrium (φ = 2,36 eV) ambangnya 5,7 × 10¹⁴ Hz, cahaya hijau. Pada 10 × 10¹⁴ Hz energi foton 4,14 eV dan KE_max = 1,78 eV.',
        'Elektron keluar dengan energi berbeda-beda, dari hampir nol sampai KE_max, karena banyak yang kehilangan energi dalam perjalanan ke permukaan. Simulasi menyebarkan energi ini secara merata, sehingga arus turun menurut garis lurus saat tegangan naik. Kurva sungguhan tidak benar-benar lurus. Pada logam nyata hanya beberapa dari seribu foton yang melepaskan elektron, dan pada tabung nyata bahan pelat kedua sedikit menggeser tegangannya. Kecepatan di layar tidak berskala. Fungsi kerja di sini adalah nilai khas. Permukaan nyata berbeda menurut kebersihan dan struktur kristalnya.',
      ],
    },
    figure: {
      caption: {
        en: 'KE_max against frequency is a straight line of slope h that starts at the threshold f₀ = φ/h; extending it back to the axis gives −φ. Below f₀ no electrons escape at any intensity. A metal with a larger work function gives a parallel line shifted to the right.',
        id: 'KE_max terhadap frekuensi berupa garis lurus bergradien h yang mulai dari ambang f₀ = φ/h; memperpanjangnya ke belakang sampai sumbu memberi −φ. Di bawah f₀ tidak ada elektron yang lepas pada intensitas berapa pun. Logam dengan fungsi kerja lebih besar memberi garis sejajar yang bergeser ke kanan.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Maximum kinetic energy versus light frequency', 'Energi kinetik maksimum terhadap frekuensi cahaya')}">
  <style>text{font:12px system-ui,sans-serif;fill:currentColor}.m{fill:none;stroke:currentColor;stroke-width:1.2;opacity:.45}.l{stroke-width:2.4;fill:none}.s{font-size:10px;opacity:.8}</style>
  <rect x="61" y="30" width="89" height="130" fill="currentColor" opacity=".07"/>
  <text x="66" y="48" class="s">${L('no emission', 'tak ada emisi')}</text>
  <text x="66" y="61" class="s">${L('at any intensity', 'pada intensitas apa pun')}</text>
  <line x1="60" y1="30" x2="60" y2="222" class="m"/>
  <line x1="60" y1="160" x2="345" y2="160" class="m" marker-end="url(#p)"/>
  <text x="64" y="26" class="s">KE_max</text>
  <text x="336" y="176" class="s">f</text>
  <line x1="60" y1="210" x2="150" y2="160" class="m" stroke="#ef4444" stroke-dasharray="4 4"/>
  <line x1="150" y1="160" x2="330" y2="60" class="l" stroke="#ef4444"/>
  <circle cx="150" cy="160" r="4" fill="#ef4444"/>
  <text x="126" y="176" fill="#ef4444">f₀ = φ/h</text>
  <circle cx="60" cy="210" r="3" fill="#ef4444"/>
  <text x="36" y="214" fill="#ef4444">−φ</text>
  <text x="214" y="86" fill="#ef4444">KE_max = hf − φ</text>
  <line x1="240" y1="110" x2="276" y2="110" class="m" stroke="#ef4444"/>
  <line x1="276" y1="110" x2="276" y2="90" class="m" stroke="#ef4444"/>
  <text x="246" y="124" fill="#ef4444" class="s">${L('slope = h', 'gradien = h')}</text>
  <line x1="230" y1="160" x2="330" y2="104.4" class="l" stroke="#f59e0b" stroke-dasharray="6 3"/>
  <circle cx="230" cy="160" r="4" fill="#f59e0b"/>
  <text x="232" y="178" fill="#f59e0b" class="s">${L('larger φ (e.g. gold)', 'φ lebih besar (mis. emas)')}</text>
  <rect x="296" y="192" width="10" height="42" fill="currentColor" opacity=".35"/>
  <line x1="236" y1="208" x2="294" y2="214" class="l" stroke="#f59e0b" marker-end="url(#p)"/>
  <text x="246" y="200" fill="#f59e0b" class="s">${L('photon hf', 'foton hf')}</text>
  <circle cx="318" cy="206" r="4" fill="#3b82f6"/>
  <line x1="324" y1="206" x2="344" y2="200" class="l" stroke="#3b82f6" marker-end="url(#p)"/>
  <text x="310" y="228" fill="#3b82f6" class="s">e⁻ KE</text>
  <text x="70" y="236" class="s">${L('metal plate: electron pays φ to escape', 'pelat logam: elektron membayar φ untuk lepas')}</text>
  <defs><marker id="p" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Light is absorbed in packets called photons, each with energy E = hf; an electron takes one whole photon or nothing.',
        'An electron must spend the work function φ to leave the metal, so KE_max = hf − φ.',
        'Below the threshold frequency f₀ = φ/h no electrons are emitted, no matter how intense the light or how long it shines.',
        'Intensity controls how many electrons leave per second; frequency controls how much energy each one has.',
        'A graph of KE_max against f is a straight line whose slope is Planck\'s constant and whose intercept gives the work function.',
      ],
      id: [
        'Cahaya diserap dalam paket-paket yang disebut foton, masing-masing berenergi E = hf; sebuah elektron menerima satu foton utuh atau tidak sama sekali.',
        'Elektron harus mengeluarkan fungsi kerja φ untuk meninggalkan logam, sehingga KE_max = hf − φ.',
        'Di bawah frekuensi ambang f₀ = φ/h tidak ada elektron yang dipancarkan, seberapa kuat pun intensitas cahaya atau seberapa lama disinari.',
        'Intensitas mengatur berapa elektron yang keluar per detik; frekuensi mengatur berapa energi tiap elektron.',
        'Grafik KE_max terhadap f berupa garis lurus yang gradiennya tetapan Planck dan titik potongnya memberi fungsi kerja.',
      ],
    },
    vocabulary: {
      en: [
        ['Photon', 'A packet of light energy; the smallest amount of light of a given frequency, with energy E = hf.'],
        ['Planck\'s constant (h)', 'The constant linking a photon\'s energy to its frequency, 6.63 × 10⁻³⁴ J·s or 4.136 × 10⁻¹⁵ eV·s.'],
        ['Work function (φ)', 'The minimum energy needed to remove an electron from the surface of a particular metal, typically 2 to 5 eV.'],
        ['Threshold frequency (f₀)', 'The lowest light frequency that can eject electrons from a metal: f₀ = φ/h.'],
        ['Electronvolt (eV)', 'A convenient energy unit for atoms and electrons: 1 eV = 1.6 × 10⁻¹⁹ J.'],
        ['Intensity', 'The energy delivered per second per unit area; for light of one frequency it is proportional to the number of photons arriving per second.'],
        ['Stopping voltage', 'The reverse voltage that just stops the fastest electrons; it equals KE_max in electronvolts and is how the lab experiment measures KE_max.'],
      ],
      id: [
        ['Foton', 'Paket energi cahaya; jumlah cahaya terkecil pada frekuensi tertentu, dengan energi E = hf.'],
        ['Tetapan Planck (h)', 'Tetapan yang menghubungkan energi foton dengan frekuensinya, 6,63 × 10⁻³⁴ J·s atau 4,136 × 10⁻¹⁵ eV·s.'],
        ['Fungsi kerja (φ)', 'Energi minimum yang dibutuhkan untuk mengeluarkan elektron dari permukaan logam tertentu, biasanya 2 sampai 5 eV.'],
        ['Frekuensi ambang (f₀)', 'Frekuensi cahaya terendah yang dapat melontarkan elektron dari logam: f₀ = φ/h.'],
        ['Elektronvolt (eV)', 'Satuan energi yang praktis untuk atom dan elektron: 1 eV = 1,6 × 10⁻¹⁹ J.'],
        ['Intensitas', 'Energi yang disampaikan per detik per satuan luas; untuk cahaya satu frekuensi, sebanding dengan jumlah foton yang tiba per detik.'],
        ['Tegangan penghenti', 'Tegangan balik yang tepat menghentikan elektron tercepat; nilainya sama dengan KE_max dalam elektronvolt dan menjadi cara percobaan laboratorium mengukur KE_max.'],
      ],
    },
    misconceptions: {
      en: [
        ['Brighter light gives the electrons more energy.', 'It gives more electrons, not faster ones. Each electron absorbs a single photon, and a photon\'s energy depends only on frequency. In the sim, raising intensity below threshold still produces nothing.'],
        ['If you wait long enough, dim low-frequency light will eventually build up enough energy to eject an electron.', 'Electrons cannot store up energy from several photons in a normal photoelectric experiment. Each photon is absorbed on its own, so if hf < φ nothing happens, however long you wait.'],
        ['All emitted electrons have the energy hf − φ.', 'That is the maximum. Electrons that start deeper in the metal lose energy before reaching the surface and leave with less. That is why the current falls gradually as you raise the voltage.'],
        ['The threshold frequency is the same for every metal.', 'It depends on the work function: cesium emits with green light, while gold needs ultraviolet. Switching metals in the sim moves the threshold.'],
      ],
      id: [
        ['Cahaya lebih terang memberi elektron energi lebih besar.', 'Cahaya lebih terang memberi lebih banyak elektron, bukan elektron yang lebih cepat. Tiap elektron menyerap satu foton, dan energi foton hanya bergantung pada frekuensi. Di simulasi, menaikkan intensitas di bawah ambang tetap tidak menghasilkan apa-apa.'],
        ['Jika menunggu cukup lama, cahaya redup berfrekuensi rendah akhirnya mengumpulkan energi yang cukup untuk melontarkan elektron.', 'Pada percobaan fotolistrik biasa elektron tidak bisa menabung energi dari beberapa foton. Tiap foton diserap sendiri-sendiri, sehingga jika hf < φ tidak terjadi apa-apa, berapa lama pun kamu menunggu.'],
        ['Semua elektron yang dipancarkan berenergi hf − φ.', 'Itu nilai maksimumnya. Elektron yang berawal lebih dalam di logam kehilangan energi sebelum mencapai permukaan dan keluar dengan energi lebih kecil. Itulah sebabnya arus turun perlahan saat tegangan dinaikkan.'],
        ['Frekuensi ambang sama untuk setiap logam.', 'Frekuensi ambang bergantung pada fungsi kerja: sesium memancarkan elektron dengan cahaya hijau, sedangkan emas membutuhkan ultraviolet. Mengganti logam di simulasi menggeser ambangnya.'],
      ],
    },
    realWorld: {
      en: [
        'Solar cells rely on photons freeing electrons inside a semiconductor; their efficiency is limited partly because photons below the material\'s threshold energy are wasted.',
        'Night-vision and photomultiplier tubes use low-work-function surfaces, often containing cesium, so that even faint light releases electrons that can then be amplified.',
        'Ultraviolet light causes sunburn and damages DNA while visible light does not, for the same reason: individual UV photons carry enough energy to break chemical bonds.',
        'Digital camera sensors count photons one by one; their noise in dim light comes from the random arrival of individual photons.',
      ],
      id: [
        'Sel surya mengandalkan foton yang membebaskan elektron di dalam semikonduktor; efisiensinya terbatas antara lain karena foton di bawah energi ambang bahan terbuang percuma.',
        'Alat penglihatan malam dan tabung fotopengganda memakai permukaan berfungsi kerja rendah, sering mengandung sesium, sehingga cahaya redup pun melepaskan elektron yang lalu dapat diperkuat.',
        'Sinar ultraviolet menyebabkan kulit terbakar dan merusak DNA sedangkan cahaya tampak tidak, dengan alasan yang sama: tiap foton UV membawa energi yang cukup untuk memutus ikatan kimia.',
        'Sensor kamera digital menghitung foton satu per satu; derau pada cahaya redup berasal dari kedatangan acak foton-foton tunggal.',
      ],
    },
    questions: {
      en: [
        { q: 'Light of frequency 8.0 × 10¹⁴ Hz falls on sodium (φ = 2.36 eV). What is the maximum kinetic energy of the emitted electrons?', a: 'hf = 4.136 × 10⁻¹⁵ × 8.0 × 10¹⁴ = 3.31 eV. KE_max = 3.31 − 2.36 = 0.95 eV. Try it in the sim: the current stops at 0.95 V.' },
        { q: 'What is the threshold frequency of gold (φ = 5.10 eV)? Is visible light (4 to 7.5 × 10¹⁴ Hz) enough?', a: 'f₀ = φ/h = 5.10/(4.136 × 10⁻¹⁵) = 1.23 × 10¹⁵ Hz = 12.3 × 10¹⁴ Hz, which is ultraviolet. No visible light can eject electrons from gold, however bright.' },
        { q: 'In the sim, set the frequency below threshold and turn the intensity to maximum. Explain, using photons, why nothing happens.', a: 'Higher intensity means more photons per second, but each one still has energy hf, which is less than φ. An electron absorbs photons one at a time, so no single absorption gives it enough energy to escape. Many weak photons do not add up to one strong one.' },
      ],
      id: [
        { q: 'Cahaya berfrekuensi 8,0 × 10¹⁴ Hz mengenai natrium (φ = 2,36 eV). Berapa energi kinetik maksimum elektron yang dipancarkan?', a: 'hf = 4,136 × 10⁻¹⁵ × 8,0 × 10¹⁴ = 3,31 eV. KE_max = 3,31 − 2,36 = 0,95 eV. Coba di simulasi: arus berhenti pada 0,95 V.' },
        { q: 'Berapa frekuensi ambang emas (φ = 5,10 eV)? Apakah cahaya tampak (4 sampai 7,5 × 10¹⁴ Hz) cukup?', a: 'f₀ = φ/h = 5,10/(4,136 × 10⁻¹⁵) = 1,23 × 10¹⁵ Hz = 12,3 × 10¹⁴ Hz, yaitu ultraviolet. Tidak ada cahaya tampak yang bisa melontarkan elektron dari emas, seterang apa pun.' },
        { q: 'Di simulasi, atur frekuensi di bawah ambang dan naikkan intensitas ke maksimum. Jelaskan dengan konsep foton mengapa tidak terjadi apa-apa.', a: 'Intensitas lebih tinggi berarti lebih banyak foton per detik, tetapi tiap foton tetap berenergi hf, yang lebih kecil daripada φ. Elektron menyerap foton satu per satu, sehingga tidak ada satu penyerapan pun yang memberinya energi cukup untuk lepas. Banyak foton lemah tidak bisa dijumlahkan menjadi satu foton kuat.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Use potassium at 10.0 × 10¹⁴ Hz. Raise the voltage until the current is just 0. What voltage do you need?', options: [
          { text: 'About 4.1 V', why: 'That is the energy of the whole photon. Part of it is needed to leave the metal.' },
          { text: 'About 2.3 V', why: 'That is the energy needed to leave the metal, not what is left over.' },
          { text: 'About 1.85 V', why: 'Yes. 4.14 − 2.30 = 1.84 eV is left, and the slider stops at 1.85 V.', right: true },
        ] },
        { q: 'Light on sodium gives a current that stops at 0.95 V. You double the intensity. What happens?', options: [
          { text: 'At 0 V the current doubles, and it still stops at 0.95 V.', why: 'Yes. More photons free more electrons, but each electron gets the energy of one photon.', right: true },
          { text: 'At 0 V the current stays the same, and it now stops at 1.90 V.', why: 'That would mean the same number of electrons with more energy. Brighter light brings more photons, not stronger ones.' },
          { text: 'Both the current and the stopping voltage double.', why: 'The number of electrons doubles, but not their energy.' },
        ] },
        { q: 'Why does sunbathing behind window glass hardly burn your skin, although the light feels bright and warm?', options: [
          { text: 'Glass makes all the light much weaker.', why: 'Most of the light comes through. You can still see and feel it.' },
          { text: 'Glass stops the ultraviolet photons that have enough energy to damage molecules. Many weaker photons cannot do that.', why: 'Yes. As with the metal, what counts is the energy of each photon. Some UV-A still passes, so long exposure is not harmless.', right: true },
          { text: 'The skin needs more time to collect the energy of visible light.', why: 'Weak photons do not add up to one strong photon, however long you wait.' },
        ] },
      ],
      id: [
        { q: 'Gunakan kalium pada 10,0 × 10¹⁴ Hz. Naikkan tegangan sampai arus tepat 0. Berapa tegangannya?', options: [
          { text: 'Sekitar 4,1 V', why: 'Itu energi seluruh foton. Sebagian diperlukan untuk keluar dari logam.' },
          { text: 'Sekitar 2,3 V', why: 'Itu energi yang diperlukan untuk keluar dari logam, bukan sisanya.' },
          { text: 'Sekitar 1,85 V', why: 'Benar. Sisanya 4,14 − 2,30 = 1,84 eV, dan penggeser berhenti di 1,85 V.', right: true },
        ] },
        { q: 'Cahaya pada natrium memberi arus yang berhenti pada 0,95 V. Kamu menggandakan intensitasnya. Apa yang terjadi?', options: [
          { text: 'Pada 0 V arusnya dua kali lipat, dan tetap berhenti pada 0,95 V.', why: 'Benar. Lebih banyak foton melepaskan lebih banyak elektron, tetapi tiap elektron mendapat energi dari satu foton.', right: true },
          { text: 'Pada 0 V arusnya tetap, dan sekarang berhenti pada 1,90 V.', why: 'Itu berarti jumlah elektron sama dengan energi lebih besar. Cahaya lebih terang membawa lebih banyak foton, bukan foton yang lebih kuat.' },
          { text: 'Arus dan tegangan penghenti sama-sama dua kali lipat.', why: 'Jumlah elektronnya dua kali lipat, tetapi energinya tidak.' },
        ] },
        { q: 'Mengapa berjemur di balik kaca jendela hampir tidak membakar kulit, padahal cahayanya terasa terang dan hangat?', options: [
          { text: 'Kaca membuat semua cahaya jauh lebih lemah.', why: 'Sebagian besar cahaya tetap lewat. Kamu masih bisa melihat dan merasakannya.' },
          { text: 'Kaca menahan foton ultraungu yang energinya cukup untuk merusak molekul. Banyak foton yang lebih lemah tidak bisa melakukannya.', why: 'Benar. Seperti pada logam, yang menentukan adalah energi tiap foton. Sebagian UV-A tetap lewat, jadi paparan lama tetap berisiko.', right: true },
          { text: 'Kulit perlu waktu lebih lama untuk mengumpulkan energi cahaya tampak.', why: 'Foton lemah tidak berjumlah menjadi satu foton kuat, berapa lama pun menunggu.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils measure electron energies with a stopping voltage and find that only the frequency changes them.',
        time: '40 minutes',
        before: 'Ask what six times as much light should do if light were only a wave. Write down the predictions for the number and for the energy of the electrons separately.',
        during: 'Let pupils explain why the electrons turn around before the right plate. Record only at the first voltage where the current reads 0.00.',
        after: 'Plot the stopping voltage against the frequency. The slope is Planck’s constant, about 0.41 V for each 10¹⁴ Hz, and the line reaches zero at the threshold.',
        answers: [
          'Sodium at 8.0 × 10¹⁴ Hz stops at 0.95 V, at intensity 0.50 and at 3.00. At 0 V the currents are 5 and 30 µA.',
          'At 10, 12, 14 and 16 × 10¹⁴ Hz the current stops at 1.80, 2.65, 3.45 and 4.30 V. The slider moves in steps of 0.05 V, so these are up to 0.05 V too high.',
          'Below 5.8 × 10¹⁴ Hz sodium gives no electrons, whatever the intensity. The calculated threshold is 5.71.',
          'Try this 1: cesium, potassium and sodium. Zinc, copper and gold need ultraviolet light.',
          'Try this 2: nothing. The threshold of zinc is 10.5 × 10¹⁴ Hz.',
          'Try this 3: cesium stops at 2.00 V. Copper does so near 16.0 × 10¹⁴ Hz.',
        ],
        listen: '“More light gives faster electrons.” Ask what changed on the screen when the intensity went up, and what did not.',
        oneDevice: 'Give each group one frequency. Groups work out hf − φ first, and one pupil then checks each value on the screen for the shared graph.',
      },
      id: {
        goal: 'Siswa mengukur energi elektron dengan tegangan penghenti dan menemukan bahwa hanya frekuensi yang mengubahnya.',
        time: '40 menit',
        before: 'Tanyakan apa akibat cahaya enam kali lebih banyak jika cahaya hanya gelombang. Tulis dugaan untuk jumlah dan untuk energi elektron secara terpisah.',
        during: 'Minta siswa menjelaskan mengapa elektron berbalik sebelum pelat kanan. Catat hanya pada tegangan pertama yang membuat arus terbaca 0,00.',
        after: 'Plot tegangan penghenti terhadap frekuensi. Kemiringannya adalah tetapan Planck, sekitar 0,41 V untuk setiap 10¹⁴ Hz, dan garisnya mencapai nol di frekuensi ambang.',
        answers: [
          'Natrium pada 8,0 × 10¹⁴ Hz berhenti pada 0,95 V, baik pada intensitas 0,50 maupun 3,00. Pada 0 V arusnya 5 dan 30 µA.',
          'Pada 10, 12, 14, dan 16 × 10¹⁴ Hz arus berhenti pada 1,80; 2,65; 3,45; dan 4,30 V. Penggeser bergerak dalam langkah 0,05 V, jadi nilainya bisa sampai 0,05 V terlalu tinggi.',
          'Di bawah 5,8 × 10¹⁴ Hz natrium tidak melepaskan elektron, berapa pun intensitasnya. Ambang hasil hitungan adalah 5,71.',
          'Coba ini 1: sesium, kalium, dan natrium. Seng, tembaga, dan emas memerlukan cahaya ultraungu.',
          'Coba ini 2: tidak terjadi apa-apa. Ambang seng adalah 10,5 × 10¹⁴ Hz.',
          'Coba ini 3: sesium berhenti pada 2,00 V. Tembaga juga begitu di dekat 16,0 × 10¹⁴ Hz.',
        ],
        listen: '“Cahaya lebih banyak membuat elektron lebih cepat.” Tanyakan apa yang berubah di layar saat intensitas naik, dan apa yang tidak.',
        oneDevice: 'Beri tiap kelompok satu frekuensi. Kelompok menghitung hf − φ dahulu, lalu satu siswa memeriksa tiap nilai di layar untuk grafik bersama.',
      },
    },
  },
};
