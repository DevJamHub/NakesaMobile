/* =================== TABLE OF CONTENT =================
1.1: Import Section
1.2: Default Function
    2.1: Ambil Id dari Alamat
    2.2: State
    2.3: Effect Ambil Data Praktik (Modul 3)
    2.4: Function Kembali
    2.5: Isi Halaman Sesuai Keadaan
    2.6: Main Render
        3.1: Isi Halaman
        3.2: Tombol Kembali
========================================================= */

// Halaman milik Sigit. Isinya mengikuti TUGAS.md dan STANDAR.md.

// 1.1: Import Section
import { EmptyState, Memuat, PraktikCard, Tombol } from "@/components";
import { ambilPraktik } from "@/functions";
import { berandaStyles } from "@/styles";
import type { Praktik } from "@/types";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { View } from "react-native";

// 1.2: Default Function
export default function DetailPraktik() {

    // 2.1: Ambil Id dari Alamat
    const { idPraktik } = useLocalSearchParams<{ idPraktik: string }>(); // [1]

    // 2.2: State
    const [praktik, setPraktik] = useState<Praktik | undefined>(undefined); // [2]
    const [sedangMemuat, setSedangMemuat] = useState<boolean>(true);
    const [pesanGagal, setPesanGagal] = useState<string>("");

    // 2.3: Effect Ambil Data Praktik (Modul 3)
    useEffect(() => {
        const muatPraktik = async () => {
            try {
                const hasil = await ambilPraktik(Number(idPraktik)); // [3]
                setPraktik(hasil);
            } catch (pesan) {
                setPesanGagal(String(pesan));
            }
            setSedangMemuat(false);
        };
        muatPraktik();
    }, [idPraktik]); // [4]

    // 2.4: Function Kembali
    const kembali = () => {
        if (router.canGoBack()) {
            router.back();
        } else {
            router.replace("/");
        }
    }; // [5]

    // 2.5: Isi Halaman Sesuai Keadaan
    const isiHalaman = () => {
        if (sedangMemuat) {
            return <Memuat />;
        }
        if (pesanGagal !== "") {
            return <EmptyState judul="Gagal memuat data" pesan={pesanGagal} ikon="cloud-offline-outline" />;
        }
        if (praktik === undefined) {
            return <EmptyState judul="Praktik tidak ditemukan" />;
        }
        return <PraktikCard praktik={praktik} />;
    }; // [6]

    // 2.6: Main Render
    return (
    <View style={berandaStyles.isiDetail}>

        {/* 3.1: Isi Halaman */}
        {isiHalaman()}

        {/* 3.2: Tombol Kembali */}
        <Tombol judul="Kembali" jenis="kedua" onPress={kembali} />{/*[7]*/}

    </View>
    );
}

/* ======================== EXPLANATION ========================
[1]: Alamat /praktik/3 membuka file ini, dan useLocalSearchParams() mengambil idPraktik dari alamat itu
("3"). Isinya selalu string, jadi diubah dulu ke angka dengan Number() sebelum dicari.
[2]: praktik berisi object Praktik dari API, atau undefined selama belum datang atau kalau id-nya tidak ada.
sedangMemuat dan pesanGagal sama seperti di Beranda.
[3]: muatPraktik adalah async function buatan sendiri. await menunggu ambilPraktik() (functions/praktik.ts),
yang mengambil daftar praktik dengan fetch() lalu memakai .then() untuk mencari satu praktik.
Kalau di-reject, kode lompat ke catch dan pesanGagal diisi pesan dari reject().
[4]: Dependency [idPraktik] artinya data diambil saat halaman dibuka, dan diambil lagi kalau id di alamat
berubah.
[5]: router.canGoBack() mengecek apakah ada halaman sebelumnya (true / false). Kalau ada, router.back()
kembali ke Beranda. Kalau tidak ada (halaman dibuka langsung lewat alamat atau di-refresh di browser),
router.replace("/") mengganti halaman ini dengan Beranda.
[6]: Urutan pengecekan: Memuat, lalu gagal, lalu tidak ditemukan (misalnya /praktik/99), lalu card praktik.
Setelah if (praktik === undefined), TypeScript tahu praktik pasti berisi object, jadi aman dikirim ke
PraktikCard.
[7]: Tombol Kembali ada di luar isiHalaman(), jadi tampil di semua keadaan.
=================================================================*/
