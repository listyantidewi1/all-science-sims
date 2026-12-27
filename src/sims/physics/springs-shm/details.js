// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Measure the period of a mass on a spring from several full swings.',
      'Find how the period depends on the mass and the stiffness, and that the amplitude does not matter.',
      'Describe what damping does to the size and the time of the swings.',
    ],
    id: [
      'Mengukur periode beban pada pegas dari beberapa getaran penuh.',
      'Menemukan bagaimana periode bergantung pada massa dan kekakuan, dan bahwa amplitudo tidak berpengaruh.',
      'Menjelaskan pengaruh redaman terhadap besar dan waktu getaran.',
    ],
  },
  tryThis: {
    en: [
      'Set 1 kg and 8 N/m. Raise the damping from 0 to 1 N·s/m. What happens to the lowest points, and what to the time of one swing?',
      'Keep 1 kg and 8 N/m, and raise the damping to 6 N·s/m. Does the mass still pass the dashed line?',
      'Find another mass and stiffness with the same time per swing as 1 kg on 8 N/m.',
    ],
    id: [
      'Atur 1 kg dan 8 N/m. Naikkan redaman dari 0 menjadi 1 N·s/m. Apa yang terjadi pada titik terendah, dan pada waktu satu getaran?',
      'Tetap gunakan 1 kg dan 8 N/m, lalu naikkan redaman menjadi 6 N·s/m. Apakah beban masih melewati garis putus-putus?',
      'Cari massa dan kekakuan lain yang waktu satu getarannya sama dengan 1 kg pada 8 N/m.',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'Stretch or compress a spring and it pushes back with a force proportional to how far you moved it: F = −k x, Hooke\'s law, where k is the spring constant in newtons per metre and the minus sign says the force always points back toward the rest position. Hang a mass on the spring and pull it down; when you let go, the restoring force accelerates it upward, it overshoots the rest position, the spring compresses and pushes it back down, and the cycle repeats. Because the force is proportional to displacement, this is simple harmonic motion, the same kind of motion as a pendulum at small angles.',
        'Newton\'s second law gives m a = −k x, so the acceleration is always −(k/m) times the displacement. The solution is a sine wave, x(t) = A cos(ωt), with angular frequency ω = √(k/m) and period T = 2π√(m/k). A heavier mass is harder to turn around, so T grows with √m; a stiffer spring pulls harder, so T shrinks with √k. The amplitude A does not appear at all: a bigger swing means a bigger restoring force, and the two effects cancel exactly, so the mass takes the same time per cycle whether it moves a little or a lot.',
        'In the sim you pull the mass down from its resting point and let it go. All distances are measured from that point, where the spring force balances the weight. Gravity decides where the point is, but it does not change the period, so the picture leaves it out. The graph beside the mass has the same scale: down is down. Without damping the energy goes back and forth, from the spring to the motion and back again. At the lowest and highest points the mass stands still for a moment, and it is fastest as it passes the resting point.',
        'The damping slider adds a force that grows with the speed and works against the motion, F = −b v, like thick oil. Energy leaks away and the swings shrink. With light damping the period becomes only a little longer. Once b reaches 2√(k m) the mass no longer swings: it creeps back to the resting point. The model ignores the mass of the spring and assumes that Hooke’s law holds for every stretch, which a real spring does only up to a limit.',
      ],
      id: [
        'Regangkan atau tekan sebuah pegas, maka pegas mendorong balik dengan gaya yang sebanding dengan seberapa jauh pegas digeser: F = −k x, hukum Hooke, dengan k tetapan pegas dalam newton per meter dan tanda minus menyatakan gaya selalu mengarah kembali ke posisi setimbang. Gantungkan beban pada pegas lalu tarik ke bawah; saat dilepas, gaya pemulih mempercepat beban ke atas, beban melewati posisi setimbang, pegas tertekan dan mendorongnya kembali ke bawah, dan siklusnya berulang. Karena gayanya sebanding dengan simpangan, ini adalah gerak harmonik sederhana, gerak yang sama jenisnya dengan bandul pada sudut kecil.',
        'Hukum kedua Newton memberi m a = −k x, sehingga percepatan selalu −(k/m) kali simpangan. Penyelesaiannya adalah gelombang sinus, x(t) = A cos(ωt), dengan frekuensi sudut ω = √(k/m) dan periode T = 2π√(m/k). Massa yang lebih besar lebih sulit dibalikkan arahnya, sehingga T bertambah mengikuti √m; pegas yang lebih kaku menarik lebih kuat, sehingga T berkurang mengikuti √k. Amplitudo A sama sekali tidak muncul: simpangan yang lebih besar berarti gaya pemulih lebih besar, dan kedua efek itu saling meniadakan, sehingga waktu tiap siklus sama baik beban bergerak sedikit maupun banyak.',
        'Di simulasi kamu menarik beban ke bawah dari titik setimbang lalu melepaskannya. Semua jarak diukur dari titik itu, tempat gaya pegas mengimbangi berat. Gravitasi menentukan letak titik tersebut tetapi tidak mengubah periode, sehingga tidak digambar. Grafik di samping beban memakai skala yang sama: bawah berarti bawah. Tanpa redaman, energi berpindah bolak-balik, dari pegas menjadi gerak dan kembali lagi. Di titik terendah dan tertinggi beban berhenti sesaat, dan beban paling cepat saat melewati titik setimbang.',
        'Penggeser redaman menambahkan gaya yang membesar seiring kelajuan dan melawan gerak, F = −b v, seperti minyak kental. Energi bocor keluar dan getaran mengecil. Pada redaman ringan, periode hanya sedikit lebih panjang. Setelah b mencapai 2√(k m), beban tidak lagi berayun, tetapi merayap kembali ke titik setimbang. Model ini mengabaikan massa pegas dan menganggap hukum Hooke berlaku untuk setiap regangan, padahal pegas sungguhan hanya mengikutinya sampai batas tertentu.',
      ],
    },
    figure: {
      caption: {
        en: 'Left: the spring force F = −k x always points back toward equilibrium, whichever side the mass is on. Right: the resulting displacement graph is a sine wave with amplitude A and period T = 2π√(m/k).',
        id: 'Kiri: gaya pegas F = −k x selalu mengarah kembali ke titik setimbang, di sisi mana pun beban berada. Kanan: grafik simpangan yang dihasilkan adalah gelombang sinus dengan amplitudo A dan periode T = 2π√(m/k).',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const spring = (x, y1, y2) => {
          const n = 10, pts = [`${x},${y1}`];
          for (let i = 1; i < n; i++) pts.push(`${x + (i % 2 ? 7 : -7)},${(y1 + ((y2 - y1) * i) / n).toFixed(1)}`);
          pts.push(`${x},${y2}`);
          return pts.join(' ');
        };
        const sine = () => {
          const pts = [];
          for (let i = 0; i <= 80; i++) {
            const u = i / 80;
            pts.push(`${(170 + u * 170).toFixed(1)},${(130 - 45 * Math.cos(2 * Math.PI * 2 * u)).toFixed(1)}`);
          }
          return pts.join(' ');
        };
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Restoring force on a spring and the displacement graph', 'Gaya pemulih pegas dan grafik simpangan')}">
  <style>text{font:12px system-ui,sans-serif;fill:currentColor}.m{fill:none;stroke:currentColor;stroke-width:1.2;opacity:.45}.f{stroke-width:2.2;fill:none}</style>
  <line x1="14" y1="22" x2="150" y2="22" stroke="currentColor" stroke-width="3"/>
  <line x1="14" y1="110" x2="150" y2="110" class="m" stroke-dasharray="4 4"/>
  <text x="92" y="126">${L('equilibrium', 'setimbang')}</text>
  <polyline points="${spring(50, 22, 140)}" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <rect x="34" y="140" width="32" height="28" fill="#3b82f6"/>
  <line x1="50" y1="154" x2="50" y2="118" class="f" stroke="#10b981" marker-end="url(#a)"/>
  <text x="58" y="138" fill="#10b981">F</text>
  <line x1="80" y1="110" x2="80" y2="154" class="m" marker-end="url(#a)"/>
  <text x="84" y="150">x</text>
  <polyline points="${spring(120, 22, 56)}" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <rect x="104" y="56" width="32" height="28" fill="#3b82f6"/>
  <line x1="120" y1="70" x2="120" y2="104" class="f" stroke="#10b981" marker-end="url(#a)"/>
  <text x="128" y="100" fill="#10b981">F</text>
  <text x="18" y="200">${L('F = −k x', 'F = −k x')}</text>
  <text x="18" y="218">${L('(always toward equilibrium)', '(selalu menuju setimbang)')}</text>
  <line x1="170" y1="130" x2="345" y2="130" class="m"/>
  <line x1="170" y1="75" x2="170" y2="185" class="m"/>
  <polyline points="${sine()}" fill="none" stroke="#3b82f6" stroke-width="2"/>
  <line x1="170" y1="85" x2="170" y2="130" class="f" stroke="#ef4444" marker-start="url(#a)"/>
  <text x="176" y="112" fill="#ef4444">A</text>
  <line x1="170" y1="200" x2="255" y2="200" class="f" stroke="#f59e0b" marker-start="url(#a)" marker-end="url(#a)"/>
  <text x="206" y="218" fill="#f59e0b">T</text>
  <line x1="255" y1="85" x2="255" y2="200" class="m" stroke-dasharray="3 3"/>
  <text x="300" y="145">${L('time', 'waktu')}</text>
  <text x="158" y="82">x</text>
  <defs><marker id="a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Hooke\'s law F = −k x: the spring force is proportional to the displacement and always points back toward equilibrium.',
        'Any system with a restoring force proportional to displacement performs simple harmonic motion, a pure sine wave in time.',
        'The period T = 2π√(m/k) depends on mass and stiffness only; the amplitude does not change it.',
        'Energy swaps between elastic potential energy at the extremes and kinetic energy at the centre, with the total constant when there is no damping.',
        'Damping makes the amplitude decay exponentially but barely changes the period until it is very strong.',
      ],
      id: [
        'Hukum Hooke F = −k x: gaya pegas sebanding dengan simpangan dan selalu mengarah kembali ke titik setimbang.',
        'Setiap sistem dengan gaya pemulih yang sebanding dengan simpangan melakukan gerak harmonik sederhana, gelombang sinus murni terhadap waktu.',
        'Periode T = 2π√(m/k) hanya bergantung pada massa dan kekakuan; amplitudo tidak mengubahnya.',
        'Energi berpindah antara energi potensial elastis di titik terjauh dan energi kinetik di titik tengah, dengan jumlah tetap jika tidak ada redaman.',
        'Redaman membuat amplitudo meluruh secara eksponensial tetapi hampir tidak mengubah periode sampai redamannya sangat kuat.',
      ],
    },
    vocabulary: {
      en: [
        ['Hooke\'s law', 'The rule F = −k x that the force from an ideal spring is proportional to its extension and opposes it.'],
        ['Spring constant (k)', 'The stiffness of a spring in N/m: the force needed to stretch it by one metre.'],
        ['Equilibrium position', 'The point where the net force on the mass is zero; for a hanging mass, where spring force balances weight.'],
        ['Amplitude (A)', 'The maximum displacement from equilibrium.'],
        ['Period (T)', 'The time for one complete oscillation, T = 2π√(m/k) for a mass on a spring.'],
        ['Angular frequency (ω)', 'ω = √(k/m) = 2π/T, the rate at which the phase of the sine wave advances, in radians per second.'],
        ['Restoring force', 'A force that always acts toward equilibrium, the ingredient that makes oscillation possible.'],
        ['Damping', 'A velocity-dependent force that removes energy and makes the oscillation die away.'],
      ],
      id: [
        ['Hukum Hooke', 'Aturan F = −k x bahwa gaya dari pegas ideal sebanding dengan pertambahan panjangnya dan berlawanan arah dengannya.'],
        ['Tetapan pegas (k)', 'Kekakuan pegas dalam N/m: gaya yang diperlukan untuk meregangkannya sejauh satu meter.'],
        ['Posisi setimbang', 'Titik tempat gaya total pada beban nol; untuk beban tergantung, tempat gaya pegas mengimbangi berat.'],
        ['Amplitudo (A)', 'Simpangan terbesar dari posisi setimbang.'],
        ['Periode (T)', 'Waktu untuk satu getaran penuh, T = 2π√(m/k) untuk beban pada pegas.'],
        ['Frekuensi sudut (ω)', 'ω = √(k/m) = 2π/T, laju bertambahnya fase gelombang sinus, dalam radian per sekon.'],
        ['Gaya pemulih', 'Gaya yang selalu bekerja menuju titik setimbang, bahan yang membuat getaran mungkin terjadi.'],
        ['Redaman', 'Gaya yang bergantung pada kecepatan, membuang energi, dan membuat getaran mati.'],
      ],
    },
    misconceptions: {
      en: [
        ['A heavier mass bobs faster because gravity pulls it harder.', 'It bobs slower. Gravity only shifts the equilibrium point; the oscillation is driven by the spring, and a bigger mass responds more sluggishly to the same force, so T grows as √m.'],
        ['Pulling the mass further down makes the period longer.', 'The period is independent of amplitude. A larger displacement gives a proportionally larger force, so the mass moves faster over the longer distance and arrives in exactly the same time.'],
        ['At the equilibrium position the mass is momentarily at rest.', 'The opposite: it is moving fastest there, because the whole stored spring energy has become kinetic energy. It is at rest only at the two extremes.'],
        ['Taking the spring to the Moon would change its period.', 'Weaker gravity moves the equilibrium point up but leaves k and m unchanged, so T is the same. This is different from a pendulum, whose period does depend on g.'],
      ],
      id: [
        ['Beban yang lebih berat berayun lebih cepat karena gravitasi menariknya lebih kuat.', 'Justru lebih lambat. Gravitasi hanya menggeser titik setimbang; getaran digerakkan oleh pegas, dan massa yang lebih besar menanggapi gaya yang sama dengan lebih lamban, sehingga T bertambah mengikuti √m.'],
        ['Menarik beban lebih jauh ke bawah membuat periode lebih panjang.', 'Periode tidak bergantung pada amplitudo. Simpangan lebih besar memberi gaya yang lebih besar secara sebanding, sehingga beban bergerak lebih cepat menempuh jarak yang lebih panjang dan tiba dalam waktu yang tepat sama.'],
        ['Di posisi setimbang beban sesaat berhenti.', 'Justru sebaliknya: di sana beban bergerak paling cepat, karena seluruh energi pegas yang tersimpan telah menjadi energi kinetik. Beban berhenti hanya di kedua titik terjauh.'],
        ['Membawa pegas ke Bulan akan mengubah periodenya.', 'Gravitasi yang lebih lemah menggeser titik setimbang ke atas tetapi tidak mengubah k dan m, sehingga T tetap. Ini berbeda dengan bandul, yang periodenya bergantung pada g.'],
      ],
    },
    realWorld: {
      en: [
        'Car suspensions are mass-spring systems with deliberate damping from shock absorbers, so a bump produces one dip instead of a long bounce.',
        'Astronauts weigh themselves on the space station by sitting on a sprung platform and measuring its oscillation period, since T depends on m but not on g.',
        'Quartz watches, atoms in a crystal lattice, and the suspension of a loudspeaker cone are all oscillators described by the same equation.',
        'Bungee jumping is a mass on a very long spring: the jumper oscillates about the equilibrium point until air drag and the cord\'s internal friction damp it out.',
      ],
      id: [
        'Suspensi mobil adalah sistem massa-pegas dengan redaman sengaja dari peredam kejut, sehingga sebuah gundukan menghasilkan satu kali turun, bukan pantulan panjang.',
        'Astronaut menimbang diri di stasiun antariksa dengan duduk di landasan berpegas dan mengukur periode getarannya, karena T bergantung pada m tetapi tidak pada g.',
        'Jam kuarsa, atom dalam kisi kristal, dan penyangga membran pengeras suara semuanya adalah osilator yang digambarkan oleh persamaan yang sama.',
        'Lompat bungee adalah massa pada pegas yang sangat panjang: pelompat berosilasi di sekitar titik setimbang sampai hambatan udara dan gesekan dalam tali meredamnya.',
      ],
    },
    questions: {
      en: [
        { q: 'In the sim, m = 1.0 kg and k = 8.0 N/m. What period should the graph show, and what happens if you set m = 4.0 kg?', a: 'T = 2π√(1/8) = 2π × 0.354 ≈ 2.22 s. With m = 4 kg, T = 2π√(4/8) ≈ 4.44 s: quadrupling the mass doubles the period because of the square root.' },
        { q: 'A mass of 2 kg hangs on a spring with k = 50 N/m. Find T. Then both m and k are doubled; what happens to T?', a: 'T = 2π√(2/50) = 2π√0.04 = 2π × 0.2 ≈ 1.26 s. Doubling both leaves the ratio m/k unchanged, so T stays at 1.26 s.' },
        { q: 'Where in the cycle is the kinetic energy greatest, where is the elastic potential energy greatest, and what stays the same throughout (with no damping)?', a: 'Kinetic energy is greatest as the mass passes through equilibrium, where its speed is maximal. Elastic potential energy ½ k x² is greatest at the extremes, x = ±A. Their sum, the total mechanical energy ½ k A², is constant throughout the motion.' },
      ],
      id: [
        { q: 'Di simulasi, m = 1,0 kg dan k = 8,0 N/m. Berapa periode yang seharusnya tampak di grafik, dan apa yang terjadi jika m diatur menjadi 4,0 kg?', a: 'T = 2π√(1/8) = 2π × 0,354 ≈ 2,22 s. Dengan m = 4 kg, T = 2π√(4/8) ≈ 4,44 s: melipatempatkan massa menggandakan periode karena adanya akar kuadrat.' },
        { q: 'Beban 2 kg tergantung pada pegas dengan k = 50 N/m. Hitung T. Lalu m dan k keduanya digandakan; apa yang terjadi pada T?', a: 'T = 2π√(2/50) = 2π√0,04 = 2π × 0,2 ≈ 1,26 s. Menggandakan keduanya tidak mengubah rasio m/k, sehingga T tetap 1,26 s.' },
        { q: 'Di bagian siklus mana energi kinetik terbesar, di mana energi potensial elastis terbesar, dan apa yang tetap sepanjang gerak (tanpa redaman)?', a: 'Energi kinetik terbesar saat beban melewati titik setimbang, tempat kelajuannya maksimum. Energi potensial elastis ½ k x² terbesar di titik terjauh, x = ±A. Jumlah keduanya, energi mekanik total ½ k A², tetap sepanjang gerak.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Set 1 kg, 18 N/m and no damping. Play to the end. How long does one full swing take?', options: [
          { text: '0.74 s', why: 'That is from the lowest point to the highest. A full swing goes back to the lowest point.' },
          { text: '1.48 s', why: 'Yes. Six swings take 8.89 s, and 8.89 ÷ 6 = 1.48 s.', right: true },
          { text: '8.89 s', why: 'That is the time of all six swings together.' },
        ] },
        { q: 'Two equal masses hang on equal springs. One is pulled down 10 cm and the other 20 cm, and they are let go at the same moment. Which one is back at its lowest point first?', options: [
          { text: 'The one pulled 10 cm, since its path is shorter.', why: 'Its path is shorter, but the smaller stretch also gives a smaller force, so it moves more slowly.' },
          { text: 'The one pulled 20 cm, since its force is larger.', why: 'Its force is larger, but it also has twice as far to go.' },
          { text: 'Both at the same moment.', why: 'Yes. Twice the distance and twice the force cancel out.', right: true },
        ] },
        { q: 'An empty trolley on a spring swings once in 1.0 s. With a load, trolley and load swing once in 2.0 s. How does the total mass compare with the empty trolley?', options: [
          { text: 'Four times the mass of the trolley.', why: 'Yes. The time grows with the square root of the mass, and √4 = 2.', right: true },
          { text: 'Twice the mass of the trolley.', why: 'Twice the mass gives only √2 = 1.4 times the time.' },
          { text: 'The mass cannot be found without gravity.', why: 'Gravity does not affect the swing time. Astronauts measure their mass this way.' },
        ] },
      ],
      id: [
        { q: 'Atur 1 kg, 18 N/m, tanpa redaman. Putar sampai selesai. Berapa lama satu getaran penuh?', options: [
          { text: '0,74 s', why: 'Itu dari titik terendah ke titik tertinggi. Satu getaran penuh kembali ke titik terendah.' },
          { text: '1,48 s', why: 'Benar. Enam getaran memakan waktu 8,89 s, dan 8,89 ÷ 6 = 1,48 s.', right: true },
          { text: '8,89 s', why: 'Itu waktu keenam getaran bersama-sama.' },
        ] },
        { q: 'Dua beban sama tergantung pada pegas yang sama. Satu ditarik 10 cm, yang lain 20 cm, lalu dilepas bersamaan. Mana yang lebih dulu kembali ke titik terendahnya?', options: [
          { text: 'Yang ditarik 10 cm, karena lintasannya lebih pendek.', why: 'Lintasannya memang lebih pendek, tetapi regangan yang lebih kecil memberi gaya lebih kecil, jadi geraknya lebih lambat.' },
          { text: 'Yang ditarik 20 cm, karena gayanya lebih besar.', why: 'Gayanya memang lebih besar, tetapi jaraknya juga dua kali lebih jauh.' },
          { text: 'Keduanya pada saat yang sama.', why: 'Benar. Jarak dua kali lipat dan gaya dua kali lipat saling mengimbangi.', right: true },
        ] },
        { q: 'Troli kosong pada pegas bergetar sekali dalam 1,0 s. Dengan muatan, troli dan muatannya bergetar sekali dalam 2,0 s. Berapa kali massa totalnya dibandingkan troli kosong?', options: [
          { text: 'Empat kali massa troli.', why: 'Benar. Waktu bertambah menurut akar massa, dan √4 = 2.', right: true },
          { text: 'Dua kali massa troli.', why: 'Massa dua kali lipat hanya memberi √2 = 1,4 kali waktu.' },
          { text: 'Massanya tidak bisa ditentukan tanpa gravitasi.', why: 'Gravitasi tidak memengaruhi waktu getaran. Astronaut mengukur massanya dengan cara ini.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils change one quantity at a time and find a square-root rule for the period.',
        time: '30 minutes',
        before: 'Let pupils predict all three changes separately: mass, stiffness and how far you pull. Many expect a larger pull to take longer.',
        during: 'Ask why it is better to time six swings than one. In the lab graph, let pupils choose mass and then stiffness for the horizontal axis.',
        after: 'Compare the rows with 1 kg and 4 kg, and with 2 N/m and 18 N/m. Only then write down T = 2π√(m/k) and test it on a new pair.',
        answers: [
          'On 8 N/m, 1, 2, 3 and 4 kg take 2.22, 3.14, 3.85 and 4.44 s per swing. Four times the mass doubles the time.',
          'Pulling 0.5 m, 1 m or 2 m gives 2.22 s each time.',
          'With 1 kg, 2 N/m gives 4.44 s and 18 N/m gives 1.48 s. Nine times the stiffness makes the time three times shorter.',
          'Try this 1: at 1 N·s/m each lowest point is about a third of the one before, but one swing takes 2.26 s instead of 2.22 s.',
          'Try this 2: at 6 N·s/m the mass creeps back and does not pass the line. The limit is 2√(k m) = 5.66 N·s/m.',
          'Try this 3: any pair with k/m = 8, such as 2 kg on 16 N/m or 3 kg on 24 N/m.',
        ],
        listen: '“It has further to go, so it takes longer.” Ask how the force has changed as well.',
        oneDevice: 'Hide the readout. The class counts six swings aloud while pupils time them with their own watches, and then compares with the screen.',
      },
      id: {
        goal: 'Siswa mengubah satu besaran setiap kali dan menemukan aturan akar kuadrat untuk periode.',
        time: '30 menit',
        before: 'Minta siswa menduga ketiga perubahan secara terpisah: massa, kekakuan, dan jauhnya tarikan. Banyak yang mengira tarikan lebih jauh memerlukan waktu lebih lama.',
        during: 'Tanyakan mengapa lebih baik mengukur enam getaran daripada satu. Pada grafik lab, minta siswa memilih massa lalu kekakuan untuk sumbu mendatar.',
        after: 'Bandingkan baris 1 kg dan 4 kg, lalu 2 N/m dan 18 N/m. Baru setelah itu tuliskan T = 2π√(m/k) dan uji pada pasangan baru.',
        answers: [
          'Pada 8 N/m, massa 1, 2, 3, dan 4 kg memerlukan 2,22; 3,14; 3,85; dan 4,44 s per getaran. Massa empat kali lipat menggandakan waktu.',
          'Tarikan 0,5 m, 1 m, atau 2 m selalu memberi 2,22 s.',
          'Dengan 1 kg, 2 N/m memberi 4,44 s dan 18 N/m memberi 1,48 s. Kekakuan sembilan kali lipat membuat waktu tiga kali lebih singkat.',
          'Coba ini 1: pada 1 N·s/m setiap titik terendah kira-kira sepertiga dari yang sebelumnya, tetapi satu getaran menjadi 2,26 s, bukan 2,22 s.',
          'Coba ini 2: pada 6 N·s/m beban merayap kembali dan tidak melewati garis. Batasnya 2√(k m) = 5,66 N·s/m.',
          'Coba ini 3: semua pasangan dengan k/m = 8, misalnya 2 kg pada 16 N/m atau 3 kg pada 24 N/m.',
        ],
        listen: '“Jaraknya lebih jauh, jadi lebih lama.” Tanyakan juga bagaimana gayanya berubah.',
        oneDevice: 'Tutup bacaan di bawah gambar. Kelas menghitung enam getaran keras-keras sambil mengukur dengan jam masing-masing, lalu membandingkannya dengan layar.',
      },
    },
  },
};
