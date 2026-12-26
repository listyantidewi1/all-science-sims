export default {
  objectives: {
    en: [
      "Relate angular magnification to the focal lengths of converging lenses.",
      "Trace rays from one object point to a relaxed eye."
    ],
    id: [
      "Hubungkan perbesaran sudut dengan jarak fokus lensa cembung.",
      "Telusuri sinar dari satu titik benda ke mata tanpa akomodasi."
    ]
  },
  tryThis: {
    en: [
      "Set a 4 cm magnifier. What is the angular magnification?",
      "Use a 20 cm telescope objective and a 4 cm eyepiece. How far apart are they?",
      "Switch to a microscope with both focal lengths 4 cm. Compare its magnification with the telescope."
    ],
    id: [
      "Atur fokus lup 4 cm. Berapa perbesaran sudutnya?",
      "Gunakan objektif teropong 20 cm dan okuler 4 cm. Berapa jarak keduanya?",
      "Pilih mikroskop dengan kedua fokus 4 cm. Bandingkan perbesarannya dengan teropong tadi."
    ]
  },
  learn: {
    background: {
      en: [
        "A magnifier makes a near object occupy a larger angle at your eye. With the object at the focal plane, rays from each point emerge parallel. The eye can focus them while relaxed. The reference viewing distance here is 25 cm.",
        "A telescope objective makes a real image of a distant scene. A microscope objective makes an enlarged real image of a nearby specimen. Both put this intermediate image in the front focal plane of the eyepiece. The model uses thin lenses and ignores aberrations."
      ],
      id: [
        "Lup membuat benda dekat tampak dengan sudut lebih besar di matamu. Jika benda berada di bidang fokus, sinar dari tiap titik keluar sejajar. Mata dapat memfokuskannya tanpa berakomodasi. Jarak pandang acuan di sini 25 cm.",
        "Objektif teropong membentuk bayangan nyata pemandangan jauh. Objektif mikroskop membentuk bayangan nyata yang diperbesar dari preparat dekat. Keduanya menempatkan bayangan antara pada bidang fokus depan okuler. Model memakai lensa tipis dan mengabaikan aberasi."
      ]
    },
    figure: {
      svg: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 164" font-family="system-ui,sans-serif" font-size="16" text-anchor="middle" fill="#e2efff"><rect width="380" height="164" fill="#102139" rx="12"/><g stroke-width="3" fill="none"><path d="M36 82L326 24V140L36 82" stroke="#6ddaff"/><path d="M36 82L326 61V103L36 82" stroke="#ffd479"/><path d="M135 62Q140 82 135 102" stroke="#6ddaff"/><path d="M225 68Q228 82 225 96" stroke="#ffd479"/></g><circle cx="36" cy="82" r="5" fill="white"/><text x="152" y="48">θ₂</text><text x="245" y="88">θ₁</text><text x="178" y="146">θ₂ &gt; θ₁</text></svg>`,
      caption: {
        en: "From the same viewpoint, a taller apparent image spans a larger angle. Compare the two pairs of rays.",
        id: "Dari titik pandang yang sama, bayangan yang tampak lebih tinggi membentuk sudut lebih besar. Bandingkan dua pasang sinar."
      }
    },
    keyIdeas: {
      en: [
        "For a relaxed eye, magnifier power is 25 cm divided by its focal length.",
        "Telescope magnification M = −fₒ/fₑ. Lens spacing is fₒ + fₑ.",
        "The microscope multiplies objective image magnification −v/u by eyepiece power 25 cm/fₑ. Here v = 16 cm."
      ],
      id: [
        "Untuk mata tanpa akomodasi, perbesaran lup adalah 25 cm dibagi jarak fokusnya.",
        "Perbesaran teropong M = −fₒ/fₑ. Jarak lensa adalah fₒ + fₑ.",
        "Mikroskop mengalikan perbesaran bayangan objektif −v/u dengan perbesaran okuler 25 cm/fₑ. Di sini v = 16 cm."
      ]
    },
    vocabulary: {
      en: [
        [
          "Objective",
          "First lens, facing the object."
        ],
        [
          "Eyepiece",
          "Lens nearest your eye."
        ],
        [
          "Focal length",
          "Distance from a thin lens to the focus of rays parallel to its axis."
        ]
      ],
      id: [
        [
          "Objektif",
          "Lensa pertama yang menghadap benda."
        ],
        [
          "Okuler",
          "Lensa terdekat dengan mata."
        ],
        [
          "Jarak fokus",
          "Jarak dari lensa tipis ke titik kumpul sinar yang sejajar sumbu."
        ]
      ]
    },
    misconceptions: {
      en: [
        [
          "A negative magnification means a smaller image.",
          "The sign gives orientation. Compare magnitudes for size."
        ],
        [
          "Parallel rays always travel horizontally.",
          "A point off the axis can produce a tilted parallel bundle."
        ]
      ],
      id: [
        [
          "Perbesaran negatif berarti bayangan lebih kecil.",
          "Tanda menyatakan orientasi. Bandingkan nilai mutlak untuk ukuran."
        ],
        [
          "Sinar sejajar selalu mendatar.",
          "Titik di luar sumbu bisa menghasilkan berkas sejajar yang miring."
        ]
      ]
    },
    realWorld: {
      en: [
        "Astronomical telescopes collect light from distant objects.",
        "A microscope separates the roles of forming a real image and viewing it under a larger angle."
      ],
      id: [
        "Teropong astronomi mengumpulkan cahaya benda jauh.",
        "Mikroskop memisahkan tugas membentuk bayangan nyata dan melihatnya dengan sudut lebih besar."
      ]
    },
    questions: {
      en: [
        {
          q: "Why is the telescope inverted?",
          a: "Its objective forms an inverted image and this eyepiece preserves that orientation."
        },
        {
          q: "Does the picture show true angles?",
          a: "No. Heights are enlarged so you can follow the rays."
        }
      ],
      id: [
        {
          q: "Mengapa bayangan teropong terbalik?",
          a: "Objektif membuat bayangan terbalik dan okuler mempertahankan orientasinya."
        },
        {
          q: "Apakah sudut gambar sesuai ukuran asli?",
          a: "Tidak. Tinggi diperbesar agar kamu dapat mengikuti sinar."
        }
      ]
    },
    quiz: {
      en: [
        {
          q: "A 20 cm objective and 4 cm eyepiece form a relaxed telescope. What is M?",
          options: [
            {
              text: "+5×",
              why: "The image is inverted."
            },
            {
              text: "−0.2×",
              why: "The focal lengths are reversed."
            },
            {
              text: "−5×",
              why: "Use −20/4.",
              right: true
            }
          ]
        },
        {
          q: "A new 5 cm magnifier is used with a 25 cm near point. Find its relaxed power.",
          options: [
            {
              text: "5×",
              why: "Use 25/5.",
              right: true
            },
            {
              text: "6×",
              why: "Adding one assumes a final image at the near point."
            },
            {
              text: "0.2×",
              why: "Divide viewing distance by focal length."
            }
          ]
        },
        {
          q: "What should rays from one point do after the eyepiece for a relaxed eye?",
          options: [
            {
              text: "Meet at 25 cm",
              why: "That would require a different adjustment."
            },
            {
              text: "Stay parallel",
              why: "The final image is at infinity.",
              right: true
            },
            {
              text: "Return through the objective",
              why: "Light travels towards the eye."
            }
          ]
        }
      ],
      id: [
        {
          q: "Objektif 20 cm dan okuler 4 cm membentuk teropong tanpa akomodasi. Berapa M?",
          options: [
            {
              text: "+5×",
              why: "Bayangannya terbalik."
            },
            {
              text: "−0,2×",
              why: "Urutan fokus tertukar."
            },
            {
              text: "−5×",
              why: "Gunakan −20/4.",
              right: true
            }
          ]
        },
        {
          q: "Lup baru berfokus 5 cm dipakai dengan titik dekat 25 cm. Berapa perbesaran tanpa akomodasi?",
          options: [
            {
              text: "5×",
              why: "Pakai 25/5.",
              right: true
            },
            {
              text: "6×",
              why: "Tambahan satu berlaku jika bayangan akhir di titik dekat."
            },
            {
              text: "0,2×",
              why: "Bagi jarak pandang dengan jarak fokus."
            }
          ]
        },
        {
          q: "Bagaimana sinar dari satu titik setelah melewati okuler untuk mata tanpa akomodasi?",
          options: [
            {
              text: "Bertemu pada 25 cm",
              why: "Itu perlu setelan berbeda."
            },
            {
              text: "Tetap sejajar",
              why: "Bayangan akhir di tak hingga.",
              right: true
            },
            {
              text: "Kembali melalui objektif",
              why: "Cahaya merambat ke mata."
            }
          ]
        }
      ]
    },
    teacher: {
      en: {
        goal: "Relate angular magnification to the focal lengths of converging lenses.",
        time: "25 minutes",
        before: "Identify the lens nearest the viewer and mark the direction of travel.",
        during: "Keep the objective fixed. Have learners tabulate both M and spacing.",
        after: "Compare the function of the eyepiece with a single magnifier.",
        answers: [
          "At 2 and 4 cm the telescope gives −10× and −5×. At 3 and 6 cm it gives −6.67× and −3.33×.",
          "The 4 cm loupe gives +6.25×. Telescope spacing is 24 cm.",
          "For the microscope u = 5.33 cm, so M = −3 × 6.25 = −18.75× versus −5×."
        ],
        listen: "A negative magnification means a smaller image. → The sign gives orientation. Compare magnitudes for size.",
        oneDevice: "Project one setting and ask students to trace a different ray each."
      },
      id: {
        goal: "Hubungkan perbesaran sudut dengan jarak fokus lensa cembung.",
        time: "25 menit",
        before: "Tentukan lensa terdekat dengan pengamat dan arah rambat sinar.",
        during: "Pertahankan objektif. Minta siswa mencatat M dan jarak lensa.",
        after: "Bandingkan fungsi okuler dengan lup tunggal.",
        answers: [
          "Pada 2 dan 4 cm teropong memberi −10× dan −5×. Pada 3 dan 6 cm diperoleh −6,67× dan −3,33×.",
          "Lup 4 cm memberi +6,25×. Jarak lensa teropong 24 cm.",
          "Untuk mikroskop u = 5,33 cm sehingga M = −3 × 6,25 = −18,75× dibandingkan −5×."
        ],
        listen: "Perbesaran negatif berarti bayangan lebih kecil. → Tanda menyatakan orientasi. Bandingkan nilai mutlak untuk ukuran.",
        oneDevice: "Tampilkan satu setelan dan minta siswa menelusuri sinar berbeda."
      }
    }
  }
};
