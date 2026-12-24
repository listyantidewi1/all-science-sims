// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Hear and see two steady beats that are played at the same time.',
      'Find out how often two beats meet in one round, and how to know it from the two numbers.',
      'Work with tempo in beats per minute.',
      'Tap along with a beat and measure your own error in milliseconds.',
    ],
    id: [
      'Mendengar dan melihat dua ketukan tetap yang dimainkan bersamaan.',
      'Menyelidiki berapa kali dua ketukan bertemu dalam satu putaran, dan cara mengetahuinya dari kedua bilangan.',
      'Menggunakan tempo dalam ketukan per menit.',
      'Mengetuk mengikuti irama dan mengukur selisih waktumu sendiri dalam milidetik.',
    ],
  },
  tryThis: {
    en: [
      'Set the small drum to 2 beats and the big drum to 3. Press Play and tap along with the small drum eight times. Read your average error. Stop, and do the same with the big drum. With which drum is your error smaller?',
      'Set the small drum to 6 beats. For which numbers of the big drum do both sound together only once in a round? Find all of them.',
      'Find all pairs of numbers for which one round has exactly 24 small steps. It does not matter which drum plays which number.',
    ],
    id: [
      'Atur gendang kecil ke 2 ketukan dan gendang besar ke 3. Tekan Mainkan, lalu ikutlah mengetuk gendang kecil delapan kali. Baca rata-rata selisihmu. Berhenti, lalu lakukan hal yang sama dengan gendang besar. Dengan gendang mana selisihmu lebih kecil?',
      'Atur gendang kecil ke 6 ketukan. Untuk bilangan berapa saja pada gendang besar, keduanya berbunyi bersamaan hanya satu kali dalam satu putaran? Temukan semuanya.',
      'Temukan semua pasangan bilangan yang membuat satu putaran punya tepat 24 langkah kecil. Tidak masalah gendang mana yang memakai bilangan yang mana.',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'Clap a steady beat. A friend claps another steady beat at the same time. You both start together, but your friend claps faster. Now your claps fall between each other, and after a while they meet again. Two different steady beats at the same time make a polyrhythm. Your ear hears them as one new pattern.',
        'How can we know when the beats meet? Cut the round into small steps that are all equally long, so that every beat of both drums falls on a step. Look at the diagram: one drum jumps 3 steps at a time, the other jumps 2 steps. They land on the same step at 6, then at 12, and so on. These are the common multiples of 3 and 2. The first one, 6, is the least common multiple (LCM).',
        'The number of small steps in one round is the least common multiple of the two numbers of beats. How often the drums meet in one round is their greatest common factor (GCF). If the two numbers have no common factor except 1, the drums meet only at the start of each round. If they have one, the pattern repeats earlier: 10 beats against 6 is the same as 5 against 3, played twice.',
        'The tempo says how fast a beat goes. It is counted in beats per minute, also written bpm. At 60 beats per minute, one beat comes every second. In this simulation the tempo slider belongs to the small drum. If the big drum plays twice as many beats in the same round, its tempo is twice as fast.',
        'Tapping along is harder than it sounds. In experiments, many people tap a little before the beat and do not notice it. Real drummers also play some beats louder, and never as evenly as a computer. Here both drums are equally loud and perfectly even, and a computer makes their sounds. That is a simplification.',
      ],
      id: [
        'Tepuklah tangan dengan ketukan yang tetap. Pada saat yang sama, seorang teman menepuk ketukan tetap yang lain. Kalian mulai bersamaan, tetapi temanmu menepuk lebih cepat. Tepukan kalian jadi saling mengisi, dan setelah beberapa saat bertemu lagi. Dua ketukan tetap yang berbeda dan dimainkan bersamaan disebut poliritme. Telingamu mendengarnya sebagai satu pola baru.',
        'Bagaimana kita tahu kapan ketukan itu bertemu? Bagilah satu putaran menjadi langkah-langkah kecil yang sama panjang, sehingga semua ketukan kedua gendang jatuh tepat pada sebuah langkah. Lihat diagram: gendang yang satu melompat 3 langkah setiap kali, yang lain 2 langkah. Keduanya mendarat di langkah yang sama pada 6, lalu 12, dan seterusnya. Itulah kelipatan persekutuan dari 3 dan 2. Yang pertama, yaitu 6, disebut kelipatan persekutuan terkecil (KPK).',
        'Jumlah langkah kecil dalam satu putaran adalah KPK dari kedua jumlah ketukan. Berapa kali kedua gendang bertemu dalam satu putaran adalah faktor persekutuan terbesarnya (FPB). Jika kedua bilangan tidak punya faktor persekutuan selain 1, kedua gendang hanya bertemu di awal setiap putaran. Jika punya, polanya berulang lebih cepat: 10 ketukan lawan 6 sama dengan 5 lawan 3 yang dimainkan dua kali.',
        'Tempo menunjukkan seberapa cepat ketukan berjalan. Tempo dihitung dalam ketukan per menit, sering ditulis bpm. Pada 60 ketukan per menit, satu ketukan muncul setiap detik. Dalam simulasi ini, penggeser tempo berlaku untuk gendang kecil. Jika gendang besar berbunyi dua kali lebih banyak dalam putaran yang sama, temponya dua kali lebih cepat.',
        'Mengetuk mengikuti irama lebih sulit daripada kelihatannya. Dalam percobaan, banyak orang mengetuk sedikit sebelum ketukan tanpa menyadarinya. Pemain gendang sungguhan juga memukul beberapa ketukan lebih keras, dan tidak pernah serata komputer. Di sini kedua gendang sama keras dan jaraknya benar-benar rata, dan bunyinya dibuat oleh komputer. Itu penyederhanaan.',
      ],
    },
    figure: {
      caption: {
        en: 'Two drums on a line of small steps. The orange drum plays every 3 steps, the blue drum every 2 steps. Yellow: both land on the same step and sound together. The pattern repeats after 6 steps.',
        id: 'Dua gendang pada garis langkah kecil. Gendang oranye berbunyi setiap 3 langkah, gendang biru setiap 2 langkah. Kuning: keduanya mendarat di langkah yang sama dan berbunyi bersamaan. Polanya berulang setelah 6 langkah.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en), X = (i) => 26 + i * 27.5, Y = 128;
        const jumps = (by, up, cls) => Array.from({ length: 12 / by }, (_, k) => { const a = X(k * by), b = X((k + 1) * by), h = up ? -1 : 1; return `<path class="${cls}" d="M${a} ${Y + 13 * h}Q${(a + b) / 2} ${Y + h * (by === 3 ? 92 : 66)} ${b} ${Y + 13 * h}"/>`; }).join('');
        const steps = Array.from({ length: 13 }, (_, i) => {
          const a = i % 3 === 0, b = i % 2 === 0, x = X(i);
          return `${a && b ? `<circle cx="${x}" cy="${Y}" r="17" fill="#facc15"/>` : ''}${b ? `<rect x="${x - 10}" y="${Y - 10}" width="20" height="20" rx="3" fill="#1d4ed8"/>` : ''}${a ? `<circle cx="${x}" cy="${Y}" r="${b ? 6.5 : 9}" fill="#ea580c" stroke="#fff" stroke-width="1.2"/>` : ''}${a || b ? '' : `<path d="M${x} ${Y - 6}V${Y + 6}" class="ax"/>`}`;
        }).join('');
        const under = Array.from({ length: 13 }, (_, i) => `<text x="${X(i)}" y="${Y + 82}" text-anchor="middle"${i % 6 === 0 ? ' class="b"' : ''}>${i}</text>`).join('');
        return `
<svg viewBox="0 0 382 262" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('A line of 12 small steps. One drum jumps 3 steps at a time, the other 2 steps. They land together on 0, 6 and 12', 'Garis berisi 12 langkah kecil. Gendang yang satu melompat 3 langkah, yang lain 2 langkah. Keduanya mendarat bersamaan di 0, 6, dan 12')}">
  <style>text{font:15.5px system-ui,sans-serif;fill:currentColor}.b{font-weight:700}.ax{stroke:currentColor;stroke-width:1.6;fill:none}.o{fill:none;stroke:#ea580c;stroke-width:2.5}.l{fill:none;stroke:#3b82f6;stroke-width:2.5}</style>
  <text x="191" y="26" text-anchor="middle">${L('orange drum: every 3 steps', 'gendang oranye: setiap 3 langkah')}</text>
  <path d="M${X(0)} ${Y}H${X(12)}" class="ax"/>
  ${jumps(3, true, 'o')}${jumps(2, false, 'l')}${steps}${under}
  <text x="191" y="250" text-anchor="middle">${L('blue drum: every 2 steps', 'gendang biru: setiap 2 langkah')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'A polyrhythm is two different steady beats that are played at the same time.',
        'One round has as many small steps as the least common multiple (LCM) of the two numbers of beats.',
        'In one round, the drums meet as often as the greatest common factor (GCF) of the two numbers says.',
        'If the two numbers have no common factor except 1, the drums meet only at the start of a round.',
        'Tempo is counted in beats per minute. At 60 beats per minute, one beat comes every second.',
      ],
      id: [
        'Poliritme adalah dua ketukan tetap yang berbeda dan dimainkan bersamaan.',
        'Jumlah langkah kecil dalam satu putaran sama dengan kelipatan persekutuan terkecil (KPK) dari kedua jumlah ketukan.',
        'Dalam satu putaran, kedua gendang bertemu sebanyak faktor persekutuan terbesar (FPB) dari kedua bilangan.',
        'Jika kedua bilangan tidak punya faktor persekutuan selain 1, kedua gendang hanya bertemu di awal putaran.',
        'Tempo dihitung dalam ketukan per menit. Pada 60 ketukan per menit, satu ketukan muncul setiap detik.',
      ],
    },
    vocabulary: {
      en: [
        ['Beat', 'One stroke of a steady rhythm, like the tick of a clock.'],
        ['Round', 'The time in which the pointer goes once around the ring. Musicians also say cycle.'],
        ['Tempo', 'How fast the beats follow each other, in beats per minute (bpm).'],
        ['Polyrhythm', 'Two or more different steady beats at the same time.'],
        ['Least common multiple (LCM)', 'The smallest number that is in the times tables of both numbers. For 2 and 3 it is 6.'],
        ['Greatest common factor (GCF)', 'The largest number that divides both numbers without a remainder. For 10 and 6 it is 2.'],
        ['Millisecond (ms)', 'One thousandth of a second.'],
      ],
      id: [
        ['Ketukan', 'Satu pukulan dari irama yang tetap, seperti detak jam.'],
        ['Putaran', 'Waktu yang dibutuhkan penunjuk untuk mengelilingi lingkaran satu kali. Pemusik juga menyebutnya siklus.'],
        ['Tempo', 'Seberapa cepat ketukan berurutan, dalam ketukan per menit (bpm).'],
        ['Poliritme', 'Dua atau lebih ketukan tetap yang berbeda pada saat yang sama.'],
        ['Kelipatan persekutuan terkecil (KPK)', 'Bilangan terkecil yang merupakan kelipatan dari kedua bilangan. Untuk 2 dan 3, KPK-nya 6.'],
        ['Faktor persekutuan terbesar (FPB)', 'Bilangan terbesar yang membagi habis kedua bilangan. Untuk 10 dan 6, FPB-nya 2.'],
        ['Milidetik (ms)', 'Seperseribu detik.'],
      ],
    },
    misconceptions: {
      en: [
        ['To find the number of small steps, always multiply the two numbers.', 'That works only when the numbers have no common factor except 1. For 10 and 6 the product is 60, but 30 steps are enough.'],
        ['Two different beats never meet.', 'They start together, so they also meet at the start of every new round. Many pairs meet more often.'],
        ['More beats always make the round longer.', 'The big drum just gets faster when you give it more beats, and the round takes as long as before. Only the small drum keeps its tempo in this simulation, so more beats for the small drum do need more time.'],
        ['You tap when you hear the beat.', 'If you waited for the beat, you would always be late. People feel when the next beat will come, and move before they hear it.'],
      ],
      id: [
        ['Untuk mencari jumlah langkah kecil, kalikan saja kedua bilangan.', 'Itu hanya benar jika kedua bilangan tidak punya faktor persekutuan selain 1. Untuk 10 dan 6 hasil kalinya 60, padahal 30 langkah sudah cukup.'],
        ['Dua ketukan yang berbeda tidak pernah bertemu.', 'Keduanya mulai bersamaan, jadi keduanya juga bertemu di awal setiap putaran baru. Banyak pasangan bertemu lebih sering.'],
        ['Makin banyak ketukan, putarannya selalu makin lama.', 'Jika ketukannya ditambah, gendang besar hanya menjadi lebih cepat, dan lama satu putaran tetap sama. Dalam simulasi ini hanya gendang kecil yang temponya tetap, jadi jika ketukan gendang kecil ditambah, putarannya memang lebih lama.'],
        ['Kamu mengetuk saat mendengar ketukan.', 'Jika kamu menunggu ketukannya, kamu pasti selalu terlambat. Orang merasakan kapan ketukan berikutnya datang, dan bergerak sebelum mendengarnya.'],
      ],
    },
    realWorld: {
      en: [
        'Three beats against two is the base of much drum music from West Africa.',
        'In the piano piece Fantaisie-Impromptu by Chopin, one hand plays four notes while the other hand plays three.',
        'Bus A leaves every 10 minutes and bus B every 15 minutes. If both leave at 07:00, they leave together again at 07:30.',
        'Look at the turn lights of two cars that wait at a crossing. They often blink at different speeds, meet, and drift apart again.',
      ],
      id: [
        'Tiga ketukan lawan dua adalah dasar banyak musik gendang dari Afrika Barat.',
        'Dalam karya piano Fantaisie-Impromptu ciptaan Chopin, satu tangan memainkan empat nada sementara tangan yang lain memainkan tiga nada.',
        'Bus A berangkat setiap 10 menit dan bus B setiap 15 menit. Jika keduanya berangkat pukul 07.00, keduanya berangkat bersamaan lagi pukul 07.30.',
        'Perhatikan lampu sein dua mobil yang menunggu di persimpangan. Sering kali kedipannya berbeda kecepatan, bertemu, lalu berselisih lagi.',
      ],
    },
    questions: {
      en: [
        { q: 'The small drum plays 9 beats in a round and the big drum plays 6. How many different moments with a sound are there in one round?', a: 'There are 9 + 6 = 15 beats. Three times both drums sound together, and that is one moment, not two. So there are 15 − 3 = 12 moments. Press “Next beat” to count them.' },
        { q: 'The small drum plays 5 beats in a round at 100 beats per minute. How long is one round?', a: 'One beat takes 60 s ÷ 100 = 0.6 s. Five beats take 5 × 0.6 s = 3 s.' },
        { q: 'Why does 2 against 4 not sound like a real polyrhythm?', a: 'Every beat of the slower drum falls on a beat of the faster drum. No beat falls between the others, so you hear one steady beat, with every second beat louder.' },
      ],
      id: [
        { q: 'Dalam satu putaran gendang kecil berbunyi 9 kali dan gendang besar 6 kali. Berapa banyak saat berbunyi yang berbeda dalam satu putaran?', a: 'Ada 9 + 6 = 15 ketukan. Tiga kali kedua gendang berbunyi bersamaan, dan itu dihitung satu saat, bukan dua. Jadi ada 15 − 3 = 12 saat. Tekan “Ketukan berikutnya” untuk menghitungnya.' },
        { q: 'Gendang kecil berbunyi 5 kali dalam satu putaran dengan tempo 100 ketukan per menit. Berapa lama satu putaran?', a: 'Satu ketukan berlangsung 60 detik ÷ 100 = 0,6 detik. Lima ketukan berlangsung 5 × 0,6 detik = 3 detik.' },
        { q: 'Mengapa 2 lawan 4 tidak terdengar seperti poliritme sungguhan?', a: 'Setiap ketukan gendang yang lebih lambat jatuh tepat pada ketukan gendang yang lebih cepat. Tidak ada ketukan yang jatuh di antaranya, jadi yang terdengar hanya satu ketukan tetap, dan setiap ketukan kedua lebih keras.' },
      ],
    },
    quiz: {
      en: [
        { q: 'In the sim, set the small drum to 10 beats and the big drum to 4. How many small steps does one round have?', options: [
          { text: '40', why: 'That is 10 × 4. Both numbers can be divided by 2, so fewer steps are enough.' },
          { text: '14', why: 'That is 10 + 4. The beats of the small drum could not be evenly spread over 14 steps.' },
          { text: '20', why: '20 is the first number in the times tables of both 10 and 4.', right: true },
          { text: '2', why: 'That is how often the drums meet in one round, not the number of small steps.' },
        ] },
        { q: 'A red lamp blinks every 6 seconds, a green lamp every 8 seconds. Now both blink together. After how many seconds do they blink together again?', options: [
          { text: '24 seconds', why: 'The red lamp blinks at 6, 12, 18, 24 and the green one at 8, 16, 24. The first common number is 24.', right: true },
          { text: '14 seconds', why: 'Do not add. At 14 seconds neither lamp blinks.' },
          { text: '48 seconds', why: 'They do blink together at 48 seconds, but they have met before that.' },
          { text: '2 seconds', why: '2 divides both numbers, but at 2 seconds neither lamp blinks.' },
        ] },
        { q: 'The small drum plays 4 beats in a round, and its tempo is 80 beats per minute. The big drum plays 2 beats in the same round. What is the tempo of the big drum?', options: [
          { text: '80 beats per minute', why: 'Then the big drum would also play 4 beats in a round.' },
          { text: '40 beats per minute', why: 'It plays half as many beats in the same time, so its tempo is half as fast.', right: true },
          { text: '160 beats per minute', why: 'That is twice as fast. The big drum plays fewer beats, so it is slower.' },
        ] },
        { q: 'For which pair does every beat of the slower drum fall on a beat of the faster drum?', options: [
          { text: '4 and 6', why: 'They meet twice in a round. The other two beats of the slower drum fall between.' },
          { text: '5 and 7', why: 'They meet only at the start of a round.' },
          { text: '3 and 4', why: 'They meet only at the start of a round.' },
          { text: '3 and 9', why: '9 is a multiple of 3, so all 3 beats of the slower drum have a partner.', right: true },
        ] },
      ],
      id: [
        { q: 'Di simulasi, atur gendang kecil ke 10 ketukan dan gendang besar ke 4. Berapa langkah kecil dalam satu putaran?', options: [
          { text: '40', why: 'Itu 10 × 4. Kedua bilangan bisa dibagi 2, jadi langkah yang lebih sedikit sudah cukup.' },
          { text: '14', why: 'Itu 10 + 4. Ketukan gendang kecil tidak bisa dibagi rata pada 14 langkah.' },
          { text: '20', why: '20 adalah bilangan pertama yang merupakan kelipatan 10 dan juga kelipatan 4.', right: true },
          { text: '2', why: 'Itu berapa kali kedua gendang bertemu dalam satu putaran, bukan jumlah langkah kecilnya.' },
        ] },
        { q: 'Lampu merah berkedip setiap 6 detik, lampu hijau setiap 8 detik. Sekarang keduanya berkedip bersamaan. Berapa detik lagi keduanya berkedip bersamaan?', options: [
          { text: '24 detik', why: 'Lampu merah berkedip pada detik ke-6, 12, 18, 24 dan lampu hijau pada detik ke-8, 16, 24. Bilangan pertama yang sama adalah 24.', right: true },
          { text: '14 detik', why: 'Jangan dijumlahkan. Pada detik ke-14 tidak ada lampu yang berkedip.' },
          { text: '48 detik', why: 'Pada detik ke-48 keduanya memang berkedip bersamaan, tetapi sebelum itu keduanya sudah bertemu.' },
          { text: '2 detik', why: '2 membagi kedua bilangan, tetapi pada detik ke-2 tidak ada lampu yang berkedip.' },
        ] },
        { q: 'Gendang kecil berbunyi 4 kali dalam satu putaran dengan tempo 80 ketukan per menit. Gendang besar berbunyi 2 kali dalam putaran yang sama. Berapa tempo gendang besar?', options: [
          { text: '80 ketukan per menit', why: 'Kalau begitu, gendang besar juga berbunyi 4 kali dalam satu putaran.' },
          { text: '40 ketukan per menit', why: 'Dalam waktu yang sama ketukannya setengahnya, jadi temponya juga setengahnya.', right: true },
          { text: '160 ketukan per menit', why: 'Itu dua kali lebih cepat. Ketukan gendang besar lebih sedikit, jadi temponya lebih lambat.' },
        ] },
        { q: 'Pada pasangan mana setiap ketukan gendang yang lebih lambat jatuh tepat pada ketukan gendang yang lebih cepat?', options: [
          { text: '4 dan 6', why: 'Keduanya bertemu dua kali dalam satu putaran. Dua ketukan lain dari gendang yang lebih lambat jatuh di antaranya.' },
          { text: '5 dan 7', why: 'Keduanya hanya bertemu di awal putaran.' },
          { text: '3 dan 4', why: 'Keduanya hanya bertemu di awal putaran.' },
          { text: '3 dan 9', why: '9 adalah kelipatan 3, jadi ketiga ketukan gendang yang lebih lambat punya pasangan.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students can explain with their own table how the two numbers of beats decide when the drums sound together.',
        time: '35 minutes: 5 to clap and predict, 15 for the lab, 10 for the tasks, 5 to talk.',
        before: [
          'Let one half of the class clap 2 beats and the other half 3 beats while you count slowly to 6. The first group claps on 1 and 4, the second group on 1, 3 and 5.',
          'Let everyone write down the prediction. Do not discuss it yet.',
          'Check the loudspeaker. Wireless speakers and headphones can delay the sound, and then every tap seems to be wrong by the same amount.',
        ],
        during: [
          'Ask in the lab: “What do 6 and 9 share that 5 and 8 do not?”',
          '“Next beat” goes slowly from beat to beat. Use it for students who cannot hear the meetings at full speed, or who cannot hear well.',
          'Fast students set 2 and 3 and tap both drums with two hands, with keys F and J.',
          'Errors in tapping are normal. Let students compare with their own earlier result, not with each other.',
        ],
        after: [
          'Connect the table with the lesson about LCM and GCF: Steps is the LCM, Together is the GCF.',
          'Let students invent two buses, lamps or bells that meet again after 30 minutes.',
        ],
        answers: [
          'Prediction: 2 times. 4 and 6 can both be divided by 2, so the round consists of two equal halves.',
          'Lab (Small, Big, Steps, Together): 3, 5, 15, 1. 4, 6, 12, 2. 4, 7, 28, 1. 3, 6, 6, 3. 6, 9, 18, 3. 5, 8, 40, 1.',
          'Step 3: 4 and 6, 3 and 6, 6 and 9. These pairs have a common factor larger than 1.',
          'Step 4: both products are always equal, for example 6 × 9 = 54 and 18 × 3 = 54.',
          'Task 1: there is no single right answer. Many people tap a little too early. A smaller average error means a better match.',
          'Task 2: 5, 7 and 11. They share no factor with 6 except 1.',
          'Task 3: 3 and 8, and 6 and 8. No other pair from 2 to 11 gives 24.',
        ],
        listen: '“You just multiply.” Ask for the small steps of 4 and 6. The product is 24, but the ring shows 12.',
        oneDevice: 'Project the ring and turn up the sound. Half of the class claps with the small drum, the other half stamps with the big drum. Everyone fills in the printed table and raises a hand when both sound together.',
      },
      id: {
        goal: 'Siswa dapat menjelaskan dengan tabelnya sendiri bagaimana kedua jumlah ketukan menentukan kapan kedua gendang berbunyi bersamaan.',
        time: '35 menit: 5 untuk bertepuk dan prediksi, 15 untuk lab, 10 untuk tugas, 5 untuk diskusi.',
        before: [
          'Minta separuh kelas menepuk 2 ketukan dan separuh lainnya 3 ketukan, sementara guru menghitung pelan sampai 6. Kelompok pertama menepuk pada hitungan 1 dan 4, kelompok kedua pada 1, 3, dan 5.',
          'Minta semua siswa menulis prediksi. Jangan dibahas dahulu.',
          'Periksa speaker. Speaker dan headphone nirkabel bisa membuat suara terlambat, sehingga semua ketukan siswa tampak meleset dengan selisih yang sama.',
        ],
        during: [
          'Saat lab, tanyakan: “Apa kesamaan 6 dan 9 yang tidak dimiliki 5 dan 8?”',
          'Tombol “Ketukan berikutnya” maju pelan-pelan, satu demi satu. Gunakan untuk siswa yang belum bisa mendengar pertemuannya pada kecepatan penuh, atau yang sulit mendengar.',
          'Siswa yang cepat bisa mengatur 2 dan 3, lalu mengetuk kedua gendang dengan dua tangan memakai tombol F dan J.',
          'Meleset saat mengetuk itu wajar. Minta siswa membandingkan dengan hasilnya sendiri sebelumnya, bukan dengan hasil teman.',
        ],
        after: [
          'Hubungkan tabel dengan pelajaran KPK dan FPB: Langkah adalah KPK, Bersama adalah FPB.',
          'Minta siswa membuat soal sendiri tentang dua bus, lampu, atau bel yang bertemu lagi setelah 30 menit.',
        ],
        answers: [
          'Prediksi: 2 kali. 4 dan 6 sama-sama bisa dibagi 2, jadi satu putaran terdiri atas dua bagian yang sama.',
          'Lab (Kecil, Besar, Langkah, Bersama): 3, 5, 15, 1. 4, 6, 12, 2. 4, 7, 28, 1. 3, 6, 6, 3. 6, 9, 18, 3. 5, 8, 40, 1.',
          'Langkah 3: 4 dan 6, 3 dan 6, 6 dan 9. Pasangan ini punya faktor persekutuan yang lebih besar dari 1.',
          'Langkah 4: kedua hasil kali selalu sama, misalnya 6 × 9 = 54 dan 18 × 3 = 54.',
          'Tugas 1: tidak ada satu jawaban yang benar. Banyak orang mengetuk sedikit terlalu cepat. Rata-rata selisih yang lebih kecil berarti lebih tepat.',
          'Tugas 2: 5, 7, dan 11. Bilangan ini tidak punya faktor persekutuan dengan 6 selain 1.',
          'Tugas 3: 3 dan 8, serta 6 dan 8. Tidak ada pasangan lain dari 2 sampai 11 yang menghasilkan 24.',
        ],
        listen: '“Tinggal dikalikan saja.” Tanyakan jumlah langkah kecil untuk 4 dan 6. Hasil kalinya 24, tetapi lingkaran menunjukkan 12.',
        oneDevice: 'Tampilkan lingkaran dengan proyektor dan keraskan suaranya. Separuh kelas bertepuk mengikuti gendang kecil, separuh lainnya mengentakkan kaki mengikuti gendang besar. Semua mengisi tabel yang sudah dicetak dan mengangkat tangan saat keduanya berbunyi bersamaan.',
      },
    },
  },
};
