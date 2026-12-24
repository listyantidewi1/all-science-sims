// Long-form text for the sim page, written for students of grades 5 and 6 and their teachers.
import { NORMAL, pond, step } from './model.js';

/** Oxygen through one day, from 6 to 6, after 60 days: points of a line on a field of w × h, 0 to `top` mg/L. */
function dayLine(fert, x, y, w, h, top) {
  const p = pond(), s = { ...NORMAL, fert };
  while (p.day < 61.25 - 1e-6) step(p, s);
  const points = [[0, p.oxygen]];
  for (let i = 1; i <= 48; i++) { step(p, s); points.push([i / 48, p.oxygen]); }
  return points.map(([a, o]) => `${(x + a * w).toFixed(1)},${(y + h - (o / top) * h).toFixed(1)}`).join(' ');
}

export default {
  objectives: {
    en: [
      'Sort the parts of a pond into living (biotic) and non-living (abiotic), and give a reason.',
      'Read the arrows from what is eaten to the eater, and use them to explain why others change when one part of the pond changes.',
      'Read from a graph how the oxygen in the water changes during a day and a night.',
      'Find out in a fair test what fertiliser does to the small fish.',
    ],
    id: [
      'Mengelompokkan bagian-bagian kolam menjadi hidup (biotik) dan tidak hidup (abiotik) dengan alasannya.',
      'Membaca panah dari yang dimakan ke pemakannya, dan memakainya untuk menjelaskan mengapa yang lain ikut berubah kalau satu bagian kolam berubah.',
      'Membaca dari grafik bagaimana oksigen di dalam air berubah selama satu hari satu malam.',
      'Mencari tahu pengaruh pupuk pada ikan wader lewat percobaan yang adil.',
    ],
  },
  tryThis: {
    en: [
      'Tap all 12 parts of the picture and decide each time: alive or not alive? Which part was the hardest? Write down the reason that settled it.',
      'Switch on “Show who eats whom”. Choose “All snakeheads are gone”. First predict from the arrows: more or fewer small fish, water fleas and algae? Then press “30 days” twice and compare.',
      'Choose “Fertiliser is washed in” and press “30 days” twice. Then press “One day and night” and compare your line with the dashed line of a normal pond. At what time is the oxygen highest, and at what time lowest?',
    ],
    id: [
      'Ketuk ke-12 bagian gambar dan tentukan setiap kali: hidup atau tidak hidup? Bagian mana yang paling sulit? Tulis alasan yang membuatmu yakin.',
      'Nyalakan “Tunjukkan siapa memakan siapa”. Pilih “Semua ikan gabus hilang”. Tebak dulu dari panahnya: ikan wader, kutu air, dan alga menjadi lebih banyak atau lebih sedikit? Lalu tekan “30 hari” dua kali dan bandingkan.',
      'Pilih “Pupuk hanyut ke kolam” dan tekan “30 hari” dua kali. Lalu tekan “Satu hari satu malam” dan bandingkan garisnya dengan garis putus-putus kolam biasa. Pukul berapa oksigen paling tinggi, dan pukul berapa paling rendah?',
    ],
  },

  learn: {
    background: {
      en: [
        'A pond is an ecosystem: living and non-living parts that belong together. The living parts are called biotic, for example algae, fish and bacteria. The non-living parts are called abiotic, for example light, water, oxygen and stones. Algae and water plants make their own food with sunlight, so they are producers. Animals must eat, so they are consumers. Bacteria live on what has died, so they are decomposers.',
        'Fish breathe too, but under water. They take oxygen out of the water with their gills. This oxygen comes from two places: a little goes from the air into the water at the surface, and in the light algae and water plants make a lot of it. All living things use oxygen up, the algae and the bacteria as well, by day and by night. In the dark nobody makes any. So the oxygen falls all night long and is lowest around sunrise.',
        'Fertiliser helps rice to grow, and it helps algae too. When rain washes it into a pond, the water turns green. By day such a pond has even more oxygen than a clear one. But at night there are very many algae that breathe and very many bacteria that live on dead algae. Before sunrise there can be almost no oxygen left. The small fish then gasp at the surface, and many suffocate. Dense algae also take the light away from the plants on the bottom.',
        'How true is this simulation? The directions are right, the exact numbers are not measured in one real pond. They come from a calculation with values that were chosen to fit a warm, shallow pond of 20 m × 20 m. The sun always rises at 6 and sets at 18, and there is no wind and no rain. The animals are not drawn to the same scale. Real rasboras also eat algae and bits of plants. A real pond has many more kinds: frogs, shrimps, dragonfly larvae. With more kinds, a real pond often changes less.',
      ],
      id: [
        'Kolam adalah sebuah ekosistem: bagian yang hidup dan yang tidak hidup dan saling berhubungan. Bagian yang hidup disebut biotik, misalnya alga, ikan, dan bakteri. Bagian yang tidak hidup disebut abiotik, misalnya cahaya, air, oksigen, dan batu. Alga dan tumbuhan air membuat makanannya sendiri dengan cahaya matahari, jadi disebut produsen. Hewan harus makan, jadi disebut konsumen. Bakteri hidup dari yang sudah mati, jadi disebut pengurai.',
        'Ikan juga bernapas, tetapi di dalam air. Ikan mengambil oksigen dari air dengan insangnya. Oksigen itu datang dari dua tempat: sedikit masuk dari udara lewat permukaan air, dan banyak dihasilkan alga dan tumbuhan air ketika terang. Semua makhluk hidup memakai oksigen, juga alga dan bakteri, siang dan malam. Dalam gelap tidak ada yang menghasilkannya. Jadi oksigen turun sepanjang malam dan paling rendah menjelang atau saat matahari terbit.',
        'Pupuk membantu padi tumbuh, tetapi juga membantu alga. Kalau hujan menghanyutkannya ke kolam, airnya menjadi hijau. Pada siang hari oksigen di kolam seperti ini bahkan lebih banyak daripada di kolam yang jernih. Namun pada malam hari ada sangat banyak alga yang bernapas dan sangat banyak bakteri yang hidup dari alga mati. Menjelang matahari terbit oksigennya bisa hampir habis. Ikan wader lalu megap-megap di permukaan, dan banyak yang mati lemas. Alga yang rapat juga menghalangi cahaya untuk tumbuhan di dasar kolam.',
        'Seberapa mirip simulasi ini dengan kenyataan? Arah perubahannya benar, tetapi angkanya bukan hasil pengukuran di satu kolam sungguhan. Angka itu berasal dari hitungan dengan nilai yang dipilih supaya cocok untuk kolam dangkal dan hangat berukuran 20 m × 20 m. Matahari selalu terbit pukul 6 dan terbenam pukul 18, tidak ada angin dan hujan. Ukuran hewan pada gambar tidak sebanding satu sama lain. Ikan wader sungguhan juga memakan alga dan sisa tumbuhan. Di kolam sungguhan ada lebih banyak jenis: katak, udang, larva capung. Dengan lebih banyak jenis, kolam sungguhan sering lebih stabil.',
      ],
    },
    figure: {
      caption: {
        en: 'Oxygen in the water from one morning to the next, calculated with the model of this simulation after 60 days. Green: the normal pond. Blue: the pond with 2 kg of fertiliser each week. In the red strip small fish suffocate.',
        id: 'Oksigen di dalam air dari pagi sampai pagi berikutnya, dihitung dengan model simulasi ini setelah 60 hari. Hijau: kolam biasa. Biru: kolam dengan 2 kg pupuk setiap minggu. Di jalur merah ikan wader mati lemas.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en), x = 44, y = 48, w = 340, h = 200, top = 12, Y = (v) => y + h - (v / top) * h;
        const clock = ['06', '12', '18', '24', '06'].map((t, i) => `<text x="${x + (w * i) / 4 + (i === 4 ? 10 : i ? 0 : -10)}" y="${y + h + 20}" text-anchor="${i === 4 ? 'end' : i ? 'middle' : 'start'}">${t}${L(':', '.')}00</text>`).join('');
        const lines = [0, 2, 4, 6, 8, 10, 12].map((v) => `<path d="M${x} ${Y(v)}H${x + w}" stroke="currentColor" stroke-opacity=".18"/><text x="${x - 8}" y="${Y(v) + 5}" text-anchor="end">${v}</text>`).join('');
        return `
<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Graph: in both ponds the oxygen rises from sunrise until late afternoon and falls during the night. With fertiliser it rises higher by day and falls lower by night, into the strip where small fish suffocate.', 'Grafik: di kedua kolam oksigen naik dari matahari terbit sampai sore dan turun sepanjang malam. Dengan pupuk, oksigen naik lebih tinggi pada siang hari dan turun lebih rendah pada malam hari, sampai ke jalur tempat ikan wader mati lemas.')}">
  <style>text{font:600 16px system-ui,sans-serif;fill:currentColor}</style>
  <rect x="${x + w / 2}" y="${y}" width="${w / 2}" height="${h}" fill="#3b4a86" fill-opacity=".22"/>
  <rect x="${x}" y="${Y(2.2)}" width="${w}" height="${y + h - Y(2.2)}" fill="#e03131" fill-opacity=".22"/>
  ${lines}
  <text x="6" y="16">${L('Oxygen (mg/L)', 'Oksigen (mg/L)')}</text>
  <text x="${x + w / 4}" y="40" text-anchor="middle">${L('day', 'siang')}</text><text x="${x + (3 * w) / 4}" y="40" text-anchor="middle">${L('night', 'malam')}</text>
  <polyline points="${dayLine(0, x, y, w, h, top)}" fill="none" stroke="#2f9e44" stroke-width="3.4"/>
  <polyline points="${dayLine(2, x, y, w, h, top)}" fill="none" stroke="#1c7ed6" stroke-width="3.4"/>
  ${clock}
  <g transform="translate(0 294)"><path d="M20 -5h22" stroke="#2f9e44" stroke-width="4"/><text x="48" y="0">${L('normal pond', 'kolam biasa')}</text><path d="M206 -5h22" stroke="#1c7ed6" stroke-width="4"/><text x="234" y="0">${L('with fertiliser', 'dengan pupuk')}</text></g>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'An ecosystem has living (biotic) and non-living (abiotic) parts, and they affect each other.',
        'An arrow in a food web points from what is eaten to the eater.',
        'When one part changes, the change travels along the arrows, step by step.',
        'In the light algae and water plants make oxygen. All living things use it up, by day and by night. So it is lowest around sunrise.',
        'Fertiliser in a pond makes algae grow. By day there is more oxygen, but before sunrise there can be too little for the fish.',
      ],
      id: [
        'Ekosistem mempunyai bagian hidup (biotik) dan tidak hidup (abiotik), dan keduanya saling memengaruhi.',
        'Panah dalam jaring-jaring makanan mengarah dari yang dimakan ke pemakannya.',
        'Kalau satu bagian berubah, perubahan itu merambat sepanjang panah, selangkah demi selangkah.',
        'Ketika terang, alga dan tumbuhan air menghasilkan oksigen. Semua makhluk hidup memakainya, siang dan malam. Karena itu oksigen paling rendah sekitar matahari terbit.',
        'Pupuk di kolam membuat alga tumbuh. Siang hari oksigennya lebih banyak, tetapi menjelang matahari terbit bisa terlalu sedikit untuk ikan.',
      ],
    },
    vocabulary: {
      en: [
        ['Ecosystem', 'All living things in a place together with the non-living things around them.'],
        ['Biotic', 'Living: algae, water plants, water fleas, snails, fish, birds, bacteria.'],
        ['Abiotic', 'Not living: sunlight, water, warmth, oxygen, stones.'],
        ['Algae', 'Simple green living things that make their own food in the water. Most are tiny, some are large like seaweed.'],
        ['Producer', 'A living thing that makes its own food with sunlight.'],
        ['Consumer', 'A living thing that must eat others.'],
        ['Decomposer', 'A living thing that lives on dead remains, for example many bacteria and mushrooms.'],
        ['Milligram per litre (mg/L)', 'How much of a substance is dissolved in one litre of water. A milligram is a thousandth of a gram.'],
      ],
      id: [
        ['Ekosistem', 'Semua makhluk hidup di suatu tempat bersama benda tidak hidup di sekitarnya.'],
        ['Biotik', 'Hidup: alga, tumbuhan air, kutu air, keong, ikan, burung, bakteri.'],
        ['Abiotik', 'Tidak hidup: cahaya matahari, air, suhu, oksigen, batu.'],
        ['Alga', 'Makhluk hidup hijau sederhana yang membuat makanannya sendiri di air. Disebut juga ganggang. Kebanyakan sangat kecil, ada juga yang besar seperti rumput laut.'],
        ['Produsen', 'Makhluk hidup yang membuat makanannya sendiri dengan cahaya matahari.'],
        ['Konsumen', 'Makhluk hidup yang harus memakan makhluk hidup lain.'],
        ['Pengurai', 'Makhluk hidup yang hidup dari sisa makhluk hidup yang mati, misalnya banyak bakteri dan jamur.'],
        ['Miligram per liter (mg/L)', 'Banyaknya zat yang larut dalam satu liter air. Satu miligram adalah seperseribu gram.'],
      ],
    },
    misconceptions: {
      en: [
        ['Plants do not breathe. They only make oxygen.', 'Plants and algae breathe all the time and use oxygen for it. In the light they make more than they use. In the dark they only use it.'],
        ['Much green in the water means much oxygen, so the fish are fine.', 'That is true in the afternoon. In the same pond the oxygen can be almost used up before sunrise.'],
        ['Fertiliser is poison for the fish.', 'In this pond the fish do not die of the fertiliser itself. It feeds the algae, and at night the green water runs short of oxygen.'],
        ['When the hunters are gone, everybody in the pond does better.', 'Their prey becomes more. But then the food of the prey becomes less, and what this food eats becomes more. Follow the arrows.'],
        ['What does not move is not alive.', 'Algae and water plants stay where they are or drift, but they grow, breathe and make young. A river moves, and it is not alive.'],
      ],
      id: [
        ['Tumbuhan tidak bernapas, hanya menghasilkan oksigen.', 'Tumbuhan dan alga bernapas terus dan memakai oksigen untuk itu. Ketika terang, yang dihasilkan lebih banyak daripada yang dipakai. Dalam gelap, oksigen hanya dipakai.'],
        ['Air yang hijau berarti banyak oksigen, jadi ikannya sehat.', 'Itu benar pada sore hari. Di kolam yang sama, oksigen bisa hampir habis menjelang matahari terbit.'],
        ['Pupuk adalah racun bagi ikan.', 'Di kolam ini ikan tidak mati karena pupuknya sendiri. Pupuk menyuburkan alga, dan pada malam hari air yang hijau itu kekurangan oksigen.'],
        ['Kalau pemangsanya hilang, semua penghuni kolam lebih senang.', 'Mangsanya memang bertambah. Namun makanan mangsa itu berkurang, dan yang menjadi makanan bagi makanan itu bertambah. Ikuti panahnya.'],
        ['Yang tidak bergerak berarti tidak hidup.', 'Alga dan tumbuhan air diam di tempat atau hanyut, tetapi tumbuh, bernapas, dan berkembang biak. Air sungai bergerak, tetapi tidak hidup.'],
      ],
    },
    realWorld: {
      en: [
        'Fish farmers look at their ponds before sunrise. If the fish gasp at the surface, they switch on a paddle wheel. It splashes water into the air and brings oxygen into the pond.',
        'In May 2016 about 1,500 tonnes of fish died within a few days in the net cages of Haranggaol in Lake Toba. Researchers blamed a lack of oxygen: the cages were too full, there was little sunshine, and leftover fish feed and other waste had polluted the water.',
        'A strip of grass and shrubs between a field and a pond holds back part of the fertiliser. So does a farmer who spreads it when no heavy rain is expected.',
        'A snakehead stays alive for hours in a wet bucket at the market, because it can breathe air.',
        'Never swim in or drink from a pond with thick green water. Some algae and bacteria in it make poisons.',
      ],
      id: [
        'Petani ikan melihat kolamnya sebelum matahari terbit. Kalau ikannya megap-megap di permukaan, mereka menyalakan kincir air. Kincir memercikkan air ke udara sehingga oksigen masuk ke kolam.',
        'Pada bulan Mei 2016 sekitar 1.500 ton ikan mati dalam beberapa hari di keramba jaring apung di Haranggaol, Danau Toba. Menurut peneliti, penyebabnya kekurangan oksigen: keramba terlalu padat, sinar matahari kurang, dan sisa pakan serta limbah lain mencemari air.',
        'Jalur rumput dan semak di antara sawah dan kolam menahan sebagian pupuk. Begitu juga petani yang memupuk ketika tidak akan turun hujan lebat.',
        'Ikan gabus bisa hidup berjam-jam di ember basah di pasar karena dapat menghirup udara.',
        'Jangan berenang di kolam yang airnya hijau pekat dan jangan meminumnya. Sebagian alga dan bakteri di dalamnya menghasilkan racun.',
      ],
    },
    questions: {
      en: [
        { q: 'Choose “All water fleas are gone” and let 60 days pass. Who becomes more, who becomes fewer, and why?', a: 'The algae rise from 920 to about 2,290 in a drop, because nobody eats them. The small fish fall from 790 to about 100, because their most important food is missing. The snakeheads fall too, from 8 to 6, because they find fewer small fish.' },
        { q: 'Choose “Trees shade the pond”. After 60 days the oxygen is a little higher in the morning than in the normal pond, although the plants get less light. How can that be?', a: 'With little light there are far fewer algae, and little dies and rots. So less oxygen is used up at night: the lowest value is about 5.4 mg/L instead of 4.6. By day there is also less: at most about 5.8 instead of 7.1. The difference between day and night becomes small.' },
        { q: 'Why does the snakehead not suffocate when the small fish do?', a: 'It can breathe air at the surface. But it does not stay well in the long run: when the small fish are gone, it finds too little food.' },
      ],
      id: [
        { q: 'Pilih “Semua kutu air hilang” dan lewatkan 60 hari. Siapa yang bertambah, siapa yang berkurang, dan mengapa?', a: 'Alga naik dari 920 menjadi sekitar 2.290 dalam satu tetes karena tidak ada yang memakannya. Ikan wader turun dari 790 menjadi sekitar 100 karena makanan utamanya tidak ada. Ikan gabus juga turun, dari 8 menjadi 6, karena ikan wader yang dapat dimakannya lebih sedikit.' },
        { q: 'Pilih “Pohon menaungi kolam”. Setelah 60 hari, oksigen pada pagi hari sedikit lebih tinggi daripada di kolam biasa, padahal tumbuhan mendapat lebih sedikit cahaya. Mengapa bisa begitu?', a: 'Dengan sedikit cahaya, alga jauh lebih sedikit, dan yang mati dan membusuk juga sedikit. Jadi oksigen yang terpakai pada malam hari berkurang: nilai terendahnya sekitar 5,4 mg/L, bukan 4,6. Pada siang hari oksigennya juga lebih sedikit: paling tinggi sekitar 5,8, bukan 7,1. Beda antara siang dan malam menjadi kecil.' },
        { q: 'Mengapa ikan gabus tidak mati lemas ketika ikan wader mati lemas?', a: 'Ikan gabus dapat menghirup udara di permukaan. Namun lama-lama keadaannya juga memburuk: kalau ikan wader habis, makanannya terlalu sedikit.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Between the algae and the water fleas there is an arrow. What is right?', options: [
          { text: 'It points to the water fleas, because they eat the algae.', why: 'Yes. The arrow goes from what is eaten to the eater. That is the way of the food.', right: true },
          { text: 'It points to the algae, because the water fleas swim to them.', why: 'The arrow does not show how animals move. It shows who becomes whose food.' },
          { text: 'It points to the algae, because the water fleas need them.', why: 'They do need them, but the arrow shows the way of the food: from the algae into the water fleas.' },
        ] },
        { q: 'Use the simulation: choose “All snakeheads are gone” and let 60 days pass. What do the numbers show?', options: [
          { text: 'Everything becomes fewer, because one kind is missing.', why: 'Look at the small fish. Who still eats them now?' },
          { text: 'Only the small fish change.', why: 'Look at the water fleas and the algae as well. The change goes on along the arrows.' },
          { text: 'More small fish, fewer water fleas, more algae.', why: 'Yes. Fewer small fish are eaten, so they eat more water fleas, and these leave more algae.', right: true },
          { text: 'More small fish, more water fleas, fewer algae.', why: 'More small fish need more food. What do they eat?' },
        ] },
        { q: 'A fish farmer finds his fish gasping at the surface at 5:30 in the morning. The water is deep green. The afternoon before, there was plenty of oxygen in it. What happened?', options: [
          { text: 'The algae slept and stopped breathing.', why: 'Algae breathe day and night. In the dark they only stop making oxygen.' },
          { text: 'During the night everything in the pond used oxygen, and nobody made any.', why: 'Yes. Fish, algae and bacteria breathed all night. In the dark hardly any oxygen came in, only a little from the air.', right: true },
          { text: 'The morning sun took the oxygen out of the water.', why: 'At 5:30 it is still dark or only just getting light. When light comes, algae begin to make oxygen again.' },
        ] },
        { q: 'Water hyacinths float on a lake until their leaves cover the whole surface. What happens first to the algae and plants under them?', options: [
          { text: 'They grow faster, because they have company.', why: 'What do they need to make their food? Does it still reach them?' },
          { text: 'They get more oxygen from the leaves above.', why: 'The floating leaves give their oxygen to the air, and they close the surface.' },
          { text: 'Nothing, because they have their own water.', why: 'Water is not enough. They need something that comes from above.' },
          { text: 'They get too little light and make less food and oxygen.', why: 'Yes. It is like the pond in the shade, only much darker.', right: true },
        ] },
      ],
      id: [
        { q: 'Di antara alga dan kutu air ada panah. Mana yang benar?', options: [
          { text: 'Panah mengarah ke kutu air, karena kutu air memakan alga.', why: 'Ya. Panah berjalan dari yang dimakan ke pemakannya. Itulah jalan makanan.', right: true },
          { text: 'Panah mengarah ke alga, karena kutu air berenang ke sana.', why: 'Panah tidak menunjukkan gerak hewan. Panah menunjukkan siapa menjadi makanan siapa.' },
          { text: 'Panah mengarah ke alga, karena kutu air memerlukannya.', why: 'Memang memerlukannya, tetapi panah menunjukkan jalan makanan: dari alga ke dalam kutu air.' },
        ] },
        { q: 'Gunakan simulasi: pilih “Semua ikan gabus hilang” dan lewatkan 60 hari. Apa yang ditunjukkan angkanya?', options: [
          { text: 'Semuanya berkurang, karena satu jenis hilang.', why: 'Lihat ikan wader. Siapa yang sekarang masih memakannya?' },
          { text: 'Hanya ikan wader yang berubah.', why: 'Lihat juga kutu air dan alga. Perubahan merambat sepanjang panah.' },
          { text: 'Ikan wader bertambah, kutu air berkurang, alga bertambah.', why: 'Ya. Ikan wader yang dimakan lebih sedikit, jadi mereka memakan lebih banyak kutu air, dan alga yang dimakan kutu air berkurang.', right: true },
          { text: 'Ikan wader bertambah, kutu air bertambah, alga berkurang.', why: 'Lebih banyak ikan wader perlu lebih banyak makanan. Apa makanannya?' },
        ] },
        { q: 'Seorang petani ikan melihat ikannya megap-megap di permukaan pada pukul 5.30 pagi. Airnya hijau pekat. Sore sebelumnya oksigen di air itu banyak. Apa yang terjadi?', options: [
          { text: 'Alga tidur dan berhenti bernapas.', why: 'Alga bernapas siang dan malam. Dalam gelap alga hanya berhenti menghasilkan oksigen.' },
          { text: 'Sepanjang malam semua penghuni kolam memakai oksigen, dan tidak ada yang menghasilkannya.', why: 'Ya. Ikan, alga, dan bakteri bernapas sepanjang malam. Dalam gelap hanya sedikit oksigen yang masuk, yaitu dari udara.', right: true },
          { text: 'Matahari pagi mengambil oksigen dari air.', why: 'Pukul 5.30 masih gelap atau baru mulai terang. Ketika terang, alga mulai menghasilkan oksigen lagi.' },
        ] },
        { q: 'Eceng gondok mengapung di danau sampai daunnya menutupi seluruh permukaan. Apa yang lebih dulu terjadi pada alga dan tumbuhan di bawahnya?', options: [
          { text: 'Mereka tumbuh lebih cepat karena ada temannya.', why: 'Apa yang mereka perlukan untuk membuat makanan? Apakah itu masih sampai ke sana?' },
          { text: 'Mereka mendapat lebih banyak oksigen dari daun di atasnya.', why: 'Daun yang mengapung melepaskan oksigennya ke udara dan menutup permukaan air.' },
          { text: 'Tidak ada, karena mereka punya air sendiri.', why: 'Air saja tidak cukup. Mereka memerlukan sesuatu yang datang dari atas.' },
          { text: 'Cahayanya terlalu sedikit, sehingga makanan dan oksigen yang dibuatnya berkurang.', why: 'Ya. Seperti kolam yang dinaungi pohon, hanya jauh lebih gelap.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students can sort living and non-living parts with a reason, and explain with arrows and with the graph of one day why fertiliser in a pond can kill fish although it does not poison them.',
        time: 'Two lessons of 35 minutes. Lesson 1: sort (12), arrows and task 2 (15), talk (8). Lesson 2: predict (5), lab (18), one day and night (5), conclude (7). With only one lesson: start with the lab and give the sorting as homework.',
        before: [
          'Ask who knows a pond near the school. What lives in it? What is in it that does not live?',
          'Let everybody write the prediction for the lab before the first run, with a reason. Do not say yet whether it is right.',
          'The word algae is new for many. In Indonesian books you also find “ganggang”. Rubbing the green layer off a wet stone helps more than a definition.',
        ],
        during: [
          'If a group calls algae or bacteria non-living, ask: do they grow, do they need food or light, do they make young?',
          'Let students read every arrow aloud: “Algae are eaten by water fleas.”',
          'In the lab, “30 days” takes about 6 seconds. Five rows take about 5 minutes. Fast groups add 1.5 kg and 2.5 kg.',
          'At the night run ask: who makes oxygen now, and who uses it?',
        ],
        after: [
          'Compare the predictions with the table. Most classes expect “more algae, more food, more fish”. When is that true, and when not?',
          'What could the farmer, the village and the owner of the pond do? Collect ideas and find for each one the arrow or the number that it changes.',
          'Look at a real pond in the early morning and in the afternoon: colour of the water, fish at the surface. Go only with an adult.',
        ],
        answers: [
          'Sorting: alive are heron, algae, water fleas, small fish, snakehead, bacteria, snail and water plants (8). Not alive are sunlight, oxygen, stone and dead leaves (4). Dead leaves are worth a talk: they come from a living thing. Some books count such remains as biotic. Accept that with this reason.',
          'Lab, values after 60 days (fertiliser: algae in a drop, lowest oxygen, small fish). 0 kg: 920, 4.6 mg/L, 790. 0.5 kg: 4,690, 3.3 mg/L, 960. 1 kg: 8,200, 2.4 mg/L, 480. 2 kg: 13,080, 1.8 mg/L, 150. 3 kg: 16,950, 1.5 mg/L, 10.',
          'Conclusion: a little fertiliser gives somewhat more small fish, because there is more food. From about 1 kg there are fewer. With 2 and 3 kg the oxygen falls below 2.2 mg/L before sunrise and the fish suffocate. The danger is greatest around 6 to 7 o’clock, after a whole night in which oxygen was only used.',
          'Task 2, after 60 days without snakeheads: small fish 790 to 1,230, water fleas 182 to 129, algae 920 to 1,420. The oxygen hardly changes (4.6 to 4.4 mg/L).',
          'Task 3, with 2 kg after 60 days: highest about 9.8 mg/L late in the afternoon (17:30), lowest about 1.8 mg/L just after sunrise (7:00). The normal pond: 7.1 and 4.6 mg/L.',
          'Other cases after 60 days. Shade: algae 220, water plants 17 %, small fish 340. No small fish: algae 260, water fleas 221, snakeheads 4. No water fleas: algae 2,290, small fish 100. Hot weeks (34 °C): small fish 490; on days 3 and 4 the oxygen falls to 1.7 mg/L and many suffocate.',
          'For your background: the values for oxygen in water that is in balance with the air are measured ones (7.8 mg/L at 28 °C). Below about 2 to 3 mg/L many fish are in danger. The other numbers of the model are chosen so that they fit a warm, shallow pond. Trust the directions and the large differences.',
        ],
        listen: '“The fertiliser poisoned the fish.” Ask what the oxygen graph shows, and why the snakeheads are still there. Listen also for “plants only breathe at night”: they breathe always, but by day they make more oxygen than they use.',
        oneDevice: 'Show the pond on the projector. Six students stand for sun, algae, water fleas, small fish, snakehead and bacteria. The class gives a case, the six say in turn who becomes more or fewer, then you let 60 days pass and compare. For the lab let one group read out the numbers, and everybody fills in the worksheet.',
      },
      id: {
        goal: 'Siswa dapat mengelompokkan bagian hidup dan tidak hidup dengan alasan, dan menjelaskan dengan panah dan grafik satu hari mengapa pupuk di kolam bisa membuat ikan mati walaupun pupuk itu bukan racun bagi ikan.',
        time: 'Dua jam pelajaran, masing-masing 35 menit. Pertemuan 1: mengelompokkan (12), panah dan tugas 2 (15), diskusi (8). Pertemuan 2: prediksi (5), lab (18), satu hari satu malam (5), simpulan (7). Kalau hanya ada satu jam pelajaran: mulai dengan lab dan jadikan pengelompokan sebagai pekerjaan rumah.',
        before: [
          'Tanyakan siapa yang mengenal kolam di dekat sekolah. Apa saja yang hidup di sana? Apa yang ada di sana tetapi tidak hidup?',
          'Minta semua siswa menulis prediksi untuk lab beserta alasannya sebelum percobaan pertama. Jangan katakan dulu benar atau salahnya.',
          'Kata alga baru bagi banyak siswa. Di buku lain dipakai kata ganggang. Menggosok lapisan hijau pada batu basah lebih membantu daripada definisi.',
        ],
        during: [
          'Kalau ada kelompok yang menyebut alga atau bakteri tidak hidup, tanyakan: apakah tumbuh, apakah memerlukan makanan atau cahaya, apakah berkembang biak?',
          'Minta siswa membaca setiap panah dengan lantang: “Alga dimakan oleh kutu air.”',
          'Di lab, “30 hari” berlangsung sekitar 6 detik. Lima baris selesai dalam kira-kira 5 menit. Kelompok yang cepat bisa menambah 1,5 kg dan 2,5 kg.',
          'Saat malam berjalan, tanyakan: siapa yang sekarang menghasilkan oksigen, dan siapa yang memakainya?',
        ],
        after: [
          'Bandingkan prediksi dengan tabel. Kebanyakan kelas menduga “alga lebih banyak, makanan lebih banyak, ikan lebih banyak”. Kapan itu benar, dan kapan tidak?',
          'Apa yang bisa dilakukan petani, warga desa, dan pemilik kolam? Kumpulkan gagasan, lalu untuk setiap gagasan cari panah atau angka mana yang berubah.',
          'Amati kolam sungguhan pagi-pagi sekali dan sore hari: warna airnya, ikan di permukaan. Pergilah hanya bersama orang dewasa.',
        ],
        answers: [
          'Pengelompokan: yang hidup adalah burung blekok, alga, kutu air, ikan wader, ikan gabus, bakteri, keong, dan tumbuhan air (8). Yang tidak hidup adalah cahaya matahari, oksigen, batu, dan daun mati (4). Daun mati layak didiskusikan karena berasal dari makhluk hidup. Sebagian buku memasukkannya ke biotik. Terimalah jawaban itu kalau alasannya seperti ini.',
          'Lab, nilai setelah 60 hari (pupuk: alga dalam satu tetes, oksigen terendah, ikan wader). 0 kg: 920, 4,6 mg/L, 790. 0,5 kg: 4.690, 3,3 mg/L, 960. 1 kg: 8.200, 2,4 mg/L, 480. 2 kg: 13.080, 1,8 mg/L, 150. 3 kg: 16.950, 1,5 mg/L, 10.',
          'Simpulan: sedikit pupuk membuat ikan wader agak bertambah karena makanannya lebih banyak. Mulai sekitar 1 kg ikannya berkurang. Dengan 2 dan 3 kg, oksigen turun di bawah 2,2 mg/L menjelang matahari terbit dan ikan mati lemas. Bahayanya paling besar sekitar pukul 6 sampai 7, setelah semalaman oksigen hanya dipakai.',
          'Tugas 2, setelah 60 hari tanpa ikan gabus: ikan wader 790 menjadi 1.230, kutu air 182 menjadi 129, alga 920 menjadi 1.420. Oksigen hampir tidak berubah (4,6 menjadi 4,4 mg/L).',
          'Tugas 3, dengan 2 kg setelah 60 hari: tertinggi sekitar 9,8 mg/L pada sore hari (pukul 17.30), terendah sekitar 1,8 mg/L tidak lama setelah matahari terbit (pukul 7.00). Kolam biasa: 7,1 dan 4,6 mg/L.',
          'Kasus lain setelah 60 hari. Dinaungi pohon: alga 220, tumbuhan air 17 %, ikan wader 340. Tanpa ikan wader: alga 260, kutu air 221, ikan gabus 4. Tanpa kutu air: alga 2.290, ikan wader 100. Cuaca panas (34 °C): ikan wader 490; pada hari ke-3 dan ke-4 oksigen turun sampai 1,7 mg/L dan banyak ikan mati lemas.',
          'Untuk pengetahuan guru: nilai oksigen dalam air yang seimbang dengan udara adalah hasil pengukuran (7,8 mg/L pada 28 °C). Di bawah sekitar 2 sampai 3 mg/L banyak ikan terancam. Angka lain dalam model dipilih supaya cocok untuk kolam dangkal yang hangat. Percayai arah perubahan dan perbedaan yang besar.',
        ],
        listen: '“Ikan keracunan pupuk.” Tanyakan apa yang ditunjukkan grafik oksigen, dan mengapa ikan gabus masih ada. Dengarkan juga “tumbuhan hanya bernapas pada malam hari”: tumbuhan bernapas terus, tetapi pada siang hari menghasilkan lebih banyak oksigen daripada yang dipakainya.',
        oneDevice: 'Tampilkan kolam di layar proyektor. Enam siswa berperan sebagai matahari, alga, kutu air, ikan wader, ikan gabus, dan bakteri. Kelas memilih satu kasus, keenam siswa bergantian mengatakan siapa yang bertambah atau berkurang, lalu lewatkan 60 hari dan bandingkan. Untuk lab, satu kelompok membacakan angkanya dan semua siswa mengisi lembar kerja.',
      },
    },
  },
};
