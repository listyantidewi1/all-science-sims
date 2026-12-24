// Long-form text for the sim page aside, kept out of manifest.js.

/** Twelve sugar particles and thirty water particles in a round lens; the same ones in all three pictures. */
function lens(cx, cy, R, stage) {
  let seed = 11;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const place = [[-3, 0], [-1, 0], [1, 0], [3, 0], [-2, 1], [0, 1], [2, 1], [-3, 2], [-1, 2], [1, 2], [3, 2], [0, 3]], loose = [4, 7, 8, 9, 10, 11];
  const list = place.map(([a, b], i) => {
    const fixed = stage === 0 || (stage === 1 && !loose.includes(i));
    if (fixed) return { s: true, fixed, x: a * 7.6, y: R - 13 - b * 13 };
    const t = i * 2.4 + 0.5, d = (stage === 1 ? 0.62 : 0.86) * R * Math.sqrt((i + 0.6) / 12);
    return { s: true, x: Math.cos(t) * d, y: Math.sin(t) * d - (stage === 1 ? 14 : 0) };
  });
  for (let i = 0; i < 30; i++) list.push({ x: (rnd() - 0.5) * 1.5 * R, y: (rnd() - 0.5) * 1.5 * R - (stage < 2 ? 14 : 0) });
  const r = (p) => (p.s ? 7.6 : 5);
  for (let n = 0; n < 220; n++) {
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
      const a = list[i], b = list[j], x = b.x - a.x, y = b.y - a.y, d = Math.hypot(x, y) || 0.1, want = r(a) + r(b) + (a.fixed && b.fixed ? 0 : 3.4);
      if (d >= want || (a.fixed && b.fixed)) continue;
      const push = (want - d) / 2;
      if (!a.fixed) { a.x -= (x / d) * push; a.y -= (y / d) * push; }
      if (!b.fixed) { b.x += (x / d) * push; b.y += (y / d) * push; }
    }
    for (const p of list) { const d = Math.hypot(p.x, p.y), most = R - r(p) - 2; if (!p.fixed && d > most) { p.x *= most / d; p.y *= most / d; } }
  }
  const hex = (x, y) => Array.from({ length: 6 }, (_, i) => `${(x + 7.4 * Math.cos((i * Math.PI) / 3 + 0.52)).toFixed(1)},${(y + 7.4 * Math.sin((i * Math.PI) / 3 + 0.52)).toFixed(1)}`).join(' ');
  return `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#0d2536" stroke="#94a3b8" stroke-width="2.5"/>${list.map((p) => (p.s
    ? `<polygon points="${hex(cx + p.x, cy + p.y)}" fill="#fff3d6" stroke="#c98a1b" stroke-width="1.6"/>`
    : `<circle cx="${(cx + p.x).toFixed(1)}" cy="${(cy + p.y).toFixed(1)}" r="4.8" fill="#3f9fdc"/>`)).join('')}`;
}

export default {
  objectives: {
    en: [
      'Use a scale to find out whether sugar is still there when you cannot see it any more.',
      'Tell things that dissolve in water from things that do not.',
      'Find out what makes sugar dissolve faster, by changing one thing at a time.',
      'Measure how much sugar or salt the water can hold.',
    ],
    id: [
      'Memakai timbangan untuk menyelidiki apakah gula masih ada saat sudah tidak terlihat.',
      'Membedakan bahan yang larut dalam air dan yang tidak larut.',
      'Menyelidiki apa yang membuat gula lebih cepat larut, dengan mengubah satu hal saja setiap kali.',
      'Mengukur berapa banyak gula atau garam yang bisa ditampung air.',
    ],
  },
  tryThis: {
    en: [
      'Drop one sugar cube into the water and wait until you cannot see it. Read the scale before, during and after. Where is the sugar now? Switch on the particle lens and check your idea.',
      'Test salt, sand, flour and oil, each in fresh water. Which of them dissolve? How can you tell?',
      'How much salt can the water hold at 20 °C, and how much at 60 °C? Find out the same for granulated sugar. What is different?',
    ],
    id: [
      'Masukkan satu kubus gula ke air dan tunggu sampai tidak terlihat lagi. Baca timbangan sebelum, selama, dan sesudahnya. Di mana gulanya sekarang? Nyalakan lensa partikel dan periksa dugaanmu.',
      'Uji garam, pasir, tepung, dan minyak, masing-masing dalam air baru. Mana yang larut? Bagaimana kamu bisa tahu?',
      'Berapa banyak garam yang bisa ditampung air pada 20 °C, dan berapa pada 60 °C? Cari tahu hal yang sama untuk gula pasir. Apa bedanya?',
    ],
  },

  learn: {
    background: {
      en: [
        'Put sugar into water and after a while you cannot see it any more. It is not gone. Sugar is made of particles, far too small to see. In a grain they sit close together. The water particles pull them loose, one after the other, and the sugar particles spread out between the water particles. We say: the sugar dissolves. The clear mixture is called a solution.',
        'How do we know that the sugar is still there? The water tastes sweet, and the scale shows water and sugar together, just as before. When the water of a salt solution dries up, white salt is left.',
        'Dissolving is not melting. Melting needs only heat: ice becomes water, chocolate becomes soft. Dissolving needs a liquid, such as water, and it also happens in cold water. To make dry sugar run in a pan you need around 190 °C, much hotter than boiling water, and it turns brown there.',
        'Water works on the outside of a piece. Crush the piece, and it has much more outside. Stirring brings fresh water to the sugar. In warm water the particles move faster. All three save time. But every amount of water can only hold so much. When it is full, the rest stays at the bottom. We call such a solution saturated. Then only more water, or for sugar also warmer water, helps.',
        'Some things do not dissolve in water. Sand sinks. Flour makes the water cloudy, because its tiny grains float about in it, and later they settle. Oil gathers on top of the water.',
      ],
      id: [
        'Masukkan gula ke air, dan setelah beberapa lama gulanya tidak terlihat lagi. Gula itu tidak hilang. Gula tersusun dari partikel yang jauh terlalu kecil untuk dilihat. Di dalam sebutir gula, partikelnya tersusun rapat. Partikel air menarik partikel gula itu lepas satu demi satu, lalu partikel gula menyebar di antara partikel air. Kita katakan: gulanya larut. Campuran yang bening itu disebut larutan.',
        'Dari mana kita tahu gulanya masih ada? Airnya terasa manis, dan timbangan menunjukkan air dan gula bersama-sama, sama seperti sebelumnya. Kalau air dari larutan garam mengering, garam putihnya tertinggal.',
        'Larut tidak sama dengan meleleh. Untuk meleleh hanya perlu panas: es menjadi air, cokelat menjadi lembek. Untuk larut perlu zat cair, misalnya air, dan ini terjadi juga di air dingin. Supaya gula kering mencair di wajan, perlu suhu sekitar 190 °C, jauh lebih panas daripada air mendidih, dan gulanya menjadi cokelat.',
        'Air bekerja pada bagian luar sepotong gula. Kalau potongan itu dihancurkan, bagian luarnya menjadi jauh lebih banyak. Mengaduk membawa air baru ke gula. Di air hangat, partikel bergerak lebih cepat. Ketiganya menghemat waktu. Tetapi segelas air hanya bisa menampung gula sampai batas tertentu. Kalau sudah penuh, sisanya tinggal di dasar. Larutan seperti itu disebut larutan jenuh. Setelah itu, yang bisa membantu hanya air tambahan, atau untuk gula juga air yang lebih hangat.',
        'Ada bahan yang tidak larut dalam air. Pasir tenggelam. Tepung membuat air keruh, karena butir-butir kecilnya melayang di dalam air, lalu mengendap. Minyak berkumpul di atas air.',
      ],
    },
    figure: {
      caption: {
        en: 'The same 12 sugar particles (six-sided) and 30 water particles (round) three times. First the sugar particles sit together in a grain. Then the water pulls them loose. At the end they are spread out: all 12 are still there. This is a model: real particles are far smaller, and there are far more of them.',
        id: 'Dua belas partikel gula (bersegi enam) dan 30 partikel air (bulat) yang sama, digambar tiga kali. Mula-mula partikel gula tersusun rapat dalam sebutir gula. Lalu air menariknya lepas. Akhirnya partikel gula menyebar: kedua belasnya masih ada. Ini sebuah model: partikel sebenarnya jauh lebih kecil dan jauh lebih banyak.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const text = (x, y, a, b) => `<text x="${x}" y="${y}">${a}</text>${b ? `<text x="${x}" y="${y + 19}">${b}</text>` : ''}`;
        const arrow = (x) => `<path d="M${x - 5} 74 h7 m-4.5 -5 l5 5 l-5 5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
        return `<svg viewBox="0 0 400 214" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Three round pictures: 12 sugar particles in a grain, half of them loose, and all 12 spread out between water particles', 'Tiga gambar bulat: 12 partikel gula dalam sebutir gula, separuhnya lepas, dan ke-12 partikel menyebar di antara partikel air')}">
  <style>text{font:600 16.5px system-ui,sans-serif;fill:currentColor;text-anchor:middle}</style>
  ${lens(66, 74, 60, 0)}${lens(200, 74, 60, 1)}${lens(334, 74, 60, 2)}
  ${arrow(133)}${arrow(267)}
  ${text(66, 157, L('in the grain', 'dalam butiran'))}${text(200, 157, L('dissolving', 'sedang larut'))}${text(334, 157, L('dissolved', 'sudah larut'))}
  <polygon points="42,194 49,198 49,206 42,210 35,206 35,198" fill="#fff3d6" stroke="#c98a1b" stroke-width="1.6"/><circle cx="226" cy="202" r="6" fill="#3f9fdc"/>
  <text x="58" y="207" style="text-anchor:start">${L('sugar particle', 'partikel gula')}</text><text x="240" y="207" style="text-anchor:start">${L('water particle', 'partikel air')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Dissolving means: a thing breaks up into particles too small to see, and they spread out in the water.',
        'Nothing is lost. Water and sugar together weigh the same before and after.',
        'Dissolving is not melting. It also happens in cold water, but it needs a liquid.',
        'Small pieces, stirring and warm water make sugar and salt dissolve faster.',
        'Water can only hold a certain amount. Then the solution is saturated, and the rest stays at the bottom.',
        'Warm water can hold much more sugar than cold water, but hardly more salt.',
      ],
      id: [
        'Larut berarti: suatu bahan terpisah menjadi partikel yang terlalu kecil untuk dilihat, dan partikel itu menyebar di dalam air.',
        'Tidak ada yang hilang. Berat air dan gula bersama-sama tetap sama sebelum dan sesudahnya.',
        'Larut tidak sama dengan meleleh. Larut terjadi juga di air dingin, tetapi perlu zat cair.',
        'Potongan kecil, pengadukan, dan air hangat membuat gula dan garam lebih cepat larut.',
        'Air hanya bisa menampung gula atau garam sampai batas tertentu. Setelah itu larutannya jenuh, dan sisanya tinggal di dasar.',
        'Air hangat bisa menampung jauh lebih banyak gula daripada air dingin, tetapi garamnya hampir tidak bertambah.',
      ],
    },
    vocabulary: {
      en: [
        ['To dissolve', 'To break up into particles too small to see that spread out in a liquid.'],
        ['Solution', 'A clear mixture of a liquid and something that has dissolved in it, such as sugar water.'],
        ['Particle', 'One of the tiny bits that everything is made of. No ordinary microscope shows it.'],
        ['Saturated', 'Full: this solution cannot dissolve any more of that thing.'],
        ['To melt', 'To turn from solid to liquid because of heat, without any water.'],
        ['Fair test', 'A test in which you change only one thing and keep the rest the same.'],
      ],
      id: [
        ['Larut', 'Terpisah menjadi partikel yang terlalu kecil untuk dilihat dan menyebar di dalam zat cair.'],
        ['Larutan', 'Campuran bening dari zat cair dan bahan yang larut di dalamnya, misalnya air gula.'],
        ['Partikel', 'Bagian sangat kecil yang menyusun semua benda. Mikroskop biasa pun tidak bisa menunjukkannya.'],
        ['Jenuh', 'Penuh: larutan ini tidak bisa melarutkan bahan itu lagi.'],
        ['Meleleh', 'Berubah dari padat menjadi cair karena panas, tanpa air.'],
        ['Uji yang adil', 'Percobaan yang hanya mengubah satu hal, sedangkan yang lain tetap sama.'],
      ],
    },
    misconceptions: {
      en: [
        ['When sugar dissolves, it is gone.', 'It is still there, in particles too small to see. The water tastes sweet, and the scale still shows the sugar.'],
        ['Sugar melts in water.', 'Melting needs only heat. In water the sugar dissolves, also when the water is cold.'],
        ['If you stir long enough, any amount of sugar dissolves.', 'Stirring only saves time. When the water is saturated, stirring does not help any more.'],
        ['Flour dissolves, because it spreads all through the water.', 'The water becomes cloudy: the grains of flour are still big enough to stop the light. They settle when you wait. A solution is clear.'],
      ],
      id: [
        ['Kalau gula larut, gulanya hilang.', 'Gulanya masih ada, dalam bentuk partikel yang terlalu kecil untuk dilihat. Airnya terasa manis, dan timbangan masih menunjukkan gulanya.'],
        ['Gula meleleh di dalam air.', 'Untuk meleleh hanya perlu panas. Di dalam air gula larut, juga kalau airnya dingin.'],
        ['Kalau diaduk cukup lama, gula sebanyak apa pun akan larut.', 'Mengaduk hanya menghemat waktu. Kalau airnya sudah jenuh, mengaduk tidak membantu lagi.'],
        ['Tepung larut, karena menyebar ke seluruh air.', 'Airnya menjadi keruh: butir tepung masih cukup besar untuk menahan cahaya. Butir itu mengendap kalau ditunggu. Larutan itu bening.'],
      ],
    },
    realWorld: {
      en: [
        'Sea water is a solution of salt. In salt ponds the sun dries up the water, and the salt is left.',
        'Syrup is water with very much sugar in it. It is cooked hot, so that the water can hold so much.',
        'Fine sugar is used for cold drinks, because it dissolves quickly there.',
        'River water after rain is brown and cloudy: the soil in it has not dissolved. In a jar it settles to the bottom.',
      ],
      id: [
        'Air laut adalah larutan garam. Di tambak garam, matahari mengeringkan airnya, dan garamnya tertinggal.',
        'Sirop adalah air dengan sangat banyak gula. Sirop dimasak panas, supaya airnya bisa menampung gula sebanyak itu.',
        'Untuk minuman dingin orang memakai gula yang halus, karena lebih cepat larut.',
        'Air sungai sesudah hujan berwarna cokelat dan keruh: tanah di dalamnya tidak larut. Di dalam stoples, tanah itu mengendap ke dasar.',
      ],
    },
    questions: {
      en: [
        { q: 'You drink tea with sugar from the top of the glass without stirring, and it is hardly sweet. The last sip is very sweet. Why?', a: 'The sugar dissolved at the bottom, where it lay. Without stirring, its particles spread very slowly, so the sweet part stays below. Stirring mixes them through the whole glass.' },
        { q: 'Salt water stands in a flat dish in the sun for some days. What do you see at the end, and what does that show?', a: 'White salt is left in the dish. Only the water has gone into the air. So the salt was in the water all the time.' },
        { q: 'How could you separate sand and salt that got mixed up?', a: 'Put the mixture into water and stir: the salt dissolves, the sand does not. Pour the water through a cloth, which holds the sand back. Let the water dry up, and the salt is left.' },
      ],
      id: [
        { q: 'Kamu minum teh bergula dari bagian atas gelas tanpa mengaduknya, dan rasanya hampir tidak manis. Tegukan terakhir sangat manis. Mengapa?', a: 'Gulanya larut di dasar, tempat gula itu berada. Tanpa diaduk, partikelnya menyebar sangat lambat, sehingga bagian yang manis tetap di bawah. Mengaduk mencampurnya ke seluruh gelas.' },
        { q: 'Air garam dibiarkan di piring datar di bawah matahari selama beberapa hari. Apa yang akhirnya terlihat, dan apa artinya?', a: 'Garam putih tertinggal di piring. Hanya airnya yang pergi ke udara. Jadi, garam itu ada di dalam air sepanjang waktu.' },
        { q: 'Bagaimana cara memisahkan pasir dan garam yang tercampur?', a: 'Masukkan campuran itu ke air dan aduk: garamnya larut, pasirnya tidak. Tuangkan airnya melalui kain yang menahan pasir. Biarkan airnya mengering, dan garamnya tertinggal.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Use the sim: put 50 g of salt into fresh water at 20 °C and stir until the clock stops. How much salt is left at the bottom?', options: [
          { text: '0 g', why: 'Look at the bottom of the glass when the clock has stopped, and read “not dissolved” under the picture.' },
          { text: '14 g', right: true, why: 'Yes. 36 g have dissolved, then the water is saturated. 50 g − 36 g = 14 g stay at the bottom.' },
          { text: '36 g', why: 'That is the part that has dissolved. The question asks for the rest.' },
          { text: '50 g', why: 'Salt does dissolve in water: 100 g of water can hold a part of it.' },
        ] },
        { q: 'A jug holds 500 g of water. You stir 20 g of sugar into it until you cannot see the sugar any more. What do water and sugar weigh together now?', options: [
          { text: '500 g', why: 'Then the sugar would weigh nothing. But it is still in the water, only too fine to see.' },
          { text: 'A little less than 500 g', why: 'Nothing has left the jug, so the mass cannot get smaller.' },
          { text: '520 g', right: true, why: 'Yes: 500 g + 20 g. Dissolving does not take anything away.' },
        ] },
        { q: 'Rina stirs sugar into cold water. After a minute the water is clear and she sees no sugar. What has happened to the sugar?', options: [
          { text: 'It has dissolved: its particles have spread out in the water.', right: true, why: 'Yes. They are too small to see, but you can taste them.' },
          { text: 'It has melted.', why: 'Melting needs heat, and dry sugar only melts far above the temperature of boiling water. This water is cold.' },
          { text: 'It has turned into water.', why: 'Sugar particles stay sugar particles. When the water dries up, the sugar is left.' },
          { text: 'It has disappeared.', why: 'You cannot see it, but the water tastes sweet, and the scale would still show the sugar.' },
        ] },
        { q: 'Budi stirs sugar into cold tea until no more dissolves. Some sugar still lies at the bottom. What lets him dissolve this rest too?', options: [
          { text: 'Stirring for ten more minutes', why: 'The tea is saturated. Stirring only makes dissolving faster, it does not make room for more.' },
          { text: 'Crushing the rest into powder', why: 'Powder dissolves faster, but this tea is full. It cannot hold more, however fine the sugar is.' },
          { text: 'Adding more sugar', why: 'Then even more lies at the bottom: the tea is already full.' },
          { text: 'Warming the tea', right: true, why: 'Yes. Warm water can hold much more sugar than cold water. More tea would help as well.' },
        ] },
      ],
      id: [
        { q: 'Pakai simulasi: masukkan 50 g garam ke air baru bersuhu 20 °C dan aduk sampai jam berhenti. Berapa garam yang tertinggal di dasar?', options: [
          { text: '0 g', why: 'Lihat dasar gelas saat jam sudah berhenti, dan baca “tidak larut” di bawah gambar.' },
          { text: '14 g', right: true, why: 'Ya. Yang larut 36 g, lalu airnya jenuh. 50 g − 36 g = 14 g tinggal di dasar.' },
          { text: '36 g', why: 'Itu bagian yang larut. Yang ditanyakan sisanya.' },
          { text: '50 g', why: 'Garam larut dalam air: 100 g air bisa menampung sebagian garam itu.' },
        ] },
        { q: 'Sebuah teko berisi 500 g air. Kamu mengaduk 20 g gula ke dalamnya sampai gulanya tidak terlihat lagi. Berapa berat air dan gula bersama-sama sekarang?', options: [
          { text: '500 g', why: 'Kalau begitu, gulanya tidak punya berat. Padahal gula itu masih ada di dalam air, hanya terlalu halus untuk dilihat.' },
          { text: 'Sedikit kurang dari 500 g', why: 'Tidak ada yang keluar dari teko, jadi beratnya tidak mungkin berkurang.' },
          { text: '520 g', right: true, why: 'Ya: 500 g + 20 g. Saat larut, tidak ada yang hilang.' },
        ] },
        { q: 'Rina mengaduk gula ke dalam air dingin. Setelah satu menit airnya bening dan gulanya tidak terlihat. Apa yang terjadi pada gulanya?', options: [
          { text: 'Gulanya larut: partikelnya menyebar di dalam air.', right: true, why: 'Ya. Partikelnya terlalu kecil untuk dilihat, tetapi rasanya manis.' },
          { text: 'Gulanya meleleh.', why: 'Untuk meleleh perlu panas, dan gula kering baru meleleh jauh di atas suhu air mendidih. Air ini dingin.' },
          { text: 'Gulanya berubah menjadi air.', why: 'Partikel gula tetap partikel gula. Kalau airnya mengering, gulanya tertinggal.' },
          { text: 'Gulanya lenyap.', why: 'Gulanya tidak terlihat, tetapi airnya terasa manis, dan timbangan masih akan menunjukkan gula itu.' },
        ] },
        { q: 'Budi mengaduk gula ke dalam teh dingin sampai tidak ada lagi yang larut. Masih ada gula di dasar. Apa yang bisa melarutkan sisa itu juga?', options: [
          { text: 'Mengaduk sepuluh menit lagi', why: 'Tehnya sudah jenuh. Mengaduk hanya mempercepat, tidak membuat tempat untuk gula tambahan.' },
          { text: 'Menghancurkan sisanya menjadi halus', why: 'Gula halus lebih cepat larut, tetapi teh ini sudah penuh. Sehalus apa pun gulanya, tehnya tidak bisa menampung lagi.' },
          { text: 'Menambahkan gula lagi', why: 'Sisa di dasar malah bertambah: tehnya sudah penuh.' },
          { text: 'Menghangatkan tehnya', right: true, why: 'Ya. Air hangat bisa menampung jauh lebih banyak gula daripada air dingin. Menambah teh juga membantu.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students show with a scale that dissolved sugar is still there, and find out with fair tests what changes the speed of dissolving and what changes the amount that dissolves.',
        time: 'Two lessons of 35 minutes. First lesson: the sugar cube on the scale, and lab steps 1 to 4. Second lesson: lab steps 5 and 6, the conclusion and the quiz.',
        before: [
          'Show a real sugar cube and a glass of water. Ask: “Where will the sugar be in ten minutes?” Collect the answers on the board and do not judge them yet.',
          'Let every student write the prediction before the first test.',
        ],
        during: [
          'Groups of two or three: one sets the sim, one reads the clock, one records. After each test they press Fresh water.',
          'Ask before every step: “What do you change? What stays the same?”',
          'In steps 5 and 6 the time column shows a dash, because several portions went in. The column “Dissolved” counts there.',
        ],
        after: [
          'Come back to the question at the start. Which readings of the scale answer it?',
          'Do it for real if you can: a glass of warm water, a glass of cold water, a spoon of sugar in each, no stirring. Use water that is warm to the hand, not hot. Real times differ from the sim, but the order should be the same. Powdered sugar from a shop often contains some starch, which makes the water a little cloudy.',
        ],
        answers: [
          'Lab, times: sugar cube 7:55, granulated sugar 3:36, powdered sugar 1:16, sugar cube stirred 1:35, sugar cube at 80 °C 0:51 (a second more or less is possible).',
          'Lab, amounts: 202 g of sugar at 20 °C, 289 g at 60 °C. At 20 °C it takes 5 portions of 50 g until some stays (4 portions, 200 g, just dissolve), at 60 °C it takes 6.',
          'Prediction: smaller pieces, stirring and warmth all make it faster. Only warmth lets the water hold more.',
          'Try this 1: the scale shows 100 g, then 105 g during and after. The sugar is spread out in the water.',
          'Try this 2: only salt dissolves; the water is clear again and nothing lies at the bottom. Sand stays at the bottom, flour makes the water cloudy and settles, oil gathers on top.',
          'Try this 3: salt 36 g at 20 °C and 37 g at 60 °C; sugar 202 g and 289 g. Warmth hardly helps with salt, but a lot with sugar.',
        ],
        listen: '“It has melted” and “it is gone”. Ask back: “Was the water hot? What does the scale say?” Also “stir longer, then it will all dissolve” when the water is saturated.',
        oneDevice: 'Show the sim on the wall. For each test the class first votes: faster, slower or the same? One student sets it, all count the time, one writes the table on the board. Let a new student read the scale each time.',
      },
      id: {
        goal: 'Murid menunjukkan dengan timbangan bahwa gula yang larut masih ada, dan menyelidiki dengan uji yang adil apa yang mengubah kecepatan larut dan apa yang mengubah banyaknya bahan yang larut.',
        time: 'Dua jam pelajaran (2 × 35 menit). Pelajaran pertama: gula kubus di atas timbangan, dan langkah lab 1 sampai 4. Pelajaran kedua: langkah 5 dan 6, kesimpulan, dan kuis.',
        before: [
          'Tunjukkan gula kubus sungguhan (atau sebongkah kecil gula) dan segelas air. Tanyakan: “Di mana gulanya sepuluh menit lagi?” Tulis jawaban murid di papan dan jangan dinilai dulu.',
          'Minta setiap murid menulis prediksi sebelum percobaan pertama.',
        ],
        during: [
          'Kelompok dua atau tiga orang: satu mengatur simulasi, satu membaca jam, satu mencatat. Sesudah setiap uji mereka menekan Air baru.',
          'Sebelum setiap langkah tanyakan: “Apa yang kamu ubah? Apa yang tetap sama?”',
          'Pada langkah 5 dan 6 kolom waktu berisi tanda strip, karena gulanya masuk beberapa kali. Di sana yang penting kolom “Larut”.',
        ],
        after: [
          'Kembali ke pertanyaan di awal. Angka timbangan mana yang menjawabnya?',
          'Kalau bisa, lakukan sungguhan: segelas air hangat, segelas air dingin, masing-masing sesendok gula, tanpa diaduk. Pakai air suam-suam kuku, bukan air panas. Waktu sebenarnya berbeda dari simulasi, tetapi urutannya seharusnya sama. Gula halus dari toko sering mengandung sedikit pati, sehingga airnya agak keruh.',
        ],
        answers: [
          'Lab, waktu: gula kubus 7:55, gula pasir 3:36, gula halus 1:16, gula kubus diaduk 1:35, gula kubus pada 80 °C 0:51 (bisa berbeda satu detik).',
          'Lab, banyaknya: 202 g gula pada 20 °C, 289 g pada 60 °C. Pada 20 °C perlu 5 kali 50 g sampai ada yang tersisa (4 kali, yaitu 200 g, masih larut semua), pada 60 °C perlu 6 kali.',
          'Prediksi: potongan lebih kecil, pengadukan, dan suhu yang lebih tinggi membuatnya lebih cepat. Hanya suhu yang membuat air bisa menampung lebih banyak.',
          'Coba ini 1: timbangan menunjukkan 100 g, lalu 105 g selama dan sesudah gula larut. Gulanya menyebar di dalam air.',
          'Coba ini 2: hanya garam yang larut; airnya bening lagi dan tidak ada yang tinggal di dasar. Pasir tetap di dasar, tepung membuat air keruh lalu mengendap, minyak berkumpul di atas.',
          'Coba ini 3: garam 36 g pada 20 °C dan 37 g pada 60 °C; gula 202 g dan 289 g. Untuk garam, suhu hampir tidak berpengaruh, tetapi untuk gula pengaruhnya besar.',
        ],
        listen: '“Gulanya meleleh” dan “gulanya hilang”. Tanyakan balik: “Apakah airnya panas? Berapa angka di timbangan?” Juga “aduk saja lebih lama, nanti larut semua” padahal airnya sudah jenuh.',
        oneDevice: 'Tampilkan simulasi di dinding. Sebelum setiap uji, kelas menebak dulu: lebih cepat, lebih lambat, atau sama? Satu murid mengatur, semua mengamati jamnya, satu murid menulis tabel di papan. Minta murid yang berbeda membaca timbangan setiap kali.',
      },
    },
  },
};
