// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Explain the pitch heard by a listener from the spacing of the crests.',
      'Measure the frequency on the way in and on the way out, and compare the two changes.',
      'Explain why nothing is heard before a supersonic source passes.',
    ],
    id: [
      'Menjelaskan frekuensi yang didengar dari jarak antarpuncak gelombang.',
      'Mengukur frekuensi saat sumber mendekat dan menjauh, lalu membandingkan kedua perubahannya.',
      'Menjelaskan mengapa tidak ada bunyi yang terdengar sebelum sumber supersonik lewat.',
    ],
  },
  tryThis: {
    en: [
      'Put the listener 200 m beside the road. Does the pitch still jump, or does it slide down?',
      'Set 400 m/s and pause just before the source reaches the listener. Where are all the circles?',
      'Set 170 m/s and lower the speed of sound from 340 to 220 m/s. Does the source sound higher or lower on the way in?',
    ],
    id: [
      'Letakkan pendengar 200 m dari jalan. Apakah frekuensinya masih melompat, atau turun perlahan?',
      'Atur 400 m/s dan jeda tepat sebelum sumber sampai di pendengar. Di mana semua lingkarannya?',
      'Atur 170 m/s dan turunkan kelajuan bunyi dari 340 menjadi 220 m/s. Apakah frekuensi saat mendekat menjadi lebih tinggi atau lebih rendah?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'A sound source sends out a wavefront every T = 1/f seconds, and each front spreads out as a circle at the speed of sound c, centred on the spot where the source was when it was emitted. If the source stands still, the fronts are concentric and evenly spaced one wavelength λ = c/f apart. If the source moves, each new front is emitted from a new position: ahead of the source the fronts are squeezed together, and behind it they are stretched out. The sound itself always travels at c through the air; only the spacing changes.',
        'An observer counts how many fronts arrive per second. Ahead of the source the fronts are closer, so more arrive each second and the pitch is higher; behind, fewer arrive and the pitch is lower. For a source moving at speed v straight toward the observer, f_obs = f c / (c − v); moving straight away, f_obs = f c / (c + v). In general only the component of the velocity along the line to the observer counts, f_obs = f c / (c − v cos θ), where θ belongs to the moment when the sound was sent. The shift is largest head-on, and sound sent as the source passes at right angles is not shifted. This is why a siren seems to drop in pitch as it goes by: the observed frequency changes smoothly from above f to below f as the direction to the observer swings round.',
        'The simulation draws each crest as a circle around the place where the source was when it sent that crest. It then works out when each crest reaches the listener. The pitch in the readout comes only from the time between two arrivals. You choose the speed of the source, the speed of sound, the number of crests per second and how far the listener stands beside the road. When v is larger than c, the source outruns its own sound. The circles then pile up along a cone, the Mach cone, whose half-angle obeys sin α = c/v. Outside the cone there is silence. A listener hears a boom when the cone sweeps past, and then sound that was sent on the way in and on the way out at the same time.',
        'The listener always hears crests that were sent a little earlier. When the source is beside a listener who stands away from the road, the sound arriving at that moment was still sent on the way in, so the pitch is still slightly too high. The model has no wind, no echo and no change in loudness, and the source keeps a constant speed. It covers only a moving source. For a listener who moves towards a source at rest the formula is a different one, f_obs = f (c + v_obs)/c.',
      ],
      id: [
        'Sumber bunyi memancarkan satu muka gelombang setiap T = 1/f sekon, dan tiap muka gelombang menyebar sebagai lingkaran dengan kelajuan bunyi c, berpusat di tempat sumber berada saat muka itu dipancarkan. Jika sumber diam, muka-muka gelombang sepusat dan berjarak sama, yaitu satu panjang gelombang λ = c/f. Jika sumber bergerak, tiap muka baru dipancarkan dari posisi baru: di depan sumber muka-muka gelombang terdesak rapat, dan di belakangnya teregang. Bunyi itu sendiri selalu merambat dengan kelajuan c di udara; hanya jaraknya yang berubah.',
        'Pengamat menghitung berapa muka gelombang yang tiba tiap sekon. Di depan sumber muka-muka lebih rapat, sehingga lebih banyak yang tiba tiap sekon dan nadanya lebih tinggi; di belakang, lebih sedikit yang tiba dan nadanya lebih rendah. Untuk sumber yang bergerak dengan kelajuan v lurus menuju pengamat, f_obs = f c / (c − v); lurus menjauh, f_obs = f c / (c + v). Secara umum hanya komponen kecepatan sepanjang garis ke pengamat yang berpengaruh, f_obs = f c / (c − v cos θ), dengan θ pada saat bunyi itu dikirim. Pergeseran terbesar saat berhadapan langsung, dan bunyi yang dikirim ketika sumber melintas tegak lurus tidak bergeser. Itulah sebabnya sirene terdengar menurun nadanya saat melintas: frekuensi yang terdengar berubah mulus dari di atas f menjadi di bawah f ketika arah ke pengamat berputar.',
        'Simulasi menggambar setiap puncak sebagai lingkaran di sekitar tempat sumber saat mengirim puncak itu. Lalu simulasi menghitung kapan setiap puncak sampai di pendengar. Frekuensi pada bacaan hanya berasal dari selang waktu antara dua kedatangan. Kamu memilih kelajuan sumber, kelajuan bunyi, jumlah puncak per detik, dan jarak pendengar dari jalan. Jika v lebih besar daripada c, sumber mendahului bunyinya sendiri. Lingkaran-lingkaran lalu menumpuk sepanjang kerucut, yaitu kerucut Mach, dengan setengah sudut yang memenuhi sin α = c/v. Di luar kerucut tidak terdengar apa-apa. Pendengar mendengar dentuman saat kerucut menyapu lewat, lalu bunyi yang dikirim saat mendekat dan saat menjauh terdengar bersamaan.',
        'Pendengar selalu mendengar puncak yang dikirim sedikit lebih awal. Saat sumber berada tepat di samping pendengar yang berdiri jauh dari jalan, bunyi yang tiba pada saat itu masih dikirim ketika sumber mendekat, sehingga frekuensinya masih sedikit terlalu tinggi. Model ini tidak memasukkan angin, gema, dan perubahan kenyaringan, dan kelajuan sumber tetap. Model hanya mencakup sumber yang bergerak. Untuk pendengar yang bergerak menuju sumber diam, rumusnya berbeda, f_obs = f (c + v_obs)/c.',
      ],
    },
    figure: {
      caption: {
        en: 'Each wavefront is centred where the source was when it was emitted. Because the source has moved on, the fronts bunch up ahead (shorter wavelength, higher pitch) and spread out behind (longer wavelength, lower pitch). Here v = c/2.',
        id: 'Setiap muka gelombang berpusat di tempat sumber berada saat muka itu dipancarkan. Karena sumber terus bergerak, muka-muka merapat di depan (panjang gelombang lebih pendek, nada lebih tinggi) dan merenggang di belakang (panjang gelombang lebih panjang, nada lebih rendah). Di sini v = c/2.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Wavefronts from a moving sound source', 'Muka gelombang dari sumber bunyi yang bergerak')}">
  <style>text{font:12px system-ui,sans-serif;fill:currentColor}.m{fill:none;stroke:currentColor;stroke-width:1.2;opacity:.45}.w{fill:none;stroke:#3b82f6;stroke-width:1.6}</style>
  <circle cx="140" cy="120" r="120" class="w"/>
  <circle cx="160" cy="120" r="80" class="w"/>
  <circle cx="180" cy="120" r="40" class="w"/>
  <circle cx="140" cy="120" r="2.5" fill="currentColor" opacity=".7"/>
  <circle cx="160" cy="120" r="2.5" fill="currentColor" opacity=".7"/>
  <circle cx="180" cy="120" r="2.5" fill="currentColor" opacity=".7"/>
  <circle cx="200" cy="120" r="8" fill="#ef4444"/>
  <line x1="208" y1="120" x2="236" y2="120" stroke="#ef4444" stroke-width="2.2" marker-end="url(#a)"/>
  <text x="212" y="112" fill="#ef4444">v</text>
  <line x1="220" y1="150" x2="240" y2="150" class="m" marker-start="url(#b)" marker-end="url(#b)"/>
  <text x="224" y="166" fill="#f59e0b">${L('short λ', 'λ pendek')}</text>
  <line x1="20" y1="150" x2="80" y2="150" class="m" marker-start="url(#b)" marker-end="url(#b)"/>
  <text x="24" y="166" fill="#8b5cf6">${L('long λ', 'λ panjang')}</text>
  <circle cx="300" cy="120" r="9" fill="#10b981"/>
  <text x="276" y="100" fill="#10b981">${L('higher pitch', 'nada tinggi')}</text>
  <text x="300" y="140" fill="#10b981">f c/(c − v)</text>
  <text x="26" y="40" fill="#8b5cf6">${L('behind: lower pitch', 'belakang: nada rendah')}</text>
  <text x="26" y="56" fill="#8b5cf6">f c/(c + v)</text>
  <text x="24" y="228">${L('sound always travels at c; only the spacing changes', 'bunyi selalu merambat dengan c; hanya jaraknya berubah')}</text>
  <text x="120" y="210">${L('dots: where each front was emitted', 'titik: tempat tiap muka dipancarkan')}</text>
  <defs>
    <marker id="a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker>
    <marker id="b" markerWidth="6" markerHeight="6" refX="3" refY="3"><circle cx="3" cy="3" r="2" fill="currentColor"/></marker>
  </defs>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'A moving source emits each wavefront from a new place, so fronts bunch up ahead of it and spread out behind.',
        'The observed frequency is f_obs = f c / (c − v) for a source approaching head-on and f c / (c + v) for one receding.',
        'Only the velocity component along the line to the observer matters; sound sent at the moment of closest approach arrives with no shift.',
        'The speed of sound in the air is unchanged; only the wavelength and the observed frequency change.',
        'When the source is faster than sound the fronts pile up into a Mach cone with sin α = c/v, heard as a sonic boom.',
      ],
      id: [
        'Sumber yang bergerak memancarkan tiap muka gelombang dari tempat baru, sehingga muka-muka merapat di depannya dan merenggang di belakangnya.',
        'Frekuensi yang terdengar adalah f_obs = f c / (c − v) untuk sumber yang mendekat lurus dan f c / (c + v) untuk yang menjauh.',
        'Hanya komponen kecepatan sepanjang garis ke pengamat yang berpengaruh; bunyi yang dikirim pada saat jarak terdekat tiba tanpa pergeseran.',
        'Kelajuan bunyi di udara tidak berubah; yang berubah hanya panjang gelombang dan frekuensi yang terdengar.',
        'Ketika sumber lebih cepat daripada bunyi, muka-muka gelombang menumpuk menjadi kerucut Mach dengan sin α = c/v, yang terdengar sebagai dentuman sonik.',
      ],
    },
    vocabulary: {
      en: [
        ['Wavefront', 'The set of points reached by one emitted pulse at the same moment; a circle (sphere in 3D) around the emission point.'],
        ['Frequency (f)', 'The number of wavefronts emitted or received per second, heard as pitch.'],
        ['Wavelength (λ)', 'The distance between neighbouring wavefronts, equal to c/f for a stationary source.'],
        ['Doppler shift', 'The difference between the observed frequency and the source frequency caused by relative motion.'],
        ['Speed of sound (c)', 'How fast a wavefront travels through the medium, about 343 m/s in air at 20 °C; it does not depend on the source\'s motion.'],
        ['Mach number', 'The ratio v/c of the source speed to the speed of sound; above 1 is supersonic.'],
        ['Mach cone', 'The V-shaped shock front formed by overlapping wavefronts from a supersonic source, with half-angle α where sin α = c/v.'],
        ['Redshift and blueshift', 'The Doppler effect for light: frequencies drop (redden) from receding sources and rise (bluen) from approaching ones.'],
      ],
      id: [
        ['Muka gelombang', 'Himpunan titik yang dicapai satu denyut yang dipancarkan pada saat yang sama; lingkaran (bola dalam 3D) di sekitar titik pancar.'],
        ['Frekuensi (f)', 'Jumlah muka gelombang yang dipancarkan atau diterima per sekon, terdengar sebagai tinggi nada.'],
        ['Panjang gelombang (λ)', 'Jarak antara dua muka gelombang berurutan, sama dengan c/f untuk sumber diam.'],
        ['Pergeseran Doppler', 'Selisih antara frekuensi yang terdengar dan frekuensi sumber akibat gerak relatif.'],
        ['Kelajuan bunyi (c)', 'Seberapa cepat muka gelombang merambat di medium, sekitar 343 m/s di udara pada 20 °C; tidak bergantung pada gerak sumber.'],
        ['Bilangan Mach', 'Rasio v/c antara kelajuan sumber dan kelajuan bunyi; di atas 1 disebut supersonik.'],
        ['Kerucut Mach', 'Muka kejut berbentuk V yang terbentuk dari tumpang tindih muka gelombang sumber supersonik, dengan setengah sudut α yang memenuhi sin α = c/v.'],
        ['Pergeseran merah dan biru', 'Efek Doppler untuk cahaya: frekuensi turun (memerah) dari sumber yang menjauh dan naik (membiru) dari sumber yang mendekat.'],
      ],
    },
    misconceptions: {
      en: [
        ['The siren itself changes pitch as the ambulance passes.', 'The source emits the same frequency the whole time; the driver hears no change. What changes is the spacing of the wavefronts reaching you, because the source moved between emitting them.'],
        ['The pitch keeps rising as the source gets closer.', 'For a source moving straight toward you at constant speed, the pitch is constant (and higher than f). It is loudness that rises. The pitch only slides downward as the source passes and the direction to you swings round.'],
        ['The Doppler effect makes the sound travel faster or slower.', 'The speed of sound is set by the air, not by the source. Every wavefront moves at c; the motion of the source only changes where each front starts and therefore how far apart they are.'],
        ['A sonic boom happens once, at the moment the aircraft breaks the sound barrier.', 'A supersonic aircraft drags its Mach cone along continuously. Each listener on the ground hears a boom when the cone sweeps over them, so the boom is heard along the whole flight path.'],
      ],
      id: [
        ['Sirene itu sendiri berubah nadanya saat ambulans melintas.', 'Sumber memancarkan frekuensi yang sama sepanjang waktu; pengemudi tidak mendengar perubahan. Yang berubah adalah jarak muka-muka gelombang yang mencapai kamu, karena sumber telah bergerak di antara pemancarannya.'],
        ['Nada terus naik saat sumber semakin dekat.', 'Untuk sumber yang bergerak lurus menuju kamu dengan kelajuan tetap, nadanya tetap (dan lebih tinggi dari f). Yang naik adalah kenyaringannya. Nada baru meluncur turun saat sumber melintas dan arah ke kamu berputar.'],
        ['Efek Doppler membuat bunyi merambat lebih cepat atau lebih lambat.', 'Kelajuan bunyi ditentukan oleh udara, bukan oleh sumber. Setiap muka gelombang bergerak dengan c; gerak sumber hanya mengubah tempat tiap muka bermula dan karenanya seberapa jauh jaraknya satu sama lain.'],
        ['Dentuman sonik terjadi sekali, pada saat pesawat menembus batas kelajuan bunyi.', 'Pesawat supersonik menyeret kerucut Mach-nya terus-menerus. Setiap pendengar di tanah mendengar dentuman saat kerucut menyapu lewat di atasnya, sehingga dentuman terdengar di sepanjang jalur penerbangan.'],
      ],
    },
    realWorld: {
      en: [
        'Police speed radar and weather radar measure the Doppler shift of reflected radio waves to find how fast cars or raindrops are moving.',
        'Medical ultrasound uses the Doppler shift from moving blood cells to display blood flow in arteries and the heartbeat of a fetus.',
        'Astronomers measure redshifts in starlight to find how fast galaxies recede, the evidence that the universe is expanding, and detect planets from the tiny wobble of their stars.',
        'Bats and dolphins use Doppler shifts in their echoes to tell whether prey is moving toward or away from them.',
      ],
      id: [
        'Radar kecepatan polisi dan radar cuaca mengukur pergeseran Doppler gelombang radio yang dipantulkan untuk mengetahui seberapa cepat mobil atau tetes hujan bergerak.',
        'Ultrasonografi medis memakai pergeseran Doppler dari sel darah yang bergerak untuk menampilkan aliran darah di pembuluh dan detak jantung janin.',
        'Astronom mengukur pergeseran merah cahaya bintang untuk mengetahui seberapa cepat galaksi menjauh, bukti bahwa alam semesta mengembang, dan mendeteksi planet dari goyangan kecil bintangnya.',
        'Kelelawar dan lumba-lumba memakai pergeseran Doppler pada gema mereka untuk mengetahui apakah mangsa bergerak mendekat atau menjauh.',
      ],
    },
    questions: {
      en: [
        { q: 'A siren emits 1000 Hz and the ambulance moves at 50 m/s through still air (c = 343 m/s). What frequency do you hear as it approaches, and as it recedes?', a: 'Approaching: f_obs = 1000 × 343 / (343 − 50) = 1000 × 343/293 ≈ 1171 Hz. Receding: 1000 × 343 / (343 + 50) = 1000 × 343/393 ≈ 873 Hz. The drop as it passes is about 300 Hz, a clearly audible slide of about five semitones.' },
        { q: 'A source sends 1.5 crests per second and moves at half the speed of sound. What frequencies does a listener on its path hear on the way in and on the way out?', a: 'In: 1.5 × c / (c − c/2) = 1.5 × 2 = 3.0 Hz, double the emitted frequency. Out: 1.5 × c / (c + c/2) = 1.5 ÷ 1.5 = 1.0 Hz. Notice the shifts are not symmetric: +1.5 Hz approaching but only −0.5 Hz receding.' },
        { q: 'A listener stands beside the road. Why does the sound that was sent at the instant of closest approach arrive with exactly the source frequency, even though the source is moving fast?', a: 'At that moment the source\'s velocity is perpendicular to the line joining it to the observer, so the component toward the observer, v cos θ, is zero. The formula f c / (c − v cos θ) then gives f_obs = f. Fronts emitted at that instant are neither bunched nor stretched along that direction.' },
      ],
      id: [
        { q: 'Sebuah sirene memancarkan 1000 Hz dan ambulans bergerak 50 m/s di udara diam (c = 343 m/s). Berapa frekuensi yang kamu dengar saat mendekat, dan saat menjauh?', a: 'Mendekat: f_obs = 1000 × 343 / (343 − 50) = 1000 × 343/293 ≈ 1171 Hz. Menjauh: 1000 × 343 / (343 + 50) = 1000 × 343/393 ≈ 873 Hz. Penurunan saat melintas sekitar 300 Hz, luncuran sekitar lima setengah nada yang jelas terdengar.' },
        { q: 'Sebuah sumber mengirim 1,5 puncak per detik dan bergerak dengan setengah kelajuan bunyi. Frekuensi berapa yang didengar pendengar di lintasannya saat sumber mendekat dan saat menjauh?', a: 'Mendekat: 1,5 × c / (c − c/2) = 1,5 × 2 = 3,0 Hz, dua kali frekuensi pancaran. Menjauh: 1,5 × c / (c + c/2) = 1,5 ÷ 1,5 = 1,0 Hz. Perhatikan pergeserannya tidak simetris: +1,5 Hz saat mendekat tetapi hanya −0,5 Hz saat menjauh.' },
        { q: 'Seorang pendengar berdiri di samping jalan. Mengapa bunyi yang dikirim pada saat jarak terdekat tiba dengan tepat frekuensi sumber, padahal sumber bergerak cepat?', a: 'Pada saat itu kecepatan sumber tegak lurus terhadap garis yang menghubungkannya dengan pengamat, sehingga komponen menuju pengamat, v cos θ, bernilai nol. Rumus f c / (c − v cos θ) lalu memberi f_obs = f. Muka gelombang yang dipancarkan saat itu tidak merapat maupun merenggang sepanjang arah tersebut.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Use 340 m/s for sound, 2 Hz and a listener at 0 m. Set the source to 255 m/s and play to the end. What does the listener hear on the way in?', options: [
          { text: '1.14 Hz', why: 'That is what is heard on the way out.' },
          { text: '3.50 Hz', why: 'Adding 75% is not enough. The crests are squeezed to a quarter of their spacing, so four times as many arrive.' },
          { text: '8.00 Hz', why: 'Yes. In front of the source the crests are a quarter as far apart, so four times as many arrive per second.', right: true },
        ] },
        { q: 'An ambulance drives straight towards you at a constant speed. What happens to the pitch while it is coming closer?', options: [
          { text: 'It rises more and more.', why: 'The sound gets louder, which is easy to confuse with higher. The crests keep the same spacing.' },
          { text: 'It stays the same, higher than the siren itself.', why: 'Yes. The spacing in front depends only on the speed, not on the distance.', right: true },
          { text: 'It stays the same as the driver hears.', why: 'The driver moves along with the siren. For you the crests are closer together.' },
        ] },
        { q: 'A jet flies over you faster than sound. When do you first hear it?', options: [
          { text: 'Long before it is overhead, as a very high tone.', why: 'Its sound cannot get ahead of it, so you hear nothing yet.' },
          { text: 'Only at the moment when it passes the speed of sound.', why: 'The boom travels along with the jet for as long as it flies faster than sound.' },
          { text: 'After it has passed overhead, when the cone of sound reaches you.', why: 'Yes. The crests pile up on a cone behind the jet, and that cone gives the boom.', right: true },
        ] },
      ],
      id: [
        { q: 'Gunakan kelajuan bunyi 340 m/s, 2 Hz, dan pendengar pada 0 m. Atur sumber 255 m/s dan putar sampai selesai. Berapa yang didengar saat sumber mendekat?', options: [
          { text: '1,14 Hz', why: 'Itu yang didengar saat sumber menjauh.' },
          { text: '3,50 Hz', why: 'Menambah 75% belum cukup. Jarak antarpuncak menyusut menjadi seperempat, jadi yang tiba empat kali lebih banyak.' },
          { text: '8,00 Hz', why: 'Benar. Di depan sumber jarak antarpuncak tinggal seperempat, jadi yang tiba per detik empat kali lebih banyak.', right: true },
        ] },
        { q: 'Ambulans melaju lurus ke arahmu dengan kelajuan tetap. Apa yang terjadi pada nadanya selama ambulans mendekat?', options: [
          { text: 'Makin lama makin tinggi.', why: 'Bunyinya makin keras, dan itu mudah tertukar dengan makin tinggi. Jarak antarpuncak tetap sama.' },
          { text: 'Tetap sama, lebih tinggi daripada nada sirenenya.', why: 'Benar. Jarak antarpuncak di depan hanya bergantung pada kelajuan, bukan pada jarak ambulans.', right: true },
          { text: 'Tetap sama dengan yang didengar pengemudi.', why: 'Pengemudi bergerak bersama sirene. Bagimu puncaknya lebih rapat.' },
        ] },
        { q: 'Pesawat jet terbang di atasmu lebih cepat daripada bunyi. Kapan kamu pertama kali mendengarnya?', options: [
          { text: 'Jauh sebelum pesawat tepat di atasmu, sebagai nada sangat tinggi.', why: 'Bunyinya tidak bisa mendahului pesawat, jadi kamu belum mendengar apa-apa.' },
          { text: 'Hanya pada saat pesawat melewati kelajuan bunyi.', why: 'Dentuman ikut bergerak bersama pesawat selama pesawat terbang lebih cepat daripada bunyi.' },
          { text: 'Setelah pesawat lewat, saat kerucut bunyinya sampai kepadamu.', why: 'Benar. Puncak-puncak menumpuk pada kerucut di belakang pesawat, dan kerucut itu menghasilkan dentuman.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils explain a change of pitch from the spacing of crests, not from loudness.',
        time: '30 minutes',
        before: 'Let pupils imitate a passing siren with their voices. Then ask: does the pitch rise while the siren comes closer? Keep the answers for later. For grade 9 the pictures and the table are enough, without the formula.',
        during: 'Ask pupils to pause and point at the circles that have not reached the listener yet. Those are the sounds of the next seconds.',
        after: 'Use the row at 170 m/s. In half a second a crest travels 170 m and the source 85 m, so the crests are 85 m apart in front and 255 m behind. Dividing 340 m/s by these gives the two frequencies.',
        answers: [
          'At 50, 100, 170 and 255 m/s the listener hears 2.34, 2.83, 4.00 and 8.00 Hz on the way in, and 1.74, 1.55, 1.33 and 1.14 Hz on the way out. The rise is always larger than the fall.',
          'At 0 m/s the source never passes. The listener hears 2.00 Hz and the last column stays empty.',
          'At 400 m/s nothing is heard before the source passes, so that column is empty. On the way out it is 0.92 Hz.',
          'Try this 1: beside the road the pitch slides down, because the direction to the source changes little by little.',
          'Try this 2: every circle lies behind the source, inside the cone.',
          'Try this 3: higher. At 220 m/s the source reaches 77% of the speed of sound and the pitch on the way in is 8.80 Hz instead of 4.00 Hz.',
        ],
        listen: '“It gets higher because it gets closer.” Ask whether the distance between two circles in front of the source changes.',
        oneDevice: 'One pupil taps the table each time a circle reaches the listener on the screen. The class hears the taps become slower after the source has passed.',
      },
      id: {
        goal: 'Siswa menjelaskan perubahan nada dari jarak antarpuncak, bukan dari kenyaringan.',
        time: '30 menit',
        before: 'Minta siswa menirukan bunyi sirene yang lewat. Lalu tanyakan: apakah nadanya naik selama sirene mendekat? Simpan jawabannya untuk nanti. Untuk kelas 9, gambar dan tabel sudah cukup tanpa rumus.',
        during: 'Minta siswa menjeda lalu menunjuk lingkaran yang belum sampai di pendengar. Itulah bunyi untuk beberapa detik berikutnya.',
        after: 'Gunakan baris 170 m/s. Dalam setengah detik puncak menempuh 170 m dan sumber 85 m, jadi jarak antarpuncak 85 m di depan dan 255 m di belakang. Membagi 340 m/s dengan jarak itu memberi kedua frekuensi.',
        answers: [
          'Pada 50, 100, 170, dan 255 m/s pendengar mendengar 2,34; 2,83; 4,00; dan 8,00 Hz saat mendekat, serta 1,74; 1,55; 1,33; dan 1,14 Hz saat menjauh. Kenaikannya selalu lebih besar daripada penurunannya.',
          'Pada 0 m/s sumber tidak pernah lewat. Pendengar mendengar 2,00 Hz dan kolom terakhir kosong.',
          'Pada 400 m/s tidak ada yang terdengar sebelum sumber lewat, jadi kolom itu kosong. Saat menjauh nilainya 0,92 Hz.',
          'Coba ini 1: di samping jalan nadanya turun perlahan, karena arah ke sumber berubah sedikit demi sedikit.',
          'Coba ini 2: semua lingkaran berada di belakang sumber, di dalam kerucut.',
          'Coba ini 3: lebih tinggi. Pada 220 m/s sumber mencapai 77% kelajuan bunyi dan frekuensi saat mendekat menjadi 8,80 Hz, bukan 4,00 Hz.',
        ],
        listen: '“Nadanya makin tinggi karena makin dekat.” Tanyakan apakah jarak antara dua lingkaran di depan sumber berubah.',
        oneDevice: 'Satu siswa mengetuk meja setiap kali lingkaran sampai di pendengar pada layar. Kelas mendengar ketukan melambat setelah sumber lewat.',
      },
    },
  },
};
