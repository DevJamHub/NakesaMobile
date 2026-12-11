/* =================== TABLE OF CONTENT =================
1.1: Import Section
1.2: pilihDokumen (Modul 5, expo-document-picker)
1.3: formatUkuranFile
1.4: namaJenisFile
========================================================= */

// 1.1: Import Section
import type { DokumenKesehatan } from "@/types";
import * as DocumentPicker from "expo-document-picker"; // [1]

// 1.2: pilihDokumen (Modul 5, expo-document-picker)
export async function pilihDokumen(): Promise<DokumenKesehatan | undefined> {
    const hasil = await DocumentPicker.getDocumentAsync({
        type: ["application/pdf", "image/*"],
        copyToCacheDirectory: true,
    }); // [2]

    if (hasil.canceled) {
        return undefined; // [3]
    }

    const berkas = hasil.assets[0]; // [4]

    return {
        nama: berkas.name,
        ukuran: formatUkuranFile(berkas.size),
        jenis: namaJenisFile(berkas.mimeType),
    }; // [5]
}

// 1.3: formatUkuranFile
export function formatUkuranFile(byte?: number): string {
    if (byte === undefined) {
        return "Tidak diketahui";
    }
    if (byte < 1024 * 1024) {
        return `${(byte / 1024).toFixed(1)} KB`;
    }
    return `${(byte / (1024 * 1024)).toFixed(1)} MB`; // [6]
}

// 1.4: namaJenisFile
export function namaJenisFile(mimeType?: string): string {
    if (mimeType === "application/pdf") {
        return "PDF";
    }
    if (mimeType?.startsWith("image/")) {
        return "Gambar";
    }
    return "Tidak diketahui"; // [7]
}

/* ======================== EXPLANATION ========================
[1]: expo-document-picker adalah library Expo Device Access dari Modul 5, sama seperti di codelab
(app/document.tsx). import * as DocumentPicker mengambil semua function-nya dalam satu nama.
[2]: getDocumentAsync() membuka pemilih file bawaan HP (aplikasi Files di iPhone, pemilih file di browser).
Tidak perlu izin, karena pengguna sendiri yang memilih file di layar sistem.
- type membatasi file yang bisa dipilih: hanya PDF dan semua jenis gambar ("image/*").
- copyToCacheDirectory: true menyalin file ke folder sementara app, supaya uri-nya bisa dibaca app.
Hasilnya Promise, jadi ditunggu dengan await.
[3]: Kalau pengguna menekan Cancel, canceled bernilai true. Function berhenti dan mengembalikan undefined,
jadi dokumen yang sudah tampil tidak berubah.
[4]: Kalau file dipilih, assets berisi array file. [0] mengambil file pertama (hanya satu yang bisa dipilih).
Isinya antara lain name, size (byte), mimeType, dan uri.
[5]: Data mentah diubah menjadi teks siap tampil (interface DokumenKesehatan di types/dokumen.ts).
Sebelum: { name: "hasil-lab.pdf", size: 251187, mimeType: "application/pdf", uri: "file:///..." }
Sesudah: { nama: "hasil-lab.pdf", ukuran: "245.3 KB", jenis: "PDF" }
[6]: size dalam byte. 1 KB = 1024 byte, 1 MB = 1024 × 1024 byte. toFixed(1) membulatkan ke 1 angka di
belakang koma. Contoh: 251187 → "245.3 KB", 3145728 → "3.0 MB". size boleh kosong di beberapa perangkat,
jadi ada pengecekan undefined.
[7]: mimeType adalah jenis file versi internet, misalnya "application/pdf" atau "image/jpeg".
?. dipakai karena mimeType boleh kosong. startsWith("image/") cocok untuk semua gambar (jpeg, png, heic).
=================================================================*/
