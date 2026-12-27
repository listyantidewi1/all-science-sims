// Long-form text for the Coulomb's Law sim (Fase F, grades 11–12).
export default {
  objectives: {
    en: [
      'Measure how the electric force depends on the two charges and on the distance between them.',
      'Use F = k·q₁q₂/r² to find the size and the sign of an unknown charge.',
      'Find the total force of two charges on a third as a vector sum.',
    ],
    id: [
      'Mengukur bagaimana gaya listrik bergantung pada kedua muatan dan jarak di antaranya.',
      'Memakai F = k·q₁q₂/r² untuk menemukan besar dan tanda muatan yang tidak diketahui.',
      'Menentukan gaya total dari dua muatan pada muatan ketiga sebagai jumlah vektor.',
    ],
  },
  tryThis: {
    en: [
      'Take q₁ = q₂ = +10 μC. At which distance do they push each other with 10 N?',
      'Start with two charges of +5 μC at 0.40 m and halve both. Which distance gives the same force as before?',
      'Three charges: q₁ = +8 μC, q₂ = +5 μC at 0.40 m, q₃ = +2 μC. Where must q₃ be so that there is no force on q₂?',
    ],
    id: [
      'Gunakan q₁ = q₂ = +10 μC. Pada jarak berapa keduanya saling mendorong dengan 10 N?',
      'Mulai dengan dua muatan +5 μC pada 0,40 m, lalu jadikan keduanya setengah. Jarak berapa yang memberi gaya sama seperti semula?',
      'Tiga muatan: q₁ = +8 μC, q₂ = +5 μC pada 0,40 m, q₃ = +2 μC. Di mana q₃ harus berada agar tidak ada gaya pada q₂?',
    ],
  },

  learn: {
    background: {
      en: [
        'In 1785 Charles-Augustin de Coulomb used a torsion balance to measure the tiny force between two charged spheres. He found that the force is proportional to the product of the charges and inversely proportional to the square of the distance between their centres: F = k·q₁q₂/r². The constant k = 1/(4πε₀) = 8.99 × 10⁹ N·m²/C², where ε₀ = 8.85 × 10⁻¹² C²/(N·m²) is the permittivity of free space. Because k is so large, laboratory charges are tiny: two charges of 1 μC (10⁻⁶ C) at a distance of 0.10 m push each other with 0.90 N, about the weight of an apple.',
        'The sign of the product q₁q₂ tells you the direction. If both charges have the same sign the product is positive and the force is repulsive: the arrow on each charge points away from the other. If the signs differ the product is negative and the force is attractive. Newton\'s third law applies: the force on q₁ due to q₂ has exactly the same magnitude as the force on q₂ due to q₁, even when one charge is much bigger than the other. The simulation draws both arrows to the same scale so you can check this.',
        'The inverse-square dependence is the heart of the law. Doubling r divides F by 4; tripling r divides F by 9. On a linear F–r graph the curve drops steeply then flattens into a long tail. Taking logarithms gives log F = log(k q₁q₂) − 2 log r, a straight line of slope −2 on log-log axes. Draw your recorded points on log-log paper to see it: a straight line with slope −2 is the fingerprint of an inverse-square law, the same shape that gravitation follows.',
        'With more than two charges, the net force on any one of them is the vector sum of the separate Coulomb forces (the superposition principle). Each pair interacts as if the others were not there. When you switch on the third charge the simulation draws the two partial forces on q₂ as thin arrows and their resultant as a bold arrow; the resultant\'s magnitude is found with the parallelogram rule, not by adding the numbers.',
      ],
      id: [
        'Pada tahun 1785 Charles-Augustin de Coulomb memakai neraca puntir untuk mengukur gaya sangat kecil antara dua bola bermuatan. Ia menemukan bahwa gaya sebanding dengan hasil kali muatan dan berbanding terbalik dengan kuadrat jarak antara pusatnya: F = k·q₁q₂/r². Konstanta k = 1/(4πε₀) = 8,99 × 10⁹ N·m²/C², dengan ε₀ = 8,85 × 10⁻¹² C²/(N·m²) adalah permitivitas ruang hampa. Karena k sangat besar, muatan di laboratorium sangat kecil: dua muatan 1 μC (10⁻⁶ C) pada jarak 0,10 m saling mendorong dengan gaya 0,90 N, sekitar berat sebuah apel.',
        'Tanda hasil kali q₁q₂ menentukan arah. Jika kedua muatan sejenis, hasil kalinya positif dan gayanya tolak-menolak: panah pada tiap muatan menjauhi muatan lain. Jika tandanya berbeda, hasil kalinya negatif dan gayanya tarik-menarik. Hukum III Newton berlaku: gaya pada q₁ akibat q₂ besarnya tepat sama dengan gaya pada q₂ akibat q₁, meskipun salah satu muatan jauh lebih besar. Simulasi menggambar kedua panah dengan skala yang sama agar kamu bisa memeriksanya.',
        'Ketergantungan kuadrat terbalik adalah inti hukum ini. Menggandakan r membagi F dengan 4; melipattigakan r membagi F dengan 9. Pada grafik F–r linear, kurva turun tajam lalu mendatar menjadi ekor panjang. Mengambil logaritma menghasilkan log F = log(k q₁q₂) − 2 log r, garis lurus berkemiringan −2 pada sumbu log-log. Gambarlah titik rekamanmu di kertas log-log untuk melihatnya: garis lurus berkemiringan −2 adalah sidik jari hukum kuadrat terbalik, bentuk yang sama yang diikuti gravitasi.',
        'Dengan lebih dari dua muatan, gaya total pada salah satunya adalah jumlah vektor dari gaya-gaya Coulomb terpisah (prinsip superposisi). Tiap pasangan berinteraksi seolah muatan lain tidak ada. Saat kamu menyalakan muatan ketiga, simulasi menggambar dua gaya parsial pada q₂ sebagai panah tipis dan resultannya sebagai panah tebal; besar resultan dicari dengan aturan jajargenjang, bukan dengan menjumlahkan angkanya begitu saja.',
      ],
    },
    figure: {
      caption: {
        en: 'Two like charges repel along the line joining them with equal and opposite forces F = k·q₁q₂/r². Right: on log-log axes the inverse-square law is a straight line of slope −2.',
        id: 'Dua muatan sejenis saling menolak sepanjang garis penghubungnya dengan gaya sama besar berlawanan arah, F = k·q₁q₂/r². Kanan: pada sumbu log-log hukum kuadrat terbalik menjadi garis lurus berkemiringan −2.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Coulomb forces between two charges and a log-log plot', 'Gaya Coulomb antara dua muatan dan grafik log-log')}">
  <style>text{font:12px system-ui,sans-serif;fill:currentColor}.ax{stroke:currentColor;stroke-width:1.2;fill:none;opacity:.6}.f{stroke-width:2.5;fill:none}</style>
  <defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
  <line x1="20" y1="70" x2="190" y2="70" class="ax" stroke-dasharray="3 3"/>
  <circle cx="60" cy="70" r="13" fill="#ef4444"/>
  <text x="55" y="75" style="fill:#fff;font-weight:700">+</text>
  <circle cx="150" cy="70" r="13" fill="#ef4444"/>
  <text x="145" y="75" style="fill:#fff;font-weight:700">+</text>
  <line x1="47" y1="70" x2="12" y2="70" class="f" stroke="#f59e0b" marker-end="url(#ar)"/>
  <line x1="163" y1="70" x2="198" y2="70" class="f" stroke="#f59e0b" marker-end="url(#ar)"/>
  <text x="10" y="56" style="fill:#f59e0b">F₁₂</text>
  <text x="172" y="56" style="fill:#f59e0b">F₂₁</text>
  <text x="48" y="104">q₁</text>
  <text x="140" y="104">q₂</text>
  <line x1="60" y1="92" x2="150" y2="92" class="ax"/>
  <line x1="60" y1="88" x2="60" y2="96" class="ax"/>
  <line x1="150" y1="88" x2="150" y2="96" class="ax"/>
  <text x="100" y="116">r</text>
  <text x="14" y="146">F = k·q₁q₂ / r²</text>
  <text x="14" y="166">k = 8,99 × 10⁹ N·m²/C²</text>
  <text x="14" y="186">${L('1 μC, 1 μC, 0.10 m → 0.90 N', '1 μC, 1 μC, 0,10 m → 0,90 N')}</text>
  <text x="14" y="206">${L('same sign: repel · opposite: attract', 'sejenis: tolak · berlawanan: tarik')}</text>
  <line x1="230" y1="40" x2="230" y2="200" class="ax"/>
  <line x1="230" y1="200" x2="350" y2="200" class="ax"/>
  <line x1="240" y1="52" x2="340" y2="188" stroke="#3b82f6" stroke-width="2"/>
  <circle cx="250" cy="65.6" r="3" fill="#3b82f6"/>
  <circle cx="275" cy="99.6" r="3" fill="#3b82f6"/>
  <circle cx="300" cy="133.6" r="3" fill="#3b82f6"/>
  <circle cx="325" cy="167.6" r="3" fill="#3b82f6"/>
  <text x="236" y="36">log F</text>
  <text x="318" y="216">log r</text>
  <text x="290" y="88" style="fill:#3b82f6">${L('slope −2', 'kemiringan −2')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'F = k·q₁q₂/r², with k = 8.99 × 10⁹ N·m²/C²; charges in coulombs, distance in metres, force in newtons.',
        'Same-sign charges repel, opposite-sign charges attract; the force acts along the line joining the charges.',
        'The two charges feel equal and opposite forces (Newton\'s third law), whatever their sizes.',
        'Inverse square: doubling r divides F by 4; on a log-log plot F against r is a straight line of slope −2.',
        'Superposition: with several charges, the net force on one charge is the vector sum of the individual Coulomb forces.',
      ],
      id: [
        'F = k·q₁q₂/r², dengan k = 8,99 × 10⁹ N·m²/C²; muatan dalam coulomb, jarak dalam meter, gaya dalam newton.',
        'Muatan sejenis tolak-menolak, muatan berlawanan tarik-menarik; gaya bekerja sepanjang garis penghubung muatan.',
        'Kedua muatan merasakan gaya sama besar berlawanan arah (hukum III Newton), berapa pun besar muatannya.',
        'Kuadrat terbalik: menggandakan r membagi F dengan 4; pada grafik log-log F terhadap r berupa garis lurus berkemiringan −2.',
        'Superposisi: dengan beberapa muatan, gaya total pada satu muatan adalah jumlah vektor gaya-gaya Coulomb masing-masing.',
      ],
    },
    vocabulary: {
      en: [
        ['Point charge', 'A charged object small enough that its size can be ignored compared with the distances involved.'],
        ['Coulomb (C)', 'The SI unit of charge; one electron carries −1.60 × 10⁻¹⁹ C, so 1 μC is about 6 × 10¹² electrons.'],
        ['Coulomb constant k', 'k = 1/(4πε₀) = 8.99 × 10⁹ N·m²/C², the proportionality constant in Coulomb\'s law.'],
        ['Inverse-square law', 'A relationship in which a quantity falls as 1/r²; gravity and light intensity from a point source follow it too.'],
        ['Superposition principle', 'The net electrostatic force on a charge is the vector sum of the forces from every other charge taken one at a time.'],
        ['Log-log plot', 'A graph with logarithmic scales on both axes; a power law F ∝ rⁿ appears as a straight line of slope n.'],
      ],
      id: [
        ['Muatan titik', 'Benda bermuatan yang cukup kecil sehingga ukurannya dapat diabaikan dibanding jarak yang terlibat.'],
        ['Coulomb (C)', 'Satuan SI muatan; satu elektron membawa −1,60 × 10⁻¹⁹ C, sehingga 1 μC setara sekitar 6 × 10¹² elektron.'],
        ['Konstanta Coulomb k', 'k = 1/(4πε₀) = 8,99 × 10⁹ N·m²/C², konstanta kesebandingan dalam hukum Coulomb.'],
        ['Hukum kuadrat terbalik', 'Hubungan dengan besaran yang berkurang sebagai 1/r²; gravitasi dan intensitas cahaya dari sumber titik juga mengikutinya.'],
        ['Prinsip superposisi', 'Gaya elektrostatik total pada sebuah muatan adalah jumlah vektor gaya dari setiap muatan lain satu per satu.'],
        ['Grafik log-log', 'Grafik dengan skala logaritma pada kedua sumbu; hukum pangkat F ∝ rⁿ tampil sebagai garis lurus berkemiringan n.'],
      ],
    },
    misconceptions: {
      en: [
        ['The bigger charge pushes harder on the smaller one than the smaller one pushes back.', 'Both forces have the same magnitude k·q₁q₂/r²; the product q₁q₂ is the same whichever way round you read it. Newton\'s third law holds for electric forces.'],
        ['Doubling the distance halves the force.', 'Doubling the distance divides the force by four, because r is squared. To halve the force you need r × √2 ≈ 1.41.'],
        ['With three charges you can add the force magnitudes to get the total.', 'Forces are vectors. Two 3 N forces at right angles give a resultant of √(3² + 3²) ≈ 4.2 N, not 6 N; two equal opposite forces give zero.'],
      ],
      id: [
        ['Muatan yang lebih besar mendorong muatan kecil lebih kuat daripada dorongan baliknya.', 'Kedua gaya besarnya sama, k·q₁q₂/r²; hasil kali q₁q₂ sama dibaca dari arah mana pun. Hukum III Newton berlaku untuk gaya listrik.'],
        ['Menggandakan jarak membuat gaya menjadi setengah.', 'Menggandakan jarak membagi gaya dengan empat, karena r dikuadratkan. Untuk mengecilkan gaya menjadi setengah diperlukan r × √2 ≈ 1,41.'],
        ['Dengan tiga muatan, besar gaya cukup dijumlahkan untuk mendapat gaya total.', 'Gaya adalah vektor. Dua gaya 3 N yang saling tegak lurus menghasilkan resultan √(3² + 3²) ≈ 4,2 N, bukan 6 N; dua gaya sama besar berlawanan arah menghasilkan nol.'],
      ],
    },
    realWorld: {
      en: [
        'Laser printers and photocopiers charge a drum to about −600 V so toner particles are attracted by Coulomb forces only where the image should be.',
        'Electrostatic precipitators in power-station chimneys charge smoke particles and pull them onto plates, removing over 99% of fly ash.',
        'Inside every atom the proton–electron attraction is a Coulomb force; in hydrogen it is about 8 × 10⁻⁸ N at 5.3 × 10⁻¹¹ m, 10³⁹ times stronger than their gravitational pull.',
        'Clingfilm, static-charged balloons sticking to walls and the shock from a door handle are all everyday Coulomb forces between microcoulomb-scale charges.',
      ],
      id: [
        'Printer laser dan mesin fotokopi memuati drum sekitar −600 V sehingga partikel toner ditarik gaya Coulomb hanya di tempat gambar harus muncul.',
        'Presipitator elektrostatik di cerobong PLTU memuati partikel asap dan menariknya ke pelat, menyingkirkan lebih dari 99% abu terbang.',
        'Di dalam setiap atom tarikan proton–elektron adalah gaya Coulomb; pada hidrogen besarnya sekitar 8 × 10⁻⁸ N pada jarak 5,3 × 10⁻¹¹ m, 10³⁹ kali lebih kuat daripada tarikan gravitasinya.',
        'Plastik pembungkus yang lengket, balon bermuatan yang menempel di dinding, dan sengatan dari gagang pintu adalah gaya Coulomb sehari-hari antara muatan berskala mikrocoulomb.',
      ],
    },
    questions: {
      en: [
        { q: 'Two charges of +4 μC and −6 μC are 0.30 m apart. What is the force between them, and is it attractive or repulsive?', a: 'F = 8.99 × 10⁹ × (4 × 10⁻⁶)(6 × 10⁻⁶)/0.30² = 2.4 N. The signs differ, so the force is attractive.' },
        { q: 'A force of 1.8 N acts between two charges at 0.20 m. What force acts at 0.60 m?', a: 'The distance is 3 times larger, so the force is 9 times smaller: 1.8 N / 9 = 0.20 N.' },
        { q: 'Charge q₂ feels 3.0 N to the right from q₁ and 4.0 N straight up from q₃. What is the net force?', a: 'Vector sum: magnitude √(3.0² + 4.0²) = 5.0 N, pointing up and to the right at tan⁻¹(4/3) ≈ 53° above the horizontal.' },
      ],
      id: [
        { q: 'Dua muatan +4 μC dan −6 μC terpisah 0,30 m. Berapa gaya di antaranya, dan apakah tarik-menarik atau tolak-menolak?', a: 'F = 8,99 × 10⁹ × (4 × 10⁻⁶)(6 × 10⁻⁶)/0,30² = 2,4 N. Tandanya berbeda, sehingga gayanya tarik-menarik.' },
        { q: 'Gaya 1,8 N bekerja antara dua muatan pada jarak 0,20 m. Berapa gayanya pada jarak 0,60 m?', a: 'Jaraknya 3 kali lebih besar, sehingga gayanya 9 kali lebih kecil: 1,8 N / 9 = 0,20 N.' },
        { q: 'Muatan q₂ merasakan 3,0 N ke kanan dari q₁ dan 4,0 N lurus ke atas dari q₃. Berapa gaya totalnya?', a: 'Jumlah vektor: besarnya √(3,0² + 4,0²) = 5,0 N, mengarah ke kanan atas pada sudut tan⁻¹(4/3) ≈ 53° di atas horizontal.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Take the unknown charge at 0.30 m from q₁ = +5 μC. How large is it?', options: [
          { text: '+3.5 μC', why: 'The size is right. But q₂ is pulled towards q₁, so the signs differ.' },
          { text: '−3.5 μC', why: 'Yes. The force is 1.75 N and q₂ is pulled towards q₁.', right: true },
          { text: '−5 μC', why: 'That would give 2.50 N.' },
        ] },
        { q: 'q₁ = +5 μC and q₂ = +1 μC. Which charge feels the larger force?', options: [
          { text: 'q₁, because it has more charge', why: 'Read both forces in the sim.' },
          { text: 'q₂, because it is pushed by the larger charge', why: 'Its own charge counts just as much.' },
          { text: 'Both feel the same force', why: 'Yes. The two forces are always equal and opposite.', right: true },
        ] },
        { q: 'Two small charged beads repel each other with 0.04 N at 20 cm. How large is the force at 40 cm?', options: [
          { text: '0.02 N', why: 'The distance counts twice: 2 × 2 = 4.' },
          { text: '0.01 N', why: 'Yes. Twice as far gives a quarter of the force.', right: true },
          { text: '0.16 N', why: 'The force gets weaker with distance.' },
        ] },
      ],
      id: [
        { q: 'Letakkan muatan tak dikenal 0,30 m dari q₁ = +5 μC. Berapa besarnya?', options: [
          { text: '+3,5 μC', why: 'Besarnya benar. Namun q₂ ditarik ke arah q₁, jadi tandanya berbeda.' },
          { text: '−3,5 μC', why: 'Benar. Gayanya 1,75 N dan q₂ ditarik ke arah q₁.', right: true },
          { text: '−5 μC', why: 'Itu akan memberi 2,50 N.' },
        ] },
        { q: 'q₁ = +5 μC dan q₂ = +1 μC. Muatan mana yang merasakan gaya lebih besar?', options: [
          { text: 'q₁, karena muatannya lebih besar', why: 'Baca kedua gaya di simulasi.' },
          { text: 'q₂, karena didorong oleh muatan yang lebih besar', why: 'Muatannya sendiri sama pentingnya.' },
          { text: 'Keduanya merasakan gaya yang sama', why: 'Benar. Kedua gaya selalu sama besar dan berlawanan arah.', right: true },
        ] },
        { q: 'Dua manik kecil bermuatan saling menolak dengan 0,04 N pada 20 cm. Berapa gayanya pada 40 cm?', options: [
          { text: '0,02 N', why: 'Jarak berpengaruh dua kali: 2 × 2 = 4.' },
          { text: '0,01 N', why: 'Benar. Dua kali lebih jauh memberi seperempat gaya.', right: true },
          { text: '0,16 N', why: 'Gaya melemah jika jaraknya bertambah.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils find the inverse-square law from their own table and use it to identify a charge.',
        time: '45 minutes',
        before: 'Let pupils stick a rubbed balloon to the wall and pull it off slowly. Ask when the pull becomes weak: gradually or suddenly?',
        during: 'Ask pupils to cover the next row and predict it before they record. Those who expect half the force at twice the distance notice it themselves.',
        after: 'Multiply force and r² in every row: the product stays the same. Then let pupils draw the 1.5 N and 2.0 N arrows to scale and measure the diagonal.',
        answers: [
          '+5 and +1 μC at 0.40 m: 0.281 N on each, in opposite directions.',
          '+5 and +5 μC: 22.5, 5.62, 2.50, 1.40 and 0.351 N at 0.10, 0.20, 0.30, 0.40 and 0.80 m.',
          'At 0.30 m: 4.99 N for q₂ = +10 μC, and 2.50 N towards q₁ for −5 μC.',
          'Unknown charge: 1.75 N towards q₁, so −3.5 μC.',
          'Three charges: 1.50 N to the right, 2.00 N up, together 2.50 N at 53°.',
          'Try this 1: 0.30 m.',
          'Try this 2: 0.20 m. The product of the charges is a quarter, so r² must be a quarter too.',
          'Try this 3: on the line, 0.20 m to the right of q₂, so 0.60 m from q₁.',
        ],
        listen: '“The big charge pushes harder.” Let the pupil read both forces, then swap the two charges and read again.',
        oneDevice: 'Let groups bet on the force at the next distance before you move the charge. Write the bets beside the real value.',
      },
      id: {
        goal: 'Siswa menemukan hukum kuadrat terbalik dari tabel mereka sendiri dan memakainya untuk mengenali sebuah muatan.',
        time: '45 menit',
        before: 'Minta siswa menempelkan balon yang sudah digosok ke dinding lalu menariknya perlahan. Tanyakan kapan tarikannya melemah: sedikit demi sedikit atau tiba-tiba?',
        during: 'Minta siswa menutup baris berikutnya dan meramalkannya sebelum mencatat. Siswa yang menduga setengah gaya pada jarak dua kali akan menyadarinya sendiri.',
        after: 'Kalikan gaya dan r² di setiap baris: hasilnya tetap. Lalu minta siswa menggambar panah 1,5 N dan 2,0 N berskala dan mengukur diagonalnya.',
        answers: [
          '+5 dan +1 μC pada 0,40 m: 0,281 N pada masing-masing, berlawanan arah.',
          '+5 dan +5 μC: 22,5; 5,62; 2,50; 1,40; dan 0,351 N pada 0,10; 0,20; 0,30; 0,40; dan 0,80 m.',
          'Pada 0,30 m: 4,99 N untuk q₂ = +10 μC, dan 2,50 N ke arah q₁ untuk −5 μC.',
          'Muatan tak dikenal: 1,75 N ke arah q₁, jadi −3,5 μC.',
          'Tiga muatan: 1,50 N ke kanan, 2,00 N ke atas, bersama-sama 2,50 N pada 53°.',
          'Coba ini 1: 0,30 m.',
          'Coba ini 2: 0,20 m. Hasil kali muatannya seperempat, jadi r² juga harus seperempat.',
          'Coba ini 3: pada garis, 0,20 m di kanan q₂, jadi 0,60 m dari q₁.',
        ],
        listen: '“Muatan besar mendorong lebih kuat.” Minta siswa membaca kedua gaya, lalu menukar kedua muatan dan membaca lagi.',
        oneDevice: 'Minta kelompok menebak gaya pada jarak berikutnya sebelum muatan digeser. Tulis tebakan di samping nilai sebenarnya.',
      },
    },
  },
};
