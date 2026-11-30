
/* =====================================================================
   BAGIAN 1: DATA KUIS  (bagian ini yang paling sering kamu ubah)
   ===================================================================== */

const PENGATURAN = {
  judul: "Kau Siapa di Kampung Durian Runtuh?",
  sambutan: "Jom tengok! Kau ni sebenarnya siapa dekat kampung, hah? 👀",

  // Nama pemain: paling banyak 15 huruf. Kalau kosong, dipakai "Kawan".
  maksNama: 15,
  namaCadangan: "Kawan",

  // SUARA: file ada di file .mp3 di folder yang sama dengan index.html. Kalau upload ke GitHub, semua file
  // WAJIB ikut diupload, kalau tidak musik & klik akan diam.
  musik: "backsound.mp3",
  suaraKlik: "klik.mp3",
  suaraMenang: "menang.mp3",

  // Konfeti jatuh selama berapa milidetik (3000 = 3 detik)
  lamaKonfeti: 3000,

  // Berapa lama reaksi ("Alamak!") tampil sebelum pindah soal (milidetik)
  jedaReaksi: 700
};

const PERTANYAAN = [
  {
    tanya: "Alamak, dah pagi! Mata baru buka, kau buat apa dulu? 🌅",
    pilihan: [
      { judul: "Kejutkan satu kampung",
        deskripsi: "Aku bangun, semua WAJIB bangun lah! 🐓",
        kode: "rambo" },
      { judul: "Masak sarapan",
        deskripsi: "Perut cucu kosong, mana boleh weh! 🍳",
        kode: "opah" },
      { judul: "Cari kawan main",
        deskripsi: "Mandi? Nanti-nanti lah. Jom main! 🤩",
        kode: "upin" },
      { judul: "Buka kedai",
        deskripsi: "Aiyo adik, rezeki tak tunggu orang! 🍛",
        kode: "mutu" }
    ]
  },
  {
    tanya: "GEDEBUK!!! Durian jatuh depan mata. Kau buat apa, weh? 💥",
    pilihan: [
      { judul: "Sambar dulu!",
        deskripsi: "Selipar tercabut? Lantak lah! 🩴",
        kode: "ipin" },
      { judul: "Jangan sentuh!",
        deskripsi: "Haiya! Itu duit punya maaa! 💰",
        kode: "ahtong" },
      { judul: "Bercerita dulu",
        deskripsi: "\"Zaman Atok muda dulu kan...\" 👴",
        kode: "atok" },
      { judul: "Bagi sama rata",
        deskripsi: "Semua dapat, tak payah gaduh-gaduh 🥰",
        kode: "opah" }
    ]
  },
  {
    tanya: "Ada kenduri besar! Makanan melimpah. Kau jadi apa pula? 🎉",
    pilihan: [
      { judul: "Tukang periksa kuku",
        deskripsi: "Kuku hitam? Tak boleh makan! 🧼",
        kode: "cikgu" },
      { judul: "Tukang masak",
        deskripsi: "Seratus orang? Kacang je lah, adik! 🔥",
        kode: "mutu" },
      { judul: "Tetamu dari KL",
        deskripsi: "\"Kat KL kan, abang pernah...\" 😎",
        kode: "badrol" },
      { judul: "Ketua suruh-suruh",
        deskripsi: "Hah! Yang duduk tu, angkat kerusi! 📋",
        kode: "ros" }
    ]
  },
  {
    tanya: "Mak aih, satu kampung kecoh! Kau macam mana? 🚨",
    pilihan: [
      { judul: "Tenangkan orang",
        deskripsi: "Sabar, sabar... jom bincang elok-elok 🤝",
        kode: "atok" },
      { judul: "Jerit SENYAP!",
        deskripsi: "Pembaris dah naik. Habislah korang! 📏",
        kode: "cikgu" },
      { judul: "Cari siapa punya angkara",
        deskripsi: "Siapa buat?! Baik mengaku cepat! 👀",
        kode: "ros" },
      { judul: "Pergi siasat",
        deskripsi: "Eh eh, apa jadi tu? Jom tengok! 🔍",
        kode: "upin" }
    ]
  },
  {
    tanya: "Perut dah berbunyi kruk-kruk. Kau nak makan apa? 😋",
    pilihan: [
      { judul: "Ayam goreng!",
        deskripsi: "Sedapnyaaa! Lain-lain tak nak 🍗",
        kode: "ipin" },
      { judul: "Masakan rumah!",
        deskripsi: "Makan ramai-ramai, itu baru berkatttt! 🥰",
        kode: "opah" },
      { judul: "Masakan sendiri",
        deskripsi: "Rasa sikit... sikit lagi... eh, habis! 👨‍🍳",
        kode: "mutu" },
      { judul: "Makanan viral",
        deskripsi: "Jap! Jangan makan, nak snap dulu 📸",
        kode: "saleh" }
    ]
  },
  {
    tanya: "Dompet dah nangis. Macam mana kau cari duit? 💸",
    pilihan: [
      { judul: "Jual online",
        deskripsi: "Beli lah sis, murah je tau! 🎤",
        kode: "saleh" },
      { judul: "Buat semua kerja",
        deskripsi: "Besi buruk pun boleh jadi duit maaa 🧰",
        kode: "ahtong" },
      { judul: "Kerja kebun",
        deskripsi: "Pelan-pelan, asal berhasil lah 🌳",
        kode: "atok" },
      { judul: "Merantau ke KL",
        deskripsi: "Balik nanti, gaya mesti lain sikit 🏙️",
        kode: "badrol" }
    ]
  },
  {
    tanya: "Tak ada kerja, bosan gila. Kau buat apa? 🛋️",
    pilihan: [
      { judul: "Ronda halaman",
        deskripsi: "Siapa lalu sini, minta izin dulu! 😤",
        kode: "rambo" },
      { judul: "Periksa beg orang",
        deskripsi: "Hah! Apa kamu sorok tu? 🎒",
        kode: "cikgu" },
      { judul: "Minum kopi, borak",
        deskripsi: "Borak pelan je... sampai kampung sebelah dengar ☕",
        kode: "ahtong" },
      { judul: "Lukis komik",
        deskripsi: "Jangan kacau! Pergi main jauh-jauh! ✏️",
        kode: "ros" }
    ]
  },
  {
    tanya: "Kawan kau nangis teresak-esak. Kau buat apa? 😢",
    pilihan: [
      { judul: "Bagi ayam goreng",
        deskripsi: "Nah... tapi sikit je tau 🥺",
        kode: "ipin" },
      { judul: "Ajak jalan-jalan",
        deskripsi: "Jom! Sesat sikit tak apa lah 🗺️",
        kode: "badrol" },
      { judul: "Bagi nasihat",
        deskripsi: "Dengar sini... eh, dah tidur pula? 💬",
        kode: "atok" },
      { judul: "Buatkan minum",
        deskripsi: "Minum dulu adik, jangan sedih-sedih ☕",
        kode: "mutu" }
    ]
  },
  {
    tanya: "Cuba mengaku, perangai kau macam mana? ✨",
    pilihan: [
      { judul: "Perasan raja",
        deskripsi: "Satu kampung ni, aku punya! 👑",
        kode: "rambo" },
      { judul: "Sabar je",
        deskripsi: "Hai, budak-budak ni... sabar je lah 😇",
        kode: "opah" },
      { judul: "Ikut kawan",
        deskripsi: "Betul, betul, betul! (apa tadi?) 👍",
        kode: "ipin" },
      { judul: "Berani gila",
        deskripsi: "Hutan? Alah, kecil punya hal! 👟",
        kode: "badrol" }
    ]
  },
  {
    tanya: "Dah besar nanti, kau nak jadi apa? 🌟",
    pilihan: [
      { judul: "Jadi ketua geng",
        deskripsi: "Semua kena ikut aku, tau! 🚀",
        kode: "upin" },
      { judul: "Jadi orang senang",
        deskripsi: "Kerja kuat, kira betul-betul maaa 🪙",
        kode: "ahtong" },
      { judul: "Jadi artis terkenal",
        deskripsi: "Nak tandatangan? Beratur dulu ya ✨",
        kode: "saleh" },
      { judul: "Banggakan keluarga",
        deskripsi: "Lepas tu adik-adik jangan nakal lagi! ❤️",
        kode: "ros" }
    ]
  },
  {
    tanya: "AAAA!!! Lipas terbang!!! Kau buat apa?! 🪳",
    pilihan: [
      { judul: "Panjat meja",
        deskripsi: "Mak aih! Jangan dekat saya! 😱",
        kode: "cikgu" },
      { judul: "Lawan lipas tu",
        deskripsi: "Kau cari pasal ya? Mari sini! 🥊",
        kode: "rambo" },
      { judul: "Jerit sambil live",
        deskripsi: "Guysss tolong guysss! Tap-tap dulu! 📱",
        kode: "saleh" },
      { judul: "Tangkap lipas",
        deskripsi: "Wah, boleh terbang! Nak tengok! 🫙",
        kode: "upin" }
    ]
  }
];

// Urutan 11 karakter.
const KARAKTER = ["opah", "upin", "ipin", "atok", "rambo", "ros", "badrol", "saleh", "mutu", "ahtong", "cikgu"];

// Data tiap karakter:
//   nama / emoji / gambar  = tampilan (gambar kosong atau tidak ada file -> pakai emoji)
//   julukan                = gelar lucu
//   teks                   = deskripsi
//   jurus                  = "jurus andalan" (versi kocak)
//   pantang                = hal yang paling dibenci
//   serasi                 = kode karakter yang paling cocok jadi kawan
const HASIL = {
  opah: {
    nama: "Opah", emoji: "👵", gambar: GAMBAR.opah,
    julukan: "Ratu Sabar",
    teks: "Alahai, sabarnya kau ni! Masakan sedap, nasihat pun sedap. Cucu buat hal? Tegur lembut, lepas tu suruh makan 🥰",
    jurus: "Pelukan Maut Tambah Nasi",
    pantang: "Cucu tak makan",
    serasi: "atok"
  },
  upin: {
    nama: "Upin", emoji: "👦", gambar: GAMBAR.upin,
    julukan: "Ketua Geng",
    teks: "Idea kau banyak betul, kaki pun tak reti diam! Kalau kampung tiba-tiba kecoh, mesti kau punya angkara 🤩",
    jurus: "Seribu Idea Dalam Satu Minit",
    pantang: "Duduk diam",
    serasi: "ipin"
  },
  ipin: {
    nama: "Ipin", emoji: "🧒", gambar: GAMBAR.ipin,
    julukan: "Raja Ayam Goreng",
    teks: "Hati lembut, senang ketawa, setia dengan geng. Ayam goreng? Perut sentiasa ada tempat! Betul, betul, betul! 🍗",
    jurus: "Mata Berkaca Minta Ayam",
    pantang: "Ayam habis",
    serasi: "upin"
  },
  atok: {
    nama: "Tok Dalang", emoji: "🧓", gambar: GAMBAR.atok,
    julukan: "Gudang Cerita",
    teks: "Bijak dan tenang, orang kampung suka mengadu dekat kau. Cerita kau pula... panjang betul, sampai ada yang lelap 😴",
    jurus: "Cerita Panjang Pengantar Tidur",
    pantang: "Orang tidur masa dia cerita",
    serasi: "opah"
  },
  rambo: {
    nama: "Rambo", emoji: "🐓", gambar: GAMBAR.rambo,
    julukan: "Raja Tak Dilantik",
    teks: "Aduhai, yakinnya! Suara paling nyaring, satu halaman kau punya. Siapa lantik? Tak payah tanya lah 🐓",
    jurus: "Kokok Subuh Tahap Dewa",
    pantang: "Orang lalu tak minta izin",
    serasi: "atok"
  },
  ros: {
    nama: "Kak Ros", emoji: "👩", gambar: GAMBAR.ros,
    julukan: "Singa Rumah",
    teks: "Garang tu garang, tapi rajin dan pandai lukis komik. Sekali jeling, semua senyap. Dalam hati, sayang keluarga sangat ❤️",
    jurus: "Jelingan Maut Satu Kampung Senyap",
    pantang: "Komik diusik",
    serasi: "badrol"
  },
  badrol: {
    nama: "Badrul", emoji: "😎", gambar: GAMBAR.badrol,
    julukan: "Budak Bandar",
    teks: "Budak bandar, jiwa mengembara! Rileks, berani, senang diajak jalan. Balik kampung mesti bawa cerita baru 🏍️",
    jurus: "Cerita KL Tak Habis-habis",
    pantang: "Duduk rumah saja",
    serasi: "ros"
  },
  saleh: {
    nama: "Abang Saleh", emoji: "🎤", gambar: GAMBAR.saleh,
    julukan: "Si Serba Boleh",
    teks: "Pustakawan bergerak, DJ radio, jual online, semua kau sapu! Gaya nombor satu, mulut pun pedas sikit 💅",
    jurus: "Live Jualan Tak Reti Berhenti",
    pantang: "Tak dipandang",
    serasi: "mutu"
  },
  mutu: {
    nama: "Uncle Muthu", emoji: "🍛", gambar: GAMBAR.mutu,
    julukan: "Tuan Kedai",
    teks: "Rajin, peramah, tukang masak andalan kampung. Orang datang lapar, balik kenyang. Aiyo, terbaik lah! 🍛",
    jurus: "Kari Sakti, Lapar Terus Lari",
    pantang: "Pelanggan balik lapar",
    serasi: "ahtong"
  },
  ahtong: {
    nama: "Uncle Ah Tong", emoji: "🧰", gambar: GAMBAR.ahtong,
    julukan: "Raja Serba Kerja",
    teks: "Haiya! Suara kuat, cakap terus terang, semua kerja boleh buat. Nampak garang sikit, tapi kawan susah kau tolong maaa 🧰",
    jurus: "Tukul Ajaib, Semua Siap",
    pantang: "Barang elok dibuang",
    serasi: "mutu"
  },
  cikgu: {
    nama: "Cikgu Besar", emoji: "👩‍🏫", gambar: GAMBAR.cikgu,
    julukan: "Polis Disiplin",
    teks: "Tegas, teliti, suka peraturan. Kau muncul je, semua terus tengok kuku. Garang pun, kau ambil berat. Cuma... jangan sebut lipas! 🪳",
    jurus: "Periksa Kuku Mendadak",
    pantang: "Lipas",
    serasi: "ros"
  }
};

// Reaksi singkat yang muncul setelah pemain menjawab
const REAKSI = [
  "Alamak! 😆", "Aiyo! 😂", "Mak aih! 🤭", "Amboi! 😏",
  "Wah! 🤩", "Haiya! 😅", "Eh eh! 👀", "Hah, yelah tu! 😜",
  "Betul, betul, betul! 👍", "Ooo macam tu! 🧐", "Sah ada bakat! 😎", "Hmm, mencurigakan... 🕵️",
  "Gedebuk! 💥", "Kau ni kan! 🤣"
];

// Latar dari pagi ke malam. Warnanya ada di style.css (cari "data-waktu").
const WAKTU = [
  { nama: "pagi",   matahari: "🌅" },
  { nama: "siang",  matahari: "☀️" },
  { nama: "petang", matahari: "🌇" },
  { nama: "malam",  matahari: "🌙" }
];

