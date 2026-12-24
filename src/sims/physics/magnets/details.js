// Long-form text for the sim page aside, kept out of manifest.js.

/** Field lines around a bar magnet with its poles at (-46, 0) and (46, 0), worked out from the two poles. */
function fieldLines() {
  const direction = (x, y) => {
    let bx = 0, by = 0;
    for (const [p, q] of [[-46, 1], [46, -1]]) { const dx = x - p, r3 = Math.hypot(dx, y) ** 3; bx += (q * dx) / r3; by += (q * y) / r3; }
    const b = Math.hypot(bx, by);
    return [bx / b, by / b];
  };
  const out = [];
  for (const degrees of [50, 75, 100, 125, 150]) {
    const a = (degrees * Math.PI) / 180, points = [];
    let x = -46 + 3 * Math.cos(a), y = -3 * Math.sin(a);
    for (let i = 0; i < 700 && y > -60 && Math.hypot(x - 46, y) > 3; i++) {
      if (i % 12 === 0) points.push([x, y]);
      const [dx, dy] = direction(x, y);
      x += dx * 0.5; y += dy * 0.5;
    }
    for (const up of [1, -1]) {
      out.push(points.map(([px, py]) => [px, up * py]));
      if (degrees > 80) out.push(points.map(([px, py]) => [-px, up * py]).reverse());
    }
  }
  return out;
}

export default {
  objectives: {
    en: [
      'Find out which ends of two magnets pull together and which push apart, by testing all four ways.',
      'Sort things into those that stick to a magnet and those that do not, and say what the sticking ones are made of.',
      'Describe how the force between two magnets changes when the gap between them changes.',
    ],
    id: [
      'Mencari tahu ujung mana dari dua magnet yang saling menarik dan mana yang saling menolak, dengan menguji keempat cara.',
      'Mengelompokkan benda yang menempel dan yang tidak menempel pada magnet, lalu menyebutkan bahan benda yang menempel.',
      'Menjelaskan bagaimana gaya antara dua magnet berubah ketika jaraknya berubah.',
    ],
  },
  tryThis: {
    en: [
      'Choose “What sticks?”. Does the iron nail stick to the red end, to the blue end, or to both? Test it.',
      'Choose “Two magnets”. Which ends pull each other and which push each other? Test all four ways: S to N, N to S, N to N and S to S.',
      'Set the gap to 1 cm and read the force. At what gap is the force half as big? Guess first, then find it with the slider.',
    ],
    id: [
      'Pilih “Apa yang menempel?”. Apakah paku besi menempel pada ujung merah, ujung biru, atau keduanya? Ujilah.',
      'Pilih “Dua magnet”. Ujung mana yang saling menarik dan mana yang saling menolak? Uji keempat cara: S ke N, N ke S, N ke N, dan S ke S.',
      'Atur jarak menjadi 1 cm dan baca gayanya. Pada jarak berapa gayanya tinggal setengah? Tebak dulu, lalu cari dengan penggeser.',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'A magnet can pull on iron without touching it. Every magnet has two poles, near its two ends: a north pole (N) and a south pole (S). The pull is strongest at the poles and weak in the middle. The colours are only paint. They tell you which end is which.',
        'Two magnets push or pull on each other. A north pole and a south pole pull together. Two north poles push each other away, and so do two south poles. The force on one magnet is always as big as the force on the other. It grows very quickly when the gap gets small. When the gap is wide, the force is still there, but it is too weak to make the magnets slide.',
        'A magnet does not pull on everything. It pulls on iron, nickel and cobalt, and on most kinds of steel, because steel is mostly iron. It does not pull on other everyday metals such as aluminium, copper, gold, silver, zinc and brass, and not on wood, plastic or rubber. You cannot see from the outside whether a grey metal is magnetic. You have to test it.',
        'The space around a magnet where it can pull is called its magnetic field. We cannot see it, but iron filings show its shape. Each tiny piece of iron becomes a small magnet and turns until it lies along the field. The filings crowd together at the poles, where the field is strongest.',
        'The simulation makes some things simpler. The two magnets slide in a smooth rail, so they stay in one line. Real magnets that lie free on a table often swing round until a north pole meets a south pole. The nail and the clip jump a little more slowly than real ones, so that you can see it. The rods of iron, nickel and cobalt all jump in the same way. In reality nickel is pulled less strongly than iron.',
      ],
      id: [
        'Magnet dapat menarik besi tanpa menyentuhnya. Setiap magnet mempunyai dua kutub di dekat kedua ujungnya: kutub utara (N, dari kata north) dan kutub selatan (S, dari kata south). Tarikannya paling kuat di kutub dan lemah di bagian tengah. Warnanya hanya cat, untuk menunjukkan ujung yang mana.',
        'Dua magnet saling mendorong atau saling menarik. Kutub utara dan kutub selatan saling menarik. Dua kutub utara saling menolak, begitu juga dua kutub selatan. Gaya pada magnet yang satu selalu sama besar dengan gaya pada magnet yang lain. Gaya itu cepat sekali membesar ketika jaraknya mengecil. Ketika jaraknya lebar, gayanya tetap ada, tetapi terlalu lemah untuk membuat magnet bergeser.',
        'Magnet tidak menarik semua benda. Magnet menarik besi, nikel, dan kobalt, juga hampir semua jenis baja, karena baja sebagian besar terdiri dari besi. Magnet tidak menarik logam lain yang biasa kita temui seperti aluminium, tembaga, emas, perak, seng, dan kuningan, juga tidak menarik kayu, plastik, atau karet. Dari luar kamu tidak bisa melihat apakah sebuah logam abu-abu ditarik magnet. Kamu harus mengujinya.',
        'Ruang di sekitar magnet tempat tarikannya bekerja disebut medan magnet. Medan ini tidak terlihat, tetapi serbuk besi menunjukkan bentuknya. Setiap potongan besi yang sangat kecil menjadi magnet kecil dan berputar sampai searah dengan medan. Serbuk besi paling rapat di kutub, tempat medannya paling kuat.',
        'Simulasi ini menyederhanakan beberapa hal. Kedua magnet bergeser di dalam rel yang licin, jadi tetap segaris. Magnet sungguhan yang bebas di atas meja sering berputar sampai kutub utara bertemu kutub selatan. Paku dan klip kertas melompat sedikit lebih lambat daripada aslinya, supaya kamu bisa melihatnya. Batang besi, nikel, dan kobalt melompat dengan cara yang sama. Sebenarnya nikel ditarik lebih lemah daripada besi.',
      ],
    },
    figure: {
      caption: {
        en: 'Top: a north and a south pole face each other, and the magnets pull together. Middle: two north poles face each other, and the magnets push apart. Bottom: lines that show the field around one bar magnet. Outside the magnet they run from N to S, and they are closest together at the poles.',
        id: 'Atas: kutub utara dan kutub selatan berhadapan, dan kedua magnet saling menarik. Tengah: dua kutub utara berhadapan, dan kedua magnet saling menolak. Bawah: garis-garis yang menunjukkan medan di sekitar satu magnet batang. Di luar magnet garisnya berjalan dari N ke S, dan paling rapat di kutub.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const magnet = (x, y, left) => {
          const fill = (p) => (p === 'N' ? '#c42b2b' : '#2a55b8'), right = left === 'N' ? 'S' : 'N';
          return `<path d="M${x + 4} ${y}h46v28h-46a4 4 0 0 1 -4 -4v-20a4 4 0 0 1 4 -4z" fill="${fill(left)}"/><path d="M${x + 50} ${y}h46a4 4 0 0 1 4 4v20a4 4 0 0 1 -4 4h-46z" fill="${fill(right)}"/><text x="${x + 25}" y="${y + 20}" class="p">${left}</text><text x="${x + 75}" y="${y + 20}" class="p">${right}</text>`;
        };
        const arrow = (x0, x1, y, color) => { const d = Math.sign(x1 - x0) * 9; return `<path d="M${x0} ${y - 2.5}H${x1 - d}v-4.5L${x1} ${y}L${x1 - d} ${y + 7}v-4.5H${x0}z" fill="${color}"/>`; };
        const cx = 180, cy = 236;
        const lines = fieldLines().map((points) => {
          const at = ([x, y]) => `${(cx + x).toFixed(1)} ${(cy + y).toFixed(1)}`;
          const k = Math.floor(points.length / 2), [ax, ay] = points[k], [bx, by] = points[Math.max(0, k - 1)];
          const a = (Math.atan2(ay - by, ax - bx) * 180) / Math.PI;
          return `<path d="M${points.map(at).join('L')}" class="f"/><path d="M-4 -3.5L4 0L-4 3.5z" class="h" transform="translate(${at([ax, ay])}) rotate(${a.toFixed(0)})"/>`;
        }).join('');
        return `
<svg viewBox="0 0 360 304" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Bar magnets that pull together, that push apart, and the field lines of one magnet', 'Magnet batang yang saling menarik, yang saling menolak, dan garis medan satu magnet')}">
  <style>text{font:15px system-ui,sans-serif;fill:currentColor;text-anchor:middle}.p{font:bold 16px system-ui,sans-serif;fill:#fff}.f{fill:none;stroke:currentColor;stroke-width:1.2;opacity:.6}.h{fill:currentColor;opacity:.75}</style>
  ${magnet(20, 10, 'N')}${magnet(240, 10, 'N')}${arrow(126, 168, 24, '#16a34a')}${arrow(234, 192, 24, '#16a34a')}
  <text x="180" y="57">${L('different poles: pull', 'kutub berbeda: saling menarik')}</text>
  ${magnet(20, 78, 'S')}${magnet(240, 78, 'N')}${arrow(168, 126, 92, '#8b5cf6')}${arrow(192, 234, 92, '#8b5cf6')}
  <text x="180" y="125">${L('the same poles: push', 'kutub sejenis: saling menolak')}</text>
  <path d="M20 142H340" stroke="currentColor" stroke-opacity=".25"/>
  <text x="180" y="162">${L('the field around one magnet', 'medan di sekitar satu magnet')}</text>
  ${lines}${magnet(130, 222, 'N')}
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Every magnet has a north pole and a south pole. It is strongest at the poles.',
        'Different poles pull each other. The same poles push each other away.',
        'The force gets smaller very quickly when the gap gets wider.',
        'Magnets pull iron, nickel, cobalt and most steels. They do not pull other everyday metals, wood, plastic or rubber.',
        'The magnetic field is the space around a magnet where its force works. Iron filings show its shape.',
      ],
      id: [
        'Setiap magnet mempunyai kutub utara dan kutub selatan. Magnet paling kuat di kutubnya.',
        'Kutub yang berbeda saling menarik. Kutub yang sejenis saling menolak.',
        'Gaya magnet cepat sekali mengecil ketika jaraknya bertambah.',
        'Magnet menarik besi, nikel, kobalt, dan hampir semua baja. Magnet tidak menarik logam lain yang biasa kita temui, kayu, plastik, atau karet.',
        'Medan magnet adalah ruang di sekitar magnet tempat gayanya bekerja. Serbuk besi menunjukkan bentuknya.',
      ],
    },
    vocabulary: {
      en: [
        ['Magnet', 'Something that pulls iron and steel without having to touch them.'],
        ['Pole', 'One of the two places near the ends of a magnet where it is strongest: north (N) or south (S).'],
        ['Attract', 'To pull towards each other, as a north pole and a south pole do.'],
        ['Repel', 'To push away from each other, as two north poles or two south poles do.'],
        ['Force', 'A push or a pull. It is measured in newtons.'],
        ['Magnetic field', 'The space around a magnet where its force works.'],
      ],
      id: [
        ['Magnet', 'Benda yang menarik besi dan baja tanpa harus menyentuhnya.'],
        ['Kutub', 'Salah satu dari dua tempat di dekat ujung magnet yang tarikannya paling kuat: utara (N) atau selatan (S).'],
        ['Saling menarik', 'Bergerak saling mendekat, seperti kutub utara dan kutub selatan.'],
        ['Saling menolak', 'Mendorong saling menjauh, seperti dua kutub utara atau dua kutub selatan.'],
        ['Gaya', 'Dorongan atau tarikan. Gaya diukur dalam newton.'],
        ['Medan magnet', 'Ruang di sekitar magnet tempat gayanya bekerja.'],
      ],
    },
    misconceptions: {
      en: [
        ['Magnets stick to all metals.', 'They do not. The foil ball, the copper wire and the gold ring are metal, but the magnet leaves them where they are. Among everyday metals only iron, nickel, cobalt and most steels are pulled. Some kinds of stainless steel, used for many spoons and sinks, hardly stick.'],
        ['The red end pulls and the blue end pushes.', 'Both ends pull on iron, and both are equally strong. Whether two magnets pull or push depends on which two poles face each other.'],
        ['A magnet has to touch something to pull it.', 'The nail jumps before the magnet touches it. A magnet also pulls through paper, plastic and thin wood.'],
        ['A big thing is pulled more easily than a small thing.', 'What it is made of decides. A small steel clip sticks. A wooden block as big as a house does not.'],
        ['If you cut a magnet in half, you get a north piece and a south piece.', 'Each half becomes a complete magnet with a north pole and a south pole of its own.'],
      ],
      id: [
        ['Magnet menempel pada semua logam.', 'Tidak. Bola foil, kawat tembaga, dan cincin emas adalah logam, tetapi magnet tidak menggerakkannya. Di antara logam yang biasa kita temui, hanya besi, nikel, kobalt, dan hampir semua baja yang ditarik. Beberapa jenis baja tahan karat, yang dipakai untuk banyak sendok dan bak cuci, hampir tidak menempel.'],
        ['Ujung merah menarik dan ujung biru mendorong.', 'Kedua ujung menarik besi, dan keduanya sama kuat. Dua magnet saling menarik atau menolak tergantung pada dua kutub yang berhadapan.'],
        ['Magnet harus menyentuh benda untuk menariknya.', 'Paku melompat sebelum magnet menyentuhnya. Magnet juga menarik menembus kertas, plastik, dan kayu tipis.'],
        ['Benda besar lebih mudah ditarik daripada benda kecil.', 'Yang menentukan adalah bahannya. Klip kertas dari baja yang kecil menempel. Balok kayu sebesar rumah pun tidak.'],
        ['Jika magnet dipotong dua, kita mendapat satu potongan utara dan satu potongan selatan.', 'Setiap potongan menjadi magnet lengkap yang mempunyai kutub utara dan kutub selatan sendiri.'],
      ],
    },
    realWorld: {
      en: [
        'A fridge magnet holds a note because the door is made of steel. On a wooden door it falls down.',
        'A compass needle is a small, light magnet. It turns until it points along the Earth\'s own magnetic field, roughly north and south.',
        'Recycling plants use strong magnets to lift steel cans out of the rubbish. Aluminium cans stay behind and are sorted in another way.',
        'Some coins stick. The 1,000-rupiah coin and the small copper-coloured euro cents are steel with a thin skin of another metal.',
      ],
      id: [
        'Magnet kulkas dapat menahan catatan karena pintu kulkas terbuat dari baja. Di pintu kayu magnet itu jatuh.',
        'Jarum kompas adalah magnet yang kecil dan ringan. Jarum itu berputar sampai searah dengan medan magnet Bumi, kira-kira ke utara dan selatan.',
        'Tempat daur ulang memakai magnet kuat untuk mengangkat kaleng baja dari tumpukan sampah. Kaleng aluminium tertinggal dan dipilah dengan cara lain.',
        'Beberapa uang logam menempel pada magnet. Uang logam Rp1.000 dan koin sen euro kecil yang berwarna tembaga terbuat dari baja dengan lapisan tipis logam lain.',
      ],
    },
    questions: {
      en: [
        { q: 'Magnet A pushes magnet B away. What can you do to make them pull each other instead?', a: 'Turn one of them around. Then a north pole faces a south pole, and different poles pull each other. If you turn both, the same poles face each other again and they still push.' },
        { q: 'Two rods look the same: both are grey and shiny. One is nickel and one is silver. How can you find out which is which?', a: 'Bring a magnet near. The nickel rod is pulled, the silver rod is not.' },
        { q: 'The magnets are 6 cm apart and do not move. Is there no force between them?', a: 'There is a force, but it is very small: about 0.02 newton. The rail holds the magnets back with a little friction, and the force is too weak to overcome it.' },
      ],
      id: [
        { q: 'Magnet A menolak magnet B. Apa yang bisa kamu lakukan supaya keduanya saling menarik?', a: 'Balik salah satunya. Lalu kutub utara menghadap kutub selatan, dan kutub yang berbeda saling menarik. Jika keduanya dibalik, kutub yang sejenis tetap berhadapan dan keduanya tetap saling menolak.' },
        { q: 'Dua batang tampak sama: abu-abu dan mengilap. Yang satu nikel, yang satu perak. Bagaimana cara mengetahui yang mana?', a: 'Dekatkan magnet. Batang nikel ditarik, batang perak tidak.' },
        { q: 'Jarak kedua magnet 6 cm dan keduanya tidak bergerak. Apakah tidak ada gaya di antaranya?', a: 'Ada gaya, tetapi sangat kecil: sekitar 0,02 newton. Rel menahan magnet dengan sedikit gaya gesek, dan gaya magnetnya terlalu lemah untuk mengalahkannya.' },
      ],
    },
    quiz: {
      en: [
        { q: 'A box holds a steel screw, a piece of copper pipe, a gold chain and an aluminium spoon. You move a magnet through it. What comes out on the magnet?', options: [
          { text: 'Everything, because everything in the box is metal.', why: 'Many metals are not pulled by a magnet. Look at the copper wire and the foil ball in the sim.' },
          { text: 'Only the steel screw.', why: 'Steel is mostly iron. Copper, gold and aluminium are metals that a magnet does not pull.', right: true },
          { text: 'The screw and the aluminium spoon, because both are grey.', why: 'The colour tells you nothing. In the sim aluminium is grey and does not stick.' },
          { text: 'The gold chain, because gold is the most precious.', why: 'The price has nothing to do with it. Gold is not pulled by a magnet.' },
        ] },
        { q: 'In the sim, hold the magnets still at a gap of 1 cm and then at 2 cm. What happens to the force?', options: [
          { text: 'It stays the same, because they are the same magnets.', why: 'The magnets are the same, but the gap is not. Read the force again after each change.' },
          { text: 'It becomes half as big, because the gap is twice as wide.', why: 'It falls faster than that. Half the force is reached at a gap of about 1.6 cm.' },
          { text: 'It becomes twice as big.', why: 'A wider gap makes the force weaker, not stronger.' },
          { text: 'It falls to about one third.', why: 'The sim shows 0.62 newton at 1 cm and 0.22 newton at 2 cm. That is about one third.', right: true },
        ] },
        { q: 'The paint has come off a magnet. Its left end pushes away the north pole of another magnet. Which pole is the left end?', options: [
          { text: 'A north pole.', why: 'Only the same poles push each other away. So it must be north too.', right: true },
          { text: 'A south pole.', why: 'A south pole would pull the north pole, not push it.' },
          { text: 'You cannot know without the paint.', why: 'The push tells you. Paint only makes it easier to see.' },
        ] },
        { q: 'A fridge magnet holds one sheet of paper well. With a thick pile of paper it slides down. Why?', options: [
          { text: 'Paper stops the magnetic force.', why: 'The magnet pulls through paper. Otherwise it could not hold even one sheet.' },
          { text: 'The magnet has used up its force.', why: 'A magnet does not run empty when it holds something. Take the pile away and it holds as before.' },
          { text: 'The pile makes the gap between the magnet and the steel door wider.', why: 'A wider gap means a weaker pull, and then the magnet cannot hold the paper any more.', right: true },
        ] },
      ],
      id: [
        { q: 'Sebuah kotak berisi sekrup baja, potongan pipa tembaga, kalung emas, dan sendok aluminium. Kamu menggerakkan magnet di dalamnya. Apa yang terangkat bersama magnet?', options: [
          { text: 'Semuanya, karena semua isi kotak adalah logam.', why: 'Banyak logam tidak ditarik magnet. Lihat kawat tembaga dan bola foil di simulasi.' },
          { text: 'Hanya sekrup baja.', why: 'Baja sebagian besar terdiri dari besi. Tembaga, emas, dan aluminium adalah logam yang tidak ditarik magnet.', right: true },
          { text: 'Sekrup dan sendok aluminium, karena keduanya abu-abu.', why: 'Warna tidak menunjukkan apa-apa. Di simulasi aluminium berwarna abu-abu dan tidak menempel.' },
          { text: 'Kalung emas, karena emas paling berharga.', why: 'Harga tidak ada hubungannya. Emas tidak ditarik magnet.' },
        ] },
        { q: 'Di simulasi, tahan magnet agar diam pada jarak 1 cm, lalu 2 cm. Apa yang terjadi pada gayanya?', options: [
          { text: 'Tetap sama, karena magnetnya sama.', why: 'Magnetnya sama, tetapi jaraknya tidak. Baca lagi gayanya setiap kali jaraknya berubah.' },
          { text: 'Menjadi setengahnya, karena jaraknya dua kali lipat.', why: 'Turunnya lebih cepat dari itu. Gayanya tinggal setengah pada jarak sekitar 1,6 cm.' },
          { text: 'Menjadi dua kali lebih besar.', why: 'Jarak yang lebih lebar membuat gaya melemah, bukan menguat.' },
          { text: 'Turun menjadi kira-kira sepertiga.', why: 'Simulasi menunjukkan 0,62 newton pada 1 cm dan 0,22 newton pada 2 cm. Itu kira-kira sepertiganya.', right: true },
        ] },
        { q: 'Cat sebuah magnet sudah terkelupas. Ujung kirinya menolak kutub utara magnet lain. Kutub apakah ujung kiri itu?', options: [
          { text: 'Kutub utara.', why: 'Hanya kutub sejenis yang saling menolak. Jadi ujung itu pasti kutub utara juga.', right: true },
          { text: 'Kutub selatan.', why: 'Kutub selatan akan menarik kutub utara, bukan menolaknya.' },
          { text: 'Tidak bisa diketahui tanpa cat.', why: 'Tolakannya sudah memberi tahu. Cat hanya membuatnya lebih mudah dilihat.' },
        ] },
        { q: 'Magnet kulkas dapat menahan selembar kertas dengan baik. Dengan setumpuk kertas tebal, magnetnya merosot. Mengapa?', options: [
          { text: 'Kertas menghentikan gaya magnet.', why: 'Magnet menarik menembus kertas. Kalau tidak, selembar pun tidak akan tertahan.' },
          { text: 'Gaya magnetnya sudah habis terpakai.', why: 'Magnet tidak menjadi habis karena menahan sesuatu. Ambil tumpukan kertasnya, dan magnet menahan seperti semula.' },
          { text: 'Tumpukan kertas membuat jarak antara magnet dan pintu baja lebih lebar.', why: 'Jarak yang lebih lebar berarti tarikan yang lebih lemah, sehingga magnet tidak sanggup lagi menahan kertas.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students can say from their own table which materials a magnet pulls, and that being a metal is not enough.',
        time: '40 minutes: 5 to predict, 20 for the lab, 10 for the two magnets, 5 to talk.',
        before: [
          'Collect real things if you can: a magnet, a nail, a paper clip, kitchen foil, copper wire, a pencil, an eraser, some coins.',
          'Let everyone write a list of what will stick before the first test.',
          'Do not give small, very strong magnets to children. Swallowed magnets are dangerous.',
        ],
        during: [
          'Ask for the material each time, not only the name of the thing.',
          'Stop after the eight things from home. Ask: “Do magnets stick to metal?” Then change to the eight metals.',
          'In “Two magnets”, let students see the snap first. Only then use “Hold the magnets still” and the gap slider to read the force.',
        ],
        after: [
          'Draw two circles on the board, “metal” and “sticks”, with one inside the other. Let students put every tested thing in its place.',
          'Test the real things and compare. Coins are a good surprise: some are steel under a thin skin.',
        ],
        answers: [
          'Prediction and lab: of the eight things from home, only the iron nail and the steel paper clip stick. Of the eight metals, only iron, nickel and cobalt stick.',
          'Task 1: the nail sticks to both ends.',
          'Task 2: S to N and N to S pull. N to N and S to S push. When the magnets are let go, they start to slide by themselves at a gap of about 2.2 cm or less.',
          'Task 3: 0.62 newton at 1 cm, and half of it, 0.31 newton, at about 1.6 cm. More values: 1.37 at 0.5 cm, 0.22 at 2 cm, 0.10 at 3 cm, 0.06 at 4 cm and 4.96 when they touch.',
        ],
        listen: '“It is metal, so it sticks.” Ask the student to find a row in the table that is a metal and does not stick.',
        oneDevice: 'Show the picture to the whole class. Before each test everyone shows thumbs up or down. One student drags the thing, another one writes the table on the board.',
      },
      id: {
        goal: 'Siswa dapat menyebutkan dari tabelnya sendiri bahan apa yang ditarik magnet, dan bahwa logam saja tidak cukup.',
        time: '40 menit: 5 untuk prediksi, 20 untuk lab, 10 untuk dua magnet, 5 untuk diskusi.',
        before: [
          'Jika bisa, kumpulkan benda sungguhan: magnet, paku, klip kertas, aluminium foil, kawat tembaga, pensil, penghapus, beberapa uang logam.',
          'Minta semua siswa menulis daftar benda yang akan menempel sebelum uji pertama.',
          'Jangan memberikan magnet kecil yang sangat kuat kepada anak-anak. Magnet yang tertelan berbahaya.',
        ],
        during: [
          'Setiap kali tanyakan bahannya, bukan hanya nama bendanya.',
          'Berhenti setelah delapan benda dari rumah. Tanyakan: “Apakah magnet menempel pada logam?” Lalu ganti ke delapan logam.',
          'Pada “Dua magnet”, biarkan siswa melihat dulu bagaimana magnet melompat dan menempel. Setelah itu baru pakai “Tahan magnet agar diam” dan penggeser jarak untuk membaca gayanya.',
        ],
        after: [
          'Gambar dua lingkaran di papan tulis, “logam” dan “menempel”, yang satu di dalam yang lain. Minta siswa menaruh setiap benda yang diuji di tempatnya.',
          'Uji benda sungguhan dan bandingkan. Uang logam memberi kejutan: beberapa terbuat dari baja dengan lapisan tipis.',
        ],
        answers: [
          'Prediksi dan lab: dari delapan benda di rumah, hanya paku besi dan klip kertas dari baja yang menempel. Dari delapan logam, hanya besi, nikel, dan kobalt yang menempel.',
          'Tugas 1: paku menempel pada kedua ujung.',
          'Tugas 2: S ke N dan N ke S saling menarik. N ke N dan S ke S saling menolak. Jika dilepas, magnet mulai bergeser sendiri pada jarak sekitar 2,2 cm atau kurang.',
          'Tugas 3: 0,62 newton pada 1 cm, dan setengahnya, 0,31 newton, pada sekitar 1,6 cm. Nilai lain: 1,37 pada 0,5 cm, 0,22 pada 2 cm, 0,10 pada 3 cm, 0,06 pada 4 cm, dan 4,96 ketika bersentuhan.',
        ],
        listen: '“Ini logam, jadi menempel.” Minta siswa mencari baris di tabel yang berisi logam tetapi tidak menempel.',
        oneDevice: 'Tampilkan gambarnya untuk seluruh kelas. Sebelum setiap uji, semua siswa mengacungkan jempol ke atas atau ke bawah. Satu siswa menyeret bendanya, siswa lain menulis tabel di papan tulis.',
      },
    },
  },
};
