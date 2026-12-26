export default {
  objectives: {
    en: [
      "Use two velocity components to account for momentum in a collision.",
      "Compare kinetic energy at different values of restitution."
    ],
    id: [
      "Gunakan dua komponen kecepatan untuk menghitung momentum saat tumbukan.",
      "Bandingkan energi kinetik pada beberapa nilai restitusi."
    ]
  },
  tryThis: {
    en: [
      "Use equal masses, 3 m/s, zero offset and e = 1. What are the final velocities?",
      "At offset 0.18 m, how do the two y components compare?",
      "Return to zero offset. Set e = 0. How much kinetic energy leaves the motion?"
    ],
    id: [
      "Pakai massa sama, 3 m/s, simpangan nol dan e = 1. Berapa kecepatan akhirnya?",
      "Pada simpangan 0,18 m, bagaimana perbandingan kedua komponen y?",
      "Kembalikan simpangan ke nol. Atur e = 0. Berapa energi kinetik yang hilang dari gerak?"
    ]
  },
  learn: {
    background: {
      en: [
        "Imagine a sliding puck passing above the centre of a second puck. The brief push between smooth circular rims acts along the line joining the centres at contact. This line can tilt even though the incoming puck moves horizontally.",
        "The disks exchange equal and opposite impulses. Their total momentum is unchanged separately in x and y. The model neglects spin and friction. A lower rebound can transfer kinetic energy to deformation, heat or sound."
      ],
      id: [
        "Bayangkan cakram meluncur melewati bagian atas pusat cakram lain. Dorongan singkat antara tepi licin arahnya sepanjang garis penghubung pusat saat kontak. Garis ini bisa miring meskipun cakram datang mendatar.",
        "Kedua cakram bertukar impuls sama besar dan berlawanan arah. Momentum total tetap pada sumbu x dan y secara terpisah. Model mengabaikan putaran dan gesekan. Pantulan yang lebih lemah dapat mengalihkan energi kinetik menjadi perubahan bentuk, kalor atau bunyi."
      ]
    },
    figure: {
      svg: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 164" font-family="system-ui,sans-serif" font-size="16" text-anchor="middle" fill="#e2efff"><rect width="380" height="164" fill="#102139" rx="12"/><g fill="none" stroke-width="4"><path d="M36 122L151 32m-16 1 16-1-5 15" stroke="#6ddaff"/><path d="M151 32L341 122m-9-14 9 14-16 1" stroke="#ffd479"/><path d="M36 122H341m-14-8 14 8-14 8" stroke="#65e7b1"/></g><path d="M151 34V122" stroke="#e4efff" stroke-dasharray="5 4"/><text x="72" y="66">pₐ</text><text x="269" y="72">pᵦ</text><text x="190" y="148">Σp</text></svg>`,
      caption: {
        en: "Add momentum arrows head to tail. The vertical parts cancel in this example.",
        id: "Sambungkan pangkal panah momentum ke ujung panah sebelumnya. Pada contoh ini komponen vertikal saling meniadakan."
      }
    },
    keyIdeas: {
      en: [
        "Momentum p = mv has a direction and a magnitude.",
        "Restitution e compares speeds of separation and approach along the line of centres.",
        "For e = 1, total kinetic energy is conserved. For e = 0 the normal relative speed after impact vanishes."
      ],
      id: [
        "Momentum p = mv memiliki arah dan besar.",
        "Restitusi e membandingkan kelajuan relatif saat menjauh dan mendekat sepanjang garis pusat.",
        "Untuk e = 1, energi kinetik total tetap. Untuk e = 0, kecepatan relatif arah normal setelah tumbukan nol."
      ]
    },
    vocabulary: {
      en: [
        [
          "Offset",
          "Initial signed height of A above the centre of B."
        ],
        [
          "Impulse",
          "Change in momentum, measured in N·s."
        ],
        [
          "Normal",
          "Direction perpendicular to the touching surfaces."
        ]
      ],
      id: [
        [
          "Simpangan",
          "Selisih tinggi awal pusat A terhadap pusat B beserta tandanya."
        ],
        [
          "Impuls",
          "Perubahan momentum dengan satuan N·s."
        ],
        [
          "Normal",
          "Arah tegak lurus permukaan yang bersentuhan."
        ]
      ]
    },
    misconceptions: {
      en: [
        [
          "Zero total y momentum means neither disk moves up.",
          "Opposite momenta can cancel."
        ],
        [
          "At e = 0 the disks always stick.",
          "They may still slide apart tangentially after an oblique hit."
        ]
      ],
      id: [
        [
          "Momentum y total nol berarti tak ada yang naik.",
          "Dua momentum berlawanan bisa saling meniadakan."
        ],
        [
          "Pada e = 0 cakram selalu menempel.",
          "Cakram masih bisa berpisah sepanjang arah singgung setelah tumbukan miring."
        ]
      ]
    },
    realWorld: {
      en: [
        "A glancing billiard shot sends the target along the line of centres if spin effects are small.",
        "Air hockey reduces sliding friction for collision experiments."
      ],
      id: [
        "Pukulan serempet biliar mengarahkan bola sasaran sepanjang garis pusat jika pengaruh putaran kecil.",
        "Hoki udara mengurangi gesekan untuk percobaan tumbukan."
      ]
    },
    questions: {
      en: [
        {
          q: "What sets the sign of y?",
          a: "The screen uses upward as positive."
        },
        {
          q: "Why does B start still?",
          a: "It gives a known starting momentum for the pair."
        }
      ],
      id: [
        {
          q: "Bagaimana tanda y ditentukan?",
          a: "Arah ke atas dianggap positif."
        },
        {
          q: "Mengapa B mula-mula diam?",
          a: "Momentum awal pasangan jadi mudah diketahui."
        }
      ]
    },
    quiz: {
      en: [
        {
          q: "At a central elastic hit with both masses 1 kg and A at 3 m/s, find B’s speed.",
          options: [
            {
              text: "1.5 m/s",
              why: "That is the shared speed for e = 0."
            },
            {
              text: "3 m/s",
              why: "The disks exchange velocities.",
              right: true
            },
            {
              text: "6 m/s",
              why: "That would exceed the available energy."
            }
          ]
        },
        {
          q: "A receives 2 N·s upward. What does B receive?",
          options: [
            {
              text: "2 N·s down",
              why: "Internal impulses are opposite.",
              right: true
            },
            {
              text: "2 N·s up",
              why: "Both disks cannot gain upward momentum here."
            },
            {
              text: "Zero",
              why: "B feels the contact force too."
            }
          ]
        },
        {
          q: "Which quantity stays fixed at e = 0.5 in this isolated pair?",
          options: [
            {
              text: "Kinetic energy",
              why: "Some of it becomes internal energy."
            },
            {
              text: "Each velocity",
              why: "The impact changes individual velocities."
            },
            {
              text: "Total momentum",
              why: "Internal impulses cancel.",
              right: true
            }
          ]
        }
      ],
      id: [
        {
          q: "Pada tumbukan lenting sentral, kedua massa 1 kg dan A bergerak 3 m/s. Berapa kelajuan akhir B?",
          options: [
            {
              text: "1,5 m/s",
              why: "Itu kelajuan bersama saat e = 0."
            },
            {
              text: "3 m/s",
              why: "Kedua cakram bertukar kecepatan.",
              right: true
            },
            {
              text: "6 m/s",
              why: "Energi yang diperlukan melebihi energi awal."
            }
          ]
        },
        {
          q: "A menerima 2 N·s ke atas. Berapa impuls pada B?",
          options: [
            {
              text: "2 N·s ke bawah",
              why: "Impuls internal berlawanan.",
              right: true
            },
            {
              text: "2 N·s ke atas",
              why: "Keduanya tidak dapat memperoleh momentum ke atas di sini."
            },
            {
              text: "Nol",
              why: "B juga mengalami gaya kontak."
            }
          ]
        },
        {
          q: "Apa yang tetap pada e = 0,5 dalam pasangan terisolasi ini?",
          options: [
            {
              text: "Energi kinetik",
              why: "Sebagian menjadi energi dalam."
            },
            {
              text: "Tiap kecepatan",
              why: "Tumbukan mengubah kecepatan masing-masing."
            },
            {
              text: "Momentum total",
              why: "Impuls internal saling meniadakan.",
              right: true
            }
          ]
        }
      ]
    },
    teacher: {
      en: {
        goal: "Use two velocity components to account for momentum in a collision.",
        time: "25 minutes",
        before: "Draw the initial momentum arrow and label both axes.",
        during: "Freeze at 50% and trace the line through both centres.",
        after: "Compare momentum and energy for two restitution settings.",
        answers: [
          "For offset +0.18 m, A and B have vertical components +1.44 and −1.44 m/s. Negative offset reverses the signs.",
          "At zero offset and e = 1, A stops and B travels right at 3 m/s.",
          "At e = 0 both travel right at 1.5 m/s. Energy falls from 4.5 to 2.25 J, a loss of 2.25 J."
        ],
        listen: "Zero total y momentum means neither disk moves up. → Opposite momenta can cancel.",
        oneDevice: "Project the contact frame. Ask two groups to sketch the two outgoing arrows."
      },
      id: {
        goal: "Gunakan dua komponen kecepatan untuk menghitung momentum saat tumbukan.",
        time: "25 menit",
        before: "Gambar panah momentum awal dan tandai kedua sumbu.",
        during: "Jeda pada 50% dan telusuri garis kedua pusat.",
        after: "Bandingkan momentum dan energi pada dua setelan restitusi.",
        answers: [
          "Pada simpangan +0,18 m, komponen vertikal A dan B adalah +1,44 dan −1,44 m/s. Simpangan negatif membalik tanda.",
          "Saat simpangan nol dan e = 1, A berhenti dan B ke kanan 3 m/s.",
          "Saat e = 0 keduanya ke kanan 1,5 m/s. Energi turun dari 4,5 ke 2,25 J, berkurang 2,25 J."
        ],
        listen: "Momentum y total nol berarti tak ada yang naik. → Dua momentum berlawanan bisa saling meniadakan.",
        oneDevice: "Tampilkan saat kontak. Minta dua kelompok menggambar masing-masing satu panah keluar."
      }
    }
  }
};
