// Long-form text for the sim page, written for students of grades 4 to 8 and their teachers.
export default {
  objectives: {
    en: [
      'Draw a food web with arrows that point from what is eaten to the eater.',
      'Follow the energy along a food chain and say how much of it goes on at each step.',
      'Take one kind away, find out which other kinds change, and explain it with the arrows.',
    ],
    id: [
      'Menggambar jaring-jaring makanan dengan panah dari yang dimakan ke pemakannya.',
      'Mengikuti energi sepanjang rantai makanan dan menyebutkan berapa bagian yang diteruskan di setiap langkah.',
      'Menghilangkan satu jenis, mencari tahu jenis mana saja yang ikut berubah, dan menjelaskannya dengan panah.',
    ],
  },
  tryThis: {
    en: [
      'Choose “1. Build the web”. Find all 10 arrows without the button “Show all arrows”. Which animal eats the most different kinds?',
      'Choose “2. Follow the energy”. How many different food chains lead from the rice to the eagles? In which of them do the eagles get the most energy, and why?',
      'Choose “3. Take one kind away” and take the grasshoppers away. Let 10 years pass. Does the farmer get much more rice? Look in the table who eats the rice now.',
    ],
    id: [
      'Pilih “1. Susun jaringnya”. Temukan ke-10 panahnya tanpa tombol “Tampilkan semua panah”. Hewan mana yang makanannya paling beragam?',
      'Pilih “2. Ikuti energinya”. Ada berapa rantai makanan yang berbeda dari padi sampai elang? Pada rantai mana elang mendapat energi paling banyak, dan mengapa?',
      'Pilih “3. Hilangkan satu jenis” dan hilangkan belalang. Lewatkan 10 tahun. Apakah padi petani menjadi jauh lebih banyak? Lihat di tabel siapa yang sekarang memakan padi.',
    ],
  },

  learn: {
    background: {
      en: [
        'Every living thing needs energy. In a rice field it comes from the sun. Rice is a plant, and plants make their own food from sunlight, water and air. That is why they are called producers. Animals cannot do this. They must eat plants or other animals, so they are called consumers. An animal that catches others is a predator, and the animal that it catches is its prey.',
        'A food chain is one line, for example rice → rat → snake. The arrow means “is eaten by”. It points to the eater, because the energy goes that way. Most animals eat more than one kind, so the chains join and become a food web. At every step only a small part of the energy goes on, about a tenth as a rough rule. The animal uses up the rest to live and move, and it leaves the body as heat, or it is not eaten at all. So there is little energy left at the end of a long chain.',
        'Straw, dead leaves, dead animals and droppings are not lost. Decomposers live on them: mushrooms, earthworms and very many bacteria that are too small to see. What they leave over are nutrients in the soil, and the roots of the rice take these up. Nutrients go round again and again. Energy does not: it must come new from the sun every day.',
        'How true is this simulation? It shows seven kinds, but in a real rice field there are hundreds, and each eats more than the arrows show. A frog also eats flies and spiders, and an eagle also eats fish and crabs. That makes a real field steadier. The simulation also leaves out the farmer, who adds fertiliser, harvests the rice and fights the pests. The numbers come from a calculation with estimates. Trust the large changes, many more or far fewer, and not the exact number. A small change, from 100 to 107 for example, could come out the other way in a real field. Everything starts at 100, and that does not mean 100 animals: there are far more grasshoppers than eagles.',
      ],
      id: [
        'Setiap makhluk hidup memerlukan energi. Di sawah, energi itu berasal dari matahari. Padi adalah tumbuhan, dan tumbuhan membuat makanannya sendiri dari sinar matahari, air, dan udara. Karena itu tumbuhan disebut produsen. Hewan tidak bisa melakukannya. Hewan harus memakan tumbuhan atau hewan lain, jadi hewan disebut konsumen. Hewan yang menangkap hewan lain disebut pemangsa, dan yang ditangkap disebut mangsa.',
        'Rantai makanan adalah satu garis, misalnya padi → tikus → ular. Panahnya berarti “dimakan oleh”. Panah mengarah ke pemakannya, karena ke situlah energi berpindah. Kebanyakan hewan memakan lebih dari satu jenis, jadi rantai-rantai itu bersambungan menjadi jaring-jaring makanan. Di setiap langkah hanya sebagian kecil energi yang diteruskan, kira-kira sepersepuluh. Itu patokan kasar. Sisanya terpakai oleh hewan untuk hidup dan bergerak lalu keluar dari tubuhnya sebagai panas, atau tidak ikut dimakan. Jadi di ujung rantai yang panjang energinya tinggal sedikit.',
        'Jerami, daun mati, bangkai, dan kotoran tidak terbuang percuma. Pengurai hidup dari semua itu: jamur, cacing tanah, dan sangat banyak bakteri yang terlalu kecil untuk dilihat. Hasilnya adalah zat hara di dalam tanah, dan akar padi menyerapnya. Zat hara berputar terus. Energi tidak: energi harus datang lagi dari matahari setiap hari.',
        'Seberapa mirip simulasi ini dengan kenyataan? Simulasi menampilkan tujuh jenis, padahal di sawah yang sebenarnya ada ratusan, dan makanan setiap jenis lebih beragam daripada yang ditunjukkan panahnya. Katak juga memakan lalat dan laba-laba, elang juga memakan ikan dan kepiting. Karena itu sawah yang sebenarnya lebih stabil. Simulasi juga tidak menampilkan petani yang memberi pupuk, memanen padi, dan memberantas hama. Angkanya berasal dari hitungan dengan perkiraan. Percayai perubahan yang besar, bertambah banyak atau berkurang banyak, bukan angka tepatnya. Perubahan kecil, misalnya dari 100 menjadi 107, bisa saja terbalik di sawah yang sebenarnya. Semua mulai dari 100, dan itu tidak berarti 100 ekor: belalang jauh lebih banyak daripada elang.',
      ],
    },
    figure: {
      caption: {
        en: 'Two different ways. Energy comes from the sun, goes through the living things once and leaves as heat. Nutrients go round: from the dead remains through the decomposers and the soil back into the plants.',
        id: 'Dua jalan yang berbeda. Energi datang dari matahari, melewati makhluk hidup satu kali, lalu pergi sebagai panas. Zat hara berputar: dari sisa makhluk hidup lewat pengurai dan tanah kembali ke tumbuhan.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const plant = '<path d="M0 22C-2 6 -8 -8 -20 -14M0 22C0 4 0 -10 -4 -24M0 22C2 6 8 -8 20 -12M0 22C1 6 4 -10 10 -24" fill="none" stroke="#3f8f2a" stroke-width="3.2" stroke-linecap="round"/><path d="M-4 -24q-9 2 -11 11M10 -24q9 3 10 12" fill="none" stroke="#d6a418" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 5.5"/>';
        const hopper = '<path d="M-20 0Q-4 -8 24 1Q0 12 -18 8Z" fill="#8bc34a" stroke="#33691e" stroke-width="1.5"/><circle cx="-20" cy="1" r="7" fill="#7cb342" stroke="#33691e" stroke-width="1.5"/><circle cx="-22" cy="-1" r="1.7" fill="#1b3000"/><path d="M-23 -5Q-28 -13 -33 -13M-20 -6Q-22 -15 -27 -18M4 4L14 -12L22 17M-8 8L-12 17M0 9L-2 17" fill="none" stroke="#33691e" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>';
        const frog = '<path d="M-22 6Q-24 -6 -8 -10Q6 -14 18 2Q24 12 18 16L-10 16Q-20 14 -22 6Z" fill="#8d9a4a" stroke="#4d5a1c" stroke-width="1.6"/><circle cx="-10" cy="-11" r="5.5" fill="#f0b429" stroke="#4d5a1c" stroke-width="1.5"/><circle cx="-11" cy="-11" r="2.2" fill="#1b1b1b"/><path d="M-20 5Q-12 9 -6 6M6 16Q20 -6 24 12L28 18M-10 14L-14 20" fill="none" stroke="#4d5a1c" stroke-width="2.2" stroke-linecap="round"/>';
        const box = (x, w, y, words) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="${words.length * 17 + 12}" rx="9" fill="#a9794a" fill-opacity=".2" stroke="#a9794a" stroke-width="1.6"/>${words.map((s, i) => `<text x="${x}" y="${y + 19 + 17 * i}" text-anchor="middle">${s}</text>`).join('')}`;
        const heat = (x) => `<path d="M${x} 78q-7 -6 0 -12t0 -12v-10" fill="none" stroke="#d9480f" stroke-width="2.4" marker-end="url(#fwH)"/>`;
        return `
<svg viewBox="0 0 400 376" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Energy: from the sun to the plants, about one tenth to the plant eaters, one tenth of that to the meat eaters; the rest leaves as heat. Nutrients: from dead remains to decomposers, to the soil and back to the plants.', 'Energi: dari matahari ke tumbuhan, sekitar sepersepuluh ke pemakan tumbuhan, sepersepuluh lagi ke pemakan daging; sisanya pergi sebagai panas. Zat hara: dari sisa makhluk hidup ke pengurai, ke tanah, lalu kembali ke tumbuhan.')}">
  <defs>
    <marker id="fwE" markerUnits="userSpaceOnUse" markerWidth="15" markerHeight="22" refX="2" refY="11" orient="auto"><path d="M0 0L14 11L0 22z" fill="#f08c00"/></marker>
    <marker id="fwN" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="14" refX="3" refY="7" orient="auto"><path d="M0 0L11 7L0 14z" fill="#0c8599"/></marker>
    <marker id="fwH" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="12" refX="2" refY="6" orient="auto"><path d="M0 0L9 6L0 12z" fill="#d9480f"/></marker>
    <marker id="fwR" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="12" refX="2" refY="6" orient="auto"><path d="M0 0L9 6L0 12z" fill="#a9794a"/></marker>
  </defs>
  <style>text{font:600 16px system-ui,sans-serif;fill:currentColor}.h{fill:#d9480f}</style>
  <circle cx="26" cy="28" r="15" fill="#fab005"/><path d="M26 5V-1M43 11L47 7M49 28H55M9 11L5 7M9 45L5 49" stroke="#fab005" stroke-width="3" stroke-linecap="round"/>
  <path d="M38 48L56 72" stroke="#f08c00" stroke-width="14" marker-end="url(#fwE)"/>
  ${heat(98)}${heat(222)}${heat(346)}
  <text x="98" y="24" text-anchor="middle" class="h">${L('heat', 'panas')}</text><text x="222" y="24" text-anchor="middle" class="h">${L('heat', 'panas')}</text><text x="346" y="24" text-anchor="middle" class="h">${L('heat', 'panas')}</text>
  <g transform="translate(86 112)">${plant}</g><g transform="translate(218 114)">${hopper}</g><g transform="translate(346 114)">${frog}</g>
  <path d="M118 116H164" stroke="#f08c00" stroke-width="8" marker-end="url(#fwE)"/><path d="M252 116H296" stroke="#f08c00" stroke-width="3" marker-end="url(#fwE)"/>
  <text x="146" y="99" text-anchor="middle">1/10</text><text x="279" y="99" text-anchor="middle">1/10</text>
  <text x="86" y="156" text-anchor="middle">${L('plants', 'tumbuhan')}</text>
  <text x="216" y="156" text-anchor="middle">${L('plant eaters', 'pemakan')}</text>${lang === 'id' ? '<text x="216" y="172" text-anchor="middle">tumbuhan</text>' : ''}
  <text x="346" y="156" text-anchor="middle">${L('meat eaters', 'pemakan')}</text>${lang === 'id' ? '<text x="346" y="172" text-anchor="middle">daging</text>' : ''}
  <path d="M112 164Q150 214 262 236" fill="none" stroke="#a9794a" stroke-width="2.4" marker-end="url(#fwR)"/>
  <path d="M232 ${lang === 'id' ? 180 : 166}L286 214" stroke="#a9794a" stroke-width="2.4" marker-end="url(#fwR)"/>
  <path d="M344 ${lang === 'id' ? 180 : 166}V212" stroke="#a9794a" stroke-width="2.4" marker-end="url(#fwR)"/>
  ${box(332, 124, 224, L(['dead', 'remains'], ['sisa makhluk', 'hidup']))}
  ${box(208, 124, 262, [L('decomposers', 'pengurai')])}
  ${box(62, 108, 236, L(['nutrients in', 'the soil'], ['zat hara', 'di tanah']))}
  <g fill="none" stroke="#0c8599" stroke-width="3.2" stroke-dasharray="8 5">
    <path d="M322 274Q304 285 278 282" marker-end="url(#fwN)"/><path d="M153 277L132 266" marker-end="url(#fwN)"/><path d="M62 232V172" marker-end="url(#fwN)"/>
  </g>
  <path d="M12 316H44" stroke="#f08c00" stroke-width="6"/><text x="54" y="321">${L('energy: goes through once', 'energi: lewat satu kali')}</text>
  <path d="M12 340H44" stroke="#0c8599" stroke-width="3.2" stroke-dasharray="8 5"/><text x="54" y="345">${L('nutrients: go round again and again', 'zat hara: berputar terus')}</text>
  <path d="M12 364H36" stroke="#a9794a" stroke-width="2.4" marker-end="url(#fwR)"/><text x="54" y="369">${L('what dies or drops off', 'yang mati atau gugur')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'An arrow in a food web points from what is eaten to the eater. That is the way of the energy.',
        'Plants are producers. They catch the energy of the sun. All animals live on it, also those that never eat plants.',
        'About a tenth of the energy goes on at each step. This is a rough rule; measured values are often between a twentieth and a fifth.',
        'Decomposers turn dead remains into nutrients. Nutrients go round, energy passes through only once.',
        'A change travels along the arrows in both directions: to those who eat and to those who are eaten. After two or three steps it can come out differently from what you first think.',
      ],
      id: [
        'Panah dalam jaring-jaring makanan mengarah dari yang dimakan ke pemakannya. Itulah arah perpindahan energi.',
        'Tumbuhan adalah produsen. Tumbuhan menangkap energi matahari. Semua hewan hidup dari energi itu, juga yang tidak pernah memakan tumbuhan.',
        'Sekitar sepersepuluh energi diteruskan di setiap langkah. Ini patokan kasar; hasil pengukuran sering berada di antara seperdua puluh dan seperlima.',
        'Pengurai mengubah sisa makhluk hidup menjadi zat hara. Zat hara berputar, energi hanya lewat satu kali.',
        'Perubahan merambat sepanjang panah ke dua arah: ke yang memakan dan ke yang dimakan. Setelah dua atau tiga langkah, hasilnya bisa berbeda dari dugaan pertama.',
      ],
    },
    vocabulary: {
      en: [
        ['Food chain', 'One line from a plant to the last eater, for example rice → rat → snake.'],
        ['Food web', 'Several food chains that are joined, because most animals eat more than one kind.'],
        ['Producer', 'A living thing that makes its own food from sunlight, water and air: a plant.'],
        ['Consumer', 'A living thing that must eat others: every animal.'],
        ['Predator', 'An animal that catches and eats other animals.'],
        ['Prey', 'An animal that is caught and eaten.'],
        ['Decomposer', 'A living thing that lives on dead remains and turns them into nutrients, for example mushrooms and bacteria.'],
        ['Nutrients', 'Substances in the soil that a plant needs to grow, besides water.'],
      ],
      id: [
        ['Rantai makanan', 'Satu garis dari tumbuhan sampai pemakan terakhir, misalnya padi → tikus → ular.'],
        ['Jaring-jaring makanan', 'Beberapa rantai makanan yang bersambungan, karena kebanyakan hewan memakan lebih dari satu jenis.'],
        ['Produsen', 'Makhluk hidup yang membuat makanannya sendiri dari sinar matahari, air, dan udara, yaitu tumbuhan.'],
        ['Konsumen', 'Makhluk hidup yang harus memakan makhluk hidup lain, yaitu semua hewan.'],
        ['Pemangsa', 'Hewan yang menangkap dan memakan hewan lain. Disebut juga predator.'],
        ['Mangsa', 'Hewan yang ditangkap dan dimakan.'],
        ['Pengurai', 'Makhluk hidup yang hidup dari sisa makhluk hidup dan mengubahnya menjadi zat hara, misalnya jamur dan bakteri.'],
        ['Zat hara', 'Zat di dalam tanah yang diperlukan tumbuhan untuk tumbuh, selain air.'],
      ],
    },
    misconceptions: {
      en: [
        ['The arrow points at the animal that gets caught.', 'It points at the eater. Read it as “is eaten by”: rice → rat means that the rice is eaten by the rat.'],
        ['When one kind disappears, only its neighbours in the web change.', 'The neighbours change first. Then their neighbours change too, and so on along the arrows.'],
        ['The strong animals at the top do not need the small ones.', 'All their energy comes from below. Without plants the eagles have nothing to eat in the end, although they never eat a plant.'],
        ['Decomposers only make dirt.', 'They clean up. Without them the dead remains would pile up, and the nutrients would stay locked in them.'],
        ['The energy goes round, just like the nutrients.', 'Energy leaves the living things as heat and cannot be used again by them. The sun must send new energy every day.'],
      ],
      id: [
        ['Panahnya mengarah ke hewan yang ditangkap.', 'Panahnya mengarah ke pemakannya. Bacalah sebagai “dimakan oleh”: padi → tikus berarti padi dimakan oleh tikus.'],
        ['Kalau satu jenis hilang, yang berubah hanya jenis yang berhubungan langsung dengannya.', 'Yang berhubungan langsung berubah lebih dulu. Setelah itu yang berhubungan dengan mereka ikut berubah, dan seterusnya sepanjang panah.'],
        ['Hewan kuat di puncak tidak memerlukan yang kecil.', 'Semua energinya datang dari bawah. Tanpa tumbuhan, elang akhirnya tidak punya makanan, padahal elang tidak pernah memakan tumbuhan.'],
        ['Pengurai hanya membuat kotor.', 'Pengurai justru membersihkan. Tanpa pengurai, sisa makhluk hidup menumpuk dan zat haranya tetap terkurung di dalamnya.'],
        ['Energi berputar seperti zat hara.', 'Energi meninggalkan makhluk hidup sebagai panas dan tidak bisa mereka pakai lagi. Matahari harus mengirim energi baru setiap hari.'],
      ],
    },
    realWorld: {
      en: [
        'In some villages on Java farmers put up nest boxes for barn owls beside the rice fields, because these owls eat many rats. Studies do not agree on how much rice this saves. It works best together with other methods.',
        'A poison against insects also hits spiders, dragonflies and frogs, which eat insects. After some time there can be more pests than before. Farmers who know this look first and spray only when they must.',
        'Farmers let straw rot in the field or make compost from it. The decomposers turn it into nutrients for the next rice.',
        'A snake in the rice field is useful, but a spitting cobra is very dangerous. Never touch it or drive it into a corner. Step back slowly and call an adult.',
      ],
      id: [
        'Di beberapa desa di Jawa petani memasang rumah burung hantu di dekat sawah, karena burung hantu serak memakan banyak tikus. Hasil penelitian tentang banyaknya padi yang diselamatkan tidak selalu sama. Cara ini paling baik kalau digabung dengan cara lain.',
        'Racun serangga juga mengenai laba-laba, capung, dan katak, padahal mereka memakan serangga. Setelah beberapa waktu hamanya bisa lebih banyak daripada sebelumnya. Petani yang tahu hal ini mengamati dulu dan menyemprot hanya kalau perlu.',
        'Petani membiarkan jerami membusuk di sawah atau membuatnya menjadi kompos. Pengurai mengubahnya menjadi zat hara untuk padi berikutnya.',
        'Ular di sawah berguna, tetapi kobra penyembur sangat berbahaya. Jangan menyentuh atau menyudutkannya. Mundurlah pelan-pelan dan panggil orang dewasa.',
      ],
    },
    questions: {
      en: [
        { q: 'Take the decomposers away and let 10 years pass. What happens to the dead remains, to the nutrients and to the rice?', a: 'The dead remains pile up: about 960 instead of 100. The nutrients fall to about 42, because nobody frees them any more, and the rice falls to 38. After that the animals have too little food. Frogs, snakes and eagles are gone after 10 years.' },
        { q: 'Why are there far fewer eagles than grasshoppers in a real rice field?', a: 'Only about a tenth of the energy goes on at each step. After three or four steps so little is left that it feeds only a few eagles. An eagle also needs much more food than a grasshopper.' },
        { q: 'You eat 1 kg of rice, or you feed it to a chicken and eat the chicken. In which way do you get more energy from the rice?', a: 'When you eat the rice yourself. The chicken uses most of the energy to live and to keep warm, and only a small part ends up in its meat.' },
      ],
      id: [
        { q: 'Hilangkan pengurai dan lewatkan 10 tahun. Apa yang terjadi pada sisa makhluk hidup, zat hara, dan padi?', a: 'Sisa makhluk hidup menumpuk: sekitar 960, padahal awalnya 100. Zat hara turun menjadi sekitar 42 karena tidak ada lagi yang melepaskannya, dan padi turun menjadi 38. Setelah itu hewan kekurangan makanan. Katak, ular, dan elang habis setelah 10 tahun.' },
        { q: 'Mengapa di sawah yang sebenarnya elang jauh lebih sedikit daripada belalang?', a: 'Hanya sekitar sepersepuluh energi diteruskan di setiap langkah. Setelah tiga atau empat langkah, sisanya begitu sedikit sehingga hanya cukup untuk beberapa ekor elang. Seekor elang juga perlu makanan jauh lebih banyak daripada seekor belalang.' },
        { q: 'Kamu makan 1 kg beras, atau beras itu kamu berikan kepada ayam lalu kamu makan ayamnya. Dengan cara mana kamu mendapat lebih banyak energi dari beras itu?', a: 'Kalau kamu makan berasnya sendiri. Ayam memakai sebagian besar energinya untuk hidup dan menjaga suhu tubuhnya, dan hanya sebagian kecil yang tersimpan di dagingnya.' },
      ],
    },
    quiz: {
      en: [
        { q: 'In a food web there is an arrow from the frog to the snake. What does it say?', options: [
          { text: 'The frog eats the snake.', why: 'The arrow starts at the food. Read it as “is eaten by”.' },
          { text: 'The snake eats the frog.', why: 'Yes. The arrow points to the eater, because the energy goes from the frog to the snake.', right: true },
          { text: 'The frog runs to the snake.', why: 'The arrow does not show how animals move. It shows who feeds whom.' },
        ] },
        { q: 'Use the simulation: choose “3. Take one kind away”, take the frogs away and let 10 years pass. Which number does the rice have then?', options: [
          { text: '264', why: 'That is the number of the grasshoppers. Nobody catches them any more.' },
          { text: '100', why: 'That was the number at the start. Did you let 10 years pass?' },
          { text: '78', why: 'Yes. Without frogs there are many more grasshoppers, and they eat the rice.', right: true },
          { text: '86', why: 'That is the number of the rats. They have less rice to eat now.' },
        ] },
        { q: 'In a pond, water fleas eat tiny green algae, small fish eat the water fleas, and a big fish eats the small fish. The algae hold 10,000 units of energy. About how many arrive in the big fish?', options: [
          { text: '10,000', why: 'Then nothing would be lost on the way. But every animal uses energy to live.' },
          { text: '1,000', why: 'That is what arrives in the water fleas, after one step.' },
          { text: '100', why: 'That is what arrives in the small fish, after two steps. There is one more step.' },
          { text: '10', why: 'Yes. Three steps, each time about a tenth: 1,000, then 100, then 10.', right: true },
        ] },
        { q: 'In a cold sea, sea otters eat sea urchins, and sea urchins eat large seaweeds called kelp. Hunters killed almost all the otters. What did people see after some years?', options: [
          { text: 'Many sea urchins and little kelp', why: 'Yes. Without otters the urchins multiplied and ate up the kelp. This happened on many coasts of the North Pacific.', right: true },
          { text: 'Few sea urchins and much kelp', why: 'It is the other way round. Who still catches the urchins when the otters are gone?' },
          { text: 'Nothing changed, because otters do not eat kelp', why: 'The otters are joined to the kelp through the urchins. A change goes on along the arrows.' },
        ] },
      ],
      id: [
        { q: 'Dalam jaring-jaring makanan ada panah dari katak ke ular. Apa artinya?', options: [
          { text: 'Katak memakan ular.', why: 'Panah berawal dari makanannya. Bacalah sebagai “dimakan oleh”.' },
          { text: 'Ular memakan katak.', why: 'Ya. Panah mengarah ke pemakannya, karena energi berpindah dari katak ke ular.', right: true },
          { text: 'Katak lari ke arah ular.', why: 'Panah tidak menunjukkan gerak hewan. Panah menunjukkan siapa menjadi makanan siapa.' },
        ] },
        { q: 'Gunakan simulasi: pilih “3. Hilangkan satu jenis”, hilangkan katak, dan lewatkan 10 tahun. Berapa angka padi sekarang?', options: [
          { text: '264', why: 'Itu angka belalang. Tidak ada lagi yang menangkapnya.' },
          { text: '100', why: 'Itu angka di awal. Apakah kamu sudah melewatkan 10 tahun?' },
          { text: '78', why: 'Ya. Tanpa katak, belalang menjadi jauh lebih banyak dan memakan padi.', right: true },
          { text: '86', why: 'Itu angka tikus. Padi yang bisa dimakan tikus sekarang lebih sedikit.' },
        ] },
        { q: 'Di sebuah kolam, kutu air memakan ganggang hijau yang sangat kecil, ikan kecil memakan kutu air, dan ikan besar memakan ikan kecil. Di dalam ganggang ada 10.000 satuan energi. Kira-kira berapa yang sampai ke ikan besar?', options: [
          { text: '10.000', why: 'Artinya tidak ada yang hilang di jalan. Padahal setiap hewan memakai energi untuk hidup.' },
          { text: '1.000', why: 'Itu yang sampai ke kutu air, setelah satu langkah.' },
          { text: '100', why: 'Itu yang sampai ke ikan kecil, setelah dua langkah. Masih ada satu langkah lagi.' },
          { text: '10', why: 'Ya. Tiga langkah, setiap kali sekitar sepersepuluh: 1.000, lalu 100, lalu 10.', right: true },
        ] },
        { q: 'Di laut yang dingin, berang-berang laut memakan bulu babi, dan bulu babi memakan kelp, yaitu rumput laut yang sangat besar. Pemburu membunuh hampir semua berang-berang laut. Apa yang terlihat setelah beberapa tahun?', options: [
          { text: 'Bulu babi banyak dan kelp sedikit', why: 'Ya. Tanpa berang-berang laut, bulu babi berkembang biak dan menghabiskan kelp. Ini terjadi di banyak pantai Pasifik Utara.', right: true },
          { text: 'Bulu babi sedikit dan kelp banyak', why: 'Terbalik. Siapa yang masih menangkap bulu babi kalau berang-berang lautnya tidak ada?' },
          { text: 'Tidak ada yang berubah, karena berang-berang laut tidak memakan kelp', why: 'Berang-berang laut berhubungan dengan kelp lewat bulu babi. Perubahan merambat sepanjang panah.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students can draw a food web with arrows from the eaten to the eater, and use the arrows to explain why the loss of one kind also changes kinds that it neither eats nor feeds.',
        time: 'Two lessons of 35 minutes. Lesson 1: build the web (15), follow the energy (12), talk (8). Lesson 2: predict (5), lab (20), conclude (10). With only one lesson, press “Show all arrows” and go straight to the lab.',
        before: [
          'Ask who has seen a rat, a frog, a snake or an eagle at a rice field, and what it was eating.',
          'Let everybody write the prediction for the lab before the first run: rats, frogs, grasshoppers and rice, each more, fewer or the same.',
          'Grades 4 and 5 need only the words eater, food and decomposer. Producer and consumer can come at the end.',
        ],
        during: [
          'Let students read each arrow aloud: “Rice is eaten by rats.” That stops the wrong direction at once.',
          'In the lab the picture, the graph and the table show the same numbers. Let a weaker group read only the table.',
          'When a number surprises them, ask two questions: “What does it live on, and is there more or less of that now? Who eats it, and are there more or fewer of them now?”',
          'The numbers in the first 2 years often go up and down. Let students describe the lines, then compare only the values after 10 years.',
        ],
        after: [
          'Take the predictions again. Where did most of the class go wrong, and which arrow was forgotten?',
          'Draw a food web of the school yard, a pond or the sea near the school with at least six kinds. Do not forget the decomposers.',
          'Talk about the farmer: should he kill the snakes? What else could he do so that nobody is bitten?',
        ],
        answers: [
          'Prediction and lab, values after 10 years. With nobody taken away: everything stays at 100. Without snakes: rats 162, frogs 107, rice 90, grasshoppers 54 (eagles 136). Without eagles: rats 83, frogs 90, rice 97, grasshoppers 142 (snakes 177). Without frogs: rats 86, frogs 0, rice 78, grasshoppers 264 (snakes 58, eagles 57).',
          'Why there are fewer grasshoppers without snakes: the frogs lose a hunter, soon there are more of them (about 137 after half a year), and they catch more grasshoppers. The rats also leave them less rice. The rice loses, because there are many more rats.',
          'Why there are fewer rats without eagles: eagles also eat snakes. Without eagles the snakes become many, and they catch more rats than the eagles did. At first there are more rats, up to about 136 after 8 months; then the number falls. In a real field this can be different: it depends on how many rats the snakes and the eagles catch.',
          'Conclusion: the frogs and the snakes should stay. Without frogs the rice falls to 78, without snakes to 90. The eagles make little difference for the rice (97). Good answers name two rows and the arrows.',
          'Task 1: the eagles eat three kinds, rats, frogs and snakes. The 10 arrows: rice to grasshoppers, rice to rats, grasshoppers to frogs, rats to snakes, frogs to snakes, rats to eagles, frogs to eagles, snakes to eagles, dead remains to decomposers, decomposers to rice (dashed: nutrients, no energy).',
          'Task 2: four chains. Rice, rats, eagles: 100 of 10,000 units. Rice, rats, snakes, eagles: 10. Rice, grasshoppers, frogs, eagles: 10. Rice, grasshoppers, frogs, snakes, eagles: 1. The shortest chain brings the most, because each step costs about nine tenths.',
          'Task 3: no, only 108 instead of 100. The rats have more rice for themselves and rise to 112. The frogs are gone, because here they eat only grasshoppers; snakes fall to 82 and eagles to 91.',
          'For your background: the diet of the snake follows a study of 84 spitting cobras from rice fields in Central Java (59 percent mammals, probably rats, and for the most part frogs besides). The other shares and all speeds are estimates. With other estimates the large changes keep their direction, but smaller ones (frogs without snakes, rats without eagles) can come out the other way. Strictly speaking earthworms are detritivores: they eat dead remains and break them up, and fungi and bacteria do the rest. “A tenth” is a rule of thumb: Lindeman found values from 0.1 to 37.5 percent in 1942, and textbooks often give 5 to 20 percent.',
        ],
        listen: '“If the hunters are gone, all their prey does better.” Ask who else eats this prey, and what happens to those hunters. Listen also for arrows read the wrong way round.',
        oneDevice: 'Put seven students at the front, each with the name of one kind on a sheet of paper, and join them with string along the arrows. The class says who changes first when one of them sits down, then who changes next. After each round run the same case on the projector and compare.',
      },
      id: {
        goal: 'Siswa dapat menggambar jaring-jaring makanan dengan panah dari yang dimakan ke pemakannya, dan memakai panah itu untuk menjelaskan mengapa hilangnya satu jenis juga mengubah jenis yang tidak dimakannya dan tidak memakannya.',
        time: 'Dua jam pelajaran, masing-masing 35 menit. Pertemuan 1: menyusun jaring (15), mengikuti energi (12), diskusi (8). Pertemuan 2: prediksi (5), lab (20), simpulan (10). Kalau hanya ada satu jam pelajaran, tekan “Tampilkan semua panah” dan langsung ke lab.',
        before: [
          'Tanyakan siapa yang pernah melihat tikus, katak, ular, atau elang di sawah, dan apa yang sedang dimakannya.',
          'Minta semua siswa menulis prediksi untuk lab sebelum percobaan pertama: tikus, katak, belalang, dan padi, masing-masing bertambah, berkurang, atau sama.',
          'Kelas 4 dan 5 cukup memakai kata pemakan, makanan, dan pengurai. Istilah produsen dan konsumen bisa menyusul di akhir.',
        ],
        during: [
          'Minta siswa membaca setiap panah dengan lantang: “Padi dimakan oleh tikus.” Dengan begitu arah yang salah langsung ketahuan.',
          'Di lab, gambar, grafik, dan tabel menunjukkan angka yang sama. Kelompok yang masih kesulitan cukup membaca tabelnya.',
          'Kalau ada angka yang mengejutkan, ajukan dua pertanyaan: “Ia hidup dari apa, dan sekarang makanannya bertambah atau berkurang? Siapa yang memakannya, dan sekarang pemakannya bertambah atau berkurang?”',
          'Dalam 2 tahun pertama angkanya sering naik turun. Minta siswa menceritakan garisnya, lalu bandingkan hanya nilai setelah 10 tahun.',
        ],
        after: [
          'Lihat lagi prediksinya. Di bagian mana kebanyakan siswa keliru, dan panah mana yang terlupakan?',
          'Gambarlah jaring-jaring makanan di halaman sekolah, kolam, atau laut di dekat sekolah dengan paling sedikit enam jenis. Jangan lupa pengurainya.',
          'Bicarakan petaninya: apakah ular sebaiknya dibunuh? Apa cara lain supaya tidak ada orang yang digigit?',
        ],
        answers: [
          'Prediksi dan lab, nilai setelah 10 tahun. Tidak ada yang dihilangkan: semua tetap 100. Tanpa ular: tikus 162, katak 107, padi 90, belalang 54 (elang 136). Tanpa elang: tikus 83, katak 90, padi 97, belalang 142 (ular 177). Tanpa katak: tikus 86, katak 0, padi 78, belalang 264 (ular 58, elang 57).',
          'Mengapa belalang berkurang tanpa ular: katak kehilangan satu pemangsa, jumlahnya segera bertambah (sekitar 137 setelah setengah tahun), dan ia menangkap lebih banyak belalang. Padi yang tersisa untuk belalang juga lebih sedikit. Padinya berkurang karena tikus jauh lebih banyak.',
          'Mengapa tikus berkurang tanpa elang: elang juga memakan ular. Tanpa elang, ular menjadi banyak dan menangkap lebih banyak tikus daripada yang dulu ditangkap elang. Awalnya tikus justru bertambah, sampai sekitar 136 setelah 8 bulan, lalu turun. Di sawah sebenarnya hasilnya bisa berbeda: tergantung berapa banyak tikus yang ditangkap ular dan elang.',
          'Simpulan: katak dan ular sebaiknya tetap ada. Tanpa katak padi turun menjadi 78, tanpa ular menjadi 90. Elang hampir tidak berpengaruh pada padi (97). Jawaban yang baik menyebut dua baris dan panahnya.',
          'Tugas 1: elang memakan tiga jenis, yaitu tikus, katak, dan ular. Ke-10 panahnya: padi ke belalang, padi ke tikus, belalang ke katak, tikus ke ular, katak ke ular, tikus ke elang, katak ke elang, ular ke elang, sisa makhluk hidup ke pengurai, pengurai ke padi (putus-putus: zat hara, bukan energi).',
          'Tugas 2: empat rantai. Padi, tikus, elang: 100 dari 10.000 satuan. Padi, tikus, ular, elang: 10. Padi, belalang, katak, elang: 10. Padi, belalang, katak, ular, elang: 1. Rantai terpendek memberi paling banyak, karena di setiap langkah sekitar sembilan persepuluh hilang.',
          'Tugas 3: tidak, hanya 108, padahal awalnya 100. Tikus mendapat lebih banyak padi untuk dirinya dan naik menjadi 112. Katak habis, karena di sini katak hanya memakan belalang; ular turun menjadi 82 dan elang menjadi 91.',
          'Untuk pengetahuan guru: makanan ular mengikuti penelitian terhadap 84 kobra penyembur dari sawah di Jawa Tengah (59 persen mamalia, kemungkinan besar tikus, dan sisanya kebanyakan katak). Bagian makanan yang lain dan semua kecepatannya adalah perkiraan. Dengan perkiraan lain, arah perubahan yang besar tetap sama, tetapi yang lebih kecil (katak tanpa ular, tikus tanpa elang) bisa terbalik. Cacing tanah sebenarnya termasuk detritivor: ia memakan dan menghancurkan sisa makhluk hidup, lalu jamur dan bakteri menyelesaikannya. “Sepersepuluh” adalah patokan kasar: pada tahun 1942 Lindeman menemukan nilai dari 0,1 sampai 37,5 persen, dan buku pelajaran sering menyebut 5 sampai 20 persen.',
        ],
        listen: '“Kalau pemangsanya hilang, semua mangsanya pasti bertambah.” Tanyakan siapa lagi yang memakan mangsa itu, dan apa yang terjadi pada pemangsa yang lain. Dengarkan juga panah yang dibaca terbalik.',
        oneDevice: 'Minta tujuh siswa berdiri di depan, masing-masing memegang kertas bertuliskan satu jenis, lalu hubungkan mereka dengan tali sesuai panahnya. Ketika satu siswa duduk, kelas menyebutkan siapa yang berubah lebih dulu, lalu siapa berikutnya. Setelah setiap putaran, jalankan kasus yang sama di layar proyektor dan bandingkan.',
      },
    },
  },
};
