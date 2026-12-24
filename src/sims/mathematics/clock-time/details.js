// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Read a clock with hands: first full and half hours, then quarter hours, then every five minutes.',
      'Say the same time in three ways: with hands, in digits (15:30) and in words.',
      'Describe how the short hand moves while the long hand goes round once.',
      'Work out how long something takes from its start and its end.',
    ],
    id: [
      'Membaca jam jarum: mula-mula jam tepat dan setengah jam, lalu seperempat jam, kemudian setiap lima menit.',
      'Menyatakan waktu yang sama dengan tiga cara: dengan jarum, dengan angka (15.30), dan dengan kata-kata.',
      'Menjelaskan gerak jarum pendek selama jarum panjang berputar satu kali.',
      'Menghitung lama suatu kegiatan dari waktu mulai dan waktu selesainya.',
    ],
  },
  tryThis: {
    en: [
      'Set 03:30, then press “+1 hour” until the digital clock shows 15:30. What is the same at both times? What is different? Look at the hands, the window and the words.',
      'Choose “How long?”. You go to sleep at 20:45 and get up at 05:30. Say first how long you think it is. Then set the two clocks and count the jumps.',
      'Choose “Explore the clock” and start at 03:00. Turn the long hand forwards until it lies exactly over the short hand. Will that be at 03:15? Find the minute that fits best.',
    ],
    id: [
      'Atur jam ke 03.30, lalu tekan “+1 jam” sampai jam digital menunjukkan 15:30. Apa yang sama pada kedua waktu itu? Apa yang berbeda? Perhatikan jarum, jendela, dan kata-katanya.',
      'Pilih “Berapa lama?”. Kamu tidur pukul 20.45 dan bangun pukul 05.30. Sebutkan dulu perkiraanmu. Lalu atur kedua jam dan hitung lompatannya.',
      'Pilih “Jelajahi jam” dan mulai dari 03.00. Putar jarum panjang ke depan sampai tepat menutupi jarum pendek. Apakah itu terjadi pada pukul 03.15? Cari menit yang paling cocok.',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'A clock with hands has the numbers 1 to 12 in a circle. The short hand shows the hour. It needs 12 hours to go round once. The long hand shows the minutes. It needs one hour, 60 minutes, to go round once. There are 60 small marks at the edge, one for each minute. From one number to the next there are 5 minutes, so the long hand on the 4 means 4 × 5 = 20 minutes.',
        'The two hands are joined by small wheels with teeth, so they always move together. While the long hand goes all the way round, the short hand moves slowly from one number to the next. It does not wait and then jump. That is why you can almost tell the time from the short hand alone: a little past the 3 is just after three o’clock, and just before the 4 is nearly four o’clock.',
        'The hands go round twice a day. So the clock on the wall cannot say whether it is 3 in the night or 3 in the afternoon. The 24-hour clock can: after 12:00 it counts on, 13:00, 14:00, up to 23:59. To get the 24-hour time in the afternoon, add 12 to the hour: 3 + 12 = 15. In English you can also write a.m. (from midnight to noon) and p.m. (from noon to midnight): 15:30 is 3:30 p.m.',
        'Be careful with other languages. In English 3:30 is “half past three”: half an hour after three. In Indonesian it is “setengah empat”, which means “half of four”: half an hour before four. German and Dutch count in the same way as Indonesian. And some people in Britain say “half four” for 4:30, not for 3:30.',
        'How long something takes is a different question. Count on from the start: first in whole hours, then the minutes that are left. From 10:40 to 12:05: one hour to 11:40, then 25 minutes to 12:05. That is 1 hour 25 minutes. You cannot simply write 12.05 − 10.40 on paper, because an hour has 60 minutes and not 100.',
      ],
      id: [
        'Jam jarum mempunyai angka 1 sampai 12 yang melingkar. Jarum pendek menunjukkan jam. Jarum ini memerlukan 12 jam untuk satu putaran. Jarum panjang menunjukkan menit. Jarum ini memerlukan satu jam, yaitu 60 menit, untuk satu putaran. Di tepinya ada 60 garis kecil, satu untuk setiap menit. Dari satu angka ke angka berikutnya ada 5 menit, jadi jarum panjang di angka 4 berarti 4 × 5 = 20 menit.',
        'Kedua jarum dihubungkan oleh roda-roda gigi kecil, jadi keduanya selalu bergerak bersama. Selama jarum panjang berputar satu kali, jarum pendek bergerak perlahan dari satu angka ke angka berikutnya. Jarum pendek tidak menunggu lalu melompat. Karena itu kamu hampir bisa membaca waktu dari jarum pendek saja: sedikit melewati angka 3 berarti baru lewat pukul tiga, dan sedikit sebelum angka 4 berarti hampir pukul empat.',
        'Kedua jarum melewati angka yang sama dua kali sehari. Jadi jam dinding tidak bisa memberi tahu apakah sekarang pukul 3 dini hari atau pukul 3 sore. Waktu 24 jam bisa: sesudah pukul 12.00 hitungannya diteruskan, 13.00, 14.00, sampai 23.59. Untuk waktu sesudah tengah hari, tambahkan 12 pada jamnya: 3 + 12 = 15. Jadi pukul tiga sore ditulis 15.00.',
        'Hati-hati dengan kata setengah. Pukul “setengah empat” adalah 03.30 atau 15.30, yaitu setengah jam sebelum pukul empat. Bahasa Inggris menghitungnya dari jam yang sudah lewat: 03.30 disebut half past three, artinya setengah jam sesudah pukul tiga. Sebagian orang Inggris juga berkata half four, dan artinya 04.30, bukan 03.30.',
        'Kata “pukul” menunjukkan waktu, sedangkan “jam” menunjukkan lamanya: kita mulai pukul 3 dan bermain selama 3 jam. Untuk mencari lamanya, hitung maju dari waktu mulai: jam penuh dulu, lalu sisa menitnya. Dari 10.40 sampai 12.05: satu jam sampai 11.40, lalu 25 menit sampai 12.05. Jadi lamanya 1 jam 25 menit. Kamu tidak bisa langsung menghitung 12,05 − 10,40, karena satu jam ada 60 menit, bukan 100.',
      ],
    },
    figure: {
      caption: {
        en: 'The same time can be named from the hour before or from the hour after. English looks back: half past three. Indonesian looks ahead: setengah empat, half an hour before four. Both mean 3:30.',
        id: 'Waktu yang sama bisa disebut dari jam sebelumnya atau dari jam sesudahnya. Bahasa Indonesia melihat ke depan: setengah empat, setengah jam sebelum pukul empat. Bahasa Inggris melihat ke belakang: half past three, setengah jam sesudah pukul tiga. Keduanya berarti 03.30.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en), cx = 170, cy = 92, r = 80, f = (n) => n.toFixed(1);
        const at = (a, k) => `${f(cx + Math.sin(a) * r * k)} ${f(cy - Math.cos(a) * r * k)}`, T = 2 * Math.PI;
        const face = Array.from({ length: 60 }, (_, i) => `<path d="M${at((i / 60) * T, i % 5 ? 0.92 : 0.87)}L${at((i / 60) * T, 0.97)}" stroke="currentColor" stroke-width="${i % 5 ? 0.8 : 2}"/>`).join('');
        const nums = Array.from({ length: 12 }, (_, i) => { const a = ((i + 1) / 12) * T; return `<text x="${f(cx + Math.sin(a) * r * 0.7)}" y="${f(cy - Math.cos(a) * r * 0.7 + 5)}" class="m b">${i + 1}</text>`; }).join('');
        const h = (3.5 / 12) * T;
        return `
<svg viewBox="0 0 340 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('A clock at half past three. Below it a line from 3 o’clock to 4 o’clock: half past three looks back to three, setengah empat looks ahead to four', 'Jam yang menunjukkan pukul setengah empat. Di bawahnya garis dari pukul 3 sampai pukul 4: setengah empat melihat ke pukul empat, half past three melihat ke pukul tiga')}">
  <style>text{font:14.5px system-ui,sans-serif;fill:currentColor}.m{text-anchor:middle}.b{font-weight:700}.h{fill:#2563eb;font-weight:700}.n{fill:#dc2626;font-weight:700}.e{fill:#7e22ce;font-weight:700}.i{fill:#15803d;font-weight:700}@media (prefers-color-scheme:dark){.h{fill:#93c5fd}.n{fill:#fca5a5}.e{fill:#d8b4fe}.i{fill:#86efac}}</style>
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="currentColor" stroke-width="3"/>${face}${nums}
  <path d="M${cx} ${cy}L${at(h, 0.5)}" stroke="#2563eb" stroke-width="7" stroke-linecap="round"/><path d="M${cx} ${cy}L${at(Math.PI, 0.8)}" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="5" fill="currentColor"/>
  <text x="262" y="80" class="h">${L('short', 'jarum')}</text><text x="262" y="98" class="h">${L('hand:', 'pendek:')}</text><text x="262" y="116">${L('between', 'antara')}</text><text x="262" y="134">${L('3 and 4', '3 dan 4')}</text>
  <text x="4" y="80" class="n">${L('long', 'jarum')}</text><text x="4" y="98" class="n">${L('hand:', 'panjang:')}</text><text x="4" y="116">${L('30 minutes', '30 menit')}</text>
  <path d="M46 246H294" stroke="currentColor" stroke-width="3"/><path d="M46 237V255M170 237V255M294 237V255" stroke="currentColor" stroke-width="3"/>
  <text x="46" y="275" class="m b">3${L(':', '.')}00</text><text x="170" y="275" class="m b">3${L(':', '.')}30</text><text x="294" y="275" class="m b">4${L(':', '.')}00</text>
  <path d="M164 232H58" stroke="#9333ea" stroke-width="2.5"/><path d="M62 226L50 232L62 238z" fill="#9333ea"/><path d="M176 232H282" stroke="#16a34a" stroke-width="2.5"/><path d="M278 226L290 232L278 238z" fill="#16a34a"/>
  <text x="98" y="204" class="m">${L('English:', 'Inggris:')}</text><text x="98" y="222" class="m e">half past three</text>
  <text x="246" y="204" class="m">${L('Indonesian:', 'Indonesia:')}</text><text x="246" y="222" class="m i">setengah empat</text>
  <text x="170" y="301" class="m">${L('one hour = 60 minutes', 'satu jam = 60 menit')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'The short hand shows the hour. The long hand shows the minutes.',
        'From one number to the next, the long hand needs 5 minutes and the short hand needs 1 hour.',
        'The two hands move together, and the short hand never jumps. At half past, it stands half way between two numbers.',
        'The hands go round twice a day. The 24-hour clock tells the two rounds apart: 03:30 and 15:30.',
        'To find how long something takes, count on in whole hours first, then in minutes. One hour is 60 minutes.',
      ],
      id: [
        'Jarum pendek menunjukkan jam. Jarum panjang menunjukkan menit.',
        'Dari satu angka ke angka berikutnya, jarum panjang memerlukan 5 menit dan jarum pendek memerlukan 1 jam.',
        'Kedua jarum bergerak bersama, dan jarum pendek tidak pernah melompat. Pada pukul setengah, jarum pendek berada di tengah antara dua angka.',
        'Kedua jarum berputar dua kali dalam sehari semalam. Waktu 24 jam membedakan kedua putaran itu: 03.30 dan 15.30.',
        'Untuk mencari lama waktu, hitung maju dalam jam penuh dulu, lalu dalam menit. Satu jam sama dengan 60 menit.',
      ],
    },
    vocabulary: {
      en: [
        ['Hour hand', 'The short hand. It goes round once in 12 hours.'],
        ['Minute hand', 'The long hand. It goes round once in 60 minutes.'],
        ['O’clock', 'Exactly the full hour: the long hand points to the 12.'],
        ['Half past', '30 minutes after the hour. Half past seven is 7:30.'],
        ['Quarter past, quarter to', '15 minutes after the hour (long hand on the 3), 15 minutes before the next hour (long hand on the 9).'],
        ['24-hour clock', 'It counts the hours of the whole day, from 00:00 to 23:59. 15:30 is half past three in the afternoon.'],
        ['a.m. and p.m.', 'a.m.: from midnight to noon. p.m.: from noon to midnight.'],
      ],
      id: [
        ['Jarum jam', 'Jarum pendek. Berputar satu kali dalam 12 jam.'],
        ['Jarum menit', 'Jarum panjang. Berputar satu kali dalam 60 menit.'],
        ['Tepat', 'Jam penuh: jarum panjang menunjuk angka 12. Pukul tiga tepat adalah 03.00 atau 15.00.'],
        ['Setengah', '30 menit sebelum jam yang disebut. Pukul setengah delapan adalah 07.30.'],
        ['Lewat seperempat, kurang seperempat', '15 menit sesudah jam itu (jarum panjang di angka 3), 15 menit sebelum jam itu (jarum panjang di angka 9).'],
        ['Waktu 24 jam', 'Cara menghitung jam sepanjang hari, dari 00.00 sampai 23.59. Pukul 15.30 adalah pukul setengah empat sore.'],
        ['Pukul dan jam', '“Pukul 2” adalah waktu, “2 jam” adalah lamanya.'],
      ],
    },
    misconceptions: {
      en: [
        ['The long hand on the 3 means 3 minutes.', 'It means 15 minutes. For the long hand, every number is worth 5 minutes: 3 × 5 = 15.'],
        ['At half past three the short hand points exactly to the 3.', 'By then it has moved half of the way to the 4. If it still points exactly to the 3, the clock is broken or badly set.'],
        ['“Setengah empat” is half past four.', 'It is half past three. Indonesian names the hour that is coming.'],
        ['15:30 is five thirty in the afternoon, because 15 ends in 5.', 'Take away 12, not 10: 15 − 12 = 3. It is half past three in the afternoon.'],
        ['From 07:30 to 09:15 is 2 hours 15 minutes, because 9 − 7 = 2.', 'Two hours after 07:30 is 09:30, and that is later than 09:15. Count on: 1 hour to 08:30, then 45 minutes.'],
      ],
      id: [
        ['Jarum panjang di angka 3 berarti 3 menit.', 'Artinya 15 menit. Untuk jarum panjang, setiap angka bernilai 5 menit: 3 × 5 = 15.'],
        ['Pada pukul 03.30 jarum pendek menunjuk tepat ke angka 3.', 'Saat itu jarum pendek sudah bergerak setengah jalan ke angka 4. Kalau masih tepat di angka 3, jamnya rusak atau salah diatur.'],
        ['Setengah empat sama dengan 04.30.', 'Setengah empat adalah 03.30, yaitu setengah jam sebelum pukul empat. Pukul 04.30 disebut setengah lima.'],
        ['Pukul 15.30 sama dengan setengah enam sore, karena 15 berakhir dengan 5.', 'Kurangi 12, bukan 10: 15 − 12 = 3. Jadi 15.30 adalah pukul setengah empat sore.'],
        ['Dari 07.30 sampai 09.15 lamanya 2 jam 15 menit, karena 9 − 7 = 2.', 'Dua jam sesudah 07.30 adalah 09.30, dan itu lebih lambat daripada 09.15. Hitung maju: 1 jam sampai 08.30, lalu 45 menit.'],
      ],
    },
    realWorld: {
      en: [
        'Train and plane tickets use the 24-hour clock, so that nobody comes at 7 in the evening for a train at 07:00.',
        'A school timetable shows when a lesson starts and ends. With that you can work out how long the break is.',
        'A recipe says “bake for 45 minutes”. You read the clock now and count on 45 minutes.',
        'A digital clock shows 15:30. Look at the wall clock at the same moment and see where its hands stand.',
      ],
      id: [
        'Tiket kereta dan pesawat memakai waktu 24 jam, supaya tidak ada yang datang pukul 7 malam untuk kereta pukul 07.00.',
        'Jadwal pelajaran menunjukkan kapan pelajaran mulai dan selesai. Dari situ kamu bisa menghitung lama istirahat.',
        'Jadwal salat ditulis dengan waktu 24 jam. Kalau magrib pukul 17.52, sekitar 8 menit lagi pukul 18.00.',
        'Jam digital menulis 15:30 dengan titik dua. Di buku pelajaran biasanya ditulis 15.30 dengan titik. Waktunya sama.',
      ],
    },
    questions: {
      en: [
        { q: 'The long hand of a clock has fallen off. The short hand stands half way between the 8 and the 9. What time is it, roughly?', a: 'About half past eight. The short hand has done half of the way from 8 to 9, so about half of the hour has passed.' },
        { q: 'A film starts at 18:20 and ends at 20:05. How long is it?', a: '1 hour 45 minutes. From 18:20 to 19:20 is 1 hour, and from 19:20 to 20:05 is 45 minutes.' },
        { q: 'A clock is painted on a toy. The long hand points to the 6 and the short hand exactly to the 9. What is wrong?', a: 'The two hands do not fit together. At half past, the short hand must stand half way between two numbers, for example between the 9 and the 10.' },
      ],
      id: [
        { q: 'Jarum panjang sebuah jam lepas. Jarum pendeknya berada di tengah antara angka 8 dan 9. Kira-kira pukul berapa?', a: 'Kira-kira pukul setengah sembilan. Jarum pendek sudah menempuh setengah jalan dari 8 ke 9, jadi sekitar setengah jam sudah lewat.' },
        { q: 'Sebuah film mulai pukul 18.20 dan selesai pukul 20.05. Berapa lamanya?', a: '1 jam 45 menit. Dari 18.20 sampai 19.20 adalah 1 jam, dan dari 19.20 sampai 20.05 adalah 45 menit.' },
        { q: 'Pada sebuah mainan ada gambar jam. Jarum panjangnya menunjuk angka 6 dan jarum pendeknya tepat ke angka 9. Apa yang salah?', a: 'Kedua jarumnya tidak cocok. Saat jarum panjang di angka 6, jarum pendek harus berada di tengah antara dua angka, misalnya antara 9 dan 10.' },
      ],
    },
    quiz: {
      en: [
        { q: 'In “Explore the clock”, set 08:24 with the dotted lines switched on. Where does the short hand stand?', options: [
          { text: 'Exactly on the 8.', why: 'It stood there at 08:00. Since then it has moved on a little.' },
          { text: '24 small marks past the 8.', why: 'That would be almost at the 1. The long hand is the one that has moved 24 marks.' },
          { text: '2 small marks past the 8.', why: 'The short hand moves one small mark in 12 minutes, so 2 marks in 24 minutes.', right: true },
          { text: 'Half way between the 8 and the 9.', why: 'It gets there at 08:30.' },
        ] },
        { q: 'The long hand points to the 9. The short hand is just before the 5. What time is it?', options: [
          { text: '4:45', why: 'The short hand has not reached the 5 yet, so the hour is still 4. The 9 means 9 × 5 = 45 minutes.', right: true },
          { text: '5:45', why: 'At 5:45 the short hand would be just before the 6.' },
          { text: '9:25', why: 'The hands are swapped here. The short hand shows the hour.' },
          { text: '4:09', why: 'On the 9 the long hand shows 9 × 5 = 45 minutes, not 9.' },
        ] },
        { q: 'Your friend says: “Come at half past six in the evening.” Which time is on your digital clock then?', options: [
          { text: '06:30', why: 'That is half past six in the morning.' },
          { text: '16:30', why: 'You added 10. For the afternoon and evening, add 12: 6 + 12 = 18.' },
          { text: '17:30', why: 'That is half past five in the evening. Half past six comes after six.' },
          { text: '18:30', why: '6 + 12 = 18, and half past means 30 minutes after the hour.', right: true },
        ] },
        { q: 'A bus leaves at 10:50. The trip takes 35 minutes. When does it arrive?', options: [
          { text: '10:85', why: 'After 60 minutes a new hour starts. No clock shows 85 minutes.' },
          { text: '11:25', why: '10 minutes to 11:00, then 25 minutes more.', right: true },
          { text: '11:35', why: 'You forgot that 10 of the 35 minutes are needed to get to 11:00.' },
          { text: '11:15', why: 'That is 25 minutes after 10:50. Count again from 11:00.' },
        ] },
      ],
      id: [
        { q: 'Pada “Jelajahi jam”, atur jam ke 08.24 dan nyalakan garis putus-putusnya. Di mana jarum pendeknya?', options: [
          { text: 'Tepat di angka 8.', why: 'Jarum pendek ada di sana pada pukul 08.00. Sesudah itu sudah bergerak sedikit.' },
          { text: '24 garis kecil setelah angka 8.', why: 'Itu hampir di angka 1. Yang bergerak 24 garis adalah jarum panjang.' },
          { text: '2 garis kecil setelah angka 8.', why: 'Jarum pendek bergerak satu garis kecil dalam 12 menit, jadi 2 garis dalam 24 menit.', right: true },
          { text: 'Di tengah antara angka 8 dan 9.', why: 'Jarum pendek sampai di sana pada pukul 08.30.' },
        ] },
        { q: 'Jarum panjang menunjuk angka 9. Jarum pendek sedikit sebelum angka 5. Pukul berapa itu?', options: [
          { text: '04.45', why: 'Jarum pendek belum sampai di angka 5, jadi jamnya masih 4. Angka 9 berarti 9 × 5 = 45 menit.', right: true },
          { text: '05.45', why: 'Pada pukul 05.45 jarum pendek berada sedikit sebelum angka 6.' },
          { text: '09.25', why: 'Kedua jarumnya tertukar. Jarum pendek menunjukkan jam.' },
          { text: '04.09', why: 'Di angka 9 jarum panjang menunjukkan 9 × 5 = 45 menit, bukan 9.' },
        ] },
        { q: 'Temanmu berkata: “Datanglah pukul setengah tujuh malam.” Waktu mana yang ditunjukkan jam digitalmu saat itu?', options: [
          { text: '06:30', why: 'Itu setengah tujuh pagi.' },
          { text: '16:30', why: 'Kamu menambah 10. Untuk sore dan malam, tambahkan 12: 6 + 12 = 18.' },
          { text: '19:30', why: 'Itu setengah delapan malam. Setengah tujuh berarti setengah jam sebelum pukul tujuh.' },
          { text: '18:30', why: 'Setengah tujuh adalah 30 menit sebelum pukul tujuh malam, yaitu sebelum 19.00.', right: true },
        ] },
        { q: 'Sebuah bus berangkat pukul 10.50. Perjalanannya 35 menit. Pukul berapa bus itu tiba?', options: [
          { text: '10.85', why: 'Sesudah 60 menit mulai jam yang baru. Tidak ada jam yang menunjukkan 85 menit.' },
          { text: '11.25', why: '10 menit sampai pukul 11.00, lalu 25 menit lagi.', right: true },
          { text: '11.35', why: 'Kamu lupa bahwa 10 dari 35 menit itu terpakai untuk sampai ke pukul 11.00.' },
          { text: '11.15', why: 'Itu 25 menit sesudah 10.50. Hitung lagi dari pukul 11.00.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students can read a clock with hands, say the time in digits and words, and explain where the short hand stands between two full hours.',
        time: '40 minutes for grades 3 and 4: 5 to predict, 15 for the lab, 15 for the tasks, 5 to talk. For grades 1 and 2: 15 minutes with “Read the clock” and the switch “Easy”.',
        before: [
          'Ask everyone to draw a clock at 03:00 and one at 03:30. Keep the drawings: many will show the short hand exactly on the 3.',
          'Bring a real clock with a wheel for setting the time. Turning the wheel moves both hands, just as on the screen.',
          'In grades 1 and 2 start with full hours and half hours, then with 5 minutes. The red minute numbers help. Switch them off later.',
        ],
        during: [
          'Let students say aloud where the short hand is: “past the 3”, “half way”, “just before the 4”.',
          'In “Read the clock” every wrong answer has a reason: swapped hands, the 6 read as 6 minutes, or the next hour taken too early. Listen for which one a student chooses.',
          'In “Set the clock” the task changes between words and digits. Some of the digits are afternoon times, such as 15:30.',
          'For “How long?” let students count the jumps themselves before they press “Show the answer”.',
        ],
        after: [
          'Take the drawings from the beginning and let students correct them.',
          'Collect sentences for one day: “At 07:00 we …”, “At 15:30 we …”. Say each time in words as well.',
        ],
        answers: [
          'Prediction: at 03:30 the short hand stands between the 3 and the 4, exactly half way.',
          'Lab: at 03:00, 03:12, 03:24, 03:36 and 03:48 the short hand is 0, 1, 2, 3 and 4 small marks past the 3, and 2½ marks at 03:30. In one hour it moves 5 small marks, from one number to the next. The points of the graph lie on a straight line.',
          'Task 1: the hands stand in the same places. The window, the digital clock (03:30 and 15:30) and the words for the part of the day are different.',
          'Task 2: 8 hours 45 minutes. Eight jumps from 20:45 lead to 04:45, then 45 minutes more.',
          'Task 3: not at 03:15. The short hand has moved on by then. 03:16 fits best; the exact time is about 16 minutes and 22 seconds past three.',
          'The words for the parts of the day have no fixed borders. This simulation says “in the morning” until noon, “in the afternoon” until 17:00, “in the evening” until 21:00 and then “at night”. Other books draw the lines a little differently. Accept any sensible word near a border.',
          'The Indonesian page uses the hours of an Indonesian day: dini hari (3 to 5), pagi (until 11), siang (until 15), sore (until 18), malam. So 11 in the morning is “sebelas siang” there.',
        ],
        listen: '“It is 3:06, the long hand is on the 6.” Ask how many small marks there are from the 12 to the 6. Then count them in fives.',
        oneDevice: 'Switch on “Cover the digital clock” on the projector and press “+1 hour” and “+5 min” a few times. Everybody writes the time on paper and holds it up. Then switch the cover off.',
      },
      id: {
        goal: 'Siswa dapat membaca jam jarum, menyebutkan waktunya dengan angka dan kata-kata, dan menjelaskan letak jarum pendek di antara dua jam penuh.',
        time: '40 menit untuk kelas 3 dan 4: 5 untuk prediksi, 15 untuk lab, 15 untuk tugas, 5 untuk diskusi. Untuk kelas 1 dan 2: 15 menit dengan “Baca jamnya” dan sakelar “Mudah”.',
        before: [
          'Minta semua siswa menggambar jam pada pukul 03.00 dan pukul 03.30. Simpan gambarnya: banyak yang akan menggambar jarum pendek tepat di angka 3.',
          'Bawa jam sungguhan yang punya roda pengatur. Memutar roda itu menggerakkan kedua jarum, sama seperti di layar.',
          'Di kelas 1 dan 2 mulailah dengan jam tepat dan setengah jam, lalu lima menitan. Angka menit merah membantu. Matikan angka itu nanti.',
        ],
        during: [
          'Minta siswa menyebutkan letak jarum pendek dengan lantang: “sedikit melewati 3”, “di tengah”, “sedikit sebelum 4”.',
          'Pada “Baca jamnya” setiap jawaban salah ada alasannya: kedua jarum tertukar, angka 6 dibaca 6 menit, atau jam berikutnya disebut terlalu cepat. Perhatikan jawaban mana yang dipilih siswa.',
          'Pada “Atur jamnya” soalnya bergantian antara kata-kata dan angka. Sebagian angkanya waktu sore, misalnya 15.30.',
          'Pada “Berapa lama?” minta siswa menghitung sendiri lompatannya sebelum menekan “Tampilkan jawaban”.',
        ],
        after: [
          'Ambil lagi gambar dari awal pelajaran dan minta siswa memperbaikinya.',
          'Kumpulkan kalimat untuk satu hari: “Pukul 07.00 kami …”, “Pukul 15.30 kami …”. Sebutkan setiap waktu dengan kata-kata juga.',
        ],
        answers: [
          'Prediksi: pada pukul 03.30 jarum pendek berada di antara angka 3 dan 4, tepat di tengah.',
          'Lab: pada pukul 03.00, 03.12, 03.24, 03.36, dan 03.48 jarum pendek berada 0, 1, 2, 3, dan 4 garis kecil setelah angka 3, dan 2½ garis pada pukul 03.30. Dalam satu jam jarum pendek bergerak 5 garis kecil, dari satu angka ke angka berikutnya. Titik-titik grafiknya terletak pada garis lurus.',
          'Tugas 1: letak kedua jarumnya sama. Yang berbeda adalah jendela, jam digital (03:30 dan 15:30), dan sebutan bagian harinya: dini hari dan sore.',
          'Tugas 2: 8 jam 45 menit. Delapan lompatan dari 20.45 sampai ke 04.45, lalu 45 menit lagi.',
          'Tugas 3: bukan pada pukul 03.15. Saat itu jarum pendek sudah bergeser. Yang paling cocok 03.16; tepatnya sekitar 16 menit 22 detik sesudah pukul tiga.',
          'Batas pagi, siang, sore, dan malam sedikit berbeda antarbuku. Simulasi ini memakai: dini hari 03.00 sampai 05.00, pagi sampai 11.00, siang sampai 15.00, sore sampai 18.00, sesudah itu malam. KBBI menulis dini hari kira-kira 03.00 sampai 05.00, siang kira-kira 11.00 sampai 14.00, dan petang kira-kira dari pukul tiga sampai matahari terbenam. Banyak orang menyebut waktu sejak tengah malam pun dini hari. Terimalah jawaban yang wajar di dekat batasnya.',
        ],
        listen: '“Setengah empat itu 04.30.” Tanyakan: setengah empat itu sebelum atau sesudah pukul empat? Lalu minta siswa mengatur jamnya. Dengarkan juga “pukul 3 lewat 6”, padahal jarum panjangnya di angka 6: hitung bersama lima-lima dari angka 12.',
        oneDevice: 'Nyalakan “Tutup jam digital” di layar proyektor, lalu tekan “+1 jam” dan “+5 menit” beberapa kali. Semua siswa menulis waktunya di kertas dan mengangkatnya. Lalu matikan penutupnya.',
      },
    },
  },
};
