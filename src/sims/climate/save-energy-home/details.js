// Long-form text for the sim page aside, kept out of manifest.js.
/** Keeps every number and its unit on one line. */
const keep = (v) => (typeof v === 'string' ? v.replace(/(\d) (?=(?:W|kW|Wh|kWh|VA|kg|h|hours?|jam|°C)(?![A-Za-z]))|(Rp) (?=\d)/g, '$1$2\u00a0')
  : Array.isArray(v) ? v.map(keep) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, keep(x)])) : v);
export default keep({
  objectives: {
    en: [
      'Tell the difference between power (watt) and energy (kilowatt-hour).',
      'Find the energy that a thing uses in a day from its power and the hours it is on.',
      'Compare the things in a home and work out what they cost in 30 days.',
      'Make a plan for a smaller bill and explain it with numbers.',
    ],
    id: [
      'Membedakan daya (watt) dan energi (kilowatt-jam).',
      'Menghitung energi yang dipakai sebuah benda dalam sehari dari daya dan lama pemakaiannya.',
      'Membandingkan benda-benda di rumah dan menghitung biayanya dalam 30 hari.',
      'Membuat rencana untuk memperkecil tagihan dan menjelaskannya dengan angka.',
    ],
  },
  tryThis: {
    en: [
      'Set the time to 02:00 at night. Everybody is asleep. Which things still take power, and how many watts is that together?',
      'Put solar panels on the roof and let the day pass. The panels make 3.5 kWh. How much of it does the house use itself? Look at the graph: why not all of it?',
      'Bring the bill to half of the first bill or less. The rules: the fridge stays on for 24 hours, the family has 5 hours of light and at least 4 hours of air conditioning.',
    ],
    id: [
      'Atur waktu ke pukul 02.00 malam. Semua orang sudah tidur. Benda apa yang masih memakai daya, dan berapa watt semuanya?',
      'Pasang panel surya di atap, lalu jalankan satu hari. Panel menghasilkan 3,5 kWh. Berapa banyak yang dipakai rumah itu sendiri? Lihat grafiknya: mengapa tidak semuanya?',
      'Buat tagihan menjadi setengah tagihan pertama atau kurang. Aturannya: kulkas menyala 24 jam, keluarga itu mendapat 5 jam cahaya lampu dan paling sedikit 4 jam AC.',
    ],
  },

  learn: {
    background: {
      en: [
        'Every electric thing has a power. Power says how fast it uses energy. It is measured in watts (W), and you can read it on a small label on the thing. 1,000 W is 1 kilowatt (kW).',
        'Energy says how much has been used in all. It depends on two things: the power, and how long it is on. Energy = power × time. On the electricity bill it is counted in kilowatt-hours (kWh). A thing of 1 kW that is on for 1 hour uses 1 kWh.',
        'It is like a tap. Power is how strongly the water runs. Energy is how much water is in the bucket at the end. A weak stream that runs all day can fill more buckets than a strong stream that runs for a minute.',
        'PLN, the Indonesian power company, asks a price for each kWh. For many homes (class R-1, 1,300 and 2,200 VA) it was Rp 1,444.70 at the end of 2026. Many homes with a smaller connection (450 or 900 VA) pay less for each kWh. The real bill also has a local tax. In 2024 about four fifths of the electricity in Indonesia came from coal, gas and oil. Power stations that burn them send out carbon dioxide (CO₂), a gas that makes the Earth warmer. For each kWh it is about 0.7 kg. So a smaller bill is also good for the climate.',
        'This sim makes some things simpler. The powers are typical, but every home is different, so look at the labels at home. Every day is the same, and the air conditioner runs with its full power all the time.',
      ],
      id: [
        'Setiap benda listrik mempunyai daya. Daya menunjukkan seberapa cepat benda itu memakai energi. Satuannya watt (W), dan kamu dapat membacanya di label kecil pada benda itu. 1.000 W sama dengan 1 kilowatt (kW).',
        'Energi menunjukkan berapa banyak yang sudah dipakai seluruhnya. Besarnya bergantung pada dua hal: daya dan lama menyala. Energi = daya × waktu. Pada tagihan listrik, energi dihitung dalam kilowatt-jam (kWh). Benda berdaya 1 kW yang menyala selama 1 jam memakai 1 kWh.',
        'Bayangkan keran air. Daya itu seperti deras tidaknya air mengalir. Energi itu seperti banyaknya air di dalam ember pada akhirnya. Aliran kecil sepanjang hari dapat mengisi lebih banyak ember daripada aliran deras selama satu menit.',
        'PLN menetapkan harga untuk setiap kWh. Untuk banyak rumah (golongan R-1, 1.300 dan 2.200 VA) harganya Rp 1.444,70 pada akhir tahun 2026. Banyak rumah dengan sambungan lebih kecil (450 atau 900 VA) membayar lebih murah untuk setiap kWh. Tagihan sebenarnya juga berisi pajak daerah. Pada tahun 2024 sekitar empat perlima listrik di Indonesia berasal dari batu bara, gas, dan minyak. Pembangkit yang membakarnya melepaskan karbon dioksida (CO₂), gas yang membuat Bumi lebih panas. Untuk setiap kWh jumlahnya sekitar 0,7 kg. Jadi, tagihan yang lebih kecil juga baik untuk iklim.',
        'Simulasi ini menyederhanakan beberapa hal. Dayanya adalah nilai yang umum, tetapi setiap rumah berbeda, jadi periksalah label benda di rumahmu. Setiap hari dianggap sama, dan AC dianggap selalu bekerja dengan daya penuh.',
      ],
    },
    figure: {
      caption: {
        en: 'The height shows the power, the width shows the time. Each block is 50 W for 1 hour, which is 0.05 kWh. Count the blocks: the iron and the fan use the same energy, 0.3 kWh, although their powers are very different.',
        id: 'Tinggi menunjukkan daya, lebar menunjukkan waktu. Setiap kotak adalah 50 W selama 1 jam, yaitu 0,05 kWh. Hitung kotaknya: setrika dan kipas memakai energi yang sama, 0,3 kWh, meskipun dayanya sangat berbeda.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const u = 42, v = 22, x0 = 63, y0 = 190, f0 = x0 + 2 * u - 10, block = (x, y, c) => `<rect x="${x}" y="${y}" width="${u}" height="${v}" fill="${c}" fill-opacity=".8" stroke="#fff" stroke-width="1.5"/>`;
        const iron = Array.from({ length: 6 }, (_, i) => block(x0, y0 - (i + 1) * v, '#e2643c')).join('');
        const fan = Array.from({ length: 6 }, (_, i) => block(f0 + i * u, y0 - v, '#1f9e8f')).join('');
        return `
<svg viewBox="0 0 400 246" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Iron: a tall narrow column of six blocks, 300 W for 1 hour. Fan: a low wide row of six blocks, 50 W for 6 hours.', 'Setrika: kolom tinggi dan sempit dari enam kotak, 300 W selama 1 jam. Kipas: baris rendah dan lebar dari enam kotak, 50 W selama 6 jam.')}">
  <style>text{font:16.5px system-ui,sans-serif;fill:currentColor}</style>
  <path d="M${x0} 34V${y0}H396" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <path d="M${x0 - 5} ${y0 - 6 * v}H${x0}M${x0 - 5} ${y0 - v}H${x0}" stroke="currentColor" stroke-width="1.5"/>
  <text x="4" y="20" style="font-weight:700">${L('Power', 'Daya')}</text>
  <text x="${x0 - 8}" y="${y0 - 6 * v + 6}" text-anchor="end">300 W</text>
  <text x="${x0 - 8}" y="${y0 - v + 6}" text-anchor="end">50 W</text>
  ${iron}${fan}
  <text x="${x0 + u + 10}" y="70" style="font-weight:700">${L('Iron', 'Setrika')}</text>
  <text x="${x0 + u + 10}" y="92">300 W × 1 ${L('hour', 'jam')} = ${L('0.3', '0,3')} kWh</text>
  <text x="${f0}" y="${y0 - v - 31}" style="font-weight:700">${L('Fan', 'Kipas angin')}</text>
  <text x="${f0}" y="${y0 - v - 9}">50 W × 6 ${L('hours', 'jam')} = ${L('0.3', '0,3')} kWh</text>
  <text x="${x0 + u / 2}" y="${y0 + 20}" text-anchor="middle">1 ${L('h', 'jam')}</text>
  <text x="${f0 + 3 * u}" y="${y0 + 20}" text-anchor="middle">6 ${L('h', 'jam')}</text>
  <text x="396" y="${y0 + 46}" text-anchor="end" style="font-weight:700">${L('Time', 'Waktu')} →</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Power (watt) says how fast a thing uses energy. Energy (kilowatt-hour) says how much it has used.',
        'Energy = power × time. The bill counts energy, not power.',
        'A thing with little power can use a lot of energy when it is on for a long time.',
        'There are three ways to save: use a thing for a shorter time, choose one with less power for the same work, or switch off what nobody needs.',
        'Saving electricity saves money and lowers the CO₂ from power stations.',
      ],
      id: [
        'Daya (watt) menunjukkan seberapa cepat sebuah benda memakai energi. Energi (kilowatt-jam) menunjukkan berapa banyak yang sudah dipakai.',
        'Energi = daya × waktu. Yang dihitung pada tagihan adalah energi, bukan daya.',
        'Benda dengan daya kecil dapat memakai banyak energi jika menyala lama.',
        'Ada tiga cara menghemat: memakai benda lebih singkat, memilih benda yang dayanya lebih kecil untuk pekerjaan yang sama, atau mematikan yang tidak diperlukan.',
        'Menghemat listrik menghemat uang dan mengurangi CO₂ dari pembangkit listrik.',
      ],
    },
    vocabulary: {
      en: [
        ['Power', 'How fast energy is used at one moment. Unit: watt (W). 1,000 W = 1 kilowatt (kW).'],
        ['Energy', 'How much has been used in all. On the bill the unit is the kilowatt-hour (kWh).'],
        ['Kilowatt-hour (kWh)', 'The energy that 1 kilowatt uses in 1 hour.'],
        ['Standby', 'A thing looks switched off but waits for the remote control. It still takes a little power.'],
        ['LED bulb', 'A lamp that gives the same light as an old bulb with much less power.'],
        ['Solar panel', 'A plate that turns sunlight into electricity.'],
        ['PLN', 'The state power company of Indonesia. It delivers the electricity and sends the bill.'],
        ['VA (volt-ampere)', 'It says how large the connection of a house is, for example 1,300 VA. If too many things run at the same time, the main switch turns off and the lights go out.'],
      ],
      id: [
        ['Daya', 'Seberapa cepat energi dipakai pada suatu saat. Satuannya watt (W). 1.000 W = 1 kilowatt (kW).'],
        ['Energi', 'Berapa banyak yang sudah dipakai seluruhnya. Pada tagihan listrik, satuannya kilowatt-jam (kWh).'],
        ['Kilowatt-jam (kWh)', 'Energi yang dipakai oleh 1 kilowatt selama 1 jam.'],
        ['Siaga (standby)', 'Benda tampak mati, tetapi menunggu remote. Benda itu masih memakai sedikit daya.'],
        ['Lampu LED', 'Lampu yang memberi cahaya sama dengan bohlam lama, tetapi dayanya jauh lebih kecil.'],
        ['Panel surya', 'Lempeng yang mengubah cahaya matahari menjadi listrik.'],
        ['PLN', 'Perusahaan Listrik Negara. PLN menyalurkan listrik dan membuat tagihannya.'],
        ['VA (volt-ampere)', 'Menunjukkan besar sambungan listrik rumah, misalnya 1.300 VA. Jika terlalu banyak benda menyala bersamaan, sakelar utama (MCB) akan turun dan listrik padam.'],
      ],
    },
    misconceptions: {
      en: [
        ['“The TV used 80 watts yesterday.”', 'Watt is power: how fast, at one moment. What the TV used in a day is energy, in kWh.'],
        ['“Watt means watt per hour.”', '80 W already says how fast. To get the energy you multiply by the hours: 80 W × 5 h = 400 Wh = 0.4 kWh.'],
        ['“When the red light of the TV is on, it uses nothing.”', 'On standby it still takes a few watts, for many hours each day. Only a pulled plug or an open switch means zero.'],
        ['“With solar panels electricity costs nothing.”', 'Panels make no power at night. Without a battery, the house needs PLN when it is dark.'],
      ],
      id: [
        ['“Kemarin TV memakai 80 watt.”', 'Watt adalah daya: seberapa cepat, pada suatu saat. Yang dipakai TV dalam sehari adalah energi, dalam kWh.'],
        ['“Watt artinya watt per jam.”', '80 W sudah menunjukkan seberapa cepat. Untuk mendapat energinya, kalikan dengan lama jamnya: 80 W × 5 jam = 400 Wh = 0,4 kWh.'],
        ['“Kalau lampu merah TV menyala, TV tidak memakai listrik.”', 'Saat siaga, TV masih memakai beberapa watt, selama berjam-jam setiap hari. Dayanya baru nol jika stekernya dicabut atau sakelarnya dimatikan.'],
        ['“Dengan panel surya, listrik menjadi gratis.”', 'Panel tidak menghasilkan listrik pada malam hari. Tanpa baterai, rumah tetap memerlukan PLN saat gelap.'],
      ],
    },
    realWorld: {
      en: [
        'Air conditioners, fridges, fans, rice cookers and LED bulbs in Indonesian shops carry a label with stars. More stars mean less electricity for the same work.',
        'In an office in Singapore the air conditioning was set to 26.5 °C instead of 24 °C, and fans helped. It used about a third less energy, and fewer people said that they were too cold.',
        'In a test in the USA all 14 cable TV boxes took more than 13 W on standby, day and night.',
        'Under a rule from 2024, the power that new roof panels send into the PLN grid is no longer taken off the bill. So it is best to use the sun while it shines, for example for washing or for the water pump.',
      ],
      id: [
        'AC, kulkas, kipas angin, penanak nasi, dan lampu LED di toko di Indonesia memakai label bintang. Makin banyak bintangnya, makin sedikit listrik untuk pekerjaan yang sama.',
        'Di sebuah kantor di Singapura, AC diatur pada 26,5 °C, bukan 24 °C, dan dibantu kipas angin. Energinya berkurang sekitar sepertiga, dan lebih sedikit orang yang merasa kedinginan.',
        'Dalam sebuah pengukuran di Amerika Serikat, ke-14 kotak TV kabel memakai lebih dari 13 W saat siaga, siang dan malam.',
        'Menurut aturan tahun 2024, listrik dari panel atap baru yang mengalir ke jaringan PLN tidak lagi mengurangi tagihan. Jadi, sebaiknya listrik matahari dipakai saat matahari bersinar, misalnya untuk mencuci atau menyalakan pompa air.',
      ],
    },
    questions: {
      en: [
        { q: 'A water pump of 250 W runs for 2 hours a day. How much energy is that in a day, and in 30 days?', a: '0.25 kW × 2 h = 0.5 kWh a day. In 30 days: 15 kWh. At Rp 1,444.70 for each kWh that is about Rp 21,700.' },
        { q: 'Why is a brighter lamp with fewer watts possible?', a: 'An old bulb turns most of the energy into heat and only a little into light. An LED turns much more of it into light, so it needs fewer watts for the same brightness.' },
        { q: 'Switching off the fridge would also lower the bill. Why is that not a good plan?', a: 'The food would go bad. Throwing food away costs money and is bad for health. A good plan saves where nothing important is lost.' },
      ],
      id: [
        { q: 'Pompa air 250 W menyala 2 jam sehari. Berapa energinya dalam sehari, dan dalam 30 hari?', a: '0,25 kW × 2 jam = 0,5 kWh sehari. Dalam 30 hari: 15 kWh. Dengan harga Rp 1.444,70 per kWh, biayanya sekitar Rp 21.700.' },
        { q: 'Mengapa lampu dengan watt lebih kecil bisa sama terang atau lebih terang?', a: 'Bohlam lama mengubah sebagian besar energi menjadi panas dan hanya sedikit menjadi cahaya. LED mengubah jauh lebih banyak menjadi cahaya, jadi wattnya lebih kecil untuk terang yang sama.' },
        { q: 'Mematikan kulkas juga memperkecil tagihan. Mengapa itu bukan rencana yang baik?', a: 'Makanan akan basi. Membuang makanan merugikan dan makanan basi tidak sehat. Rencana yang baik menghemat tanpa mengorbankan hal yang penting.' },
      ],
    },
    quiz: {
      en: [
        { q: 'In the sim, choose the television, set it to 6 hours a day and let the day pass. How much energy does it use in that day?', options: [
          { text: '80 W', why: 'That is its power. It says how fast energy is used, not how much in a day.' },
          { text: '0.32 kWh', why: 'That is the energy for 4 hours. Set 6 hours and look again.' },
          { text: '0.48 kWh', why: '80 W is 0.08 kW, and 0.08 kW × 6 hours = 0.48 kWh.', right: true },
          { text: '480 kWh', why: '80 × 6 = 480 watt-hours. Divide by 1,000 to get kilowatt-hours.' },
        ] },
        { q: 'A rice cooker cooks for half an hour with 400 W. After that it keeps the rice warm for 10 hours with 50 W. Which part uses more energy?', options: [
          { text: 'Keeping the rice warm.', why: '0.05 kW × 10 h = 0.5 kWh. Cooking uses 0.4 kW × 0.5 h = 0.2 kWh.', right: true },
          { text: 'Cooking, because 400 W is more than 50 W.', why: 'You compared only the power. The time counts too.' },
          { text: 'Both use the same.', why: 'Work it out: power × time for each part. They are not equal.' },
        ] },
        { q: 'Rini says: “Our fan has used 50 watts since this morning.” What should she say?', options: [
          { text: 'It is right as it is.', why: 'Watt is power at one moment. “Since this morning” asks for energy.' },
          { text: '“It has used 50 watts per hour.”', why: '50 W already means how fast. “Watt per hour” is not what she means.' },
          { text: '“It has used 50 kilowatt-hours.”', why: 'The unit is right for energy, but a fan would need 1,000 hours for that.' },
          { text: '“Its power is 50 watts. What it has used since this morning is counted in kilowatt-hours.”', why: 'Power in watts, energy in kilowatt-hours. She needs the hours to find the number.', right: true },
        ] },
        { q: 'A family uses its air conditioner only at night. They put solar panels on the roof, without a battery. How much does this help to pay for the air conditioner?', options: [
          { text: 'A lot, because the panels make several kWh a day.', why: 'They do, but by day. At night, when the air conditioner runs, they make nothing.' },
          { text: 'Hardly at all, because the panels work only by day.', why: 'Without a battery the power must be used at the moment when it is made.', right: true },
          { text: 'Not at all, because panels cannot run an air conditioner.', why: 'They can, if there is enough sun at that moment.' },
        ] },
      ],
      id: [
        { q: 'Di simulasi, pilih televisi, atur 6 jam per hari, lalu jalankan satu hari. Berapa energi yang dipakainya dalam sehari itu?', options: [
          { text: '80 W', why: 'Itu dayanya. Daya menunjukkan seberapa cepat energi dipakai, bukan berapa banyak dalam sehari.' },
          { text: '0,32 kWh', why: 'Itu energi untuk 4 jam. Atur 6 jam dan lihat lagi.' },
          { text: '0,48 kWh', why: '80 W sama dengan 0,08 kW, dan 0,08 kW × 6 jam = 0,48 kWh.', right: true },
          { text: '480 kWh', why: '80 × 6 = 480 watt-jam. Bagi dengan 1.000 untuk mendapat kilowatt-jam.' },
        ] },
        { q: 'Penanak nasi memasak selama setengah jam dengan daya 400 W. Sesudah itu, nasi dihangatkan selama 10 jam dengan daya 50 W. Bagian mana yang memakai lebih banyak energi?', options: [
          { text: 'Menghangatkan nasi.', why: '0,05 kW × 10 jam = 0,5 kWh. Memasak memakai 0,4 kW × 0,5 jam = 0,2 kWh.', right: true },
          { text: 'Memasak, karena 400 W lebih besar daripada 50 W.', why: 'Kamu hanya membandingkan dayanya. Lama waktunya juga berpengaruh.' },
          { text: 'Keduanya sama.', why: 'Hitung daya × waktu untuk tiap bagian. Hasilnya tidak sama.' },
        ] },
        { q: 'Rini berkata, “Kipas angin kami sudah memakai 50 watt sejak tadi pagi.” Bagaimana kalimat yang benar?', options: [
          { text: 'Kalimat itu sudah benar.', why: 'Watt adalah daya pada suatu saat. “Sejak tadi pagi” menanyakan energi.' },
          { text: '“Sudah memakai 50 watt per jam.”', why: '50 W sudah berarti seberapa cepat. “Watt per jam” bukan yang ia maksud.' },
          { text: '“Sudah memakai 50 kilowatt-jam.”', why: 'Satuannya benar untuk energi, tetapi untuk itu kipas harus menyala 1.000 jam.' },
          { text: '“Dayanya 50 watt. Energi yang dipakainya sejak tadi pagi dihitung dalam kilowatt-jam.”', why: 'Daya dalam watt, energi dalam kilowatt-jam. Ia perlu tahu berapa jam kipas menyala untuk menemukan angkanya.', right: true },
        ] },
        { q: 'Sebuah keluarga memakai AC hanya pada malam hari. Mereka memasang panel surya di atap, tanpa baterai. Seberapa besar bantuannya untuk biaya AC?', options: [
          { text: 'Besar, karena panel menghasilkan beberapa kWh sehari.', why: 'Benar, tetapi pada siang hari. Pada malam hari, saat AC menyala, panel tidak menghasilkan listrik.' },
          { text: 'Hampir tidak ada, karena panel hanya bekerja pada siang hari.', why: 'Tanpa baterai, listrik harus dipakai pada saat dihasilkan.', right: true },
          { text: 'Tidak ada, karena panel tidak dapat menyalakan AC.', why: 'Sebenarnya bisa, jika matahari cukup terik pada saat itu.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students can explain with numbers why two things with the same power can use very different amounts of energy.',
        time: 'One lesson of 35 minutes: 5 to predict, 20 for the lab, 10 to talk. The tasks under “Try this” fit into a second lesson.',
        before: [
          'Let everyone write down the prediction with a reason before the day runs.',
          'Ask students to copy the watts from the labels of two things at home. Nobody opens a thing or touches a socket.',
          'Show a speedometer and a kilometre counter: how fast, and how far. Power and energy differ in the same way.',
        ],
        during: [
          'Let the day pass once without changing anything. Ask at several moments: “What does the needle say? What does the counter say?”',
          'In step 3 only the hours of the water heater change. Let students guess each value before they set it.',
          'The table is complete with ten rows. The first bill is Rp 467,216 for 30 days.',
        ],
        after: [
          'Collect the sentences “The power is …, the energy is …” and correct the units together.',
          'Compare the plans of the groups. Which plan would a real family accept?',
        ],
        answers: [
          'Prediction and lab, energy in a day: air conditioner 6.40 kWh, light bulbs 1.60, fridge 0.96, water heater 0.80, fan 0.50, television 0.32, standby 0.20. So of the three it is the air conditioner, then the fridge, then the water heater. All together 10.78 kWh.',
          'Water heater for 2, 3 and 4 hours: 1.60, 2.40 and 3.20 kWh. Twice the time, twice the energy.',
          'Conclusion: Budi is not right. The water heater has 800 W and uses 0.80 kWh, but the light bulbs with 320 W use 1.60 kWh and even the fridge with 40 W uses 0.96 kWh, because they are on for longer.',
          'Try this 1: air conditioner 800 W, fridge 40 W and standby 10 W, together 850 W.',
          'Try this 2: the house uses 0.90 of the 3.50 kWh, so the PLN meter shows 9.88 instead of 10.78 kWh. By day little is switched on. The air conditioner runs at night.',
          'Try this 3: the target is 5.39 kWh a day or less. LED bulbs and 4 hours of air conditioning give 6.18 kWh. One way for the rest: a TV plug that is pulled, half an hour of hot water and a fan for 6 hours (5.38 kWh). Another way: solar panels in place of these three (5.28 kWh).',
        ],
        listen: '“It has more watts, so it uses more.” Ask: “For how long is it on?” Listen also for “watt per hour”.',
        oneDevice: 'Show the sim to the whole class. Before each new row the class agrees on a number, one student sets the hours, and everyone fills in the printed worksheet.',
      },
      id: {
        goal: 'Siswa dapat menjelaskan dengan angka mengapa dua benda dengan daya yang sama dapat memakai energi yang sangat berbeda.',
        time: 'Satu jam pelajaran 35 menit: 5 untuk prediksi, 20 untuk lab, 10 untuk diskusi. Tugas di “Coba ini” dapat dikerjakan pada jam pelajaran kedua.',
        before: [
          'Minta setiap siswa menulis prediksi dan alasannya sebelum hari dijalankan.',
          'Minta siswa menyalin watt dari label dua benda di rumah. Tidak ada yang membuka benda listrik atau menyentuh stopkontak.',
          'Tunjukkan spidometer dan penghitung kilometer: seberapa cepat, dan seberapa jauh. Beda daya dan energi seperti itu juga.',
        ],
        during: [
          'Jalankan satu hari tanpa mengubah apa pun. Tanyakan beberapa kali: “Apa yang ditunjukkan jarum? Apa yang ditunjukkan angka di meteran?”',
          'Pada langkah 3, hanya jam pemanas air yang berubah. Minta siswa menebak setiap nilai sebelum mengaturnya.',
          'Tabel lengkap dengan sepuluh baris. Tagihan pertama adalah Rp 467.216 untuk 30 hari.',
        ],
        after: [
          'Kumpulkan kalimat “Dayanya …, energinya …” dan perbaiki satuannya bersama-sama.',
          'Bandingkan rencana setiap kelompok. Rencana mana yang akan diterima oleh keluarga sungguhan?',
        ],
        answers: [
          'Prediksi dan lab, energi dalam sehari: AC 6,40 kWh, 8 lampu 1,60, kulkas 0,96, pemanas air 0,80, kipas angin 0,50, televisi 0,32, TV siaga 0,20. Jadi, dari ketiganya: AC, lalu kulkas, lalu pemanas air. Semuanya 10,78 kWh.',
          'Pemanas air selama 2, 3, dan 4 jam: 1,60, 2,40, dan 3,20 kWh. Waktunya dua kali, energinya juga dua kali.',
          'Kesimpulan: Budi tidak benar. Pemanas air berdaya 800 W memakai 0,80 kWh, tetapi 8 lampu dengan 320 W memakai 1,60 kWh, dan kulkas yang hanya 40 W pun memakai 0,96 kWh, karena menyala lebih lama.',
          'Coba ini 1: AC 800 W, kulkas 40 W, dan TV siaga 10 W, semuanya 850 W.',
          'Coba ini 2: rumah memakai 0,90 dari 3,50 kWh, jadi meteran PLN menunjukkan 9,88 kWh, bukan 10,78 kWh. Pada siang hari hanya sedikit benda yang menyala. AC menyala pada malam hari.',
          'Coba ini 3: targetnya 5,39 kWh sehari atau kurang. Lampu LED dan 4 jam AC menghasilkan 6,18 kWh. Satu cara untuk sisanya: cabut steker TV, setengah jam air panas, dan 6 jam kipas angin (5,38 kWh). Cara lain: panel surya sebagai pengganti ketiganya (5,28 kWh).',
        ],
        listen: '“Wattnya lebih besar, jadi pemakaiannya lebih banyak.” Tanyakan, “Berapa lama menyalanya?” Perhatikan juga ucapan “watt per jam”.',
        oneDevice: 'Tampilkan simulasi untuk seluruh kelas. Sebelum setiap baris baru, kelas menyepakati satu angka, satu siswa mengatur jamnya, dan semua mengisi lembar kerja cetak.',
      },
    },
  },
});
