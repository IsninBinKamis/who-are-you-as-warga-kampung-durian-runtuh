/* =====================================================================
   BAGIAN 2: LOGIKA KUIS  (tidak perlu diubah)
   ===================================================================== */

// ---------- Catatan keadaan permainan ----------
let indeksSoal = 0;          // soal ke berapa (mulai dari 0)
let skorKarakter = {};       // poin tiap karakter
let terkunci = false;        // true = klik diabaikan (anti klik ganda)
let karakterTerpilih = null; // data karakter hasil
let kodeHasil = "";          // kode hasil, misalnya "opah"
let namaPemain = "";         // nama yang diketik pemain (boleh kosong)
let tigaTeratas = [];        // 3 karakter teratas + persennya
let kartuSiap = null;        // gambar kartu hasil (dibuat saat hasil muncul)
let nomorKartu = 0;          // penanda supaya kartu lama tidak menimpa kartu baru
let jawabanPemain = [];      // catatan semua jawaban (untuk bagian "Kenapa kau dapat ini?")
let pemasangKira = null;     // pengatur waktu layar "mengira"
let reaksiTerakhir = -1;     // supaya reaksi yang sama tidak muncul dua kali berturut-turut

// Mengambil elemen HTML berdasarkan id
const el = (id) => document.getElementById(id);
const layar = [el("layar-awal"), el("layar-pertanyaan"), el("layar-kira"), el("layar-hasil"), el("layar-galeri")];
const tombolMusik = el("tombol-musik");

// Pemain yang mematikan animasi di perangkatnya ("kurangi animasi")
const animasiDikurangi = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- SUARA ----------
// Musik latar & efek klik adalah FILE .mp3 (satu folder dengan index.html).
// Aturan browser: suara baru boleh bunyi SETELAH pemain mengetuk/klik layar.
// Jadi musik dimulai otomatis pada ketukan pertama di mana saja.
let audioLatar = null;       // musik latar (diulang terus)
let klikDasar = null;        // contoh suara klik (disalin tiap kali dipakai)
let musikDimatikan = false;  // true = pemain sengaja mematikan musik

// Sumber audio: kalau berupa data (file tertanam), ubah jadi Blob supaya stabil di HP/pratinjau
const cacheSumber = {};
function sumberAudio(s) {
  if (!s || s.indexOf("data:") !== 0) return s;
  if (cacheSumber[s]) return cacheSumber[s];
  try {
    const koma = s.indexOf(",");
    const mime = s.slice(5, s.indexOf(";")) || "audio/mpeg";
    const bin = atob(s.slice(koma + 1));
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return (cacheSumber[s] = URL.createObjectURL(new Blob([arr], { type: mime })));
  } catch (e) { return s; }
}

function siapkanAudio() {
  if (PENGATURAN.musik) {
    audioLatar = new Audio(sumberAudio(PENGATURAN.musik));
    audioLatar.loop = true;        // diulang terus
    audioLatar.volume = 0.4;       // 0 = hening, 1 = paling keras
    audioLatar.preload = "auto";
    audioLatar.addEventListener("playing", () => tandaiMusik(true));
    audioLatar.addEventListener("pause", () => tandaiMusik(false));
    audioLatar.addEventListener("error", () => {
      tandaiMusik(false);
      pesanMusik("File musik tak jumpa. Pastikan file .mp3 ikut diupload ya! 🙏", 5000);
    });
  }
  if (PENGATURAN.suaraKlik) {
    klikDasar = new Audio(sumberAudio(PENGATURAN.suaraKlik));
    klikDasar.preload = "auto";
  }
}

// Efek klik: salinan baru tiap kali, supaya klik cepat-cepat tetap bunyi semua
function bunyiKlik() {
  if (!klikDasar) return;
  try {
    const efek = klikDasar.cloneNode();
    efek.volume = 0.7;
    efek.play().catch(() => {});
  } catch (e) { /* diam saja */ }
}

// Efek lain (misalnya suara menang)
function bunyi(file) {
  if (!file) return;
  const efek = new Audio(sumberAudio(file));
  efek.volume = 0.6;
  efek.play().catch(() => {});
}

// Menampilkan keadaan tombol musik (ikon 🔊 atau 🔇)
function tandaiMusik(menyala) {
  tombolMusik.textContent = menyala ? "🔊" : "🔇";
  tombolMusik.setAttribute("aria-pressed", String(menyala));
  tombolMusik.classList.toggle("perlu-ketuk", !menyala && !musikDimatikan);
}

// Pesan kecil di samping tombol musik, hilang sendiri
let waktuPesanMusik = null;
function pesanMusik(teks, lama) {
  const pesan = el("pesan-musik");
  pesan.textContent = teks;
  pesan.classList.remove("sembunyi");
  clearTimeout(waktuPesanMusik);
  waktuPesanMusik = setTimeout(() => pesan.classList.add("sembunyi"), lama || 2000);
}

// Tombol 🔊/🔇: nyalakan atau matikan musik
function aturMusik() {
  if (!audioLatar) return pesanMusik("Musik belum ada");
  if (audioLatar.paused) {
    musikDimatikan = false;
    audioLatar.play().catch(() => pesanMusik("Musik gagal diputar. Coba ketuk sekali lagi 🙏", 3000));
  } else {
    musikDimatikan = true;
    audioLatar.pause();
  }
}

// Ketukan pertama di mana saja = musik mulai. Diulang sampai benar-benar bunyi.
function bukaKunciMusik(e) {
  if (!audioLatar || musikDimatikan || !audioLatar.paused) return;
  if (e && e.target && e.target.closest && e.target.closest("#tombol-musik")) return;
  const janji = audioLatar.play();
  if (janji && janji.catch) janji.catch(() => {});
}
["pointerdown", "touchend", "click", "keydown"].forEach((nama) => {
  document.addEventListener(nama, bukaKunciMusik, true);
});

// Efek klik untuk SEMUA tombol (<button>): jawaban, galeri, simpan, ulang, musik...
// Dipasang di tingkat dokumen supaya tombol buatan script pun ikut bunyi.
document.addEventListener("click", (e) => {
  if (e.target.closest && e.target.closest("button")) bunyiKlik();
}, true);

// ---------- TAMPILAN AWAL ----------
// Judul warna-warni: setiap huruf diberi warna bergantian
function pasangTeksAwal() {
  const warna = ["huruf-kuning", "huruf-biru", "huruf-merah"];
  const judul = el("judul-utama");
  let urutan = 0;
  judul.textContent = "";
  judul.setAttribute("aria-label", PENGATURAN.judul); // agar pembaca layar tidak mengeja

  PENGATURAN.judul.split(" ").forEach((kata) => {
    const bungkus = document.createElement("span");
    bungkus.style.whiteSpace = "nowrap";   // satu kata tidak terbelah
    bungkus.setAttribute("aria-hidden", "true");
    for (const huruf of kata) {
      const span = document.createElement("span");
      span.textContent = huruf;
      span.className = warna[urutan++ % warna.length];
      bungkus.appendChild(span);
    }
    judul.append(bungkus, " ");
  });
  el("teks-sambutan").textContent = PENGATURAN.sambutan;
  el("isi-nama").maxLength = PENGATURAN.maksNama;
}

// Menampilkan satu layar, menyembunyikan yang lain
function gantiLayar(id) {
  layar.forEach((s) => s.classList.toggle("sembunyi", s.id !== id));
  window.scrollTo(0, 0);
}

// ---------- NAMA PEMAIN ----------
// Merapikan nama: buang spasi berlebih dan karakter aneh, batasi panjangnya
function bersihkanNama(teks) {
  const rapi = String(teks || "")
    .replace(/[\u0000-\u001f\u007f]/g, "")   // buang karakter kontrol
    .replace(/\s+/g, " ")
    .trim();
  return Array.from(rapi).slice(0, PENGATURAN.maksNama).join("").trim();
}
// Nama yang dipakai di layar; kalau kosong jadi "Kawan"
const namaTampil = () => namaPemain || PENGATURAN.namaCadangan;

// ---------- SKOR ----------
// Semua poin kembali ke 0
function resetSkor() {
  jawabanPemain = [];
  skorKarakter = {};
  KARAKTER.forEach((kode) => { skorKarakter[kode] = 0; });
}

// Mengacak urutan (metode Fisher-Yates) tanpa mengubah data asli
function acak(daftar) {
  const salinan = daftar.slice();
  for (let i = salinan.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [salinan[i], salinan[j]] = [salinan[j], salinan[i]];
  }
  return salinan;
}

// ---------- LATAR: PAGI -> SIANG -> PETANG -> MALAM ----------
// Warna latarnya diatur di style.css lewat atribut data-waktu di <body>.
function aturLatarWaktu(indeksWaktu) {
  const w = WAKTU[indeksWaktu];
  document.body.dataset.waktu = w.nama;
  el("dekor-langit").textContent = w.matahari;
}

// Menentukan waktu dari nomor soal (soal 1 = pagi, soal terakhir = malam)
function aturLatarSoal(nomor) {
  const total = PERTANYAAN.length;
  const r = total > 1 ? (nomor - 1) / (total - 1) : 0;   // 0 sampai 1
  aturLatarWaktu(r < 0.2 ? 0 : r < 0.5 ? 1 : r < 0.75 ? 2 : 3);
}

// ---------- PROGRES: DURIAN MENGGELINDING ----------
function aturProgres(nomor) {
  const total = PERTANYAAN.length;
  const p = total > 1 ? (nomor - 1) / (total - 1) : 1;    // 0 sampai 1
  const jalur = el("jalur-durian");
  jalur.style.setProperty("--p", p);                      // CSS memindahkan durian
  jalur.setAttribute("aria-valuenow", String(nomor));
  jalur.setAttribute("aria-valuemax", String(total));
  el("putaran-durian").style.transform = "rotate(" + Math.round(p * 720) + "deg)";  // berputar 2x
  el("teks-progres").textContent = "Soal " + nomor + " dari " + total;
}

// ---------- ALUR KUIS ----------
function mulaiKuis() {
  namaPemain = bersihkanNama(el("isi-nama").value);
  el("isi-nama").value = namaPemain;
  indeksSoal = 0;
  resetSkor();
  gantiLayar("layar-pertanyaan");
  tampilkanPertanyaan();
}

function tampilkanPertanyaan() {
  const soal = PERTANYAAN[indeksSoal];
  const nomor = indeksSoal + 1;

  // Kunci sebentar, supaya ketukan kedua tidak menjawab soal baru
  terkunci = true;
  setTimeout(() => { terkunci = false; }, 350);

  aturProgres(nomor);
  aturLatarSoal(nomor);
  el("teks-pertanyaan").textContent = soal.tanya;

  // Buat tombol jawaban dengan urutan acak
  const daftar = el("daftar-jawaban");
  daftar.textContent = "";
  acak(soal.pilihan).forEach((item) => {
    const tombol = document.createElement("button");
    tombol.type = "button";
    tombol.className = "tombol tombol-jawaban";

    const judul = document.createElement("span");
    judul.className = "pilihan-judul";
    judul.textContent = item.judul;

    const deskripsi = document.createElement("span");
    deskripsi.className = "pilihan-deskripsi";
    deskripsi.textContent = item.deskripsi;

    tombol.append(judul, deskripsi);
    tombol.addEventListener("click", () => pilihJawaban(item.kode, tombol));
    daftar.appendChild(tombol);
  });

  // Ulangi animasi masuk
  const wadah = el("wadah-soal-animasi");
  wadah.classList.remove("animasi-masuk");
  void wadah.offsetWidth;   // trik agar browser memulai animasi dari awal
  wadah.classList.add("animasi-masuk");

  el("teks-pertanyaan").focus({ preventScroll: true }); // bantu pengguna keyboard
  window.scrollTo(0, 0);
}

function pilihJawaban(kode, tombolDipilih) {
  if (terkunci) return;
  terkunci = true;

  el("daftar-jawaban").querySelectorAll("button").forEach((b) => { b.disabled = true; });
  tombolDipilih.classList.add("terpilih");

  if (kode in skorKarakter) skorKarakter[kode] += 1;
  jawabanPemain.push({
    no: indeksSoal + 1,
    tanya: PERTANYAAN[indeksSoal].tanya,
    judul: tombolDipilih.querySelector(".pilihan-judul").textContent,
    kode: kode
  });

  tampilkanReaksi(tombolDipilih);

  // Beri waktu sebentar supaya reaksi sempat terbaca
  setTimeout(() => {
    indeksSoal++;
    if (indeksSoal < PERTANYAAN.length) tampilkanPertanyaan();
    else mulaiMengira();
  }, PENGATURAN.jedaReaksi);
}

// Gelembung kecil ("Alamak!", "Aiyo!", ...) di atas jawaban yang dipilih
function tampilkanReaksi(tombol) {
  let i;
  do { i = Math.floor(Math.random() * REAKSI.length); } while (i === reaksiTerakhir && REAKSI.length > 1);
  reaksiTerakhir = i;
  const gelembung = document.createElement("span");
  gelembung.className = "reaksi";
  gelembung.setAttribute("aria-hidden", "true");   // hiasan saja
  gelembung.textContent = REAKSI[i];
  tombol.appendChild(gelembung);
}

// ---------- HASIL ----------
// Cari poin tertinggi; kalau seri, dipilih acak di antara yang seri
function cariPemenang(skor) {
  const tertinggi = Math.max(...Object.values(skor));
  const kandidat = Object.keys(skor).filter((k) => skor[k] === tertinggi);
  return kandidat[Math.floor(Math.random() * kandidat.length)];
}

// Membuat gambar karakter di dalam sebuah wadah.
// Kalau file gambar tidak ada atau gagal dimuat, otomatis pakai emoji.
function isiGambar(wadah, karakter) {
  function pakaiEmoji() {
    const span = document.createElement("span");
    span.className = "emoji-karakter";
    span.textContent = karakter.emoji;
    span.setAttribute("role", "img");
    span.setAttribute("aria-label", karakter.nama);
    wadah.replaceChildren(span);
  }

  if (!karakter.gambar) return pakaiEmoji();

  const img = document.createElement("img");
  img.className = "gambar-karakter";
  img.alt = karakter.nama;
  img.onerror = pakaiEmoji;
  img.src = karakter.gambar;
  wadah.replaceChildren(img);
}

// Persentase = poin karakter dibagi jumlah soal (11).
// Pemenang SELALU paling atas, jadi karakter utama = yang teratas.
function hitungPersen(pemenang) {
  const urutanAcak = acak(KARAKTER);   // supaya yang seri tidak selalu urutan yang sama
  return urutanAcak
    .sort((a, b) => skorKarakter[b] - skorKarakter[a] || (b === pemenang) - (a === pemenang))
    .slice(0, 3)
    .filter((k) => skorKarakter[k] > 0)
    .map((k) => ({
      kode: k,
      nama: HASIL[k].nama,
      persen: Math.round((skorKarakter[k] / PERTANYAAN.length) * 100)
    }));
}

function tampilkanPersen() {
  const wadah = el("daftar-persen");
  wadah.textContent = "";
  tigaTeratas.forEach((item) => {
    const baris = document.createElement("div");
    baris.className = "baris-persen";
    baris.innerHTML = '<div class="label-persen"><span></span><span></span></div>' +
      '<div class="batang-luar" aria-hidden="true"><div class="batang-dalam"></div></div>';
    const label = baris.querySelectorAll("span");
    label[0].textContent = item.nama;
    label[1].textContent = item.persen + "%";
    baris.querySelector(".batang-dalam").style.width = item.persen + "%";
    wadah.appendChild(baris);
  });
}

// Teks "kawan serasi", dipakai di layar hasil dan di kartu gambar
function teksSerasi(karakter) {
  const kawan = HASIL[karakter.serasi];
  return kawan.nama + " " + kawan.emoji;
}

function judulHasilTeks() {
  return namaTampil() + ", kau itu " + karakterTerpilih.nama.toUpperCase() + "!";
}

// Layar lawak "mengira" sebelum hasil keluar (cuma ± 2.5 detik)
function mulaiMengira() {
  gantiLayar("layar-kira");
  let n = 0;
  const teks = el("teks-kira");
  teks.textContent = MESEJ_KIRA[0];
  clearInterval(pemasangKira);
  pemasangKira = setInterval(() => {
    n = (n + 1) % MESEJ_KIRA.length;
    teks.textContent = MESEJ_KIRA[n];
  }, 650);
  setTimeout(() => {
    clearInterval(pemasangKira);
    tampilkanHasil();
  }, animasiDikurangi() ? 900 : 2600);
}

// Helper kecil: bikin elemen + teks (pakai textContent, jadi aman)
function buat(tag, kelas, teks) {
  const x = document.createElement(tag);
  if (kelas) x.className = kelas;
  if (teks !== undefined) x.textContent = teks;
  return x;
}

// ---- Bab 1: kenapa kau dapat hasil ini (berdasarkan jawaban SENDIRI) ----
function isiBukti(kode) {
  const A = ANALISIS[kode];
  el("mengapa-teks").textContent = A.mengapa;

  const cocok = jawabanPemain.filter((j) => j.kode === kode);
  el("bukti-ringkas").textContent = "🧾 " + cocok.length + " dari " + PERTANYAAN.length +
    " jawapan kau memilih jalan " + HASIL[kode].nama + ". Ini buktinya:";

  const daftar = el("daftar-bukti");
  daftar.textContent = "";
  cocok.forEach((j) => {
    const li = buat("li", "bukti");
    li.append(buat("span", "bukti-no", "Soal " + j.no), buat("span", "bukti-jawab", "\"" + j.judul + "\""));
    daftar.appendChild(li);
  });

  // Sisa jawaban menyebar ke siapa?
  const lain = {};
  jawabanPemain.filter((j) => j.kode !== kode).forEach((j) => { lain[j.kode] = (lain[j.kode] || 0) + 1; });
  const sisa = Object.keys(lain).sort((x, y) => lain[y] - lain[x]);
  if (sisa.length) {
    const li = buat("li", "bukti bukti-lain");
    li.append(buat("span", "bukti-no", "Selebihnya"),
      buat("span", "bukti-jawab", sisa.map((k) => HASIL[k].nama + " " + lain[k] + "×").join(", ")));
    daftar.appendChild(li);
  }
}

// ---- Bab 2: ukuran sifat ----
function isiUkuran(kode) {
  const wadah = el("daftar-ukuran");
  wadah.textContent = "";
  UKURAN.forEach((u) => {
    const nilai = ANALISIS[kode].sifat[u.kunci];
    const condongKanan = nilai >= 50;
    const persen = condongKanan ? nilai : 100 - nilai;
    const baris = buat("div", "ukuran");
    const judulUkuran = buat("p", "ukuran-judul", persen + "% " + (condongKanan ? u.kanan : u.kiri));
    judulUkuran.style.color = u.warna;
    baris.appendChild(judulUkuran);
    const jalur = buat("div", "jalur-ukuran");
    jalur.setAttribute("aria-hidden", "true");
    jalur.style.background = u.warna;
    const titik = buat("span", "titik-ukuran");
    titik.style.left = nilai + "%";
    jalur.appendChild(titik);
    baris.appendChild(jalur);
    const hujung = buat("div", "hujung-ukuran");
    hujung.append(buat("span", "", u.kiri), buat("span", "", u.kanan));
    baris.appendChild(hujung);
    wadah.appendChild(baris);
  });
}

// ---- Bab 3 & 4: kelebihan / kelemahan ----
function isiKad(wadahId, daftar, jenis) {
  const wadah = el(wadahId);
  wadah.textContent = "";
  daftar.forEach((x, i) => {
    const kad = buat("article", "kad kad-" + jenis);
    kad.append(buat("h4", "kad-judul", (jenis === "bagus" ? "✨ " : "🙈 ") + x.judul), buat("p", "kad-isi", x.isi));
    if (x.saran) {
      const s = buat("p", "kad-saran");
      s.append(buat("strong", "", "💊 Ubat: "), document.createTextNode(x.saran));
      kad.appendChild(s);
    }
    wadah.appendChild(kad);
  });
}

// ---- Bab 5: peranan di kampung ----
function isiKeadaan(kode) {
  const wadah = el("daftar-keadaan");
  wadah.textContent = "";
  KEADAAN.forEach((k) => {
    const baris = buat("div", "keadaan");
    baris.append(buat("span", "keadaan-ikon", k.ikon));
    const isi = buat("div", "keadaan-isi");
    isi.append(buat("p", "keadaan-judul", k.judul), buat("p", "keadaan-teks", ANALISIS[kode].keadaan[k.kunci]));
    baris.appendChild(isi);
    wadah.appendChild(baris);
  });
  const rezeki = el("daftar-rezeki");
  rezeki.textContent = "";
  ANALISIS[kode].rezeki.forEach((r) => rezeki.appendChild(buat("li", "", r)));
}

// ---- Bab 8: campuran (3 teratas + skor penuh) ----
function isiCampuran(kode) {
  const sisi = el("daftar-sisi");
  sisi.textContent = "";
  tigaTeratas.filter((t) => t.kode !== kode).forEach((t) => {
    const li = buat("li", "");
    li.append(buat("strong", "", HASIL[t.kode].emoji + " " + t.nama + " (" + t.persen + "%): "),
      document.createTextNode(ANALISIS[t.kode].sisi));
    sisi.appendChild(li);
  });

  const penuh = el("daftar-skor-penuh");
  penuh.textContent = "";
  KARAKTER.slice().sort((x, y) => skorKarakter[y] - skorKarakter[x]).forEach((k) => {
    const baris = buat("div", "baris-penuh" + (k === kode ? " menang" : ""));
    baris.append(buat("span", "", HASIL[k].emoji + " " + HASIL[k].nama),
      buat("span", "", skorKarakter[k] + " / " + PERTANYAAN.length));
    penuh.appendChild(baris);
  });
}

function tampilkanHasil() {
  bunyi(PENGATURAN.suaraMenang);
  const pemenang = cariPemenang(skorKarakter);
  kodeHasil = pemenang;
  karakterTerpilih = HASIL[pemenang];
  const A = ANALISIS[pemenang];
  tigaTeratas = hitungPersen(pemenang);
  tampilkanPersen();

  isiGambar(el("area-gambar-karakter"), karakterTerpilih);
  el("no-sijil").textContent = "No. " + String(Math.floor(1000 + Math.random() * 9000));
  el("judul-hasil").textContent = judulHasilTeks();
  el("julukan-hasil").textContent = "🏆 " + karakterTerpilih.julukan;
  el("tipe-hasil").textContent = A.tipe;
  el("motto-hasil").textContent = A.motto;
  el("deskripsi-hasil").textContent = karakterTerpilih.teks;
  el("info-jurus").textContent = karakterTerpilih.jurus;
  el("info-pantang").textContent = karakterTerpilih.pantang;
  el("tombol-simpan").textContent = "Simpan Gambar 🖼️";

  isiBukti(pemenang);
  isiUkuran(pemenang);
  isiKad("daftar-bagus", A.bagus, "bagus");
  isiKad("daftar-lemah", A.lemah, "lemah");
  isiKeadaan(pemenang);

  const kawan = HASIL[karakterTerpilih.serasi];
  el("serasi-nama").textContent = kawan.emoji + " " + kawan.nama;
  el("serasi-sebab").textContent = A.serasiSebab;
  const musuh = HASIL[A.bukanSerasi];
  el("bukan-nama").textContent = musuh.emoji + " " + musuh.nama;
  el("bukan-sebab").textContent = A.bukanSerasiSebab;

  const nasihat = el("daftar-nasihat");
  nasihat.textContent = "";
  A.nasihat.forEach((n) => nasihat.appendChild(buat("li", "", n)));

  isiCampuran(pemenang);

  gantiLayar("layar-hasil");
  el("judul-hasil").focus({ preventScroll: true });
  hujanDurian();
  siapkanKartu();
}

// ---------- KONFETI ----------
// Durian, daun, dan bintang jatuh dari atas selama beberapa detik (3 detik)
function hujanDurian() {
  if (animasiDikurangi()) return;           // hormati "kurangi animasi"
  const lama = PENGATURAN.lamaKonfeti;      // milidetik
  const isi = ["DURIAN", "🍃", "⭐"];      // "DURIAN" = pakai gambar durian, bukan emoji
  for (let i = 0; i < 36; i++) {
    const keping = document.createElement("span");
    keping.className = "konfeti";
    keping.setAttribute("aria-hidden", "true");
    if (isi[i % isi.length] === "DURIAN") {
      // Gambar durian diambil dari <symbol id="ikon-durian"> di index.html
      keping.innerHTML = '<svg class="ikon-durian"><use href="#ikon-durian"></use></svg>';
    } else {
      keping.textContent = isi[i % isi.length];
    }
    // Jeda + lama jatuh dijaga supaya semuanya selesai sebelum "lama" habis
    const jeda = Math.random() * lama * 0.2;
    const durasi = lama * 0.8 - Math.random() * lama * 0.2;
    keping.style.left = Math.random() * 92 + "vw";
    keping.style.fontSize = 18 + Math.random() * 18 + "px";
    keping.style.animationDelay = jeda / 1000 + "s";
    keping.style.animationDuration = durasi / 1000 + "s";
    document.body.appendChild(keping);
    setTimeout(() => keping.remove(), lama + 100);
  }
}

// ---------- KARTU HASIL JADI GAMBAR (digambar di "canvas") ----------
function muatGambar(alamat) {
  return new Promise((selesai) => {
    if (!alamat) return selesai(null);
    const img = new Image();
    img.onload = () => selesai(img);
    img.onerror = () => selesai(null);   // gagal? pakai emoji / tanpa logo
    img.src = alamat;
  });
}

// Menulis teks panjang jadi beberapa baris, rata tengah di posisi x
function tulisBaris(c, teks, x, y, lebar, tinggiBaris) {
  let baris = "";
  teks.split(" ").forEach((kata) => {
    if (baris && c.measureText(baris + " " + kata).width > lebar) {
      c.fillText(baris, x, y);
      y += tinggiBaris;
      baris = kata;
    } else {
      baris = baris ? baris + " " + kata : kata;
    }
  });
  c.fillText(baris, x, y);
  return y + tinggiBaris;
}

// Kotak dengan sudut membulat (dibuat sendiri supaya jalan di browser lama)
function kotakBulat(c, x, y, l, t, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + l, y, x + l, y + t, r);
  c.arcTo(x + l, y + t, x, y + t, r);
  c.arcTo(x, y + t, x, y, r);
  c.arcTo(x, y, x + l, y, r);
  c.closePath();
}

// Mengecilkan huruf sampai teks muat di satu baris (supaya tidak menimpa yang lain)
function pasKeLebar(c, teks, buatHuruf, ukuran, lebarMaks, ukuranMin) {
  c.font = buatHuruf(ukuran);
  while (ukuran > ukuranMin && c.measureText(teks).width > lebarMaks) {
    ukuran -= 4;
    c.font = buatHuruf(ukuran);
  }
  return c.font;
}

// Ukuran kartu: 1080 x 1920 (pas untuk story / layar HP)
function gambarKartu(logo, foto) {
  const L = 1080, T = 1920;
  const kanvas = document.createElement("canvas");
  kanvas.width = L;
  kanvas.height = T;
  const c = kanvas.getContext("2d");
  const warna = (nama) => getComputedStyle(document.documentElement).getPropertyValue(nama).trim();
  const hurufChewy = (u) => u + 'px "Chewy", "Fredoka", "Trebuchet MS", sans-serif';
  const hurufBiasa = (u) => "600 " + u + 'px "Fredoka", "Trebuchet MS", sans-serif';

  // Latar + kartu putih
  c.fillStyle = warna("--latar");
  c.fillRect(0, 0, L, T);
  c.fillStyle = warna("--putih");
  c.strokeStyle = warna("--gelap");
  c.lineWidth = 12;
  kotakBulat(c, 50, 50, L - 100, T - 100, 50);
  c.fill();
  c.stroke();
  c.textAlign = "center";

  // 1) Logo di pojok kanan atas
  if (logo) c.drawImage(logo, 730, 90, 270, 270 * logo.height / logo.width);

  // 2) Judul kuis (kecil)
  c.fillStyle = warna("--gelap");
  c.textAlign = "left";
  c.font = hurufBiasa(38);
  c.fillText("Kau Siapa di", 100, 150);
  c.fillText("Kampung Durian Runtuh?", 100, 200);
  c.textAlign = "center";

  // 3) Kotak gambar karakter (480 x 480, sudut membulat)
  c.lineWidth = 12;
  kotakBulat(c, 300, 380, 480, 480, 44);
  c.fillStyle = warna("--kuning");
  c.fill();
  if (foto) {
    c.save();
    kotakBulat(c, 300, 380, 480, 480, 44);
    c.clip();                                   // gambar tidak keluar dari sudut bulat
    c.drawImage(foto, 300, 380, 480, 480 * foto.height / foto.width);
    c.restore();
  } else {
    c.font = "260px sans-serif";                // tidak ada gambar: pakai emoji
    c.fillStyle = warna("--gelap");
    c.textBaseline = "middle";
    c.fillText(karakterTerpilih.emoji, 540, 640);
    c.textBaseline = "alphabetic";
  }
  kotakBulat(c, 300, 380, 480, 480, 44);
  c.strokeStyle = warna("--gelap");
  c.stroke();

  // 4) Nama pemain + nama karakter
  c.fillStyle = warna("--gelap");
  c.font = pasKeLebar(c, namaTampil() + ", kau itu", hurufBiasa, 52, 880, 30);
  c.fillText(namaTampil() + ", kau itu", 540, 960);
  c.fillStyle = warna("--biru");
  const namaBesar = karakterTerpilih.nama.toUpperCase();
  c.font = pasKeLebar(c, namaBesar, hurufChewy, 112, 880, 50);   // selalu 1 baris
  c.fillText(namaBesar, 540, 1070);

  // 5) Julukan (lencana merah)
  c.font = hurufChewy(56);
  const teksJulukan = "🏆 " + karakterTerpilih.julukan;
  const lebarJulukan = Math.min(880, c.measureText(teksJulukan).width + 100);
  c.fillStyle = warna("--merah");
  c.lineWidth = 8;
  kotakBulat(c, 540 - lebarJulukan / 2, 1110, lebarJulukan, 100, 50);
  c.fill();
  c.stroke();
  c.fillStyle = warna("--putih");
  c.fillText(teksJulukan, 540, 1180);

  // 6) Campuran kau (persentase)
  c.fillStyle = warna("--gelap");
  c.font = hurufChewy(60);
  c.fillText("Campuran kau", 540, 1330);
  const warnaBatang = [warna("--merah"), warna("--biru"), warna("--kuning")];
  c.lineWidth = 5;
  c.font = hurufBiasa(44);
  tigaTeratas.forEach((item, i) => {
    const atas = 1410 + i * 110;
    c.fillStyle = warna("--gelap");
    c.textAlign = "left";
    c.fillText(item.nama, 130, atas);
    c.textAlign = "right";
    c.fillText(item.persen + "%", 950, atas);
    c.fillStyle = warnaBatang[i];
    c.fillRect(130, atas + 16, 820 * item.persen / 100, 30);
    c.strokeRect(130, atas + 16, 820, 30);
  });

  // 7) Kawan serasi
  c.textAlign = "center";
  c.fillStyle = warna("--gelap");
  c.font = hurufBiasa(46);
  c.fillText("Kawan serasi: " + teksSerasi(karakterTerpilih), 540, 1765);

  // 8) Ajakan di bawah
  c.font = hurufChewy(44);
  c.fillStyle = warna("--biru");
  c.fillText("Kau pula siapa? Jom main!", 540, 1830);
  return kanvas;
}

const keBlob = (kanvas) => new Promise((ok, gagal) => {
  try { kanvas.toBlob((b) => (b ? ok(b) : gagal()), "image/png"); } catch (e) { gagal(e); }
});

// Menyiapkan gambar kartu di latar belakang, saat layar hasil muncul
async function siapkanKartu() {
  const ini = ++nomorKartu;
  const tombolSimpan = el("tombol-simpan");
  kartuSiap = null;
  tombolSimpan.disabled = true;
  tombolSimpan.textContent = "Menyiapkan gambar...";

  if (document.fonts) {
    await Promise.all([
      document.fonts.load('40px "Chewy"'),
      document.fonts.load('600 40px "Fredoka"')
    ]).catch(() => {});
  }
  const logo = await muatGambar(document.querySelector(".logo").src);
  const foto = await muatGambar(karakterTerpilih.gambar);
  let blob = null;
  try {
    blob = await keBlob(gambarKartu(logo, foto));
  } catch (e) {
    // Kalau dibuka langsung dari komputer, browser kadang melarang gambar lokal:
    // coba lagi tanpa logo dan foto (emoji saja)
    blob = await keBlob(gambarKartu(null, null)).catch(() => null);
  }
  if (ini !== nomorKartu) return;   // pemain sudah main lagi, abaikan
  kartuSiap = blob;
  tombolSimpan.disabled = !blob;
  tombolSimpan.textContent = blob ? "Simpan Gambar 🖼️" : "Gambar gagal dibuat";
}

// Nama file gambar, misalnya "kuis-durian-opah.png"
function namaFileKartu() {
  return "kuis-durian-" + kodeHasil + ".png";
}

// Mengunduh file PNG ke perangkat
function unduhKartu() {
  const tautan = document.createElement("a");
  const alamat = URL.createObjectURL(kartuSiap);
  tautan.href = alamat;
  tautan.download = namaFileKartu();
  document.body.appendChild(tautan);
  tautan.click();
  tautan.remove();
  // Cadangan: browser yang tidak bisa mengunduh langsung -> buka gambar di tab baru
  // (lalu tekan lama pada gambar untuk menyimpan)
  if (!("download" in tautan)) window.open(alamat, "_blank");
  setTimeout(() => URL.revokeObjectURL(alamat), 1000);
}

// Mengubah tulisan tombol sebentar, lalu kembali seperti semula
function kabarTombol(tombol, teksSementara, teksAsal) {
  tombol.textContent = teksSementara;
  setTimeout(() => { tombol.textContent = teksAsal; }, 2000);
}

function simpanGambar() {
  if (!kartuSiap) return;
  unduhKartu();
  kabarTombol(el("tombol-simpan"), "Sudah diunduh 👍", "Simpan Gambar 🖼️");
}

// ---------- GALERI 11 KARAKTER ----------
let galeriSudahDibuat = false;

function bangunGaleri() {
  const wadah = el("daftar-galeri");
  wadah.textContent = "";
  KARAKTER.forEach((kode) => {
    const k = HASIL[kode];
    const item = document.createElement("div");
    item.className = "item-galeri";

    const idPanel = "panel-galeri-" + kode;
    const tombol = document.createElement("button");
    tombol.type = "button";
    tombol.className = "tombol tombol-galeri";
    tombol.setAttribute("aria-expanded", "false");
    tombol.setAttribute("aria-controls", idPanel);

    const gambar = document.createElement("span");
    gambar.className = "gambar-mini";
    isiGambar(gambar, k);

    const teks = document.createElement("span");
    teks.className = "teks-galeri";
    const nama = document.createElement("span");
    nama.className = "nama-galeri";
    nama.textContent = k.nama;
    const julukan = document.createElement("span");
    julukan.className = "julukan-galeri";
    julukan.textContent = k.julukan;
    teks.append(nama, julukan);

    const panah = document.createElement("span");
    panah.className = "panah-galeri";
    panah.setAttribute("aria-hidden", "true");
    panah.textContent = "▾";

    tombol.append(gambar, teks, panah);

    const panel = document.createElement("div");
    panel.className = "panel-galeri sembunyi";
    panel.id = idPanel;
    const deskripsi = document.createElement("p");
    deskripsi.textContent = k.teks;
    const daftar = document.createElement("ul");
    [
      ["⚡ Jurus andalan: ", k.jurus],
      ["🚫 Pantang: ", k.pantang],
      ["🤝 Kawan serasi: ", teksSerasi(k)]
    ].forEach(([label, isi]) => {
      const li = document.createElement("li");
      const tebal = document.createElement("strong");
      tebal.textContent = label;
      li.append(tebal, isi);
      daftar.appendChild(li);
    });
    panel.append(deskripsi, daftar);

    // Ketuk untuk buka / tutup keterangan
    tombol.addEventListener("click", () => {
      const buka = panel.classList.contains("sembunyi");
      panel.classList.toggle("sembunyi", !buka);
      tombol.setAttribute("aria-expanded", String(buka));
      item.classList.toggle("terbuka", buka);
    });

    item.append(tombol, panel);
    wadah.appendChild(item);
  });
}

function bukaGaleri() {
  if (!galeriSudahDibuat) { bangunGaleri(); galeriSudahDibuat = true; }
  gantiLayar("layar-galeri");
  el("judul-galeri").focus({ preventScroll: true });
}

function tutupGaleri() {
  gantiLayar("layar-awal");
  el("tombol-galeri").focus({ preventScroll: true });
}

// ---------- MAIN LAGI ----------
function ulangKuis() {
  clearInterval(pemasangKira);
  nomorKartu++;               // batalkan kartu yang masih disiapkan
  document.querySelectorAll(".konfeti").forEach((k) => k.remove());   // hapus konfeti yang masih jatuh
  resetSkor();
  indeksSoal = 0;
  karakterTerpilih = null;
  kartuSiap = null;
  aturLatarWaktu(0);          // kembali ke pagi
  aturProgres(1);
  gantiLayar("layar-awal");
  el("tombol-mulai").focus({ preventScroll: true });
}

// ---------- Menghubungkan tombol dengan fungsinya ----------
tombolMusik.addEventListener("click", aturMusik);
el("tombol-mulai").addEventListener("click", mulaiKuis);
el("tombol-simpan").addEventListener("click", simpanGambar);
el("tombol-ulang").addEventListener("click", ulangKuis);
el("tombol-galeri").addEventListener("click", bukaGaleri);
el("tombol-tutup-galeri").addEventListener("click", tutupGaleri);
el("isi-nama").addEventListener("keydown", (e) => { if (e.key === "Enter") mulaiKuis(); });

// ---------- DURIAN BESAR DI LAYAR AWAL: diketuk = berkomentar ----------
let kataTerakhir = -1;
let waktuGelembung = null;
function ketukDurian() {
  bunyiKlik();
  const durian = el("durian-besar");
  durian.classList.remove("terkejut");
  void durian.offsetWidth;
  durian.classList.add("terkejut");
  let i;
  do { i = Math.floor(Math.random() * KATA_DURIAN.length); } while (i === kataTerakhir && KATA_DURIAN.length > 1);
  kataTerakhir = i;
  const gelembung = el("gelembung-durian");
  gelembung.textContent = KATA_DURIAN[i];
  gelembung.classList.remove("sembunyi");
  clearTimeout(waktuGelembung);
  waktuGelembung = setTimeout(() => gelembung.classList.add("sembunyi"), 2200);
}
el("durian-besar").addEventListener("click", ketukDurian);

// Navigasi lompat-bab: gulir halus (tanpa mengubah alamat laman)
document.querySelectorAll(".lompat-bab a").forEach((pautan) => {
  pautan.addEventListener("click", (e) => {
    e.preventDefault();
    const sasaran = document.querySelector(pautan.getAttribute("href"));
    if (sasaran) sasaran.scrollIntoView({ behavior: animasiDikurangi() ? "auto" : "smooth", block: "start" });
    bunyiKlik();
  });
});

// Dijalankan saat halaman pertama dibuka
document.querySelector(".logo").src = GAMBAR.logo;   // logo diisi dari gambar.js
siapkanAudio();
tandaiMusik(false);
pesanMusik("Ketuk mana-mana, musik mula! 🎶", 5000);
pasangTeksAwal();
aturLatarWaktu(0);              // mulai dari pagi
aturProgres(1);

