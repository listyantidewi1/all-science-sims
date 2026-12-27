// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: ['Use signs to describe motion.', 'Compare total momentum and kinetic energy.', 'Test predictions by changing restitution.'],
    id: ['Gunakan tanda untuk menyatakan arah gerak.', 'Bandingkan momentum total dan energi kinetik.', 'Uji prediksi dengan mengubah restitusi.'],
  },
  tryThis: {
    en: [
      'Use two 1 kg balls at +4 and −2 m/s. For e = 1, which way will each move after contact?',
      'Change only e to 0. What happens to the velocities and kinetic energy?',
      'Try e = 0.5 with the same initial values. Is the final kinetic energy halfway between the first two results?',
    ],
    id: [
      'Gunakan dua bola 1 kg dengan kecepatan +4 dan −2 m/s. Untuk e = 1, ke mana masing-masing bergerak setelah kontak?',
      'Ubah hanya e menjadi 0. Bagaimana kecepatan dan energi kinetiknya?',
      'Coba e = 0,5 dengan keadaan awal yang sama. Apakah energi kinetik akhir tepat di tengah kedua hasil tadi?',
    ],
  },
  learn: {
    background: {
      en: [
        'When two balls collide, each pushes on the other with a force of exactly the same size in the opposite direction, for exactly the same length of time (Newton\'s third law). So whatever momentum one ball loses, the other gains, and the total momentum p = m₁v₁ + m₂v₂ is the same before and after. This holds for every collision, gentle or violent, as long as no outside force acts along the track. In the sim the track is frictionless, so total momentum, shown in the readout, never changes during a collision.',
        'Kinetic energy is different. During the collision the balls deform, and some of their kinetic energy can end up as heat, sound and permanent dents. The coefficient of restitution e describes how much bounce survives: the speed at which the balls separate equals e times the speed at which they approached, v₂\' − v₁\' = e(v₁ − v₂). With e = 1 the collision is elastic and kinetic energy is conserved; with e = 0 the balls stick together and move off as one, which loses the most kinetic energy possible while still conserving momentum. Values in between describe real balls.',
        'Combining the momentum equation with the restitution rule gives the final velocities the sim uses: v₁\' = (m₁v₁ + m₂v₂ − m₂e(v₁ − v₂))/(m₁ + m₂) and v₂\' = (m₁v₁ + m₂v₂ + m₁e(v₁ − v₂))/(m₁ + m₂). Three special cases are worth knowing by heart. Equal masses colliding elastically simply swap velocities. A heavy ball hitting a light ball at rest keeps going and sends the light ball off at almost twice the heavy ball\'s speed. A light ball hitting a heavy ball at rest bounces back with almost its original speed while the heavy ball barely moves.',
        'The track has no walls. A starts left of B. Contact occurs at 50% only when A approaches B. The model treats impact as instantaneous and ignores spin and drag. A decrease in kinetic energy may represent deformation, heating or sound.',
      ],
      id: [
        'Ketika dua bola bertumbukan, masing-masing mendorong yang lain dengan gaya yang sama besar dan berlawanan arah, selama waktu yang tepat sama (hukum ketiga Newton). Karena itu, momentum yang hilang dari satu bola diterima oleh bola lainnya, dan momentum total p = m₁v₁ + m₂v₂ sama sebelum dan sesudah tumbukan. Ini berlaku untuk setiap tumbukan, lembut maupun keras, selama tidak ada gaya luar yang bekerja searah lintasan. Di simulasi lintasannya tanpa gesekan, sehingga momentum total yang ditampilkan tidak pernah berubah saat tumbukan.',
        'Energi kinetik berbeda. Selama tumbukan bola berubah bentuk, dan sebagian energi kinetiknya bisa berakhir sebagai kalor, bunyi, dan penyok permanen. Koefisien restitusi e menggambarkan seberapa banyak pantulan yang tersisa: laju kedua bola saling menjauh sama dengan e kali laju saat mendekat, v₂\' − v₁\' = e(v₁ − v₂). Dengan e = 1 tumbukan bersifat elastis dan energi kinetik kekal; dengan e = 0 kedua bola menempel dan bergerak bersama, yang membuang energi kinetik paling banyak sambil tetap menjaga momentum. Nilai di antaranya menggambarkan bola sungguhan.',
        'Menggabungkan persamaan momentum dengan aturan restitusi menghasilkan kecepatan akhir yang dipakai simulasi: v₁\' = (m₁v₁ + m₂v₂ − m₂e(v₁ − v₂))/(m₁ + m₂) dan v₂\' = (m₁v₁ + m₂v₂ + m₁e(v₁ − v₂))/(m₁ + m₂). Tiga kasus khusus layak dihafal. Dua massa sama yang bertumbukan elastis hanya bertukar kecepatan. Bola berat yang menabrak bola ringan diam terus melaju dan melontarkan bola ringan dengan laju hampir dua kali laju bola berat. Bola ringan yang menabrak bola berat diam memantul kembali dengan laju hampir sama seperti semula, sementara bola berat hampir tidak bergerak.',
        'Lintasan tanpa dinding. A mulai di kiri B. Kontak terjadi pada 50% hanya jika A mendekati B. Model menganggap tumbukan terjadi seketika dan mengabaikan putaran serta hambatan udara. Penurunan energi kinetik bisa berkaitan dengan perubahan bentuk, pemanasan, atau bunyi.',
      ],
    },
    figure: {
      caption: {
        en: 'During contact the two balls feel equal and opposite forces for the same time, so momentum lost by one is gained by the other and the total is unchanged. Kinetic energy is only conserved when e = 1; otherwise part of it becomes heat.',
        id: 'Selama bersentuhan kedua bola merasakan gaya sama besar dan berlawanan arah dalam waktu yang sama, sehingga momentum yang hilang dari satu bola diterima bola lainnya dan totalnya tetap. Energi kinetik hanya kekal jika e = 1; selain itu sebagian menjadi kalor.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Before, during and after a collision', 'Sebelum, saat, dan sesudah tumbukan')}">
  <style>text{font:12px system-ui,sans-serif;fill:currentColor}.m{fill:none;stroke:currentColor;stroke-width:1.2;opacity:.45}.v{stroke-width:2.4;fill:none}.s{font-size:10px;opacity:.8}</style>
  <text x="14" y="22" class="s">${L('before', 'sebelum')}</text>
  <line x1="14" y1="62" x2="226" y2="62" class="m"/>
  <circle cx="70" cy="47" r="14" fill="#3b82f6"/>
  <text x="62" y="51" class="s" fill="#fff" style="fill:#fff">m₁</text>
  <line x1="86" y1="47" x2="130" y2="47" class="v" stroke="#3b82f6" marker-end="url(#k)"/>
  <text x="100" y="40" fill="#3b82f6">v₁</text>
  <circle cx="175" cy="52" r="10" fill="#ef4444"/>
  <line x1="163" y1="52" x2="142" y2="52" class="v" stroke="#ef4444" marker-end="url(#k)"/>
  <text x="140" y="42" fill="#ef4444">v₂</text>
  <text x="14" y="96" class="s">${L('during', 'saat')}</text>
  <line x1="14" y1="137" x2="226" y2="137" class="m"/>
  <circle cx="106" cy="123" r="14" fill="#3b82f6"/>
  <circle cx="130" cy="127" r="10" fill="#ef4444"/>
  <line x1="92" y1="104" x2="62" y2="104" class="v" stroke="#10b981" marker-end="url(#k)"/>
  <text x="56" y="98" fill="#10b981" class="s">−F</text>
  <line x1="144" y1="104" x2="174" y2="104" class="v" stroke="#10b981" marker-end="url(#k)"/>
  <text x="172" y="98" fill="#10b981" class="s">F</text>
  <text x="60" y="152" class="s">${L('equal and opposite, same time', 'sama besar, berlawanan, waktu sama')}</text>
  <text x="14" y="172" class="s">${L('after', 'sesudah')}</text>
  <line x1="14" y1="212" x2="226" y2="212" class="m"/>
  <circle cx="62" cy="197" r="14" fill="#3b82f6"/>
  <line x1="78" y1="197" x2="96" y2="197" class="v" stroke="#3b82f6" marker-end="url(#k)"/>
  <text x="80" y="188" fill="#3b82f6">v₁'</text>
  <circle cx="172" cy="202" r="10" fill="#ef4444"/>
  <line x1="184" y1="202" x2="226" y2="202" class="v" stroke="#ef4444" marker-end="url(#k)"/>
  <text x="196" y="192" fill="#ef4444">v₂'</text>
  <line x1="244" y1="215" x2="350" y2="215" class="m"/>
  <rect x="252" y="150" width="16" height="65" fill="#10b981"/>
  <rect x="272" y="150" width="16" height="65" fill="#10b981" opacity=".55"/>
  <text x="250" y="230" class="s">p: ${L('before = after', 'sebelum = sesudah')}</text>
  <rect x="306" y="120" width="16" height="95" fill="#f59e0b"/>
  <rect x="326" y="150" width="16" height="65" fill="#f59e0b" opacity=".55"/>
  <rect x="326" y="120" width="16" height="30" fill="none" stroke="#f59e0b" stroke-dasharray="3 2"/>
  <text x="300" y="112" class="s" fill="#f59e0b" style="fill:#f59e0b">KE ${L('lost (e &lt; 1)', 'hilang (e &lt; 1)')}</text>
  <text x="296" y="140" class="s">${L('heat', 'kalor')}</text>
  <defs><marker id="k" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Total momentum is conserved in every collision because the two objects exert equal and opposite forces on each other for the same time.',
        'Kinetic energy is conserved only in an elastic collision (e = 1); in all others some of it turns into heat, sound or deformation.',
        'The coefficient of restitution e is the ratio of separation speed to approach speed, from 1 (perfectly bouncy) to 0 (stick together).',
        'Equal masses colliding elastically swap velocities; a heavy ball striking a light one at rest launches it at nearly twice the heavy ball\'s speed.',
        'A perfectly inelastic collision loses the maximum possible kinetic energy, ½(m₁m₂/(m₁ + m₂))(v₁ − v₂)², but still conserves momentum.',
      ],
      id: [
        'Momentum total kekal pada setiap tumbukan karena kedua benda saling memberi gaya yang sama besar dan berlawanan arah dalam waktu yang sama.',
        'Energi kinetik hanya kekal pada tumbukan elastis (e = 1); pada tumbukan lainnya sebagian berubah menjadi kalor, bunyi, atau perubahan bentuk.',
        'Koefisien restitusi e adalah perbandingan laju menjauh terhadap laju mendekat, dari 1 (memantul sempurna) sampai 0 (menempel).',
        'Dua massa sama yang bertumbukan elastis bertukar kecepatan; bola berat yang menabrak bola ringan diam melontarkannya dengan laju hampir dua kali laju bola berat.',
        'Tumbukan tak elastis sempurna membuang energi kinetik paling banyak, ½(m₁m₂/(m₁ + m₂))(v₁ − v₂)², tetapi tetap menjaga momentum.',
      ],
    },
    vocabulary: {
      en: [
        ['Momentum (p)', 'Mass times velocity, p = mv, in kg·m/s; it has a direction, so velocities to the left count as negative.'],
        ['Impulse', 'Force multiplied by the time it acts; it equals the change in momentum it produces.'],
        ['Elastic collision', 'A collision in which total kinetic energy is the same before and after (e = 1).'],
        ['Inelastic collision', 'A collision in which some kinetic energy is converted to other forms; the balls still conserve momentum.'],
        ['Perfectly inelastic', 'The extreme case e = 0, where the objects stick together and move with one common velocity.'],
        ['Coefficient of restitution (e)', 'Separation speed divided by approach speed; a measure of how bouncy the collision is.'],
        ['Closed system', 'A set of objects with no outside force acting on them, so their total momentum cannot change.'],
      ],
      id: [
        ['Momentum (p)', 'Massa kali kecepatan, p = mv, dalam kg·m/s; momentum punya arah, sehingga kecepatan ke kiri dihitung negatif.'],
        ['Impuls', 'Gaya dikali selang waktu gaya itu bekerja; sama dengan perubahan momentum yang dihasilkannya.'],
        ['Tumbukan elastis', 'Tumbukan dengan energi kinetik total yang sama sebelum dan sesudah (e = 1).'],
        ['Tumbukan tak elastis', 'Tumbukan dengan sebagian energi kinetik berubah ke bentuk lain; momentum kedua bola tetap kekal.'],
        ['Tak elastis sempurna', 'Kasus ekstrem e = 0, ketika kedua benda menempel dan bergerak dengan satu kecepatan bersama.'],
        ['Koefisien restitusi (e)', 'Laju menjauh dibagi laju mendekat; ukuran seberapa memantul sebuah tumbukan.'],
        ['Sistem tertutup', 'Sekumpulan benda tanpa gaya luar yang bekerja padanya, sehingga momentum totalnya tidak dapat berubah.'],
      ],
    },
    misconceptions: {
      en: [
        ['If kinetic energy is lost, momentum must be lost too.', 'No. Momentum is conserved in every collision, even a perfectly sticky one. Kinetic energy can change into heat, but there is no "heat" form of momentum for it to turn into.'],
        ['The heavier ball exerts a bigger force on the lighter one.', 'The forces are exactly equal (Newton\'s third law). The lighter ball changes velocity more because the same force produces a bigger acceleration on a smaller mass.'],
        ['In an elastic collision the balls do not deform.', 'They do compress briefly, storing energy like a spring, then give it all back. Elastic means the energy is returned, not that nothing happened.'],
        ['When the balls stick together, all the kinetic energy disappears.', 'Only if total momentum was zero to start with. Otherwise the pair keeps moving, and the kinetic energy of that shared motion remains.'],
      ],
      id: [
        ['Jika energi kinetik hilang, momentum pasti ikut hilang.', 'Tidak. Momentum kekal pada setiap tumbukan, bahkan yang menempel sempurna. Energi kinetik bisa berubah menjadi kalor, tetapi tidak ada bentuk "kalor" bagi momentum.'],
        ['Bola yang lebih berat memberi gaya lebih besar pada bola yang ringan.', 'Gayanya tepat sama besar (hukum ketiga Newton). Bola ringan berubah kecepatan lebih banyak karena gaya yang sama menghasilkan percepatan lebih besar pada massa yang lebih kecil.'],
        ['Pada tumbukan elastis bola tidak berubah bentuk.', 'Bola tetap tertekan sesaat, menyimpan energi seperti pegas, lalu mengembalikannya seluruhnya. Elastis berarti energinya dikembalikan, bukan berarti tidak terjadi apa-apa.'],
        ['Ketika kedua bola menempel, seluruh energi kinetik hilang.', 'Hanya jika momentum totalnya nol sejak awal. Jika tidak, pasangan bola terus bergerak, dan energi kinetik gerak bersama itu tetap ada.'],
      ],
    },
    realWorld: {
      en: [
        'Car crumple zones are deliberately inelastic: by deforming they convert kinetic energy into heat and stretch out the collision time, which lowers the force on the passengers.',
        'Newton\'s cradle shows equal-mass elastic collisions: each ball stops dead and passes its velocity to the next one.',
        'A golf club head is far heavier than the ball, so the ball leaves at nearly twice the club head speed; the rules even cap the club\'s coefficient of restitution.',
        'Billiard and bowling balls are made to have e close to 1 so that momentum and energy transfer predictably from ball to ball.',
      ],
      id: [
        'Zona remuk pada mobil sengaja dibuat tak elastis: dengan berubah bentuk, zona itu mengubah energi kinetik menjadi kalor dan memperpanjang waktu tumbukan, sehingga gaya pada penumpang berkurang.',
        'Ayunan Newton memperlihatkan tumbukan elastis antarmassa sama: tiap bola berhenti seketika dan meneruskan kecepatannya ke bola berikutnya.',
        'Kepala stik golf jauh lebih berat daripada bolanya, sehingga bola melesat dengan laju hampir dua kali laju kepala stik; aturan permainan bahkan membatasi koefisien restitusi stik.',
        'Bola biliar dan bola boling dibuat dengan e mendekati 1 agar perpindahan momentum dan energi dari bola ke bola dapat diprediksi.',
      ],
    },
    questions: {
      en: [
        { q: 'A 2 kg ball moving at 3 m/s hits a 1 kg ball at rest and they stick together (e = 0). What is their common final velocity, and how much kinetic energy is lost?', a: 'Momentum: 2 × 3 + 0 = 6 kg·m/s, shared by 3 kg, so v = 2 m/s. KE before = ½ × 2 × 9 = 9 J; after = ½ × 3 × 4 = 6 J. So 3 J (one third) becomes heat and deformation.' },
        { q: 'Two 1 kg balls approach each other at 4 m/s and −2 m/s and collide elastically. What are the velocities afterwards?', a: 'Equal masses in an elastic collision swap velocities: the first ends at −2 m/s and the second at 4 m/s. Check: momentum 2 kg·m/s before and after; KE 10 J before and after.' },
        { q: 'A light ball hits a very heavy stationary ball elastically. Why does it come back with almost the same speed, and where did its momentum go?', a: 'The heavy ball hardly moves, so to keep the separation speed equal to the approach speed (e = 1) the light ball must reverse at nearly the same speed. Its momentum changed by almost 2mv; the heavy ball absorbed that momentum, but because its mass is huge its velocity change is tiny and so is its kinetic energy.' },
      ],
      id: [
        { q: 'Bola 2 kg yang bergerak 3 m/s menabrak bola 1 kg yang diam dan keduanya menempel (e = 0). Berapa kecepatan akhir bersama mereka, dan berapa energi kinetik yang hilang?', a: 'Momentum: 2 × 3 + 0 = 6 kg·m/s, dibagi oleh 3 kg, sehingga v = 2 m/s. KE sebelum = ½ × 2 × 9 = 9 J; sesudah = ½ × 3 × 4 = 6 J. Jadi 3 J (sepertiga) menjadi kalor dan perubahan bentuk.' },
        { q: 'Dua bola 1 kg saling mendekat dengan kecepatan 4 m/s dan −2 m/s lalu bertumbukan elastis. Berapa kecepatan masing-masing sesudahnya?', a: 'Massa sama pada tumbukan elastis bertukar kecepatan: bola pertama berakhir pada −2 m/s dan bola kedua 4 m/s. Periksa: momentum 2 kg·m/s sebelum dan sesudah; KE 10 J sebelum dan sesudah.' },
        { q: 'Bola ringan menabrak bola sangat berat yang diam secara elastis. Mengapa bola ringan kembali dengan laju hampir sama, dan ke mana momentumnya?', a: 'Bola berat hampir tidak bergerak, sehingga agar laju menjauh sama dengan laju mendekat (e = 1) bola ringan harus berbalik dengan laju hampir sama. Momentumnya berubah hampir 2mv; bola berat menyerap momentum itu, tetapi karena massanya sangat besar perubahan kecepatannya sangat kecil, begitu pula energi kinetiknya.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Use your e = 0 row for two 1 kg balls starting at +4 and −2 m/s. What is the final velocity of B?', options: [
          { text: '0 m/s', why: 'Zero restitution means zero relative speed. The pair can still move.' },
          { text: '+1 m/s', why: 'Right. The total momentum is +2 kg·m/s and the combined mass is 2 kg.', right: true },
          { text: '+3 m/s', why: 'That averages the speeds and ignores the negative direction.' },
        ] },
        { q: 'A 3 kg cart moving at 4 m/s couples to a stationary 1 kg cart. How fast do they move together?', options: [
          { text: '2 m/s', why: 'An ordinary average gives equal weight to unequal masses.' },
          { text: '4 m/s', why: 'At this speed the combined carts would have more momentum than they started with.' },
          { text: '3 m/s', why: 'Right. Divide the initial 12 kg·m/s by the combined 4 kg.', right: true },
        ] },
        { q: 'A is left of B. A moves right at 2 m/s and B moves right at 5 m/s. What happens on an open track?', options: [
          { text: 'Their separation grows.', why: 'Right. B pulls away by 3 m each second.', right: true },
          { text: 'They collide and swap velocities.', why: 'They must meet before either velocity can change.' },
          { text: 'It depends on restitution.', why: 'Restitution only matters at contact.' },
        ] },
      ],
      id: [
        { q: 'Gunakan baris e = 0 untuk dua bola bermassa 1 kg dengan kecepatan awal +4 dan −2 m/s. Berapa kecepatan akhir B?', options: [
          { text: '0 m/s', why: 'Restitusi nol berarti kelajuan relatif nol. Kedua bola masih bisa bergerak bersama.' },
          { text: '+1 m/s', why: 'Benar. Momentum total +2 kg·m/s dan massa gabungan 2 kg.', right: true },
          { text: '+3 m/s', why: 'Kamu merata-ratakan kelajuan sehingga mengabaikan arah negatif.' },
        ] },
        { q: 'Troli 3 kg melaju 4 m/s lalu mengait pada troli 1 kg yang diam. Berapa kelajuan keduanya setelah menyatu?', options: [
          { text: '2 m/s', why: 'Rata-rata biasa memberi bobot sama meski massa kedua troli berbeda.' },
          { text: '4 m/s', why: 'Dengan kelajuan ini, momentum gabungan akan melebihi momentum awal.' },
          { text: '3 m/s', why: 'Benar. Bagi momentum awal 12 kg·m/s dengan massa gabungan 4 kg.', right: true },
        ] },
        { q: 'A di kiri B. A bergerak ke kanan 2 m/s dan B ke kanan 5 m/s. Apa yang terjadi di lintasan tanpa dinding?', options: [
          { text: 'Jarak keduanya bertambah.', why: 'Benar. Setiap detik B menjauh 3 m dari A.', right: true },
          { text: 'Keduanya bertumbukan dan bertukar kecepatan.', why: 'Kedua bola harus bertemu dahulu agar kecepatannya berubah.' },
          { text: 'Tergantung restitusi.', why: 'Restitusi baru berperan saat kontak.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Use signed velocities to distinguish momentum from kinetic energy.',
        time: '15–20 minutes',
        before: 'Ask pairs to draw both arrows before and after their predicted impact.',
        during: 'Change only e. Stop just before and after 50%. Ask pupils to read both velocities with signs.',
        after: 'Ask where energy could go in a dented cart. Discuss what changes if a wall pushes back.',
        answers: [
          'With equal masses at e = 1, A ends at −2 m/s and B at +4 m/s. Momentum is +2 kg·m/s and kinetic energy is 10 J.',
          'At e = 0 both end at +1 m/s. Kinetic energy falls to 1 J. Momentum stays at +2 kg·m/s.',
          'At e = 0.5 the velocities are −0.5 and +2.5 m/s. Kinetic energy is 3.25 J.',
        ],
        listen: 'Sticking means stopping. Ask what velocity gives 2 kg of combined mass a momentum of +2 kg·m/s.',
        oneDevice: 'Project the paused track. Have different groups calculate momentum and energy from the same row, then compare.',
      },
      id: {
        goal: 'Gunakan tanda kecepatan untuk membedakan momentum dari energi kinetik.',
        time: '15–20 menit',
        before: 'Minta pasangan siswa menggambar kedua panah sebelum tumbukan dan perkiraan sesudahnya.',
        during: 'Ubah hanya e. Jeda tepat sebelum dan sesudah 50%. Minta siswa membaca kedua kecepatan beserta tandanya.',
        after: 'Bahas perubahan energi pada troli yang penyok. Apa yang berubah jika ada dorongan dari dinding?',
        answers: [
          'Untuk massa sama dan e = 1, kecepatan akhir A −2 m/s dan B +4 m/s. Momentum +2 kg·m/s dan energi kinetik 10 J.',
          'Saat e = 0 keduanya bergerak +1 m/s. Energi kinetik turun menjadi 1 J. Momentum tetap +2 kg·m/s.',
          'Saat e = 0,5 kecepatannya −0,5 dan +2,5 m/s. Energi kinetik 3,25 J.',
        ],
        listen: 'Menempel berarti berhenti. Tanyakan kecepatan yang menghasilkan momentum +2 kg·m/s untuk massa gabungan 2 kg.',
        oneDevice: 'Tampilkan lintasan yang dijeda. Minta kelompok berbeda menghitung momentum dan energi dari baris yang sama lalu bandingkan.',
      },
    },
  },
};
