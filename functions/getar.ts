/* =================== TABLE OF CONTENT =================
1.1: Import Section
1.2: getarkanHP (Modul 5, expo-haptics)
========================================================= */

// 1.1: Import Section
import * as Haptics from "expo-haptics"; // [1]

// 1.2: getarkanHP (Modul 5, expo-haptics)
export function getarkanHP(berhasil: boolean): void {
    const jenis = berhasil
        ? Haptics.NotificationFeedbackType.Success
        : Haptics.NotificationFeedbackType.Error; // [2]

    Haptics.notificationAsync(jenis).catch(() => {
        // Di perangkat atau browser tanpa getar, tidak terjadi apa-apa.
    }); // [3]
}

/* ======================== EXPLANATION ========================
[1]: expo-haptics adalah library Expo untuk mengakses motor getar HP (Vibrator di Android, Taptic Engine di
iPhone, Vibration API di browser). Ini library akses perangkat kedua, selain expo-location.
Dipasang dengan: npx expo install expo-haptics. Tidak perlu izin dari pengguna.
[2]: Ternary memilih pola getar. Success adalah getar pendek tanda berhasil, Error adalah getar berulang
tanda gagal. Pola ini sudah disediakan library, jadi pengguna bisa merasakan bedanya tanpa melihat layar.
[3]: notificationAsync() mengembalikan Promise. Di perangkat yang tidak bisa bergetar Promise-nya bisa
di-reject, jadi .catch() kosong mencegah peringatan kuning. Hasilnya tidak perlu ditunggu (tanpa await),
karena tampilan halaman tidak bergantung pada getar.
=================================================================*/
