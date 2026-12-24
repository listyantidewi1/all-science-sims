// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Say what a push does to a car, and what friction does to it.',
      'Measure in centimetres how far the car goes, and compare floors in a fair test.',
      'Tell rolling from sliding by looking at the wheels, and compare the friction.',
      'Say what a moving thing does when nothing pushes it and nothing slows it down.',
    ],
    id: [
      'Menyebutkan pengaruh dorongan pada mobil dan pengaruh gesekan pada mobil.',
      'Mengukur jarak gerak mobil dalam sentimeter dan membandingkan lantai dengan percobaan yang adil.',
      'Membedakan menggelinding dan bergeser dengan memperhatikan rodanya, lalu membandingkan gesekannya.',
      'Menyebutkan apa yang terjadi pada benda bergerak yang tidak didorong dan tidak diperlambat.',
    ],
  },
  tryThis: {
    en: [
      'Choose Tiles and a Medium push. One tile is 20 cm long. Guess first: how many tiles far will the car go? Then push and count.',
      'Make the car stop between 50 cm and 60 cm. How many ways can you find?',
      'Open “See more” and switch on the dots. Push the car on Wood and look at the gaps between the dots. Then choose No friction. What is different?',
    ],
    id: [
      'Pilih Ubin dan Dorongan sedang. Panjang satu ubin 20 cm. Tebak dulu: sejauh berapa ubin mobil akan bergerak? Lalu dorong dan hitung.',
      'Buat mobil berhenti di antara 50 cm dan 60 cm. Berapa banyak cara yang bisa kamu temukan?',
      'Buka “Lihat lebih banyak” dan nyalakan titik-titiknya. Dorong mobil di Kayu dan perhatikan jarak antartitiknya. Lalu pilih Tanpa gesekan. Apa bedanya?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'A toy car that stands still does not start by itself. It needs a push or a pull. Pushes and pulls are called forces. The hand pushes the car only as long as it touches the car. At the white line the hand lets go. After that nothing pushes the car, but it goes on moving.',
        'Why does it stop? Another force pulls at it all the time: friction. Friction works where things touch each other, and it works against the movement. It takes away a bit of speed again and again until the car stands still. Without friction the car would go on and on at the same speed.',
        'Wheels make a big difference. When the wheels turn, the car rolls. The tyre does not rub over the floor. There is only a little friction, in the axles and where the wheel presses into the floor. When tape holds the wheels, the car slides. Now the tyres rub over the floor, and that friction is much bigger. So rolling friction and sliding friction are two different things.',
        'The floor matters too. Hard and even floors, such as tiles and wood, hardly change under a wheel. In a carpet the wheel has to press the threads down. In loose sand it digs in and has to push the sand away all the time. That slows it down quickly. Not all tiles, wood or carpets are the same. A car can roll farther on very smooth wood than on rough tiles, so test the floors at your school too.',
        'The sim makes things simpler. A medium push brings the car to the same speed at the white line on every floor. On carpet or sand the hand has to push harder for that. A real hand cannot do it so exactly, so in class you measure three times. The floors are level and the same everywhere, and there is no wind. The arrows show which force is stronger, but their lengths are not exact. The floor without friction is made up: every real floor has some.',
      ],
      id: [
        'Mobil mainan yang diam tidak mulai bergerak sendiri. Mobil perlu didorong atau ditarik. Dorongan dan tarikan disebut gaya. Tangan mendorong mobil hanya selama tangan menyentuhnya. Di garis putih tangan melepaskan mobil. Setelah itu tidak ada yang mendorong mobil, tetapi mobil tetap bergerak.',
        'Mengapa mobil berhenti? Ada gaya lain yang terus menahannya, yaitu gesekan. Gesekan terjadi di tempat dua benda bersentuhan dan arahnya melawan gerakan. Sedikit demi sedikit gesekan mengurangi kecepatan mobil sampai mobil diam. Tanpa gesekan, mobil akan terus bergerak dengan kecepatan yang sama.',
        'Roda membuat perbedaan besar. Kalau rodanya berputar, mobil menggelinding. Ban tidak menggosok lantai. Gesekannya kecil, yaitu di poros roda dan di tempat roda menekan lantai. Kalau rodanya ditahan selotip, mobil bergeser. Sekarang ban menggosok lantai, dan gesekannya jauh lebih besar. Jadi, gesekan saat menggelinding dan gesekan saat bergeser itu berbeda.',
        'Lantai juga berpengaruh. Lantai yang keras dan rata, seperti ubin dan kayu, hampir tidak berubah di bawah roda. Di karpet, roda harus menekan serat-seratnya. Di pasir, roda terbenam sedikit dan harus terus menyingkirkan pasir. Karena itu mobil cepat melambat. Ubin, kayu, dan karpet juga bermacam-macam. Di kayu yang sangat halus, mobil bisa menggelinding lebih jauh daripada di ubin yang kasar. Jadi, ujilah juga lantai di sekolahmu.',
        'Simulasi ini dibuat lebih sederhana. Dengan dorongan sedang, mobil selalu sama cepatnya di garis putih, di semua lantai. Untuk itu tangan harus mendorong lebih kuat di karpet atau pasir. Tangan sungguhan tidak bisa setepat itu, jadi di kelas kamu mengukur tiga kali. Lantainya datar dan sama di mana-mana, dan tidak ada angin. Anak panah menunjukkan gaya mana yang lebih kuat, tetapi panjangnya tidak tepat. Lantai tanpa gesekan hanya khayalan: semua lantai nyata mempunyai gesekan.',
      ],
    },
    figure: {
      caption: {
        en: 'The same car, seen from close by. On the left the wheel turns and the car rolls. On the right tape holds the wheel, and the car slides. The red arrows show the friction.',
        id: 'Mobil yang sama, dilihat dari dekat. Di kiri roda berputar dan mobil menggelinding. Di kanan roda ditahan selotip dan mobil bergeser. Anak panah merah menunjukkan gesekan.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const wheel = (cx, taped) => {
          const spokes = [0, 72, 144, 216, 288].map((a) => { const t = ((a + (taped ? 18 : 0)) * Math.PI) / 180; return `<line x1="${cx}" y1="122" x2="${(cx + 25 * Math.cos(t)).toFixed(1)}" y2="${(122 + 25 * Math.sin(t)).toFixed(1)}" stroke="#d1d5db" stroke-width="5"/>`; }).join('');
          return `<path d="M${cx - 76} 54 h152 v42 h-28 a50 50 0 0 0 -96 0 h-28 z" fill="#2458c4"/><circle cx="${cx}" cy="122" r="41" fill="#30343b" stroke="#8b93a1" stroke-width="2"/><circle cx="${cx}" cy="122" r="28" fill="#565c66"/>${spokes}<circle cx="${cx}" cy="122" r="7" fill="#d1d5db"/>`;
        };
        const arrow = (x0, x1, y, c, w) => { const s = Math.sign(x1 - x0), h = w * 2.4; return `<path d="M${x0} ${y - w / 2} H${x1 - s * h} V${y - w * 1.4} L${x1} ${y} L${x1 - s * h} ${y + w * 1.4} V${y + w / 2} H${x0} z" fill="${c}"/>`; };
        return `
<svg viewBox="0 0 340 282" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Left: a wheel that turns, with a short friction arrow. Right: a wheel held by tape, with a long friction arrow.', 'Kiri: roda yang berputar, dengan anak panah gesekan pendek. Kanan: roda yang ditahan selotip, dengan anak panah gesekan panjang.')}">
  <style>text{font:14.5px system-ui,sans-serif;fill:currentColor;text-anchor:middle}.h{font-size:17px;font-weight:700}.r{fill:#dc2626;font-weight:700}</style>
  <text x="85" y="20" class="h">${L('The car rolls', 'Menggelinding')}</text>
  <text x="255" y="20" class="h">${L('The car slides', 'Bergeser')}</text>
  ${arrow(51, 119, 44, '#64748b', 5)}${arrow(221, 289, 44, '#64748b', 5)}
  ${wheel(85, false)}${wheel(255, true)}
  <path d="M244 84 h22 v72 h-22 z" fill="#f3e6b4" stroke="#a08a45" stroke-width="1"/>
  <path d="M49 107 A40 40 0 0 1 113 94" fill="none" stroke="#facc15" stroke-width="5"/><path d="M122 105 l-15 -6 l10 -11 z" fill="#facc15"/>
  <rect x="6" y="164" width="158" height="12" fill="#a97c50"/><rect x="176" y="164" width="158" height="12" fill="#a97c50"/>
  <path d="M178 161 h42 M186 157 h30" stroke="currentColor" stroke-width="2" opacity=".6"/>
  ${arrow(98, 70, 190, '#dc2626', 5)}${arrow(305, 205, 190, '#dc2626', 7)}
  <text x="85" y="215" class="r">${L('little friction', 'gesekan kecil')}</text>
  <text x="255" y="215" class="r">${L('a lot of friction', 'gesekan besar')}</text>
  <line x1="170" y1="10" x2="170" y2="274" stroke="currentColor" opacity=".25"/>
  <text x="85" y="237">${L('The wheel turns.', 'Roda berputar.')}</text>
  <text x="85" y="256">${L('The tyre does not', 'Ban tidak menggosok')}</text>
  <text x="85" y="274">${L('rub over the floor.', 'lantai.')}</text>
  <text x="255" y="237">${L('Tape holds the wheel.', 'Roda ditahan selotip.')}</text>
  <text x="255" y="256">${L('The tyre rubs', 'Ban menggosok')}</text>
  <text x="255" y="274">${L('over the floor.', 'lantai.')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'A push or a pull is a force. It can start a thing moving.',
        'When the hand lets go, there is no push any more. The car goes on by itself.',
        'Friction works against the movement and slows the car down until it stops.',
        'There is much more friction when the car slides than when it rolls.',
        'A fair test changes one thing and keeps the rest the same.',
      ],
      id: [
        'Dorongan atau tarikan adalah gaya. Gaya dapat membuat benda mulai bergerak.',
        'Ketika tangan melepaskan mobil, dorongannya sudah tidak ada. Mobil terus bergerak sendiri.',
        'Gesekan melawan gerakan dan memperlambat mobil sampai berhenti.',
        'Gesekan pada mobil yang bergeser jauh lebih besar daripada pada mobil yang menggelinding.',
        'Percobaan yang adil mengubah satu hal saja dan menjaga yang lain tetap sama.',
      ],
    },
    vocabulary: {
      en: [
        ['Force', 'A push or a pull.'],
        ['Friction', 'A force that works against movement where two things touch.'],
        ['Roll', 'To move on wheels that turn, or to turn over and over like a ball.'],
        ['Slide', 'To move without turning, like a sledge or a box that you push.'],
        ['Distance', 'How far it is from one place to another. Here you read it in centimetres (cm).'],
        ['Ramp', 'A sloping board. The car goes down it without a push.'],
      ],
      id: [
        ['Gaya', 'Dorongan atau tarikan.'],
        ['Gesekan (gaya gesek)', 'Gaya yang melawan gerakan di tempat dua benda bersentuhan.'],
        ['Menggelinding', 'Bergerak dengan roda yang berputar, atau berputar terus seperti bola.'],
        ['Bergeser', 'Bergerak tanpa berputar, seperti kotak yang kamu dorong di lantai.'],
        ['Jarak', 'Seberapa jauh dari satu tempat ke tempat lain. Di sini kamu membacanya dalam sentimeter (cm).'],
        ['Papan miring', 'Papan yang satu ujungnya lebih tinggi. Mobil menuruninya tanpa didorong.'],
      ],
    },
    misconceptions: {
      en: [
        ['The car stops because the push is used up.', 'The push ends when the hand lets go. After that the car would go on for ever if there were no friction. It stops because friction slows it down.'],
        ['The hand’s push stays in the car while it rolls.', 'Look at the arrows. After the white line the green arrow is gone. Only the red one is left.'],
        ['Wheels take all the friction away.', 'Wheels make friction much smaller, but not zero. A little is left in the axles and under the wheels, so the car still stops.'],
        ['Friction is always bad.', 'Without friction you could not walk, hold a pencil or stop a bicycle.'],
      ],
      id: [
        ['Mobil berhenti karena dorongannya habis.', 'Dorongan sudah berakhir ketika tangan melepaskan mobil. Setelah itu mobil akan terus bergerak kalau tidak ada gesekan. Mobil berhenti karena gesekan memperlambatnya.'],
        ['Dorongan tangan tersimpan di dalam mobil selama mobil menggelinding.', 'Lihat anak panahnya. Setelah garis putih anak panah hijau hilang. Yang tersisa hanya anak panah merah.'],
        ['Roda menghilangkan semua gesekan.', 'Roda membuat gesekan jauh lebih kecil, tetapi tidak nol. Masih ada sedikit gesekan di poros dan di bawah roda, jadi mobil tetap berhenti.'],
        ['Gesekan selalu merugikan.', 'Tanpa gesekan kamu tidak bisa berjalan, memegang pensil, atau mengerem sepeda.'],
      ],
    },
    realWorld: {
      en: [
        'A suitcase with wheels is easy to pull on a smooth floor. On a beach it is hard work.',
        'People move a heavy cupboard on a board with small wheels, so that it rolls and does not slide.',
        'The brakes of a bicycle press rubber against the rim or a pad against a disc. That friction slows the wheel down.',
        'The soles of sports shoes are made to give a lot of friction, so that your feet do not slide away.',
      ],
      id: [
        'Koper beroda mudah ditarik di lantai yang halus. Di pantai koper itu berat ditarik.',
        'Orang memindahkan lemari berat di atas papan beroda kecil, supaya lemari menggelinding dan tidak bergeser.',
        'Rem sepeda menekan karet ke pelek atau bantalan ke cakram. Gesekan itu memperlambat roda.',
        'Sol sepatu olahraga dibuat supaya gesekannya besar, sehingga kakimu tidak tergelincir.',
      ],
    },
    questions: {
      en: [
        { q: 'Why does the car go farther on tiles than on carpet with the same push?', a: 'At the white line the car is equally fast both times. On carpet the friction is bigger, because the wheels have to press the threads down. So the car loses its speed sooner.' },
        { q: 'Rani tests carpet with a small push and wood with a big push. She says: “Wood is better for cars.” Is her test fair?', a: 'No. She changed two things, the floor and the push. She has to give the same push on both floors.' },
        { q: 'You stop pedalling your bicycle on a flat road. What happens, and why?', a: 'The bicycle rolls on for a while and gets slower. Nothing pushes it any more, but friction and the air slow it down.' },
      ],
      id: [
        { q: 'Mengapa mobil bergerak lebih jauh di ubin daripada di karpet dengan dorongan yang sama?', a: 'Di garis putih mobil sama cepatnya. Di karpet gesekannya lebih besar karena roda harus menekan serat karpet. Jadi, kecepatan mobil lebih cepat habis.' },
        { q: 'Rani menguji karpet dengan dorongan kecil dan kayu dengan dorongan besar. Katanya, “Kayu lebih baik untuk mobil.” Apakah percobaannya adil?', a: 'Tidak. Rani mengubah dua hal, yaitu lantai dan dorongan. Dorongannya harus sama di kedua lantai.' },
        { q: 'Kamu berhenti mengayuh sepeda di jalan datar. Apa yang terjadi, dan mengapa?', a: 'Sepeda masih menggelinding sebentar dan makin lambat. Tidak ada lagi yang mendorongnya, tetapi gesekan dan udara memperlambatnya.' },
      ],
    },
    quiz: {
      en: [
        { q: 'The hand has let go. The car is rolling over the carpet and gets slower. Why?', options: [
          { text: 'The push in the car is used up.', why: 'A push is not stored in the car. It ended when the hand let go.' },
          { text: 'Things that move always want to stop.', why: 'A thing that moves goes on moving when no force slows it down. Try the floor without friction.' },
          { text: 'Friction works against the movement.', why: 'Yes. Friction takes the speed away bit by bit.', right: true },
        ] },
        { q: 'Test it in the sim: Tiles, Medium push. How far does the car go with wheels that can turn, and how far with wheels held by tape?', options: [
          { text: '100 cm and 10 cm', why: 'Yes. On the tiles of this sim, sliding gives ten times as much friction as rolling, so the car goes only a tenth of the way.', right: true },
          { text: '100 cm and 100 cm', why: 'That would mean that the wheels do not matter. Test it with tape.' },
          { text: '10 cm and 100 cm', why: 'You mixed them up. With tape the tyres rub over the floor, and the car stops soon.' },
        ] },
        { q: 'You want to move a heavy box of books across the classroom. What makes it easiest?', options: [
          { text: 'Pull it over a carpet.', why: 'The box slides on the threads. That is a lot of friction.' },
          { text: 'Put it on a board with wheels.', why: 'Yes. Now the box moves on wheels, and rolling has much less friction than sliding.', right: true },
          { text: 'Put sand under it.', why: 'In loose sand the box digs in and has to push the sand away.' },
        ] },
        { q: 'Far out in space nothing touches a ball, not even air. An astronaut gives it a small push. What does the ball do?', options: [
          { text: 'It goes on at the same speed.', why: 'Yes. There is no friction that could slow it down.', right: true },
          { text: 'It stops as soon as the hand lets go.', why: 'The push ends then, but the movement does not.' },
          { text: 'It gets slower and stops after a while.', why: 'Something would have to slow it down. Out there is no friction.' },
        ] },
      ],
      id: [
        { q: 'Tangan sudah melepaskan mobil. Mobil menggelinding di karpet dan makin lambat. Mengapa?', options: [
          { text: 'Dorongan di dalam mobil habis.', why: 'Dorongan tidak tersimpan di dalam mobil. Dorongan berakhir ketika tangan melepaskan mobil.' },
          { text: 'Benda yang bergerak selalu ingin berhenti.', why: 'Benda yang bergerak terus bergerak kalau tidak ada gaya yang memperlambatnya. Coba lantai tanpa gesekan.' },
          { text: 'Gesekan melawan gerakannya.', why: 'Ya. Gesekan mengurangi kecepatannya sedikit demi sedikit.', right: true },
        ] },
        { q: 'Coba di simulasi: Ubin, Dorongan sedang. Sejauh apa mobil bergerak dengan roda yang bisa berputar, dan sejauh apa dengan roda yang ditahan selotip?', options: [
          { text: '100 cm dan 10 cm', why: 'Ya. Di ubin dalam simulasi ini, gesekan saat bergeser sepuluh kali gesekan saat menggelinding, jadi jaraknya hanya sepersepuluh.', right: true },
          { text: '100 cm dan 100 cm', why: 'Itu berarti rodanya tidak berpengaruh. Ujilah dengan selotip.' },
          { text: '10 cm dan 100 cm', why: 'Ini terbalik. Dengan selotip, ban menggosok lantai dan mobil cepat berhenti.' },
        ] },
        { q: 'Kamu ingin memindahkan kotak buku yang berat ke seberang kelas. Cara mana yang paling mudah?', options: [
          { text: 'Menariknya di atas karpet.', why: 'Kotak bergeser di atas serat karpet. Gesekannya besar.' },
          { text: 'Menaruhnya di papan beroda.', why: 'Ya. Sekarang kotak bergerak di atas roda. Gesekan saat menggelinding jauh lebih kecil daripada saat bergeser.', right: true },
          { text: 'Menaburkan pasir di bawahnya.', why: 'Di pasir, kotak terbenam sedikit dan harus menyingkirkan pasir.' },
        ] },
        { q: 'Jauh di luar angkasa tidak ada yang menyentuh sebuah bola, bahkan udara pun tidak. Seorang astronaut mendorongnya pelan. Apa yang terjadi pada bola itu?', options: [
          { text: 'Bola terus bergerak dengan kecepatan yang sama.', why: 'Ya. Tidak ada gesekan yang memperlambatnya.', right: true },
          { text: 'Bola berhenti begitu tangan melepaskannya.', why: 'Saat itu dorongannya berakhir, tetapi gerakannya tidak.' },
          { text: 'Bola makin lambat dan akhirnya berhenti.', why: 'Harus ada yang memperlambatnya. Di sana tidak ada gesekan.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students find out in a fair test how the floor, the push and the wheels change the distance, and explain that friction stops the car, not the end of the push.',
        time: 'One lesson of 35 to 40 minutes. For grade 2 stop after step 2 of the lab.',
        before: ['Let a real toy car roll over the classroom floor. Ask: who or what stopped it? Collect the answers and do not judge them yet.', 'Read the prediction aloud. Every child writes or draws the floor for the longest and for the shortest way.'],
        during: ['Lab: 7 rows. Ask before each push: what did we change, and what stays the same?', 'Use “Slow motion” to show that the green push arrow is gone at the white line.', 'Look at the yellow dot on the wheel. When it goes round, the car rolls. When it does not, the car slides.'],
        after: ['Go back to the first question: who or what stopped the car?', 'Do it with a real toy car: a book and a board as a ramp, a tape measure, floors at school, and three tries for each floor. The numbers will differ from the sim. The order of tiles and wood can change too, because it depends on how smooth they are.', 'Use the quiz as an oral check.'],
        answers: ['Prediction: the longest way is on tiles and the shortest on sand.', 'Lab, medium push, wheels turn: carpet 31 cm, tiles 100 cm, sand 8 cm, wood 83 cm. Tiles: small push 51 cm, big push 165 cm. Tiles, big push, wheels taped: 17 cm.', 'Conclusion: a bigger push and a hard, even floor give a longer way. More friction (carpet, sand, taped wheels) stops the car sooner.', 'Try this 1: 5 tiles, because 5 × 20 cm = 100 cm.', 'Try this 2: there are 4 ways, all with wheels that turn: tiles with a small push (51 cm), carpet with a big push (52 cm), carpet with a ramp on 2 books (53 cm), wood with a ramp on 1 book (58 cm).', 'Try this 3: on wood the gaps get smaller and smaller. Without friction all gaps are the same (14 cm with a medium push), and the car does not stop. The picture ends at 2,000 cm.', 'If someone asks: with taped wheels the car does not go down the ramp. Friction holds it. On the made-up floor the wheels do not turn after a push, because there is nothing for them to grip.'],
        listen: ['“The push ran out.” Ask: where is the hand now? What touches the car?', '“The wheels rub on the floor, so it stops.” Rolling wheels do not rub over the floor. The friction is in the axles and where the wheel presses into the floor. Only taped wheels rub.', 'Pairs who change the floor and the push together. Ask which of the two made the difference.'],
        oneDevice: 'Show the sim on the big screen. Four groups each stand for one floor and hold up a card with their guess in centimetres. One child presses Push, the class reads the strip aloud, and a table on the board collects the numbers.',
      },
      id: {
        goal: 'Siswa menemukan lewat percobaan yang adil bagaimana lantai, dorongan, dan roda mengubah jarak, serta menjelaskan bahwa mobil berhenti karena gesekan, bukan karena dorongannya habis.',
        time: 'Satu jam pelajaran (35 sampai 40 menit). Untuk kelas 2, berhentilah setelah langkah 2.',
        before: ['Gelindingkan mobil mainan sungguhan di lantai kelas. Tanyakan: siapa atau apa yang menghentikannya? Kumpulkan jawabannya dan jangan dinilai dulu.', 'Bacakan pertanyaan prediksi. Setiap anak menulis atau menggambar lantai untuk jarak terjauh dan terdekat.'],
        during: ['Lab: 7 baris. Sebelum setiap dorongan tanyakan: apa yang kita ubah, dan apa yang tetap sama?', 'Pakai “Gerak lambat” untuk menunjukkan bahwa anak panah hijau hilang di garis putih.', 'Perhatikan titik kuning pada roda. Kalau titik itu berputar, mobil menggelinding. Kalau tidak, mobil bergeser.'],
        after: ['Kembali ke pertanyaan pertama: siapa atau apa yang menghentikan mobil?', 'Lakukan dengan mobil mainan sungguhan: buku dan papan sebagai papan miring, meteran, lantai di sekolah, dan tiga kali percobaan untuk setiap lantai. Angkanya akan berbeda dari simulasi. Urutan ubin dan kayu juga bisa berubah, tergantung seberapa halus permukaannya.', 'Pakai soal kuis untuk tanya jawab lisan.'],
        answers: ['Prediksi: paling jauh di ubin dan paling dekat di pasir.', 'Lab, dorongan sedang, roda berputar: karpet 31 cm, ubin 100 cm, pasir 8 cm, kayu 83 cm. Ubin: dorongan kecil 51 cm, dorongan besar 165 cm. Ubin, dorongan besar, roda diselotip: 17 cm.', 'Kesimpulan: dorongan yang lebih besar serta lantai yang keras dan rata membuat jaraknya lebih jauh. Gesekan yang lebih besar (karpet, pasir, roda diselotip) membuat mobil lebih cepat berhenti.', 'Coba ini 1: 5 ubin, karena 5 × 20 cm = 100 cm.', 'Coba ini 2: ada 4 cara, semuanya dengan roda yang berputar: ubin dengan dorongan kecil (51 cm), karpet dengan dorongan besar (52 cm), karpet dengan papan di atas 2 buku (53 cm), kayu dengan papan di atas 1 buku (58 cm).', 'Coba ini 3: di kayu jarak antartitik makin lama makin pendek. Tanpa gesekan semua jaraknya sama (14 cm dengan dorongan sedang) dan mobil tidak berhenti. Gambarnya berakhir di 2.000 cm.', 'Kalau ada yang bertanya: dengan roda diselotip, mobil tidak menuruni papan. Gesekan menahannya. Di lantai khayalan, roda tidak berputar setelah didorong karena tidak ada yang bisa dicengkeram.'],
        listen: ['“Dorongannya habis.” Tanyakan: di mana tangannya sekarang? Apa yang menyentuh mobil?', '“Rodanya menggosok lantai, jadi berhenti.” Roda yang menggelinding tidak menggosok lantai. Gesekannya ada di poros dan di tempat roda menekan lantai. Hanya roda yang diselotip yang menggosok.', 'Kelompok yang mengubah lantai dan dorongan sekaligus. Tanyakan mana dari keduanya yang membuat perbedaan.'],
        oneDevice: 'Tampilkan simulasinya di layar kelas. Empat kelompok masing-masing mewakili satu lantai dan mengangkat kartu berisi tebakan dalam sentimeter. Satu anak menekan Dorong, seluruh kelas membaca pita ukur dengan suara keras, dan hasilnya dikumpulkan dalam tabel di papan tulis.',
      },
    },
  },
};
