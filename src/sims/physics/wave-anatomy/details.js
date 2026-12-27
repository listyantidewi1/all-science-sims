// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Point out crest, trough, amplitude and wavelength on a rope, and compression, rarefaction and wavelength on a spring.',
      'Measure the speed of a wave from distance and time, and find out what changes it.',
      'Use measured wavelengths to show that v = fλ.',
    ],
    id: [
      'Menunjukkan puncak, lembah, amplitudo, dan panjang gelombang pada tali, serta rapatan, renggangan, dan panjang gelombang pada pegas.',
      'Mengukur cepat rambat gelombang dari jarak dan waktu, lalu menemukan apa yang mengubahnya.',
      'Memakai panjang gelombang hasil pengukuran untuk menunjukkan bahwa v = fλ.',
    ],
  },
  tryThis: {
    en: [
      'Choose the tight rope. Find the frequency at which two crests are exactly 2 m apart.',
      'Set the amplitude to 10 cm and follow the red mark on the rope through one full vibration. How far does it travel in total, and where does it end?',
      'Set 2 Hz and 15 cm. Pause when the red coil sits in the middle of a compression. Is it at its rest place (the 2 m line) or far away from it?',
    ],
    id: [
      'Pilih tali tegang. Cari frekuensi yang membuat jarak dua puncak tepat 2 m.',
      'Atur amplitudo ke 10 cm dan ikuti tanda merah pada tali selama satu getaran penuh. Berapa jauh jarak tempuhnya, dan di mana ia berakhir?',
      'Atur 2 Hz dan 15 cm. Jeda saat lilitan merah berada di tengah rapatan. Apakah ia berada di tempat setimbangnya (garis 2 m) atau jauh darinya?',
    ],
  },

  learn: {
    background: {
      en: [
        'A wave is a disturbance that travels through a material (or through space) carrying energy, while the material itself only vibrates about its rest position. Shake one end of a rope and a hump runs along it, but each piece of rope simply moves up and down. Push one end of a long spring and a bunched-up region travels along it, while each coil only slides back and forth. In both cases the source vibrates with a frequency f, measured in hertz (Hz, vibrations per second), and the time for one complete vibration is the period T = 1/f.',
        'When the particles move at right angles to the direction the wave travels, the wave is transverse. Its high points are crests and its low points are troughs; the amplitude is the greatest distance a particle moves from its rest position, and the wavelength λ is the distance from one crest to the next. When the particles move back and forth along the direction of travel, the wave is longitudinal. Regions where the coils are squeezed together are compressions and regions where they are spread apart are rarefactions; here the wavelength is the distance from one compression to the next.',
        'The wave speed v is how fast a crest (or a compression) moves along. In one period the source completes one vibration and the wave moves forward by one wavelength, so v = λ/T = fλ, or λ = v/f. The speed is set by the medium, not by the source: a tighter rope or a stiffer spring carries waves faster. If you shake faster at the same speed, the crests are closer together and λ shrinks. Changing the amplitude only changes how big the vibration is, not how fast it travels.',
        'The sim drives a rope and a spring from the same source so you can compare them. The source starts at 0 s, so you can time the front of the wave. Drag the two ends of the ruler onto crests, troughs or compressions to measure λ. The rope is drawn higher than it really is; the coils of the spring move by their true distance. The rope goes on beyond the picture, so nothing comes back from the end. Sound is a longitudinal wave in air; light is a transverse wave. Waves on water are a mixture: the water moves in circles.',
      ],
      id: [
        'Gelombang adalah gangguan yang merambat melalui suatu medium (atau ruang) sambil membawa energi, sementara mediumnya sendiri hanya bergetar di sekitar posisi setimbangnya. Goyangkan satu ujung tali, maka gundukan berjalan di sepanjang tali, tetapi tiap bagian tali hanya bergerak naik-turun. Dorong satu ujung pegas panjang, maka daerah yang merapat berjalan di sepanjang pegas, sementara tiap lilitan hanya bergeser maju-mundur. Pada keduanya, sumber bergetar dengan frekuensi f, diukur dalam hertz (Hz, getaran per sekon), dan waktu untuk satu getaran penuh adalah periode T = 1/f.',
        'Jika partikel bergerak tegak lurus terhadap arah rambat gelombang, gelombang itu transversal. Titik tertingginya disebut puncak dan titik terendahnya lembah; amplitudo adalah simpangan terbesar partikel dari posisi setimbang, dan panjang gelombang λ adalah jarak dari satu puncak ke puncak berikutnya. Jika partikel bergerak maju-mundur searah rambatan, gelombang itu longitudinal. Daerah dengan lilitan yang saling merapat disebut rapatan dan daerah dengan lilitan yang merenggang disebut renggangan; di sini panjang gelombang adalah jarak dari satu rapatan ke rapatan berikutnya.',
        'Cepat rambat gelombang v adalah seberapa cepat puncak (atau rapatan) bergerak maju. Dalam satu periode sumber menyelesaikan satu getaran dan gelombang maju sejauh satu panjang gelombang, sehingga v = λ/T = fλ, atau λ = v/f. Cepat rambat ditentukan oleh medium, bukan oleh sumber: tali yang lebih tegang atau pegas yang lebih kaku merambatkan gelombang lebih cepat. Jika kamu menggoyang lebih cepat pada cepat rambat yang sama, puncak-puncaknya lebih rapat dan λ mengecil. Mengubah amplitudo hanya mengubah besarnya getaran, bukan kecepatan rambatnya.',
        'Simulasi menggerakkan tali dan pegas dari sumber yang sama supaya kamu dapat membandingkannya. Sumber mulai bergetar pada 0 s, jadi kamu bisa mengukur waktu tempuh muka gelombang. Seret kedua ujung penggaris ke puncak, lembah, atau rapatan untuk mengukur λ. Tali digambar lebih tinggi daripada aslinya; lilitan pegas bergeser sesuai jarak sebenarnya. Tali berlanjut di luar gambar, jadi tidak ada gelombang yang kembali dari ujungnya. Bunyi adalah gelombang longitudinal di udara; cahaya adalah gelombang transversal. Gelombang air adalah campuran: airnya bergerak melingkar.',
      ],
    },
    figure: {
      caption: {
        en: 'Top: a transverse wave with crest, trough, amplitude A and wavelength λ; the particle (red) moves up and down. Bottom: a longitudinal wave with compressions and rarefactions one wavelength apart; the coil (red) moves back and forth along the wave.',
        id: 'Atas: gelombang transversal dengan puncak, lembah, amplitudo A dan panjang gelombang λ; partikel (merah) bergerak naik-turun. Bawah: gelombang longitudinal dengan rapatan dan renggangan yang berjarak satu panjang gelombang; lilitan (merah) bergerak maju-mundur searah gelombang.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        // Transverse: y = 60 - 30 sin(2π (x-30)/120), x from 30 to 330 (2.5 wavelengths of 120 px).
        const pts = [];
        for (let x = 30; x <= 330; x += 5) pts.push(`${x} ${(60 - 30 * Math.sin(2 * Math.PI * (x - 30) / 120)).toFixed(1)}`);
        // Longitudinal: coils at rest positions x0, displaced by 9 sin(2π x0/120).
        const coils = [];
        for (let x0 = 30; x0 <= 330; x0 += 6) {
          const x = x0 + 9 * Math.sin(2 * Math.PI * (x0 - 30) / 120);
          coils.push(`<line x1="${x.toFixed(1)}" y1="160" x2="${x.toFixed(1)}" y2="196" stroke="${Math.abs(x0 - 150) < 3 ? '#ef4444' : 'currentColor'}" stroke-width="${Math.abs(x0 - 150) < 3 ? 3 : 1.5}"/>`);
        }
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Parts of a transverse wave and a longitudinal wave', 'Bagian-bagian gelombang transversal dan longitudinal')}">
  <style>text{font:11px system-ui,sans-serif;fill:currentColor}.c{text-anchor:middle}.b{font:bold 11px system-ui,sans-serif}</style>
  <line x1="30" y1="60" x2="330" y2="60" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity=".6"/>
  <polyline points="${pts.join(' ')}" fill="none" stroke="#3b82f6" stroke-width="2.5"/>
  <circle cx="60" cy="30" r="4" fill="#ef4444"/>
  <line x1="60" y1="14" x2="60" y2="22" stroke="#ef4444" stroke-width="1.5"/><line x1="60" y1="38" x2="60" y2="46" stroke="#ef4444" stroke-width="1.5"/>
  <text x="60" y="12" class="c b">${L('crest', 'puncak')}</text>
  <text x="120" y="104" class="c b">${L('trough', 'lembah')}</text>
  <line x1="180" y1="60" x2="180" y2="30" stroke="#10b981" stroke-width="1.5"/>
  <text x="186" y="48" fill="#10b981">A</text>
  <line x1="60" y1="118" x2="180" y2="118" stroke="#f59e0b" stroke-width="1.5"/>
  <line x1="60" y1="113" x2="60" y2="123" stroke="#f59e0b" stroke-width="1.5"/><line x1="180" y1="113" x2="180" y2="123" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="120" y="131" class="c" fill="#f59e0b">λ</text>
  <text x="250" y="104" class="c">${L('transverse: particles move ⊥ to travel', 'transversal: partikel bergerak ⊥ arah rambat')}</text>
  ${coils.join('\n  ')}
  <line x1="30" y1="160" x2="330" y2="160" stroke="currentColor" stroke-width="1" opacity=".4"/>
  <line x1="30" y1="196" x2="330" y2="196" stroke="currentColor" stroke-width="1" opacity=".4"/>
  <text x="90" y="152" class="c b">${L('compression', 'rapatan')}</text>
  <text x="150" y="152" class="c b">${L('rarefaction', 'renggangan')}</text>
  <text x="210" y="152" class="c b">${L('compression', 'rapatan')}</text>
  <line x1="90" y1="210" x2="210" y2="210" stroke="#f59e0b" stroke-width="1.5"/>
  <line x1="90" y1="205" x2="90" y2="215" stroke="#f59e0b" stroke-width="1.5"/><line x1="210" y1="205" x2="210" y2="215" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="150" y="224" class="c" fill="#f59e0b">λ</text>
  <text x="250" y="236" class="c">${L('longitudinal: particles move ∥ to travel', 'longitudinal: partikel bergerak ∥ arah rambat')}</text>
  <text x="330" y="60" class="c b" fill="#f59e0b">v →</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Waves carry energy; the particles of the medium only vibrate about their rest positions.',
        'Transverse: particles move perpendicular to the wave direction (crests and troughs). Longitudinal: particles move parallel (compressions and rarefactions).',
        'Wavelength λ is crest-to-crest or compression-to-compression; amplitude is the largest displacement from rest.',
        'Period T = 1/f. In one period the wave travels one wavelength, so v = fλ.',
        'The medium sets the speed. For a fixed speed, higher frequency means shorter wavelength; amplitude does not change speed or wavelength.',
      ],
      id: [
        'Gelombang membawa energi; partikel medium hanya bergetar di sekitar posisi setimbangnya.',
        'Transversal: partikel bergerak tegak lurus arah rambat (puncak dan lembah). Longitudinal: partikel bergerak sejajar (rapatan dan renggangan).',
        'Panjang gelombang λ adalah jarak puncak ke puncak atau rapatan ke rapatan; amplitudo adalah simpangan terbesar dari posisi setimbang.',
        'Periode T = 1/f. Dalam satu periode gelombang merambat satu panjang gelombang, sehingga v = fλ.',
        'Medium menentukan cepat rambat. Pada cepat rambat tetap, frekuensi lebih tinggi berarti panjang gelombang lebih pendek; amplitudo tidak mengubah cepat rambat maupun panjang gelombang.',
      ],
    },
    vocabulary: {
      en: [
        ['Crest / trough', 'The highest and lowest points of a transverse wave.'],
        ['Compression / rarefaction', 'Regions of a longitudinal wave where the particles are squeezed together or spread apart.'],
        ['Amplitude (A)', 'The maximum displacement of a particle from its rest position, in metres or centimetres.'],
        ['Wavelength (λ)', 'The distance between two neighbouring points that are in step, such as two crests, in metres.'],
        ['Frequency (f)', 'The number of complete vibrations per second, in hertz (Hz).'],
        ['Period (T)', 'The time for one complete vibration, in seconds; T = 1/f.'],
      ],
      id: [
        ['Puncak / lembah', 'Titik tertinggi dan terendah pada gelombang transversal.'],
        ['Rapatan / renggangan', 'Daerah pada gelombang longitudinal tempat partikel saling merapat atau merenggang.'],
        ['Amplitudo (A)', 'Simpangan maksimum partikel dari posisi setimbangnya, dalam meter atau sentimeter.'],
        ['Panjang gelombang (λ)', 'Jarak antara dua titik berdekatan yang sefase, misalnya dua puncak, dalam meter.'],
        ['Frekuensi (f)', 'Banyaknya getaran penuh per sekon, dalam hertz (Hz).'],
        ['Periode (T)', 'Waktu untuk satu getaran penuh, dalam sekon; T = 1/f.'],
      ],
    },
    misconceptions: {
      en: [
        ['The rope (or the water, or the air) travels along with the wave.', 'Only the disturbance and the energy travel. Watch the red marker: it bobs up and down in one place while the crests pass by.'],
        ['A bigger amplitude makes the wave travel faster.', 'Speed depends on the medium only. Turning the amplitude up makes taller crests, but they still arrive at the same time.'],
        ['Higher frequency means a faster wave.', 'At a fixed speed, a higher frequency simply packs the crests closer together: λ = v/f gets smaller while v stays the same.'],
        ['Wavelength is the distance from a crest to the next trough.', 'That is only half a wavelength. A full wavelength is crest to crest, or trough to trough.'],
      ],
      id: [
        ['Tali (atau air, atau udara) ikut berpindah bersama gelombang.', 'Hanya gangguan dan energinya yang merambat. Perhatikan penanda merah: ia naik-turun di satu tempat sementara puncak-puncak melewatinya.'],
        ['Amplitudo yang lebih besar membuat gelombang merambat lebih cepat.', 'Cepat rambat hanya bergantung pada medium. Menaikkan amplitudo membuat puncak lebih tinggi, tetapi tetap tiba pada waktu yang sama.'],
        ['Frekuensi lebih tinggi berarti gelombang lebih cepat.', 'Pada cepat rambat tetap, frekuensi lebih tinggi hanya membuat puncak lebih rapat: λ = v/f mengecil sementara v tetap.'],
        ['Panjang gelombang adalah jarak dari puncak ke lembah berikutnya.', 'Itu hanya setengah panjang gelombang. Satu panjang gelombang penuh adalah puncak ke puncak, atau lembah ke lembah.'],
      ],
    },
    realWorld: {
      en: [
        'Sound is a longitudinal wave: a loudspeaker cone pushes the air into compressions and rarefactions that travel at about 340 m/s.',
        'Radio stations are named by frequency; a 100 MHz FM signal has λ = (3 × 10⁸)/(10⁸) = 3 m, which sets the size of the antenna.',
        'Earthquakes send out both kinds: P-waves are longitudinal and arrive first; S-waves are transverse and do more shaking.',
        'A guitar string carries transverse waves; tightening it raises the wave speed and so raises the pitch.',
        'Ultrasound scanners use longitudinal sound waves of a few megahertz, giving wavelengths under a millimetre so they can image small details.',
      ],
      id: [
        'Bunyi adalah gelombang longitudinal: membran pengeras suara mendorong udara menjadi rapatan dan renggangan yang merambat sekitar 340 m/s.',
        'Stasiun radio dinamai dengan frekuensinya; sinyal FM 100 MHz memiliki λ = (3 × 10⁸)/(10⁸) = 3 m, yang menentukan ukuran antenanya.',
        'Gempa bumi memancarkan kedua jenis gelombang: gelombang P longitudinal dan tiba lebih dulu; gelombang S transversal dan menimbulkan guncangan lebih besar.',
        'Senar gitar merambatkan gelombang transversal; mengencangkannya menaikkan cepat rambat sehingga nada menjadi lebih tinggi.',
        'Pemindai ultrasonografi memakai gelombang bunyi longitudinal berfrekuensi beberapa megahertz, dengan panjang gelombang di bawah satu milimeter agar dapat mencitrakan detail kecil.',
      ],
    },
    questions: {
      en: [
        { q: 'A rope is shaken at 2.0 Hz and the waves travel at 3.0 m/s. What are the period and the wavelength?', a: 'T = 1/f = 0.50 s. λ = v/f = 3.0/2.0 = 1.5 m.' },
        { q: 'With the ruler you measure 0.80 m between neighbouring compressions in the spring while f = 2.5 Hz. What is the wave speed?', a: 'v = fλ = 2.5 × 0.80 = 2.0 m/s.' },
        { q: 'You double the amplitude and watch the red marker on the rope. Describe how its motion changes and whether the crests move any faster.', a: 'The marker moves twice as far up and down, so it moves faster through the middle, but it still completes one vibration per period. The crests move along at the same speed, because the speed is set by the rope, not the amplitude.' },
      ],
      id: [
        { q: 'Sebuah tali digoyang dengan frekuensi 2,0 Hz dan gelombangnya merambat 3,0 m/s. Berapa periode dan panjang gelombangnya?', a: 'T = 1/f = 0,50 s. λ = v/f = 3,0/2,0 = 1,5 m.' },
        { q: 'Dengan penggaris kamu mengukur 0,80 m antara dua rapatan yang berdekatan pada pegas saat f = 2,5 Hz. Berapa cepat rambat gelombangnya?', a: 'v = fλ = 2,5 × 0,80 = 2,0 m/s.' },
        { q: 'Kamu menggandakan amplitudo dan mengamati penanda merah pada tali. Jelaskan bagaimana gerakannya berubah dan apakah puncak-puncaknya bergerak lebih cepat.', a: 'Penanda bergerak naik-turun dua kali lebih jauh, sehingga lebih cepat saat melewati tengah, tetapi tetap menyelesaikan satu getaran per periode. Puncak-puncak merambat dengan kecepatan yang sama, karena cepat rambat ditentukan oleh tali, bukan amplitudo.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Use the medium rope and 1.5 Hz. How far apart are two neighbouring crests?', options: [
          { text: '1 m', why: 'That is from a crest to the next trough, half a wavelength.' },
          { text: '2 m', why: 'Yes. 1.5 Hz × 2 m = 3 m/s, the speed on this rope.', right: true },
          { text: '4.5 m', why: 'That is speed × frequency. A higher frequency brings crests closer together.' },
        ] },
        { q: 'What does the red mark on the rope do while the wave passes?', options: [
          { text: 'It moves along with the crest.', why: 'Watch it: it always stays at 2 m.' },
          { text: 'It moves up and down in the same place.', why: 'Yes. The wave carries energy along, not the rope.', right: true },
          { text: 'It moves to and fro along the rope.', why: 'That is what the red coil in the spring does.' },
        ] },
        { q: 'A band plays far away. The bass is loud and low, the flute soft and high. In which order do the notes reach you?', options: [
          { text: 'The flute first, because it vibrates faster.', why: 'More vibrations per second make shorter waves, not faster ones.' },
          { text: 'The bass first, because it is louder.', why: 'A larger amplitude does not make the wave faster.' },
          { text: 'Both at the same time.', why: 'Yes. The air sets the speed. Otherwise far music would fall apart.', right: true },
        ] },
      ],
      id: [
        { q: 'Gunakan tali sedang dan 1,5 Hz. Berapa jarak dua puncak yang berdekatan?', options: [
          { text: '1 m', why: 'Itu jarak dari puncak ke lembah berikutnya, setengah panjang gelombang.' },
          { text: '2 m', why: 'Benar. 1,5 Hz × 2 m = 3 m/s, cepat rambat pada tali ini.', right: true },
          { text: '4,5 m', why: 'Itu cepat rambat × frekuensi. Frekuensi lebih tinggi membuat puncak lebih rapat.' },
        ] },
        { q: 'Apa yang dilakukan tanda merah pada tali saat gelombang lewat?', options: [
          { text: 'Bergerak bersama puncak.', why: 'Amati: tanda itu selalu berada di 2 m.' },
          { text: 'Bergerak naik-turun di tempat yang sama.', why: 'Benar. Yang dibawa gelombang adalah energi, bukan talinya.', right: true },
          { text: 'Bergerak maju-mundur sepanjang tali.', why: 'Itu yang dilakukan lilitan merah pada pegas.' },
        ] },
        { q: 'Sebuah band bermain jauh dari sini. Basnya keras dan rendah, serulingnya lembut dan tinggi. Dalam urutan apa nadanya sampai kepadamu?', options: [
          { text: 'Seruling dahulu, karena getarannya lebih cepat.', why: 'Lebih banyak getaran per detik membuat gelombang lebih pendek, bukan lebih cepat.' },
          { text: 'Bas dahulu, karena lebih keras.', why: 'Amplitudo lebih besar tidak membuat gelombang lebih cepat.' },
          { text: 'Keduanya bersamaan.', why: 'Benar. Udara yang menentukan cepat rambatnya. Jika tidak, musik dari jauh akan kacau.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils measure speed and wavelength separately, find v = fλ, and see that only the medium sets the speed.',
        time: '45 minutes',
        before: 'Make a wave on a real rope or with a row of pupils. Ask what you must do to make it arrive sooner. Write down all ideas.',
        during: 'For the speed, the wave front must still be on the rope. Pupils who measure from crest to trough get half the wavelength: ask them to show one full wave with a finger.',
        after: 'Compare the products of frequency and wavelength with the speeds measured with the clock. Return to the list of ideas and cross out what does not work.',
        answers: [
          'Speed: 3 m/s on the medium rope, 2 m/s on the loose one, 4 m/s on the tight one. Frequency and amplitude do not change it.',
          'Medium rope: 3.0, 2.0 and 1.5 m at 1, 1.5 and 2 Hz. The product is 3 m/s each time.',
          'Loose rope at 1 Hz: 2.0 m.',
          'Readings with the ruler can be off by about 0.05 m.',
          'Try this 1: 2 Hz.',
          'Try this 2: 40 cm in total, and it ends where it began.',
          'Try this 3: at its rest place. The coils on both sides have moved towards it.',
        ],
        listen: '“If I shake harder, it gets there sooner.” Let pupils test it with the clock at 2 cm and at 15 cm.',
        oneDevice: 'Give each group one rope and one frequency. Pause the film on the big screen and let pupils read the metre scale at the bottom from their seats.',
      },
      id: {
        goal: 'Siswa mengukur cepat rambat dan panjang gelombang secara terpisah, menemukan v = fλ, dan melihat bahwa hanya medium yang menentukan cepat rambat.',
        time: '45 menit',
        before: 'Buat gelombang dengan tali sungguhan atau barisan siswa. Tanyakan apa yang harus dilakukan agar gelombang lebih cepat sampai. Tulis semua gagasan.',
        during: 'Untuk cepat rambat, muka gelombang harus masih berada di tali. Siswa yang mengukur dari puncak ke lembah mendapat setengah panjang gelombang: minta mereka menunjukkan satu gelombang penuh dengan jari.',
        after: 'Bandingkan hasil kali frekuensi dan panjang gelombang dengan cepat rambat yang diukur dengan jam. Kembali ke daftar gagasan dan coret yang tidak berhasil.',
        answers: [
          'Cepat rambat: 3 m/s pada tali sedang, 2 m/s pada tali kendur, 4 m/s pada tali tegang. Frekuensi dan amplitudo tidak mengubahnya.',
          'Tali sedang: 3,0; 2,0; dan 1,5 m pada 1; 1,5; dan 2 Hz. Hasil kalinya selalu 3 m/s.',
          'Tali kendur pada 1 Hz: 2,0 m.',
          'Pembacaan penggaris bisa meleset sekitar 0,05 m.',
          'Coba ini 1: 2 Hz.',
          'Coba ini 2: total 40 cm, dan berakhir di tempat semula.',
          'Coba ini 3: di tempat setimbangnya. Lilitan di kedua sisinya bergeser mendekatinya.',
        ],
        listen: '“Kalau digetarkan lebih kuat, lebih cepat sampai.” Minta siswa mengujinya dengan jam pada 2 cm dan 15 cm.',
        oneDevice: 'Beri tiap kelompok satu tali dan satu frekuensi. Jeda filmnya di layar besar dan minta siswa membaca skala meter di bagian bawah dari tempat duduk.',
      },
    },
  },
};
