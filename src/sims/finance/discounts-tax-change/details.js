export default {
  objectives: {
    en: [
      'Calculate percentage discounts and sales tax (such as 11% PPN) step by step on real prices.',
      'Discover why applying discount before tax produces the exact same final total as tax before discount.',
      'Count exact change using banknotes and coins and verify whether cash tendered covers the total bill.',
    ],
    id: [
      'Menghitung diskon persen dan pajak pertambahan nilai (seperti PPN 11%) langkah demi langkah pada harga nyata.',
      'Menemukan mengapa menghitung diskon sebelum pajak memberi total akhir yang persis sama dengan pajak sebelum diskon.',
      'Menghitung uang kembalian dengan lembar uang dan koin secara tepat serta memeriksa kecukupan uang tunai.',
    ],
  },
  tryThis: {
    en: [
      'Set Sticker price to 100 (Rp 100.000 or $100), Discount = 20%, Tax = 10%. Why is the final price 88 instead of 90?',
      'Click Flip order to swap Discount → Tax with Tax → Discount. Watch the Subtotal change while FINAL TOTAL stays identical!',
      'Lower Cash paid below the final total. Check how the simulator reports the exact shortfall instead of negative change.',
    ],
    id: [
      'Atur Harga awal ke 100 (Rp 100.000 atau $100), Diskon = 20%, Pajak = 10%. Mengapa total akhirnya 88, bukan 90?',
      'Tekan Balik urutan untuk menukar Diskon → Pajak dengan Pajak → Diskon. Amati Subtotal berubah tetapi TOTAL AKHIR tetap persis sama!',
      'Turunkan Uang dibayar di bawah total akhir. Amati simulasi menampilkan kekurangan pembayaran yang tepat.',
    ],
  },
  learn: {
    background: {
      en: [
        'Shopping signs almost always use percentages: “20% OFF!” lowers the price by 20 parts out of every 100, so you pay (100% − 20%) = 80% of the sticker price (multiply by 0.80). Sales tax or VAT — known in Indonesia as PPN (Pajak Pertambahan Nilai, commonly 11%) — adds 11 parts per 100 on top of the price, meaning you multiply by 1.11.',
        'A surprising math truth appears when BOTH a discount and a tax apply: you CANNOT just subtract the percentages! A 20% discount followed by 10% tax is not a 10% net savings — because the 10% tax is charged only on the smaller discounted subtotal (0.80 × 1.10 = 0.88, a 12% savings!).',
        'Even better: because multiplication is commutative — price × (1 − d) × (1 + t) = price × (1 + t) × (1 − d) — applying discount before tax gives the EXACT same final bill as applying tax before discount! Finally, counting change works by subtracting the final total from cash paid and assembling the difference from the largest banknotes and coins down to the smallest.',
      ],
      id: [
        'Tanda promo di toko hampir selalu memakai persen: “Diskon 20%” mengurangi 20 bagian dari setiap 100, sehingga kamu membayar (100% − 20%) = 80% dari harga label (kalikan 0,80). Pajak pertambahan nilai — di Indonesia disebut PPN (umumnya 11%) — menambah 11 bagian per 100 di atas harga, artinya kamu mengalikan dengan 1,11.',
        'Ada fakta matematika menarik ketika diskon DAN pajak berlaku bersama: kamu TIDAK boleh sekadar mengurangkan persennya! Diskon 20% diikuti pajak 10% bukan berarti hemat 10% — karena pajak 10% dihitung dari harga setelah diskon yang lebih kecil (0,80 × 1,10 = 0,88, artinya hemat 12%!).',
        'Menariknya lagi, karena perkalian bersifat komutatif — harga × (1 − d) × (1 + t) = harga × (1 + t) × (1 − d) — menghitung diskon dulu lalu pajak menghasilkan total akhir yang PERSIS SAMA dengan pajak dulu lalu diskon! Terakhir, kembalian dihitung dengan mengurangkan total akhir dari uang tunai lalu menyusun pecahan uang dari nominal terbesar ke terkecil.',
      ],
    },
    figure: {
      caption: {
        en: 'For a 100 item with 20% discount and 10% tax, both orders (Discount → Tax and Tax → Discount) land on the exact same final total of 88.',
        id: 'Untuk barang seharga 100 dengan diskon 20% dan pajak 10%, kedua urutan (Diskon → Pajak dan Pajak → Diskon) tiba di total akhir yang persis sama, yaitu 88.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `<svg viewBox="0 0 400 175" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="12" fill="#e4efff" role="img" aria-label="${L('Discount first versus Tax first both yielding 88 from 100', 'Diskon dulu dibanding Pajak dulu sama-sama menghasilkan 88 dari 100')}"><rect width="400" height="175" rx="12" fill="#0f2238"/><text x="20" y="24" fill="#65e7b1" font-weight="700">${L('Order 1: Discount → Tax', 'Urutan 1: Diskon → Pajak')}</text><rect x="20" y="34" width="76" height="32" rx="8" fill="#1e293b" stroke="#94a3b8"/><text x="58" y="54" text-anchor="middle">100</text><text x="122" y="54" text-anchor="middle" fill="#65e7b1" font-size="11">×0${L('.', ',')}80 →</text><rect x="150" y="34" width="76" height="32" rx="8" fill="#1e293b" stroke="#65e7b1"/><text x="188" y="54" text-anchor="middle" fill="#65e7b1">80</text><text x="256" y="54" text-anchor="middle" fill="#ffd479" font-size="11">×1${L('.', ',')}10 →</text><rect x="286" y="34" width="88" height="32" rx="8" fill="#0c4a6e" stroke="#38bdf8" stroke-width="2"/><text x="330" y="54" text-anchor="middle" fill="#38bdf8" font-weight="700">88</text><text x="20" y="98" fill="#ffd479" font-weight="700">${L('Order 2: Tax → Discount', 'Urutan 2: Pajak → Diskon')}</text><rect x="20" y="108" width="76" height="32" rx="8" fill="#1e293b" stroke="#94a3b8"/><text x="58" y="128" text-anchor="middle">100</text><text x="122" y="128" text-anchor="middle" fill="#ffd479" font-size="11">×1${L('.', ',')}10 →</text><rect x="150" y="108" width="76" height="32" rx="8" fill="#1e293b" stroke="#ffd479"/><text x="188" y="128" text-anchor="middle" fill="#ffd479">110</text><text x="256" y="128" text-anchor="middle" fill="#65e7b1" font-size="11">×0${L('.', ',')}80 →</text><rect x="286" y="108" width="88" height="32" rx="8" fill="#0c4a6e" stroke="#38bdf8" stroke-width="2"/><text x="330" y="128" text-anchor="middle" fill="#38bdf8" font-weight="700">88</text><text x="200" y="164" text-anchor="middle" fill="#9db7d5" font-size="11">${L('Same final total! 100 × 0.80 × 1.10 = 100 × 1.10 × 0.80 = 88', 'Total akhir sama! 100 × 0,80 × 1,10 = 100 × 1,10 × 0,80 = 88')}</text></svg>`;
      },
    },
    keyIdeas: {
      en: [
        'A d% discount multiplies the price by (1 − d/100); a t% sales tax multiplies by (1 + t/100).',
        'Percentages multiply sequentially — they do not simply add or subtract.',
        'Because multiplication is commutative, Discount → Tax and Tax → Discount always produce the same final bill.',
        'Change = Cash paid − Final total; if cash paid is smaller than the total, you have a shortfall and need more money.',
      ],
      id: [
        'Diskon d% mengalikan harga dengan (1 − d/100); pajak t% mengalikan dengan (1 + t/100).',
        'Persentase bekerja dengan perkalian beruntun — bukan sekadar penjumlahan atau pengurangan.',
        'Karena perkalian komutatif, urutan Diskon → Pajak dan Pajak → Diskon selalu memberi total akhir yang sama.',
        'Kembalian = Uang dibayar − Total akhir; jika uang dibayar lebih kecil dari total, masih ada kekurangan bayar.',
      ],
    },
    vocabulary: {
      en: [
        ['Discount', 'A percentage reduction subtracted from the sticker price during a sale.'],
        ['Sales tax / PPN', 'A percentage added to a purchase to fund public services such as schools, roads, and hospitals.'],
        ['Subtotal', 'The intermediate amount after applying the first percentage change before applying the second.'],
        ['Change (kembalian)', 'The extra money returned to the buyer when cash paid exceeds the final bill.'],
      ],
      id: [
        ['Diskon', 'Potongan harga dalam bentuk persen yang dikurangkan dari harga label saat promo.'],
        ['Pajak / PPN', 'Persentase tambahan pada pembelian untuk membiayai layanan publik seperti sekolah, jalan, dan rumah sakit.'],
        ['Subtotal', 'Jumlah sementara setelah menerapkan perubahan persen pertama sebelum menghitung yang kedua.'],
        ['Kembalian', 'Kelebihan uang yang dikembalikan kasir saat uang tunai yang dibayarkan melebihi total belanja.'],
      ],
    },
    misconceptions: {
      en: [
        ['20% discount plus 10% tax equals a 10% discount.', 'No! 0.80 × 1.10 = 0.88, which is actually a 12% net discount — better for the shopper than 10% off!'],
        ['Taking the discount before tax saves you more money than adding tax first.', 'Try Flip order in the sim: both orders multiply by the exact same two factors (1 − d) and (1 + t), so the final total is identical.'],
      ],
      id: [
        ['Diskon 20% ditambah pajak 10% sama dengan diskon 10%.', 'Tidak! 0,80 × 1,10 = 0,88, yang sebenarnya hemat 12% — lebih hemat daripada diskon 10%!'],
        ['Menghitung diskon sebelum pajak jauh lebih murah daripada pajak dulu baru diskon.', 'Coba Balik urutan di simulasi: kedua urutan mengalikan dua faktor yang sama persis (1 − d) dan (1 + t), sehingga total akhirnya identik.'],
      ],
    },
    realWorld: {
      en: [
        'Supermarket and restaurant receipts in Indonesia list subtotal, Diskon, and PPN 11% before printing the final total and Kembalian.',
        'Online marketplace flash sales often stack a store discount with voucher percentages — knowing sequential multipliers helps you check whether a deal is truly cheaper.',
        'Cashiers count change quickly from largest bill to smallest coin using the exact greedy algorithm shown in this lab.',
      ],
      id: [
        'Struk minimarket dan restoran di Indonesia mencantumkan subtotal, Diskon, dan PPN 11% sebelum mencetak total akhir dan Kembalian.',
        'Promo belanja daring sering menggabungkan diskon toko dan voucer persen — memahami pengali beruntun membantumu memeriksa apakah promo benar-benar lebih murah.',
        'Kasir menyusun kembalian dengan cepat dari pecahan kertas terbesar hingga koin terkecil memakai algoritma serakah yang ditampilkan di lab ini.',
      ],
    },
    questions: {
      en: [
        { q: 'A school bag costs Rp 100,000 with a 20% discount and 11% PPN. What is the final price?', a: 'After 20% off: Rp 80,000. Add 11% PPN (Rp 8,800): Rp 88,800. Paying Rp 100,000 returns Rp 11,200 change.' },
        { q: 'If you pay $50 for a $38.50 bill, what bills and coins make exact change?', a: 'Change is $11.50: one $10 bill, one $1 bill, and two quarters (25¢).' },
      ],
      id: [
        { q: 'Sebuah tas sekolah berharga Rp 100.000 dengan diskon 20% dan PPN 11%. Berapakah total akhirnya?', a: 'Setelah diskon 20%: Rp 80.000. Tambah PPN 11% (Rp 8.800): Rp 88.800. Membayar Rp 100.000 memberi kembalian Rp 11.200.' },
        { q: 'Jika kamu membayar Rp 50.000 untuk total belanja Rp 38.500, pecahan uang apa yang pas untuk kembaliannya?', a: 'Kembalian Rp 11.500: satu lembar Rp 10.000, satu lembar Rp 1.000, dan satu koin Rp 500.' },
      ],
    },
    quiz: {
      en: [
        {
          q: 'An item costs Rp 100,000. You get 20% off, then pay 10% tax. What is the final bill?',
          options: [
            { text: 'Rp 90,000', why: 'Subtracting 20% − 10% = 10% ignores that tax is computed on the discounted Rp 80,000 subtotal.' },
            { text: 'Rp 88,000', right: true, why: 'Rp 100,000 × 0.80 = Rp 80,000; then Rp 80,000 × 1.10 = Rp 88,000.' },
            { text: 'Rp 92,000', why: '10% of Rp 80,000 is Rp 8,000 (not Rp 12,000).' },
          ],
        },
        {
          q: 'Does applying 10% tax FIRST and then 20% discount give a cheaper, more expensive, or identical total?',
          options: [
            { text: 'Identical total (Rp 88,000)', right: true, why: '100,000 × 1.10 = 110,000; 110,000 × 0.80 = 88,000 — multiplication order never changes the product!' },
            { text: 'More expensive because tax was applied to a bigger price', why: 'Even though tax is higher first, the 20% discount is also applied to that larger subtotal, canceling the difference exactly.' },
            { text: 'Cheaper by Rp 2,000', why: 'Test Flip order in the simulator: both orders give the exact same total.' },
          ],
        },
        {
          q: 'Your final bill is Rp 88,800 and you hand the cashier Rp 100,000. How much change should you get back?',
          options: [
            { text: 'Rp 11,200', right: true, why: '100,000 − 88,800 = 11,200 (one Rp 10,000 + one Rp 1,000 + one Rp 200 coin).' },
            { text: 'Rp 12,200', why: '88,800 + 12,200 = 101,000, which is Rp 1,000 too much.' },
            { text: 'Rp 11,800', why: 'Check the hundreds digit: 800 + 200 = 1,000.' },
          ],
        },
      ],
      id: [
        {
          q: 'Sebuah barang berharga Rp 100.000. Kamu mendapat diskon 20%, lalu membayar pajak 10%. Berapakah total akhirnya?',
          options: [
            { text: 'Rp 90.000', why: 'Mengurangkan 20% − 10% = 10% lupa bahwa pajak dihitung dari subtotal setelah diskon (Rp 80.000).' },
            { text: 'Rp 88.000', right: true, why: 'Rp 100.000 × 0,80 = Rp 80.000; lalu Rp 80.000 × 1,10 = Rp 88.000.' },
            { text: 'Rp 92.000', why: '10% dari Rp 80.000 adalah Rp 8.000, bukan Rp 12.000.' },
          ],
        },
        {
          q: 'Apakah menghitung pajak 10% DULU lalu diskon 20% menghasilkan total yang lebih murah, lebih mahal, atau persis sama?',
          options: [
            { text: 'Persis sama (Rp 88.000)', right: true, why: '100.000 × 1,10 = 110.000; 110.000 × 0,80 = 88.000 — urutan perkalian tidak mengubah hasil!' },
            { text: 'Lebih mahal karena pajak dihitung dari harga lebih besar', why: 'Meskipun pajaknya lebih besar dulu, diskon 20% juga memotong subtotal yang lebih besar itu sehingga hasilnya tepat sama.' },
            { text: 'Lebih murah Rp 2.000', why: 'Uji dengan tombol Balik urutan di simulasi: kedua urutan menghasilkan total identik.' },
          ],
        },
        {
          q: 'Total belanjamu Rp 88.800 dan kamu membayar Rp 100.000. Berapa kembalian yang seharusnya kamu terima?',
          options: [
            { text: 'Rp 11.200', right: true, why: '100.000 − 88.800 = 11.200 (satu lembar Rp 10.000 + satu lembar Rp 1.000 + satu koin Rp 200).' },
            { text: 'Rp 12.200', why: '88.800 + 12.200 = 101.000, kelebihan Rp 1.000.' },
            { text: 'Rp 11.800', why: 'Periksa ratusannya: 800 + 200 = 1.000.' },
          ],
        },
      ],
    },
    teacher: {
      en: {
        goal: 'Students build everyday financial numeracy — percentage discounts, sales tax/PPN, sequential multipliers, and counting change.',
        time: '35 minutes: 5 min prediction, 20 min receipt & flip-order lab, 10 min real-receipt discussion.',
        before: ['Write “Price = 100, 20% off + 10% tax” on the board and poll the class: 90, 88, or 92?'],
        during: ['Have students click Flip order after recording Discount → Tax so they see the subtotal jump from 80 to 110 while the final bill stays locked at 88.', 'Let Indonesian students toggle between Rupiah (PPN 11%) and Dollars to practice both integer Rupiah and decimal-cent change.'],
        after: ['Ask students to inspect a real convenience-store receipt at home to spot Subtotal, Diskon, PPN, and Kembalian.'],
        answers: ['Prediction: 88 (not 90), because 100 × 0.80 × 1.10 = 88.', 'Flip order gives the exact same final total (88) by commutativity of multiplication.', 'Rp 100,000 backpack with 20% off + 11% PPN = Rp 88,800 → Rp 11,200 change from Rp 100,000.'],
        listen: '“50% off plus another 50% off makes it free!” Use the simulator’s sequential-multiplier idea to show 0.50 × 0.50 = 0.25 (75% off, not 100%).',
        oneDevice: 'Project the receipt and cover the Change box with your hand while students mentally calculate the exact bills and coins before revealing.',
      },
      id: {
        goal: 'Siswa membangun literasi finansial sehari-hari — diskon persen, pajak/PPN, pengali beruntun, dan menghitung kembalian tunai.',
        time: '35 menit: 5 menit prediksi, 20 menit lab struk & balik urutan, 10 menit diskusi struk belanja asli.',
        before: ['Tulis “Harga = Rp 100.000, diskon 20% + pajak 10%” di papan dan minta kelas memilih: Rp 90.000, Rp 88.000, atau Rp 92.000?'],
        during: ['Minta siswa menekan Balik urutan setelah mencatat Diskon → Pajak agar mereka melihat subtotal berubah dari 80.000 menjadi 110.000 sementara total akhir tetap 88.000.', 'Ajak siswa menguji pecahan kembalian Rupiah pada tombol Diskon 20% + PPN 11%.'],
        after: ['Ajak siswa membaca struk belanja minimarket asli di rumah untuk menemukan Subtotal, Diskon, PPN, dan Kembalian.'],
        answers: ['Prediksi: Rp 88.000 (bukan Rp 90.000), karena 100.000 × 0,80 × 1,10 = 88.000.', 'Balik urutan memberi total akhir yang sama persis (Rp 88.000) karena sifat komutatif perkalian.', 'Tas Rp 100.000 diskon 20% + PPN 11% = Rp 88.800 → kembalian Rp 11.200 dari Rp 100.000.'],
        listen: '“Diskon 50% + 50% berarti gratis!” Gunakan konsep pengali beruntun untuk menunjukkan 0,50 × 0,50 = 0,25 (hemat 75%, bukan 100%).',
        oneDevice: 'Proyeksikan struk belanja sambil menutup kotak Kembalian agar siswa menghitung pecahan kertas dan koin di kepala sebelum dibuka.',
      },
    },
  },
};
