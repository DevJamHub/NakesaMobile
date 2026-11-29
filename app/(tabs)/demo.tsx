//copy dari janji-temu

//NIM: 202410370110500

import { EmptyState, JanjiTemuCard, SectionHeader } from "@/components";
import { getJanjiAkanDatang, getRiwayatJanji } from "@/functions";
import { janjiTemuStyles } from "@/styles";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// 1.2: Default Function
export default function Demo() {

    // 2.1: Variable
    const akanDatang = getJanjiAkanDatang();
    const riwayat = getRiwayatJanji();

    // 2.2: Main Render
    return (
    <SafeAreaView style={janjiTemuStyles.layar} edges={["top"]}>{/*[1]*/}
        <ScrollView contentContainerStyle={janjiTemuStyles.isi}>{/*[2]*/}

            {/* 3.1: Judul "Janji Temu" */}
            <Text style={janjiTemuStyles.judul}>Demo</Text>

            {/* 3.2: Section Akan Datang */}
            <View>
                <SectionHeader judul={`Akan Datang (${akanDatang.length})`} />{/*[3]*/}
                {akanDatang.length === 0 ? (
                    <EmptyState judul="Belum ada janji temu" />
                ) : (
                    <View style={janjiTemuStyles.daftar}>
                        {akanDatang.map(
                            (janji) => ( <JanjiTemuCard key={janji.idJanji} janji={janji} /> )
                        )}
                    </View>
                )}{/*[4]*/}
            </View>

            {/* 3.3: Section Riwayat */}
            <View>
                <SectionHeader judul="Demo pokoknya" />
                {riwayat.length === 0 ? (
                    <EmptyState judul="Demo" />
                ) : (
                    <View style={janjiTemuStyles.daftar}>
                        {riwayat.map(
                            (janji) => ( <JanjiTemuCard key={janji.idJanji} janji={janji} /> )
                        )}
                    </View>
                )}
            </View>

        </ScrollView>
    </SafeAreaView>
    );
}