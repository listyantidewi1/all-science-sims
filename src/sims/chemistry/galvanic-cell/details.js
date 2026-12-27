// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Rank metals by the voltages they give.',
      'Predict the voltage of a pair from two other measurements.',
      'Explain with electrons why one metal strip gets lighter and the other heavier.',
    ],
    id: [
      'Mengurutkan logam menurut tegangan yang dihasilkannya.',
      'Meramalkan tegangan suatu pasangan dari dua pengukuran lain.',
      'Menjelaskan dengan elektron mengapa satu lempeng menjadi lebih ringan dan yang lain lebih berat.',
    ],
  },
  tryThis: {
    en: [
      'Which two metals give the highest voltage of all?',
      'Run the motor with iron and copper, then with lead and copper. Does the copper strip gain more with the higher voltage?',
      'Find two different metals that do not turn the motor.',
    ],
    id: [
      'Dua logam mana yang memberi tegangan paling tinggi?',
      'Jalankan motor dengan besi dan tembaga, lalu timbal dan tembaga. Apakah lempeng tembaga bertambah lebih banyak pada tegangan yang lebih tinggi?',
      'Cari dua logam berbeda yang tidak memutar motor.',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'A galvanic (voltaic) cell turns a spontaneous redox reaction into an electric current by keeping the two halves of the reaction apart. Each beaker is a half-cell: a strip of metal standing in a solution of its own ions. In the Daniell cell, zinc atoms at the left electrode give up electrons (oxidation, Zn → Zn²⁺ + 2e⁻) while copper ions at the right electrode take electrons (reduction, Cu²⁺ + 2e⁻ → Cu). The electrons cannot cross the solution, so they travel through the wire, and in the sim they drive a small motor on their way.',
        'How hard each metal "pushes" electrons is measured by its standard reduction potential, E°, which is tabulated against the hydrogen electrode at 25 °C and 1 mol/L. A very negative E° (magnesium, −2.37 V) means the metal readily loses electrons; a positive E° (silver, +0.80 V) means its ions readily gain them. The electrode with the lower E° becomes the anode, the one with the higher E° becomes the cathode, and the cell voltage is simply the difference: E°_cell = E°_cathode − E°_anode. For Zn and Cu that gives 0.34 − (−0.76) = 1.10 V.',
        'The purple salt bridge is what lets the cell keep running. As Zn²⁺ ions appear at the anode and Cu²⁺ ions disappear at the cathode, charge would build up and stop the reaction within an instant; ions from the bridge drift into each beaker to neutralise that charge and complete the circuit. Notice that the bridge carries ions, never electrons. In the simulation the minus lead of the voltmeter is on the left metal. A positive reading therefore means that the left metal is the anode, and a negative one that it is the cathode.',
        'The voltage also depends on the solutions. When the ions around the metal that dissolves are more dilute, the voltage rises a little; the Nernst equation describes this, and at 25 °C a factor of ten changes it by 0.059 V divided by the charge of the ion. That is why even two strips of the same metal give a small voltage when their solutions differ. The sim leaves some things out. A real voltage falls when current flows, because of the resistance inside the cell. Magnesium and aluminium give less than their tabulated values in water, because they react with it or have an oxide skin. And the concentrations here stay the same while the motor runs, so the cell never runs down.',
      ],
      id: [
        'Sel galvanik (sel volta) mengubah reaksi redoks spontan menjadi arus listrik dengan memisahkan kedua paruh reaksinya. Setiap gelas kimia adalah sebuah sel-setengah: lempeng logam yang tercelup dalam larutan ionnya sendiri. Pada sel Daniell, atom seng di elektrode kiri melepaskan elektron (oksidasi, Zn → Zn²⁺ + 2e⁻) sementara ion tembaga di elektrode kanan menerima elektron (reduksi, Cu²⁺ + 2e⁻ → Cu). Elektron tidak bisa menyeberangi larutan, sehingga mengalir lewat kawat, dan di simulasi elektron itu memutar motor kecil di perjalanannya.',
        'Seberapa kuat tiap logam "mendorong" elektron dinyatakan oleh potensial reduksi standarnya, E°, yang ditabulasikan terhadap elektrode hidrogen pada 25 °C dan 1 mol/L. E° yang sangat negatif (magnesium, −2,37 V) berarti logam itu mudah melepas elektron; E° positif (perak, +0,80 V) berarti ionnya mudah menerima elektron. Elektrode dengan E° lebih rendah menjadi anoda, yang lebih tinggi menjadi katoda, dan tegangan sel adalah selisihnya: E°_sel = E°_katoda − E°_anoda. Untuk Zn dan Cu hasilnya 0,34 − (−0,76) = 1,10 V.',
        'Jembatan garam berwarna ungu itulah yang membuat sel bisa terus bekerja. Ketika ion Zn²⁺ bertambah di anoda dan ion Cu²⁺ berkurang di katoda, muatan akan menumpuk dan menghentikan reaksi dalam sekejap; ion dari jembatan garam berpindah ke tiap gelas untuk menetralkan muatan itu dan menutup rangkaian. Perhatikan bahwa jembatan garam menghantarkan ion, bukan elektron. Dalam simulasi kabel minus voltmeter ada di logam kiri. Bacaan positif berarti logam kiri adalah anoda, dan bacaan negatif berarti logam kiri adalah katoda.',
        'Tegangan juga bergantung pada larutannya. Jika ion di sekitar logam yang larut lebih encer, tegangannya naik sedikit; persamaan Nernst menggambarkannya, dan pada 25 °C faktor sepuluh mengubahnya sebesar 0,059 V dibagi muatan ionnya. Karena itu dua lempeng logam yang sama pun memberi tegangan kecil bila larutannya berbeda. Sim mengabaikan beberapa hal. Tegangan sungguhan turun saat arus mengalir, karena hambatan di dalam sel. Magnesium dan aluminium memberi lebih kecil daripada nilai tabelnya di dalam air, karena bereaksi dengan air atau memiliki lapisan oksida. Konsentrasi di sini juga tetap selama motor berjalan, jadi selnya tidak pernah habis.',
      ],
    },
    figure: {
      caption: {
        en: 'In the Daniell cell zinc is oxidised at the anode and copper ions are reduced at the cathode. Electrons flow through the wire; ions flow through the salt bridge. E°_cell = 0.34 − (−0.76) = 1.10 V.',
        id: 'Pada sel Daniell, seng teroksidasi di anoda dan ion tembaga tereduksi di katoda. Elektron mengalir lewat kawat; ion mengalir lewat jembatan garam. E°_sel = 0,34 − (−0,76) = 1,10 V.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Daniell cell: electron and ion flow', 'Sel Daniell: aliran elektron dan ion')}">
  <style>text{font:11px system-ui,sans-serif;fill:currentColor}.m{fill:none;stroke:currentColor;stroke-width:1.4}.s{font-size:10px}</style>
  <path d="M30 100 V210 H150 V100" class="m"/>
  <path d="M210 100 V210 H330 V100" class="m"/>
  <rect x="34" y="130" width="112" height="78" fill="#3b82f6" opacity=".15"/>
  <rect x="214" y="130" width="112" height="78" fill="#f59e0b" opacity=".15"/>
  <rect x="80" y="70" width="20" height="120" fill="#3b82f6" opacity=".8"/>
  <rect x="260" y="70" width="20" height="120" fill="#f59e0b" opacity=".9"/>
  <path d="M90 70 V30 H270 V70" class="m" stroke-width="2"/>
  <circle cx="180" cy="30" r="9" fill="#f59e0b" opacity=".9"/>
  <text x="172" y="20" class="s">LED</text>
  <line x1="110" y1="30" x2="150" y2="30" stroke="#3b82f6" stroke-width="3" marker-end="url(#a)"/>
  <line x1="210" y1="30" x2="250" y2="30" stroke="#3b82f6" stroke-width="3" marker-end="url(#a)"/>
  <text x="112" y="48" fill="#3b82f6">e⁻ ${L('through the wire', 'lewat kawat')}</text>
  <rect x="150" y="135" width="60" height="14" rx="7" fill="#8b5cf6" opacity=".7"/>
  <text x="138" y="128" fill="#8b5cf6" class="s">${L('salt bridge: ions', 'jembatan garam: ion')}</text>
  <text x="152" y="162" fill="#8b5cf6" class="s">← ${L('anions', 'anion')}</text>
  <text x="152" y="176" fill="#8b5cf6" class="s">${L('cations', 'kation')} →</text>
  <text x="40" y="62" fill="#3b82f6" font-weight="700">Zn ${L('anode (−)', 'anoda (−)')}</text>
  <text x="222" y="62" fill="#f59e0b" font-weight="700">Cu ${L('cathode (+)', 'katoda (+)')}</text>
  <text x="38" y="148" fill="#ef4444" class="s">Zn → Zn²⁺ + 2e⁻</text>
  <text x="38" y="162" class="s">${L('oxidation', 'oksidasi')}</text>
  <text x="38" y="180" class="s">E° = −0.76 V</text>
  <text x="218" y="148" fill="#10b981" class="s">Cu²⁺ + 2e⁻ → Cu</text>
  <text x="218" y="162" class="s">${L('reduction', 'reduksi')}</text>
  <text x="218" y="180" class="s">E° = +0.34 V</text>
  <text x="96" y="232" font-weight="700">E°${L('cell', 'sel')} = 0.34 − (−0.76) = 1.10 V</text>
  <defs><marker id="a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Oxidation (loss of electrons) happens at the anode; reduction (gain of electrons) happens at the cathode.',
        'The metal with the lower standard reduction potential is the anode; electrons flow from it through the wire to the cathode.',
        'E°_cell = E°_cathode − E°_anode, and a positive value means the reaction runs on its own.',
        'The salt bridge completes the circuit with moving ions, so charge never piles up in either beaker.',
        'Standard potentials assume 1 mol/L solutions at 25 °C and no current; real voltages are a little lower.',
      ],
      id: [
        'Oksidasi (kehilangan elektron) terjadi di anoda; reduksi (menerima elektron) terjadi di katoda.',
        'Logam dengan potensial reduksi standar lebih rendah menjadi anoda; elektron mengalir darinya lewat kawat menuju katoda.',
        'E°_sel = E°_katoda − E°_anoda, dan nilai positif berarti reaksi berlangsung dengan sendirinya.',
        'Jembatan garam menutup rangkaian dengan ion yang bergerak, sehingga muatan tidak menumpuk di gelas mana pun.',
        'Potensial standar mengasumsikan larutan 1 mol/L pada 25 °C tanpa arus; tegangan sungguhan sedikit lebih rendah.',
      ],
    },
    vocabulary: {
      en: [
        ['Half-cell', 'One electrode in a solution of its own ions; where either oxidation or reduction takes place.'],
        ['Anode', 'The electrode where oxidation occurs; in a galvanic cell it is the negative terminal and the source of electrons.'],
        ['Cathode', 'The electrode where reduction occurs; the positive terminal of a galvanic cell.'],
        ['Standard reduction potential (E°)', 'The voltage of a half-cell measured against the standard hydrogen electrode under standard conditions.'],
        ['Salt bridge', 'A tube of electrolyte (often KNO₃ in gel) that lets ions move between the half-cells.'],
        ['Spontaneous reaction', 'A reaction that releases energy and proceeds without outside help; for a cell this means E°_cell is positive.'],
        ['Electrolysis', 'The reverse process, in which an external voltage forces a non-spontaneous redox reaction to happen.'],
      ],
      id: [
        ['Sel-setengah', 'Satu elektrode dalam larutan ionnya sendiri; tempat terjadinya oksidasi atau reduksi.'],
        ['Anoda', 'Elektrode tempat oksidasi terjadi; pada sel galvanik menjadi kutub negatif dan sumber elektron.'],
        ['Katoda', 'Elektrode tempat reduksi terjadi; kutub positif sel galvanik.'],
        ['Potensial reduksi standar (E°)', 'Tegangan sel-setengah yang diukur terhadap elektrode hidrogen standar pada keadaan standar.'],
        ['Jembatan garam', 'Tabung berisi elektrolit (sering KNO₃ dalam gel) yang membiarkan ion berpindah antar-sel-setengah.'],
        ['Reaksi spontan', 'Reaksi yang melepaskan energi dan berlangsung tanpa bantuan luar; pada sel berarti E°_sel positif.'],
        ['Elektrolisis', 'Proses kebalikannya, ketika tegangan dari luar memaksa reaksi redoks tak spontan terjadi.'],
      ],
    },
    misconceptions: {
      en: [
        ['Electrons travel through the salt bridge and the solution.', 'Electrons only move through the metal wire. Inside the solutions and the salt bridge the charge is carried by ions.'],
        ['The anode is always the positive terminal.', 'In a galvanic cell the anode is negative because electrons leave it. It is only in electrolysis that the anode is positive.'],
        ['A metal with a negative E° has a negative voltage, so it cannot power anything.', 'E° values are relative to hydrogen; only the difference between two electrodes matters. Magnesium (−2.37 V) paired with copper gives a healthy +2.71 V.'],
        ['A bigger piece of metal gives a bigger voltage.', 'The voltage depends on which metals are used, not how much. More metal only lets the cell deliver current for longer.'],
      ],
      id: [
        ['Elektron mengalir lewat jembatan garam dan larutan.', 'Elektron hanya bergerak lewat kawat logam. Di dalam larutan dan jembatan garam, muatan dibawa oleh ion.'],
        ['Anoda selalu kutub positif.', 'Pada sel galvanik anoda bermuatan negatif karena elektron keluar darinya. Anoda bermuatan positif hanya pada elektrolisis.'],
        ['Logam dengan E° negatif menghasilkan tegangan negatif, jadi tidak bisa menyalakan apa pun.', 'Nilai E° bersifat relatif terhadap hidrogen; yang penting hanyalah selisih antara dua elektrode. Magnesium (−2,37 V) yang dipasangkan dengan tembaga memberi +2,71 V.'],
        ['Potongan logam yang lebih besar memberi tegangan lebih besar.', 'Tegangan bergantung pada jenis logam yang dipakai, bukan jumlahnya. Logam yang lebih banyak hanya membuat sel bisa mengalirkan arus lebih lama.'],
      ],
    },
    realWorld: {
      en: [
        'An ordinary 1.5 V alkaline battery is a zinc–manganese dioxide cell; the zinc powder inside is the anode and is slowly consumed as the battery discharges.',
        'Lithium-ion batteries in phones reach about 3.7 V per cell because lithium has an extremely negative potential, but they need water-free electrolytes to do so.',
        'Galvanised steel is coated with zinc on purpose: zinc has the lower potential, so it corrodes (is oxidised) first and protects the iron underneath.',
        'Ship hulls and pipelines are fitted with "sacrificial anodes" of magnesium or zinc that are replaced regularly, which is cheaper than replacing the steel.',
      ],
      id: [
        'Baterai alkalin 1,5 V biasa adalah sel seng–mangan dioksida; serbuk seng di dalamnya adalah anoda dan perlahan habis saat baterai dipakai.',
        'Baterai litium-ion di ponsel mencapai sekitar 3,7 V per sel karena potensial litium sangat negatif, tetapi membutuhkan elektrolit bebas air.',
        'Baja galvanis sengaja dilapisi seng: potensial seng lebih rendah, sehingga seng terkorosi (teroksidasi) lebih dulu dan melindungi besi di bawahnya.',
        'Lambung kapal dan pipa dipasangi "anoda tumbal" dari magnesium atau seng yang diganti secara berkala, yang lebih murah daripada mengganti bajanya.',
      ],
    },
    questions: {
      en: [
        { q: 'A cell uses iron (E° = −0.44 V) and silver (E° = +0.80 V). Which metal is the anode, and what is E°_cell?', a: 'Iron has the lower potential, so it is the anode and is oxidised. E°_cell = 0.80 − (−0.44) = 1.24 V.' },
        { q: 'You want a cell of about 1.5 V from the metals in the sim. Which pair would you choose?', a: 'Look for a difference close to 1.5 V: Al (−1.66) with Pb (−0.13) gives 1.53 V, and Zn (−0.76) with Ag (+0.80) gives 1.56 V. Several pairs work; the voltage depends only on the difference.' },
        { q: 'In the Daniell cell, what happens to the mass of the zinc electrode and the copper electrode as the cell runs, and why?', a: 'The zinc electrode gets lighter because Zn atoms dissolve as Zn²⁺ ions. The copper electrode gets heavier because Cu²⁺ ions from the solution are deposited as copper metal.' },
      ],
      id: [
        { q: 'Sebuah sel memakai besi (E° = −0,44 V) dan perak (E° = +0,80 V). Logam mana yang menjadi anoda, dan berapa E°_sel?', a: 'Besi memiliki potensial lebih rendah, jadi besi menjadi anoda dan teroksidasi. E°_sel = 0,80 − (−0,44) = 1,24 V.' },
        { q: 'Kamu ingin sel bertegangan sekitar 1,5 V dari logam-logam di simulasi. Pasangan mana yang kamu pilih?', a: 'Cari selisih yang mendekati 1,5 V: Al (−1,66) dengan Pb (−0,13) memberi 1,53 V, dan Zn (−0,76) dengan Ag (+0,80) memberi 1,56 V. Beberapa pasangan bisa; tegangan hanya bergantung pada selisihnya.' },
        { q: 'Pada sel Daniell, apa yang terjadi pada massa elektrode seng dan elektrode tembaga saat sel bekerja, dan mengapa?', a: 'Elektrode seng menjadi lebih ringan karena atom Zn larut sebagai ion Zn²⁺. Elektrode tembaga menjadi lebih berat karena ion Cu²⁺ dari larutan mengendap sebagai logam tembaga.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Zinc | copper gives +1.10 V and copper | silver +0.46 V. What do you expect for zinc | silver? Check it.', options: [
          { text: '+0.64 V', why: 'That is the difference. Silver lies on the far side of copper, seen from zinc.' },
          { text: '+0.78 V', why: 'An average does not help here. Think of a ladder.' },
          { text: '+1.56 V', why: 'Yes. The steps on the ladder add up.', right: true },
        ] },
        { q: 'Silver on the left, copper on the right, and the motor runs for 10 hours. Which strip gets lighter?', options: [
          { text: 'Silver, because it stands on the left', why: 'The side does not matter. Swap the metals and see.' },
          { text: 'Copper', why: 'Yes. Copper gives up electrons more easily, and its atoms go into solution as ions.', right: true },
          { text: 'Neither, only electrons move', why: 'Atoms that lose electrons become ions and leave the strip.' },
        ] },
        { q: 'Blocks of zinc are fixed to the steel hull of a ship. Why?', options: [
          { text: 'Zinc gives up its electrons before iron does, so it is eaten away instead', why: 'Yes. The blocks are replaced, the hull stays whole.', right: true },
          { text: 'Zinc does not react with sea water', why: 'It does, and that is just what it is there for.' },
          { text: 'The voltage between them holds the zinc in place', why: 'The voltage does something else: it decides which metal dissolves.' },
        ] },
      ],
      id: [
        { q: 'Seng | tembaga memberi +1,10 V dan tembaga | perak +0,46 V. Berapa dugaanmu untuk seng | perak? Periksalah.', options: [
          { text: '+0,64 V', why: 'Itu selisihnya. Dilihat dari seng, perak berada di seberang tembaga.' },
          { text: '+0,78 V', why: 'Rata-rata tidak membantu di sini. Bayangkan sebuah tangga.' },
          { text: '+1,56 V', why: 'Benar. Langkah-langkah pada tangga itu dijumlahkan.', right: true },
        ] },
        { q: 'Perak di kiri, tembaga di kanan, dan motor berjalan 10 jam. Lempeng mana yang menjadi lebih ringan?', options: [
          { text: 'Perak, karena berada di kiri', why: 'Sisinya tidak penting. Tukar logamnya dan lihat.' },
          { text: 'Tembaga', why: 'Benar. Tembaga lebih mudah melepas elektron, dan atomnya masuk ke larutan sebagai ion.', right: true },
          { text: 'Tidak ada, yang bergerak hanya elektron', why: 'Atom yang kehilangan elektron menjadi ion dan meninggalkan lempengnya.' },
        ] },
        { q: 'Balok seng dipasang pada lambung kapal yang terbuat dari baja. Mengapa?', options: [
          { text: 'Seng melepas elektron lebih dulu daripada besi, jadi senglah yang termakan', why: 'Benar. Baloknya diganti, lambungnya tetap utuh.', right: true },
          { text: 'Seng tidak bereaksi dengan air laut', why: 'Justru bereaksi, dan memang untuk itulah seng dipasang.' },
          { text: 'Tegangan di antara keduanya menahan sengnya', why: 'Tegangannya berperan lain: menentukan logam mana yang larut.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils build their own ladder of metals from voltages and use it to predict.',
        time: '60 minutes',
        before: 'Stick a galvanised nail and a copper coin or wire into a lemon and measure the voltage. Ask whether the lemon or the metals make it.',
        during: 'Let pupils draw the ladder on squared paper, 1 cm for 0.2 V, with copper as a fixed rung. Predictions are then distances on the paper.',
        after: 'Where does hydrogen belong on the ladder if copper is at +0.34 V? Which metals would then dissolve in dilute acid?',
        answers: [
          'Zinc | copper +1.100 V, copper | silver +0.460 V, zinc | silver +1.560 V.',
          'Against copper on the right: magnesium 2.71, aluminium 2.00, zinc 1.10, iron 0.78, X 0.60, lead 0.47, silver −0.46 V. A minus sign means that the metal on the left takes up electrons.',
          'About 2 V: aluminium | copper 2.00 V, magnesium | iron 1.93 V.',
          'Zinc | copper after 10 hours: zinc 18.78 g, copper 21.19 g. After swapping the sides it is still zinc that gets lighter.',
          'X is nickel: 0.34 − 0.60 = −0.26 V.',
          'Copper on both sides: 0 V, then +0.030 V and +0.059 V.',
          'Try this 1: magnesium and silver, 3.17 V. Try this 2: no, 21.19 g both times; the same charge has passed. Try this 3: X and lead (0.13 V) or iron and X (0.18 V).',
        ],
        listen: '“The electrons go back through the salt bridge.” Ask what would then happen to the voltage, and what really moves in the bridge.',
        oneDevice: 'Hang cards with the metals on a string across the room. After each measurement a pupil moves a card to its place, and the class predicts the next pair from the distance.',
      },
      id: {
        goal: 'Siswa menyusun sendiri tangga logam dari tegangan dan memakainya untuk meramalkan.',
        time: '60 menit',
        before: 'Tancapkan paku galvanis dan koin atau kawat tembaga ke jeruk nipis lalu ukur tegangannya. Tanyakan apakah jeruk atau logamnya yang membuat tegangan.',
        during: 'Minta siswa menggambar tangga di kertas berpetak, 1 cm untuk 0,2 V, dengan tembaga sebagai anak tangga tetap. Ramalannya menjadi jarak di kertas.',
        after: 'Di mana letak hidrogen pada tangga jika tembaga di +0,34 V? Logam mana yang akan larut dalam asam encer?',
        answers: [
          'Seng | tembaga +1,100 V, tembaga | perak +0,460 V, seng | perak +1,560 V.',
          'Dengan tembaga di kanan: magnesium 2,71; aluminium 2,00; seng 1,10; besi 0,78; X 0,60; timbal 0,47; perak −0,46 V. Tanda minus berarti logam kiri menerima elektron.',
          'Sekitar 2 V: aluminium | tembaga 2,00 V, magnesium | besi 1,93 V.',
          'Seng | tembaga setelah 10 jam: seng 18,78 g, tembaga 21,19 g. Setelah sisinya ditukar, tetap seng yang menjadi lebih ringan.',
          'X adalah nikel: 0,34 − 0,60 = −0,26 V.',
          'Tembaga di kedua sisi: 0 V, lalu +0,030 V dan +0,059 V.',
          'Coba ini 1: magnesium dan perak, 3,17 V. Coba ini 2: tidak, 21,19 g keduanya; muatan yang lewat sama. Coba ini 3: X dan timbal (0,13 V) atau besi dan X (0,18 V).',
        ],
        listen: '“Elektronnya kembali lewat jembatan garam.” Tanyakan apa yang akan terjadi pada tegangannya, dan apa yang sebenarnya bergerak di jembatan itu.',
        oneDevice: 'Gantung kartu nama logam pada tali di kelas. Setelah tiap pengukuran seorang siswa memindahkan kartu ke tempatnya, dan kelas meramalkan pasangan berikutnya dari jaraknya.',
      },
    },
  },
};
