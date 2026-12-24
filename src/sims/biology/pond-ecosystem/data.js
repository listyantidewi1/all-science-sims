/** The twelve parts of the picture: what they are called, whether they are alive, and what a card says about them. */
export const PARTS = {
  sun: {
    name: { en: 'sunlight', id: 'cahaya matahari' }, alive: false,
    about: { en: 'It comes into the water from above. Algae and water plants make their food with it.', id: 'Cahaya ini masuk ke air dari atas. Alga dan tumbuhan air memakainya untuk membuat makanan.' },
    why: { en: 'Light does not eat, grow or have young.', id: 'Cahaya tidak makan, tidak tumbuh, dan tidak berkembang biak.' },
  },
  heron: {
    name: { en: 'heron', id: 'burung blekok' }, alive: true,
    about: { en: 'The Javan pond heron stands still at the edge and picks small fish out of the water.', id: 'Blekok sawah berdiri diam di tepi kolam lalu mematuk ikan kecil dari air.' },
    why: { en: 'It eats, breathes, grows and has young.', id: 'Blekok makan, bernapas, tumbuh, dan berkembang biak.' },
  },
  algae: {
    name: { en: 'algae', id: 'alga' }, alive: true,
    about: { en: 'Green living things, most of them too small to see without a microscope. Together they colour the water green. They make their own food with sunlight.', id: 'Makhluk hidup hijau, kebanyakan terlalu kecil untuk dilihat tanpa mikroskop. Kalau banyak, air menjadi hijau. Alga membuat makanannya sendiri dengan cahaya matahari.' },
    why: { en: 'They do not walk or swim to their food, but they grow, breathe and divide into new algae.', id: 'Alga tidak berjalan mencari makan, tetapi alga tumbuh, bernapas, dan membelah menjadi alga baru.' },
  },
  fleas: {
    name: { en: 'water fleas', id: 'kutu air' }, alive: true,
    about: { en: 'About 1 millimetre long. They sift algae out of the water. They are not insects: they are related to shrimps.', id: 'Panjangnya sekitar 1 milimeter. Kutu air menyaring alga dari air. Kutu air bukan serangga, melainkan kerabat udang.' },
    why: { en: 'They eat, move and carry eggs.', id: 'Kutu air makan, bergerak, dan membawa telur.' },
  },
  oxygen: {
    name: { en: 'oxygen', id: 'oksigen' }, alive: false,
    about: { en: 'A gas that is dissolved in the water, as sugar is in tea. Nobody can see it: the small double balls are only a drawing. Fish take it in with their gills.', id: 'Gas yang larut di dalam air, seperti gula larut dalam teh. Oksigen tidak kelihatan: bola kembar kecil itu hanya gambaran. Ikan mengambilnya dengan insang.' },
    why: { en: 'Living things need oxygen, but oxygen itself does not live.', id: 'Makhluk hidup memerlukan oksigen, tetapi oksigen sendiri tidak hidup.' },
  },
  small: {
    name: { en: 'small fish', id: 'ikan wader' }, alive: true,
    about: { en: 'Rasboras, about as long as your finger. Here they live on water fleas and on insects that fall into the water.', id: 'Ikan kecil sepanjang jarimu. Di kolam ini wader memakan kutu air dan serangga yang jatuh ke air.' },
    why: { en: 'They eat, breathe, grow and lay eggs.', id: 'Ikan wader makan, bernapas, tumbuh, dan bertelur.' },
  },
  big: {
    name: { en: 'snakehead', id: 'ikan gabus' }, alive: true,
    about: { en: 'A hunter as long as your arm. It eats small fish, and snails and insects too. It can also breathe air at the surface.', id: 'Pemangsa sepanjang lenganmu. Gabus memakan ikan kecil, juga keong dan serangga. Gabus juga dapat menghirup udara di permukaan.' },
    why: { en: 'It eats, breathes, grows and has young.', id: 'Gabus makan, bernapas, tumbuh, dan berkembang biak.' },
  },
  stone: {
    name: { en: 'stone', id: 'batu' }, alive: false,
    about: { en: 'Snails and algae sit on stones under water, and small fish hide behind them.', id: 'Keong dan alga menempel di batu yang ada di dalam air, dan ikan kecil bersembunyi di baliknya.' },
    why: { en: 'It does not eat, breathe or grow.', id: 'Batu tidak makan, tidak bernapas, dan tidak tumbuh.' },
  },
  bacteria: {
    name: { en: 'bacteria', id: 'bakteri' }, alive: true,
    about: { en: 'So small that tens of thousands fit on the dot of an i. They live on everything that has died, and they use up oxygen while they do it. We call them decomposers.', id: 'Sangat kecil: puluhan ribu bakteri muat di titik huruf i. Bakteri hidup dari semua yang sudah mati, dan memakai oksigen saat menguraikannya. Karena itu bakteri disebut pengurai.' },
    why: { en: 'They feed, grow and divide, although they have no mouth and no legs.', id: 'Bakteri mengambil makanan, tumbuh, dan membelah diri, walaupun tidak punya mulut dan kaki.' },
  },
  leaves: {
    name: { en: 'dead leaves', id: 'daun mati' }, alive: false,
    about: { en: 'Dead algae, dead animals and droppings sink to the bottom here too. All of it is food for snails and bacteria.', id: 'Alga mati, bangkai hewan, dan kotoran juga tenggelam ke dasar kolam. Semuanya menjadi makanan keong dan bakteri.' },
    why: { en: 'The leaves were alive on the tree. Now they no longer grow or breathe.', id: 'Dulu daun ini hidup di pohonnya. Sekarang daun ini tidak tumbuh dan tidak bernapas lagi.' },
  },
  snail: {
    name: { en: 'snail', id: 'keong' }, alive: true,
    about: { en: 'It creeps over the bottom and eats water plants and dead leaves.', id: 'Keong merayap di dasar kolam serta memakan tumbuhan air dan daun mati.' },
    why: { en: 'It moves slowly, but it eats, breathes, grows and lays eggs.', id: 'Geraknya lambat, tetapi keong makan, bernapas, tumbuh, dan bertelur.' },
  },
  plants: {
    name: { en: 'water plants', id: 'tumbuhan air' }, alive: true,
    about: { en: 'They grow on the bottom and make their own food with the sunlight that reaches them.', id: 'Tumbuhan ini tumbuh di dasar kolam dan membuat makanannya sendiri dengan cahaya matahari yang sampai ke sana.' },
    why: { en: 'They stay in one place, but they grow, breathe and make new plants.', id: 'Tumbuhan air tidak berpindah tempat, tetapi tumbuh, bernapas, dan berkembang biak.' },
  },
};
export const ORDER = ['sun', 'heron', 'algae', 'fleas', 'oxygen', 'small', 'big', 'stone', 'bacteria', 'leaves', 'snail', 'plants'];
/** From what is eaten to the eater. */
export const EATEN = [['algae', 'fleas'], ['fleas', 'small'], ['small', 'big'], ['small', 'heron'], ['plants', 'snail'], ['leaves', 'snail'], ['leaves', 'bacteria'], ['snail', 'big']];
/** What the model counts: how a number of the model becomes a number for the reader. */
export const COUNTED = [
  { k: 'algae', name: { en: 'Algae', id: 'Alga' }, unit: { en: 'in one drop', id: 'dalam satu tetes' }, color: '#3f8f22' },
  { k: 'plants', name: { en: 'Water plants', id: 'Tumbuhan air' }, unit: { en: '% of the bottom', id: '% dasar kolam' }, color: '#0f7a5a' },
  { k: 'fleas', name: { en: 'Water fleas', id: 'Kutu air' }, unit: { en: 'in a 10-litre bucket', id: 'dalam seember 10 liter' }, color: '#b2600a' },
  { k: 'small', name: { en: 'Small fish', id: 'Ikan wader' }, unit: { en: 'in the pond', id: 'di kolam' }, color: '#23679e' },
  { k: 'big', name: { en: 'Snakeheads', id: 'Ikan gabus' }, unit: { en: 'in the pond', id: 'di kolam' }, color: '#7a3b2e' },
];
