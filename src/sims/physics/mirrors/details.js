// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Find a real image with a screen and measure its distance and height.',
      'Test the mirror equation 1/d_o + 1/d_i = 1/f with your own measurements.',
      'Tell a real image from a virtual one, and say which mirrors and object places give each.',
    ],
    id: [
      'Menemukan bayangan nyata dengan layar serta mengukur jarak dan tingginya.',
      'Menguji persamaan cermin 1/d_o + 1/d_i = 1/f dengan hasil ukurmu sendiri.',
      'Membedakan bayangan nyata dan maya, serta menyebutkan cermin dan letak benda yang menghasilkan masing-masing.',
    ],
  },
  tryThis: {
    en: [
      'Use a concave mirror of 100 cm. Find a place for the object where the sharp image on the screen is exactly as tall as the object.',
      'Use the concave mirror of 80 cm and move the object from 90 to 80 and then to 75 cm. What happens to the reflected rays?',
      'Use a convex mirror. Can you find any object distance for which the image in the mirror is taller than the object?',
    ],
    id: [
      'Gunakan cermin cekung 100 cm. Cari letak benda yang membuat bayangan tajam di layar persis setinggi bendanya.',
      'Gunakan cermin cekung 80 cm dan geser benda dari 90 ke 80, lalu ke 75 cm. Apa yang terjadi pada sinar pantulnya?',
      'Gunakan cermin cembung. Bisakah kamu menemukan jarak benda yang membuat bayangan di cermin lebih tinggi daripada bendanya?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'A curved mirror obeys the same law as a flat one, the angle of reflection equals the angle of incidence, but because the surface curves, rays that arrive parallel to the principal axis are all sent through (or appear to come from) one point, the focal point F. For a spherical mirror F lies halfway between the mirror and its centre of curvature C, so the focal length is f = R/2. A concave mirror curves towards the light and converges rays to a real focus in front of it; a convex mirror bulges towards the light and spreads rays out as if they came from a focus behind it.',
        'The simulation draws three rays from the tip of the object. The first travels parallel to the axis and reflects through F. The second heads for F and reflects parallel to the axis. The third meets the middle of the mirror and leaves at the same angle on the other side of the axis. Where the reflected rays cross, light from the tip really comes together, so a screen placed there shows a sharp, real image. If the reflected rays spread out, your eye traces them back to a crossing point behind the mirror. That is a virtual image, which can be seen but not caught on a screen. The sim draws those traced lines dashed.',
        'All of this is captured by the mirror equation 1/d_o + 1/d_i = 1/f. Count f as positive for a concave mirror and negative for a convex one. Count d_i as positive for a real image in front of the mirror and negative for a virtual image behind it. The magnification m = −d_i/d_o gives the image height divided by the object height. A negative m means that the image is upside down, and |m| greater than 1 means that it is enlarged.',
        'A concave mirror gives a different image for each part of the axis. Beyond C the image is real, upside down and smaller. At C it is the same size. Between C and F it is real, upside down and enlarged. At F the reflected rays are parallel and there is no image at any distance. Closer than F the image is virtual, upright and enlarged, which is how a shaving mirror works. The sim treats rays as if they all turned at one flat line, which is accurate only close to the axis. A real spherical mirror blurs rays that hit it far from the axis. A screen in front of a real mirror also blocks part of the light; the sim leaves that out.',
      ],
      id: [
        'Cermin lengkung mengikuti hukum yang sama dengan cermin datar, sudut pantul sama dengan sudut datang, tetapi karena permukaannya melengkung, sinar-sinar yang datang sejajar sumbu utama semuanya diarahkan melewati (atau tampak berasal dari) satu titik, yaitu titik fokus F. Pada cermin sferis, F terletak di tengah antara cermin dan pusat kelengkungannya C, sehingga jarak fokus f = R/2. Cermin cekung melengkung ke arah cahaya dan mengumpulkan sinar ke fokus nyata di depannya; cermin cembung menonjol ke arah cahaya dan menyebarkan sinar seolah-olah berasal dari fokus di belakangnya.',
        'Simulasi menggambar tiga sinar dari ujung benda. Sinar pertama merambat sejajar sumbu dan dipantulkan melalui F. Sinar kedua menuju F dan dipantulkan sejajar sumbu. Sinar ketiga mengenai bagian tengah cermin dan pergi dengan sudut yang sama di sisi lain sumbu. Di tempat sinar-sinar pantul berpotongan, cahaya dari ujung benda benar-benar berkumpul, sehingga layar yang diletakkan di sana menampilkan bayangan nyata yang tajam. Jika sinar pantul menyebar, mata menelusurinya kembali ke titik potong di belakang cermin. Itulah bayangan maya, yang dapat dilihat tetapi tidak dapat ditangkap layar. Simulasi menggambar garis telusur itu putus-putus.',
        'Semua ini terangkum dalam persamaan cermin 1/d_o + 1/d_i = 1/f. Nilai f positif untuk cermin cekung dan negatif untuk cermin cembung. Nilai d_i positif untuk bayangan nyata di depan cermin dan negatif untuk bayangan maya di belakangnya. Perbesaran m = −d_i/d_o adalah tinggi bayangan dibagi tinggi benda. Nilai m negatif berarti bayangan terbalik, dan |m| lebih dari 1 berarti bayangan diperbesar.',
        'Cermin cekung memberi bayangan yang berbeda untuk tiap bagian sumbu. Di luar C bayangan nyata, terbalik, dan lebih kecil. Di C bayangan sama besar. Di antara C dan F bayangan nyata, terbalik, dan diperbesar. Di F sinar pantul sejajar dan tidak ada bayangan pada jarak berapa pun. Lebih dekat daripada F bayangan maya, tegak, dan diperbesar, seperti pada cermin cukur. Simulasi menganggap semua sinar berbelok di satu garis lurus, dan itu hanya tepat di dekat sumbu. Cermin sferis sungguhan mengaburkan sinar yang mengenainya jauh dari sumbu. Layar di depan cermin sungguhan juga menghalangi sebagian cahaya; simulasi mengabaikannya.',
      ],
    },
    figure: {
      caption: {
        en: 'Concave mirror with the object beyond C. The ray parallel to the axis reflects through F; the ray through F reflects parallel. They cross below the axis in front of the mirror, giving a real, inverted, smaller image. Here 1/d_o + 1/d_i = 1/f with f = R/2.',
        id: 'Cermin cekung dengan objek di luar C. Sinar sejajar sumbu dipantulkan melalui F; sinar melalui F dipantulkan sejajar. Keduanya berpotongan di bawah sumbu di depan cermin, menghasilkan bayangan nyata, terbalik dan lebih kecil. Di sini 1/d_o + 1/d_i = 1/f dengan f = R/2.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Ray diagram for a concave mirror', 'Diagram sinar cermin cekung')}">
  <style>text{font:11px system-ui,sans-serif;fill:currentColor}.s{font-size:10px}.m{fill:none;stroke:currentColor;stroke-width:1.3}.r{stroke-width:1.8;fill:none}.v{stroke-width:2.4;fill:none}</style>
  <defs>
    <marker id="ob" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7 z" fill="#3b82f6"/></marker>
    <marker id="im" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7 z" fill="#10b981"/></marker>
  </defs>
  <line x1="20" y1="120" x2="345" y2="120" class="m" opacity=".5"/>
  <path d="M286.6 70 A100 100 0 0 1 286.6 170" class="m" stroke-width="3.5"/>
  <path d="M292 76 L302 82 M296 90 L306 96 M299 104 L309 110 M300 118 L310 124 M299 132 L309 138 M296 146 L306 152 M292 160 L302 166" class="m" opacity=".5"/>
  <circle cx="250" cy="120" r="3" fill="#f59e0b"/><text x="246" y="136" fill="#f59e0b">F</text>
  <circle cx="200" cy="120" r="3" fill="#f59e0b"/><text x="196" y="136" fill="#f59e0b">C</text>
  <line x1="160" y1="120" x2="160" y2="84" class="v" stroke="#3b82f6" marker-end="url(#ob)"/>
  <text x="132" y="72" fill="#3b82f6" class="s">${L('object', 'objek')}</text>
  <line x1="160" y1="80" x2="300" y2="80" class="r" stroke="#f59e0b"/>
  <line x1="300" y1="80" x2="200" y2="160" class="r" stroke="#f59e0b"/>
  <line x1="160" y1="80" x2="300" y2="142.2" class="r" stroke="#8b5cf6"/>
  <line x1="300" y1="142.2" x2="190" y2="142.2" class="r" stroke="#8b5cf6"/>
  <line x1="222.2" y1="120" x2="222.2" y2="138" class="v" stroke="#10b981" marker-end="url(#im)"/>
  <text x="206" y="178" fill="#10b981" class="s">${L('real image', 'bayangan nyata')}</text>
  <text x="206" y="190" fill="#10b981" class="s">${L('inverted, smaller', 'terbalik, lebih kecil')}</text>
  <text x="300" y="60" class="s">${L('mirror', 'cermin')}</text>
  <text x="20" y="26" class="s" fill="#f59e0b">${L('parallel ray reflects through F', 'sinar sejajar dipantulkan lewat F')}</text>
  <text x="20" y="40" class="s" fill="#8b5cf6">${L('ray through F reflects parallel', 'sinar lewat F dipantulkan sejajar')}</text>
  <path d="M160 206 L160 212 L300 212 L300 206" class="m" opacity=".6"/>
  <text x="222" y="226" text-anchor="middle" class="s">d_o</text>
  <path d="M222.2 196 L222.2 202 L300 202 L300 196" class="m" opacity=".6"/>
  <text x="268" y="194" text-anchor="middle" class="s">d_i</text>
  <text x="20" y="226" class="s">1/d_o + 1/d_i = 1/f</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Rays parallel to the axis reflect through the focal point F, which sits halfway to the centre of curvature: f = R/2.',
        'The mirror equation 1/d_o + 1/d_i = 1/f locates the image; f is positive for concave and negative for convex mirrors.',
        'A positive d_i means a real image in front of the mirror that can be projected; a negative d_i means a virtual image behind it.',
        'Magnification m = −d_i/d_o: negative means inverted, and |m| above 1 means enlarged.',
        'A concave mirror can form real or virtual images depending on where the object is; a convex mirror always forms a virtual, upright, smaller image.',
      ],
      id: [
        'Sinar yang sejajar sumbu dipantulkan melalui titik fokus F, yang terletak di tengah jarak ke pusat kelengkungan: f = R/2.',
        'Persamaan cermin 1/d_o + 1/d_i = 1/f menentukan letak bayangan; f positif untuk cermin cekung dan negatif untuk cermin cembung.',
        'd_i positif berarti bayangan nyata di depan cermin yang dapat ditangkap layar; d_i negatif berarti bayangan maya di belakang cermin.',
        'Perbesaran m = −d_i/d_o: negatif berarti terbalik, dan |m| lebih dari 1 berarti diperbesar.',
        'Cermin cekung dapat membentuk bayangan nyata atau maya bergantung pada letak objek; cermin cembung selalu membentuk bayangan maya, tegak dan lebih kecil.',
      ],
    },
    vocabulary: {
      en: [
        ['Principal axis', 'The straight line through the centre of the mirror and its centre of curvature; distances are measured along it.'],
        ['Focal point (F)', 'The point where rays parallel to the axis meet after reflection from a concave mirror, or appear to come from with a convex mirror.'],
        ['Focal length (f)', 'The distance from the mirror to F, equal to half the radius of curvature. Positive for concave, negative for convex.'],
        ['Centre of curvature (C)', 'The centre of the sphere the mirror is a part of; an object placed here forms a same-size inverted image.'],
        ['Real image', 'An image formed where reflected rays actually cross, in front of the mirror. It can be caught on a screen.'],
        ['Virtual image', 'An image where reflected rays only appear to come from, behind the mirror. It can be seen but not projected.'],
        ['Magnification (m)', 'Image height divided by object height, m = −d_i/d_o. The sign tells you whether the image is upright or inverted.'],
      ],
      id: [
        ['Sumbu utama', 'Garis lurus melalui pusat cermin dan pusat kelengkungannya; jarak-jarak diukur sepanjang garis ini.'],
        ['Titik fokus (F)', 'Titik tempat sinar-sinar sejajar sumbu bertemu setelah dipantulkan cermin cekung, atau tampak berasal pada cermin cembung.'],
        ['Jarak fokus (f)', 'Jarak dari cermin ke F, sama dengan setengah jari-jari kelengkungan. Positif untuk cekung, negatif untuk cembung.'],
        ['Pusat kelengkungan (C)', 'Pusat bola yang menjadi asal lengkungan cermin; objek yang diletakkan di sini membentuk bayangan terbalik sama besar.'],
        ['Bayangan nyata', 'Bayangan yang terbentuk di tempat sinar pantul benar-benar berpotongan, di depan cermin. Dapat ditangkap layar.'],
        ['Bayangan maya', 'Bayangan di tempat sinar pantul hanya tampak berasal, di belakang cermin. Dapat dilihat tetapi tidak dapat diproyeksikan.'],
        ['Perbesaran (m)', 'Tinggi bayangan dibagi tinggi objek, m = −d_i/d_o. Tandanya menunjukkan bayangan tegak atau terbalik.'],
      ],
    },
    misconceptions: {
      en: [
        ['A virtual image is not really there, so it cannot be seen.', 'It can be seen perfectly well; what you see in a bathroom mirror is a virtual image. "Virtual" only means the rays do not actually pass through the image, so it cannot be caught on a screen.'],
        ['The image forms on the surface of the mirror.', 'The image forms where the reflected rays cross, which may be well in front of the mirror or apparently behind it. In the sim you have to move the screen to catch it, while the mirror stays put.'],
        ['A concave mirror always magnifies.', 'Only when the object is closer than C. With the object far beyond C the real image is smaller than the object, which is why concave mirrors are also used in telescopes.'],
        ['Rays really reflect from the vertical line drawn through the mirror.', 'That is a textbook simplification used in this sim. Real rays reflect from the curved surface, and for rays far from the axis that produces blurring called spherical aberration.'],
      ],
      id: [
        ['Bayangan maya tidak benar-benar ada, jadi tidak bisa dilihat.', 'Bayangan maya bisa dilihat dengan jelas; yang kamu lihat di cermin kamar mandi adalah bayangan maya. "Maya" hanya berarti sinar tidak benar-benar melewati bayangan itu, sehingga tidak bisa ditangkap layar.'],
        ['Bayangan terbentuk di permukaan cermin.', 'Bayangan terbentuk di tempat sinar pantul berpotongan, yang bisa jauh di depan cermin atau tampak di belakangnya. Di simulasi kamu harus menggeser layar untuk menangkapnya, sementara cermin tetap di tempat.'],
        ['Cermin cekung selalu memperbesar.', 'Hanya jika objek lebih dekat daripada C. Jika objek jauh di luar C, bayangan nyatanya lebih kecil daripada objek, dan karena itulah cermin cekung juga dipakai pada teleskop.'],
        ['Sinar sungguh-sungguh dipantulkan oleh garis tegak yang digambar melalui cermin.', 'Itu penyederhanaan buku teks yang dipakai simulasi ini. Sinar sungguhan dipantulkan oleh permukaan lengkung, dan untuk sinar yang jauh dari sumbu hal itu menimbulkan kekaburan yang disebut aberasi sferis.'],
      ],
    },
    realWorld: {
      en: [
        'Shaving and makeup mirrors are concave; held closer than their focal length they give an upright, enlarged virtual image of your face.',
        'Car side mirrors and shop security mirrors are convex: they always show an upright, smaller image, giving a wide field of view at the cost of making objects look farther away.',
        'Reflecting telescopes use a large concave mirror to bring light from distant stars to a real focus, where a camera or eyepiece sits.',
        'Torches, car headlights and solar cookers use concave reflectors in reverse: a source at F sends out a parallel beam, or parallel sunlight is concentrated at F.',
      ],
      id: [
        'Cermin cukur dan cermin rias bersifat cekung; jika wajah berada lebih dekat daripada jarak fokusnya, cermin memberikan bayangan maya yang tegak dan diperbesar.',
        'Kaca spion mobil dan cermin pengawas di toko bersifat cembung: selalu menampilkan bayangan tegak yang lebih kecil, sehingga medan pandang luas tetapi benda tampak lebih jauh.',
        'Teleskop pantul memakai cermin cekung besar untuk mengumpulkan cahaya bintang yang jauh ke fokus nyata, tempat kamera atau lensa okuler diletakkan.',
        'Senter, lampu depan mobil dan kompor tenaga surya memakai reflektor cekung secara terbalik: sumber di F memancarkan berkas sejajar, atau sinar matahari sejajar dipusatkan di F.',
      ],
    },
    questions: {
      en: [
        { q: 'A concave mirror has f = 80 cm and the object is at d_o = 200 cm. Where is the image, and what does it look like?', a: '1/d_i = 1/80 − 1/200 = 0.0125 − 0.005 = 0.0075, so d_i ≈ 133 px in front of the mirror: a real image. m = −133/200 ≈ −0.67, so it is inverted and about two-thirds the object\'s height.' },
        { q: 'With the same mirror (f = 80 cm) you drag the object in to d_o = 60 cm. Why can no screen catch the image now, and how big is it?', a: 'The object is inside F, so 1/d_i = 1/80 − 1/60 is negative: d_i = −240 cm, meaning the reflected rays diverge and only appear to meet 240 cm behind the mirror. m = −(−240)/60 = +4, so the image is upright and four times as tall. This is the makeup-mirror case.' },
        { q: 'Switch to a convex mirror with |f| = 80 cm and d_o = 200 cm. Predict d_i and m, then check them in the sim.', a: 'With f = −80 cm, 1/d_i = −1/80 − 1/200 = −0.0175, so d_i ≈ −57 cm: virtual, behind the mirror. m = −(−57)/200 ≈ +0.29, upright and much smaller. Every object position gives this kind of image for a convex mirror.' },
      ],
      id: [
        { q: 'Cermin cekung memiliki f = 80 cm dan objek berada pada d_o = 200 cm. Di mana bayangannya, dan bagaimana rupanya?', a: '1/d_i = 1/80 − 1/200 = 0,0125 − 0,005 = 0,0075, sehingga d_i ≈ 133 px di depan cermin: bayangan nyata. m = −133/200 ≈ −0,67, jadi bayangan terbalik dan tingginya sekitar dua pertiga objek.' },
        { q: 'Dengan cermin yang sama (f = 80 cm) kamu menyeret objek mendekat ke d_o = 60 cm. Mengapa sekarang tidak ada layar yang bisa menangkap bayangan, dan seberapa besar bayangannya?', a: 'Objek berada di dalam F, sehingga 1/d_i = 1/80 − 1/60 bernilai negatif: d_i = −240 cm, artinya sinar pantul menyebar dan hanya tampak bertemu 240 cm di belakang cermin. m = −(−240)/60 = +4, jadi bayangan tegak dan empat kali lebih tinggi. Inilah kasus cermin rias.' },
        { q: 'Ganti ke cermin cembung dengan |f| = 80 cm dan d_o = 200 cm. Prediksikan d_i dan m, lalu periksa di simulasi.', a: 'Dengan f = −80 cm, 1/d_i = −1/80 − 1/200 = −0,0175, sehingga d_i ≈ −57 cm: maya, di belakang cermin. m = −(−57)/200 ≈ +0,29, tegak dan jauh lebih kecil. Setiap posisi objek memberi bayangan seperti ini pada cermin cembung.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Use a concave mirror with a focal length of 100 cm and an object of 40 cm at 300 cm. Move the screen until the image is sharp. What do you find?', options: [
          { text: 'At 100 cm, a tiny image', why: 'Only light from very far away comes together at the focal point.' },
          { text: 'At 150 cm, an image of 20 cm', why: 'Yes. 1/300 + 1/150 = 1/100, and the image is half as far away and half as tall.', right: true },
          { text: 'At 300 cm, an image of 40 cm', why: 'That happens when the object is at twice the focal length, here 200 cm.' },
        ] },
        { q: 'A sharp image of a lamp stands on the screen. You cover the lower half of the mirror with paper. What do you see on the screen?', options: [
          { text: 'Only half of the lamp', why: 'Each point of the lamp sends light to the whole mirror, so the open half still makes an image of every point.' },
          { text: 'Nothing', why: 'The upper half still reflects light to the same place.' },
          { text: 'The whole lamp, but dimmer', why: 'Yes. Half of the light is missing for each point, but every point is still there.', right: true },
        ] },
        { q: 'In a shiny spoon you see yourself upright and small, at any distance. Which side are you looking at?', options: [
          { text: 'The back, which bulges towards you', why: 'Yes. A convex mirror always gives an upright, smaller, virtual image.', right: true },
          { text: 'The hollow side that holds the soup', why: 'From a normal distance the hollow side shows you upside down.' },
          { text: 'It could be either side', why: 'Far away the hollow side turns the image upside down, so the two sides can be told apart.' },
        ] },
      ],
      id: [
        { q: 'Gunakan cermin cekung dengan jarak fokus 100 cm dan benda setinggi 40 cm pada 300 cm. Geser layar sampai bayangannya tajam. Apa yang kamu temukan?', options: [
          { text: 'Pada 100 cm, bayangan sangat kecil', why: 'Hanya cahaya dari tempat yang sangat jauh yang berkumpul di titik fokus.' },
          { text: 'Pada 150 cm, bayangan 20 cm', why: 'Benar. 1/300 + 1/150 = 1/100, dan bayangan setengah kali lebih jauh serta setengah kali lebih tinggi.', right: true },
          { text: 'Pada 300 cm, bayangan 40 cm', why: 'Itu terjadi jika benda berada pada dua kali jarak fokus, di sini 200 cm.' },
        ] },
        { q: 'Bayangan tajam sebuah lampu tampak di layar. Kamu menutup separuh bawah cermin dengan kertas. Apa yang tampak di layar?', options: [
          { text: 'Hanya separuh lampu', why: 'Setiap titik lampu mengirim cahaya ke seluruh cermin, jadi bagian yang terbuka tetap membentuk bayangan setiap titik.' },
          { text: 'Tidak ada apa-apa', why: 'Separuh atas tetap memantulkan cahaya ke tempat yang sama.' },
          { text: 'Seluruh lampu, tetapi lebih redup', why: 'Benar. Separuh cahaya untuk setiap titik hilang, tetapi semua titik tetap ada.', right: true },
        ] },
        { q: 'Pada sendok mengilap kamu melihat dirimu tegak dan kecil, pada jarak berapa pun. Sisi mana yang kamu lihat?', options: [
          { text: 'Sisi belakang, yang cembung ke arahmu', why: 'Benar. Cermin cembung selalu memberi bayangan maya yang tegak dan lebih kecil.', right: true },
          { text: 'Sisi cekung tempat sup', why: 'Dari jarak biasa, sisi cekung memperlihatkan dirimu terbalik.' },
          { text: 'Bisa sisi mana saja', why: 'Dari jauh, sisi cekung membalik bayangan, jadi kedua sisi bisa dibedakan.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils find images with a screen, and discover from their own table that the reciprocals add up.',
        time: '35 minutes',
        before: 'Let pupils draw where they expect the image for a far object and for a near one. Keep the drawings.',
        during: 'Ask what the blurred spot tells you: is the screen too close or too far? At 60 cm let pupils move the screen over its whole range before they record.',
        after: 'Let pupils add 1/object distance and 1/screen distance for each real image. The sums agree. Then compare this number with 1/80.',
        answers: [
          'Objects at 240, 160, 120 and 100 cm give sharp images at 120, 160, 240 and 400 cm, with heights of 20, 40, 80 and 160 cm. The screen looks sharp within about 2% of these places.',
          'At 60 cm no screen helps. In the mirror the image is 240 cm behind it and 160 cm tall.',
          'The convex mirror gives 60 cm behind and 10 cm tall for 240 cm, and 34 cm behind and 23 cm tall for 60 cm.',
          'Try this 1: object and screen both at 200 cm.',
          'Try this 2: at 90 cm the rays meet 720 cm away, beyond the picture. At 80 cm they are parallel, and at 75 cm they spread out.',
          'Try this 3: no. The image is always smaller than the object.',
        ],
        listen: '“The image is at the focal point.” Ask where the screen stood when the object came closer.',
        oneDevice: 'One pupil moves the screen while the class says “closer” or “further”. A shiny spoon for each group lets everyone check both kinds of mirror.',
      },
      id: {
        goal: 'Siswa menemukan bayangan dengan layar, lalu melihat dari tabelnya sendiri bahwa kebalikan jaraknya dapat dijumlahkan.',
        time: '35 menit',
        before: 'Minta siswa menggambar letak bayangan yang mereka duga untuk benda jauh dan benda dekat. Simpan gambarnya.',
        during: 'Tanyakan apa arti bercak kabur: layarnya terlalu dekat atau terlalu jauh? Pada 60 cm, minta siswa menggeser layar ke semua tempat sebelum mencatat.',
        after: 'Minta siswa menjumlahkan 1/jarak benda dan 1/jarak layar untuk setiap bayangan nyata. Jumlahnya sama. Lalu bandingkan dengan 1/80.',
        answers: [
          'Benda pada 240, 160, 120, dan 100 cm memberi bayangan tajam pada 120, 160, 240, dan 400 cm, dengan tinggi 20, 40, 80, dan 160 cm. Layar tampak tajam dalam rentang sekitar 2% dari tempat itu.',
          'Pada 60 cm tidak ada layar yang membantu. Di cermin, bayangan tampak 240 cm di belakangnya dengan tinggi 160 cm.',
          'Cermin cembung memberi 60 cm di belakang dan tinggi 10 cm untuk 240 cm, serta 34 cm di belakang dan tinggi 23 cm untuk 60 cm.',
          'Coba ini 1: benda dan layar sama-sama pada 200 cm.',
          'Coba ini 2: pada 90 cm sinar bertemu sejauh 720 cm, di luar gambar. Pada 80 cm sinar sejajar, dan pada 75 cm menyebar.',
          'Coba ini 3: tidak. Bayangan selalu lebih kecil daripada benda.',
        ],
        listen: '“Bayangan ada di titik fokus.” Tanyakan di mana letak layar ketika benda didekatkan.',
        oneDevice: 'Satu siswa menggeser layar sementara kelas berkata “dekatkan” atau “jauhkan”. Sendok mengilap untuk tiap kelompok membuat semua siswa bisa memeriksa kedua jenis cermin.',
      },
    },
  },
};
