import { warna } from "@/constants";
import { StyleSheet } from "react-native";

const bayangan = {
    shadowColor: warna.shadow,
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
}; // [1]

export const profilStyles = StyleSheet.create({
    // Layar
    layar: {
        flex: 1,
        backgroundColor: warna.background,
    },

    isi: {
        padding: 16,
        paddingBottom: 32,
        gap: 16,
    },

    judul: {
        fontSize: 26,
        lineHeight: 32,
        letterSpacing: -0.3,
        fontWeight: "700",
        color: warna.text,
    },

    // Avatar, nama, email
    kepala: {
        alignItems: "center",
        gap: 4,
    },

    nama: {
        fontSize: 20,
        lineHeight: 26,
        fontWeight: "700",
        color: warna.text,
        textAlign: "center",
        marginTop: 8,
    },

    email: {
        fontSize: 14,
        lineHeight: 20,
        color: warna.textMuted,
        textAlign: "center",
    },

    // Card
    card: {
        backgroundColor: warna.surface,
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: warna.border,
        gap: 16,
        ...bayangan,
    },

    cardDitekan: {
        opacity: 0.85,
        transform: [{ scale: 0.99 }],
    },

    // Baris info (InfoRow) dan baris di card kunci / privasi
    baris: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    }, // [2]

    lingkaranIkon: {
        width: 34,
        height: 34,
        borderRadius: 999,
        backgroundColor: warna.primarySoft,
        alignItems: "center",
        justifyContent: "center",
    },

    isiBaris: {
        flex: 1,
    },

    label: {
        fontSize: 12,
        lineHeight: 16,
        color: warna.textMuted,
    },

    nilai: {
        fontSize: 16,
        lineHeight: 22,
        color: warna.text,
    },

    judulCard: {
        fontSize: 16,
        lineHeight: 22,
        fontWeight: "600",
        color: warna.text,
    },

    keterangan: {
        fontSize: 14,
        lineHeight: 20,
        color: warna.textMuted,
    },
});

/* ======================== EXPLANATION ========================
[1]: Bayangan card disimpan di satu variabel, lalu disalin ke style card dengan ...bayangan (spread).
shadow... untuk iPhone, elevation untuk Android.
[2]: Baris info sesuai STANDAR bagian 5: ikon di lingkaran 34×34 berlatar primarySoft, jarak 12, lalu
label (caption) dan nilai (body). Style yang sama dipakai card kunci aplikasi dan card privasi.
=================================================================*/
