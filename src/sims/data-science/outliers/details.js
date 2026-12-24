// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Find out how one very large or very small number changes the mean and the median.',
      'Find a rule for how far the mean moves.',
      'Decide whether the mean or the median describes a group better.',
      'Find out what to do with a number that is far from the others.',
    ],
    id: [
      'Menyelidiki pengaruh satu angka yang sangat besar atau sangat kecil terhadap rata-rata dan median.',
      'Menemukan aturan tentang seberapa jauh rata-rata bergeser.',
      'Memutuskan apakah rata-rata atau median lebih menggambarkan sebuah kelompok.',
      'Menyelidiki apa yang harus dilakukan dengan angka yang jauh dari yang lain.',
    ],
  },
  tryThis: {
    en: [
      'Switch on “Share all coins equally” and give Raka more coins, one at a time. How many coins must he get until the share of every friend has grown by exactly 1 coin? Try it with 10 friends too.',
      'Under “Numbers”, open List 1, List 2 and List 3. Decide for each one: correct the number, keep it or leave it out? Compare Lists 1 and 2: which numbers do they hold, and is your decision the same?',
      'Can you get a median of 100 coins? How many of the 5 friends need a very large number for that? Predict first, then test it. Then do the same with 10 friends.',
    ],
    id: [
      'Nyalakan “Bagi rata semua koin” dan beri Raka koin satu per satu. Berapa koin yang harus ia dapat sampai bagian setiap teman bertambah tepat 1 koin? Coba juga dengan 10 teman.',
      'Di “Angka-angkanya”, buka Daftar 1, Daftar 2, dan Daftar 3. Putuskan untuk setiap daftar: angkanya dibetulkan, tetap dipakai, atau dikeluarkan? Bandingkan Daftar 1 dan 2: angka apa saja di dalamnya, dan samakah keputusanmu?',
      'Bisakah mediannya menjadi 100 koin? Berapa dari 5 teman yang harus punya angka sangat besar? Tebak dulu, lalu uji. Setelah itu, lakukan juga dengan 10 teman.',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'The mean is what everybody gets when all is put together and shared equally: the total divided by how many there are. That is why every single number counts in the mean. If one number becomes larger, the total grows by the same amount, and this extra is shared among all. So the mean moves by the change divided by how many numbers there are.',
        'An example: four children read 3, 4, 5 and 8 books. That is 20 books, so the mean is 5. The last child reads 12 more books. The mean moves by 12 ÷ 4 = 3, from 5 to 8. Now three of the four children are below the mean.',
        'The median is the number in the middle when all stand in a row from small to large. With an even number of values there are two in the middle, and the median lies halfway between them. For the median it does not matter how far away the largest number is, only that it stands on the right side. It moves only when a number changes to the other side of the middle, or when the middle ones change.',
        'A number far away from the others is called an outlier. That word does not say that the number is wrong. It can be a writing mistake. It can stand for something that nobody measured. And it can be true, and then it is often the most interesting number of all. The number itself does not tell you which it is: you have to look at where it came from.',
      ],
      id: [
        'Rata-rata adalah bagian setiap orang kalau semuanya dikumpulkan lalu dibagi rata: jumlah semua angka dibagi banyaknya angka. Karena itu setiap angka ikut menentukan rata-rata. Kalau satu angka menjadi lebih besar, jumlahnya bertambah sebanyak itu juga, dan tambahan itu dibagi kepada semua. Jadi rata-rata bergeser sebesar perubahannya dibagi banyaknya angka.',
        'Contohnya: empat anak membaca 3, 4, 5, dan 8 buku. Semuanya 20 buku, jadi rata-ratanya 5. Anak terakhir membaca 12 buku lagi. Rata-ratanya bergeser 12 ÷ 4 = 3, dari 5 menjadi 8. Sekarang tiga dari empat anak berada di bawah rata-rata.',
        'Median adalah angka yang berada di tengah kalau semuanya berbaris dari kecil ke besar. Kalau banyaknya angka genap, ada dua angka di tengah, dan mediannya tepat di antara keduanya. Untuk median, tidak penting seberapa jauh angka terbesar itu; yang penting hanya bahwa angka itu berada di sisi kanan. Median baru bergeser kalau ada angka yang pindah ke sisi lain dari tengah, atau kalau angka di tengah sendiri berubah.',
        'Angka yang jauh dari yang lain disebut pencilan. Kata itu tidak berarti angkanya salah. Mungkin itu salah tulis. Mungkin itu tanda untuk sesuatu yang belum diukur. Mungkin juga angkanya benar, dan sering kali justru itulah angka yang paling menarik. Dari angkanya saja kamu tidak tahu yang mana: kamu harus melihat dari mana angka itu berasal.',
      ],
    },
    figure: {
      caption: {
        en: 'Five children and their sweets. The last child gets 10 more. Shared among five, that is 2 more for each, so the mean moves from 4 to 6. The child in the middle still has 4 sweets: the median stays.',
        id: 'Lima anak dan permen mereka. Anak terakhir mendapat 10 permen lagi. Dibagi kepada lima anak, itu 2 permen lagi untuk setiap anak, jadi rata-ratanya bergeser dari 4 menjadi 6. Anak yang di tengah tetap punya 4 permen: mediannya tetap.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const row = (base, list, mean, title) => {
          const y = (v) => base - v * 5.4;
          const bars = list.map((v, i) => `<rect x="${20 + i * 42}" y="${y(v)}" width="28" height="${v * 5.4}" rx="2" fill="${i === 2 ? '#0b8f66' : '#d9a441'}"/><text x="${34 + i * 42}" y="${base + 16}" class="n">${v}</text>`).join('');
          return `<text x="12" y="${base - 96}" class="t">${title}</text>${bars}
  <path d="M12 ${y(4)} H228" stroke="#047857" stroke-width="2.5"/>
  <path d="M12 ${y(mean)} H228" stroke="#1d4ed8" stroke-width="2.5" stroke-dasharray="7 5"/>
  <text x="234" y="${y(mean) - 3}" class="m">${L('mean', 'rata-rata')} ${mean}</text><text x="234" y="${y(4) + 13}" class="d">median 4</text>`;
        };
        return `
<svg viewBox="0 0 330 292" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Two bar charts. Before: 2, 3, 4, 5 and 6 sweets, mean 4, median 4. After: 2, 3, 4, 5 and 16 sweets, mean 6, median 4.', 'Dua diagram batang. Sebelum: 2, 3, 4, 5, dan 6 permen, rata-rata 4, median 4. Sesudah: 2, 3, 4, 5, dan 16 permen, rata-rata 6, median 4.')}">
  <style>text{font:13.5px system-ui,sans-serif;fill:#2a2118}.t{font-weight:700;font-size:14px}.n{text-anchor:middle;font-weight:600}.m{fill:#1d4ed8;font-weight:700}.d{fill:#047857;font-weight:700}</style>
  <rect width="330" height="292" rx="10" fill="#fffaf0"/>
  ${row(118, [2, 3, 4, 5, 6], 4, L('Before: 20 sweets', 'Sebelum: 20 permen'))}
  <path d="M12 144 H318" stroke="#d9cbb0"/>
  ${row(264, [2, 3, 4, 5, 16], 6, L('After: 30 sweets', 'Sesudah: 30 permen'))}
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'The mean is the total divided by how many numbers there are: everything shared equally.',
        'If one number changes, the mean moves by that change divided by how many numbers there are. In a large group one number moves it less.',
        'The median is the number in the middle. One extreme number hardly moves it or does not move it at all.',
        'If most of a group is below the mean, the median says better what is usual in that group.',
        'An outlier can be a mistake, a missing value or the truth. Find out where it comes from before you change anything.',
      ],
      id: [
        'Rata-rata adalah jumlah semua angka dibagi banyaknya angka: semuanya dibagi rata.',
        'Kalau satu angka berubah, rata-rata bergeser sebesar perubahan itu dibagi banyaknya angka. Dalam kelompok besar, satu angka menggesernya lebih sedikit.',
        'Median adalah angka yang di tengah. Satu angka ekstrem hampir tidak menggesernya, atau tidak sama sekali.',
        'Kalau sebagian besar anggota kelompok berada di bawah rata-rata, median lebih menggambarkan keadaan umum kelompok itu.',
        'Pencilan bisa berupa kesalahan, data yang belum ada, atau kenyataan. Cari tahu asalnya sebelum kamu mengubah apa pun.',
      ],
    },
    vocabulary: {
      en: [
        ['Data', 'Numbers or words that somebody has collected, for example the pocket money of a class.'],
        ['Mean', 'The total of all numbers divided by how many there are. In daily life people call it “the average”.'],
        ['Median', 'The number in the middle when all are in order. With two in the middle: the number halfway between them.'],
        ['Outlier', 'A number that is far away from the others.'],
        ['Missing value', 'Something that was not measured or asked. It is not the same as 0.'],
        ['Total', 'What you get when you add all numbers.'],
      ],
      id: [
        ['Data', 'Angka atau kata yang dikumpulkan seseorang, misalnya uang saku satu kelas.'],
        ['Rata-rata', 'Jumlah semua angka dibagi banyaknya angka. Disebut juga rerata atau mean.'],
        ['Median', 'Angka yang di tengah setelah semua diurutkan. Kalau ada dua di tengah: angka tepat di antara keduanya.'],
        ['Pencilan', 'Angka yang jauh dari yang lain. Dalam bahasa Inggris disebut outlier.'],
        ['Data hilang', 'Sesuatu yang tidak diukur atau tidak ditanyakan. Ini tidak sama dengan 0.'],
        ['Jumlah', 'Hasil dari menambahkan semua angka.'],
      ],
    },
    misconceptions: {
      en: [
        ['An outlier is a mistake, so delete it.', 'Some are mistakes, some are true. In the sim, Lists 1 and 2 hold the same numbers: one has a writing mistake, the other is right. Only asking shows the difference.'],
        ['Most people have about the mean.', 'Not if one number is very large. Then nearly everybody can be below the mean.'],
        ['The median never moves.', 'It moves when a number goes to the other side of the middle, and when the numbers in the middle change. If more than half of the numbers become extreme, the median becomes extreme too.'],
        ['The median is always better than the mean.', 'They answer different questions. If you want to know how much money a group has together, you need the mean: mean times how many people is the total. The median cannot tell you that.'],
        ['No answer counts as 0.', 'A 0 pulls the mean down as if somebody had nothing. If you do not know the number, leave the place empty.'],
      ],
      id: [
        ['Pencilan itu salah, jadi hapus saja.', 'Ada yang salah, ada yang benar. Dalam simulasi, Daftar 1 dan 2 berisi angka yang sama: yang satu salah tulis, yang lain benar. Bedanya baru terlihat kalau kamu bertanya.'],
        ['Kebanyakan orang punya kira-kira sebanyak rata-rata.', 'Tidak, kalau ada satu angka yang sangat besar. Hampir semua orang bisa berada di bawah rata-rata.'],
        ['Median tidak pernah bergeser.', 'Median bergeser kalau ada angka yang pindah ke sisi lain dari tengah, dan kalau angka di tengah berubah. Kalau lebih dari separuh angkanya menjadi ekstrem, mediannya juga menjadi ekstrem.'],
        ['Median selalu lebih baik daripada rata-rata.', 'Keduanya menjawab pertanyaan yang berbeda. Untuk mengetahui berapa uang satu kelompok seluruhnya, kamu perlu rata-rata: rata-rata dikali banyaknya orang adalah jumlahnya. Median tidak bisa memberitahumu itu.'],
        ['Tidak menjawab berarti 0.', 'Angka 0 menarik rata-rata turun seolah-olah orang itu tidak punya apa-apa. Kalau angkanya tidak diketahui, biarkan tempatnya kosong.'],
      ],
    },
    realWorld: {
      en: [
        'On 1 January 2020 the weather agency BMKG measured 377 mm of rain in one day at Halim in Jakarta, the most in the city since measurements began in 1866. An outlier, and true: many parts of the city were under water.',
        'BPS reports that employees in Indonesia earned Rp3.33 million a month on average (August 2025). That is a mean. It does not tell you what somebody in the middle earns, because some very high wages pull it up.',
        'Somebody types 1450 cm instead of 145 cm for the height of a pupil. In a class of 30 this one zero moves the mean height by more than 40 cm.',
        'In diving, the highest and the lowest marks of the judges are crossed out before the points are added. One judge with a strange mark cannot decide the result.',
      ],
      id: [
        'Pada 1 Januari 2020, BMKG mengukur hujan 377 mm dalam satu hari di Halim, Jakarta, yang terbanyak di kota itu sejak pengukuran dimulai pada tahun 1866. Itu pencilan, dan benar: banyak wilayah Jakarta terendam banjir.',
        'BPS melaporkan bahwa buruh di Indonesia rata-rata mendapat upah Rp3,33 juta per bulan (Agustus 2025). Itu rata-rata. Angka itu tidak memberi tahu upah orang yang di tengah, karena beberapa upah yang sangat tinggi menariknya ke atas.',
        'Seseorang mengetik 1450 cm, padahal tinggi siswa itu 145 cm. Di kelas berisi 30 siswa, satu angka nol ini menggeser rata-rata tinggi badan lebih dari 40 cm.',
        'Dalam lomba loncat indah, nilai juri yang tertinggi dan terendah dicoret sebelum nilainya dijumlahkan. Satu juri dengan nilai yang aneh tidak bisa menentukan hasilnya.',
      ],
    },
    questions: {
      en: [
        { q: 'Four stalls sell 20, 25, 30 and 45 portions of satay a day. The last one has a feast and sells 40 portions more. By how much does the mean move? Work it out without adding all numbers again.', a: 'The change is 40 and there are 4 stalls: 40 ÷ 4 = 10. The mean moves from 30 to 40. The median stays halfway between 25 and 30, at 27.5.' },
        { q: 'One pupil has 0 points because she was absent. Should this 0 be in the class mean?', a: 'It depends on the question. The 0 does not show what she can do, so for “How well did the class understand it?” leave it out and say so. Better still, let her take the test later.' },
        { q: 'In a street, one house costs ten times as much as the others. You look for a usual house. Do you ask for the mean or the median price?', a: 'The median. The expensive house pulls the mean far above the price of all the other houses.' },
      ],
      id: [
        { q: 'Empat warung menjual 20, 25, 30, dan 45 porsi sate sehari. Warung terakhir mendapat pesanan hajatan dan menjual 40 porsi lagi. Rata-ratanya bergeser berapa? Hitunglah tanpa menjumlahkan semua angka lagi.', a: 'Perubahannya 40 dan ada 4 warung: 40 ÷ 4 = 10. Rata-ratanya bergeser dari 30 menjadi 40. Mediannya tetap di antara 25 dan 30, yaitu 27,5.' },
        { q: 'Seorang siswi mendapat nilai 0 karena tidak hadir. Haruskah angka 0 ini masuk ke rata-rata kelas?', a: 'Tergantung pertanyaannya. Angka 0 itu tidak menunjukkan kemampuannya. Jadi, untuk pertanyaan “Seberapa paham kelas ini?”, keluarkan angka itu dan tuliskan bahwa kamu mengeluarkannya. Lebih baik lagi kalau ia ikut tes susulan.' },
        { q: 'Di sebuah jalan ada satu rumah yang harganya sepuluh kali lipat rumah lainnya. Kamu mencari rumah biasa di sana. Kamu menanyakan rata-rata atau median harganya?', a: 'Median. Rumah yang mahal itu menarik rata-rata jauh di atas harga semua rumah lainnya.' },
      ],
    },
    quiz: {
      en: [
        {
          q: 'In the sim, 10 friends have a mean of 10 coins. Raka gets 30 coins more. What is the mean now?',
          options: [
            { text: '10 coins', why: 'The median stays at 10. The mean uses every number, so it moves.' },
            { text: '40 coins', why: 'Only Raka has 30 more. These 30 coins are shared among 10 friends.' },
            { text: '13 coins', why: 'Right. 30 ÷ 10 = 3, and 10 + 3 = 13.', right: true },
            { text: '16 coins', why: 'That would be right for 5 friends: 30 ÷ 5 = 6.' },
          ],
        },
        {
          q: 'Five children need 11, 12, 13, 14 and 15 minutes to get to school. One day the last child gets stuck in traffic and needs 90 minutes. What happens to the median?',
          options: [
            { text: 'It stays at 13 minutes.', why: 'Right. The last child is still the last in the row, so the same child is in the middle.', right: true },
            { text: 'It goes up to 28 minutes.', why: 'That is the new mean: 75 ÷ 5 = 15 minutes more than before.' },
            { text: 'It goes up to 90 minutes.', why: 'That is the largest number, not the one in the middle.' },
          ],
        },
        {
          q: 'A list of the shoe sizes in a class says: 35, 36, 36, 37, 38, 73. What do you do first?',
          options: [
            { text: 'Delete the 73, because outliers are mistakes.', why: 'It does look wrong. But if you delete it, you also lose the pupil. Ask first.' },
            { text: 'Ask the pupil with the 73.', why: 'Right. Probably the two digits of 37 were swapped, but only asking makes it sure.', right: true },
            { text: 'Keep the 73, because every number counts.', why: 'A number that nobody has checked can spoil the mean.' },
            { text: 'Write the mean of the others in its place.', why: 'Then you make up a number. It looks like data, but nobody measured it.' },
          ],
        },
        {
          q: 'Nine families in a street earn about Rp4 million a month, and one earns Rp100 million. Which number describes a usual family there best?',
          options: [
            { text: 'The mean, because it uses all numbers', why: 'The mean is about Rp13.6 million. No family in the street earns that.' },
            { text: 'The largest number', why: 'Only one of ten families earns that.' },
            { text: 'The mean of the smallest and the largest number', why: 'That is about Rp52 million, far from every family.' },
            { text: 'The median', why: 'Right. It is about Rp4 million, what the family in the middle earns.', right: true },
          ],
        },
      ],
      id: [
        {
          q: 'Dalam simulasi, 10 teman punya rata-rata 10 koin. Raka mendapat 30 koin lagi. Berapa rata-ratanya sekarang?',
          options: [
            { text: '10 koin', why: 'Mediannya memang tetap 10. Rata-rata memakai setiap angka, jadi bergeser.' },
            { text: '40 koin', why: 'Hanya Raka yang mendapat 30 koin lagi. Koin itu dibagi kepada 10 teman.' },
            { text: '13 koin', why: 'Benar. 30 ÷ 10 = 3, dan 10 + 3 = 13.', right: true },
            { text: '16 koin', why: 'Itu benar untuk 5 teman: 30 ÷ 5 = 6.' },
          ],
        },
        {
          q: 'Lima anak butuh 11, 12, 13, 14, dan 15 menit ke sekolah. Suatu hari anak terakhir terjebak macet dan butuh 90 menit. Apa yang terjadi pada mediannya?',
          options: [
            { text: 'Tetap 13 menit.', why: 'Benar. Anak itu tetap yang terakhir dalam barisan, jadi yang di tengah tetap anak yang sama.', right: true },
            { text: 'Naik menjadi 28 menit.', why: 'Itu rata-rata yang baru: 75 ÷ 5 = 15 menit lebih banyak daripada sebelumnya.' },
            { text: 'Naik menjadi 90 menit.', why: 'Itu angka terbesar, bukan angka yang di tengah.' },
          ],
        },
        {
          q: 'Daftar ukuran sepatu di sebuah kelas berisi: 35, 36, 36, 37, 38, 73. Apa yang kamu lakukan pertama kali?',
          options: [
            { text: 'Menghapus 73, karena pencilan pasti salah.', why: 'Angkanya memang tampak salah. Namun, kalau dihapus, data siswa itu ikut hilang. Tanyakan dulu.' },
            { text: 'Bertanya kepada siswa dengan angka 73.', why: 'Benar. Mungkin angka 37 tertulis terbalik, tetapi itu baru pasti setelah ditanyakan.', right: true },
            { text: 'Tetap memakai 73, karena setiap angka penting.', why: 'Angka yang belum diperiksa bisa merusak rata-rata.' },
            { text: 'Menggantinya dengan rata-rata siswa lain.', why: 'Itu berarti mengarang angka. Kelihatannya seperti data, padahal tidak ada yang mengukurnya.' },
          ],
        },
        {
          q: 'Sembilan keluarga di sebuah jalan berpenghasilan sekitar Rp4 juta per bulan, dan satu keluarga Rp100 juta. Angka mana yang paling menggambarkan keluarga pada umumnya di sana?',
          options: [
            { text: 'Rata-rata, karena memakai semua angka', why: 'Rata-ratanya sekitar Rp13,6 juta. Tidak ada keluarga di jalan itu yang berpenghasilan sebesar itu.' },
            { text: 'Angka terbesar', why: 'Hanya satu dari sepuluh keluarga yang berpenghasilan sebesar itu.' },
            { text: 'Rata-rata dari angka terkecil dan terbesar', why: 'Itu sekitar Rp52 juta, jauh dari semua keluarga.' },
            { text: 'Median', why: 'Benar. Mediannya sekitar Rp4 juta, yaitu penghasilan keluarga yang di tengah.', right: true },
          ],
        },
      ],
    },
    teacher: {
      en: {
        goal: 'Students find the rule for how far one number moves the mean, see why the median stays, and check a strange number before they change it.',
        time: 'Two lessons of 35 to 40 minutes: the lab in the first, the three lists and the talk about them in the second.',
        before: [
          'If you can, let five students stand in front with 2, 3, 4, 5 and 6 bottle caps. Let them share equally, then find the one in the middle.',
          'Ask the prediction and let everyone write an answer with a reason. Do not say yet which ones are right.',
        ],
        during: [
          'Let pairs do the lab. One moves the stack, the other fills in the table. They change roles when they go to 10 friends.',
          'Ask while they work: “Raka got 25 coins more. Where are these coins in the mean?” The switch “Share all coins equally” shows it.',
          'If a group is quick: which number of coins for Raka gives a mean of exactly 14 with 5 friends? (32 coins: the mean must rise by 4, and 4 × 5 = 20.)',
        ],
        after: [
          'Let students say the rule in their own words, then test it with 20 friends and 40 coins more, without the sim (2 coins).',
          'Collect outliers from the news or from your own class, without names, and sort them: mistake, missing or true?',
        ],
        answers: [
          'Prediction: the mean moves by 10 coins (50 ÷ 5), from 10 to 20. The median stays at 10.',
          'Lab, 5 friends, Raka with 12, 37 and 62 coins: mean 10, 15, 20. Median 10 each time.',
          'Lab, 10 friends, the same numbers: mean 10, 12.5, 15. Median 10 each time.',
          'Rule: change ÷ number of friends. 25 coins more move the mean by 25 ÷ 5 = 5 or by 25 ÷ 10 = 2.5; with 20 friends by 1.25. The graph shows two straight lines, the one for 5 friends is steeper. With 62 coins for Raka, 4 of 5 friends (9 of 10) are below the mean.',
          'Task 1: 5 coins more, so Raka has 17 and everyone’s share is 11. With 10 friends 10 coins more, so 22.',
          'Task 2: List 1: correct it to 10; the mean goes from 28 to 10, the median from 11 to 10. List 2: keep it; mean 28, median 11. Both lists hold 8, 9, 11, 12 and 100. List 3: leave Budi out; the mean goes from 8 to 10, the median from 9 to 10.',
          'Task 3: with 5 friends, 3 of them need 100 coins. With only 2, the median stays between 10 and 12, depending on which two you choose. With 10 friends, 5 of them give a median of 55 or 56 (halfway between the fifth and the sixth), and 6 give 100. So it takes more than half of the group.',
        ],
        listen: [
          '“The median did not move, so the sim is broken.” Let the student point at the friend in the middle before and after the change.',
          '“100 is too much, so it is wrong.” Ask how the student knows. Then compare Lists 1 and 2.',
          '“The mean goes up by 25 too.” Switch on “Share all coins equally” and ask who gets the 25 coins.',
        ],
        oneDevice: 'Show the sim to the whole class. Before each change, everyone writes down the new mean and the new median. Then one student moves the stack. For the three lists the class votes twice with raised hands: before and after asking the friend.',
      },
      id: {
        goal: 'Siswa menemukan aturan tentang seberapa jauh satu angka menggeser rata-rata, memahami mengapa median tetap, dan memeriksa angka yang aneh sebelum mengubahnya.',
        time: 'Dua jam pelajaran (2 × 35 sampai 40 menit): lab pada pertemuan pertama, ketiga daftar dan pembahasannya pada pertemuan kedua.',
        before: [
          'Kalau bisa, minta lima siswa maju membawa 2, 3, 4, 5, dan 6 tutup botol. Minta mereka membagi rata, lalu mencari siapa yang di tengah.',
          'Bacakan pertanyaan prediksi dan minta setiap siswa menulis jawaban dengan alasannya. Jangan beri tahu dulu mana yang benar.',
        ],
        during: [
          'Siswa mengerjakan lab berpasangan. Satu menggeser tumpukan, yang lain mengisi tabel. Mereka bertukar peran saat pindah ke 10 teman.',
          'Tanyakan selama mereka bekerja: “Raka mendapat 25 koin lagi. Di mana koin-koin itu dalam rata-rata?” Sakelar “Bagi rata semua koin” memperlihatkannya.',
          'Untuk kelompok yang cepat: berapa koin Raka supaya rata-ratanya tepat 14 dengan 5 teman? (32 koin: rata-ratanya harus naik 4, dan 4 × 5 = 20.)',
        ],
        after: [
          'Minta siswa mengatakan aturannya dengan kata-kata sendiri, lalu mengujinya untuk 20 teman dan 40 koin tambahan, tanpa simulasi (2 koin).',
          'Kumpulkan pencilan dari berita atau dari kelas sendiri, tanpa nama, lalu kelompokkan: salah, belum ada datanya, atau benar?',
        ],
        answers: [
          'Prediksi: rata-ratanya bergeser 10 koin (50 ÷ 5), dari 10 menjadi 20. Mediannya tetap 10.',
          'Lab, 5 teman, Raka punya 12, 37, dan 62 koin: rata-rata 10, 15, 20. Median selalu 10.',
          'Lab, 10 teman, angka yang sama: rata-rata 10; 12,5; 15. Median selalu 10.',
          'Aturan: perubahan ÷ banyaknya teman. Tambahan 25 koin menggeser rata-rata 25 ÷ 5 = 5 atau 25 ÷ 10 = 2,5; dengan 20 teman 1,25. Grafiknya menunjukkan dua garis lurus, garis untuk 5 teman lebih curam. Ketika Raka punya 62 koin, 4 dari 5 teman (9 dari 10) berada di bawah rata-rata.',
          'Tugas 1: 5 koin lagi, jadi Raka punya 17 dan bagian setiap teman 11. Dengan 10 teman, 10 koin lagi, jadi 22.',
          'Tugas 2: Daftar 1: dibetulkan menjadi 10; rata-ratanya berubah dari 28 menjadi 10, mediannya dari 11 menjadi 10. Daftar 2: tetap dipakai; rata-rata 28, median 11. Kedua daftar berisi 8, 9, 11, 12, dan 100. Daftar 3: Budi dikeluarkan; rata-ratanya berubah dari 8 menjadi 10, mediannya dari 9 menjadi 10.',
          'Tugas 3: dari 5 teman, 3 harus punya 100 koin. Kalau hanya 2, mediannya tetap antara 10 dan 12, tergantung siapa yang kamu pilih. Dari 10 teman, kalau 5 punya 100 koin mediannya 55 atau 56 (tepat di antara teman kelima dan keenam), dan kalau 6 mediannya 100. Jadi diperlukan lebih dari separuh kelompok.',
        ],
        listen: [
          '“Mediannya tidak bergeser, jadi simulasinya rusak.” Minta siswa menunjuk teman yang di tengah sebelum dan sesudah perubahan.',
          '“100 itu terlalu banyak, jadi pasti salah.” Tanyakan dari mana siswa tahu. Lalu bandingkan Daftar 1 dan 2.',
          '“Rata-ratanya juga naik 25.” Nyalakan “Bagi rata semua koin” dan tanyakan siapa yang mendapat 25 koin itu.',
        ],
        oneDevice: 'Tampilkan simulasi untuk seluruh kelas. Sebelum setiap perubahan, semua siswa menulis rata-rata dan median yang baru. Lalu satu siswa menggeser tumpukannya. Untuk ketiga daftar, kelas mengacungkan tangan dua kali: sebelum dan sesudah temannya ditanya.',
      },
    },
  },
};
