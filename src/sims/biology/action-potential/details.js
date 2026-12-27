// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Find the weakest pulse that makes an axon fire and show that the peak is all or nothing.',
      'Explain the rise and the fall of the potential with sodium and potassium gates.',
      'Measure how soon an axon can fire again.',
      'Use the height of the peak to find an unknown amount of sodium.',
    ],
    id: [
      'Mencari pulsa terlemah yang membuat akson menembak dan menunjukkan bahwa puncaknya bersifat semua atau tidak.',
      'Menjelaskan naik dan turunnya potensial dengan gerbang natrium dan kalium.',
      'Mengukur seberapa cepat akson bisa menembak lagi.',
      'Memakai tinggi puncak untuk menentukan jumlah natrium yang belum diketahui.',
    ],
  },
  tryThis: {
    en: [
      'Time 100%: compare a pulse of strength 10 with one of strength 20. Then try 60. What changes, and what hardly changes?',
      'Strength 20, second pulse just as strong: compare a gap of 10 ms with a gap of 20 ms. How many peaks do you see?',
      'Choose a steady current and compare strength 10 with strength 40. Which one gives more peaks in 200 ms?',
    ],
    id: [
      'Waktu 100%: bandingkan pulsa berkekuatan 10 dengan pulsa berkekuatan 20. Lalu coba 60. Apa yang berubah, dan apa yang hampir tidak berubah?',
      'Kekuatan 20, pulsa kedua sama kuat: bandingkan jeda 10 ms dengan jeda 20 ms. Berapa puncak yang kamu lihat?',
      'Pilih arus tetap dan bandingkan kekuatan 10 dengan kekuatan 40. Mana yang memberi lebih banyak puncak dalam 200 ms?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'A resting neuron keeps its inside about 70 mV more negative than the outside. The sodium-potassium pump stacks K⁺ inside and Na⁺ outside, and because the resting membrane leaks K⁺ far more easily than Na⁺, positive charge trickles out until the inside is negative. A stimulus that lets positive charge in makes the inside less negative (depolarization). If the membrane potential reaches a threshold near −55 mV, voltage-gated Na⁺ channels snap open, Na⁺ floods in and the potential shoots up to around +30 to +40 mV in under a millisecond. Those Na⁺ channels then inactivate while slower voltage-gated K⁺ channels open, K⁺ leaves, and the potential falls back (repolarization), briefly dipping below rest (afterhyperpolarization) before the K⁺ channels close.',
        'The best known measurements come from the giant axon of the squid, which can be half a millimetre thick or more. In 1949 Alan Hodgkin and Bernard Katz bathed it in sea water with less sodium. The peaks became lower: with half the sodium, the peak lay about 21 mV lower. So the peak is made by sodium that flows in. In 1952 Hodgkin and Andrew Huxley described the current through the membrane with four equations. This sim solves these equations at 6.3 °C, the temperature of their measurements. At rest the inside of this axon is at −65 mV in the model.',
        'In the sim the red marks are the current that an electrode sends in. A short pulse lasts half a millisecond. If it lifts the potential far enough, sodium gates open, sodium flows in and lifts it further, and still more gates open. This chain runs on by itself, so a stronger pulse hardly changes the peak. After about a millisecond the sodium gates shut again and the slower potassium gates open. Potassium flows out and the potential falls, for a while even below rest. Until the sodium gates have recovered and the potassium gates have closed, a second pulse does nothing or must be stronger: this is the refractory period. In the cold squid axon it lasts much longer than the one or two milliseconds of a warm human nerve.',
        'What does the sim leave out? The current reaches the whole piece of axon at once, so you do not see the signal travel along it. There is no myelin and no synapse. The pump that keeps the ions sorted is not shown, because it works slowly and is hardly needed for a single peak. Substance A shuts all sodium gates, as the poison of the pufferfish does. Substance B keeps the potassium gates from opening further. In a real axon such substances seldom act completely.',
      ],
      id: [
        'Neuron dalam keadaan istirahat menjaga bagian dalamnya sekitar 70 mV lebih negatif daripada bagian luar. Pompa natrium-kalium menumpuk K⁺ di dalam dan Na⁺ di luar, dan karena membran istirahat jauh lebih mudah dilewati K⁺ daripada Na⁺, muatan positif merembes keluar sampai bagian dalam menjadi negatif. Rangsangan yang memasukkan muatan positif membuat bagian dalam kurang negatif (depolarisasi). Jika potensial membran mencapai ambang di sekitar −55 mV, kanal Na⁺ bergerbang tegangan terbuka serentak, Na⁺ membanjir masuk, dan potensial melesat ke sekitar +30 sampai +40 mV dalam waktu kurang dari satu milidetik. Kanal Na⁺ itu kemudian terinaktivasi sementara kanal K⁺ bergerbang tegangan yang lebih lambat terbuka, K⁺ keluar, dan potensial turun kembali (repolarisasi), sejenak turun di bawah nilai istirahat (hiperpolarisasi susulan) sebelum kanal K⁺ menutup.',
        'Pengukuran yang paling terkenal berasal dari akson raksasa cumi-cumi, yang tebalnya bisa mencapai setengah milimeter atau lebih. Pada tahun 1949 Alan Hodgkin dan Bernard Katz merendamnya dalam air laut dengan lebih sedikit natrium. Puncaknya menjadi lebih rendah: dengan setengah natrium, puncaknya sekitar 21 mV lebih rendah. Jadi, puncak itu dibuat oleh natrium yang mengalir masuk. Pada tahun 1952 Hodgkin dan Andrew Huxley menggambarkan arus melalui membran dengan empat persamaan. Simulasi ini menyelesaikan persamaan tersebut pada 6,3 °C, suhu pengukuran mereka. Saat istirahat, bagian dalam akson ini berada pada −65 mV dalam model.',
        'Dalam simulasi, tanda merah adalah arus yang dikirim elektrode ke dalam. Satu pulsa singkat berlangsung setengah milidetik. Jika pulsa itu cukup menaikkan potensial, gerbang natrium terbuka, natrium mengalir masuk dan menaikkannya lebih jauh, lalu makin banyak gerbang terbuka. Rangkaian ini berjalan sendiri, sehingga pulsa yang lebih kuat hampir tidak mengubah puncaknya. Setelah sekitar satu milidetik gerbang natrium menutup lagi dan gerbang kalium yang lebih lambat terbuka. Kalium mengalir keluar dan potensial turun, untuk sementara bahkan di bawah nilai istirahat. Sebelum gerbang natrium pulih dan gerbang kalium menutup, pulsa kedua tidak berpengaruh atau harus lebih kuat: inilah periode refrakter. Pada akson cumi-cumi yang dingin, periode ini jauh lebih lama daripada satu atau dua milidetik pada saraf manusia yang hangat.',
        'Apa yang tidak ditunjukkan simulasi ini? Arus mencapai seluruh potongan akson sekaligus, sehingga kamu tidak melihat sinyal merambat sepanjang akson. Tidak ada mielin dan tidak ada sinapsis. Pompa yang menjaga susunan ion tidak ditampilkan, karena bekerja lambat dan hampir tidak diperlukan untuk satu puncak. Zat A menutup semua gerbang natrium, seperti racun ikan buntal. Zat B mencegah gerbang kalium terbuka lebih lebar. Pada akson sungguhan, zat seperti ini jarang bekerja sepenuhnya.',
      ],
    },
    figure: {
      caption: {
        en: 'One action potential. Reaching threshold opens voltage-gated Na⁺ channels (Na⁺ in, red); their inactivation plus slower K⁺ channels (K⁺ out, blue) bring the potential back down and briefly below rest.',
        id: 'Satu potensial aksi. Tercapainya ambang membuka kanal Na⁺ bergerbang tegangan (Na⁺ masuk, merah); inaktivasinya ditambah kanal K⁺ yang lebih lambat (K⁺ keluar, biru) mengembalikan potensial ke bawah dan sejenak di bawah nilai istirahat.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Membrane potential during an action potential', 'Potensial membran selama potensial aksi')}">
  <style>text{font:12px system-ui,sans-serif;fill:currentColor}.m{fill:none;stroke:currentColor;stroke-width:1.2;opacity:.45}.f{stroke-width:2.2;fill:none}.s{font-size:10px;opacity:.75}</style>
  <line x1="40" y1="20" x2="40" y2="210" class="m"/>
  <line x1="40" y1="210" x2="345" y2="210" class="m"/>
  <text x="300" y="226" class="s">${L('time (ms)', 'waktu (ms)')}</text>
  <text x="6" y="60" class="s" transform="rotate(-90 6 60)">${L('mV', 'mV')}</text>
  <line x1="40" y1="60" x2="345" y2="60" class="m" stroke-dasharray="3 4"/><text x="4" y="64" class="s">+30</text>
  <line x1="40" y1="93" x2="345" y2="93" class="m" stroke-dasharray="3 4"/><text x="14" y="97" class="s">0</text>
  <line x1="40" y1="143" x2="345" y2="143" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="4 4"/><text x="4" y="147" class="s">−55</text>
  <line x1="40" y1="160" x2="345" y2="160" class="m" stroke-dasharray="3 4"/><text x="4" y="164" class="s">−70</text>
  <text x="250" y="139" fill="#f59e0b" class="s">${L('threshold', 'ambang')}</text>
  <text x="250" y="172" class="s">${L('resting potential', 'potensial istirahat')}</text>
  <path d="M40 160 L90 160 L104 143 C112 110 120 60 128 60 C136 60 146 120 156 165 C166 180 180 182 200 174 C230 162 270 160 345 160" class="f" stroke="#10b981"/>
  <path d="M76 160 L82 152 L84 160" class="m" stroke="#10b981" stroke-opacity="1" stroke-width="1.5"/>
  <text x="40" y="122" class="s">${L('stimulus', 'rangsangan')}</text>
  <line x1="78" y1="128" x2="100" y2="150" class="f" stroke="#ef4444" marker-end="url(#a)"/>
  <text x="98" y="30" fill="#ef4444">${L('Na⁺ in', 'Na⁺ masuk')}</text>
  <text x="98" y="44" class="s">${L('depolarization', 'depolarisasi')}</text>
  <text x="168" y="100" fill="#3b82f6">${L('K⁺ out', 'K⁺ keluar')}</text>
  <text x="168" y="114" class="s">${L('repolarization', 'repolarisasi')}</text>
  <text x="150" y="196" class="s">${L('afterhyperpolarization', 'hiperpolarisasi susulan')}</text>
  <line x1="104" y1="212" x2="156" y2="212" class="m" stroke="#8b5cf6" stroke-opacity="1"/>
  <text x="40" y="228" fill="#8b5cf6" class="s">${L('refractory period', 'periode refrakter')}</text>
  <line x1="104" y1="208" x2="104" y2="216" class="m" stroke="#8b5cf6" stroke-opacity="1"/>
  <line x1="200" y1="208" x2="200" y2="216" class="m" stroke="#8b5cf6" stroke-opacity="1"/>
  <line x1="156" y1="212" x2="200" y2="212" class="m" stroke="#8b5cf6" stroke-opacity="1" stroke-dasharray="3 3"/>
  <defs><marker id="a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'An action potential is all-or-nothing: once threshold is reached the spike has almost the same size and shape whatever the stimulus strength.',
        'Stimulus strength is encoded in how often and how soon a neuron fires, not in how tall the spikes are.',
        'Depolarization is Na⁺ rushing in through voltage-gated channels; repolarization is K⁺ leaving through slower voltage-gated channels.',
        'During the refractory period a second stimulus fails or gives a smaller response, which limits firing rate and keeps impulses travelling one way along an axon.',
        'Only a tiny fraction of the ions move during a spike; the sodium-potassium pump restores the gradients slowly in the background.',
      ],
      id: [
        'Potensial aksi bersifat "semua atau tidak": begitu ambang tercapai, lonjakannya berukuran dan berbentuk hampir sama apa pun kekuatan rangsangannya.',
        'Kekuatan rangsangan dikodekan dalam seberapa sering dan seberapa cepat neuron menembak, bukan dalam tinggi lonjakannya.',
        'Depolarisasi adalah Na⁺ yang menyerbu masuk lewat kanal bergerbang tegangan; repolarisasi adalah K⁺ yang keluar lewat kanal bergerbang tegangan yang lebih lambat.',
        'Selama periode refrakter, rangsangan kedua gagal atau memberi respons lebih kecil, yang membatasi laju tembakan dan menjaga impuls merambat satu arah sepanjang akson.',
        'Hanya sebagian sangat kecil ion yang berpindah saat satu lonjakan; pompa natrium-kalium memulihkan gradien perlahan di latar belakang.',
      ],
    },
    vocabulary: {
      en: [
        ['Resting potential', 'The steady voltage across the membrane of an unstimulated neuron, about −70 mV inside relative to outside.'],
        ['Threshold', 'The membrane potential, around −55 mV, at which enough voltage-gated Na⁺ channels open to trigger a full action potential.'],
        ['Depolarization', 'A change that makes the inside of the cell less negative, here driven by Na⁺ entering.'],
        ['Repolarization', 'The return of the membrane potential toward rest, driven by K⁺ leaving the cell.'],
        ['Afterhyperpolarization', 'The brief undershoot below the resting potential while K⁺ channels are still open.'],
        ['Refractory period', 'The time after a spike during which a new action potential cannot be triggered (absolute) or needs a stronger stimulus (relative).'],
        ['Voltage-gated channel', 'An ion channel that opens or closes in response to the membrane potential itself.'],
        ['All-or-nothing', 'The rule that a neuron either fires a complete spike or does not fire at all; there are no half-size action potentials.'],
      ],
      id: [
        ['Potensial istirahat', 'Tegangan tetap melintasi membran neuron yang tidak dirangsang, sekitar −70 mV di dalam relatif terhadap luar.'],
        ['Ambang', 'Potensial membran, sekitar −55 mV, ketika cukup banyak kanal Na⁺ bergerbang tegangan terbuka untuk memicu potensial aksi penuh.'],
        ['Depolarisasi', 'Perubahan yang membuat bagian dalam sel kurang negatif, di sini didorong oleh masuknya Na⁺.'],
        ['Repolarisasi', 'Kembalinya potensial membran menuju nilai istirahat, didorong oleh keluarnya K⁺ dari sel.'],
        ['Hiperpolarisasi susulan', 'Penurunan singkat di bawah potensial istirahat selagi kanal K⁺ masih terbuka.'],
        ['Periode refrakter', 'Waktu setelah lonjakan ketika potensial aksi baru tidak bisa dipicu (absolut) atau memerlukan rangsangan lebih kuat (relatif).'],
        ['Kanal bergerbang tegangan', 'Kanal ion yang membuka atau menutup sebagai respons terhadap potensial membran itu sendiri.'],
        ['Semua atau tidak', 'Aturan bahwa neuron menembakkan lonjakan utuh atau tidak menembak sama sekali; tidak ada potensial aksi setengah ukuran.'],
      ],
    },
    misconceptions: {
      en: [
        ['A stronger stimulus produces a bigger action potential.', 'Above threshold the peak is almost fixed. Compare strength 20 and 40 in the lab: the peaks differ by little more than 1 mV, but the stronger pulse brings the peak sooner. How strong a stimulus is, is told by the number of peaks per second.'],
        ['The sodium-potassium pump causes the spike.', 'The pump works slowly and continuously to maintain the ion gradients. The spike itself is produced by voltage-gated channels letting ions run down gradients that already exist.'],
        ['During an action potential the inside of the cell fills with Na⁺ and empties of K⁺.', 'Only a minute fraction of the ions move; the concentrations barely change. The voltage swings because the membrane is so thin that a tiny charge imbalance gives a large potential difference.'],
        ['A neuron at rest has no electrical activity.', 'The resting membrane is already polarized at about −70 mV, maintained actively. Rest is a steady state, not an absence of activity.'],
      ],
      id: [
        ['Rangsangan yang lebih kuat menghasilkan potensial aksi yang lebih besar.', 'Di atas ambang, puncaknya hampir tetap. Bandingkan kekuatan 20 dan 40 di lab: puncaknya hanya berbeda sedikit di atas 1 mV, tetapi pulsa yang lebih kuat memunculkan puncak lebih cepat. Kuatnya rangsangan disampaikan lewat jumlah puncak per detik.'],
        ['Pompa natrium-kalium yang menyebabkan lonjakan.', 'Pompa bekerja lambat dan terus-menerus untuk mempertahankan gradien ion. Lonjakan itu sendiri dihasilkan oleh kanal bergerbang tegangan yang membiarkan ion mengalir menuruni gradien yang sudah ada.'],
        ['Selama potensial aksi, bagian dalam sel terisi Na⁺ dan kehabisan K⁺.', 'Hanya sebagian sangat kecil ion yang berpindah; konsentrasinya hampir tidak berubah. Tegangan berayun karena membran begitu tipis sehingga ketidakseimbangan muatan yang kecil saja menghasilkan beda potensial yang besar.'],
        ['Neuron yang beristirahat tidak memiliki aktivitas listrik.', 'Membran istirahat sudah terpolarisasi di sekitar −70 mV dan dipertahankan secara aktif. Istirahat adalah keadaan tunak, bukan ketiadaan aktivitas.'],
      ],
    },
    realWorld: {
      en: [
        'Local anaesthetics such as lidocaine block voltage-gated Na⁺ channels, so pain neurons cannot fire and the signal never reaches the brain.',
        'Tetrodotoxin from pufferfish blocks the same Na⁺ channels throughout the body, which is why the poisoning is so dangerous.',
        'Abnormal blood potassium levels change the resting potential of nerve and heart cells and can cause dangerous heart rhythms.',
        'In multiple sclerosis the myelin around axons is damaged, so action potentials slow down or fail to propagate.',
      ],
      id: [
        'Anestesi lokal seperti lidokain memblokir kanal Na⁺ bergerbang tegangan, sehingga neuron nyeri tidak bisa menembak dan sinyalnya tidak pernah sampai ke otak.',
        'Tetrodotoksin dari ikan buntal memblokir kanal Na⁺ yang sama di seluruh tubuh, itulah sebabnya keracunannya sangat berbahaya.',
        'Kadar kalium darah yang abnormal mengubah potensial istirahat sel saraf dan sel jantung, dan bisa menyebabkan irama jantung yang berbahaya.',
        'Pada multiple sclerosis, mielin di sekeliling akson rusak, sehingga potensial aksi melambat atau gagal merambat.',
      ],
    },
    questions: {
      en: [
        { q: 'A neuron rests at −70 mV and has a threshold of −55 mV. A stimulus lifts it by 10 mV. Does it fire? What happens to the potential?', a: 'No. It reaches only −60 mV, below the threshold, so too few sodium gates open. The small rise dies away and the potential returns to −70 mV, like a pulse of strength 10 in the lab.' },
        { q: 'In the lab, pulses of strength 20 and 40 give almost the same peak. Why does doubling the stimulus not double the peak?', a: 'Once the threshold is passed, the sodium gates open because of the potential itself, no longer because of the pulse. How high the peak gets depends on the sodium outside and inside and on how fast the gates shut again. The stronger pulse only brings the peak sooner: at 3.2 ms instead of 4.1 ms.' },
        { q: 'A warm nerve cannot fire again for about 2 ms after a peak. How many peaks per second are possible at most? Why does a second pulse that comes too soon fail?', a: '1 s / 0.002 s = 500 peaks per second at most; most nerves stay far below that. Right after a peak the sodium gates are still locked and many potassium gates are still open. Sodium cannot flow in fast enough to lift the potential to the threshold again.' },
      ],
      id: [
        { q: 'Sebuah neuron beristirahat pada −70 mV dan memiliki ambang −55 mV. Rangsangan menaikkannya sebesar 10 mV. Apakah neuron menembak? Apa yang terjadi pada potensialnya?', a: 'Tidak. Potensial hanya mencapai −60 mV, di bawah ambang, sehingga terlalu sedikit gerbang natrium yang terbuka. Kenaikan kecil itu meluruh dan potensial kembali ke −70 mV, seperti pulsa berkekuatan 10 di lab.' },
        { q: 'Di lab, pulsa berkekuatan 20 dan 40 memberi puncak yang hampir sama. Mengapa menggandakan rangsangan tidak menggandakan puncak?', a: 'Begitu ambang terlewati, gerbang natrium terbuka karena potensial itu sendiri, bukan lagi karena pulsa. Tinggi puncaknya bergantung pada natrium di luar dan di dalam serta pada seberapa cepat gerbang menutup lagi. Pulsa yang lebih kuat hanya memunculkan puncak lebih cepat: pada 3,2 ms, bukan 4,1 ms.' },
        { q: 'Saraf yang hangat tidak bisa menembak lagi selama sekitar 2 ms setelah satu puncak. Berapa paling banyak puncak per detik yang mungkin? Mengapa pulsa kedua yang datang terlalu cepat gagal?', a: 'Paling banyak 1 s / 0,002 s = 500 puncak per detik; kebanyakan saraf jauh di bawah itu. Tepat setelah satu puncak, gerbang natrium masih terkunci dan banyak gerbang kalium masih terbuka. Natrium tidak bisa mengalir masuk cukup cepat untuk menaikkan potensial ke ambang lagi.' },
      ],
    },
    quiz: {
      en: [
        { q: 'In the lab, pulses of strength 10, 20 and 40 reach −60.5, 39.3 and 40.7 mV. What do these numbers show?', options: [
          { text: 'The peak grows in step with the pulse', why: 'From 20 to 40 the pulse doubles, but the peak rises by only 1.4 mV.' },
          { text: 'The axon fires fully or not at all', why: 'Strength 10 is too weak. Above the threshold the sodium gates open each other, and the peak is almost the same.', right: true },
          { text: 'A pulse of strength 10 makes a small peak that travels more slowly', why: '−60.5 mV is only a small bump that dies away. It is not a signal that is passed on.' },
        ] },
        { q: 'With an unknown substance the potential still shoots up, but it stays high for much longer. What does the substance most likely do?', options: [
          { text: 'It blocks the sodium gates', why: 'Then the potential would not shoot up at all, because no sodium could flow in.' },
          { text: 'It removes sodium from the water outside', why: 'Then the peak would be lower. The time would hardly change.' },
          { text: 'It keeps the potassium gates from opening', why: 'Sodium still flows in, but the outflow of potassium that brings the potential down is missing.', right: true },
        ] },
        { q: 'Someone presses on your skin, first lightly and then hard. How does a single nerve fibre tell the brain that the pressure is stronger?', options: [
          { text: 'With more peaks per second', why: 'The height of the peaks hardly changes, so the number per second carries the message.', right: true },
          { text: 'With higher peaks', why: 'The height depends mainly on the sodium inside and outside, not on the pressure.' },
          { text: 'With peaks that run back and forth', why: 'Just behind a peak the fibre cannot fire for a moment, so the signal does not turn back.' },
        ] },
      ],
      id: [
        { q: 'Di lab, pulsa berkekuatan 10, 20, dan 40 mencapai −60,5; 39,3; dan 40,7 mV. Apa yang ditunjukkan angka-angka ini?', options: [
          { text: 'Puncak bertambah sebanding dengan pulsa', why: 'Dari 20 ke 40 pulsanya menjadi dua kali, tetapi puncaknya hanya naik 1,4 mV.' },
          { text: 'Akson menembak penuh atau tidak sama sekali', why: 'Kekuatan 10 terlalu lemah. Di atas ambang, gerbang natrium saling membuka, dan puncaknya hampir sama.', right: true },
          { text: 'Pulsa berkekuatan 10 membuat puncak kecil yang merambat lebih lambat', why: '−60,5 mV hanyalah tonjolan kecil yang meluruh. Itu bukan sinyal yang diteruskan.' },
        ] },
        { q: 'Dengan suatu zat yang tidak dikenal, potensial tetap melesat naik, tetapi bertahan tinggi jauh lebih lama. Apa yang paling mungkin dilakukan zat itu?', options: [
          { text: 'Memblokir gerbang natrium', why: 'Kalau begitu, potensial tidak akan melesat naik sama sekali, karena natrium tidak bisa mengalir masuk.' },
          { text: 'Mengambil natrium dari air di luar', why: 'Kalau begitu, puncaknya akan lebih rendah. Lamanya hampir tidak berubah.' },
          { text: 'Mencegah gerbang kalium terbuka', why: 'Natrium tetap mengalir masuk, tetapi aliran keluar kalium yang menurunkan potensial tidak ada.', right: true },
        ] },
        { q: 'Seseorang menekan kulitmu, mula-mula pelan lalu kuat. Bagaimana satu serat saraf memberi tahu otak bahwa tekanannya lebih kuat?', options: [
          { text: 'Dengan lebih banyak puncak per detik', why: 'Tinggi puncak hampir tidak berubah, jadi jumlahnya per detik yang membawa pesan.', right: true },
          { text: 'Dengan puncak yang lebih tinggi', why: 'Tingginya terutama bergantung pada natrium di dalam dan di luar, bukan pada tekanan.' },
          { text: 'Dengan puncak yang bergerak bolak-balik', why: 'Tepat di belakang puncak, serat tidak bisa menembak sesaat, sehingga sinyal tidak berbalik.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils work out from their own measurements what sets the threshold, the height and the pace of a nerve signal.',
        time: '80 minutes, or two lessons: pulses first, sodium and substances second',
        before: 'Set up a row of dominoes. Push the first one very gently, then firmly, then hard. Does the last one fall harder? How long until the row can run again?',
        during: 'Let pupils write what each gate is doing next to a sketch of the curve. Remind them that the numbers belong to a cold squid axon.',
        after: 'Ask why a local anaesthetic at the dentist stops pain although the tooth is still being drilled.',
        answers: [
          'Strength 5, 10, 20, 40, 60: highest −62.8, −60.5, 39.3, 40.7, 41.0 mV. The weakest pulse that fires is 14 (36.5 mV); 13 gives only −58.2 mV.',
          'Strength 20: the sodium gates open most at about 4.2 ms, the potassium gates at about 5.7 ms. The peak is at 4.1 ms.',
          'Second pulse at strength 20: just as strong, it works from a gap of 15 ms; twice as strong, from 12 ms.',
          'Strength 40, sodium 25, 50, 100, 150%: 8.7, 24.9, 40.7, 49.6 mV. Water X gives 32.3 mV: 70% (65 to 75% is good).',
          'Hodgkin and Katz measured about 40 mV in sea water, 19 mV with 50%, 31 mV with 71.5% and 49 mV with 156%.',
          'A: no peak; the sodium gates stay shut (−57.3 mV at strength 20). B: a peak of 47.7 mV that stays above 0 for 4.9 ms instead of 1.2 ms; the potassium gates do not open further.',
          'Steady current 5, 10, 20, 40: 1, 14, 17, 22 peaks in 200 ms. Pupils may miss one at the edge.',
          'Try this 1: 10 does not fire; 20 and 60 peak at 39.3 and 41.0 mV, 60 sooner. Try this 2: one and two. Try this 3: strength 40.',
        ],
        listen: '“A strong stimulus makes a strong signal.” Ask for the peak at 20 and at 40, then for the number of peaks with a steady current.',
        oneDevice: 'Let the class guess before each pulse: hands up for “fires”, down for “does not”. Narrow the threshold down together by halving the range.',
      },
      id: {
        goal: 'Siswa menyimpulkan dari pengukuran sendiri apa yang menentukan ambang, tinggi, dan laju sinyal saraf.',
        time: '80 menit, atau dua pelajaran: pulsa dahulu, lalu natrium dan zat',
        before: 'Susun sebaris domino. Dorong yang pertama sangat pelan, lalu mantap, lalu keras. Apakah yang terakhir jatuh lebih keras? Berapa lama sampai barisan bisa berjalan lagi?',
        during: 'Minta siswa menuliskan apa yang dilakukan setiap gerbang di samping sketsa kurva. Ingatkan bahwa angkanya berlaku untuk akson cumi-cumi yang dingin.',
        after: 'Tanyakan mengapa bius lokal di dokter gigi menghentikan nyeri meskipun giginya tetap dibor.',
        answers: [
          'Kekuatan 5, 10, 20, 40, 60: tertinggi −62,8; −60,5; 39,3; 40,7; 41,0 mV. Pulsa terlemah yang menembak adalah 14 (36,5 mV); 13 hanya memberi −58,2 mV.',
          'Kekuatan 20: gerbang natrium paling terbuka pada sekitar 4,2 ms, gerbang kalium pada sekitar 5,7 ms. Puncaknya pada 4,1 ms.',
          'Pulsa kedua pada kekuatan 20: yang sama kuat berhasil mulai jeda 15 ms; yang dua kali lebih kuat mulai 12 ms.',
          'Kekuatan 40, natrium 25, 50, 100, 150%: 8,7; 24,9; 40,7; 49,6 mV. Air X memberi 32,3 mV: 70% (65 sampai 75% sudah baik).',
          'Hodgkin dan Katz mengukur sekitar 40 mV di air laut, 19 mV dengan 50%, 31 mV dengan 71,5%, dan 49 mV dengan 156%.',
          'A: tidak ada puncak; gerbang natrium tetap tertutup (−57,3 mV pada kekuatan 20). B: puncak 47,7 mV yang bertahan di atas 0 selama 4,9 ms, bukan 1,2 ms; gerbang kalium tidak terbuka lebih lebar.',
          'Arus tetap 5, 10, 20, 40: 1, 14, 17, 22 puncak dalam 200 ms. Siswa mungkin melewatkan satu di tepi.',
          'Coba ini 1: 10 tidak menembak; 20 dan 60 berpuncak di 39,3 dan 41,0 mV, 60 lebih cepat. Coba ini 2: satu dan dua. Coba ini 3: kekuatan 40.',
        ],
        listen: '“Rangsangan kuat membuat sinyal kuat.” Tanyakan puncak pada 20 dan 40, lalu jumlah puncak dengan arus tetap.',
        oneDevice: 'Minta kelas menebak sebelum setiap pulsa: tangan ke atas untuk “menembak”, ke bawah untuk “tidak”. Persempit ambangnya bersama-sama dengan membagi dua rentangnya.',
      },
    },
  },
};
