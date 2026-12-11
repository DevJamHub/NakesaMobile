# Tugas Modul 5: Device Access

Modul 5 memakai fitur perangkat lewat library Expo. Hasil Modul 1 sampai 4 harus tetap jalan.

## Yang dinilai saat demo

| Kriteria (bobot) | Sigit |
|---|---|
| Satu library Expo Device Access dari modul (10%) | `expo-location` di `functions/lokasi.ts`: `requestForegroundPermissionsAsync()`, `getCurrentPositionAsync()`, `reverseGeocodeAsync()` |
| Satu library Expo Device Access lain, bukan location, camera, atau document-picker (10%) | `expo-haptics` di `functions/getar.ts`: `notificationAsync()` dengan pola `Success` dan `Error` |
| PDF 5–10 halaman tentang alur logika kode (10%) | `docs/Modul5-Sigit-Alur-Logika.pdf` |

| Kriteria (bobot) | Aditya (Bayhaqy) |
|---|---|
| Satu library Expo Device Access dari modul (10%) | `expo-document-picker` di `functions/dokumen.ts`: `getDocumentAsync()`, cek `canceled`, ambil `assets[0]` |
| Satu library Expo Device Access lain, bukan location, camera, atau document-picker (10%) | `expo-image-picker` di `functions/fotoProfil.ts`: `launchImageLibraryAsync()` |
| PDF 5–10 halaman tentang alur logika kode (10%) | `docs/Modul5-Aditya-Alur-Logika.pdf` |

Bayhaqy dan Aditya orang yang sama, jadi demonya satu, di halaman Profil.

## Aditya: foto profil dan Dokumen kesehatan di Profil

1. Tombol `Ganti foto profil` membuka galeri (`pilihFotoProfil()`). Foto yang dipilih langsung tampil di Avatar. Kalau Cancel, foto tidak berubah.
2. Card `Dokumen kesehatan` dengan tombol `Pilih dokumen` membuka pemilih file (`pilihDokumen()`), hanya PDF dan gambar. Setelah dipilih, tampil `Nama file`, `Ukuran`, dan `Jenis`, dan tombol menjadi `Ganti dokumen`.
3. Kedua library tidak butuh izin terpisah, karena pengguna sendiri yang memilih di layar sistem. Error ditangkap `catch` dan ditampilkan dengan `tampilkanPesan`.
4. Foto dan dokumen hanya disimpan di state selama app terbuka (belum ada penyimpanan file di database). Keduanya juga jalan di web.

Teks dan ikon baru ada di STANDAR bagian 6 dan 7.

## Sigit: card Lokasi Anda di Detail Praktik

1. Di bawah card praktik ada card `Lokasi Anda` dengan tombol `Cek lokasi saya`.
2. Saat tombol ditekan, `cekLokasi()` memanggil `ambilLokasiSaya()`: minta izin lokasi, ambil koordinat GPS, lalu ubah koordinat menjadi nama kota (hanya Android dan iOS).
3. Kalau berhasil, tampil `Kota Anda`, `Koordinat`, dan hasil `cekKotaPraktik()`: apakah praktik ada di kota yang sama. HP bergetar dengan pola berhasil.
4. Kalau izin ditolak atau GPS mati, tampil pesan gagal (small, danger) dan HP bergetar dengan pola gagal.
5. Selama GPS dicari, tombol diganti `Memuat`.

Teks dan ikon baru ada di STANDAR bagian 6 dan 7.

## Persiapan demo

- Apa beda izin foreground dan background? Kenapa izin diminta saat tombol ditekan, bukan saat halaman dibuka?
- Apa yang terjadi kalau izin ditolak? Tunjukkan baris `Promise.reject(...)` dan `catch` yang menangkapnya.
- Apa itu reverse geocoding? Kenapa dilewati di web?
- Kenapa `getarkanHP()` tidak memakai `await`, dan kenapa ada `.catch()` kosong?
- Bagaimana cara membaca dokumentasi library Expo untuk mencari function yang dibutuhkan?

Latih modifikasi ini tanpa AI: ganti `Accuracy.Balanced` menjadi `Accuracy.High`, ganti pola getar menjadi `impactAsync()`, atau tampilkan nama jalan (`street`) dari hasil reverse geocoding.

---

# Tugas Modul 4: Database dan Autentikasi

Modul 4 menambahkan akun. Pengguna harus masuk dulu sebelum bisa membuka app, dan sesinya tetap tersimpan setelah app ditutup. Login Supabase sudah di-merge lewat PR #15. Hasil Modul 1 sampai 3 harus tetap jalan.

Sebelum menjalankan app, salin `.env.example` menjadi `.env`, lalu isi alamat dan kunci Supabase kelompok. File `.env` tidak boleh di-commit (sudah ada di `.gitignore`).

## Yang dinilai saat demo

Alur login dipakai bersama, jadi **semua orang harus bisa menjelaskan keempat kriteria**. Saat demo, tunjuk juga bagian yang ada di file milikmu sendiri.

| Kriteria (bobot) | Letak kode |
|---|---|
| Secure Token Storage (5%) | `lib/supabase.ts`: adapter `penyimpananAman` memakai `expo-secure-store` di HP dan `localStorage` di web, lalu dipasang di `createClient(..., { auth: { storage } })` |
| Supabase Auth Flow: sign up, sign in, sign out, loading (10%) | `app/(auth)/daftar.tsx` (`signUp`), `app/(auth)/masuk.tsx` (`signInWithPassword`), `keluar()` di `context/AuthContext.tsx` (`signOut`). Loading: state `memuat` di Masuk dan Daftar, `isLoading` di AuthContext |
| Global AuthContext dan real-time session subscription (5%) | `context/AuthContext.tsx`: `createContext`, `getSession()`, `onAuthStateChange()` dengan `unsubscribe()` di cleanup, dan custom hook `useAuth()` |
| Route Protection Guards (5%) | `PenjagaHalaman` di `app/_layout.tsx`: `useSegments()` dan `router.replace("/masuk")` atau `router.replace("/")` |

| Orang | Bagian di file sendiri |
|---|---|
| Sigit | Route guard dan layar memuat sesi di `app/_layout.tsx`. Sapaan Beranda memakai nama akun dari `useAuth()` |
| Bayhaqy | Halaman Masuk dan Daftar (sign in, sign up, loading), `context/AuthContext.tsx`, `lib/supabase.ts` |
| Aditya | Profil: nama dan email dari `useAuth()`, tombol `Keluar` → `konfirmasiKeluar(keluar)` → `signOut()` → route guard membawa ke Masuk |

## Persiapan demo

- Kenapa token disimpan di SecureStore, bukan di `constants/` atau state biasa? Apa yang terjadi pada sesi kalau app ditutup lalu dibuka lagi?
- Kapan `onAuthStateChange` dipanggil? Kenapa perlu `unsubscribe()` di cleanup `useEffect`?
- Kenapa route guard memakai `router.replace()`, bukan `router.push()`?
- Apa gunanya `isLoading`? Apa yang terlihat kalau dihapus?
- Kenapa `useAuth()` tidak bisa dipanggil di `RootLayout` langsung?

Latih modifikasi ini tanpa AI: ubah teks sapaan Beranda kalau nama akun kosong, tampilkan email akun di Beranda, atau tambah halaman yang hanya boleh dibuka setelah masuk.

---

# Tugas Modul 3: Asynchronous dan API Call

Modul 3 mengganti sumber data halaman utama. Data tidak lagi dibaca langsung dari `constants/`, tapi diambil lewat internet dengan `fetch()`. Hasil Modul 1 dan Modul 2 harus tetap jalan. Kalau tugas Modul 2-mu belum selesai, selesaikan dulu (bagian Modul 2 di bawah), baru lanjut ke sini.

Codelab (40%) dikerjakan di lab, di project terpisah ("anime-hunter" dari modul), bukan di repo ini.

## Yang dinilai saat demo

Demo tetap **sendiri-sendiri**, tanpa membuka modul dan tanpa AI di code editor. Setiap orang harus bisa menunjukkan ketiga kriteria dari file miliknya sendiri:

| Kriteria (bobot) | Sigit | Bayhaqy | Aditya |
|---|---|---|---|
| Ambil data dari External API, masuk ke object ber-`interface` (10%) | `praktik.json` → `Praktik[]` | `janjiTemu.json` → `JanjiTemu[]` | `pasien.json` → satu `Pasien` |
| Async function buatan sendiri dan bawaan (10%) | `muatPraktik()` di Beranda dan Detail Praktik | `muatJanji()` di Janji Temu dan Detail Janji Temu | `muatPasien()` di Profil |
| `.then()`, `resolve()`, `reject()` (10%) | `ambilDaftarPraktik()` dan `ambilPraktik()` di `functions/praktik.ts` | `ambilDaftarJanji()` dan `ambilJanji()` di `functions/statusJanji.ts` | `ambilPasien()` di `functions/profil.ts` |

Async function bawaan yang dipakai semua orang adalah `fetch()` dan `response.json()`. Sisanya menjawab pertanyaan (15%) dan modifikasi kode langsung (15%).

## Sumber data: file JSON di repo ini

Kita belum punya server sendiri. Sebagai gantinya, data disimpan sebagai file JSON di folder `api/`. Repo `DevJamHub/NakesaMobile` publik, jadi GitHub menyediakan setiap file di `main` lewat alamat internet. App bisa mengambilnya dengan `fetch()` (GET request) seperti API sungguhan.

```
api/
├── praktik.json      array 5 praktik, isinya sama dengan constants/praktik.ts (Sigit)
├── janjiTemu.json    array 6 janji, isinya sama dengan constants/janjiTemu.ts (Bayhaqy)
└── pasien.json       satu object pasien, isinya sama dengan constants/pasien.ts (Aditya)
```

Endpoint-nya `https://raw.githubusercontent.com/DevJamHub/NakesaMobile/main/api/praktik.json`. Untuk data lain, ganti nama filenya. Bagian depan alamat disimpan sekali di `constants/api.ts`:

```ts
export const alamatApi = "https://raw.githubusercontent.com/DevJamHub/NakesaMobile/main/api";
```

Yang perlu diingat:
- File di `api/` **hanya diambil lewat `fetch()`, jangan di-`import`**. Kalau di-import, datanya ikut masuk ke dalam app dan tidak lagi diambil dari API.
- GitHub hanya menyediakan file yang sudah ada di `main`. Karena itu file JSON di-merge paling dulu (langkah 1). Sebelum di-merge, `fetch()` mendapat jawaban 404.
- GitHub menyimpan cache selama 5 menit. Kalau isi JSON diubah, app baru melihat perubahannya paling lama 5 menit setelah di-merge.
- Isi JSON harus sama dengan `constants/`. `constants/` tetap ada karena masih dipakai langsung oleh bagian lain: `JanjiTemuCard` mencari praktik dengan `getPraktik()`, sapaan Beranda memakai nama pasien, dan Beranda memakai `getJanjiBerikutnya()`. Kalau mengubah data, ubah di kedua tempat.
- JSON lebih ketat dari TypeScript: nama field dan teks wajib pakai tanda kutip dua, tidak boleh ada koma setelah item terakhir, dan tidak boleh ada komentar. Field opsional yang kosong cukup tidak ditulis.

Tanyakan ke asisten di awal pekan apakah file JSON dari GitHub sudah dihitung sebagai "External API". Kalau tidak, yang berubah hanya alamat dan isi datanya. Pola function di bawah tetap sama.

## Pola mengambil data

Polanya mengikuti contoh `getUser()` dan `apicall.tsx` di modul (halaman 12 dan 15). Setiap orang menulis versinya sendiri untuk datanya, karena ketiga kriteria harus ada di file masing-masing. Contoh di bawah milik Sigit.

**1. Function di `functions/`: `new Promise`, `fetch()`, `.then()`, `resolve()`, `reject()`**

```ts
export function ambilDaftarPraktik(): Promise<Praktik[]> {
    return new Promise((resolve, reject) => {
        fetch(`${alamatApi}/praktik.json`)
            .then((response) => {
                if (response.ok) {
                    resolve(response.json());
                } else {
                    reject("Data tidak ditemukan di server.");
                }
            })
            .catch(() => {
                reject("Periksa koneksi internet Anda, lalu coba lagi.");
            });
    });
}
```

- `response.ok` bernilai `true` kalau server menjawab berhasil (status 200). Kalau alamatnya salah, server menjawab 404 dan `ok` bernilai `false`.
- `.catch()` jalan kalau `fetch()` sama sekali tidak sampai ke server, misalnya karena internet mati. Tanpa `.catch()`, Promise ini tidak pernah selesai dan halaman terus menampilkan `Memuat`.

**2. Mengambil satu data: `.then()` mengembalikan nilai baru**

```ts
export function ambilPraktik(idPraktik: number): Promise<Praktik | undefined> {
    return ambilDaftarPraktik().then((daftarPraktik) =>
        daftarPraktik.find((item) => item.idPraktik === idPraktik)
    );
}
```

Nilai yang di-return callback `.then()` menjadi isi Promise baru (modul gambar 1.4.2). Kalau id-nya tidak ada, hasilnya `undefined`, lalu halaman detail menampilkan `EmptyState` tidak ditemukan seperti di Modul 2.

**3. Halaman: async function buatan sendiri di dalam `useEffect`**

```tsx
const [daftarPraktik, setDaftarPraktik] = useState<Praktik[]>([]);
const [sedangMemuat, setSedangMemuat] = useState<boolean>(true);
const [pesanGagal, setPesanGagal] = useState<string>("");

useEffect(() => {
    const muatPraktik = async () => {
        try {
            const hasil = await ambilDaftarPraktik();
            setDaftarPraktik(hasil);
        } catch (pesan) {
            setPesanGagal(String(pesan));
        }
        setSedangMemuat(false);
    };
    muatPraktik();
}, []);
```

- Dependency `[]` artinya data diambil sekali, saat halaman pertama dibuka. Halaman detail memakai dependency id-nya, misalnya `[idPraktik]`.
- `useEffect(async () => ...)` tidak boleh. Function `async` selalu mengembalikan Promise, sedangkan `useEffect` hanya boleh mengembalikan function pembersih atau tidak mengembalikan apa-apa. Karena itu async function-nya dibuat di dalam, lalu dipanggil.
- `await` menunggu Promise selesai. Kalau Promise di-`reject`, baris setelah `await` dilewati dan kode lompat ke `catch`, dengan `pesan` berisi teks dari `reject(...)`.

**4. Tampilan selama memuat dan kalau gagal**

| Keadaan | Yang tampil |
|---|---|
| `sedangMemuat` bernilai `true` | component `Memuat` |
| `pesanGagal` tidak kosong | `EmptyState` dengan judul `Gagal memuat data`, pesan dari `pesanGagal`, dan ikon `cloud-offline-outline` |
| selain itu | isi halaman seperti di Modul 2 |

Cara mengetes keadaan gagal: ubah nama file di `fetch()` menjadi nama yang tidak ada (404, `reject` yang pertama), atau matikan internet (`reject` di `.catch()`). Kembalikan lagi sebelum commit.

## Urutan kerja Modul 3

**Langkah 1: Data di `main` (semua orang, PR kecil).** Merge secepatnya, karena `fetch()` hanya bisa mengambil file yang sudah ada di `main`.

| Orang | Yang dibuat |
|---|---|
| Sigit | `api/praktik.json`, `constants/api.ts`, `components/Memuat.tsx`, `type Praktik` diubah menjadi `interface Praktik`. Teks dan ikon baru Modul 3 ditambahkan ke STANDAR bagian 6 dan 7, dan batasan Modul 3 ke ATURAN.md dan AGENTS.md |
| Bayhaqy | `api/janjiTemu.json`, `type JanjiTemu` diubah menjadi `interface JanjiTemu` |
| Aditya | `api/pasien.json` (`Pasien` sudah berupa `interface`) |

Langkah 1 Bayhaqy dan Aditya tidak bergantung pada tugas Modul 2 mereka. Kerjakan di branch terpisah, walaupun Modul 2 belum selesai.

**Langkah 2: Halaman masing-masing.** Setelah langkah 1 di-merge, mulai dari `main` terbaru (ATURAN bagian "Alur kerja GitHub"). Ketiganya bekerja bersamaan. Tidak ada langkah penyatuan, karena setiap orang mengambil datanya sendiri.

---

## Sigit: Beranda dan Detail Praktik

**File di luar `app/`**
- [ ] Langkah 1 (tabel di atas)
- [ ] `components/Memuat.tsx`, tanpa props: `ActivityIndicator` (`size="large"`, warna primary) dan teks `Memuat data…` (small), di tengah dengan `padding: 24` dan `gap: 8` seperti `EmptyState`. Dipakai ketiga orang.
- [ ] `functions/praktik.ts`:
  - `ambilDaftarPraktik()` dan `ambilPraktik(idPraktik)` sesuai pola di atas
  - `cariPraktik(daftarPraktik, kataKunci)`: sekarang menerima daftar praktik sebagai parameter, tidak lagi membaca `praktiks` dari `constants/`
  - `getPraktik(idPraktik)` tidak diubah, karena dipakai `JanjiTemuCard`

**Beranda (`app/(tabs)/index.tsx`)**
1. State baru `daftarPraktik`, `sedangMemuat`, dan `pesanGagal`. `daftarPraktik` diisi oleh `muatPraktik()` di `useEffect` dengan dependency `[]`. `hasilPraktik` awalnya `[]`, tidak lagi `praktiks`.
2. `useEffect` pencarian sekarang memakai dependency `[kataKunci, daftarPraktik]` dan memanggil `cariPraktik(daftarPraktik, kataKunci)`. Dengan begitu daftar ikut terisi saat data selesai dimuat, bukan hanya saat ada ketikan.
3. `ListEmptyComponent` memilih satu dari tiga: `Memuat`, `EmptyState` gagal, atau `EmptyState` `Belum ada praktik`. Sapaan, kolom cari, dan kategori tetap tampil selama memuat.

**Detail Praktik (`app/praktik/[idPraktik].tsx`)**
1. State `praktik` (`Praktik | undefined`), `sedangMemuat`, dan `pesanGagal`, diisi oleh `muatPraktik()` yang memanggil `ambilPraktik(Number(idPraktik))`, dengan dependency `[idPraktik]`.
2. Urutan pengecekan: `Memuat`, lalu gagal, lalu `Praktik tidak ditemukan` (Modul 2), lalu `PraktikCard`. Tombol `Kembali` tampil di semua keadaan.

---

## Bayhaqy: Janji Temu dan Detail Janji Temu

Selesaikan dulu tugas Modul 2 (Chip di Janji Temu dan halaman Detail Janji Temu), karena Modul 3 mengubah halaman yang sama.

**File di luar `app/`**
- [ ] Langkah 1 (tabel di atas)
- [ ] `functions/statusJanji.ts`:
  - `ambilDaftarJanji()` dan `ambilJanji(idJanji)`, sesuai pola Sigit, untuk `janjiTemu.json`
  - `getJanjiAkanDatang` dan `getRiwayatJanji` diberi parameter `daftarJanji: JanjiTemu[] = janjiTemus`, dan `getRiwayatJanji` memanggil `getJanjiAkanDatang(daftarJanji)`. Nilai bawaan `= janjiTemus` membuat `getJanjiBerikutnya()` di Beranda tetap jalan tanpa diubah, sedangkan halaman Janji Temu mengirim data dari API.

**Janji Temu (`app/(tabs)/janji-temu.tsx`)**
1. State baru `semuaJanji`, `sedangMemuat`, dan `pesanGagal`. `semuaJanji` diisi oleh `muatJanji()` di `useEffect` dengan dependency `[]`.
2. `useEffect` pilihan sekarang memakai dependency `[pilihan, semuaJanji]` dan mengirim `semuaJanji` ke `getJanjiAkanDatang` atau `getRiwayatJanji`.
3. Selama memuat, tampilkan `Memuat`. Kalau gagal, tampilkan `EmptyState` gagal. Chip tetap tampil.

**Detail Janji Temu (`app/janji/[idJanji].tsx`)**
1. Janji diambil dengan `ambilJanji(Number(idJanji))` di `muatJanji()`, dengan dependency `[idJanji]`.
2. Urutan pengecekan sama dengan Detail Praktik: `Memuat`, lalu gagal, lalu `Janji temu tidak ditemukan`, lalu isi halaman.

`JanjiTemuCard` tetap memakai `getPraktik()` dari `constants/`, jadi tidak perlu diubah.

---

## Aditya: Profil

Selesaikan dulu tugas Modul 1 dan 2 (Profil dan Ubah Kata Sandi). Ubah Kata Sandi tidak berubah di Modul 3, karena menyimpan data butuh POST, sedangkan modul ini hanya membahas GET.

**File di luar `app/`**
- [ ] Langkah 1 (tabel di atas). Isi `api/pasien.json` adalah satu object, bukan array. Field `alamat` dan `foto` tetap tidak ditulis, supaya `Belum diisi` dan inisial tetap tampil.
- [ ] `functions/profil.ts`: `ambilPasien(): Promise<Pasien>`, sesuai pola Sigit, untuk `pasien.json`

**Profil (`app/(tabs)/profil.tsx`)**
1. State `dataPasien` (`Pasien | undefined`), `sedangMemuat`, dan `pesanGagal`. `dataPasien` diisi oleh `muatPasien()` di `useEffect` dengan dependency `[]`.
2. Selama memuat, tampilkan `Memuat` di bawah judul `Profil`. Kalau gagal, tampilkan `EmptyState` gagal.
3. Kalau berhasil, avatar, nama, email, dan baris info dari `buatInfoProfil(dataPasien)` tampil seperti di Modul 1. Tombol, card kunci aplikasi, dan card privasi tetap tampil di semua keadaan.

Halaman Aditya tidak dipakai halaman lain. Kalau belum selesai, app tetap jalan dan bisa didemokan.

---

## Persiapan demo

Siapkan jawaban untuk pertanyaan ini, dengan menunjuk baris di kodemu sendiri:
- Apa beda synchronous dan asynchronous? Kenapa `fetch()` harus asynchronous?
- Apa itu Promise? Kapan `resolve()` dipanggil, kapan `reject()`, dan apa yang tampil di layar kalau `reject()` dipanggil?
- Apa beda `await` dan `.then()`? Keduanya ada di kodemu.
- Kenapa `useEffect(async () => ...)` tidak boleh?
- Apa itu endpoint, GET, response, dan `response.ok`?
- Apa yang dicek oleh `interface`? TypeScript hanya memeriksa kode saat ditulis. Kalau nama field di JSON salah, TypeScript tidak tahu, dan datanya tampil `undefined` di layar.
- Apa beda `resolve()` di dalam `new Promise(...)` dengan `Promise.resolve(nilai)`? `Promise.resolve(nilai)` dan `Promise.reject(pesan)` adalah cara singkat membuat Promise yang langsung selesai (modul bagian 1.4). Kita memakai `new Promise(...)` karena hasilnya baru ada setelah `fetch()` selesai.

Latih modifikasi ini tanpa AI:
- Buat function `tunggu(ms)` seperti `delay()` di codelab, lalu pakai `await tunggu(2000)` sebelum mengambil data, supaya `Memuat` terlihat lebih lama.
- Ubah alamat `fetch()` supaya gagal, lalu jelaskan `reject` mana yang jalan.
- Tambah atau ubah satu data di file JSON, lalu tunjukkan bahwa app ikut berubah tanpa mengubah kode.

## Modul 3 dianggap selesai kalau

- [ ] Ketiga kriteria nilai ada di file milikmu sendiri (tabel "Yang dinilai saat demo")
- [ ] Halamanmu menampilkan `Memuat`, lalu data dari `api/`, dan menampilkan pesan gagal kalau alamatnya salah atau internet mati
- [ ] Tidak ada `import` dari folder `api/`
- [ ] Semua halaman Modul 1 dan 2 masih jalan, di Expo Go dan di web
- [ ] Teks, warna, dan ikon baru hanya dari STANDAR.md
- [ ] Format komentar ada, dan EXPLANATION menjelaskan `Promise`, `resolve`, `reject`, `.then()`, `async`, `await`, dan `fetch()`
- [ ] `npx expo lint` dan `npx tsc --noEmit` tidak error, cek GitHub di PR hijau ✅
- [ ] Kamu bisa menjelaskan setiap baris dan mengubahnya langsung tanpa AI

---

# Tugas Modul 2: State, Hooks, dan Navigasi (harus tetap jalan)

Modul 2 menambah state, hooks, dan pindah halaman ke app yang sama. Semua hasil Modul 1 harus tetap jalan, karena semua modul diperiksa lagi di akhir semester.

Setiap orang menulis kodenya sendiri di VS Code masing-masing, lalu commit, `git pull origin main`, push, dan membuka PR dari laptop sendiri (ATURAN bagian "Alur kerja GitHub"). Asisten melihat kontribusi tiap orang dari riwayat GitHub.

## Yang dinilai saat demo

Demo dilakukan **sendiri-sendiri**, tanpa membuka modul dan tanpa AI di code editor. Setiap orang harus bisa menunjukkan ketiga kriteria dari file miliknya sendiri:

| Kriteria (bobot) | Sigit | Bayhaqy | Aditya |
|---|---|---|---|
| `useState` dan `useEffect` (10%) | Beranda: kolom cari | Janji Temu: pilihan `Akan Datang` / `Riwayat` | Ubah Kata Sandi: isi form dan pesan salah |
| `router.push()` (10%) | card praktik → Detail Praktik | card janji → Detail Janji Temu | tombol `Ubah kata sandi` di Profil → Ubah Kata Sandi |
| `router.back()` | tombol `Kembali` | tombol `Kembali` | tombol `Batal`, dan setelah `Simpan` |
| 1 fungsi expo-router lain | `router.canGoBack()` + `router.replace()` | `router.canGoBack()` + `router.replace()` | `router.canGoBack()` + `router.replace()` |
| `_layout.tsx` dan `<Stack.Screen>` (10%) | membuat Stack dan `Stack.Screen` Detail Praktik | `Stack.Screen` Detail Janji Temu | `Stack.Screen` Ubah Kata Sandi |

Sisanya adalah menjawab pertanyaan (15%) dan modifikasi kode langsung (15%). Karena itu pahami juga halaman teman, bukan cuma halamanmu sendiri.

## Struktur baru `app/`

```
app/
├── _layout.tsx               Stack, membungkus semua halaman (Sigit)
├── (tabs)/
│   ├── _layout.tsx           tab bawah (Sigit)
│   ├── index.tsx             Beranda (Sigit)
│   ├── janji-temu.tsx        Janji Temu (Bayhaqy)
│   └── profil.tsx            Profil (Aditya)
├── praktik/[idPraktik].tsx   Detail Praktik (Sigit)
├── janji/[idJanji].tsx       Detail Janji Temu (Bayhaqy)
└── ubah-kata-sandi.tsx       Ubah Kata Sandi (Aditya)
```

- `(tabs)` adalah **route group**. Nama folder dalam kurung tidak masuk ke alamat, jadi Beranda tetap `/` dan Janji Temu tetap `/janji-temu`.
- `[idPraktik]` adalah **dynamic route**. Alamat `/praktik/3` membuka file `praktik/[idPraktik].tsx` dengan `idPraktik` bernilai `"3"`. Nama di dalam kurung siku sama dengan nama id di data, seperti contoh dosen `app/praktikum/[idPraktikum].tsx`.
- Halaman di `(tabs)` didaftarkan sebagai `<Tabs.Screen>` di `app/(tabs)/_layout.tsx`. Halaman di luar `(tabs)` didaftarkan sebagai `<Stack.Screen>` di `app/_layout.tsx`, dengan judul header dari STANDAR bagian 4.
- Di kedua `_layout.tsx` ada bagian nama seperti di `index.ts` (`{/* ===== Bayhaqy ===== */}`). Tambahkan screen-mu hanya di bagianmu sendiri, supaya Git bisa menggabungkan tanpa konflik.

## Cara pindah dan kembali

Polanya mengikuti contoh aplikasi dari asisten (repo `cookedRay03/mobile.example.assignment2`, branch `Modul2`, file `app/index.tsx` dan `app/praktikum/[idPraktikum].tsx`). Setiap orang menulis versinya sendiri di halamannya.

```tsx
import { router, useLocalSearchParams } from "expo-router";

// Halaman daftar: buka halaman detail dengan id di alamat
router.push(`/praktik/${praktik.idPraktik}`);

// Halaman detail: ambil id dari alamat. Hasilnya string, jadi diubah dulu dengan Number()
const { idPraktik } = useLocalSearchParams<{ idPraktik: string }>();
const praktik = getPraktik(Number(idPraktik));
```

Pola `useState` + `useEffect` juga sama dengan contoh itu: state menyimpan pilihan (filter), lalu `useEffect` dengan dependency pilihan itu mengisi ulang state daftar yang ditampilkan.

Tombol `Kembali` memanggil function `kembali()` buatanmu sendiri:
- Kalau `router.canGoBack()` bernilai `true`, panggil `router.back()`.
- Kalau `false`, panggil `router.replace(...)` ke halaman daftarnya. Ini terjadi kalau halaman detail dibuka langsung lewat alamat, misalnya di-refresh di browser, sehingga tidak ada halaman sebelumnya.

Kalau id tidak ditemukan (`getPraktik` mengembalikan `undefined`), tampilkan `EmptyState` dengan teks dari STANDAR bagian 7 dan tombol `Kembali`. App tidak boleh error.

## Urutan kerja Modul 2

**Langkah 1: Struktur Stack (Sigit).** Langkah ini memindahkan file Beranda dan Janji Temu, jadi harus di-merge ke `main` paling dulu.

| Yang dibuat Sigit | Keterangan |
|---|---|
| Pindahkan `app/index.tsx` dan `app/janji-temu.tsx` ke `app/(tabs)/` | Pakai `git mv`, supaya Git mencatatnya sebagai pindah file, bukan hapus lalu buat baru |
| `app/(tabs)/_layout.tsx` | Isi tab bawah dipindah dari `app/_layout.tsx`, ditambah bagian nama untuk tab Profil (Aditya) |
| `app/_layout.tsx` | Ditulis ulang menjadi `Stack`. Kolom 600px di tengah tetap ada. Isinya `<Stack.Screen name="(tabs)" options={{ headerShown: false }} />` dan bagian nama ketiga orang |
| `components/Tombol.tsx` | Dipindah dari tugas Aditya, karena tombol `Kembali` Sigit dan Bayhaqy membutuhkannya sekarang. Props-nya sama seperti di tugas Modul 1, ditambah jenis `"whatsapp"` |
| `types/pasien.ts`, `constants/pasien.ts` | Dipindah dari tugas Aditya, karena sapaan Beranda dan pesan WhatsApp Bayhaqy memakai nama pasien. Bentuk dan isinya sama seperti di tugas Modul 1 |
| `labelHarga` di `functions/format.ts` | Hasilnya sesuai STANDAR bagian 10 |

Selama langkah 1 belum di-merge, Bayhaqy dan Aditya **jangan mengubah file di `app/`**. Kerjakan dulu file di luar `app/` yang disebut di bagian masing-masing.

**Langkah 2: Halaman masing-masing.** Setelah langkah 1 di-merge, setiap orang menjalankan `git switch main`, `git pull`, dan `npm install`, lalu membuat branch baru, misalnya `git switch -c fitur-detail-janji`. Ketiganya bekerja bersamaan.

**Langkah 3: Penyatuan.** Setelah Detail Praktik dan Detail Janji Temu sama-sama di-merge:
- Sigit: card `Janji temu berikutnya` di Beranda membuka Detail Janji Temu dengan `router.push`.
- Bayhaqy: di Detail Janji Temu ada tombol `Lihat praktik` yang membuka Detail Praktik dengan `router.push`.

Halaman Aditya tidak dipakai halaman lain. Kalau belum selesai, app tetap jalan dan bisa didemokan.

---

## Sigit: Beranda dan Detail Praktik

**Beranda (`app/(tabs)/index.tsx`)**
1. Sapaan memakai nama depan pasien: `Selamat pagi, Budi 👋` (STANDAR bagian 7).
2. `SearchBar` menerima props `value` dan `onChangeText`. Teksnya disimpan di state `kataKunci`.
3. State `hasilPraktik` diisi ulang di `useEffect` setiap kali `kataKunci` berubah, pakai `cariPraktik`. Kalau kosong, tampilkan `EmptyState` `Belum ada praktik`.
4. Card praktik ditekan → `router.push` ke Detail Praktik. `Lihat semua` di section `Janji temu berikutnya` → `router.push("/janji-temu")`.

**Detail Praktik (`app/praktik/[idPraktik].tsx`)**, header `Detail Praktik`
1. `PraktikCard` dari praktik yang dibuka, tanpa `onPress`.
2. Tombol `Kembali` (kedua). Kalau tidak bisa kembali, `router.replace("/")`.

**File**
- [x] Langkah 1 (tabel di atas)
- [x] `functions/praktik.ts`: `cariPraktik(kataKunci)`, pakai `filter()`, mencocokkan nama praktik tanpa membedakan huruf besar dan kecil
- [x] `components/SearchBar.tsx` (props `value`, `onChangeText`) dan `components/PraktikCard.tsx` (`onPress` opsional)
- [x] `app/(tabs)/index.tsx`, `app/praktik/[idPraktik].tsx`, dan `<Stack.Screen>` Detail Praktik di `app/_layout.tsx`

---

## Bayhaqy: Janji Temu dan Detail Janji Temu

**Bisa dikerjakan sebelum langkah 1 di-merge** (di luar `app/`):
- [ ] `functions/statusJanji.ts`: tambah `getJanji(idJanji)`, pakai `find()`
- [ ] `functions/whatsapp.ts`: `pesanWhatsApp(...)`, hasilnya sama persis dengan format di STANDAR bagian 10. Nama pasien dikirim sebagai parameter
- [ ] `components/Chip.tsx`, dengan props `label: string`, `terpilih: boolean`, `onPress: () => void`. Bentuknya sesuai STANDAR bagian 5 "Chip". Style di `styles/chip.ts`

**Janji Temu (`app/(tabs)/janji-temu.tsx`)**
1. Di bawah judul ada dua `Chip`: `Akan Datang (2)` dan `Riwayat`. Pilihan disimpan di state `pilihan` (`"akanDatang" | "riwayat"`), awalnya `"akanDatang"`.
2. State `daftarJanji` diisi ulang di `useEffect` setiap kali `pilihan` berubah, dari `getJanjiAkanDatang()` atau `getRiwayatJanji()`.
3. Daftar yang kosong tetap memakai `EmptyState` (`Belum ada janji temu` / `Belum ada riwayat`).
4. Card ditekan → `router.push` ke Detail Janji Temu. Ini menggantikan pop-up status dari Modul 1.

**Detail Janji Temu (`app/janji/[idJanji].tsx`)**, header `Detail Janji Temu`
1. `JanjiTemuCard` dari janji yang dibuka, tanpa `onPress`.
2. Card status: `Badge` status, lalu penjelasan status (small) dari `getStatusJanji`.
3. Tombol `Tanya lewat WhatsApp` (whatsapp, `logo-whatsapp`) memunculkan `tampilkanPesan` berjudul `Pesan WhatsApp` dengan isi dari `pesanWhatsApp`. Membuka aplikasi WhatsApp sungguhan menunggu modul berikutnya.
4. Tombol `Kembali` (kedua). Kalau tidak bisa kembali, `router.replace("/janji-temu")`.
5. Langkah 3: tombol `Lihat praktik` (polos).

**File**
- [ ] Tiga file di atas (sebelum langkah 1)
- [ ] `app/(tabs)/janji-temu.tsx` dan `app/janji/[idJanji].tsx`, styles di `styles/janjiTemu.ts`
- [ ] `<Stack.Screen>` Detail Janji Temu di `app/_layout.tsx`, bagian Bayhaqy

---

## Aditya: Profil dan Ubah Kata Sandi

Bagian ini tidak dipakai halaman lain, jadi Aditya bisa mengerjakannya dengan tempo sendiri tanpa menghambat Sigit dan Bayhaqy. Tetap lengkap untuk demo: ketiga kriteria nilai ada di halaman Ubah Kata Sandi.

**Profil (`app/(tabs)/profil.tsx`)**
Halaman Profil dari Modul 1 belum ada di `main`, jadi diselesaikan dulu sesuai tugas Modul 1 di bawah, dengan tiga perubahan:
1. Filenya di `app/(tabs)/profil.tsx`, dan tabnya didaftarkan di `app/(tabs)/_layout.tsx` bagian Aditya.
2. `Tombol`, `types/pasien.ts`, dan `constants/pasien.ts` sudah dibuat Sigit. Tinggal di-import, jangan dibuat ulang.
3. Tombol `Ubah kata sandi` → `router.push("/ubah-kata-sandi")`, tidak lagi memunculkan pop-up.

**Ubah Kata Sandi (`app/ubah-kata-sandi.tsx`)**, header `Ubah Kata Sandi`
1. Tiga kolom isian dengan label (caption) di atasnya: `Kata sandi sekarang`, `Kata sandi baru`, `Ulangi kata sandi baru`. Isinya disembunyikan dengan `secureTextEntry`, dan tiap kolom punya state sendiri. Bentuk kolom sama dengan kolom cari (STANDAR bagian 5), tanpa ikon dan bayangan.
2. State `pesanSalah` diisi di `useEffect` setiap kali kata sandi baru atau ulangannya berubah:
   - kata sandi baru sudah diisi tapi kurang dari 8 karakter → `Kata sandi minimal 8 karakter.`
   - ulangan sudah diisi tapi tidak sama → `Kata sandi baru tidak sama.`
   - selain itu → kosong (`""`)
3. Kalau `pesanSalah` tidak kosong, tampilkan di bawah kolom (small, warna `warna.danger`).
4. Tombol `Simpan` (utama): kalau ada kolom kosong atau `pesanSalah` tidak kosong, `tampilkanPesan("Lengkapi semua kolom dengan benar.")`. Kalau sudah benar, `tampilkanPesan("Kata sandi berhasil diubah.")` lalu `kembali()`. Belum ada database, jadi kata sandinya belum benar-benar tersimpan.
5. Tombol `Batal` (polos) → `kembali()`. Kalau tidak bisa kembali, `router.replace("/profil")`.

**File**
- [ ] Bisa dikerjakan sebelum langkah 1 di-merge: `components/InfoRow.tsx`, `hitungUmur` di `functions/profil.ts`
- [ ] Setelah langkah 1: `buatInfoProfil` dan `konfirmasiKeluar` di `functions/profil.ts`, `app/(tabs)/profil.tsx`, `app/ubah-kata-sandi.tsx`, styles di `styles/profil.ts`
- [ ] Tab Profil di `app/(tabs)/_layout.tsx` dan `<Stack.Screen>` Ubah Kata Sandi di `app/_layout.tsx`, keduanya di bagian Aditya

---

## Modul 2 dianggap selesai kalau

- [ ] Ketiga kriteria nilai ada di file milikmu sendiri (tabel "Yang dinilai saat demo")
- [ ] Halaman detail tidak error kalau dibuka langsung lewat alamat atau id-nya salah
- [ ] Semua halaman Modul 1 masih jalan, di Expo Go dan di web
- [ ] Teks, warna, dan ukuran baru hanya dari STANDAR.md
- [ ] Format komentar ada: TABLE OF CONTENT, nomor bagian, dan EXPLANATION, termasuk penjelasan `useState`, `useEffect`, dan setiap fungsi `router`
- [ ] `npx expo lint` dan `npx tsc --noEmit` tidak error, cek GitHub di PR hijau ✅
- [ ] Kamu bisa menjelaskan setiap baris dan mengubahnya langsung tanpa AI

---

# Tugas Modul 1 (harus tetap jalan)

Setiap orang mengerjakan satu halaman sampai tampilannya sama dengan app Nakesa versi lama. Warna, ukuran, teks, dan hasil function mengikuti [STANDAR.md](STANDAR.md). Cara kerja di GitHub ada di [ATURAN.md](ATURAN.md).

| Orang | Halaman |
|---|---|
| Sigit | Beranda (`app/index.tsx`) |
| Bayhaqy | Janji Temu (`app/janji-temu.tsx`) |
| Aditya | Profil (`app/profil.tsx`) |

## Urutan kerja

**Langkah 1: Fondasi.** Bagian ini kecil, jadi merge ke `main` secepatnya. Sigit merge duluan karena Bayhaqy memakai warna, data, dan `Avatar`-nya.

| Orang | Yang dibuat |
|---|---|
| Sigit | `constants/warna.ts`, `types/ikon.ts`, data bersama, `components/Avatar.tsx`, `app/_layout.tsx` (tab bawah, baru berisi tab Beranda) |
| Bayhaqy | `components/Badge.tsx`, `components/SectionHeader.tsx`, `components/EmptyState.tsx`, `functions/tanggal.ts` |

Aditya tidak punya bagian fondasi, supaya tidak ada yang menunggu dia. Sebagai gantinya, dia membuat component `InfoRow` di dalam tugas halaman Profil. (`Tombol` awalnya juga tugas Aditya, tapi di Modul 2 dibuat Sigit karena halaman detail membutuhkannya.)

**Langkah 2: Halaman masing-masing.** Ketiganya bekerja bersamaan di branch sendiri. Bayhaqy dan Aditya membuat file halamannya sendiri dan menambahkan tabnya di `app/_layout.tsx` (judul dan ikon ada di STANDAR bagian 4).

**Langkah 3: Penyatuan.** Setelah halaman Bayhaqy di-merge, Sigit menambahkan "Janji temu berikutnya" di Beranda.

Halaman Profil (Aditya) tidak dipakai halaman lain. Kalau belum selesai, tab Profil belum muncul, tapi app tetap jalan dan bisa didemokan.

## Fondasi bersama

Semua orang memakai bentuk di bawah ini. Jangan mengubahnya tanpa bilang ke kelompok.

### Warna dan ikon (Sigit)

- `constants/warna.ts`: object `warna` berisi semua warna di STANDAR bagian 1. Warna status ditulis berpasangan, misalnya `success` dan `successSoft`, `warning` dan `warningSoft`. Di kode, warna selalu diambil dari sini (`warna.primary`), jangan menulis hex langsung.
- `types/warna.ts`: `type Tone = "success" | "warning" | "danger" | "info" | "neutral"`
- `types/ikon.ts`: `type NamaIkon = keyof typeof Ionicons.glyphMap` (daftar nama ikon Ionicons yang valid)

### Data (Sigit)

```ts
type Profesi = { idProfesi: number; namaProfesi: string; gelar: string; emoji: string; warna: string };
type Nakes = { idNakes: number; namaNakes: string };          // tanpa gelar, contoh "Siti Rahmawati"
type Layanan = { idLayanan: number; namaLayanan: string; harga: number | null };
type Praktik = {
    idPraktik: number;
    namaPraktik: string;     // "Klinik Bidan Siti"
    idNakes: number;
    idProfesi: number;
    spesialis?: string;      // hanya untuk Dokter Spesialis, contoh "Anak"
    alamat: string;          // "Jl. Melati 12"
    kota: string;            // "Malang"
    sedangBuka: boolean;
};
```

- Isi data profesi: 9 profesi dari STANDAR bagian 8.
- Isi data praktik: 5 praktik di Malang, minimal 1 yang tutup dan 1 Dokter Spesialis.
- Function pencari, satu file per data di `functions/`: `getProfesi`, `getNakes`, `getLayanan`, `getPraktik`. Masing-masing memakai `find()` dan mengembalikan objeknya, atau `undefined` kalau tidak ketemu.

### Komponen bersama

| Komponen | Props | Pembuat |
|---|---|---|
| `Badge` | `label: string`, `tone: Tone`, `titik?: boolean` | Bayhaqy |
| `SectionHeader` | `judul: string`, `aksi?: string`, `onAksi?: () => void` | Bayhaqy |
| `EmptyState` | `judul: string`, `pesan?: string`, `ikon?: NamaIkon` | Bayhaqy |
| `Avatar` | `ukuran: number`, `foto?: string`, `nama?: string`, `emoji?: string`, `warnaAvatar?: string` | Sigit |

Bentuk tiap komponen ada di STANDAR bagian 5.

### Function bersama

| File | Function | Pemilik |
|---|---|---|
| `functions/format.ts` | `formatRupiah` (sudah ada), `getInisial` (dipakai `Avatar`), `sapaan`, `namaDepan`, `namaBergelar`, `subjudulPraktik`, `alamatPraktik` | Sigit |
| `functions/tanggal.ts` | `tanggalHariIni` (`"YYYY-MM-DD"`), `formatTanggal`, `tanggalRamah`, `formatJam` | Bayhaqy |

Hasil tiap function harus sama dengan STANDAR bagian 10.

---

## Sigit: Beranda

**Tampilan, urut dari atas**
1. Sapaan (title) tanpa nama: `Selamat pagi 👋`, di bawahnya `Apa yang Anda butuhkan hari ini?` (textMuted). App lama juga menampilkan sapaan seperti ini kalau nama belum diisi.
2. Kolom cari pakai `TextInput`. Belum bisa menyaring.
3. Section `Kategori`: 9 kartu profesi, 4 per baris. Kalau ditekan, muncul `Alert` berisi nama profesi.
4. Section `Janji temu berikutnya` dengan aksi `Lihat semua`: satu `JanjiTemuCard` dari `getJanjiBerikutnya()`. Section ini hanya tampil kalau ada janji yang akan datang (langkah 3).
5. Section `Praktik untuk Anda`: daftar card praktik pakai `FlatList`. Kalau ditekan, muncul `Alert` berisi nama praktik.

**File**
- [ ] Fondasi (langkah 1)
- [ ] `components/SearchBar.tsx`, `components/KategoriCard.tsx`, `components/PraktikCard.tsx` (ditulis ulang sesuai STANDAR)
- [ ] `styles/beranda.ts`, menggantikan `styles/praktik.ts`
- [ ] Hapus yang tidak dipakai lagi: `lokasi` (types, constants, functions), `functions/janji.ts`, serta field `tarif` dan `kunjunganRumah`

**Materi Modul 1 yang harus kelihatan:** `if/else` (sapaan), `map` (kategori), `FlatList` (praktik), ternary (badge buka/tutup), `TextInput`, type dan array of objects, inline style (warna profesi), external style.

---

## Bayhaqy: Janji Temu

**Tampilan, urut dari atas**
1. Judul `Janji Temu` (title).
2. Section `Akan Datang (2)`: janji berstatus `baru` dan `dikonfirmasi`, yang tanggalnya paling dekat di atas. Kalau kosong, tampilkan `EmptyState` dengan judul `Belum ada janji temu`.
3. Section `Riwayat`: janji lainnya, yang terbaru di atas. Kalau kosong, judulnya `Belum ada riwayat`.
4. Kalau card ditekan, muncul `Alert` dengan judul label status dan isi penjelasan status (STANDAR bagian 9).

**Data**

```ts
type StatusJanji = "baru" | "dikonfirmasi" | "selesai" | "batal" | "ditolak";
type JanjiTemu = {
    idJanji: number;
    idPraktik: number;       // merujuk ke data praktik
    idLayanan?: number;      // kalau kosong, card menampilkan nama profesi
    tanggal: string;         // "2026-10-20"
    jamMulai?: string;       // "08:30"
    jamSelesai?: string;     // "09:00"
    status: StatusJanji;
};
```

Isi 6 janji:
- 2 akan datang (1 `baru`, 1 `dikonfirmasi`), tanggalnya setelah hari demo
- 1 `baru` yang tanggalnya sudah lewat, supaya tampil sebagai `Sudah lewat`
- 1 `selesai`, 1 `batal`, 1 `ditolak`

**File**
- [ ] Fondasi (langkah 1)
- [ ] `types/janjiTemu.ts`, `constants/janjiTemu.ts`
- [ ] `functions/statusJanji.ts`:
  - `getStatusJanji(janji)`: label, tone, dan penjelasan, pakai `switch`, termasuk aturan `Sudah lewat`
  - `getJanjiAkanDatang()` dan `getRiwayatJanji()`: pakai `filter()` dan `sort()`
  - `getJanjiBerikutnya()`: janji pertama dari daftar akan datang, dipakai Beranda
- [ ] `components/JanjiTemuCard.tsx` sesuai STANDAR "Card janji temu". Card ini dipakai Beranda juga.
- [ ] `styles/janjiTemu.ts`

**Materi Modul 1 yang harus kelihatan:** union type, `switch`, `filter`, `sort`, `map`, kondisi untuk daftar kosong, inline style (warna badge), external style.

---

## Aditya: Profil

Halaman ini lengkap dan bisa didemokan sendiri. Bedanya hanya satu: tidak ada halaman lain yang menunggu Profil, jadi Aditya bisa mengerjakannya dengan tempo sendiri tanpa menghambat Sigit dan Bayhaqy.

**Tampilan, urut dari atas**
1. Judul `Profil` (title).
2. `Avatar` ukuran 96 di tengah. Component ini buatan Sigit, tinggal dipakai. Karena foto kosong, yang tampil inisial `BS`.
3. Nama (h2) dan email (small), rata tengah.
4. Card berisi `InfoRow`: `Nomor HP`, `Tanggal lahir`, `Jenis kelamin`, `Alamat`, dan `Kota/Kabupaten, Provinsi`.
   - Tanggal lahir ditulis dengan umurnya, contoh `Kamis, 17 Mei 1990 (36 tahun)`, pakai `formatTanggal` dari Bayhaqy dan `hitungUmur`.
   - Data yang kosong ditulis `Belum diisi`.
5. Tombol `Ubah profil` (kedua, `create-outline`) dan `Ubah kata sandi` (polos, `key-outline`). Keduanya memunculkan `Alert`.
6. Card kunci aplikasi: ikon `finger-print`, `Kunci dengan sidik jari` (bodyStrong), lalu `Diminta saat aplikasi dibuka atau ditinggal lebih dari 1 menit.` (small). Kalau ditekan, muncul `Alert`.
7. Card privasi: ikon `shield-checkmark-outline`, lalu teks (small) `Data Anda hanya bisa dilihat oleh Anda. Praktik hanya menerima nama dan nomor HP Anda saat Anda membuat janji temu.`
8. Tombol `Keluar` (bahaya, `log-out-outline`). Kalau ditekan, muncul `Alert` berjudul `Keluar dari akun?` dengan pesan `Anda perlu masuk lagi dengan email dan kata sandi untuk membuka janji temu Anda.` dan tombol `Tidak` serta `Ya, keluar`.

**Data**

```ts
interface Pasien {
    readonly idPasien: number;
    namaLengkap: string;
    email: string;
    noHp?: string;
    tanggalLahir?: string;                      // "1990-05-17"
    jenisKelamin?: "Laki-laki" | "Perempuan";
    alamat?: string;
    kota?: string;
    provinsi?: string;
    foto?: string;                              // link gambar
}
type InfoProfil = { ikon: NamaIkon; label: string; nilai: string };
```

Isi 1 pasien bernama `Budi Santoso`, dengan `alamat` dan `foto` sengaja dikosongkan supaya `Belum diisi` dan inisial ikut tampil.

**File**
- [ ] ~~`types/pasien.ts`, `constants/pasien.ts`~~ (dibuat Sigit di Modul 2 langkah 1)
- [ ] `functions/profil.ts`:
  - `hitungUmur(tanggalLahir)`: umur dalam tahun, pakai `if` untuk mengecek apakah ulang tahun tahun ini sudah lewat
  - `buatInfoProfil(pasien)`: menghasilkan array `InfoProfil` dan mengisi `Belum diisi` kalau datanya kosong
  - `konfirmasiKeluar()`: `Alert` dengan dua tombol, memakai callback `onPress`
- [ ] `components/InfoRow.tsx`, dengan props `ikon: NamaIkon`, `label?: string`, `nilai: string`
- [ ] ~~`components/Tombol.tsx`~~ (dibuat Sigit di Modul 2 langkah 1), dengan props `judul: string`, `onPress: () => void`, `jenis?: "utama" | "kedua" | "polos" | "bahaya"`, `ikon?: NamaIkon`. Warna tiap jenis dipilih pakai `switch`, bentuknya ada di STANDAR bagian 5.
- [ ] `styles/profil.ts`

**Materi Modul 1 yang harus kelihatan:** `interface`, `readonly`, field opsional `?`, union type, `if` dan `switch`, `map` (baris info), `??` atau ternary untuk `Belum diisi`, `Alert` dengan callback, inline style, external style.

---

## Dianggap selesai kalau

- [ ] Tampilan sama dengan screenshot app lama dan STANDAR.md (warna, ukuran, teks, ikon)
- [ ] Tidak ada warna yang ditulis langsung dalam hex, semuanya dari `constants/warna.ts`
- [ ] Format komentar ada: TABLE OF CONTENT, nomor bagian, dan EXPLANATION
- [ ] `npx expo lint` dan `npx tsc --noEmit` tidak error
- [ ] Jalan di Expo Go tanpa warning merah atau kuning
- [ ] PR sudah dicek satu teman, lalu di-merge
- [ ] Kamu bisa menjelaskan setiap baris di halamanmu tanpa AI
