// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Measure how the speed depends on the height that was lost, and explain it with energy.',
      'Show that mass and the shape of the ramp do not change the speed when there is no friction.',
      'Work out from the turning point how much energy friction has turned into thermal energy.',
    ],
    id: [
      'Mengukur bagaimana kelajuan bergantung pada ketinggian yang hilang, lalu menjelaskannya dengan energi.',
      'Menunjukkan bahwa massa dan bentuk lintasan tidak mengubah kelajuan jika tidak ada gesekan.',
      'Menghitung dari titik balik berapa energi yang diubah gesekan menjadi energi termal.',
    ],
  },
  tryThis: {
    en: [
      'On Earth without friction, find the start height that gives exactly 10.0 m/s at the bottom.',
      'Go to the Moon and start at 10 m. How fast is the skater at the bottom, and how high does the skater get on the other side?',
      'Set friction to 0.1 and start at 10 m. On which ramp does the skater get higher on the right: with both sides steep, or with a gentle right side? Why?',
    ],
    id: [
      'Di Bumi tanpa gesekan, cari ketinggian awal yang memberi tepat 10,0 m/s di dasar.',
      'Pergi ke Bulan dan mulai dari 10 m. Seberapa cepat pemain di dasar, dan setinggi apa ia naik di sisi lain?',
      'Atur gesekan ke 0,1 dan mulai dari 10 m. Pada lintasan mana pemain naik lebih tinggi di sisi kanan: kedua sisi curam, atau sisi kanan landai? Mengapa?',
    ],
  },

  learn: {
    background: {
      en: [
        'Energy is the ability to do work, measured in joules (J). A cart high on a track stores gravitational potential energy, PE = m·g·h, where m is its mass in kg, g = 9.8 m/s² and h its height in metres above the ground. A 40 kg cart at 8 m stores 40 × 9.8 × 8 ≈ 3136 J. A moving cart has kinetic energy, KE = ½·m·v²; the same cart at 10 m/s has ½ × 40 × 100 = 2000 J.',
        'As the cart rolls downhill, gravity does work on it and potential energy turns into kinetic energy; uphill, the reverse happens. Without friction the total mechanical energy PE + KE stays exactly constant, so the cart is fastest at the lowest point and can climb back up to exactly its release height h₀, never higher. That gives a simple way to predict speed: at any height h, ½·m·v² = m·g·(h₀ − h), so v = √(2·g·(h₀ − h)). Notice that the mass cancels: a heavy cart and a light cart reach the same speed.',
        'Real ramps have friction. Friction does work against the motion, W = f·d, and that work does not disappear: it becomes thermal energy in the wheels and the ramp. With friction the skater turns a little lower each time and finally comes to rest, with all the energy of motion and height turned into thermal energy. If you know the height of the turning point, you know how much has gone: m·g·(h₀ − h).',
        'In the sim the ramp is a smooth curve. The computer moves the skater with forces only: the part of gravity along the ramp, and a friction force μ times the push of the ramp. This push is larger than the weight component when the skater moves fast through the curve. The energies are worked out afterwards from height, speed and friction, and their sum stays constant to within a tenth of a percent. The skater is treated as a point, so the wheels do not store energy by turning.',
      ],
      id: [
        'Energi adalah kemampuan melakukan usaha, diukur dalam joule (J). Kereta yang berada tinggi di lintasan menyimpan energi potensial gravitasi, EP = m·g·h, dengan m massanya dalam kg, g = 9,8 m/s² dan h ketinggiannya dalam meter di atas tanah. Kereta 40 kg pada 8 m menyimpan 40 × 9,8 × 8 ≈ 3136 J. Kereta yang bergerak mempunyai energi kinetik, EK = ½·m·v²; kereta yang sama pada 10 m/s mempunyai ½ × 40 × 100 = 2000 J.',
        'Saat kereta meluncur turun, gravitasi melakukan usaha padanya dan energi potensial berubah menjadi energi kinetik; saat naik, terjadi sebaliknya. Tanpa gesekan energi mekanik total EP + EK tetap sama persis, sehingga kereta paling cepat di titik terendah dan bisa naik kembali tepat ke ketinggian pelepasan h₀, tidak pernah lebih tinggi. Ini memberi cara sederhana memprediksi kelajuan: pada ketinggian h, ½·m·v² = m·g·(h₀ − h), sehingga v = √(2·g·(h₀ − h)). Perhatikan bahwa massanya saling meniadakan: kereta berat dan ringan mencapai kelajuan yang sama.',
        'Lintasan sungguhan mempunyai gesekan. Gesekan melakukan usaha melawan gerak, W = f·d, dan usaha itu tidak hilang: ia menjadi energi termal pada roda dan lintasan. Dengan gesekan pemain berbalik sedikit lebih rendah tiap kali dan akhirnya berhenti, dengan seluruh energi kinetik dan potensialnya berubah menjadi energi termal. Jika kamu tahu ketinggian titik baliknya, kamu tahu berapa yang sudah hilang: m·g·(h₀ − h).',
        'Di simulasi, lintasan adalah kurva mulus. Komputer menggerakkan pemain hanya dengan gaya: komponen gravitasi searah lintasan, dan gaya gesekan sebesar μ kali gaya dorong lintasan. Gaya dorong ini lebih besar daripada komponen berat ketika pemain melaju cepat di tikungan. Energinya baru dihitung kemudian dari ketinggian, kelajuan, dan gesekan, dan jumlahnya tetap dengan selisih kurang dari sepersepuluh persen. Pemain dianggap sebagai titik, jadi roda tidak menyimpan energi karena berputar.',
      ],
    },
    figure: {
      caption: {
        en: 'A cart released from height h₀ on a frictionless track. At the top the energy is all potential (PE = m·g·h₀); at the bottom it is all kinetic (KE = ½·m·v²); on the far hump it is shared. The total bar is the same everywhere. With friction, part of the total becomes heat and the cart cannot reach h₀ again.',
        id: 'Kereta dilepaskan dari ketinggian h₀ di lintasan tanpa gesekan. Di puncak semua energinya potensial (EP = m·g·h₀); di dasar semuanya kinetik (EK = ½·m·v²); di bukit seberang energinya terbagi. Batang total sama di mana-mana. Dengan gesekan, sebagian total menjadi kalor dan kereta tidak dapat mencapai h₀ lagi.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const bars = (x, pe, ke) => `
  <rect x="${x}" y="${150 - pe}" width="12" height="${pe}" fill="#34d399"/>
  <rect x="${x + 14}" y="${150 - ke}" width="12" height="${ke}" fill="#38bdf8"/>
  <rect x="${x + 28}" y="90" width="12" height="60" fill="#a78bfa"/>`;
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Energy of a cart at three points on a track', 'Energi kereta di tiga titik pada lintasan')}">
  <style>text{font:9px system-ui,sans-serif;fill:currentColor}.t{font:10px system-ui,sans-serif;fill:currentColor}</style>
  <line x1="10" y1="200" x2="350" y2="200" stroke="currentColor" stroke-width="1.5"/>
  <path d="M20 40 C 80 40, 90 190, 150 190 S 230 110, 260 110 S 330 190, 350 100" fill="none" stroke="#94a3b8" stroke-width="4"/>
  <line x1="20" y1="40" x2="350" y2="40" stroke="#34d399" stroke-dasharray="4 3"/>
  <text x="300" y="36" fill="#34d399">h₀</text>
  <rect x="12" y="26" width="16" height="10" rx="2" fill="#3b82f6"/>
  <rect x="142" y="176" width="16" height="10" rx="2" fill="#3b82f6"/>
  <rect x="252" y="96" width="16" height="10" rx="2" fill="#3b82f6"/>
  <line x1="150" y1="200" x2="150" y2="190" stroke="currentColor" opacity=".5"/>
  <line x1="260" y1="200" x2="260" y2="110" stroke="currentColor" opacity=".5" stroke-dasharray="2 2"/>
  <text x="264" y="160">h</text>
  ${bars(30, 60, 0)}
  <text x="30" y="162">PE</text><text x="44" y="162">KE</text><text x="58" y="162">${L('tot', 'tot')}</text>
  <text x="30" y="68" class="t">${L('top: all PE', 'puncak: semua EP')}</text>
  ${bars(96, 0, 60)}
  <text x="96" y="162">PE</text><text x="110" y="162">KE</text><text x="124" y="162">${L('tot', 'tot')}</text>
  <text x="90" y="80" class="t">${L('bottom: all KE', 'dasar: semua EK')}</text>
  <text x="90" y="92" class="t">v = √(2·g·h₀)</text>
  ${bars(290, 36, 24)}
  <text x="290" y="162">PE</text><text x="304" y="162">KE</text><text x="318" y="162">${L('tot', 'tot')}</text>
  <text x="270" y="80" class="t">${L('hump: PE + KE', 'bukit: EP + EK')}</text>
  <text x="10" y="222" class="t">PE = m·g·h    KE = ½·m·v²    PE + KE (+ ${L('heat', 'kalor')}) = m·g·h₀</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Gravitational potential energy: PE = m·g·h (joules), zero at ground level.',
        'Kinetic energy: KE = ½·m·v²; doubling the speed quadruples the kinetic energy.',
        'Without friction, PE + KE is constant, so the cart is fastest at the lowest point and can climb back only to its release height.',
        'Speed at height h: v = √(2·g·(h₀ − h)); it does not depend on the mass.',
        'Friction does work f·d that becomes heat; PE + KE + heat is still constant, but the cart loses height every swing.',
        'Work is energy transferred: W = F·d, also measured in joules.',
      ],
      id: [
        'Energi potensial gravitasi: EP = m·g·h (joule), nol di permukaan tanah.',
        'Energi kinetik: EK = ½·m·v²; menggandakan kelajuan melipatempatkan energi kinetik.',
        'Tanpa gesekan, EP + EK tetap, sehingga kereta paling cepat di titik terendah dan hanya bisa naik kembali sampai ketinggian pelepasannya.',
        'Kelajuan pada ketinggian h: v = √(2·g·(h₀ − h)); tidak bergantung pada massa.',
        'Gesekan melakukan usaha f·d yang menjadi kalor; EP + EK + kalor tetap, tetapi kereta kehilangan ketinggian tiap ayunan.',
        'Usaha adalah energi yang dipindahkan: W = F·d, juga diukur dalam joule.',
      ],
    },
    vocabulary: {
      en: [
        ['Energy', 'The capacity to do work, measured in joules (J). 1 J = 1 N·m.'],
        ['Potential energy (PE)', 'Energy stored because of position; for gravity PE = m·g·h.'],
        ['Kinetic energy (KE)', 'Energy of motion, KE = ½·m·v².'],
        ['Work (W)', 'Energy transferred when a force moves something: W = F·d.'],
        ['Conservation of energy', 'Energy cannot be created or destroyed, only transferred or changed in form; the total stays the same.'],
        ['Thermal energy (heat)', 'The energy of random particle motion; friction turns mechanical energy into it.'],
      ],
      id: [
        ['Energi', 'Kemampuan melakukan usaha, diukur dalam joule (J). 1 J = 1 N·m.'],
        ['Energi potensial (EP)', 'Energi yang tersimpan karena posisi; untuk gravitasi EP = m·g·h.'],
        ['Energi kinetik (EK)', 'Energi gerak, EK = ½·m·v².'],
        ['Usaha (W)', 'Energi yang dipindahkan ketika gaya menggerakkan sesuatu: W = F·d.'],
        ['Kekekalan energi', 'Energi tidak dapat diciptakan atau dimusnahkan, hanya dipindahkan atau diubah bentuknya; totalnya tetap.'],
        ['Energi termal (kalor)', 'Energi gerak acak partikel; gesekan mengubah energi mekanik menjadi energi ini.'],
      ],
    },
    misconceptions: {
      en: [
        ['A heavier cart goes faster down the same track.', 'Without friction both reach the same speed: the mass cancels in v = √(2·g·(h₀ − h)). The heavier cart has more energy, but needs more energy to reach the same speed.'],
        ['Energy is "used up" when the cart stops because of friction.', 'The energy is not gone; it has become heat in the track and wheels. The energy bar in the sim shows how much.'],
        ['The cart can get over a hump as long as it is moving fast at the bottom.', 'It can only reach a hump lower than its release height (without friction). Speed at the bottom is fixed by h₀, and so is the maximum height it can regain.'],
        ['Doubling the release height doubles the top speed.', 'KE doubles, but v² doubles, so v grows by only √2 ≈ 1.41 times.'],
      ],
      id: [
        ['Kereta yang lebih berat meluncur lebih cepat di lintasan yang sama.', 'Tanpa gesekan keduanya mencapai kelajuan yang sama: massa saling meniadakan dalam v = √(2·g·(h₀ − h)). Kereta berat mempunyai energi lebih besar, tetapi juga butuh energi lebih besar untuk kelajuan yang sama.'],
        ['Energi "habis" ketika kereta berhenti karena gesekan.', 'Energinya tidak hilang; ia menjadi kalor di lintasan dan roda. Batang energi di simulasi menunjukkan berapa banyak.'],
        ['Kereta bisa melewati bukit asalkan cukup cepat di dasar.', 'Kereta hanya bisa mencapai bukit yang lebih rendah dari ketinggian pelepasannya (tanpa gesekan). Kelajuan di dasar ditentukan oleh h₀, begitu pula ketinggian maksimum yang bisa dicapai kembali.'],
        ['Menggandakan ketinggian pelepasan menggandakan kelajuan maksimum.', 'EK menjadi dua kali, tetapi yang dua kali adalah v², sehingga v hanya bertambah √2 ≈ 1,41 kali.'],
      ],
    },
    realWorld: {
      en: [
        'Real roller coasters are pulled up only the first hill; every later hill must be lower, because friction keeps turning energy into heat.',
        'Hydroelectric dams store water high up (PE) and let it fall through turbines to make electricity (KE → electrical).',
        'A pendulum clock and a child on a swing trade PE and KE back and forth, slowly losing energy to air resistance.',
        'Brake discs glow red on a mountain descent: the car\'s potential energy has become heat.',
        'Skate-park bowls are built so riders can pump back lost energy; without pumping each run is a little lower.',
      ],
      id: [
        'Roller coaster sungguhan hanya ditarik naik di bukit pertama; setiap bukit berikutnya harus lebih rendah, karena gesekan terus mengubah energi menjadi kalor.',
        'PLTA menyimpan air di tempat tinggi (EP) dan membiarkannya jatuh melalui turbin untuk menghasilkan listrik (EK → listrik).',
        'Jam bandul dan anak di ayunan menukar EP dan EK bolak-balik, perlahan kehilangan energi karena hambatan udara.',
        'Cakram rem membara merah saat turun gunung: energi potensial mobil telah menjadi kalor.',
        'Mangkuk skate park dibuat agar pemain bisa memompa kembali energi yang hilang; tanpa memompa, tiap luncuran sedikit lebih rendah.',
      ],
    },
    questions: {
      en: [
        { q: 'A 40 kg cart is released from 8 m on a frictionless track. What is its speed at a point 2 m above the ground?', a: 'v = √(2·g·(h₀ − h)) = √(2 × 9.8 × 6) = √117.6 ≈ 10.8 m/s. Check: PE lost = 40 × 9.8 × 6 = 2352 J = ½ × 40 × 10.8².' },
        { q: 'The same cart has 3136 J at the top. At one point of the track it has PE = 1200 J and KE = 1500 J. How much heat has friction produced?', a: 'Heat = 3136 − 1200 − 1500 = 436 J.' },
        { q: 'A 20 kg cart and an 80 kg cart are released from the same height with μ = 0. Which is faster at the bottom?', a: 'Neither: both have v = √(2·g·h₀). The 80 kg cart has four times the energy but also four times the mass.' },
        { q: 'With friction on, can the cart ever reach a point higher than where it was released? Explain with the energy bars.', a: 'No. Some of m·g·h₀ has already become heat, so the PE available is less than m·g·h₀, which means h < h₀.' },
      ],
      id: [
        { q: 'Kereta 40 kg dilepaskan dari 8 m di lintasan tanpa gesekan. Berapa kelajuannya di titik 2 m di atas tanah?', a: 'v = √(2·g·(h₀ − h)) = √(2 × 9,8 × 6) = √117,6 ≈ 10,8 m/s. Periksa: EP yang hilang = 40 × 9,8 × 6 = 2352 J = ½ × 40 × 10,8².' },
        { q: 'Kereta yang sama mempunyai 3136 J di puncak. Di satu titik lintasan EP = 1200 J dan EK = 1500 J. Berapa kalor yang dihasilkan gesekan?', a: 'Kalor = 3136 − 1200 − 1500 = 436 J.' },
        { q: 'Kereta 20 kg dan 80 kg dilepaskan dari ketinggian sama dengan μ = 0. Mana yang lebih cepat di dasar?', a: 'Tidak ada: keduanya v = √(2·g·h₀). Kereta 80 kg energinya empat kali lebih besar tetapi massanya juga empat kali.' },
        { q: 'Dengan gesekan menyala, bisakah kereta mencapai titik yang lebih tinggi dari tempat pelepasannya? Jelaskan dengan batang energi.', a: 'Tidak. Sebagian m·g·h₀ sudah menjadi kalor, sehingga EP yang tersedia kurang dari m·g·h₀, artinya h < h₀.' },
      ],
    },
    quiz: {
      en: [
        { q: 'On Earth without friction, a start at 5 m gives 9.9 m/s at the bottom. Which start height gives twice that speed? Measure 2.5 m and 10 m first and look for the pattern.', options: [
          { text: '10 m', why: 'Measure it: 10 m gives only 14.0 m/s.' },
          { text: '20 m', why: 'Yes. From 2.5 m to 10 m the speed doubles too. Four times the height gives twice the speed.', right: true },
          { text: '7.1 m', why: 'A little more height cannot double the speed.' },
        ] },
        { q: 'Two skaters of 30 kg and 60 kg start at the same height. There is no friction. What is true at the bottom?', options: [
          { text: 'The heavier one is faster.', why: 'It has more energy, but it also needs more energy for the same speed.' },
          { text: 'They have the same speed and the same energy of motion.', why: 'The speed is the same, but ½·m·v² is not.' },
          { text: 'They have the same speed, but the heavier one has twice the energy of motion.', why: 'Yes. It also had twice the energy at the top.', right: true },
        ] },
        { q: 'You pull a pendulum aside until it is 20 cm above its lowest point and let go. In the middle, the string catches on a nail, so the other side of the swing is much steeper. How high does the pendulum rise there, almost without friction?', options: [
          { text: 'Lower than 20 cm, because the path is shorter.', why: 'The path does not count, only the height.' },
          { text: 'About 20 cm.', why: 'Yes. It is like the two shapes of the ramp: the same energy brings it to the same height.', right: true },
          { text: 'Higher than 20 cm, because the curve is steeper.', why: 'That would need energy from nowhere.' },
        ] },
      ],
      id: [
        { q: 'Di Bumi tanpa gesekan, awal dari 5 m memberi 9,9 m/s di dasar. Ketinggian awal berapa yang memberi dua kali kelajuan itu? Ukur dahulu 2,5 m dan 10 m, lalu cari polanya.', options: [
          { text: '10 m', why: 'Ukurlah: 10 m hanya memberi 14,0 m/s.' },
          { text: '20 m', why: 'Benar. Dari 2,5 m ke 10 m kelajuannya juga menjadi dua kali. Ketinggian empat kali memberi kelajuan dua kali.', right: true },
          { text: '7,1 m', why: 'Sedikit tambahan ketinggian tidak bisa menggandakan kelajuan.' },
        ] },
        { q: 'Dua pemain bermassa 30 kg dan 60 kg mulai dari ketinggian yang sama. Tidak ada gesekan. Apa yang benar di dasar?', options: [
          { text: 'Yang lebih berat lebih cepat.', why: 'Energinya lebih besar, tetapi ia juga memerlukan energi lebih besar untuk kelajuan yang sama.' },
          { text: 'Kelajuan dan energi kinetiknya sama.', why: 'Kelajuannya sama, tetapi ½·m·v² tidak.' },
          { text: 'Kelajuannya sama, tetapi yang lebih berat punya energi kinetik dua kali lipat.', why: 'Benar. Di atas energinya juga dua kali lipat.', right: true },
        ] },
        { q: 'Kamu menarik bandul ke samping sampai 20 cm di atas titik terendahnya lalu melepaskannya. Di tengah, talinya tersangkut paku, sehingga ayunan di sisi lain jauh lebih curam. Setinggi apa bandul naik di sana, hampir tanpa gesekan?', options: [
          { text: 'Lebih rendah dari 20 cm, karena lintasannya lebih pendek.', why: 'Yang menentukan bukan lintasannya, melainkan ketinggiannya.' },
          { text: 'Kira-kira 20 cm.', why: 'Benar. Seperti dua bentuk lintasan tadi: energi yang sama membawanya ke ketinggian yang sama.', right: true },
          { text: 'Lebih tinggi dari 20 cm, karena lengkungannya lebih curam.', why: 'Itu memerlukan energi yang muncul begitu saja.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils find that speed depends only on the height lost, and use the turning point to account for the energy that friction takes.',
        time: '45 minutes',
        before: 'Ask who is faster at the bottom of a slide: a small child or an adult. Collect votes and reasons, and do not settle it.',
        during: 'Make sure each group changes one thing at a time. Keep the energy bar hidden until they have worked out one row by hand.',
        after: 'Plot speed squared against start height on the board. The points lie on a straight line with slope 2g. Let pupils derive it from the two energy formulas.',
        answers: [
          'Earth, no friction, gate at 0 m: 7.0, 9.9, 12.5 and 14.0 m/s from 2.5, 5, 8 and 10 m. The skater turns at the start height.',
          'From 10 m with the gate at 5 m: 9.9 m/s, the same as from 5 m to the bottom. Mass and shape change nothing.',
          'Energy for 40 kg from 10 m to the bottom: 3920 J lost in height and 3920 J of motion.',
          'Friction 0.1 from 10 m: 12.2 m/s at the bottom, turn at 5.8 m. That is about 1650 J of thermal energy for 40 kg.',
          'Try this 1: 5.1 m.',
          'Try this 2: 5.7 m/s, and again 10 m. Less gravity means less energy at the top, but also less energy needed to climb.',
          'Try this 3: 5.8 m with steep sides, 5.5 m with a gentle right side. The path there is longer, so friction acts longer.',
        ],
        listen: '“The energy is used up.” Ask what the wheels and the ramp would feel like after a hundred rides.',
        oneDevice: 'Let the class vote before each run. One pupil sets the ramp, one reads the gate, and all fill in the same table on paper.',
      },
      id: {
        goal: 'Siswa menemukan bahwa kelajuan hanya bergantung pada ketinggian yang hilang, dan memakai titik balik untuk menghitung energi yang diambil gesekan.',
        time: '45 menit',
        before: 'Tanyakan siapa yang lebih cepat di dasar perosotan: anak kecil atau orang dewasa. Kumpulkan suara dan alasannya, jangan diputuskan dahulu.',
        during: 'Pastikan tiap kelompok mengubah satu hal setiap kali. Biarkan batang energi tersembunyi sampai mereka menghitung satu baris dengan tangan.',
        after: 'Gambarkan kuadrat kelajuan terhadap ketinggian awal di papan. Titik-titiknya terletak pada garis lurus dengan kemiringan 2g. Minta siswa menurunkannya dari kedua rumus energi.',
        answers: [
          'Bumi, tanpa gesekan, gerbang di 0 m: 7,0; 9,9; 12,5; dan 14,0 m/s dari 2,5; 5; 8; dan 10 m. Pemain berbalik di ketinggian awal.',
          'Dari 10 m dengan gerbang di 5 m: 9,9 m/s, sama seperti dari 5 m ke dasar. Massa dan bentuk lintasan tidak mengubah apa pun.',
          'Energi untuk 40 kg dari 10 m ke dasar: energi potensial berkurang 3920 J dan energi kinetik 3920 J.',
          'Gesekan 0,1 dari 10 m: 12,2 m/s di dasar, berbalik pada 5,8 m. Itu sekitar 1650 J energi termal untuk 40 kg.',
          'Coba ini 1: 5,1 m.',
          'Coba ini 2: 5,7 m/s, dan kembali 10 m. Gravitasi lebih kecil berarti energi di atas lebih kecil, tetapi energi untuk naik juga lebih kecil.',
          'Coba ini 3: 5,8 m dengan kedua sisi curam, 5,5 m dengan sisi kanan landai. Jalurnya lebih panjang, jadi gesekan bekerja lebih lama.',
        ],
        listen: '“Energinya habis.” Tanyakan bagaimana rasanya roda dan lintasan setelah seratus kali meluncur.',
        oneDevice: 'Minta kelas memberi suara sebelum setiap percobaan. Satu siswa mengatur lintasan, satu membaca gerbang, dan semua mengisi tabel yang sama di kertas.',
      },
    },
  },
};
