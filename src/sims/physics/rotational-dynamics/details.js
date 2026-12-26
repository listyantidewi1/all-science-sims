export default {
  objectives: {
    en: [
      "Explain how the distribution of mass affects rolling acceleration.",
      "Compare moment of inertia and spin rate at fixed angular momentum."
    ],
    id: [
      "Jelaskan pengaruh sebaran massa pada percepatan saat menggelinding.",
      "Bandingkan momen inersia dan laju putaran pada momentum sudut tetap."
    ]
  },
  tryThis: {
    en: [
      "At 15° and 5 m, how far apart in time are the sphere and ring?",
      "At 15°, change the length from 3 m to 6 m. Does the sphere take twice as long?",
      "Change the rotor radius from 0.5 to 0.25 m. What happens to I and ω?"
    ],
    id: [
      "Pada 15° dan 5 m, berapa selisih waktu bola dan cincin?",
      "Pada 15°, ubah panjang dari 3 m ke 6 m. Apakah waktu bola menjadi dua kali lipat?",
      "Ubah jari-jari rotor dari 0,5 ke 0,25 m. Apa yang terjadi pada I dan ω?"
    ]
  },
  learn: {
    background: {
      en: [
        "A rolling object both travels and spins. As it loses height, gravity supplies energy for both motions. Static friction provides the torque on this ramp. The point touching the ramp is momentarily at rest, so the friction does no work.",
        "Try turning a light rod with a weight at each end. Each mass contributes mr² to the moment of inertia I. In the separate rotor, there is no external torque about the axle. Each setting shows a steady spin with the same angular momentum."
      ],
      id: [
        "Benda yang menggelinding bergerak maju sekaligus berputar. Saat ketinggiannya berkurang, energi potensial gravitasi berubah menjadi dua bentuk energi gerak. Gesekan statis memberi torsi. Titik sentuh sesaat diam sehingga gesekan ini tidak melakukan usaha.",
        "Bayangkan kamu memutar batang ringan dengan beban di kedua ujung. Setiap massa menyumbang mr² pada momen inersia I. Rotor terpisah tidak mendapat torsi luar terhadap poros. Tiap setelan menunjukkan putaran tetap dengan momentum sudut yang sama."
      ]
    },
    figure: {
      svg: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 164" font-family="system-ui,sans-serif" font-size="16" text-anchor="middle" fill="#e2efff"><rect width="380" height="164" fill="#102139" rx="12"/><g stroke="#6ddaff" stroke-width="3"><path d="M50 50H150 M50 112H250"/></g><g fill="#ffd479"><circle cx="150" cy="50" r="11"/><circle cx="250" cy="112" r="11"/></g><path d="M50 22V140" stroke="#fff" stroke-dasharray="4 5"/><text x="100" y="38">r</text><text x="150" y="100">2r</text><text x="302" y="55">mr²</text><text x="302" y="118">4mr²</text></svg>`,
      caption: {
        en: "Equal masses at different distances from an axle. Compare each contribution to I.",
        id: "Massa sama pada jarak berbeda dari poros. Bandingkan sumbangan masing-masing pada I."
      }
    },
    keyIdeas: {
      en: [
        "For rolling without slipping, v = ωR at the centre of mass.",
        "With k = I/(mR²), acceleration down the ramp is g sin θ/(1 + k). For the sphere, cylinder and ring, k is 2/5, 1/2 and 1.",
        "For a fixed axis, L = Iω. Changing I at fixed L can require work."
      ],
      id: [
        "Saat menggelinding tanpa slip, kelajuan pusat massa v = ωR.",
        "Dengan k = I/(mR²), percepatan menuruni bidang adalah g sin θ/(1 + k). Nilai k bola, silinder dan cincin berturut-turut 2/5, 1/2 dan 1.",
        "Untuk poros tetap, L = Iω. Mengubah I pada L tetap dapat memerlukan usaha."
      ]
    },
    vocabulary: {
      en: [
        [
          "Inertia I",
          "Resistance to a change of spin about an axis, in kg·m²."
        ],
        [
          "Torque",
          "Turning effect of a force, in N·m."
        ],
        [
          "Angular momentum L",
          "Rotational quantity measured in kg·m²/s."
        ]
      ],
      id: [
        [
          "Momen inersia I",
          "Ukuran kelembaman rotasi terhadap poros, dalam kg·m²."
        ],
        [
          "Torsi",
          "Efek putar gaya, dalam N·m."
        ],
        [
          "Momentum sudut L",
          "Besaran gerak rotasi dalam kg·m²/s."
        ]
      ]
    },
    misconceptions: {
      en: [
        [
          "A heavier sphere always wins.",
          "For similar solid spheres the mass cancels from the acceleration."
        ],
        [
          "Conserving L fixes the rotational energy.",
          "At constant L the energy is L²/(2I), which depends on I."
        ]
      ],
      id: [
        [
          "Bola yang lebih berat selalu menang.",
          "Untuk bola pejal serupa, massa tercoret dari rumus percepatan."
        ],
        [
          "Jika L tetap, energi rotasi tetap.",
          "Pada L tetap, energi L²/(2I) bergantung pada I."
        ]
      ]
    },
    realWorld: {
      en: [
        "A diver changes body shape to adjust spin in the air.",
        "A flywheel stores energy in a rotating rim."
      ],
      id: [
        "Peloncat indah mengubah posisi tubuh untuk mengatur putaran di udara.",
        "Roda gila menyimpan energi pada bagian tepi yang berputar."
      ]
    },
    questions: {
      en: [
        {
          q: "Why can a real race disagree?",
          a: "Slipping or rolling resistance changes the acceleration."
        },
        {
          q: "What happens on a level track from rest?",
          a: "The downhill component of gravity vanishes."
        }
      ],
      id: [
        {
          q: "Mengapa lomba nyata bisa berbeda?",
          a: "Slip atau hambatan gelinding mengubah percepatan."
        },
        {
          q: "Apa yang terjadi jika benda diam di lintasan datar?",
          a: "Komponen gravitasi sepanjang lintasan nol."
        }
      ]
    },
    quiz: {
      en: [
        {
          q: "Which time belongs to the cylinder at 5 m and 15°?",
          options: [
            {
              text: "2.348 s",
              why: "This is the sphere with k = 0.4."
            },
            {
              text: "2.431 s",
              why: "Use k = 0.5 in the acceleration and t = √(2s/a).",
              right: true
            },
            {
              text: "2.807 s",
              why: "That time belongs to the ring."
            }
          ]
        },
        {
          q: "A diver halves I at constant L. What happens to ω?",
          options: [
            {
              text: "Doubles",
              why: "The product Iω stays fixed.",
              right: true
            },
            {
              text: "Halves",
              why: "That would reduce L to a quarter."
            },
            {
              text: "Stays fixed",
              why: "The change in I must be compensated."
            }
          ]
        },
        {
          q: "Which shape puts all its mass at radius R?",
          options: [
            {
              text: "Sphere",
              why: "Some mass lies near the centre."
            },
            {
              text: "Solid cylinder",
              why: "Its interior contains mass too."
            },
            {
              text: "Thin ring",
              why: "Every part is at R so I = mR².",
              right: true
            }
          ]
        }
      ],
      id: [
        {
          q: "Berapa waktu silinder pada 5 m dan 15°?",
          options: [
            {
              text: "2,348 s",
              why: "Ini waktu bola dengan k = 0,4."
            },
            {
              text: "2,431 s",
              why: "Pakai k = 0,5 pada percepatan dan t = √(2s/a).",
              right: true
            },
            {
              text: "2,807 s",
              why: "Itu waktu cincin."
            }
          ]
        },
        {
          q: "Peloncat mengurangi I menjadi setengah pada L tetap. Bagaimana ω?",
          options: [
            {
              text: "Dua kali lipat",
              why: "Hasil kali Iω tetap.",
              right: true
            },
            {
              text: "Setengah",
              why: "Itu membuat L menjadi seperempat."
            },
            {
              text: "Tetap",
              why: "Perubahan I perlu diimbangi."
            }
          ]
        },
        {
          q: "Bentuk mana yang seluruh massanya berjarak R dari poros?",
          options: [
            {
              text: "Bola",
              why: "Sebagian massanya dekat pusat."
            },
            {
              text: "Silinder pejal",
              why: "Bagian dalam juga bermassa."
            },
            {
              text: "Cincin tipis",
              why: "Setiap bagian berjarak R sehingga I = mR².",
              right: true
            }
          ]
        }
      ]
    },
    teacher: {
      en: {
        goal: "Explain how the distribution of mass affects rolling acceleration.",
        time: "25 minutes",
        before: "Ask for a finish order and a reason before playing.",
        during: "Hold the track at 5 m and ask pairs to compare time gaps at five angles.",
        after: "Discuss where the energy goes in a rolling object and a tucked dive.",
        answers: [
          "Sphere, cylinder, ring at all angles. At 5° times are 4.047, 4.189, 4.837 s and at 25° they are 1.838, 1.902, 2.196 s.",
          "At 15° the gap is 0.459 s. Doubling distance multiplies time by √2.",
          "I falls from 0.500 to 0.125 kg·m² and ω rises from 2 to 8 rad/s."
        ],
        listen: "A heavier sphere always wins. → For similar solid spheres the mass cancels from the acceleration.",
        oneDevice: "Assign one team per shape and freeze the race at the first finish."
      },
      id: {
        goal: "Jelaskan pengaruh sebaran massa pada percepatan saat menggelinding.",
        time: "25 menit",
        before: "Minta urutan finis dan alasannya sebelum memutar.",
        during: "Pertahankan panjang 5 m dan minta pasangan membandingkan selisih waktu pada lima sudut.",
        after: "Bahas perubahan energi saat menggelinding dan saat peloncat menekuk tubuh.",
        answers: [
          "Bola, silinder, cincin pada semua sudut. Pada 5° waktunya 4,047; 4,189; 4,837 s dan pada 25° menjadi 1,838; 1,902; 2,196 s.",
          "Pada 15° selisihnya 0,459 s. Dua kali jarak membuat waktu menjadi √2 kali.",
          "I turun dari 0,500 ke 0,125 kg·m² dan ω naik dari 2 ke 8 rad/s."
        ],
        listen: "Bola yang lebih berat selalu menang. → Untuk bola pejal serupa, massa tercoret dari rumus percepatan.",
        oneDevice: "Bagi kelas menurut bentuk benda dan jeda saat benda pertama tiba."
      }
    }
  }
};
