export default {
  objectives: {
    en: [
      'Experience why direct barter requires a “double coincidence of wants” between two traders.',
      'Compare how many steps a trade takes in a barter chain versus using money as a shared medium of exchange.',
      'Explain why money prevents deadlocks and makes larger village and city markets possible.',
    ],
    id: [
      'Merasakan mengapa barter langsung membutuhkan “kecocokan keinginan ganda” antara dua pedagang.',
      'Membandingkan jumlah langkah pertukaran dalam rantai barter dibanding menggunakan uang sebagai alat tukar bersama.',
      'Menjelaskan mengapa uang mencegah kebuntuan transaksi dan memungkinkan pasar desa maupun kota berkembang.',
    ],
  },
  tryThis: {
    en: [
      'In Barter mode on 3-Step Chain, trace which stall wants Rice first, then keep swapping until you get Cloth.',
      'Select Barter Deadlock in Barter mode and try every stall. Why can nobody trade with you?',
      'Click Switch Barter / Money on Barter Deadlock. How many steps does it take to get Cloth with coins?',
    ],
    id: [
      'Pada mode Barter di Rantai 3 Langkah, cari kios yang menginginkan Beras terlebih dahulu, lalu lanjutkan bertukar hingga mendapat Kain.',
      'Pilih Barter Buntu pada mode Barter lalu coba semua kios. Mengapa tidak ada satu pun yang mau menukar barangmu?',
      'Tekan Ganti Barter / Uang pada Barter Buntu. Berapa langkah yang dibutuhkan untuk mendapat Kain dengan koin?',
    ],
  },
  learn: {
    background: {
      en: [
        'Long before coins, paper banknotes, or digital payments existed, people swapped goods directly through barter — trading fish for rice, or pottery for woven cloth. Barter works nicely when two neighbors happen to have exactly what the other wants at the same moment.',
        'In a busy market, however, barter quickly runs into a major roadblock called the double coincidence of wants: you must find someone who both HAS what you need AND WANTS what you brought. Often you have to make a long chain of intermediate swaps — or get completely stuck in a deadlock if nobody wants your item that day.',
        'Money solves this puzzle by acting as a shared medium of exchange that everyone trusts and accepts. Instead of hunting for a matching swap partner, you sell your rice to anyone for coins and immediately buy cloth from the weaver in just two quick steps.',
      ],
      id: [
        'Jauh sebelum koin, uang kertas, atau pembayaran digital ada, manusia bertukar barang secara langsung melalui barter — misalnya menukar ikan dengan beras, atau gerabah dengan kain tenun. Barter berjalan lancar jika dua orang kebetulan sama-sama menginginkan barang milik pihak lain pada saat yang sama.',
        'Namun di pasar yang ramai, barter sering terbentur kendala besar yang disebut kecocokan keinginan ganda (double coincidence of wants): kamu harus menemukan orang yang PUNYA barang yang kamu cari sekaligus MAU menerima barang yang kamu bawa. Sering kali kamu harus berputar dalam rantai tukar panjang — atau buntu sama sekali jika hari itu tak ada yang butuh barangmu.',
        'Uang memecahkan masalah ini sebagai alat tukar bersama yang dipercaya dan diterima semua orang. Alih-alih mencari pasangan tukar yang kebetulan cocok, kamu cukup menjual beras untuk mendapat uang lalu langsung membeli kain dari penenun dalam dua langkah cepat.',
      ],
    },
    figure: {
      caption: {
        en: 'Top: Barter often forces a 3-step chain (Rice → Fish → Pottery → Cloth). Bottom: With Money, you sell Rice for Coins and buy Cloth directly.',
        id: 'Atas: Barter sering memaksa rantai 3 langkah (Beras → Ikan → Gerabah → Kain). Bawah: Dengan Uang, kamu menjual Beras menjadi Koin lalu langsung membeli Kain.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `<svg viewBox="0 0 400 175" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="12" fill="#e4efff" role="img" aria-label="${L('3-step barter chain compared with 2-step money exchange', 'Rantai barter 3 langkah dibanding pertukaran uang 2 langkah')}"><rect width="400" height="175" rx="12" fill="#0f2238"/><text x="16" y="24" fill="#fbbf24" font-weight="700">${L('Barter (3 swaps)', 'Barter (3 kali tukar)')}</text><rect x="18" y="34" width="70" height="32" rx="8" fill="#1e293b" stroke="#fbbf24"/><text x="53" y="54" text-anchor="middle">${L('Rice', 'Beras')}</text><text x="100" y="54" text-anchor="middle" fill="#94a3b8">→</text><rect x="112" y="34" width="70" height="32" rx="8" fill="#1e293b" stroke="#38bdf8"/><text x="147" y="54" text-anchor="middle">${L('Fish', 'Ikan')}</text><text x="194" y="54" text-anchor="middle" fill="#94a3b8">→</text><rect x="206" y="34" width="76" height="32" rx="8" fill="#1e293b" stroke="#fb923c"/><text x="244" y="54" text-anchor="middle">${L('Pottery', 'Gerabah')}</text><text x="294" y="54" text-anchor="middle" fill="#94a3b8">→</text><rect x="306" y="34" width="76" height="32" rx="8" fill="#14532d" stroke="#65e7b1"/><text x="344" y="54" text-anchor="middle" fill="#65e7b1" font-weight="700">${L('Cloth', 'Kain')}</text><line x1="18" y1="88" x2="382" y2="88" stroke="#334155" stroke-width="1.2"/><text x="16" y="110" fill="#65e7b1" font-weight="700">${L('Money (2 easy steps)', 'Uang (2 langkah mudah)')}</text><rect x="36" y="122" width="84" height="34" rx="8" fill="#1e293b" stroke="#fbbf24"/><text x="78" y="143" text-anchor="middle">${L('Rice', 'Beras')}</text><text x="140" y="143" text-anchor="middle" fill="#fde047">→</text><rect x="160" y="122" width="80" height="34" rx="8" fill="#422006" stroke="#fde047" stroke-width="2"/><text x="200" y="143" text-anchor="middle" fill="#fde047" font-weight="700">${L('Coins', 'Koin')}</text><text x="260" y="143" text-anchor="middle" fill="#fde047">→</text><rect x="280" y="122" width="84" height="34" rx="8" fill="#14532d" stroke="#65e7b1" stroke-width="2"/><text x="322" y="143" text-anchor="middle" fill="#65e7b1" font-weight="700">${L('Cloth', 'Kain')}</text></svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Barter trades goods directly without money, requiring a double coincidence of wants.',
        'Money acts as a universal medium of exchange that every trader accepts.',
        'Using money turns long or impossible barter chains into two simple steps: sell for money, then buy what you need.',
        'Money also lets people store value and compare prices easily in one shared unit (such as Rupiah).',
      ],
      id: [
        'Barter menukar barang secara langsung tanpa uang, sehingga memerlukan kecocokan keinginan ganda.',
        'Uang berperan sebagai alat tukar bersama yang diterima semua pedagang.',
        'Menggunakan uang mengubah rantai barter yang panjang atau buntu menjadi dua langkah sederhana: jual menjadi uang, lalu beli barang yang dibutuhkan.',
        'Uang juga memudahkan menyimpan nilai dan membandingkan harga dalam satu satuan yang sama (seperti Rupiah).',
      ],
    },
    vocabulary: {
      en: [
        ['Barter', 'Swapping one good or service directly for another without using money.'],
        ['Double coincidence of wants', 'The chance situation where two people each have the exact item the other person wants.'],
        ['Medium of exchange', 'Something widely accepted by everyone in payment for goods and services — such as coins, banknotes, or Rupiah.'],
        ['Deadlock', 'A situation in barter where no trade can start because nobody wants the item you brought.'],
      ],
      id: [
        ['Barter', 'Tukar-menukar barang atau jasa secara langsung tanpa menggunakan uang.'],
        ['Kecocokan keinginan ganda', 'Keadaan kebetulan saat dua orang masing-masing memiliki barang yang persis diinginkan pihak lainnya.'],
        ['Alat tukar (medium of exchange)', 'Sesuatu yang diterima secara luas oleh semua orang sebagai pembayaran barang dan jasa — seperti koin, uang kertas, atau Rupiah.'],
        ['Kebuntuan (deadlock)', 'Keadaan dalam barter ketika pertukaran tidak bisa dimulai karena tidak ada yang menginginkan barang yang kamu bawa.'],
      ],
    },
    misconceptions: {
      en: [
        ['Money only has value if it is made of solid gold.', 'Money works because a whole community agrees to accept it in trade — throughout history people used shells, salt, bronze coins, paper Rupiah, and digital balances.'],
        ['Barter is always slower than money.', 'When two people happen to have an exact direct match (try Lucky Direct Match!), barter takes only 1 swap — money wins whenever markets grow larger and needs do not directly align.'],
      ],
      id: [
        ['Uang hanya bernilai jika terbuat dari emas murni.', 'Uang berfungsi karena seluruh masyarakat sepakat menerimanya sebagai alat tukar — sepanjang sejarah orang pernah memakai kerang, garam, koin perunggu, uang kertas Rupiah, hingga saldo digital.'],
        ['Barter selalu lebih lambat daripada uang.', 'Saat dua orang kebetulan cocok langsung (coba Cocok Langsung!), barter cukup 1 langkah — uang jauh unggul ketika pasar semakin ramai dan kebutuhan tidak saling cocok langsung.'],
      ],
    },
    realWorld: {
      en: [
        'Traditional markets in Indonesia such as Pasar Wulandoni in Lembata (NTT) still preserve cultural coastal-mountain barter traditions alongside modern Rupiah trade.',
        'Ancient Indonesian kingdoms such as Majapahit used bronze *kepeng* coins so traders from different islands could buy spices, rice, and textiles easily.',
        'Modern digital payments like QRIS work on the exact same principle as coins — a trusted shared unit of value.',
      ],
      id: [
        'Pasar tradisional tertentu di Indonesia seperti Pasar Wulandoni di Lembata (NTT) masih melestarikan tradisi barter pesisir-pegunungan berdampingan dengan transaksi Rupiah.',
        'Kerajaan Nusantara seperti Majapahit memakai uang logam *kepeng* agar pedagang antarpulau mudah membeli rempah, beras, dan kain.',
        'Pembayaran digital modern seperti QRIS bekerja dengan prinsip yang sama seperti koin — satuan nilai bersama yang dipercaya semua pihak.',
      ],
    },
    questions: {
      en: [
        { q: 'You brought Rice and need Cloth. Pak Joko has Cloth, but he wants Pottery. Why can you not barter with him immediately?', a: 'Because there is no double coincidence of wants: he has what you want, but he does not want what you have.' },
        { q: 'How does money let you buy from Pak Joko even though he does not want Rice?', a: 'You sell your Rice for coins, and because Pak Joko trusts coins to buy Pottery later, he gladly sells you Cloth.' },
      ],
      id: [
        { q: 'Kamu membawa Beras dan mencari Kain. Pak Joko punya Kain, tetapi ia mau Gerabah. Mengapa kamu tidak bisa langsung barter dengannya?', a: 'Karena tidak ada kecocokan keinginan ganda: ia punya barang yang kamu cari, tetapi ia tidak menginginkan barang yang kamu bawa.' },
        { q: 'Bagaimana uang memungkinkanmu membeli dari Pak Joko meski ia tidak menginginkan Beras?', a: 'Kamu menjual Beras menjadi koin, dan karena Pak Joko percaya koin itu bisa ia pakai membeli Gerabah nanti, ia bersedia menjual Kain kepadamu.' },
      ],
    },
    quiz: {
      en: [
        {
          q: 'What does “double coincidence of wants” mean in barter?',
          options: [
            { text: 'Both traders happen to want the exact good the other person is offering', right: true, why: 'Barter only happens when Trader A wants Trader B’s item AND Trader B wants Trader A’s item.' },
            { text: 'Paying twice the normal price for an item', why: 'It is about matching needs, not paying double.' },
            { text: 'Buying two identical items at once', why: 'It describes mutual matching between two different traders.' },
          ],
        },
        {
          q: 'In the Barter Deadlock scenario, why did Money succeed where Barter failed?',
          options: [
            { text: 'Because coins magically turned into Cloth', why: 'Coins did not change into cloth — they were accepted by stalls as a shared medium of exchange.' },
            { text: 'Because every stall accepts money even if they do not personally need Rice', right: true, why: 'Money separates selling what you have from buying what you need.' },
            { text: 'Because stalls gave away Cloth for free', why: 'You still gave value (10 Coins earned from selling Rice) in exchange for Cloth.' },
          ],
        },
        {
          q: 'In the 4-Step Chain (Rice → Fruit), how many trades are needed in Barter vs Money?',
          options: [
            { text: '4 trades in Barter vs 2 steps with Money', right: true, why: 'Barter chains Rice → Fish → Pottery → Cloth → Fruit (4 swaps), whereas Money is Sell Rice → Buy Fruit (2 steps).' },
            { text: '1 trade in Barter vs 5 steps with Money', why: 'Nobody in the 4-Step Chain swaps Rice directly for Fruit.' },
            { text: 'Both always take 4 steps', why: 'Money keeps the trip to 2 steps no matter how long the barter chain is.' },
          ],
        },
      ],
      id: [
        {
          q: 'Apa arti “kecocokan keinginan ganda” dalam sistem barter?',
          options: [
            { text: 'Kedua pedagang kebetulan sama-sama menginginkan barang yang ditawarkan pihak lain', right: true, why: 'Barter hanya terjadi jika Pedagang A mau barang Pedagang B DAN Pedagang B mau barang Pedagang A.' },
            { text: 'Membayar dua kali lipat dari harga biasa', why: 'Istilah ini membahas kecocokan kebutuhan, bukan membayar ganda.' },
            { text: 'Membeli dua barang yang sama sekaligus', why: 'Ini menggambarkan kecocokan timbal balik antara dua pedagang.' },
          ],
        },
        {
          q: 'Pada tantangan Barter Buntu, mengapa Uang berhasil sementara Barter gagal?',
          options: [
            { text: 'Karena koin berubah secara ajaib menjadi Kain', why: 'Koin tidak berubah menjadi kain — koin diterima semua kios sebagai alat tukar bersama.' },
            { text: 'Karena semua kios menerima uang walaupun mereka tidak butuh Beras', right: true, why: 'Uang memisahkan kegiatan menjual barangmu dari kegiatan membeli barang yang kamu butuhkan.' },
            { text: 'Karena kios memberikan Kain secara gratis', why: 'Kamu tetap menukar nilai (10 Koin hasil menjual Beras) untuk mendapatkan Kain.' },
          ],
        },
        {
          q: 'Pada Rantai 4 Langkah (Beras → Buah), berapa langkah yang dibutuhkan pada Barter dibanding Uang?',
          options: [
            { text: '4 kali tukar pada Barter vs 2 langkah dengan Uang', right: true, why: 'Barter harus berantai Beras → Ikan → Gerabah → Kain → Buah (4 tukar), sedangkan Uang cukup Jual Beras → Beli Buah (2 langkah).' },
            { text: '1 kali tukar pada Barter vs 5 langkah dengan Uang', why: 'Pada Rantai 4 Langkah tidak ada yang langsung menukar Beras dengan Buah.' },
            { text: 'Keduanya selalu membutuhkan 4 langkah', why: 'Uang selalu menyelesaikan transaksi dalam 2 langkah sepanjang apa pun rantai barternya.' },
          ],
        },
      ],
    },
    teacher: {
      en: {
        goal: 'Primary students discover the historical and practical reason money was invented by playing through barter chains and deadlocks.',
        time: '30 minutes: 5 min story intro, 15 min market challenges & table, 10 min circle discussion.',
        before: ['Ask students to imagine bringing a bag of rice to a village market when they need a new shirt, and predict how many swaps it might take.'],
        during: ['Let students actually experience clicking stalls that reject their Rice in Barter mode — the “No match!” feedback makes double coincidence of wants concrete.', 'Ensure every student tries Barter Deadlock before switching to Money mode.'],
        after: ['Connect the village market coins to Indonesian Rupiah banknotes, coins, and everyday warung shopping.'],
        answers: ['3-Step Chain: Barter = 3 trades, Money = 2 steps.', '4-Step Chain: Barter = 4 trades, Money = 2 steps.', 'Deadlock: Barter = impossible (0 matches), Money = 2 steps.'],
        listen: '“Why not just trade directly with Pak Joko?” Point out that Pak Joko needs Pottery, not Rice — money lets Pak Joko accept payment now and buy Pottery afterward.',
        oneDevice: 'Act as the market cashier on the screen while students call out which villager to approach next in Barter mode, then replay with Coins.',
      },
      id: {
        goal: 'Siswa SD menemukan sendiri alasan sejarah dan praktis diciptakannya uang melalui simulasi rantai barter dan kebuntuan pasar.',
        time: '30 menit: 5 menit pengantar cerita, 15 menit tantangan pasar & tabel, 10 menit diskusi kelas.',
        before: ['Ajak siswa membayangkan membawa sekarung beras ke pasar desa untuk mencari kain baru, lalu menebak berapa kali tukar yang dibutuhkan.'],
        during: ['Biarkan siswa merasakan sendiri penolakan saat menawar di mode Barter — pesan “Belum cocok!” membuat konsep kecocokan ganda terasa nyata.', 'Pastikan setiap siswa mencoba Barter Buntu sebelum beralih ke mode Uang.'],
        after: ['Kaitkan koin pasar desa dengan uang kertas dan koin Rupiah yang dipakai di warung sehari-hari.'],
        answers: ['Rantai 3 Langkah: Barter = 3 tukar, Uang = 2 langkah.', 'Rantai 4 Langkah: Barter = 4 tukar, Uang = 2 langkah.', 'Barter Buntu: Barter = mustahil (0 cocok), Uang = 2 langkah.'],
        listen: '“Kenapa tidak langsung tukar dengan Pak Joko saja?” Tunjukkan bahwa Pak Joko butuh Gerabah, bukan Beras — uang memungkinkan Pak Joko menerima pembayaran sekarang lalu membeli Gerabah nanti.',
        oneDevice: 'Tampilkan pasar di layar kelas sambil siswa bersama-sama memilih kios mana yang harus didatangi di mode Barter, lalu ulangi dengan Koin.',
      },
    },
  },
};
