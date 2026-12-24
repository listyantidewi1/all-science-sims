// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Recognise a shield volcano, a stratovolcano, a cinder cone and a caldera by their shape.',
      'Measure the slope of a real volcano from its height and its width.',
      'Explain how sticky magma and the gas in it decide the kind of eruption.',
    ],
    id: [
      'Mengenali gunung api perisai, gunung api strato, kerucut sinder, dan kaldera dari bentuknya.',
      'Mengukur kemiringan lereng gunung api nyata dari tinggi dan lebarnya.',
      'Menjelaskan bagaimana kekentalan magma dan gas di dalamnya menentukan jenis letusan.',
    ],
  },
  tryThis: {
    en: [
      'Press "All six, one scale". About how many Merapis, as wide as in this picture, fit side by side across Mauna Loa?',
      'Press "Magma and eruption" and set the magma to very sticky. Can you make it erupt without glowing clouds and without a tall column of ash? What did you change?',
      'Build a mountain with a wide hole in its top, and then let a young cone grow inside the hole. Which magma do you need for the hole?',
    ],
    id: [
      'Tekan "Enam gunung, satu skala". Kira-kira berapa Merapi, selebar yang ada di gambar ini, bisa berjajar di sepanjang Mauna Loa?',
      'Tekan "Magma dan letusan" dan atur magmanya menjadi sangat kental. Bisakah kamu membuatnya meletus tanpa awan panas dan tanpa kolom abu yang tinggi? Apa yang kamu ubah?',
      'Buatlah gunung dengan cekungan lebar di puncaknya, lalu biarkan kerucut muda tumbuh di dalam cekungan itu. Magma seperti apa yang kamu perlukan untuk membuat cekungannya?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'Under a volcano lies hot, molten rock with gas dissolved in it. It is called magma. When it comes out, we call it lava. Magma can be runny, a little like warm honey, or so sticky that it hardly flows. The more silica it contains, the stickier it is. Silica is the material that sand and glass are made of. Cooler magma is stickier too.',
        'Magma that rises comes under less pressure, and the gas in it forms bubbles. A bottle of fizzy drink does the same when you open it. In runny magma the bubbles rise and slip out. In sticky magma they are caught. They keep growing, and in the end they tear the magma into tiny pieces of glass and rock: volcanic ash. So magma that is sticky and full of gas makes the most violent eruptions. The volcano Kilauea in Hawaii has magma with about 52% silica and 0.5% water, and it mostly pours out lava. The magma of Mount St. Helens in the USA had about 64% silica and 4% water, and in 1980 it exploded.',
        'What comes out builds the mountain. Runny lava runs far and builds a wide shield. Ash, stones and stiff lava stay near the opening and build a steep stratovolcano. Loose cinders roll down until they lie still, much like a heap of dry sand. After a gigantic eruption the magma chamber is partly empty. The ground above it sinks, and a wide hole is left: a caldera.',
        'Not every volcano fits into one of these boxes. Tambora is a stratovolcano with a caldera. Anak Krakatau is a young cone that grew in a caldera. A volcano can also pour out lava for years and then explode. The types help us to talk about volcanoes, but only watching and measuring tells how dangerous one is today.',
      ],
      id: [
        'Di bawah gunung api terdapat batuan panas yang meleleh, dengan gas terlarut di dalamnya. Namanya magma. Setelah keluar ke permukaan, namanya lava. Magma bisa encer, agak mirip madu hangat, atau begitu kental sehingga hampir tidak mengalir. Makin banyak silika di dalamnya, makin kental magmanya. Silika adalah bahan penyusun pasir dan kaca. Magma yang lebih dingin juga lebih kental.',
        'Saat magma naik, tekanannya berkurang dan gas di dalamnya membentuk gelembung. Botol minuman bersoda juga begitu saat dibuka. Di dalam magma encer, gelembung naik dan lepas. Di dalam magma kental, gelembung terjebak. Gelembung itu terus membesar dan akhirnya merobek magma menjadi butiran kaca dan batu yang sangat kecil: abu vulkanik. Jadi, magma yang kental dan penuh gas menghasilkan letusan paling dahsyat. Magma gunung Kilauea di Hawaii mengandung sekitar 52% silika dan 0,5% air, dan gunung ini lebih sering mengalirkan lava. Magma Gunung St. Helens di Amerika Serikat mengandung sekitar 64% silika dan 4% air, dan pada 1980 gunung itu meledak.',
        'Bahan yang keluar membentuk gunungnya. Lava encer mengalir jauh dan membentuk perisai yang lebar. Abu, batu, dan lava kental tinggal di dekat lubang dan membentuk gunung api strato yang curam. Sinder yang lepas menggelinding ke bawah sampai diam, mirip tumpukan pasir kering. Setelah letusan raksasa, dapur magma menjadi sebagian kosong. Tanah di atasnya ambles dan meninggalkan cekungan lebar: kaldera.',
        'Tidak semua gunung api cocok dengan satu tipe saja. Tambora adalah gunung api strato dengan kaldera. Anak Krakatau adalah kerucut muda yang tumbuh di dalam kaldera. Sebuah gunung api juga bisa mengalirkan lava selama bertahun-tahun, lalu meledak. Pembagian tipe memudahkan kita membicarakan gunung api, tetapi hanya pengamatan dan pengukuran yang menunjukkan seberapa berbahaya gunung itu sekarang.',
      ],
    },
    figure: {
      caption: {
        en: 'Four shapes, seen from the side and cut open. The red line is the pipe through which the magma rose. Each drawing has its own scale: look at the bars.',
        id: 'Empat bentuk, dilihat dari samping dan dibelah. Garis merah adalah pipa tempat magma naik. Setiap gambar punya skala sendiri: lihat garis ukurannya.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        // Calculated outlines: heights and widths have the same scale inside each drawing.
        const shield = (x) => 8.5 * Math.max(0, 1 - Math.abs(x) / 90) ** 0.95;                                   // 5°
        const cone = (x) => Math.abs(x) < 9 ? 26 + 0.5 * (Math.abs(x) - 9) : Math.max(0, 26 - (Math.abs(x) - 9) * 0.6); // 31°
        const strato = (x) => 34 * Math.max(0, 1 - Math.abs(x) / 90) ** 1.6;                                     // 31° at the top
        const sunk = (x) => { const a = Math.abs(x); return a > 27 ? strato(x) : Math.max(4, strato(27) - (27 - a) * 2.2); };
        const S = 0.84;
        const line = (f, cx, base, k = 1) => Array.from({ length: 91 }, (_, i) => { const x = -90 + i * 2; return `${(cx + x * S).toFixed(1)} ${(base - f(x) * k * S).toFixed(1)}`; }).join(' L');
        const hill = (f, cx, base, fill, layers) => `<path d="M${line(f, cx, base)} Z" fill="${fill}"/>${Array.from({ length: layers }, (_, i) => `<path d="M${line(f, cx, base, (i + 1) / (layers + 1))}" class="l"/>`).join('')}<path d="M${line(f, cx, base)}" class="o"/><line x1="${cx - 77}" y1="${base}" x2="${cx + 77}" y2="${base}" class="o"/>`;
        const bar = (cx, base, w, text) => `<path d="M${cx - 30} ${base + 6} v5 h${w * S} v-5" class="o"/><text x="${cx - 30 + w * S + 6}" y="${base + 16}" class="s">${text}</text>`;
        const pipe = (cx, base, h) => `<path d="M${cx} ${base} V${(base - h * S).toFixed(1)}" stroke="#dc2626" stroke-width="4"/>`;
        return `
<svg viewBox="0 0 322 262" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Side views of a shield volcano, a stratovolcano, a cinder cone and a caldera', 'Tampak samping gunung api perisai, gunung api strato, kerucut sinder, dan kaldera')}">
  <style>text{font:13.5px system-ui,sans-serif;fill:currentColor;text-anchor:middle}.b{font-weight:700}.s{text-anchor:start}.o{fill:none;stroke:currentColor;stroke-width:1.4}.l{fill:none;stroke:#fff;stroke-width:1;opacity:.55}</style>
  <text x="80" y="16" class="b">${L('Shield volcano', 'Gunung api perisai')}</text>
  <text x="80" y="34">${L('many lava flows', 'banyak aliran lava')}</text>
  ${hill(shield, 80, 92, '#7a5548', 3)}${pipe(80, 92, 7.5)}${bar(80, 92, 40, '20 km')}
  <text x="242" y="16" class="b">${L('Stratovolcano', 'Gunung api strato')}</text>
  <text x="242" y="34">${L('layers of ash and lava', 'lapisan abu dan lava')}</text>
  ${hill(strato, 242, 92, '#8a7562', 4)}${pipe(242, 92, 33)}${bar(242, 92, 40, '4 km')}
  <text x="80" y="146" class="b">${L('Cinder cone', 'Kerucut sinder')}</text>
  <text x="80" y="164">${L('loose cinders, small', 'sinder lepas, kecil')}</text>
  ${hill(cone, 80, 222, '#6b4a42', 0)}${Array.from({ length: 34 }, (_, i) => { const x = -44 + ((i * 37) % 88), top = cone(x); return top > 5 ? `<circle cx="${(80 + x * S).toFixed(1)}" cy="${(222 - (2 + ((i * 53) % 100) / 100 * (top - 4)) * S).toFixed(1)}" r="1.2" fill="#fff" opacity=".7"/>` : ''; }).join('')}${pipe(80, 222, 21)}${bar(80, 222, 40, '400 m')}
  <text x="242" y="146" class="b">${L('Caldera', 'Kaldera')}</text>
  <text x="242" y="164">${L('the top has sunk', 'puncaknya ambles')}</text>
  ${hill(sunk, 242, 222, '#8a7562', 2)}<path d="M222.5 216 H261.5 L260 218.4 H224 Z" fill="#2563eb"/>${bar(242, 222, 40, '5 km')}
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Sticky magma holds its gas bubbles. Sticky magma with much gas makes explosive eruptions.',
        'Runny lava flows far and builds wide, gentle shield volcanoes. Ash, stones and stiff lava build steep stratovolcanoes.',
        'A cinder cone is a small heap of loose cinders around one opening.',
        'A caldera forms when the magma chamber empties fast and the ground above it sinks.',
        'The largest volcano need not be the steepest or the most violent one.',
      ],
      id: [
        'Magma kental menahan gelembung gasnya. Magma kental dengan banyak gas menghasilkan letusan yang meledak.',
        'Lava encer mengalir jauh dan membentuk gunung api perisai yang lebar dan landai. Abu, batu, dan lava kental membentuk gunung api strato yang curam.',
        'Kerucut sinder adalah tumpukan kecil sinder lepas di sekitar satu lubang.',
        'Kaldera terbentuk saat dapur magma cepat menjadi kosong dan tanah di atasnya ambles.',
        'Gunung api terbesar belum tentu yang paling curam atau paling dahsyat letusannya.',
      ],
    },
    vocabulary: {
      en: [
        ['Magma', 'Molten rock under the ground, with gas dissolved in it.'],
        ['Lava', 'Magma that has come out at the surface.'],
        ['Viscosity', 'How sticky a liquid is. Honey has a higher viscosity than water.'],
        ['Silica', 'The material of sand and glass. It makes magma sticky.'],
        ['Volcanic ash', 'Tiny pieces of glass and rock. It is not the ash of a fire.'],
        ['Cinders', 'Loose, light stones full of holes: drops of lava that cooled in the air.'],
        ['Lava dome', 'A lump of stiff lava that grows on the opening.'],
        ['Glowing cloud (pyroclastic flow)', 'Hot ash, gas and stones that race down the side of a volcano.'],
        ['Magma chamber', 'The place under a volcano where magma collects.'],
        ['Caldera', 'A wide hole, more than about one kilometre across, left where the ground sank after a large eruption.'],
      ],
      id: [
        ['Magma', 'Batuan meleleh di bawah tanah, dengan gas terlarut di dalamnya.'],
        ['Lava', 'Magma yang sudah keluar ke permukaan.'],
        ['Viskositas', 'Kekentalan suatu cairan. Viskositas madu lebih tinggi daripada air.'],
        ['Silika', 'Bahan penyusun pasir dan kaca. Silika membuat magma kental.'],
        ['Abu vulkanik', 'Butiran kaca dan batu yang sangat kecil. Ini bukan abu sisa pembakaran.'],
        ['Sinder', 'Batu lepas yang ringan dan berlubang-lubang: percikan lava yang mendingin di udara.'],
        ['Kubah lava', 'Gumpalan lava kental yang tumbuh di atas lubang.'],
        ['Awan panas (aliran piroklastik)', 'Abu, gas, dan batu panas yang meluncur cepat menuruni lereng gunung api. Di Merapi disebut wedhus gembel.'],
        ['Dapur magma', 'Tempat magma berkumpul di bawah gunung api.'],
        ['Kaldera', 'Cekungan lebar, lebih dari sekitar satu kilometer, bekas tanah yang ambles setelah letusan besar.'],
      ],
    },
    misconceptions: {
      en: [
        ['The highest volcano has the most violent eruptions.', 'Height says little. Mauna Loa rises more than 4,000 m above the sea and mostly pours out lava. The magma decides: how sticky it is, and how much gas it holds.'],
        ['Volcanic ash is what is left after something has burnt.', 'Nothing burns. Ash is magma and rock, torn into tiny hard pieces. It scratches glass and conducts electricity when it is wet.'],
        ['Lava kills the most people.', 'Lava is usually slow enough to walk away from. Glowing clouds, mudflows (lahars) and tsunamis have killed far more people.'],
        ['A caldera is blown out like a hole from a bomb.', 'Most of the hole forms because the ground sinks into the emptied magma chamber.'],
      ],
      id: [
        ['Gunung api tertinggi meletus paling dahsyat.', 'Tinggi gunung tidak banyak menentukan. Mauna Loa menjulang lebih dari 4.000 m di atas laut dan lebih sering mengalirkan lava. Yang menentukan adalah magmanya: seberapa kental dan seberapa banyak gasnya.'],
        ['Abu vulkanik adalah sisa sesuatu yang terbakar.', 'Tidak ada yang terbakar. Abu vulkanik adalah magma dan batu yang robek menjadi butiran kecil yang keras. Abu ini bisa menggores kaca dan menghantarkan listrik saat basah.'],
        ['Lava menewaskan paling banyak orang.', 'Lava biasanya cukup lambat untuk dihindari dengan berjalan kaki. Awan panas, lahar, dan tsunami menewaskan jauh lebih banyak orang.'],
        ['Kaldera adalah lubang bekas ledakan, seperti lubang bom.', 'Sebagian besar cekungan itu terbentuk karena tanah ambles ke dalam dapur magma yang kosong.'],
      ],
    },
    realWorld: {
      en: [
        'Indonesia\'s geological agency counts 127 active volcanoes in the country. It watches many of them day and night and sets four alert levels: normal (I), waspada (II), siaga (III) and awas (IV).',
        'The soil around Merapi is fertile because of its ash, so many people live close to it. Roads and shelters for escape are part of daily life there.',
        'When Tambora erupted in 1815, its fine dust and gases dimmed the sunlight. 1816 became known in Europe and North America as "the year without a summer", and harvests failed.',
        'Lake Toba is a crater lake of enormous size. About 74,000 years ago the ash of that eruption fell as far away as India.',
      ],
      id: [
        'Badan Geologi mencatat 127 gunung api aktif di Indonesia. Banyak di antaranya dipantau siang dan malam, dengan empat tingkat aktivitas: Normal (I), Waspada (II), Siaga (III), dan Awas (IV).',
        'Tanah di sekitar Merapi subur berkat abunya, sehingga banyak orang tinggal di dekatnya. Jalur evakuasi dan tempat pengungsian menjadi bagian dari kehidupan sehari-hari di sana.',
        'Saat Tambora meletus pada 1815, debu halus dan gasnya meredupkan sinar matahari. Tahun 1816 dikenal di Eropa dan Amerika Utara sebagai "tahun tanpa musim panas", dan banyak panen gagal.',
        'Danau Toba adalah danau di dalam kaldera yang sangat besar. Sekitar 74.000 tahun lalu, abu letusannya jatuh sampai ke India.',
      ],
    },
    questions: {
      en: [
        { q: 'The upper half of Merapi and the side of Paricutín are about equally steep, but they were built in different ways. What is the difference?', a: 'Paricutín is a heap of loose cinders that fell around one opening within nine years. Merapi was built over thousands of years from ash, stones and stiff lava. That is why Merapi is much higher and gets gentler towards its foot, where mudflows and ash spread out.' },
        { q: 'You shake a bottle of fizzy drink and open it. What in this experiment stands for the magma, and what stands for the eruption?', a: 'The drink with its dissolved gas stands for the magma. Opening the bottle lowers the pressure, as when magma rises. The gas forms bubbles, and the foam that shoots out is like the eruption. But a drink is runny. Sticky magma holds its bubbles much more firmly.' },
        { q: 'Why is there a lake in the caldera of Toba, but no magma that you can see?', a: 'The eruption emptied a large part of the chamber, and the ground sank into it. Rock closed the way up, and rain and rivers filled the hole with water. There is still hot rock deep below.' },
      ],
      id: [
        { q: 'Separuh bagian atas Merapi dan lereng Paricutín hampir sama curamnya, tetapi cara terbentuknya berbeda. Apa bedanya?', a: 'Paricutín adalah tumpukan sinder lepas yang jatuh di sekitar satu lubang selama sembilan tahun. Merapi terbentuk selama ribuan tahun dari abu, batu, dan lava kental. Karena itu Merapi jauh lebih tinggi dan makin landai ke arah kakinya, tempat lahar dan abu menyebar.' },
        { q: 'Kamu mengocok sebotol minuman bersoda lalu membukanya. Dalam percobaan ini, apa yang mewakili magma dan apa yang mewakili letusan?', a: 'Minuman dengan gas terlarut mewakili magma. Membuka botol menurunkan tekanan, seperti saat magma naik. Gasnya membentuk gelembung, dan busa yang menyembur mirip letusan. Namun, minuman itu encer. Magma kental menahan gelembungnya jauh lebih kuat.' },
        { q: 'Mengapa di kaldera Toba ada danau, tetapi tidak ada magma yang terlihat?', a: 'Letusan mengosongkan sebagian besar dapur magma, lalu tanah ambles ke dalamnya. Batuan menutup jalan ke atas, lalu hujan dan sungai mengisi cekungan itu dengan air. Jauh di bawahnya masih ada batuan panas.' },
      ],
    },
    quiz: {
      en: [
        {
          q: 'Use the simulation. Choose Tambora and put A and B on the two rims of the hole in its top. About how wide is the hole?',
          options: [
            { text: '700 m', why: 'That is ten times too small. Compare the hole with the 5 km bar under the side view.' },
            { text: '7 km', why: 'The distance from rim to rim is about 7,300 m. Books give 6 to 7 km, because the hole is not a perfect circle. A person needs more than an hour to walk that far on flat ground.', right: true },
            { text: '27 km', why: 'That is more than half the width of the whole mountain in the picture. Put the posts on the two highest edges of the hole.' },
          ],
        },
        {
          q: 'Why does sticky magma with much gas explode?',
          options: [
            { text: 'Because it is hotter than runny magma.', why: 'Sticky magma is usually cooler than runny magma. Heat alone does not make the explosion.' },
            { text: 'Because the gas in it catches fire.', why: 'The gas is mostly water vapour. It does not burn.' },
            { text: 'Because the bubbles cannot get out and tear the magma apart.', why: 'The pressure falls on the way up and the bubbles grow. In sticky magma they are caught until the magma breaks into ash.', right: true },
            { text: 'Because it is heavier than the rock around it.', why: 'If it were heavier, it would not rise.' },
          ],
        },
        {
          q: 'Scientists test the magma of two volcanoes. Magma P has 50% silica and little gas. Magma Q has 68% silica and much gas. What do you expect?',
          options: [
            { text: 'Q can erupt more violently, because it is stickier and holds more gas.', why: 'More silica makes magma stickier. Sticky and full of gas: that is the dangerous mixture.', right: true },
            { text: 'P can erupt more violently, because runny lava is faster.', why: 'Runny lava flows faster, but its gas slips out quietly.' },
            { text: 'Both erupt in the same way, because magma is always molten rock.', why: 'All magma is molten rock, but it differs in silica and gas, and that changes the eruption.' },
          ],
        },
        {
          q: 'You find a hill, 200 m high, with steep sides. It consists of loose, light stones full of holes. What is it?',
          options: [
            { text: 'A shield volcano', why: 'A shield consists of lava flows that have set, and its sides are gentle.' },
            { text: 'A caldera', why: 'A caldera is a wide hole, not a hill.' },
            { text: 'A stratovolcano', why: 'A stratovolcano is steep at the top too, but it is much larger and has layers of lava and ash.' },
            { text: 'A cinder cone', why: 'Drops of lava full of gas cooled in the air and fell around the opening.', right: true },
          ],
        },
      ],
      id: [
        {
          q: 'Gunakan simulasi. Pilih Tambora dan letakkan A dan B di kedua bibir cekungan di puncaknya. Kira-kira berapa lebar cekungan itu?',
          options: [
            { text: '700 m', why: 'Itu sepuluh kali terlalu kecil. Bandingkan cekungannya dengan garis ukuran 5 km di bawah tampak samping.' },
            { text: '7 km', why: 'Jarak dari bibir ke bibir sekitar 7.300 m. Buku menyebut 6 sampai 7 km, karena cekungannya tidak bulat sempurna. Di tanah datar, orang perlu lebih dari satu jam untuk berjalan sejauh itu.', right: true },
            { text: '27 km', why: 'Itu lebih dari separuh lebar seluruh gunung di gambar. Letakkan patok di kedua tepi tertinggi cekungan.' },
          ],
        },
        {
          q: 'Mengapa magma kental dengan banyak gas meledak?',
          options: [
            { text: 'Karena lebih panas daripada magma encer.', why: 'Magma kental biasanya lebih dingin daripada magma encer. Panas saja tidak menyebabkan ledakan.' },
            { text: 'Karena gas di dalamnya terbakar.', why: 'Gasnya sebagian besar uap air. Uap air tidak terbakar.' },
            { text: 'Karena gelembungnya tidak bisa keluar dan merobek magma.', why: 'Saat magma naik, tekanannya berkurang dan gelembung membesar. Di magma kental gelembung terjebak sampai magma pecah menjadi abu.', right: true },
            { text: 'Karena lebih berat daripada batuan di sekitarnya.', why: 'Kalau lebih berat, magma itu tidak akan naik.' },
          ],
        },
        {
          q: 'Ilmuwan memeriksa magma dua gunung api. Magma P mengandung 50% silika dan sedikit gas. Magma Q mengandung 68% silika dan banyak gas. Apa dugaanmu?',
          options: [
            { text: 'Q bisa meletus lebih dahsyat, karena lebih kental dan gasnya lebih banyak.', why: 'Silika yang lebih banyak membuat magma lebih kental. Kental dan penuh gas: itulah campuran yang berbahaya.', right: true },
            { text: 'P bisa meletus lebih dahsyat, karena lava encer lebih cepat.', why: 'Lava encer memang mengalir lebih cepat, tetapi gasnya lepas dengan tenang.' },
            { text: 'Keduanya meletus dengan cara yang sama, karena magma selalu batuan yang meleleh.', why: 'Semua magma memang batuan yang meleleh, tetapi kandungan silika dan gasnya berbeda, dan itu mengubah letusannya.' },
          ],
        },
        {
          q: 'Kamu menemukan bukit setinggi 200 m dengan lereng curam. Bukit itu terdiri atas batu lepas yang ringan dan berlubang-lubang. Apakah itu?',
          options: [
            { text: 'Gunung api perisai', why: 'Perisai terdiri atas aliran lava yang membeku, dan lerengnya landai.' },
            { text: 'Kaldera', why: 'Kaldera adalah cekungan yang lebar, bukan bukit.' },
            { text: 'Gunung api strato', why: 'Gunung api strato juga curam di bagian atasnya, tetapi jauh lebih besar dan memiliki lapisan lava dan abu.' },
            { text: 'Kerucut sinder', why: 'Percikan lava yang penuh gas mendingin di udara, lalu jatuh di sekitar lubangnya.', right: true },
          ],
        },
      ],
    },
    teacher: {
      en: {
        goal: 'Students measure the slopes of real volcanoes and explain the differences with the magma: how sticky it is and how much gas it holds.',
        time: 'Two lessons of 35 to 40 minutes. First lesson: prediction and lab (Real volcanoes). Second lesson: Magma and eruption, quiz and talk. With one lesson only, leave out steps 4 and 5 of the lab.',
        before: [
          'Let students draw "a volcano" in one minute and put the drawings on the board. Most of them draw a steep cone. Keep the drawings for the end.',
          'Everyone writes the order and the three slopes in "Predict" before the first measurement.',
          'Show a slope of 30° with a book and a protractor. It looks steeper than most people expect.',
        ],
        during: [
          'Pairs: one moves the posts, the other reads the numbers. They change places with each volcano.',
          'Ask: "Why must A be on the dashed line every time?" (It is a fair test: always the upper half.)',
          'In the second lesson let them say what will happen before they switch on "Erupting", and change only one slider at a time.',
        ],
        after: [
          'Go back to the drawings from the start. Which type did the class draw? Which types are missing?',
          'Ask who lives near a volcano, or knows someone who does. What does the alert level mean, and where is the way out?',
          'Point out what the model leaves out: water that meets magma, mudflows, and magma that changes from one eruption to the next.',
        ],
        answers: [
          'Lab, upper half of the left side: Mauna Loa about 7° (rise 2,080 m, distance 17,700 m), Paricutín about 30° (130 m and 230 m), Merapi about 31° (1,100 m and 1,820 m). Paricutín and Merapi differ by less than the error of the measurement, so both orders are fine. Lower half of Merapi: about 8° (1,100 m and 7,760 m).',
          'Step 5: Tambora about 12° (1,350 m and 6,200 m), Anak Krakatau about 27° (130 m and 260 m). Its top is nearly flat: with B on the right rim, a little higher, you get only 20°. Two or three degrees more or less are normal, because the posts are placed by eye.',
          'Mauna Loa is built of runny lava that spread far. The cones consist of ash, stones, cinders and stiff lava that stayed near the opening.',
          'Try this 1: about five. The picture shows 19 km of Merapi and 93 km of Mauna Loa.',
          'Try this 2: yes. Leave less gas in the magma. At stickiness 100 the gas must stay below 20, at stickiness 75 below 25. Then a lava dome grows slowly.',
          'Try this 3: sticky magma with much gas, for example 80 and 80. Let it erupt until the mountain is large, press "Empty the magma chamber" and wait. Then switch on "Erupting" again. Any magma builds the young cone.',
        ],
        listen: '"Mauna Loa is the highest, so it must be the most dangerous." Ask: "What did you see when the magma was runny? Where did the gas go?"',
        oneDevice: 'Show the page on the board. Each group gets one volcano and says "left" or "right" until its posts stand well. One student records. In the second part the class votes with thumbs before every eruption: quiet or explosive?',
      },
      id: {
        goal: 'Siswa mengukur kemiringan lereng gunung api nyata dan menjelaskan perbedaannya dengan sifat magma: seberapa kental dan seberapa banyak gasnya.',
        time: 'Dua jam pelajaran (2 × 35 menit di SD, 2 × 40 menit di SMP). Jam pertama: prediksi dan lab (Gunung nyata). Jam kedua: Magma dan letusan, kuis, dan diskusi. Jika hanya ada satu jam pelajaran, lewati langkah 4 dan 5.',
        before: [
          'Minta siswa menggambar "gunung api" dalam satu menit, lalu tempelkan gambarnya di papan. Kebanyakan akan menggambar kerucut yang curam. Simpan gambar itu untuk akhir pelajaran.',
          'Setiap siswa menulis urutan dan ketiga kemiringan di kotak prediksi sebelum pengukuran pertama.',
          'Tunjukkan kemiringan 30° dengan buku dan busur derajat. Tampaknya lebih curam daripada dugaan kebanyakan orang.',
        ],
        during: [
          'Berpasangan: satu siswa menggeser patok, satu lagi membaca angkanya. Mereka bertukar tugas pada setiap gunung.',
          'Tanyakan: "Mengapa A harus selalu di garis putus-putus?" (Agar pengujiannya adil: selalu separuh bagian atas.)',
          'Pada jam kedua, minta mereka menebak apa yang akan terjadi sebelum menyalakan "Meletus", dan mengubah hanya satu penggeser setiap kali.',
        ],
        after: [
          'Lihat kembali gambar dari awal pelajaran. Tipe apa yang digambar kelas? Tipe apa yang belum ada?',
          'Tanyakan siapa yang tinggal di dekat gunung api atau mengenal orang yang tinggal di sana. Apa arti tingkat aktivitas gunung api, dan ke mana jalur evakuasinya?',
          'Sampaikan apa yang tidak ada di model ini: air yang bertemu magma, lahar, dan magma yang berubah dari satu letusan ke letusan berikutnya.',
        ],
        answers: [
          'Lab, separuh bagian atas lereng kiri: Mauna Loa sekitar 7° (naik 2.080 m, jarak 17.700 m), Paricutín sekitar 30° (130 m dan 230 m), Merapi sekitar 31° (1.100 m dan 1.820 m). Selisih Paricutín dan Merapi lebih kecil daripada kesalahan pengukuran, jadi kedua urutan boleh. Separuh bagian bawah Merapi: sekitar 8° (1.100 m dan 7.760 m).',
          'Langkah 5: Tambora sekitar 12° (1.350 m dan 6.200 m), Anak Krakatau sekitar 27° (130 m dan 260 m). Puncaknya hampir datar: dengan B di bibir kanan yang sedikit lebih tinggi, hasilnya hanya 20°. Selisih dua atau tiga derajat itu wajar, karena patok diletakkan dengan perkiraan mata.',
          'Mauna Loa terbentuk dari lava encer yang menyebar jauh. Gunung berbentuk kerucut terdiri atas abu, batu, sinder, dan lava kental yang tinggal di dekat lubangnya.',
          'Coba ini 1: sekitar lima. Gambar menunjukkan 19 km dari Merapi dan 93 km dari Mauna Loa.',
          'Coba ini 2: bisa. Kurangi gas di dalam magma. Pada kekentalan 100 gasnya harus di bawah 20, pada kekentalan 75 di bawah 25. Kubah lava lalu tumbuh perlahan.',
          'Coba ini 3: magma kental dengan banyak gas, misalnya 80 dan 80. Biarkan meletus sampai gunungnya besar, tekan "Kosongkan dapur magma", lalu tunggu. Setelah itu nyalakan lagi "Meletus". Magma apa pun bisa membentuk kerucut mudanya.',
        ],
        listen: '"Mauna Loa paling tinggi, jadi pasti paling berbahaya." Tanyakan: "Apa yang kamu lihat saat magmanya encer? Ke mana gasnya pergi?"',
        oneDevice: 'Tampilkan halaman ini di papan. Setiap kelompok mendapat satu gunung dan memberi aba-aba "kiri" atau "kanan" sampai patoknya tepat. Satu siswa mencatat. Pada bagian kedua, kelas memilih dengan jempol sebelum setiap letusan: tenang atau meledak?',
      },
    },
  },
};
