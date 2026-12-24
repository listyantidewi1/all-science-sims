// Long-form text for the sim page, written for students of grades 4 to 6 and their teachers.
export default {
  objectives: {
    en: [
      'Name the organs of digestion, find them in the body and put them in the order in which food meets them.',
      'Say what each organ does with the food, and which organs only help from outside.',
      'Read from the simulation how long food stays in each organ, and compare different bodies.',
      'Explain where nutrients and water go into the blood.',
    ],
    id: [
      'Menyebutkan organ pencernaan, menemukan letaknya di tubuh, dan mengurutkannya sesuai jalan makanan.',
      'Menjelaskan apa yang dilakukan setiap organ pada makanan, dan organ mana yang hanya membantu dari luar.',
      'Membaca dari simulasi berapa lama makanan tinggal di setiap organ, lalu membandingkan beberapa tubuh.',
      'Menjelaskan di mana sari makanan dan air masuk ke darah.',
    ],
  },
  tryThis: {
    en: [
      'Press “Eat” and follow the bite until it leaves the body. Does it ever go through the liver, the gallbladder or the pancreas? Tap these three organs. What do they send to the food, and where does it arrive?',
      'Press “Start again”, switch on “Upside down” and let the person swallow. Does the bite reach the stomach? Watch the arrows in the magnified picture and explain what moves the food. (Do this only in the simulation!)',
      'This person takes in 8 glasses of water a day with food and drink. Let the food go through and read the glasses after each organ. Where are more glasses added, and where do they go back into the blood? How many are left at the end?',
    ],
    id: [
      'Tekan “Makan” dan ikuti makanan sampai keluar dari tubuh. Apakah makanan pernah melewati hati, kantong empedu, atau pankreas? Ketuk ketiga organ itu. Apa yang mereka kirim ke makanan, dan di mana kiriman itu sampai?',
      'Tekan “Mulai lagi”, nyalakan “Tubuh terbalik”, dan biarkan orang itu menelan. Apakah makanan sampai di lambung? Perhatikan panah di gambar yang diperbesar, lalu jelaskan apa yang menggerakkan makanan. (Lakukan hanya di simulasi!)',
      'Orang ini mendapat 8 gelas air sehari dari makanan dan minuman. Biarkan makanan lewat dan baca gelasnya setelah setiap organ. Di mana gelas air bertambah, dan di mana air kembali ke darah? Berapa gelas yang tersisa di akhir?',
    ],
  },

  learn: {
    background: {
      en: [
        'Your body needs food to move, to grow and to stay warm. But a piece of rice cannot go into the blood. It has to be broken down into very tiny parts first, the nutrients. This work is called digestion.',
        'From the mouth to the anus there is one long tube. Food goes through the mouth, the food pipe, the stomach, the small intestine and the large intestine, always in this order. Teeth and muscles cut, grind and knead the food. Juices break it down further. How long this takes differs from person to person and from meal to meal: food with a lot of fat stays in the stomach longer than fruit.',
        'The liver, the gallbladder and the pancreas are helpers. Food never goes through them. The liver makes bile and the gallbladder stores it. The pancreas makes another juice. Thin tubes bring these juices to the first part of the small intestine.',
        'The small intestine is thin but very long: 3 to 5 metres in a grown-up. Its wall has folds, and on the folds there are millions of tiny fingers, the villi. Here the nutrients go through the wall into the blood, and the blood carries them to every part of the body.',
        'The juices contain a lot of water, much more than you drink. The body does not throw this water away. Most of it goes back into the blood in the small intestine, and much of the rest in the large intestine. That is why stool is firm when you are healthy.',
      ],
      id: [
        'Tubuhmu memerlukan makanan untuk bergerak, tumbuh, dan tetap hangat. Tetapi, sebutir nasi tidak bisa masuk ke darah. Makanan harus dipecah dulu menjadi bagian yang sangat kecil, yaitu sari makanan. Proses ini disebut pencernaan.',
        'Dari mulut sampai anus ada satu saluran yang panjang. Makanan melewati mulut, kerongkongan, lambung, usus halus, dan usus besar, selalu dalam urutan ini. Gigi dan otot memotong, menggiling, dan meremas makanan. Getah pencernaan memecahnya lebih lanjut. Lamanya berbeda pada setiap orang dan setiap makanan: makanan yang banyak lemaknya tinggal lebih lama di lambung daripada buah.',
        'Hati, kantong empedu, dan pankreas adalah organ pembantu. Makanan tidak pernah melewatinya. Hati membuat empedu dan kantong empedu menyimpannya. Pankreas membuat getah yang lain. Saluran tipis membawa getah ini ke bagian pertama usus halus.',
        'Usus halus itu tipis, tetapi sangat panjang: 3 sampai 5 meter pada orang dewasa. Dindingnya berlipat, dan di lipatan itu ada jutaan jonjot kecil yang disebut vili. Di sini sari makanan menembus dinding usus dan masuk ke darah. Darah membawanya ke semua bagian tubuh.',
        'Getah pencernaan mengandung banyak air, jauh lebih banyak daripada yang kamu minum. Tubuh tidak membuang air ini. Sebagian besar air kembali ke darah di usus halus, dan sebagian besar sisanya di usus besar. Karena itu tinja padat saat kamu sehat.',
      ],
    },
    figure: {
      caption: {
        en: 'The food tube, drawn as if it were stretched out. Juices come in from the left. Nutrients and water go into the blood on the right. The tube in your body is folded, and its parts have other lengths.',
        id: 'Saluran pencernaan, digambar seolah-olah direntangkan. Getah masuk dari kiri. Sari makanan dan air masuk ke darah di kanan. Di dalam tubuhmu saluran ini berlipat, dan panjang bagiannya berbeda.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const villi = (x, y0, y1, side) => { let d = `M${x} ${y0}`; for (let y = y0; y < y1; y += 9) d += `q${side * 13} 4.5 0 9`; return d; };
        const juice = (y, color, words) => words.map((w, i) => `<text x="112" y="${y + 5 + (i - (words.length - 1) / 2) * 17}" text-anchor="end">${w}</text>`).join('') + `<path d="M118 ${y}H148" stroke="${color}" stroke-width="6"/><path d="M146 ${y - 8}L160 ${y}L146 ${y + 8}Z" fill="${color}" stroke="none"/>`;
        const toBlood = (y, color, word) => `<text x="240" y="${y - 7}">${word}</text><path d="M226 ${y}H338" stroke="${color}" stroke-width="5"/><path d="M336 ${y - 8}L350 ${y}L336 ${y + 8}Z" fill="${color}" stroke="none"/>`;
        return `
<svg viewBox="26 0 360 440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('The food tube from top to bottom: mouth, food pipe, stomach, small intestine, large intestine. Spit goes into the mouth, stomach juice into the stomach, bile and the juice of the pancreas into the small intestine. Nutrients and water leave the small intestine for the blood, more water leaves the large intestine for the blood. Stool leaves at the bottom.', 'Saluran pencernaan dari atas ke bawah: mulut, kerongkongan, lambung, usus halus, usus besar. Air liur masuk ke mulut, getah lambung masuk ke lambung, empedu dan getah pankreas masuk ke usus halus. Sari makanan dan air keluar dari usus halus ke darah, air lagi keluar dari usus besar ke darah. Tinja keluar di bawah.')}">
  <style>text{font:600 14.5px system-ui,sans-serif;fill:currentColor;stroke:none}.b{font-weight:800}</style>
  <g fill="none" stroke-linecap="butt">
  <path d="M160 24Q160 10 178 10H208Q226 10 226 24V44Q226 56 204 58V104Q240 108 240 134Q240 168 208 172V182H224V306H232V400Q232 410 206 412V428H180V412Q154 410 154 400V306H164V182H180V172Q146 164 146 136Q146 110 182 104V58Q160 56 160 44Z" fill="#f3b5a8" stroke="#8f3f3c" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M172 26Q172 21 178 21H208Q214 21 214 26V41Q214 47 197 48V113Q226 114 226 134Q226 158 197 161V190H212V312H219V394Q219 402 197 403V428H189V403Q167 402 167 394V312H176V190H189V161Q160 156 160 136Q160 116 189 113V48Q172 47 172 41Z" fill="#fbe9dc" stroke="none"/>
  <path d="M176 22h8v9h-8zM185 22h8v9h-8zM194 22h8v9h-8zM203 22h8v9h-8zM176 39h8v7h-8zM203 39h8v7h-8zM185 39h8v7h-8zM194 39h8v7h-8z" fill="#fff" stroke="#8f7f70" stroke-width="1"/>
  <path d="${villi(176, 196, 304, 1)}" fill="#e88f84" stroke="#8f3f3c" stroke-width="1.2"/><path d="${villi(212, 196, 304, -1)}" fill="#e88f84" stroke="#8f3f3c" stroke-width="1.2"/>
  <path d="M154 330h13M154 354h13M154 378h13M219 330h13M219 354h13M219 378h13" stroke="#8f3f3c" stroke-width="2.5"/>
  <g stroke="#6b3f16" stroke-width="1"><circle cx="193" cy="35" r="6" fill="#f2c46a"/><circle cx="193" cy="82" r="5" fill="#f2c46a"/><path d="M163 140Q178 132 193 140T223 140Q218 157 193 158Q168 157 163 140Z" fill="#d9a55c"/><path d="M188 322Q194 318 200 322V396Q194 400 188 396Z" fill="#9a6535"/></g>
  ${juice(34, '#5aa7dd', [L('spit', 'air liur')])}${juice(136, '#b3b81e', L('stomach|juice', 'getah|lambung').split('|'))}${juice(212, '#5f9a2c', L('bile from|the liver', 'empedu|dari hati').split('|'))}${juice(262, '#d99a1c', L('juice of the|pancreas', 'getah|pankreas').split('|'))}
  <path d="M362 176V404" stroke="#7a1512" stroke-width="22"/><path d="M362 176V404" stroke="#d9403a" stroke-width="18"/>
  ${toBlood(240, '#d9a400', L('nutrients', 'sari makanan'))}${toBlood(278, '#2f86d6', L('water', 'air'))}${toBlood(368, '#2f86d6', L('water', 'air'))}
  </g>
  <text x="250" y="38" class="b">${L('Mouth', 'Mulut')}</text><text x="250" y="86" class="b">${L('Food pipe', 'Kerongkongan')}</text><text x="250" y="140" class="b">${L('Stomach', 'Lambung')}</text><text x="236" y="206" class="b">${L('Small intestine', 'Usus halus')}</text><text x="240" y="330" class="b">${L('Large intestine', 'Usus besar')}</text>
  <text x="362" y="166" text-anchor="middle" class="b">${L('Blood', 'Darah')}</text><text x="216" y="432">${L('stool', 'tinja')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Food goes through one long tube: mouth, food pipe, stomach, small intestine, large intestine.',
        'Muscles in the wall of the tube squeeze and push the food on. It does not simply fall down.',
        'The liver, the gallbladder and the pancreas help with their juices. Food does not go through them.',
        'Almost all nutrients go into the blood in the small intestine.',
        'Most of the water goes back into the blood in the small intestine. The large intestine takes most of the rest.',
      ],
      id: [
        'Makanan melewati satu saluran yang panjang: mulut, kerongkongan, lambung, usus halus, usus besar.',
        'Otot di dinding saluran meremas dan mendorong makanan. Makanan tidak sekadar jatuh ke bawah.',
        'Hati, kantong empedu, dan pankreas membantu dengan getahnya. Makanan tidak melewatinya.',
        'Hampir semua sari makanan masuk ke darah di usus halus.',
        'Sebagian besar air kembali ke darah di usus halus. Usus besar menyerap sebagian besar sisanya.',
      ],
    },
    vocabulary: {
      en: [
        ['Digestion', 'Breaking food down into parts so tiny that they can go into the blood.'],
        ['Organ', 'A part of the body with its own job, for example the stomach.'],
        ['Nutrients', 'The parts of food that the body can use: to move, to grow and to stay healthy.'],
        ['Spit (saliva)', 'The juice in the mouth. It makes food wet and begins to break down starch.'],
        ['Food pipe (oesophagus)', 'The tube from the mouth to the stomach.'],
        ['Bile', 'A green juice from the liver. It splits fat into tiny drops.'],
        ['Villi', 'Tiny fingers on the wall of the small intestine, about 1 mm high. One of them is called a villus.'],
        ['Fibre', 'Parts of plants that we cannot digest. They help the large intestine to work well.'],
      ],
      id: [
        ['Pencernaan', 'Pemecahan makanan menjadi bagian yang sangat kecil sehingga bisa masuk ke darah.'],
        ['Organ', 'Bagian tubuh yang punya tugas sendiri, misalnya lambung.'],
        ['Sari makanan', 'Bagian makanan yang dipakai tubuh: untuk bergerak, tumbuh, dan tetap sehat. Disebut juga zat gizi atau nutrien.'],
        ['Air liur', 'Getah di mulut. Air liur membasahi makanan dan mulai memecah pati.'],
        ['Kerongkongan', 'Saluran dari mulut ke lambung.'],
        ['Empedu', 'Getah hijau dari hati. Empedu memecah lemak menjadi butiran kecil.'],
        ['Vili (jonjot usus)', 'Tonjolan kecil seperti jari di dinding usus halus, tingginya sekitar 1 mm.'],
        ['Serat', 'Bagian tumbuhan yang tidak bisa kita cerna. Serat membantu usus besar bekerja dengan baik.'],
      ],
    },
    misconceptions: {
      en: [
        ['Food goes through the liver and the pancreas.', 'Both lie beside the tube. They only send juice into it through thin tubes.'],
        ['Food falls down into the stomach because it is heavy.', 'The muscles of the food pipe squeeze it down. That works lying down too.'],
        ['The stomach takes the good parts of the food into the blood.', 'The stomach kneads the food and mixes it with juice. The nutrients go into the blood in the small intestine.'],
        ['Food goes down one pipe and drink goes down another.', 'Both go down the same food pipe into the same stomach. The other pipe in the neck is for air.'],
        ['Tummy ache around the belly button is always stomach ache.', 'The stomach lies higher, just under the ribs on the left side. Around the belly button lies the small intestine.'],
      ],
      id: [
        ['Makanan melewati hati dan pankreas.', 'Keduanya terletak di samping saluran pencernaan. Hati dan pankreas hanya mengirim getah lewat saluran tipis.'],
        ['Makanan jatuh ke lambung karena berat.', 'Otot kerongkongan mendorongnya ke bawah. Saat berbaring pun kita bisa menelan.'],
        ['Lambung memasukkan sari makanan ke darah.', 'Lambung meremas makanan dan mencampurnya dengan getah. Sari makanan masuk ke darah di usus halus.'],
        ['Makanan dan minuman turun lewat saluran yang berbeda.', 'Keduanya turun lewat kerongkongan yang sama ke lambung yang sama. Saluran lain di leher adalah saluran untuk udara.'],
        ['Sakit perut di sekitar pusar selalu berarti sakit lambung.', 'Lambung terletak lebih tinggi, di bawah tulang rusuk sebelah kiri. Di sekitar pusar terletak usus halus.'],
      ],
    },
    realWorld: {
      en: [
        'Wash your hands with soap before you eat and after you use the toilet. Germs on the hands get into the mouth with the food.',
        'With diarrhoea the intestines take back too little water. The body dries out. The sick person has to drink a lot, best of all oral rehydration solution (ORS), which contains salt and sugar in the right amounts. A small child, or anybody who does not get better soon, must go to a health centre.',
        'Vegetables, fruit and beans contain fibre. Together with enough water they keep the stool soft.',
        'A small flap closes the windpipe when you swallow. If you laugh or talk with a full mouth, food can get into the wrong pipe and you choke. So sit up, chew well and swallow before you speak.',
        'Your belly rumbles when the muscles of the stomach and the intestines push air and juice along. It is loudest when they are almost empty.',
      ],
      id: [
        'Cuci tangan dengan sabun sebelum makan dan setelah dari toilet. Kuman di tangan bisa masuk ke mulut bersama makanan.',
        'Saat diare, usus terlalu sedikit menyerap air. Tubuh bisa kekurangan cairan. Orang yang sakit harus banyak minum, paling baik larutan oralit, yang berisi garam dan gula dalam jumlah yang tepat. Anak kecil, atau siapa pun yang tidak cepat membaik, harus dibawa ke puskesmas.',
        'Sayur, buah, dan kacang-kacangan mengandung serat. Bersama air yang cukup, serat membuat tinja tetap lunak.',
        'Sebuah katup kecil menutup saluran napas saat kamu menelan. Kalau kamu tertawa atau berbicara dengan mulut penuh, makanan bisa masuk ke saluran yang salah dan kamu tersedak. Jadi, duduklah tegak, kunyah dengan baik, dan telan dulu sebelum berbicara.',
        'Perutmu berbunyi ketika otot lambung dan usus mendorong udara dan getah. Bunyinya paling keras saat perut hampir kosong.',
      ],
    },
    questions: {
      en: [
        { q: 'You chew a piece of plain rice for a long time. It begins to taste a little sweet. Why?', a: 'Rice contains starch. Spit begins to break down the starch, and sugar appears. The tongue tastes the sugar.' },
        { q: 'A pipe with a smooth wall would also let the food through. Why is it useful that the small intestine has millions of villi?', a: 'The villi make the surface of the wall much larger. More nutrients can go into the blood at the same time, before the food has moved on.' },
        { q: 'Doctors can take out a person’s gallbladder when it is ill. Can this person still digest food?', a: 'Yes. The liver goes on making bile, and the bile flows straight into the small intestine. Only the store is gone, so very fatty meals can be harder to digest.' },
      ],
      id: [
        { q: 'Kamu mengunyah nasi putih lama sekali. Rasanya mulai sedikit manis. Mengapa?', a: 'Nasi mengandung pati. Air liur mulai memecah pati, dan terbentuklah gula. Lidah merasakan gula itu.' },
        { q: 'Saluran dengan dinding yang licin juga bisa dilewati makanan. Mengapa berguna bahwa usus halus punya jutaan vili?', a: 'Vili membuat permukaan dinding usus jauh lebih luas. Lebih banyak sari makanan bisa masuk ke darah pada saat yang sama, sebelum makanan bergerak terus.' },
        { q: 'Dokter bisa mengangkat kantong empedu yang sakit. Apakah orang itu masih bisa mencerna makanan?', a: 'Bisa. Hati tetap membuat empedu, dan empedu langsung mengalir ke usus halus. Hanya tempat penyimpanannya yang hilang, jadi makanan yang sangat berlemak bisa lebih sulit dicerna.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Choose “A quick body” and let the food go through the small intestine. How long does it stay there?', options: [
          { text: '5 hours', why: 'That is the usual body. Look at “Whose body?” and read again.' },
          { text: '2 hours', why: 'The time since the bite goes from 2 hours to 4 hours while the food is in the small intestine.', right: true },
          { text: '4 hours', why: 'At the end of the small intestine 4 hours have passed since the bite. But 2 of them had already passed at the start.' },
          { text: '10 hours', why: 'That is the large intestine of the quick body.' },
        ] },
        { q: 'A bean goes from the mouth to the toilet. Through which of these organs does it not go?', options: [
          { text: 'The food pipe', why: 'It does. The food pipe is the way from the mouth to the stomach.' },
          { text: 'The large intestine', why: 'It does. The fibre of the bean even stays there longest.' },
          { text: 'The stomach', why: 'It does. The stomach kneads the bean and mixes it with juice.' },
          { text: 'The pancreas', why: 'The pancreas lies behind the stomach and only sends juice through a thin tube.', right: true },
        ] },
        { q: 'Dodi has diarrhoea. His food rushes through the large intestine in a very short time. What follows?', options: [
          { text: 'Too little water goes back into his blood, so he has to drink a lot.', why: 'The large intestine has no time to take the water back. His stool is watery and his body loses water.', right: true },
          { text: 'He should drink nothing, so that his stool gets firm.', why: 'That is dangerous. His body is losing water and has to get it back.' },
          { text: 'His stomach stops making juice.', why: 'The stomach goes on working. The water is missing at the other end of the tube.' },
        ] },
        { q: 'An astronaut floats in space, where things do not fall down. She eats a piece of bread. What happens?', options: [
          { text: 'The bread stays in her mouth, because nothing pulls it down.', why: 'Think of the person upside down in the simulation. The bite still reached the stomach.' },
          { text: 'She can only drink, not eat.', why: 'Drink and food go the same way, and both are pushed.' },
          { text: 'The muscles of her food pipe push the bread into the stomach.', why: 'They squeeze behind the bite. That works in every position, and in space too.', right: true },
        ] },
      ],
      id: [
        { q: 'Pilih “Tubuh yang cepat” dan biarkan makanan melewati usus halus. Berapa lama makanan tinggal di sana?', options: [
          { text: '5 jam', why: 'Itu tubuh yang biasa. Lihat “Tubuh siapa?” dan baca lagi.' },
          { text: '2 jam', why: 'Selama makanan di usus halus, waktu sejak suapan bertambah dari 2 jam menjadi 4 jam.', right: true },
          { text: '4 jam', why: 'Di akhir usus halus sudah lewat 4 jam sejak suapan. Tetapi, 2 jam di antaranya sudah lewat sebelum makanan masuk ke usus halus.' },
          { text: '10 jam', why: 'Itu usus besar pada tubuh yang cepat.' },
        ] },
        { q: 'Sebutir kacang berjalan dari mulut sampai ke toilet. Organ mana yang tidak dilewatinya?', options: [
          { text: 'Kerongkongan', why: 'Organ ini dilewati. Kerongkongan adalah jalan dari mulut ke lambung.' },
          { text: 'Usus besar', why: 'Organ ini dilewati. Serat dari kacang bahkan paling lama tinggal di sini.' },
          { text: 'Lambung', why: 'Organ ini dilewati. Lambung meremas kacang dan mencampurnya dengan getah.' },
          { text: 'Pankreas', why: 'Pankreas terletak di belakang lambung dan hanya mengirim getah lewat saluran tipis.', right: true },
        ] },
        { q: 'Dodi diare. Makanan melewati usus besarnya dalam waktu yang sangat singkat. Apa akibatnya?', options: [
          { text: 'Terlalu sedikit air kembali ke darahnya, jadi ia harus banyak minum.', why: 'Usus besar tidak sempat menyerap air. Tinjanya encer dan tubuhnya kehilangan air.', right: true },
          { text: 'Ia sebaiknya tidak minum supaya tinjanya padat.', why: 'Itu berbahaya. Tubuhnya kehilangan air dan harus mendapatkannya kembali.' },
          { text: 'Lambungnya berhenti membuat getah.', why: 'Lambung tetap bekerja. Airnya hilang di ujung lain saluran pencernaan.' },
        ] },
        { q: 'Seorang astronaut melayang di luar angkasa, tempat benda tidak jatuh ke bawah. Ia makan sepotong roti. Apa yang terjadi?', options: [
          { text: 'Rotinya tetap di mulut karena tidak ada yang menariknya ke bawah.', why: 'Ingat orang yang terbalik di simulasi. Makanannya tetap sampai di lambung.' },
          { text: 'Ia hanya bisa minum, tidak bisa makan.', why: 'Minuman dan makanan lewat jalan yang sama, dan keduanya didorong.' },
          { text: 'Otot kerongkongannya mendorong roti ke lambung.', why: 'Otot itu menyempit di belakang makanan. Itu terjadi dalam posisi apa pun, juga di luar angkasa.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students can name the organs of the food tube in the right order, tell them from the three helper organs, and show with numbers from the simulation where food stays longest and where it goes into the blood.',
        time: 'One lesson of 35 minutes: 5 to guess, 5 for the first look, 15 for the lab, 10 to talk. “Name the organs” fits at the start of the next lesson (5 minutes).',
        before: [
          'Let students draw the way of a biscuit through the body on an empty outline of a body. Keep the drawings.',
          'If you can, bring a 4 m long string (the small intestine of a grown-up) and a pair of old tights with a tennis ball in it (the food pipe).',
          'Talk about words such as anus and stool in a matter-of-fact way. Everybody has them.',
        ],
        during: [
          'Let students say what they see in the magnified picture before they read the text under it.',
          'The food stops after each organ. That is the moment to press Record and to read the glasses.',
          'The picture shows the time since the bite. The time in one organ is the difference between two readings. The lab table and the card do this sum, the quiz asks for it.',
          'Tights with a ball: squeeze behind the ball and it moves on. This works upwards too. Nobody should try to eat or drink upside down.',
          'Ask what the picture leaves out: far fewer loops of the small intestine than in a real body, no lungs, no heart, no bones. The food is drawn too large. Most fat first goes into fine lymph tubes in the villi and reaches the blood later.',
        ],
        after: [
          'Students correct their own first drawing in another colour.',
          'Put the string into a shoe box. Why does the small intestine have to be folded?',
          'Ask why a person with diarrhoea has to drink, and let students explain it with the glasses.',
        ],
        answers: [
          'Prediction and lab, a usual body: mouth 1 min, food pipe 6 s, stomach 3 h, small intestine 5 h, large intestine 20 h. The food stays longest in the large intestine. Most water goes back in the small intestine: 30 glasses a day, against 5.5 in the large intestine. The small intestine also takes in 95 of 100 parts of the nutrients.',
          'Quick body: stomach 2 h, small intestine 2 h, large intestine 10 h, together 14 h. Slow body: 5 h, 6 h and 59 h, together 70 h. The usual body needs 28 h. The bodies differ most in the large intestine: 10 h to 59 h.',
          'Try this 1: no. The liver makes bile, the gallbladder stores it, the pancreas makes another juice. All of it arrives in the first part of the small intestine.',
          'Try this 2: yes, in the same 6 seconds. The arrows show the wall closing behind the bite. Muscles push the food.',
          'Try this 3: water in the tube after the mouth 14 glasses, after the food pipe 14, after the stomach 22, after the small intestine 6, after the large intestine 0.5. The body adds 6 glasses of spit, 8 of stomach juice and 14 of bile and other juices, so 36 glasses go through in all. 30 go back in the small intestine, 5.5 in the large one, half a glass goes out with the stool.',
          'The ranges are normal values for healthy grown-ups, measured with a swallowed capsule. The “usual” times and the glasses are round numbers. Do not use them to judge anybody’s health.',
        ],
        listen: '“The stomach takes the good parts out of the food.” Ask for the row “stomach” in the table: almost nothing goes into the blood there. Then ask what the stomach is good for.',
        oneDevice: 'Show the simulation on the projector. Eight students get cards with the names of the organs and stand up when “their” organ lights up; the three helpers stand beside the line. The others fill in the table. In “Name the organs” number the eight name buttons on the board; the class shows its answer with 1 to 8 fingers.',
      },
      id: {
        goal: 'Siswa dapat menyebutkan organ saluran pencernaan dalam urutan yang benar, membedakannya dari tiga organ pembantu, dan menunjukkan dengan angka dari simulasi di mana makanan paling lama tinggal dan di mana sari makanan masuk ke darah.',
        time: 'Satu jam pelajaran, 35 menit: 5 menit menebak, 5 menit melihat pertama kali, 15 menit lab, 10 menit diskusi. “Sebutkan nama organ” cocok untuk awal pelajaran berikutnya (5 menit).',
        before: [
          'Minta siswa menggambar jalan sepotong biskuit di dalam gambar garis tubuh yang kosong. Simpan gambarnya.',
          'Kalau bisa, bawa tali sepanjang 4 m (usus halus orang dewasa) dan stoking bekas berisi bola tenis (kerongkongan).',
          'Bicarakan kata seperti anus dan tinja dengan biasa saja. Semua orang memilikinya.',
        ],
        during: [
          'Minta siswa menceritakan apa yang terlihat di gambar yang diperbesar sebelum membaca teks di bawahnya.',
          'Makanan berhenti setelah tiap organ. Itulah saatnya menekan Catat dan membaca gelas air.',
          'Gambar menunjukkan waktu sejak suapan. Lama di satu organ adalah selisih dua bacaan. Tabel lab dan kartu sudah menghitungnya, kuis menanyakannya.',
          'Stoking dengan bola: pencet di belakang bola, dan bola bergerak maju. Ke atas pun bisa. Jangan ada yang mencoba makan atau minum dengan tubuh terbalik.',
          'Tanyakan apa yang tidak ada di gambar: lekukan usus halus jauh lebih sedikit daripada di tubuh sungguhan, tidak ada paru-paru, jantung, dan tulang. Makanan digambar terlalu besar. Sebagian besar lemak masuk dulu ke pembuluh getah bening yang halus di jonjot usus, baru kemudian sampai ke darah.',
        ],
        after: [
          'Siswa memperbaiki gambar pertamanya dengan warna lain.',
          'Masukkan tali ke dalam kotak sepatu. Mengapa usus halus harus berlipat-lipat?',
          'Tanyakan mengapa orang yang diare harus minum, dan minta siswa menjelaskannya dengan gelas air di simulasi.',
        ],
        answers: [
          'Prediksi dan lab, tubuh yang biasa: mulut 1 menit, kerongkongan 6 detik, lambung 3 jam, usus halus 5 jam, usus besar 20 jam. Makanan paling lama tinggal di usus besar. Air paling banyak kembali di usus halus: 30 gelas sehari, sedangkan di usus besar 5,5 gelas. Usus halus juga menyerap 95 dari 100 bagian sari makanan.',
          'Tubuh yang cepat: lambung 2 jam, usus halus 2 jam, usus besar 10 jam, total 14 jam. Tubuh yang lambat: 5 jam, 6 jam, dan 59 jam, total 70 jam. Tubuh yang biasa memerlukan 28 jam. Ketiga tubuh paling berbeda di usus besar: 10 jam sampai 59 jam.',
          'Coba ini 1: tidak. Hati membuat empedu, kantong empedu menyimpannya, pankreas membuat getah lain. Semuanya sampai di bagian pertama usus halus.',
          'Coba ini 2: ya, dalam 6 detik juga. Panah menunjukkan dinding yang menyempit di belakang makanan. Otot mendorong makanan.',
          'Coba ini 3: air di saluran setelah mulut 14 gelas, setelah kerongkongan 14, setelah lambung 22, setelah usus halus 6, setelah usus besar 0,5. Tubuh menambahkan 6 gelas air liur, 8 gelas getah lambung, dan 14 gelas empedu dan getah lain, jadi total 36 gelas lewat. 30 gelas kembali di usus halus, 5,5 gelas di usus besar, setengah gelas keluar bersama tinja.',
          'Rentang waktunya adalah nilai normal untuk orang dewasa yang sehat, diukur dengan kapsul yang ditelan. Waktu “biasa” dan jumlah gelas adalah angka yang dibulatkan. Jangan memakainya untuk menilai kesehatan seseorang.',
        ],
        listen: '“Lambung mengambil bagian yang baik dari makanan.” Minta siswa melihat baris “lambung” di tabel: hampir tidak ada yang masuk ke darah di sana. Lalu tanyakan apa gunanya lambung.',
        oneDevice: 'Tampilkan simulasi dengan proyektor. Delapan siswa mendapat kartu nama organ dan berdiri saat organ “mereka” menyala; tiga organ pembantu berdiri di samping barisan. Siswa lain mengisi tabel. Dalam “Sebutkan nama organ”, beri nomor pada delapan tombol nama di papan tulis; kelas menunjukkan jawabannya dengan 1 sampai 8 jari.',
      },
    },
  },
};
