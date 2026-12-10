export interface LokasiSaya { // [1]
    latitude: number;
    longitude: number;
    akurasi: number | null; // [2]
    kota?: string;
    provinsi?: string;
}

/* ======================== EXPLANATION ========================
[1]: Bentuk hasil function ambilLokasiSaya() (functions/lokasi.ts). latitude dan longitude adalah titik
koordinat HP dari GPS (expo-location).
[2]: akurasi dalam meter. Bisa null, karena di web browser kadang tidak memberi nilai akurasi.
kota dan provinsi opsional (tanda ?), karena nama kota didapat dari reverse geocoding yang hanya jalan di
Android dan iOS, dan bisa saja kosong.
=================================================================*/
