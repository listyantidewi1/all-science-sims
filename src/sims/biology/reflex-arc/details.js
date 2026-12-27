export default {
  objectives: {
    "en": [
      "Separate conduction time from synaptic and muscle delays in two simulated reflexes.",
      "Explain why responding to a screen is a different task from a spinal reflex."
    ],
    "id": [
      "Pisahkan waktu hantaran dari jeda di sinapsis dan otot pada dua simulasi refleks.",
      "Jelaskan mengapa menanggapi layar berbeda dari refleks spinal."
    ]
  },
  tryThis: {
    "en": [
      "Predict what will happen to knee reflex time if both speeds fall from 80 to 40 m/s.",
      "Record both knee trials. Keep 40 m/s, switch to the hand and account for each extra millisecond.",
      "A mystery knee trial takes 39.2 ms with a motor speed of 80 m/s. Find the sensory speed."
    ],
    "id": [
      "Duga perubahan waktu refleks lutut jika kedua kecepatan turun dari 80 ke 40 m/s.",
      "Catat kedua percobaan lutut. Pertahankan 40 m/s, pilih tangan dan jelaskan setiap tambahan waktu.",
      "Percobaan lutut X memerlukan 39,2 ms dengan kecepatan motorik 80 m/s. Temukan kecepatan sensorik."
    ]
  },
  learn: {
    background: {
      "en": [
        "A brief stretch activates muscle spindles in the quadriceps. A sensory neuron excites a motor neuron directly in the spinal cord. The muscle starts to contract. The drawing omits the inhibitory pathway to the opposing muscles.",
        "The hand example includes one interneuron. Actual withdrawal uses a network. Signals can reach the brain in parallel, and the brain can modulate a reflex. The longer route represents a voluntary response. Use the animation only. Never test with heat.",
        "Travel time in milliseconds is 1000 × distance in metres divided by speed in m/s. Each spinal synapse adds 0.7 ms, the hand relay adds 0.3 ms and activation at the muscle adds 1 ms. These are example values. The stopwatch does not include visible joint movement."
      ],
      "id": [
        "Regangan singkat mengaktifkan gelendong otot kuadriseps. Neuron sensorik langsung merangsang neuron motorik di sumsum tulang belakang. Otot mulai berkontraksi. Gambar menyederhanakan rangkaian dengan mengabaikan jalur penghambatan ke otot antagonis.",
        "Contoh tangan memakai satu interneuron. Gerak menarik tangan sebenarnya melibatkan jaringan neuron. Sinyal juga dapat menuju otak secara paralel dan otak dapat memodulasi refleks. Jalur panjang mewakili respons sadar. Gunakan animasi saja. Jangan menguji dengan panas.",
        "Waktu tempuh dalam milidetik sama dengan 1000 × jarak dalam meter dibagi kecepatan dalam m/s. Tiap sinapsis spinal menambah 0,7 ms, interneuron tangan menambah 0,3 ms dan aktivasi otot menambah 1 ms. Ini nilai contoh. Stopwatch tidak mencakup gerak sendi yang terlihat."
      ]
    },
    figure: {
      caption: {
        "en": "A sensory signal enters the spinal cord through the dorsal root. A relay activates a motor neuron that exits through the ventral root.",
        "id": "Sinyal sensorik masuk ke sumsum tulang belakang melalui akar dorsal. Interneuron mengaktifkan neuron motorik yang keluar lewat akar ventral."
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Reflex arc through a spinal cord cross-section', 'Lengkung refleks melalui penampang sumsum tulang belakang')}">
  <style>text{font:11px system-ui,sans-serif;fill:currentColor}.s{font:10px system-ui,sans-serif;fill:currentColor;opacity:.8}.m{fill:none;stroke:currentColor;stroke-width:1.2;opacity:.6}.n{fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}</style>
  <defs>
    <marker id="ao" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7 z" fill="#f59e0b"/></marker>
    <marker id="ab" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7 z" fill="#38bdf8"/></marker>
    <marker id="ap" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7 z" fill="#a78bfa"/></marker>
  </defs>
  <ellipse cx="100" cy="125" rx="78" ry="58" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <path d="M100 85 C70 80 72 110 60 118 C48 126 48 150 70 158 C84 164 92 150 100 150 C108 150 116 164 130 158 C152 150 152 126 140 118 C128 110 130 80 100 85 Z" fill="currentColor" opacity=".15" stroke="currentColor" stroke-width="1"/>
  <text x="100" y="60" text-anchor="middle" class="s">${L('dorsal (back)', 'dorsal (punggung)')}</text>
  <text x="100" y="200" text-anchor="middle" class="s">${L('ventral (front)', 'ventral (depan)')}</text>
  <text x="18" y="128" class="s">${L('grey', 'substansi')}</text>
  <text x="18" y="140" class="s">${L('matter', 'kelabu')}</text>
  <rect x="268" y="56" width="70" height="36" rx="6" fill="#f59e0b" opacity=".25" stroke="#f59e0b"/>
  <text x="303" y="78" text-anchor="middle">${L('skin receptor', 'reseptor kulit')}</text>
  <path d="M296 96 L300 104 L293 104 Z" fill="#ef4444"/>
  <text x="330" y="112" text-anchor="end" class="s">${L('heat', 'panas')}</text>
  <rect x="268" y="150" width="70" height="36" rx="12" fill="#38bdf8" opacity=".25" stroke="#38bdf8"/>
  <text x="303" y="172" text-anchor="middle">${L('muscle', 'otot')}</text>
  <path d="M268 74 C220 74 180 70 160 92 C150 102 140 110 128 118" class="n" stroke="#f59e0b" marker-end="url(#ao)"/>
  <circle cx="182" cy="76" r="5" fill="#f59e0b"/>
  <text x="182" y="66" text-anchor="middle" class="s">${L('sensory neuron', 'neuron sensorik')}</text>
  <path d="M124 120 C110 126 98 130 92 138" class="n" stroke="#a78bfa" marker-end="url(#ap)"/>
  <circle cx="110" cy="128" r="4" fill="#a78bfa"/>
  <text x="126" y="140" class="s" fill="#a78bfa">${L('interneuron', 'interneuron')}</text>
  <path d="M90 142 C120 160 150 160 170 158 C200 155 230 168 268 168" class="n" stroke="#38bdf8" marker-end="url(#ab)"/>
  <circle cx="88" cy="142" r="5" fill="#38bdf8"/>
  <text x="178" y="185" class="s" fill="#38bdf8">${L('motor neuron', 'neuron motorik')}</text>
  <path d="M120 116 C116 90 108 50 104 20" fill="none" stroke="#a78bfa" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#ap)"/>
  <text x="112" y="14" class="s">${L('to brain', 'ke otak')}</text>
  <text x="246" y="226" text-anchor="middle" class="s">${L('t = d / v for each neuron, + ~0.7 ms per synapse', 't = d / v untuk tiap neuron, + ~0,7 ms per sinapsis')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      "en": [
        "The two main fibres each span 0.6 m at the knee and 0.8 m in the hand example.",
        "Myelin and fibre diameter affect speed. A single speed cannot identify the fibre type.",
        "Slow motion changes viewing time only."
      ],
      "id": [
        "Kedua serabut utama masing-masing sepanjang 0,6 m pada lutut dan 0,8 m pada contoh tangan.",
        "Mielin dan diameter serabut memengaruhi kecepatan. Satu nilai kecepatan tidak cukup untuk menentukan jenis serabut.",
        "Gerak lambat hanya mengubah waktu penayangan."
      ]
    },
    vocabulary: {
      en: [
        ['Reflex arc', 'The pathway receptor → sensory neuron → spinal cord → motor neuron → effector that produces an automatic response.'],
        ['Receptor', 'A cell or nerve ending that converts a stimulus (stretch, heat, pressure) into nerve impulses.'],
        ['Effector', 'The muscle or gland that carries out the response.'],
        ['Interneuron', 'A short neuron inside the grey matter that links a sensory neuron to a motor neuron; present in polysynaptic reflexes.'],
        ['Synaptic delay', 'The 0.5–1 ms needed at each synapse for neurotransmitter to cross the gap and excite the next cell.'],
        ['Myelin', 'A fatty insulating sheath around an axon that greatly increases conduction speed.'],
        ['Conduction speed', 'Distance travelled by an impulse per second, 0.5–120 m/s depending on fibre diameter and myelination.'],
      ],
      id: [
        ['Lengkung refleks', 'Jalur reseptor → neuron sensorik → sumsum tulang belakang → neuron motorik → efektor yang menghasilkan respons otomatis.'],
        ['Reseptor', 'Sel atau ujung saraf yang mengubah rangsangan (regangan, panas, tekanan) menjadi impuls saraf.'],
        ['Efektor', 'Otot atau kelenjar yang melaksanakan respons.'],
        ['Interneuron', 'Neuron pendek di dalam substansi kelabu yang menghubungkan neuron sensorik dengan neuron motorik; ada pada refleks polisinaptik.'],
        ['Tundaan sinapsis', 'Waktu 0,5–1 ms yang diperlukan di tiap sinapsis agar neurotransmiter menyeberangi celah dan merangsang sel berikutnya.'],
        ['Mielin', 'Selubung lemak isolator di sekeliling akson yang sangat meningkatkan kecepatan hantaran.'],
        ['Kecepatan hantaran', 'Jarak yang ditempuh impuls per detik, 0,5–120 m/s bergantung pada diameter serabut dan mielinasi.'],
      ],
    },
    misconceptions: {
      "en": [
        [
          "The brain must first decide to withdraw.",
          "The spinal circuit can start the response while signals also travel to the brain."
        ],
        [
          "Halving speed doubles every delay.",
          "The fixed delays in this model stay the same."
        ]
      ],
      "id": [
        [
          "Otak harus memutuskan dulu untuk menarik tangan.",
          "Rangkaian spinal dapat memulai respons ketika sinyal juga merambat menuju otak."
        ],
        [
          "Mengurangi kecepatan menjadi separuh menggandakan semua jeda.",
          "Jeda tetap dalam model ini tidak berubah."
        ]
      ]
    },
    realWorld: {
      "en": [
        "A clinician uses a tendon reflex to examine part of a nerve circuit.",
        "A reaction game also involves vision, attention, a choice and device delay. Keep personal results private."
      ],
      "id": [
        "Tenaga kesehatan menggunakan refleks tendon untuk memeriksa sebagian rangkaian saraf.",
        "Permainan reaksi juga melibatkan penglihatan, perhatian, pilihan dan jeda perangkat. Simpan hasil pribadimu sendiri."
      ]
    },
    questions: {
      "en": [
        {
          "q": "What times did you find for the knee at 80 and 40 m/s?",
          "a": "At 80 m/s, 7.5 + 7.5 + 0.7 + 1 = 16.7 ms. At 40 m/s, 15 + 15 + 1.7 = 31.7 ms. Fixed delays explain the difference from doubling."
        },
        {
          "q": "Why is the hand slower at 40 m/s?",
          "a": "It takes 20 + 20 + 1.4 + 0.3 + 1 = 42.7 ms. The extra distance adds 10 ms and the extra synapse plus relay add 1 ms."
        },
        {
          "q": "What if only the knee sensory fibre slows to 20 m/s while the motor fibre stays at 80 m/s?",
          "a": "30 + 7.5 + 1.7 = 39.2 ms. Calculate each segment separately."
        }
      ],
      "id": [
        {
          "q": "Berapa waktu lutut pada 80 dan 40 m/s?",
          "a": "Pada 80 m/s, 7,5 + 7,5 + 0,7 + 1 = 16,7 ms. Pada 40 m/s, 15 + 15 + 1,7 = 31,7 ms. Jeda tetap menjelaskan mengapa hasilnya tidak tepat dua kali lipat."
        },
        {
          "q": "Mengapa tangan lebih lambat pada 40 m/s?",
          "a": "Waktunya 20 + 20 + 1,4 + 0,3 + 1 = 42,7 ms. Tambahan jarak menyumbang 10 ms dan tambahan sinapsis serta interneuron menyumbang 1 ms."
        },
        {
          "q": "Bagaimana jika hanya serabut sensorik lutut melambat ke 20 m/s dan serabut motorik tetap 80 m/s?",
          "a": "30 + 7,5 + 1,7 = 39,2 ms. Hitung tiap segmen secara terpisah."
        }
      ]
    },
    quiz: {
      "en": [
        {
          "q": "Which knee reading fits 40 m/s both ways?",
          "options": [
            {
              "text": "30 ms",
              "why": "That omits both delays."
            },
            {
              "text": "31.7 ms",
              "why": "Add 1.7 ms to travel time.",
              "right": true
            },
            {
              "text": "33.4 ms",
              "why": "Only travel time doubles."
            }
          ]
        },
        {
          "q": "Add 50 ms to brain processing. What changes?",
          "options": [
            {
              "text": "The voluntary route gains 50 ms.",
              "why": "The extra wait is on that path.",
              "right": true
            },
            {
              "text": "Both times rise.",
              "why": "The spinal route bypasses that stage."
            },
            {
              "text": "Fibre speed falls.",
              "why": "A processing delay does not change conduction speed."
            }
          ]
        },
        {
          "q": "Why might a tap on a screen take longer?",
          "options": [
            {
              "text": "The spinal cord stops working.",
              "why": "A voluntary task uses additional circuits."
            },
            {
              "text": "It measures only one synapse.",
              "why": "Many stages contribute."
            },
            {
              "text": "Vision, choice and the device add delays.",
              "why": "These stages are absent from the knee model.",
              "right": true
            }
          ]
        }
      ],
      "id": [
        {
          "q": "Berapa waktu lutut jika kedua kecepatan 40 m/s?",
          "options": [
            {
              "text": "30 ms",
              "why": "Kedua jeda belum dihitung."
            },
            {
              "text": "31,7 ms",
              "why": "Tambahkan 1,7 ms pada waktu tempuh.",
              "right": true
            },
            {
              "text": "33,4 ms",
              "why": "Hanya waktu tempuh yang menjadi dua kali lipat."
            }
          ]
        },
        {
          "q": "Tambah 50 ms pada pemrosesan otak. Apa yang berubah?",
          "options": [
            {
              "text": "Jalur sadar bertambah 50 ms.",
              "why": "Tambahan jeda berada di jalur itu.",
              "right": true
            },
            {
              "text": "Kedua waktu bertambah.",
              "why": "Jalur spinal tidak melewati tahap itu."
            },
            {
              "text": "Kecepatan serabut turun.",
              "why": "Jeda pemrosesan tidak mengubah kecepatan hantaran."
            }
          ]
        },
        {
          "q": "Mengapa ketukan pada layar bisa lebih lama?",
          "options": [
            {
              "text": "Sumsum tulang belakang berhenti bekerja.",
              "why": "Tindakan sadar memakai rangkaian tambahan."
            },
            {
              "text": "Tes hanya mengukur satu sinapsis.",
              "why": "Banyak tahap berperan."
            },
            {
              "text": "Penglihatan, pilihan dan perangkat menambah jeda.",
              "why": "Tahap ini tidak ada pada model lutut.",
              "right": true
            }
          ]
        }
      ]
    },
    teacher: {
      "en": {
        "goal": "Separate conduction time from synaptic and muscle delays in two simulated reflexes.",
        "time": "15–20 min",
        "before": "Predict what will happen to knee reflex time if both speeds fall from 80 to 40 m/s.",
        "during": "Record both knee trials. Keep 40 m/s, switch to the hand and account for each extra millisecond.",
        "after": "Ask which variables changed between scenes. At 80 m/s the knee route via the brain adds 1.4 m, one spinal synapse and 150 ms of processing, giving 184.9 ms.",
        "answers": [
          "At 80 m/s, 7.5 + 7.5 + 0.7 + 1 = 16.7 ms. At 40 m/s, 15 + 15 + 1.7 = 31.7 ms. Fixed delays explain the difference from doubling.",
          "It takes 20 + 20 + 1.4 + 0.3 + 1 = 42.7 ms. The extra distance adds 10 ms and the extra synapse plus relay add 1 ms.",
          "30 + 7.5 + 1.7 = 39.2 ms. Calculate each segment separately.",
          "Trial X leaves 39.2 − 7.5 − 1.7 = 30 ms for the sensory fibre. Its speed is 0.6 ÷ 0.030 = 20 m/s."
        ],
        "listen": "Listen for a separate time for each fibre. Avoid ranking pupils or testing actual reflexes.",
        "oneDevice": "One student traces the route on screen, one calculates and one checks the table. Rotate roles."
      },
      "id": {
        "goal": "Pisahkan waktu hantaran dari jeda di sinapsis dan otot pada dua simulasi refleks.",
        "time": "15–20 menit",
        "before": "Duga perubahan waktu refleks lutut jika kedua kecepatan turun dari 80 ke 40 m/s.",
        "during": "Catat kedua percobaan lutut. Pertahankan 40 m/s, pilih tangan dan jelaskan setiap tambahan waktu.",
        "after": "Tanyakan variabel yang berubah antaradegan. Pada 80 m/s jalur lutut lewat otak menambah 1,4 m, satu sinapsis spinal dan pemrosesan 150 ms sehingga totalnya 184,9 ms.",
        "answers": [
          "Pada 80 m/s, 7,5 + 7,5 + 0,7 + 1 = 16,7 ms. Pada 40 m/s, 15 + 15 + 1,7 = 31,7 ms. Jeda tetap menjelaskan mengapa hasilnya tidak tepat dua kali lipat.",
          "Waktunya 20 + 20 + 1,4 + 0,3 + 1 = 42,7 ms. Tambahan jarak menyumbang 10 ms dan tambahan sinapsis serta interneuron menyumbang 1 ms.",
          "30 + 7,5 + 1,7 = 39,2 ms. Hitung tiap segmen secara terpisah.",
          "Percobaan X menyisakan 39,2 − 7,5 − 1,7 = 30 ms untuk serabut sensorik. Kecepatannya 0,6 ÷ 0,030 = 20 m/s."
        ],
        "listen": "Dengarkan apakah tiap serabut dihitung sendiri. Hindari memeringkat siswa atau menguji refleks sungguhan.",
        "oneDevice": "Satu siswa menelusuri jalur di layar, satu menghitung dan satu memeriksa tabel. Tukar peran."
      }
    },
  },
};
