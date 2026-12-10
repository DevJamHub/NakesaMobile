/* =================== TABLE OF CONTENT =================
1.1: Import Section
1.2: ambilLokasiSaya (Modul 5, expo-location)
    2.1: Minta Izin Lokasi
    2.2: Ambil Koordinat GPS
    2.3: Ubah Koordinat Menjadi Nama Kota
1.3: cekKotaPraktik
1.4: formatKoordinat
========================================================= */

// 1.1: Import Section
import type { LokasiSaya } from "@/types";
import * as Location from "expo-location"; // [1]
import { Platform } from "react-native";

// 1.2: ambilLokasiSaya (Modul 5, expo-location)
export async function ambilLokasiSaya(): Promise<LokasiSaya> {

    // 2.1: Minta Izin Lokasi
    const izin = await Location.requestForegroundPermissionsAsync(); // [2]
    if (izin.status !== "granted") {
        return Promise.reject("Izin lokasi ditolak. Aktifkan izin lokasi di pengaturan HP Anda.");
    }

    // 2.2: Ambil Koordinat GPS
    let posisi: Location.LocationObject;
    try {
        posisi = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced }); // [3]
    } catch {
        return Promise.reject("Lokasi tidak bisa diambil. Pastikan GPS menyala, lalu coba lagi.");
    }

    const lokasi: LokasiSaya = {
        latitude: posisi.coords.latitude,
        longitude: posisi.coords.longitude,
        akurasi: posisi.coords.accuracy,
    }; // [4]

    // 2.3: Ubah Koordinat Menjadi Nama Kota
    if (Platform.OS !== "web") {
        try {
            const daftarAlamat = await Location.reverseGeocodeAsync({
                latitude: lokasi.latitude,
                longitude: lokasi.longitude,
            }); // [5]
            if (daftarAlamat.length > 0) {
                lokasi.kota = daftarAlamat[0].city ?? daftarAlamat[0].subregion ?? undefined;
                lokasi.provinsi = daftarAlamat[0].region ?? undefined;
            }
        } catch {
            // Nama kota tidak wajib. Koordinat tetap ditampilkan.
        } // [6]
    }

    return lokasi; // [7]
}

// 1.3: cekKotaPraktik
export function cekKotaPraktik(lokasi: LokasiSaya, kotaPraktik: string): string {
    if (lokasi.kota === undefined) {
        return "Kota Anda belum diketahui.";
    }
    if (lokasi.kota.toLowerCase().includes(kotaPraktik.toLowerCase())) {
        return "Praktik ini ada di kota Anda.";
    }
    return "Praktik ini ada di luar kota Anda."; // [8]
}

// 1.4: formatKoordinat
export function formatKoordinat(lokasi: LokasiSaya): string {
    const koordinat = `${lokasi.latitude.toFixed(5)}, ${lokasi.longitude.toFixed(5)}`;
    if (lokasi.akurasi === null) {
        return koordinat;
    }
    return `${koordinat} (akurasi ${Math.round(lokasi.akurasi)} m)`; // [9]
}

/* ======================== EXPLANATION ========================
[1]: expo-location adalah library Expo untuk mengakses GPS HP (dibahas di Modul 5). import * as Location
mengambil semua function di library itu, lalu dipanggil dengan Location.namaFunction().
Dipasang dengan: npx expo install expo-location
[2]: requestForegroundPermissionsAsync() memunculkan pop-up izin lokasi dari sistem HP. await menunggu
pengguna memilih. Hasilnya object dengan status "granted" (diizinkan), "denied" (ditolak), atau
"undetermined". Kalau tidak diizinkan, function berhenti dengan Promise.reject(pesan), dan pesannya
diterima catch di halaman Detail Praktik. Izin "foreground" artinya lokasi hanya diambil saat app dibuka.
[3]: getCurrentPositionAsync() meminta posisi HP sekarang dari GPS. Accuracy.Balanced adalah keseimbangan
antara ketepatan dan kecepatan (tidak perlu setepat navigasi). Kalau GPS mati, function ini melempar error,
jadi dibungkus try/catch dan diganti pesan yang bisa dibaca pengguna.
[4]: Hasil GPS ada di posisi.coords. Isinya disalin ke object LokasiSaya (interface di types/lokasi.ts),
supaya halaman tidak perlu tahu bentuk asli data dari library.
[5]: reverseGeocodeAsync() mengubah koordinat menjadi alamat (kota, provinsi, dan lainnya). Hasilnya array,
biasanya berisi 1 alamat, jadi diambil [0]. Kalau city kosong (null), dipakai subregion (kabupaten).
?? undefined mengubah null menjadi undefined, karena field opsional di interface memakai undefined.
Menurut dokumentasi SDK 58, function ini hanya ada di Android dan iOS, jadi dilewati di web.
[6]: Kalau reverse geocoding gagal (misalnya internet mati), catch kosong membuat function tetap lanjut.
Nama kota tetap undefined, dan koordinat tetap ditampilkan.
[7]: Karena function ini async, return lokasi sama dengan resolve(lokasi): Promise selesai dengan object
LokasiSaya.
[8]: Membandingkan kota HP dengan kota praktik (dari API). toLowerCase() membuat huruf besar dan kecil
dianggap sama, dan includes() dipakai karena GPS bisa memberi "Kota Malang" sedangkan data praktik "Malang".
[9]: toFixed(5) membulatkan koordinat menjadi 5 angka di belakang koma (ketelitian sekitar 1 meter).
Math.round() membulatkan akurasi ke meter terdekat. Contoh hasil: "-7.96662, 112.63263 (akurasi 15 m)".
=================================================================*/
