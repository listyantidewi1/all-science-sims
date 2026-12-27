export default {
  objectives: {
    en: [
      'Determine a blood sample’s ABO and Rh type from Anti-A, Anti-B, and Anti-D agglutination results.',
      'Relate red blood cell surface antigens (A, B, Rh) to the antibodies present in plasma.',
      'Compare red-cell pairs using the three markers in this model.',
    ],
    id: [
      'Menentukan golongan darah ABO dan Rh dari hasil penggumpalan (aglutinasi) serum Anti-A, Anti-B, dan Anti-D.',
      'Menghubungkan antigen di permukaan sel darah merah (A, B, Rh) dengan antibodi yang ada di plasma.',
      'Membandingkan pasangan eritrosit dengan tiga penanda pada model ini.',
    ],
  },
  tryThis: {
    en: [
      'In Blood typing card mode, identify the blood types of Mystery patient 1, Mystery patient 2, and Mystery patient 3.',
      'Try O− donor red cells with each recipient. How many model matches do you count?',
      'Test Donor O+ → Recipient O−, then click Swap donor & recipient. Why does compatibility work in only one direction?',
    ],
    id: [
      'Pada mode Kartu uji darah, tentukan golongan darah Pasien misteri 1, Pasien misteri 2, dan Pasien misteri 3.',
      'Coba eritrosit donor O− untuk tiap penerima. Berapa pasangan yang cocok dalam model ini?',
      'Uji Donor O+ → Penerima O−, lalu tekan Tukar donor & penerima. Mengapa kecocokan hanya berlaku satu arah?',
    ],
  },
  learn: {
    background: {
      en: [
        'Antigens are markers on red cells. A and B determine the ABO group here. We use just one marker in the Rh system, D. The plus sign means D is present.',
        'In the usual adult ABO pattern, group A plasma contains anti-B, group B contains anti-A, group O has both and group AB has neither. A D-negative person may develop anti-D after exposure to D. D-negative alone does not tell you that anti-D is present.',
        'The virtual card shows clumps when a test antibody recognizes a marker. The second view compares packed red cells using ABO and D. It cannot predict a clinical reaction. Plasma and whole blood have different compatibility considerations.',
      ],
      id: [
        'Antigen adalah penanda pada eritrosit. A dan B menentukan golongan ABO di sini. Kita hanya memakai satu penanda sistem Rh, yaitu D. Tanda tambah berarti ada D.',
        'Pada pola ABO yang umum pada orang dewasa, plasma A memiliki anti-B, B memiliki anti-A, O memiliki keduanya dan AB tidak memiliki keduanya. Orang dengan D negatif dapat membentuk anti-D setelah terpapar D. D negatif saja tidak membuktikan sudah ada anti-D.',
        'Kartu virtual menunjukkan gumpalan ketika antibodi uji mengenali penanda. Tampilan kedua membandingkan eritrosit pekat berdasarkan ABO dan D. Model ini tidak dapat meramalkan reaksi klinis. Kecocokan plasma dan darah lengkap memiliki pertimbangan berbeda.',
      ],
    },
    figure: {
      caption: {
        en: 'Each red cell is shown with its ABO markers. The label below lists typical ABO antibodies in plasma.',
        id: 'Setiap eritrosit ditampilkan bersama penanda ABO. Tulisan di bawahnya menunjukkan antibodi ABO yang umum dalam plasma.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `<svg viewBox="0 0 400 175" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="12.5" fill="#e4efff" role="img" aria-label="${L('ABO blood group antigens and plasma antibodies', 'Antigen golongan darah ABO dan antibodi plasma')}"><rect width="400" height="175" rx="12" fill="#102238"/><circle cx="62" cy="70" r="24" fill="#dc2626"/><polygon points="62,36 56,46 68,46" fill="#38bdf8"/><polygon points="96,70 86,64 86,76" fill="#38bdf8"/><text x="62" y="75" text-anchor="middle" font-weight="700">A</text><text x="62" y="114" text-anchor="middle" fill="#6ddaff" font-size="11">${L('anti-B', 'anti-B')}</text><circle cx="154" cy="70" r="24" fill="#dc2626"/><rect x="150" y="38" width="8" height="8" fill="#facc15"/><rect x="178" y="66" width="8" height="8" fill="#facc15"/><text x="154" y="75" text-anchor="middle" font-weight="700">B</text><text x="154" y="114" text-anchor="middle" fill="#ffd479" font-size="11">${L('anti-A', 'anti-A')}</text><circle cx="246" cy="70" r="24" fill="#dc2626"/><polygon points="246,36 240,46 252,46" fill="#38bdf8"/><rect x="270" y="66" width="8" height="8" fill="#facc15"/><text x="246" y="75" text-anchor="middle" font-weight="700">AB</text><text x="246" y="114" text-anchor="middle" fill="#65e7b1" font-size="11">${L('no anti-A/B', 'tanpa anti-A/B')}</text><circle cx="338" cy="70" r="24" fill="#dc2626"/><text x="338" y="75" text-anchor="middle" font-weight="700">O</text><text x="338" y="114" text-anchor="middle" fill="#ff93a5" font-size="11">${L('anti-A, anti-B', 'anti-A, anti-B')}</text><text x="200" y="152" text-anchor="middle" fill="#9db7d5" font-size="11.5">${L('ABO antibodies in plasma', 'Antibodi ABO dalam plasma')}</text></svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Clumping (agglutination) with Anti-A, Anti-B, or Anti-D shows that the corresponding antigen is present on the red blood cells.',
        'O− red cells have none of the three markers shown. Other red-cell antigens still exist.',
        'An AB+ recipient matches all eight donor types in this simplified red-cell comparison.',
        'Real transfusion services assess other antibodies and perform additional compatibility checks.',
      ],
      id: [
        'Penggumpalan (aglutinasi) pada Anti-A, Anti-B, atau Anti-D menunjukkan antigen pasangannya ada di permukaan sel darah merah.',
        'Eritrosit O− tidak memiliki ketiga penanda yang ditampilkan. Antigen eritrosit lainnya tetap ada.',
        'Penerima AB+ cocok dengan delapan golongan donor dalam perbandingan eritrosit sederhana ini.',
        'Layanan transfusi memeriksa antibodi lain dan melakukan pemeriksaan kecocokan tambahan.',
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
        ['Group O matches every donor.', 'In this model an O− recipient matches O− red cells only. The direction matters.'],
        ['A positive Anti-A well tells us the plasma contains anti-B.', 'It shows A on the cells. Both A and AB have A, but AB typically lacks anti-B.'],
      ],
      id: [
        ['Golongan O cocok dengan semua donor.', 'Dalam model ini penerima O− hanya cocok dengan eritrosit O−. Perhatikan arah donor ke penerima.'],
        ['Hasil positif pada Anti-A berarti plasma memiliki anti-B.', 'Hasil itu menunjukkan A pada sel. Golongan A dan AB memiliki A, tetapi AB umumnya tidak memiliki anti-B.'],
      ],
    },
    realWorld: {
      en: [
        'Blood services track red-cell stocks by blood group.',
        'Exposure to D during pregnancy or transfusion can lead to anti-D formation.',
        'In the common ABO inheritance model, Iᴬ and Iᴮ are codominant with each other. Each is dominant over i.',
      ],
      id: [
        'Layanan darah mencatat persediaan eritrosit berdasarkan golongan darah.',
        'Paparan D saat kehamilan atau transfusi dapat memicu pembentukan anti-D.',
        'Dalam model pewarisan ABO yang umum, Iᴬ dan Iᴮ saling kodominan. Keduanya masing-masing dominan terhadap i.',
      ],
    },
    questions: {
      en: [
        { q: 'A blood drop stays smooth with Anti-A, smooth with Anti-B, and smooth with Anti-D. What is the blood type?', a: 'Type O− (no A antigen, no B antigen, and no D antigen).' },
        { q: 'Why does B+ → AB− give a mismatch here?', a: 'The donor cells carry D and the recipient lacks D. Exposure can lead to anti-D formation.' },
      ],
      id: [
        { q: 'Tetesan darah tetap halus pada Anti-A, halus pada Anti-B, dan halus pada Anti-D. Apa golongan darahnya?', a: 'Golongan O− (tidak punya antigen A, tidak punya antigen B, dan tidak punya antigen D).' },
        { q: 'Mengapa B+ → AB− tidak cocok di sini?', a: 'Eritrosit donor memiliki D dan penerima tidak. Paparan D dapat memicu pembentukan anti-D.' },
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
          q: 'Why does A− → AB+ match in this model?',
          options: [
            { text: 'A− red cells have no surface antigens.', why: 'They carry A.' },
            { text: 'The only donor marker here is A, which the recipient also has.', right: true, why: 'The donor cells have A but no B or D. The model finds no conflicting marker.' },
            { text: 'Only D matters.', why: 'The model also checks A and B.' },
          ],
        },
        {
          q: 'Which marker causes a mismatch for B+ → A+?',
          options: [
            { text: 'D', why: 'Both groups have D.' },
            { text: 'A', why: 'The donor cells have no A.' },
            { text: 'B', right: true, why: 'Group A plasma typically contains anti-B, which can bind B on donor cells.' },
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
          q: 'Mengapa A− → AB+ cocok dalam model ini?',
          options: [
            { text: 'Eritrosit A− tidak memiliki antigen permukaan.', why: 'Eritrosit itu memiliki A.' },
            { text: 'Satu-satunya penanda donor di sini adalah A, yang juga ada pada penerima.', right: true, why: 'Donor memiliki A tanpa B atau D. Model tidak menemukan konflik.' },
            { text: 'Hanya D yang menentukan.', why: 'Model juga memeriksa A dan B.' },
          ],
        },
        {
          q: 'Penanda mana yang menyebabkan ketidakcocokan B+ → A+?',
          options: [
            { text: 'D', why: 'Kedua golongan memiliki D.' },
            { text: 'A', why: 'Sel donor tidak memiliki A.' },
            { text: 'B', right: true, why: 'Plasma A umumnya mengandung anti-B yang dapat mengikat B pada sel donor.' },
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
        after: ['Ask what the three markers leave out. Discuss other antibodies and why the model cannot guide care.'],
        answers: ['Mysteries 1–3 are B+, O− and AB+. O+ → B+ matches, A+ → B+ conflicts at A.', 'O− matches all eight recipients in this model. O+ → O− conflicts at D, while the reverse matches.'],
        listen: '“O+ is the universal donor.” Point to the green D diamond on O+ donor cells and test O+ → O− to show why only O− lacks all three antigens.',
        oneDevice: 'Project Mystery patients 1–3, let teams shout out the blood type from the three porcelain wells, then verify donor/recipient pairs as a class.',
      },
      id: {
        goal: 'Siswa membaca pola aglutinasi ABO/Rh pada kartu serum dan menerapkan logika antigen–antibodi pada kecocokan transfusi sel darah merah.',
        time: '40 menit: 5 menit pengantar, 25 menit lab pasien misteri & uji transfusi, 10 menit catatan medis.',
        before: ['Jelaskan beda antigen (penanda DI permukaan eritrosit) dan antibodi (pendeteksi DI plasma).', 'Minta siswa menulis prediksi untuk pola penggumpalan di Anti-B dan Anti-D.'],
        during: ['Pastikan siswa menyimpulkan Pasien misteri 1 (B+), 2 (O−), dan 3 (AB+) dari ketiga sumur.', 'Minta siswa menjelaskan mengapa menukar O+ dan O− membalik status kecocokan.'],
        after: ['Tanyakan apa yang tidak tercakup oleh tiga penanda. Bahas antibodi lain dan alasan model ini tidak bisa menjadi pedoman medis.'],
        answers: ['Misteri 1–3 ialah B+, O− dan AB+. O+ → B+ cocok, A+ → B+ tidak cocok pada A.', 'O− cocok dengan delapan penerima dalam model ini. O+ → O− tidak cocok pada D, sedangkan arah sebaliknya cocok.'],
        listen: '“O+ adalah donor universal.” Tunjukkan belah ketupat D hijau pada eritrosit O+ dan uji O+ → O− untuk membuktikan hanya O− yang bebas ketiga antigen.',
        oneDevice: 'Proyeksikan Pasien misteri 1–3, ajak kelompok menebak golongan darah dari tiga sumur uji, lalu verifikasi pasangan donor–penerima bersama.',
      },
    },
  },
};
