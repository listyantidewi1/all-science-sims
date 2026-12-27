import { cycle } from './model.js';

export default {
  objectives: {
    "en": [
      "Use the order of hormone peaks to explain changes in the ovary and uterus.",
      "Explain why these examples cannot predict an individual cycle."
    ],
    "id": [
      "Gunakan urutan puncak hormon untuk menjelaskan perubahan ovarium dan rahim.",
      "Jelaskan mengapa contoh ini tidak dapat memprediksi siklus seseorang."
    ]
  },
  tryThis: {
    "en": [
      "Predict which comes first in the 28-day example, the LH peak or the progesterone peak.",
      "Find the peaks with the day marker. Compare the two windows and then compare day 28 with and without implantation in the shorter example.",
      "A hidden example has LH at its peak on day 17.5. Which window fits? Can you already tell whether implantation will occur?"
    ],
    "id": [
      "Duga puncak mana yang lebih dahulu dalam contoh 28 hari, LH atau progesteron.",
      "Cari puncak dengan penanda hari. Bandingkan kedua rentang lalu bandingkan hari 28 dengan dan tanpa implantasi pada contoh yang lebih singkat.",
      "Pada contoh X, LH memuncak pada hari 17,5. Rentang mana yang cocok? Apakah kamu sudah dapat mengetahui apakah implantasi akan terjadi?"
    ]
  },
  learn: {
    background: {
      "en": [
        "Day 1 marks the start of menstrual bleeding, during the early follicular phase of the ovary. FSH supports follicle growth. Oestradiol from the growing follicle helps rebuild the uterine lining. Sustained high oestradiol can switch feedback to positive and promote an LH surge.",
        "The surge triggers ovulation. The remaining follicle forms the corpus luteum, which produces progesterone. This hormone helps maintain a secretory lining. Without continuing support the corpus luteum regresses, hormone levels fall and another period can begin.",
        "Fertilisation and implantation are separate events. In one scenario, implantation is followed by hCG support of the corpus luteum. Both examples assume ovulation 14 days before the end of the observation window. Actual timing varies and some cycles have no ovulation. Never use these curves for contraception or pregnancy prediction."
      ],
      "id": [
        "Hari 1 menandai awal menstruasi saat ovarium berada pada awal fase folikular. FSH mendukung pertumbuhan folikel. Estradiol dari folikel membantu membangun kembali lapisan rahim. Kadar estradiol tinggi yang bertahan dapat mengubah umpan balik menjadi positif dan mendorong lonjakan LH.",
        "Lonjakan LH memicu ovulasi. Sisa folikel membentuk korpus luteum penghasil progesteron. Hormon ini membantu mempertahankan lapisan rahim dalam fase sekresi. Tanpa dukungan lanjutan, korpus luteum menyusut, kadar hormon turun dan menstruasi dapat dimulai lagi.",
        "Pembuahan dan implantasi adalah dua peristiwa berbeda. Dalam satu skenario, setelah implantasi hormon hCG mendukung korpus luteum. Kedua contoh mengasumsikan ovulasi 14 hari sebelum akhir rentang pengamatan. Waktu sebenarnya beragam dan sebagian siklus tidak disertai ovulasi. Jangan gunakan kurva ini untuk kontrasepsi atau prediksi kehamilan."
      ]
    },
    figure: {
      caption: {
        "en": "The 28-day example without implantation. The curves have separate relative scales. Below them are follicle development, the corpus luteum and the lining.",
        "id": "Contoh 28 hari tanpa implantasi. Kurva memiliki skala relatif tersendiri. Di bawahnya terlihat perkembangan folikel, korpus luteum dan lapisan rahim."
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const X = (d) => 30 + (d - 1) / 27 * 300;
        const Y = (v) => 150 - Math.max(0, Math.min(1, v)) * 120;
        const path = (f) => { let s = ''; for (let d = 1; d <= 28; d += 0.25) { s += `${s ? 'L' : 'M'}${X(d).toFixed(1)} ${Y(f(d)).toFixed(1)} `; } return s; };
        const lh = d=>cycle(d).lh, fsh = d=>cycle(d).fsh;
        const e2 = d=>cycle(d).e2, p4 = d=>cycle(d).p4;
        const endo = d=>cycle(d).lining;
        let endoPath = '';
        for (let d = 1; d <= 28; d += 0.5) endoPath += `${endoPath ? 'L' : 'M'}${X(d).toFixed(1)} ${(232 - endo(d) * 2.2).toFixed(1)} `;
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Hormone curves, ovary and endometrium over 28 days', 'Kurva hormon, ovarium dan endometrium selama 28 hari')}">
  <style>text{font:10px system-ui,sans-serif;fill:currentColor}.s{font:8.5px system-ui,sans-serif;fill:currentColor;opacity:.8}.ax{stroke:currentColor;stroke-width:1;fill:none;opacity:.7}.c{fill:none;stroke-width:2}</style>
  <rect x="${X(1)}" y="30" width="${X(5) - X(1)}" height="120" fill="#ef4444" opacity=".10"/>
  <rect x="${X(14) - 1.5}" y="30" width="3" height="120" fill="#facc15" opacity=".6"/>
  <rect x="${X(15)}" y="30" width="${X(28) - X(15)}" height="120" fill="#a78bfa" opacity=".08"/>
  <line x1="30" y1="150" x2="330" y2="150" class="ax"/>
  <path d="${path(fsh)}" class="c" stroke="#38bdf8"/>
  <path d="${path(lh)}" class="c" stroke="#f59e0b"/>
  <path d="${path(e2)}" class="c" stroke="#ec4899"/>
  <path d="${path(p4)}" class="c" stroke="#a78bfa"/>
  <text x="${X(2)}" y="24" class="s" fill="#38bdf8">FSH</text>
  <text x="${X(12.5) - 26}" y="24" class="s" fill="#ec4899">${L('oestrogen', 'estrogen')}</text>
  <text x="${X(14.3)}" y="24" class="s" fill="#f59e0b">LH</text>
  <text x="${X(21) - 20}" y="24" class="s" fill="#a78bfa">${L('progesterone', 'progesteron')}</text>
  <text x="${X(3)}" y="162" text-anchor="middle" class="s">${L('menstrual', 'menstruasi')}</text>
  <text x="${X(9.5)}" y="162" text-anchor="middle" class="s">${L('follicular', 'folikular')}</text>
  <text x="${X(14)}" y="162" text-anchor="middle" class="s">${L('ovulation', 'ovulasi')}</text>
  <text x="${X(21.5)}" y="162" text-anchor="middle" class="s">${L('luteal', 'luteal')}</text>
  <circle cx="${X(4)}" cy="182" r="3" fill="none" stroke="#ec4899"/>
  <circle cx="${X(8)}" cy="182" r="5" fill="none" stroke="#ec4899"/>
  <circle cx="${X(12)}" cy="182" r="8" fill="none" stroke="#ec4899"/><circle cx="${X(12) + 3}" cy="180" r="1.5" fill="#ec4899"/>
  <circle cx="${X(14.5)}" cy="176" r="1.8" fill="#facc15"/><path d="M${X(14.5) - 6} 186 L${X(14.5)} 180 L${X(14.5) + 6} 186" fill="none" stroke="#facc15" stroke-width="1.2"/>
  <circle cx="${X(18)}" cy="182" r="7" fill="#facc15" opacity=".8"/>
  <circle cx="${X(22)}" cy="182" r="7" fill="#facc15" opacity=".8"/>
  <circle cx="${X(26)}" cy="182" r="5" fill="#facc15" opacity=".4"/>
  <text x="${X(18)}" y="198" text-anchor="middle" class="s">${L('corpus luteum', 'korpus luteum')}</text>
  <text x="${X(8)}" y="198" text-anchor="middle" class="s">${L('follicle grows', 'folikel tumbuh')}</text>
  <path d="${endoPath}L${X(28)} 232 L${X(1)} 232 Z" fill="#ef4444" opacity=".35"/>
  <line x1="30" y1="232" x2="330" y2="232" class="ax"/>
  <text x="332" y="212" class="s">12 mm</text>
  <text x="332" y="234" class="s">0</text>
  <text x="${X(20)}" y="212" text-anchor="middle" class="s">${L('endometrium thickness', 'tebal endometrium')}</text>
  <text x="30" y="20" class="s">${L('relative level', 'kadar relatif')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      "en": [
        "Bleeding can overlap the follicular phase.",
        "The LH surge precedes ovulation in these examples.",
        "Compare timing across curves and relative changes within each curve."
      ],
      "id": [
        "Menstruasi dapat berlangsung saat fase folikular.",
        "Lonjakan LH mendahului ovulasi pada kedua contoh.",
        "Bandingkan waktu antarkurva dan perubahan relatif pada tiap kurva."
      ]
    },
    vocabulary: {
      en: [
        ['FSH (follicle-stimulating hormone)', 'Pituitary hormone that stimulates follicles in the ovary to grow and secrete oestrogen.'],
        ['LH (luteinising hormone)', 'Pituitary hormone whose mid-cycle surge triggers ovulation and forms the corpus luteum.'],
        ['Oestrogen', 'Ovarian hormone from the follicle that rebuilds the endometrium and controls FSH and LH by feedback.'],
        ['Progesterone', 'Hormone of the corpus luteum that makes the endometrium secretory and maintains it; its fall causes menstruation.'],
        ['Follicle', 'A fluid-filled sac in the ovary containing a developing oocyte; the dominant follicle reaches about 20 mm before ovulation.'],
        ['Corpus luteum', 'Tissue formed from the follicle after ovulation that releases progesterone.'],
        ['Endometrium', 'The lining of the uterus, 2 mm after menstruation and 10–14 mm in the secretory phase.'],
        ['hCG', 'Human chorionic gonadotrophin, secreted by the embryo; it keeps the corpus luteum alive and is detected by pregnancy tests.'],
      ],
      id: [
        ['FSH (hormon perangsang folikel)', 'Hormon hipofisis yang merangsang folikel di ovarium untuk tumbuh dan menyekresi estrogen.'],
        ['LH (hormon luteinisasi)', 'Hormon hipofisis yang lonjakannya di tengah siklus memicu ovulasi dan membentuk korpus luteum.'],
        ['Estrogen', 'Hormon ovarium dari folikel yang membangun kembali endometrium dan mengendalikan FSH dan LH lewat umpan balik.'],
        ['Progesteron', 'Hormon korpus luteum yang membuat endometrium sekretori dan mempertahankannya; penurunannya menyebabkan menstruasi.'],
        ['Folikel', 'Kantung berisi cairan di ovarium yang mengandung oosit yang berkembang; folikel dominan mencapai sekitar 20 mm sebelum ovulasi.'],
        ['Korpus luteum', 'Jaringan penghasil progesteron yang terbentuk dari folikel setelah ovulasi.'],
        ['Endometrium', 'Lapisan rahim, 2 mm setelah menstruasi dan 10–14 mm pada fase sekresi.'],
        ['hCG', 'Human chorionic gonadotrophin, disekresi embrio; menjaga korpus luteum tetap hidup dan dideteksi tes kehamilan.'],
      ],
    },
    misconceptions: {
      "en": [
        [
          "Day 14 always means ovulation.",
          "In the longer example it occurs on day 18. A model assumption cannot identify a real ovulation day."
        ],
        [
          "Equal graph heights mean equal concentrations.",
          "Each curve uses its own relative units. The heights cannot rank concentrations."
        ]
      ],
      "id": [
        [
          "Hari 14 selalu berarti ovulasi.",
          "Pada contoh lebih panjang ovulasi terjadi pada hari 18. Asumsi model tidak dapat menentukan hari ovulasi sebenarnya."
        ],
        [
          "Garis sama tinggi berarti konsentrasi sama.",
          "Setiap kurva memakai satuan relatif sendiri. Tinggi garis tidak menentukan urutan konsentrasi."
        ]
      ]
    },
    realWorld: {
      "en": [
        "Researchers align hormone samples to events such as an LH surge to compare cycles of different lengths.",
        "Measuring once a day can miss the highest point of a brief surge."
      ],
      "id": [
        "Peneliti menyelaraskan sampel hormon dengan peristiwa seperti lonjakan LH untuk membandingkan siklus yang panjangnya berbeda.",
        "Pengukuran sekali sehari dapat melewatkan puncak lonjakan singkat."
      ]
    },
    questions: {
      "en": [
        {
          "q": "Which peaks bracket ovulation in the shorter example without implantation?",
          "a": "At half-day resolution E₂ peaks on day 12 and LH on 13.5. Ovulation is on day 14 and P₄ peaks on 21.5."
        },
        {
          "q": "How does the implantation scenario affect day 28 in the shorter example?",
          "a": "P₄ is 1.000 instead of 0.194 on its own scale. The lining is 12.8 instead of 10.0 mm, a difference of 2.8 mm. hCG supports the corpus luteum."
        },
        {
          "q": "A student predicts the same LH peak day for both examples. How would you check?",
          "a": "Sample around days 13.5 and 17.5. The peak shifts four days and still precedes ovulation by half a day here. That interval was chosen for these examples."
        }
      ],
      "id": [
        {
          "q": "Puncak mana yang mengapit ovulasi pada contoh singkat tanpa implantasi?",
          "a": "Dengan pengamatan tiap setengah hari, E₂ memuncak pada hari 12 dan LH pada 13,5. Ovulasi terjadi pada hari 14 dan P₄ memuncak pada 21,5."
        },
        {
          "q": "Apa pengaruh skenario implantasi pada hari 28 dalam contoh singkat?",
          "a": "P₄ bernilai 1,000 dibandingkan 0,194 pada skalanya sendiri. Ketebalan lapisan 12,8 dibandingkan 10,0 mm, selisih 2,8 mm. hCG mendukung korpus luteum."
        },
        {
          "q": "Seorang siswa menduga hari puncak LH sama pada kedua contoh. Bagaimana kamu mengujinya?",
          "a": "Amati sekitar hari 13,5 dan 17,5. Puncak bergeser empat hari dan tetap mendahului ovulasi setengah hari di sini. Selang itu dipilih untuk contoh ini."
        }
      ]
    },
    quiz: {
      "en": [
        {
          "q": "Which event follows the LH peak most closely in the 32-day example?",
          "options": [
            {
              "text": "Menstruation on day 1",
              "why": "That day came earlier."
            },
            {
              "text": "Ovulation on day 18",
              "why": "The LH peak is on day 17.5.",
              "right": true
            },
            {
              "text": "The P₄ peak",
              "why": "That occurs later in the luteal phase."
            }
          ]
        },
        {
          "q": "Why does progesterone stay high in the implantation example?",
          "options": [
            {
              "text": "hCG supports the corpus luteum.",
              "why": "It continues secreting progesterone.",
              "right": true
            },
            {
              "text": "FSH becomes progesterone.",
              "why": "They are different hormones."
            },
            {
              "text": "The lining releases LH.",
              "why": "LH comes from the pituitary."
            }
          ]
        },
        {
          "q": "A new graph uses separate scales. Two curves cross. What can you infer?",
          "options": [
            {
              "text": "The concentrations match.",
              "why": "Units are missing."
            },
            {
              "text": "Ovulation is certain.",
              "why": "Crossing does not establish that event."
            },
            {
              "text": "The plotted relative values match.",
              "why": "Each curve still has its own scale.",
              "right": true
            }
          ]
        }
      ],
      "id": [
        {
          "q": "Peristiwa mana yang paling dekat setelah puncak LH pada contoh 32 hari?",
          "options": [
            {
              "text": "Menstruasi hari 1",
              "why": "Hari itu sudah berlalu."
            },
            {
              "text": "Ovulasi hari 18",
              "why": "Puncak LH pada hari 17,5.",
              "right": true
            },
            {
              "text": "Puncak P₄",
              "why": "Itu terjadi kemudian pada fase luteal."
            }
          ]
        },
        {
          "q": "Mengapa progesteron tetap tinggi pada contoh implantasi?",
          "options": [
            {
              "text": "hCG mendukung korpus luteum.",
              "why": "Progesteron terus disekresikan.",
              "right": true
            },
            {
              "text": "FSH berubah menjadi progesteron.",
              "why": "Keduanya hormon berbeda."
            },
            {
              "text": "Lapisan rahim melepaskan LH.",
              "why": "LH berasal dari hipofisis."
            }
          ]
        },
        {
          "q": "Grafik baru memakai skala terpisah. Dua kurva berpotongan. Apa kesimpulanmu?",
          "options": [
            {
              "text": "Konsentrasi sama.",
              "why": "Satuan tidak tersedia."
            },
            {
              "text": "Ovulasi pasti terjadi.",
              "why": "Perpotongan tidak membuktikan peristiwa itu."
            },
            {
              "text": "Nilai relatif yang digambar sama.",
              "why": "Tiap kurva tetap memakai skalanya sendiri.",
              "right": true
            }
          ]
        }
      ]
    },
    teacher: {
      "en": {
        "goal": "Use the order of hormone peaks to explain changes in the ovary and uterus.",
        "time": "20 min",
        "before": "Predict which comes first in the 28-day example, the LH peak or the progesterone peak.",
        "during": "Find the peaks with the day marker. Compare the two windows and then compare day 28 with and without implantation in the shorter example.",
        "after": "Have groups align the two examples by ovulation instead of day 1. Ask which delay was built into the model.",
        "answers": [
          "At half-day resolution E₂ peaks on day 12 and LH on 13.5. Ovulation is on day 14 and P₄ peaks on 21.5.",
          "P₄ is 1.000 instead of 0.194 on its own scale. The lining is 12.8 instead of 10.0 mm, a difference of 2.8 mm. hCG supports the corpus luteum.",
          "Sample around days 13.5 and 17.5. The peak shifts four days and still precedes ovulation by half a day here. That interval was chosen for these examples.",
          "The 32-day example fits. Its two scenarios agree before day 25, so the LH observation cannot distinguish them."
        ],
        "listen": "Keep discussion on fictional cycles. Never request dates or personal histories. Check that timing and concentration are distinguished.",
        "oneDevice": "One pupil moves the marker, one reads the table and one sketches the event order. Rotate roles."
      },
      "id": {
        "goal": "Gunakan urutan puncak hormon untuk menjelaskan perubahan ovarium dan rahim.",
        "time": "20 menit",
        "before": "Duga puncak mana yang lebih dahulu dalam contoh 28 hari, LH atau progesteron.",
        "during": "Cari puncak dengan penanda hari. Bandingkan kedua rentang lalu bandingkan hari 28 dengan dan tanpa implantasi pada contoh yang lebih singkat.",
        "after": "Minta kelompok menyelaraskan kedua contoh berdasarkan ovulasi. Tanyakan jeda mana yang ditetapkan dalam model.",
        "answers": [
          "Dengan pengamatan tiap setengah hari, E₂ memuncak pada hari 12 dan LH pada 13,5. Ovulasi terjadi pada hari 14 dan P₄ memuncak pada 21,5.",
          "P₄ bernilai 1,000 dibandingkan 0,194 pada skalanya sendiri. Ketebalan lapisan 12,8 dibandingkan 10,0 mm, selisih 2,8 mm. hCG mendukung korpus luteum.",
          "Amati sekitar hari 13,5 dan 17,5. Puncak bergeser empat hari dan tetap mendahului ovulasi setengah hari di sini. Selang itu dipilih untuk contoh ini.",
          "Contoh 32 hari cocok. Kedua skenarionya sama sebelum hari 25 sehingga data LH tidak dapat membedakannya."
        ],
        "listen": "Bahas siklus rekaan saja. Jangan meminta tanggal atau riwayat pribadi. Periksa apakah siswa membedakan waktu dan konsentrasi.",
        "oneDevice": "Satu siswa menggeser penanda, satu membaca tabel dan satu menggambar urutan peristiwa. Tukar peran."
      }
    },
  },
};
