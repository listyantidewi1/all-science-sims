// Long-form text for the sim page, written for students of grades 2 to 4 and their teachers.
export default {
  objectives: {
    en: [
      'Put the stages of an animal or a plant in the right order, and say why we draw them as a ring.',
      'Compare young ones with their parents, and tell different kinds of growing up apart.',
      'Read from a line of days when each stage begins and how long it takes.',
    ],
    id: [
      'Mengurutkan tahap hidup hewan dan tumbuhan, dan menjelaskan mengapa tahap itu digambar sebagai lingkaran.',
      'Membandingkan anak hewan dengan induknya, dan membedakan cara hewan tumbuh menjadi dewasa.',
      'Membaca dari garis hari kapan setiap tahap mulai dan berapa lama.',
    ],
  },
  tryThis: {
    en: [
      'Choose the lime butterfly and “Sort the cards”. Say the order out loud before you touch a card. Then build the ring. Do all the arrows fit?',
      'Now build the ring of the rice grasshopper. Which card stays outside, and why?',
      'Choose “Follow the days”. Look at the paddy frog on day 10 and at the village chicken on day 30. Which young one looks more like its parents? What must the other one still get, and what must it lose?',
    ],
    id: [
      'Pilih kupu-kupu jeruk dan “Urutkan kartunya”. Sebutkan urutannya dengan lantang sebelum menyentuh kartu. Lalu susun lingkarannya. Apakah semua panahnya tepat?',
      'Sekarang susun lingkaran belalang padi. Kartu mana yang tetap di luar, dan mengapa?',
      'Pilih “Ikuti harinya”. Amati katak sawah pada hari ke-10 dan ayam kampung pada hari ke-30. Anak mana yang lebih mirip induknya? Apa yang masih harus tumbuh pada anak yang satunya, dan apa yang harus hilang?',
    ],
  },

  learn: {
    background: {
      en: [
        'Every animal and every plant begins small. It grows, it becomes an adult, and it makes new young ones. The steps on this way are called stages, and all the stages together are the life cycle. We draw it as a ring because it begins again with the new eggs or seeds. One animal dies after some time, but the cycle goes on with its young.',
        'Animals grow up in different ways. A chick already has two legs, two wings and a beak, so it looks like a small bird. It only has to grow and change its feathers. A caterpillar looks nothing like a butterfly. When an animal changes the shape of its body on the way to being an adult, we call this metamorphosis. Insects do it in two ways. With complete metamorphosis there are four stages: egg, larva, pupa, adult. The larva looks quite different, and in the pupa the body is built anew. Butterflies, bees, flies and mosquitoes grow up like this. With incomplete metamorphosis there are three stages: egg, nymph, adult. The nymph already looks like its parents, but its wings are not ready. There is no pupa. Grasshoppers, cockroaches and dragonflies grow up like this. A frog changes too, from a tadpole in the water to an animal with four legs on land. It is not an insect and has no pupa.',
        'How true is this simulation? The days are usual values for warm weather, and they lie inside the ranges that people measured. A real animal can be faster or slower: in cool weather eggs and larvae need longer. For the chicken, day 0 is the day on which the hen begins to sit on the eggs. The film gives every stage the same time, so a long stage runs faster: look at the line “1 second = about … days”. The pictures were made with a computer. Each one has its own scale, so look at the white line for the real size. The simulation shows one picture for each stage, but in nature the change goes on slowly every day.',
      ],
      id: [
        'Setiap hewan dan tumbuhan mulai dari kecil. Ia tumbuh, menjadi dewasa, lalu menghasilkan anak atau biji baru. Langkah-langkah itu disebut tahap, dan semua tahap bersama-sama disebut daur hidup. Kita menggambarnya sebagai lingkaran karena daurnya mulai lagi dengan telur atau biji yang baru. Seekor hewan pada akhirnya mati, tetapi daurnya berlanjut pada anak-anaknya.',
        'Cara hewan menjadi dewasa berbeda-beda. Anak ayam sudah punya dua kaki, dua sayap, dan paruh, jadi ia tampak seperti burung kecil. Ia tinggal bertambah besar dan berganti bulu. Ulat sama sekali tidak mirip kupu-kupu. Kalau bentuk tubuh hewan berubah sebelum menjadi dewasa, perubahan itu disebut metamorfosis. Pada serangga ada dua cara. Metamorfosis sempurna punya empat tahap: telur, larva, pupa (kepompong), dewasa. Larvanya tampak sangat berbeda, dan di dalam pupa tubuhnya dibentuk ulang. Kupu-kupu, lebah, lalat, dan nyamuk tumbuh dengan cara ini. Metamorfosis tidak sempurna punya tiga tahap: telur, nimfa, dewasa. Nimfa sudah mirip induknya, tetapi sayapnya belum jadi. Tidak ada tahap pupa. Belalang, kecoak, dan capung tumbuh dengan cara ini. Katak juga berubah, dari berudu di air menjadi hewan berkaki empat di darat. Katak bukan serangga dan tidak punya tahap pupa.',
        'Seberapa mirip simulasi ini dengan kenyataan? Jumlah harinya adalah nilai yang umum pada cuaca hangat dan berada di dalam rentang hasil pengukuran. Hewan yang sebenarnya bisa lebih cepat atau lebih lambat: pada cuaca sejuk telur dan larva perlu waktu lebih lama. Untuk ayam, hari ke-0 adalah hari ketika induknya mulai mengeram. Filmnya memberi waktu yang sama untuk setiap tahap, jadi tahap yang panjang diputar lebih cepat: perhatikan tulisan “1 detik = sekitar … hari”. Gambarnya dibuat dengan komputer. Setiap gambar punya skala sendiri, jadi lihat garis putih untuk mengetahui ukuran aslinya. Simulasi menampilkan satu gambar untuk setiap tahap, padahal di alam perubahannya berjalan pelan-pelan setiap hari.',
      ],
    },
    figure: {
      caption: {
        en: 'Three ways to grow up. The question is always the same: does the young one look like its parents, and is there a pupa?',
        id: 'Tiga cara menjadi dewasa. Pertanyaannya selalu sama: apakah anaknya mirip induknya, dan apakah ada tahap pupa?',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const egg = '<ellipse rx="9" ry="12" fill="#f6e7b4" stroke="#9a7b1f" stroke-width="1.5"/>';
        const larva = `${[-20, -10, 0, 10].map((x) => `<circle cx="${x}" cy="4" r="8" fill="#7cb342" stroke="#33691e" stroke-width="1.5"/>`).join('')}<circle cx="21" cy="1" r="8.5" fill="#558b2f" stroke="#33691e" stroke-width="1.5"/><circle cx="24" cy="-1" r="1.6" fill="#fff"/><path d="M-20 12v4M-10 12v4M0 12v4M10 12v4" stroke="#33691e" stroke-width="2"/>`;
        const pupa = '<path d="M0 -18C10 -16 11 -2 7 6C5 12 2 17 0 20C-2 17 -5 12 -7 6C-11 -2 -10 -16 0 -18Z" fill="#a5b84a" stroke="#5d6b1a" stroke-width="1.5"/><path d="M-8 2Q0 6 8 2M-6 8Q0 12 6 8M-9 -5Q0 -1 9 -5" fill="none" stroke="#5d6b1a" stroke-width="1.3"/>';
        const butterfly = '<path d="M0 -2C-10 -22 -30 -20 -26 -6C-24 2 -10 3 0 0C10 3 24 2 26 -6C30 -20 10 -22 0 -2Z" fill="#f2c230" stroke="#7a4a00" stroke-width="1.5"/><path d="M0 2C-12 2 -20 8 -15 15C-10 20 -3 12 0 6C3 12 10 20 15 15C20 8 12 2 0 2Z" fill="#e8923a" stroke="#7a4a00" stroke-width="1.5"/><path d="M0 -8V14M0 -8L-5 -17M0 -8L5 -17" stroke="#4a3000" stroke-width="2.4" stroke-linecap="round"/>';
        const hopper = (long) => `<path d="M-20 0Q-4 -8 20 2Q0 12 -18 8Z" fill="#8bc34a" stroke="#33691e" stroke-width="1.5"/><circle cx="-21" cy="1" r="7" fill="#7cb342" stroke="#33691e" stroke-width="1.5"/><circle cx="-23" cy="-1" r="1.7" fill="#1b3000"/><path d="M-24 -5Q-30 -14 -36 -13M-21 -6Q-24 -16 -30 -18" fill="none" stroke="#33691e" stroke-width="1.4"/><path d="M4 4L14 -12L22 17M-8 8L-12 17M0 9L-2 17" fill="none" stroke="#33691e" stroke-width="2.6" stroke-linejoin="round"/>${long ? '<path d="M-10 -4Q10 -11 34 0Q12 5 -8 2Z" fill="#b07a3c" stroke="#5d3b10" stroke-width="1.4"/>' : '<path d="M-10 -4Q-3 -7 2 -2Q-4 2 -9 1Z" fill="#b07a3c" stroke="#5d3b10" stroke-width="1.4"/>'}`;
        const bird = (big) => (big
          ? '<path d="M-14 -6C-10 4 0 -2 12 -6L24 -18Q26 -2 14 8Q2 16 -10 8Q-20 0 -14 -6Z" fill="#a8602c" stroke="#5a2d0c" stroke-width="1.5"/><circle cx="-14" cy="-10" r="6.5" fill="#c07a3c" stroke="#5a2d0c" stroke-width="1.5"/><path d="M-19 -15q1 -6 4 -3q2 -5 4 -1q3 -3 3 3z" fill="#d32f2f"/><path d="M-20 -11L-28 -8L-20 -6Z" fill="#f0a020"/><circle cx="-16" cy="-11" r="1.4"/><path d="M-2 12V20M6 12V20M-6 20H1M2 20H9" stroke="#d08a10" stroke-width="2"/>'
          : '<ellipse cx="4" cy="6" rx="11" ry="9" fill="#fdd835" stroke="#b58900" stroke-width="1.5"/><circle cx="-6" cy="-5" r="7.5" fill="#fdd835" stroke="#b58900" stroke-width="1.5"/><path d="M-13 -6L-20 -3L-13 -1Z" fill="#f0a020"/><circle cx="-8" cy="-6" r="1.4"/><path d="M1 14V20M7 14V20M-3 20H3M4 20H10" stroke="#d08a10" stroke-width="2"/>');
        const rows = [
          [L('Complete metamorphosis', 'Metamorfosis sempurna'), [[egg, L('egg', 'telur')], [larva, 'larva'], [pupa, 'pupa'], [butterfly, L('adult', 'dewasa')]]],
          [L('Incomplete metamorphosis: no pupa', 'Metamorfosis tidak sempurna: tanpa pupa'), [[egg, L('egg', 'telur')], [hopper(false), L('nymph', 'nimfa')], [hopper(true), L('adult', 'dewasa')]]],
          [L('No metamorphosis', 'Tanpa metamorfosis'), [[egg, L('egg', 'telur')], [bird(false), L('chick', 'anak ayam')], [bird(true), L('hen', 'induk ayam')]]],
        ];
        const row = ([title, cells], i) => {
          const y = 6 + i * 126, last = cells.length - 1, apart = last === 3 ? 88 : 112, X = (k) => 40 + k * apart, mid = (k) => X(k) + apart / 2;
          return `<g transform="translate(0 ${y})"><text x="8" y="14" class="h">${title}</text>
  ${cells.map(([icon, word], k) => `<g transform="translate(${X(k)} 46)">${icon}</g><text x="${X(k)}" y="86" text-anchor="middle">${word}</text>${k < last ? `<path d="M${mid(k) - 10} 48H${mid(k) + 7}" class="a" marker-end="url(#lcA)"/>` : ''}`).join('')}
  <path d="M${X(last)} 92V96Q${X(last)} 104 ${X(last) - 8} 104H${X(0) + 8}Q${X(0)} 104 ${X(0)} 98V96" class="a" marker-end="url(#lcA)"/></g>`;
        };
        return `
<svg viewBox="0 0 344 370" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Three rows. Complete metamorphosis: egg, larva, pupa, adult. Incomplete metamorphosis: egg, nymph, adult. No metamorphosis: egg, chick, hen. An arrow leads from the adult back to the egg.', 'Tiga baris. Metamorfosis sempurna: telur, larva, pupa, dewasa. Metamorfosis tidak sempurna: telur, nimfa, dewasa. Tanpa metamorfosis: telur, anak ayam, induk ayam. Panah kembali dari yang dewasa ke telur.')}">
  <defs><marker id="lcA" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" refX="4" refY="5.5" orient="auto"><path d="M0 0L11 5.5L0 11z" fill="#2e8b57"/></marker></defs>
  <style>text{font:600 14px system-ui,sans-serif;fill:currentColor}.h{font-size:15px;font-weight:800}.a{fill:none;stroke:#2e8b57;stroke-width:2.5}</style>
  ${rows.map(row).join('')}
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'A life cycle is a ring of stages. Adults lay eggs, have young ones or make seeds, and the ring begins again.',
        'Complete metamorphosis has a pupa: egg, larva, pupa, adult. The larva looks quite different from its parents.',
        'Incomplete metamorphosis has no pupa: egg, nymph, adult. The nymph already looks like its parents, but cannot fly yet.',
        'A frog changes its shape too, but has no pupa. A chick and a bean plant grow without metamorphosis.',
        'The stages do not take the same time, and they take longer when it is cool.',
      ],
      id: [
        'Daur hidup adalah lingkaran tahap-tahap. Hewan dewasa bertelur atau beranak, tumbuhan membuat biji, dan lingkarannya mulai lagi.',
        'Metamorfosis sempurna punya tahap pupa: telur, larva, pupa, dewasa. Larva tampak sangat berbeda dari induknya.',
        'Metamorfosis tidak sempurna tidak punya tahap pupa: telur, nimfa, dewasa. Nimfa sudah mirip induknya, tetapi belum bisa terbang.',
        'Bentuk katak juga berubah, tetapi katak tidak punya tahap pupa. Anak ayam dan tanaman kacang tumbuh tanpa metamorfosis.',
        'Lama setiap tahap tidak sama, dan menjadi lebih lama kalau udaranya sejuk.',
      ],
    },
    vocabulary: {
      en: [
        ['Life cycle', 'All the stages from the egg or seed to the adult that makes new eggs or seeds.'],
        ['Stage', 'One part of the life cycle, for example the egg.'],
        ['Metamorphosis', 'The change of the body shape of an animal on its way to being an adult.'],
        ['Larva', 'A young insect that looks quite different from its parents. A caterpillar is the larva of a butterfly.'],
        ['Pupa', 'The resting stage in which the body of an insect is built anew. The pupa of a butterfly is also called a chrysalis.'],
        ['Nymph', 'A young insect that already looks like its parents, but has only short wings.'],
        ['Tadpole', 'A young frog that lives in water, with a tail and gills.'],
        ['Seedling', 'A very young plant that has just come out of the seed.'],
      ],
      id: [
        ['Daur hidup', 'Semua tahap dari telur atau biji sampai dewasa dan menghasilkan telur atau biji baru.'],
        ['Tahap', 'Satu bagian dari daur hidup, misalnya telur.'],
        ['Metamorfosis', 'Perubahan bentuk tubuh hewan sebelum menjadi dewasa.'],
        ['Larva', 'Serangga muda yang tampak sangat berbeda dari induknya. Ulat adalah larva kupu-kupu.'],
        ['Pupa', 'Tahap diam ketika tubuh serangga dibentuk ulang. Pupa kupu-kupu disebut juga kepompong.'],
        ['Nimfa', 'Serangga muda yang sudah mirip induknya, tetapi sayapnya masih pendek.'],
        ['Berudu', 'Anak katak yang hidup di air, punya ekor dan insang. Disebut juga kecebong.'],
        ['Kecambah', 'Tumbuhan yang masih sangat muda dan baru keluar dari biji.'],
      ],
    },
    misconceptions: {
      en: [
        ['Every insect has a pupa.', 'Grasshoppers, cockroaches and dragonflies have none. The nymph sheds its skin again and again, and after the last time it is an adult with wings.'],
        ['A caterpillar and a butterfly are two different animals.', 'It is the same animal at two stages. One caterpillar becomes one butterfly.'],
        ['The caterpillar only sleeps in the chrysalis.', 'It looks quiet, but inside its body is taken apart and built anew. Wings, long legs and a long tongue grow.'],
        ['Every egg becomes a young animal.', 'The eggs of a hen that never mated do not become chicks. Most eggs in a shop are of this kind. In nature many eggs and young ones are eaten by other animals.'],
        ['A seed is dead until we plant it.', 'A good seed is alive. It rests, and wakes up when it gets water and warmth.'],
      ],
      id: [
        ['Semua serangga menjadi kepompong.', 'Belalang, kecoak, dan capung tidak. Nimfanya berganti kulit beberapa kali. Setelah pergantian terakhir, ia menjadi dewasa dan bersayap.'],
        ['Ulat dan kupu-kupu adalah dua hewan yang berbeda.', 'Keduanya hewan yang sama pada dua tahap. Satu ulat menjadi satu kupu-kupu.'],
        ['Ulat hanya tidur di dalam kepompong.', 'Dari luar tampak diam, tetapi di dalamnya tubuh ulat diurai dan dibentuk ulang. Sayap, kaki panjang, dan alat pengisap yang panjang tumbuh.'],
        ['Setiap telur pasti menetas menjadi anak hewan.', 'Telur dari ayam betina yang tidak pernah kawin tidak menjadi anak ayam. Kebanyakan telur di toko seperti itu. Di alam banyak telur dan anak hewan dimakan hewan lain.'],
        ['Biji itu mati sampai kita menanamnya.', 'Biji yang baik itu hidup. Biji beristirahat, lalu mulai tumbuh kalau mendapat air dan suhu hangat.'],
      ],
    },
    realWorld: {
      en: [
        'Mosquitoes grow up in still water as larvae and pupae. Emptying water tubs and pots every week stops them before they can fly.',
        'Farmers look for the eggs and nymphs of grasshoppers in the rice fields, because later the adults fly from field to field.',
        'Frogs eat many insects in the rice fields. They need water for their eggs and tadpoles, so a clean ditch helps the farmer too.',
        'A farmer who plants mung beans knows about when to harvest: some 8 weeks after planting. The best seeds are kept for the next planting.',
      ],
      id: [
        'Nyamuk tumbuh di air yang tergenang sebagai jentik (larva) lalu pupa. Menguras bak mandi dan membuang air di pot setiap minggu menghentikannya sebelum bisa terbang.',
        'Petani mencari telur dan nimfa belalang di sawah, karena nanti yang dewasa terbang dari sawah ke sawah.',
        'Katak makan banyak serangga di sawah. Katak perlu air untuk telur dan berudunya, jadi parit yang bersih juga membantu petani.',
        'Petani kacang hijau tahu kira-kira kapan ia akan panen: sekitar 8 minggu setelah tanam. Biji yang terbaik disimpan untuk ditanam lagi.',
      ],
    },
    questions: {
      en: [
        { q: 'Which stage of the butterfly takes the longest before it is an adult? What does the animal do in this time?', a: 'The caterpillar: from day 4 to day 20, that is 16 days. It eats leaves and grows. The butterfly itself hardly grows any more.' },
        { q: 'A grasshopper nymph grows, but its hard skin does not. How does it solve this?', a: 'It sheds its skin. The old skin splits, and the nymph climbs out with a new, larger skin that is still soft. After the last time it has long wings.' },
        { q: 'Why does a tadpole need gills and a frog lungs?', a: 'A tadpole lives in water and takes its oxygen from the water with gills. An adult frog breathes air with its lungs, and also through its wet skin.' },
      ],
      id: [
        { q: 'Tahap kupu-kupu yang mana yang paling lama sebelum dewasa? Apa yang dilakukan hewan itu selama tahap tersebut?', a: 'Tahap ulat: dari hari ke-4 sampai hari ke-20, yaitu 16 hari. Ulat makan daun dan tumbuh. Kupu-kupunya sendiri hampir tidak bertambah besar lagi.' },
        { q: 'Nimfa belalang tumbuh, tetapi kulitnya yang keras tidak ikut tumbuh. Bagaimana nimfa mengatasinya?', a: 'Nimfa berganti kulit. Kulit lama terbelah, lalu nimfa keluar dengan kulit baru yang lebih besar dan masih lunak. Setelah pergantian terakhir, sayapnya sudah panjang.' },
        { q: 'Mengapa berudu perlu insang, sedangkan katak perlu paru-paru?', a: 'Berudu hidup di air dan mengambil oksigen dari air dengan insang. Katak dewasa bernapas dengan paru-paru, dan juga lewat kulitnya yang basah.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Use the simulation: follow the days of the lime butterfly. On which day is the butterfly there for the first time?', options: [
          { text: 'On day 4', why: 'On day 4 the caterpillar comes out of the egg. Go on.' },
          { text: 'On day 20', why: 'On day 20 the caterpillar has become a chrysalis. The butterfly is still inside.' },
          { text: 'On day 31', why: 'Yes. On day 30 you still see the chrysalis, on day 31 the butterfly.', right: true },
          { text: 'On day 34', why: 'On day 34 there are new eggs. The butterfly came out some days earlier.' },
        ] },
        { q: 'A small cockroach comes out of an egg. It looks like its parents but has no wings. It sheds its skin several times. Then it is an adult with wings. What is this?', options: [
          { text: 'Complete metamorphosis', why: 'For this there must be a larva that looks quite different, and a pupa. The cockroach has no pupa.' },
          { text: 'Incomplete metamorphosis', why: 'Yes. Egg, nymph, adult, and no pupa. It is the same with the grasshopper.', right: true },
          { text: 'No metamorphosis, just as with a chicken', why: 'It is close, because the young one looks like its parents. But an insect that gets its wings when it sheds its skin goes through metamorphosis.' },
        ] },
        { q: 'What happens in the chrysalis of a butterfly?', options: [
          { text: 'The body of the caterpillar is built anew: wings and long legs grow.', why: 'Yes. From outside it looks quiet, but inside much is changing.', right: true },
          { text: 'The caterpillar sleeps, and wings are stuck to its back.', why: 'More than the wings changes: the legs, the mouth and the inside of the body too.' },
          { text: 'The caterpillar dies, and a butterfly lays its egg there.', why: 'It is the same animal all the time.' },
          { text: 'The caterpillar eats its supply of leaves.', why: 'A chrysalis does not eat. The caterpillar ate enough before.' },
        ] },
        { q: 'Mosquitoes lay eggs in still water. Larvae and pupae live in the water. From egg to adult takes about 7 to 10 days. Dina’s family empties and scrubs the water tub every week. Why does this help?', options: [
          { text: 'Adult mosquitoes drown in fresh water.', why: 'Adults can fly away. It is the young ones that live in the water.' },
          { text: 'The young mosquitoes lose their water before they are adults.', why: 'Yes. The ring is broken before new mosquitoes can fly and lay eggs.', right: true },
          { text: 'Mosquitoes have no pupa when the water is clean.', why: 'Mosquitoes always have a pupa. Clean still water is even a good place for them.' },
        ] },
      ],
      id: [
        { q: 'Gunakan simulasi: ikuti hari-hari kupu-kupu jeruk. Pada hari ke berapa kupu-kupunya muncul untuk pertama kali?', options: [
          { text: 'Hari ke-4', why: 'Pada hari ke-4 ulat keluar dari telur. Lanjutkan.' },
          { text: 'Hari ke-20', why: 'Pada hari ke-20 ulat sudah menjadi kepompong. Kupu-kupunya masih di dalam.' },
          { text: 'Hari ke-31', why: 'Ya. Pada hari ke-30 yang terlihat masih kepompong, pada hari ke-31 kupu-kupu.', right: true },
          { text: 'Hari ke-34', why: 'Pada hari ke-34 sudah ada telur baru. Kupu-kupunya keluar beberapa hari sebelumnya.' },
        ] },
        { q: 'Seekor kecoak kecil keluar dari telur. Bentuknya mirip induknya, tetapi belum bersayap. Ia berganti kulit beberapa kali. Setelah itu ia dewasa dan bersayap. Apa nama perubahan ini?', options: [
          { text: 'Metamorfosis sempurna', why: 'Untuk itu harus ada larva yang sangat berbeda bentuknya, dan ada pupa. Kecoak tidak punya tahap pupa.' },
          { text: 'Metamorfosis tidak sempurna', why: 'Ya. Telur, nimfa, dewasa, tanpa pupa. Belalang juga begitu.', right: true },
          { text: 'Tidak ada metamorfosis, sama seperti ayam', why: 'Hampir, karena anaknya mirip induknya. Tetapi serangga yang mendapat sayap saat berganti kulit mengalami metamorfosis.' },
        ] },
        { q: 'Apa yang terjadi di dalam kepompong kupu-kupu?', options: [
          { text: 'Tubuh ulat dibentuk ulang: sayap dan kaki panjang tumbuh.', why: 'Ya. Dari luar tampak diam, tetapi di dalamnya banyak yang berubah.', right: true },
          { text: 'Ulat tidur, lalu sayap menempel di punggungnya.', why: 'Yang berubah bukan hanya sayap: kaki, mulut, dan bagian dalam tubuhnya juga.' },
          { text: 'Ulat mati, lalu seekor kupu-kupu bertelur di sana.', why: 'Hewannya tetap sama dari awal sampai akhir.' },
          { text: 'Ulat memakan persediaan daunnya.', why: 'Kepompong tidak makan. Ulat sudah makan cukup banyak sebelumnya.' },
        ] },
        { q: 'Nyamuk bertelur di air yang tergenang. Jentik (larva) dan pupanya hidup di air. Dari telur sampai dewasa perlu sekitar 7 sampai 10 hari. Keluarga Dina menguras dan menyikat bak mandi setiap minggu. Mengapa ini membantu?', options: [
          { text: 'Nyamuk dewasa tenggelam di air yang baru.', why: 'Nyamuk dewasa bisa terbang pergi. Yang hidup di air adalah anak-anaknya.' },
          { text: 'Nyamuk muda kehilangan airnya sebelum menjadi dewasa.', why: 'Ya. Daurnya terputus sebelum nyamuk baru bisa terbang dan bertelur.', right: true },
          { text: 'Nyamuk tidak punya tahap pupa kalau airnya bersih.', why: 'Nyamuk selalu punya tahap pupa. Air bersih yang tergenang malah tempat yang baik baginya.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students can put the stages of a life cycle in order and use the pupa, and the likeness of the young one to its parents, to tell complete, incomplete and no metamorphosis apart.',
        time: '40 to 50 minutes for grades 3 and 4: 5 to predict, 15 for the cards, 15 for the lab, 10 to talk. For grade 2: 20 minutes with the cards of the butterfly, the chicken and the bean plant.',
        before: [
          'Ask everyone to draw what a young butterfly, a young grasshopper and a young chicken look like. Keep the drawings.',
          'Look for real ones near the school: caterpillars or eggs on an orange tree, mosquito larvae in a glass of old water with a lid, soaked mung beans on wet cotton.',
          'The texts under the picture are only a few short sentences long. Let good readers read them aloud.',
        ],
        during: [
          'Let students say each arrow as a sentence: “The egg becomes a caterpillar.”',
          'When an arrow does not fit, a question appears under the ring. Let the group answer it before they move a card.',
          'In the lab the buttons “−1 day” and “+1 day” find the exact day. For the frog use the slider first and the buttons at the end.',
          'The words complete and incomplete can wait until the rings of the butterfly and the grasshopper are built. Then ask what is different.',
        ],
        after: [
          'Take the drawings from the beginning. What would students draw differently now?',
          'Sort other animals by the two questions “Does the young one look like its parents?” and “Is there a pupa?”: cat, bee, dragonfly, fly, duck, cockroach.',
          'Plant mung beans and write down the day of each stage. Compare the days with the simulation.',
        ],
        answers: [
          'Prediction: the butterfly is adult first (day 31), then the grasshopper (day 81) and the chicken (day 175). The frog is last (day 365), although it is much smaller than a chicken.',
          'Lab: butterfly: egg day 0, caterpillar day 4, chrysalis day 20, butterfly day 31. Grasshopper: eggs day 0, nymph day 21, adult day 81. Only the butterfly has a pupa.',
          'Task 1: egg, caterpillar, chrysalis, butterfly, and back to the egg. A student may begin at any place in the ring; only the order counts.',
          'Task 2: the chrysalis stays outside. The ring is eggs, nymph, grasshopper. A young grasshopper sheds its skin and gets its wings without a pupa.',
          'Task 3: on day 30 the chick already has two legs, two wings and a beak. It looks more like its parents. On day 10 the frog is a tadpole. It must still get four legs and lungs, and it must lose its tail and its gills.',
          'The frog in school books: many Indonesian books put the frog under “metamorfosis sempurna”, because it changes its shape so much. Biologists use the words complete and incomplete only for insects, and a frog has no pupa. In a test, follow your book, but tell the class about the difference. Some lists even name the chicken under metamorphosis. That is wrong.',
          'Measured values. Lime butterfly (Papilio demoleus): larva 13 to 19 days, pupa 9 to 14 days, 26 to 38 days until the adult in Indonesia, and adults live up to 19 days in a butterfly house (journal Treubia, 2022); in India only about 22 days until the adult. Rice grasshopper (Oxya): 66 to 82 days or 90 to 97 days from egg to adult, depending on the species. Paddy frog: eggs hatch after 3 to 4 days at 26 to 30 °C (Yu and others, 2016); tadpoles need about 3 to 4 weeks or less in warm pools (Frogs of Borneo) and up to about 7 weeks in cooler water; on Java males are adult after about 1 year and females after about 2 years (Treubia, 2018). Chicken: 21 days in the egg, first eggs of kampung hens at 5 to 6 months. Mung bean (varieties Vima): flowers after 33 to 36 days, harvest after 56 to 60 days.',
        ],
        listen: '“The grasshopper must have a pupa too, because it is an insect.” Ask what the young grasshopper looks like and what it would have to change. Listen also for “the ring ends with the adult”: ask where the first egg came from.',
        oneDevice: 'Build the ring on the projector. One student points to a card, the class says yes or no with a reason, and only then the card is moved. For the lab, pull the day slider slowly. Everybody writes down the day when the class calls “New stage”.',
      },
      id: {
        goal: 'Siswa dapat mengurutkan tahap daur hidup, dan memakai ada tidaknya pupa serta kemiripan anak dengan induknya untuk membedakan metamorfosis sempurna, metamorfosis tidak sempurna, dan tanpa metamorfosis.',
        time: '40 sampai 50 menit untuk kelas 3 dan 4: 5 untuk prediksi, 15 untuk kartu, 15 untuk lab, 10 untuk diskusi. Untuk kelas 2: 20 menit dengan kartu kupu-kupu, ayam, dan tanaman kacang.',
        before: [
          'Minta semua siswa menggambar seperti apa anak kupu-kupu, anak belalang, dan anak ayam. Simpan gambarnya.',
          'Cari contoh nyata di sekitar sekolah: ulat atau telur di pohon jeruk, jentik nyamuk dalam gelas bertutup, kacang hijau yang direndam lalu ditaruh di kapas basah.',
          'Setiap teks di bawah gambar hanya beberapa kalimat. Minta siswa yang lancar membaca untuk membacakannya.',
        ],
        during: [
          'Minta siswa menyebut setiap panah sebagai kalimat: “Telur menjadi ulat.”',
          'Kalau ada panah yang belum tepat, muncul pertanyaan di bawah lingkaran. Minta kelompok menjawabnya sebelum memindahkan kartu.',
          'Di lab, tombol “−1 hari” dan “+1 hari” dipakai untuk mencari hari yang tepat. Untuk katak, pakai penggeser dulu, lalu tombolnya.',
          'Istilah sempurna dan tidak sempurna bisa menunggu sampai lingkaran kupu-kupu dan belalang selesai. Lalu tanyakan apa bedanya.',
        ],
        after: [
          'Ambil lagi gambar dari awal pelajaran. Apa yang sekarang akan digambar berbeda?',
          'Kelompokkan hewan lain dengan dua pertanyaan, “Apakah anaknya mirip induknya?” dan “Apakah ada tahap pupa?”: kucing, lebah, capung, lalat, bebek, kecoak.',
          'Tanam kacang hijau dan catat hari setiap tahapnya. Bandingkan dengan hari di simulasi.',
        ],
        answers: [
          'Prediksi: yang paling dulu dewasa kupu-kupu (hari ke-31), lalu belalang (hari ke-81) dan ayam (hari ke-175). Katak paling akhir (hari ke-365), padahal jauh lebih kecil daripada ayam.',
          'Lab: kupu-kupu: telur hari ke-0, ulat hari ke-4, kepompong hari ke-20, kupu-kupu hari ke-31. Belalang: telur hari ke-0, nimfa hari ke-21, dewasa hari ke-81. Hanya kupu-kupu yang punya tahap pupa.',
          'Tugas 1: telur, ulat, kepompong, kupu-kupu, lalu kembali ke telur. Siswa boleh mulai dari tempat mana saja di lingkaran; yang penting urutannya.',
          'Tugas 2: kepompong tetap di luar. Lingkarannya telur, nimfa, belalang. Belalang muda berganti kulit dan mendapat sayap tanpa menjadi pupa.',
          'Tugas 3: pada hari ke-30 anak ayam sudah punya dua kaki, dua sayap, dan paruh. Ia lebih mirip induknya. Pada hari ke-10 katak masih berupa berudu. Empat kaki dan paru-parunya masih harus tumbuh, sedangkan ekor dan insangnya harus hilang.',
          'Katak di buku pelajaran: banyak buku memasukkan katak ke metamorfosis sempurna karena bentuknya berubah sekali. Ahli biologi memakai istilah sempurna dan tidak sempurna hanya untuk serangga, dan katak tidak punya tahap pupa. Untuk ulangan, ikuti buku yang dipakai, tetapi jelaskan perbedaan ini. Ada juga daftar yang memasukkan ayam ke metamorfosis. Itu keliru.',
          'Hasil pengukuran. Kupu-kupu jeruk (Papilio demoleus): larva 13 sampai 19 hari, pupa 9 sampai 14 hari, 26 sampai 38 hari sampai dewasa di Indonesia, dan kupu-kupu dewasa hidup sampai 19 hari di penangkaran (jurnal Treubia, 2022); di India hanya sekitar 22 hari sampai dewasa. Belalang padi (Oxya): 66 sampai 82 hari atau 90 sampai 97 hari dari telur sampai dewasa, tergantung jenisnya. Katak sawah: telur menetas setelah 3 sampai 4 hari pada 26 sampai 30 °C (Yu dan rekan, 2016); berudu perlu sekitar 3 sampai 4 minggu atau kurang di genangan hangat (Frogs of Borneo), dan sampai sekitar 7 minggu di air yang lebih sejuk; di Jawa katak jantan dewasa setelah sekitar 1 tahun dan betina sekitar 2 tahun (Treubia, 2018). Ayam: 21 hari di dalam telur, ayam kampung mulai bertelur pada umur 5 sampai 6 bulan. Kacang hijau (varietas Vima): berbunga setelah 33 sampai 36 hari, panen setelah 56 sampai 60 hari.',
        ],
        listen: '“Belalang pasti jadi kepompong juga, karena belalang itu serangga.” Tanyakan seperti apa belalang muda dan apa saja yang masih harus berubah. Dengarkan juga “lingkarannya berakhir di yang dewasa”: tanyakan dari mana telur yang pertama berasal.',
        oneDevice: 'Susun lingkarannya di layar proyektor. Seorang siswa menunjuk kartu, kelas menjawab ya atau tidak dengan alasan, baru kartunya dipindahkan. Untuk lab, geser penggeser hari pelan-pelan. Semua siswa mencatat harinya ketika kelas berseru “Tahap baru”.',
      },
    },
  },
};
