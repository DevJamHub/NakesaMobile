export interface DokumenKesehatan {
    nama: string;
    ukuran: string;
    jenis: string;
} // [1]

/* ======================== EXPLANATION ========================
[1]: Bentuk data dokumen yang dipilih di halaman Profil (Modul 5, expo-document-picker). Isinya sudah
berupa teks siap tampil, misalnya { nama: "hasil-lab.pdf", ukuran: "245.3 KB", jenis: "PDF" }.
Dibuat oleh pilihDokumen() di functions/dokumen.ts.
=================================================================*/
