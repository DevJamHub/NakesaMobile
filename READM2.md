# Cheatsheet Modul 2 — State, Hooks & Navigasi (Expo Router)

Pemrograman Mobile · Laboratorium Informatika UMM · Versi modul 2.1 (Agustus 2026)

---

## 0. Peta Import (Asal Library)

```tsx
import { useState, useEffect, useRef, useContext, useMemo, createContext } from "react"; // hooks dasar
import { View, Text, Button, TextInput, Pressable, FlatList, StyleSheet } from "react-native"; // komponen UI
import { Link, Stack, Slot, router, useRouter, useLocalSearchParams } from "expo-router"; // routing & navigasi
```

| Library | Isinya | Catatan |
|---|---|---|
| `react` | `useState`, `useEffect`, `useRef`, `useContext`, `useMemo`, `createContext` | Hooks dasar **bukan** dari `react-native` |
| `react-native` | `View`, `Text`, `Button`, `TextInput`, `FlatList`, `StyleSheet` | Komponen tampilan, bukan hooks |
| `expo-router` | `Link`, `Stack`, `Slot`, `router`, `useRouter`, `useLocalSearchParams` | Dibangun di atas React Navigation |

---

## 1. State

- **State** adalah data milik komponen yang bisa berubah. Kalau diubah lewat **setter**, React melakukan **re-render** dan UI ikut ter-update.
- Variabel biasa (`let x = 0`) tidak memicu re-render dan **di-reset** ke nilai awal setiap kali render.
- **Render** berarti React memanggil fungsi komponen. **Re-render** berarti fungsi itu dipanggil ulang karena ada data yang berubah.

---

## 2. Aturan Hooks (WAJIB)

1. Nama hook selalu diawali `use`.
2. Panggil hook **hanya di level paling atas** komponen. Jangan di dalam `if`, perulangan, atau fungsi biasa seperti `onPress`.
3. Panggil hook **hanya di dalam function component** atau custom hook (`useNamaSesuatu`).
4. React mengenali hook berdasarkan **urutan pemanggilan**, jadi urutannya harus selalu sama di setiap render.

```tsx
// ❌ SALAH: hook di dalam if
if (isLogin) {
  const [nama, setNama] = useState("");
}

// ✅ BENAR: hook di atas, kondisi dipindah ke JSX / logika
const [nama, setNama] = useState("");
return isLogin ? <Text>Halo {nama}</Text> : <Text>Silakan login</Text>;
```

---

## 3. useState — `react`

**Fungsi:** menyimpan data yang tampil di UI. Setiap perubahan memicu re-render.

```tsx
const [nilai, setNilai] = useState<Tipe>(nilaiAwal);
// nilai     -> state saat ini (indeks 0 dari array)
// setNilai  -> fungsi untuk mengubah state + memicu re-render (indeks 1)
// <Tipe>    -> generic type TypeScript (opsional, disarankan)
// nilaiAwal -> nilai saat render pertama (kalau kosong -> undefined)
```

```tsx
const [count, setCount] = useState<number>(0);
const [nama, setNama] = useState<string>("");
const [list, setList] = useState<string[]>([]);
const [user, setUser] = useState<{ nama: string; umur: number } | null>(null);

setCount(5);                                  // nilai baru langsung
setCount((prev) => prev + 1);                 // updater: pakai jika bergantung nilai lama
setList((prev) => [...prev, "item baru"]);    // array: buat array BARU (spread)
setList((prev) => prev.filter((x) => x !== "hapus")); // hapus item
setUser((prev) => prev && { ...prev, umur: 21 });     // objek: salin lalu ubah
```

**Aturan:**
- Jangan ubah state langsung (`count = 5`, `list.push(x)`, `user.umur = 21`). React tidak akan tahu ada perubahan.
- `console.log(count)` tepat setelah `setCount(...)` masih menampilkan **nilai lama**.
- `setCount(count + 1)` dua kali berturut-turut hanya menambah 1. Pakai `prev => prev + 1`.

---

## 4. useEffect — `react`

**Fungsi:** menjalankan **efek samping** setelah render, misalnya fetch API, timer, log, atau listener.

```tsx
useEffect(() => {
  // kode efek
  return () => {
    // cleanup (opsional): jalan saat komponen ditutup / sebelum efek diulang
  };
}, [dependency]);
```

| Dependency | Kapan efek jalan |
|---|---|
| `[]` | Sekali, setelah render pertama (fetch data awal) |
| `[a, b]` | Render pertama + setiap `a` atau `b` berubah |
| tidak ditulis | Setiap render (rawan infinite loop) |

```tsx
// Fetch sekali saat halaman dibuka
useEffect(() => {
  fetch("https://dummyjson.com/products")
    .then((res) => res.json())
    .then((data) => setProduk(data.products));
}, []);

// Timer + cleanup
useEffect(() => {
  const id = setInterval(() => setDetik((d) => d + 1), 1000);
  return () => clearInterval(id); // hentikan timer saat halaman ditutup
}, []);

// Jalan setiap count berubah
useEffect(() => {
  console.log("count berubah:", count);
}, [count]);
```

**Aturan:**
- Pola: **state berubah → re-render → efek dijalankan**.
- `useEffect(() => setCount(count + 1))` tanpa dependency menyebabkan **infinite loop**.
- Fungsi efek tidak boleh `async` secara langsung. Buat fungsi async di dalamnya lalu panggil.

```tsx
useEffect(() => {
  const load = async () => {
    const res = await fetch(url);
    setData(await res.json());
  };
  load();
}, []);
```

> ⚠️ Di modul hal. 9–10 tertulis `useEffect(){ someFunction, [count] };`. Itu salah ketik. Penulisan yang benar: `useEffect(() => { someFunction(); }, [count]);`

---

## 5. useRef — `react`

**Fungsi:** menyimpan nilai yang **bertahan antar render** tapi **tidak memicu re-render**, atau menyimpan **referensi ke komponen**.

```tsx
const ref = useRef<Tipe>(nilaiAwal); // hasilnya objek { current: nilaiAwal }
ref.current = nilaiBaru;              // ubah nilai (tanpa re-render)
```

```tsx
// 1) Nilai mutable diam-diam
const klikRef = useRef<number>(0);
klikRef.current += 1;

// 2) Referensi ke komponen
const inputRef = useRef<TextInput>(null);
<TextInput ref={inputRef} />
inputRef.current?.focus(); // pindah fokus ke input
```

| | Variabel biasa | `useRef` | `useState` |
|---|---|---|---|
| Bertahan antar render | ❌ di-reset | ✅ | ✅ |
| Memicu re-render | ❌ | ❌ | ✅ |
| Cocok untuk | hitungan sementara | ID timer, ref input, counter diam-diam | data yang tampil di UI |

**Aturan:**
- Selalu akses lewat `.current`.
- `{ref.current}` di UI **tidak** ikut update sampai ada re-render lain.

---

## 6. useContext — `react`

**Fungsi:** berbagi data ke banyak komponen tanpa **prop drilling** (mengoper props berlapis-lapis).

Ada 3 langkah:

```tsx
// 1) Buat context + nilai default (dipakai kalau komponen di luar Provider)
const ThemeContext = createContext<any>(null);

// 2) Bungkus komponen dengan Provider, isi lewat value
<ThemeContext.Provider value={{ darkMode, setDarkMode }}>
  <Home />
</ThemeContext.Provider>

// 3) Ambil data di komponen mana pun di dalam Provider
const { darkMode, setDarkMode } = useContext(ThemeContext); // object destructuring
// atau
const theme = useContext(ThemeContext);
const darkMode = theme.darkMode;
```

**Pola rapi (file terpisah + custom hook):**

```tsx
// context/ThemeContext.tsx
import { createContext, useContext, useState, ReactNode } from "react";

type ThemeValue = { darkMode: boolean; toggleTheme: () => void };

export const ThemeContext = createContext<ThemeValue>({
  darkMode: false,
  toggleTheme: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [darkMode, setDarkMode] = useState(false);
  const toggleTheme = () => setDarkMode((d) => !d);
  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext); // custom hook
```

```tsx
// app/_layout.tsx -> Provider membungkus Stack agar SEMUA halaman bisa akses
export default function RootLayout() {
  return (
    <ThemeProvider>
      <Stack />
    </ThemeProvider>
  );
}
```

**Aturan:**
- `value` bisa berisi data, objek, atau **fungsi**. Masukkan fungsi pengubah supaya child bisa mengubah data.
- Komponen di luar Provider hanya mendapat **nilai default** dari `createContext`.
- React 18 wajib menulis `<Context.Provider>`. Di React 19 boleh juga `<Context value={...}>`.

---

## 7. useMemo — `react`

**Fungsi:** menyimpan **hasil perhitungan berat** agar tidak dihitung ulang setiap render.

```tsx
const hasil = useMemo(() => {
  return hitungBerat(data);
}, [dependency]); // dihitung ulang HANYA jika dependency berubah
```

```tsx
const hasilFilter = useMemo(() => {
  return produk.filter((p) => p.nama.toLowerCase().includes(keyword.toLowerCase()));
}, [produk, keyword]);
```

| Hook | Menyimpan | Saat berubah |
|---|---|---|
| `useState` | data UI | memicu re-render |
| `useRef` | nilai di balik layar / referensi | tidak re-render |
| `useMemo` | hasil perhitungan | dihitung ulang jika dependency berubah |

**Aturan:**
- useMemo **tidak mencegah re-render**. Ia hanya mencegah perhitungan diulang.
- Semua variabel yang dipakai di dalam perhitungan harus masuk ke dependency. Kalau tidak, hasilnya basi.
- Jangan dipakai untuk perhitungan ringan.

---

## 8. useLocalSearchParams — `expo-router`

**Fungsi:** mengambil parameter dari URL / route yang sedang aktif.

```tsx
// File: app/profile/[id].tsx
// URL : /profile/123?name=Mobi&age=13
const { id, name, age } = useLocalSearchParams();
// id   = "123"  -> dynamic parameter (dari nama file [id])
// name = "Mobi" -> query parameter
// age  = "13"   -> query parameter (STRING, bukan number)

// atau
const params = useLocalSearchParams();
const id = params.id;

// dengan tipe
const { id } = useLocalSearchParams<{ id: string }>();
const idAngka = Number(id); // ubah ke angka sebelum dihitung
```

Cara membaca URL:

```
/profile/123?name=Mobi&age=13
   │      │      │       └── query parameter: age
   │      │      └────────── query parameter: name
   │      └───────────────── dynamic parameter: id
   └──────────────────────── route: profile
```

**Aturan:**
- Semua params berupa **string**. Untuk catch-all berupa **array string**.
- Nama param harus sama persis dengan isi kurung siku pada nama file.
- Judul di modul "useLocalParams()" maksudnya `useLocalSearchParams`.

---

## 9. Penamaan File untuk Routing — `expo-router`

Setiap file di folder `app/` otomatis menjadi route (**file-based routing**).

| Jenis | Contoh file | URL | Kegunaan |
|---|---|---|---|
| Normal page | `app/about.tsx` | `/about` | Halaman biasa |
| Index page | `app/products/index.tsx` | `/products` | "Beranda" sebuah folder |
| Private route `_` | `app/_layout.tsx`, `_sitemap.tsx` | ❌ tidak bisa diakses | Konfigurasi / layout internal |
| Route group `( )` | `app/(auth)/register.tsx` | `/register` | Merapikan folder, nama grup tidak masuk URL |
| Dynamic route `[ ]` | `app/products/[id].tsx` | `/products/1`, `/products/999` | Satu file untuk banyak data |
| Catch-all `[...]` | `app/docs/[...slug].tsx` | `/docs/react/hooks` | Menangkap banyak level path |
| Layout | `app/_layout.tsx` | – | Pembungkus halaman satu folder |
| Not found | `app/+not-found.tsx` | URL tak dikenal | Halaman 404 |

```
app/
├── _layout.tsx          // root layout
├── index.tsx            // "/"
├── about.tsx            // "/about"
├── (auth)/
│   ├── login.tsx        // "/login"
│   └── register.tsx     // "/register"
├── (tabs)/
│   ├── _layout.tsx
│   ├── profile.tsx      // "/profile"
│   └── settings.tsx     // "/settings"
├── products/
│   ├── index.tsx        // "/products"
│   ├── [id].tsx         // "/products/12"
│   └── reviews.tsx      // "/products/reviews"
└── docs/
    ├── index.tsx        // "/docs"
    └── [...slug].tsx    // "/docs/a/b/c"
```

**Catch-all:**

```tsx
const { slug } = useLocalSearchParams<{ slug: string[] }>();
// "/docs/react/hooks" -> slug = ["react", "hooks"]
const path = Array.isArray(slug) ? slug.join("/") : slug; // "react/hooks"
```

**Aturan prioritas:** route statis → dynamic → catch-all. Contohnya `/products/reviews` membuka `reviews.tsx`, bukan `[id].tsx`.

---

## 10. Layout: `_layout.tsx`, `<Slot />`, `<Stack />` — `expo-router`

- `_layout.tsx` adalah **parent** dari semua halaman di foldernya.
- `<Slot />` adalah tempat halaman aktif dirender. Tidak ada header atau back.
- `<Stack />` adalah navigator tumpukan, lengkap dengan header dan tombol back.
- `<Tabs />` (tab bawah) dan `<Drawer />` (menu samping) adalah navigator lain.

```tsx
// Slot: header & footer tetap
import { Slot } from "expo-router";
export default function Layout() {
  return (
    <View style={{ flex: 1 }}>
      <Text>Header</Text>
      <Slot />
      <Text>Footer</Text>
    </View>
  );
}
```

```tsx
// Stack paling sederhana
import { Stack } from "expo-router";
export default function Layout() {
  return <Stack />;
}
```

```tsx
// Stack + konfigurasi tiap screen
export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Home" }} />
      <Stack.Screen name="profile" options={{ title: "Profile" }} />
      <Stack.Screen name="settings" options={{ title: "Settings", headerShown: true }} />
      <Stack.Screen name="checkout" options={{ presentation: "modal", headerShown: false }} />
    </Stack>
  );
}
```

```tsx
// Stack dengan komponen lain di sekitarnya
export default function Layout() {
  return (
    <View style={{ flex: 1 }}>
      <Text>HEADER</Text>
      <Stack />
      <Text>FOOTER</Text>
    </View>
  );
}
```

**Opsi `options` yang sering dipakai:**

| Opsi | Fungsi |
|---|---|
| `title: "Home"` | Judul di header |
| `headerShown: false` | Sembunyikan header |
| `presentation: "modal"` | Tampilkan screen/folder sebagai modal (syarat `dismiss`) |

**Aturan:**
- `name` di `Stack.Screen` adalah nama file/folder **relatif terhadap folder layout** (`"index"`, `"profile"`, `"checkout"`).
- Halaman yang tidak ditulis di `Stack.Screen` tetap bisa dibuka dengan opsi default. Stack.Screen hanya **mengatur**, bukan mendaftarkan.
- **Nested layout**: `app/_layout.tsx` (root) → `app/checkout/_layout.tsx` (child, punya Stack sendiri).

---

## 11. Navigasi dengan `<Link>` — `expo-router`

```tsx
import { Link } from "expo-router";

<Link href="/about">Go to About Page</Link>                          // seperti <a> di HTML
<Link href="/products/12">Produk 12</Link>                           // ke dynamic route
<Link href={{ pathname: "/products/[id]", params: { id: "12" } }}>Produk 12</Link>
<Link href="/" replace>Ke Home</Link>                                // berperilaku seperti replace
<Link href="/profile" asChild>
  <Pressable><Text>Profil</Text></Pressable>
</Link>
```

- `asChild` menjadikan child (misalnya `Pressable`) sebagai elemen yang bisa ditekan.

---

## 12. Navigasi dengan `router` — `expo-router`

```tsx
import { router, useRouter } from "expo-router";

const router = useRouter(); // cara 1: hook (wajib di dalam komponen)
// cara 2: import { router } dari "expo-router" langsung (bisa di luar komponen)
```

Pakai `router` jika navigasi terjadi **setelah logika**: validasi, login, fetch API, atau submit form.

### Ringkasan semua fungsi router

| Fungsi | Efek pada stack | Contoh kasus |
|---|---|---|
| `router.push("/x")` | Menambah halaman di atas | List → detail, form bertahap |
| `router.back()` | Membuang halaman teratas | Tombol kembali |
| `router.replace("/x")` | Mengganti halaman aktif (lama hilang dari riwayat) | Setelah login, onboarding, checkout selesai |
| `router.canGoBack()` | `true` / `false`, tidak berpindah | Deep link / push notification |
| `router.dismiss()` | Menutup screen / modal di stack terdekat | Tombol "Selesai" di modal checkout |
| `router.dismissAll()` | Menutup semua modal stack | Tutup semua modal sekaligus |
| `router.dismissTo("/x")` | Menutup screen sampai route tertentu | Kembali langsung ke `/home` |
| `router.setParams({...})` | Ubah params, **tidak pindah halaman** | Filter, kategori, sort |

### A. push() & back()

```tsx
// stack awal: [index]
router.push("/about");   // [index, about]
router.push("/detail");  // [index, about, detail]
router.back();           // [index, about]
router.back();           // [index]

// push dengan params
router.push({
  pathname: "/profile",
  params: { id: "123", name: "Mobi" }, // -> /profile?id=123&name=Mobi
});

router.push({
  pathname: "/products/[id]",
  params: { id: "12" },                // -> /products/12
});
```

### B. replace()

```tsx
// stack: [index, about]
router.replace("/detail"); // [index, detail] -> about hilang dari riwayat

// setelah login berhasil
const handleLogin = async () => {
  const ok = await login(email, password);
  if (ok) router.replace("/home"); // tombol back tidak kembali ke login
};
```

### C. canGoBack()

```tsx
if (router.canGoBack()) {
  router.back();       // ada halaman sebelumnya
} else {
  router.replace("/"); // fallback ke beranda (misal dibuka dari notifikasi)
}
```

### D. dismiss()

Syarat:
1. Folder (misalnya `checkout/`) punya `_layout.tsx` sendiri berisi `<Stack>` (nested stack).
2. Di root layout: `<Stack.Screen name="checkout" options={{ presentation: "modal" }} />`.

```
app/
├── _layout.tsx
├── index.tsx
├── store.tsx
└── checkout/
    ├── _layout.tsx
    ├── address.tsx
    ├── payment.tsx
    └── confirmation.tsx
```

```tsx
// app/_layout.tsx
export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Home" }} />
      <Stack.Screen name="checkout" options={{ presentation: "modal", headerShown: false }} />
    </Stack>
  );
}

// app/checkout/_layout.tsx
export default function CheckoutLayout() {
  return (
    <Stack>
      <Stack.Screen name="address" options={{ title: "Address" }} />
      <Stack.Screen name="payment" options={{ title: "Payment" }} />
      <Stack.Screen name="confirmation" options={{ title: "Confirmation" }} />
    </Stack>
  );
}
```

```
index → store → [ address → payment → confirmation ]   (checkout = modal)

router.back()    dari confirmation -> payment        (mundur 1 langkah)
router.dismiss() dari confirmation -> store          (versi modul: tutup modal)
```

> ⚠️ **Nuansa:** menurut dokumentasi Expo Router, `dismiss()` menutup screen terakhir di stack terdekat. Seluruh modal baru ikut tertutup kalau screen itu satu-satunya di stack tersebut. `dismissAll()` kembali ke screen pertama di stack terdekat (mirip *popToTop*). Uji langsung di Expo Go. Saat demo, jelaskan sesuai modul.

### E. dismissAll() & dismissTo()

```tsx
router.dismissAll();        // tutup semua modal stack sekaligus
router.dismissTo("/home");  // tutup screen sampai route /home tercapai
```

### F. setParams()

```tsx
// sedang di: /profile?id=123&name=Mobi
router.setParams({ name: "Luffy" }); // -> /profile?id=123&name=Luffy (halaman sama)
```

> ⚠️ Di modul tertulis `route.setParams()`. Di Expo Router yang benar adalah `router.setParams()`.

---

## 13. Kunci Codelab

### Codelab 1 — `usecontext_example.tsx`

```tsx
import { createContext, useContext, useState } from "react";
import { View, Text, Button } from "react-native";

const ThemeContext = createContext<any>(null);

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  return (
    <ThemeContext.Provider value={{ darkMode, setDarkMode }}>
      <Home />
    </ThemeContext.Provider>
  );
}

function Home() { return <Profile />; }
function Profile() { return <UserCard />; }
function UserCard() { return <UserName />; }

function UserName() {
  const theme = useContext(ThemeContext); // ambil data tanpa props
  const darkMode = theme.darkMode;
  const setDarkMode = theme.setDarkMode;
  return (
    <View style={{ flex: 1, backgroundColor: darkMode ? "black" : "white" }}>
      <Text style={{ color: darkMode ? "white" : "black" }}>
        {darkMode ? "Dark Mode" : "Light Mode"}
      </Text>
      <Button title="Toggle Theme" onPress={() => setDarkMode(!darkMode)} />
    </View>
  );
}
```

### Codelab 2 — `app/_layout.tsx` & `app/index.tsx`

```tsx
// app/_layout.tsx
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Home" }} />
      <Stack.Screen name="docs" options={{ title: "Documentation" }} />
    </Stack>
  );
}
```

```tsx
// app/index.tsx (bagian yang diisi)
const router = useRouter();
```

> Kalau muncul warning *"No route named 'docs'"* (karena `docs/` tidak punya `_layout.tsx`), pakai `name="docs/index"` atau buat `app/docs/_layout.tsx` berisi `<Stack />`.

**Catatan praktik:**
- `@/` adalah alias ke **root directory** project (`@/components/PageButton`, `@/styles`).
- `styles/index.ts` berfungsi sebagai **entry point** (barrel file):

```ts
export { pageStyles } from "./page";
export { buttonStyles } from "./button";
// sehingga cukup: import { pageStyles } from "@/styles";
```

---

## 14. Daftar Kesalahan Umum

| Salah | Benar |
|---|---|
| `import { useState } from "react-native"` | `import { useState } from "react"` |
| `count = count + 1` | `setCount(count + 1)` |
| `list.push(x); setList(list)` | `setList(prev => [...prev, x])` |
| `useEffect(){ fn, [count] }` | `useEffect(() => { fn(); }, [count])` |
| `useEffect(() => setX(x + 1))` (tanpa deps) | tambahkan dependency array |
| `inputRef.focus()` | `inputRef.current?.focus()` |
| `id + 1` dari params → `"121"` | `Number(id) + 1` |
| Hook di dalam `if` / loop | Hook di level atas komponen |
| `router.push("/home")` setelah login | `router.replace("/home")` |
| `route.setParams(...)` | `router.setParams(...)` |
| Komponen `useContext` di luar Provider | Taruh Provider di `app/_layout.tsx` |

---

## 15. Kriteria Tugas Pekan Demo

| Kriteria | Bobot |
|---|---|
| Codelab 1–2 | 40% |
| Tugas Pekan Demo | 60% |
| ↳ Menerapkan `useState` dan `useEffect` | 10% |
| ↳ Menerapkan `push()`, `back()`, + 1 fungsi expo-router lain | 10% |
| ↳ Menerapkan `_layout.tsx` dan `<Stack.Screen>` | 10% |
| ↳ Menjawab pertanyaan | 15% |
| ↳ Menyelesaikan modifikasi kode | 15% |

- Kelompok 3 orang, tema unik se-kelas, dikerjakan bersama via **GitHub** (kontribusi dicek).
- Project berlanjut dari Modul 1 sampai 6.
- Jalankan dengan `npx expo start --go`.
- Saat demo: **individu**, **tanpa modul**, dan **tanpa AI** di code editor.

### Pertanyaan yang kemungkinan muncul

1. Beda `useState`, `useRef`, dan `useMemo`?
2. Apa arti `[]` di `useEffect`? Bagaimana kalau dependency tidak ditulis?
3. Apa itu prop drilling dan bagaimana `useContext` mengatasinya?
4. Kenapa pakai `replace` setelah login, bukan `push`?
5. Beda `back()` dan `dismiss()`?
6. Beda `[id].tsx` dan `[...slug].tsx`?
7. Apa fungsi `_layout.tsx`, `<Slot />`, dan `<Stack.Screen>`?
8. Kenapa folder `(auth)` tidak muncul di URL?
9. Dari library mana `useState` dan `useLocalSearchParams` berasal?
