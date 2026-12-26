// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Identify acidic, neutral, and basic solutions using pH values, indicator colours, and ion balance.',
      'Compare the transition ranges of five laboratory indicators and natural red cabbage juice.',
      'Relate each step on the pH scale to a tenfold change in [H⁺] and [OH⁻] concentrations.',
      'Combine results from more than one indicator to narrow down the pH of an unknown solution.',
    ],
    id: [
      'Mengidentifikasi larutan asam, netral, dan basa dari nilai pH, warna indikator, dan imbangan ion.',
      'Membandingkan rentang perubahan warna lima indikator laboratorium dan ekstrak alami kubis ungu.',
      'Menghubungkan setiap langkah pada skala pH dengan perubahan sepuluh kali lipat pada konsentrasi [H⁺] dan [OH⁻].',
      'Menggabungkan hasil lebih dari satu indikator untuk mempersempit perkiraan pH larutan yang tidak dikenal.',
    ],
  },
  tryThis: {
    en: [
      'Pick "Universal indicator" and click the everyday buttons from Lemon juice to Bleach. Which solutions have [H⁺] larger than [OH⁻], which have them equal, and which have [OH⁻] larger?',
      'Set pH to 2.0, then 3.0, then 4.0, and watch [H⁺] below the picture each time. By what factor does [H⁺] change when pH rises by 1, and when it rises by 2?',
      'An unknown sample turns methyl orange yellow and bromothymol blue yellow. Use the sim to narrow down its pH range. Which everyday solution fits both clues?',
    ],
    id: [
      'Pilih "Indikator universal" lalu klik tombol larutan sehari-hari dari Air lemon sampai Pemutih. Larutan mana yang memiliki [H⁺] lebih besar daripada [OH⁻], mana yang sama besar, dan mana yang [OH⁻]-nya lebih besar?',
      'Atur pH ke 2,0, lalu 3,0, kemudian 4,0, dan amati nilai [H⁺] di bawah gambar setiap kali. Menjadi berapa kali lipat [H⁺] saat pH naik 1 satuan, dan saat naik 2 satuan?',
      'Suatu sampel tak dikenal mengubah metil jingga menjadi kuning dan bromtimol biru menjadi kuning. Gunakan simulasi untuk mempersempit rentang pH-nya. Larutan sehari-hari mana yang cocok dengan kedua petunjuk itu?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'Acids such as lemon juice and vinegar release hydrogen ions (H⁺) in water; bases such as baking soda and soap reduce H⁺ and raise hydroxide ions (OH⁻). The pH scale is a compact way to describe how acidic or basic a solution is, running from 0 (very acidic) through 7 (neutral, where [H⁺] equals [OH⁻]) to 14 (very basic). At 25 °C, the ion concentrations in mol/L follow [H⁺] = 10^(−pH) and [OH⁻] = 10^(−(14 − pH)), so their product is always 1.0 × 10⁻¹⁴. Each step of 1 pH unit changes [H⁺] by a factor of 10: a solution at pH 3 has 100 times more H⁺ ions than one at pH 5.',
        'Because tasting or touching an unknown liquid is unsafe, chemists use indicators. An indicator is a dye molecule that can exist in two forms — one with an H⁺ ion attached and one without — and each form has a different colour. The switch happens over a narrow transition range (about 1.5 to 3 pH units) that is unique to each dye: methyl orange turns from red to yellow between pH 3.1 and 4.4, bromothymol blue from yellow through green to blue between 6.0 and 7.6, litmus from red through purple to blue between 4.5 and 8.3, and phenolphthalein from colourless to pink between 8.2 and 10.0.',
        'Some indicators change colour many times across the whole scale. Universal indicator blends several laboratory dyes so you see a continuous rainbow from red (pH 0–2) through green (pH 7) to violet (pH 13–14). Red cabbage juice is a natural indicator from anthocyanin pigments in the leaves: it turns red around pH 2, purple in neutral water (pH 7), blue-green around pH 10, and yellow around pH 13.',
        'In this simulation you set the pH with the slider, click directly on the pH ruler, or pick an everyday preset, then switch between all six indicators. Beside the beaker, a logarithmic bar chart compares [H⁺] and [OH⁻], while the readout underneath gives exact concentrations in mol/L together with clear text labels for acidic, neutral, or basic and the observed colour name. Try keeping the same pH while switching indicators to see why an indicator only gives useful detail near its own transition range.',
        'Like every school model, this sim simplifies a few real-world details. All concentrations are calculated for pure water equilibrium at 25 °C, where neutral pH is exactly 7.0; at warmer temperatures the neutral pH of pure water shifts slightly downward. The sim shows pH only, not acid strength or concentration — a dilute strong acid and a concentrated weak acid can have the exact same pH and indicator colour. Real indicator colours also look slightly different on paper strips than in a beaker, phenolphthalein slowly fades in very concentrated base above pH 13, and household liquids such as coffee, soap, and bleach vary from brand to brand.',
      ],
      id: [
        'Asam seperti air lemon dan cuka melepaskan ion hidrogen (H⁺) di dalam air; basa seperti soda kue dan sabun mengurangi H⁺ dan meningkatkan ion hidroksida (OH⁻). Skala pH adalah cara ringkas untuk menyatakan seberapa asam atau basa suatu larutan, dari 0 (sangat asam) lewat 7 (netral, saat [H⁺] sama dengan [OH⁻]) sampai 14 (sangat basa). Pada suhu 25 °C, konsentrasi ion dalam mol/L mengikuti [H⁺] = 10^(−pH) dan [OH⁻] = 10^(−(14 − pH)), sehingga hasil kalinya selalu 1,0 × 10⁻¹⁴. Setiap perubahan 1 satuan pH mengubah [H⁺] sebesar faktor 10: larutan pH 3 memiliki ion H⁺ 100 kali lebih banyak daripada larutan pH 5.',
        'Karena mencicipi atau menyentuh cairan yang tidak dikenal berbahaya, kimiawan memakai indikator. Indikator adalah molekul zat warna yang dapat berada dalam dua bentuk — satu mengikat ion H⁺ dan satu melepasnya — dan tiap bentuk punya warna berbeda. Pergantian warna ini terjadi dalam rentang perubahan sempit (trayek pH, sekitar 1,5 sampai 3 satuan pH) yang khas bagi tiap zat: metil jingga berubah dari merah ke kuning pada pH 3,1–4,4, bromtimol biru dari kuning lewat hijau ke biru pada 6,0–7,6, lakmus dari merah lewat ungu ke biru pada 4,5–8,3, dan fenolftalein dari tak berwarna ke merah muda pada 8,2–10,0.',
        'Beberapa indikator berubah warna berkali-kali di sepanjang skala pH. Indikator universal mencampur beberapa zat warna laboratorium sehingga memberi spektrum warna dari merah (pH 0–2) lewat hijau (pH 7) sampai ungu tua (pH 13–14). Ekstrak kubis ungu adalah indikator alami dari pigmen antosianin pada daunnya: berwarna merah sekitar pH 2, ungu dalam air netral (pH 7), biru kehijauan sekitar pH 10, dan kuning sekitar pH 13.',
        'Di simulasi ini kamu mengatur pH dengan slider, mengklik langsung garis skala pH, atau memilih contoh larutan sehari-hari, lalu mengganti keenam indikatornya. Di samping gelas kimia, diagram batang berskala logaritmik membandingkan [H⁺] dan [OH⁻], sedangkan angka di bawah gambar menampilkan konsentrasi tepat dalam mol/L lengkap dengan label teks asam, netral, atau basa dan nama warna teramati. Coba pertahankan satu pH sambil mengganti indikator agar terlihat bahwa indikator hanya memberi informasi rinci di sekitar rentang perubahannya sendiri.',
        'Seperti semua model sekolah, simulasi ini menyederhanakan beberapa hal di dunia nyata. Semua konsentrasi dihitung untuk kesetimbangan air pada 25 °C, saat pH netral tepat 7,0; jika suhu lebih tinggi, pH netral air murni bergeser sedikit ke bawah. Simulasi ini hanya menunjukkan pH, bukan kekuatan atau konsentrasi zat — asam kuat yang encer dan asam lemah yang pekat bisa punya pH dan warna indikator yang persis sama. Warna indikator sungguhan juga tampak sedikit berbeda pada kertas uji dibanding gelas kimia, fenolftalein perlahan memudar pada basa sangat pekat di atas pH 13, dan pH bahan rumah tangga seperti kopi, sabun, atau pemutih bisa berbeda antarmerek.',
      ],
    },
    figure: {
      caption: {
        en: 'Transition ranges of four single-transition indicators and natural red cabbage juice on the pH 0–14 scale. Outside its fade zone, a single-transition indicator stays stuck at one colour and only tells you whether pH lies below or above that zone.',
        id: 'Rentang perubahan (trayek pH) empat indikator satu-rentang dan indikator alami kubis ungu pada skala pH 0–14. Di luar zona peralihannya, indikator satu-rentang tetap pada satu warna dan hanya memberi tahu apakah pH berada di bawah atau di atas zona itu.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const X = (p) => (20 + (p / 14) * 340).toFixed(1);
        const W = (a, b) => (((b - a) / 14) * 340).toFixed(1);
        const ticks = [0, 2, 4, 6, 8, 10, 12, 14]
          .map((p) => `<line x1="${X(p)}" y1="34" x2="${X(p)}" y2="38" class="m"/><text x="${X(p)}" y="49" class="s c">${p}</text>`)
          .join('');
        return `
<svg viewBox="0 0 380 278" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Transition ranges of methyl orange, bromothymol blue, litmus, phenolphthalein, and natural red cabbage on the pH 0 to 14 scale', 'Rentang perubahan metil jingga, bromtimol biru, lakmus, fenolftalein, dan kubis ungu alami pada skala pH 0 sampai 14')}">
  <style>text{font:11px system-ui,sans-serif;fill:currentColor}.m{fill:none;stroke:currentColor;stroke-width:1.2;opacity:.5}.s{font-size:10.5px;opacity:.85}.n{font-size:11px;font-weight:700}.c{text-anchor:middle}.r{text-anchor:end}</style>
  <defs>
    <linearGradient id="ph-scale"><stop offset="0" stop-color="#dc2626"/><stop offset=".25" stop-color="#f97316"/><stop offset=".38" stop-color="#eab308"/><stop offset=".5" stop-color="#22a559"/><stop offset=".68" stop-color="#2563eb"/><stop offset="1" stop-color="#6d28d9"/></linearGradient>
    <linearGradient id="ph-mo"><stop offset="0" stop-color="#d93025"/><stop offset=".5" stop-color="#ee7622"/><stop offset="1" stop-color="#eab308"/></linearGradient>
    <linearGradient id="ph-btb"><stop offset="0" stop-color="#eab308"/><stop offset=".55" stop-color="#22a559"/><stop offset="1" stop-color="#2563eb"/></linearGradient>
    <linearGradient id="ph-lit"><stop offset="0" stop-color="#d63434"/><stop offset=".5" stop-color="#86489c"/><stop offset="1" stop-color="#2d6cd6"/></linearGradient>
    <linearGradient id="ph-pp"><stop offset="0" stop-color="#d82b91" stop-opacity="0"/><stop offset=".5" stop-color="#f29bc4"/><stop offset="1" stop-color="#d82b91"/></linearGradient>
    <linearGradient id="ph-cab"><stop offset="0" stop-color="#c81d25"/><stop offset=".14" stop-color="#dc2626"/><stop offset=".32" stop-color="#b43284"/><stop offset=".5" stop-color="#7b2cbf"/><stop offset=".61" stop-color="#2563eb"/><stop offset=".71" stop-color="#109b8d"/><stop offset=".82" stop-color="#65b83b"/><stop offset=".93" stop-color="#eab308"/><stop offset="1" stop-color="#eab308"/></linearGradient>
  </defs>
  <text x="20" y="16" class="s">${L('Acidic (&lt; 7)', 'Asam (&lt; 7)')}</text>
  <text x="${X(7)}" y="16" class="s c">${L('Neutral (7)', 'Netral (7)')}</text>
  <text x="360" y="16" class="s r">${L('Basic (&gt; 7)', 'Basa (&gt; 7)')}</text>
  <rect x="20" y="22" width="340" height="12" rx="2" fill="url(#ph-scale)"/>
  <line x1="${X(7)}" y1="20" x2="${X(7)}" y2="256" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 3" opacity=".45"/>
  ${ticks}
  <text x="20" y="66" class="n">${L('Methyl orange (3.1–4.4)', 'Metil jingga (3,1–4,4)')}</text>
  <rect x="20" y="71" width="${W(0, 3.1)}" height="9" fill="#d93025"/>
  <rect x="${X(3.1)}" y="71" width="${W(3.1, 4.4)}" height="9" fill="url(#ph-mo)"/>
  <rect x="${X(4.4)}" y="71" width="${W(4.4, 14)}" height="9" fill="#eab308"/>
  <text x="20" y="92" class="s">${L('red', 'merah')}</text>
  <text x="360" y="92" class="s r">${L('yellow', 'kuning')}</text>
  <text x="20" y="110" class="n">${L('Bromothymol blue (6.0–7.6)', 'Bromtimol biru (6,0–7,6)')}</text>
  <rect x="20" y="115" width="${W(0, 6.0)}" height="9" fill="#eab308"/>
  <rect x="${X(6.0)}" y="115" width="${W(6.0, 7.6)}" height="9" fill="url(#ph-btb)"/>
  <rect x="${X(7.6)}" y="115" width="${W(7.6, 14)}" height="9" fill="#2563eb"/>
  <text x="20" y="136" class="s">${L('yellow', 'kuning')}</text>
  <text x="${X(7)}" y="136" class="s c">${L('green', 'hijau')}</text>
  <text x="360" y="136" class="s r">${L('blue', 'biru')}</text>
  <text x="20" y="154" class="n">${L('Litmus (4.5–8.3)', 'Lakmus (4,5–8,3)')}</text>
  <rect x="20" y="159" width="${W(0, 4.5)}" height="9" fill="#d63434"/>
  <rect x="${X(4.5)}" y="159" width="${W(4.5, 8.3)}" height="9" fill="url(#ph-lit)"/>
  <rect x="${X(8.3)}" y="159" width="${W(8.3, 14)}" height="9" fill="#2d6cd6"/>
  <text x="20" y="180" class="s">${L('red', 'merah')}</text>
  <text x="${X(6.4)}" y="180" class="s c">${L('purple', 'ungu')}</text>
  <text x="360" y="180" class="s r">${L('blue', 'biru')}</text>
  <text x="20" y="198" class="n">${L('Phenolphthalein (8.2–10.0)', 'Fenolftalein (8,2–10,0)')}</text>
  <rect x="20" y="203" width="${W(0, 8.2)}" height="9" class="m"/>
  <rect x="${X(8.2)}" y="203" width="${W(8.2, 10.0)}" height="9" fill="url(#ph-pp)"/>
  <rect x="${X(10.0)}" y="203" width="${W(10.0, 14)}" height="9" fill="#d82b91"/>
  <text x="20" y="224" class="s">${L('colourless', 'tak berwarna')}</text>
  <text x="360" y="224" class="s r">${L('pink', 'merah muda')}</text>
  <text x="20" y="242" class="n">${L('Red cabbage, natural (full scale)', 'Kubis ungu, alami (seluruh skala)')}</text>
  <rect x="20" y="247" width="340" height="9" rx="2" fill="url(#ph-cab)"/>
  <text x="${X(2)}" y="269" class="s c">${L('red', 'merah')}</text>
  <text x="${X(7)}" y="269" class="s c">${L('purple', 'ungu')}</text>
  <text x="${X(10)}" y="269" class="s c">${L('blue-green', 'biru-hijau')}</text>
  <text x="360" y="269" class="s r">${L('yellow', 'kuning')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'At 25 °C, pH below 7 is acidic ([H⁺] > [OH⁻]), pH 7 is neutral ([H⁺] = [OH⁻] = 1.00 × 10⁻⁷ mol/L), and pH above 7 is basic ([OH⁻] > [H⁺]).',
        'Each step of 1 pH unit changes [H⁺] and [OH⁻] by a factor of 10 in opposite directions, while [H⁺] × [OH⁻] stays fixed at 1.0 × 10⁻¹⁴.',
        'An indicator is a dye that changes colour when its molecule gains or loses an H⁺ ion.',
        'Every single-transition indicator has its own narrow transition range; outside that range its colour stays constant.',
        'Universal indicator (a blend of lab dyes) and natural red cabbage juice change colour across the whole pH scale, making them useful for estimating unknown samples.',
      ],
      id: [
        'Pada 25 °C, pH di bawah 7 bersifat asam ([H⁺] > [OH⁻]), pH 7 netral ([H⁺] = [OH⁻] = 1,00 × 10⁻⁷ mol/L), dan pH di atas 7 bersifat basa ([OH⁻] > [H⁺]).',
        'Setiap langkah 1 satuan pH mengubah [H⁺] dan [OH⁻] sepuluh kali lipat berlawanan arah, sedangkan hasil kali [H⁺] × [OH⁻] tetap 1,0 × 10⁻¹⁴.',
        'Indikator adalah zat warna yang berubah warna saat molekulnya menerima atau melepaskan ion H⁺.',
        'Setiap indikator satu-rentang memiliki trayek pH sempit sendiri; di luar rentang itu warnanya tidak berubah lagi.',
        'Indikator universal (campuran zat warna lab) dan ekstrak alami kubis ungu berubah warna di seluruh skala pH, sehingga berguna untuk memperkirakan sampel yang belum diketahui.',
      ],
    },
    vocabulary: {
      en: [
        ['Acid', 'A substance that increases H⁺ ions in water; acidic solutions have pH below 7 and [H⁺] > [OH⁻].'],
        ['Base', 'A substance that reduces H⁺ ions and raises OH⁻ ions in water; basic solutions have pH above 7. A base dissolved in water is also called an alkali.'],
        ['pH', 'A scale from 0 to 14 measuring hydrogen ion concentration via [H⁺] = 10^(−pH) mol/L; lower pH means higher [H⁺].'],
        ['Neutral', 'Neither acidic nor basic: pH 7.0 at 25 °C, where [H⁺] = [OH⁻] = 1.00 × 10⁻⁷ mol/L.'],
        ['Hydrogen & hydroxide ions (H⁺, OH⁻)', 'The two water-related ions whose balance decides whether a solution is acidic, neutral, or basic.'],
        ['Indicator', 'A coloured substance that changes colour depending on pH because it gains or loses H⁺ ions.'],
        ['Transition range', 'The span of pH values over which an indicator gradually changes from one colour to another.'],
        ['Natural indicator', 'A pH-sensitive pigment extracted from plants, such as anthocyanin in red cabbage juice (red at pH 2, purple at pH 7, blue-green at pH 10, yellow at pH 13).'],
      ],
      id: [
        ['Asam', 'Zat yang meningkatkan ion H⁺ di dalam air; larutan asam memiliki pH di bawah 7 dan [H⁺] > [OH⁻].'],
        ['Basa', 'Zat yang mengurangi ion H⁺ dan meningkatkan ion OH⁻ di dalam air; larutan basa memiliki pH di atas 7. Basa yang larut dalam air disebut juga alkali.'],
        ['pH', 'Skala dari 0 sampai 14 yang menyatakan konsentrasi ion hidrogen melalui [H⁺] = 10^(−pH) mol/L; makin kecil pH berarti [H⁺] makin besar.'],
        ['Netral', 'Tidak asam dan tidak basa: pH 7,0 pada 25 °C, saat [H⁺] = [OH⁻] = 1,00 × 10⁻⁷ mol/L.'],
        ['Ion hidrogen & hidroksida (H⁺, OH⁻)', 'Dua ion penyusun kesetimbangan air yang perbandingannya menentukan apakah larutan asam, netral, atau basa.'],
        ['Indikator', 'Zat warna yang warnanya berubah menurut pH karena molekulnya menerima atau melepas ion H⁺.'],
        ['Rentang perubahan (trayek pH)', 'Selang nilai pH saat suatu indikator berubah bertahap dari satu warna ke warna lain.'],
        ['Indikator alami', 'Pigmen peka pH yang diekstrak dari tumbuhan, misalnya antosianin pada kubis ungu (merah di pH 2, ungu di pH 7, biru kehijauan di pH 10, kuning di pH 13).'],
      ],
    },
    misconceptions: {
      en: [
        ['pH 2 is only slightly more acidic than pH 4.', 'It has 100 times more hydrogen ions. Every 1-unit drop in pH multiplies [H⁺] by 10, so a drop of 2 units multiplies [H⁺] by 10 × 10 = 100.'],
        ['If an indicator does not change colour, the solution must be neutral.', 'It only means the pH lies outside that indicator\'s transition range. Phenolphthalein is colourless at pH 2, pH 7, and pH 8 alike; you need another indicator to tell them apart.'],
        ['A low pH always means a strong acid, and a high pH always means a strong base.', 'pH depends on both strength and concentration. A very dilute strong acid can have pH 4, while a concentrated weak acid can have pH 2.'],
        ['The indicator is what makes the solution acidic or basic.', 'The indicator only reports the pH already present. Chemists add only a few drops so the indicator does not shift the sample\'s pH.'],
      ],
      id: [
        ['pH 2 hanya sedikit lebih asam daripada pH 4.', 'pH 2 memiliki ion hidrogen 100 kali lebih banyak. Setiap penurunan 1 satuan pH mengalikan [H⁺] dengan 10, sehingga turun 2 satuan berarti 10 × 10 = 100 kali lipat.'],
        ['Jika indikator tidak berubah warna, larutannya pasti netral.', 'Itu hanya berarti pH berada di luar trayek pH indikator tersebut. Fenolftalein sama-sama tak berwarna pada pH 2, pH 7, dan pH 8; kamu perlu indikator lain untuk membedakannya.'],
        ['pH rendah selalu berarti asam kuat, dan pH tinggi selalu berarti basa kuat.', 'pH bergantung pada kekuatan sekaligus konsentrasi. Asam kuat yang sangat encer bisa ber-pH 4, sedangkan asam lemah yang pekat bisa ber-pH 2.'],
        ['Indikatorlah yang membuat larutan menjadi asam atau basa.', 'Indikator hanya melaporkan pH yang sudah ada. Kimiawan hanya menambahkan beberapa tetes agar indikator tidak menggeser pH sampel.'],
      ],
    },
    realWorld: {
      en: [
        'Red cabbage juice (and other plant extracts like turmeric or hibiscus) works as a kitchen pH indicator: red in vinegar, purple in water, blue-green in soapy water, and yellow in strong cleaners.',
        'Swimming pool and aquarium test kits use indicator dyes such as phenol red or bromothymol blue to keep water near pH 7.4 — comfortable for eyes and safe for fish.',
        'Farmers and gardeners test soil pH because crops absorb nutrients best in narrow pH windows; hydrangea flowers even bloom blue in acidic soil and pink in basic soil.',
        'In laboratory titrations, chemists add base to acid drop by drop and use phenolphthalein\'s crisp colourless-to-pink shift to spot the endpoint.',
      ],
      id: [
        'Ekstrak kubis ungu (serta bahan dapur lain seperti kunyit atau kembang sepatu) bisa menjadi indikator pH alami di rumah: merah dalam cuka, ungu dalam air, biru kehijauan dalam air sabun, dan kuning dalam pembersih basa kuat.',
        'Alat uji kolam renang dan akuarium memakai zat warna indikator seperti fenol merah atau bromtimol biru untuk menjaga air dekat pH 7,4 agar nyaman di mata dan aman bagi ikan.',
        'Petani dan pekebun menguji pH tanah karena tanaman menyerap unsur hara paling baik pada rentang pH tertentu; bunga hortensia bahkan mekar biru di tanah asam dan merah muda di tanah basa.',
        'Dalam titrasi di laboratorium, kimiawan menambahkan basa ke asam tetes demi tetes dan memanfaatkan perubahan tajam fenolftalein dari tak berwarna ke merah muda untuk menandai titik akhir.',
      ],
    },
    questions: {
      en: [
        { q: 'A solution turns methyl orange yellow and leaves phenolphthalein colourless. What can you say about its pH?', a: 'It is at least 4.4 (otherwise methyl orange would be red or orange) and at most 8.2 (otherwise phenolphthalein would turn pink). So the pH lies between 4.4 and 8.2: weakly acidic, neutral, or slightly basic. Testing with bromothymol blue (6.0–7.6) narrows it down further.' },
        { q: 'Vinegar has pH 2.4 and lemon juice has pH 2.0. Why can litmus not tell them apart, and which indicators in the sim can?', a: 'Both 2.0 and 2.4 lie far below litmus\'s transition range (4.5–8.3), so litmus stays solid red in both. Universal indicator shows a slight shift from red toward red-orange, or a pH meter measures the exact difference.' },
        { q: 'How many times larger is [H⁺] at pH 3.0 than at pH 5.0, and what happens to [OH⁻] over the same change?', a: 'At pH 3.0, [H⁺] = 1.00 × 10⁻³ mol/L, which is 100 times larger than at pH 5.0 (1.00 × 10⁻⁵ mol/L). Meanwhile [OH⁻] drops by the exact same factor of 100, from 1.00 × 10⁻⁹ to 1.00 × 10⁻¹¹ mol/L.' },
      ],
      id: [
        { q: 'Sebuah larutan mengubah metil jingga menjadi kuning dan membiarkan fenolftalein tak berwarna. Apa yang bisa kamu simpulkan tentang pH-nya?', a: 'pH-nya paling sedikit 4,4 (jika tidak, metil jingga akan merah atau jingga) dan paling tinggi 8,2 (jika tidak, fenolftalein akan merah muda). Jadi pH berada antara 4,4 dan 8,2: bisa asam lemah, netral, atau sedikit basa. Pengujian dengan bromtimol biru (6,0–7,6) dapat mempersempitnya lebih jauh.' },
        { q: 'Cuka ber-pH 2,4 dan air lemon ber-pH 2,0. Mengapa lakmus tidak bisa membedakannya, dan alat apa yang bisa?', a: 'Baik 2,0 maupun 2,4 jauh di bawah trayek pH lakmus (4,5–8,3), sehingga lakmus sama-sama merah pekat pada keduanya. Indikator universal menunjukkan pergeseran kecil dari merah ke merah jingga, atau pH meter dapat mengukur selisihnya secara tepat.' },
        { q: 'Berapa kali lebih besar [H⁺] pada pH 3,0 dibanding pH 5,0, dan bagaimana perubahan [OH⁻] pada selang yang sama?', a: 'Pada pH 3,0, [H⁺] = 1,00 × 10⁻³ mol/L, yaitu 100 kali lebih besar daripada pH 5,0 (1,00 × 10⁻⁵ mol/L). Sebaliknya, [OH⁻] turun dengan faktor 100 yang sama, dari 1,00 × 10⁻⁹ menjadi 1,00 × 10⁻¹¹ mol/L.' },
      ],
    },
    quiz: {
      en: [
        {
          q: 'Use the sim: click "Vinegar (pH 2.4)" and check the readout below the picture. What is [H⁺] in vinegar?',
          options: [
            { text: '2.4 × 10⁻¹ mol/L', why: 'pH is the negative exponent of 10, not the number in front. For pH 2.4, you compute 10^(−2.4), not 2.4 × 10⁻¹.' },
            { text: '3.98 × 10⁻³ mol/L', right: true, why: 'Right. Because pH 2.4 lies between 2 and 3, [H⁺] = 10^(−2.4) = 3.98 × 10⁻³ mol/L, between 10⁻² and 10⁻³ mol/L.' },
            { text: '2.51 × 10⁻¹² mol/L', why: 'That is [OH⁻], the hydroxide ion concentration. In an acidic liquid like vinegar, [H⁺] is much larger than [OH⁻].' },
            { text: '1.00 × 10⁻² mol/L', why: 'That is [H⁺] for lemon juice at pH 2.0. Because vinegar has a higher pH (2.4), its [H⁺] is smaller.' },
          ],
        },
        {
          q: 'A student adds phenolphthalein to an unknown clear liquid and it stays colourless. What can the student safely conclude?',
          options: [
            { text: 'The liquid must be neutral (pH 7).', why: 'Phenolphthalein is also colourless in acids such as lemon juice (pH 2) and in weakly basic solutions up to pH 8.2.' },
            { text: 'The liquid must be acidic (pH below 7).', why: 'Pure water (pH 7.0) and mildly basic solutions up to pH 8.2 also keep phenolphthalein colourless.' },
            { text: 'Its pH is 8.2 or lower; another indicator is needed to tell whether it is acidic, neutral, or slightly basic.', right: true, why: 'Right. Below its transition range (8.2–10.0), phenolphthalein stays fixed at colourless and only tells you pH ≤ 8.2.' },
            { text: 'The indicator has gone bad and stopped working.', why: 'Colourless is phenolphthalein\'s normal form below pH 8.2, not a sign that the dye failed.' },
          ],
        },
        {
          q: 'Rainwater near a factory measures pH 4, while clean rainwater measures pH 6. How do their [H⁺] concentrations compare?',
          options: [
            { text: 'The pH 4 rain has 2 times more [H⁺] than the pH 6 rain.', why: 'The pH scale is logarithmic, not linear. Each step of 1 pH unit multiplies [H⁺] by 10, not by 1.' },
            { text: 'The pH 4 rain has 20 times more [H⁺] than the pH 6 rain.', why: 'Two tenfold steps multiply together: 10 × 10 = 100, not 2 × 10 = 20.' },
            { text: 'The pH 6 rain has 100 times more [H⁺], because 6 is larger than 4.', why: 'Higher pH means fewer hydrogen ions, not more: pH 6 is 10⁻⁶ mol/L while pH 4 is 10⁻⁴ mol/L.' },
            { text: 'The pH 4 rain has 100 times more [H⁺] than the pH 6 rain.', right: true, why: 'Right. Lower pH means more H⁺, and dropping 2 pH units increases [H⁺] by 10 × 10 = 100 times (10⁻⁴ vs 10⁻⁶ mol/L).' },
          ],
        },
        {
          q: 'At home you add drops of an unknown kitchen cleaner to red cabbage juice (purple in pure water), and it turns blue-green. What is the cleaner?',
          options: [
            { text: 'Basic (around pH 10), similar to soapy water.', right: true, why: 'Right. Red cabbage juice is red in acid (pH 2), purple in neutral water (pH 7), blue-green in moderate base (pH 10), and yellow in strong base (pH 13).' },
            { text: 'Neutral (pH 7), because green always means neutral.', why: 'Green marks pH 7 for universal indicator and bromothymol blue, but red cabbage juice is purple at pH 7 and blue-green around pH 10.' },
            { text: 'Acidic (around pH 2), similar to lemon juice.', why: 'In acidic liquids around pH 2, red cabbage juice turns red, not blue-green.' },
          ],
        },
      ],
      id: [
        {
          q: 'Pakai simulasi: klik "Cuka (pH 2,4)" lalu baca angka di bawah gambar. Berapa nilai [H⁺] dalam cuka?',
          options: [
            { text: '2,4 × 10⁻¹ mol/L', why: 'pH adalah pangkat negatif dari 10, bukan angka di depan. Untuk pH 2,4, kamu menghitung 10^(−2,4), bukan 2,4 × 10⁻¹.' },
            { text: '3,98 × 10⁻³ mol/L', right: true, why: 'Benar. Karena pH 2,4 terletak di antara 2 dan 3, [H⁺] = 10^(−2,4) = 3,98 × 10⁻³ mol/L, yaitu di antara 10⁻² dan 10⁻³ mol/L.' },
            { text: '2,51 × 10⁻¹² mol/L', why: 'Itu adalah [OH⁻], konsentrasi ion hidroksida. Dalam cairan asam seperti cuka, [H⁺] jauh lebih besar daripada [OH⁻].' },
            { text: '1,00 × 10⁻² mol/L', why: 'Itu [H⁺] untuk air lemon pada pH 2,0. Karena cuka punya pH lebih tinggi (2,4), nilai [H⁺]-nya lebih kecil.' },
          ],
        },
        {
          q: 'Seorang siswa meneteskan fenolftalein ke cairan bening yang tak dikenal, dan cairannya tetap tak berwarna. Apa kesimpulan yang tepat?',
          options: [
            { text: 'Cairan itu pasti netral (pH 7).', why: 'Fenolftalein juga tak berwarna dalam asam seperti air lemon (pH 2) dan larutan basa lemah sampai pH 8,2.' },
            { text: 'Cairan itu pasti asam (pH di bawah 7).', why: 'Air murni (pH 7,0) dan larutan agak basa sampai pH 8,2 juga membuat fenolftalein tetap tak berwarna.' },
            { text: 'pH-nya 8,2 atau lebih rendah; perlu indikator lain untuk mengetahui apakah cairan itu asam, netral, atau sedikit basa.', right: true, why: 'Benar. Di bawah trayek pH-nya (8,2–10,0), fenolftalein tetap tak berwarna dan hanya memberi tahu bahwa pH ≤ 8,2.' },
            { text: 'Indikatornya sudah rusak dan tidak bekerja.', why: 'Tak berwarna adalah bentuk normal fenolftalein di bawah pH 8,2, bukan tanda zat warna rusak.' },
          ],
        },
        {
          q: 'Air hujan dekat pabrik ber-pH 4, sedangkan air hujan bersih ber-pH 6. Bagaimana perbandingan konsentrasi [H⁺] keduanya?',
          options: [
            { text: 'Hujan pH 4 memiliki [H⁺] 2 kali lebih banyak daripada hujan pH 6.', why: 'Skala pH bersifat logaritmik, bukan linear. Setiap penurunan 1 satuan pH mengalikan [H⁺] dengan 10, bukan menambah 1.' },
            { text: 'Hujan pH 4 memiliki [H⁺] 20 kali lebih banyak daripada hujan pH 6.', why: 'Dua langkah faktor sepuluh saling dikalikan: 10 × 10 = 100, bukan 2 × 10 = 20.' },
            { text: 'Hujan pH 6 memiliki [H⁺] 100 kali lebih banyak, karena 6 lebih besar daripada 4.', why: 'pH lebih tinggi berarti ion hidrogen lebih sedikit, bukan lebih banyak: pH 6 adalah 10⁻⁶ mol/L sedangkan pH 4 adalah 10⁻⁴ mol/L.' },
            { text: 'Hujan pH 4 memiliki [H⁺] 100 kali lebih banyak daripada hujan pH 6.', right: true, why: 'Benar. pH lebih rendah berarti H⁺ lebih banyak, dan turun 2 satuan pH menaikkan [H⁺] sebesar 10 × 10 = 100 kali (10⁻⁴ dibanding 10⁻⁶ mol/L).' },
          ],
        },
        {
          q: 'Di rumah kamu meneteskan pembersih dapur tak dikenal ke ekstrak kubis ungu (ungu di air murni), lalu warnanya menjadi biru kehijauan. Bersifat apakah pembersih itu?',
          options: [
            { text: 'Basa (sekitar pH 10), mirip air sabun.', right: true, why: 'Benar. Ekstrak kubis ungu berwarna merah dalam asam (pH 2), ungu dalam air netral (pH 7), biru kehijauan dalam basa sedang (pH 10), dan kuning dalam basa kuat (pH 13).' },
            { text: 'Netral (pH 7), karena warna hijau selalu berarti netral.', why: 'Hijau menandakan pH 7 pada indikator universal dan bromtimol biru, tetapi kubis ungu berwarna ungu pada pH 7 dan biru kehijauan sekitar pH 10.' },
            { text: 'Asam (sekitar pH 2), mirip air lemon.', why: 'Dalam cairan asam sekitar pH 2, ekstrak kubis ungu berubah menjadi merah, bukan biru kehijauan.' },
          ],
        },
      ],
    },
    teacher: {
      en: {
        goal: 'Students discover that every indicator has its own working pH transition range, relate each pH unit to a tenfold shift in [H⁺] and [OH⁻], and combine indicators to estimate unknown pH values.',
        time: 'One lesson of 40–45 minutes for the prediction, lab table (phenolphthalein vs red cabbage), and discussion; add 15 minutes for "Try this" and the quiz (or assign the quiz as homework).',
        before: [
          'Show two clear liquids (water and vinegar) and ask: "Could you tell which is acidic just by looking?" Introduce why indicators are used instead of tasting or touching.',
          'Have every student write down their prediction for phenolphthalein vs red cabbage at pH 2, 4, 7, 9, and 12 before touching the controls. Do not reveal transition ranges yet.',
        ],
        during: [
          'Let pairs work through Lab Steps 1–4: one student sets pH and indicator while the other checks the colour name, acidic/neutral/basic badge, and [H⁺] readout before pressing Record.',
          'Prompt during Step 2: "At pH 2, 4, and 7 phenolphthalein looks identical — does that mean those three liquids have the same [H⁺]?" Point students to the log-scale ion bars and readout.',
          'During Step 3 (Red cabbage), remind students that purple — not green — is neutral for red cabbage juice.',
        ],
        after: [
          'Compare class conclusions on the board: why a single-transition dye (like phenolphthalein or methyl orange) is sharp for a specific target pH, while a broad-range indicator (universal or red cabbage) maps the whole scale.',
          'Optional hands-on extension: steep chopped red cabbage in hot water for 10 minutes, strain the purple liquid, and test vinegar, tap water, baking soda solution, and soapy water to match the sim colours.',
        ],
        answers: [
          'Prediction: Phenolphthalein cannot separate pH 2 from pH 7 (colourless in both), though it separates pH 9 (pale pink) from pH 12 (pink). Red cabbage separates both pairs: pH 2 red vs pH 7 purple, and pH 9 blue vs pH 12 green-yellow (pH 10 blue-green, pH 13 yellow).',
          'Lab, Phenolphthalein: pH 2.0 (Acidic, Colourless, 1.00 × 10⁻² mol/L), pH 4.0 (Acidic, Colourless, 1.00 × 10⁻⁴), pH 7.0 (Neutral, Colourless, 1.00 × 10⁻⁷), pH 9.0 (Basic, Pale pink, 1.00 × 10⁻⁹), pH 12.0 (Basic, Pink, 1.00 × 10⁻¹²). Transition span: pH 8.2–10.0.',
          'Lab, Red cabbage (natural): pH 2.0 Red, pH 4.0 Red-violet, pH 7.0 Purple, pH 9.0 Blue, pH 10.0 Blue-green, pH 12.0 Green-yellow, pH 13.0 Yellow (with the same [H⁺] values at each pH).',
          'Try this 1 (Universal indicator): [H⁺] > [OH⁻] in Lemon juice (pH 2, Red), Vinegar (pH 2.4, Red-orange), and Coffee (pH 5, Yellow); equal in Pure water (pH 7, Green, 1.00 × 10⁻⁷ mol/L each); [OH⁻] > [H⁺] in Baking soda (pH 9, Blue), Soap (pH 10, Blue), and Bleach (pH 12.5, Violet).',
          'Try this 2: [H⁺] drops from 1.00 × 10⁻² (pH 2.0) to 1.00 × 10⁻³ (pH 3.0) to 1.00 × 10⁻⁴ mol/L (pH 4.0) — a factor of 10 smaller per +1 pH, and 100 times smaller for +2 pH.',
          'Try this 3: Methyl orange yellow means pH ≥ 4.4; bromothymol blue yellow means pH ≤ 6.0. Overlap is pH 4.4–6.0, which matches Coffee (pH 5).',
        ],
        listen: '"Phenolphthalein is colourless, so the liquid must be neutral" (ask them to test Lemon juice at pH 2 and read [H⁺]). Also "pH 4 is twice as acidic as pH 2" or "green always means neutral" (compare Universal vs Red cabbage at pH 7 and pH 10).',
        oneDevice: 'Project the sim to the class. Before switching to each new pH in the lab table, ask students to vote on whether the colour will change or stay the same. Have one volunteer operate the slider and read the [H⁺] value aloud while two students record the class table on the board.',
      },
      id: {
        goal: 'Siswa menemukan bahwa setiap indikator memiliki rentang perubahan pH (trayek pH) sendiri, menghubungkan tiap satuan pH dengan perubahan sepuluh kali lipat pada [H⁺] dan [OH⁻], serta menggabungkan indikator untuk memperkirakan pH sampel tak dikenal.',
        time: 'Satu jam pelajaran (40–45 menit) untuk prediksi, tabel lab (fenolftalein vs kubis ungu), dan diskusi; tambah 15 menit untuk "Coba ini" dan "Uji dirimu" (atau berikan kuis sebagai tugas rumah).',
        before: [
          'Tunjukkan dua cairan bening (air dan cuka) lalu tanyakan: "Bisakah kita tahu mana yang asam hanya dengan melihatnya?" Jelaskan mengapa indikator dipakai alih-alih mencicipi atau menyentuh.',
          'Minta setiap siswa menulis prediksi untuk fenolftalein vs kubis ungu pada pH 2, 4, 7, 9, dan 12 sebelum menyentuh simulasi. Jangan sebutkan trayek pH-nya dulu.',
        ],
        during: [
          'Minta siswa bekerja berpasangan pada Langkah Lab 1–4: satu mengatur pH dan indikator, satu membaca nama warna, label asam/netral/basa, serta nilai [H⁺] sebelum menekan Catat.',
          'Tanyakan pada Langkah 2: "Pada pH 2, 4, dan 7 fenolftalein tampak sama — apakah artinya ketiga larutan itu punya [H⁺] yang sama?" Arahkan siswa melihat diagram batang logaritmik dan angka di bawah gambar.',
          'Pada Langkah 3 (Kubis ungu), ingatkan siswa bahwa warna netral kubis ungu adalah ungu, bukan hijau.',
        ],
        after: [
          'Bandingkan kesimpulan kelas di papan tulis: mengapa indikator satu-rentang (seperti fenolftalein atau metil jingga) tajam untuk target pH tertentu, sedangkan indikator spektrum luas (universal atau kubis ungu) memetakan seluruh skala.',
          'Kegiatan lanjutan opsional: rendam irisan kubis ungu dalam air panas selama 10 menit, saring air ungunya, lalu uji cuka, air keran, larutan soda kue, dan air sabun untuk mencocokkan warnanya dengan simulasi.',
        ],
        answers: [
          'Prediksi: Fenolftalein tidak bisa membedakan pH 2 dari pH 7 (sama-sama tak berwarna), tetapi membedakan pH 9 (merah muda pucat) dari pH 12 (merah muda). Kubis ungu membedakan keduanya: pH 2 merah vs pH 7 ungu, dan pH 9 biru vs pH 12 hijau kekuningan (pH 10 biru kehijauan, pH 13 kuning).',
          'Lab, Fenolftalein: pH 2,0 (Asam, Tak berwarna, 1,00 × 10⁻² mol/L), pH 4,0 (Asam, Tak berwarna, 1,00 × 10⁻⁴), pH 7,0 (Netral, Tak berwarna, 1,00 × 10⁻⁷), pH 9,0 (Basa, Merah muda pucat, 1,00 × 10⁻⁹), pH 12,0 (Basa, Merah muda, 1,00 × 10⁻¹²). Rentang perubahan: pH 8,2–10,0.',
          'Lab, Kubis ungu (alami): pH 2,0 Merah, pH 4,0 Merah keunguan, pH 7,0 Ungu, pH 9,0 Biru, pH 10,0 Biru kehijauan, pH 12,0 Hijau kekuningan, pH 13,0 Kuning (dengan nilai [H⁺] yang sama pada tiap pH).',
          'Coba ini 1 (Indikator universal): [H⁺] > [OH⁻] pada Air lemon (pH 2, Merah), Cuka (pH 2,4, Merah jingga), dan Kopi (pH 5, Kuning); sama besar pada Air murni (pH 7, Hijau, masing-masing 1,00 × 10⁻⁷ mol/L); [OH⁻] > [H⁺] pada Soda kue (pH 9, Biru), Sabun (pH 10, Biru), dan Pemutih (pH 12,5, Ungu tua).',
          'Coba ini 2: [H⁺] turun dari 1,00 × 10⁻² (pH 2,0) menjadi 1,00 × 10⁻³ (pH 3,0) lalu 1,00 × 10⁻⁴ mol/L (pH 4,0) — menjadi sepersepuluh setiap naik 1 satuan pH, dan seperseratus untuk kenaikan 2 satuan pH.',
          'Coba ini 3: Metil jingga kuning berarti pH ≥ 4,4; bromtimol biru kuning berarti pH ≤ 6,0. Irisannya adalah pH 4,4–6,0, yang cocok dengan Kopi (pH 5).',
        ],
        listen: '"Fenolftalein tak berwarna, jadi larutannya pasti netral" (minta siswa menguji Air lemon pada pH 2 dan membaca [H⁺]). Juga "pH 2 dua kali lebih asam dari pH 4" atau "hijau selalu berarti netral" (bandingkan Indikator universal dengan Kubis ungu pada pH 7 dan pH 10).',
        oneDevice: 'Proyeksikan simulasi ke layar kelas. Sebelum berpindah ke tiap pH baru di tabel lab, minta siswa mengangkat tangan untuk menebak apakah warnanya berubah atau tetap. Minta satu siswa menggeser slider dan membacakan nilai [H⁺] keras-keras sementara dua siswa mencatat tabel kelas di papan tulis.',
      },
    },
  },
};
