// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Show that the same illness spreads differently when people meet in a different way.',
      'Find the range in which a small change in the chance of infection makes a large outbreak possible.',
      'Compare three ways to use a small number of vaccine doses.',
      'Explain why results that depend on chance must be repeated.',
    ],
    id: [
      'Menunjukkan bahwa penyakit yang sama menyebar secara berbeda jika cara orang bertemu berbeda.',
      'Menemukan rentang ketika perubahan kecil pada peluang penularan memungkinkan wabah besar.',
      'Membandingkan tiga cara memakai sedikit dosis vaksin.',
      'Menjelaskan mengapa hasil yang bergantung pada kebetulan harus diulang.',
    ],
  },
  tryThis: {
    en: [
      'One village, 15%, day 100: compare village 1 and village 2. How can the same illness end so differently?',
      'Ten villages, 15%, day 100: compare people who meet only near neighbours with those who also know a few far away.',
      'A few people know very many, ten villages, 20%, 20% vaccinated: compare people chosen by lot with a friend of each person drawn.',
    ],
    id: [
      'Satu desa, 15%, hari ke-100: bandingkan desa 1 dan desa 2. Mengapa penyakit yang sama bisa berakhir sangat berbeda?',
      'Sepuluh desa, 15%, hari ke-100: bandingkan orang yang hanya bertemu tetangga dekat dengan yang juga kenal beberapa orang jauh.',
      'Beberapa orang kenal sangat banyak, sepuluh desa, 20%, 20% divaksin: bandingkan orang yang diundi dengan seorang teman dari tiap orang yang diundi.',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'Epidemiologists sort a population into three groups: Susceptible people who could catch the disease, Infected people who can pass it on, and Recovered (or removed) people who are immune. In the classic SIR model everyone mixes with everyone, and the fate of an outbreak hangs on the basic reproduction number R₀, the average number of people one case infects in a fully susceptible population. If R₀ is above 1 the outbreak grows; if it is below 1 it fizzles. As people recover and become immune, each case finds fewer susceptible contacts, the effective reproduction number falls, and the epidemic peaks and dies out even though some susceptible people remain: that is herd immunity.',
        'Real people do not mix with everyone. They meet along a web of contacts. The sim draws such a web for a village of 200 people with four contacts each on average. You choose how it is made. By chance: any two people may know each other. Only near neighbours: everybody knows the two people on either side of them in a ring. Neighbours and a few far away: about one tie in ten is moved to somebody at random, an idea Duncan Watts and Steven Strogatz published in 1998. A few people know very many: newcomers prefer to befriend people who already have many friends, as in the model of Albert-László Barabási and Réka Albert of 1999. The number of ties is almost the same each time. Only the pattern differs.',
        'One person brings the illness. Everybody who catches it is ill for five days and may infect each contact on each of these days. With a chance of 15% per day, a contact is infected within five days with a probability of 1 − 0.85⁵, about 56%. An outbreak can grow if each ill person infects more than one other on average. In the village with contacts by chance that begins at about 6% per day. Even above this limit many outbreaks die at once, because the first person happens to infect nobody. That is why the sim can show ten villages side by side. The same village number always gives the same result, so you and your friends can compare.',
        'Vaccination takes away paths. It protects the vaccinated and also those behind them. Who gets the dose matters most when a few people have very many contacts. But who knows these people? In 2003 Reuven Cohen, Shlomo Havlin and Daniel ben-Avraham proposed a trick: draw people by lot and vaccinate a friend of each. Popular people are friends of many, so they are named often. The sim leaves out a lot: the vaccine always works, nobody stays at home when ill, contacts are the same every day and nobody dies or loses immunity. The illness is invented. Do not read the numbers as a forecast for a real disease.',
      ],
      id: [
        'Ahli epidemiologi membagi populasi menjadi tiga kelompok: orang Rentan (Susceptible) yang bisa tertular, orang Terinfeksi (Infected) yang bisa menularkan, dan orang Pulih (Recovered) yang kebal. Dalam model SIR klasik semua orang bercampur dengan semua orang, dan nasib wabah bergantung pada bilangan reproduksi dasar R₀, yaitu rata-rata jumlah orang yang ditulari oleh satu kasus dalam populasi yang seluruhnya rentan. Jika R₀ di atas 1 wabah membesar; jika di bawah 1 wabah padam. Saat orang-orang pulih dan menjadi kebal, tiap kasus menemukan lebih sedikit kontak yang rentan, bilangan reproduksi efektif turun, dan epidemi mencapai puncak lalu mati walaupun masih ada orang rentan: itulah kekebalan kelompok.',
        'Orang sungguhan tidak bercampur dengan semua orang. Mereka bertemu lewat jaring kontak. Simulasi ini menggambar jaring seperti itu untuk sebuah desa berisi 200 orang dengan rata-rata empat kontak per orang. Kamu memilih cara membuatnya. Secara acak: dua orang mana pun bisa saling kenal. Hanya tetangga dekat: setiap orang mengenal dua orang di setiap sisinya dalam sebuah lingkaran. Tetangga dan beberapa yang jauh: sekitar satu dari sepuluh ikatan dipindahkan ke orang acak, gagasan yang diterbitkan Duncan Watts dan Steven Strogatz pada tahun 1998. Beberapa orang kenal sangat banyak: pendatang baru lebih suka berteman dengan orang yang sudah punya banyak teman, seperti dalam model Albert-László Barabási dan Réka Albert tahun 1999. Jumlah ikatannya hampir selalu sama. Hanya polanya yang berbeda.',
        'Satu orang membawa penyakit. Setiap orang yang tertular sakit selama lima hari dan bisa menulari setiap kontaknya pada masing-masing hari itu. Dengan peluang 15% per hari, satu kontak tertular dalam lima hari dengan peluang 1 − 0,85⁵, sekitar 56%. Wabah bisa membesar jika setiap orang sakit menulari rata-rata lebih dari satu orang lain. Di desa dengan kontak acak, itu mulai terjadi pada sekitar 6% per hari. Bahkan di atas batas ini banyak wabah langsung padam, karena orang pertama kebetulan tidak menulari siapa pun. Itulah sebabnya simulasi bisa menampilkan sepuluh desa berdampingan. Nomor desa yang sama selalu memberi hasil yang sama, sehingga kamu dan temanmu bisa membandingkan.',
        'Vaksinasi menutup jalur. Vaksin melindungi yang divaksin dan juga orang di belakangnya. Siapa yang mendapat dosis paling penting ketika beberapa orang punya sangat banyak kontak. Tetapi siapa yang tahu orang-orang itu? Pada tahun 2003 Reuven Cohen, Shlomo Havlin, dan Daniel ben-Avraham mengusulkan sebuah cara: undi beberapa orang dan vaksin seorang teman dari masing-masing. Orang yang populer adalah teman banyak orang, jadi mereka sering disebut. Simulasi ini mengabaikan banyak hal: vaksinnya selalu berhasil, tidak ada yang tinggal di rumah saat sakit, kontaknya sama setiap hari, dan tidak ada yang meninggal atau kehilangan kekebalan. Penyakitnya rekaan. Jangan membaca angkanya sebagai ramalan untuk penyakit sungguhan.',
      ],
    },
    figure: {
      caption: {
        en: 'Disease travels only along edges. Infected nodes (red) can pass it to susceptible neighbours (blue); recovered nodes (green) block the path. A hub with many contacts spreads it fast, while an isolated cluster can never be reached.',
        id: 'Penyakit hanya berjalan lewat sisi. Simpul terinfeksi (merah) bisa menularkannya ke tetangga rentan (biru); simpul pulih (hijau) menghalangi jalur. Hub dengan banyak kontak menyebarkannya cepat, sedangkan klaster terpencil tidak pernah bisa dijangkau.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('SIR spread on a contact network', 'Penyebaran SIR pada jaringan kontak')}">
  <style>text{font:12px system-ui,sans-serif;fill:currentColor}.m{fill:none;stroke:currentColor;stroke-width:1.2;opacity:.45}.e{stroke:currentColor;stroke-width:1.4;opacity:.4}.f{stroke-width:2.2;fill:none}.s{font-size:10px;opacity:.75}</style>
  <g class="e">
    <line x1="60" y1="60" x2="110" y2="100"/><line x1="60" y1="60" x2="40" y2="120"/><line x1="40" y1="120" x2="110" y2="100"/>
    <line x1="110" y1="100" x2="150" y2="60"/><line x1="110" y1="100" x2="160" y2="130"/><line x1="110" y1="100" x2="90" y2="170"/>
    <line x1="160" y1="130" x2="150" y2="60"/><line x1="160" y1="130" x2="210" y2="90"/><line x1="160" y1="130" x2="200" y2="170"/>
    <line x1="160" y1="130" x2="130" y2="190"/><line x1="90" y1="170" x2="130" y2="190"/><line x1="210" y1="90" x2="250" y2="60"/>
    <line x1="200" y1="170" x2="240" y2="150"/><line x1="240" y1="150" x2="250" y2="60"/>
    <line x1="300" y1="180" x2="330" y2="150"/><line x1="300" y1="180" x2="335" y2="200"/><line x1="330" y1="150" x2="335" y2="200"/>
  </g>
  <line x1="118" y1="106" x2="152" y2="124" class="f" stroke="#ef4444" marker-end="url(#a)"/>
  <circle cx="60" cy="60" r="7" fill="#10b981"/><circle cx="40" cy="120" r="7" fill="#10b981"/>
  <circle cx="110" cy="100" r="8" fill="#ef4444"/>
  <circle cx="150" cy="60" r="7" fill="#3b82f6"/><circle cx="160" cy="130" r="9" fill="#3b82f6"/>
  <circle cx="90" cy="170" r="7" fill="#3b82f6"/><circle cx="130" cy="190" r="7" fill="#3b82f6"/>
  <circle cx="210" cy="90" r="7" fill="#3b82f6"/><circle cx="200" cy="170" r="7" fill="#3b82f6"/>
  <circle cx="250" cy="60" r="7" fill="#3b82f6"/><circle cx="240" cy="150" r="7" fill="#3b82f6"/>
  <circle cx="300" cy="180" r="7" fill="#3b82f6"/><circle cx="330" cy="150" r="7" fill="#3b82f6"/><circle cx="335" cy="200" r="7" fill="#3b82f6"/>
  <text x="112" y="88" class="s" fill="#ef4444">${L('infected', 'terinfeksi')}</text>
  <text x="168" y="118" class="s">${L('hub: 5 contacts', 'hub: 5 kontak')}</text>
  <text x="14" y="42" class="s" fill="#10b981">${L('recovered: immune,', 'pulih: kebal,')}</text>
  <text x="14" y="54" class="s" fill="#10b981">${L('path blocked', 'jalur terhalang')}</text>
  <text x="278" y="118" class="s">${L('isolated cluster:', 'klaster terpencil:')}</text>
  <text x="278" y="130" class="s">${L('unreachable', 'tak terjangkau')}</text>
  <text x="14" y="212" class="s">${L('each day: every red dot may infect each', 'tiap hari: titik merah bisa menulari tiap')}</text>
  <text x="14" y="224" class="s">${L('blue neighbour; green after five days', 'tetangga biru; hijau setelah lima hari')}</text>
  <circle cx="190" cy="26" r="5" fill="#3b82f6"/><text x="200" y="30" class="s">S</text>
  <circle cx="226" cy="26" r="5" fill="#ef4444"/><text x="236" y="30" class="s">I</text>
  <circle cx="258" cy="26" r="5" fill="#10b981"/><text x="268" y="30" class="s">R</text>
  <defs><marker id="a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Infection spreads only along contacts, so the structure of the contact network shapes an epidemic as much as the pathogen does.',
        'There is a threshold: an outbreak can take off when each ill person infects more than one other on average.',
        'Fewer contacts and a lower chance of infection per contact both push an epidemic towards the threshold and below it.',
        'Outcomes are random: the same settings can give a fizzle or a large outbreak, so repeat runs are essential.',
        'As recovered, immune people accumulate they block transmission paths, and the epidemic ends while susceptible people still remain: herd immunity.',
      ],
      id: [
        'Infeksi hanya menyebar lewat kontak, sehingga struktur jaringan kontak membentuk epidemi sama besarnya dengan patogen itu sendiri.',
        'Ada ambang: wabah bisa membesar ketika setiap orang sakit menulari rata-rata lebih dari satu orang lain.',
        'Kontak yang lebih sedikit dan peluang penularan yang lebih kecil sama-sama menekan epidemi menuju ambang dan ke bawahnya.',
        'Hasilnya acak: pengaturan yang sama bisa menghasilkan wabah yang padam atau wabah besar, sehingga pengulangan sangat penting.',
        'Saat orang pulih yang kebal menumpuk, mereka menutup jalur penularan, dan epidemi berakhir walaupun masih ada orang rentan: kekebalan kelompok.',
      ],
    },
    vocabulary: {
      en: [
        ['SIR model', 'A model that tracks Susceptible, Infected and Recovered people and the flows S → I → R.'],
        ['Node and edge', 'A node is one person; an edge is a contact between two people along which infection can pass.'],
        ['Degree', 'The number of edges a node has, that is, how many contacts a person has.'],
        ['Basic reproduction number (R₀)', 'The average number of new cases one infected person causes in a fully susceptible population.'],
        ['Herd immunity', 'The state in which enough people are immune that each case infects fewer than one other person, so the outbreak declines.'],
        ['Epidemic threshold', 'The combination of transmissibility and contacts above which an outbreak can grow rather than fizzle.'],
        ['Percolation', 'Whether a network has a connected path spanning most of it; below a critical average degree it breaks into small islands.'],
        ['Stochastic', 'Governed by chance; a stochastic model gives a different outcome every run even with identical settings.'],
      ],
      id: [
        ['Model SIR', 'Model yang melacak orang Rentan (S), Terinfeksi (I), dan Pulih (R) serta aliran S → I → R.'],
        ['Simpul dan sisi', 'Simpul adalah satu orang; sisi adalah kontak antara dua orang yang bisa dilalui infeksi.'],
        ['Derajat', 'Jumlah sisi yang dimiliki sebuah simpul, yaitu berapa banyak kontak yang dimiliki seseorang.'],
        ['Bilangan reproduksi dasar (R₀)', 'Rata-rata jumlah kasus baru yang ditimbulkan satu orang terinfeksi dalam populasi yang seluruhnya rentan.'],
        ['Kekebalan kelompok', 'Keadaan ketika cukup banyak orang kebal sehingga tiap kasus menulari kurang dari satu orang lain, dan wabah pun menurun.'],
        ['Ambang epidemi', 'Kombinasi daya tular dan kontak yang di atasnya wabah bisa membesar, bukan padam.'],
        ['Perkolasi', 'Apakah sebuah jaringan memiliki jalur terhubung yang mencakup sebagian besarnya; di bawah derajat rata-rata kritis jaringan pecah menjadi pulau-pulau kecil.'],
        ['Stokastik', 'Diatur oleh peluang; model stokastik memberi hasil berbeda setiap kali dijalankan walaupun pengaturannya identik.'],
      ],
    },
    misconceptions: {
      en: [
        ['R₀ is a fixed property of a virus.', 'It depends just as much on the population: how many contacts people have and how they behave. The same virus has a different R₀ in a crowded city and a scattered village, which is why changing the way people meet in the sim changes the outcome.'],
        ['If the disease is above threshold, a big outbreak is guaranteed.', 'Early on, with only one or two infected people, chance dominates. The first case may recover before infecting anyone, so even strongly transmissible diseases often fizzle. In the lab at 15%, the illness dies out at once in three of the ten villages.'],
        ['Herd immunity means the disease has disappeared or that everyone is immune.', 'It means enough people are immune that each case infects fewer than one other, so the outbreak shrinks. Some susceptible people remain and can still be infected during the decline.'],
        ['Doubling the infection probability doubles the size of the outbreak.', 'The response is strongly non-linear: below threshold almost nothing happens, just above it the final size jumps, and at high values it saturates because nearly everyone reachable is already infected.'],
      ],
      id: [
        ['R₀ adalah sifat tetap sebuah virus.', 'R₀ sama bergantungnya pada populasi: berapa banyak kontak yang dimiliki orang dan bagaimana mereka berperilaku. Virus yang sama memiliki R₀ berbeda di kota padat dan di desa yang tersebar, itulah sebabnya mengubah cara orang bertemu di simulasi mengubah hasilnya.'],
        ['Jika penyakit di atas ambang, wabah besar pasti terjadi.', 'Di awal, dengan hanya satu atau dua orang terinfeksi, peluang yang berkuasa. Kasus pertama bisa pulih sebelum menulari siapa pun, sehingga penyakit yang sangat menular pun sering padam. Di lab pada 15%, penyakitnya langsung padam di tiga dari sepuluh desa.'],
        ['Kekebalan kelompok berarti penyakit sudah hilang atau semua orang kebal.', 'Artinya cukup banyak orang kebal sehingga tiap kasus menulari kurang dari satu orang lain, dan wabah menyusut. Masih ada orang rentan yang tetap bisa tertular selama penurunan itu.'],
        ['Menggandakan peluang infeksi menggandakan ukuran wabah.', 'Responsnya sangat tak linear: di bawah ambang hampir tidak terjadi apa-apa, tepat di atasnya ukuran akhir melonjak, dan pada nilai tinggi hasilnya jenuh karena hampir semua orang yang terjangkau sudah terinfeksi.'],
      ],
    },
    realWorld: {
      en: [
        'Contact tracing is network epidemiology in practice: health workers follow the edges from each case to find who may have been exposed.',
        'Super-spreading events, in which one person at a crowded gathering infects dozens, show how a high-degree node drives an outbreak; for many diseases a minority of cases cause most transmissions.',
        'Smallpox was eradicated partly through ring vaccination, immunising the contacts of each case to cut the edges around it rather than vaccinating everyone.',
        'School closures and gathering limits during COVID-19 worked by lowering the average degree of the contact network.',
      ],
      id: [
        'Pelacakan kontak adalah epidemiologi jaringan dalam praktik: petugas kesehatan mengikuti sisi-sisi dari tiap kasus untuk menemukan siapa yang mungkin terpapar.',
        'Peristiwa penularan super, ketika satu orang di kerumunan menulari puluhan orang, menunjukkan bagaimana simpul berderajat tinggi mendorong wabah; pada banyak penyakit, sebagian kecil kasus menyebabkan sebagian besar penularan.',
        'Cacar diberantas antara lain lewat vaksinasi cincin, mengimunisasi kontak-kontak dari tiap kasus untuk memutus sisi-sisi di sekitarnya, bukan memvaksinasi semua orang.',
        'Penutupan sekolah dan pembatasan kerumunan selama COVID-19 bekerja dengan menurunkan derajat rata-rata jaringan kontak.',
      ],
    },
    questions: {
      en: [
        { q: 'With a chance of 15% per day a contact is infected within five days with a probability of about 56%. How large is it if ill people stay at home after one day?', a: 'Only one day of contact is left, so the probability falls to 15%. With about four further contacts each ill person infects 4 × 0.15 = 0.6 others on average, fewer than one. Most outbreaks then stay small.' },
        { q: 'Everybody has four contacts, whether they know only near neighbours or also a few people far away. Why does the illness spread so much less among near neighbours?', a: 'The neighbours of an ill person also know each other. Much of the time the illness meets people who have already had it. It creeps along the ring and can move on only at its two ends. A single far tie lets it start again in a place where everybody can still catch it.' },
        { q: 'In the village with contacts by chance, a chance of 20% per day means that each ill person first infects about 2.7 others. What share must be immune so that this falls below one?', a: 'With a share s immune, 2.7 × (1 − s) must be less than 1, so s must be more than 1 − 1/2.7 = 0.63, about 63%. In the lab the outbreaks indeed become small at about 60% vaccinated by lot.' },
      ],
      id: [
        { q: 'Dengan peluang 15% per hari, satu kontak tertular dalam lima hari dengan peluang sekitar 56%. Berapa peluangnya jika orang sakit tinggal di rumah setelah satu hari?', a: 'Hanya tersisa satu hari kontak, sehingga peluangnya turun menjadi 15%. Dengan sekitar empat kontak lain, setiap orang sakit menulari rata-rata 4 × 0,15 = 0,6 orang lain, kurang dari satu. Kebanyakan wabah kemudian tetap kecil.' },
        { q: 'Setiap orang punya empat kontak, baik yang hanya kenal tetangga dekat maupun yang juga kenal beberapa orang jauh. Mengapa penyakit jauh lebih sedikit menyebar di antara tetangga dekat?', a: 'Tetangga orang yang sakit juga saling kenal. Sering kali penyakit bertemu orang yang sudah pernah tertular. Penyakit merayap sepanjang lingkaran dan hanya bisa maju di kedua ujungnya. Satu ikatan jauh membuatnya mulai lagi di tempat yang semua orangnya masih bisa tertular.' },
        { q: 'Di desa dengan kontak acak, peluang 20% per hari berarti setiap orang sakit mula-mula menulari sekitar 2,7 orang lain. Berapa bagian yang harus kebal agar angka ini turun di bawah satu?', a: 'Jika bagian s kebal, 2,7 × (1 − s) harus kurang dari 1, jadi s harus lebih dari 1 − 1/2,7 = 0,63, sekitar 63%. Di lab, wabah memang menjadi kecil pada sekitar 60% yang divaksin lewat undian.' },
      ],
    },
    quiz: {
      en: [
        { q: 'In the lab at 15%, village 1 ends with 1 person ill and village 2 with 163. Both have the same kind of contacts. What is the best explanation?', options: [
          { text: 'In village 1 the illness is less infectious', why: 'The chance is 15% per contact and day in both villages.' },
          { text: 'With one ill person, chance decides whether it spreads', why: 'The first person may recover before infecting anybody. Once many are ill, such luck hardly matters any more.', right: true },
          { text: 'The people of village 1 were immune', why: 'Nobody was vaccinated, and nobody was immune at the start.' },
        ] },
        { q: 'A few people know very many. There are doses for one person in five. What protects the village best?', options: [
          { text: 'Draw people by lot', why: 'Most doses then go to people with few contacts. In the lab about 94 people on average still catch it.' },
          { text: 'Give the doses to the people with most contacts', why: 'This cuts most paths at once. In the lab only 2 to 3 people on average catch it.', right: true },
          { text: 'It makes no difference, the number of doses is the same', why: 'The number of doses is the same, but not the number of paths they close.' },
        ] },
        { q: 'A computer virus spreads by e-mail. You can protect only a few computers and do not know who writes to whom. What is a good plan?', options: [
          { text: 'Protect computers drawn by lot', why: 'That works, but most of these computers have few contacts.' },
          { text: 'Wait until you see which computers fall ill first', why: 'Then the well connected ones have already passed the virus on.' },
          { text: 'Draw some users and protect one contact of each', why: 'Someone with many contacts is named often. You reach the hubs without knowing the whole network.', right: true },
        ] },
      ],
      id: [
        { q: 'Di lab pada 15%, desa 1 berakhir dengan 1 orang tertular dan desa 2 dengan 163. Cara orang bertemu di keduanya sama. Apa penjelasan terbaiknya?', options: [
          { text: 'Di desa 1 penyakitnya kurang menular', why: 'Peluangnya 15% per kontak per hari di kedua desa.' },
          { text: 'Dengan satu orang sakit, kebetulan yang menentukan apakah penyakit menyebar', why: 'Orang pertama bisa sembuh sebelum menulari siapa pun. Setelah banyak yang sakit, keberuntungan seperti itu hampir tidak berarti lagi.', right: true },
          { text: 'Orang di desa 1 sudah kebal', why: 'Tidak ada yang divaksin, dan tidak ada yang kebal di awal.' },
        ] },
        { q: 'Beberapa orang kenal sangat banyak. Dosis hanya cukup untuk satu dari lima orang. Apa yang paling melindungi desa?', options: [
          { text: 'Mengundi orang', why: 'Sebagian besar dosis jatuh pada orang yang kontaknya sedikit. Di lab, rata-rata sekitar 94 orang tetap tertular.' },
          { text: 'Memberi dosis kepada orang yang paling banyak kontaknya', why: 'Ini memutus paling banyak jalur sekaligus. Di lab, rata-rata hanya 2 sampai 3 orang yang tertular.', right: true },
          { text: 'Tidak ada bedanya, jumlah dosisnya sama', why: 'Jumlah dosisnya sama, tetapi jumlah jalur yang ditutup tidak sama.' },
        ] },
        { q: 'Virus komputer menyebar lewat surel. Kamu hanya bisa melindungi beberapa komputer dan tidak tahu siapa menulis kepada siapa. Apa rencana yang baik?', options: [
          { text: 'Melindungi komputer yang diundi', why: 'Itu ada gunanya, tetapi sebagian besar komputer ini punya sedikit kontak.' },
          { text: 'Menunggu sampai terlihat komputer mana yang terkena lebih dulu', why: 'Saat itu komputer yang banyak kontaknya sudah meneruskan virus.' },
          { text: 'Mengundi beberapa pengguna dan melindungi satu kontak dari masing-masing', why: 'Orang dengan banyak kontak sering disebut. Kamu mencapai pusat jaringan tanpa mengetahui seluruh jaringannya.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils see that the pattern of contacts and plain chance shape an outbreak as much as the illness itself.',
        time: '80 minutes',
        before: 'Everybody writes down the names of two people they talked to today. Who is named most often? Let volunteers only read out numbers, not names, so that nobody is put on the spot.',
        during: 'Always compare ten villages, never two single runs. Some pupils may have lost relatives to an epidemic; say beforehand that the illness here is invented.',
        after: 'Let the groups present their advice to the village council. Ask: is it fair to vaccinate the best connected first and not the weakest? Numbers alone do not settle this.',
        answers: [
          'All at day 100. Villages 1 to 5, by chance, 15%: 1, 163, 1, 169, 172 people; most ill at once 1, 64, 1, 68, 92.',
          'Ten villages, by chance, 2, 5, 10, 15, 20, 40%: on average 1.1, 3.0, 53.2, 116.6, 128.6, 175.6 people. It changes most between 5 and 15%.',
          'Illness X: 104.1 people on average, 7 villages with 20 or more. The chance is 12%; 11 to 13% is a good answer.',
          '15%: near neighbours 23.9, with a few far away 128.2. The long ties carry the illness to places where nobody is immune yet.',
          'A few know very many, 20%, 20% vaccinated: by lot 94.4, most contacts 2.4, a friend of each 10.0; without vaccine 166.9. In these villages a person has 4 contacts on average, a friend of a person almost 10.',
          'By chance, 20%, by lot 0, 20, 40, 60, 80%: 128.6, 95.2, 56.6, 15.1, 1.8. Of the people without vaccine 64, 60, 47, 19 and 5% catch it, so they are safer too.',
          'Try this 1: 1 and 163, chance at the start. Try this 2: 23.9 and 128.2. Try this 3: 94.4 and 10.0.',
        ],
        listen: '“Vaccination helps only the vaccinated.” Compare the share of people without vaccine who catch it at 0% and at 60%.',
        oneDevice: 'Give each group one village number. Before the film runs, each group bets whether its village will have more than 20 cases. Collect the ten results on the board.',
      },
      id: {
        goal: 'Siswa melihat bahwa pola kontak dan kebetulan membentuk wabah sama besarnya dengan penyakitnya sendiri.',
        time: '80 menit',
        before: 'Setiap orang menuliskan nama dua orang yang diajak bicara hari ini. Siapa yang paling sering disebut? Minta sukarelawan hanya membacakan angka, bukan nama, agar tidak ada yang merasa disorot.',
        during: 'Selalu bandingkan sepuluh desa, jangan dua percobaan tunggal. Mungkin ada siswa yang kehilangan keluarga karena wabah; katakan sejak awal bahwa penyakit di sini rekaan.',
        after: 'Minta kelompok menyampaikan sarannya kepada dewan desa. Tanyakan: apakah adil memvaksin yang paling banyak kontaknya lebih dahulu, bukan yang paling lemah? Angka saja tidak dapat memutuskannya.',
        answers: [
          'Semua pada hari ke-100. Desa 1 sampai 5, acak, 15%: 1, 163, 1, 169, 172 orang; sakit terbanyak 1, 64, 1, 68, 92.',
          'Sepuluh desa, acak, 2, 5, 10, 15, 20, 40%: rata-rata 1,1; 3,0; 53,2; 116,6; 128,6; 175,6 orang. Perubahan terbesar antara 5 dan 15%.',
          'Penyakit X: rata-rata 104,1 orang, 7 desa dengan 20 orang atau lebih. Peluangnya 12%; 11 sampai 13% adalah jawaban yang baik.',
          '15%: tetangga dekat 23,9; dengan beberapa yang jauh 128,2. Ikatan jauh membawa penyakit ke tempat yang belum ada orang kebal.',
          'Beberapa kenal sangat banyak, 20%, 20% divaksin: undian 94,4; kontak terbanyak 2,4; seorang teman 10,0; tanpa vaksin 166,9. Di desa-desa ini seseorang rata-rata punya 4 kontak, sedangkan teman seseorang hampir 10.',
          'Acak, 20%, undian 0, 20, 40, 60, 80%: 128,6; 95,2; 56,6; 15,1; 1,8. Dari orang yang tidak divaksin, 64, 60, 47, 19, dan 5% tertular, jadi mereka juga lebih aman.',
          'Coba ini 1: 1 dan 163, kebetulan di awal. Coba ini 2: 23,9 dan 128,2. Coba ini 3: 94,4 dan 10,0.',
        ],
        listen: '“Vaksinasi hanya membantu yang divaksin.” Bandingkan bagian orang tanpa vaksin yang tertular pada 0% dan pada 60%.',
        oneDevice: 'Beri setiap kelompok satu nomor desa. Sebelum film diputar, setiap kelompok menebak apakah desanya akan punya lebih dari 20 kasus. Kumpulkan sepuluh hasilnya di papan tulis.',
      },
    },
  },
};
