export default {
  objectives: {
    "en": [
      "Use two curves and liver storage to explain negative feedback.",
      "Distinguish the highest value from the last reading."
    ],
    "id": [
      "Gunakan dua kurva dan cadangan hati untuk menjelaskan umpan balik negatif.",
      "Bedakan nilai tertinggi dari pembacaan terakhir."
    ]
  },
  tryThis: {
    "en": [
      "Predict what reducing the insulin response will do to the peak after the same 30 g input.",
      "At rest, compare the two responses at 15, 30 and 180 minutes. Then test activity with zero input and the reference response.",
      "An unknown rest trial used 30 g. The store ends at 85.86 g after 180 minutes. Which response fits? Check using a second reading."
    ],
    "id": [
      "Duga pengaruh pengurangan respons insulin pada puncak setelah masukan 30 g yang sama.",
      "Saat istirahat, bandingkan kedua respons pada menit 15, 30 dan 180. Lalu uji aktivitas dengan masukan nol dan respons acuan.",
      "Percobaan X memakai 30 g saat istirahat. Cadangan akhir 85,86 g setelah 180 menit. Respons mana yang cocok? Periksa dengan data kedua."
    ]
  },
  learn: {
    background: {
      "en": [
        "After absorption, rising blood glucose stimulates pancreatic beta cells to release insulin. Insulin promotes uptake in muscle and fat, encourages storage as glycogen and reduces glucose output from the liver.",
        "When glucose falls, glucagon from alpha cells helps the liver release glucose. This model uses only the store for that release. A real liver can also make new glucose. The two plotted signals represent increases above a resting background. Zero means no extra signal.",
        "The model starts at 5 mmol/L in a 15 L distribution volume with 80 g stored as glucose equivalents. Each minute some input leaves the gut. Uptake, storage and release change the circulating amount. The reduced setting uses one fifth of the usual signal target for the same rise. These invented settings cannot diagnose diabetes or guide treatment."
      ],
      "id": [
        "Setelah penyerapan, kenaikan glukosa darah merangsang sel beta pankreas untuk melepaskan insulin. Insulin mendorong penyerapan oleh otot dan jaringan lemak, penyimpanan sebagai glikogen serta mengurangi pelepasan glukosa oleh hati.",
        "Saat glukosa turun, glukagon dari sel alfa membantu hati melepaskan glukosa. Model hanya memakai cadangan untuk pelepasan itu. Hati sebenarnya juga dapat membuat glukosa baru. Kedua sinyal menunjukkan kenaikan dari keadaan istirahat. Nol berarti tidak ada tambahan sinyal.",
        "Model dimulai pada 5 mmol/L dalam volume distribusi 15 L dengan cadangan setara 80 g glukosa. Tiap menit sebagian masukan meninggalkan usus. Penyerapan oleh sel, penyimpanan dan pelepasan mengubah jumlah yang beredar. Pada pengaturan berkurang, target sinyal menjadi seperlima acuan untuk kenaikan yang sama. Pengaturan rekaan ini tidak dapat mendiagnosis diabetes atau menentukan pengobatan."
      ]
    },
    figure: {
      caption: {
        "en": "Two feedback paths. A rise can stimulate insulin release. A fall can stimulate glucagon release. Each response tends to oppose the initial change.",
        "id": "Dua jalur umpan balik. Kenaikan dapat merangsang pelepasan insulin. Penurunan dapat merangsang pelepasan glukagon. Tiap respons cenderung melawan perubahan awal."
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Insulin and glucagon feedback loop', 'Lingkar umpan balik insulin dan glukagon')}">
  <style>text{font:11px system-ui,sans-serif;fill:currentColor}.s{font:9.5px system-ui,sans-serif;fill:currentColor;opacity:.85}.b{fill:none;stroke:currentColor;stroke-width:1.2}.f{fill:none;stroke-width:2;stroke-linecap:round}</style>
  <defs>
    <marker id="mi" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7 z" fill="#38bdf8"/></marker>
    <marker id="mg" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7 z" fill="#f59e0b"/></marker>
  </defs>
  <rect x="130" y="100" width="100" height="40" rx="8" fill="#22c55e" opacity=".2" stroke="#22c55e"/>
  <text x="180" y="117" text-anchor="middle">${L('Blood glucose', 'Glukosa darah')}</text>
  <text x="180" y="131" text-anchor="middle" class="s">${L('feedback', 'umpan balik')}</text>
  <rect x="20" y="20" width="110" height="34" rx="6" class="b"/>
  <text x="75" y="34" text-anchor="middle">${L('Glucose HIGH', 'Glukosa TINGGI')}</text>
  <text x="75" y="47" text-anchor="middle" class="s">${L('after a meal', 'setelah makan')}</text>
  <rect x="230" y="20" width="110" height="34" rx="6" fill="#38bdf8" opacity=".2" stroke="#38bdf8"/>
  <text x="285" y="34" text-anchor="middle">${L('Pancreas β cells', 'Sel β pankreas')}</text>
  <text x="285" y="47" text-anchor="middle" class="s">${L('release INSULIN', 'melepaskan INSULIN')}</text>
  <path d="M130 37 L224 37" class="f" stroke="#38bdf8" marker-end="url(#mi)"/>
  <path d="M285 54 C285 80 250 90 232 100" class="f" stroke="#38bdf8" marker-end="url(#mi)"/>
  <text x="262" y="78" class="s" fill="#38bdf8">${L('cells take up glucose;', 'sel menyerap glukosa;')}</text>
  <text x="262" y="90" class="s" fill="#38bdf8">${L('liver: glucose → glycogen', 'hati: glukosa → glikogen')}</text>
  <text x="300" y="112" class="s" fill="#38bdf8">${L('glucose falls', 'glukosa turun')}</text>
  <path d="M130 108 C100 90 80 70 75 54" class="f" stroke="currentColor" opacity=".5" stroke-dasharray="3 3" marker-end="url(#mi)"/>
  <rect x="20" y="186" width="110" height="34" rx="6" class="b"/>
  <text x="75" y="200" text-anchor="middle">${L('Glucose LOW', 'Glukosa RENDAH')}</text>
  <text x="75" y="213" text-anchor="middle" class="s">${L('fasting, exercise', 'puasa, olahraga')}</text>
  <rect x="230" y="186" width="110" height="34" rx="6" fill="#f59e0b" opacity=".2" stroke="#f59e0b"/>
  <text x="285" y="200" text-anchor="middle">${L('Pancreas α cells', 'Sel α pankreas')}</text>
  <text x="285" y="213" text-anchor="middle" class="s">${L('release GLUCAGON', 'melepaskan GLUKAGON')}</text>
  <path d="M130 203 L224 203" class="f" stroke="#f59e0b" marker-end="url(#mg)"/>
  <path d="M285 186 C285 160 250 150 232 140" class="f" stroke="#f59e0b" marker-end="url(#mg)"/>
  <text x="262" y="158" class="s" fill="#f59e0b">${L('liver: glycogen → glucose', 'hati: glikogen → glukosa')}</text>
  <text x="300" y="132" class="s" fill="#f59e0b">${L('glucose rises', 'glukosa naik')}</text>
  <path d="M130 132 C100 150 80 170 75 186" class="f" stroke="currentColor" opacity=".5" stroke-dasharray="3 3" marker-end="url(#mg)"/>
  <text x="180" y="12" text-anchor="middle" class="s">${L('negative feedback: the response reverses the change', 'umpan balik negatif: respons membalikkan perubahan')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      "en": [
        "Negative feedback can act with a delay.",
        "A concentration and a stored mass have different units.",
        "Compare the same time window and change one input."
      ],
      "id": [
        "Umpan balik negatif dapat bekerja dengan jeda.",
        "Konsentrasi dan massa cadangan mempunyai satuan berbeda.",
        "Bandingkan selang waktu yang sama dan ubah satu masukan."
      ]
    },
    vocabulary: {
      en: [
        ['Homeostasis', 'Keeping internal conditions, such as blood glucose, within a narrow range despite external changes.'],
        ['Negative feedback', 'A control loop in which the response reduces the original change, returning the variable towards its set point.'],
        ['Insulin', 'Hormone from pancreatic β cells that lowers blood glucose by stimulating uptake and glycogen synthesis.'],
        ['Glucagon', 'Hormone from pancreatic α cells that raises blood glucose by stimulating glycogen breakdown and gluconeogenesis.'],
        ['Glycogen', 'A branched polymer of glucose stored in the liver and muscles; the liver\'s store is about 100 g.'],
        ['Hypoglycaemia', 'Abnormally low blood glucose.'],
        ['Type 1 diabetes', 'An autoimmune condition in which the pancreas makes little or no insulin.'],
      ],
      id: [
        ['Homeostasis', 'Menjaga kondisi internal, seperti glukosa darah, dalam rentang sempit meski lingkungan berubah.'],
        ['Umpan balik negatif', 'Lingkar kendali ketika respons mengurangi perubahan awal, mengembalikan variabel ke titik acuannya.'],
        ['Insulin', 'Hormon dari sel β pankreas yang menurunkan glukosa darah dengan merangsang penyerapan dan sintesis glikogen.'],
        ['Glukagon', 'Hormon dari sel α pankreas yang menaikkan glukosa darah dengan merangsang pemecahan glikogen dan glukoneogenesis.'],
        ['Glikogen', 'Polimer bercabang dari glukosa yang disimpan di hati dan otot; simpanan hati sekitar 100 g.'],
        ['Hipoglikemia', 'Kadar glukosa darah yang terlalu rendah.'],
        ['Diabetes tipe 1', 'Kondisi autoimun ketika pankreas menghasilkan sedikit insulin atau tidak sama sekali.'],
      ],
    },
    misconceptions: {
      "en": [
        [
          "Stable means perfectly flat.",
          "Delayed feedback allows a temporary rise or fall."
        ],
        [
          "A smaller signal means a smaller glucose peak.",
          "Less insulin action can leave more glucose in circulation."
        ]
      ],
      "id": [
        [
          "Stabil berarti selalu datar.",
          "Umpan balik dengan jeda memungkinkan kenaikan atau penurunan sementara."
        ],
        [
          "Sinyal lebih kecil berarti puncak glukosa lebih kecil.",
          "Kerja insulin yang lebih kecil dapat menyisakan lebih banyak glukosa dalam peredaran."
        ]
      ]
    },
    realWorld: {
      "en": [
        "Muscles can increase glucose uptake during activity. Actual responses vary with circumstances.",
        "In type 1 diabetes the immune system attacks insulin-producing cells. The reduced setting isolates one effect and cannot represent an individual."
      ],
      "id": [
        "Otot dapat meningkatkan penyerapan glukosa saat beraktivitas. Respons sebenarnya bergantung pada keadaan.",
        "Pada diabetes tipe 1 sistem imun menyerang sel penghasil insulin. Pengaturan berkurang memisahkan satu efek dan tidak mewakili seseorang."
      ]
    },
    questions: {
      "en": [
        {
          "q": "What changes at rest with 30 g when the insulin response is reduced?",
          "a": "The peak moves from about 7.09 mmol/L at minute 15 to 8.35 at minute 28. At minute 180 the stores are 89.87 and 85.86 g respectively."
        },
        {
          "q": "With zero input and the reference response, what supports glucose during activity?",
          "a": "Glucose dips to about 4.55 mmol/L. The extra glucagon signal rises and the store falls from 80 to about 72.94 g by minute 180. At rest it stays at 80 g."
        },
        {
          "q": "If 2.7 g entered the 15 L pool instantly with no removal, how much would concentration rise? Use 0.18 g per mmol.",
          "a": "2.7 ÷ 0.18 = 15 mmol. Divide by 15 L to get 1 mmol/L. In the experiment absorption and removal overlap."
        }
      ],
      "id": [
        {
          "q": "Apa yang berubah saat istirahat dengan 30 g jika respons insulin berkurang?",
          "a": "Puncak bergeser dari sekitar 7,09 mmol/L pada menit 15 ke 8,35 pada menit 28. Pada menit 180 cadangannya berturut-turut 89,87 dan 85,86 g."
        },
        {
          "q": "Dengan masukan nol dan respons acuan, apa yang menopang glukosa selama aktivitas?",
          "a": "Glukosa turun hingga sekitar 4,55 mmol/L. Tambahan sinyal glukagon naik dan cadangan turun dari 80 ke sekitar 72,94 g pada menit 180. Saat istirahat cadangan tetap 80 g."
        },
        {
          "q": "Jika 2,7 g langsung masuk ke wadah 15 L tanpa ada yang keluar, berapa kenaikan konsentrasi? Gunakan 0,18 g per mmol.",
          "a": "2,7 ÷ 0,18 = 15 mmol. Bagi dengan 15 L sehingga hasilnya 1 mmol/L. Dalam percobaan penyerapan dan pengeluaran berlangsung bersamaan."
        }
      ]
    },
    quiz: {
      "en": [
        {
          "q": "Which 30 g rest trial peaks later?",
          "options": [
            {
              "text": "Reference",
              "why": "It peaks near minute 15."
            },
            {
              "text": "Reduced response",
              "why": "Its peak is near minute 28.",
              "right": true
            },
            {
              "text": "Both at minute 180",
              "why": "The last point need not be the peak."
            }
          ]
        },
        {
          "q": "Glucose falls while muscles take up more. What can oppose this?",
          "options": [
            {
              "text": "Release from liver stores",
              "why": "Glucose returns to circulation.",
              "right": true
            },
            {
              "text": "More storage",
              "why": "This removes circulating glucose."
            },
            {
              "text": "Stopping release",
              "why": "This removes a source."
            }
          ]
        },
        {
          "q": "Two curves end together. What else would test whether they behaved alike?",
          "options": [
            {
              "text": "Only the final minute",
              "why": "It misses earlier differences."
            },
            {
              "text": "The line colour",
              "why": "Colour labels a series."
            },
            {
              "text": "Peak height and timing",
              "why": "Different paths can end together.",
              "right": true
            }
          ]
        }
      ],
      "id": [
        {
          "q": "Percobaan istirahat 30 g mana yang memuncak lebih lambat?",
          "options": [
            {
              "text": "Acuan",
              "why": "Puncaknya sekitar menit 15."
            },
            {
              "text": "Respons berkurang",
              "why": "Puncaknya sekitar menit 28.",
              "right": true
            },
            {
              "text": "Keduanya pada menit 180",
              "why": "Titik terakhir belum tentu puncak."
            }
          ]
        },
        {
          "q": "Glukosa turun saat otot menyerap lebih banyak. Apa yang dapat melawan penurunan?",
          "options": [
            {
              "text": "Pelepasan dari cadangan hati",
              "why": "Glukosa kembali ke peredaran.",
              "right": true
            },
            {
              "text": "Penyimpanan bertambah",
              "why": "Ini mengurangi glukosa yang beredar."
            },
            {
              "text": "Pelepasan berhenti",
              "why": "Ini menghilangkan sumber."
            }
          ]
        },
        {
          "q": "Dua kurva berakhir bersama. Apa lagi yang perlu diuji untuk membandingkan keduanya?",
          "options": [
            {
              "text": "Hanya menit terakhir",
              "why": "Perbedaan awal terlewat."
            },
            {
              "text": "Warna garis",
              "why": "Warna menandai seri."
            },
            {
              "text": "Tinggi dan waktu puncak",
              "why": "Lintasan berbeda dapat berakhir bersama.",
              "right": true
            }
          ]
        }
      ]
    },
    teacher: {
      "en": {
        "goal": "Use two curves and liver storage to explain negative feedback.",
        "time": "20 min",
        "before": "Predict what reducing the insulin response will do to the peak after the same 30 g input.",
        "during": "At rest, compare the two responses at 15, 30 and 180 minutes. Then test activity with zero input and the reference response.",
        "after": "Ask pairs to use units and explain how a change in stores supports their account.",
        "answers": [
          "The peak moves from about 7.09 mmol/L at minute 15 to 8.35 at minute 28. At minute 180 the stores are 89.87 and 85.86 g respectively.",
          "Glucose dips to about 4.55 mmol/L. The extra glucagon signal rises and the store falls from 80 to about 72.94 g by minute 180. At rest it stays at 80 g.",
          "2.7 ÷ 0.18 = 15 mmol. Divide by 15 L to get 1 mmol/L. In the experiment absorption and removal overlap.",
          "Trial X has the reduced response. Check its minute-28 peak of 8.35 mmol/L."
        ],
        "listen": "Use fictional inputs only. Reject dose or diet recommendations and avoid personal health disclosures.",
        "oneDevice": "Alternate the operator and recorder. Give another pair only the measurements and ask which trial produced them."
      },
      "id": {
        "goal": "Gunakan dua kurva dan cadangan hati untuk menjelaskan umpan balik negatif.",
        "time": "20 menit",
        "before": "Duga pengaruh pengurangan respons insulin pada puncak setelah masukan 30 g yang sama.",
        "during": "Saat istirahat, bandingkan kedua respons pada menit 15, 30 dan 180. Lalu uji aktivitas dengan masukan nol dan respons acuan.",
        "after": "Minta pasangan memakai satuan dan menjelaskan bagaimana perubahan cadangan mendukung jawaban.",
        "answers": [
          "Puncak bergeser dari sekitar 7,09 mmol/L pada menit 15 ke 8,35 pada menit 28. Pada menit 180 cadangannya berturut-turut 89,87 dan 85,86 g.",
          "Glukosa turun hingga sekitar 4,55 mmol/L. Tambahan sinyal glukagon naik dan cadangan turun dari 80 ke sekitar 72,94 g pada menit 180. Saat istirahat cadangan tetap 80 g.",
          "2,7 ÷ 0,18 = 15 mmol. Bagi dengan 15 L sehingga hasilnya 1 mmol/L. Dalam percobaan penyerapan dan pengeluaran berlangsung bersamaan.",
          "Percobaan X memakai respons berkurang. Periksa puncak 8,35 mmol/L pada menit 28."
        ],
        "listen": "Gunakan masukan rekaan saja. Hindari saran dosis atau diet dan jangan meminta data kesehatan pribadi.",
        "oneDevice": "Tukar peran pengatur dan pencatat. Berikan data saja kepada pasangan lain dan minta mereka mengenali percobaannya."
      }
    },
  },
};
