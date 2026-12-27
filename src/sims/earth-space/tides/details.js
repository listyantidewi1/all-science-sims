// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Measure how many hours lie between two high waters and explain why it is not exactly twelve.',
      'Show how the positions of Moon and Sun make tides larger or smaller.',
      'Find an unknown distance of a Moon from the height of its tide.',
      'Compare a simple model with the tides measured in two Indonesian harbours.',
    ],
    id: [
      'Mengukur berapa jam di antara dua air pasang dan menjelaskan mengapa bukan tepat dua belas.',
      'Menunjukkan bagaimana posisi Bulan dan Matahari membuat pasang lebih besar atau lebih kecil.',
      'Menentukan jarak sebuah Bulan yang tidak diketahui dari tinggi pasangnya.',
      'Membandingkan model sederhana dengan pasang yang diukur di dua pelabuhan di Indonesia.',
    ],
  },
  tryThis: {
    en: [
      'Earth covered with water: play two days and watch the yellow dot. How often does it pass a bulge?',
      'Compare 0 days since new Moon with 7.5 days. What happens to the height of the tide?',
      'Tanjung Priok, two days from new Moon: how many clear high waters are there each day? Compare with Bagansiapiapi.',
    ],
    id: [
      'Bumi yang tertutup air: putar dua hari dan amati titik kuning. Berapa kali titik itu melewati tonjolan?',
      'Bandingkan 0 hari sejak bulan baru dengan 7,5 hari. Apa yang terjadi pada tinggi pasangnya?',
      'Tanjung Priok, dua hari sejak bulan baru: berapa air pasang yang jelas setiap hari? Bandingkan dengan Bagansiapiapi.',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'The Moon\'s gravity pulls on every part of Earth, but not equally. The side of Earth facing the Moon is about 6,400 km closer than the centre and is pulled a little harder; the far side is pulled a little less. Earth as a whole falls toward the Moon with the pull felt at its centre, so what matters is the difference: the near side is pulled ahead of the centre, and the far side lags behind. These leftover pulls, called the tidal force, stretch Earth along the Earth–Moon line. The oceans, being free to flow, pile up into two bulges, one facing the Moon and one facing directly away, while the water in between is drawn down.',
        'Earth rotates once a day underneath these bulges, so a point on the coast passes through a high-water bulge, then a low, then the second bulge, then another low. That gives roughly two high tides and two low tides each day. Because the Moon moves along its orbit in the same direction Earth spins, Earth needs about 24 hours 50 minutes to bring the Moon back overhead, so successive high tides are about 12 hours 25 minutes apart and arrive about 50 minutes later each day.',
        'The Sun also raises tides. It is 27 million times more massive than the Moon, but it is about 390 times farther away, and the tidal force depends on mass divided by the cube of the distance. The cube of 390 is about 59 million, so the Sun\'s tidal effect is only 27/59, about 0.46 of the Moon\'s. On an Earth covered with water, a coast at the equator would see a difference of 54 cm between high and low water from the Moon alone and 25 cm from the Sun alone. When the Sun and Moon line up, at new moon and full moon, the two add up and we get large spring tides. When they are at right angles, at the quarter moons, high water from the Sun falls on low water from the Moon, and we get small neap tides.',
        'This is the equilibrium tide of an ideal Earth without land. Real tides are shaped by continents, by the depth and shape of the sea in which water sloshes back and forth, and by friction. That is why the sim also shows two real harbours. In Bagansiapiapi in Riau the water rises and falls twice a day, by more than 4 metres at spring tide. In Tanjung Priok in Jakarta it moves by about one metre and on most days only once a day, because the Java Sea answers most strongly to the daily part of the tide. The curves add the four largest parts of the tide with the heights measured there: M2 (Moon, twice a day), S2 (Sun, twice a day), K1 and O1 (once a day). The heights are measured, but the clock times are only an example, and smaller parts, wind and rain are left out. Never use the sim to plan a trip at sea: look at the official tide table.',
      ],
      id: [
        'Gravitasi Bulan menarik setiap bagian Bumi, tetapi tidak sama kuat. Sisi Bumi yang menghadap Bulan sekitar 6.400 km lebih dekat daripada pusat Bumi dan ditarik sedikit lebih kuat; sisi yang jauh ditarik sedikit lebih lemah. Bumi secara keseluruhan jatuh ke arah Bulan dengan tarikan yang dirasakan di pusatnya, jadi yang penting adalah selisihnya: sisi dekat ditarik mendahului pusat, dan sisi jauh tertinggal di belakang. Tarikan sisa ini, yang disebut gaya pasang surut, meregangkan Bumi di sepanjang garis Bumi–Bulan. Lautan, yang bebas mengalir, menumpuk menjadi dua tonjolan, satu menghadap Bulan dan satu tepat membelakanginya, sementara air di antaranya tertarik turun.',
        'Bumi berputar sekali sehari di bawah tonjolan ini, sehingga sebuah titik di pantai melewati tonjolan air pasang, lalu surut, lalu tonjolan kedua, lalu surut lagi. Hasilnya kira-kira dua kali pasang dan dua kali surut setiap hari. Karena Bulan bergerak di orbitnya searah dengan putaran Bumi, Bumi membutuhkan sekitar 24 jam 50 menit untuk membawa Bulan kembali tepat di atas, sehingga pasang berikutnya berjarak sekitar 12 jam 25 menit dan datang sekitar 50 menit lebih lambat setiap hari.',
        'Matahari juga menimbulkan pasang. Massanya 27 juta kali massa Bulan, tetapi jaraknya sekitar 390 kali lebih jauh, dan gaya pasang surut bergantung pada massa dibagi pangkat tiga jarak. Pangkat tiga dari 390 kira-kira 59 juta, sehingga efek pasang Matahari hanya 27/59, sekitar 0,46 kali efek Bulan. Pada Bumi yang tertutup air, pantai di khatulistiwa akan mengalami selisih 54 cm antara pasang dan surut dari Bulan saja dan 25 cm dari Matahari saja. Saat Matahari dan Bulan segaris, pada bulan baru dan purnama, keduanya saling menambah dan terjadilah pasang purnama yang besar. Saat keduanya tegak lurus, pada bulan kuartal, pasang dari Matahari jatuh pada surut dari Bulan, dan terjadilah pasang perbani yang kecil.',
        'Ini adalah pasang kesetimbangan pada Bumi ideal tanpa daratan. Pasang sungguhan dibentuk oleh benua, oleh kedalaman dan bentuk laut tempat air berayun bolak-balik, dan oleh gesekan. Karena itu simulasi ini juga menampilkan dua pelabuhan sungguhan. Di Bagansiapiapi, Riau, air naik dan turun dua kali sehari, lebih dari 4 meter saat pasang purnama. Di Tanjung Priok, Jakarta, air bergerak sekitar satu meter dan pada sebagian besar hari hanya sekali sehari, karena Laut Jawa paling kuat menanggapi bagian harian dari pasang surut. Kurvanya menjumlahkan empat bagian terbesar dari pasang surut dengan tinggi yang diukur di sana: M2 (Bulan, dua kali sehari), S2 (Matahari, dua kali sehari), K1 dan O1 (sekali sehari). Tingginya hasil pengukuran, tetapi jamnya hanya contoh, dan bagian yang lebih kecil, angin, serta hujan diabaikan. Jangan pernah memakai simulasi ini untuk merencanakan perjalanan di laut: lihat tabel pasang surut resmi.',
      ],
    },
    figure: {
      caption: {
        en: 'Top: the Moon pulls the near side of Earth harder than the centre, and the centre harder than the far side. Bottom: subtract the pull on the centre (which moves Earth as a whole) and what remains, the tidal force, stretches Earth along the Earth–Moon line, raising two bulges.',
        id: 'Atas: Bulan menarik sisi dekat Bumi lebih kuat daripada pusatnya, dan pusat lebih kuat daripada sisi jauh. Bawah: kurangkan tarikan pada pusat (yang menggerakkan Bumi secara keseluruhan), dan yang tersisa, gaya pasang surut, meregangkan Bumi di sepanjang garis Bumi–Bulan sehingga timbul dua tonjolan.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Why there are two tidal bulges', 'Mengapa ada dua tonjolan pasang')}">
  <style>text{font:12px system-ui,sans-serif;fill:currentColor}.m{fill:none;stroke:currentColor;stroke-width:1.2;opacity:.5}.f{stroke-width:2.4;fill:none}.s{font-size:10.5px}</style>
  <text x="8" y="16" class="s">${L('1. Moon\'s pull: stronger on the near side', '1. Tarikan Bulan: lebih kuat di sisi dekat')}</text>
  <circle cx="110" cy="66" r="30" class="m"/>
  <circle cx="320" cy="66" r="10" fill="currentColor" opacity=".7"/>
  <text x="320" y="92" text-anchor="middle" class="s">${L('Moon', 'Bulan')}</text>
  <line x1="80" y1="66" x2="98" y2="66" class="f" stroke="#3b82f6" marker-end="url(#a)"/>
  <line x1="110" y1="56" x2="136" y2="56" class="f" stroke="#3b82f6" marker-end="url(#a)"/>
  <line x1="140" y1="66" x2="176" y2="66" class="f" stroke="#3b82f6" marker-end="url(#a)"/>
  <circle cx="110" cy="56" r="2.5" fill="currentColor"/>
  <text x="46" y="100" class="s" fill="#3b82f6">${L('far side: weak', 'sisi jauh: lemah')}</text>
  <text x="104" y="44" class="s" fill="#3b82f6">${L('centre', 'pusat')}</text>
  <text x="150" y="100" class="s" fill="#3b82f6">${L('near side: strong', 'sisi dekat: kuat')}</text>
  <text x="8" y="130" class="s">${L('2. Minus the pull on the centre = tidal force', '2. Dikurangi tarikan pada pusat = gaya pasang surut')}</text>
  <ellipse cx="110" cy="180" rx="46" ry="26" fill="#3b82f6" opacity=".3"/>
  <circle cx="110" cy="180" r="30" class="m"/>
  <circle cx="320" cy="180" r="10" fill="currentColor" opacity=".7"/>
  <line x1="140" y1="180" x2="170" y2="180" class="f" stroke="#ef4444" marker-end="url(#a)"/>
  <line x1="80" y1="180" x2="50" y2="180" class="f" stroke="#ef4444" marker-end="url(#a)"/>
  <line x1="110" y1="146" x2="110" y2="158" class="f" stroke="#ef4444" marker-end="url(#a)"/>
  <line x1="110" y1="214" x2="110" y2="202" class="f" stroke="#ef4444" marker-end="url(#a)"/>
  <text x="176" y="184" class="s" fill="#ef4444">${L('bulge toward Moon', 'tonjolan ke arah Bulan')}</text>
  <text x="46" y="226" class="s" fill="#ef4444">${L('bulge away from Moon', 'tonjolan menjauhi Bulan')}</text>
  <text x="196" y="226" class="s" fill="#3b82f6">${L('blue = ocean, exaggerated', 'biru = lautan, dibesar-besarkan')}</text>
  <defs><marker id="a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Tides are caused by the difference in the Moon\'s pull across Earth, not by the pull itself.',
        'That difference stretches Earth along the Earth–Moon line, producing two bulges: one toward the Moon and one away from it.',
        'Earth rotating under two bulges gives about two high and two low tides a day, roughly 12 hours 25 minutes apart.',
        'The Sun\'s tidal effect is about 0.46 of the Moon\'s; aligned they give spring tides, at right angles they give neap tides.',
        'Real tides depend heavily on coastlines and ocean basins, so the simple two-bulge model is only the starting point.',
      ],
      id: [
        'Pasang surut disebabkan oleh selisih tarikan Bulan di seluruh Bumi, bukan oleh tarikan itu sendiri.',
        'Selisih itu meregangkan Bumi di sepanjang garis Bumi–Bulan, menghasilkan dua tonjolan: satu ke arah Bulan dan satu menjauhinya.',
        'Bumi yang berputar di bawah dua tonjolan mengalami sekitar dua pasang dan dua surut sehari, berjarak kira-kira 12 jam 25 menit.',
        'Efek pasang Matahari sekitar 0,46 kali efek Bulan; saat segaris menghasilkan pasang purnama, saat tegak lurus menghasilkan pasang perbani.',
        'Pasang sungguhan sangat bergantung pada garis pantai dan cekungan samudra, sehingga model dua tonjolan yang sederhana hanyalah titik awal.',
      ],
    },
    vocabulary: {
      en: [
        ['Tidal force', 'The difference between the gravitational pull at a point on Earth and the pull at Earth\'s centre; it stretches Earth along the line to the Moon.'],
        ['Tidal bulge', 'A region where the ocean is raised by the tidal force; there are two, on opposite sides of Earth.'],
        ['High tide and low tide', 'The highest and lowest water levels at a coast as Earth rotates through the bulges and the troughs between them.'],
        ['Tidal range', 'The height difference between high tide and low tide.'],
        ['Spring tide', 'A larger-than-usual tidal range at new and full moon, when the Sun and Moon pull along the same line.'],
        ['Neap tide', 'A smaller-than-usual tidal range at the quarter moons, when the Sun and Moon are at right angles.'],
        ['Semidiurnal tide', 'A tide pattern with two highs and two lows per day, as in Bagansiapiapi and on most coasts.'],
        ['Lunar day', 'The time for the Moon to return overhead, about 24 hours 50 minutes, because the Moon moves along its orbit while Earth spins.'],
      ],
      id: [
        ['Gaya pasang surut', 'Selisih antara tarikan gravitasi di suatu titik di Bumi dan tarikan di pusat Bumi; gaya ini meregangkan Bumi di sepanjang garis ke Bulan.'],
        ['Tonjolan pasang', 'Daerah tempat permukaan laut terangkat oleh gaya pasang surut; ada dua, di sisi Bumi yang berlawanan.'],
        ['Pasang dan surut', 'Permukaan air tertinggi dan terendah di pantai saat Bumi berputar melewati tonjolan dan lembah di antaranya.'],
        ['Rentang pasang', 'Selisih tinggi antara air pasang dan air surut.'],
        ['Pasang purnama', 'Rentang pasang yang lebih besar dari biasanya saat bulan baru dan purnama, ketika Matahari dan Bulan menarik sepanjang garis yang sama.'],
        ['Pasang perbani', 'Rentang pasang yang lebih kecil dari biasanya saat bulan kuartal, ketika Matahari dan Bulan tegak lurus.'],
        ['Pasang semidiurnal', 'Pola pasang dengan dua kali pasang dan dua kali surut per hari, seperti di Bagansiapiapi dan di sebagian besar pantai.'],
        ['Hari bulan', 'Waktu bagi Bulan untuk kembali tepat di atas kepala, sekitar 24 jam 50 menit, karena Bulan bergerak di orbitnya sementara Bumi berputar.'],
      ],
    },
    misconceptions: {
      en: [
        ['The Moon pulls the water up on the side facing it, so there should be only one bulge.', 'The Moon pulls the whole Earth, and it pulls the near side harder than the centre and the centre harder than the far side. Relative to the centre, the near side is pulled toward the Moon and the far side is left behind, so Earth is stretched and there are two bulges.'],
        ['Spring tides happen in the spring season.', 'The name has nothing to do with the season; it comes from the water "springing up". Spring tides happen twice every month, at new moon and full moon, all year round.'],
        ['The Sun is far more massive than the Moon, so it must dominate the tides.', 'Tidal force falls off with the cube of distance. The Sun\'s enormous mass is outweighed by its 390-times-greater distance, leaving it with only about 46% of the Moon\'s tidal effect.'],
        ['High tide happens exactly when the Moon is overhead.', 'With only the Moon on an Earth covered with water it does, but real bulges lag behind the Moon because water takes time to move and is blocked by continents. On many coasts high tide comes hours after the Moon passes overhead.'],
      ],
      id: [
        ['Bulan menarik air naik di sisi yang menghadapnya, jadi seharusnya hanya ada satu tonjolan.', 'Bulan menarik seluruh Bumi, dan menarik sisi dekat lebih kuat daripada pusat, serta pusat lebih kuat daripada sisi jauh. Relatif terhadap pusat, sisi dekat tertarik ke arah Bulan dan sisi jauh tertinggal, sehingga Bumi teregang dan ada dua tonjolan.'],
        ['Pasang purnama hanya terjadi saat bulan purnama.', 'Pasang purnama terjadi dua kali setiap bulan: saat purnama dan juga saat bulan baru, karena pada keduanya Matahari dan Bulan segaris dengan Bumi dan tarikannya saling menguatkan.'],
        ['Matahari jauh lebih masif daripada Bulan, jadi pastilah Matahari yang mendominasi pasang surut.', 'Gaya pasang surut berkurang mengikuti pangkat tiga jarak. Massa Matahari yang sangat besar kalah oleh jaraknya yang 390 kali lebih jauh, sehingga efek pasangnya hanya sekitar 46% dari efek Bulan.'],
        ['Air pasang terjadi tepat saat Bulan di atas kepala.', 'Dengan Bulan saja pada Bumi yang tertutup air memang begitu, tetapi tonjolan sungguhan tertinggal di belakang Bulan karena air butuh waktu untuk bergerak dan terhalang benua. Di banyak pantai, air pasang datang beberapa jam setelah Bulan melintas di atas kepala.'],
      ],
    },
    realWorld: {
      en: [
        'Tide tables, used by fishers, sailors and port operators, are built by adding many such curves, each with a height and time measured over months or years at the harbour itself.',
        'The Bay of Fundy in Canada has the largest tidal range on Earth, up to about 16 metres, because the natural sloshing period of the bay matches the 12 hour 25 minute tidal rhythm.',
        'Tidal friction slowly transfers Earth\'s spin to the Moon\'s orbit: the day lengthens by about 2 milliseconds per century and the Moon drifts away about 3.8 cm per year.',
        'The same tidal stretching, acting on the Moon, locked its rotation so that it always shows us the same face; Jupiter\'s moon Io is squeezed so hard by tides that its interior melts and it is covered in volcanoes.',
      ],
      id: [
        'Tabel pasang surut, yang dipakai nelayan, pelaut, dan pengelola pelabuhan, dibuat dengan menjumlahkan banyak kurva seperti ini, masing-masing dengan tinggi dan waktu yang diukur selama berbulan-bulan atau bertahun-tahun di pelabuhan itu sendiri.',
        'Teluk Fundy di Kanada memiliki rentang pasang terbesar di Bumi, sampai sekitar 16 meter, karena periode ayunan alami teluk itu cocok dengan irama pasang 12 jam 25 menit.',
        'Gesekan pasang surut perlahan memindahkan putaran Bumi ke orbit Bulan: hari bertambah panjang sekitar 2 milidetik per abad dan Bulan menjauh sekitar 3,8 cm per tahun.',
        'Regangan pasang surut yang sama, yang bekerja pada Bulan, mengunci rotasinya sehingga Bulan selalu menunjukkan wajah yang sama kepada kita; bulan Jupiter, Io, diremas begitu kuat oleh pasang surut sehingga bagian dalamnya meleleh dan permukaannya penuh gunung api.',
      ],
    },
    questions: {
      en: [
        { q: 'The Sun has about 27 million times the mass of the Moon but is about 390 times farther from Earth. Show that its tidal effect is less than half the Moon\'s.', a: 'Tidal force is proportional to mass divided by distance cubed. 390 × 390 × 390 is about 59 million, so the Sun\'s tidal effect relative to the Moon\'s is 27 million / 59 million, about 0.46. In the lab you find the same: 24.6 cm for the Sun and 53.5 cm for the Moon.' },
        { q: 'Take the Moon\'s effect as 1.00 and the Sun\'s as 0.46. How many times larger is the difference between high and low water at spring tide than at neap tide?', a: 'Aligned: 1.00 + 0.46 = 1.46. At right angles: 1.00 − 0.46 = 0.54. The ratio is 1.46 / 0.54, about 2.7. Real coasts show a smaller contrast because local basin effects dominate, but on most coasts spring ranges are clearly bigger than neap ranges.' },
        { q: 'If a coast has high tide at 6:00 this morning, when are the next two high tides expected, and why not at 18:00 and 6:00 sharp?', a: 'About 18:25 today and 6:50 tomorrow. Successive highs are about 12 hours 25 minutes apart because the Moon moves along its orbit while Earth spins, so Earth needs 24 hours 50 minutes, not 24 hours, to bring the Moon back overhead; two bulges fit in that lunar day.' },
      ],
      id: [
        { q: 'Massa Matahari sekitar 27 juta kali massa Bulan, tetapi jaraknya dari Bumi sekitar 390 kali lebih jauh. Tunjukkan bahwa efek pasangnya kurang dari separuh efek Bulan.', a: 'Gaya pasang surut sebanding dengan massa dibagi pangkat tiga jarak. 390 × 390 × 390 kira-kira 59 juta, sehingga efek pasang Matahari relatif terhadap Bulan adalah 27 juta / 59 juta, sekitar 0,46. Di lab kamu menemukan hal yang sama: 24,6 cm untuk Matahari dan 53,5 cm untuk Bulan.' },
        { q: 'Anggap efek Bulan 1,00 dan efek Matahari 0,46. Berapa kali lebih besar selisih pasang dan surut saat pasang purnama dibanding saat pasang perbani?', a: 'Segaris: 1,00 + 0,46 = 1,46. Tegak lurus: 1,00 − 0,46 = 0,54. Rasionya 1,46 / 0,54, sekitar 2,7. Pantai sungguhan menunjukkan perbedaan yang lebih kecil karena efek cekungan setempat mendominasi, tetapi di sebagian besar pantai rentang pasang purnama jelas lebih besar daripada pasang perbani.' },
        { q: 'Jika suatu pantai mengalami air pasang pukul 6.00 pagi ini, kapan dua pasang berikutnya diperkirakan terjadi, dan mengapa bukan tepat pukul 18.00 dan 6.00?', a: 'Sekitar pukul 18.25 hari ini dan 6.50 besok. Pasang berikutnya berjarak sekitar 12 jam 25 menit karena Bulan bergerak di orbitnya sementara Bumi berputar, sehingga Bumi membutuhkan 24 jam 50 menit, bukan 24 jam, untuk membawa Bulan kembali tepat di atas kepala; dua tonjolan tercakup dalam satu hari bulan itu.' },
      ],
    },
    quiz: {
      en: [
        { q: 'In the lab with only the Moon, high water comes at 12.4, 24.9 and 37.3 hours. Why not every 12 hours?', options: [
          { text: 'The water needs time to flow', why: 'In this model the water answers at once. The delay comes from the Moon.' },
          { text: 'The Moon moves on while the Earth turns', why: 'After one turn the Earth must turn a little further to face the Moon again. That takes 24.8 hours, with two high waters in it.', right: true },
          { text: 'The Earth turns once in 24.8 hours', why: 'Then the Sun would also need 24.8 hours. With only the Sun, high water comes every 12.0 hours.' },
        ] },
        { q: 'A planet has two equal moons, but one is twice as far away as the other. How strong is the tide of the far moon compared with the near one?', options: [
          { text: 'Half as strong', why: 'Distance counts much more than that. In the lab, going from 100% to 70% nearly triples the tide.' },
          { text: 'A quarter as strong', why: 'That is true for gravity itself. The tide comes from the difference in gravity across the planet and falls faster.' },
          { text: 'An eighth as strong', why: 'The tide falls with the cube of the distance: 2 × 2 × 2 = 8.', right: true },
        ] },
        { q: 'A friend at Tanjung Priok sees only one high water a day and says: “So the Moon has no influence here.” What do you answer?', options: [
          { text: 'Correct, that tide is made by the wind', why: 'Wind can raise the water, but not in the same rhythm day after day.' },
          { text: 'Moon and Sun drive it, but the shape of the sea decides which rhythm grows', why: 'The pull also has a daily part, because the Moon mostly stands north or south of the equator. The Java Sea answers strongly to it.', right: true },
          { text: 'You must have slept through the second one', why: 'The second high water is really almost missing there on most days.' },
        ] },
      ],
      id: [
        { q: 'Di lab dengan Bulan saja, air pasang datang pada jam ke-12,4; 24,9; dan 37,3. Mengapa tidak setiap 12 jam?', options: [
          { text: 'Air butuh waktu untuk mengalir', why: 'Dalam model ini air menanggapi seketika. Keterlambatannya berasal dari Bulan.' },
          { text: 'Bulan terus bergerak saat Bumi berputar', why: 'Setelah satu putaran, Bumi harus berputar sedikit lagi untuk menghadap Bulan. Itu butuh 24,8 jam, dengan dua air pasang di dalamnya.', right: true },
          { text: 'Bumi berputar sekali dalam 24,8 jam', why: 'Kalau begitu, Matahari juga butuh 24,8 jam. Dengan Matahari saja, air pasang datang setiap 12,0 jam.' },
        ] },
        { q: 'Sebuah planet punya dua bulan yang sama, tetapi yang satu dua kali lebih jauh dari yang lain. Seberapa kuat pasang dari bulan yang jauh dibanding yang dekat?', options: [
          { text: 'Separuhnya', why: 'Jarak berpengaruh jauh lebih besar dari itu. Di lab, dari 100% ke 70% pasangnya hampir tiga kali lipat.' },
          { text: 'Seperempatnya', why: 'Itu benar untuk gravitasinya sendiri. Pasang berasal dari selisih gravitasi di seluruh planet dan berkurang lebih cepat.' },
          { text: 'Seperdelapannya', why: 'Pasang berkurang mengikuti pangkat tiga jarak: 2 × 2 × 2 = 8.', right: true },
        ] },
        { q: 'Seorang teman di Tanjung Priok hanya melihat satu air pasang sehari dan berkata: “Jadi Bulan tidak berpengaruh di sini.” Apa jawabanmu?', options: [
          { text: 'Benar, pasang itu dibuat oleh angin', why: 'Angin bisa menaikkan air, tetapi tidak dengan irama yang sama hari demi hari.' },
          { text: 'Bulan dan Matahari menggerakkannya, tetapi bentuk laut menentukan irama mana yang membesar', why: 'Tarikannya juga punya bagian harian, karena Bulan biasanya berada di utara atau selatan khatulistiwa. Laut Jawa menanggapinya dengan kuat.', right: true },
          { text: 'Kamu pasti tertidur saat yang kedua', why: 'Air pasang kedua memang hampir tidak ada di sana pada sebagian besar hari.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils derive the rhythm and height of tides from records and see where a good simple model fails.',
        time: '80 minutes',
        before: 'Ask who has seen the sea far out in the morning and close in the evening. Collect times and places. Do they fit together?',
        during: 'Share out the tasks: some groups take the Moon, some the Sun, then compare. The label “at new Moon” means only the start of the film; the Moon goes on moving.',
        after: 'Look at an official tide table for the nearest harbour. Which of the two harbours in the sim does it resemble? Which days this month are best for collecting shellfish?',
        answers: [
          'Only the Moon: high at 12.4, 24.9 and 37.3 h (26.8 cm), low at 6.2, 18.7 and 31.1 h. Only the Sun: high at 12, 24 and 36 h (12.3 cm). So the Moon\'s tide comes later each day and is more than twice as high.',
          'High minus low on the first day for 0, 4, 7.5, 11, 15 and 22 days: 78, 54, 31, 65, 78 and 30 cm. Largest at new and full Moon.',
          'Distance 100, 90, 80 and 70%: 53.5, 73.4, 104.5 and 156 cm. Moon X gives 104.5 cm: 80%.',
          'Bagansiapiapi: two high waters a day, 2.44 m above and 2.19 m below the mean. Tanjung Priok: one clear high water a day, 0.70 m above.',
          'Bagansiapiapi, 30 days: largest around days 1 and 15 to 16 (about 4.7 m), smallest around days 8 to 9 and 23 to 24 (about 1.7 m), one or two days after new, full and half Moon.',
          'Priok also has about one metre at new and full Moon and about 30 cm around the half Moons. That fits June and December; in March and September the daily part is largest at half Moon.',
          'Sources: Bagansiapiapi from a published table for the Malacca Strait, Tanjung Priok from the means of 1984 to 2004. Real tides can differ by some tens of centimetres.',
          'Try this 1: four times in two days. Try this 2: it falls from 78 to 31 cm. Try this 3: one and two.',
        ],
        listen: '“The Moon pulls the water up, so there is one high water a day.” Let these pupils count with only the Moon, and then ask what is happening on the far side.',
        oneDevice: 'Hide the curve with a sheet of paper and show only the pole. Pupils call out the level every two hours and draw the curve on the board.',
      },
      id: {
        goal: 'Siswa menurunkan irama dan tinggi pasang dari catatan dan melihat di mana model sederhana yang baik gagal.',
        time: '80 menit',
        before: 'Tanyakan siapa yang pernah melihat laut surut jauh di pagi hari dan dekat di sore hari. Kumpulkan waktu dan tempatnya. Apakah cocok?',
        during: 'Bagi tugasnya: beberapa kelompok mengambil Bulan, yang lain Matahari, lalu bandingkan. “Sejak bulan baru” hanya berlaku untuk awal film; Bulan terus bergerak.',
        after: 'Lihat tabel pasang surut resmi untuk pelabuhan terdekat. Mirip pelabuhan yang mana di simulasi? Hari apa bulan ini yang paling baik untuk mencari kerang?',
        answers: [
          'Hanya Bulan: pasang pada jam ke-12,4; 24,9; dan 37,3 (26,8 cm), surut pada jam ke-6,2; 18,7; dan 31,1. Hanya Matahari: pasang pada jam ke-12, 24, dan 36 (12,3 cm). Jadi pasang Bulan datang makin lambat setiap hari dan lebih dari dua kali lebih tinggi.',
          'Selisih pasang dan surut pada hari pertama untuk 0; 4; 7,5; 11; 15; dan 22 hari: 78, 54, 31, 65, 78, dan 30 cm. Paling besar saat bulan baru dan purnama.',
          'Jarak 100, 90, 80, dan 70%: 53,5; 73,4; 104,5; dan 156 cm. Bulan X memberi 104,5 cm: 80%.',
          'Bagansiapiapi: dua air pasang sehari, 2,44 m di atas dan 2,19 m di bawah rata-rata. Tanjung Priok: satu air pasang yang jelas sehari, 0,70 m di atas.',
          'Bagansiapiapi, 30 hari: paling besar sekitar hari ke-1 dan ke-15 sampai 16 (sekitar 4,7 m), paling kecil sekitar hari ke-8 sampai 9 dan ke-23 sampai 24 (sekitar 1,7 m), satu atau dua hari setelah bulan baru, purnama, dan separuh.',
          'Priok juga sekitar satu meter saat bulan baru dan purnama dan sekitar 30 cm di sekitar bulan separuh. Itu cocok untuk Juni dan Desember; pada Maret dan September bagian harian paling besar saat bulan separuh.',
          'Sumber: Bagansiapiapi dari tabel terbitan untuk Selat Malaka, Tanjung Priok dari rata-rata 1984 sampai 2004. Pasang sungguhan bisa berbeda beberapa puluh sentimeter.',
          'Coba ini 1: empat kali dalam dua hari. Coba ini 2: turun dari 78 menjadi 31 cm. Coba ini 3: satu dan dua.',
        ],
        listen: '“Bulan menarik air ke atas, jadi ada satu air pasang sehari.” Minta siswa ini menghitung dengan Bulan saja, lalu tanyakan apa yang terjadi di sisi yang jauh.',
        oneDevice: 'Tutup kurvanya dengan kertas dan tampilkan hanya tiangnya. Siswa menyebutkan tinggi air setiap dua jam dan menggambar kurvanya di papan.',
      },
    },
  },
};
