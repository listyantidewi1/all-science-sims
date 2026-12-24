// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Move the tower by the two rules and look for the shortest way.',
      'Measure how the smallest number of moves changes when you add a disk, and describe the pattern as a rule.',
      'Explain how moving a large tower can be split into moving smaller towers.',
    ],
    id: [
      'Memindahkan menara menurut dua aturan dan mencari cara tersingkat.',
      'Mengukur bagaimana jumlah langkah paling sedikit berubah ketika cakram ditambah, lalu merumuskan polanya sebagai aturan.',
      'Menjelaskan bagaimana memindahkan menara besar dapat dipecah menjadi memindahkan menara yang lebih kecil.',
    ],
  },
  tryThis: {
    en: [
      'Take 3 disks and find the shortest way to peg C. The text under the picture tells you if there is a shorter one. How many moves do you need?',
      'Should disk 1 go to B or to C first? Find out which start belongs to the shortest way with 3 disks, and which one with 4 disks.',
      'Take 4 disks and let the computer play. Watch only disk 4 and count how often it moves. Start again and watch disk 3, then disk 2, then disk 1. What do you notice about the four numbers?',
    ],
    id: [
      'Pakai 3 cakram dan temukan cara tersingkat ke pasak C. Teks di bawah gambar memberi tahu apakah masih ada cara yang lebih singkat. Berapa langkah yang kamu perlukan?',
      'Sebaiknya cakram 1 pindah ke B atau ke C dulu? Cari tahu awal mana yang menuju cara tersingkat dengan 3 cakram, dan mana yang dengan 4 cakram.',
      'Pakai 4 cakram dan biarkan komputer bermain. Amati hanya cakram 4 dan hitung berapa kali ia pindah. Mulai lagi dan amati cakram 3, lalu cakram 2, lalu cakram 1. Apa yang kamu perhatikan dari keempat bilangan itu?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'The Tower of Hanoi is a puzzle by the French mathematician Édouard Lucas. It came out in 1883. There are only two rules: move one disk at a time, always the top one, and never put a larger disk on a smaller one. With two disks it is easy. With five, many people lose their way.',
        'The trick is to think about the largest disk first. It can go straight to peg C only when nothing lies on it and peg C is empty. So all the smaller disks must wait on peg B. This gives a plan with three parts: move the smaller tower to B, move the largest disk to C, move the smaller tower on top of it. How do you move the smaller tower? With the same plan again, for one disk fewer. At the end only one disk is left, and that is easy.',
        'The plan also tells you the number of moves. The smaller tower has to be moved twice, and the largest disk once. So each new disk doubles the number of moves and adds one: 1, 3, 7, 15, 31, 63 and so on. There is a second way to see these numbers. Each of them is one less than 2, 4, 8, 16, 32, 64. For 4 disks you multiply four twos and take away one: 2 × 2 × 2 × 2 − 1 = 15. In mathematics this is written 2ⁿ − 1, where n is the number of disks.',
        'A plan that uses itself for a smaller job of the same kind is called recursive. A computer program for the tower needs only a few lines, because it calls itself for the smaller tower. The computer in this simulation plays like that. With 6 disks or more it moves faster, so that you do not have to wait too long.',
      ],
      id: [
        'Menara Hanoi adalah teka-teki karya matematikawan Prancis Édouard Lucas. Teka-teki ini terbit pada tahun 1883. Aturannya hanya dua: pindahkan satu cakram setiap kali, selalu yang paling atas, dan jangan pernah menaruh cakram besar di atas cakram yang lebih kecil. Dengan dua cakram ini mudah. Dengan lima cakram, banyak orang bingung.',
        'Kuncinya adalah memikirkan cakram terbesar lebih dulu. Cakram itu bisa langsung pindah ke pasak C hanya kalau tidak ada apa pun di atasnya dan pasak C kosong. Jadi, semua cakram yang lebih kecil harus menunggu di pasak B. Dari sini kita mendapat rencana dengan tiga bagian: pindahkan menara kecil ke B, pindahkan cakram terbesar ke C, lalu pindahkan menara kecil ke atasnya. Bagaimana cara memindahkan menara kecil? Dengan rencana yang sama, tetapi dengan satu cakram lebih sedikit. Akhirnya hanya tersisa satu cakram, dan itu mudah.',
        'Rencana ini juga memberi tahu jumlah langkahnya. Menara kecil harus dipindahkan dua kali, dan cakram terbesar satu kali. Jadi, setiap cakram baru membuat jumlah langkah menjadi dua kali lipat, lalu ditambah satu: 1, 3, 7, 15, 31, 63, dan seterusnya. Ada cara lain untuk melihat bilangan ini. Masing-masing satu lebih kecil daripada 2, 4, 8, 16, 32, dan 64. Untuk 4 cakram, kalikan empat angka dua lalu kurangi satu: 2 × 2 × 2 × 2 − 1 = 15. Dalam matematika ini ditulis 2ⁿ − 1, dengan n sebagai jumlah cakram.',
        'Rencana yang memakai dirinya sendiri untuk pekerjaan sejenis yang lebih kecil disebut rekursif. Program komputer untuk menara ini hanya perlu beberapa baris, karena program itu memanggil dirinya sendiri untuk menara yang lebih kecil. Komputer dalam simulasi ini bermain seperti itu. Dengan 6 cakram atau lebih, gerakannya dipercepat supaya kamu tidak menunggu terlalu lama.',
      ],
    },
    figure: {
      caption: {
        en: 'The plan for 3 disks. Disk 1 is the smallest. Disks 1 and 2 are a small tower: it moves aside (3 moves), the largest disk moves (1 move), and the small tower comes back on top (3 moves).',
        id: 'Rencana untuk 3 cakram. Cakram 1 paling kecil. Cakram 1 dan 2 adalah menara kecil: menara itu menyingkir (3 langkah), cakram terbesar pindah (1 langkah), lalu menara kecil naik ke atasnya (3 langkah).',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const paint = { 1: '#c23a30', 2: '#c96a12', 3: '#d9a326' };
        const panel = (x, y, title, pegs, moves) => {
          let s = `<text x="${x + 92}" y="${y}">${title}</text><rect x="${x + 2}" y="${y + 86}" width="180" height="7" rx="2" fill="#a3743f"/>`;
          pegs.forEach((stack, p) => {
            const px = x + 34 + p * 58;
            s += `<rect x="${px - 2}" y="${y + 20}" width="4" height="66" fill="#a3743f"/>`;
            stack.forEach((d, i) => { const w = 12 + d * 14, top = y + 68 - i * 18; s += `<rect x="${px - w / 2}" y="${top}" width="${w}" height="17" rx="4" fill="${paint[d]}"/><text x="${px}" y="${top + 14}" class="b" style="fill:${d === 1 ? '#fff' : '#241200'}">${d}</text>`; });
            s += `<text x="${px}" y="${y + 109}">${'ABC'[p]}</text>`;
          });
          return moves ? `${s}<text x="${x + 92}" y="${y + 129}" class="b">${moves}</text>` : s;
        };
        const col = (i) => 106 + i * 54;
        return `
<svg viewBox="0 0 400 442" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('The plan for three disks in three parts, 3 + 1 + 3 = 7 moves, and the smallest number of moves for one to six disks: 1, 3, 7, 15, 31, 63', 'Rencana untuk tiga cakram dalam tiga bagian, 3 + 1 + 3 = 7 langkah, dan jumlah langkah paling sedikit untuk satu sampai enam cakram: 1, 3, 7, 15, 31, 63')}">
  <style>text{font:16px system-ui,sans-serif;fill:currentColor;text-anchor:middle}.b{font-weight:700}.l{fill:none;stroke:currentColor;stroke-width:1.5}</style>
  ${panel(8, 18, L('Start', 'Awal'), [[3, 2, 1], [], []], '')}
  ${panel(208, 18, L('1. Disks 1, 2 to B', '1. Cakram 1, 2 ke B'), [[3], [2, 1], []], L('3 moves', '3 langkah'))}
  ${panel(8, 174, L('2. Disk 3 to C', '2. Cakram 3 ke C'), [[], [2, 1], [3]], L('1 move', '1 langkah'))}
  ${panel(208, 174, L('3. Disks 1, 2 to C', '3. Cakram 1, 2 ke C'), [[], [], [3, 2, 1]], L('3 moves', '3 langkah'))}
  <text x="200" y="334" class="b">3 + 1 + 3 = 7</text>
  <path d="M8 348H392" stroke="currentColor" stroke-opacity=".3"/>
  <text x="8" y="372" style="text-anchor:start">${L('Disks', 'Cakram')}</text>
  <text x="8" y="400" style="text-anchor:start">${L('Moves', 'Langkah')}</text>
  ${[1, 2, 3, 4, 5, 6].map((n, i) => `<text x="${col(i)}" y="372">${n}</text><text x="${col(i)}" y="400" class="b">${2 ** n - 1}</text>${i ? `<path d="M${col(i) - 36} 395H${col(i) - 18}M${col(i) - 23} 390L${col(i) - 18} 395L${col(i) - 23} 400" class="l"/>` : ''}`).join('')}
  <text x="239" y="430">${L('each arrow: × 2, then + 1', 'tiap panah: × 2, lalu + 1')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Before the largest disk can go to C, all smaller disks must stand on B.',
        'The plan has three parts: small tower aside, largest disk across, small tower on top.',
        'Each new disk doubles the smallest number of moves and adds one: 1, 3, 7, 15, 31, 63.',
        'A plan that uses itself for a smaller job of the same kind is called recursive.',
        'What doubles at every step gets huge quickly: 8 disks need 255 moves, 20 disks need more than a million.',
      ],
      id: [
        'Sebelum cakram terbesar bisa pindah ke C, semua cakram yang lebih kecil harus berada di B.',
        'Rencananya punya tiga bagian: menara kecil menyingkir, cakram terbesar pindah, menara kecil naik ke atasnya.',
        'Setiap cakram baru membuat jumlah langkah paling sedikit menjadi dua kali lipat, lalu ditambah satu: 1, 3, 7, 15, 31, 63.',
        'Rencana yang memakai dirinya sendiri untuk pekerjaan sejenis yang lebih kecil disebut rekursif.',
        'Sesuatu yang berlipat dua di setiap tahap cepat menjadi sangat besar: 8 cakram perlu 255 langkah, 20 cakram perlu lebih dari satu juta langkah.',
      ],
    },
    vocabulary: {
      en: [
        ['Peg', 'One of the three posts for the disks. In the sim they are called A, B and C.'],
        ['Move', 'Taking the top disk from one peg and putting it on another peg.'],
        ['Algorithm', 'A list of clear steps that solves a problem. The three-part plan is an algorithm.'],
        ['Recursion', 'Solving a problem by solving smaller problems of the same kind in the same way.'],
        ['Double', 'To make something two times as large.'],
      ],
      id: [
        ['Pasak', 'Salah satu dari tiga tiang untuk cakram. Dalam simulasi namanya A, B, dan C.'],
        ['Langkah', 'Mengambil cakram teratas dari satu pasak dan menaruhnya di pasak lain.'],
        ['Algoritma', 'Urutan langkah yang jelas untuk menyelesaikan masalah. Rencana tiga bagian tadi adalah algoritma.'],
        ['Rekursi', 'Menyelesaikan masalah dengan menyelesaikan masalah sejenis yang lebih kecil dengan cara yang sama.'],
        ['Dua kali lipat', 'Menjadi dua kali jumlah semula.'],
      ],
    },
    misconceptions: {
      en: [
        ['One more disk means one or two more moves.', 'The whole old tower has to be moved twice: once out of the way and once back on top. From 4 to 5 disks the number goes from 15 to 31.'],
        ['The largest disk should move as early as possible.', 'It must wait until all smaller disks stand on B. In the shortest way it moves only once, exactly in the middle: with 4 disks it is move 8 of 15.'],
        ['A clever player can do 3 disks in fewer than 7 moves.', 'The largest disk needs 1 move. Before that, the two smaller disks must go to B, and that takes at least 3 moves. After that they must go on top of it, at least 3 more.'],
        ['The story of the monks and the 64 golden disks is an old legend.', 'It was made up for the puzzle and came with it in 1883.'],
      ],
      id: [
        ['Menambah satu cakram berarti menambah satu atau dua langkah.', 'Seluruh menara lama harus dipindahkan dua kali: sekali untuk menyingkir dan sekali untuk naik kembali. Dari 4 ke 5 cakram, jumlahnya naik dari 15 menjadi 31.'],
        ['Cakram terbesar sebaiknya dipindahkan sedini mungkin.', 'Cakram itu harus menunggu sampai semua cakram yang lebih kecil berada di B. Pada cara tersingkat ia hanya pindah sekali, tepat di tengah: dengan 4 cakram, itu langkah ke-8 dari 15.'],
        ['Pemain yang pandai bisa memindahkan 3 cakram dengan kurang dari 7 langkah.', 'Cakram terbesar perlu 1 langkah. Sebelumnya, dua cakram kecil harus pindah ke B, dan itu perlu paling sedikit 3 langkah. Sesudahnya keduanya harus naik ke atasnya, paling sedikit 3 langkah lagi.'],
        ['Cerita tentang biksu dan 64 cakram emas adalah legenda kuno.', 'Cerita itu dikarang untuk teka-teki ini dan dijual bersamanya pada tahun 1883.'],
      ],
    },
    realWorld: {
      en: [
        'The puzzle was sold with a story: in a temple, monks move a tower of 64 golden disks, and when they finish, the world ends. Lucas made it up in 1883. Even so, the number is worth a thought. With one move every second, 64 disks take about 585 billion years. That is more than 40 times the age of the universe.',
        'Computers use the same idea to search folders. A folder can hold other folders, and each of them is searched in the same way.',
        'Many programs sort a long list by sorting its two halves in the same way and then joining them.',
        'Psychologists use this puzzle to study how people plan several steps ahead.',
      ],
      id: [
        'Teka-teki ini dijual bersama sebuah cerita: di sebuah kuil, para biksu memindahkan menara dari 64 cakram emas, dan ketika mereka selesai, dunia berakhir. Lucas mengarang cerita itu pada tahun 1883. Meskipun begitu, bilangannya menarik. Dengan satu langkah setiap detik, 64 cakram memerlukan kira-kira 585 miliar tahun. Itu lebih dari 40 kali umur alam semesta.',
        'Komputer memakai gagasan yang sama untuk mencari di dalam folder. Sebuah folder bisa berisi folder lain, dan setiap folder itu diperiksa dengan cara yang sama.',
        'Banyak program mengurutkan daftar panjang dengan mengurutkan kedua belahannya dengan cara yang sama, lalu menggabungkannya.',
        'Psikolog memakai teka-teki ini untuk mempelajari cara orang merencanakan beberapa langkah ke depan.',
      ],
    },
    questions: {
      en: [
        { q: 'The shortest way for 6 disks has 63 moves. Work out the number for 7 disks and for 8 disks.', a: '7 disks: 2 × 63 + 1 = 127. 8 disks: 2 × 127 + 1 = 255. You can check both in the sim.' },
        { q: 'You make one move every second and no mistakes. How long do you need for 8 disks, for 10 disks and for 20 disks?', a: '8 disks: 255 seconds, a little more than 4 minutes. 10 disks: 1023 seconds, about 17 minutes. 20 disks: 1,048,575 seconds, about 12 days without a break.' },
        { q: 'Somebody needed 11 moves for 3 disks. What may have happened?', a: 'Perhaps disk 1 went to B first. Then the small tower ends up on C, and disk 3 can only go to B. Later it has to move a second time. That makes 3 + 1 + 3 + 1 + 3 = 11 moves. The shortest way has 7.' },
      ],
      id: [
        { q: 'Cara tersingkat untuk 6 cakram perlu 63 langkah. Hitung jumlahnya untuk 7 cakram dan untuk 8 cakram.', a: '7 cakram: 2 × 63 + 1 = 127. 8 cakram: 2 × 127 + 1 = 255. Keduanya bisa kamu periksa di simulasi.' },
        { q: 'Kamu membuat satu langkah setiap detik tanpa kesalahan. Berapa lama yang kamu perlukan untuk 8 cakram, 10 cakram, dan 20 cakram?', a: '8 cakram: 255 detik, sedikit lebih dari 4 menit. 10 cakram: 1.023 detik, kira-kira 17 menit. 20 cakram: 1.048.575 detik, kira-kira 12 hari tanpa istirahat.' },
        { q: 'Seseorang memerlukan 11 langkah untuk 3 cakram. Apa yang mungkin terjadi?', a: 'Mungkin cakram 1 pindah ke B dulu. Akibatnya menara kecil berakhir di C, dan cakram 3 hanya bisa ke B. Nanti cakram 3 harus pindah lagi. Jumlahnya 3 + 1 + 3 + 1 + 3 = 11 langkah. Cara tersingkat perlu 7.' },
      ],
    },
    quiz: {
      en: [
        { q: 'In the sim, set 6 disks and let the computer play. How many moves does it make?', options: [
          { text: '32', why: 'That is only one more than with 5 disks. But the whole tower of 5 must be moved twice.' },
          { text: '62', why: 'The tower of 5 is moved twice, 31 moves each time. What about disk 6 itself?' },
          { text: '63', why: '31 moves for the tower of 5, 1 move for disk 6, and 31 moves again.', right: true },
          { text: '64', why: 'That is one too many. 31 + 1 + 31 is not 64.' },
        ] },
        { q: 'You move 4 disks from A to C in the shortest way. Where are disks 1, 2 and 3 when disk 4 moves?', options: [
          { text: 'All three are on peg B.', why: 'Disk 4 needs a free top and an empty peg C. Only peg B is left for the others.', right: true },
          { text: 'All three are already on peg C.', why: 'Then disk 4 could not go to C, because it is larger than they are.' },
          { text: 'Some are on B and some are on C.', why: 'Even one small disk on C stops disk 4 from going there.' },
          { text: 'They are still on top of disk 4.', why: 'Only the top disk may move.' },
        ] },
        { q: 'In a badminton knockout tournament, the loser of each match is out. With 8 players there are 7 matches. How many matches are there with 16 players?', options: [
          { text: '8', why: 'With 8 more players there is a whole second group that must play too.' },
          { text: '14', why: 'That is 7 matches in each group of 8. But the two group winners still have to play each other.' },
          { text: '16', why: 'Test your idea with 8 players: there are 7 matches, not 8.' },
          { text: '15', why: '7 + 7 matches in the two groups of 8, and 1 final. It is the same rule as for the tower: double, then add one.', right: true },
        ] },
        { q: 'A program has to find a photo in a folder. The folder holds files and more folders. Which plan uses the same idea as the tower?', options: [
          { text: 'Look at the files in this folder and then stop.', why: 'Then nobody looks inside the other folders.' },
          { text: 'Look at the files. Then do the same with each folder inside.', why: 'The job contains smaller jobs of the same kind, and each is done in the same way. That is recursion.', right: true },
          { text: 'Start with the largest folder, because the largest disk is the most important one.', why: 'The size is not the idea. The idea is to use the same plan for a smaller job.' },
          { text: 'Look at the files in this folder again and again.', why: 'The job never gets smaller, so it never ends.' },
        ] },
      ],
      id: [
        { q: 'Di simulasi, atur 6 cakram dan biarkan komputer bermain. Berapa langkah yang dibuatnya?', options: [
          { text: '32', why: 'Itu hanya satu lebih banyak daripada dengan 5 cakram. Padahal seluruh menara 5 cakram harus dipindahkan dua kali.' },
          { text: '62', why: 'Menara 5 cakram dipindahkan dua kali, masing-masing 31 langkah. Bagaimana dengan cakram 6 sendiri?' },
          { text: '63', why: '31 langkah untuk menara 5 cakram, 1 langkah untuk cakram 6, lalu 31 langkah lagi.', right: true },
          { text: '64', why: 'Itu kelebihan satu. 31 + 1 + 31 bukan 64.' },
        ] },
        { q: 'Kamu memindahkan 4 cakram dari A ke C dengan cara tersingkat. Di mana cakram 1, 2, dan 3 ketika cakram 4 pindah?', options: [
          { text: 'Ketiganya di pasak B.', why: 'Tidak boleh ada cakram di atas cakram 4, dan pasak C harus kosong. Yang tersisa untuk cakram lain hanya pasak B.', right: true },
          { text: 'Ketiganya sudah di pasak C.', why: 'Kalau begitu cakram 4 tidak bisa ke C, karena ia lebih besar daripada ketiganya.' },
          { text: 'Sebagian di B dan sebagian di C.', why: 'Satu cakram kecil saja di C sudah menghalangi cakram 4.' },
          { text: 'Masih di atas cakram 4.', why: 'Hanya cakram teratas yang boleh pindah.' },
        ] },
        { q: 'Dalam turnamen bulu tangkis sistem gugur, pemain yang kalah langsung tersingkir. Dengan 8 pemain ada 7 pertandingan. Berapa pertandingan dengan 16 pemain?', options: [
          { text: '8', why: 'Dengan 8 pemain tambahan, ada satu kelompok baru yang juga harus bertanding.' },
          { text: '14', why: 'Itu 7 pertandingan di tiap kelompok 8 pemain. Tetapi kedua juara kelompok masih harus bertanding.' },
          { text: '16', why: 'Uji dugaanmu dengan 8 pemain: ada 7 pertandingan, bukan 8.' },
          { text: '15', why: '7 + 7 pertandingan di dua kelompok 8 pemain, dan 1 final. Aturannya sama dengan menara: dua kali lipat, lalu ditambah satu.', right: true },
        ] },
        { q: 'Sebuah program harus mencari foto di dalam folder. Folder itu berisi berkas dan folder lain. Rencana mana yang memakai gagasan yang sama dengan menara?', options: [
          { text: 'Periksa berkas di folder ini, lalu berhenti.', why: 'Kalau begitu, folder lain di dalamnya tidak diperiksa.' },
          { text: 'Periksa berkasnya. Lalu lakukan hal yang sama pada setiap folder di dalamnya.', why: 'Pekerjaan itu berisi pekerjaan sejenis yang lebih kecil, dan semuanya dikerjakan dengan cara yang sama. Itulah rekursi.', right: true },
          { text: 'Mulai dari folder terbesar, karena cakram terbesar paling penting.', why: 'Gagasannya bukan ukuran. Gagasannya adalah memakai rencana yang sama untuk pekerjaan yang lebih kecil.' },
          { text: 'Periksa berkas di folder ini berulang-ulang.', why: 'Pekerjaannya tidak pernah menjadi lebih kecil, jadi tidak pernah selesai.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students find by playing how the smallest number of moves grows with each disk, and explain it by splitting the tower into a smaller tower and one disk.',
        time: '35 minutes: 5 for the rules and the prediction, 18 for the lab, 7 for one task, 5 to talk. Do the other tasks and the quiz in a second lesson or at home.',
        before: [
          'Play it without a screen first: three books of different sizes and three sheets of paper marked A, B and C.',
          'Let everyone write the prediction before anyone plays with 4 disks.',
          'Do not open “Learn more” before the lab is done. It gives the numbers.',
        ],
        during: [
          'The sim says if there is a shorter way, but not how many moves it has. Let students search. Two or three tries are normal.',
          'If a group is stuck, ask: “Where must the small disks be so that the largest one can move?” The Hint button gives the same idea. A second press shows one move, never the whole way.',
          'Groups of four can share the third task: each student watches one disk.',
          'In step 5 the computer needs about 25 seconds for 5 disks.',
        ],
        after: [
          'Write the numbers from the lab on the board. Let the class explain where “double” comes from and where “add one” comes from.',
          'Grades 7 to 9: write the plan as a short text that uses itself, and compare it with the plan for a smaller tower.',
        ],
        answers: [
          'Prediction: about twice as many. 3 disks need 7 moves, 4 disks need 15.',
          'Lab: 1 disk 1 move, 2 disks 3, 3 disks 7, 4 disks 15, 5 disks 31. Rule: double and add one. 7 disks: 127. The step from 5 to 6 disks gives 63.',
          'Task 1: 7 moves. One way is 1 to C, 2 to B, 1 to B, 3 to C, 1 to A, 2 to C, 1 to C.',
          'Task 2: with 3 disks, disk 1 goes to C first. With 4 disks it goes to B first. It changes with every disk that you add.',
          'Task 3: disk 4 moves once, disk 3 twice, disk 2 four times and disk 1 eight times. The numbers double, and 1 + 2 + 4 + 8 = 15.',
        ],
        listen: '“One more disk is just one more move.” Ask: “What must happen to the old tower before the new disk can move? And after that?”',
        oneDevice: 'Show the sim on the wall and let one student use the three buttons under the pegs. Before each move, the class points to the left, to the middle or to the right. With 4 disks, stop when disk 4 can move and count: 7 moves so far. Ask how many are still to come (8: one for disk 4 and 7 for the small tower).',
      },
      id: {
        goal: 'Sambil bermain, siswa menemukan bagaimana jumlah langkah paling sedikit bertambah setiap kali ada satu cakram baru, lalu menjelaskannya dengan memecah menara menjadi menara kecil dan satu cakram.',
        time: '35 menit: 5 untuk aturan dan prediksi, 18 untuk lab, 7 untuk satu tugas, 5 untuk diskusi. Tugas lain dan kuis dikerjakan pada pelajaran berikutnya atau di rumah.',
        before: [
          'Mainkan dulu tanpa layar: tiga buku dengan ukuran berbeda dan tiga lembar kertas bertanda A, B, dan C.',
          'Minta semua siswa menulis prediksi sebelum ada yang bermain dengan 4 cakram.',
          'Jangan buka “Pelajari lebih lanjut” sebelum lab selesai, karena bilangannya ada di sana.',
        ],
        during: [
          'Simulasi memberi tahu apakah masih ada cara yang lebih singkat, tetapi tidak menyebutkan jumlah langkahnya. Biarkan siswa mencari. Dua atau tiga kali mencoba itu wajar.',
          'Jika ada kelompok yang buntu, tanyakan: “Di mana cakram-cakram kecil harus berada supaya cakram terbesar bisa pindah?” Tombol Petunjuk memberi gagasan yang sama. Jika ditekan sekali lagi, muncul satu langkah saja, bukan seluruh caranya.',
          'Kelompok berempat bisa berbagi tugas ketiga: setiap siswa mengamati satu cakram.',
          'Pada langkah 5, komputer memerlukan kira-kira 25 detik untuk 5 cakram.',
        ],
        after: [
          'Tulis bilangan dari lab di papan tulis. Minta siswa menjelaskan dari mana asalnya “dua kali lipat” dan dari mana asalnya “ditambah satu”.',
          'Kelas 7 sampai 9: tulis rencananya sebagai teks pendek yang memakai dirinya sendiri, lalu bandingkan dengan rencana untuk menara yang lebih kecil.',
        ],
        answers: [
          'Prediksi: kira-kira dua kali lipat. 3 cakram perlu 7 langkah, 4 cakram perlu 15.',
          'Lab: 1 cakram 1 langkah, 2 cakram 3, 3 cakram 7, 4 cakram 15, 5 cakram 31. Aturannya: dua kali lipat, lalu ditambah satu. 7 cakram: 127. Dari 5 ke 6 cakram hasilnya 63.',
          'Tugas 1: 7 langkah. Salah satu caranya: 1 ke C, 2 ke B, 1 ke B, 3 ke C, 1 ke A, 2 ke C, 1 ke C.',
          'Tugas 2: dengan 3 cakram, cakram 1 pindah ke C dulu. Dengan 4 cakram, ke B dulu. Ini berganti setiap kali satu cakram ditambahkan.',
          'Tugas 3: cakram 4 pindah satu kali, cakram 3 dua kali, cakram 2 empat kali, dan cakram 1 delapan kali. Bilangannya berlipat dua, dan 1 + 2 + 4 + 8 = 15.',
        ],
        listen: '“Tambah satu cakram berarti tambah satu langkah.” Tanyakan: “Apa yang harus terjadi pada menara lama sebelum cakram baru bisa pindah? Dan sesudahnya?”',
        oneDevice: 'Tampilkan simulasi di layar proyektor dan minta satu siswa memakai ketiga tombol di bawah pasak. Sebelum setiap langkah, kelas menunjuk ke kiri, ke tengah, atau ke kanan. Dengan 4 cakram, berhentilah ketika cakram 4 bisa pindah, lalu hitung: sudah 7 langkah. Tanyakan berapa langkah lagi (8: satu untuk cakram 4 dan 7 untuk menara kecil).',
      },
    },
  },
};
