// Long-form text for the sim page aside, kept out of manifest.js.
/** Keeps every number and its unit on one line. */
const keep = (v) => (typeof v === 'string' ? v.replace(/(\d) (?=(?:W|kW|Wh|kWh|kg|g|km|t|m|%)(?![A-Za-z]))/g, '$1\u00a0')
  : Array.isArray(v) ? v.map(keep) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, keep(x)])) : v);
export default keep({
  objectives: {
    en: [
      'Work out the greenhouse gas of one activity: amount × gas for each unit.',
      'Compare the parts of a year and find out which are large and which are small.',
      'Measure how much one change saves, and explain why some changes save far more than others.',
      'Tell apart what one person can change and what a school, a city or a country has to change.',
    ],
    id: [
      'Menghitung gas rumah kaca dari satu kegiatan: jumlah × gas untuk setiap satuan.',
      'Membandingkan bagian-bagian dari satu tahun dan menemukan mana yang besar dan mana yang kecil.',
      'Mengukur berapa banyak yang dihemat oleh satu perubahan, dan menjelaskan mengapa ada yang jauh lebih banyak menghemat.',
      'Membedakan apa yang bisa diubah satu orang dan apa yang harus diubah oleh sekolah, kota, atau negara.',
    ],
  },
  tryThis: {
    en: [
      'Set the motorbike to 10 km a day and read its sum. Set it to 0 and give the car 10 km a day. How many times as much gas is that? How many people must sit in the car so that each one has less than on the motorbike?',
      'Choose example year C: on foot and by bus, and no beef. Which bar is the longest now? Press it in the picture and check its sum with a calculator. Where does this gas come from? Look for the reason in Learn.',
      'Choose example year B and bring it down to 3,000 kg or less. The rules: the student still travels 30 km a day, and for every meal taken away there is another one. There are several ways. Which one would this family accept?',
    ],
    id: [
      'Atur sepeda motor menjadi 10 km sehari dan baca hitungannya. Atur kembali ke 0, lalu beri mobil 10 km sehari. Berapa kali lipat gasnya? Berapa orang harus naik mobil itu supaya bagian tiap orang lebih sedikit daripada naik motor?',
      'Pilih contoh tahun C: jalan kaki dan naik bus, tanpa daging sapi. Batang mana yang sekarang paling panjang? Tekan batang itu di gambar dan periksa hitungannya dengan kalkulator. Dari mana gas ini berasal? Cari alasannya di bagian Belajar.',
      'Pilih contoh tahun B dan turunkan sampai 3.000 kg atau kurang. Aturannya: siswa itu tetap bepergian 30 km sehari, dan setiap porsi makanan yang dikurangi diganti dengan makanan lain. Ada beberapa cara. Cara mana yang akan diterima keluarga ini?',
    ],
  },

  learn: {
    background: {
      en: [
        'Burning petrol, gas or coal makes carbon dioxide (CO₂). It is a greenhouse gas: it holds back heat that would leave the Earth. Growing food makes greenhouse gases too. Cattle bring up methane while they digest grass. In flooded rice fields, tiny living things in the mud make methane. A carbon footprint adds up all these gases for one person in one year.',
        'One kilogram of methane heats the Earth much more than one kilogram of CO₂. To add everything up, each gas is changed into the amount of CO₂ that would heat the Earth as much in 100 years. The result is written as CO₂e, “CO₂ equivalent”.',
        'The sum is always the same: amount × factor. The factor says how many kilograms of CO₂e belong to one unit. The sim uses 2.3 kg for a litre of petrol, 3 kg for a kilogram of cooking gas, 0.8 kg for a kilowatt-hour of electricity on Java, Madura and Bali (other islands have other values, and the average for all Indonesia in 2024 was 0.68 kg), 4.5 kg for a kilogram of rice, 9.9 kg for chicken, 3.2 kg for milk, tofu and tempe, and 66 kg for beef. A motorbike goes 50 km on a litre and a car 12 km, counted for the whole vehicle. A bus is shared by 25 people.',
        'Where the factors come from: petrol, cooking gas and electricity from the Indonesian Ministry of Energy (2019 for electricity); bus and plane from the conversion factors of the British government (2025); food from Poore and Nemecek (2018), world averages; clothes from the European Environment Agency (2022); the phone from a report by its maker (2024); video from the International Energy Agency (2020). Real values differ. Beef from herds kept for milk has about 33 kg, from herds kept only for meat about 99 kg. That is why the sim shows whole kilograms, but nobody can know a year that exactly.',
        'Vegetables, eggs, snacks, the building of the house, hospitals and roads are left out. The average person in 2024 had about 6,700 kg, in Indonesia and in the whole world. That number is found in another way: all emissions divided by all people. In Indonesia a large part of it comes from cleared forests and drained peat land.',
      ],
      id: [
        'Pembakaran bensin, gas, atau batu bara menghasilkan karbon dioksida (CO₂). CO₂ adalah gas rumah kaca: gas ini menahan panas yang seharusnya meninggalkan Bumi. Menghasilkan makanan juga melepaskan gas rumah kaca. Sapi mengeluarkan metana saat mencerna rumput. Di sawah yang tergenang, makhluk hidup yang sangat kecil di dalam lumpur menghasilkan metana. Jejak karbon menjumlahkan semua gas ini untuk satu orang selama satu tahun.',
        'Satu kilogram metana memanaskan Bumi jauh lebih kuat daripada satu kilogram CO₂. Supaya semuanya bisa dijumlahkan, setiap gas diubah menjadi jumlah CO₂ yang memanaskan Bumi sama kuat dalam 100 tahun. Hasilnya ditulis CO₂e, artinya “setara CO₂”.',
        'Hitungannya selalu sama: jumlah × faktor. Faktor menunjukkan berapa kilogram CO₂e untuk satu satuan. Simulasi ini memakai 2,3 kg untuk satu liter bensin, 3 kg untuk satu kilogram elpiji, 0,8 kg untuk satu kilowatt-jam listrik di Jawa, Madura, dan Bali (pulau lain punya nilai lain, dan rata-rata seluruh Indonesia pada tahun 2024 adalah 0,68 kg), 4,5 kg untuk satu kilogram beras, 9,9 kg untuk daging ayam, 3,2 kg untuk susu, tahu, dan tempe, dan 66 kg untuk daging sapi. Satu liter bensin cukup untuk 50 km dengan motor dan 12 km dengan mobil, dihitung untuk seluruh kendaraan. Bus dipakai bersama oleh 25 orang.',
        'Asal faktornya: bensin, elpiji, dan listrik dari Kementerian ESDM (listrik: 2019); bus dan pesawat dari faktor konversi pemerintah Inggris (2025); makanan dari Poore dan Nemecek (2018), rata-rata dunia; baju dari Badan Lingkungan Eropa (2022); ponsel dari laporan pembuatnya (2024); video dari Badan Energi Internasional (2020). Nilai sebenarnya berbeda-beda. Daging dari peternakan sapi perah sekitar 33 kg, dari sapi yang dipelihara khusus untuk daging sekitar 99 kg. Simulasi menampilkan kilogram bulat, tetapi tidak ada orang yang dapat mengetahui satu tahun setepat itu.',
        'Sayur, telur, jajanan, pembangunan rumah, rumah sakit, dan jalan tidak dihitung. Rata-rata per orang pada tahun 2024 sekitar 6.700 kg, di Indonesia dan di seluruh dunia. Angka itu dihitung dengan cara lain: semua emisi dibagi semua orang. Di Indonesia, bagian yang besar berasal dari pembukaan hutan dan pengeringan lahan gambut.',
      ],
    },
    figure: {
      caption: {
        en: 'How can one litre of petrol, which weighs less than a kilogram, give 2.3 kg of CO₂? The carbon comes from the petrol. The oxygen comes from the air that the engine takes in, and it is the heavier part. One litre is enough for 50 km on a motorbike, so 2.3 kg ÷ 50 = 0.046 kg for each km.',
        id: 'Bagaimana satu liter bensin, yang beratnya kurang dari satu kilogram, dapat menghasilkan 2,3 kg CO₂? Karbonnya berasal dari bensin. Oksigennya berasal dari udara yang diisap mesin, dan bagian inilah yang lebih berat. Satu liter cukup untuk 50 km dengan motor, jadi 2,3 kg ÷ 50 = 0,046 kg untuk setiap km.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en), k = 118, y0 = 330;
        const bar = (x, from, kg, c) => `<rect x="${x}" y="${y0 - (from + kg) * k}" width="86" height="${kg * k}" fill="${c}" stroke="#fff" stroke-width="1.5"/>`;
        return `
<svg viewBox="0 0 380 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Two columns on one scale. Petrol, one litre: 0.7 kg, most of it carbon and a little hydrogen. CO₂: 2.3 kg, made of 0.6 kg carbon and 1.7 kg oxygen from the air.', 'Dua kolom dengan skala yang sama. Bensin, satu liter: 0,7 kg, sebagian besar karbon dan sedikit hidrogen. CO₂: 2,3 kg, terdiri atas 0,6 kg karbon dan 1,7 kg oksigen dari udara.')}">
  <style>text{font:15px system-ui,sans-serif;fill:currentColor}.b{font-weight:700}.w{fill:#fff;font-weight:600}</style>
  <path d="M6 ${y0}H374" stroke="currentColor" stroke-width="1.5"/>
  ${bar(24, 0, 0.63, '#4b5563')}${bar(24, 0.63, 0.11, '#b98a2f')}
  ${bar(228, 0, 0.63, '#4b5563')}${bar(228, 0.63, 1.68, '#2f7fc4')}
  <path d="M122 ${y0 - 36}H214" stroke="currentColor" stroke-width="2"/><path d="M224 ${y0 - 36}l-12 -6v12z" fill="currentColor"/>
  <path d="M150 ${y0 - 150}H214" stroke="#2f7fc4" stroke-width="2"/><path d="M224 ${y0 - 150}l-12 -6v12z" fill="#2f7fc4"/>
  <text x="67" y="${y0 - 32}" text-anchor="middle" class="w">${L('carbon', 'karbon')}</text>
  <text x="271" y="${y0 - 40}" text-anchor="middle" class="w">${L('carbon', 'karbon')}</text>
  <text x="271" y="${y0 - 20}" text-anchor="middle" class="w">${L('0.6', '0,6')} kg</text>
  <text x="271" y="${y0 - 178}" text-anchor="middle" class="w">${L('oxygen', 'oksigen')}</text>
  <text x="271" y="${y0 - 158}" text-anchor="middle" class="w">${L('1.7', '1,7')} kg</text>
  <text x="118" y="${y0 - 76}">${L('hydrogen', 'hidrogen')}</text>
  <text x="142" y="${y0 - 176}" text-anchor="end">${L('oxygen', 'oksigen')}</text>
  <text x="142" y="${y0 - 157}" text-anchor="end">${L('from the air', 'dari udara')}</text>
  <text x="67" y="${y0 + 22}" text-anchor="middle" class="b">${L('Petrol', 'Bensin')}</text>
  <text x="67" y="${y0 + 42}" text-anchor="middle">${L('1 litre', '1 liter')}</text>
  <text x="67" y="${y0 + 62}" text-anchor="middle">${L('0.7', '0,7')} kg</text>
  <text x="271" y="${y0 + 22}" text-anchor="middle" class="b">CO₂</text>
  <text x="271" y="${y0 + 42}" text-anchor="middle">${L('2.3', '2,3')} kg</text>
  <text x="6" y="22" class="b">${L('Burning petrol', 'Pembakaran bensin')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Footprint = amount × factor. A long bar needs a large amount, a large factor, or both.',
        'Greenhouse gas does not come only from exhaust pipes. It also comes from power stations, cattle, rice fields and factories.',
        'What people share is divided: a bus with many seats taken has little gas for each person.',
        'To find out whether a change is large, work it out. How often you think of a thing says little about it.',
        'Some changes are up to a person or a family. Others, such as how electricity is made or whether a bus runs, are up to a city or a country.',
      ],
      id: [
        'Jejak karbon = jumlah × faktor. Batang menjadi panjang jika jumlahnya besar, faktornya besar, atau keduanya.',
        'Gas rumah kaca tidak hanya keluar dari knalpot. Gas ini juga berasal dari pembangkit listrik, sapi, sawah, dan pabrik.',
        'Yang dipakai bersama dibagi: bus yang banyak penumpangnya menghasilkan sedikit gas untuk setiap orang.',
        'Untuk mengetahui apakah suatu perubahan itu besar, hitunglah. Seringnya sesuatu dibicarakan tidak menunjukkan besarnya.',
        'Sebagian perubahan bisa dilakukan seseorang atau satu keluarga. Yang lain, misalnya cara membuat listrik atau ada tidaknya bus, ditentukan oleh kota atau negara.',
      ],
    },
    vocabulary: {
      en: [
        ['Greenhouse gas', 'A gas in the air that holds back heat, for example carbon dioxide and methane.'],
        ['Methane', 'A greenhouse gas from cattle, flooded rice fields, rubbish dumps and natural gas.'],
        ['CO₂e', 'Carbon dioxide equivalent: all greenhouse gases counted as the amount of CO₂ that heats as much.'],
        ['Carbon footprint', 'All greenhouse gases that belong to one person, one thing or one country, usually for one year.'],
        ['Emission factor', 'How many kilograms of CO₂e belong to one unit, such as 1 km, 1 kWh or 1 kg.'],
        ['Kilowatt-hour (kWh)', 'The unit of energy on the electricity bill.'],
        ['Average', 'All added up and divided by how many there are. It does not say how one single person lives.'],
      ],
      id: [
        ['Gas rumah kaca', 'Gas di udara yang menahan panas, misalnya karbon dioksida dan metana.'],
        ['Metana', 'Gas rumah kaca dari sapi, sawah yang tergenang, tempat pembuangan sampah, dan gas alam.'],
        ['CO₂e', 'Setara karbon dioksida: semua gas rumah kaca dihitung sebagai jumlah CO₂ yang memanaskan sama kuat.'],
        ['Jejak karbon', 'Semua gas rumah kaca dari satu orang, satu benda, atau satu negara, biasanya untuk satu tahun.'],
        ['Faktor emisi', 'Berapa kilogram CO₂e untuk satu satuan, misalnya 1 km, 1 kWh, atau 1 kg.'],
        ['Kilowatt-jam (kWh)', 'Satuan energi pada tagihan listrik.'],
        ['Rata-rata', 'Semuanya dijumlahkan lalu dibagi banyaknya. Rata-rata tidak menunjukkan bagaimana satu orang hidup.'],
      ],
    },
    misconceptions: {
      en: [
        ['“Gas weighs nothing, so it cannot be kilograms.”', 'Every gas has mass. A room of 4 m × 4 m × 3 m filled with CO₂ would hold about 86 kg of it.'],
        ['“Only cars and factories make greenhouse gas.”', 'Food does too. Cattle and flooded rice fields give off methane, and land is cleared to grow food.'],
        ['“The gas stays where it was made.”', 'It mixes with the air. In about a year it has spread around the whole Earth. The column in the picture only shows how much it is.'],
        ['“A person with a small footprint is a good person.”', 'The number says how much gas belongs to a way of living. Where someone lives, whether there is a bus and how electricity is made are often not their choice.'],
      ],
      id: [
        ['“Gas tidak punya berat, jadi tidak mungkin dihitung dalam kilogram.”', 'Setiap gas punya massa. Ruangan 4 m × 4 m × 3 m yang penuh CO₂ berisi sekitar 86 kg CO₂.'],
        ['“Hanya mobil dan pabrik yang menghasilkan gas rumah kaca.”', 'Makanan juga. Sapi dan sawah yang tergenang melepaskan metana, dan lahan dibuka untuk menanam makanan.'],
        ['“Gasnya tetap berada di tempat asalnya.”', 'Gas itu bercampur dengan udara. Dalam sekitar satu tahun gas itu sudah menyebar ke seluruh Bumi. Tiang di gambar hanya menunjukkan banyaknya.'],
        ['“Orang yang jejak karbonnya kecil adalah orang baik.”', 'Angka itu menunjukkan berapa banyak gas dari suatu cara hidup. Tempat tinggal, ada tidaknya bus, dan cara listrik dibuat sering bukan pilihan seseorang.'],
      ],
    },
    realWorld: {
      en: [
        'All greenhouse gases divided by all people gave these numbers in 2024: India 2.9 t, Indonesia and the world 6.7 t, Germany 7.8 t, the USA 17.5 t. One tonne (t) is 1,000 kg.',
        'The same lamp has another footprint in another country. In 2024 a kilowatt-hour made about 30 g of CO₂e in Norway, where water drives the power stations, 470 g on average in the world and 680 g in Indonesia, where most electricity comes from coal.',
        'Rice farmers can let a field dry for a few days now and then. In field tests this lowered the methane by about a quarter to a half, with less water and about the same harvest.',
        'The Indonesian planning ministry (Bappenas) estimated in 2021 that 115 to 184 kg of food for each person is lost or thrown away in a year.',
      ],
      id: [
        'Semua gas rumah kaca dibagi semua penduduk menghasilkan angka ini pada tahun 2024: India 2,9 t, Indonesia dan dunia 6,7 t, Jerman 7,8 t, Amerika Serikat 17,5 t. Satu ton (t) sama dengan 1.000 kg.',
        'Lampu yang sama punya jejak karbon yang berbeda di negara lain. Pada tahun 2024 satu kilowatt-jam menghasilkan sekitar 30 g CO₂e di Norwegia, karena pembangkitnya digerakkan air, rata-rata 470 g di dunia, dan 680 g di Indonesia, karena sebagian besar listriknya berasal dari batu bara.',
        'Petani padi dapat membiarkan sawah mengering beberapa hari, lalu mengairinya lagi. Dalam uji lapangan, cara ini mengurangi metana sekitar seperempat sampai setengah, dengan air lebih sedikit dan hasil panen hampir sama.',
        'Kementerian PPN/Bappenas memperkirakan pada tahun 2021 bahwa 115 sampai 184 kg makanan per orang hilang atau terbuang dalam setahun.',
      ],
    },
    questions: {
      en: [
        { q: 'A bus sends out 1.3 kg for each km, a car 0.19 kg. Why is the bus counted with only 0.05 kg in the sim? When would the bus be worse than the car?', a: '1.3 kg is shared by 25 people: 1.3 ÷ 25 = 0.052 kg. With 6 people or fewer in the bus it would be about 0.22 kg or more for each, which is more than a car.' },
        { q: 'Two students have the same footprint. One travels far to school, the other eats a lot of beef. Would the same advice help both?', a: 'No. For the first one the way to school counts, for example a school bus. For the second one the meals count. Look at the longest bars first.' },
        { q: 'Who could make a change that saves more than all the students of your school together? Name one, and say what it would change.', a: 'Examples: the power company with cleaner power stations, the city with buses and safe cycle paths, farmers and the government with other ways of watering rice. Each of them changes a factor for very many people at once.' },
      ],
      id: [
        { q: 'Sebuah bus mengeluarkan 1,3 kg untuk setiap km, mobil 0,19 kg. Mengapa di simulasi bus hanya dihitung 0,05 kg? Kapan bus lebih buruk daripada mobil?', a: '1,3 kg dibagi 25 orang: 1,3 ÷ 25 = 0,052 kg. Jika isi bus hanya 6 orang atau kurang, bagian tiap orang sekitar 0,22 kg atau lebih, jadi lebih banyak daripada mobil.' },
        { q: 'Dua siswa mempunyai jejak karbon yang sama. Yang satu bersekolah jauh dari rumah, yang lain banyak makan daging sapi. Apakah saran yang sama berguna bagi keduanya?', a: 'Tidak. Bagi siswa pertama yang penting adalah perjalanan ke sekolah, misalnya dengan bus sekolah. Bagi siswa kedua yang penting adalah makanannya. Lihat dulu batang yang paling panjang.' },
        { q: 'Siapa yang dapat membuat perubahan yang menghemat lebih banyak daripada semua siswa di sekolahmu? Sebutkan satu dan jelaskan apa yang diubah.', a: 'Contoh: perusahaan listrik dengan pembangkit yang lebih bersih, kota dengan bus dan jalur sepeda yang aman, petani dan pemerintah dengan cara lain mengairi sawah. Masing-masing mengubah faktor untuk sangat banyak orang sekaligus.' },
      ],
    },
    quiz: {
      en: [
        { q: 'In the sim, press “Start again” and set the motorbike to 12 km a day. How much CO₂e does the motorbike give in a year?', options: [
          { text: '134 kg', why: 'That is the value for 8 km a day. Move the slider to 12.' },
          { text: '201 kg', why: '12 km × 365 days × 0.046 kg = 201 kg.', right: true },
          { text: '552 kg', why: '12 × 46 = 552 grams is the amount for one day. Now multiply by 365 days and change grams into kilograms.' },
          { text: '832 kg', why: 'That would be a car, with 0.19 kg for each km.' },
        ] },
        { q: 'Class 7A switches off a 10 W lamp in the corridor that was on day and night, all year. In class 7B, 30 students cycle 2 km a day in place of a motorbike ride, on 200 school days. Which class saves more?', options: [
          { text: 'Class 7A, because the lamp was on all the time.', why: '0.01 kW × 8,760 h = 88 kWh, and 88 × 0.8 kg is about 70 kg. Now work out 7B.' },
          { text: 'Both save about the same.', why: 'Work out both. 7A: about 70 kg. 7B: 30 × 2 km × 200 × 0.046 kg.' },
          { text: 'Class 7B.', why: '30 × 2 km × 200 days = 12,000 km, and 12,000 × 0.046 kg = 552 kg. For 7A it is about 70 kg.', right: true },
        ] },
        { q: 'One litre of petrol weighs about 0.7 kg, but burning it gives 2.3 kg of CO₂. Why is that possible?', options: [
          { text: 'The carbon of the petrol joins with oxygen from the air, and the oxygen counts too.', why: 'About 0.6 kg of carbon takes up 1.7 kg of oxygen.', right: true },
          { text: 'The heat of the engine makes the gas heavier.', why: 'Heat makes a gas take up more room. It does not make more kilograms.' },
          { text: 'It is not possible, one of the numbers must be wrong.', why: 'The petrol is not the only thing that takes part. What does the engine take in besides petrol?' },
        ] },
        { q: 'Sari sets the sliders to her own year and gets 1,700 kg. The average in Indonesia is 6,700 kg. What can she say?', options: [
          { text: '“The sim is wrong.”', why: 'The two numbers are counted in different ways, so they may differ.' },
          { text: '“I live four times as well as other people.”', why: 'The average also has gas from things that no slider shows.' },
          { text: '“Other people should live like me, then all is solved.”', why: 'Much of the average comes from forests, factories and power stations. Many people already live with less.' },
          { text: '“The average also counts factories, roads and cleared forests, so I cannot simply compare.”', why: 'The average is all emissions divided by all people. The sliders count only some parts of a year.', right: true },
        ] },
      ],
      id: [
        { q: 'Di simulasi, tekan “Mulai lagi” dan atur sepeda motor menjadi 12 km sehari. Berapa CO₂e dari sepeda motor dalam setahun?', options: [
          { text: '134 kg', why: 'Itu nilai untuk 8 km sehari. Geser sampai 12.' },
          { text: '201 kg', why: '12 km × 365 hari × 0,046 kg = 201 kg.', right: true },
          { text: '552 kg', why: '12 × 46 = 552 gram adalah jumlah untuk satu hari. Kalikan dengan 365 hari dan ubah gram menjadi kilogram.' },
          { text: '832 kg', why: 'Itu untuk mobil, dengan 0,19 kg untuk setiap km.' },
        ] },
        { q: 'Kelas 7A mematikan lampu 10 W di lorong yang tadinya menyala siang malam sepanjang tahun. Di kelas 7B, 30 siswa bersepeda 2 km sehari sebagai pengganti naik motor, selama 200 hari sekolah. Kelas mana yang lebih banyak menghemat?', options: [
          { text: 'Kelas 7A, karena lampunya menyala terus.', why: '0,01 kW × 8.760 jam = 88 kWh, dan 88 × 0,8 kg sekitar 70 kg. Sekarang hitung 7B.' },
          { text: 'Keduanya hampir sama.', why: 'Hitung keduanya. 7A: sekitar 70 kg. 7B: 30 × 2 km × 200 × 0,046 kg.' },
          { text: 'Kelas 7B.', why: '30 × 2 km × 200 hari = 12.000 km, dan 12.000 × 0,046 kg = 552 kg. Untuk 7A sekitar 70 kg.', right: true },
        ] },
        { q: 'Satu liter bensin beratnya sekitar 0,7 kg, tetapi pembakarannya menghasilkan 2,3 kg CO₂. Mengapa bisa begitu?', options: [
          { text: 'Karbon dari bensin bergabung dengan oksigen dari udara, dan oksigennya ikut dihitung.', why: 'Sekitar 0,6 kg karbon mengikat 1,7 kg oksigen.', right: true },
          { text: 'Panas mesin membuat gas menjadi lebih berat.', why: 'Panas membuat gas memuai. Kilogramnya tidak bertambah.' },
          { text: 'Tidak mungkin, salah satu angkanya pasti salah.', why: 'Bukan hanya bensin yang ikut bereaksi. Apa lagi yang diisap mesin selain bensin?' },
        ] },
        { q: 'Sari mengatur penggeser sesuai tahunnya sendiri dan mendapat 1.700 kg. Rata-rata di Indonesia 6.700 kg. Apa yang bisa ia katakan?', options: [
          { text: '“Simulasinya salah.”', why: 'Kedua angka dihitung dengan cara yang berbeda, jadi hasilnya boleh berbeda.' },
          { text: '“Hidupku empat kali lebih baik daripada orang lain.”', why: 'Dalam rata-rata itu ada juga gas dari hal-hal yang tidak punya penggeser.' },
          { text: '“Kalau semua orang hidup seperti aku, masalahnya selesai.”', why: 'Sebagian besar rata-rata itu berasal dari hutan, pabrik, dan pembangkit listrik. Banyak orang sudah hidup dengan lebih sedikit.' },
          { text: '“Rata-rata itu juga menghitung pabrik, jalan, dan pembukaan hutan, jadi tidak bisa langsung dibandingkan.”', why: 'Rata-rata adalah semua emisi dibagi semua orang. Penggeser hanya menghitung sebagian dari satu tahun.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students can work out with amount × factor how much a change saves, and can say why two changes that feel alike may differ a hundred times.',
        time: 'One lesson of 35 to 40 minutes: 5 for the prediction, 20 for the lab, 10 to 15 to talk. The tasks under “Try this” fit into a second lesson.',
        before: [
          'All example years are made up. Do not ask students to tell the class their own numbers: they show how much money a family has. Nobody is blamed or praised for a total.',
          'Let every group write down its order of the five changes, with a reason, before the sim is opened.',
        ],
        during: [
          'For each change, let students read the sum under the picture aloud before they record it.',
          'In step 5 ask first: “Which of the three will stay the same in year B?”',
          'The sim refuses a change that is not possible, for example fewer motorbike kilometres in a year without a motorbike, and says why.',
        ],
        after: [
          'Compare the predictions with the table. Which change surprised most groups?',
          'Make two lists: what one student can decide, and what a family, the school, the city or the country has to decide.',
        ],
        answers: [
          'Lab, year A (total 1,663 kg): charger 2 kg, rice 41 kg, walking 67 kg, air conditioner 117 kg, beef to tempe 327 kg, cleaner power stations 202 kg. Year B (total 6,107 kg): air conditioner 156 kg, beef 327 kg, power stations 753 kg.',
          'Conclusion: a saving is amount × factor. The charger takes only 0.26 W. Beef has a very large factor. The air conditioner saves more for each person in year B because three people share the home there, not four. The power stations save more in year B because more electricity is used. The beef meal is the same in both years.',
          'The order does not hang on the exact factor of beef: with the lowest value, 33 kg, the meal still saves about 155 kg.',
          'Try this 1: motorbike 168 kg, car 694 kg, about 4.1 times as much. With 5 people in the car it is 139 kg for each; with 4 it is still 173 kg.',
          'Try this 2: rice, 493 kg (0.3 kg × 365 × 4.5). The gas is mostly methane from flooded fields. Rice feeds most of Indonesia, and for the energy in it the footprint is far smaller than that of beef.',
          'Try this 3: one way: bus for 30 km in place of the car, seven chicken meals in place of three beef and four chicken meals, no flight, electricity from 450 to 380 kWh: 2,954 kg. Another way keeps the flight: bus for 30 km, tempe in place of all seven meat meals, electricity down to 300 kWh: 2,975 kg.',
        ],
        listen: '“Every little helps, so all are equal.” Ask: “How many chargers save as much as one beef meal a week?” (about 160). Listen also for “the bus is bad because it is big”.',
        oneDevice: 'Show the sim to the whole class. Before each change every group holds up its guess in kilograms, one student chooses the change, and all fill in the printed worksheet.',
      },
      id: {
        goal: 'Siswa dapat menghitung penghematan suatu perubahan dengan jumlah × faktor, dan dapat menjelaskan mengapa dua perubahan yang tampak mirip bisa berbeda seratus kali lipat.',
        time: 'Satu jam pelajaran 35 sampai 40 menit: 5 untuk prediksi, 20 untuk lab, 10 sampai 15 untuk diskusi. Tugas di “Coba ini” dapat dikerjakan pada jam pelajaran kedua.',
        before: [
          'Semua contoh tahun adalah rekaan. Jangan meminta siswa menyebutkan angkanya sendiri di depan kelas, karena angka itu menunjukkan keadaan ekonomi keluarga. Tidak ada yang disalahkan atau dipuji karena jumlahnya.',
          'Minta setiap kelompok menulis urutan kelima perubahan beserta alasannya sebelum simulasi dibuka.',
        ],
        during: [
          'Untuk setiap perubahan, minta siswa membacakan hitungan di bawah gambar sebelum mencatatnya.',
          'Pada langkah 5, tanyakan dulu: “Mana dari ketiganya yang akan tetap sama pada tahun B?”',
          'Simulasi menolak perubahan yang tidak mungkin, misalnya mengurangi kilometer motor pada tahun tanpa motor, dan menyebutkan alasannya.',
        ],
        after: [
          'Bandingkan prediksi dengan tabel. Perubahan mana yang paling mengejutkan?',
          'Buat dua daftar: apa yang bisa diputuskan satu siswa, dan apa yang harus diputuskan keluarga, sekolah, kota, atau negara.',
        ],
        answers: [
          'Lab, tahun A (seluruhnya 1.663 kg): pengisi daya 2 kg, nasi 41 kg, berjalan kaki 67 kg, AC 117 kg, sapi diganti tempe 327 kg, pembangkit lebih bersih 202 kg. Tahun B (seluruhnya 6.107 kg): AC 156 kg, sapi 327 kg, pembangkit 753 kg.',
          'Kesimpulan: penghematan = jumlah × faktor. Pengisi daya hanya memakai 0,26 W. Faktor daging sapi sangat besar. Pada tahun B, AC menghemat lebih banyak untuk setiap orang karena rumahnya dihuni tiga orang, bukan empat. Pembangkit yang lebih bersih menghemat lebih banyak pada tahun B karena listrik yang dipakai lebih banyak. Porsi daging sapinya sama pada kedua tahun.',
          'Urutannya tidak bergantung pada faktor daging sapi yang tepat: dengan nilai terendah, 33 kg, porsi itu masih menghemat sekitar 155 kg.',
          'Coba ini 1: motor 168 kg, mobil 694 kg, sekitar 4,1 kali lipat. Dengan 5 orang di dalam mobil, bagian tiap orang 139 kg; dengan 4 orang masih 173 kg.',
          'Coba ini 2: beras, 493 kg (0,3 kg × 365 × 4,5). Gasnya terutama metana dari sawah yang tergenang. Nasi adalah makanan pokok sebagian besar orang Indonesia, dan untuk energi yang dikandungnya jejak karbonnya jauh lebih kecil daripada daging sapi.',
          'Coba ini 3: satu cara: naik bus 30 km sebagai pengganti mobil, tujuh porsi ayam sebagai pengganti tiga porsi sapi dan empat porsi ayam, tidak terbang, listrik dari 450 menjadi 380 kWh: 2.954 kg. Cara lain dengan tetap terbang: naik bus 30 km, tempe sebagai pengganti ketujuh porsi daging, listrik turun menjadi 300 kWh: 2.975 kg.',
        ],
        listen: '“Sekecil apa pun pasti berguna, jadi semuanya sama.” Tanyakan, “Berapa pengisi daya yang menghemat sebanyak satu porsi sapi seminggu?” (sekitar 160). Perhatikan juga ucapan “bus itu buruk karena besar”.',
        oneDevice: 'Tampilkan simulasi untuk seluruh kelas. Sebelum setiap perubahan, setiap kelompok menunjukkan tebakannya dalam kilogram, satu siswa memilih perubahannya, dan semua mengisi lembar kerja cetak.',
      },
    },
  },
});
