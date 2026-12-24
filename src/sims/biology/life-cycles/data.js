// The five living things: their stages, on which day each stage begins (typical values for warm weather, inside the
// measured ranges), and what is known about them. `wide` is the width of the picture in mm, for the line that shows the
// real size; `bar` is the length of that line in mm. Sources are named in learn.teacher and in the notes below:
//  butterfly   Papilio demoleus: Treubia (Indonesia) 26-38 days before the adult, larva 13-19, pupa 9-14; UF/IFAS IN786
//  grasshopper Oxya: 66-82 days (O. japonica), 90-97 days (O. chinensis) from egg to adult; eggs 8-24 days
//  frog        Fejervarya (Rana) limnocharis: Yu et al. 2016 (eggs), Frogs of Borneo and UNIMAS (tadpoles), Treubia 2018 (Java, adult)
//  chicken     21 days in the egg; KUB kampung hens begin to lay about 22 weeks after hatching
//  mung bean   Balitkabi: first flowers after 33-36 days, harvest after 56-60 days (Vima 1, 2, 3)
export const LIVING = [
  {
    id: 'frog', end: 368, extra: null,
    name: { en: 'Paddy frog', id: 'Katak sawah' }, short: { en: 'Frog', id: 'Katak' },
    kind: {
      en: 'Right. A tadpole looks quite different from its parents, and its whole body changes in the water. This is metamorphosis too, but a frog has no pupa.',
      id: 'Benar. Berudu tampak sangat berbeda dari induknya, dan seluruh tubuhnya berubah di dalam air. Ini juga metamorfosis, tetapi katak tidak punya kepompong.',
    },
    stages: [
      {
        day: 0, wide: 20.6, bar: 5, color: '#4f7fb8', name: { en: 'Eggs', id: 'Telur' },
        text: { en: 'The eggs float on the water of a rice field in a thin layer of clear jelly. Each black dot becomes a small animal.', id: 'Telur mengapung di air sawah dalam lapisan lendir bening yang tipis. Setiap titik hitam akan menjadi seekor hewan kecil.' },
        long: { en: '3 to 4 days in warm water', id: '3 sampai 4 hari di air hangat' },
        ask: { en: 'What comes out of the egg of a frog? Think of the water.', id: 'Apa yang keluar dari telur katak? Ingat, telurnya ada di air.' },
      },
      {
        day: 3, wide: 41, bar: 10, color: '#a8730f', name: { en: 'Tadpole', id: 'Berudu' },
        text: { en: 'It swims with its tail and breathes in water with gills. It has no legs yet. It eats tiny green algae and bits of dead plants, and grows to about 3 cm.', id: 'Berudu berenang dengan ekornya dan bernapas di air dengan insang. Kakinya belum ada. Makanannya ganggang hijau yang sangat kecil dan sisa-sisa tumbuhan. Panjangnya sampai sekitar 3 cm.' },
        long: { en: 'about 3 to 7 weeks; faster in warm water', id: 'sekitar 3 sampai 7 minggu; lebih cepat di air hangat' },
        ask: { en: 'What grows on the tadpole before it can leave the water?', id: 'Apa yang tumbuh pada berudu sebelum ia bisa keluar dari air?' },
      },
      {
        day: 33, wide: 29.8, bar: 5, color: '#5f8a1d', name: { en: 'Young frog', id: 'Katak muda' },
        text: { en: 'It has four legs and breathes air with lungs. The picture shows its first days on land: a piece of the tail is still there and soon disappears. After that it only grows. It eats small insects.', id: 'Kakinya sudah empat dan ia bernapas dengan paru-paru. Gambar ini menunjukkan hari-hari pertamanya di darat: sisa ekornya masih ada dan segera hilang. Setelah itu katak muda tinggal bertambah besar. Makanannya serangga kecil.' },
        long: { en: 'many months, until it can have young ones', id: 'berbulan-bulan, sampai bisa berkembang biak' },
        ask: { en: 'The young frog loses its tail and grows. What is it then?', id: 'Katak muda kehilangan ekornya dan bertambah besar. Lalu menjadi apa?' },
      },
      {
        day: 365, wide: 60.7, bar: 10, color: '#b5502f', name: { en: 'Adult frog', id: 'Katak dewasa' },
        text: { en: 'It is 3 to 5 cm long, lives on land near water and catches insects. In the rainy season the male calls, and the female lays eggs in the water.', id: 'Panjangnya 3 sampai 5 cm. Ia hidup di darat dekat air dan menangkap serangga. Pada musim hujan katak jantan bersuara, dan katak betina bertelur di air.' },
        long: { en: 'adult after about 1 year (males) to 2 years (females) on Java', id: 'dewasa setelah sekitar 1 tahun (jantan) sampai 2 tahun (betina) di Jawa' },
        ask: { en: 'What does an adult frog lay in the water?', id: 'Apa yang dihasilkan katak betina dewasa di air?' },
      },
    ],
  },
  {
    id: 'butterfly', end: 34, extra: null,
    name: { en: 'Lime butterfly', id: 'Kupu-kupu jeruk' }, short: { en: 'Butterfly', id: 'Kupu-kupu' },
    kind: {
      en: 'Right. This is complete metamorphosis: egg, larva, pupa, adult. The young one looks quite different from its parents, and there is a pupa.',
      id: 'Benar. Ini metamorfosis sempurna: telur, larva, pupa, dewasa. Anaknya tampak sangat berbeda dari induknya, dan ada tahap kepompong (pupa).',
    },
    stages: [
      {
        day: 0, wide: 5.35, bar: 1, color: '#4f7fb8', name: { en: 'Egg', id: 'Telur' },
        text: { en: 'The egg is as small as the head of a pin. It sticks to a leaf of an orange or lime tree.', id: 'Telurnya sekecil kepala jarum pentul. Telur itu menempel pada daun pohon jeruk.' },
        long: { en: 'about 3 to 5 days', id: 'sekitar 3 sampai 5 hari' },
        ask: { en: 'What comes out of the egg of a butterfly?', id: 'Apa yang keluar dari telur kupu-kupu?' },
      },
      {
        day: 4, wide: 45, bar: 10, color: '#a8730f', name: { en: 'Caterpillar (larva)', id: 'Ulat (larva)' },
        text: { en: 'It eats leaves all day and grows from 4 mm to about 4 cm. Its skin does not grow, so it sheds its skin again and again. A small one is black and white and looks like a bird dropping. The picture shows the last skin.', id: 'Ulat makan daun sepanjang hari dan tumbuh dari 4 mm sampai sekitar 4 cm. Kulitnya tidak ikut tumbuh, jadi ulat berganti kulit beberapa kali. Ulat kecil berwarna hitam putih, mirip kotoran burung. Gambar ini menunjukkan kulitnya yang terakhir.' },
        long: { en: 'about 12 to 19 days', id: 'sekitar 12 sampai 19 hari' },
        ask: { en: 'The caterpillar is big enough and stops eating. What does it become first?', id: 'Ulat sudah cukup besar dan berhenti makan. Ulat itu menjadi apa dulu?' },
      },
      {
        day: 20, wide: 40, bar: 10, color: '#5f8a1d', name: { en: 'Chrysalis (pupa)', id: 'Kepompong (pupa)' },
        text: { en: 'It does not eat and stays in one place, held by a thread. Inside the case the body is built anew: wings, long legs and a long tongue.', id: 'Kepompong tidak makan dan diam di satu tempat, terikat seutas benang. Di dalamnya tubuh dibentuk ulang: sayap, kaki panjang, dan alat pengisap yang panjang.' },
        long: { en: 'about 7 to 14 days', id: 'sekitar 7 sampai 14 hari' },
        ask: { en: 'What comes out of the chrysalis?', id: 'Apa yang keluar dari kepompong?' },
      },
      {
        day: 31, wide: 117.3, bar: 20, color: '#b5502f', name: { en: 'Butterfly (adult)', id: 'Kupu-kupu (dewasa)' },
        text: { en: 'It drinks nectar, the sweet juice of flowers. Its open wings are 8 to 10 cm wide. The female lays her eggs on leaves that the caterpillars can eat.', id: 'Kupu-kupu mengisap nektar, cairan manis dari bunga. Lebar sayapnya 8 sampai 10 cm. Kupu-kupu betina bertelur di daun yang bisa dimakan ulatnya.' },
        long: { en: 'about 4 to 19 days in captivity', id: 'sekitar 4 sampai 19 hari di penangkaran' },
        ask: { en: 'What does an adult butterfly lay on the leaf?', id: 'Apa yang ditinggalkan kupu-kupu betina di daun?' },
      },
    ],
  },
  {
    id: 'chicken', end: 180, extra: null,
    name: { en: 'Village chicken', id: 'Ayam kampung' }, short: { en: 'Chicken', id: 'Ayam' },
    kind: {
      en: 'Right. A chick already has two legs, two wings and a beak like its parents. It grows and changes its feathers. This is not metamorphosis.',
      id: 'Benar. Anak ayam sudah punya dua kaki, dua sayap, dan paruh seperti induknya. Ia tumbuh besar dan berganti bulu. Ini bukan metamorfosis.',
    },
    stages: [
      {
        day: 0, wide: 190, bar: 50, color: '#4f7fb8', name: { en: 'Eggs', id: 'Telur' },
        text: { en: 'The hen sits on her eggs and keeps them warm. Day 0 is the day on which she begins. A chick grows inside each egg.', id: 'Induk ayam mengerami telurnya supaya tetap hangat. Hari ke-0 adalah hari ia mulai mengeram. Seekor anak ayam tumbuh di dalam setiap telur.' },
        long: { en: 'about 21 days', id: 'sekitar 21 hari' },
        ask: { en: 'What comes out of the egg of a hen?', id: 'Apa yang keluar dari telur ayam?' },
      },
      {
        day: 21, wide: 170, bar: 50, color: '#a8730f', name: { en: 'Chick', id: 'Anak ayam' },
        text: { en: 'It has soft down instead of feathers. It can walk and pick up food soon after it hatches, and warms itself under the hen.', id: 'Tubuhnya tertutup bulu halus. Tidak lama setelah menetas, anak ayam sudah bisa berjalan dan mematuk makanan. Ia menghangatkan diri di bawah induknya.' },
        long: { en: 'about 6 weeks, until the down is gone', id: 'sekitar 6 minggu, sampai bulu halusnya habis berganti' },
        ask: { en: 'The chick loses its soft down and gets real feathers. What is it then?', id: 'Bulu halus anak ayam berganti menjadi bulu biasa. Lalu menjadi apa?' },
      },
      {
        day: 63, wide: 535, bar: 100, color: '#5f8a1d', name: { en: 'Young chicken', id: 'Ayam muda' },
        text: { en: 'Real feathers have taken the place of the down. The comb on its head is still small. It eats seeds, grass and insects.', id: 'Bulu halusnya sudah berganti menjadi bulu biasa. Jengger di kepalanya masih kecil. Makanannya biji-bijian, rumput, dan serangga.' },
        long: { en: 'about 4 months', id: 'sekitar 4 bulan' },
        ask: { en: 'The young chicken keeps growing. What is it when it can lay eggs?', id: 'Ayam muda terus tumbuh. Disebut apa ia ketika sudah bisa bertelur?' },
      },
      {
        day: 175, wide: 627, bar: 100, color: '#b5502f', name: { en: 'Hen (adult)', id: 'Induk ayam (dewasa)' },
        text: { en: 'She is grown up and lays eggs. Chicks can grow in her eggs only if she has mated with a rooster.', id: 'Ayam betina ini sudah dewasa dan bertelur. Anak ayam hanya bisa tumbuh di dalam telur kalau induknya sudah kawin dengan ayam jantan.' },
        long: { en: 'first eggs about 5 to 6 months after hatching', id: 'mulai bertelur sekitar 5 sampai 6 bulan setelah menetas' },
        ask: { en: 'What does a hen lay in her nest?', id: 'Apa yang dihasilkan induk ayam di sarangnya?' },
      },
    ],
  },
  {
    id: 'hopper', end: 100, extra: { from: 'butterfly', index: 2 },
    name: { en: 'Rice grasshopper', id: 'Belalang padi' }, short: { en: 'Grasshopper', id: 'Belalang' },
    kind: {
      en: 'Right. This is incomplete metamorphosis: egg, nymph, adult. The nymph already looks like its parents, and there is no pupa. The chrysalis card stays outside.',
      id: 'Benar. Ini metamorfosis tidak sempurna: telur, nimfa, dewasa. Nimfa sudah mirip induknya, dan tidak ada tahap kepompong. Kartu kepompong tetap di luar.',
    },
    stages: [
      {
        day: 0, wide: 33, bar: 5, color: '#4f7fb8', name: { en: 'Eggs', id: 'Telur' },
        text: { en: 'The female puts a group of eggs into the soil and covers it with foam. Here the soil is cut open, so that you can see them. Each egg is 3 to 4 mm long.', id: 'Belalang betina meletakkan sekelompok telur di dalam tanah dan menutupnya dengan busa. Di sini tanahnya dibelah supaya telurnya terlihat. Panjang tiap telur 3 sampai 4 mm.' },
        long: { en: 'about 1 to 3 weeks', id: 'sekitar 1 sampai 3 minggu' },
        ask: { en: 'What comes out of the egg of a grasshopper? Does it look like its parents?', id: 'Apa yang keluar dari telur belalang? Apakah mirip induknya?' },
      },
      {
        day: 21, wide: 34, bar: 5, color: '#a8730f', name: { en: 'Nymph (young)', id: 'Nimfa (muda)' },
        text: { en: 'It eats the leaves of rice and grass, just like its parents. Its wings are still very short, so it can jump but not fly. It sheds its skin several times, and the wings get longer.', id: 'Nimfa makan daun padi dan rumput, sama seperti induknya. Sayapnya masih sangat pendek, jadi ia bisa melompat tetapi belum bisa terbang. Ia berganti kulit beberapa kali, dan sayapnya makin panjang.' },
        long: { en: 'about 2 months', id: 'sekitar 2 bulan' },
        ask: { en: 'The nymph sheds its skin for the last time and has long wings. What is it then?', id: 'Nimfa berganti kulit untuk terakhir kali dan sayapnya sudah panjang. Lalu menjadi apa?' },
      },
      {
        day: 81, wide: 39.6, bar: 10, color: '#b5502f', name: { en: 'Grasshopper (adult)', id: 'Belalang (dewasa)' },
        text: { en: 'It is 2 to 3.5 cm long and can fly with its long wings. It eats the leaves of rice and grass. Some weeks later the female lays eggs in the soil.', id: 'Panjangnya 2 sampai 3,5 cm dan ia bisa terbang dengan sayapnya yang panjang. Makanannya daun padi dan rumput. Beberapa minggu kemudian belalang betina bertelur di dalam tanah.' },
        long: { en: 'adult about 66 to 97 days after the eggs were laid', id: 'dewasa sekitar 66 sampai 97 hari setelah telur diletakkan' },
        ask: { en: 'What does an adult grasshopper put into the soil?', id: 'Apa yang diletakkan belalang betina di dalam tanah?' },
      },
    ],
  },
  {
    id: 'bean', end: 57, extra: null,
    name: { en: 'Mung bean plant', id: 'Tanaman kacang hijau' }, short: { en: 'Mung bean', id: 'Kacang hijau' },
    kind: {
      en: 'Right. A plant has a life cycle too. It sprouts, grows and gets new parts: leaves, flowers and pods with new seeds. Metamorphosis is a word for animals.',
      id: 'Benar. Tumbuhan juga punya daur hidup. Bijinya berkecambah, lalu tanamannya tumbuh dan mendapat bagian baru: daun, bunga, dan polong berisi biji baru. Kata metamorfosis dipakai untuk hewan.',
    },
    stages: [
      {
        day: 0, wide: 22.6, bar: 5, color: '#4f7fb8', name: { en: 'Seeds', id: 'Biji' },
        text: { en: 'A dry seed rests. When it gets water and warmth it wakes up. First a root comes out, then a stem. Day 0 is the day of planting.', id: 'Biji kering sedang beristirahat. Kalau mendapat air dan suhu hangat, biji mulai tumbuh. Mula-mula keluar akar, lalu batang. Hari ke-0 adalah hari menanam.' },
        long: { en: 'about 4 to 7 days until the stem is above the soil', id: 'sekitar 4 sampai 7 hari sampai batangnya keluar dari tanah' },
        ask: { en: 'What comes out of a wet seed?', id: 'Apa yang keluar dari biji yang basah?' },
      },
      {
        day: 5, wide: 99, bar: 20, color: '#a8730f', name: { en: 'Seedling', id: 'Kecambah' },
        text: { en: 'The first two leaves open. The two thick halves of the seed are still on the stem. They hold food for the first days.', id: 'Dua daun pertama membuka. Dua keping biji yang tebal masih menempel di batang. Keping biji itu berisi cadangan makanan untuk hari-hari pertama.' },
        long: { en: 'about 1 to 2 weeks', id: 'sekitar 1 sampai 2 minggu' },
        ask: { en: 'The seedling gets more and more leaves. What is it then?', id: 'Daun kecambah makin banyak. Lalu menjadi apa?' },
      },
      {
        day: 14, wide: 231, bar: 50, color: '#5f8a1d', name: { en: 'Young plant', id: 'Tanaman muda' },
        text: { en: 'The new leaves have three parts. The plant makes its own food in its leaves, with light, water and air.', id: 'Daun barunya terdiri dari tiga helai. Tanaman membuat makanannya sendiri di daun, dengan cahaya, air, dan udara.' },
        long: { en: 'about 3 weeks', id: 'sekitar 3 minggu' },
        ask: { en: 'The plant is big enough. What opens on it before there are new seeds?', id: 'Tanamannya sudah cukup besar. Apa yang mekar sebelum ada biji baru?' },
      },
      {
        day: 34, wide: 329, bar: 50, color: '#b5502f', name: { en: 'Adult plant', id: 'Tanaman dewasa' },
        text: { en: 'Yellow flowers open. Pods with new seeds grow from the flowers. Ripe pods are black. The picture shows the plant when the first pods are ripe.', id: 'Bunga kuning mekar. Dari bunga tumbuh polong yang berisi biji baru. Polong yang masak berwarna hitam. Gambar ini menunjukkan tanaman ketika polong pertamanya masak.' },
        long: { en: 'first flowers after 33 to 36 days, harvest after 56 to 60 days', id: 'bunga pertama setelah 33 sampai 36 hari, panen setelah 56 sampai 60 hari' },
        ask: { en: 'What is inside the ripe pods?', id: 'Apa isi polong yang masak?' },
      },
    ],
  },
];

/** What happens on the last day: the ring closes. */
export const AGAIN = {
  frog: { en: 'The female has laid eggs. For them it is day 0, and the cycle begins again.', id: 'Katak betina sudah bertelur. Bagi telur itu, ini hari ke-0, dan daurnya mulai lagi.' },
  butterfly: { en: 'The female has laid eggs. For them it is day 0, and the cycle begins again.', id: 'Kupu-kupu betina sudah bertelur. Bagi telur itu, ini hari ke-0, dan daurnya mulai lagi.' },
  chicken: { en: 'The hen has laid new eggs. When she sits on them, the cycle begins again.', id: 'Ayam betina sudah bertelur. Kalau telurnya dierami, daurnya mulai lagi.' },
  hopper: { en: 'The female has laid eggs. For them it is day 0, and the cycle begins again.', id: 'Belalang betina sudah bertelur. Bagi telur itu, ini hari ke-0, dan daurnya mulai lagi.' },
  bean: { en: 'The ripe pods hold new seeds. Plant them, and the cycle begins again.', id: 'Polong yang masak berisi biji baru. Kalau biji itu ditanam, daurnya mulai lagi.' },
};

/** The card that does not belong to the grasshopper. */
export const PUPA = {
  en: 'The chrysalis does not belong to a grasshopper. A young grasshopper never rests in a case. Take that card out and look for the one that is missing.',
  id: 'Kepompong bukan tahap hidup belalang. Belalang muda tidak pernah beristirahat di dalam kepompong. Keluarkan kartu itu dan cari kartu yang belum terpasang.',
};

/** The stage on a day: its number in the ring. */
export function stageOn(thing, day) {
  let k = 0;
  thing.stages.forEach((s, i) => { if (day >= s.day) k = i; });
  return k;
}
