// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Apply f_observed = f_source · (c) / (c − v_source) when approaching.',
      'Compare the rise and fall in pitch on either side of a pass.',
      'Connect the audio shift to the visual position.',
    ],
    id: [
      'Menerapkan f_diamati = f_sumber · (c) / (c − v_sumber) saat mendekat.',
      'Membandingkan kenaikan dan penurunan nada ketika sumber melintas.',
      'Menghubungkan pergeseran audio dengan posisi visual.',
    ],
  },
  tryThis: {
    en: [
      'Pause. Compare Approach and Recede at 60 m/s. Is the change the same in both directions?',
      'Select Level, then advance 50 ms. Why does the pitch cross the source frequency just after the ambulance passes?',
      'Switch off Source moving. Check the frequencies, then try Play sound at low volume.',
    ],
    id: [
      'Jeda. Bandingkan Mendekat dan Menjauh pada 60 m/s. Apakah perubahan nadanya sama besar?',
      'Pilih Sejajar, lalu maju 50 ms. Mengapa nada melewati frekuensi sumber sesaat setelah ambulans melintas?',
      'Matikan Sumber bergerak. Bandingkan kedua frekuensi, lalu coba Putar bunyi dengan volume rendah.',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'A siren sends out sound waves at a steady rate: so many wave crests per second, which is its frequency. If the siren stands still, the crests spread out as evenly spaced circles and a listener receives them at the same rate they were made. If the siren is moving, each new crest is emitted from a point a little further along, so in front of the siren the crests are squeezed closer together and behind it they are stretched apart. Closer crests mean a shorter wavelength, and because the sound still travels at the same speed through the air, more crests arrive per second: the listener hears a higher frequency. Behind the siren the opposite happens and the pitch drops. This is the Doppler effect.',
        'For a stationary listener, f = f₀ × c / (c − v). Here c = 343 m/s and v is the source velocity component toward the listener when the sound left the source. A positive v raises the pitch. For a 440 Hz source moving directly toward you at 60 m/s the result is about 533 Hz. Moving directly away at that speed gives about 374 Hz. The upward shift is larger.',
        'The listener stands 8 m from the path of the siren. When the siren is level with the listener, its motion is perpendicular to the line between them. Sound emitted then has no shift. It arrives 8 / 343 seconds later, about 23 ms after the ambulance passes. At Level you are still hearing sound from the approach. The red dot marks the current source and the gold dot marks the listener. The vehicle is enlarged so you can follow it.',
        'The source retraces a 400 m route at a constant speed between abrupt turns. The rings sample successive crests. Each expands from the position where it was emitted. Changing the settings starts a new trial at the same position, with the new settings applied to the earlier path too. Pause freezes the display and lets you hear a sample of that pitch. Switch off source motion for a stationary comparison. The air is still and reflections are omitted. Distance affects the volume separately from pitch.',
      ],
      id: [
        'Sirene memancarkan gelombang bunyi dengan laju tetap: sekian puncak gelombang per detik, yaitu frekuensinya. Jika sirene diam, puncak-puncak itu menyebar sebagai lingkaran berjarak sama dan pendengar menerimanya dengan laju yang sama seperti saat dibuat. Jika sirene bergerak, setiap puncak baru dipancarkan dari titik yang sedikit lebih maju, sehingga di depan sirene puncak-puncaknya merapat dan di belakangnya merenggang. Puncak yang lebih rapat berarti panjang gelombang lebih pendek, dan karena bunyi tetap merambat dengan kelajuan yang sama di udara, lebih banyak puncak tiba per detik: pendengar mendengar frekuensi yang lebih tinggi. Di belakang sirene terjadi kebalikannya dan nada turun. Inilah efek Doppler.',
        'Untuk pendengar diam, f = f₀ × c / (c − v). Di sini c = 343 m/s dan v adalah komponen kecepatan sumber ke arah pendengar saat bunyi dipancarkan. Nilai v positif menaikkan nada. Jika sumber 440 Hz bergerak lurus mendekatimu dengan kelajuan 60 m/s, kamu mendengar sekitar 533 Hz. Jika sumber bergerak lurus menjauh dengan kelajuan yang sama, kamu mendengar sekitar 374 Hz. Kenaikannya lebih besar daripada penurunannya.',
        'Pendengar berdiri 8 m dari lintasan sirene. Saat sirene sejajar dengan pendengar, arah geraknya tegak lurus terhadap garis yang menghubungkan keduanya. Bunyi yang dipancarkan saat itu tidak mengalami pergeseran. Bunyi tersebut tiba 8 / 343 detik kemudian, sekitar 23 ms setelah ambulans lewat. Saat kamu memilih Sejajar, bunyi yang terdengar masih berasal dari saat ambulans mendekat. Titik merah menandai posisi sirene sekarang dan titik kuning menandai pendengar. Gambar kendaraan diperbesar agar mudah diikuti.',
        'Sumber bergerak bolak-balik di lintasan 400 m dengan kelajuan tetap dan berbalik seketika di ujungnya. Lingkaran mewakili sebagian puncak gelombang. Setiap lingkaran mengembang dari tempat bunyi dipancarkan. Jika kamu mengubah pengaturan, percobaan baru dimulai dari posisi yang sama. Pengaturan baru juga berlaku untuk lintasan sebelumnya. Jeda membekukan gambar agar kamu bisa mendengar nada saat itu. Matikan gerak sumber untuk membandingkan dengan sirene diam. Model mengabaikan angin dan pantulan. Jarak juga memengaruhi kerasnya bunyi.',
      ],
    },
    figure: {
      caption: {
        en: 'Wave crests emitted by a siren moving to the right. Each crest is a circle centred on where the siren was when it was emitted, so crests bunch up ahead (shorter wavelength, higher pitch) and spread out behind (longer wavelength, lower pitch).',
        id: 'Puncak gelombang yang dipancarkan sirene yang bergerak ke kanan. Tiap puncak adalah lingkaran berpusat di posisi sirene saat memancarkannya, sehingga puncak merapat di depan (panjang gelombang pendek, nada tinggi) dan merenggang di belakang (panjang gelombang panjang, nada rendah).',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Doppler wavefronts from a moving siren', 'Muka gelombang Doppler dari sirene yang bergerak')}">
  <style>text{font:11px system-ui,sans-serif;fill:currentColor}.m{fill:none;stroke:currentColor;stroke-width:1.1;opacity:.5}.k{fill:none;stroke-width:1.6}</style>
  <circle cx="110" cy="115" r="100" class="m"/>
  <circle cx="130" cy="115" r="80" class="m"/>
  <circle cx="150" cy="115" r="60" class="m"/>
  <circle cx="170" cy="115" r="40" class="m"/>
  <circle cx="190" cy="115" r="20" class="m"/>
  <circle cx="210" cy="115" r="9" fill="#ef4444"/>
  <line x1="222" y1="115" x2="262" y2="115" stroke="#ef4444" stroke-width="2.2" marker-end="url(#a)"/>
  <text x="226" y="106" fill="#ef4444">v</text>
  <line x1="110" y1="12" x2="110" y2="24" class="m"/>
  <text x="68" y="10" opacity=".8">${L('emitted here first', 'dipancarkan di sini dulu')}</text>
  <line x1="214" y1="124" x2="222" y2="138" class="k" stroke="#10b981"/>
  <line x1="226" y1="124" x2="232" y2="138" class="k" stroke="#10b981"/>
  <text x="236" y="142" fill="#10b981">λ ${L('short', 'pendek')}</text>
  <text x="236" y="156" fill="#10b981">${L('higher pitch', 'nada lebih tinggi')}</text>
  <line x1="30" y1="140" x2="10" y2="140" class="k" stroke="#3b82f6"/>
  <line x1="50" y1="140" x2="30" y2="140" class="k" stroke="#3b82f6" stroke-dasharray="3 3"/>
  <text x="8" y="160" fill="#3b82f6">λ ${L('long', 'panjang')}</text>
  <text x="8" y="174" fill="#3b82f6">${L('lower pitch', 'nada lebih rendah')}</text>
  <circle cx="300" cy="204" r="8" fill="#f59e0b"/>
  <text x="258" y="228" fill="#f59e0b">${L('listener (still)', 'pendengar (diam)')}</text>
  <text x="120" y="228">${L('crests travel at c = 343 m/s', 'puncak merambat dengan c = 343 m/s')}</text>
  <defs><marker id="a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'A moving source squeezes its wave crests together ahead of it and stretches them behind, so the frequency heard is higher in front and lower behind.',
        'For a source moving toward a still listener, f_obs = f_src × c / (c − v); moving away, v changes sign and the pitch drops.',
        'Only the component of velocity toward the listener counts, which is why the pitch slides smoothly down as the siren passes rather than jumping.',
        'The upward shift when approaching is larger than the downward shift when receding at the same speed.',
        'The source\'s own frequency never changes; only what the listener receives does.',
      ],
      id: [
        'Sumber yang bergerak merapatkan puncak gelombang di depannya dan merenggangkannya di belakang, sehingga frekuensi yang terdengar lebih tinggi di depan dan lebih rendah di belakang.',
        'Untuk sumber yang mendekati pendengar diam, f_amat = f_sumber × c / (c − v); saat menjauh, tanda v berbalik dan nada turun.',
        'Hanya komponen kecepatan ke arah pendengar yang berpengaruh, itulah sebabnya nada meluncur turun dengan mulus saat sirene lewat, bukan melompat.',
        'Kenaikan nada saat mendekat lebih besar daripada penurunannya saat menjauh dengan kelajuan yang sama.',
        'Frekuensi asli sumber tidak pernah berubah; yang berubah hanya yang diterima pendengar.',
      ],
    },
    vocabulary: {
      en: [
        ['Doppler effect', 'The change in received frequency when a source and a listener move relative to each other.'],
        ['Frequency (f)', 'The number of wave crests emitted or received per second, in hertz (Hz); heard as pitch.'],
        ['Wavelength (λ)', 'The distance between neighbouring crests; shorter in front of a moving source, longer behind it.'],
        ['Speed of sound (c)', 'How fast crests travel through the air, about 343 m/s at 20 °C; it does not depend on how the source moves.'],
        ['Radial velocity', 'The part of the source\'s velocity that points directly toward (positive) or away from (negative) the listener.'],
        ['Wavefront', 'A surface joining points of the same phase, such as one crest; from a point source each wavefront is a sphere, drawn as a circle.'],
      ],
      id: [
        ['Efek Doppler', 'Perubahan frekuensi yang diterima ketika sumber dan pendengar bergerak relatif satu sama lain.'],
        ['Frekuensi (f)', 'Banyaknya puncak gelombang yang dipancarkan atau diterima per detik, dalam hertz (Hz); terdengar sebagai tinggi nada.'],
        ['Panjang gelombang (λ)', 'Jarak antara puncak yang berdekatan; lebih pendek di depan sumber yang bergerak, lebih panjang di belakangnya.'],
        ['Kelajuan bunyi (c)', 'Seberapa cepat puncak merambat di udara, sekitar 343 m/s pada 20 °C; tidak bergantung pada gerak sumber.'],
        ['Kecepatan radial', 'Bagian kecepatan sumber yang mengarah langsung ke pendengar (positif) atau menjauhinya (negatif).'],
        ['Muka gelombang', 'Permukaan yang menghubungkan titik-titik berfase sama, misalnya satu puncak; dari sumber titik tiap muka gelombang berbentuk bola, digambar sebagai lingkaran.'],
      ],
    },
    misconceptions: {
      en: [
        ['The siren itself changes pitch as it drives past.', 'The siren emits exactly the same frequency the whole time; the driver hears no change. Only the frequency arriving at a listener changes, because of the relative motion.'],
        ['The pitch depends on how close the siren is.', 'It depends on how fast the siren is moving toward or away from you, not on distance. A siren approaching at steady speed from far away has a steady high pitch; the pitch only changes as it passes, when the radial velocity flips sign. Distance affects loudness instead.'],
        ['The pitch rises by as much as it later falls.', 'The two shifts are different sizes. At 60 m/s a 440 Hz siren rises to 533 Hz (+93 Hz) but falls to 374 Hz (−65 Hz), because the speed is subtracted from c in one case and added in the other.'],
        ['Sound from a moving source travels faster.', 'The speed of sound is set by the air, not by the source. Moving the source changes where each crest starts, which changes the spacing between crests, but every crest still travels at c.'],
      ],
      id: [
        ['Sirenenya sendiri berubah nada saat melintas.', 'Sirene memancarkan frekuensi yang persis sama sepanjang waktu; pengemudinya tidak mendengar perubahan. Yang berubah hanya frekuensi yang tiba pada pendengar, karena gerak relatif.'],
        ['Tinggi nada bergantung pada seberapa dekat sirenenya.', 'Nada bergantung pada seberapa cepat sirene mendekati atau menjauhi kamu, bukan pada jarak. Sirene yang mendekat dengan kelajuan tetap dari jauh nadanya tinggi dan tetap; nada hanya berubah saat ia lewat, ketika tanda kecepatan radialnya berbalik. Jarak memengaruhi kekerasan, bukan nada.'],
        ['Nada naik sebesar penurunannya nanti.', 'Kedua pergeserannya berbeda besar. Pada 60 m/s sirene 440 Hz naik ke 533 Hz (+93 Hz) tetapi turun ke 374 Hz (−65 Hz), karena kelajuan dikurangkan dari c pada satu kasus dan ditambahkan pada kasus lain.'],
        ['Bunyi dari sumber yang bergerak merambat lebih cepat.', 'Kelajuan bunyi ditentukan oleh udara, bukan oleh sumber. Menggerakkan sumber mengubah tempat tiap puncak berangkat, yang mengubah jarak antar puncak, tetapi setiap puncak tetap merambat dengan c.'],
      ],
    },
    realWorld: {
      en: [
        'An ambulance or train horn passing by is the everyday example: a steady high note, a slide as it passes, then a steady low note.',
        'Police radar guns and weather radar use the Doppler shift of reflected radio waves to measure the speed of cars and of raindrops inside storms.',
        'Doppler ultrasound in hospitals measures how fast blood flows in arteries and the heart from the frequency shift of echoes off moving blood cells.',
        'Astronomers measure the same effect with light: the spectral lines of galaxies moving away from us are shifted toward the red, which is how the expansion of the universe was discovered.',
      ],
      id: [
        'Ambulans atau klakson kereta yang melintas adalah contoh sehari-hari: nada tinggi yang tetap, meluncur turun saat lewat, lalu nada rendah yang tetap.',
        'Radar polisi dan radar cuaca memakai pergeseran Doppler gelombang radio yang dipantulkan untuk mengukur kelajuan mobil dan tetesan hujan di dalam badai.',
        'Ultrasonografi Doppler di rumah sakit mengukur seberapa cepat darah mengalir di arteri dan jantung dari pergeseran frekuensi gema yang dipantulkan sel darah yang bergerak.',
        'Astronom mengukur efek yang sama pada cahaya: garis spektrum galaksi yang menjauhi kita bergeser ke arah merah, dan dari sinilah pengembangan alam semesta ditemukan.',
      ],
    },
    questions: {
      en: [
        { q: 'A 440 Hz siren moves straight toward you at 60 m/s. What frequency do you hear? And after it has passed and is moving straight away?', a: 'Approaching: 440 × 343 / (343 − 60) = 440 × 343 / 283 ≈ 533 Hz. Receding: 440 × 343 / (343 + 60) = 440 × 343 / 403 ≈ 374 Hz. Both match the readout when the siren is far from the listener, where nearly all its velocity is radial.' },
        { q: 'Why is the sound still higher when the ambulance is level with the listener?', a: 'The listener still hears sound emitted on approach. Sound emitted at the closest point travels 8 m. At 343 m/s that takes about 23 ms. This is when the received frequency crosses the source frequency.' },
        { q: 'What happens to the direct approach formula at 343 m/s?', a: 'The denominator becomes zero. Along the forward direction each new crest starts where the previous wavefront has just arrived. The subsonic formula no longer applies. The speed control stops at 200 m/s.' },
      ],
      id: [
        { q: 'Sirene 440 Hz bergerak lurus ke arahmu dengan kelajuan 60 m/s. Frekuensi berapa yang kamu dengar? Dan setelah lewat dan bergerak lurus menjauh?', a: 'Mendekat: 440 × 343 / (343 − 60) = 440 × 343 / 283 ≈ 533 Hz. Menjauh: 440 × 343 / (343 + 60) = 440 × 343 / 403 ≈ 374 Hz. Keduanya cocok dengan bacaan saat sirene jauh dari pendengar, ketika hampir semua kecepatannya radial.' },
        { q: 'Mengapa nada masih lebih tinggi saat ambulans sejajar dengan pendengar?', a: 'Pendengar masih mendengar bunyi yang dipancarkan saat ambulans mendekat. Dari titik terdekat, bunyi menempuh 8 m. Pada 343 m/s, waktu tempuhnya sekitar 23 ms. Saat itulah frekuensi yang terdengar melewati frekuensi sumber.' },
        { q: 'Apa yang terjadi pada rumus untuk gerak lurus mendekat pada 343 m/s?', a: 'Penyebut menjadi nol. Di arah depan, setiap puncak baru bermula di tempat yang baru saja dicapai muka gelombang sebelumnya. Rumus untuk kelajuan di bawah kelajuan bunyi tidak berlaku lagi. Pengatur kelajuan dibatasi sampai 200 m/s.' },
      ],
    },
  },
};
