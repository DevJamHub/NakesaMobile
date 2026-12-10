import { warna } from "@/constants";
import { StyleSheet } from "react-native";

export const memuatStyles = StyleSheet.create({
    wadah: {
        alignItems: "center",
        padding: 24,
        gap: 8,
    }, // [1]

    teks: {
        fontSize: 14,
        lineHeight: 20,
        color: warna.textMuted,
        textAlign: "center",
    },
});

/* ======================== EXPLANATION ========================
[1]: Jarak dan posisinya sama dengan EmptyState (padding 24, gap 8, di tengah), supaya saat data selesai
dimuat dan Memuat diganti EmptyState, tampilannya tidak meloncat. Teksnya jenis small (STANDAR bagian 2).
=================================================================*/
