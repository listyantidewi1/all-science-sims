// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Find with a detector how the peak wavelength of a glowing object depends on its temperature, and use λ_max·T = b to measure the temperature of a star.',
      'Show from readings that the radiated power grows with the fourth power of the temperature.',
      'Compare how much of the light of a bulb and of the Sun is visible.',
    ],
    id: [
      'Menemukan dengan detektor bagaimana panjang gelombang puncak benda pijar bergantung pada suhunya, dan memakai λ_maks·T = b untuk mengukur suhu bintang.',
      'Menunjukkan dari hasil bacaan bahwa daya yang dipancarkan tumbuh dengan pangkat empat suhu.',
      'Membandingkan seberapa besar bagian cahaya lampu pijar dan Matahari yang tampak.',
    ],
  },
  tryThis: {
    en: [
      'Put the detector at 0.600 μm, orange light. How hot must the oven be to have its peak there?',
      'How hot must the oven be to send out ten times the power it sends at 3000 K?',
      'Choose the ground on Earth and the wide range of wavelengths. Where is its peak? How much of its light can you see?',
    ],
    id: [
      'Letakkan detektor pada 0,600 μm, cahaya jingga. Seberapa panas tungkunya agar puncaknya di sana?',
      'Seberapa panas tungkunya agar memancarkan sepuluh kali daya pada 3000 K?',
      'Pilih permukaan Bumi dan rentang panjang gelombang yang lebar. Di mana puncaknya? Berapa banyak cahayanya yang bisa kamu lihat?',
    ],
  },

  learn: {
    background: {
      en: [
        'Every object above absolute zero radiates electromagnetic waves because its charged particles are jiggling. A blackbody is an ideal object that absorbs all radiation falling on it and therefore also emits the maximum possible amount at every wavelength; a small hole in a hot oven, a star\'s surface and a glowing filament are close approximations. Its spectrum depends only on temperature: it rises steeply at short wavelengths, peaks, and falls off slowly at long wavelengths. Classical physics (the Rayleigh–Jeans law) predicted ever more radiation at shorter wavelengths, the "ultraviolet catastrophe". In 1900 Max Planck fixed this by assuming that the energy of the oscillators in the walls could only change in packets of E = hf, with h = 6.626 × 10⁻³⁴ J·s. His law for the spectral radiance, B(λ,T) = (2hc²/λ⁵) · 1/(e^{hc/(λkT)} − 1), fits every measured blackbody spectrum and was the birth of quantum physics.',
        'Two simpler laws follow from Planck\'s formula. Wien\'s displacement law says the wavelength of the peak is inversely proportional to temperature: λ_max = b/T with b = 2.898 × 10⁻³ m·K. For the Sun\'s surface at 5778 K this gives 0.50 μm, green-blue light at the centre of the visible band, which is no coincidence: our eyes evolved under sunlight. A 2700 K incandescent filament peaks at 1.07 μm in the infrared, the human body at 310 K peaks at 9.3 μm, and the hot star Sirius at 9940 K peaks at 0.29 μm in the ultraviolet, which makes it look blue-white. Astronomers measure the colour of stars precisely to read their surface temperature this way.',
        'The Stefan–Boltzmann law gives the total power radiated per unit area, the area under the whole curve: P/A = σT⁴ with σ = 5.670 × 10⁻⁸ W m⁻² K⁻⁴. The fourth power is dramatic: doubling the temperature multiplies the power by 16. The Sun\'s surface emits 6.3 × 10⁷ W/m², a 2700 K filament 3.0 × 10⁶ W/m², the Earth\'s surface at 288 K only 390 W/m². Real objects emit a fraction ε (the emissivity, between 0 and 1) of the blackbody value. In the sim the curve is drawn in W per m² per μm of wavelength, so that the area under the whole curve is σT⁴. The visible band 380–750 nm is marked, and a filter lets only this part through to the power meter. The circle in the corner shows the approximate colour a human would perceive, from dull red at 1000 K through white near 6500 K to blue-white above 10 000 K.',
      ],
      id: [
        'Setiap benda di atas nol mutlak memancarkan gelombang elektromagnetik karena partikel-partikel bermuatannya bergetar. Benda hitam adalah benda ideal yang menyerap semua radiasi yang mengenainya dan karena itu juga memancarkan jumlah maksimum yang mungkin pada setiap panjang gelombang; lubang kecil pada tungku panas, permukaan bintang, dan filamen pijar adalah pendekatan yang baik. Spektrumnya hanya bergantung pada suhu: naik tajam pada panjang gelombang pendek, memuncak, lalu turun perlahan pada panjang gelombang panjang. Fisika klasik (hukum Rayleigh–Jeans) meramalkan radiasi yang terus bertambah pada panjang gelombang yang makin pendek, "bencana ultraviolet". Pada 1900 Max Planck memperbaikinya dengan mengandaikan energi osilator di dinding hanya dapat berubah dalam paket E = hf, dengan h = 6,626 × 10⁻³⁴ J·s. Hukumnya untuk radiansi spektral, B(λ,T) = (2hc²/λ⁵) · 1/(e^{hc/(λkT)} − 1), cocok dengan setiap spektrum benda hitam yang terukur dan menjadi kelahiran fisika kuantum.',
        'Dua hukum yang lebih sederhana mengikuti dari rumus Planck. Hukum pergeseran Wien menyatakan panjang gelombang puncak berbanding terbalik dengan suhu: λ_maks = b/T dengan b = 2,898 × 10⁻³ m·K. Untuk permukaan Matahari pada 5778 K hasilnya 0,50 μm, cahaya hijau-biru di pusat pita tampak, dan itu bukan kebetulan: mata kita berevolusi di bawah sinar matahari. Filamen pijar 2700 K memuncak di 1,07 μm di inframerah, tubuh manusia pada 310 K memuncak di 9,3 μm, dan bintang panas Sirius pada 9940 K memuncak di 0,29 μm di ultraviolet, yang membuatnya tampak putih kebiruan. Astronom mengukur warna bintang dengan teliti untuk membaca suhu permukaannya dengan cara ini.',
        'Hukum Stefan–Boltzmann memberikan daya total yang dipancarkan per satuan luas, yaitu luas di bawah seluruh kurva: P/A = σT⁴ dengan σ = 5,670 × 10⁻⁸ W m⁻² K⁻⁴. Pangkat empat itu dramatis: menggandakan suhu melipatgandakan daya 16 kali. Permukaan Matahari memancarkan 6,3 × 10⁷ W/m², filamen 2700 K 3,0 × 10⁶ W/m², permukaan Bumi pada 288 K hanya 390 W/m². Benda nyata memancarkan sebagian ε (emisivitas, antara 0 dan 1) dari nilai benda hitam. Dalam simulasi, kurva digambar dalam satuan W per m² per μm panjang gelombang, sehingga luas di bawah seluruh kurva adalah σT⁴. Pita tampak 380–750 nm ditandai, dan sebuah filter hanya meneruskan bagian ini ke pengukur daya. Lingkaran di sudut menunjukkan perkiraan warna yang dilihat manusia, dari merah redup pada 1000 K melalui putih dekat 6500 K hingga putih kebiruan di atas 10 000 K.',
      ],
    },
    figure: {
      caption: {
        en: 'Planck spectra for 3000 K, 4000 K and 5778 K on the same axes. Hotter emitters are brighter at every wavelength, their peaks move to shorter wavelengths (λ_max·T = constant) and the area under the curve grows as T⁴. The grey band marks visible light, 0.38–0.75 μm.',
        id: 'Spektrum Planck untuk 3000 K, 4000 K, dan 5778 K pada sumbu yang sama. Pemancar yang lebih panas lebih terang pada setiap panjang gelombang, puncaknya bergeser ke panjang gelombang lebih pendek (λ_maks·T = konstan), dan luas di bawah kurva tumbuh sebagai T⁴. Pita abu-abu menandai cahaya tampak, 0,38–0,75 μm.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const h = 6.626e-34, c = 2.998e8, k = 1.381e-23;
        const B = (lam, T) => { const x = (h * c) / (lam * k * T); if (x > 700) return 0; return (2 * h * c * c) / Math.pow(lam, 5) / Math.expm1(x); };
        const x0 = 40, x1 = 340, y0 = 200, y1 = 30, lamMax = 3e-6;
        const norm = B(2.898e-3 / 5778, 5778) || 1;
        const curve = (T, color) => {
          let d = '';
          for (let i = 0; i <= 120; i++) {
            const lam = Math.max(1e-8, (i / 120) * lamMax);
            const v = Math.min(1, B(lam, T) / norm);
            const x = x0 + (i / 120) * (x1 - x0), y = y0 - v * (y0 - y1);
            d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1) + ' ';
          }
          return `<path d="${d}" fill="none" stroke="${color}" stroke-width="2"/>`;
        };
        const peak = (T) => x0 + ((2.898e-3 / T) / lamMax) * (x1 - x0);
        return `
<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Blackbody spectra at three temperatures', 'Spektrum benda hitam pada tiga suhu')}">
  <style>text{font:11px system-ui,sans-serif;fill:currentColor}.s{font:10px system-ui,sans-serif;fill:currentColor;opacity:.85}.m{stroke:currentColor;stroke-width:1.2;opacity:.5;fill:none}</style>
  <rect x="${(x0 + (0.38e-6 / lamMax) * (x1 - x0)).toFixed(1)}" y="${y1}" width="${(((0.75 - 0.38) * 1e-6) / lamMax * (x1 - x0)).toFixed(1)}" height="${y0 - y1}" fill="currentColor" opacity=".12"/>
  <line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" class="m"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1}" class="m"/>
  ${curve(5778, '#fbbf24')}${curve(4000, '#f97316')}${curve(3000, '#ef4444')}
  <line x1="${peak(5778).toFixed(1)}" y1="${y1}" x2="${peak(5778).toFixed(1)}" y2="${y0}" stroke="#fbbf24" stroke-dasharray="3 3" opacity=".7"/>
  <text x="${(peak(5778) + 4).toFixed(1)}" y="${y1 + 12}" class="s" fill="#fbbf24">5778 K</text>
  <text x="${(peak(4000) + 60).toFixed(1)}" y="${y1 + 70}" class="s">4000 K</text>
  <text x="${(peak(3000) + 90).toFixed(1)}" y="${y1 + 118}" class="s">3000 K</text>
  <text x="${x0 + 2}" y="${y0 + 14}" class="s">0</text><text x="${x1 - 10}" y="${y0 + 14}" class="s">3</text>
  <text x="${(x0 + x1) / 2 - 2}" y="${y0 + 14}" class="s">1.5</text>
  <text x="${(x0 + x1) / 2 - 26}" y="${y0 + 30}">λ (μm)</text>
  <text x="4" y="${y1 - 6}" class="s">B(λ,T)</text>
  <text x="${x0 + 6}" y="${y0 - 6}" class="s">${L('visible', 'tampak')}</text>
  <text x="180" y="236" class="s">λ_max = b/T,  P/A = σT⁴</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'All objects emit thermal radiation; a blackbody emits the maximum possible, with a spectrum that depends only on temperature.',
        'Planck\'s law B(λ,T) = (2hc²/λ⁵)/(e^{hc/λkT} − 1) requires quantised energy E = hf and removes the classical ultraviolet catastrophe.',
        'Wien: λ_max·T = 2.898 × 10⁻³ m·K. Sun 5778 K → 0.50 μm (visible); filament 2700 K → 1.07 μm (infrared); Earth 288 K → 10 μm (far infrared).',
        'Stefan–Boltzmann: P/A = σT⁴, σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴. Doubling T multiplies radiated power by 16.',
        'A hotter blackbody is brighter at every wavelength, not just near its peak; the curves never cross.',
        'Only part of the spectrum falls in the visible band 380–750 nm: about 44 % for the Sun but only 7 % for an incandescent bulb.',
      ],
      id: [
        'Semua benda memancarkan radiasi termal; benda hitam memancarkan jumlah maksimum yang mungkin, dengan spektrum yang hanya bergantung pada suhu.',
        'Hukum Planck B(λ,T) = (2hc²/λ⁵)/(e^{hc/λkT} − 1) memerlukan energi terkuantisasi E = hf dan menghilangkan bencana ultraviolet klasik.',
        'Wien: λ_maks·T = 2,898 × 10⁻³ m·K. Matahari 5778 K → 0,50 μm (tampak); filamen 2700 K → 1,07 μm (inframerah); Bumi 288 K → 10 μm (inframerah jauh).',
        'Stefan–Boltzmann: P/A = σT⁴, σ = 5,67 × 10⁻⁸ W m⁻² K⁻⁴. Menggandakan T melipatgandakan daya radiasi 16 kali.',
        'Benda hitam yang lebih panas lebih terang pada setiap panjang gelombang, bukan hanya di dekat puncaknya; kurva-kurvanya tidak pernah berpotongan.',
        'Hanya sebagian spektrum yang jatuh di pita tampak 380–750 nm: sekitar 44 % untuk Matahari tetapi hanya 7 % untuk lampu pijar.',
      ],
    },
    vocabulary: {
      en: [
        ['Blackbody', 'An idealised object that absorbs all radiation that hits it and emits a spectrum that depends only on its temperature.'],
        ['Spectral radiance B(λ,T)', 'Power emitted per unit area, per unit solid angle, per unit wavelength. Multiplying by π gives the power per m² per unit wavelength leaving the surface.'],
        ['Wien\'s displacement law', 'λ_max = b/T, with b = 2.898 × 10⁻³ m·K: the peak wavelength is inversely proportional to temperature.'],
        ['Stefan–Boltzmann law', 'P/A = σT⁴: the total power radiated per unit area grows with the fourth power of the absolute temperature.'],
        ['Emissivity ε', 'The fraction (0 to 1) of blackbody radiation a real surface emits; polished metal has ε ≈ 0.05, human skin ≈ 0.98.'],
        ['Planck\'s constant h', '6.626 × 10⁻³⁴ J·s, the proportionality between a photon\'s energy and its frequency, E = hf.'],
      ],
      id: [
        ['Benda hitam', 'Benda ideal yang menyerap semua radiasi yang mengenainya dan memancarkan spektrum yang hanya bergantung pada suhunya.'],
        ['Radiansi spektral B(λ,T)', 'Daya yang dipancarkan per satuan luas, per satuan sudut ruang, per satuan panjang gelombang. Dikalikan π memberi daya per m² per satuan panjang gelombang yang meninggalkan permukaan.'],
        ['Hukum pergeseran Wien', 'λ_maks = b/T, dengan b = 2,898 × 10⁻³ m·K: panjang gelombang puncak berbanding terbalik dengan suhu.'],
        ['Hukum Stefan–Boltzmann', 'P/A = σT⁴: daya total yang dipancarkan per satuan luas tumbuh dengan pangkat empat suhu mutlak.'],
        ['Emisivitas ε', 'Bagian (0 sampai 1) radiasi benda hitam yang dipancarkan permukaan nyata; logam mengilap ε ≈ 0,05, kulit manusia ≈ 0,98.'],
        ['Tetapan Planck h', '6,626 × 10⁻³⁴ J·s, kesebandingan antara energi foton dan frekuensinya, E = hf.'],
      ],
    },
    misconceptions: {
      en: [
        ['A "red-hot" object emits only red light.', 'It emits a whole continuous spectrum, mostly infrared. Red is just the visible wavelength it emits most strongly; as it heats up it also emits yellow, green and blue and turns white.'],
        ['Cold objects do not radiate.', 'Everything above 0 K radiates. Ice at 273 K emits about 315 W/m², peaking near 10.6 μm. You cannot see it, but a thermal camera can.'],
        ['Doubling the temperature doubles the brightness.', 'Total power goes as T⁴, so doubling T gives 16 times the power. From 3000 K to 6000 K the sim\'s P/A jumps from 4.6 × 10⁶ to 7.3 × 10⁷ W/m².'],
        ['The Sun is yellow because its peak is at yellow.', 'Its peak at 0.50 μm is green-blue, and its visible output is nearly flat across the spectrum, so sunlight is white. The Sun looks yellow-orange near the horizon only because the atmosphere scatters blue light away.'],
      ],
      id: [
        ['Benda "merah membara" hanya memancarkan cahaya merah.', 'Ia memancarkan seluruh spektrum kontinu, sebagian besar inframerah. Merah hanyalah panjang gelombang tampak yang paling kuat dipancarkan; saat makin panas ia juga memancarkan kuning, hijau, dan biru lalu menjadi putih.'],
        ['Benda dingin tidak memancarkan radiasi.', 'Segala sesuatu di atas 0 K memancarkan radiasi. Es pada 273 K memancarkan sekitar 315 W/m², memuncak dekat 10,6 μm. Kamu tidak bisa melihatnya, tetapi kamera termal bisa.'],
        ['Menggandakan suhu menggandakan kecerahan.', 'Daya total berbanding dengan T⁴, jadi menggandakan T memberi daya 16 kali. Dari 3000 K ke 6000 K, P/A di simulasi melonjak dari 4,6 × 10⁶ ke 7,3 × 10⁷ W/m².'],
        ['Matahari berwarna kuning karena puncaknya di kuning.', 'Puncaknya di 0,50 μm adalah hijau-biru, dan keluaran tampaknya hampir rata di seluruh spektrum, sehingga sinar matahari berwarna putih. Matahari tampak kuning-jingga dekat cakrawala hanya karena atmosfer menghamburkan cahaya biru.'],
      ],
    },
    realWorld: {
      en: [
        'Astronomers read a star\'s surface temperature from its colour: red Betelgeuse is about 3500 K, the Sun 5778 K, blue-white Rigel about 12 000 K.',
        'Incandescent bulbs convert only about 7 % of their power into visible light; LED lamps avoid thermal emission entirely and use a tenth of the electricity.',
        'Infrared thermometers and thermal cameras measure body or surface temperature by detecting the 8–14 μm radiation predicted by Planck\'s law.',
        'The cosmic microwave background is a near-perfect blackbody spectrum at 2.725 K, the cooled afterglow of the early universe, peaking at about 1.06 mm.',
        'The Earth\'s energy balance uses σT⁴: sunlight absorbed must equal the thermal infrared radiated, and greenhouse gases that trap part of that infrared raise the surface temperature.',
      ],
      id: [
        'Astronom membaca suhu permukaan bintang dari warnanya: Betelgeuse yang merah sekitar 3500 K, Matahari 5778 K, Rigel yang putih kebiruan sekitar 12 000 K.',
        'Lampu pijar hanya mengubah sekitar 7 % dayanya menjadi cahaya tampak; lampu LED menghindari emisi termal sama sekali dan memakai sepersepuluh listriknya.',
        'Termometer inframerah dan kamera termal mengukur suhu tubuh atau permukaan dengan mendeteksi radiasi 8–14 μm yang diramalkan hukum Planck.',
        'Radiasi latar gelombang mikro kosmik adalah spektrum benda hitam yang hampir sempurna pada 2,725 K, sisa pijar alam semesta awal yang mendingin, memuncak sekitar 1,06 mm.',
        'Kesetimbangan energi Bumi memakai σT⁴: sinar matahari yang diserap harus sama dengan inframerah termal yang dipancarkan, dan gas rumah kaca yang menahan sebagian inframerah itu menaikkan suhu permukaan.',
      ],
    },
    questions: {
      en: [
        { q: 'A star\'s spectrum peaks at 0.29 μm. What is its surface temperature?', a: 'T = b/λ_max = (2.898 × 10⁻³ m·K)/(0.29 × 10⁻⁶ m) ≈ 10 000 K, close to Sirius at 9940 K.' },
        { q: 'How much power does 1 m² of the Sun\'s surface (5778 K) radiate? How does this compare with a 2889 K surface?', a: 'P/A = σT⁴ = 5.67 × 10⁻⁸ × 5778⁴ = 6.3 × 10⁷ W/m². At half the temperature the power is 1/16 of this, 3.9 × 10⁶ W/m².' },
        { q: 'Why does an incandescent bulb waste so much energy compared with an LED?', a: 'A 2700 K filament peaks at 1.07 μm in the infrared; the sim shows only about 7 % of its σT⁴ falls in the 380–750 nm visible band. The other 93 % is radiated as invisible heat.' },
        { q: 'Human skin is about 306 K. Where does its radiation peak, and roughly how much power does a 1.8 m² person radiate?', a: 'λ_max = 2.898 × 10⁻³/306 = 9.5 μm (far infrared). P = εσAT⁴ ≈ 0.98 × 5.67 × 10⁻⁸ × 1.8 × 306⁴ ≈ 880 W (the surroundings radiate most of this back).' },
      ],
      id: [
        { q: 'Spektrum sebuah bintang memuncak pada 0,29 μm. Berapakah suhu permukaannya?', a: 'T = b/λ_maks = (2,898 × 10⁻³ m·K)/(0,29 × 10⁻⁶ m) ≈ 10 000 K, dekat dengan Sirius pada 9940 K.' },
        { q: 'Berapa daya yang dipancarkan 1 m² permukaan Matahari (5778 K)? Bandingkan dengan permukaan 2889 K.', a: 'P/A = σT⁴ = 5,67 × 10⁻⁸ × 5778⁴ = 6,3 × 10⁷ W/m². Pada setengah suhu, dayanya 1/16 dari ini, 3,9 × 10⁶ W/m².' },
        { q: 'Mengapa lampu pijar membuang begitu banyak energi dibandingkan LED?', a: 'Filamen 2700 K memuncak di 1,07 μm di inframerah; simulasi menunjukkan hanya sekitar 7 % dari σT⁴-nya jatuh di pita tampak 380–750 nm. Sisanya, 93 %, dipancarkan sebagai panas tak terlihat.' },
        { q: 'Kulit manusia sekitar 306 K. Di mana puncak radiasinya, dan kira-kira berapa daya yang dipancarkan orang berluas 1,8 m²?', a: 'λ_maks = 2,898 × 10⁻³/306 = 9,5 μm (inframerah jauh). P = εσAT⁴ ≈ 0,98 × 5,67 × 10⁻⁸ × 1,8 × 306⁴ ≈ 880 W (lingkungan memancarkan kembali sebagian besar dari ini).' },
      ],
    },
    quiz: {
      en: [
        { q: 'Find the peak of the unknown star with the detector. Which star can it be?', options: [
          { text: 'Betelgeuse, 3500 K', why: 'Its peak would be near 0.83 μm.' },
          { text: 'Arcturus, 4290 K', why: 'Yes. The peak is near 0.675 μm, and 2898 divided by 0.675 is about 4290.', right: true },
          { text: 'Procyon, 6530 K', why: 'Its peak would be near 0.44 μm.' },
        ] },
        { q: 'Heat the oven from 2500 K to 5000 K. How many times larger is the power?', options: [
          { text: '2 times', why: 'Read the power meter at both temperatures.' },
          { text: '4 times', why: 'Four is the exponent. Calculate 2 × 2 × 2 × 2.' },
          { text: '16 times', why: 'Yes, from 2.2 to 35 MW for each square metre.', right: true },
        ] },
        { q: 'A camera for heat shows people in a completely dark room. Where does the light come from?', options: [
          { text: 'From the people: at 37 °C they send out infrared light', why: 'Yes. Its peak is near 9 μm, far outside visible light.', right: true },
          { text: 'From the camera, which lights up the room', why: 'It only receives light.' },
          { text: 'From nowhere: only things that glow red send out light', why: 'Red is only the part that you can see. Every warm object sends out light.' },
        ] },
      ],
      id: [
        { q: 'Cari puncak bintang tak dikenal dengan detektor. Bintang apakah itu?', options: [
          { text: 'Betelgeuse, 3500 K', why: 'Puncaknya akan berada di dekat 0,83 μm.' },
          { text: 'Arcturus, 4290 K', why: 'Benar. Puncaknya di dekat 0,675 μm, dan 2898 dibagi 0,675 kira-kira 4290.', right: true },
          { text: 'Procyon, 6530 K', why: 'Puncaknya akan berada di dekat 0,44 μm.' },
        ] },
        { q: 'Panaskan tungku dari 2500 K ke 5000 K. Berapa kali lebih besar dayanya?', options: [
          { text: '2 kali', why: 'Baca pengukur daya pada kedua suhu.' },
          { text: '4 kali', why: 'Empat adalah pangkatnya. Hitung 2 × 2 × 2 × 2.' },
          { text: '16 kali', why: 'Benar, dari 2,2 menjadi 35 MW untuk setiap meter persegi.', right: true },
        ] },
        { q: 'Kamera termal memperlihatkan orang di ruangan yang gelap total. Dari mana cahayanya berasal?', options: [
          { text: 'Dari orangnya: pada 37 °C mereka memancarkan cahaya inframerah', why: 'Benar. Puncaknya di dekat 9 μm, jauh di luar cahaya tampak.', right: true },
          { text: 'Dari kameranya, yang menerangi ruangan', why: 'Kamera ini hanya menerima cahaya.' },
          { text: 'Tidak dari mana pun: hanya benda yang membara yang memancarkan cahaya', why: 'Merah hanyalah bagian yang bisa kamu lihat. Setiap benda hangat memancarkan cahaya.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Pupils find the law for the peak and the law for the power from their own readings, and measure the temperature of a star.',
        time: '45 minutes',
        before: 'Show pictures of glowing metal, a candle and stars of different colours. Ask pupils to put them in order from cool to hot.',
        during: 'The top of the curve is flat, so the peak is uncertain by about 0.02 μm. Let pupils move the detector to both sides until the value drops, and take the middle.',
        after: 'Collect the products of peak and temperature from all groups. Use their average for the star. Then ask why old light bulbs were banned in many countries.',
        answers: [
          'Peaks: about 1.45 μm at 2000 K, 0.965 at 3000 K, 0.725 at 4000 K and 0.485 at 6000 K. The product is always about 2900 μm·K.',
          'Power: 0.907, 4.59, 14.5 and 73.5 MW/m². Twice as hot gives 16 times the power.',
          'Light bulb: 3.01 MW/m² in all, 0.212 MW/m² visible, so 7%.',
          'Sun: 63.2 MW/m² in all, 27.7 MW/m² visible, so 44%.',
          'Unknown star: peak near 0.675 μm, so about 4290 K: Arcturus.',
          'Try this 1: about 4830 K.',
          'Try this 2: about 5340 K, not 30,000 K. The fourth root of 10 is 1.78.',
          'Try this 3: near 10 μm. The meter shows 390 W/m² without the filter and 0 with it.',
        ],
        listen: '“Red means hot and blue means cold, as on a tap.” Let the pupil heat the oven from 3000 K to 9000 K and watch the glow.',
        oneDevice: 'One pupil moves the detector while the class calls “left” or “right”. Let each group bet on the next peak before you change the temperature.',
      },
      id: {
        goal: 'Siswa menemukan hukum puncak dan hukum daya dari bacaan mereka sendiri, dan mengukur suhu sebuah bintang.',
        time: '45 menit',
        before: 'Tunjukkan gambar logam membara, lilin, dan bintang berwarna berbeda. Minta siswa mengurutkannya dari yang dingin ke yang panas.',
        during: 'Puncak kurva landai, jadi letak puncaknya tidak pasti sekitar 0,02 μm. Minta siswa menggeser detektor ke kedua sisi sampai nilainya turun, lalu mengambil tengahnya.',
        after: 'Kumpulkan hasil kali puncak dan suhu dari semua kelompok. Pakai rata-ratanya untuk bintang. Lalu tanyakan mengapa lampu pijar dilarang di banyak negara.',
        answers: [
          'Puncak: sekitar 1,45 μm pada 2000 K; 0,965 pada 3000 K; 0,725 pada 4000 K; dan 0,485 pada 6000 K. Hasil kalinya selalu sekitar 2900 μm·K.',
          'Daya: 0,907; 4,59; 14,5; dan 73,5 MW/m². Dua kali lebih panas memberi 16 kali daya.',
          'Lampu pijar: 3,01 MW/m² seluruhnya; 0,212 MW/m² tampak, jadi 7%.',
          'Matahari: 63,2 MW/m² seluruhnya; 27,7 MW/m² tampak, jadi 44%.',
          'Bintang tak dikenal: puncak di dekat 0,675 μm, jadi sekitar 4290 K: Arcturus.',
          'Coba ini 1: sekitar 4830 K.',
          'Coba ini 2: sekitar 5340 K, bukan 30.000 K. Akar pangkat empat dari 10 adalah 1,78.',
          'Coba ini 3: di dekat 10 μm. Pengukur menunjukkan 390 W/m² tanpa filter dan 0 dengan filter.',
        ],
        listen: '“Merah berarti panas dan biru berarti dingin, seperti pada keran.” Minta siswa memanaskan tungku dari 3000 K ke 9000 K dan mengamati warnanya.',
        oneDevice: 'Satu siswa menggeser detektor sementara kelas menyebut “kiri” atau “kanan”. Biarkan setiap kelompok menebak puncak berikutnya sebelum suhu diubah.',
      },
    },
  },
};
