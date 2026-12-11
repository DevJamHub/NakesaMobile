/* =================== TABLE OF CONTENT =================
1.1: Import Section
1.2: pilihFotoProfil (Modul 5, expo-image-picker)
========================================================= */

// 1.1: Import Section
import * as ImagePicker from "expo-image-picker"; // [1]

// 1.2: pilihFotoProfil (Modul 5, expo-image-picker)
export async function pilihFotoProfil(): Promise<string | undefined> {
    const hasil = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.7,
    }); // [2]

    if (hasil.canceled) {
        return undefined; // [3]
    }

    return hasil.assets[0].uri; // [4]
}

/* ======================== EXPLANATION ========================
[1]: expo-image-picker adalah library Expo Device Access tambahan, bukan location, camera, atau
document-picker. Dipakai untuk membuka galeri foto HP.
[2]: launchImageLibraryAsync() membuka galeri foto bawaan (di browser: pemilih file gambar).
- mediaTypes: ["images"] artinya hanya foto yang bisa dipilih, video tidak.
- allowsEditing: true memunculkan layar potong (crop) setelah foto dipilih.
- aspect: [1, 1] membuat potongan persegi supaya pas di Avatar yang bulat.
- quality: 0.7 mengecilkan ukuran file foto (1 = kualitas asli).
Galeri tidak perlu izin terpisah, karena pengguna sendiri yang memilih foto di layar sistem.
[3]: Kalau pengguna menekan Cancel, canceled bernilai true. Function mengembalikan undefined, jadi foto
lama tidak berubah.
[4]: Kalau foto dipilih, assets[0] adalah foto pertama, dan .uri adalah alamat file fotonya di HP,
misalnya "file:///.../ImagePicker/ABC123.jpeg". Alamat ini dikirim ke Avatar sebagai props foto.
=================================================================*/
