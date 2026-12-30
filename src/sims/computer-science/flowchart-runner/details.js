// Long-form text for the Flowchart Runner sim page.
export default {
  objectives: {
    en: [
      'Read a flowchart and name what each symbol does.',
      'Carry out an algorithm block by block and predict each new value yourself.',
      'Find from your own data how the number of blocks depends on the input.',
      'Find the mistake in a flowchart by testing it, and work out what an unknown flowchart calculates.',
    ],
    id: [
      'Membaca diagram alir dan menyebutkan fungsi setiap simbol.',
      'Menjalankan algoritma blok demi blok dan menebak sendiri setiap nilai baru.',
      'Menemukan dari datamu sendiri bagaimana jumlah blok bergantung pada masukan.',
      'Menemukan kesalahan pada diagram alir dengan mengujinya, dan mencari tahu apa yang dihitung diagram yang tidak dikenal.',
    ],
  },
  tryThis: {
    en: [
      'Choose Even or odd and “You are the computer”. Carry out n = 7. At which block do you have to decide something?',
      'Choose Sum of 1 to n with n = 0 and press “To the end”. How often was i added to sum? Look in the trace table.',
      'Choose GCD by subtraction with a = 0 and b = 5. Press “To the end”. Read the trace table and explain why End is never reached.',
    ],
    id: [
      'Pilih Genap atau ganjil dan “Kamu menjadi komputer”. Jalankan n = 7. Di blok mana kamu harus memutuskan sesuatu?',
      'Pilih Jumlah 1 sampai n dengan n = 0 dan tekan “Sampai akhir”. Berapa kali i ditambahkan ke sum? Lihat di tabel penelusuran.',
      'Pilih FPB dengan pengurangan dengan a = 0 dan b = 5. Tekan “Sampai akhir”. Baca tabel penelusuran dan jelaskan mengapa Selesai tidak pernah tercapai.',
    ],
  },

  learn: {
    background: {
      en: [
        'An algorithm is a finite list of clear steps that solves a problem. Before we write a program, we often draw the algorithm as a flowchart: each step is a box and the arrows show the order. Flowcharts use a small set of standard symbols. A rounded box (terminal) marks Start and End. A parallelogram is input or output, where data comes in from the user or goes out to the screen. A rectangle is a process, where a value is calculated or stored in a variable, for example max ← a. A diamond is a decision: it asks a yes/no question and has two arrows leaving it.',
        'A variable is a named box in the computer\'s memory that holds one value at a time. The arrow ← means "store this value in that variable", so i ← i + 1 reads the old value of i, adds one, and stores the result back. When you trace an algorithm you keep a trace table: one row per step with the current value of every variable and anything that has been output. Computers do exactly this, one step at a time, with no skipping and no guessing.',
        'Decisions let an algorithm branch, and a decision whose arrow leads back to an earlier block makes a loop. The Sum of 1 to n chart loops while i ≤ n, adding i to sum each time, so for n = 5 the body runs 5 times and sum becomes 15. The GCD chart loops while a ≠ b, subtracting the smaller number from the larger, and the number left when they become equal is the greatest common divisor, exactly as Euclid described more than 2000 years ago. For 48 and 18 the values go (48,18) → (30,18) → (12,18) → (12,6) → (6,6), so GCD = 6.',
        'Pseudocode is the same algorithm written as short structured text, with keywords like INPUT, IF ... THEN, WHILE ... DO and OUTPUT. In this sim every flowchart block has a matching pseudocode line, highlighted at the same time. Watching both side by side shows that a flowchart and pseudocode are two views of one idea, and that a real program in Python or Scratch is simply a third view of it.',
      ],
      id: [
        'Algoritma adalah daftar langkah yang jelas dan berhingga untuk menyelesaikan suatu masalah. Sebelum menulis program, kita sering menggambar algoritma sebagai diagram alir: setiap langkah adalah sebuah kotak dan panah menunjukkan urutannya. Diagram alir memakai sedikit simbol baku. Kotak membulat (terminal) menandai Mulai dan Selesai. Jajar genjang adalah masukan atau keluaran, tempat data masuk dari pengguna atau keluar ke layar. Persegi panjang adalah proses, tempat suatu nilai dihitung atau disimpan ke variabel, misalnya max ← a. Belah ketupat adalah percabangan: ia mengajukan pertanyaan ya/tidak dan punya dua panah keluar.',
        'Variabel adalah kotak bernama di memori komputer yang menyimpan satu nilai pada satu waktu. Panah ← berarti "simpan nilai ini ke variabel itu", jadi i ← i + 1 membaca nilai lama i, menambah satu, lalu menyimpan hasilnya kembali. Saat menelusuri algoritma kamu membuat tabel penelusuran: satu baris per langkah berisi nilai setiap variabel saat itu dan apa pun yang sudah dikeluarkan. Komputer melakukan persis seperti ini, satu langkah demi satu langkah, tanpa melompat dan tanpa menebak.',
        'Percabangan membuat algoritma bisa bercabang, dan percabangan yang panahnya kembali ke blok sebelumnya membentuk perulangan. Diagram Jumlah 1 sampai n berulang selama i ≤ n, menambahkan i ke sum setiap kali, sehingga untuk n = 5 badan perulangan dijalankan 5 kali dan sum menjadi 15. Diagram FPB berulang selama a ≠ b, mengurangkan bilangan yang lebih kecil dari yang lebih besar, dan bilangan yang tersisa saat keduanya sama adalah faktor persekutuan terbesar, persis seperti yang dijelaskan Euclid lebih dari 2000 tahun lalu. Untuk 48 dan 18 nilainya berjalan (48,18) → (30,18) → (12,18) → (12,6) → (6,6), sehingga FPB = 6.',
        'Pseudokode adalah algoritma yang sama yang ditulis sebagai teks terstruktur yang ringkas, dengan kata kunci seperti BACA, JIKA ... MAKA, SELAMA ... LAKUKAN dan TULIS. Di simulasi ini setiap blok diagram alir punya baris pseudokode yang sesuai dan disorot pada saat yang sama. Melihat keduanya berdampingan menunjukkan bahwa diagram alir dan pseudokode adalah dua tampilan dari satu gagasan, dan program sungguhan dalam Python atau Scratch hanyalah tampilan ketiganya.',
      ],
    },
    figure: {
      caption: {
        en: 'The four flowchart symbols used in the sim, and how a decision with a back-arrow forms the loop in Sum of 1 to n. Trace for n = 3: sum goes 0 → 1 → 3 → 6, then i = 4 fails the test and the sum is output.',
        id: 'Empat simbol diagram alir yang dipakai di simulasi, dan bagaimana percabangan dengan panah balik membentuk perulangan pada Jumlah 1 sampai n. Penelusuran untuk n = 3: sum berjalan 0 → 1 → 3 → 6, lalu i = 4 gagal pada pengujian dan sum dikeluarkan.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Flowchart symbols and a loop', 'Simbol diagram alir dan sebuah perulangan')}">
  <style>text{font:11px system-ui,sans-serif;fill:currentColor}.s{fill:none;stroke:currentColor;stroke-width:1.4}.k{font:10px system-ui,sans-serif;fill:currentColor;opacity:.75}.c{text-anchor:middle}</style>
  <defs><marker id="fa" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="currentColor"/></marker></defs>
  <rect x="14" y="14" width="102" height="22" rx="11" class="s"/><text x="65" y="29" class="c">${L('Start / End', 'Mulai / Selesai')}</text>
  <text x="14" y="50" class="k">${L('terminal', 'terminal')}</text>
  <path d="M22 66 L132 66 L122 88 L12 88 Z" class="s"/><text x="72" y="81" class="c">${L('Input / Output', 'Masukan / Keluaran')}</text>
  <text x="14" y="102" class="k">${L('data in or out', 'data masuk atau keluar')}</text>
  <rect x="14" y="116" width="78" height="22" class="s"/><text x="53" y="131" class="c">max ← a</text>
  <text x="14" y="152" class="k">${L('process', 'proses')}</text>
  <path d="M53 166 L96 183 L53 200 L10 183 Z" class="s"/><text x="53" y="187" class="c">b &gt; max?</text>
  <text x="14" y="216" class="k">${L('decision: yes / no', 'percabangan: ya / tidak')}</text>
  <rect x="210" y="10" width="64" height="20" rx="10" class="s"/><text x="242" y="24" class="c">${L('Start', 'Mulai')}</text>
  <line x1="242" y1="30" x2="242" y2="40" class="s" marker-end="url(#fa)"/>
  <path d="M216 42 L276 42 L270 60 L210 60 Z" class="s"/><text x="243" y="55" class="c">${L('Input n', 'Baca n')}</text>
  <line x1="242" y1="60" x2="242" y2="70" class="s" marker-end="url(#fa)"/>
  <rect x="194" y="72" width="96" height="20" class="s"/><text x="242" y="86" class="c">i ← 1, sum ← 0</text>
  <line x1="242" y1="92" x2="242" y2="102" class="s" marker-end="url(#fa)"/>
  <path d="M242 104 L286 122 L242 140 L198 122 Z" class="s"/><text x="242" y="126" class="c">i ≤ n?</text>
  <text x="247" y="150" class="k">${L('yes', 'ya')}</text>
  <line x1="242" y1="140" x2="242" y2="156" class="s" marker-end="url(#fa)"/>
  <rect x="194" y="158" width="96" height="20" class="s"/><text x="242" y="172" class="c">sum ← sum + i</text>
  <line x1="242" y1="178" x2="242" y2="188" class="s" marker-end="url(#fa)"/>
  <rect x="194" y="190" width="96" height="20" class="s"/><text x="242" y="204" class="c">i ← i + 1</text>
  <path d="M242 210 L242 224 L182 224 L182 122 L194 122" class="s" marker-end="url(#fa)"/>
  <text x="280" y="110" class="k">${L('no', 'tidak')}</text>
  <path d="M286 122 L299 122" class="s" marker-end="url(#fa)"/>
  <path d="M305 112 L359 112 L354 132 L300 132 Z" class="s"/><text x="329" y="126" class="c">${L('Out sum', 'Tulis sum')}</text>
  <text x="168" y="236" class="k">${L('loop: the arrow goes back up', 'perulangan: panah kembali ke atas')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'An algorithm is a finite sequence of unambiguous steps; a flowchart draws it, pseudocode writes it, a program runs it.',
        'Four symbols cover most flowcharts: terminal (start/end), parallelogram (input/output), rectangle (process) and diamond (decision).',
        'A variable holds one value at a time; x ← x + 1 replaces the old value with a new one.',
        'A decision has exactly two exits (yes/no). An exit arrow that returns to an earlier block creates a loop, which must eventually make the condition false or the program never ends.',
        'A trace table records every variable after every step; it is the most reliable way to find a bug by hand.',
        'The number of steps depends on the input: GCD(48, 18) takes a few steps, GCD(1, 30) takes many.',
      ],
      id: [
        'Algoritma adalah urutan langkah yang jelas dan berhingga; diagram alir menggambarnya, pseudokode menuliskannya, program menjalankannya.',
        'Empat simbol mencakup hampir semua diagram alir: terminal (mulai/selesai), jajar genjang (masukan/keluaran), persegi panjang (proses) dan belah ketupat (percabangan).',
        'Variabel menyimpan satu nilai pada satu waktu; x ← x + 1 mengganti nilai lama dengan nilai baru.',
        'Percabangan punya tepat dua jalur keluar (ya/tidak). Panah keluar yang kembali ke blok sebelumnya membentuk perulangan, yang akhirnya harus membuat kondisinya salah atau program tidak pernah berhenti.',
        'Tabel penelusuran mencatat setiap variabel setelah setiap langkah; ini cara paling andal menemukan kesalahan secara manual.',
        'Jumlah langkah bergantung pada masukan: FPB(48, 18) butuh beberapa langkah, FPB(1, 30) butuh banyak langkah.',
      ],
    },
    vocabulary: {
      en: [
        ['Algorithm', 'A finite, ordered list of clear instructions that solves a problem or performs a task.'],
        ['Flowchart', 'A diagram of an algorithm using standard symbols joined by arrows that show the order of steps.'],
        ['Pseudocode', 'Algorithm steps written in structured plain language with keywords such as INPUT, IF, WHILE and OUTPUT, not tied to any programming language.'],
        ['Variable', 'A named storage location that holds one value, which can be read and replaced.'],
        ['Decision (selection)', 'A step that tests a condition and chooses one of two paths, drawn as a diamond.'],
        ['Loop (iteration)', 'A group of steps repeated while a condition stays true.'],
        ['Trace table', 'A table with one row per executed step showing the value of every variable and any output.'],
      ],
      id: [
        ['Algoritma', 'Daftar instruksi yang jelas, berurutan dan berhingga untuk menyelesaikan masalah atau melakukan tugas.'],
        ['Diagram alir', 'Diagram algoritma yang memakai simbol baku yang dihubungkan panah untuk menunjukkan urutan langkah.'],
        ['Pseudokode', 'Langkah algoritma yang ditulis dalam bahasa terstruktur dengan kata kunci seperti BACA, JIKA, SELAMA dan TULIS, tidak terikat pada bahasa pemrograman tertentu.'],
        ['Variabel', 'Tempat penyimpanan bernama yang menyimpan satu nilai, yang bisa dibaca dan diganti.'],
        ['Percabangan (seleksi)', 'Langkah yang menguji suatu kondisi dan memilih salah satu dari dua jalur, digambar sebagai belah ketupat.'],
        ['Perulangan (iterasi)', 'Sekelompok langkah yang diulang selama suatu kondisi tetap benar.'],
        ['Tabel penelusuran', 'Tabel dengan satu baris per langkah yang dijalankan, berisi nilai setiap variabel dan keluaran apa pun.'],
      ],
    },
    misconceptions: {
      en: [
        ['The arrow in i ← i + 1 is an equation, so it says i equals i + 1, which is impossible.', 'It is an assignment, not an equation: compute the right side with the current value of i, then store the result in i. If i was 3, it becomes 4.'],
        ['A decision diamond can have three or more exits.', 'A decision asks a yes/no question, so it has exactly two exits. To choose between more options you chain decisions, as FizzBuzz does.'],
        ['A loop runs a fixed number of times.', 'A loop runs as long as its condition is true. Sum of 1 to n with n = 0 runs the body zero times; GCD runs a number of times that depends on a and b.'],
        ['The computer "understands" the goal, so it would skip obvious steps.', 'The computer executes every block in order, nothing more. If the chart has a mistake, the computer makes that mistake faithfully; that is why we trace.'],
      ],
      id: [
        ['Panah pada i ← i + 1 adalah persamaan, jadi artinya i sama dengan i + 1, yang tidak mungkin.', 'Itu penugasan, bukan persamaan: hitung ruas kanan dengan nilai i saat ini, lalu simpan hasilnya ke i. Jika i tadinya 3, ia menjadi 4.'],
        ['Belah ketupat percabangan bisa punya tiga jalur keluar atau lebih.', 'Percabangan mengajukan pertanyaan ya/tidak, sehingga tepat punya dua jalur keluar. Untuk memilih di antara lebih banyak pilihan kita merangkai percabangan, seperti pada FizzBuzz.'],
        ['Perulangan selalu berjalan dengan jumlah tetap.', 'Perulangan berjalan selama kondisinya benar. Jumlah 1 sampai n dengan n = 0 menjalankan badannya nol kali; FPB berjalan sebanyak yang bergantung pada a dan b.'],
        ['Komputer "memahami" tujuannya, jadi ia akan melewati langkah yang jelas.', 'Komputer menjalankan setiap blok berurutan, tidak lebih. Jika diagramnya salah, komputer melakukan kesalahan itu dengan setia; itulah sebabnya kita menelusuri.'],
      ],
    },
    realWorld: {
      en: [
        'An ATM follows a flowchart: input PIN, decision "PIN correct?", process, output cash or an error message.',
        'A washing machine controller loops "while water level < target, keep filling", exactly like the WHILE in Sum of 1 to n.',
        'Scratch, Blockly and Python programs are the same ideas as the blocks here: sequence, selection and iteration.',
        'Euclid\'s GCD algorithm from about 300 BC is still used inside calculators and cryptography libraries today.',
        'Programmers debug by tracing: they print or watch variables step by step, just like the trace table.',
      ],
      id: [
        'ATM mengikuti diagram alir: baca PIN, percabangan "PIN benar?", proses, keluarkan uang atau pesan kesalahan.',
        'Pengendali mesin cuci berulang "selama tinggi air < target, terus isi", persis seperti SELAMA pada Jumlah 1 sampai n.',
        'Program Scratch, Blockly dan Python memakai gagasan yang sama dengan blok di sini: urutan, seleksi dan iterasi.',
        'Algoritma FPB Euclid dari sekitar 300 SM masih dipakai di dalam kalkulator dan pustaka kriptografi sampai sekarang.',
        'Pemrogram mencari kesalahan dengan menelusuri: mereka mencetak atau mengamati variabel langkah demi langkah, seperti tabel penelusuran.',
      ],
    },
    questions: {
      en: [
        { q: 'In "Largest of three" with a = 7, b = 12, c = 5, which decision answers "yes" and which answers "no"? What is output?', a: '"b > max?" is yes (12 > 7), so max ← 12. "c > max?" is no (5 > 12 is false). Output is 12.' },
        { q: 'In "Sum of 1 to n" with n = 4, write the trace table rows for i and sum. How many times is the decision block executed?', a: 'sum: 0, 1, 3, 6, 10 while i goes 1, 2, 3, 4, 5. The decision is executed 5 times: four times "yes" and a final "no" when i = 5.' },
        { q: 'Why does "GCD by subtraction" with a = 1 and b = 30 take so many steps, and what would be a faster algorithm?', a: 'It subtracts 1 from 30 twenty-nine times before a = b = 1, so more than 90 blocks are executed. Using the remainder (a mod b) instead of repeated subtraction, Euclid\'s division version, reaches the answer in one or two steps.' },
      ],
      id: [
        { q: 'Pada "Terbesar dari tiga" dengan a = 7, b = 12, c = 5, percabangan mana yang menjawab "ya" dan mana yang "tidak"? Apa keluarannya?', a: '"b > max?" bernilai ya (12 > 7), sehingga max ← 12. "c > max?" bernilai tidak (5 > 12 salah). Keluarannya 12.' },
        { q: 'Pada "Jumlah 1 sampai n" dengan n = 4, tulis baris tabel penelusuran untuk i dan sum. Berapa kali blok percabangan dijalankan?', a: 'sum: 0, 1, 3, 6, 10 sementara i berjalan 1, 2, 3, 4, 5. Percabangan dijalankan 5 kali: empat kali "ya" dan terakhir "tidak" saat i = 5.' },
        { q: 'Mengapa "FPB dengan pengurangan" dengan a = 1 dan b = 30 butuh begitu banyak langkah, dan algoritma apa yang lebih cepat?', a: 'Ia mengurangkan 1 dari 30 sebanyak dua puluh sembilan kali sebelum a = b = 1, sehingga lebih dari 90 blok dijalankan. Memakai sisa bagi (a mod b) alih-alih pengurangan berulang, versi pembagian Euclid, mencapai jawaban dalam satu atau dua langkah.' },
      ],
    },
    quiz: {
      en: [
        { q: 'In the lab the sum of 1 to 10 takes 36 blocks and the sum of 1 to 20 takes 66. How many blocks does the sum of 1 to 30 take?', options: [
          { text: '72', why: 'That doubles the blocks of 10. But 20 did not take twice as many as 10 either: some blocks run only once.' },
          { text: '96', why: 'Right. Ten more numbers cost 30 more blocks, because each round of the loop has 3 blocks. So 66 + 30 = 96.', right: true },
          { text: '108', why: 'That would be three times the blocks of 10. The blocks before and after the loop run once, however large n is.' },
        ] },
        { q: 'The chart with the mistake gives the right answer for 7, 12, 5 and for 3, 8, 9. May you say that it works?', options: [
          { text: 'No. Other inputs may still go wrong, for example 9, 2, 5.', why: 'Right. A test can show that there is a mistake. It cannot show that there is none. So testers choose inputs that take each path.', right: true },
          { text: 'Yes. Two tests are enough.', why: 'In both tests a is not the largest number, so the path with the mistake was not tried.' },
          { text: 'Yes. The computer would give an error message if it were wrong.', why: 'The computer carries out what the chart says. It does not know what you wanted.' },
        ] },
        { q: 'A flowchart waters a plant: “soil dry?”, yes → water for 10 seconds → back to the question; no → End. The hose is broken, so no water comes out. What happens?', options: [
          { text: 'It stops after 10 seconds.', why: 'After the 10 seconds the arrow leads back to the question, and the soil is still dry.' },
          { text: 'It skips the watering and goes to End.', why: 'The answer to the question is still yes, so the way to End is never taken.' },
          { text: 'It goes round for ever, because nothing in the loop changes the answer.', why: 'Right. A loop ends only if something inside it makes the answer change. GCD with a = 0 has the same trouble.', right: true },
        ] },
      ],
      id: [
        { q: 'Di lab, jumlah 1 sampai 10 memakai 36 blok dan jumlah 1 sampai 20 memakai 66. Berapa blok untuk jumlah 1 sampai 30?', options: [
          { text: '72', why: 'Itu menggandakan blok untuk 10. Tetapi 20 juga tidak memakai dua kali lipat dari 10: beberapa blok hanya berjalan sekali.' },
          { text: '96', why: 'Benar. Sepuluh bilangan lagi menambah 30 blok, karena setiap putaran perulangan terdiri atas 3 blok. Jadi 66 + 30 = 96.', right: true },
          { text: '108', why: 'Itu tiga kali blok untuk 10. Blok sebelum dan sesudah perulangan hanya berjalan sekali, berapa pun n.' },
        ] },
        { q: 'Diagram dengan kesalahan memberi jawaban benar untuk 7, 12, 5 dan untuk 3, 8, 9. Bolehkah kamu berkata bahwa diagram itu benar?', options: [
          { text: 'Tidak. Masukan lain masih bisa salah, misalnya 9, 2, 5.', why: 'Benar. Uji coba bisa menunjukkan bahwa ada kesalahan, tetapi tidak bisa menunjukkan bahwa tidak ada. Karena itu penguji memilih masukan yang melewati setiap jalur.', right: true },
          { text: 'Ya. Dua uji coba sudah cukup.', why: 'Pada kedua uji coba, a bukan bilangan terbesar, sehingga jalur yang salah belum dicoba.' },
          { text: 'Ya. Komputer akan memberi pesan error jika salah.', why: 'Komputer menjalankan apa yang tertulis pada diagram. Ia tidak tahu apa yang kamu inginkan.' },
        ] },
        { q: 'Sebuah diagram alir menyiram tanaman: “tanah kering?”, ya → siram 10 detik → kembali ke pertanyaan; tidak → Selesai. Selangnya rusak, sehingga air tidak keluar. Apa yang terjadi?', options: [
          { text: 'Berhenti setelah 10 detik.', why: 'Setelah 10 detik panahnya kembali ke pertanyaan, dan tanahnya masih kering.' },
          { text: 'Melewati penyiraman dan langsung ke Selesai.', why: 'Jawaban pertanyaannya masih ya, sehingga jalan ke Selesai tidak pernah diambil.' },
          { text: 'Berputar terus, karena tidak ada yang mengubah jawabannya di dalam perulangan.', why: 'Benar. Perulangan hanya berakhir jika sesuatu di dalamnya mengubah jawaban. FPB dengan a = 0 punya masalah yang sama.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils carry out algorithms as exactly as a computer does, and use tests and data to say something about them.',
        time: 'Two lessons of 40 minutes. The first for being the computer and the sum, the second for the GCD, the mistake and Chart X.',
        before: [
          'Let one pupil act out Even or odd at the board while the class reads the blocks aloud.',
          'Explain mod and div with sweets: 47 sweets in bags of 10 give 4 bags (div) and 7 left over (mod).',
        ],
        during: [
          'Pupils who get “Not yet” should point at the value in the variables box before they answer again.',
          'For the chart with the mistake, ask which path through the chart each test takes.',
          'For Chart X, suggest numbers that differ in one digit only, such as 23, 24 and 33.',
        ],
        after: [
          'Compare the rules for the sum. Let pupils test them on n = 50.',
          'Discuss why 96 and 36 take as many blocks as 48 and 18: the number of subtractions depends on how often one number fits into the other, not on their size.',
        ],
        answers: [
          'Sum of 1 to n: 3n + 6 blocks. n = 0, 5, 10, 20, 40 give 6, 21, 36, 66, 126.',
          'GCD: 48 and 18 take 17 blocks, 96 and 36 also 17, 30 and 1 take 92.',
          'The mistake shows only when b < c < a, for example 9, 2, 5 gives 5. The second question must compare c with max, not with b.',
          'Chart X adds the digits of n: 23 gives 5, 407 gives 11, 99 gives 18. It takes 3 blocks for each digit and 6 more.',
        ],
        listen: 'Pupils who say that the computer “knows” or “sees” the answer. Ask which block told it.',
        oneDevice: 'Show the chart on the projector with “You are the computer”. Pupils write the next value on paper and hold it up before you type it.',
      },
      id: {
        goal: 'Siswa menjalankan algoritma setepat komputer, dan memakai uji coba serta data untuk menyimpulkan sesuatu tentangnya.',
        time: 'Dua jam pelajaran masing-masing 40 menit. Yang pertama untuk menjadi komputer dan diagram jumlah, yang kedua untuk FPB, kesalahan, dan Diagram X.',
        before: [
          'Mintalah satu siswa memerankan Genap atau ganjil di papan tulis sementara kelas membacakan bloknya.',
          'Jelaskan mod dan div dengan permen: 47 permen dalam kantong berisi 10 menghasilkan 4 kantong (div) dan sisa 7 (mod).',
        ],
        during: [
          'Siswa yang mendapat “Belum tepat” sebaiknya menunjuk nilai di kotak variabel sebelum menjawab lagi.',
          'Untuk diagram dengan kesalahan, tanyakan jalur mana yang dilewati setiap uji coba.',
          'Untuk Diagram X, sarankan bilangan yang hanya berbeda satu angka, misalnya 23, 24 dan 33.',
        ],
        after: [
          'Bandingkan aturan untuk diagram jumlah. Biarkan siswa mengujinya pada n = 50.',
          'Bahas mengapa 96 dan 36 memakai blok sebanyak 48 dan 18: banyaknya pengurangan bergantung pada berapa kali satu bilangan muat di bilangan lain, bukan pada besarnya.',
        ],
        answers: [
          'Jumlah 1 sampai n: 3n + 6 blok. n = 0, 5, 10, 20, 40 menghasilkan 6, 21, 36, 66, 126.',
          'FPB: 48 dan 18 memakai 17 blok, 96 dan 36 juga 17, 30 dan 1 memakai 92.',
          'Kesalahannya hanya terlihat jika b < c < a, misalnya 9, 2, 5 menghasilkan 5. Pertanyaan kedua harus membandingkan c dengan max, bukan dengan b.',
          'Diagram X menjumlahkan angka-angka n: 23 menghasilkan 5, 407 menghasilkan 11, 99 menghasilkan 18. Setiap angka memakai 3 blok, ditambah 6 blok.',
        ],
        listen: 'Siswa yang mengatakan bahwa komputer “tahu” atau “melihat” jawabannya. Tanyakan blok mana yang memberitahunya.',
        oneDevice: 'Tampilkan diagram dengan proyektor dan pilih “Kamu menjadi komputer”. Siswa menulis nilai berikutnya di kertas dan mengangkatnya sebelum kamu mengetiknya.',
      },
    },
  },
};
