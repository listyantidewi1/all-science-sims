export default {
  objectives: {
    en: [
      "Use current and voltage measurements to test Kirchhoff’s two laws.",
      "Distinguish electromotive force from terminal voltage."
    ],
    id: [
      "Gunakan pengukuran arus dan tegangan untuk menguji kedua hukum Kirchhoff.",
      "Bedakan gaya gerak listrik dari tegangan jepit."
    ]
  },
  tryThis: {
    en: [
      "At 12 V, r = 1 Ω and two 6 Ω loads, what do the three ammeters read?",
      "Change only R₂ to 3 Ω. Which branch carries more current and by what factor?",
      "Keep those settings. Measure the voltage across r and across R₁. How do they relate to ε?"
    ],
    id: [
      "Pada 12 V, r = 1 Ω dan dua beban 6 Ω, berapa bacaan ketiga amperemeter?",
      "Ubah hanya R₂ menjadi 3 Ω. Cabang mana yang membawa arus lebih besar dan berapa kali lipat?",
      "Pertahankan setelan itu. Ukur tegangan pada r dan R₁. Apa hubungannya dengan ε?"
    ]
  },
  learn: {
    background: {
      en: [
        "Charge cannot pile up at a junction in a steady circuit. Every coulomb that passes through A continues through one branch or the other. An ideal ammeter measures current in series without adding resistance.",
        "Follow one coulomb around a closed loop. The source supplies ε joules per coulomb. Part is transferred inside the battery and the rest across a load. The voltmeter compares two potentials without drawing current. Its internal probe is a model of a measurement inside the cell."
      ],
      id: [
        "Muatan tidak menumpuk di titik cabang pada arus tetap. Setiap coulomb yang melewati A mengalir melalui salah satu cabang. Amperemeter ideal mengukur arus secara seri tanpa menambah hambatan.",
        "Ikuti satu coulomb mengelilingi lintasan tertutup. Sumber memberi ε joule per coulomb. Sebagian berpindah di dalam baterai dan sisanya pada beban. Voltmeter membandingkan dua potensial tanpa menarik arus. Pengukuran di dalam sel adalah bagian dari model."
      ]
    },
    figure: {
      svg: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 164" font-family="system-ui,sans-serif" font-size="16" text-anchor="middle" fill="#e2efff"><rect width="380" height="164" fill="#102139" rx="12"/><g fill="none" stroke-width="4"><path d="M26 82H173m-13-8 13 8-13 8" stroke="#ffd479"/><path d="M173 82L306 29m-16-3 16 3-9 13" stroke="#6ddaff"/><path d="M173 82L306 135m-9-13 9 13-16 3" stroke="#65e7b1"/></g><circle cx="173" cy="82" r="7" fill="#fff"/><text x="90" y="65">5 A</text><text x="338" y="33">2 A</text><text x="338" y="141">3 A</text></svg>`,
      caption: {
        en: "Count the charge crossing each line in one second. The incoming current equals the sum leaving the junction.",
        id: "Hitung muatan yang melewati tiap garis dalam satu detik. Arus masuk sama dengan jumlah arus keluar dari percabangan."
      }
    },
    keyIdeas: {
      en: [
        "At a junction I = I₁ + I₂.",
        "Around a loop the signed changes in potential sum to zero.",
        "During discharge the terminal voltage U = ε − Ir. Both parallel loads have voltage U."
      ],
      id: [
        "Di percabangan I = I₁ + I₂.",
        "Dalam satu loop jumlah perubahan potensial bertanda sama dengan nol.",
        "Saat baterai mengalirkan arus keluar, tegangan jepit U = ε − Ir. Kedua beban paralel memiliki tegangan U."
      ]
    },
    vocabulary: {
      en: [
        [
          "Junction",
          "A point where current paths meet."
        ],
        [
          "Loop",
          "A closed route through the circuit."
        ],
        [
          "EMF ε",
          "Energy supplied per charge, in volts."
        ]
      ],
      id: [
        [
          "Titik cabang",
          "Tempat beberapa jalur arus bertemu."
        ],
        [
          "Loop",
          "Lintasan tertutup dalam rangkaian."
        ],
        [
          "GGL ε",
          "Energi yang diberikan per muatan, dalam volt."
        ]
      ]
    },
    misconceptions: {
      en: [
        [
          "Current is used up in the first branch.",
          "Charge flows continuously through both branches."
        ],
        [
          "Parallel currents are always equal.",
          "Equal voltage gives equal current only for equal resistances."
        ]
      ],
      id: [
        [
          "Arus habis di cabang pertama.",
          "Muatan mengalir terus melalui kedua cabang."
        ],
        [
          "Arus paralel selalu sama.",
          "Pada tegangan sama, arus sama hanya jika hambatan sama."
        ]
      ]
    },
    realWorld: {
      en: [
        "A torch can dim under load as a cell ages.",
        "Car headlights can dim briefly when the starter draws current."
      ],
      id: [
        "Senter dapat meredup saat baterainya menua.",
        "Lampu mobil bisa meredup sebentar saat motor starter menarik arus."
      ]
    },
    questions: {
      en: [
        {
          q: "What happens at r = 0?",
          a: "An ideal battery maintains U = ε under this load."
        },
        {
          q: "Why does r heat up?",
          a: "It dissipates power I²r."
        }
      ],
      id: [
        {
          q: "Bagaimana jika r = 0?",
          a: "Baterai ideal mempertahankan U = ε pada beban ini."
        },
        {
          q: "Mengapa r memanas?",
          a: "Daya I²r berubah menjadi kalor."
        }
      ]
    },
    quiz: {
      en: [
        {
          q: "At 12 V, r = 1 Ω and two 6 Ω loads, find U.",
          options: [
            {
              text: "12 V",
              why: "That is the source EMF."
            },
            {
              text: "9 V",
              why: "3 A through 1 Ω gives a 3 V drop.",
              right: true
            },
            {
              text: "3 V",
              why: "That is the internal drop."
            }
          ]
        },
        {
          q: "A junction receives 5 A. One branch takes 2 A. Find the other current.",
          options: [
            {
              text: "3 A",
              why: "The outgoing currents sum to 5 A.",
              right: true
            },
            {
              text: "7 A",
              why: "The 2 A is already included."
            },
            {
              text: "2.5 A",
              why: "The first branch is specified as 2 A."
            }
          ]
        },
        {
          q: "Which instrument should bridge a load?",
          options: [
            {
              text: "Ammeter",
              why: "Its low resistance would short the load."
            },
            {
              text: "Battery",
              why: "This changes the circuit."
            },
            {
              text: "Voltmeter",
              why: "It measures the potential difference across both ends.",
              right: true
            }
          ]
        }
      ],
      id: [
        {
          q: "Pada 12 V, r = 1 Ω dan dua beban 6 Ω, berapa U?",
          options: [
            {
              text: "12 V",
              why: "Itu GGL sumber."
            },
            {
              text: "9 V",
              why: "Arus 3 A pada 1 Ω memberi penurunan 3 V.",
              right: true
            },
            {
              text: "3 V",
              why: "Itu penurunan di dalam baterai."
            }
          ]
        },
        {
          q: "Arus masuk 5 A. Satu cabang membawa 2 A. Berapa arus cabang lain?",
          options: [
            {
              text: "3 A",
              why: "Jumlah arus keluar 5 A.",
              right: true
            },
            {
              text: "7 A",
              why: "Arus 2 A sudah termasuk."
            },
            {
              text: "2,5 A",
              why: "Cabang pertama sudah diketahui 2 A."
            }
          ]
        },
        {
          q: "Alat mana yang dipasang paralel untuk mengukur tegangan beban?",
          options: [
            {
              text: "Amperemeter",
              why: "Hambatannya kecil dan menyebabkan hubungan singkat."
            },
            {
              text: "Baterai",
              why: "Ini mengubah rangkaian."
            },
            {
              text: "Voltmeter",
              why: "Alat ini mengukur beda potensial kedua ujung.",
              right: true
            }
          ]
        }
      ]
    },
    teacher: {
      en: {
        goal: "Use current and voltage measurements to test Kirchhoff’s two laws.",
        time: "25 minutes",
        before: "Ask students to trace one closed route with a finger.",
        during: "Check that only r changes during the five readings.",
        after: "Draw an energy budget for a single coulomb.",
        answers: [
          "With 6 Ω loads, U falls from 12 V at r = 0 to 5.14 V at r = 4 Ω.",
          "At r = 1 Ω the readings are 3, 1.5 and 1.5 A. With R₂ = 3 Ω, branch 2 carries twice as much current.",
          "The drops are 4 V and 8 V, adding to 12 V."
        ],
        listen: "Current is used up in the first branch. → Charge flows continuously through both branches.",
        oneDevice: "Have three groups read one meter each and check the junction together."
      },
      id: {
        goal: "Gunakan pengukuran arus dan tegangan untuk menguji kedua hukum Kirchhoff.",
        time: "25 menit",
        before: "Minta siswa menelusuri satu loop dengan jari.",
        during: "Pastikan hanya r berubah selama lima pengukuran.",
        after: "Gambar neraca energi untuk satu coulomb.",
        answers: [
          "Dengan beban 6 Ω, U turun dari 12 V saat r = 0 ke 5,14 V saat r = 4 Ω.",
          "Saat r = 1 Ω terbaca 3; 1,5 dan 1,5 A. Dengan R₂ = 3 Ω, arus cabang 2 dua kali arus cabang 1.",
          "Penurunannya 4 V dan 8 V dengan jumlah 12 V."
        ],
        listen: "Arus habis di cabang pertama. → Muatan mengalir terus melalui kedua cabang.",
        oneDevice: "Minta tiga kelompok membaca satu alat ukur per kelompok lalu memeriksa percabangan bersama."
      }
    }
  }
};
