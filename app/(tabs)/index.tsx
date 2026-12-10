/* =================== TABLE OF CONTENT =================
1.1: Import Section
1.2: Default Function
    2.1: State & Akun
    2.2: Effect Ambil Data Praktik (Modul 3)
    2.3: Effect Pencarian
    2.4: Function Saat Ditekan
    2.5: Tampilan Kalau Daftar Kosong
    2.6: Bagian Atas Halaman
        3.1: Sapaan
        3.2: Kolom Cari
        3.3: Kategori
        3.4: Janji Temu Berikutnya
        3.5: Judul "Praktik untuk Anda"
    2.7: Main Render
        3.6: Daftar Praktik
========================================================= */

// Halaman milik Sigit. Isinya mengikuti TUGAS.md dan STANDAR.md.

// 1.1: Import Section
import { EmptyState, JanjiTemuCard, KategoriCard, Memuat, PraktikCard, SearchBar, SectionHeader } from "@/components";
import { profesis } from "@/constants";
import { useAuth } from "@/context/AuthContext";
import { ambilDaftarPraktik, cariPraktik, getJanjiBerikutnya, namaDepan, sapaan, tampilkanPesan } from "@/functions";
import { berandaStyles } from "@/styles";
import type { Praktik, Profesi } from "@/types";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// 1.2: Default Function
export default function Beranda() {

    // 2.1: State & Akun
    const [kataKunci, setKataKunci] = useState<string>(""); // [1]
    const [daftarPraktik, setDaftarPraktik] = useState<Praktik[]>([]);
    const [hasilPraktik, setHasilPraktik] = useState<Praktik[]>([]);
    const [sedangMemuat, setSedangMemuat] = useState<boolean>(true);
    const [pesanGagal, setPesanGagal] = useState<string>("");
    const { user } = useAuth(); // [13]
    const namaPengguna: string = user?.user_metadata?.full_name ?? "";

    // 2.2: Effect Ambil Data Praktik (Modul 3)
    useEffect(() => {
        const muatPraktik = async () => { // [2]
            try {
                const hasil = await ambilDaftarPraktik(); // [3]
                setDaftarPraktik(hasil);
            } catch (pesan) {
                setPesanGagal(String(pesan)); // [4]
            }
            setSedangMemuat(false);
        };
        muatPraktik();
    }, []); // [5]

    // 2.3: Effect Pencarian
    useEffect(() => {
        setHasilPraktik(cariPraktik(daftarPraktik, kataKunci));
    }, [kataKunci, daftarPraktik]); // [6]

    // 2.4: Function Saat Ditekan
    const pilihKategori = (profesi: Profesi) => {
        tampilkanPesan(profesi.namaProfesi);
    };

    const bukaPraktik = (praktik: Praktik) => {
        router.push(`/praktik/${praktik.idPraktik}`);
    }; // [7]

    const janjiBerikutnya = getJanjiBerikutnya();

    // 2.5: Tampilan Kalau Daftar Kosong
    const tampilanKosong = () => {
        if (sedangMemuat) {
            return <Memuat />;
        }
        if (pesanGagal !== "") {
            return <EmptyState judul="Gagal memuat data" pesan={pesanGagal} ikon="cloud-offline-outline" />;
        }
        return <EmptyState judul="Belum ada praktik" />;
    }; // [8]

    // 2.6: Bagian Atas Halaman
    const bagianAtas = (
        <View style={berandaStyles.bagianAtas}>{/*[9]*/}

            {/* 3.1: Sapaan */}
            <View style={berandaStyles.kotakSapaan}>
                <Text style={berandaStyles.sapaan}>
                    {sapaan()}{namaPengguna !== "" ? `, ${namaDepan(namaPengguna)}` : ""} 👋
                </Text>{/*[14]*/}
                <Text style={berandaStyles.subSapaan}>Apa yang Anda butuhkan hari ini?</Text>
            </View>

            {/* 3.2: Kolom Cari */}
            <SearchBar value={kataKunci} onChangeText={setKataKunci} />{/*[10]*/}

            {/* 3.3: Kategori */}
            <View>
                <Text style={berandaStyles.judulSection}>Kategori</Text>
                <View style={berandaStyles.gridKategori}>
                    {profesis.map((profesi) => (
                        <KategoriCard key={profesi.idProfesi} profesi={profesi} onPress={() => pilihKategori(profesi)} />
                    ))}
                </View>
            </View>

            {/* 3.4: Janji Temu Berikutnya */}
            {janjiBerikutnya ? (
                <View>
                    <SectionHeader judul="Janji temu berikutnya" aksi="Lihat semua" onAksi={() => router.push("/janji-temu")} />
                    <JanjiTemuCard janji={janjiBerikutnya} />
                </View>
            ) : null}{/*[11]*/}

            {/* 3.5: Judul "Praktik untuk Anda" */}
            <Text style={berandaStyles.judulSection}>Praktik untuk Anda</Text>

        </View>
    );

    // 2.7: Main Render
    return (
    <SafeAreaView edges={["top"]} style={berandaStyles.layar}>

        {/* 3.6: Daftar Praktik */}
        <FlatList
            data={hasilPraktik}
            keyExtractor={(praktik) => praktik.idPraktik.toString()}
            renderItem={({ item }) => <PraktikCard praktik={item} onPress={() => bukaPraktik(item)} />}
            ListHeaderComponent={bagianAtas}
            ListEmptyComponent={tampilanKosong()}
            contentContainerStyle={berandaStyles.isi}
            showsVerticalScrollIndicator={false}
        />{/*[12]*/}

    </SafeAreaView>
    );
}

/* ======================== EXPLANATION ========================
[1]: useState membuat state, yaitu variabel yang kalau berubah membuat layar di-render ulang.
Polanya [nilai, functionPengubah] = useState<tipe>(nilaiAwal).
- kataKunci: isi kolom cari, awalnya "" (kosong).
- daftarPraktik: semua praktik dari API, awalnya [] karena data belum datang.
- hasilPraktik: praktik yang tampil setelah dicari, awalnya [] juga.
- sedangMemuat: true selama menunggu API, jadi yang tampil component Memuat.
- pesanGagal: pesan dari reject() kalau API gagal. "" artinya tidak ada kesalahan.
[2]: muatPraktik adalah async function buatan sendiri. async artinya di dalamnya boleh memakai await.
useEffect(async () => ...) tidak boleh, karena async function selalu mengembalikan Promise, sedangkan
useEffect hanya boleh mengembalikan function pembersih. Karena itu async function dibuat di dalam, lalu
langsung dipanggil dengan muatPraktik().
[3]: await menunggu Promise dari ambilDaftarPraktik() (functions/praktik.ts) selesai, tanpa membuat layar
macet. Kalau Promise di-resolve, hasil berisi array Praktik dari api/praktik.json.
[4]: Kalau Promise di-reject, baris setelah await dilewati dan kode lompat ke catch. pesan berisi teks dari
reject(), misalnya "Data tidak ditemukan di server.". String() memastikan isinya berupa teks.
setSedangMemuat(false) ada di luar try/catch, jadi tetap jalan baik berhasil maupun gagal.
[5]: Dependency [] artinya effect ini hanya jalan sekali, saat Beranda pertama dibuka.
[6]: Effect pencarian jalan setiap kali kataKunci ATAU daftarPraktik berubah. Saat data dari API datang,
daftarPraktik berubah, jadi hasilPraktik ikut terisi walaupun belum ada yang diketik.
Urutan saat mengetik: huruf diketik → kataKunci berubah → render ulang → effect jalan →
setHasilPraktik diisi hasil cariPraktik() → daftar di layar ikut berubah.
[7]: router.push() membuka halaman baru di atas halaman ini (tumpukan Stack), jadi bisa kembali lagi dengan
router.back(). Alamat `/praktik/1` membuka file app/praktik/[idPraktik].tsx dengan idPraktik bernilai "1".
[8]: Function ini memilih satu dari tiga tampilan dengan if: Memuat selama menunggu API, EmptyState gagal
(ikon cloud-offline-outline) kalau ada pesanGagal, atau "Belum ada praktik" kalau hasil pencarian kosong.
return di dalam if langsung menghentikan function, jadi hanya satu yang dipakai.
[9]: JSX juga bisa disimpan di variabel. bagianAtas berisi semua yang ada di atas daftar praktik,
lalu diberikan ke FlatList lewat ListHeaderComponent (lihat [12]). Sapaan, kolom cari, dan kategori
tetap tampil selama data praktik dimuat.
[10]: Isi kolom cari diambil dari state kataKunci (value). Setiap ada ketikan, SearchBar memanggil
setKataKunci dengan teks terbaru (onChangeText).
[11]: Ternary: section ini hanya tampil kalau getJanjiBerikutnya() menemukan janji. "Lihat semua" membuka
tab Janji Temu dengan router.push("/janji-temu").
[12]: FlatList menampilkan isi state hasilPraktik. ListEmptyComponent tampil kalau hasilnya kosong, yaitu
selama memuat, kalau gagal, atau kalau pencarian tidak menemukan apa-apa (lihat [8]).
Bagian atas dimasukkan ke ListHeaderComponent supaya ikut tergulir. Menaruh FlatList di dalam
ScrollView memunculkan peringatan merah di Expo Go.
[13]: Modul 4. useAuth() membaca AuthContext (context/AuthContext.tsx), yaitu data akun yang sedang masuk.
Karena AuthContext memasang onAuthStateChange, nilai user otomatis berubah saat pengguna masuk atau keluar,
dan Beranda ikut di-render ulang. full_name disimpan di user_metadata saat daftar (app/(auth)/daftar.tsx).
?. mencegah error kalau user atau metadata kosong, dan ?? "" memberi teks kosong sebagai pengganti.
[14]: Sapaan memakai nama depan akun yang sedang masuk, contoh "Selamat pagi, Budi 👋". Kalau nama akun
kosong, ternary membuat sapaannya tanpa nama: "Selamat pagi 👋" (STANDAR bagian 7).
=================================================================*/
