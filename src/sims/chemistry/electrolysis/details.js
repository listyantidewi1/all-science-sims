// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Measure the gases at both poles and explain the ratio with electrons.',
      'Use charge = current × time to find moles of electrons.',
      'Find how many electrons an ion takes up from the mass of metal deposited.',
    ],
    id: [
      'Mengukur gas di kedua kutub dan menjelaskan perbandingannya dengan elektron.',
      'Memakai muatan = arus × waktu untuk mencari mol elektron.',
      'Mencari berapa elektron yang diterima sebuah ion dari massa logam yang mengendap.',
    ],
  },
  tryThis: {
    en: [
      'Collect about 70 mL of gas at the − pole in two different ways.',
      'How many minutes at 1 A does it take to coat the plate with 1 g of silver?',
      '1 A for 10 minutes: what does the plate gain in copper, in silver and in X?',
    ],
    id: [
      'Kumpulkan sekitar 70 mL gas di kutub − dengan dua cara berbeda.',
      'Berapa menit pada 1 A untuk melapisi pelat dengan 1 g perak?',
      '1 A selama 10 menit: berapa pertambahan massa pelat untuk tembaga, perak, dan X?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'Water does not fall apart into hydrogen and oxygen on its own; the reaction 2 H₂O → 2 H₂ + O₂ needs an energy input. Electrolysis supplies that energy as electricity. Two electrodes dipped in the water are connected to a DC source. At the cathode, the negative electrode, electrons are pushed into the water and reduce it: 2 H₂O + 2 e⁻ → H₂ + 2 OH⁻. At the anode, the positive electrode, electrons are pulled out and water is oxidised: 2 H₂O → O₂ + 4 H⁺ + 4 e⁻. Hydrogen therefore appears at the negative electrode and oxygen at the positive one.',
        'Count the electrons and the famous 2:1 ratio falls out. Four electrons passing through the circuit make two H₂ molecules at the cathode but only one O₂ molecule at the anode, so hydrogen is produced at twice the rate of oxygen, exactly the 2:1 of the formula H₂O. Faraday\'s law makes this quantitative: the amount of substance produced is n = Q ÷ (zF) = It ÷ (zF), where I is the current, t the time, z the number of electrons per molecule (2 for H₂, 4 for O₂) and F = 96 485 C/mol is the charge carried by one mole of electrons. At STP each mole of gas occupies about 22.4 L, so 1 A for 60 s gives 60 C, n(H₂) = 60 ÷ (2 × 96 485) ≈ 3.1 × 10⁻⁴ mol ≈ 7.0 mL, and half as much O₂.',
        'In the simulation you choose the current and the time and read the volume of gas in each tube, as you would in a school lab. The gas pushes the water down. The volumes are given for 0 °C and 1 atm, so that 22.4 L is one mole. In the second experiment the plate at the − pole is coated with metal, because ions such as Cu²⁺ take up electrons there and become atoms. You weigh the plate before and after. Copper ions need two electrons each and silver ions only one, so the same charge deposits twice as many silver atoms as copper atoms. At the + pole, made of graphite, water gives off electrons and oxygen forms.',
        'Several real-world details are left out. Pure water is a very poor conductor, so a real cell adds an electrolyte such as dilute sulfuric acid or sodium sulfate to carry the current. The sim also ignores the voltage needed (at least 1.23 V in theory for water, more in practice), heating of the cell and gas that dissolves in the water. In a real experiment oxygen often comes out a little low for this reason. In metal plating a few electrons may go into other reactions, and the solution slowly runs out of ions; here every electron deposits metal and the solution never gets weaker.',
      ],
      id: [
        'Air tidak terurai sendiri menjadi hidrogen dan oksigen; reaksi 2 H₂O → 2 H₂ + O₂ membutuhkan masukan energi. Elektrolisis menyediakan energi itu dalam bentuk listrik. Dua elektroda yang dicelupkan ke air dihubungkan ke sumber arus searah. Di katoda, elektroda negatif, elektron didorong masuk ke air dan mereduksinya: 2 H₂O + 2 e⁻ → H₂ + 2 OH⁻. Di anoda, elektroda positif, elektron ditarik keluar dan air dioksidasi: 2 H₂O → O₂ + 4 H⁺ + 4 e⁻. Karena itu hidrogen muncul di elektroda negatif dan oksigen di elektroda positif.',
        'Hitung elektronnya, dan rasio 2:1 yang terkenal itu langsung muncul. Empat elektron yang melewati rangkaian menghasilkan dua molekul H₂ di katoda tetapi hanya satu molekul O₂ di anoda, sehingga hidrogen dihasilkan dua kali lebih cepat daripada oksigen, tepat sesuai rumus H₂O. Hukum Faraday membuatnya kuantitatif: jumlah zat yang dihasilkan adalah n = Q ÷ (zF) = It ÷ (zF), dengan I arus, t waktu, z jumlah elektron per molekul (2 untuk H₂, 4 untuk O₂), dan F = 96.485 C/mol adalah muatan satu mol elektron. Pada STP tiap mol gas menempati sekitar 22,4 L, jadi 1 A selama 60 s memberi 60 C, n(H₂) = 60 ÷ (2 × 96.485) ≈ 3,1 × 10⁻⁴ mol ≈ 7,0 mL, dan O₂ setengahnya.',
        'Di simulasi kamu memilih arus dan waktu lalu membaca volume gas di tiap tabung, seperti di lab sekolah. Gas mendorong air ke bawah. Volumenya diberikan untuk 0 °C dan 1 atm, sehingga 22,4 L adalah satu mol. Pada percobaan kedua, pelat di kutub − dilapisi logam, karena ion seperti Cu²⁺ menerima elektron di sana dan menjadi atom. Kamu menimbang pelat sebelum dan sesudahnya. Setiap ion tembaga memerlukan dua elektron dan ion perak hanya satu, sehingga muatan yang sama mengendapkan atom perak dua kali lebih banyak daripada atom tembaga. Di kutub + yang terbuat dari grafit, air melepas elektron dan oksigen terbentuk.',
        'Beberapa hal nyata tidak dimasukkan. Air murni adalah penghantar yang sangat buruk, sehingga sel nyata ditambahi elektrolit seperti asam sulfat encer atau natrium sulfat untuk membawa arus. Simulasi juga mengabaikan tegangan yang dibutuhkan (secara teori minimal 1,23 V untuk air, dalam praktik lebih besar), pemanasan sel, dan gas yang larut dalam air. Karena itu, dalam percobaan sungguhan oksigen sering terukur sedikit lebih rendah. Pada pelapisan logam sebagian kecil elektron bisa terpakai untuk reaksi lain, dan ion dalam larutan perlahan habis; di sini setiap elektron mengendapkan logam dan larutannya tidak pernah menipis.',
      ],
    },
    figure: {
      caption: {
        en: 'Electrons leave the battery into the cathode, where water is reduced to H₂; at the anode water is oxidised to O₂ and electrons return. Every 4 e⁻ give 2 H₂ and 1 O₂, so the hydrogen tube fills twice as fast.',
        id: 'Elektron keluar dari baterai menuju katoda, tempat air direduksi menjadi H₂; di anoda air dioksidasi menjadi O₂ dan elektron kembali. Tiap 4 e⁻ menghasilkan 2 H₂ dan 1 O₂, sehingga tabung hidrogen terisi dua kali lebih cepat.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Electrolysis cell with half-reactions', 'Sel elektrolisis dengan setengah reaksi')}">
  <style>text{font:11px system-ui,sans-serif;fill:currentColor}.b{font-weight:700}.s{font-size:9.5px;opacity:.75}.m{fill:none;stroke:currentColor;stroke-width:1.5;opacity:.6}.w{stroke:currentColor;stroke-width:1.5;fill:none}</style>
  <path d="M40 90 L40 200 L320 200 L320 90" class="m"/>
  <rect x="42" y="120" width="276" height="78" fill="#3b82f6" opacity=".15"/>
  <text x="180" y="190" text-anchor="middle" class="s">${L('water + a little electrolyte', 'air + sedikit elektrolit')}</text>
  <rect x="90" y="70" width="40" height="110" rx="2" class="m"/>
  <rect x="92" y="72" width="36" height="64" fill="#3b82f6" opacity=".55"/>
  <text x="110" y="62" text-anchor="middle" class="b" fill="#3b82f6">H₂  (2 vol)</text>
  <rect x="230" y="70" width="40" height="110" rx="2" class="m"/>
  <rect x="232" y="72" width="36" height="32" fill="#f59e0b" opacity=".6"/>
  <text x="250" y="62" text-anchor="middle" class="b" fill="#f59e0b">O₂  (1 vol)</text>
  <rect x="107" y="150" width="6" height="48" fill="currentColor" opacity=".7"/>
  <rect x="247" y="150" width="6" height="48" fill="currentColor" opacity=".7"/>
  <text x="110" y="214" text-anchor="middle" class="b" fill="#3b82f6">${L('cathode (−)', 'katoda (−)')}</text>
  <text x="250" y="214" text-anchor="middle" class="b" fill="#ef4444">${L('anode (+)', 'anoda (+)')}</text>
  <text x="110" y="228" text-anchor="middle" class="s">2 H₂O + 2 e⁻ → H₂ + 2 OH⁻</text>
  <text x="250" y="228" text-anchor="middle" class="s">2 H₂O → O₂ + 4 H⁺ + 4 e⁻</text>
  <path d="M110 150 L110 24 L160 24" class="w"/>
  <path d="M250 150 L250 24 L200 24" class="w"/>
  <line x1="164" y1="14" x2="164" y2="34" stroke="currentColor" stroke-width="3"/>
  <line x1="172" y1="18" x2="172" y2="30" stroke="currentColor" stroke-width="2"/>
  <line x1="188" y1="14" x2="188" y2="34" stroke="currentColor" stroke-width="3"/>
  <line x1="196" y1="18" x2="196" y2="30" stroke="currentColor" stroke-width="2"/>
  <text x="180" y="10" text-anchor="middle" class="s">${L('DC source', 'sumber DC')}</text>
  <path d="M80 40 L80 110" stroke="#8b5cf6" stroke-width="2" fill="none" marker-end="url(#e)"/>
  <text x="48" y="80" class="s" fill="#8b5cf6">e⁻ ${L('in', 'masuk')}</text>
  <path d="M280 110 L280 40" stroke="#8b5cf6" stroke-width="2" fill="none" marker-end="url(#e)"/>
  <text x="286" y="80" class="s" fill="#8b5cf6">e⁻ ${L('out', 'keluar')}</text>
  <text x="180" y="150" text-anchor="middle" class="s">4 e⁻  →  2 H₂ + 1 O₂</text>
  <text x="180" y="164" text-anchor="middle" class="s">n = I·t ÷ (z·F)</text>
  <defs><marker id="e" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Electrolysis uses electrical energy to force a reaction that would not happen by itself.',
        'Reduction (gain of electrons) happens at the cathode, oxidation (loss of electrons) at the anode; in electrolysis the cathode is the negative electrode.',
        'Faraday\'s law, n = It ÷ (zF), links moles of product to the charge that has passed; doubling current or time doubles the gas.',
        'Hydrogen and oxygen form in a 2:1 mole and volume ratio because making O₂ takes 4 electrons while making H₂ takes 2.',
        'Gas volume at STP is moles × 22.4 L; the collected volume depends on temperature and pressure.',
      ],
      id: [
        'Elektrolisis memakai energi listrik untuk memaksa reaksi yang tidak akan terjadi dengan sendirinya.',
        'Reduksi (penerimaan elektron) terjadi di katoda, oksidasi (pelepasan elektron) di anoda; pada elektrolisis katoda adalah elektroda negatif.',
        'Hukum Faraday, n = It ÷ (zF), menghubungkan mol produk dengan muatan yang telah mengalir; menggandakan arus atau waktu menggandakan gas.',
        'Hidrogen dan oksigen terbentuk dengan perbandingan mol dan volume 2:1 karena membuat O₂ butuh 4 elektron sedangkan H₂ butuh 2.',
        'Volume gas pada STP adalah mol × 22,4 L; volume yang tertampung bergantung pada suhu dan tekanan.',
      ],
    },
    vocabulary: {
      en: [
        ['Electrolysis', 'Breaking a compound apart using an electric current.'],
        ['Cathode', 'The electrode where reduction occurs; in an electrolytic cell it is connected to the negative terminal.'],
        ['Anode', 'The electrode where oxidation occurs; in an electrolytic cell it is connected to the positive terminal.'],
        ['Half-reaction', 'The reduction or oxidation part of a redox reaction, written with the electrons shown.'],
        ['Faraday constant (F)', 'The charge of one mole of electrons, 96 485 C/mol.'],
        ['Charge (Q)', 'Current × time, in coulombs; 1 A flowing for 1 s moves 1 C.'],
        ['Electrolyte', 'A dissolved substance whose ions carry current through the liquid.'],
        ['STP', 'Standard temperature and pressure (0 °C, 1 atm), at which one mole of ideal gas occupies about 22.4 L.'],
      ],
      id: [
        ['Elektrolisis', 'Penguraian senyawa menggunakan arus listrik.'],
        ['Katoda', 'Elektroda tempat reduksi terjadi; pada sel elektrolisis terhubung ke kutub negatif.'],
        ['Anoda', 'Elektroda tempat oksidasi terjadi; pada sel elektrolisis terhubung ke kutub positif.'],
        ['Setengah reaksi', 'Bagian reduksi atau oksidasi dari reaksi redoks, ditulis dengan elektronnya.'],
        ['Tetapan Faraday (F)', 'Muatan satu mol elektron, 96.485 C/mol.'],
        ['Muatan (Q)', 'Arus × waktu, dalam coulomb; arus 1 A selama 1 s memindahkan 1 C.'],
        ['Elektrolit', 'Zat terlarut yang ion-ionnya membawa arus melalui cairan.'],
        ['STP', 'Suhu dan tekanan standar (0 °C, 1 atm), ketika satu mol gas ideal menempati sekitar 22,4 L.'],
      ],
    },
    misconceptions: {
      en: [
        ['Hydrogen forms at the positive electrode because hydrogen ions are positive.', 'Hydrogen forms where water gains electrons, which is the cathode, the negative electrode in electrolysis. Positive ions are attracted to the negative electrode, not the positive one.'],
        ['Electrons flow through the water from one electrode to the other.', 'Electrons travel only through the wires and the electrode surfaces. Inside the liquid the current is carried by ions moving in both directions; that is why pure water, with very few ions, hardly conducts.'],
        ['More voltage means proportionally more gas.', 'The amount of gas depends on the charge that passes, current × time. Voltage is needed to make the current flow, but once it does, Faraday\'s law counts only the electrons.'],
        ['Oxygen bubbles are smaller, so less oxygen is made.', 'Bubble size says nothing about amount. Half as many moles of O₂ form because each O₂ needs 4 electrons while each H₂ needs 2.'],
      ],
      id: [
        ['Hidrogen terbentuk di elektroda positif karena ion hidrogen bermuatan positif.', 'Hidrogen terbentuk di tempat air menerima elektron, yaitu katoda, elektroda negatif pada elektrolisis. Ion positif tertarik ke elektroda negatif, bukan ke yang positif.'],
        ['Elektron mengalir melalui air dari satu elektroda ke elektroda lainnya.', 'Elektron hanya bergerak melalui kawat dan permukaan elektroda. Di dalam cairan arus dibawa oleh ion yang bergerak ke dua arah; itulah sebabnya air murni, yang ionnya sangat sedikit, hampir tidak menghantarkan listrik.'],
        ['Tegangan lebih besar berarti gas lebih banyak secara sebanding.', 'Jumlah gas bergantung pada muatan yang mengalir, arus × waktu. Tegangan diperlukan agar arus mengalir, tetapi setelah mengalir, hukum Faraday hanya menghitung elektronnya.'],
        ['Gelembung oksigen lebih kecil, jadi oksigen yang dibuat lebih sedikit.', 'Ukuran gelembung tidak menunjukkan jumlah. Mol O₂ yang terbentuk memang setengahnya karena tiap O₂ membutuhkan 4 elektron sedangkan tiap H₂ membutuhkan 2.'],
      ],
    },
    realWorld: {
      en: [
        'Industrial electrolysers make "green" hydrogen from water using electricity from wind or solar; the hydrogen can later be burned or used in fuel cells.',
        'On the International Space Station, oxygen for the crew is produced by electrolysing water; the hydrogen is vented or recycled.',
        'Electroplating and copper refining follow the same law: the mass of metal deposited is set by current × time.',
        'The chlor-alkali industry electrolyses brine to make chlorine, hydrogen and sodium hydroxide, three of the most widely used industrial chemicals.',
      ],
      id: [
        'Elektroliser industri membuat hidrogen "hijau" dari air dengan listrik dari angin atau surya; hidrogennya bisa dibakar atau dipakai dalam sel bahan bakar.',
        'Di Stasiun Luar Angkasa Internasional, oksigen untuk awak dihasilkan dengan mengelektrolisis air; hidrogennya dibuang atau didaur ulang.',
        'Penyepuhan dan pemurnian tembaga mengikuti hukum yang sama: massa logam yang mengendap ditentukan oleh arus × waktu.',
        'Industri klor-alkali mengelektrolisis air garam untuk membuat klorin, hidrogen, dan natrium hidroksida, tiga bahan kimia industri yang paling banyak dipakai.',
      ],
    },
    questions: {
      en: [
        { q: 'A cell runs at 2.0 A for 5.0 minutes. How many moles and millilitres (at STP) of H₂ and O₂ are produced?', a: 'Q = 2.0 × 300 = 600 C. n(H₂) = 600 ÷ (2 × 96 485) ≈ 3.11 × 10⁻³ mol ≈ 69.6 mL. n(O₂) = 600 ÷ (4 × 96 485) ≈ 1.55 × 10⁻³ mol ≈ 34.8 mL, half the hydrogen.' },
        { q: 'Why does the hydrogen tube always fill exactly twice as fast as the oxygen tube, whatever current you choose?', a: 'Each H₂ needs 2 electrons and each O₂ needs 4. The same stream of electrons feeds both electrodes, so for every 4 electrons two H₂ and one O₂ form. The current only changes how fast the electrons arrive, not how they are shared.' },
        { q: 'Setup A runs 1.0 A for 120 s; setup B runs 4.0 A for 30 s. Which produces more hydrogen?', a: 'Neither: both pass 120 C of charge, so both make 120 ÷ (2 × 96 485) ≈ 6.2 × 10⁻⁴ mol H₂ (about 13.9 mL). Only the total charge matters. In the lab you can check this with 0.5 A for 20 minutes against 1 A for 10 minutes.' },
      ],
      id: [
        { q: 'Sebuah sel bekerja pada 2,0 A selama 5,0 menit. Berapa mol dan mililiter (pada STP) H₂ dan O₂ yang dihasilkan?', a: 'Q = 2,0 × 300 = 600 C. n(H₂) = 600 ÷ (2 × 96.485) ≈ 3,11 × 10⁻³ mol ≈ 69,6 mL. n(O₂) = 600 ÷ (4 × 96.485) ≈ 1,55 × 10⁻³ mol ≈ 34,8 mL, setengah dari hidrogen.' },
        { q: 'Mengapa tabung hidrogen selalu terisi tepat dua kali lebih cepat daripada tabung oksigen, berapa pun arus yang kamu pilih?', a: 'Tiap H₂ membutuhkan 2 elektron dan tiap O₂ membutuhkan 4. Aliran elektron yang sama memberi makan kedua elektroda, sehingga untuk tiap 4 elektron terbentuk dua H₂ dan satu O₂. Arus hanya mengubah seberapa cepat elektron tiba, bukan cara pembagiannya.' },
        { q: 'Pengaturan A menjalankan 1,0 A selama 120 s; pengaturan B menjalankan 4,0 A selama 30 s. Mana yang menghasilkan hidrogen lebih banyak?', a: 'Tidak ada yang lebih banyak: keduanya mengalirkan muatan 120 C, sehingga keduanya membuat 120 ÷ (2 × 96.485) ≈ 6,2 × 10⁻⁴ mol H₂ (sekitar 13,9 mL). Hanya muatan total yang menentukan. Di lab kamu bisa memeriksanya dengan 0,5 A selama 20 menit dibandingkan 1 A selama 10 menit.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Split water with 1 A for 30 minutes. Which gas is there more of, and where?', options: [
          { text: 'Oxygen, at the + pole', why: 'Read both tubes again: 104.5 mL at +.' },
          { text: 'Hydrogen, at the − pole', why: 'Yes. 209.1 mL, twice as much as the oxygen.', right: true },
          { text: 'Hydrogen, at the + pole', why: 'Test the gas at + with the burning stick.' },
        ] },
        { q: 'Coat the plate with X at 1 A for 30 minutes. Which metal is it?', options: [
          { text: 'Tin', why: 'Yes. 1800 C are 0.0187 mol of electrons, so 0.0093 mol of tin: 1.11 g.', right: true },
          { text: 'Nickel', why: 'Nickel would add only 0.55 g.' },
          { text: 'Lead', why: 'Lead would add 1.93 g.' },
        ] },
        { q: 'A factory makes aluminium from Al³⁺ ions with electricity. How many moles of electrons does it need for 27 g (1 mol) of aluminium?', options: [
          { text: '1 mol', why: 'That is enough for an ion with one charge, such as Ag⁺.' },
          { text: '27 mol', why: '27 is the mass of one mole in grams, not a number of electrons.' },
          { text: '3 mol', why: 'Yes. Each ion must take up three electrons, which is why aluminium needs so much electricity.', right: true },
        ] },
      ],
      id: [
        { q: 'Uraikan air dengan 1 A selama 30 menit. Gas mana yang lebih banyak, dan di mana?', options: [
          { text: 'Oksigen, di kutub +', why: 'Baca lagi kedua tabung: 104,5 mL di +.' },
          { text: 'Hidrogen, di kutub −', why: 'Benar. 209,1 mL, dua kali lebih banyak daripada oksigen.', right: true },
          { text: 'Hidrogen, di kutub +', why: 'Uji gas di + dengan lidi menyala.' },
        ] },
        { q: 'Lapisi pelat dengan X pada 1 A selama 30 menit. Logam apakah itu?', options: [
          { text: 'Timah', why: 'Benar. 1800 C adalah 0,0187 mol elektron, jadi 0,0093 mol timah: 1,11 g.', right: true },
          { text: 'Nikel', why: 'Nikel hanya akan menambah 0,55 g.' },
          { text: 'Timbal', why: 'Timbal akan menambah 1,93 g.' },
        ] },
        { q: 'Pabrik membuat aluminium dari ion Al³⁺ dengan listrik. Berapa mol elektron yang diperlukan untuk 27 g (1 mol) aluminium?', options: [
          { text: '1 mol', why: 'Itu cukup untuk ion bermuatan satu, seperti Ag⁺.' },
          { text: '27 mol', why: '27 adalah massa satu mol dalam gram, bukan jumlah elektron.' },
          { text: '3 mol', why: 'Benar. Setiap ion harus menerima tiga elektron, karena itu pembuatan aluminium memerlukan banyak listrik.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils count electrons with a clock and an ammeter.',
        time: '60 minutes',
        before: 'Hold two pencils, sharpened at both ends and joined to a 9 V battery, in water with a little Epsom salt or sodium sulfate. Do not use table salt, because it can give off poisonous chlorine. Where are there more bubbles?',
        during: 'The usual slip is time in minutes. Let pupils say aloud what one ampere means: one coulomb each second.',
        after: 'Compare electrons for each molecule or atom: H₂ 2, O₂ 4, Cu 2, Ag 1. Where do these numbers appear in the half-reactions?',
        answers: [
          '0.5 A for 10 minutes: 34.8 mL at − and 17.4 mL at +. The gas at − pops (hydrogen), the gas at + makes the flame grow (oxygen).',
          '0.5 A for 20 minutes and 1 A for 10 minutes both give 69.7 and 34.8 mL: the charge is 600 C in both.',
          '600 C are 0.00622 mol of electrons. At −: 0.00311 mol of gas, 2 electrons each. At +: 0.00155 mol, 4 electrons each.',
          '1 A for 30 minutes: 0.593 g of copper (2 electrons for each atom), 2.012 g of silver (1 electron).',
          'X: 1.107 g, tin.',
          'Try this 1: for example 0.5 A for 20 minutes, 1 A for 10 minutes or 0.4 A for 25 minutes. Try this 2: 15 minutes (1.006 g). Try this 3: 0.198 g, 0.671 g and 0.369 g.',
        ],
        listen: '“Oxygen is heavier, so there is less of it.” Ask how many electrons one O₂ molecule needs.',
        oneDevice: 'Groups bid on the volume before the film ends. Whoever is within 1 mL chooses the next current and time.',
      },
      id: {
        goal: 'Siswa menghitung elektron dengan jam dan amperemeter.',
        time: '60 menit',
        before: 'Celupkan dua pensil yang diraut di kedua ujungnya dan dihubungkan ke baterai 9 V ke dalam air dengan sedikit garam Inggris atau natrium sulfat. Jangan pakai garam dapur, karena bisa menghasilkan klorin yang beracun. Di mana gelembungnya lebih banyak?',
        during: 'Kesalahan yang biasa adalah waktu dalam menit. Minta siswa mengucapkan arti satu ampere: satu coulomb setiap detik.',
        after: 'Bandingkan elektron untuk tiap molekul atau atom: H₂ 2, O₂ 4, Cu 2, Ag 1. Di mana angka ini muncul dalam setengah reaksinya?',
        answers: [
          '0,5 A selama 10 menit: 34,8 mL di − dan 17,4 mL di +. Gas di − meletup (hidrogen), gas di + membesarkan nyala (oksigen).',
          '0,5 A selama 20 menit dan 1 A selama 10 menit sama-sama memberi 69,7 dan 34,8 mL: muatannya sama, 600 C.',
          '600 C adalah 0,00622 mol elektron. Di −: 0,00311 mol gas, masing-masing 2 elektron. Di +: 0,00155 mol, masing-masing 4 elektron.',
          '1 A selama 30 menit: 0,593 g tembaga (2 elektron untuk tiap atom), 2,012 g perak (1 elektron).',
          'X: 1,107 g, timah.',
          'Coba ini 1: misalnya 0,5 A selama 20 menit, 1 A selama 10 menit, atau 0,4 A selama 25 menit. Coba ini 2: 15 menit (1,006 g). Coba ini 3: 0,198 g; 0,671 g; dan 0,369 g.',
        ],
        listen: '“Oksigen lebih berat, jadi jumlahnya lebih sedikit.” Tanyakan berapa elektron yang diperlukan satu molekul O₂.',
        oneDevice: 'Setiap kelompok menebak volumenya sebelum film selesai. Yang meleset kurang dari 1 mL memilih arus dan waktu berikutnya.',
      },
    },
  },
};
