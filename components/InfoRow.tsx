/* =================== TABLE OF CONTENT =================
1.1: Import Section
1.2: Props Declaration
1.3: Default Function
    2.1: Main Render
        3.1: Ikon dalam Lingkaran
        3.2: Label & Nilai
========================================================= */

// 1.1: Import Section
import { warna } from "@/constants";
import { profilStyles } from "@/styles";
import type { NamaIkon } from "@/types";
import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";

// 1.2: Props Declaration
type Props = { ikon: NamaIkon; label?: string; nilai: string }; // [1]

// 1.3: Default Function
export default function InfoRow({ ikon, label, nilai }: Props) {

    // 2.1: Main Render
    return (
    <View style={profilStyles.baris}>

        {/* 3.1: Ikon dalam Lingkaran */}
        <View style={profilStyles.lingkaranIkon}>
            <Ionicons name={ikon} size={18} color={warna.primary} />
        </View>

        {/* 3.2: Label & Nilai */}
        <View style={profilStyles.isiBaris}>
            {label ? <Text style={profilStyles.label}>{label}</Text> : null}{/*[2]*/}
            <Text style={profilStyles.nilai}>{nilai}</Text>
        </View>

    </View>
    );
}

/* ======================== EXPLANATION ========================
[1]: Props satu baris info di halaman Profil. label opsional (tanda ?), ikon wajib nama ikon Ionicons yang
valid (NamaIkon). Contoh: <InfoRow ikon="call-outline" label="Nomor HP" nilai="081234567890" />
[2]: Ternary: label hanya ditampilkan kalau dikirim.
=================================================================*/
