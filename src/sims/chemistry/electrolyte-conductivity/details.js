export default {
  objectives: {
    en: [
      'Sort solutions by how well they conduct and explain the groups with particles.',
      'Tell apart a weak electrolyte and a dilute one.',
      'Estimate which share of an acid is split into ions.',
    ],
    id: [
      'Mengelompokkan larutan menurut daya hantarnya dan menjelaskan kelompoknya dengan partikel.',
      'Membedakan elektrolit lemah dari larutan encer.',
      'Memperkirakan bagian asam yang terurai menjadi ion.',
    ],
  },
  tryThis: {
    en: [
      'Which gives more current: acetic acid with 1 mol/L or hydrochloric acid with 0.001 mol/L? Which of them is the strong acid?',
      'How many times better does tap water conduct than pure water?',
      'Ammonia with the dissolved particles shown: how many of the 80 units are split at 0.001, 0.01 and 0.1 mol/L?',
    ],
    id: [
      'Mana yang arusnya lebih besar: asam asetat 1 mol/L atau asam klorida 0,001 mol/L? Mana yang asam kuat?',
      'Berapa kali lebih baik air keran menghantar dibandingkan air murni?',
      'Amonia dengan partikel terlarut ditampilkan: berapa dari 80 satuan yang terurai pada 0,001; 0,01; dan 0,1 mol/L?',
    ],
  },

  learn: {
    background: {
      en: [
        'A solid metal conducts because its electrons are free to move. A liquid conducts only if it contains charged particles that can move: ions. When a conductivity tester is dipped into a solution, cations drift towards the negative electrode and anions towards the positive one, and this movement of charge is the current that lights the bulb. Pure water contains only about 10⁻⁷ mol/L of H⁺ and OH⁻ from its own autoionisation, so it is a very poor conductor (κ ≈ 5.5 × 10⁻⁸ S/cm).',
        'Ionic compounds such as NaCl, and strong acids and bases such as HCl and NaOH, separate completely into ions when they dissolve: the degree of ionisation α is 1 and they are strong electrolytes. Weak acids and bases such as acetic acid and ammonia reach an equilibrium in which only a small fraction of molecules is ionised; for CH₃COOH with K_a = 1.8 × 10⁻⁵ at 0.1 mol/L, α is only 0.013. They are weak electrolytes and give a dim glow. Molecular compounds such as sucrose and ethanol dissolve as whole neutral molecules, produce no ions, and are non-electrolytes: the bulb stays dark however concentrated the solution.',
        'The conductivity of a solution is κ = Λ·c, where Λ is the molar conductivity (in S·cm²/mol) and c the concentration in mol/cm³. The current through electrodes of area A at a distance d under a voltage V is I = κ·(A/d)·V; in the simulation A/d is 1 cm and V is 3 V. For salt, hydrochloric acid and sodium hydroxide the sim uses measured values. Ten times the concentration gives almost ten times the current, a little less, because crowded ions hinder each other. For a weak electrolyte the current grows much more slowly: as c falls, α rises (Ostwald’s dilution law, K = cα²/(1 − α)), so the ion concentration α·c falls more slowly than c.',
        'Not all ions are equally good at carrying current. Λ° depends on how fast an ion moves in the electric field: H⁺ (350 S·cm²/mol) and OH⁻ (198) are far faster than Na⁺ (50) or Cl⁻ (76) because they hop between water molecules rather than pushing through them. This is why 1 mol/L HCl gives a bigger current than 1 mol/L NaCl even though both are fully ionised. In the simulation the currents range from less than a thousandth of a milliampere for pure water to about one ampere for strong acid.',
      ],
      id: [
        'Logam padat menghantar karena elektronnya bebas bergerak. Cairan hanya menghantar jika mengandung partikel bermuatan yang dapat bergerak: ion. Ketika alat uji daya hantar dicelupkan ke dalam larutan, kation bergerak menuju elektrode negatif dan anion menuju elektrode positif, dan perpindahan muatan inilah arus yang menyalakan lampu. Air murni hanya mengandung sekitar 10⁻⁷ mol/L H⁺ dan OH⁻ dari autoionisasinya, sehingga menjadi penghantar yang sangat buruk (κ ≈ 5,5 × 10⁻⁸ S/cm).',
        'Senyawa ion seperti NaCl, serta asam dan basa kuat seperti HCl dan NaOH, terurai sempurna menjadi ion ketika melarut: derajat ionisasi α = 1 dan semuanya elektrolit kuat. Asam dan basa lemah seperti asam asetat dan amonia mencapai kesetimbangan dengan hanya sebagian kecil molekul yang terionisasi; untuk CH₃COOH dengan K_a = 1,8 × 10⁻⁵ pada 0,1 mol/L, α hanya 0,013. Keduanya elektrolit lemah dan memberikan nyala redup. Senyawa molekuler seperti sukrosa dan etanol melarut sebagai molekul netral utuh, tidak menghasilkan ion, dan merupakan nonelektrolit: lampu tetap mati seberapa pun pekat larutannya.',
        'Daya hantar larutan adalah κ = Λ·c, dengan Λ hantaran molar (dalam S·cm²/mol) dan c konsentrasi dalam mol/cm³. Arus melalui elektrode seluas A pada jarak d dengan tegangan V adalah I = κ·(A/d)·V; dalam simulasi A/d sebesar 1 cm dan V 3 V. Untuk garam, asam klorida, dan natrium hidroksida, sim memakai nilai hasil pengukuran. Konsentrasi sepuluh kali lipat memberi arus hampir sepuluh kali lipat, sedikit kurang, karena ion yang berdesakan saling menghambat. Pada elektrolit lemah arusnya bertambah jauh lebih lambat: saat c turun, α naik (hukum pengenceran Ostwald, K = cα²/(1 − α)), sehingga konsentrasi ion α·c turun lebih lambat daripada c.',
        'Tidak semua ion sama baiknya dalam membawa arus. Λ° bergantung pada seberapa cepat ion bergerak dalam medan listrik: H⁺ (350 S·cm²/mol) dan OH⁻ (198) jauh lebih cepat daripada Na⁺ (50) atau Cl⁻ (76) karena keduanya melompat antarmolekul air, bukan mendesak di antaranya. Itulah sebabnya HCl 1 mol/L memberikan arus lebih besar daripada NaCl 1 mol/L meskipun keduanya terionisasi sempurna. Dalam simulasi arusnya berkisar dari kurang dari seperseribu miliampere untuk air murni sampai sekitar satu ampere untuk asam kuat.',
      ],
    },
    figure: {
      caption: {
        en: 'Three beakers at the same concentration: a strong electrolyte (all ions, bright bulb), a weak electrolyte (few ions among many molecules, dim bulb) and a non-electrolyte (molecules only, bulb off).',
        id: 'Tiga gelas kimia pada konsentrasi yang sama: elektrolit kuat (semua ion, lampu terang), elektrolit lemah (sedikit ion di antara banyak molekul, lampu redup), dan nonelektrolit (hanya molekul, lampu mati).',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const ion = (x, y, neg) => `<circle cx="${x}" cy="${y}" r="5" fill="${neg ? '#4ade80' : '#f87171'}"/><text x="${x}" y="${y + 3.5}" text-anchor="middle" style="font-size:9px;fill:#0b1220">${neg ? '−' : '+'}</text>`;
        const mol = (x, y) => `<circle cx="${x}" cy="${y}" r="5.5" fill="#fde68a"/>`;
        const beaker = (x, glow, label, particles) => `
  <rect x="${x}" y="110" width="90" height="90" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <line x1="${x}" y1="125" x2="${x + 90}" y2="125" stroke="currentColor" stroke-width="1" opacity=".4"/>
  <rect x="${x + 22}" y="95" width="5" height="80" fill="currentColor" opacity=".55"/>
  <rect x="${x + 63}" y="95" width="5" height="80" fill="currentColor" opacity=".55"/>
  <path d="M${x + 24.5} 95 L${x + 24.5} 70 L${x + 38} 70 M${x + 52} 70 L${x + 65.5} 70 L${x + 65.5} 95" fill="none" stroke="currentColor" stroke-width="1.4"/>
  ${glow > 0 ? `<circle cx="${x + 45}" cy="70" r="${12 + glow * 10}" fill="#fde047" opacity="${(0.25 * glow).toFixed(2)}"/>` : ''}
  <circle cx="${x + 45}" cy="70" r="8" fill="${glow > 0 ? '#fde047' : 'none'}" fill-opacity="${(0.3 + 0.7 * glow).toFixed(2)}" stroke="currentColor" stroke-width="1.4"/>
  ${particles}
  <text x="${x + 45}" y="222" text-anchor="middle" class="s">${label}</text>`;
        const strong = [[30, 140, 0], [55, 150, 1], [40, 175, 1], [70, 165, 0], [60, 190, 1], [35, 190, 0], [75, 140, 1], [50, 135, 0]].map(([dx, dy, n]) => ion(16 + dx, dy, n)).join('');
        const weak = [[30, 140], [55, 150], [40, 175], [70, 165], [60, 190], [35, 190], [75, 140]].map(([dx, dy]) => mol(136 + dx, dy)).join('') + ion(136 + 50, 135, 0) + ion(136 + 50, 183, 1);
        const non = [[30, 140], [55, 150], [40, 175], [70, 165], [60, 190], [35, 190], [75, 140], [50, 135]].map(([dx, dy]) => mol(256 + dx, dy)).join('');
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Strong, weak and non-electrolyte', 'Elektrolit kuat, lemah, dan nonelektrolit')}">
  <style>text{font:12px system-ui,sans-serif;fill:currentColor}.s{font-size:10.5px;opacity:.85}</style>
  <text x="180" y="18" text-anchor="middle">${L('same concentration, different numbers of ions', 'konsentrasi sama, jumlah ion berbeda')}</text>
  <text x="61" y="42" text-anchor="middle" class="s">α = 1</text>
  <text x="181" y="42" text-anchor="middle" class="s">α ≈ 0.01</text>
  <text x="301" y="42" text-anchor="middle" class="s">α = 0</text>
  ${beaker(16, 1, L('strong: NaCl, HCl, NaOH', 'kuat: NaCl, HCl, NaOH'), strong)}
  ${beaker(136, 0.35, L('weak: CH₃COOH, NH₃', 'lemah: CH₃COOH, NH₃'), weak)}
  ${beaker(256, 0, L('non: sugar, ethanol', 'non: gula, etanol'), non)}
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'A solution conducts electricity only if it contains mobile ions; neutral molecules carry no current.',
        'Strong electrolytes (ionic salts, strong acids and bases) are completely ionised, α = 1; weak electrolytes are only partly ionised, 0 < α ≪ 1; non-electrolytes have α = 0.',
        'Current is proportional to the ion concentration α·c and to how fast the ions move (their molar conductivity Λ°).',
        'For a weak electrolyte, α increases on dilution (Ostwald’s law K = cα²/(1 − α)), but the total ion concentration still falls.',
        'H⁺ and OH⁻ conduct far better than other ions, so acids and bases of equal concentration can give very different currents from salts.',
        'Pure water is a very poor conductor; the conductivity of tap water comes from dissolved minerals.',
      ],
      id: [
        'Larutan menghantar listrik hanya jika mengandung ion yang dapat bergerak; molekul netral tidak membawa arus.',
        'Elektrolit kuat (garam ion, asam dan basa kuat) terionisasi sempurna, α = 1; elektrolit lemah hanya terionisasi sebagian, 0 < α ≪ 1; nonelektrolit α = 0.',
        'Arus sebanding dengan konsentrasi ion α·c dan dengan kecepatan gerak ion (hantaran molarnya Λ°).',
        'Untuk elektrolit lemah, α bertambah saat diencerkan (hukum Ostwald K = cα²/(1 − α)), tetapi konsentrasi ion total tetap turun.',
        'H⁺ dan OH⁻ menghantar jauh lebih baik daripada ion lain, sehingga asam dan basa dengan konsentrasi yang sama dapat memberikan arus yang sangat berbeda dari garam.',
        'Air murni adalah penghantar yang sangat buruk; daya hantar air keran berasal dari mineral terlarut.',
      ],
    },
    vocabulary: {
      en: [
        ['Electrolyte', 'A substance whose aqueous solution conducts electricity because it contains ions.'],
        ['Non-electrolyte', 'A substance that dissolves as neutral molecules and whose solution does not conduct.'],
        ['Degree of ionisation (α)', 'The fraction of dissolved formula units that have separated into ions, from 0 to 1.'],
        ['Conductivity (κ)', 'The ability of a solution to carry current, in S/cm; proportional to the concentration and mobility of its ions.'],
        ['Molar conductivity (Λ)', 'Conductivity per mole of dissolved electrolyte, S·cm²/mol; its value at infinite dilution is Λ°.'],
        ['Ostwald’s dilution law', 'For a weak electrolyte K = cα²/(1 − α); as c decreases, α increases.'],
      ],
      id: [
        ['Elektrolit', 'Zat yang larutannya dalam air menghantar listrik karena mengandung ion.'],
        ['Nonelektrolit', 'Zat yang melarut sebagai molekul netral dan larutannya tidak menghantar.'],
        ['Derajat ionisasi (α)', 'Fraksi satuan rumus terlarut yang telah terurai menjadi ion, dari 0 sampai 1.'],
        ['Daya hantar (κ)', 'Kemampuan larutan membawa arus, dalam S/cm; sebanding dengan konsentrasi dan mobilitas ionnya.'],
        ['Hantaran molar (Λ)', 'Daya hantar per mol elektrolit terlarut, S·cm²/mol; nilainya pada pengenceran tak hingga adalah Λ°.'],
        ['Hukum pengenceran Ostwald', 'Untuk elektrolit lemah K = cα²/(1 − α); saat c berkurang, α bertambah.'],
      ],
    },
    misconceptions: {
      en: [
        ['Anything that dissolves in water makes it conduct.', 'Only solutes that produce ions do. Sugar and ethanol dissolve completely yet their solutions conduct no better than pure water.'],
        ['A weak electrolyte is a dilute solution of a strong one.', 'Weak and strong describe the degree of ionisation, not the concentration. Concentrated acetic acid is still a weak electrolyte; very dilute HCl is still a strong one.'],
        ['Electrons flow through the solution between the electrodes.', 'Inside the solution the charge is carried by ions moving in opposite directions. Electrons flow only in the metal wires and electrodes.'],
        ['Because α rises on dilution, a weak acid conducts better when diluted.', 'α rises but the total number of ions per litre, α·c, still falls, so the current decreases, just more slowly than for a strong electrolyte.'],
      ],
      id: [
        ['Apa pun yang larut dalam air membuatnya menghantar.', 'Hanya zat terlarut yang menghasilkan ion yang membuatnya menghantar. Gula dan etanol larut sempurna tetapi larutannya tidak lebih menghantar daripada air murni.'],
        ['Elektrolit lemah adalah larutan encer dari elektrolit kuat.', 'Lemah dan kuat menggambarkan derajat ionisasi, bukan konsentrasi. Asam asetat pekat tetap elektrolit lemah; HCl yang sangat encer tetap elektrolit kuat.'],
        ['Elektron mengalir melalui larutan di antara elektrode.', 'Di dalam larutan muatan dibawa oleh ion yang bergerak berlawanan arah. Elektron hanya mengalir dalam kawat logam dan elektrode.'],
        ['Karena α naik saat diencerkan, asam lemah menghantar lebih baik ketika diencerkan.', 'α naik tetapi jumlah ion total per liter, α·c, tetap turun, sehingga arus berkurang, hanya lebih lambat daripada pada elektrolit kuat.'],
      ],
    },
    realWorld: {
      en: [
        'Water-quality meters report total dissolved solids by measuring conductivity: drinking water is typically 50–500 µS/cm, seawater about 50 000 µS/cm.',
        'Electrical safety rules for bathrooms exist because tap water contains enough dissolved minerals to conduct, even though pure water barely does.',
        'Sports drinks and oral rehydration salts are called "electrolytes" because the Na⁺, K⁺ and Cl⁻ ions they contain are exactly what makes them conduct, and what nerves and muscles need.',
        'Car batteries use sulfuric acid, a strong electrolyte, so that large currents can flow; a hydrometer or conductivity check tells a mechanic how charged the battery is.',
        'Conductivity sensors in hydroponic farms monitor nutrient concentration continuously, since the fertiliser salts are all strong electrolytes.',
      ],
      id: [
        'Alat ukur kualitas air melaporkan zat padat terlarut total dengan mengukur daya hantar: air minum biasanya 50–500 µS/cm, air laut sekitar 50.000 µS/cm.',
        'Aturan keselamatan listrik di kamar mandi ada karena air keran mengandung cukup mineral terlarut untuk menghantar, meskipun air murni hampir tidak menghantar.',
        'Minuman olahraga dan garam rehidrasi oral disebut "elektrolit" karena ion Na⁺, K⁺, dan Cl⁻ di dalamnya tepat yang membuatnya menghantar, dan yang dibutuhkan saraf dan otot.',
        'Aki mobil memakai asam sulfat, elektrolit kuat, agar arus besar dapat mengalir; pengecekan hidrometer atau daya hantar memberi tahu mekanik seberapa penuh muatan aki.',
        'Sensor daya hantar di kebun hidroponik memantau konsentrasi nutrisi terus-menerus, karena garam pupuk semuanya elektrolit kuat.',
      ],
    },
    questions: {
      en: [
        { q: 'A 0.10 mol/L solution of acetic acid (K_a = 1.8 × 10⁻⁵) is tested. Estimate α and the H⁺ concentration.', a: 'Using K = cα² for small α: α = √(1.8 × 10⁻⁵ / 0.10) = 0.0134, so [H⁺] = α·c ≈ 1.3 × 10⁻³ mol/L. Only about 1 molecule in 75 is ionised.' },
        { q: '1.0 mol/L HCl and 1.0 mol/L NaCl both have α = 1. Why does HCl give almost four times the current?', a: 'The current depends on ion mobility as well as number. H⁺ (Λ° ≈ 350 S·cm²/mol) moves about seven times faster than Na⁺ (≈50), while Cl⁻ is in both. At 1 mol/L, Λ is 333 for HCl but only 86 for NaCl.' },
        { q: 'Sugar solution and salt solution look identical. Describe a quick test to tell them apart and explain the result at the particle level.', a: 'Dip a conductivity tester in each. The salt solution lights the bulb because NaCl separates into mobile Na⁺ and Cl⁻ ions; the sugar solution does not, because sucrose dissolves as neutral molecules that carry no charge.' },
        { q: 'When acetic acid is diluted tenfold, α increases about threefold. Does the current increase or decrease?', a: 'It decreases. The ion concentration is α·c: c drops by 10 while α rises only by about √10 ≈ 3.2, so α·c falls by a factor of about 3.' },
      ],
      id: [
        { q: 'Larutan asam asetat 0,10 mol/L (K_a = 1,8 × 10⁻⁵) diuji. Perkirakan α dan konsentrasi H⁺.', a: 'Dengan K = cα² untuk α kecil: α = √(1,8 × 10⁻⁵ / 0,10) = 0,0134, sehingga [H⁺] = α·c ≈ 1,3 × 10⁻³ mol/L. Hanya sekitar 1 dari 75 molekul yang terionisasi.' },
        { q: 'HCl 1,0 mol/L dan NaCl 1,0 mol/L keduanya memiliki α = 1. Mengapa HCl memberikan arus hampir empat kali lebih besar?', a: 'Arus bergantung pada mobilitas ion, bukan hanya jumlahnya. H⁺ (Λ° ≈ 350 S·cm²/mol) bergerak sekitar tujuh kali lebih cepat daripada Na⁺ (≈50), sedangkan Cl⁻ ada di keduanya. Pada 1 mol/L, Λ HCl 333 sedangkan NaCl hanya 86.' },
        { q: 'Larutan gula dan larutan garam tampak sama. Jelaskan uji cepat untuk membedakannya dan terangkan hasilnya pada tingkat partikel.', a: 'Celupkan alat uji daya hantar ke masing-masing. Larutan garam menyalakan lampu karena NaCl terurai menjadi ion Na⁺ dan Cl⁻ yang bergerak; larutan gula tidak, karena sukrosa melarut sebagai molekul netral yang tidak membawa muatan.' },
        { q: 'Ketika asam asetat diencerkan sepuluh kali, α naik sekitar tiga kali. Apakah arus naik atau turun?', a: 'Turun. Konsentrasi ion adalah α·c: c turun 10 kali sedangkan α hanya naik sekitar √10 ≈ 3,2 kali, sehingga α·c turun sekitar 3 kali.' },
      ],
    },
    quiz: {
      en: [
        { q: 'You dilute acetic acid from 0.1 to 0.01 mol/L. The current falls only to about a third, not to a tenth. Why?', options: [
          { text: 'A larger share of the molecules is split', why: 'Yes. The share rises from about 1.3% to about 4%.', right: true },
          { text: 'The water added carries the rest of the current', why: 'Test pure water: it carries almost nothing.' },
          { text: 'The acid has become a strong acid', why: 'Most molecules are still whole. Show the particles.' },
        ] },
        { q: 'Sugar dissolves completely, even at 1 mol/L, but the lamp stays dark. Why?', options: [
          { text: 'There is not enough sugar', why: 'Change the concentration: the current does not move.' },
          { text: 'Its particles are whole molecules without charge', why: 'Yes. Without charged particles nothing carries the current.', right: true },
          { text: 'Sugar blocks the electrons that swim through the water', why: 'No electrons swim through water, not even in salt solution.' },
        ] },
        { q: 'The conductivity of a river suddenly doubles. What can you say from this one measurement?', options: [
          { text: 'Somebody has poured in a lot of sugar', why: 'Sugar would not show up at all.' },
          { text: 'There are more ions in the water, but not which ones', why: 'Yes. For that you need another test.', right: true },
          { text: 'The water has become acidic', why: 'It may be, but salt from a mine or fertiliser would do the same.' },
        ] },
      ],
      id: [
        { q: 'Kamu mengencerkan asam asetat dari 0,1 menjadi 0,01 mol/L. Arusnya hanya turun menjadi sekitar sepertiga, bukan sepersepuluh. Mengapa?', options: [
          { text: 'Bagian molekul yang terurai menjadi lebih besar', why: 'Benar. Bagiannya naik dari sekitar 1,3% menjadi sekitar 4%.', right: true },
          { text: 'Air yang ditambahkan menghantarkan sisa arusnya', why: 'Uji air murni: hampir tidak menghantar.' },
          { text: 'Asamnya telah menjadi asam kuat', why: 'Kebanyakan molekulnya masih utuh. Tampilkan partikelnya.' },
        ] },
        { q: 'Gula larut sempurna, bahkan pada 1 mol/L, tetapi lampunya tetap gelap. Mengapa?', options: [
          { text: 'Gulanya kurang banyak', why: 'Ubah konsentrasinya: arusnya tidak bergerak.' },
          { text: 'Partikelnya molekul utuh tanpa muatan', why: 'Benar. Tanpa partikel bermuatan tidak ada yang membawa arus.', right: true },
          { text: 'Gula menghalangi elektron yang berenang di air', why: 'Tidak ada elektron yang berenang di air, bahkan dalam larutan garam.' },
        ] },
        { q: 'Daya hantar sebuah sungai tiba-tiba menjadi dua kali lipat. Apa yang bisa kamu simpulkan dari satu pengukuran ini?', options: [
          { text: 'Seseorang menuangkan banyak gula', why: 'Gula sama sekali tidak akan terlihat.' },
          { text: 'Ada lebih banyak ion dalam air, tetapi belum tahu ion apa', why: 'Benar. Untuk itu diperlukan uji lain.', right: true },
          { text: 'Airnya menjadi asam', why: 'Mungkin saja, tetapi garam dari tambang atau pupuk memberi hasil yang sama.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils link the current to charged particles and keep “weak” apart from “dilute”.',
        time: '45 to 60 minutes',
        before: 'Dissolve salt in one glass and sugar in another. They look the same. Collect ideas for telling them apart without tasting.',
        during: 'Keep the particle picture for the second step. First pupils sort by lamp and current and name the groups themselves.',
        after: 'Put on the board: strong or weak, concentrated or dilute. Pupils find a solution from the lab for each of the four corners.',
        answers: [
          'Pure water 0.00016 mA, tap water 0.75 mA.',
          'At 0.1 mol/L: hydrochloric acid 117, sodium hydroxide 66.3, table salt 32.0, acetic acid 1.56 and ammonia 1.09 mA. Sugar and alcohol: as pure water.',
          'Table salt: 0.37, 3.55, 32.0 and 257 mA, so slightly less than ten times for each step.',
          'Acetic acid: 0.15, 0.49, 1.56 and 4.96 mA, about three times for each step. About 10, 3, 1 and 0 of the 80 units are split.',
          'X at 0.01 mol/L: 1.52 mA against 12.4 mA for hydrochloric acid, so about one molecule in eight is split. X is a weak acid (formic acid).',
          'Try this 1: acetic acid (4.96 against 1.26 mA), but hydrochloric acid is the strong one. Try this 2: about 4,500 times. Try this 3: 10, 3 and 1.',
        ],
        listen: '“The electrons go through the salt water.” Ask what the red and green particles in the picture are, and which way each of them moves.',
        oneDevice: 'Before each test the class shows with the hands: lamp dark, dim or bright. One pupil keeps the table on the board.',
      },
      id: {
        goal: 'Siswa menghubungkan arus dengan partikel bermuatan dan membedakan “lemah” dari “encer”.',
        time: '45 sampai 60 menit',
        before: 'Larutkan garam di satu gelas dan gula di gelas lain. Keduanya tampak sama. Kumpulkan ide untuk membedakannya tanpa mencicipi.',
        during: 'Simpan gambar partikel untuk langkah kedua. Mula-mula siswa mengelompokkan menurut lampu dan arus dan memberi nama kelompoknya sendiri.',
        after: 'Tulis di papan: kuat atau lemah, pekat atau encer. Siswa mencari satu larutan dari lab untuk setiap pojok dari empat pojok itu.',
        answers: [
          'Air murni 0,00016 mA, air keran 0,75 mA.',
          'Pada 0,1 mol/L: asam klorida 117, natrium hidroksida 66,3, garam dapur 32,0, asam asetat 1,56, dan amonia 1,09 mA. Gula dan alkohol: seperti air murni.',
          'Garam dapur: 0,37; 3,55; 32,0; dan 257 mA, jadi sedikit kurang dari sepuluh kali setiap langkah.',
          'Asam asetat: 0,15; 0,49; 1,56; dan 4,96 mA, sekitar tiga kali setiap langkah. Sekitar 10, 3, 1, dan 0 dari 80 satuan terurai.',
          'X pada 0,01 mol/L: 1,52 mA dibanding 12,4 mA pada asam klorida, jadi sekitar satu dari delapan molekul terurai. X asam lemah (asam format).',
          'Coba ini 1: asam asetat (4,96 dibanding 1,26 mA), tetapi asam kloridalah yang kuat. Coba ini 2: sekitar 4.500 kali. Coba ini 3: 10, 3, dan 1.',
        ],
        listen: '“Elektronnya lewat air garam.” Tanyakan apa partikel merah dan hijau di gambar, dan ke arah mana masing-masing bergerak.',
        oneDevice: 'Sebelum tiap uji kelas menunjukkan dengan tangan: lampu gelap, redup, atau terang. Seorang siswa mengisi tabel di papan tulis.',
      },
    },
  },
};
