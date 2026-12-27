export default {
  objectives: {
    "en": [
      "Use two measurements to explain why a new Moon alone cannot guarantee a solar eclipse.",
      "Compare the tide index at different phases and relate opposite seasons to the tilt of Earth’s axis."
    ],
    "id": [
      "Gunakan dua pengukuran untuk menjelaskan mengapa bulan baru belum tentu menghasilkan gerhana Matahari.",
      "Bandingkan indeks pasang pada beberapa fase dan kaitkan perbedaan musim antarbelahan Bumi dengan kemiringan sumbu Bumi."
    ]
  },
  tryThis: {
    "en": [
      "Predict which gives a larger tide index, new or first quarter. In June with nodes at 0°, record Moon angles from 0° to 180° in 45° steps.",
      "Hold the Moon angle at 0°. Compare lunar latitude with the node line at 0° and 90°. What changed?",
      "A mystery row has 50% lit and index 0.54. Test two possible angles. Advance each by 45° to tell them apart."
    ],
    "id": [
      "Menurutmu kapan indeks pasang lebih besar, saat bulan baru atau perbani awal? Pilih Juni dan simpul 0°. Catat sudut Bulan dari 0° hingga 180° tiap 45°.",
      "Pertahankan sudut Bulan 0°. Bandingkan lintang Bulan saat garis simpul 0° dan 90°. Apa yang berubah?",
      "Sebuah baris menunjukkan 50% terang dan indeks 0,54. Uji dua kemungkinan sudut. Tambah masing-masing 45° untuk membedakannya."
    ]
  },
  learn: {
    background: {
      "en": [
        "Sunlight usually lights half the Moon. As the Moon orbits, we see different amounts of that half. It takes about 27.3 days to circle Earth relative to the stars. Earth moves too, so a phase repeats after about 29.5 days.",
        "Measure the Moon angle from the Sun in the top view. The phase name is the nearest of eight labels. The lunar orbit tilts about 5.1° to Earth’s orbital plane. Near a crossing, or node, a new or full Moon can produce an eclipse. The alignment indicator checks only the three centres. It omits shadows and disc sizes, so it cannot predict visibility. The lit percentage ignores eclipses.",
        "The tide index combines lunar and solar effects in one plane. In lunar units the two contributions are 1 and 0.46. The index is largest when their tidal bulges line up. Separately, Earth’s tilted axis makes the overhead Sun shift north and south. Switch hemispheres to compare seasons on the same date."
      ],
      "id": [
        "Biasanya setengah permukaan Bulan terkena cahaya Matahari. Saat Bulan mengorbit, bagian terang yang kamu lihat berubah. Terhadap bintang, Bulan mengitari Bumi dalam sekitar 27,3 hari. Bumi juga bergerak sehingga fase berulang setelah sekitar 29,5 hari.",
        "Ukur sudut Bulan dari arah Matahari pada tampak atas. Nama fase mengikuti satu dari delapan posisi terdekat. Orbit Bulan miring sekitar 5,1° terhadap bidang orbit Bumi. Di dekat titik potong atau simpul, bulan baru atau purnama bisa menghasilkan gerhana. Penanda hanya memeriksa kesejajaran ketiga pusat tanpa ukuran cakram atau bayangan. Kamu tidak bisa memakainya untuk meramalkan lokasi gerhana. Persentase terang mengabaikan gerhana.",
        "Indeks pasang menggabungkan pengaruh Bulan dan Matahari dalam satu bidang. Jika pengaruh Bulan bernilai 1, pengaruh Matahari bernilai 0,46. Indeks terbesar saat tonjolan pasang segaris. Sementara itu, kemiringan sumbu Bumi membuat posisi Matahari di atas kepala bergeser ke utara dan selatan. Ganti belahan Bumi untuk membandingkan musim pada tanggal yang sama."
      ]
    },
    figure: {
      caption: {
        "en": "Follow the light from the left. The small discs show the phases seen from Earth, ignoring shadows during eclipses.",
        "id": "Ikuti cahaya dari kiri. Cakram kecil menunjukkan fase yang kamu lihat dari Bumi tanpa memperhitungkan bayangan saat gerhana."
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const cx = 180, cy = 120, R = 78, rm = 9, rp = 11;
        // Moon positions by elongation e (0 = new, between Earth and Sun on the left). Anticlockwise seen from above:
        // on screen (y down) anticlockwise means angle increases towards the bottom first.
        const names = [L('new', 'baru'), L('waxing crescent', 'sabit awal'), L('first quarter', 'perbani awal'), L('waxing gibbous', 'cembung awal'), L('full', 'purnama'), L('waning gibbous', 'cembung akhir'), L('last quarter', 'perbani akhir'), L('waning crescent', 'sabit akhir')];
        let moons = '', phases = '';
        for (let k = 0; k < 8; k++) {
          const e = k * Math.PI / 4;
          // Sun is at -x. Direction Earth->Sun angle = PI. Moon absolute angle a = PI + e, anticlockwise => screen y = cy - R sin(a).
          const a = Math.PI + e;
          const mx = cx + R * Math.cos(a), my = cy - R * Math.sin(a);
          // Orbiting moon: lit half faces left (towards the Sun)
          moons += `<circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="${rm}" fill="#475569"/><path d="M${mx.toFixed(1)} ${(my - rm).toFixed(1)} A${rm} ${rm} 0 0 0 ${mx.toFixed(1)} ${(my + rm).toFixed(1)} Z" fill="#e2e8f0"/>`;
          // Phase as seen from Earth (NH): place a small disc further out
          const px = cx + (R + 34) * Math.cos(a), py = cy - (R + 34) * Math.sin(a);
          const f = (1 - Math.cos(e)) / 2;
          const waxing = e < Math.PI;
          const w = Math.abs(Math.cos(e)) * rp;
          let lit = '';
          if (f > 0.01) {
            const side = waxing ? 1 : 0; // right half lit when waxing
            lit += `<path d="M${px.toFixed(1)} ${(py - rp).toFixed(1)} A${rp} ${rp} 0 0 ${side} ${px.toFixed(1)} ${(py + rp).toFixed(1)} Z" fill="#fde68a"/>`;
            const fillc = f > 0.5 ? '#fde68a' : '#1e293b';
            lit += `<ellipse cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" rx="${w.toFixed(2)}" ry="${rp}" fill="${fillc}"/>`;
          }
          phases += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${rp}" fill="#1e293b" stroke="currentColor" stroke-width=".6"/>${lit}`;
          const tx = cx + (R + 64) * Math.cos(a), ty = cy - (R + 64) * Math.sin(a);
          // the name of the full Moon starts beside its disc
          phases += `<text x="${(k === 4 ? px + rp + 4 : tx).toFixed(1)}" y="${(ty + 5).toFixed(1)}" text-anchor="${k === 4 ? 'start' : 'middle'}">${names[k]}</text>`;
        }
        return `
<svg viewBox="0 -36 374 312" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Moon phases from the positions of Sun, Earth and Moon', 'Fase Bulan dari posisi Matahari, Bumi, dan Bulan')}">
  <style>text{font:15px system-ui,sans-serif;fill:currentColor}</style>
  <defs><linearGradient id="sun" x1="0" x2="1"><stop offset="0" stop-color="#fbbf24" stop-opacity=".5"/><stop offset="1" stop-color="#fbbf24" stop-opacity="0"/></linearGradient></defs>
  <rect x="0" y="100" width="40" height="40" fill="url(#sun)"/>
  <text x="2" y="92">${L('sunlight →', 'cahaya →')}</text>
  <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="currentColor" stroke-width=".8" stroke-dasharray="3 3" opacity=".6"/>
  <circle cx="${cx}" cy="${cy}" r="13" fill="#1e293b"/><path d="M${cx} ${cy - 13} A13 13 0 0 0 ${cx} ${cy + 13} Z" fill="#60a5fa"/>
  <text x="${cx}" y="${cy + 28}" text-anchor="middle">${L('Earth', 'Bumi')}</text>
  ${moons}
  ${phases}
  <path d="M${cx + 20} ${cy + 60} A64 64 0 0 1 ${cx + 62} ${cy + 20}" fill="none" stroke="#10b981" stroke-width="1.5"/>
  <path d="M${cx + 62} ${cy + 20} l-5 2 l1 -6 z" fill="#10b981"/>
</svg>`;
      },
    },
    keyIdeas: {
      "en": [
        "The Moon angle is measured in the orbital plane of Earth. Lunar latitude measures the angle above or below that plane.",
        "The same illuminated fraction can occur as the Moon waxes and as it wanes.",
        "Positive δ means the Sun is overhead north of the equator."
      ],
      "id": [
        "Sudut Bulan diukur pada bidang orbit Bumi. Lintang Bulan mengukur sudut di atas atau di bawah bidang itu.",
        "Persentase terang yang sama bisa terjadi saat bagian terang membesar maupun mengecil.",
        "Nilai δ positif berarti Matahari tepat di atas kepala di suatu tempat di utara khatulistiwa."
      ]
    },
    vocabulary: {
      en: [
        ['Phase', 'The shape of the lit part of the Moon seen from Earth; it changes as the Moon orbits.'],
        ['Waxing / waning', 'Growing (new to full) / shrinking (full to new).'],
        ['Spring tide', 'The largest tidal range, at new and full Moon when the Sun\'s and Moon\'s pulls line up. Nothing to do with the season.'],
        ['Neap tide', 'The smallest tidal range, at first and last quarter when the pulls are at right angles.'],
        ['Node', 'One of the two points where the Moon\'s tilted orbit crosses the plane of Earth\'s orbit; eclipses can only happen when the Moon is near a node.'],
        ['Solstice', 'The day (about 21 June or 21 December) when one pole leans most towards the Sun.'],
        ['Equinox', 'The day (about 20 March or 22 September) when the Sun is overhead at the equator and day and night are roughly equal in many places.'],
      ],
      id: [
        ['Fase', 'Bentuk bagian Bulan yang terang dilihat dari Bumi; berubah saat Bulan mengorbit.'],
        ['Membesar / mengecil', 'Bertambah terang (bulan baru ke purnama) / berkurang (purnama ke bulan baru).'],
        ['Pasang purnama', 'Rentang pasang terbesar, pada bulan baru dan purnama ketika tarikan Matahari dan Bulan segaris.'],
        ['Pasang perbani', 'Rentang pasang terkecil, pada perbani awal dan akhir ketika tarikannya tegak lurus.'],
        ['Titik simpul', 'Salah satu dari dua titik tempat orbit Bulan yang miring memotong bidang orbit Bumi; gerhana hanya mungkin ketika Bulan dekat titik simpul.'],
        ['Titik balik Matahari (solstis)', 'Hari (sekitar 21 Juni atau 21 Desember) ketika salah satu kutub paling condong ke Matahari.'],
        ['Ekuinoks', 'Hari (sekitar 20 Maret atau 22 September) ketika Matahari tepat di atas khatulistiwa dan siang serta malam hampir sama panjang di banyak tempat.'],
      ],
    },
    misconceptions: {
      "en": [
        [
          "Earth’s shadow makes the crescent.",
          "A crescent shows part of the sunlit half. Earth’s shadow matters during a lunar eclipse."
        ],
        [
          "Every new Moon gives an eclipse.",
          "Check the latitude. The Moon can pass above or below the Sun in our sky."
        ]
      ],
      "id": [
        [
          "Bayangan Bumi membentuk sabit.",
          "Sabit adalah sebagian sisi terang yang terlihat. Bayangan Bumi berperan saat gerhana Bulan."
        ],
        [
          "Setiap bulan baru terjadi gerhana.",
          "Periksa lintangnya. Bulan bisa lewat di atas atau di bawah Matahari di langit kita."
        ]
      ]
    },
    realWorld: {
      "en": [
        "A harbour needs local tide tables. The index gives neither water depth nor the time of high tide.",
        "In June the northern hemisphere tilts sunward. The four season labels do not describe Indonesia’s rainy and dry seasons."
      ],
      "id": [
        "Pelabuhan memerlukan tabel pasang setempat. Indeks ini tidak memberikan kedalaman air atau waktu pasang.",
        "Pada Juni belahan utara condong ke Matahari. Empat nama musim ini tidak menggambarkan musim hujan dan kemarau di Indonesia."
      ]
    },
    questions: {
      "en": [
        {
          "q": "Compare new Moon, first quarter and full Moon in June with nodes at zero.",
          "a": "At 0°, 90° and 180° the disc is 0%, 50% and 100% lit. The index falls from 1.46 to 0.54 then returns to 1.46."
        },
        {
          "q": "What did rotating the nodes do at new Moon in June?",
          "a": "Latitude changed from 0° to about −5.1°. The centres no longer line up even though the Moon angle stayed at 0°."
        },
        {
          "q": "How can you distinguish the two half-lit positions?",
          "a": "At 90° and 270° both give 0.54. After another 45° about 85% is lit in the first case and 15% in the second."
        }
      ],
      "id": [
        {
          "q": "Bandingkan bulan baru, perbani awal dan purnama pada Juni dengan simpul nol.",
          "a": "Pada 0°, 90° dan 180° bagian terang sebesar 0%, 50% dan 100%. Indeks turun dari 1,46 menjadi 0,54 lalu kembali ke 1,46."
        },
        {
          "q": "Apa akibat memutar simpul saat bulan baru pada Juni?",
          "a": "Lintang berubah dari 0° menjadi sekitar −5,1°. Ketiga pusat tidak lagi segaris walau sudut Bulan tetap 0°."
        },
        {
          "q": "Bagaimana kamu membedakan dua posisi setengah terang?",
          "a": "Pada 90° dan 270° indeks sama-sama 0,54. Setelah bertambah 45°, bagian terang sekitar 85% pada posisi pertama dan 15% pada posisi kedua."
        }
      ]
    },
    quiz: {
      "en": [
        {
          "q": "Which index did you find at 90°?",
          "options": [
            {
              "text": "1.46",
              "why": "That is the maximum at 0° or 180°."
            },
            {
              "text": "0.54",
              "why": "The two tidal effects partly cancel.",
              "right": true
            },
            {
              "text": "0",
              "why": "The two contributions differ in strength."
            }
          ]
        },
        {
          "q": "Why can a full Moon miss Earth’s shadow?",
          "options": [
            {
              "text": "Its orbit is tilted.",
              "why": "It can pass above or below the shadow.",
              "right": true
            },
            {
              "text": "The Moon makes light.",
              "why": "We see reflected sunlight."
            },
            {
              "text": "The tide is weak.",
              "why": "The index peaks at full Moon."
            }
          ]
        },
        {
          "q": "In June δ is about +23°. Which pole tilts towards the Sun?",
          "options": [
            {
              "text": "South",
              "why": "That happens in December."
            },
            {
              "text": "Neither",
              "why": "That fits an equinox."
            },
            {
              "text": "North",
              "why": "The overhead Sun is north of the equator.",
              "right": true
            }
          ]
        }
      ],
      "id": [
        {
          "q": "Berapa indeks yang kamu temukan pada 90°?",
          "options": [
            {
              "text": "1,46",
              "why": "Itu nilai maksimum pada 0° atau 180°."
            },
            {
              "text": "0,54",
              "why": "Kedua pengaruh pasang sebagian saling meniadakan.",
              "right": true
            },
            {
              "text": "0",
              "why": "Kekuatan kedua pengaruh berbeda."
            }
          ]
        },
        {
          "q": "Mengapa saat purnama Bulan bisa luput dari bayangan Bumi?",
          "options": [
            {
              "text": "Orbitnya miring.",
              "why": "Bulan bisa lewat di atas atau di bawah bayangan.",
              "right": true
            },
            {
              "text": "Bulan menghasilkan cahaya.",
              "why": "Kita melihat pantulan cahaya Matahari."
            },
            {
              "text": "Pasang lemah.",
              "why": "Indeks mencapai puncak saat purnama."
            }
          ]
        },
        {
          "q": "Pada Juni δ sekitar +23°. Kutub mana yang condong ke Matahari?",
          "options": [
            {
              "text": "Selatan",
              "why": "Itu terjadi pada Desember."
            },
            {
              "text": "Tidak keduanya",
              "why": "Itu sesuai dengan ekuinoks."
            },
            {
              "text": "Utara",
              "why": "Matahari berada tepat di atas kepala di utara khatulistiwa.",
              "right": true
            }
          ]
        }
      ]
    },
    teacher: {
      "en": {
        "goal": "Use two measurements to explain why a new Moon alone cannot guarantee a solar eclipse.",
        "time": "15–20 minutes",
        "before": "Predict which gives a larger tide index, new or first quarter. In June with nodes at 0°, record Moon angles from 0° to 180° in 45° steps.",
        "during": "Hold the Moon angle at 0°. Compare lunar latitude with the node line at 0° and 90°. What changed?",
        "after": "Ask for a counterexample to the claim that every new Moon causes an eclipse. Then swap hemispheres in June.",
        "answers": [
          "At 0°, 90° and 180° the disc is 0%, 50% and 100% lit. The index falls from 1.46 to 0.54 then returns to 1.46.",
          "Latitude changed from 0° to about −5.1°. The centres no longer line up even though the Moon angle stayed at 0°.",
          "At 90° and 270° both give 0.54. After another 45° about 85% is lit in the first case and 15% in the second."
        ],
        "listen": "Listen for a distinction between a projected angle and latitude. In June both hemispheres share δ near +23.44° but start opposite seasons.",
        "oneDevice": "One pupil moves the Moon, one records and one tests the explanation. Rotate roles for the mystery row."
      },
      "id": {
        "goal": "Gunakan dua pengukuran untuk menjelaskan mengapa bulan baru belum tentu menghasilkan gerhana Matahari.",
        "time": "15–20 menit",
        "before": "Menurutmu kapan indeks pasang lebih besar, saat bulan baru atau perbani awal? Pilih Juni dan simpul 0°. Catat sudut Bulan dari 0° hingga 180° tiap 45°.",
        "during": "Pertahankan sudut Bulan 0°. Bandingkan lintang Bulan saat garis simpul 0° dan 90°. Apa yang berubah?",
        "after": "Minta contoh yang membantah dugaan bahwa setiap bulan baru terjadi gerhana. Lalu ganti belahan Bumi pada Juni.",
        "answers": [
          "Pada 0°, 90° dan 180° bagian terang sebesar 0%, 50% dan 100%. Indeks turun dari 1,46 menjadi 0,54 lalu kembali ke 1,46.",
          "Lintang berubah dari 0° menjadi sekitar −5,1°. Ketiga pusat tidak lagi segaris walau sudut Bulan tetap 0°.",
          "Pada 90° dan 270° indeks sama-sama 0,54. Setelah bertambah 45°, bagian terang sekitar 85% pada posisi pertama dan 15% pada posisi kedua."
        ],
        "listen": "Perhatikan apakah murid membedakan sudut proyeksi dan lintang. Pada Juni kedua belahan memiliki δ sekitar +23,44° tetapi memulai musim yang berlawanan.",
        "oneDevice": "Satu murid menggeser Bulan, satu mencatat dan satu menguji penjelasan. Tukar peran untuk baris misteri."
      }
    },
  },
};
