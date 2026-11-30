/* =====================================================================
   ANALISIS LENGKAP TIAP KARAKTER (muncul di layar hasil)
   Semua angka "ukuran" di bawah cuma lawak-lawak, bukan sains ya 😜
   ===================================================================== */

// Enam ukuran sifat. Nilai 0-100 = seberapa dekat ke label KANAN.
const UKURAN = [
  { kunci: "kecoh",  kiri: "Tenang",       kanan: "Kecoh",          warna: "#2F8FBF" },
  { kunci: "garang", kiri: "Lembut",       kanan: "Garang",         warna: "#E4312B" },
  { kunci: "rajin",  kiri: "Santai",       kanan: "Rajin Gila",     warna: "#2E9E5B" },
  { kunci: "borak",  kiri: "Pendiam",      kanan: "Raja Borak",     warna: "#B9831A" },
  { kunci: "rakus",  kiri: "Pilih-pilih",  kanan: "Telan Semua",    warna: "#8A5A9E" },
  { kunci: "idea",   kiri: "Ikut Arus",    kanan: "Pencetus Idea",  warna: "#E0701F" }
];

// Peranan dalam 4 keadaan genting di kampung (sama untuk semua karakter)
const KEADAAN = [
  { kunci: "durian", ikon: "💥", judul: "Durian runtuh depan mata" },
  { kunci: "kenduri", ikon: "🎉", judul: "Kenduri besar sekampung" },
  { kunci: "lipas", ikon: "🪳", judul: "Lipas terbang masuk rumah" },
  { kunci: "bosan", ikon: "🛋️", judul: "Hari Ahad, langsung tak ada kerja" }
];

const ANALISIS = {

  /* ------------------------------------------------------------- OPAH */
  opah: {
    tipe: "Si Penjaga Hati",
    motto: "\"Makan dulu, baru gaduh.\"",
    mengapa: "Jawapan kau banyak condong ke arah menjaga, berkongsi dan memastikan semua orang kenyang dan senang. Kau bukan jenis yang tunjuk kuasa. Kuasa kau datang dari kasih sayang dan sepinggan nasi yang tak pernah kosong. Itulah resipi Opah.",
    sifat: { kecoh: 35, garang: 20, rajin: 90, borak: 60, rakus: 50, idea: 40 },
    bagus: [
      { judul: "Penenang paling ampuh", isi: "Bila budak-budak mula bergaduh, satu pandangan lembut kau lebih berkesan daripada seribu amaran. Orang tak sanggup melawan sabar kau." },
      { judul: "Penyelamat perut", isi: "Dapur kau tak pernah tutup. Siapa pun yang lalu, balik rumah dalam keadaan kenyang dan hati hangat. Itu bukan sekadar masakan, itu cara kau cakap sayang." },
      { judul: "Pendengar yang betul-betul dengar", isi: "Orang ceritakan masalah kepada kau sebab kau tak menghakimi. Kau angguk, kau hidang teh, kau diam. Kadang itu sahaja yang orang perlukan." },
      { judul: "Pegangan keluarga", isi: "Tanpa kau, rumah cuma bangunan. Dengan kau, rumah jadi tempat balik. Itu kuasa yang tak boleh dibeli." }
    ],
    lemah: [
      { judul: "Susah cakap TIDAK", isi: "Semua orang minta tolong, kau angguk semua. Akhirnya kau yang penat seorang diri.", saran: "Belajar sebut \"Hari ni Opah rehat dulu ya.\" Dunia tak runtuh. Durian je yang runtuh." },
      { judul: "Risau berlebihan", isi: "Cucu lewat lima minit, kau dah bayangkan macam-macam.", saran: "Kenal pasti: lewat lima minit = jumpa kawan, bukan hilang di hutan." },
      { judul: "Terlalu lembut dengan yang nakal", isi: "Kadang sabar kau dipijak. Budak yang nakal tahu kau akan maafkan.", saran: "Sekali-sekala tegas pun tak mengapa. Sayang tak bermakna tiada peraturan." }
    ],
    keadaan: {
      durian: "Kau pastikan semua dapat bahagian sama rata, siap potong dan hidang. Tak ada yang tertinggal.",
      kenduri: "Kau berada di dapur sejak subuh. Kau yang paling kenal berapa banyak garam yang cukup.",
      lipas: "Kau tenang, ambil selipar, selesai. Lepas tu kau tanya, \"Dah makan?\"",
      bosan: "Kau kemas rumah yang dah kemas, lepas tu masak untuk 12 orang walaupun yang datang cuma 3."
    },
    rezeki: ["Tuan puteri kedai makan keluarga", "Pengasuh taska nombor satu", "Kaunselor tak bertauliah (dengan kuih)"],
    serasiSebab: "Tok Dalang pandai bercerita, Opah pandai mendengar. Seorang bercerita panjang, seorang tak pernah berhenti angguk. Pasangan yang Tuhan jodohkan.",
    bukanSerasi: "rambo",
    bukanSerasiSebab: "Rambo kokok pukul 4 pagi, Opah baru nak tidur. Rambo tak minta izin, Opah terlalu sopan nak marah. Perang dingin sekampung.",
    sisi: "Ada sisi penjaga dalam diri kau. Kau cepat risau bila orang sekeliling kau lapar atau sedih.",
    nasihat: [
      "Letakkan satu hari dalam seminggu untuk TIDAK memasak untuk orang lain.",
      "Terima pertolongan. Orang pun nak berbakti pada kau.",
      "Sayang diri sendiri sama banyak dengan sayang cucu."
    ]
  },

  /* ------------------------------------------------------------- UPIN */
  upin: {
    tipe: "Si Pencetus Kecoh",
    motto: "\"Idea aku ada seratus, yang siap satu je.\"",
    mengapa: "Jawapan kau penuh dengan rasa ingin tahu, nak cuba dulu fikir kemudian, dan suka menyiasat apa saja yang tak biasa. Bila ada sesuatu berlaku, kau yang pertama sampai. Kadang sebelum benda tu berlaku pun kau dah sampai.",
    sifat: { kecoh: 85, garang: 25, rajin: 35, borak: 90, rakus: 70, idea: 95 },
    bagus: [
      { judul: "Kilang idea berjalan", isi: "Bila orang lain buntu, kau dah ada tiga cadangan. Dua tak masuk akal, tapi yang ketiga selalu menjadi." },
      { judul: "Ketua geng semula jadi", isi: "Tanpa dilantik pun orang ikut kau. Bukan sebab kau paksa, tapi sebab ikut kau memang seronok." },
      { judul: "Berani mencuba", isi: "Takut gagal? Kau tak sempat takut sebab dah mula dulu. Keberanian itu menular." },
      { judul: "Setia kawan", isi: "Walaupun suka merancang kecoh, kau tak akan tinggalkan kawan sendirian. Itu yang buat geng kau kekal." }
    ],
    lemah: [
      { judul: "Mulut dulu, otak kemudian", isi: "Kau janji banyak benda dalam masa seminit. Separuh kau lupa.", saran: "Tulis satu senarai. Kalau tak sempat siap, tak payah janji lagi." },
      { judul: "Susah duduk diam", isi: "Kelas, kenduri, majlis, semua ada risiko kau menghilang tiba-tiba.", saran: "Beri diri tugas kecil supaya ada alasan bergerak." },
      { judul: "Selalu jadi punca kecoh", isi: "Bila ada kekecohan, orang akan pandang kau dulu. Kadang tuduhan itu betul.", saran: "Sebelum buat idea gila, tanya: siapa yang kena bersihkan lepas ni?" }
    ],
    keadaan: {
      durian: "Kau dah sampai sebelum bunyi gedebuk habis. Kau tengok, kau ukur, kau rancang cara bawa balik.",
      kenduri: "Kau tak duduk. Kau berlari antara dapur, halaman dan khemah. Tak tahu apa tugas kau tapi nampak sibuk.",
      lipas: "Kau tak jerit. Kau ambil balang dan mula soal siasat: \"Dari mana kau datang?\"",
      bosan: "Lima minit bosan, kau dah ada projek baru. Rumah pokok? Roket kardus? Kedai ayam goreng?"
    },
    rezeki: ["Ketua projek yang tak reti duduk", "Wartawan siasatan kampung", "Pereka permainan (tapi semua permainan ada durian)"],
    serasiSebab: "Ipin adalah separuh lagi diri kau. Kau cipta idea, Ipin sertakan ayam goreng. Gabungan yang tak boleh dikalahkan.",
    bukanSerasi: "cikgu",
    bukanSerasiSebab: "Cikgu Besar suka peraturan, kau suka mencari lubang dalam peraturan. Kuku kau pun belum tentu bersih.",
    sisi: "Ada sisi pencetus idea dalam diri kau. Kau cepat bosan kalau terlalu lama diam.",
    nasihat: [
      "Siapkan satu idea sebelum mulakan idea baru.",
      "Dengar pendapat orang lain sampai habis, jangan potong.",
      "Sebelum rancang kecoh, pastikan ada yang boleh dipercayai kalau jadi masalah."
    ]
  },

  /* ------------------------------------------------------------- IPIN */
  ipin: {
    tipe: "Si Hati Lembut Perut Besar",
    motto: "\"Betul, betul, betul. Tapi ayam goreng mana?\"",
    mengapa: "Jawapan kau memihak kepada makanan, kawan dan kegembiraan yang senang. Kau tak perlukan rancangan besar. Selagi ada geng dan ada sesuatu yang sedap, hari kau dah cukup sempurna.",
    sifat: { kecoh: 70, garang: 10, rajin: 30, borak: 75, rakus: 98, idea: 45 },
    bagus: [
      { judul: "Hati paling bersih", isi: "Kau tak simpan dendam lama. Bergaduh pagi, ketawa petang. Orang di sekeliling kau rasa selamat." },
      { judul: "Penggembira suasana", isi: "Ketawa kau menular. Bila kau ada, majlis yang kaku terus jadi hidup." },
      { judul: "Setia tanpa syarat", isi: "Kau sanggup berkongsi walaupun bahagian kau tinggal sedikit. Ya, walaupun berat hati." },
      { judul: "Jujur sampai comel", isi: "Bila kau tak faham, kau tanya. Bila kau lapar, kau cakap. Kejujuran kau menyegarkan." }
    ],
    lemah: [
      { judul: "Lemah dengan godaan makanan", isi: "Satu bau ayam goreng, semua janji hilang.", saran: "Sebelum buat janji, pastikan tak ada makanan dalam radius 100 meter." },
      { judul: "Mudah ikut-ikut", isi: "Kalau kawan kata \"jom\", kau dah dalam kereta sebelum sempat tanya ke mana.", saran: "Tanya tiga soalan dulu: ke mana, berapa lama, ada makanan tak?" },
      { judul: "Cepat merajuk", isi: "Mata berkaca bila ayam habis. Satu kampung rasa bersalah.", saran: "Simpan satu bekas ayam kecemasan." }
    ],
    keadaan: {
      durian: "Kau bukan sambar untuk jual. Kau sambar untuk makan, sambil ketawa sampai tersedak.",
      kenduri: "Kau dah duduk di barisan paling hadapan sejak pukul 10. Majlis bermula pukul 2.",
      lipas: "Kau menjerit sekejap, lepas tu minta Upin yang tangkap. Kau tolong sorak dari belakang.",
      bosan: "Kau tidur, bangun, lapar, makan, tidur lagi. Hari yang sempurna."
    },
    rezeki: ["Penguji rasa rasmi kampung", "Duta ayam goreng", "Jurugambar makanan (tapi makan dulu sebelum snap)"],
    serasiSebab: "Upin ada idea, kau ada hati dan perut. Dia mencipta kecoh, kau pastikan semua happy. Kembar yang tak boleh dipisahkan.",
    bukanSerasi: "ahtong",
    bukanSerasiSebab: "Uncle Ah Tong tak suka makanan bazir. Kau tinggalkan nasi tiga suap sebab kenyang. Perbalahan bermula.",
    sisi: "Ada sisi hati lembut dalam diri kau. Kau mudah tersentuh dan senang berkongsi.",
    nasihat: [
      "Percaya pada naluri sendiri, bukan hanya apa kawan cakap.",
      "Belajar masak satu menu. Hidup lebih aman kalau ayam goreng tak bergantung pada orang.",
      "Tak apa merajuk, tapi jangan lama sangat. Ayam pun cepat sejuk."
    ]
  },

  /* ------------------------------------------------------------- ATOK */
  atok: {
    tipe: "Si Penjaga Cerita",
    motto: "\"Zaman Atok muda dulu, durian pun lain rasa...\"",
    mengapa: "Jawapan kau tenang, penuh pertimbangan dan sedikit panjang lebar. Kau percaya masalah selesai dengan bersembang elok-elok, kebijaksanaan datang dengan masa, dan setiap kejadian ada cerita yang boleh dijadikan pengajaran.",
    sifat: { kecoh: 20, garang: 15, rajin: 45, borak: 80, rakus: 35, idea: 55 },
    bagus: [
      { judul: "Pelabuhan orang kampung", isi: "Bila orang bergaduh, kau yang dicari untuk jadi pengadil. Bukan sebab kau paling kuat, tapi paling adil." },
      { judul: "Gudang hikmah", isi: "Kau ingat zaman susah, zaman senang dan zaman ayam belum pandai kokok. Pengalaman itu kau jadikan nasihat." },
      { judul: "Tenang waktu panik", isi: "Satu kampung menjerit, kau duduk, minum kopi, fikir. Kemudian kau selesaikan masalah dengan satu ayat." },
      { judul: "Pewaris tradisi", isi: "Tanpa kau, cerita lama hilang. Kau jambatan antara masa lalu dan budak-budak yang tak sabar nak main." }
    ],
    lemah: [
      { judul: "Cerita sangat panjang", isi: "Ada yang bermula dengan semangat dan berakhir dengan dengkuran.", saran: "Letakkan had: tiga minit, atau satu cerita, atau sehingga ada yang menguap." },
      { judul: "Lambat bertindak", isi: "Terlalu banyak berfikir sampai durian dah dibawa orang.", saran: "Kadang tindakan kecil sekarang lebih baik daripada keputusan sempurna esok." },
      { judul: "Susah terima cara baharu", isi: "\"Dulu kami tak guna telefon pun boleh hidup.\" Betul, tapi telefon tu berguna.", saran: "Cuba satu perkara baharu setiap bulan. Mungkin kau akan suka." }
    ],
    keadaan: {
      durian: "Kau duduk, pandang durian, lalu bermula: \"Waktu Atok kecil dulu...\" Anak muda dah selesai bahagi durian.",
      kenduri: "Kau jadi tetamu kehormat. Duduk di bahagian paling selesa, bercerita sambil makan.",
      lipas: "Kau tenang, bangun perlahan, ambil sapu. Seminit kemudian semua selamat.",
      bosan: "Kau duduk di beranda, minum kopi, tunggu orang datang untuk bersembang."
    },
    rezeki: ["Penghulu kampung", "Tukang cerita rasmi festival", "Penasihat tak bertauliah (dengan kopi)"],
    serasiSebab: "Opah dengar, kau bercerita. Opah tak jemu, kau tak pernah kehabisan. Dua jiwa yang saling melengkapi.",
    bukanSerasi: "saleh",
    bukanSerasiSebab: "Abang Saleh nak semua serba cepat dan viral. Kau perlukan tiga jam untuk sampai kepada isi. Jam kerja dia dan kau tak pernah sepadan.",
    sisi: "Ada sisi bijak dan tenang dalam diri kau. Kau suka fikir masak-masak sebelum bertindak.",
    nasihat: [
      "Mulakan cerita dengan kesimpulan, kemudian baru kisahnya.",
      "Beri ruang kepada orang muda untuk buat salah dan belajar sendiri.",
      "Tidur secukupnya, supaya tidak tertidur di tengah cerita sendiri."
    ]
  },

  /* ------------------------------------------------------------ RAMBO */
  rambo: {
    tipe: "Si Raja Tak Dilantik",
    motto: "\"Kokok! Ini kawasan aku. Mohon izin dulu.\"",
    mengapa: "Jawapan kau penuh keyakinan, suka mengawal, dan tak berkompromi bila soal wilayah dan maruah. Kau yakin kau ketua, walaupun tiada siapa pernah lantik kau secara rasmi. Dan tak ada siapa berani bantah.",
    sifat: { kecoh: 90, garang: 80, rajin: 25, borak: 30, rakus: 60, idea: 35 },
    bagus: [
      { judul: "Keyakinan tahap dewa", isi: "Kau tak pernah ragu pada diri sendiri. Tak peduli betul atau salah, kau tegak berdiri dan kokok sekuat hati." },
      { judul: "Penjaga halaman", isi: "Tiada orang asing berani masuk tanpa kebenaran. Keselamatan kawasan terjamin." },
      { judul: "Jam loceng semula jadi", isi: "Kau tak perlukan alarm. Seluruh kampung bangun pada waktu yang betul kerana kau." },
      { judul: "Berani melawan yang lebih besar", isi: "Besar mana pun musuh, kau tetap maju. Keberanian yang tak masuk akal kadang-kadang menang." }
    ],
    lemah: [
      { judul: "Terlalu angkuh", isi: "Kau anggap semua orang di bawah kau. Ada yang tak setuju, tapi tak berani cakap.", saran: "Cuba dengar dulu, kemudian putuskan. Tidak rugi pun." },
      { judul: "Waktu kokok kurang bijak", isi: "Pukul 4 pagi memang waktu kau berkuasa, tapi jiran tak setuju.", saran: "Ubah jadual kokok. Pukul 6 pun dunia masih menunggu." },
      { judul: "Cepat naik darah", isi: "Seseorang lalu tanpa angkat tangan, dan kau sudah sedia bertempur.", saran: "Tarik nafas. Mungkin dia cuma nak ambil jalan pintas." }
    ],
    keadaan: {
      durian: "Kau menjerit supaya semua tahu durian itu berada di dalam kawasan kau. Siapa sentuh, jawab dengan paruh.",
      kenduri: "Kau berdiri paling hadapan, tak makan tapi memantau. Makanan jatuh pun kau periksa dulu.",
      lipas: "Kau tak lari. Kau kejar. Lipas pun terkejut.",
      bosan: "Kau ronda halaman tiga kali sambil menjeling sesiapa yang berani lalu."
    },
    rezeki: ["Pengawal keselamatan kampung (tanpa gaji)", "Ketua pasukan pengakap", "Juara kokok peringkat daerah"],
    serasiSebab: "Tok Dalang adalah satu-satunya yang kau hormati, dan satu-satunya yang sabar mendengar alasan kau. Kuasa bertemu kebijaksanaan.",
    bukanSerasi: "opah",
    bukanSerasiSebab: "Opah mahukan ketenangan, kau mahukan pengumuman. Satu menghulurkan nasi, satu membalas dengan kokok.",
    sisi: "Ada sisi berwibawa dan tegas dalam diri kau. Kau tak suka dicabar di kawasan sendiri.",
    nasihat: [
      "Hormati wilayah orang lain seperti kau mahu wilayah kau dihormati.",
      "Kokok dengan tujuan, bukan sekadar sebab boleh.",
      "Keyakinan itu bagus. Keyakinan yang mendengar lebih bagus."
    ]
  },

  /* ------------------------------------------------------------- ROS */
  ros: {
    tipe: "Si Singa Berhati Lembut",
    motto: "\"Jeling sekali, semua faham.\"",
    mengapa: "Jawapan kau menunjukkan kau suka mengatur, tahu apa yang betul, dan jaga keluarga walaupun cara kau agak keras. Kau garang bukan sebab benci. Kau garang sebab kau sayang dan tak mahu apa-apa jadi huru-hara.",
    sifat: { kecoh: 60, garang: 90, rajin: 85, borak: 45, rakus: 50, idea: 70 },
    bagus: [
      { judul: "Pengurus semula jadi", isi: "Kau nampak apa yang kurang, siapa yang malas dan apa yang perlu dibuat. Tiga saat kemudian semua orang sudah ada tugas." },
      { judul: "Berani menegur", isi: "Bila semua diam, kau yang kata \"Eh, itu tak betul.\" Kampung perlukan orang macam kau." },
      { judul: "Jiwa seni", isi: "Di sebalik kegarangan, ada sisi kreatif yang halus. Lukisan, komik, dan imaginasi kau tersimpan rapi." },
      { judul: "Sayang yang senyap", isi: "Kau tak banyak cakap soal kasih, tapi kau yang bangun awal, kemas rumah dan pastikan semua sempurna." }
    ],
    lemah: [
      { judul: "Nada terlalu tinggi", isi: "Niat kau baik, tapi nada kau buat budak-budak lari.", saran: "Cuba nada rendah dengan satu senyuman. Hasilnya mengejutkan." },
      { judul: "Susah minta tolong", isi: "Kau lebih suka buat sendiri dan mengeluh kemudian.", saran: "Beri satu tugas kecil kepada orang lain. Ya, walaupun dia buat tak sempurna." },
      { judul: "Sensitif bila karya diusik", isi: "Satu helaian komik tercalar, perang meletus.", saran: "Letak tanda \"JANGAN SENTUH\" yang besar. Atau kunci pintu." }
    ],
    keadaan: {
      durian: "Kau arahkan siapa angkat, siapa belah, siapa tunggu. Dalam lima minit semua beres.",
      kenduri: "Kau jadi ketua suruh-suruh. Tiada yang berani duduk selagi kerusi belum siap.",
      lipas: "Kau cemas dalam hati, tapi di luar masih tegak. Anak-anak buah yang akan tangkap.",
      bosan: "Kau melukis komik, dan sesiapa yang kacau akan terima jelingan maut."
    },
    rezeki: ["Pengurus acara (jangan lambat!)", "Pelukis komik sepenuh masa", "Ketua jururawat yang disegani seisi hospital"],
    serasiSebab: "Badrul santai dan tak mudah gentar dengan jelingan kau. Dia buat kau ketawa tanpa sedar. Garang bertemu rileks.",
    bukanSerasi: "ipin",
    bukanSerasiSebab: "Ipin selalu tak ikut arahan, mudah leka dan suka tinggalkan nasi. Setiap hari ada sesi marah-marah penuh kasih.",
    sisi: "Ada sisi pemimpin tegas dalam diri kau. Kau tak tahan tengok benda tak teratur.",
    nasihat: [
      "Puji dahulu, tegur kemudian. Kuasa pujian itu besar.",
      "Biarkan sesetengah benda tidak sempurna. Dunia tetap berputar.",
      "Beri ruang untuk diri sendiri berehat tanpa rasa bersalah."
    ]
  },

  /* ----------------------------------------------------------- BADROL */
  badrol: {
    tipe: "Si Pengembara Bergaya",
    motto: "\"Kat KL tau, benda ni biasa je.\"",
    mengapa: "Jawapan kau menunjukkan jiwa bebas, yakin, dan sentiasa ingin tahu dunia luar. Kau tak takut tempat baharu, tak kekok dengan orang baharu dan sentiasa ada cerita untuk dikongsi.",
    sifat: { kecoh: 55, garang: 35, rajin: 30, borak: 85, rakus: 60, idea: 65 },
    bagus: [
      { judul: "Berani menjelajah", isi: "Hutan, bandar, jalan yang kau tak kenal, semua kau kunjungi tanpa panik. Kau percaya jalan akan ada." },
      { judul: "Mudah bergaul", isi: "Dalam seminit kau dah kenal separuh majlis. Dalam sepuluh minit kau dah ada geng baharu." },
      { judul: "Tenang menghadapi perubahan", isi: "Rancangan berubah? Kau santai sahaja. Yang penting ada perjalanan." },
      { judul: "Pembawa cerita segar", isi: "Bila kau pulang, kampung dapat berita luar. Kau jambatan antara kampung dan dunia." }
    ],
    lemah: [
      { judul: "Gemar bercerita tentang diri", isi: "\"Kat KL, abang pernah...\" ayat yang sudah dihafal seluruh kampung.", saran: "Selang-seli dengan soalan: \"Kau pula, macam mana?\"" },
      { judul: "Cepat bosan duduk diam", isi: "Terlalu lama di satu tempat, kau mula gelisah.", saran: "Cari projek jangka panjang yang masih rasa seperti pengembaraan." },
      { judul: "Mudah sesat", isi: "Dari segi arah, memang lemah. Dari segi hati, selalu jumpa jalan pulang.", saran: "Muat turun peta. Percayalah." }
    ],
    keadaan: {
      durian: "Kau bandingkan dengan durian yang pernah kau lihat di pasar KL. Kemudian kau minta bahagian.",
      kenduri: "Kau tetamu istimewa yang datang lambat dengan gaya dan cerita baharu.",
      lipas: "Kau pernah tengok yang lebih besar di bandar. Tapi kau tetap lompat sikit.",
      bosan: "Kau naik motosikal. Ke mana-mana. Yang penting bergerak."
    },
    rezeki: ["Pemandu pelancong tak bertauliah", "Penulis blog perjalanan", "Pegawai jualan yang paling disukai pelanggan"],
    serasiSebab: "Kak Ros garang tapi tulen, kau santai tapi ikhlas. Dia perlukan seseorang yang boleh buat dia ketawa, dan kau tak pernah gagal.",
    bukanSerasi: "cikgu",
    bukanSerasiSebab: "Cikgu Besar suka ketepatan masa dan peraturan. Kau selalu \"on the way\" dan sebenarnya belum keluar rumah.",
    sisi: "Ada sisi pengembara dalam diri kau. Kau suka cerita baharu dan tempat yang belum pernah dijejak.",
    nasihat: [
      "Dengar cerita orang sama banyak dengan bercerita.",
      "Datang tepat masa sekurang-kurangnya sekali sebulan. Orang akan terkejut.",
      "Jangan lupa pulang. Kampung sentiasa tunggu kau."
    ]
  },

  /* ------------------------------------------------------------ SALEH */
  saleh: {
    tipe: "Si Serba Boleh Berkilau",
    motto: "\"Guys, tap love dulu sebelum pergi!\"",
    mengapa: "Jawapan kau dipenuhi gaya, keyakinan dan naluri untuk menarik perhatian dengan cara yang menyeronokkan. Kau pandai melihat peluang, pandai bergaya dan paling pandai jadikan apa saja menarik untuk ditonton.",
    sifat: { kecoh: 85, garang: 55, rajin: 80, borak: 95, rakus: 45, idea: 80 },
    bagus: [
      { judul: "Penghibur semula jadi", isi: "Mikrofon ada, penonton ada, atau tidak ada pun kau tetap bersuara. Suasana pasti meriah." },
      { judul: "Pandai nampak peluang", isi: "Pustakawan, DJ, jual online, semua pekerjaan kau jalankan serentak. Kau tahu cara mencari rezeki." },
      { judul: "Gaya yang konsisten", isi: "Pakaian, rambut, gaya bercakap, semua dijaga. Imej yang kuat membuka banyak pintu." },
      { judul: "Cekap berkomunikasi", isi: "Kau boleh menjual apa saja dengan satu ayat dan satu kenyitan mata." }
    ],
    lemah: [
      { judul: "Terlalu sibuk merakam", isi: "Makanan sejuk sebab kau masih cari sudut cantik.", saran: "Makan dulu, kemudian ambil gambar. Atau ambil satu gambar sahaja." },
      { judul: "Dahagakan perhatian", isi: "Bila tidak dipandang, mood kau jatuh.", saran: "Ingat, kau berharga walaupun tidak ada yang tekan love." },
      { judul: "Mulut pedas", isi: "Komen kau kadang menusuk sampai ke tulang.", saran: "Letak lima saat jeda sebelum jawab. Lima saat boleh selamatkan persahabatan." }
    ],
    keadaan: {
      durian: "Kau rakam dulu, kemudian jual dengan slogan \"durian runtuh viral!\".",
      kenduri: "Kau jadi juruacara tak rasmi, sambil memastikan semua orang terkena kamera.",
      lipas: "Kau menjerit, tapi dengan komposisi bagus. Penonton pun ketawa.",
      bosan: "Kau buat siaran langsung walaupun tiada penonton. Pasti ada seorang yang menyertai."
    },
    rezeki: ["Pempengaruh kampung nombor satu", "DJ radio sepenuh masa", "Pengusaha kedai dalam talian dan pelbagai lagi"],
    serasiSebab: "Uncle Muthu masakannya sedap, kau pandai promosi. Bersama kau, kedai tak pernah sepi dan dapur tak pernah malu.",
    bukanSerasi: "atok",
    bukanSerasiSebab: "Tok Dalang bercerita panjang tanpa kamera, kau mahu semuanya ringkas dan boleh dikongsi. Sukar bertemu di tengah.",
    sisi: "Ada sisi bergaya dan pandai menjual dalam diri kau. Kau suka tampil menarik.",
    nasihat: [
      "Sediakan satu hari tanpa telefon. Dunia tetap ada.",
      "Beri kredit kepada rakan sekerja bila berjaya.",
      "Bangga dengan diri sendiri, bukan hanya dengan jumlah tontonan."
    ]
  },

  /* ------------------------------------------------------------- MUTU */
  mutu: {
    tipe: "Si Tukang Masak Hati Emas",
    motto: "\"Aiyo, makan dulu. Cerita nanti.\"",
    mengapa: "Jawapan kau menunjukkan kau rajin, mesra dan percaya bahawa makanan yang dimasak dengan ikhlas boleh mendekatkan sesiapa sahaja. Kau bukan hanya berjualan, kau mengumpulkan orang kampung dalam satu meja.",
    sifat: { kecoh: 55, garang: 30, rajin: 95, borak: 80, rakus: 80, idea: 60 },
    bagus: [
      { judul: "Masakan yang menyatukan", isi: "Kari kau dikenali seluruh kampung. Orang datang lapar, pulang kenyang dan gembira." },
      { judul: "Peramah tahap pakar", isi: "Pelanggan baharu pun terasa seperti kawan lama dalam sepuluh saat." },
      { judul: "Rajin tanpa mengeluh", isi: "Subuh buka kedai, malam tutup kedai. Kau jalani dengan senyuman." },
      { judul: "Murah hati", isi: "Bila ada yang lapar tanpa wang, kau tak tanya banyak. Nasi tetap terhidang." }
    ],
    lemah: [
      { judul: "Susah berhenti bekerja", isi: "Hari cuti pun kau tetap tersenyum di belakang kuali.", saran: "Letakkan papan tanda \"Tutup hari ini\" sekurang-kurangnya sehari seminggu." },
      { judul: "Terlalu banyak rasa-rasa", isi: "Rasa sikit, rasa lagi, rasa lagi. Akhirnya makanan tinggal separuh.", saran: "Sediakan sudu khas untuk merasa. Jangan guna sudu hidangan." },
      { judul: "Mudah mengalah pada rayuan hutang", isi: "\"Esok bayar ya, Uncle.\" Esok tidak pernah datang.", saran: "Letak buku hutang yang jelas. Dan senyum waktu menagih." }
    ],
    keadaan: {
      durian: "Kau fikir seterusnya: durian ini boleh jadi pulut durian, ais kacang atau kari. Kau sudah mula merancang menu.",
      kenduri: "Kau tukang masak utama. Seratus orang? \"Kacang je!\" Kau sudah panaskan kuali.",
      lipas: "Kau pernah menghadapi yang lebih teruk di dapur. Kau tenang, tangkap, buang, sambung masak.",
      bosan: "Bosan bagi kau bermaksud masa untuk mencuba resipi baharu."
    },
    rezeki: ["Pemilik restoran legenda kampung", "Chef katering kenduri", "Pakar resipi rahsia yang tak pernah dikongsi"],
    serasiSebab: "Uncle Ah Tong rajin dan tak berkira. Kau masak, dia betulkan kedai. Pasangan perniagaan paling stabil di kampung.",
    bukanSerasi: "saleh",
    bukanSerasiSebab: "Abang Saleh mahu ambil gambar sebelum makan. Kau mahu makanan dimakan panas-panas. Kali kedua dia ambil gambar, kau sudah mula merajuk.",
    sisi: "Ada sisi tukang masak yang mesra dalam diri kau. Kau rasa senang bila orang makan dengan berselera.",
    nasihat: [
      "Ajar seseorang satu resipi rahsia, supaya kau boleh bercuti.",
      "Naikkan harga sedikit. Kerja keras kau berbaloi.",
      "Makan juga makanan sendiri semasa masih panas."
    ]
  },

  /* ---------------------------------------------------------- AH TONG */
  ahtong: {
    tipe: "Si Tukang Semua Boleh",
    motto: "\"Haiya, buang ini sayang maaa. Boleh pakai lagi!\"",
    mengapa: "Jawapan kau menunjukkan kau praktikal, kuat bekerja dan percaya tiada barang yang tak boleh dibaiki atau dijual semula. Kau bercakap terus terang, kadang kedengaran garang, tapi bila kawan susah kau yang pertama datang.",
    sifat: { kecoh: 75, garang: 60, rajin: 90, borak: 85, rakus: 65, idea: 70 },
    bagus: [
      { judul: "Penyelesai masalah praktikal", isi: "Paip bocor, motor rosak, kerusi patah, semuanya ada penyelesaian. Kau tak perlukan manual." },
      { judul: "Pandai berjimat", isi: "Barang buruk kau jadikan duit. Dalam tangan kau, apa pun ada nilai." },
      { judul: "Berterus terang", isi: "Kau tak pusing-pusing. Orang tahu di mana mereka berdiri dengan kau." },
      { judul: "Hati baik di sebalik suara kuat", isi: "Kalau ada yang susah, kau yang bantu dahulu. Bayaran? Cuma satu cawan kopi." }
    ],
    lemah: [
      { judul: "Suara terlalu kuat", isi: "Niat bercakap biasa, tapi didengar sampai kampung sebelah.", saran: "Bisik sekali-sekala. Mungkin orang lebih menumpukan perhatian." },
      { judul: "Susah buang barang", isi: "Stor kau sudah menyerupai muzium barang lama.", saran: "Tetapkan satu peraturan: jika tak digunakan setahun, dijual atau diberi." },
      { judul: "Sukar rehat", isi: "Rehat bagi kau bermaksud mencari kerja lain.", saran: "Jadualkan waktu rehat seperti kau jadualkan kerja." }
    ],
    keadaan: {
      durian: "Kau terus kira berapa harga, siapa pembeli dan bagaimana mengangkutnya. Durian belum berhenti bergolek, kau sudah ada pelanggan.",
      kenduri: "Kau memasang khemah, mengangkut kerusi dan membaiki lampu yang terputus.",
      lipas: "Kau pukul dengan selipar, buang, siap. Tak ada drama.",
      bosan: "Minum kopi di kedai, bersembang kuat sehingga kampung sebelah ikut mendengar."
    },
    rezeki: ["Tauke kedai barang lama", "Kontraktor serba boleh", "Pakar baik pulih apa saja (kecuali hati yang patah)"],
    serasiSebab: "Uncle Muthu dan kau dua-duanya rajin dan jujur dalam berniaga. Kau bantu kedai dia, dia hidangkan kau makan. Persahabatan paling praktikal.",
    bukanSerasi: "ipin",
    bukanSerasiSebab: "Ipin selalu meninggalkan makanan dan lupa menutup lampu. Setiap kali itu juga kau mula berleter tentang sayang barang.",
    sisi: "Ada sisi tukang praktikal dalam diri kau. Kau tak sabar bila orang membazir.",
    nasihat: [
      "Terima bahawa tidak semua perkara boleh dibaiki.",
      "Kurangkan volume, tambahkan senyuman.",
      "Beri diri hadiah kecil setiap kali berjaya."
    ]
  },

  /* ------------------------------------------------------------ CIKGU */
  cikgu: {
    tipe: "Si Penjaga Peraturan",
    motto: "\"Tunjuk kuku! Dan tolong jangan sebut lipas.\"",
    mengapa: "Jawapan kau memaparkan kau teliti, tegas dan suka keadaan yang teratur. Kau percaya peraturan wujud supaya semua orang selamat dan adil. Di sebalik ketegasan itu, kau sebenarnya sangat mengambil berat.",
    sifat: { kecoh: 45, garang: 85, rajin: 90, borak: 60, rakus: 30, idea: 40 },
    bagus: [
      { judul: "Teliti sampai ke kuku", isi: "Kau nampak benda yang orang lain terlepas pandang. Kebersihan dan keselamatan kampung terjamin." },
      { judul: "Adil dan konsisten", isi: "Peraturan sama untuk semua, tak kira budak nakal atau anak pak lurah." },
      { judul: "Mengambil berat secara tulen", isi: "Setiap teguran kau berpunca daripada rasa sayang. Murid-murid tahu, walaupun mereka takut." },
      { judul: "Disiplin diri yang kukuh", isi: "Kau tepat masa, siap sedia dan jarang terburu-buru. Orang lain belajar daripada kau." }
    ],
    lemah: [
      { judul: "Fobia lipas", isi: "Satu lipas boleh menghapuskan seluruh wibawa kau dalam tiga saat.", saran: "Letakkan satu botol penyembur di tempat yang mudah dicapai. Dan nombor telefon Opah." },
      { judul: "Terlalu fokus pada peraturan", isi: "Kadang-kadang kegembiraan kecil terlepas kerana terlalu fokus pada kesalahan kecil.", saran: "Cari satu perkara baik yang boleh dipuji setiap hari." },
      { judul: "Susah santai", isi: "Rehat pun perlukan jadual.", saran: "Letakkan satu \"waktu tak buat apa-apa\" dalam jadual. Dan patuhi." }
    ],
    keadaan: {
      durian: "Kau tanya: siapa yang jatuhkan? Sudah basuh tangan belum? Durian ini selamat dimakan?",
      kenduri: "Kau berdiri di pintu masuk dan periksa kuku setiap tetamu. Kuku hitam? Tak boleh masuk.",
      lipas: "Kau naik atas meja, menjerit, dan wibawa runtuh buat seketika. Jangan sebut insiden ini.",
      bosan: "Kau memeriksa beg, menyemak buku dan memastikan semua sudah siap. Walaupun tiada yang minta."
    },
    rezeki: ["Guru besar sekolah", "Pegawai kebersihan dan keselamatan", "Pemeriksa kuku rasmi kenduri"],
    serasiSebab: "Kak Ros dan kau sama-sama suka segala-galanya teratur. Kamu faham antara satu sama lain tanpa perlu berkata banyak. Dua jeling sudah cukup.",
    bukanSerasi: "upin",
    bukanSerasiSebab: "Upin suka melanggar rancangan dan membuat idea di luar kotak. Setiap hari kau perlu menarik nafas panjang.",
    sisi: "Ada sisi tertib dan berhati-hati dalam diri kau. Kau suka semuanya kemas dan selamat.",
    nasihat: [
      "Latih diri hadapi satu ketakutan kecil setiap bulan (bukan lipas dahulu).",
      "Puji tiga orang setiap hari. Ia lebih berkesan daripada satu teguran.",
      "Izinkan kekecohan kecil. Kadang-kadang ia membawa kenangan terbaik."
    ]
  }
};

// Mesej lucu semasa "mengira" keputusan
const MESEJ_KIRA = [
  "Menimbang durian satu-satu... ⚖️",
  "Opah tengah baca jawapan kau... 👵",
  "Rambo kokok minta cepat! 🐓",
  "Uncle Muthu tengah rasa kari takdir... 🍛",
  "Cikgu Besar periksa kuku jawapan... 🧼",
  "Ipin curi satu ayam goreng. Sabar ya! 🍗",
  "Hampir siap, durian dah nak runtuh... 💥"
];

// Gelembung kecil bila durian besar di layar awal diketuk
const KATA_DURIAN = [
  "Eh! Jangan ketuk, nanti runtuh! 😳",
  "Aku ini RAJA durian, tau! 👑",
  "Bau aku kuat? Itu tanda cinta! 💛",
  "Jangan belah aku lagi, sakit! 😭",
  "Ada yang nak beli? Harga naik! 💰",
  "Gedebuk! Itu bukan aku, itu Upin. 🤫"
];
