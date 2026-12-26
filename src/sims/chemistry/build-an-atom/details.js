export default {
  objectives: {
    en: [
      'Determine an atom’s element identity strictly from its proton count (atomic number Z).',
      'Calculate mass number (A = p⁺ + n⁰) and net electrical charge (q = p⁺ − e⁻) to distinguish neutral atoms, cations, anions, and isotopes.',
      'Observe how the neutron-to-proton balance controls whether a light nucleus is stable or radioactive.',
    ],
    id: [
      'Menentukan identitas unsur suatu atom secara mutlak dari jumlah protonnya (nomor atom Z).',
      'Menghitung nomor massa (A = p⁺ + n⁰) dan muatan bersih (q = p⁺ − e⁻) untuk membedakan atom netral, kation, anion, dan isotop.',
      'Mengamati bagaimana keseimbangan neutron terhadap proton menentukan apakah inti atom stabil atau radioaktif.',
    ],
  },
  tryThis: {
    en: [
      'Start at Neutral ¹²C (6p, 6n, 6e) and raise Protons from 6 to 7. Which element appears, and why does its charge become 1+?',
      'Click Unstable ¹⁴C (6p, 8n, 6e). Why is it still Carbon even though the nucleus shakes?',
      'Build a neutral Neon atom (10p, 10n, 10e) and check its outer L shell. How many valence electrons fill it completely?',
    ],
    id: [
      'Mulai dari ¹²C Netral (6p, 6n, 6e) lalu naikkan Proton dari 6 ke 7. Unsur apa yang muncul, dan mengapa muatannya menjadi 1+?',
      'Tekan ¹⁴C Radioaktif (6p, 8n, 6e). Mengapa atom ini tetap Karbon meskipun intinya bergetar tidak stabil?',
      'Rakit atom Neon netral (10p, 10n, 10e) lalu periksa kulit terluar L-nya. Berapa elektron valensi yang mengisinya penuh?',
    ],
  },
  learn: {
    background: {
      en: [
        'Every atom is built from just three subatomic particles: positively charged protons (p⁺) and uncharged neutrons (n⁰) packed tightly in the central nucleus, surrounded by negatively charged electrons (e⁻) moving in shells outside. Each particle controls a different property of the atom.',
        'The number of protons — the atomic number Z — uniquely defines which element the atom is. Any atom with 6 protons is always Carbon; adding one proton transforms it into Nitrogen (Z = 7). Neutrons add mass (mass number A = p⁺ + n⁰) and act like nuclear glue keeping mutually repelling protons bound together: changing neutrons creates isotopes of the same element, and too many or too few neutrons makes the nucleus unstable (radioactive).',
        'Electrons carry negative charge (−1) and negligible mass. When protons equal electrons, the atom is electrically neutral (q = 0). Losing electrons leaves more protons than electrons, forming a positive ion (cation, like Li⁺); gaining electrons forms a negative ion (anion, like F⁻).',
      ],
      id: [
        'Setiap atom tersusun dari tiga partikel subatom: proton bermuatan positif (p⁺) dan neutron tak bermuatan (n⁰) yang rapat di inti pusat, dikelilingi elektron bermuatan negatif (e⁻) pada kulit di luarnya. Setiap partikel mengatur sifat atom yang berbeda.',
        'Jumlah proton — nomor atom Z — secara tunggal menentukan identitas unsur. Atom mana pun yang memiliki 6 proton selalu Karbon; menambah satu proton mengubahnya menjadi Nitrogen (Z = 7). Neutron menambah massa (nomor massa A = p⁺ + n⁰) sekaligus meredam gaya tolak antar-proton di inti: mengubah neutron menghasilkan isotop dari unsur yang sama, dan jumlah neutron yang terlalu sedikit atau terlalu banyak membuat inti tidak stabil (radioaktif).',
        'Elektron bermuatan negatif (−1) dengan massa sangat kecil. Saat jumlah proton sama dengan elektron, atom bersifat netral (q = 0). Melepas elektron menghasilkan ion positif (kation, seperti Li⁺); menerima elektron menghasilkan ion negatif (anion, seperti F⁻).',
      ],
    },
    figure: {
      caption: {
        en: 'Standard nuclide symbol notation puts mass number A (p⁺ + n⁰) at top-left, atomic number Z (p⁺) at bottom-left, and net charge q (p⁺ − e⁻) at top-right.',
        id: 'Notasi nuklida standar menaruh nomor massa A (p⁺ + n⁰) di kiri atas, nomor atom Z (p⁺) di kiri bawah, dan muatan bersih q (p⁺ − e⁻) di kanan atas.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `<svg viewBox="0 0 400 175" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="12" fill="#e4efff" role="img" aria-label="${L('Nuclide symbol showing mass number A, atomic number Z, and net charge q', 'Notasi nuklida menampilkan nomor massa A, nomor atom Z, dan muatan q')}"><rect width="400" height="175" rx="12" fill="#0f2238"/><rect x="148" y="34" width="104" height="104" rx="12" fill="#142d4c" stroke="#6ddaff" stroke-width="2.5"/><text x="200" y="96" text-anchor="middle" font-size="44" font-weight="800" fill="#f8fafc">Li</text><text x="166" y="60" text-anchor="middle" font-size="18" font-weight="700" fill="#ffd479">7</text><text x="166" y="124" text-anchor="middle" font-size="18" font-weight="700" fill="#fca5a5">3</text><text x="234" y="60" text-anchor="middle" font-size="18" font-weight="700" fill="#ff93a5">+</text><line x1="115" y1="54" x2="152" y2="54" stroke="#ffd479" stroke-width="1.5"/><text x="110" y="58" text-anchor="end" fill="#ffd479" font-weight="700">A = p⁺ + n⁰</text><line x1="115" y1="118" x2="152" y2="118" stroke="#fca5a5" stroke-width="1.5"/><text x="110" y="122" text-anchor="end" fill="#fca5a5" font-weight="700">Z = p⁺</text><line x1="248" y1="54" x2="286" y2="54" stroke="#ff93a5" stroke-width="1.5"/><text x="292" y="58" text-anchor="start" fill="#ff93a5" font-weight="700">q = p⁺ − e⁻</text><text x="200" y="160" text-anchor="middle" fill="#9db7d5" font-size="11">${L('Li⁺ cation: 3 protons, 4 neutrons, 2 electrons (stable nucleus)', 'Kation Li⁺: 3 proton, 4 neutron, 2 elektron (inti stabil)')}</text></svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Protons (Z) alone determine the element’s identity and position on the periodic table.',
        'Mass number A = protons + neutrons; changing neutrons produces different isotopes of the same element.',
        'Net charge q = protons − electrons; cations (q > 0) lost electrons and anions (q < 0) gained electrons.',
        'For light elements (Z ≤ 10), stable nuclei usually have nearly equal numbers of neutrons and protons (N ≈ Z).',
      ],
      id: [
        'Jumlah proton (Z) semata menentukan identitas unsur dan letaknya di tabel periodik.',
        'Nomor massa A = proton + neutron; mengubah neutron menghasilkan isotop berbeda dari unsur yang sama.',
        'Muatan bersih q = proton − elektron; kation (q > 0) melepas elektron sedangkan anion (q < 0) menerima elektron.',
        'Pada unsur ringan (Z ≤ 10), inti stabil umumnya memiliki jumlah neutron yang hampir sama dengan proton (N ≈ Z).',
      ],
    },
    vocabulary: {
      en: [
        ['Atomic number (Z)', 'The number of protons in an atom’s nucleus, defining its chemical element.'],
        ['Mass number (A)', 'The total count of protons plus neutrons in the nucleus.'],
        ['Ion (cation / anion)', 'An atom with unequal protons and electrons: positive cation (p⁺ > e⁻) or negative anion (e⁻ > p⁺).'],
        ['Valence electrons', 'Electrons in the outermost occupied shell that participate in chemical bonding.'],
      ],
      id: [
        ['Nomor atom (Z)', 'Jumlah proton di dalam inti atom yang menentukan jenis unsurnya.'],
        ['Nomor massa (A)', 'Jumlah total proton ditambah neutron di dalam inti atom.'],
        ['Ion (kation / anion)', 'Atom dengan jumlah proton dan elektron tak sama: kation positif (p⁺ > e⁻) atau anion negatif (e⁻ > p⁺).'],
        ['Elektron valensi', 'Elektron pada kulit terluar yang berperan dalam pembentukan ikatan kimia.'],
      ],
    },
    misconceptions: {
      en: [
        ['Positive ions (like Li⁺) are formed by adding extra protons.', 'Adding protons would turn Lithium into Beryllium! Chemical ions form only by losing or gaining outer electrons.'],
        ['Neutrons carry negative charge.', 'Neutrons are electrically neutral (0 charge); electrons carry the negative charge (−1).'],
      ],
      id: [
        ['Ion positif (seperti Li⁺) terbentuk karena atom menerima tambahan proton.', 'Menambah proton akan mengubah Litium menjadi Berilium! Ion kimia hanya terbentuk dengan melepas atau menerima elektron terluar.'],
        ['Neutron bermuatan negatif.', 'Neutron tidak bermuatan (0); partikel yang bermuatan negatif (−1) adalah elektron.'],
      ],
    },
    realWorld: {
      en: [
        'Lithium-ion batteries inside phones and electric vehicles move Li⁺ cations back and forth between electrodes during charging and discharging.',
        'Unstable Carbon-14 (6p, 8n) decays predictably over thousands of years, letting archaeologists date ancient wood and fossils.',
        'Fluoride anions (F⁻) in toothpaste strengthen tooth enamel against acid decay.',
      ],
      id: [
        'Baterai lithium-ion di ponsel dan kendaraan listrik menggerakkan kation Li⁺ bolak-balik antar-elektrode saat pengisian dan pemakaian.',
        'Karbon-14 yang tidak stabil (6p, 8n) meluruh secara teratur selama ribuan tahun sehingga arkeolog dapat menentukan umur kayu dan fosil kuno.',
        'Anion fluorida (F⁻) dalam pasta gigi membantu memperkuat email gigi dari serangan asam.',
      ],
    },
    questions: {
      en: [
        { q: 'An atom has 8 protons, 8 neutrons, and 10 electrons. Identify its element, mass number, and charge.', a: 'Z = 8 is Oxygen (O), mass number A = 16, charge q = 8 − 10 = 2− → Oxide anion ¹⁶O²⁻.' },
        { q: 'Which two atoms are isotopes of each other: (6p, 6n, 6e), (7p, 7n, 7e), or (6p, 8n, 6e)?', a: '(6p, 6n, 6e) and (6p, 8n, 6e) are both Carbon (Z = 6) with different neutron counts (¹²C and ¹⁴C).' },
      ],
      id: [
        { q: 'Suatu atom memiliki 8 proton, 8 neutron, dan 10 elektron. Tentukan unsur, nomor massa, dan muatannya.', a: 'Z = 8 adalah Oksigen (O), nomor massa A = 16, muatan q = 8 − 10 = 2− → anion oksida ¹⁶O²⁻.' },
        { q: 'Dua atom mana yang saling berisotop: (6p, 6n, 6e), (7p, 7n, 7e), atau (6p, 8n, 6e)?', a: '(6p, 6n, 6e) dan (6p, 8n, 6e) sama-sama Karbon (Z = 6) dengan jumlah neutron berbeda (¹²C dan ¹⁴C).' },
      ],
    },
    quiz: {
      en: [
        {
          q: 'Which subatomic particle alone decides which element an atom belongs to?',
          options: [
            { text: 'Protons (p⁺)', right: true, why: 'Atomic number Z = number of protons uniquely sets the element on the periodic table.' },
            { text: 'Neutrons (n⁰)', why: 'Changing neutrons creates isotopes of the same element.' },
            { text: 'Electrons (e⁻)', why: 'Changing electrons turns the same element into a positive or negative ion.' },
          ],
        },
        {
          q: 'An atom has 9 protons, 10 neutrons, and 10 electrons. What is its symbol and net charge?',
          options: [
            { text: '¹⁹F⁺ (charge +1)', why: 'There are MORE electrons (10) than protons (9), so the net charge is negative: 9 − 10 = −1.' },
            { text: '¹⁹F⁻ (charge −1)', right: true, why: 'Z = 9 is Fluorine, A = 9 + 10 = 19, and q = 9 − 10 = −1 (an anion).' },
            { text: '¹⁹Ne (neutral)', why: 'Neon has 10 protons, not 9.' },
          ],
        },
        {
          q: 'What happens to a neutral ¹²C atom (6p, 6n, 6e) if you add 2 neutrons?',
          options: [
            { text: 'It becomes Oxygen', why: 'Proton count stayed at 6, so it is still Carbon.' },
            { text: 'It becomes ¹⁴C, a radioactive isotope of Carbon with net charge 0', right: true, why: 'Adding 2 neutrons raises A from 12 to 14 and makes the nucleus unstable, while Z = 6 and charge = 0 stay unchanged.' },
            { text: 'It becomes a C²⁻ anion', why: 'Neutrons carry zero electrical charge.' },
          ],
        },
      ],
      id: [
        {
          q: 'Partikel subatom mana yang secara tunggal menentukan identitas unsur suatu atom?',
          options: [
            { text: 'Proton (p⁺)', right: true, why: 'Nomor atom Z = jumlah proton secara unik menentukan unsur pada tabel periodik.' },
            { text: 'Neutron (n⁰)', why: 'Mengubah neutron hanya menghasilkan isotop berbeda dari unsur yang sama.' },
            { text: 'Elektron (e⁻)', why: 'Mengubah elektron hanya menjadikan unsur yang sama sebagai kation atau anion.' },
          ],
        },
        {
          q: 'Sebuah atom memiliki 9 proton, 10 neutron, dan 10 elektron. Bagaimana simbol dan muatan bersihnya?',
          options: [
            { text: '¹⁹F⁺ (muatan +1)', why: 'Elektron (10) lebih banyak daripada proton (9), sehingga muatannya negatif: 9 − 10 = −1.' },
            { text: '¹⁹F⁻ (muatan −1)', right: true, why: 'Z = 9 adalah Fluorin, A = 9 + 10 = 19, dan q = 9 − 10 = −1 (anion).' },
            { text: '¹⁹Ne (netral)', why: 'Neon memiliki 10 proton, bukan 9.' },
          ],
        },
        {
          q: 'Apa yang terjadi pada atom ¹²C netral (6p, 6n, 6e) jika kamu menambahkan 2 neutron?',
          options: [
            { text: 'Berubah menjadi Oksigen', why: 'Jumlah proton tetap 6 sehingga unsurnya tetap Karbon.' },
            { text: 'Menjadi ¹⁴C, isotop radioaktif Karbon dengan muatan bersih 0', right: true, why: 'Menambah 2 neutron menaikkan A dari 12 ke 14 dan membuat inti tidak stabil, sementara Z = 6 dan muatan = 0 tetap.' },
            { text: 'Menjadi anion C²⁻', why: 'Neutron tidak memiliki muatan listrik.' },
          ],
        },
      ],
    },
    teacher: {
      en: {
        goal: 'Students master the separate effects of protons (element), neutrons (mass/stability), and electrons (net charge) through hands-on atom building.',
        time: '35 minutes: 5 min prediction, 20 min building & recording table, 10 min ion vs isotope check.',
        before: ['Ask students to predict which single particle transforms Carbon into Nitrogen before moving any slider.'],
        during: ['Have students watch the mini periodic table highlight move ONLY when the Proton slider changes.', 'Point out that clicking Unstable ¹⁴C makes the nucleus jitter while the charge stays 0 and the element stays Carbon.'],
        after: ['Quiz the class rapidly with oral triples like “8p, 8n, 10e” and let them verify on the nuclide symbol tile.'],
        answers: ['Prediction: +1 proton turns C into N⁺; +2 neutrons gives unstable ¹⁴C; +1 electron gives C⁻ anion.', 'Li⁺ has 3p, 4n, 2e (full K shell); F⁻ has 9p, 10n, 10e (full L shell of 8).'],
        listen: '“To make Li⁺, add a proton.” Remind students that adding a proton changes Lithium into Beryllium — cations form by REMOVING electrons.',
        oneDevice: 'Project the atom builder and challenge pairs to name the exact nuclide notation before revealing each preset.',
      },
      id: {
        goal: 'Siswa menguasai peran terpisah proton (identitas unsur), neutron (massa/kestabilan), dan elektron (muatan bersih) lewat perakitan atom langsung.',
        time: '35 menit: 5 menit prediksi, 20 menit merakit & mencatat tabel, 10 menit cek ion vs isotop.',
        before: ['Minta siswa memprediksi partikel tunggal mana yang mengubah Karbon menjadi Nitrogen sebelum menggeser slider.'],
        during: ['Ajak siswa melihat sorotan tabel periodik mini HANYA berpindah saat slider Proton digeser.', 'Tunjukkan bahwa tombol ¹⁴C Radioaktif membuat inti bergetar sementara muatan tetap 0 dan unsurnya tetap Karbon.'],
        after: ['Berikan kuis lisan cepat seperti “8p, 8n, 10e” lalu minta siswa memverifikasinya pada kotak notasi nuklida.'],
        answers: ['Prediksi: +1 proton mengubah C menjadi N⁺; +2 neutron menghasilkan ¹⁴C radioaktif; +1 elektron menghasilkan anion C⁻.', 'Li⁺ punya 3p, 4n, 2e (kulit K penuh); F⁻ punya 9p, 10n, 10e (kulit L penuh 8 elektron).'],
        listen: '“Untuk membuat Li⁺, tambahkan satu proton.” Ingatkan bahwa menambah proton mengubah Litium menjadi Berilium — kation terbentuk dengan MELEPAS elektron.',
        oneDevice: 'Proyeksikan perakit atom dan tantang siswa menuliskan notasi nuklida lengkap di buku sebelum menekan tiap preset.',
      },
    },
  },
};
