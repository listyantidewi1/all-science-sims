// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Say what a circuit needs so that a bulb lights up.',
      'Sort things into conductors and insulators by testing them in the gap.',
      'Compare the current before and after the bulbs, using the two meters.',
      'Describe how the number of batteries and the number of bulbs change the current and the light.',
    ],
    id: [
      'Menyebutkan apa yang diperlukan sebuah rangkaian supaya lampunya menyala.',
      'Mengelompokkan benda menjadi konduktor dan isolator dengan mengujinya di celah.',
      'Membandingkan arus sebelum dan sesudah lampu dengan dua alat ukur arus.',
      'Menjelaskan bagaimana jumlah baterai dan jumlah lampu mengubah arus dan cahayanya.',
    ],
  },
  tryThis: {
    en: [
      'Close the switch and follow the yellow dots: the current goes through the bulb first and through the gap after that. Will the bulb go dark when you take the thing out of the gap? Guess, then test it.',
      'Take 1 battery and 1 bulb and look at the light. Now use 3 bulbs. How many batteries make each of them as bright as the single bulb was?',
      'Make both meters show 150 mA. How many batteries and how many bulbs do you need?',
    ],
    id: [
      'Tutup sakelar dan ikuti titik kuning: arus melewati lampu dulu, baru kemudian celah. Apakah lampu akan padam ketika kamu mengambil benda dari celah? Tebak, lalu ujilah.',
      'Pakai 1 baterai dan 1 lampu, lalu perhatikan cahayanya. Sekarang pakai 3 lampu. Berapa baterai yang membuat tiap lampu seterang lampu tunggal tadi?',
      'Buat kedua meter menunjukkan 150 mA. Berapa baterai dan berapa lampu yang kamu perlukan?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'A bulb lights up when an electric current flows through it. For that you need a battery and a loop without any break. The loop starts at one end of the battery (+), goes through the wires and the bulb, and comes back to the other end (−). Such a loop is called a circuit. If there is a gap anywhere in the loop, the current stops everywhere at once. That is how a switch works. It makes a gap or closes it. It does not matter whether the switch sits before or after the bulb.',
        'Some materials let the current through. They are called conductors. All metals are conductors, and so is the graphite inside a pencil, although not as good as a metal. Materials that do not let the current through are called insulators. Plastic, rubber, glass and dry wood are insulators. That is why wires have a plastic cover.',
        'The current is not used up in the bulb. The same amount flows before and after it, just as the same number of links moves everywhere in a bicycle chain. What the bulb takes from the battery is energy. It gives this energy away as light and heat. In the end the battery is empty because its energy is gone.',
        'All bulbs in one loop get the same current, so they are equally bright. Each extra bulb makes it harder for the current to flow, so the current is smaller everywhere and every bulb is dimmer. Each extra battery pushes harder, so the current is bigger and every bulb is brighter.',
        'The simulation makes some things simpler. The bulbs always have the same resistance (15 ohms each), but in real bulbs it grows when they get hot. So real meters would show somewhat different numbers. Very weak light is drawn a little stronger than it is, so that you can see it.',
      ],
      id: [
        'Lampu menyala ketika arus listrik mengalir melewatinya. Untuk itu perlu baterai dan jalur tanpa putus. Jalurnya mulai dari satu ujung baterai (+), melewati kabel dan lampu, lalu kembali ke ujung yang lain (−). Jalur seperti ini disebut rangkaian. Jika ada celah di mana pun pada jalur itu, arus langsung berhenti di semua tempat. Begitulah cara kerja sakelar. Sakelar membuat celah atau menutupnya. Tidak masalah apakah sakelar berada sebelum atau sesudah lampu.',
        'Ada bahan yang dapat dilewati arus. Bahan itu disebut konduktor. Semua logam adalah konduktor, begitu juga grafit di dalam pensil, walaupun tidak sebaik logam. Bahan yang tidak dapat dilewati arus disebut isolator. Plastik, karet, kaca, dan kayu kering adalah isolator. Karena itulah kabel dibungkus plastik.',
        'Arus tidak habis di dalam lampu. Jumlah arus sebelum dan sesudah lampu sama, seperti rantai sepeda yang bergerak sama cepat di semua tempat. Yang diambil lampu dari baterai adalah energi. Lampu melepaskan energi itu sebagai cahaya dan panas. Akhirnya baterai habis karena energinya sudah terpakai.',
        'Semua lampu dalam satu jalur mendapat arus yang sama, jadi sama terang. Setiap lampu tambahan membuat arus lebih sulit mengalir, sehingga arus di semua tempat mengecil dan setiap lampu meredup. Setiap baterai tambahan mendorong lebih kuat, sehingga arus membesar dan setiap lampu lebih terang.',
        'Simulasi ini menyederhanakan beberapa hal. Hambatan lampunya selalu sama (masing-masing 15 ohm), padahal pada lampu sungguhan hambatannya bertambah ketika lampu menjadi panas. Jadi angka pada meter sungguhan akan sedikit berbeda. Cahaya yang sangat lemah digambar sedikit lebih kuat supaya kamu bisa melihatnya.',
      ],
    },
    figure: {
      caption: {
        en: 'Think of a bicycle chain. Your legs push it, and it turns the back wheel. The chain is not used up: just as many links come back as went out. What the wheel gets is energy. In a circuit the battery does the pushing, the current goes round, and the bulb gets the energy.',
        id: 'Bayangkan rantai sepeda. Kakimu mendorongnya, dan rantai itu memutar roda belakang. Rantainya tidak habis: mata rantai yang kembali sama banyak dengan yang pergi. Yang didapat roda adalah energi. Dalam rangkaian, baterai yang mendorong, arus berputar, dan lampu mendapat energinya.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const at = (cx, cy, r, deg) => `${(cx + r * Math.cos((deg * Math.PI) / 180)).toFixed(1)} ${(cy + r * Math.sin((deg * Math.PI) / 180)).toFixed(1)}`;
        const teeth = (cx, cy, r, n) => Array.from({ length: n }, (_, i) => `<path d="M${at(cx, cy, 6, (i * 360) / n)}L${at(cx, cy, r - 5, (i * 360) / n)}" stroke="currentColor" stroke-width="2.5"/>`).join('');
        return `
<svg viewBox="0 0 360 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('A bicycle chain and a circuit, one above the other. In both something goes round and is not used up, and energy goes from one side to the other', 'Rantai sepeda dan rangkaian listrik, yang satu di atas yang lain. Di keduanya ada yang berputar dan tidak habis, dan energi berpindah dari satu sisi ke sisi yang lain')}">
  <style>text{font:15px system-ui,sans-serif;fill:currentColor;text-anchor:middle}.b{font-weight:700}.e{fill:#b45309;font-weight:700}@media (prefers-color-scheme:dark){.e{fill:#fbbf24}}.l{fill:none;stroke:currentColor;stroke-width:2}</style>
  <text x="180" y="16" class="b">${L('Bicycle chain', 'Rantai sepeda')}</text>
  <path d="M90 38H270M90 114H270" class="l" style="stroke-width:7;stroke-dasharray:9 3;opacity:.75"/>
  <path d="M90 38A38 38 0 0 0 90 114M270 38A38 38 0 0 1 270 114" class="l" style="stroke-width:7;stroke-dasharray:9 3;opacity:.75"/>
  <circle cx="90" cy="76" r="31" class="l"/>${teeth(90, 76, 36, 5)}<circle cx="270" cy="76" r="31" class="l"/>${teeth(270, 76, 36, 8)}
  <path d="M188 31L175 38L188 45zM172 107L185 114L172 121z" fill="currentColor"/>
  <path d="M140 71H207V64L222 76L207 88V81H140z" fill="#f59e0b"/><text x="180" y="62" class="e">${L('energy', 'energi')}</text>
  <text x="90" y="137">${L('your legs push', 'kakimu mendorong')}</text><text x="270" y="137">${L('the wheel turns', 'roda berputar')}</text>
  <path d="M20 154H340" stroke="currentColor" stroke-opacity=".25"/>
  <text x="180" y="178" class="b">${L('Circuit', 'Rangkaian')}</text>
  <path d="M90 236V200H270V236M270 260V296H90V260" class="l"/>
  <path d="M70 240H110" class="l"/><path d="M80 254H100" class="l" style="stroke-width:5"/><path d="M90 200V240M90 254V296" class="l"/>
  <text x="62" y="236" class="b">+</text><text x="62" y="264" class="b">−</text>
  <circle cx="270" cy="248" r="16" class="l"/><path d="M258.7 236.7L281.3 259.3M281.3 236.7L258.7 259.3" class="l"/>
  <path d="M172 193L185 200L172 207zM188 289L175 296L188 303z" fill="currentColor"/>
  <text x="180" y="219">${L('current', 'arus')}</text><text x="180" y="283">${L('the same current', 'arus yang sama')}</text>
  <path d="M140 247H207V240L222 252L207 264V257H140z" fill="#f59e0b"/><text x="180" y="241" class="e">${L('energy', 'energi')}</text>
  <text x="90" y="319">${L('the battery pushes', 'baterai mendorong')}</text><text x="270" y="319">${L('the bulb shines', 'lampu menyala')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'A bulb lights up only when the loop is complete, from one end of the battery to the other.',
        'A gap anywhere in the loop stops the current everywhere.',
        'Conductors let the current through. Insulators do not.',
        'The current is the same before and after the bulbs. It is not used up.',
        'More batteries in the loop make the current bigger. More bulbs in the loop make it smaller.',
      ],
      id: [
        'Lampu hanya menyala jika jalurnya lengkap, dari satu ujung baterai ke ujung yang lain.',
        'Celah di mana pun pada jalur menghentikan arus di semua tempat.',
        'Konduktor dapat dilewati arus. Isolator tidak.',
        'Arus sebelum dan sesudah lampu sama besar. Arus tidak habis.',
        'Lebih banyak baterai dalam jalur membuat arus lebih besar. Lebih banyak lampu membuatnya lebih kecil.',
      ],
    },
    vocabulary: {
      en: [
        ['Circuit', 'A complete loop in which an electric current can flow.'],
        ['Current', 'Electricity flowing round a circuit. It is measured in ampere (A) or milliampere (mA).'],
        ['Ammeter', 'A meter that measures the current. The sim has two of them: meter 1 and meter 2.'],
        ['Battery', 'It pushes the current round the circuit. One battery in the sim has 1.5 volts.'],
        ['Conductor', 'A material that lets the current through, such as copper.'],
        ['Insulator', 'A material that does not let the current through, such as plastic.'],
        ['Switch', 'A part that opens or closes a gap in the circuit.'],
        ['Series', 'Parts that follow one after the other in the same loop are in series.'],
      ],
      id: [
        ['Rangkaian', 'Jalur lengkap yang dapat dilalui arus listrik.'],
        ['Arus', 'Listrik yang mengalir dalam rangkaian. Arus diukur dalam ampere (A) atau miliampere (mA).'],
        ['Amperemeter', 'Alat untuk mengukur arus. Di simulasi ini ada dua: meter 1 dan meter 2.'],
        ['Baterai', 'Benda yang mendorong arus berputar dalam rangkaian. Satu baterai di simulasi ini 1,5 volt.'],
        ['Konduktor', 'Bahan yang dapat dilewati arus, misalnya tembaga.'],
        ['Isolator', 'Bahan yang tidak dapat dilewati arus, misalnya plastik.'],
        ['Sakelar', 'Bagian yang membuka atau menutup celah dalam rangkaian.'],
        ['Seri', 'Bagian-bagian yang berurutan dalam satu jalur disebut tersusun seri.'],
      ],
    },
    misconceptions: {
      en: [
        ['The bulb uses up the current, so less comes back to the battery.', 'Both meters always show the same number. The bulb takes energy, not current.'],
        ['The first bulb gets the most current and shines brightest.', 'All bulbs in one loop get the same current. In the sim they are equally bright.'],
        ['One wire from the battery to the bulb is enough.', 'The current needs a way back to the other end of the battery. Without a complete loop nothing flows.'],
        ['A switch only works if it comes before the bulb.', 'A gap at any place stops the current in the whole loop.'],
        ['What sticks to a magnet conducts, and what does not stick is an insulator.', 'Copper and aluminium do not stick to a magnet, but they are very good conductors.'],
      ],
      id: [
        ['Lampu menghabiskan arus, jadi arus yang kembali ke baterai lebih sedikit.', 'Kedua meter selalu menunjukkan angka yang sama. Lampu mengambil energi, bukan arus.'],
        ['Lampu pertama mendapat arus paling banyak dan menyala paling terang.', 'Semua lampu dalam satu jalur mendapat arus yang sama. Di simulasi semuanya sama terang.'],
        ['Satu kabel dari baterai ke lampu sudah cukup.', 'Arus memerlukan jalan kembali ke ujung baterai yang lain. Tanpa jalur lengkap tidak ada yang mengalir.'],
        ['Sakelar hanya bekerja jika dipasang sebelum lampu.', 'Celah di tempat mana pun menghentikan arus di seluruh jalur.'],
        ['Benda yang ditarik magnet adalah konduktor, dan yang tidak ditarik adalah isolator.', 'Tembaga dan aluminium tidak ditarik magnet, tetapi keduanya konduktor yang sangat baik.'],
      ],
    },
    realWorld: {
      en: [
        'A torch is a circuit like this one: batteries in a row, a switch and a lamp.',
        'In an old string of fairy lights all bulbs are in one loop. If one bulb is broken, all of them go dark.',
        'Electricians use tools with rubber or plastic handles, because these are insulators.',
        'Never test things at a wall socket. Its push is 220 to 230 volts in many countries, about 150 times as much as one battery, and it can kill. Your body and tap water conduct too.',
      ],
      id: [
        'Senter adalah rangkaian seperti ini: baterai berderet, sakelar, dan lampu.',
        'Pada lampu hias model lama semua lampu berada dalam satu jalur. Jika satu lampu rusak, semuanya padam.',
        'Tukang listrik memakai alat dengan gagang karet atau plastik, karena bahan itu isolator.',
        'Jangan pernah menguji benda pada stopkontak. Tegangannya 220 volt, sekitar 150 kali satu baterai, dan bisa mematikan. Tubuhmu dan air keran juga dapat dilewati arus.',
      ],
    },
    questions: {
      en: [
        { q: 'You build a circuit with a new battery and a good bulb, but the bulb stays dark. What do you look for?', a: 'For a break in the loop: an open switch, a loose wire or an insulator somewhere in the way. Follow the loop with your finger from one end of the battery to the other.' },
        { q: 'Meter 1 shows 200 mA. What does meter 2 show, and how do you know?', a: 'It shows 200 mA too. There is only one way round, and the current is not used up in the bulbs.' },
        { q: 'With pencil lead in the gap the bulb is a little dimmer than with copper. Why?', a: 'Pencil lead conducts, but not as well as copper. The current is smaller everywhere in the loop, so the bulb is dimmer. With 1 battery and 1 bulb it is 75 mA and not 100 mA.' },
      ],
      id: [
        { q: 'Kamu merangkai baterai baru dan lampu yang masih baik, tetapi lampunya tetap padam. Apa yang kamu periksa?', a: 'Apakah jalurnya terputus: sakelar terbuka, kabel yang longgar, atau isolator di tengah jalur. Ikuti jalurnya dengan jari dari satu ujung baterai ke ujung yang lain.' },
        { q: 'Meter 1 menunjukkan 200 mA. Berapa yang ditunjukkan meter 2, dan dari mana kamu tahu?', a: 'Juga 200 mA. Hanya ada satu jalur, dan arus tidak habis di dalam lampu.' },
        { q: 'Dengan isi pensil di celah, lampunya sedikit lebih redup daripada dengan tembaga. Mengapa?', a: 'Isi pensil dapat dilewati arus, tetapi tidak sebaik tembaga. Arus di seluruh jalur lebih kecil, sehingga lampunya lebih redup. Dengan 1 baterai dan 1 lampu arusnya 75 mA, bukan 100 mA.' },
      ],
    },
    quiz: {
      en: [
        { q: 'In the sim, take 3 batteries, 2 bulbs and the copper wire, and close the switch. What do the meters show?', options: [
          { text: 'Meter 1 shows 300 mA and meter 2 shows 150 mA.', why: 'That would mean the bulbs use up half of the current. Read both meters again.' },
          { text: 'Both show 300 mA.', why: 'That is the current with 1 bulb. A second bulb makes the current smaller.' },
          { text: 'Both show 150 mA.', why: 'There is one loop, so the current is the same before and after the bulbs. Two bulbs let half as much through as one.', right: true },
          { text: 'Meter 1 shows 150 mA and meter 2 shows 0 mA.', why: 'If no current came back, none could flow at all.' },
        ] },
        { q: 'Two bulbs of the same kind are in one loop with a battery. Which one is brighter?', options: [
          { text: 'They are equally bright.', why: 'The same current goes through both of them.', right: true },
          { text: 'The one nearer to the + end, because the current gets there first.', why: 'The current starts in the whole loop at once, and it is the same everywhere.' },
          { text: 'The one nearer to the − end.', why: 'The place in the loop makes no difference. The current is the same everywhere.' },
        ] },
        { q: 'A string of 20 old fairy lights is dark. One bulb is broken, so there is a gap inside it. Why are the other 19 dark too?', options: [
          { text: 'The broken bulb takes all the current for itself.', why: 'No current goes through the broken bulb. There is a gap in it.' },
          { text: 'The other 19 broke at the same moment.', why: 'They are fine. Put in one new bulb and all of them shine again.' },
          { text: 'Only the bulbs after the broken one should be dark.', why: 'A gap stops the current in the whole loop, before it and after it.' },
          { text: 'They are all in one loop, and the gap stops the current everywhere.', why: 'It works like an open switch. All bulbs shine again when the gap is closed.', right: true },
        ] },
        { q: 'The wire inside a battery toy is broken. Which of these could stand in for it for a short test?', options: [
          { text: 'A plastic ruler.', why: 'Plastic is an insulator. In the sim the plastic straw lets no current through.' },
          { text: 'A strip of kitchen foil.', why: 'Foil is made of aluminium. All metals are conductors.', right: true },
          { text: 'A rubber band.', why: 'Rubber is an insulator. Test it in the gap.' },
          { text: 'A dry wooden stick.', why: 'Dry wood is an insulator. Test it in the gap.' },
        ] },
      ],
      id: [
        { q: 'Di simulasi, pakai 3 baterai, 2 lampu, dan kawat tembaga, lalu tutup sakelar. Apa yang ditunjukkan kedua meter?', options: [
          { text: 'Meter 1 menunjukkan 300 mA dan meter 2 menunjukkan 150 mA.', why: 'Itu berarti lampu menghabiskan setengah arus. Baca lagi kedua meter.' },
          { text: 'Keduanya menunjukkan 300 mA.', why: 'Itu arus dengan 1 lampu. Lampu kedua membuat arus lebih kecil.' },
          { text: 'Keduanya menunjukkan 150 mA.', why: 'Hanya ada satu jalur, jadi arus sebelum dan sesudah lampu sama. Dengan dua lampu, arusnya setengah dari arus dengan satu lampu.', right: true },
          { text: 'Meter 1 menunjukkan 150 mA dan meter 2 menunjukkan 0 mA.', why: 'Jika tidak ada arus yang kembali, tidak mungkin ada arus yang mengalir.' },
        ] },
        { q: 'Dua lampu yang sejenis berada dalam satu jalur dengan baterai. Lampu mana yang lebih terang?', options: [
          { text: 'Keduanya sama terang.', why: 'Arus yang sama melewati keduanya.', right: true },
          { text: 'Yang lebih dekat ke ujung +, karena arus sampai di sana lebih dulu.', why: 'Arus mulai mengalir di seluruh jalur pada saat yang sama, dan besarnya sama di semua tempat.' },
          { text: 'Yang lebih dekat ke ujung −.', why: 'Letaknya dalam jalur tidak berpengaruh. Arusnya sama di semua tempat.' },
        ] },
        { q: 'Serangkaian 20 lampu hias model lama padam. Satu lampunya rusak, jadi ada celah di dalamnya. Mengapa 19 lampu lainnya ikut padam?', options: [
          { text: 'Lampu yang rusak mengambil semua arus.', why: 'Tidak ada arus yang melewati lampu yang rusak. Di dalamnya ada celah.' },
          { text: 'Ke-19 lampu lainnya rusak pada saat yang sama.', why: 'Lampu-lampu itu masih baik. Ganti satu lampu yang rusak, dan semuanya menyala lagi.' },
          { text: 'Seharusnya hanya lampu sesudah yang rusak yang padam.', why: 'Celah menghentikan arus di seluruh jalur, baik sebelum maupun sesudahnya.' },
          { text: 'Semuanya berada dalam satu jalur, dan celah itu menghentikan arus di semua tempat.', why: 'Kerjanya seperti sakelar yang terbuka. Semua lampu menyala lagi ketika celahnya tertutup.', right: true },
        ] },
        { q: 'Kabel di dalam mainan berbaterai putus. Benda mana yang dapat menggantikannya untuk uji singkat?', options: [
          { text: 'Penggaris plastik.', why: 'Plastik adalah isolator. Di simulasi, sedotan plastik tidak dapat dilewati arus.' },
          { text: 'Selembar aluminium foil.', why: 'Foil terbuat dari aluminium. Semua logam adalah konduktor.', right: true },
          { text: 'Karet gelang.', why: 'Karet adalah isolator. Ujilah di celah.' },
          { text: 'Stik kayu kering.', why: 'Kayu kering adalah isolator. Ujilah di celah.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students can show with their own numbers that the current is the same before and after the bulbs, and name what changes it.',
        time: '45 minutes: 5 to predict, 25 for the lab, 10 for the tasks, 5 to talk.',
        before: [
          'Ask everyone to write down the prediction about meter 2 before the switch is closed. Many will say “less”.',
          'If you have real batteries, bulbs and wires, let students build one loop first.',
          'Say clearly that nobody tests things at a wall socket.',
        ],
        during: [
          'Let students change one thing at a time: first the bulbs, then the batteries, then the thing in the gap.',
          'Ask: “Where in the loop is the current biggest?” Let them check with both meters.',
          'For older students, switch on the circuit diagram and let them point to each symbol and to the real part.',
          'The columns for meter 1 and meter 2 are the main evidence. The graph shows them against each other.',
        ],
        after: [
          'Go back to the predictions. Ask those who changed their mind which row of the table did it.',
          'Compare with a bicycle chain: the chain goes round and is not used up, but the wheel gets energy.',
        ],
        answers: [
          'Prediction: meter 2 always shows the same as meter 1.',
          'Lab with copper wire: 3 batteries give 300 mA with 1 bulb, 150 mA with 2 and 100 mA with 3. With 1 bulb, 2 batteries give 200 mA and 1 battery gives 100 mA.',
          'Things in the gap with 3 batteries and 1 bulb: copper, iron and aluminium 300 mA, pencil lead 225 mA, plastic, wood, rubber and glass 0 mA.',
          'Task 1: yes, the bulb goes dark, although the gap comes after it. A gap anywhere stops the current in the whole loop.',
          'Task 2: 3 batteries. With 1 battery and 1 bulb the current is 100 mA, and with 3 batteries and 3 bulbs it is 100 mA again.',
          'Task 3: 3 batteries and 2 bulbs with a metal in the gap.',
        ],
        listen: '“The bulb uses up the current.” Ask the student to read both meters. Then ask what does get used up: the energy in the battery.',
        oneDevice: 'Cover meter 2 with a piece of paper on the projector. The class votes on what it shows. Take the paper away. Then repeat with 2 and 3 bulbs.',
      },
      id: {
        goal: 'Siswa dapat menunjukkan dengan angkanya sendiri bahwa arus sebelum dan sesudah lampu sama, dan menyebutkan apa yang mengubahnya.',
        time: '45 menit: 5 untuk prediksi, 25 untuk lab, 10 untuk tugas, 5 untuk diskusi.',
        before: [
          'Minta semua siswa menulis prediksi tentang meter 2 sebelum sakelar ditutup. Banyak yang akan menjawab “kurang”.',
          'Jika ada baterai, lampu, dan kabel sungguhan, minta siswa merangkai satu jalur lebih dulu.',
          'Tegaskan bahwa tidak ada yang boleh menguji benda pada stopkontak.',
        ],
        during: [
          'Minta siswa mengubah satu hal saja setiap kali: pertama lampu, lalu baterai, lalu benda di celah.',
          'Tanyakan: “Di bagian mana arusnya paling besar?” Minta siswa memeriksanya dengan kedua meter.',
          'Untuk siswa yang lebih besar, tampilkan diagram rangkaian dan minta mereka menunjuk setiap simbol dan bagian aslinya.',
          'Kolom meter 1 dan meter 2 adalah bukti utamanya. Grafik menunjukkan keduanya berpasangan.',
        ],
        after: [
          'Kembali ke prediksi. Tanyakan kepada siswa yang berubah pikiran, baris tabel mana yang membuatnya berubah.',
          'Bandingkan dengan rantai sepeda: rantainya berputar dan tidak habis, tetapi roda mendapat energi.',
        ],
        answers: [
          'Prediksi: meter 2 selalu menunjukkan angka yang sama dengan meter 1.',
          'Lab dengan kawat tembaga: 3 baterai menghasilkan 300 mA dengan 1 lampu, 150 mA dengan 2 lampu, dan 100 mA dengan 3 lampu. Dengan 1 lampu, 2 baterai menghasilkan 200 mA dan 1 baterai 100 mA.',
          'Benda di celah dengan 3 baterai dan 1 lampu: tembaga, besi, dan aluminium 300 mA, isi pensil 225 mA, plastik, kayu, karet, dan kaca 0 mA.',
          'Tugas 1: ya, lampunya padam, walaupun celahnya berada sesudah lampu. Celah di mana pun menghentikan arus di seluruh jalur.',
          'Tugas 2: 3 baterai. Dengan 1 baterai dan 1 lampu arusnya 100 mA, dan dengan 3 baterai dan 3 lampu arusnya kembali 100 mA.',
          'Tugas 3: 3 baterai dan 2 lampu dengan logam di celah.',
        ],
        listen: '“Lampu menghabiskan arus.” Minta siswa membaca kedua meter. Lalu tanyakan apa yang sebenarnya habis: energi di dalam baterai.',
        oneDevice: 'Tutup meter 2 dengan selembar kertas di layar proyektor. Kelas memilih angka yang ditunjukkannya. Buka kertasnya. Ulangi dengan 2 dan 3 lampu.',
      },
    },
  },
};
