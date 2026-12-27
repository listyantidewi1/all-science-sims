// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Use A₁v₁ = A₂v₂ to find the speed of water in a narrow part.',
      'Measure how the pressure drop grows with the speed, and check it with Bernoulli’s equation.',
      'Explain with the pressures why water speeds up, and when it would boil.',
    ],
    id: [
      'Menggunakan A₁v₁ = A₂v₂ untuk mencari kelajuan air di bagian sempit.',
      'Mengukur bagaimana penurunan tekanan membesar bersama kelajuan, lalu memeriksanya dengan persamaan Bernoulli.',
      'Menjelaskan dengan tekanan mengapa air bertambah cepat, dan kapan air akan mendidih.',
    ],
  },
  tryThis: {
    en: [
      'Make B as wide as the rest of the pipe (1.00 m²). What do the three gauges show now?',
      'Set B to 0.20 m² and 100 kPa at A. Raise the speed at A until the water would boil. Which control can prevent it without slowing the water?',
      'Watch one column of dots pass through B at 0.20 m². Does it stay as long in B as in an equally long wide part?',
    ],
    id: [
      'Buat B selebar bagian pipa yang lain (1,00 m²). Apa yang ditunjukkan ketiga alat ukur sekarang?',
      'Atur B menjadi 0,20 m² dan 100 kPa di A. Naikkan kelajuan di A sampai air akan mendidih. Kendali mana yang bisa mencegahnya tanpa memperlambat air?',
      'Amati satu kolom titik yang melewati B pada 0,20 m². Apakah waktunya di B sama lama dengan di bagian lebar yang sama panjang?',
    ],
  },

  // "Learn" section: the physics behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'Water flowing steadily through a pipe cannot pile up anywhere: whatever volume enters one end each second must leave the other end. If the pipe narrows, the same volume per second has to pass through a smaller opening, so the water must move faster. This is the continuity equation, A1·v1 = A2·v2, where A is the cross-sectional area and v the speed. Halve the area and the speed doubles; squeeze it to a quarter and the speed is four times higher.',
        'Speeding the water up takes a force, and in a horizontal pipe the only thing that can provide it is a difference in pressure. The water entering the narrow section is pushed from behind by higher pressure than it feels ahead of it, so the pressure must be lower where the flow is faster. Bernoulli\'s equation makes this exact for an ideal fluid: P + ½·ρ·v² + ρ·g·h is the same at every point along a streamline. For a horizontal pipe the height term does not change, so P1 + ½·ρ·v1² = P2 + ½·ρ·v2², and the pressure drop in the throat is ΔP = ½·ρ·(v2² − v1²). It is really conservation of energy per unit volume: pressure energy is traded for kinetic energy.',
        'The simulation is a Venturi tube, 8 m long and round. The ends have a fixed area A₁ = 1 m², and a slider sets the area A₂ of the narrow part. You also choose the speed and the pressure at A. The water has a density of 1000 kg/m³. Each column of dots stands for the same volume of water, so the columns stand further apart where the pipe is narrow. The diameter is drawn to one scale: a quarter of the area has half the diameter. With A₂ = 0.5 m² and v₁ = 1 m/s, the speed at B is 2 m/s and the pressure falls by ½·1000·(4 − 1) = 1500 Pa, or 1.5 kPa. C is as wide as A, so the pressure there is the same as at A.',
        'This is the ideal version. Real water rubs against the wall and against itself, so the pressure falls steadily along any pipe, and the pressure at C stays below that at A. The model also leaves out whirls and has a horizontal pipe, so the ρ·g·h term does not change. Pressures here are absolute: 0 means a vacuum, and the open air is at about 100 kPa. At 20 °C water boils when the pressure falls below about 2.3 kPa. The sim then gives no reading, because water full of vapour bubbles no longer follows this simple equation.',
      ],
      id: [
        'Air yang mengalir tunak melalui pipa tidak bisa menumpuk di mana pun: volume yang masuk di satu ujung tiap detik harus keluar di ujung lain. Jika pipa menyempit, volume per detik yang sama harus melewati bukaan yang lebih kecil, sehingga air harus bergerak lebih cepat. Inilah persamaan kontinuitas, A1·v1 = A2·v2, dengan A luas penampang dan v kelajuan. Bagi dua luasnya, kelajuan menjadi dua kali lipat; perkecil menjadi seperempat, kelajuan menjadi empat kali lipat.',
        'Mempercepat air membutuhkan gaya, dan dalam pipa mendatar satu-satunya yang bisa menyediakannya adalah perbedaan tekanan. Air yang memasuki bagian sempit didorong dari belakang oleh tekanan yang lebih besar daripada yang dirasakannya di depan, sehingga tekanan harus lebih rendah di tempat aliran lebih cepat. Persamaan Bernoulli menjadikan ini tepat untuk fluida ideal: P + ½·ρ·v² + ρ·g·h bernilai sama di setiap titik sepanjang garis arus. Untuk pipa mendatar suku ketinggian tidak berubah, sehingga P1 + ½·ρ·v1² = P2 + ½·ρ·v2², dan penurunan tekanan di bagian sempit adalah ΔP = ½·ρ·(v2² − v1²). Ini sebenarnya kekekalan energi per satuan volume: energi tekanan ditukar dengan energi kinetik.',
        'Simulasi ini adalah tabung Venturi bundar sepanjang 8 m. Kedua ujungnya berluas tetap A₁ = 1 m², dan penggeser mengatur luas A₂ di bagian sempit. Kamu juga memilih kelajuan dan tekanan di A. Massa jenis airnya 1000 kg/m³. Setiap kolom titik mewakili volume air yang sama, jadi jarak antarkolom lebih besar di bagian yang sempit. Diameter digambar dengan satu skala: luas seperempat berarti diameter setengah. Dengan A₂ = 0,5 m² dan v₁ = 1 m/s, kelajuan di B adalah 2 m/s dan tekanan turun ½·1000·(4 − 1) = 1500 Pa, atau 1,5 kPa. C selebar A, sehingga tekanannya sama dengan di A.',
        'Ini adalah versi ideal. Air sungguhan bergesekan dengan dinding dan dengan dirinya sendiri, sehingga tekanan turun terus sepanjang pipa, dan tekanan di C tetap lebih rendah daripada di A. Model ini juga mengabaikan pusaran dan memakai pipa mendatar, sehingga suku ρ·g·h tidak berubah. Tekanan di sini adalah tekanan mutlak: 0 berarti hampa udara, dan udara terbuka sekitar 100 kPa. Pada 20 °C air mendidih jika tekanannya turun di bawah sekitar 2,3 kPa. Simulasi lalu tidak memberi bacaan, karena air yang penuh gelembung uap tidak lagi mengikuti persamaan sederhana ini.',
      ],
    },
    figure: {
      caption: {
        en: 'A Venturi tube with pressure taps. The water column in each standpipe shows the pressure: lower in the throat, where continuity forces the flow to speed up, and recovered at the wide exit in this ideal, frictionless model.',
        id: 'Tabung Venturi dengan keran tekanan. Kolom air di tiap pipa tegak menunjukkan tekanan: lebih rendah di leher, tempat kontinuitas memaksa aliran melaju, dan pulih di bagian keluar yang lebar pada model ideal tanpa gesekan ini.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Venturi tube with three pressure taps', 'Tabung Venturi dengan tiga keran tekanan')}">
  <style>text{font:11px system-ui,sans-serif;fill:currentColor}.w{fill:none;stroke:currentColor;stroke-width:2}.fl{fill:#3b82f6;opacity:.35}.ar{stroke:#10b981;stroke-width:2.4;fill:none}.t{font-size:10px;opacity:.8}</style>
  <path d="M30 80 L120 80 L150 100 L210 100 L240 80 L330 80 L330 160 L240 160 L210 140 L150 140 L120 160 L30 160 Z" class="fl"/>
  <path d="M30 80 L120 80 L150 100 L210 100 L240 80 L330 80" class="w"/>
  <path d="M30 160 L120 160 L150 140 L210 140 L240 160 L330 160" class="w"/>
  <rect x="68" y="24" width="14" height="56" class="w"/>
  <rect x="173" y="24" width="14" height="76" class="w"/>
  <rect x="278" y="24" width="14" height="56" class="w"/>
  <rect x="68" y="40" width="14" height="40" class="fl"/>
  <rect x="173" y="72" width="14" height="28" class="fl"/>
  <rect x="278" y="40" width="14" height="40" class="fl"/>
  <line x1="60" y1="40" x2="300" y2="40" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity=".5"/>
  <text x="304" y="44" class="t">P1</text>
  <text x="192" y="76" class="t" fill="#ef4444">P2 ${L('lower', 'lebih rendah')}</text>
  <line x1="46" y1="120" x2="76" y2="120" class="ar" marker-end="url(#a)"/>
  <line x1="152" y1="120" x2="206" y2="120" class="ar" marker-end="url(#a)"/>
  <line x1="256" y1="120" x2="286" y2="120" class="ar" marker-end="url(#a)"/>
  <text x="60" y="176" text-anchor="middle" class="t">A1, v1</text>
  <text x="180" y="156" text-anchor="middle" class="t">A2, v2</text>
  <text x="300" y="176" text-anchor="middle" class="t">A1, v1</text>
  <text x="30" y="198" class="t">${L('continuity:', 'kontinuitas:')} A1·v1 = A2·v2  ${L('→ narrower means faster', '→ lebih sempit berarti lebih cepat')}</text>
  <text x="30" y="214" class="t">${L('Bernoulli (horizontal):', 'Bernoulli (mendatar):')} P1 + ½·ρ·v1² = P2 + ½·ρ·v2²</text>
  <text x="30" y="230" class="t">${L('faster flow, lower pressure: ΔP = ½·ρ·(v2² − v1²)', 'aliran lebih cepat, tekanan lebih rendah: ΔP = ½·ρ·(v2² − v1²)')}</text>
  <defs><marker id="a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Continuity: for an incompressible fluid the volume flow rate A·v is the same everywhere along the pipe, so a narrower section means faster flow.',
        'Bernoulli: along a streamline of an ideal fluid, P + ½·ρ·v² + ρ·g·h is constant; it expresses conservation of energy per unit volume.',
        'In a horizontal pipe, faster flow means lower pressure: the pressure difference is what accelerates the fluid into the throat.',
        'Halving the area doubles the speed and quadruples the kinetic energy term, so the pressure drop grows with the square of the speed.',
        'The equation assumes steady, non-viscous, incompressible flow; real pipes always lose some pressure to friction.',
      ],
      id: [
        'Kontinuitas: untuk fluida tak termampatkan, debit A·v sama di setiap titik sepanjang pipa, sehingga bagian yang lebih sempit berarti aliran lebih cepat.',
        'Bernoulli: sepanjang garis arus fluida ideal, P + ½·ρ·v² + ρ·g·h bernilai tetap; ini menyatakan kekekalan energi per satuan volume.',
        'Dalam pipa mendatar, aliran lebih cepat berarti tekanan lebih rendah: perbedaan tekananlah yang mempercepat fluida memasuki leher.',
        'Membagi dua luas penampang menggandakan kelajuan dan melipatempatkan suku energi kinetik, sehingga penurunan tekanan bertambah sebanding dengan kuadrat kelajuan.',
        'Persamaan ini mengasumsikan aliran tunak, tak kental, dan tak termampatkan; pipa sungguhan selalu kehilangan sebagian tekanan karena gesekan.',
      ],
    },
    vocabulary: {
      en: [
        ['Volume flow rate', 'The volume of fluid passing a cross-section per second, equal to A·v; measured in m³/s.'],
        ['Continuity equation', 'A1·v1 = A2·v2: the flow rate is the same at every cross-section of a full pipe.'],
        ['Pressure (P)', 'Force per unit area exerted by the fluid, in pascals (Pa); 1 kPa = 1000 Pa.'],
        ['Dynamic pressure', 'The term ½·ρ·v², the kinetic energy of the fluid per unit volume.'],
        ['Streamline', 'The path a small parcel of fluid follows in steady flow; Bernoulli\'s equation holds along it.'],
        ['Venturi tube', 'A pipe with a smooth constriction, used to measure flow rate from the pressure drop in the throat.'],
        ['Ideal fluid', 'A fluid with no viscosity and constant density, which Bernoulli\'s equation assumes.'],
        ['Cavitation', 'The formation of vapour bubbles when a liquid\'s pressure falls to its vapour pressure. The sim warns you when this would happen.'],
      ],
      id: [
        ['Debit', 'Volume fluida yang melewati suatu penampang per detik, sama dengan A·v; diukur dalam m³/s.'],
        ['Persamaan kontinuitas', 'A1·v1 = A2·v2: debit sama di setiap penampang pipa yang terisi penuh.'],
        ['Tekanan (P)', 'Gaya per satuan luas yang diberikan fluida, dalam pascal (Pa); 1 kPa = 1000 Pa.'],
        ['Tekanan dinamis', 'Suku ½·ρ·v², energi kinetik fluida per satuan volume.'],
        ['Garis arus', 'Lintasan yang diikuti sebagian kecil fluida dalam aliran tunak; persamaan Bernoulli berlaku di sepanjangnya.'],
        ['Tabung Venturi', 'Pipa dengan penyempitan mulus, dipakai untuk mengukur debit dari penurunan tekanan di lehernya.'],
        ['Fluida ideal', 'Fluida tanpa viskositas dan dengan massa jenis tetap, seperti yang diasumsikan persamaan Bernoulli.'],
        ['Kavitasi', 'Terbentuknya gelembung uap ketika tekanan zat cair turun sampai tekanan uapnya. Simulasi memberi peringatan jika ini akan terjadi.'],
      ],
    },
    misconceptions: {
      en: [
        ['Squeezing the pipe raises the pressure in the narrow part, like pinching a hose.', 'Pinching a hose raises the pressure upstream of the pinch, but inside the fast-moving throat the pressure is lower. The sim\'s middle gauge always reads less than the end gauges.'],
        ['Fast-moving fluid "pushes harder", so its pressure must be higher.', 'Pressure is the force the fluid exerts sideways on the walls or a probe, not its momentum. In steady flow the fluid had to be pushed by higher pressure behind it to get fast, so fast flow goes with low pressure.'],
        ['Halving the area halves the pressure.', 'Halving the area doubles the speed; the pressure then drops by ½·ρ·(v2² − v1²), which depends on the speeds, not simply on the areas. With v1 = 1 m/s that is only 1.5 kPa out of 100 kPa.'],
        ['Bernoulli\'s equation works for any pipe flow.', 'It holds for ideal, steady, streamline flow. Viscous friction, turbulence and pumps or turbines in the line all break the simple constant, which is why engineers add loss terms.'],
      ],
      id: [
        ['Menyempitkan pipa menaikkan tekanan di bagian sempit, seperti menjepit selang.', 'Menjepit selang menaikkan tekanan di hulu jepitan, tetapi di dalam leher yang alirannya cepat tekanannya justru lebih rendah. Pengukur tengah di sim selalu menunjukkan nilai lebih kecil daripada pengukur di ujung.'],
        ['Fluida yang bergerak cepat "mendorong lebih keras", jadi tekanannya pasti lebih tinggi.', 'Tekanan adalah gaya yang diberikan fluida ke samping pada dinding atau alat ukur, bukan momentumnya. Dalam aliran tunak, fluida harus didorong oleh tekanan lebih tinggi di belakangnya agar menjadi cepat, sehingga aliran cepat berpasangan dengan tekanan rendah.'],
        ['Membagi dua luas penampang membagi dua tekanan.', 'Membagi dua luas menggandakan kelajuan; tekanan lalu turun sebesar ½·ρ·(v2² − v1²), yang bergantung pada kelajuan, bukan langsung pada luas. Dengan v1 = 1 m/s penurunannya hanya 1,5 kPa dari 100 kPa.'],
        ['Persamaan Bernoulli berlaku untuk semua aliran pipa.', 'Ia berlaku untuk aliran ideal, tunak, dan mengikuti garis arus. Gesekan kental, turbulensi, serta pompa atau turbin dalam saluran semuanya merusak nilai tetap yang sederhana itu; karena itulah insinyur menambahkan suku kehilangan.'],
      ],
    },
    realWorld: {
      en: [
        'Venturi flow meters in water mains and chemical plants measure flow rate from the pressure drop in a constriction, exactly as the sim\'s gauges do.',
        'A carburettor and a perfume atomizer use the low pressure in a fast air stream to draw liquid up a tube and mix it into the air.',
        'Aircraft wings and racing-car spoilers are shaped so that air moves at different speeds over their two surfaces, producing a pressure difference and therefore lift or downforce.',
        'Doctors measure the speed of the blood in a narrowed heart valve with ultrasound, and work out the pressure drop across the valve from that speed.',
      ],
      id: [
        'Pengukur aliran Venturi pada pipa air utama dan pabrik kimia mengukur debit dari penurunan tekanan di sebuah penyempitan, persis seperti pengukur di sim.',
        'Karburator dan penyemprot parfum memanfaatkan tekanan rendah dalam aliran udara cepat untuk menyedot cairan lewat pipa kecil dan mencampurnya ke udara.',
        'Sayap pesawat dan sayap mobil balap dibentuk agar udara bergerak dengan kelajuan berbeda di kedua permukaannya, menghasilkan perbedaan tekanan dan karenanya gaya angkat atau gaya tekan ke bawah.',
        'Dokter mengukur kelajuan darah di katup jantung yang menyempit dengan ultrasonografi, lalu menghitung penurunan tekanan di katup itu dari kelajuannya.',
      ],
    },
    questions: {
      en: [
        { q: 'With v1 = 1 m/s and P1 = 100 kPa, set A2 = 0.25 m². Predict the throat speed and pressure, then check the middle gauge.', a: 'Continuity: v2 = v1·A1/A2 = 1·1/0.25 = 4 m/s. Bernoulli: P2 = 100000 − ½·1000·(16 − 1) = 100000 − 7500 = 92.5 kPa.' },
        { q: 'Keep A2 = 0.5 m² and raise v1 from 1 to 2 m/s. By what factor does the pressure drop in the throat change?', a: 'At v1 = 1 m/s, v2 = 2 m/s and ΔP = 500·(4 − 1) = 1.5 kPa. At v1 = 2 m/s, v2 = 4 m/s and ΔP = 500·(16 − 4) = 6 kPa. Doubling the inlet speed quadruples the pressure drop, because both speeds double and the drop depends on their squares.' },
        { q: 'Why does the sim\'s exit gauge read the same as the inlet gauge, and why would a real pipe disagree?', a: 'The exit has the same area as the inlet, so continuity gives the same speed and Bernoulli gives the same pressure. A real fluid loses energy to viscous friction along the walls, so the exit pressure is lower than the inlet pressure; the sim ignores viscosity.' },
      ],
      id: [
        { q: 'Dengan v1 = 1 m/s dan P1 = 100 kPa, atur A2 = 0,25 m². Prediksi kelajuan dan tekanan di leher, lalu periksa pengukur tengah.', a: 'Kontinuitas: v2 = v1·A1/A2 = 1·1/0,25 = 4 m/s. Bernoulli: P2 = 100000 − ½·1000·(16 − 1) = 100000 − 7500 = 92,5 kPa.' },
        { q: 'Pertahankan A2 = 0,5 m² dan naikkan v1 dari 1 ke 2 m/s. Berapa kali lipat perubahan penurunan tekanan di leher?', a: 'Pada v1 = 1 m/s, v2 = 2 m/s dan ΔP = 500·(4 − 1) = 1,5 kPa. Pada v1 = 2 m/s, v2 = 4 m/s dan ΔP = 500·(16 − 4) = 6 kPa. Menggandakan kelajuan masuk melipatempatkan penurunan tekanan, karena kedua kelajuan menjadi dua kali lipat dan penurunannya bergantung pada kuadratnya.' },
        { q: 'Mengapa pengukur keluar di sim menunjukkan nilai yang sama dengan pengukur masuk, dan mengapa pipa sungguhan tidak demikian?', a: 'Bagian keluar berluas sama dengan bagian masuk, sehingga kontinuitas memberi kelajuan yang sama dan Bernoulli memberi tekanan yang sama. Fluida nyata kehilangan energi karena gesekan kental di sepanjang dinding, sehingga tekanan keluar lebih rendah dari tekanan masuk; sim mengabaikan viskositas.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Set the area at B to 0.50 m², the speed at A to 3 m/s and the pressure at A to 100 kPa. What do you read at B?', options: [
          { text: '6.00 m/s and 86.5 kPa', why: 'Yes. Half the area gives twice the speed, and ½ · 1000 · (36 − 9) = 13 500 Pa.', right: true },
          { text: '6.00 m/s and 200 kPa', why: 'The pressure does not double with the speed. Higher pressure at B would slow the water down.' },
          { text: '1.50 m/s and 103.4 kPa', why: 'That is what happens in a part that is twice as wide, not half as wide.' },
        ] },
        { q: 'Water speeds up between A and B. What pushes it forward?', options: [
          { text: 'The walls squeeze it, so the pressure at B is higher.', why: 'A higher pressure in front would push the water back.' },
          { text: 'Nothing, water keeps its own speed.', why: 'The speed changes, so a force is needed.' },
          { text: 'The pressure behind it is higher than the pressure in front.', why: 'Yes. The difference gives a net force towards the narrow part.', right: true },
        ] },
        { q: 'You hold two sheets of paper 5 cm apart, hanging down, and blow a steady stream between them. They move towards each other. Which explanation fits the pipe?', options: [
          { text: 'Your breath is warm, and warm air pulls.', why: 'Air cannot pull, and the papers also move with cold air.' },
          { text: 'Between the papers the pressure drops a little below that of the still air outside, which pushes them together.', why: 'Yes. As at B, the air is squeezed through a gap that narrows, speeds up there, and has a lower pressure.', right: true },
          { text: 'Your breath raises the pressure between the papers.', why: 'A higher pressure in between would push them apart.' },
        ] },
      ],
      id: [
        { q: 'Atur luas di B menjadi 0,50 m², kelajuan di A 3 m/s, dan tekanan di A 100 kPa. Berapa yang terbaca di B?', options: [
          { text: '6,00 m/s dan 86,5 kPa', why: 'Benar. Luas setengahnya memberi kelajuan dua kali, dan ½ · 1000 · (36 − 9) = 13.500 Pa.', right: true },
          { text: '6,00 m/s dan 200 kPa', why: 'Tekanan tidak ikut menjadi dua kali. Tekanan lebih tinggi di B justru memperlambat air.' },
          { text: '1,50 m/s dan 103,4 kPa', why: 'Itu terjadi di bagian yang dua kali lebih luas, bukan setengahnya.' },
        ] },
        { q: 'Air bertambah cepat dari A ke B. Apa yang mendorongnya maju?', options: [
          { text: 'Dinding menjepitnya, sehingga tekanan di B lebih tinggi.', why: 'Tekanan yang lebih tinggi di depan akan mendorong air ke belakang.' },
          { text: 'Tidak ada, air mempertahankan kelajuannya sendiri.', why: 'Kelajuannya berubah, jadi diperlukan gaya.' },
          { text: 'Tekanan di belakangnya lebih tinggi daripada tekanan di depannya.', why: 'Benar. Selisihnya menghasilkan gaya total ke arah bagian sempit.', right: true },
        ] },
        { q: 'Kamu memegang dua lembar kertas yang menggantung berjarak 5 cm, lalu meniup terus di antaranya. Keduanya saling mendekat. Penjelasan mana yang sesuai dengan pipa tadi?', options: [
          { text: 'Napasmu hangat, dan udara hangat menarik.', why: 'Udara tidak bisa menarik, dan kertas juga bergerak dengan udara dingin.' },
          { text: 'Tekanan di antara kertas turun sedikit di bawah tekanan udara diam di luar, yang mendorong keduanya merapat.', why: 'Benar. Seperti di B, udara melewati celah yang menyempit, bertambah cepat di sana, dan tekanannya lebih rendah.', right: true },
          { text: 'Napasmu menaikkan tekanan di antara kertas.', why: 'Tekanan yang lebih tinggi di antaranya akan mendorong keduanya menjauh.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils see that a pressure difference speeds the water up, and that the drop follows the square of the speed.',
        time: '35 minutes',
        before: 'Let every pupil vote for the gauge with the lowest pressure. Most choose the wide parts, because the narrow part feels squeezed.',
        during: 'First let pupils find the rule for the speed from area × speed. Then ask in which direction the pressures push a slice of water between A and B.',
        after: 'Compare the drops at 1, 2 and 4 m/s. Doubling the flow makes the drop four times larger. Then write the drop as ½ρ(v₂² − v₁²).',
        answers: [
          'With 1 m/s at A, areas of 1.00, 0.50, 0.25 and 0.20 m² give 1, 2, 4 and 5 m/s at B, and 100.0, 98.5, 92.5 and 88.0 kPa.',
          'With 0.50 m², speeds of 1, 2 and 4 m/s at A give drops of 1.5, 6.0 and 24.0 kPa.',
          'Try this 1: all three gauges show the same pressure.',
          'Try this 2: the warning comes at 2.90 m/s. A higher pressure at A prevents it.',
          'Try this 3: no. At B the water is five times as fast, so it needs a fifth of the time.',
        ],
        listen: '“Fast water has a lot of pressure.” Fast water does push hard when something stops it. Ask what a gauge in the side wall shows while the water flows past.',
        oneDevice: 'Cover the readout and pause the picture. Pupils draw the three hands of the gauges on paper before you uncover them.',
      },
      id: {
        goal: 'Siswa melihat bahwa perbedaan tekanan mempercepat air, dan bahwa penurunannya mengikuti kuadrat kelajuan.',
        time: '35 menit',
        before: 'Minta setiap siswa memilih alat ukur dengan tekanan terendah. Kebanyakan memilih bagian lebar, karena bagian sempit terasa terjepit.',
        during: 'Mula-mula minta siswa menemukan aturan kelajuan dari luas × kelajuan. Lalu tanyakan ke arah mana tekanan mendorong sepotong air di antara A dan B.',
        after: 'Bandingkan penurunan pada 1, 2, dan 4 m/s. Aliran dua kali lipat membuat penurunannya empat kali lipat. Lalu tuliskan penurunan itu sebagai ½ρ(v₂² − v₁²).',
        answers: [
          'Dengan 1 m/s di A, luas 1,00; 0,50; 0,25; dan 0,20 m² memberi 1, 2, 4, dan 5 m/s di B, serta 100,0; 98,5; 92,5; dan 88,0 kPa.',
          'Dengan 0,50 m², kelajuan 1, 2, dan 4 m/s di A memberi penurunan 1,5; 6,0; dan 24,0 kPa.',
          'Coba ini 1: ketiga alat ukur menunjukkan tekanan yang sama.',
          'Coba ini 2: peringatan muncul pada 2,90 m/s. Tekanan lebih tinggi di A mencegahnya.',
          'Coba ini 3: tidak. Di B air lima kali lebih cepat, jadi waktunya hanya seperlima.',
        ],
        listen: '“Air yang cepat tekanannya besar.” Air yang cepat memang mendorong kuat jika dihentikan. Tanyakan apa yang ditunjukkan alat ukur di dinding samping saat air mengalir lewat.',
        oneDevice: 'Tutup bacaan dan jeda gambarnya. Siswa menggambar ketiga jarum alat ukur di kertas sebelum kamu membukanya.',
      },
    },
  },
};
