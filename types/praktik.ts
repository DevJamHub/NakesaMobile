export interface Praktik { // [1]
    idPraktik: number;
    namaPraktik: string;
    idNakes: number;
    idProfesi: number;
    spesialis?: string; // [2]
    alamat: string;
    kota: string;
    sedangBuka: boolean;
}

/* ======================== EXPLANATION ========================
[1]: interface menjelaskan bentuk satu object praktik. Data dari API (api/praktik.json) dimasukkan ke
Praktik[], jadi TypeScript tahu setiap item punya namaPraktik, kota, dan seterusnya.
TypeScript hanya memeriksa saat kode ditulis. Kalau nama field di file JSON salah ketik, TypeScript tidak
tahu, dan nilainya tampil undefined di layar. Karena itu isi JSON harus sama dengan constants/praktik.ts.
[2]: Tanda ? artinya opsional: hanya praktik Dokter Spesialis yang punya spesialis (misalnya "Anak").
=================================================================*/
