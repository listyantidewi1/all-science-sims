// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Find total resistance and total current in series and parallel circuits using Ohm\'s law.',
      'Compare how voltage, current, and power are shared among bulbs in series versus parallel.',
      'Explain what happens to the rest of a circuit when one switch is opened.',
    ],
    id: [
      'Menentukan hambatan total dan arus total pada rangkaian seri dan paralel dengan hukum Ohm.',
      'Membandingkan pembagian tegangan, arus, dan daya pada tiap bohlam dalam rangkaian seri dan paralel.',
      'Menjelaskan apa yang terjadi pada bagian lain rangkaian ketika satu sakelar dibuka.',
    ],
  },
  tryThis: {
    en: [
      'Set all three bulbs to 20 Ω and the battery to 12 V in Series mode. Note each bulb\'s voltage and power, then open Switch 2. Next, close Switch 2, switch to Parallel mode, and open Switch 2 again. What changes in each circuit?',
      'Set V = 12 V with R₁ = 10 Ω, R₂ = 20 Ω, and R₃ = 30 Ω. Which bulb receives the most power in Series mode, and which one receives the most power in Parallel mode? Why does the order flip?',
      'With V = 12 V and all three switches closed, design a circuit whose total current is 400 mA and where Bulb 1 has twice the voltage of Bulb 2. Then design a Parallel circuit at 12 V with all switches closed whose total resistance is 10 Ω. What resistances did you choose?',
    ],
    id: [
      'Atur ketiga bohlam menjadi 20 Ω dan baterai 12 V pada mode Seri. Perhatikan tegangan dan daya tiap bohlam, lalu buka Sakelar 2. Setelah itu tutup Sakelar 2, pindah ke mode Paralel, dan buka Sakelar 2 lagi. Apa yang berubah pada masing-masing rangkaian?',
      'Atur V = 12 V dengan R₁ = 10 Ω, R₂ = 20 Ω, dan R₃ = 30 Ω. Bohlam mana yang menerima daya paling besar pada mode Seri, dan mana yang menerima daya paling besar pada mode Paralel? Mengapa urutannya terbalik?',
      'Dengan V = 12 V dan semua sakelar tertutup, rancang rangkaian dengan arus total 400 mA dan tegangan Bohlam 1 dua kali tegangan Bohlam 2. Lalu rancang rangkaian Paralel pada 12 V dengan semua sakelar tertutup yang hambatan totalnya 10 Ω. Berapa hambatan yang kamu pilih?',
    ],
  },

  // "Learn" section: the physics behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'An electric circuit is a closed loop that lets electric charge flow from one terminal of a battery, through components such as light bulbs, and back to the other terminal. The battery supplies voltage (V), an electrical push measured in volts. Current (I) is the rate at which charge flows past a point, measured in amperes (A) or milliamperes (1 A = 1,000 mA). Each bulb has resistance (R) in ohms (Ω), which measures how strongly it opposes current. Ohm\'s law connects all three: I = V / R.',
        'In a series circuit the bulbs stand one after another on a single path. The same current passes through every bulb, so the resistances simply add up: R_total = R₁ + R₂ + R₃. The battery voltage is shared out in proportion to resistance (V_i = I·R_i). Because the current is the same everywhere, the bulb with the largest resistance gets the biggest share of voltage and the most power (P = I²·R), making it the brightest. Opening any switch breaks the only loop: resistance becomes infinite (open circuit), current drops to zero, and every bulb goes dark.',
        'In a parallel circuit each bulb sits on its own branch directly across the battery, so every active bulb receives the full battery voltage V. Each branch draws I_i = V / R_i independently, and the total current from the battery is the sum of the branch currents. Adding parallel paths lowers the combined resistance: 1 / R_total = 1 / R₁ + 1 / R₂ + 1 / R₃. Because every branch has the same voltage, the bulb with the smallest resistance draws the largest current and receives the most power (P = V² / R). Opening one branch switch affects only that branch; the other branches keep their voltage, current, and power.',
        'In this simulation you can switch between series and parallel, set battery voltage from 1 to 24 V and each bulb\'s resistance from 1 to 100 Ω, and open or close any switch directly on the diagram or with the buttons. The numbers below the diagram list total resistance, total current, total power, and each bulb\'s voltage, current, and power. The model makes deliberate simplifications: the battery is ideal with zero internal resistance, the wires have zero resistance, and each bulb behaves as a fixed resistor (whereas a real tungsten filament\'s resistance rises several times as it heats up). The drawn glow uses a compressed visual scale so both dim and bright bulbs remain visible; always use the power values in watts for exact comparisons.',
      ],
      id: [
        'Rangkaian listrik adalah lintasan tertutup yang memungkinkan muatan listrik mengalir dari satu kutub baterai, melewati komponen seperti bohlam, dan kembali ke kutub lainnya. Baterai memberikan tegangan (V), yaitu dorongan listrik yang diukur dalam volt. Arus (I) adalah laju aliran muatan yang melewati suatu titik, diukur dalam ampere (A) atau miliampere (1 A = 1.000 mA). Setiap bohlam memiliki hambatan (R) dalam ohm (Ω) yang menyatakan seberapa kuat ia menghambat arus. Hukum Ohm menghubungkan ketiganya: I = V / R.',
        'Pada rangkaian seri, bohlam-bohlam tersusun berurutan pada satu lintasan. Arus yang sama mengalir melewati setiap bohlam, sehingga hambatannya langsung dijumlahkan: R_total = R₁ + R₂ + R₃. Tegangan baterai terbagi sebanding dengan hambatan tiap bohlam (V_i = I·R_i). Karena arusnya sama di seluruh lintasan, bohlam dengan hambatan terbesar mendapat bagian tegangan terbesar dan daya terbesar (P = I²·R), sehingga menyala paling terang. Membuka satu sakelar saja memutus satu-satunya lintasan: hambatan menjadi tak hingga (rangkaian terbuka), arus turun ke nol, dan semua bohlam padam.',
        'Pada rangkaian paralel, setiap bohlam memiliki cabang sendiri yang terhubung langsung ke kutub baterai, sehingga tiap bohlam yang aktif mendapat tegangan baterai penuh V. Masing-masing cabang menarik arus I_i = V / R_i secara mandiri, dan arus total dari baterai adalah jumlah arus semua cabang. Menambah cabang paralel menurunkan hambatan gabungan: 1 / R_total = 1 / R₁ + 1 / R₂ + 1 / R₃. Karena setiap cabang mendapat tegangan yang sama, bohlam dengan hambatan terkecil menarik arus terbesar dan menerima daya terbesar (P = V² / R). Membuka sakelar pada satu cabang hanya memadamkan cabang itu; cabang lain tidak berubah.',
        'Di simulasi ini kamu bisa memilih seri atau paralel, mengatur tegangan baterai dari 1 sampai 24 V serta hambatan tiap bohlam dari 1 sampai 100 Ω, dan membuka atau menutup sakelar langsung pada gambar maupun lewat tombol. Angka di bawah gambar menampilkan hambatan total, arus total, daya total, serta tegangan, arus, dan daya tiap bohlam. Modelnya sengaja disederhanakan: baterai ideal tanpa hambatan dalam, kabel tanpa hambatan, dan tiap bohlam dianggap resistor tetap (padahal hambatan filamen tungsten sungguhan naik beberapa kali lipat saat memanas). Cahaya bohlam digambar dengan skala visual terkompresi agar bohlam redup maupun terang tetap terlihat; gunakan nilai daya dalam watt untuk perbandingan yang tepat.',
      ],
    },
    figure: {
      caption: {
        en: 'Series (left): one loop, so the same current I passes through every bulb while voltage is divided among them. Parallel (right): separate branches across the battery, so every bulb gets the full voltage V while current splits between branches.',
        id: 'Seri (kiri): satu lintasan, sehingga arus I yang sama melewati setiap bohlam sementara tegangan terbagi di antara mereka. Paralel (kanan): cabang terpisah langsung ke baterai, sehingga tiap bohlam mendapat tegangan penuh V sementara arus terbagi ke setiap cabang.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 380 264" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Comparison diagram of series and parallel circuits with three bulbs', 'Diagram perbandingan rangkaian seri dan paralel dengan tiga bohlam')}">
  <style>
    text{font:11px system-ui,sans-serif;fill:currentColor;text-anchor:middle}
    .h{font-size:13px;font-weight:700}
    .s{font-size:10.5px;opacity:.88}
    .w{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
    .b{fill:none;stroke:#f59e0b;stroke-width:2}
    .cur{stroke:#2563eb;fill:none;stroke-width:2}
    .curt{fill:#2563eb;font-size:10.5px;font-weight:600}
    @media (prefers-color-scheme:dark){.cur{stroke:#60a5fa}.curt{fill:#60a5fa}}
  </style>
  <defs>
    <marker id="arr" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
      <path d="M0 0 L7 3.5 L0 7 Z" fill="context-stroke"/>
    </marker>
  </defs>

  <line x1="190" y1="14" x2="190" y2="250" stroke="currentColor" stroke-opacity=".22" stroke-dasharray="4 3"/>

  <text x="97" y="22" class="h">${L('Series', 'Seri')}</text>
  <path d="M34 93 V62 H54 M74 62 H90 M110 62 H126 M146 62 H166 V136 H34 V105" class="w"/>
  <line x1="23" y1="93" x2="45" y2="93" stroke="currentColor" stroke-width="2"/>
  <line x1="28" y1="103" x2="40" y2="103" stroke="currentColor" stroke-width="4.2"/>
  <text x="17" y="92" class="s">+</text>
  <text x="17" y="110" class="s">−</text>
  <circle cx="64" cy="62" r="10" class="b"/><path d="M58 56 L70 68 M70 56 L58 68" class="b"/>
  <circle cx="100" cy="62" r="10" class="b"/><path d="M94 56 L106 68 M106 56 L94 68" class="b"/>
  <circle cx="136" cy="62" r="10" class="b"/><path d="M130 56 L142 68 M142 56 L130 68" class="b"/>
  <text x="64" y="45" class="s">V₁</text>
  <text x="100" y="45" class="s">V₂</text>
  <text x="136" y="45" class="s">V₃</text>
  <line x1="136" y1="136" x2="72" y2="136" class="cur" marker-end="url(#arr)"/>
  <text x="97" y="156" class="curt">${L('Same I everywhere', 'Arus I sama di mana-mana')}</text>
  <text x="97" y="186" class="s">R_total = R₁ + R₂ + R₃</text>
  <text x="97" y="205" class="s">V = V₁ + V₂ + V₃</text>
  <text x="97" y="224" class="s">${L('One path only', 'Hanya satu lintasan')}</text>
  <text x="97" y="243" class="s">${L('1 gap → all dark', '1 celah → semua padam')}</text>

  <text x="283" y="22" class="h">${L('Parallel', 'Paralel')}</text>
  <path d="M220 93 V62 H350 M220 105 V136 H350" class="w"/>
  <path d="M262 62 V89 M262 109 V136 M306 62 V89 M306 109 V136 M350 62 V89 M350 109 V136" class="w"/>
  <line x1="209" y1="93" x2="231" y2="93" stroke="currentColor" stroke-width="2"/>
  <line x1="214" y1="103" x2="226" y2="103" stroke="currentColor" stroke-width="4.2"/>
  <text x="203" y="92" class="s">+</text>
  <text x="203" y="110" class="s">−</text>
  <circle cx="262" cy="99" r="10" class="b"/><path d="M256 93 L268 105 M268 93 L256 105" class="b"/>
  <circle cx="306" cy="99" r="10" class="b"/><path d="M300 93 L312 105 M312 93 L300 105" class="b"/>
  <circle cx="350" cy="99" r="10" class="b"/><path d="M344 93 L356 105 M356 93 L344 105" class="b"/>
  <line x1="248" y1="70" x2="248" y2="87" class="cur" marker-end="url(#arr)"/>
  <line x1="292" y1="70" x2="292" y2="87" class="cur" marker-end="url(#arr)"/>
  <line x1="336" y1="70" x2="336" y2="87" class="cur" marker-end="url(#arr)"/>
  <text x="262" y="51" class="curt">I₁</text>
  <text x="306" y="51" class="curt">I₂</text>
  <text x="350" y="51" class="curt">I₃</text>
  <text x="283" y="156" class="curt">${L('I splits: I = I₁ + I₂ + I₃', 'Arus terbagi: I = I₁ + I₂ + I₃')}</text>
  <text x="283" y="186" class="s">1/R_t = 1/R₁ + 1/R₂ + 1/R₃</text>
  <text x="283" y="205" class="s">${L('Each branch gets full V', 'Tiap cabang dapat V penuh')}</text>
  <text x="283" y="224" class="s">${L('Separate branches', 'Cabang terpisah')}</text>
  <text x="283" y="243" class="s">${L('1 gap → others stay on', '1 celah → lainnya tetap')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Ohm\'s law, I = V / R, links the current through a component to the voltage across it and its resistance.',
        'In series there is one loop: the same current flows through every bulb, bulb voltages add up to the battery voltage, and resistances add.',
        'In parallel each active branch receives the full battery voltage, branch currents add up to the total current, and the combined resistance is smaller than any single branch.',
        'Bulb brightness follows electrical power: P = V·I = I²·R = V² / R, so the largest-resistance bulb is brightest in series while the smallest-resistance bulb is brightest in parallel.',
        'Opening a switch in series breaks the only loop and stops all current; opening a switch in parallel stops only that branch.',
      ],
      id: [
        'Hukum Ohm, I = V / R, menghubungkan arus yang melewati suatu komponen dengan tegangan padanya dan hambatannya.',
        'Pada rangkaian seri hanya ada satu lintasan: arus yang sama mengalir melalui setiap bohlam, tegangan tiap bohlam berjumlah sama dengan tegangan baterai, dan hambatan dijumlahkan.',
        'Pada rangkaian paralel setiap cabang aktif mendapat tegangan baterai penuh, arus tiap cabang berjumlah sama dengan arus total, dan hambatan gabungan lebih kecil daripada cabang mana pun.',
        'Terang bohlam mengikuti daya listrik: P = V·I = I²·R = V² / R, jadi bohlam berhambatan terbesar paling terang pada seri, sedangkan bohlam berhambatan terkecil paling terang pada paralel.',
        'Membuka sakelar pada rangkaian seri memutus satu-satunya lintasan dan menghentikan semua arus; membuka sakelar pada rangkaian paralel hanya menghentikan cabang itu saja.',
      ],
    },
    vocabulary: {
      en: [
        ['Voltage (V)', 'The electrical push between two points, measured in volts (V); the battery sets the total voltage available.'],
        ['Current (I)', 'The rate of flow of electric charge, measured in amperes (A); the sim shows milliamperes (1 A = 1,000 mA).'],
        ['Resistance (R)', 'How strongly a component opposes current, measured in ohms (Ω); higher R means less current for the same voltage.'],
        ['Ohm\'s law', 'V = I·R (or I = V / R): voltage across a resistor equals current multiplied by resistance.'],
        ['Series circuit', 'Components connected end to end along one loop so the same current passes through each one.'],
        ['Parallel circuit', 'Components connected side by side across the same two nodes so each branch receives the same voltage.'],
        ['Power (P)', 'The rate at which a bulb converts electrical energy into light and heat, measured in watts (W): P = V·I.'],
        ['Open circuit', 'A broken path with infinite resistance where no current can flow.'],
      ],
      id: [
        ['Tegangan (V)', 'Dorongan listrik antara dua titik, diukur dalam volt (V); baterai menentukan tegangan total yang tersedia.'],
        ['Arus (I)', 'Laju aliran muatan listrik, diukur dalam ampere (A); simulasi menampilkan miliampere (1 A = 1.000 mA).'],
        ['Hambatan (R)', 'Seberapa kuat suatu komponen melawan arus, diukur dalam ohm (Ω); R lebih besar berarti arus lebih kecil pada tegangan sama.'],
        ['Hukum Ohm', 'V = I·R (atau I = V / R): tegangan pada hambatan sama dengan arus dikali hambatan.'],
        ['Rangkaian seri', 'Komponen yang disambung berurutan dalam satu lintasan sehingga arus yang sama melewati setiap komponen.'],
        ['Rangkaian paralel', 'Komponen yang disambung berdampingan di antara dua titik yang sama sehingga tiap cabang mendapat tegangan sama.'],
        ['Daya (P)', 'Laju bohlam mengubah energi listrik menjadi cahaya dan panas, diukur dalam watt (W): P = V·I.'],
        ['Rangkaian terbuka', 'Lintasan yang terputus dengan hambatan tak hingga sehingga arus tidak dapat mengalir.'],
      ],
    },
    misconceptions: {
      en: [
        ['Current gets used up as it passes through each bulb, so the last bulb in series is dimmest.', 'Current is the same at every point in a series loop; electric charge is not consumed. Bulbs convert energy, which shows up as a voltage drop across each bulb.'],
        ['A battery always supplies the same current.', 'A battery sets the voltage; the circuit\'s total resistance decides the current. At 12 V, the default 10, 20, and 30 Ω bulbs draw 200.0 mA in series but 2,200.0 mA in parallel.'],
        ['Adding more bulbs always increases total resistance.', 'In series yes, because current must push through one more obstacle. In parallel each new branch opens another path for current, so total resistance decreases and total current rises.'],
        ['The bulb with the largest resistance is always the dimmest.', 'In parallel it is, because all bulbs share V and P = V² / R. In series all bulbs share I, so P = I²·R makes the largest-resistance bulb the brightest.'],
      ],
      id: [
        ['Arus habis terpakai saat melewati tiap bohlam, jadi bohlam terakhir pada seri paling redup.', 'Arus sama di setiap titik pada rangkaian seri; muatan listrik tidak habis. Bohlam mengubah energi, yang tampak sebagai penurunan tegangan pada masing-masing bohlam.'],
        ['Baterai selalu mengeluarkan arus yang sama.', 'Baterai menetapkan tegangan; hambatan total rangkaianlah yang menentukan arus. Pada 12 V, bohlam bawaan 10, 20, dan 30 Ω menarik 200,0 mA dalam seri tetapi 2.200,0 mA dalam paralel.'],
        ['Menambah bohlam selalu menaikkan hambatan total.', 'Pada seri benar, karena arus harus melewati satu rintangan lagi. Pada paralel setiap cabang baru membuka jalur tambahan bagi arus, sehingga hambatan total turun dan arus total naik.'],
        ['Bohlam dengan hambatan terbesar selalu paling redup.', 'Pada paralel memang benar, karena semua bohlam mendapat V yang sama dan P = V² / R. Pada seri semua bohlam dialiri I yang sama, sehingga P = I²·R membuat bohlam berhambatan terbesar justru paling terang.'],
      ],
    },
    realWorld: {
      en: [
        'Old-style fairy lights were wired in series, so one burnt-out filament opened the whole string; modern strings use parallel sections or bulbs with built-in bypass shunts.',
        'Household wall outlets are wired in parallel so every appliance gets the same mains voltage (230 V or 120 V) and switching one off does not switch off the rest.',
        'Car headlights are wired in parallel so one failing bulb does not darken the other, while the protective fuse sits in series so it can cut the circuit if current gets too high.',
        'Electric-vehicle and laptop battery packs combine cells in series to raise voltage and in parallel to supply higher current and store more charge.',
      ],
      id: [
        'Lampu hias model lama dirangkai seri, sehingga satu filamen putus memadamkan seluruh untaian; untaian modern memakai bagian-bagian paralel atau bohlam dengan jalur pintas di dalamnya.',
        'Stopkontak rumah dirangkai paralel agar setiap peralatan mendapat tegangan listrik 220 V yang sama dan mematikan satu alat tidak memadamkan alat lainnya.',
        'Lampu depan mobil dirangkai paralel supaya satu lampu yang mati tidak memadamkan lampu lainnya, sedangkan sekring pelindung dipasang seri agar bisa memutus rangkaian saat arus terlalu besar.',
        'Baterai mobil listrik dan laptop menggabungkan sel secara seri untuk menaikkan tegangan dan secara paralel untuk mengalirkan arus lebih besar serta menyimpan muatan lebih banyak.',
      ],
    },
    questions: {
      en: [
        { q: 'With the default series circuit (12 V; 10, 20, and 30 Ω), what current flows and what voltage does each bulb receive?', a: 'R_total = 10 + 20 + 30 = 60.00 Ω, so I = 12 / 60 = 0.200 A = 200.0 mA. The bulb voltages are V = I·R: 2.00 V, 4.00 V, and 6.00 V, which add up to 12.00 V. The 30 Ω bulb takes the most voltage and the most power (1.200 W).' },
        { q: 'Switch those same three bulbs to parallel on 12 V. Which bulb has the highest power now, and what is the total current?', a: 'Each bulb gets 12.00 V directly, so branch currents are 1,200.0 mA, 600.0 mA, and 400.0 mA, for a total of 2,200.0 mA (R_total = 5.45 Ω). The 10 Ω bulb draws the largest current and converts 14.40 W, so it is the brightest — reversing the series order.' },
        { q: 'Why does opening Switch 2 darken all three bulbs in series, while in parallel Bulbs 1 and 3 stay lit?', a: 'In series there is only one path around the loop, so an open switch stops current everywhere. In parallel each bulb has its own complete loop to the battery, so opening branch 2 leaves branches 1 and 3 unaffected.' },
      ],
      id: [
        { q: 'Pada rangkaian seri bawaan (12 V; 10, 20, dan 30 Ω), berapa arus yang mengalir dan berapa tegangan tiap bohlam?', a: 'R_total = 10 + 20 + 30 = 60,00 Ω, sehingga I = 12 / 60 = 0,200 A = 200,0 mA. Tegangan tiap bohlam V = I·R: 2,00 V, 4,00 V, dan 6,00 V, yang berjumlah 12,00 V. Bohlam 30 Ω mendapat tegangan terbesar dan daya terbesar (1,200 W).' },
        { q: 'Ubah ketiga bohlam yang sama menjadi paralel pada 12 V. Bohlam mana yang berdaya terbesar sekarang, dan berapa arus totalnya?', a: 'Setiap bohlam langsung mendapat 12,00 V, sehingga arus tiap cabang 1.200,0 mA, 600,0 mA, dan 400,0 mA, dengan total 2.200,0 mA (R_total = 5,45 Ω). Bohlam 10 Ω menarik arus terbesar dan menghasilkan daya 14,40 W, sehingga paling terang — kebalikan dari rangkaian seri.' },
        { q: 'Mengapa membuka Sakelar 2 memadamkan ketiga bohlam pada seri, sedangkan pada paralel Bohlam 1 dan 3 tetap menyala?', a: 'Pada seri hanya ada satu lintasan mengelilingi rangkaian, jadi satu sakelar terbuka menghentikan arus di semua tempat. Pada paralel setiap bohlam punya lintasan lengkap sendiri ke baterai, sehingga membuka cabang 2 tidak memengaruhi cabang 1 dan 3.' },
      ],
    },
    quiz: {
      en: [
        {
          q: 'Keep the default bulbs (10 Ω, 20 Ω, and 30 Ω) on a 12 V battery, and switch the sim to Parallel mode. What are R_total and I_total?',
          options: [
            { text: 'R_total = 60.00 Ω and I_total = 200.0 mA', why: 'Those are the Series values, where resistances add up. Switch the configuration to Parallel and read the values below the circuit.' },
            { text: 'R_total = 20.00 Ω and I_total = 600.0 mA', why: '20 Ω is the average of the three resistances, not the parallel combination. Parallel resistance is always smaller than the smallest branch (10 Ω).' },
            { text: 'R_total = 5.45 Ω and I_total = 2,200.0 mA', why: 'Right. 1/R_total = 1/10 + 1/20 + 1/30 = 11/60, so R_total ≈ 5.45 Ω. The three branch currents (1,200 + 600 + 400 mA) add up to 2,200.0 mA.', right: true },
            { text: 'R_total = 5.45 Ω and I_total = 200.0 mA', why: 'The battery keeps voltage fixed at 12 V, not current. When R_total drops eleven-fold, Ohm\'s law (I = V / R_total) makes total current eleven times larger.' },
          ],
        },
        {
          q: 'A 10 Ω bulb and a 30 Ω bulb are connected in series to the same battery. Which bulb converts more power (and is brighter)?',
          options: [
            { text: 'The 10 Ω bulb, because lower resistance always lets more current pass.', why: 'That holds in parallel, where each bulb has its own branch. In series there is only one path, so both bulbs carry the exact same current.' },
            { text: 'The 30 Ω bulb, because both share the same current and P = I²·R.', why: 'Right. With equal current I, the larger resistance takes a larger voltage drop (V = I·R) and therefore receives more power (P = I²·R).', right: true },
            { text: 'Both have the same power, because the same current goes through both.', why: 'Power depends on both voltage and current (P = V·I). The 30 Ω bulb has three times the voltage drop of the 10 Ω bulb, so it converts three times as much power.' },
          ],
        },
        {
          q: 'In Parallel mode with V = 12 V and R = 10, 20, 30 Ω, open Switch 2 (the 20 Ω branch). What happens to Bulb 1 and to the total current?',
          options: [
            { text: 'Bulb 1 stays at 1,200.0 mA (14.40 W), while I_total drops from 2,200.0 mA to 1,600.0 mA.', why: 'Right. Bulb 1 still sits directly across 12 V, so its current does not change. Removing the 600 mA branch reduces total current by 600 mA.', right: true },
            { text: 'Bulb 1 gets brighter because the 600 mA from Bulb 2 is rerouted into Bulb 1.', why: 'An ideal battery holds voltage constant at 12 V, not total current. Branch 1 still draws V / R₁ = 12 / 10 = 1.2 A.' },
            { text: 'All three bulbs go dark because one switch in the circuit is now open.', why: 'That happens in series. In parallel, branches 1 and 3 still form complete closed loops with the battery.' },
            { text: 'Bulb 1 stays unchanged, and I_total stays at 2,200.0 mA.', why: 'Total current equals the sum of the active branch currents: 1,200 + 0 + 400 = 1,600.0 mA.' },
          ],
        },
        {
          q: 'At home, a lamp, a fan, and a toaster are plugged into wall outlets wired in parallel on the same 220 V line. What happens to the total resistance and total current on that line when you switch the toaster on too?',
          options: [
            { text: 'Total resistance increases, so the total current decreases.', why: 'Adding a device raises resistance only in series. Turning on another parallel appliance adds another path for current.' },
            { text: 'Total resistance stays the same, and the lamp dims to share current with the toaster.', why: 'Each wall outlet gets the full 220 V directly, so the lamp keeps its own current while the toaster draws extra current from the main line.' },
            { text: 'Total resistance decreases, and the total current on the main line increases.', why: 'Right. Each additional parallel branch lowers R_total and raises I_total — which is why running too many high-power appliances on one circuit can trip the breaker.', right: true },
          ],
        },
      ],
      id: [
        {
          q: 'Pertahankan bohlam bawaan (10 Ω, 20 Ω, dan 30 Ω) pada baterai 12 V, lalu ubah simulasi ke mode Paralel. Berapakah R_total dan I_total?',
          options: [
            { text: 'R_total = 60,00 Ω dan I_total = 200,0 mA', why: 'Itu adalah nilai untuk mode Seri, saat hambatan langsung dijumlahkan. Ubah susunan ke Paralel dan baca lagi angka di bawah gambar.' },
            { text: 'R_total = 20,00 Ω dan I_total = 600,0 mA', why: '20 Ω adalah rata-rata ketiga hambatan, bukan hambatan paralel. Hambatan paralel selalu lebih kecil daripada cabang terkecil (10 Ω).' },
            { text: 'R_total = 5,45 Ω dan I_total = 2.200,0 mA', why: 'Benar. 1/R_total = 1/10 + 1/20 + 1/30 = 11/60, jadi R_total ≈ 5,45 Ω. Arus ketiga cabang (1.200 + 600 + 400 mA) berjumlah 2.200,0 mA.', right: true },
            { text: 'R_total = 5,45 Ω dan I_total = 200,0 mA', why: 'Baterai menjaga tegangan tetap 12 V, bukan arus. Ketika R_total turun sebelas kali lipat, hukum Ohm (I = V / R_total) membuat arus total sebelas kali lebih besar.' },
          ],
        },
        {
          q: 'Sebuah bohlam 10 Ω dan sebuah bohlam 30 Ω dihubungkan secara seri ke baterai yang sama. Bohlam mana yang mengubah daya lebih besar (dan lebih terang)?',
          options: [
            { text: 'Bohlam 10 Ω, karena hambatan lebih kecil selalu meloloskan arus lebih besar.', why: 'Itu berlaku pada paralel, saat setiap bohlam memiliki cabang sendiri. Pada seri hanya ada satu lintasan, jadi kedua bohlam dialiri arus yang sama persis.' },
            { text: 'Bohlam 30 Ω, karena keduanya dialiri arus yang sama dan P = I²·R.', why: 'Benar. Dengan arus I yang sama, hambatan yang lebih besar mendapat penurunan tegangan lebih besar (V = I·R) sehingga menerima daya lebih besar (P = I²·R).', right: true },
            { text: 'Keduanya berdaya sama, karena arus yang sama melewati keduanya.', why: 'Daya bergantung pada tegangan dan arus (P = V·I). Bohlam 30 Ω mendapat penurunan tegangan tiga kali bohlam 10 Ω, sehingga dayanya tiga kali lipat.' },
          ],
        },
        {
          q: 'Pada mode Paralel dengan V = 12 V dan R = 10, 20, 30 Ω, buka Sakelar 2 (cabang 20 Ω). Apa yang terjadi pada Bohlam 1 dan pada arus total?',
          options: [
            { text: 'Bohlam 1 tetap pada 1.200,0 mA (14,40 W), sedangkan I_total turun dari 2.200,0 mA menjadi 1.600,0 mA.', why: 'Benar. Bohlam 1 masih terhubung langsung ke 12 V, sehingga arusnya tidak berubah. Memutus cabang 600 mA mengurangi arus total sebesar 600 mA.', right: true },
            { text: 'Bohlam 1 menjadi lebih terang karena arus 600 mA dari Bohlam 2 dialihkan ke Bohlam 1.', why: 'Baterai ideal menjaga tegangan tetap 12 V, bukan arus total. Cabang 1 tetap menarik V / R₁ = 12 / 10 = 1,2 A.' },
            { text: 'Ketiga bohlam padam karena ada satu sakelar yang terbuka di rangkaian.', why: 'Itu terjadi pada rangkaian seri. Pada paralel, cabang 1 dan 3 masih membentuk lintasan tertutup lengkap dengan baterai.' },
            { text: 'Bohlam 1 tetap tidak berubah, dan I_total tetap 2.200,0 mA.', why: 'Arus total sama dengan jumlah arus cabang yang aktif: 1.200 + 0 + 400 = 1.600,0 mA.' },
          ],
        },
        {
          q: 'Di rumah, sebuah lampu, kipas angin, dan pemanggang roti dicolokkan ke stopkontak paralel pada jalur 220 V yang sama. Apa yang terjadi pada hambatan total dan arus total di jalur itu ketika kamu menyalakan pemanggang roti juga?',
          options: [
            { text: 'Hambatan total naik, sehingga arus total turun.', why: 'Menambah alat hanya menaikkan hambatan pada rangkaian seri. Menyalakan alat paralel baru justru menambah jalur bagi arus.' },
            { text: 'Hambatan total tetap sama, dan lampu meredup karena berbagi arus dengan pemanggang.', why: 'Setiap stopkontak langsung mendapat 220 V penuh, jadi lampu tetap menarik arusnya sendiri sementara pemanggang menarik arus tambahan dari jalur utama.' },
            { text: 'Hambatan total turun, dan arus total pada jalur utama naik.', why: 'Benar. Setiap cabang paralel baru menurunkan R_total dan menaikkan I_total — itulah sebabnya menyalakan terlalu banyak alat berdaya besar di satu jalur dapat membuat sekring atau MCB turun.', right: true },
          ],
        },
      ],
    },
    teacher: {
      en: {
        goal: 'Students use measured data to compare resistance, voltage, current, power, and switch behaviour in series versus parallel circuits.',
        time: 'One 45-minute lesson: 5 min for prediction, 20 min for the lab table and graph, 10 min for "Try this", and 10 min for discussion and quiz.',
        before: [
          'Ask students how lights in their home behave when one bulb burns out, then compare that with old Christmas lights.',
          'Have every student write down their prediction for total current and the brightest bulb (10 Ω vs 30 Ω) in series and in parallel before opening the sim. Do not reveal the answer yet.',
        ],
        during: [
          'Have pairs run steps 1–3 first, reading both the diagram and the live readout strip below it before recording each row.',
          'For steps 4 and 5, prompt students to change only one slider at a time and switch the scatter graph axes between V vs I_total and R_total vs I_total.',
          'Ask students to check that the three bulb voltages add up to V in series, and that the three branch currents add up to I_total in parallel.',
        ],
        after: [
          'Revisit the initial predictions. Ask who expected the 10 Ω bulb to be brightest in series as well, and use P = I²·R vs P = V² / R to explain why the brightest bulb swaps.',
          'Connect parallel current addition to household safety: why plugging too many high-power devices into one wall circuit trips the breaker.',
        ],
        answers: [
          'Prediction & Lab steps 1–2 (12 V; 10, 20, 30 Ω): Series gives R_total = 60.00 Ω, I_total = 200.0 mA, P_total = 2.400 W; bulb readings are (2.00 V, 0.400 W), (4.00 V, 0.800 W), and (6.00 V, 1.200 W) — the 30 Ω bulb has the most power. Parallel gives R_total = 5.45 Ω, I_total = 2,200.0 mA (11× larger), P_total = 26.40 W; all bulbs get 12.00 V with currents 1,200.0, 600.0, and 400.0 mA and powers 14.40, 7.200, and 4.800 W — the 10 Ω bulb has the most power.',
          'Lab step 3 (Switch 2 open): Parallel gives R_total = 7.50 Ω and I_total = 1,600.0 mA; Bulbs 1 and 3 stay unchanged (1,200.0 mA / 14.40 W and 400.0 mA / 4.800 W) while Bulb 2 is 0 mA. Series gives R_total = open and I_total = 0.0 mA; all three bulbs go dark.',
          'Lab step 4 (Series, 10/20/30 Ω, varying V): 6 V → 100.0 mA, 12 V → 200.0 mA, 18 V → 300.0 mA, 24 V → 400.0 mA (straight line with slope 1 / 60 Ω).',
          'Lab step 5 (Series, 12 V, R₂ = 20 Ω, R₃ = 30 Ω, varying R₁): R₁ = 10 Ω → R_total = 60.00 Ω, 200.0 mA; 30 Ω → 80.00 Ω, 150.0 mA; 50 Ω → 100.00 Ω, 120.0 mA; 90 Ω → 140.00 Ω, 85.7 mA.',
          'Try this 1 (all 20 Ω, 12 V): Series has R_total = 60.00 Ω, I = 200.0 mA, each bulb 4.00 V and 0.800 W; opening S2 makes all dark. Parallel has R_total = 6.67 Ω, I_total = 1,800.0 mA, each bulb 12.00 V, 600.0 mA, 7.200 W; opening S2 raises R_total to 10.00 Ω and drops I_total to 1,200.0 mA while Bulbs 1 and 3 stay unchanged.',
          'Try this 2 (12 V; 10, 20, 30 Ω): In series Bulb 3 (30 Ω, 1.200 W) is brightest because I is shared (P = I²·R). In parallel Bulb 1 (10 Ω, 14.40 W) is brightest because V is shared (P = V² / R).',
          'Try this 3 (12 V design): Part A must be Series (in parallel all bulbs share 12 V) with R_total = 30 Ω and R₁ = 2·R₂, e.g. 16, 8, and 6 Ω (V = 6.40, 3.20, 2.40 V) or 10, 5, and 15 Ω (V = 4.00, 2.00, 6.00 V). Part B in Parallel needs 1/R₁ + 1/R₂ + 1/R₃ = 1/10, e.g. 30, 30, and 30 Ω or 20, 30, and 60 Ω (R_total = 10.00 Ω, I_total = 1,200.0 mA).',
        ],
        listen: '"Adding bulbs in parallel increases total resistance" and "The battery always gives 200 mA." Have the student watch I_total jump from 200.0 mA to 2,200.0 mA when switching from series to parallel, and ask why opening Switch 2 in parallel makes R_total go UP from 5.45 Ω to 7.50 Ω.',
        oneDevice: 'Project the sim and pause the flow dots first. Before switching from Series to Parallel or tapping Switch 2, ask the class to vote with thumbs up/down/sideways on whether I_total will rise, fall, or stay the same, then flip the setting together and have two students record the class table on the board.',
      },
      id: {
        goal: 'Siswa menggunakan data pengukuran untuk membandingkan hambatan, tegangan, arus, daya, dan perilaku sakelar pada rangkaian seri dan paralel.',
        time: 'Satu jam pelajaran 45 menit: 5 menit prediksi, 20 menit tabel dan grafik lab, 10 menit "Coba ini", dan 10 menit diskusi serta kuis.',
        before: [
          'Tanyakan bagaimana lampu-lampu di rumah berperilaku saat satu bohlam putus, lalu bandingkan dengan lampu hias lama.',
          'Minta setiap siswa menuliskan prediksi tentang arus total dan bohlam paling terang (10 Ω dibanding 30 Ω) pada seri dan paralel sebelum membuka simulasi. Jangan beri tahu jawabannya dulu.',
        ],
        during: [
          'Minta siswa berpasangan menjalankan langkah 1–3 lebih dulu, membaca diagram dan deretan angka di bawahnya sebelum menekan Catat.',
          'Pada langkah 4 dan 5, ingatkan siswa agar mengubah satu pengatur saja setiap kali dan mengganti sumbu grafik sebar antara V terhadap I_total serta R_total terhadap I_total.',
          'Minta siswa memeriksa bahwa jumlah tegangan ketiga bohlam sama dengan V pada seri, dan jumlah arus ketiga cabang sama dengan I_total pada paralel.',
        ],
        after: [
          'Kembali ke prediksi awal. Tanyakan siapa yang mengira bohlam 10 Ω juga paling terang pada seri, lalu gunakan P = I²·R dibanding P = V² / R untuk menjelaskan mengapa urutannya terbalik.',
          'Hubungkan penjumlahan arus paralel dengan keselamatan listrik rumah: mengapa menyalakan terlalu banyak alat berdaya besar di satu jalur membuat sekring atau MCB turun.',
        ],
        answers: [
          'Prediksi & Lab langkah 1–2 (12 V; 10, 20, 30 Ω): Seri menghasilkan R_total = 60,00 Ω, I_total = 200,0 mA, P_total = 2,400 W; tiap bohlam (2,00 V; 0,400 W), (4,00 V; 0,800 W), dan (6,00 V; 1,200 W) — bohlam 30 Ω berdaya terbesar. Paralel menghasilkan R_total = 5,45 Ω, I_total = 2.200,0 mA (11× lebih besar), P_total = 26,40 W; semua bohlam mendapat 12,00 V dengan arus 1.200,0; 600,0; dan 400,0 mA serta daya 14,40; 7,200; dan 4,800 W — bohlam 10 Ω berdaya terbesar.',
          'Lab langkah 3 (Sakelar 2 dibuka): Paralel menghasilkan R_total = 7,50 Ω dan I_total = 1.600,0 mA; Bohlam 1 dan 3 tetap (1.200,0 mA / 14,40 W dan 400,0 mA / 4,800 W) sedangkan Bohlam 2 menjadi 0 mA. Seri menghasilkan R_total = terbuka dan I_total = 0,0 mA; ketiga bohlam padam.',
          'Lab langkah 4 (Seri, 10/20/30 Ω, ubah V): 6 V → 100,0 mA; 12 V → 200,0 mA; 18 V → 300,0 mA; 24 V → 400,0 mA (garis lurus dengan kemiringan 1 / 60 Ω).',
          'Lab langkah 5 (Seri, 12 V, R₂ = 20 Ω, R₃ = 30 Ω, ubah R₁): R₁ = 10 Ω → R_total = 60,00 Ω, 200,0 mA; 30 Ω → 80,00 Ω, 150,0 mA; 50 Ω → 100,00 Ω, 120,0 mA; 90 Ω → 140,00 Ω, 85,7 mA.',
          'Coba ini 1 (semua 20 Ω, 12 V): Seri memberi R_total = 60,00 Ω, I = 200,0 mA, tiap bohlam 4,00 V dan 0,800 W; membuka S2 memadamkan semua. Paralel memberi R_total = 6,67 Ω, I_total = 1.800,0 mA, tiap bohlam 12,00 V, 600,0 mA, 7,200 W; membuka S2 menaikkan R_total ke 10,00 Ω dan menurunkan I_total ke 1.200,0 mA sementara Bohlam 1 dan 3 tetap.',
          'Coba ini 2 (12 V; 10, 20, 30 Ω): Pada seri Bohlam 3 (30 Ω, 1,200 W) paling terang karena arusnya sama (P = I²·R). Pada paralel Bohlam 1 (10 Ω, 14,40 W) paling terang karena tegangannya sama (P = V² / R).',
          'Coba ini 3 (perancangan 12 V): Bagian pertama harus Seri (pada paralel semua bohlam mendapat 12 V) dengan R_total = 30 Ω dan R₁ = 2·R₂, misalnya 16, 8, dan 6 Ω (V = 6,40; 3,20; 2,40 V) atau 10, 5, dan 15 Ω (V = 4,00; 2,00; 6,00 V). Bagian kedua pada Paralel perlu 1/R₁ + 1/R₂ + 1/R₃ = 1/10, misalnya 30, 30, dan 30 Ω atau 20, 30, dan 60 Ω (R_total = 10,00 Ω, I_total = 1.200,0 mA).',
        ],
        listen: '"Menambah bohlam paralel menaikkan hambatan total" dan "Baterai selalu memberi 200 mA." Ajak siswa mengamati I_total melonjak dari 200,0 mA ke 2.200,0 mA saat beralih dari seri ke paralel, lalu tanyakan mengapa membuka Sakelar 2 pada paralel justru menaikkan R_total dari 5,45 Ω menjadi 7,50 Ω.',
        oneDevice: 'Tampilkan simulasi dengan proyektor dan jeda dulu aliran titik arus. Sebelum beralih dari Seri ke Paralel atau membuka Sakelar 2, minta kelas memilih dengan isyarat jempol (naik/turun/tetap) apa yang terjadi pada I_total, lalu ubah bersama dan minta dua siswa mencatat tabel kelas di papan tulis.',
      },
    },
  },
};
