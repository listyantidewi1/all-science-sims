// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Show that a planet stops warming or cooling when infrared to space equals the sunlight absorbed.',
      'Measure how much greenhouse gases warm the surface.',
      'Find the pattern in the warming when CO₂ doubles again and again.',
      'Work out the amount of CO₂ in an unknown atmosphere.',
    ],
    id: [
      'Menunjukkan bahwa planet berhenti memanas atau mendingin ketika inframerah ke angkasa sama dengan sinar Matahari yang diserap.',
      'Mengukur seberapa besar gas rumah kaca menghangatkan permukaan.',
      'Menemukan pola pemanasan ketika CO₂ berlipat dua berulang kali.',
      'Menentukan jumlah CO₂ dalam atmosfer yang tidak diketahui.',
    ],
  },
  tryThis: {
    en: [
      'Choose “no greenhouse gases at all” and go to year 20. What is the temperature?',
      'Start at 40 °C and then at −30 °C with 280 ppm. Where does the temperature end after 20 years?',
      'Year 20: compare 280 ppm (before industry) with 420 ppm (about today).',
    ],
    id: [
      'Pilih “tanpa gas rumah kaca sama sekali” dan pergi ke tahun ke-20. Berapa suhunya?',
      'Mulai dari 40 °C lalu dari −30 °C dengan 280 ppm. Di mana suhunya berakhir setelah 20 tahun?',
      'Tahun ke-20: bandingkan 280 ppm (sebelum industri) dengan 420 ppm (kira-kira sekarang).',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'Sunlight arrives mostly as visible light, which passes almost freely through the air. About 30% of it is reflected straight back to space by clouds, ice and bright ground; this fraction is the albedo. The rest is absorbed and warms the surface. Every warm object radiates, and a surface at Earth-like temperatures radiates invisible infrared light. A planet settles at the temperature where the infrared energy leaving equals the sunlight energy absorbed. For Earth without an atmosphere that balance would be reached at about −18 °C, far below freezing.',
        'Greenhouse gases such as water vapour, carbon dioxide and methane are transparent to visible light but absorb infrared. When they absorb infrared coming up from the surface they re-emit it in all directions, so roughly half heads back down. The surface now receives sunlight plus this returned infrared, and it must warm up until it radiates enough to push the same energy out through the atmosphere. This extra warmth is the greenhouse effect; it lifts Earth\'s average from about −18 °C to the actual +15 °C, a difference of about 33 °C that makes liquid water and life possible.',
        'The sim follows the energy of one average square metre of the planet. Of the 340 watts of sunlight that arrive, a part is reflected and the rest is absorbed. The surface sends out infrared, the more the hotter it is. One layer of air lets the sunlight through, absorbs a share of the infrared and sends half of that share back down. As long as more energy comes in than goes out, the surface warms. The warmer surface sends out more infrared, and after some years the two are equal. Then the temperature stays the same, whatever it was at the start. The sim heats only the upper 70 metres of the sea, so this takes a few years. The deep ocean makes the real Earth much slower.',
        'How much infrared does the layer absorb? For air with 280 ppm CO₂ the sim uses the share that gives the real 15 °C from before industry. For more CO₂ the share is set so that each doubling adds 3 °C. That is not calculated in the sim: it is the best estimate of climate research for the whole Earth, including the extra water vapour and the changes in clouds that follow. The likely range is 2.5 to 4 °C. With 420 ppm the sim therefore ends at 16.7 °C. The real Earth has not warmed that far yet, because the deep sea is still catching up and because of other gases and dust. The sim also leaves out winds, seasons, land and melting ice. Below 140 ppm the simple rule no longer holds, so the slider stops there.',
      ],
      id: [
        'Sinar matahari tiba sebagian besar sebagai cahaya tampak, yang hampir bebas menembus udara. Sekitar 30% dipantulkan langsung kembali ke angkasa oleh awan, es, dan permukaan yang cerah; bagian ini disebut albedo. Sisanya diserap dan memanaskan permukaan. Setiap benda hangat memancarkan radiasi, dan permukaan pada suhu seperti Bumi memancarkan cahaya inframerah yang tak terlihat. Sebuah planet menetap pada suhu ketika energi inframerah yang keluar sama dengan energi sinar matahari yang diserap. Untuk Bumi tanpa atmosfer, keseimbangan itu tercapai pada sekitar −18 °C, jauh di bawah titik beku.',
        'Gas rumah kaca seperti uap air, karbon dioksida, dan metana tembus cahaya tampak tetapi menyerap inframerah. Saat menyerap inframerah yang naik dari permukaan, gas-gas ini memancarkannya kembali ke segala arah, sehingga kira-kira setengahnya kembali ke bawah. Permukaan kini menerima sinar matahari ditambah inframerah yang dikembalikan, dan harus memanas sampai memancarkan cukup energi untuk mendorong jumlah yang sama keluar melewati atmosfer. Kehangatan ekstra inilah efek rumah kaca; ia menaikkan suhu rata-rata Bumi dari sekitar −18 °C ke +15 °C yang sebenarnya, selisih sekitar 33 °C yang memungkinkan air cair dan kehidupan.',
        'Simulasi ini mengikuti energi satu meter persegi rata-rata dari planet. Dari 340 watt sinar Matahari yang tiba, sebagian dipantulkan dan sisanya diserap. Permukaan memancarkan inframerah, makin panas makin banyak. Satu lapisan udara meloloskan sinar Matahari, menyerap sebagian inframerah, dan mengirim setengah dari bagian itu kembali ke bawah. Selama energi yang masuk lebih banyak daripada yang keluar, permukaan menghangat. Permukaan yang lebih hangat memancarkan lebih banyak inframerah, dan setelah beberapa tahun keduanya sama. Lalu suhunya tetap, berapa pun suhu awalnya. Simulasi ini hanya memanaskan 70 meter teratas laut, sehingga butuh beberapa tahun. Laut dalam membuat Bumi sungguhan jauh lebih lambat.',
        'Berapa banyak inframerah yang diserap lapisan itu? Untuk udara dengan 280 ppm CO₂, simulasi memakai bagian yang memberi suhu nyata 15 °C dari masa sebelum industri. Untuk CO₂ yang lebih banyak, bagian itu diatur sehingga setiap penggandaan menambah 3 °C. Itu tidak dihitung dalam simulasi: itu perkiraan terbaik penelitian iklim untuk seluruh Bumi, termasuk tambahan uap air dan perubahan awan yang mengikutinya. Rentang yang mungkin adalah 2,5 sampai 4 °C. Karena itu, dengan 420 ppm simulasi berakhir pada 16,7 °C. Bumi sungguhan belum menghangat sejauh itu, karena laut dalam masih menyusul dan karena gas lain serta debu. Simulasi ini juga mengabaikan angin, musim, daratan, dan es yang mencair. Di bawah 140 ppm aturan sederhana itu tidak berlaku lagi, jadi slidernya berhenti di sana.',
      ],
    },
    figure: {
      caption: {
        en: 'Energy flows with one layer of greenhouse gases, as in the sim. Of 100 units of sunlight, about 30 are reflected (albedo) and 70 warm the surface. The surface radiates infrared; the greenhouse layer absorbs part of it and sends half of that back down, so the surface must get warmer to push 70 units out to space.',
        id: 'Aliran energi dengan satu lapisan gas rumah kaca, seperti di simulasi. Dari 100 satuan sinar matahari, sekitar 30 dipantulkan (albedo) dan 70 memanaskan permukaan. Permukaan memancarkan inframerah; lapisan rumah kaca menyerap sebagian dan mengirim setengahnya kembali ke bawah, sehingga permukaan harus lebih panas untuk mendorong 70 satuan keluar ke angkasa.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Energy balance with a greenhouse layer', 'Keseimbangan energi dengan lapisan rumah kaca')}">
  <style>text{font:12px system-ui,sans-serif;fill:currentColor}.s{font-size:10.5px}.f{stroke-width:2.4;fill:none}.t{stroke-width:1.6;fill:none}</style>
  <text x="180" y="16" text-anchor="middle" class="s" opacity=".7">${L('space', 'angkasa')}</text>
  <rect x="0" y="96" width="360" height="28" fill="#10b981" opacity=".22"/>
  <text x="6" y="114" class="s" fill="#10b981">${L('greenhouse gas layer', 'lapisan gas rumah kaca')}</text>
  <rect x="0" y="196" width="360" height="44" fill="currentColor" opacity=".15"/>
  <text x="6" y="226" class="s">${L('surface', 'permukaan')}</text>
  <circle cx="40" cy="38" r="14" fill="#f59e0b"/>
  <line x1="62" y1="48" x2="120" y2="192" class="f" stroke="#f59e0b" marker-end="url(#a)"/>
  <text x="96" y="78" fill="#f59e0b" class="s">${L('sunlight 100', 'sinar matahari 100')}</text>
  <line x1="104" y1="150" x2="150" y2="30" class="t" stroke="#f59e0b" stroke-dasharray="5 3" marker-end="url(#a)"/>
  <text x="150" y="52" fill="#f59e0b" class="s">${L('reflected 30', 'dipantulkan 30')}</text>
  <text x="150" y="64" fill="#f59e0b" class="s">${L('(albedo)', '(albedo)')}</text>
  <text x="60" y="186" fill="#f59e0b" class="s">${L('absorbed 70', 'diserap 70')}</text>
  <line x1="230" y1="194" x2="230" y2="128" class="f" stroke="#ef4444" marker-end="url(#a)"/>
  <text x="236" y="166" fill="#ef4444" class="s">${L('infrared from', 'inframerah dari')}</text>
  <text x="236" y="178" fill="#ef4444" class="s">${L('warm surface', 'permukaan hangat')}</text>
  <line x1="230" y1="94" x2="230" y2="30" class="f" stroke="#ef4444" marker-end="url(#a)"/>
  <text x="236" y="46" fill="#ef4444" class="s">${L('escapes: 70', 'lolos: 70')}</text>
  <line x1="214" y1="126" x2="190" y2="192" class="f" stroke="#ef4444" marker-end="url(#a)"/>
  <text x="124" y="150" fill="#ef4444" class="s">${L('half of absorbed', 'setengah yang diserap')}</text>
  <text x="124" y="162" fill="#ef4444" class="s">${L('IR returns down', 'IR kembali ke bawah')}</text>
  <text x="300" y="112" class="s" text-anchor="middle">${L('more CO₂ =', 'CO₂ lebih banyak =')}</text>
  <text x="300" y="124" class="s" text-anchor="middle">${L('more absorbed', 'lebih banyak diserap')}</text>
  <text x="300" y="214" class="s" text-anchor="middle" fill="#ef4444">${L('warmer surface', 'permukaan lebih hangat')}</text>
  <defs><marker id="a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Visible sunlight passes through the air and warms the surface; the surface cools by radiating infrared.',
        'A planet\'s temperature settles where energy out equals energy in; without greenhouse gases Earth would average about −18 °C.',
        'Greenhouse gases absorb infrared and re-emit part of it downward, so the surface must be warmer to push the same energy out to space.',
        'More CO₂ means more infrared absorbed and a warmer surface; a higher albedo means more sunlight reflected and a cooler surface.',
        'Warming grows with the logarithm of CO₂: each doubling adds about 3 °C, so 280→560 ppm and 560→1120 ppm give the same temperature step.',
      ],
      id: [
        'Cahaya tampak dari Matahari menembus udara dan memanaskan permukaan; permukaan mendingin dengan memancarkan inframerah.',
        'Suhu planet menetap saat energi keluar sama dengan energi masuk; tanpa gas rumah kaca suhu rata-rata Bumi sekitar −18 °C.',
        'Gas rumah kaca menyerap inframerah dan memancarkan sebagian kembali ke bawah, sehingga permukaan harus lebih hangat untuk mendorong energi yang sama keluar ke angkasa.',
        'Lebih banyak CO₂ berarti lebih banyak inframerah diserap dan permukaan lebih hangat; albedo lebih tinggi berarti lebih banyak sinar matahari dipantulkan dan permukaan lebih dingin.',
        'Pemanasan bertambah mengikuti logaritma CO₂: setiap penggandaan menambah sekitar 3 °C, sehingga 280→560 ppm dan 560→1120 ppm memberi lonjakan suhu yang sama.',
      ],
    },
    vocabulary: {
      en: [
        ['Infrared radiation', 'Invisible light with longer wavelengths than red, emitted by anything warm, including Earth\'s surface.'],
        ['Albedo', 'The fraction of sunlight a surface reflects; Earth\'s average is about 0.30, fresh snow about 0.8, open ocean about 0.06.'],
        ['Greenhouse gas', 'A gas that lets visible light through but absorbs infrared: water vapour, carbon dioxide, methane, nitrous oxide and ozone.'],
        ['Energy balance', 'The condition where energy absorbed from the Sun equals energy radiated to space; it sets a planet\'s average temperature.'],
        ['Parts per million (ppm)', 'A concentration unit: 420 ppm CO₂ means 420 molecules of CO₂ in every million molecules of air.'],
        ['Greenhouse effect', 'The warming of a planet\'s surface caused by greenhouse gases returning part of the outgoing infrared.'],
        ['Climate sensitivity', 'The long-term warming caused by doubling CO₂, estimated at about 3 °C for the real Earth including feedbacks.'],
      ],
      id: [
        ['Radiasi inframerah', 'Cahaya tak terlihat dengan panjang gelombang lebih panjang dari merah, dipancarkan oleh benda hangat apa pun, termasuk permukaan Bumi.'],
        ['Albedo', 'Bagian sinar matahari yang dipantulkan suatu permukaan; rata-rata Bumi sekitar 0,30, salju segar sekitar 0,8, laut terbuka sekitar 0,06.'],
        ['Gas rumah kaca', 'Gas yang meloloskan cahaya tampak tetapi menyerap inframerah: uap air, karbon dioksida, metana, dinitrogen oksida, dan ozon.'],
        ['Keseimbangan energi', 'Keadaan saat energi yang diserap dari Matahari sama dengan energi yang dipancarkan ke angkasa; inilah yang menentukan suhu rata-rata planet.'],
        ['Bagian per juta (ppm)', 'Satuan konsentrasi: 420 ppm CO₂ berarti ada 420 molekul CO₂ dalam setiap sejuta molekul udara.'],
        ['Efek rumah kaca', 'Pemanasan permukaan planet yang disebabkan gas rumah kaca mengembalikan sebagian inframerah yang keluar.'],
        ['Sensitivitas iklim', 'Pemanasan jangka panjang akibat penggandaan CO₂, diperkirakan sekitar 3 °C untuk Bumi sungguhan termasuk umpan balik.'],
      ],
    },
    misconceptions: {
      en: [
        ['The greenhouse effect is the same as the ozone hole.', 'They are different problems. Ozone high in the atmosphere blocks ultraviolet light; its thinning lets more UV reach the ground. The greenhouse effect is about infrared being trapped by gases such as CO₂ and water vapour, mainly lower down.'],
        ['CO₂ is only a tiny fraction of the air, so it cannot matter.', 'Nitrogen and oxygen, 99% of the air, are nearly transparent to infrared, so the small amount of CO₂ does almost all the absorbing at certain wavelengths. In the lab, the planet without any greenhouse gases ends at about −19 °C.'],
        ['The greenhouse effect is entirely harmful.', 'The natural greenhouse effect keeps Earth about 33 °C warmer than it would otherwise be, which is what makes liquid oceans possible. The problem is the extra warming from adding greenhouse gases faster than ecosystems and societies can adapt.'],
        ['Greenhouse gases work like the glass of a greenhouse.', 'A real greenhouse stays warm mostly because the glass stops warm air from rising and escaping. The atmospheric effect is about absorbing and re-emitting infrared radiation, not about blocking air flow; the name is a loose analogy.'],
      ],
      id: [
        ['Efek rumah kaca sama dengan lubang ozon.', 'Keduanya masalah yang berbeda. Ozon di atmosfer atas menghalangi sinar ultraviolet; menipisnya ozon membuat lebih banyak UV mencapai tanah. Efek rumah kaca menyangkut inframerah yang ditahan gas seperti CO₂ dan uap air, terutama di lapisan bawah.'],
        ['CO₂ hanya bagian sangat kecil dari udara, jadi tidak mungkin berpengaruh.', 'Nitrogen dan oksigen, 99% udara, hampir tembus terhadap inframerah, sehingga CO₂ yang sedikit itu melakukan hampir semua penyerapan pada panjang gelombang tertentu. Di lab, planet tanpa gas rumah kaca sama sekali berakhir di sekitar −19 °C.'],
        ['Efek rumah kaca sepenuhnya merugikan.', 'Efek rumah kaca alami menjaga Bumi sekitar 33 °C lebih hangat daripada seharusnya, dan inilah yang memungkinkan lautan tetap cair. Masalahnya adalah pemanasan tambahan karena gas rumah kaca ditambahkan lebih cepat daripada kemampuan ekosistem dan masyarakat untuk beradaptasi.'],
        ['Gas rumah kaca bekerja seperti kaca pada rumah kaca.', 'Rumah kaca sungguhan tetap hangat terutama karena kacanya mencegah udara hangat naik dan keluar. Efek di atmosfer menyangkut penyerapan dan pemancaran ulang radiasi inframerah, bukan penghalangan aliran udara; namanya hanya perumpamaan longgar.'],
      ],
    },
    realWorld: {
      en: [
        'Atmospheric CO₂ has risen from about 280 ppm before the industrial era to about 420 ppm today, measured continuously at Mauna Loa, Hawaii, since 1958.',
        'Venus has a thick atmosphere that is almost pure CO₂, and its surface temperature is about 460 °C, hot enough to melt lead, even though its clouds reflect most of the sunlight.',
        'The Moon has the same sunlight as Earth but no atmosphere, so its average surface temperature is far below 0 °C and swings by hundreds of degrees between day and night.',
        'Melting Arctic sea ice lowers Earth\'s albedo, because dark ocean absorbs sunlight that white ice used to reflect; change the sunlight reflected in the sim to see which way that pushes the temperature.',
      ],
      id: [
        'CO₂ di atmosfer naik dari sekitar 280 ppm sebelum era industri menjadi sekitar 420 ppm saat ini, diukur terus-menerus di Mauna Loa, Hawaii, sejak 1958.',
        'Venus memiliki atmosfer tebal yang hampir seluruhnya CO₂, dan suhu permukaannya sekitar 460 °C, cukup panas untuk melelehkan timbal, meskipun awannya memantulkan sebagian besar sinar matahari.',
        'Bulan menerima sinar matahari yang sama dengan Bumi tetapi tidak punya atmosfer, sehingga suhu permukaan rata-ratanya jauh di bawah 0 °C dan berayun ratusan derajat antara siang dan malam.',
        'Mencairnya es laut Arktik menurunkan albedo Bumi, karena laut yang gelap menyerap sinar matahari yang dulu dipantulkan es putih; ubah sinar Matahari yang dipantulkan di simulasi untuk melihat ke arah mana hal itu mendorong suhu.',
      ],
    },
    questions: {
      en: [
        { q: 'Without any greenhouse gases the lab ends at about −19 °C. Explain where this number comes from.', a: 'The surface then radiates straight to space, so it settles where its infrared equals the sunlight absorbed. 70% of 1361 W/m², spread over the whole globe (divided by 4), is about 238 W/m². A surface that sends out this much has about 255 K, which is −18 to −19 °C.' },
        { q: 'Raise the sunlight reflected from 30% to 60% and keep CO₂ fixed. Does the temperature go up or down, and why?', a: 'Down. At 60% only 40% of the sunlight warms the surface instead of 70%. With less energy coming in, the balance lies at a lower temperature. An Earth covered with ice would be very cold for this reason.' },
        { q: 'Going from 280 to 560 ppm raises the temperature by about 3 °C. How much more does going from 560 to 1120 ppm add, and why is it not twice as much?', a: 'Also about 3 °C. The warming grows with the logarithm of CO₂, so what matters is the ratio, not the number of ppm added: 560→1120 is another doubling, the same ratio as 280→560. Physically, the strongest CO₂ absorption bands are already nearly saturated, so adding more CO₂ only widens the edges of those bands, giving diminishing returns per ppm. (Venus, with a CO₂ atmosphere 90 times thicker than ours, still reaches 460 °C because its pressure and thickness put it far beyond this simple law.)' },
      ],
      id: [
        { q: 'Tanpa gas rumah kaca sama sekali, lab berakhir di sekitar −19 °C. Jelaskan dari mana angka ini berasal.', a: 'Permukaan lalu memancarkan langsung ke angkasa, sehingga menetap ketika inframerahnya sama dengan sinar Matahari yang diserap. 70% dari 1361 W/m², disebarkan ke seluruh bola Bumi (dibagi 4), sekitar 238 W/m². Permukaan yang memancarkan sebesar itu bersuhu sekitar 255 K, yaitu −18 sampai −19 °C.' },
        { q: 'Naikkan sinar Matahari yang dipantulkan dari 30% ke 60% dan jaga CO₂ tetap. Apakah suhu naik atau turun, dan mengapa?', a: 'Turun. Pada 60% hanya 40% sinar Matahari yang menghangatkan permukaan, bukan 70%. Dengan lebih sedikit energi yang masuk, keseimbangannya berada pada suhu lebih rendah. Bumi yang tertutup es akan sangat dingin karena alasan ini.' },
        { q: 'Naik dari 280 ke 560 ppm menaikkan suhu sekitar 3 °C. Berapa tambahan dari 560 ke 1120 ppm, dan mengapa bukan dua kali lipatnya?', a: 'Juga sekitar 3 °C. Pemanasan bertambah mengikuti logaritma CO₂, jadi yang penting adalah rasionya, bukan jumlah ppm yang ditambahkan: 560→1120 adalah penggandaan lagi, rasio yang sama dengan 280→560. Secara fisik, pita serapan CO₂ yang terkuat sudah hampir jenuh, sehingga CO₂ tambahan hanya melebarkan tepi pita itu dan hasilnya per ppm makin kecil. (Venus, dengan atmosfer CO₂ 90 kali lebih tebal dari kita, tetap mencapai 460 °C karena tekanan dan ketebalannya jauh melampaui hukum sederhana ini.)' },
      ],
    },
    quiz: {
      en: [
        { q: 'In year 0 of a run the sunlight absorbed is 238 W/m² and the infrared to space 192 W/m². What happens next?', options: [
          { text: 'The planet warms until both are 238 W/m²', why: 'More comes in than goes out. The warmer surface sends out more, until the two are equal.', right: true },
          { text: 'The planet warms for ever', why: 'With every degree more infrared leaves. The gain gets smaller and smaller and ends.' },
          { text: 'The planet cools until both are 192 W/m²', why: 'The sunlight absorbed does not depend on the temperature here. It stays at 238 W/m².' },
        ] },
        { q: 'In the lab 280, 560 and 1120 ppm end at 15, 18 and 21 °C. What would 840 ppm give?', options: [
          { text: '19.5 °C, exactly half way', why: '840 is half way between 560 and 1120, but the first extra ppm count more than the last.' },
          { text: 'About 19.8 °C', why: 'Most of the 3 °C comes early: 840 is 1.5 times 560, and that brings a little more than half of a doubling.', right: true },
          { text: '24 °C, three times as much as 280 ppm adds', why: 'The temperature does not grow in step with the ppm. What counts is how often the amount doubles.' },
        ] },
        { q: 'On a clear night the ground cools much faster than on a cloudy night. Which explanation fits the greenhouse effect?', options: [
          { text: 'Clouds reflect the moonlight to the ground', why: 'Moonlight carries far too little energy to matter.' },
          { text: 'Clouds produce heat', why: 'Clouds have no source of heat of their own. They absorb what comes from below and pass part of it back.' },
          { text: 'Clouds absorb infrared from the ground and send part of it back', why: 'They act like the layer in the sim: the ground loses energy more slowly.', right: true },
        ] },
      ],
      id: [
        { q: 'Pada tahun ke-0 sebuah percobaan, sinar Matahari yang diserap 238 W/m² dan inframerah ke angkasa 192 W/m². Apa yang terjadi selanjutnya?', options: [
          { text: 'Planet menghangat sampai keduanya 238 W/m²', why: 'Yang masuk lebih banyak daripada yang keluar. Permukaan yang lebih hangat memancarkan lebih banyak, sampai keduanya sama.', right: true },
          { text: 'Planet menghangat selamanya', why: 'Dengan setiap derajat, lebih banyak inframerah yang keluar. Kelebihannya makin kecil lalu habis.' },
          { text: 'Planet mendingin sampai keduanya 192 W/m²', why: 'Di sini sinar Matahari yang diserap tidak bergantung pada suhu. Nilainya tetap 238 W/m².' },
        ] },
        { q: 'Di lab 280, 560, dan 1120 ppm berakhir di 15, 18, dan 21 °C. Berapa hasil untuk 840 ppm?', options: [
          { text: '19,5 °C, tepat di tengah', why: '840 berada di tengah antara 560 dan 1120, tetapi tambahan ppm pertama lebih berpengaruh daripada yang terakhir.' },
          { text: 'Sekitar 19,8 °C', why: 'Sebagian besar dari 3 °C itu datang di awal: 840 adalah 1,5 kali 560, dan itu memberi sedikit lebih dari setengah penggandaan.', right: true },
          { text: '24 °C, tiga kali tambahan dari 280 ppm', why: 'Suhu tidak bertambah sebanding dengan ppm. Yang penting adalah berapa kali jumlahnya berlipat dua.' },
        ] },
        { q: 'Pada malam yang cerah, tanah mendingin jauh lebih cepat daripada pada malam berawan. Penjelasan mana yang cocok dengan efek rumah kaca?', options: [
          { text: 'Awan memantulkan cahaya bulan ke tanah', why: 'Cahaya bulan membawa energi yang jauh terlalu kecil untuk berpengaruh.' },
          { text: 'Awan menghasilkan panas', why: 'Awan tidak punya sumber panas sendiri. Awan menyerap yang datang dari bawah dan mengembalikan sebagiannya.' },
          { text: 'Awan menyerap inframerah dari tanah dan mengirim sebagiannya kembali', why: 'Awan bekerja seperti lapisan di simulasi: tanah kehilangan energi lebih lambat.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils explain a planet\'s temperature as a balance of energy flows and see how greenhouse gases shift it.',
        time: '80 minutes',
        before: 'Let water run into a sink with an open drain. Why does the level stop rising? What happens if you close the drain a little?',
        during: 'Always compare two numbers first: absorbed and to space. Only then look at the temperature. Remind pupils that 3 °C per doubling was put into the sim and is not a result of it.',
        after: 'Some pupils are worried about the climate. Let the class collect what people and countries already do, and what your school could do next.',
        answers: [
          '280 ppm: from −30 °C: −9.4 °C in year 2, 6.1 in year 5, 15.0 in year 20. From 0: 7.5, 12.4, 15.0. From 40: 26.3, 18.6, 15.0. Absorbed is always 238.2 W/m²; infrared to space moves towards it.',
          'Year 20 without greenhouse gases: −18.6 °C, with 280 ppm 15.0 °C. The gases warm us by about 33 °C.',
          '140, 280, 560, 1120, 2240 ppm: 12, 15, 18, 21, 24 °C. Every doubling adds 3 °C, as put into the sim.',
          'Air X ends at 19.5 °C: 800 ppm (780 to 820 is good).',
          '1% more reflected (31%): 14.0 °C, that is −1.0. 1% more Sun: 15.7 °C, that is +0.7. One percent of all sunlight reflected is more than one percent of the sunlight absorbed.',
          '560 ppm from 15 °C: in year 0 only 228.5 W/m² leave instead of 238.2. The surface warms to 18.0 °C, and then 238.2 leave again.',
          'Without greenhouse gases the sim gives −18.6 °C, books often −18 °C. The difference comes from rounding and the exact strength of the Sun.',
          'Try this 1: −18.6 °C. Try this 2: 15.0 °C both times. Try this 3: 15.0 and 16.7 °C.',
        ],
        listen: '“The gases trap the heat, so it can never get out.” Ask how much infrared goes to space in year 20, with little and with much CO₂.',
        oneDevice: 'Give three pupils the roles of sunlight, infrared up and infrared back. They hold up the numbers from the screen while the class predicts whether it gets warmer.',
      },
      id: {
        goal: 'Siswa menjelaskan suhu planet sebagai keseimbangan aliran energi dan melihat bagaimana gas rumah kaca menggesernya.',
        time: '80 menit',
        before: 'Alirkan air ke wastafel dengan lubang pembuangan terbuka. Mengapa airnya berhenti naik? Apa yang terjadi jika lubangnya sedikit ditutup?',
        during: 'Selalu bandingkan dua angka dahulu: yang diserap dan yang ke angkasa. Baru kemudian lihat suhunya. Ingatkan siswa bahwa 3 °C per penggandaan dimasukkan ke dalam simulasi dan bukan hasilnya.',
        after: 'Beberapa siswa cemas tentang iklim. Minta kelas mengumpulkan apa yang sudah dilakukan orang dan negara, dan apa yang bisa dilakukan sekolahmu selanjutnya.',
        answers: [
          '280 ppm: dari −30 °C: −9,4 °C pada tahun ke-2; 6,1 pada tahun ke-5; 15,0 pada tahun ke-20. Dari 0: 7,5; 12,4; 15,0. Dari 40: 26,3; 18,6; 15,0. Yang diserap selalu 238,2 W/m²; inframerah ke angkasa bergerak menuju nilai itu.',
          'Tahun ke-20 tanpa gas rumah kaca: −18,6 °C, dengan 280 ppm 15,0 °C. Gas-gas itu menghangatkan kita sekitar 33 °C.',
          '140, 280, 560, 1120, 2240 ppm: 12, 15, 18, 21, 24 °C. Setiap penggandaan menambah 3 °C, seperti yang dimasukkan ke simulasi.',
          'Udara X berakhir di 19,5 °C: 800 ppm (780 sampai 820 sudah baik).',
          'Pantulan 1% lebih banyak (31%): 14,0 °C, yaitu −1,0. Matahari 1% lebih kuat: 15,7 °C, yaitu +0,7. Satu persen dari seluruh sinar yang dipantulkan lebih besar daripada satu persen dari sinar yang diserap.',
          '560 ppm dari 15 °C: pada tahun ke-0 hanya 228,5 W/m² yang keluar, bukan 238,2. Permukaan menghangat sampai 18,0 °C, lalu 238,2 keluar lagi.',
          'Tanpa gas rumah kaca simulasi memberi −18,6 °C, buku sering menulis −18 °C. Bedanya berasal dari pembulatan dan kekuatan Matahari yang tepat.',
          'Coba ini 1: −18,6 °C. Coba ini 2: 15,0 °C pada keduanya. Coba ini 3: 15,0 dan 16,7 °C.',
        ],
        listen: '“Gas-gas itu memerangkap panas, jadi panas tidak bisa keluar.” Tanyakan berapa inframerah yang ke angkasa pada tahun ke-20, dengan sedikit dan banyak CO₂.',
        oneDevice: 'Beri tiga siswa peran sinar Matahari, inframerah ke atas, dan inframerah kembali. Mereka mengangkat angka dari layar sementara kelas menebak apakah planet menghangat.',
      },
    },
  },
};
