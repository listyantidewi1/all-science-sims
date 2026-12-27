// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Sequence the five stages of the lytic cycle (attachment, injection, replication, assembly, lysis) and explain what happens to the host cell at each one.',
      'Compare the lysogenic cycle with the lytic cycle: how a prophage is carried silently through host divisions and what induction does.',
      'Use burst size and latent period to predict how fast a virus population grows, and identify which stage a given antiviral drug targets.',
    ],
    id: [
      'Mengurutkan lima tahap siklus litik (pelekatan, penyuntikan, replikasi, perakitan, lisis) dan menjelaskan apa yang terjadi pada sel inang di setiap tahap.',
      'Membandingkan siklus lisogenik dengan siklus litik: bagaimana profag dibawa secara diam-diam melalui pembelahan inang dan apa akibat induksi.',
      'Menggunakan ukuran ledakan (burst size) dan periode laten untuk memprediksi laju pertumbuhan populasi virus, serta mengenali tahap mana yang menjadi target obat antivirus.',
    ],
  },
  tryThis: {
    en: [
      'Phage T4 with substance D: compare the finished phages inside the cell at 25 and at 40 minutes (62.5 and 100%). What happens when the cell cannot burst?',
      'Phage lambda with UV: at which minute do the first phages appear outside, and how long is that after the first finished phage inside?',
      'Tube full of bacteria, T4: how much earlier are the bacteria gone with 100,000 phages at the start instead of 1,000?',
    ],
    id: [
      'Fag T4 dengan zat D: bandingkan fag jadi di dalam sel pada menit 25 dan 40 (62,5 dan 100%). Apa yang terjadi jika sel tidak bisa pecah?',
      'Fag lambda dengan UV: pada menit berapa fag pertama muncul di luar, dan berapa lama setelah fag jadi pertama di dalam?',
      'Tabung penuh bakteri, T4: berapa lebih cepat bakteri habis dengan 100.000 fag di awal daripada 1.000?',
    ],
  },

  learn: {
    background: {
      en: [
        'A virus is not a cell. It is a package of genetic material (DNA or RNA) inside a protein coat, and it has no ribosomes, no metabolism and no way to copy itself on its own. To reproduce it must hijack a living cell. The bacteriophage T4 in this simulation is about 200 nm long and infects the bacterium Escherichia coli, which is roughly 2 µm long, so the drawing is not to scale. Phages are the most abundant biological entities on Earth: a millilitre of seawater holds around 10 million of them.',
        'In the lytic cycle the phage attaches to the cell wall with its tail fibres and injects its DNA. The enzymes and ribosomes of the host now copy the viral DNA and build heads and tails. For a while a broken cell contains no finished phage at all: the parts are there, but nothing is assembled yet. Then complete phages appear, and at the end an enzyme of the phage opens the wall and the cell bursts. In well-fed bacteria at 37 °C the first T4 phages are finished after about 18 to 20 minutes, the cells burst after about 25 minutes, and 100 to 250 phages come out, depending on how well the bacteria grow. The sim uses rounded values from such measurements.',
        'In the lysogenic cycle (phage lambda is the classic example) the viral DNA is built into the DNA of the host as a prophage. The cell is not harmed, and every daughter cell inherits a copy. The prophage can sleep for many generations until damage to the DNA, for example by UV light, wakes it: it cuts itself out, and about 50 minutes later the cell bursts. In a real culture some cells survive or wake up on their own; the sim shows the typical cell.',
        'Medicines against viruses work by stopping one step. Entry inhibitors (such as maraviroc against HIV) keep the virus out of the cell, nucleoside analogues (such as acyclovir) stop the copying of the genome, protease inhibitors stop the building of working particles, and neuraminidase inhibitors (such as oseltamivir against influenza) stop the release. The substances A to D in the sim stand for these four ideas; they are not real medicines for bacteria. Antibiotics do nothing against viruses, because viruses have no cell wall and no ribosomes of their own.',
      ],
      id: [
        'Virus bukan sel. Virus adalah paket materi genetik (DNA atau RNA) di dalam selubung protein, tanpa ribosom, tanpa metabolisme, dan tidak mampu menggandakan diri sendiri. Untuk berkembang biak virus harus membajak sel hidup. Bakteriofag T4 dalam simulasi ini panjangnya sekitar 200 nm dan menginfeksi bakteri Escherichia coli yang panjangnya kira-kira 2 µm, sehingga gambarnya tidak berskala. Fag adalah entitas biologis terbanyak di Bumi: satu mililiter air laut mengandung sekitar 10 juta fag.',
        'Dalam siklus litik, fag menempel pada dinding sel dengan serabut ekornya dan menyuntikkan DNA-nya. Enzim dan ribosom inang kini menyalin DNA virus serta membuat kepala dan ekor. Selama beberapa waktu sel yang dipecahkan sama sekali tidak berisi fag jadi: bagian-bagiannya ada, tetapi belum dirakit. Lalu fag utuh muncul, dan pada akhirnya enzim fag membuka dinding sehingga sel pecah. Pada bakteri yang cukup makan di 37 °C, fag T4 pertama jadi setelah sekitar 18 sampai 20 menit, sel pecah setelah sekitar 25 menit, dan 100 sampai 250 fag keluar, bergantung pada seberapa baik bakterinya tumbuh. Simulasi memakai nilai bulat dari pengukuran seperti itu.',
        'Dalam siklus lisogenik (fag lambda adalah contoh klasiknya) DNA virus disisipkan ke dalam DNA inang sebagai profag. Sel tidak dirugikan, dan setiap sel anak mewarisi salinannya. Profag dapat tidur selama banyak generasi sampai kerusakan DNA, misalnya oleh sinar UV, membangunkannya: profag memotong dirinya keluar, dan sekitar 50 menit kemudian sel pecah. Dalam kultur sungguhan sebagian sel selamat atau terbangun sendiri; simulasi menunjukkan sel yang khas.',
        'Obat antivirus bekerja dengan menghentikan satu tahap. Penghambat masuk (seperti maraviroc untuk HIV) menahan virus di luar sel, analog nukleosida (seperti asiklovir) menghentikan penyalinan genom, penghambat protease menghentikan perakitan partikel yang berfungsi, dan penghambat neuraminidase (seperti oseltamivir untuk influenza) menghentikan pelepasan. Zat A sampai D dalam simulasi mewakili keempat gagasan ini; zat itu bukan obat sungguhan untuk bakteri. Antibiotik tidak berpengaruh pada virus karena virus tidak memiliki dinding sel dan ribosom sendiri.',
      ],
    },
    figure: {
      caption: {
        en: 'The two reproductive cycles of a temperate bacteriophage. Lytic (top row): attach, inject DNA, replicate genome, assemble capsids, lyse and release a burst of 100–200 virions after about 25 minutes. Lysogenic (bottom): the viral DNA integrates as a prophage, is copied with every host division, and induction (UV, stress) sends the cell back into the lytic route.',
        id: 'Dua siklus reproduksi bakteriofag temperat. Litik (baris atas): menempel, menyuntik DNA, replikasi genom, perakitan kapsid, lisis dan pelepasan 100–200 virion setelah sekitar 25 menit. Lisogenik (bawah): DNA virus berintegrasi sebagai profag, disalin pada setiap pembelahan inang, dan induksi (UV, stres) mengembalikan sel ke jalur litik.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const cell = (x, y, w, h, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" class="c"/>${extra}`;
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Lytic and lysogenic cycles of a bacteriophage', 'Siklus litik dan lisogenik bakteriofag')}">
  <style>text{font:10px system-ui,sans-serif;fill:currentColor}.h{font:bold 11px system-ui,sans-serif;fill:currentColor}.c{fill:none;stroke:currentColor;stroke-width:1.2}.v{fill:#8b5cf6}.d{stroke:#f59e0b;stroke-width:1.6;fill:none}.g{stroke:#10b981;stroke-width:1.4;fill:none}.ar{stroke:currentColor;stroke-width:1.2;fill:none}</style>
  <defs><marker id="vr-a" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7 z" fill="currentColor"/></marker></defs>
  <text x="8" y="14" class="h">${L('Lytic cycle (~25 min, burst 100–200)', 'Siklus litik (~25 mnt, ledakan 100–200)')}</text>
  ${cell(10, 40, 52, 30, '<path d="M20 55 q8 -8 16 0 t16 0" class="g"/>')}
  <polygon points="36,22 42,26 42,33 36,37 30,33 30,26" class="v"/><line x1="36" y1="37" x2="36" y2="44" stroke="#8b5cf6" stroke-width="2"/>
  <text x="36" y="84" text-anchor="middle">${L('1 attach', '1 menempel')}</text>
  <line x1="66" y1="55" x2="78" y2="55" class="ar" marker-end="url(#vr-a)"/>
  ${cell(82, 40, 52, 30, '<path d="M92 55 q8 -8 16 0 t16 0" class="g"/><path d="M108 24 v22" class="d"/>')}
  <polygon points="108,12 114,16 114,22 108,25 102,22 102,16" fill="none" stroke="#8b5cf6" stroke-width="1.2"/>
  <text x="108" y="84" text-anchor="middle">${L('2 inject', '2 menyuntik')}</text>
  <line x1="138" y1="55" x2="150" y2="55" class="ar" marker-end="url(#vr-a)"/>
  ${cell(154, 40, 52, 30, '<path d="M162 48 h12 M162 55 h12 M162 62 h12 M184 48 h12 M184 55 h12 M184 62 h12" class="d"/>')}
  <text x="180" y="84" text-anchor="middle">${L('3 replicate', '3 replikasi')}</text>
  <line x1="210" y1="55" x2="222" y2="55" class="ar" marker-end="url(#vr-a)"/>
  ${cell(226, 40, 52, 30, '<polygon points="240,47 244,50 244,55 240,58 236,55 236,50" class="v"/><polygon points="256,47 260,50 260,55 256,58 252,55 252,50" class="v"/><polygon points="248,56 252,59 252,64 248,67 244,64 244,59" class="v"/>')}
  <text x="252" y="84" text-anchor="middle">${L('4 assemble', '4 perakitan')}</text>
  <line x1="282" y1="55" x2="294" y2="55" class="ar" marker-end="url(#vr-a)"/>
  <path d="M300 44 q10 -8 20 2 q14 -4 20 6 q-4 10 -16 14 q-12 4 -22 -2 q-6 -10 -2 -20 z" class="c" stroke-dasharray="3 2"/>
  <polygon points="310,30 314,33 314,38 310,41 306,38 306,33" class="v"/><polygon points="334,28 338,31 338,36 334,39 330,36 330,31" class="v"/><polygon points="346,60 350,63 350,68 346,71 342,68 342,63" class="v"/><polygon points="304,70 308,73 308,78 304,81 300,78 300,73" class="v"/>
  <text x="322" y="92" text-anchor="middle">${L('5 lyse: ×B', '5 lisis: ×B')}</text>
  <text x="8" y="124" class="h">${L('Lysogenic cycle (silent for many generations)', 'Siklus lisogenik (diam selama banyak generasi)')}</text>
  <path d="M108 72 C108 100 60 100 60 140" class="ar" marker-end="url(#vr-a)"/>
  ${cell(34, 144, 52, 30, '<path d="M44 159 q8 -8 16 0 t16 0" class="g"/><path d="M56 155 h8" class="d" stroke-width="3"/>')}
  <text x="60" y="190" text-anchor="middle">${L('integrate: prophage', 'integrasi: profag')}</text>
  <line x1="90" y1="159" x2="104" y2="159" class="ar" marker-end="url(#vr-a)"/>
  ${cell(108, 144, 40, 30, '<path d="M114 159 q6 -6 12 0 t12 0" class="g"/><path d="M124 155 h6" class="d" stroke-width="3"/>')}
  ${cell(152, 144, 40, 30, '<path d="M158 159 q6 -6 12 0 t12 0" class="g"/><path d="M168 155 h6" class="d" stroke-width="3"/>')}
  <text x="150" y="190" text-anchor="middle">${L('divide: every daughter carries it', 'membelah: setiap sel anak membawanya')}</text>
  <line x1="196" y1="159" x2="212" y2="159" class="ar" marker-end="url(#vr-a)"/>
  <path d="M232 128 l-6 12 h8 l-6 14" stroke="#fbbf24" stroke-width="2" fill="none"/>
  <text x="246" y="134" fill="#fbbf24">UV</text>
  ${cell(216, 144, 52, 30, '<path d="M226 159 q8 -8 16 0 t16 0" class="g"/><path d="M236 150 q6 -6 12 0" class="d"/>')}
  <text x="242" y="190" text-anchor="middle">${L('induce: excise', 'induksi: keluar')}</text>
  <path d="M272 150 C300 130 300 80 290 72" class="ar" marker-end="url(#vr-a)"/>
  <text x="296" y="130">${L('back to', 'kembali ke')}</text><text x="296" y="142">${L('lytic step 3', 'tahap litik 3')}</text>
  <line x1="12" y1="214" x2="28" y2="214" class="g"/><text x="32" y="218">${L('host chromosome', 'kromosom inang')}</text>
  <line x1="140" y1="214" x2="156" y2="214" class="d"/><text x="160" y="218">${L('viral DNA', 'DNA virus')}</text>
  <polygon points="236,209 240,212 240,217 236,220 232,217 232,212" class="v"/><text x="246" y="218">${L('capsid', 'kapsid')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Viruses are obligate intracellular parasites: they carry genetic instructions but must use a host cell’s ribosomes, enzymes and energy to reproduce.',
        'Lytic cycle: attach → inject → replicate → assemble → lyse. For phage T4 the latent period is about 25 min and the burst size 100–200 virions per cell.',
        'Virus numbers grow geometrically: after n lytic generations the free virus can rise by a factor of up to Bⁿ, which is why a culture of a billion bacteria can be cleared in a few hours.',
        'Lysogenic cycle: viral DNA integrates as a prophage and is copied by every host division (about every 30 min in E. coli) without killing the cell, until induction switches it to the lytic cycle.',
        'Each antiviral drug blocks one stage; blocking attachment protects uninfected cells, whereas blocking assembly or release stops new virions but does not save cells that are already infected.',
        'Antibiotics target bacterial structures (cell walls, ribosomes) that viruses do not have, so they never treat a viral infection.',
      ],
      id: [
        'Virus adalah parasit intraseluler obligat: virus membawa instruksi genetik tetapi harus memakai ribosom, enzim, dan energi sel inang untuk berkembang biak.',
        'Siklus litik: menempel → menyuntik → replikasi → perakitan → lisis. Untuk fag T4 periode laten sekitar 25 menit dan ukuran ledakan 100–200 virion per sel.',
        'Jumlah virus tumbuh secara geometris: setelah n generasi litik virus bebas dapat naik hingga faktor Bⁿ, itulah mengapa kultur satu miliar bakteri bisa habis dalam beberapa jam.',
        'Siklus lisogenik: DNA virus berintegrasi sebagai profag dan disalin pada setiap pembelahan inang (sekitar tiap 30 menit pada E. coli) tanpa membunuh sel, sampai induksi mengalihkannya ke siklus litik.',
        'Setiap obat antivirus menghambat satu tahap; menghambat pelekatan melindungi sel yang belum terinfeksi, sedangkan menghambat perakitan atau pelepasan menghentikan virion baru tetapi tidak menyelamatkan sel yang sudah terinfeksi.',
        'Antibiotik menyerang struktur bakteri (dinding sel, ribosom) yang tidak dimiliki virus, sehingga antibiotik tidak pernah menyembuhkan infeksi virus.',
      ],
    },
    vocabulary: {
      en: [
        ['Bacteriophage (phage)', 'A virus that infects bacteria. T4 and lambda, which infect E. coli, are the best-studied examples.'],
        ['Capsid', 'The protein coat that surrounds and protects the viral genome; in T4 it is an icosahedral head attached to a tail with fibres.'],
        ['Lytic cycle', 'The reproductive pathway in which the virus replicates immediately and bursts (lyses) the host cell to release new virions.'],
        ['Lysogenic cycle', 'The pathway in which viral DNA integrates into the host chromosome as a prophage and is copied with the host for many generations.'],
        ['Prophage', 'Viral DNA integrated into a bacterial chromosome, replicated passively each time the cell divides.'],
        ['Burst size', 'The number of new virions released when one infected cell lyses; about 100–200 for T4.'],
        ['Latent period', 'The time from infection to lysis; about 25 minutes for T4 at 37 °C.'],
        ['Induction', 'The switch from lysogeny to the lytic cycle, usually triggered by DNA damage such as UV light.'],
      ],
      id: [
        ['Bakteriofag (fag)', 'Virus yang menginfeksi bakteri. T4 dan lambda, yang menginfeksi E. coli, adalah contoh yang paling banyak dipelajari.'],
        ['Kapsid', 'Selubung protein yang mengelilingi dan melindungi genom virus; pada T4 berupa kepala ikosahedral yang tersambung ke ekor berserabut.'],
        ['Siklus litik', 'Jalur reproduksi ketika virus langsung bereplikasi dan memecahkan (melisiskan) sel inang untuk melepaskan virion baru.'],
        ['Siklus lisogenik', 'Jalur ketika DNA virus berintegrasi ke kromosom inang sebagai profag dan disalin bersama inang selama banyak generasi.'],
        ['Profag', 'DNA virus yang terintegrasi dalam kromosom bakteri, direplikasi secara pasif setiap kali sel membelah.'],
        ['Ukuran ledakan (burst size)', 'Jumlah virion baru yang dilepaskan ketika satu sel terinfeksi lisis; sekitar 100–200 untuk T4.'],
        ['Periode laten', 'Waktu dari infeksi sampai lisis; sekitar 25 menit untuk T4 pada 37 °C.'],
        ['Induksi', 'Peralihan dari lisogeni ke siklus litik, biasanya dipicu oleh kerusakan DNA seperti sinar UV.'],
      ],
    },
    misconceptions: {
      en: [
        ['Viruses are tiny cells.', 'A virus has no cytoplasm, membrane-bound organelles, ribosomes or metabolism. Outside a host it is an inert particle; it only "comes alive" by using a cell’s machinery.'],
        ['Antibiotics can cure a viral infection such as flu or COVID-19.', 'Antibiotics attack bacterial cell walls and ribosomes. Viruses have neither, so antibiotics are useless against them; only antivirals that block a replication stage, or vaccines, help.'],
        ['A virus grows and then divides like a bacterium.', 'Viruses never grow or divide. Genomes and coat proteins are made separately in the host and then self-assemble, so hundreds of virions appear at once in a burst rather than by doubling.'],
        ['Once a cell is infected it is always destroyed quickly.', 'In the lysogenic cycle the host cell survives and keeps dividing for many generations; the prophage only becomes destructive after induction.'],
      ],
      id: [
        ['Virus adalah sel yang sangat kecil.', 'Virus tidak mempunyai sitoplasma, organel bermembran, ribosom, atau metabolisme. Di luar inang virus hanyalah partikel lembam; virus hanya "hidup" dengan memakai perangkat sel.'],
        ['Antibiotik dapat menyembuhkan infeksi virus seperti flu atau COVID-19.', 'Antibiotik menyerang dinding sel dan ribosom bakteri. Virus tidak memiliki keduanya, sehingga antibiotik tidak berguna; hanya antivirus yang menghambat tahap replikasi, atau vaksin, yang membantu.'],
        ['Virus tumbuh lalu membelah seperti bakteri.', 'Virus tidak pernah tumbuh atau membelah. Genom dan protein selubung dibuat terpisah di dalam inang lalu merakit diri, sehingga ratusan virion muncul sekaligus dalam satu ledakan, bukan dengan penggandaan.'],
        ['Sel yang terinfeksi selalu cepat hancur.', 'Dalam siklus lisogenik sel inang bertahan dan terus membelah selama banyak generasi; profag baru merusak setelah induksi.'],
      ],
    },
    realWorld: {
      en: [
        'Phage therapy uses lytic bacteriophages to treat antibiotic-resistant infections; a phage cocktail saved a patient with a drug-resistant Acinetobacter infection in 2016.',
        'The cholera toxin gene is carried by a prophage (CTXφ): Vibrio cholerae only causes severe disease when it is lysogenic for this phage.',
        'Oseltamivir (Tamiflu) blocks the release stage of influenza, while acyclovir blocks the replication stage of herpes viruses: the same ideas as substances D and B in the sim.',
        'HIV integrates into human DNA as a provirus, the lysogenic strategy in a human host, which is why antiretroviral drugs control but cannot yet cure the infection.',
        'Dairy producers monitor phages closely because a lytic outbreak can wipe out the Lactococcus starter culture in a cheese vat within hours.',
      ],
      id: [
        'Terapi fag memakai bakteriofag litik untuk mengobati infeksi yang resisten antibiotik; koktail fag menyelamatkan pasien dengan infeksi Acinetobacter resisten obat pada 2016.',
        'Gen toksin kolera dibawa oleh profag (CTXφ): Vibrio cholerae hanya menyebabkan penyakit berat jika lisogenik terhadap fag ini.',
        'Oseltamivir (Tamiflu) menghambat tahap pelepasan virus influenza, sementara asiklovir menghambat tahap replikasi virus herpes: gagasan yang sama dengan zat D dan B dalam simulasi.',
        'HIV berintegrasi ke DNA manusia sebagai provirus, strategi lisogenik pada inang manusia, sehingga obat antiretroviral mengendalikan tetapi belum dapat menyembuhkan infeksi.',
        'Produsen susu memantau fag dengan ketat karena wabah litik dapat memusnahkan kultur starter Lactococcus dalam tangki keju dalam hitungan jam.',
      ],
    },
    questions: {
      en: [
        { q: 'A culture starts with 10 virions and the burst size is 150. Assuming every virion infects a cell, how many free virions are there after two complete lytic cycles, and how long does that take for T4?', a: 'After one cycle 10 × 150 = 1500; after two, 1500 × 150 = 225 000 virions. With a 25 min latent period two cycles take about 50 minutes.' },
        { q: 'After 80 minutes the lambda cells without UV light have grown from 100 to about 635, while with UV light all of them have burst. Explain the difference.', a: 'Without UV the viral DNA sleeps in the DNA of the cell and is copied at every division, so the cells grow normally. UV damages the DNA and wakes the prophage. It cuts itself out, new phages are built and the cells burst after about 53 minutes.' },
        { q: 'A drug blocks the assembly stage. Will the cells that are already infected survive? Will new cells be infected?', a: 'Infected cells still have their metabolism hijacked and generally die, but they release no infectious virions because capsids cannot assemble. Since no new virions appear, uninfected cells stop being infected once the existing free virus is used up.' },
        { q: 'Why does a doctor refuse to prescribe antibiotics for a viral sore throat?', a: 'Antibiotics act on bacterial cell walls, ribosomes or enzymes. A virus has none of these; it uses the human cell’s machinery. Antibiotics would not shorten the illness and would only promote antibiotic resistance.' },
      ],
      id: [
        { q: 'Sebuah kultur dimulai dengan 10 virion dan ukuran ledakan 150. Jika setiap virion menginfeksi satu sel, berapa virion bebas setelah dua siklus litik lengkap, dan berapa lama waktu yang dibutuhkan untuk T4?', a: 'Setelah satu siklus 10 × 150 = 1500; setelah dua siklus 1500 × 150 = 225.000 virion. Dengan periode laten 25 menit, dua siklus memakan waktu sekitar 50 menit.' },
        { q: 'Setelah 80 menit sel lambda tanpa sinar UV bertambah dari 100 menjadi sekitar 635, sedangkan dengan sinar UV semuanya pecah. Jelaskan perbedaannya.', a: 'Tanpa UV, DNA virus tidur di dalam DNA sel dan disalin pada setiap pembelahan, sehingga sel tumbuh normal. UV merusak DNA dan membangunkan profag. Profag memotong dirinya keluar, fag baru dirakit, dan sel pecah setelah sekitar 53 menit.' },
        { q: 'Suatu obat menghambat tahap perakitan. Apakah sel yang sudah terinfeksi akan selamat? Apakah sel baru akan terinfeksi?', a: 'Sel yang terinfeksi tetap dibajak metabolismenya dan umumnya mati, tetapi tidak melepaskan virion infektif karena kapsid tidak dapat dirakit. Karena tidak ada virion baru, sel yang belum terinfeksi berhenti terinfeksi setelah virus bebas yang ada habis terpakai.' },
        { q: 'Mengapa dokter menolak meresepkan antibiotik untuk radang tenggorokan akibat virus?', a: 'Antibiotik bekerja pada dinding sel, ribosom, atau enzim bakteri. Virus tidak memiliki semuanya; virus memakai perangkat sel manusia. Antibiotik tidak akan mempersingkat sakit dan hanya mendorong resistensi antibiotik.' },
      ],
    },
    quiz: {
      en: [
        { q: 'T4 cells that were broken open after 10 minutes contained about 20 copies of phage DNA but no finished phage. Why?', options: [
          { text: 'The parts are made first and put together later', why: 'The phage that entered has come apart. For a time there is no complete virus anywhere.', right: true },
          { text: 'The phages were too small to be counted', why: 'After 18 minutes the same method found them.' },
          { text: 'The phage was still growing', why: 'Viruses do not grow. They are assembled at full size.' },
        ] },
        { q: 'A new medicine is tested on infected cells. Inside the cells there is much viral genome but not one finished virus. Which step does it stop?', options: [
          { text: 'Entering the cell', why: 'Then there would be no viral genome inside, as with substance A.' },
          { text: 'Leaving the cell', why: 'Then finished viruses would pile up inside, as with substance D.' },
          { text: 'Building the particles', why: 'This is the picture of substance C.', right: true },
        ] },
        { q: 'Phage X makes 60 phages in 34 minutes, T4 makes 150 in 25 minutes. Ten phages of each find cells. About how many are there after two rounds?', options: [
          { text: 'X 1,200 and T4 3,000', why: 'That adds the rounds. Each new phage makes a full burst again.' },
          { text: 'X 36,000 and T4 225,000', why: '10 × 60 × 60 and 10 × 150 × 150, and T4 needs only 50 minutes for it.', right: true },
          { text: 'X 600 and T4 1,500', why: 'That is the number after one round.' },
        ] },
      ],
      id: [
        { q: 'Sel T4 yang dipecahkan setelah 10 menit berisi sekitar 20 salinan DNA fag tetapi tidak ada fag jadi. Mengapa?', options: [
          { text: 'Bagian-bagiannya dibuat dulu, baru kemudian dirakit', why: 'Fag yang masuk sudah terurai. Selama beberapa waktu tidak ada virus utuh di mana pun.', right: true },
          { text: 'Fagnya terlalu kecil untuk dihitung', why: 'Setelah 18 menit cara yang sama menemukannya.' },
          { text: 'Fagnya masih tumbuh', why: 'Virus tidak tumbuh. Virus dirakit langsung dalam ukuran penuh.' },
        ] },
        { q: 'Obat baru diuji pada sel yang terinfeksi. Di dalam sel ada banyak genom virus tetapi tidak satu pun virus jadi. Tahap mana yang dihentikannya?', options: [
          { text: 'Masuk ke sel', why: 'Jika begitu, tidak ada genom virus di dalam, seperti pada zat A.' },
          { text: 'Keluar dari sel', why: 'Jika begitu, virus jadi menumpuk di dalam, seperti pada zat D.' },
          { text: 'Merakit partikel', why: 'Inilah gambaran zat C.', right: true },
        ] },
        { q: 'Fag X menghasilkan 60 fag dalam 34 menit, T4 menghasilkan 150 dalam 25 menit. Sepuluh fag masing-masing menemukan sel. Kira-kira berapa banyak setelah dua putaran?', options: [
          { text: 'X 1.200 dan T4 3.000', why: 'Itu menjumlahkan putarannya. Setiap fag baru kembali menghasilkan satu ledakan penuh.' },
          { text: 'X 36.000 dan T4 225.000', why: '10 × 60 × 60 dan 10 × 150 × 150, dan T4 hanya perlu 50 menit.', right: true },
          { text: 'X 600 dan T4 1.500', why: 'Itu jumlah setelah satu putaran.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils reconstruct the steps of virus multiplication from counts inside and outside the cell.',
        time: '60 to 80 minutes',
        before: 'Fold a sheet of paper into a small box. A copying machine with the plan makes many parts at once: compare this with a cell that divides into two.',
        during: 'The meters show means of many cells, so 11 phages outside at minute 23 means that a few cells have already burst. For substances A to D let pupils first fill in what they expect.',
        after: 'Discuss why nobody should take antibiotics for a cold, and why a virus medicine must be taken early.',
        answers: [
          'Minutes 0, 10, 20, 24, 28, 40. DNA inside: 0, 20, 127, 138, 5, 0. Finished phages inside: 0, 0, 43, 96, 3, 0. Outside: 1, 0, 0, 38, 147, 150. Half of the cells have burst at 25 minutes (62.5%).',
          '150 phages from one cell within 25 minutes; a bacterium makes 2 out of 1 in 30 minutes. Viruses are assembled in large numbers, they do not divide.',
          'A stops entering: no DNA inside, the cells live and divide (252 cells). B stops copying: 1 DNA. C stops building: 200 DNA, no phage. D stops bursting: 300 phages inside, none outside. With B, C and D the cells no longer divide.',
          'Lambda without UV: the 100 cells have become about 635, and each carries the phage DNA. With UV: 0 cells and 150 phages per cell.',
          'X: half of the cells burst at 34 minutes (57%), 60 phages per cell.',
          '1,000 T4 phages: the bacteria are gone after about 107 minutes; X needs about 175 minutes.',
          'Try this 1: 150 and 300; they pile up. Try this 2: inside from about 32 minutes, outside from about 45 minutes, so 13 minutes later. Try this 3: about 26 minutes earlier (81 instead of 107).',
        ],
        listen: '“The virus divides.” Ask for the moment in the film when one phage becomes two.',
        oneDevice: 'Stop the film every 4 minutes. Three pupils stand for the three meters and hold up their numbers; the class guesses the next ones.',
      },
      id: {
        goal: 'Siswa menyusun kembali tahap perkembangbiakan virus dari hitungan di dalam dan di luar sel.',
        time: '60 sampai 80 menit',
        before: 'Lipat selembar kertas menjadi kotak kecil. Mesin fotokopi dengan rancangannya membuat banyak bagian sekaligus: bandingkan dengan sel yang membelah menjadi dua.',
        during: 'Alat menunjukkan rata-rata banyak sel, jadi 11 fag di luar pada menit 23 berarti beberapa sel sudah pecah. Untuk zat A sampai D, minta siswa menuliskan dulu apa yang mereka duga.',
        after: 'Diskusikan mengapa orang tidak perlu minum antibiotik saat pilek, dan mengapa obat antivirus harus diminum sejak awal.',
        answers: [
          'Menit 0, 10, 20, 24, 28, 40. DNA di dalam: 0, 20, 127, 138, 5, 0. Fag jadi di dalam: 0, 0, 43, 96, 3, 0. Di luar: 1, 0, 0, 38, 147, 150. Separuh sel sudah pecah pada menit 25 (62,5%).',
          '150 fag dari satu sel dalam 25 menit; satu bakteri menjadi 2 dalam 30 menit. Virus dirakit dalam jumlah besar, tidak membelah.',
          'A menghentikan masuknya: tidak ada DNA di dalam, sel hidup dan membelah (252 sel). B menghentikan penyalinan: 1 DNA. C menghentikan perakitan: 200 DNA, tanpa fag. D menghentikan pemecahan: 300 fag di dalam, tidak ada di luar. Pada B, C, dan D sel tidak membelah lagi.',
          'Lambda tanpa UV: 100 sel menjadi sekitar 635, dan masing-masing membawa DNA fag. Dengan UV: 0 sel dan 150 fag per sel.',
          'X: separuh sel pecah pada menit 34 (57%), 60 fag per sel.',
          '1.000 fag T4: bakteri habis setelah sekitar 107 menit; X perlu sekitar 175 menit.',
          'Coba ini 1: 150 dan 300; fagnya menumpuk. Coba ini 2: di dalam mulai sekitar menit 32, di luar mulai sekitar menit 45, jadi 13 menit kemudian. Coba ini 3: sekitar 26 menit lebih cepat (81, bukan 107).',
        ],
        listen: '“Virus membelah.” Tanyakan pada saat mana dalam film satu fag menjadi dua.',
        oneDevice: 'Hentikan film setiap 4 menit. Tiga siswa mewakili tiga alat ukur dan mengangkat angkanya; kelas menebak angka berikutnya.',
      },
    },
  },
};
