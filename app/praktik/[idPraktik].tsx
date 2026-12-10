/* =================== TABLE OF CONTENT =================
1.1: Import Section
1.2: Default Function
    2.1: Ambil Id dari Alamat
    2.2: State
    2.3: Effect Ambil Data Praktik (Modul 3)
    2.4: Function Kembali
    2.5: Function Cek Lokasi (Modul 5)
    2.6: Card Lokasi Anda (Modul 5)
    2.7: Isi Halaman Sesuai Keadaan
    2.8: Main Render
        3.1: Isi Halaman
        3.2: Tombol Kembali
========================================================= */

// Halaman milik Sigit. Isinya mengikuti TUGAS.md dan STANDAR.md.

// 1.1: Import Section
import { EmptyState, InfoRow, Memuat, PraktikCard, Tombol } from "@/components";
import { ambilLokasiSaya, ambilPraktik, cekKotaPraktik, formatKoordinat, getarkanHP } from "@/functions";
import { berandaStyles } from "@/styles";
import type { LokasiSaya, Praktik } from "@/types";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";

// 1.2: Default Function
export default function DetailPraktik() {

    // 2.1: Ambil Id dari Alamat
    const { idPraktik } = useLocalSearchParams<{ idPraktik: string }>(); // [1]

    // 2.2: State
    const [praktik, setPraktik] = useState<Praktik | undefined>(undefined); // [2]
    const [sedangMemuat, setSedangMemuat] = useState<boolean>(true);
    const [pesanGagal, setPesanGagal] = useState<string>("");
    const [lokasi, setLokasi] = useState<LokasiSaya | undefined>(undefined); // [8]
    const [sedangMencari, setSedangMencari] = useState<boolean>(false);
    const [pesanLokasi, setPesanLokasi] = useState<string>("");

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

    // 2.5: Function Cek Lokasi (Modul 5)
    const cekLokasi = async () => {
        setSedangMencari(true);
        setPesanLokasi("");
        let berhasil = false;

        try {
            const hasil = await ambilLokasiSaya(); // [9]
            setLokasi(hasil);
            berhasil = true;
        } catch (pesan) {
            setPesanLokasi(String(pesan));
        }

        setSedangMencari(false);
        getarkanHP(berhasil); // [10]
    };

    // 2.6: Card Lokasi Anda (Modul 5)
    const kartuLokasi = (praktikIni: Praktik) => (
        <View style={berandaStyles.kartuLokasi}>
            <Text style={berandaStyles.judulKartu}>Lokasi Anda</Text>

            {lokasi === undefined ? (
                <Text style={berandaStyles.teksKecil}>Cek apakah praktik ini ada di kota Anda.</Text>
            ) : (
                <>
                    <InfoRow
                        ikon="location-outline"
                        label="Kota Anda"
                        nilai={lokasi.kota ? `${lokasi.kota}${lokasi.provinsi ? `, ${lokasi.provinsi}` : ""}` : "Belum diketahui"}
                    />
                    <InfoRow ikon="locate-outline" label="Koordinat" nilai={formatKoordinat(lokasi)} />
                    <Text style={berandaStyles.hasilKota}>{cekKotaPraktik(lokasi, praktikIni.kota)}</Text>
                </>
            )}{/*[11]*/}

            {pesanLokasi !== "" ? <Text style={berandaStyles.pesanSalah}>{pesanLokasi}</Text> : null}

            {sedangMencari ? (
                <Memuat />
            ) : (
                <Tombol judul="Cek lokasi saya" jenis="kedua" ikon="location-outline" onPress={cekLokasi} />
            )}{/*[12]*/}
        </View>
    );

    // 2.7: Isi Halaman Sesuai Keadaan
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
        return (
        <>
            <PraktikCard praktik={praktik} />
            {kartuLokasi(praktik)}
        </>
        );
    }; // [6]

    // 2.8: Main Render
    return (
    <ScrollView contentContainerStyle={berandaStyles.isiDetail}>

        {/* 3.1: Isi Halaman */}
        {isiHalaman()}

        {/* 3.2: Tombol Kembali */}
        <Tombol judul="Kembali" jenis="kedua" onPress={kembali} />{/*[7]*/}

    </ScrollView>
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
[6]: Urutan pengecekan: Memuat, lalu gagal, lalu tidak ditemukan (misalnya /praktik/99), lalu card praktik
dan card Lokasi Anda. Setelah if (praktik === undefined), TypeScript tahu praktik pasti berisi object.
<> ... </> (Fragment) membungkus dua card tanpa menambah View baru.
[7]: Tombol Kembali ada di luar isiHalaman(), jadi tampil di semua keadaan. Halaman memakai ScrollView
supaya card lokasi tetap bisa digulir di layar HP yang pendek.
[8]: Tiga state Modul 5 untuk fitur lokasi. lokasi berisi hasil GPS (interface LokasiSaya), undefined
sebelum tombol ditekan. sedangMencari true selama menunggu GPS. pesanLokasi berisi pesan kalau izin
ditolak atau GPS gagal.
[9]: cekLokasi adalah async function yang dijalankan saat tombol "Cek lokasi saya" ditekan (bukan di
useEffect), karena izin lokasi sebaiknya diminta saat pengguna memang butuh. await menunggu
ambilLokasiSaya() (functions/lokasi.ts, expo-location): minta izin, ambil koordinat, lalu cari nama kota.
Kalau Promise di-reject, kode lompat ke catch dan pesanLokasi diisi.
[10]: getarkanHP() (functions/getar.ts, expo-haptics) menggetarkan HP: pola berhasil kalau lokasi
didapat, pola gagal kalau izin ditolak atau GPS mati. berhasil diubah menjadi true hanya kalau baris
setLokasi() sempat dijalankan.
[11]: Sebelum dicek, card berisi keterangan. Setelah lokasi didapat, InfoRow (component Aditya) menampilkan
kota dan koordinat, lalu cekKotaPraktik() membandingkan kota HP dengan kota praktik dari API.
Template literal bertingkat menulis "Malang, Jawa Timur", atau "Malang" saja kalau provinsi kosong.
[12]: Selama GPS dicari, tombol diganti Memuat supaya tidak ditekan dua kali. Tombol bisa ditekan lagi
untuk memperbarui lokasi.
=================================================================*/
