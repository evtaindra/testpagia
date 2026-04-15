// app/home.js
import { useLocalSearchParams, useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Home() {
  const router = useRouter();
  // Tangkap parameter 'userName' yang dikirim lewat router.replace tadi
  const params = useLocalSearchParams();
  const name = params.userName || "User";

  return (
    <View>
      <Text>Selamat Datang,</Text>
      <Text>{name}! ✨</Text>
      <Text>Lo udah masuk ke Dashboard aplikasi.</Text>

      <TouchableOpacity
        onPress={() => router.replace("/")} // Balik ke halaman login
      >
        <Text>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  welcome: { fontSize: 18, color: "#7f8c8d" },
  name: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: 10,
  },
  sub: { fontSize: 14, color: "#95a5a6", marginBottom: 40 },
  btnLogout: {
    borderColor: "#d35400",
    borderWidth: 1,
    paddingHorizontal: 30,
    paddingVertical: 10,
    borderRadius: 8,
  },
  btnText: { color: "#d35400", fontWeight: "bold" },
});
