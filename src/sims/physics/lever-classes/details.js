// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Identify the fulcrum, load and effort of a lever and classify it as class 1, 2 or 3 from their order along the bar.',
      'Use the balance rule effort × effort arm = load × load arm to work out the effort needed to lift a load.',
      'Explain why the forearm is a class 3 lever and why the biceps must pull with more force than the weight it holds.',
    ],
    id: [
      'Mengenali titik tumpu, beban dan kuasa pada tuas, serta menggolongkannya menjadi tuas kelas 1, 2 atau 3 dari urutannya di sepanjang batang.',
      'Menggunakan aturan kesetimbangan kuasa × lengan kuasa = beban × lengan beban untuk menghitung kuasa yang diperlukan.',
      'Menjelaskan mengapa lengan bawah adalah tuas kelas 3 dan mengapa otot bisep harus menarik lebih kuat daripada berat benda yang dipegang.',
    ],
  },
  tryThis: {
    en: [
      'Use the crowbar with a load of 500 N. What is the smallest effort that can lift it, and where do you have to push?',
      'Try the wheelbarrow with the handles at every distance the slider allows. Do you ever need more than the load itself?',
      'Use the forearm with 50 N. What effort is needed if the muscle pulls 5 cm from the elbow instead of 4 cm? What becomes larger in return?',
    ],
    id: [
      'Gunakan linggis dengan beban 500 N. Berapa kuasa terkecil yang bisa mengangkatnya, dan di mana kamu harus mendorong?',
      'Coba gerobak dorong dengan pegangan pada setiap jarak yang tersedia. Apakah kamu pernah memerlukan kuasa lebih besar daripada bebannya?',
      'Gunakan lengan bawah dengan 50 N. Berapa kuasa yang diperlukan jika otot menarik 5 cm dari siku, bukan 4 cm? Apa yang menjadi lebih besar sebagai gantinya?',
    ],
  },

  learn: {
    background: {
      en: [
        'A lever is a stiff bar that turns about a fixed point called the fulcrum. Two forces act on it: the load (the weight you want to move) and the effort (the push or pull you supply). The distance from the fulcrum to where the load acts is the load arm, and the distance from the fulcrum to where the effort acts is the effort arm. A lever is balanced, and starts to lift, when effort × effort arm = load × load arm. Each side of this equation is a turning effect, or moment, measured in newton-metres (N·m).',
        'Levers are grouped into three classes by the order of fulcrum, load and effort along the bar. In a class 1 lever (crowbar, seesaw, scissors) the fulcrum sits between load and effort. In a class 2 lever (wheelbarrow, bottle opener, nutcracker) the load sits between fulcrum and effort, so the effort arm is always longer than the load arm and the lever always multiplies force. In a class 3 lever (tweezers, fishing rod, broom) the effort sits between fulcrum and load, so the effort arm is always shorter and you must push harder than the load weighs, but in return the load end moves further and faster.',
        'The mechanical advantage (MA) of a lever is effort arm ÷ load arm, which is the same as load ÷ effort needed. An MA of 4 means a 400 N rock can be moved with a 100 N push. There is no free lunch: the effort point must move four times further than the load, so the work done (force × distance) is the same at both ends.',
        'Your own body is full of class 3 levers. When you hold a ball in your hand with your elbow bent, the elbow is the fulcrum, the ball is the load about 35 cm away, and the biceps pulls up on the forearm bone only about 4 cm from the elbow. The MA is roughly 4 ÷ 35 ≈ 0.11, so the biceps must pull with about nine times the weight of the ball. That is why muscles are thick and strong, and why holding even a light object at arm\'s length soon gets tiring. The sim leaves out the weight of the bar and of the forearm itself, which would add to the effort.',
      ],
      id: [
        'Tuas adalah batang kaku yang berputar pada satu titik tetap yang disebut titik tumpu. Dua gaya bekerja padanya: beban (berat yang ingin dipindahkan) dan kuasa (dorongan atau tarikan yang kamu berikan). Jarak dari titik tumpu ke tempat beban bekerja disebut lengan beban, dan jarak dari titik tumpu ke tempat kuasa bekerja disebut lengan kuasa. Tuas setimbang, dan mulai mengangkat, ketika kuasa × lengan kuasa = beban × lengan beban. Tiap ruas persamaan ini adalah efek putar, atau momen gaya, dengan satuan newton-meter (N·m).',
        'Tuas dikelompokkan menjadi tiga kelas menurut urutan titik tumpu, beban dan kuasa di sepanjang batang. Pada tuas kelas 1 (linggis, jungkat-jungkit, gunting) titik tumpu berada di antara beban dan kuasa. Pada tuas kelas 2 (gerobak dorong, pembuka botol, pemecah kenari) beban berada di antara titik tumpu dan kuasa, sehingga lengan kuasa selalu lebih panjang daripada lengan beban dan tuas selalu melipatgandakan gaya. Pada tuas kelas 3 (pinset, joran, sapu) kuasa berada di antara titik tumpu dan beban, sehingga lengan kuasa selalu lebih pendek dan kamu harus mendorong lebih kuat daripada berat beban, tetapi sebagai gantinya ujung beban bergerak lebih jauh dan lebih cepat.',
        'Keuntungan mekanis (KM) sebuah tuas adalah lengan kuasa ÷ lengan beban, yang sama dengan beban ÷ kuasa yang diperlukan. KM sebesar 4 berarti batu 400 N dapat digerakkan dengan dorongan 100 N. Tidak ada yang gratis: titik kuasa harus bergerak empat kali lebih jauh daripada beban, sehingga usaha (gaya × jarak) sama di kedua ujung.',
        'Tubuhmu penuh dengan tuas kelas 3. Ketika kamu memegang bola dengan siku ditekuk, siku adalah titik tumpu, bola adalah beban yang berjarak sekitar 35 cm, dan bisep menarik tulang lengan bawah hanya sekitar 4 cm dari siku. KM-nya kira-kira 4 ÷ 35 ≈ 0,11, sehingga bisep harus menarik dengan gaya sekitar sembilan kali berat bola. Itulah sebabnya otot tebal dan kuat, dan mengapa memegang benda ringan sekalipun dengan lengan terentang cepat terasa melelahkan. Simulasi mengabaikan berat batang dan berat lengan bawah itu sendiri, yang sebenarnya menambah kuasa.',
      ],
    },
    figure: {
      caption: {
        en: 'The three lever classes differ only in which of fulcrum (F), load (L) and effort (E) sits in the middle. Bottom right: the forearm is a class 3 lever, with the biceps effort very close to the elbow fulcrum.',
        id: 'Ketiga kelas tuas hanya berbeda pada mana di antara titik tumpu (T), beban (B) dan kuasa (K) yang berada di tengah. Kanan bawah: lengan bawah adalah tuas kelas 3, dengan kuasa bisep sangat dekat dengan titik tumpu siku.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const F = L('F', 'T'), Ld = L('L', 'B'), E = L('E', 'K');
        // One lever row: bar from x1 to x2 at y, fulcrum at fx, load at lx, effort at ex (effort direction up or down).
        const lever = (y, fx, lx, ex, effDown, title) => `
  <text x="18" y="${y - 24}" class="t">${title}</text>
  <line x1="40" y1="${y}" x2="170" y2="${y}" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
  <path d="M${fx - 9} ${y + 16} L${fx} ${y + 2} L${fx + 9} ${y + 16} Z" fill="#f59e0b"/>
  <text x="${fx}" y="${y + 28}" class="l" fill="#f59e0b">${F}</text>
  <rect x="${lx - 8}" y="${y - 18}" width="16" height="14" rx="2" fill="#8b5cf6"/>
  <text x="${lx}" y="${y - 22}" class="l" fill="#8b5cf6">${Ld}</text>
  <line x1="${ex}" y1="${effDown ? y - 34 : y + 30}" x2="${ex}" y2="${effDown ? y - 6 : y + 4}" stroke="#10b981" stroke-width="2.5" marker-end="url(#ar)"/>
  <text x="${ex}" y="${effDown ? y - 38 : y + 42}" class="l" fill="#10b981">${E}</text>`;
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('The three classes of lever and the forearm as a class 3 lever', 'Tiga kelas tuas dan lengan bawah sebagai tuas kelas 3')}">
  <style>text{font:11px system-ui,sans-serif;fill:currentColor}.t{font:bold 11px system-ui,sans-serif}.l{font:bold 11px system-ui,sans-serif;text-anchor:middle}</style>
  <defs><marker id="ar" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7 z" fill="#10b981"/></marker></defs>
  ${lever(62, 95, 48, 160, true, L('Class 1: crowbar, seesaw', 'Kelas 1: linggis, jungkat-jungkit'))}
  ${lever(140, 44, 90, 160, false, L('Class 2: wheelbarrow', 'Kelas 2: gerobak dorong'))}
  ${lever(218, 44, 162, 95, false, L('Class 3: tweezers, broom', 'Kelas 3: pinset, sapu'))}
  <text x="200" y="118" class="t">${L('Forearm = class 3', 'Lengan bawah = kelas 3')}</text>
  <rect x="214" y="124" width="22" height="70" rx="6" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="225" y1="196" x2="345" y2="196" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
  <circle cx="225" cy="196" r="6" fill="#f59e0b"/>
  <text x="225" y="216" class="l" fill="#f59e0b">${L('elbow F', 'siku T')}</text>
  <path d="M222 130 C212 160 232 176 240 192" fill="none" stroke="#ef4444" stroke-width="7" stroke-linecap="round" opacity=".8"/>
  <line x1="240" y1="176" x2="240" y2="190" stroke="#10b981" stroke-width="2.5"/>
  <text x="258" y="166" class="l" fill="#10b981">${L('biceps E', 'bisep K')}</text>
  <text x="258" y="178" class="l" fill="#10b981">4 cm</text>
  <circle cx="340" cy="178" r="10" fill="#8b5cf6"/>
  <text x="332" y="216" class="l" fill="#8b5cf6">${L('load L', 'beban B')}</text>
  <text x="300" y="232" class="l">35 cm</text>
  <line x1="225" y1="226" x2="340" y2="226" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3"/>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'A lever balances when effort × effort arm = load × load arm; both sides are moments in N·m.',
        'Effort needed = load × load arm ÷ effort arm, so moving the effort further from the fulcrum reduces the force required.',
        'Mechanical advantage = effort arm ÷ load arm = load ÷ effort. MA > 1 multiplies force; MA < 1 multiplies distance and speed.',
        'Class 1: fulcrum in the middle (crowbar). Class 2: load in the middle, always MA > 1 (wheelbarrow). Class 3: effort in the middle, always MA < 1 (tweezers, forearm).',
        'Levers never give free work: a smaller effort must move through a proportionally larger distance.',
      ],
      id: [
        'Tuas setimbang ketika kuasa × lengan kuasa = beban × lengan beban; kedua ruas adalah momen gaya dalam N·m.',
        'Kuasa yang diperlukan = beban × lengan beban ÷ lengan kuasa, jadi menjauhkan kuasa dari titik tumpu memperkecil gaya yang dibutuhkan.',
        'Keuntungan mekanis = lengan kuasa ÷ lengan beban = beban ÷ kuasa. KM > 1 melipatgandakan gaya; KM < 1 melipatgandakan jarak dan kecepatan.',
        'Kelas 1: titik tumpu di tengah (linggis). Kelas 2: beban di tengah, KM selalu > 1 (gerobak dorong). Kelas 3: kuasa di tengah, KM selalu < 1 (pinset, lengan bawah).',
        'Tuas tidak pernah memberi usaha gratis: kuasa yang lebih kecil harus bergerak melalui jarak yang lebih besar secara sebanding.',
      ],
    },
    vocabulary: {
      en: [
        ['Fulcrum', 'The fixed point about which a lever turns, such as the pivot of a seesaw or the elbow joint.'],
        ['Load', 'The force the lever must overcome, usually the weight of the object being moved, in newtons (N).'],
        ['Effort', 'The force you apply to the lever, in newtons (N).'],
        ['Load arm / effort arm', 'The distance from the fulcrum to the point where the load or the effort acts, in metres.'],
        ['Moment', 'The turning effect of a force: force × distance from the fulcrum, in newton-metres (N·m).'],
        ['Mechanical advantage (MA)', 'How many times a machine multiplies your force: load ÷ effort, equal to effort arm ÷ load arm for a lever.'],
      ],
      id: [
        ['Titik tumpu', 'Titik tetap tempat tuas berputar, misalnya poros jungkat-jungkit atau sendi siku.'],
        ['Beban', 'Gaya yang harus dilawan tuas, biasanya berat benda yang dipindahkan, dalam newton (N).'],
        ['Kuasa', 'Gaya yang kamu berikan pada tuas, dalam newton (N).'],
        ['Lengan beban / lengan kuasa', 'Jarak dari titik tumpu ke titik tempat beban atau kuasa bekerja, dalam meter.'],
        ['Momen gaya', 'Efek putar sebuah gaya: gaya × jarak dari titik tumpu, dalam newton-meter (N·m).'],
        ['Keuntungan mekanis (KM)', 'Berapa kali sebuah pesawat melipatgandakan gayamu: beban ÷ kuasa, sama dengan lengan kuasa ÷ lengan beban pada tuas.'],
      ],
    },
    misconceptions: {
      en: [
        ['A lever always makes a job easier by reducing the force.', 'Only when the effort arm is longer than the load arm. Class 3 levers such as tweezers, brooms and your forearm need more force than the load, but gain speed and reach.'],
        ['A longer lever is always better.', 'What matters is the ratio of effort arm to load arm, not the total length. A long bar with the fulcrum near the effort end gives a small MA.'],
        ['Levers let you get more work out than you put in.', 'The force is multiplied, but the distance is divided by the same factor. Work in = work out (ignoring friction).'],
        ['The biceps only needs to pull as hard as the weight in your hand.', 'Because the biceps attaches so close to the elbow, it has to pull about 7 to 10 times harder than the weight it holds.'],
      ],
      id: [
        ['Tuas selalu mempermudah pekerjaan dengan memperkecil gaya.', 'Hanya jika lengan kuasa lebih panjang daripada lengan beban. Tuas kelas 3 seperti pinset, sapu dan lengan bawah justru memerlukan gaya lebih besar daripada beban, tetapi mendapat kecepatan dan jangkauan.'],
        ['Tuas yang lebih panjang selalu lebih baik.', 'Yang penting adalah perbandingan lengan kuasa terhadap lengan beban, bukan panjang totalnya. Batang panjang dengan titik tumpu dekat ujung kuasa memberi KM yang kecil.'],
        ['Tuas membuat usaha yang keluar lebih besar daripada usaha yang masuk.', 'Gaya dilipatgandakan, tetapi jarak dibagi dengan faktor yang sama. Usaha masuk = usaha keluar (jika gesekan diabaikan).'],
        ['Bisep hanya perlu menarik sekuat berat benda di tangan.', 'Karena bisep menempel sangat dekat dengan siku, bisep harus menarik sekitar 7 sampai 10 kali lebih kuat daripada berat yang dipegang.'],
      ],
    },
    realWorld: {
      en: [
        'A crowbar or claw hammer lets a builder pull out a nail that would need hundreds of newtons to pull by hand.',
        'A wheelbarrow with the load near the wheel can be lifted with about one third of the load\'s weight.',
        'Chopsticks and tweezers are class 3 levers: you lose force but gain fine control and speed at the tips.',
        'In the body, the Achilles tendon pulling on the heel is a class 2 lever that lets the calf muscle lift your whole body weight when you stand on tiptoe.',
        'A door handle is a lever: pushing near the hinge is much harder than pushing at the handle.',
      ],
      id: [
        'Linggis atau palu cakar memungkinkan tukang mencabut paku yang butuh ratusan newton jika ditarik dengan tangan.',
        'Gerobak dorong dengan beban di dekat roda dapat diangkat dengan sekitar sepertiga berat bebannya.',
        'Sumpit dan pinset adalah tuas kelas 3: gaya berkurang, tetapi kendali halus dan kecepatan di ujungnya bertambah.',
        'Di tubuh, tendon Achilles yang menarik tumit adalah tuas kelas 2 yang memungkinkan otot betis mengangkat seluruh berat tubuh saat berjinjit.',
        'Gagang pintu adalah tuas: mendorong di dekat engsel jauh lebih sulit daripada mendorong di gagang.',
      ],
    },
    questions: {
      en: [
        { q: 'A crowbar has its fulcrum 0.20 m from a 600 N rock and you push 1.00 m from the fulcrum on the other side. What effort is needed, and what is the MA?', a: 'Effort = 600 × 0.20 ÷ 1.00 = 120 N. MA = 1.00 ÷ 0.20 = 5.' },
        { q: 'On a wheelbarrow the load is 0.40 m from the wheel and the handles are 1.20 m from the wheel. Can the MA ever be less than 1? Explain using the order of fulcrum, load and effort.', a: 'No. In a class 2 lever the load is between fulcrum and effort, so the effort arm is always longer than the load arm and MA = 1.20 ÷ 0.40 = 3 here, always above 1.' },
        { q: 'You hold a 20 N bag in your hand 0.35 m from your elbow. The biceps attaches 0.04 m from the elbow. How hard must the biceps pull?', a: 'Effort = 20 × 0.35 ÷ 0.04 = 175 N, nearly nine times the weight of the bag, because the forearm is a class 3 lever with MA = 0.04 ÷ 0.35 ≈ 0.11.' },
      ],
      id: [
        { q: 'Titik tumpu sebuah linggis berjarak 0,20 m dari batu 600 N dan kamu mendorong 1,00 m dari titik tumpu di sisi lain. Berapa kuasa yang diperlukan, dan berapa KM-nya?', a: 'Kuasa = 600 × 0,20 ÷ 1,00 = 120 N. KM = 1,00 ÷ 0,20 = 5.' },
        { q: 'Pada gerobak dorong, beban berjarak 0,40 m dari roda dan pegangan 1,20 m dari roda. Apakah KM bisa kurang dari 1? Jelaskan dengan urutan titik tumpu, beban dan kuasa.', a: 'Tidak. Pada tuas kelas 2 beban berada di antara titik tumpu dan kuasa, sehingga lengan kuasa selalu lebih panjang daripada lengan beban dan KM = 1,20 ÷ 0,40 = 3 di sini, selalu di atas 1.' },
        { q: 'Kamu memegang tas 20 N di tangan, 0,35 m dari siku. Bisep menempel 0,04 m dari siku. Seberapa kuat bisep harus menarik?', a: 'Kuasa = 20 × 0,35 ÷ 0,04 = 175 N, hampir sembilan kali berat tas, karena lengan bawah adalah tuas kelas 3 dengan KM = 0,04 ÷ 0,35 ≈ 0,11.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Use the wheelbarrow with a load of 300 N and an effort arm of 120 cm. What is the smallest effort that lifts it?', options: [
          { text: '300 N', why: 'Lower the effort: the load still rises. The wheel carries part of the weight.' },
          { text: '100 N', why: 'Yes. 300 × 40 = 12 000, and 12 000 ÷ 120 = 100 N.', right: true },
          { text: '900 N', why: 'That would be the effort if load and effort changed places.' },
        ] },
        { q: 'You sweep the floor. Your upper hand holds the end of the broom still, and your lower hand pushes. Which lever is this like?', options: [
          { text: 'The crowbar, with the fulcrum in the middle', why: 'The hand that stays still is the fulcrum, and it is at the end.' },
          { text: 'The wheelbarrow, with the load in the middle', why: 'The brush at the other end meets the load, so the load is not in the middle.' },
          { text: 'The fishing rod, with the effort in the middle', why: 'Yes. It costs extra force, but the brush sweeps a wider path than your hand.', right: true },
        ] },
        { q: 'A nut is too hard for your nutcracker. What helps most?', options: [
          { text: 'Put the nut close to the hinge and squeeze at the ends of the handles.', why: 'Yes. The load arm becomes short and the effort arm long.', right: true },
          { text: 'Put the nut near the ends of the handles.', why: 'That makes the load arm long, so you need more force.' },
          { text: 'Squeeze close to the hinge.', why: 'That makes the effort arm short, so you need more force.' },
        ] },
      ],
      id: [
        { q: 'Gunakan gerobak dorong dengan beban 300 N dan lengan kuasa 120 cm. Berapa kuasa terkecil yang mengangkatnya?', options: [
          { text: '300 N', why: 'Turunkan kuasanya: beban tetap terangkat. Roda menahan sebagian berat.' },
          { text: '100 N', why: 'Benar. 300 × 40 = 12 000, dan 12 000 ÷ 120 = 100 N.', right: true },
          { text: '900 N', why: 'Itu kuasa jika beban dan kuasa bertukar tempat.' },
        ] },
        { q: 'Kamu menyapu lantai. Tangan atas menahan ujung sapu, dan tangan bawah mendorong. Tuas mana yang mirip dengan ini?', options: [
          { text: 'Linggis, dengan titik tumpu di tengah', why: 'Tangan yang diam adalah titik tumpunya, dan letaknya di ujung.' },
          { text: 'Gerobak dorong, dengan beban di tengah', why: 'Bulu sapu di ujung lain mengenai beban, jadi beban tidak di tengah.' },
          { text: 'Joran pancing, dengan kuasa di tengah', why: 'Benar. Gayanya lebih besar, tetapi bulu sapu bergerak lebih jauh daripada tanganmu.', right: true },
        ] },
        { q: 'Sebuah kenari terlalu keras untuk alat pemecahmu. Apa yang paling membantu?', options: [
          { text: 'Letakkan kenari dekat engsel dan tekan di ujung pegangan.', why: 'Benar. Lengan beban menjadi pendek dan lengan kuasa menjadi panjang.', right: true },
          { text: 'Letakkan kenari dekat ujung pegangan.', why: 'Itu memperpanjang lengan beban, jadi gayanya harus lebih besar.' },
          { text: 'Tekan dekat engsel.', why: 'Itu memperpendek lengan kuasa, jadi gayanya harus lebih besar.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils find the balance rule from their own table, and see that every lever trades force for distance.',
        time: '35 minutes',
        before: 'Let pupils push a door open near the hinge and near the handle. Then let them put the four levers in order.',
        during: 'Ask for each lever: where is the fulcrum, and which arm is longer? Let pupils sort the levers by what is in the middle.',
        after: 'Compare the two products in each row. Then look at the two columns with movements: the end with the smaller force always moves further.',
        answers: [
          'Crowbar with 200 N: effort arms of 30, 60 and 80 cm need 200, 100 and 75 N. The product is always 6000 N·cm.',
          'Wheelbarrow at 100 cm: 80 N. Fishing rod with 20 N at 40 cm: 100 N. Forearm with 50 N at 4 cm: 440 N on the slider, 437.5 N by calculation.',
          'The crowbar is class 1, the wheelbarrow class 2, the fishing rod and the forearm class 3.',
          'Try this 1: at 90 cm, 170 N on the slider (166.7 N by calculation).',
          'Try this 2: no. The effort arm is always longer than the load arm of 40 cm.',
          'Try this 3: 350 N. The muscle has to move further for the same lift of the hand.',
        ],
        listen: '“A lever always makes work easier.” Ask why anyone would use a fishing rod, and what the tip does that the hand cannot.',
        oneDevice: 'Give each group a ruler, a pencil as fulcrum and some equal coins. They find three balances, and the class checks one of them with the crowbar.',
      },
      id: {
        goal: 'Siswa menemukan aturan kesetimbangan dari tabelnya sendiri, dan melihat bahwa setiap tuas menukar gaya dengan jarak.',
        time: '35 menit',
        before: 'Minta siswa mendorong pintu di dekat engsel dan di dekat gagang. Lalu minta mereka mengurutkan keempat tuas.',
        during: 'Tanyakan untuk setiap tuas: di mana titik tumpunya, dan lengan mana yang lebih panjang? Minta siswa mengelompokkan tuas menurut apa yang ada di tengah.',
        after: 'Bandingkan kedua hasil kali di setiap baris. Lalu lihat dua kolom gerakan: ujung dengan gaya lebih kecil selalu bergerak lebih jauh.',
        answers: [
          'Linggis dengan 200 N: lengan kuasa 30, 60, dan 80 cm memerlukan 200, 100, dan 75 N. Hasil kalinya selalu 6000 N·cm.',
          'Gerobak dorong pada 100 cm: 80 N. Joran dengan 20 N pada 40 cm: 100 N. Lengan bawah dengan 50 N pada 4 cm: 440 N pada penggeser, 437,5 N menurut hitungan.',
          'Linggis adalah kelas 1, gerobak dorong kelas 2, joran dan lengan bawah kelas 3.',
          'Coba ini 1: pada 90 cm, 170 N pada penggeser (166,7 N menurut hitungan).',
          'Coba ini 2: tidak. Lengan kuasa selalu lebih panjang daripada lengan beban 40 cm.',
          'Coba ini 3: 350 N. Otot harus bergerak lebih jauh untuk mengangkat tangan sama tinggi.',
        ],
        listen: '“Tuas selalu meringankan pekerjaan.” Tanyakan mengapa orang memakai joran, dan apa yang dilakukan ujungnya yang tidak bisa dilakukan tangan.',
        oneDevice: 'Beri tiap kelompok mistar, pensil sebagai titik tumpu, dan beberapa koin yang sama. Mereka mencari tiga keseimbangan, dan kelas memeriksa satu di antaranya dengan linggis.',
      },
    },
  },
};
