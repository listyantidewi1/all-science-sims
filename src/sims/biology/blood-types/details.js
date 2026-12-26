export default {
  objectives: {
    en: [
      'Determine a blood sample’s ABO and Rh type from Anti-A, Anti-B, and Anti-D agglutination results.',
      'Relate red blood cell surface antigens (A, B, Rh) to the antibodies present in plasma.',
      'Predict safe and unsafe red-blood-cell donor–recipient pairs using antigen–antibody rules.',
    ],
    id: [
      'Menentukan golongan darah ABO dan Rh dari hasil penggumpalan (aglutinasi) serum Anti-A, Anti-B, dan Anti-D.',
      'Menghubungkan antigen di permukaan sel darah merah (A, B, Rh) dengan antibodi yang ada di plasma.',
      'Memprediksi pasangan donor–penerima sel darah merah yang aman dan tidak aman berdasarkan aturan antigen–antibodi.',
    ],
  },
  tryThis: {
    en: [
      'In Blood typing card mode, identify the blood types of Mystery patient 1, Mystery patient 2, and Mystery patient 3.',
      'Switch to Transfusion compatibility mode and test Donor O− with every recipient type. Which recipients can safely accept O− red cells?',
      'Test Donor O+ → Recipient O−, then click Swap donor & recipient. Why does compatibility work in only one direction?',
    ],
    id: [
      'Pada mode Kartu uji darah, tentukan golongan darah Pasien misteri 1, Pasien misteri 2, dan Pasien misteri 3.',
      'Pindah ke mode Kecocokan transfusi lalu uji Donor O− terhadap semua golongan penerima. Penerima mana saja yang aman menerima eritrosit O−?',
      'Uji Donor O+ → Penerima O−, lalu tekan Tukar donor & penerima. Mengapa kecocokan hanya berlaku satu arah?',
    ],
  },
  learn: {
    background: {
      en: [
        'Human red blood cells carry tiny marker molecules on their outer membrane called antigens. The two most important clinical blood-group systems are ABO (antigens A and B) and Rh (the D antigen, making blood Rh-positive if present or Rh-negative if absent). Together they form eight major blood types: O−, O+, A−, A+, B−, B+, AB−, and AB+.',
        'Your immune system naturally makes antibodies in blood plasma against whichever ABO antigens your own cells lack: Type A plasma carries anti-B, Type B carries anti-A, Type O carries both anti-A and anti-B, and Type AB carries neither. An Rh-negative person does not start with anti-Rh antibodies, but will produce them after exposure to Rh-positive blood, causing severe reactions on later exposure.',
        'In a blood-typing test, lab technicians add drops of Anti-A, Anti-B, and Anti-D antibodies to separate blood drops. Whenever an antibody binds its matching antigen on the red cells, the cells stick together in visible clumps (agglutination). For safe packed red-blood-cell transfusion, the donor cells must never carry an A, B, or Rh antigen that the recipient lacks.',
      ],
      id: [
        'Sel darah merah manusia membawa molekul penanda di permukaan membrannya yang disebut antigen (aglutinogen). Dua sistem golongan darah terpenting secara klinis adalah ABO (antigen A dan B) serta Rh (antigen D, yang membuat darah bersifat Rh+ bila ada atau Rh− bila tidak ada). Keduanya membentuk delapan golongan darah utama: O−, O+, A−, A+, B−, B+, AB−, dan AB+.',
        'Sistem imun tubuh secara alami membentuk antibodi (aglutinin) di plasma terhadap antigen ABO yang tidak kamu miliki: plasma golongan A memiliki anti-B, golongan B memiliki anti-A, golongan O memiliki anti-A dan anti-B, sedangkan golongan AB tidak memiliki keduanya. Orang bergolongan Rh− awalnya belum punya anti-Rh, tetapi akan membentuknya bila terpapar darah Rh+ sehingga paparan berikutnya memicu reaksi berbahaya.',
        'Pada uji golongan darah, petugas meneteskan serum Anti-A, Anti-B, dan Anti-D ke tetesan darah terpisah. Kapan pun antibodi bertemu antigen pasangannya di eritrosit, sel darah saling menempel membentuk gumpalan (aglutinasi). Untuk transfusi sel darah merah yang aman, eritrosit donor tidak boleh membawa antigen A, B, maupun Rh yang tidak dimiliki penerima.',
      ],
    },
    figure: {
      caption: {
        en: 'Antigens sit on the red blood cell surface while matching antibodies bind and clump foreign cells.',
        id: 'Antigen menempel di permukaan sel darah merah sementara antibodi pasangan mengikat dan menggumpalkan sel asing.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `<svg viewBox="0 0 400 175" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="12.5" fill="#e4efff" role="img" aria-label="${L('ABO blood group antigens and plasma antibodies', 'Antigen golongan darah ABO dan antibodi plasma')}"><rect width="400" height="175" rx="12" fill="#102238"/><circle cx="62" cy="70" r="24" fill="#dc2626"/><polygon points="62,36 56,46 68,46" fill="#38bdf8"/><polygon points="96,70 86,64 86,76" fill="#38bdf8"/><text x="62" y="75" text-anchor="middle" font-weight="700">A</text><text x="62" y="114" text-anchor="middle" fill="#6ddaff" font-size="11">${L('anti-B', 'anti-B')}</text><circle cx="154" cy="70" r="24" fill="#dc2626"/><rect x="150" y="38" width="8" height="8" fill="#facc15"/><rect x="178" y="66" width="8" height="8" fill="#facc15"/><text x="154" y="75" text-anchor="middle" font-weight="700">B</text><text x="154" y="114" text-anchor="middle" fill="#ffd479" font-size="11">${L('anti-A', 'anti-A')}</text><circle cx="246" cy="70" r="24" fill="#dc2626"/><polygon points="246,36 240,46 252,46" fill="#38bdf8"/><rect x="270" y="66" width="8" height="8" fill="#facc15"/><text x="246" y="75" text-anchor="middle" font-weight="700">AB</text><text x="246" y="114" text-anchor="middle" fill="#65e7b1" font-size="11">${L('no anti-A/B', 'tanpa anti-A/B')}</text><circle cx="338" cy="70" r="24" fill="#dc2626"/><text x="338" y="75" text-anchor="middle" font-weight="700">O</text><text x="338" y="114" text-anchor="middle" fill="#ff93a5" font-size="11">${L('anti-A &amp; B', 'anti-A &amp; B')}</text><text x="200" y="152" text-anchor="middle" fill="#9db7d5" font-size="11.5">${L('Safe RBC transfusion: donor has no antigen that recipient lacks', 'Transfusi aman: eritrosit donor tidak membawa antigen asing bagi penerima')}</text></svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Clumping (agglutination) with Anti-A, Anti-B, or Anti-D shows that the corresponding antigen is present on the red blood cells.',
        'Type O− red blood cells lack A, B, and Rh antigens, making O− the universal red-blood-cell donor.',
        'Type AB+ recipients lack anti-A, anti-B, and anti-Rh antibodies, making AB+ the universal red-blood-cell recipient.',
        'In real medicine, hospitals always match identical blood types whenever possible and run crossmatch tests for minor antigens.',
      ],
      id: [
        'Penggumpalan (aglutinasi) pada Anti-A, Anti-B, atau Anti-D menunjukkan antigen pasangannya ada di permukaan sel darah merah.',
        'Eritrosit golongan O− tidak memiliki antigen A, B, maupun Rh, sehingga O− menjadi donor sel darah merah universal.',
        'Penerima golongan AB+ tidak memiliki antibodi anti-A, anti-B, maupun anti-Rh, sehingga AB+ menjadi penerima sel darah merah universal.',
        'Dalam praktik medis sungguhan, rumah sakit selalu mengutamakan golongan darah yang sama persis dan melakukan uji silang (crossmatch).',
      ],
    },
    vocabulary: {
      en: [
        ['Antigen (agglutinogen)', 'A marker protein or sugar on the surface of a red blood cell that antibodies can recognize.'],
        ['Antibody (agglutinin)', 'A Y-shaped immune protein in blood plasma that binds foreign antigens.'],
        ['Agglutination', 'Clumping of red blood cells caused when antibodies cross-link matching surface antigens.'],
        ['Rh factor (D antigen)', 'A red-blood-cell surface protein present in Rh+ individuals and absent in Rh− individuals.'],
      ],
      id: [
        ['Antigen (aglutinogen)', 'Molekul penanda di permukaan sel darah merah yang dapat dikenali oleh antibodi.'],
        ['Antibodi (aglutinin)', 'Protein imun berbentuk huruf Y di plasma darah yang mengikat antigen asing.'],
        ['Aglutinasi', 'Penggumpalan sel darah merah saat antibodi mengikat silang antigen pasangannya.'],
        ['Faktor Rh (antigen D)', 'Protein permukaan sel darah merah yang dimiliki orang Rh+ dan tidak dimiliki orang Rh−.'],
      ],
    },
    misconceptions: {
      en: [
        ['Type O blood can receive blood from any donor.', 'The reverse is true: Type O− can DONATE red blood cells to anyone, but because O− plasma has anti-A, anti-B, and can form anti-Rh, an O− patient can only receive O− red cells.'],
        ['Clumping in Anti-A means the person has anti-A antibodies.', 'Anti-A is the test serum you added! Clumping proves the patient’s red cells carry the A antigen, so their own plasma carries anti-B (not anti-A).'],
      ],
      id: [
        ['Orang bergolongan O bisa menerima darah dari semua golongan.', 'Justru kebalikannya: golongan O− dapat MENDONORKAN eritrosit ke siapa saja, tetapi karena plasma O− memiliki anti-A dan anti-B, pasien O− hanya bisa menerima darah O−.'],
        ['Penggumpalan di sumur Anti-A berarti pasien memiliki antibodi anti-A.', 'Anti-A adalah serum uji yang kamu teteskan! Penggumpalan membuktikan eritrosit pasien membawa antigen A, sehingga plasmanya justru memiliki anti-B.'],
      ],
    },
    realWorld: {
      en: [
        'Emergency rooms and Indonesian Red Cross (PMI) blood banks stock O− packed red cells for trauma patients whose blood type is not yet known.',
        'Doctors check a pregnant mother’s Rh status: if an Rh− mother carries an Rh+ baby, anti-D immunoglobulin prevents Rh sensitization in future pregnancies.',
        'ABO blood type is inherited via multiple alleles (Iᴬ, Iᴮ codominant over i), linking this lab directly to Punnett-square genetics.',
      ],
      id: [
        'Unit gawat darurat dan bank darah Palang Merah Indonesia (PMI) menyiapkan stok sel darah merah O− untuk pasien darurat yang golongan darahnya belum diketahui.',
        'Dokter memeriksa status Rh ibu hamil: bila ibu Rh− mengandung janin Rh+, suntikan imunoglobulin anti-D mencegah sensitisasi Rh pada kehamilan berikutnya.',
        'Golongan darah ABO diwariskan lewat alel ganda (Iᴬ dan Iᴮ kodominan terhadap i), menghubungkan lab ini langsung dengan genetika kotak Punnett.',
      ],
    },
    questions: {
      en: [
        { q: 'A blood drop stays smooth with Anti-A, smooth with Anti-B, and smooth with Anti-D. What is the blood type?', a: 'Type O− (no A antigen, no B antigen, and no Rh antigen).' },
        { q: 'Can an AB− patient safely receive B+ red blood cells?', a: 'No. Although AB− has no anti-B, it lacks the Rh antigen, so Rh+ donor cells risk Rh sensitization and reaction.' },
      ],
      id: [
        { q: 'Tetesan darah tetap halus pada Anti-A, halus pada Anti-B, dan halus pada Anti-D. Apa golongan darahnya?', a: 'Golongan O− (tidak punya antigen A, tidak punya antigen B, dan tidak punya antigen Rh).' },
        { q: 'Apakah pasien AB− aman menerima sel darah merah B+?', a: 'Tidak. Meskipun AB− tidak memiliki anti-B, pasien AB− tidak memiliki antigen Rh sehingga sel donor Rh+ berisiko memicu reaksi Rh.' },
      ],
    },
    quiz: {
      en: [
        {
          q: 'Test Mystery patient 1 in Blood typing card mode. Which wells clump, and what is Mystery patient 1’s blood type?',
          options: [
            { text: 'Anti-B and Anti-D clump → Type B+', right: true, why: 'Clumping with Anti-B proves antigen B is present; clumping with Anti-D proves Rh+; smooth Anti-A means no antigen A.' },
            { text: 'Anti-A and Anti-D clump → Type A+', why: 'Re-check the wells for Mystery patient 1: Anti-A stays smooth while Anti-B clumps.' },
            { text: 'All three wells stay smooth → Type O−', why: 'That is Mystery patient 2, not Mystery patient 1.' },
          ],
        },
        {
          q: 'Why can Type AB+ patients receive red blood cells from Type A− donors?',
          options: [
            { text: 'Type AB+ plasma has neither anti-A nor anti-Rh antibodies to attack A− cells', right: true, why: 'Because AB+ cells already carry A, B, and Rh antigens, the recipient immune system treats A− cells as compatible.' },
            { text: 'Type A− red blood cells have no surface antigens', why: 'A− red cells carry A antigens; they are safe because AB+ recipients also carry A antigens and lack anti-A.' },
            { text: 'All Rh− blood can be given to any Rh+ patient regardless of A or B', why: 'ABO must still match! For example, B− cannot be given to an A+ patient.' },
          ],
        },
        {
          q: 'What happens if Type B+ red blood cells are accidentally transfused into a Type A+ recipient?',
          options: [
            { text: 'The recipient’s anti-B antibodies bind the donor’s B antigens, causing dangerous agglutination', right: true, why: 'Type A+ plasma contains anti-B antibodies that attack foreign B antigens on donor cells.' },
            { text: 'Nothing happens because both are Rh-positive', why: 'Matching Rh is not enough — ABO incompatibility causes rapid, severe agglutination.' },
            { text: 'The recipient’s red blood cells change into Type AB+', why: 'Blood types are genetically determined and never convert during a transfusion.' },
          ],
        },
      ],
      id: [
        {
          q: 'Uji Pasien misteri 1 pada mode Kartu uji darah. Sumur mana yang menggumpal dan apa golongan darahnya?',
          options: [
            { text: 'Anti-B dan Anti-D menggumpal → Golongan B+', right: true, why: 'Penggumpalan pada Anti-B membuktikan adanya antigen B; pada Anti-D membuktikan Rh+; Anti-A halus berarti tanpa antigen A.' },
            { text: 'Anti-A dan Anti-D menggumpal → Golongan A+', why: 'Periksa lagi sumur Pasien misteri 1: Anti-A tetap halus sementara Anti-B menggumpal.' },
            { text: 'Ketiga sumur tetap halus → Golongan O−', why: 'Itu pola Pasien misteri 2, bukan Pasien misteri 1.' },
          ],
        },
        {
          q: 'Mengapa pasien AB+ aman menerima sel darah merah dari donor A−?',
          options: [
            { text: 'Plasma AB+ tidak memiliki antibodi anti-A maupun anti-Rh untuk menyerang sel A−', right: true, why: 'Karena eritrosit AB+ sudah memiliki antigen A, B, dan Rh, sistem imun penerima tidak menyerang sel A−.' },
            { text: 'Sel darah merah A− tidak punya antigen permukaan', why: 'Sel A− membawa antigen A; darah ini aman karena penerima AB+ juga punya antigen A dan tidak punya anti-A.' },
            { text: 'Semua darah Rh− boleh diberikan ke pasien Rh+ apa pun golongan ABO-nya', why: 'Golongan ABO tetap harus cocok! Misalnya B− tidak boleh diberikan ke pasien A+.' },
          ],
        },
        {
          q: 'Apa yang terjadi jika sel darah merah golongan B+ keliru ditransfusikan ke penerima golongan A+?',
          options: [
            { text: 'Antibodi anti-B milik penerima mengikat antigen B donor, memicu aglutinasi berbahaya', right: true, why: 'Plasma golongan A+ mengandung antibodi anti-B yang langsung menyerang antigen B asing pada sel donor.' },
            { text: 'Tidak terjadi apa-apa karena keduanya sama-sama Rh+', why: 'Kecocokan Rh saja tidak cukup — ketidakcocokan ABO memicu aglutinasi cepat yang berbahaya.' },
            { text: 'Sel darah penerima berubah menjadi golongan AB+', why: 'Golongan darah ditentukan secara genetis dan tidak berubah akibat transfusi.' },
          ],
        },
      ],
    },
    teacher: {
      en: {
        goal: 'Students read ABO/Rh agglutination patterns on an antisera card and apply antigen–antibody logic to red-blood-cell transfusions.',
        time: '40 minutes: 5 min intro, 25 min mystery-patient lab & transfusion checks, 10 min clinical caveats.',
        before: ['Clarify the difference between antigens (flags ON red blood cells) and antibodies (detectors IN plasma).', 'Have students write their prediction for an Anti-B/Anti-D clumping pattern.'],
        during: ['Ensure students deduce Mystery patients 1 (B+), 2 (O−), and 3 (AB+) from the wells before checking.', 'Ask students to explain why swapping O+ and O− reverses compatibility.'],
        after: ['Emphasize that real blood banks also screen for minor antigens (Kell, Duffy, Kidd) and plasma transfusions reverse the rule (AB plasma is universal plasma donor).'],
        answers: ['Prediction: Type B+; NOT safe to receive A+ because B+ plasma carries anti-A.', 'Mystery 1 = B+, Mystery 2 = O−, Mystery 3 = AB+.', 'Task 2: All eight recipient types can accept O− red cells.', 'Task 3: O+ → O− fails (foreign Rh antigen); O− → O+ is safe (O− has no Rh antigen).'],
        listen: '“O+ is the universal donor.” Point to the green Rh diamond on O+ donor cells and test O+ → O− to show why only O− lacks all three antigens.',
        oneDevice: 'Project Mystery patients 1–3, let teams shout out the blood type from the three porcelain wells, then verify donor/recipient pairs as a class.',
      },
      id: {
        goal: 'Siswa membaca pola aglutinasi ABO/Rh pada kartu serum dan menerapkan logika antigen–antibodi pada kecocokan transfusi sel darah merah.',
        time: '40 menit: 5 menit pengantar, 25 menit lab pasien misteri & uji transfusi, 10 menit catatan medis.',
        before: ['Jelaskan beda antigen (penanda DI permukaan eritrosit) dan antibodi (pendeteksi DI plasma).', 'Minta siswa menulis prediksi untuk pola penggumpalan di Anti-B dan Anti-D.'],
        during: ['Pastikan siswa menyimpulkan Pasien misteri 1 (B+), 2 (O−), dan 3 (AB+) dari ketiga sumur.', 'Minta siswa menjelaskan mengapa menukar O+ dan O− membalik status kecocokan.'],
        after: ['Tekankan bahwa bank darah sungguhan juga menguji antigen minor (crossmatch) dan transfusi plasma memiliki aturan kebalikan (plasma AB donor plasma universal).'],
        answers: ['Prediksi: Golongan B+; TIDAK aman menerima A+ karena plasma B+ memiliki anti-A.', 'Misteri 1 = B+, Misteri 2 = O−, Misteri 3 = AB+.', 'Tugas 2: Kedelapan golongan penerima aman menerima eritrosit O−.', 'Tugas 3: O+ → O− gagal (antigen Rh asing); O− → O+ aman (O− tanpa antigen Rh).'],
        listen: '“O+ adalah donor universal.” Tunjukkan belah ketupat Rh hijau pada eritrosit O+ dan uji O+ → O− untuk membuktikan hanya O− yang bebas ketiga antigen.',
        oneDevice: 'Proyeksikan Pasien misteri 1–3, ajak kelompok menebak golongan darah dari tiga sumur uji, lalu verifikasi pasangan donor–penerima bersama.',
      },
    },
  },
};
