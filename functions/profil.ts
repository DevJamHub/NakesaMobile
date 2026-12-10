/* =================== TABLE OF CONTENT =================
1.1: Import Section
1.2: konfirmasiKeluar
1.3: hitungUmur
1.4: buatInfoProfil
1.5: ambilPasien (Modul 3)
========================================================= */

// 1.1: Import Section
import { alamatApi } from "@/constants";
import { formatTanggal } from "@/functions/tanggal"; // [3]
import type { InfoProfil, Pasien } from "@/types";
import { Alert, Platform } from "react-native";

// 1.2: konfirmasiKeluar
export function konfirmasiKeluar(saatYa: () => void): void {
    const judul = "Keluar dari akun?";
    const pesan = "Anda perlu masuk lagi dengan email dan kata sandi untuk membuka janji temu Anda.";

    if (Platform.OS === "web") {
        if (window.confirm(`${judul}\n\n${pesan}`)) saatYa(); // [1]
        return;
    }

    Alert.alert(judul, pesan, [
        { text: "Tidak", style: "cancel" },
        { text: "Ya, keluar", style: "destructive", onPress: saatYa },
    ]); // [2]
}

// 1.3: hitungUmur
export function hitungUmur(tanggalLahir: string): number {
    const hariIni = new Date();
    const bagian = tanggalLahir.split("-");
    const tahunLahir = Number(bagian[0]);
    const bulanLahir = Number(bagian[1]);
    const hariLahir = Number(bagian[2]);

    let umur = hariIni.getFullYear() - tahunLahir;
    const bulanIni = hariIni.getMonth() + 1;

    if (bulanIni < bulanLahir || (bulanIni === bulanLahir && hariIni.getDate() < hariLahir)) {
        umur = umur - 1;
    } // [4]

    return umur;
}

// 1.4: buatInfoProfil
export function buatInfoProfil(pasien: Pasien): InfoProfil[] {
    const kosong = "Belum diisi";

    const tanggalLahir = pasien.tanggalLahir
        ? `${formatTanggal(pasien.tanggalLahir)} (${hitungUmur(pasien.tanggalLahir)} tahun)`
        : kosong; // [5]

    const bagianWilayah = [pasien.kota, pasien.provinsi].filter(
        (bagian) => bagian !== undefined && bagian !== ""
    );
    const wilayah = bagianWilayah.length > 0 ? bagianWilayah.join(", ") : kosong; // [6]

    return [
        { ikon: "call-outline", label: "Nomor HP", nilai: pasien.noHp ?? kosong },
        { ikon: "calendar-outline", label: "Tanggal lahir", nilai: tanggalLahir },
        { ikon: "person-outline", label: "Jenis kelamin", nilai: pasien.jenisKelamin ?? kosong },
        { ikon: "home-outline", label: "Alamat", nilai: pasien.alamat ?? kosong },
        { ikon: "location-outline", label: "Kota/Kabupaten, Provinsi", nilai: wilayah },
    ]; // [7]
}

// 1.5: ambilPasien (Modul 3)
export function ambilPasien(): Promise<Pasien> {
    return new Promise((resolve, reject) => { // [8]
        fetch(`${alamatApi}/pasien.json`)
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

/* ======================== EXPLANATION ========================
[1]: Di web, Alert dengan dua tombol tidak muncul, jadi dipakai window.confirm() yang punya tombol OK dan
Cancel. confirm() bernilai true kalau OK ditekan, lalu saatYa() dijalankan.
[2]: Alert.alert() menerima judul, pesan, dan array tombol. Tombol "Tidak" (cancel) hanya menutup pop-up.
Tombol "Ya, keluar" menjalankan callback saatYa yang dikirim dari halaman Profil. Teksnya sesuai STANDAR
bagian 7 (Konfirmasi keluar).
[3]: formatTanggal diimpor langsung dari file tanggal.ts, bukan dari "@/functions", supaya tidak terjadi
require cycle (functions/index.ts juga mengekspor file ini).
[4]: Umur = tahun ini dikurangi tahun lahir. Kalau ulang tahun tahun ini belum lewat (bulannya belum sampai,
atau bulannya sama tapi tanggalnya belum sampai), umurnya dikurangi 1. || artinya "atau", && artinya "dan".
Contoh: "1990-05-17" pada Desember 2026 → 36.
[5]: Ternary. Kalau tanggalLahir ada, hasilnya "Kamis, 17 Mei 1990 (36 tahun)". Kalau kosong, "Belum diisi".
[6]: filter() membuang kota atau provinsi yang kosong, lalu join(", ") menggabungkan sisanya menjadi
"Malang, Jawa Timur". Kalau keduanya kosong, hasilnya "Belum diisi".
[7]: Array of objects InfoProfil (types/pasien.ts). ?? memakai "Belum diisi" kalau datanya undefined.
Halaman Profil menampilkan array ini dengan map() dan component InfoRow.
[8]: Polanya sama dengan ambilDaftarPraktik() milik Sigit, tetapi isinya satu object Pasien, bukan array.
- new Promise((resolve, reject) => ...) membuat Promise sendiri, karena datanya baru ada setelah fetch()
  selesai.
- fetch() adalah async function bawaan untuk GET request ke endpoint api/pasien.json. .then() jalan setelah
  server menjawab.
- response.ok true kalau berhasil (status 200). response.json() (async function bawaan) mengubah teks JSON
  menjadi object, lalu resolve() menyelesaikan Promise dengan object itu.
- reject("Data tidak ditemukan di server.") kalau server menjawab gagal, misalnya 404 karena alamat salah.
- .catch() jalan kalau fetch() tidak sampai ke server (internet mati).
Pesan dari reject() tampil di halaman Profil lewat EmptyState "Gagal memuat data".
=================================================================*/
