// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Read the number of electrons in each shell from a Bohr picture.',
      'Use measured energies as evidence that electrons are arranged in shells.',
      'Find the number of outer electrons of an unknown atom from a jump in the energies.',
    ],
    id: [
      'Membaca jumlah elektron di tiap kulit dari gambar Bohr.',
      'Memakai energi hasil pengukuran sebagai bukti bahwa elektron tersusun dalam kulit.',
      'Menemukan jumlah elektron terluar atom misterius dari lompatan energinya.',
    ],
  },
  tryThis: {
    en: [
      'Which of the first 20 atoms gives away its first electron most easily?',
      'Compare lithium, sodium and potassium. What is the same in their pictures, and what happens to the energy?',
      'How many electrons can you pull off a magnesium atom before the first big jump?',
    ],
    id: [
      'Mana dari 20 atom pertama yang paling mudah melepas elektron pertamanya?',
      'Bandingkan litium, natrium, dan kalium. Apa yang sama pada gambarnya, dan apa yang terjadi pada energinya?',
      'Berapa elektron yang bisa kamu lepaskan dari atom magnesium sebelum lompatan besar pertama?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'An atom has a tiny, heavy nucleus made of protons and neutrons, surrounded by much lighter electrons. The number of protons is the atomic number Z, and a neutral atom has the same number of electrons. In 1913 Niels Bohr proposed that electrons cannot sit just anywhere: they occupy a set of allowed shells, each with its own fixed energy, with the innermost shell lowest in energy. An electron can jump between shells only by absorbing or giving out a packet of light of exactly the right energy, which explained why glowing hydrogen gas shines in a few sharp colours instead of a rainbow.',
        'The simulation fills the shells from the inside out as you raise Z, following the real ground-state electron configuration: 2 electrons in the first shell, 8 in the second, 8 in the third, then the fourth shell starts (potassium, calcium), and only after that does the third shell fill up to 18 (scandium to zinc) before the fourth shell continues to 8 at krypton. The rule 2n² gives the greatest number of electrons a shell can ever hold (2, 8, 18, 32), but atoms do not fill shells to that maximum in order: once the third shell has 8 electrons, the next electron goes into the fourth shell, which is why potassium and calcium have 1 and 2 outer electrons. The electrons in the outermost shell are the valence electrons, and they decide how the atom behaves chemically.',
        'How can you know this without seeing it? Pull an electron off and measure the energy. From sodium to argon it becomes harder and harder, because the nucleus gains protons while the new electrons join the same shell. Then comes potassium, and the energy drops to the lowest value so far: its last electron sits in a new shell, farther out. The same pattern repeats after helium and after neon, and it is the origin of the rows and columns of the periodic table. You can also stay with one atom and pull off one electron after another. For sodium the first takes 5 eV, the second 47 eV, because it comes from a full shell closer to the nucleus. A big jump tells you that a shell is empty.',
        'The Bohr model is a historical stepping stone, and the simulation inherits its limits. Real electrons are described by orbitals, fuzzy regions of probability grouped into subshells, not by neat rings, and the ring spacing and nucleus size here are nowhere near to scale: the nucleus is about a hundred thousand times smaller than the atom. The shell counts are taken from the real electron configurations, including the chromium and copper exceptions, so iron is drawn as 2, 8, 14, 2, copper as 2, 8, 18, 1 and krypton as 2, 8, 18, 8. For the transition metals (Z = 21 to 30) the outer shell holds only 1 or 2 electrons while the third shell is still filling, so the simple valence count does not capture their chemistry; the picture is most useful for Z = 1 to 20 and for Z = 31 to 36.',
      ],
      id: [
        'Atom memiliki inti yang sangat kecil dan berat, tersusun dari proton dan neutron, dikelilingi elektron yang jauh lebih ringan. Jumlah proton adalah nomor atom Z, dan atom netral memiliki jumlah elektron yang sama. Pada 1913 Niels Bohr mengusulkan bahwa elektron tidak boleh berada di sembarang tempat: elektron menempati sejumlah kulit yang diizinkan, masing-masing dengan energi tertentu, dan kulit terdalam energinya paling rendah. Elektron hanya bisa pindah kulit dengan menyerap atau memancarkan seberkas cahaya yang energinya tepat; inilah yang menjelaskan mengapa gas hidrogen yang berpijar memancarkan beberapa warna tajam, bukan pelangi.',
        'Simulasi mengisi kulit dari dalam ke luar saat Z dinaikkan, mengikuti konfigurasi elektron keadaan dasar yang sebenarnya: 2 elektron di kulit pertama, 8 di kulit kedua, 8 di kulit ketiga, lalu kulit keempat mulai terisi (kalium, kalsium), dan baru setelah itu kulit ketiga terisi sampai 18 (skandium sampai seng) sebelum kulit keempat berlanjut hingga 8 pada kripton. Aturan 2n² memberi jumlah elektron terbanyak yang pernah bisa ditampung satu kulit (2, 8, 18, 32), tetapi atom tidak mengisi kulit sampai maksimum itu secara berurutan: begitu kulit ketiga berisi 8 elektron, elektron berikutnya masuk ke kulit keempat; itulah sebabnya kalium dan kalsium memiliki 1 dan 2 elektron terluar. Elektron di kulit terluar adalah elektron valensi, dan merekalah yang menentukan sifat kimia atom.',
        'Bagaimana kamu bisa tahu tanpa melihatnya? Lepaskan sebuah elektron dan ukur energinya. Dari natrium sampai argon makin lama makin sulit, karena inti mendapat lebih banyak proton sementara elektron baru masuk ke kulit yang sama. Lalu tibalah kalium, dan energinya turun ke nilai terendah sejauh ini: elektron terakhirnya berada di kulit baru yang lebih jauh. Pola yang sama berulang setelah helium dan setelah neon, dan inilah asal-usul baris dan kolom tabel periodik. Kamu juga bisa tetap pada satu atom dan melepas elektronnya satu per satu. Untuk natrium yang pertama perlu 5 eV, yang kedua 47 eV, karena berasal dari kulit penuh yang lebih dekat ke inti. Lompatan besar menandakan sebuah kulit sudah kosong.',
        'Model Bohr adalah batu loncatan sejarah, dan simulasi ini mewarisi keterbatasannya. Elektron sesungguhnya digambarkan dengan orbital, daerah kebolehjadian yang kabur dan dikelompokkan dalam subkulit, bukan cincin rapi; jarak cincin dan ukuran inti di sini juga jauh dari skala sebenarnya: inti sekitar seratus ribu kali lebih kecil daripada atomnya. Jumlah elektron tiap kulit diambil dari konfigurasi elektron yang sebenarnya, termasuk pengecualian kromium dan tembaga, sehingga besi digambar 2, 8, 14, 2, tembaga 2, 8, 18, 1, dan kripton 2, 8, 18, 8. Untuk logam transisi (Z = 21 sampai 30) kulit terluar hanya berisi 1 atau 2 elektron sementara kulit ketiga masih terisi, sehingga hitungan valensi sederhana tidak menangkap sifat kimianya; gambaran ini paling berguna untuk Z = 1 sampai 20 dan Z = 31 sampai 36.',
      ],
    },
    figure: {
      caption: {
        en: 'A sodium atom (Z = 11) in the Bohr model: 11 protons in the nucleus, 2 electrons in the first shell, 8 in the second, and 1 valence electron alone in the third. Shells further out have higher energy.',
        id: 'Atom natrium (Z = 11) dalam model Bohr: 11 proton di inti, 2 elektron di kulit pertama, 8 di kulit kedua, dan 1 elektron valensi sendirian di kulit ketiga. Kulit yang lebih luar energinya lebih tinggi.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Bohr model of a sodium atom', 'Model Bohr atom natrium')}">
  <style>text{font:11px system-ui,sans-serif;fill:currentColor}.sh{fill:none;stroke:currentColor;stroke-width:1;opacity:.45}.e{fill:#3b82f6;stroke:currentColor;stroke-width:.6}</style>
  <circle cx="120" cy="120" r="30" class="sh"/>
  <circle cx="120" cy="120" r="60" class="sh"/>
  <circle cx="120" cy="120" r="95" class="sh"/>
  <circle cx="120" cy="120" r="14" fill="#ef4444"/>
  <text x="120" y="124" text-anchor="middle" fill="#fff" style="font-weight:bold">11+</text>
  <circle cx="150" cy="120" r="5" class="e"/><circle cx="90" cy="120" r="5" class="e"/>
  <circle cx="180" cy="120" r="5" class="e"/><circle cx="162.4" cy="162.4" r="5" class="e"/>
  <circle cx="120" cy="180" r="5" class="e"/><circle cx="77.6" cy="162.4" r="5" class="e"/>
  <circle cx="60" cy="120" r="5" class="e"/><circle cx="77.6" cy="77.6" r="5" class="e"/>
  <circle cx="120" cy="60" r="5" class="e"/><circle cx="162.4" cy="77.6" r="5" class="e"/>
  <circle cx="215" cy="120" r="6" fill="#f59e0b" stroke="currentColor" stroke-width=".6"/>
  <text x="110" y="152" fill="#3b82f6">n=1: 2</text>
  <text x="128" y="196" fill="#3b82f6">n=2: 8</text>
  <text x="196" y="106" fill="#f59e0b">n=3: 1</text>
  <text x="250" y="60" style="font-weight:bold">Na, Z = 11</text>
  <text x="250" y="80">${L('11 protons in nucleus', '11 proton di inti')}</text>
  <text x="250" y="96">${L('11 electrons: 2, 8, 1', '11 elektron: 2, 8, 1')}</text>
  <text x="250" y="124" fill="#f59e0b">${L('1 valence electron', '1 elektron valensi')}</text>
  <text x="250" y="140" fill="#f59e0b">${L('→ group 1, forms Na⁺', '→ golongan 1, membentuk Na⁺')}</text>
  <line x1="250" y1="200" x2="340" y2="200" stroke="currentColor" stroke-width="1.2" marker-end="url(#ar)"/>
  <text x="250" y="190">${L('energy increases outward', 'energi naik ke arah luar')}</text>
  <text x="250" y="222" opacity=".7">${L('not to scale', 'tidak sesuai skala')}</text>
  <defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Electrons occupy shells of fixed energy around the nucleus; the shell closest to the nucleus is filled first.',
        'The sim fills shells from the real electron configuration (2, 8, 8, then the fourth shell opens before the third fills to 18); the 2n² rule gives the maximum capacity of each shell (2, 8, 18, 32), not the order in which atoms fill them.',
        'The electrons in the outermost shell are the valence electrons, and they decide how an element reacts.',
        'Elements in the same column of the periodic table have the same number of valence electrons, which is why they behave alike.',
        'Atoms with a full outer shell (the noble gases) are especially stable; other atoms gain, lose or share electrons to reach a full shell.',
      ],
      id: [
        'Elektron menempati kulit-kulit berenergi tetap di sekitar inti; kulit yang paling dekat dengan inti diisi lebih dulu.',
        'Simulasi mengisi kulit berdasarkan konfigurasi elektron yang sebenarnya (2, 8, 8, lalu kulit keempat terbuka sebelum kulit ketiga penuh sampai 18); aturan 2n² memberi kapasitas maksimum tiap kulit (2, 8, 18, 32), bukan urutan pengisiannya.',
        'Elektron di kulit terluar adalah elektron valensi, dan merekalah yang menentukan cara unsur bereaksi.',
        'Unsur-unsur dalam kolom yang sama pada tabel periodik memiliki jumlah elektron valensi yang sama, sehingga sifatnya mirip.',
        'Atom dengan kulit terluar penuh (gas mulia) sangat stabil; atom lain menerima, melepas, atau berbagi elektron untuk mencapai kulit penuh.',
      ],
    },
    vocabulary: {
      en: [
        ['Atomic number (Z)', 'The number of protons in the nucleus; in a neutral atom it is also the number of electrons.'],
        ['Shell (energy level)', 'One of the allowed distances from the nucleus where electrons can sit; labelled n = 1, 2, 3 … from the inside.'],
        ['Valence electrons', 'The electrons in the outermost occupied shell, which take part in chemical bonding.'],
        ['Noble gas', 'An element whose outer shell is full (He, Ne, Ar, Kr …); very unreactive.'],
        ['Ion', 'An atom that has lost or gained electrons, such as Na⁺ or Cl⁻, usually to reach a full outer shell.'],
        ['Electron configuration', 'The list of how many electrons sit in each shell, for example 2, 8, 1 for sodium.'],
      ],
      id: [
        ['Nomor atom (Z)', 'Jumlah proton di inti; pada atom netral juga sama dengan jumlah elektron.'],
        ['Kulit (tingkat energi)', 'Salah satu jarak dari inti yang diizinkan untuk ditempati elektron; diberi label n = 1, 2, 3 … dari dalam.'],
        ['Elektron valensi', 'Elektron di kulit terisi paling luar, yang ikut serta dalam ikatan kimia.'],
        ['Gas mulia', 'Unsur yang kulit terluarnya penuh (He, Ne, Ar, Kr …); sangat tidak reaktif.'],
        ['Ion', 'Atom yang kehilangan atau menerima elektron, misalnya Na⁺ atau Cl⁻, biasanya untuk mencapai kulit terluar penuh.'],
        ['Konfigurasi elektron', 'Daftar jumlah elektron di tiap kulit, misalnya 2, 8, 1 untuk natrium.'],
      ],
    },
    misconceptions: {
      en: [
        ['Electrons circle the nucleus on fixed tracks like planets around the Sun.', 'The rings are a model, not a photograph. Electrons are better described as clouds of probability (orbitals); the shells tell you their energy, not an exact path.'],
        ['The picture shows the real proportions of an atom.', 'Not even close. The nucleus is roughly 100 000 times smaller than the whole atom; drawn to scale it would be invisible, and the atom is almost entirely empty space.'],
        ['Each shell must be completely full before the next one starts.', 'The third shell can hold 18 electrons, yet after 8 the next electrons go into the fourth shell (potassium, calcium). Shells fill by energy, and the sim shows that 8-then-new-shell step.'],
        ['The valence electrons are all of the atom\'s electrons.', 'Only the outer shell counts. Chlorine has 17 electrons but 7 valence electrons; it is those 7 that make it behave like fluorine (which also has 7).'],
      ],
      id: [
        ['Elektron mengitari inti pada lintasan tetap seperti planet mengitari Matahari.', 'Cincin-cincin itu hanya model, bukan foto. Elektron lebih tepat digambarkan sebagai awan kebolehjadian (orbital); kulit menunjukkan energinya, bukan lintasan pastinya.'],
        ['Gambar ini menunjukkan perbandingan ukuran atom yang sesungguhnya.', 'Jauh sekali. Inti kira-kira 100.000 kali lebih kecil daripada seluruh atom; jika digambar sesuai skala, inti tidak akan terlihat, dan atom hampir seluruhnya ruang kosong.'],
        ['Setiap kulit harus penuh dulu sebelum kulit berikutnya mulai terisi.', 'Kulit ketiga bisa menampung 18 elektron, tetapi setelah 8 elektron berikutnya masuk ke kulit keempat (kalium, kalsium). Kulit terisi menurut energi, dan simulasi memperlihatkan langkah 8-lalu-kulit-baru itu.'],
        ['Elektron valensi adalah semua elektron atom.', 'Hanya kulit terluar yang dihitung. Klorin punya 17 elektron tetapi 7 elektron valensi; ketujuh elektron itulah yang membuatnya berperilaku seperti fluorin (yang juga punya 7).'],
      ],
    },
    realWorld: {
      en: [
        'Fireworks and flame tests get their colours from electrons jumping between shells: sodium gives yellow, copper gives blue-green, strontium gives red.',
        'Neon signs and sodium street lamps glow because electrons in the gas are kicked to higher shells and emit light of fixed colours when they fall back.',
        'Table salt forms because sodium (1 valence electron) hands one electron to chlorine (7 valence electrons), leaving both with full outer shells.',
        'Argon fills ordinary light bulbs and welding torches precisely because its full outer shell makes it refuse to react with the hot metal.',
      ],
      id: [
        'Kembang api dan uji nyala mendapat warnanya dari elektron yang melompat antarkulit: natrium memberi kuning, tembaga biru-hijau, stronsium merah.',
        'Lampu neon dan lampu jalan natrium menyala karena elektron dalam gas didorong ke kulit yang lebih tinggi lalu memancarkan cahaya berwarna tertentu saat kembali turun.',
        'Garam dapur terbentuk karena natrium (1 elektron valensi) menyerahkan satu elektron kepada klorin (7 elektron valensi), sehingga keduanya memiliki kulit terluar penuh.',
        'Argon dipakai mengisi bola lampu dan las karena kulit terluarnya yang penuh membuatnya tidak mau bereaksi dengan logam panas.',
      ],
    },
    questions: {
      en: [
        { q: 'Magnesium has Z = 12. Write its shell configuration, state how many valence electrons it has, and predict the charge of the ion it forms.', a: '2, 8, 2. It has 2 valence electrons. Losing both leaves the full 2, 8 arrangement of neon, so magnesium forms Mg²⁺.' },
        { q: 'Lithium (Z = 3), sodium (Z = 11) and potassium (Z = 19) all react violently with water. What do their Bohr diagrams have in common?', a: 'Each has exactly one electron in its outer shell (2, 1; 2, 8, 1; 2, 8, 8, 1). That lone, easily lost electron makes all three behave alike, which is why they sit in the same column of the periodic table.' },
        { q: 'An atom has the configuration 2, 8, 7. Which element is it, and why does it tend to gain one electron rather than lose seven?', a: 'Z = 2 + 8 + 7 = 17, so it is chlorine. Gaining one electron fills its outer shell (2, 8, 8, like argon) and forms Cl⁻; removing seven electrons would take far more energy.' },
      ],
      id: [
        { q: 'Magnesium memiliki Z = 12. Tulis konfigurasi kulitnya, sebutkan jumlah elektron valensinya, dan tebak muatan ion yang dibentuknya.', a: '2, 8, 2. Elektron valensinya 2. Melepas keduanya menyisakan susunan penuh 2, 8 seperti neon, sehingga magnesium membentuk Mg²⁺.' },
        { q: 'Litium (Z = 3), natrium (Z = 11), dan kalium (Z = 19) semuanya bereaksi hebat dengan air. Apa kesamaan diagram Bohr ketiganya?', a: 'Masing-masing punya tepat satu elektron di kulit terluar (2, 1; 2, 8, 1; 2, 8, 8, 1). Satu elektron yang mudah lepas itulah yang membuat ketiganya berperilaku serupa, sehingga mereka berada di kolom yang sama pada tabel periodik.' },
        { q: 'Sebuah atom berkonfigurasi 2, 8, 7. Unsur apakah itu, dan mengapa ia cenderung menerima satu elektron daripada melepas tujuh?', a: 'Z = 2 + 8 + 7 = 17, jadi klorin. Menerima satu elektron membuat kulit terluarnya penuh (2, 8, 8 seperti argon) dan membentuk Cl⁻; melepas tujuh elektron akan membutuhkan energi jauh lebih besar.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Neon has 10 protons and sodium 11, but the first electron of sodium comes off with a quarter of the energy. Why?', options: [
          { text: 'Sodium has a weaker nucleus', why: 'Its nucleus has one proton more.' },
          { text: 'The outer electron of sodium is alone in a new shell, farther from the nucleus', why: 'Yes. Compare the two pictures.', right: true },
          { text: 'Sodium has more electrons, so each counts less', why: 'Argon has even more electrons and needs three times the energy of sodium.' },
        ] },
        { q: 'Pull the electrons off X one after another and look for the first big jump. Which element is X?', options: [
          { text: 'Magnesium', why: 'Magnesium jumps after two electrons. Compare.' },
          { text: 'Boron, because it has three outer electrons', why: 'Three is right, but the first electron of boron takes 8.30 eV.' },
          { text: 'Aluminium', why: 'Yes. The jump comes after three electrons, and the first takes 5.99 eV.', right: true },
        ] },
        { q: 'For another atom the energies are 6.1, 11.9, 50.9 and 67.3 eV. Which ion does it form most easily?', options: [
          { text: 'One with charge 2+', why: 'Yes. Two electrons come off easily, the third is from a full shell. It is calcium.', right: true },
          { text: 'One with charge 1+, because the first step is the cheapest', why: 'The second electron is still in the outer shell and needs only a little more.' },
          { text: 'One with charge 4+', why: 'The third and fourth electron cost far more energy.' },
        ] },
      ],
      id: [
        { q: 'Neon memiliki 10 proton dan natrium 11, tetapi elektron pertama natrium lepas dengan seperempat energinya. Mengapa?', options: [
          { text: 'Inti natrium lebih lemah', why: 'Intinya justru memiliki satu proton lebih banyak.' },
          { text: 'Elektron terluar natrium sendirian di kulit baru yang lebih jauh dari inti', why: 'Benar. Bandingkan kedua gambarnya.', right: true },
          { text: 'Natrium memiliki lebih banyak elektron, jadi masing-masing kurang berarti', why: 'Argon memiliki lebih banyak lagi, tetapi perlu tiga kali energi natrium.' },
        ] },
        { q: 'Lepaskan elektron X satu per satu dan cari lompatan besar pertama. Unsur apakah X?', options: [
          { text: 'Magnesium', why: 'Magnesium melompat setelah dua elektron. Bandingkan.' },
          { text: 'Boron, karena memiliki tiga elektron terluar', why: 'Tiga itu benar, tetapi elektron pertama boron memerlukan 8,30 eV.' },
          { text: 'Aluminium', why: 'Benar. Lompatannya setelah tiga elektron, dan yang pertama memerlukan 5,99 eV.', right: true },
        ] },
        { q: 'Untuk atom lain energinya 6,1; 11,9; 50,9; dan 67,3 eV. Ion apa yang paling mudah dibentuknya?', options: [
          { text: 'Ion bermuatan 2+', why: 'Benar. Dua elektron mudah lepas, yang ketiga berasal dari kulit penuh. Ini kalsium.', right: true },
          { text: 'Ion bermuatan 1+, karena langkah pertama paling murah', why: 'Elektron kedua masih di kulit terluar dan hanya perlu sedikit lebih banyak.' },
          { text: 'Ion bermuatan 4+', why: 'Elektron ketiga dan keempat memerlukan energi jauh lebih besar.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils see that shells are a conclusion from measurements, not a picture to learn by heart.',
        time: '45 to 60 minutes',
        before: 'Ask how anyone could know that electrons sit in shells if nobody can see them. Collect ideas for evidence.',
        during: 'Share the 20 atoms among groups so that nobody records all of them. In the lab table the graph appears by itself.',
        after: 'Sharp pupils notice small dips at boron and oxygen. They show that shells have parts (subshells); leave this for later if your class has not met them.',
        answers: [
          'Peaks: helium 24.59, neon 21.57 and argon 15.76 eV, all with a full outer shell of 2 or 8.',
          'Lowest: lithium 5.39, sodium 5.14 and potassium 4.34 eV, all with one outer electron.',
          'One outer electron up to Z = 36: H 13.60, Li 5.39, Na 5.14, K 4.34, Cr 6.77, Cu 7.73 eV.',
          'Sodium: jumps between the 1st and 2nd electron (5.14 to 47.29 eV) and between the 9th and 10th (300 to 1465 eV). So 1, 8 and 2.',
          'Magnesium jumps after 2 electrons, carbon after 4. X jumps after 3 and starts with 5.99 eV: aluminium.',
          'Try this 1: potassium.',
          'Try this 2: each has one outer electron; the energy falls as the shell lies farther out.',
          'Try this 3: two.',
        ],
        listen: '“The electrons fly around on these rings.” Ask what was measured: energies, not paths.',
        oneDevice: 'Go through the atoms one by one. Before each, the class shows with thumbs whether the energy will go up or down.',
      },
      id: {
        goal: 'Siswa melihat bahwa kulit adalah kesimpulan dari pengukuran, bukan gambar untuk dihafal.',
        time: '45 sampai 60 menit',
        before: 'Tanyakan bagaimana orang bisa tahu elektron berada dalam kulit padahal tidak ada yang bisa melihatnya. Kumpulkan ide tentang buktinya.',
        during: 'Bagi 20 atom itu ke beberapa kelompok agar tidak ada yang mencatat semuanya. Di tabel lab grafiknya muncul sendiri.',
        after: 'Siswa yang jeli melihat penurunan kecil pada boron dan oksigen. Itu menunjukkan bahwa kulit memiliki bagian (subkulit); simpan untuk nanti jika kelasmu belum mempelajarinya.',
        answers: [
          'Puncak: helium 24,59; neon 21,57; dan argon 15,76 eV, semuanya dengan kulit terluar penuh berisi 2 atau 8.',
          'Terendah: litium 5,39; natrium 5,14; dan kalium 4,34 eV, semuanya dengan satu elektron terluar.',
          'Satu elektron terluar sampai Z = 36: H 13,60; Li 5,39; Na 5,14; K 4,34; Cr 6,77; Cu 7,73 eV.',
          'Natrium: lompatan di antara elektron ke-1 dan ke-2 (5,14 menjadi 47,29 eV) dan di antara ke-9 dan ke-10 (300 menjadi 1465 eV). Jadi 1, 8, dan 2.',
          'Magnesium melompat setelah 2 elektron, karbon setelah 4. X melompat setelah 3 dan mulai dari 5,99 eV: aluminium.',
          'Coba ini 1: kalium.',
          'Coba ini 2: masing-masing memiliki satu elektron terluar; energinya turun karena kulitnya makin jauh.',
          'Coba ini 3: dua.',
        ],
        listen: '“Elektronnya terbang di cincin ini.” Tanyakan apa yang diukur: energi, bukan lintasan.',
        oneDevice: 'Telusuri atomnya satu per satu. Sebelum masing-masing, kelas menunjukkan dengan jempol apakah energinya naik atau turun.',
      },
    },
  },
};
