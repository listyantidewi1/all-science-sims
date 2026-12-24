// Long-form text for the sim page aside, kept out of manifest.js.
import { ABC, USUAL, shift } from './cipher.js';

export default {
  objectives: {
    en: [
      'Lock a message with a key, and unlock it again with the same key.',
      'Explain what happens at the end of the alphabet.',
      'Find out how many keys are of any use, and what that means for a spy.',
      'Crack a secret text without the key, and explain how you did it.',
    ],
    id: [
      'Mengunci pesan dengan sebuah kunci, lalu membukanya kembali dengan kunci yang sama.',
      'Menjelaskan apa yang terjadi di ujung alfabet.',
      'Mencari tahu berapa kunci yang benar-benar berguna, dan apa artinya bagi mata-mata.',
      'Memecahkan teks rahasia tanpa kunci, dan menjelaskan caranya.',
    ],
  },
  tryThis: {
    en: [
      'Type your name and move the key slowly from 0 to 26. At which keys is the secret text the same as the message?',
      'Lock the word MAMA and write down the secret word. Type the secret word as a new message and lock it with the same key. With which key do you get MAMA back?',
      'Crack the text Indonesian 1 with the bar chart. Can you find the key of a text in a language that you do not speak? Which letter is the most frequent one in Indonesian?',
    ],
    id: [
      'Ketik namamu dan geser kuncinya pelan-pelan dari 0 sampai 26. Pada kunci berapa teks rahasianya sama dengan pesannya?',
      'Kunci kata MAMA dan catat kata rahasianya. Ketik kata rahasia itu sebagai pesan baru, lalu kunci lagi dengan kunci yang sama. Dengan kunci berapa kamu mendapatkan MAMA kembali?',
      'Pecahkan teks Inggris 1 dengan diagram batang. Bisakah kamu menemukan kuncinya tanpa mengerti bahasanya? Huruf apa yang paling sering muncul dalam bahasa Inggris?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'About 2,000 years ago Julius Caesar sent letters that his enemies were not supposed to read. The Roman writer Suetonius tells how: Caesar replaced every letter by the one that comes three places later in the alphabet. A became D, B became E, and so on. This is called the Caesar cipher.',
        'The number of places is the key. Sender and receiver must both know it. The sender counts on by the key, the receiver counts back by the same key. At the end of the alphabet you simply go on at the beginning: after Z comes A. That is why a round wheel is so handy.',
        'The cipher has two weak points. The first one: there are very few keys. A spy can try them all one after the other. By hand this takes some minutes, a computer needs much less than a second.',
        'The second weak point: shifting changes the letters, but not how often they come. Every language has its frequent and its rare letters. In English E is the most frequent letter, in Indonesian it is A. So the most frequent letter of a long secret text probably stands for one of these. The scholar al-Kindi in Baghdad described this trick about 1,200 years ago. In a short text it can fail, because a few words can be full of a letter that is usually rarer.',
        'Today phones and websites also lock messages with keys, but with quite different methods. The number of possible keys has 39 digits or more, and the locked text shows no pattern of letters. Never use a Caesar cipher for real secrets such as a password.',
      ],
      id: [
        'Sekitar 2.000 tahun yang lalu Julius Caesar mengirim surat yang tidak boleh dibaca musuhnya. Penulis Romawi, Suetonius, menceritakan caranya: Caesar mengganti setiap huruf dengan huruf yang letaknya tiga tempat sesudahnya dalam alfabet. A menjadi D, B menjadi E, dan seterusnya. Cara ini disebut sandi Caesar.',
        'Banyaknya langkah itu adalah kunci. Pengirim dan penerima harus sama-sama mengetahuinya. Pengirim menghitung maju sebanyak kunci, penerima menghitung mundur dengan kunci yang sama. Di ujung alfabet kamu melanjutkan dari awal: setelah Z kembali ke A. Karena itu roda yang bulat sangat praktis.',
        'Sandi ini punya dua kelemahan. Yang pertama: kuncinya sangat sedikit. Mata-mata bisa mencobanya satu per satu. Dengan tangan perlu beberapa menit, sedangkan komputer perlu jauh kurang dari satu detik.',
        'Kelemahan kedua: pergeseran mengubah hurufnya, tetapi tidak mengubah seberapa sering huruf itu muncul. Setiap bahasa punya huruf yang sering dan huruf yang jarang. Dalam bahasa Indonesia huruf yang paling sering adalah A, dalam bahasa Inggris E. Jadi huruf yang paling sering di teks rahasia yang panjang mungkin mewakili salah satunya. Al-Kindi, seorang ilmuwan di Bagdad, menjelaskan cara ini sekitar 1.200 tahun yang lalu. Pada teks pendek cara ini bisa gagal, karena beberapa kata saja bisa penuh dengan huruf yang biasanya lebih jarang.',
        'Sekarang ponsel dan situs web juga mengunci pesan dengan kunci, tetapi caranya sangat berbeda. Banyaknya kunci yang mungkin adalah bilangan dengan 39 angka atau lebih, dan teks yang terkunci tidak memperlihatkan pola huruf. Jangan pernah memakai sandi Caesar untuk rahasia sungguhan seperti kata sandi.',
      ],
    },
    figure: {
      caption: {
        en: 'Top: with key 3 every letter of the message is replaced by the letter below it. X, Y and Z go on at A. Bottom: the five most frequent letters of both languages, in per cent, on the same scale. We counted them ourselves in the texts of this website: 1.8 million letters in English and 2 million in Indonesian. In other texts the numbers are a little different.',
        id: 'Atas: dengan kunci 3 setiap huruf pesan diganti dengan huruf di bawahnya. X, Y, dan Z dilanjutkan dari A. Bawah: lima huruf yang paling sering dalam kedua bahasa, dalam persen, dengan skala yang sama. Kami menghitungnya sendiri dari teks di situs ini: 2 juta huruf dalam bahasa Indonesia dan 1,8 juta huruf dalam bahasa Inggris. Pada teks lain, angkanya sedikit berbeda.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en), cells = [...'ABC…WXYZ'];
        const row = cells.map((c, i) => {
          const x = 8 + i * 43, s = shift(c, 3);
          return c === '…' ? `<text x="${x + 20}" y="52">…</text><text x="${x + 20}" y="108">…</text>`
            : `<rect x="${x + 2}" y="30" width="36" height="34" rx="4" fill="#e3bd66"/><text x="${x + 20}" y="53" class="b" style="fill:#2c1a05">${c}</text>
               <path d="M${x + 20} 67 v9" stroke="#e2401b" stroke-width="2.5"/><path d="M${x + 15} 75 h10 l-5 8 Z" fill="#e2401b"/>
               <rect x="${x + 2}" y="86" width="36" height="34" rx="4" fill="#4c2611"/><text x="${x + 20}" y="109" class="b" style="fill:#ffe9c4">${s}</text>`;
        }).join('');
        const chart = (l, x0, name) => {
          const best = USUAL[l].map((v, i) => [v, ABC[i]]).sort((a, b) => b[0] - a[0]).slice(0, 5);
          return `<text x="${x0 + 82}" y="190" class="h">${name}</text>` + best.map(([v, c], i) => {
            const x = x0 + i * 34, h = v * 5.4;
            return `<rect x="${x}" y="${(318 - h).toFixed(1)}" width="27" height="${h.toFixed(1)}" fill="#c48a1c"/><text x="${x + 13.5}" y="${(312 - h).toFixed(1)}">${L(v.toFixed(1), v.toFixed(1).replace('.', ','))}</text><text x="${x + 13.5}" y="336" class="b">${c}</text>`;
          }).join('');
        };
        return `
<svg viewBox="0 0 360 344" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('The alphabet shifted by three letters, and the most frequent letters in English and Indonesian', 'Alfabet yang digeser tiga huruf, dan huruf yang paling sering dalam bahasa Indonesia dan Inggris')}">
  <style>text{font:14.5px system-ui,sans-serif;fill:currentColor;text-anchor:middle}.h{font:bold 15px system-ui,sans-serif}.b{font:bold 18px system-ui,sans-serif}</style>
  <text x="180" y="18" class="h">${L('Key 3: three letters on', 'Kunci 3: tiga huruf maju')}</text>
  ${row}
  <text x="180" y="160" class="h">${L('The most frequent letters (%)', 'Huruf yang paling sering (%)')}</text>
  ${chart(lang === 'id' ? 'id' : 'en', 8, L('English', 'Indonesia'))}${chart(lang === 'id' ? 'en' : 'id', 188, L('Indonesian', 'Inggris'))}
  <path d="M6 318 H175 M186 318 H355" stroke="currentColor" stroke-width="1.5"/>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'The Caesar cipher moves every letter on by the same number of places. This number is the key.',
        'To read the message, count back by the same key.',
        'The alphabet closes to a ring: after Z comes A. A shift by 26 is a full turn and changes nothing.',
        'Only 25 keys change the message, so a spy can try them all.',
        'Shifting does not hide which letters are frequent. In a long text this gives the key away.',
      ],
      id: [
        'Sandi Caesar menggeser setiap huruf dengan jumlah langkah yang sama. Jumlah langkah itu adalah kuncinya.',
        'Untuk membaca pesannya, hitung mundur dengan kunci yang sama.',
        'Alfabet menutup menjadi lingkaran: setelah Z kembali ke A. Pergeseran sejauh 26 adalah satu putaran penuh dan tidak mengubah apa pun.',
        'Hanya 25 kunci yang mengubah pesan, jadi mata-mata bisa mencoba semuanya.',
        'Pergeseran tidak menyembunyikan huruf mana yang sering muncul. Pada teks panjang, hal ini membocorkan kuncinya.',
      ],
    },
    vocabulary: {
      en: [
        ['Cipher', 'A rule for changing a message so that others cannot read it.'],
        ['Key', 'The secret piece of information that you need for locking and unlocking. Here it is a number.'],
        ['To encrypt', 'To lock a message: to turn it into a secret text.'],
        ['To decrypt', 'To unlock a secret text with the key: to turn it back into the message.'],
        ['To crack', 'To find the message without having been given the key.'],
        ['Letter frequency', 'How often a letter comes in a text, for example 12 of 100 letters.'],
      ],
      id: [
        ['Sandi', 'Aturan untuk mengubah pesan supaya tidak bisa dibaca orang lain.'],
        ['Kunci', 'Informasi rahasia yang diperlukan untuk mengunci dan membuka pesan. Di sini kuncinya berupa bilangan.'],
        ['Enkripsi', 'Mengunci pesan: mengubahnya menjadi teks rahasia.'],
        ['Dekripsi', 'Membuka teks rahasia dengan kunci: mengubahnya kembali menjadi pesan.'],
        ['Memecahkan sandi', 'Menemukan pesannya tanpa diberi tahu kuncinya.'],
        ['Frekuensi huruf', 'Seberapa sering sebuah huruf muncul dalam teks, misalnya 12 dari 100 huruf.'],
      ],
    },
    misconceptions: {
      en: [
        ['A larger key makes the message safer.', 'Key 20 is as easy to crack as key 3. A spy who tries all keys finds both. And key 26 does not hide anything.'],
        ['Locking a message twice makes it twice as safe.', 'Two shifts together are again one shift. First 3 and then 5 is the same as 8.'],
        ['If a text looks like nonsense, nobody can read it.', 'The nonsense has a pattern: the lengths of the words and the frequent letters are still there.'],
        ['The most frequent letter always stands for E.', 'That depends on the language and on the text. In Indonesian it is usually A, and in a short text it can be any letter.'],
      ],
      id: [
        ['Kunci yang lebih besar membuat pesan lebih aman.', 'Kunci 20 sama mudahnya dipecahkan dengan kunci 3. Mata-mata yang mencoba semua kunci akan menemukan keduanya. Kunci 26 malah tidak menyembunyikan apa pun.'],
        ['Mengunci pesan dua kali membuatnya dua kali lebih aman.', 'Dua pergeseran digabung tetap menjadi satu pergeseran. Geser 3 lalu geser 5 sama dengan geser 8.'],
        ['Kalau teksnya tampak kacau, tidak ada yang bisa membacanya.', 'Teks yang kacau itu tetap punya pola: panjang kata dan huruf yang sering muncul masih terlihat.'],
        ['Huruf yang paling sering selalu mewakili A.', 'Itu tergantung bahasa dan teksnya. Dalam bahasa Inggris biasanya E, dan pada teks pendek bisa huruf apa saja.'],
      ],
    },
    realWorld: {
      en: [
        'Scouts and guides in Indonesia learn the “sandi AN”: A becomes N, B becomes O. That is a Caesar cipher with key 13.',
        'On the internet the same key is called ROT13. People use it to hide the answer of a riddle or the end of a film from readers who do not want to know it yet. It is not meant to keep secrets.',
        'When the address in a browser starts with https, the messages between you and the website are locked with a modern cipher.',
        'Counting letters also helps in other work: rare letters give the most points in word games such as Scrabble, and Morse code has its shortest sign for E.',
      ],
      id: [
        'Pramuka mempelajari sandi AN: A menjadi N, B menjadi O. Itu adalah sandi Caesar dengan kunci 13.',
        'Di internet, kunci yang sama disebut ROT13. Orang memakainya untuk menyembunyikan jawaban teka-teki atau akhir cerita film dari pembaca yang belum ingin tahu. Tujuannya bukan untuk menjaga rahasia.',
        'Kalau alamat di peramban diawali https, pesan antara kamu dan situs web itu dikunci dengan sandi modern.',
        'Menghitung huruf juga berguna di tempat lain: dalam permainan kata seperti Scrabble, huruf yang jarang bernilai paling tinggi, dan kode Morse punya tanda terpendek untuk E.',
      ],
    },
    questions: {
      en: [
        { q: 'Why does the receiver need the same key as the sender?', a: 'The receiver has to count back exactly as many letters as the sender counted on. With another key other letters come out.' },
        { q: 'You could also unlock a message that was locked with key 3 by counting on. How far?', a: '23 letters on. 3 + 23 = 26, a full turn, so every letter is back at its place.' },
        { q: 'A cipher gives every letter a partner in any mixed order instead of a shift. Is it safe from a spy who counts letters?', a: 'No. There are far too many orders to try them all, but the frequent letters are still frequent. With a long text, counting still helps.' },
      ],
      id: [
        { q: 'Mengapa penerima memerlukan kunci yang sama dengan pengirim?', a: 'Penerima harus menghitung mundur tepat sebanyak pengirim menghitung maju. Dengan kunci lain, yang keluar huruf lain.' },
        { q: 'Pesan yang dikunci dengan kunci 3 bisa juga dibuka dengan menghitung maju. Berapa huruf?', a: '23 huruf maju. 3 + 23 = 26, satu putaran penuh, jadi setiap huruf kembali ke tempatnya.' },
        { q: 'Sebuah sandi memberi setiap huruf pasangan dengan urutan acak, bukan dengan pergeseran. Apakah sandi itu aman dari mata-mata yang menghitung huruf?', a: 'Tidak. Urutannya terlalu banyak untuk dicoba semua, tetapi huruf yang sering tetap sering muncul. Pada teks panjang, menghitung huruf tetap membantu.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Use the sim: lock the word ZEBRA with key 5. What is the secret text?', options: [
          { text: 'UZWMV', why: 'That is 5 letters back. Locking counts on.' },
          { text: 'EJGWF', why: 'Z → A, B, C, D, E: after Z the alphabet starts again at A.', right: true },
          { text: 'DIFVE', why: 'That is only 4 letters on. The first step already leads to the next letter.' },
        ] },
        { q: 'Your friend sends you a message that was locked with key 9. How do you read it?', options: [
          { text: 'Count every letter 9 places back.', why: 'Counting back undoes counting on.', right: true },
          { text: 'Count every letter 9 places on.', why: 'Then the letters are 18 places away from the message.' },
          { text: 'Lock it again with key 9.', why: 'That only works with key 13, because 13 + 13 = 26.' },
        ] },
        { q: 'You find a long secret text in English. The letter P is by far the most frequent one. Which key do you try first?', options: [
          { text: '16', why: 'P is the 16th letter, but it does not matter how far it is from the beginning of the alphabet. What does P stand for?' },
          { text: '15', why: 'Then P would stand for A. In English another letter is more frequent.' },
          { text: '11', why: 'P probably stands for E, and from E to P it is 11 letters.', right: true },
        ] },
        { q: 'Mia locks her message with key 3, and then locks the secret text again with key 5. What does a spy have to do?', options: [
          { text: 'Try 25 × 25 pairs of keys.', why: 'Two shifts together are one shift, so there are no new possibilities.' },
          { text: 'Try the same keys as always. Key 8 fits.', why: '3 + 5 = 8. Locking twice does not help.', right: true },
          { text: 'Give up, because the pattern of the letters is gone.', why: 'The frequent letters are still frequent, however often you shift.' },
        ] },
      ],
      id: [
        { q: 'Gunakan simulasi: kunci kata ZEBRA dengan kunci 5. Apa teks rahasianya?', options: [
          { text: 'UZWMV', why: 'Itu 5 huruf mundur. Untuk mengunci, kita menghitung maju.' },
          { text: 'EJGWF', why: 'Z → A, B, C, D, E: setelah Z, alfabet mulai lagi dari A.', right: true },
          { text: 'DIFVE', why: 'Itu baru 4 huruf maju. Langkah pertama sudah menuju huruf berikutnya.' },
        ] },
        { q: 'Temanmu mengirim pesan yang dikunci dengan kunci 9. Bagaimana kamu membacanya?', options: [
          { text: 'Menghitung setiap huruf 9 langkah mundur.', why: 'Menghitung mundur membatalkan menghitung maju.', right: true },
          { text: 'Menghitung setiap huruf 9 langkah maju.', why: 'Hurufnya malah menjadi 18 langkah dari pesan aslinya.' },
          { text: 'Menguncinya lagi dengan kunci 9.', why: 'Itu hanya berhasil dengan kunci 13, karena 13 + 13 = 26.' },
        ] },
        { q: 'Kamu menemukan teks rahasia panjang dalam bahasa Indonesia. Huruf P jauh lebih sering muncul daripada huruf lain. Kunci mana yang kamu coba dulu?', options: [
          { text: '16', why: 'P memang huruf ke-16, tetapi dari A ke P bukan 16 langkah. Hitung langkahnya.' },
          { text: '11', why: 'Kalau begitu P mewakili E. Dalam bahasa Indonesia ada huruf yang lebih sering.' },
          { text: '15', why: 'P mungkin mewakili A, dan dari A ke P ada 15 langkah.', right: true },
        ] },
        { q: 'Mia mengunci pesannya dengan kunci 3, lalu mengunci teks rahasianya sekali lagi dengan kunci 5. Apa yang harus dilakukan mata-mata?', options: [
          { text: 'Mencoba 25 × 25 pasangan kunci.', why: 'Dua pergeseran digabung menjadi satu pergeseran, jadi tidak ada kemungkinan baru.' },
          { text: 'Mencoba kunci yang sama seperti biasa. Kunci 8 cocok.', why: '3 + 5 = 8. Mengunci dua kali tidak membantu.', right: true },
          { text: 'Menyerah, karena pola hurufnya sudah hilang.', why: 'Huruf yang sering tetap sering, berapa kali pun digeser.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils lock and unlock messages with a key, and explain with their own table why the Caesar cipher is easy to crack.',
        time: 'Two lessons of 35 minutes: writing, unlocking and the first two “Try this” in the first, the lab and the quiz in the second. For a class that already knows the cipher the second lesson is enough.',
        before: [
          'Write KHOOR on the board and say only: “This is a greeting.” Collect ideas. (HELLO, key 3.)',
          'Cut two paper discs of different size for each pair, divide each into 26 parts, write the alphabet on both and join them with a pin. The sim then shows the same tool.',
          'Collect the predictions in writing before anybody opens “Crack a secret text”.',
        ],
        during: [
          'Ask: do you read from the ring to the disc now, or from the disc to the ring? The red arrow shows it.',
          'A game for two: one locks a message and copies the secret text on paper. The other switches on “Unlock” first, then types the text and looks for the key.',
          'After three texts, ask pairs to compare the columns “Top” and “Means” before they go on to text 4.',
          'Pupils who finish early crack the text in the other language.',
        ],
        after: [
          'Let pupils say in one sentence how a single letter gives the key away, and in a second one when this fails.',
          'Talk about real secrets: a good method has very many keys and leaves no pattern. Nobody should send a password with this cipher.',
        ],
        answers: [
          'Lab, English texts: 1: L means E, key 7. 2: X means E, key 19. 3: Q means E, key 12. 4: A means E, key 22. 5: Y means O, key 10.',
          'The rule: count from E to the most frequent letter. For text 5 it gives key 20, and the text stays unreadable: “Look for food on the moon” has eight O and one E. The list or the wheel finds key 10.',
          'Prediction: at most 25 keys, because 0 and 26 change nothing.',
          'Try this 1: at 0 and at 26. Try this 2: with key 13 (MAMA → ZNZN → MAMA); 0 and 26 leave the word as it is.',
          'Try this 3: the most frequent letter is F. It stands for A, so the key is 5.',
        ],
        listen: [
          '“Key 25 is the safest, because it is the farthest.” Ask: how many letters back is it from A to Z?',
          '“The most frequent letter is always E.” Let them look at text 5 and at the Indonesian texts.',
          '“To unlock, you need the opposite key.” Let them find the pair on the wheel without turning it: only the direction of reading changes.',
        ],
        oneDevice: 'Show the sim on the wall and give the pairs paper wheels. Everybody cracks text 1 on paper: each pair tries three keys on the first two words, and the class shares out the keys 1 to 25. The pair that can read the words calls out its key; set it in the sim. For text 4 show the bar chart and let the class vote on the key first.',
      },
      id: {
        goal: 'Murid mengunci dan membuka pesan dengan kunci, lalu menjelaskan dengan tabelnya sendiri mengapa sandi Caesar mudah dipecahkan.',
        time: 'Dua jam pelajaran (2 × 35 menit): menulis dan membuka pesan serta dua “Coba ini” pertama pada jam pertama, lab dan kuis pada jam kedua. Kalau kelas sudah mengenal sandi ini, jam kedua saja cukup.',
        before: [
          'Tulis KDOR di papan tulis dan katakan saja: “Ini sebuah sapaan.” Kumpulkan gagasan murid. (HALO, kunci 3.)',
          'Gunting dua lingkaran kertas berbeda ukuran untuk tiap pasangan, bagi masing-masing menjadi 26 bagian, tulis alfabet di keduanya, lalu satukan dengan paku payung atau pin. Simulasi menampilkan alat yang sama.',
          'Kumpulkan prediksi tertulis sebelum ada yang membuka “Memecahkan teks rahasia”.',
        ],
        during: [
          'Tanyakan: sekarang kamu membaca dari cincin ke piringan, atau dari piringan ke cincin? Panah merah menunjukkannya.',
          'Permainan berdua: satu murid mengunci pesan dan menyalin teks rahasianya di kertas. Temannya menyalakan “Buka kunci” dulu, lalu mengetik teks itu dan mencari kuncinya.',
          'Setelah tiga teks, minta tiap pasangan membandingkan kolom “Sering” dan “Arti” sebelum lanjut ke teks 4.',
          'Murid yang selesai lebih dulu memecahkan teks dalam bahasa lain.',
        ],
        after: [
          'Minta murid menjelaskan dalam satu kalimat bagaimana satu huruf membocorkan kuncinya, dan dalam kalimat kedua kapan cara itu gagal.',
          'Bicarakan rahasia sungguhan: cara yang baik punya sangat banyak kunci dan tidak meninggalkan pola. Jangan mengirim kata sandi dengan sandi ini.',
        ],
        answers: [
          'Lab, teks Indonesia: 1: F artinya A, kunci 5. 2: R artinya A, kunci 17. 3: L artinya A, kunci 11. 4: Y artinya A, kunci 24. 5: I artinya U, kunci 14.',
          'Aturannya: hitung langkah dari A ke huruf yang paling sering. Untuk teks 5 hasilnya kunci 8, dan teksnya tetap tidak terbaca: “Buku itu untuk guru baru” punya delapan U dan satu A. Dengan daftar atau roda, kunci 14 ditemukan.',
          'Prediksi: paling banyak 25 kunci, karena 0 dan 26 tidak mengubah apa pun.',
          'Coba ini 1: pada 0 dan 26. Coba ini 2: dengan kunci 13 (MAMA → ZNZN → MAMA); pada 0 dan 26 katanya memang tidak berubah.',
          'Coba ini 3: huruf yang paling sering adalah L. Huruf itu mewakili E, jadi kuncinya 7.',
        ],
        listen: [
          '“Kunci 25 paling aman karena paling jauh.” Tanyakan: dari A ke Z, berapa langkah mundur?',
          '“Huruf yang paling sering selalu A.” Minta mereka melihat teks 5 dan teks bahasa Inggris.',
          '“Untuk membuka, perlu kunci kebalikannya.” Minta mereka mencari pasangan huruf tanpa memutar roda: yang berubah hanya arah membacanya.',
        ],
        oneDevice: 'Tampilkan simulasi di layar dan bagikan roda kertas. Semua memecahkan teks 1 di kertas: tiap pasangan mencoba tiga kunci pada dua kata pertama, dan kelas membagi kunci 1 sampai 25. Pasangan yang bisa membaca katanya menyebutkan kuncinya; atur kunci itu di simulasi. Untuk teks 4, tampilkan diagram batang dan minta kelas memilih kuncinya lebih dulu.',
      },
    },
  },
};
