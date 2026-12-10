/* =================== TABLE OF CONTENT =================
1.1: Import Section
1.2: Default Function
    2.1: Main Render
        3.1: Lingkaran Berputar
        3.2: Teks "Memuat data…"
========================================================= */

// 1.1: Import Section
import { warna } from "@/constants";
import { memuatStyles } from "@/styles";
import { ActivityIndicator, Text, View } from "react-native";

// 1.2: Default Function
export default function Memuat() { // [1]

    // 2.1: Main Render
    return (
    <View style={memuatStyles.wadah}>

        {/* 3.1: Lingkaran Berputar */}
        <ActivityIndicator size="large" color={warna.primary} />{/*[2]*/}

        {/* 3.2: Teks "Memuat data…" */}
        <Text style={memuatStyles.teks}>Memuat data…</Text>

    </View>
    );
}

/* ======================== EXPLANATION ========================
[1]: Component tanpa props. Dipakai ketiga orang selama data dari API belum datang, yaitu selama
state sedangMemuat bernilai true. Contoh: {sedangMemuat ? <Memuat /> : <IsiHalaman />}
[2]: ActivityIndicator adalah lingkaran berputar bawaan React Native. size="large" membuatnya besar,
dan color diambil dari warna.primary (constants/warna.ts), bukan ditulis langsung dalam hex.
=================================================================*/
