export default {
  objectives: {
    "en": [
      "Use measurements to distinguish a faster response from a higher starting level.",
      "Test whether the identity of a previous antigen matters."
    ],
    "id": [
      "Gunakan hasil pengukuran untuk membedakan respons yang lebih cepat dari kadar awal yang lebih tinggi.",
      "Uji apakah jenis antigen pada paparan sebelumnya berpengaruh."
    ]
  },
  tryThis: {
    "en": [
      "Predict which history will give the largest rise by day 2. Explain your choice.",
      "Compare all four histories at days 0, 2, 6 and 12. Subtract the starting reading before comparing rises.",
      "Sample X reads 2 on day 0 and 6 on day 2. Which histories fit? Can you identify just one?"
    ],
    "id": [
      "Duga riwayat mana yang memberi kenaikan terbesar pada hari ke-2. Jelaskan pilihanmu.",
      "Bandingkan keempat riwayat pada hari 0, 2, 6 dan 12. Kurangi nilai awal sebelum membandingkan kenaikan.",
      "Sampel X menunjukkan 2 pada hari 0 dan 6 pada hari 2. Riwayat mana yang cocok? Dapatkah kamu menentukan satu saja?"
    ]
  },
  learn: {
    background: {
      "en": [
        "Innate defences respond quickly. In the adaptive response, a B cell that recognises an antigen can multiply with help from helper T cells. Some descendants become antibody-secreting plasma cells. Others become memory B cells.",
        "Long-lived plasma cells can maintain existing antibody. Memory B cells can respond to a matching antigen later. That distinction is why the graph shows both the total reading and its rise since day 0.",
        "A and B are fictional, unrelated antigens. Every trial starts with A. The test detects only antibodies against A. For comparison we gave vaccination and prior exposure to A the same curve. These are constructed examples. Real histories and protection vary."
      ],
      "id": [
        "Pertahanan bawaan merespons dengan cepat. Pada respons adaptif, sel B yang mengenali antigen dapat memperbanyak diri dengan bantuan sel T penolong. Sebagian keturunannya menjadi sel plasma penghasil antibodi. Sebagian lagi menjadi sel B memori.",
        "Sel plasma berumur panjang dapat mempertahankan kadar antibodi. Sel B memori dapat merespons antigen yang cocok di kemudian hari. Karena itu grafik menunjukkan kadar total dan kenaikannya sejak hari 0.",
        "A dan B adalah antigen rekaan yang tidak berkerabat. Setiap percobaan dimulai dengan A. Uji hanya mendeteksi antibodi terhadap A. Untuk perbandingan, kurva vaksinasi dan paparan A sebelumnya dibuat sama. Ini contoh rekaan. Riwayat dan perlindungan sebenarnya beragam."
      ]
    },
    figure: {
      caption: {
        "en": "A sketch of two encounters with the same antigen. The second rise can start sooner and reach a higher peak. Read numerical values from the experiment.",
        "id": "Skema dua paparan antigen yang sama. Kenaikan kedua dapat dimulai lebih cepat dan mencapai puncak lebih tinggi. Baca angka dari percobaan."
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Primary and secondary antibody response curves', 'Kurva respons antibodi primer dan sekunder')}">
  <style>text{font:11px system-ui,sans-serif;fill:currentColor}.s{font:9.5px system-ui,sans-serif;fill:currentColor;opacity:.8}.ax{stroke:currentColor;stroke-width:1.2;fill:none}.g{stroke:currentColor;stroke-width:.6;opacity:.3}</style>
  <line x1="40" y1="200" x2="340" y2="200" class="ax"/>
  <line x1="40" y1="200" x2="40" y2="20" class="ax"/>
  <text x="190" y="228" text-anchor="middle">${L('time (days)', 'waktu (hari)')}</text>
  <text x="14" y="110" transform="rotate(-90 14 110)" text-anchor="middle">${L('antibody concentration', 'konsentrasi antibodi')}</text>
  <line x1="40" y1="140" x2="340" y2="140" class="g"/><line x1="40" y1="80" x2="340" y2="80" class="g"/>
  <path d="M40 200 L60 200 C70 200 75 196 85 184 C95 172 100 162 110 160 C120 160 135 175 160 190 C175 198 185 200 190 200" fill="none" stroke="#facc15" stroke-width="2.4"/>
  <path d="M200 200 L204 200 C208 190 212 150 218 100 C222 60 226 40 232 36 C240 32 260 60 290 100 C310 125 330 140 340 146" fill="none" stroke="#facc15" stroke-width="2.4"/>
  <path d="M60 212 L55 220 L65 220 Z" fill="#ef4444"/><text x="60" y="213" text-anchor="middle" class="s" dy="-4">${L('1st exposure', 'paparan 1')}</text>
  <path d="M204 212 L199 220 L209 220 Z" fill="#ef4444"/><text x="204" y="213" text-anchor="middle" class="s" dy="-4">${L('2nd exposure', 'paparan 2')}</text>
  <text x="110" y="150" text-anchor="middle" class="s" fill="#facc15">${L('primary: peak ~day 12', 'primer: puncak ~hari 12')}</text>
  <text x="258" y="30" class="s" fill="#facc15">${L('faster recall', 'respons lebih cepat')}</text>
  <text x="56" y="30" class="s">${L('memory cells form →', 'sel memori terbentuk →')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      "en": [
        "Memory can persist even as antibody levels fall.",
        "Compare the same antibody at the same time after exposure.",
        "A detection rule is a choice about measurement. It does not define protection."
      ],
      "id": [
        "Memori dapat bertahan meskipun kadar antibodi turun.",
        "Bandingkan antibodi yang sama pada selang waktu yang sama sejak paparan.",
        "Aturan deteksi adalah pilihan pengukuran. Aturan ini tidak menentukan perlindungan."
      ]
    },
    vocabulary: {
      en: [
        ['Antigen', 'A molecule, usually a protein on a pathogen, that is recognised by lymphocyte receptors and antibodies.'],
        ['Phagocyte', 'A white blood cell (neutrophil, macrophage) that engulfs and digests microbes; part of the innate response.'],
        ['Helper T cell', 'A lymphocyte that recognises presented antigen and releases cytokines that activate B cells and other T cells.'],
        ['Clonal selection', 'Activation and repeated division of only those lymphocytes whose receptors fit the antigen.'],
        ['Plasma cell', 'A short-lived B-cell descendant that secretes large amounts of antibody.'],
        ['Memory cell', 'A long-lived lymphocyte left after a response that allows a faster, stronger secondary response.'],
        ['Antibody (immunoglobulin)', 'A protein that binds a particular target and can help block or clear it.'],
        ['Vaccine', 'A preparation that trains the immune system to recognise a target.'],
      ],
      id: [
        ['Antigen', 'Molekul, biasanya protein pada patogen, yang dikenali reseptor limfosit dan antibodi.'],
        ['Fagosit', 'Sel darah putih (neutrofil, makrofag) yang menelan dan mencerna mikrob; bagian dari respons bawaan.'],
        ['Sel T penolong', 'Limfosit yang mengenali antigen yang dipresentasikan dan melepaskan sitokin yang mengaktifkan sel B dan sel T lain.'],
        ['Seleksi klonal', 'Aktivasi dan pembelahan berulang hanya pada limfosit yang reseptornya cocok dengan antigen.'],
        ['Sel plasma', 'Turunan sel B berumur pendek yang menyekresi antibodi dalam jumlah besar.'],
        ['Sel memori', 'Limfosit berumur panjang yang tersisa setelah respons dan memungkinkan respons sekunder yang lebih cepat dan kuat.'],
        ['Antibodi (imunoglobulin)', 'Protein yang mengikat sasaran tertentu dan dapat membantu menghambat atau menyingkirkannya.'],
        ['Vaksin', 'Sediaan yang melatih sistem imun untuk mengenali sasaran.'],
      ],
    },
    misconceptions: {
      "en": [
        [
          "Any earlier antigen will do.",
          "The control with B tests specificity. This model assumes no cross-recognition."
        ],
        [
          "A zero reading rules out memory.",
          "The test measures antibodies. It does not count memory cells."
        ]
      ],
      "id": [
        [
          "Semua antigen sebelumnya sama saja.",
          "Kontrol B menguji kekhususan. Model ini menganggap tidak ada pengenalan silang."
        ],
        [
          "Hasil nol meniadakan memori.",
          "Uji ini mengukur antibodi. Sel memori tidak dihitung."
        ]
      ]
    },
    realWorld: {
      "en": [
        "A vaccine can present an antigen or give cells instructions to make it.",
        "A laboratory test has a detection limit. Two tests can register a rise on different days."
      ],
      "id": [
        "Vaksin dapat menyajikan antigen atau memberi sel petunjuk untuk membuatnya.",
        "Uji laboratorium memiliki batas deteksi. Dua uji dapat mencatat kenaikan pada hari yang berbeda."
      ]
    },
    questions: {
      "en": [
        {
          "q": "When does the rise first reach 2 units?",
          "a": "Day 6 for first exposure or previous B. Day 2 for previous A or vaccination against A. Day 0 is a baseline, even when it reads 2."
        },
        {
          "q": "How do the peaks compare after subtracting the baseline?",
          "a": "The first rise peaks at 10 on day 12. With prior A the total peaks at 34 on day 6, so the rise is 34 − 2 = 32 units."
        },
        {
          "q": "A new test shows 8 units initially and 11 on day 2. Is that a bigger rise than prior A?",
          "a": "No. The rise is 3 units compared with 4 for prior A. The higher total hides a smaller rise."
        }
      ],
      "id": [
        {
          "q": "Kapan kenaikan pertama kali mencapai 2 unit?",
          "a": "Hari 6 untuk paparan pertama atau riwayat B. Hari 2 untuk riwayat A atau vaksinasi terhadap A. Hari 0 tetap acuan meskipun terbaca 2."
        },
        {
          "q": "Bagaimana perbandingan puncak setelah dikurangi nilai awal?",
          "a": "Kenaikan pertama memuncak pada 10 di hari 12. Dengan riwayat A, total memuncak pada 34 di hari 6 sehingga kenaikannya 34 − 2 = 32 unit."
        },
        {
          "q": "Uji baru menunjukkan 8 unit pada awal dan 11 pada hari 2. Apakah kenaikannya lebih besar daripada riwayat A?",
          "a": "Tidak. Kenaikannya 3 unit sedangkan riwayat A naik 4 unit. Total yang lebih tinggi menyamarkan kenaikan yang lebih kecil."
        }
      ]
    },
    quiz: {
      "en": [
        {
          "q": "Prior A gives 2 then 6. What is the rise?",
          "options": [
            {
              "text": "2",
              "why": "That is the starting value."
            },
            {
              "text": "6",
              "why": "That is the total."
            },
            {
              "text": "4",
              "why": "Subtract the starting value.",
              "right": true
            }
          ]
        },
        {
          "q": "Which control tests specificity?",
          "options": [
            {
              "text": "Previous B",
              "why": "Prior exposure remains but the antigen changes.",
              "right": true
            },
            {
              "text": "Another day with A",
              "why": "That changes time."
            },
            {
              "text": "A higher detection limit",
              "why": "That changes the measurement rule."
            }
          ]
        },
        {
          "q": "What would low antibody today establish?",
          "options": [
            {
              "text": "No memory",
              "why": "The test misses memory cells."
            },
            {
              "text": "A low reading for this antibody",
              "why": "Other immune components are unmeasured.",
              "right": true
            },
            {
              "text": "Certain illness",
              "why": "The model has no illness outcome."
            }
          ]
        }
      ],
      "id": [
        {
          "q": "Riwayat A memberi 2 lalu 6. Berapa kenaikannya?",
          "options": [
            {
              "text": "2",
              "why": "Itu nilai awal."
            },
            {
              "text": "6",
              "why": "Itu total."
            },
            {
              "text": "4",
              "why": "Kurangi nilai awal.",
              "right": true
            }
          ]
        },
        {
          "q": "Kontrol mana yang menguji kekhususan?",
          "options": [
            {
              "text": "Riwayat B",
              "why": "Ada paparan sebelumnya tetapi antigennya berubah.",
              "right": true
            },
            {
              "text": "Hari lain dengan A",
              "why": "Itu mengubah waktu."
            },
            {
              "text": "Batas deteksi lebih tinggi",
              "why": "Itu mengubah aturan pengukuran."
            }
          ]
        },
        {
          "q": "Apa arti kadar antibodi rendah hari ini?",
          "options": [
            {
              "text": "Tidak ada memori",
              "why": "Uji tidak menghitung sel memori."
            },
            {
              "text": "Kadar antibodi ini rendah",
              "why": "Komponen imun lain tidak diukur.",
              "right": true
            },
            {
              "text": "Pasti sakit",
              "why": "Model tidak menentukan apakah orang sakit."
            }
          ]
        }
      ]
    },
    teacher: {
      "en": {
        "goal": "Use measurements to distinguish a faster response from a higher starting level.",
        "time": "15–20 min",
        "before": "Predict which history will give the largest rise by day 2. Explain your choice.",
        "during": "Compare all four histories at days 0, 2, 6 and 12. Subtract the starting reading before comparing rises.",
        "after": "Request a control and a limitation before accepting a claim about memory.",
        "answers": [
          "Day 6 for first exposure or previous B. Day 2 for previous A or vaccination against A. Day 0 is a baseline, even when it reads 2.",
          "The first rise peaks at 10 on day 12. With prior A the total peaks at 34 on day 6, so the rise is 34 − 2 = 32 units.",
          "No. The rise is 3 units compared with 4 for prior A. The higher total hides a smaller rise.",
          "Both prior A and vaccination against A fit X. The two curves are identical by design."
        ],
        "listen": "Listen for baseline subtraction and antigen specificity. Use fictional histories only.",
        "oneDevice": "Assign each group a history. Share readings for identical days and compare on paper."
      },
      "id": {
        "goal": "Gunakan hasil pengukuran untuk membedakan respons yang lebih cepat dari kadar awal yang lebih tinggi.",
        "time": "15–20 menit",
        "before": "Duga riwayat mana yang memberi kenaikan terbesar pada hari ke-2. Jelaskan pilihanmu.",
        "during": "Bandingkan keempat riwayat pada hari 0, 2, 6 dan 12. Kurangi nilai awal sebelum membandingkan kenaikan.",
        "after": "Minta satu kontrol dan satu keterbatasan sebelum menerima kesimpulan tentang memori.",
        "answers": [
          "Hari 6 untuk paparan pertama atau riwayat B. Hari 2 untuk riwayat A atau vaksinasi terhadap A. Hari 0 tetap acuan meskipun terbaca 2.",
          "Kenaikan pertama memuncak pada 10 di hari 12. Dengan riwayat A, total memuncak pada 34 di hari 6 sehingga kenaikannya 34 − 2 = 32 unit.",
          "Tidak. Kenaikannya 3 unit sedangkan riwayat A naik 4 unit. Total yang lebih tinggi menyamarkan kenaikan yang lebih kecil.",
          "Riwayat A dan vaksinasi untuk A sama-sama cocok dengan X. Kedua kurva sengaja dibuat sama."
        ],
        "listen": "Perhatikan pengurangan nilai awal dan kekhususan antigen. Gunakan riwayat rekaan saja.",
        "oneDevice": "Beri tiap kelompok satu riwayat. Bagikan data hari yang sama lalu bandingkan di kertas."
      }
    },
  },
};
