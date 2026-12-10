/* =================== TABLE OF CONTENT =================
1.1: Import Section
1.2: Function Kembali
1.3: Default Function
    2.1: Ambil idJanji dari Alamat
    2.2: State & Effect Ambil Data Janji (Modul 3)
    2.3: Memuat, Gagal, atau Tidak Ditemukan
    2.4: Variable & Function Tombol
    2.5: Main Render
        3.1: Card Janji Temu
        3.2: Card Status
        3.3: Info Hari Libur (Modul 3)
        3.4: Tombol WhatsApp & Kembali
========================================================= */

// 1.1: Import Section
import { Badge, EmptyState, InfoHariLibur, JanjiTemuCard, Memuat, Tombol } from "@/components";
import { pasien } from "@/constants";
import { ambilJanji, getStatusJanji, pesanWhatsApp, tampilkanPesan } from "@/functions";
import { janjiTemuStyles } from "@/styles";
import type { JanjiTemu } from "@/types";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";

// 1.2: Function Kembali
function kembali() {
    if (router.canGoBack()) {
        router.back();
    } else {
        router.replace("/janji-temu");
    }
} // [1]

// 1.3: Default Function
export default function DetailJanjiTemu() {

    // 2.1: Ambil idJanji dari Alamat
    const { idJanji } = useLocalSearchParams<{ idJanji: string }>(); // [2]

    // 2.2: State & Effect Ambil Data Janji (Modul 3)
    const [janji, setJanji] = useState<JanjiTemu | undefined>(undefined);
    const [sedangMemuat, setSedangMemuat] = useState<boolean>(true);
    const [pesanGagal, setPesanGagal] = useState<string>("");

    useEffect(() => {
        const muatJanji = async () => {
            try {
                const hasil = await ambilJanji(Number(idJanji)); // [3]
                setJanji(hasil);
            } catch (pesan) {
                setPesanGagal(String(pesan));
            }
            setSedangMemuat(false);
        };
        muatJanji();
    }, [idJanji]); // [11]

    // 2.3: Memuat, Gagal, atau Tidak Ditemukan
    if (sedangMemuat || pesanGagal !== "" || janji === undefined) {
        return (
        <ScrollView style={janjiTemuStyles.layar} contentContainerStyle={janjiTemuStyles.isi}>
            {sedangMemuat ? (
                <Memuat />
            ) : pesanGagal !== "" ? (
                <EmptyState judul="Gagal memuat data" pesan={pesanGagal} ikon="cloud-offline-outline" />
            ) : (
                <EmptyState judul="Janji temu tidak ditemukan" />
            )}
            <Tombol judul="Kembali" jenis="kedua" onPress={kembali} />
        </ScrollView>
        ); // [4]
    }

    // 2.4: Variable & Function Tombol
    const status = getStatusJanji(janji);

    const tanyaWhatsApp = () => {
        tampilkanPesan("Pesan WhatsApp", pesanWhatsApp(janji, pasien.namaLengkap));
    }; // [5]

    // 2.5: Main Render
    return (
    <ScrollView style={janjiTemuStyles.layar} contentContainerStyle={janjiTemuStyles.isi}>{/*[6]*/}

        {/* 3.1: Card Janji Temu */}
        <JanjiTemuCard janji={janji} />{/*[7]*/}

        {/* 3.2: Card Status */}
        <View style={[janjiTemuStyles.card, janjiTemuStyles.cardStatus]}>
            <Badge label={status.label} tone={status.tone} titik={true} />
            <Text style={janjiTemuStyles.penjelasan}>{status.penjelasan}</Text>
        </View>{/*[8]*/}

        {/* 3.3: Info Hari Libur (Modul 3) */}
        <InfoHariLibur tanggal={janji.tanggal} />{/*[10]*/}

        {/* 3.4: Tombol WhatsApp & Kembali */}
        <Tombol judul="Tanya lewat WhatsApp" jenis="whatsapp" ikon="logo-whatsapp" onPress={tanyaWhatsApp} />
        <Tombol judul="Kembali" jenis="kedua" onPress={kembali} />{/*[9]*/}

    </ScrollView>
    );
}

/* ======================== EXPLANATION ========================
[1]: Function untuk tombol Kembali, memakai 3 fungsi router dari expo-router:
- router.canGoBack(): mengecek apakah masih ada halaman di bawah halaman ini di tumpukan Stack.
  Hasilnya true atau false.
- router.back(): kembali ke halaman sebelumnya (halaman paling atas diambil dari tumpukan).
  Dipakai kalau halaman ini dibuka dari daftar Janji Temu dengan router.push().
- router.replace("/janji-temu"): MENGGANTI halaman ini dengan halaman Janji Temu, tanpa menambah tumpukan.
  Dipakai kalau tidak ada halaman sebelumnya, misalnya alamat /janji/1 dibuka langsung atau di-refresh di
  browser. Tanpa ini, router.back() tidak punya tujuan dan pengguna terjebak di halaman ini.
[2]: Nama file ini [idJanji].tsx (dynamic route), jadi alamat /janji/1, /janji/2, dan seterusnya dibuka oleh
file yang sama. useLocalSearchParams() mengambil nilai di dalam kurung siku dari alamat yang sedang dibuka.
<{ idJanji: string }> memberi tahu TypeScript bentuknya. Nilai dari alamat selalu berupa teks, misalnya "1".
[3]: Number() mengubah teks "1" menjadi angka 1. muatJanji adalah async function buatan sendiri, dan await
menunggu Promise dari ambilJanji() (functions/statusJanji.ts), yang mengambil api/janjiTemu.json dengan
fetch() lalu mencari janjinya dengan .then() dan find(). Hasilnya object JanjiTemu, atau undefined kalau
tidak ada janji dengan id itu. Kalau Promise di-reject, kode lompat ke catch dan pesanGagal diisi.
[4]: Urutan pengecekan sama dengan Detail Praktik: Memuat, lalu gagal, lalu "Janji temu tidak ditemukan"
(misalnya /janji/99). Tombol Kembali tetap tampil supaya pengguna tidak terjebak. return di sini
menghentikan function, jadi kode di bawahnya tidak dijalankan. Setelah blok if ini, TypeScript tahu
janji pasti ada (bukan undefined). Semua hook (useState, useEffect) ditulis SEBELUM return ini, karena
React mewajibkan urutan hook selalu sama setiap render.
[5]: Arrow function untuk tombol WhatsApp. pesanWhatsApp() membuat teks pesan dari janji ini dan nama pasien
(pasien.namaLengkap dari @/constants, yaitu "Budi Santoso"). tampilkanPesan() memunculkan pop-up berjudul
"Pesan WhatsApp", dan tetap muncul di web. Membuka aplikasi WhatsApp sungguhan menunggu modul berikutnya.
[6]: Halaman ini ada di luar tab, jadi judul "Detail Janji Temu" dan panah kembali sudah ditampilkan oleh
header Stack (didaftarkan di app/_layout.tsx bagian Bayhaqy). Karena itu tidak perlu SafeAreaView.
[7]: JanjiTemuCard tanpa onPress, jadi card ini hanya tampilan dan tidak bisa ditekan.
[8]: Card status: gabungan dua external style (card + cardStatus). Badge menampilkan label dan warna status,
lalu teks penjelasan diambil dari getStatusJanji() (STANDAR bagian 9).
[9]: Tombol buatan Sigit (components/Tombol.tsx). jenis menentukan warnanya: "whatsapp" hijau dengan
ikon logo-whatsapp, "kedua" putih bergaris primary. onPress={kembali} meneruskan function dari [1].
[10]: Tambahan Modul 3. Component InfoHariLibur (components/InfoHariLibur.tsx) mengambil data hari libur
nasional dari External API Nager.Date dan mengecek apakah tanggal janji ini hari libur. Selama menunggu
server, muncul loading; kalau gagal, muncul pesan dan tombol "Coba lagi". Bagian lain halaman ini tetap
tampil tanpa menunggu API, karena request-nya berjalan asynchronous di dalam component itu.
[11]: Dependency [idJanji] artinya data diambil saat halaman dibuka, dan diambil lagi kalau id di alamat
berubah. useEffect(async () => ...) tidak boleh, jadi async function dibuat di dalam lalu dipanggil.
=================================================================*/
