// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
import { meshed, outline } from './model.js';

/** The two gears of the figure: 10 and 15 teeth, drawn with the same outline as in the sim. */
function gear(teeth, x, y, k, angle, colour) {
  const c = Math.cos(angle), s = Math.sin(angle), at = ([a, b]) => `${(x + k * (a * c - b * s)).toFixed(1)} ${(y + k * (a * s + b * c)).toFixed(1)}`;
  return `<path d="M${outline(teeth).map(at).join('L')}Z" fill="${colour}" fill-opacity=".28" stroke="${colour}" stroke-width="1.6" stroke-linejoin="round"/><circle cx="${x}" cy="${y}" r="5" fill="currentColor"/>`;
}

export default {
  objectives: {
    en: [
      'Find out how the numbers of teeth decide how often, and which way, each gear turns.',
      'Measure what a motor gains and what it pays when the last gear gets more teeth.',
      'Work out a gear ratio: teeth of the driven gear ÷ teeth of the driving gear.',
    ],
    id: [
      'Mencari tahu bagaimana jumlah gigi menentukan banyaknya putaran dan arah putaran setiap roda gigi.',
      'Mengukur apa untung dan ruginya bagi motor jika gigi pada roda gigi terakhir ditambah.',
      'Menghitung rasio roda gigi: jumlah gigi roda yang digerakkan ÷ jumlah gigi roda penggerak.',
    ],
  },
  tryThis: {
    en: [
      'Which way does each gear turn? Start the motor and look at the arrows. Can you make gear 3 turn the other way by choosing another gear 2?',
      'Set gear 1 to 48 teeth, gear 3 to 12 teeth and the load to 1 kg. Guess first: can the motor lift it, and how many turns will it need? Then test. What about 2 kg?',
      'Lift 20 kg at 1.0 N·m. Find one working set of gears and explain it. Extra challenge — can you prove which set needs the fewest motor turns?',
    ],
    id: [
      'Ke arah mana setiap roda gigi berputar? Nyalakan motor dan amati tanda panahnya. Bisakah kamu membuat roda gigi 3 berputar ke arah sebaliknya dengan mengganti roda gigi 2?',
      'Atur roda gigi 1 menjadi 48 gigi, roda gigi 3 menjadi 12 gigi, dan beban menjadi 1 kg. Tebak dulu: bisakah motor mengangkatnya, dan berapa putaran yang diperlukan? Lalu uji. Bagaimana dengan 2 kg?',
      'Angkat 20 kg dengan torsi 1,0 N·m. Temukan satu susunan roda gigi yang berhasil dan jelaskan alasannya. Tantangan tambahan — bisakah kamu membuktikan susunan mana yang perlu putaran motor paling sedikit?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'A gear is a wheel with teeth. When two gears touch, a tooth of one always sits in a gap of the other. So for every tooth that the first gear moves past this place, the second gear moves exactly one tooth too. If a gear with 10 teeth turns 3 times, 30 teeth pass. A gear with 15 teeth has turned only 2 times by then. The gear that is turned by the motor or by your hand is the driving gear. The gear that is pushed by it is the driven gear.',
        'The gear ratio compares the two: teeth of the driven gear ÷ teeth of the driving gear. Here it is 15 ÷ 10 = 1.5. This one number tells three things. The driving gear must turn 1.5 times for one turn of the driven gear. The driven gear turns 1.5 times as slowly. And its turning force is 1.5 times as great.',
        'Turning force has a name of its own: torque. It is force times distance from the middle, measured in newton metres (N·m). Where the teeth touch, both gears feel the same push. But on the larger gear this push acts farther from the middle, like a hand at the end of a longer spanner, so it twists more strongly.',
        'You never get something for nothing. A gear that twists 1.5 times as strongly also turns 1.5 times as slowly, and speed × torque stays the same. That product is the power, up to a fixed factor. In a real machine the rubbing teeth take away a little power, about 1 or 2 percent for each pair of gears, and the gears get warm. This sim leaves that out.',
        'A gear in the middle, such as gear 2, is called an idler gear. It hands every tooth on to the next gear, no more and no less. It turns the direction round and bridges the distance between the other two gears.',
      ],
      id: [
        'Roda gigi adalah roda yang tepinya bergigi. Jika dua roda gigi bersentuhan, gigi roda yang satu selalu masuk ke celah roda yang lain. Jadi, setiap kali roda pertama memindahkan satu gigi melewati tempat ini, roda kedua juga bergerak tepat satu gigi. Jika roda bergigi 10 berputar 3 kali, 30 gigi sudah lewat. Roda bergigi 15 saat itu baru berputar 2 kali. Roda gigi yang diputar oleh motor atau tanganmu disebut roda gigi penggerak. Roda gigi yang didorongnya disebut roda gigi yang digerakkan.',
        'Rasio roda gigi membandingkan keduanya: jumlah gigi roda yang digerakkan ÷ jumlah gigi roda penggerak. Di sini 15 ÷ 10 = 1,5. Satu angka ini memberi tahu tiga hal. Roda penggerak harus berputar 1,5 kali supaya roda yang digerakkan berputar satu kali. Kecepatan putar roda yang digerakkan adalah kecepatan roda penggerak dibagi 1,5. Gaya putarnya menjadi 1,5 kali lipat.',
        'Gaya putar mempunyai nama sendiri: torsi. Torsi adalah gaya dikali jarak dari pusat, dengan satuan newton meter (N·m). Di tempat gigi-giginya bersentuhan, kedua roda merasakan dorongan yang sama besar. Namun pada roda yang lebih besar, dorongan itu bekerja lebih jauh dari pusat, seperti tangan di ujung kunci pas yang lebih panjang, sehingga puntirannya lebih kuat.',
        'Tidak ada yang gratis. Roda gigi yang memuntir 1,5 kali lebih kuat juga berputar lebih lambat dengan faktor yang sama, sehingga kecepatan × torsi tetap. Hasil kali itu, dikalikan sebuah bilangan tetap, adalah daya. Pada mesin sungguhan, gigi yang bergesekan mengurangi sedikit daya, kira-kira 1 atau 2 persen untuk setiap pasang roda gigi, dan roda giginya menjadi hangat. Simulasi ini mengabaikan hal itu.',
        'Roda gigi di tengah, seperti roda gigi 2, disebut roda gigi perantara (idler). Roda ini meneruskan setiap gigi ke roda berikutnya, tidak lebih dan tidak kurang. Tugasnya membalik arah putaran dan menjembatani jarak antara dua roda lainnya.',
      ],
    },
    figure: {
      caption: {
        en: 'A gear with 10 teeth drives a gear with 15 teeth. On both of them 30 teeth pass, and where they touch both feel the same push. The ratio is 15 ÷ 10 = 1.5.',
        id: 'Roda bergigi 10 menggerakkan roda bergigi 15. Pada keduanya lewat 30 gigi, dan dorongan di tempat keduanya bersentuhan sama besar. Rasionya 15 ÷ 10 = 1,5.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en), k = 14, x1 = 88, x2 = x1 + 12.5 * k, y = 136, a = 0.05, touch = x1 + 5 * k;
        const arc = (x, r, from, to) => { const p = (t) => `${(x + r * Math.cos(t)).toFixed(1)} ${(y + r * Math.sin(t)).toFixed(1)}`; return `M${p(from)}A${r} ${r} 0 0 ${to > from ? 1 : 0} ${p(to)}`; };
        return `<svg viewBox="0 0 386 316" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('A gear with 10 teeth turns clockwise and drives a gear with 15 teeth, which turns the other way', 'Roda bergigi 10 berputar searah jarum jam dan menggerakkan roda bergigi 15, yang berputar ke arah sebaliknya')}">
  <style>text{font:16px system-ui,sans-serif;fill:currentColor;text-anchor:middle}.b{font-weight:700}</style>
  <defs><marker id="gr-a" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" viewBox="0 0 9 9" refX="4" refY="4.5" orient="auto"><path d="M0 0L9 4.5L0 9z" fill="context-stroke"/></marker></defs>
  ${gear(10, x1, y, k, a, '#3b82f6')}
  ${gear(15, x2, y, k, meshed(a, 10, 15), '#d97706')}
  <path d="${arc(x1, 50, -2.5, -0.95)}" fill="none" stroke="#3b82f6" stroke-width="3" marker-end="url(#gr-a)"/>
  <path d="${arc(x2, 84, -0.65, -2.2)}" fill="none" stroke="#d97706" stroke-width="3" marker-end="url(#gr-a)"/>
  <path d="M${x1} ${y}H${touch}" stroke="#3b82f6" stroke-width="3.5"/><path d="M${x2} ${y}H${touch}" stroke="#d97706" stroke-width="3.5"/>
  <path d="M${touch} ${y}v40" stroke="#dc2626" stroke-width="4" marker-end="url(#gr-a)"/>
  <text x="${x1 - 4}" y="${y - 14}" class="b">10 ${L('teeth', 'gigi')}</text><text x="${x2 + 6}" y="${y - 30}" class="b">15 ${L('teeth', 'gigi')}</text>
  <text x="${x1 - 6}" y="${y + 24}">${L('driving', 'penggerak')}</text><text x="${x2 + 14}" y="${y + 24}">${L('driven', 'digerakkan')}</text>
  <text x="${x1 - 8}" y="${y + 100}" class="b">${L('3 turns', '3 putaran')}</text><text x="${x2}" y="${y + 138}" class="b">${L('2 turns', '2 putaran')}</text>
  <text x="${x1 + 4}" y="${y + 122}" >${L('the same push', 'dorongan sama')}</text>
  <path d="M${touch - 10} ${y + 108}L${touch - 1} ${y + 56}" stroke="#dc2626" stroke-width="1.2"/>
  <text x="193" y="${y + 164}">${L('The longer arm gives 1.5 × the torque.', 'Lengan lebih panjang: torsi 1,5 kali lipat.')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Touching gears pass their teeth on one by one. A gear with more teeth needs more time for one turn.',
        'Gears that touch turn in opposite directions.',
        'Gear ratio = teeth of the driven gear ÷ teeth of the driving gear. It is also speed of the driving gear ÷ speed of the driven gear.',
        'The slower gear has the greater torque, by the same ratio. Without friction, speed × torque is the same for every gear in the row.',
        'A gear between two others changes the direction, but not the ratio.',
      ],
      id: [
        'Roda gigi yang bersentuhan meneruskan giginya satu per satu. Roda dengan gigi lebih banyak perlu waktu lebih lama untuk satu putaran.',
        'Dua roda gigi yang bersentuhan berputar berlawanan arah.',
        'Rasio roda gigi = jumlah gigi roda yang digerakkan ÷ jumlah gigi roda penggerak. Nilainya sama dengan kecepatan roda penggerak ÷ kecepatan roda yang digerakkan.',
        'Roda gigi yang lebih lambat mempunyai torsi lebih besar, dengan rasio yang sama. Tanpa gesekan, kecepatan × torsi sama untuk semua roda gigi dalam barisan.',
        'Roda gigi di antara dua roda lain mengubah arah putaran, tetapi tidak mengubah rasio.',
      ],
    },
    vocabulary: {
      en: [
        ['Driving gear', 'The gear that is turned from outside, by a motor or a hand. Here: gear 1.'],
        ['Driven gear', 'The gear that is pushed round by the teeth of another gear. Here gear 3 is the last driven gear.'],
        ['Gear ratio', 'Teeth of the driven gear ÷ teeth of the driving gear. A ratio of 1.5 means: 1.5 turns of the driving gear for 1 turn of the driven gear.'],
        ['Torque', 'Turning force: force × distance from the middle, in newton metres (N·m).'],
        ['rpm', 'Revolutions per minute: how many turns a wheel makes in one minute.'],
        ['Idler gear', 'A gear between two others. It turns the direction round and leaves the ratio as it is.'],
        ['Power', 'How much work is done in one second, in watts. For a turning wheel it grows with speed × torque.'],
      ],
      id: [
        ['Roda gigi penggerak', 'Roda gigi yang diputar dari luar, oleh motor atau tangan. Di sini: roda gigi 1.'],
        ['Roda gigi yang digerakkan', 'Roda gigi yang didorong berputar oleh gigi roda lain. Di sini roda gigi 3 adalah roda terakhir yang digerakkan.'],
        ['Rasio roda gigi', 'Jumlah gigi roda yang digerakkan ÷ jumlah gigi roda penggerak. Rasio 1,5 berarti: 1,5 putaran roda penggerak untuk 1 putaran roda yang digerakkan.'],
        ['Torsi', 'Gaya putar: gaya × jarak dari pusat, dalam newton meter (N·m).'],
        ['rpm', 'Putaran per menit (revolutions per minute): berapa kali roda berputar dalam satu menit.'],
        ['Roda gigi perantara (idler)', 'Roda gigi di antara dua roda lain. Roda ini membalik arah putaran dan tidak mengubah rasio.'],
        ['Daya', 'Banyaknya usaha yang dilakukan dalam satu detik, dalam watt. Untuk roda yang berputar, daya bertambah sesuai kecepatan × torsi.'],
      ],
    },
    misconceptions: {
      en: [
        ['A big gear always makes a machine stronger.', 'It depends on where the big gear is. As the driven gear it turns slowly and strongly. As the driving gear it makes the other gear fast and weak.'],
        ['Gears can give more power than the motor has.', 'No. Gears only trade: more torque for less speed, or more speed for less torque. Real gears even lose a little.'],
        ['A larger gear in the middle makes the last gear slower.', 'The middle gear itself turns more slowly, but it hands on exactly as many teeth as before. The last gear does not notice the difference.'],
        ['All gears in a row turn the same way.', 'Where two gears touch, their teeth move together, but the middles lie on opposite sides. So neighbours turn in opposite directions.'],
      ],
      id: [
        ['Roda gigi besar selalu membuat mesin lebih kuat.', 'Tergantung letaknya. Sebagai roda yang digerakkan, roda besar berputar lambat dan kuat. Sebagai penggerak, roda besar membuat roda lainnya cepat tetapi lemah.'],
        ['Roda gigi bisa memberi daya lebih besar daripada motornya.', 'Tidak bisa. Roda gigi hanya menukar: torsi lebih besar dengan kecepatan lebih rendah, atau sebaliknya. Roda gigi sungguhan malah kehilangan sedikit daya.'],
        ['Roda gigi tengah yang lebih besar membuat roda terakhir lebih lambat.', 'Roda tengah itu sendiri memang berputar lebih lambat, tetapi jumlah gigi yang diteruskannya tetap sama. Bagi roda terakhir tidak ada bedanya.'],
        ['Semua roda gigi dalam satu barisan berputar searah.', 'Di tempat dua roda gigi bersentuhan, giginya bergerak bersama, tetapi pusatnya berada di sisi yang berlawanan. Jadi roda yang bersebelahan berputar berlawanan arah.'],
      ],
    },
    realWorld: {
      en: [
        'Bicycle: the chain also passes teeth on one by one. The driving gear is at the pedals, the driven gear on the rear wheel. Cyclists often divide the other way round, front ÷ rear, so ask which way a number is meant.',
        'Electric drill: a small, fast motor and a set of gears turn the drill slowly and strongly.',
        'Clock with hands: gears make the minute hand turn 12 times while the hour hand turns once.',
        'Wind turbine: many have gears that do the opposite. The heavy blades turn slowly, and the gears turn the generator fast.',
      ],
      id: [
        'Sepeda: rantai juga meneruskan gigi satu per satu. Roda gigi penggerak ada di pedal, yang digerakkan ada di roda belakang. Pesepeda sering membagi dengan cara terbalik, depan ÷ belakang. Jadi, tanyakan dulu cara mana yang dimaksud.',
        'Bor listrik: motor kecil yang cepat dan serangkaian roda gigi memutar mata bor dengan lambat dan kuat.',
        'Jam dinding berjarum: roda gigi membuat jarum menit berputar 12 kali selama jarum jam berputar satu kali.',
        'Turbin angin: banyak yang memakai roda gigi untuk tugas sebaliknya. Baling-baling yang berat berputar lambat, dan roda gigi memutar generatornya dengan cepat.',
      ],
    },
    questions: {
      en: [
        { q: 'A motor turns a gear with 20 teeth at 90 rpm. It drives a gear with 50 teeth. What is the ratio, how fast does the second gear turn, and what happens to the torque?', a: 'Ratio = 50 ÷ 20 = 2.5. The second gear turns at 90 ÷ 2.5 = 36 rpm. Its torque is 2.5 times as great as the torque of the motor, if you leave out the friction.' },
        { q: 'Somebody wants to build a machine that lifts a load with a very small motor. Is that possible with gears? What is the price?', a: 'Yes. A small driving gear and a large driven gear give a great torque. The price is time: the motor has to make many turns, so the load rises slowly.' },
        { q: 'An inventor says: “My gears give more power than the motor puts in.” Why can that not be true?', a: 'When gears make the torque greater, they make the speed smaller by the same ratio. The product of speed and torque stays the same at best. With friction it even becomes a little smaller.' },
      ],
      id: [
        { q: 'Sebuah motor memutar roda bergigi 20 dengan 90 rpm. Roda itu menggerakkan roda bergigi 50. Berapa rasionya, berapa kecepatan roda kedua, dan apa yang terjadi pada torsinya?', a: 'Rasio = 50 ÷ 20 = 2,5. Roda kedua berputar dengan 90 ÷ 2,5 = 36 rpm. Torsinya 2,5 kali torsi motor, jika gesekan diabaikan.' },
        { q: 'Seseorang ingin membuat mesin pengangkat beban dengan motor yang sangat kecil. Apakah itu mungkin dengan roda gigi? Apa ruginya?', a: 'Mungkin. Roda penggerak kecil dan roda besar yang digerakkan menghasilkan torsi besar. Ruginya adalah waktu: motor harus berputar berkali-kali, sehingga beban naik perlahan.' },
        { q: 'Seorang penemu berkata: “Roda gigi buatanku memberi daya lebih besar daripada daya yang masuk dari motor.” Mengapa itu tidak mungkin benar?', a: 'Jika roda gigi memperbesar torsi, kecepatannya berkurang dengan rasio yang sama. Hasil kali kecepatan dan torsi tidak bisa bertambah. Dengan gesekan, hasilnya malah sedikit berkurang.' },
      ],
    },
    quiz: {
      en: [
        { q: 'In the sim, set gear 1 to 16 teeth, gear 2 to 24 teeth and gear 3 to 40 teeth. Lift a load of 5 kg to the top. How many times has gear 1 turned?', options: [
          { text: '2.00 times', why: 'That is gear 3. It always turns 2 times until the load is at the top.' },
          { text: '5.00 times', why: 'The ratio is 40 ÷ 16 = 2.5, and gear 3 turns 2 times: 2 × 2.5 = 5.', right: true },
          { text: '3.33 times', why: 'That is gear 2. Look at the first column of the table.' },
          { text: '0.80 times', why: 'Here the ratio is used upside down. The small gear 1 has to turn more often than gear 3, not less.' },
        ] },
        { q: 'Five gears stand in a row, and each one touches the next. The first gear turns clockwise. Which way does the fifth gear turn?', options: [
          { text: 'Clockwise', why: 'The direction changes at every contact. Gears 1, 3 and 5 turn the same way.', right: true },
          { text: 'Counter-clockwise', why: 'That is true for gears 2 and 4. Go along the row one by one.' },
          { text: 'It cannot turn. So many gears block each other.', why: 'In a row every gear can turn. They only block each other when, for example, three gears all touch one another in a ring.' },
        ] },
        { q: 'Bayu cycles up a steep hill. The gear at his pedals has 42 teeth. Which gear on the rear wheel makes pedalling easiest?', options: [
          { text: 'The one with 21 teeth', why: 'The ratio is 21 ÷ 42 = 0.5. There is a gear with a larger ratio.' },
          { text: 'The one with 14 teeth', why: 'With it the wheel turns 3 times for each turn of the pedals. That is fast, but it needs the hardest push.' },
          { text: 'The one with 32 teeth', why: 'It has the largest ratio, 32 ÷ 42. The wheel gets the greatest torque for the same push, but it turns fewer times.', right: true },
        ] },
        { q: 'You swap the middle one of three gears for a gear with twice as many teeth. The first and the last gear stay. What changes?', options: [
          { text: 'The last gear turns half as fast.', why: 'The middle gear hands on as many teeth as before, so the last gear keeps its speed.' },
          { text: 'The motor can lift twice as much.', why: 'The ratio depends only on the first and the last gear. It has not changed.' },
          { text: 'The last gear turns the other way.', why: 'There are still two contacts, so the direction changes twice, as before.' },
          { text: 'Only the middle gear itself turns more slowly.', why: 'It has more teeth, so it needs longer for one turn. The other two gears turn as before.', right: true },
        ] },
      ],
      id: [
        { q: 'Di simulasi, atur roda gigi 1 menjadi 16 gigi, roda gigi 2 menjadi 24 gigi, dan roda gigi 3 menjadi 40 gigi. Angkat beban 5 kg sampai ke atas. Berapa kali roda gigi 1 berputar?', options: [
          { text: '2,00 kali', why: 'Itu roda gigi 3. Roda itu selalu berputar 2 kali sampai beban berada di atas.' },
          { text: '5,00 kali', why: 'Rasionya 40 ÷ 16 = 2,5, dan roda gigi 3 berputar 2 kali: 2 × 2,5 = 5.', right: true },
          { text: '3,33 kali', why: 'Itu roda gigi 2. Lihat kolom pertama di tabel.' },
          { text: '0,80 kali', why: 'Di sini rasionya dipakai terbalik. Roda gigi 1 yang kecil harus berputar lebih banyak daripada roda gigi 3, bukan lebih sedikit.' },
        ] },
        { q: 'Lima roda gigi berjajar, dan setiap roda menyentuh roda berikutnya. Roda pertama berputar searah jarum jam. Ke arah mana roda kelima berputar?', options: [
          { text: 'Searah jarum jam', why: 'Arahnya berbalik di setiap persentuhan. Roda 1, 3, dan 5 berputar searah.', right: true },
          { text: 'Berlawanan arah jarum jam', why: 'Itu benar untuk roda 2 dan 4. Telusuri barisannya satu per satu.' },
          { text: 'Tidak bisa berputar. Roda gigi sebanyak itu saling menahan.', why: 'Dalam satu barisan semua roda gigi bisa berputar. Roda gigi baru saling menahan jika, misalnya, tiga roda saling bersentuhan membentuk lingkaran.' },
        ] },
        { q: 'Bayu bersepeda di tanjakan curam. Roda gigi di pedalnya bergigi 42. Roda gigi belakang mana yang membuat kayuhannya paling ringan?', options: [
          { text: 'Yang bergigi 21', why: 'Rasionya 21 ÷ 42 = 0,5. Ada roda gigi dengan rasio yang lebih besar.' },
          { text: 'Yang bergigi 14', why: 'Dengan roda ini, roda belakang berputar 3 kali untuk setiap putaran pedal. Memang cepat, tetapi kayuhannya paling berat.' },
          { text: 'Yang bergigi 32', why: 'Rasionya paling besar, 32 ÷ 42. Dengan kayuhan yang sama, roda belakang mendapat torsi paling besar, tetapi berputar lebih sedikit.', right: true },
        ] },
        { q: 'Kamu mengganti roda tengah dari tiga roda gigi dengan roda yang giginya dua kali lebih banyak. Roda pertama dan terakhir tetap. Apa yang berubah?', options: [
          { text: 'Kecepatan roda terakhir menjadi setengahnya.', why: 'Roda tengah meneruskan gigi sebanyak sebelumnya, jadi kecepatan roda terakhir tetap.' },
          { text: 'Motor bisa mengangkat beban dua kali lipat.', why: 'Rasio hanya bergantung pada roda pertama dan terakhir. Rasionya tidak berubah.' },
          { text: 'Roda terakhir berputar ke arah sebaliknya.', why: 'Persentuhannya tetap dua, jadi arahnya berbalik dua kali seperti sebelumnya.' },
          { text: 'Hanya roda tengah itu sendiri yang berputar lebih lambat.', why: 'Giginya lebih banyak, jadi satu putaran perlu waktu lebih lama. Dua roda lainnya berputar seperti sebelumnya.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students can use numbers from their table to explain what a machine gains and what it pays when the last gear has more teeth, and they can work out a gear ratio.',
        time: 'One lesson of 40 minutes: 5 to predict, 25 for the lab, 10 to talk. In class 6 (35 minutes) leave out step 5. The tasks and the quiz fit into a second lesson or homework.',
        before: [
          'Ask where the students have seen gears: a bicycle, a clock, a drill, a mixer. If you can, bring one along.',
          'Let everybody write down the prediction with a number (“… times as many turns”) before the motor starts.',
          'Leave “Show ratio, speed and torque” switched off until step 5. It shows what the students should find out.',
        ],
        during: [
          'A load that is too heavy does not move at all. Students can choose another load at once; they do not need to press Start again.',
          'Finding the heaviest load is quicker in big steps: try 10 kg, then 5, then between them. A faster motor saves time and changes neither the turns nor the load.',
          'After row 2 ask: “What do you expect for 36 teeth?”',
        ],
        after: [
          'Write the rule together: ratio = teeth of the driven gear ÷ teeth of the driving gear. The turns and the heaviest load both grow with this ratio.',
          'Compare with a lever or a ramp: less force, longer way.',
          'Tell the class that cyclists often divide front by rear. Both ways are correct if you say which one you use. This page always divides driven by driving.',
        ],
        answers: [
          'Prediction: 3 times as many turns, and a load 3 times as heavy.',
          'Step 1, gears 12‑24‑12: 2.00 turns, 4 kg. Step 2, 12‑24‑24: 4.00 turns, 8 kg; 12‑24‑36: 6.00 turns, 12 kg; 12‑24‑48: 8.00 turns, 16 kg. Step 3, 12‑48‑36: 6.00 turns, 12 kg, the same as with 24 teeth on gear 2.',
          'Step 4: the ratios are 1, 2, 3, 4 and 3. Turns = 2 × ratio, because gear 3 turns 2 times. Heaviest load = 4 kg × ratio. (By calculation the limit is 4.08 kg × ratio; the slider has whole kilograms.)',
          'Task 1: gear 1 clockwise, gear 2 counter-clockwise, gear 3 clockwise. No size of gear 2 changes that.',
          'Task 2: the motor lifts 1 kg with 0.50 turns. 2 kg is too heavy.',
          'Task 3: the ratio must be a little more than 4.9. Good answers are 8 and 40 teeth, 10 and 50, or 12 and 60: 10.00 turns. The best pair is 11 and 54 teeth: 9.82 turns. Gear 2 makes no difference.',
        ],
        listen: '“The bigger gear is stronger.” Let the student put the big gear on the motor (task 2) and describe what happens. Also listen for students who think that the middle gear changes the result.',
        oneDevice: 'Show the sim on the projector. For each gear 3 the class votes for a load that the motor can just lift, one student tries it, another writes the table on the board. At the end let three volunteers be the gears: they stand in a row and show with their arms which way each one turns.',
      },
      id: {
        goal: 'Siswa dapat memakai angka dari tabelnya untuk menjelaskan apa untung dan ruginya jika roda gigi terakhir mempunyai lebih banyak gigi, dan dapat menghitung rasio roda gigi.',
        time: 'Satu jam pelajaran SMP, 40 menit: 5 untuk prediksi, 25 untuk lab, 10 untuk diskusi. Di kelas 6 (35 menit), langkah 5 dapat dilewati. Tugas dan kuis cocok untuk jam pelajaran berikutnya atau pekerjaan rumah.',
        before: [
          'Tanyakan di mana siswa pernah melihat roda gigi: sepeda, jam, bor, mixer. Jika ada, bawalah satu contoh.',
          'Minta semua siswa menulis prediksi dengan angka (“putarannya … kali lipat”) sebelum motor dinyalakan.',
          'Jangan centang “Tampilkan rasio, kecepatan, dan torsi” sebelum langkah 5. Di sana terlihat apa yang seharusnya ditemukan siswa sendiri.',
        ],
        during: [
          'Beban yang terlalu berat tidak bergerak sama sekali. Siswa bisa langsung memilih beban lain; tidak perlu menekan Mulai lagi.',
          'Beban terberat lebih cepat ditemukan dengan langkah besar: coba 10 kg, lalu 5 kg, lalu di antaranya. Motor yang lebih cepat menghemat waktu dan tidak mengubah jumlah putaran maupun beban.',
          'Setelah baris 2 tanyakan: “Berapa perkiraanmu untuk 36 gigi?”',
        ],
        after: [
          'Rumuskan aturannya bersama-sama: rasio = jumlah gigi roda yang digerakkan ÷ jumlah gigi roda penggerak. Jumlah putaran dan beban terberat sama-sama mengikuti rasio ini.',
          'Bandingkan dengan tuas atau bidang miring: gaya lebih kecil, jarak lebih panjang.',
          'Beri tahu kelas bahwa pesepeda sering membagi depan dengan belakang. Kedua cara benar asalkan disebutkan cara mana yang dipakai. Halaman ini selalu membagi yang digerakkan dengan penggerak.',
        ],
        answers: [
          'Prediksi: putarannya 3 kali lipat, dan bebannya juga 3 kali lipat.',
          'Langkah 1, roda 12‑24‑12: 2,00 putaran, 4 kg. Langkah 2, 12‑24‑24: 4,00 putaran, 8 kg; 12‑24‑36: 6,00 putaran, 12 kg; 12‑24‑48: 8,00 putaran, 16 kg. Langkah 3, 12‑48‑36: 6,00 putaran, 12 kg, sama seperti dengan roda gigi 2 bergigi 24.',
          'Langkah 4: rasionya 1, 2, 3, 4, dan 3. Putaran = 2 × rasio, karena roda gigi 3 berputar 2 kali. Beban terberat = 4 kg × rasio. (Menurut perhitungan batasnya 4,08 kg × rasio; penggeser beban hanya memakai kilogram bulat.)',
          'Tugas 1: roda gigi 1 searah jarum jam, roda gigi 2 berlawanan, roda gigi 3 searah. Ukuran roda gigi 2 tidak mengubahnya.',
          'Tugas 2: motor mengangkat 1 kg dengan 0,50 putaran. 2 kg terlalu berat.',
          'Tugas 3: rasionya harus sedikit lebih dari 4,9. Jawaban yang baik: 8 dan 40 gigi, 10 dan 50, atau 12 dan 60: 10,00 putaran. Pasangan terbaik adalah 11 dan 54 gigi: 9,82 putaran. Roda gigi 2 tidak berpengaruh.',
        ],
        listen: '“Roda gigi yang lebih besar lebih kuat.” Minta siswa itu memasang roda besar pada motor (tugas 2) dan menjelaskan apa yang terjadi. Perhatikan juga siswa yang mengira roda tengah mengubah hasilnya.',
        oneDevice: 'Tampilkan simulasi di proyektor. Untuk setiap roda gigi 3, kelas memilih beban yang menurut mereka masih bisa diangkat motor; satu siswa mencobanya, siswa lain menulis tabel di papan tulis. Di akhir, tiga sukarelawan menjadi roda gigi: mereka berdiri berjajar dan menunjukkan dengan lengan ke arah mana masing-masing berputar.',
      },
    },
  },
};
