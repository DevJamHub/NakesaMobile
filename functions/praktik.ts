/* =================== TABLE OF CONTENT =================
1.1: Import Section
1.2: getPraktik (data lokal)
1.3: cariPraktik
1.4: ambilDaftarPraktik (Modul 3)
1.5: ambilPraktik (Modul 3)
========================================================= */

// 1.1: Import Section
import { alamatApi, praktiks } from "@/constants";
import type { Praktik } from "@/types";

// 1.2: getPraktik (data lokal)
export function getPraktik(idPraktik: number): Praktik | undefined {
    return praktiks.find(
        (item) => item.idPraktik === idPraktik
    ); // [1]
}

// 1.3: cariPraktik
export function cariPraktik(daftarPraktik: Praktik[], kataKunci: string): Praktik[] {
    return daftarPraktik.filter(
        (item) => item.namaPraktik.toLowerCase().includes(kataKunci.toLowerCase())
    ); // [2]
}

// 1.4: ambilDaftarPraktik (Modul 3)
export function ambilDaftarPraktik(): Promise<Praktik[]> {
    return new Promise((resolve, reject) => { // [3]
        fetch(`${alamatApi}/praktik.json`) // [4]
            .then((response) => {
                if (response.ok) {
                    resolve(response.json()); // [5]
                } else {
                    reject("Data tidak ditemukan di server."); // [6]
                }
            })
            .catch(() => {
                reject("Periksa koneksi internet Anda, lalu coba lagi."); // [7]
            });
    });
}

// 1.5: ambilPraktik (Modul 3)
export function ambilPraktik(idPraktik: number): Promise<Praktik | undefined> {
    return ambilDaftarPraktik().then((daftarPraktik) =>
        daftarPraktik.find((item) => item.idPraktik === idPraktik)
    ); // [8]
}

/* ======================== EXPLANATION ========================
[1]: find() adalah function bawaan array yang mengembalikan item pertama yang id-nya cocok.
Kalau tidak ada yang cocok, hasilnya undefined. Karena itu return type-nya Praktik | undefined (union type).
getPraktik tetap membaca constants/, karena dipakai JanjiTemuCard tanpa menunggu internet.
[2]: filter() mengembalikan semua praktik yang namanya mengandung kataKunci. toLowerCase() mengubah
keduanya ke huruf kecil, jadi "GIGI" dan "gigi" dianggap sama. Kalau kataKunci kosong, includes("")
selalu true, jadi semua praktik tampil. Mulai Modul 3, daftarPraktik dikirim sebagai parameter (data
dari API), tidak lagi dibaca langsung dari constants/.
[3]: Promise adalah "janji" bahwa hasilnya akan ada nanti, karena mengambil data lewat internet butuh waktu
(asynchronous). new Promise() menerima function dengan dua function di dalamnya:
- resolve(nilai): dipanggil kalau berhasil. Nilainya diterima oleh await atau .then() di halaman.
- reject(pesan): dipanggil kalau gagal. Pesannya diterima oleh catch di halaman.
Promise<Praktik[]> artinya kalau berhasil, isinya array Praktik (interface di types/praktik.ts).
[4]: fetch() adalah async function bawaan untuk mengirim GET request ke endpoint. Hasilnya Promise yang
berisi response (jawaban server). .then() menjalankan function di dalamnya setelah response datang.
[5]: response.ok bernilai true kalau server menjawab berhasil (status 200). response.json() juga async
function bawaan: mengubah teks JSON dari server menjadi array object JavaScript. Hasilnya diteruskan
ke resolve(), jadi Promise ini selesai dengan isi daftar praktik.
[6]: Kalau alamatnya salah, server menjawab 404 dan response.ok bernilai false, jadi Promise di-reject
dengan pesan ini. Di layar tampil EmptyState "Gagal memuat data" dengan pesan ini.
[7]: .catch() jalan kalau fetch() sama sekali tidak sampai ke server, misalnya internet mati. Tanpa .catch(),
Promise ini tidak pernah selesai dan halaman terus menampilkan Memuat.
[8]: Nilai yang di-return di dalam .then() menjadi isi Promise baru. Jadi ambilPraktik(3) menunggu
daftar praktik dari API, lalu find() mencari praktik nomor 3. Kalau id-nya tidak ada, hasilnya undefined,
dan halaman detail menampilkan "Praktik tidak ditemukan". Kalau ambilDaftarPraktik() di-reject,
.then() dilewati dan reject-nya diteruskan ke halaman.
=================================================================*/
