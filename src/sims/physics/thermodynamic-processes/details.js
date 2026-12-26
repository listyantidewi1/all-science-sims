export default {
  objectives: {
    en: [
      "Account for heat and work using the first law of thermodynamics.",
      "Interpret the area under a pressure–volume curve."
    ],
    id: [
      "Jelaskan kalor dan usaha dengan hukum pertama termodinamika.",
      "Tafsirkan luas di bawah kurva tekanan terhadap volume."
    ]
  },
  tryThis: {
    en: [
      "At 200% in the isobaric process, how much work does the gas do?",
      "Change to isochoric at 200%. Compare Q and ΔU.",
      "Compare the final temperatures for isothermal and adiabatic compression to 50%."
    ],
    id: [
      "Pada proses isobarik 200%, berapa usaha oleh gas?",
      "Ganti ke isokhorik 200%. Bandingkan Q dan ΔU.",
      "Bandingkan suhu akhir pemampatan isotermal dan adiabatik hingga 50%."
    ]
  },
  learn: {
    background: {
      en: [
        "Imagine slowly pushing a piston. A small volume change dV transfers work P dV at gas pressure P. The shaded region adds these contributions. Following the path backwards reverses the sign of the work.",
        "This fixed sample of ideal gas starts at 300 K. Its heat capacities stay constant with ratio γ = 1.4. Temperature follows PV = nRT. Internal energy depends only on temperature, while heat and work depend on the path."
      ],
      id: [
        "Bayangkan kamu mendorong piston perlahan. Perubahan volume kecil dV memindahkan usaha P dV pada tekanan gas P. Daerah arsiran menjumlahkan sumbangan ini. Menelusuri lintasan terbalik membalik tanda usaha.",
        "Sampel gas ideal ini mula-mula bersuhu 300 K. Kapasitas kalornya tetap dengan rasio γ = 1,4. Suhu mengikuti PV = nRT. Energi dalam hanya bergantung pada suhu, sedangkan kalor dan usaha bergantung pada lintasan."
      ]
    },
    figure: {
      svg: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 164" font-family="system-ui,sans-serif" font-size="16" text-anchor="middle" fill="#e2efff"><rect width="380" height="164" fill="#102139" rx="12"/><path d="M42 14V140H350" stroke="#e2efff" stroke-width="2" fill="none"/><rect x="90" y="38" width="194" height="66" fill="#65e7b138"/><path d="M90 104V38H284" fill="none" stroke="#6ddaff" stroke-width="4"/><path d="M90 104H284V38" fill="none" stroke="#ffd479" stroke-width="4"/><text x="22" y="26">P</text><text x="360" y="149">V</text><text x="78" y="123">A</text><text x="302" y="34">B</text><text x="185" y="77">ΔP · ΔV</text></svg>`,
      caption: {
        en: "Two paths join the same states. The shaded rectangle is the difference in work during expansion.",
        id: "Dua lintasan menghubungkan keadaan yang sama. Persegi panjang berarsir menunjukkan selisih usaha saat pemuaian."
      }
    },
    keyIdeas: {
      en: [
        "Heat entering the gas is positive. Q = ΔU + W for work W done by the gas.",
        "At fixed pressure W = PΔV. At fixed volume W = 0. One kPa·L equals one joule.",
        "Isothermal paths have constant PV. Reversible adiabatic paths have constant PVᵞ, with exponent γ."
      ],
      id: [
        "Kalor yang masuk bertanda positif. Q = ΔU + W dengan W usaha oleh gas.",
        "Pada tekanan tetap W = PΔV. Pada volume tetap W = 0. Satu kPa·L sama dengan satu joule.",
        "Pada lintasan isotermal PV tetap. Pada lintasan adiabatik reversibel PVᵞ tetap dengan pangkat γ."
      ]
    },
    vocabulary: {
      en: [
        [
          "Isobaric",
          "Pressure stays constant."
        ],
        [
          "Isochoric",
          "Volume stays constant."
        ],
        [
          "Adiabatic",
          "No heat passes through the boundary."
        ]
      ],
      id: [
        [
          "Isobarik",
          "Tekanan tetap."
        ],
        [
          "Isokhorik",
          "Volume tetap."
        ],
        [
          "Adiabatik",
          "Tidak ada kalor melintasi batas sistem."
        ]
      ]
    },
    misconceptions: {
      en: [
        [
          "No heat means constant temperature.",
          "Work can change the internal energy even when Q is zero."
        ],
        [
          "The area is always positive work.",
          "In compression dV is negative and the gas does negative work."
        ]
      ],
      id: [
        [
          "Tanpa kalor, suhu tetap.",
          "Usaha dapat mengubah energi dalam meskipun Q nol."
        ],
        [
          "Luas selalu berarti usaha positif.",
          "Saat pemampatan dV negatif sehingga usaha oleh gas negatif."
        ]
      ]
    },
    realWorld: {
      en: [
        "A bicycle pump can warm up during rapid compression.",
        "A rigid sealed tank can be heated without moving its walls."
      ],
      id: [
        "Pompa sepeda bisa menghangat saat pemampatan cepat.",
        "Tangki tertutup yang kaku dapat dipanaskan tanpa menggerakkan dinding."
      ]
    },
    questions: {
      en: [
        {
          q: "Why use kelvin?",
          a: "The ideal gas law requires absolute temperature."
        },
        {
          q: "Why does the piston stay still on a vertical path?",
          a: "The horizontal coordinate measures volume and does not change."
        }
      ],
      id: [
        {
          q: "Mengapa memakai kelvin?",
          a: "Hukum gas ideal memakai suhu mutlak."
        },
        {
          q: "Mengapa piston diam pada lintasan vertikal?",
          a: "Koordinat mendatar menyatakan volume yang tetap."
        }
      ]
    },
    quiz: {
      en: [
        {
          q: "At 200% isothermal, what is W?",
          options: [
            {
              text: "1,000 J",
              why: "This assumes constant pressure."
            },
            {
              text: "0 J",
              why: "Temperature is fixed, but volume changes."
            },
            {
              text: "693.1 J",
              why: "W = 1000 ln 2 J, the area under the curve.",
              right: true
            }
          ]
        },
        {
          q: "A rigid tank absorbs 80 J with no other work. Find ΔU.",
          options: [
            {
              text: "80 J",
              why: "No volume change means W = 0.",
              right: true
            },
            {
              text: "0 J",
              why: "Heat still enters the tank."
            },
            {
              text: "−80 J",
              why: "Heat enters rather than leaves."
            }
          ]
        },
        {
          q: "An insulated gas does 50 J of work. Find ΔU.",
          options: [
            {
              text: "50 J",
              why: "The gas transfers energy out."
            },
            {
              text: "−50 J",
              why: "Q = 0, so ΔU = −W.",
              right: true
            },
            {
              text: "0 J",
              why: "Insulation blocks heat transfer only."
            }
          ]
        }
      ],
      id: [
        {
          q: "Pada isotermal 200%, berapa W?",
          options: [
            {
              text: "1.000 J",
              why: "Ini menganggap tekanan tetap."
            },
            {
              text: "0 J",
              why: "Suhu tetap tetapi volume berubah."
            },
            {
              text: "693,1 J",
              why: "W = 1000 ln 2 J, yaitu luas di bawah kurva.",
              right: true
            }
          ]
        },
        {
          q: "Tangki kaku menyerap 80 J tanpa usaha lain. Berapa ΔU?",
          options: [
            {
              text: "80 J",
              why: "Volume tetap sehingga W = 0.",
              right: true
            },
            {
              text: "0 J",
              why: "Kalor tetap masuk."
            },
            {
              text: "−80 J",
              why: "Kalor masuk ke tangki."
            }
          ]
        },
        {
          q: "Gas terisolasi termal melakukan usaha 50 J. Berapa ΔU?",
          options: [
            {
              text: "50 J",
              why: "Gas memindahkan energi keluar."
            },
            {
              text: "−50 J",
              why: "Q = 0 sehingga ΔU = −W.",
              right: true
            },
            {
              text: "0 J",
              why: "Isolasi hanya mencegah perpindahan kalor."
            }
          ]
        }
      ]
    },
    teacher: {
      en: {
        goal: "Account for heat and work using the first law of thermodynamics.",
        time: "25 minutes",
        before: "Agree on a sign convention and sketch the starting state.",
        during: "Ask pairs to match shaded areas to the work column.",
        after: "Reconstruct Q from the other two energy terms.",
        answers: [
          "At 20 L the isothermal path gives 693.1 J, the adiabatic path 605.4 J because its pressure falls faster.",
          "At 200% isobaric W = 1000 J. At 200% isochoric Q = ΔU = 2500 J.",
          "At 50% the temperatures are 300 K and 395.9 K, respectively."
        ],
        listen: "No heat means constant temperature. → Work can change the internal energy even when Q is zero.",
        oneDevice: "Project the piston and have three groups report Q, ΔU and W."
      },
      id: {
        goal: "Jelaskan kalor dan usaha dengan hukum pertama termodinamika.",
        time: "25 menit",
        before: "Sepakati tanda besaran dan gambarkan keadaan awal.",
        during: "Minta pasangan mencocokkan luas arsiran dengan kolom usaha.",
        after: "Hitung kembali Q dari dua besaran energi lainnya.",
        answers: [
          "Pada 20 L usaha isotermal 693,1 J dan adiabatik 605,4 J karena tekanannya turun lebih cepat.",
          "Pada isobarik 200% W = 1000 J. Pada isokhorik 200% Q = ΔU = 2500 J.",
          "Pada 50% suhu berturut-turut 300 K dan 395,9 K."
        ],
        listen: "Tanpa kalor, suhu tetap. → Usaha dapat mengubah energi dalam meskipun Q nol.",
        oneDevice: "Tampilkan piston dan minta tiga kelompok melaporkan Q, ΔU dan W."
      }
    }
  }
};
