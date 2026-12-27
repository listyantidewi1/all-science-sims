// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Compare the balls that move in with the balls that move out.',
      'Use momentum and kinetic energy to test a claim about a collision.',
      'Explain the swing on the far side as a chain of collisions between equal masses.',
    ],
    id: [
      'Membandingkan bola yang bergerak masuk dengan bola yang bergerak keluar.',
      'Menggunakan momentum dan energi kinetik untuk menguji suatu pernyataan tentang tumbukan.',
      'Menjelaskan ayunan di sisi seberang sebagai rangkaian tumbukan antara massa yang sama.',
    ],
  },
  tryThis: {
    en: [
      'Lift one ball from 20° and then from 40°. Does the speed double as well?',
      'Lift more than half of the balls, for example 4 out of 5. Which balls are still moving after the impact?',
      'Set the air drag to 0.30 and lift two balls. How much lower do they rise on the far side than without drag?',
    ],
    id: [
      'Angkat satu bola dari 20° lalu dari 40°. Apakah lajunya juga menjadi dua kali lipat?',
      'Angkat lebih dari setengah jumlah bola, misalnya 4 dari 5. Bola mana yang masih bergerak sesudah tumbukan?',
      'Atur hambatan udara 0,30 dan angkat dua bola. Seberapa lebih rendah bola naik di sisi seberang dibandingkan tanpa hambatan?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'A Newton\'s cradle is a row of identical steel balls, each hanging on its own strings so that it can only swing in one line. Lift the end ball and let it go: it swings down, hits its neighbour, and stops dead. Nothing seems to happen in the middle, but the ball at the far end flies out as if it had been hit directly. Lift two balls and two fly out; lift three and three fly out. The toy is a neat demonstration of two conservation laws working together.',
        'The first law is conservation of momentum. Momentum is mass times velocity, and in any collision the total momentum before equals the total momentum after. The second is conservation of kinetic energy, the energy of motion, which holds in an elastic collision where nothing is permanently bent, heated, or broken. When two balls of equal mass collide elastically, the only way to satisfy both laws at once is for them to swap velocities: the moving ball stops and the still ball moves off with the same speed. In the cradle this swap happens from ball to ball down the row in a fraction of a second, so the motion emerges at the far end.',
        'Could two balls coming in send one ball out at twice the speed? Its momentum would be right, since one ball at double speed carries the same momentum as two balls at normal speed. But kinetic energy depends on the square of the speed, so that one ball would carry twice the energy that came in, which is impossible. The two conservation laws rule out many outcomes like this one. For three or more balls they do not leave only one answer, though. What picks the outcome you see is the chain itself: the balls collide in pairs, one pair after another, and each pair swaps its velocities.',
        'The simulation treats each ball as a pendulum with a 0.50 m string and a mass of 1 kg. When neighbours meet they swap velocities, as in an ideal elastic collision of equal masses. The sliders set the number of balls, how many you lift, the angle and the air drag, which slows each ball in proportion to its speed. Real cradles also lose a little energy at every impact to sound and heat, so in the end all the balls sway together. The simulation leaves this out, and it ignores the stretch of the strings and the tiny squeeze of the steel.',
      ],
      id: [
        'Ayunan Newton adalah barisan bola baja yang sama besar, masing-masing tergantung pada talinya sendiri sehingga hanya bisa berayun dalam satu garis. Angkat bola di ujung lalu lepaskan: bola itu berayun turun, menabrak tetangganya, dan langsung berhenti. Di bagian tengah seolah tidak terjadi apa-apa, tetapi bola di ujung lain terbang keluar seakan dipukul langsung. Angkat dua bola, dua bola terbang; angkat tiga, tiga bola terbang. Mainan ini adalah peragaan rapi dari dua hukum kekekalan yang bekerja bersama.',
        'Hukum pertama adalah kekekalan momentum. Momentum adalah massa kali kecepatan, dan pada tumbukan apa pun jumlah momentum sebelum tumbukan sama dengan jumlah momentum sesudahnya. Hukum kedua adalah kekekalan energi kinetik, yaitu energi gerak, yang berlaku pada tumbukan elastis ketika tidak ada yang bengkok, memanas, atau pecah secara permanen. Ketika dua bola bermassa sama bertumbukan secara elastis, satu-satunya cara memenuhi kedua hukum sekaligus adalah bertukar kecepatan: bola yang bergerak berhenti dan bola yang diam bergerak dengan kelajuan yang sama. Di dalam ayunan Newton pertukaran ini terjadi dari bola ke bola sepanjang barisan dalam sepersekian detik, sehingga gerakan muncul di ujung jauh.',
        'Mungkinkah dua bola yang masuk membuat satu bola keluar dengan kelajuan dua kali lipat? Momentumnya memang cocok, karena satu bola dengan kelajuan dua kali membawa momentum yang sama dengan dua bola berkelajuan biasa. Tetapi energi kinetik bergantung pada kuadrat kelajuan, sehingga satu bola itu akan membawa dua kali energi yang masuk, dan itu tidak mungkin. Kedua hukum kekekalan menyingkirkan banyak kemungkinan seperti ini. Namun untuk tiga bola atau lebih, keduanya belum menyisakan satu jawaban saja. Hasil yang kamu lihat ditentukan oleh rangkaiannya: bola bertumbukan sepasang demi sepasang, dan setiap pasangan bertukar kecepatan.',
        'Simulasi memperlakukan tiap bola sebagai bandul dengan tali 0,50 m dan massa 1 kg. Saat bola bertetangga bertemu, keduanya bertukar kecepatan, seperti tumbukan elastis ideal antara massa yang sama. Penggeser mengatur jumlah bola, banyaknya bola yang diangkat, sudut, dan hambatan udara yang memperlambat bola sebanding dengan kelajuannya. Ayunan Newton sungguhan juga kehilangan sedikit energi menjadi bunyi dan panas pada setiap benturan, sehingga akhirnya semua bola berayun bersama. Simulasi tidak memasukkan hal ini, dan mengabaikan regangan tali serta tekanan kecil pada baja.',
      ],
    },
    figure: {
      caption: {
        en: 'One ball swings in and stops; its momentum and kinetic energy are handed along the row from ball to ball, and the last ball swings out at the same speed.',
        id: 'Satu bola berayun masuk lalu berhenti; momentum dan energi kinetiknya diteruskan sepanjang barisan dari bola ke bola, dan bola terakhir berayun keluar dengan kelajuan sama.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Momentum passing through a row of balls', 'Momentum merambat melewati barisan bola')}">
  <style>text{font:12px system-ui,sans-serif;fill:currentColor}.m{fill:none;stroke:currentColor;stroke-width:1.2;opacity:.45}.f{stroke-width:2.2;fill:none}</style>
  <rect x="60" y="22" width="240" height="8" fill="currentColor" opacity=".7"/>
  <line x1="106" y1="30" x2="36" y2="130" class="m"/>
  <circle cx="36" cy="130" r="17" fill="#3b82f6"/>
  <line x1="36" y1="155" x2="86" y2="155" class="f" stroke="#3b82f6" marker-end="url(#a)"/>
  <text x="18" y="178" fill="#3b82f6">${L('before: swings in', 'sebelum: berayun masuk')}</text>
  <line x1="106" y1="30" x2="106" y2="150" class="m" stroke-dasharray="3 3"/>
  <circle cx="106" cy="150" r="17" fill="none" stroke="#3b82f6" stroke-width="1.5" stroke-dasharray="4 3"/>
  <line x1="144" y1="30" x2="144" y2="150" class="m"/>
  <circle cx="144" cy="150" r="17" fill="currentColor" opacity=".55"/>
  <line x1="182" y1="30" x2="182" y2="150" class="m"/>
  <circle cx="182" cy="150" r="17" fill="currentColor" opacity=".55"/>
  <line x1="220" y1="30" x2="220" y2="150" class="m"/>
  <circle cx="220" cy="150" r="17" fill="currentColor" opacity=".55"/>
  <line x1="258" y1="30" x2="258" y2="150" class="m" stroke-dasharray="3 3"/>
  <circle cx="258" cy="150" r="17" fill="none" stroke="#10b981" stroke-width="1.5" stroke-dasharray="4 3"/>
  <line x1="258" y1="30" x2="328" y2="130" class="m"/>
  <circle cx="328" cy="130" r="17" fill="#10b981"/>
  <line x1="278" y1="155" x2="328" y2="155" class="f" stroke="#10b981" marker-end="url(#a)"/>
  <text x="240" y="178" fill="#10b981">${L('after: swings out', 'sesudah: keluar')}</text>
  <line x1="128" y1="110" x2="236" y2="110" class="f" stroke="#f59e0b" marker-end="url(#a)"/>
  <text x="112" y="100" fill="#f59e0b">${L('momentum + energy pass through', 'momentum + energi merambat')}</text>
  <text x="128" y="206">${L('middle balls barely move', 'bola tengah hampir tak bergerak')}</text>
  <text x="36" y="230">${L('equal masses: colliding balls simply swap speeds', 'massa sama: bola yang bertumbukan bertukar laju')}</text>
  <defs><marker id="a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Momentum (mass times velocity) is conserved in every collision, whatever happens to the balls.',
        'In an elastic collision kinetic energy is conserved too, because nothing is bent, heated, or broken.',
        'Two equal masses colliding elastically simply swap velocities, which is why the moving ball stops dead.',
        'With equal balls that collide pair by pair, as many balls swing out as were lifted, at the same speed. Momentum and kinetic energy both stay the same.',
        'Real cradles slow down because every impact turns a little energy into sound and heat.',
      ],
      id: [
        'Momentum (massa kali kecepatan) kekal pada setiap tumbukan, apa pun yang terjadi pada bola.',
        'Pada tumbukan elastis energi kinetik juga kekal, karena tidak ada yang bengkok, memanas, atau pecah.',
        'Dua massa sama yang bertumbukan secara elastis hanya bertukar kecepatan, itulah sebabnya bola yang bergerak langsung berhenti.',
        'Pada bola bermassa sama yang bertumbukan sepasang demi sepasang, jumlah bola yang keluar sama dengan yang diangkat, dengan kelajuan yang sama. Momentum dan energi kinetik sama-sama tetap.',
        'Ayunan Newton sungguhan melambat karena tiap benturan mengubah sedikit energi menjadi bunyi dan panas.',
      ],
    },
    vocabulary: {
      en: [
        ['Momentum', 'Mass times velocity; a measure of how hard it is to stop a moving object.'],
        ['Kinetic energy', 'The energy of motion; it grows with the square of the speed, so doubling the speed quadruples it.'],
        ['Elastic collision', 'A collision in which the total kinetic energy after is the same as before.'],
        ['Inelastic collision', 'A collision in which some kinetic energy becomes heat, sound, or permanent deformation.'],
        ['Conservation law', 'A rule that a total quantity stays the same before and after an event.'],
        ['Pendulum', 'A mass swinging on a string under gravity; each ball in the cradle is one.'],
      ],
      id: [
        ['Momentum', 'Massa kali kecepatan; ukuran seberapa sulit menghentikan benda yang bergerak.'],
        ['Energi kinetik', 'Energi gerak; bertambah mengikuti kuadrat kelajuan, sehingga menggandakan kelajuan melipatempatkannya.'],
        ['Tumbukan elastis', 'Tumbukan yang jumlah energi kinetik sesudahnya sama dengan sebelumnya.'],
        ['Tumbukan tak elastis', 'Tumbukan yang sebagian energi kinetiknya berubah menjadi panas, bunyi, atau perubahan bentuk permanen.'],
        ['Hukum kekekalan', 'Aturan bahwa suatu jumlah total tetap sama sebelum dan sesudah suatu peristiwa.'],
        ['Bandul', 'Massa yang berayun pada tali di bawah pengaruh gravitasi; tiap bola di ayunan Newton adalah bandul.'],
      ],
    },
    misconceptions: {
      en: [
        ['Lifting two balls should send one ball out at twice the speed.', 'That would keep the momentum the same but double the kinetic energy, which cannot happen. Two balls leaving at the original speed conserve both.'],
        ['The middle balls do nothing.', 'Each middle ball is hit, moves very slightly, and passes the motion on to its neighbour. The swap happens so fast that they look still, but the momentum travels through every one of them.'],
        ['A good cradle should swing forever.', 'Every real impact makes a click, and that sound carries energy away, along with a little heating of the steel. The motion always dies out; the sim\'s drag slider mimics the extra loss to air.'],
        ['Heavier balls would make the trick work better.', 'The clean one-in, one-out behaviour needs the masses to be equal. If one ball were heavier than the others, the velocities would no longer simply swap and several balls would move at once.'],
      ],
      id: [
        ['Mengangkat dua bola seharusnya membuat satu bola keluar dengan kelajuan dua kali.', 'Itu memang menjaga momentum tetap, tetapi menggandakan energi kinetik, dan itu tidak mungkin terjadi. Dua bola yang keluar dengan kelajuan semula mengekalkan keduanya.'],
        ['Bola-bola di tengah tidak melakukan apa-apa.', 'Tiap bola tengah tertumbuk, bergerak sangat sedikit, dan meneruskan gerak ke tetangganya. Pertukaran terjadi begitu cepat sehingga tampak diam, tetapi momentum merambat melewati setiap bola.'],
        ['Ayunan Newton yang bagus seharusnya berayun selamanya.', 'Setiap benturan sungguhan menghasilkan bunyi klik, dan bunyi itu membawa energi pergi, bersama sedikit pemanasan pada baja. Gerakan selalu akhirnya berhenti; slider hambatan di simulasi menirukan kehilangan tambahan ke udara.'],
        ['Bola yang lebih berat akan membuat trik ini lebih bagus.', 'Perilaku rapi satu masuk, satu keluar membutuhkan massa yang sama. Jika satu bola lebih berat dari yang lain, kecepatan tidak lagi sekadar bertukar dan beberapa bola akan bergerak sekaligus.'],
      ],
    },
    realWorld: {
      en: [
        'In billiards a straight-on hit makes the cue ball stop and the target ball move off with its speed, the same equal-mass swap as in the cradle.',
        'Car crumple zones are designed to make a collision inelastic on purpose, turning kinetic energy into bent metal instead of passing it on to the passengers.',
        'A hammer driving a nail, or a croquet mallet hitting a ball, both transfer momentum in a brief impact just like the balls in the cradle.',
        'Sound travels through solids in a similar way: each atom pushes its neighbour, so the disturbance moves along while the atoms themselves barely shift.',
      ],
      id: [
        'Pada biliar, pukulan lurus membuat bola putih berhenti dan bola sasaran bergerak dengan kelajuannya, pertukaran massa sama seperti pada ayunan Newton.',
        'Zona remuk pada mobil sengaja dirancang agar tumbukan menjadi tak elastis, mengubah energi kinetik menjadi logam yang bengkok daripada meneruskannya ke penumpang.',
        'Palu yang memukul paku, atau pemukul kroket yang mengenai bola, sama-sama memindahkan momentum dalam benturan singkat seperti bola-bola di ayunan Newton.',
        'Bunyi merambat dalam zat padat dengan cara serupa: tiap atom mendorong tetangganya, sehingga gangguan bergerak maju sementara atom-atomnya sendiri hampir tidak bergeser.',
      ],
    },
    questions: {
      en: [
        { q: 'You set the cradle to 5 balls and lift 3 together. How many swing out on the other side, and at what speed?', a: 'Three balls swing out, at the same speed the lifted balls had when they hit. Each collision in the row swaps the velocities of one pair, so the three velocities are handed to the last three balls. The total momentum and the total kinetic energy stay the same.' },
        { q: 'Two balls hit the row at speed v. Suppose one ball left at speed 2v instead. Show with momentum and kinetic energy why this cannot happen.', a: 'Momentum: 2 × m × v in, 1 × m × 2v = 2mv out, so momentum would be fine. Kinetic energy: in, two balls each with half × m × v², total m v². Out, one ball with half × m × (2v)² = 2 m v², which is double. Energy cannot appear from nowhere, so this outcome is impossible.' },
        { q: 'With the drag slider at zero the sim swings forever, but a real cradle stops after a minute or two. Where does the energy go?', a: 'Into sound (the clicks), slight heating of the balls where they squash at each impact, air resistance, and friction at the string supports. Each of these takes a tiny share of the kinetic energy per swing, so the amplitude shrinks until the balls hang still.' },
      ],
      id: [
        { q: 'Kamu mengatur ayunan menjadi 5 bola dan mengangkat 3 bola bersamaan. Berapa bola yang berayun keluar di sisi lain, dan dengan kelajuan berapa?', a: 'Tiga bola berayun keluar, dengan kelajuan yang sama seperti kelajuan bola-bola yang diangkat saat menumbuk. Setiap tumbukan menukar kecepatan satu pasang bola, sehingga ketiga kecepatan itu diteruskan ke tiga bola terakhir. Jumlah momentum dan jumlah energi kinetik tetap sama.' },
        { q: 'Dua bola menumbuk barisan dengan kelajuan v. Misalkan satu bola keluar dengan kelajuan 2v. Tunjukkan dengan momentum dan energi kinetik mengapa ini tidak mungkin.', a: 'Momentum: 2 × m × v masuk, 1 × m × 2v = 2mv keluar, jadi momentum tidak bermasalah. Energi kinetik: masuk, dua bola masing-masing setengah × m × v², totalnya m v². Keluar, satu bola dengan setengah × m × (2v)² = 2 m v², dua kali lipat. Energi tidak bisa muncul dari ketiadaan, sehingga hasil ini tidak mungkin.' },
        { q: 'Dengan slider hambatan nol, simulasi berayun selamanya, tetapi ayunan Newton sungguhan berhenti setelah satu dua menit. Ke mana energinya pergi?', a: 'Menjadi bunyi (bunyi klik), sedikit pemanasan pada bola yang tertekan di tiap benturan, hambatan udara, dan gesekan di penyangga tali. Masing-masing mengambil sedikit energi kinetik tiap ayunan, sehingga amplitudo mengecil sampai bola-bola tergantung diam.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Use 5 balls and no drag. Lift 2 balls to 40° and go to the highest point. How fast do the balls move out?', options: [
          { text: '0.76 m/s', why: 'That would share one ball’s speed between two balls. Read the line “Moving out”.' },
          { text: '1.51 m/s', why: 'Yes. Two balls leave with the speed the two balls had when they arrived.', right: true },
          { text: '3.03 m/s', why: 'That is the momentum in kg·m/s of both balls together. As a speed it would need twice the energy.' },
        ] },
        { q: 'You lift 4 of the 5 balls. What happens to the ball that was hanging still?', options: [
          { text: 'It flies out alone, four times as fast.', why: 'Its momentum would be right, but its kinetic energy would be four times what came in.' },
          { text: 'It stays still and stops the other four.', why: 'Then the momentum of the four balls would vanish.' },
          { text: 'It swings out together with three of the lifted balls.', why: 'Yes. Four balls move out, and the first ball stops.', right: true },
        ] },
        { q: 'On a pool table a ball hits an equal ball that lies still, straight on. The first ball stops. What does the second ball do, if hardly any energy is lost?', options: [
          { text: 'It moves off at almost the speed of the first ball.', why: 'Yes. It is one collision from the cradle: equal masses swap their velocities.', right: true },
          { text: 'It moves off at half that speed.', why: 'Then half of the momentum would be missing, since the first ball has stopped.' },
          { text: 'It moves off at twice that speed.', why: 'That needs twice the momentum and four times the energy.' },
        ] },
      ],
      id: [
        { q: 'Gunakan 5 bola tanpa hambatan. Angkat 2 bola hingga 40° lalu buka titik tertinggi. Berapa laju bola yang keluar?', options: [
          { text: '0,76 m/s', why: 'Itu membagi laju satu bola untuk dua bola. Baca baris “Bergerak keluar”.' },
          { text: '1,51 m/s', why: 'Benar. Dua bola keluar dengan laju yang dimiliki dua bola saat datang.', right: true },
          { text: '3,03 m/s', why: 'Itu momentum kedua bola bersama dalam kg·m/s. Sebagai laju, energinya harus dua kali lipat.' },
        ] },
        { q: 'Kamu mengangkat 4 dari 5 bola. Apa yang terjadi pada bola yang tadinya diam?', options: [
          { text: 'Bola itu terlempar sendiri, empat kali lebih cepat.', why: 'Momentumnya cocok, tetapi energi kinetiknya akan menjadi empat kali energi yang masuk.' },
          { text: 'Bola itu tetap diam dan menghentikan empat bola lainnya.', why: 'Kalau begitu momentum keempat bola akan lenyap.' },
          { text: 'Bola itu berayun keluar bersama tiga bola yang tadi diangkat.', why: 'Benar. Empat bola bergerak keluar dan bola pertama berhenti.', right: true },
        ] },
        { q: 'Di meja biliar, sebuah bola menabrak lurus bola lain yang sama dan diam. Bola pertama berhenti. Apa yang dilakukan bola kedua jika hampir tidak ada energi yang hilang?', options: [
          { text: 'Bergerak dengan laju hampir sama seperti bola pertama.', why: 'Benar. Ini satu tumbukan dari ayunan Newton: massa yang sama bertukar kecepatan.', right: true },
          { text: 'Bergerak dengan setengah laju itu.', why: 'Kalau begitu setengah momentum hilang, karena bola pertama sudah berhenti.' },
          { text: 'Bergerak dengan dua kali laju itu.', why: 'Itu memerlukan momentum dua kali dan energi empat kali lipat.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils use measured speeds to test which outcomes of a collision are possible.',
        time: '25 minutes',
        before: 'Ask everyone to write down a prediction for two balls: how many come out, and how fast? Collect the different answers on the board. For grades 7 and 8 the number of balls and their speed are enough. Leave the energy calculation to the older grades.',
        during: 'Let pupils change only the number of lifted balls in the first four rows. Ask them to compare “Speed in” with “Speed out” before they look at the momentum.',
        after: 'Test the claims from the board with numbers. Then ask what a real cradle does after a minute, and where its energy went.',
        answers: [
          'From 40° every row gives 1.51 m/s in and out. The momentum is 1.51, 3.03, 4.54 and 6.06 kg·m/s for 1 to 4 balls, and the kinetic energy is 1.15, 2.30, 3.44 and 4.59 J.',
          'Two balls from 20° arrive at 0.77 m/s, so 40° gives almost twice the speed, not exactly twice.',
          'One ball at 3.03 m/s would have the right momentum, 3.03 kg·m/s, but 4.59 J instead of 2.30 J.',
          'Try this: with 4 of 5 balls lifted, the first ball stops and the other four move. With a drag of 0.30 per second, two balls from 40° rise to about 36° instead of 40°.',
          'For able pupils: one ball at speed v that hits two balls could also bounce back at v/3 while the two leave at 2v/3. That keeps both totals as well. It does not happen here because the balls collide one pair at a time.',
        ],
        listen: '“The momentum fits, so one fast ball is possible.” Ask for the kinetic energy of that ball as well.',
        oneDevice: 'Show one drop at a time on the screen. The class votes on the number of balls first, one pupil presses the button, and another keeps the table on the board.',
      },
      id: {
        goal: 'Siswa menggunakan laju hasil pengukuran untuk menguji hasil tumbukan mana yang mungkin terjadi.',
        time: '25 menit',
        before: 'Minta setiap siswa menulis dugaan untuk dua bola: berapa bola yang keluar dan seberapa cepat? Kumpulkan jawaban yang berbeda di papan tulis. Untuk kelas 7 dan 8, jumlah bola dan lajunya sudah cukup. Hitungan energi untuk kelas yang lebih tinggi.',
        during: 'Pada empat baris pertama, siswa hanya mengubah jumlah bola yang diangkat. Minta mereka membandingkan “Laju masuk” dan “Laju keluar” sebelum melihat momentum.',
        after: 'Uji pernyataan di papan tulis dengan angka. Lalu tanyakan apa yang terjadi pada ayunan Newton sungguhan setelah satu menit dan ke mana energinya.',
        answers: [
          'Dari 40° setiap baris memberi 1,51 m/s saat masuk dan keluar. Momentumnya 1,51; 3,03; 4,54 dan 6,06 kg·m/s untuk 1 sampai 4 bola, dan energi kinetiknya 1,15; 2,30; 3,44 dan 4,59 J.',
          'Dua bola dari 20° datang dengan 0,77 m/s, jadi 40° memberi hampir dua kali laju itu, tidak tepat dua kali.',
          'Satu bola dengan 3,03 m/s memiliki momentum yang cocok, 3,03 kg·m/s, tetapi energinya 4,59 J, bukan 2,30 J.',
          'Coba ini: jika 4 dari 5 bola diangkat, bola pertama berhenti dan empat bola lainnya bergerak. Dengan hambatan 0,30 per detik, dua bola dari 40° naik sampai sekitar 36°, bukan 40°.',
          'Untuk siswa yang sudah mahir: satu bola berlaju v yang menabrak dua bola bisa saja memantul dengan v/3 sementara dua bola itu keluar dengan 2v/3. Kedua jumlah juga tetap. Itu tidak terjadi di sini karena bola bertumbukan sepasang demi sepasang.',
        ],
        listen: '“Momentumnya cocok, jadi satu bola cepat itu mungkin.” Minta siswa menghitung energi kinetik bola itu juga.',
        oneDevice: 'Tampilkan satu percobaan setiap kali di layar. Kelas memilih dahulu berapa bola yang akan keluar, satu siswa menekan tombol, dan siswa lain mengisi tabel di papan tulis.',
      },
    },
  },
};
