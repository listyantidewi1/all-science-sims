// What the page says about each figure: the question, the task, and what is known and not known about it.
export const FIGURES = [
  {
    id: 'mullerLyer', name: { en: 'Müller-Lyer: two lines', id: 'Müller-Lyer: dua garis' }, short: 'Müller-Lyer', half: 0.45,
    ask: { en: 'Which horizontal line looks longer to you, the upper or the lower one?', id: 'Garis mendatar mana yang tampak lebih panjang bagimu, yang atas atau yang bawah?' },
    task: { en: 'Make the lower line as long as the upper one.', id: 'Buat garis bawah sama panjang dengan garis atas.' },
    ends: [{ en: 'shorter', id: 'lebih pendek' }, { en: 'longer', id: 'lebih panjang' }],
    truth: { en: 'Both horizontal lines are 64 mm long.', id: 'Panjang kedua garis mendatar sama: 64 mm.' },
    known: {
      en: 'Franz Carl Müller-Lyer described it in 1889. The sharper the angle of the fins, the stronger the effect. Children who were born blind saw it too when they were tested two days after the operation that gave them sight.',
      id: 'Franz Carl Müller-Lyer menjelaskannya pada 1889. Makin lancip sudut siripnya, makin kuat efeknya. Anak-anak yang buta sejak lahir juga melihat ilusi ini saat diuji dua hari setelah operasi yang membuat mereka bisa melihat.',
    },
    open: {
      en: 'Why it happens. One idea: the brain takes the fins for the corners of a room that are near or far. Another idea: it judges the end of a line together with its fins and so puts it in the wrong place.',
      id: 'Mengapa hal ini terjadi. Dugaan pertama: otak menganggap sirip itu sebagai sudut ruangan yang dekat atau jauh. Dugaan lain: otak menilai ujung garis bersama siripnya, sehingga letak ujungnya keliru.',
    },
  },
  {
    id: 'ponzo', name: { en: 'Ponzo: two bars on the rails', id: 'Ponzo: dua batang di atas rel' }, short: 'Ponzo', half: 0.45,
    ask: { en: 'Which yellow bar looks longer to you, the upper or the lower one?', id: 'Batang kuning mana yang tampak lebih panjang bagimu, yang atas atau yang bawah?' },
    task: { en: 'Make the upper bar as long in the picture as the lower one.', id: 'Buat batang atas sama panjang di gambar dengan batang bawah.' },
    ends: [{ en: 'shorter', id: 'lebih pendek' }, { en: 'longer', id: 'lebih panjang' }],
    truth: { en: 'Both bars are 30 mm long in the picture.', id: 'Di gambar, panjang kedua batang sama: 30 mm.' },
    known: {
      en: 'It is named after Mario Ponzo, who drew it in 1912, but others had shown something like it before him. Two plain slanting lines are enough, but a picture with rails or a road works too.',
      id: 'Namanya diambil dari Mario Ponzo, yang menggambarnya pada 1912, tetapi orang lain sudah pernah menunjukkan hal serupa. Dua garis miring biasa sudah cukup, tetapi gambar rel atau jalan juga bisa.',
    },
    open: {
      en: 'Whether distance is the cause. Many scientists think that the brain takes the upper bar for farther away, and so for larger. Others say that the slanting lines beside the bar are enough. Experiments do not agree.',
      id: 'Apakah jarak penyebabnya. Banyak ilmuwan menduga otak menganggap batang atas lebih jauh, jadi lebih besar. Yang lain berpendapat garis miring di samping batang saja sudah cukup. Hasil percobaannya belum sejalan.',
    },
  },
  {
    id: 'cafeWall', name: { en: 'Café wall: rows of tiles', id: 'Dinding kafe: baris ubin' }, short: { en: 'Café wall', id: 'Dinding kafe' }, half: 0.9,
    ask: { en: 'Look at the thin grey lines between the rows. Do they look level to you, or do they slope?', id: 'Lihat garis abu-abu tipis di antara baris ubin. Bagimu, apakah garis itu tampak mendatar atau miring?' },
    task: { en: 'Turn the grey lines until they look level.', id: 'Putar garis abu-abu sampai tampak mendatar.' },
    ends: [{ en: 'top row higher on the left', id: 'baris atas lebih tinggi di kiri' }, { en: 'on the right', id: 'di kanan' }],
    truth: { en: 'All grey lines are straight and level. Every row is 10 mm high on the left and on the right.', id: 'Semua garis abu-abu lurus dan mendatar. Setiap baris tingginya 10 mm, baik di kiri maupun di kanan.' },
    known: {
      en: 'It was found on the tiled wall of a café in Bristol, England. Richard Gregory and Priscilla Heard described it in 1979. The lines must be thin, and their grey must lie about between the dark and the light tiles.',
      id: 'Ilusi ini ditemukan di dinding ubin sebuah kafe di Bristol, Inggris. Richard Gregory dan Priscilla Heard menjelaskannya pada 1979. Garisnya harus tipis, dan abu-abunya kira-kira berada di antara warna ubin gelap dan terang.',
    },
    open: {
      en: 'What exactly happens in the eye and the brain. There are several models. They all start from the edges between dark, grey and light, but they do not agree on the next step.',
      id: 'Apa tepatnya yang terjadi di mata dan otak. Ada beberapa model. Semuanya bermula dari tepi antara gelap, abu-abu, dan terang, tetapi belum sepakat tentang langkah berikutnya.',
    },
  },
  {
    id: 'ebbinghaus', name: { en: 'Ebbinghaus: two orange discs', id: 'Ebbinghaus: dua lingkaran jingga' }, short: 'Ebbinghaus', half: 0.26,
    ask: { en: 'Which orange disc looks larger to you, the one among large circles or the one among small circles?', id: 'Lingkaran jingga mana yang tampak lebih besar bagimu, yang di antara lingkaran besar atau yang di antara lingkaran kecil?' },
    task: { en: 'Make the orange disc among the small circles as large as the other one.', id: 'Buat lingkaran jingga di antara lingkaran kecil sama besar dengan yang satunya.' },
    plain: { en: 'Make the right orange disc as large as the left one.', id: 'Buat lingkaran jingga kanan sama besar dengan yang kiri.' },
    ends: [{ en: 'smaller', id: 'lebih kecil' }, { en: 'larger', id: 'lebih besar' }],
    truth: { en: 'Both orange discs are 18 mm across.', id: 'Garis tengah kedua lingkaran jingga sama: 18 mm.' },
    known: {
      en: 'It is named after Hermann Ebbinghaus. In a study from 2010 it hardly fooled children under seven, but it did fool adults.',
      id: 'Namanya diambil dari Hermann Ebbinghaus. Dalam sebuah penelitian tahun 2010, anak di bawah tujuh tahun hampir tidak tertipu, sedangkan orang dewasa tertipu.',
    },
    open: {
      en: 'What matters most: the size of the circles, how far away they are, or how completely they surround the disc. All three seem to play a part.',
      id: 'Apa yang paling berpengaruh: besar lingkaran di sekitarnya, jaraknya, atau seberapa rapat lingkaran itu mengelilinginya. Ketiganya tampaknya berperan.',
    },
  },
  {
    id: 'hering', name: { en: 'Hering: two lines on rays', id: 'Hering: dua garis di atas sinar' }, short: 'Hering', half: 0.25,
    ask: { en: 'Do the two dark lines look straight to you, or bent?', id: 'Bagimu, apakah kedua garis gelap itu tampak lurus atau melengkung?' },
    task: { en: 'Bend the two lines until they look straight.', id: 'Lengkungkan kedua garis sampai tampak lurus.' },
    ends: [{ en: 'closer in the middle', id: 'tengahnya merapat' }, { en: 'wider in the middle', id: 'tengahnya melebar' }],
    truth: { en: 'Both lines are straight. The gap between them is 44 mm in the middle and at both ends.', id: 'Kedua garis lurus. Jarak di antaranya 44 mm, baik di tengah maupun di kedua ujung.' },
    known: {
      en: 'Ewald Hering described it in 1861. The rays do it: without them the lines look straight.',
      id: 'Ewald Hering menjelaskannya pada 1861. Penyebabnya garis-garis yang memancar: tanpa itu, kedua garis tampak lurus.',
    },
    open: {
      en: 'What the brain does with the rays. The old idea: sharp angles look a little larger than they are, and that bends the lines. A newer idea: the rays look like moving forward, and the brain already guesses the next moment.',
      id: 'Apa yang dilakukan otak dengan garis-garis itu. Dugaan lama: sudut lancip tampak sedikit lebih besar daripada sebenarnya, sehingga garisnya tampak melengkung. Dugaan baru: garis yang memancar memberi kesan bergerak maju, dan otak sudah menebak saat berikutnya.',
    },
  },
  {
    id: 'checker', name: { en: 'Checker shadow: two tiles', id: 'Bayangan papan catur: dua petak' }, short: { en: 'Checker', id: 'Papan catur' }, half: 0.7,
    ask: { en: 'Which tile looks darker to you, A or B?', id: 'Petak mana yang tampak lebih gelap bagimu, A atau B?' },
    task: { en: 'Change tile B until its grey looks like that of tile A.', id: 'Ubah petak B sampai abu-abunya tampak seperti petak A.' },
    ends: [{ en: 'darker', id: 'lebih gelap' }, { en: 'lighter', id: 'lebih terang' }],
    truth: { en: 'Tiles A and B have the same grey on the screen: 132, on a scale from 0 (black) to 255 (white).', id: 'Di layar, abu-abu petak A dan B sama: 132, pada skala 0 (hitam) sampai 255 (putih).' },
    known: {
      en: 'Edward Adelson made it in 1995. The brain does not measure light. It compares a tile with its neighbours and allows for the shadow. That is useful: a white shirt still looks white in the shade.',
      id: 'Edward Adelson membuatnya pada 1995. Otak tidak mengukur cahaya. Otak membandingkan sebuah petak dengan petak di sekitarnya dan memperhitungkan bayangan. Itu berguna: baju putih tetap tampak putih di tempat teduh.',
    },
    open: {
      en: 'How much the neighbours do and how much the shadow does, and in which part of the brain it happens.',
      id: 'Seberapa besar pengaruh petak di sekitarnya dan seberapa besar pengaruh bayangan, serta di bagian otak mana hal itu terjadi.',
    },
  },
];
export const figureOf = (id) => FIGURES.find((f) => f.id === id);
