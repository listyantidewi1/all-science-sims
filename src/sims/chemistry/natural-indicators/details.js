export default {
  objectives: {
    en: [
      'Observe how natural plant pigments change colour in acidic, neutral, and basic liquids.',
      'Compare four kitchen indicators and explain why some work better for distinguishing acids from plain water.',
      'Use colour evidence from a fair test to identify an unknown kitchen liquid.',
    ],
    id: [
      'Mengamati perubahan warna pigmen tumbuhan alami pada cairan asam, netral, dan basa.',
      'Membandingkan empat indikator dapur dan menjelaskan mengapa ada yang lebih baik untuk membedakan asam dari air biasa.',
      'Menggunakan bukti warna dari uji adil untuk mengenali cairan dapur misteri.',
    ],
  },
  tryThis: {
    en: [
      'Choose Butterfly pea flower and test Lime juice, Plain water, and Soapy water with 5 drops each. What three colours do you see?',
      'Switch to Turmeric and test Lime juice vs Plain water. Can turmeric tell those two apart? What happens with Soapy water?',
      'Use Butterfly pea flower or Red cabbage to find out whether Mystery kitchen drink is an acid, neutral, or base.',
    ],
    id: [
      'Pilih Bunga telang lalu uji Air jeruk nipis, Air mineral, dan Air sabun masing-masing dengan 5 tetes. Tiga warna apa yang kamu lihat?',
      'Pindah ke Kunyit dan uji Air jeruk nipis dibandingkan Air mineral. Apakah kunyit bisa membedakan keduanya? Apa yang terjadi pada Air sabun?',
      'Pakai Bunga telang atau Kubis ungu untuk menemukan apakah Minuman dapur misteri bersifat asam, netral, atau basa.',
    ],
  },
  learn: {
    background: {
      en: [
        'Many colourful flowers, leaves, and spices hold natural dyes whose shape shifts slightly when mixed with sour acids or slippery bases. Because that tiny shape change alters which wavelengths of light the pigment absorbs, the liquid changes colour right before your eyes! A substance that changes colour in acids and bases is called an indicator.',
        'Butterfly pea flower (bunga telang), red cabbage, and red hibiscus all contain a family of water-soluble pigments called anthocyanins. In plain neutral water butterfly pea extract glows royal blue, in acidic lime juice it turns pink-magenta, and in basic soapy water it shifts to green.',
        'Turmeric (kunyit) contains a different pigment called curcumin. Curcumin stays golden yellow in both acids and plain water, but turns deep reddish-brown in bases like baking soda or soap — making it a great base detector, though you need an anthocyanin indicator to separate acids from neutral water.',
      ],
      id: [
        'Banyak bunga, daun, dan rimpang berwarna cerah mengandung zat warna alami yang bentuk molekulnya sedikit berubah saat bercampur dengan cairan asam atau basa. Karena perubahan kecil itu memengaruhi warna cahaya yang diserap pigmen, warna cairannya langsung berubah di depan matamu! Zat yang berubah warna pada asam dan basa disebut indikator.',
        'Bunga telang, kubis ungu, dan bunga kembang sepatu sama-sama mengandung pigmen larut air bernama antosianin. Di air netral ekstrak bunga telang berwarna biru tua, di air jeruk nipis yang asam berubah menjadi merah muda keunguan, dan di air sabun yang basa bergeser menjadi hijau.',
        'Kunyit mengandung pigmen berbeda bernama kurkumin. Kurkumin tetap kuning cerah baik pada asam maupun air netral, tetapi berubah menjadi merah kecokelatan tua pada basa seperti soda kue atau air sabun — sangat bagus untuk mendeteksi basa, walau kamu memerlukan indikator antosianin untuk membedakan asam dari air biasa.',
      ],
    },
    figure: {
      caption: {
        en: 'Anthocyanin in butterfly pea flower shifts from pink (acid) to blue (neutral) to green (base), whereas curcumin in turmeric stays yellow in acids and turns reddish-brown only in bases.',
        id: 'Antosianin pada bunga telang berubah dari merah muda (asam) ke biru (netral) lalu hijau (basa), sedangkan kurkumin pada kunyit tetap kuning di asam dan berubah merah kecokelatan hanya di basa.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `<svg viewBox="0 0 400 175" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="12.5" fill="#e4efff" role="img" aria-label="${L('Colour chart comparing butterfly pea and turmeric in acid, neutral and base', 'Peta warna membandingkan bunga telang dan kunyit di asam, netral dan basa')}"><rect width="400" height="175" rx="12" fill="#10243b"/><text x="16" y="28" font-weight="700" fill="#6ddaff">${L('Butterfly pea (Bunga telang)', 'Bunga telang')}</text><rect x="16" y="38" width="114" height="32" rx="6" fill="#db2777"/><rect x="142" y="38" width="114" height="32" rx="6" fill="#2563eb"/><rect x="268" y="38" width="114" height="32" rx="6" fill="#16a34a"/><text x="73" y="59" text-anchor="middle" font-weight="700">${L('Acid', 'Asam')}</text><text x="199" y="59" text-anchor="middle" font-weight="700">${L('Neutral', 'Netral')}</text><text x="325" y="59" text-anchor="middle" font-weight="700">${L('Base', 'Basa')}</text><text x="16" y="102" font-weight="700" fill="#ffd479">${L('Turmeric (Kunyit)', 'Kunyit')}</text><rect x="16" y="112" width="114" height="32" rx="6" fill="#facc15"/><rect x="142" y="112" width="114" height="32" rx="6" fill="#eab308"/><rect x="268" y="112" width="114" height="32" rx="6" fill="#991b1b"/><text x="73" y="133" text-anchor="middle" font-weight="700" fill="#0f172a">${L('Acid', 'Asam')}</text><text x="199" y="133" text-anchor="middle" font-weight="700" fill="#0f172a">${L('Neutral', 'Netral')}</text><text x="325" y="133" text-anchor="middle" font-weight="700">${L('Base', 'Basa')}</text><text x="200" y="164" text-anchor="middle" fill="#9db7d5" font-size="11.5">${L('Same liquid, different plant dye → different colour rule', 'Cairan sama, pigmen berbeda → aturan warna berbeda')}</text></svg>`;
      },
    },
    keyIdeas: {
      en: [
        'A natural indicator is a plant pigment that changes colour depending on whether a liquid is acidic, neutral, or basic.',
        'Anthocyanin dyes (butterfly pea, red cabbage, hibiscus) show distinct colours for acids, neutral water, and bases.',
        'Curcumin (turmeric) stays yellow in both acids and neutral water, and turns reddish-brown in bases.',
        'To run a fair test, use the same indicator and the same number of drops for every sample.',
      ],
      id: [
        'Indikator alami adalah pigmen tumbuhan yang berubah warna bergantung pada sifat asam, netral, atau basa suatu cairan.',
        'Pigmen antosianin (bunga telang, kubis ungu, kembang sepatu) menunjukkan warna berbeda untuk asam, air netral, dan basa.',
        'Kurkumin (kunyit) tetap kuning di asam dan air netral, lalu berubah merah kecokelatan di basa.',
        'Agar pengujian adil, gunakan indikator yang sama dan jumlah tetes yang sama pada tiap sampel.',
      ],
    },
    vocabulary: {
      en: [
        ['Indicator', 'A substance whose colour reveals whether a liquid is an acid, neutral, or a base.'],
        ['Acid', 'A sour-tasting group of liquids (such as lime juice and vinegar) with pH below 7.'],
        ['Base (alkali)', 'A slippery, bitter group of liquids (such as soapy water and baking soda solution) with pH above 7.'],
        ['Anthocyanin', 'A natural purple-blue plant pigment found in butterfly pea flowers, red cabbage, and berries.'],
      ],
      id: [
        ['Indikator', 'Zat yang perubahan warnanya menunjukkan apakah suatu cairan bersifat asam, netral, atau basa.'],
        ['Asam', 'Kelompok cairan berasa masam (seperti air jeruk nipis dan cuka) dengan pH di bawah 7.'],
        ['Basa', 'Kelompok cairan terasa licin di jari (seperti air sabun dan larutan soda kue) dengan pH di atas 7.'],
        ['Antosianin', 'Pigmen alami berwarna ungu-biru yang terdapat pada bunga telang, kubis ungu, dan kembang sepatu.'],
      ],
    },
    misconceptions: {
      en: [
        ['All acids are dangerous laboratory chemicals.', 'Weak acids like lime juice and vinegar are everyday foods, while strong cleaning acids or bases should never be touched without protection.'],
        ['If turmeric stays yellow, the liquid must be neutral.', 'Turmeric stays yellow in BOTH neutral water and strong acids like lime juice!'],
      ],
      id: [
        ['Semua zat asam adalah bahan kimia laboratorium yang berbahaya.', 'Asam lemah seperti jeruk nipis dan cuka ada di makanan sehari-hari, sementara asam atau basa pembersih kuat tidak boleh disentuh tanpa pelindung.'],
        ['Jika kunyit tetap kuning, berarti cairannya pasti netral.', 'Kunyit tetap kuning baik di air netral MAUPUN di cairan asam seperti air jeruk nipis!'],
      ],
    },
    realWorld: {
      en: [
        'Cafes across Indonesia serve iced bunga telang tea that magically turns from blue to vivid purple-pink when you squeeze fresh lime (jeruk nipis) into the glass.',
        'Washing a turmeric curry stain on a white shirt with alkaline laundry soap turns the yellow spot reddish-brown — that is curcumin acting as a base indicator!',
        'Hydrangea bushes bloom blue in acidic soil and pink in more alkaline soil because soil acidity affects anthocyanin complexes.',
      ],
      id: [
        'Kafe-kafe di Indonesia menyajikan es teh bunga telang biru yang seketika berubah menjadi ungu-merah muda cerah saat kamu memeras jeruk nipis ke dalamnya.',
        'Mencuci noda kunyit di baju putih dengan sabun cuci yang bersifat basa mengubah noda kuning menjadi merah kecokelatan — itulah kurkumin bekerja sebagai indikator basa!',
        'Bunga hortensia mekar biru di tanah asam dan merah muda di tanah basa karena keasaman tanah memengaruhi kompleks antosianin.',
      ],
    },
    questions: {
      en: [
        { q: 'Why does a yellow turmeric stain on clothes suddenly turn reddish-brown when rubbed with soap?', a: 'Soap water is basic (alkaline), and the curcumin pigment in turmeric turns deep reddish-brown in bases.' },
        { q: 'You want to tell plain water apart from clear kitchen vinegar without tasting either. Would you pick turmeric or red cabbage?', a: 'Red cabbage: vinegar turns it bright red while water keeps it purple. Turmeric stays yellow in both.' },
      ],
      id: [
        { q: 'Mengapa noda kunyit berwarna kuning di pakaian tiba-tiba berubah merah kecokelatan saat digosok sabun?', a: 'Air sabun bersifat basa, dan pigmen kurkumin dalam kunyit berubah menjadi merah kecokelatan tua pada lingkungan basa.' },
        { q: 'Kamu ingin membedakan air mineral bening dari cuka dapur bening tanpa mencicipinya. Pilih kunyit atau kubis ungu?', a: 'Kubis ungu: cuka mengubahnya menjadi merah cerah sementara air tetap ungu. Kunyit tetap kuning di keduanya.' },
      ],
    },
    quiz: {
      en: [
        {
          q: 'Test Mystery kitchen drink with 5 drops of Butterfly pea flower in the sim. What does the colour show?',
          options: [
            { text: 'It turns pink-magenta, showing the drink is an acid', right: true, why: 'Butterfly pea flower turns bright pink-magenta in acidic liquids (like lime juice or vinegar).' },
            { text: 'It stays deep royal blue, showing the drink is neutral', why: 'Check the tube in the sim: royal blue only appears in plain neutral water.' },
            { text: 'It turns bright green, showing the drink is a base', why: 'Green appears in basic liquids like soapy water, not in the mystery drink.' },
          ],
        },
        {
          q: 'Which plant indicator CANNOT distinguish lime juice from plain water by colour alone?',
          options: [
            { text: 'Butterfly pea flower', why: 'Butterfly pea clearly separates pink (lime) from blue (water).' },
            { text: 'Turmeric', right: true, why: 'Turmeric stays yellow in both acidic lime juice and neutral water; it only shifts colour in bases.' },
            { text: 'Red cabbage', why: 'Red cabbage clearly separates crimson red (lime) from purple (water).' },
          ],
        },
        {
          q: 'When running a fair test on six liquids with red cabbage extract, what should you keep the same?',
          options: [
            { text: 'Use the same indicator and the same number of drops in every tube', right: true, why: 'Changing only the liquid while keeping indicator type and drop count constant ensures a fair comparison.' },
            { text: 'Use 1 drop for water and 10 drops for soap', why: 'Changing drop count changes colour darkness even before acidity changes.' },
            { text: 'Switch plant extracts between every tube', why: 'Different plants follow different colour rules, so switching indicators prevents comparing samples.' },
          ],
        },
      ],
      id: [
        {
          q: 'Uji Minuman dapur misteri dengan 5 tetes Bunga telang di simulasi. Apa yang ditunjukkan warnanya?',
          options: [
            { text: 'Berubah menjadi merah muda keunguan, artinya minuman itu bersifat asam', right: true, why: 'Bunga telang berubah menjadi merah muda keunguan pada cairan asam (seperti jeruk nipis atau cuka).' },
            { text: 'Tetap biru tua, artinya minuman itu netral', why: 'Periksa tabung di simulasi: biru tua hanya muncul pada air mineral yang netral.' },
            { text: 'Berubah menjadi hijau terang, artinya minuman itu basa', why: 'Warna hijau muncul pada cairan basa seperti air sabun, bukan pada minuman misteri.' },
          ],
        },
        {
          q: 'Indikator tumbuhan mana yang TIDAK bisa membedakan air jeruk nipis dari air mineral hanya dari warnanya?',
          options: [
            { text: 'Bunga telang', why: 'Bunga telang jelas membedakan merah muda (jeruk nipis) dari biru (air).' },
            { text: 'Kunyit', right: true, why: 'Kunyit tetap kuning di air jeruk nipis asam maupun air netral; kunyit baru berubah warna pada basa.' },
            { text: 'Kubis ungu', why: 'Kubis ungu jelas membedakan merah cerah (jeruk nipis) dari ungu (air).' },
          ],
        },
        {
          q: 'Saat melakukan uji adil pada enam cairan dengan ekstrak kubis ungu, apa yang harus dijaga tetap sama?',
          options: [
            { text: 'Pakai indikator yang sama dan jumlah tetes yang sama di tiap tabung', right: true, why: 'Hanya mengubah jenis cairan sambil menjaga indikator dan jumlah tetes tetap sama menjamin perbandingan yang adil.' },
            { text: 'Pakai 1 tetes untuk air dan 10 tetes untuk sabun', why: 'Mengubah jumlah tetes mengubah kepekatan warna meskipun keasaman tidak berubah.' },
            { text: 'Ganti ekstrak tumbuhan di tiap tabung', why: 'Tumbuhan berbeda punya aturan warna berbeda, sehingga hasilnya tidak bisa dibandingkan.' },
          ],
        },
      ],
    },
    teacher: {
      en: {
        goal: 'Primary students test household liquids with familiar botanical extracts and use fair-test evidence to classify acids, neutrals, and bases.',
        time: '35 minutes: 5 min demo/prediction, 20 min lab table, 10 min kitchen connections.',
        before: ['If possible, bring real dried bunga telang or turmeric powder and lime to show the phenomenon live before the sim.', 'Have students write their colour predictions for lime juice and soapy water.'],
        during: ['Make sure students keep Drops = 5 across all tubes for a fair test.', 'Challenge fast groups to test turmeric on vinegar and plain water and explain why both look yellow.'],
        after: ['Build a class colour chart on the board comparing butterfly pea, red cabbage, hibiscus, and turmeric.'],
        answers: ['Prediction: Butterfly pea turns pink-magenta in lime juice and green/teal in soapy water.', 'Task 1: Pink-magenta (lime), deep royal blue (water), teal/green (soap).', 'Task 2: No, turmeric stays yellow in both lime and water; soapy water turns it deep reddish-brown.', 'Task 3: Mystery kitchen drink is an acid (pH 2.8, turns butterfly pea pink-magenta and red cabbage red).'],
        listen: '“Clear liquids are all neutral.” Use clear kitchen vinegar vs plain water to prove clear liquids can be acidic.',
        oneDevice: 'Project the sim, let students vote on the colour before clicking Add 1 drop, and record the whole class table together.',
      },
      id: {
        goal: 'Siswa SD menguji cairan rumah tangga dengan ekstrak tumbuhan akrab dan memakai bukti uji adil untuk mengelompokkan asam, netral, dan basa.',
        time: '35 menit: 5 menit demo/prediksi, 20 menit tabel lab, 10 menit kaitan sehari-hari.',
        before: ['Bila ada, bawa bunga telang kering atau kunyit bubuk dan jeruk nipis asli untuk diperagakan singkat sebelum simulasi.', 'Minta siswa menulis prediksi warna untuk air jeruk nipis dan air sabun.'],
        during: ['Pastikan siswa menjaga jumlah Tetes = 5 pada semua tabung sebagai uji adil.', 'Tantang kelompok cepat menguji kunyit pada cuka dan air biasa lalu menjelaskan mengapa keduanya kuning.'],
        after: ['Buat peta warna kelas di papan tulis yang membandingkan bunga telang, kubis ungu, kembang sepatu, dan kunyit.'],
        answers: ['Prediksi: Bunga telang menjadi merah muda keunguan pada air jeruk nipis dan hijau pada air sabun.', 'Tugas 1: Merah muda keunguan (jeruk nipis), biru tua (air), hijau (sabun).', 'Tugas 2: Tidak, kunyit tetap kuning pada keduanya; air sabun mengubahnya menjadi merah kecokelatan tua.', 'Tugas 3: Minuman dapur misteri bersifat asam (pH 2,8, mengubah bunga telang menjadi merah muda keunguan dan kubis ungu menjadi merah).'],
        listen: '“Semua cairan bening itu netral.” Gunakan cuka bening dan air mineral untuk membuktikan cairan bening bisa bersifat asam.',
        oneDevice: 'Proyeksikan simulasi, ajak siswa menebak warna sebelum menekan Tambah 1 tetes, lalu isi tabel kelas bersama-sama.',
      },
    },
  },
};
