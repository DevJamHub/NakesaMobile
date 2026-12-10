/* =================== TABLE OF CONTENT =================
1.1: Import Section
1.2: Default Function
    2.1: State & Akun
    2.2: Effect Ambil Data Pasien (Modul 3)
    2.3: Isi Data Pasien Sesuai Keadaan
        3.1: Avatar, Nama, Email
        3.2: Card Info Profil
    2.4: Main Render
        3.3: Judul "Profil"
        3.4: Data Pasien
        3.5: Tombol Ubah Profil & Ubah Kata Sandi
        3.6: Card Kunci Aplikasi
        3.7: Card Privasi
        3.8: Tombol Keluar
========================================================= */

// Halaman milik Aditya. Isinya mengikuti TUGAS.md dan STANDAR.md.

// 1.1: Import Section
import { Avatar, EmptyState, InfoRow, Memuat, Tombol } from "@/components";
import { warna } from "@/constants";
import { useAuth } from "@/context/AuthContext";
import { ambilPasien, buatInfoProfil, konfirmasiKeluar, tampilkanPesan } from "@/functions";
import { profilStyles } from "@/styles";
import type { Pasien } from "@/types";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// 1.2: Default Function
export default function HalamanProfil() {

    // 2.1: State & Akun
    const [dataPasien, setDataPasien] = useState<Pasien | undefined>(undefined); // [1]
    const [sedangMemuat, setSedangMemuat] = useState<boolean>(true);
    const [pesanGagal, setPesanGagal] = useState<string>("");
    const { user, keluar } = useAuth(); // [2]

    // 2.2: Effect Ambil Data Pasien (Modul 3)
    useEffect(() => {
        const muatPasien = async () => { // [3]
            try {
                const hasil = await ambilPasien();
                setDataPasien(hasil);
            } catch (pesan) {
                setPesanGagal(String(pesan));
            }
            setSedangMemuat(false);
        };
        muatPasien();
    }, []);

    // 2.3: Isi Data Pasien Sesuai Keadaan
    const isiDataPasien = () => {
        if (sedangMemuat) {
            return <Memuat />;
        }
        if (pesanGagal !== "" || dataPasien === undefined) {
            return <EmptyState judul="Gagal memuat data" pesan={pesanGagal} ikon="cloud-offline-outline" />;
        } // [4]

        const nama: string = user?.user_metadata?.full_name ?? dataPasien.namaLengkap;
        const email = user?.email ?? dataPasien.email; // [8]

        return (
        <>
            {/* 3.1: Avatar, Nama, Email */}
            <View style={profilStyles.kepala}>
                <Avatar ukuran={96} foto={dataPasien.foto} nama={nama} />
                <Text style={profilStyles.nama}>{nama}</Text>
                <Text style={profilStyles.email}>{email}</Text>
            </View>

            {/* 3.2: Card Info Profil */}
            <View style={profilStyles.card}>
                {buatInfoProfil(dataPasien).map((info) => (
                    <InfoRow key={info.label} ikon={info.ikon} label={info.label} nilai={info.nilai} />
                ))}
            </View>{/*[5]*/}
        </>
        );
    };

    // 2.4: Main Render
    return (
    <SafeAreaView style={profilStyles.layar} edges={["top"]}>
        <ScrollView contentContainerStyle={profilStyles.isi}>

            {/* 3.3: Judul "Profil" */}
            <Text style={profilStyles.judul}>Profil</Text>

            {/* 3.4: Data Pasien */}
            {isiDataPasien()}

            {/* 3.5: Tombol Ubah Profil & Ubah Kata Sandi */}
            <Tombol judul="Ubah profil" jenis="kedua" ikon="create-outline" onPress={() => tampilkanPesan("Ubah profil")} />
            <Tombol judul="Ubah kata sandi" jenis="polos" ikon="key-outline" onPress={() => tampilkanPesan("Ubah kata sandi")} />

            {/* 3.6: Card Kunci Aplikasi */}
            <Pressable
                onPress={() => tampilkanPesan("Kunci dengan sidik jari")}
                style={({ pressed }) => [profilStyles.card, pressed && profilStyles.cardDitekan]}
            >{/*[6]*/}
                <View style={profilStyles.baris}>
                    <View style={profilStyles.lingkaranIkon}>
                        <Ionicons name="finger-print" size={18} color={warna.primary} />
                    </View>
                    <View style={profilStyles.isiBaris}>
                        <Text style={profilStyles.judulCard}>Kunci dengan sidik jari</Text>
                        <Text style={profilStyles.keterangan}>Diminta saat aplikasi dibuka atau ditinggal lebih dari 1 menit.</Text>
                    </View>
                </View>
            </Pressable>

            {/* 3.7: Card Privasi */}
            <View style={profilStyles.card}>
                <View style={profilStyles.baris}>
                    <View style={profilStyles.lingkaranIkon}>
                        <Ionicons name="shield-checkmark-outline" size={18} color={warna.primary} />
                    </View>
                    <Text style={[profilStyles.keterangan, profilStyles.isiBaris]}>
                        Data Anda hanya bisa dilihat oleh Anda. Praktik hanya menerima nama dan nomor HP Anda saat Anda membuat janji temu.
                    </Text>
                </View>
            </View>

            {/* 3.8: Tombol Keluar */}
            <Tombol judul="Keluar" jenis="bahaya" ikon="log-out-outline" onPress={() => konfirmasiKeluar(keluar)} />{/*[7]*/}

        </ScrollView>
    </SafeAreaView>
    );
}

/* ======================== EXPLANATION ========================
[1]: Tiga state Modul 3. dataPasien berisi object Pasien (interface di types/pasien.ts) dari API, atau
undefined selama belum datang. sedangMemuat true selama menunggu server. pesanGagal berisi pesan dari
reject() kalau API gagal ("" artinya tidak ada kesalahan).
[2]: Modul 4. useAuth() mengambil user (akun yang sedang masuk) dan function keluar dari AuthContext.
user dipakai di [8], keluar dipakai tombol Keluar di [7].
[3]: muatPasien adalah async function buatan sendiri. useEffect(async () => ...) tidak boleh, karena async
function selalu mengembalikan Promise, jadi async function dibuat di dalam lalu dipanggil. await menunggu
Promise dari ambilPasien() (functions/profil.ts). Kalau di-resolve, object pasien disimpan ke dataPasien.
Kalau di-reject, kode lompat ke catch dan pesan dari reject() disimpan ke pesanGagal.
setSedangMemuat(false) jalan di kedua keadaan. Dependency [] artinya data diambil sekali saat dibuka.
[4]: Urutan pengecekan: Memuat selama menunggu, lalu EmptyState gagal (ikon cloud-offline-outline).
Setelah if ini, TypeScript tahu dataPasien pasti berisi object, jadi aman dipakai di bawahnya.
<> ... </> (Fragment) membungkus dua bagian tanpa menambah View baru.
[5]: buatInfoProfil() membuat array baris info, lalu map() mengubah setiap item menjadi InfoRow.
key wajib unik, di sini memakai label. Data yang kosong (alamat) tampil "Belum diisi", dan karena foto
kosong, Avatar menampilkan inisial "BS".
[6]: Pressable mengirim pressed (true saat ditekan) ke function style. pressed && cardDitekan artinya style
cardDitekan hanya dipakai saat card sedang ditekan (STANDAR bagian 5). Tombol, card kunci aplikasi, dan
card privasi tampil di semua keadaan, tidak menunggu API.
[7]: Saat ditekan, konfirmasiKeluar menampilkan pop-up. Function keluar DIKIRIM (bukan dipanggil) sebagai
callback, dan baru dijalankan kalau pengguna menekan "Ya, keluar". Setelah keluar, route guard di
app/_layout.tsx membawa ke halaman Masuk.
[8]: Modul 4. Nama dan email diambil dari akun Supabase yang sedang masuk: full_name dari user_metadata
(diisi saat daftar) dan email dari user.email. Kalau kosong, ?? memakai data pasien dari API. Baris info
lain (nomor HP, tanggal lahir, dan seterusnya) tetap dari API, karena belum ada tabel profil di database.
=================================================================*/
