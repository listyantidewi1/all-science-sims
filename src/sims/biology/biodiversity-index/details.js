// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Use quadrat sampling to estimate species richness, and explain why squares must be chosen by lot and why more squares give a more reliable estimate.',
      'Calculate Simpson’s index of diversity D = 1 − Σ n(n−1)/N(N−1) and the evenness J = H / ln S from counts.',
      'Compare a rainforest with plantations and show that equal numbers of species can hide very unequal diversity.',
    ],
    id: [
      'Menggunakan sampling kuadrat untuk memperkirakan kekayaan spesies, serta menjelaskan mengapa petak harus dipilih dengan undian dan mengapa lebih banyak petak memberi perkiraan yang lebih andal.',
      'Menghitung indeks keanekaragaman Simpson D = 1 − Σ n(n−1)/N(N−1) dan kemerataan J = H / ln S dari hasil hitungan.',
      'Membandingkan hutan hujan dengan perkebunan dan menunjukkan bahwa jumlah spesies yang sama bisa menyembunyikan keanekaragaman yang sangat berbeda.',
    ],
  },
  tryThis: {
    en: [
      'Hill X, draw 1: how many squares do you need until you have found all 8 species?',
      'Rainforest: count one single square in draws 1 to 5. How many species do you find each time?',
      'Rainforest: which species grow in the ten squares along the path, and which common trees are missing there?',
    ],
    id: [
      'Bukit X, undian 1: berapa petak yang kamu perlukan sampai menemukan ke-8 spesies?',
      'Hutan hujan: hitung satu petak saja pada undian 1 sampai 5. Berapa spesies yang kamu temukan setiap kali?',
      'Hutan hujan: spesies apa yang tumbuh di sepuluh petak di sepanjang jalan setapak, dan pohon umum mana yang tidak ada di sana?',
    ],
  },

  learn: {
    background: {
      en: [
        'Biodiversity has two parts: how many species live in a place (species richness, S) and how evenly the individuals are spread among them (evenness). A habitat with 10 species where one of them makes up 95 % of all individuals is less diverse than one with 10 species that are equally common. Diversity indices combine richness and evenness into a single number so habitats can be compared and monitored over time.',
        'Ecologists rarely count every organism. Instead they sample with quadrats: square frames, often 1 m × 1 m, inside which every individual is identified and counted. In this simulation each plot has 60 squares of 1 m². One square can be very misleading; the numbers settle only after several squares. The places must be drawn by lot. Squares along a path are easy to reach, but plants that like light grow there, so they say little about the forest behind.',
        'Simpson’s index of diversity is D = 1 − Σ nᵢ(nᵢ − 1) / [N(N − 1)], where nᵢ is the number of individuals of species i and N is the total. It is the probability that two individuals picked at random belong to different species, so it runs from 0 (one species) towards 1 and is most sensitive to the dominant species. Shannon’s index is H = −Σ pᵢ ln pᵢ with pᵢ = nᵢ/N; it is 0 for one species and reaches ln S when all S species are equally common, so evenness can be reported as J = H / ln S. Tropical rainforest plots typically give H between 3 and 4.5 and D above 0.9; an oil-palm or rubber monoculture gives H below 1 and D often below 0.5.',
        'The three plots of the sim are examples with small numbers so that they can be counted in a lesson; a real hectare of rainforest can hold more than a hundred tree species. The replanted hill has nearly as many species as the forest, but about four plants in five are acacias. Two plants picked at random are therefore mostly of the same species. If a pest attacks the acacia, most of the hill becomes bare.',
      ],
      id: [
        'Keanekaragaman hayati memiliki dua bagian: berapa banyak spesies yang hidup di suatu tempat (kekayaan spesies, S) dan seberapa merata individu tersebar di antara spesies tersebut (kemerataan). Habitat dengan 10 spesies yang 95 % individunya berasal dari satu spesies kurang beragam dibandingkan habitat dengan 10 spesies yang sama umum. Indeks keanekaragaman menggabungkan kekayaan dan kemerataan menjadi satu angka sehingga habitat dapat dibandingkan dan dipantau dari waktu ke waktu.',
        'Ahli ekologi jarang menghitung setiap organisme. Mereka mengambil sampel dengan kuadrat: bingkai persegi, sering 1 m × 1 m, dan setiap individu di dalamnya diidentifikasi dan dihitung. Dalam simulasi ini setiap lahan memiliki 60 petak berukuran 1 m². Satu petak saja bisa sangat menyesatkan; angkanya baru stabil setelah beberapa petak. Letaknya harus dipilih dengan undian. Petak di sepanjang jalan setapak mudah dicapai, tetapi di sana tumbuh tumbuhan yang menyukai cahaya, sehingga petak itu sedikit bercerita tentang hutan di belakangnya.',
        'Indeks keanekaragaman Simpson adalah D = 1 − Σ nᵢ(nᵢ − 1) / [N(N − 1)], dengan nᵢ jumlah individu spesies i dan N jumlah total. Nilainya adalah peluang dua individu yang diambil acak berasal dari spesies berbeda, sehingga berkisar dari 0 (satu spesies) menuju 1 dan paling peka terhadap spesies dominan. Indeks Shannon adalah H = −Σ pᵢ ln pᵢ dengan pᵢ = nᵢ/N; nilainya 0 untuk satu spesies dan mencapai ln S ketika semua S spesies sama umum, sehingga kemerataan dapat dilaporkan sebagai J = H / ln S. Petak hutan hujan tropis biasanya memberi H antara 3 dan 4,5 dan D di atas 0,9; monokultur kelapa sawit atau karet memberi H di bawah 1 dan D sering di bawah 0,5.',
        'Ketiga lahan dalam simulasi adalah contoh dengan angka kecil agar bisa dihitung dalam satu pelajaran; satu hektare hutan hujan sungguhan bisa memiliki lebih dari seratus spesies pohon. Bukit yang ditanami kembali memiliki spesies hampir sebanyak hutan, tetapi sekitar empat dari lima tumbuhannya adalah akasia. Karena itu dua tumbuhan yang diambil acak biasanya sejenis. Jika hama menyerang akasia, sebagian besar bukit menjadi gundul.',
      ],
    },
    figure: {
      caption: {
        en: 'Two 1 m² quadrats with the same number of individuals (N = 12). Left: four species, three individuals each, p = 0.25 for every species, so D = 1 − 4·(3·2)/(12·11) = 0.82 and H = −4 × 0.25 ln 0.25 = 1.39 = ln 4 (evenness J = 1). Right: one dominant species with 9 of 12 individuals, D = 1 − (72 + 0 + 0 + 0)/132 = 0.45 and H = 0.84 (J = 0.60) even though S is still 4.',
        id: 'Dua kuadrat 1 m² dengan jumlah individu sama (N = 12). Kiri: empat spesies, tiga individu masing-masing, p = 0,25 untuk setiap spesies, sehingga D = 1 − 4·(3·2)/(12·11) = 0,82 dan H = −4 × 0,25 ln 0,25 = 1,39 = ln 4 (kemerataan J = 1). Kanan: satu spesies dominan dengan 9 dari 12 individu, D = 1 − (72 + 0 + 0 + 0)/132 = 0,45 dan H = 0,84 (J = 0,60) walaupun S tetap 4.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const cols = ['#10b981', '#f59e0b', '#8b5cf6', '#38bdf8'];
        const dot = (x, y, c) => `<circle cx="${x}" cy="${y}" r="7" fill="${c}"/>`;
        let left = '';
        const leftSp = [0, 1, 2, 3, 1, 2, 3, 0, 2, 3, 0, 1];
        leftSp.forEach((s, i) => { left += dot(40 + (i % 4) * 28, 70 + Math.floor(i / 4) * 28, cols[s]); });
        let right = '';
        const rightSp = [0, 0, 0, 1, 0, 0, 0, 2, 0, 0, 0, 3];
        rightSp.forEach((s, i) => { right += dot(220 + (i % 4) * 28, 70 + Math.floor(i / 4) * 28, cols[s]); });
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Two quadrats with equal N but different evenness and diversity indices', 'Dua kuadrat dengan N sama tetapi kemerataan dan indeks keanekaragaman berbeda')}">
  <style>text{font:10px system-ui,sans-serif;fill:currentColor}.h{font:bold 11px system-ui,sans-serif;fill:currentColor}.q{fill:none;stroke:currentColor;stroke-width:1.4}.f{font:11px ui-monospace,monospace;fill:currentColor}</style>
  <text x="82" y="18" text-anchor="middle" class="h">${L('Even: S = 4, N = 12', 'Merata: S = 4, N = 12')}</text>
  <text x="262" y="18" text-anchor="middle" class="h">${L('Dominated: S = 4, N = 12', 'Didominasi: S = 4, N = 12')}</text>
  <rect x="24" y="54" width="116" height="100" class="q"/>
  ${left}
  <rect x="204" y="54" width="116" height="100" class="q"/>
  ${right}
  <text x="26" y="48">1 m</text><text x="206" y="48">1 m</text>
  <text x="82" y="172" text-anchor="middle" class="f">n = 3, 3, 3, 3</text>
  <text x="82" y="186" text-anchor="middle" class="f">D = 1 − 24/132 = 0.82</text>
  <text x="82" y="200" text-anchor="middle" class="f">H = 1.39 = ln 4, J = 1.00</text>
  <text x="262" y="172" text-anchor="middle" class="f">n = 9, 1, 1, 1</text>
  <text x="262" y="186" text-anchor="middle" class="f">D = 1 − 72/132 = 0.45</text>
  <text x="262" y="200" text-anchor="middle" class="f">H = 0.84, J = 0.60</text>
  <text x="180" y="226" text-anchor="middle">${L('D = 1 − Σ n(n−1)/N(N−1)      H = −Σ p ln p      J = H / ln S', 'D = 1 − Σ n(n−1)/N(N−1)      H = −Σ p ln p      J = H / ln S')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Species richness S counts species; evenness describes how equally individuals are shared among them. Diversity indices combine both.',
        'Simpson’s index of diversity D = 1 − Σ n(n−1)/N(N−1) is the chance that two randomly chosen individuals are different species; it ranges from 0 to nearly 1 and is dominated by the commonest species.',
        'Shannon’s index H = −Σ p ln p rises with both richness and evenness; its maximum is ln S, so J = H/ln S measures evenness alone.',
        'Quadrat sampling estimates a habitat from a small random fraction of it; estimates only become reliable after many quadrats, and quadrat positions must be random to avoid bias.',
        'Natural tropical forest typically has H ≈ 3–4.5 and D > 0.9; monoculture plantations have H < 1 because one planted species dominates.',
        'Disturbance removes rare species first; richness drops in steps while the indices fall smoothly, and both indices reach 0 when a single species remains.',
      ],
      id: [
        'Kekayaan spesies S menghitung jumlah spesies; kemerataan menggambarkan seberapa setara individu terbagi di antara spesies. Indeks keanekaragaman menggabungkan keduanya.',
        'Indeks keanekaragaman Simpson D = 1 − Σ n(n−1)/N(N−1) adalah peluang dua individu yang dipilih acak berbeda spesies; nilainya 0 sampai hampir 1 dan didominasi spesies yang paling umum.',
        'Indeks Shannon H = −Σ p ln p naik seiring kekayaan dan kemerataan; maksimumnya ln S, sehingga J = H/ln S mengukur kemerataan saja.',
        'Sampling kuadrat memperkirakan habitat dari sebagian kecil acak; perkiraan baru andal setelah banyak kuadrat, dan posisi kuadrat harus acak untuk menghindari bias.',
        'Hutan tropis alami biasanya memiliki H ≈ 3–4,5 dan D > 0,9; perkebunan monokultur memiliki H < 1 karena satu spesies tanaman mendominasi.',
        'Gangguan menghilangkan spesies langka lebih dulu; kekayaan turun bertahap sementara indeks turun mulus, dan kedua indeks mencapai 0 ketika hanya satu spesies tersisa.',
      ],
    },
    vocabulary: {
      en: [
        ['Species richness (S)', 'The number of different species recorded in a sample or habitat.'],
        ['Evenness', 'How equally the individuals are distributed among the species; J = H / ln S ranges from 0 to 1.'],
        ['Quadrat', 'A square sampling frame (here 1 m²) within which every individual is counted; placed at random to avoid bias.'],
        ['Simpson’s index of diversity (D)', 'D = 1 − Σ n(n−1)/N(N−1): the probability that two individuals drawn at random are of different species.'],
        ['Shannon index (H)', 'H = −Σ pᵢ ln pᵢ, where pᵢ is the proportion of individuals in species i; maximum ln S.'],
        ['Monoculture', 'An area planted with a single crop species, such as an oil-palm plantation, giving very low diversity.'],
        ['Disturbance', 'Any event (logging, fire, pollution, land conversion) that removes individuals or whole species from a habitat.'],
      ],
      id: [
        ['Kekayaan spesies (S)', 'Jumlah spesies berbeda yang tercatat dalam sampel atau habitat.'],
        ['Kemerataan', 'Seberapa setara individu terbagi di antara spesies; J = H / ln S berkisar 0 sampai 1.'],
        ['Kuadrat', 'Bingkai sampel persegi (di sini 1 m²) yang setiap individu di dalamnya dihitung; diletakkan acak untuk menghindari bias.'],
        ['Indeks keanekaragaman Simpson (D)', 'D = 1 − Σ n(n−1)/N(N−1): peluang dua individu yang diambil acak berasal dari spesies berbeda.'],
        ['Indeks Shannon (H)', 'H = −Σ pᵢ ln pᵢ, dengan pᵢ proporsi individu spesies i; maksimum ln S.'],
        ['Monokultur', 'Area yang ditanami satu spesies tanaman, seperti perkebunan kelapa sawit, dengan keanekaragaman sangat rendah.'],
        ['Gangguan', 'Setiap peristiwa (penebangan, kebakaran, pencemaran, alih fungsi lahan) yang menghilangkan individu atau seluruh spesies dari habitat.'],
      ],
    },
    misconceptions: {
      en: [
        ['The habitat with more individuals is more biodiverse.', 'Total numbers do not matter. A plantation can hold more individual plants than a forest patch yet score far lower because nearly all of them are the same species.'],
        ['Two habitats with the same number of species are equally diverse.', 'Evenness matters too. In the figure both quadrats have S = 4, but D falls from 0.82 to 0.45 when one species makes up 9 of the 12 individuals.'],
        ['One quadrat is enough if it is placed carefully in a “typical” spot.', 'Choosing the spot introduces bias, and one quadrat misses rare species by chance. Random placement and many quadrats are needed before the indices settle.'],
        ['A lower Simpson value always means more diversity.', 'It depends which form is used. This lesson uses Simpson’s index of diversity D = 1 − Σn(n−1)/N(N−1), which rises with diversity; the raw Simpson dominance Σn(n−1)/N(N−1) falls with diversity. Always check the formula.'],
      ],
      id: [
        ['Habitat dengan lebih banyak individu lebih beragam.', 'Jumlah total tidak menentukan. Perkebunan bisa memuat lebih banyak individu tumbuhan daripada petak hutan tetapi skornya jauh lebih rendah karena hampir semuanya spesies yang sama.'],
        ['Dua habitat dengan jumlah spesies sama berarti sama beragamnya.', 'Kemerataan juga penting. Pada gambar kedua kuadrat memiliki S = 4, tetapi D turun dari 0,82 ke 0,45 ketika satu spesies menyusun 9 dari 12 individu.'],
        ['Satu kuadrat cukup jika diletakkan dengan cermat di tempat yang “tipikal”.', 'Memilih tempat menimbulkan bias, dan satu kuadrat melewatkan spesies langka secara kebetulan. Penempatan acak dan banyak kuadrat diperlukan sebelum indeks stabil.'],
        ['Nilai Simpson lebih rendah selalu berarti lebih beragam.', 'Tergantung bentuk rumus yang dipakai. Pelajaran ini memakai indeks keanekaragaman Simpson D = 1 − Σn(n−1)/N(N−1), yang naik dengan keanekaragaman; dominansi Simpson mentah Σn(n−1)/N(N−1) turun dengan keanekaragaman. Selalu periksa rumusnya.'],
      ],
    },
    realWorld: {
      en: [
        'Indonesia is one of 17 “megadiverse” countries: with about 1.3 % of the world’s land it holds roughly 10 % of flowering plant species and 17 % of bird species.',
        'Field studies in Sumatra and Kalimantan find that converting lowland rainforest to oil palm removes more than half of the forest bird and butterfly species and cuts Shannon diversity by two thirds or more.',
        'Environmental impact assessments for mines, roads and plantations in Indonesia must report species richness and diversity indices from quadrat or transect surveys before and after the project.',
        'Coral-reef monitoring programmes such as Reef Check use the same indices on transects to track how bleaching and blast fishing change fish and coral diversity.',
        'Shannon’s index was borrowed from information theory, where H measures the uncertainty of the next symbol in a message; here it measures the uncertainty of the species of the next individual you find.',
      ],
      id: [
        'Indonesia adalah salah satu dari 17 negara “megabiodiversitas”: dengan sekitar 1,3 % daratan dunia, Indonesia memiliki kira-kira 10 % spesies tumbuhan berbunga dan 17 % spesies burung.',
        'Studi lapangan di Sumatra dan Kalimantan menemukan bahwa konversi hutan hujan dataran rendah menjadi kelapa sawit menghilangkan lebih dari separuh spesies burung dan kupu-kupu hutan serta memangkas keanekaragaman Shannon dua pertiga atau lebih.',
        'Analisis mengenai dampak lingkungan (AMDAL) untuk tambang, jalan, dan perkebunan di Indonesia harus melaporkan kekayaan spesies dan indeks keanekaragaman dari survei kuadrat atau transek sebelum dan sesudah proyek.',
        'Program pemantauan terumbu karang seperti Reef Check memakai indeks yang sama pada transek untuk melacak bagaimana pemutihan dan penangkapan ikan dengan bom mengubah keanekaragaman ikan dan karang.',
        'Indeks Shannon dipinjam dari teori informasi, yang H-nya mengukur ketidakpastian simbol berikutnya dalam pesan; di sini H mengukur ketidakpastian spesies individu berikutnya yang kamu temukan.',
      ],
    },
    questions: {
      en: [
        { q: 'A quadrat sample contains 6 individuals of species A, 3 of species B and 1 of species C. Calculate N, S and Simpson’s index of diversity D.', a: 'N = 10, S = 3. Σ n(n−1) = 6·5 + 3·2 + 1·0 = 36. N(N−1) = 90. D = 1 − 36/90 = 0.60.' },
        { q: 'For the same sample, calculate Shannon’s H and the evenness J. (ln 0.6 = −0.511, ln 0.3 = −1.204, ln 0.1 = −2.303, ln 3 = 1.099)', a: 'H = −(0.6×−0.511 + 0.3×−1.204 + 0.1×−2.303) = 0.307 + 0.361 + 0.230 = 0.898. J = 0.898 / 1.099 = 0.82.' },
        { q: 'In the sim a single forest square found 4 species, but 20 squares found 9. Which value should be reported, and why?', a: 'The value from 20 squares, together with the number of squares. One square is a tiny sample that misses most species by chance. With more squares drawn by lot the numbers approach those of the whole plot and stop changing.' },
        { q: 'A forest loses its three rarest species, while the common ones remain. Explain why Shannon’s H drops more than Simpson’s D.', a: 'Simpson’s D is governed mainly by the chance of drawing two plants of a common species, which hardly changes when rare species vanish. Shannon’s H has a term −p ln p for every species, so each lost species lowers it noticeably.' },
      ],
      id: [
        { q: 'Sebuah sampel kuadrat berisi 6 individu spesies A, 3 spesies B, dan 1 spesies C. Hitung N, S, dan indeks keanekaragaman Simpson D.', a: 'N = 10, S = 3. Σ n(n−1) = 6·5 + 3·2 + 1·0 = 36. N(N−1) = 90. D = 1 − 36/90 = 0,60.' },
        { q: 'Untuk sampel yang sama, hitung Shannon H dan kemerataan J. (ln 0,6 = −0,511; ln 0,3 = −1,204; ln 0,1 = −2,303; ln 3 = 1,099)', a: 'H = −(0,6×−0,511 + 0,3×−1,204 + 0,1×−2,303) = 0,307 + 0,361 + 0,230 = 0,898. J = 0,898 / 1,099 = 0,82.' },
        { q: 'Dalam simulasi satu petak hutan menemukan 4 spesies, tetapi 20 petak menemukan 9. Nilai mana yang harus dilaporkan, dan mengapa?', a: 'Nilai dari 20 petak, beserta jumlah petaknya. Satu petak adalah sampel yang sangat kecil dan secara kebetulan melewatkan sebagian besar spesies. Dengan lebih banyak petak hasil undian, angkanya mendekati keadaan seluruh lahan dan berhenti berubah.' },
        { q: 'Sebuah hutan kehilangan tiga spesies paling langka, sedangkan yang umum tetap ada. Jelaskan mengapa H Shannon turun lebih banyak daripada D Simpson.', a: 'D Simpson terutama ditentukan oleh peluang mengambil dua tumbuhan dari spesies yang umum, yang hampir tidak berubah saat spesies langka hilang. H Shannon memiliki suku −p ln p untuk setiap spesies, sehingga setiap spesies yang hilang menurunkannya secara nyata.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Ten squares along the forest path gave 3 species, ten squares drawn by lot gave 8. Why?', options: [
          { text: 'There were far fewer plants along the path', why: '60 and 63 plants were counted, almost the same.' },
          { text: 'Beside the path grow only plants that like light', why: 'The sample was convenient, not random. More squares of this kind do not make it better.', right: true },
          { text: 'Ten squares are never enough', why: 'Drawn by lot, ten squares found 8 of 9 species.' },
        ] },
        { q: 'A pond holds 8 frogs and 2 toads, another 5 frogs and 5 toads. What is Simpson’s D for each?', options: [
          { text: '0.36 and 0.56', why: '1 − (56 + 2)/90 and 1 − (20 + 20)/90. Equal numbers give more diversity.', right: true },
          { text: '0.64 and 0.44', why: 'This is Σn(n − 1)/[N(N − 1)]. It still has to be taken from 1.' },
          { text: 'Both the same, because both have 2 species', why: 'The number of species is equal, but not the evenness.' },
        ] },
        { q: 'A company replants a mine and reports only: “8 species”. Which further information helps most?', options: [
          { text: 'How tall the plants are', why: 'That tells their age, not their diversity.' },
          { text: 'How many plants there are altogether', why: 'A field with a million plants can hold a single species.' },
          { text: 'How many plants of each species there are', why: 'On hill X four plants in five were acacias. Only the counts show this.', right: true },
        ] },
      ],
      id: [
        { q: 'Sepuluh petak di sepanjang jalan setapak memberi 3 spesies, sepuluh petak hasil undian memberi 8. Mengapa?', options: [
          { text: 'Tumbuhan di sepanjang jalan jauh lebih sedikit', why: 'Yang dihitung 60 dan 63 tumbuhan, hampir sama.' },
          { text: 'Di tepi jalan hanya tumbuh tumbuhan yang menyukai cahaya', why: 'Sampelnya mudah diambil, tetapi tidak acak. Menambah petak seperti itu tidak memperbaikinya.', right: true },
          { text: 'Sepuluh petak tidak pernah cukup', why: 'Dengan undian, sepuluh petak menemukan 8 dari 9 spesies.' },
        ] },
        { q: 'Sebuah kolam berisi 8 katak dan 2 kodok, kolam lain 5 katak dan 5 kodok. Berapa D Simpson masing-masing?', options: [
          { text: '0,36 dan 0,56', why: '1 − (56 + 2)/90 dan 1 − (20 + 20)/90. Jumlah yang merata memberi keanekaragaman lebih besar.', right: true },
          { text: '0,64 dan 0,44', why: 'Ini Σn(n − 1)/[N(N − 1)]. Angka itu masih harus dikurangkan dari 1.' },
          { text: 'Keduanya sama, karena sama-sama punya 2 spesies', why: 'Jumlah spesiesnya sama, tetapi kemerataannya tidak.' },
        ] },
        { q: 'Sebuah perusahaan menanami bekas tambang dan hanya melaporkan: “8 spesies”. Informasi tambahan apa yang paling membantu?', options: [
          { text: 'Setinggi apa tumbuhannya', why: 'Itu menunjukkan umurnya, bukan keanekaragamannya.' },
          { text: 'Berapa jumlah seluruh tumbuhannya', why: 'Ladang dengan sejuta tumbuhan bisa berisi satu spesies saja.' },
          { text: 'Berapa banyak tumbuhan dari tiap spesies', why: 'Di bukit X empat dari lima tumbuhan adalah akasia. Hanya hitungan itu yang menunjukkannya.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils judge a sample by the way it was taken and use an index to test a claim.',
        time: '60 to 80 minutes',
        before: 'Count plants in a frame of string, 1 m by 1 m, in the school yard. Let two groups choose places: one by lot, one where it likes. Mind thorns and ants.',
        during: 'A calculator is needed. Pupils often divide by N² or forget to subtract from 1. Let them check first with a plot of one species: D must be 0.',
        after: 'Let pupils write one honest sentence that the company could put on a sign on hill X.',
        answers: [
          'Draw 1: 4, 6, 8, 8, 9 and 9 species. After about ten squares hardly anything new appears.',
          '10 squares: 1 − 526/(63 × 62) = 0.865. 60 squares: 1 − 15880/(360 × 359) = 0.877. A sixth of the plot is enough for a good estimate.',
          'Path: 60 plants, 3 species, D = 1 − 1484/(60 × 59) = 0.58. By lot: 8 species, D = 0.87. The sample drawn by lot is close to the truth.',
          'Plantation, 20 squares: S = 3, D = 1 − 9344/(117 × 116) = 0.31, H = 0.58, J = 0.53. Forest, 20 squares: S = 9, D = 0.88, H = 2.10, J = 0.96.',
          'X, 60 squares: 8 species against 9, so the claim is nearly true. But 282 of 360 plants are acacias: D = 1 − 80778/(360 × 359) = 0.38, J = 0.41, as poor as the plantation.',
          'Try this 1: 25 squares. Try this 2: 4, 2, 3, 4 and 3 species, so one square is far too few. Try this 3: grass, fern and wild ginger; meranti, fig and jelutung are missing.',
        ],
        listen: '“More plants, more diversity.” Forest, plantation and hill all have 360 plants.',
        oneDevice: 'Five groups take one draw each. Write the five values of S for 10 squares side by side and discuss the spread.',
      },
      id: {
        goal: 'Siswa menilai sampel dari cara mengambilnya dan memakai indeks untuk menguji suatu pernyataan.',
        time: '60 sampai 80 menit',
        before: 'Hitung tumbuhan di dalam bingkai tali 1 m kali 1 m di halaman sekolah. Biarkan dua kelompok memilih tempat: satu dengan undian, satu sesukanya. Awas duri dan semut.',
        during: 'Kalkulator diperlukan. Siswa sering membagi dengan N² atau lupa mengurangkan dari 1. Minta mereka memeriksa dulu dengan lahan yang berisi satu spesies: D harus 0.',
        after: 'Minta siswa menulis satu kalimat jujur yang bisa dipasang perusahaan pada papan di bukit X.',
        answers: [
          'Undian 1: 4, 6, 8, 8, 9, dan 9 spesies. Setelah sekitar sepuluh petak hampir tidak ada yang baru.',
          '10 petak: 1 − 526/(63 × 62) = 0,865. 60 petak: 1 − 15880/(360 × 359) = 0,877. Seperenam lahan sudah cukup untuk perkiraan yang baik.',
          'Jalan setapak: 60 tumbuhan, 3 spesies, D = 1 − 1484/(60 × 59) = 0,58. Dengan undian: 8 spesies, D = 0,87. Sampel hasil undian mendekati keadaan sebenarnya.',
          'Kebun, 20 petak: S = 3, D = 1 − 9344/(117 × 116) = 0,31, H = 0,58, J = 0,53. Hutan, 20 petak: S = 9, D = 0,88, H = 2,10, J = 0,96.',
          'X, 60 petak: 8 spesies dibandingkan 9, jadi pernyataannya hampir benar. Namun 282 dari 360 tumbuhan adalah akasia: D = 1 − 80778/(360 × 359) = 0,38, J = 0,41, semiskin perkebunan.',
          'Coba ini 1: 25 petak. Coba ini 2: 4, 2, 3, 4, dan 3 spesies, jadi satu petak terlalu sedikit. Coba ini 3: rumput, pakis, dan jahe hutan; meranti, ara, dan jelutung tidak ada.',
        ],
        listen: '“Makin banyak tumbuhan, makin beragam.” Hutan, kebun, dan bukit sama-sama memiliki 360 tumbuhan.',
        oneDevice: 'Lima kelompok masing-masing mengambil satu undian. Tulis kelima nilai S untuk 10 petak berdampingan dan bahas sebarannya.',
      },
    },
  },
};
