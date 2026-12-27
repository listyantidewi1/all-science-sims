export default {
  objectives: {
    "en": [
      "Infer a star’s distance from two opposite positions of Earth when proper motion is zero.",
      "Use a third observation to correct for steady drift."
    ],
    "id": [
      "Taksir jarak bintang dari dua posisi Bumi yang berseberangan saat gerak diri nol.",
      "Gunakan pengamatan ketiga untuk mengoreksi pergeseran tetap."
    ]
  },
  tryThis: {
    "en": [
      "Predict what doubling distance will do. Set motion to zero. At 10 and 20 pc compare months 0 and 6 on the ±110 mas scale.",
      "Find the distance to star X using its two extreme positions with no drift.",
      "Give X a motion of +20 mas/year. Record months 0, 6 and 12. How can the third reading help?"
    ],
    "id": [
      "Duga akibat melipatgandakan jarak. Atur gerak diri nol. Pada 10 dan 20 pc bandingkan bulan 0 dan 6 dengan skala ±110 mas.",
      "Cari jarak bintang X dari kedua posisi ekstremnya tanpa gerak diri.",
      "Atur gerak diri X menjadi +20 mas/tahun. Catat bulan 0, 6 dan 12. Bagaimana bacaan ketiga bisa membantumu?"
    ]
  },
  learn: {
    background: {
      "en": [
        "Hold your thumb up and alternate eyes. Your thumb seems to jump against the wall. Earth gives us two viewpoints 2 astronomical units (AU) apart after half a circular orbit.",
        "In this model month 0 starts at one extreme of the parallax signal. The other comes six months later. Without drift, halve the separation to get parallax p. If p is in milliarcseconds (mas), distance in parsecs is 1000/p. One arcsecond equals 1000 mas.",
        "Proper motion adds a steady drift here. Average the positions at months 0 and 12 to bring their shared parallax to the same drift level as month 6. This one-axis model ignores measurement noise and uses fixed background stars."
      ],
      "id": [
        "Acungkan ibu jari lalu tutup matamu bergantian. Ibu jari tampak berpindah terhadap dinding. Setelah setengah putaran pada orbit lingkaran, Bumi memberi kita dua titik pandang berjarak 2 satuan astronomi (AU).",
        "Dalam model ini bulan 0 dimulai pada salah satu ujung simpangan paralaks. Ujung lainnya tercapai enam bulan kemudian. Tanpa gerak diri, bagi dua selisih posisi untuk memperoleh paralaks p. Jika p dalam milidetik busur (mas), jarak dalam parsek adalah 1000/p. Satu detik busur sama dengan 1000 mas.",
        "Gerak diri di sini menambah pergeseran tetap tiap bulan. Rata-ratakan posisi bulan 0 dan 12 agar pengaruh gerak diri setara dengan bulan 6. Model satu sumbu ini mengabaikan galat pengukuran dan menganggap bintang latar tetap."
      ]
    },
    figure: {
      caption: {
        "en": "These two viewpoints are six months apart. The angle p spans half the total shift for this orientation. The angles are exaggerated.",
        "id": "Kedua titik pandang berselang enam bulan. Pada orientasi ini sudut p mencakup setengah pergeseran total. Gambar memperbesar sudut."
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Geometry of stellar parallax', 'Geometri paralaks bintang')}">
  <style>text{font:11px system-ui,sans-serif;fill:currentColor}.m{fill:none;stroke:currentColor;stroke-width:1.2;opacity:.45}.f{stroke-width:1.6;fill:none}.s{font-size:9.5px;opacity:.8}.r{text-anchor:end}</style>
  <circle cx="60" cy="120" r="40" class="m"/>
  <circle cx="60" cy="120" r="7" fill="#f59e0b"/>
  <text x="50" y="135" class="s">${L('Sun', 'Matahari')}</text>
  <circle cx="60" cy="80" r="5" fill="#3b82f6"/>
  <text x="68" y="74" fill="#3b82f6">${L('Earth, January', 'Bumi, Januari')}</text>
  <circle cx="60" cy="160" r="5" fill="#3b82f6"/>
  <text x="68" y="174" fill="#3b82f6">${L('Earth, July', 'Bumi, Juli')}</text>
  <line x1="46" y1="80" x2="46" y2="120" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="42" y="104" class="r" fill="#8b5cf6">1 AU</text>
  <line x1="60" y1="120" x2="240" y2="120" class="m" stroke-dasharray="4 4"/>
  <text x="146" y="114" class="s">d</text>
  <line x1="60" y1="80" x2="345" y2="143" class="f" stroke="#3b82f6" opacity=".85"/>
  <line x1="60" y1="160" x2="345" y2="97" class="f" stroke="#3b82f6" opacity=".85"/>
  <circle cx="240" cy="120" r="6" fill="#10b981"/>
  <text x="222" y="142" fill="#10b981">${L('nearby star', 'bintang dekat')}</text>
  <path d="M210 120 A30 30 0 0 1 210.7 113.5" fill="none" stroke="#10b981" stroke-width="1.5"/>
  <text x="202" y="103" fill="#10b981">p</text>
  <circle cx="300" cy="60" r="1.5" fill="currentColor" opacity=".7"/>
  <circle cx="330" cy="72" r="1.5" fill="currentColor" opacity=".7"/>
  <circle cx="312" cy="178" r="1.5" fill="currentColor" opacity=".7"/>
  <circle cx="338" cy="190" r="1.5" fill="currentColor" opacity=".7"/>
  <circle cx="320" cy="124" r="1.5" fill="currentColor" opacity=".7"/>
  <circle cx="345" cy="97" r="4" fill="#10b981" opacity=".45"/>
  <circle cx="345" cy="143" r="4" fill="#10b981" opacity=".45"/>
  <text x="345" y="46" class="r s">${L('distant background stars', 'bintang latar yang jauh')}</text>
  <text x="338" y="90" class="r s" fill="#10b981">${L('seen in July', 'tampak di Juli')}</text>
  <text x="338" y="158" class="r s" fill="#10b981">${L('seen in January', 'tampak di Januari')}</text>
  <text x="10" y="216" class="s">${L('angles enlarged for clarity', 'sudut diperbesar agar terlihat jelas')}</text>
  <text x="10" y="232">p (″) = 1 / d (pc)   ·   p (mas) = 1000 / d (pc)</text>
</svg>`;
      },
    },
    keyIdeas: {
      "en": [
        "Read signed coordinates. Subtracting a negative value increases the separation.",
        "At fixed viewing geometry the parallax halves when distance doubles.",
        "Changing the scale changes the picture but leaves the measured angle unchanged."
      ],
      "id": [
        "Perhatikan tanda koordinat. Mengurangi bilangan negatif memperbesar selisih.",
        "Pada geometri pengamatan yang sama, paralaks menjadi setengah saat jarak berlipat dua.",
        "Mengubah skala mengubah gambar tetapi sudut terukur tetap sama."
      ]
    },
    vocabulary: {
      en: [
        ['Parallax', 'The apparent change in position of an object when it is viewed from two different places.'],
        ['Parallax angle (p)', 'Half the maximum annual shift due to parallax. It is the angle subtended by 1 AU at the star\'s distance.'],
        ['Arcsecond', 'An angle of 1/3600 of a degree, written ″; roughly the angle spanned by a small coin 4 km away.'],
        ['Parsec (pc)', 'The distance at which the parallax is one arcsecond: 3.26 light-years or 206,265 AU.'],
        ['Astronomical unit (AU)', 'The average Earth–Sun distance, about 150 million km; the baseline of the parallax triangle.'],
        ['Baseline', 'The known separation between two viewpoints; the longer it is, the larger the parallax.'],
        ['Proper motion', 'A star\'s real drift across the sky due to its own motion through space, which must be separated from the yearly parallax wobble.'],
        ['Distance ladder', 'The chain of overlapping methods astronomers use to measure ever larger distances, beginning with parallax.'],
      ],
      id: [
        ['Paralaks', 'Perubahan posisi semu suatu benda ketika dilihat dari dua tempat yang berbeda.'],
        ['Sudut paralaks (p)', 'Setengah rentang pergeseran tahunan akibat paralaks. Ini adalah sudut yang dibentuk 1 AU pada jarak bintang itu.'],
        ['Detik busur', 'Sudut sebesar 1/3600 derajat, ditulis ″; kira-kira ukuran sebuah koin dilihat dari jarak 4 km.'],
        ['Parsek (pc)', 'Jarak yang paralaksnya satu detik busur: 3,26 tahun cahaya atau 206.265 AU.'],
        ['Satuan astronomi (AU)', 'Jarak rata-rata Bumi–Matahari, sekitar 150 juta km; alas segitiga paralaks.'],
        ['Garis alas', 'Jarak yang diketahui antara dua titik pandang; makin panjang, makin besar paralaksnya.'],
        ['Gerak diri', 'Pergeseran nyata bintang di langit akibat geraknya sendiri di ruang angkasa, yang harus dipisahkan dari goyangan paralaks tahunan.'],
        ['Tangga jarak', 'Rangkaian metode yang saling tumpang tindih yang dipakai astronom untuk mengukur jarak yang makin besar, dimulai dari paralaks.'],
      ],
    },
    misconceptions: {
      "en": [
        [
          "Any six-month pair gives the largest shift.",
          "Here months 3 and 9 have the same projected position. Choose months 0 and 6 instead."
        ],
        [
          "A yearly wobble means the star orbits Earth.",
          "A change in our viewpoint can produce the wobble even for a stationary star."
        ]
      ],
      "id": [
        [
          "Dua pengamatan berselang enam bulan selalu memberi selisih terbesar.",
          "Di sini bulan 3 dan 9 memiliki posisi proyeksi sama. Pilih bulan 0 dan 6."
        ],
        [
          "Goyangan tahunan berarti bintang mengitari Bumi.",
          "Perubahan titik pandang kita bisa membuat bintang yang diam tampak bergoyang."
        ]
      ]
    },
    realWorld: {
      "en": [
        "Space telescopes measure stars repeatedly to distinguish proper motion from parallax.",
        "For a faraway star a small angular error can be a large fraction of its parallax. Compare Polaris and Sirius using the same scale."
      ],
      "id": [
        "Teleskop antariksa mengukur bintang berulang kali untuk membedakan gerak diri dari paralaks.",
        "Untuk bintang jauh, galat sudut kecil bisa menjadi bagian besar dari paralaksnya. Bandingkan Polaris dan Sirius pada skala yang sama."
      ]
    },
    questions: {
      "en": [
        {
          "q": "What changes between 10 and 20 pc?",
          "a": "At 10 pc the readings are +100 and −100 mas. At 20 pc they are +50 and −50 mas. Separation halves from 200 to 100 mas."
        },
        {
          "q": "How far is X with zero drift?",
          "a": "From +40 and −40 mas, p = 80/2 = 40 mas. Distance = 1000/40 = 25 pc."
        },
        {
          "q": "How do you recover p with drift of +20 mas/year?",
          "a": "Read +40, −30 and +60 mas. Average the outer readings to get +50. Then p = (50 − (−30))/2 = 40 mas. The first pair alone gives a misleading 35 mas."
        }
      ],
      "id": [
        {
          "q": "Apa yang berubah dari 10 ke 20 pc?",
          "a": "Pada 10 pc terbaca +100 dan −100 mas. Pada 20 pc terbaca +50 dan −50 mas. Selisih turun separuh dari 200 menjadi 100 mas."
        },
        {
          "q": "Berapa jarak X tanpa gerak diri?",
          "a": "Dari +40 dan −40 mas, p = 80/2 = 40 mas. Jarak = 1000/40 = 25 pc."
        },
        {
          "q": "Bagaimana kamu memperoleh p saat gerak diri +20 mas/tahun?",
          "a": "Terbaca +40, −30 dan +60 mas. Rata-rata bacaan awal dan akhir adalah +50. Maka p = (50 − (−30))/2 = 40 mas. Pasangan pertama saja menghasilkan 35 mas yang keliru."
        }
      ]
    },
    quiz: {
      "en": [
        {
          "q": "At 10 pc with zero drift, how far apart are the extreme positions?",
          "options": [
            {
              "text": "100 mas",
              "why": "That is the distance from the centre to one extreme."
            },
            {
              "text": "0 mas",
              "why": "Compare opposite ends of the sky strip."
            },
            {
              "text": "200 mas",
              "why": "Subtract −100 from +100.",
              "right": true
            }
          ]
        },
        {
          "q": "A new star has p = 0.05″. How far away is it?",
          "options": [
            {
              "text": "20 pc",
              "why": "Convert to 50 mas and divide 1000 by 50.",
              "right": true
            },
            {
              "text": "10 pc",
              "why": "Use the given parallax without doubling it."
            },
            {
              "text": "50 pc",
              "why": "50 is the angle in mas."
            }
          ]
        },
        {
          "q": "Why can months 0 and 12 differ here?",
          "options": [
            {
              "text": "Earth stops moving.",
              "why": "It has completed one orbit."
            },
            {
              "text": "The star has proper motion.",
              "why": "The parallax repeats but the drift accumulates.",
              "right": true
            },
            {
              "text": "The star must be closer.",
              "why": "A different distance alone would still give a repeating signal."
            }
          ]
        }
      ],
      "id": [
        {
          "q": "Pada 10 pc tanpa gerak diri, berapa selisih posisi ekstrem?",
          "options": [
            {
              "text": "100 mas",
              "why": "Itu jarak dari tengah ke satu ujung."
            },
            {
              "text": "0 mas",
              "why": "Bandingkan kedua ujung simpangan."
            },
            {
              "text": "200 mas",
              "why": "Kurangi +100 dengan −100.",
              "right": true
            }
          ]
        },
        {
          "q": "Bintang lain memiliki p = 0,05″. Berapa jaraknya?",
          "options": [
            {
              "text": "20 pc",
              "why": "Ubah menjadi 50 mas lalu bagi 1000 dengan 50.",
              "right": true
            },
            {
              "text": "10 pc",
              "why": "Gunakan paralaks yang diberikan tanpa menggandakannya."
            },
            {
              "text": "50 pc",
              "why": "50 adalah sudut dalam mas."
            }
          ]
        },
        {
          "q": "Mengapa bulan 0 dan 12 bisa berbeda di sini?",
          "options": [
            {
              "text": "Bumi berhenti bergerak.",
              "why": "Bumi menyelesaikan satu putaran."
            },
            {
              "text": "Bintang memiliki gerak diri.",
              "why": "Paralaks berulang tetapi pergeseran akibat gerak diri bertambah.",
              "right": true
            },
            {
              "text": "Bintang pasti lebih dekat.",
              "why": "Perbedaan jarak saja tetap menghasilkan pola berulang."
            }
          ]
        }
      ]
    },
    teacher: {
      "en": {
        "goal": "Infer a star’s distance from two opposite positions of Earth when proper motion is zero.",
        "time": "15–20 minutes",
        "before": "Predict what doubling distance will do. Set motion to zero. At 10 and 20 pc compare months 0 and 6 on the ±110 mas scale.",
        "during": "Find the distance to star X using its two extreme positions with no drift.",
        "after": "Ask why the average of the first and last readings helps. Test a negative drift.",
        "answers": [
          "At 10 pc the readings are +100 and −100 mas. At 20 pc they are +50 and −50 mas. Separation halves from 200 to 100 mas.",
          "From +40 and −40 mas, p = 80/2 = 40 mas. Distance = 1000/40 = 25 pc.",
          "Read +40, −30 and +60 mas. Average the outer readings to get +50. Then p = (50 − (−30))/2 = 40 mas. The first pair alone gives a misleading 35 mas."
        ],
        "listen": "Listen for the factor of two and the conversion to mas. Check that pupils subtract signed positions.",
        "oneDevice": "One pupil selects the month, another plots the points and a third estimates distance. Rotate for X."
      },
      "id": {
        "goal": "Taksir jarak bintang dari dua posisi Bumi yang berseberangan saat gerak diri nol.",
        "time": "15–20 menit",
        "before": "Duga akibat melipatgandakan jarak. Atur gerak diri nol. Pada 10 dan 20 pc bandingkan bulan 0 dan 6 dengan skala ±110 mas.",
        "during": "Cari jarak bintang X dari kedua posisi ekstremnya tanpa gerak diri.",
        "after": "Tanyakan manfaat rata-rata bacaan pertama dan terakhir. Uji gerak diri negatif.",
        "answers": [
          "Pada 10 pc terbaca +100 dan −100 mas. Pada 20 pc terbaca +50 dan −50 mas. Selisih turun separuh dari 200 menjadi 100 mas.",
          "Dari +40 dan −40 mas, p = 80/2 = 40 mas. Jarak = 1000/40 = 25 pc.",
          "Terbaca +40, −30 dan +60 mas. Rata-rata bacaan awal dan akhir adalah +50. Maka p = (50 − (−30))/2 = 40 mas. Pasangan pertama saja menghasilkan 35 mas yang keliru."
        ],
        "listen": "Periksa faktor dua dan konversi ke mas. Pastikan murid mengurangkan posisi sesuai tandanya.",
        "oneDevice": "Satu murid memilih bulan, satu menggambar titik dan satu menaksir jarak. Tukar peran untuk X."
      }
    },
  },
};
