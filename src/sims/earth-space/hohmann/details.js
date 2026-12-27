export default {
  objectives: {
    "en": [
      "Use speed pairs to compare outward and inward manoeuvres.",
      "Identify an unknown orbit by matching both travel time and speed."
    ],
    "id": [
      "Gunakan pasangan laju untuk membandingkan manuver menuju orbit luar dan orbit dalam.",
      "Kenali orbit yang belum diketahui dengan mencocokkan waktu tempuh dan laju."
    ]
  },
  tryThis: {
    "en": [
      "Predict the signs of the speed changes for Mars and Venus. For Mars record five readings from 0% to 100% in steps of 25%.",
      "At each end subtract the speed before the burn from the speed after it. Compare the sum of the magnitudes for Mars, Venus and Jupiter.",
      "Find orbit X. Compare its full travel time with trips from 1 AU to 2, 3 and 4 AU. Check one speed too."
    ],
    "id": [
      "Duga tanda perubahan laju untuk Mars dan Venus. Untuk Mars catat lima bacaan dari 0% sampai 100% tiap 25%.",
      "Di tiap ujung kurangi laju sesudah manuver dengan laju sebelumnya. Bandingkan jumlah nilai mutlak untuk Mars, Venus dan Jupiter.",
      "Cari orbit X. Bandingkan waktu tempuhnya dengan perjalanan dari 1 AU menuju 2, 3 dan 4 AU. Periksa juga satu laju."
    ]
  },
  learn: {
    background: {
      "en": [
        "A Hohmann transfer joins two circular orbits in one plane. The spacecraft changes speed along its path, coasts along half an ellipse and changes speed again to follow the new circle. The arrow shows direction. The time slider advances in equal time steps, so the spacecraft covers more ground where it moves faster.",
        "For orbital radii r₁ and r₂, the transfer ellipse has semi-major axis a = (r₁ + r₂)/2. Coast time is half a period, π√(a³/μ). Speed follows v² = μ(2/r − 1/a), where μ = GM of the central body. Use kilometres and seconds with μ in km³/s². Convert 1 AU to about 149.6 million km first.",
        "Going out, the spacecraft speeds up twice but slows under gravity between burns. Going in, it slows twice but gains speed on the way. Add the absolute changes at the burns for the total Δv budget. This excludes launch, other bodies, changes of orbital plane and any effort needed to meet a planet at the right time."
      ],
      "id": [
        "Transfer Hohmann menghubungkan dua orbit lingkaran sebidang. Wahana mengubah laju sepanjang arah lintasan, meluncur mengikuti setengah elips lalu mengubah laju lagi untuk mengikuti lingkaran baru. Panah menunjukkan arah. Tiap langkah penggeser waktu sama lamanya sehingga jarak yang ditempuh lebih jauh saat laju lebih tinggi.",
        "Untuk jari-jari orbit r₁ dan r₂, setengah sumbu panjang elips adalah a = (r₁ + r₂)/2. Waktu meluncur setengah periode, π√(a³/μ). Laju mengikuti v² = μ(2/r − 1/a), dengan μ = GM benda pusat. Gunakan kilometer dan detik jika satuan μ adalah km³/s². Ubah dahulu 1 AU menjadi sekitar 149,6 juta km.",
        "Saat keluar, wahana menambah laju dua kali tetapi melambat akibat gravitasi di antara manuver. Saat masuk, wahana mengurangi laju dua kali tetapi melaju makin cepat di antaranya. Jumlahkan nilai mutlak perubahan saat manuver untuk memperoleh kebutuhan Δv total. Model mengabaikan peluncuran, benda lain, perubahan bidang orbit dan penyesuaian agar bertemu planet tepat waktu."
      ]
    },
    figure: {
      caption: {
        "en": "An outward trip starts on the smaller circle. Compare the arrows at each end of the gold path. The Sun is at one focus.",
        "id": "Perjalanan keluar dimulai di lingkaran kecil. Bandingkan panah di kedua ujung lintasan emas. Matahari berada di salah satu fokus."
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 -8 360 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Geometry of a Hohmann transfer', 'Geometri transfer Hohmann')}">
  <style>text{font:11px system-ui,sans-serif;fill:currentColor}.m{fill:none;stroke:currentColor;stroke-width:1.2;opacity:.45}.f{stroke-width:2.2;fill:none}.s{font-size:9.5px;opacity:.8}.r{text-anchor:end}</style>
  <circle cx="150" cy="120" r="45" fill="none" stroke="#3b82f6" stroke-width="1.6"/>
  <circle cx="150" cy="120" r="105" fill="none" stroke="#8b5cf6" stroke-width="1.6"/>
  <path d="M105 120 A75 68.7 0 0 0 255 120" class="m" stroke-dasharray="3 4"/>
  <path d="M105 120 A75 68.7 0 0 1 255 120" class="f" stroke="#f59e0b"/>
  <circle cx="150" cy="120" r="7" fill="#f59e0b"/>
  <path d="M150 130 V194" class="m"/>
  <text x="150" y="206" text-anchor="middle" class="s">${L('Sun (focus)', 'Matahari (fokus)')}</text>
  <text x="166" y="96" fill="#3b82f6">r₁</text>
  <text x="236" y="212" fill="#8b5cf6">r₂</text>
  <circle cx="105" cy="120" r="4" fill="#10b981"/>
  <circle cx="255" cy="120" r="4" fill="#10b981"/>
  <path d="M100 120 L100 86" class="f" stroke="#3b82f6" marker-end="url(#a)"/>
  <path d="M110 120 L110 66" class="f" stroke="#f59e0b" marker-end="url(#a)"/>
  <text x="94" y="29" class="r s" fill="#3b82f6">${L('circular speed', 'laju lingkaran')}</text>
  <text x="94" y="15" class="r" fill="#f59e0b">${L('burn 1 (+Δv₁)', 'manuver 1 (+Δv₁)')}</text>
  <path d="M250 120 L250 150" class="f" stroke="#f59e0b" marker-end="url(#a)"/>
  <path d="M260 120 L260 174" class="f" stroke="#8b5cf6" marker-end="url(#a)"/>
  <text x="266" y="152" class="s" fill="#f59e0b">${L('arrival speed', 'laju tiba')}</text>
  <text x="266" y="180" fill="#8b5cf6">${L('burn 2: Δv₂', 'manuver 2: Δv₂')}</text>
  <text x="266" y="192" class="s" fill="#8b5cf6">${L('to circular speed', 'ke laju lingkaran')}</text>
  <text x="152" y="7" fill="#f59e0b">${L('transfer half-ellipse', 'setengah elips transfer')}</text>
  <text x="10" y="244">a = (r₁ + r₂)/2,  t = π√(a³/μ),  v² = μ(2/r − 1/a)</text>
  <defs><marker id="a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
</svg>`;
      },
    },
    keyIdeas: {
      "en": [
        "A change of speed during the coast costs no engine burn.",
        "Use the centre of Earth for the GEO route and the centre of the Sun for the planet routes.",
        "Compare numerical radii. Each diagram has its own scale."
      ],
      "id": [
        "Perubahan laju selama meluncur terjadi tanpa menyalakan mesin.",
        "Gunakan pusat Bumi untuk rute GEO dan pusat Matahari untuk rute planet.",
        "Bandingkan angka jari-jari. Tiap gambar memiliki skala sendiri."
      ]
    },
    vocabulary: {
      en: [
        ['Δv (delta-v)', 'The change in velocity an engine must produce; the standard measure of the propellant cost of a manoeuvre.'],
        ['Vis-viva equation', 'v² = μ(2/r − 1/a): the speed at distance r on an orbit of semi-major axis a around a body with gravitational parameter μ.'],
        ['Standard gravitational parameter (μ)', 'GM of the central body; for the Sun about 1.327 × 10²⁰ m³/s².'],
        ['Periapsis / apoapsis', 'The closest and farthest points of an orbit (perihelion and aphelion for orbits around the Sun).'],
        ['Semi-major axis (a)', 'Half the longest diameter of an ellipse; for a given central mass it fixes the specific orbital energy and period.'],
        ['Circularisation burn', 'A tangential burn at apoapsis or periapsis that turns an elliptical orbit into a circular one.'],
        ['Impulsive burn', 'The idealisation that a burn changes velocity instantly, with no change in position.'],
        ['Launch window', 'The period when the departure and target planets are correctly placed for a transfer; for Earth and Mars it recurs every 26 months.'],
      ],
      id: [
        ['Δv (delta-v)', 'Perubahan kecepatan yang harus dihasilkan mesin; ukuran baku biaya propelan sebuah manuver.'],
        ['Persamaan vis-viva', 'v² = μ(2/r − 1/a): laju pada jarak r di orbit bersumbu setengah-besar a mengitari benda dengan parameter gravitasi μ.'],
        ['Parameter gravitasi standar (μ)', 'GM benda pusat; untuk Matahari sekitar 1,327 × 10²⁰ m³/s².'],
        ['Periapsis / apoapsis', 'Titik terdekat dan terjauh sebuah orbit (perihelion dan aphelion untuk orbit mengitari Matahari).'],
        ['Sumbu setengah-besar (a)', 'Setengah diameter terpanjang elips; untuk massa pusat tertentu nilai ini menentukan energi spesifik dan periode orbit.'],
        ['Manuver melingkarkan orbit', 'Pembakaran tangensial di apoapsis atau periapsis yang mengubah orbit elips menjadi lingkaran.'],
        ['Pembakaran impulsif', 'Idealisasi bahwa pembakaran mengubah kecepatan seketika, tanpa perubahan posisi.'],
        ['Jendela peluncuran', 'Kurun waktu ketika planet keberangkatan dan planet tujuan berada pada posisi yang tepat untuk transfer; untuk Bumi dan Mars berulang setiap 26 bulan.'],
      ],
    },
    misconceptions: {
      "en": [
        [
          "Arriving at a larger orbit requires braking.",
          "The transfer speed there is below circular speed, so a forward burn is needed."
        ],
        [
          "A negative speed change makes fuel.",
          "Braking also requires a manoeuvre. Count its magnitude in the budget."
        ]
      ],
      "id": [
        [
          "Saat tiba di orbit lebih besar wahana harus mengerem.",
          "Laju saat tiba lebih kecil daripada laju orbit lingkaran sehingga wahana perlu menambah laju."
        ],
        [
          "Pengurangan laju menghasilkan bahan bakar.",
          "Pengereman juga membutuhkan manuver. Hitung nilai mutlaknya dalam kebutuhan Δv."
        ]
      ]
    },
    realWorld: {
      "en": [
        "A geostationary satellite orbits about 42164 km from Earth’s centre. Its altitude is about 35786 km above the equator.",
        "Mission planners also choose a departure date so the destination planet will be there on arrival."
      ],
      "id": [
        "Satelit geostasioner mengorbit sekitar 42.164 km dari pusat Bumi. Ketinggiannya sekitar 35.786 km di atas khatulistiwa.",
        "Perencana misi juga memilih tanggal keberangkatan agar planet tujuan berada di tempat yang sesuai saat wahana tiba."
      ]
    },
    questions: {
      "en": [
        {
          "q": "Why does the Mars trip need two increases?",
          "a": "At departure 29.785 → 32.714 km/s puts the craft on the ellipse. At arrival 21.522 → 24.159 km/s puts it on the outer circle. Coasting takes about 258.30 days."
        },
        {
          "q": "How do the budgets compare?",
          "a": "Venus needs two decreases of about 2.53 and 2.75 km/s. Total magnitudes are about 5.28 for Venus, 5.57 for Mars and 14.43 km/s for Jupiter."
        },
        {
          "q": "Which destination matches orbit X?",
          "a": "From 1 AU to 3 AU the trip takes about 516.55 days. Speed just after the first burn is about 36.48 km/s. Both match X."
        }
      ],
      "id": [
        {
          "q": "Mengapa perjalanan ke Mars perlu dua kali penambahan laju?",
          "a": "Saat berangkat 29,785 → 32,714 km/s membawa wahana ke elips. Saat tiba 21,522 → 24,159 km/s membawanya ke lingkaran luar. Waktu meluncur sekitar 258,30 hari."
        },
        {
          "q": "Bagaimana perbandingan kebutuhan Δv?",
          "a": "Venus membutuhkan dua pengurangan sekitar 2,53 dan 2,75 km/s. Jumlah nilai mutlak sekitar 5,28 untuk Venus, 5,57 untuk Mars dan 14,43 km/s untuk Jupiter."
        },
        {
          "q": "Tujuan mana yang cocok dengan orbit X?",
          "a": "Dari 1 AU ke 3 AU perjalanan memerlukan sekitar 516,55 hari. Laju sesaat setelah manuver pertama sekitar 36,48 km/s. Keduanya cocok dengan X."
        }
      ]
    },
    quiz: {
      "en": [
        {
          "q": "On arrival at the Mars orbit, what speed change did you measure?",
          "options": [
            {
              "text": "−2.64 km/s",
              "why": "Subtract the earlier speed from the later one."
            },
            {
              "text": "+2.64 km/s",
              "why": "24.159 minus 21.522 is about 2.64.",
              "right": true
            },
            {
              "text": "+2.93 km/s",
              "why": "That is the first burn."
            }
          ]
        },
        {
          "q": "Why does speed rise while coasting towards Venus?",
          "options": [
            {
              "text": "Gravity does positive work.",
              "why": "Potential energy decreases as kinetic energy increases.",
              "right": true
            },
            {
              "text": "The engine keeps firing.",
              "why": "The two burns occur only at the ends."
            },
            {
              "text": "Speed must be constant.",
              "why": "Orbital energy is constant during the coast but speed varies."
            }
          ]
        },
        {
          "q": "Reverse a transfer between two different circles. What happens to coast time?",
          "options": [
            {
              "text": "It doubles.",
              "why": "The return still covers half an ellipse."
            },
            {
              "text": "It halves.",
              "why": "The central mass stays the same."
            },
            {
              "text": "It stays the same.",
              "why": "Swapping the radii leaves a unchanged.",
              "right": true
            }
          ]
        }
      ],
      "id": [
        {
          "q": "Saat tiba di orbit Mars, berapa perubahan laju yang kamu ukur?",
          "options": [
            {
              "text": "−2,64 km/s",
              "why": "Kurangi laju akhir dengan laju awal."
            },
            {
              "text": "+2,64 km/s",
              "why": "24,159 dikurangi 21,522 sekitar 2,64.",
              "right": true
            },
            {
              "text": "+2,93 km/s",
              "why": "Itu manuver pertama."
            }
          ]
        },
        {
          "q": "Mengapa laju meningkat saat meluncur menuju Venus?",
          "options": [
            {
              "text": "Gravitasi melakukan usaha positif.",
              "why": "Energi potensial berkurang saat energi kinetik bertambah.",
              "right": true
            },
            {
              "text": "Mesin terus menyala.",
              "why": "Manuver hanya terjadi di kedua ujung."
            },
            {
              "text": "Laju harus tetap.",
              "why": "Energi orbit tetap saat meluncur tetapi laju berubah."
            }
          ]
        },
        {
          "q": "Balik arah transfer antara dua lingkaran berbeda. Apa yang terjadi pada waktu meluncur?",
          "options": [
            {
              "text": "Menjadi dua kali lipat.",
              "why": "Perjalanan balik tetap menempuh setengah elips."
            },
            {
              "text": "Menjadi setengah.",
              "why": "Massa benda pusat tetap."
            },
            {
              "text": "Tetap sama.",
              "why": "Menukar jari-jari tidak mengubah a.",
              "right": true
            }
          ]
        }
      ]
    },
    teacher: {
      "en": {
        "goal": "Use speed pairs to compare outward and inward manoeuvres.",
        "time": "20–25 minutes",
        "before": "Predict the signs of the speed changes for Mars and Venus. For Mars record five readings from 0% to 100% in steps of 25%.",
        "during": "At each end subtract the speed before the burn from the speed after it. Compare the sum of the magnitudes for Mars, Venus and Jupiter.",
        "after": "Ask pairs to reverse the custom route and defend their prediction using a. Compare GEO time in hours.",
        "answers": [
          "At departure 29.785 → 32.714 km/s puts the craft on the ellipse. At arrival 21.522 → 24.159 km/s puts it on the outer circle. Coasting takes about 258.30 days.",
          "Venus needs two decreases of about 2.53 and 2.75 km/s. Total magnitudes are about 5.28 for Venus, 5.57 for Mars and 14.43 km/s for Jupiter.",
          "From 1 AU to 3 AU the trip takes about 516.55 days. Speed just after the first burn is about 36.48 km/s. Both match X."
        ],
        "listen": "Look for signs on individual changes and magnitudes in the total. Allow rounding of the display. GEO takes about 5.28 hours.",
        "oneDevice": "One pupil reads speeds, one calculates changes and one checks units. Swap jobs for each orbit."
      },
      "id": {
        "goal": "Gunakan pasangan laju untuk membandingkan manuver menuju orbit luar dan orbit dalam.",
        "time": "20–25 menit",
        "before": "Duga tanda perubahan laju untuk Mars dan Venus. Untuk Mars catat lima bacaan dari 0% sampai 100% tiap 25%.",
        "during": "Di tiap ujung kurangi laju sesudah manuver dengan laju sebelumnya. Bandingkan jumlah nilai mutlak untuk Mars, Venus dan Jupiter.",
        "after": "Minta pasangan membalik rute pilihan sendiri dan menjelaskan dugaan dengan a. Bandingkan waktu GEO dalam jam.",
        "answers": [
          "Saat berangkat 29,785 → 32,714 km/s membawa wahana ke elips. Saat tiba 21,522 → 24,159 km/s membawanya ke lingkaran luar. Waktu meluncur sekitar 258,30 hari.",
          "Venus membutuhkan dua pengurangan sekitar 2,53 dan 2,75 km/s. Jumlah nilai mutlak sekitar 5,28 untuk Venus, 5,57 untuk Mars dan 14,43 km/s untuk Jupiter.",
          "Dari 1 AU ke 3 AU perjalanan memerlukan sekitar 516,55 hari. Laju sesaat setelah manuver pertama sekitar 36,48 km/s. Keduanya cocok dengan X."
        ],
        "listen": "Periksa tanda tiap perubahan dan nilai mutlak dalam jumlahnya. Terima pembulatan tampilan. Perjalanan GEO sekitar 5,28 jam.",
        "oneDevice": "Satu murid membaca laju, satu menghitung perubahan dan satu memeriksa satuan. Tukar tugas tiap orbit."
      }
    },
  },
};
