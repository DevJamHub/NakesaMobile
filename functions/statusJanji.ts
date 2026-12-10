/* =================== TABLE OF CONTENT =================
1.1: Import Section
1.2: cekStatusAktif (hanya dipakai di file ini)
1.3: getStatusJanji
    2.1: Aturan "Sudah lewat"
    2.2: Switch Status
1.4: getJanjiAkanDatang
1.5: getRiwayatJanji
1.6: getJanjiBerikutnya
1.7: getJanji
1.8: ambilDaftarJanji (Modul 3)
1.9: ambilJanji (Modul 3)
========================================================= */

// 1.1: Import Section
import { alamatApi, janjiTemus } from "@/constants";
import { tanggalHariIni } from "@/functions/tanggal"; // [9]
import type { InfoStatusJanji, JanjiTemu, StatusJanji } from "@/types";

// 1.2: cekStatusAktif (hanya dipakai di file ini)
function cekStatusAktif(status: StatusJanji): boolean {
    return status === "baru" || status === "dikonfirmasi"; // [1]
}

// 1.3: getStatusJanji
export function getStatusJanji(janji: JanjiTemu): InfoStatusJanji {

    // 2.1: Aturan "Sudah lewat"
    const sudahLewat = janji.tanggal < tanggalHariIni(); // [2]
    if (cekStatusAktif(janji.status) && sudahLewat) {
        return {
            label: "Sudah lewat",
            tone: "neutral",
            penjelasan: "Tanggal janji temu ini sudah lewat.",
        };
    }

    // 2.2: Switch Status
    switch (janji.status) { // [3]
        case "baru":
            return {
                label: "Menunggu konfirmasi",
                tone: "warning",
                penjelasan: "Praktik akan mengonfirmasi janji temu ini, biasanya lewat WhatsApp.",
            };
        case "dikonfirmasi":
            return {
                label: "Dikonfirmasi",
                tone: "success",
                penjelasan: "Janji temu sudah dikonfirmasi. Datang sesuai jadwal ya.",
            };
        case "selesai":
            return {
                label: "Selesai",
                tone: "info",
                penjelasan: "Janji temu ini sudah selesai.",
            };
        case "batal":
            return {
                label: "Dibatalkan",
                tone: "neutral",
                penjelasan: "Janji temu ini sudah dibatalkan.",
            };
        case "ditolak":
            return {
                label: "Ditolak",
                tone: "danger",
                penjelasan: "Praktik tidak bisa menerima janji temu ini. Silakan pilih jadwal lain.",
            };
    }
}

// 1.4: getJanjiAkanDatang
export function getJanjiAkanDatang(daftarJanji: JanjiTemu[] = janjiTemus): JanjiTemu[] { // [11]
    const hariIni = tanggalHariIni();
    const akanDatang = daftarJanji.filter(
        (janji) => cekStatusAktif(janji.status) && janji.tanggal >= hariIni
    ); // [4]

    return akanDatang.sort(
        (a, b) => a.tanggal.localeCompare(b.tanggal)
    ); // [5]
}

// 1.5: getRiwayatJanji
export function getRiwayatJanji(daftarJanji: JanjiTemu[] = janjiTemus): JanjiTemu[] {
    const akanDatang = getJanjiAkanDatang(daftarJanji);
    const riwayat = daftarJanji.filter(
        (janji) => !akanDatang.includes(janji)
    ); // [6]

    return riwayat.sort(
        (a, b) => b.tanggal.localeCompare(a.tanggal)
    ); // [7]
}

// 1.6: getJanjiBerikutnya
export function getJanjiBerikutnya(): JanjiTemu | undefined {
    return getJanjiAkanDatang()[0]; // [8]
}

// 1.7: getJanji
export function getJanji(idJanji: number): JanjiTemu | undefined {
    return janjiTemus.find(
        (janji) => janji.idJanji === idJanji
    ); // [10]
}

// 1.8: ambilDaftarJanji (Modul 3)
export function ambilDaftarJanji(): Promise<JanjiTemu[]> {
    return new Promise((resolve, reject) => { // [12]
        fetch(`${alamatApi}/janjiTemu.json`)
            .then((response) => {
                if (response.ok) {
                    resolve(response.json());
                } else {
                    reject("Data tidak ditemukan di server.");
                }
            })
            .catch(() => {
                reject("Periksa koneksi internet Anda, lalu coba lagi.");
            });
    });
}

// 1.9: ambilJanji (Modul 3)
export function ambilJanji(idJanji: number): Promise<JanjiTemu | undefined> {
    return ambilDaftarJanji().then((daftarJanji) =>
        daftarJanji.find((janji) => janji.idJanji === idJanji)
    ); // [13]
}

/* ======================== EXPLANATION ========================
[1]: Status "baru" dan "dikonfirmasi" artinya janji temunya masih berjalan. || artinya "atau",
jadi hasilnya true kalau status salah satu dari keduanya.
[2]: Tanggal berbentuk teks "YYYY-MM-DD" bisa dibandingkan langsung dengan < dan >, karena urutan
teksnya sama dengan urutan waktunya: "2026-10-01" < "2026-10-09" bernilai true.
[3]: switch memeriksa isi janji.status, lalu menjalankan case yang cocok. Setiap case langsung return,
jadi tidak perlu break. Isi label, tone, dan penjelasan sesuai STANDAR.md bagian 9.
[4]: filter() membuat array baru yang isinya hanya janji yang lolos syarat: statusnya masih aktif DAN
tanggalnya hari ini atau setelahnya. && artinya "dan", jadi kedua syarat harus terpenuhi.
[5]: sort() mengurutkan array. localeCompare() membandingkan dua teks: hasilnya negatif kalau a lebih dulu,
positif kalau b lebih dulu. a dibanding b berarti urutan naik, jadi tanggal paling dekat ada di atas.
[6]: Riwayat berisi semua janji yang TIDAK ada di daftar akan datang. includes() mengecek apakah sebuah
item ada di dalam array, lalu tanda ! membalik hasilnya (true menjadi false, false menjadi true).
[7]: Kebalikan dari [5]: b dibanding a berarti urutan turun, jadi janji terbaru ada di atas.
[8]: [0] mengambil item pertama, yaitu janji yang paling dekat. Kalau daftarnya kosong, hasilnya
undefined, makanya return type-nya JanjiTemu | undefined. Function ini dipakai di halaman Beranda.
[9]: tanggalHariIni diimpor langsung dari file tanggal.ts, bukan dari "@/functions". Alasannya,
functions/index.ts juga mengekspor file ini. Kalau file ini mengimpor dari index itu, keduanya saling
memanggil berputar (require cycle) dan Expo memberi warning kuning.
[10]: find() adalah function bawaan array yang mengembalikan item pertama yang cocok dengan syaratnya,
yaitu janji yang idJanji-nya sama dengan idJanji yang dikirim. Kalau tidak ada yang cocok, hasilnya
undefined, makanya return type-nya JanjiTemu | undefined (union type).
Contoh: getJanji(1) memberi object janji nomor 1, getJanji(99) memberi undefined.
Dipakai di halaman Detail Janji Temu untuk mencari janji dari id yang ada di alamat.
[11]: Modul 3: daftarJanji adalah parameter dengan nilai bawaan (default) janjiTemus. Halaman Janji Temu
mengirim data dari API: getJanjiAkanDatang(semuaJanji). Beranda memanggil getJanjiBerikutnya() tanpa
parameter, jadi yang dipakai nilai bawaan dari constants/ dan Beranda tidak perlu diubah.
[12]: Promise adalah janji bahwa hasilnya ada nanti, karena mengambil data lewat internet butuh waktu.
- fetch() adalah async function bawaan untuk GET request ke endpoint api/janjiTemu.json.
- .then() jalan setelah server menjawab. response.ok true kalau berhasil (status 200), lalu
  resolve(response.json()) menyelesaikan Promise dengan array JanjiTemu. response.json() juga async
  function bawaan yang mengubah teks JSON menjadi array object.
- reject("Data tidak ditemukan di server.") kalau server menjawab gagal, misalnya 404 karena alamat salah.
- .catch() jalan kalau fetch() tidak sampai ke server (internet mati), lalu reject dengan pesan lain.
Pesan dari reject() ditampilkan di layar lewat EmptyState "Gagal memuat data".
[13]: Nilai yang di-return di dalam .then() menjadi isi Promise baru: janji dengan idJanji yang cocok,
atau undefined kalau tidak ada. Kalau ambilDaftarJanji() di-reject, .then() dilewati dan reject-nya
diteruskan ke halaman Detail Janji Temu.
=================================================================*/
