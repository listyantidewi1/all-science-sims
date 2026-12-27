// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Find out by experiment which part of a seedling senses light and which part bends.',
      'Show with jelly blocks that a substance from the tip, auxin, moves to the shaded side and makes it grow faster.',
      'Use a measured line to find an unknown amount of auxin.',
      'Explain why the same substance bends shoots up and roots down.',
    ],
    id: [
      'Mencari tahu lewat percobaan bagian kecambah mana yang merasakan cahaya dan bagian mana yang membengkok.',
      'Menunjukkan dengan balok agar bahwa zat dari ujung, yaitu auksin, berpindah ke sisi teduh dan membuatnya tumbuh lebih cepat.',
      'Memakai garis hasil pengukuran untuk menentukan jumlah auksin yang belum diketahui.',
      'Menjelaskan mengapa zat yang sama membengkokkan batang ke atas dan akar ke bawah.',
    ],
  },
  tryThis: {
    en: [
      'Lamp on the right, 100% of the time: compare the seedling with a dark cap and the one with a dark sleeve below the tip. Which one bends?',
      'Blocks of jelly: compare 80 and 160 µg/L of auxin. Does twice as much bend the seedling twice as far?',
      'Lay a seedling flat and take off its root cap. At 100% of the time, has the root still grown? Has it turned?',
    ],
    id: [
      'Lampu di kanan, waktu 100%: bandingkan kecambah bertudung gelap dengan yang memakai selubung gelap di bawah ujung. Mana yang membengkok?',
      'Balok agar: bandingkan auksin 80 dan 160 µg/L. Apakah dua kali lebih banyak membengkokkan kecambah dua kali lebih jauh?',
      'Rebahkan kecambah dan lepaskan tudung akarnya. Pada waktu 100%, apakah akarnya tetap tumbuh? Apakah akarnya berbelok?',
    ],
  },

  learn: {
    background: {
      en: [
        'Plants cannot move from place to place, but they can grow in a chosen direction. A growth response to a directional stimulus is a tropism: positive if the organ grows towards the stimulus, negative if away. Shoots show positive phototropism (towards light) and negative gravitropism (away from gravity); roots show positive gravitropism and are usually indifferent or weakly negative to light. Bending is produced by differential growth: cells on one side of the organ elongate faster than cells on the other, so the longer side ends up on the outside of the curve.',
        'The signal is the hormone auxin, indole-3-acetic acid (IAA), made in the shoot tip and transported down the stem. In 1880 Charles Darwin and his son Francis showed that covering the tip of a grass seedling stopped it bending towards light, although the bend is made lower down. In 1913 Boysen-Jensen found that the signal could pass through jelly, but not through a thin plate of mica: a plate in the shaded half stopped the bending, a plate in the lit half did not. So something travels down on the shaded side. In the late 1920s Frits Went caught it in blocks of agar jelly. A block on one half of a cut seedling made that half grow faster, and the bend was in proportion to the auxin. From a tip lit on one side about two thirds of the auxin came out on the shaded side.',
        'Why does the same hormone make roots bend the opposite way? The answer is in the curves of the figure. Shoot cells grow fastest at roughly 10⁻⁶ to 10⁻⁵ mol/L of auxin. Root cells are far more sensitive: amounts that help a shoot slow a root down. When a plant is laid on its side, starch grains (statoliths) sink to the lower side of special cells. In the root these cells lie in the root cap. Auxin is then sent to the lower side in both organs. In the shoot the lower side grows faster and the tip curves upwards; in the root the lower side is slowed, the upper side outgrows it and the tip curves downwards.',
        'Real bending takes hours. The sim works out the angles from a few numbers: a shoot 1.5 mm thick that grows 1 mm in an hour, two thirds of the auxin on the shaded or lower side, and growth in proportion to auxin. As the shoot turns towards the lamp, less light falls on it from the side, and gravity begins to pull the auxin back, so the bend slows down. This is a simplified model. Real seedlings start only after some minutes, they differ from each other, and the exact angles depend on the plant, the light and the temperature. The experiments with cap, jelly and plates are drawn as clear yes or no results.',
      ],
      id: [
        'Tumbuhan tidak dapat berpindah tempat, tetapi dapat tumbuh ke arah yang dipilih. Respons tumbuh terhadap rangsang berarah disebut tropisme: positif jika organ tumbuh menuju rangsang, negatif jika menjauh. Batang menunjukkan fototropisme positif (menuju cahaya) dan gravitropisme negatif (menjauhi gravitasi); akar menunjukkan gravitropisme positif dan biasanya acuh atau sedikit negatif terhadap cahaya. Pembengkokan dihasilkan oleh pertumbuhan diferensial: sel di satu sisi organ memanjang lebih cepat daripada sel di sisi lain, sehingga sisi yang lebih panjang berada di luar lengkungan.',
        'Sinyalnya adalah hormon auksin, asam indol-3-asetat (IAA), yang dibuat di ujung batang dan diangkut turun sepanjang batang. Pada 1880 Charles Darwin dan putranya, Francis, menunjukkan bahwa menutup ujung kecambah rumput menghentikan pembengkokan ke arah cahaya, padahal bengkoknya terjadi lebih ke bawah. Pada 1913 Boysen-Jensen menemukan bahwa sinyal itu dapat melewati agar, tetapi tidak dapat menembus pelat mika tipis: pelat di separuh sisi teduh menghentikan pembengkokan, pelat di separuh sisi terang tidak. Jadi ada sesuatu yang turun di sisi teduh. Pada akhir 1920-an Frits Went menangkapnya di dalam balok agar. Balok di separuh kecambah yang dipotong membuat separuh itu tumbuh lebih cepat, dan bengkoknya sebanding dengan auksinnya. Dari ujung yang disinari dari satu sisi, sekitar dua pertiga auksin keluar di sisi teduh.',
        'Mengapa hormon yang sama membuat akar membengkok ke arah berlawanan? Jawabannya ada pada kurva di gambar. Sel batang tumbuh paling cepat pada kira-kira 10⁻⁶ sampai 10⁻⁵ mol/L auksin. Sel akar jauh lebih peka: jumlah yang membantu batang justru memperlambat akar. Ketika tumbuhan direbahkan, butir pati (statolit) tenggelam ke sisi bawah sel-sel khusus. Pada akar sel-sel ini berada di tudung akar. Auksin lalu dikirim ke sisi bawah pada kedua organ. Pada batang sisi bawah tumbuh lebih cepat dan ujungnya melengkung ke atas; pada akar sisi bawah diperlambat, sisi atas tumbuh melebihinya, dan ujungnya melengkung ke bawah.',
        'Pembengkokan nyata memakan waktu berjam-jam. Simulasi menghitung sudutnya dari beberapa angka: batang setebal 1,5 mm yang tumbuh 1 mm dalam satu jam, dua pertiga auksin di sisi teduh atau sisi bawah, dan pertumbuhan yang sebanding dengan auksin. Saat batang berbelok ke arah lampu, makin sedikit cahaya yang mengenainya dari samping, dan gravitasi mulai menarik auksin kembali, sehingga pembengkokannya melambat. Ini model yang disederhanakan. Kecambah nyata baru mulai setelah beberapa menit, berbeda satu sama lain, dan sudut tepatnya bergantung pada jenis tumbuhan, cahaya, dan suhu. Percobaan dengan tudung, agar, dan pelat digambarkan sebagai hasil ya atau tidak yang jelas.',
      ],
    },
    figure: {
      caption: {
        en: 'Top left: unilateral light moves auxin (magenta) to the shaded side of the shoot tip; that side elongates more and the shoot bends towards the lamp. Top right: a seedling laid on its side; auxin collects on the lower side of both organs, so the shoot (stimulated) bends up and the root (inhibited) bends down. Below: growth rate against log auxin concentration; shoots peak near 10⁻⁶–10⁻⁵ mol/L, roots near 10⁻¹⁰ and are inhibited above 10⁻⁹.',
        id: 'Kiri atas: cahaya satu sisi memindahkan auksin (magenta) ke sisi teduh ujung batang; sisi itu memanjang lebih banyak dan batang membengkok menuju lampu. Kanan atas: kecambah yang direbahkan; auksin terkumpul di sisi bawah kedua organ, sehingga batang (dirangsang) membengkok ke atas dan akar (dihambat) membengkok ke bawah. Bawah: laju tumbuh terhadap log konsentrasi auksin; batang puncak dekat 10⁻⁶–10⁻⁵ mol/L, akar dekat 10⁻¹⁰ dan terhambat di atas 10⁻⁹.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        // dose-response curves, x: log10 M from -12 to -3 mapped to 50..390, y: growth -0.3..1 mapped to 470..320
        const X = (lx) => 50 + ((lx + 12) / 9) * 340;
        const Y = (g) => 470 - ((g + 0.3) / 1.3) * 150;
        const gs = (x) => Math.exp(-((x + 5.5) ** 2) / (2 * 1.6 * 1.6)) - 0.3 / (1 + Math.exp(-2 * (x + 3.5)));
        const gr = (x) => { const rise = 1 / (1 + Math.exp(-1.5 * (x + 11.5))); const inh = 1 - 1 / (1 + Math.exp(-2.5 * (x + 9.3))); return rise * inh - 0.3 / (1 + Math.exp(-2 * (x + 8))); };
        let ps = '', prr = '';
        for (let x = -12; x <= -3.001; x += 0.25) {
          ps += `${ps ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(gs(x)).toFixed(1)} `;
          prr += `${prr ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(gr(x)).toFixed(1)} `;
        }
        return `
<svg viewBox="0 0 408 516" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Auxin redistribution in phototropism and gravitropism, and the growth-rate vs auxin curves for shoot and root', 'Redistribusi auksin pada fototropisme dan gravitropisme, serta kurva laju tumbuh terhadap auksin untuk batang dan akar')}">
  <style>text{font:16.4px system-ui,sans-serif;fill:currentColor}.h{font:bold 16.6px system-ui,sans-serif;fill:currentColor}.ax{stroke:currentColor;stroke-width:1.2;fill:none}.st{stroke:#22c55e;stroke-width:8;fill:none;stroke-linecap:round}.rt{stroke:#d4a373;stroke-width:6.5;fill:none;stroke-linecap:round}.au{stroke:#ec4899;stroke-width:4;fill:none;stroke-linecap:round}</style>
  <text x="95" y="18" text-anchor="middle" class="h">${L('phototropism', 'fototropisme')}</text>
  <circle cx="170" cy="52" r="12" fill="#facc15"/>
  ${[[154, 48, 124, 48], [155, 56, 126, 62], [159, 64, 132, 76]].map(([a, b, c, d]) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#eab308" stroke-width="2"/>`).join('')}
  <path d="M75 178 L75 132 C75 104 84 86 104 70" class="st"/>
  <path d="M68.5 134 C68.5 104 78 82 97 66" class="au"/>
  <rect x="35" y="178" width="85" height="30" fill="rgba(180,120,60,0.35)"/>
  <line x1="75" y1="180" x2="75" y2="220" class="rt"/>
  <text x="2" y="106">${L('auxin', 'auksin')}</text><text x="2" y="124">${L('(shade)', '(teduh)')}</text>
  <text x="95" y="244" text-anchor="middle">${L('the shaded side', 'sisi teduh tumbuh')}</text><text x="95" y="262" text-anchor="middle">${L('grows faster', 'lebih cepat')}</text>
  <text x="308" y="18" text-anchor="middle" class="h">${L('gravitropism', 'gravitropisme')}</text>
  <path d="M226 36 L226 72 M220 64 L226 73 L232 64" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="236" y="58">g</text>
  <rect x="282" y="104" width="38" height="56" fill="rgba(180,120,60,0.35)"/>
  <path d="M284 132 L260 132 C246 132 240 142 238 160" class="rt"/>
  <path d="M284 137.5 L262 137.5 C252 137.5 246 146 244 160" class="au"/>
  <path d="M320 132 L352 132 C374 132 384 120 389 98" class="st"/>
  <path d="M324 138.5 L354 138.5 C380 138.5 390 124 396 99" class="au"/>
  <text x="404" y="84" text-anchor="end">${L('shoot: up', 'batang: ke atas')}</text>
  <text x="216" y="184">${L('root: down', 'akar: ke bawah')}</text>
  ${L(['auxin collects on the', 'lower side: stimulates', 'shoot, inhibits root'], ['auksin di sisi bawah', 'merangsang batang,', 'menghambat akar']).map((t, i) => `<text x="306" y="${226 + i * 18}" text-anchor="middle">${t}</text>`).join('')}
  <text x="50" y="300" class="h">${L('growth rate vs auxin (IAA)', 'laju tumbuh vs auksin (IAA)')}</text>
  <line x1="50" y1="${Y(0)}" x2="390" y2="${Y(0)}" class="ax"/>
  <line x1="50" y1="316" x2="50" y2="470" class="ax"/>
  <path d="${ps.trim()}" stroke="#22c55e" stroke-width="2.6" fill="none"/>
  <path d="${prr.trim()}" stroke="#d4a373" stroke-width="2.6" fill="none"/>
  ${['10⁻¹²', '10⁻⁹', '10⁻⁶', '10⁻³'].map((t, i) => `<text x="${X(-12 + 3 * i) - (i === 3 ? 6 : 0)}" y="490" text-anchor="middle">${t}</text>`).join('')}
  <text x="220" y="510" text-anchor="middle">${L('auxin concentration (mol/L)', 'konsentrasi auksin (mol/L)')}</text>
  <text x="${X(-11.8)}" y="${Y(0.86)}">${L('root', 'akar')}</text>
  <text x="${X(-4.4)}" y="${Y(1)}">${L('shoot', 'batang')}</text>
  <text x="${X(-6.3)}" y="${Y(-0.3) - 6}">${L('inhibition', 'penghambatan')}</text>
  ${[['0', 0], ['+', 1], ['−', -0.3]].map(([t, g]) => `<text x="40" y="${Y(g) + 6}" text-anchor="end">${t}</text>`).join('')}
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'A tropism is a directional growth response: positive towards the stimulus, negative away. Shoots are positively phototropic and negatively gravitropic; roots are positively gravitropic.',
        'Bending is differential growth: the side that elongates more becomes the outside of the curve. No cell moves; cells on one side simply grow longer.',
        'Auxin (IAA) is produced in the shoot tip and redistributed to the shaded side (phototropism) or lower side (gravitropism) before being transported down the organ.',
        'Shoot cells are stimulated by auxin up to about 10⁻⁵ mol/L, whereas root cells have an optimum near 10⁻¹⁰ mol/L and are inhibited above 10⁻⁹, so the same redistribution bends shoots up and roots down.',
        'Darwin (tip cover), Boysen-Jensen (gelatin vs mica) and Went (agar blocks) showed the signal is a diffusible chemical from the tip; removing the tip abolishes bending.',
        'Bend angle is a measurable response: in the sim it increases with light angle and saturates as the tip aligns with the lamp; real coleoptiles bend about 30° in 2–3 hours.',
      ],
      id: [
        'Tropisme adalah respons tumbuh berarah: positif menuju rangsang, negatif menjauh. Batang bersifat fototropik positif dan gravitropik negatif; akar bersifat gravitropik positif.',
        'Pembengkokan adalah pertumbuhan diferensial: sisi yang memanjang lebih banyak menjadi bagian luar lengkungan. Tidak ada sel yang berpindah; sel di satu sisi hanya tumbuh lebih panjang.',
        'Auksin (IAA) diproduksi di ujung batang dan didistribusikan ulang ke sisi teduh (fototropisme) atau sisi bawah (gravitropisme) sebelum diangkut turun sepanjang organ.',
        'Sel batang dirangsang auksin hingga sekitar 10⁻⁵ mol/L, sedangkan sel akar memiliki optimum dekat 10⁻¹⁰ mol/L dan terhambat di atas 10⁻⁹, sehingga redistribusi yang sama membengkokkan batang ke atas dan akar ke bawah.',
        'Darwin (penutup ujung), Boysen-Jensen (gelatin vs mika), dan Went (blok agar) menunjukkan sinyalnya adalah zat kimia yang berdifusi dari ujung; membuang ujung meniadakan pembengkokan.',
        'Sudut bengkok adalah respons terukur: dalam simulasi sudut bertambah seiring sudut cahaya dan jenuh saat ujung sejajar dengan lampu; koleoptil nyata membengkok sekitar 30° dalam 2–3 jam.',
      ],
    },
    vocabulary: {
      en: [
        ['Tropism', 'A growth movement of a plant organ towards (positive) or away from (negative) a directional stimulus such as light or gravity.'],
        ['Phototropism', 'Growth towards (shoots) or away from (some roots) a light source, caused by auxin accumulating on the shaded side.'],
        ['Gravitropism (geotropism)', 'Growth response to gravity: shoots grow upward (negative), roots downward (positive).'],
        ['Auxin (IAA)', 'Indole-3-acetic acid, the plant hormone made in shoot tips that promotes cell elongation in shoots at about 10⁻⁶ mol/L and inhibits root elongation above about 10⁻⁹ mol/L.'],
        ['Differential growth', 'Faster elongation on one side of an organ than the other, which bends the organ towards the slower side.'],
        ['Coleoptile', 'The protective sheath around the shoot of a grass seedling, used in the classic phototropism experiments.'],
        ['Statolith', 'A dense starch-filled plastid that settles to the lower side of a cell and signals the direction of gravity.'],
      ],
      id: [
        ['Tropisme', 'Gerak tumbuh organ tumbuhan menuju (positif) atau menjauhi (negatif) rangsang berarah seperti cahaya atau gravitasi.'],
        ['Fototropisme', 'Pertumbuhan menuju (batang) atau menjauhi (beberapa akar) sumber cahaya, disebabkan auksin yang menumpuk di sisi teduh.'],
        ['Gravitropisme (geotropisme)', 'Respons tumbuh terhadap gravitasi: batang tumbuh ke atas (negatif), akar ke bawah (positif).'],
        ['Auksin (IAA)', 'Asam indol-3-asetat, hormon tumbuhan yang dibuat di ujung batang, memacu pemanjangan sel batang pada sekitar 10⁻⁶ mol/L dan menghambat pemanjangan akar di atas sekitar 10⁻⁹ mol/L.'],
        ['Pertumbuhan diferensial', 'Pemanjangan yang lebih cepat di satu sisi organ daripada sisi lain, yang membengkokkan organ ke arah sisi yang lebih lambat.'],
        ['Koleoptil', 'Selubung pelindung di sekitar tunas kecambah rumput, dipakai dalam percobaan fototropisme klasik.'],
        ['Statolit', 'Plastid padat berisi pati yang mengendap ke sisi bawah sel dan memberi sinyal arah gravitasi.'],
      ],
    },
    misconceptions: {
      en: [
        ['The plant bends because its cells move or lean towards the light.', 'Cells do not move. The shaded side simply grows longer than the lit side, and the longer side ends up on the outside of the bend.'],
        ['Auxin always makes plant cells grow faster.', 'It depends on the organ and the dose. Root cells are about 10 000 times more sensitive than shoot cells, so the auxin concentration that stimulates a shoot inhibits a root. That is why roots bend down and shoots up.'],
        ['Light is what makes the stem grow.', 'In the sim the seedling with a dark cap grows just as much, but straight up; light only directs where auxin goes. Seedlings in the dark actually grow taller (etiolation).'],
        ['The tip bends because that is where the light hits.', 'The tip senses light but the bending happens in the growing zone below it. Darwin showed this by covering only the tip, which stopped the bending lower down.'],
      ],
      id: [
        ['Tumbuhan membengkok karena selnya bergerak atau condong ke arah cahaya.', 'Sel tidak bergerak. Sisi teduh hanya tumbuh lebih panjang daripada sisi yang disinari, dan sisi yang lebih panjang berada di luar lengkungan.'],
        ['Auksin selalu membuat sel tumbuhan tumbuh lebih cepat.', 'Tergantung organ dan dosisnya. Sel akar sekitar 10.000 kali lebih peka daripada sel batang, sehingga konsentrasi auksin yang merangsang batang justru menghambat akar. Itulah sebabnya akar membengkok ke bawah dan batang ke atas.'],
        ['Cahaya adalah yang membuat batang tumbuh.', 'Dalam simulasi kecambah bertudung gelap tumbuh sama banyak, tetapi lurus ke atas; cahaya hanya mengarahkan ke mana auksin pergi. Kecambah di tempat gelap justru tumbuh lebih tinggi (etiolasi).'],
        ['Ujung membengkok karena di sanalah cahaya mengenai.', 'Ujung merasakan cahaya tetapi pembengkokan terjadi di zona tumbuh di bawahnya. Darwin menunjukkannya dengan menutup hanya ujungnya, yang menghentikan pembengkokan di bagian bawah.'],
      ],
    },
    realWorld: {
      en: [
        'Houseplants on a windowsill lean towards the glass; rotating the pot a quarter turn every few days keeps them growing straight.',
        'Synthetic auxins such as 2,4-D are used as selective weedkillers: at high doses they overstimulate broad-leaved weeds until they die, while grasses and cereals are much less affected.',
        'Rooting powder for cuttings contains the auxin IBA, which promotes root formation at the cut surface.',
        'On the International Space Station, seedlings grown in microgravity have no gravitropic cue and send roots in random directions unless a light gradient guides them.',
        'Sunflower heads track the sun across the sky each day (heliotropism) through auxin-driven differential growth on the east and west sides of the stem.',
      ],
      id: [
        'Tanaman hias di ambang jendela condong ke arah kaca; memutar pot seperempat putaran tiap beberapa hari membuatnya tumbuh lurus.',
        'Auksin sintetis seperti 2,4-D dipakai sebagai herbisida selektif: pada dosis tinggi senyawa ini merangsang gulma berdaun lebar secara berlebihan hingga mati, sementara rumput dan serealia jauh lebih sedikit terpengaruh.',
        'Serbuk perangsang akar untuk stek mengandung auksin IBA, yang memacu pembentukan akar di permukaan potongan.',
        'Di Stasiun Luar Angkasa Internasional, kecambah yang ditumbuhkan dalam mikrogravitasi tidak memiliki isyarat gravitropik dan mengirim akar ke arah acak kecuali ada gradien cahaya yang memandu.',
        'Bunga matahari mengikuti matahari melintasi langit setiap hari (heliotropisme) melalui pertumbuhan diferensial berbasis auksin di sisi timur dan barat batang.',
      ],
    },
    questions: {
      en: [
        { q: 'Went caught the auxin from the two halves of a tip that was lit from one side. The left block got 57 parts and the right block 27. On which side was the lamp, and which way does such a shoot bend?', a: 'The lamp was on the right: more auxin comes out on the shaded side, here the left. Auxin makes the cells of a shoot grow longer, so the left side grows faster and the shoot bends to the right, towards the lamp.' },
        { q: 'A seedling without its tip and a seedling with a dark cap both stay straight beside a lamp. Yet the two results mean different things. Explain.', a: 'Without its tip the seedling has hardly any auxin: it almost stops growing, so it cannot bend. With the cap it still grows normally, but the tip cannot sense the lamp, so the auxin comes down equally on both sides. The tip is both the eye and the source of the signal.' },
        { q: 'Use the growth-rate curve to explain why a seedling laid horizontally bends its shoot up but its root down, even though auxin collects on the lower side of both.', a: 'The lower side of both organs receives more auxin. In the shoot the concentration (~10⁻⁶ mol/L) lies on the rising part of the shoot curve, so the lower side grows faster and pushes the tip upward. In the root the concentration (~10⁻¹⁰ to 10⁻⁹ mol/L) is above the root optimum, so the lower side is inhibited, the upper side grows faster and the tip turns downward.' },
        { q: 'In the sim a shoot bends 28.6° in the first 90 minutes beside a lamp, but only 11.6° more in the next 90. Why does it slow down?', a: 'As the shoot turns towards the lamp, the light meets its tip more from the front and less from the side, so the difference in auxin shrinks. At the same time the shoot is no longer upright, and gravity sends auxin to its lower side, which works against the bend.' },
      ],
      id: [
        { q: 'Went menangkap auksin dari dua paruh ujung yang disinari dari satu sisi. Balok kiri mendapat 57 bagian dan balok kanan 27. Di sisi mana lampunya, dan ke mana batang seperti itu membengkok?', a: 'Lampunya di kanan: lebih banyak auksin keluar di sisi teduh, di sini sisi kiri. Auksin membuat sel batang tumbuh lebih panjang, sehingga sisi kiri tumbuh lebih cepat dan batang membengkok ke kanan, ke arah lampu.' },
        { q: 'Kecambah tanpa ujung dan kecambah bertudung gelap sama-sama tetap lurus di samping lampu. Namun kedua hasil itu berbeda artinya. Jelaskan.', a: 'Tanpa ujung, kecambah hampir tidak punya auksin: pertumbuhannya hampir berhenti, sehingga tidak dapat membengkok. Dengan tudung, kecambah tetap tumbuh normal, tetapi ujungnya tidak dapat merasakan lampu, sehingga auksin turun sama banyak di kedua sisi. Ujung adalah mata sekaligus sumber sinyalnya.' },
        { q: 'Gunakan kurva laju tumbuh untuk menjelaskan mengapa kecambah yang direbahkan membengkokkan batang ke atas tetapi akar ke bawah, padahal auksin terkumpul di sisi bawah keduanya.', a: 'Sisi bawah kedua organ menerima lebih banyak auksin. Pada batang konsentrasinya (~10⁻⁶ mol/L) berada di bagian naik kurva batang, sehingga sisi bawah tumbuh lebih cepat dan mendorong ujung ke atas. Pada akar konsentrasinya (~10⁻¹⁰ sampai 10⁻⁹ mol/L) berada di atas optimum akar, sehingga sisi bawah terhambat, sisi atas tumbuh lebih cepat dan ujung berbalik ke bawah.' },
        { q: 'Dalam simulasi batang membengkok 28,6° dalam 90 menit pertama di samping lampu, tetapi hanya 11,6° lagi dalam 90 menit berikutnya. Mengapa melambat?', a: 'Saat batang berbelok ke arah lampu, cahaya makin mengenai ujungnya dari depan dan makin sedikit dari samping, sehingga perbedaan auksinnya mengecil. Pada saat yang sama batang tidak lagi tegak, dan gravitasi mengirim auksin ke sisi bawahnya, yang melawan pembengkokan.' },
      ],
    },
    quiz: {
      en: [
        { q: 'In the sim a plate in the shaded half stops the bending, but a plate in the lit half does not. What does this show?', options: [
          { text: 'The plate in the lit half lets light through', why: 'Light is not the point here: the tip above both plates is lit in the same way.' },
          { text: 'The signal for bending travels down on the shaded side', why: 'Blocked there, it cannot reach the cells that should grow faster.', right: true },
          { text: 'The lit side pulls the shoot over', why: 'Then the plate in the lit half would have changed the bend.' },
        ] },
        { q: 'A block with 40 µg/L of auxin bends the seedling by 6.4°. An unknown block bends it by 12.8°. How much auxin does it hold?', options: [
          { text: '80 µg/L', why: 'Twice the angle, twice the auxin, as long as the graph is straight. It is straight up to 100 µg/L.', right: true },
          { text: '46.4 µg/L', why: 'Only the angle grew by 6.4. It must be compared as a ratio.' },
          { text: '160 µg/L', why: 'At 160 µg/L the bend is about 19.6°, near its limit.' },
        ] },
        { q: 'A pot falls over on a dark balcony. Two days later the stem points up again. Which side of the stem grew faster?', options: [
          { text: 'The upper side', why: 'Then the tip would be pushed down. That is what happens in the root.' },
          { text: 'Both sides alike, the stem looks for light', why: 'It was dark. Equal growth keeps a stem straight.' },
          { text: 'The lower side', why: 'Gravity sends auxin there, and in a stem auxin speeds up growth.', right: true },
        ] },
      ],
      id: [
        { q: 'Dalam simulasi pelat di separuh sisi teduh menghentikan pembengkokan, tetapi pelat di separuh sisi terang tidak. Apa yang ditunjukkannya?', options: [
          { text: 'Pelat di sisi terang meneruskan cahaya', why: 'Bukan cahaya yang menentukan di sini: ujung di atas kedua pelat disinari dengan cara yang sama.' },
          { text: 'Sinyal untuk membengkok turun di sisi teduh', why: 'Jika terhalang di sana, sinyal tidak sampai ke sel yang seharusnya tumbuh lebih cepat.', right: true },
          { text: 'Sisi terang menarik batang', why: 'Jika begitu, pelat di sisi terang akan mengubah bengkoknya.' },
        ] },
        { q: 'Balok dengan auksin 40 µg/L membengkokkan kecambah 6,4°. Balok yang tidak diketahui membengkokkannya 12,8°. Berapa auksinnya?', options: [
          { text: '80 µg/L', why: 'Sudut dua kali, auksin dua kali, selama grafiknya lurus. Grafiknya lurus sampai 100 µg/L.', right: true },
          { text: '46,4 µg/L', why: 'Yang bertambah 6,4 hanya sudutnya. Bandingkan sebagai rasio.' },
          { text: '160 µg/L', why: 'Pada 160 µg/L bengkoknya sekitar 19,6°, mendekati batasnya.' },
        ] },
        { q: 'Sebuah pot terguling di balkon yang gelap. Dua hari kemudian batangnya mengarah ke atas lagi. Sisi batang mana yang tumbuh lebih cepat?', options: [
          { text: 'Sisi atas', why: 'Jika begitu, ujungnya terdorong ke bawah. Itulah yang terjadi pada akar.' },
          { text: 'Kedua sisi sama, batangnya mencari cahaya', why: 'Di sana gelap. Pertumbuhan yang sama membuat batang tetap lurus.' },
          { text: 'Sisi bawah', why: 'Gravitasi mengirim auksin ke sana, dan pada batang auksin mempercepat pertumbuhan.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils follow the classic chain of experiments: each result rules out one explanation, until a moving substance is left.',
        time: '60 to 80 minutes',
        before: 'Four days earlier let pupils sow maize or green gram in two boxes, one with a hole on one side. Compare the seedlings at the start of the lesson.',
        during: 'Let each group write the explanation that is still possible after every single experiment before going on to the next one.',
        after: 'Ask how a plant would grow in a space station, and compare with the seedling that is turned slowly all the time.',
        answers: [
          'Lamp, 3 hours. Bend 40.2°: nothing done, sleeve below the tip, jelly, plate in the lit half. No bend: tip cut off, dark cap, plate in the shaded half. The tip feels the light, the part below it bends.',
          'Something dissolved comes down from the tip, on the shaded side.',
          'Blocks: 0, 25, 50, 75, 100 µg/L give 0, 4.0, 8.0, 12.0, 16.0°. 150 and 200 give 19.5 and 19.9°. Straight up to 100 µg/L.',
          'Dark half 9.6° = 60 µg/L, shaded half 10.9° = about 68, lit half 5.2° = about 32.',
          'Shaded and lit together: about 100 µg/L; two dark halves: 120. No extra auxin was made: a part moved to the shaded side, and a little was lost.',
          'Laid flat, 3 and 6 h: shoot 60.5 and 82.1°, root 74.6 and 87.9°. Without the root cap the root grows on straight; without the shoot tip the shoot hardly grows. Turned slowly, neither bends: no side is the lower one for long.',
          'Try this 1: the one with the sleeve. Try this 2: no, 12.8° and 19.6°. Try this 3: it has grown 6 mm and has not turned.',
        ],
        listen: '“The plant wants to reach the light.” Ask what happens in the cells: one side becomes longer than the other.',
        oneDevice: 'Show each seedling at time 0 and let the class vote by leaning left, right or standing straight; then play the film.',
      },
      id: {
        goal: 'Siswa mengikuti rangkaian percobaan klasik: setiap hasil menyingkirkan satu penjelasan, sampai tersisa zat yang berpindah.',
        time: '60 sampai 80 menit',
        before: 'Empat hari sebelumnya minta siswa menanam jagung atau kacang hijau dalam dua kotak, salah satunya berlubang di satu sisi. Bandingkan kecambahnya di awal pelajaran.',
        during: 'Minta setiap kelompok menuliskan penjelasan yang masih mungkin setelah setiap percobaan sebelum melanjutkan ke percobaan berikutnya.',
        after: 'Tanyakan bagaimana tumbuhan akan tumbuh di stasiun luar angkasa, dan bandingkan dengan kecambah yang diputar pelan terus-menerus.',
        answers: [
          'Lampu, 3 jam. Bengkok 40,2°: tidak diapa-apakan, selubung di bawah ujung, agar, pelat di separuh sisi terang. Tidak bengkok: ujung dipotong, tudung gelap, pelat di separuh sisi teduh. Ujung merasakan cahaya, bagian di bawahnya yang membengkok.',
          'Sesuatu yang terlarut turun dari ujung, di sisi teduh.',
          'Balok: 0, 25, 50, 75, 100 µg/L memberi 0; 4,0; 8,0; 12,0; 16,0°. 150 dan 200 memberi 19,5 dan 19,9°. Lurus sampai 100 µg/L.',
          'Paruh gelap 9,6° = 60 µg/L, paruh teduh 10,9° = sekitar 68, paruh terang 5,2° = sekitar 32.',
          'Teduh dan terang bersama: sekitar 100 µg/L; dua paruh di tempat gelap: 120. Tidak ada auksin tambahan yang dibuat: sebagian berpindah ke sisi teduh, dan sedikit hilang.',
          'Direbahkan, 3 dan 6 jam: batang 60,5 dan 82,1°, akar 74,6 dan 87,9°. Tanpa tudung akar, akar terus tumbuh lurus; tanpa ujung batang, batang hampir tidak tumbuh. Jika diputar pelan, keduanya tidak membengkok: tidak ada sisi yang lama berada di bawah.',
          'Coba ini 1: yang memakai selubung. Coba ini 2: tidak, 12,8° dan 19,6°. Coba ini 3: akarnya bertambah 6 mm dan tidak berbelok.',
        ],
        listen: '“Tumbuhan ingin mencapai cahaya.” Tanyakan apa yang terjadi di dalam sel: satu sisi menjadi lebih panjang daripada sisi lain.',
        oneDevice: 'Tunjukkan setiap kecambah pada waktu 0 dan minta kelas memilih dengan condong ke kiri, ke kanan, atau berdiri tegak; lalu putar filmnya.',
      },
    },
  },
};
