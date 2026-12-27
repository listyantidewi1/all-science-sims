// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Sort substances by melting point and by whether they conduct as a solid and as a liquid.',
      'Explain each group with its particles: ions, metal atoms in a sea of electrons, molecules, or one giant network.',
      'Judge how far the electronegativity difference ΔEN can predict the kind of bond.',
    ],
    id: [
      'Mengelompokkan zat menurut titik leleh dan daya hantarnya saat padat dan saat cair.',
      'Menjelaskan tiap kelompok dengan partikelnya: ion, atom logam dalam lautan elektron, molekul, atau satu jaringan raksasa.',
      'Menilai sejauh mana selisih keelektronegatifan ΔEN bisa memprediksi jenis ikatan.',
    ],
  },
  tryThis: {
    en: [
      'Set 20 °C. Which of the known substances are gases?',
      'Sodium at 200 °C and salt at 900 °C are both liquid and both light the lamp. Show the particles: what carries the current in each?',
      'At which temperature does quartz melt? Does it conduct then?',
    ],
    id: [
      'Atur 20 °C. Zat mana saja yang berupa gas?',
      'Natrium pada 200 °C dan garam pada 900 °C sama-sama cair dan sama-sama menyalakan lampu. Tampilkan partikelnya: apa yang membawa arus pada masing-masing?',
      'Pada suhu berapa kuarsa meleleh? Apakah saat itu ia menghantar?',
    ],
  },

  learn: {
    background: {
      en: [
        'Atoms bond because a lower-energy arrangement of their valence electrons is available. How they reach it depends mostly on how strongly each atom pulls on shared electrons, measured by its electronegativity (EN) on the Pauling scale (F = 3.98 at the top, Cs ≈ 0.79 at the bottom). When two atoms differ a lot in EN, the more electronegative one takes the electrons outright: Na (EN 0.93) hands its single 3s electron to Cl (EN 3.16), making Na⁺ and Cl⁻ that pack into a lattice held by electrostatic attraction in every direction. That is an ionic bond. When the EN values are close, neither atom can take the electrons, so they are shared as one or more pairs: a covalent bond. If the two atoms are identical the sharing is equal (non-polar); if they differ moderately the pair sits closer to the more electronegative atom and the bond has a δ+ and a δ− end (polar covalent).',
        'The difference ΔEN = |EN₁ − EN₂| is a useful guideline. Textbooks often quote ΔEN < 0.4 as non-polar covalent, 0.4–1.7 as polar covalent and > 1.7 as ionic. But bonding is a continuum, not three boxes, and the properties of the real substance have the last word. HF has ΔEN 1.78 but is a molecular substance (b.p. 20 °C). AlCl₃ contains a metal and has ΔEN 1.55, yet it turns into gas at only 180 °C and never lights the lamp. A combination of metal and non-metal with ΔEN above roughly 1.7 is the safest recipe for an ionic compound.',
        'Metals bond differently again. Their atoms have low EN and only one to three valence electrons, which are weakly held. In a block of metal these electrons leave their parent atoms and move freely among a lattice of cations, the sea of electrons. This explains why metals conduct electricity as solids (mobile electrons), are malleable (the cations can slide while the electron sea keeps holding them) and are shiny.',
        'The kind of bond shows in the properties. Ionic compounds have high melting points (NaCl 801 °C, MgO 2852 °C) because melting must loosen the pull between many ions; they conduct only when molten or dissolved, when the ions are free to move. Molecular substances have low melting points because only weak forces between molecules must be overcome (Cl₂ −102 °C, H₂O 0 °C), and they do not conduct. Networks such as diamond and SiO₂ are covalent too, but every atom is bonded to its neighbours, so their melting points are very high. The lamp in the simulation is simple: it is on or off. Very small currents, as in pure water or molten quartz, do not light it. The particle pictures are flat and not to scale.',
      ],
      id: [
        'Atom berikatan karena tersedia susunan elektron valensi yang energinya lebih rendah. Cara mencapainya sangat bergantung pada seberapa kuat tiap atom menarik elektron yang dipakai bersama, yang diukur sebagai keelektronegatifan (EN) pada skala Pauling (F = 3,98 tertinggi, Cs ≈ 0,79 terendah). Jika dua atom sangat berbeda EN-nya, atom yang lebih elektronegatif mengambil elektron sepenuhnya: Na (EN 0,93) menyerahkan satu elektron 3s-nya kepada Cl (EN 3,16), membentuk Na⁺ dan Cl⁻ yang tersusun dalam kisi dan ditahan gaya elektrostatik ke segala arah. Itulah ikatan ion. Jika nilai EN hampir sama, tak satu pun atom bisa merebut elektron, sehingga elektron dipakai bersama sebagai satu atau lebih pasangan: ikatan kovalen. Jika kedua atom identik, pemakaian bersamanya setara (nonpolar); jika berbeda sedang, pasangan elektron lebih dekat ke atom yang lebih elektronegatif dan ikatan memiliki ujung δ+ dan δ− (kovalen polar).',
        'Selisih ΔEN = |EN₁ − EN₂| adalah pedoman yang berguna. Buku teks sering menyebut ΔEN < 0,4 kovalen nonpolar, 0,4–1,7 kovalen polar, dan > 1,7 ion. Namun ikatan adalah rentang kontinu, bukan tiga kotak, dan sifat zat sungguhanlah yang menentukan. HF memiliki ΔEN 1,78 tetapi merupakan zat molekuler (titik didih 20 °C). AlCl₃ mengandung logam dan memiliki ΔEN 1,55, tetapi sudah menjadi gas pada 180 °C dan tidak pernah menyalakan lampu. Kombinasi logam dan nonlogam dengan ΔEN di atas sekitar 1,7 adalah resep paling aman untuk senyawa ion.',
        'Logam berikatan dengan cara yang berbeda lagi. Atomnya memiliki EN rendah dan hanya satu sampai tiga elektron valensi yang terikat lemah. Dalam sebongkah logam, elektron ini meninggalkan atom asalnya dan bergerak bebas di antara kisi kation, yang disebut lautan elektron. Ini menjelaskan mengapa logam menghantarkan listrik dalam keadaan padat (elektron bergerak), dapat ditempa (kation dapat bergeser sementara lautan elektron tetap menahannya), dan berkilau.',
        'Jenis ikatan terlihat pada sifat zat. Senyawa ion bertitik leleh tinggi (NaCl 801 °C, MgO 2852 °C) karena pelelehan harus melonggarkan tarikan di antara banyak ion; senyawa ion hanya menghantarkan listrik saat meleleh atau larut, ketika ionnya bebas bergerak. Zat molekuler bertitik leleh rendah karena hanya gaya lemah antarmolekul yang harus diatasi (Cl₂ −102 °C, H₂O 0 °C), dan tidak menghantarkan listrik. Jaringan seperti intan dan SiO₂ juga kovalen, tetapi setiap atom terikat pada tetangganya sehingga titik lelehnya sangat tinggi. Lampu dalam simulasi ini sederhana: menyala atau mati. Arus yang sangat kecil, seperti pada air murni atau kuarsa cair, tidak menyalakannya. Gambar partikelnya datar dan tidak sesuai skala.',
      ],
    },
    figure: {
      caption: {
        en: 'Three ways valence electrons settle. Left: Na transfers one electron to Cl, giving Na⁺ and Cl⁻ in a lattice (ΔEN 2.23). Middle: H and Cl share one pair that sits closer to Cl, so the bond is polar (ΔEN 0.96). Right: Na cations in a sea of delocalised electrons (ΔEN 0).',
        id: 'Tiga cara elektron valensi menata diri. Kiri: Na memindahkan satu elektron ke Cl, menghasilkan Na⁺ dan Cl⁻ dalam kisi (ΔEN 2,23). Tengah: H dan Cl memakai bersama satu pasangan yang lebih dekat ke Cl, sehingga ikatannya polar (ΔEN 0,96). Kanan: kation Na dalam lautan elektron terdelokalisasi (ΔEN 0).',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const dots = (cx, cy, r, n, skip = -1) => {
          let s = '';
          for (let k = 0; k < 8; k++) {
            if (k >= n && k !== skip) continue;
            const a = -Math.PI / 2 + (k * Math.PI) / 4;
            const x = (cx + Math.cos(a) * r).toFixed(1), y = (cy + Math.sin(a) * r).toFixed(1);
            s += `<circle cx="${x}" cy="${y}" r="2.6" fill="#fde047"/>`;
          }
          return s;
        };
        const sea = [[22, 158], [48, 172], [70, 150], [96, 176], [120, 154], [34, 196], [60, 212], [88, 200], [112, 214], [138, 196], [30, 232], [78, 228], [122, 232]]
          .map(([x, y]) => `<circle cx="${x + 220}" cy="${y - 36}" r="2.4" fill="#fde047"/>`).join('');
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Ionic, polar covalent and metallic bonding compared', 'Perbandingan ikatan ion, kovalen polar, dan logam')}">
  <style>text{font:11px system-ui,sans-serif;fill:currentColor}.t{font:bold 12px system-ui,sans-serif;fill:currentColor;text-anchor:middle}.s{font:bold 12px system-ui,sans-serif;fill:#0b1220;text-anchor:middle}.m{fill:none;stroke:currentColor;stroke-width:1;opacity:.4}</style>
  <text x="60" y="18" class="t">${L('Ionic', 'Ion')} · ΔEN 2.23</text>
  <circle cx="34" cy="60" r="13" fill="#f59e0b"/><text x="34" y="64" class="s">Na</text>
  <circle cx="92" cy="60" r="17" fill="#38bdf8"/><text x="92" y="64" class="s">Cl</text>
  ${dots(92, 60, 23, 7)}
  <circle cx="63" cy="40" r="3" fill="#fb923c"/>
  <path d="M48 48 Q63 30 86 38" fill="none" stroke="#fb923c" stroke-width="1.4" stroke-dasharray="3 2"/>
  <text x="20" y="34">+</text><text x="110" y="34">−</text>
  <g>
    <circle cx="22" cy="106" r="6" fill="#f59e0b"/><circle cx="42" cy="106" r="8" fill="#38bdf8"/><circle cx="62" cy="106" r="6" fill="#f59e0b"/><circle cx="82" cy="106" r="8" fill="#38bdf8"/><circle cx="102" cy="106" r="6" fill="#f59e0b"/>
    <circle cx="22" cy="126" r="8" fill="#38bdf8"/><circle cx="42" cy="126" r="6" fill="#f59e0b"/><circle cx="62" cy="126" r="8" fill="#38bdf8"/><circle cx="82" cy="126" r="6" fill="#f59e0b"/><circle cx="102" cy="126" r="8" fill="#38bdf8"/>
  </g>
  <text x="60" y="150" class="t" style="font-weight:400">${L('lattice of Na⁺ and Cl⁻', 'kisi Na⁺ dan Cl⁻')}</text>
  <text x="180" y="18" class="t">${L('Polar covalent', 'Kovalen polar')} · ΔEN 0.96</text>
  <circle cx="152" cy="70" r="10" fill="#38bdf8"/><text x="152" y="74" class="s">H</text>
  <circle cx="206" cy="70" r="17" fill="#38bdf8"/><text x="206" y="74" class="s">Cl</text>
  <circle cx="182" cy="64" r="2.8" fill="#fde047"/><circle cx="182" cy="76" r="2.8" fill="#fde047"/>
  ${dots(206, 70, 23, 7, -1).replace(/<circle cx="183\.0"[^>]*\/>/, '')}
  <text x="152" y="46" fill="#f87171">δ+</text><text x="200" y="40" fill="#f87171">δ−</text>
  <line x1="150" y1="104" x2="206" y2="104" stroke="#f87171" stroke-width="1.6"/>
  <path d="M199 99 L206 104 L199 109" fill="none" stroke="#f87171" stroke-width="1.6"/>
  <line x1="153" y1="99" x2="153" y2="109" stroke="#f87171" stroke-width="1.6"/>
  <text x="180" y="124" class="t" style="font-weight:400">${L('shared pair pulled to Cl', 'pasangan tertarik ke Cl')}</text>
  <text x="180" y="150" class="t" style="font-weight:400">HCl: b.p. −85 °C</text>
  <text x="300" y="18" class="t">${L('Metallic', 'Logam')} · ΔEN 0</text>
  <rect x="238" y="110" width="124" height="104" fill="none" class="m"/>
  <g>
    <circle cx="258" cy="130" r="9" fill="#f59e0b"/><circle cx="300" cy="130" r="9" fill="#f59e0b"/><circle cx="342" cy="130" r="9" fill="#f59e0b"/>
    <circle cx="258" cy="164" r="9" fill="#f59e0b"/><circle cx="300" cy="164" r="9" fill="#f59e0b"/><circle cx="342" cy="164" r="9" fill="#f59e0b"/>
    <circle cx="258" cy="198" r="9" fill="#f59e0b"/><circle cx="300" cy="198" r="9" fill="#f59e0b"/><circle cx="342" cy="198" r="9" fill="#f59e0b"/>
    <text x="258" y="134" class="s">+</text><text x="300" y="134" class="s">+</text><text x="342" y="134" class="s">+</text>
    <text x="258" y="168" class="s">+</text><text x="300" y="168" class="s">+</text><text x="342" y="168" class="s">+</text>
    <text x="258" y="202" class="s">+</text><text x="300" y="202" class="s">+</text><text x="342" y="202" class="s">+</text>
  </g>
  ${sea}
  <text x="300" y="60" class="t" style="font-weight:400">${L('cations + free electrons', 'kation + elektron bebas')}</text>
  <text x="300" y="78" class="t" style="font-weight:400">${L('conducts as a solid', 'menghantar saat padat')}</text>
  <text x="300" y="232" class="t" style="font-weight:400">Na: m.p. 98 °C</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Electronegativity (Pauling scale) measures how strongly an atom in a bond pulls shared electrons toward itself; it rises across a period and falls down a group.',
        'ΔEN < 0.4 → non-polar covalent, 0.4–1.7 → polar covalent, > 1.7 → ionic is a guideline, not a law; HF (1.78) is molecular and AlCl₃ (1.55) has strong covalent character.',
        'Ionic bonding transfers electrons to make ions; the formula balances charges (Mg²⁺ with 2 Cl⁻ → MgCl₂, 2 Al³⁺ with 3 O²⁻ → Al₂O₃).',
        'Covalent bonding shares pairs; the bond order equals the number of shared pairs (Cl–Cl 1, O=O 2, N≡N 3).',
        'Metallic bonding is a lattice of cations in a sea of delocalised electrons, which is why metals conduct as solids and bend without breaking.',
        'Bond type predicts properties: ionic → high m.p., conducts only when molten or dissolved; molecular covalent → low m.p., non-conductor; metallic → conductor in all states.',
      ],
      id: [
        'Keelektronegatifan (skala Pauling) mengukur seberapa kuat atom dalam ikatan menarik elektron bersama ke dirinya; nilainya naik sepanjang periode dan turun sepanjang golongan.',
        'ΔEN < 0,4 → kovalen nonpolar, 0,4–1,7 → kovalen polar, > 1,7 → ion adalah pedoman, bukan hukum; HF (1,78) bersifat molekuler dan AlCl₃ (1,55) berkarakter kovalen kuat.',
        'Ikatan ion memindahkan elektron untuk membentuk ion; rumusnya menyeimbangkan muatan (Mg²⁺ dengan 2 Cl⁻ → MgCl₂, 2 Al³⁺ dengan 3 O²⁻ → Al₂O₃).',
        'Ikatan kovalen memakai pasangan elektron bersama; orde ikatan sama dengan jumlah pasangan yang dipakai bersama (Cl–Cl 1, O=O 2, N≡N 3).',
        'Ikatan logam adalah kisi kation dalam lautan elektron terdelokalisasi, sehingga logam menghantarkan listrik saat padat dan dapat dibengkokkan tanpa patah.',
        'Jenis ikatan memprediksi sifat: ion → titik leleh tinggi, menghantar hanya saat meleleh atau larut; kovalen molekuler → titik leleh rendah, nonkonduktor; logam → konduktor dalam semua wujud.',
      ],
    },
    vocabulary: {
      en: [
        ['Electronegativity (EN)', 'The tendency of a bonded atom to attract shared electrons; dimensionless on the Pauling scale, from 0.79 (Cs) to 3.98 (F).'],
        ['Ionic bond', 'Electrostatic attraction between oppositely charged ions formed when one atom transfers electrons to another.'],
        ['Covalent bond', 'A bond in which two atoms share one or more pairs of electrons; single, double or triple according to the number of pairs.'],
        ['Polar covalent bond', 'A covalent bond whose shared pair is pulled toward the more electronegative atom, giving partial charges δ+ and δ−.'],
        ['Metallic bond', 'Attraction between a lattice of metal cations and the delocalised electrons that move freely among them.'],
        ['Lattice', 'The regular, repeating three-dimensional arrangement of ions (or atoms) in a crystalline solid.'],
      ],
      id: [
        ['Keelektronegatifan (EN)', 'Kecenderungan atom yang berikatan untuk menarik elektron bersama; tanpa satuan pada skala Pauling, dari 0,79 (Cs) hingga 3,98 (F).'],
        ['Ikatan ion', 'Tarikan elektrostatik antara ion bermuatan berlawanan yang terbentuk ketika satu atom memindahkan elektron ke atom lain.'],
        ['Ikatan kovalen', 'Ikatan ketika dua atom memakai bersama satu atau lebih pasangan elektron; tunggal, rangkap dua, atau rangkap tiga sesuai jumlah pasangan.'],
        ['Ikatan kovalen polar', 'Ikatan kovalen yang pasangan elektronnya tertarik ke atom yang lebih elektronegatif, menghasilkan muatan parsial δ+ dan δ−.'],
        ['Ikatan logam', 'Tarikan antara kisi kation logam dan elektron terdelokalisasi yang bergerak bebas di antaranya.'],
        ['Kisi', 'Susunan tiga dimensi yang teratur dan berulang dari ion (atau atom) dalam padatan kristal.'],
      ],
    },
    misconceptions: {
      en: [
        ['ΔEN above 1.7 always means the compound is ionic.', 'Not without a metal. HF (ΔEN 1.78), BF₃ (1.94) and SiF₄ (2.08) are all molecular covalent compounds. The 1.7 line works best for metal + non-metal pairs.'],
        ['In NaCl, one Na atom is bonded to one Cl atom as a molecule.', 'There are no NaCl molecules in the solid. Each Na⁺ is surrounded by six Cl⁻ and vice versa in a giant lattice; the formula gives only the ratio of ions.'],
        ['Ionic compounds conduct electricity because they contain charged ions.', 'Only when the ions can move. Solid NaCl is an insulator because the ions are locked in the lattice; molten or dissolved NaCl conducts well.'],
        ['Covalent bonds are weaker than ionic bonds, which is why covalent substances melt at low temperatures.', 'A C–C or H–O covalent bond is as strong as many ionic attractions. Molecular substances melt easily because melting breaks only the weak forces between molecules, not the covalent bonds inside them; diamond, a covalent network, melts above 3500 °C.'],
      ],
      id: [
        ['ΔEN di atas 1,7 selalu berarti senyawanya ionik.', 'Tidak jika tanpa logam. HF (ΔEN 1,78), BF₃ (1,94), dan SiF₄ (2,08) semuanya senyawa kovalen molekuler. Garis 1,7 paling cocok untuk pasangan logam + nonlogam.'],
        ['Dalam NaCl, satu atom Na berikatan dengan satu atom Cl sebagai molekul.', 'Tidak ada molekul NaCl dalam padatannya. Setiap Na⁺ dikelilingi enam Cl⁻ dan sebaliknya dalam kisi raksasa; rumus hanya memberikan perbandingan ion.'],
        ['Senyawa ion menghantarkan listrik karena mengandung ion bermuatan.', 'Hanya jika ionnya dapat bergerak. NaCl padat adalah isolator karena ionnya terkunci dalam kisi; NaCl lelehan atau larutan menghantar dengan baik.'],
        ['Ikatan kovalen lebih lemah daripada ikatan ion, itulah sebabnya zat kovalen meleleh pada suhu rendah.', 'Ikatan kovalen C–C atau H–O sekuat banyak tarikan ion. Zat molekuler mudah meleleh karena pelelehan hanya memutus gaya lemah antarmolekul, bukan ikatan kovalen di dalamnya; intan, jaringan kovalen, meleleh di atas 3500 °C.'],
      ],
    },
    realWorld: {
      en: [
        'Table salt (NaCl, ionic, m.p. 801 °C) dissolves in water and the solution conducts, which is why seawater is a far better conductor than pure water.',
        'Cooking oil and petrol are non-polar covalent molecules; they do not mix with water and are insulators, so spilled fuel does not short out electrical circuits.',
        'Copper wiring relies on metallic bonding: the delocalised electrons carry current, and the same mobility lets copper be drawn into thin wire.',
        'Aluminium chloride, AlCl₃, is used as a catalyst in organic chemistry precisely because its bonding is covalent enough for it to dissolve in organic solvents.',
        'Hydrofluoric acid, HF, etches glass. Its bond is polar covalent despite ΔEN 1.78, so it is a gas at 25 °C rather than a crystalline salt.',
      ],
      id: [
        'Garam dapur (NaCl, ion, titik leleh 801 °C) larut dalam air dan larutannya menghantar listrik, sehingga air laut jauh lebih konduktif daripada air murni.',
        'Minyak goreng dan bensin adalah molekul kovalen nonpolar; keduanya tidak bercampur dengan air dan bersifat isolator, sehingga tumpahan bahan bakar tidak membuat rangkaian listrik terhubung singkat.',
        'Kabel tembaga mengandalkan ikatan logam: elektron terdelokalisasi membawa arus, dan mobilitas yang sama memungkinkan tembaga ditarik menjadi kawat tipis.',
        'Aluminium klorida, AlCl₃, dipakai sebagai katalis dalam kimia organik justru karena ikatannya cukup kovalen sehingga larut dalam pelarut organik.',
        'Asam fluorida, HF, mengetsa kaca. Ikatannya kovalen polar meskipun ΔEN 1,78, sehingga berwujud gas pada 25 °C, bukan garam kristal.',
      ],
    },
    questions: {
      en: [
        { q: 'Mg (EN 1.31) pairs with O (EN 3.44). Calculate ΔEN, predict the bond type, and write the formula with ion charges.', a: 'ΔEN = 3.44 − 1.31 = 2.13 > 1.7 and a metal is present, so the bond is ionic. Mg loses 2 electrons (Mg²⁺) and O gains 2 (O²⁻); charges balance 1:1, so the formula is MgO.' },
        { q: 'H (2.20) and F (3.98) give ΔEN = 1.78, above the 1.7 line. Why is HF still a molecular substance with a polar covalent bond?', a: 'No metal is present. Both atoms are non-metals that hold their electrons tightly, so they share a pair rather than transfer it. The shared pair sits strongly toward F, making HF a very polar molecule, but it is still molecular: HF boils at 20 °C, whereas ionic solids melt at hundreds of degrees.' },
        { q: 'Which of these should conduct electricity when solid: NaCl, Cu, Cl₂, SiO₂? Explain using the bonding model.', a: 'Only Cu. Its delocalised electron sea carries charge. Solid NaCl has ions that cannot move, Cl₂ is a molecular substance with no free charges, and SiO₂ is a covalent network with all electrons locked in bonds.' },
        { q: 'Predict the order of ΔEN for Li–F, Na–F and K–F, and explain the trend from the periodic table.', a: 'K–F (3.16) > Na–F (3.05) > Li–F (3.00). Electronegativity falls down group 1 (Li 0.98, Na 0.93, K 0.82) because the valence electron is farther from the nucleus and better shielded, so the difference from F grows.' },
      ],
      id: [
        { q: 'Mg (EN 1,31) berpasangan dengan O (EN 3,44). Hitung ΔEN, prediksi jenis ikatan, dan tuliskan rumus beserta muatan ionnya.', a: 'ΔEN = 3,44 − 1,31 = 2,13 > 1,7 dan ada logam, sehingga ikatannya ion. Mg melepas 2 elektron (Mg²⁺) dan O menerima 2 (O²⁻); muatan seimbang 1:1, jadi rumusnya MgO.' },
        { q: 'H (2,20) dan F (3,98) memberi ΔEN = 1,78, di atas garis 1,7. Mengapa HF tetap zat molekuler dengan ikatan kovalen polar?', a: 'Tidak ada logam. Kedua atom adalah nonlogam yang memegang elektronnya erat, sehingga keduanya memakai bersama satu pasangan, bukan memindahkannya. Pasangan itu sangat condong ke F, membuat HF molekul yang sangat polar, tetapi tetap molekuler: HF mendidih pada 20 °C, sedangkan padatan ion meleleh pada ratusan derajat.' },
        { q: 'Mana yang menghantarkan listrik saat padat: NaCl, Cu, Cl₂, SiO₂? Jelaskan dengan model ikatan.', a: 'Hanya Cu. Lautan elektron terdelokalisasinya membawa muatan. NaCl padat memiliki ion yang tidak dapat bergerak, Cl₂ zat molekuler tanpa muatan bebas, dan SiO₂ jaringan kovalen dengan semua elektron terkunci dalam ikatan.' },
        { q: 'Prediksi urutan ΔEN untuk Li–F, Na–F, dan K–F, dan jelaskan kecenderungannya dari tabel periodik.', a: 'K–F (3,16) > Na–F (3,05) > Li–F (3,00). Keelektronegatifan turun sepanjang golongan 1 (Li 0,98, Na 0,93, K 0,82) karena elektron valensi makin jauh dari inti dan lebih terperisai, sehingga selisihnya dengan F makin besar.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Solid salt leaves the lamp dark, molten salt lights it. What has changed?', options: [
          { text: 'Only now have ions formed', why: 'The solid already consists of ions. Show the particles at 20 °C.' },
          { text: 'The ions can move past each other', why: 'Yes. The charges were there before, but fixed in place.', right: true },
          { text: 'The ions have turned into free electrons', why: 'The electrons stay with the ions. Free electrons belong to metals.' },
        ] },
        { q: 'HF has ΔEN 1.78, more than 1.7. In the sim it never conducts and is a gas at 20 °C. What follows?', options: [
          { text: 'HF is ionic, because the number decides', why: 'An ionic substance would be a solid at 20 °C and conduct when molten.' },
          { text: 'The electronegativities must be wrong', why: 'The values are fine. The limit of 1.7 is only a rough guide.' },
          { text: 'HF consists of molecules; the 1.7 rule is only a guide', why: 'Yes. The properties decide, not the number.', right: true },
        ] },
        { q: 'A grey solid melts at 232 °C and conducts both as a solid and as a liquid. What is it?', options: [
          { text: 'A salt with a low melting point', why: 'A salt would not conduct as a solid.' },
          { text: 'A metal', why: 'Yes. It is tin. Only metals pass the test as a solid and as a liquid here.', right: true },
          { text: 'A molecular substance, because it melts easily', why: 'Easy melting fits, but molecules carry no current.' },
        ] },
      ],
      id: [
        { q: 'Garam padat membuat lampu tetap mati, garam cair menyalakannya. Apa yang berubah?', options: [
          { text: 'Baru sekarang ionnya terbentuk', why: 'Padatannya sudah terdiri atas ion. Tampilkan partikelnya pada 20 °C.' },
          { text: 'Ionnya bisa bergerak melewati satu sama lain', why: 'Benar. Muatannya sudah ada sebelumnya, tetapi terkunci di tempat.', right: true },
          { text: 'Ionnya berubah menjadi elektron bebas', why: 'Elektronnya tetap pada ion. Elektron bebas dimiliki logam.' },
        ] },
        { q: 'HF memiliki ΔEN 1,78, lebih dari 1,7. Di sim ia tidak pernah menghantar dan berupa gas pada 20 °C. Apa kesimpulannya?', options: [
          { text: 'HF ionik, karena angkanya yang menentukan', why: 'Zat ionik akan berupa padatan pada 20 °C dan menghantar saat meleleh.' },
          { text: 'Nilai keelektronegatifannya pasti salah', why: 'Nilainya benar. Batas 1,7 hanyalah pedoman kasar.' },
          { text: 'HF terdiri atas molekul; aturan 1,7 hanya pedoman', why: 'Benar. Sifatnya yang menentukan, bukan angkanya.', right: true },
        ] },
        { q: 'Suatu padatan abu-abu meleleh pada 232 °C dan menghantar baik saat padat maupun saat cair. Apa itu?', options: [
          { text: 'Garam bertitik leleh rendah', why: 'Garam tidak menghantar saat padat.' },
          { text: 'Logam', why: 'Benar. Itu timah. Di sini hanya logam yang lulus uji saat padat dan saat cair.', right: true },
          { text: 'Zat molekuler, karena mudah meleleh', why: 'Mudah meleleh memang cocok, tetapi molekul tidak membawa arus.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils find four kinds of substances by testing them, and only then explain them with particles.',
        time: '60 minutes',
        before: 'Pass round a salt crystal, a piece of copper and a candle. Which would survive a hot oven, and which would work as a wire?',
        during: 'Leave the particle picture off until the groups have names. Share out the substances so that every group has a metal, a salt and something that is neither.',
        after: 'Draw a table with two questions: conducts as a solid? conducts as a liquid? Pupils place every substance in it, X and Y too.',
        answers: [
          'Conduct as solid and liquid: Cu, Na, Al. Only as a liquid: NaCl, MgO, LiF. Never: H₂O, Cl₂, HCl, HF, AlCl₃, SiO₂.',
          'ΔEN: NaCl 2.23, MgO 2.13, LiF 3.00, HF 1.78, AlCl₃ 1.55, SiO₂ 1.54, H₂O 1.24, HCl 0.96, metals and Cl₂ 0.',
          'HF is above 1.7 but molecular. AlCl₃ does not behave like a salt: it turns into gas at 180 °C and never conducts. It is not a liquid at 1 atm.',
          'X is liquid from 740 °C and conducts only then: ions (it is KBr, 734 °C). Y is liquid from 30 °C and conducts always: a metal (gallium, 29.8 °C).',
          'Try this 1: Cl₂, HCl and HF. Try this 2: free electrons in sodium, ions in salt. Try this 3: between 1,710 and 1,720 °C (1,713 °C); the lamp stays dark.',
        ],
        listen: '“Salt has no ions until it melts.” Go back to the particle picture of the solid.',
        oneDevice: 'Before every test, pupils hold up a card “on” or “off”. After six substances they must also say why.',
      },
      id: {
        goal: 'Siswa menemukan empat jenis zat dengan mengujinya, baru kemudian menjelaskannya dengan partikel.',
        time: '60 menit',
        before: 'Edarkan kristal garam, sepotong tembaga, dan lilin. Mana yang tahan di oven panas, dan mana yang bisa menjadi kabel?',
        during: 'Jangan tampilkan gambar partikel sebelum kelompoknya diberi nama. Bagi zatnya sehingga setiap kelompok mendapat logam, garam, dan zat yang bukan keduanya.',
        after: 'Buat tabel dengan dua pertanyaan: menghantar saat padat? menghantar saat cair? Siswa menempatkan semua zat di dalamnya, juga X dan Y.',
        answers: [
          'Menghantar saat padat dan cair: Cu, Na, Al. Hanya saat cair: NaCl, MgO, LiF. Tidak pernah: H₂O, Cl₂, HCl, HF, AlCl₃, SiO₂.',
          'ΔEN: NaCl 2,23, MgO 2,13, LiF 3,00, HF 1,78, AlCl₃ 1,55, SiO₂ 1,54, H₂O 1,24, HCl 0,96, logam dan Cl₂ 0.',
          'HF di atas 1,7 tetapi molekuler. AlCl₃ tidak berperilaku seperti garam: menjadi gas pada 180 °C dan tidak pernah menghantar. Pada 1 atm tidak ada wujud cairnya.',
          'X cair mulai 740 °C dan hanya menghantar saat itu: ion (zatnya KBr, 734 °C). Y cair mulai 30 °C dan selalu menghantar: logam (galium, 29,8 °C).',
          'Coba ini 1: Cl₂, HCl, dan HF. Coba ini 2: elektron bebas dalam natrium, ion dalam garam. Coba ini 3: antara 1.710 dan 1.720 °C (1.713 °C); lampunya tetap mati.',
        ],
        listen: '“Garam belum punya ion sebelum meleleh.” Kembali ke gambar partikel padatannya.',
        oneDevice: 'Sebelum tiap pengujian, siswa mengangkat kartu “menyala” atau “mati”. Setelah enam zat, mereka juga harus menyebutkan alasannya.',
      },
    },
  },
};
